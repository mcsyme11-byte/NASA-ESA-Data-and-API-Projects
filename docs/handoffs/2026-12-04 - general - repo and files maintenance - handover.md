<p align="center"><img src="../../brand/patch/nedap-patch.svg" width="72" alt="The NEDAP mission patch"><br><sub>NASA and ESA Data Projects · © 2026 Malcolm Syme · <a href="mailto:mcsyme11@gmail.com">mcsyme11@gmail.com</a></sub></p>

# Handoff: General → Repo/Files Maintenance — the repository and the project-wide files

Dec 4, 2026. Written by the General chat (until today the General/Files/Repo chat) for the new Repo/Files
Maintenance chat. The developer gives that chat its own instructions for repository checks; where they differ from
this note, the developer's instructions apply.

## Confirmed answers

- Decided Dec 4, 2026: the General/Files/Repo chat is split. The maintenance of the GitHub repository and the
  project-wide files moves to a new chat, **Repo/Files Maintenance**; the old chat continues as **General**.
- The developer provides the Repo/Files Maintenance chat with specific instructions for repository checks.

## Open question for the developer

- Which chat now looks after the parts of the site the General/Files/Repo chat used to own besides the files: the home
  page, the top menu, the footer and the shared look (`shared/`), the Learn section (`learn/`) and the solar system map
  (`map/`). Until this is answered, nothing in those folders is moved between chats.

## State of the repository at the handover

- `main` at `aec7d96` (a data update) after `07afbe4`, the last change from the General chat (the footer's tools
  beside the name), with the Project Record rebuilt automatically after it.
- Version tag `2026120406` on every page and script; `VERSION` in `sw.js` is `nedap-2026120406` and in
  `sky-finder/sw.js` `sky-finder-2026120406`.
- The last full page check (Dec 4, 2026, run by the check before pushing): 236 page views, none with something to fix.
  `dev/check_html.py`, `dev/check_wording.py`, `dev/check_styles.py` and `dev/check_docs.py` report no problems.
- `dev/known_issues.json` is empty.
- Handoffs sent on Dec 4, 2026 and their state: the solar system map (Data Updates, Asteroid Tracker) and the solar
  wind chart (Space Weather) were done by those chats; the Spacecraft filter note to Image Explorer is for information
  only.
- The repository was renamed on GitHub; pushes print "This repository moved" because the clone's `origin` still uses
  the old lower-case address. GitHub forwards it; `git remote set-url origin
  https://github.com/mcsyme11-byte/NASA-ESA-Data-and-API-Projects.git` removes the notice.

## What the work involves (as done until Dec 4, 2026)

- The project-wide files: `CLAUDE.md`, `README.md`, `CHANGELOG.md`, `docs/` (PROJECT-NOTES, ROADMAP, HISTORY,
  CHECKS, DESIGN, DATA-SOURCES, CLAUDE-PROJECT-SETUP, documents, handoffs), `CREDITS.md` and the information pages.
- Repo-wide and site-wide checks, step by step as set out in `docs/CHECKS.md` (steps 1 to 6 and the rules learned
  from each review). When a step finds something a check let through, the check is extended in the same change.
- The checking scripts in `dev/` (`check_*.py`, `compare_pages.py`, `brand_files.py`, `build_search.py`,
  `build_social.py`) and the hook `.githooks/pre-push`. The data scripts (`dev/datajob.py`, `dev/data_health.py`,
  `dev/data_jobs.json`), the data workflows and `shared/data/status/` belong to the Data Updates chat.
- `docs/ROADMAP.md`: finished items removed with their indented lines, never a section heading; findings for another
  chat go to it as a handoff, into `dev/known_issues.json` and into the roadmap.

## Working notes learned in practice

- **The check before pushing takes time.** A change to a shared file makes `git push` run the page check on every
  page (about 236 views, 30 to 50 minutes). The push is run in the background with a long time limit (two hours) and
  watched; it is never skipped with `--no-verify` and never forced.
- **Data jobs push during that time.** If the push is refused because `main` moved ("cannot lock ref"), `git pull
  --rebase` and push again; when the rebase brought in only data, the hook recognises the already-checked change and
  the second push is quick.
- **The version tag** is raised in one search and replace over `.html` and `.js` files, together with both
  `VERSION` lines; another chat may raise it the same day, so the current tag is read from the pages first.
- **Pages are changed by scripts only through an HTML parser**, then `python3 dev/check_html.py`.
- **New files:** `git add` first, then `python3 dev/brand_files.py` adds the credit and patch.
- **Visual changes** are compared with the live site by `python3 dev/compare_pages.py` (`--all` after a change to a
  shared file), and a change to a shared file or to more than five pages is reviewed by a fresh agent before pushing.
- **The Project Record** is never built or committed by hand; a few minutes after a push, `git fetch` and `git log -1
  origin/main` show "Project Record rebuilt (automatic)".
- The workspace cannot reach NASA's or ESA's servers; pages that load their data are tested with stand-in answers
  (Playwright `page.route`), and the real data is checked on the live site.

## Places that still name the General/Files/Repo chat

Updated once the open question above is answered: `CLAUDE.md` (the Learn section line), `docs/CLAUDE-PROJECT-SETUP.md`
(the list of chats and the project instructions in it, which are also pasted into the Claude project's settings),
`learn/README.md`, and the first testing item of `docs/ROADMAP.md`. Entries in `CHANGELOG.md`, `docs/HISTORY.md`,
`docs/documents/` and older handoffs are records and keep the name they had.
