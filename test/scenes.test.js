import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createFakeGladys } from '@gladysassistant/integration-sdk/testing';
import { SCENE_ACTIONS } from '../src/scenes.js';
import { resetObservedState } from '../src/devices/player.js';
import { normalizeConfig } from '../src/config.js';
import { MEDIA, mockPlayer } from './helpers.js';

const manifest = JSON.parse(
  await readFile(new URL('../gladys-assistant-integration.json', import.meta.url), 'utf8'),
);
const config = normalizeConfig({ host: '10.0.0.2' });
const outputKeys = (key) =>
  manifest.scene_actions.find((a) => a.key === key).outputs.map((o) => o.key);

test('play_last_media starts the last media and returns the declared outputs', async (t) => {
  const state = mockPlayer(t, { media: MEDIA });
  const outputs = await SCENE_ACTIONS.play_last_media(createFakeGladys(), { fields: {}, config });
  assert.deepEqual(outputs, { started: true, title: 'Dune' });
  assert.deepEqual(Object.keys(outputs), outputKeys('play_last_media'));
  const start = state.calls.find((c) => c.endpoint === 'StartVideo');
  assert.equal(start.body.MediaId, 'a1b2');
});

test('play_last_media fails when there is nothing to resume or the player is down', async (t) => {
  mockPlayer(t, { media: {} });
  await assert.rejects(
    SCENE_ACTIONS.play_last_media(createFakeGladys(), { fields: {}, config }),
    /no media/,
  );
  mockPlayer(t, { alive: false });
  await assert.rejects(SCENE_ACTIONS.play_last_media(createFakeGladys(), { fields: {}, config }));
});

test('refresh_player reads the player and returns the declared outputs', async (t) => {
  resetObservedState();
  mockPlayer(t, { playing: true, media: MEDIA });
  const outputs = await SCENE_ACTIONS.refresh_player(createFakeGladys(), { fields: {}, config });
  assert.deepEqual(outputs, { online: true, playing: true });
  assert.deepEqual(Object.keys(outputs), outputKeys('refresh_player'));
});
