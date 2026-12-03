import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createFakeGladys } from '@gladysassistant/integration-sdk/testing';
import {
  DEVICE_BLUEPRINTS,
  buildDiscoveredDevices,
  createPoller,
  findBlueprintByDevice,
} from '../src/devices/index.js';
import { TRIGGERS, player, resetObservedState } from '../src/devices/player.js';
import { normalizeConfig } from '../src/config.js';
import { MEDIA, mockPlayer } from './helpers.js';

const config = normalizeConfig({ host: '10.0.0.2' });
const featureState = (gladys, name) => {
  const last = gladys.fake.states.filter((s) => s.device_feature_external_id.endsWith(name)).at(-1);
  return last?.text ?? last?.state;
};

test('Gladys accepts the discovery payload', async () => {
  const gladys = createFakeGladys();
  await gladys.publishDiscoveredDevices(buildDiscoveredDevices(gladys, config));
  assert.equal(gladys.fake.discoveredDevices.length, DEVICE_BLUEPRINTS.length);
});

test('every feature carries the columns Gladys needs to create it', () => {
  const gladys = createFakeGladys();
  for (const device of buildDiscoveredDevices(gladys, config)) {
    for (const feature of device.features) {
      assert.ok(feature.name, 'name');
      assert.ok(Number.isFinite(feature.min) && Number.isFinite(feature.max), 'min/max');
      assert.ok(feature.min <= feature.max);
      assert.equal(typeof feature.read_only, 'boolean');
      assert.equal(typeof feature.has_feedback, 'boolean');
    }
  }
});

test('the external id follows the player address and the blueprint is found back', () => {
  const gladys = createFakeGladys();
  const [device] = buildDiscoveredDevices(gladys, config);
  assert.equal(findBlueprintByDevice(gladys, device, config), player);
  assert.equal(findBlueprintByDevice(gladys, { external_id: 'nope' }, config), undefined);
});

test('a poll publishes online, playing and the last media', async (t) => {
  resetObservedState();
  mockPlayer(t, { playing: true, media: MEDIA });
  const gladys = createFakeGladys();
  await player.onPoll(gladys, config);
  assert.equal(featureState(gladys, ':online'), 1);
  assert.equal(featureState(gladys, ':playing'), 1);
  assert.equal(featureState(gladys, ':last-media'), 'Dune');
  assert.equal(gladys.fake.sceneEvents.length, 0, 'no trigger on the first read');
});

test('playback start, stop and offline fire their triggers once', async (t) => {
  resetObservedState();
  const state = mockPlayer(t, { media: MEDIA });
  const gladys = createFakeGladys();
  await player.onPoll(gladys, config);
  state.playing = true;
  await player.onPoll(gladys, config);
  await player.onPoll(gladys, config);
  state.playing = false;
  await player.onPoll(gladys, config);
  state.alive = false;
  await player.onPoll(gladys, config);
  const keys = gladys.fake.sceneEvents.map((e) => e.key);
  assert.deepEqual(keys, [
    TRIGGERS.PLAYBACK_STARTED,
    TRIGGERS.PLAYBACK_STOPPED,
    TRIGGERS.PLAYER_OFFLINE,
  ]);
  assert.equal(gladys.fake.sceneEvents[0].data.title, 'Dune');
  assert.equal(featureState(gladys, ':online'), 0);
});

test('the poller honors poll_frequency by skipping polls', async (t) => {
  resetObservedState();
  mockPlayer(t, { media: MEDIA });
  const gladys = createFakeGladys();
  const [device] = buildDiscoveredDevices(gladys, config);
  const poll = createPoller();
  assert.equal(await poll(gladys, device, { ...config, poll_frequency: 600 }), true);
  assert.equal(await poll(gladys, device, { ...config, poll_frequency: 600 }), false);
  assert.equal(await poll(gladys, { external_id: 'x' }, config), false);
});
