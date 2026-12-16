// The microphone check, tested without a microphone: every exercise is "played" by a synthesised guitar
// (with room noise, the palmas of the compás bleeding in, latency and human timing) and must be judged fairly.
import { EXERCISES, midiToHz, judged } from '../src/content/exercises.js'
import { COMPAS } from '../src/content/structure.js'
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
  // the palmas of the compás bleed into the microphone: short bursts of filtered noise on every pulse
  const pulse = (ex.palmas?.pulse || ex.pulse || 1) * beat
  const pal = ex.palmas ? { labels: { length: ex.palmas.labels }, accents: ex.palmas.accents } : COMPAS[ex.id]
  const per = ex.ts[0] * 4 / ex.ts[1]
  for (let k = -Math.round(per / (ex.pulse || 1)); k * pulse < ex.length * beat; k++) {
    const acc = k < 0 ? k === -Math.round(per / (ex.pulse || 1)) : pal.accents.includes(k % pal.labels.length)
    const at = Math.floor((t0 + k * pulse) * SR)
    let prev = 0
    for (let i = 0; i < SR * 0.08; i++) {
      const nz = rnd() * 2 - 1, hp = nz - prev; prev = nz
      if (at + i >= 0 && at + i < out.length) out[at + i] += (acc ? 0.12 : 0.06) * hp * Math.exp(-i / SR / (acc ? 0.03 : 0.018))
    }
  }
  const expected = []
  const judgedList = judged(ex)
  const judge = new Set(judgedList)
  const ignore = []
  ex.notes.forEach((n, k) => {
    if (n.rest) return
    const time = t0 + n.at * beat
    if (judge.has(k)) expected.push({ time, midi: n.midi, dur: n.beats * beat, midis: n.midis, tri: n.triplet })
    else ignore.push(time)
    // "missing": every other judged note is left out (a ligado or a rest does not count)
    const jk = judgedList.indexOf(k)
    if (silent || (skip && (jk < 0 ? k : jk) % skip === 1)) return
    const shift = wrong && k % wrong === 0 ? 2 : 0
    const t = time + latency + jitter * gauss()
    const dur = Math.min(2, n.beats * beat + 0.05)
    // a single note, or a strum: the strings one after another
    const strings = n.strings ? (n.dir === 'u' ? n.strings : [...n.strings].reverse()) : [{ midi: n.midi }]
    const spread = n.triplet ? 0.007 : n.dir === 'u' ? 0.009 : 0.013
    strings.forEach((st, q) => {
      const start = Math.floor((t + q * spread) * SR)
      const buf = ksBuffer(SR, midiToHz(st.midi + shift), dur, k * 7 + q + 3)
      const g = n.strings ? gain * 0.5 : n.lig ? gain * 0.35 : gain // a ligado is soft
      for (let i = 0; i < buf.length && start + i < out.length; i++) if (start + i >= 0) out[start + i] += g * buf[i] * (i > buf.length - 300 ? (buf.length - i) / 300 : 1)
    })
  })
  const heard = hear(out, SR)
  return compare(expected, heard, beat, ignore)
}

const errors = []
const rows = []
for (const ex of Object.values(EXERCISES)) {
  // bars must add up to the time signature
  ex.bars.forEach((b, i) => {
    if (i === 0 && ex.pickup) return // an upbeat is shorter on purpose
    const per = (b.ts || ex.ts)[0] * 4 / (b.ts || ex.ts)[1]
    const s = b.reduce((a, n) => a + n.beats, 0)
    if (Math.abs(s - per) > 1e-6) errors.push(`${ex.id}: bar ${i + 1} has ${s} beats, expected ${per}`)
  })
  const positions = ex.notes.filter(n => !n.rest).flatMap(n => n.strings || [n])
  if (positions.some(n => n.fret < 0 || n.fret > 12 || n.string < 1 || n.string > 6)) errors.push(`${ex.id}: impossible fingering`)
  const chords = ex.notes.some(n => n.strings)

  const perfect = take(ex)
  const late = take(ex, { latency: 0.18 })
  const human = take(ex, { latency: 0.08, jitter: 0.018 })
  const wrong = take(ex, { wrong: 2 })
  const half = take(ex, { skip: 2 })
  const quiet = take(ex, { gain: 0.12 })
  const silent = take(ex, { silent: true })
  if (process.env.DEBUG === ex.id) for (const [k, r] of Object.entries({ perfect, late, human })) console.log(k, r.score, 'extra at', r.extraAt.map(t => ((t - 1 - r.latencyMs / 1000) / (60 / ex.bpm)).toFixed(2) + 'b').join(' '), 'miss', r.notes.map((n, i) => n.status === 'miss' ? i : -1).filter(i => i >= 0).join(','))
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
