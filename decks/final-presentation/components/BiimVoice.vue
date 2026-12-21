<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useNav } from '@slidev/client'
import { useLiveSlide } from '../composables/liveSlide'
import { autoStartHeld, getElapsed, running, toggle } from '../composables/biimTimer'
import { useSplitPlan } from '../composables/useSplitPlan'
import { VoiceController } from '../composables/voiceController'

// あかねボイスの読み上げ(public/voice/sNN_J.mp3、NN = ページ、J = そのページの何個目のセリフか)。
// final-presentation では、開いた時点で読み上げとオートモードが ON。
// - Space で再生を始める(再生中・一時停止中の表示は出さない)。予定表と同じ累計時刻で最後まで自動で進み、15:00 で止まる
// - 再生中の Space は一時停止、もう一度押すと再開。タイマーも一緒に止まる
// - 矢印キーでの移動は今まで通り。移動先のセリフから読み上げる
// - a キーでオートモードを切り替える。オフのときは Space で 1 段階進め、その段階のセリフを読む
// - v キーで読み上げを ON / OFF。URL に ?voice=off で読み上げなし、?voice=manual でオートなしで開く
// 発表者の画面だけで鳴らすため、発表者ビューやエクスポートでは何もしない。
// 再生の決まりは composables/voiceController.ts にあり、tests/final-presentation-voice.test.ts で確かめる。
const { currentPage, clicks, next, hasNext, total, isPresenter, isPrintMode } = useNav()
const { comments } = useLiveSlide(currentPage)
const { current: currentStep } = useSplitPlan()

const params = new URLSearchParams(location.search || location.hash.split('?')[1] || '')
const mode = params.get('voice')
// 画面の表示を、コントローラーの状態に合わせて描き直すための印
const version = ref(0)

const voice = new VoiceController({
  createAudio: () => new Audio(),
  src: (page, index) => `${import.meta.env.BASE_URL}voice/s${String(page).padStart(2, '0')}_${index}.mp3`,
  position: () => ({
    page: currentPage.value,
    click: clicks.value,
    index: comments.value.findIndex(c => c.click === clicks.value),
    segments: comments.value.length,
    hasNext: hasNext.value,
    total: total.value,
    plannedStart: currentStep.value?.start,
    plannedEnd: currentStep.value?.cumulative,
  }),
  next: () => next(),
  elapsed: getElapsed,
  running: () => running.value,
  toggleTimer: () => toggle(currentPage.value, clicks.value),
  setTimeout: (fn, ms) => setTimeout(fn, ms),
  clearTimeout: handle => clearTimeout(handle as ReturnType<typeof setTimeout>),
  silent: () => isPresenter.value || isPrintMode.value,
  onState: () => version.value++,
}, { enabled: mode !== 'off', auto: mode !== 'off' && mode !== 'manual' })

const state = computed(() => {
  void version.value
  return {
    waitingForStart: voice.waitingForStart,
    blocked: voice.enabled && voice.blocked,
    paused: voice.enabled && voice.auto && voice.paused,
    enabled: voice.enabled,
    auto: voice.auto,
  }
})

// 発表者ビューと印刷では読み上げが動かないので、タイマーの自動開始は止めない
watch(() => state.value.enabled && state.value.auto && !isPresenter.value && !isPrintMode.value, held => { autoStartHeld.value = held }, { immediate: true })

watch([currentPage, clicks], ([page, click], [previousPage, previousClick]) => {
  voice.moved(page < previousPage || (page === previousPage && click < previousClick))
})

function onKey(e: KeyboardEvent) {
  if (e.ctrlKey || e.metaKey || e.altKey)
    return
  const el = e.target as HTMLElement | null
  if (el?.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(el?.tagName ?? ''))
    return
  if (e.key === ' ' && !e.shiftKey) {
    // オートモードの Space は、ページ送りではなく 開始 / 一時停止 / 再開。
    // 長押しの繰り返しも Slidev に渡さない(渡すとページが送られ、セリフが途中で切れる)
    if (e.repeat ? voice.handlesSpace() : voice.space()) {
      e.preventDefault()
      e.stopImmediatePropagation()
    }
    return
  }
  if (e.repeat)
    return
  else if (e.key === 'v') {
    voice.toggleVoice()
  }
  else if (e.key === 'a') {
    voice.toggleAuto()
  }
}
onMounted(() => {
  // capture で受け取り、Slidev が Space でページを送るより先に処理する
  window.addEventListener('keydown', onKey, true)
})
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKey, true)
  autoStartHeld.value = false
  voice.dispose()
})
</script>

<template>
  <!-- 再生・一時停止の表示は出さない。ブラウザーが音声の再生を止めたときだけ、再開のボタンを出す -->
  <button v-if="state.blocked" class="biim-voice start" @click="state.paused ? voice.resume() : voice.play()">▶ 読み上げを始める</button>
  <!-- キーボードのない端末向け。始める前だけ、字幕の吹き出しをタップしても始まる(見た目には何も出さない) -->
  <button v-else-if="state.waitingForStart" class="biim-voice-tap" aria-label="読み上げを始める" @click="voice.start()" />
</template>

<style scoped>
.biim-voice {
  position: absolute;
  right: 0.4rem;
  bottom: 0.2rem;
  font-size: 0.9rem;
  opacity: 0.7;
}
.biim-voice-tap {
  position: absolute;
  inset: 0;
  border: 0;
  background: transparent;
  pointer-events: auto;
  cursor: pointer;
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
