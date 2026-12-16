<template>
  <router-view />
  <GlossPopup />
</template>

<script setup>
import { watch } from 'vue'
import { useQuasar } from 'quasar'
import { useI18n } from 'vue-i18n'
import { useGameStore } from 'stores/game'
import { useMetaStore } from 'stores/meta'
import { useContent } from 'src/content'
import GlossPopup from 'components/GlossPopup.vue'

const $q = useQuasar()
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
  const big = list.filter(e => BIG.includes(e.type)).slice(0, 2)
  const small = list.filter(e => !BIG.includes(e.type)).map(text).filter(Boolean)
  big.forEach((e, i) => setTimeout(() => show(text(e), ACCENT[e.type === 'journal' ? 'journal' + e.who : e.type], e.type === 'journal' ? 3200 : 2800), i * 260))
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

function show (message, accent, timeout) {
  if (!message) return
  const phone = $q.screen.lt.md
  $q.notify({
    message,
    color: accent || (meta.dark ? 'grey-10' : 'white'),
    textColor: accent ? 'white' : (meta.dark ? 'grey-2' : 'grey-9'),
    classes: 'bd-toast' + (phone ? ' bd-toast-phone' : ''),
    position: phone ? 'bottom' : 'top-right',
    timeout,
    group: false
  })
}
</script>
