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
// "[6/8]" in a bar changes the time signature; "r:beats[:g]" is a rest (with a golpe); a trailing "~" marks a ligado;
// beats "Q" = one note of a 16th-note quintuplet (1/5 beat). loopBar: where a looped exercise starts again.
// fingers: left-hand fingers of the chord shapes for this exercise (otherwise FINGERS below).
// The microphone follows single notes by pitch and strums by rhythm and chord colour.

export const TUNING = [64, 59, 55, 50, 45, 40] // midi of the open strings 1..6 (E4 B3 G3 D3 A2 E2)

// chord shapes, frets on strings 1..6 (null = not played)
export const SHAPES = {
  A: [0, 2, 2, 2, 0, null],
  E7: [0, 0, 1, 0, 2, 0],
  Fmaj7: [0, 1, 2, 3, null, null],
  C: [0, 1, 0, 2, 3, null],
  Fmaj13: [0, 3, 2, 3, null, null],
  'Dm/F': [1, 3, 2, 3, null, null],
  D: [2, 3, 2, 0, null, null],
  A7b9: [0, 2, 3, 2, 0, null],
  'Bb(#11)': [0, 3, 3, 3, 1, null]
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
  // from the score: A7(b9) and B flat with the open E, golpe on the silent 1, a-m-i on 2 and 3, the index down and up;
  // the bass A held under the open E, and a ligado F-G on the sixth string that leads home to A
  tangos: { ts: [4, 4], bpm: 96, flats: true, loopBar: 1, line: 'r:1:g A7b9@5:.5:a:d A7b9@5:.5:m:d A7b9@5:2:i:d | r:.5:g Bb(#11)@5:.25:a:d Bb(#11)@5:.25:m:d Bb(#11)@5:.5:i:d Bb(#11)@5:.25:a:d Bb(#11)@5:.25:m:d Bb(#11)@5:.5:i:d Bb(#11)@4:.5:i:u Bb(#11)@5:.5:i:d:g Bb(#11)@4:.5:i:u | 5:0:.5:::2r 1:0:1::i A7b9@5:.25:a:d:g A7b9@5:.25:m:d A7b9@5:.5:i:d A7b9@5:.5:i:u A7b9@5:1:i:d | r:.5:g Bb(#11)@5:.25:a:d Bb(#11)@5:.25:m:d Bb(#11)@5:.5:i:d Bb(#11)@5:.25:a:d Bb(#11)@5:.25:m:d Bb(#11)@5:1:i:d 6:1:.5::p 6:3:.5~ | 5:0:.5:::2r 1:0:1::i A7b9@5:.25:a:d:g A7b9@5:.25:m:d A7b9@5:.5:i:d A7b9@5:.5:i:u A7b9@5:1:i:d' },
  // the introduction from the score: A, E7 and D, the index alone, the e-a-m triplet and the quintuplet e-a-m-i-i,
  // golpes on 3, 6 and 12; three compases of twelve, accents 3 6 8 10 12
  alegrias: { ts: [3, 4], bpm: 90, flats: false, key: 'A', palmas: { pulse: 1, start: 0, labels: 12, accents: [2, 5, 7, 9, 11] }, fingers: { A: [0, 3, 2, 1, 0], E7: [0, 0, 1, 0, 2], D: [2, 3, 1, 0] }, line: 'A@5:1:i:d A@5:1:i:d A@5:1:i:d:g | A@5:1:i:d A@5:1:i:d A@5:1:i:d:g | A@5:.5:i:d E7@5:T:e:d E7@5:T:a:d E7@5:T:m:d E7@5:1:i:d> E7@5:.5:i:d A@5:T:e:d A@5:T:a:d A@5:T:m:d | A@5:1:i:d> r:1:g r:1:g | A@5:1:i:d A@5:1:i:d E7@5:1:i:d> | r:.5:g A@4:.5:i:u A@5:.5:i:d A@4:.5:i:u A@5:.5:i:d> A@4:.5:i:u | E7@5:.5:i:d E7@5:T:e:d E7@5:T:a:d E7@5:T:m:d E7@5:1:i:d> E7@5:.5:i:d A@5:T:e:d A@5:T:a:d A@5:T:m:d | A@5:1:i:d> A@5:1:i:u A@5:1:i:d> | D@4:Q:e:d D@4:Q:a:d D@4:Q:m:d D@4:Q:i:d D@4:Q:i:u D@4:.5:i:d D@4:.5:i:u D@4:.5:i:d:g D@4:.5:i:u | A@5:Q:e:d A@5:Q:a:d A@5:Q:m:d A@5:Q:i:d A@5:Q:i:u A@5:.5:i:d A@4:.5:i:u A@5:1:i:d:g | r:.5:g E7@5:T:e:d E7@5:T:a:d E7@5:T:m:d E7@5:1:i:d> r:.5:g A@5:T:e:d A@5:T:a:d A@5:T:m:d | A@5:1:i:d> r:1:g r:1:g' },
  // from the score: two compases of twelve on the A chord with the ligado to B flat on every beat, golpes on
  // 3 6 8 10 12; in the second, the index down and up on 7 and 8, e-a-m-i on 9, up-strokes on 10 and 12, a golpe on 11
  bulerias: { ts: [3, 4], bpm: 110, flats: true, key: 'F', palmas: { pulse: 1, start: 0, labels: 12, accents: [2, 5, 7, 9, 11] }, fingers: { A: [0, 2, 1, 1, 0] }, line: 'A@5:.5:i:d 3:3:.5:3~ A@5:.5:i:d 3:3:.5:3~ A@5:.5:i:d:g 3:3:.5:3~ | A@5:.5:i:d 3:3:.5:3~ A@5:.5:i:d 3:3:.5:3~ A@5:.5:i:d:g 3:3:.5:3~ | A@5:.5:i:d 3:3:.5:3~ A@5:.5:i:d:g 3:3:.5:3~ A@5:.5:i:d 3:3:.5:3~ | A@5:.5:i:d:g 3:3:.5:3~ A@5:.5:i:d 3:3:.5:3~ A@5:.5:i:d:g 3:3:.5:3~ | A@5:.5:i:d 3:3:.5:3~ A@5:.5:i:d 3:3:.5:3~ A@5:.5:i:d:g 3:3:.5:3~ | A@5:.5:i:d 3:3:.5:3~ A@5:.5:i:d 3:3:.5:3~ A@5:.5:i:d:g 3:3:.5:3~ | A@5:.5:i:d:g A@4:.5:i:u A@5:.5:i:d:g A@4:.5:i:u A@5:.25:e:d A@5:.25:a:d A@5:.25:m:d A@5:.25:i:d | A@4:1:i:u r:1:g A@4:1:i:u' },
  // from the score: A with a ligado to B flat on the third string, 3/4 and 6/8 in turn (2+2+3+3+2 eighths),
  // the e-a-m triplet on 3 and 4, and two golpes to close; counted 1–5 from the second beat
  seguiriyas: { ts: [3, 4], bpm: 66, flats: true, key: 'F', loopBar: 1, palmas: { pulse: 0.5, start: 1, labels: 12, accents: [0, 2, 4, 7, 10] }, fingers: { A: [0, 2, 1, 1, 0] }, line: 'r:1 A@5:.5:i:d 3:3:.5:3~ A@5:.5:i:d 3:3:.5:3~ | [6/8] A@5:1:i:d A@5:T:e:d A@5:T:a:d A@5:T:m:d A@5:1:i:d A@5:T:e:d A@5:T:a:d A@5:T:m:d | [3/4] A@5:1:i:d A@5:.5:i:d 3:3:.5:3~ A@5:.5:i:d 3:3:.5:3~ | [6/8] A@5:1:i:d A@5:T:e:d A@5:T:a:d A@5:T:m:d A@5:1:i:d A@5:T:e:d A@5:T:a:d A@5:T:m:d | [3/4] A@5:1:i:d r:1:g r:1:g' },
  rumba: { ts: [4, 4], bpm: 92, flats: false, pulse: 0.5, line: '3:2:.5 2:1:.5 1:0:.5 2:1:.5 2:0:.5 2:3:.5 3:0:.5 2:0:.5 | 3:2:.5 2:1:.5 4:3:.5 3:2:.5 3:1:.5 2:0:.5 4:2:1' }
}

const SHARP = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B']
const FLAT = ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B']

export function noteName (midi, flats = false) {
  return (flats ? FLAT : SHARP)[((midi % 12) + 12) % 12] + (Math.floor(midi / 12) - 1)
}
export const midiToHz = (m) => 440 * Math.pow(2, (m - 69) / 12)

// beats of the fast groups: "t" a 32nd-note triplet, "T" a 16th-note triplet, "Q" a 16th-note quintuplet
const TUP = { t: { beats: 1 / 12, n: 3, occ: 2, dur: '32' }, T: { beats: 1 / 6, n: 3, occ: 2, dur: '16' }, Q: { beats: 1 / 5, n: 5, occ: 4, dur: '16' } }

function parse (id, ex) {
  // the score as drawn: bars with their repeat signs, every note numbered in reading order
  let v = 0
  let ts = ex.ts
  const bars = ex.line.replace(/\|:/g, '| [[ ').replace(/:\|/g, ' ]] |').split('|')
    .map(b => b.trim()).filter(Boolean)
    .map(b => {
      const toks = b.split(/\s+/)
      // "[6/8]" changes the time signature from this bar on
      const meter = toks.find(t => /^\[\d+\/\d+\]$/.test(t))
      if (meter) ts = meter.slice(1, -1).split('/').map(Number)
      const bar = toks.filter(t => t !== '[[' && t !== ']]' && t !== meter).map(tok => {
        const accent = tok.endsWith('>')
        const lig = tok.includes('~') // a ligado: hammered on (or pulled off) from the note before, not plucked
        const parts = tok.replace('>', '').replace('~', '').split(':')
        const tup = (x) => TUP[x] || null
        if (parts[0] === 'r') { // a rest, with a golpe on it if "g"
          const tp = tup(parts[1])
          return { rest: true, beats: tp ? tp.beats : Number(parts[1]), tup: tp, triplet: !!tp, golpe: parts[2] === 'g', accent: accent || parts[2] === 'g', v: v++, name: '' }
        }
        if (parts[0].includes('@')) { // a strummed chord
          const [name, n] = parts[0].split('@')
          const shape = SHAPES[name]
          const strings = []
          for (let st = 1; st <= Number(n); st++) if (shape[st - 1] != null) strings.push({ string: st, fret: shape[st - 1], midi: TUNING[st - 1] + shape[st - 1] })
          const midis = strings.map(x => x.midi)
          const tp = tup(parts[1])
          return { chord: name, strings, midis, beats: tp ? tp.beats : Number(parts[1]), tup: tp, triplet: !!tp, pluck: parts[2] || null, dir: parts[3] || 'd', golpe: parts[4] === 'g', accent: accent || parts[4] === 'g', midi: Math.max(...midis), string: 1, fret: shape[0], finger: null, v: v++, name }
        }
        const [s, f, d, lh, rh, hold] = parts
        const string = Number(s), fret = Number(f)
        const tp = tup(d)
        // hold "2r": the bass rings for 2 beats while the voice above starts with a rest
        return { string, fret, beats: tp ? tp.beats : Number(d), tup: tp, triplet: !!tp, lig, hold: hold ? parseFloat(hold) : null, holdRest: !!hold && hold.endsWith('r'), accent, finger: lh || null, pluck: rh || null, midi: TUNING[string - 1] + fret, v: v++, name: noteName(TUNING[string - 1] + fret, ex.flats) }
      })
      bar.ts = ts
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
  order.forEach((bi, k) => bars[bi].forEach(n => { notes.push({ ...n, bar: k, drawnBar: bi, at: t }); t += n.beats }))
  // looping goes back to the start, or to a later bar when the first one is only a way in (an upbeat)
  const loopBar = ex.loopBar ?? (ex.pickup ? 1 : 0)
  const loopAt = loopBar ? notes.find(n => n.drawnBar === loopBar)?.at ?? 0 : 0
  const meters = [...new Set(bars.map(b => b.ts.join('/')))]
  return { id, pulse: 1, ...ex, bars, notes, length: t, drawn: v, loopAt, tsLabel: meters.join(' · ') }
}

/** the notes the microphone judges: no rests, and no ligados (a hammer-on is too soft to hear reliably) */
export const judged = (ex) => ex.notes.map((n, i) => (n.rest || n.lig ? -1 : i)).filter(i => i >= 0)

export const EXERCISES = Object.fromEntries(Object.entries(EX).map(([id, ex]) => [id, parse(id, ex)]))
