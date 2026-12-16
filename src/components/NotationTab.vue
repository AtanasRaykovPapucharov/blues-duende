<template>
  <div ref="box" class="notation" :class="{ ready }" role="img" :aria-label="label">
    <div v-if="!ready" class="notation-wait muted">♪</div>
  </div>
</template>

<script setup>
// Notes on a treble staff (guitar sounds an octave lower: the 8 under the clef) with the tab beneath,
// drawn by VexFlow. The playing note and the listening results are shown by classes on the notes.
import { ref, watch, onMounted, onBeforeUnmount } from 'vue'
import { FINGERS } from 'src/content/exercises'

const props = defineProps({
  exercise: { type: Object, required: true },
  active: { type: Number, default: -1 },
  marks: { type: Array, default: () => [] }, // per note: 'good' | 'timing' | 'pitch' | 'miss'
  label: { type: String, default: '' }
})
const box = ref(null)
const ready = ref(false)
let els = [] // per note: [staffEl, tabEl]
let ro = null
let lastW = 0
let VF = null

const DUR = { 0.25: '16', 0.5: '8', 1: 'q', 1.5: 'qd', 2: 'h', 3: 'hd', 4: 'w' }
// a triplet note is written as the next longer value: three 32nds in the time of two, or three 16ths
const durOf = (n) => (n.triplet ? (n.beats < 0.1 ? '32' : '16') : DUR[n.beats] || 'q')
// sharps or flats already given by the key signature (no accidental by the note)
const KEYSIG = { A: ['f#', 'c#', 'g#'] }

function keyOf (midi, flats, keySig) {
  const w = midi + 12 // written an octave higher than it sounds
  const names = flats ? ['c', 'db', 'd', 'eb', 'e', 'f', 'gb', 'g', 'ab', 'a', 'bb', 'b'] : ['c', 'c#', 'd', 'd#', 'e', 'f', 'f#', 'g', 'g#', 'a', 'a#', 'b']
  const n = names[w % 12]
  const inKey = (KEYSIG[keySig] || []).includes(n)
  return { key: `${n}/${Math.floor(w / 12) - 1}`, acc: n.length > 1 && !inKey ? n.slice(1) : null }
}

async function draw () {
  const el = box.value
  if (!el) return
  let W = Math.floor(el.clientWidth)
  if (!W || W === lastW) return
  lastW = W
  if (!VF) {
    VF = (await import('vexflow/bravura')).default
    try { await Promise.all([document.fonts.load('30px Bravura'), document.fonts.load('12px Academico')]) } catch (e) { /* fonts come a moment later */ }
  }
  const { Renderer, Stave, TabStave, StaveNote, TabNote, Formatter, Voice, Accidental, Dot, Beam, Articulation, StaveConnector, Modifier, FretHandFinger, Annotation, Stroke, Tuplet, GhostNote } = VF
  const BT = VF.BarlineType || VF.Barline.type
  const VJ = VF.AnnotationVerticalJustify || Annotation.VerticalJustify
  const BOTTOM = VJ.BOTTOM, TOP = VJ.TOP
  el.querySelectorAll('svg').forEach(s => s.remove())
  const ex = props.exercise
  const nBars = ex.bars.length
  // bars take room by how much is in them (a bar of sixteenth strums needs more than three quarter notes);
  // rows are filled greedily, and a short last row keeps the bar widths of the rows above
  const narrow = W < 520
  const need = (bar) => (narrow ? 24 : 30) * bar.length + (narrow ? 34 : 44)
  // a bar too dense for a phone is not squeezed: the score becomes wider than the screen and slides sideways
  const widest = Math.max(...ex.bars.map(need)) + 10 + 74 + (ex.key ? 40 : 0)
  if (widest > W) W = widest
  const rowsOf = []
  let cur = [], used = 0
  ex.bars.forEach((bar, i) => {
    const lead = rowsOf.length === 0 ? 74 + (ex.key ? 40 : 0) : 48 + (ex.key ? 40 : 0)
    const room = W - 10 - lead
    if (cur.length && used + need(bar) > room) { rowsOf.push(cur); cur = []; used = 0 }
    cur.push(i); used += need(bar)
  })
  if (cur.length) rowsOf.push(cur)
  const rows = rowsOf.length
  const rowH = 262
  const renderer = new Renderer(el, Renderer.Backends.SVG)
  renderer.resize(W, rows * rowH + 36)
  const ctx = renderer.getContext()
  ctx.setFillStyle('currentColor'); ctx.setStrokeStyle('currentColor')
  els = []
  let ni = 0
  const all = []
  let lastScale = 1
  for (let r = 0; r < rows; r++) {
    const bars = rowsOf[r].map(i => ex.bars[i])
    const lead = (r === 0 ? 74 : 48) + (ex.key ? 40 : 0)
    const inner = W - 10 - lead
    const total = bars.reduce((a, b) => a + need(b), 0)
    const scale = r < rows - 1 || rows === 1 ? inner / total : Math.min(lastScale, inner / total)
    if (r < rows - 1) lastScale = scale
    let x = 5
    bars.forEach((bar, bi) => {
      const w = (bi === 0 ? lead : 0) + need(bar) * scale
      const y = 26 + r * rowH // room above for tuplet numbers and golpe squares
      const st = new Stave(x, y, w)
      const tb = new TabStave(x, y + 108, w)
      if (bi === 0) {
        st.addClef('treble', 'default', '8vb')
        if (ex.key) st.addKeySignature(ex.key)
        if (r === 0) st.addTimeSignature(`${ex.ts[0]}/${ex.ts[1]}`)
        tb.addClef('tab')
      }
      // repeat signs and the final double bar, on both staves
      const isLast = rowsOf[r][bi] === nBars - 1
      if (bar.repeatStart) { st.setBegBarType(BT.REPEAT_BEGIN); tb.setBegBarType(BT.REPEAT_BEGIN) }
      if (bar.repeatEnd) { st.setEndBarType(BT.REPEAT_END); tb.setEndBarType(BT.REPEAT_END) } else if (isLast) { st.setEndBarType(BT.END); tb.setEndBarType(BT.END) }
      if (Stave.formatBegModifiers) Stave.formatBegModifiers([st, tb])
      st.setContext(ctx).draw(); tb.setContext(ctx).draw()
      if (bi === 0) {
        new StaveConnector(st, tb).setType('single').setContext(ctx).draw()
        new StaveConnector(st, tb).setType('bracket').setContext(ctx).draw()
      }
      new StaveConnector(st, tb).setType(bar.repeatEnd || isLast ? 'boldDoubleRight' : 'singleRight').setContext(ctx).draw()

      const sn = [], tn = [], bass = [], bassAt = []
      const held = bar.some(n => n.hold)
      let prevChord = null
      bar.forEach((n, k) => {
        const d = durOf(n)
        const heads = (n.strings ? [...n.strings].sort((a, b) => a.midi - b.midi) : [n]).map(x => keyOf(x.midi, ex.flats, ex.key))
        const s = new StaveNote({ keys: heads.map(h => h.key), duration: d, autoStem: true })
        heads.forEach((h, k) => { if (h.acc) s.addModifier(new Accidental(h.acc), k) })
        if (d.endsWith('d')) Dot.buildAndAttach([s], { all: true })
        if (n.accent && !n.golpe) s.addModifier(new Articulation('a>').setPosition(Modifier.Position.ABOVE), 0)
        // a golpe (tap on the soundboard) is the little square above the chord
        if (n.golpe) s.addModifier(new Annotation('\u25A1').setFont('Academico', 13).setVerticalJustification(TOP), 0)
        // left-hand finger beside the note, right-hand finger (p i m a / e a m i) under it, as in printed guitar music
        if (n.finger != null && !n.hold) s.addModifier(new FretHandFinger(String(n.finger)).setPosition(Modifier.Position.LEFT), 0)
        // a chord shows its fingers where its shape begins
        if (n.strings && FINGERS[n.chord] && n.chord !== prevChord) {
          const sorted = [...n.strings].sort((a, b) => a.midi - b.midi)
          sorted.forEach((x, hi) => { const f = FINGERS[n.chord][x.string - 1]; if (f != null) s.addModifier(new FretHandFinger(String(f)).setPosition(Modifier.Position.LEFT), hi) })
        }
        prevChord = n.chord || null
        // a held bass: drawn again as a second voice, stem down, with its full length and the thumb under it
        if (n.hold && DUR[n.hold] && GhostNote) {
          const at = bar.slice(0, k).reduce((a, x) => a + x.beats, 0)
          const fill = (beats) => { const out = []; let left = beats; for (const [b, dd] of [[2, 'h'], [1, 'q'], [0.5, '8'], [0.25, '16']]) while (left >= b - 1e-6) { out.push(new GhostNote(dd)); left -= b } return out }
          bass.push(...fill(at))
          const hd = DUR[n.hold]
          const b = new StaveNote({ keys: heads.map(h => h.key), duration: hd, stemDirection: -1, stem_direction: -1 })
          if (hd.endsWith('d')) Dot.buildAndAttach([b], { all: true })
          if (n.finger != null) b.addModifier(new FretHandFinger(String(n.finger)).setPosition(Modifier.Position.LEFT), 0)
          if (n.pluck) b.addModifier(new Annotation(n.pluck).setFont('Academico', 13, 'bold', 'italic').setVerticalJustification(BOTTOM), 0)
          bass.push(b, ...fill(ex.ts[0] * 4 / ex.ts[1] - at - n.hold))
          bassAt[k] = b
        } else if (n.pluck) s.addModifier(new Annotation(n.pluck).setFont('Academico', 13, 'bold', 'italic').setVerticalJustification(BOTTOM), 0)
        const t = new TabNote({ positions: (n.strings || [n]).map(x => ({ str: x.string, fret: x.fret })), duration: d })
        if (d.endsWith('d')) Dot.buildAndAttach([t], { all: true })
        // the strum's direction: an arrow towards the treble strings for down, towards the bass for up
        if (n.strings && Stroke) {
          const type = n.dir === 'u' ? Stroke.Type.BRUSH_UP : Stroke.Type.BRUSH_DOWN
          s.addModifier(new Stroke(type), 0)
          t.addModifier(new Stroke(type), 0)
        }
        sn.push(s); tn.push(t)
      })
      // 32nd-note triplets (the e-a-m rasgueado): every three in a row make one tuplet
      const tuplets = []
      for (let k = 0; k < bar.length; k++) {
        if (bar[k].triplet && bar[k + 1]?.triplet && bar[k + 2]?.triplet) {
          tuplets.push(new Tuplet(sn.slice(k, k + 3), { numNotes: 3, notesOccupied: 2 }))
          new Tuplet(tn.slice(k, k + 3), { numNotes: 3, notesOccupied: 2 })
          k += 2
        }
      }
      // the upbeat starts in the middle of a beat: beam its triplet on its own and the rest together
      // strums and the voice above a held bass keep their stems up, as in the printed score (the beams and the
      // triplet's 3 above, the fingers p i m a / e a m i free below)
      const up = held || bar.some(n => n.strings)
      const beams = ex.pickup && rowsOf[r][bi] === 0
        ? [...tuplets.map(tp => new Beam(tp.getNotes ? tp.getNotes() : tp.notes)), ...Beam.generateBeams(sn.filter((_, k) => !bar[k].triplet), { stemDirection: 1, stem_direction: 1 })]
        : Beam.generateBeams(sn, up ? { stemDirection: 1, stem_direction: 1 } : {})
      const v1 = new Voice({ numBeats: ex.ts[0], beatValue: ex.ts[1] }).setStrict(false).addTickables(sn)
      const v2 = new Voice({ numBeats: ex.ts[0], beatValue: ex.ts[1] }).setStrict(false).addTickables(tn)
      const v3 = bass.length ? new Voice({ numBeats: ex.ts[0], beatValue: ex.ts[1] }).setStrict(false).addTickables(bass) : null
      new Formatter().joinVoices(v3 ? [v1, v3] : [v1]).joinVoices([v2]).format(v3 ? [v1, v3, v2] : [v1, v2], st.getNoteEndX() - st.getNoteStartX() - 12)
      // the held bass shares its head with the same note in the voice above (one head, two stems)
      bassAt.forEach((bn, k) => { if (bn) { bn.setXShift(0); sn[k].setXShift(0) } })
      v1.draw(ctx, st); v2.draw(ctx, tb); v3?.draw(ctx, st)
      beams.forEach(b => b.setContext(ctx).draw())
      tuplets.forEach(tp => tp.setContext(ctx).draw())
      sn.forEach((s, k) => all.push([s, tn[k], bassAt[k]]))
      x += w
      ni += bar.length
    })
  }
  els = all.map(([s, t, b]) => [s.getSVGElement?.(), t.getSVGElement?.(), b?.getSVGElement?.()])
  ready.value = true
  paint()
}

function paint () {
  // on a phone the score may be wider than the screen: keep the note being played in view
  const g0 = els[props.active]?.[0]
  if (g0 && box.value && box.value.scrollWidth > box.value.clientWidth) {
    const r = g0.getBoundingClientRect(), b = box.value.getBoundingClientRect()
    if (r.left < b.left + 24 || r.right > b.right - 24) box.value.scrollTo({ left: box.value.scrollLeft + r.left - b.left - b.width / 3, behavior: 'smooth' })
  }
  els.forEach((pair, i) => pair.forEach(g => {
    if (!g) return
    g.classList.toggle('n-on', i === props.active)
    for (const k of ['good', 'timing', 'pitch', 'miss']) g.classList.toggle('n-' + k, props.marks[i] === k)
  }))
}

watch(() => [props.active, props.marks], paint, { deep: true })
watch(() => props.exercise, () => { lastW = 0; draw() })
onMounted(() => {
  draw()
  ro = new ResizeObserver(() => draw())
  ro.observe(box.value)
})
onBeforeUnmount(() => ro?.disconnect())
</script>

<style scoped lang="scss">
.notation { position: relative; color: var(--ink); min-height: 240px; overflow-x: auto; overflow-y: hidden; -webkit-overflow-scrolling: touch;
  :deep(svg) { display: block; height: auto; }
  /* VexFlow draws a few things in fixed black/white: follow the theme instead */
  :deep([stroke="black"]), :deep([stroke="#444"]) { stroke: currentColor; } /* #444: ledger lines */
  :deep([fill="black"]) { fill: currentColor; }
  :deep(.vf-tabnote rect) { fill: var(--card-solid); }
  /* the note being played, and how each note went when you played it */
  :deep(.n-on text), :deep(.n-on path) { fill: var(--rose-deep); stroke: var(--rose-deep); }
  :deep(.n-good text), :deep(.n-good path) { fill: #3f9a6b; stroke: #3f9a6b; }
  :deep(.n-timing text), :deep(.n-timing path) { fill: #c98a12; stroke: #c98a12; }
  :deep(.n-pitch text), :deep(.n-pitch path) { fill: #d1495b; stroke: #d1495b; }
  :deep(.n-miss text), :deep(.n-miss path) { fill: #9aa0a6; stroke: #9aa0a6; }
  :deep(.vf-tabnote text) { stroke: none; font-weight: 700; }
  :deep(.vf-stavenote text) { stroke: none; }
}
.notation-wait { position: absolute; inset: 0; display: grid; place-items: center; font-size: 2rem; opacity: .4; }
</style>
