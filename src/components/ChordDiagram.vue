<template>
  <figure class="chord">
    <svg viewBox="0 0 70 92" role="img" :aria-label="name" @click="play">
      <text x="35" y="8" text-anchor="middle" class="nm">{{ name }}</text>
      <rect v-if="minFret <= 1" x="10" y="20" width="50" height="3" fill="#2a2230" />
      <text v-else x="4" y="33" class="fr">{{ minFret }}</text>
      <line v-for="i in 5" :key="'f' + i" x1="10" :y1="20 + i * 13" x2="60" :y2="20 + i * 13" stroke="#2a2230" stroke-width=".8" />
      <line v-for="s in 6" :key="'s' + s" :x1="10 + (s - 1) * 10" y1="20" :x2="10 + (s - 1) * 10" y2="85" stroke="#2a2230" :stroke-width="1.4 - s * 0.12" />
      <template v-for="(f, s) in shape" :key="'d' + s">
        <text v-if="f < 0" :x="10 + s * 10" y="18.5" text-anchor="middle" class="x">×</text>
        <circle v-else-if="f === 0" :cx="10 + s * 10" cy="14" r="3" fill="none" stroke="#2a2230" stroke-width="1" />
        <circle v-else :cx="10 + s * 10" :cy="20 + (f - offset) * 13 - 6.5" r="4.4" :fill="color" stroke="#2a2230" stroke-width="1" />
      </template>
    </svg>
  </figure>
</template>
<script setup>
import { computed } from 'vue'
import { CHORDS } from 'src/content/structure'
import { audio, strum } from 'src/composables/palmas'
import { useMetaStore } from 'stores/meta'
const props = defineProps({ name: { type: String, required: true }, color: { type: String, default: '#f4b3c2' } })
const meta = useMetaStore()
const shape = computed(() => CHORDS[props.name] || [0, 0, 0, 0, 0, 0])
const minFret = computed(() => { const fr = shape.value.filter(f => f > 0); const m = Math.min(...fr); return Math.max(...fr) > 4 ? m : 1 })
const offset = computed(() => minFret.value - 1)
function play () { const c = audio(); if (c && meta.sound) strum(shape.value, c.currentTime + 0.02) }
</script>
<style scoped>
.chord { margin: 0; width: 86px; cursor: pointer; background: #fffdf6; border-radius: 10px; padding: 4px 2px 2px; box-shadow: 0 4px 10px -6px rgba(0,0,0,.4); }
.chord svg { width: 100%; display: block; }
.nm { font: 700 11px 'Cormorant Garamond', serif; fill: #2a2230; }
.fr { font: 8px 'Alegreya', serif; fill: #2a2230; }
.x { font: 9px sans-serif; fill: #2a2230; }
</style>
