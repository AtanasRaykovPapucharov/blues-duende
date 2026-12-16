<template>
  <q-page>
    <div v-if="lesson" class="page-wrap">
      <q-btn flat rounded no-caps icon="arrow_back" :label="$t('nav.lessons')" :to="{ name: 'lessons' }" class="q-mb-sm" />
      <div class="lesson-head bd-card">
        <div class="art"><InkIllustration :name="lesson.art" tilt /></div>
        <div class="info">
          <div class="kicker">{{ L.teacher }}</div>
          <h1 class="title">{{ L.title }}</h1>
          <div class="text-caption muted q-mb-sm"><b>{{ $t('lessons.origin') }}:</b> {{ L.origin }}</div>
          <MiniCompas :id="lesson.compas" />
          <div class="row q-gutter-xs q-mt-sm">
            <span class="tag" :style="{ background: SKILL_COLORS[lesson.skill] + '44' }"><q-icon :name="SKILL_ICONS[lesson.skill]" size="14px" />{{ $t('skills.' + lesson.skill) }}</span>
            <span v-for="st in ['read', 'task', 'quiz']" :key="st" class="tag" :class="state[st] ? 'ok' : 'lock'"><q-icon :name="state[st] ? 'check' : 'radio_button_unchecked'" size="13px" />{{ $t('lessons.status.' + st) }}</span>
          </div>
          <div v-if="unlocksHere.length" class="q-mt-sm text-caption">
            <b>{{ $t('lessons.unlocks') }}:</b>
            <span v-for="u in unlocksHere" :key="u.id" class="tag q-ml-xs" :class="game.unlocks.includes(u.id) ? 'ok' : ''"><q-icon :name="u.icon" size="13px" />{{ c.unlocks[u.id].name }}</span>
          </div>
        </div>
      </div>

      <div v-if="!state.open" class="bd-card q-pa-lg q-mt-md text-center">
        <q-icon name="lock" size="40px" color="grey-6" />
        <p class="q-mt-sm">{{ $t('lessons.locked') }}</p>
      </div>

      <template v-else>
        <q-tabs v-model="tab" no-caps dense class="lesson-tabs q-mt-md" active-color="primary" indicator-color="primary" align="justify">
          <q-tab name="theory" icon="menu_book" :label="$t('lessons.tabs.theory')" />
          <q-tab name="practice" icon="music_note" :label="$t('lessons.tabs.practice')" />
        </q-tabs>

        <q-tab-panels v-model="tab" animated class="panels">
          <q-tab-panel name="theory" class="bd-card">
            <p v-for="(p, i) in L.intro" :key="i" v-html="rich(p)" />
            <div class="facts">
              <div class="fact"><div class="fact-t"><q-icon name="av_timer" /> {{ $t('lessons.compas') }}</div><div>{{ L.compas }}</div></div>
              <div class="fact"><div class="fact-t"><q-icon name="piano" /> {{ $t('lessons.key') }}</div><div>{{ L.key }}</div></div>
              <div class="fact"><div class="fact-t"><q-icon name="back_hand" /> {{ $t('lessons.technique') }}</div><div>{{ L.technique }}</div></div>
            </div>
            <div class="serif text-h6 q-mt-md">{{ $t('lessons.chords') }}</div>
            <div class="chords"><ChordDiagram v-for="(ch, i) in lesson.chords" :key="ch" :name="ch" :color="PAST[i % PAST.length]" /></div>
            <div class="tip"><q-icon name="format_quote" size="22px" /> <span class="hand">{{ L.tip }}</span></div>
            <div class="text-center q-mt-md">
              <q-btn v-if="!state.read" unelevated rounded no-caps color="primary" icon="done" :label="$t('lessons.markRead')" @click="markRead" />
              <q-chip v-else color="positive" text-color="white" icon="check">{{ $t('lessons.readDone') }}</q-chip>
            </div>
          </q-tab-panel>

          <q-tab-panel name="practice" class="bd-card">
            <div class="serif text-h6">{{ $t('lessons.steps') }}</div>
            <ol class="steps">
              <li v-for="(s, i) in L.steps" :key="i"><span class="n">{{ i + 1 }}</span><span v-html="rich(s)" /></li>
            </ol>
            <ExerciseBlock :key="lesson.id" :lesson-id="lesson.id" />
            <!-- the compás: listen and practise, then the test that counts for the lesson -->
            <div class="serif text-h6 sec-title">{{ $t('trainer.title') }}</div>
            <p class="muted q-mb-xs">{{ $t('lessons.practiceIntro') }}</p>
            <p>{{ $t('lessons.testIntro', { n: lesson.pass }) }}</p>
            <div class="row q-gutter-sm q-mb-sm">
              <q-chip v-if="state.best" icon="emoji_events" color="amber-2" text-color="brown-9">{{ $t('lessons.best', { n: state.best }) }}</q-chip>
              <q-chip v-if="state.task" icon="check" color="positive" text-color="white">{{ $t('lessons.passed') }}</q-chip>
            </div>
            <CompasTrainer :style-id="lesson.compas" :pass="lesson.pass" :compases="3" use-test-tempo @result="onResult" />

            <div class="serif text-h6 sec-title">{{ $t('lessons.quiz') }}</div>
            <div v-for="(q, qi) in L.quiz" :key="qi" class="quiz-q">
              <div class="q-mb-xs" v-html="rich(q.q)" />
              <q-option-group v-model="answers[qi]" :options="q.options.map((o, oi) => ({ label: o, value: oi }))" color="primary" :disable="state.quiz" />
            </div>
            <div class="text-center q-mt-sm">
              <q-btn v-if="!state.quiz" unelevated rounded no-caps color="secondary" icon="fact_check" :label="$t('lessons.check')" :disable="answers.some(a => a === null)" @click="checkQuiz" />
              <div v-if="quizMsg" class="q-mt-sm" :class="quizOk ? 'text-positive' : 'text-negative'">{{ quizMsg }}</div>
            </div>
            <div v-if="state.read && state.task && state.quiz" class="all-done q-mt-md">
              <q-icon name="workspace_premium" size="34px" /> <span class="serif text-h6">{{ $t('lessons.allDone') }}</span>
            </div>
          </q-tab-panel>
        </q-tab-panels>
      </template>
    </div>
  </q-page>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useGameStore } from 'stores/game'
import { useContent, rich } from 'src/content'
import { lessonById, UNLOCKS, SKILL_ICONS, SKILL_COLORS } from 'src/content/structure'
import InkIllustration from 'components/ink/InkIllustration.vue'
import MiniCompas from 'components/MiniCompas.vue'
import ChordDiagram from 'components/ChordDiagram.vue'
import CompasTrainer from 'components/CompasTrainer.vue'
import ExerciseBlock from 'components/ExerciseBlock.vue'

const PAST = ['#f4b3c2', '#b4d2ee', '#bfe6d2', '#fae6a6', '#d9cdf3', '#fbd3b6']
const route = useRoute()
const { t } = useI18n()
const game = useGameStore()
const content = useContent()
const c = computed(() => content.value)
const lesson = computed(() => lessonById[route.params.id])
const L = computed(() => c.value.lessons[route.params.id])
const state = computed(() => game.s.lessons[route.params.id] || {})
const unlocksHere = computed(() => UNLOCKS.filter(u => u.lesson === route.params.id))
const tab = ref('theory')
const answers = ref([null, null])
const quizMsg = ref('')
const quizOk = ref(false)
watch(() => route.params.id, () => { tab.value = 'theory'; answers.value = [null, null]; quizMsg.value = '' })

function markRead () { game.lessonStep(route.params.id, 'read'); tab.value = 'practice' }
function onResult (res) { game.lessonStep(route.params.id, 'best', res.pct) }
function checkQuiz () {
  const ok = lesson.value.quiz.every((a, i) => answers.value[i] === a)
  quizOk.value = ok
  quizMsg.value = ok ? t('lessons.quizOk') : t('lessons.quizBad')
  if (ok) game.lessonStep(route.params.id, 'quiz')
}
</script>

<style lang="scss" scoped>
.lesson-head { display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; padding: 16px; }
@media (min-width: 760px) { .lesson-head { grid-template-columns: 340px 1fr; align-items: center; } }
.title { font-size: clamp(2rem, 5vw, 2.8rem); }
.lesson-tabs { background: var(--card); border-radius: 16px; border: 1px solid var(--line); }
.panels { background: transparent; margin-top: 10px; }
.panels :deep(.q-tab-panel) { padding: 18px 20px; }
.facts { display: grid; gap: 10px; margin-top: 8px; }
@media (min-width: 760px) { .facts { grid-template-columns: repeat(3, 1fr); } }
.fact { background: color-mix(in srgb, var(--butter) 55%, transparent); border-radius: 14px; padding: 10px 12px; font-size: .95rem; }
.fact-t { font-weight: 700; font-family: 'Cormorant Garamond', serif; font-size: 1.1rem; margin-bottom: 4px; }
.chords { display: flex; flex-wrap: wrap; gap: 8px; }
.tip { margin-top: 12px; padding: 10px 14px; background: var(--lavender); border-radius: 14px; font-size: 1.25rem; display: flex; gap: 8px; align-items: center; }
.steps { list-style: none; padding: 0; margin: 8px 0 14px; display: grid; gap: 8px; }
.steps li { display: flex; gap: 10px; align-items: flex-start; }
.steps .n { flex: 0 0 28px; height: 28px; border-radius: 50%; background: var(--rose); display: grid; place-items: center; font-weight: 700; }
/* the practice tab holds three parts (exercise, compás, questions): each starts with air and a thin line */
.sec-title { margin-top: 44px; padding-top: 22px; border-top: 1px dashed var(--line); }
@media (max-width: 599px) { .sec-title { margin-top: 34px; padding-top: 18px; } }
.quiz-q { background: var(--card); border-radius: 14px; padding: 10px 12px; margin-top: 10px; }
.all-done { display: flex; align-items: center; justify-content: center; gap: 8px; padding: 12px; border-radius: 16px; background: linear-gradient(90deg, var(--butter), var(--mint)); }
</style>
