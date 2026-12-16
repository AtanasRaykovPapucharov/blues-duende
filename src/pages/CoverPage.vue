<template>
  <q-page class="cover">
    <div class="page-wrap">
      <section class="cover-book">
        <div class="title-block">
          <div class="top-bar">
            <div class="found-wrap">
              <div class="found serif">{{ $t('cover.endings', { n: game.endings.length, total: ENDINGS.length }) }}</div>
              <button type="button" class="new-link" @click="confirmNew">{{ $t('cover.newGame') }}</button>
            </div>
            <div class="logo3d"><FlamencoDancer3D badge :dark="meta.dark" :accent="accents" :label="c.title" @click="accents++" /></div>
            <div class="top-cta"><q-btn unelevated rounded no-caps color="primary" class="cta-sm" :label="started ? $t('cover.continue') : $t('cover.start')" :to="{ name: 'story' }" /></div>
          </div>
          <h1 class="script cover-title">{{ c.title }}</h1>
          <div class="cover-sub serif">{{ c.subtitle }}</div>
        </div>
        <div class="cover-plate">
          <div class="plate-halo" aria-hidden="true" />
          <InkIllustration name="duet" :alt="c.title" />
        </div>
        <p class="tagline serif">{{ c.tagline }}</p>
      </section>

      <div class="bd-card cover-card">
        <Flourish />
        <p class="intro">{{ c.intro }}</p>
        <div class="chips">
          <span v-for="(f, i) in $tm('cover.features')" :key="i" class="feat" :style="{ '--c': PASTELS[i % PASTELS.length] }">{{ $rt(f) }}</span>
        </div>
        <div class="row q-gutter-sm justify-center q-mt-lg">
          <q-btn unelevated rounded no-caps size="lg" color="primary" class="cta" :label="started ? $t('cover.continue') : $t('cover.start')" :to="{ name: 'story' }" />
          <q-btn v-if="started" flat rounded no-caps size="lg" color="primary" :label="$t('cover.newGame')" @click="confirmNew" />
        </div>
        <div class="text-center muted q-mt-sm small">{{ $t('cover.endings', { n: game.endings.length, total: ENDINGS.length }) }}</div>
      </div>

      <div class="tiles" :style="{ '--n': meta.locale === 'es' ? 4 : 5 }">
        <router-link v-for="tile in tiles.filter(x => !x.hideIn || x.hideIn !== meta.locale)" :key="tile.to" :to="{ name: tile.to }" class="tile bd-card">
          <InkIcon :name="tile.icon" :size="30" />
          <span class="serif">{{ $t('nav.' + tile.to) }}</span>
        </router-link>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { computed } from 'vue'
import { useQuasar } from 'quasar'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import { useGameStore } from 'stores/game'
import { useContent } from 'src/content'
import { ENDINGS } from 'src/content/structure'
import InkIllustration from 'components/ink/InkIllustration.vue'
import InkIcon from 'components/InkIcon.vue'
import Flourish from 'components/Flourish.vue'
import FlamencoDancer3D from 'components/dancer/FlamencoDancer3D.vue'
import { useMetaStore } from 'stores/meta'
import { ref } from 'vue'

const PASTELS = ['var(--rose)', 'var(--mint)', 'var(--butter)']
const $q = useQuasar()
const { t } = useI18n()
const router = useRouter()
const game = useGameStore()
const content = useContent()
const meta = useMetaStore()
const accents = ref(0)
const c = computed(() => content.value)
const started = computed(() => game.s.path.length > 1)
const tiles = [
  { to: 'journal', icon: 'journal' },
  { to: 'map', icon: 'map' },
  { to: 'lessons', icon: 'lessons' },
  { to: 'compas', icon: 'compas' },
  { to: 'glossary', icon: 'glossary', hideIn: 'es' }
]
function confirmNew () {
  // nothing chosen yet: a new game is just the beginning
  if (!started.value) { game.newGame(); router.push({ name: 'story' }); return }
  $q.dialog({ message: t('cover.confirmNew'), cancel: { flat: true, noCaps: true, color: 'grey-7' }, ok: { color: 'primary', rounded: true, noCaps: true, unelevated: true, label: t('cover.newGame') } })
    .onOk(() => { game.newGame(); router.push({ name: 'story' }) })
}
</script>

<style lang="scss" scoped>
.cover-book { text-align: center; padding-top: 8px; }
.logo3d { width: clamp(104px, 22vw, 150px); margin-bottom: 6px; justify-self: center; }
.title-block { display: flex; flex-direction: column; align-items: center; }
/* the bar spans exactly the width of the picture below it: endings on its left edge, the button on its right */
.top-bar { width: 100%; max-width: 720px; display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 12px; }
.found-wrap { justify-self: start; display: flex; flex-direction: column; align-items: flex-start; gap: 2px; }
.new-link { border: 0; background: none; padding: 0; cursor: pointer; font: italic .85rem 'Alegreya', serif; color: var(--rose-deep);
  text-decoration: underline; text-decoration-style: dotted; text-underline-offset: 3px; text-align: left;
  &:hover, &:focus-visible { text-decoration-style: solid; } }
.found { justify-self: start; text-align: left; line-height: 1.2; color: var(--ink-soft); font-size: 1rem; font-style: italic; }
.top-cta { justify-self: end; }
.cta-sm { font-size: .95rem; padding: 2px 14px; min-height: 36px; }
@media (max-width: 599px) {
  .top-bar { gap: 6px; }
  .found { font-size: .78rem; max-width: 8.5em; }
  .new-link { font-size: .74rem; }
  .cta-sm { font-size: .8rem; padding: 0 10px; min-height: 32px; max-width: 8.5em; :deep(.q-btn__content) { line-height: 1.1; white-space: normal; text-align: center; } }
}
.cover-title { font-size: clamp(3rem, 10vw, 5.4rem); line-height: 1; color: var(--rose-deep); margin-top: 4px; white-space: nowrap; }
.cover-sub { font-size: clamp(1.25rem, 3.4vw, 1.7rem); font-style: italic; font-weight: 600; color: var(--ink-soft); letter-spacing: .04em; margin-top: 18px; }
.cover-plate { position: relative; max-width: 720px; margin: 26px auto 0; }
.plate-halo { position: absolute; inset: -10% max(-8%, -14px); background: radial-gradient(closest-side, var(--lavender), transparent 72%); filter: blur(12px); }
.cover-plate :deep(.ink-frame) { position: relative; transform: rotate(-1deg); }
.tagline { font-size: clamp(1.3rem, 3.4vw, 1.65rem); font-style: italic; color: var(--sky-deep); margin: 26px auto 0; max-width: 640px; }
.cover-card { margin: 26px auto 0; max-width: 760px; padding: 10px 28px 26px; }
.intro { text-align: center; font-size: 1.06em; }
.chips { display: flex; flex-wrap: wrap; gap: 8px; justify-content: center; }
.feat { border-radius: 999px; padding: 4px 14px; font-size: .9rem; background: var(--c); }
.cta { padding: 4px 22px; }
.small { font-size: .85rem; }
.tiles { display: grid; grid-template-columns: repeat(2, 1fr); gap: 14px; margin: 22px auto 0; max-width: 760px; }
@media (min-width: 700px) { .tiles { grid-template-columns: repeat(var(--n, 4), 1fr); } }
/* an odd tile out on phones spans the whole row */
@media (max-width: 699px) { .tiles > .tile:last-child:nth-child(odd) { grid-column: 1 / -1; } }
.tile { display: flex; flex-direction: column; align-items: center; gap: 6px; padding: 18px 10px; text-decoration: none; color: var(--ink); font-size: 1.25rem; transition: transform .2s; }
.tile:hover { transform: translateY(-3px); color: var(--rose-deep); }
</style>
