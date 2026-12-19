// Quasar App Config – https://v2.quasar.dev/quasar-cli-vite/quasar-config-file
import { defineConfig } from '#q-app/wrappers'

export default defineConfig(() => {
  return {
    // gbh е първи: облачният прогрес от Game Book Hub се връща, преди книгата да прочете localStorage
    boot: ['gbh', 'i18n'],
    // the fonts are in the main stylesheet: the browser asks for them at the first paint (the loader already uses
    // Cormorant), not after the scripts have run
    css: ['app.scss', '~@fontsource/cormorant-garamond/500.css', '~@fontsource/cormorant-garamond/600.css', '~@fontsource/cormorant-garamond/700.css', '~@fontsource/alegreya/400.css', '~@fontsource/alegreya/400-italic.css', '~@fontsource/alegreya/700.css', '~@fontsource/caveat/500.css', '~@fontsource/caveat/700.css', '~@fontsource/marck-script/400.css'],
    extras: ['material-icons'],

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
        // the story text of the reader's language is fetched together with the main script, not after it
        viteConf.plugins = viteConf.plugins || []
        viteConf.plugins.push({
          name: 'preload-story-language',
          apply: 'build',
          enforce: 'post',
          transformIndexHtml: {
            order: 'post',
            handler (html, ctx) {
              const files = {}
              for (const c of Object.values(ctx.bundle || {})) {
                const m = c.type === 'chunk' && c.facadeModuleId && c.facadeModuleId.match(/[\\/]src[\\/]content[\\/](bg|en|es)\.js$/)
                if (m) files[m[1]] = c.fileName
              }
              // the app's stylesheet does not hold back the first paint: the loader has its own styles and covers the
              // page until the stylesheet is in (App.vue waits for it before lifting the loader)
              html = html.replace(/<link rel="stylesheet"([^>]*?)href="([^"]*assets\/index-[^"]+\.css)"([^>]*)>/,
                (m, a, href, b) => `<link rel="stylesheet"${a}href="${href}"${b} media="print" data-app-css onload="this.media='all'"><noscript><link rel="stylesheet" href="${href}"></noscript>`)
              if (!files.bg) return html
              const js = `(function(){var f=${JSON.stringify(files)},l='bg';try{l=(JSON.parse(localStorage.getItem('blues-duende:meta:v2'))||{}).locale||'bg'}catch(e){}` +
                `var h=f[l]||f.bg,k=document.createElement('link');k.rel='modulepreload';k.crossOrigin='';k.href='./'+h;document.head.appendChild(k)})()`
              return html.replace('</head>', `<script>${js}</script></head>`)
            }
          }
        })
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
