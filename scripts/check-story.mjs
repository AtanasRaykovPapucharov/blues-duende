// Checks the gamebook: links, translations, reachability, lessons; then plays 3000 random games.
import { NODES, START_NODE, LESSONS, UNLOCKS, ITEMS, LOCATIONS, ENDINGS, COMPAS, CHORDS, SKILLS, XP_LEVELS, ESME_BONUS, JOURNAL } from '../src/content/structure.js'
import { ILLUSTRATIONS } from '../src/components/ink/illustrations.js'
import bg from '../src/content/bg.js'
import en from '../src/content/en.js'
import es from '../src/content/es.js'
import notes from '../src/content/notes.js'

const langs = { bg, en, es }
const errors = []
const err = (m) => errors.push(m)

// 1. links
for (const [id, n] of Object.entries(NODES)) {
  for (const ch of n.choices || []) {
    for (const to of [ch.to, ch.dice?.ok, ch.dice?.ko].filter(Boolean)) if (!NODES[to]) err(`${id}.${ch.id} → missing node ${to}`)
    if (!ch.to && !ch.dice) err(`${id}.${ch.id} has no target`)
    // a roll must matter: different node or different consequences
    if (ch.dice && ch.dice.ok === ch.dice.ko && !ch.dice.okFx && !ch.dice.koFx) err(`${id}.${ch.id}: dice outcome changes nothing`)
  }
  if (n.hub) { for (const o of n.hub.options) if (!NODES[o.to]) err(`hub → ${o.to}`); if (!NODES[n.hub.exit]) err('hub exit') }
  if (n.perform) for (const r of n.perform.routes) if (!NODES[r.to]) err(`perform → ${r.to}`)
  if (!n.choices && !n.hub && !n.perform && !n.ending) err(`${id} is a dead end`)
  if (n.loc && !LOCATIONS.find(l => l.id === n.loc)) err(`${id} bad loc ${n.loc}`)
  if (n.ending && !ENDINGS.includes(n.ending)) err(`${id} bad ending`)
  if (n.art && !ILLUSTRATIONS[n.art]) err(`${id} missing illustration ${n.art}`)
  for (const fx of [n.fx, ...(n.choices || []).map(c => c.fx)].filter(Boolean)) {
    for (const it of [].concat(fx.item || [], fx.lose || [])) if (!ITEMS[it]) err(`${id} bad item ${it}`)
    if (fx.lesson && !LESSONS.find(l => l.id === fx.lesson)) err(`${id} bad lesson ${fx.lesson}`)
    if (fx.unlock && !UNLOCKS.find(u => u.id === fx.unlock)) err(`${id} bad unlock`)
    if (fx.xp) for (const k of Object.keys(fx.xp)) if (!SKILLS.includes(k)) err(`${id} bad skill ${k}`)
  }
}
// 2. texts in every language
for (const [lc, L] of Object.entries(langs)) {
  for (const [id, n] of Object.entries(NODES)) {
    if (n.hub) continue
    const t = L.nodes[id]
    if (!t) { err(`[${lc}] missing node text ${id}`); continue }
    if (!t.title || !t.text?.length) err(`[${lc}] ${id} empty`)
    for (const ch of n.choices || []) if (!t.choices?.[ch.id]) err(`[${lc}] ${id} missing choice ${ch.id}`)
    for (const p of t.text || []) { if (/—/.test(p)) err(`[${lc}] ${id} em dash`); if ((p.match(/\*/g) || []).length % 2) err(`[${lc}] ${id} unbalanced *`) }
  }
  for (const o of NODES.hub.hub.options) if (!L.hub.options[o.loc]) err(`[${lc}] hub option ${o.loc}`)
  for (const l of LESSONS) {
    const t = L.lessons[l.id]
    if (!t) { err(`[${lc}] lesson ${l.id}`); continue }
    if (t.quiz.length !== l.quiz.length) err(`[${lc}] quiz count ${l.id}`)
    t.quiz.forEach((q, i) => { if (l.quiz[i] >= q.options.length) err(`[${lc}] quiz answer out of range ${l.id}`) })
    for (const ch of l.chords) if (!CHORDS[ch]) err(`chord ${ch}`)
    if (!COMPAS[l.compas]) err(`compas ${l.compas}`)
  }
  for (const u of UNLOCKS) if (!L.unlocks[u.id]) err(`[${lc}] unlock ${u.id}`)
  for (const j of JOURNAL) {
    const t = L.journal?.[j.id]
    if (!t?.title || !t.text?.length || !t.place) err(`[${lc}] journal ${j.id}`)
    for (const nid of j.nodes) if (!NODES[nid]) err(`journal ${j.id} → missing node ${nid}`)
  }
  for (const l of LESSONS) if (!ILLUSTRATIONS[l.art]) err(`lesson ${l.id} missing illustration ${l.art}`)
  for (const k of Object.keys(ITEMS)) if (!L.items[k]) err(`[${lc}] item ${k}`)
  for (const l of LOCATIONS) if (!L.locations[l.id]) err(`[${lc}] location ${l.id}`)
  for (const e of ENDINGS) if (!L.endings[e]) err(`[${lc}] ending ${e}`)
  for (const id of Object.keys(L.nodes)) if (!NODES[id]) err(`[${lc}] extra text ${id}`)
  for (const id of Object.keys(notes[lc])) if (!NODES[id]) err(`[${lc}] note for missing node ${id}`)
}
// every illustration must draw without errors
for (const [k, f] of Object.entries(ILLUSTRATIONS)) { try { f() } catch (e) { err(`illustration ${k}: ${e.message}`) } }

// 3. reachability
const seen = new Set([START_NODE]); const q = [START_NODE]
while (q.length) {
  const n = NODES[q.shift()]
  const next = [...(n.choices || []).flatMap(c => [c.to, c.dice?.ok, c.dice?.ko]), ...(n.hub ? [...n.hub.options.map(o => o.to), n.hub.exit] : []), ...(n.perform ? n.perform.routes.map(r => r.to) : [])].filter(Boolean)
  for (const x of next) if (!seen.has(x)) { seen.add(x); q.push(x) }
}
for (const id of Object.keys(NODES)) if (!seen.has(id)) err(`unreachable ${id}`)

// 4. random playthroughs with a minimal engine (lessons passed at random)
const lvl = (xp) => XP_LEVELS.filter(t => xp >= t).length
const found = {}
let longest = 0
const bonds = []
for (let g = 0; g < 3000; g++) {
  const s = { node: START_NODE, xp: Object.fromEntries(SKILLS.map(k => [k, 0])), bond: 0, money: 300, items: ['guitar'], flags: {}, lessons: {}, hub: new Set(), steps: 0 }
  const fx = (f) => { if (!f) return; if (f.xp) for (const [k, v] of Object.entries(f.xp)) s.xp[k] += v; if (f.bond) s.bond = Math.min(100, s.bond + f.bond); if (f.money) s.money = Math.max(0, s.money + f.money); for (const i of [].concat(f.item || [])) s.items.push(i); for (const i of [].concat(f.lose || [])) s.items = s.items.filter(x => x !== i); for (const fl of [].concat(f.flag || [])) s.flags[fl] = 1; if (f.lesson && Math.random() < 0.6) { s.lessons[f.lesson] = 1; s.xp[LESSONS.find(l => l.id === f.lesson).skill] += 14 } }
  const ok = (r) => !r || ((!r.skill || Object.entries(r.skill).every(([k, v]) => lvl(s.xp[k]) >= v)) && (!r.bond || s.bond >= r.bond) && (!r.flag || s.flags[r.flag]) && (!r.item || s.items.includes(r.item)) && (!r.money || s.money >= r.money) && (!r.lesson || s.lessons[r.lesson]))
  const d6 = () => 1 + Math.floor(Math.random() * 6)
  fx(NODES[START_NODE].fx)
  while (s.steps++ < 200) {
    const n = NODES[s.node]
    if (n.ending) { found[n.ending] = (found[n.ending] || 0) + 1; longest = Math.max(longest, s.steps); bonds.push(s.bond); break }
    let to
    if (n.hub) {
      const left = n.hub.options.filter(o => !s.hub.has(o.loc))
      if (s.hub.size >= n.hub.min && (Math.random() < 0.4 || !left.length)) to = n.hub.exit
      else { const o = left[Math.floor(Math.random() * left.length)]; s.hub.add(o.loc); to = o.to }
    } else if (n.perform) {
      let w = 0
      for (const r of n.perform.rounds) if (d6() + d6() + lvl(s.xp[r.skill]) + (s.lessons[r.style] ? 1 : 0) >= r.target) w++
      to = n.perform.routes.find(r => w >= r.min && (!r.bond || s.bond >= r.bond)).to
    } else {
      const opts = n.choices.filter(c => ok(c.req))
      if (!opts.length) { err(`stuck at ${s.node}`); break }
      const c = opts[Math.floor(Math.random() * opts.length)]
      fx(c.fx)
      if (c.dice) { const b = c.dice.who === 'e' ? ESME_BONUS + Math.floor(s.bond / 30) : lvl(s.xp[c.dice.skill]); to = d6() + d6() + b >= c.dice.target ? c.dice.ok : c.dice.ko } else to = c.to
    }
    s.node = to
    fx(NODES[to].fx)
  }
}
bonds.sort((a, b) => a - b)
console.log('bond at the end: min', bonds[0], 'median', bonds[bonds.length >> 1], 'max', bonds[bonds.length - 1])
console.log('nodes:', Object.keys(NODES).length, '· reachable:', seen.size, '· endings in 3000 games:', found, '· longest:', longest)
for (const lc of Object.keys(langs)) {
  const words = Object.values(langs[lc].nodes).flatMap(n => n.text).join(' ').split(/\s+/).length
  const jw = Object.values(langs[lc].journal).flatMap(n => n.text).join(' ').split(/\s+/).length
  console.log(`[${lc}] story words: ${words} · journal words: ${jw}`)
}

// bridges: every key must belong to a real choice (or dice outcome), and all three languages must agree
{
  const valid = new Set()
  for (const [id, n] of Object.entries(NODES)) for (const ch of n.choices || []) {
    valid.add(`${id}.${ch.id}`)
    if (ch.dice) { valid.add(`${id}.${ch.id}_ok`); valid.add(`${id}.${ch.id}_ko`) }
  }
  const keys = (c) => Object.entries(c.bridges || {}).flatMap(([n, o]) => Object.keys(o).map(k => `${n}.${k}`))
  const ref = keys(bg)
  if (!ref.length) err('no bridges')
  for (const k of ref) if (!valid.has(k)) err(`bridge ${k} has no matching choice`)
  for (const [name, c] of [['en', en], ['es', es]]) {
    const ks = new Set(keys(c))
    for (const k of ref) if (!ks.has(k)) err(`[${name}] missing bridge ${k}`)
    for (const k of ks) if (!ref.includes(k)) err(`[${name}] extra bridge ${k}`)
    for (const k of ks) { const [n, ch] = k.split('.'); if ((c.bridges[n][ch] || '').length < 60) err(`[${name}] bridge ${k} too short`) }
  }
  console.log(`bridges: ${ref.length} per language`)
}

if (errors.length) { console.error('ERRORS:\n' + errors.join('\n')); process.exit(1) }
console.log('OK – story is consistent')
