<template>
  <router-view />
</template>

<script setup>
import { watch } from 'vue'
import { useQuasar } from 'quasar'
import { useI18n } from 'vue-i18n'
import { useGameStore } from 'stores/game'
import { useMetaStore } from 'stores/meta'
import { useContent } from 'src/content'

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
  list.slice(0, 4).forEach((e, i) => setTimeout(() => toast(e), i * 240))
})

function toast (e) {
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
  const accent = { level: 'secondary', unlock: 'accent', lesson: 'primary', ending: 'accent', journal: e.who === 'j' ? 'secondary' : 'primary' }[e.type]
  const message = map[e.type]?.()
  if (!message) return
  $q.notify({
    message,
    color: accent || (meta.dark ? 'grey-10' : 'white'),
    textColor: accent ? 'white' : (meta.dark ? 'grey-2' : 'grey-9'),
    classes: 'bd-toast', position: $q.screen.lt.md ? 'top' : 'top-right', timeout: e.type === 'journal' ? 3200 : 2200, group: false
  })
}
</script>
