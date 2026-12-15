<template>
  <div class="perform">
    <div class="kicker">{{ c.perform.title }}</div>
    <p class="muted q-mb-md">{{ c.perform.intro }}</p>

    <div class="rounds">
      <div v-for="(r, i) in rounds" :key="i" class="round bd-card" :class="{ active: i === p.round, done: i < p.round, ok: p.results[i]?.ok, ko: p.results[i] && !p.results[i].ok }">
        <div class="row items-center no-wrap q-gutter-sm">
          <q-icon :name="SKILL_ICONS[r.skill]" size="26px" :style="{ color: SKILL_COLORS[r.skill] }" />
          <div class="col">
            <div class="serif text-h6">{{ c.perform.rounds[r.style] }}</div>
            <div class="text-caption muted">{{ $t('skills.' + r.skill) }} · {{ $t('dice.target', { n: r.target }) }} · {{ $t('story.chance', { n: chance(r, i === p.round && liveOk) }) }}</div>
          </div>
          <div v-if="p.results[i]" class="score">
            <span class="d">{{ p.results[i].dice[0] }}</span><span class="d">{{ p.results[i].dice[1] }}</span>
            <b>= {{ p.results[i].total }}</b>
          </div>
        </div>
        <div v-if="p.results[i]" class="q-mt-xs hand" :class="p.results[i].ok ? 'text-positive' : 'text-negative'" style="font-size:1.2rem">{{ p.results[i].ok ? c.perform.ok : c.perform.ko }}</div>

        <div v-if="i === p.round" class="q-mt-sm">
          <div v-if="showLive" class="q-mb-sm">
            <CompasTrainer :style-id="r.style" :test="true" :compases="1" :pass="70" use-test-tempo @result="onLive" />
          </div>
          <div class="row q-gutter-sm justify-center">
            <q-btn v-if="!showLive && !liveOk" outline rounded no-caps color="secondary" icon="front_hand" :label="c.perform.live" @click="showLive = true" />
            <q-chip v-if="liveOk" color="positive" text-color="white" icon="check">+2</q-chip>
            <q-btn unelevated rounded no-caps color="primary" icon="casino" :label="$t('story.roll')" @click="rollRound" />
          </div>
        </div>
      </div>
    </div>

    <div v-if="p.round >= rounds.length" class="text-center q-mt-lg">
      <div class="serif text-h5 q-mb-sm">{{ wins }} / {{ rounds.length }}</div>
      <q-btn unelevated rounded no-caps size="lg" color="accent" text-color="dark" icon-right="auto_stories" :label="c.perform.finish" @click="game.performFinish()" />
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useGameStore, chanceOf } from 'stores/game'
import { useContent } from 'src/content'
import { SKILL_ICONS, SKILL_COLORS } from 'src/content/structure'
import CompasTrainer from 'components/CompasTrainer.vue'
import { audio, clap } from 'src/composables/palmas'
import { useMetaStore } from 'stores/meta'

const game = useGameStore()
const content = useContent()
const meta = useMetaStore()
const c = computed(() => content.value)
const rounds = computed(() => game.node.perform.rounds)
const p = computed(() => game.s.perform || { round: 0, results: [] })
const wins = computed(() => p.value.results.filter(r => r.ok).length)
const showLive = ref(false)
const liveOk = ref(false)

function chance (r, live) { return chanceOf(r.target, game.performBonus(r).total + (live ? 2 : 0)) }
function onLive (res) { if (res.pass) liveOk.value = true; showLive.value = false }
function rollRound () {
  const res = game.performRoll(liveOk.value)
  liveOk.value = false; showLive.value = false
  if (res?.ok && meta.sound) { const a = audio(); if (a) [0, 0.12, 0.3].forEach((d, i) => clap(a.currentTime + d, i === 2, 0.7)) }
}
</script>

<style lang="scss" scoped>
.rounds { display: grid; gap: 12px; }
.round { padding: 14px 16px; border: 2px solid transparent; transition: border-color .2s; }
.round.active { border-color: var(--butter-deep); }
.round.ok { background: rgba(191, 230, 210, .55); }
.round.ko { background: rgba(244, 179, 194, .45); }
.score { display: flex; align-items: center; gap: 6px; }
.score .d { width: 26px; height: 26px; border-radius: 7px; border: 2px solid #2a2230; display: grid; place-items: center; font-weight: 700; background: #fffdf6; color: #2a2230; }
</style>
