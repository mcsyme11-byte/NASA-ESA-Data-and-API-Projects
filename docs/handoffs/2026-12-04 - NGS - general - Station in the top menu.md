<p align="center"><img src="../../brand/patch/nedap-patch.svg" width="72" alt="The NEDAP mission patch"><br><sub>NASA and ESA Data Projects · © 2026 Malcolm Syme · <a href="mailto:mcsyme11@gmail.com">mcsyme11@gmail.com</a></sub></p>

# Handoff, Dec 4, 2026: Ground Station (NGS) to General — "Station" in the top menu

## Confirmed answers (Dec 4, 2026)

- The NGS page mock-up (`docs/documents/source/2026-12-04 - NGS page mock-up.html`) was approved by the developer on
  Dec 4, 2026, with the NGS patch beside the page title (the logo exception already recorded in `CLAUDE.md` and
  `docs/DESIGN.md`).
- Decided Dec 4, 2026: the NGS page gets **its own item in the top menu**, labelled **Station**, after Map:
  Asteroids, Mars, Images, Space Watch, Learn, Map, Station. It links to `ground-station/`.
- **Only when the page is published.** `ground-station/` has no page yet; the Ground Station (NGS) chat builds it and
  sends a short note when it goes live. Until then the menu stays as it is.

## Tested on Dec 4, 2026 (the developer asked for the top bar to be checked with care)

A seventh item was added to a temporary copy of a page (not committed) and measured with the real `shared/theme.css`
and `shared/footer.js` at 901, 920, 960, 1000, 1040, 1041, 1080, 1120, 1160, 1200, 1280, 1366, 1440 and 1920 px:

| Label | Result |
|---|---|
| Station | Fits at every width: one row, the bar's normal 65 px height, at least 24 px clear of the NEDAP name (at 901 px), no sideways scrolling, "More" and the search and colour buttons unchanged |
| NGS | Fits at every width (at least 35 px clear at 901 px) |
| Ground Station | Breaks: the page scrolls sideways between 901 and 928 px (by up to 28 px) |

Up to 900 px the labels give way to the Menu button, which lists the parts of the site from `SECTIONS`, so the
phone menu needs no separate change.

## Requested of General, when the page goes live

1. The menu on every page: `<a href="../ground-station/">Station</a>` after Map (with `aria-current="page"` on the
   NGS pages), changed through an HTML parser as `CLAUDE.md` requires; the home page with its own relative path.
2. `SECTIONS` in `shared/footer.js`: a part for the NEDAP Ground Station, so the menu sheet, the phone menu and the
   footer list it; `PAGES` for the page trail.
3. `CLAUDE.md` ("Every page's menu is …") and `docs/DESIGN.md` ("Top bar"): the menu with Station.
4. The page check at every width (`dev/check_pages.py`), with a look by eye at the top bar between 901 and 1040 px,
   where the room is tightest, and `dev/compare_pages.py --all`, since every page changes.
