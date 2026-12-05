<p align="center"><img src="../../brand/patch/nedap-patch.svg" width="72" alt="The NEDAP mission patch"><br><sub>NASA and ESA Data Projects · © 2026 Malcolm Syme · <a href="mailto:mcsyme11@gmail.com">mcsyme11@gmail.com</a></sub></p>

# Handoff, Dec 5, 2026: General to Data updates — check points for the solar system map's accuracy check

**Done Dec 5, 2026 by the General chat** in `spacecraft/fetch_spacecraft.py` (the map's own fetch script): each
craft's `check` position, with Juno around Jupiter, TESS from Horizons and the planets from Horizons in the same change.
Nothing is left for Data updates beyond watching the first run's log (the job starts by itself after a change to its
script) and the daily Data health check.

## Confirmed answers (Dec 5, 2026)

- Decided Dec 5, 2026: the solar system map is checked for accuracy before every push and on GitHub
  (`dev/check_accuracy.mjs`, `docs/CHECKS.md`, "The accuracy check"), after the path of the Roman telescope was drawn
  wrongly on Dec 4, 2026. The audit is `docs/documents/2026-12-05 - Solar system map accuracy audit.md`.
- The check already compares every craft's position at its sample times with the samples, and the planets and the Moon
  with values copied from Horizons for Dec 5, 2026 (`dev/accuracy_reference.json`). It cannot yet compare the map's
  interpolation between samples with Horizons on later dates, because the workspace cannot reach Horizons.

## Requested of Data updates

1. In the spacecraft job (`spacecraft/fetch_spacecraft.py`, `spacecraft-data.yml`), for each craft in `positions.json`,
   one extra Horizons vector at a moment half-way between two samples near today, saved beside the samples, for example
   `"check": [jd_tdb, x, y, z]` (km, the same centre and frame as the samples). Following `docs/DATA-UPDATES.md` for a
   change to a data file's format: the map ignores the new field.
2. A run of the job (workflow_dispatch) before the change is relied on, with the log looked at.
3. A note back to General when it is in, so `dev/check_accuracy.mjs` compares the map's position at that moment with
   the check point (allowed: a few kilometres for the Moon and Mars orbiters, about 100 km for craft near L1 and L2).

## Notes

- Horizons gives sample times in TDB; since Dec 5, 2026 the map moves them to UTC when it reads them (`buildCraft` in
  `spacecraft/spacemap.js`). The check point keeps its TDB time, as the samples do.
