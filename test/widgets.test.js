import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validateWidgetContent } from '@gladysassistant/integration-sdk';
import { createFakeGladys } from '@gladysassistant/integration-sdk/testing';
import { buildDiscoveredDevices } from '../src/devices/index.js';
import { PLAYER_STATUS_WIDGET, WIDGETS, refreshWidgets } from '../src/widgets.js';
import { normalizeConfig } from '../src/config.js';
import { MEDIA, mockPlayer } from './helpers.js';

const gladys = createFakeGladys();
const config = normalizeConfig({ host: '10.0.0.2' });
const widget = WIDGETS[PLAYER_STATUS_WIDGET];
const getContent = () =>
  widget.get(gladys, { settings: {}, language: 'en', units: 'metric', config });

test('the content is rendered exactly as sent', async () => {
  assert.deepEqual(validateWidgetContent(await getContent()), []);
});

test('the live tiles reference features the integration publishes', async () => {
  const featureIds = new Set(
    buildDiscoveredDevices(gladys, config).flatMap((d) => d.features.map((f) => f.external_id)),
  );
  const tiles = (await getContent()).components.filter((c) => c.device_feature);
  assert.ok(tiles.length > 0);
  for (const tile of tiles) {
    assert.ok(featureIds.has(tile.device_feature), `unknown feature ${tile.device_feature}`);
  }
});

test('the resume button starts the last media and answers a short toast', async (t) => {
  mockPlayer(t, { media: MEDIA });
  const button = (await getContent()).components.find((c) => c.type === 'button');
  const message = await widget.action(gladys, { actionKey: button.action.key, params: {}, config });
  assert.match(message.en, /Dune/);
  assert.ok(message.en.length <= 200);
});

test('an unknown widget action fails', async () => {
  await assert.rejects(widget.action(gladys, { actionKey: 'x', params: {}, config }), /Unknown/);
});

test('refreshWidgets nudges every widget', () => {
  const fresh = createFakeGladys();
  refreshWidgets(fresh);
  assert.deepEqual(fresh.fake.widgetRefreshes, Object.keys(WIDGETS));
});
