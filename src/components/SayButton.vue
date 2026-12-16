<template>
  <button type="button" class="say-btn" :class="{ on: speaking === text }" :disabled="!available"
    :aria-label="$t('glossary.say') + ': ' + text" @click.stop="speak(text)">
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
      <path d="M4 9.5h3.2L12 5.6v12.8l-4.8-3.9H4z" fill="currentColor" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round" />
      <path class="w1" d="M15.2 9.2c1.3 1.4 1.3 4.2 0 5.6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
      <path class="w2" d="M17.6 7c2.6 2.7 2.6 7.3 0 10" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
    </svg>
    <q-tooltip v-if="!available">{{ $t('glossary.noVoice') }}</q-tooltip>
  </button>
</template>

<script setup>
import { useSpeech } from 'src/composables/speech'
defineProps({ text: { type: String, required: true } })
const { available, speak, speaking } = useSpeech()
</script>

<style scoped lang="scss">
.say-btn {
  flex: none; border: 0; cursor: pointer; width: 28px; height: 28px; border-radius: 50%;
  display: inline-grid; place-items: center; vertical-align: middle;
  background: color-mix(in srgb, var(--rose) 55%, transparent); color: var(--rose-deep);
  transition: transform .15s, background .2s;
  &:hover:not(:disabled) { transform: scale(1.08); background: var(--rose); }
  &:disabled { opacity: .35; cursor: not-allowed; }
  &.on .w1 { animation: wave .9s ease-in-out infinite; }
  &.on .w2 { animation: wave .9s ease-in-out .15s infinite; }
}
@keyframes wave { 50% { opacity: .2; } }
</style>
