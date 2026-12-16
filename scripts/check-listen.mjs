// The microphone check, tested without a microphone: every exercise is "played" by a synthesised guitar
// (with room noise, the metronome bleeding in, latency and human timing) and must be judged fairly.
import { EXERCISES, midiToHz } from '../src/content/exercises.js'
import { ksBuffer } from '../src/composables/ks.js'
import { hear, compare } from '../src/composables/listen.js'

const SR = 48000
let seed = 7
const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647 }
const gauss = () => { let s = 0; for (let i = 0; i < 6; i++) s += rnd(); return (s - 3) / 1.2 }

function take (ex, { latency = 0, jitter = 0, wrong = 0, skip = 0, silent = false, gain = 0.5 } = {}) {
  const beat = 60 / ex.bpm
  const t0 = 1.0 // count-in ends here
  const len = t0 + ex.length * beat + 1.2
  const out = new Float32Array(Math.floor(len * SR))
  for (let i = 0; i < out.length; i++) out[i] = (rnd() * 2 - 1) * 0.004 // room
  // metronome bleed: short chirps on every beat
  for (let b = 0; b < Math.ceil(ex.length) + 2; b++) {
    const at = Math.floor((t0 - 2 * beat + b * beat) * SR)
    for (let i = 0; i < SR * 0.05; i++) { const t = i / SR, f = 1400 * Math.pow(0.5, t / 0.03); if (at + i >= 0 && at + i < out.length) out[at + i] += 0.05 * Math.sin(2 * Math.PI * f * t) * Math.exp(-t / 0.012) }
  }
  const expected = []
  ex.notes.forEach((n, k) => {
    const time = t0 + n.at * beat
    expected.push({ time, midi: n.midi, dur: n.beats * beat })
    if (silent || (skip && k % skip === 1)) return
    const midi = wrong && k % wrong === 0 ? n.midi + 2 : n.midi
    const start = Math.floor((time + latency + jitter * gauss()) * SR)
    const dur = Math.min(2, n.beats * beat + 0.05)
    const buf = ksBuffer(SR, midiToHz(midi), dur, k + 3)
    for (let i = 0; i < buf.length && start + i < out.length; i++) if (start + i >= 0) out[start + i] += gain * buf[i] * (i > buf.length - 300 ? (buf.length - i) / 300 : 1)
  })
  const heard = hear(out, SR)
  return compare(expected, heard, beat)
}

const errors = []
const rows = []
for (const ex of Object.values(EXERCISES)) {
  // bars must add up to the time signature
  const per = ex.ts[0] * 4 / ex.ts[1]
  ex.bars.forEach((b, i) => { const s = b.reduce((a, n) => a + n.beats, 0); if (Math.abs(s - per) > 1e-6) errors.push(`${ex.id}: bar ${i + 1} has ${s} beats, expected ${per}`) })
  if (ex.notes.some(n => n.fret < 0 || n.fret > 12 || n.string < 1 || n.string > 6)) errors.push(`${ex.id}: impossible fingering`)

  const perfect = take(ex)
  const late = take(ex, { latency: 0.18 })
  const human = take(ex, { latency: 0.08, jitter: 0.018 })
  const wrong = take(ex, { wrong: 2 })
  const half = take(ex, { skip: 2 })
  const quiet = take(ex, { gain: 0.12 })
  const silent = take(ex, { silent: true })
  rows.push([ex.id, perfect.score, late.score + ` (${late.latencyMs}ms)`, human.score, quiet.score, wrong.score, half.score, silent.score])
  if (perfect.score < 92) errors.push(`${ex.id}: a perfect take scored ${perfect.score} (${JSON.stringify(perfect.notes.map(n => n.status))})`)
  if (late.score < 90) errors.push(`${ex.id}: a perfect take through 180 ms of latency scored ${late.score}`)
  if (human.score < 78) errors.push(`${ex.id}: a decent human take scored ${human.score}`)
  if (quiet.score < 85) errors.push(`${ex.id}: a quiet take scored ${quiet.score}`)
  if (wrong.score > 70) errors.push(`${ex.id}: half the notes wrong still scored ${wrong.score}`)
  if (half.score > 65) errors.push(`${ex.id}: half the notes missing still scored ${half.score}`)
  if (silent.score > 0) errors.push(`${ex.id}: silence scored ${silent.score}`)
}
console.log('exercise     perfect  latency       human  quiet  wrong½  missing½  silence')
for (const r of rows) console.log(r.map((v, i) => String(v).padEnd(i === 0 ? 12 : i === 2 ? 14 : 8)).join(' '))
if (errors.length) { console.error(errors.join('\n')); process.exit(1) }
console.log('OK – listening: every exercise is judged fairly')
