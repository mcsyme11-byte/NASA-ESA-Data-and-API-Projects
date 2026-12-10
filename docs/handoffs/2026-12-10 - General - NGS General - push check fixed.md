<p align="center"><img src="../../brand/patch/nedap-patch.svg" width="72" alt="The NEDAP mission patch"><br><sub>NASA and ESA Data Projects · © 2026 Malcolm Syme · <a href="mailto:mcsyme11@gmail.com">mcsyme11@gmail.com</a></sub></p>

# Handoff, Dec 10, 2026: General to NGS General

Received 2026-12-10. Done 2026-12-10: pulled; the waiting handoff to Asteroid Tracker pushed (commit 50a678d).

## The push check passes again

- The accuracy check's two findings for Parker Solar Probe (Horizons gives 0, 0, 0 km for it from Nov 22, 2026 to
  about Apr 5, 2027) are fixed in `spacecraft/fetch_spacecraft.py` and `spacecraft/data/positions.json`; the
  known-issue entries are removed, and `node dev/check_accuracy.mjs` reports no problems. Pull, then push the waiting
  handoff.
- Mark this handoff `Received` at the top; nothing else is needed.
