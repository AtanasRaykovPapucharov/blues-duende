<template>
  <div ref="wrap" class="atmo" :class="['atmo-' + atmo, { off: !enabled || failed }]">
    <canvas v-show="enabled && !failed" ref="canvas" class="atmo-canvas" aria-hidden="true" />
    <div class="atmo-fade" :class="{ on: fading }" />
    <slot />
  </div>
</template>

<script setup>
import { ref, watch, onMounted, onBeforeUnmount, computed } from 'vue'
import { useMetaStore } from 'stores/meta'

const props = defineProps({ atmo: { type: String, default: 'patio' } })
const meta = useMetaStore()
const enabled = computed(() => meta.three)
const wrap = ref(null)
const canvas = ref(null)
const failed = ref(false)
const fading = ref(false)

let THREE = null
let SCENES = null
let renderer = null
let scene = null
let camera = null
let ctrl = null
let raf = 0
let visible = true
let io = null
let t0 = 0
let current = ''
const reduce = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

async function init () {
  if (renderer || !enabled.value) return
  try {
    THREE = await import('three')
    SCENES = (await import('./scenes')).SCENES
    renderer = new THREE.WebGLRenderer({ canvas: canvas.value, antialias: true, alpha: false, powerPreference: 'low-power' })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5))
    renderer.outputColorSpace = THREE.SRGBColorSpace
    camera = new THREE.PerspectiveCamera(55, 1, 0.1, 900)
    resize()
    build(props.atmo)
    t0 = performance.now()
    loop()
  } catch (e) {
    console.warn('3D atmosphere disabled:', e)
    failed.value = true
  }
}

function dispose (obj) {
  obj.traverse((o) => {
    o.geometry?.dispose?.()
    const m = o.material
    if (Array.isArray(m)) m.forEach(x => x.dispose?.())
    else m?.dispose?.()
  })
}

function build (name) {
  if (!renderer) return
  if (scene) dispose(scene)
  scene = new THREE.Scene()
  camera.position.set(0, 3, 10)
  camera.rotation.set(0, 0, 0)
  const fn = SCENES[name] || SCENES.patio
  ctrl = fn(scene, camera)
  current = name
}

function resize () {
  if (!renderer || !wrap.value) return
  const w = wrap.value.clientWidth
  const h = wrap.value.clientHeight
  renderer.setSize(w, h, false)
  camera.aspect = w / Math.max(1, h)
  camera.updateProjectionMatrix()
}

function loop () {
  raf = requestAnimationFrame(loop)
  if (!visible || document.hidden || !scene) return
  const t = (performance.now() - t0) / 1000
  ctrl?.update?.(reduce ? t * 0.15 : t)
  renderer.render(scene, camera)
}

function stop () {
  cancelAnimationFrame(raf)
  if (scene) dispose(scene)
  renderer?.dispose()
  renderer = null; scene = null; ctrl = null
}

watch(() => props.atmo, (n) => {
  if (n === current) return
  fading.value = true
  setTimeout(() => { build(n); fading.value = false }, 260)
})
watch(enabled, (on) => { if (on) setTimeout(init, 30); else stop() })

let ro = null
onMounted(() => {
  init()
  ro = new ResizeObserver(resize)
  ro.observe(wrap.value)
  io = new IntersectionObserver(([e]) => { visible = e.isIntersecting })
  io.observe(wrap.value)
})
onBeforeUnmount(() => { stop(); ro?.disconnect(); io?.disconnect() })
</script>

<style scoped>
.atmo { position: relative; overflow: hidden; border-radius: 26px; isolation: isolate; }
.atmo-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; z-index: 0; }
.atmo-fade { position: absolute; inset: 0; z-index: 1; background: #fdf6ee; opacity: 0; pointer-events: none; transition: opacity .25s ease; }
.atmo-fade.on { opacity: .85; }
/* pastel CSS fallbacks when 3D is off or unavailable */
.atmo.off { background: linear-gradient(180deg, #d9cdf3, #fbd3b6); }
.atmo-delta.off { background: linear-gradient(180deg, #4a4a82, #c99bb3 60%, #6e8f7a); }
.atmo-sea.off { background: linear-gradient(180deg, #8fc3ec, #ffd7b8 55%, #7fb3dc 56%); }
.atmo-theatre.off, .atmo-stage.off { background: radial-gradient(60% 80% at 50% 20%, #f4b3c2, #3a2b3e 70%); }
.atmo-road.off { background: linear-gradient(180deg, #9dccf0, #fff2d6 50%, #e9d29b 51%); }
.atmo-alley.off, .atmo-night.off { background: linear-gradient(180deg, #2a2550, #5c4f86 70%, #7c708c); }
.atmo-patio.off { background: linear-gradient(180deg, #7d78b8, #f6b9a8 60%, #b4d2ee); }
.atmo-kitchen.off { background: linear-gradient(180deg, #fbeee2, #f6d6c3 60%, #d9a074); }
.atmo-river.off { background: linear-gradient(180deg, #8a86c9, #fbc6a0 55%, #9ab3e0 56%); }
.atmo-campo.off { background: linear-gradient(180deg, #9b8fd0, #ffb48a 50%, #e8b86a 51%); }
</style>
