// Spanish pronunciation with the voices the browser already has (free, offline on most systems).
// Voices arrive asynchronously, so the list is a shared ref that fills in on 'voiceschanged'.
import { ref, computed } from 'vue'
import { useMetaStore } from 'stores/meta'

const synth = typeof window !== 'undefined' ? window.speechSynthesis : null
const all = ref([])
const speaking = ref('')
let ready = false

function refresh () {
  if (!synth) return
  all.value = synth.getVoices().slice()
}
function init () {
  if (ready || !synth) return
  ready = true
  refresh()
  synth.addEventListener?.('voiceschanged', refresh)
  // some browsers never fire the event; ask again a little later
  setTimeout(refresh, 400); setTimeout(refresh, 1500)
}

// Spain first, then the Americas; within each, the more natural-sounding ("Natural", "Google", "Premium") first
const rank = (v) => (/^es[-_]ES/i.test(v.lang) ? 0 : 1) * 10 + (/natural|neural|premium|enhanced|google/i.test(v.name) ? 0 : 1)
export const spanishVoices = computed(() => all.value
  .filter(v => /^es([-_]|$)/i.test(v.lang))
  .sort((a, b) => rank(a) - rank(b) || a.name.localeCompare(b.name)))

export function useSpeech () {
  init()
  const meta = useMetaStore()
  const supported = !!synth && typeof window.SpeechSynthesisUtterance !== 'undefined'
  const available = computed(() => supported && spanishVoices.value.length > 0)
  const current = computed(() => spanishVoices.value.find(v => v.voiceURI === meta.voice) || spanishVoices.value[0] || null)

  function speak (text) {
    if (!supported) return
    const clean = String(text).replace(/[*„“”"«»]/g, '').replace(/…/g, ', ').trim()
    synth.cancel()
    const u = new SpeechSynthesisUtterance(clean)
    u.lang = current.value?.lang || 'es-ES'
    try { if (current.value) u.voice = current.value } catch (e) { /* not a real voice object: the language alone will do */ }
    u.rate = meta.rate
    u.onend = u.onerror = () => { if (speaking.value === text) speaking.value = '' }
    speaking.value = text
    synth.speak(u)
  }
  function stop () { synth?.cancel(); speaking.value = '' }
  return { supported, available, voices: spanishVoices, current, speak, stop, speaking }
}
