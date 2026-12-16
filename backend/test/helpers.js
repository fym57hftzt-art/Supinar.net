'use strict';
const http = require('http');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { load } = require('../src/config');
const { createApp } = require('../src/app');
const { FIELDS } = require('../src/prompts/furips');

// Servidor falso que imita a la API de Anthropic.
async function startMockAnthropic(script) {
  const state = { calls: [] };
  const server = http.createServer((req, res) => {
    const chunks = [];
    req.on('data', (c) => chunks.push(c));
    req.on('end', () => {
      const body = JSON.parse(Buffer.concat(chunks).toString() || '{}');
      state.calls.push({ headers: req.headers, body, url: req.url });
      const r = script(state.calls.length, body) || {};
      res.writeHead(r.status || 200, { 'content-type': 'application/json' });
      res.end(typeof r.raw === 'string' ? r.raw : JSON.stringify(r.json));
    });
  });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  state.url = `http://127.0.0.1:${server.address().port}`;
  state.close = () => new Promise((r) => server.close(r));
  return state;
}

const modelReply = (text) => ({ json: { content: [{ type: 'text', text }], usage: { input_tokens: 11, output_tokens: 22 } } });

// Arranca la app real del backend en un puerto libre.
async function startApp(envOverrides = {}, opts = {}) {
  const cfg = load({
    ANTHROPIC_API_KEY: 'sk-ant-test-key',
    ANTHROPIC_RETRY_DELAY_MS: '5',
    ...envOverrides
  });
  const app = createApp(cfg, opts);
  const server = http.createServer(app);
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const base = `http://127.0.0.1:${server.address().port}`;
  return { base, cfg, close: () => { app.close(); return new Promise((r) => { server.closeAllConnections?.(); server.close(r); }); } };
}

// Archivos de prueba con los bytes iniciales reales de cada formato
const PNG = Buffer.concat([Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]), Buffer.alloc(200, 1)]);
const JPG = Buffer.concat([Buffer.from([0xff, 0xd8, 0xff, 0xe0]), Buffer.alloc(200, 2)]);
const PDF = Buffer.concat([Buffer.from('%PDF-1.7\n'), Buffer.alloc(200, 3)]);
const b64 = (buf) => buf.toString('base64');

async function post(base, body, headers = {}) {
  const r = await fetch(`${base}/api/extraer`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', ...headers },
    body: typeof body === 'string' ? body : JSON.stringify(body)
  });
  let json = null; try { json = await r.json(); } catch (_) { /* */ }
  return { status: r.status, json, headers: r.headers };
}

function tmpFrontend() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'front-'));
  fs.writeFileSync(path.join(dir, 'index.html'), '<h1>hola</h1>');
  fs.mkdirSync(path.join(dir, 'js'));
  fs.writeFileSync(path.join(dir, 'js', 'a.js'), 'console.log(1)');
  fs.writeFileSync(path.join(path.dirname(dir), 'secreto.txt'), 'NO DEBE SALIR');
  return dir;
}

module.exports = { startMockAnthropic, modelReply, startApp, PNG, JPG, PDF, b64, post, tmpFrontend, FIELDS };
