// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  ssr: false,
  modules: ["@nuxt/icon"],
  css: [
    "~/assets/style/main.scss", 
  ],
  icon: {
    provider: 'none',
    customCollections: [
      {
        prefix: 'icons',
        dir: './assets/icons'
      },
    ],
  },
})