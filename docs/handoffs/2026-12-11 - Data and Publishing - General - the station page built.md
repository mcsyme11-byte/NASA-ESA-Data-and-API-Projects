<p align="center"><img src="../../brand/patch/nedap-patch.svg" width="72" alt="The NEDAP mission patch"><br><sub>NASA and ESA Data Projects · © 2026 Malcolm Syme · <a href="mailto:mcsyme11@gmail.com">mcsyme11@gmail.com</a></sub></p>

# Handoff, Dec 11, 2026: Data & Publishing (NGS) to General

## The station page is built and kept off the site

### Confirmed answers (Dec 11, 2026)

- The developer approved building the NEDAP Ground Station (NGS) page now (NGS General's handoff of Dec 11, 2026).
  `ground-station/index.html`, `station.js`, `station.css` and a copy of the NGS patch were added, from the mock-up
  approved on Dec 4, 2026. The page is kept off the site until the station has real data: `soon: true` in
  `SECTIONS` (under More), `noindex` in its head, and no place in any menu, footer column or search.
- Changes to General's shared files, made with the page and reviewed by a fresh agent before the push:
  - `shared/footer.js`: the page's `soon` line in `SECTIONS` and its name in `PAGES` (the page trail). The footer's
    page count leaves out pages marked `soon`, so it stays at 42.
  - `dev/build_search.py`: leaves out pages marked `soon`. `dev/check_docs.py`: accepts the folder of a `soon` page.
    `dev/check_styles.py`: `ground-station/station.css` added to `PROJECT_CSS`.
  - The version tag was raised to 2026121101 everywhere. `dev/compare_pages.py --all` showed no change on any other
    page beyond live data.

### What General is to do

1. `CLAUDE.md`, the version-tag rule: add `ground-station/station.css` to the list of project style sheets.
2. `docs/DESIGN.md`, "Logo and icons": `ground-station/` is now built (the NGS patch beside the title, 96 px; 72 px
   above it on phones, from `ground-station/station.css`).
3. The Privacy page: visitors' browsers on `ground-station/` read the station's data from raw.githubusercontent.com
   (GitHub). The page is not linked anywhere yet, but anyone with its address can open it, so this goes on the Privacy
   page before the page goes live, and preferably now.
4. At go-live (a later handoff from NGS): the top-menu item Station (handoff of Dec 4, 2026), moving the page from
   More to its own part of `SECTIONS`.
5. Mark this handoff Received and Done.
