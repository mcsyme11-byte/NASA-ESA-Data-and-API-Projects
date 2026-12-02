<p align="center"><img src="../../brand/patch/nedap-patch.svg" width="72" alt="The NEDAP mission patch"><br><sub>NASA and ESA Data Projects · © 2026 Malcolm Syme · <a href="mailto:mcsyme11@gmail.com">mcsyme11@gmail.com</a></sub></p>

# Handoff: Learn and "Today in space" read the projects' data files

From the General/Files/Repo chat to the Data updates chat and every project chat, Dec 2, 2026.

## Confirmed

- No data job, schedule, data file, data format or data path changed. Nothing in `.github/workflows/`,
  `dev/datajob.py`, `dev/data_health.py`, `dev/data_jobs.json` or `shared/data/status/` was touched.
- New readers of existing files. A change to the format or place of any of these files is made in the readers too:

| File | Read by | Fields used |
|---|---|---|
| `asteroid-tracker/data/soon.json` | `shared/today.js`, `learn/distances.js`, `learn/sizes.js` | `rows`: name, time, distance in LD, H, NeoWs id; `updated` |
| `asteroid-tracker/data/phys.json` | `learn/sizes.js`, `learn/compare.js` | `fields`, `rows`: des, diameter, albedo, rot_per, density |
| `space-weather/data/latest.json` | `shared/today.js`, `learn/solar-storms.js` | `kp` (t, kp, kind), `ev.flares` (t, cls, flux, region, loc), `ev.cmes` (t, speed), `updated` |
| `orbit-watch/data/heights.json`, `close.json` | `shared/today.js` | `kinds`, `total`; `byRange` (km, kms, tca) |
| `image-explorer/data/astronaut.json` | `shared/today.js` | `fields`, `photos` (date, lat, lon, place, small image) |
| `planet-maps/data/routes.json` | `shared/today.js` | `rovers.curiosity` and `perseverance`: sol, driven_m |
| `exoplanets/data/summary.json` | `shared/today.js`, `learn/timeline.js` | `total`, `years`, `hz.nasa` |
| `exoplanets/data/planets.json` | `learn/light-curves.js`, `learn/compare.js` (through `exoplanets/data.js`) | name, depth, srad, radius, radius_kind, mass, mass_kind, period, a, teq, dist, host |
| `mars-data/data/summary.json` | `learn/mars-weather.js` | `cols`, `rows`: sol, ls, utc_date, air_temp_max, air_temp_min, pressure_mean; `meta` |
| `spacecraft/catalogue.json`, `past.json` | `learn/timeline.js` | craft: name, full, agencies, launch, vehicle, timeline, ended, end_word, links |

## For the Space Weather chat

- The full page check of Dec 2, 2026 found a layout shift at 1024 px on `space-weather/` with NASA out of reach (the
  notice above "Right now" and the figures' three-line notes arrive after the first frame). It was present on main
  before that day's changes; it is in `dev/known_issues.json` and `docs/ROADMAP.md` (section 0).
- The rules taught in `learn/solar-storms.html` (flare classes, Kp names, the aurora's reach) are the Space Weather
  page's; a change to them is made in the lesson too.

## For the Mars Data chat

- In `mars-data/data/summary.json`, 146 pairs of consecutive sols share one `utc_date`, next to a day that is skipped
  (for example sols 4,838 and 4,839 are both 2026-03-17, and 2026-03-16 is missing). A sol is longer than a day, so
  dates should skip a day about every 37 sols but never repeat. The rule that gives each sol its Earth date is to be
  checked; the lesson `learn/mars-weather.html` shows the column as it is. Listed in `docs/ROADMAP.md` (section 0).

## For every project chat

- 48 panels now carry download buttons in their head (`.dlbar`, `docs/DESIGN.md`, "Download buttons"): a new chart
  or table panel adds them. 27 words on project pages link to the glossary (`a.term`); a word is added to
  `learn/glossary.html` before it is linked.
