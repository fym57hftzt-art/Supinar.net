'use strict';
const fs = require('fs');
const path = require('path');

const MIME = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp',
  '.gif': 'image/gif', '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.txt': 'text/plain; charset=utf-8'
};

// Sirve archivos estáticos de `root` con protección contra path traversal.
function serveStatic(req, res, pathname, root, cacheControl) {
  if (req.method !== 'GET' && req.method !== 'HEAD') return false;
  let rel;
  try { rel = decodeURIComponent(pathname); } catch (_) { return notFound(res); }
  if (rel.includes('\0')) return notFound(res);
  if (rel.endsWith('/')) rel += 'index.html';

  const rootResolved = path.resolve(root);
  const file = path.resolve(rootResolved, '.' + path.posix.normalize('/' + rel));
  if (file !== rootResolved && !file.startsWith(rootResolved + path.sep)) return notFound(res);

  let st;
  try { st = fs.statSync(file); } catch (_) { return notFound(res); }
  if (!st.isFile()) return notFound(res);

  res.writeHead(200, {
    'Content-Type': MIME[path.extname(file).toLowerCase()] || 'application/octet-stream',
    'Content-Length': st.size,
    'Cache-Control': cacheControl
  });
  if (req.method === 'HEAD') { res.end(); return true; }
  fs.createReadStream(file).on('error', () => res.destroy()).pipe(res);
  return true;
}

function notFound(res) {
  const body = 'No encontrado';
  res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8', 'Content-Length': Buffer.byteLength(body) });
  res.end(body);
  return true;
}

module.exports = { serveStatic };
