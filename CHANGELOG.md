# Changelog

All notable changes to this integration are documented in this file. The format
follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project
uses [semantic versioning](https://semver.org/).

Describe each change under `## [Unreleased]` as you make it. The Release
workflow moves that section under the version it ships, and the section becomes
the notes of the version's GitHub Release.

## [Unreleased]

## [1.1.1] - 2026-12-24

### Security

- Runtime dependency `ws` updated to 8.23.4 (GHSA-37g9-w4hg-h9qr: memory exhaustion through unbounded automatic pong replies).

## [1.1.0] - 2026-12-03

### Added

- Zappiti player device (local HTTP API, port 8990): online, playing and last media, polled.
- Scene triggers `playback_started`, `playback_stopped`, `player_offline`; scene actions `play_last_media`, `refresh_player`; `player_status` dashboard widget.
- "Test the connection" button and de/es translations of every text.

### Changed

- Integration is local only (`transports: ["local"]`); the template demo devices, weather driver and their tests were removed.
- The SDK is at its latest version, 0.16.1 (no upgrade was needed).

[Unreleased]: https://github.com/gboulvin/gladys-zappiti/compare/v1.1.1...HEAD
[1.1.1]: https://github.com/gboulvin/gladys-zappiti/compare/v1.1.0...v1.1.1
[1.1.0]: https://github.com/gboulvin/gladys-zappiti/releases/tag/v1.1.0
