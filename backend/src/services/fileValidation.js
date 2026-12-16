'use strict';
const { AppError } = require('../errors');

const ALLOWED = new Set(['image/jpeg', 'image/png', 'image/gif', 'image/webp', 'application/pdf']);

// Detecta el tipo REAL del archivo por sus primeros bytes (no confía en lo que diga el cliente).
function detectMime(buf) {
  if (buf.length < 12) return null;
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return 'image/jpeg';
  if (buf.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return 'image/png';
  if (buf.subarray(0, 4).toString('ascii') === 'GIF8') return 'image/gif';
  if (buf.subarray(0, 4).toString('ascii') === 'RIFF' && buf.subarray(8, 12).toString('ascii') === 'WEBP') return 'image/webp';
  if (buf.subarray(0, 5).toString('ascii') === '%PDF-') return 'application/pdf';
  return null;
}

function validateUpload(body, { maxFileMb, maxImageMb }) {
  const b = body || {};
  if (typeof b.archivoBase64 !== 'string' || b.archivoBase64.length === 0) {
    throw new AppError(400, 'NO_FILE', 'No se recibió ningún archivo.');
  }

  // Acepta tanto base64 puro como un data URL ("data:image/png;base64,....")
  let b64 = b.archivoBase64;
  const m = /^data:[^;,]+;base64,/.exec(b64);
  if (m) b64 = b64.slice(m[0].length);
  b64 = b64.replace(/\s+/g, '');

  if (!/^[A-Za-z0-9+/]+={0,2}$/.test(b64) || b64.length % 4 === 1) {
    throw new AppError(400, 'BAD_BASE64', 'El archivo está dañado o no se codificó correctamente.');
  }

  const padding = b64.endsWith('==') ? 2 : b64.endsWith('=') ? 1 : 0;
  const bytes = Math.floor((b64.length * 3) / 4) - padding;

  const head = Buffer.from(b64.slice(0, 64), 'base64');
  const mime = detectMime(head);
  if (!mime || !ALLOWED.has(mime)) {
    throw new AppError(415, 'UNSUPPORTED_TYPE', 'Formato no soportado. Sube un PDF o una imagen JPG, PNG, WEBP o GIF.');
  }

  const limitMb = mime === 'application/pdf' ? maxFileMb : Math.min(maxFileMb, maxImageMb);
  if (bytes > limitMb * 1024 * 1024) {
    const hint = mime === 'application/pdf' ? '' : ' Reduce la resolución de la imagen o sube el documento en PDF.';
    throw new AppError(413, 'FILE_TOO_LARGE', `El archivo supera el máximo de ${limitMb} MB.${hint}`);
  }

  return { base64: b64, mime, bytes };
}

module.exports = { validateUpload, detectMime, ALLOWED };
