<p align="center"><img src="../../brand/patch/nedap-patch.svg" width="72" alt="The NEDAP mission patch"><br><sub>NASA and ESA Data Projects · © 2026 Malcolm Syme · <a href="mailto:mcsyme11@gmail.com">mcsyme11@gmail.com</a></sub></p>

# Handoff, Dec 17, 2026: Data updates to General — the space events calendar

Received 2026-12-17 (General). The mock-up for the developer's approval: `docs/documents/source/2026-12-17 - Space
events calendar mock-up.html`; the tool folder is `events/` (data file `events/data/events.json`).

Done 2026-12-17 (General): the mock-up approved with two changes (a month calendar as the main view; a tapped event
opens under its week, with the time and the operator in every day), the pages built and published; the return
handoff is `2026-12-17 - General - Data updates - space events ready.md`.

**For the General chat** (the home page, the shared look, new pages). **Return:** when the pages are live, General
sends a handoff back to the Data updates chat ("General - Data updates - space events ready"), which then builds the
data job, replaces the sample data and wires the calendar into every place that lists data jobs.

## Confirmed by the developer (Dec 17, 2026)

1. A **space events calendar**: a section on the home page with a large **T-minus countdown** to the next launch and
   the next few events, and a link to a **full calendar page**.
2. **Events:** launches (SpaceX, NASA, ESA, and others), very close asteroid passes, eclipses, meteor showers, ISS
   flyovers, spacewalks and dockings, all with filters.
3. **Sources:** official sources first (NASA, NASA/JPL, ESA, SpaceX's own pages); The Space Devs' Launch Library 2
   (free, no key) is approved as the backup where no official machine-readable source exists. Each event names its
   source and links to the official page.
4. **Division of work:** General designs and builds the pages (mock-up first, approved by the developer); Data
   updates builds and runs the data job and everything that lists data jobs.
5. **Quality:** "make it very good": every formatting rule and check of the repository applies (below).

## The data file (the contract between the two chats)

Data updates will write one file, refreshed about every 2–3 hours. General builds against a **sample file in exactly
this shape, with made-up events marked `"sample": true`**, which Data updates replaces with real data.

- Path: `<tool folder>/data/events.json` (General chooses the folder name, for example `events/`, and records it in
  the return handoff).
- Times are UTC, ISO 8601 (`2026-12-20T14:32:00Z`); pages show the visitor's local time, with UTC on request.

```json
{
  "updated": "2026-12-17T20:00:00Z",
  "sample": true,
  "events": [
    {
      "id": "launch-0001",
      "type": "launch",
      "title": "Falcon 9 · Example mission",
      "start": "2026-12-20T14:32:00Z",
      "precision": "second",
      "window_end": "2026-12-20T16:00:00Z",
      "status": "go",
      "agencies": ["spacex", "nasa"],
      "rocket": "Falcon 9 Block 5",
      "pad": "SLC-40, Cape Canaveral SFS",
      "mission": "One-line description of the mission.",
      "links": {"official": "https://…", "webcast": "https://…"},
      "source": {"name": "NASA", "url": "https://…"}
    },
    {
      "id": "pass-2026-xy1",
      "type": "close-pass",
      "title": "Asteroid 2026 XY1 passes Earth",
      "start": "2026-12-22T03:10:00Z",
      "precision": "minute",
      "distance_ld": 0.42,
      "distance_km": 161000,
      "size_m": [12, 27],
      "speed_kms": 9.8,
      "agencies": ["nasa"],
      "links": {"official": "https://ssd.jpl.nasa.gov/…"},
      "source": {"name": "NASA/JPL", "url": "https://ssd-api.jpl.nasa.gov/doc/cad.html"}
    }
  ]
}
```

- `type`: `launch`, `close-pass`, `eclipse`, `meteor-shower`, `spacewalk`, `docking`, `landing`. ISS flyovers are not
  in the file: they depend on where the visitor is (see "ISS flyovers").
- `precision`: `second`, `minute`, `hour`, `day`, `month`, `quarter`, `year` (how exact `start` is).
- `status` (launches): `go`, `tbc` (to be confirmed), `tbd` (to be determined), `hold`, `in-flight`, `success`,
  `failure`, `partial`, `scrubbed`.
- `agencies`: lower-case keys; `spacex`, `nasa`, `esa`, `other`. An ESA payload on an Ariane or Falcon launch counts
  as `esa`.
- Fields that do not apply are left out, never `null`. The file keeps the past 30 days (with outcomes) and the next
  12 months.

## The home page section

- A large **T-minus countdown** (`T-02:14:37:09`, days:hours:minutes:seconds) to the next launch whose
  `precision` is `second` or `minute` and whose `status` is `go` or `tbc`. Any other launch shows "No earlier than"
  with the date at its precision ("NET December 2026"), never a ticking clock.
- At T-0 the clock shows "Liftoff window" and counts up (T+) until the next data update gives the outcome; a
  `scrubbed` or `hold` status shows plainly.
- Beside or under it: the rocket, pad, agency, status and webcast link of that launch, then the **next 3–5 events**
  of any type, and a "Full calendar" link.
- Placed where the developer approves on the mock-up.

## The full calendar page

- **Views:** a list grouped by month (the default, and the only view on phones) and a month grid on computers.
- **Filters** (shared `.seg`/`.popular` chips): type (Launches, Close passes, Eclipses, Meteor showers, Spacewalks
  and dockings, ISS flyovers) and agency (SpaceX, NASA, ESA, Others); a search box; "Past 30 days" on or off.
  Filters are kept in the address (`?type=launch&agency=esa`) so a filtered view can be shared.
- **Each event:** time (local and UTC), countdown when the time is exact, status, details, the official link, the
  webcast link, its source, and **"Add to calendar"** (an `.ics` file made in the browser; also one for the filtered
  list).
- **Close passes:** distance in lunar distances and km, size range and speed, with a link to the Asteroid Tracker.
- **Eclipses and meteor showers:** where and when they are visible; the peak rate for showers.

## ISS flyovers

- Computed in the browser from the ISS orbit already saved by the Orbit data job (`orbit-watch/data/`), for a place
  the visitor picks (a city, or the device location after asking, as Sky Finder does). No new source, and nothing
  about the visitor leaves the browser; the Privacy page states this.
- Only passes that are visible (dark sky, ISS sunlit, above 10°) are listed, with start, maximum height and
  direction.

## Rules that apply (CLAUDE.md, docs/DESIGN.md, docs/CHECKS.md)

- **Mock-up first**, approved by the developer, for the home section and the page.
- Built only from shared components in `shared/theme.css`; a new component (for example the countdown) goes into the
  theme and the component page (`design/index.html`) first, after the approved mock-up. No `<style>` blocks or
  `style="…"` attributes.
- The countdown: tabular figures, a fixed width so it does not jitter, readable at 375 px; it updates every second
  but tells screen readers only once a minute (`aria-live="polite"` on a separate minute line); with "Reduce motion"
  nothing animates.
- New page: one line in `SECTIONS` (with `added:`), its name in `PAGES`, the page trail, the menu, the light/dark
  line, `python3 dev/build_social.py`, a line on What's new, the README, the About page, the Project Record's front
  page, `docs/CLAUDE-PROJECT-SETUP.md` and the CLAUDE.md table.
- The reload buttons (`shared/reload.js`), the live data status, `p.srcline` credits ("Launch data: NASA, ESA and
  SpaceX; backup: The Space Devs, Launch Library 2"; "Close passes: NASA/JPL"), the "not endorsed by NASA or ESA"
  line.
- Lists of more than about fifteen rows in a `.scrollbox`; tap targets at least 40 px; chip rows scroll sideways
  with the soft edge fade.
- States: loading (`.skel`), no events for the filters, the data file out of reach, a stale file (older than 12
  hours: "Times may have changed").
- Checks before every push: `dev/check_html.py`, `dev/check_styles.py`, `dev/check_wording.py`, `dev/check_docs.py`,
  `dev/check_pages.py` at every width in both colour modes, `dev/compare_pages.py --all` (the home page and shared
  files change), screenshots looked at by eye, and a fresh-agent review before the push (shared files and the home
  page are touched).
- Credits page: The Space Devs (Launch Library 2) and any other new source, in the same change as the page; Privacy
  page: the ISS flyover location.

## What Data updates does after the return handoff

- Checks every official source against current documentation and records each in `docs/DATA-SOURCES.md`; uses
  Launch Library 2 only where no official machine-readable source exists, within its free limit (15 requests an hour
  without a key).
- Builds the job (`space-events-data.yml`): about every 2–3 hours on the outside clock, the gate, the data guard
  (keeps the previous file when a source fails), a schema check of `events.json`, the status file, alerts, and an
  entry in `dev/data_jobs.json`, so the control room, the data collection page and the health check list it.
- Replaces the sample file with real data and confirms the first scheduled runs in `docs/ROADMAP.md`, section 4.
