<a href="https://nickburser122.github.io/nickburser122/">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="assets/grid-dark.svg">
<img src="assets/grid-light.svg" alt="nickburser122, spelled in pen strokes." width="100%">
</picture>
</a>

An Android launcher, a randomizer, typing and reaction trainers, and tools for clinic planning, health-insurance prices and data files. None sends the contents of a file to a server.

<a href="https://github.com/nickburser122/tacit"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/tacit-dark.svg"><img src="assets/tacit-light.svg" alt="One field with lines out to apps, a contact, a file, settings and a snippet." width="100%"></picture></a>

### [Tacit](https://github.com/nickburser122/tacit)

Android launcher: one field opens apps, contacts, files, settings screens and snippets, with Arabic-aware search.

- Network: none. No INTERNET permission is declared, and `RepoRulesTest` fails the build if one appears. The web prefixes `ddg`, `g`, `w`, `yt` and `map` open the query in the browser.
- Permissions: read contacts, call phone, all files access, read storage on Android 12L and below, hidden profiles, biometrics, set alarm and delete packages.
- Storage: settings, pins and hidden items in SharedPreferences. Snippets in `files/snippets.csv`. Clipboard history in `files/clips.bin`, encrypted with a key in the Android Keystore. The folders granted with Choose folders.
- Limits: full file search needs All files access, and `Android/data`, `Android/obb`, other apps' private storage and cloud-only files cannot be searched. It finds Settings screens, not individual toggles. It saves the clipboard each time it is opened, and copies made in between are missed. There is no internet: no currency rates, search suggestions or update checks.
- Checked 2026-11-27: the Android CI run on the current commit passed. It runs unit tests, lint and device tests on Android 14, 15 and 16 emulators, and compares two release builds byte for byte.
- Not checked: a real phone. None of the 35 on-device checks in `docs/HANDOFF.md` is ticked. `SettingsApplyTest` failed once in each of three milestones and passed on re-run; the cause is not found.
- Source: [nickburser122/tacit](https://github.com/nickburser122/tacit)

<a href="https://github.com/nickburser122/randomizer"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/randomizer-dark.svg"><img src="assets/randomizer-light.svg" alt="Two dice." width="100%"></picture></a>

### [randomizer](https://github.com/nickburser122/randomizer)

Makes passwords, fake-data tables, random picks, dice rolls, tokens, color palettes and placeholder text.

- Network: none. The page makes no network calls; fonts and the word list are in the file.
- Storage: settings, saved pick lists and the last 40 results in localStorage (`rz-*` keys), per browser and per device. Password results only when that is turned on. Served over http(s), a service worker caches the page for offline use.
- Limits: passwords use the browser's cryptographic generator; a seeded table or lorem text does not, so neither is for secrets. Tables run to 100,000 rows, and above 2,000 rows Copy and Save wait until generation finishes. Spaces in a dice formula are ignored, so `2d6 3` reads as `2d63`. The interface is English, Spanish, French and German, and the Spanish, French and German text has no native-speaker review.
- Checked 2026-11-28: `npm test` passes 116 of 116 in Node. `npm run smoke` passes 52 of 52 in headless Chromium, including an axe-core audit with no violations on any tab in either theme.
- Not checked: a real screen reader. The hosted build in the real host; it is tested against a model of the host's limits.
- Source: [nickburser122/randomizer](https://github.com/nickburser122/randomizer)

<a href="https://reaction-time-lite.vercel.app"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/reaction-time-dark.svg"><img src="assets/reaction-time-light.svg" alt="A stopwatch dial with its hand stopped." width="100%"></picture></a>

### [Reaction Time](https://reaction-time-lite.vercel.app)

Trainer for reaction speed, focus and memory with thirteen tests: reaction, go/no-go, choice, Stroop, flanker, aim, timing, track, sequence, digits, grid, order and n-back.

- Network: none. Every request goes to the app's own origin, and the fonts are local files.
- Storage: scores in localStorage under `reaction-time.v1`, the last 200 runs per test, plus the skin, theme and Noise choices. A service worker caches the app for offline use over HTTPS. Records stay in the browser they were made in. Export downloads them as JSON, Import merges a file, and Erase records removes them after a second click.
- Limits: English only. There is no sound test, because audio output latency differs too much between devices to compare. Runs under 80% accuracy are not recorded in Go / No-Go, Choice, Stroop and Flanker. The optional Noise mode shows fast-changing content and ignores the reduced-motion setting.
- Checked 2026-11-30: the index and all thirteen test pages load in headless Chromium with no script error, and every request goes to the page's own origin.
- Not checked: the scoring and timing accuracy of any test; the repository has no tests.
- Source: [nickburser122/reaction-time-lite](https://github.com/nickburser122/reaction-time-lite)

<a href="https://typing-practice-wine-eta.vercel.app"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/tarq-dark.svg"><img src="assets/tarq-light.svg" alt="A keyboard with one key pressed." width="100%"></picture></a>

### [Tarq](https://typing-practice-wine-eta.vercel.app)

Typing trainer in English and Arabic, built into one `index.html`.

- Network: none. The Content Security Policy sets `connect-src 'none'`, and the build fails on `fetch`, `XMLHttpRequest`, `sendBeacon` and `WebSocket` in the source.
- Storage: progress and settings in localStorage (`tarq:settings`, `tarq:data`, `tarq:custom`, `tarq:lease`, `tarq:backup`, `tarq:backup-v4`), per browser and per device.
- Limits: on a Mac, Arabic uses the Arabic 101 layout with the Physical keys input mode, and the hints for the number row and shifted symbols follow Arabic 101 because the app has no verified key table for them. Not installable; no service worker.
- Checked 2026-11-28: `npm test` passes 192 of 192 in Node. `npm run check` reports the module boundaries intact, and `npm run build` succeeds.
- Not checked: lessons with real typists; they are compared on simulated typists only.
- Source: [nickburser122/typing-practice](https://github.com/nickburser122/typing-practice)

<a href="https://waymark-hazel.vercel.app"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/waymark-dark.svg"><img src="assets/waymark-light.svg" alt="Nine routes narrowing through six stages to one decision." width="100%"></picture></a>

### [Waymark](https://waymark-hazel.vercel.app)

A care-routing and clinic-flow tool. Every feature runs through one shared six-stage pipeline: demand, capacity, queue, gate or risk, score, decision.

- Network: none. The code names no external host, and the fonts are files in the repository.
- Storage: view, modes, theme and parameters in localStorage (`waymark.v3`). The eleven data tables, quarantine copies of data that failed validation, and the decision ledger in IndexedDB. The ledger keeps at most 5,000 entries, newest first, and no patient names unless switched on.
- Limits: it must be served over HTTP, because modules and the batch worker do not load from `file://`. Uploads are limited to 5 MB per file, 10,000 patients, 1,000 facilities and 200 stations. Not installable; no service worker.
- Checked 2026-11-30: `npm test` passes 137 of 137 in Node, and `tests.html` passes 137 of 137 in headless Chromium.
- Not checked: the Chromium suites `npm run regression`, `a11y` and `perf`.
- Source: [nickburser122/Waymark](https://github.com/nickburser122/Waymark)

<a href="https://alt-plan-maker.vercel.app"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/cadence-dark.svg"><img src="assets/cadence-light.svg" alt="Rows of strokes, each turned one step further than the last, like a rotation." width="100%"></picture></a>

### [Cadence](https://alt-plan-maker.vercel.app)

Builds visit rotations for teams visiting facilities, in English and Arabic.

- Network: fetches `data/complete_data.json` from its own origin, and fonts from fonts.googleapis.com and fonts.gstatic.com. A history file is fetched only when `data/app-config.json` names one.
- Storage: everything in localStorage under `mauvine.v2.*`. Histories above 20,000 rows are trimmed.
- Limits: the solver uses simulated annealing, so a plan is a good result and not a proven optimum. The 1.5x quarter-plan speed target is not met. Not installable; no service worker.
- Checked 2026-11-28: `node tests/run.js all` passes 53 of 53. The 40 golden runs reproduce identically. The open-seat lower bound is tight on 79 of 83 instances that have one, and the solver never beats it across 120 random instances.
- Not checked: optimality beyond open seats and rest conflicts. The HTML test pages and `tests/ui-check.py`.
- Source: [nickburser122/alt-plan-maker](https://github.com/nickburser122/alt-plan-maker)

<a href="https://460-prices.vercel.app"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/daleel-dark.svg"><img src="assets/daleel-light.svg" alt="Two decrees. Each record traces back to one and carries a confidence tally." width="100%"></picture></a>

### [Daleel](https://460-prices.vercel.app)

Searches 2,714 records from Egypt's Health Insurance Organization price lists (decrees 460/2024 and 996/2020), with a source and a confidence score on every amount.

- Network: loads Google Fonts. The price data are files served from its own origin.
- Storage: the estimate, tier and language in localStorage (`daleel.*`).
- Limits: beneficiary co-payments outside radiology are not covered, because decrees 282/1975 and 769/2009 were not provided. Meal prices, dye unit prices and the issue date of decree 460 are not in the source. Not installable; no service worker.
- Checked 2026-11-30: the page loads in headless Chromium with no script error, and a search returns results. The repository has no tests; its README lists data checks without a date.
- Source: [nickburser122/460-prices](https://github.com/nickburser122/460-prices)

<a href="https://ag-search.vercel.app"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/ag-search-dark.svg"><img src="assets/ag-search-light.svg" alt="Rows of capsules with one match and its near neighbours picked out." width="100%"></picture></a>

### [AG Search](https://ag-search.vercel.app)

Typo-tolerant lookup over 1,121 formulary items: 977 free and 144 paid with a patient contribution.

- Network: loads Google Fonts. The formulary is a file served from its own origin.
- Storage: the theme, pins, recents and the parsed free list in localStorage (`ag.*`). A service worker caches the app for offline use after the first visit.
- Limits: the data is the formulary file bundled with the app, and prices cannot be edited inside it. Some paid items are priced as 50% of the supply price instead of an amount.
- Checked 2026-11-30: the page loads in headless Chromium with no script error, and a search returns results. The repository has no tests.
- Source: [nickburser122/AG-search](https://github.com/nickburser122/AG-search)

<a href="https://bayan-mauve.vercel.app"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/bayan-dark.svg"><img src="assets/bayan-light.svg" alt="Costs ranked from right to left, with a running total." width="100%"></picture></a>

### [Bayan](https://bayan-mauve.vercel.app)

Analyses health-insurance pharmacy cost reports from xlsx, xls and xlsm files, in Arabic.

- Network: loads Google Fonts. The app's own code makes no request, so files are read in the browser and not uploaded.
- Storage: group-by and export preferences, saved views and the الموازنة tags in localStorage (`bayan.*`).
- Limits: the interface is Arabic and right-to-left only. A header mapping is not remembered per file layout, and filters are not kept in saved views. Not installable; no service worker.
- Checked 2026-11-30: the page loads in headless Chromium with no script error. The repository has no tests.
- Source: [nickburser122/bayan](https://github.com/nickburser122/bayan)

<a href="https://duckbench.vercel.app"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/duckbench-dark.svg"><img src="assets/duckbench-light.svg" alt="Two routes from one table to another: a long one with many steps and a short one with few." width="100%"></picture></a>

### [Duckbench](https://duckbench.vercel.app)

Cleans, reshapes, joins and exports CSV, Excel and Parquet files in two engines: Full (DuckDB-WASM, every transform) and Express (Arquero, common transforms, CSV and Excel only).

- Network: loads DuckDB-WASM and Arquero from cdn.jsdelivr.net. It calls registry.npmjs.org for the latest DuckDB version when asked, and extensions.duckdb.org when Full first needs an extension. The page's security policy blocks Custom SQL steps from reaching any other site.
- Storage: the session, pipelines and source files in IndexedDB. The theme and the Express engine choice in localStorage.
- Limits: Full downloads DuckDB-WASM at run time, so its first load needs a connection. There is no service worker, so the page does not work offline. Not installable.
- Checked: no run is recorded. `selftest.html` needs the CDN downloads, and a run for this page could not load DuckDB.
- Source: [nickburser122/duckbench](https://github.com/nickburser122/duckbench)

---

The code is written with AI models. The Checked and Not checked lines state how far each tool was verified.

[All repositories](https://github.com/nickburser122?tab=repositories) · Main account: [datakid](https://github.com/datakid)
