<template>
  <q-dialog :model-value="modelValue" persistent transition-show="scale" transition-hide="fade" @update:model-value="v => $emit('update:modelValue', v)">
    <q-card class="dice-card" :class="who === 'e' ? 'pov-e' : 'pov-j'">
      <div class="dice-head">
        <div class="kicker">{{ who === 'e' ? $t('story.esmeRolls') : $t('dice.title') }}</div>
        <div class="serif text-h6 q-mt-xs">{{ label }}</div>
      </div>
      <div class="dice-stage">
        <div v-for="(d, i) in faces" :key="i" class="die" :class="{ rolling }" :style="dieStyle(i, d)">
          <div v-for="f in 6" :key="f" class="face" :class="'f' + f">
            <span v-for="p in PIPS[f]" :key="p" class="pip" :class="'p' + p" />
          </div>
        </div>
      </div>
      <div class="math">
        <div class="chip">{{ $t('dice.target', { n: target }) }}</div>
        <div class="chip">{{ $t('dice.bonus') }} +{{ bonus.total }}</div>
        <div class="chip lav">{{ $t('dice.chance') }} {{ chance }}%</div>
      </div>
      <div v-if="bonus.parts?.length" class="parts">
        <span v-for="(p, i) in bonus.parts.filter(x => x.value)" :key="i" class="tag">{{ partLabel(p) }} +{{ p.value }}</span>
      </div>
      <div v-if="result && !rolling" class="outcome" :class="result.ok ? 'ok' : 'ko'">
        <div class="serif text-h5">{{ result.ok ? $t('dice.success') : $t('dice.fail') }}</div>
        <div>{{ result.dice[0] }} + {{ result.dice[1] }} + {{ result.bonus?.total ?? result.bonus }} = <b>{{ result.total }}</b> / {{ target }}</div>
      </div>
      <q-card-actions align="center" class="q-pb-md">
        <q-btn v-if="!result" unelevated rounded no-caps color="primary" size="lg" icon="casino" :label="$t('dice.roll')" :loading="rolling" @click="roll" />
        <q-btn v-else-if="!rolling" unelevated rounded no-caps color="secondary" size="lg" icon-right="arrow_forward" :label="$t('dice.continue')" @click="$emit('done', result)" />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useContent } from 'src/content'
import { audio, clap } from 'src/composables/palmas'
import { useMetaStore } from 'stores/meta'

const props = defineProps({
  modelValue: Boolean,
  label: { type: String, default: '' },
  target: { type: Number, default: 7 },
  bonus: { type: Object, default: () => ({ total: 0, parts: [] }) },
  chance: { type: Number, default: 50 },
  who: { type: String, default: 'j' },
  roller: { type: Function, required: true }
})
defineEmits(['update:modelValue', 'done'])
const { t } = useI18n()
const content = useContent()
const meta = useMetaStore()
const PIPS = { 1: [5], 2: [1, 9], 3: [1, 5, 9], 4: [1, 3, 7, 9], 5: [1, 3, 5, 7, 9], 6: [1, 3, 4, 6, 7, 9] }
// rotation that brings face n to the front
const ROT = { 1: [0, 0], 2: [0, -90], 3: [-90, 0], 4: [90, 0], 5: [0, 90], 6: [0, 180] }
const rolling = ref(false)
const result = ref(null)
const faces = ref([1, 1])
const spin = ref([0, 0])

watch(() => props.modelValue, (v) => { if (v) { result.value = null; faces.value = [1 + Math.floor(Math.random() * 6), 1 + Math.floor(Math.random() * 6)] } })

function dieStyle (i, f) {
  const [x, y] = ROT[f]
  const extra = spin.value[i]
  return { transform: `rotateX(${x + extra * 360}deg) rotateY(${y + extra * 360}deg)` }
}
const partLabel = (p) => {
  if (p.key === 'unlock') return content.value.unlocks[p.id]?.name || p.id
  if (p.key === 'lesson') return content.value.lessons[p.id]?.title || p.id
  return t('dice.parts.' + p.key)
}
function roll () {
  rolling.value = true
  const r = props.roller()
  spin.value = [spin.value[0] + 2, spin.value[1] + 3]
  faces.value = r.dice
  if (meta.sound) { const c = audio(); if (c) { clap(c.currentTime + 0.05, false, 0.4); clap(c.currentTime + 0.35, false, 0.35); clap(c.currentTime + 0.9, true, 0.6) } }
  setTimeout(() => { rolling.value = false; result.value = r }, 950)
}
</script>

<style lang="scss" scoped>
.dice-card { width: min(420px, 94vw); border-radius: 26px; background: var(--card-solid); color: var(--ink); text-align: center; overflow: hidden; }
.dice-head { padding: 18px 18px 0; }
.dice-stage { display: flex; justify-content: center; gap: 34px; padding: 26px 0 18px; perspective: 600px; }
.die { width: 64px; height: 64px; position: relative; transform-style: preserve-3d; transition: transform .95s cubic-bezier(.2, .9, .25, 1.05); }
.face { position: absolute; inset: 0; background: #fffdf6; border: 2px solid #2a2230; border-radius: 14px; display: grid; grid-template-columns: repeat(3, 1fr); grid-template-rows: repeat(3, 1fr); padding: 8px; box-shadow: inset 0 0 0 4px var(--pov-soft, var(--rose)); }
.f1 { transform: translateZ(32px); } .f6 { transform: rotateY(180deg) translateZ(32px); }
.f2 { transform: rotateY(90deg) translateZ(32px); } .f5 { transform: rotateY(-90deg) translateZ(32px); }
.f3 { transform: rotateX(90deg) translateZ(32px); } .f4 { transform: rotateX(-90deg) translateZ(32px); }
.pip { width: 11px; height: 11px; border-radius: 50%; background: #2a2230; align-self: center; justify-self: center; }
.p1 { grid-area: 1 / 1; } .p2 { grid-area: 1 / 2; } .p3 { grid-area: 1 / 3; } .p4 { grid-area: 2 / 1; } .p5 { grid-area: 2 / 2; background: var(--pov, var(--rose-deep)); } .p6 { grid-area: 2 / 3; } .p7 { grid-area: 3 / 1; } .p8 { grid-area: 3 / 2; } .p9 { grid-area: 3 / 3; }
.math { display: flex; gap: 8px; justify-content: center; flex-wrap: wrap; }
.chip { background: var(--butter); border-radius: 999px; padding: 3px 12px; font-weight: 700; font-size: .9rem; }
.chip.lav { background: var(--lavender); }
.parts { display: flex; gap: 6px; justify-content: center; flex-wrap: wrap; margin-top: 8px; padding: 0 12px; }
.outcome { margin: 14px 18px 0; border-radius: 16px; padding: 10px; }
.outcome.ok { background: var(--mint); } .outcome.ko { background: var(--rose); }
</style>
