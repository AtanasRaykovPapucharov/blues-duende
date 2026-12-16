<template>
  <div class="trainer bd-card" :class="{ testing: phase === 'test' }">
    <!-- the palo selector: a drop-down whose options show the compás and its accents -->
    <q-select v-if="!fixedStyle" v-model="styleId" :options="styleOptions" emit-value map-options outlined rounded
      :label="$t('trainer.style')" class="palo-select" popup-content-class="palo-popup" options-dense>
      <template #selected>
        <div class="palo-opt sel">
          <div class="palo-head"><span class="serif palo-name">{{ styleName }}</span><span class="palo-bpm">{{ COMPAS[styleId].bpm }} {{ $t('trainer.bpm') }}</span></div>
          <MiniCompas :id="styleId" />
        </div>
      </template>
      <template #option="scope">
        <q-item v-bind="scope.itemProps" class="palo-item">
          <div class="palo-opt">
            <div class="palo-head"><span class="serif palo-name">{{ scope.opt.label }}</span><span class="palo-bpm">{{ COMPAS[scope.opt.value].bpm }} {{ $t('trainer.bpm') }}</span></div>
            <MiniCompas :id="scope.opt.value" />
          </div>
        </q-item>
      </template>
    </q-select>
    <div class="q-mt-sm">
      <div class="text-caption muted">{{ $t('trainer.tempo') }}: <b>{{ bpm }}</b> {{ $t('trainer.bpm') }}</div>
      <q-slider v-model="bpm" :min="60" :max="240" :step="5" color="accent" :disable="running" dense />
    </div>

    <!-- the compás wheel -->
    <div class="wheel-wrap" @pointerdown.prevent="tap">
      <svg viewBox="-110 -110 220 220" class="wheel" role="img" :aria-label="$t('trainer.title')">
        <circle r="96" fill="none" stroke="var(--line)" stroke-width="2" stroke-dasharray="3 5" />
        <g v-for="(b, i) in beats" :key="i" :transform="`rotate(${(i / beats.length) * 360 - 90}) translate(78 0) rotate(${-(i / beats.length) * 360 + 90})`">
          <circle :r="b.accent ? 15 : 10" :class="['dot', { acc: b.accent, now: i === current, hit: flash[i] === 'hit', miss: flash[i] === 'miss' }]" />
          <text :class="['lbl', { acc: b.accent }]" text-anchor="middle" dy="4">{{ b.label }}</text>
        </g>
        <g class="center">
          <text v-if="phase === 'count'" text-anchor="middle" dy="-4" class="big">{{ $t('trainer.countIn') }}</text>
          <text v-else-if="phase === 'test'" text-anchor="middle" dy="-2" class="big">{{ $t('trainer.tap') }}</text>
          <text v-else-if="result" text-anchor="middle" dy="-2" class="big" :class="result.pass ? 'okc' : 'koc'">{{ result.pct }}%</text>
          <text v-else text-anchor="middle" dy="-2" class="big">{{ styleName }}</text>
          <text v-if="phase === 'test'" text-anchor="middle" dy="18" class="small">{{ testCompas }} / {{ compases }}</text>
        </g>
      </svg>
      <div class="tap-ripple" :class="{ on: ripple }" />
    </div>

    <div class="row justify-center q-gutter-sm q-mt-sm">
      <q-btn v-if="!running" rounded unelevated no-caps color="secondary" icon="play_arrow" :label="$t('trainer.play')" @click="startListen" />
      <q-btn v-if="running" rounded outline no-caps icon="stop" :label="$t('trainer.stop')" @click="stop()" />
      <q-btn rounded outline no-caps color="secondary" :icon="paused ? 'play_arrow' : 'pause'" :label="paused ? $t('trainer.resume') : $t('trainer.pause')"
        :disable="!running" class="pause-btn" @click="togglePause"><q-tooltip>{{ $t('trainer.spaceKey') }}</q-tooltip></q-btn>
      <q-btn v-if="!running && allowTest" rounded unelevated no-caps color="primary" icon="sports_score" :label="$t('trainer.test')" @click="startTest" />
      <q-btn v-if="phase === 'test'" round unelevated color="accent" text-color="dark" icon="front_hand" size="lg" class="tap-btn" :aria-label="$t('trainer.tap')" @pointerdown.stop.prevent="tap" />
    </div>
    <div class="text-center text-caption muted q-mt-xs">{{ phase === 'test' ? $t('trainer.tapHint') : (allowTest ? $t('trainer.tapHint') : '') }}</div>

    <div v-if="result" class="result q-mt-sm" :class="result.pass ? 'pass' : 'fail'">
      <div class="serif text-h6">{{ result.pass ? $t('trainer.pass', { n: result.pct }) : $t('trainer.fail', { n: result.pct }) }}</div>
      <div class="text-caption">{{ $t('trainer.hits') }}: {{ result.hits }} / {{ result.targets }} · {{ $t('trainer.extra') }}: {{ result.extra }}</div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'
import { COMPAS } from 'src/content/structure'
import MiniCompas from 'components/MiniCompas.vue'
import { useContent } from 'src/content'
import { useMetaStore } from 'stores/meta'
import { audio, clap, tick, pauseAudio, resumeAudio, claim, release, typing } from 'src/composables/palmas'

const props = defineProps({
  styleId: { type: String, default: '' },
  test: { type: Boolean, default: true },
  compases: { type: Number, default: 3 },
  pass: { type: Number, default: 60 },
  useTestTempo: { type: Boolean, default: false }
})
const emit = defineEmits(['result', 'beat'])
const content = useContent()
const meta = useMetaStore()

const fixedStyle = computed(() => !!props.styleId)
const styleId = ref(props.styleId || 'solea')
const allowTest = computed(() => props.test)
const pattern = computed(() => COMPAS[styleId.value] || COMPAS.solea)
const bpm = ref(props.useTestTempo ? pattern.value.test : pattern.value.bpm)
watch(styleId, () => { if (running.value) stop(); bpm.value = pattern.value.bpm; result.value = null })
// the style can also be chosen from outside (the palo list on the Compás page)
watch(() => props.styleId, (v) => { if (v && v !== styleId.value) { stop(); styleId.value = v } })
const beats = computed(() => pattern.value.labels.map((label, i) => ({ label, accent: pattern.value.accents.includes(i) })))
// in the order of the lessons: malagueñas, sevillanas, soleá, tangos, alegrías, bulerías, siguiriyas, rumba
const styleOptions = computed(() => Object.keys(COMPAS).map(k => ({ value: k, label: content.value.lessons[k]?.title || k })))
const styleName = computed(() => content.value.lessons[styleId.value]?.title || styleId.value)

const running = ref(false)
const phase = ref('idle') // idle | listen | count | test | done
const current = ref(-1)
const result = ref(null)
const ripple = ref(false)
const flash = ref({})
const testCompas = ref(0)
const paused = ref(false)

// pausing freezes the audio clock: the palmas, the wheel and the test all wait at the same beat
async function togglePause () {
  if (!running.value) return
  if (!paused.value) { await pauseAudio(); paused.value = true } else { await resumeAudio(); paused.value = false }
}
const stopOnClaim = () => stop(true)

let timer = 0
let raf = 0
let nextTime = 0
let idx = 0
let total = 0
let scheduled = []
let targets = []
let taps = []
let endTime = 0

function interval () { return 60 / bpm.value }

function schedule () {
  const c = audio(); if (!c) return
  while (nextTime < c.currentTime + 0.12 && (total === 0 || idx < total)) {
    const n = beats.value.length
    const i = idx % n
    const b = beats.value[i]
    const compasNo = Math.floor(idx / n)
    const isTest = phase.value !== 'listen' && compasNo >= 1
    if (meta.sound) {
      if (!isTest) b.accent ? clap(nextTime, true) : clap(nextTime, false, 0.7)
      else tick(nextTime, b.accent ? 0.0 : 0.18)
    }
    if (isTest && b.accent) targets.push({ time: nextTime, i, hit: false })
    scheduled.push({ time: nextTime, i, compasNo })
    nextTime += interval()
    idx++
  }
  if (total && idx >= total && !endTime) endTime = nextTime
}

function frame () {
  raf = requestAnimationFrame(frame)
  const c = audio(); if (!c) return
  const now = c.currentTime
  while (scheduled.length && scheduled[0].time <= now) {
    const s = scheduled.shift()
    current.value = s.i
    emit('beat', { i: s.i, accent: beats.value[s.i]?.accent })
    if (phase.value === 'count' && s.compasNo >= 1) phase.value = 'test'
    if (phase.value === 'test') testCompas.value = Math.min(props.compases, s.compasNo)
    // mark missed accents
    const off = offsetOf(rawTaps)
    for (const t of targets) if (!t.hit && !t.missMarked && now - off - t.time > window_()) { t.missMarked = true; mark(t.i, 'miss') }
  }
  if (endTime && now > endTime + window_()) finish()
}

function window_ () { return Math.min(0.14, interval() * 0.38) }

function mark (i, kind) {
  flash.value = { ...flash.value, [i]: kind }
  setTimeout(() => { if (flash.value[i] === kind) { const f = { ...flash.value }; delete f[i]; flash.value = f } }, 260)
}

function begin (mode) {
  const c = audio()
  if (!c) return
  stop(true)
  claim(stopOnClaim)
  result.value = null
  running.value = true
  phase.value = mode === 'test' ? 'count' : 'listen'
  idx = 0; scheduled = []; targets = []; taps = []; rawTaps = []; endTime = 0; testCompas.value = 0
  total = mode === 'test' ? beats.value.length * (1 + props.compases) : 0
  nextTime = c.currentTime + 0.15
  timer = setInterval(schedule, 25)
  schedule()
  frame()
}
function startListen () { begin('listen') }
function startTest () { begin('test') }

// Everyone claps to what they hear, and what they hear comes late: Bluetooth headphones and many phones
// add 100–250 ms. So the trainer learns each player's steady offset from their own taps and forgives it;
// only the scatter around that offset counts.
let rawTaps = []
function offsetOf (times) {
  const half = interval() / 2
  const d = []
  for (const t of times) {
    let best = null
    for (const g of targets) { const x = t - g.time; if (Math.abs(x) < half && (best === null || Math.abs(x) < Math.abs(best))) best = x }
    if (best !== null) d.push(best)
  }
  if (d.length < 2) return 0
  d.sort((a, b) => a - b)
  return Math.max(-0.12, Math.min(0.35, d[Math.floor(d.length / 2)]))
}
function score (offset) {
  const used = new Set()
  let hits = 0, extra = 0
  for (const t0 of rawTaps) {
    const t = t0 - offset
    let best = -1
    targets.forEach((g, k) => { if (!used.has(k) && Math.abs(g.time - t) <= window_() && (best < 0 || Math.abs(g.time - t) < Math.abs(targets[best].time - t))) best = k })
    if (best >= 0) { used.add(best); hits++ } else extra++
  }
  return { hits, extra }
}

function tap () {
  if (paused.value || (phase.value !== 'test' && phase.value !== 'count')) return
  const c = audio(); if (!c) return
  const now = c.currentTime
  if (meta.sound) clap(c.currentTime, true, 0.55)
  ripple.value = true; setTimeout(() => { ripple.value = false }, 140)
  if (phase.value !== 'test') return
  rawTaps.push(now)
  // live feedback with the offset learnt so far
  const t = now - offsetOf(rawTaps)
  let best = null
  for (const g of targets) {
    if (g.hit) continue
    const d = Math.abs(g.time - t)
    if (d <= window_() && (!best || d < Math.abs(best.time - t))) best = g
  }
  if (best) { best.hit = true; mark(best.i, 'hit') } else taps.push(now)
}

function finish () {
  const { hits, extra } = score(offsetOf(rawTaps))
  const pct = targets.length ? Math.max(0, Math.round((hits / (targets.length + extra * 0.5)) * 100)) : 0
  const res = { pct, hits, extra, targets: targets.length, pass: pct >= props.pass, style: styleId.value, bpm: bpm.value, testTempo: bpm.value >= pattern.value.test }
  stop(true)
  phase.value = 'done'
  result.value = res
  emit('result', res)
}

function stop (keepResult) {
  clearInterval(timer); cancelAnimationFrame(raf)
  if (paused.value) { paused.value = false; resumeAudio() }
  release(stopOnClaim)
  running.value = false
  if (!keepResult) result.value = null
  phase.value = 'idle'
  current.value = -1
}

function onKey (e) {
  if (typing(e)) return
  // Space pauses and goes on; Enter (and the on-screen button) claps
  if (e.code === 'Space' && running.value) { e.preventDefault(); if (!e.repeat) togglePause() }
  else if ((e.code === 'Enter' || e.code === 'NumpadEnter') && (phase.value === 'test' || phase.value === 'count')) { e.preventDefault(); if (!e.repeat) tap() }
}
onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => { stop(); window.removeEventListener('keydown', onKey) })
defineExpose({ startTest, stop })
</script>

<style lang="scss" scoped>
.trainer { padding: 16px; }
.palo-select :deep(.q-field__control) { min-height: 66px; border-radius: 16px; }
.palo-select :deep(.q-field__native) { padding: 6px 0; }
.palo-opt { display: flex; flex-direction: column; gap: 4px; width: 100%; }
.palo-head { display: flex; justify-content: space-between; align-items: baseline; gap: 10px; }
.palo-name { font-size: 1.15rem; color: var(--ink); }
.palo-opt.sel .palo-name { color: var(--rose-deep); }
.palo-bpm { font-size: .78rem; color: var(--ink-soft); }
.wheel-wrap { position: relative; max-width: 330px; margin: 0 auto; touch-action: manipulation; user-select: none; cursor: pointer; }
.wheel { width: 100%; display: block; }
.dot { fill: var(--card-solid); stroke: var(--ink); stroke-width: 1.5; transition: transform .08s ease, fill .12s ease; }
.dot.acc { fill: var(--butter); }
.dot.now { fill: var(--sky); transform: scale(1.25); }
.dot.acc.now { fill: var(--rose-deep); }
.dot.hit { fill: var(--mint-deep) !important; transform: scale(1.35); }
.dot.miss { fill: #c9524f !important; }
.lbl { font: 700 10px 'Alegreya', serif; fill: var(--ink); pointer-events: none; }
.lbl.acc { font-size: 12px; }
.big { font: 700 18px 'Cormorant Garamond', serif; fill: var(--ink); }
.small { font: 12px 'Alegreya', serif; fill: var(--ink-soft); }
.okc { fill: var(--mint-deep); } .koc { fill: var(--rose-deep); }
.tap-ripple { position: absolute; inset: 22%; border-radius: 50%; background: var(--rose); opacity: 0; pointer-events: none; transition: opacity .14s ease, transform .14s ease; transform: scale(.7); }
.tap-ripple.on { opacity: .35; transform: scale(1); }
.tap-btn { width: 76px; height: 76px; }
.result { text-align: center; border-radius: 14px; padding: 10px; }
.result.pass { background: var(--mint); }
.result.fail { background: var(--rose); }
.testing .wheel-wrap { filter: drop-shadow(0 0 14px rgba(232, 176, 74, .45)); }
</style>
