// The gamebook engine: current page, skills, bond, inventory, flags, lessons, unlocks
import { defineStore } from 'pinia'
import { ref, computed, watch, toRaw } from 'vue'
import { load, save, remove } from './persist'
import {
  NODES, START_NODE, SKILLS, GUITAR_SKILLS, XP_LEVELS, UNLOCKS, LESSONS, LESSON_XP,
  ESME_BONUS, LOCATIONS, JOURNAL, lessonById
} from 'src/content/structure'

const KEY = 'blues-duende:save:v1'
const ENDINGS_KEY = 'blues-duende:endings:v1'
const JOURNAL_KEY = 'blues-duende:journal:v1'
const MAX_UNDO = 10

/** probability (0..100) that 2d6 + bonus reaches target */
export function chanceOf (target, bonus) {
  const need = target - bonus
  let ok = 0
  for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) if (a + b >= need) ok++
  return Math.round(ok / 36 * 100)
}

export function levelOf (xp) {
  let lvl = 0
  for (const t of XP_LEVELS) if (xp >= t) lvl++
  return lvl
}

function freshState () {
  return {
    node: START_NODE,
    xp: Object.fromEntries(SKILLS.map(s => [s, 0])),
    bond: 0,
    money: 300,
    items: ['guitar'],
    flags: {},
    path: [START_NODE],
    locations: ['delta'],
    lessons: {}, // id: { open, read, task, best, quiz }
    storyUnlocks: [],
    rolls: { total: 0, ok: 0 },
    perform: null, // { round, results:[{roll:[a,b], bonus, ok, live}] }
    lastFlags: [], // flags set by the last step (for echo paragraphs)
    bridge: null, // { from, key, alt } – the choice that led here, told as a short lead-in
    started: Date.now(),
    finished: null
  }
}

export const useGameStore = defineStore('game', () => {
  const s = ref(load(KEY, freshState()))
  if (!NODES[s.value.node]) s.value.node = START_NODE
  if (!Array.isArray(s.value.lastFlags)) s.value.lastFlags = []
  const endings = ref((() => { try { return JSON.parse(window.localStorage.getItem(ENDINGS_KEY) || '[]') } catch (e) { return [] } })())
  // journal pages stay written even after a new game
  const journal = ref((() => { try { return JSON.parse(window.localStorage.getItem(JOURNAL_KEY) || '[]') } catch (e) { return [] } })())
  function writeJournal (nodeId, silent) {
    for (const j of JOURNAL) {
      if (j.nodes.includes(nodeId) && !journal.value.includes(j.id)) {
        journal.value.push(j.id)
        if (!silent) emit({ type: 'journal', id: j.id, who: j.who })
      }
    }
    try { window.localStorage.setItem(JOURNAL_KEY, JSON.stringify(journal.value)) } catch (e) { /* ignore */ }
  }

  // ── undo (one step back) ──
  const undo = ref([])
  const canBack = computed(() => undo.value.length > 0)
  function snapshot () {
    undo.value.push(JSON.stringify(s.value))
    if (undo.value.length > MAX_UNDO) undo.value.shift()
    s.value.lastFlags = []
    s.value.bridge = null
  }
  function back () {
    const snap = undo.value.pop()
    if (snap) s.value = JSON.parse(snap)
  }

  /** queue of UI events (toasts) */
  const events = ref([])
  const emit = (e) => events.value.push({ ...e, key: Math.random() })

  // ── getters ────────────────────────────────────────────────
  const node = computed(() => NODES[s.value.node])
  const nodeId = computed(() => s.value.node)
  const levels = computed(() => Object.fromEntries(SKILLS.map(k => [k, levelOf(s.value.xp[k] || 0)])))

  function unlockActive (u, lv = levels.value, st = s.value) {
    if (u.all) return GUITAR_SKILLS.every(k => lv[k] >= u.all)
    if (u.lesson) return !!st.lessons[u.lesson]?.task
    if (u.story) return st.storyUnlocks.includes(u.id)
    return lv[u.skill] >= u.level
  }
  const unlocks = computed(() => UNLOCKS.filter(u => unlockActive(u)).map(u => u.id))

  function bonusFor (skill, extraFlags) {
    const parts = []
    const lvl = levels.value[skill] || 0
    let total = lvl
    parts.push({ key: 'level', value: lvl })
    for (const u of UNLOCKS) {
      if (!unlocks.value.includes(u.id)) continue
      if (u.skill === skill || u.all) { total += 1; parts.push({ key: 'unlock', id: u.id, value: 1 }) }
    }
    if (extraFlags) {
      for (const [f, v] of Object.entries(extraFlags)) {
        if (s.value.flags[f]) { total += v; parts.push({ key: 'flag', id: f, value: v }) }
      }
    }
    return { total, parts }
  }
  function esmeBonus (extraFlags) {
    let total = ESME_BONUS + Math.floor(s.value.bond / 30)
    const parts = [{ key: 'esme', value: ESME_BONUS }, { key: 'bond', value: Math.floor(s.value.bond / 30) }]
    for (const [f, v] of Object.entries(extraFlags || {})) {
      if (s.value.flags[f]) { total += v; parts.push({ key: 'flag', id: f, value: v }) }
    }
    return { total, parts }
  }
  function diceBonus (dice) {
    return dice.who === 'e' ? esmeBonus(dice.flagBonus) : bonusFor(dice.skill, dice.flagBonus)
  }

  function checkReq (req) {
    if (!req) return { ok: true, missing: [] }
    const missing = []
    if (req.skill) {
      for (const [k, v] of Object.entries(req.skill)) {
        if ((levels.value[k] || 0) < v) missing.push({ type: 'skill', skill: k, value: v })
      }
    }
    if (req.bond && s.value.bond < req.bond) missing.push({ type: 'bond', value: req.bond })
    if (req.flag && !s.value.flags[req.flag]) missing.push({ type: 'flag', flag: req.flag })
    if (req.item && !s.value.items.includes(req.item)) missing.push({ type: 'item', item: req.item })
    if (req.money && s.value.money < req.money) missing.push({ type: 'money', value: req.money })
    if (req.lesson && !s.value.lessons[req.lesson]?.task) missing.push({ type: 'lesson', lesson: req.lesson })
    return { ok: missing.length === 0, missing }
  }

  const hubVisited = computed(() => {
    const h = node.value?.hub
    if (!h) return []
    return h.options.filter(o => s.value.flags['hub_' + o.loc]).map(o => o.loc)
  })

  const lessonsDone = computed(() => LESSONS.reduce((n, l) => {
    const st = s.value.lessons[l.id] || {}
    return n + (st.read ? 1 : 0) + (st.task ? 1 : 0) + (st.quiz ? 1 : 0)
  }, 0))

  // ── mutations ──────────────────────────────────────────────
  function addXp (skill, n, silent) {
    if (!n) return
    const before = levelOf(s.value.xp[skill] || 0)
    const beforeUnlocks = unlocks.value.slice()
    s.value.xp[skill] = Math.max(0, (s.value.xp[skill] || 0) + n)
    const after = levelOf(s.value.xp[skill])
    if (!silent) emit({ type: 'xp', skill, value: n })
    if (after > before) emit({ type: 'level', skill, value: after })
    announceUnlocks(beforeUnlocks)
  }
  function announceUnlocks (before) {
    for (const id of unlocks.value) if (!before.includes(id)) emit({ type: 'unlock', id })
  }

  function applyFx (fx) {
    if (!fx) return
    const st = s.value
    if (fx.xp) for (const [k, v] of Object.entries(fx.xp)) addXp(k, v)
    if (fx.bond) {
      st.bond = Math.max(0, Math.min(100, st.bond + fx.bond))
      emit({ type: 'bond', value: fx.bond })
    }
    if (fx.money) {
      st.money = Math.max(0, st.money + fx.money)
      emit({ type: 'money', value: fx.money })
    }
    for (const it of [].concat(fx.item || [])) {
      if (!st.items.includes(it)) { st.items.push(it); emit({ type: 'item', item: it }) }
    }
    for (const it of [].concat(fx.lose || [])) st.items = st.items.filter(i => i !== it)
    for (const f of [].concat(fx.flag || [])) {
      if (!st.flags[f]) st.lastFlags.push(f)
      st.flags[f] = true
    }
    if (fx.lesson) openLesson(fx.lesson)
    if (fx.unlock && !st.storyUnlocks.includes(fx.unlock)) {
      const before = unlocks.value.slice()
      st.storyUnlocks.push(fx.unlock)
      announceUnlocks(before)
    }
  }

  function openLesson (id) {
    if (!lessonById[id]) return
    const cur = s.value.lessons[id]
    if (cur?.open) return
    s.value.lessons[id] = { ...(cur || {}), open: true }
    emit({ type: 'lesson', lesson: id })
  }

  function enter (id) {
    const n = NODES[id]
    if (!n) return
    s.value.node = id
    s.value.path.push(id)
    if (n.loc && !s.value.locations.includes(n.loc)) {
      s.value.locations.push(n.loc)
      emit({ type: 'location', loc: n.loc })
    }
    applyFx(n.fx)
    writeJournal(id)
    if (n.perform) s.value.perform = { round: 0, results: [] }
    if (n.ending) {
      s.value.finished = Date.now()
      if (!endings.value.includes(n.ending)) {
        endings.value.push(n.ending)
        try { window.localStorage.setItem(ENDINGS_KEY, JSON.stringify(endings.value)) } catch (e) { /* ignore */ }
      }
      emit({ type: 'ending', ending: n.ending })
    }
  }

  /** take a plain choice (no dice) */
  // a choice only counts on the page it belongs to (guards against double taps during page transitions)
  // compare raw objects: the dice dialog keeps its choice in a ref, which wraps it in a reactive proxy
  const owns = (choice) => !!choice && !!node.value?.choices?.includes(toRaw(choice))
  function choose (choice) {
    if (!owns(choice) || !checkReq(choice.req).ok) return
    snapshot()
    s.value.bridge = { from: s.value.node, key: choice.id }
    applyFx(choice.fx)
    enter(choice.to)
  }

  /** roll 2d6 for a dice choice; returns the result, the UI calls resolve() afterwards */
  function roll (choice) {
    const bonus = diceBonus(choice.dice)
    const dice = [1 + Math.floor(Math.random() * 6), 1 + Math.floor(Math.random() * 6)]
    const total = dice[0] + dice[1] + bonus.total
    const ok = total >= choice.dice.target
    return { dice, bonus, total, ok, target: choice.dice.target }
  }
  function resolve (choice, result) {
    if (!owns(choice)) return
    snapshot()
    s.value.bridge = { from: s.value.node, key: choice.id + (result.ok ? '_ok' : '_ko'), alt: choice.id }
    s.value.rolls.total++
    if (result.ok) s.value.rolls.ok++
    applyFx(choice.fx)
    applyFx(result.ok ? choice.dice.okFx : choice.dice.koFx)
    // trying hard always teaches something
    if (choice.dice.skill) addXp(choice.dice.skill, result.ok ? 3 : 2)
    enter(result.ok ? choice.dice.ok : choice.dice.ko)
  }

  // ── hub ──
  function hubGo (opt) {
    if (!opt || !node.value?.hub?.options.includes(toRaw(opt)) || hubVisited.value.includes(opt.loc)) return
    snapshot()
    s.value.flags['hub_' + opt.loc] = true
    enter(opt.to)
  }
  function hubExit () {
    const h = node.value?.hub
    if (!h || hubVisited.value.length < h.min) return
    snapshot()
    enter(h.exit)
  }

  // ── concert performance ──
  function performBonus (round) {
    const base = bonusFor(round.skill)
    const parts = base.parts.slice()
    let total = base.total
    const st = s.value
    if (st.lessons[round.style]?.task) { total += 1; parts.push({ key: 'lesson', id: round.style, value: 1 }) }
    if (st.bond >= 70) { total += 1; parts.push({ key: 'bond', value: 1 }) }
    if (round.style === 'bulerias' && st.storyUnlocks.includes('bluesbulerias')) { total += 1; parts.push({ key: 'unlock', id: 'bluesbulerias', value: 1 }) }
    if (st.flags.two_guitars && round.style === 'bulerias') { total += 1; parts.push({ key: 'flag', id: 'two_guitars', value: 1 }) }
    return { total, parts }
  }
  function performRoll (live) {
    const p = s.value.perform
    const n = node.value
    if (!p || !n?.perform || p.round >= n.perform.rounds.length) return null
    const round = n.perform.rounds[p.round]
    const bonus = performBonus(round)
    const liveBonus = live ? 2 : 0
    const dice = [1 + Math.floor(Math.random() * 6), 1 + Math.floor(Math.random() * 6)]
    const total = dice[0] + dice[1] + bonus.total + liveBonus
    const res = { dice, bonus: bonus.total + liveBonus, total, ok: total >= round.target, target: round.target, live: !!live }
    p.results.push(res)
    p.round++
    s.value.rolls.total++
    if (res.ok) s.value.rolls.ok++
    addXp(round.skill, res.ok ? 4 : 2, true)
    return res
  }
  function performFinish () {
    const n = node.value
    const p = s.value.perform
    if (!n?.perform || !p || p.round < n.perform.rounds.length) return
    const score = p.results.filter(r => r.ok).length
    const route = n.perform.routes.find(r => score >= r.min && (!r.bond || s.value.bond >= r.bond))
    snapshot()
    s.value.flags.concert_score = score
    enter(route.to)
  }

  // ── lessons ──
  function lessonStep (id, step, value) {
    const l = lessonById[id]
    if (!l) return
    const st = s.value.lessons[id] || (s.value.lessons[id] = { open: true })
    const beforeUnlocks = unlocks.value.slice()
    if (step === 'listen') { // the best microphone take; a bonus, not needed to finish the lesson
      st.listen = Math.max(st.listen || 0, Math.round(value) || 0)
      return
    }
    if (step === 'best') {
      st.best = Math.max(st.best || 0, value)
      if (value >= l.pass && !st.task) {
        st.task = true
        addXp(l.skill, LESSON_XP.task)
      }
      announceUnlocks(beforeUnlocks)
      return
    }
    if (st[step]) return
    st[step] = true
    addXp(l.skill, LESSON_XP[step] || 0)
    announceUnlocks(beforeUnlocks)
  }

  function newGame () {
    s.value = freshState()
    undo.value = []
    writeJournal(START_NODE)
  }

  // keep visited locations sane, persist on every change
  watch(s, v => save(KEY, v), { deep: true })
  // pages of the current game already count for the journal
  for (const id of s.value.path || []) writeJournal(id, true)

  const visibleLocations = computed(() => LOCATIONS.filter(l => s.value.locations.includes(l.id)))

  return {
    s, node, nodeId, levels, unlocks, endings, journal, events, canBack, hubVisited, lessonsDone, visibleLocations,
    bonusFor, diceBonus, performBonus, checkReq, choose, roll, resolve, hubGo, hubExit, back,
    performRoll, performFinish, lessonStep, openLesson, newGame, chanceOf,
    clearAll: () => { remove(KEY); newGame() }
  }
})
