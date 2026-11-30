<a href="https://nickburser122.github.io/nickburser122/">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="assets/grid-dark.svg">
<img src="assets/grid-light.svg" alt="Loose strokes. A patch of them settles into a table grid as it passes." width="100%">
</picture>
</a>

An Android launcher , browser tools and experimental apps. None sends the contents of a file to a server.

### [Tacit](https://github.com/nickburser122/tacit)

Android launcher: one field opens apps, contacts, files, settings screens and snippets, with Arabic-aware search.

- Network: none. No INTERNET permission is declared, and `RepoRulesTest` fails the build if one appears. The web prefixes `ddg`, `g`, `w`, `yt` and `map` open the query in the browser.
- Permissions: read contacts, call phone, all files access, read storage on Android 12L and below, hidden profiles, biometrics, set alarm and delete packages.
- Storage: settings, pins and hidden items in SharedPreferences. Snippets in `files/snippets.csv`. Clipboard history in `files/clips.bin`, encrypted with a key in the Android Keystore. The folders granted with Choose folders.
- Limits: full file search needs All files access, and `Android/data`, `Android/obb`, other apps' private storage and cloud-only files cannot be searched. It finds Settings screens, not individual toggles. It saves the clipboard each time it is opened, and copies made in between are missed. There is no internet: no currency rates, search suggestions or update checks.
- Checked 2026-11-27: the Android CI run on the current commit passed. It runs unit tests, lint and device tests on Android 14, 15 and 16 emulators, and compares two release builds byte for byte.
- Not checked: a real phone. None of the 35 on-device checks in `docs/HANDOFF.md` is ticked. `SettingsApplyTest` failed once in each of three milestones and passed on re-run; the cause is not found.
- Source: [nickburser122/tacit](https://github.com/nickburser122/tacit)

### [randomizer](https://github.com/nickburser122/randomizer)

Makes passwords, fake-data tables, random picks, dice rolls, tokens, color palettes and placeholder text.

- Network: none. The page makes no network calls; fonts and the word list are in the file.
- Storage: settings, saved pick lists and the last 40 results in localStorage (`rz-*` keys), per browser and per device. Password results only when that is turned on. Served over http(s), a service worker caches the page for offline use.
- Limits: passwords use the browser's cryptographic generator; a seeded table or lorem text does not, so neither is for secrets. Tables run to 100,000 rows, and above 2,000 rows Copy and Save wait until generation finishes. Spaces in a dice formula are ignored, so `2d6 3` reads as `2d63`. The interface is English, Spanish, French and German, and the Spanish, French and German text has no native-speaker review.
- Checked 2026-11-28: `npm test` passes 116 of 116 in Node. `npm run smoke` passes 52 of 52 in headless Chromium, including an axe-core audit with no violations on any tab in either theme.
- Not checked: a real screen reader. The hosted build in the real host; it is tested against a model of the host's limits.
- Source: [nickburser122/randomizer](https://github.com/nickburser122/randomizer)

### [Reaction Time](https://github.com/nickburser122/reaction-time-lite)

Trainer for reaction speed and memory with ten tests: reaction, go/no-go, choice, Stroop, aim, timing, sequence, digits, grid and order.

- Network: none. Every request goes to the app's own origin, and the fonts are local files.
- Storage: scores in localStorage under `reaction-time.v1`, the last 200 runs per test, and the skin and theme choice. A service worker caches the app for offline use over HTTPS. Erase records on the index removes the scores after a second click, and Export downloads them as JSON.
- Limits: English only. There is no sound test, because audio output latency differs too much between devices to compare. Runs under 80% accuracy are not recorded in Go / No-Go, Choice and Stroop. Records stay in the browser they were made in.
- Checked 2026-11-30: the index and all ten test pages load in headless Chromium with no script error, and every request goes to the page's own origin.
- Not checked: the scoring and timing accuracy of any test; the repository has no tests.
- Source: [nickburser122/reaction-time-lite](https://github.com/nickburser122/reaction-time-lite)

### [Cadence](https://alt-plan-maker.vercel.app)

Builds visit rotations for teams visiting facilities, in English and Arabic.

- Network: fetches `data/complete_data.json` from its own origin, and fonts from fonts.googleapis.com and fonts.gstatic.com. A history file is fetched only when `data/app-config.json` names one.
- Storage: everything in localStorage under `mauvine.v2.*`. Histories above 20,000 rows are trimmed.
- Limits: the solver uses simulated annealing, so a plan is a good result and not a proven optimum. The 1.5x quarter-plan speed target is not met. Not installable; no service worker.
- Checked 2026-11-28: `node tests/run.js all` passes 53 of 53. The 40 golden runs reproduce identically. The open-seat lower bound is tight on 79 of 83 instances that have one, and the solver never beats it across 120 random instances.
- Not checked: optimality beyond open seats and rest conflicts. The HTML test pages and `tests/ui-check.py`.
- Source: [nickburser122/alt-plan-maker](https://github.com/nickburser122/alt-plan-maker)

### [Tarq](https://typing-practice-wine-eta.vercel.app)

Typing trainer in English and Arabic, built into one `index.html`.

- Network: none. The Content Security Policy sets `connect-src 'none'`, and the build fails on `fetch`, `XMLHttpRequest`, `sendBeacon` and `WebSocket` in the source.
- Storage: progress and settings in localStorage (`tarq:settings`, `tarq:data`, `tarq:custom`, `tarq:lease`, `tarq:backup`, `tarq:backup-v4`), per browser and per device.
- Limits: on a Mac, Arabic uses the Arabic 101 layout with the Physical keys input mode, and the hints for the number row and shifted symbols follow Arabic 101 because the app has no verified key table for them. Not installable; no service worker.
- Checked 2026-11-28: `npm test` passes 192 of 192 in Node. `npm run check` reports the module boundaries intact, and `npm run build` succeeds.
- Not checked: lessons with real typists; they are compared on simulated typists only.
- Source: [nickburser122/typing-practice](https://github.com/nickburser122/typing-practice)

---

The code is written with AI models. The Checked and Not checked lines state how far each tool was verified.

[All repositories](https://github.com/nickburser122?tab=repositories) · Main account: [datakid](https://github.com/datakid)
