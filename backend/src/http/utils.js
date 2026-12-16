'use strict';
const { AppError } = require('../errors');

function sendJson(res, status, obj, headers = {}) {
  const body = JSON.stringify(obj);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
    'Cache-Control': 'no-store',
    ...headers
  });
  res.end(body);
}

// Lee y parsea el cuerpo JSON respetando un límite de bytes.
function readJsonBody(req, limitBytes) {
  return new Promise((resolve, reject) => {
    const declared = parseInt(req.headers['content-length'] || '0', 10);
    const tooBig = () => new AppError(413, 'FILE_TOO_LARGE', 'El archivo es demasiado grande.');
    if (declared > limitBytes) { req.resume(); return reject(tooBig()); }

    const chunks = [];
    let total = 0;
    let done = false;
    req.on('data', (c) => {
      if (done) return;
      total += c.length;
      if (total > limitBytes) { done = true; chunks.length = 0; req.resume(); return reject(tooBig()); }
      chunks.push(c);
    });
    req.on('end', () => {
      if (done) return;
      done = true;
      try {
        const txt = Buffer.concat(chunks).toString('utf8');
        resolve(txt ? JSON.parse(txt) : {});
      } catch (_) {
        reject(new AppError(400, 'BAD_JSON', 'La solicitud no tiene un formato válido.'));
      }
    });
    req.on('error', () => { if (!done) { done = true; reject(new AppError(400, 'BAD_REQUEST', 'No se pudo leer la solicitud.')); } });
  });
}

// IP del cliente. Solo se confía en X-Forwarded-For si hay proxies de confianza configurados.
function clientIp(req, trustProxyHops) {
  const direct = req.socket.remoteAddress || 'unknown';
  if (!trustProxyHops) return direct;
  const xff = String(req.headers['x-forwarded-for'] || '').split(',').map((s) => s.trim()).filter(Boolean);
  if (xff.length === 0) return direct;
  return xff[Math.max(0, xff.length - trustProxyHops)];
}

module.exports = { sendJson, readJsonBody, clientIp };
