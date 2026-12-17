<template>
  <div class="mini" :aria-label="labels.join(' ')">
    <span v-for="(l, i) in labels" :key="i" :class="{ acc: accents.includes(i) }">{{ l }}</span>
  </div>
</template>
<script setup>
import { computed } from 'vue'
import { COMPAS } from 'src/content/structure'
const props = defineProps({ id: { type: String, required: true } })
const labels = computed(() => COMPAS[props.id]?.labels || [])
const accents = computed(() => COMPAS[props.id]?.accents || [])
</script>
<style scoped>
/* a compás is one line: the boxes shrink (down to 15px) instead of wrapping the last ones onto a new row */
.mini { display: flex; gap: 3px; flex-wrap: nowrap; max-width: 100%; }
.mini span { flex: 0 1 21px; min-width: 15px; height: 21px; border-radius: 6px; display: grid; place-items: center; font: 700 .72rem 'Alegreya', serif; background: rgba(42,34,48,.06); color: var(--ink-soft); padding: 0 1px; letter-spacing: -.02em; }
.mini span.acc { background: var(--rose-deep); color: var(--on-rose); }
</style>
