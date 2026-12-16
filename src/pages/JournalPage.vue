<template>
  <q-page>
    <div class="page-wrap">
      <h1 class="section-title">{{ $t('journal.title') }}</h1>
      <p class="muted">{{ $t('journal.intro') }}</p>

      <div class="books" role="tablist">
        <button v-for="b in BOOKS" :key="b.who" type="button" role="tab" :aria-selected="who === b.who" class="book" :class="['book-' + b.who, { on: who === b.who }]" @click="select(b.who)">
          <span class="spine" />
          <span class="b-title serif">{{ $t(b.title) }}</span>
          <span class="b-sub hand">{{ $t(b.sub) }}</span>
          <span class="b-count">{{ $t('journal.count', { n: written(b.who).length, total: entries(b.who).length }) }}</span>
        </button>
      </div>

      <div class="notebook" :class="'nb-' + who">
        <nav class="toc" :aria-label="$t(who === 'j' ? 'journal.johnny' : 'journal.esme')">
          <button v-for="(e, i) in entries(who)" :key="e.id" type="button" class="toc-item" :class="{ on: current === e.id, locked: !open(e.id) }" :disabled="!open(e.id)" @click="current = e.id">
            <span class="num">{{ i + 1 }}</span>
            <span class="t">{{ open(e.id) ? c.journal[e.id].title : '· · ·' }}</span>
          </button>
        </nav>

        <transition name="page-turn" mode="out-in">
          <article v-if="entry" :key="entry.id" class="paper">
            <div class="paper-head">
              <div class="place">{{ entry.place }}</div>
              <h2 class="hand e-title">{{ entry.title }}</h2>
            </div>
            <p v-for="(p, i) in entry.text" :key="i" class="hand line" v-html="rich(p)" />
            <div class="sign hand">{{ who === 'j' ? '– J.' : '– Esme' }}</div>
            <svg v-if="who === 'e'" class="pressed" viewBox="0 0 80 120" aria-hidden="true">
              <path d="M40,118 C38,90 42,64 40,40" stroke="#5a8f6c" stroke-width="2.4" fill="none" />
              <path d="M40,74 C30,70 22,62 20,54 C30,56 36,62 40,70 Z M41,88 C52,84 58,76 60,68 C50,70 44,76 41,84 Z" fill="#7fb592" opacity=".85" />
              <path d="M26,30 C24,18 30,8 40,6 C50,8 56,18 54,30 L50,26 L48,34 L44,28 L40,36 L36,28 L32,34 L30,26 Z" fill="#d8647a" opacity=".85" />
              <path d="M34,40 C34,34 46,34 46,40 Z" fill="#5a8f6c" />
            </svg>
            <svg v-else class="stamp" viewBox="0 0 90 90" aria-hidden="true">
              <circle cx="45" cy="45" r="40" fill="none" stroke="#3f6f99" stroke-width="2" stroke-dasharray="3 3" />
              <circle cx="45" cy="45" r="32" fill="none" stroke="#3f6f99" stroke-width="1.2" />
              <text x="45" y="40" text-anchor="middle" font-size="9" fill="#3f6f99" font-family="Alegreya">{{ entry.stampTop }}</text>
              <text x="45" y="56" text-anchor="middle" font-size="11" fill="#3f6f99" font-family="Cormorant Garamond" font-weight="700">J · C</text>
            </svg>
            <div class="pager">
              <button type="button" class="pg" :disabled="!prevId" @click="current = prevId">← {{ $t('journal.prev') }}</button>
              <button type="button" class="pg" :disabled="!nextId" @click="current = nextId">{{ $t('journal.next') }} →</button>
            </div>
          </article>
          <article v-else key="empty" class="paper empty">
            <p class="hand line muted-ink">{{ $t('journal.locked') }}</p>
          </article>
        </transition>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { ref, computed, watch, nextTick } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useGameStore } from 'stores/game'
import { useContent, rich } from 'src/content'
import { JOURNAL } from 'src/content/structure'

const BOOKS = [
  { who: 'j', title: 'journal.johnny', sub: 'journal.johnnySub' },
  { who: 'e', title: 'journal.esme', sub: 'journal.esmeSub' }
]
const game = useGameStore()
const content = useContent()
const c = computed(() => content.value)
const entries = (w) => JOURNAL.filter(e => e.who === w)
const open = (id) => game.journal.includes(id)
const written = (w) => entries(w).filter(e => open(e.id))
const who = ref(written('e').length > written('j').length ? 'e' : 'j')
const lastOf = (w) => written(w).slice(-1)[0]?.id || null
const current = ref(lastOf(who.value))
function select (w) { who.value = w; current.value = lastOf(w) }
watch(() => game.journal.length, () => { if (!current.value) current.value = lastOf(who.value) })

// "Read it" from the note about a new page opens that page
const route = useRoute()
const router = useRouter()
watch(() => route.query.page, async (id) => {
  if (!id || !open(id)) return
  who.value = JOURNAL.find(e => e.id === id)?.who || who.value
  current.value = id
  router.replace({ query: {} })
  await nextTick()
  document.querySelector('.notebook')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}, { immediate: true })

const entry = computed(() => {
  const id = current.value
  if (!id || !open(id)) return null
  const e = c.value.journal[id]
  return { id, ...e, stampTop: (e.place || '').split(',')[0].slice(0, 16).toUpperCase() }
})
const list = computed(() => written(who.value).map(e => e.id))
const prevId = computed(() => list.value[list.value.indexOf(current.value) - 1] || null)
const nextId = computed(() => { const i = list.value.indexOf(current.value); return i >= 0 ? list.value[i + 1] || null : null })
</script>

<style lang="scss" scoped>
.books { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin: 18px 0; }
.book {
  position: relative; text-align: left; border: 0; cursor: pointer; padding: 18px 16px 16px 30px; border-radius: 6px 16px 16px 6px; color: #fffaf2;
  box-shadow: var(--shadow); transition: transform .25s ease, box-shadow .25s ease; display: flex; flex-direction: column; gap: 2px; min-height: 120px; overflow: hidden;
  &::after { content: ''; position: absolute; inset: 0; background-image: repeating-linear-gradient(45deg, rgba(255,255,255,.05) 0 2px, transparent 2px 5px); pointer-events: none; }
  .spine { position: absolute; left: 0; top: 0; bottom: 0; width: 14px; background: rgba(0,0,0,.18); }
  .b-title { font-size: 1.35rem; line-height: 1.1; }
  .b-sub { font-size: 1.15rem; opacity: .9; }
  .b-count { margin-top: auto; font-size: .82rem; opacity: .85; }
  &:hover { transform: translateY(-3px) rotate(-.4deg); }
  &.on { transform: translateY(-4px); box-shadow: 0 0 0 3px var(--paper), 0 0 0 5px var(--ink-soft), var(--shadow); }
}
.book .b-title { overflow-wrap: anywhere; hyphens: auto; }
@media (max-width: 599px) {
  .books { gap: 10px; }
  .book { padding: 14px 10px 12px 24px; min-height: 112px;
    .spine { width: 11px; }
    .b-title { font-size: clamp(.98rem, 4.6vw, 1.2rem); }
    .b-sub { font-size: .95rem; }
    .b-count { font-size: .74rem; }
  }
}
.book-j { background: linear-gradient(135deg, #3f6f99, #2f4f73); }
.book-e { background: linear-gradient(135deg, #c94f6a, #8e3a55); }

.notebook { display: grid; grid-template-columns: 1fr; gap: 14px; }
@media (min-width: 860px) { .notebook { grid-template-columns: 250px 1fr; align-items: start; } }
.toc { display: flex; gap: 6px; overflow-x: auto; padding-bottom: 4px; }
@media (min-width: 860px) { .toc { flex-direction: column; overflow: visible; position: sticky; top: 80px; } }
.toc-item {
  display: flex; align-items: baseline; gap: 8px; text-align: left; border: 1px solid var(--line); background: var(--card); color: var(--ink); padding: 8px 12px; border-radius: 12px; cursor: pointer; font: inherit; font-size: .92rem; flex: 0 0 auto; max-width: 240px;
  .num { font-family: 'Cormorant Garamond', serif; font-weight: 700; color: var(--ink-soft); }
  .t { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  &.on { border-color: currentColor; }
  &.locked { opacity: .45; cursor: default; }
}
.nb-j .toc-item.on { color: var(--sky-deep); }
.nb-e .toc-item.on { color: var(--rose-deep); }

// the paper always stays paper, by day and by night
.paper {
  position: relative; border-radius: 4px; padding: 30px 26px 26px 56px; min-height: 420px; color: #2b3f66;
  background-color: #fffdf6;
  background-image: linear-gradient(90deg, transparent 40px, rgba(201, 79, 106, .45) 40px, rgba(201, 79, 106, .45) 42px, transparent 42px), repeating-linear-gradient(180deg, transparent 0 33px, rgba(63, 111, 153, .22) 33px 34px);
  background-position: 0 0, 0 12px;
  box-shadow: 0 24px 44px -24px rgba(42, 34, 48, .6), 0 2px 6px rgba(42, 34, 48, .12);
}
.nb-e .paper { color: #6b2a3f; background-color: #fff8f6; background-image: linear-gradient(90deg, transparent 40px, rgba(201, 79, 106, .35) 40px, rgba(201, 79, 106, .35) 42px, transparent 42px), repeating-linear-gradient(180deg, transparent 0 33px, rgba(201, 79, 106, .16) 33px 34px); }
.paper-head { margin-bottom: 8px; }
.place { font-family: 'Cormorant Garamond', serif; font-style: italic; font-weight: 600; font-size: 1.05rem; opacity: .8; }
.e-title { font-size: 2.1rem; line-height: 1.05; margin: 2px 0 6px; font-weight: 700; }
.line { font-size: 1.42rem; line-height: 34px; margin: 0 0 10px; font-weight: 500; }
.line :deep(em) { color: inherit; text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 3px; }
.sign { text-align: right; font-size: 1.6rem; margin-top: 10px; }
.pressed { position: absolute; right: 18px; top: 18px; width: 54px; transform: rotate(14deg); opacity: .9; }
.stamp { position: absolute; right: 18px; top: 14px; width: 74px; transform: rotate(-12deg); opacity: .7; }
.pager { display: flex; justify-content: space-between; margin-top: 16px; }
.pg { border: 0; background: transparent; color: inherit; font-family: 'Cormorant Garamond', serif; font-weight: 700; font-size: 1.05rem; cursor: pointer; opacity: .85; }
.pg:disabled { opacity: .25; cursor: default; }
.muted-ink { opacity: .5; }
@media (max-width: 599px) { .paper { padding: 26px 16px 22px 50px; } .line { font-size: 1.3rem; } .e-title { font-size: 1.8rem; padding-right: 56px; } }

.page-turn-enter-active, .page-turn-leave-active { transition: opacity .3s ease, transform .3s ease; transform-origin: left center; }
.page-turn-enter-from { opacity: 0; transform: perspective(900px) rotateY(-8deg); }
.page-turn-leave-to { opacity: 0; transform: perspective(900px) rotateY(6deg); }
</style>
