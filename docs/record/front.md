<p align="center"><img src="../../brand/patch/nedap-patch.svg" width="72" alt="The NEDAP mission patch"><br><sub>NASA and ESA Data Projects · © 2026 Malcolm Syme · <a href="mailto:mcsyme11@gmail.com">mcsyme11@gmail.com</a></sub></p>

# About this record

This is the complete record of **NASA and ESA Data Projects**, Malcolm Syme's learning-and-exploring projects built on the open data of NASA and ESA (the European Space Agency): the Asteroid Tracker, the Image Explorer, Mars Data, the four tools of Orbit & Space Watch and two utilities: what each project is and how it works, where everything stands, what is planned, every change so far, the data sources and their terms, the design, the decisions and working rules, the site's own pages, the licence and credits, and the repository's full history.

It is built from the project's public GitHub repository (mcsyme11-byte/NASA-ESA-Data-and-API-Projects) and rebuilt automatically after every change, so it matches the repository at the commit named on its cover and on the Document control page. The one exception is the daily data updates: automatic commits that only refresh data files (the asteroid data, the astronaut photos and similar). None of those files are in this record, so they don't start a rebuild, and the Repository History counts them instead of listing them. Each chapter names the repository file it comes from; links lead to that file on GitHub.

| | |
|---|---|
| **Developer** | Malcolm Syme · mcsyme11@gmail.com |
| **Built with** | Claude (Anthropic) |
| **Repository** | github.com/mcsyme11-byte/NASA-ESA-Data-and-API-Projects (public) |
| **The site** | mcsyme11-byte.github.io/NASA-ESA-Data-and-API-Projects |
| **Licence** | MIT License (the project's own code and documents); outside data and libraries keep their own terms |
| **Edition** | see the cover and Document control |

# The projects at a glance

| Project | What it does | Data | Where it stands |
|---|---|---|---|
| **Asteroid Tracker** | The near-Earth objects passing Earth this week and every year since 2000, sorted by size and distance (also in Moon distances), a page and orbit diagram for each, a search, and a map of all of them with the planets and spacecraft; impact-risk lists from NASA/JPL and ESA side by side | NASA NeoWs; NASA/JPL close-approach data, Small-Body Database, Horizons and Sentry; ESA NEO Coordination Centre | Live since November 8, 2026; its data is refreshed daily |
| **Image Explorer** | The Earth from orbit on any day since 2000, a globe inside the real sky with natural events and astronaut photos, and the picture libraries of NASA, ESA/Webb and ESA/Hubble, searchable by subject, mission and date | NASA GIBS, EONET, Image and Video Library and astronaut photography; ESA/Webb and ESA/Hubble | Live since November 9, 2026 |
| **Mars Data** | Weather measured on the surface of Mars by Curiosity (since 2012) and Perseverance (since 2021), cleaned by written rules, organised by sol, season and time of day, with statistics and charts that show the patterns of a Martian year | NASA Planetary Data System (Curiosity's REMS, Perseverance's MEDA); ESA Mars Express once its archive is back | Live since November 12, 2026; checked for new data twice a week |
| **Orbit Watch** | The satellites and space junk around the Earth on a live globe, the closest predicted passes with a collision calculator, and how orbit could be cleaned up | NASA's Orbital Debris Quarterly News; ESA's Space Debris Office; CelesTrak orbits | Live since November 17, 2026 (Orbit & Space Watch) |
| **Space Weather** | What the Sun is doing now and over the last weeks: flares, coronal mass ejections, the solar wind, geomagnetic storms and the chance of seeing the aurora | NASA DONKI, iSWA and SDO; SOHO (ESA and NASA); NOAA SWPC; GFZ Kp | Live since November 17, 2026 (Orbit & Space Watch); read live in the browser |
| **Exoplanets** | How planets around other stars are found, shown with real measurements, and every confirmed planet with its system to scale | NASA Exoplanet Archive; MAST (TESS and Kepler light curves) | Live since November 17, 2026 (Orbit & Space Watch) |
| **Planetary Maps** | Zoomable maps of the Moon and Mars with every landing site, the rovers' routes and named places | NASA Solar System Treks (LRO, Viking, MOLA, HiRISE, CTX; ESA Mars Express HRSC); NASA/JPL rover routes | Live since November 17, 2026 (Orbit & Space Watch) |
| **Learn** | Five short lessons with real data and a quiz each, a glossary, Compare worlds (any two worlds to scale) and a timeline of missions and discoveries | The projects' own data files; NASA NSSDCA Planetary Fact Sheets | Live since December 2, 2026 |
| **Sky Finder** | An installable phone web app: hold the phone up to the sky to find tonight's passing asteroid | NASA/JPL close approaches and Horizons; CelesTrak | Live since November 12, 2026 (utility) |
| **The solar system map** | The planets, every known near-Earth asteroid and comet, and the active spacecraft of NASA, ESA and others, with past missions, on one map with filters for everything on it; it took the place of the Asteroid Tracker's map and the spacecraft map | NASA/JPL Small-Body Database, close-approach data and Horizons; ESA NEOCC; CelesTrak | Live since December 4, 2026 (utility; the spacecraft map since November 12, 2026) |

# Where things stand

- **Live:** the Asteroid Tracker (with its "Visible from here" tab and, since November 17, 2026, "Within reach", which asteroids a spacecraft could reach and what they are made of), the Image Explorer, Mars Data (the weather measured by Curiosity and Perseverance, since November 12, 2026), Sky Finder (a phone app for finding passing asteroids, since November 12, 2026), the solar system map (the planets, the near-Earth asteroids and the spacecraft on one map with filters, since December 4, 2026, in the place of the Asteroid Tracker's map and the spacecraft map), Planetary Maps (the Moon and Mars, since November 17, 2026), Space Weather (the Sun, storms and the aurora, read live from NASA, ESA and NOAA, since November 17, 2026), Orbit Watch (the satellites and space junk around the Earth, since November 17, 2026) and Exoplanets (how planets around other stars are found, and every confirmed planet, since November 17, 2026), and Learn (five lessons with quizzes, a glossary, Compare worlds and a timeline, since December 2, 2026), on the site, with the site's information pages (About, Contact, and a Legal page gathering Privacy, Terms of use, Credits and the licence), linked from every page's footer.
- **December 2, 2026:** the Learn section; "Today in space" on the home page; download buttons on charts and tables; words linked to the glossary; the site installable as an app with an offline copy; a What's new page; the footer laid out again in four bands.
- **The look:** since November 13, 2026 every page is built from one set of shared components (version 2 of the look), shown on the component page (`design/`) and checked after every push. Since November 17, 2026 the site has a fourth section, **Orbit & Space Watch** (Orbit Watch, Space Weather, Exoplanets and Planetary Maps), each tool in its own folder and chat; every page carries a site-map footer and, on projects with several pages, a tab bar to each of them (since November 18, 2026), and pages with live data get reload buttons (Space Weather first, November 18, 2026). Since November 14, 2026 the project's short name is **NEDAP** (NASA and ESA Data and API Projects), and since November 17, 2026 its logo is the NEDAP mission patch (`brand/patch/`), on every page, the home-screen icon, the README and this record's cover.
- **NASA and ESA:** since November 9, 2026 ESA's data is added alongside NASA's where it helps; NASA stays the main source. Every page credits its sources and says the project isn't endorsed by NASA or ESA.
- **Keys:** visitors need no key. Since November 12, 2026 the Asteroid Tracker's daily data job copies the NASA data that needs one, using the developer's key kept as a GitHub repository secret (`NASA_API_KEY`), never in the code.
- **Data updates:** since November 14, 2026 the foot of every page shows live whether the site's data is up to date, and a page, How the data is collected, shows every data job's state; every data job follows one standard (checks before saving, the previous copy kept when a source fails, a status file per job) and a daily Data health check reports any job or source that stops, in one GitHub issue (see Part Data Updates).
- **Waiting:** the astronaut photos on the globe wait for a key from NASA's astronaut photography service, kept as a GitHub repository secret, never in the code.
- **Next:** the developer's testing of the Orbit & Space Watch tools, the reload buttons and Sky Finder outdoors at night; the Orbit Watch, Space Weather and Exoplanets data jobs (Data updates chat); Mars Express profiles once ESA's archive is back, as listed in the roadmap.
- **The repository:** public, with `main` protected against force pushes and deletion; GitHub checks every push for wording, personal details and keys, and rebuilds this record.

# How the work is done

- **The developer decides:** what is built and when. Questions are answered without building anything until the developer explicitly says go; new pages start as mock-ups the developer approves.
- **Real data, checked first:** every source is checked against NASA's or ESA's current documentation before anything is built on it, recorded in the data-source notes, and credited wherever its data appears.
- **Free to run:** static pages on GitHub Pages, free NASA and ESA services, no paid services, no keys in the code.
- **Tested before it goes live:** every page is checked at phone, tablet and computer widths, with its empty, loading and error states.
- **Every change is recorded:** each finished change is pushed with its roadmap and change-log entries, and this record is rebuilt.
- **Public-ready:** no personal details anywhere, except the developer credit: © 2026 Malcolm Syme · mcsyme11@gmail.com.
