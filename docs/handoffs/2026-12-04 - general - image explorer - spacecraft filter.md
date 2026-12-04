<p align="center"><img src="../../brand/patch/nedap-patch.svg" width="72" alt="The NEDAP mission patch"><br><sub>NASA and ESA Data Projects · © 2026 Malcolm Syme · <a href="mailto:mcsyme11@gmail.com">mcsyme11@gmail.com</a></sub></p>

# Handoff: General/Files/Repo → Image Explorer — the Spacecraft filter in the picture library

Dec 4, 2026. For information: the developer asked the General/Files/Repo chat for this change directly (with the
solar system map's "See all its pictures" button), so it was made there. Nothing is waiting on the Image Explorer
chat; this note records what changed in its folder.

## Confirmed answers

- Decided Dec 4, 2026: a spacecraft selected on the solar system map has "See all its pictures", which opens the
  picture library with that spacecraft chosen; the library has a Spacecraft filter that can be set by hand.

## What changed in `image-explorer/`

- `craft-pictures.json` (new): each spacecraft's key in `spacecraft/catalogue.json` or `past.json` → `name`, and
  either `kw` (the NASA library keyword its pictures are filed under; `q` adds words) or `preset` (a mission
  button's phrasings in `PRESETS`), with `esa` (webb or hubble) where ESA's archive is searched too, `also` for other
  keys that open the same pictures, and `past`. The keywords and their counts are in `docs/DATA-SOURCES.md`.
- `explore.html`: the Spacecraft select (`#craftPick`, `#libCraft`), after the year filters so `libSel[0..2]` keep
  their meaning, and the note `#craftNote` above the results.
- `app.js`: `CRAFT`, `ALSO`, `craftReady`, `craftOf()` and `keepCraft()` beside the library's filters; `runSearch`
  adds `keywords=` (or the preset) when a spacecraft is chosen, with typed words narrowing it and only that
  spacecraft's ESA archive; `libSearch` runs with no words when a spacecraft is chosen; a mission button clears the
  spacecraft; `?craft=<key>` (or an `also` key) sets it on arrival, beside `?q=`.

## Not done

- More spacecraft can be added to `craft-pictures.json` once their keyword is checked against the library (SOHO and
  "Curiosity" alone were left out: too few or the wrong pictures).
