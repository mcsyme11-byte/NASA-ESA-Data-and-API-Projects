<p align="center"><img src="../brand/patch/nedap-patch.svg" width="72" alt="The NEDAP mission patch"><br><sub>NASA and ESA Data Projects · © 2026 Malcolm Syme · <a href="mailto:mcsyme11@gmail.com">mcsyme11@gmail.com</a></sub></p>

# History

How NASA and ESA Data Projects came about, in order.

## November 8, 2026 — the idea and the repository

- The developer planned three learning projects built on NASA's open data and APIs, in one Claude project named
  "NASA and ESA Data Projects": an **asteroid tracker** (near-Earth objects sorted by size and distance, with an interactive
  dashboard), a **Mars data** study (cleaning, organising, statistics and charts of mission measurements) and a
  **NASA image explorer** (searching NASA imagery by date, location and mission, starting from GIBS).
- Notes from the first discussion: NeoWs's feed covers at most 7 days per request; some older Mars APIs (such as
  InSight's weather feed) ended with their missions, so archived PDS data is the better source; GIBS is imagery of
  Earth without missions to filter by, so it is paired with the NASA Image and Video Library.
- Decided: one repository, a folder per project; public, for free GitHub Pages hosting and as a portfolio, with no
  API key ever committed.
- The repository was set up with the shared look of the developer's other projects, a NASA API helper, a home page,
  placeholder pages and the documents in `docs/`.

## November 8, 2026 — Asteroid Tracker, version 1

- The plan was confirmed in the project's own chat: hand-drawn SVG charts, the year view from JPL data in version 1,
  and a mock-up first. The mock-up (with made-up data) was approved the same day.
- Checking the live services showed two limits: the JPL close-approach API cannot be called from a web page, and
  NeoWs's rate-limit headers cannot be read by one. The year view therefore reads a file refreshed daily by GitHub
  Actions, and the key settings show the key's limits instead of the requests left.
- The page went live on GitHub Pages with the week view, filters, three graphs, the year view and key settings.

## November 8, 2026 — Asteroid Tracker: each asteroid's page, the orbit diagram, past years

- After version 1 the charts gained "How to read this" notes, and three additions were built the same evening: a
  page for each asteroid, past years in the year view, and an orbit diagram, the one singled out for particular care.
- The orbit maths was checked before the diagram was drawn: Earth's distance from the Sun at perihelion and
  aphelion, and an asteroid's distance from Earth on the day of a close approach, matched NASA's figures.

## November 9, 2026 — famous close passes and going back

- The developer reported choppy frames when zoomed in close, a poorly laid-out spacecraft list, identical full-screen
  and exit icons, and the lack of a way back to the exact spot on the previous page; he also asked whether the map
  shows Earth where it is right now. All were addressed, together with three approved ideas: links for every name
  in the "By year" tables, famous close passes, and a background thread for the orbit maths.
- The zoomed-in slowness came from lines that ran far off screen: the browser still worked out every dash of them.
  Cutting each line to the visible area removed it.
- Two-body orbits cannot show a famous pass correctly, because Earth's pull bends the asteroid's path during the
  pass. Precise positions from NASA/JPL Horizons are used for those passes instead.

## November 8–9, 2026 — the solar system map

- The developer asked for a map of all the asteroids around the Sun that could be turned smoothly and seen from
  different vantage points, with spacecraft such as the Voyagers, plus a search with results after every letter.
  A mock-up with made-up asteroids was approved; the developer then asked for a guide to asteroid names, year
  filters and a fix to the full-screen button, built directly.
- Smoothness was measured throughout. Two changes made playing reach 60 frames a second: each object's orbit is
  solved starting from the previous frame, and the dots are drawn at 1.5× resolution rather than 2×.
- The real data showed that NASA's list of near-Earth objects includes about 200 comets (Halley among them), which
  became their own colour on the map.

## November 9, 2026 — Image Explorer, version 1

- The plan was confirmed in the project's own chat (OpenLayers, eight GIBS layers, tabs, place search), and the
  live services were checked first. The fire layers turned out to work only in the `epsg4326` projection, which set
  the map's projection.
- The first mock-up showed the daily satellite map. The developer found it disappointing (the gaps between
  satellite passes, no detail down to houses) and asked for a globe like the solar system map, with pictures pinned
  to places on Earth and to galaxies in the sky; the daily map was kept for following fires and storms.
- NASA's event feed holds over 7,000 "open" events, most with no report in months; the globe shows those reported in
  the last 30 days, about 35.
- The globe mock-up was approved the same night and published with about 1,350 sky objects.

## November 9, 2026 — Image Explorer: five additions overnight

- The developer asked for five additions and went to bed. NASA, SIMBAD and the astronaut photo site cannot be reached
  from the build session, so a temporary GitHub Actions job on a separate branch checked them and committed what it
  found; Natural Earth was downloaded directly.
- The check of the hand-listed sky positions found one real mistake: the Rho Ophiuchi marker sat on the star, not on
  the cloud complex named after it.
- The astronaut photo site turned out to have a documented API that needs a free key, requested by email. The daily
  job was built to start working as soon as the key is stored as a GitHub secret.

## November 9, 2026 — NASA and ESA

- The project became **NASA and ESA Data Projects**: ESA (the European Space Agency) data is added alongside NASA's
  where it helps, with NASA as the main source. The repository was renamed NASA-ESA-Data-and-API-Projects, and the site
  moved to https://mcsyme11-byte.github.io/NASA-ESA-Data-and-API-Projects/.
- Project-wide rules for ESA sources were added (check ESA's documentation first, credit ESA wherever its data appears,
  never ESA's logo, free to run), and every page now says the project isn't endorsed by NASA or ESA.

## November 9, 2026 — ESA's data in the Asteroid Tracker

- The Asteroid Tracker became the first project to show ESA's data beside NASA's: the impact-risk lists of ESA's NEO
  Coordination Centre and NASA/JPL's Sentry, side by side in a new Impact risk tab, on each asteroid's page and on the
  map. Neither centre's server answers web pages directly, so the twice-daily data job copies both lists.
- The first run showed a speed given as "nan", which made the file unreadable in a browser; the job now keeps only
  finite numbers.

## November 11, 2026 — Project Record

- The project gained a Project Record: the whole project as one PDF, rebuilt by GitHub after every change except the
  daily data updates, in the same way as the developer's other projects.

## November 12, 2026 — No key needed for visitors

- The Asteroid Tracker's "This week" list and asteroid pages had relied on each visitor's NASA key, or NASA's shared
  demo key (30 requests an hour and 50 a day per connection). The daily data job now copies that data with the
  developer's key, kept as a GitHub secret, so the site works for every visitor without a key.

## November 11–12, 2026 — Mars Data, version 1

- Mars Data was planned around Curiosity's weather station (REMS), with Perseverance (MEDA) and ESA's Mars Express
  to follow, and the whole record from sol 1, cleaned slowly and in chunks. The archives turned out to be reachable
  only from GitHub's servers, so the work ran there, on a separate branch, with a cleaning report for every chunk.
- Careful checking caught several traps: a column named "solar longitude" that is the Sun's direction from the rover,
  not the season; NASA's index stopping at sol 4133 while the data reaches sol 4843; two tables in one ancillary file;
  quality flags whose first character is not a quality check at all.
- The developer approved the mock-up the same night, and the page went live with Mars Years 31–33 (sols 1–1293).

## November 12, 2026 — Sky Finder and the spacecraft map

- The developer proposed a phone app that points the camera at a passing asteroid and a page of the passes visible
  from the visitor's place, then a map of everything humans have sent into space that is still working. Mock-ups were
  approved with changes (more realistic icons, a plainer banner, facts checked line by line, the phone experience
  first) and both were built and published together: the "Visible from here" tab, **Sky Finder** and the
  **spacecraft map**, which took over the home page's large panel.

- Over the night of November 11–12 the rest of the record was processed in batches of about five chunks, each checked
  before the next, on a schedule of checks every two hours. By midday on November 12 the page held the whole released
  Curiosity record: sols 1–4843, Mars Years 31–38, with the 2018 global dust storm and the rover's 990 m climb up
  Mount Sharp visible in the charts. A recurring evening sensor glitch (one hour at about −120 °C) was found on 26
  sols and set aside for review rather than published.

## November 13, 2026 — version 2 of the look

- After a whole-site check on November 12, the developer judged that the site no longer looked like one design:
  pieces had been added page by page without considering what they replaced. A full redesign was decided, keeping
  the same general look, and approved from mock-ups the same day.
- Every page was rebuilt on one set of shared components (`shared/theme.css`, shown on the component page `design/`),
  with real headings, one spacing scale and boxes only for things that are opened or for a single chart, map or
  table. Page styles were removed everywhere, and a new automatic check (`dev/check_styles.py`) keeps them out.

## November 14, 2026 — automatic data updates on one standard

- Automatic data updates for the whole project were given one home, the "Data updates" chat, and one set of rules,
  `docs/DATA-UPDATES.md`. Every data job now checks its files before saving, keeps the previous copy when a source
  fails, records each source's state in a status file and commits in the same way.
- A daily Data health check took over watching the run logs by hand: it reports in one GitHub issue, emailed when
  something changes.
- The place and map lists, built by hand until then, are rebuilt four times a year.

## November 17, 2026 — the NEDAP mission patch

- A mission patch drawn for the developer's portfolio became the project's logo, replacing the planet-and-ring emblem
  used since the site began. Before it was adopted, its ring text was changed from "NASA · ESA DATA" to "NEDAP · DATA
  PROJECTS", since NASA's name can't be part of the developer's own mark, and its centre symbol, which followed a free
  icon shape, was redrawn as original artwork.
- The patch, a mark without lettering and a small mark for icons now appear on every page, the home-screen icon, the
  README and the Project Record cover, all drawn from one script (`brand/patch/build_patch.py`).

## November 17, 2026 — Orbit & Space Watch planned

- Four new tools were planned as a new section of the site, from the developer's list of project ideas: a satellite
  and space-debris tracker, space weather, exoplanets, and maps of the Moon and Mars, with an asteroid mining view in
  the Asteroid Tracker. Each is built by its own chat; the plan sets what each reuses from the site so nothing is built
  twice, and which sources beyond NASA and ESA are used (CelesTrak, NOAA and the US Geological Survey).

## November 17, 2026 — Asteroid Tracker: "Within reach"

- The first tool of the Orbit & Space Watch plan went live in the Asteroid Tracker: which asteroids a spacecraft
  could reach and come back from (NASA/JPL's NHATS study), what each is likely made of, and an honest verdict on
  mining them, on a new page and on every asteroid's page.
- Building it showed that JPL's servers refuse an address after several hundred quick requests, so the monthly data
  step asks one question a second.

## November 17, 2026 — Planetary Maps

- Planetary Maps, the first Orbit & Space Watch tool, went live: maps of the Moon and Mars from NASA's orbiters, served
  by NASA's Solar System Treks, with every landing site, the rovers' routes and the best-known features. Its sources
  were checked the same day, a live mock-up was approved, and it was built on the flat map moved into `shared/` by
  the Image Explorer the same evening.
- Decided: the rovers' routes are copied daily; layers made by the US Geological Survey from NASA mission data and
  served by NASA's Trek are used; the 5 m CTX mosaic of all of Mars, credited to Caltech and Esri, is not.

## November 17, 2026 — Orbit Watch

- The second Orbit & Space Watch tool went live: a globe of the satellites and debris around the Earth, the week's
  closest predicted passes, a collision calculator built on NASA's breakup model, a model of the Kessler syndrome you
  can try, and an explainer on cleaning up orbit, with NASA's and ESA's own figures beside CelesTrak's orbits.
- Checking CelesTrak showed that objects catalogued since July 2026 no longer appear in the old two-line format, so
  Orbit Watch reads the newer format, and the spacecraft map was flagged for the same change.

## November 17, 2026 — Exoplanets

- Exoplanets went live in Orbit & Space Watch: how planets around other stars are found, each method shown with real
  measurements (TESS and Kepler light curves from MAST, 51 Pegasi's velocities, a microlensing event from the NASA
  Exoplanet Archive), and every confirmed planet with its habitable-zone verdict.
- Decided: NASA's habitable-zone rule (the NASA Exoplanet Exploration Program's) is the main one, with Kopparapu et
  al.'s temperature-adjusted rule beside it; CHEOPS counts as an ESA source; Gaia's non-commercial licence is accepted.
- Building it showed that none of the archives answers a web page directly (no CORS headers), so all the data is
  copied to the site on GitHub's servers.

## December 1, 2026 — Navigation rebuilt and a light mode

- The way around the site was rebuilt after the developer found it hard to navigate: menu panels listing every part of
  the site's pages, one Menu button on phones and tablets, a trail of links above every page heading in place of the
  Back link, and one tab bar per page at most.
- Decided: a light mode beside the dark default, switched with a sun and moon button and remembered in the browser;
  maps and charts keep their dark night-sky panels in both modes, and Sky Finder stays dark for use outdoors at night.
- Decided: the page scrolls past every map; a map takes the wheel only with Ctrl or ⌘, and two fingers on a touch screen.

## December 2, 2026 — Learn, and the site as an app

The site gained a fifth section, **Learn**: five lessons built on the projects' own data, each ending in a quiz, with
a glossary, Compare worlds and a timeline of missions. The home page opens with "Today in space", six live figures
from the data jobs' files. Charts and tables can be downloaded, words link to the glossary, the site installs as an
app with an offline copy, and a What's new page lists every addition. The footer was laid out again in four bands.

## December 3, 2026 — An emergency fix, and checks that run every time

The Learn work of Dec 2 had put glossary links inside the overview pages' card links, and on the live site the cards of
four projects broke apart; the Image Explorer's viewer also failed on some of NASA's pictures. Both were fixed the
next day. The faults had passed every check of the time, so research was done into keeping a site built by AI agents
correct as it grows (`docs/documents/2026-12-03 - Keeping a growing site correct.md`), and it led to checks that run
every time: an HTML structure check before every push, on GitHub and after every edit in Claude Code, a before-and-after
comparison with the live site, and a fresh reviewer for wide changes.

- Decided: the site's frame (top bar, menus, tabs, search, buttons, footer) takes a quiet, minimal form in the manner
  of Apple's own sites, in the device's interface type and sentence case, with one hover and one mark for the page
  shown; the content keeps the serif "old money" look.
- Decided: one search engine for the whole site, with a large search on the home page that fills in as you type
  (pages, words, asteroids, planets, spacecraft and NASA's pictures); the home page also shows the newest photos from
  the space station and four ways into the site.
- Decided (evening): the top menu is one opaque sheet under the bar on every page, in the manner of Apple's own top
  menu, approved from a mock-up; motion while scrolling moves only boxes, charts and photos, once, never text, and
  never with "Reduce motion"; "NEDAP" stands on its own line under the footer's title.

## December 4, 2026 — One map of the solar system

The Asteroid Tracker's map and the spacecraft map became one page, the solar system map (`map/`), approved from a
mock-up on Dec 3, 2026: the planets, every near-Earth asteroid and comet and the spacecraft, with a column of filters
for everything on it. The Earth map gained a box for coordinates, and every photo from the space station a link to
the spot where it was taken.

- Decided: one map for the solar system, with advanced filters, that the site can always point to; the Earth map
  stays separate, since it shows the Earth itself.
- Decided: every photo with coordinates links to the Earth map at that spot ("Show where this was taken"), copying the
  coordinates, and names its general area (the country, or the ocean) from Natural Earth data the site already keeps.
- Decided (evening): the map gets its own word in the top menu; it returns visitors to the page they came from; every
  map card stands on a dark band across the whole window (option D), so every page's title stays the same; the home
  page shows the solar system map with cards for its views; guided tours, "This week" and measuring on the map.
- Decided (night): the timeline animates as it is read, with a player; Compare worlds tells much more about each world;
  "Add to calendar" for asteroid passes; a bar at the foot of the screen in the installed app on phones.
