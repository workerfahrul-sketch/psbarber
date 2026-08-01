import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",

  devtools: {
    enabled: true,
  },

  css: [
    "~/assets/css/main.css",
  ],

  // ===== Components =====
  // Semua sub-folder (ui, layout, sections) di-flatten agar bisa dipakai
  // langsung sebagai <AppNavbar />, <HeroSection />, dst — tanpa prefix folder.
  components: [
    { path: "~/components/ui", pathPrefix: false },
    { path: "~/components/layout", pathPrefix: false },
    { path: "~/components/sections", pathPrefix: false },
  ],

  vite: {
    plugins: [
      tailwindcss(),
    ],
  },

  // ===== Modules =====
  modules: [
    "@nuxt/image",
    "@nuxtjs/seo",
    "@vueuse/nuxt",
    "@nuxt/fonts",
    "@nuxt/icon",
  ],

  // ===== SEO Module Config (@nuxtjs/seo) =====
  site: {
    url: "https://pistonbarbershop.com", // ganti sesuai domain final
    name: "Piston Barbershop",
    description: "Barbershop premium modern di Jepara — booking mudah, hasil memuaskan.",
    defaultLocale: "id",
  },

  // ===== Nuxt Image =====
  image: {
    format: ["webp"],
    quality: 80,
    provider: "ipx",
    screens: {
      xs: 375,
      sm: 640,
      md: 768,
      lg: 1024,
      xl: 1280,
      "2xl": 1536,
    },
  },

  // ===== Nuxt Fonts =====
  // Hanya Inter, dengan rentang weight cukup untuk body sampai heading tebal.
  fonts: {
    defaults: {
      weights: [400, 500, 600, 700, 800],
      styles: ["normal"],
      subsets: ["latin"],
    },
  },

  // ===== Nuxt Icon =====
  // Bundle SVG di build time (bukan fetch runtime ke Iconify API) supaya
  // tidak ada request tambahan & tidak ada layout shift — penting untuk
  // skor Performance & Best Practices di Lighthouse.
  icon: {
    serverBundle: "local",
    clientBundle: {
      scan: true,
      sizeLimitKb: 256,
    },
  },

  // ===== Performance =====
  experimental: {
    payloadExtraction: true,
    renderJsonPayloads: true,
    inlineSSRStyles: true,
  },

  // ===== Nitro: compression & prerender static =====
  nitro: {
    compressPublicAssets: { gzip: true, brotli: true },
    prerender: {
      routes: ["/"],
      // false: single-page anchor-based site, tidak perlu crawl anchor (#section)
      crawlLinks: false,
      failOnError: false,
    },
  },

  // ===== SSG karena website statis =====
  ssr: true,
  routeRules: {
    "/": { prerender: true },
  },

  // ===== Head default =====
  app: {
    head: {
      htmlAttrs: { lang: "id" },
      viewport: "width=device-width, initial-scale=1, viewport-fit=cover",
      link: [
        { rel: "icon", type: "image/x-icon", href: "/favicon.ico" },
      ],
      meta: [
        { name: "theme-color", content: "#0E0E0E" },
      ],
    },
  },
});