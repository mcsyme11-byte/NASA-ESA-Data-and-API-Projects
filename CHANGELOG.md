<p align="center"><img src="brand/patch/nedap-patch.svg" width="72" alt="The NEDAP mission patch"><br><sub>NASA and ESA Data Projects · © 2026 Malcolm Syme · <a href="mailto:mcsyme11@gmail.com">mcsyme11@gmail.com</a></sub></p>

# Change log

## December 27, 2026 — NGS: Halibut's student discount

- `ground-station/BUDGET.md` and `docs/ROADMAP.md` (section 7): the two EggNOGS kits 10% off (Halibut Electronics,
  Dec 27, 2026), CA$114.06 each; first order about CA$3,600–3,680 (about CA$3,320–3,400 with option A).

## December 21, 2026 — Suomi NPP among the past missions

- Suomi NPP moved from the live spacecraft (`spacecraft/catalogue.json`) to the past missions (`spacecraft/past.json`):
  NOAA lowered it from Dec 1 and it reentered over the South Pacific on Dec 12, 2026 (NOAA NESDIS).
- `spacecraft/fetch_spacecraft.py`: an HTTP 404 for one craft's CelesTrak lookup is logged by name as "no longer
  carried" and the next craft is asked for; a 403, a timeout, another error or a 404 for four craft in one run still
  stops the run's CelesTrak requests (hand-off from the Data updates chat, Dec 21, 2026).

## December 21, 2026 — Suomi NPP handed to General

- The Data health check of Dec 21, 2026 listed a CelesTrak 404 in the Spacecraft data log. It is Suomi NPP, which
  NOAA brought down for reentry in December 2026; the 404 also ended the run's later CelesTrak lookups. Handed to
  General (`docs/handoffs/2026-12-21 - Data updates - General - Suomi NPP reentered.md`) and listed in
  `docs/ROADMAP.md`, section 4.

## December 20, 2026 — Close calls leaves out docked spacecraft

- `orbit-watch/fetch_orbits.py` leaves out the pairs SOCRATES Plus lists that move together, less than 10 m/s apart:
  spacecraft docked to each other (Soyuz, Progress and Crew Dragon at the ISS) or flying in formation. SOCRATES gives
  them a miss of 0 m and a chance of 1 in 1, and on Dec 20, 2026 they filled every row of both lists on Close calls.
  They are counted in `close.json` as `together`. The page's "How to read this" says so, and `docs/DATA-SOURCES.md`
  records it.

## December 20, 2026 — Close calls no longer jumps at 600 px

- Close calls and collisions (`orbit-watch/collisions.html`): the order buttons ("Closest", "Most likely to hit") sit
  in a row of their own (`.toolbar`) under the heading, and the panel's reload button is written in the form
  `shared/reload.js` gives it. At 600 px the shared scripts used to push the order buttons to a second line and
  shorten the panel head as the page started (a layout shift of 0.151). The page is now laid out the same with and
  without its scripts, and passes the page check at every width. The entry is removed from `dev/known_issues.json`.

## December 20, 2026 — CMGitR baseline adopted

- `CLAUDE.md` and `docs/CLAUDE-PROJECT-SETUP.md` point every new chat to the CMGitR baseline (`mcsyme11-byte/CMGitR`);
  its safety, privacy, confidentiality and accuracy rules are the minimum, and this repository's own rules win on
  everything else.
- The Project Record's cover band is Deep indigo (`1E1B45`), the project's colour in CMGitR; the rest of the record
  is unchanged.
- The page check (`dev/check_pages.py`) also opens every page at 600 and 820 px, the widths in CMGitR's format checks;
  the first run found one layout shift, on Orbit Watch's Close calls and collisions page at 600 px, handed to that
  chat and listed in `dev/known_issues.json`.
- The wording check (`dev/check_wording.py`) refuses the AI-slop patterns of CMGitR's `NO-AI-SLOP.md` in pages and
  documents (inflated or advert words, filler transitions, vague sources); none were found.
- The Claude project is named "NEDAP" in `docs/CLAUDE-PROJECT-SETUP.md`, as it is in Claude.

## December 19, 2026 — Space events: the formatting check

- The calendar (`events/`) shows the days already gone in the month, dimmed (the list keeps "Past 30 days"); a day
  shows each launch's mission, not its rocket, and each close pass's asteroid; the events whose day is not set sit
  under the grid, so nothing moves as the page loads.
- On phones the month's events from today on are listed under the calendar, in a scrolling box; the List view scrolls
  in a framed box with the month headings kept in view.
- The place card (shared with "Visible from here"): on phones the "Use my location" button and the town search fill
  the card; the button keeps its width while it searches.
- The search box is wider with a short placeholder; the updated time reads "7:41 pm" like every other time;
  Launch Library's "Unknown Pad, " is left out of pad names; "the space station passes over your location".
- The home page's launch facts take one column under 420 px. Version tag 2026121901.

## December 18, 2026 — Data updates: the outside clock for Space events, and Mars data weekly there too

- **cron-job.org:** a timer for `space-events-data.yml` ("NEDAP Space events every 3 h from 01:41 UTC"; 01:41, 04:41,
  … 22:41 UTC, every day), made as a copy of an existing timer so that the token carries over; 18 timers in all
  (`dev/data_jobs.json`, clock). The Mars data timer starts the job on Mondays only (renamed "NEDAP Mars data 09:23 UTC
  Mon"), matching the weekly schedule of Dec 10, 2026; the Thursday starts have ended. Roadmap item closed.
- **Confirmed:** the new timer started `space-events-data.yml` at 19:41:13 UTC on Dec 18, 2026, on time, and the run
  succeeded (GitHub's own schedule had started the 16:41 slot at 18:22). Roadmap item closed.

## December 17, 2026 — Space events: the data job is live

- **`space-events-data.yml`** (Data updates) writes `events/data/events.json` every three hours with
  `events/fetch_events.py`, one step per source: launches and spacewalks, dockings and landings from The Space Devs'
  Launch Library 2 (the backup, as NASA, ESA and SpaceX publish no launch feed), passes within one lunar distance from
  NASA/JPL's Close-Approach Data, and eclipses and meteor-shower peaks from NASA, checked by hand into
  `events/reference.json`. A failed source keeps its last copy (`events/data/parts/`); a final step checks every event
  against the format agreed with General before the file is saved. The first real data went live at 23:08 UTC, and the
  sample is gone. Added to `dev/data_jobs.json` (and so the control room, the data collection page and the health
  check), `docs/DATA-UPDATES.md`, `docs/DATA-SOURCES.md`, `CREDITS.md` and the Credits page (NASA GSFC eclipse
  predictions and the meteor-shower page), with a yearly review of the reference file.

## December 17, 2026 — Space events

- **Space events** (`events/`): a calendar of launches (SpaceX, NASA, ESA and others), close asteroid passes, eclipses,
  meteor showers, spacewalks, dockings and landings in the visitor's own time (UTC on request): a month calendar
  showing each event's time and operator, a tapped event or day opening under its week, a list by month, filters kept
  in the address, a search, the past 30 days, "Add to calendar" for one event or the filtered list, and ISS flyovers
  over the visitor's place worked out in the browser. Mock-up approved Dec 17, 2026 with two changes.
- The home page's **"Next launch"**: a T-minus countdown to the next launch with its status, rocket, pad and operator,
  and the next five events; until the Data updates job replaces the sample file it shows what the calendar holds ("Countdown soon").
- New shared components: the countdown (`.tminus`), the launch board (`.launchboard`), the event list (`.evlist`) and
  the calendar (`.calgrid`, `.calnav`, `.calmore`, `.caldetail`); the place card moved to the theme. `shared/ics.js`
  makes all-day entries. Version tag 2026121701.
- The Space Devs (Launch Library 2) on the Credits page and in `CREDITS.md`; the Privacy page names Space events.
  Return handoff to Data updates: `docs/handoffs/2026-12-17 - General - Data updates - space events ready.md`.

## December 17, 2026 — Space events calendar planned

- Decided Dec 17, 2026: a space events calendar (launches of SpaceX, NASA, ESA and others, close asteroid passes,
  eclipses, meteor showers, ISS flyovers, spacewalks and dockings) with a T-minus countdown on the home page and a
  full calendar page; official sources first, The Space Devs' Launch Library 2 as the backup. Handoff to General
  (the pages), with the data file's format; Data updates builds the job after the return handoff.

## December 16, 2026 — Data updates: the first monthly "Within reach" run

- **Within reach:** the first scheduled monthly run (the Asteroid data job `reach`, 28 days after Nov 18, 2026) ran
  on Dec 16, 2026 at 06:58 UTC: the launch windows (`reach`) and physical data (`phys`) are ok with `last_ok` that
  day, and `asteroid-tracker/data/reach.json` and `phys.json` were updated in commit `183c0e1`. Roadmap item closed.

## December 12, 2026 — NGS: the sky camera, sky brightness and meteor radar sections

- `ground-station/`: the three sections of the approved mock-up built into the page (still kept off the site): the
  night sky (latest frame, the night as a film, keogram and star trails with a choice of night, meteors seen each hour
  beside the radar's count), how dark the sky is (hourly readings, marked as an estimate, past the sensor's limit
  "darker than 20", Moon-up hours shaded) and meteors heard by radar (each hour, the strongest echoes with their
  picture, axes and colour scale). New `sky.js` (settings in one place at the top, for changes once real data arrives)
  and `lib.js` (helpers shared with `station.js`); `station.css` gained the frame of the sky pictures and films and the
  chart marks. Charts follow the panel's width, so their text stays readable on phones; a sky or radar file that cannot be used leaves the rest of the page as it is. Tested with made-up data,
  empty data and unreadable files at 375 and 1280 px, dark and light.
- Version tag raised to `2026121201` on every page and script, with both `VERSION`s, for the changed `station.css`.

## December 12, 2026 — NGS: the sky and radar mock-up approved

- `docs/documents/README.md`, `docs/ROADMAP.md` (section 7), `ground-station/README.md`: the mock-up of the sky camera,
  sky brightness and meteor radar sections approved by the developer on Dec 12, 2026.

## December 12, 2026 — NGS: the mock-up of the sky camera, sky brightness and meteor radar sections

- `docs/documents/`: the mock-up for the developer's approval of the three sections to be added to the NGS page (the
  night sky, how dark the sky is, meteors heard by radar), drawn with the real stars of the Yale Bright Star Catalogue
  for the night of the Geminids from a made-up place, not the station; with the scripts that make it. Listed in
  `docs/documents/README.md` and section 7 of `docs/ROADMAP.md`.

## December 12, 2026 — Data updates: CelesTrak out of reach, and the late-run retry confirmed

- **Orbit data:** every CelesTrak request of the 11:13 UTC run timed out. GitHub's late start at 12:17 UTC went ahead
  as the retry ("goes ahead as the retry", `failed_sources`), and CelesTrak's two-hour guard held it back, as
  designed; a run by hand at 16:16 UTC read every source (71,648 catalogue objects). The roadmap item confirming the
  retry was closed.

## December 12, 2026 — NGS: the station page checked with the sky and radar keys

- `docs/ROADMAP.md`, section 7: the station page reads `index.json` with the new `sky` and `radar` keys (their `null`
  cases included) without error; their sections wait for the approved mock-up.

## December 11, 2026 — NGS: the station page realistic and official in look

- `ground-station/README.md`: decided by the developer: the page and every map, chart and picture on it are as
  realistic and official-looking as possible (real data and pictures, true scales and colours, exact units and
  credits), with nothing that places the station.

## December 11, 2026 — NGS: the station page's pass list tidied

- `ground-station/`: the week's Meteor passes scroll in their own box only when there are more than 15 (a short list
  stays a plain table, without the box's darker band); an empty week shows the panel's empty message instead of a
  table of headings; the download buttons and "newest first" show only when there is data.

## December 11, 2026 — NGS: the station page built, kept off the site

- `ground-station/`: the NEDAP Ground Station (NGS) page (`index.html`, `station.js`, `station.css`, a copy of the NGS
  patch), from the mock-up approved Dec 4, 2026; it reads the station's `index.json` on NEDAP-NGS-Data's `data` branch
  and shows an empty state in every part until the station uploads. Kept off the site until there is real data:
  `soon: true` in `SECTIONS` (under More), `noindex`, left out of the site search.
- `shared/footer.js`: the page's line in `SECTIONS` (`soon`) and its name in the page trail.
- `dev/build_search.py`: pages marked `soon` are left out of the search. `dev/check_docs.py`: the folder of a `soon` page
  is accepted. `dev/check_styles.py`: `ground-station/station.css` added to the project style sheets.
- The version tag raised to 2026121101 everywhere (a shared file changed).
- `dev/known_issues.json`, `docs/ROADMAP.md`: Planetary Maps' layout shift on phones (0.128, already on main), found
  by the page check before this push and handed to the Planetary Maps chat.

## December 11, 2026 — NGS: Halibut Electronics answered

- `ground-station/BUDGET.md` and `docs/ROADMAP.md` (section 7): the EggNOGS kits are priced in US dollars and ship to
  Canada (Halibut Electronics, Dec 11, 2026); the open question is settled.

## December 11, 2026 — NGS: the sky-quality sensor's limit

- `docs/ROADMAP.md`, section 7: sky brightness past the sensor's limit is written "darker than 20" (limit to confirm
  on the station).

## December 11, 2026 — NGS: sky brightness on the station page planned

- `docs/ROADMAP.md`, section 7: the NGS page item gains the sky-quality sensor's sky brightness, shown from an
  approved mock-up and labelled as an estimate, when the sections for the additions are planned.

## December 11, 2026 — NGS: prices, the ISS amplifier, the coax source and the sky-quality sensor

- `ground-station/BUDGET.md`: the SAWbird NOAA at US$49.95 (was US$39.95); the Nooelec SAWbird+ 2m, no longer sold,
  replaced by the RTL-SDR Blog Wideband LNA V2 behind a GPIO Labs 144–148 MHz bandpass filter, still powered by an
  external bias tee; the coax from Amazon.ca if about CA$330 or less delivered, otherwise from trueCABLE and collected
  in the US; the Uputronics estimate at CA$126 (£67 with UK VAT). First order about CA$3,630–3,710 (about
  CA$3,340–3,420 with option A).
- Additions: a sky-quality sensor (Adafruit TSL2591, read by the sky camera's Pi with the project's own software),
  about CA$20; additions about CA$1,260–1,310. `ground-station/README.md` and `docs/ROADMAP.md` (section 7) updated.

## December 10, 2026 — NGS: the Finance chat

- The NGS project's sixth chat, Finance (funding and grants for the station), added to the chat lists in `CLAUDE.md`,
  `docs/handoffs/README.md`, `docs/CLAUDE-PROJECT-SETUP.md` and `ground-station/README.md`.

## December 10, 2026 — Handoff: ESA NEOCC's answer

- `docs/handoffs/`: ESA NEOCC's answer of Dec 10, 2026 on the credit line and the automated download, handed to
  Asteroid Tracker.

## December 10, 2026 — Parker Solar Probe no longer drawn at the Sun

- Since Dec 9, 2026 NASA/JPL Horizons gives 0, 0, 0 km for Parker Solar Probe (-96) from Nov 22, 2026 to about
  Apr 5, 2027, and the map drew it at the Sun. `spacecraft/fetch_spacecraft.py` now treats a position of exactly
  0, 0, 0 as no position; Parker's data ends on Nov 22, 2026, the map leaves it out and says so under "How to read
  this" until Horizons has its positions again, and the accuracy check passes without the two known issues.

## December 10, 2026 — ESA NEOCC's answer recorded

- ESA's NEO Coordination Centre answered on Dec 10, 2026: the credit line "ESA NEO Coordination Centre (©ESA)" with
  the list's date is appropriate, downloading the lists twice a day is acceptable, and an original NEOCC graphic keeps
  its NEOCC attribution; a new, stable NEOCC API is planned, to run beside the present addresses for a while. Recorded
  in `docs/DATA-SOURCES.md` (NEOCC section) and `docs/PROJECT-NOTES.md` (the Nov 9 decision, confirmed). No page shows
  an NEOCC graphic. The roadmap item now watches for the new API.

## December 10, 2026 — Data updates: Mars data weekly

- **Mars data** runs on Mondays at 09:23 UTC instead of Mondays and Thursdays: every run since Nov 16, 2026 (14 of
  14) succeeded with no data-health or alert issue. `mars-data.yml`, `dev/data_jobs.json` (`runs`, `cron`,
  `max_age_hours` 108 → 192), `docs/DATA-UPDATES.md` and the data collection page changed together; the outside
  clock's Mars timer is left to change at cron-job.org (`docs/ROADMAP.md`, section 4).
- **Parker Solar Probe at the Sun:** the accuracy check found 534 zero positions for Parker in
  `spacecraft/data/positions.json` since the Spacecraft data run of Dec 9, 2026 05:25 UTC; recorded in
  `dev/known_issues.json` and handed to the General chat (handoff of Dec 10, 2026).
- **The famous passes refreshed:** the Asteroid data run of Dec 10, 2026 at 06:17 UTC wrote
  `asteroid-tracker/data/famous.json` (8 passes, `updated` moved to Dec 10), 30 days after Nov 9; the next run did
  not ask Horizons again, so no handoff to the Asteroid Tracker chat was needed. Roadmap item closed.

## December 8, 2026 — NGS: GOES handoff marked done

- `docs/handoffs/`: the Data & Publishing handoff to Station Software on the GOES products marked Received and Done
  (items 1 and 2; the size report waits for the first week of uploads).

## December 9, 2026 — NGS: the station's own programs written and tested

- Roadmap section 7: all of the station's own programs are written and tested in software (`NEDAP-NGS-Data`, latest
  commit df9259e): the GOES HRIT decoder (eight products, false colour included), Meteor, SSTV, APRS, ADS-B and the
  pass scheduler with its runner; the radios' settings, the services and the side-by-side runs wait for the bench
  build (NGS Station Software handoff of Dec 8, 2026).

## December 8, 2026 — NGS: the GOES products published

- `docs/handoffs/`: Data & Publishing to Station Software, the GOES products published (the seven full-disk bands
  and the false-colour picture once made; no mesoscale) and the upload's window to be kept per product.

## December 8, 2026 (evening) — NGS: the GOES HRIT decoder

- Roadmap section 7: the station's GOES HRIT decoder is finished in software and tested (`NEDAP-NGS-Data`, commit
  1255bb0); its check on the real station is part of the bench build (NGS Station Software handoff of Dec 8, 2026).

## December 8, 2026 — Credit wording

- README, the About page and the Project Record credit the developer with the design, direction and testing, and state
  the AI assistance once: the code is written with Claude, an AI coding assistant. The record's cover reads "Compiled
  automatically, from the project repository". The rule is in `CLAUDE.md` ("Credit wording").

## December 8, 2026 — Roman's first images

- Roman's card on the solar system map links to NASA's page of Roman's first images (released Dec 7, 2026), and its
  timeline lists the launch and the release, which also shows in the map page's "Spacecraft news". NASA's Image and
  Video Library does not yet hold the images; a handoff to Image Explorer shows them in the picture library meanwhile.

## December 8, 2026 — NGS: Meteor credit and SatNOGS link decided

- `docs/ROADMAP.md`, section 7: the item on the SatNOGS link and the Meteor credit removed, both decided on Dec 7,
  2026 (`NEDAP-NGS-Data/docs/SOURCES.md` and `docs/PRIVACY.md`); the page item now carries both.

## December 8, 2026 — NGS: Meteor terms researched

- `docs/ROADMAP.md`, section 7: the Roshydromet/Roscosmos credit terms for Meteor pictures were researched on Dec 7,
  2026 and recorded in `NEDAP-NGS-Data/docs/SOURCES.md`; the credit line stays "to confirm" and what confirms it is
  listed. Roshydromet's and SRC Planeta's own sites, read the same day, state no terms for LRPT pictures.

## December 8, 2026 — The NEDAP Ground Station's own Claude Project

- The NGS handoff of Dec 7, 2026 received and done: the roadmap's item on the Claude project's instructions and the
  Project Record's front page and NGS Part now say the station has its own Claude Project, "NEDAP Ground Station
  (NGS)", and that its station computer is a mini PC.

## December 7, 2026 — NGS: the announcement to General

- The handoff to General announcing the NGS project rewritten with its five chats and what each owns; Repo/Files
  Maintenance added to the NGS chats in `CLAUDE.md`, `docs/handoffs/README.md`, `docs/CLAUDE-PROJECT-SETUP.md` and
  `ground-station/README.md`.

## December 7, 2026 — NGS: its own Claude Project

- The NEDAP Ground Station moved to its own Claude Project (NGS General, Build & Install, Station Software, Data &
  Publishing). `CLAUDE.md`, `docs/CLAUDE-PROJECT-SETUP.md`, `ground-station/README.md` and `docs/ROADMAP.md` updated;
  `docs/handoffs/README.md` gains "Keeping NEDAP and NGS in step"; a handoff tells General.

## December 7, 2026 — Picture library order; dropdowns in the look

- The picture library's filters gain Order: Best match, Newest and Oldest. NASA's library cannot sort by date, so
  Newest asks it for the last two years first (every year when that finds nothing in NASA's library; ESA's pictures
  keep the years chosen only); the pictures read, with those added by Show more, are sorted together by date, those
  without a date last, and the count line says "newest of the last two years" or "sorted by date".
- Dropdowns across the site: where the browser allows it (Chrome and Edge 135 and later), the open list is drawn in
  the look instead of the browser's own (a card, brass highlight, group titles in small capitals, the arrow turning as
  it opens); `shared/footer.js` keeps each dropdown as wide as its longest choice, as before, and long choices stay
  on one line. Other browsers keep their own list. Style version tag raised to 2026120701.

## December 7, 2026 — NGS: the budget after the detail drawings

- `ground-station/BUDGET.md`: four short USB extension cables and a USB-C adapter for the radios; the conduit is
  1-1/2 in. from the start (moved from the additions); the wall-entry materials listed. First order about
  CA$3,560–3,640; additions about CA$1,240–1,290. README decision and roadmap updated.

## December 7, 2026 — NGS: a mini PC as the station computer

- `ground-station/BUDGET.md` and `README.md`: the station computer is a mini PC (Intel N150, 16 GB, 500 GB SSD, about
  CA$420, the cheapest suitable model bought) in place of the Raspberry Pi 5 kit and its SSD kit; savings option B
  withdrawn; the first order now about CA$3,500–3,580. The station's software is written for the project as far as
  possible, starting on proven decoders; `docs/ROADMAP.md` gains the own-decoders item.

## December 7, 2026 — NGS: the furnace-room shelf

- `ground-station/BUDGET.md`: a wall shelf for the station's equipment (about CA$50, bought locally); the first order
  now about CA$3,455–3,535.

## December 7, 2026 — NGS: the SSD in the first order

- `ground-station/BUDGET.md`: the Raspberry Pi SSD Kit (CA$63.56) moved into the confirmed prices (decided Dec 7,
  2026); the first order now about CA$3,405–3,485. README decision and roadmap updated; the ISED question noted as
  sent.

## December 7, 2026 — NGS: roadmap after the upload and build guide 1

- `docs/ROADMAP.md`: the upload written and tested (in NEDAP-NGS-Data); the SSD decision and the bench build added.

## December 7, 2026 — NGS: SSD recommended

- `ground-station/BUDGET.md`: the Raspberry Pi SSD Kit (256 GB, CA$63.56) recommended as an addition to the first
  order, for the developer to decide; not in the totals.

## December 7, 2026 — NGS: ADS-B question to ISED

- `ground-station/README.md` and `docs/ROADMAP.md`: no ISED guidance specific to aircraft data found; the question
  put to ISED; nothing from ADS-B is published before its answer.

## December 7, 2026 — NGS: three additions planned

- Handoff of Dec 7, 2026 saved (`docs/handoffs/`): an ADS-B receiver, a meteor radar and an all-sky camera with a
  live feed, planned after the first stages.
- `ground-station/README.md`: the gable-wall mast, the cable route, the new wall entry, the powerline link and the
  safety rules brought up to the decisions of Dec 6 and 7; the additions and their privacy and legal rules added.
- `ground-station/BUDGET.md`: the additions priced as a separate budget (about CA$1,265–1,315, with a small network
  switch for the camera found while drawing the cable diagram).
- `docs/ROADMAP.md`: the additions' items (legal check, radar, sky camera and its program, page sections, MS3D parts).

## December 7, 2026 — NGS: parts list trimmed

- `ground-station/BUDGET.md`: ladders, scaffolding, safety gear, general tools and the electrician's visit removed
  (already on hand); total about CA$3,340–3,420, or CA$2,900–2,980 with options A and B.

## December 7, 2026 — NGS: the full parts list

- `ground-station/BUDGET.md`: the mounting, cable run, grounding and electrical, network, safety and tool items
  added (estimates subtotal CA$1,870; total about CA$4,035–4,115, or CA$3,595–3,675 with options A and B).

## December 7, 2026 — NGS: SAWbird temperature range confirmed

- `ground-station/BUDGET.md`: Nooelec's answer recorded (rated 0 to 70 °C; expected to work from −40 to 85 °C,
  without warranty outside the rated range); the plan stands.

## December 6, 2026 — NGS: station software researched

- The NEDAP Ground Station's software was researched and designed (NEDAP-NGS-Data, `station/DESIGN.md`); the NGS
  items in `docs/ROADMAP.md` were brought up to date (sky check reviewed, the sellers asked, the software designed).

## December 6, 2026 — NGS photo list

- The printable list of the photos taken for the NEDAP Ground Station's installation plan was added to
  `docs/documents/` (PDF and HTML source). The photos are not kept in the repository, since they show where the
  station is; the directions of the two GOES satellites appear only as "sky-check direction".

## December 5, 2026 (morning) — The map page filled in

Decided by the developer the same day (the mock-up `docs/documents/source/2026-12-05 - Map page layout mock-up.html`,
approved).

- **Right now** in the solar system map's page head: the asteroids and comets, the spacecraft and where they are, the
  asteroids passing within 10 Moon distances in 30 days and the closest of those passes, each a link to that view of
  the map (`.pagehead.withstats`, a new form of the shared page head; below the head up to 1000 px).
- **A taller map, level with the side column** (`.mapcard.tall`, `.maplayout.level`): the side column ends with the
  map's column and scrolls inside when a picked card makes it longer, so no empty space opens under either.
- **Three panels under the map** (`.panels.three`): the next close passes, the spacecraft's news from last month to
  next (their timelines in `spacecraft/catalogue.json`) and how many spacecraft are where; every name and place opens
  it on the map.
- The component page shows the page head with figures; `docs/DESIGN.md` lists the three new forms. Version tag
  2026120503.

## December 5, 2026 (night) — The map's open accuracy items, and the card over the map

- **The planets and the Earth from NASA/JPL Horizons** around today (daily, 60 days back and a year ahead,
  `positions.json` "planets"; `usePlanetSamples` in `asteroid-tracker/orbit.js`), in place of JPL's approximate
  elements, which were 479,000 km off for Jupiter and 1.8 million km for Saturn. The map's Earth is the Earth's centre.
- **Juno** from Horizons relative to Jupiter every 30 minutes, drawn around Jupiter with its height above the cloud
  tops; it stays among the working spacecraft (NASA lists it as active, in its second extended mission).
- **TESS** from Horizons (−95) every hour; **Tianwen-1, Tianwen-2 and Chang'e-7** are not in Horizons, which the map's
  "How to read this" now says, with how accurate each kind of position is.
- **A check position for every craft** from Horizons, half-way between two samples, compared with the map by
  `dev/check_accuracy.mjs`; the check also compares the planets from Horizons.
- **Lunar and Mars orbiters on other dates:** their card says their position is known only around today.
- **The card over the map:** in full screen, and up to 1100 px where the side column drops below the map, the card of
  what was picked opens over the map, and the hover preview shows in full screen too (both were outside the full
  screen view before).
- A mock-up for the map page's empty space, for the developer's approval:
  `docs/documents/source/2026-12-05 - Map page layout mock-up.html`.
- Version tag 2026120502.
- The spacecraft job's first run with these changes (Dec 5, 2026, 07:2x UTC) wrote the planets, Juno around Jupiter,
  TESS and a check position for all 41 Horizons craft; the accuracy check passed on it (the largest gap between the
  map and a check position: 472 km, Parker Solar Probe near the Sun; Moon and Mars orbiters within 1.2 km; the
  planets within 1 km of Horizons).

## December 5, 2026 (later) — The accuracy check, and rows that wrap on a computer

- **The accuracy check** (`dev/check_accuracy.mjs`, before every push and on GitHub; `docs/CHECKS.md`, "The accuracy
  check"): the solar system map's craft are built with the map's own code from the data files and checked against
  Horizons' samples, against positions copied from Horizons (`dev/accuracy_reference.json`: the planets, the Moon and
  five spacecraft), against where each kind of craft can be, and every path line against its craft. The audit that
  came with it is `docs/documents/2026-12-05 - Solar system map accuracy audit.md`.
- **The time scale of Horizons' samples:** they are given in TDB, 69.184 s ahead of the map's UTC clock, and are now
  moved to UTC when read (`buildCraft`, moved from `map/app.js` to `spacecraft/spacemap.js`); the Moon's theory is
  given dynamical time. Before, every Horizons craft was shown where it was 69 s earlier (115 km for a lunar orbiter).
- **Lunar and Mars orbiters on dates outside their two days of samples** keep no path line from another day's samples.
- **Rows of choices wrap on a computer** (`shared/theme.css`): wider than a phone, a segmented control that does not
  fit takes another line instead of scrolling sideways with its scroll bar hidden (the map's famous close passes had
  Apophis and 2024 YR4 out of reach of a mouse). The page check's `segcut` now covers every such row from 761 px.
- **Roman** in the picture library's Spacecraft filter, under NASA's keyword "Nancy Grace Roman Space Telescope".
- Version tag 2026120501.

## December 5, 2026 — Paths near L1 and L2, and photos from every spacecraft's card

- **The path of a craft near L1 or L2** (Roman, James Webb, Euclid, Aditya-L1, Carruthers and the others) is drawn
  turning with the Earth–Sun line (`spacecraft/spacemap.js`). Drawn in a fixed frame, its six months of samples swept
  half-way round the Earth with the Sun's direction, a huge arc that was not its path; now the path is its loop around
  the point L1 or L2.
- **"See <name>'s photos"** on every spacecraft's and rover's card on the solar system map, working and past (it
  replaces "See all its pictures"): the spacecraft in `image-explorer/craft-pictures.json` open the picture library
  with the Spacecraft filter set; the rest open a search of the library for the craft's full name (or its acronym,
  such as THEMIS).

## December 4, 2026 — NGS: winter protection and savings

- `ground-station/README.md`, "Winter and weather": how each outdoor part is protected against water, freezing, wind,
  ice and snow, when the antennas are installed (never on a snowy or icy roof), and the check after each winter.
- Power for the amplifiers sized to each: the two small ones run from their radios' bias tees, the dish feed and the
  2 m amplifier from two external bias tees; no USB hub unless the first tests need one.
- `ground-station/BUDGET.md`: winter parts added; savings reviewed (about CA$80 applied, two more options for the
  developer); total about CA$2,580–2,660.

## December 4, 2026 (late) — Where the NGS logo sits

- `docs/DESIGN.md` ("Logo and icons") records the NGS logo's place from the approved NGS page mock-up: beside the page
  title, 96 px, above it at 72 px on phones. The top-menu item "Station" is listed in the roadmap for when the NGS page
  is published.

## December 4, 2026 — The NGS page mock-up approved

- The developer approved the NGS page mock-up, with the NGS patch beside the page title. The page gets its own item
  in the top menu, **Station**, after Map, added when the page goes live; a seventh item was measured at 14 widths
  from 901 to 1920 px ("Station" fits at every width; "Ground Station" makes the page scroll sideways between 901 and
  928 px). Handoff to General of the same day.

## December 4, 2026 — The NEDAP Ground Station (NGS) described and priced

- `ground-station/README.md`: the whole station: what it receives, how a picture reaches the site, the layout on the
  roof and indoors, the four antennas, the cables (four 42 m runs of solid-copper RG6, with their losses) and power
  (external bias tees on a 5 V supply, since the radios' own give at most 180 mA), the computer and software, the data
  path through `NEDAP-NGS-Data`, privacy and the law, safety, the sky check, the page, the patch and every decision.
- `ground-station/BUDGET.md`: every part with retailer, part number, price, currency and date; about CA$2,610–2,690.
- The Project Record has a Part of its own for NGS (`PARTS` in `docs/record/build_record.js`).
- The NGS page mock-up for the developer's review (`docs/documents/source/2026-12-04 - NGS page mock-up.html`), with
  example data.

## December 4, 2026 (night) — The NEDAP Ground Station in the README and the Project Record

- The README lists the NEDAP Ground Station (NGS) as planned, linked to its data repository `NEDAP-NGS-Data`, and
  names `ground-station/` and the companion repository in "How it fits together"; the Project Record's front page
  names it in "Where things stand" and "Next". The NEDAP patch stays the README's logo.

## December 4, 2026 — The NGS patch adopted

- Decided Dec 4, 2026: the NEDAP Ground Station (NGS) has its own patch, made by the portfolio chat and adopted
  unchanged in `NEDAP-NGS-Data` (`brand/`, its master copy), where it heads every document. On this site it appears
  only on the NGS pages, as recorded in `CLAUDE.md` and `docs/DESIGN.md`.

## December 4, 2026 (night) — The NGS logo's one exception

- Decided Dec 4, 2026: the NEDAP Ground Station (NGS) logo appears on the NGS pages (`ground-station/`) and in
  `NEDAP-NGS-Data`; the top bar and footer of those pages, and every other page, keep the NEDAP patch. Recorded in
  the "Logo" rule of `CLAUDE.md` and in `docs/DESIGN.md` ("Logo and icons"); its placement follows the approved NGS
  page mock-up.

## December 4, 2026 (night) — Which chat does what

Decided by the developer the same day.

- **Repo/Files Maintenance has one job:** the checks and upkeep of the repository and its files, on the developer's
  instructions; it takes no handoffs and builds nothing. Everything else of the former General/Files/Repo chat stays
  with the **General** chat, which receives every handoff that belongs to no other chat.
- `docs/handoffs/README.md` says where each kind of handoff goes, and a chat now reads the latest handoff addressed to
  it (`CLAUDE.md`, `docs/CLAUDE-PROJECT-SETUP.md`). The chat lists name General, Repo/Files Maintenance and Ground
  Station (NGS); the NGS chat's request of Dec 4, 2026 was done by the General chat.

## December 4, 2026 — The NEDAP Ground Station (NGS) planned

- Decided Dec 4, 2026: the NEDAP Ground Station (NGS), a receiver built by the developer for weather-satellite
  pictures (GOES HRIT, Meteor LRPT), SatNOGS observations and ISS events, shown next to the agencies' data. The plan
  is in `docs/handoffs/2026-12-04 - portfolio - NGS - the ground station.md`; its to-dos are section 7 of
  `docs/ROADMAP.md`. Nothing is built before an approved mock-up.
- The Ground Station (NGS) chat is requested in the chat lists of `CLAUDE.md` and `docs/CLAUDE-PROJECT-SETUP.md`
  (done the same day by the General chat, which owns the list of chats).

## December 5, 2026 — The footer's tools beside the name again

- A long data-status line in the footer ("Updating asteroid data, spacecraft data and astronaut photos now") pushed
  the search and install buttons onto a line of their own, half-way across the page. On a wide footer the tools now
  stay beside the site's name, at most 440 px wide, with a long status line wrapping beside its dot and
  its short second part kept whole (`shared/theme.css`);
  version tag 2026120406.

## December 5, 2026 — Data updates: every data job starts from the newest main

- **Alerts reach GitHub:** the final step of every data job ("Check, record and commit") now receives
  `GITHUB_TOKEN`; without it the first alert (ESA NEOCC's risk lists, 00:24 and 00:51 UTC on Dec 5, 2026: a timeout,
  then HTTP 404 from ESA's documented download address) was recorded in the status file but not posted. The
  source's count was set back to one failed run so that the next failure posts the alert.
- **The stale-status fix:** the job that fetches in each of the nine data workflows checks out `ref: main` instead of
  the commit the run was started from. On Dec 4, 2026 a queued Astronaut photos run read the photos after the run
  before it had recorded a failure (NASA's photo site out of reach for one run at 19:07 UTC), compared its result
  with the older status and saved nothing, so the control room kept showing the source as failed. Rule 11 of
  `docs/DATA-UPDATES.md`.

## December 4, 2026 (evening) — A spacecraft's pictures

Decided by the developer the same day.

- **"See all its pictures"** on the solar system map's card of a spacecraft (31 spacecraft, working and past) opens
  the Image Explorer's picture library with that spacecraft chosen (`image-explorer/explore.html?craft=<key>#library`).
- **The picture library's Spacecraft filter** shows only the pictures of one spacecraft: NASA's library is asked for
  the keyword it files the spacecraft's pictures under (for example "Mars 2020" for Perseverance and "Mars Science
  Laboratory" for Curiosity, checked against the library on Dec 4, 2026), with ESA's archive as well for Webb and
  Hubble; words typed narrow it further. The list is `image-explorer/craft-pictures.json`; the address keeps the
  spacecraft, so the search can be shared. Launches, testing and events go under "Behind the scenes" as before.

## December 4, 2026 (afternoon) — Questions in the search, the top bar's search field, the NEDAP name, the photographs

Decided by the developer the same day.

- **The search understands questions** (`shared/ask.js`, used by every search box through `shared/finder.js`): typing
  slips are put right ("wjere", "astroid"), the question's own words are set aside ("I want to learn about the sun"
  looks for "sun"), and an "Answer" group comes first, worked out in the browser from the site's own data: where the
  International Space Station or Tiangong is now (its orbit from CelesTrak's elements, over which country or ocean),
  the largest near-Earth asteroid known, the biggest and the closest asteroid passing soon, and the pages about a
  world, the Sun, the Moon, the aurora or space junk. A result needs every word looked for, or, when none has them
  all, most of them; words of three letters or fewer must start a word ("iss" is no longer found in "missions").
- **The top bar's search** is a small icon that opens into a search field in the bar, with the results under it
  (`shared/navfind.js`); `/` and Ctrl+K open it. On phones the search panel opens, as before.
- **The top bar** names the site "NEDAP" beside the mark, at every width (every page, through an HTML parser).
- **The menu's glowing dot** beside parts of the site with new pages was removed, and the date of the last visit it
  kept in the browser is deleted (Privacy page).
- **Compare worlds:** the photographs keep one size on every screen (up to 380 px), with their credit straight under
  them.
## December 4, 2026 — Image Explorer: cataloged astronaut photos of the last three years

- The astronaut photo job looks back three years for NASA's cataloged photos (none cataloged since Nov 19, 2025) and
  keeps cataloged photos for three years, uncataloged ones for one; the globe shows them at their true centre points,
  with the date each was taken on its card (106 of 762 pins on Dec 4, 2026). The Latest ISS Imagery set is still
  added whenever fewer than 60 photos of the last 90 days are cataloged, so the newest photos keep arriving.

## December 4, 2026 — Image Explorer: astronaut-photo catalogue counts

- The astronaut photo job logs NASA's counts on each run: cataloged photos (`frames`) of the last 90 days, year and
  three years with the newest date, and uncataloged photos (`nadir`) of the last week. The first run showed no
  cataloged photo since Nov 19, 2025, so the zero found since Nov 18, 2026 comes from NASA's
  cataloging, not from the job's filters.

## December 4, 2026 — Asteroid Tracker and Sky Finder: add to calendar, tap targets, tidy-up

- **Add to calendar** (`shared/ics.js`; the file is made in the browser and nothing is sent anywhere):
  - the tracker's week: "Add to calendar" beside "Share this week" (every pass shown, with the filters), and in an
    open row (that pass);
  - an asteroid's page: "Add the next pass to your calendar", under the list of close approaches;
  - each pass is the moment of closest approach as a half-hour event, with the distance and a link to the solar system
    map (`asteroid-tracker/calendar.js`, as the map's own);
  - Sky Finder: "Add the space station passes to your calendar", under tonight's list: each pass from the moment the
    station comes into view to the moment it leaves it, with its highest and brightest point in the description
    (`shared/ics.js` is in Sky Finder's offline copy).
- **Tap targets:** on phones the row under an asteroid's name ("Show on the solar system map", "JPL's page" and the
  plain tags beside them) is 40 px tall.
- **Home page:** "Closest pass, next 7 days" shows the name without the source's brackets ("2026 WZ4"), as the map
  does (`plainName` in `format.js`).
- **Removed:** `asteroid-tracker/preview.js` (no page used it since the home page shows `map/preview.js`) and the old
  asteroid map's rules in `tracker.css` (`#map`, `.tourbanner`, `.mapbar.years`, the year controls, `.classlist`,
  `.craftlist`, `.craftbox`, `.tourcard`); `.tags`, `dl.mini`, `.result h3`, `.decode` and `.sharemsg` stay.
- The tracker's line under the title reads "Copied twice a day", so it and the reload button fit one line at 320 px
  (the line wrapped once the reload button was drawn, a layout shift of 0.12). Version tag 2026120404.

## December 4, 2026 — Space Weather: the page no longer moves when NASA is out of reach

- The notice above "Right now", which appeared only once a NASA request had failed and pushed the page down (layout
  shift 0.14 to 0.16 at 1024 px), is replaced by the status line under the page title, there from the first frame:
  it gives the time of the readings, or the saved copy shown and the parts NASA did not give; the Reload button
  beside it tries again. Its wording is kept to one line on a computer.
- The Kp and flare tiles keep two lines for their notes from the first frame. Layout shift with NASA slow to fail,
  measured at 375, 1024 and 1280 px: 0.009 at most. The entry in `dev/known_issues.json` and the roadmap item are
  removed.

## December 4, 2026 — Space Weather: the solar wind charts start at their window

- The solar wind speed and Bz charts draw only the readings inside their 24-hour window, so the line starts at the
  axis; readings from before the window were drawn about 30 px past the drawing's left edge (found by the page
  check's chart test of Dec 4, 2026). The entry in `dev/known_issues.json` and the roadmap item are removed.

## December 4, 2026 (night) — The animated timeline, more about each world, Add to calendar and the app bar

Decided by the developer on Dec 4, 2026, built without a mock-up at his request.

- **Timeline (Learn):** a player held under the tab bar (Play, which scrolls through the years until the reader takes
  over; a slider to any year; the year in view), a brass line that fills as the page is read, events that appear as
  they come into view (none of this moves with "Reduce motion"), and "On the map" beside each mission.
- **Compare worlds:** how they measure up (bars, figure by figure); a NASA photograph of each world, with its credit;
  if you stood there (weight, a jump, sunlight or starlight, air pressure, the sky); a cut-away of the layers and the
  air by volume (layers measured for Earth, the Moon, Mercury and Mars; the others drawn as sketches and marked so);
  moons and rings at true sizes and distances; getting there (light at the closest and farthest, an airliner, and
  every mission in the spacecraft catalogue that reached the world, with how long it took); "Show both on the map".
  Facts from the NSSDCA fact sheets, NASA Science, NASA/JPL Solar System Dynamics and the NASA Image and Video Library
  (`learn/worlds.js`, `docs/DATA-SOURCES.md`).
- **Add to calendar** (`shared/ics.js`): on the solar system map, an asteroid's next pass and all of "This week", as a
  calendar file made in the browser (nothing is sent; Privacy page).
- **The installed app on a phone:** a bar at the foot of the screen with Home, Map, Search and Learn (`nav.appbar`).
- **Phones:** every text field and drop-down has 16 px type or more, so iPhone Safari no longer zooms in when one is
  tapped.

## December 4, 2026 (evening) — The map in the top menu, its views, tours and measuring, and the map on the home page

Decided by the developer the same day, built without a mock-up at his request.

- **Top menu:** Asteroids, Mars, Images, Space Watch, Learn, **Map** on every page (added through an HTML parser); its
  sheet lists ready-made views of the solar system map (`map/#spacecraft`, `#hazardous`, `#soon`, `#week`, `#tours`).
  The Asteroid Tracker's tab bar no longer has a "Map" tab.
- **Back to where you were:** opened from another page of the site, the map's trail ends with "‹ Back to …", which
  returns to the same place on that page (`pageName()`, exported by `shared/footer.js`).
- **Map cards stand on a full-width band** (option D): a dark band from one edge of the window to the other behind every
  map card, so the wider map reads as its own section and every page's title stays the same.
- **The solar system map:** "This week" (Earth's neighbourhood close up and every pass of the next seven days, including
  objects found too recently to be drawn), four guided tours (Where are the Voyagers?, Moving an asteroid, The crowd near
  Earth, At Mars today; their counts, distances and light times worked out from the map's own data), a measuring
  tool (tap two objects: the distance and how long light takes), and views by address. A link to an asteroid not yet
  in the day's orbit list says so.
- **Fixed:** the orbit-type filter read each asteroid's orbit in a different order from the renderer's, so "Atira",
  "Aten", "Apollo" and "Amor" switched off the wrong asteroids (comets were right). The "This week" view was shown
  before the passes had loaded.
- **Home page:** the solar system map's preview (the hazardous asteroids and the spacecraft, `map/preview.js`) in place
  of the spacecraft map's, with six cards under it that open the map's views. "Today in space": the asteroid card
  opens the map at the moment of the pass, and the photo card opens the Earth map where the photo was taken.
- **App shortcut:** a long press on the installed app's icon offers the solar system map.

## December 4, 2026 — Data updates: a failed source is retried by the late run

- **Confirmed and closed:** the scheduled runs of Orbit data (30 of 30 recent runs successful), Exoplanets data (9 of
  9) and Rover routes (30 of 30). The cache steps of `orbit-data.yml` and `spacecraft-data.yml` moved from
  `actions/cache` v4 to v5, which runs on Node.js 24 (GitHub's machines meet its minimum runner version, 2.327.1).
- **The solar system map in the data jobs:** the "Spacecraft data" job is listed under the solar system map (`map/`)
  in `dev/data_jobs.json`, in place of the spacecraft map, whose address now forwards there. `fetch_map_data.py` no
  longer writes `asteroid-tracker/data/spacecraft.json`, which no page read since the map draws the spacecraft from
  `spacecraft/data/positions.json`; the file, its list of craft and the unused reader in `mapdata.js` were removed,
  and the Asteroid data source is now labelled "Orbits and famous passes".
- **Alerts by email:** a source that fails two runs in a row is reported in the "Data alerts" issue (#6, label
  `data-alert`), which GitHub emails to the repository's watchers, and reported again when it is ok; the status files
  gain `fails` and `alerted`, and the data workflows `issues: write` (`dev/datajob.py`, `docs/DATA-UPDATES.md`).
- **The gate** (`dev/datajob.py --gate`): a late scheduled start, which was skipped whenever its slot had already run
  successfully, now goes ahead as the retry when the job's status file on main records a source as failed
  (`failed_sources`, read through GitHub's API). CelesTrak's two-hour guard still applies. Occasion: CelesTrak's
  timeouts and HTTP 403 on Dec 3 and 4, 2026, and the astronaut photo site out of reach on Dec 3; documented in
  `docs/DATA-UPDATES.md` ("The outside clock").

## December 4, 2026 — The solar system map, the Earth map's coordinates and the photo link

Approved by the developer from a mock-up on Dec 3, 2026 (`docs/documents/source/2026-12-03 - Solar system map
mock-up.html`).

- **The solar system map** (`map/`, a utility): one map of the planets, the 43,468 near-Earth asteroids and comets
  and the spacecraft (96 active, with the 35 past missions and the 10 craft of the Earth-orbit fleet on request), on
  the spacecraft map's renderer (`spacecraft/spacemap.js`, itself the asteroid map's `skymap.js` with the spacecraft
  added). A filter column with ready-made views (Everything, Hazardous asteroids, Passing soon, Active missions, The
  biggest) and a group for each kind of object, each with a switch: asteroids by size (10 m to over 10 km), how close
  the orbit comes to Earth's (0.1 to 100 Moon distances), hazard, the risk lists, a pass within 10 Moon distances in
  the next 30 days and orbit type, coloured by risk, size or orbit; spacecraft by agency, kind, crewed, past missions
  and the fleet, with their list; the planets' orbits, names and a line from Earth to what is picked. Every filter on
  shows as a chip under the map; a key names the colours; on phones the filters open as a sheet from the bottom.
  Everything the two maps did is kept: angles, "Go to" places from the inner planets to the Voyagers and down to Earth
  orbit, the Moon and Mars, the date and play speeds, Find, the cards of asteroids, planets and spacecraft, the famous
  passes, the discoveries by year, the passes of one year, a past mission's route replay, share links and the reload
  button. Asteroid dots are 1 to 2 pixels, spacecraft small diamonds in their agency's colour (drawings close to Earth,
  the Moon and Mars). Satellites in Earth orbit are shown only within 30 days of today.
- **How close each orbit comes to Earth's** (MOID): worked out in a background thread (`map/moid.js`) from each orbit's
  elements; within about a tenth of NASA/JPL's published values (Bennu 0.0029 au here, 0.0032 au there), so given as
  "about".
- **Renderer options** (defaults unchanged for the Asteroid Tracker's other pages and the home page's previews):
  `skymap.js` gains a filter mask, colours by a tone per asteroid, and a switch for the planets' orbits;
  `spacemap.js` gains small diamonds in a colour per craft, a switch for all craft and one for the names.
- **Moved:** `asteroid-tracker/map.html` and `spacecraft/` (the page, `app.js`, `spacecraft.css`) were removed; the
  site's "page not found" page forwards both old addresses to `map/` with what they asked for (`?focus=`, a shared
  view, `?craft=`). Every menu, tab bar, footer list, trail, search entry (each spacecraft now opens picked on the
  map), preview card, card on the home, Asteroid Tracker, Space Watch and Orbit Watch pages, the glossary and the
  documents moved with it.
- **Earth map:** a "Go to coordinates" box (decimal, or degrees with N S E W) that marks the spot, names it as tapping
  the map does (Natural Earth and GeoNames, already on the site), with "Copy coordinates" and "Clear", and lists the
  four space station photos taken nearest to it. `explore.html?at=<lat>,<lon>&photo=<id>#earth` opens it on a spot,
  on the photo's day.
- **Photos from the space station:** the home page's photo panel shows the photo's facts (taken, the general area,
  the coordinates with "Copy", the photo's number) and "Show where this was taken", which copies the coordinates and
  opens the Earth map at the spot; the globe's photo card has the same link. The general area comes from Natural
  Earth's country outlines the Image Explorer keeps, or else the ocean (`shared/area.js`).

## December 3, 2026 (evening) — The menu sheet, motion while scrolling, and the footer's NEDAP line

Approved by the developer from a mock-up the same day (`docs/documents/source/2026-12-03 - Menus, motion and footer
mock-up.html`).

- **The menu:** one opaque sheet under the top bar for every part of the site, on every page, with the part's name, a
  line on it, its overview and its pages, and the page behind dimmed and blurred. It opens after 0.2 s on a word,
  swaps sections at once while gliding to its new height, and closes a quarter second after the pointer leaves; a
  first tap on a touch screen opens it, ↓ moves into it, Esc closes it. The top bar gains its hairline once the page is
  scrolled. On phones the Menu button opens the whole screen, names only, arriving one after another.
- **Fixed:** the menu's panels opened on the home page only: on every other page the menu's links start with "../",
  which the code read from the site's top folder, so no panel was attached. The dots for new pages were also put on
  every link inside the panels instead of the menu's words alone; and the panels let the page show through.
- **Motion while scrolling** (`shared/motion.js`): cards, stat tiles, figures and photos rise and fade in once as they
  come into view, in under half a second, a few at a time; a chart's line draws itself; the space station photos fade
  in as they load; tile numbers count up in 0.6 s. Headings, text, tables, maps and controls never move, and nothing
  moves with "Reduce motion" set. This replaced whole sections (text included) that rose over 0.7 s.
- **Footer:** "NEDAP" on its own line under the title.
- **Check:** the page check opens the top menu on every page at 1024 px and wider (menu).
- **Fixed:** the figures at the top of the Space Watch page grew a line when their data arrived (the line under the
  flares figure now names the strongest flare and each source), and the page moved; the placeholders now hold the same
  text. The Control room's error notice no longer touches the board above it.
- **Fixed:** on a phone the Data collection page moved when a data source was failing (the message under its headline
  took a second line); the line keeps room for two lines from the start. The page check now loads the Data collection
  page with a source failing too (failcls).

## December 3, 2026 (afternoon) — Boxes that touched

- **Fixed:** a group of boxes ran straight into what followed it on four pages: Planetary Maps' steps into its rules
  panel, the Control room's tables into the line after them, Exoplanets' method cards into their caption (and its
  transit maker's choices into its reading), and two places on the component page. One shared rule in
  `shared/theme.css` now keeps the gap everywhere.
- **Check:** the page check measures every box and what follows it (touching), so a box that touches the next thing
  on a page no longer gets through (`docs/CHECKS.md`, rule 10 of Dec 2–3).
- **Mock-up for approval:** the menus (one sheet under the bar on every page), motion while scrolling and the footer's
  NEDAP line; see `docs/ROADMAP.md`.

## December 3, 2026 — An emergency fix, one search for everything, a new frame, and checks that run every time

- **Fixed:** the overview cards of the Asteroid Tracker, Exoplanets, Mars Data and Orbit Watch broke apart on the live
  site: a glossary link added on Dec 2 sat inside five card links (a link inside a link, which HTML does not allow).
  The five links were taken out; a word in a card is explained by the glossary page, not linked.
- **Fixed:** the Image Explorer's viewer showed "Picture unavailable" for pictures without a medium-sized copy. It now
  asks NASA's Image and Video Library which files a picture has (`images-api.nasa.gov/asset/<id>`), shows the first
  that exists and links the largest; a search for `?q=` opens the Picture library with it.
- **Fixed:** a stray `</div>` on the Exoplanets explorer (found by the new HTML check).
- **Fixed:** Planetary Maps' "Rovers' routes copied …" line kept a little more room than its figures take, and with
  the narrower serif on GitHub's computers the page moved as the data arrived (layout shift 0.108); the placeholder
  now holds the figures' exact width.
- **The frame redone** in a quiet form, the same on every page (`docs/DESIGN.md`, "The frame"): a frosted 64 px top
  bar with the menu in the interface type and sentence case (Asteroids, Mars, Images, Space Watch, Learn, More; the
  mark and name lead home, no "Home" item), one hover line and one brass line for the part shown; rounded menu
  panels; tab bars, trail, buttons (pills), segmented controls, download buttons and the search in the same type; the
  footer laid out again as a hairline band (mark, name and a line of figures; the columns; one line on the sources;
  the copyright row). The footer's note text was raised to the muted colour (contrast).
- **One search engine** (`shared/finder.js`) for the search panel and a new **large search on the home page**
  (`shared/home.js`): results in groups as you type (pages, words explained, asteroids, planets, spacecraft) and a
  row of matching pictures from NASA's Image and Video Library after three letters, with ↑ ↓, Enter and Esc. The
  glossary's words are in the search list (`dev/build_search.py`). Privacy page updated: the words for pictures are
  sent to NASA's library.
- **Home page:** "The Earth from the space station" (the eight newest astronaut photos, each opening large) and
  "Four ways in" (what is on the site and where to start).
- **Checks that run every time:** `dev/check_html.py` (no link or button inside another, nothing misnested or left
  open, no id used twice, alt text on pictures) before every push, on GitHub and in Claude Code after every edit of
  a page (`.claude/settings.json`); the page check also finds nested links built by scripts and tests both searches;
  `dev/compare_pages.py` shows each changed page beside its live version. A fresh review of the change found, and
  the same change fixed: the first search started while the search list loaded searched an empty list (the home
  page's ideas always showed "Nothing matches" on the first click); "nothing matches" hid the pictures' row and its
  link; highlights could land inside an escaped "&"; accented names (Kamoʻoalewa) were not found or highlighted;
  the Image Explorer's "Open large size" could link a TIFF; Esc left the home search pointing at a hidden result. New rules in `docs/CHECKS.md` ("Rules
  learned from the emergency review of Dec 2–3, 2026") and a research note
  (`docs/documents/2026-12-03 - Keeping a growing site correct.md`).

## December 2, 2026 — Learn, Today in space, downloads, the glossary, the app, What's new, and the footer laid out again

- **Learn** (`learn/`), a new section with its own tab bar: five lessons, each with the idea, a table of rules for
  which formula to use when, a calculator, the projects' real data, a worked example and a four-question quiz
  (distances; asteroid sizes from absolute magnitude and albedo; light curves; flares, Kp and the aurora; sols, Ls,
  kelvin and pascals on Mars); a glossary of 37 words and units with a filter; Compare worlds (any two of 11 solar
  system bodies, 9 measured asteroids and 13 planets around other stars, drawn to scale, with how many of one fit
  inside the other); and a timeline built from the spacecraft catalogue and the first planet found by each method.
  Finished quizzes are ticked on the overview (local storage, listed on the Privacy page). New source: NASA NSSDCA
  Planetary Fact Sheets (Credits page, `CREDITS.md`, `docs/DATA-SOURCES.md`).
- **Today in space** on the home page (`shared/today.js`): six live cards (the next close asteroid, the Sun, what is in
  orbit, the newest photo from the space station, the rovers, the planet count), from the data files the jobs
  already keep. The home page also gains a Learn section and a heading over the projects.
- **Downloads:** 48 panels across the Asteroid Tracker, Mars Data, Space Weather, Exoplanets, Orbit Watch and Learn
  carry download buttons: a chart as a picture (with its title and the page's address), a table as a CSV file
  (`shared/download.js`).
- **Glossary words:** 27 words on the project pages, and 14 in the lessons, link to the glossary with a dotted line; on a computer their
  explanation shows on hover or keyboard focus (`a.term`, `.termtip`).
- **The site as an app:** the manifest opens standalone with four shortcuts; `sw.js` keeps an offline copy (network
  first, at most 250 files); "Install the app" appears in the footer where the browser offers it, and the About page
  gives the steps for each device. Privacy page updated.
- **What's new** (`whats-new/`): every addition to the site, for visitors, newest first.
- **The footer laid out again** in four bands: the name with the tools opposite; six columns (a Learn column added,
  What's new under More); a strip of figures (projects and tools, pages, lessons, automatic data updates) with the
  sources line; the copyright with Legal · Source code · the version in the footer's own type.
- **Menu:** Learn added to every page's menu. Version tag 2026120201.
- **Independent review** of the screenshots of every new and changed page (both widths, both modes), and what it
  changed: the transit and comparison drawings redrawn for phones; powers of ten written as superscripts in the text
  (the superscript characters fell back to another font); calculators laid out in wider cells with each label and its
  value on one line; three calculators in a row; lesson 1 as a wide card so five lessons fill two rows; numbers kept
  with their units; download buttons kept on the panel's title row; the timeline keeping capitals, one form for every
  line and one line for twin craft; the glossary's letters scrolling on phones; lining figures in the footer strip;
  the Earth blue and Mars rust in Compare worlds; "Moon distances" on the home page as elsewhere there; a note beside a
  section heading on the heading's line on every page. A question on Mars Data's Earth dates went to its chat
  (roadmap and handoff).
- **Checks:** `dev/check_styles.py` knows the Learn style sheet and tab bar, the new shared classes and the site's own
  `sw.js` version; `dev/check_docs.py` knows `whats-new/`; new rules in `docs/CHECKS.md` ("Rules learned from the Learn
  and footer work of Dec 2, 2026"). The globe's page-weight budget rises from 6,000 to 6,100 kB (the shared footer
  and theme grew by about 10 kB). The full page check found a layout shift at 1024 px on Space Weather with NASA out
  of reach, present before these changes: handed to its chat (`dev/known_issues.json`, the roadmap, a handoff).

## December 2, 2026 — famous.json refresh date corrected

- The check planned for Dec 1, 2026 found no refresh of `asteroid-tracker/data/famous.json`, as designed: the script
  asks Horizons again 30 days after the file's `updated` date (Nov 9, 2026), so the refresh is due around Dec 9. The
  roadmap item now says so, with a note on `updated` staying put when nothing changed.

## December 1, 2026 (later) — One page frame, a fuller footer, and a device setting for light and dark

- **The same frame on every page:** the trail, then the project's tab bar, then the page head, on every page of every
  project, so switching tabs moves nothing but the words. One title size on every page, a lede that keeps the room of
  two lines, and one line of sources with the reload button; the kicker above titles was removed (the trail shows
  where a page is). Orbit Watch's tracker gained a lede and Close calls a sources line; the spacecraft map's head now
  matches the rest.
- **The reload button no longer flickers:** its icon is drawn by the style sheet from the first frame, instead of being
  added a moment after each page opened.
- **Footer:** the bottom row is Legal, Source code and the version (Legal holds Privacy, Terms, Credits and the
  licence). Under the site's name the footer now shows what the site holds (projects and tools, pages, daily updates)
  and where its data comes from, with a link to the Credits page.
- **Light and dark:** the colours button now steps through dark, light and the device's own setting, which follows the
  phone's or computer's light or dark mode as it changes; the phone menu shows the three side by side. Privacy page
  updated.
- **Fixes from the review:** the reload button follows the last word of its line instead of dropping to a line of its
  own; on phones the figures of a row keep one baseline when a label takes two lines; Planetary Maps' place card moved
  under the map, across its width, and the spacecraft list is shorter, so the column beside each map is no longer
  twice its height.
- **Second independent review:** the badge and text of a source line keep their gap; the reload button stays beside its
  text on overview pages; Cleaning up and How the data is made gained source lines; Space Weather's section bar moved
  into the tab bar's place; a phone's tab bar brings the chosen tab into view when a view switches; four figures shown
  two and two on a tablet get the right dividers; a figure strip keeps its gap above a map card; wide tables stacked on a
  tablet use two columns; the footer's figures are the two counted ones.
- **Live status lines** on How the data is collected and the control room keep the room of two lines on phones, so the
  pages do not move when the status arrives (GitHub's check found a 46 px jump).
- **Checks:** `dev/check_styles.py` refuses a tab bar after the page head and a kicker above a title; `docs/CHECKS.md`
  "Rules learned from the page-frame review of Dec 1, 2026".

## December 1, 2026 — Easier navigation, a light mode, and maps the page scrolls past

- **The menu:** every part of the site in the top menu opens a panel listing its pages with a line on each, and a new
  "More" holds Sky Finder, the spacecraft map, How the data is collected, About and Contact. Up to 900 px wide the
  menu's labels give way to one Menu button that opens the whole site in a side panel, with search and light/dark at
  the top (the phone menu no longer squeezes four labels into a 375 px bar).
- **The trail:** the Back link above every page heading became a trail of links ("Home / Space Watch / Orbit Watch /
  Close calls and collisions"), so every page shows where it is the same way.
- **One bar per page:** the second "On this page" bar under the project tab bar was removed from the Asteroid Tracker,
  Mars Data, Mars charts, Exoplanets and How planets are found pages.
- **Light mode:** a sun and moon button in the top bar switches every page between dark (the default) and a parchment
  light mode, remembered in the browser and applied before the page is drawn. Every text colour is at least 4.5:1 in
  both modes; maps, globes and charts keep their dark night-sky panels. Sky Finder stays dark for night use. The
  Privacy page lists the new setting.
- **Maps:** the page now scrolls past every map: the wheel zooms a map only with Ctrl (⌘ on a Mac) or a trackpad pinch,
  and on a phone one finger scrolls the page while two move the map, with a short note saying so; full screen is
  unchanged. Maps are a little shorter than the screen, the column beside a map no longer scrolls inside itself, and
  Planetary Maps shows its controls above the place card.
- **Fixes:** the reading-progress line no longer doubles the menu's underline (it runs along the top edge of the bar).
- **Checks:** the page check runs every page in light mode too (375 and 1280 px) and gained `contrast` and `topline`;
  the style check requires the light/dark line on every page; the documents check reads the trail's `PAGES`.
  `docs/CHECKS.md` "Rules learned from the navigation and light-mode review of Dec 1, 2026"; `docs/DESIGN.md`
  "Light mode", "Top bar", "Page trail", "Map card". Version tag 2026120101.

## November 24, 2026 — Outside clock and CelesTrak fix confirmed

- The Exoplanets data timer started its first run on time (11:43:14 UTC, Nov 24, 2026); every outside-clock timer is
  now confirmed.
- Orbit data's sources have all been ok since Nov 21, 2026 (11:13 UTC): CelesTrak answers the active list again.
- The gate skips GitHub's late starts as intended (for example Orbit data's late start of the 23:13 slot, 463 minutes
  late, on Nov 24, 2026); the two-hour CelesTrak wait has not been needed since.

## November 20, 2026 — Late backup runs skipped; CelesTrak asked at most once in two hours

- CelesTrak stopped answering Orbit data and Spacecraft data on Nov 20, 2026 (every request timed out from 11:13 UTC):
  GitHub's late backup starts and runs started by pushes had asked for its active list several times within two
  hours, against its usage policy. Files kept their previous copies.
- Every data workflow starts with a gate job (`dev/datajob.py --gate`): GitHub's late start of a slot that already ran
  successfully is skipped, which also halves the runs.
- Orbit data and Spacecraft data share a copy of CelesTrak's lists in the Actions cache with the time of the last
  request (`dev/datajob.py --celestrak`); within two hours of it CelesTrak is not asked (Orbit data's sources are
  recorded as skipped; Spacecraft data reads the kept `active.csv`).

## November 20, 2026 — Bigger maps with the same controls, folded credits, scrolling lists and a formatting review

- **Maps (map card version 2, decided Nov 20, 2026):** every map, globe and sky chart is now one map card with the same
  layout: the Asteroid Tracker's solar system map and an asteroid's orbit diagram, the Image Explorer's Earth map and
  globe, Planetary Maps, Orbit Watch's globe, the spacecraft map and the Exoplanets sky map. The card uses the full
  width of the window (up to 1760 px) and the map is nearly as tall as the screen (520 to 1040 px; 74 % of a phone's
  height), about four times the area of before. A new shared file, `shared/mapframe.js`, gives every map the same
  controls in the same places: zoom in and out, back to the starting view, full screen (also on iPhone), an arrow pad,
  the keys + − arrows 0 F Esc, and a hint that fades after first use. The column beside the map matches the map's
  height and fades at the edge where it scrolls. The settings of each map moved into that column or into rows under
  the map.
- **Credits fold up:** the credit lines above the footer fold into one "Credits" box whose summary names the agencies
  (`shared/footer.js`); a list of three or more sources folds under its heading. The GIBS acknowledgement and the
  footer's "Data courtesy of NASA and ESA" line stay in view.
- **Long lists scroll in a box:** the new shared `.scrollbox` holds the tracker's week, year, risk and visible lists,
  Within reach, an asteroid's close approaches, the Exoplanets list and Orbit Watch's close passes: at most 640 px or
  70 % of the screen, the heading row held at the top, shaded edges where there is more.
- **Formatting review of every page at every width:** the Image Explorer's map tag (22 px wide on phones), the
  collision calculator's example buttons (cut off on computers), the tracker's search hint (squeezed into one column),
  the aurora verdict (pressed against its paragraph), the chosen close approach's mark (touching its date on phones),
  card links that dropped to the left when their badges wrapped, a heading level on Planetary Maps, the asteroid
  page's speed list (wider than a 320 px phone), long layer names under the Earth map, choices cut off in half-width
  panels on tablets, figures squeezed two to a row on 320 px phones (now one), and pages that jumped as they loaded
  (Orbit Watch's and Planetary Maps' update lines now start at their final length; the credit lines hold the folded
  box's place until they fold; the control room's status lines start at their final length, which takes its layout
  shift on a phone from 0.28 on GitHub's check to 0.01).
- **New rules and checks:** `docs/CHECKS.md` "Rules learned from the formatting review of Nov 20, 2026";
  `dev/check_pages.py` gained `cramped`, `squeezed`, `map`, `longlist`, `srcopen`, `segcut` and `msgnarrow`;
  `docs/DESIGN.md` and the component page describe the map card version 2, the scroll box and the folded credits;
  `CLAUDE.md` has the rule. Version tag 2026111908.

## November 20, 2026 — Daily runs confirmed

- Astronaut photos ran every day from Nov 15 to Nov 20, 2026, all successful; since Nov 18 the outside clock starts
  the 07:41 and 19:11 UTC runs on time (within 11 seconds), GitHub's late schedule runs still arrive as the backup.
- Data health ran every day from Nov 15 to Nov 19, 2026, all successful; since Nov 18 it starts at 22:07 UTC on time.
  The roadmap item for these first days is closed.

## November 20, 2026 — Asteroid Tracker overview: the "On this page" links stay on the page

- Fixed: every link of the overview's "On this page" bar (`asteroid-tracker/index.html`) opened the tracker
  (`tracker.html`), because the redirect kept for old links sent any address ending in `#…` there. Only the tracker's
  own tabs (`#week`, `#risk`, `#visible`, `#search`, `#year`, `#year-YYYY`) and shared views (`?view=`) move on now.
- `dev/check_pages.py` gained the `jumplink` check: every link of an "On this page" bar (`nav[data-spy]`) must lead to a
  section of the same page; it reports the old fault on the overview.

## November 20, 2026 — Documents kept in the repository

- `docs/documents/`: every document made for the project or the developer is kept here for good, with its source and a
  list in its README (decided Nov 20, 2026; rule in `CLAUDE.md`). First document: the site tools test list of Nov 19,
  2026 (PDF and its HTML source), and the site tools test plan of Nov 20, 2026 that replaces it (PDF of the doc).
  The list is in the Project Record, under "Decisions and Working Rules".
- The scripts that list the repository's pages (`dev/build_social.py`, `dev/build_search.py`, `dev/check_pages.py`,
  `dev/check_docs.py`) read file names with spaces correctly.

## November 19, 2026 — The credit and patch on every file of the repository

- Every document and file of code carries "© 2026 Malcolm Syme · mcsyme11@gmail.com": 50 files gained it (a first
  comment line in code; the email added where only the name was there), and every Markdown document now opens with the
  NEDAP patch and the credit line. `dev/brand_files.py` adds what is missing; `dev/check_docs.py` (and so the check
  before every push and GitHub's Checks) refuses a file without it. Third-party files, data written by the data jobs
  and file types without comments are left out.
- The Mars Data cleaning reports carry the credit line, written by their scripts (`run_rems.py`, `run_meda.py`,
  `run_uv.py`, `run_mex.py`); the 93 reports already saved were given it.
- The Project Record leaves the documents' patch headers out, as every page of the record carries the credit.
- `CITATION.cff`: GitHub's "Cite this repository" names the developer, the licence and the site.
- On GitHub (Nov 20, 2026): the repository's description, topics and social preview picture (`shared/og/home.png`) were
  updated, so links to the repository show the patch.

## November 19, 2026 — Mars Data: the site tools

- "On this page" bars (`nav.tabs.bar.sub[data-spy]`) under the project tab bar on the overview (Explore, The record so
  far, Why it exists, Four words, Sources; the sections gained ids, and the heading "Four words first" moved to
  `#hWords` so `#words` names its section) and on the charts, where the shared bar replaces the page's own section
  menu and its code; the `.secnav` rules left `mars-data/mars.css`.
- "One sol": the previous and next sol buttons carry `data-key="prev"` / `data-key="next"`, so ← and → step the sol.
- Loading shapes: each chart on the charts page shows `.skel.chart` until its data is in (the Perseverance charts
  until their own files arrive; "One sol" until its hours arrive), with a message in its place if a file cannot be
  read; the overview's eight figures show `.skel.num`, and a dash if the data cannot be read.
- The reload buttons are made as the pages open, so the button shows its icon while the data loads; the status lines'
  placeholders keep each figure on one line.
- Titles and descriptions unchanged: no new preview tags. Version tag raised to `2026111907`. With Mars Data, every project has taken up the site
  tools of Nov 19, 2026; the item left `docs/ROADMAP.md`.

## November 19, 2026 — Orbit Watch adopts the site tools

- What's in orbit: the "« 1 h" and "1 h »" buttons carry `data-key="prev"` / `data-key="next"`, so ← and → step the
  globe's time and the `?` panel lists them. The heights chart and the regions table load with the loading shapes
  (`.skel.chart`, `.skel.rows`) in place of `.loading`.
- Close calls: the table of breakups loads with `.skel.rows`.
- Each shape is sized in `orbit-watch/orbit.css` to what arrives (within 7 px at 390 and 1280 px), so nothing moves
  when the data arrives. No new page or changed title, so the preview-card tags are unchanged. Version tag 2026111906.

## November 19, 2026 — Space Weather: the site tools of Nov 19

- Loading shapes in place of `.loading`: `.skel.chart` on the timeline, the solar wind and the Kp charts,
  `.skel.rows` on the event list, `.skel.num` in the five reading tiles (with `aria-busy` until the readings arrive).
- The "On this page" bar is marked by the shared `data-spy`; the page's own marking code is removed, and a small
  observer keeps the marked link in view on phones, where the bar scrolls sideways. The preview card tags were
  already current (`dev/build_social.py`: nothing to update); the page has no previous or next period buttons.
  Version tag raised to 2026111905.

## November 19, 2026 — Asteroid Tracker: the site tools of Nov 19

- **"On this page" bar** on the overview, under the project tab bar: In numbers, The tools, Why, Sources, Words and
  numbers, with the section being read marked.
- **← and →** step the tracker's week or year, an asteroid's date by a day, and the solar system map by 30 days
  (`data-key="prev"` / `"next"`).
- **Loading shapes:** the figures in the tiles (`.skel.num`) and the tables of the week, the risk lists, Visible from
  here and Within reach (`.skel.rows`), with the words for screen readers beside them. The charts, drawn in SVG, keep
  their own "Loading…".
- Preview-card tags: no page title or description changed (`dev/build_social.py` updated nothing).

## November 19, 2026 — Spacecraft map: orbital elements updated again; site tools on the Image Explorer

- `spacecraft/fetch_spacecraft.py`: CelesTrak's 404 for TESS (an object it does not carry) had stopped the run's
  CelesTrak requests and kept `tle.json` unchanged on every run. Now what was read in the run is kept, the previous
  entry is used only for craft not reached, and craft never found before are asked for last (hand-off from the Data
  updates chat, Nov 19, 2026). Tested with the run's own case: every craft written, TESS listed as not found.
- The explorer's day buttons carry `data-key="prev"` and `data-key="next"` (← and → change the day); the spacecraft
  list loads with the rows loading shape (`.skel.rows`). The Image Explorer's overview shows no live data, so it has
  no reload button.

## November 19, 2026 — Exoplanets: the site tools of Nov 19

- "On this page" bars (`nav.tabs.bar.sub[data-spy]`) under the project tab bar on the overview (six sections, now with
  ids) and on How they are found, where it replaces the row of method chips; the link to the transit method, on the
  overview, stays in the page's opening text.
- Loading shapes (`.skel`) in place of "Loading…": the overview's four figures, the planet tables on all three pages and
  the star map's text. No period buttons on these pages; preview tags were already current (`dev/build_social.py`).

## November 19, 2026 — Planetary Maps: loading shapes

- **Planetary Maps** adopts the site tools of Nov 19, 2026 that apply to it: loading shapes (`.skel.num` and
  `.skel.line`) for the figures until the rovers' routes arrive, and `.skel.rows` for the place card until the places
  arrive. No "On this page" bar (one page, no project tab bar) and no period buttons; its preview-card tags were
  already built (`dev/build_social.py`: nothing to update).

## November 19, 2026 — Status pages: loading shapes

- The control room and "How the data is collected" show the row shape (`.skel.rows`, with the words for screen
  readers in `.sr`) in place of `.loading` while the job list and tables load (site tools of Nov 19, 2026). Neither
  page has period buttons or a project tab bar; titles and descriptions are unchanged.

## November 19, 2026 — Site search, shortcuts, preview cards, Lost in space and the Space Watch figures

- **Site search** (`shared/search.js`): a search button in the top bar, "Search the site" in the footer, and the keys
  `/` and Ctrl+K open a panel that searches every page, its sections, the footer's views and the spacecraft map's
  craft. Its list, `shared/search.json`, is built by `dev/build_search.py`, which GitHub now runs with the Project Record.
- **Keyboard shortcuts** (`shared/keys.js`): `?` lists them; `1`–`9` open a project's tabs; ← → step through periods on
  tools that mark their buttons (`data-key`).
- **Copy link to this section** after each section heading; **a dot in the menu** for tools added since the visitor's
  last visit (the date is kept in the browser only; Privacy page updated); **changes between pages** with the top bar
  in place; **loading shapes** (`.skel`); an **"On this page" bar under a project tab bar** (`.tabs.bar.sub`, with
  `data-spy` marking the section being read).
- **Preview cards for shared links:** Open Graph and Twitter tags in every page (`dev/build_social.py`, checked by
  `dev/check_docs.py`) and a picture for each part of the site in `shared/og/`. Mars Data's two pages got descriptions.
- **Lost in space** (`404.html`): the page shown for an address with no page.
- **Space Watch:** a strip of live figures from the tools' saved data (objects tracked, flares in the last 7 days,
  the latest Kp, confirmed planets; `space-watch/figures.js`).
- The roadmap gathers the work waiting on outside sources in a new section 6. Version tag 2026111904.

## November 19, 2026 — Reload buttons in the Asteroid Tracker and Sky Finder; the shared map card

- **Reload buttons** (`shared/reload.js`, `docs/DESIGN.md` "Reload buttons") read a page's data again without
  reloading the page:
  - the Asteroid Tracker's overview (the headline numbers), the tracker (the open view: the week, the year, the risk
    lists, Visible from here or the search list, keeping the week, year, filters and open row), an asteroid's page
    (the daily copy of NASA's record, the risk lists and the round trips), Within reach (the list of reachable
    asteroids) and the solar system map (the spacecraft, this week's visitors and the risk list; the orbits are copied
    once a day and stay as loaded);
  - Sky Finder, beside "Change" (tonight's asteroids, the stars and the space stations' orbits; `shared/reload.js`
    is in its offline copy);
  A reload that fails leaves the page as it was and says "Couldn't reload, try again". The tracker first asks for the
  open view's file (a HEAD request), so a reload without a connection changes nothing.
- **Shared map card:** the map card's rules are deleted from `asteroid-tracker/tracker.css`; the solar system map uses
  the shared ones in `shared/theme.css` (handoff of Nov 19, 2026). The orbit diagram's phone rule for the date is
  scoped to `.orbitframe`. Version tag 2026111903.
## November 19, 2026 — Mars Data: reload buttons

- The Mars Data home page and the charts page have a reload button at the end of the page head's line (the shared
  `shared/reload.js`, as on Space Weather). It fetches the published Mars files again, fresh copies rather than the
  browser's saved ones, and redraws the figures or every chart in place: the Mars Year, period, rover and sol on view
  stay as they were. The charts page's status line (data up to, sols with data, cleaning rules, NASA's archive
  checked) moved from under the charts' heading into the page head beside the button; the home page gained a short
  one. Both start with placeholders of their final length, so nothing moves when the figures arrive.
- The "Two craters" chart and the home page's crater figures keep their links to the Planetary Maps cards for Gale
  and Jezero Crater (`planet-maps/#mars-gale`, `#mars-jezero`; added Nov 18, 2026).
- `mars-data/mars.css`: the unused `.statusline` rules removed; version tag raised to `2026111903`.

## November 19, 2026 — Image Explorer and spacecraft map: reload buttons; CelesTrak's CSV

- Reload buttons (`shared/reload.js`): the explorer's page head has one that moves "Latest" on to the newest full UTC
  day, reads the shown layers' days again and, once the globe is open, its events, earthquakes and astronaut photos;
  the page head shows the newest day of Earth pictures. The spacecraft map's reloads its positions and orbital
  elements, keeping the view and the chosen craft; a failed reload leaves the map as it was.
- Spacecraft map data: CelesTrak's elements are read as CSV (OMM), so craft with six-digit catalogue numbers (since
  Jul 11, 2026) can be found; `tle.json` gains the OMM fields (two-line sets kept for five-digit numbers) and
  `shared/sats.js` reads them. The first CelesTrak failure stops the run's CelesTrak requests and keeps the previous
  file; `--from DIR` reads the active list Orbit Watch's job saved, so it is downloaded once.
- The globe's "Moon and Mars maps" links (since Nov 17, 2026) checked against Planetary Maps: each opens its view or
  place.

## November 19, 2026 — Exoplanets: a CHEOPS light curve; reload buttons

- The overview's transit method gains ESA's CHEOPS: two whole transits of WASP-189 b (16 visits searched, a measurement
  every 34 seconds, a dip of 0.56%), public data from DACE at the University of Geneva, approved Nov 19, 2026. Built by
  `exoplanets/tools/build_series.py` (dace-query, public mode, no key) through the hand-run workflow, which gains an
  `only` input; the page reads the copy and never contacts DACE. Its captions name each telescope's agency, how often it
  measured and where its files come from. The light-curve buttons are written into the page, so nothing moves as it
  loads.
- Reload buttons (docs/DESIGN.md) on the overview, How they are found and Every planet: "Reload the planet list"
  fetches the weekly copy again without reloading the page; the date of the copy sits beside it in the page head.
- Sources: `docs/DATA-SOURCES.md` (ESA CHEOPS light curves, from DACE), `CREDITS.md`, the Credits and Terms pages.

## November 19, 2026 — Spacecraft data: one CelesTrak download, read as CSV

- `spacecraft-data.yml` downloads CelesTrak's element groups once with `orbit-watch/fetch_orbits.py --only gp --keep`
  and runs `spacecraft/fetch_spacecraft.py --from` on that copy. Orbit Watch's files from that step are not saved
  there; Orbit data keeps its own schedule, at least five hours apart.
- First run (Nov 19, 2026, 19:29 UTC): the active list was read from the copy, then CelesTrak's 404 for TESS (not
  carried by CelesTrak) stopped the script's lookups and `tle.json` was kept; handed to the Image Explorer chat.
- After the spacecraft script's fix (Nov 19, 2026), the next run read the active list from the shared copy, noted TESS
  as not found at CelesTrak and wrote `tle.json` (41 KB).
- Roadmap: the Orbit data job and the satellite catalogue's address (both done Nov 18, 2026) removed from Orbit Watch's
  list.

## November 19, 2026 — Spacecraft link check: refused is not broken

- The spacecraft run of Nov 19, 2026 (17:53 UTC) marked 20 of the catalogue's 24 links on www.esa.int as broken:
  esa.int answered GitHub's robot with 404 for its mission pages, which load in a browser (the Cheops page confirmed
  in ESA's own index), so the map hid those links. `spacecraft/fetch_spacecraft.py` now writes `not_checked` beside
  `broken`: answers that say nothing about the page (403, 429, server errors, timeouts) and every 404 from a site that
  answers 404 for at least five links and a third of its links in one run. A single moved page is still found.
- `spacecraft/data/links.json` corrected by hand for that run: the 20 esa.int links moved to `not_checked`.

## November 19, 2026 — Space Weather: DONKI's incomplete years marked

- "Since 2010" keeps its start (decided Nov 19, 2026). The M-class bars before 2014 are paler under a light band
  labelled "incomplete", the tooltip says so, and a line under the chart names the years and classes DONKI covers
  fully (X-class from 2010, M-class from 2014, C-class from 2021). The chart's title is shorter on narrow screens so
  it is not cut off. Recorded in `docs/PROJECT-NOTES.md` and `docs/DATA-SOURCES.md`.

## November 19, 2026 — The site's version in the footer

- Items in shared lists (`.list`) wrap long addresses, so a list of web links no longer runs off the page (found by
  GitHub's page check on the control room). Version tag 2026111902.
- An asteroid's page keeps two lines for the line that decodes its name, so it no longer jumps when it fills in.
- The footer's legal links end with the site's version ("Version 2026.11.19.02", read from the version tag of
  `shared/footer.js`), linked to the repository's history of changes on GitHub. Version tag 2026111901.


## November 19, 2026 — Mars Data: test branch ready to delete

- The "Mars data" job's first scheduled run succeeded (Nov 16, 2026), so the `mars-probe` branch and its one-off
  workflows (`mars-probe.yml`, `mars-chunks.yml`, `mars-meda.yml`, `mars-mex.yml`), used to process the whole record in
  chunks, are no longer needed. Branches cannot be deleted from the working environment; the branch is deleted by the
  developer on GitHub (Branches page). `mars-data/probe/` was never on main.
## November 19, 2026 — An asteroid's page: no jump at computer widths

- The placeholder first line under an asteroid's name (`asteroid-tracker/object.html`) is shortened to the length of
  the longest real one, so it no longer wraps onto a second line at 1280 px with a wider fallback font and then
  shrinks when the asteroid is drawn (a 23 px jump). The entry is removed from `dev/known_issues.json`.
## November 18, 2026 — Space Weather: a failed picture is hidden while it waits

- A Sun or aurora picture that fails is hidden from the first failure, with "trying again in a moment" in its frame;
  it shows again if the second try (20 seconds later) loads, and the usual "could not be loaded" message stays if
  that fails too. The known issue is removed from `dev/known_issues.json` and the roadmap.

## November 19, 2026 — Tap areas for link pills and section-head links

- Link pills (`a.tag.link`, `a.badge`) and section-head links (`a.aside`) have a 40 px tap area on phones (they were
  22 to 24 px; found by the Asteroid Tracker chat). Space Weather's failed-picture finding handed to its chat.

## November 18, 2026 — Failed pictures inside links

- A figure whose picture sits inside a link (Planetary Maps' ESA pictures) is now hidden with it when the picture
  cannot be loaded; the page check reports any failed picture left on show (`brokenimg`). Found by the Planetary Maps
  chat. Version tag 2026111814.

## November 19, 2026 — The map card becomes a shared component

- The map card (a big interactive map with its overlays, rows of controls and the column beside it) is now in
  `shared/theme.css` ("map card"), listed in `docs/DESIGN.md` and shown on the component page (section 11), after the
  developer approved the mock-up on Nov 18, 2026. `.mapframe.space` gives a globe its near-black frame; the default
  is navy (`--deep`).
- Orbit Watch's globe (`orbit-watch/tracker.html`) uses it; its copy is removed from `orbit-watch/orbit.css`. No
  change on screen, apart from the find box on phones sitting 4 px lower, as on the solar system map.
- The Asteroid Tracker's copy in `asteroid-tracker/tracker.css` is handed to its chat to delete
  (`docs/handoffs/2026-11-19 - asteroid tracker - shared map card.md`). Version tag 2026111814.

## November 19, 2026 — Asteroid Tracker and Sky Finder open without jumping

- **Sky Finder:** whether the "Where are you?" panel is open is decided before the first paint, from the stored
  place; with a stored place, tonight's figures and the first rows of both lists are placeholders of their usual size
  until the lists are worked out.
- **An asteroid's page** (`asteroid-tracker/object.html`): the content is shown at once with placeholders of its final
  size (the name, what the name means, the tags, the facts, the readings beside the orbit, twelve rows of close
  approaches, the impact-risk tiles and the orbit numbers); with no asteroid chosen the notice is written before the
  first paint. The close-approach table's last column has a heading for screen readers, and the launch-period and
  mission tables of "Could we go there" show each value's label on phones.
- **The tracker's Search view:** the search box, the year choice, the suggested names, the first line of results and
  the guide to asteroid names are written into `tracker.html`; the view named in the address (`#search`, `#year`,
  `#risk`) is opened before the first paint. The first line now says when the list is ready ("Type a name or a
  code…"); it used to keep saying "Loading" after the list arrived.
- **Solar system map:** the asteroid count in the first line holds its width while it loads (it pushed the map down
  by a line at 320 px).
- **Page check:** the sample asteroid page is now the first asteroid in the daily copy (`?id=99942` was not a NeoWs
  id, and with NASA blocked it only showed the error state). The three entries are removed from
  `dev/known_issues.json`; layout shift is under 0.1 at every width. Checking the whole page found two shared links
  shorter than 40 px on phones (handed to the General/Files/Repo chat).

## November 18, 2026 — Exoplanets: Webb's picture of HR 8799; where each planet is in the sky

- How they are found (`exoplanets/methods.html`), Direct imaging: Webb's picture of HR 8799's four planets (ESA/Webb,
  CC BY 4.0, credited in full), with "How to read this" and a table of how far apart each planet looks (θ = a ÷ d),
  from the archive's orbits and distance. It replaces the link to the Image Explorer, which stays in the text.
- Every planet (`explorer.html?p=<name>`): "Where it is in the sky", a star map of the 60° around the planet's star
  (bright stars from Hipparcos, north up, east left), the best month to look, how high it rises from four latitudes,
  and whether the eye, binoculars or a telescope is needed, with the rules for working it out.
- Sources recorded in `docs/DATA-SOURCES.md`, `CREDITS.md` and the Credits page; version tags raised.

## November 18, 2026 — Orbit Watch: reload buttons

- What's in orbit (`orbit-watch/tracker.html`): a reload button at the end of the page head's line fetches the orbit
  data and the satellite catalogue again without reloading the page. The globe is rebuilt only when the data job has
  copied a newer file; the selected object, the second object of a replayed pass and Follow it are kept by catalogue
  number. Close calls (`orbit-watch/collisions.html`): a reload button beside the list's title fetches the close
  approaches again. Both use the shared component (`shared/reload.js`); a failed reload keeps what is shown.

## November 18, 2026 — Space Weather: checked on the live site; pictures try again

- Checked on the live site in a browser: the live readings (IMAP solar wind, GFZ Kp, GOES X-rays), DONKI's events,
  the SDO and SOHO pictures, the place search, the aurora verdict and the "Since 2010" record all work.
- A picture that fails to load (NOAA's aurora map once lost its connection) is tried again once after 20 seconds,
  and every later try (a Reload button, a change of place) gets its own address, since a browser does not ask
  again for an address that has just failed.

## November 18, 2026 — Space Weather: chart labels on narrow phones

- The timeline's row titles are shorter on narrow screens ("CMEs · speed (km/s)"), so none is cut off at 320 px; a
  date label at either end of the timeline and the Kp chart is kept inside the chart; the 7-day view labels every
  second day on narrow screens, so the dates no longer overlap. Found by the page check (`svgclip`).

## November 18, 2026 — Planetary Maps: Reload button

- **Planetary Maps:** the page head says when the rovers' routes were copied and how far each rover had got, with the
  shared Reload button, which fetches the routes again (`shared/reload.js`). No panel buttons: the maps, places and
  names change rarely.
- **Planetary Maps:** an ESA picture that cannot be loaded is hidden with its figure in the Gale and Jezero cards
  (docs/CHECKS.md, rule 10), instead of showing its description in an empty frame.

## November 18, 2026 — Close calls no longer jumps as its list arrives

- Close calls (`orbit-watch/collisions.html`) is written with a placeholder of the list's own size: the table's
  heading and 15 rows of "…" (the number of passes the data job keeps), with a "…" Watch button on each row. On
  phones the list used to replace a short "Loading" line and push the rest of the page down. Measured with the data
  held back: 4,345 px of placeholder against 4,305 px of list at 375 and 390 px, the same 1,100 px at 1280 px. The
  entry is removed from `dev/known_issues.json`.

## November 18, 2026 — Exoplanets: Every planet no longer moves as it loads

- `exoplanets/explorer.html`: the method buttons, the planet count ("… planets") and the "Planet list as of …" line
  are written into the page, so nothing is pushed down when the list arrives (the layout shift at 768 and 1024 px
  listed in `dev/known_issues.json` on Nov 18, 2026, now removed from it and from the roadmap).

## November 18, 2026 — The footer follows a switch of view

- The footer's mark of the current page now moves when a view is switched inside a page (Image Explorer's Earth map,
  Globe and Picture library; the tracker's views): it kept marking the view the page was opened at. The page check
  switches views and compares the mark (`staleview`); rule 19 in `docs/CHECKS.md`. Version tag 2026111813.

## November 18, 2026 — Site-wide review: formatting, accessibility, speed, small surprises and the check before every push

- **Review:** every page and view at seven widths (320 to 1440 px), read by eye from screenshots, with the page check,
  axe-core (accessibility and contrast) and Lighthouse (speed). No contrast failures; the findings below are fixed.
- **Accessibility:** view buttons use `aria-pressed` only (tracker, Image Explorer, Planetary Maps tabs, spacecraft
  list); no `aria-expanded` on table rows; no skipped heading levels (hidden section headings on the home, Legal and
  tracker pages; fact, step and callout headings are h3); links inside running text are underlined site-wide; the
  empty column heading, the data-collection chart, Sky Finder's install steps and the globe region are labelled.
- **Layout:** Within reach's table labels its values on phones; table "Watch" buttons sit properly; card-style table
  values keep their column when they wrap; tables fit tablets (tighter cells, wrapping headings); panel reload
  buttons stay beside long titles on phones; the footer's " · email" no longer breaks; pictures that cannot be loaded
  are hidden instead of showing their description; Sky Finder's bottom bar is solid behind its button; rows no longer
  scroll on arrival when their chosen first item is in view; CelesTrak's "[+]" codes are gone from satellite names;
  Space Watch's "Each opens here as it goes live" now says all four are live.
- **Image Explorer:** a view named in the address (#globe, #library) is chosen before the page is first drawn; the
  globe's "Astronaut photos" button is in the page from the start (it appeared late and pushed the globe down).
- **Page check:** a layout shift names the elements that moved.
- **Speed:** Orbit Watch's globe draws only while it is on the screen and moves its 35,000 dots up to ten times a
  second (it kept a phone's processor busy all the time); Image Explorer's globe and three.js (about 2 MB) load only
  when the Globe tab is opened; nothing jumps as the tracker, Within reach, Planetary Maps, Mars charts, the spacecraft
  map, Space Weather and Close calls load (placeholders in the page; the Mars charts no longer put the shared
  placeholder on the whole page).
- **Small surprises** (`shared/eggs.js`): the home page's patch pressed five times, the Konami code or "liftoff", and
  a note in the browser console.
- **The check before every push:** `sh dev/setup.sh` switches on `.githooks/pre-push` (the wording, style and documents
  checks and the page check of the changed pages); GitHub's Checks now also opens every page at 375 and 1280 px. The
  page check gained heading order, table labels, underlined links, sideways rows, `aria-` misuse, layout shift and
  page weight; `dev/known_issues.json` lists handed-off findings. `docs/CHECKS.md` holds the 18 rules learned.
  Version tag 2026111812.

## November 18, 2026 — Space weather data job; outside clock complete

- New data job **Space weather data** (`space-weather-data.yml`, 12:37 and 00:37 UTC daily): the Space Weather page's
  stand-in copy (`space-weather/data/latest.json`, from NASA CCMC's DONKI and iSWA) and, weekly by its age, the monthly
  record since 2010 (`archive.json`). The page reads the services live; the job only keeps the copy for when NASA
  cannot be reached.
- The outside clock has 17 timers: Orbit data, Exoplanets data and Space weather data added.
- First run of Space weather data by hand: `latest.json` (31 flares, 145 solar wind points) and `archive.json` (200
  months from April 2010). DONKI's early years are uneven (M-class flares complete from 2014, C-class from 2021); noted
  for the Space Weather chat in `docs/ROADMAP.md` (5b).

## November 18, 2026 — Every description of the site brought up to date; the checks procedure

- `CLAUDE.md`'s table now lists every project and tool (it had only the three projects), with its section, folder and
  live date, and the site pages that are not projects. The About page names and links the Orbit & Space Watch tools;
  the home page's description, its opening line and the app description (`site.webmanifest`) no longer speak of three
  projects; `docs/CLAUDE-PROJECT-SETUP.md` carries the project's current instructions and chats.
- `docs/CHECKS.md` (new): the step-by-step procedure for every repo-wide or site-wide check, with the table of every
  place that describes the site; a standing rule in `CLAUDE.md`.
- `dev/check_docs.py` now also checks CLAUDE.md, the About page, the home page and app descriptions, the project
  setup text, the links from the home and Space Watch pages, the Back-button names, every project's README in the
  Project Record and the links between documents.
- `dev/check_pages.py` (new in the repository): the browser check of every page and view at every width.
- Fixes it found: long source names ran off a 320 px phone on the data-collection and control-room pages (the chips
  wrap now); an Orbit Watch axis title ran off narrow charts. Version tag 2026111810.

## November 18, 2026 — links in reports

- New standing rule in `CLAUDE.md`: every report of finished work ends with links to the live pages added, updated or
  fixed, and GitHub links for changes that are not on a page.

## November 18, 2026 — Image Explorer: astronaut-photo key in use

- NASA sent the free Photos Database API key; it is the repository secret `EOL_API_KEY`. The first run found no photo
  of the last 90 days cataloged yet and stopped; `fetch_astronaut_photos.py` now treats "no records" as none found,
  tries the last 365 days, and adds the public Latest ISS Imagery set when fewer than 60 cataloged photos are found.

## November 18, 2026 — Orbit Watch: the globe laid out like the solar system map

- **What's in orbit** now follows the Asteroid Tracker's solar system map: the globe in a map card, with the time (UTC,
  with a "live" mark) and a "Find a satellite" box over it, zoom and full-screen buttons, and rows of controls under
  it: View (from above, tilted, side on), Out to (low orbit, navigation satellites, geostationary), time (an hour back
  or forward, Play and Pause, Now, speeds from real time to an hour a second), Share this view, the kinds shown, and
  eight well-known satellites (the space stations, Hubble, Landsat 9, Sentinel-2C, Galileo, GOES 19, Meteosat-12).
- Pointing at a dot shows its name, kind, height and lap time in a tooltip; tapping it fills the Selected card beside
  the globe (live height and speed, orbit, catalogue number, owner, launch date, a description for the well-known
  ones) with **Follow it**, which keeps the camera over the object as it moves. The space stations and Hubble are
  always labelled. A legend beside the globe gives the count of each kind.
- Between the background worker's answers, dots now move round a circular arc instead of a straight line, so they stay
  on their orbits at every speed (at an hour a second, the space station's height stays within a few kilometres).
- The map-card rules (asteroid-tracker/tracker.css) are repeated in `orbit-watch/orbit.css`; version tags raised to
  2026111809.

## November 18, 2026 — Project tab bars in Space Weather's form

- Every project tab bar now has the form of Space Weather's "On this page" bar, made a shared part of the theme
  (`.tabs.bar`): it stays under the top bar while the page scrolls, on the top bar's background; on phones it is one
  row that scrolls sideways with the edge fade and keeps the current tab in view. Space Weather's bar uses the same
  rule (its own copy was removed from `space-weather/spaceweather.css`). On Mars Data's charts page, whose section
  menu already stays under the top bar, the project bar scrolls away. `dev/check_styles.py` requires the bar form.
  Version tag raised to 2026111808.

## November 18, 2026 — Orbit Watch and Exoplanets data jobs

- New data job **Orbit data** (`orbit-data.yml`, 11:13 and 23:13 UTC daily): `orbit-watch/fetch_orbits.py` writes
  `orbit-watch/data/` from CelesTrak (elements in CSV, the satellite catalogue, SOCRATES Plus), one source each; a check
  step puts back any file below the hand-off's minimums. Its times sit at least five hours from Spacecraft data's,
  which also reads CelesTrak's active list.
- New data job **Exoplanets data** (`exoplanets-data.yml`, 11:43 UTC Tuesdays and Wednesdays): the weekly refresh of
  `exoplanets/data/planets.json` and `summary.json` from the NASA Exoplanet Archive. The measurements stay a
  by-hand build (`exoplanets-build.yml`).
- Review task every 90 days for `orbit-watch/facts.json` (NASA's and ESA's figures, copied by hand).
- `dev/datajob.py`: a source whose step was cancelled (the job's time limit) is recorded as failed, with a note,
  instead of keeping its previous state.
- Hand-off to the Image Explorer chat for the spacecraft script's CelesTrak download (stop at the first timeout,
  one shared download, the CSV format).

## November 18, 2026 — counting numbers, loading shimmer, notices and pointer glow

- `shared/motion.js`: stat numbers count up from zero the first time they show (0.9 s, keeping decimals, sign and
  commas; live changes afterwards show as they are), and a soft brass glow follows the pointer over cards and
  panels on computers. Same pages as the reading progress line; nothing moves for visitors who ask for less motion.
- Loading states show three shimmering lines instead of the spinner (`.loading`, every page).
- New `toast(text)`: a small notice at the bottom left. Space Weather shows "Updated 13:20" after its timed refresh
  when the page head's Reload button is off screen, or says when NASA could not be reached.
- Ideas for the look and feel listed in the roadmap for the General chat. Version tag raised to 2026111807.

## November 18, 2026 — Reload buttons, project tab bars, a site-wide formatting review and the documents check

- **Reload buttons** (new shared component, mock-up approved Nov 18, 2026; `shared/reload.js`, `.reload` in
  `shared/theme.css`, Section 10 of the component page): a small round button at the end of a page head's "Readings
  to …" line reloads all of the page's data without reloading the page; a smaller one beside a panel's title reloads
  that panel. The circular-arrow icon spins and the button is disabled while loading; then "Updated hh:mm" or
  "Couldn't reload, try again". Clicks within 30 seconds of a reload (10 after a failure) are ignored. Space Weather
  has them: one for the whole page, and one each on the SDO and SOHO pictures, the events timeline, the solar wind
  charts, Kp and NOAA's aurora map; a reloaded picture is fetched fresh rather than from the browser's copy.
- **Project tab bars:** every page of the Asteroid Tracker, Image Explorer, Mars Data, Orbit Watch and Exoplanets has
  its project's tab bar after the page head, Overview first (the Asteroid Tracker's and Image Explorer's overviews,
  Mars Data and Orbit Watch had none; the tracker, map, Within reach, asteroid and explorer pages lacked Overview).
  The kickers follow one form ("Project 1 · Asteroid Tracker", "Orbit & Space Watch · Orbit Watch").
- **Formatting fixes found by checking every page at 320, 390, 768 and 1280 px:** Space Weather and Planetary Maps were
  10 px wider than a 320 px phone (one-column layouts in `shared/theme.css` now shrink to fit); Sky Finder's footer
  squeezed five columns into its narrow page on a computer (the footer's layout now follows its own width); the Mars
  dust-storm label and two Exoplanets axis titles ran off narrow charts; "JPL's page" links on Within reach were 25 px
  tall on phones (now a 40 px tap area).
- **Project-wide documents:** the README and the Project Record's front page now list all nine live projects and
  tools (they still named three, and called Mars Data and Orbit & Space Watch planned); the record's cover reads the
  projects from `shared/footer.js` and its Parts follow the site's order; the roadmap's lost "3. Mars Data" heading
  is back, finished items are removed, and stray lines fixed.
- **New checks after every push:** `dev/check_docs.py` (every live project in the README and the record's front
  page; the roadmap's shape) and, in `dev/check_styles.py`, every `?v=` version tag in pages and scripts and the
  project tab bars. Version tag raised to 2026111806.

## November 18, 2026 — reading progress and motion on every page

- New `shared/motion.js`, loaded by `shared/footer.js` on every page: a brass reading-progress line along the foot of
  the top bar, a round Back to the top button whose ring fills as the page is read, one brass underline that glides
  between tabs on every row of tabs, and sections that rise gently into view the first time they show. Left out of
  the legal, professional and technical pages and Sky Finder; none of it moves for visitors who ask for less motion.
  Components recorded in `docs/DESIGN.md` and on the component page; note for every chat in `docs/handoffs/`.
  Version tag raised to 2026111805.

## November 18, 2026 — Image Explorer: subtitles checked on the live site

- Subtitles checked live on "Artemis Origins" (`.srt`), "Mars Sample Return Media Reel" (`.vtt`) and "How's the
  Weather on Mars" (`.srt`); the viewer attached 28 and 46 cues. The polar-night sea-ice layer's colour key shows
  on the live site (−50 to 40 °C, with NASA's Night, Land, Ocean and Cloud classes). The astronaut-photo key item moved to the end of the Image Explorer list (followed up with
  NASA Nov 18, 2026).

## November 18, 2026 — The outside clock

- The data jobs are started on time by 11 free timers at cron-job.org, one per cron time, through GitHub's API
  (`workflow_dispatch`, a fine-grained token limited to this repository's Actions, expiring Nov 17, 2027). The first
  timer started Spacecraft data at 05:23:10 UTC on Nov 18, 2026. GitHub's own schedule stays as the backup.
- `dev/data_jobs.json` records the clock (`set_up`, `token_expires`, `timers`); the daily health check lists the
  token 30 days before it expires and reports a problem once it has.
- `docs/DATA-UPDATES.md`: a section on the outside clock (how it works, renewing the token, adding a timer).

## November 18, 2026 — Space Weather: "On this page" links

- Space Weather has a row of links under its heading (the shared tabs) to each section: Now, The Sun, Events,
  Heading for Earth, Solar wind, Kp, Aurora, Who feels it, Rules. The section in view is marked, each section stops
  below the top bar, and scrolling is smooth unless the visitor prefers reduced motion. The row stays under the top
  bar while the page scrolls; on phones it is one row that scrolls sideways and keeps the current link in view.
  Version tag raised to 2026111804.


## November 18, 2026 — Mars Data: Perseverance in more charts; the 2018 dust storm

- **The 2018 dust storm** (`mars-data/charts/#dust`, "Dust storm" in the section menu): Mars Year 34 against the same
  season in Curiosity's other Mars Years (shaded range and dashed average, each year averaged over 5° of season), in
  three charts: midday ultraviolet (below 1 W/m² at the height of the storm, under a twentieth of the usual 22), daily
  highs and lows (afternoons about 25 °C colder, nights about 8 °C warmer, the day's swing roughly halved) and the
  daily pressure swing (about 125–130 Pa against the usual 80–95). A dashed line marks sol 2075 (June 8, 2018), when the
  sunlight at Gale began to fall. The storm's dates in the introduction are NASA's (first seen May 30, 2018; global by
  June 20); every figure in the captions comes from the cleaned data.
- **Humidity at night at two sites** (in "Two craters"): Gale and Jezero, one line per Mars Year (the median of each
  10° of season, at least 5 nights). Only sols whose highest humidity came at night (20:00 to 08:00 local time) are
  used: Perseverance measures about every second hour, and on sols with no night hour measured the day's highest value
  is a dry daytime reading (135 such sols). The same rule now applies to Curiosity's "Humidity at night" chart (4
  sols). The page reads Perseverance's per-sol file (`data/meda/sols.csv`), which has the hour of each maximum; no
  data file changed.
- **The rovers' climbs** (in "The whole mission"): Perseverance's height beside Curiosity's, by sol since each landing.
- "What the record shows" links the dust storm section and notes the two craters' opposite humid seasons. The home
  page's Explore cards: six chart cards (with "The 2018 dust storm"), then "What the record shows" and "How the data is
  made" in a row of two.
- The value box on the humidity comparison picks the nearest point in both directions, so each line can be reached.
- If the summary data cannot be loaded, every part that needs it is hidden (the selector still named the page's
  earlier layout); if Perseverance's per-sol file cannot be loaded, the humidity comparison says so.
- `mars.css`: links to `#dust` stop below the section menu. Version tag raised to 2026111802.
## November 17, 2026 — Image Explorer: subtitles for NASA's videos

- A NASA video with a subtitle file (`.vtt` or `.srt`, listed with its other files) now plays with subtitles that can
  be turned on in the player: the page reads NASA's file, makes it WebVTT and attaches its own copy (a player cannot
  attach a file from another site, but the page can read it). A file that cannot be read is skipped. Tested with
  stand-in NASA files at 375 and 1280 px: two cues read from an `.srt`, the note under the video says so, and a video
  without a subtitle file shows none.

## November 17, 2026 — Image Explorer: sea ice through the polar night

- In the Arctic and Antarctic views, Sea ice now shows the ice in each pole's dark season: from October to March in
  the Arctic and from April to September around Antarctica it uses the ice's surface temperature from NOAA-21's night
  passes (`VIIRS_NOAA21_Ice_Surface_Temp_Night`, a heat camera, from Feb 10, 2023), with its colour key; the rest of
  the year, and for earlier dates, the daylight MODIS layer as before. On Nov 16, 2026 the new layer covered 17.7% of
  the Arctic view against 0.2% for the daylight one. The polar views' note says so. GIBS lists no newer microwave
  sea-ice layer (checked Nov 17, 2026).

## November 17, 2026 — Image Explorer: picture ranking, third round; reduced motion checked

- **Ranking:** the good points still count up to 4 when the main results are sorted (so the libraries take turns within
  a tie), but the people and event words now always count (`rankOf` in `app.js`). For "comet", "Comet Scientists Honor
  Colleagues" left the top five; 19 of the other 21 test searches keep the same top five, and for "space shuttle" and
  "apollo 11" one launch or preparation picture moved below the fifth place.
- **Reduced motion** checked in phone emulation (375 px, touch): with it set, the globe does not turn by itself and a
  zoom jumps at once; without it, it turns and moves smoothly.

## November 17, 2026 — Image Explorer: links to the Moon and Mars maps

- Under the globe, a "Moon and Mars maps" row opens Planetary Maps directly: the Moon's and Mars's globes, the Apollo
  11 site, the Moon's south pole, and Jezero and Gale craters (`../planet-maps/#moon-globe`, `#mars-globe`,
  `#moon-apollo11`, `#moon-south`, `#mars-jezero`, `#mars-gale`). Built from shared components only (a label, `.lbl`,
  over a quick-pick chip row, `.popular`, with chip links), the same pattern as the chip rows under the searches;
  nothing on the page linked to other tools from the globe before. Checked at 320 to 1440 px: the row scrolls
  sideways on phones, links are 40 px tall there, and each link opens its view or its place's card.


## November 18, 2026 — Mars Data: links to Planetary Maps

- The "Air pressure at two sites" chart (`mars-data/charts/#craters`) ends with "Gale Crater on the map" and
  "Jezero Crater on the map" (`planet-maps/#mars-gale`, `#mars-jezero`), which open Mars with that crater's card, its
  ESA Mars Express picture and the zoom to the rover; Planetary Maps already links back to the chart. The caption and
  the two buttons share the panel's foot as a callout.
- On the Mars Data home page, "Gale Crater" and "Jezero Crater" under the Curiosity and Perseverance figures link to the
  same places.
- `shared/theme.css`: links in the notes under a figure (`.stat .note a`, `.tile .note a`) get the 40 px tap area on
  phones, as links in kickers and asides already do. Version tag raised to 2026111801.
## November 17, 2026 — Planetary Maps data jobs

- New data job **Rover routes** (`rover-routes.yml`, 08:29 and 20:59 UTC daily): `planet-maps/fetch_routes.py` writes
  `planet-maps/data/routes.json` from NASA/JPL's "Where is the rover?" files, one source per rover (Curiosity,
  Perseverance), with "not found" and "check failed" lines kept as notes. Status file `rover-routes.json`.
- **Place and map lists** (`build-places.yml`) also rebuilds the Moon and Mars place names
  (`planet-maps/tools/build_names.py`, `names-mars.json` and `names-moon.json`) each quarter, as its own part; a run
  by hand can rebuild only those ("names only").
- `planet-maps/data/`, `exoplanets/data/` and `orbit-watch/data/` added to the Project Record's `paths-ignore`.

## November 17, 2026 — Planetary Maps: links to a place

- A link can open a place on Planetary Maps with its card: `planet-maps/#mars-gale`, `#mars-jezero`, `#moon-apollo11`
  (the place's `id` in `places.json`), for the links from Mars Data and the Image Explorer.

## November 17, 2026 — Control room: technical detail and reports

- The control room (`control-room/`) adds **Jobs in detail** (each job's workflow file, cron times in UTC, limits,
  latest run and links to the workflow, its runs, the status file, data and scripts), **The system** (repository,
  runners and minutes used, what starts the jobs, the data-job standard, the health check, GitHub's request limit)
  and **Where everything lives** (links on GitHub and to the rules and records).
- Plain-text reports for the Data updates chat: **Copy report** for one job, **Copy for the chat** for the problems
  found (now with each failed step of a failed run, read from GitHub), **Copy full report** for every job. Problem
  times are in UTC.
- `dev/data_jobs.json`: each job lists its `data` folders and `scripts`.
## November 17, 2026 — Planetary Maps: ESA pictures and the live check

- **ESA Mars Express pictures** in the Jezero and Gale cards, loaded from ESA's picture server with ESA's credit and
  licence (Jezero: ESA/DLR/FU Berlin, CC BY-SA 3.0 IGO; Gale: ESA/DLR/FU Berlin (G. Neukum), ESA Standard Licence).
  The Privacy page lists media.esa.int; `CREDITS.md`, the Credits page and DATA-SOURCES.md list both pictures.
- **Checked on the live site with NASA's real tiles:** the Map, North and South views of both worlds draw NASA's
  pictures; the Moon globe loads its picture; the close-ups at Apollo 11 and 17, Jezero (HiRISE and CTX) and Gale
  serve real tiles at the places marked.

## November 17, 2026 — Exoplanets

- **Exoplanets is live** (`exoplanets/`), built from the approved mock-up: an overview (the counts; six ways to find
  a planet; the transit method step by step with real TESS and Kepler light curves of HD 209458 b, Kepler-10 b and
  TOI-700 d; "Make a transit"; "Which formula to use when", each rule with a real example; mass against year length
  and planets confirmed each year, by method; the nearest planets about Earth's size in the habitable zone), How they
  are found (51 Pegasi's published velocities with the wobble fitted and the minimum mass worked from it; the
  microlensing event OGLE-2005-BLG-390 and its planet's blip; direct imaging, astrometry and timing with their rules
  and planets) and Every planet (all 6,470 confirmed planets, with filters, and a page for each with its system to
  scale and the sums behind its habitable-zone verdict).
- The habitable zone under two rules (decided Nov 17, 2026): NASA's, from the NASA Exoplanet Exploration Program's
  Habitable Worlds Observatory target list (0.95 to 1.67 au for a Sun-like star, scaled by √L), and one that allows
  for the star's temperature, Kopparapu et al. (2013, 2014).
- Data from the NASA Exoplanet Archive and MAST, copied by `exoplanets/fetch_planets.py` and
  `exoplanets/tools/build_series.py` through a hand-run workflow, `exoplanets-build.yml`; radii the archive estimates
  from a mass are marked as estimates. Hand-off for a weekly job to the Data updates chat.
- Sources recorded in `docs/DATA-SOURCES.md`, with Gaia and CHEOPS approved for later; Credits, `CREDITS.md`, Privacy
  and Terms (Gaia's CC BY-NC 3.0 IGO) updated. The footer, Back names, the Space Watch page and the home page list
  Exoplanets. Version tags raised to `2026111713`.

## November 17, 2026 — the control room is live

- `control-room/` (unlisted, `noindex`), built from the approved mock-up: needs attention with a ready-made message
  and a "Copy for the chat" button; the last 7 days (runs, successes, the median delay of GitHub's timer, 7 h 15 min
  on its first day, and of the outside clock once it runs, data commits); every job and source with monthly due
  dates; the latest runs, scheduled against started; recent data saves; refusals, notes and broken links; what is
  coming up. Tested with GitHub's real lists, a failed run, an open health issue and GitHub out of reach, at 320 to
  1440 px. The mock-up files were replaced by the page.
- `shared/datastatus.js` also returns the runs in view and `dev/data_jobs.json`; `dev/data_jobs.json` has a `clock`
  entry for the outside clock (empty until it is set up). The Privacy page names the control room's two extra GitHub
  lists. Links in table cells are 40 px tall on phones (shared rule). Version tag raised to 2026111712.

## November 17, 2026 — Orbit Watch

- New tool `orbit-watch/`, approved from a plan and mock-ups: a home page with NASA's Satellite Box Score and ESA's
  space environment figures (`facts.json`, copied by hand with their dates) and why the two totals differ.
- **What's in orbit** (`tracker.html`): the shared globe (`shared/globe.js`) with every object of
  `data/objects.json` moving in real time (SGP4 by satellite.js in a background worker, `propagate.js`), coloured by
  kind, with switches for the working satellites, the mega-constellations and the Fengyun-1C, Cosmos 2251 and
  Iridium 33 debris clouds; search by name or number; a card with the selected object's orbit; speeds from paused to
  ×600; the Earth turned and shaded for the time shown. Below: every catalogued object by height (50 km bands) and by
  region.
- **Close calls and collisions** (`collisions.html`): the 15 closest and the 15 most likely predicted passes of the
  next seven days (CelesTrak SOCRATES Plus), each replayable on the globe; a collision calculator on the NASA standard
  breakup model, with its three rules and the 2009 Iridium 33 and Cosmos 2251 example; a teaching model of the
  Kessler syndrome; the biggest breakups so far.
- **Cleaning up** (`cleanup.html`): how long junk stays up at each height (NASA), four ways to clean up, six missions
  (RemoveDEBRIS, ELSA-d, ADRAS-J, ADRAS-J2, ClearSpace-1, NASA's Orbital Debris Program Office), why it matters.
- New script `orbit-watch/fetch_orbits.py` (CelesTrak elements as CSV, the satellite catalogue, SOCRATES Plus); the
  scheduled job is handed to the Data updates chat (`docs/handoffs/2026-11-17 - orbit watch - data jobs.md`). Until
  its first run the pages show their "not copied yet" states.
- Sources recorded in `docs/DATA-SOURCES.md` (CelesTrak's OMM elements, satellite catalogue and SOCRATES Plus; NASA
  Orbital Debris Program Office; ESA Space Debris Office); Credits and the Privacy page updated. The footer's site map
  and Back names list the four pages; the Space Watch page's and the home page's Orbit Watch cards open the tool.
  New style sheet `orbit-watch/orbit.css`, added to the version-tag check; version tags raised to 2026111711.

## November 17, 2026 — Planetary Maps: globes, the poles and more places

- **Four views** on Planetary Maps: Map, **Globe** (the Moon and Mars on the shared three.js globe, sharper as you come
  close, with the places and the rovers marked) and **North** and **South** (looking straight down on each pole, out to
  65°, from the same NASA Trek tiles reprojected in the browser). The view is kept in the address (`#moon-south`,
  `#mars-globe` …).
- **18 more places, 52 in all:** the Moon's polar craters (Cabeus, Haworth, Faustini, Amundsen, Malapert, Peary,
  Hermite), Mons Mouton, Odysseus, Chang'e 3, Luna 9 and Lunokhod 1; on Mars Gusev, Endeavour, Korolev, both polar
  caps and Utopia Planitia. Positions from NASA Trek's IAU names.
- Not added: the Artemis landing regions (NASA's list has changed since Trek's layer; DATA-SOURCES.md).
- The Credits page and `CREDITS.md` list three.js and proj4js for Planetary Maps. Version tags raised to `2026111710`.

## November 17, 2026 — Space Weather

- **Space Weather is live** (`space-weather/`), built from the approved mock-up: right now (solar wind speed, density
  and Bz, Kp, the strongest flare in 24 hours, with a headline and words from written rules), the Sun's latest
  pictures (SDO in five wavelengths; the SOHO coronagraph, ESA and NASA), the last 7, 30 or 60 days of flares, CMEs and
  storms on one timeline with a list, what is heading for Earth (NASA's WSA–ENLIL runs, NOAA's Kp forecast, particle
  events), the solar wind and Kp charts, the aurora chance for the visitor's place with NOAA's aurora map, who feels
  space weather, and five rules. Read live in the browser, refreshed every 5 to 15 minutes while open.
- DONKI moved to `ccmc.gsfc.nasa.gov/DONKI-API/get/` on Sep 30, 2026, and `api.nasa.gov/DONKI` answers 404; recorded in
  `docs/DATA-SOURCES.md` with every Space Weather source. `shared/nasa.js` gained `nasaOpenGet` for NASA's keyless DONKI
  and iSWA services.
- New shared component, the level scale (`.levels`), on the component page and in `docs/DESIGN.md`.
- The footer, Back names, the section page and the home page list Space Weather; Credits and Privacy updated (NASA
  CCMC, IMAP, SDO, SOHO, GFZ, NOAA SWPC and NCEI). `space-weather/fetch_space_weather.py` and a hand-off for the Data
  updates chat (fallback copy and monthly record). Version tag raised to 2026111709.

## November 17, 2026 — control room mock-up; footer fits phones again

- Mock-up of the control room for approval (`control-room/mockup.html`, sample data, unlisted and `noindex`): what
  needs attention with a "Copy for the chat" message, the last 7 days at a glance, every job and source, scheduled
  against started times (GitHub timer against the outside clock), recent saves and refusals, and what is coming up.
  Built from the shared components only; checked at 320 to 1440 px.
- Every page was wider than a phone's screen (498 px at 375) since the site-map footer: the live data line, which
  does not wrap, set the width of the footer's single column. The column is now `minmax(0, 1fr)` and the line wraps
  on phones. Version tag raised to 2026111708.

## November 17, 2026 — "Within reach" data updated monthly

- `asteroid-data.yml` has a second job, `reach`, which runs `asteroid-tracker/fetch_reach.py` (NASA/JPL NHATS launch
  windows and SBDB physical data, about 40 minutes) after the daily job has saved, so the daily data never waits. It
  runs when either part's last run is 28 days old or more, 3 days after a part failed, or when started by hand
  ("reach"); hitting JPL's request limit is not a failure. It saves `reach.json` and `phys.json` with the standard
  last step.
- Sources on a longer cycle: `every_days`, `retry_days` and `max_age_days` in `dev/data_jobs.json`; `dev/datajob.py`
  records their `last_run` and `last_ok` and answers `--due`; the daily health check reports one not updated within
  `max_age_days` (45 for both parts). Rules in `docs/DATA-UPDATES.md` (standard, point 10).
- The status board on How the data is collected shows the two parts as "Launch windows (monthly)" and "Physical data
  (monthly)".

## November 17, 2026 — Planetary Maps

- **Planetary Maps is live** (`planet-maps/`), built from the approved mock-up on the shared flat map: the Moon and
  Mars on NASA's Solar System Treks tiles, from the whole world down to 25 cm a pixel at Jezero and about 0.5 m at
  five Apollo sites. Maps: photo and height for both, and Mars height sharpened with ESA Mars Express data. 34 places
  written by hand (every landing site, craters, volcanoes, valleys), each with a short explanation and facts;
  positions checked against NASA Trek's IAU feature names. The rovers' routes from a daily copy, search by name or
  coordinates, a grid, a scale bar in each body's own size, and "How these maps were made" with four rules for a
  map's sharpness.
- **Data jobs prepared:** `planet-maps/fetch_routes.py` (the rovers' routes) and `planet-maps/tools/build_names.py`
  (every official feature name), for the Data updates chat (hand-off updated).
- **Site:** the page is listed in the site-map footer and named for the Back button; its cards on the home page and
  Space Watch open it; the Privacy page lists trek.nasa.gov; `CREDITS.md` and the Credits page list Trek, the rovers'
  routes, the IAU names and ESA's Mars Express HRSC. Version tags raised to `2026111707`. The mock-up was removed.

## November 17, 2026 — shared map and globe

- The Image Explorer's map set-up and globe moved into `shared/` for Planetary Maps and Orbit Watch:
  `shared/globe.js` (scene, camera moves, a body's picture from tiles, its sharper close up, the Earth's night side)
  and `shared/flatmap.js` (equirectangular and polar tile grids, views, frame fitting, black-gap clearing, the
  latitude grid). OpenLayers, proj4js and three.js moved from `image-explorer/vendor/` to `shared/vendor/`.
- The Image Explorer runs on them unchanged: old and new compared pixel by pixel at 375 and 1280 px (Earth map in the
  world, Arctic and grid views; the globe at the start, zoomed in and turned with the keys; the picture library),
  with no difference. How to use them: `docs/PROJECT-NOTES.md`, "Shared map and globe".

## November 17, 2026 — Asteroid Tracker: "Within reach", the mining view

- Developer testing passed the same evening (the page and the asteroid pages' new section).
- New page `asteroid-tracker/mining.html`, a tab in the tracker and a card on its home page, approved from a mock-up:
  every near-Earth asteroid NASA/JPL's NHATS study finds reachable for a round trip from Earth orbit (7,219), cheapest
  first, with its measured spectral type where JPL's Small-Body Database has one, filters by material, size and
  delta-v, the rules for reading it, the maths (the rocket equation, mass from size) and four real missions
  (OSIRIS-REx, Hayabusa2, Psyche, Hera).
- Every asteroid page gains "Could we go there, and mine it?": a verdict worked out by four written rules, the round
  trip next to the Moon's orbit and surface, launch windows with the four burns, what it is likely made of, size,
  mass and spin. The mining verdict is always "not realistic today".
- New script `asteroid-tracker/fetch_reach.py` and data files `reach.json` and `phys.json`, built once from JPL's
  replies; the monthly step is handed to the Data updates chat. Sources recorded in `docs/DATA-SOURCES.md`; Credits
  updated; the footer's site map and Back names list the page. Version tags raised to 2026111706.

## November 17, 2026 — Planetary Maps: sources and mock-up

- **Planetary Maps (`planet-maps/`), sources checked and recorded** in `docs/DATA-SOURCES.md`: NASA's Moon Trek and Mars
  Trek map tiles (LRO photo and height, Apollo-site close-ups; Viking photo, MOLA height, MOLA with ESA Mars Express
  HRSC heights, HiRISE and CTX close-ups of Jezero and Gale), the rovers' routes from NASA/JPL, and the IAU place
  names. The 5 m CTX mosaic of all of Mars is not used.
- **Mock-up for approval,** `planet-maps/mockup.html`: the Moon and Mars on NASA's tiles with sample places and the
  rovers' real routes. Not listed in the site map until the page is built.
- **Hand-off to the Data updates chat:** the rovers' routes daily, the place names built once and then quarterly
  (`docs/handoffs/2026-11-17 - planetary maps - data jobs.md`).

## November 17, 2026 — the site-map footer, the menu and Space Watch

- **A site map at the foot of every page:** the NEDAP mark and name with the live data status; a column for each part
  of the site listing its pages, with the page you are on marked; then the copyright with the legal links, and the
  credit line. On phones each section folds and opens from its heading. Built once, in `shared/footer.js`; a new page
  is listed by adding one line to its list.
- **The menu** gains Space Watch. Every label stays on one line at every width from 320 px: the site's name beside the
  mark shows from 881 px and the Home link from 761 px (the mark goes home).
- **Orbit & Space Watch:** the section page `space-watch/` and a section of four cards on the home page, with new
  illustrations; each tool is marked "In preparation" until it is published. The home page's introduction now
  mentions the tools.
- Image Explorer: a link to another of its tabs (from the footer) now switches to that tab.
- Checked on every page at 320, 390, 768, 1024, 1280 and 1440 px: one footer each, no repeated links, nothing wider
  than the screen, no menu label on two lines, no script errors. Version tags raised to `2026111705`.

## November 17, 2026 — Orbit & Space Watch planned

- A new section of the site was planned and approved: Orbit Watch, Space Weather, Exoplanets and Planetary Maps, each in
  its own folder and chat, a section page at `space-watch/`, and an asteroid mining view in the Asteroid Tracker. The
  decisions (folders, sources beyond NASA and ESA, what each reuses) are in `docs/PROJECT-NOTES.md`; the roadmap has
  a section for each piece; a handoff tells every chat. Nothing is built yet.

## November 17, 2026 — roadmap: space weather timing flagged

- Roadmap section 4: an important item for Space Weather. GitHub starts scheduled runs 4 to 10 hours late, too late
  for data that changes within hours, so reading the source in the visitor's browser (with a scheduled fallback copy)
  is to be checked before any Space Weather data job is built.

## November 17, 2026 — Image Explorer: picture-library ranking, second round

From the developer's review of 23 test searches (`scoreOf` in `image-explorer/app.js`):

- **The words searched count:** +2 when a picture's title holds every word searched (plurals included: "rover" finds
  "rovers", "galaxy" finds "galaxies"), −3 when neither its title nor its keywords hold any. A mission button's own
  phrasings skip this test.
- **ESA's bonus** lowered from +2 to +1 (its archives also return loosely matched pictures).
- **Space Shuttle frames taken in orbit** (`sts…`) +2, like Apollo and Space Station frames.
- **"Honor", "anniversary" and "memorial"** count as people and events.
- Before and after, on the same results: off-topic pictures left the top five for "pluto" (the Ring Nebula),
  "hurricane" and "volcano" (galaxies and nebulas), "earth from space", "moon", "sun", "galaxy" and "space shuttle";
  "apollo 11", "artemis", "iss", "iceland" and "hubble" are unchanged.

## November 17, 2026 — Sky Finder after the redesign

- Sky Finder checked on phone-sized screens (320, 375, 390 and 430 px) after the Nov 13 redesign and the Nov 17
  logo: the app, its camera view, the how-to page and the footer's NEDAP mark (20 px, at the start of the copyright)
  show correctly, with nothing wider than the screen.
- Fixed: after a first visit, Sky Finder opened offline without its asteroid list and space stations, because the
  data files were saved only when fetched by a page the offline copy already controlled. The offline copy
  (`sky-finder-2026111703`) now also saves tonight's sky data, the space stations' orbits and the town list when it
  is first installed. Checked offline after one visit: the list, tonight's figures, the how-to page, a link with an
  asteroid named and the camera view all open.

## November 17, 2026 — Image Explorer: no longer loads the Asteroid Tracker's style sheet

- `image-explorer/explore.html` no longer loads `asteroid-tracker/tracker.css`. The last parts it used from it, the
  quick picks under a search box (`.searchopts`, `.popular`, `.barlbl`), moved unchanged into `shared/theme.css`
  (both projects use them; listed in `docs/DESIGN.md` and shown on the component page); the Earth map's pointer and
  focus ring are in `image-explorer/explorer.css`. Every element's computed style on the explorer (Earth map, globe,
  picture library) and on the Asteroid Tracker's search and map pages was compared before and after at 320, 375,
  390, 768, 1024, 1280 and 1440 px: no visible difference. Version tags raised to 2026111703.

## November 17, 2026 — Mars Data: "What the record shows"; Privacy page

- "What the record shows" is the first section of the charts page (approved mock-up): six short paragraphs on the
  clearest seasonal and daily patterns (the pressure cycle and how exactly it repeats, the 2018 dust storm in the
  ultraviolet, the daily temperature swing, the warm and cool seasons, humidity before dawn, the two craters and the
  climb), each linked to its chart, with figures from the cleaned record, rounded. "What it shows" is first in the
  section menu; links to `#shows` and `#above` now stop below the menu (`mars.css`; version tag raised to 2026111704). The mock-up
  file is removed.
- The Privacy page says the Mars Data pages read only files on this site (their data copied from NASA's Planetary Data
  System, and ESA's archive once available).

## November 17, 2026 — taller job links on phones, footer arrow, run checks

- How the data is collected: the job names on the status board (20 px tall on phones) and in "What each job collects"
  (27 px) now have a tap area of at least 40 px on phones, without moving the text (the shared phone rule in
  `shared/theme.css`). Checked at 320, 375, 390, 768, 1024, 1280 and 1440 px: nothing runs off the screen, and every
  link outside running text is 40 px or taller on phones.
- The footer's hover arrow, which sits just past the live data line, made every page 1 px wider than a phone's screen
  (a slight sideways scroll). It is left out on touch screens and below 600 px.
- The live status names several jobs as "A, B and C" (it read "A and B and C").
- Roadmap section 4: the first runs of the Astronaut photos backup, Data health and Mars data recorded, and the first
  `data-health` email confirmed.
- Version tag raised to 2026111702.

## November 17, 2026 — developer testing passed

- The developer tested the site-wide redesign (version 2 of the look), the NEDAP logo and the live data status line
  on phone, tablet and computer; all passed. Sky Finder's outdoor test at night remains open.
- The developer's portfolio now uses the patch from `brand/patch/` in this repository (handoff of Nov 17, 2026 done).

## November 17, 2026 — the NEDAP mission patch becomes the logo

- **The mission patch is the project's logo everywhere**, replacing the planet-and-ring emblem: the patch above the
  home and Contact page heads, in the README, on the Project Record cover and on the component page; the mark (no
  lettering) in every page's top bar and on the NEDAP home-screen icon; the small mark in the browser tab and at the
  start of every footer's copyright line.
- **Two changes from the first version:** the ring reads "NEDAP · DATA PROJECTS" instead of "NASA · ESA DATA" (NASA's
  name in a logo suggests endorsement and can't be part of the developer's mark), and the centre symbol is original
  artwork, an irregular asteroid with three craters, in place of a free icon shape.
- **Small sizes:** a mark without lettering for about 32 to 64 px, and a small mark with a solid asteroid for 16 to
  24 px, where the ring lettering and thin lines can't be read.
- **No live text:** the lettering is drawn as outlines from Gelasio (the open-licence twin of Georgia), so the files look
  the same everywhere and in print. `brand/patch/build_patch.py` draws the patch, both marks and the site's copies.
- **Credits:** "© 2026 Malcolm Syme · mcsyme11@gmail.com" stays on everything; the NEDAP name and patch are the
  developer's marks and are excluded from the MIT License (`LICENSE.md`, the Terms and Legal pages, the README and
  the Project Record cover). No ™ or ® sign until a trademark search and legal advice.
- `docs/DESIGN.md` "Logo and icons", `brand/patch/README.md`, the component page and `CLAUDE.md` set out which version
  goes where; a handoff (`docs/handoffs/2026-11-17 - all projects - NEDAP logo.md`) tells every chat. Version tags
  raised to `2026111701`.

## November 17, 2026 — mission patch

- Added `brand/patch/` with the project's mission patch (SVG and a 1024 px PNG with a transparent background), made for
  the developer's portfolio.

## November 15, 2026 — spacecraft job log and notes

- A spacecraft data run after a push on Nov 16, 2026 (04:16 UTC) reached its 30-minute limit and was stopped. Its
  log was empty, because the script's output, passed through `tee`, was held back until the end; the fetch now runs
  with `python3 -u`, so a stopped run shows how far it got.
- `dev/datajob.py` keeps a job's notes from its last complete run when a source was stopped or skipped (that run had
  cleared the spacecraft job's "not found" notes, which were put back).

## November 15, 2026 — spacecraft job runs after a past-missions edit

- `spacecraft-data.yml` now also starts after a change to `spacecraft/past.json`, so an edit to the past missions
  reaches the map straight away; its header lists `routes.json` among the files it writes.
- `docs/DATA-UPDATES.md`: the spacecraft job's row names its four files, including `routes.json`, and the two
  hand-edited files it reads.

## November 15, 2026 — first data health report resolved

The first `data-health` issue (#2) listed four items to review, all on the spacecraft map:

- Chang'e 7 is not in Horizons: added to the known notes in `dev/data_jobs.json`, like Tianwen-2 and TESS.
- MMS: the NASA page moved to `science.nasa.gov/mission/mms/`; Himawari-8: the JMA page moved to
  `jma.go.jp/jma/jma-eng/satellite/himawari89.html`. Both replaced in `spacecraft/catalogue.json`.
- The link check now tries GET after any refusal of HEAD, and reports a link only when GET also answers 404 or 410
  (some sites refuse HEAD for pages that load).
- ESA's Sentinel-6 page answers 404 to the link check even by GET: Sentinel-6B's card now links to NASA's Sentinel-6
  page and ESA's Copernicus page, both confirmed working.

## November 14, 2026 — spacecraft map: past missions, route replay, Earth-orbit fleet, mission filters

Built from the mock-up approved the same day.

- **Past missions** (35, under Show): from Mariner 2 (1962) to Artemis II (2026), including Pioneer 10 and 11,
  Galileo, Cassini, MESSENGER, Rosetta, Dawn, Spirit, Opportunity, Kepler, Spitzer, Gaia, MAVEN and DART. Drawn in grey
  where they rest; each card says how the mission ended.
- **Replay its route:** the whole journey from NASA/JPL Horizons, with play and pause, a slider and speeds from a day
  to a year a second; the planets and the Moon move with the date.
- **Earth-orbit fleet** (under Show): NASA's TDRS 8, 10, 11, 12 and 13, the spare GOES-16 and GOES-17, Metop-B and
  Metop-C and Himawari-8.
- **Mission filter:** big, small, satellites, crewed.
- `fetch_spacecraft.py` writes `data/routes.json`; facts in the new `spacecraft/past.json`. Version tags raised to
  2026111403.
- **Developer testing passed (Nov 15, 2026)** on a computer and a phone.

## November 14, 2026 — app icon and short name (NEDAP)

- **Home-screen icon** for the site: the site's emblem (a planet with its orbit ring) in brass on the same night-sky
  tile as Sky Finder's icon, in every size phones use (`shared/icons/`).
- **Short name NEDAP** (NASA and ESA Data and API Projects) under the icon on a phone's home screen, recorded as the
  project's short name for any abbreviated use.
- Every page outside Sky Finder links the icon and the new `site.webmanifest`; the style check requires them.

## November 14, 2026 — Asteroid Tracker testing

- Developer testing passed for the Asteroid Tracker's home page, the "Visible from here" tab, the spacecraft map and
  Sky Finder indoors (home screen, safety notice, permissions, tonight's figures, grouped list, red light, how-to
  page). Sky Finder's outdoor test is still to do.

## November 14, 2026 — spacecraft map: 18 more craft

- **Added** (100 craft in all): ESCAPADE now shown as its two craft, Blue and Gold; MMX (launched Oct 20, 2026) and
  Chang'e 7 (launched Aug 24, 2026; shown once Horizons lists it); at L1, DSCOVR, SOLAR-1 (formerly SWFO-L1) and
  the Carruthers Geocorona Observatory; around the Moon, ARTEMIS P1 and P2; in Earth orbit, SDO, IRIS, Hinode, MMS,
  THEMIS, TIMED, Pandora, OCO-2, Jason-3 and Sentinel-6B.
- Statuses checked Nov 14, 2026: MAVEN (mission ended June 3, 2026) and Swift (re-entered Nov 4, 2026) are not
  active and are left for the planned past-missions group.

## November 14, 2026 — live data line and status board refined

- The footer's live data line moved onto the credit line's row, opposite "Data courtesy of NASA and ESA", in the
  footer's own quiet type: a light, the state and when the data was last updated ("All data is up to date · updated 12
  min ago"), with an arrow on hover. It replaces the separate bordered pill below the footer, which looked out of
  place. On phones it sits under the credit line.
- Status board: each light now sits on the line of its job's name (it was centred on the whole row), the headline's
  light on the headline, and the lights are smaller and crisper, with a fainter halo; job rows align to the top.
- Version tag raised to 2026111402.

## November 14, 2026 — live data status and How the data is collected

- **Every footer** now ends with a live data line: a status light (green up to date, brass with rings while updating,
  amber late or a source failing, red failed) and one sentence, such as "All data is up to date · newest: spacecraft
  data, 19 min ago", linked to the new page. It refreshes every 3 minutes while the page is open.
- **New page, How the data is collected** (`data-collection/`): a live status board (each job's state, its sources,
  last check, newest data, a countdown to the next run and its latest runs), the figures at a glance, the path from
  the agencies to the page, the day's schedule drawn in the visitor's own time zone, what each job collects, the
  safeguards, and a note that nothing about visitors is collected. Linked from every footer and from About.
- `shared/datastatus.js` works the state out in the browser from `dev/data_jobs.json` (now also holding each job's
  schedule, project and source labels), the jobs' status files and GitHub's public run list (no key; kept 3 minutes in
  the tab). The daily Data health check now also confirms each schedule in `dev/data_jobs.json` matches its workflow.
- New shared components on the component page and in `docs/DESIGN.md`: status light, footer live line, status board,
  source state and run bars (`dev/check_styles.py` protects them).
- Privacy page (first): the GitHub API and the 3-minute session copy; Credits: GitHub Actions run history.
- Sky Finder's offline copy includes `shared/datastatus.js` and reads the status files fresh. Version tag raised to
  2026111401.

## November 14, 2026 — spacecraft links

- Three links on the spacecraft map's cards replaced after the link check reported them gone: ESA's SOHO page (now
  the SOHO mission page), the Japan Meteorological Agency's Himawari page (now its English satellite page) and
  ISRO's NISAR page (now the NISAR mission page). Every other craft in the catalogue was found by its source, apart
  from the three already known (Tianwen-1, Tianwen-2 and TESS).

## November 14, 2026 — Image Explorer: fainter galaxies, globe keyboard, astronaut photos kept

- **Fainter galaxies:** the globe's sky now has every galaxy to magnitude 13 (3,265 sky objects, up from 1,347);
  those fainter than magnitude 12 are drawn smaller and dimmer.
- **Keyboard on the globe:** once the globe is selected, the arrow keys turn it, + and − zoom, Home goes back to the
  start, N and P step through the points in view (nearest the middle first), Enter opens the one shown and Escape
  lets it go. Listed in "How to read this".
- **Astronaut photos build up:** `fetch_astronaut_photos.py` adds each run's photos to those already saved (one a day
  for each 1° square, up to a year and 2,000 photos); a photo later cataloged moves to its centre point. A run that
  reads no photos keeps the saved file. The data file's format and the job's schedule are unchanged.
- **Developer testing passed (Nov 14, 2026):** everything added to the Image Explorer from Nov 10 to Nov 14, on a
  computer and a phone.

## November 14, 2026 — automatic data updates on one standard

Every data job now follows one standard, set out in `docs/DATA-UPDATES.md`, and a daily health check reports any job
or source that stops.

- **Last step for every data job:** `dev/datajob.py` checks each changed data file before it is saved (JSON reads, CSV
  has rows, nothing emptied, no large file shrunk to under a fifth, no folder half emptied; a refused file is put back
  to its previous version), writes the job's status file in `shared/data/status/` (each source's state and since
  when, notes from the log) and commits with the job's standard message, retrying the push up to five times.
- **Data health:** a new daily job (`data-health.yml`, `dev/data_health.py`, the list in `dev/data_jobs.json`)
  reports workflows switched off, jobs without a recent successful run, failed runs, sources failing past their grace
  time, new "not found" notes, the spacecraft catalogue's broken links and due reviews (the spacecraft catalogue every
  90 days, the data sources every 180), in one GitHub issue labelled `data-health`, emailed when its list changes and
  closed when it is empty.
- **Asteroid data, Spacecraft data, Mars data:** a step per source, the new last step; the Mars job's failure issue
  replaced by the health check (its new-data issue stays).
- **Astronaut photos:** a second daily run (19:11 UTC), the previous file kept when the photos cannot be read, the
  push retried.
- **Place and map lists** (formerly "Build smaller places", `build-places.yml`): runs four times a year (January,
  April, July and October 2) instead of by hand only, and now also rebuilds the globe's places and the Natural Earth
  lists (natural features, map lines, countries and names); each part's files go back to their previous versions if
  that part fails.
- **Spacecraft links:** checked when the last check is 20 hours old or more (and after a catalogue change), instead
  of only on a run starting before 12:00 UTC, which GitHub's late starts had skipped since Nov 12.
- GitHub's own actions moved to their current versions (`checkout@v6`, `setup-python@v6`, `setup-node@v6`), ahead of
  the end of Node.js 20 on GitHub's runners.
- The Project Record is not rebuilt for status files (`shared/data/**`); `docs/DATA-UPDATES.md` is a new Part,
  "Data Updates". Watching the run logs by hand is gone from the roadmap; the remaining data to-dos are in its new
  section 4.

## November 13, 2026 — Sky Finder reworked

Sky Finder rebuilt on the shared components (version 2 of the look) and the site's legal structure.

- **Legal:** the short site footer and a detailed data-credit line on both pages, with a link to Credits; the
  first-use notice links the Sky Finder sections of the Terms and Privacy pages and the Legal page; the how-to page
  ends with the same links. The how-to page's credit line now holds only credits.
- **Home:** the place in a control box with a full-width "Use my location" button, a town search with a Clear button
  and a message when no town matches; a strip of tonight's figures (when it gets dark, how much of the Moon is lit,
  how many asteroids are up tonight); asteroids grouped as Tonight, Coming nights and Not up at night from here; each
  row shows what is needed to see it next to the name and an arrow into the camera view; shared notices for errors;
  a link to all passes in the Asteroid Tracker.
- **First-use notice:** shared list and buttons, the focus kept inside it, closed by Escape or a tap outside.
- **Camera view:** a row of names (the brightest asteroids, the Moon, the planets and the space stations that are up)
  to switch target without leaving the view, with the home list following the choice; the Calibrate button shows a
  green dot once calibrated and an amber one before; the calibration sheet puts the choices and the Done button first
  and no longer covers the circle on small phones; the off-screen arrow keeps clear of the sheets.
- **How-to page:** shared page head, sections, segmented iPhone/Android switch (arrow keys work), numbered steps,
  the "what you need" rules as a glossary with a worked example, and a safety list.
- Style version tag raised to 2026111307; Sky Finder's offline copy refreshed.

## November 13, 2026 — paragraphs at full width

- Paragraphs, ledes, notes, "How to read this" text and data credits now run the full width of the page content on
  every page, instead of stopping at a reading width of about 68 characters (about half the page on a wide screen).
  Two-column sections (`.split`) still divide the width between their columns. Sky Finder keeps its phone-width
  column.
- Centred text (the home and Contact page heads, empty and loading messages) stays narrower, at most 40 em, with
  its lines balanced to even lengths, so a centred lede no longer ends on a short second line. Headings are balanced
  the same way, and paragraphs no longer end on a single word.

## November 13, 2026 — site-wide redesign (version 2 of the look)

Every page rebuilt on one shared set of components, keeping the navy, brass and cream look. Pieces added page by page
had left several versions of the same thing (four kinds of tiles, three tables, three "How to read this" boxes, and
page styles inside most pages).

- **One set of components** in `shared/theme.css`: page head, sections with real headings, a stats strip, cards,
  panels for charts, maps and tables, buttons, segmented controls, chips, tabs, period bars, filters, fields, badges,
  notices, states, tables, glossary, steps and sources. One spacing scale, three heading sizes and five text sizes.
- **Boxes only where they mean something:** cards are things you open, panels hold one chart, map or table; writing
  and figures sit on the page itself.
- **Pages:** the site home page, the information pages, the three project home pages, the Asteroid Tracker's tracker,
  asteroid and map pages, the Image Explorer, the Mars charts and method pages, the spacecraft map and Sky Finder.
  Repeated sections were removed where cards already said the same ("What you can do", "How to use it" on the
  Asteroid Tracker's home page); no explanation was lost.
- **No page styles:** every `<style>` block and `style="…"` attribute is gone; the Mars pages' styles moved to
  `mars-data/mars.css`, and the project style sheets keep only the inside of their tools.
- **Component page:** `design/` shows every component, drawn from the real style sheet.
- **New check:** `dev/check_styles.py` (run by GitHub after every push) refuses page styles, restyled shared
  components in project style sheets, and mismatched version tags.
- **Design guide:** `docs/DESIGN.md` rewritten as the catalogue of the components, with the "Page styles" rule and the
  rule that every addition says what it replaces.
- Tabs wrap to a second line instead of scrolling; every segmented control scrolls with a soft fade on phones.
- **Checked at every width** (320 to 1440 px, with data and with the data missing): the week's table fits a tablet
  again with its "Potentially hazardous" tags whole; the map's hint sits clear of its scale; every button, chip and
  small link is at least 40 px tall on phones; the "what you need to see it" tags are one shared component in the
  Asteroid Tracker and Sky Finder; chart axis titles are 11 px everywhere; tables in the information pages use the
  full width.

## November 12, 2026 — whole-site check

Every page and view checked at 320, 375, 390, 768, 1024 and 1440 px, with its data missing and with NASA out of
reach, element by element (cut-off text, overlaps, tap targets, labels, links, script errors), and every screenshot
looked at. Fixed:

- **Phones:** every chip, dropdown, date box, "How to read this" and map button is at least 40 px tall; the site
  home page no longer runs wider than a 320 px screen; the Image Explorer's date shows in full on its own row.
- **Cut-off text:** the Asteroid Tracker's summary tiles wrap their asteroid names instead of cutting them off; the
  week's biggest chart labels each asteroid by its name or code so none is cut off at the edge; the "The data" lists
  on the Asteroid Tracker and Mars Data home pages no longer run off the right edge on phones.
- **Tablets:** five summary tiles sit in one row; table numbers keep their units on the same line; the
  "Potentially hazardous" tag stays in one box.
- **Spacecraft map:** its "could not be loaded" message no longer covers the view buttons; the speed row fades at
  the edge like the site's other rows.
- **Image Explorer map:** the date label and zoom buttons sit above the map's names.
- **Back buttons** on every page except the site home page (the tracker, the Solar System Map, and the three project
  home pages gained one), named for the Mars and Image Explorer pages that moved today.
- **Sky Finder** has a page heading for screen readers.
- **Mars Data charts:** "How to read this" matches the rest of the site.
- **Accuracy:** About lists Mars Data as live (Curiosity and Perseverance) with Sky Finder and the spacecraft map; the
  home page's Mars card names Perseverance's MEDA; the Mars home page no longer says new data is picked up
  automatically (that job is still on the roadmap); the Privacy page names NASA's astronaut-photo server, which the
  globe loads pictures from; the README and the Project Record's front page show Mars Data as live.

## November 12, 2026 — Spacecraft map: missing craft and links

- SPHEREx and WSF-M1 are found by their CelesTrak catalogue numbers (63182 and 59481) and now appear on the map.
- Seven official links that no longer answered were replaced with their current addresses: Chandra, Mars Odyssey,
  Curiosity and LRO at NASA; Einstein Probe and SOHO at ESA; the Korea AeroSpace Administration.
- Still missing: Tianwen-1 and Tianwen-2 (not in Horizons) and TESS (not returned by CelesTrak).

## November 12, 2026 — Asteroid Tracker home page

- **A home page for the project** (`asteroid-tracker/`), the first page a visitor lands on, in the same layout as the
  other projects' home pages: what the project is and why it exists, headline numbers (passes in the next 7 days
  within 10 Moon distances, the closest coming up, objects on a risk list, potentially hazardous asteroids), a card for
  every part (This week, By year, Impact risk, Visible from here, the map, Search, Sky Finder, the spacecraft map),
  each data source with its agency (NASA or ESA) and how often it updates, what you can do, how to use it and the
  words and numbers used. No Back button on the home page; data credits in `srcline` lines; the short footer.
- **The tracker moved** to `asteroid-tracker/tracker.html`. Old links to the project's address with a tab (`#risk`,
  `#year-2005`, `#visible`, `#search`) or a shared view (`?view=…`) open the tracker unchanged. The map and asteroid
  pages' tabs and Sky Finder's links point to the new address; the "Back" button names both pages.
## November 12, 2026 — Image Explorer: the project's own home page

- `image-explorer/` opens on the project's home page (mock-up approved Nov 12, 2026): what the Image Explorer is and
  why it exists, a card for each of its three parts (Earth map, Globe, Picture library) with what can be done there,
  its data and a button into it, every data source with its agency (NASA, ESA or other), how new it is, how to use it
  in four steps, and notes; data credits above the short footer; no back button, as on the Mars Data home page.
- The explorer itself moved to `image-explorer/explore.html`; `#earth`, `#globe` and `#library` open that tab, and
  switching tabs updates the address. Its back button leads to the project's home page.

## November 15, 2026 — Mars Data: "Above the surface" (ESA Mars Express)

- The charts page has a fifth section, "Above the surface", built from the approved mock-up: temperature with height,
  pressure with height (log scale, with the range the rovers measure at the surface) and where and when each profile
  was taken, one line or dot per profile, with a season choice. It is in the section menu (`charts/#above`).
- The section reads ESA's Mars Express profiles (`data/mex/`, written by `analysis/run_mex.py`) and stays switched off
  (`MEX_LIVE = false`), showing a waiting note, until the first real profiles have been read and checked; ESA's
  Planetary Science Archive is down for maintenance. ESA's credit line appears with the charts once they are on.
- "How the data is made" lists the Mars Express rules (X1–X4).

## November 12, 2026 — Mars Data: cleaning rules 1.2 and automatic updates

- **Rule 11:** single-hour air-temperature glitches (the evening readings of about −118 °C) are removed
  automatically; the rest of each hour and sol is kept. The whole Curiosity record was processed again: removals on
  34 sols, all evening glitches; the 26 sols set aside by hand are back on the charts and `exclusions.csv` is empty.
  The rule applies only when both neighbouring hours have data (a first version compared with one neighbour when the
  next hour was empty, and removed real morning warming on sol 1418; corrected and reprocessed).
- **Automatic updates:** the "Mars data" job (`.github/workflows/mars-data.yml`, `update.py`, `validate.py`) checks
  NASA's REMS and MEDA archives and ESA's Mars Express archive on Mondays and Thursdays, processes only new or replaced
  files, publishes only when every check passes, and opens a GitHub issue (emailed) for new data or a failure.
  `validate.py` also checks that no single-hour glitch is left and that no full sol has an air low below 170 K.
- The charts page status line shows when NASA's archive was last checked; "How the data is made" covers rules 1.2.
- The job's first test run stopped while ESA's archive is unavailable (an empty Mars Express file was counted); fixed,
  and the second test run passed: no new data, archive check saved, no notice sent.

## November 12, 2026 — Mars Data: layout reworked

- **Charts page:** a section menu (The year, Two craters, One sol, The whole mission, How it's made) stays at the top
  of the screen and marks the section in view; links to a section (`charts/#sol`) land on it once the charts are
  drawn. The header names both rovers. The number boxes and the glossary moved to the home page.
- **Home page:** eight number boxes (sols per rover, Mars Years, last check, pressure range, coldest night, warmest
  afternoon, height climbed), "Four words first" (sol, Ls, Mars Year, pascal) before Explore, and the Explore cards in
  rows of three.
- **How the data is made** (`mars-data/method/`): a new page with the five steps and every cleaning rule for Curiosity
  and Perseverance in a "which rule for which situation" table, each with an example.
- **Phones:** larger chart labels; a tap or a sideways drag on a chart shows the exact value above the finger, and it
  stays until the page scrolls or another place is tapped.

## November 12, 2026 — Mars Data: a project home page

- `mars-data/` opens on a project home page (approved mock-up): the mission, the data used and from which agency
  (NASA or ESA), what can be done with it, how to use it, and a card linking to each part.
- The charts moved to their own page, `mars-data/charts/`, with a Back button to Mars Data; each section has an
  address of its own (`#year`, `#craters`, `#sol`, `#mission`). The mock-up file is removed.

## November 12, 2026 — Mars Data: Two craters

- The approved "Two craters" chart is on the Mars Data page: air pressure at Gale Crater (Curiosity) and Jezero Crater
  (Perseverance) through the same seasons. The page's data credit names the MEDA team; the mock-up file is removed.
- The Mars Data page has no back button: it is the project's own home page, reached from the site's menu.

## November 12, 2026 — a shorter footer and a Legal page

- **Footer:** one row with About, Legal, Contact and Source code ↗ and the copyright line, then one short credit line
  ("Data courtesy of NASA and ESA. An independent project, not endorsed by NASA or ESA."), on every page.
- **Legal page** (`legal/`): Privacy, Terms of use, Credits and the MIT licence, one card each with a one-line summary.
  Their own addresses are unchanged; opened directly, they go back to Legal.
- **Data credits:** each page's detailed credits (sources, ESA's credit lines, the GIBS acknowledgement) moved out of
  the footer to small lines just above it, with the content they cover.

## November 12, 2026 — Mars Data: Perseverance (Jezero Crater) and a two-craters mock-up

- Perseverance's weather data (MEDA, NASA PDS), sols 0–1859 (February 2021 to May 2026), cleaned with the MEDA rules
  (`mars-data/analysis/CLEANING-MEDA.md`, `run_meda.py`); a cleaning report for every chunk
  (`mars-data/data/meda/reports/`). Page file `mars-data/data/meda.json`.
- Mock-up for approval: a "Two craters" chart comparing air pressure at Gale and Jezero (`mars-data/mockup.html`).
- MEDA added to `CREDITS.md`, the Credits page and `docs/DATA-SOURCES.md`. Mars Express (ESA) waits for ESA's archive,
  down for maintenance.

## November 12, 2026 — Mars Data: the whole Curiosity record

- Curiosity REMS sols 4258–4843 (Mars Years 37–38) added; the page now covers the whole released record: sols
  1–4843 (August 7, 2012 to March 22, 2026), 4,703 sols with data, Mars Years 31–38. Every cleaning report checked.
- The recurring evening air-temperature glitch was found on 26 sols in all; their air temperature is set aside for
  review (`mars-data/analysis/exclusions.csv`).
- The charts use eight colours, one for each Mars Year (two added to the theme's six for this page).

## November 12, 2026 — Mars Data: sols 3645–4257 added; evening glitch set aside

- Curiosity REMS sols 3645–4257 (Mars Year 37); every cleaning report checked. The page now covers sols 1–4257.
- A recurring air-temperature glitch (one hour at about 19:00–20:00 local reading about −120 °C) was found on 12 sols
  across the record; their air temperature is set aside for review (`mars-data/analysis/exclusions.csv`).

## November 12, 2026 — Mars Data: sols 3069–3644 added; corrected UV complete

- Curiosity REMS sols 3069–3644 (Mars Year 36) and the last corrected UV files (to sol 3423, the end of NASA's corrected
  UV set); every cleaning report checked, nothing flagged. The page now covers sols 1–3644.

## November 12, 2026 — Mars Data: sols 2483–3068 added

- Curiosity REMS sols 2483–3068 (Mars Years 35–36) and corrected UV for sols 2501–3100; every cleaning report
  checked, nothing flagged by the automatic review.
- New cleaning rule 10: a value that passes every rule but is plainly not weather is listed in
  `mars-data/analysis/exclusions.csv` and left out of the page until reviewed. First entry: sol 2844 air temperature
  (one hour at −119.6 °C between hours of −38 and −49 °C). The page now covers sols 1–3068.

## November 12, 2026 — Mars Data: sols 1870–2482 added

- Curiosity REMS sols 1870–2482 (Mars Years 34–35) and corrected UV for sols 1901–2500; every cleaning report checked,
  nothing flagged. Gaps with no data released: sols 2172–2199 and 2321–2346. The 2018 global dust storm (around sols
  2085–2120) shows as very low midday UV and daily pressure swings of up to 140 Pa. The page now covers sols 1–2482.

## November 12, 2026 — Mars Data: sols 1294–1869 added

- Curiosity REMS sols 1294–1869 (Mars Years 33–34) and corrected UV for sols 1301–1900, cleaned with rules 1.1;
  every cleaning report checked (no problems, nothing flagged for review; UV row counts match NASA's labels). The page
  now covers sols 1–1869.

## November 12, 2026 — Sky Finder, "Visible from here" and the spacecraft map

- **Layout fixes (same day):** the spacecraft map's agency and kind filters were squeezed to a sliver on desktop and
  are now full height; the craft card keeps its title and close button in view while it scrolls; a "group" of one
  craft is drawn as the craft itself; Sky Finder's place panel has a close button (and Escape); the Asteroid Tracker's
  tabs wrap to a second line at every width (phones included) instead of running off the edge, and the map and asteroid pages list the
  "Visible from here" tab too. The map page no longer has a "Back" button above its title: the tracker's tabs are
  right below it.
- **Asteroid Tracker, "Visible from here" tab** (`#visible`): choose a place ("Use my location" or a town from the
  GeoNames list); the close passes of the next 30 days that rise at least 10° above that horizon in full darkness
  (the Sun 12° down), each with its best moment, highest point, brightness and what is needed to see it (naked eye up
  to magnitude 6, binoculars 6–9, small telescope 9–12, large telescope 12–15, too faint above 15); a night chart of
  its height hour by hour; "Find it ›" opens Sky Finder. Data: `data/sky.json`, written daily by `fetch_sky.py`
  (NASA/JPL close approaches and Horizons). The place stays in the browser.
- **Sky Finder** (`sky-finder/`): an installable phone web app. Tonight's list (asteroid passes, the Moon, the
  planets and the ISS and Tiangong passes you can see); a camera view with a marker and the hour-by-hour path of the
  chosen asteroid, the Moon, planets, bright stars, the stations, the horizon and the compass points, an arrow to
  anything off the screen and a line telling which way to turn; calibration on the Moon, a planet or a bright star;
  drag-to-look where there are no motion sensors; red light; a safety notice on first use; works offline once
  visited; a how-to page. Linked from the tracker's new tab and the Image Explorer's globe notes. Sky maths in
  `shared/sky.js`, checked against Astropy.
- **Spacecraft map** (`spacecraft/`): 82 active spacecraft and stations of NASA, ESA, JAXA, ISRO, CNSA and others,
  from low Earth orbit to the Voyagers, on the asteroid map's controls, with five views (Solar system, Near Earth,
  Earth orbit, Moon, Mars), search, agency and kind filters, a card for each craft (figures, launch, description,
  timeline, links to the agencies' pages), Follow, its path, Share and time controls. Small drawings show what each
  kind of craft looks like. Data: NASA/JPL Horizons and CelesTrak, copied twice a day by the new "Spacecraft data"
  workflow; satellites worked out in the browser with satellite.js (MIT).
- **Home page:** the large panel now previews the spacecraft map (the asteroid map's preview takes its place if the
  spacecraft data cannot be loaded); the asteroid map is a link under it; a Sky Finder banner.
- **Privacy, Terms and Credits** updated first: the place, Sky Finder's settings and offline copy; camera, location
  and motion use; safety at night and never looking at the Sun; CelesTrak and satellite.js credits.
## November 12, 2026 — Mars Data page live

- **Mars Data page** (`mars-data/index.html`), built from the approved mock-up: pressure through the Martian year
  (with a correction for the rover's climb), the daily pressure swing, humidity at night (preliminary), midday
  ultraviolet, temperature by season and hour, any sol hour by hour, daily highs and lows, and the rover's climb.
  Loading and error states; charts drawn at the width they are shown.
- **Data:** Curiosity REMS sols 1–1293 (Mars Years 31–33), cleaned with rules 1.1, with the cleaning reports
  (`mars-data/data/rems/reports/`); page files built by `mars-data/analysis/make_page_data.py`.
- The mock-up files are removed; the home page lists Mars Data as live.

## November 12, 2026 — site-wide polish

A full check of every page at phone, tablet and computer sizes, and these fixes:

- **Feel:** quick hover and press feedback on every button, chip, tab and link; a brass glow on focused fields; a
  solid header with a soft shadow; dark date pickers and dropdowns.
- **Phones:** tab bars and chip rows that don't fit scroll sideways with a soft edge fade, and the selected tab
  scrolls into view (Asteroid Tracker tabs and search chips, the Globe's and Picture library's chip rows); tap
  targets raised to 40 px (the site name, "Its page ›", "Clear", sliders, the "Asteroid Tracker" link above titles);
  search placeholders shortened to fit.
- **Number tiles** shrink their figures slightly on narrow tiles, so values such as "0.75–1.10 au" and "11 Nov 2026"
  are never cut off at the tile's edge.
- **"How to read this"** is easier to read (12 px).
- **Asteroid Tracker:** one tab bar on every page (the map and asteroid pages gained Impact risk); the map page always
  has its Back button; space between the Impact risk intro and its tiles; labels on the Solar System Map and the
  orbit diagram outlined so they read clearly over dots and orbits; the orbit diagram's date no longer covers its
  labels on phones (a map-only rule had applied to it); "Asteroid not found" as the title for an unknown number;
  the asteroid page's tags and links in one consistent style.
- **Image Explorer:** fewer place names on a phone-sized Earth map, so they don't crowd; the Picture library's
  source filter is now "Library" (it shared "From" with the year), and its labels match the other rows; its Clear
  button appears once something is typed.
- The rules behind these are in `docs/DESIGN.md` (8a. Feel) and CLAUDE.md, so new pages follow them.

## November 12, 2026 — Asteroid Tracker: no key needed for visitors

- The daily data job copies NASA's NeoWs data for the current week, the two weeks before and after it, and every
  asteroid in them (`fetch_neows.py`, `data/neows/`), using the developer's key from the repository secret
  `NASA_API_KEY`. The "This week" list and the asteroid pages read that copy first, so visitors need no key and use
  none of their own allowance; other weeks and asteroids are still asked of NASA directly.
- The Key settings box was removed: with the daily copy no visitor needs a key. A key saved by the earlier version
  is deleted from the browser on the next visit; the Privacy and Terms pages say so.
- The secret `NASA_API_KEY` was added the same day; the first run copied 5 weeks and 199 asteroid pages, and the
  live site was confirmed to open the week and asteroid pages from the copy without asking NASA.

## November 11, 2026 — Image Explorer: map tap card, map lines and names, gaps filled, more on the globe

- **Tapping the Earth map** says where the spot is: the country (from Natural Earth outlines), a natural feature on or
  near it (for example "Hamada de Tinrhert · desert · Algeria"), and the distance and direction from the nearest town
  ("347 km south of Hassi Messaoud"); at sea, the sea or ocean. "Open water or remote land" is gone. Rivers' points
  (their mouths) are left out of "near".
- **Gaps between satellite passes** show a cloud-free Blue Marble picture instead of black (not under night lights).
- **Map lines and names:** coastlines, land borders, rivers, a latitude and longitude grid, and names of countries,
  capitals and cities (more as the map zooms in; bigger places win where names crowd), each with a button; in all three
  views. Built from Natural Earth 1:50m by `tools/build_shapes.py`.
- **Globe:** earthquakes of magnitude 4.5 or more in the past week (USGS, live; circles sized by magnitude), 276
  volcanoes, 24 launch sites and 711 natural wonders (national parks, waterfalls, glaciers, gorges, caves, reefs; off at
  first), each with its own button, card, "See it on the Earth map", pictures, and in Find
  (`data/globe-spots.json`, `tools/build_globe_spots.py`).
- **Astronaut photos without the key:** the daily job reads NASA's public Latest ISS Imagery set when there is no
  `EOL_API_KEY`; photos not yet cataloged are pinned below the Station and say so.
- Privacy and Credits list the US Geological Survey; Credits list the new Natural Earth and GeoNames uses.

## November 12, 2026 — Project Record builds again

- **Fixed:** the Project Record's automatic rebuild stopped on its personal-details check from Nov 11, 2026 (commit
  01c5a37 onward), because the Mars Data notes quote ESA's licensing contact address. Every push since then failed
  the rebuild and sent the developer an e-mail; no commit was refused, and only the PDF stayed at its earlier edition.
  The check now allows any address at nasa.gov or esa.int (official agency contacts); any other address still stops
  the build.
- `mars-data/analysis/CLEANING.md` has its place in the record's Mars Data Part.

## November 12, 2026 — Mars Data: sources checked, cleaning rules and a mock-up

- **Sources checked** from GitHub's servers and recorded in `docs/DATA-SOURCES.md`: Curiosity REMS (NASA PDS
  Atmospheres Node, sols 1–4843), Perseverance MEDA (NASA PDS), Mars Express MaRS profiles (ESA Planetary Science
  Archive, CC BY-NC 3.0 IGO), with their citations and ESA's credit line.
- **Cleaning rules 1.1** (`mars-data/analysis/CLEANING.md`): NASA's quality flags read character by character,
  physical limits, coverage of each sol, daily statistics, humidity (labelled preliminary), corrected UV. Code in
  `mars-data/analysis/`; Ls and Mars Year calculated from the date (`mars_time.py`), checked against NASA's values.
- **Mock-up** of the charts page for approval: `mars-data/mockup.html`, drawn from the cleaned data for sols 1–1293,
  including humidity (preliminary) and corrected UV. A midday UV peak counts only between 10:30 and 13:30 local time on
  a sol with at least 30 minutes of UV. Approved by the developer on November 11, 2026.

## November 11, 2026 — Project Record

- **Project Record:** `docs/NASA and ESA Data Projects - Project Record.pdf`, the whole project as one PDF (cover,
  Document control, contents, 14 Parts, glossary), built from the repository by `docs/record/`, adapted from the
  Flight Deck Suite's and Hot Mic's records.
- **Rebuilt automatically** by `.github/workflows/project-record.yml` after every push to main, except pushes that
  change only data files (the daily data updates); the Repository History counts those instead of listing them.
- The build stops if a personal detail would end up in the record; the agencies' public contact addresses quoted in
  the data-source notes are allowed.
- **Wording check:** data files are checked for keys only, since they hold real place and object names.

## November 10, 2026 — Image Explorer: ESA's videos; smaller places in place search

- **ESA's videos:** with "Pictures and videos" or "Videos", searches also ask ESA/Webb and ESA/Hubble's video
  archives. An ESA video plays the small file from ESA's servers and links the full HD file; the viewer shows its
  credit line (with line breaks, including the music credit), length and release date, and notes that the music has
  its own terms. The page waits at most 12 s for each ESA archive; a slower one is left out of that search, and the
  results line says it did not answer in time.
- **Smaller places in place search:** about 85,000 lakes, rivers, glaciers, peaks, passes, islands, parks and other
  natural features from GeoNames that have an English Wikipedia article (for example Lake Louise, Moraine Lake, the Bow
  River, Mount Rundle, the Athabasca Glacier), with their English names. The list loads after the main place list;
  a name typed in full is shown first, then the most widely named places (Antarctica's many small named features
  last). It is built by the manual job "Build smaller places"
  (`.github/workflows/build-places.yml`, `tools/build_geonames_features.py`).
- The map's place card offers "Pictures of …" (NASA's and ESA's libraries) instead of "NASA pictures of …".

## November 10, 2026 — Asteroid Tracker: risk colour on the map, ESA and NASA compared, share links

- **Orbit diagram:** the tilt turns all the way round with a mouse, as on the map; "seen from below" labels the view
  from underneath.
- **Map:** asteroids on ESA's or NASA's impact-risk list are drawn in rose (2 × 2 pixels) and, zoomed in closer than
  about 0.35 au, ringed with a small diamond; "Show in their orbit colours" under Orbit types turns this off (kept on
  Back and reload).
- **Asteroid page:** "ESA and NASA compared", a chart of both centres' chances (the most likely impact and all
  possible impacts together, on a log scale) and the years in which each finds an impact possible, with the most
  likely year marked. ESA's special risk list gives no years or total chance; the chart says "not given" there.
- **Share links:** "Share this view" on the map (zoom, angle, centre, selection, date, filters, or the famous pass in
  progress) and "Share this week" on the tracker (the week, filters and open row). On a phone the share sheet opens;
  elsewhere the link is copied, or shown ready to copy. The link's settings are removed from the address once applied.

## November 11, 2026 — Projects numbered in build order; Mars Data uses the whole Curiosity record

- Image Explorer is now Project 2 and Mars Data Project 3, on the home page (in that order), the project pages and
  the READMEs.
- Mars Data plan: the whole Curiosity record is used from the start, downloaded and cleaned in chunks, with a
  cleaning report for each chunk.

## November 11, 2026 — Mars Data: plan for automatic updates

- The plan for Mars Data is set in `docs/ROADMAP.md` and `docs/PROJECT-NOTES.md`: three missions (Curiosity REMS,
  Perseverance MEDA, Mars Express MaRS), a GitHub Actions job twice a week that picks up new archive releases with
  checks before anything is saved, and an email notice through a GitHub issue when new data arrives or a run fails.
  Planning only; nothing is built yet.

## November 10, 2026 — Image Explorer: sharper globe close up; day and night

- Zooming in on the globe lays finer Blue Marble pictures over the part of the Earth in view, about 4, 2, 1 and
  0.5 km a pixel as the view comes closer (about 8 km before); each level starts where the one before would show
  fewer picture pixels than screen pixels.
- **Day and night:** the half of the Earth facing away from the Sun is shaded, with a soft edge for twilight, from the
  Sun's position at the current time; the Earth keeps turning with the time while the page is open. A "Day and night"
  button turns the shading off.

## November 10, 2026 — Image Explorer: colour keys in the project's look

- The Earth map's colour keys are drawn on the page from GIBS's colour maps: the colour bar, up to seven labelled
  values, the two ends, and the measurement and its units (cloud-top temperature in °C instead of kelvin); a layer's
  categories (for example snow's) as small swatches. GIBS's own legend picture stands in while a colour map loads or
  if it cannot be read.

## November 10, 2026 — Image Explorer: each Earth map layer's days read from GIBS

- Each layer's days are read from GIBS (its time domain) instead of a fixed lag: a layer shows the chosen day, or its
  nearest earlier day when it has none (MUR sea temperature and sea ice miss a few days), and the note under the map
  says which ("newest day …" or "no picture that day; nearest earlier day …"). The fixed lag stays only as a fallback
  while the days load or if GIBS cannot be reached.
- The old test branches `image-explorer-probe` and `map-data-test` were deleted.

## November 10, 2026 — Image Explorer: code libraries served from the site

- OpenLayers 10.11.0, proj4js 2.22.0 and three.js 0.187.0 are kept in `image-explorer/vendor/` (unchanged, each with
  its licence) and loaded from the site instead of the jsDelivr CDN, so the page no longer depends on jsDelivr.
  jsDelivr is removed from the Privacy page; the wording check skips the vendor folder.
- The developer's testing of the Image Explorer (Nov 10, 2026) passed, including ESA's pictures on the live site.

## November 10, 2026 — main branch protected

- A branch ruleset, "Protect main", blocks force pushes to `main` and its deletion. Ordinary pushes (the chats and the
  daily data jobs) work as before. Mistakes are undone with a new commit (`git revert`).

## November 10, 2026 — Asteroid Tracker: the map tilts all the way round

- The map's tilt is no longer stopped at "straight down" (0°) and "edge-on" (90°): dragging up or down, or the ↑ ↓
  keys, carry on past edge-on to underneath and round again. The Top, Tilted and Side buttons turn the short way back.

## November 9, 2026 — Image Explorer: searching message names the libraries

- While a search runs, the Picture library says which libraries it is asking, following From: "Searching NASA's and
  ESA's libraries…", "Searching NASA's library…" or "Searching ESA's archives…" (it said NASA's library in every case).

## November 9, 2026 — README brought up to date

- The README links the live site, gives the projects' status in the order of work, names NASA and ESA sources in
  the documentation table, and lists the GitHub workflows (checks and daily data updates).

## November 9, 2026 — ESA check across the site

- Every ESA source now on the site was checked against the project rules: ESA's NEO Coordination Centre (risk list,
  special risk list, close approaches; Asteroid Tracker) and the ESA/Webb and ESA/Hubble picture archives (Image
  Explorer) are in CREDITS.md, on the Credits page and in DATA-SOURCES, and their credit lines appear in the footers of
  the pages that show them. NASA/JPL's Sentry impact monitoring, added at the same time, is listed too.
- **Privacy:** the ESA/Hubble privacy policy is linked; the list of sites the pages link to includes ESA's NEO
  Coordination Centre (the Asteroid Tracker links to it but the browser never contacts it; its data is fetched by the
  daily data job on GitHub).
- **Terms:** ESA/Webb and ESA/Hubble pictures are released under CC BY 4.0, each with its own credit line.
- **About, the home page, the README and CLAUDE.md** describe the ESA data in the Asteroid Tracker and Image Explorer;
  the README shows the Image Explorer as live.

## November 9, 2026 — Image Explorer: ESA's Webb and Hubble pictures in the Picture library

- **Each search also asks ESA/Webb and ESA/Hubble's picture archives** and mixes their pictures with NASA's, sorted
  by the same score and taking turns between libraries. A tag on each picture says whose it is (NASA, ESA/Webb or
  ESA/Hubble); **From** picks NASA and ESA, NASA, or ESA; the results line counts each library.
- **Viewer for ESA pictures:** the credit line in full (with its links), the licence (CC BY 4.0), the caption, the
  release date, type, constellation and category, read from ESA's page for the picture; a link to that page.
- **Mission buttons:** James Webb and Hubble also list ESA's archive for that telescope.
- **Globe:** the selected object's pictures come from NASA's and ESA's libraries in turn, with a count for each.
- If one library is out of reach the others still show, and the results line says which is out of reach.
- Credits page, CREDITS.md and the Privacy page list ESA/Webb and ESA/Hubble; the footer reads "Data courtesy of NASA
  and ESA". The mock-up page was removed.

## November 9, 2026 — Asteroid Tracker: ESA's impact-risk list and close approaches

- **Impact risk tab:** every object on ESA's risk list (NEO Coordination Centre, with its special risk list) or
  NASA/JPL's Sentry list, side by side: each centre's chance, Palermo and Torino values and most likely impact date,
  with filters (which list, size, name), sorting, row details linking to both centres' pages, and the rules for
  reading the chance, Torino, Palermo and why the two lists differ.
- **Asteroid page:** an "Impact risk" section with ESA's and NASA's figures, or "Not listed"; the selected approach
  shows ESA's distance when ESA lists the same pass.
- **Week details:** ESA's miss distance and the impact chance, when ESA has them.
- **Map:** an "On a risk list" filter, and arrow buttons for panning that appear with ✥ (tap to move, hold to glide).
- **Data job:** `fetch_risk.py` writes `data/risk.json` and `data/esa_close.json` twice a day; a change in ESA's
  format keeps the previous file instead of writing wrong figures.
- ESA's credit ("ESA NEO Coordination Centre (©ESA)") on every page that shows its figures; ESA NEOCC and NASA/JPL
  Sentry in `CREDITS.md`, on the Credits page and in `docs/DATA-SOURCES.md`.

## November 9, 2026 — Image Explorer: ESA picture archives checked; mock-up

- ESA/Webb and ESA/Hubble picture archives checked (search, paging, fields, credit lines, licence, browser access);
  findings in `docs/DATA-SOURCES.md`.
- Mock-up of the Picture library with ESA's pictures beside NASA's: `image-explorer/mockup-esa.html`.

## November 9, 2026 — ESA alongside NASA

- **Decided:** ESA (the European Space Agency) data is added alongside NASA's where it helps; NASA stays the main
  source. Each project's chat adds ESA to its own project.
- **Rules for ESA sources** in CLAUDE.md: checked against ESA's current documentation first, recorded in
  DATA-SOURCES, ESA's credit wherever its data appears, listed in CREDITS.md and on the Credits page, no ESA logo, free
  to run, and any ESA service the browser contacts added to the Privacy page first.
- **Every page** says the project isn't endorsed by NASA or ESA; the site's own pages credit "NASA and ESA (the
  European Space Agency)"; the home page and About describe data from NASA and ESA.
- **Credits** (page and CREDITS.md), **Terms**, **LICENSE.md**, **DATA-SOURCES** and **DESIGN** cover ESA: its
  CC BY-SA 3.0 IGO licence and credit form, its terms for other material, and that its logo is not used.
- The Claude project's new name, description and instructions are in `docs/CLAUDE-PROJECT-SETUP.md`.

## November 9, 2026 — renamed NASA and ESA Data Projects

- **New name** on every page, document and code comment: NASA and ESA Data Projects.
- **New repository address:** github.com/mcsyme11-byte/NASA-ESA-Data-and-API-Projects; the site is now at
  https://mcsyme11-byte.github.io/NASA-ESA-Data-and-API-Projects/. Every full link (the footer's licence and source
  links, About, Terms, Credits, the README, the docs, the data jobs' contact line) points to the new address.
- Saved browser data (the API key, places in pages) keeps its old storage names, so nothing saved is lost.

## November 9, 2026 — Asteroid Tracker: panning on the map; Back goes one page

- **Map panning:** drag with the right or middle mouse button, or hold Shift while dragging; on a touch screen, drag
  with two fingers; or press the new ✥ button beside the zoom buttons, after which a plain drag pans. "Re-centre"
  appears once the map is panned. Choosing Sun, Earth or Selected, an "Out to" view or a famous pass also re-centres.
  Alt and the arrow keys pan from the keyboard. The pan is kept when returning to the map.
- The mouse wheel, a double click and a pinch now zoom towards the pointer rather than the middle of the map.
- **Fix:** the "‹ Back" buttons on an asteroid's page and on the map went back two pages, because the site-wide Back
  code in `shared/footer.js` and the tracker's own code both handled the click. The tracker now leaves naming and
  clicking to the footer, and only shows the map's button when the map was opened from another page.

## November 9, 2026 — Asteroid Tracker: clearer close approach in the orbit diagram; slower playing

- **Orbit diagram (each asteroid's page):** the selected close approach is marked by two rings joined by a line,
  where Earth (blue) and the asteroid (brass) are at the moment they are closest, labelled "Closest to Earth" with the
  date and NASA's distance. Before the approach the side panel counts down ("Closest approach in 40 days"). Play stops
  exactly at the approach and the rings turn solid; pressing Play again carries on. The "Near Earth" view marks the
  same point on the asteroid's path past Earth.
- **Speeds:** Slow 1 day a second, Normal 5 days a second (was 60), Fast 20, Fastest 90; each named in the menu.
- **Map:** pressing a highlighted famous-pass button again ends the tour and returns to today.
- In the "Near Earth" view, the "towards the Sun" label no longer overlaps the time marks.

## November 9, 2026 — shared files always load fresh

- **Fixed:** browsers that had saved an older `shared/theme.css` kept showing the old layout (narrow text, an unstyled
  Back button) after an update. Every page now links `theme.css` and `footer.js` with a version tag
  (`?v=2026110902`), raised whenever either file changes, so the new copy is fetched at once.

## November 9, 2026 — site pages: full width and Back buttons

- **Full width:** About, Privacy, Terms and Credits now use the page's full content width, like the other pages.
- **Back buttons:** About, Privacy, Terms, Credits, Contact and the Mars Data page have a "‹ Back" button above the
  heading. It is named for the page it returns to ("‹ Back to the Asteroid Tracker") and returns there the way the
  browser's Back does; opened directly, it reads "‹ Home".

## November 9, 2026 — Asteroid Tracker: closest pass on the home page, size comparisons, three more famous passes

- **Home page:** a line under the live map shows the closest asteroid pass of the next 7 days, in the visitor's time
  zone, with its distance, size comparison and a link to its page (new daily file `data/soon.json`).
- **Size comparisons** on each asteroid's page, in the tracker's row details and on the map's cards: "about the
  length of a school bus (12 m)", "about 2 times the length of a Canadian football field (137 m)". One rule set
  (`compare.js`) replaces the earlier phrase.
- **Famous close passes:** three more, Toutatis (2004), 2012 TC4 (2017) and 2023 BU (2023), now eight in date order.
  Times, distances and speeds now come from NASA/JPL close-approach data stored with each pass, so they follow NASA's
  latest figures (2020 QG: 9,317 km; Duende: 34,053 km; 2019 OK: 71,355 km). The pass path is smoothed between
  samples; the Moon's-orbit label shows only when the ring is large enough to label clearly.
- **Data job:** a backup daily run at 14:47 UTC, and a push that rebases onto other work and retries.

## November 9, 2026 — site pages: About, Privacy, Terms, Credits, Contact

- **Five new pages:** About (what the site is, the projects, how it works, who made it), Privacy (nothing collected;
  what stays in the browser; the services the browser contacts), Terms of use (free and educational, as is, not for
  safety decisions, NASA, the API key, no warranty), Credits (every data source and library with its terms, the GIBS
  acknowledgement, the MIT License) and Contact (the address, Write an email, Copy address, and three ready-made
  subjects: bug report, the data, ideas).
- **Site links in every footer** (`shared/footer.js`): About · Privacy · Terms · Credits · Contact · Licence (MIT) ·
  Source code, on every page of the site.
- Checked at 1280 and 390 pixels wide; no page errors.

## November 9, 2026 — Image Explorer: picture library search and viewer

- **Viewer:** Close sits in its own bar above the picture and stays in view while the text scrolls; the white
  scrollbar is gone (dark scrollbars throughout); videos and pictures are labelled.
- **Space pictures first:** each result is scored from what NASA records with it (Photojournal and Space Telescope
  Science Institute pictures, Apollo and Space Station frames and words such as nebula or crater count up; launches,
  people, events and artists' illustrations count down). Launches, people, events and illustrations move under
  "Behind the scenes", closed by default.
- **Mission buttons** search several phrasings at once and merge them (for example James Webb: nebulae, galaxies,
  NIRCam images and "james webb").
- **Results as you type** from 3 letters (after a pause of 0.35 s); a search already made is not asked again.
- **Spelling:** suggestions as you type allow for small mistakes, from about 150 missions, 1,350 sky objects,
  countries, natural features and towns. A search with fewer than 3 results is repeated with the nearest known
  spelling ("hubbel" shows Hubble, with a link to search the words as typed).
- **"See it in the sky":** a picture whose title or keywords name a galaxy, nebula or star cluster on the globe opens
  that object on the globe.
- Escape closes the suggestions without clearing the words.

## November 9, 2026 — MIT License and credits

- **Licence:** the project's own code and documents are now under the MIT License (`LICENSE.md`), replacing "all
  rights reserved".
- **Credits:** `CREDITS.md` lists every outside data source and library with its terms (NASA and JPL sources, GIBS
  with its acknowledgement, d3-celestial, GeoNames, Natural Earth, OpenLayers, proj4js, three.js).

## November 9, 2026 — Image Explorer: date changes reload the pictures

- **Fixed:** changing the date (date box, slider, day buttons, Play) did not reload the satellite pictures already on
  the map, so an earlier day could show the newest day's picture. Every layer now reloads for the new date. Found
  while checking the polar views with live imagery.
- Polar views checked with live NASA imagery: the Arctic (Nov 8: polar night over the pole; Aug 15: the whole Arctic
  in daylight with summer fires) and the Antarctic (Nov 8: the continent in spring sunlight, snow layer).
- The polar sea ice layer's colour key is a single swatch ("Sea ice seen that day, daylight only") in place of
  GIBS's large classification legend; the page explains the polar night.

## November 9, 2026 — Asteroid Tracker: data check

- Checked the "Asteroid data" job: the 06:17 UTC scheduled run did not start, so the job was started by hand at
  12:01 UTC. It succeeded: close approaches for 2026 updated (2027 unchanged), the list of near-Earth objects and the
  spacecraft positions rewritten, and the site republished. Parker Solar Probe now has 13,493 positions (every
  6 hours), and its path curves smoothly around the Sun on the map.

## November 9, 2026 — Image Explorer: polar views, natural features, videos, astronaut photos

- **Arctic and Antarctic views** on the Earth map, looking straight down on the poles (GIBS's polar maps, with
  proj4js). Layers a view lacks are greyed out ("World view only"): sea temperature and smoke and dust in both, fires
  around Antarctica; sea ice there comes from the daily MODIS sea-ice layer. Choosing a place far from the pole goes
  back to the world view.
- **Natural features in place search:** 3,978 mountains (with heights), ranges, lakes, rivers, deserts, islands,
  seas, gulfs and bays from Natural Earth (public domain); choosing a lake, range, river or sea shows all of it.
- **Playable videos** in the picture library: Pictures / Pictures and videos / Videos; a play mark on video cards; the
  viewer plays the smallest version NASA offers and links the full-size file.
- **Astronaut photos on the globe** (blue squares): a daily job (`astronaut-photos.yml`, `fetch_astronaut_photos.py`)
  fetches the newest cataloged photos of Earth with their positions from NASA's Gateway to Astronaut Photography of
  Earth; each opens with the photo, its date, what it shows, a link to NASA's page and NASA's credit line. Switched
  off until the free API key is stored as the secret `EOL_API_KEY`.
- **Sky positions checked:** Westerlund 2 moved 0.02°; the Rho Ophiuchi marker moved 1.2°, from the star onto the
  cloud complex named after it.

## November 9, 2026 — Image Explorer version 1

- **Live** at `image-explorer/`, from the approved mock-up; the mock-up files are removed. The home page lists the
  project as live.
- **Globe:** about 1,350 galaxies, nebulae and star clusters (every Messier object, every object with a common name
  and every galaxy to magnitude 12), the 88 constellations drawn as faint lines with their names, 5,044 stars, all
  from files kept in the repository (`image-explorer/data/`, built by `tools/build_sky.py`; d3-celestial, BSD
  licence). Fainter objects are drawn smaller; famous ones are named.
- **Place search:** 32,117 towns of 10,000 people or more and every capital (GeoNames), and countries by name, with
  suggestions after every letter; tapping the map names the nearest town within about 100 km.
- **Picture library:** live from the start, with an empty search box and a prompt.
- Checked at 320–1440 px: no sideways scrolling, no script errors, and the "out of reach" messages when NASA cannot
  be reached.

## November 9, 2026 — Asteroid Tracker: smooth spacecraft paths

- Spacecraft paths on the map are drawn through every sample as smooth curves (centripetal Catmull-Rom) instead of
  a thinned set of straight lines, which looked jagged near the Sun; each spacecraft's dot moves along the same
  curve.
- Parker Solar Probe and Juno, which repeat the same loop many times, show their last year of flight; selecting one
  shows its whole path, drawn brighter.
- Parker Solar Probe is sampled every 6 hours instead of daily (`data/spacecraft.json`), so its turn around the Sun
  is captured: near the Sun it covers about 16 million km a day while passing about 7 million km from it.

## November 9, 2026 — Image Explorer: the Globe tab (mock-up)

- **Globe tab** in the mock-up: NASA's Blue Marble Earth, turned to the current sidereal time, inside the real sky
  (5,044 stars). Pins on the Earth for the natural events NASA EONET reported in the last 30 days; markers in the
  sky for the 110 Messier objects and famous Hubble and Webb targets (galaxies as rings, nebulae as diamonds, star
  clusters as dots). Drag to turn, scroll or pinch to zoom, turn slowly, find by name, show or hide each kind.
  Selecting a sky object shows its facts and NASA's pictures of it; selecting an event opens the Earth map on that
  place and day.
- **Picture library** in the mock-up now searches NASA live, with the centre, year and type filters and Show more.

## November 9, 2026 — Asteroid Tracker: famous close passes, back buttons, smoother zoom

- **Famous close passes** on the map: Apophis (2029), Duende (2013), 2020 QG (2020), 2019 OK (2019) and 2024 YR4
  (2032, with its pass by the Moon). Each flies the map to Earth, plays the pass slowly and pauses at the moment of
  closest approach, with a card of NASA's figures and a short account. Earth, the Moon and the asteroid are placed
  from NASA/JPL Horizons (new monthly file `data/famous.json`); the distances shown match NASA's close-approach data
  to within 16 km.
- **Back buttons:** each asteroid's page, and the map when opened from another page, has a "‹ Back" button naming
  where it returns to. Returning (with that button or the browser's) puts the tracker back on the same week or year,
  filters, sort, open row, search words and scroll position, and the map back on the same view, selection, date and
  filters.
- NASA's answers are kept for an hour in the browser tab, so going back or reloading spends no extra requests.
- **"By year" tables:** every name now opens that asteroid's own page (ids from `data/neos.json`, loaded in the
  background); comets open JPL's page.
- **Map:** zooming in goes down to Earth's true size; Earth, the Sun and the planets are drawn at true size when
  large enough; the Moon's orbit appears near Earth; the scale bar switches to km close in. A **live clock**: on
  today's date the map follows the present moment.
- **Smoother:** the orbit maths runs in a background thread (Web Worker), and lines are cut to the visible area, so
  zooming in close and playing stays at 60 frames a second (slow frames when playing zoomed in fell from about a
  third to under 2%).
- **Layout:** full-screen and exit-full-screen buttons now look different (with an "Exit" label); the spacecraft list
  is a full-width card under the map instead of a tall side column; the "Found by" and "Close to Earth in" controls
  stack on tablets instead of overlapping; a selected asteroid's label no longer touches its ring; starting a famous
  pass scrolls the whole map into view.

## November 9, 2026 — Image Explorer: data checks and a mock-up for review

- GIBS and the NASA Image and Video Library checked with live requests from the published site; findings recorded
  in `docs/DATA-SOURCES.md` (the fire layers work only in the `epsg4326` projection; the library allows 10,000
  results per search; dates and missing picture sizes explained).
- Plan recorded in `docs/PROJECT-NOTES.md`: OpenLayers, eight layers, two tabs, place search, Arctic and Antarctic
  views.
- **Mock-up** (`image-explorer/mockup.html`): a live map of NASA imagery with the eight layers, date controls, a
  day-by-day slider and Play, sample place search, tapping the map, and the picture library with a fixed sample of
  real results and the picture viewer.

## November 9, 2026 — Asteroid Tracker: solar system map, search, home preview, names explained

- **Solar System Map** (`asteroid-tracker/map.html`): all 43,186 known near-Earth objects (asteroids and 209 comets)
  coloured by orbit type, the eight planets and eleven spacecraft (from Parker Solar Probe to the Voyagers, with the
  paths they have flown), at any date from 1900 to 2050. Drag to turn, scroll or pinch to zoom, keyboard controls;
  Top, Tilted and Side views; zoom presets from Mars to the Voyagers; centre on the Sun, Earth or a selection; Play
  at four speeds; Find; filters (potentially hazardous, over 140 m, over 1 km); this week's visitors ringed; full
  screen, with a separate exit button and a fallback for phones that cannot make part of a page full screen.
- **Found by the end of:** a discovery timeline from 1960 to today, with "Watch the discoveries"; the objects found
  in the year shown shine white. **Close to Earth in:** only the asteroids that passed within 10 LD in a chosen year.
- **Search tab:** instant results with every letter over every near-Earth object, a "Found in" filter (a year or a
  decade, biggest first), cards with an orbit sketch, size, orbit type and a link to the map; typed codes are
  decoded as they are typed.
- **How asteroid names work:** a guide in the Search tab, and each name decoded on search cards, the map and each
  asteroid's page (for example "2004 MN4: found June 16–30, 2004, the 113th new small body given a code in that
  half-month").
- **Home page:** a live preview of the map (the 2,552 potentially hazardous asteroids and the inner planets),
  pausing when off screen and still for people who prefer reduced motion; it opens the map.
- **Tabs** across the Asteroid Tracker (This week · By year · Map · Search), also on each asteroid's page, which
  gains "Show on the solar system map".
- New daily data: `fetch_map_data.py` writes `data/neos.json`, `data/preview.json` and `data/spacecraft.json`.
- Layout checked on every page at 320–1440 px; fixes at small widths.

## November 8, 2026 — Asteroid Tracker: tidier notes and layout

- "How to read this" notes are now closed by default and open with a tap.
- Layout fixes found in a check of every page at 320 to 1440 px: the "Open its page" button no longer breaks onto
  two lines; the week bar keeps its dates on one or two neat lines on phones (and reads "Nov 8–14, 2026"); the
  orbit diagram's time buttons fit on one line at 320 px; the legend lines up on small screens.
- Turning the orbit diagram redraws at most once per screen refresh, so dragging stays smooth.

## November 8, 2026 — Asteroid Tracker: each asteroid's page, the orbit diagram, past years

- **A page for each asteroid** (`object.html?id=…`, 1 NASA request): size, length of its year, distance from the Sun,
  orbit tilt and the closest its orbit comes to Earth's; every close approach to Earth from 1900 to 2200 on a chart
  and in a list; facts about how its orbit was worked out. Opened from a row's details in the week view, and from
  numbered asteroids in the year tables.
- **The orbit diagram:** the Sun, Mercury to Mars (and Jupiter for far-reaching orbits) and the asteroid, drawn to
  scale and placed at any date from 1900 to 2050. Top, Tilted and Side views, drag to turn, zoom, and "Near Earth"
  (the path past Earth over ±120 days, with the Moon's orbit for scale). Play, step by day or month, a two-year
  slider, today and the next close approach. Readings for the date: distance from Earth and the Sun, speed around
  the Sun, height above Earth's orbital plane; NASA's official figures beside the diagram's at a close approach,
  and a plain statement of how exact the drawing is for the date shown.
- **Past years:** the year view ("By year") covers 2000 to next year, with a year picker, links such as
  `#year-2012`, tiles suited to past, current and next year, and a chart of the approaches found each year.
- The daily data job now writes one file per year plus an index (`data/years.json`).
- Checked with real data after publishing: for Apophis's December 2027 pass the diagram gives 114.5 LD against
  NASA's 114.22 LD. In the "Near Earth" view the time ticks follow the asteroid's speed (hourly for a fast close
  pass such as Apophis's on April 13, 2029, every few days for a slow distant one). For passes closer than the Moon
  the page notes that Earth's own pull, left out of the diagram, bends the path.

## November 8, 2026 — Asteroid Tracker: charts explained

- Each chart now has a short "How to read this" note with an example.
- The size-against-distance chart shades the area closer than the Moon and labels its directions ("closer than the
  Moon", "bigger ↑ · farther →") above the plot, where they never cover data.

## November 8, 2026 — Asteroid Tracker, version 1

- **This week** (live from NASA NeoWs, 1 request per week shown): tiles for the number passing Earth, the closest,
  the biggest, the fastest and those flagged potentially hazardous; previous and next weeks.
- **Filters:** potentially hazardous only, size, distance and day. **Sorting** by any column (a "Sort by" menu on
  phones). Each row opens its details with sizes, distances and speeds people can picture.
- **Three graphs,** hand-drawn SVG in the project's look: size against miss distance (each size a min–max range),
  approaches per day, and the week's biggest. Tooltips on hover or tap.
- **This year** (NASA/JPL close-approach data): every approach within 1, 5 or 10 Moon distances on a timeline, the
  closest of the year and the ones coming up. The data file is refreshed daily by a new GitHub Actions workflow,
  because the JPL API cannot be called from a web page.
- **Key settings:** add or remove a personal NASA key (kept in the browser only); the page shows which key is in use.
- Loading, empty and error states (NASA out of reach, demo key used up, data file missing), checked at 320 to 1440 px.
- Docs: the checked facts about NeoWs and the JPL API, and the size-from-brightness rule, in DATA-SOURCES.

## November 8, 2026 — documentation tone

- **New rule:** all documentation is written in a professional tone, as project documentation, never in the tone of an
  AI assistant talking to a person (CLAUDE.md, PROJECT-NOTES, the Claude project's instructions).
- The documents were reviewed against it and the remaining informal lines reworded.
- `dev/check_wording.py` now also flags common chat phrases (first-person promises, greetings and sign-offs).

## November 8, 2026 — the site is live

- **GitHub Pages switched on:** the home page is at https://mcsyme11-byte.github.io/NASA-ESA-Data-and-API-Projects/
  (checked: the page and its three projects load).
- The developer has a personal NASA API key (kept only in the browser and a local `.env`, never in the repository).
- The Claude project's instructions are in place.

## November 8, 2026 — repository set up

- **The repository's structure:** a folder for each project (Asteroid Tracker, Mars Data, Image Explorer), `shared/`
  and `docs/`.
- **The shared look:** `shared/theme.css` (the Flight Deck Suite's navy, brass and cream, serif type) and an emblem.
- **A NASA API helper** (`shared/nasa.js`): one place for requests to api.nasa.gov, the visitor's key kept in their
  browser (the shared `DEMO_KEY` until they add one), answers cached for the visit, and plain-English errors.
- **A home page** (`index.html`) and a placeholder page for each project, ready for GitHub Pages.
- **Docs:** design guide, data sources, project notes, roadmap, history, and the Claude project's instructions.
- **Checks on GitHub:** the wording check (no personal details, neutral wording) and a key check (no API key in the
  repository) after every push.
