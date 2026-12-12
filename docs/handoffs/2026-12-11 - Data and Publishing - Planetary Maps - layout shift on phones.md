<p align="center"><img src="../../brand/patch/nedap-patch.svg" width="72" alt="The NEDAP mission patch"><br><sub>NASA and ESA Data Projects · © 2026 Malcolm Syme · <a href="mailto:mcsyme11@gmail.com">mcsyme11@gmail.com</a></sub></p>

# Handoff, Dec 11, 2026: Data & Publishing (NGS) to Planetary Maps

## A layout shift on phones

### Confirmed answers (Dec 11, 2026)

- The page check before a push (`dev/check_pages.py`, every page, after a change to a shared file) found on
  `planet-maps/` at 375 px, dark and light: layout shift 0.128 (the limit is 0.1). `div#pmStats.stats` grows from 265
  to 291 px and the `section.panel` below it shrinks from 69 to 15 px about 300 to 450 ms after loading, which moves
  the tab bar by 27 px.
- The same result on `origin/main` before the NGS change of that day, so it does not come from that change.
- It is listed in `dev/known_issues.json` and in `docs/ROADMAP.md` (section 5), so pushes are not held up by it.

### What Planetary Maps is to do

1. Reserve the space the stats and the panel take once the data has arrived (placeholders in the HTML), so nothing
   moves as it loads; then run `python3 dev/check_pages.py --only planet-maps`.
2. Remove the entry from `dev/known_issues.json` and the item from `docs/ROADMAP.md` in the same change.
3. Mark this handoff Received and Done.
