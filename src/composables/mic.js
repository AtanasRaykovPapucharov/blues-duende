// Recording the guitar: raw samples through an AudioWorklet, each block stamped with the audio clock,
// so what was heard can be compared with what was scheduled on the same clock.
import { audio } from './palmas'

const WORKLET = `
class BdRecorder extends AudioWorkletProcessor {
  constructor () { super(); this.on = true; this.buf = new Float32Array(2048); this.n = 0; this.t = 0
    this.port.onmessage = (e) => { if (e.data === 'stop') this.on = false } }
  process (inputs) {
    const ch = inputs[0] && inputs[0][0]
    if (ch) {
      if (this.n === 0) this.t = currentTime
      this.buf.set(ch, this.n); this.n += ch.length
      if (this.n >= 2048 - 128) {
        const d = this.buf.slice(0, this.n)
        let s = 0; for (let i = 0; i < d.length; i++) s += d[i] * d[i]
        this.port.postMessage({ t: this.t, d, rms: Math.sqrt(s / d.length) }, [d.buffer])
        this.n = 0
      }
    }
    return this.on
  }
}
registerProcessor('bd-recorder', BdRecorder)
`
let loaded = null

export function micSupported () {
  return typeof window !== 'undefined' && !!navigator.mediaDevices?.getUserMedia && typeof window.AudioWorkletNode !== 'undefined'
}

export async function openMic (onLevel) {
  const c = audio()
  if (!c || !micSupported()) throw new Error('unsupported')
  if (c.state === 'suspended') await c.resume()
  const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } })
  if (!loaded) {
    const url = URL.createObjectURL(new Blob([WORKLET], { type: 'application/javascript' }))
    loaded = c.audioWorklet.addModule(url)
  }
  await loaded
  const src = c.createMediaStreamSource(stream)
  const node = new AudioWorkletNode(c, 'bd-recorder', { numberOfInputs: 1, numberOfOutputs: 1, channelCount: 1 })
  const mute = c.createGain(); mute.gain.value = 0
  src.connect(node).connect(mute).connect(c.destination) // pulled by the graph, heard by nobody
  let chunks = []
  let recording = false
  node.port.onmessage = (e) => {
    onLevel?.(e.data.rms)
    if (recording) chunks.push(e.data)
  }
  return {
    sampleRate: c.sampleRate,
    start () { chunks = []; recording = true },
    // everything recorded since start(): one buffer and the audio-clock time of its first sample
    take () {
      recording = false
      if (!chunks.length) return { samples: new Float32Array(0), startTime: 0, sampleRate: c.sampleRate }
      const len = chunks.reduce((s, ch) => s + ch.d.length, 0)
      const samples = new Float32Array(len)
      let o = 0
      for (const ch of chunks) { samples.set(ch.d, o); o += ch.d.length }
      return { samples, startTime: chunks[0].t, sampleRate: c.sampleRate }
    },
    close () {
      recording = false
      try { node.port.postMessage('stop'); src.disconnect(); node.disconnect(); mute.disconnect() } catch (e) { /* already gone */ }
      stream.getTracks().forEach(t => t.stop())
    }
  }
}
