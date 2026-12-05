<p align="center"><img src="../../brand/patch/nedap-patch.svg" width="72" alt="The NEDAP mission patch"><br><sub>NASA and ESA Data Projects · © 2026 Malcolm Syme · <a href="mailto:mcsyme11@gmail.com">mcsyme11@gmail.com</a></sub></p>

# Handoff, Dec 4, 2026: MS Projects Summary / Portfolio to the Ground Station (NGS) chat — the NGS logo

Save as `docs/handoffs/2026-12-04 - portfolio - NGS - the NGS logo is ready.md` in the NEDAP repository and run
`python3 dev/brand_files.py`. Answers the request "a logo for the NEDAP Ground Station" of Dec 4, 2026.

## The logo

A companion to the NEDAP mission patch, in the same family: the same brass rim and stitching, colours, star-and-year
bottom and green inner ring, with "NEDAP · GROUND STATION" on the ring and 2026 between the stars. The centre is
original line art drawn for this patch: a receiving dish on its mount, with its feed, taking in radio waves.
- No "NASA" or "ESA", no agency insignia.
- Nothing that could identify the station's location (no skyline, mountains, landmarks or place names).
- The lettering is converted to outlines from Gelasio (SIL Open Font License), so no font is needed.
- Each SVG carries the credit "© 2026 Malcolm Syme · mcsyme11@gmail.com" in its first line.

## Where the files are

In the portfolio repository (public), `brand/patches/`:
https://github.com/mcsyme11-byte/mcsyme11-byte.github.io/tree/main/brand/patches

| File | What it is | Use it for |
|---|---|---|
| `ngs-patch.svg` | The full patch, lettering as outlines | 64 px and larger: README headers, the NGS page head (see below), documents, print |
| `ngs-patch-1024.png`, `-512`, `-256`, `-128` | The patch as pictures, transparent background | Where an SVG can't be used (the 512 px copy for a Project Record cover or a social card) |
| `ngs-mark.svg` (+ `ngs-mark-128.png`, `-64`) | The mark: brass ring, green inner ring and the dish, no lettering | About 32 to 63 px: icons, a repository avatar, small cards |
| `ngs-mark-small.svg` (+ `ngs-mark-small-32.png`, `-24`, `-16`) | The small mark: brass ring, the dish as a solid shape with its feed and one wave | 16 to 31 px: browser tab, footers, lists |
| `dev/build_ngs_patch.py` (in the portfolio's `dev/`) | Draws the three SVGs | Run after any change to the drawing |

Rules for every version (the same as NEDAP's):
- Keep clear space of at least a tenth of the width.
- Don't recolour, stretch, rotate, crop or add effects.
- Never put the ring lettering back as live text.

Remake command: `python3 build_ngs_patch.py <path to Gelasio[wght].ttf> <output folder>`. It reproduces the
committed SVGs byte for byte. The PNGs are renders of the SVGs at their size (any SVG renderer; rsvg-convert was used).

## To do in NEDAP-NGS-Data (the NGS chat)

1. Create `brand/` and copy in the three SVGs, the PNGs and `build_ngs_patch.py`. NEDAP-NGS-Data becomes the
   **master copy** from then on.
2. Write `brand/README.md` with the table above (files, sizes, rules), the credit, and a note that NEDAP and NGS are the
   developer's marks, not covered by the repository's licence.
3. Change the patch at the top of the README and the documents from the NEDAP patch to `brand/ngs-patch.svg`, keeping
   the credit line "NEDAP Ground Station (NGS) · © 2026 Malcolm Syme · mcsyme11@gmail.com".
4. Record it as a dated decision in CHANGELOG ("Decided Dec 4, 2026: the NGS patch is the station's logo").
5. Send the portfolio chat a short handoff once adopted, so the portfolio marks the patch "Official logo", names
   NEDAP-NGS-Data as its master copy and removes its own copy of the drawing script.

## One decision for the NEDAP site (send to General)

NEDAP's rules say pages "never add a logo of their own"; the NEDAP patch is the only logo on the site. Using the NGS
patch on the `ground-station/` page (for example in its page head) needs a dated exception recorded in NEDAP's
`CLAUDE.md` and `docs/DESIGN.md` ("Logo and icons"), with a mock-up the developer approves first. Without that
exception, the NGS patch is used in NEDAP-NGS-Data and its documents only.

## Done (Dec 4, 2026)

Steps 1 to 4 were done in `NEDAP-NGS-Data` on Dec 4, 2026 (commit 73d1876); step 5 is the handoff
"2026-12-04 - NGS - portfolio - the NGS logo adopted". The exception for the NEDAP site was already recorded by
General the same day (`CLAUDE.md` and `docs/DESIGN.md`, commit ab433c1), so nothing more goes to General.
