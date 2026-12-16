// Every Spanish *emphasis* in the BG and EN texts must have an entry in the glossary,
// and every entry must be translated into both languages.
import { ENTRIES, GLOSS, glossKey } from '../src/content/glossary.js'
import bg from '../src/content/bg.js'
import en from '../src/content/en.js'
import notes from '../src/content/notes.js'

// emphasis that is English or a name, not Spanish: no popup, no entry
const NOT_SPANISH = new Set([
  'brave but stupid why you no give guitar', 'you play i sing if you fail me i kill you',
  'memphis', 'wow'
].map(glossKey))

const errors = []
const ems = new Set()
const walk = (v) => {
  if (typeof v === 'string') for (const m of v.matchAll(/\*([^*]+)\*/g)) ems.add(m[1].trim())
  else if (Array.isArray(v)) v.forEach(walk)
  else if (v && typeof v === 'object') Object.values(v).forEach(walk)
}
walk(bg); walk(en); walk(notes.bg); walk(notes.en)

for (const t of ems) {
  const k = glossKey(t)
  if (!NOT_SPANISH.has(k) && !GLOSS.has(k)) errors.push(`no glossary entry for *${t}*`)
}
for (const e of ENTRIES) {
  if (!e.bg || !e.en) errors.push(`entry ${e.es} lacks a translation`)
  if ((e.nbg && !e.nen) || (e.nen && !e.nbg)) errors.push(`entry ${e.es} has a note in one language only`)
  if (/[а-яё][a-z]|[a-z][а-яё]/i.test(e.bg + ' ' + (e.nbg || ''))) errors.push(`entry ${e.es}: mixed Cyrillic/Latin letters`)
}
const seen = new Set()
for (const e of ENTRIES) { const k = glossKey(e.es); if (seen.has(k)) errors.push(`duplicate entry ${e.es}`); seen.add(k) }

if (errors.length) { console.error(errors.join('\n')); process.exit(1) }
const spanish = new Set([...ems].map(glossKey).filter(k => !NOT_SPANISH.has(k)))
console.log(`OK – glossary: ${ENTRIES.length} entries cover all ${spanish.size} Spanish words and phrases in the text`)
