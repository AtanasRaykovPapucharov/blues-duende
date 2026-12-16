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
export function onsets (y, sr) {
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
    let sum = 0, cnt = 0
    for (let k = Math.max(0, f - L); k < Math.min(frames, f + L); k++) { sum += flux[k]; cnt++ }
    const thr = Math.max(1.6 * sum / cnt, 0.12 * p99)
    // a pluck is a rise in level: louder just after than at the quietest moment just before
    let before = Infinity
    for (let k = f - 8; k < f; k++) before = Math.min(before, energy[k])
    const after = Math.max(energy[f + 2] || 0, energy[f + 4] || 0)
    if (v > thr && after > floor && (after > before * 1.15 || (v > 2.2 * thr && after > before * 0.95)) && f - last >= minGap) { out.push((f * hop + N * 0.8) / sr); last = f }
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
  return { midi: best, conf: Math.min(1, (bestS * 6) / (total + 1e-9)), contrast, salience: bestS }
}

// what the microphone heard: [{ time (s, from the start of the buffer), midi, conf }]
export function hear (x, sr, range = [38, 90]) {
  const { y, sr: s2 } = downsample(x, sr)
  const ons = onsets(y, s2)
  return ons.map((t) => {
    const p = newPitch(y, s2, t, range[0], range[1])
    return { time: t, midi: p ? p.midi : null, conf: p ? p.conf : 0, contrast: p ? p.contrast : 0 }
  })
}

// ── comparing with the exercise ─────────────────────────────────────────────────────────────────
const pitchOk = (a, b) => a != null && (Math.abs(a - b) < 0.6 || Math.abs(a - b - 12) < 0.6 || Math.abs(a - b + 12) < 0.6)

/**
 * expected: [{ time (s, same clock as heard), midi, dur (s) }]
 * heard:    [{ time, midi, conf }]
 */
export function compare (expected, heard, beatSec) {
  if (!expected.length) return null
  const lo = Math.min(...expected.map(e => e.midi)) - 5, hi = Math.max(...expected.map(e => e.midi)) + 5
  // only confident pitches in the guitar's range count; clicks and noise are ignored
  const D = heard.filter(h => h.midi != null && h.conf >= 0.55 && (h.contrast == null || h.contrast >= 10) && h.midi >= lo && h.midi <= hi)
  if (!D.length) return { score: 0, silent: true, notes: expected.map(() => ({ status: 'miss' })), pitchPct: 0, rhythmPct: 0, latencyMs: 0, tendencyMs: 0, extra: 0 }

  // 1. a steady offset (sound card + speakers + the player's own habit), voted by matching pitches
  const cands = [0]
  for (const d of D) for (const e of expected) { const o = d.time - e.time; if (o > -0.15 && o < 0.6 && pitchOk(d.midi, e.midi)) cands.push(o) }
  let offset = 0, bestN = -1
  for (const o of cands) {
    let n = 0
    for (const e of expected) if (D.some(d => Math.abs(d.time - e.time - o) < 0.09 && pitchOk(d.midi, e.midi))) n++
    if (n > bestN || (n === bestN && Math.abs(o) < Math.abs(offset))) { bestN = n; offset = o }
  }

  // 2. note by note, in order
  const used = new Set()
  let lastJ = -1, extra = 0
  const notes = expected.map(e => {
    const W = Math.min(0.3, Math.max(0.1, 0.45 * Math.min(e.dur, beatSec)))
    const T = e.time + offset
    let best = -1, bestCost = Infinity
    D.forEach((d, j) => {
      if (used.has(j) || j <= lastJ - 1) return
      const dt = d.time - T
      if (Math.abs(dt) > W) return
      const cost = Math.abs(dt) + (pitchOk(d.midi, e.midi) ? 0 : 1)
      if (cost < bestCost) { bestCost = cost; best = j }
    })
    if (best < 0) return { status: 'miss', W }
    used.add(best); lastJ = Math.max(lastJ, best)
    const d = D[best], dt = d.time - T
    if (!pitchOk(d.midi, e.midi)) return { status: 'pitch', dt, heard: Math.round(d.midi), W }
    const tight = Math.max(0.06, 0.2 * Math.min(e.dur, beatSec))
    return { status: Math.abs(dt) <= tight ? 'good' : 'timing', dt, W }
  })
  const first = expected[0].time + offset - 0.25, lastT = expected[expected.length - 1].time + offset + expected[expected.length - 1].dur + 0.2
  D.forEach((d, j) => { if (!used.has(j) && d.time > first && d.time < lastT) extra++ })

  const ok = notes.filter(n => n.status === 'good' || n.status === 'timing')
  const noteScore = (n) => (n.status === 'good' || n.status === 'timing') ? 0.55 + 0.45 * Math.max(0, 1 - Math.abs(n.dt) / n.W) : n.status === 'pitch' ? 0.1 : 0
  const raw = notes.reduce((s, n) => s + noteScore(n), 0) / notes.length
  const score = Math.max(0, Math.round(raw * 100 - Math.min(20, extra * 2)))
  const tendency = ok.length ? ok.reduce((s, n) => s + n.dt, 0) / ok.length : 0
  return {
    score,
    pitchPct: Math.round(100 * ok.length / notes.length),
    rhythmPct: ok.length ? Math.round(100 * ok.reduce((s, n) => s + Math.max(0, 1 - Math.abs(n.dt) / n.W), 0) / ok.length) : 0,
    latencyMs: Math.round(offset * 1000),
    tendencyMs: Math.round(tendency * 1000),
    extra,
    notes: notes.map(n => ({ status: n.status, dt: n.dt, heard: n.heard }))
  }
}
