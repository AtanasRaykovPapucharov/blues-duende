// Quasar App Config – https://v2.quasar.dev/quasar-cli-vite/quasar-config-file
import { defineConfig } from '#q-app/wrappers'

export default defineConfig(() => {
  return {
    // gbh е първи: облачният прогрес от Game Book Hub се връща, преди книгата да прочете localStorage
    boot: ['gbh', 'i18n', 'fonts'],
    css: ['app.scss'],
    extras: ['material-icons', 'material-icons-outlined'],

    build: {
      target: { browser: ['es2022', 'firefox115', 'chrome115', 'safari15'], node: 'node20' },
      // hash mode + relative base → dist/spa works from any sub-folder
      vueRouterMode: 'hash',
      // <gbh-hub-link> е custom element от gamebookhub.com/embed/hub-link.js
      viteVuePluginOptions: {
        template: { compilerOptions: { isCustomElement: (tag) => tag.startsWith('gbh-') } }
      },
      extendViteConf (viteConf) {
        viteConf.base = './'
        viteConf.build = viteConf.build || {}
        viteConf.build.chunkSizeWarningLimit = 1200
      }
    },

    devServer: { open: false, port: 9000 },

    framework: {
      config: {
        brand: {
          primary: '#d8647a',   // carnation pink (Esmeralda)
          secondary: '#4e7fa8', // river blue (Johnny)
          accent: '#e8b04a',    // Andalusian ochre
          dark: '#2a2230',
          'dark-page': '#1f1a24',
          positive: '#5aa57a',
          negative: '#c9524f',
          info: '#7a8fc4',
          warning: '#e8b04a'
        },
        notify: { position: 'top', timeout: 2400 }
      },
      lang: 'bg',
      plugins: ['Notify', 'Dialog', 'LocalStorage']
    },

    animations: ['fadeIn', 'fadeOut', 'fadeInUp', 'zoomIn', 'bounceIn', 'pulse', 'tada', 'heartBeat']
  }
})
