'use strict';
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');
const { AppError } = require('./errors');
const { sendJson, readJsonBody, clientIp } = require('./http/utils');
const { createRateLimiter } = require('./http/rateLimiter');
const { isOriginAllowed, setCorsHeaders } = require('./http/cors');
const { serveStatic } = require('./http/static');
const { validateUpload } = require('./services/fileValidation');
const { createAnthropicService } = require('./services/anthropic');
const pkg = require('../package.json');

const digest = (s) => crypto.createHash('sha256').update(String(s)).digest();

// Devuelve un manejador (req, res) listo para http.createServer().
function createApp(cfg, { aiService, frontendDir } = {}) {
  const ai = aiService || createAnthropicService(cfg.anthropic);
  const limiter = createRateLimiter({ windowMs: 60 * 1000, limit: cfg.rateLimitPerMin });
  const bodyLimit = (Math.ceil(cfg.maxFileMb * 1.4) + 1) * 1024 * 1024; // base64 pesa ~33 % más
  const staticRoot = frontendDir || path.resolve(__dirname, '../../frontend');
  const canServeFront = cfg.serveFrontend && fs.existsSync(path.join(staticRoot, 'index.html'));

  function securityHeaders(res) {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'SAMEORIGIN');
    res.setHeader('Referrer-Policy', 'no-referrer');
    res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin');
    if (cfg.isProd) res.setHeader('Strict-Transport-Security', 'max-age=15552000; includeSubDomains');
  }

  function checkAccess(req) {
    if (!cfg.accessToken) return;
    const sent = req.headers['x-access-token'];
    if (!sent || !crypto.timingSafeEqual(digest(sent), digest(cfg.accessToken))) {
      throw new AppError(401, 'BAD_ACCESS_CODE', 'Código de acceso incorrecto.');
    }
  }

  function sendError(req, res, err) {
    let status = 500, code = 'INTERNAL', message = 'Error interno del servidor.';
    if (err instanceof AppError) { status = err.status; code = err.code; message = err.publicMessage; }
    if (status >= 500 || err.detail) {
      // Se registra el detalle técnico, nunca el contenido del archivo ni la API key.
      const info = err.detail || (err instanceof AppError ? err.publicMessage : err.stack || err.message);
      console.error(`[error] ${req.method} ${req.url.split('?')[0]} -> ${status} ${code}`, info);
    }
    if (err.retryable && status === 503) res.setHeader('Retry-After', '10');
    if (!res.headersSent) sendJson(res, status, { ok: false, error: message, code });
    else res.end();
  }

  async function handleApi(req, res, pathname) {
    // ---- CORS ----
    const origin = req.headers.origin;
    if (!isOriginAllowed(origin, req, cfg)) {
      req.resume();
      throw new AppError(403, 'CORS', 'Origen no autorizado.');
    }
    if (origin) setCorsHeaders(res, origin);
    if (req.method === 'OPTIONS') {
      res.writeHead(204, {
        'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, x-access-token',
        'Access-Control-Max-Age': '86400'
      });
      return res.end();
    }

    // ---- Rutas ----
    if (pathname === '/api/health') {
      if (req.method !== 'GET') throw new AppError(405, 'METHOD', 'Método no permitido.');
      return sendJson(res, 200, {
        ok: true,
        service: 'furips-backend',
        version: pkg.version,
        requiresAccessCode: Boolean(cfg.accessToken),
        aiConfigured: Boolean(cfg.anthropic.apiKey),
        maxFileMb: cfg.maxFileMb
      });
    }

    if (pathname === '/api/extraer') {
      if (req.method !== 'POST') throw new AppError(405, 'METHOD', 'Método no permitido.');

      // 1) límite de solicitudes  2) código de acceso  (antes de leer el cuerpo, que puede pesar varios MB)
      const rl = limiter.take(clientIp(req, cfg.trustProxyHops));
      res.setHeader('RateLimit-Limit', String(rl.limit));
      res.setHeader('RateLimit-Remaining', String(rl.remaining));
      if (!rl.allowed) {
        req.resume();
        res.setHeader('Retry-After', String(rl.retryAfterSec));
        throw new AppError(429, 'RATE_LIMIT', 'Demasiadas solicitudes. Espera un minuto e intenta de nuevo.');
      }
      try { checkAccess(req); } catch (e) { req.resume(); throw e; }

      // 3) cuerpo -> validación -> IA
      const body = await readJsonBody(req, bodyLimit);
      const file = validateUpload(body, cfg);
      const { datos, usage } = await ai.extractFuripsData(file);
      return sendJson(res, 200, { ok: true, datos, usage });
    }

    req.resume();
    throw new AppError(404, 'NOT_FOUND', 'Ruta no encontrada.');
  }

  const handler = async (req, res) => {
    const t0 = Date.now();
    const { pathname } = new URL(req.url, 'http://localhost');
    res.on('finish', () => {
      if (pathname !== '/api/health') console.log(`${new Date().toISOString()} ${req.method} ${pathname} ${res.statusCode} ${Date.now() - t0}ms`);
    });
    securityHeaders(res);
    try {
      if (pathname === '/api' || pathname.startsWith('/api/')) return await handleApi(req, res, pathname);
      if (canServeFront && serveStatic(req, res, pathname, staticRoot, cfg.isProd ? 'public, max-age=3600' : 'no-cache')) return undefined;
      throw new AppError(404, 'NOT_FOUND', 'Ruta no encontrada.');
    } catch (err) {
      return sendError(req, res, err);
    }
  };
  handler.close = () => limiter.stop();
  return handler;
}

module.exports = { createApp };
