// Every $t('…') / t('…') key used in the source must exist in bg, en and es, and the three
// UI files must have exactly the same keys.
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'
import bg from '../src/i18n/bg.js'
import en from '../src/i18n/en.js'
import es from '../src/i18n/es.js'

const flat = (o, p = '', out = {}) => {
  for (const [k, v] of Object.entries(o)) {
    const key = p ? `${p}.${k}` : k
    if (v && typeof v === 'object') flat(v, key, out); else out[key] = v
  }
  return out
}
const L = { bg: flat(bg), en: flat(en), es: flat(es) }
const errors = []
for (const a of ['bg', 'en', 'es']) for (const b of ['bg', 'en', 'es']) {
  if (a === b) continue
  for (const k of Object.keys(L[a])) if (!(k in L[b])) errors.push(`[${b}] missing ${k}`)
}
const files = []
const walk = (d) => { for (const f of readdirSync(d)) { const p = join(d, f); if (statSync(p).isDirectory()) walk(p); else if (/\.(vue|js)$/.test(f)) files.push(p) } }
walk('src')
const used = new Set()
for (const f of files) {
  const s = readFileSync(f, 'utf8')
  for (const m of s.matchAll(/\$?\bt\(\s*'([a-zA-Z][\w.]*)'(?!\s*\+)/g)) used.add(m[1])
}
for (const k of used) {
  if (k.endsWith('.')) continue
  const prefix = Object.keys(L.bg).some(x => x === k || x.startsWith(k + '.'))
  if (!prefix) errors.push(`unknown key ${k}`)
}
if (errors.length) { console.error(errors.join('\n')); process.exit(1) }
console.log(`OK – ${Object.keys(L.bg).length} UI strings in 3 languages, ${used.size} keys used in the code`)
