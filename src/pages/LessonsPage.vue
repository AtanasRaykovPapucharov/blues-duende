<template>
  <q-page>
    <div class="page-wrap">
      <h1 class="section-title">{{ $t('lessons.title') }}</h1>
      <p class="muted">{{ $t('lessons.intro') }}</p>
      <router-link v-if="meta.locale !== 'es'" :to="{ name: 'glossary' }" class="gloss-link bd-card">
        <InkIcon name="glossary" :size="26" />
        <span><b class="serif">{{ $t('glossary.title') }}</b><span class="muted"> · {{ $t('glossary.tile') }}</span></span>
        <span class="go">→</span>
      </router-link>
      <div class="grid">
        <component :is="open(l) ? 'router-link' : 'div'" v-for="l in LESSONS" :key="l.id" :to="open(l) ? { name: 'lesson', params: { id: l.id } } : undefined" class="lesson-card bd-card" :class="{ locked: !open(l) }">
          <div class="art"><InkIllustration :name="l.art" still /></div>
          <div class="body">
            <div class="row items-center no-wrap">
              <div class="col serif text-h6">{{ c.lessons[l.id].title }}</div>
              <q-icon v-if="!open(l)" name="lock" color="grey-6" />
              <q-icon v-else-if="doneAll(l)" name="workspace_premium" color="amber-8" size="26px" />
            </div>
            <div class="text-caption muted">{{ c.lessons[l.id].teacher }}</div>
            <MiniCompas :id="l.compas" class="q-my-xs" />
            <div class="row items-center q-gutter-xs">
              <span class="tag" :style="{ background: SKILL_COLORS[l.skill] + '44' }"><q-icon :name="SKILL_ICONS[l.skill]" size="14px" />{{ $t('skills.' + l.skill) }}</span>
              <template v-if="open(l)">
                <span v-for="st in ['read', 'task', 'quiz']" :key="st" class="tag" :class="state(l)[st] ? 'ok' : 'lock'">
                  <q-icon :name="state(l)[st] ? 'check' : 'radio_button_unchecked'" size="13px" />{{ $t('lessons.status.' + st) }}
                </span>
              </template>
              <span v-else class="text-caption muted">{{ $t('lessons.locked') }}</span>
            </div>
          </div>
        </component>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { computed } from 'vue'
import { useGameStore } from 'stores/game'
import { useMetaStore } from 'stores/meta'
import InkIcon from 'components/InkIcon.vue'
import { useContent } from 'src/content'
import { LESSONS, SKILL_ICONS, SKILL_COLORS } from 'src/content/structure'
import InkIllustration from 'components/ink/InkIllustration.vue'
import MiniCompas from 'components/MiniCompas.vue'

const game = useGameStore()
const meta = useMetaStore()
const content = useContent()
const c = computed(() => content.value)
const state = (l) => game.s.lessons[l.id] || {}
const open = (l) => !!state(l).open
const doneAll = (l) => state(l).read && state(l).task && state(l).quiz
</script>

<style lang="scss" scoped>
.gloss-link { display: flex; align-items: center; gap: 12px; padding: 12px 16px; margin: 4px 0 18px; text-decoration: none; color: var(--ink); transition: transform .2s;
  b { font-size: 1.15rem; color: var(--rose-deep); }
  .go { margin-left: auto; color: var(--rose-deep); font-size: 1.2rem; }
  &:hover { transform: translateY(-2px); }
}
.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 16px; margin-top: 14px; }
.lesson-card { display: flex; flex-direction: column; text-decoration: none; color: var(--ink); overflow: hidden; transition: transform .15s ease; }
.lesson-card:not(.locked):hover { transform: translateY(-3px); }
.lesson-card.locked { filter: grayscale(.7); opacity: .7; }
.art { padding: 10px 10px 0; }
.art :deep(.ink-frame) { padding: 4px; box-shadow: none; }
.art :deep(.ink-frame::before) { display: none; }
.body { padding: 10px 14px 14px; }
</style>
