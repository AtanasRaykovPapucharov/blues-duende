// One short single-line exercise per lesson: heard, read (notes + tab) and played back into the microphone.
// Notes are written "string:fret:beats[:finger[:pluck]]" (string 1 = high e, beats in quarter notes,
// finger = left-hand fingering shown by the note, pluck = right hand: p i m a), bars split by "|",
// "|:" and ":|" are repeat signs, a trailing ">" marks a compás accent.
// The palmas under the exercise follow the lesson's compás, one clap per pulse (pulse: beats per clap, default 1).
// Single notes only, so the microphone can follow them.

export const TUNING = [64, 59, 55, 50, 45, 40] // midi of the open strings 1..6 (E4 B3 G3 D3 A2 E2)

const EX = {
  // the thumb exercise from the score: E – G# – B twice, A – C – B, A – G – F, repeat, and home to the low E
  malaguenas: { ts: [3, 4], bpm: 88, flats: false, line: '|: 4:2:1:2:p 3:1:1:1 2:0:1:0 | 4:2:1:2:p 3:1:1:1 2:0:1:0 | 3:2:1:2:p 2:1:1:1 2:0:1:0:p | 3:2:1:2:p 3:0:1:0:p 4:3:1:3:p :| 6:0:3:0:p' },
  sevillanas: { ts: [3, 4], bpm: 108, flats: false, line: '1:0:1 1:0:1 1:1:1 | 1:0:1 2:3:1 2:1:1 | 2:0:1 2:1:1 2:3:1 | 1:0:3' },
  solea: { ts: [3, 4], bpm: 88, flats: false, line: '6:0:1 6:1:1 6:3:1> | 6:1:1 6:0:1 6:1:1> | 6:3:1 5:0:1> 6:3:1 | 6:1:1> 6:1:1 6:0:1>' },
  tangos: { ts: [4, 4], bpm: 84, flats: true, line: '3:2:.5 3:3:.5 3:2:.5 3:0:.5 4:3:.5 4:2:.5 4:3:.5 3:0:.5 | 3:2:4' },
  alegrias: { ts: [3, 4], bpm: 80, flats: false, line: '3:2:.5 2:0:.5 2:2:.5 2:3:.5 1:0:.5 1:2:.5 | 1:4:.5 1:5:.5 1:4:.5 1:2:.5 1:0:.5 2:3:.5 | 2:2:1 2:0:1 3:2:1 | 3:2:3' },
  bulerias: { ts: [3, 4], bpm: 104, flats: true, line: '3:2:1> 3:3:1 2:1:1 | 3:3:1> 3:2:1 3:0:1 | 4:3:1> 4:2:1 4:3:1> | 3:0:1 3:2:2>' },
  seguiriyas: { ts: [6, 4], bpm: 66, flats: true, pulse: 0.5, line: '3:3:1> 3:2:1> 3:0:1.5> 4:3:1.5> 4:2:1> | 4:3:1> 4:2:1> 4:3:1.5> 3:3:1.5> 3:2:1>' },
  rumba: { ts: [4, 4], bpm: 92, flats: false, pulse: 0.5, line: '3:2:.5 2:1:.5 1:0:.5 2:1:.5 2:0:.5 2:3:.5 3:0:.5 2:0:.5 | 3:2:.5 2:1:.5 4:3:.5 3:2:.5 3:1:.5 2:0:.5 4:2:1' }
}

const SHARP = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B']
const FLAT = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B']

export function noteName (midi, flats = false) {
  return (flats ? FLAT : SHARP)[((midi % 12) + 12) % 12] + (Math.floor(midi / 12) - 1)
}
export const midiToHz = (m) => 440 * Math.pow(2, (m - 69) / 12)

function parse (id, ex) {
  // the score as drawn: bars with their repeat signs, every note numbered in reading order
  let v = 0
  const bars = ex.line.replace(/\|:/g, '| [[ ').replace(/:\|/g, ' ]] |').split('|')
    .map(b => b.trim()).filter(Boolean)
    .map(b => {
      const toks = b.split(/\s+/)
      const bar = toks.filter(t => t !== '[[' && t !== ']]').map(tok => {
        const accent = tok.endsWith('>')
        const [s, f, d, lh, rh] = tok.replace('>', '').split(':')
        const string = Number(s), fret = Number(f)
        return { string, fret, beats: Number(d), accent, finger: lh ?? null, pluck: rh ?? null, midi: TUNING[string - 1] + fret, v: v++, name: noteName(TUNING[string - 1] + fret, ex.flats) }
      })
      bar.repeatStart = toks.includes('[[')
      bar.repeatEnd = toks.includes(']]')
      return bar
    })
  // the order of playing: repeats written out (each repeat once), timed in beats from the start
  const order = []
  let start = 0
  const done = new Set()
  for (let i = 0; i < bars.length; i++) {
    if (bars[i].repeatStart) start = i
    order.push(i)
    if (bars[i].repeatEnd && !done.has(i)) { done.add(i); i = start - 1 }
  }
  let t = 0
  const notes = []
  order.forEach((bi, k) => bars[bi].forEach(n => { notes.push({ ...n, bar: k, at: t }); t += n.beats }))
  return { id, pulse: 1, ...ex, bars, notes, length: t, drawn: v }
}

export const EXERCISES = Object.fromEntries(Object.entries(EX).map(([id, ex]) => [id, parse(id, ex)]))
