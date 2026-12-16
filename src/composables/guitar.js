// A nylon-string guitar for the exercises: Karplus-Strong computed into a buffer, so every pitch is exact
// (a DelayNode inside a feedback loop cannot go under one render quantum, which detunes notes above ~375 Hz).
import { audio, clap } from './palmas'
import { midiToHz } from 'src/content/exercises'
import { ksBuffer } from './ks.js'

const cache = new Map()

function bufferFor (c, midi) {
  const key = c.sampleRate + ':' + midi
  if (!cache.has(key)) {
    const data = ksBuffer(c.sampleRate, midiToHz(midi), 2.2, midi)
    const b = c.createBuffer(1, data.length, c.sampleRate)
    b.copyToChannel(data, 0)
    cache.set(key, b)
  }
  return cache.get(key)
}

export function note (time, midi, beats, beatSec, vol = 0.55, dest = null) {
  const c = audio(); if (!c) return null
  const src = c.createBufferSource()
  src.buffer = bufferFor(c, midi)
  const g = c.createGain()
  const end = time + Math.min(2.1, Math.max(0.25, beats * beatSec + 0.08))
  g.gain.setValueAtTime(vol, time)
  g.gain.setValueAtTime(vol, end - 0.06)
  g.gain.linearRampToValueAtTime(0.0001, end) // a damped string: the next note stops this one
  src.connect(g).connect(dest || c.destination)
  src.start(time); src.stop(end + 0.02)
  return src
}

// a golpe: the ring finger taps the soundboard, a dull knock under the chord
export function golpe (time, dest = null) {
  const c = audio(); if (!c) return
  const len = Math.floor(c.sampleRate * 0.09)
  const b = c.createBuffer(1, len, c.sampleRate)
  const d = b.getChannelData(0)
  for (let i = 0; i < len; i++) { const t = i / c.sampleRate; d[i] = (Math.sin(2 * Math.PI * 110 * t) * 0.8 + (Math.random() * 2 - 1) * 0.35) * Math.exp(-t / 0.018) }
  const src = c.createBufferSource(); src.buffer = b
  const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 900
  const g = c.createGain(); g.gain.value = 0.7
  src.connect(lp).connect(g).connect(dest || c.destination)
  src.start(time)
}

/**
 * Schedules an exercise. Returns the absolute audio-clock times of the count-in end (t0)
 * and of every note, so the page can follow along and the listener can compare.
 * opts: { speed (0.5–1.2), compas (the palo's palmas pattern), compasOn (palmas under the phrase), countIn, guitar }
 * The palmas keep the palo's compás under the music, with the accents louder. Everything goes through
 * buses: the compás can be muted while it plays, and stop() silences even what was already scheduled.
 */
export function schedule (ex, opts = {}) {
  const c = audio(); if (!c) return null
  const { speed = 1, compas = null, compasOn = true, guitar = true } = opts
  const beatSec = 60 / (ex.bpm * speed)
  const perBar = ex.ts[0] * 4 / ex.ts[1]
  // the palo's compás: one clap per pulse, accents where the palo puts them
  // (an exercise may bring its own count, e.g. sevillanas counted in eighths 1–6 from the upbeat)
  const pat = ex.palmas
    ? { labels: Array.from({ length: ex.palmas.labels }, (_, i) => String(i + 1)), accents: ex.palmas.accents }
    : compas || { labels: Array.from({ length: perBar }, (_, i) => String(i + 1)), accents: [0] }
  const step = ex.palmas?.pulse || ex.pulse || 1
  const from = ex.palmas?.start || 0
  // before the first note, always one full compás of palmas, flowing straight into the music:
  // a count of 12 (a count of 6 goes round twice; tangos and rumba keep their own 8)
  const L = pat.labels.length
  // countIn: 'compas' (palmas, the default), 'silent' (one bar counted on screen only) or 'none'
  const countIn = opts.countIn || 'compas'
  const countN = countIn === 'compas' ? (L < 12 && 12 % L === 0 ? 12 : L) : 0
  const silentBar = countIn === 'silent' ? perBar : 0
  const start = c.currentTime + 0.25
  const t0 = countIn === 'compas' ? start + (countN * step - from) * beatSec : start + silentBar * beatSec
  const out = c.createGain(); out.connect(c.destination)
  const palmas = c.createGain(); palmas.gain.value = compasOn ? 1 : 0; palmas.connect(out)
  const sources = []
  for (let k = 0; k < countN; k++) {
    const acc = pat.accents.includes(k % L)
    clap(start + k * step * beatSec, acc, acc ? 0.85 : 0.5, out)
  }
  // and the compás under the phrase, which the switch can mute
  const n = Math.floor((ex.length - from) / step + 1e-6)
  for (let k = 0; k < n; k++) {
    const acc = pat.accents.includes(k % L)
    clap(t0 + (from + k * step) * beatSec, acc, acc ? 0.8 : 0.45, palmas)
  }
  const times = ex.notes.map(n => t0 + n.at * beatSec)
  if (guitar) ex.notes.forEach((n, i) => {
    if (n.strings) { // a strum: the strings one after another, bass to treble (down) or back (up)
      const order = n.dir === 'u' ? n.strings : [...n.strings].reverse()
      const spread = n.triplet ? 0.007 : n.dir === 'u' ? 0.009 : 0.013
      const vol = (n.accent ? 0.34 : 0.26) * (n.dir === 'u' ? 0.8 : 1)
      order.forEach((st, k) => { const s = note(times[i] + k * spread, st.midi, n.beats, beatSec, vol, out); if (s) sources.push(s) })
      if (n.golpe) golpe(times[i], out)
    } else {
      const s = note(times[i], n.midi, n.hold || n.beats, beatSec, 0.55, out); if (s) sources.push(s) // a held bass rings on
    }
  })
  const end = t0 + ex.length * beatSec
  let stopped = false
  return {
    start, t0, end, beatSec, times,
    count: countIn === 'compas'
      ? { n: countN, step: step * beatSec, labels: pat.labels }
      : { n: silentBar, step: beatSec, labels: Array.from({ length: Math.max(1, silentBar) }, (_, i) => String(i + 1)) },
    setCompas (on) { if (!stopped) palmas.gain.setTargetAtTime(on ? 1 : 0, c.currentTime, 0.01) },
    stop () {
      if (stopped) return
      stopped = true
      sources.forEach(s => { try { s.stop() } catch (e) { /* already stopped */ } })
      try { out.gain.setTargetAtTime(0, c.currentTime, 0.008) } catch (e) { /* closed */ }
      setTimeout(() => { try { palmas.disconnect(); out.disconnect() } catch (e) { /* already gone */ } }, 80)
    }
  }
}
