<p align="center"><img src="../../brand/patch/nedap-patch.svg" width="72" alt="The NEDAP mission patch"><br><sub>NASA and ESA Data Projects · © 2026 Malcolm Syme · <a href="mailto:mcsyme11@gmail.com">mcsyme11@gmail.com</a></sub></p>

# Handoff, Dec 10, 2026: Data updates to General — Parker Solar Probe drawn at the Sun

Received and done 2026-12-10 (General). Horizons could not be queried from the General chat either; the zeros come
from Horizons itself (the job's log shows 2,922 positions read for -96). `spacecraft/fetch_spacecraft.py` now treats a
position of exactly 0, 0, 0 as no position (`covered()`): it keeps the unbroken run of real rows around today, or else
the last run before today, and drops such a check point. `positions.json` was corrected the same way (Parker's samples
now end on Nov 22, 2026), the two entries were removed from `dev/known_issues.json`, and the accuracy check passes; it
notes Parker as not covered, and the map leaves it out and names it under "How to read this" until Horizons gives its
positions again.

**For the General chat** (the solar system map and `spacecraft/fetch_spacecraft.py`).

## The finding

- Since the Spacecraft data run of Dec 9, 2026 at 05:25 UTC (commit `67c423f`), `spacecraft/data/positions.json`
  holds 534 positions of 0, 0, 0 km for Parker Solar Probe (Horizons id -96): samples 1391 to 1924 of 2922, from
  2026-11-22 17:24 UTC to about 2027-04-05 UTC (6-hour steps from JD 2461019.475). Its `check` point is 0, 0, 0 as
  well. The runs up to Dec 8, 2026 18:14 UTC (`0fdb55e`) had no zeros.
- The map therefore draws Parker at the Sun today, with a jump of about 77 million km in its path line. The accuracy
  check (`dev/check_accuracy.mjs`) reports both findings ("limits" and "path"); they are listed in
  `dev/known_issues.json` (Dec 10, 2026) so that pushes are not blocked meanwhile.
- The script writes whatever numbers Horizons gives between `$$SOE` and `$$EOE`, so the zeros most likely come from
  Horizons itself (a gap or a placeholder in Parker's trajectory file for those dates); Horizons was not queried from
  the Data updates chat.

## To do

1. Query Horizons for -96 around today (vectors, Sun centre) and find what it returns for 2026-11-22 to 2027-04-05.
2. Either skip zero rows in `fetch_spacecraft.py` (and treat the range as not covered), or follow what Horizons now
   offers for Parker; then remove the two Parker entries from `dev/known_issues.json` in the same change.

## For Data updates (recorded, not yet built)

- The Spacecraft data job saved this file because nothing in its data guard looks at positions. A step that runs
  `node dev/check_accuracy.mjs` before the data is saved, keeping the previous `positions.json` when the check finds
  something new, is listed in `docs/ROADMAP.md`, section 4, for the developer's decision.
