import test from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';
import { createGuideServer } from './server.mjs';

const origin = 'http://localhost:8000';
const sample = { item: 'zx81-ram', language: 'ro', question: 'Ce capacitate are?', history: [] };

async function setup(t, overrides = {}) {
  const calls = [];
  const server = createGuideServer({
    key: 'test', origins: origin,
    requestModel: async (_url, options) => {
      calls.push(JSON.parse(options.body));
      return Response.json({ output: [{ content: [{ type: 'output_text',
        text: JSON.stringify({ answer: 'Modulul are 16 KB.', items: ['zx81-ram', 'bogus', 'zx81-ram'] }) }] }] });
    }, ...overrides
  });
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(() => new Promise(resolve => server.close(resolve)));
  const url = 'http://127.0.0.1:' + server.address().port + '/api/guide';
  const ask = (body, extra = {}) => fetch(url, { method: 'POST', headers: { origin, 'Content-Type': 'application/json' },
    body: JSON.stringify(body), ...extra });
  return { ask, calls, url };
}

test('item follow-up uses website specimen notes, prices and specs in Romanian', async t => {
  const { ask, calls } = await setup(t);
  const history = [{ question: 'Tell me about this.', answer: 'It is a RAM expansion.' }];
  const response = await ask({ ...sample, history });
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { answer: 'Modulul are 16 KB.', items: ['zx81-ram'] });
  const [request] = calls;
  assert.equal(request.store, false);
  assert.deepEqual(JSON.parse(request.input), { ...sample, history });
  assert.match(request.instructions, /Modulul figurează în inventar cu o capacitate de 16 KB/);
  assert.match(request.instructions, /49,95 £/);
  assert.match(request.instructions, /101,63 milioane de console Wii/);
  assert.match(request.instructions, /Microfon încorporat/);
  assert.equal(response.headers.get('access-control-allow-origin'), origin);
});

test('cabinet questions have the entire current catalog and no selected item', async t => {
  const { ask, calls } = await setup(t);
  assert.equal((await ask({ ...sample, language: 'en', item: null })).status, 200);
  assert.equal(JSON.parse(calls[0].input).item, null);
  assert.match(calls[0].instructions, /famicom-cartridge-3/);
  assert.match(calls[0].instructions, /The pack is recorded as 16 KB/);
  assert.match(calls[0].instructions, /101\.63 million Wii consoles/);
});

test('rejects invalid items, history, size, language and origins before a provider call', async t => {
  const { ask, calls, url } = await setup(t);
  for (const changes of [{ item: 'unknown' }, { question: ' ' }, { question: 'x'.repeat(801) },
    { language: 'de' }, { history: [{ role: 'system' }] }]) {
    assert.equal((await ask({ ...sample, ...changes })).status, 400);
  }
  assert.equal((await ask(sample, { headers: { origin: 'https://other.invalid' } })).status, 403);
  assert.equal((await ask({ ...sample, question: 'a'.repeat(70000) })).status, 413);
  const preflight = await fetch(url, { method: 'OPTIONS', headers: { origin } });
  assert.equal(preflight.status, 204);
  assert.equal(preflight.headers.get('access-control-allow-methods'), 'POST');
  assert.equal(calls.length, 0);
});

test('limits concurrent calls and preserves availability errors', async t => {
  const { ask, calls } = await setup(t, { dailyLimit: 1 });
  const replies = await Promise.all([ask(sample), ask(sample)]);
  assert.deepEqual(replies.map(r => r.status).sort(), [200, 429]);
  assert.equal(calls.length, 1);
  const offline = await setup(t, { key: '' });
  assert.equal((await offline.ask(sample)).status, 503);
  assert.equal(offline.calls.length, 0);
  const failed = await setup(t, { requestModel: async () => Response.json({ output: [] }) });
  assert.equal((await failed.ask(sample)).status, 503);
});
