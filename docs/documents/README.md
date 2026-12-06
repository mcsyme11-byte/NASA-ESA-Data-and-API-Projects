<p align="center"><img src="../../brand/patch/nedap-patch.svg" width="72" alt="The NEDAP mission patch"><br><sub>NASA and ESA Data Projects · © 2026 Malcolm Syme · <a href="mailto:mcsyme11@gmail.com">mcsyme11@gmail.com</a></sub></p>

# Documents

Documents made for the project and its developer (test lists, notes, letters, one-off reports), kept here for good,
also once they are finished with (decided Nov 20, 2026). Each document is kept as the file that was handed over
(usually a PDF), with its source in `source/` where it was built from one, so it can be rebuilt or changed later.
File names start with the document's date: `YYYY-MM-DD - <title>.pdf`.

| Date | Document | What it is | Source |
|---|---|---|---|
| Dec 6, 2026 | [NGS photo list](2026-12-06%20-%20NGS%20photo%20list.pdf) | The printable list of the 19 photos taken for the NEDAP Ground Station's installation plan (drone over the roof, the wall where the cables enter, the furnace room), with the NGS patch; the photos themselves are not kept in the repository, since they show where the station is, and the directions of the two GOES satellites are given only as "sky-check direction" (`docs/PRIVACY.md` of NEDAP-NGS-Data) | [HTML](source/2026-12-06%20-%20NGS%20photo%20list.html), printed to PDF in Chromium (Letter) |
| Dec 5, 2026 | [Map page layout mock-up](source/2026-12-05%20-%20Map%20page%20layout%20mock-up.html) | The mock-up for the developer's approval of three changes that fill the solar system map page's empty space: "Right now" figures in the page head, a taller map, and three panels under the map (passing soon, spacecraft news, where the spacecraft are) | — |
| Dec 5, 2026 | [Solar system map accuracy audit](2026-12-05%20-%20Solar%20system%20map%20accuracy%20audit.md) | Every kind of object on the solar system map compared with NASA/JPL Horizons and with where its kind of craft can be, after the Roman path of Dec 4, 2026: the results, what was fixed (the L1 and L2 paths, the time scale of Horizons' samples) and the open items | — |
| Dec 4, 2026 | [NEDAP Ground Station (NGS) page mock-up](source/2026-12-04%20-%20NGS%20page%20mock-up.html) | The mock-up for the developer's approval of the NGS page (`ground-station/`): the NGS patch beside the title (the logo exception), the station's status, the Earth from GOES with the last day of pictures, Meteor passes to the hour, ISS SSTV pictures and weekly packet counts, SatNOGS, how the station works, its four antennas, the privacy note and the sources; example data and drawn pictures | HTML, using the site's own style sheet |
| Dec 3, 2026 | [Solar system map mock-up](source/2026-12-03%20-%20Solar%20system%20map%20mock-up.html) | The mock-up for the developer's approval of one solar system map (the asteroid map and the spacecraft map together, with filters, ready-made views, a date slider and a filter sheet on phones), the Earth map's coordinate box with the space station photos nearest to a point, and a "Where this was taken" link on every photo with coordinates; example data | HTML, using the site's own style sheet; the world's borders from world-atlas 2.0.2 (Natural Earth data, ISC licence) in `source/2026-12-03 - World borders (world-atlas, ISC).json` |
| Dec 3, 2026 | [Menus, motion and footer mock-up](source/2026-12-03%20-%20Menus,%20motion%20and%20footer%20mock-up.html) | The mock-up approved by the developer on Dec 3, 2026: one menu sheet under the top bar on every page, motion while scrolling and NEDAP on its own line in the footer, shown on the Asteroid Tracker overview with example figures (the footer shown in part; the site keeps the full footer) | HTML, using the site's own style sheet |
| Dec 3, 2026 | [Keeping a growing site correct](2026-12-03%20-%20Keeping%20a%20growing%20site%20correct.md) | Research note after the faults of Dec 2, 2026 (cards broken by a link inside a link, a picture viewer that guessed file names, a crowded top bar and footer): their causes, what was found on keeping a site built by AI agents correct as it grows (with sources), and the checks put in place | Written in Markdown; no other source |
| Nov 20, 2026 | [Site tools test plan](2026-11-20%20-%20Site%20tools%20test%20plan.pdf) | The acceptance test plan for the site tools released on Nov 19, 2026: 14 cases (10 desktop, 3 mobile, 1 field test), each with its procedure, expected result and result, and a sign-off table; replaces the test list below. Still to be run (`docs/ROADMAP.md`, section 0) | The live doc, [NEDAP Site Tools Test Plan](https://claude.ai/artifact/9oDRQsM26zfXhv4xn4xebZ) (Claude Docs), exported to PDF |
| Nov 19, 2026 | [Site tools test list](2026-11-19%20-%20Site%20tools%20test%20list.pdf) | The developer's 14 checks of the site tools added on Nov 19, 2026 (the search, shortcuts, section links, preview cards, Lost in space, the Space Watch figures), in three sittings of about 35 minutes in total; replaced by the test plan of Nov 20, 2026 | [HTML](source/2026-11-19%20-%20Site%20tools%20test%20list.html), printed to PDF in Chromium (Letter, with the credit and page number in the footer) |

## Adding a document

1. Save the file as `docs/documents/YYYY-MM-DD - <title>.pdf` (or its own format), and its source, if any, in
   `docs/documents/source/` under the same name.
2. Add a row to the table above.
3. Run `python3 dev/brand_files.py` (the credit on the source and this README), then the checks in `docs/CHECKS.md`,
   and push.
