<p align="center"><img src="../brand/patch/nedap-patch.svg" width="72" alt="The NEDAP mission patch"><br><sub>NASA and ESA Data Projects · © 2026 Malcolm Syme · <a href="mailto:mcsyme11@gmail.com">mcsyme11@gmail.com</a></sub></p>

# Space events

A calendar of space events in the visitor's own time, and the home page's countdown to the next launch. Part of NASA
and ESA Data Projects, at `events/` on the site, live since December 17, 2026. Created by Malcolm Syme
(mcsyme11@gmail.com), © 2026. Looked after by the General chat; its data job by the Data updates chat.

## What it does

- **The calendar** (`index.html`, `app.js`): a month calendar (the main view) in which every day shows each event's
  time and operator; a tapped event, or a tapped day, opens its details under its week. A list by month is the second
  view. Filters by type (launches, close passes, eclipses, meteor showers, spacewalks and dockings, ISS flyovers) and
  agency (SpaceX, NASA, ESA, others), a search and "Past 30 days", all kept in the address
  (`?type=launch&agency=esa&view=list&month=2027-01&utc=1`); `#ev-<id>` opens one event. Times are shown in the
  visitor's own time zone, or in UTC with "Show in UTC".
- **Each event:** its date and time (local and UTC), a countdown when its time is exact, its status, operator and
  agencies, details (a launch's rocket, pad and mission; a close pass's distance in lunar distances and km, size and
  speed, with links to the Asteroid Tracker and the map; an eclipse's or a meteor shower's region and peak rate), the
  official and webcast links, its source, and "Add to calendar" (an `.ics` file made in the browser by
  `shared/ics.js`); "Add these to my calendar" saves every event shown that is still to come.
- **ISS flyovers:** for the visitor's place (`shared/place.js`: the device's location after asking, or a town), the
  passes of the next ten days that can be seen (a dark sky, the station sunlit and above 10°), worked out in the
  browser with SGP4 (`shared/sats.js`) from `spacecraft/data/tle.json`. Nothing about the place leaves the browser.
- **The home page's "Next launch"** (`home.js`, `index.html` › `#next-launch`): a T-minus countdown to the next launch
  timed to the minute with the status Go or To be confirmed (otherwise "NET" and the date at its precision), its
  status, rocket, pad, operator, webcast and calendar links, and the next five events of any kind. Until real events
  arrive (the sample file, or the file out of reach) the section shows a board of the same size saying what the
  calendar holds ("Countdown soon"), so nothing on the home page moves as it loads.

## The rules of the countdown (`events.js`)

| Situation | The clock shows |
|---|---|
| A launch timed to the second or minute, status Go or To be confirmed, before T-0 | T− days:hours:minutes:seconds, every second |
| After T-0, before the data gives the outcome (at most three hours past the window) | T+ (the liftoff window), counting up |
| Any other launch (a day, month, quarter or year; To be determined) | "NET" and the date at its precision ("NET January 2027") |
| Scrubbed, or on hold | The status in words |

Screen readers hear the time once a minute from a separate line (`aria-live`); nothing animates.

## Data

`data/events.json`, written by the Data updates job `space-events-data.yml` about every 2–3 hours (official sources
first: NASA, NASA/JPL, ESA, SpaceX; The Space Devs' Launch Library 2 as the backup). The contract is in
`docs/handoffs/2026-12-17 - Data updates - General - Space events calendar.md` and
`docs/handoffs/2026-12-17 - General - Data updates - space events ready.md`. Until the job runs, the file is a sample
of made-up events (`"sample": true`), which the pages do not show (only with `?sample` in the address, for checking).
A file older than 12 hours shows "Times may have changed".
