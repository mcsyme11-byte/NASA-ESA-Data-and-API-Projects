<p align="center"><img src="../brand/patch/nedap-patch.svg" width="72" alt="The NEDAP mission patch"><br><sub>NASA and ESA Data Projects · © 2026 Malcolm Syme · <a href="mailto:mcsyme11@gmail.com">mcsyme11@gmail.com</a></sub></p>

# Design guide — "old money", under a night sky

NASA and ESA Data Projects share the look of the developer's other projects (the Flight Deck Suite and Hot Mic): navy,
brass and cream, serif type; calm and precise, like a well-kept paper logbook. The one addition is a quiet night sky:
a faint field of brass and cream stars behind the home page and the Contact page.

**Version 2 (decided Nov 13, 2026).** The site was rebuilt on one shared set of components after pieces added page by
page had left several versions of the same thing (four kinds of tiles, three tables, three "How to read this" boxes,
page styles inside most pages). Since then:

- every component exists **once**, in `shared/theme.css`, and is shown on the component page, `design/index.html`
  (open it at `/design/` on the site);
- pages use only those components; a project style sheet holds only **the inside of its tools** (see "Page styles");
- a new component is added to `shared/theme.css` and the component page first, after a mock-up the developer approves,
  **saying which existing piece it replaces or why none fits**;
- `python3 dev/check_styles.py` checks this, and GitHub runs it after every push.

## 1. Principles

1. **Calm and readable at a glance.** Real headings, big numbers, small labels, short notes.
2. **A box means something.** A card (`.card`) is a thing you open; a panel (`.panel`) holds one chart, map or table;
   a control box (`.ctl`) holds a group of settings beside a tool. Writing, figures and lists sit on the page itself.
3. **Numbers people can picture.** "3.2 Moon distances", "as wide as two football fields", next to the exact value.
4. **Brass is for meaning, not decoration.** Kickers, labels, the main button, the chosen state, the first chart series.
5. **Plain English.** Every science word explained the first time it appears (sol, Ls, LD).
6. **Honest data.** Estimates look like estimates (ranges, "about"), gaps in the data stay visible, and every chart
   says where its numbers came from.
7. **Nothing added without something considered for removal.** A new section or control says what it replaces; if it
   repeats what is already on the page (a list of what the page can do beside cards that say the same), it is left out.

## 1a. Logo and icons

Decided Nov 17, 2026: the **NEDAP mission patch** is the project's logo everywhere, replacing the planet-and-ring
emblem (Nov 8 to Nov 17, 2026). The files, the drawing script and the rules are in `brand/patch/` (its README).

| Size | Version | Where |
|---|---|---|
| 64 px and larger | The patch (`brand/patch/nedap-patch.svg`; 512 and 1024 px PNG copies) | Above the centred page heads (home and Contact, `.medal`, 150 px, 120 px on phones), the README, the Project Record cover, the component page |
| About 32 to 64 px | The mark, no lettering (`nedap-mark.svg`; `shared/emblem.svg` as a symbol) | The top bar (32 px), the home-screen icon |
| 16 to 24 px | The small mark, a solid asteroid (`nedap-mark-small.svg`; `shared/icons/favicon.svg`) | The browser tab, the start of the footer's copyright line (20 px) |

- **Icons:** `shared/icons/` holds `favicon.svg` and `favicon-32.png` (the browser tab), and `icon.svg` with its
  copies `icon-192.png`, `icon-512.png`, `apple-touch-icon.png` (180 px, square: iOS rounds the corners) and
  `maskable-512.png` (square, the mark inside the central safe circle): the mark on the night-sky tile, labelled
  NEDAP. Every page outside Sky Finder links them, with `site.webmanifest`.
- **Sky Finder** (`sky-finder/icons/`) keeps its own icon, the same tile with Sky Finder's sight: it is an app of its own.
- The lettering is outlines, never live text. Below 64 px the ring lettering can't be read, so only the marks are used.
- No page adds a logo of its own; the patch and the marks are used unchanged (no recolouring, stretching, cropping
  or effects), with clear space of at least a tenth of their width.
- **The one exception, the NGS logo (decided Dec 4, 2026):** the NEDAP Ground Station (NGS) has its own logo, made by
  the portfolio chat. It appears only on the NGS page or pages (`ground-station/`, not built yet) and in the data
  repository `NEDAP-NGS-Data`. Everywhere else the NEDAP patch stays the site's logo, including the top bar and the
  footer of the NGS pages. Like the patch, it never contains "NASA" or "ESA". Placement (the NGS page mock-up,
  approved Dec 4, 2026, `docs/documents/source/2026-12-04 - NGS page mock-up.html`): the NGS patch to the left of the
  page title, 96 px, and 72 px above the title on phones (up to 640 px); its master copy is in `NEDAP-NGS-Data/brand/`.
- The credit stays "© 2026 Malcolm Syme · mcsyme11@gmail.com" everywhere. The NEDAP name and patch are the developer's
  marks and are not covered by the MIT License (`LICENSE.md`); no ™ or ® sign until a trademark search and legal
  advice (`brand/patch/README.md`).

## 2. Colour

| Role | Token | Value |
|---|---|---|
| Background (navy) | `--bg` | `#141B26` |
| Bars, fields | `--bg2` | `#0F1520` |
| Card / card on hover | `--card` / `--card2` | `#1A2333` / `#1E2839` |
| Panels: charts, maps, tables, image frames | `--deep` | `#0C1119` |
| Hairline / stronger border | `--line` / `--line2` | `#2A3446` / `#3A465C` |
| **Brass** (kickers, accents, main button) | `--brass` | `#C0A062`; bright `#E2C88E`; dim `#7E6A45` |
| Cream text / secondary / muted | `--ink` / `--ink2` / `--muted` | `#EDE6D3` / `#B4AFA2` / `#98A0AB` |
| Faint (disabled, placeholders) | `--faint` | `#5E6775` |

**Status:** good `#8FB996`, problem `#C9675A`, caution `#D1A956`, information and ESA `#8AA9C9`.

**Page background:** navy with a faint brass glow at the top.

## 3. Type

- **The content is serif:** `Georgia, "Palatino Linotype", "Book Antiqua", Palatino, serif`.
- **The frame is in the interface type (decided Dec 3, 2026):** the top bar, menu panels, tab bars, trail, search,
  buttons, segmented controls and footer use the device's own interface type (`--ui`: San Francisco on Apple devices,
  Segoe UI on Windows), in sentence case, never spaced capitals; see "The frame" in section 5.
- **Numbers:** `lining-nums tabular-nums`, so digits line up and don't jump as they change.
- **Three heading sizes and five text sizes**, nothing in between:

| Use | Size (phone) | Class |
|---|---|---|
| Page title | 46 px (34); tool pages 38 px (30) | `h1`, `.pagehead.compact` |
| Section heading | 30 px (25) | `h2` |
| Card, panel and step title | 21 px (19); in a panel 18 px | `h3` |
| Lede, under the page title | 20 px (18) | `.lede` |
| Body | 17 px | |
| Small | 14.5 px | `.small` |
| Caption, note, aside (italic, muted) | 13.5 px | `.caption`, `.note`, `.aside` |
| Kicker, label (small capitals) | 11–12 px | `.kicker`, `.label`, `.lbl` |
| Menu, tab, button, search (interface type, sentence case) | 15 px (14.5 on phones); small buttons 14 px | `.nav`, `.tabs`, `.btn`, `.seg` |

**Small capitals only for kickers, labels, tabs and buttons, never as a section's heading.** Every section has a real
`h2`. The one exception is the small title of a control box (`.ctl > h2`), which names a group of settings.

## 4. Spacing and shape

- **One spacing scale:** 4, 8, 12, 16, 24, 32, 48, 72 px (`--sp1` to `--sp8`; on phones 48 and 72 become 36 and 52).
  Every margin and padding is one of these.
- Content at most 1200 px wide, with a 32 px gutter (16 px on phones). Decided Nov 13, 2026: left-aligned text
  (paragraphs, ledes, notes) runs the full width of the content; only a two-column layout (`.split`) narrows it.
  Centred text (the centred page heads, empty and loading states) stays narrower, at most 40 em, with its lines
  balanced to even lengths. Headings are balanced too, and paragraphs never end on a single word.
- Sections are 72 px apart (52 on phones); a section's heading sits 24 px above its content.
- Corners: 4 px on buttons, fields and segmented controls; 6 px on cards, panels and boxes; round on chips and badges.
- No drop shadows except on things that float (tooltips, the picture viewer, suggestion lists).

### Light mode (decided Dec 1, 2026)

The colours button in the top bar steps through three settings: dark (the default), light, and the device's own setting
("auto", which follows the phone's or computer's light or dark mode and changes with it); the phone menu shows the three
side by side. The choice is kept in the browser (`localStorage` key `nedap-theme`: `dark`, `light` or `auto`; Privacy page). A line in each page's `<head>` applies it before the
page is drawn, so there is no flash. Light mode redefines the tokens under `html[data-theme="light"]` in
`shared/theme.css`; pages and project style sheets keep using the tokens and need nothing of their own.

| Token | Dark | Light |
|---|---|---|
| `--bg` | `#141B26` | `#F3EEE3` (parchment) |
| `--card` / `--deep` | `#1A2333` / `#0C1119` | `#FBF8F1` / `#FFFDF8` |
| `--line` / `--line2` | `#2A3446` / `#3A465C` | `#DED5C3` / `#CBBFA6` |
| `--brass` / `--brass-bright` / `--brass-dim` | `#C0A062` / `#E2C88E` / `#7E6A45` | `#87652A` / `#6A4E1C` / `#B9A27A` |
| `--ink` / `--ink2` / `--muted` | `#EDE6D3` / `#B4AFA2` / `#98A0AB` | `#1B2333` / `#3B4352` / `#5A616D` |
| `--green` / `--red` / `--amber` / `--blue` | `#8FB996` / `#C9675A` / `#D1A956` / `#8AA9C9` | `#3A744A` / `#A9443A` / `#8A6619` / `#3A6590` |

Every text colour is at least 4.5:1 against its background in both modes (`--faint`, for placeholders and disabled
controls, excepted). Maps, globes, charts and diagrams drawn by the projects' scripts keep their dark night-sky panels in
light mode: every map card, and every `.panel` that holds an `svg.chart`, a canvas or a map frame, carries the dark
tokens, so they read as lit instruments on the light page. The Sky Finder app stays dark (it is used outdoors at night).
The page check runs every page in light mode at 375 and 1280 px, with a contrast check in both modes.

## 5. Components

All in `shared/theme.css`, all shown on `design/index.html`. Use these; do not restyle them in a page.

### The frame (decided Dec 3, 2026)

The parts every page shares, made quiet and alike, in the manner of Apple's own sites, so the content stands out:

- **One type:** the interface type (`--ui`) in sentence case, 15 px in the menu and tabs, 13.5 px in the footer.
- **One hover and one mark:** pointing at a menu item or tab draws a faint line under it (`--line2`); the page or view
  shown has the brass line and full-strength text. The menu sheet and result lists use a soft rounded highlight instead.
- **Frosted bars:** the top bar (64 px, `--bar`) and the project tab bar under it are translucent with a blur, with a
  hairline under them.
- **Buttons are pills:** `.btn` is fully rounded, in the interface type; segmented controls are a rounded track with
  the chosen item raised.
- **Few words, plenty of room:** no item of the frame wraps or crowds at any width (the page check measures it); the
  labels give way to one Menu button up to 900 px. Since Dec 4, 2026 the top bar names the site by its short name,
  NEDAP, beside the mark at every width (decided by the developer).

| Component | Class | Use |
|---|---|---|
| Top bar | `.topbar` (`.scrolled` once the page is scrolled), `.brand` › `.emblem` + `.bname`, `.nav`; added by `shared/footer.js`: `.navmore`, `.gn-sheet` › `.gn-in` › `.gn-lead` (`.gn-name`, `.gn-line`, `.gn-over`) + `ul.gn-links`, `.gn-curtain`, `.topend` (`.navfind` › `.navsearch`, `.themebtn`, `.menubtn`), `dialog.dlg.menudlg` (`.md-tools`, `.md-home`, `.md-sec`, `.md-list`) | Sticky, 64 px, frosted (Dec 3, 2026), with its hairline once the page is scrolled; the NEDAP mark (32 px, `shared/emblem.svg`) and the name lead home; the menu: Asteroids, Mars, Images, Space Watch, Learn, Map (the solar system map, since Dec 4, 2026; its sheet lists ready-made views of the map), then "More" (added by the script), in the interface type with one hover line and the brass line under the part shown (no "Home" item since Dec 3, 2026). **The menu sheet (Dec 3, 2026, approved from a mock-up):** every word opens one opaque sheet under the bar, on every page, with the part's name, a line on it, "Open the overview" and its pages in two columns (from `SECTIONS`); the page behind is dimmed and blurred. It opens after 0.2 s on a word (passing across the bar opens nothing), swaps sections at once while gliding to the new height, its items arriving 25 ms apart, and closes 0.25 s after the pointer leaves. A first tap on a touch screen opens the sheet, a second goes to the overview; ↓ on a word opens it and moves into it; Esc closes it; "More" opens and closes on click. Since Dec 4, 2026 the short name, NEDAP, shows beside the mark at every width. Up to 900 px the labels give way to one Menu button, which opens the whole screen: search and light/dark at the top, then every part of the site, names only, arriving one after another. At the right: search, the sun/moon switch, and on phones the Menu button. The reading-progress line runs along the top edge of the bar |
| Page trail | `nav.crumbs` › `a`, `.sep`, `.here` (made by `shared/footer.js` from the page's `a.backlink#back`) | Since Dec 1, 2026 (in place of the Back link): above the page head on every page except the home page, "Home / Space Watch / Orbit Watch / Close calls and collisions", each step a link, from `PAGES` in `shared/footer.js`. On phones the page itself (named by its heading just below) is left out and an arrow leads the trail. Pages keep the plain `<a class="backlink" id="back" href="<the page above>">` in their HTML |
| Page head | `header.pagehead.compact` › `h1`, `.lede`, `.meta` (`.meta.badges` with `.badge`s on an overview); `.pagehead.center` (home, Contact) may add `.kicker` and `.medal`; `.pagehead.withstats` adds a `.stats` box of up to four `a.stat` links beside the head, two by two (since Dec 5, 2026, the solar system map; below the head up to 1000 px, one to a row at 340 px and under) | **One frame for every page (decided Dec 1, 2026)**, so moving between the pages of a project moves nothing but the words: the page trail, then the project's tab bar (on a project with more than one page), then the page head. One title size on every page (40 px; 30 px on phones), a lede of up to two lines (it keeps the room of two on a computer), and one `.meta` line of sources with the reload button at its end, which follows the last word instead of dropping to a line of its own. No kicker above the title: the trail shows where the page is (`dev/check_styles.py` refuses one). A line that a script fills in (an update time, a count) starts in the HTML at its final length, with blank figure spaces where the numbers go |
| Section | `section.section` › `.section-head` › `div` (`.kicker` + `h2`), then `.aside` or a button | `.section-head.sub` for a heading inside a tool view |
| View heading | `.viewhead` › `h2`, `.lede` | The top of one tab of a tool |
| Stats | `.stats` › `.stat` › `.label`, `.value` (unit in `small`), `.note` | A strip of up to five figures, not boxes; `.tiles`/`.tile` are the same component under their older names. Two to a row on phones, one to a row at 340 px and narrower (Nov 20, 2026) |
| Cards | `.cards` (`.three`, `.two`) › `a.card` › `.kicker`, `h3`, `p`, `.foot` (badges + `.go`) | Something you open; the whole card is the link. `.card.feature` adds a picture on top (`.media`); `.card.muted` is a dashed card for something planned |
| Today in space | `.cards.today` › `a.card.now` › `.kicker`, `.now-v` (the figure, unit in `small`), `p`, `.foot`; `img.now-pic` optional | Added Dec 2, 2026 (home page, `shared/today.js`): a live figure that is also a link. Replaces nothing: a stat is not a link and a feature card has no figure. Three in a row, two below 1000 px, one below 560 px; every part has its final height before the data arrives |
| Panel | `.panel` › `.ph` (`h3` + `.aside`), `.pb` (`.flush` for tables), `.pf`, `details.howto` | One chart, map or table; `.panels` lays them out two across (`.wide` spans both); `.panels.three` three across over 1100 px, two and one wide from 761 px, one column on phones (since Dec 5, 2026) |
| How to read this | `details.howto` › `summary` + paragraphs | At the foot of a panel, or as a box of its own; closed by default |
| Control box | `.ctl` › `h2` (small title), controls, `.caption` | A group of settings beside a tool (the Earth map's layers, the globe's selection) |
| Buttons | `.btn`, `.btn.outline`, `.btn.quiet`; `.small` | Primary (brass), outline, quiet; `.ghost` is the older name of `.outline`. Since Dec 3, 2026 fully rounded pills in the interface type, sentence case (15 px; `.small` 14 px) |
| Text button | `.linkbtn` | An underlined action inside text ("Try again") |
| Segmented control | `.seg` › `button` (or `.chip`), optional `.lbl` inside | One choice of a few (a time step, a view, a distance); scrolls sideways with a fade if it does not fit |
| Chips | `.chips` › `.chip[aria-pressed]` | Filters that turn on and off independently |
| Quick picks | `.searchopts` › `.popular` › `.barlbl` + `.chip` | A labelled row of chips under a search box (popular searches, missions); scrolls sideways on phones. Moved into the theme from the Asteroid Tracker's style sheet on Nov 17, 2026, unchanged, as both projects use it |
| Tabs | `nav.tabs` | The views of one tool; wrap to a second line when they don't fit; one brass underline glides to the current tab (`.glides`, `.glide`, set up by `shared/motion.js`, since Nov 18, 2026) |
| Project tab bar | `nav.tabs.bar[aria-label="<project>"]` › `a` (`aria-current="page"` on the page shown), or the tool's view buttons | Decided Nov 18, 2026: on every page of a project with more than one page; since Dec 1, 2026 straight after the page trail and before the page head, so it stays in the same place on every page of the project (`dev/check_styles.py` checks the order); one row at every width, scrolling sideways when it does not fit: Overview first, then every page (or view) of the project, the same on each page. A view that is switched in the page (the tracker's This week, the Image Explorer's Earth map) is a `button[data-view]` there and a link (`tracker.html#risk`) everywhere else. Single-page tools (Space Weather, Planetary Maps) need none; Space Weather's "On this page" bar is the same component. `.bar` (since Nov 18, 2026, Space Weather's form made shared): the bar stays under the top bar while the page scrolls, on the top bar's background across the gutters; on phones it is one row that scrolls sideways with the edge fade, the current tab scrolled into view. A page with its own sticky section menu (Mars Data's charts) lets the project bar scroll away. `dev/check_styles.py` checks that each page has its project's bar with a link to every other page, and that a new folder with more than one page is added to its list |
| Reading progress | `.readbar` › `i` (added to the top bar by `shared/motion.js`) | A thin brass line along the foot of the top bar, filled as far as the page has been read. Every page except the legal, professional and technical ones (`SKIP` in `shared/motion.js`), Sky Finder, and pages with `<body data-nomotion>`; only on pages longer than a screen and a half. Added Nov 18, 2026; replaces nothing |
| Back to top | `button.totop` (added by `shared/motion.js`) | A round button at the bottom right, shown after a screen and a half of scrolling, whose ring fills with the reading progress. Same pages as the progress line. Added Nov 18, 2026; replaces nothing |
| Motion while scrolling | `.rv`, `.in` (set by `shared/motion.js`), `--d` | Since Dec 3, 2026 (approved from a mock-up; it replaced whole sections that rose into view): cards, stat tiles, figures and photos below the first screen rise 16 px and fade in once as they come into view, in under half a second, up to five 60 ms apart; a figure's chart line draws itself once (0.9 s); photos fade in as each finishes loading. Headings, running text, tables, maps and controls never move; anything on the screen at load, or added later by a page's script, is simply there; after its rise an element is left exactly as the page made it. Same pages as the progress line; never with "Reduce motion", nor in print. Rules: Nielsen Norman Group (secondary content only, once only) and 100 to 500 ms durations |
| Numbers that count up | `.stat .value`, `.tile .value` (set up by `shared/motion.js`) | The tile's number counts up from zero over 0.6 s (0.9 s until Dec 3, 2026) the first time it shows with a plain number in it (keeping its decimals, sign and thousands commas); later live changes show as they are. Same pages as the progress line; never for visitors who ask for less motion. Added Nov 18, 2026 |
| Pointer glow | `.card.glow`, `.panel.glow` (set by `shared/motion.js`) | On a computer, a soft brass glow follows the pointer over cards and panels. Same pages. Added Nov 18, 2026 |
| Updated notice | `.toasts` › `.toast` (`.bad`), from `toast(text)` in `shared/motion.js` | A small notice at the bottom left for 3 seconds, "Updated 13:20" after live data refreshes, or a failure in red; read out politely by screen readers. Added Nov 18, 2026 for Space Weather; any page with live data may use it |
| Period bar | `.periodbar` › `.seg`, `.period` (`.lbl` + `strong` or a field), `.grow`, a button | Step through weeks, years or days |
| Filters | `.filters` › `.seg`, `label` + `select`/`input`, `.count` | The filter row above a chart or list |
| Fields | `input`, `select`, `.field` | 44 px, dark, brass ring on focus. A dropdown's open list is drawn in the look (a card, brass highlight, group titles in small capitals) where the browser allows it (Chrome and Edge 135 and later, since Dec 7, 2026); `shared/footer.js` keeps each dropdown as wide as its longest choice |
| Search box | `label.bigsearch` › icon `svg`, `input[type=search]`, `.qclear` | Clear appears once there is something to clear; `.large` for a page's main search |
| Badges | `.badge`, `.badge.nasa`, `.badge.esa`, `.badge.live`, `.badge.warn` | The agency of a source, a status; `.pill`, `.tag`, `.agency` are older names of the same component |
| What you need | `.need.n-eye`, `.n-bino`, `.n-small`, `.n-large`, `.n-faint` | What is needed to see an object in the sky (Asteroid Tracker and Sky Finder), one colour per instrument |
| Notices | `.notice`, `.notice.warn`, `.notice.error` | A message with an icon, and an action button at the end |
| States | `.state`, `.empty`, `.loading` | No results, loading, could not be loaded |
| Tables | `table.table` (`.stack` turns rows into cards on phones), `table.credits` | Brass small-capital headings, hairline rows; `.r` right-aligns numbers |
| Writing | `.prose`, `.summary`, `.updated`, `.list`, `.facts` › `.f`, `.terms` (`dt`/`dd`), `.steps` | Reading pages, short facts beside text, a glossary, numbered steps |
| Glossary word | `a.term` (href to `learn/glossary.html#id`); `.termtip` (added by `shared/footer.js`) | Added Dec 2, 2026: a dotted brass line under a word explained in the glossary; on a computer, pointing at it or moving to it with the keyboard shows the explanation, read from the glossary page; a click opens it |
| Download buttons | `.dlbar[role=group]` › `button.dl` (`data-dl` "png" or "csv"), last in a panel's `.ph` | Added Dec 2, 2026: a chart as a picture (on its dark panel, with its title and the page's address) and a table as a spreadsheet file; made in the browser by `shared/download.js`. Every panel with a chart or a table of data carries them |
| Install the app | `button.finstall` (footer, added by `shared/footer.js`) | Added Dec 2, 2026: shown only where the browser offers to install the site, or on an iPhone or iPad, where it opens the steps; the same pill as `.fsearch` |
| App bar | `nav.appbar` › `a` (`aria-current="page"` on the part shown) and a search `button`, each an icon over a label; `html.has-appbar` (added by `shared/footer.js`) | Added Dec 4, 2026 (decided by the developer, built without a mock-up): only when the site runs as the installed app and the screen is a phone's (up to 760 px), a bar of four at the foot of the screen: Home, Map, Search, Learn. The back-to-top button and the notices move above it; the page gains room at its foot. Not shown in a browser tab |
| Add to calendar | `shared/ics.js` (`downloadIcs(name, events)`), on a `.btn.ghost` in a card's actions | Added Dec 4, 2026: an iCalendar file made in the browser and saved; nothing is sent anywhere (Privacy page). Used by the solar system map's passes |
| Sources | `.sources` › `.s` › `.n` (name + badge), `.d`, `.u` | Where a project's data comes from |
| Two columns | `.split` | Reading on the left, facts on the right |
| Level scale | `.levels` › `span` (the step's number; `.on`, `.on.mid`, `.on.high`, `.mark`) | A reading on a scale of steps, filled up to it, the steps that matter outlined in brass (Space Weather's Kp and the Kp a place needs). Added Nov 17, 2026; replaces nothing |
| Chart parts | `svg.chart` (`.grid`, `.axt` axis titles, `.dim`), `.legend` (`.s1`–`.s6` swatches), `.tip` | Axis text, gridlines, a chart's key and its tooltip |
| Callout, stage | `.pf.callout` › `.t` + a button; `a.stage` › `canvas` | A line of text with one action, at the foot of a panel; a canvas that fills a panel and opens something |
| Data credits | `p.srcline`; `shared/footer.js` folds them into `details.howto.credits` (summary "Credits" with the agencies in `.who`), and a `.sources` list of three or more into `details.howto.sourcefold` | A page's detailed credits, just above the footer. Since Nov 20, 2026 they fold into one "Credits" box (the developer: to save space), whose summary names the agencies (NASA, ESA, NOAA …); the GIBS acknowledgement stays open beside it (NASA's terms), and the footer's "Data courtesy of NASA and ESA" line stays on every page. Pages keep writing plain `p.srcline` lines; the fold is added by the script, and until it runs the lines hold the folded box's place (`html:not(.folded)`), so the page does not jump |
| Footer | `footer.footer` › `.copy`, `.fnote` in the page; `shared/footer.js` builds the rest (Dec 3, 2026): `.fmap` › `.fband` (`.fhome` mark, `.fwho` › `.fname`, `.ftag`, `ul.ffacts`; `.ftools`: `.fsearch`, `.finstall`, the live status), `nav.fcols` › `details.fcol` (`summary.fhead`, the page links); `p.fsrc` › `a.fsrclink`; then `.flegal` (the copyright, `nav.flinks`) | Decided Nov 17, 2026: the site map on every page, from the one list `SECTIONS` in `shared/footer.js`; the page you are on is marked. Laid out again on Dec 2, 2026 (the developer: the left column was too tall beside short columns): 1. the name and its line, with the site tools opposite; 2. one column per part of the site, six in a row (three in a row where the footer is narrower than 1000 px; on phones each section folds and opens from its heading); 3. a strip of figures (projects and tools, pages and lessons counted from `SECTIONS` and `PAGES`, and the automatic data updates from the live status) and where the data comes from, linking the Credits page; 4. the copyright with Legal · Source code · the version opposite, in the footer's own type, and the credit line. The layout follows the footer's own width (since Nov 18, 2026). Redone on Dec 3, 2026 in the frame's quiet form (the developer: the footer had grown crowded): a hairline across the whole window, the mark and name with one line and the figures as one short line of counts (projects and tools, pages, lessons, data updates), the columns with plain headings, one line on where the data comes from, then the copyright row, all in the interface type. |
| Live data status | `.light[data-state]`, `.fbottom` › `.fnote` + `a.livestatus` › `.light`, `.ls-t`, `.ls-s`; `.board` › `.board-head`, `ol.jobs` › `li.job` › `.light`, `.job-meta`, `.job-srcs` › `.srcstate`, `dl.job-when`, `.job-side` › `.job-state`, `.ticks` › `i[data-r]` | Added Nov 14, 2026 (the developer waived the mock-up). The state of the automatic data updates (`shared/datastatus.js`): `data-state` is `ok` (green), `updating` (brass, pulsing rings), `late` or `partial` (amber), `failed` (red) or `unknown` (grey). The footer line sits on the credit line's row, opposite it, in the footer's own type (revised Nov 14, 2026, from a separate pill below the footer, which looked out of place); the board is on How the data is collected (`data-collection/`). Replaces nothing: no earlier component shows a state that changes while the page is open |
| Reload buttons | `button.reload` (page head; its icon is drawn by `shared/theme.css` from the first frame, since Dec 1, 2026) and `button.reload.small` (a panel's `.ph`), wrapped by `shared/reload.js` in `.reloader` with an `.rnote`; in a panel header the title and button sit in `.phtitle` | Added Nov 18, 2026 (mock-up approved that day). On a page with live or updated data: `.reload` at the end of the page head's `.meta` line, after the "Readings to …" text, reloads all of the page's data without reloading the page; `.reload.small` beside a panel's title reloads only that panel. Write the button with its label as text (`<button class="reload small" type="button">Reload this chart</button>`); `reloadPage(button, load)` and `reloadPart(button, load)` add the circular-arrow icon, keep the text as the screen-reader label and tooltip, spin the icon and disable the button while loading, then show "Updated hh:mm" (the visitor's clock, fading after 6 seconds) or "Couldn't reload, try again". `load` returns a promise; false or a rejection counts as failed. Clicks within 30 seconds of a reload (10 after a failure) are ignored, to spare NASA's, ESA's and NOAA's servers; a page reload spins the panel buttons too and starts their wait; `markUpdated(button)` records a reload made by the page's own timer. 30 px (34 on phones), 26 px small, each with a 40 px tap area. Replaces nothing: no earlier component fetches a page's data again without reloading the page |
| Map card | `section.panel.mapcard` › `.maplayout` › `.mapmain` (`.mapframe` holding the map as `.mapsurface`, a canvas or an SVG; then `.mapbar` rows, `.mapbar.famous` with a `.barlbl`, a `.mapkey` and the `.caption`) and `aside.mapside` (`.selcard`, `.legendbox`, `.ctl` settings, each with a `.label`); in the frame `.ovl` overlays: `.ovl-date` or `.ovl-title` (top left), `.ovl-find` (`.findbox`, `.findlist`; top right), `.ovl-scale`, `.loading`; `shared/mapframe.js` adds `.ovl-zoom` (the map's own buttons, then + − ⟲ ⛶), `.ovl-pad` (the arrows) and `.ovl-hint` | Added Nov 18, 2026; **version 2 decided Nov 20, 2026** (the developer: every map much bigger, with full screen, arrows and the same layout everywhere). Every map, globe and sky chart of the site is a map card: the solar system map (since Dec 4, 2026 in the place of the Asteroid Tracker's map and the spacecraft map), the Asteroid Tracker's orbit diagram, the Image Explorer's Earth map and globe, Planetary Maps, Orbit Watch's globe and the Exoplanets sky map. **A filter column** (the solar system map, Dec 4, 2026; mock-up approved Dec 3, 2026, in `map/map.css`): the side column as one panel, "Filters" with "Reset all", ready-made views as round chips, then a group for each kind of object (a coloured dot, its name and how many are shown, a disclosure and a switch; one group open at a time) holding range sliders with their value on the right and their labels under them, check rows with a count on the right, option buttons and a colour choice, and a foot with the total shown and "Copy a link to this view"; every filter that is on shows under the map as a chip with ×, with a key of the colours; on phones the column opens as a sheet from the bottom from a "Filters" button on the map. In the interface type (`--ui`), like the frame. The card breaks out of the page's column to `min(100vw − 48 px, 1760 px)` and, since Dec 4, 2026 (option D, decided by the developer), stands on a dark band from one edge of the window to the other (`.mapcard::before`, `#0A0E15` in both modes, hairlines above and below, drawn by a clipped shadow so the page never scrolls sideways), so the wider map reads as a full-width section while every page's title stays the same; the frame is `clamp(500 px, 100svh − 230 px, 980 px)` tall (64svh on phones, one column below 1100 px; Dec 1, 2026: a little shorter than the screen, so there is always page to scroll by), the side column 360 px, running with the page (it does not scroll inside itself, except in `.maplayout.level`; a long list in it has its own scroll box). **The page scrolls past a map** (Dec 1, 2026): the wheel zooms a map only with Ctrl (⌘ on a Mac) held or a trackpad pinch, and on a touch screen one finger scrolls the page while two move and zoom the map; a short note in the map says so (`.ovl-coop`), and in full screen the map takes every gesture. Every map gets its controls from `mapFrame(frame, {zoomIn, zoomOut, reset, pan, resize, hint, extra, keys})` and nowhere else: + − ⟲ ⛶ at the bottom right, the arrow pad beside them (from 761 px), the keys + − arrows 0/Home F Esc, the hint at the bottom left fading after first use; full screen uses the browser's own, or `.pseudo-full` with `body.noscroll` where a part of the page cannot go full screen (iPhone). `svgView(svg)` makes a still SVG zoom and pan like a map. The frame is `--deep`; `.mapframe.space` near-black (`#05080D`). The map's own drawing, dots and keys stay in the project's style sheet. The page check refuses a map outside a map card and a frame under 60 % of the window's height (50 % on a phone). Since Dec 5, 2026 `.mapcard.tall` gives a taller map and `.maplayout.level` ends the side column level with the map's column, scrolling inside when it holds more (both beside the map only, over 1100 px; the solar system map); a card that opens in it is scrolled into view. |
| Space events | `.tminus` (`.tm-sign`, `.tm-g` › `.tm-n` + `.tm-l`, `.tm-c`; `.tm-words`; `.up`), `.launchboard` › `.lb-main` (`.lb-top`, `.lb-title`, `dl.lb-facts`, `.actions`) and `.lb-side` (`.evlist.compact`); `.evlist` › `li` (`.ev-d`, `.ev-k` with `.tag.ev-t.t-<type>`, `.pill` and `.badge`s, `h3`, `p`, `.ev-l`, `.ev-r`); `.monthhead`; `.calnav`, `.calmore`, `.calgrid` › `.cg-h`, `.cg-d` (`.cg-out`, `.cg-past` dimmed, `.cg-today`, `.cg-sel`; a fixed height on phones) › `button.cg-n` (the day), `.cg-dots` (phones), `button.cg-e.t-<type>` (`b` the time and `i` the operator on one line, the title under them; two at most), `.cg-more`, and `.caldetail` (`.cd-head`) under a week; `.placecard` (`.placewho`, `.placeact`, `.placesearch`, `.placehits`) | Added Dec 17, 2026 for the space events calendar (`events/`) and the home page's "Next launch" (mock-up approved Dec 17, 2026, with the calendar as the main view and a tapped event opening under its week). The countdown's figures change every second in groups of a fixed width (tabular figures), so nothing shifts; screen readers hear a separate `aria-live` line once a minute; nothing animates. The type's colour is on an event's edge and its tag: brass for launches, red for close passes, blue for eclipses and meteor showers, amber for spacewalks, dockings and landings, green for ISS flyovers. On a computer every day of the month shows each event's time and operator over its title; on phones (up to 760 px) a day shows a coloured dot per event and the whole day is one button, as the cells are too narrow to read; a tapped event, or a tapped day, opens in `.caldetail` under its week, with the time, the operator and everything else; events whose day is not set show in `.calmore` under the grid; on phones `.calagenda` lists the month's events from today on under the grid (Dec 19, 2026), and the List view scrolls in `.scrollbox.evbox`; the toolbar is `.toolbar.evtools` and the line above it `.notice.evnote` (with room kept for its text). The place card moved from `asteroid-tracker/tracker.css` to the theme on Dec 17, 2026, shared by "Visible from here" and the ISS flyovers |
| Scroll box | `.scrollbox` on a table's panel or `.pb` (with `tabindex="0"` and an `aria-label` when it is the panel) | Added Nov 20, 2026 (the developer: the long lists of asteroids must not run down the whole page). A list of more than about fifteen rows scrolls inside its box: at most `min(640 px, 70svh)` (72svh on phones), the heading row held at the top, a soft shade at the edges that have more, a thin brass scroll bar. Used by the tracker's week, year, risk and visible lists, Within reach, an asteroid's close approaches, the Exoplanets list and Orbit Watch's close passes. "Show more" buttons stay under the box. The page check refuses a table of more than 15 rows taller than 900 px outside one |
| Small surprises | `shared/eggs.js` (loaded by `shared/footer.js` when the page is idle), `img.medal.egg-turn`, `.egg-comet` | Added Nov 18, 2026: the patch at the top of the home and Contact pages, pressed five times, turns once ("Ad astra, per data."); the Konami code or typing "liftoff" sends a comet across the screen ("Liftoff. Go for orbit."); a note in the browser's console links the source code. They change no data and store or send nothing; with reduced motion only the note shows. A new one is added in `shared/eggs.js` and listed here |
| Site search | `.navfind` › `.navsearch` + `.navfind-box` + `.navfind-list.fresults` (top bar, from 761 px; `shared/navfind.js`), `.fsearch` (footer), `dialog.dlg.searchdlg` with `.shead2`, `.sbody.fresults`, `.sfoot`; results from `shared/finder.js` in `.fgroup`s (`.fg-head`, `.hits` › `a.hit`, `.fpics` › `a.fpic`); `shared/search.js`, `shared/search.json` | Added Nov 19, 2026 (approved that day). Since Dec 3, 2026 one engine (`shared/finder.js`) for the panel and the home page's large search, with results in groups: pages, words explained (the glossary), asteroids, planets (the Exoplanets list, loaded on the first search), spacecraft, and a row of matching pictures from NASA's Image and Video Library (after three letters), with a link to search every picture in the Image Explorer. Opened by the button, "Search the site" in the footer, `/` or Ctrl+K (Cmd+K). Searches every page's heading, description and section headings, the views in the footer's SECTIONS and the spacecraft of the spacecraft map; ↑ ↓ choose, Enter opens, Esc closes; with nothing typed it lists the projects and tools. The list (`shared/search.json`) is built by `dev/build_search.py`, which GitHub runs after every push with the Project Record, so pages never add themselves. Only the words for pictures leave the browser (listed on the Privacy page). A page that must not show the top-bar button has `<body data-nosearch>`. Since Dec 4, 2026 (decided by the developer): the top bar's search is a 40 px icon that opens into a field over the menu's words (which fade out), with the results in a panel under it (`shared/navfind.js`; up to 760 px the panel opens instead); and every search box understands a question (`shared/ask.js`): typing slips put right, the question's own words set aside, an "Answer" group first (`.fgroup[aria-label="Answer"]`, worked out from the site's data where it can, such as where the space station is now), and "Searched for …" (`.fg-read`) when words were read differently from what was typed |
| Home search | `section.section.finder-sec` › `.finder` › `label.finder-box` (icon, `input#finderQ[role=combobox]`, `kbd`), `p.finder-try` (`.lbl` + `.chip`s), `.finder-results` (floating) › `.fresults[role=listbox]`, `.fhint`; `shared/home.js` | Added Dec 3, 2026: the large search under the home page's heading, the same engine and results as the panel, in a panel that floats over the page (it never moves the page); ideas to try under it; on a phone the box moves up under the top bar when it is used |
| Photo rail | `.rail[data-hscroll]` › `button.shot` › `.pic` › `img`, `.cap`, `.when`; `.shot.skel-shot` placeholders; `dialog.dlg.photo-dlg` › `.shead2`, `.pbody`, `.pfoot` | Added Dec 3, 2026 (home page, "The Earth from the space station"): the eight newest astronaut photos, clear ones first, four across on a computer and sliding sideways on a phone; each opens large in a panel with its date, NASA's credit and a link to its page at NASA. A photo that cannot be loaded leaves an empty frame |
| Ways in | `.ways` › `.way` › `h3`, `p`, `ul` of links | Added Dec 3, 2026 (home page): four short columns of where to go, two on tablets, one on phones |
| Keyboard shortcuts | `shared/keys.js` (the `?` panel, a `.keylist` in a `dialog.dlg`), `kbd`; the keys are handled in `shared/footer.js` | Added Nov 19, 2026: `/` or Ctrl+K search, `?` the list, `1`–`9` the project's tabs in the order of its tab bar, ← → the previous and next period on tools whose buttons carry `data-key="prev"` and `data-key="next"`, Esc closes a panel. No key acts while the visitor types in a box or uses a control that takes the keys itself (maps, frames, sliders). The panel lists only what works on the open page |
| Copy link to this section | `button.hlink` after each `.section-head h2[id]` (added by `shared/footer.js`) | Added Nov 19, 2026: copies the page's address with `#` and the heading's id, and confirms with a toast. Left out of pages whose address chooses a view (`NOLINKS` in `shared/footer.js`: the Asteroid Tracker's overview and tracker, the Image Explorer's explorer, Planetary Maps, Sky Finder, the component page). 40 px tap area; faint until the heading is pointed at |
| New tools in the menu | (removed) | Added Nov 19, 2026 and removed Dec 4, 2026 (decided by the developer): a glowing dot beside a menu item whose part of the site had a page published since the visitor's last visit. What's new (`whats-new/`) lists every addition; `shared/footer.js` deletes the stored date of the last visit |
| Changes between pages | `@view-transition` and `view-transition-name: topbar` in `shared/theme.css` | Added Nov 19, 2026: pages fade into one another in about a fifth of a second while the top bar stays in place (View Transitions between documents; other browsers simply change page). Off with reduced motion |
| Loading shapes | `.skel.chart`, `.skel.rows`, `.skel.num`, `.skel.line`, each `aria-hidden="true"` with the words in a `.sr` beside it | Added Nov 19, 2026: the brass shimmer of `.loading` in the shape of what is loading (a chart's axes and bars, a table's rows, a figure). Used in place of `.loading` when the shape is known; `.loading` stays for the rest |
| On this page | `nav.tabs.bar[data-spy]` with links to the page's sections | Only on a long page with no project tab bar (Space Weather), in the same place as a project's tab bar: straight after the trail, before the page head (Dec 1, 2026); with `data-spy`, `shared/footer.js` marks the section being read and keeps it in view in the bar. Since Dec 1, 2026 a page has one bar at most: the second bar under a project tab bar was removed |
| Preview cards for shared links | Open Graph and Twitter tags in every page's `<head>`, between `<!-- preview card` and `<!-- /preview card -->`; pictures in `shared/og/` | Added Nov 19, 2026: when a page is shared, apps show a 1200 × 630 picture in the NEDAP look (the patch, the part of the site, its line) with the page's title and description. `python3 dev/build_social.py` writes the tags (run it after adding a page or changing a title or description; `dev/check_docs.py` refuses a page without them); `--images` redraws the pictures, one per part of the site (`CARDS`) |
| Lost in space | `404.html` at the top of the repository | Added Nov 19, 2026: the page GitHub Pages shows for an address with no page: "Lost in space", buttons to the home page and the site search (with the words of the missing address typed in), and cards to every project and tool. Links start from the site's top folder (`<base>` set before anything loads), so it works at any address |

## 6. Page styles

Decided Nov 13, 2026: **a page adds no styles of its own** (no `<style>` block, no `style="…"` attribute). A project's
style sheet (`asteroid-tracker/tracker.css`, `image-explorer/explorer.css`, `mars-data/mars.css`,
`spacecraft/spacecraft.css`, `sky-finder/sky-finder.css`, `planet-maps/maps.css`, `orbit-watch/orbit.css`, `exoplanets/exoplanets.css`) holds only the inside of its tools: the chart drawing, the
maps and their buttons, the orbit diagram, the globe, the picture viewer, the asteroid tables. It may adjust a shared
component inside its own parts (`.mapbar .seg`, `.chip.play`), never restyle one on its own (`.btn { … }`). Values a
script works out from data (a key's colour, a tooltip's position) are set by the script.

Sky Finder is a home-screen app with its own app bar and full-screen view; its style sheet keeps those, on the same
colours, type and buttons.

## 7. Charts

- **Background** `--deep` (the panel), gridlines `--line`, axis text 11 px muted serif, axis titles in brass capitals.
- **Series colours, in order:** brass `#C0A062`, blue `#8AA9C9`, green `#8FB996`, copper `#C9784A`, lilac `#B79AC8`,
  amber `#D1A956` (`--s1` to `--s6`). Never more than six; group the rest as "Other".
- **Highlight** with brass-bright `#E2C88E`; everything else dims.
- **Hazard / warning** uses `--red` only for things that are actually flagged (for example NASA's "potentially
  hazardous" flag), never for decoration.
- **Every chart** sits in a panel with a title, units on its axes, a source line under it, a tooltip with exact values
  and a "How to read this". Colour is never the only way to tell series apart (labels or shapes too).
- **Estimates** (asteroid diameters) are drawn as a range (a bar from min to max), not one point.
- **Agencies:** every source line names the agency the numbers come from (NASA, NASA/JPL, ESA). No agency logos or
  agency colours; NASA and ESA data share the same series colours.
- **Labels drawn over maps and diagrams** get a dark outline (canvas `strokeText`, SVG `paint-order: stroke`).

## 8. Screen sizes

Everything must look right at 320, 375, 390 (phones), 600 (large phones), 768, 820, 1024 (tablets), 1280 and 1440
(computers). 600 and 820 px were added on Dec 20, 2026, to match CMGitR's format checks.

## 9. Accessibility

- Text contrast at least 4.5 : 1 (cream and brass on navy both pass).
- Every control reachable and usable from the keyboard, with a visible brass focus ring.
- Images have descriptions (NASA's own captions where there are); decorative pictures have empty `alt`.
- One `h1` per page; headings in order.
- Motion is never needed to understand anything, and stops with "reduce motion".

## 10. Feel (decided Nov 12, 2026; version 2 since Nov 13)

- **Feedback:** everything pressable changes colour or border over 0.15 s on hover; buttons, chips and segments move
  down 1 px while pressed; cards and pictures lift 2 px on hover. "Reduce motion" turns this off.
- **Tap targets:** at least 40 px tall on phones (44 px for the main buttons and fields).
- **Rows that don't fit:** segmented controls and chip rows scroll sideways on phones with a soft fade on the side where
  there is more, and the chosen button scrolled into view (`shared/footer.js`: `.seg`, `.popular`, `[data-hscroll]`).
  Tabs wrap instead.
- **Fields:** a brass ring on focus; date pickers, dropdowns and scrollbars drawn dark (`color-scheme: dark`); short
  placeholders that fit a 375 px phone.
- **The top bar** is solid, so nothing shows through it while scrolling.

## 11. Quality checklist (every change)

1. `python3 dev/check_styles.py` and `python3 dev/check_wording.py` pass.
2. Look at the page at all the widths above, with real data, with the data missing and with NASA out of reach.
3. No console errors.
4. At 320 and 375 px: nothing runs off the screen, nothing is cut off inside its box, tap targets are 40 px or taller.
5. Hover, press and focus look right on every control.
6. The page uses only the components above; anything new went through the component page first.
