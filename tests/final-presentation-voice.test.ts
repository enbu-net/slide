import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { slideSteps } from '../decks/final-presentation/composables/splitSteps.ts'
import { parseEst } from '../decks/final-presentation/composables/biimTimer.ts'
import { type AudioLike, VoiceController } from '../decks/final-presentation/composables/voiceController.ts'

// 実際の slides.md と、実測した音声の長さで、オート再生を仮想の時計の上で最後まで動かす。
// ブラウザの代わりに、時計・タイマー・音声・ページ送りを偽物にしている。

const deck = new URL('../decks/final-presentation/', import.meta.url)
const text = readFileSync(new URL('slides.md', deck), 'utf8')
const { durations } = JSON.parse(readFileSync(new URL('voice-durations.json', deck), 'utf8')) as { durations: Record<string, number> }

interface Row { page: number, click: number, index: number, segments: number, start: number, end: number }
const rows: Row[] = []
{
  let sum = 0
  text.split(/\n(?=---\ntitle: )/).forEach((part, i) => {
    const notes = [...part.matchAll(/<!--\n([\s\S]*?)\n-->/g)].at(-1)?.[1] ?? ''
    const clicks: number[] = []
    let prev = -1
    for (const raw of notes.split('\n')) {
      const line = raw.trim()
      if (!line)
        continue
      const m = line.match(/^\[click(?::(\d+)|\+(\d+))?\]\s*/)
      prev = Math.max(m?.[1] != null ? Number(m[1]) : m?.[2] != null ? prev + Number(m[2]) : prev + 1, 0)
      clicks.push(prev)
    }
    const est = parseEst(part.match(/^est: (.*)$/m)?.[1]) ?? 0
    const steps = slideSteps(i + 1, clicks, est, JSON.parse(part.match(/^clickEst: (.*)$/m)?.[1] ?? 'null'))
    steps.forEach((step, click) => rows.push({
      page: i + 1,
      click,
      index: clicks.indexOf(click),
      segments: clicks.length,
      start: sum + (click ? steps[click - 1].end : 0),
      end: sum + step.end,
    }))
    sum += est
  })
}

const LOAD_MS = 80 // 再生を頼んでから音が出るまでの遅れ

function simulate() {
  let now = 0
  let seq = 0
  const events = new Map<number, { at: number, fn: () => void }>()
  const at = (ms: number, fn: () => void) => {
    const id = ++seq
    events.set(id, { at: now + ms, fn })
    return id
  }
  // biimTimer の代わり
  let running = false
  let base = 0
  let startedAt = 0
  const elapsed = () => (running ? base + now - startedAt : base)
  const toggleTimer = () => {
    if (running) {
      base = elapsed()
      running = false
    }
    else {
      startedAt = now
      running = true
    }
  }
  let pos = 0
  const played: string[] = []
  // 鳴らした音声要素(iPhone の Safari は再生の許可を要素ごとに持つので、1 つだけであってほしい)
  const players = new Set<object>()
  let failPlay = false

  class FakeAudio implements AudioLike {
    src = ''
    preload = ''
    private remaining: number | null = null
    private ending: number | undefined
    private listeners: (() => void)[] = []
    play() {
      if (failPlay)
        return Promise.reject(Object.assign(new Error('blocked'), { name: 'NotAllowedError' }))
      const name = this.src.replace(/^voice\/|\.mp3$/g, '')
      if (this.remaining == null) {
        assert.ok(name in durations, `no audio ${this.src}`)
        this.remaining = durations[name] * 1000 + LOAD_MS
        played.push(name)
      }
      players.add(this)
      const left = this.remaining
      const startedPlaying = now
      this.ending = at(left, () => {
        this.remaining = null
        this.ending = undefined
        this.listeners.forEach(fn => fn())
      })
      this.pausedAfter = () => left - (now - startedPlaying)
      return Promise.resolve()
    }

    private pausedAfter = () => 0
    pause() {
      if (this.ending != null) {
        events.delete(this.ending)
        this.ending = undefined
        this.remaining = this.pausedAfter()
      }
    }

    load() {}
    getAttribute(name: string) { return name === 'src' ? this.src || null : null }
    removeAttribute() { this.src = ''; this.remaining = null }
    addEventListener(_: 'ended', fn: () => void) { this.listeners.push(fn) }
    removeEventListener(_: 'ended', fn: () => void) { this.listeners = this.listeners.filter(f => f !== fn) }
  }

  const voice = new VoiceController({
    createAudio: () => {
      const audio = new FakeAudio()
      // src の代入で再生位置を戻す
      let src = ''
      Object.defineProperty(audio, 'src', {
        get: () => src,
        set: (v: string) => { src = v; (audio as any).remaining = null },
      })
      return audio
    },
    src: (page, index) => `voice/s${String(page).padStart(2, '0')}_${index}.mp3`,
    position: () => ({ ...rows[pos], hasNext: pos + 1 < rows.length, total: rows.at(-1)!.page, plannedStart: rows[pos].start, plannedEnd: rows[pos].end }),
    next: () => {
      pos++
      voice.moved(false)
    },
    elapsed,
    running: () => running,
    toggleTimer,
    setTimeout: (fn, ms) => at(ms, fn),
    clearTimeout: id => events.delete(id as number),
    silent: () => false,
  }, { enabled: true, auto: true })

  /** 予定の時刻まで、起きることを順に起こす。Promise の then も毎回流す */
  async function runUntil(limit: number) {
    for (;;) {
      await new Promise(resolve => setImmediate(resolve))
      let nextId: number | undefined
      for (const [id, e] of events) {
        if (nextId == null || e.at < events.get(nextId)!.at)
          nextId = id
      }
      if (nextId == null || events.get(nextId)!.at > limit) {
        if (nextId != null || limit < Number.MAX_SAFE_INTEGER)
          now = Math.max(now, limit)
        return
      }
      const e = events.get(nextId)!
      events.delete(nextId)
      now = e.at
      e.fn()
    }
  }
  return { voice, runUntil, elapsed, get now() { return now }, get pos() { return pos }, get running() { return running }, goTo: (p: number) => { pos = p }, played, players, failNext: (v: boolean) => { failPlay = v } }
}

const segmentCount = Object.keys(durations).length

test('Space starts auto mode, which reads every line once and stops the timer at exactly 15:00', async () => {
  const sim = simulate()
  assert.equal(sim.voice.waitingForStart, true)
  sim.voice.moved(false) // 始める前に矢印キーで動いても
  await sim.runUntil(5_000) // 開くだけでは鳴らない
  assert.equal(sim.played.length, 0)
  assert.equal(sim.voice.space(), true)
  await sim.runUntil(Number.MAX_SAFE_INTEGER)
  assert.equal(sim.pos, rows.length - 1)
  assert.equal(sim.played.length, segmentCount)
  assert.equal(new Set(sim.played).size, segmentCount)
  assert.equal(sim.players.size, 1, 'every line plays on the element the first Space unlocked')
  assert.equal(sim.running, false)
  assert.equal(sim.voice.started, false)
  // タイマーは最初の音が出た時点から 900 秒(最初の読み込み待ちは含めない)
  assert.ok(Math.abs(sim.elapsed() - 900_000) < 5, `timer ${sim.elapsed()}`)
})

test('Space pauses and resumes both the narration and the timer, mid-line and between lines', async () => {
  const sim = simulate()
  sim.voice.space()
  await sim.runUntil(100_000) // 100 秒目: 読んでいる途中か、次を待っている途中
  assert.equal(sim.voice.space(), true)
  assert.equal(sim.voice.paused, true)
  const frozen = sim.elapsed()
  const page = sim.pos
  await sim.runUntil(sim.now + 30_000) // 30 秒止めておく
  assert.equal(sim.elapsed(), frozen)
  assert.equal(sim.pos, page)
  sim.voice.space()
  assert.equal(sim.voice.paused, false)
  await sim.runUntil(400_000)
  sim.voice.space() // もう一度、別の場所で
  await sim.runUntil(sim.now + 12_345)
  sim.voice.space()
  await sim.runUntil(Number.MAX_SAFE_INTEGER)
  assert.equal(sim.pos, rows.length - 1)
  assert.equal(new Set(sim.played).size, segmentCount)
  assert.ok(Math.abs(sim.elapsed() - 900_000) < 5, `timer ${sim.elapsed()}`)
  assert.ok(Math.abs(sim.now - (900_000 + 30_000 + 12_345)) < 5, `wall ${sim.now}`)
})

test('without auto mode, Space is left to Slidev to step forward', () => {
  const sim = simulate()
  // オートでは長押しの繰り返しも受け持つ(Slidev に渡ると、読み上げ中にページが送られる)
  assert.equal(sim.voice.handlesSpace(), true)
  sim.voice.toggleAuto() // オン → オフ
  assert.equal(sim.voice.handlesSpace(), false)
  assert.equal(sim.voice.auto, false)
  assert.equal(sim.voice.space(), false)
})

test('if narration cannot resume, the timer stops and the retry button shows', async () => {
  const sim = simulate()
  sim.voice.space()
  await sim.runUntil(3_000) // 最初のセリフの途中
  sim.voice.space() // 一時停止
  sim.failNext(true)
  sim.voice.space() // 再開しようとして失敗
  await sim.runUntil(sim.now + 10)
  assert.equal(sim.voice.blocked, true)
  assert.equal(sim.running, false)
  const frozen = sim.elapsed()
  await sim.runUntil(sim.now + 5_000)
  assert.equal(sim.elapsed(), frozen)
  sim.failNext(false)
  sim.voice.play() // 「読み上げを始める」
  await sim.runUntil(sim.now + 10)
  assert.equal(sim.voice.blocked, false)
  assert.equal(sim.running, true)
})

test('a line that fails mid-talk stops the timer, and retry carries on without counting the stall', async () => {
  const sim = simulate()
  sim.voice.space()
  await sim.runUntil(60_000)
  const page = sim.pos
  sim.failNext(true)
  // 次の段階に進んだところで再生に失敗する
  while (sim.pos === page)
    await sim.runUntil(sim.now + 100)
  await sim.runUntil(sim.now + 10)
  assert.equal(sim.voice.blocked, true)
  assert.equal(sim.running, false)
  const frozen = sim.elapsed()
  await sim.runUntil(sim.now + 30_000)
  assert.equal(sim.elapsed(), frozen)
  sim.voice.space() // 一時停止してから
  sim.failNext(false)
  sim.voice.retry() // 「読み上げを始める」
  await sim.runUntil(sim.now + 10)
  assert.equal(sim.voice.blocked, false)
  assert.equal(sim.running, true)
  await sim.runUntil(Number.MAX_SAFE_INTEGER)
  assert.equal(sim.pos, rows.length - 1)
  assert.equal(sim.running, false)
  assert.ok(Math.abs(sim.elapsed() - 900_000) < 1_000, `ended at ${sim.elapsed()}`)
})

test('retry after a paused, blocked first line anchors the schedule at that line', async () => {
  const sim = simulate()
  const later = rows.findIndex(r => r.page === 5 && r.click === 0)
  sim.goTo(later)
  sim.failNext(true)
  sim.voice.space()
  await sim.runUntil(sim.now + 10)
  assert.equal(sim.voice.blocked, true)
  assert.equal(sim.running, false)
  sim.voice.space() // 一時停止
  sim.failNext(false)
  sim.voice.retry()
  await sim.runUntil(sim.now + 10)
  assert.equal(sim.running, true)
  // 予定の長さで次の段階へ進む(1 ページめからの合計の時刻まで待たない)
  const length = (rows[later].end - rows[later].start) * 1000
  await sim.runUntil(sim.now + length + 1_000)
  assert.equal(sim.pos, later + 1)
})
