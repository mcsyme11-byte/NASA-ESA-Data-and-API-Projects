<p align="center"><img src="brand/patch/nedap-patch.svg" width="160" alt="The NEDAP mission patch"></p>

# NASA and ESA Data Projects

**Learning-and-exploring projects built on real data from NASA and ESA (the European Space Agency) and their APIs.**
Designed, directed and tested by **Malcolm Syme**; the code is written with Claude, an AI coding assistant.

**The site:** https://mcsyme11-byte.github.io/NASA-ESA-Data-and-API-Projects/

**Short name:** NEDAP (NASA and ESA Data and API Projects), the name under the site's icon on a phone's home screen
and wherever the full name does not fit.

## The projects

| Project | What it is | Data | Status |
|---|---|---|---|
| [**Asteroid Tracker**](asteroid-tracker/) | The near-Earth objects passing Earth this week and every year since 2000, a page and orbit diagram for each, a search, and a turnable map of all 43,000 with the planets and spacecraft | NASA NeoWs; NASA/JPL close-approach data, Small-Body Database, Horizons and Sentry; ESA NEO Coordination Centre (risk lists, close approaches) | **Live** |
| [**Mars Data**](mars-data/) | Weather measured on Mars by Curiosity (since 2012) and Perseverance (since 2021), cleaned by written rules and organised by Mars day, season and hour, with charts and a page on how the data is made | NASA Planetary Data System (Curiosity's REMS, Perseverance's MEDA) | **Live** |
| [**Image Explorer**](image-explorer/) | The Earth from orbit on any day since 2000, a globe inside the real sky with natural events and astronaut photos, and the picture libraries of NASA and ESA, searchable by subject, mission and date | NASA GIBS, EONET and Image and Video Library; ESA/Webb and ESA/Hubble picture archives | **Live** |

**Orbit & Space Watch** (live since November 17, 2026; the section's page is [`space-watch/`](space-watch/)):

| Tool | What it is | Data | Status |
|---|---|---|---|
| [**Orbit Watch**](orbit-watch/) | The satellites and space junk around the Earth on a live globe, the closest predicted passes and a collision calculator, and how orbit could be cleaned up | NASA's Orbital Debris Quarterly News; ESA's Space Debris Office; CelesTrak orbits | **Live** |
| [**Space Weather**](space-weather/) | What the Sun is doing now: flares, coronal mass ejections, the solar wind, geomagnetic storms and the chance of seeing the aurora, read live | NASA DONKI, iSWA, SDO; ESA and NASA SOHO; NOAA SWPC; GFZ Kp | **Live** |
| [**Exoplanets**](exoplanets/) | How planets around other stars are found, shown with real measurements, and every confirmed planet with its system to scale | NASA Exoplanet Archive; MAST (TESS and Kepler light curves) | **Live** |
| [**Planetary Maps**](planet-maps/) | Zoomable maps of the Moon and Mars from NASA's orbiters, with every landing site, the rovers' routes and named places | NASA Solar System Treks (LRO, Viking, MOLA, HiRISE and CTX maps; ESA Mars Express HRSC); NASA/JPL rover routes; IAU place names | **Live** |

The Asteroid Tracker's **Within reach** view (since November 17, 2026) belongs to the same plan: the asteroids a
spacecraft could reach and what they are made of.

**Learn** (live since December 2, 2026):

| Section | What it is | Data | Status |
|---|---|---|---|
| [**Learn**](learn/) | Five short lessons with real data and a quiz each (distances, asteroid sizes, light curves, storms from the Sun, the weather on Mars), a glossary of every word and unit, Compare worlds (any two, drawn to scale) and a timeline of missions and discoveries | The projects' own data files; NASA NSSDCA Planetary Fact Sheets | **Live** |

The site also installs as an app on a phone, tablet or computer, and keeps the pages last seen for use without a
connection; [What's new](whats-new/) lists every addition.

Alongside them (since November 12, 2026):

| Utility | What it is | Data |
|---|---|---|
| [**Sky Finder**](sky-finder/) | An installable phone web app: hold the phone up to the sky to find tonight's passing asteroid, with the Moon, planets, bright stars and the space stations to guide you | NASA/JPL close approaches and Horizons; CelesTrak; d3-celestial; GeoNames |
| [**Space events**](events/) | A calendar of space events in your own time: launches by SpaceX, NASA, ESA and others with a countdown, close asteroid passes, eclipses, meteor showers, spacewalks and dockings, and the space station passing over your place (since December 17, 2026; the home page's "Next launch" counts down to the next launch) | NASA, NASA/JPL, ESA and SpaceX; The Space Devs' Launch Library 2 as the backup; CelesTrak |
| [**The solar system map**](map/) | The planets, every known near-Earth asteroid and comet, and the active spacecraft of NASA, ESA and others, from low Earth orbit to the Voyagers, on one map with filters for everything on it (since December 4, 2026; it took the place of the Asteroid Tracker's map and the spacecraft map of November 12, 2026) | NASA/JPL Small-Body Database, close-approach data and Horizons; ESA NEOCC; CelesTrak |

Planned (decided December 4, 2026):

| Part | What it is | Data | Status |
|---|---|---|---|
| [**NEDAP Ground Station (NGS)**](https://github.com/mcsyme11-byte/NEDAP-NGS-Data) | A receiving station built for the project: live full-Earth pictures from a GOES weather satellite, Meteor weather pictures, ISS events and SatNOGS observations, received first-hand and shown beside the agencies' data | Received by the station: NOAA GOES; Roshydromet/Roscosmos Meteor; ARISS; SatNOGS (CC BY-SA 4.0) | **Planned** |

Order of work: Asteroid Tracker, then Image Explorer, then Mars Data, then the Orbit & Space Watch tools; each built
skills the next one used.

## How it fits together

```
NASA-ESA-Data-and-API-Projects/
├── index.html          home page linking every project and tool
├── about/ legal/ privacy/ terms/ credits/ contact/   the site's information pages
├── data-collection/ control-room/   how the data is collected, and the data jobs' control room
├── design/             the component page: every shared component, from the real style sheet
├── brand/patch/        the NEDAP mission patch, its two small marks and the script that draws them
├── shared/             the look (theme.css, the top-bar mark emblem.svg, icons/), the NASA API helper (nasa.js), the footer links (footer.js),
│                       the sky maths (sky.js, passes.js, sats.js, place.js) and satellite.js (vendor/)
├── asteroid-tracker/   Project 1
├── image-explorer/     Project 2
├── mars-data/          Project 3 (Python analysis + a charts page)
├── space-watch/        the Orbit & Space Watch section page
├── orbit-watch/ space-weather/ exoplanets/ planet-maps/   the four Orbit & Space Watch tools
├── events/             Space events, the calendar and the home page's countdown
├── sky-finder/         Sky Finder, the phone web app
├── map/                the solar system map
├── spacecraft/         the spacecraft's facts, their data job and the map's renderer
├── ground-station/     the NEDAP Ground Station's page (planned; not built yet)
├── docs/               design guide, data sources, notes, roadmap, history, and the Project Record (record/ builds it)
└── .github/workflows/  checks after every push, the daily data updates, and the Project Record rebuild
```

- **The NEDAP Ground Station (NGS)** keeps what it receives in a companion repository,
  [NEDAP-NGS-Data](https://github.com/mcsyme11-byte/NEDAP-NGS-Data) (set up December 4, 2026); its page will read it
  from there. The station's location is never published.
- **Pages run in the browser,** with no build step: plain HTML, CSS and JavaScript, hosted free on GitHub Pages.
- **One look everywhere:** the Flight Deck Suite's "old money" style (navy, brass and cream, serif type) with a
  night-sky touch, built from one set of shared components (`shared/theme.css`, shown at `design/`). See
  [docs/DESIGN.md](docs/DESIGN.md).
- **API keys are never committed.** Visitors need no key: the GitHub data jobs copy the data that needs
  one, using keys kept as repository secrets, and the pages use NASA's shared `DEMO_KEY` for anything else. Python scripts read `NASA_API_KEY` from a local `.env` file, which Git ignores.

## Getting started (developers)

1. Get a free NASA API key at **api.nasa.gov** (issued by email).
2. For the Python analysis: copy `.env.example` to `.env` and paste the key in.
3. To try the pages on your own computer, serve the folder (modules don't load from `file://`):
   ```
   python3 -m http.server 8000
   ```
   then open `http://localhost:8000`.

## Documentation

| Document | What's in it |
|---|---|
| [docs/DESIGN.md](docs/DESIGN.md) | Colours, type, the shared components, page styles and chart colours |
| [docs/DATA-SOURCES.md](docs/DATA-SOURCES.md) | Every NASA and ESA source used: endpoints, keys, limits, terms and credit lines |
| [docs/PROJECT-NOTES.md](docs/PROJECT-NOTES.md) | How it's built, decisions, how to run and publish |
| [docs/ROADMAP.md](docs/ROADMAP.md) | What's next and every pending to-do |
| [docs/HISTORY.md](docs/HISTORY.md) | How the project came about, in order |
| [Project Record (PDF)](docs/NASA%20and%20ESA%20Data%20Projects%20-%20Project%20Record.pdf) | The whole project as one PDF, rebuilt automatically after every change ([how](docs/record/README.md)) |
| [CHANGELOG.md](CHANGELOG.md) | Every change, newest first |
| [LICENSE.md](LICENSE.md) | The MIT License (the project's own code and documents) |
| [CREDITS.md](CREDITS.md) | Every outside data source and library, with its terms |

---

Data courtesy of NASA and ESA. Imagery from NASA's Global Imagery Browse Services (GIBS), part of NASA's Earth Science Data
and Information System (ESDIS). An independent project, not endorsed by NASA or ESA.

**NASA and ESA Data Projects** · Created by **Malcolm Syme** · <mcsyme11@gmail.com>
Copyright © 2026 Malcolm Syme. Released under the [MIT License](LICENSE.md); third-party data and libraries keep
their own terms, listed in [CREDITS.md](CREDITS.md). The NEDAP name and mission patch (`brand/patch/`) are the
developer's marks and are not covered by the MIT License.
