export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  modules: ['@nuxtjs/i18n', '@nuxt/fonts', '@nuxtjs/sitemap'],
  css: ['~/assets/css/main.css'],

  site: {
    url: 'https://pascalchorus.de',
    name: 'Pascal Chorus – Software-Entwicklung',
  },

  app: {
    head: {
      htmlAttrs: { lang: 'de' },
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#ECEEE6' },
      ],
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    },
  },

  i18n: {
    defaultLocale: 'de',
    strategy: 'prefix_except_default',
    locales: [{ code: 'de', language: 'de-DE', name: 'Deutsch', file: 'de.ts' }],
    customRoutes: 'meta',
    baseUrl: 'https://pascalchorus.de',
  },

  fonts: {
    defaults: { weights: [400, 500, 700], styles: ['normal'], subsets: ['latin', 'latin-ext'] },
    families: [{ name: 'Schibsted Grotesk', provider: 'google' }],
  },

  nitro: {
    prerender: { crawlLinks: true, routes: ['/', '/nachricht-gesendet'] },
  },
});
