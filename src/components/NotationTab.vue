<template>
  <div ref="box" class="notation" :class="{ ready }" role="img" :aria-label="label">
    <div v-if="!ready" class="notation-wait muted">♪</div>
  </div>
</template>

<script setup>
// Notes on a treble staff (guitar sounds an octave lower: the 8 under the clef) with the tab beneath,
// drawn by VexFlow. The playing note and the listening results are shown by classes on the notes.
import { ref, watch, onMounted, onBeforeUnmount } from 'vue'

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

const DUR = { 0.5: '8', 1: 'q', 1.5: 'qd', 2: 'h', 3: 'hd', 4: 'w' }

function keyOf (midi, flats) {
  const w = midi + 12 // written an octave higher than it sounds
  const names = flats ? ['c', 'db', 'd', 'eb', 'e', 'f', 'gb', 'g', 'ab', 'a', 'bb', 'b'] : ['c', 'c#', 'd', 'd#', 'e', 'f', 'f#', 'g', 'g#', 'a', 'a#', 'b']
  const n = names[w % 12]
  return { key: `${n}/${Math.floor(w / 12) - 1}`, acc: n.length > 1 ? n.slice(1) : null }
}

async function draw () {
  const el = box.value
  if (!el) return
  const W = Math.floor(el.clientWidth)
  if (!W || W === lastW) return
  lastW = W
  if (!VF) {
    VF = (await import('vexflow/bravura')).default
    try { await Promise.all([document.fonts.load('30px Bravura'), document.fonts.load('12px Academico')]) } catch (e) { /* fonts come a moment later */ }
  }
  const { Renderer, Stave, TabStave, StaveNote, TabNote, Formatter, Voice, Accidental, Dot, Beam, Articulation, StaveConnector, Modifier, FretHandFinger, Annotation } = VF
  const BT = VF.BarlineType || VF.Barline.type
  const BOTTOM = (VF.AnnotationVerticalJustify || Annotation.VerticalJustify).BOTTOM
  el.querySelectorAll('svg').forEach(s => s.remove())
  const ex = props.exercise
  const nBars = ex.bars.length
  // as many bars per row as fit; a short last row keeps the same bar width instead of stretching
  const minBar = W < 520 ? 118 : 150
  const perRow = Math.max(1, Math.min(nBars, Math.floor((W - 60) / minBar)))
  const rows = Math.ceil(nBars / perRow)
  const rowH = 230
  const renderer = new Renderer(el, Renderer.Backends.SVG)
  renderer.resize(W, rows * rowH + 10)
  const ctx = renderer.getContext()
  ctx.setFillStyle('currentColor'); ctx.setStrokeStyle('currentColor')
  els = []
  let ni = 0
  const all = []
  for (let r = 0; r < rows; r++) {
    const bars = ex.bars.slice(r * perRow, r * perRow + perRow)
    const lead = r === 0 ? 74 : 48
    const inner = W - 10 - lead
    let x = 5
    bars.forEach((bar, bi) => {
      const w = (bi === 0 ? lead : 0) + inner / perRow
      const y = r * rowH
      const st = new Stave(x, y, w)
      const tb = new TabStave(x, y + 108, w)
      if (bi === 0) {
        st.addClef('treble', 'default', '8vb')
        if (r === 0) st.addTimeSignature(`${ex.ts[0]}/${ex.ts[1]}`)
        tb.addClef('tab')
      }
      // repeat signs and the final double bar, on both staves
      const isLast = r * perRow + bi === nBars - 1
      if (bar.repeatStart) { st.setBegBarType(BT.REPEAT_BEGIN); tb.setBegBarType(BT.REPEAT_BEGIN) }
      if (bar.repeatEnd) { st.setEndBarType(BT.REPEAT_END); tb.setEndBarType(BT.REPEAT_END) } else if (isLast) { st.setEndBarType(BT.END); tb.setEndBarType(BT.END) }
      if (Stave.formatBegModifiers) Stave.formatBegModifiers([st, tb])
      st.setContext(ctx).draw(); tb.setContext(ctx).draw()
      if (bi === 0) {
        new StaveConnector(st, tb).setType('single').setContext(ctx).draw()
        new StaveConnector(st, tb).setType('bracket').setContext(ctx).draw()
      }
      new StaveConnector(st, tb).setType(bar.repeatEnd || isLast ? 'boldDoubleRight' : 'singleRight').setContext(ctx).draw()

      const sn = [], tn = []
      bar.forEach(n => {
        const d = DUR[n.beats] || 'q'
        const { key, acc } = keyOf(n.midi, ex.flats)
        const s = new StaveNote({ keys: [key], duration: d, autoStem: true })
        if (acc) s.addModifier(new Accidental(acc), 0)
        if (d.endsWith('d')) Dot.buildAndAttach([s], { all: true })
        if (n.accent) s.addModifier(new Articulation('a>').setPosition(Modifier.Position.ABOVE), 0)
        // left-hand finger beside the note, right-hand finger (p i m a) under it, as in printed guitar music
        if (n.finger != null) s.addModifier(new FretHandFinger(String(n.finger)).setPosition(Modifier.Position.LEFT), 0)
        if (n.pluck) s.addModifier(new Annotation(n.pluck).setFont('Academico', 13, 'bold', 'italic').setVerticalJustification(BOTTOM), 0)
        const t = new TabNote({ positions: [{ str: n.string, fret: n.fret }], duration: d })
        if (d.endsWith('d')) Dot.buildAndAttach([t], { all: true })
        sn.push(s); tn.push(t)
      })
      const beams = Beam.generateBeams(sn)
      const v1 = new Voice({ numBeats: ex.ts[0], beatValue: ex.ts[1] }).setStrict(false).addTickables(sn)
      const v2 = new Voice({ numBeats: ex.ts[0], beatValue: ex.ts[1] }).setStrict(false).addTickables(tn)
      new Formatter().joinVoices([v1]).joinVoices([v2]).format([v1, v2], st.getNoteEndX() - st.getNoteStartX() - 12)
      v1.draw(ctx, st); v2.draw(ctx, tb)
      beams.forEach(b => b.setContext(ctx).draw())
      sn.forEach((s, k) => all.push([s, tn[k]]))
      x += w
      ni += bar.length
    })
  }
  els = all.map(([s, t]) => [s.getSVGElement?.(), t.getSVGElement?.()])
  ready.value = true
  paint()
}

function paint () {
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
.notation { position: relative; color: var(--ink); min-height: 240px; overflow: hidden;
  :deep(svg) { display: block; max-width: 100%; height: auto; }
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
