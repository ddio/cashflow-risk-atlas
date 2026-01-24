// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  
  app: {
    baseURL: process.env.NODE_ENV === 'production' ? '/cashflow-risk-atlas/' : '/',
    head: {
      htmlAttrs: { lang: 'zh-TW' },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1, maximum-scale=5, user-scalable=yes' },
        { name: 'description', content: '探索時間、複利與現金流動性風險的互動式圖表' }
      ],
      title: '現金流風險圖鑑'
    }
  },
  
  css: ['@/assets/css/main.css'],
  
  ssr: false,
  
  nitro: {
    preset: 'static'
  }
})
