// Team 2026 adds its end-to-end tests here.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { startServer } from './server.js';

const base = startServer();

test('the API lists every site with a reading', async () => {
  const res = await fetch(`${base()}/api/sites`);
  assert.equal(res.status, 200);
  const sites = await res.json();
  assert.equal(sites.length, 5);
  for (const s of sites) {
    assert.equal(typeof s.gustKmh, 'number');
    assert.ok(!Number.isNaN(Date.parse(s.readAt)));
  }
});

test('unknown paths are a 404', async () => {
  assert.equal((await fetch(`${base()}/nope`)).status, 404);
});
