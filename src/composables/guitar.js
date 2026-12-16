// A nylon-string guitar for the exercises: Karplus-Strong computed into a buffer, so every pitch is exact
// (a DelayNode inside a feedback loop cannot go under one render quantum, which detunes notes above ~375 Hz).
import { audio, tick } from './palmas'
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

export function note (time, midi, beats, beatSec, vol = 0.55) {
  const c = audio(); if (!c) return null
  const src = c.createBufferSource()
  src.buffer = bufferFor(c, midi)
  const g = c.createGain()
  const end = time + Math.min(2.1, Math.max(0.25, beats * beatSec + 0.08))
  g.gain.setValueAtTime(vol, time)
  g.gain.setValueAtTime(vol, end - 0.06)
  g.gain.linearRampToValueAtTime(0.0001, end) // a damped string: the next note stops this one
  src.connect(g).connect(c.destination)
  src.start(time); src.stop(end + 0.02)
  return src
}

/**
 * Schedules an exercise. Returns the absolute audio-clock times of the count-in end (t0)
 * and of every note, so the page can follow along and the listener can compare.
 * opts: { speed (0.5–1.2), countIn (bars), metronome (ticks under the phrase), guitar (play the notes) }
 */
export function schedule (ex, opts = {}) {
  const c = audio(); if (!c) return null
  const { speed = 1, countIn = 1, metronome = true, guitar = true } = opts
  const beatSec = 60 / (ex.bpm * speed)
  const perBar = ex.ts[0] * 4 / ex.ts[1]
  const start = c.currentTime + 0.25
  const t0 = start + countIn * perBar * beatSec
  const sources = []
  for (let b = 0; b < countIn * perBar; b++) tick(start + b * beatSec, b % perBar === 0 ? 0.42 : 0.26)
  if (metronome) for (let b = 0; b < Math.ceil(ex.length); b++) tick(t0 + b * beatSec, b % perBar === 0 ? 0.16 : 0.09)
  const times = ex.notes.map(n => t0 + n.at * beatSec)
  if (guitar) ex.notes.forEach((n, i) => { const s = note(times[i], n.midi, n.beats, beatSec); if (s) sources.push(s) })
  const end = t0 + ex.length * beatSec
  return {
    start, t0, end, beatSec, times,
    stop () { sources.forEach(s => { try { s.stop() } catch (e) { /* already stopped */ } }) }
  }
}
