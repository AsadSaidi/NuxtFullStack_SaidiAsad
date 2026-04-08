// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2024-11-01",
  future: {
    compatibilityVersion: 4,
  },
  devtools: { enabled: true },
  modules: ["@nuxt/eslint", "@nuxt/ui", "nuxt-auth-utils"],

  // ─── CORS: permite peticiones desde el frontend Quasar ───────────────────
  routeRules: {
    "/api/**": { cors: true },
    "/auth/**": { cors: true },
  },

  // ─── Sesión: cookie SameSite=None para que funcione cross-origin ─────────
  runtimeConfig: {
    session: {
      maxAge: 60 * 60 * 24 * 7, // 7 días
      cookie: {
        sameSite: "none",
        secure: false, // En producción con HTTPS cámbialo a true
      },
    },
    oauth: {
      github: {
        clientId: "",
        clientSecret: "",
      },
    },
  },
  server: {
    host: '0.0.0.0', // escucha en todas las interfaces de red
    port: 3000
  }
});