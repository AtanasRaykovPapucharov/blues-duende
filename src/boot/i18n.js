import { defineBoot } from '#q-app/wrappers'
import { createI18n } from 'vue-i18n'
import { Quasar } from 'quasar'
import messages from 'src/i18n'
import { useMetaStore } from 'src/stores/meta'

export let i18n

export default defineBoot(({ app, store }) => {
  const meta = useMetaStore(store)
  i18n = createI18n({ legacy: false, globalInjection: true, locale: meta.locale, fallbackLocale: 'en', messages })
  app.use(i18n)
  document.documentElement.lang = meta.locale
  const qLangs = { bg: () => import('quasar/lang/bg'), en: () => import('quasar/lang/en-US'), es: () => import('quasar/lang/es') }
  const sync = (code) => qLangs[code]?.().then(l => Quasar.lang.set(l.default)).catch(() => {})
  sync(meta.locale)
  meta.$subscribe(() => {
    if (i18n.global.locale.value !== meta.locale) {
      i18n.global.locale.value = meta.locale
      document.documentElement.lang = meta.locale
      sync(meta.locale)
    }
  })
})
