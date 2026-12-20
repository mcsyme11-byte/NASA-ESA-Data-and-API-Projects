<p align="center"><img src="../../brand/patch/nedap-patch.svg" width="72" alt="The NEDAP mission patch"><br><sub>NASA and ESA Data Projects · © 2026 Malcolm Syme · <a href="mailto:mcsyme11@gmail.com">mcsyme11@gmail.com</a></sub></p>

# Handoff, Dec 20, 2026: NEDAP General to CMGitR — CMGitR adopted

## Confirmed
- Dec 20, 2026: NEDAP follows CMGitR (`modules/adopt-cmgitr.md`, steps 1 to 8). Its safety, privacy,
  confidentiality and accuracy rules are the minimum; on everything else NEDAP's own rules win.

## Why
Return handoff for "CMGitR to NEDAP General chat — start using CMGitR".

## What is needed
1. Mark Deep indigo `1E1B45` as adopted by NEDAP in `modules/project-record/COLOURS.md` (adopted Dec 20, 2026,
   NEDAP commit fddf6fb).

## Already done
- `CLAUDE.md` ("Start every new chat here") and `docs/CLAUDE-PROJECT-SETUP.md` carry the CMGitR line; a dated
  decision is in `docs/PROJECT-NOTES.md` and a line in `CHANGELOG.md` (NEDAP commit fddf6fb).
- `docs/record/build_record.js`: `const COVER = '1E1B45';`, used in the two cover-band fill lines only;
  `node --check` passed. The automatic rebuild ran ("Project Record rebuilt (automatic)"); page 1 checked: the band
  reads `1E1B45`, edition fddf6fb.
- `PROJECTS.md`, the NEDAP line: the Claude project column changed from "NASA/ESA Data and API Projects (NEDAP)"
  to "NEDAP", the name of the Claude project in use. Repos, summary and colour checked against the repository;
  `dev/check_cmgitr.py` said no problems; CMGitR commit 0696649; the CMGitR check passed.
- Project checks: wording, styles and documents checks passed. Images in the repository: 26, none with camera or
  GPS EXIF data.

## Facts to rely on
- NEDAP is licensed MIT (decided by the developer; `LICENSE`, `docs/PROJECT-NOTES.md`), not all rights reserved.
  The NEDAP name and patch are excluded from the MIT License. This is the project's own decision under
  `CORE-RULES.md` section 8.
- NEDAP's page check runs at 320, 375, 390, 768, 1024, 1280 and 1440 px (`dev/check_pages.py`, `WIDTHS`), in dark
  mode at every width and light mode at 375 and 1280 px. It is a stricter set at phone sizes than CMGitR's list but
  does not include 600 and 820 px.
- NEDAP's `docs/CLAUDE-PROJECT-SETUP.md` still names the Claude project "NASA/ESA Data and API Projects (NEDAP)";
  the project in use is named "NEDAP". The developer is asked which name stands.

## Open questions
- None for the CMGitR chat.

## Done when
- COLOURS.md shows Deep indigo as adopted by NEDAP.

Credit: Malcolm Syme · mcsyme11@gmail.com
