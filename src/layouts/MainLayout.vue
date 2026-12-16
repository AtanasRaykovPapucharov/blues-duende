<template>
  <q-layout view="hHh lpR fFf" :style="{ '--font-scale': meta.fontScale }">
    <div class="pastel-bg" aria-hidden="true" />
    <q-header class="app-header">
      <q-toolbar class="hdr">
        <!-- обратно към Game Book Hub (на телефон – само логото) -->
        <gbh-hub-link class="hub-link" :compact.attr="hubCompact ? '' : null" style="--gbh-link-color: var(--rose-deep); --gbh-link-text: var(--ink); --gbh-link-bg: var(--card-solid); --gbh-link-border: var(--paper-2)"></gbh-hub-link>
        <router-link :to="{ name: 'home' }" class="brand" :aria-label="$t('nav.home')">
          <LogoMark :size="36" />
          <span>{{ $t('app.short') }}</span>
        </router-link>
        <q-space />
        <nav v-if="!phone" class="top-nav" :aria-label="$t('nav.story')">
          <router-link v-for="tab in tabs" :key="tab.name" :to="{ name: tab.name }" class="nav-link"><InkIcon :name="tab.icon" :size="20" />{{ $t('nav.' + tab.name) }}</router-link>
        </nav>
        <q-space v-if="!phone" />
        <!-- narrow phones: one pill that turns BG → EN → ES; wider screens: all three -->
        <button v-if="narrow" type="button" class="lang-one" :aria-label="$t('settings.lang') + ': ' + meta.locale.toUpperCase()" @click="cycleLang">{{ meta.locale.toUpperCase() }}</button>
        <div v-else class="lang-pills" role="group" :aria-label="$t('settings.lang')">
          <button v-for="l in LANGS" :key="l" type="button" :class="{ on: meta.locale === l }" @click="meta.locale = l">{{ l.toUpperCase() }}</button>
        </div>
        <button type="button" class="icon-btn" :aria-label="meta.dark ? $t('settings.light') : $t('settings.dark')" @click="meta.dark = !meta.dark">
          <InkIcon :name="meta.dark ? 'sun' : 'moon'" :size="22" />
          <q-tooltip>{{ meta.dark ? $t('settings.light') : $t('settings.dark') }}</q-tooltip>
        </button>
        <button type="button" class="icon-btn" :aria-label="$t('settings.title')">
          <InkIcon name="tune" :size="22" />
          <q-menu anchor="bottom right" self="top right">
            <div class="q-pa-md" style="min-width: 250px">
              <div class="serif text-h6 q-mb-sm">{{ $t('settings.title') }}</div>
              <q-toggle v-model="meta.dark" color="primary" :label="$t('settings.darkMode')" />
              <q-toggle v-model="meta.sound" color="primary" :label="$t('settings.sound')" />
              <div class="q-mt-sm text-caption">{{ $t('settings.font') }}</div>
              <q-slider v-model="meta.fontScale" :min="0.9" :max="1.3" :step="0.05" color="primary" />
              <q-btn outline rounded no-caps color="primary" :label="$t('settings.newGame')" class="full-width q-mt-sm" @click="confirmNew" />
            </div>
          </q-menu>
        </button>
      </q-toolbar>
    </q-header>

    <q-footer v-if="phone" class="app-footer">
      <nav class="foot-nav">
        <router-link v-for="tab in tabs" :key="tab.name" :to="{ name: tab.name }" class="nav-link"><InkIcon :name="tab.icon" :size="24" />{{ $t('nav.' + tab.name) }}</router-link>
      </nav>
    </q-footer>

    <q-page-container>
      <router-view v-slot="{ Component }">
        <transition name="fade-slide" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </q-page-container>
  </q-layout>
</template>

<script setup>
import { computed } from 'vue'
import { useQuasar } from 'quasar'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import { useMetaStore } from 'stores/meta'
import { useGameStore } from 'stores/game'
import LogoMark from 'components/LogoMark.vue'
import InkIcon from 'components/InkIcon.vue'

const LANGS = ['bg', 'en', 'es']
const $q = useQuasar()
const { t } = useI18n()
const router = useRouter()
const meta = useMetaStore()
const game = useGameStore()
const phone = computed(() => $q.screen.lt.md)
// the header has to fit the hub link too: below 400 px one language pill, and on mid-size
// screens (where the desktop nav is shown) the hub link shows only its logo
const narrow = computed(() => $q.screen.width > 0 && $q.screen.width < 400)
const hubCompact = computed(() => !phone.value && $q.screen.width < 1360)
function cycleLang () { meta.locale = LANGS[(LANGS.indexOf(meta.locale) + 1) % LANGS.length] }
const tabs = [
  { name: 'story', icon: 'story' },
  { name: 'journal', icon: 'journal' },
  { name: 'map', icon: 'map' },
  { name: 'lessons', icon: 'lessons' },
  { name: 'compas', icon: 'compas' },
  { name: 'progress', icon: 'progress' }
]
function confirmNew () {
  $q.dialog({ message: t('cover.confirmNew'), cancel: { flat: true, noCaps: true, color: 'grey-7' }, ok: { color: 'primary', rounded: true, noCaps: true, unelevated: true, label: t('cover.newGame') } })
    .onOk(() => { game.newGame(); router.push({ name: 'story' }) })
}
</script>

<style lang="scss" scoped>
.hdr { min-height: 62px; gap: 6px; }
.top-nav { display: flex; gap: 2px; }
@media (max-width: 1180px) { .top-nav .nav-link { padding: 7px 10px; font-size: 1.02rem; } }
.icon-btn { border: 0; background: transparent; color: var(--ink); width: 40px; height: 40px; border-radius: 50%; display: grid; place-items: center; cursor: pointer; transition: background .2s; }
.icon-btn:hover { background: var(--line); }
.lang-pills {
  display: inline-flex; background: var(--line); border-radius: 999px; padding: 3px;
  button { border: 0; background: transparent; font: 700 .78rem 'Alegreya', serif; padding: 5px 9px; border-radius: 999px; cursor: pointer; color: var(--ink-soft); }
  button.on { background: var(--card-solid); color: var(--rose-deep); box-shadow: 0 1px 4px rgba(0,0,0,.12); }
}
/* the single language pill on narrow phones */
.lang-one { border: 0; cursor: pointer; background: var(--line); color: var(--rose-deep); font: 700 .74rem 'Alegreya', serif; border-radius: 999px; padding: 6px 9px; letter-spacing: .04em; }
/* phones: everything in the bar shrinks a little so the settings button never falls off the edge */
@media (max-width: 440px) {
  .hdr { gap: 2px; padding: 0 6px; min-height: 56px; }
  .icon-btn { width: 34px; height: 34px; }
  .lang-pills { padding: 2px; button { padding: 4px 6px; font-size: .7rem; } }
}
</style>
