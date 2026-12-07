# Changelog

## 1.0.2 – 2026-12-07

- Matching titles: while you type, note titles that match appear at once above the results (like NotePlan's ⌘J; letters in order also count). The title list is kept for the next start, so titles appear at once; it is refreshed in the background, in small steps that leave room for searches. Settings: on/off and how many (default 8).
- Results and matching titles share one narrower column (32em) for easier reading.
- Faster search: titles and dates come from that title list instead of one request per note; result lines are read in parallel.
- Live search: results appear while you type (after a short pause, from 3 letters or a complete filter). Only one NotePlan search runs at a time; input typed meanwhile is searched right after. Enter still works.
- Changed settings (language, treasure tag, Raindrop token) take effect in an open view right after saving – no reload needed.
- New settings: results shown (default 60), recent days for *Journal* and *Done* (default 30), calendar look-back (default 400).
- Schatzkiste: no second note when NotePlan reports an error after it has already created the note.
- Empty settings answers are ignored, so a view never falls back to the defaults by mistake; settings that arrived once are kept in the view's storage, because after a restart NotePlan gives the view none until they are saved.
- `script.js` holds only the settings hook now; the compatibility shim for NotePlan < 3.21 and `tools/build-shim.mjs` are gone.

## 1.0.1 – 2026-12-06

- Settings are read more robustly; `onSettingsUpdated` added.
- Raindrop reminder button removed; Raindrop search syntax hidden without a token.
- README: close the settings dialog and reload the view after saving the token.
- `plugin.json` lists the view files in `plugin.dependencies`, so NotePlan checks that a release contains all files.

## 1.0.0 – 2026-11-23

First public version.

- Search view in the NotePlan sidebar with grouped results and highlighted matches.
- Quick-search buttons, filters by date, heading, folder and line type, wildcards `*` and `?`.
- Open notes with a click, ⌥ split view (reused), ⌘ new window, ↑↓ and Enter.
- Schatzkiste: collect results and save them as Markdown (new note, today's note, clipboard).
- Optional Raindrop.io source with favourites.
- NotePlan theme, light and dark. English and German, automatic or set in the settings.
