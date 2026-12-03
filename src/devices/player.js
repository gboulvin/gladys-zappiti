// -----------------------------------------------------------------------------
// Device type: ZAPPITI PLAYER.
//
// One player, reached on the local network. Polled: the connection, whether
// something is playing and the last media played. State changes also fire the
// scene triggers declared in the manifest (`playback_started`,
// `playback_stopped`, `player_offline`).
// -----------------------------------------------------------------------------

import {
  createLogger,
  DEVICE_FEATURE_CATEGORIES,
  DEVICE_FEATURE_TYPES,
  DEVICE_POLL_FREQUENCIES,
} from '@gladysassistant/integration-sdk';
import { isAlive, isPlaying, lastMedia, mediaTitle, startVideo } from '../zappiti.js';

const DEVICE_TYPE = 'player';
const logger = createLogger({ name: DEVICE_TYPE });

export const FEATURE = { ONLINE: 'online', PLAYING: 'playing', LAST_MEDIA: 'last-media' };

export const TRIGGERS = {
  PLAYBACK_STARTED: 'playback_started',
  PLAYBACK_STOPPED: 'playback_stopped',
  PLAYER_OFFLINE: 'player_offline',
};

// Last observed values, to fire a trigger on a change only (not at the first
// read after a start: the player may have been playing for hours).
const last = { online: undefined, playing: undefined, title: '', mediaId: undefined };

export function resetObservedState() {
  Object.assign(last, { online: undefined, playing: undefined, title: '', mediaId: undefined });
}

export function observedState() {
  return { ...last };
}

// The platform id is the address the user gave: the player exposes no serial.
const platformId = (config) => config.host || 'unconfigured';

export const player = {
  key: DEVICE_TYPE,
  sceneTriggers: Object.values(TRIGGERS),

  deviceExternalId(gladys, config) {
    return gladys.externalIds(DEVICE_TYPE, platformId(config)).device;
  },

  buildDevice(gladys, config) {
    const ids = gladys.externalIds(DEVICE_TYPE, platformId(config));
    return {
      name: 'Zappiti player',
      external_id: ids.device,
      should_poll: true,
      poll_frequency: DEVICE_POLL_FREQUENCIES.EVERY_MINUTES,
      features: [
        {
          name: 'Online',
          external_id: ids.feature(FEATURE.ONLINE),
          category: DEVICE_FEATURE_CATEGORIES.PRESENCE_SENSOR,
          type: DEVICE_FEATURE_TYPES.SENSOR.BINARY,
          min: 0,
          max: 1,
          read_only: true,
          has_feedback: false,
          keep_history: true,
        },
        {
          name: 'Playing',
          external_id: ids.feature(FEATURE.PLAYING),
          category: DEVICE_FEATURE_CATEGORIES.SWITCH,
          type: DEVICE_FEATURE_TYPES.SWITCH.BINARY,
          min: 0,
          max: 1,
          read_only: true,
          has_feedback: false,
          keep_history: true,
        },
        {
          name: 'Last media',
          external_id: ids.feature(FEATURE.LAST_MEDIA),
          category: DEVICE_FEATURE_CATEGORIES.TEXT,
          type: DEVICE_FEATURE_TYPES.TEXT.TEXT,
          min: 0,
          max: 0,
          read_only: true,
          has_feedback: false,
          keep_history: false,
        },
      ],
    };
  },

  /**
   * Read the player, publish the changed states and fire the triggers.
   * Resolves the observed state; an unreachable player is a state (offline),
   * not an error.
   */
  async onPoll(gladys, config) {
    const ids = gladys.externalIds(DEVICE_TYPE, platformId(config));
    const online = await isAlive(config);
    const states = [
      { device_feature_external_id: ids.feature(FEATURE.ONLINE), state: online ? 1 : 0 },
    ];

    let playing = false;
    let title = last.title;
    if (online) {
      try {
        playing = await isPlaying(config);
        const media = await lastMedia(config);
        title = mediaTitle(media) || title;
        last.mediaId = media?.Id ?? last.mediaId;
      } catch (err) {
        logger.warn(`Player read failed: ${err.message}`);
      }
    }
    states.push({
      device_feature_external_id: ids.feature(FEATURE.PLAYING),
      state: playing ? 1 : 0,
    });
    await gladys.publishChangedStates(states);
    if (title) {
      await gladys.publishChangedStates([
        { device_feature_external_id: ids.feature(FEATURE.LAST_MEDIA), text: title },
      ]);
    }

    const previous = { ...last };
    Object.assign(last, { online, playing, title });
    const device = ids.device;
    if (previous.online === true && !online) {
      await gladys.publishSceneEvent(TRIGGERS.PLAYER_OFFLINE, { device });
    }
    if (previous.playing === false && playing) {
      await gladys.publishSceneEvent(TRIGGERS.PLAYBACK_STARTED, { device, title });
    }
    if (previous.playing === true && !playing) {
      await gladys.publishSceneEvent(TRIGGERS.PLAYBACK_STOPPED, { device, title: previous.title });
    }
    return { online, playing, title };
  },
};

/**
 * Resume the last media played. Resolves the title started; throws when the
 * player is unreachable or has no media to resume.
 */
export async function playLastMedia(config, fetchImpl) {
  const media = await lastMedia(config, fetchImpl);
  if (!media?.Id) {
    throw new Error('The player reports no media to resume');
  }
  await startVideo(config, media.Id, fetchImpl);
  last.mediaId = media.Id;
  return mediaTitle(media);
}
