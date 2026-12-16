'use strict';
const { AppError } = require('../errors');
const { FIELDS, PROMPT } = require('../prompts/furips');

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const RETRYABLE_STATUS = new Set([429, 500, 502, 503, 504, 529]);

// ---- Interpretación de la respuesta del modelo ----------------------------
function parseModelJson(text) {
  const clean = String(text || '').replace(/```json|```/gi, '').trim();
  try {
    return JSON.parse(clean);
  } catch (_) {
    const a = clean.indexOf('{');
    const b = clean.lastIndexOf('}');
    if (a !== -1 && b > a) {
      try { return JSON.parse(clean.slice(a, b + 1)); } catch (__) { /* cae abajo */ }
    }
  }
  throw new AppError(
    422, 'UNPARSEABLE',
    'La IA no pudo interpretar el documento. Intenta con una imagen más clara o en mayor resolución.'
  );
}

// Deja solo los campos esperados y siempre como texto.
function sanitizeFields(obj) {
  const out = {};
  const src = obj && typeof obj === 'object' && !Array.isArray(obj) ? obj : {};
  for (const key of FIELDS) {
    const v = src[key];
    out[key] = v === undefined || v === null || typeof v === 'object' ? '' : String(v).trim();
  }
  return out;
}

// ---- Llamada HTTP con timeout, reintentos y errores traducidos -------------
function buildPayload(cfg, { base64, mime }) {
  const fileBlock = mime === 'application/pdf'
    ? { type: 'document', source: { type: 'base64', media_type: 'application/pdf', data: base64 } }
    : { type: 'image', source: { type: 'base64', media_type: mime, data: base64 } };
  return {
    model: cfg.model,
    max_tokens: cfg.maxTokens,
    messages: [{ role: 'user', content: [fileBlock, { type: 'text', text: PROMPT }] }]
  };
}

function translateUpstream(status, bodyText) {
  let upstreamMsg = '';
  try { upstreamMsg = JSON.parse(bodyText).error.message; } catch (_) { upstreamMsg = String(bodyText).slice(0, 200); }
  const detail = `Anthropic ${status}: ${upstreamMsg}`;

  if (status === 401 || status === 403) {
    return new AppError(502, 'AI_AUTH', 'El servidor no tiene una clave de IA válida. Avisa al administrador.', { detail });
  }
  if (status === 429 || status === 529) {
    return new AppError(503, 'AI_BUSY', 'El servicio de IA está saturado. Espera unos segundos e intenta de nuevo.', { detail, retryable: true });
  }
  if (status === 400 || status === 413 || status === 422) {
    return new AppError(422, 'AI_REJECTED', 'La IA no pudo procesar ese archivo (¿PDF protegido, muy pesado o imagen dañada?).', { detail });
  }
  return new AppError(502, 'AI_UPSTREAM', 'El servicio de IA no respondió correctamente. Intenta de nuevo.', { detail, retryable: RETRYABLE_STATUS.has(status) });
}

function createAnthropicService(cfg) {
  async function callOnce(payload) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), cfg.timeoutMs);
    let resp;
    try {
      resp = await fetch(`${cfg.baseUrl}/v1/messages`, {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          'x-api-key': cfg.apiKey,
          'anthropic-version': '2023-06-01'
        },
        body: JSON.stringify(payload),
        signal: ctrl.signal
      });
    } catch (e) {
      if (e.name === 'AbortError') {
        throw new AppError(504, 'AI_TIMEOUT', 'La IA tardó demasiado en responder. Intenta de nuevo.', { retryable: true });
      }
      throw new AppError(502, 'AI_NETWORK', 'No se pudo contactar al servicio de IA.', { detail: e.message, retryable: true });
    } finally {
      clearTimeout(timer);
    }
    const text = await resp.text();
    if (!resp.ok) throw translateUpstream(resp.status, text);
    try { return JSON.parse(text); } catch (_) {
      throw new AppError(502, 'AI_UPSTREAM', 'Respuesta inválida del servicio de IA.', { detail: text.slice(0, 200) });
    }
  }

  async function extractFuripsData(file) {
    if (!cfg.apiKey) {
      throw new AppError(503, 'AI_NOT_CONFIGURED', 'El servidor no tiene configurada la clave de IA. Avisa al administrador.');
    }
    const payload = buildPayload(cfg, file);
    let data;
    for (let attempt = 0; ; attempt++) {
      try { data = await callOnce(payload); break; } catch (e) {
        if (!(e instanceof AppError) || !e.retryable || attempt >= cfg.maxRetries) throw e;
        await sleep(cfg.retryDelayMs * 2 ** attempt);
      }
    }
    const text = (data.content || []).filter((b) => b.type === 'text').map((b) => b.text).join('');
    const datos = sanitizeFields(parseModelJson(text));
    return {
      datos,
      usage: data.usage ? { input_tokens: data.usage.input_tokens, output_tokens: data.usage.output_tokens } : null
    };
  }

  return { extractFuripsData };
}

module.exports = { createAnthropicService, parseModelJson, sanitizeFields };
