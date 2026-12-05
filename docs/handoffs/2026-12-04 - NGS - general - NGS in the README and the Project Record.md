<p align="center"><img src="../../brand/patch/nedap-patch.svg" width="72" alt="The NEDAP mission patch"><br><sub>NASA and ESA Data Projects · © 2026 Malcolm Syme · <a href="mailto:mcsyme11@gmail.com">mcsyme11@gmail.com</a></sub></p>

# Handoff, Dec 4, 2026: Ground Station (NGS) to General — NGS in the README and the Project Record

**Done Dec 4, 2026:** items 1 to 3 (`README.md`, "The projects" and "How it fits together"; `docs/record/front.md`,
"Where things stand" and "Next").

## Confirmed answers (Dec 4, 2026)

- The NEDAP Ground Station (NGS) is a planned part of NEDAP (decided Dec 4, 2026): a receiving station built by the
  developer (an L-band dish for GOES full-Earth pictures, a 137 MHz antenna for Meteor weather pictures and ISS
  signals, a UHF antenna for the SatNOGS network), decoded by a Raspberry Pi and shown on the site beside the agencies'
  data. It adds to the site's sources and replaces none.
- Status: planned; parts not yet ordered; its page (`ground-station/`) is not built and starts as a mock-up. Its data
  repository, `NEDAP-NGS-Data` (https://github.com/mcsyme11-byte/NEDAP-NGS-Data), was set up on Dec 4, 2026.
- The plan is in `docs/handoffs/2026-12-04 - portfolio - NGS - the ground station.md`; the to-dos are section 7 of
  `docs/ROADMAP.md`. The station's location is never published.

## Requested of General

The developer asked for NGS to appear in the README like the other parts of the site. These are General's files:

1. `README.md`, "The projects": a part for the NEDAP Ground Station (NGS) with the status **Planned**, in the same table
   form as the others. Suggested row: NEDAP Ground Station (NGS) | A receiving station built for the project: live
   full-Earth pictures from a GOES weather satellite, Meteor weather pictures, ISS events and SatNOGS observations,
   received first-hand and shown beside the agencies' data | Received by the station: NOAA GOES; Roshydromet/Roscosmos
   Meteor; ARISS; SatNOGS (CC BY-SA 4.0) | **Planned**. Link the name to the data repository, not to `ground-station/`,
   which does not exist yet (`dev/check_docs.py` checks links).
2. `README.md`, "How it fits together": `ground-station/` (planned) and the companion repository `NEDAP-NGS-Data`.
3. `docs/record/front.md`: NGS in "Where things stand" and among the plans.

The NGS patch (adopted Dec 4, 2026; master copy in `NEDAP-NGS-Data/brand/`) stays out of the README and the Project
Record: the logo exception covers the NGS pages and `NEDAP-NGS-Data` only. The README keeps the NEDAP patch.

When the NGS page is published, the NGS chat changes the status to **Live** and adds NGS to every full list
(`CLAUDE.md`'s table, `SECTIONS`, the About page and the rest), following `docs/CHECKS.md` for a new page.
