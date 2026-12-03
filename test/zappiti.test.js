import { test } from 'node:test';
import assert from 'node:assert/strict';
import { call, isAlive, mediaTitle, ZappitiError } from '../src/zappiti.js';
import { MEDIA, mockPlayer } from './helpers.js';

const config = { host: '10.0.0.2', port: 8990, api_key: 'secret' };

test('call POSTs the ApiKey as JSON to the player port', async (t) => {
  const player = mockPlayer(t);
  await call(config, 'IsAlive');
  assert.equal(globalThis.fetch.mock.calls[0].arguments[0], 'http://10.0.0.2:8990/IsAlive');
  assert.deepEqual(player.calls[0].body, { ApiKey: 'secret' });
});

test('call fails without an address, on an unreachable player and on an ErrorCode', async (t) => {
  await assert.rejects(call({ ...config, host: '' }, 'IsAlive'), ZappitiError);
  mockPlayer(t, { alive: false });
  await assert.rejects(call(config, 'IsAlive'), /unreachable/);
  t.mock.method(globalThis, 'fetch', async () => ({
    ok: true,
    json: async () => ({ ErrorCode: 'BadApiKey' }),
  }));
  await assert.rejects(call(config, 'IsAlive'), /BadApiKey/);
  assert.equal(await isAlive(config), false);
});

test('mediaTitle formats a movie and an episode', () => {
  assert.equal(mediaTitle(MEDIA), 'Dune');
  assert.equal(
    mediaTitle({ Title: 'Pilot', TvShowName: 'Lost', Season: 1, Episode: 2 }),
    'Lost S01E02 - Pilot',
  );
  assert.equal(mediaTitle({}), '');
});
