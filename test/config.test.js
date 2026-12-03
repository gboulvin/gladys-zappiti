import { test } from 'node:test';
import assert from 'node:assert/strict';
import { normalizeConfig, DEFAULT_CONFIG } from '../src/config.js';

test('normalizeConfig returns the defaults when called with no argument', () => {
  assert.deepEqual(normalizeConfig(), DEFAULT_CONFIG);
});

test('normalizeConfig keeps user values and trims the text ones', () => {
  const config = normalizeConfig({ host: ' 192.168.1.50 ', api_key: 'k' });
  assert.equal(config.host, '192.168.1.50');
  assert.equal(config.api_key, 'k');
});

test('normalizeConfig coerces numeric strings and falls back on garbage', () => {
  assert.equal(normalizeConfig({ port: '9000' }).port, 9000);
  assert.equal(normalizeConfig({ poll_frequency: 'abc' }).poll_frequency, 60);
});
