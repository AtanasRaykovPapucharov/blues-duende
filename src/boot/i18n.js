import { defineBoot } from '#q-app/wrappers'
import { createI18n } from 'vue-i18n'
import { Quasar } from 'quasar'
import messages from 'src/i18n'
import { useMetaStore } from 'src/stores/meta'
import { loadContent } from 'src/content'

export let i18n

export default defineBoot(async ({ app, store }) => {
  const meta = useMetaStore(store)
  i18n = createI18n({ legacy: false, globalInjection: true, locale: meta.locale, fallbackLocale: 'en', messages })
  app.use(i18n)
  document.documentElement.lang = meta.locale
  const qLangs = { bg: () => import('quasar/lang/bg'), en: () => import('quasar/lang/en-US'), es: () => import('quasar/lang/es') }
  const sync = (code) => qLangs[code]?.().then(l => Quasar.lang.set(l.default)).catch(() => {})
  sync(meta.locale)
  // the story in the reader's language comes before the first page; a new language switches once its text is here
  await loadContent(meta.locale).catch(() => loadContent('bg'))
  meta.$subscribe(() => {
    const want = meta.locale
    if (i18n.global.locale.value === want) return
    loadContent(want).catch(() => {}).then(() => {
      if (meta.locale !== want) return // the reader moved on to yet another language meanwhile
      i18n.global.locale.value = want
      document.documentElement.lang = want
      sync(want)
    })
  })
})
