import process from 'node:process'
import tailwindcss from '@tailwindcss/vite'
import * as lodash from 'lodash-es'

// Makes every lodash function available with a prefix, e.g. lodashMerge, lodashIsEmpty
const lodashImports = Object.keys(lodash)
  .filter(name => name !== 'default')
  .map(name => ({ name, as: `lodash${name.charAt(0).toUpperCase()}${name.slice(1)}` }))

export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',

  pages: true,

  // Template demo pages: kept in the project, left out of the site
  ignore: [
    'app/pages/images.vue',
    'app/pages/login.vue',
    'app/pages/logout.vue',
    'app/pages/secret-page.vue',
    'app/pages/toasts.vue',
    'app/pages/mockups/**'
  ],

  css: [
    '~/assets/css/webflow/webflow.css',
    '~/assets/css/webflow/webflow-head.css',
    '~/assets/css/webflow/webflow-embeds.css',
    '~/assets/css/tailwind/site.css',
    '~/assets/css/others/main.css',
    '~/assets/css/custom/main.css'
  ],

  app: {
    head: {
      htmlAttrs: {
        lang: 'en',
        class: 'w-mod-js',
        'data-wf-page': '6af33cb674d003fde3144211',
        'data-wf-site': '6af33cb574d003fde31441d8'
      },
      bodyAttrs: { class: 'body' },
      meta: [{ name: 'viewport', content: 'width=device-width, initial-scale=1' }],
      link: [
        { rel: 'icon', type: 'image/png', sizes: '32x32', media: '(prefers-color-scheme: light)', href: 'https://cdn.prod.website-files.com/6af33cb574d003fde31441d8/6af8feba5af09a95a380d179_favicon-light.png' },
        { rel: 'icon', type: 'image/png', sizes: '32x32', media: '(prefers-color-scheme: dark)', href: 'https://cdn.prod.website-files.com/6af33cb574d003fde31441d8/6af8feb2b23cb24b7d321e2c_favicon-dark.png' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: 'https://cdn.prod.website-files.com/6af33cb574d003fde31441d8/6af8fec340f7dee6806dadd5_webclip.png' }
      ]
    }
  },

  devtools: { enabled: false },

  devServer: {
    port: 3002
  },

  runtimeConfig: {
    public: {
      appENV: process.env.APP_ENV || 'local',
      baseURL: process.env.BASE_URL || ''
    }
  },

  imports: {
    presets: [
      { from: 'lodash-es', imports: lodashImports }
    ]
  },

  components: [
    '~/components/shimmers',
    '~/components/modals',
    '~/components/partials',
    '~/components/widgets',
    '~/components'
  ],

  nitro: {
    prerender: {
      // Project pages are added by modules/sync-cms.mjs
      failOnError: false
    }
  },

  vite: {
    // Prepared up front, so the page doesn't reload the first time they're used
    optimizeDeps: {
      include: [
        '@iconify/vue',
        'dayjs',
        'dayjs/plugin/relativeTime.js',
        'defu',
        'lodash-es',
        'ohash'
      ]
    },
    plugins: [
      tailwindcss()
    ]
  }
})
