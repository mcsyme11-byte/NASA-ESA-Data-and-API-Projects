<p align="center"><img src="../brand/patch/nedap-patch.svg" width="72" alt="The NEDAP mission patch"><br><sub>NASA and ESA Data Projects · © 2026 Malcolm Syme · <a href="mailto:mcsyme11@gmail.com">mcsyme11@gmail.com</a></sub></p>

# The solar system map

One map of the planets, every known near-Earth asteroid and comet, and the spacecraft exploring them, on any date from
1900 to 2050, with filters for everything on it. A utility of NASA and ESA Data Projects at `map/`, live since
Dec 4, 2026 (mock-up approved Dec 3, 2026). It took the place of the Asteroid Tracker's solar system map
(`asteroid-tracker/map.html`) and the spacecraft map (`spacecraft/`); their old addresses forward here (`404.html`),
with what they asked for (`?focus=`, a shared view, `?craft=`). Created by Malcolm Syme (mcsyme11@gmail.com), © 2026.

## Files

| File | What it is |
|---|---|
| `index.html` | The page: the map card, the time bar, "Go to", "Seen from", the famous passes, the filter column, how to read it. |
| `app.js` | Everything around the drawing: loading, the filters, the views, time, Find, the card of what is picked, the famous passes, the discoveries, a past mission's route replay, links to a view. |
| `map.css` | The inside of the map: the filter column (a sheet from the bottom on phones), the chips, the key, the time bar, the cards. |
| `moid.js` | How close each asteroid's orbit comes to Earth's (its MOID), worked out in a background thread when the page opens. |

The drawing is `spacecraft/spacemap.js`, which is the asteroid map's renderer (`asteroid-tracker/skymap.js`, the
asteroids drawn straight into a pixel buffer, their positions solved in a background thread) with the spacecraft
added, from deep space down to low Earth orbit.

## Data

Nothing is fetched from NASA or ESA by the page; it reads the files the data jobs keep:

| File | What the map uses it for |
|---|---|
| `asteroid-tracker/data/neos.json` | Every near-Earth asteroid's and comet's orbit, size and discovery year (NASA/JPL Small-Body Database) |
| `asteroid-tracker/data/risk.json` | ESA's and NASA's impact-risk lists |
| `asteroid-tracker/data/YYYY.json`, `years.json` | Close passes within 10 Moon distances (NASA/JPL): "Passing Earth in the next 30 days", "Passed near Earth in" |
| `asteroid-tracker/data/famous.json` | The famous passes (NASA/JPL Horizons and close-approach data) |
| `spacecraft/catalogue.json`, `past.json` | The spacecraft and past missions (facts checked by hand) |
| `spacecraft/data/positions.json`, `routes.json`, `tle.json`, `links.json` | NASA/JPL Horizons, CelesTrak's elements, links that stopped answering |

## Filters

- **Views:** Everything, Hazardous asteroids, Passing soon, Active missions, The biggest (over 1 km).
- **Asteroids and comets:** size (a range from 10 m to over 10 km; measured where there is a measurement, otherwise
  estimated from the brightness H with an albedo of 0.14), how close the orbit comes to Earth's (0.1 to 100 Moon
  distances), potentially hazardous, on a risk list, passing within 10 Moon distances in the next 30 days, the orbit
  type (Atira, Aten, Apollo, Amor, comets), the colours (by risk, by size, by orbit), found by the end of a year, and
  the passes of one year.
- **Spacecraft:** agency, kind, crewed only, past missions, the Earth-orbit fleet, and the list of those shown,
  nearest to Earth first.
- **Planets and the Sun:** the orbits, the names on the map, a line from Earth to what is picked.

Each filter that is on shows as a chip under the map, with × to take it off; "Reset all" takes them all off. The
count beside each check is how many asteroids it would leave, given the other filters.

## How close an orbit comes to Earth's (MOID)

Worked out in `moid.js` from each orbit's elements: the asteroid's orbit is sampled at 360 points, and around each
local minimum the distance to Earth's orbit (J2000 mean elements, in the plane of the ecliptic) is narrowed down by
a golden-section search. Compared with NASA/JPL's published values on Dec 4, 2026: within about a tenth (Bennu:
0.0029 au here, 0.0032 au at NASA/JPL, which works with Earth's exact orbit at each date), so the page gives the
figures as "about". All 43,468 take about two seconds on a computer, in the background; the slider waits for them.

## Links to a view

"Share this view" and "Copy a link to this view" write the view into the address: `?view=1` and, where they differ
from the start, `r`, `tilt`, `spin`, `px`, `py` (the camera), `c` (the centre), `sel` (`a:<designation>`,
`s:<spacecraft key>`, `p:<planet>`), `date` (absent: live), `hide` (`a`, `s`, `p`), `size` (`140-` or `140-1000`, in
metres), `pass` (Moon distances), `only` (`haz`, `risk`, `soon`), `orb`, `col` (`size`, `class`), `ag`, `kind`, `sc`
(`crewed`, `past`, `fleet`), `pl` (`noorbits`, `nonames`, `line`), `tour`, `found` and `close`. Examples:
`map/?view=1&hide=a` (the spacecraft alone), `map/?view=1&sel=s:juice` (JUICE, picked), `map/?focus=99942` (Apophis).

Not endorsed by NASA, ESA or any other agency; no agency's logo is used.

## Added on the evening of Dec 4, 2026

- **Views by address:** `map/#spacecraft`, `#hazardous`, `#soon`, `#biggest`, `#week` set the filters; `#tours` and
  `#famous` bring their row into view. The top menu's "Map" sheet and the home page's cards use them.
- **This week:** Earth's neighbourhood (0.035 au across from Earth) and every pass within 10 Moon distances in the next
  seven days, from NASA/JPL's close-approach data; an object found after the day's orbit list was copied is listed but
  cannot be drawn yet.
- **Guided tours** (`GUIDES` in `app.js`): each step moves the map, sets the filters and tells one thing. The words
  are written in `GUIDES`; the counts, distances and light times are worked out from the map's own data when the step
  shows, and Hera's next step is read from `spacecraft/catalogue.json`.
- **Measuring:** the ruler button beside the zoom buttons; two taps give the distance between the objects and how long
  light takes, updated as time moves.
- **Back to …:** opened from another page of the site, the trail ends with a link back to it (the browser's own Back,
  so the page returns to where it was).
- Hash views, tours, famous passes and replays exclude each other: opening a view by address ends any of them and
  returns the date to today (`clearModes()`); emptying the address's hash returns to the whole map.
- `preview.js`: the home page's preview (the potentially hazardous asteroids, `asteroid-tracker/data/preview.json`,
  and the spacecraft).
