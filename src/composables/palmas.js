// Synthesised palmas (hand claps), cajón-like ticks and a guitar-ish pluck with WebAudio. No audio files.
let ctx = null
let noise = null
let held = false // paused by the player: nothing may wake the clock until it says so

export function audio () {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext
    if (!AC) return null
    ctx = new AC()
    const len = Math.floor(ctx.sampleRate * 0.25)
    noise = ctx.createBuffer(1, len, ctx.sampleRate)
    const d = noise.getChannelData(0)
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1
  }
  if (ctx.state === 'suspended' && !held) ctx.resume()
  return ctx
}

/** pause / go on: freezes the audio clock, so everything scheduled on it waits in place */
export async function pauseAudio () { held = true; if (ctx) await ctx.suspend() }
export async function resumeAudio () { held = false; if (ctx) await ctx.resume() }

/** a key pressed while writing in a field belongs to the field */
export function typing (e) { const el = e.target; return !!el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName)) }

// one player at a time (the exercise, the compás trainer…): starting one stops the other
let owner = null
export function claim (stop) { if (owner && owner !== stop) { const o = owner; owner = null; o() } owner = stop }
export function release (stop) { if (owner === stop) owner = null }

/** a hand clap; accent = palma clara (bright, loud), otherwise palma sorda (muffled) */
export function clap (time, accent = false, vol = 1, dest = null) {
  if (!(vol > 0.001)) return
  const c = audio(); if (!c) return
  // three micro-bursts make it sound like real hands
  for (let k = 0; k < 3; k++) {
    const t = time + k * 0.008
    const src = c.createBufferSource(); src.buffer = noise
    const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = accent ? 2100 : 1100; bp.Q.value = accent ? 1.4 : 0.9
    const hp = c.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = accent ? 800 : 400
    const g = c.createGain()
    const peak = (accent ? 0.9 : 0.42) * vol * (k === 2 ? 1 : 0.55)
    const dec = k === 2 ? (accent ? 0.09 : 0.06) : 0.012
    g.gain.setValueAtTime(0.0001, t)
    g.gain.exponentialRampToValueAtTime(peak, t + 0.002)
    g.gain.exponentialRampToValueAtTime(0.0001, t + dec)
    src.connect(bp).connect(hp).connect(g).connect(dest || c.destination)
    src.start(t, Math.random() * 0.1); src.stop(t + dec + 0.02)
  }
}

/** a soft wooden tick to keep the pulse */
export function tick (time, vol = 0.25, dest = null) {
  if (!(vol > 0.001)) return
  const c = audio(); if (!c) return
  const o = c.createOscillator(); o.type = 'triangle'; o.frequency.setValueAtTime(1400, time); o.frequency.exponentialRampToValueAtTime(700, time + 0.03)
  const g = c.createGain()
  g.gain.setValueAtTime(0.0001, time); g.gain.exponentialRampToValueAtTime(vol, time + 0.002); g.gain.exponentialRampToValueAtTime(0.0001, time + 0.05)
  o.connect(g).connect(dest || c.destination); o.start(time); o.stop(time + 0.06)
}

/** a plucked string (Karplus-Strong-ish with a filtered noise burst through a comb) */
export function pluck (time, freq = 164.8, vol = 0.35) {
  const c = audio(); if (!c) return
  const src = c.createBufferSource(); src.buffer = noise
  const g0 = c.createGain(); g0.gain.setValueAtTime(1, time); g0.gain.exponentialRampToValueAtTime(0.0001, time + 0.02)
  const delay = c.createDelay(0.05); delay.delayTime.value = 1 / freq
  const fb = c.createGain(); fb.gain.value = 0.985
  const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 3200
  const out = c.createGain(); out.gain.setValueAtTime(vol, time); out.gain.exponentialRampToValueAtTime(0.0001, time + 2.2)
  src.connect(g0).connect(delay); delay.connect(lp).connect(fb).connect(delay); lp.connect(out).connect(c.destination)
  src.start(time); src.stop(time + 0.03)
  setTimeout(() => { try { delay.disconnect(); fb.disconnect(); lp.disconnect(); out.disconnect() } catch (e) { /* */ } }, (time - c.currentTime + 2.4) * 1000)
}

const STR = [82.41, 110, 146.83, 196, 246.94, 329.63]
/** strum a chord shape [6..1] with frets (-1 muted) */
export function strum (shape, time, down = true, vol = 0.22) {
  const c = audio(); if (!c) return
  const order = down ? [0, 1, 2, 3, 4, 5] : [5, 4, 3, 2, 1, 0]
  order.forEach((s, k) => {
    const f = shape[s]
    if (f < 0) return
    pluck(time + k * 0.012, STR[s] * Math.pow(2, f / 12), vol)
  })
}
