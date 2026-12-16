'use strict';

// ¿Se permite este origen?  (mismo dominio, ALLOWED_ORIGINS, o cualquiera en desarrollo si no hay lista)
function isOriginAllowed(origin, req, cfg) {
  if (!origin) return true; // curl, health checks, navegadores en mismo origen sin cabecera
  const norm = origin.replace(/\/+$/, '');
  if (cfg.allowedOrigins.includes('*') || cfg.allowedOrigins.includes(norm)) return true;
  try {
    const host = req.headers['x-forwarded-host'] && cfg.trustProxyHops ? req.headers['x-forwarded-host'] : req.headers.host;
    if (host && new URL(norm).host === String(host).split(',')[0].trim()) return true; // frontend servido por este mismo backend
  } catch (_) { /* origen mal formado */ }
  if (!cfg.isProd && cfg.allowedOrigins.length === 0) return true;
  return false;
}

function setCorsHeaders(res, origin) {
  res.setHeader('Access-Control-Allow-Origin', origin);
  res.setHeader('Vary', 'Origin');
}

module.exports = { isOriginAllowed, setCorsHeaders };
