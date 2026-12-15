<template>
  <q-page>
    <div class="page-wrap">
      <h1 class="section-title">{{ $t('progress.title') }}</h1>

      <div class="grid">
        <!-- skills -->
        <section class="bd-card q-pa-md span2">
          <div class="serif text-h6 q-mb-sm">{{ $t('progress.skills') }}</div>
          <div v-for="k in SKILLS" :key="k" class="skill">
            <div class="row items-center no-wrap">
              <q-icon :name="SKILL_ICONS[k]" size="22px" :style="{ color: SKILL_COLORS[k] }" class="q-mr-sm" />
              <div class="col"><b>{{ $t('skills.' + k) }}</b> <span class="text-caption muted">· {{ $t('skillDesc.' + k) }}</span></div>
              <div class="lvl">{{ $t('progress.level', { n: game.levels[k] }) }}</div>
            </div>
            <div class="skill-bar q-mt-xs"><i :style="{ width: pct(k) + '%', background: SKILL_COLORS[k] }" /></div>
            <div class="text-caption muted">{{ game.levels[k] >= MAX_LEVEL ? $t('progress.max') : $t('progress.xpNext', { n: XP_LEVELS[game.levels[k]] - (game.s.xp[k] || 0) }) }}</div>
          </div>
        </section>

        <!-- bond -->
        <section class="bd-card q-pa-md bond">
          <div class="serif text-h6">{{ $t('progress.bond') }}</div>
          <svg viewBox="0 0 100 92" class="heart">
            <defs><clipPath :id="hid"><path d="M50,88 C20,66 2,48 2,28 C2,12 14,2 28,2 C38,2 46,8 50,16 C54,8 62,2 72,2 C86,2 98,12 98,28 C98,48 80,66 50,88 Z" /></clipPath></defs>
            <path d="M50,88 C20,66 2,48 2,28 C2,12 14,2 28,2 C38,2 46,8 50,16 C54,8 62,2 72,2 C86,2 98,12 98,28 C98,48 80,66 50,88 Z" fill="#fdeef1" stroke="#2a2230" stroke-width="2" />
            <rect :clip-path="`url(#${hid})`" x="0" :y="92 - game.s.bond * 0.92" width="100" height="92" fill="#e0566f" opacity=".85" />
            <text x="50" y="52" text-anchor="middle" class="hv">{{ game.s.bond }}</text>
          </svg>
          <div class="hand text-center" style="font-size:1.5rem">{{ bondName }}</div>
        </section>

        <!-- unlocks -->
        <section class="bd-card q-pa-md span3">
          <div class="serif text-h6 q-mb-sm">{{ $t('progress.unlocks') }}</div>
          <div class="unlocks">
            <div v-for="u in UNLOCKS" :key="u.id" class="unlock" :class="{ on: game.unlocks.includes(u.id) }">
              <q-icon :name="game.unlocks.includes(u.id) ? u.icon : 'lock'" size="26px" />
              <div><b>{{ c.unlocks[u.id].name }}</b><div class="text-caption">{{ c.unlocks[u.id].desc }}</div></div>
            </div>
          </div>
        </section>

        <!-- lessons -->
        <section class="bd-card q-pa-md">
          <div class="serif text-h6 q-mb-sm">{{ $t('progress.lessons') }}</div>
          <div class="text-caption muted q-mb-xs">{{ $t('progress.lessonSteps', { n: game.lessonsDone, total: LESSONS.length * 3 }) }}</div>
          <router-link v-for="l in LESSONS" :key="l.id" :to="{ name: 'lesson', params: { id: l.id } }" class="lrow">
            <span>{{ c.lessons[l.id].title }}</span>
            <span class="dots">
              <i v-for="st in ['read', 'task', 'quiz']" :key="st" :class="{ on: game.s.lessons[l.id]?.[st], open: game.s.lessons[l.id]?.open }" />
            </span>
          </router-link>
        </section>

        <!-- inventory -->
        <section class="bd-card q-pa-md">
          <div class="serif text-h6 q-mb-sm">{{ $t('progress.inventory') }}</div>
          <div v-if="!game.s.items.length" class="muted">{{ $t('progress.empty') }}</div>
          <div v-for="it in game.s.items" :key="it" class="item">
            <q-icon :name="ITEMS[it]" size="22px" color="primary" />
            <div><b>{{ c.items[it].name }}</b><div class="text-caption">{{ c.items[it].desc }}</div></div>
          </div>
          <div class="money q-mt-sm"><q-icon name="euro" /> {{ $t('progress.money') }}: <b>{{ game.s.money }}</b></div>
        </section>

        <!-- stats & endings -->
        <section class="bd-card q-pa-md">
          <div class="serif text-h6 q-mb-sm">{{ $t('progress.stats') }}</div>
          <div>{{ $t('progress.pages') }}: <b>{{ game.s.path.length }}</b></div>
          <div>{{ $t('progress.rolls') }}: <b>{{ game.s.rolls.total }}</b> ({{ game.s.rolls.ok }} {{ $t('progress.success') }})</div>
          <div class="serif text-h6 q-mt-md q-mb-xs">{{ $t('progress.endings') }}</div>
          <div class="endings">
            <div v-for="e in ENDINGS" :key="e" class="ending" :class="{ on: game.endings.includes(e) }">
              <q-icon :name="game.endings.includes(e) ? 'auto_stories' : 'help_outline'" />
              <span>{{ game.endings.includes(e) ? c.endings[e].title : '???' }}</span>
            </div>
          </div>
        </section>

        <!-- path -->
        <section class="bd-card q-pa-md span3">
          <div class="serif text-h6 q-mb-sm">{{ $t('progress.path') }}</div>
          <div class="path">
            <span v-for="(id, i) in game.s.path" :key="i" class="step" :class="'pov-' + NODES[id]?.pov">{{ c.nodes[id]?.title || c.hub.title }}</span>
          </div>
          <div class="text-center q-mt-md">
            <q-btn outline rounded no-caps color="primary" icon="restart_alt" :label="$t('progress.newGame')" @click="confirmNew" />
          </div>
        </section>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { computed } from 'vue'
import { useQuasar } from 'quasar'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import { useGameStore } from 'stores/game'
import { useContent } from 'src/content'
import { SKILLS, SKILL_ICONS, SKILL_COLORS, XP_LEVELS, MAX_LEVEL, UNLOCKS, LESSONS, ITEMS, ENDINGS, NODES } from 'src/content/structure'

const $q = useQuasar()
const { t, tm } = useI18n()
const router = useRouter()
const game = useGameStore()
const content = useContent()
const c = computed(() => content.value)
const hid = 'hc' + Math.random().toString(36).slice(2, 6)
function pct (k) {
  const lv = game.levels[k]
  if (lv >= MAX_LEVEL) return 100
  const lo = lv ? XP_LEVELS[lv - 1] : 0
  const hi = XP_LEVELS[lv]
  return Math.round(((game.s.xp[k] || 0) - lo) / (hi - lo) * 100)
}
const bondName = computed(() => t('bondLevels.' + Math.min(4, Math.floor(game.s.bond / 20))))
function confirmNew () {
  $q.dialog({ message: t('cover.confirmNew'), cancel: true, ok: { color: 'primary', rounded: true, noCaps: true, label: t('cover.newGame') } })
    .onOk(() => { game.newGame(); router.push({ name: 'story' }) })
}
void tm
</script>

<style lang="scss" scoped>
.grid { display: grid; gap: 16px; grid-template-columns: 1fr; }
@media (min-width: 900px) { .grid { grid-template-columns: repeat(3, 1fr); } .span2 { grid-column: span 2; } .span3 { grid-column: span 3; } }
.skill { margin-bottom: 10px; }
.lvl { font-family: 'Caveat', cursive; font-weight: 700; font-size: 1.2rem; }
.bond { display: flex; flex-direction: column; align-items: center; }
.heart { width: 150px; margin: 8px 0; }
.hv { font: 700 22px 'Cormorant Garamond', serif; fill: #2a2230; }
.unlocks { display: grid; gap: 10px; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); }
.unlock { display: flex; gap: 10px; align-items: flex-start; padding: 10px; border-radius: 14px; background: var(--line); opacity: .62; }
.unlock.on { opacity: 1; background: var(--butter); }
.lrow { display: flex; justify-content: space-between; padding: 6px 0; color: var(--ink); text-decoration: none; border-bottom: 1px dashed rgba(42,34,48,.1); }
.dots i { display: inline-block; width: 12px; height: 12px; border-radius: 50%; margin-left: 4px; background: var(--line); border: 1.5px solid transparent; }
.dots i.open { border-color: var(--sky-deep); }
.dots i.on { background: var(--mint-deep); }
.item { display: flex; gap: 10px; margin-bottom: 8px; }
.endings { display: grid; gap: 6px; }
.ending { display: flex; gap: 8px; align-items: center; padding: 6px 10px; border-radius: 12px; background: var(--line); }
.ending.on { background: var(--rose); font-weight: 700; }
.path { display: flex; flex-wrap: wrap; gap: 6px; }
.step { padding: 3px 10px; border-radius: 999px; background: var(--pov-soft, #eee); font-size: .85rem; }
</style>
