'use strict';
const fs = require('fs');
const path = require('path');

const toInt = (v, d) => {
  const n = parseInt(v, 10);
  return Number.isFinite(n) && n > 0 ? n : d;
};

// Carga backend/.env si existe (Node >= 20.12). Las variables reales del sistema tienen prioridad.
function loadDotEnv() {
  const file = path.resolve(__dirname, '../.env');
  if (fs.existsSync(file) && typeof process.loadEnvFile === 'function') {
    try { process.loadEnvFile(file); } catch (e) { console.warn('[aviso] No se pudo leer .env:', e.message); }
  }
}

function load(env = process.env) {
  const nodeEnv = env.NODE_ENV || 'development';
  const tp = (env.TRUST_PROXY || '').trim();
  return {
    env: nodeEnv,
    isProd: nodeEnv === 'production',
    port: toInt(env.PORT, 3000),
    anthropic: {
      apiKey: (env.ANTHROPIC_API_KEY || '').trim(),
      model: env.ANTHROPIC_MODEL || 'claude-sonnet-4-6',
      baseUrl: (env.ANTHROPIC_API_URL || 'https://api.anthropic.com').replace(/\/+$/, ''),
      maxTokens: toInt(env.ANTHROPIC_MAX_TOKENS, 2000),
      timeoutMs: toInt(env.ANTHROPIC_TIMEOUT_MS, 60000),
      maxRetries: Number.isFinite(parseInt(env.ANTHROPIC_MAX_RETRIES, 10)) ? parseInt(env.ANTHROPIC_MAX_RETRIES, 10) : 2,
      retryDelayMs: toInt(env.ANTHROPIC_RETRY_DELAY_MS, 800)
    },
    accessToken: (env.APP_ACCESS_TOKEN || '').trim(),
    allowedOrigins: (env.ALLOWED_ORIGINS || '').split(',').map((s) => s.trim().replace(/\/+$/, '')).filter(Boolean),
    maxFileMb: toInt(env.MAX_FILE_MB, 10),
    maxImageMb: 5, // límite de la API de IA para imágenes
    rateLimitPerMin: toInt(env.RATE_LIMIT_PER_MIN, 20),
    trustProxyHops: tp === '' || tp === '0' || tp === 'false' ? 0 : toInt(tp, 1), // nº de proxies de confianza delante
    serveFrontend: env.SERVE_FRONTEND !== 'false'
  };
}

module.exports = { load, loadDotEnv };
