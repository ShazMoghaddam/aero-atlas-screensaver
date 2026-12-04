# Contributing

Thanks for taking an interest in Terminal Time. Bug reports, ideas and pull requests are all welcome.

## Reporting a bug

Open an issue with:
- your operating system and version
- whether you ran it in app mode or screensaver mode
- what you expected and what happened
- a screenshot if it's a visual problem

## Making a change

1. Fork the repo and create a branch from `main`.
2. Install and run it:
   ```bash
   npm install
   npm start
   ```
3. Make your change. The clock lives in `src/index.html`, and app behaviour (windows, screensaver mode, exit rules) lives in `main.js`.
4. Run the checks before you push:
   ```bash
   node scripts/check.js
   ```
5. Add a line under a new `Unreleased` heading in [CHANGELOG.md](CHANGELOG.md).
6. Open a pull request that explains what changed and why.

## Style

- Keep the app fully offline. No remote fonts, scripts or calls.
- Keep the page sandboxed: `contextIsolation` on, `nodeIntegration` off, and anything new the page needs from the app goes through `preload.js`.
- Match the existing code style and comment anything that isn't obvious.

By contributing, you agree your work is released under the [MIT licence](LICENSE).
