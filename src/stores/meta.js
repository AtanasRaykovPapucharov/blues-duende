// Settings that survive a new game: language, theme, sound, text size
import { defineStore } from 'pinia'
import { ref, watch } from 'vue'
import { load, save } from './persist'

const KEY = 'blues-duende:meta:v2'

export const useMetaStore = defineStore('meta', () => {
  const s = load(KEY, { locale: 'bg', dark: false, sound: true, fontScale: 1 })
  const locale = ref(['bg', 'en', 'es'].includes(s.locale) ? s.locale : 'bg')
  const dark = ref(!!s.dark)
  const sound = ref(s.sound)
  const fontScale = ref(s.fontScale)
  watch([locale, dark, sound, fontScale], () => save(KEY, { locale: locale.value, dark: dark.value, sound: sound.value, fontScale: fontScale.value }))
  return { locale, dark, sound, fontScale }
})
