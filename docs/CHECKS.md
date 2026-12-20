<p align="center"><img src="../brand/patch/nedap-patch.svg" width="72" alt="The NEDAP mission patch"><br><sub>NASA and ESA Data Projects · © 2026 Malcolm Syme · <a href="mailto:mcsyme11@gmail.com">mcsyme11@gmail.com</a></sub></p>

# Repo-wide and site-wide checks

The fixed procedure for checking the whole repository and the whole site (decided Nov 18, 2026, after a repo-wide check
left CLAUDE.md, the About page, the home page's description, the app description and the Claude project text still
naming three projects a day after Orbit & Space Watch went live). It is written down so that no step depends on memory.

## The check before every push (decided Nov 18, 2026)

Every copy of the repository runs `sh dev/setup.sh` once, before its first commit. From then on `git push` first runs
`.githooks/pre-push`: step 1 below in full and the page check (step 3) for the pages the push changes (all pages when a
file in `shared/` changed), at 375 and 1280 px. A push that fails is not sent; the findings are fixed and the push is
repeated. When a push is refused only because another chat pushed first, pull with rebase and push again: the
hook remembers changes that already passed the page check and does not run it again for them. `git push --no-verify` is not used. GitHub runs step 1 and the page check of every page after every push
(`.github/workflows/checks.yml`), so a copy without the hook is still caught. A finding that belongs to another chat
is handed to it and listed, with its owner and date, in `dev/known_issues.json` and `docs/ROADMAP.md`: the page check
then shows it as known and does not fail on it, and reports it as overdue after 14 days.

## When it is used

- whenever a repo-wide or site-wide check, review or tidy-up is asked for;
- after a project, tool or page is added, renamed or removed (steps 1, 2 and 4 at least);
- before a large change across several projects is reported as finished.

## How it is used

1. Every step below is done, in order. A check is not finished while any step is left out.
2. Every finding is fixed in the same change, or written into `docs/ROADMAP.md` with the reason it waits (for example a
   missing data file that the Data updates chat produces).
3. When a finding shows that a document or check let the problem through, the document or check is corrected too, so
   the same problem is caught automatically next time (a line in `dev/check_docs.py`, `dev/check_styles.py` or this
   list).
4. The report to the developer lists each step with what was found and fixed, or "nothing found", and ends with links
   to the pages changed (CLAUDE.md, "Links in every report").

## The one list of what is on the site

`SECTIONS` in `shared/footer.js` is the list of every live page, by section. Every other description of the site is
compared with it. A page not yet published carries `{ soon: true }` there and is left out everywhere else.

## Step 1. The automatic checks

All five pass with no problems (GitHub runs them after every push; run them by hand first):

```
python3 dev/check_html.py       # the structure of every page's HTML: no link or button inside another, no misnested
                                # or unclosed tag, no id used twice, alt text on every picture (since Dec 3, 2026)
python3 dev/check_wording.py    # professional wording, no AI slop, no personal details, no keys
python3 dev/check_styles.py     # shared components only, no page styles, one version tag, project tab bars
python3 dev/check_docs.py       # every place below names every live project; roadmap shape; links between documents;
                                # every page's preview card tags (dev/build_social.py --check); the credit and patch
                                # on every document and file of code (dev/brand_files.py --check)
node dev/check_accuracy.mjs     # what the solar system map shows is true (since Dec 5, 2026; "The accuracy check" below)
```

## Step 2. Every place that describes the whole site

Each is read and compared with `SECTIONS`. `dev/check_docs.py` checks the names in the places marked (auto); the
wording, the descriptions and the dates are read by hand in all of them.

| Place | What it must hold |
|---|---|
| `CLAUDE.md`, the table at the top (auto) | A row for every live project and tool: section, name, folder, what it is, live since; the list of site pages under it |
| `README.md` (auto) | Every project and tool in its tables with a link and its data sources; the folder tree with every folder; no "three projects" |
| `docs/record/front.md` (auto) | The opening sentence; a row per project and tool in "The projects at a glance", none called "Planned" once live; "Where things stand" current to the day |
| `about/index.html` (auto) | Every project and tool named and linked under "The projects" |
| `index.html` (auto) | The `<meta name="description">` naming the three projects and Orbit & Space Watch; the lede; a card or link for every project and tool |
| `site.webmanifest` (auto) | The `description` naming the three projects and Orbit & Space Watch |
| `space-watch/index.html` (auto) | A linked card for every Orbit & Space Watch tool |
| `docs/CLAUDE-PROJECT-SETUP.md` (auto) | The project description and instructions naming every project and tool, and the list of chats. When this changes, the developer is told to paste the new text into the Claude project's settings |
| `shared/footer.js` (auto) | `SECTIONS`: every live page, `soon: true` gone once published; `NAMES`: a Back-button name for every page |
| `docs/record/build_record.js` (auto) | Every project's README in `PARTS`, in the site's order; every new document in its proper Part |
| `docs/PROJECT-NOTES.md` | A section per project or tool with its decisions; dated decisions for anything new |
| `docs/DATA-SOURCES.md` | Every source each live page uses, checked against the agency's documentation, with its credit line |
| `CREDITS.md` and `credits/index.html` | Every data source and library, the same in both |
| `privacy/index.html` | Every outside service that visitors' browsers contact, and anything the site stores |
| `data-collection/index.html` and `dev/data_jobs.json` | Every scheduled data job (owned by the Data updates chat: findings go to it as a handoff) |
| `docs/DESIGN.md` and `design/index.html` | Every shared component in `shared/theme.css`, listed and shown; every class in `SHARED` of `dev/check_styles.py` |
| Each project's own `README.md` | Its pages and files as they are in its folder |
| `docs/ROADMAP.md` | Nothing finished left in it; every pending item from the last changes added |

## Step 3. The page check

`dev/check_pages.py` opens every page and view in a real browser at 320, 375, 390, 600, 768, 820, 1024, 1280 and 1440 px, with
other sites out of reach, and reports pages wider than the screen, text cut off or running off the screen, chart
labels cut off, text on top of text, small tap targets on phones, missing names and labels, script errors and missing
files. It writes a screenshot of every page.

```
pip install playwright && python3 -m playwright install chromium     # once
python3 dev/check_pages.py                                           # every page, every width
FAILDATA=404 python3 dev/check_pages.py --widths 375,1280            # the site's own data files failing too
```

Since Nov 18, 2026 it also reports skipped heading levels, table values shown as cards on a phone without their label,
links in running text that are not underlined, rows scrolled sideways on arrival for no reason, misused `aria-`
attributes, layout shift above 0.1 as the page loads (Google's "good" limit), and pages that load more than their
weight budget on arrival (`WEIGHT_KB` and `WEIGHT_OK` in the script). Screenshots are taken with reduced motion, so
everything that rises into view is in them. Since Dec 3, 2026 it also opens the top menu on every page at 1024 px and
wider and checks that the sheet opens, solid, with its pages (menu).

Every finding is fixed or explained. Known and accepted: `bad: 404 …/data/…` for a data job that has not run yet
(reported to the Data updates chat). The screenshots of every new or changed page are looked at, at 375 and 1280 px:
cut each long screenshot into strips side by side so the text can be read, and look at the top bar, the Back button,
the page head, the tab bar, every section, the credits and the footer.

**Before and after (since Dec 3, 2026):** every change that alters how a page looks is compared with the site as it is
(origin/main) before it is pushed. `dev/compare_pages.py` takes each page changed, before and after, at 375 and 1280
px, saves the two side by side and gives how much of each page changed. A change to `shared/theme.css`,
`shared/footer.js` or any other file every page loads is compared on every page (`--all`), in both modes
(`--theme light` as well), and every page that changed is looked at, above all one that was not meant to change.

```
python3 dev/compare_pages.py                         # the pages changed, 375 and 1280 px, dark
python3 dev/compare_pages.py --all --theme light     # every page, after a change to a shared file
```

**Speed, by hand, for a new or much changed tool:** Lighthouse (in Chrome's developer tools, or
`npx lighthouse <address> --only-categories=performance,accessibility`) on a phone setting. Aim: performance 90 or
more, accessibility 100, no long task over 200 ms while the page is idle. Big parts (a 3D globe, a 5 MB list) load
when they are opened, not with the page; animations stop while they are off the screen or the tab is hidden.

## Step 4. Each page, by hand

New pages in detail, the others quickly; at a phone and a computer width:

1. **Top bar:** the NEDAP mark and name (the way home), and the menu Asteroids, Mars, Images, Space Watch, Learn and
   More, with the page's own part marked by the brass line; the search and the colours button.
2. **Trail** ("Home / … / this page", from `.backlink#back`) on every page except the home page, with the right names.
3. **Page head:** the kicker in the form of DESIGN.md ("Page head"), one `h1`, the lede.
4. **Project tab bar** (`nav.tabs.bar`) on every page of a project with more than one page, straight after the page
   head: Overview first, then every page, the page shown marked, the same on every page of the project.
5. **Reload buttons** on a page with live or updated data: the page button at the end of the "Readings to …" line,
   a small one beside each panel's title that loads its own data (DESIGN.md, "Reload buttons").
6. **Credits:** `p.srcline` lines above the footer with each agency's credit, "Data courtesy of NASA" (and ESA where
   its data is used), and that the project is not endorsed by NASA or ESA; the GIBS acknowledgement wherever GIBS
   imagery appears.
7. **Footer:** only the copyright and credit lines in the page's own HTML; `shared/footer.js` builds the rest.
8. **States:** loading, empty (no results), the data file missing, NASA out of reach and the demo key used up all show
   a clear message in the page's own words.
9. **Look:** built only from shared components; nothing overlapping, cut off or crowded; even spacing.

## Step 5. The repository's organisation

1. Every folder of pages has a `README.md`; every document is in the Project Record's `PARTS`.
2. No stray files: no mock-ups, temporary or generated files left in the repository, no `.env`, no keys.
3. `CHANGELOG.md` has an entry for every change, newest first; `docs/HISTORY.md` has the milestones.
4. Handoffs in `docs/handoffs/` are named `YYYY-MM-DD - <who> - <subject>.md`; the newest one says what is current.
5. The version tag is the same everywhere (step 1 checks it).

## Step 6. After pushing

1. `gh run list` shows Checks and Project Record passing; the commit "Project Record rebuilt (automatic)" has arrived.
2. The rebuilt Project Record is opened: the cover names every project and tool, the front page and Contents are
   current, nothing in "Newly added documents" that belongs in a Part.
3. The changed pages are opened on the live site (`https://mcsyme11-byte.github.io/NASA-ESA-Data-and-API-Projects/`).

## Rules learned from the review of Nov 18, 2026

The site-wide review of Nov 18, 2026 (every page at seven widths, read by eye, with the page check, axe-core and
Lighthouse) found the problems below. Each is fixed, and each became a rule. The page check or the style check
enforces the ones marked (auto).

**Accessibility**
1. Buttons that switch a view use `aria-pressed`; `aria-selected` belongs only to `role="tab"`, `role="option"` and
   rows of a selectable list. Table rows never carry `aria-expanded` (auto). (The tracker, Image Explorer, Planetary
   Maps and the spacecraft list had both.)
2. Heading levels never skip: h1, then h2, then h3. A section with no visible heading gets `<h2 class="sr">`; a small
   heading inside a fact box, a step or a callout is an h3 (the theme gives it the small size) (auto).
3. A link inside running text is underlined (the theme does it for `p`, `li`, `figcaption`, `.note` and `.caption`);
   never tell a link from text by colour alone (auto).
4. Every table heading has text (an `.sr` label for a column of buttons); a chart is `role="img"` with an
   `aria-label`; `role="tabpanel"` goes on a `div` around a list, never on the list; a `div` with an `aria-label` has a
   `role` (auto for headings).

**Layout**
5. Every value of a table that becomes cards on a phone carries its label (`data-l` on `.table.stack`, `data-label` on
   `table.neo`); a cell that holds only a button needs none (auto).
6. Rules for links inside table cells (bigger tap areas) never apply to `.btn` or `.chip`.
7. Long column headings wrap (`th.r` is not kept on one line) and tables use tighter cells on tablets, so a wide
   table fits 768 px (auto: page wider than the screen).
8. A control kept beside a title (the reload button) stays on the title's line; the title gives way, and a note under
   it takes its own line only while it shows.
9. In the footer the " · email" part never breaks apart (`shared/footer.js` keeps it together).
10. A picture that cannot be loaded is hidden with its figure, never shown as its description in a frame
    (`shared/footer.js`, for every page without its own error handling; the figure goes too when the picture sits
    inside a link in it) (auto, since Nov 18, 2026: `brokenimg`).
11. A bar held at the bottom of the screen has a solid background behind its button; text never shows through.
12. A sideways row is scrolled on arrival only when its chosen item is out of view, measured against the row itself
    (auto).
13. Names copied from a source keep no codes meant for machines (CelesTrak's "[+]", "[-]" and "[P]" after a name).

**Loading and speed**
14. Nothing jumps as the page loads (layout shift under 0.1) (auto): tiles, stats and filter buttons that a script
    fills are written into the page first with "…" placeholders of the same size; a line that a script fills is
    written with a placeholder of about its final length; the class `loading` (the shared placeholder) is never put
    on `main` or a whole section.
15. Big parts load only when they are opened: Image Explorer's globe and three.js (about 2 MB) load with the Globe
    tab, not with the Earth map (auto: weight budget).
16. Animations draw only while they are on the screen and the tab is visible, and move thousands of points no more
    often than the eye needs (Orbit Watch's globe: up to ten times a second at normal speed).

**Words**
17. When a tool goes live, every "coming soon", "in preparation" or "as it goes live" about it goes in the same change
    (`dev/check_docs.py` checks the project lists; the words on the Space Watch page are read in step 2).

**The checks themselves**
18. The page check measures each page fresh (a change of `#view` alone does not reload a page) and with reduced
    motion (boxes that rise into view are otherwise empty in the screenshots).
19. Whatever marks the current page or view (the footer, a tab bar) follows a switch of view inside the page, not only
    the address the page was opened at (auto: the page check switches views and compares the footer's mark).

## Rules learned from the formatting review of Nov 20, 2026

The developer asked for every map to be much bigger with the same controls everywhere, for the credits and long lists
to take less room, and for a site-wide check of crowded and squeezed text. Each finding below is fixed and is now a
rule; the page check enforces the ones marked (auto).

**Maps**
1. Every map, globe and sky chart is a map card (`docs/DESIGN.md`, "Map card", version 2) and gets its controls only
   from `shared/mapframe.js`: + − ⟲ ⛶, the arrow pad, the keys and the hint, in the same places on every map. A map
   never draws buttons of its own beside them; its own buttons go in `extra` (auto: a map outside a map card).
2. The map frame is at least 60 % of the window's height on a computer and 50 % on a phone (auto). (The maps were
   about a quarter of the screen.)
3. The column beside a map is as tall as the map with its rows of controls and scrolls only when it holds more; its
   edges fade where there is more to scroll. Text never ends cut off at an edge with nothing to say that more follows.
4. Text over a map (a date, a title, a tag) moves under the find box on a phone and takes the map's full width; a
   width worked out for a computer (such as `100% − 380px`) never reaches a phone (auto: squeezed). (The Image
   Explorer's tag was 22 px wide on a phone.)

**Long lists and credits**
5. A list of more than about fifteen rows scrolls inside a `.scrollbox`, with its "Show more" button under the box
   (auto: a table of more than 15 rows taller than 900 px outside one).
6. A page's detailed credits are written as `p.srcline` lines and fold into "Credits" by themselves; nothing restyles
   or unfolds them. The GIBS acknowledgement stays open, and the footer's "Data courtesy of NASA and ESA" line stays
   on every page (auto: srcopen).

**Spacing**
7. Text keeps at least 8 px from the sides of its box and 3 px from its top and bottom (auto: cramped). A mark that
   shows the chosen row sits on the edge of the row, not against the text. (The chosen close approach's brass line
   touched its date on phones.)
8. A heading and the words under it are never pressed together: a heading changed by a script keeps the spacing of
   the one written in the page. (The aurora verdict sat on its paragraph.)
9. On a computer (1024 px and wider) a row of up to five choices (`.seg`) shows whole, never cut off in a sideways
   scroll; the column that holds it is made wide enough (auto: segcut). (Orbit Watch's collision examples were cut
   off at "1 cm pie".)
10. A message in a grid of cards (no results yet, loading, could not load) spans the whole grid (auto: msgnarrow).
    (The tracker's search hint sat squeezed in the first column.)
11. A card's "Open" link stays at the right of its foot when the badges take a line of their own.
12. Six or more words never sit in a column under eight letters wide (auto: squeezed).

## Rules learned from the navigation and light-mode review of Dec 1, 2026

The developer found the site hard to move around and asked for a light mode. Each finding below is fixed and is now a
rule; the page check enforces the ones marked (auto).

**Moving around**
1. A page has one tab bar at most: the project's tab bar, or an "On this page" bar on a page with no project bar.
   (Five pages stacked a second bar under the project's.)
2. Every page but the home page shows where it is with the trail above its heading ("Home / Space Watch / Orbit
   Watch / …", `PAGES` in `shared/footer.js`); a new page is added to `PAGES` in the same change (auto:
   `dev/check_docs.py`).
3. Every page of the site is reachable from the top menu in two steps: its part of the site's panel, or the Menu
   button on phones and tablets (from `SECTIONS`).
4. A line drawn by a script never sits on another line: the reading-progress line keeps to the top edge of the top bar
   (auto: topline). (It doubled the menu's underline.)
5. An element added by a script above the page's content uses padding, not a top margin, for its space; a margin
   passes through to the page and moves it once the script runs (auto: layout-shift). (The trail moved every page
   down 16 px.)

**Maps**
6. The page scrolls past every map: the wheel zooms a map only with Ctrl or ⌘ (or a trackpad pinch), one finger on a
   touch screen scrolls the page, two move the map; full screen gives the map every gesture. Every map gets this from
   `shared/mapframe.js` and adds nothing of its own.
7. The column beside a map never scrolls inside itself; its controls come before long content such as a place card,
   and a long list in it has its own `.scrollbox`.

**Light mode**
8. Colours come only from the tokens in `shared/theme.css` (`--ink`, `--muted`, `--brass`, `--line` and so on); a colour
   written into a page or project style sheet for text or a border needs its light-mode value beside it in
   `shared/theme.css`. (The "what you need to see it" tags were near-invisible on the light page.)
9. Maps, globes, charts and diagrams drawn by scripts keep their dark panels in both modes; such a drawing sits in a
   `.panel` (or a map card), never straight on the page.
10. Every page is checked in light mode at 375 and 1280 px, and all text in both modes is at least 4.5:1 against what
    is behind it, 3:1 when large (auto: contrast).
11. Every page carries the light/dark line in its `<head>`, so it opens in the chosen mode with no flash (auto:
    `dev/check_styles.py`).
12. A project's tab bar stays on one row at every width and scrolls sideways when it does not fit; text a script
    fills in at the top of a view (a week's dates, an update line) starts in the HTML at its final length (auto:
    layout-shift). (On tablets the Asteroid Tracker's bar took two rows and the week's dates pushed the page.)
13. Boxes that follow one another down a page keep a gap (`shared/theme.css` gives one to a panel, table or set of
    panels followed by another box or by text); in a grid or flex row the gap comes from the row. (Two panels on Orbit
    Watch's tracker, and the "Make a transit" box on Exoplanets, touched the panel above.)
14. A table of many columns uses `table.stack.wide`, which stacks it into labelled rows up to 1024 px instead of
    squeezing its columns on a tablet; a stacked row's label keeps to its own column even on two lines. (The planet
    list's "Starlight (Earth = 1)" ran into its value on phones.)
15. Four figures in a strip sit in one row of four from 761 px, never three and one; a row of narrow cards puts every
    "Open" on its own line, so the feet line up.

## Rules learned from the page-frame review of Dec 1, 2026

The developer found that moving between the tabs of a project moved the page about. Each rule below is now enforced.

1. Every page of a project has one frame: the trail, then the project's tab bar, then the page head; the tab bar never
   follows the head, so it stays in the same place on every tab (auto: `dev/check_styles.py`).
2. Every page head has the same parts and sizes: a 40 px title (30 px on phones), a lede that keeps the room of two
   lines, and one line of sources with its reload button; no kicker above the title (auto: `dev/check_styles.py`).
3. An icon that a control shows from the start is drawn by the style sheet, never added by a script afterwards (the
   reload button's icon arrived a moment after each page opened, so the button flickered).
4. A side column next to a map is never much taller than the map: a long card goes under the map, across its width,
   and a long list in the column is capped (Planetary Maps' place card; the spacecraft list).
5. The footer's bottom row holds only Legal, Source code and the version; the Legal page links Privacy, Terms, Credits
   and the licence, and the footer links the Credits page from its sources line.

## Rules learned from the Learn and footer work of Dec 2, 2026

1. **The footer is four bands across the whole width** (name and tools; the columns; the figures; the copyright).
   No band is taller than the one beside it on account of a stack of small parts: the earlier left column (name,
   search, figures, sources and status stacked) left a large empty area beside short columns.
2. **The footer's figures are counted, never typed:** projects and tools, pages and lessons from `SECTIONS` and
   `PAGES` in `shared/footer.js`, the data updates from `dev/data_jobs.json` through the live status.
3. **A card that waits for data has its final height from the first frame** (`.card.now`: the figure's line and two
   lines of text are reserved), and its text is written to fit two lines at every width (about 70 characters).
4. **Every panel with a chart or a table of data carries the download buttons** in its head; a page check of a page
   with downloads presses nothing, so a new kind of chart (a canvas, an SVG drawn another way) is tried by hand once.
5. **A word is added to the glossary before it is linked** with `a.term`; the link's address must name an entry that
   exists (`learn/glossary.html#id`).
6. **The offline copy (`sw.js`) fetches from the network first** and is not registered under automated testing
   (`navigator.webdriver`), so the page check's own handling of requests stays in charge; its `VERSION` follows the
   version tag (`dev/check_styles.py`).
7. **A lesson's numbers are worked through once by hand** before it is published (the worked example, every quiz
   answer and the placeholder figures of its calculators), and its rules match the project whose data it uses.

## Rules learned from the emergency review of Dec 2–3, 2026

On Dec 2, 2026 a script that linked glossary words put a link inside five card links, and the cards of four overview
pages broke apart on the live site; the Image Explorer's viewer also showed "Picture unavailable" for pictures that
exist, and the top bar and footer had grown crowded. The checks of the time measured each page's layout but not the
structure of its HTML, and nothing compared a page with its version already live. These rules follow from that
review and from research into keeping a growing site correct (`docs/documents/2026-12-03 - Keeping a growing site
correct.md`).

1. **HTML is edited through a parser, never by matching lines.** A script that changes pages reads them with an HTML
   parser and checks where each change lands (inside a link, a button, a heading). After any such script
   `python3 dev/check_html.py` passes (auto: before every push and on GitHub; in Claude Code after every edit of a
   page, through `.claude/settings.json`).
2. **No link or button inside another**, in the HTML or in what a script builds (auto: check_html, and nested in the
   page check). A card that is one link holds no other link; a word in it is explained by the glossary page, not
   linked.
3. **A change that alters how pages look is compared with the live site before it is pushed** (`dev/compare_pages.py`,
   step 3), on every page when the change is to a shared file, in both modes. A page that changed when it was not
   meant to is looked at before anything else.
4. **A change to a shared file, or to more than five pages, gets a second look from a reviewer that did not make
   it**: a fresh agent is given the change, the before-and-after pictures and these rules, and reports problems of
   correctness, not taste. Its findings are fixed before the push.
5. **Big changes go in stages**, each one checked and compared before the next starts, so a fault is found where it
   was made.
6. **A picture viewer never guesses a file name**: it asks the service which files a picture has (for NASA's Image
   and Video Library, the asset list at `images-api.nasa.gov/asset/<id>`) and shows the first that exists.
7. **Both searches work** (auto: finder): the home page's large search gives results for a common word inside the
   window, and the search panel opens and gives results on every page.
8. **One look for the site's frame**: the top bar, the menu sheet, the tab bars, the search and the footer use the
   interface type (`--ui`), sentence case, one hover (a faint line) and one mark for the page shown (the brass line);
   none of them uses spaced capitals (`docs/DESIGN.md`, "The frame").
9. **Room kept for a number is kept in its exact width:** a placeholder in text written before the data arrives uses
   one figure space (U+2007) per digit and one punctuation space (U+2008) per comma or point, which are as wide as
   digits and commas in every typeface. Planetary Maps' line "Curiosity to sol …" held one space too many per number;
   with the narrower serif of GitHub's computers (Liberation Serif in place of Georgia) the line lost a row when the
   data arrived and the page moved (layout shift 0.108 on GitHub, none locally). Fixed Dec 3, 2026.
10. **A box and what follows it never touch** (auto: touching, in the page check). A group of boxes (cards, steps,
    panels, a split, tables, figures) keeps a gap from the text or box after it, given by the shared rule in
    `shared/theme.css`; parts of one box (a panel's head, body and foot), a label above its control and a reading above
    its chart are joined on purpose. Found Dec 3, 2026 on Planetary Maps (its steps ran into its rules panel), the
    Control room, Exoplanets and the component page.
11. **The menu works on every page, not only the one it was tried on** (auto: menu). The panels of Dec 1, 2026 were
    tried on the home page only; on every other page the menu's links start with "../", which the code read from the
    site's top folder, so no panel was attached, and the dots for new pages were put on every link inside the panels.
    A shared script is tried on a page in a sub-folder as well as on the home page before it is pushed.
12. **Pages that show the state of the data are checked in their bad states too** (auto: failcls). The Data collection
    page moved on phones when a source was failing (its message under the headline took a second line), and every
    check of the day had run while all sources were up to date; it showed only on GitHub's computers. The page check
    now loads the Data collection page a second time with a source marked as failing, and the line under the headline
    keeps room for two lines on phones. The Control room is left out: its message for the Data updates chat appears
    only when a source fails, on purpose, and moves that page by design.
13. **A chart drawing keeps its text and shapes inside it, on every choice it can show** (auto: svgclip). Compare
    worlds' rings reached into the row above and its values ran off a phone's screen for some pairs of worlds, while
    the page check opened only the default pair, which fitted. Since Dec 4, 2026 the check looks at every text and
    shape of each `svg.chart` (skipping what is hidden or clipped on purpose), on all four sides, and opens Compare
    worlds with its widest pairs too (`EXTRA` in `dev/check_pages.py`). A page whose drawing changes with a choice is
    tried with the choices that give the longest words and the largest shapes.
14. **The top bar's search is tried as a visitor uses it** (auto: finder). Since Dec 4, 2026 the icon opens a field in
    the bar (`shared/navfind.js`), not the search panel; the page check presses it, checks that the field takes the
    keyboard, types a question with a typing slip ("wjere is the iss"), and expects results, the "Searched for" line,
    the results inside the window, and Esc to close it. The footer's "Search the site" opens the same field where the
    bar shows it (checked too), and the search panel on phones, where the panel is tried as before; the menu must be
    within reach again once the search closes.

## The accuracy check (decided Dec 5, 2026)

On Dec 4, 2026 the path of the Roman telescope near L2 was drawn as a huge arc round the Earth: every point of it was a
correct position from NASA/JPL Horizons, but drawn in a frame that does not turn with the Earth and the Sun, so the line
showed six months of the Sun's direction instead of Roman's loop around L2. Every check of the time passed, because they
measured how pages look, not whether what they show is true. `dev/check_accuracy.mjs` (Node, no browser) builds the
map's craft with the map's own code (`buildCraft`, `relAt`, `craftPos` and `pathPoints` in `spacecraft/spacemap.js`)
from the data files, and fails when:

1. **source:** a craft's position at its sample times, read from the raw data file with Horizons' TDB time moved to
   UTC in the check itself, is not the sample Horizons gave (a slip of frame, unit or time);
2. **reference:** a planet, the Moon or a spacecraft differs from the positions copied from Horizons
   (`dev/accuracy_reference.json`) by more than the stated accuracy of the map's formulas (JPL Table 1 for the
   planets, three times its nominal error plus 10″; 300 km for the Moon; the interpolation of each craft's samples);
3. **limits:** a craft is where its kind of craft cannot be: L1 and L2 craft outside 0.9 to 2.1 million km from the
   Earth or more than 45° from the direction of their point; a satellite outside its perigee and apogee; a lunar orbiter more than 100,000 km from the Moon; a Mars orbiter more
   than 120,000 km from Mars, or a rover more than 25 km from its surface; the Voyagers or New Horizons outside their
   distances from the Sun;
4. **path:** a path line misses its craft by more than 1 km, leaves the region its kind of craft can be in, or jumps by
   more than a quarter of its own size (an L1 or L2 craft's line may come from the Earth, on its way out; beyond
   0.9 million km it stays within 60° of its point).

Printed as notes, not failures, because they depend on the day and the Data health check reports stale data: a craft
with no data for the date shown (the map would put it at its planet's centre, or leave it out), orbital elements over
14 days old, and craft in the catalogue but missing from the data files. The check was tried against the faults it is
meant to catch: without the time shift it fails 40 craft, and with the L2 paths drawn unturned (the fault of Dec 4,
2026) it fails James Webb, Euclid and Roman. A finding owned by another chat goes into
`dev/known_issues.json` with `"check": "accuracy"`, the craft's key and the start of the message (`"starts"`).
`node dev/check_accuracy.mjs YYYY-MM-DD` runs it for another date (the data files cover about today, so other dates show
what the map does away from its data). Rules that follow from it:

1. **Time scales:** Horizons gives its sample times in TDB, 69.184 s ahead of the map's UTC clock; the samples are moved
   to UTC when they are read (`buildCraft`), and the Moon's theory (Meeus) is given dynamical time. Read as UTC, they put
   a lunar orbiter 115 km from where Horizons has it, and Parker Solar Probe up to 13,000 km.
2. **A path is drawn in the frame that shows its shape:** craft near L1 and L2 turn with the Earth–Sun line; a
   craft held at its planet on a date outside its samples has no line.
3. **A drawing that is new on the map is checked against a source before it is pushed**, by a line in the accuracy
   check, not by eye alone.

