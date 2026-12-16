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
.mini { display: flex; gap: 3px; flex-wrap: wrap; }
.mini span { min-width: 21px; height: 21px; border-radius: 6px; display: grid; place-items: center; font: 700 .72rem 'Alegreya', serif; background: rgba(42,34,48,.06); color: var(--ink-soft); padding: 0 3px; }
.mini span.acc { background: var(--rose-deep); color: var(--on-rose); }
</style>
