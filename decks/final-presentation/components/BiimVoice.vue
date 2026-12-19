<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useNav } from '@slidev/client'
import { useLiveSlide } from '../composables/liveSlide'
import { getElapsed, running, toggle } from '../composables/biimTimer'
import { useSplitPlan } from '../composables/useSplitPlan'
import { AutoSchedule } from '../composables/autoSchedule'

// あかねボイスの読み上げ(public/voice/sNN_J.mp3、NN = ページ、J = そのページの何個目のセリフか)。
// final-presentation では、開いた時点で読み上げとオートモードが ON。
// - Space(または右下のボタン)で再生を始める。予定表と同じ累計時刻で最後まで自動で進み、15:00 で止まる
// - 再生中の Space は一時停止、もう一度押すと再開。タイマーも一緒に止まる
// - 矢印キーでの移動は今まで通り。移動先のセリフから読み上げる
// - a キーでオートモードを切り替える。オフのときは Space で 1 段階進め、その段階のセリフを読む
// - v キーで読み上げを ON / OFF。URL に ?voice=off で読み上げなし、?voice=manual でオートなしで開く
// 発表者の画面だけで鳴らすため、発表者ビューやエクスポートでは何もしない。
const { currentPage, clicks, next, hasNext, total, isPresenter, isPrintMode } = useNav()
const { comments } = useLiveSlide(currentPage)
const { current: currentStep } = useSplitPlan()
const schedule = new AutoSchedule()

const params = new URLSearchParams(location.search || location.hash.split('?')[1] || '')
const mode = params.get('voice')
const enabled = ref(mode !== 'off')
const auto = ref(mode !== 'off' && mode !== 'manual')
// オートモードで Space を押して始めたか。始める前は、ページを移動しても鳴らさない
const started = ref(false)
const paused = ref(false)
// いま音声を鳴らしているか、次の予定時刻を待っているか
let phase: 'idle' | 'playing' | 'waiting' = 'idle'
let audio = new Audio()
let prefetched: HTMLAudioElement | undefined
let plannedEnd: number | undefined
// ブラウザが操作前の再生を止めたとき、押して始めるボタンを出す
const blocked = ref(false)
let timer: ReturnType<typeof setTimeout> | undefined
// 何回目の再生か。ページ移動で古い再生の結果が届いても無視する
let attempt = 0

const waitingForStart = computed(() => enabled.value && auto.value && !started.value && !isPresenter.value && !isPrintMode.value)

function src(page: number, index: number) {
  return `${import.meta.env.BASE_URL}voice/s${String(page).padStart(2, '0')}_${index}.mp3`
}

function stop() {
  attempt++
  audio.pause()
  clearTimeout(timer)
  phase = 'idle'
}

function release(media: HTMLAudioElement) {
  media.pause()
  media.removeAttribute('src')
  media.load()
}

function prefetch(page: number, index: number) {
  if (page > total.value)
    return
  const url = src(page, index)
  if (prefetched?.getAttribute('src') === url)
    return
  if (prefetched)
    release(prefetched)
  prefetched = new Audio()
  prefetched.preload = 'auto'
  prefetched.src = url
  prefetched.load()
}

function play() {
  stop()
  if (!enabled.value || isPresenter.value || isPrintMode.value)
    return
  if (auto.value && (!started.value || paused.value))
    return
  const index = comments.value.findIndex(c => c.click === clicks.value)
  if (index < 0)
    return
  const url = src(currentPage.value, index)
  if (prefetched?.getAttribute('src') === url) {
    audio.removeEventListener('ended', onEnded)
    release(audio)
    audio = prefetched
    prefetched = undefined
    audio.addEventListener('ended', onEnded)
  }
  else {
    audio.src = url
  }
  const mine = attempt
  const step = currentStep.value
  plannedEnd = step?.cumulative
  phase = 'playing'
  audio.play().then(() => {
    if (mine !== attempt)
      return
    blocked.value = false
    if (auto.value) {
      // 再生が許可される前の待ち時間を発表時間に含めない。
      if (!running.value)
        toggle(currentPage.value, clicks.value)
      schedule.anchor(step?.start ?? 0, getElapsed())
    }
    if (index + 1 < comments.value.length)
      prefetch(currentPage.value, index + 1)
    else
      prefetch(currentPage.value + 1, 0)
  }).catch((e: unknown) => {
    if (mine !== attempt || (e instanceof DOMException && e.name === 'AbortError'))
      return
    blocked.value = true
    console.warn('読み上げを再生できません', audio.src, e)
  })
}

/** 予定表と同じ絶対時刻まで待ってから、次の段階へ進む。 */
function waitThenAdvance() {
  const mine = attempt
  const isLast = !hasNext.value
  // 固定の間を毎回足すと、読み込みや終了通知の遅延が累積する。
  // 予定表と同じ絶対時刻までの残り時間だけ待つ。遅れても音声は切らない。
  const wait = plannedEnd == null ? 600 : schedule.remaining(plannedEnd, getElapsed())
  phase = 'waiting'
  timer = setTimeout(() => {
    if (mine !== attempt || !auto.value || paused.value)
      return
    phase = 'idle'
    if (isLast) {
      auto.value = false
      started.value = false
      if (running.value)
        toggle(currentPage.value, clicks.value)
      return
    }
    next()
  }, wait)
}

function onEnded() {
  if (!auto.value || paused.value)
    return
  waitThenAdvance()
}
audio.addEventListener('ended', onEnded)

watch([currentPage, clicks], ([page, click], [previousPage, previousClick]) => {
  if (page < previousPage || (page === previousPage && click < previousClick))
    schedule.reset()
  play()
})

/** オートモードを今のページから始める。 */
function start() {
  started.value = true
  paused.value = false
  schedule.reset()
  play()
}

function pause() {
  paused.value = true
  clearTimeout(timer)
  if (phase === 'playing')
    audio.pause()
  if (running.value)
    toggle(currentPage.value, clicks.value)
}

function resume() {
  paused.value = false
  if (!running.value)
    toggle(currentPage.value, clicks.value)
  if (phase === 'playing') {
    const mine = attempt
    audio.play().catch((e: unknown) => {
      if (mine === attempt)
        console.warn('読み上げを再開できません', audio.src, e)
    })
  }
  else if (phase === 'waiting') {
    waitThenAdvance()
  }
  else {
    play()
  }
}

function onKey(e: KeyboardEvent) {
  if (e.ctrlKey || e.metaKey || e.altKey || e.repeat)
    return
  const el = e.target as HTMLElement | null
  if (el?.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(el?.tagName ?? ''))
    return
  if (e.key === ' ' && !e.shiftKey && enabled.value && auto.value && !isPresenter.value) {
    // オートモードの Space は、ページ送りではなく 開始 / 一時停止 / 再開
    e.preventDefault()
    e.stopImmediatePropagation()
    if (!started.value)
      start()
    else if (paused.value)
      resume()
    else
      pause()
    return
  }
  if (e.key === 'v') {
    enabled.value = !enabled.value
    if (!enabled.value) {
      auto.value = false
      started.value = false
    }
    enabled.value ? play() : stop()
  }
  else if (e.key === 'a') {
    auto.value = !auto.value
    paused.value = false
    if (auto.value) {
      enabled.value = true
      start()
    }
    else {
      started.value = false
      stop()
    }
  }
}
onMounted(() => {
  // capture で受け取り、Slidev が Space でページを送るより先に処理する
  window.addEventListener('keydown', onKey, true)
})
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKey, true)
  stop()
  audio.removeEventListener('ended', onEnded)
  release(audio)
  if (prefetched)
    release(prefetched)
})
</script>

<template>
  <button v-if="waitingForStart" class="biim-voice start" @click="start">▶ スペースで再生</button>
  <button v-else-if="enabled && blocked" class="biim-voice start" @click="play">▶ 読み上げを始める</button>
  <button v-else-if="enabled && auto && paused" class="biim-voice start" @click="resume">⏸ 一時停止中(スペースで再開)</button>
  <span v-else-if="enabled" class="biim-voice" :title="auto ? '読み上げ(オートモード)' : '読み上げ'">{{ auto ? '▶︎🔊' : '🔊' }}</span>
</template>

<style scoped>
.biim-voice {
  position: absolute;
  right: 0.4rem;
  bottom: 0.2rem;
  font-size: 0.9rem;
  opacity: 0.7;
}
.biim-voice.start {
  padding: 0.1rem 0.6rem;
  border: 2px solid currentColor;
  border-radius: 6px;
  background: var(--biim-bg, #fff);
  opacity: 1;
  pointer-events: auto;
  cursor: pointer;
}
</style>
