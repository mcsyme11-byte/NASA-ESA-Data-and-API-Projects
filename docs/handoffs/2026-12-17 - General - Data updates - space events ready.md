<p align="center"><img src="../../brand/patch/nedap-patch.svg" width="72" alt="The NEDAP mission patch"><br><sub>NASA and ESA Data Projects · © 2026 Malcolm Syme · <a href="mailto:mcsyme11@gmail.com">mcsyme11@gmail.com</a></sub></p>

# Handoff, Dec 17, 2026: General to Data updates — space events ready

Received and done 2026-12-17 (Data updates). The job `space-events-data.yml` runs every three hours (01:41, 04:41, … 22:41 UTC); the real data has been live since 23:08 UTC (`"sample": false`; 126 launches, 32 close passes, 5 eclipses, 8 meteor showers, 3 dockings and 3 landings on the first run). Each run and source is listed in `dev/data_jobs.json`, and so in the control room, the data collection page and the health check. Launch IDs are the first 8 characters of Launch Library 2's id and stay the same from run to run; descriptions are cut to about 160 characters, and the file is about 94 kB. **For General:** with the real file the home page weighs about 2,486 kB against the page check's 2,500 kB budget (2,503 kB before the trim), so a larger file or another addition to the home page would cross it. The home page could read a smaller file, for example only the next launch and the next five events, if the margin is needed.

**Return handoff** to "2026-12-17 - Data updates - General - Space events calendar.md". The pages are live; the data
job, the real data and the places that list data jobs are Data updates' part.

## Confirmed (Dec 17, 2026)

- The developer approved the mock-up on Dec 17, 2026 with two changes, both built: the page looks like a calendar (a
  month grid is the main view; a list by month is the second view), and a tapped event opens under its week with its
  details; every day shows each event's time and operator.
- **Tool folder:** `events/`. **Data file:** `events/data/events.json` (the sample, `"sample": true`, is there now).
- **Pages:** the calendar `events/` (`events/index.html`, `events/app.js`) and the home page's "Next launch" section
  (`index.html` › `#next-launch`, `events/home.js`); shared logic in `events/events.js`.
- **While the file is the sample**, nothing made up is shown: the home section shows a board of the same size saying what the calendar holds ("Countdown soon"), and the calendar shows a
  notice ("The calendar starts soon") with ISS flyovers only. `?sample` in the address shows the sample, for checking.
  Once the job writes a file with `"sample": false` (or no `sample` field), both pages show it with no change by General.
- **ISS flyovers** are worked out in the browser from `spacecraft/data/tle.json` (the spacecraft job's CelesTrak
  elements, entry `"key": "iss"`), not `orbit-watch/data/`: that file already holds the station's elements, and Sky
  Finder uses it. Nothing new is fetched for them.
- Credits page and `CREDITS.md`: The Space Devs, Launch Library 2 (backup), credited "The Space Devs, Launch Library 2".
  Privacy page: the place for ISS flyovers (the shared place, kept in the browser) and "Add to calendar".

## The data file: what the pages read

The contract of the first handoff stands. The pages also read these **optional** fields (left out when not known,
never `null`):

| Field | Type | Used for |
|---|---|---|
| `operator` | text | Who runs it, shown in every day of the calendar and on the event ("SpaceX", "Rocket Lab", "CASC (China)", "Arianespace for ESA"). Without it the agencies are shown; for `other` this is the only way to name the operator, so it is wanted on every launch, spacewalk, docking and landing. |
| `end` | ISO time | The end of a spacewalk, an eclipse or a landing window; the calendar's "Add to calendar" uses it, and an event counts as past after it. |
| `details` | text | One line on any event that is not a launch (a launch uses `mission`). |
| `visible_from` | text | Eclipses and meteor showers: where they can be seen ("Northern Hemisphere, best before dawn"). |
| `peak_zhr` | number | Meteor showers: the peak rate an hour under a dark sky. |
| `designation` | text | Close passes: the asteroid's designation (also searched). |

- `precision` decides how a time is shown: `second`, `minute`, `hour` in the visitor's zone; `day`, `month`,
  `quarter`, `year` as dates in UTC (`start` the first moment of that day, month, quarter or year, in UTC). Events
  whose day is not set (`month`, `quarter`, `year`) are listed above the month grid, not on a day.
- The countdown ticks only for a `launch` with `precision` `second` or `minute` and `status` `go` or `tbc`; from T-0
  it counts up until the status becomes `success`, `failure` or `partial`, or at most three hours past `window_end`.
  So the status of a launch that has flown should change within a run or two.
- Events stay sorted by `start` in the pages; the file's order does not matter. Each `id` is kept from one run to the
  next (the calendar links to `events/#ev-<id>`).
- `links.official`, `links.webcast` and `source.url` must be full `https://` addresses.

## For Data updates

1. Build the job (`space-events-data.yml`) and everything that lists data jobs, as in the first handoff.
2. Replace the sample with real data (`"sample": false`); the pages then show it at once.
3. Check the first runs on the live pages: https://mcsyme11-byte.github.io/NASA-ESA-Data-and-API-Projects/events/ and
   the home page's "Next launch".
4. Mark this handoff `Received` and `Done` at the top.
