<template>
  <figure ref="fig" class="ink-frame" :class="{ tilt, plain }" :style="tilt ? { '--tilt': tiltDeg + 'deg' } : null"
    @pointermove="onMove" @pointerleave="onLeave">
    <svg ref="svg" class="ink-art" :class="{ still }" :viewBox="VIEWBOX" role="img" :aria-label="alt" v-html="markup" />
    <figcaption v-if="caption" class="hand">{{ caption }}</figcaption>
  </figure>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { ILLUSTRATIONS, VIEWBOX } from './illustrations.js'
import { defs } from './parts.js'

const props = defineProps({
  name: { type: String, required: true },
  alt: { type: String, default: '' },
  caption: { type: String, default: '' },
  tilt: { type: Boolean, default: false },
  plain: { type: Boolean, default: false },
  still: { type: Boolean, default: false } // no animation (thumbnails)
})
const fig = ref(null)
const svg = ref(null)
const uid = 'ink' + Math.random().toString(36).slice(2, 8)
const cache = new Map()
const markup = computed(() => {
  const fn = ILLUSTRATIONS[props.name] || ILLUSTRATIONS.guitar
  if (!cache.has(props.name)) cache.set(props.name, defs() + fn())
  return cache.get(props.name).replaceAll('__', uid + '_')
})
const tiltDeg = computed(() => ((props.name.length * 7) % 5) - 2)

// parallax: the pointer moves the layers; when idle, the picture breathes slowly by itself
let hover = false
let raf = 0
let visible = true
let io = null
const reduce = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
function setP (x, y) {
  if (!svg.value) return
  svg.value.style.setProperty('--px', x.toFixed(3))
  svg.value.style.setProperty('--py', y.toFixed(3))
}
function onMove (e) {
  if (props.still || reduce) return
  hover = true
  const r = fig.value.getBoundingClientRect()
  setP(((e.clientX - r.left) / r.width - 0.5) * 2, ((e.clientY - r.top) / r.height - 0.5) * 2)
}
function onLeave () { hover = false }
function idle (t) {
  raf = requestAnimationFrame(idle)
  if (hover || !visible || document.hidden) return
  const s = t / 1000
  setP(Math.sin(s * 0.35) * 0.55, Math.sin(s * 0.23 + 1) * 0.35)
}
onMounted(() => {
  if (props.still || reduce || !fig.value) return
  io = new IntersectionObserver(([e]) => { visible = e.isIntersecting })
  io.observe(fig.value)
  raf = requestAnimationFrame(idle)
})
onBeforeUnmount(() => { cancelAnimationFrame(raf); io?.disconnect() })
</script>

<style scoped>
figure { margin: 0; transform: rotate(var(--tilt, 0deg)); transition: transform .5s ease; }
figcaption { text-align: center; font-size: 1.15rem; color: var(--ink-soft); padding-top: 6px; }
</style>
