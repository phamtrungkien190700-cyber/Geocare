import assert from 'node:assert/strict';
import { once } from 'node:events';
import { test } from 'node:test';
import { createApp } from '../src/app.js';
import { createHealthModel } from '../src/models/health.model.js';

async function startApp(t, pool) {
  const app = createApp({ healthModel: createHealthModel(pool) });
  const server = app.listen(0, '127.0.0.1');
  t.after(() => new Promise((resolve, reject) => {
    server.close((error) => error ? reject(error) : resolve());
  }));
  await once(server, 'listening');
  return `http://127.0.0.1:${server.address().port}`;
}

test('process liveness does not call MySQL', async (t) => {
  let probes = 0;
  const base = await startApp(t, { query: async () => { probes += 1; } });
  const response = await fetch(`${base}/api/health`);

  assert.equal(response.status, 200);
  assert.equal(response.headers.get('cache-control'), 'no-store');
  assert.deepEqual(await response.json(), { status: 'ok' });
  assert.equal(probes, 0);
});

test('database readiness executes a bounded MySQL probe', async (t) => {
  let queryOptions;
  const base = await startApp(t, { query: async (options) => { queryOptions = options; } });
  const response = await fetch(`${base}/api/health/database`);

  assert.equal(response.status, 200);
  assert.equal(response.headers.get('cache-control'), 'no-store');
  assert.deepEqual(await response.json(), { status: 'ok' });
  assert.deepEqual(queryOptions, { sql: 'SELECT 1', timeout: 2_000 });
});

test('database readiness returns 503 for a rejected probe without leaking error details', async (t) => {
  const pool = { query: async () => { throw new Error('SENSITIVE_DATABASE_DETAILS'); } };
  const base = await startApp(t, pool);
  const response = await fetch(`${base}/api/health/database`);

  assert.equal(response.status, 503);
  assert.deepEqual(await response.json(), { status: 'error' });
});

test('database readiness returns 503 while missing configuration', async (t) => {
  const base = await startApp(t, null);
  const response = await fetch(`${base}/api/health/database`);

  assert.equal(response.status, 503);
  assert.deepEqual(await response.json(), { status: 'error' });
});

test('unknown endpoints receive a JSON 404', async (t) => {
  const base = await startApp(t, null);
  const response = await fetch(`${base}/api/missing`);

  assert.equal(response.status, 404);
  assert.deepEqual(await response.json(), {
    error: { code: 'NOT_FOUND', message: 'Endpoint not found.' },
  });
});

test('malformed JSON receives a sanitized JSON 400', async (t) => {
  const base = await startApp(t, null);
  const response = await fetch(`${base}/api/health`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: '{"password":"SENSITIVE_REQUEST_PAYLOAD"',
  });

  assert.equal(response.status, 400);
  assert.deepEqual(await response.json(), {
    error: { code: 'INVALID_REQUEST', message: 'Invalid request.' },
  });
});
