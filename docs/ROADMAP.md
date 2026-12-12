<p align="center"><img src="../brand/patch/nedap-patch.svg" width="72" alt="The NEDAP mission patch"><br><sub>NASA and ESA Data Projects · © 2026 Malcolm Syme · <a href="mailto:mcsyme11@gmail.com">mcsyme11@gmail.com</a></sub></p>

# Roadmap

What's next, as of December 1, 2026. Every pending to-do lives here; items are done at the developer's own pace.
Everything finished moves to [CHANGELOG.md](../CHANGELOG.md).

## 0. Repository (set up Nov 8, 2026)

- [ ] Developer testing of the site tools of Nov 19, 2026: the computer cases (D1 to D10) passed on Nov 20, 2026;
  the phone cases (M1 to M3) and the outdoor case (F1) of the site tools test plan remain
  (`docs/documents/2026-11-20 - Site tools test plan.pdf`; the live doc is linked in `docs/documents/README.md`), with
  results recorded in the doc and any failed case sent to the General chat.
- [ ] Developer testing of the maps, credits and lists of Nov 20, 2026 and the navigation of Dec 1, 2026, on a phone
  and a computer: each of the eight maps (size, + − ⟲, full screen and back, the arrows, Ctrl + wheel and two-finger
  zoom, one-finger page scrolling), the menu panels and the phone Menu, the page trail, the light/dark switch on a few
  pages, a "Credits" box opening, and the tracker's risk list scrolling inside its box.
- [ ] Developer testing of the additions of Dec 2, 2026, on a phone and a computer: each Learn lesson (the calculator,
  the real data, the quiz and its tick on the Learn page), the glossary's filter and a dotted word's explanation on a
  project page, Compare worlds (an asteroid and a planet around another star), the timeline's filters, a chart and a
  table downloaded (opened in a spreadsheet), "Today in space" on the home page, and installing the site (iPhone: Share,
  Add to Home Screen; Android or computer: "Install the app") then opening a page once without a connection.
- [ ] Developer testing of the solar system map, the Earth map's coordinates and the photo link of Dec 4, 2026, on a
  phone and a computer: each ready-made view; the size and orbit-distance sliders; a check, an orbit type and an agency
  switched off and back with the chips' ×; the colours by size and by orbit; finding Bennu, the ISS and Mars; a famous
  pass; a past mission's route replay; "Copy a link to this view" opened in a new tab; the filter sheet on a phone; an
  old address (`asteroid-tracker/map.html?focus=99942`, `spacecraft/`) opening the new map; coordinates typed on the
  Earth map, a nearby photo opened from its list; "Show where this was taken" on a photo of the home page and of the
  globe (the coordinates on the clipboard, the Earth map at the spot on the photo's day). Added the same evening: "Map"
  in the top menu and its views; "‹ Back to …" after opening the map from another page; the dark band behind every map
  card; "This week"; the four guided tours; measuring two objects; the home page's map and its six cards; the app
  shortcut (a long press on the installed icon), and the night's additions: the timeline's player and animation; Compare
  worlds' new sections (with the NASA photographs, which only a visitor's browser loads); "Add to calendar" opened in
  the phone's calendar; the installed app's bar on an iPhone; tapping a text field no longer zooming the page; and
  the afternoon's: questions in the search (with the answers worked out from the site's data), the top bar's search
  field, the NEDAP name in the top bar, the Compare worlds photographs at one size; and the evening's: "See …
  photos" on every spacecraft's and rover's card on the map, and the picture library's Spacecraft filter (a few spacecraft, with and
  without words typed, and with the NASA or ESA library chosen).
- [ ] Developer testing of the menu sheet and motion of Dec 3, 2026: point at each menu word on a project page and
  slide along the bar; tap a word on a tablet; the Menu button on a phone; scroll a project overview and the home
  page (cards, charts and photos rise once); with "Reduce motion" set on the device, nothing moves.
- [ ] Developer testing of the changes of Dec 3, 2026, on a phone and a computer: the home page's large search (type
  a planet, an asteroid, "aurora", a mission; ↑ ↓ and Enter; the pictures row and its link to the Image Explorer),
  the search panel on another page, the space station photos (one opened large, its link to NASA), the top bar's
  hover and the part shown in both colour modes, the footer at a phone and a computer width, and a picture of the
  Image Explorer's library that showed "Picture unavailable" before.
- [ ] Mars Data (for its chat): in `mars-data/data/summary.json` 146 pairs of consecutive sols share one Earth date
  next to a skipped day (sols 4,838 and 4,839 both 2026-03-17; 2026-03-16 missing); the rule giving each sol its date
  is to be checked (found by the review of Dec 2, 2026; handoff of that day).
- [ ] Asteroid Tracker (for its chat): on GitHub's first page check of Dec 2, 2026, `tracker.html#risk` at 1280 px
  showed a layout shift of 0.19 (the week's view drawn first, then hidden for the risk view); the re-run passed and
  local runs pass. Choosing the view before the first frame (from the address, in `<head>`) would remove the race.
- [ ] The claude.ai project's description and instructions to be pasted again from `docs/CLAUDE-PROJECT-SETUP.md`
  (they now name Learn, `map/`, the chats of Dec 4, 2026, General and Repo/Files Maintenance, and, since Dec 7, 2026,
  the NEDAP Ground Station's own Claude Project in place of a Ground Station chat here).
- [ ] Polish left from the independent review of Dec 1, 2026 (drawings inside the projects' maps and charts, for their
  chats): place names cut at the edge of Planetary Maps' map; names piling up at the solar system map's starting view
  (Mars and Psyche; Earth, Webb and OSIRIS-APEX); the "0 °C, water freezes" label over the data on Mars Data's daily
  highs and lows; Space Weather's flare and storm keys sharing one brass dot; on the solar system map at 375 px, the Voyagers'
  edge labels close to the "Filters" button; Space Weather's Kp axis dates touching at 375 px. Site-wide, from the second review:
  the trail naming the page ("The tracker") while the tab bar marks a view ("Search"); the Mars Data overview's and
  charts' badges naming the instruments differently; the control room's "could not be read" table message off-centre;
  the divider under Exoplanets' "Like the Sun / Red dwarf" choice touching it.

## 1. Asteroid Tracker (version 1 live Nov 8, 2026)

- [ ] **Developer testing, Sky Finder outdoors at night** (everything else in the Nov 12–13, 2026 additions passed
  on Nov 14, 2026): calibration on the Moon or a planet and the Calibrate button's dot turning green; the markers
  lining up with the real Moon, planets and bright stars; an asteroid's diamond and path; switching target with the
  row of names in the camera view; the ISS or Tiangong passes.
- [ ] ESA NEOCC's new, stable API (NEOCC's answer of Dec 10, 2026, `docs/DATA-SOURCES.md`): watch the news on the
  NEOCC portal (`https://neo.ssa.esa.int/`); when the API is announced, check it against its documentation, move
  `asteroid-tracker/fetch_risk.py` to it during the transition period while the old addresses still answer, and send
  the Data updates chat a hand-off if the job's workflow, schedule or files change.

## 2. Image Explorer (version 1 live Nov 9, 2026; home page Nov 12)

- [ ] Picture library: tune the ranking further as the developer reviews searches (the weights are in `scoreOf` in
  `image-explorer/app.js`; second and third rounds applied Nov 17, 2026).
- [ ] Further rounds of changes to the globe, as the developer reviews it.
- [ ] Roman's first images (released Dec 7, 2026) in the picture library from a list checked by hand, until NASA's
  Image and Video Library carries them (Image Explorer; handoff of Dec 8, 2026). A weekly check reports when the
  library has them.

## 3. Mars Data (live Nov 12, 2026)

Plan confirmed Nov 11, 2026 (see PROJECT-NOTES.md): three missions, updated automatically by a GitHub Actions job.

**Data and analysis**
- [ ] Developer: delete the `mars-probe` branch on GitHub (Branches page, the bin icon beside it). It held the
  one-off workflows used to process the whole record; the update job has run on its own since Nov 16, 2026.
- [ ] ESA's answer on the Mars Express MaRS credit line ("M. Plätzold, K. Pieter" on ESA's terms page; the archive names
  Martin Pätzold): email to data.licences@esa.int drafted Nov 19, 2026, sent by the developer; record the answer in
  `docs/DATA-SOURCES.md`.
- [ ] When the first real Mars Express profiles are read: check them against `CLEANING-MEX.md` and the report, confirm
  from the AIX label what the height column is measured from (geopotential height; reference surface to be stated
  in the chart's notes), then set `MEX_LIVE = true` in `mars-data/charts/index.html`, open the home page's "Above the
  surface" card and add the Mars Express row to its data table, and add the source to `CREDITS.md` and the Credits
  page in the same change.

**Automatic updates**
- The job runs weekly since Dec 10, 2026 (Data updates, section 4).

**Page**
- [ ] Developer testing of the reload buttons (added Nov 19, 2026) on the Mars Data home page and the charts page, on a
  phone and a computer: the icon spins, then "Updated hh:mm"; the charts keep the period and sol on view. With them,
  the "On this page" bars, ← and → on "One sol", and the loading shapes (Nov 19, 2026).
- [ ] Developer review of the Nov 18 additions (the dust storm section, humidity at two sites, the rovers' climbs, the
  home page's Explore cards), at the developer's own pace.

## 4. Data updates (since Nov 14, 2026)

The standard and the jobs are in [DATA-UPDATES.md](DATA-UPDATES.md); the daily Data health check reports problems in
one GitHub issue labelled `data-health`.

- [ ] Roman's first images (released Dec 7, 2026, 3:30 p.m. Eastern): checked on Dec 8, 2026 in NASA's Image and Video
  Library under "Nancy Grace Roman Space Telescope", the keyword of the picture library's Spacecraft filter.

- [ ] Confirm the retry of a failed source by the late scheduled run (added Dec 4, 2026, `failed_sources` in
  `dev/datajob.py`): the next time a source fails, the gate of GitHub's late start says "goes ahead as the retry"
  and the source is read again (CelesTrak only after its two hours). Occasion: on Dec 3, 2026 CelesTrak timed out for
  every Orbit data request at 23:13 UTC and answered HTTP 403 for the active list at 02:18 UTC on Dec 4 (its
  one-download-per-update rule, counted per address; GitHub's machines share addresses), and NASA's astronaut
  photo site could not be reached at 19:13 UTC; the run by hand at 02:18 UTC read the photos, the catalogue, the
  debris and the close passes, and the previous active list stayed on the site.
- [ ] Confirm the first alert by email (added Dec 4, 2026, "Alerts by email" in DATA-UPDATES.md): when a source
  fails two runs in a row, a comment from github-actions appears in the "Data alerts" issue (#6) and GitHub's email
  reaches the developer; a second comment and email follow when it is ok again.
- [ ] Confirm the first scheduled run of "Place and map lists" on January 2, 2027.
- [ ] "Within reach" (monthly, since Nov 17, 2026): confirm its first scheduled run, due about December 15, 2026 (28
  days after the files were built by hand): the Asteroid data run's job "reach" ran, saved `reach.json` and
  `phys.json` (or found them unchanged), and the status file shows both parts ok.
- [ ] Developer testing of the control room (`control-room/`, live since Nov 17, 2026): the page on a phone and a
  computer, and the "Copy for the chat" message when something is wrong.
- [ ] General (for its chat; handoff of Dec 10, 2026, "Parker Solar Probe at the Sun"): since the Spacecraft data
  run of Dec 9, 2026 05:25 UTC, `spacecraft/data/positions.json` holds 534 zero positions for Parker Solar Probe
  (Nov 22, 2026 to about Apr 5, 2027), so the map draws it at the Sun; listed in `dev/known_issues.json` (accuracy)
  until `spacecraft/fetch_spacecraft.py` skips or replaces them.
- [ ] Developer decision: add a step to the Spacecraft data job that runs `node dev/check_accuracy.mjs` before the
  data is saved and keeps the previous `positions.json` when it finds something not already known (the zero
  positions of Dec 9, 2026 were saved because the data guard does not look at positions).
- [ ] Mars data is weekly since Dec 10, 2026 (Mondays 09:23 UTC; 14 of 14 runs since Nov 16 successful, no health
  or alert issue): the outside clock's timer "NEDAP Mars data 09:23 UTC" at cron-job.org still starts it on Thursdays
  too; untick Thursday in that timer's schedule (with the developer's approval), then remove this item.

## 5. Orbit & Space Watch (planned Nov 17, 2026; all four tools live since Nov 17)

Four tools in a new section of the site, each built by its own chat in its own folder, and the asteroid mining view
(section 1). Plan approved Nov 17, 2026; the decisions are in `docs/PROJECT-NOTES.md` and the handoff of the same
day. Every piece: sources confirmed against the agency's current documentation and recorded in `docs/DATA-SOURCES.md`
first; a mock-up approved before building; only the shared components; credits, and the Privacy page for any service
a visitor's browser contacts, in the same change; data jobs handed to the Data updates chat.


**Shared map and globe:** done Nov 17, 2026 (`shared/globe.js`, `shared/flatmap.js`; how to use them in
`docs/PROJECT-NOTES.md`, "Shared map and globe"). Planetary Maps and Orbit Watch can build on them.

**5a. Orbit Watch (`orbit-watch/`)**: live since Nov 17, 2026 (home page, What's in orbit, Close calls and
collisions, Cleaning up; see `orbit-watch/README.md`).
- [ ] Developer testing, on a phone and a computer, once the first data has arrived: the globe (turning, zoom, tapping
  a dot, search, speeds, the kind switches), a close approach's "Watch" replay, the calculator and the model.
- [ ] CelesTrak's answer: one file of elements for every catalogued object, the twice-a-day schedule, and the credit
  line. Email drafted Nov 19, 2026 (CelesTrak publishes no email address: the developer sends it through T.S. Kelso's
  public contact, for example Bluesky @tskelso.bsky.social). Until then the globe shows the working satellites and the
  three debris clouds published as groups, and the heights chart counts everything.
- [ ] Spacecraft map (its owner): its Earth-orbit fleet switch to link to Orbit Watch. (CelesTrak's CSV, for
  six-digit catalogue numbers, is read since Nov 19, 2026.)
- [ ] Possible later: "Can I see it tonight?" for any object (Sky Finder predicts passes of the space stations only).

**5b. Space Weather (`space-weather/`)**: live since Nov 17, 2026
- [ ] Developer testing of the reload buttons (added Nov 18, 2026): the page head's button and each panel's, on a
  phone and a computer.
- [ ] The developer's own look on a phone, at his own pace (the live site was checked in a browser on Nov 18, 2026:
  live solar wind, Kp, X-rays and DONKI events arrive, the SDO, SOHO and NOAA pictures load, the place search and
  the aurora verdict work, "Since 2010" shows).
- [ ] The data job runs since Nov 18, 2026 (`space-weather-data.yml`; first run by hand wrote `latest.json` with 31
  flares and 145 solar wind points, and `archive.json` with 200 months from April 2010). Check on the live site: the
  "Since 2010" button appears, and the page falls back to the saved copy when NASA cannot be reached.
- [ ] Later, if wanted: a short animation of the last day's SOHO pictures (SOHO offers movies, not checked yet).

**5c. Exoplanets (`exoplanets/`)**: live Nov 17, 2026 (`exoplanets/README.md`)
- [ ] Developer testing of Exoplanets (built and published Nov 17, 2026): the overview (counts, the light-curve
  buttons, "Make a transit", the two catalogue charts and their tooltips, the nearest planets), How they are found
  (the 51 Pegasi wobble, the microlensing "Around the planet" view, the tables), and Every planet (search, the method
  filter, "Habitable zone", "About Earth's size", sorting, "Show more", a planet's page and the browser's Back).
- [ ] Developer testing of the additions of Nov 18, 2026: the Webb picture of HR 8799 and its table (How they are
  found), and "Where it is in the sky" on a planet's page (the star map, the best month, the heights).
- [ ] Developer testing of the additions of Nov 19, 2026: the CHEOPS light curve of WASP-189 b on the overview, and the
  "Reload the planet list" button on the three pages.

**5d. Planetary Maps (`planet-maps/`)**: live Nov 17, 2026 (`planet-maps/README.md`)
- [ ] Developer testing on a phone and a computer: the Globe, North and South views (added Nov 17, 2026), both tabs, the three Mars maps, the close-ups (Apollo 11's
  "Zoom into the close-up", Jezero's "Zoom to Perseverance"), search by name and by coordinates, the grid and the place
  card's links to Mars Data.
- [ ] Links to it: Image Explorer's globe ("Moon and Mars maps", Image Explorer chat); Mars Data's "Two craters"
  chart (Mars Data chat); the spacecraft map's Moon and Mars orbiters.

## 6. Waiting on outside sources (kept Nov 19, 2026)

Work that waits for an agency or service to publish, return or change something. Each item names where to look; any
chat that sees one become available tells the owning chat (named in bold), which does the work and removes the
item. The Mars Express archive and Gaia are checked first, as the soonest likely.

- [ ] **Spacecraft map:** Tianwen-1 (Horizons id -9901491 holds only its cruise, to Feb 10, 2021), Tianwen-2 and
  Chang'e 7 are not in Horizons now, and CelesTrak does not return TESS; they appear by themselves if either service
  lists them later. All four are known notes in `dev/data_jobs.json` (Chang'e 7 since Nov 15, 2026), so the health
  check leaves them out.
- [ ] **Spacecraft map:** more past missions as they end or as Horizons adds routes (for example Swift and other
  Earth-orbit craft have no route in Horizons; Chandrayaan-1's route there begins only in 2016).
- [ ] **Asteroid Tracker:** When the `data-health` issue reports the "risk-lists" source failing (ESA calls its automated access
  experimental, so a change of format stops the step and the previous files are kept), fix `fetch_risk.py`.
- [ ] **Asteroid Tracker:** Hera: once ESA confirms the arrival at Didymos, update its line in `MISSIONS` (`asteroid-tracker/reach.js`).
- [ ] **Mars Data:** Mars Express MaRS profiles (ESA): waiting for ESA's archive (down for maintenance since at least Nov 12, 2026; no
  return date published as of Nov 15); then run `run_mex.py`. NASA's PDS Geosciences Node holds a copy (checked Nov
  15, 2026, not used; see DATA-SOURCES.md).
- [ ] **Exoplanets:** ESA Gaia Data Release 4 (due Dec 2, 2026): check its exoplanet candidate catalogue (address, format, terms), add
  the candidates apart from the confirmed planets, credited "ESA/Gaia/DPAC", and send the Data updates chat a
  hand-off.
- [ ] **Exoplanets:** ESA PLATO (launch planned January 2027): its card's note to be updated once it flies.
- [ ] **Planetary Maps:** a layout shift of 0.128 on phones (375 px): the stats grow and a panel shrinks as the data
  arrives (found by the page check on Dec 11, 2026; `dev/known_issues.json`; handoff of Dec 11, 2026).
- [ ] **Planetary Maps:** Artemis landing regions on the South view, once NASA publishes a current list (DATA-SOURCES.md, Planetary Maps).
  A scheduled task checks NASA's position on the 1st of each month (from Dec 1, 2026) and reports; it changes nothing.
- [ ] Parker Solar Probe on the solar system map: NASA/JPL Horizons gives 0, 0, 0 km for it from Nov 22, 2026 to about
  Apr 5, 2027 (seen Dec 9, 2026); the map leaves it out meanwhile and shows it again by itself once Horizons has its
  positions. If the gap is still there in January 2027, the question goes to JPL's Horizons team (General).

## 7. NEDAP Ground Station (NGS) (decided Dec 4, 2026)

The NEDAP Ground Station (NGS) is a receiver built by the developer, so the site can show data received first-hand next
to the agencies' data; it adds to the current sources and replaces none. Owned by the NGS chats, in their own Claude
Project since Dec 7, 2026 (`ground-station/`, the data repository `NEDAP-NGS-Data`; handoffs both ways,
`docs/handoffs/README.md`); the plan is in the handoff of Dec 4, 2026
(`docs/handoffs/2026-12-04 - portfolio - NGS - the ground station.md`). The station's location is never published,
and only signals broadcast for the public are published. Nothing is built before an approved mock-up; the developer
places and pays for every order.

- [ ] NGS: the sky check confirmed at aiming (the developer's review of the site photos on Dec 6, 2026 found at least
  one GOES satellite in view; the site details are not published), and the cable route measured on installation day.
- [ ] NGS: the order (the developer orders and pays), from `ground-station/BUDGET.md` (priced Dec 4, 2026; about
  CA$3,630–3,710 with the mini PC, the furnace-room shelf, the USB cables and the larger conduit of Dec 7, 2026, and the
  prices of Dec 11, 2026, or about CA$3,340–3,420 with savings option A; the shelf is bought locally; the mini PC's price is confirmed on the day of ordering): replace each estimate with a confirmed price;
  the reply of Uputronics (which preamp, stock,
  shipping), asked Dec 4, 2026 (Nooelec answered on the SAWbird temperature on Dec 7, Halibut Electronics on the EggNOGS
  on Dec 11: USD, ships to Canada); order the dish once the
  L-band feed is back in stock (expected Dec 11, 2026); the coax from Amazon.ca if about CA$330 or less delivered,
  otherwise from trueCABLE and collected in the US, and the ISS amplifier as the RTL-SDR Blog Wideband LNA V2 behind a
  GPIO Labs 144–148 MHz filter (both decided Dec 11, 2026; the SAWbird+ 2m is no longer sold).
- [ ] NGS: the station software in `NEDAP-NGS-Data/station/`, from its research and design (`station/DESIGN.md`,
  Dec 6, 2026): the receiving set-up of the four chains (the upload was written and tested on Dec 7, 2026,
  `station/upload/`); then the Data Updates handoff for an "NGS" entry in `dev/data_jobs.json`.
- [ ] NGS: the project's own decoders (decided Dec 7, 2026), one chain at a time, each run beside the proven decoder
  until their outputs match, then taking its place: ADS-B, then ISS packet radio (APRS), ISS SSTV, pass prediction
  and scheduling, Meteor LRPT and, last, GOES HRIT; the radio driver and the SatNOGS client are kept. All of the
  station's own programs are written and tested in software (Dec 8, 2026; `NEDAP-NGS-Data`, latest commit df9259e):
  the GOES HRIT decoder (eight published products, false colour included), Meteor, SSTV, APRS, ADS-B, and the pass
  scheduler with its runner. What remains needs the bench build: the side-by-side runs beside the proven decoders
  before each program takes its place.
- [ ] NGS: the bench build (on the mini PC, decided Dec 7, 2026), following `NEDAP-NGS-Data/docs/build/1-bench-build.md`:
  each radio's settings, installing the station's services, and the side-by-side runs of the station's own programs.
- [ ] NGS: the page `ground-station/`, built Dec 11, 2026 and kept off the site (`soon: true`, `noindex`); go live
  once the station has real data: remove `soon` and `noindex`, add the station's sources to `CREDITS.md` and the
  Credits page, the link to the station's SatNOGS page once its position there is checked as rounded (decided Dec 7,
  2026), a line in What's new; before that, General adds raw.githubusercontent.com (the station's data) to the Privacy
  page; then the note to General for the top-menu item "Station" (handoff of Dec 4, 2026), then the Image Explorer,
  Orbit Watch and Learn handoffs. When the sections
  for the additions are planned: whether and how sky brightness from the sky-quality sensor is shown (for example
  tonight's darkest reading beside the latest sky frame), from a mock-up the developer approves, labelled as an
  estimate, with the date and hour only, and readings past the sensor's limit (about 20 mag/arcsec², to confirm on
  the station) written "darker than 20" (decided Dec 11, 2026; NEDAP-NGS-Data `docs/PRIVACY.md` and `docs/SOURCES.md`).
  The same mock-up covers the sky camera (latest frame, tonight's timelapse, keograms, star trails) and the meteor
  radar, whose files the upload writes since Dec 12, 2026 (`sky` and `radar` in `index.json`, `null` where a file is
  missing; until then the page leaves them out, checked with those keys present).
- [ ] NGS, General: when the NGS chat's note says the page is live, "Station" after Map in the top menu of every page,
  the NEDAP Ground Station in `SECTIONS` and `PAGES`, the menu in `CLAUDE.md` and `docs/DESIGN.md`, then the page check
  at every width (the top bar looked at by eye from 901 to 1040 px) and `dev/compare_pages.py --all` (handoff of
  Dec 4, 2026, "Station in the top menu").
- [ ] NGS: the MS3D handoff for the few printed parts specific to NGS (mounting plates in the station box and the LNA
  boxes, adapters; for the additions of Dec 7, 2026, the sky-camera housing with its dome seat, heater mount and cable
  gland, the meteor-radar Yagi frame and the 1090 MHz antenna mount, in ASA or PETG), once the bought parts are in
  hand; everything else is bought (decided Dec 4, 2026).
- [ ] NGS additions (handoff of Dec 7, 2026; decisions in `ground-station/README.md`): the separate budget in
  `ground-station/BUDGET.md` ("Additions", estimates of Dec 7, 2026) confirmed part by part, then its own approval
  request, after the first order.
- [ ] NGS: the ADS-B legal check: ISED's answer to the question of Dec 7, 2026 (no ADS-B-specific guidance found),
  recorded with its date in `NEDAP-NGS-Data/docs/SOURCES.md` (the question was sent on Dec 7, 2026); nothing from ADS-B is published before it. Sharing with a public
  network (FlightAware or others) is decided after it, with what each network shows of the station checked first.
- [ ] NGS: the meteor radar: a clear FM channel with a strong station 300–1,500 km away, found by listening at night
  (the choice kept in the private repository only); the echo logger in `NEDAP-NGS-Data/station/`; first showers after
  the spring installation (decided Dec 7, 2026: not the Quadrantids).
  - Done Dec 11, 2026: the echo logger (`station/radar/`), tested on made-up signals; radio 6 at 250,000 samples a
    second. Its thresholds are set from the first nights' echoes; its published format waits for Data & Publishing.
- [ ] NGS: the sky camera and its program (decided Dec 7, 2026: written for NGS), with a sky-quality sensor (an Adafruit
  TSL2591 under the dome, read by the camera's Pi; decided Dec 11, 2026, the readings turned into sky brightness by the
  project's own software, as an estimate): capture with day and night exposure,
  the 20° horizon mask, no location overlay or metadata, the latest frame and tonight's timelapse, then keograms and
  star trails, then meteor detection; the push to the `data` branch every 10–15 minutes with the history squashed once
  a night, and the page reading the files from the data repository, so the site is never rebuilt for it (GitHub Pages
  has a soft limit of 10 builds an hour); then the Data Updates handoff for the sky feed, the radar and ADS-B in
  `dev/data_jobs.json`.
  - Done Dec 11, 2026: the camera's program (`station/skycam/`) and the sky-brightness reader (`station/skyq/`),
    tested on made-up data. Decided Dec 11, 2026 by the developer: the pictures are published, although a starry
    all-sky picture shows the station's latitude. Done Dec 11–12, 2026: the formats and checks (Data & Publishing)
    and the upload publishing the camera's, the brightness's and the radar's files (Station Software). Open: the
    lens measured and the services installed at the bench (Build & Install), and the page sections.
- [ ] NGS: the page sections for the additions (Live sky, meteors per hour, aircraft statistics), each from a mock-up
  the developer approves; Space Weather (aurora nights) and Learn (how radio hears meteors) by handoff.
- [ ] NGS later: the hydrogen-line feed (radio astronomy, 1420 MHz; not in the first budget).
