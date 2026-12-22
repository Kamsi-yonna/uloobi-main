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
        { rel: 'icon', type: 'image/png', sizes: '32x32', media: '(prefers-color-scheme: light)', href: '/favicon-light.png' },
        { rel: 'icon', type: 'image/png', sizes: '32x32', media: '(prefers-color-scheme: dark)', href: '/favicon-dark.png' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' }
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
      baseURL: process.env.BASE_URL || '',
      // Full address of the live site: social-share images need an absolute link.
      // Netlify sets URL by itself; set SITE_URL to override.
      siteUrl: process.env.SITE_URL || process.env.URL || 'https://uloobi.com'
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
