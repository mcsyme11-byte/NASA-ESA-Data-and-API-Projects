#!/usr/bin/env python3
# NASA and ESA Data Projects · the page check · © 2026 Malcolm Syme · mcsyme11@gmail.com
#
# Opens every page and view of the site in a real browser (Chromium through Playwright) at the widths of
# docs/DESIGN.md and reports what a visitor would see go wrong (added Nov 18, 2026; step 3 of docs/CHECKS.md):
#   PAGE-WIDE  the page is wider than the screen (it scrolls sideways)
#   offscreen  text running off the screen        clip     text cut off inside its box
#   svgclip    chart labels cut off by the chart; since Dec 4, 2026 also any text or shape of a chart drawing (svg.chart)
#              that reaches more than 2 px outside the drawing, on any side   overlap  two pieces of text on top of each other
#   tap        a control under 40 px tall on a phone (inline links in text, and .reload, which has a 40 px tap area,
#              are left out)
#   tiny       text under 10.5 px                  nofade   a sideways-scrolling row without the edge fade
#   noname     a control with no name for screen readers; nolabel a field without a label; noalt an image without alt
#   dupid      an id used twice                    h1       not exactly one visible h1
#   errors     script errors                       bad      a file of the site that is missing (404)
#   headings   a heading level skipped (h2 straight to h4)
#   nolabelcell a value in a table shown as cards on a phone without its label (data-l or data-label)
#   plainlink  a link inside running text that is not underlined (told apart by colour alone)
#   scrolled   a sideways row scrolled on arrival although its chosen first item was in view
#   aria       aria-selected outside tabs, options and rows; aria-expanded on a table row; an empty table heading
#   brokenimg  a picture that failed to load left on show (its description in an empty frame)
#   staleview  the footer still marks the old view after a switch of view inside the page
#   jumplink   a link of an "On this page" bar (nav[data-spy]) whose section is missing, or that leaves the page
#   layout-shift  the page jumps as it loads (more than CLS_MAX)     weight  more loaded on arrival than the budget
#   (Nov 20, 2026, from the site-wide formatting review)
#   cramped    text closer than 8 px to the side of its box, or 3 px to its top or bottom
#   squeezed   six or more words held in a column under eight letters wide
#   map        a map outside a map card, or a map frame under 60 % of the window's height (50 % on a phone)
#   longlist   a table of more than 15 rows taller than 900 px that is not in a scroll box (.scrollbox)
#   segcut     wider than a phone (761 px and up), a row of choices (.seg) cut off and scrolling sideways (since Dec 5,
#              2026 any number of choices; up to five at 1024 px and wider before)
#   (Dec 1, 2026; every page is also checked in light mode, at 375 and 1280 px)
#   contrast   text under 4.5:1 against what is behind it (3:1 for large text), in either mode
#   topline    the reading-progress line away from the top edge of the top bar (it doubled the menu's underline)
#   msgnarrow  a message in a grid of cards held in one column instead of across the grid
#   srcopen    a credit line (p.srcline) left open instead of folded into "Credits" (the GIBS acknowledgement stays open)
# Requests to other sites are blocked, so every page is also seen in its "NASA out of reach" state; with
# FAILDATA=404 the site's own data files fail too. Screenshots of every page land in the output folder.
#
#   pip install playwright && python3 -m playwright install chromium     (once)
#   python3 dev/check_pages.py                         every page at 320, 375, 390, 600, 768, 820, 1024, 1280 and 1440 px
#   python3 dev/check_pages.py --widths 320,1280       chosen widths
#   python3 dev/check_pages.py --only orbit-watch      pages whose address contains the text (several: a,b; the home page: home)
#   python3 dev/check_pages.py --out /tmp/pages        where the screenshots and report.json go (default /tmp/nedap-pages)
#   python3 dev/check_pages.py --changed               only the pages touched since origin/main (all pages when shared/
#                                                       files changed), at 375 and 1280 px: what the pre-push check runs
# Exit code 1 when anything is found. A missing data file of a job that has not run yet ("bad: 404 …/data/…") is
# reported to the Data updates chat, not fixed in the page.
import asyncio, functools, http.server, json, os, re, subprocess, sys, threading
from playwright.async_api import async_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CHANGED = False
WIDTHS = [320, 375, 390, 600, 768, 820, 1024, 1280, 1440]   # 600 and 820 since Dec 20, 2026 (CMGitR's format checks)
LIGHT_WIDTHS = (375, 1280)          # light mode (Dec 1, 2026) is checked at a phone and a computer width
THEMES = "both"
# budgets (Nov 18, 2026): layout shift as a page loads (Google's "good" limit is 0.1), and what a page loads on
# arrival; the tools that are big by nature have their own budget, and nothing else may grow past the general one
CLS_MAX = 0.1
WEIGHT_KB = 2500
# (weights are as served by the local server, before GitHub Pages compresses them to about a third)
# Dec 2, 2026: the globe's budget 6,000 → 6,100 kB; it was 9 kB under, and the shared footer and theme (every page) grew
# by about 10 kB with the footer's new layout, the download buttons, the glossary tips and the app
# Dec 17, 2026: the globe's budget 6,100 → 6,200 kB; it was 35 kB over after the theme grew by 13 kB (the space events
# components) and the astronaut photos' daily data grew
WEIGHT_OK = {'orbit-watch/tracker.html': 6000, 'map/': 9000, 'image-explorer/explore.html#globe': 6200,
             'image-explorer/explore.html': 3500,
             # the year view and the search read the whole asteroid list (data/neos.json, about 43,000 orbits) on purpose
             'asteroid-tracker/tracker.html#year': 6500, 'asteroid-tracker/tracker.html#search': 6500}   # first match wins
# views that are not separate files: a page's tabs reached by address, and one asteroid's own page
# (since Nov 19, 2026 the asteroid is the first one in the daily copy: the page check blocks NASA, so an asteroid
# outside the copy only ever showed the "NASA could not be reached" state; 99942 was also not a NeoWs id)
def _copied_asteroid():
    try:
        with open(os.path.join(ROOT, 'asteroid-tracker/data/neows/index.json'), encoding='utf-8') as f:
            return json.load(f)['neo'][0]
    except (OSError, ValueError, KeyError, IndexError):
        return '2099942'
EXTRA = ['asteroid-tracker/tracker.html#year', 'asteroid-tracker/tracker.html#search',
         'asteroid-tracker/object.html?id=' + _copied_asteroid(),
         # (Dec 4, 2026) Compare worlds with its widest figures, rings and moons: the default pair fitted where these did not
         'learn/compare.html?a=neptune&b=uranus', 'learn/compare.html?a=x:KELT-9%20b&b=saturn']


def pages():
    files = subprocess.run(['git', 'ls-files', '*.html'], cwd=ROOT, capture_output=True, text=True).stdout.splitlines()
    out = []
    for f in sorted(files):
        if 'mockup' in f or '/vendor/' in f or f.startswith(('brand/', 'docs/', 'dev/')):
            continue
        out.append(f[:-len('index.html')] if f.endswith('index.html') else f)
    js = open(os.path.join(ROOT, 'shared/footer.js'), encoding='utf-8').read()
    out += sorted(set(re.findall(r"'([\w./-]+\.html#\w+|[\w./-]+/#\w+)'", js)))      # tab views listed in SECTIONS
    return out + EXTRA


def changed_pages(all_pages):
    """Pages touched by the commits not yet on origin/main (and the working tree): all of them when a shared file changed."""
    diff = subprocess.run(['git', 'diff', '--name-only', 'origin/main'], cwd=ROOT, capture_output=True, text=True).stdout.splitlines()
    if any(f.startswith('shared/') or f == 'dev/check_pages.py' for f in diff):
        return all_pages
    folders = {f.split('/')[0] for f in diff if '/' in f}
    roots = {f for f in diff if '/' not in f and f.endswith('.html')}
    return [p for p in all_pages if p.split('/')[0] in folders or (not p and 'index.html' in roots) or p in roots]


def serve():
    class Quiet(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a):
            pass
    handler = functools.partial(Quiet, directory=ROOT)
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), handler)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return f'http://127.0.0.1:{srv.server_address[1]}/'


JS = r"""
() => {
  const out = {clip: [], offscreen: [], overlap: [], tap: [], tiny: [], noname: [], noalt: [], dupid: [], nolabel: [], h1: 0};
  const vis = (e) => { const r = e.getBoundingClientRect(); const cs = getComputedStyle(e);
    return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && cs.display !== 'none' && +cs.opacity !== 0 && !e.closest('[hidden],dialog:not([open])') && !(e.closest('details:not([open])') && !e.closest('summary')); };
  const desc = (e) => { let s = e.tagName.toLowerCase(); if (e.id) s += '#' + e.id; if (e.className && typeof e.className === 'string') s += '.' + e.className.trim().split(/\s+/).slice(0,2).join('.');
    const t = (e.innerText || e.getAttribute('aria-label') || e.value || '').trim().replace(/\s+/g,' ').slice(0, 50); return s + (t ? ' "' + t + '"' : ''); };
  const W = innerWidth;
  const phone = W <= 760;
  // text leaves: elements with their own non-empty text nodes
  // text inside a scroll box that is scrolled out of view, and screen-reader-only text (.sr), is not seen on screen
  const scrolledAway = (e) => { const r = e.getBoundingClientRect(); for (let a = e.parentElement; a && a !== document.body; a = a.parentElement) {
    const cs = getComputedStyle(a); if (/auto|scroll|hidden/.test(cs.overflowX + cs.overflowY)) { const ar = a.getBoundingClientRect();
      if (r.bottom < ar.top || r.top > ar.bottom || r.right < ar.left || r.left > ar.right) return true; } } return false; };
  const leaves = [...document.querySelectorAll('body *')].filter(e => !['SCRIPT','STYLE','SVG','svg','NOSCRIPT','OPTION'].includes(e.tagName) && !e.closest('.sr') && [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()) && vis(e) && !scrolledAway(e));
  const scrollRow = (e) => e.closest('.hscroll,[data-hscroll],.tabs,.popular,.tablewrap,.scroll,pre,table') ;
  for (const e of leaves) {
    // clipped by an ancestor with overflow other than visible
    const r = e.getBoundingClientRect();
    // measure text extent with a range (inline-level elements report their own box)
    const range = document.createRange(); range.selectNodeContents(e); const tr = range.getBoundingClientRect();
    let a = e.parentElement;
    while (a && a !== document.body) {
      const cs = getComputedStyle(a);
      if (cs.overflowX !== 'visible' || cs.overflowY !== 'visible') {
        const ar = a.getBoundingClientRect();
        const scrollable = /auto|scroll/.test(cs.overflowX + cs.overflowY);
        if (e.closest('svg')) { if (!scrollable && (tr.right > ar.right + 1.5 || tr.left < ar.left - 1.5)) out.svgclip = (out.svgclip||[]).concat([desc(e).slice(0,60)]); break; }
        if (!scrollable && (tr.right > ar.right + 1.5 || tr.left < ar.left - 1.5 || tr.bottom > ar.bottom + 1.5)) {
          out.clip.push(desc(e) + ' clipped by ' + desc(a).slice(0,60) + ` (${Math.round(tr.right - ar.right)}px)`); break; }
        break;
      }
      a = a.parentElement;
    }
    if (getComputedStyle(e).textOverflow === 'ellipsis' && e.scrollWidth > e.clientWidth + 1) out.clip.push(desc(e) + ' ellipsis-truncated');
    if (!scrollRow(e) && (tr.right > W + 1 || tr.left < -1) && getComputedStyle(e).position !== 'fixed') out.offscreen.push(desc(e) + ` (right ${Math.round(tr.right)} / ${W})`);
    const fs = parseFloat(getComputedStyle(e).fontSize); if (fs < 10.5) out.tiny.push(desc(e) + ' ' + fs + 'px');
  }
  // overlaps between text leaves that aren't nested, using text-range rects
  const boxes = [];
  // text in a bar held on screen while the page scrolls (sticky or fixed) passes over the page by design
  const held = (e) => { for (let a = e; a && a !== document.body; a = a.parentElement) if (/sticky|fixed/.test(getComputedStyle(a).position)) return true; return false; };
  // the part of a text shown through its scroll boxes (a row half scrolled out of a .scrollbox is cut at the box's edge)
  const clipTo = (e, r) => { let L = r.left, R = r.right, T = r.top, B = r.bottom;
    for (let a = e.parentElement; a && a !== document.body; a = a.parentElement) { const cs = getComputedStyle(a);
      if (/auto|scroll|hidden/.test(cs.overflowX + cs.overflowY)) { const ar = a.getBoundingClientRect();
        L = Math.max(L, ar.left); R = Math.min(R, ar.right); T = Math.max(T, ar.top); B = Math.min(B, ar.bottom); } }
    return R > L && B > T ? { left: L, right: R, top: T, bottom: B, width: R - L, height: B - T } : null; };
  for (const e of leaves.filter(e => !e.closest('svg,canvas,.ol-viewport,.tip,[role=tooltip]') && !held(e))) {
    for (const n of e.childNodes) if (n.nodeType === 3 && n.textContent.trim()) { const rg = document.createRange(); rg.selectNodeContents(n);
      for (const r0 of rg.getClientRects()) { const r = clipTo(e, r0); if (r && r.width > 2 && r.height > 2) boxes.push([e, r]); } }
  }
  // clipped-away text inside a scroll container isn't visible; keep only boxes inside the viewport of their scroll parent
  for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
    const [a, ra] = boxes[i], [b, rb] = boxes[j];
    if (a === b || a.contains(b) || b.contains(a)) continue;
    const ix = Math.min(ra.right, rb.right) - Math.max(ra.left, rb.left), iy = Math.min(ra.bottom, rb.bottom) - Math.max(ra.top, rb.top);
    if (ix > 3 && iy > 3) {
      // ignore when one sits in a scrolled-away part of a scroll container
      const pa = getComputedStyle(a).position, pb = getComputedStyle(b).position;
      out.overlap.push(desc(a).slice(0,70) + '  ×  ' + desc(b).slice(0,70) + ` (${Math.round(ix)}x${Math.round(iy)} @${Math.round(ra.top+scrollY)})`);
      if (out.overlap.length > 25) break;
    }
  }
    for (const e of document.querySelectorAll('a[href],button,input:not([type=hidden]),select,summary,[role=button],[role=tab],textarea')) {
    if (!vis(e)) continue;
    const r = e.getBoundingClientRect();
    const inline = e.tagName === 'A' && getComputedStyle(e).display === 'inline' && e.closest('p,li,td,dd,.note,.lede,.srcline,.fnote,figcaption');
    // an invisible tap area drawn by ::before or ::after counts (link pills, the reload buttons)
    const area = Math.max(r.height, ...['::before', '::after'].map((w) => { const cs = getComputedStyle(e, w); return cs.content !== 'none' && cs.position === 'absolute' ? parseFloat(cs.height) || 0 : 0; }));
    if (phone && !inline && !e.classList.contains('reload') && area < 40 && !(e.type === 'checkbox' || e.type === 'radio')) out.tap.push(desc(e) + ` ${Math.round(r.width)}x${Math.round(r.height)}`);
    const name = (e.getAttribute('aria-label') || e.innerText || e.value || e.title || (e.labels && e.labels[0] && e.labels[0].innerText) || e.getAttribute('placeholder') || (e.querySelector && e.querySelector('img[alt],svg title') ? 'img' : '') || e.getAttribute('aria-labelledby') || '').trim();
    if (!name) out.noname.push(desc(e));
    if (/INPUT|SELECT|TEXTAREA/.test(e.tagName) && !(e.labels && e.labels.length) && !e.getAttribute('aria-label') && !e.getAttribute('aria-labelledby') && !e.title) out.nolabel.push(desc(e));
  }
  for (const im of document.querySelectorAll('img')) if (vis(im) && !im.hasAttribute('alt')) out.noalt.push(desc(im) + ' ' + (im.getAttribute('src')||'').slice(0,60));
  for (const e of document.querySelectorAll('body *')) {
    if (!vis(e)) continue; const cs = getComputedStyle(e);
    if (/auto|scroll/.test(cs.overflowX) && e.scrollWidth > e.clientWidth + 2 && e.clientHeight < 120 && !e.classList.contains('hscroll')) out.nofade = (out.nofade||[]).concat([desc(e).slice(0,80)]);
  }
  // (Nov 18, 2026) heading levels: no step down of more than one (h2 straight to h4)
  out.headings = []; let last = 0;
  for (const h of document.querySelectorAll('main h1, main h2, main h3, main h4, main h5, main h6')) {
    if (!vis(h) && !h.classList.contains('sr')) continue; const lv = +h.tagName[1];
    if (last && lv > last + 1) out.headings.push(`h${last} → ${desc(h).slice(0, 60)}`); last = lv; }
  // (Nov 18, 2026) on phones every value of a table shown as cards carries its label
  if (phone) for (const td of document.querySelectorAll('.table.stack td:not(:first-child), table.neo td:not(:first-child)')) {
    if (!vis(td) || td.colSpan > 1 || td.closest('tr.drow, tr.msg') || !td.textContent.trim()) continue;
    if (td.children.length === 1 && td.firstElementChild.matches('.btn, .chip') && td.textContent.trim() === td.firstElementChild.textContent.trim()) continue;
    if (!td.hasAttribute('data-l') && !td.hasAttribute('data-label')) { (out.nolabelcell = out.nolabelcell || []).push(desc(td).slice(0, 60)); } }
  // (Nov 18, 2026) a link inside running text is underlined, not told apart by its colour alone
  for (const a of document.querySelectorAll('main p a[href], main li a[href], main figcaption a[href], main .note a[href], main .caption a[href]')) {
    if (!vis(a) || a.className || a.closest('nav, .footer, .tabs, .card, .btn, button, [role=tab]')) continue;
    const cs = getComputedStyle(a); if (cs.display !== 'inline') continue;
    if (!cs.textDecorationLine.includes('underline') && !parseFloat(cs.borderBottomWidth)) (out.plainlink = out.plainlink || []).push(desc(a).slice(0, 60)); }
  // (Nov 18, 2026) a sideways-scrolling row is not scrolled on arrival when its chosen item is already in view
  for (const r of document.querySelectorAll('.hscroll')) {
    const sel = r.querySelector('[aria-pressed="true"], [aria-selected="true"], [aria-current]');
    if (sel && r.scrollLeft > 2 && sel === r.firstElementChild) (out.scrolled = out.scrolled || []).push(desc(r).slice(0, 60)); }
  // (Nov 18, 2026) aria-selected only on tabs, options and grid rows; buttons that switch a view use aria-pressed
  for (const e of document.querySelectorAll('[aria-selected]')) {
    const role = e.getAttribute('role') || '';
    if (!/^(tab|option|row|gridcell|columnheader|rowheader|treeitem)$/.test(role) && e.tagName !== 'TR' && e.tagName !== 'LI') (out.aria = out.aria || []).push(desc(e).slice(0, 60) + ' aria-selected'); }
  for (const e of document.querySelectorAll('tr[aria-expanded]')) (out.aria = out.aria || []).push(desc(e).slice(0, 40) + ' aria-expanded on a table row');
  for (const th of document.querySelectorAll('th')) if (vis(th) && !th.textContent.trim() && !th.getAttribute('aria-label')) (out.aria = out.aria || []).push('an empty table heading');
  // (Nov 18, 2026, from the Planetary Maps chat) a picture that failed to load is hidden, never left on show as its
  // description in an empty frame; the page check has no outside servers, so this tests every outside picture
  for (const im of document.querySelectorAll('img')) {
    if (!vis(im) || !im.complete || im.naturalWidth || !im.currentSrc) continue;
    const fig = im.closest('figure');
    (out.brokenimg = out.brokenimg || []).push(desc(im).slice(0, 50) + (fig ? ' in ' + desc(fig).slice(0, 40) : '')); }
  // (Nov 20, 2026, from the site-wide formatting review) text pressed against the edge of its box: the nearest box
  // with a border or a background of its own leaves at least 8 px beside the text, and 4 px above and below it
  const boxOf = (e) => { for (let a = e; a && a !== document.body; a = a.parentElement) { const cs = getComputedStyle(a);
      if (a.matches('main, header, footer, nav, section:not(.panel):not(.card):not(.ctl), .page, .wrap, td, th, tr, table, tbody, thead')) { if (a.matches('td, th, tr, table')) return null; continue; }
      const bw = parseFloat(cs.borderLeftWidth) + parseFloat(cs.borderRightWidth);
      const bg = cs.backgroundColor !== 'rgba(0, 0, 0, 0)' && cs.backgroundColor !== 'transparent';
      if ((bw > 0 && parseFloat(cs.borderTopWidth) > 0) || (bg && parseFloat(cs.borderRadius) > 0)) return a; } return null; };
  for (const e of leaves) {
    if (e.closest('svg, canvas, .ol-viewport, input, select, textarea, .tag, .badge, .pill, .newdot, kbd, .sr, .tip, [role=tooltip], .maptag, .ovl-hint, .skel, .footer')) continue;
    const box = boxOf(e); if (!box || box.matches('.btn, .chip, button, .seg button, .tabs a, .tabs button, summary, kbd, .tag, .badge, .pill, input, select, .ovl-pad, .skel')) continue;
    const cs = getComputedStyle(box), br = box.getBoundingClientRect();
    if (/auto|scroll/.test(cs.overflowX + cs.overflowY) || box.matches('.seg, .chips, .popular')) continue;   // a scrolling row or list: its edges cut the text on purpose
    const rg = document.createRange(); rg.selectNodeContents(e); const tr = rg.getBoundingClientRect();
    if (tr.width < 2 || tr.height < 2) continue;
    const L = tr.left - (br.left + parseFloat(cs.borderLeftWidth)), R = (br.right - parseFloat(cs.borderRightWidth)) - tr.right;
    const T = tr.top - (br.top + parseFloat(cs.borderTopWidth)), B = (br.bottom - parseFloat(cs.borderBottomWidth)) - tr.bottom;
    // a side without a border counts only when the box has a background of its own (a stat strip's open sides do not)
    const filled = cs.backgroundColor !== 'rgba(0, 0, 0, 0)' && cs.backgroundColor !== 'transparent';
    const has = (side) => filled || parseFloat(cs['border' + side + 'Width']) > 0;
    // text inside a list that scrolls within the box is cut by the list, not pressed against the box
    let inner = false; for (let a = e.parentElement; a && a !== box; a = a.parentElement) if (/auto|scroll/.test(getComputedStyle(a).overflowY)) { inner = true; break; }
    if (inner) continue;
    if ((has('Left') && L < 8) || (has('Right') && R < 8) || (has('Top') && T < 3) || (has('Bottom') && B < 3)) (out.cramped = out.cramped || []).push(desc(e).slice(0, 55) + ' in ' + desc(box).slice(0, 40) + ` (gaps ${Math.round(L)}/${Math.round(R)}/${Math.round(T)}/${Math.round(B)})`);
  }
  // (Nov 20, 2026) squeezed text: a paragraph of several words held in a column under eight letters wide
  for (const e of leaves) {
    if (e.closest('svg, table, .tag, .chip, .btn, button, nav, .footer, .ovl-pad')) continue;
    const words = e.textContent.trim().split(/\s+/).length, fs = parseFloat(getComputedStyle(e).fontSize), r = e.getBoundingClientRect();
    if (words >= 6 && r.width < fs * 8 && r.height > fs * 4) (out.squeezed = out.squeezed || []).push(desc(e).slice(0, 60) + ` (${Math.round(r.width)} px wide)`);
  }
  // (Nov 20, 2026) maps: every map is a map card (docs/DESIGN.md, "Map card"), and its frame is big: at least 60 % of the
  // window's height on a computer and 50 % on a phone
  for (const m of document.querySelectorAll('.ol-viewport, .mapframe')) {
    if (!vis(m)) continue;
    if (!m.closest('.mapcard')) { (out.map = out.map || []).push(desc(m).slice(0, 50) + ' is not inside a map card'); continue; }
    if (!m.matches('.mapframe')) continue;
    const h = m.getBoundingClientRect().height, need = innerHeight * (phone ? .5 : .6);
    if (h < need - 1 && !document.fullscreenElement) (out.map = out.map || []).push(desc(m).slice(0, 50) + ` is ${Math.round(h)} px tall (needs ${Math.round(need)})`);
  }
  // (Nov 20, 2026) long lists of rows scroll inside a box (.scrollbox) instead of running down the whole page
  for (const t of document.querySelectorAll('main table:not(.credits)')) {
    if (!vis(t) || t.closest('.scrollbox, details:not([open])')) continue;
    const n = t.querySelectorAll(':scope > tbody > tr').length, h = t.getBoundingClientRect().height;
    if (n > 15 && h > 900) (out.longlist = out.longlist || []).push(desc(t).slice(0, 50) + ` (${n} rows, ${Math.round(h)} px)`);
  }
  // (Nov 20, 2026) on a computer a set of up to five choices is shown whole, never cut off in a sideways scroll;
  // since Dec 5, 2026 every set of choices wider than a phone, however many (the map's eight famous close passes were cut
  // off at 1280 px, out of reach of a mouse); those rows now wrap (shared/theme.css)
  if (W >= 761) for (const g of document.querySelectorAll('main .seg')) {
    if (!vis(g)) continue;
    if (g.scrollWidth > g.clientWidth + 2) (out.segcut = out.segcut || []).push(desc(g).slice(0, 60) + ` (${g.scrollWidth} px in ${g.clientWidth})`); }
  // (Nov 20, 2026) a message (no results, loading, could not load) in a grid of cards spans the grid, never one column
  for (const m of document.querySelectorAll('main :is(.state, .notice, .empty)')) {
    const g = m.parentElement; if (!vis(m) || !g || getComputedStyle(g).display !== 'grid') continue;
    if (getComputedStyle(g).gridTemplateColumns.split(' ').length > 1 && m.getBoundingClientRect().width < g.getBoundingClientRect().width * .6)
      (out.msgnarrow = out.msgnarrow || []).push(desc(m).slice(0, 60)); }
  // (Dec 1, 2026) text readable against what is behind it, in both light and dark: at least 4.5:1, or 3:1 for large text
  // (24 px, or 18.7 px bold); faded-out, disabled and placeholder text, and text over pictures, maps and charts, are left out
  { const rgb = (c) => { const m = c.match(/[\d.]+/g); return m ? m.map(Number) : null; };
    const L = ([r, g, b]) => { const f = (v) => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }; return .2126 * f(r) + .7152 * f(g) + .0722 * f(b); };
    const under = (e) => { for (let a = e; a; a = a.parentElement) { const cs = getComputedStyle(a);
        if (cs.backgroundImage !== 'none' && !/gradient/.test(cs.backgroundImage)) return null;
        const c = rgb(cs.backgroundColor); if (c && (c.length < 4 || c[3] >= .85)) return c.slice(0, 3); }
      return rgb(getComputedStyle(document.body).backgroundColor).slice(0, 3); };
    const low = [];
    for (const e of leaves) {
      if (e.closest('svg, canvas, .mapframe, .media, figure img, [disabled], .faint, .skel, .sr, .tip, .ovl, .starfield, .hero-art, picture, .sep, .ext, [aria-hidden="true"]') || !vis(e)) continue;
      let op = 1; for (let a = e; a; a = a.parentElement) op *= parseFloat(getComputedStyle(a).opacity); if (op < .95) continue;
      const cs = getComputedStyle(e), fg = rgb(cs.color); if (!fg || (fg.length > 3 && fg[3] < .95)) continue;
      const bg = under(e); if (!bg) continue;
      const r1 = L(fg), r2 = L(bg), ratio = (Math.max(r1, r2) + .05) / (Math.min(r1, r2) + .05);
      const fs = parseFloat(cs.fontSize), big = fs >= 24 || (fs >= 18.6 && +cs.fontWeight >= 600);
      if (ratio < (big ? 3 : 4.5)) low.push(desc(e).slice(0, 50) + ` (${ratio.toFixed(1)}:1)`);
    }
    if (low.length) out.contrast = [...new Set(low)]; }
  // (Dec 1, 2026) the reading-progress line keeps to the top edge of the top bar, clear of the menu's underline
  { const rb = document.querySelector('.topbar .readbar'), tb = document.querySelector('.topbar');
    if (rb && tb && Math.abs(rb.getBoundingClientRect().top - tb.getBoundingClientRect().top) > 1) out.topline = ['the reading line is not at the top edge of the top bar']; }
  // (Nov 20, 2026) the detailed credit lines fold into "Credits" (shared/footer.js); the GIBS acknowledgement stays open
  for (const p of document.querySelectorAll('main p.srcline')) if (vis(p) && !p.closest('details') && !/Global Imagery Browse Services/.test(p.textContent))
    (out.srcopen = out.srcopen || []).push(desc(p).slice(0, 60));
  // (Dec 3, 2026) a box and what follows it in the page never touch (Planetary Maps' steps ran into its rules panel; the
  // Control room's tables into the line after them). Parts of one box (a panel's head, body and foot), a label above
  // its control and a reading above its chart are joined on purpose and left out.
  {
    const BOX = '.panel, .mapcard, .notice, .tablewrap, .frame, .stats, .tiles, .cards, .grid2, .split, .panels, .steps, figure, .scrollbox';
    const flow = (e) => { const r = e.getBoundingClientRect(), st = getComputedStyle(e); return r.height > 0 && st.display !== 'none' && st.visibility !== 'hidden' && st.position !== 'absolute' && st.position !== 'fixed'; };
    for (const e of document.querySelectorAll('main *')) {
      if (!flow(e) || !['block', 'flow-root'].includes(getComputedStyle(e.parentElement).display)) continue;
      if (e.parentElement.closest('.panel, .mapcard, .frame, footer, .card, .notice, .callout, dialog')) continue;
      let pr = e.previousElementSibling; while (pr && !flow(pr)) pr = pr.previousElementSibling;
      if (!pr || pr.matches('.sr, script, style, .backlink, .crumbs, .pagehead') || !(e.matches(BOX) || pr.matches(BOX))) continue;
      if (e.matches('svg.chart, .seg, .chips') || (pr.matches('.caption, .label') && e.matches('.seg, .chips'))) continue;
      const gap = e.getBoundingClientRect().top - pr.getBoundingClientRect().bottom;
      if (gap < 8 && gap > -2) (out.touching = out.touching || []).push(desc(pr).slice(0, 40) + ' and ' + desc(e).slice(0, 40) + ' touch (' + Math.round(gap) + 'px)');
    }
  }
  // (Dec 4, 2026) the text and shapes of a chart drawing stay inside it (Compare worlds' rings and labels did not)
  for (const svg of document.querySelectorAll('svg.chart')) {
    if (!vis(svg)) continue;
    const sr = svg.getBoundingClientRect();
    for (const g of svg.querySelectorAll('text, circle, rect, path, line, ellipse, polyline, polygon')) {
      if (g.closest('defs, clipPath, mask, marker, pattern, [clip-path]')) continue;          // clipped by the drawing itself
      let hidden = false;                                                                       // a hover mark parked out of sight
      for (let x = g; x && x !== svg; x = x.parentElement) { const cs = getComputedStyle(x); if (cs.visibility === 'hidden' || cs.display === 'none' || +cs.opacity === 0 || cs.clipPath !== 'none') { hidden = true; break; } }
      if (hidden) continue;
      const r = g.getBoundingClientRect();
      if (!r.width && !r.height) continue;
      if (r.left < sr.left - 2 || r.right > sr.right + 2 || r.top < sr.top - 2 || r.bottom > sr.bottom + 2)
        { out.svgclip = (out.svgclip || []).concat([desc(g).slice(0, 50) + ' outside ' + desc(svg).slice(0, 30) + ` (${Math.round(r.left - sr.left)}/${Math.round(sr.right - r.right)}/${Math.round(r.top - sr.top)}/${Math.round(sr.bottom - r.bottom)})`]); }
    }
  }
  // (Dec 3, 2026) a link or a button inside another, in the HTML or built by a script: the browser ends the outer one
  // early and the rest of it spills across the page (the cards of Dec 2, 2026); dev/check_html.py checks the HTML files
  for (const e of document.querySelectorAll('a a, a button, button a, button button, a select, a input, button input, a details, summary a, summary button, label label'))
    (out.nested = out.nested || []).push(desc(e).slice(0, 50) + ' inside ' + desc(e.parentElement.closest('a, button, summary, label')).slice(0, 50));
  // page weight and layout shift (measured by the page check's start-up script)
  const res = performance.getEntriesByType('resource').concat(performance.getEntriesByType('navigation'));
  out.kb = Math.round(res.reduce((t, r) => t + (r.encodedBodySize || r.transferSize || 0), 0) / 1024);
  out.cls = Math.round((window.__cls || 0) * 1000) / 1000;
  out.clsWhat = (window.__clsWhat || []).slice(0, 6);
  const ids = {}; for (const e of document.querySelectorAll('[id]')) ids[e.id] = (ids[e.id] || 0) + 1;
  out.dupid = Object.entries(ids).filter(([k, v]) => v > 1).map(([k, v]) => k + '×' + v);
  out.h1 = [...document.querySelectorAll('h1')].filter(vis).length;
  out.sw = document.documentElement.scrollWidth; out.W = W;
  out.title = document.title;
  return out;
}
"""


async def run(outdir, widths, only):
    os.makedirs(outdir, exist_ok=True)
    base = serve()
    report = {}
    todo = changed_pages(pages()) if CHANGED else pages()
    if not todo:
        print('Page check: no page changed.')
        return 0
    async with async_playwright() as p:
        b = await p.chromium.launch()
        views = [(w, 'dark') for w in widths] + [(w, 'light') for w in widths if w in LIGHT_WIDTHS and THEMES != 'dark']
        if THEMES == 'light':
            views = [(w, 'light') for w in widths]
        for w, theme in views:
            # reduced motion: sections that rise into view when scrolled to would otherwise stay invisible below the first
            # screen, in the screenshots and in every check above (found Nov 18, 2026)
            ctx = await b.new_context(viewport={'width': w, 'height': 900}, service_workers='block', device_scale_factor=1,
                                      reduced_motion='reduce')
            # layout shift as the page loads (Nov 18, 2026: tiles and stats drawn only by script pushed pages down)
            await ctx.add_init_script("window.__cls=0;window.__clsWhat=[];new PerformanceObserver(l=>{for(const e of l.getEntries())if(!e.hadRecentInput){window.__cls+=e.value;if(e.value>0.02)for(const s of (e.sources||[]).slice(0,3)){const n=s.node;window.__clsWhat.push((n&&n.nodeType===1?n.tagName.toLowerCase()+(n.id?'#'+n.id:'')+(n.className&&n.className.baseVal===undefined?'.'+String(n.className).trim().split(/\\s+/)[0]:''):'text')+' moved '+Math.round(s.currentRect.y-s.previousRect.y)+'px, height '+Math.round(s.previousRect.height)+' to '+Math.round(s.currentRect.height)+' at '+Math.round(e.startTime)+' ms')}}}).observe({type:'layout-shift',buffered:true});")
            if theme == 'light':
                await ctx.add_init_script("try{localStorage.setItem('nedap-theme','light')}catch(e){}")
            pg = await ctx.new_page()
            errs, bad = [], []
            pg.on('pageerror', lambda e: errs.append('pageerror: ' + str(e)[:160]))
            pg.on('console', lambda m: m.type == 'error' and errs.append('console: ' + m.text[:160]))
            pg.on('response', lambda r: (r.status >= 400 and r.url.startswith(base)) and bad.append(f'{r.status} {r.url[len(base):]}'))

            async def handler(route):
                u = route.request.url
                if u.startswith(base):
                    if os.environ.get('FAILDATA') and re.search(r'/data/|\.json(\?|$)', u) and not u.endswith('webmanifest'):
                        return await route.fulfill(status=int(os.environ['FAILDATA']), content_type='text/plain', body='down')
                    return await route.continue_()
                return await route.abort()
            await pg.route('**/*', handler)
            for u in todo:
                if only and not any(o in u or (o == 'home' and u == '') for o in only.split(',')):
                    continue
                errs.clear(); bad.clear()
                await pg.goto('about:blank')                 # every page fresh: a change of #view alone does not reload it
                try:
                    await pg.goto(base + u, wait_until='load', timeout=30000)
                except Exception as e:
                    errs.append('goto: ' + str(e)[:120])
                await pg.wait_for_timeout(2500)
                try:
                    res = await pg.evaluate(JS)
                except Exception as e:
                    res = {'evalerror': str(e)[:200]}
                # (Nov 18, 2026) after a switch of view inside the page, the footer marks the view now showing
                try:
                    stale = await pg.evaluate("""async () => { const bad = [];
                      for (const b of document.querySelectorAll('.tabs.bar button[data-view]')) {
                        if (b.offsetParent === null) continue; b.click(); await new Promise((r) => setTimeout(r, 120));
                        const marks = [...document.querySelectorAll('.footer .fcol a[aria-current]')].filter((a) => a.dataset.view !== undefined);
                        const want = location.hash || '';
                        if (marks.some((a) => a.dataset.view && a.dataset.view !== want && !(a.dataset.view === '#earth' && !want)))
                          bad.push('after "' + b.textContent.trim() + '" the footer still marks ' + marks.map((a) => a.textContent).join(', '));
                      } return bad; }""")
                    if stale:
                        res['staleview'] = stale
                except Exception:
                    pass
                res['errors'] = [e for e in errs if 'ERR_FAILED' not in e and 'Failed to load resource' not in e]
                res['bad'] = list(dict.fromkeys(bad))
                report[f'{w}{"-light" if theme == "light" else ""} {u or "/"}'] = res
                name = re.sub(r'[^a-z0-9]+', '_', (u or 'home').lower()).strip('_')
                await pg.screenshot(path=f'{outdir}/{name}__{w}{"_light" if theme == "light" else ""}.png', full_page=True)
                # (Dec 3, 2026) the search works: the home page's large search and the search panel each give results
                # for a word, inside the window, and the first result opens a page of the site
                try:
                    probe = await pg.evaluate("""async () => { const bad = []; const wait = (t) => new Promise((r) => setTimeout(r, t));
                      const box = document.getElementById('finderQ');
                      if (box) { box.focus(); box.value = 'mars'; box.dispatchEvent(new Event('input')); await wait(900);
                        const hits = document.querySelectorAll('#finderResults a.hit'), r = document.getElementById('finderResults').getBoundingClientRect();
                        if (hits.length < 3) bad.push('the home search gave ' + hits.length + ' results for "mars"');
                        if (r.left < -1 || r.right > innerWidth + 1) bad.push('the home search results run off the window');
                        box.value = ''; box.dispatchEvent(new Event('input')); box.blur();
                        // an idea under the box (its click focuses the box and searches at once: the race of Dec 3, 2026)
                        const chip = document.querySelector('.finder-try .chip');
                        if (chip) { chip.click(); await wait(1200);
                          if (!document.querySelectorAll('#finderResults a.hit').length) bad.push('the idea "' + chip.textContent + '" under the home search gave no results');
                          box.value = ''; box.dispatchEvent(new Event('input')); box.blur(); } }
                      // (Dec 4, 2026) the top bar's search opens into a field in the bar (shared/navfind.js) where the bar
                      // shows it; else, and from the footer, the search panel opens. Both answer a question.
                      const nf = document.querySelector('.topbar .navfind'), nfShown = nf && getComputedStyle(nf).display !== 'none';
                      if (nfShown) { nf.querySelector('button.navsearch').click(); await wait(600);
                        const inp = nf.querySelector('.navfind-box input');
                        if (!inp || !nf.classList.contains('open')) bad.push('the top bar search does not open');
                        else { if (document.activeElement !== inp) bad.push('the top bar search does not take the keyboard when it opens');
                          inp.value = 'wjere is the iss'; inp.dispatchEvent(new Event('input')); await wait(1500);
                          const list = nf.querySelector('.navfind-list'), lr = list.getBoundingClientRect();
                          if (nf.querySelectorAll('.navfind-list a.hit').length < 2) bad.push('the top bar search gave no results for "wjere is the iss"');
                          if (!nf.querySelector('.navfind-list .fg-read')) bad.push('the top bar search did not put "wjere" right');
                          if (lr.left < -1 || lr.right > innerWidth + 1) bad.push('the top bar search results run off the window');
                          inp.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); await wait(300);
                          if (nf.classList.contains('open')) { bad.push('Esc does not close the top bar search'); nf.querySelector('.nf-close')?.click(); }
                          const fs = document.querySelector('button.fsearch');
                          if (fs) { fs.click(); await wait(500);
                            if (!nf.classList.contains('open')) bad.push('"Search the site" in the footer does not open the top bar search');
                            nf.querySelector('.nf-close')?.click(); await wait(200); } }
                        if (document.querySelector('.topbar .nav')?.inert) bad.push('the top menu stays out of reach after the search closes'); }
                      // the footer's "Search the site" opens the same field where the bar shows it, else the search panel
                      const open = nfShown ? null : document.querySelector('button.fsearch');
                      if (open) { open.click(); await wait(500); const inp = document.querySelector('dialog.searchdlg input');
                        if (!inp) bad.push('the search panel does not open');
                        else { inp.value = 'aurora'; inp.dispatchEvent(new Event('input')); await wait(900);
                          if (document.querySelectorAll('dialog.searchdlg a.hit').length < 2) bad.push('the search panel gave no results for "aurora"');
                          document.querySelector('dialog.searchdlg').close(); } }
                      return bad; }""")
                    if probe:
                        report[f'{w}{"-light" if theme == "light" else ""} {u or "/"}']['finder'] = probe
                except Exception as e:
                    report[f'{w}{"-light" if theme == "light" else ""} {u or "/"}']['finder'] = ['the search check failed: ' + str(e)[:100]]
                # (Dec 3, 2026) the menu opens on every page: pointing at a word of the top menu opens the sheet of
                # its part of the site, solid, with its pages (the earlier panels were attached on the home page only)
                if w >= 1024:
                    try:
                        word = await pg.query_selector('.topbar .nav > a[data-sec]')
                        has_menu = await pg.query_selector('.topbar .nav')    # Sky Finder, an app of its own, has no top menu
                        if not has_menu:
                            pass
                        elif not word:
                            report[f'{w}{"-light" if theme == "light" else ""} {u or "/"}']['menu'] = ['the top menu has no word that opens a sheet']
                        elif word:
                            await word.hover()
                            await pg.wait_for_timeout(700)
                            got = await pg.evaluate("""() => { const s = document.querySelector('.gn-sheet'); if (!s) return 'no sheet';
                              const r = s.getBoundingClientRect(), bg = getComputedStyle(s).backgroundColor, n = s.querySelectorAll('a').length;
                              if (r.height < 60) return 'the sheet did not open (' + Math.round(r.height) + ' px)';
                              if (!n) return 'the sheet has no links';
                              const a = bg.match(/rgba?\\(([^)]+)\\)/); if (a && a[1].split(',').length === 4 && parseFloat(a[1].split(',')[3]) < 1) return 'the sheet is see-through (' + bg + ')';
                              return ''; }""")
                            await pg.mouse.move(5, 880)
                            await pg.wait_for_timeout(500)
                            if got:
                                report[f'{w}{"-light" if theme == "light" else ""} {u or "/"}']['menu'] = [got]
                    except Exception as e:
                        report[f'{w}{"-light" if theme == "light" else ""} {u or "/"}']['menu'] = ['the menu check failed: ' + str(e)[:100]]
                # (Nov 20, 2026) every link of an "On this page" bar leads to a section of this same page
                try:
                    links = await pg.evaluate("[...document.querySelectorAll('nav[data-spy] a[href]')].map((a) => a.getAttribute('href'))")
                    path0 = await pg.evaluate('location.pathname')
                    jump = []
                    for h in links:
                        if not h.startswith('#') or not await pg.evaluate('(id) => !!document.getElementById(id)', h[1:]):
                            jump.append(f'{h}: no section with that id on the page')
                            continue
                        await pg.evaluate('(h) => document.querySelector(`nav[data-spy] a[href="${h}"]`).click()', h)
                        await pg.wait_for_timeout(400)
                        if await pg.evaluate('location.pathname') != path0:
                            jump.append(f'{h}: leaves the page for {await pg.evaluate("location.pathname")}')
                            break
                    if jump:
                        report[f'{w}{"-light" if theme == "light" else ""} {u or "/"}']['jumplink'] = jump
                except Exception:
                    pass
            await ctx.close()
        # (Dec 3, 2026) the live status page also as it is when a data source is failing: the longer message pushed
        # the Data collection page down on phones, and every check of the day ran while all sources were up to date
        # (the Control room, the developer's own page, is left out: its message for the Data updates chat appears only when
        # a source fails, on purpose, and moves the page by design)
        for u in [x for x in ('data-collection/',) if x in todo]:
            for w in [x for x in widths if x in (375, 1280)]:
                key = f'{w} {u}'
                if key not in report:
                    continue
                ctx = await b.new_context(viewport={'width': w, 'height': 900}, service_workers='block', reduced_motion='reduce')
                await ctx.add_init_script("window.__cls=0;window.__clsWhat=[];new PerformanceObserver(l=>{for(const e of l.getEntries())if(!e.hadRecentInput){window.__cls+=e.value;if(e.value>0.02)for(const s of (e.sources||[]).slice(0,3)){const n=s.node;window.__clsWhat.push((n&&n.nodeType===1?n.tagName.toLowerCase()+(n.id?'#'+n.id:''):'text')+' moved '+Math.round(s.currentRect.y-s.previousRect.y)+'px')}}}).observe({type:'layout-shift',buffered:true});")
                pg = await ctx.new_page()

                async def failing(route):
                    r = route.request.url
                    if not r.startswith(base):
                        return await route.abort()
                    if '/shared/data/status/' in r and r.split('?')[0].endswith('.json'):
                        resp = await route.fetch()
                        try:
                            d = json.loads(await resp.text())
                            for src in list((d.get('sources') or {}).values())[:1]:
                                src['state'] = 'failed'
                                src['note'] = 'the source did not answer (a test of this page in its failing state)'
                            return await route.fulfill(response=resp, body=json.dumps(d))
                        except Exception:
                            return await route.fulfill(response=resp)
                    return await route.continue_()
                await pg.route('**/*', failing)
                try:
                    await pg.goto(base + u, wait_until='load', timeout=30000)
                    await pg.wait_for_timeout(2500)
                    cls = await pg.evaluate('Math.round(window.__cls * 1000) / 1000')
                    if cls > CLS_MAX:
                        report[key]['failcls'] = [f'{cls} with a source failing: ' + '; '.join((await pg.evaluate('window.__clsWhat'))[:4])]
                except Exception as e:
                    report[key]['failcls'] = ['the failing-state check failed: ' + str(e)[:100]]
                await ctx.close()
        await b.close()
    json.dump(report, open(f'{outdir}/report.json', 'w'), indent=1)
    known = json.load(open(os.path.join(ROOT, 'dev/known_issues.json'), encoding='utf-8'))['issues']
    found = 0
    import datetime
    today = datetime.date.today()
    for k, r in report.items():
        issues = {x: r.get(x) for x in ('clip', 'svgclip', 'nofade', 'offscreen', 'overlap', 'tap', 'tiny', 'noname', 'noalt',
                                        'dupid', 'nolabel', 'errors', 'bad') if r.get(x)}
        for x in ('headings', 'nolabelcell', 'plainlink', 'scrolled', 'aria', 'staleview', 'brokenimg', 'jumplink', 'cramped',
                  'squeezed', 'map', 'longlist', 'srcopen', 'segcut', 'msgnarrow', 'contrast', 'topline', 'nested', 'finder', 'touching', 'menu', 'failcls'):
            if r.get(x):
                issues[x] = r[x]
        if r.get('cls', 0) > CLS_MAX:
            issues['layout-shift'] = f"{r['cls']} (more than {CLS_MAX}: something is drawn late and pushes the page; draw placeholders in the HTML): " + '; '.join(r.get('clsWhat', []))
        page = k.split(' ', 1)[1]
        budget = next((kb for pat, kb in WEIGHT_OK.items() if pat in page), WEIGHT_KB)
        if r.get('kb', 0) > budget:
            issues['weight'] = f"{r['kb']} kB loaded (budget {budget} kB; load big parts only when they are opened)"
        if r.get('sw', 0) > r.get('W', 0):
            issues['PAGE-WIDE'] = f"{r['sw']}>{r['W']}"
        if r.get('h1') != 1:
            issues['h1'] = r.get('h1')
        if 'evalerror' in r:
            issues['eval'] = r['evalerror']
        page = k.split(' ', 1)[1]
        mark = {}
        for x in list(issues):
            hit = next((i for i in known if i['check'] == x and page.startswith(i['page'])), None)
            if hit:
                age = (today - datetime.date.fromisoformat(hit['since'])).days
                mark[x] = f"known, with the {hit['owner']} chat since {hit['since']}" + (' (OVERDUE: over 14 days)' if age > 14 else '')
        if issues:
            if any(x not in mark for x in issues):
                found += 1
            print('==', k)
            for x, v in issues.items():
                if isinstance(v, list):
                    v = v[:8] + (['…+%d' % (len(v) - 8)] if len(v) > 8 else [])
                print('  ', x, v, ('  [' + mark[x] + ']') if x in mark else '')
    print(f'\nPage check: {len(report)} page views, {found} with something to fix (known issues in dev/known_issues.json are '
          f'shown but do not count). Screenshots: {outdir}')
    return found


if __name__ == '__main__':
    a = sys.argv[1:]
    opt = lambda k, d=None: a[a.index(k) + 1] if k in a else d
    CHANGED = '--changed' in a
    THEMES = opt('--theme', 'both')          # dark, light or both (light at LIGHT_WIDTHS only)
    widths = [int(x) for x in opt('--widths', '375,1280' if CHANGED else ','.join(map(str, WIDTHS))).split(',')]
    sys.exit(1 if asyncio.run(run(opt('--out', '/tmp/nedap-pages'), widths, opt('--only'))) else 0)
