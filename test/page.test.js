// Team 2009 adds its end-to-end tests here.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { startServer } from './server.js';

const base = startServer();

test('the dashboard shows every site', async () => {
  const html = await (await fetch(base())).text();
  for (const name of ['Kawarau Bridge', 'Nevis', 'The Ledge', 'Skyline Gondola', 'Shotover Jet']) {
    assert.ok(html.includes(name), `${name} missing from the page`);
  }
});
