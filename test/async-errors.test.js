import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import test from 'node:test';
import { refreshCache } from '../src/async-errors.ts';

test('refreshCache fetches the requested counter and updates only that entry', async (t) => {
  let resolveJson;
  const json = new Promise((resolve) => { resolveJson = resolve; });
  const fetch = t.mock.method(globalThis, 'fetch', async () => ({
    ok: true,
    json: () => json,
  }));
  const store = new Map([['other', 9], ['visits', 1]]);

  assert.equal(refreshCache(store, 'visits'), undefined);
  assert.equal(fetch.mock.callCount(), 1);
  assert.deepEqual(fetch.mock.calls[0].arguments, ['/api/counters/visits']);
  assert.equal(store.get('visits'), 1);

  resolveJson(0);
  await new Promise(setImmediate);
  assert.deepEqual([...store], [['other', 9], ['visits', 0]]);
});

test('refreshCache adds a missing counter after a successful response', async (t) => {
  t.mock.method(globalThis, 'fetch', async () => ({ ok: true, json: async () => 42 }));
  const store = new Map();

  refreshCache(store, 'new');
  await new Promise(setImmediate);

  assert.deepEqual([...store], [['new', 42]]);
});

// Isolate failures so an unhandled rejection is reported as a child failure,
// rather than escaping into the test runner and affecting unrelated tests.
for (const scenario of ['http', 'network', 'json']) {
  test(`refreshCache handles a ${scenario} failure without an unhandled rejection`, () => {
    const script = `
      import assert from 'node:assert/strict';
      import { refreshCache } from ${JSON.stringify(new URL('../src/async-errors.ts', import.meta.url).href)};
      const scenario = process.argv[1];
      const store = new Map([['counter', 7]]);
      globalThis.fetch = async () => {
        if (scenario === 'network') throw new Error('network failure');
        return {
          ok: scenario !== 'http',
          status: 503,
          json: async () => { throw new Error('invalid JSON'); },
        };
      };
      await Promise.resolve(refreshCache(store, 'counter')).catch(() => {});
      await new Promise(setImmediate);
      assert.deepEqual([...store], [['counter', 7]]);
    `;
    const child = spawnSync(process.execPath, ['--unhandled-rejections=strict', '--input-type=module', '--eval', script, scenario], {
      encoding: 'utf8',
      timeout: 5000,
    });

    assert.ifError(child.error);
    assert.equal(child.status, 0, child.stderr);
  });
}
