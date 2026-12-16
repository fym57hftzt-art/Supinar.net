'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { startMockAnthropic, modelReply, startApp, PNG, JPG, PDF, b64, post, tmpFrontend, FIELDS } = require('./helpers');
const { PROMPT } = require('../src/prompts/furips');

test('el prompt menciona todos los campos que el backend acepta', () => {
  assert.equal(FIELDS.length, 89);
  for (const f of FIELDS) assert.ok(PROMPT.includes(`"${f}"`), f);
});

test('GET /api/health informa estado sin exponer secretos', async () => {
  const app = await startApp({ APP_ACCESS_TOKEN: 'abc' });
  const r = await fetch(`${app.base}/api/health`);
  const j = await r.json();
  assert.equal(r.status, 200);
  assert.deepEqual([j.ok, j.requiresAccessCode, j.aiConfigured], [true, true, true]);
  assert.ok(!JSON.stringify(j).includes('sk-ant'));
  assert.equal(r.headers.get('x-content-type-options'), 'nosniff');
  await app.close();
});

test('extracción exitosa: limpia JSON, descarta campos extra y fuerza texto', async () => {
  const up = await startMockAnthropic(() => modelReply(
    'Aquí está:\n```json\n{"v-a1":" PEREZ ","v-nd":1234567,"ev-fec":"2026-03-01","v-a2":null,"v-n1":{"x":1},"campo-inventado":"hack"}\n```\nListo.'));
  const app = await startApp({ ANTHROPIC_API_URL: up.url, ANTHROPIC_MODEL: 'modelo-x' });
  const r = await post(app.base, { archivoBase64: b64(JPG), archivoMime: 'image/jpeg' });
  assert.equal(r.status, 200);
  assert.equal(r.json.ok, true);
  assert.equal(r.json.datos['v-a1'], 'PEREZ');
  assert.equal(r.json.datos['v-nd'], '1234567');
  assert.equal(r.json.datos['v-a2'], '');
  assert.equal(r.json.datos['v-n1'], '');
  assert.equal(r.json.datos['ev-fec'], '2026-03-01');
  assert.ok(!('campo-inventado' in r.json.datos));
  assert.equal(Object.keys(r.json.datos).length, 89);
  assert.deepEqual(r.json.usage, { input_tokens: 11, output_tokens: 22 });
  // lo que recibió "Anthropic"
  const c = up.calls[0];
  assert.equal(c.url, '/v1/messages');
  assert.equal(c.headers['x-api-key'], 'sk-ant-test-key');
  assert.equal(c.headers['anthropic-version'], '2023-06-01');
  assert.equal(c.body.model, 'modelo-x');
  assert.equal(c.body.messages[0].content[0].type, 'image');
  assert.equal(c.body.messages[0].content[0].source.media_type, 'image/jpeg');
  await app.close(); await up.close();
});

test('PDF se envía como bloque document; el tipo real manda sobre el declarado', async () => {
  const up = await startMockAnthropic(() => modelReply('{}'));
  const app = await startApp({ ANTHROPIC_API_URL: up.url });
  const r = await post(app.base, { archivoBase64: 'data:application/octet-stream;base64,' + b64(PDF), archivoMime: 'image/jpeg' });
  assert.equal(r.status, 200);
  assert.equal(up.calls[0].body.messages[0].content[0].type, 'document');
  await app.close(); await up.close();
});

test('validación de archivos', async () => {
  const app = await startApp({ MAX_FILE_MB: '1' });
  let r = await post(app.base, {});
  assert.deepEqual([r.status, r.json.code], [400, 'NO_FILE']);
  r = await post(app.base, { archivoBase64: '%%%no-es-base64%%%' });
  assert.deepEqual([r.status, r.json.code], [400, 'BAD_BASE64']);
  r = await post(app.base, { archivoBase64: b64(Buffer.from('MZ ejecutable malicioso........')), archivoMime: 'image/png' });
  assert.deepEqual([r.status, r.json.code], [415, 'UNSUPPORTED_TYPE']);
  r = await post(app.base, '{json roto');
  assert.deepEqual([r.status, r.json.code], [400, 'BAD_JSON']);
  const grande = Buffer.concat([PNG, Buffer.alloc(1.2 * 1024 * 1024, 7)]);
  r = await post(app.base, { archivoBase64: b64(grande) });
  assert.deepEqual([r.status, r.json.code], [413, 'FILE_TOO_LARGE']);
  const enorme = JSON.stringify({ archivoBase64: 'A'.repeat(6 * 1024 * 1024) });
  r = await post(app.base, enorme);
  assert.equal(r.status, 413);
  await app.close();
});

test('código de acceso: se exige antes de gastar IA', async () => {
  const up = await startMockAnthropic(() => modelReply('{}'));
  const app = await startApp({ ANTHROPIC_API_URL: up.url, APP_ACCESS_TOKEN: 'secreto123' });
  const body = { archivoBase64: b64(PNG) };
  let r = await post(app.base, body);
  assert.deepEqual([r.status, r.json.code], [401, 'BAD_ACCESS_CODE']);
  r = await post(app.base, body, { 'x-access-token': 'incorrecto' });
  assert.equal(r.status, 401);
  assert.equal(up.calls.length, 0);
  r = await post(app.base, body, { 'x-access-token': 'secreto123' });
  assert.equal(r.status, 200);
  assert.equal(up.calls.length, 1);
  await app.close(); await up.close();
});

test('reintenta ante saturación (429) y luego tiene éxito', async () => {
  const up = await startMockAnthropic((n) => (n === 1 ? { status: 429, json: { error: { message: 'rate' } } } : modelReply('{"v-a1":"OK"}')));
  const app = await startApp({ ANTHROPIC_API_URL: up.url });
  const r = await post(app.base, { archivoBase64: b64(PNG) });
  assert.equal(r.status, 200);
  assert.equal(r.json.datos['v-a1'], 'OK');
  assert.equal(up.calls.length, 2);
  await app.close(); await up.close();
});

test('saturación persistente -> 503 con mensaje amable y Retry-After', async () => {
  const up = await startMockAnthropic(() => ({ status: 529, json: { error: { message: 'overloaded' } } }));
  const app = await startApp({ ANTHROPIC_API_URL: up.url, ANTHROPIC_MAX_RETRIES: '1' });
  const r = await post(app.base, { archivoBase64: b64(PNG) });
  assert.deepEqual([r.status, r.json.code], [503, 'AI_BUSY']);
  assert.equal(r.headers.get('retry-after'), '10');
  assert.equal(up.calls.length, 2);
  await app.close(); await up.close();
});

test('clave de IA inválida -> 502 sin filtrar detalles ni la clave', async () => {
  const up = await startMockAnthropic(() => ({ status: 401, json: { error: { message: 'invalid x-api-key sk-ant-test-key' } } }));
  const app = await startApp({ ANTHROPIC_API_URL: up.url });
  const orig = console.error; console.error = () => {};
  const r = await post(app.base, { archivoBase64: b64(PNG) });
  console.error = orig;
  assert.deepEqual([r.status, r.json.code], [502, 'AI_AUTH']);
  assert.ok(!JSON.stringify(r.json).includes('sk-ant'));
  assert.equal(up.calls.length, 1); // 401 no se reintenta
  await app.close(); await up.close();
});

test('archivo rechazado por la IA (400) -> 422 y respuesta no-JSON -> 422', async () => {
  let up = await startMockAnthropic(() => ({ status: 400, json: { error: { message: 'bad pdf' } } }));
  let app = await startApp({ ANTHROPIC_API_URL: up.url });
  const orig = console.error; console.error = () => {};
  let r = await post(app.base, { archivoBase64: b64(PDF) });
  assert.deepEqual([r.status, r.json.code], [422, 'AI_REJECTED']);
  await app.close(); await up.close();

  up = await startMockAnthropic(() => modelReply('Lo siento, no puedo leer eso.'));
  app = await startApp({ ANTHROPIC_API_URL: up.url });
  r = await post(app.base, { archivoBase64: b64(PNG) });
  console.error = orig;
  assert.deepEqual([r.status, r.json.code], [422, 'UNPARSEABLE']);
  await app.close(); await up.close();
});

test('timeout de la IA -> 504', async () => {
  const up = await startMockAnthropic(() => new Promise(() => {})); // nunca responde
  const hang = require('http').createServer(() => {});
  await new Promise((r) => hang.listen(0, '127.0.0.1', r));
  const app = await startApp({ ANTHROPIC_API_URL: `http://127.0.0.1:${hang.address().port}`, ANTHROPIC_TIMEOUT_MS: '150', ANTHROPIC_MAX_RETRIES: '1' });
  const orig = console.error; console.error = () => {};
  const r = await post(app.base, { archivoBase64: b64(PNG) });
  console.error = orig;
  assert.deepEqual([r.status, r.json.code], [504, 'AI_TIMEOUT']);
  await app.close(); await up.close(); hang.closeAllConnections(); await new Promise((r) => hang.close(r));
});

test('sin ANTHROPIC_API_KEY -> 503 claro', async () => {
  const app = await startApp({ ANTHROPIC_API_KEY: '' });
  const h = await (await fetch(`${app.base}/api/health`)).json();
  assert.equal(h.aiConfigured, false);
  const r = await post(app.base, { archivoBase64: b64(PNG) });
  assert.deepEqual([r.status, r.json.code], [503, 'AI_NOT_CONFIGURED']);
  await app.close();
});

test('límite de solicitudes por minuto', async () => {
  const up = await startMockAnthropic(() => modelReply('{}'));
  const app = await startApp({ ANTHROPIC_API_URL: up.url, RATE_LIMIT_PER_MIN: '2' });
  const body = { archivoBase64: b64(PNG) };
  assert.equal((await post(app.base, body)).status, 200);
  assert.equal((await post(app.base, body)).status, 200);
  const r = await post(app.base, body);
  assert.deepEqual([r.status, r.json.code], [429, 'RATE_LIMIT']);
  assert.ok(Number(r.headers.get('retry-after')) > 0);
  await app.close(); await up.close();
});

test('CORS: permite el origen configurado, bloquea los demás y acepta el mismo dominio', async () => {
  const app = await startApp({ NODE_ENV: 'production', ALLOWED_ORIGINS: 'https://clinica.github.io/' });
  const pre = (origin) => fetch(`${app.base}/api/extraer`, { method: 'OPTIONS', headers: { origin, 'access-control-request-method': 'POST', 'access-control-request-headers': 'content-type,x-access-token' } });
  let r = await pre('https://clinica.github.io');
  assert.equal(r.status, 204);
  assert.equal(r.headers.get('access-control-allow-origin'), 'https://clinica.github.io');
  assert.match(r.headers.get('access-control-allow-headers'), /x-access-token/i);
  r = await pre('https://malo.example');
  assert.equal(r.status, 403);
  assert.equal(r.headers.get('access-control-allow-origin'), null);
  // mismo dominio (frontend servido por el propio backend): el navegador envía Origin igual al Host
  r = await fetch(`${app.base}/api/health`, { headers: { origin: app.base } });
  assert.equal(r.status, 200);
  await app.close();
});

test('frontend estático: sirve archivos, bloquea path traversal y 404', async () => {
  const dir = tmpFrontend();
  const app = await startApp({}, { frontendDir: dir });
  let r = await fetch(`${app.base}/`);
  assert.equal(r.status, 200);
  assert.match(r.headers.get('content-type'), /text\/html/);
  assert.equal(await r.text(), '<h1>hola</h1>');
  r = await fetch(`${app.base}/js/a.js`);
  assert.match(r.headers.get('content-type'), /javascript/);
  for (const p of ['/..%2fsecreto.txt', '/%2e%2e/secreto.txt', '/js/..%2f..%2fsecreto.txt', '/%00']) {
    r = await fetch(`${app.base}${p}`);
    assert.equal(r.status, 404, p);
    assert.ok(!(await r.text()).includes('NO DEBE SALIR'));
  }
  r = await fetch(`${app.base}/no-existe.png`);
  assert.equal(r.status, 404);
  r = await fetch(`${app.base}/api/otra-cosa`);
  assert.deepEqual([r.status, (await r.json()).code], [404, 'NOT_FOUND']);
  await app.close();
});

test('SERVE_FRONTEND=false no expone archivos', async () => {
  const app = await startApp({ SERVE_FRONTEND: 'false' }, { frontendDir: tmpFrontend() });
  assert.equal((await fetch(`${app.base}/`)).status, 404);
  await app.close();
});
