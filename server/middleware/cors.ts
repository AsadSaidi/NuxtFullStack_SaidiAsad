// server/middleware/cors.ts
// Necesario para que el frontend Quasar (puerto 9000) pueda hablar
// con el backend Nuxt (puerto 3000) enviando cookies de sesión.

export default defineEventHandler((event) => {
  const origin = getRequestHeader(event, "origin") || "";

  // Orígenes permitidos: desarrollo local (Quasar dev server)
  const allowed = [
    "http://localhost:9000",
    "http://localhost:8080",
    "http://127.0.0.1:9000",
  ];

  if (allowed.includes(origin)) {
    setResponseHeaders(event, {
      "Access-Control-Allow-Origin": origin,
      "Access-Control-Allow-Credentials": "true",
      "Access-Control-Allow-Methods": "GET,POST,PUT,DELETE,OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, Authorization",
    });
  }

  // Responde inmediatamente a las peticiones preflight OPTIONS
  if (event.method === "OPTIONS") {
    event.node.res.statusCode = 204;
    event.node.res.end();
  }
});