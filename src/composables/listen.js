// Listening to the player: find where notes start (spectral flux), what pitch they have (YIN),
// then line them up with the exercise and say how close it was. Pure functions, no Web Audio,
// so the same code is tested in Node with synthesised takes (scripts/check-listen.mjs).

// ── small radix-2 FFT (in place, real input in re[], im[] = 0) ─────────────────────────────────────
function fft (re, im) {
  const n = re.length
  for (let i = 1, j = 0; i < n; i++) {
    let bit = n >> 1
    for (; j & bit; bit >>= 1) j ^= bit
    j ^= bit
    if (i < j) { [re[i], re[j]] = [re[j], re[i]]; [im[i], im[j]] = [im[j], im[i]] }
  }
  for (let len = 2; len <= n; len <<= 1) {
    const ang = -2 * Math.PI / len, wr = Math.cos(ang), wi = Math.sin(ang)
    for (let i = 0; i < n; i += len) {
      let cr = 1, ci = 0
      for (let k = 0; k < len / 2; k++) {
        const a = i + k, b = a + len / 2
        const tr = re[b] * cr - im[b] * ci, ti = re[b] * ci + im[b] * cr
        re[b] = re[a] - tr; im[b] = im[a] - ti; re[a] += tr; im[a] += ti
        const ncr = cr * wr - ci * wi; ci = cr * wi + ci * wr; cr = ncr
      }
    }
  }
}

export function downsample (x, sr, target = 12000) {
  const f = Math.max(1, Math.round(sr / target))
  if (f === 1) return { y: x, sr }
  const y = new Float32Array(Math.floor(x.length / f))
  for (let i = 0; i < y.length; i++) { let s = 0; for (let k = 0; k < f; k++) s += x[i * f + k]; y[i] = s / f }
  return { y, sr: sr / f }
}

// ── onsets ──────────────────────────────────────────────────────────────────────────────────────
export function onsets (y, sr, dbg = null) {
  const N = 512, hop = 64
  const frames = Math.max(0, Math.floor((y.length - N) / hop))
  const win = new Float32Array(N).map((_, i) => 0.5 - 0.5 * Math.cos(2 * Math.PI * i / (N - 1)))
  const maxBin = Math.min(N / 2, Math.floor(4000 / (sr / N)))
  const flux = new Float32Array(frames), energy = new Float32Array(frames)
  let prev = new Float32Array(maxBin)
  const re = new Float32Array(N), im = new Float32Array(N)
  for (let f = 0; f < frames; f++) {
    let e = 0
    for (let i = 0; i < N; i++) { const v = y[f * hop + i]; re[i] = v * win[i]; im[i] = 0; e += v * v }
    energy[f] = Math.sqrt(e / N)
    fft(re, im)
    const cur = new Float32Array(maxBin)
    let fl = 0
    for (let k = 1; k < maxBin; k++) {
      cur[k] = Math.log1p(200 * Math.hypot(re[k], im[k]))
      const d = cur[k] - prev[k]
      if (d > 0) fl += d
    }
    flux[f] = fl; prev = cur
  }
  const raw = flux
  if (dbg) { dbg.flux = flux; dbg.raw = raw; dbg.energy = energy; dbg.hop = hop; dbg.N = N }
  const peakE = energy.reduce((m, v) => Math.max(m, v), 0)
  const floor = peakE * 0.03 // ~ -30 dB under the loudest moment
  const sorted = Array.from(flux).sort((a, b) => a - b)
  const p99 = sorted[Math.floor(sorted.length * 0.99)] || 0
  const out = []
  const minGap = Math.round(0.08 * sr / hop)
  const R = 4, L = 24
  let last = -1e9
  for (let f = 8; f < frames - R; f++) {
    const v = flux[f]
    let peak = true
    for (let k = 1; k <= R && peak; k++) if (v < flux[f - k] || v < flux[f + k]) peak = false
    if (!peak) continue
    // the median of the neighbourhood: dense strums nearby do not raise the bar for this one
    const win = Array.from(flux.subarray(Math.max(0, f - L), Math.min(frames, f + L))).sort((a, b) => a - b)
    const med = win[Math.floor(win.length / 2)]
    const thr = Math.max(1.6 * med, 0.1 * p99) // 1.6: dense strums nearby must not hide this one
    // a pluck does not come out of a fading sound: the level just after must not have dropped
    // (a little, yes: a strum on a chord still ringing from the stroke before barely lifts the level)
    let before = Infinity
    for (let k = f - 8; k < f; k++) before = Math.min(before, energy[k])
    const after = Math.max(energy[f + 2] || 0, energy[f + 4] || 0, energy[f + 6] || 0)
    const strong = v > 2.0 * thr
    if (!(v > thr && after > floor && after > before * (strong ? 0.85 : 0.92))) continue
    if (f - last >= minGap) { out.push((f * hop + N * 0.8) / sr); last = f }
  }
  return out
}

// ── pitch (YIN) ─────────────────────────────────────────────────────────────────────────────────
export function yin (y, sr, from, to, fmin = 70, fmax = 1100) {
  const tauMin = Math.floor(sr / fmax), tauMax = Math.ceil(sr / fmin)
  const W = Math.min(768, to - from - tauMax)
  if (W < 160) return null
  const d = new Float32Array(tauMax + 1)
  for (let tau = 1; tau <= tauMax; tau++) {
    let s = 0
    for (let i = 0; i < W; i++) { const v = y[from + i] - y[from + i + tau]; s += v * v }
    d[tau] = s
  }
  const cm = new Float32Array(tauMax + 1); cm[0] = 1
  let run = 0
  for (let tau = 1; tau <= tauMax; tau++) { run += d[tau]; cm[tau] = run > 0 ? d[tau] * tau / run : 1 }
  let tau = -1
  for (let t = tauMin; t < tauMax; t++) {
    if (cm[t] < 0.15) { while (t + 1 < tauMax && cm[t + 1] < cm[t]) t++; tau = t; break }
  }
  if (tau < 0) { let best = tauMin; for (let t = tauMin; t < tauMax; t++) if (cm[t] < cm[best]) best = t; tau = best }
  const a = cm[tau - 1] ?? cm[tau], b = cm[tau], c = cm[tau + 1] ?? cm[tau]
  const den = a - 2 * b + c
  const t = den ? tau + 0.5 * (a - c) / den : tau
  const hz = sr / t
  return { hz, midi: 69 + 12 * Math.log2(hz / 440), conf: Math.max(0, 1 - b) }
}

// The newest note, not the loudest one: earlier notes may still ring on other strings, so compare the
// spectrum just after the pluck with the one just before it and ask which pitch's harmonics appeared.
function spectrum (y, from, N) {
  const re = new Float32Array(N), im = new Float32Array(N)
  for (let i = 0; i < N; i++) { const v = y[from + i] || 0; re[i] = v * (0.5 - 0.5 * Math.cos(2 * Math.PI * i / (N - 1))); }
  fft(re, im)
  const m = new Float32Array(N / 2)
  for (let k = 0; k < N / 2; k++) m[k] = Math.hypot(re[k], im[k])
  return m
}
export function newPitch (y, sr, at, lo = 38, hi = 90) {
  const N = 2048
  const a = spectrum(y, Math.floor((at + 0.03) * sr), N)
  const b = spectrum(y, Math.max(0, Math.floor((at - 0.02) * sr) - N), N)
  const diff = a.map((v, k) => Math.max(0, v - b[k] * 1.1))
  const bin = sr / N
  const peakAround = (f) => { const c = f / bin, w = Math.max(1, c * 0.03); let m = 0; for (let k = Math.floor(c - w); k <= Math.ceil(c + w); k++) if (k > 0 && k < diff.length) m = Math.max(m, diff[k]); return m }
  let best = null, bestS = 0, total = 0
  const sal_ = {}
  for (let k = 1; k < diff.length; k++) total += diff[k]
  for (let m = lo; m <= hi; m++) {
    const f0 = 440 * Math.pow(2, (m - 69) / 12)
    let sal = 0
    for (let h = 1; h <= 6; h++) { if (h * f0 > sr / 2 - bin) break; sal += peakAround(h * f0) / Math.sqrt(h) }
    sal_[m] = sal
    if (sal > bestS) { bestS = sal; best = m }
  }
  if (best == null || total <= 0) return null
  // harmonic sums like to pick an octave or a twelfth too high (they share harmonics with the truth);
  // go down to the lowest candidate that has a real fundamental of its own and explains enough
  const fund = (m) => peakAround(440 * Math.pow(2, (m - 69) / 12))
  for (const down of [24, 19, 12]) {
    const c = best - down
    if (c >= lo && sal_[c] >= 0.55 * bestS && fund(c) >= 0.25 * fund(best)) { best = c; break }
  }
  // how much the winner stands out from a typical candidate: a played string towers over the rest,
  // a clap or a breath of noise gives every candidate about the same
  const all = Object.values(sal_).sort((x, y) => x - y)
  const typical = all[Math.floor(all.length / 2)] || 1e-9
  const contrast = bestS / typical
  // which pitch classes sound just after the stroke: spectral peaks folded into 12 semitones.
  // A strummed chord piles up on its own notes (even when the same chord was already ringing),
  // a clap in silence spreads evenly over all twelve, a wrong chord lands elsewhere.
  const fold = (spec) => {
    const ch = new Float32Array(12)
    let mx = 0
    for (let k = 2; k < spec.length - 1; k++) mx = Math.max(mx, spec[k])
    for (let k = Math.ceil(60 / bin); k < Math.min(spec.length - 1, 2500 / bin); k++) {
      const v = spec[k]
      if (v < mx * 0.08 || v < spec[k - 1] || v < spec[k + 1]) continue
      const m = 69 + 12 * Math.log2((k * bin) / 440)
      const r = Math.round(m)
      if (Math.abs(m - r) < 0.4) ch[((r % 12) + 12) % 12] += v
    }
    return ch
  }
  const chroma = fold(a)
  return { midi: best, conf: Math.min(1, (bestS * 6) / (total + 1e-9)), contrast, salience: bestS, chroma }
}

// what the microphone heard: [{ time (s, from the start of the buffer), midi, conf }]
export function hear (x, sr, range = [38, 90]) {
  const { y, sr: s2 } = downsample(x, sr)
  const ons = onsets(y, s2)
  return ons.map((t) => {
    const p = newPitch(y, s2, t, range[0], range[1])
    return { time: t, midi: p ? p.midi : null, conf: p ? p.conf : 0, contrast: p ? p.contrast : 0, chroma: p ? p.chroma : null }
  })
}

// ── comparing with the exercise ─────────────────────────────────────────────────────────────────
const near = (a, b) => Math.abs(a - b) < 0.6 || Math.abs(a - b - 12) < 0.6 || Math.abs(a - b + 12) < 0.6
// a single note must be the same note (an octave either way is forgiven); a strum must bring mostly
// the chord's own pitch classes (a clap or the wrong chord does not)
export function chordFit (chroma, midis) {
  if (!chroma) return 0
  const pcs = new Set(midis.map(m => ((m % 12) + 12) % 12))
  let inside = 0, total = 0
  chroma.forEach((v, pc) => { total += v; if (pcs.has(pc)) inside += v })
  return total > 0 ? inside / total : 0
}
const pitchOk = (d, e) => e.midis ? chordFit(d.chroma, e.midis) >= 0.5 : d.midi != null && near(d.midi, e.midi)

/**
 * expected: [{ time (s, same clock as heard), midi, dur (s), midis? (a chord), tri? (part of a fast triplet) }]
 * heard:    [{ time, midi, conf, contrast }]
 * Notes closer than 90 ms (a rasgueado triplet) are heard as one stroke and judged together.
 * ignore: times of sounds that belong to the piece but are not judged (ligados, golpes): never counted as extra.
 */
export function compare (expectedIn, heard, beatSec, ignore = []) {
  if (!expectedIn.length) return null
  // group the strokes that are too fast to tell apart
  const groupOf = []
  const expected = []
  let prev = null
  expectedIn.forEach((e, i) => {
    const last = expected[expected.length - 1]
    const glue = prev && ((prev.tri && e.time - prev.time < 0.1) || e.time - prev.time < 0.06)
    if (last && glue) { last.dur = e.time + e.dur - last.time; groupOf[i] = expected.length - 1 } else { expected.push({ ...e }); groupOf[i] = expected.length - 1 }
    prev = e
  })
  const all = expected.flatMap(e => e.midis || [e.midi])
  const lo = Math.min(...all) - 5, hi = Math.max(...all) + 5
  // confident pitches in the guitar's range; clicks, claps and noise are ignored for single notes
  const sure = (h) => h.midi != null && h.conf >= 0.55 && (h.contrast == null || h.contrast >= 10) && h.midi >= lo && h.midi <= hi
  const usable = (h, e) => e.midis ? chordFit(h.chroma, e.midis) >= 0.5 : sure(h)
  if (!heard.some(h => sure(h) || expected.some(e => e.midis && usable(h, e)))) {
    return { score: 0, silent: true, notes: expectedIn.map(() => ({ status: 'miss' })), pitchPct: 0, rhythmPct: 0, latencyMs: 0, tendencyMs: 0, extra: 0 }
  }

  // 1. a steady offset (sound card + speakers + the player's own habit), voted by matching onsets
  const cands = [0]
  for (const d of heard) for (const e of expected) { const o = d.time - e.time; if (o > -0.15 && o < 0.6 && usable(d, e) && pitchOk(d, e)) cands.push(o) }
  // each stroke votes by how closely it fits, not just whether it falls inside the window: with fast strokes
  // (a triplet every 110 ms) a wrong offset still lands many strokes near some other stroke
  let offset = 0, bestN = -1
  for (const o of cands) {
    let n = 0
    for (const e of expected) {
      let close = Infinity
      for (const d of heard) { const x = Math.abs(d.time - e.time - o); if (x < 0.06 && x < close && usable(d, e) && pitchOk(d, e)) close = x }
      if (close < 0.06) n += 1 - close / 0.06 * 0.7
    }
    if (n > bestN + 1e-9 || (Math.abs(n - bestN) < 1e-9 && Math.abs(o) < Math.abs(offset))) { bestN = n; offset = o }
  }

  // 2. stroke by stroke, in order
  const used = new Set()
  let extra = 0
  const extraAt = []
  const judged = expected.map(e => {
    const W = Math.min(0.3, Math.max(e.midis ? 0.07 : 0.1, 0.45 * Math.min(e.dur, beatSec)))
    const T = e.time + offset
    let best = -1, bestCost = Infinity
    heard.forEach((d, j) => {
      if (used.has(j) || !usable(d, e)) return
      const dt = d.time - T
      if (Math.abs(dt) > W) return
      const cost = Math.abs(dt) + (pitchOk(d, e) ? 0 : 1)
      if (cost < bestCost) { bestCost = cost; best = j }
    })
    if (best < 0) return { status: 'miss', W }
    used.add(best)
    const d = heard[best], dt = d.time - T
    if (!pitchOk(d, e)) return { status: 'pitch', dt, heard: Math.round(d.midi), W }
    const tight = Math.max(e.midis ? 0.045 : 0.06, 0.2 * Math.min(e.dur, beatSec))
    return { status: Math.abs(dt) <= tight ? 'good' : 'timing', dt, W }
  })
  const first = expected[0].time + offset - 0.25, lastT = expected[expected.length - 1].time + offset + expected[expected.length - 1].dur + 0.2
  // an unmatched onset right after a matched one (or just before it: the first strings of a strum) is the same
  // stroke heard twice, not an extra note
  const matchedTimes = [...used].map(j => heard[j].time)
  heard.forEach((d, j) => {
    if (used.has(j) || !sure(d) || d.time <= first || d.time >= lastT) return
    if (matchedTimes.some(t => d.time - t > 0 && d.time - t < 0.12)) return
    if (matchedTimes.some(t => t - d.time > 0 && t - d.time < 0.05)) return
    // sounds that belong to the piece but are not judged (a ligado, a golpe) are not extra notes either
    if (ignore.some(t => Math.abs(d.time - t - offset) < 0.12)) return
    // a strummed chord rings on and may be heard again as it fades: that is not an extra stroke
    const ringing = expected.find(e => e.midis && d.time - offset >= e.time && d.time - offset < e.time + e.dur + 0.05)
    if (ringing && chordFit(d.chroma, ringing.midis) >= 0.5) return
    extra++; extraAt.push(d.time)
  })

  const ok = judged.filter(n => n.status === 'good' || n.status === 'timing')
  const noteScore = (n) => (n.status === 'good' || n.status === 'timing') ? 0.55 + 0.45 * Math.max(0, 1 - Math.abs(n.dt) / n.W) : n.status === 'pitch' ? 0.1 : 0
  const raw = judged.reduce((s, n) => s + noteScore(n), 0) / judged.length
  const score = Math.max(0, Math.round(raw * 100 - Math.min(20, extra * 2)))
  const tendency = ok.length ? ok.reduce((s, n) => s + n.dt, 0) / ok.length : 0
  return {
    score,
    pitchPct: Math.round(100 * ok.length / judged.length),
    rhythmPct: ok.length ? Math.round(100 * ok.reduce((s, n) => s + Math.max(0, 1 - Math.abs(n.dt) / n.W), 0) / ok.length) : 0,
    latencyMs: Math.round(offset * 1000),
    tendencyMs: Math.round(tendency * 1000),
    extra,
    extraAt,
    // back to one verdict per written note
    notes: expectedIn.map((_, i) => { const n = judged[groupOf[i]]; return { status: n.status, dt: n.dt, heard: n.heard } })
  }
}
