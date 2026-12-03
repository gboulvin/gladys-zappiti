# Zappiti

Follow and control your Zappiti players from Gladys, over your local network (no cloud).

## Installation

1. In Gladys, open **Integrations**, then the external integrations store.
2. Search for **Zappiti** and click **Install**.
3. Wait for the container to start: the integration shows up in the list.

## Configuration

Open the **Configuration** tab and fill in: the **address** of the player (IP or host name), the **port** of its HTTP service (8990 by default), the **API key** if the player asks for one, and the **refresh interval**. Use the **Test the connection** button to check.

## Usage

The integration creates a **Zappiti player** device with three features: **Online**, **Playing** and **Last media** (title, with season and episode for a series). Add them to your dashboards and use them in your scenes.

## Scenes and dashboards

- **Triggers**: _Playback started_ and _Playback stopped_ (variable `title`), _Player offline_.
- **Actions**: _Play last media_ (outputs `started`, `title`) and _Refresh the player_ (outputs `online`, `playing`).
- **Widget** _Zappiti player_: connection, playback, last media and a button to resume playback.

## Help

A question or a problem? Ask on the [Gladys community forum](https://community.gladysassistant.com) or open an issue on the [GitHub repository](https://github.com/gboulvin/gladys-zappiti/issues).
