<template>
  <q-page>
    <div class="page-wrap gloss-page">
      <h1 class="section-title">{{ $t('glossary.title') }}</h1>
      <p class="muted">{{ $t('glossary.intro') }}</p>

      <div class="g-tools">
        <q-input v-model="q" dense outlined rounded clearable :placeholder="$t('glossary.search')" class="g-search" :input-attrs="{ lang: 'es' }">
          <template #prepend><q-icon name="search" /></template>
        </q-input>
        <div class="g-chips" role="group">
          <button v-for="k in ['all', 'flamenco', 'word', 'phrase']" :key="k" type="button" class="g-chip" :class="{ on: cat === k }" @click="cat = k">
            {{ k === 'all' ? $t('glossary.all') : $t('glossary.cats.' + k) }}
          </button>
        </div>
        <div class="text-caption muted">{{ $t('glossary.count', { n: shown.length }) }}</div>
      </div>

      <template v-for="g in groups" :key="g.cat">
        <h2 class="g-group serif">{{ $t('glossary.cats.' + g.cat) }}</h2>
        <dl class="g-list">
          <div v-for="e in g.items" :id="anchorId(e)" :key="e.es" class="g-item bd-card" :class="{ flash: flash === e.es }">
            <dt lang="es"><span>{{ e.es }}</span><SayButton :text="e.es" /></dt>
            <dd>
              <div class="g-tr">{{ e[lang] }}</div>
              <p v-if="e['n' + lang]" class="g-note" v-html="rich(e['n' + lang])" />
            </dd>
          </div>
        </dl>
      </template>
      <p v-if="!shown.length" class="muted text-center q-mt-lg serif text-h6">{{ $t('glossary.empty') }}</p>
    </div>
  </q-page>
</template>

<script setup>
import { ref, computed, onMounted, nextTick, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useMetaStore } from 'stores/meta'
import { ENTRIES, glossKey } from 'src/content/glossary'
import { rich } from 'src/content'
import SayButton from 'components/SayButton.vue'

const meta = useMetaStore()
const route = useRoute()
const q = ref('')
const cat = ref('all')
const flash = ref('')
// the glossary is written for Bulgarian and English readers; in Spanish it shows the English notes
const lang = computed(() => (meta.locale === 'bg' ? 'bg' : 'en'))

const sortKey = (s) => glossKey(s).normalize('NFD').replace(/[̀-ͯ]/g, '')
const shown = computed(() => {
  const needle = sortKey(q.value || '') // matched at the start of words, so кон ≠ концерт
  return ENTRIES
    .filter(e => cat.value === 'all' || e.cat === cat.value)
    .filter(e => !needle || (' ' + sortKey(e.es + ' ' + e[lang.value] + ' ' + (e.aka || []).join(' '))).includes(' ' + needle))
    .sort((a, b) => sortKey(a.es).localeCompare(sortKey(b.es), 'es'))
})
const groups = computed(() => ['flamenco', 'word', 'phrase']
  .map(c => ({ cat: c, items: shown.value.filter(e => e.cat === c) }))
  .filter(g => g.items.length))

const anchorId = (e) => 'g-' + sortKey(e.es).replace(/\s+/g, '-')

// arriving from a popup: scroll to that word and let it glow for a moment
async function focusQuery () {
  const term = route.query.q
  if (!term) return
  const e = ENTRIES.find(x => x.es === term)
  if (!e) return
  cat.value = 'all'; q.value = ''
  await nextTick()
  document.getElementById(anchorId(e))?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  flash.value = e.es
  setTimeout(() => { flash.value = '' }, 2200)
}
onMounted(focusQuery)
watch(() => route.query.q, focusQuery)
</script>

<style scoped lang="scss">
.gloss-page { max-width: 860px; }
.g-tools { display: flex; flex-wrap: wrap; align-items: center; gap: 10px 14px; margin: 14px 0 6px; }
.g-search { flex: 1 1 260px; }
.g-chips { display: flex; flex-wrap: wrap; gap: 6px; }
.g-chip {
  border: 0; cursor: pointer; border-radius: 999px; padding: 6px 12px; font: inherit; font-size: .88rem;
  background: var(--line); color: var(--ink-soft); transition: background .2s, color .2s;
  &.on { background: var(--rose-deep); color: var(--on-rose); }
}
.g-group { font-size: 1.45rem; margin: 26px 0 10px; color: var(--rose-deep); }
.g-list { display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 10px; margin: 0; }
.g-item { padding: 12px 14px; margin: 0; transition: box-shadow .4s, transform .4s; }
.g-item.flash { box-shadow: 0 0 0 2px var(--rose-deep), 0 10px 26px rgba(200, 80, 120, .25); transform: translateY(-2px); }
dt { display: flex; align-items: flex-start; justify-content: space-between; gap: 8px; font-family: 'Cormorant Garamond', serif; font-style: italic; font-weight: 600; font-size: 1.2rem; line-height: 1.25; color: var(--rose-deep); }
dd { margin: 3px 0 0; }
.g-tr { font-size: 1rem; }
.g-note { margin: 6px 0 0; font-size: .88rem; line-height: 1.5; color: var(--ink-soft); :deep(em) { color: var(--rose-deep); } }
@media (max-width: 599px) {
  .g-list { grid-template-columns: 1fr; }
  .g-group { font-size: 1.25rem; }
}
</style>
