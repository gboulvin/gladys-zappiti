// -----------------------------------------------------------------------------
// Client of the Zappiti Player local HTTP API.
//
// The player listens on its LAN address (port 8990 by default). Every endpoint
// is a POST with a JSON body carrying the `ApiKey`, and answers a JSON object
// with an `ErrorCode` ("None" on success). Never log the API key.
// Reference: https://www.hdland.fr/swagger/index.html
// -----------------------------------------------------------------------------

const REQUEST_TIMEOUT_MS = 5000;

export class ZappitiError extends Error {}

/**
 * Call one endpoint of the player.
 * @param {{host: string, port: number, api_key: string}} config
 * @param {string} endpoint e.g. 'IsAlive'
 * @param {Record<string, unknown>} body extra body fields
 * @param {typeof fetch} fetchImpl injectable for the tests
 */
export async function call(config, endpoint, body = {}, fetchImpl = fetch) {
  if (!config.host) {
    throw new ZappitiError('No player address configured');
  }
  let response;
  try {
    response = await fetchImpl(`http://${config.host}:${config.port}/${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ApiKey: config.api_key, ...body }),
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
  } catch (err) {
    throw new ZappitiError(`Player unreachable (${err.message})`);
  }
  if (!response.ok) {
    throw new ZappitiError(`Player answered HTTP ${response.status}`);
  }
  const data = await response.json();
  if (data.ErrorCode && data.ErrorCode !== 'None') {
    throw new ZappitiError(`Player error: ${data.ErrorCode}`);
  }
  return data;
}

/** True when the player answers `/IsAlive` without error. */
export async function isAlive(config, fetchImpl) {
  try {
    await call(config, 'IsAlive', {}, fetchImpl);
    return true;
  } catch {
    return false;
  }
}

export async function isPlaying(config, fetchImpl) {
  const data = await call(config, 'IsPlaying', {}, fetchImpl);
  return data.IsPlaying === true;
}

/** Last media played (the `Media` object, flattened when the player nests it). */
export async function lastMedia(config, fetchImpl) {
  const data = await call(config, 'LastMedia', {}, fetchImpl);
  return data.Media ?? data;
}

export async function startVideo(config, mediaId, fetchImpl) {
  await call(config, 'StartVideo', { MediaId: mediaId }, fetchImpl);
}

/** Human title of a media: "Show S01E02 - Title" for an episode. */
export function mediaTitle(media) {
  if (!media?.Title) {
    return '';
  }
  if (media.TvShowName) {
    const season = String(media.Season ?? 0).padStart(2, '0');
    const episode = String(media.Episode ?? 0).padStart(2, '0');
    return `${media.TvShowName} S${season}E${episode} - ${media.Title}`;
  }
  return media.Title;
}
