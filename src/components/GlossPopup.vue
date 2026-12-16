<template>
  <Transition name="gloss">
    <div v-if="entry" ref="card" class="gloss-pop bd-card" role="dialog" :aria-label="entry.es" :style="pos" @click.stop>
      <span class="gloss-arrow" :class="{ up: below }" :style="{ left: arrowX + 'px' }" />
      <div class="g-es"><span lang="es">{{ entry.es }}</span><SayButton :text="entry.es" /></div>
      <div class="g-tr">{{ entry[lang] }}</div>
      <p v-if="entry['n' + lang]" class="g-note" v-html="rich(entry['n' + lang])" />
      <div class="g-foot">
        <span class="g-cat">{{ $t('glossary.cats.' + entry.cat) }}</span>
        <router-link :to="{ name: 'glossary', query: { q: entry.es } }" class="g-more" @click="close">{{ $t('glossary.more') }} →</router-link>
      </div>
    </div>
  </Transition>
</template>

<script setup>
// One popup for the whole app. Any red Spanish word (em.gl) inside the story, journals or lessons:
// double-click with a mouse, a single tap on a touch screen, or Enter from the keyboard.
import { ref, computed, watch, nextTick, onMounted, onBeforeUnmount } from 'vue'
import { useRoute } from 'vue-router'
import { useMetaStore } from 'stores/meta'
import { lookup } from 'src/content/glossary'
import { rich } from 'src/content'
import SayButton from 'components/SayButton.vue'

const meta = useMetaStore()
const route = useRoute()
const entry = ref(null)
const card = ref(null)
const anchor = ref(null)
const pos = ref({})
const arrowX = ref(20)
const below = ref(true)
const lang = computed(() => (meta.locale === 'bg' ? 'bg' : 'en'))
const enabled = computed(() => meta.locale !== 'es')
let lastPointer = 'mouse'

function open (el) {
  const e = lookup(el.textContent)
  if (!e) return
  anchor.value = el
  entry.value = e
  nextTick(place)
}
function close () { entry.value = null; anchor.value = null }

function place () {
  if (!anchor.value || !card.value) return
  const r = anchor.value.getBoundingClientRect()
  const w = card.value.offsetWidth, h = card.value.offsetHeight
  const vw = window.innerWidth, vh = window.innerHeight, m = 10
  const cx = r.left + r.width / 2
  const left = Math.min(Math.max(m, cx - w / 2), vw - w - m)
  below.value = r.bottom + h + 14 < vh - 70 || r.top - h - 14 < 60
  const top = below.value ? r.bottom + 10 : r.top - h - 10
  arrowX.value = Math.min(Math.max(14, cx - left), w - 14)
  pos.value = { left: left + 'px', top: top + 'px' }
}

function target (ev) {
  const el = ev.target?.closest?.('em.gl')
  if (!el || el.closest('button, a, .choice-btn')) return null
  return el
}
function onPointer (ev) { lastPointer = ev.pointerType || 'mouse' }
function onMouseDown (ev) {
  // a double-click would also select the word; keep the page calm
  if (ev.detail > 1 && target(ev)) ev.preventDefault()
}
function onDbl (ev) {
  if (!enabled.value) return
  const el = target(ev)
  if (el) { ev.preventDefault(); window.getSelection()?.removeAllRanges(); open(el) }
}
function onClick (ev) {
  const el = target(ev)
  if (enabled.value && el && lastPointer !== 'mouse') { open(el); return }
  if (entry.value && !card.value?.contains(ev.target) && el !== anchor.value) close()
}
function onKey (ev) {
  if (ev.key === 'Escape') return close()
  if (ev.key === 'Enter' && enabled.value) { const el = target(ev); if (el) { ev.preventDefault(); open(el) } }
}
function onMove () { if (entry.value) place() }

onMounted(() => {
  document.addEventListener('pointerdown', onPointer, true)
  document.addEventListener('mousedown', onMouseDown)
  document.addEventListener('dblclick', onDbl)
  document.addEventListener('click', onClick)
  document.addEventListener('keydown', onKey)
  window.addEventListener('scroll', onMove, { passive: true })
  window.addEventListener('resize', onMove)
})
onBeforeUnmount(() => {
  document.removeEventListener('pointerdown', onPointer, true)
  document.removeEventListener('mousedown', onMouseDown)
  document.removeEventListener('dblclick', onDbl)
  document.removeEventListener('click', onClick)
  document.removeEventListener('keydown', onKey)
  window.removeEventListener('scroll', onMove)
  window.removeEventListener('resize', onMove)
})
watch(() => [route.fullPath, meta.locale], close)
// the marker (dotted underline, pointer) only where the popup works
watch(enabled, (on) => document.documentElement.classList.toggle('gloss-on', on), { immediate: true })
</script>

<style lang="scss">
.gloss-pop {
  position: fixed; z-index: 9700; /* above Quasar's notifications */ width: min(320px, calc(100vw - 20px));
  padding: 14px 16px 12px; border-radius: 16px;
  background: var(--card-solid); color: var(--ink);
  box-shadow: 0 14px 40px rgba(60, 30, 50, .22), 0 0 0 1px color-mix(in srgb, var(--rose-deep) 18%, transparent);
}
.gloss-arrow {
  position: absolute; width: 14px; height: 14px; background: var(--card-solid); transform: translateX(-50%) rotate(45deg);
  bottom: -7px; box-shadow: 3px 3px 6px rgba(60, 30, 50, .08);
  &.up { bottom: auto; top: -7px; box-shadow: -2px -2px 4px rgba(60, 30, 50, .06); }
}
.g-es { display: flex; align-items: flex-start; justify-content: space-between; gap: 10px; font-family: 'Cormorant Garamond', serif; font-style: italic; font-weight: 600; font-size: 1.3rem; line-height: 1.2; color: var(--rose-deep); }
.g-tr { font-size: 1.05rem; margin-top: 3px; }
.g-note { margin: 8px 0 0; font-size: .9rem; line-height: 1.5; color: var(--ink-soft); em { color: var(--rose-deep); } }
.g-foot { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-top: 10px; padding-top: 8px; border-top: 1px dashed color-mix(in srgb, var(--rose-deep) 25%, transparent); font-size: .8rem; }
.g-cat { text-transform: uppercase; letter-spacing: .08em; color: var(--ink-soft); font-size: .7rem; }
.g-more { color: var(--rose-deep); text-decoration: none; font-weight: 600; &:hover { text-decoration: underline; } }
.gloss-enter-active, .gloss-leave-active { transition: opacity .18s ease, transform .18s ease; }
.gloss-enter-from, .gloss-leave-to { opacity: 0; transform: translateY(4px) scale(.98); }

/* the red Spanish words that have a meaning to show */
.gloss-on em.gl {
  cursor: help; border-radius: 3px;
  text-decoration: underline dotted color-mix(in srgb, var(--rose-deep) 55%, transparent);
  text-underline-offset: 3px; text-decoration-thickness: 1px;
  transition: background-color .2s;
  &:hover, &:focus-visible { background: color-mix(in srgb, var(--rose) 45%, transparent); outline: none; }
}
.gloss-on .choice-btn em.gl { text-decoration: none; cursor: inherit; }
</style>
