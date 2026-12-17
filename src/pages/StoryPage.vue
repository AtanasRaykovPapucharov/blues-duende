<template>
  <q-page class="story-page" :class="'pov-' + node.pov">
    <div class="page-wrap">
      <Transition name="leaf" mode="out-in">
      <div :key="game.nodeId + ':' + (game.s.path.length)" class="scene">
      <!-- chapter heading and the illustrated plate -->
      <header class="chapter-head">
        <div class="smallcaps chap">{{ $t('story.chapter', { n: ROMAN[node.ch] }) }}</div>
        <div class="serif chap-name">{{ c.chapters[node.ch] }}</div>
      </header>
      <div class="plate-wrap">
        <div class="plate-halo" aria-hidden="true" />
        <InkIllustration :key="node.art" :name="node.art || 'guitar'" :alt="text.title" tilt class="plate" />
      </div>

      <article class="page-card bd-card">
        <!-- what happened right after the reader's choice, told by whoever made it -->
        <section v-if="bridge" class="bridge" :class="'from-' + bridge.pov">
          <div v-if="bridge.pov !== node.pov" class="kicker bridge-who"><span class="pov-dot" />{{ c.pov[bridge.pov] }}</div>
          <p v-html="rich(bridge.text)" />
          <div class="bridge-rule" aria-hidden="true"><span /><i>❦</i><span /></div>
        </section>
        <div class="row items-start no-wrap q-mb-sm">
          <div class="col">
            <div class="kicker pov-line"><span class="pov-dot" />{{ $t('story.pov') }} {{ c.pov[node.pov] }}</div>
            <h1 class="title">{{ text.title }}</h1>
          </div>
          <button v-if="game.canBack" type="button" class="back-btn" :aria-label="$t('story.back')" @click="game.back()">
            <InkIcon name="back" :size="20" />
            <q-tooltip>{{ $t('story.back') }}</q-tooltip>
          </button>
        </div>

        <Flourish />
        <div class="story-text">
          <p v-for="(b, i) in blocks" :key="game.nodeId + i" :class="{ 'note-p': b.note }" v-html="rich(b.text)" />
        </div>

        <!-- lesson unlocked here -->
        <div v-if="node.fx?.lesson" class="lesson-callout">
          <q-icon name="school" size="28px" />
          <div class="col">
            <div class="text-caption">{{ $t('story.lessonOpened') }}</div>
            <div class="serif text-h6">{{ c.lessons[node.fx.lesson].title }}</div>
          </div>
          <q-btn rounded unelevated no-caps color="secondary" :label="$t('story.goLesson')" :to="{ name: 'lesson', params: { id: node.fx.lesson } }" />
        </div>

        <!-- ending -->
        <div v-if="node.ending" class="ending">
          <div class="kicker">{{ $t('story.ending') }}</div>
          <div class="serif text-h4">{{ c.endings[node.ending].title }}</div>
          <p class="muted">{{ c.endings[node.ending].short }}</p>
          <div class="row justify-center q-gutter-sm">
            <q-btn unelevated rounded no-caps color="primary" icon="replay" :label="$t('story.playAgain')" @click="restart" />
            <q-btn outline rounded no-caps color="secondary" icon="insights" :label="$t('story.toProgress')" :to="{ name: 'progress' }" />
          </div>
        </div>

        <!-- hub: three weeks on the map -->
        <div v-else-if="node.hub" class="hub">
          <MapSvg class="q-mb-md" :visited="game.s.locations" :current="node.loc" :hub="hubOpts" @pick="pickHub" />
          <div class="choices">
            <button v-for="(o, i) in node.hub.options" :key="o.loc" type="button" class="choice-btn" :disabled="game.hubVisited.includes(o.loc)" @click="game.hubGo(o)">
              <span class="letter">{{ i + 1 }}</span>
              <span class="lbl">{{ c.hub.options[o.loc] }}
                <span class="meta"><span class="tag" :class="game.hubVisited.includes(o.loc) ? 'ok' : ''"><q-icon name="place" size="14px" />{{ c.locations[o.loc].name }}</span></span>
              </span>
              <q-icon v-if="game.hubVisited.includes(o.loc)" name="check_circle" color="positive" size="24px" />
            </button>
          </div>
          <div class="text-center q-mt-md">
            <div class="text-caption muted q-mb-xs">{{ $t('story.hubVisited', { n: game.hubVisited.length, total: node.hub.options.length }) }}</div>
            <q-btn unelevated rounded no-caps size="lg" color="primary" icon-right="arrow_forward" :disable="game.hubVisited.length < node.hub.min"
              :label="game.hubVisited.length < node.hub.min ? c.hub.need.replace('{n}', node.hub.min - game.hubVisited.length) : c.hub.exit" @click="game.hubExit()" />
          </div>
        </div>

        <!-- the concert -->
        <PerformBlock v-else-if="node.perform" />

        <!-- choices -->
        <div v-else class="choices">
          <button v-for="(ch, i) in node.choices" :key="ch.id" type="button" class="choice-btn" :disabled="!req(ch).ok" @click="pick(ch)">
            <span class="letter">{{ String.fromCharCode(65 + i) }}</span>
            <span class="lbl">
              <span v-html="rich(text.choices?.[ch.id] || '…')" />
              <span v-if="ch.dice || ch.req" class="meta">
                <span v-if="ch.dice" class="tag dice">
                  <q-icon :name="ch.dice.who === 'e' ? 'favorite' : 'casino'" size="14px" />
                  {{ ch.dice.who === 'e' ? c.pov.e : $t('skills.' + ch.dice.skill) }} · {{ $t('story.chance', { n: chanceFor(ch) }) }}
                </span>
                <span v-if="ch.req" class="tag" :class="req(ch).ok ? 'ok' : 'lock'">
                  <q-icon :name="req(ch).ok ? 'lock_open' : 'lock'" size="14px" />{{ reqText(ch.req) }}
                </span>
              </span>
            </span>
            <q-icon name="chevron_right" size="22px" class="text-grey-6" />
          </button>
        </div>
      </article>
      </div>
      </Transition>
    </div>

    <DiceDialog v-if="dice" v-model="diceOpen" :label="diceLabel" :target="dice.dice.target" :bonus="diceBonus" :chance="chanceFor(dice)" :who="dice.dice.who === 'e' ? 'e' : 'j'"
      :roller="() => game.roll(dice)" @done="onDiceDone" />
  </q-page>
</template>

<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'
import { useI18n } from 'vue-i18n'
import { useGameStore, chanceOf } from 'stores/game'
import { useContent, useNotes, rich } from 'src/content'
import InkIcon from 'components/InkIcon.vue'
import Flourish from 'components/Flourish.vue'
import InkIllustration from 'components/ink/InkIllustration.vue'
import DiceDialog from 'components/DiceDialog.vue'
import MapSvg from 'components/MapSvg.vue'
import PerformBlock from 'components/PerformBlock.vue'
import { NODES } from 'src/content/structure'

const ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII']
const { t } = useI18n()
const game = useGameStore()
const content = useContent()
const notesC = useNotes()
const c = computed(() => content.value)
const node = computed(() => game.node)
const text = computed(() => node.value.hub ? { title: c.value.hub.title, text: c.value.hub.text } : (c.value.nodes[game.nodeId] || { title: '', text: [] }))
// the hub tells of the fridge and the fan only the first time; once a place has been visited, just the call to choose
const paragraphs = computed(() => node.value.hub ? (game.hubVisited.length && c.value.hub.textAgain ? c.value.hub.textAgain : c.value.hub.text) : text.value.text || [])
const notes = computed(() => {
  const n = notesC.value[game.nodeId]
  if (!n) return []
  const out = []
  if (n.ifFlag) for (const [f, p] of Object.entries(n.ifFlag)) if (game.s.flags[f]) out.push(p)
  if (n.echo) for (const f of game.s.lastFlags || []) if (n.echo[f]) out.push(n.echo[f])
  return out
})
// the page: its paragraphs, with each flag note in its place (after paragraph "at"), or at the end
const blocks = computed(() => {
  const out = paragraphs.value.map(p => ({ text: p }))
  const tail = []
  const placed = notes.value.map(n => (typeof n === 'string' ? { text: n } : n)).sort((a, b) => (b.at ?? -1) - (a.at ?? -1))
  for (const n of placed) {
    if (n.at != null && n.at < out.length) out.splice(n.at + 1, 0, { text: n.text, note: true })
    else tail.unshift({ text: n.text, note: true })
  }
  return [...out, ...tail]
})
const bridge = computed(() => {
  const b = game.s.bridge
  if (!b) return null
  const set = c.value.bridges?.[b.from]
  const txt = set?.[b.key] || (b.alt ? set?.[b.alt] : null)
  if (!txt) return null
  return { text: txt, pov: NODES[b.from]?.pov || node.value.pov }
})
const hubOpts = computed(() => node.value.hub ? node.value.hub.options.map(o => ({ loc: o.loc, done: game.hubVisited.includes(o.loc) })) : [])

const req = (ch) => game.checkReq(ch.req)
function reqText (r) {
  const parts = []
  if (r.skill) for (const [k, v] of Object.entries(r.skill)) parts.push(t('req.skill', { skill: t('skills.' + k), n: v }))
  if (r.bond) parts.push(t('req.bond', { n: r.bond }))
  if (r.item) parts.push(t('req.item', { item: c.value.items[r.item]?.name }))
  if (r.money) parts.push(t('req.money', { n: r.money }))
  if (r.lesson) parts.push(t('req.lesson', { lesson: c.value.lessons[r.lesson]?.title }))
  if (r.flag) parts.push(t('req.flag'))
  return parts.join(' · ')
}

const dice = ref(null)
const diceOpen = ref(false)
const diceBonus = computed(() => dice.value ? game.diceBonus(dice.value.dice) : { total: 0, parts: [] })
const diceLabel = computed(() => dice.value ? (text.value.choices?.[dice.value.id] || '').replace(/\*/g, '') : '')
function chanceFor (ch) { return chanceOf(ch.dice.target, game.diceBonus(ch.dice).total) }

function pick (ch) {
  if (!req(ch).ok) return
  if (ch.dice) { dice.value = ch; diceOpen.value = true; return }
  game.choose(ch)
}
function onDiceDone (res) {
  diceOpen.value = false
  const ch = dice.value
  setTimeout(() => { game.resolve(ch, res); dice.value = null }, 150)
}
function pickHub (loc) {
  const o = node.value.hub?.options.find(x => x.loc === loc)
  if (o && !game.hubVisited.includes(loc)) game.hubGo(o)
}
function restart () { game.newGame() }

watch(() => game.nodeId, () => { window.scrollTo({ top: 0, behavior: 'smooth' }) })

// keyboard: A/B/C or 1/2/3 to choose
function onKey (e) {
  if (diceOpen.value || e.target?.tagName === 'INPUT') return
  const k = e.key.toLowerCase()
  const i = '123456'.indexOf(k) >= 0 ? '123456'.indexOf(k) : 'abcdef'.indexOf(k)
  if (i < 0) return
  if (node.value.hub) { const o = node.value.hub.options[i]; if (o && !game.hubVisited.includes(o.loc)) game.hubGo(o); return }
  const ch = node.value.choices?.[i]
  if (ch) pick(ch)
}
onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
</script>

<style lang="scss" scoped>
.chapter-head { text-align: center; margin: 4px 0 14px; }
.chap { color: var(--pov); font-size: .95rem; }
.chap-name { font-size: clamp(1.4rem, 3.6vw, 1.9rem); color: var(--ink-soft); font-style: italic; font-weight: 600; }
.plate-wrap { position: relative; max-width: 780px; margin: 0 auto; padding: 0 6px; }
.plate-halo { position: absolute; inset: -8% 0 -14%; background: radial-gradient(closest-side, var(--pov-soft), transparent 72%); opacity: .8; filter: blur(10px); pointer-events: none; }
.plate { position: relative; }
.page-card { position: relative; z-index: 2; margin-top: -8px; padding: 24px 20px 28px; }
@media (min-width: 600px) { .page-card { margin: -34px 30px 0; padding: 34px 44px 36px; } }
.pov-line { display: flex; align-items: center; gap: 8px; color: var(--pov); }
.pov-dot { width: 10px; height: 10px; border-radius: 50%; background: var(--pov); }
.title { font-size: clamp(2rem, 5vw, 2.9rem); color: var(--ink); }
.back-btn { border: 1px solid var(--line); background: transparent; color: var(--ink-soft); width: 40px; height: 40px; border-radius: 50%; display: grid; place-items: center; cursor: pointer; }
.back-btn:hover { color: var(--ink); border-color: var(--ink-soft); }
.story-text { font-size: 1.08em; }
/* the lead-in after a choice: a softer, slightly smaller voice that hands over to the new scene */
.bridge { margin: 0 0 18px; animation: bridge-in .9s ease-out both; }
.bridge p { font-size: 1.02em; font-style: italic; color: var(--ink-soft); line-height: 1.7; margin: 0; padding-left: 16px; border-left: 2px solid var(--bridge-c, var(--pov)); }
.bridge.from-j { --bridge-c: var(--sky-deep); }
.bridge.from-e { --bridge-c: var(--rose-deep); }
.bridge-who { display: flex; align-items: center; gap: 8px; color: var(--bridge-c); margin-bottom: 6px; .pov-dot { background: var(--bridge-c); } }
.bridge-rule { display: flex; align-items: center; gap: 10px; margin: 18px auto 0; max-width: 260px; color: var(--bridge-c); opacity: .55;
  span { flex: 1; height: 1px; background: linear-gradient(90deg, transparent, currentColor, transparent); } i { font-style: normal; font-size: 1rem; } }
@keyframes bridge-in { from { opacity: 0; transform: translateY(6px); filter: blur(2px); } to { opacity: 1; transform: none; filter: none; } }
/* scenes dissolve into each other like ink drying on a page */
.leaf-enter-active { transition: opacity .55s ease, transform .55s cubic-bezier(.2,.7,.2,1), filter .55s ease; }
.leaf-leave-active { pointer-events: none; transition: opacity .25s ease, transform .25s ease, filter .25s ease; }
.leaf-enter-from { opacity: 0; transform: translateY(14px); filter: blur(3px); }
.leaf-leave-to { opacity: 0; transform: translateY(-6px); filter: blur(2px); }
@media (prefers-reduced-motion: reduce) {
  .leaf-enter-active, .leaf-leave-active { pointer-events: none; transition: opacity .2s; }
  .leaf-enter-from, .leaf-leave-to { transform: none; filter: none; }
  .bridge { animation: none; }
}
.choices { display: grid; gap: 12px; margin-top: 22px; }
.lesson-callout { display: flex; align-items: center; gap: 12px; padding: 12px 16px; border-radius: 18px; border: 1px dashed var(--pov); margin: 10px 0 4px; flex-wrap: wrap; }
.ending { text-align: center; padding: 22px; margin-top: 14px; border-radius: 22px; background: linear-gradient(135deg, var(--butter), var(--rose)); }
.hub { margin-top: 10px; }
</style>
