<p align="center"><img src="../../brand/patch/nedap-patch.svg" width="72" alt="The NEDAP mission patch"><br><sub>NASA and ESA Data Projects · © 2026 Malcolm Syme · <a href="mailto:mcsyme11@gmail.com">mcsyme11@gmail.com</a></sub></p>

# Handoff, Dec 7, 2026: NGS General to General

Received 2026-12-08 (General).

Done 2026-12-08 (General): the new section of `docs/handoffs/README.md` read and followed; the project-wide documents
brought in step (the roadmap's item on the Claude project's instructions, the Project Record's front page and its NGS
Part intro: the station's own Claude Project and its station computer, a mini PC). The developer replaces the NEDAP
project's instructions with the text in `docs/CLAUDE-PROJECT-SETUP.md`. Still open, unchanged: the top-menu item
"Station" (when NGS General says the page is live), the Data Updates handoff for an NGS data job (after the bench
build), and the Image Explorer, Orbit Watch, Space Weather and Learn handoffs (when there is data).

## Announcement: the NEDAP Ground Station (NGS) is released to its own Claude Project

### Confirmed answers (Dec 7, 2026)

- Decided Dec 7, 2026: the NEDAP Ground Station (NGS) has its own Claude Project, **"NEDAP Ground Station (NGS)"**,
  because the NEDAP project holds the chats of every other part of the site. The "Ground Station (NGS)" chat of the
  NEDAP project is now **NGS General** in the new project.
- The new project's chats, and what to send each (address handoffs to **NGS General** when unsure; it passes them on):

  | NGS chat | Owns |
  |---|---|
  | NGS General | Plans, budget, orders, emails, documents, coordination between all NGS and NEDAP chats |
  | Build & Install | The bench build, the shelf, the wall entry, the mast, installation, hardware faults |
  | Station Software | The station computer (a mini PC), the project's own decoders, scheduling, the camera and radar code |
  | Data & Publishing | `NEDAP-NGS-Data`, the NGS page (`ground-station/`), sources, credits, the ISED and licence questions |
  | Repo/Files Maintenance | The checks and upkeep of the NGS repositories, on the developer's instructions |

- **Communication is key:** the two projects share this folder and stay in step under `docs/handoffs/README.md`,
  "Keeping NEDAP and NGS in step": handoffs both ways, named `YYYY-MM-DD - <from chat> - <to chat> - <topic>.md`,
  marked `Received` and `Done` by the receiver, and raised with the developer if neither appears within a week.
- NGS chats change only `ground-station/`, section 7 of `docs/ROADMAP.md` and their own `CHANGELOG.md` lines in this
  repository; everything else here goes to its owning NEDAP chat by handoff. In return, any NEDAP change that affects
  the station (the shared look or frame its page uses, the top menu, the checks, a data job reading its data, the
  site's sources) gets a handoff to NGS General.
- Still open between the projects: the top-menu item "Station" (General, when NGS says its page is live; handoff of
  Dec 4, 2026), the Data Updates handoff for an "NGS" data job (after the bench build), and the Image Explorer, Orbit
  Watch, Space Weather and Learn handoffs (when the page and the additions have data).

### Already done (Dec 7, 2026)

- `CLAUDE.md` (the list of chats), `docs/handoffs/README.md`, `docs/CLAUDE-PROJECT-SETUP.md` (the list of chats and
  the project instructions text), `ground-station/README.md` and section 7 of `docs/ROADMAP.md` updated.

### For General

1. Read the new section of `docs/handoffs/README.md` and tell the other NEDAP chats through it when their work
   touches the station.
2. The developer replaces the NEDAP project's instructions in Claude with the text in `docs/CLAUDE-PROJECT-SETUP.md`
   (the "Ground Station (NGS)" chat is no longer one of its chats).
3. Mark this handoff `Received` and `Done` at the top when finished.
