import { lookup } from './glossary.js'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import bg from './bg'
import en from './en'
import es from './es'
import notes from './notes'

export const ALL_CONTENT = { bg, en, es }
export const ALL_NOTES = notes

/** Reactive story content for the current UI language */
export function useContent () {
  const { locale } = useI18n()
  return computed(() => ALL_CONTENT[locale.value] || bg)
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
