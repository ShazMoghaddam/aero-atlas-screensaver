<p align="center">
  <img src="assets/banner.png" alt="Aero Atlas, Terminal Time: a split-flap world clock screensaver for macOS and Windows" width="100%">
</p>

<p align="center">
  <a href="https://github.com/ShazMoghaddam/aero-atlas-screensaver/actions/workflows/check.yml"><img src="https://github.com/ShazMoghaddam/aero-atlas-screensaver/actions/workflows/check.yml/badge.svg" alt="Check"></a>
  <a href="https://github.com/ShazMoghaddam/aero-atlas-screensaver/releases"><img src="https://img.shields.io/github/v/tag/ShazMoghaddam/aero-atlas-screensaver?label=version&color=b8a068" alt="Version"></a>
  <img src="https://img.shields.io/badge/platform-macOS%20%7C%20Windows-c04040" alt="Platform: macOS and Windows">
  <img src="https://img.shields.io/badge/electron-28-47848f?logo=electron&logoColor=white" alt="Electron 28">
  <a href="LICENSE"><img src="https://img.shields.io/badge/licence-MIT-4a4a48" alt="MIT licence"></a>
</p>

**Aero Atlas, Terminal Time** turns your screen into an airport departure board. It shows live times for up to 10 cities on split-flap tiles that flip, click and settle like the real Solari boards in stations and terminals.

It's a desktop app built with Electron. It runs fullscreen on every monitor, works fully offline and stores nothing outside your own machine.

<p align="center">
  <img src="assets/screenshot.jpg" alt="Terminal Time running fullscreen: a large LONDON header above a split-flap board with seven cities, their times, seconds and dates" width="100%">
</p>

> [!NOTE]
> This repo is the desktop screensaver edition. For the web version that runs in any browser, see [split-flap-world-clock](https://github.com/ShazMoghaddam/split-flap-world-clock).

## Features

- **Live world clock** for up to 10 cities, picked from a list of 290
- **Real split-flap motion**: tiles flip with a small physics bounce, and idle "ghost flips" keep the board alive between minutes
- **Full Flip cascade**: press `F` to send the whole board spinning
- **9 accent themes**: Red, Amber, Green, Yellow, Blue, Orange, Pink, White and Turquoise
- **Click sounds** from 3 synthesised sound kits (pure Web Audio, no sample files), with mute and volume
- **12 or 24 hour** time, with an AM/PM badge in 12 hour mode
- **Home city** detected from your system time zone and shown as a large header
- **Dates in your order**: day and month follow your system locale (`FRI 04/12` in the UK, `FRI 12/04` in the US)
- **Drag to reorder** city rows
- **Multi-monitor**: screensaver mode opens a board on every connected display
- **Offline and private**: fonts are bundled, nothing is sent anywhere, settings stay in local storage

## Controls

Move the mouse to show the control bar at the bottom of the screen.

| Control | What it does |
| --- | --- |
| ⚙ Settings | Add, remove and reorder cities, change theme and sound kit |
| `24H` / `12H` | Switch time format |
| `F` button or `F` key | Full Flip cascade |
| 🔊 | Mute or unmute click sounds |
| `Esc` | Closes the settings panel. Pressed again, it exits the app |

## Two ways to run it

| Mode | How it starts | How it exits |
| --- | --- | --- |
| **App mode** | Open it from the Dock, Applications, Start menu or desktop shortcut | `Esc` |
| **Screensaver mode** | Launched with `/s`, `-s` or `--screensaver` | Any key press or mouse movement |

When Windows asks for a small preview (`/p`), the app exits quietly rather than opening a stray window.

> [!IMPORTANT]
> **Setting it as the system screensaver** isn't one click yet. Windows only lists `.scr` files in *Screen saver settings*, and macOS only lists `.saver` bundles, so Terminal Time can't be picked there directly. Today it works best as a fullscreen app you open when you want the board. See [INSTALL.txt](INSTALL.txt) for details.

## Run from source

You need [Node.js](https://nodejs.org) 20 or later.

```bash
git clone https://github.com/ShazMoghaddam/aero-atlas-screensaver.git
cd aero-atlas-screensaver
npm install
npm start                    # app mode
npm run start:screensaver    # screensaver mode (any key or mouse move exits)
```

## Build the installers

Icons are generated from code with Pillow, so install it first:

```bash
pip3 install Pillow
python3 scripts/generate_icons.py
```

| Target | Command | Output |
| --- | --- | --- |
| macOS (Intel and Apple Silicon) | `npm run build:mac` or `bash scripts/build-mac.sh` | `dist/*.dmg` |
| Windows (x64) | `npm run build:win` | `dist/*.exe` (NSIS installer) |

Pushing a `v*` tag also builds the Windows installer on GitHub Actions and attaches it to the workflow run as an artifact. The macOS build runs locally.

> [!NOTE]
> The macOS app isn't signed or notarised, so Gatekeeper warns on first launch. Right-click the app and choose **Open** once to get past it.

## How it's built

```
aero-atlas-screensaver/
├── main.js                 Electron main process: windows, screensaver mode, exit rules
├── preload.js              Safe bridge so the page can ask the app to quit
├── src/index.html          The whole clock: markup, styles, flip engine, sound engine
├── scripts/
│   ├── generate_icons.py   Draws the app icon and writes .icns and .ico
│   ├── build-mac.sh        One-step macOS DMG build
│   └── check.js            CI check: syntax of every script, package.json sanity
├── build-resources/        Generated icons used by electron-builder
├── assets/                 README banner, social preview and screenshot
├── INSTALL.txt             End-user install guide (ships with the download)
└── README.txt              End-user overview (ships with the download)
```

The page runs with `contextIsolation` on and Node integration off. The only thing it can ask the app to do is quit.

## Privacy

Terminal Time collects nothing. There's no network access, no analytics and no accounts. Your cities, theme and sound settings are saved in local storage on your own machine. See the [privacy policy](privacy-policy.md).

## Contributing and security

Ideas and fixes are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md). To report a security issue privately, see [SECURITY.md](SECURITY.md). Changes are listed in the [CHANGELOG](CHANGELOG.md).

## Licence

[MIT](LICENSE) © 2026 Shaz Moghaddam

---

Created by **Shaz Moghaddam** · London
<br>
[Website](https://shazmoghaddam.github.io/) · [LinkedIn](https://www.linkedin.com/in/shazmoghaddam/)
