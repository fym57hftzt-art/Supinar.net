'use strict';
const http = require('http');
const { load, loadDotEnv } = require('./config');

loadDotEnv();
const config = load();
const { createApp } = require('./app');

if (!config.anthropic.apiKey) {
  console.warn('[aviso] ANTHROPIC_API_KEY no está definida: /api/extraer responderá 503 hasta configurarla.');
}
if (config.isProd && !config.accessToken) {
  console.warn('[aviso] APP_ACCESS_TOKEN no está definido: cualquiera que conozca la URL podría gastar tu saldo de IA.');
}
if (config.isProd && config.allowedOrigins.length === 0) {
  console.warn('[aviso] ALLOWED_ORIGINS está vacío: solo se aceptarán peticiones del mismo dominio.');
}

const app = createApp(config);
const server = http.createServer(app);
server.requestTimeout = 120000;
server.headersTimeout = 20000;
server.listen(config.port, () => {
  console.log(`FURIPS backend escuchando en http://localhost:${config.port} (modelo: ${config.anthropic.model})`);
});

function shutdown(signal) {
  console.log(`${signal} recibido, cerrando…`);
  app.close();
  server.close(() => process.exit(0));
  setTimeout(() => process.exit(1), 10000).unref();
}
process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));
