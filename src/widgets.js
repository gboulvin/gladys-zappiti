// -----------------------------------------------------------------------------
// Dashboard widget: the player at a glance. Declared in the manifest `widgets`
// and registered by index.js (`onWidgetGet` / `onWidgetAction`).
// -----------------------------------------------------------------------------

import { createLogger, WIDGET_COLORS } from '@gladysassistant/integration-sdk';
import { FEATURE, observedState, playLastMedia } from './devices/player.js';

const logger = createLogger({ name: 'widgets' });

export const PLAYER_STATUS_WIDGET = 'player_status';
const ACTIONS = { PLAY_LAST_MEDIA: 'play_last_media' };

const featureId = (gladys, config, key) =>
  gladys.externalIds('player', config.host || 'unconfigured').feature(key);

export const WIDGETS = {
  [PLAYER_STATUS_WIDGET]: {
    async get(gladys, { config }) {
      logger.debug(`onWidgetGet <- ${PLAYER_STATUS_WIDGET}`);
      const { online } = observedState();
      return {
        ttl_seconds: 300,
        components: [
          {
            type: 'status',
            items: [
              {
                label: {
                  en: 'Player',
                  fr: 'Lecteur',
                  de: 'Player',
                  es: 'Reproductor',
                },
                icon: 'wifi',
                value:
                  online === false
                    ? { en: 'Offline', fr: 'Hors ligne', de: 'Offline', es: 'Sin conexión' }
                    : { en: 'Online', fr: 'En ligne', de: 'Online', es: 'Conectado' },
                color: online === false ? WIDGET_COLORS.DANGER : WIDGET_COLORS.SUCCESS,
              },
            ],
          },
          {
            type: 'value',
            label: { en: 'Playing', fr: 'Lecture', de: 'Wiedergabe', es: 'Reproducción' },
            icon: 'play',
            device_feature: featureId(gladys, config, FEATURE.PLAYING),
          },
          {
            type: 'value',
            label: {
              en: 'Last media',
              fr: 'Dernier média',
              de: 'Letztes Medium',
              es: 'Último medio',
            },
            icon: 'film',
            device_feature: featureId(gladys, config, FEATURE.LAST_MEDIA),
          },
          {
            type: 'button',
            label: {
              en: 'Play last media',
              fr: 'Reprendre la lecture',
              de: 'Letztes Medium abspielen',
              es: 'Reanudar reproducción',
            },
            icon: 'play',
            style: 'primary',
            action: { key: ACTIONS.PLAY_LAST_MEDIA, params: {} },
          },
        ],
      };
    },

    async action(gladys, { actionKey, config }) {
      logger.info(`onWidgetAction <- ${PLAYER_STATUS_WIDGET}.${actionKey}`);
      if (actionKey === ACTIONS.PLAY_LAST_MEDIA) {
        const title = await playLastMedia(config);
        return {
          en: `Starting: ${title}`,
          fr: `Lancement : ${title}`,
          de: `Start: ${title}`,
          es: `Iniciando: ${title}`,
        };
      }
      throw new Error(`Unknown widget action: ${actionKey}`);
    },
  },
};

/** Ask the core to re-pull every widget now instead of waiting for the TTL. */
export function refreshWidgets(gladys) {
  for (const key of Object.keys(WIDGETS)) {
    gladys.requestWidgetRefresh(key);
  }
}
