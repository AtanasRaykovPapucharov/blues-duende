<template>
  <q-page>
    <div class="page-wrap">
      <h1 class="section-title">{{ $t('map.title') }}</h1>
      <p class="muted">{{ c.mapIntro }}</p>
      <MapSvg :visited="game.s.locations" :current="game.node.loc" :selected="sel" :hub="hubOpts" @pick="sel = $event" />
      <transition name="fade-slide">
        <div v-if="sel" :key="sel" class="bd-card q-pa-md q-mt-md loc-card">
          <div class="row items-center q-gutter-sm">
            <q-icon :name="locMeta.icon" size="28px" color="primary" />
            <div class="col">
              <div class="serif text-h5">{{ known ? c.locations[sel].name : $t('map.unknown') }}</div>
              <div v-if="known" class="text-caption">{{ game.node.loc === sel ? $t('map.here') : $t('map.visited') }}</div>
            </div>
            <q-btn v-if="hubOpt && !game.hubVisited.includes(sel)" unelevated rounded no-caps color="primary" :label="$t('map.go')" @click="goHub" />
          </div>
          <p v-if="known" class="q-mt-sm q-mb-none">{{ c.locations[sel].desc }}</p>
        </div>
      </transition>
      <div class="legend q-mt-md">
        <span><i style="background:#f4b3c2" />{{ $t('map.visited') }}</span>
        <span><i style="background:#ece4ea" />{{ $t('map.unknown') }}</span>
        <span v-if="hubOpts.length"><i style="background:#fae6a6" />{{ $t('map.hubTitle') }}</span>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useGameStore } from 'stores/game'
import { useContent } from 'src/content'
import { LOCATIONS } from 'src/content/structure'
import MapSvg from 'components/MapSvg.vue'

const router = useRouter()
const game = useGameStore()
const content = useContent()
const c = computed(() => content.value)
const sel = ref(game.node.loc)
const known = computed(() => game.s.locations.includes(sel.value) || !!hubOpt.value)
const locMeta = computed(() => LOCATIONS.find(l => l.id === sel.value) || {})
const hubOpts = computed(() => game.node.hub ? game.node.hub.options.map(o => ({ loc: o.loc, done: game.hubVisited.includes(o.loc) })) : [])
const hubOpt = computed(() => game.node.hub?.options.find(o => o.loc === sel.value))
function goHub () { game.hubGo(hubOpt.value); router.push({ name: 'story' }) }
</script>

<style scoped>
.legend { display: flex; gap: 16px; flex-wrap: wrap; font-size: .9rem; }
.legend i { display: inline-block; width: 14px; height: 14px; border-radius: 50%; border: 1.5px solid #2a2230; margin-right: 6px; vertical-align: -2px; }
</style>
