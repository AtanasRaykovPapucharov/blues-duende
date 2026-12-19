import { lookup } from './glossary.js'
import { computed, shallowReactive, markRaw } from 'vue'
import { useI18n } from 'vue-i18n'
import notes from './notes'

// The story in each language is its own chunk (the text of the book, its bridges, journals and lessons):
// only the reader's language is loaded at the start, another one when the reader switches to it.
const LOADERS = { bg: () => import('./bg'), en: () => import('./en'), es: () => import('./es') }
export const ALL_CONTENT = shallowReactive({})
const pending = {}
export function loadContent (lang) {
  if (!LOADERS[lang]) lang = 'bg'
  if (ALL_CONTENT[lang]) return Promise.resolve(ALL_CONTENT[lang])
  pending[lang] ??= LOADERS[lang]().then(m => (ALL_CONTENT[lang] = markRaw(m.default))).catch((e) => { delete pending[lang]; throw e })
  return pending[lang]
}
export const ALL_NOTES = notes

/** Reactive story content for the current UI language (the boot loads it before the app starts) */
export function useContent () {
  const { locale } = useI18n()
  return computed(() => ALL_CONTENT[locale.value] || ALL_CONTENT.bg || Object.values(ALL_CONTENT)[0] || {})
}
export function useNotes () {
  const { locale } = useI18n()
  return computed(() => ALL_NOTES[locale.value] || notes.bg)
}

/** very small inline markup: *italic* → <em>, everything else escaped */
export function rich (s) {
  return String(s || '')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    // Spanish words that are in the glossary get a marker; a double click (or a tap) explains them
    .replace(/\*([^*]+)\*/g, (m, x) => lookup(x) ? `<em class="gl" tabindex="0">${x}</em>` : `<em>${x}</em>`)
}
