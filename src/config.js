// -----------------------------------------------------------------------------
// Integration configuration, filled in by the user from the manifest
// `config_schema` and delivered by the SDK (`gladys.getConfig()`,
// `gladys.onConfigUpdated()`). Defaults MUST mirror the manifest defaults.
// -----------------------------------------------------------------------------

export const DEFAULT_CONFIG = {
  host: '',
  // Port of the Zappiti Player HTTP service.
  port: 8990,
  api_key: '',
  // Seconds between two reads of the player. Gladys polls at most once a
  // minute: slower intervals are applied by skipping polls (see createPoller).
  poll_frequency: 60,
};

const toNumber = (value, fallback) => {
  const number = Number(value ?? fallback);
  return Number.isFinite(number) ? number : fallback;
};

/**
 * Merge the user config with the defaults and force the types.
 * @param {Record<string, unknown>} raw config returned by the SDK
 */
export function normalizeConfig(raw = {}) {
  return {
    ...DEFAULT_CONFIG,
    ...raw,
    host: String(raw.host ?? DEFAULT_CONFIG.host).trim(),
    port: toNumber(raw.port, DEFAULT_CONFIG.port),
    api_key: String(raw.api_key ?? DEFAULT_CONFIG.api_key).trim(),
    poll_frequency: toNumber(raw.poll_frequency, DEFAULT_CONFIG.poll_frequency),
  };
}
