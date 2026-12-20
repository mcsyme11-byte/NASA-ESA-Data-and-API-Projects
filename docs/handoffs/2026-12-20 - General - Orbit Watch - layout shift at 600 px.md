<p align="center"><img src="../../brand/patch/nedap-patch.svg" width="72" alt="The NEDAP mission patch"><br><sub>NASA and ESA Data Projects · © 2026 Malcolm Syme · <a href="mailto:mcsyme11@gmail.com">mcsyme11@gmail.com</a></sub></p>

# Handoff, Dec 20, 2026: General to Orbit Watch — layout shift at 600 px

## Confirmed
- Dec 20, 2026: the page check (`dev/check_pages.py`) covers 600 and 820 px as well, to match CMGitR's format
  checks (`docs/CHECKS.md`, step 3; `docs/DESIGN.md`, section 8).

## Why
The first run at the new widths found one page with something to fix, on Orbit Watch's Close calls and collisions
page.

## What is needed
1. `orbit-watch/collisions.html` at 600 px: layout shift 0.151 (the limit is 0.1). A `div.panel` shrinks from 317 to
   278 px and moves 39 px, the order buttons (`div#owOrder.seg`) move 61 px, and a `div` moves -17 px, about 64 to
   184 ms after loading. Reserve the panel's final height in the HTML (or draw its placeholder at that height) so
   nothing moves as the data arrives.
2. Check with `python3 dev/check_pages.py --widths 600,820 --only orbit-watch/collisions.html`, then remove the
   entry from `dev/known_issues.json` and the item from `docs/ROADMAP.md` (section 5a) in the same change.

## Already done
- Found by a full run of every page at 600 and 820 px (122 page views, this the only finding), and again by a
  second run of the page alone.
- Listed in `dev/known_issues.json` (owner Orbit Watch) and `docs/ROADMAP.md`, section 5a.

## Facts to rely on
- 820 px and the other widths pass on this page.

## Open questions
- None.

## Done when
- The page check passes on `orbit-watch/collisions.html` at 600 px, and the known issue and roadmap item are
  removed.

Credit: Malcolm Syme · mcsyme11@gmail.com
