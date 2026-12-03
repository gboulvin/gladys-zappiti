// -----------------------------------------------------------------------------
// Scene actions, declared in the manifest `scene_actions` and registered by
// index.js with `gladys.onSceneAction(key, ...)`. Fields arrive resolved; the
// returned object holds the declared scalar `outputs`. Throwing fails this
// action only. Never fire a scene event from here (it could loop).
// -----------------------------------------------------------------------------

import { createLogger } from '@gladysassistant/integration-sdk';
import { player, playLastMedia } from './devices/player.js';

const logger = createLogger({ name: 'scenes' });

export const SCENE_ACTIONS = {
  async play_last_media(gladys, { config }) {
    logger.info('Scene action play_last_media');
    const title = await playLastMedia(config);
    return { started: true, title };
  },

  // Poll the player now (instead of waiting for Gladys' tick) and report it.
  async refresh_player(gladys, { config }) {
    logger.info('Scene action refresh_player');
    const { online, playing } = await player.onPoll(gladys, config);
    return { online, playing };
  },
};
