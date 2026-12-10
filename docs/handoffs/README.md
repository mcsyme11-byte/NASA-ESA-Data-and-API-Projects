<p align="center"><img src="../../brand/patch/nedap-patch.svg" width="72" alt="The NEDAP mission patch"><br><sub>NASA and ESA Data Projects · © 2026 Malcolm Syme · <a href="mailto:mcsyme11@gmail.com">mcsyme11@gmail.com</a></sub></p>

# Handoffs

When a chat ends partway through work, it leaves a handoff file here so the next chat can pick up exactly where it
stopped. Name: `YYYY-MM-DD - <project> - <topic>.md`. Confirmed answers go at the top and override older notes.

## Where a handoff goes (decided Dec 4, 2026)

- Work in a project's or tool's folder: that project's chat.
- A scheduled data job, its schedule or the format of a data file: Data Updates.
- The NEDAP Ground Station (`ground-station/`, `NEDAP-NGS-Data`): NGS General, in the separate Claude Project "NEDAP
  Ground Station (NGS)" (since Dec 7, 2026), which passes it on to its own chats.
- Anything else, including the home page, the top menu, the footer, `shared/`, Learn, the solar system map, the list
  of chats and the project-wide documents (`CLAUDE.md`, the README, `docs/CLAUDE-PROJECT-SETUP.md`): General.
- Repo/Files Maintenance takes no handoffs. It runs the repository checks and upkeep on the developer's instructions.

A chat reads the latest handoff addressed to it (its name in the file name); a handoff addressed to another chat is
not an instruction to it.

## Keeping NEDAP and NGS in step (decided Dec 7, 2026)

The NEDAP Ground Station moved to its own Claude Project on Dec 7, 2026, with five chats: NGS General (plans, budget,
orders, documents, coordination), Build & Install, Station Software, Data & Publishing, Repo/Files Maintenance and Finance (funding and
grants, since Dec 10, 2026). The two Claude Projects
share this folder, so neither is left behind:

- **Name:** `YYYY-MM-DD - <from chat> - <to chat> - <topic>.md`, for example
  `2026-12-08 - NGS General - General - Station in the top menu.md`.
- **NGS to NEDAP:** anything an NGS chat needs from a NEDAP chat (the top menu, the footer, `shared/`, a data job, the
  checks, the project-wide documents) goes here as a handoff to that chat. NGS chats change only `ground-station/`,
  section 7 of `docs/ROADMAP.md` and their own `CHANGELOG.md` lines in this repository.
- **NEDAP to NGS:** any change that affects the station (the shared look or frame its page uses, the checks, a data
  job that reads its data, a decision about the site's sources) goes here as a handoff to NGS General.
- **Between the NGS chats:** handoffs that mention anything private go in `NEDAP-NGS-Private/handoffs/`; the rest may
  go here.
- **Received and done:** the receiving chat adds `Received YYYY-MM-DD` at the top when it reads a handoff and
  `Done YYYY-MM-DD: <what was done>` when it is finished, so the sender can see it landed. A handoff with neither
  after a week is raised with the developer.
- **Start of every chat, in both projects:** read the handoffs here addressed to it (NGS chats also read
  `NEDAP-NGS-Private/handoffs/`).
- No handoff in this folder names or implies the station's location.
