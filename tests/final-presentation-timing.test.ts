import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { test } from 'node:test'
import { slideSteps } from '../decks/final-presentation/composables/splitSteps.ts'
import { elapsed, parseEst, recordSplit, reset, running, splitKey, splits, toggle } from '../decks/final-presentation/composables/biimTimer.ts'
import { AutoSchedule } from '../decks/final-presentation/composables/autoSchedule.ts'

// liveSlide.ts は Slidev のクライアントを読み込むので、parseComments と同じ規則をここに写す
function parseComments(note: string) {
  const comments: { click: number, text: string }[] = []
  let prev = -1
  for (const raw of note.split('\n')) {
    const line = raw.trim()
    if (!line)
      continue
    const m = line.match(/^\[click(?::(\d+)|\+(\d+))?\]\s*/)
    const click = m?.[1] != null ? Number(m[1]) : m?.[2] != null ? prev + Number(m[2]) : prev + 1
    comments.push({ click: Math.max(click, 0), text: m ? line.slice(m[0].length) : line })
    prev = Math.max(click, 0)
  }
  return comments
}

const deck = new URL('../decks/final-presentation/', import.meta.url)
const text = readFileSync(new URL('slides.md', deck), 'utf8')
const voice = JSON.parse(readFileSync(new URL('voice-durations.json', deck), 'utf8')) as {
  gap: number
  total: number
  durations: Record<string, number>
}

const slides = text.split(/\n(?=---\ntitle: )/).map((part, i) => {
  const notes = [...part.matchAll(/<!--\n([\s\S]*?)\n-->/g)]
  const comments = parseComments(notes.at(-1)?.[1] ?? '')
  const est = parseEst(part.match(/^est: (.*)$/m)?.[1]) ?? Number.NaN
  const clickEst = JSON.parse(part.match(/^clickEst: (.*)$/m)?.[1] ?? 'null')
  const steps = slideSteps(i + 1, comments.map(c => c.click), est, clickEst)
  return { page: i + 1, comments, est, clickEst, steps }
})

test('the deck adds up to exactly 15:00', () => {
  assert.equal(voice.total, 900)
  assert.equal(slides.reduce((sum, s) => sum + s.est, 0), 900)
})

test('every page has measured click deadlines that end at its est', () => {
  for (const s of slides) {
    assert.ok(Array.isArray(s.clickEst), `page ${s.page} has no clickEst`)
    assert.equal(s.clickEst.length, s.steps.length, `page ${s.page}`)
    assert.deepEqual(s.steps.map(step => step.end), s.clickEst, `page ${s.page}`)
  }
})

test('every line of narration has its audio file, and no audio is left over', () => {
  const names = slides.flatMap(s => s.comments.map((_, j) => `s${String(s.page).padStart(2, '0')}_${j}`))
  assert.deepEqual([...names].sort(), Object.keys(voice.durations).sort())
  for (const name of names)
    assert.ok(existsSync(new URL(`public/voice/${name}.mp3`, deck)), name)
})

test('every click step leaves room for its audio and the gap', () => {
  for (const s of slides) {
    s.steps.forEach((step, click) => {
      const start = click ? s.steps[click - 1].end : 0
      const audio = s.comments
        .map((c, j) => (c.click === click ? voice.durations[`s${String(s.page).padStart(2, '0')}_${j}`] : 0))
        .reduce((a, b) => a + b, 0)
      assert.ok(step.end - start >= audio + voice.gap - 1e-6, `page ${s.page} step ${click + 1}: ${step.end - start}s < ${audio}s + gap`)
    })
  }
})

test('auto mode played straight through ends at 15:00 even with load delays', () => {
  // useSplitPlan と同じ累計の予定を作り、BiimVoice と同じ規則で送る:
  // 音声は途中で切らず、終わったら予定の終了時刻まで待つ。各音声の開始は 80 ms 遅れるものとする
  const rows: { start: number, end: number, audio: number }[] = []
  let sum = 0
  for (const s of slides) {
    s.steps.forEach((step, click) => {
      const audio = s.comments
        .map((c, j) => (c.click === click ? voice.durations[`s${String(s.page).padStart(2, '0')}_${j}`] : 0))
        .reduce((a, b) => a + b, 0)
      rows.push({ start: sum + (click ? s.steps[click - 1].end : 0), end: sum + step.end, audio })
    })
    sum += s.est
  }
  const schedule = new AutoSchedule()
  let now = 0 // タイマーの経過時間(ms)
  for (const row of rows) {
    now += 80
    schedule.anchor(row.start, now)
    now += row.audio * 1000
    const wait = schedule.remaining(row.end, now)
    assert.ok(wait >= 0)
    now += wait
  }
  // 最初の読み込みの遅れはタイマー開始前なので除くと、ちょうど 900 秒
  assert.ok(Math.abs(now - 80 - 900_000) < 1, `${now}`)
})

test('resuming on another step keeps the split the pause recorded', () => {
  globalThis.requestAnimationFrame ??= (() => 1) as typeof requestAnimationFrame
  globalThis.cancelAnimationFrame ??= (() => {}) as typeof cancelAnimationFrame
  reset()
  elapsed.value = 1000
  toggle(1, 0) // 動かす
  toggle(1, 0) // 1 段目で止める → 1 段目の記録ができる
  const kept = splits[splitKey(1, 0)]
  assert.ok(kept != null)
  toggle(1, 1) // 止めたまま 2 段目へ動いてから再開
  assert.equal(splits[splitKey(1, 0)], kept)
  toggle(1, 1)
  reset()
  assert.equal(running.value, false)
  void recordSplit
})
