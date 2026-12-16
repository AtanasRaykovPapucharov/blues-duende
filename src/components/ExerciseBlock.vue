<template>
  <section class="exercise">
    <div class="ex-head">
      <div class="serif text-h6">{{ $t('exercise.title') }}</div>
      <span class="tag">{{ ex.tsLabel }} · {{ Math.round(ex.bpm * speed) }} {{ $t('trainer.bpm') }}</span>
    </div>
    <p class="muted q-mb-sm">{{ text }}</p>

    <Transition name="fade">
      <div v-if="counting" class="count-in" aria-live="polite">
        <span class="muted">{{ counting.silent ? $t('exercise.countSilent') : $t('exercise.compasFirst') }}</span>
        <b :key="counting.k" class="serif">{{ counting.label }}</b>
        <span class="muted">{{ counting.k }} / {{ counting.n }}</span>
      </div>
    </Transition>
    <NotationTab :exercise="ex" :active="ex.notes[active]?.v ?? -1" :marks="drawnMarks" :label="$t('exercise.notation')" class="ex-notation" />

    <!-- 1. hear it -->
    <div class="ex-controls">
      <q-btn v-if="mode !== 'play'" unelevated rounded no-caps color="secondary" icon="play_arrow" :label="$t('exercise.listen')" :disable="busy" @click="play" />
      <q-btn v-else outline rounded no-caps icon="stop" :label="$t('exercise.stop')" @click="stopAll" />
      <!-- pause freezes everything that sounds: palmas, the count, the notes (and the microphone during a take) and goes on from the same place -->
      <q-btn outline rounded no-caps color="secondary" :icon="paused ? 'play_arrow' : 'pause'" :label="paused ? $t('exercise.resume') : $t('exercise.pause')"
        :disable="!['play', 'count', 'rec'].includes(mode)" class="pause-btn" @click="togglePause"><q-tooltip>{{ $t('trainer.spaceKey') }}</q-tooltip></q-btn>
      <div class="speed">
        <span class="text-caption muted">{{ $t('exercise.speed') }} {{ Math.round(speed * 100) }}%</span>
        <q-slider v-model="speed" :min="0.5" :max="1.2" :step="0.05" dense color="accent" :disable="recording" />
      </div>
      <div class="toggles">
        <q-toggle v-model="withCompas" dense color="primary" :label="$t('exercise.compas')" />
        <q-toggle v-model="loop" dense color="primary" icon="repeat" :label="$t('exercise.loop')" />
      </div>
    </div>

    <!-- 2. play it back -->
    <div class="ex-mic bd-card">
      <div class="row items-center no-wrap q-gutter-sm">
        <q-btn v-if="mode !== 'rec' && mode !== 'count'" unelevated rounded no-caps color="primary" icon="mic" :label="result ? $t('exercise.again') : $t('exercise.record')" :disable="mode === 'play' || mode === 'wait' || !supported" @click="record" />
        <q-btn v-else outline rounded no-caps icon="stop" :label="$t('exercise.stop')" @click="stopAll" />
        <div class="meter" :title="$t('exercise.level')"><i :style="{ width: Math.min(100, level * 900) + '%' }" /></div>
        <q-chip v-if="best" dense icon="emoji_events" color="amber-2" text-color="brown-9" class="q-ml-auto">{{ $t('exercise.best', { n: best }) }}</q-chip>
      </div>
      <div class="text-caption muted q-mt-xs">
        <template v-if="!supported">{{ $t('exercise.unsupported') }}</template>
        <template v-else-if="paused && recording"><b>{{ $t('exercise.paused') }}</b></template>
        <template v-else-if="mode === 'wait'">{{ $t('exercise.permission') }}</template>
        <template v-else-if="mode === 'count'"><b>{{ $t('exercise.countIn') }}</b></template>
        <template v-else-if="mode === 'rec'"><b class="text-primary">{{ $t('exercise.recording') }}</b></template>
        <template v-else-if="mode === 'think'">{{ $t('exercise.analyzing') }}</template>
        <template v-else>{{ $t('exercise.hint') }}</template>
      </div>
      <div v-if="error" class="text-negative q-mt-xs">{{ error }}</div>

      <div v-if="result" class="ex-result" :class="{ pass: result.score >= 70 }">
        <div class="big serif">{{ result.score }}%</div>
        <div class="parts">
          <div><b>{{ result.pitchPct }}%</b><span>{{ $t('exercise.pitch') }}</span></div>
          <div><b>{{ result.rhythmPct }}%</b><span>{{ $t('exercise.rhythm') }}</span></div>
          <div><b>{{ result.latencyMs }} ms</b><span>{{ $t('exercise.latency') }}</span></div>
        </div>
        <p class="q-mb-none q-mt-sm">{{ advice }}</p>
        <div class="legend">
          <span v-for="k in ['good', 'timing', 'pitch', 'miss']" :key="k" :class="'l-' + k"><i />{{ $t('exercise.marks.' + k) }}</span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'
import { useI18n } from 'vue-i18n'
import { useMetaStore } from 'stores/meta'
import { useGameStore } from 'stores/game'
import { EXERCISES, noteName, judged } from 'src/content/exercises'
import { COMPAS, lessonById } from 'src/content/structure'
import TEXTS from 'src/content/exercise-texts'
import { audio, pauseAudio, resumeAudio, claim, release, typing } from 'src/composables/palmas'
import { schedule } from 'src/composables/guitar'
import { micSupported, openMic } from 'src/composables/mic'
import { hear, compare } from 'src/composables/listen'
import NotationTab from 'components/NotationTab.vue'

const props = defineProps({ lessonId: { type: String, required: true } })
const { t } = useI18n()
const meta = useMetaStore()
const game = useGameStore()
const ex = computed(() => EXERCISES[props.lessonId])
const lessonCompas = computed(() => lessonById[props.lessonId]?.compas || props.lessonId)
const text = computed(() => TEXTS[meta.locale]?.[props.lessonId] || '')
const best = computed(() => game.s.lessons[props.lessonId]?.listen || 0)

const speed = ref(1)
const withCompas = ref(true) // palmas in the palo's compás under the audio
const loop = ref(false) // "Чуй го" goes round and round until stopped
const mode = ref('idle') // idle | play | wait | count | rec | think
const busy = computed(() => mode.value !== 'idle')
const recording = computed(() => ['wait', 'count', 'rec', 'think'].includes(mode.value))
const active = ref(-1)
const marks = ref([])
const level = ref(0)
const counting = ref(null) // { k, label, n } while the compás counts in
const result = ref(null)
const error = ref('')
const supported = micSupported()

let plan = null, raf = 0, mic = null, endTimer = 0
let nextPlan = null // the next round of a loop, already scheduled so it follows without a gap
let ringing = [] // earlier rounds, still sounding out their last notes
let withCompasAtStart = true // what the count-in was when the take started
// the timer that ends a take runs on the wall clock, so a pause has to hold it too
let endAt = 0, endFn = null, remaining = 0
const paused = ref(false)
function setEnd (fn, ms) { clearTimeout(endTimer); endFn = fn; endAt = Date.now() + ms; endTimer = setTimeout(fn, ms) }
async function togglePause () {
  const c = audio(); if (!c) return
  if (!paused.value) {
    // suspending the audio clock stops everything scheduled on it, and the recorder with it
    clearTimeout(endTimer)
    remaining = Math.max(0, endAt - Date.now())
    await pauseAudio()
    paused.value = true
  } else {
    await resumeAudio()
    paused.value = false
    if (endFn) setEnd(endFn, remaining)
  }
}

function follow () {
  const c = audio()
  cancelAnimationFrame(raf)
  const step = () => {
    if (!plan) return
    const now = c.currentTime
    if (mode.value === 'count' && now >= plan.t0 - 0.02) mode.value = 'rec'
    // a loop: the next round is booked a little before this one ends, and takes over when it begins
    if (mode.value === 'play' && loop.value && !nextPlan && now > plan.end - 1.2) queueRound()
    if (nextPlan && now >= nextPlan.t0 - 0.01) {
      ringing.push(plan); plan = nextPlan; nextPlan = null
      setEnd(() => { if (mode.value === 'play' && !nextPlan) stopAll() }, (plan.end - now + 0.6) * 1000)
    }
    // the count of the compás before the notes
    const k = Math.floor((now - plan.start) / plan.count.step + 1e-3)
    counting.value = plan.count.n && now >= plan.start - 0.02 && k < plan.count.n ? { k: k + 1, label: plan.count.labels[k % plan.count.labels.length], n: plan.count.n, silent: !withCompasAtStart } : null
    let i = -1
    for (let k = 0; k < plan.times.length; k++) if (now >= plan.times[k] - 0.01) i = k
    active.value = now > plan.end + 0.15 ? -1 : i
    raf = requestAnimationFrame(step)
  }
  step()
}

function queueRound () {
  nextPlan = schedule(ex.value, { speed: speed.value, compas: COMPAS[lessonCompas.value], compasOn: withCompas.value, at: plan.end, seg: ex.value.loopAt, phase: plan.phaseEnd })
}

function play () {
  stopAll()
  claim(stopAll)
  marks.value = []
  // with the compás: a full compás of palmas first and under the notes; without: the music right away
  withCompasAtStart = withCompas.value
  plan = schedule(ex.value, { speed: speed.value, compas: COMPAS[lessonCompas.value], compasOn: withCompas.value, countIn: withCompas.value ? 'compas' : 'none' })
  if (!plan) return
  mode.value = 'play'
  follow()
  setEnd(() => { if (mode.value === 'play' && !nextPlan) stopAll() }, (plan.end - audio().currentTime + 0.6) * 1000)
}

async function record () {
  stopAll()
  error.value = ''
  result.value = null
  marks.value = []
  claim(stopAll)
  mode.value = 'wait'
  try {
    mic = await openMic((rms) => { level.value = level.value * 0.6 + rms * 0.4 })
  } catch (e) {
    mode.value = 'idle'
    error.value = e?.name === 'NotAllowedError' || e?.name === 'SecurityError' ? t('exercise.denied') : t('exercise.unsupported')
    return
  }
  // with the compás: a full compás of palmas to count in and under you; without: one silent bar counted on screen,
  // so you still know when to start. The guide guitar stays silent so the microphone hears only you.
  withCompasAtStart = withCompas.value
  plan = schedule(ex.value, { speed: speed.value, compas: COMPAS[lessonCompas.value], compasOn: withCompas.value, countIn: withCompas.value ? 'compas' : 'silent', guitar: false })
  mic.start()
  mode.value = 'count'
  follow()
  setEnd(analyse, (plan.end - audio().currentTime + 1.2) * 1000)
}

function analyse () {
  if (!mic || !plan) return
  mode.value = 'think'
  const take = mic.take()
  const p = plan
  mic.close(); mic = null
  setTimeout(() => { // let the "listening…" line paint first
    const heard = hear(take.samples, take.sampleRate, [36, 92]).map(h => ({ ...h, time: h.time + take.startTime }))
    // rests and ligados are not judged: they keep no mark
    const idx = judged(ex.value)
    const expected = idx.map(i => { const n = ex.value.notes[i]; return { time: p.times[i], midi: n.midi, dur: n.beats * p.beatSec, midis: n.midis, tri: n.triplet } })
    const ignore = ex.value.notes.map((n, i) => (n.lig || (n.rest && n.golpe) ? p.times[i] : null)).filter(t => t != null)
    const r = compare(expected, heard, p.beatSec, ignore)
    result.value = { ...r, notes: ex.value.notes.map(() => ({ status: null })) }
    idx.forEach((i, k) => { result.value.notes[i] = r.notes[k] })
    marks.value = result.value.notes.map(n => n.status)
    if (!r.silent) game.lessonStep(props.lessonId, 'listen', r.score)
    if (r.silent) error.value = t('exercise.silent')
    plan = null
    active.value = -1
    cancelAnimationFrame(raf)
    mode.value = 'idle'
  }, 30)
}

// a repeated bar is played twice but drawn once: each drawn note shows the weaker of its takes
const RANK = { good: 0, timing: 1, pitch: 2, miss: 3 }
const drawnMarks = computed(() => {
  const out = []
  marks.value.forEach((m, i) => {
    const v = ex.value.notes[i]?.v
    if (v == null || !m) return
    if (out[v] == null || RANK[m] > RANK[out[v]]) out[v] = m
  })
  return out
})

// the compás switch works while it plays; a new tempo while listening starts the exercise again
watch(withCompas, (on) => [plan, nextPlan, ...ringing].forEach(p => p?.setCompas?.(on)))
let restart = 0
watch(speed, () => {
  if (mode.value !== 'play') return
  clearTimeout(restart)
  restart = setTimeout(() => { if (mode.value === 'play') play() }, 300)
})

const advice = computed(() => {
  const r = result.value
  if (!r) return ''
  const wrong = r.notes.map((n, i) => n.status === 'pitch' ? (ex.value.notes[i].strings ? ex.value.notes[i].name : noteName(ex.value.notes[i].midi, ex.value.flats)) : null).filter(Boolean)
  const parts = []
  if (r.score >= 90) parts.push(t('exercise.great'))
  else if (r.score >= 70) parts.push(t('exercise.good'))
  else parts.push(t('exercise.keep'))
  if (wrong.length) parts.push(t('exercise.wrongNotes', { notes: [...new Set(wrong)].join(', ') }))
  if (r.tendencyMs < -35) parts.push(t('exercise.rushing'))
  else if (r.tendencyMs > 35) parts.push(t('exercise.dragging'))
  return parts.join(' ')
})

function stopAll () {
  clearTimeout(endTimer)
  endFn = null
  if (paused.value) { paused.value = false; resumeAudio() }
  release(stopAll)
  clearTimeout(restart)
  cancelAnimationFrame(raf)
  ;[plan, nextPlan, ...ringing].forEach(p => p?.stop?.())
  plan = null; nextPlan = null; ringing = []
  if (mic) { mic.close(); mic = null }
  active.value = -1
  level.value = 0
  counting.value = null
  if (mode.value !== 'think') mode.value = 'idle'
}
// Space pauses and goes on while the exercise sounds
function onKey (e) {
  if (e.code !== 'Space' || typing(e) || !['play', 'count', 'rec'].includes(mode.value)) return
  e.preventDefault()
  if (!e.repeat) togglePause()
}
onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => { stopAll(); window.removeEventListener('keydown', onKey) })
</script>

<style scoped lang="scss">
.exercise { margin-top: 18px; }
.ex-head { display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; }
.ex-notation { background: var(--card-solid); border-radius: 14px; padding: 8px 4px; margin: 4px 0 10px; }
.count-in { display: flex; align-items: baseline; justify-content: center; gap: 12px; margin: 2px 0 6px;
  b { font-size: 2rem; line-height: 1; color: var(--rose-deep); min-width: 1.6em; text-align: center; animation: count-pop .25s ease-out; } }
@keyframes count-pop { from { transform: scale(1.35); opacity: .4; } to { transform: none; opacity: 1; } }
.ex-controls { display: flex; align-items: center; flex-wrap: wrap; gap: 10px 18px; }
.speed { flex: 1 1 160px; min-width: 140px; }
.ex-mic { margin-top: 14px; padding: 14px; }
.pause-btn { flex: none; }
.toggles { display: flex; flex-direction: column; gap: 6px; }
.meter { flex: 1 1 60px; max-width: 160px; height: 6px; border-radius: 99px; background: var(--line); overflow: hidden;
  i { display: block; height: 100%; background: linear-gradient(90deg, #7cc8a0, #f0b44c, #e0607a); transition: width .08s linear; } }
.ex-result { margin-top: 12px; padding: 12px 14px; border-radius: 14px; background: color-mix(in srgb, var(--rose) 40%, transparent);
  &.pass { background: color-mix(in srgb, var(--mint) 70%, transparent); }
  .big { font-size: 2.4rem; line-height: 1; color: var(--rose-deep); }
  .parts { display: flex; gap: 18px; flex-wrap: wrap; margin-top: 6px;
    div { display: flex; flex-direction: column; } b { font-size: 1.1rem; } span { font-size: .78rem; color: var(--ink-soft); } }
}
.legend { display: flex; flex-wrap: wrap; gap: 6px 14px; margin-top: 8px; font-size: .78rem; color: var(--ink-soft);
  span { display: inline-flex; align-items: center; gap: 5px; } i { width: 10px; height: 10px; border-radius: 50%; display: inline-block; }
  .l-good i { background: #3f9a6b; } .l-timing i { background: #c98a12; } .l-pitch i { background: #d1495b; } .l-miss i { background: #9aa0a6; } }
</style>
