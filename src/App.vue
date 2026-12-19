<template>
  <router-view />
  <GlossPopup />
</template>

<script setup>
import { watch, onMounted, nextTick } from 'vue'
import { useQuasar } from 'quasar'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useGameStore } from 'stores/game'
import { useMetaStore } from 'stores/meta'
import { useContent } from 'src/content'
import GlossPopup from 'components/GlossPopup.vue'

const $q = useQuasar()
const router = useRouter()

// the loader from index.html is lifted once the first page has really arrived (its route and its chunk)
onMounted(() => {
  // …and once the app's stylesheet is in (it loads without holding back the first paint)
  const css = document.querySelector('link[data-app-css]')
  const styled = !css || css.media === 'all' ? Promise.resolve() : new Promise((resolve) => { css.addEventListener('load', resolve, { once: true }); css.addEventListener('error', resolve, { once: true }); setTimeout(resolve, 8000) })
  Promise.all([router.isReady().catch(() => {}), styled]).then(() => nextTick()).then(() => requestAnimationFrame(() => {
    clearTimeout(window.__bootSlow)
    const el = document.getElementById('boot-loader')
    if (!el) return
    el.classList.add('done')
    setTimeout(() => el.remove(), 600)
  }))
})
const { t } = useI18n()
const game = useGameStore()
const meta = useMetaStore()
const content = useContent()

watch(() => meta.dark, (d) => {
  $q.dark.set(d)
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', d ? '#1a1722' : '#fbf4ea')
}, { immediate: true })

// the browser tab speaks the reader's language
watch(() => meta.locale, () => {
  document.title = `${content.value.title} – ${content.value.subtitle}`
}, { immediate: true })

// game events become small toasts, written like notes in the margin
watch(() => game.events.length, (n) => {
  if (!n) return
  const list = game.events.splice(0)
  // the big moments get their own coloured note; small gains are gathered into one quiet line
  // a new journal page is always shown, with an offer to read it; other big moments, at most two
  const pages = list.filter(e => e.type === 'journal')
  const big = [...pages, ...list.filter(e => BIG.includes(e.type) && e.type !== 'journal').slice(0, Math.max(0, 2 - pages.length))]
  const small = list.filter(e => !BIG.includes(e.type)).map(text).filter(Boolean)
  big.forEach((e, i) => setTimeout(() => e.type === 'journal'
    ? show(text(e), ACCENT['journal' + e.who], 8000, [{ label: t('toast.read'), icon: 'auto_stories', color: 'white', noCaps: true, handler: () => router.push({ name: 'journal', query: { page: e.id } }) }])
    : show(text(e), ACCENT[e.type], 2800), i * 260))
  if (small.length) setTimeout(() => show(small.slice(0, 4).join('  ·  '), null, 2400), big.length * 260)
})

const BIG = ['level', 'unlock', 'lesson', 'ending', 'journal']
const ACCENT = { level: 'secondary', unlock: 'accent', lesson: 'primary', ending: 'accent', journalj: 'secondary', journale: 'primary' }

function text (e) {
  const c = content.value
  const map = {
    xp: () => t('toast.xp', { n: e.value, skill: t('skills.' + e.skill) }),
    level: () => t('toast.level', { skill: t('skills.' + e.skill), n: e.value }),
    unlock: () => t('toast.unlock', { name: c.unlocks[e.id]?.name }),
    bond: () => t('toast.bond', { sign: e.value > 0 ? '+' : '', n: e.value }),
    item: () => t('toast.item', { item: c.items[e.item]?.name }),
    lesson: () => t('toast.lesson', { title: c.lessons[e.lesson]?.title }),
    location: () => t('toast.location', { place: c.locations[e.loc]?.name }),
    money: () => t('toast.money', { n: e.value }),
    ending: () => t('toast.ending', { title: c.endings[e.ending]?.title }),
    journal: () => t(e.who === 'j' ? 'toast.journalJ' : 'toast.journalE', { title: c.journal[e.id]?.title })
  }
  return map[e.type]?.() || ''
}

function show (message, accent, timeout, actions) {
  if (!message) return
  const phone = $q.screen.lt.md
  $q.notify({
    message,
    color: accent || (meta.dark ? 'grey-10' : 'white'),
    textColor: accent ? 'white' : (meta.dark ? 'grey-2' : 'grey-9'),
    classes: 'bd-toast' + (phone ? ' bd-toast-phone' : ''),
    position: phone ? 'bottom' : 'top-right',
    timeout,
    actions: actions?.length ? [...actions, { icon: 'close', color: 'white', round: true, dense: true, 'aria-label': 'close' }] : undefined,
    group: false
  })
}
</script>
