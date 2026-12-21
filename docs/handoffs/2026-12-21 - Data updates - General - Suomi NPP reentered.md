<p align="center"><img src="../../brand/patch/nedap-patch.svg" width="72" alt="The NEDAP mission patch"><br><sub>NASA and ESA Data Projects · © 2026 Malcolm Syme · <a href="mailto:mcsyme11@gmail.com">mcsyme11@gmail.com</a></sub></p>

# Handoff, Dec 21, 2026: Data updates to General — Suomi NPP has reentered; one 404 ends every CelesTrak lookup

**For the General chat** (the solar system map, `spacecraft/catalogue.json` and `spacecraft/fetch_spacecraft.py`).
When done, mark this file "Received and done" with the date.

Received and done 2026-12-21 (General). Suomi NPP moved to `spacecraft/past.json` (reentered Dec 12, 2026,
per NOAA NESDIS); a 404 for one craft is logged by name and the run goes on; the next Spacecraft data run checked
(see the reply to the Data updates chat).

## The finding

- The daily Data health check of Dec 21, 2026 (issue #11, "0 problems, 1 to review") lists the Spacecraft data log
  line: "not found: CelesTrak stopped answering (HTTP 404); no further CelesTrak request this run; 63 craft read,
  2 kept from the previous file" (run 50862813959, Dec 21, 2026 17:53 UTC). The run itself succeeded.
- The 404 is for Suomi NPP (catalogue key `snpp`, NORAD 37849). NOAA lowered the satellite from Dec 1, 2026 to about
  Dec 12, 2026 for a controlled reentry over the South Pacific (NOAA NESDIS, "NOAA to Deorbit the Suomi NPP Satellite
  after More than 15 Years in Service", Oct 19, 2026, and its Update #4 of Nov 2, 2026). CelesTrak no longer carries
  it.
- Its newest elements in `spacecraft/data/tle.json` are of 2026-12-13 17:36 UTC, kept from earlier runs, so the map
  still draws it in orbit.
- In `fetch_spacecraft.py` (the `except CelesTrakDown` branch), a 404 counts as "not carried" only for a craft not in
  the previous file (`asking not in old`). Suomi NPP is in the previous file, so its 404 is read as CelesTrak failing
  and every later lookup of the run is skipped. TDRS 10 (`tdrs10`) was kept from the previous file for that reason
  alone (elements of 2026-12-20 04:20 UTC).

## To do

1. Take Suomi NPP off the live craft: remove it from `spacecraft/catalogue.json`, or move it to the past missions with
   its end (reentered, December 2026), checked against NOAA's notice.
2. In `fetch_spacecraft.py`, treat an HTTP 404 for one craft's name or catalogue-number lookup as "no longer carried by
   CelesTrak" for that craft and go on to the next; keep "CelesTrak stopped answering" for 403, timeouts and errors
   that concern the source as a whole. A craft carried before and now answered 404 is logged by name, so the Data
   health check names it.
3. After the next Spacecraft data run, the log shows no "CelesTrak stopped answering" line and TDRS 10 has elements of
   that day.

## For Data updates

- Nothing to change in the job or its schedule. The item clears from the Data health issue by itself once the log
  line is gone.
