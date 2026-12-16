// Karplus-Strong plucked string into a Float32Array (pure: no Web Audio, usable from tests)
export function ksBuffer (sr, freq, seconds = 2.2, seed = 1) {
  const n = Math.floor(sr * seconds)
  const out = new Float32Array(n)
  // loop delay = N samples + ½ (the two-point average) + frac (a first-order all-pass): exactly one period
  const period = sr / freq - 0.5
  let N = Math.floor(period)
  let frac = period - N
  if (frac < 0.1) { N -= 1; frac += 1 } // keep the all-pass in its well-behaved range
  N = Math.max(2, N)
  const coef = (1 - frac) / (1 + frac)
  const buf = new Float32Array(N)
  let r = seed * 9301 + 49297
  const rnd = () => { r = (r * 9301 + 49297) % 233280; return r / 233280 * 2 - 1 }
  // a pluck is a string pulled aside at one point (here 1/5 of its length) and let go: a triangle,
  // which gives a strong fundamental and smoothly falling harmonics; a little noise makes it breathe
  const at = Math.max(1, Math.round(N / 5))
  let lp = 0
  for (let i = 0; i < N; i++) {
    const tri = i < at ? i / at : (N - i) / (N - at)
    lp = lp * 0.6 + rnd() * 0.4
    buf[i] = 0.85 * (tri - 0.5) * 2 + 0.15 * lp
  }
  let mean = 0; for (let i = 0; i < N; i++) mean += buf[i]; mean /= N
  for (let i = 0; i < N; i++) buf[i] -= mean
  const decay = Math.pow(0.5, 1 / (freq * 0.9)) // higher strings die faster, like a real guitar
  let idx = 0, apX = 0, apY = 0, prev = 0
  for (let i = 0; i < n; i++) {
    const x = buf[idx]
    const avg = 0.5 * (x + prev) * decay
    prev = x
    const y = coef * avg + apX - coef * apY // all-pass
    apX = avg; apY = y
    buf[idx] = y
    out[i] = x
    idx = (idx + 1) % N
  }
  // body: a short attack and a fade at the end
  const fade = Math.floor(sr * 0.08)
  for (let i = 0; i < fade; i++) out[n - 1 - i] *= i / fade
  return out
}
