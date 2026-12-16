// One short single-line exercise per lesson: heard, read (notes + tab) and played back into the microphone.
// Notes are written "string:fret:beats[:finger[:pluck]]" (string 1 = high e, beats in quarter notes,
// finger = left-hand fingering shown by the note, pluck = right hand: p i m a), bars split by "|",
// "|:" and ":|" are repeat signs, a trailing ">" marks a compás accent.
// The palmas under the exercise follow the lesson's compás, one clap per pulse (pulse: beats per clap, default 1);
// an exercise may bring its own palmas: { pulse, start (beats), labels, accents }.
// Chords: "NAME@n:beats[:pluck[:dir[:g]]]" strums the shape NAME on strings 1..n, dir d (down, bass to treble)
// or u (up), g adds a golpe (tap on the soundboard). Beats "t" = one note of a 32nd-note triplet (1/12 beat),
// "T" = one note of a 16th-note triplet (1/6 beat).
// A single note may hold on under what follows: a sixth field gives how long it rings ("6:0:.5:0:p:1.5" is a bass E
// that moves on after an eighth but is held for a dotted quarter, drawn as a second voice with its stem down).
// pickup: the first bar is an upbeat, shorter than the time signature.
// The microphone follows single notes by pitch and strums by rhythm and chord colour.

export const TUNING = [64, 59, 55, 50, 45, 40] // midi of the open strings 1..6 (E4 B3 G3 D3 A2 E2)

// chord shapes, frets on strings 1..6 (null = not played)
export const SHAPES = {
  A: [0, 2, 2, 2, 0, null],
  E7: [0, 0, 1, 0, 2, 0],
  Fmaj7: [0, 1, 2, 3, null, null],
  C: [0, 1, 0, 2, 3, null],
  Fmaj13: [0, 3, 2, 3, null, null],
  'Dm/F': [1, 3, 2, 3, null, null]
}
// left-hand fingers of a shape, shown by the first chord of it (0 = open string); shapes without them show none
export const FINGERS = {
  Fmaj7: [0, 1, 2, 3],
  C: [0, 1, 0, 2, 3],
  Fmaj13: [0, 4, 2, 3],
  'Dm/F': [1, 4, 2, 3]
}

const EX = {
  // the thumb exercise from the score: E – G# – B twice, A – C – B, A – G – F, repeat, and home to the low E
  malaguenas: { ts: [3, 4], bpm: 88, flats: false, line: '|: 4:2:1:2:p 3:1:1:1 2:0:1:0 | 4:2:1:2:p 3:1:1:1 2:0:1:0 | 3:2:1:2:p 2:1:1:1 2:0:1:0:p | 3:2:1:2:p 3:0:1:0:p 4:3:1:3:p :| 6:0:3:0:p' },
  // rasgueado from the score: E7 and A, index down (d) and up (u), the e-a-m triplet, golpe on 3 and 5;
  // counted in eighths 1–6 starting on the upbeat "1 2"
  sevillanas: { ts: [3, 4], bpm: 92, flats: false, key: 'A', pickup: true, palmas: { pulse: 0.5, start: 0.25, labels: 6, accents: [2, 4] }, line: 'A@5:t:e:d A@5:t:a:d A@5:t:m:d A@5:.5:i:d A@5:.5:i:d | E7@5:.25:i:d:g E7@4:.25:i:u E7@5:.25:i:d E7@4:.25:i:u A@5:.25:i:d:g A@4:.25:i:u A@5:.25:i:d A@5:t:e:d A@5:t:a:d A@5:t:m:d A@5:.25:i:d A@4:.25:i:u A@5:.25:i:d A@4:.25:i:u | E7@5:.25:i:d:g E7@4:.25:i:u E7@5:.25:i:d E7@4:.25:i:u A@5:.25:i:d:g A@4:.25:i:u A@5:.25:i:d A@5:t:e:d A@5:t:a:d A@5:t:m:d A@5:.25:i:d A@4:.25:i:u A@5:.25:i:d A@4:.25:i:u | E7@5:.25:i:d:g E7@4:.25:i:u E7@5:.25:i:d E7@4:.25:i:u A@5:.25:i:d:g A@4:.25:i:u A@5:.25:i:d A@5:t:e:d A@5:t:a:d A@5:t:m:d A@5:1:i:d' },
  // rasgueado from the score por arriba: Fmaj7 – C – Fmaj7 with D (Fmaj13) and Dm/F, index down and up with the e-a-m
  // triplet on every first beat, and home to E in an arpeggio over the held bass E: one compás of twelve
  solea: { ts: [3, 4], bpm: 88, flats: false, line: 'Fmaj7@4:.5:i:d Fmaj7@4:T:e:d Fmaj7@4:T:a:d Fmaj7@4:T:m:d Fmaj7@4:.5:i:d Fmaj7@4:.5:i:u Fmaj7@4:.5:i:d Fmaj7@4:.5:i:u | C@5:.5:i:d C@5:T:e:d C@5:T:a:d C@5:T:m:d C@5:.5:i:d C@4:.5:i:u C@5:.5:i:d C@4:.5:i:u | Fmaj7@4:.5:i:d Fmaj13@4:T:e:d Fmaj13@4:T:a:d Fmaj13@4:T:m:d Fmaj13@4:.5:i:d Fmaj13@4:.5:i:u Dm/F@4:.5:i:d Dm/F@4:.5:i:u | 6:0:.5:0:p:1.5 1:0:.5:0:a 4:2:.5:3:p 3:1:.5:1:i 2:0:.5:0:m 1:0:.5:0:a' },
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
        const parts = tok.replace('>', '').split(':')
        const TRI = { t: 1 / 12, T: 1 / 6 }
        if (parts[0].includes('@')) { // a strummed chord
          const [name, n] = parts[0].split('@')
          const shape = SHAPES[name]
          const strings = []
          for (let st = 1; st <= Number(n); st++) if (shape[st - 1] != null) strings.push({ string: st, fret: shape[st - 1], midi: TUNING[st - 1] + shape[st - 1] })
          const midis = strings.map(x => x.midi)
          return { chord: name, strings, midis, beats: TRI[parts[1]] ?? Number(parts[1]), triplet: parts[1] in TRI, pluck: parts[2] || null, dir: parts[3] || 'd', golpe: parts[4] === 'g', accent: accent || parts[4] === 'g', midi: Math.max(...midis), string: 1, fret: shape[0], finger: null, v: v++, name }
        }
        const [s, f, d, lh, rh, hold] = parts
        const string = Number(s), fret = Number(f)
        return { string, fret, beats: TRI[d] ?? Number(d), triplet: d in TRI, hold: hold ? Number(hold) : null, accent, finger: lh || null, pluck: rh || null, midi: TUNING[string - 1] + fret, v: v++, name: noteName(TUNING[string - 1] + fret, ex.flats) }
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
