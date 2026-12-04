<p align="center"><img src="../../brand/patch/nedap-patch.svg" width="72" alt="The NEDAP mission patch"><br><sub>NASA and ESA Data Projects · © 2026 Malcolm Syme · <a href="mailto:mcsyme11@gmail.com">mcsyme11@gmail.com</a></sub></p>

# Handoff: the solar system map replaced the Asteroid Tracker's map and the spacecraft map

From the General/Files/Repo chat to the Data updates chat and the Asteroid Tracker chat, Dec 4, 2026.

## Confirmed

- The solar system map (`map/`) went live on Dec 4, 2026 (mock-up approved by the developer on Dec 3, 2026). It took
  the place of `asteroid-tracker/map.html` (with `map.js`) and of the spacecraft map's page (`spacecraft/index.html`,
  `app.js`, `spacecraft.css`), which were removed. `404.html` forwards both old addresses to `map/`, with their
  parameters (`?focus=`, shared views, `?craft=`).
- No data job, schedule, data file, data format or data path changed. Nothing in `.github/workflows/`,
  `dev/datajob.py`, `dev/data_health.py`, `dev/data_jobs.json` or `shared/data/status/` was touched.
- The renderers stay where they were and gained options whose defaults leave every other page as it was:
  `asteroid-tracker/skymap.js` (`mask`, `astOn`, `colorBy: 'tone'` with `tone` and `tonePal`, `orbitsOn`) and
  `spacecraft/spacemap.js` (`markStyle: 'dot'`, `colourOf`, `craftOn`, `names`).
- The map reads these files; a change to their format or place is made in `map/app.js` too:

| File | Fields used |
|---|---|
| `asteroid-tracker/data/neos.json` | every column of `rows` (orbit, H, diameter, pha, class, years) |
| `asteroid-tracker/data/risk.json` | the designations (through `esa.js`) |
| `asteroid-tracker/data/YYYY.json`, `years.json` | `rows`: time, distance in LD, designation; `years`: year, `counts['10']` |
| `asteroid-tracker/data/famous.json` | `passes` (unchanged from the old map) |
| `spacecraft/catalogue.json`, `past.json` | every field (unchanged from the spacecraft map) |
| `spacecraft/data/positions.json`, `tle.json`, `routes.json`, `links.json` | unchanged from the spacecraft map |

## For the Data updates chat

- `dev/data_jobs.json` links the "Spacecraft data" job to the page `spacecraft/` ("Spacecraft map"); that address now
  forwards to `map/`. Linking it to `map/`, named "The solar system map", is left to this chat (its file).
- No page reads `asteroid-tracker/data/spacecraft.json` any more (the solar system map draws the spacecraft from
  `spacecraft/data/positions.json`). `fetch_map_data.py` may stop writing it; `asteroid-tracker/mapdata.js` still has
  a reader for it, unused by any page.

Both items are in `docs/ROADMAP.md`, section 0.

## For the Asteroid Tracker chat

- Since the evening of Dec 4, 2026 the tab bar has no "Map" tab: the map is a word of its own in every page's top
  menu (decided by the developer). Earlier note, kept for the links: the tab bar's "Map" on every page of the project linked to `../map/`; "Show on the map" (search results) and "Show on
  the solar system map" (an asteroid's page) link to `../map/?focus=<designation>`.
- The map's rules on the "Map" styles in `tracker.css` (`#map`, `.tourbanner`, `.mapbar.years`, `.classlist`,
  `.craftlist`, `.tourcard`) no longer have a page that uses them; they may be removed with care, as some classes
  (`.tags`, `dl.mini`, `.sharemsg`) are used by the other pages.
- `asteroid-tracker/preview.js` is no longer used by any page (the home page shows `map/preview.js` since Dec 4,
  2026). It may be removed, with its line in `asteroid-tracker/README.md`.
- The home page's "Closest pass, next 7 days" (`asteroid-tracker/soon.js`) shows a provisional designation in the
  source's brackets, "(2026 WZ4)"; the map shows it without them.
- "Add to calendar" (decided by the developer, Dec 4, 2026): `shared/ics.js` (`downloadIcs(name, events)`) makes an
  iCalendar file in the browser and downloads it; nothing is sent anywhere (Privacy page). The solar system map uses it
  for an asteroid's next pass and for all of "This week" (`passesToCalendar()` in `map/app.js`: the moment of closest
  approach, a half-hour event, the distance and a link to the map). To add in this chat's files: the same button on
  the tracker's passes (`asteroid-tracker/tracker.html`, `object.html`) and on Sky Finder's space station passes (the
  rise time as the start, the set time as the end, with the brightest point in the description).
- The phone sweep of Dec 4, 2026 (every page at 320 to 430 px, with an iPhone's screen and touch) found on an
  asteroid's page (`asteroid-tracker/object.html`) two links styled as tags, "Show on the solar system map" and
  "JPL's page", 24 px tall: under the 40 px tap target for phones (`tracker.css`, `a.tag`).
