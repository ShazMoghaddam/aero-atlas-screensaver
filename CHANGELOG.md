# Changelog

All notable changes to Aero Atlas, Terminal Time are listed here.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses [Semantic Versioning](https://semver.org/).

## [1.1.0] - 2026-12-04

### Fixed
- The date column now follows your system locale. UK users see `FRI 04/12` for 4 December instead of the US-style `FRI 12/04`.
- `Esc` now closes the settings panel first, then exits on a second press. Before, a system-wide `Esc` shortcut quit the app straight away and grabbed `Esc` from other apps while it ran.
- Any key press now exits screensaver mode, matching how system screensavers behave. Mouse movement still exits too.
- Windows preview mode (`/p`) no longer opens a stray 320 × 240 window on top of Screen Saver Settings. It exits quietly.

### Added
- `README.md` with banner, screenshot, features, controls, build steps and project layout.
- Social preview image, README banner and app screenshot in `assets/`.
- `CHANGELOG.md`, `SECURITY.md` and `CONTRIBUTING.md`.
- `Check` workflow that checks every script parses on each push and pull request, plus a CI badge.
- Dependabot for npm packages and GitHub Actions.

### Changed
- `INSTALL.txt` and `README.txt` now match the app: 9 themes (not 5), 290 cities, and honest steps for using it as a screensaver.
- Installer copyright now matches the licence holder.
- The build workflow runs with read-only permissions.

## [1.0.4] - 2026-02-18

### Changed
- Windows build no longer tries to publish a GitHub release automatically.

## [1.0.3] - 2026-02-18

### Fixed
- Build workflow now runs on Windows only.

## [1.0.2] - 2026-02-18

### Fixed
- App icon size.

### Removed
- macOS build from CI. macOS builds now run locally with `scripts/build-mac.sh`.

## [1.0.1] - 2026-02-18

### Fixed
- Unicode error when building on Windows.

## [1.0.0] - 2026-02-18

### Added
- First release: fullscreen split-flap world clock for macOS and Windows, with up to 10 cities, flip animations, idle ghost flips, accent themes, click sounds and 12 or 24 hour time.

[1.1.0]: https://github.com/ShazMoghaddam/aero-atlas-screensaver/compare/v1.0.4...v1.1.0
[1.0.4]: https://github.com/ShazMoghaddam/aero-atlas-screensaver/compare/v1.0.3...v1.0.4
[1.0.3]: https://github.com/ShazMoghaddam/aero-atlas-screensaver/compare/v1.0.2...v1.0.3
[1.0.2]: https://github.com/ShazMoghaddam/aero-atlas-screensaver/compare/v1.0.1...v1.0.2
[1.0.1]: https://github.com/ShazMoghaddam/aero-atlas-screensaver/compare/v1.0.0...v1.0.1
[1.0.0]: https://github.com/ShazMoghaddam/aero-atlas-screensaver/releases/tag/v1.0.0
