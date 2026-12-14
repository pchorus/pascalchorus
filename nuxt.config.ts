/**
 * Plausible Analytics (Plausible Cloud), über Netlify auf pascalchorus.de geleitet (siehe public/_redirects).
 * Nur im Produktions-Build aktiv: Netlify setzt CONTEXT=production; lokal und in Deploy-Previews
 * wird kein Skript eingebunden. Zum lokalen Testen: CONTEXT=production npm run generate.
 */
const analytics = process.env.CONTEXT === 'production';
const plausibleStub =
  'window.plausible=window.plausible||function(){(plausible.q=plausible.q||[]).push(arguments)},' +
  'plausible.init=plausible.init||function(i){plausible.o=i||{}};' +
  "plausible.init({endpoint:'/p/api/event',outboundLinks:true})";

export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  modules: ['@nuxtjs/i18n', '@nuxt/fonts', '@nuxtjs/sitemap'],
  css: ['~/assets/css/main.css'],

  site: {
    url: 'https://pascalchorus.de',
    name: 'Pascal Chorus – Software-Entwicklung',
    // Netlify liefert Unterseiten unter /seite/ aus und leitet /seite per 301 dorthin um.
    // Sitemap, Canonical-Links und interne Links nutzen deshalb durchgehend den Schrägstrich.
    trailingSlash: true,
  },

  experimental: {
    defaults: { nuxtLink: { trailingSlash: 'append' } },
  },

  app: {
    head: {
      htmlAttrs: { lang: 'de' },
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#ECEEE6' },
      ],
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
      script: analytics ? [{ src: '/p/script.js', async: true }, { innerHTML: plausibleStub }] : [],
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

  runtimeConfig: {
    public: { analytics },
  },

  nitro: {
    prerender: { crawlLinks: true, routes: ['/', '/nachricht-gesendet'] },
  },
});
