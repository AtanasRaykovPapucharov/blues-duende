// =====================================================================
// Game Book Hub – прогрес и резултати в профила на читателя (хъб → Профил → Прогрес).
// Слуша играта и праща към хъба: „докъде си стигнал“ (gbh.status), откритите финали
// (gbh.ending) и резултата от концерта при финал (gbh.complete).
// Кодът на книгата не зависи от това: без хъба (директно отваряне) нищо не се праща.
// Вика се от src/boot/gbh.js, след като книгата е тръгнала.
// =====================================================================
import { watch } from 'vue'
import { useGameStore } from './stores/game'
import { NODES, CHAPTERS } from './content/structure'
import { ALL_CONTENT, loadContent } from './content'

// ---- общо за всички книги: безопасно извикване (книгата никога не спира заради хъба) ----
export const safe = (fn) => {
  try {
    const r = fn()
    if (r && typeof r.catch === 'function') r.catch(() => {})
  } catch {
    /* книгата продължава */
  }
}

/** финалът се праща към хъба само веднъж (SDK-то помни откритите финали на устройството) */
export const endingOnce = (gbh, id) => {
  if (!id) return
  const seen = gbh.localEndings?.() ?? []
  if (seen.includes(String(id))) return
  safe(() => gbh.ending(String(id)))
}

/** „Докъде си стигнал“ – само ако се е променило (иначе нищо не се праща) */
let lastStatus = ''
export const statusIfChanged = (gbh, s) => {
  const key = JSON.stringify(s)
  if (key === lastStatus) return
  lastStatus = key
  safe(() => gbh.status(s))
}

export function connectHub ({ store, gbh }) {
  const game = useGameStore(store)
  const total = CHAPTERS.length
  const chap = (lang, n) => ALL_CONTENT[lang]?.chapters?.[n] || ''

  // главата, в която е историята (финал = 100 %)
  const sendStatus = () => {
    const n = NODES[game.s?.node]
    if (!n?.ch) return
    const ending = n.ending ? ALL_CONTENT.bg.endings?.[n.ending]?.title : ''
    const endingEn = n.ending ? ALL_CONTENT.en.endings?.[n.ending]?.title : ''
    statusIfChanged(gbh, {
      label: ending ? `Финал: ${ending}` : `Глава ${n.ch}: ${chap('bg', n.ch)}`,
      label_en: endingEn ? `Ending: ${endingEn}` : `Chapter ${n.ch}: ${chap('en', n.ch)}`,
      percent: n.ending ? 100 : Math.round(((n.ch - 1) / total) * 100)
    })
  }
  // the hub's labels are in Bulgarian and English: their texts are fetched when the browser is idle, never before the book
  const later = (fn) => (window.requestIdleCallback ? window.requestIdleCallback(fn, { timeout: 4000 }) : setTimeout(fn, 2500))
  later(() => Promise.all([loadContent('bg'), loadContent('en')]).then(() => {
    sendStatus()
    watch(() => game.s?.node, sendStatus)
  }).catch(() => {}))

  // финалите – и откритите преди връзката с хъба
  watch(
    () => (game.endings || []).join(','),
    (now, before) => {
      ;(game.endings || []).forEach((id) => endingOnce(gbh, id))
      // нов финал в тази игра → резултатът от концерта (0–3 успешни рунда) като %
      if (before !== undefined && now !== before) {
        const score = Number(game.s?.flags?.concert_score)
        safe(() => gbh.complete(Number.isFinite(score) ? Math.round((score / 3) * 100) : undefined))
      }
    },
    { immediate: true }
  )
}
