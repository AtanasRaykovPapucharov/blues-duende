<template>
  <q-page>
    <div class="page-wrap">
      <h1 class="section-title">{{ $t('trainer.title') }}</h1>
      <p class="muted">{{ $t('trainer.intro') }}</p>
      <div class="row q-col-gutter-md">
        <div class="col-12 col-md-7">
          <CompasTrainer :pass="60" @beat="b => { if (b.accent) accents++ }" @result="onResult" />
        </div>
        <div class="col-12 col-md-5">
          <div class="stage-3d bd-card"><FlamencoDancer3D :accent="accents" :dark="meta.dark" /></div>
        </div>
      </div>
    </div>
  </q-page>
</template>
<script setup>
import { ref } from 'vue'
import { useMetaStore } from 'stores/meta'
import { useGameStore } from 'stores/game'
import FlamencoDancer3D from 'components/dancer/FlamencoDancer3D.vue'
import CompasTrainer from 'components/CompasTrainer.vue'
const meta = useMetaStore()
const accents = ref(0)
const game = useGameStore()
// a test passed here also counts for the lesson of the same palo (at least at the lesson's test tempo)
function onResult (res) {
  if (res.testTempo && game.s.lessons[res.style]?.open) game.lessonStep(res.style, 'best', res.pct)
}
</script>
<style lang="scss" scoped>
.stage-3d { height: 100%; min-height: 420px; padding: 0; overflow: hidden; }
@media (max-width: 1023px) { .stage-3d { height: 380px; min-height: 0; } }
</style>
