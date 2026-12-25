import { AutoSchedule } from './autoSchedule.ts'

/** HTMLAudioElement のうち、読み上げに使う部分だけ(テストでは偽物を渡す) */
export interface AudioLike {
  src: string
  preload: string
  play: () => Promise<void>
  pause: () => void
  load: () => void
  getAttribute: (name: string) => string | null
  removeAttribute: (name: string) => void
  addEventListener: (type: 'ended', fn: () => void) => void
  removeEventListener: (type: 'ended', fn: () => void) => void
}

/** いまの段階。index はそのページの何個目のセリフか(セリフがなければ -1) */
export interface Position {
  page: number
  click: number
  index: number
  segments: number
  hasNext: boolean
  total: number
  /** 予定表(useSplitPlan)での、この段階の開始と終了(累計の秒) */
  plannedStart?: number
  plannedEnd?: number
}

export interface VoiceDeps {
  createAudio: () => AudioLike
  src: (page: number, index: number) => string
  position: () => Position
  next: () => void
  /** タイマー(biimTimer)の経過ミリ秒・動いているか・開始/停止 */
  elapsed: () => number
  running: () => boolean
  toggleTimer: () => void
  setTimeout: (fn: () => void, ms: number) => unknown
  clearTimeout: (handle: unknown) => void
  /** 発表者ビューや印刷では鳴らさない */
  silent: () => boolean
  onState?: () => void
}

export type Phase = 'idle' | 'playing' | 'waiting'

/**
 * あかねボイスの読み上げとオート送り。
 * - オートモードでは start() で今の段階から読み始め、予定表と同じ累計時刻で次へ進む
 * - 音声は途中で切らない。読み込みなどの遅れは、次の予定時刻までの待ちから吸収する
 * - pause() / resume() は音声とタイマーを一緒に止めて、再開する
 * - オートでないときは、段階が変わるたびにその段階のセリフだけを読む
 */
export class VoiceController {
  enabled: boolean
  auto: boolean
  started = false
  paused = false
  blocked = false
  phase: Phase = 'idle'
  private audio: AudioLike
  /** 次のセリフをキャッシュに載せておくための要素(鳴らさない) */
  private prefetched: AudioLike | undefined
  private plannedEnd: number | undefined
  private timer: unknown
  private attempt = 0
  private schedule = new AutoSchedule()
  private readonly ended = () => this.onEnded()

  private deps: VoiceDeps

  constructor(deps: VoiceDeps, options: { enabled: boolean, auto: boolean }) {
    this.deps = deps
    this.enabled = options.enabled
    this.auto = options.auto
    this.audio = deps.createAudio()
    this.audio.addEventListener('ended', this.ended)
  }

  get waitingForStart() {
    return this.enabled && this.auto && !this.started && !this.deps.silent()
  }

  private changed() {
    this.deps.onState?.()
  }

  stop() {
    this.attempt++
    this.audio.pause()
    this.deps.clearTimeout(this.timer)
    this.phase = 'idle'
  }

  private release(media: AudioLike) {
    media.pause()
    media.removeAttribute('src')
    media.load()
  }

  private prefetch(page: number, index: number, total: number) {
    if (page > total)
      return
    const url = this.deps.src(page, index)
    if (this.prefetched?.getAttribute('src') === url)
      return
    if (this.prefetched)
      this.release(this.prefetched)
    this.prefetched = this.deps.createAudio()
    this.prefetched.preload = 'auto'
    this.prefetched.src = url
    this.prefetched.load()
  }

  /** 今の段階のセリフを読む。オートモードでは、始める前と一時停止中は鳴らさない */
  play() {
    this.stop()
    if (!this.enabled || this.deps.silent())
      return
    if (this.auto && (!this.started || this.paused))
      return
    const pos = this.deps.position()
    if (pos.index < 0)
      return
    // 鳴らすのはいつも同じ要素。iPhone の Safari は再生の許可を要素ごとに持つので、
    // タップで許可された要素を差し替えると、次のセリフから止まってしまう。
    // 先読みの要素は、ブラウザーのキャッシュに載せるためだけに使う
    this.audio.src = this.deps.src(pos.page, pos.index)
    const mine = this.attempt
    this.plannedEnd = pos.plannedEnd
    this.phase = 'playing'
    this.audio.play().then(() => {
      if (mine !== this.attempt)
        return
      this.blocked = false
      if (this.auto) {
        // 再生が許可される前の待ち時間を発表時間に含めない。
        if (!this.deps.running())
          this.deps.toggleTimer()
        this.schedule.anchor(pos.plannedStart ?? 0, this.deps.elapsed())
      }
      if (pos.index + 1 < pos.segments)
        this.prefetch(pos.page, pos.index + 1, pos.total)
      else
        this.prefetch(pos.page + 1, 0, pos.total)
      this.changed()
    }).catch((e: unknown) => {
      if (mine !== this.attempt || (e as { name?: string } | null)?.name === 'AbortError')
        return
      // 止まっている間を発表時間に含めない。再生できたら play() がタイマーを動かし直す
      this.blocked = true
      if (this.auto && this.deps.running())
        this.deps.toggleTimer()
      this.changed()
    })
  }

  /** 「読み上げを始める」: 一時停止中でも、今のセリフを頭から読み直す */
  retry() {
    this.paused = false
    this.changed()
    this.play()
  }

  /** 予定表と同じ絶対時刻まで待ってから、次の段階へ進む。 */
  private waitThenAdvance() {
    const mine = this.attempt
    const { hasNext } = this.deps.position()
    const wait = this.plannedEnd == null ? 600 : this.schedule.remaining(this.plannedEnd, this.deps.elapsed())
    this.phase = 'waiting'
    this.timer = this.deps.setTimeout(() => {
      if (mine !== this.attempt || !this.auto || this.paused)
        return
      this.phase = 'idle'
      if (!hasNext) {
        this.auto = false
        this.started = false
        if (this.deps.running())
          this.deps.toggleTimer()
        this.changed()
        return
      }
      this.deps.next()
    }, wait)
  }

  private onEnded() {
    if (!this.auto || this.paused)
      return
    this.waitThenAdvance()
  }

  /** 段階が変わったとき。戻ったら予定との対応を取り直す */
  moved(backward: boolean) {
    if (backward)
      this.schedule.reset()
    this.play()
  }

  start() {
    this.started = true
    this.paused = false
    this.schedule.reset()
    this.changed()
    this.play()
  }

  pause() {
    this.paused = true
    this.deps.clearTimeout(this.timer)
    if (this.phase === 'playing')
      this.audio.pause()
    if (this.deps.running())
      this.deps.toggleTimer()
    this.changed()
  }

  resume() {
    this.paused = false
    if (!this.deps.running())
      this.deps.toggleTimer()
    this.changed()
    if (this.phase === 'playing') {
      const mine = this.attempt
      this.audio.play().then(() => {
        if (mine !== this.attempt || !this.blocked)
          return
        this.blocked = false
        this.changed()
      }).catch((e: unknown) => {
        if (mine !== this.attempt || (e as { name?: string } | null)?.name === 'AbortError')
          return
        // 再開できなかったら、タイマーも止めて「読み上げを始める」を出す
        this.blocked = true
        if (this.deps.running())
          this.deps.toggleTimer()
        this.changed()
      })
    }
    else if (this.phase === 'waiting') {
      this.waitThenAdvance()
    }
    else {
      this.play()
    }
  }

  /** オートモードの Space: 開始 → 一時停止 → 再開。オートでなければ false(ページ送りに任せる) */
  /** Space をこのコントローラーが受け持つか(オートモードのとき) */
  handlesSpace() {
    return this.enabled && this.auto && !this.deps.silent()
  }

  space() {
    if (!this.handlesSpace())
      return false
    if (!this.started)
      this.start()
    else if (this.paused)
      this.resume()
    else
      this.pause()
    return true
  }

  toggleVoice() {
    this.enabled = !this.enabled
    if (!this.enabled) {
      this.auto = false
      this.started = false
      this.stop()
    }
    else {
      this.play()
    }
    this.changed()
  }

  toggleAuto() {
    this.auto = !this.auto
    this.paused = false
    if (this.auto) {
      this.enabled = true
      this.start()
    }
    else {
      this.started = false
      this.stop()
      this.changed()
    }
  }

  dispose() {
    this.stop()
    this.audio.removeEventListener('ended', this.ended)
    this.release(this.audio)
    if (this.prefetched)
      this.release(this.prefetched)
  }
}
