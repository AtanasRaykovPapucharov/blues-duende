<template>
  <div ref="wrap" class="dancer3d" :class="{ off: failed, badge }" @pointermove="onMove" @pointerleave="px = 0">
    <div class="moon" aria-hidden="true" />
    <div v-if="badge" class="river" aria-hidden="true" />
    <canvas v-show="!failed" ref="canvas" class="cv" :class="{ shown: ready }" :aria-label="label" role="img" />
    <!-- her ink silhouette: while the 3D dancer is still on her way (and for good, if WebGL fails) -->
    <svg v-if="failed || !ready" class="fallback" :class="{ waiting: !failed }" viewBox="0 0 200 220" aria-hidden="true">
      <path d="M95,62 C99,57 107,57 112,61 C115,72 114,86 110,99 L106,112 L94,112 C91,96 88,72 95,62 Z M110,63 C116,55 121,46 123,36 C124,28 122,21 118,15 L114,9 C112,6 109,7 110,10 L113,16 C116,22 117,29 115,37 C113,46 108,54 102,61 Z M96,66 C86,71 76,79 70,89 C66,97 67,107 73,115 L79,120 C81,117 80,113 77,110 C73,103 75,95 82,88 C88,82 94,77 99,74 Z M97,106 C88,114 80,120 73,118 C66,130 58,146 52,160 C48,170 46,177 47,182 C66,184 86,182 104,186 C124,190 146,192 164,184 C172,180 178,173 183,164 C171,167 160,163 151,155 C139,141 124,126 112,110 Z" fill="currentColor" />
      <ellipse cx="102" cy="49" rx="9.5" ry="11.5" fill="currentColor" />
    </svg>
    <div v-if="badge" class="ring" aria-hidden="true" />
  </div>
</template>

<script setup>
import { ref, watch, onMounted, onBeforeUnmount } from 'vue'

const props = defineProps({
  accent: { type: Number, default: 0 }, // increase it to make her stamp (zapateado)
  dark: { type: Boolean, default: false },
  label: { type: String, default: 'Flamenco dancer' },
  badge: { type: Boolean, default: false } // small round logo version
})
const wrap = ref(null)
const canvas = ref(null)
const failed = ref(false)
const px = ref(0)

let THREE = null
let renderer = null
let scene = null
let camera = null
let dancer = null
let raf = 0
let visible = true
let io = null
let ro = null
let last = 0
let time = 0
let dist = 5
const reduce = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

function onMove (e) {
  const r = wrap.value.getBoundingClientRect()
  px.value = ((e.clientX - r.left) / r.width - 0.5) * 2
}

async function init () {
  try {
    THREE = await import('three')
    const { createDancer } = await import('./dancer3d')
    if (cancelled || !canvas.value) return // the page was left while three.js was on its way
    renderer = new THREE.WebGLRenderer({ canvas: canvas.value, antialias: true, alpha: true, powerPreference: 'low-power' })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75))
    renderer.outputColorSpace = THREE.SRGBColorSpace
    scene = new THREE.Scene()
    camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50)
    scene.add(new THREE.HemisphereLight(0xfff4ea, 0x3a3050, 0.7))
    const key = new THREE.DirectionalLight(0xffe6d0, 0.9)
    key.position.set(-1.5, 2.5, 3)
    scene.add(key)
    dancer = createDancer({ rim: props.dark ? 0x9a7aa6 : 0xf08aa0 })
    scene.add(dancer.group)
    // a soft shadow on the floor, right under her feet
    const cv = document.createElement('canvas'); cv.width = cv.height = 128
    const g = cv.getContext('2d')
    const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64)
    gr.addColorStop(0, 'rgba(42,34,48,.45)'); gr.addColorStop(1, 'rgba(42,34,48,0)')
    g.fillStyle = gr; g.fillRect(0, 0, 128, 128)
    const shadow = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.5), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(cv), transparent: true, depthWrite: false }))
    shadow.rotation.x = -Math.PI / 2
    shadow.position.y = 0.002
    scene.add(shadow)
    resize()
    last = performance.now()
    loop()
    ready.value = true
  } catch (e) {
    console.warn('3D dancer unavailable:', e)
    failed.value = true
  }
}

function resize () {
  if (!renderer || !wrap.value) return
  const w = wrap.value.clientWidth
  const h = wrap.value.clientHeight
  renderer.setSize(w, h, false)
  camera.aspect = w / Math.max(1, h)
  camera.updateProjectionMatrix()
  const t = Math.tan((camera.fov * Math.PI) / 360)
  dist = Math.max(1.28 / t, 1.12 / (t * camera.aspect))
}

function loop () {
  raf = requestAnimationFrame(loop)
  if (!visible || document.hidden) { last = performance.now(); return }
  const now = performance.now()
  const dt = Math.min(0.05, (now - last) / 1000)
  last = now
  time += reduce ? dt * 0.25 : dt
  const cx = px.value * 0.35
  if (props.badge) { camera.position.set(cx * 0.4, 1.0, 4.6); camera.lookAt(0, 0.98, 0) } else { camera.position.set(camera.position.x + (cx - camera.position.x) * 0.06, 1.05, dist); camera.lookAt(0, 1.0, 0) }
  dancer.update(time, dt)
  renderer.render(scene, camera)
}

watch(() => props.accent, () => { if (dancer) dancer.stamp(time) })
watch(() => props.dark, (d) => { dancer?.setRim(d ? 0x9a7aa6 : 0xf08aa0) })

// three.js is big (≈700 KB): it is fetched only once the page has loaded and the browser is idle,
// so the first page never waits for the dancer
const ready = ref(false)
let idleId = 0, cancelled = false
function whenIdle (fn) {
  const go = () => { idleId = window.requestIdleCallback ? window.requestIdleCallback(fn, { timeout: 2000 }) : setTimeout(fn, 600) }
  if (document.readyState === 'complete') go(); else window.addEventListener('load', go, { once: true })
}
onMounted(() => {
  whenIdle(() => { if (!cancelled) init() })
  ro = new ResizeObserver(resize)
  ro.observe(wrap.value)
  io = new IntersectionObserver(([e]) => { visible = e.isIntersecting })
  io.observe(wrap.value)
})
onBeforeUnmount(() => {
  cancelled = true
  if (idleId) (window.cancelIdleCallback || clearTimeout)(idleId)
  cancelAnimationFrame(raf)
  ro?.disconnect(); io?.disconnect()
  scene?.traverse(o => { o.geometry?.dispose?.(); o.material?.dispose?.() })
  renderer?.dispose()
})
</script>

<style scoped>
.dancer3d { position: relative; width: 100%; height: 100%; min-height: 280px; overflow: hidden; border-radius: 26px; isolation: isolate;
  background: radial-gradient(120% 90% at 50% 100%, var(--peach), transparent 60%), linear-gradient(180deg, var(--lavender), var(--rose)); }
.body--dark .dancer3d { background: radial-gradient(120% 90% at 50% 100%, #4a3050, transparent 60%), linear-gradient(180deg, #24204a, #3d2a4e); }
.moon { position: absolute; left: 50%; top: 14%; width: 46%; aspect-ratio: 1; transform: translateX(-50%); border-radius: 50%;
  background: radial-gradient(circle, #fff6dc 0 58%, rgba(255, 240, 200, .55) 62%, transparent 72%); z-index: 0; }
.cv { position: absolute; inset: 0; width: 100%; height: 100%; display: block; z-index: 1; }
.fallback { position: absolute; inset: 8% 20%; color: #221c28; z-index: 1; }
.fallback.waiting { opacity: .55; }
.cv { opacity: 0; transition: opacity .5s ease; }
.cv.shown { opacity: 1; }
/* the logo version: a round badge, rose sky, a river below, a pale sun, an ink ring */
.dancer3d.badge { min-height: 0; border-radius: 50%; aspect-ratio: 1; background: #f4b3c2; box-shadow: 0 6px 18px -8px rgba(42, 34, 48, .55); cursor: pointer; }
.body--dark .dancer3d.badge { background: #f4b3c2; }
.badge .moon { left: 69%; top: 16%; width: 30%; background: radial-gradient(circle, #fae6a6 0 60%, rgba(250, 230, 166, .5) 66%, transparent 74%); }
.badge .river { position: absolute; left: 0; right: 0; bottom: 0; height: 36%; background: #b4d2ee; z-index: 0; clip-path: polygon(0 18%, 22% 6%, 46% 20%, 70% 8%, 100% 16%, 100% 100%, 0 100%); }
.badge .ring { position: absolute; inset: 0; border-radius: 50%; border: 3px solid #2a2230; box-shadow: inset 0 0 0 5px rgba(255, 253, 248, .35); z-index: 2; pointer-events: none; }
.badge .ring::after { content: ''; position: absolute; inset: 7px; border-radius: 50%; border: 1px dashed rgba(42, 34, 48, .45); }
</style>
