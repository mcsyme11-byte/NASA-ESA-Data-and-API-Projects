// NASA and ESA Data Projects · the site-map footer on every page · © 2026 Malcolm Syme · mcsyme11@gmail.com
//
// Builds the footer of every page from one list (decided Nov 17, 2026; laid out again Dec 2, 2026): the NEDAP mark and
// name with the site tools opposite (search, install, the live data status); a column for each part of the site
// listing its pages; a strip of what the site holds; then the copyright with the legal links opposite, and the
// credit line. Each page loads it with
//   <script type="module" src="<path to>/shared/footer.js"></script>
// and has this footer (each page's detailed data credits sit above it, in <p class="srcline"> lines):
//   <footer class="footer">
//     <div class="ftop"><p class="copy">© 2026 <strong>Malcolm Syme</strong> · <a href="mailto:…">…</a></p></div>
//     <p class="fnote">Data courtesy of NASA and ESA. An independent project, not endorsed by NASA or ESA.</p>
//   </footer>
// The copyright line and the credit line stay in the page itself (they read without this script); everything else is
// added here, once. A page is listed by adding it to SECTIONS below; a page that is not live yet is left out with
// `soon: true` until it is published.
// It also loads shared/motion.js (reading progress, back to top, gliding tabs, rising sections), replaces the "‹ Back" link with the trail of pages above this one (crumbs below), adds the menu's panels, the phone menu and the light and dark switch (siteNav below), the soft edge fade on rows that
// scroll sideways (wireScrollRows), and the live data status (addLiveStatus, since Nov 14, 2026): a light and one line
// saying whether the site's data is up to date, updating now, late or failed, linked to the data-collection page.
// Since Nov 19, 2026 it also adds the site tools (siteTools below): the search button in the top bar and "Search the
// site" in the footer (shared/search.js), the keyboard shortcuts (shared/keys.js lists them with `?`), "Copy link to this
// section" after each section heading, the menu's dots for new tools, and the highlight of the section being read in an
// "On this page" bar (`nav.tabs[data-spy]`). Since Dec 2, 2026: the explanation of a glossary word (a.term), the
// download buttons (button.dl, shared/download.js), "Install the app" and the offline copy (sw.js).
// Links are worked out from this file's own address, so they are right at any folder depth.

const REPO = 'https://github.com/mcsyme11-byte/NASA-ESA-Data-and-API-Projects';
const root = new URL("../", import.meta.url.split("?")[0]);

// the page's own footer: the last <footer class="footer"> (a page may show a footer's parts as an example above it)
const pageFooter = () => [...document.querySelectorAll('footer.footer')].pop() || null;

// [label, address from the site's top folder, options]; `soon: true` keeps a page out until it is live
const SECTIONS = [
  ['Asteroid Tracker', [['Overview', 'asteroid-tracker/', { d: 'The project at a glance, and every part of it' }],
    ['This week', 'asteroid-tracker/tracker.html', { d: 'Every asteroid passing Earth in the next seven days' }],
    ['Impact risk', 'asteroid-tracker/tracker.html#risk', { d: 'NASA\'s and ESA\'s risk lists, side by side' }],
    ['Visible from here', 'asteroid-tracker/tracker.html#visible', { d: 'Passes you could see from your own sky' }],
    ['Within reach', 'asteroid-tracker/mining.html', { added: '2026-11-17', d: 'What a spacecraft could reach, and what it is made of' }]]],
  ['Image Explorer', [['Overview', 'image-explorer/', { d: 'The project at a glance, and every part of it' }],
    ['Earth map', 'image-explorer/explore.html#earth', { d: 'Any day\'s satellite picture of the whole Earth' }],
    ['Globe', 'image-explorer/explore.html#globe', { d: 'The Earth turning, with storms, fires and volcanoes' }],
    ['Picture library', 'image-explorer/explore.html#library', { d: 'NASA\'s and ESA\'s pictures, by name, place or mission' }]]],
  ['Mars Data', [['Overview', 'mars-data/', { d: 'Weather on Mars from two rovers, in figures' }],
    ['Charts', 'mars-data/charts/', { d: 'Temperature, pressure, wind and dust, sol by sol' }],
    ['How the data is made', 'mars-data/method/', { d: 'From the rovers\' files to clean tables' }]]],
  ['Space Watch', [['Overview', 'space-watch/', { added: '2026-11-17', d: 'Four tools on the space around Earth and beyond' }],
    ['Orbit Watch', 'orbit-watch/', { added: '2026-11-17', d: 'Satellites and space junk, live on a globe' }],
    ['Space Weather', 'space-weather/', { added: '2026-11-17', d: 'The Sun now: flares, storms and the aurora' }],
    ['Exoplanets', 'exoplanets/', { added: '2026-11-17', d: 'Planets around other stars, and how they are found' }],
    ['Planetary Maps', 'planet-maps/', { added: '2026-11-17', d: 'The Moon and Mars, with landing sites and routes' }]]],
  ['Learn', [['Overview', 'learn/', { added: '2026-12-02', d: 'Lessons, a glossary, comparisons and a timeline' }],
    ['Lessons', 'learn/#lessons', { added: '2026-12-02', d: 'Five short lessons with real data and a quiz each' }],
    ['Glossary', 'learn/glossary.html', { added: '2026-12-02', d: 'Every word and unit the site uses, explained' }],
    ['Compare worlds', 'learn/compare.html', { added: '2026-12-02', d: 'Two planets, moons or asteroids side by side' }],
    ['Timeline', 'learn/timeline.html', { added: '2026-12-02', d: 'Missions and discoveries, from 1958 to today' }]]],
  // (Dec 4, 2026) the solar system map has its own word in the top menu; its sheet offers ready-made views (map/#…)
  ['Map', [['The solar system map', 'map/', { added: '2026-12-04', d: 'The planets, the asteroids and the spacecraft, on one map' }],
    ['Spacecraft', 'map/#spacecraft', { added: '2026-12-04', d: 'Every active mission, from Earth orbit to the Voyagers' }],
    ['Hazardous asteroids', 'map/#hazardous', { added: '2026-12-04', d: 'The potentially hazardous ones, and the risk lists' }],
    ['Passing soon', 'map/#soon', { added: '2026-12-04', d: 'Asteroids passing Earth in the next 30 days' }],
    ['This week', 'map/#week', { added: '2026-12-04', d: 'What is passing Earth in the next seven days, close up' }],
    ['Tours', 'map/#tours', { added: '2026-12-04', d: 'Short guided stories on the map' }]]],
  ['More', [['Sky Finder', 'sky-finder/', { d: 'Point your phone at tonight\'s passing asteroid' }],
    ['Space events', 'events/', { added: '2026-12-17', d: 'Launches with a countdown, close passes, eclipses and more' }],
    ['What’s new', 'whats-new/', { added: '2026-12-02', d: 'Every addition to the site, newest first' }],
    ['How the data is collected', 'data-collection/', { d: 'The automatic jobs that keep the data fresh' }],
    ['About', 'about/', { d: 'What this project is and who made it' }], ['Contact', 'contact/', { d: 'Questions, ideas and corrections' }],
    // (Dec 11, 2026) built, kept off the site until the station has data; at go-live it moves to its own "Station" part
    ['NEDAP Ground Station', 'ground-station/', { soon: true, d: 'The project\'s own receiving station and what it hears' }]]]
];
// `added` (YYYY-MM-DD): the day a page was published, kept as a record (the menu's dot that used it was removed on
// Dec 4, 2026; What's new lists every addition). Give each new page its date when it is published.
// the bottom row (Dec 1, 2026): Legal holds Privacy, Terms, Credits and the licence, so they are not repeated here
const LEGAL = [['Legal', 'legal/'], ['Source code', REPO, { external: true }]];
// the site's version, from this file's version tag (?v=YYYYMMDDNN, raised with every change of the shared files), linked
// to the repository's history of changes (Nov 19, 2026): "Version 2026.11.19.01"
const TAG = new URL(import.meta.url).searchParams.get('v') || '';
if (/^\d{10}$/.test(TAG)) LEGAL.push([`Version ${TAG.slice(0, 4)}.${TAG.slice(4, 6)}.${TAG.slice(6, 8)}.${TAG.slice(8)}`,
  REPO + '/commits/main', { external: true }]);

// the same page whether written as folder/ or folder/index.html
const norm = (p) => p.replace(/index\.html$/, '');

// the footer's links to views of the page that is open (#globe, #risk): the mark moves with the view. Pages change
// the address with history.replaceState, which tells nobody, so it is wrapped here (Nov 18, 2026: the footer kept
// marking "Picture library" after a switch to the Globe).
const views = [];
function markViews() {
  for (const a of views) {
    const on = a.dataset.view === location.hash || (a.dataset.view === '#earth' && !location.hash);
    if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  }
}
for (const k of ['replaceState', 'pushState']) {
  const was = history[k];
  history[k] = function (...args) { const r = was.apply(this, args); markViews(); return r; };
}
addEventListener('hashchange', markViews);
addEventListener('popstate', markViews);

function link(label, href, opt = {}) {
  const a = document.createElement('a');
  a.textContent = label;
  if (opt.external) {
    a.href = href; a.target = '_blank'; a.rel = 'noopener';
    a.append(Object.assign(document.createElement('span'), { className: 'ext', textContent: ' ↗' }));
    a.setAttribute('aria-label', label + ' (on GitHub, opens in a new tab)');
    return a;
  }
  const u = new URL(href, root);
  a.href = u.href;
  const samePath = norm(u.pathname) === norm(location.pathname);
  // the page, or the view of it that is showing (#risk), is marked; the Earth map is the explorer's first view
  if (samePath) { a.dataset.view = u.hash; views.push(a); }
  if (samePath && (u.hash === location.hash || (u.hash === '#earth' && !location.hash))) a.setAttribute('aria-current', 'page');
  // a view of the page already open: follow the address change, then reload if the page does not switch by itself
  if (samePath && u.hash) a.addEventListener('click', () => setTimeout(() => {
    if (location.hash !== u.hash) location.reload();
  }, 50));
  return a;
}

function buildFooter() {
  const footer = pageFooter();
  if (!footer || footer.querySelector('.fmap')) return;

  // 1. the NEDAP mark and name, its line and the site's figures; the tools opposite (search and install are added by
  // siteTools and installButton(), the live data status by addLiveStatus)
  const band = Object.assign(document.createElement('div'), { className: 'fband' });
  const brand = Object.assign(document.createElement('div'), { className: 'fbrand' });
  const home = Object.assign(document.createElement('a'), { className: 'fhome', href: root.href });
  home.setAttribute('aria-label', 'NASA and ESA Data Projects, home');
  home.append(Object.assign(document.createElement('img'), {
    src: new URL('brand/patch/nedap-mark.svg', root).href, alt: '', width: 44, height: 44 }));
  const who = Object.assign(document.createElement('div'), { className: 'fwho' });
  who.innerHTML = '<a class="fname"></a><p class="ftag">Learning and exploring with open data from NASA and ESA.</p>';
  const name = who.querySelector('.fname');
  name.href = root.href;
  name.textContent = 'NASA and ESA Data Projects';
  // the short name on its own line under the full one (Dec 3, 2026)
  name.after(Object.assign(document.createElement('span'), { className: 'fshort', textContent: 'NEDAP' }));
  // what the site holds, counted from SECTIONS and PAGES (the data jobs from the live status, once it has loaded)
  const sec = (n) => (SECTIONS.find(([t]) => t === n) || [, []])[1];
  const toolCount = 3 + sec('Space Watch').filter(([l]) => l !== 'Overview').length + 1
    + sec('More').filter(([l]) => /Sky Finder/.test(l)).length + (sec('Map').length ? 1 : 0);
  // pages built but not live yet (`soon: true`, Dec 11, 2026) are not counted
  const soonPaths = new Set(SECTIONS.flatMap(([, items]) => items.filter(([, , o]) => o && o.soon).map(([, u]) => u)));
  const pageCount = Object.keys(PAGES).filter((k) => k !== '404.html' && !soonPaths.has(k)).length;
  const lessons = Object.values(PAGES).filter((v) => v[2] === 'lesson').length;
  const facts = document.createElement('ul');
  facts.className = 'ffacts';
  facts.setAttribute('aria-label', 'The site in figures');
  facts.innerHTML = `<li><strong>${toolCount}</strong> projects and tools</li><li><strong>${pageCount}</strong> pages</li>`
    + `<li><strong>${lessons}</strong> lessons</li><li><strong class="fjobs">9</strong> automatic data updates</li>`;
  who.append(facts);
  brand.append(home, who);
  const tools = Object.assign(document.createElement('div'), { className: 'ftools' });
  band.append(brand, tools);

  // 2. each section is a <details>: open on wider screens; on phones folded, except the one holding this page
  const cols = Object.assign(document.createElement('nav'), { className: 'fcols' });
  cols.setAttribute('aria-label', 'Site map');
  for (const [title, items] of SECTIONS) {
    const live = items.filter(([, , o]) => !(o && o.soon));
    const col = Object.assign(document.createElement('details'), { className: 'fcol' });
    col.append(Object.assign(document.createElement('summary'), { className: 'fhead', textContent: title }));
    const ul = document.createElement('ul');
    for (const [label, href, o] of live) { const li = document.createElement('li'); li.append(link(label, href, o)); ul.append(li); }
    col.append(ul);
    cols.append(col);
  }
  const wide = matchMedia('(min-width: 761px)');
  const fold = () => cols.querySelectorAll('details').forEach((d) => { d.open = wide.matches || !!d.querySelector('[aria-current]'); });
  fold();
  wide.addEventListener('change', fold);

  const map = Object.assign(document.createElement('div'), { className: 'fmap' });
  map.append(band, cols);

  // 3. where the data comes from; the page's copyright line with the legal links opposite; the credit line stays last
  const src = Object.assign(document.createElement('p'), { className: 'fsrc' });
  src.textContent = 'Open data from NASA, ESA, NOAA, CelesTrak and others, copied and checked through the day. ';
  src.append(link('Sources and credits', 'credits/'));
  src.querySelector('a').className = 'fsrclink';
  const legal = Object.assign(document.createElement('div'), { className: 'flegal' });
  const copy = footer.querySelector('.copy');
  const lnav = Object.assign(document.createElement('nav'), { className: 'flinks' });
  lnav.setAttribute('aria-label', 'Legal');
  for (const [label, href, o] of LEGAL) lnav.append(link(label, href, o));
  if (copy) {
    // the " · email" part stays together, so a narrow screen never leaves the dot alone at the end of a line
    const mail = copy.querySelector('a[href^="mailto:"]'), sep = mail && mail.previousSibling;
    if (sep && sep.nodeType === 3 && /·\s*$/.test(sep.textContent)) {
      sep.textContent = sep.textContent.replace(/\s*·\s*$/, ' ');
      const keep = document.createElement('span'); keep.className = 'nowrap';
      mail.before(keep); keep.append('· ', mail);
    }
    legal.append(copy);
  }
  legal.append(lnav);

  const top = footer.querySelector('.ftop');
  if (top) top.replaceWith(map); else footer.prepend(map);
  map.after(src);
  src.after(legal);
}

// Every page: its name in the trail of links above its heading, and the page above it (Dec 1, 2026: the trail
// replaced the Back button, so the place of every page in the site is shown the same way). A new page is added here
// in the same change as the page; dev/check_docs.py refuses a page of SECTIONS that is missing.
const PAGES = {
  '': ['Home'],
  'asteroid-tracker/': ['Asteroid Tracker', ''], 'asteroid-tracker/tracker.html': ['The tracker', 'asteroid-tracker/'],
  'asteroid-tracker/mining.html': ['Within reach', 'asteroid-tracker/'],
  'asteroid-tracker/object.html': ['Asteroid', 'asteroid-tracker/'],
  'image-explorer/': ['Image Explorer', ''], 'image-explorer/explore.html': ['The explorer', 'image-explorer/'],
  'ground-station/': ['NEDAP Ground Station', ''],
  'mars-data/': ['Mars Data', ''], 'mars-data/charts/': ['Charts', 'mars-data/'], 'mars-data/method/': ['How the data is made', 'mars-data/'],
  'space-watch/': ['Space Watch', ''],
  'orbit-watch/': ['Orbit Watch', 'space-watch/'], 'orbit-watch/tracker.html': ['What\'s in orbit', 'orbit-watch/'],
  'orbit-watch/collisions.html': ['Close calls and collisions', 'orbit-watch/'], 'orbit-watch/cleanup.html': ['Cleaning up', 'orbit-watch/'],
  'space-weather/': ['Space Weather', 'space-watch/'],
  'exoplanets/': ['Exoplanets', 'space-watch/'], 'exoplanets/methods.html': ['How planets are found', 'exoplanets/'],
  'exoplanets/explorer.html': ['Every planet', 'exoplanets/'],
  'planet-maps/': ['Planetary Maps', 'space-watch/'],
  'learn/': ['Learn', ''], 'learn/distances.html': ['How far is far?', 'learn/', 'lesson'],
  'learn/sizes.html': ['How big is an asteroid?', 'learn/', 'lesson'], 'learn/light-curves.html': ['Reading a light curve', 'learn/', 'lesson'],
  'learn/solar-storms.html': ['Storms from the Sun', 'learn/', 'lesson'], 'learn/mars-weather.html': ['Weather on Mars', 'learn/', 'lesson'],
  'learn/glossary.html': ['Glossary', 'learn/'], 'learn/compare.html': ['Compare worlds', 'learn/'], 'learn/timeline.html': ['Timeline', 'learn/'],
  'whats-new/': ['What’s new', ''],
  'events/': ['Space events', ''],
  'sky-finder/': ['Sky Finder', ''], 'sky-finder/how-to.html': ['How to use Sky Finder', 'sky-finder/'],
  'map/': ['The solar system map', ''],
  'data-collection/': ['How the data is collected', ''], 'control-room/': ['Control room', 'data-collection/'],
  'about/': ['About', ''], 'contact/': ['Contact', ''], 'legal/': ['Legal', ''], 'privacy/': ['Privacy', 'legal/'],
  'terms/': ['Terms of use', 'legal/'], 'credits/': ['Credits', 'legal/'], 'design/': ['Components', ''],
  '404.html': ['Lost in space', ''],
};
const here = () => norm(location.pathname.slice(root.pathname.length));
// (Dec 4, 2026) the name of a page of this site from its address, or null (the solar system map's "Back to …")
export function pageName(url) {
  try {
    const u = new URL(url);
    if (u.origin !== location.origin || !u.pathname.startsWith(root.pathname)) return null;
    const k = norm(u.pathname.slice(root.pathname.length));
    return PAGES[k] ? PAGES[k][0] : null;
  } catch { return null; }
}
function crumbs() {
  const el = document.getElementById('back');
  if (!el || !el.classList.contains('backlink')) return;
  let key = here();
  if (!(key in PAGES)) key = document.title.startsWith('Lost in space') ? '404.html' : null;
  if (!key) return;
  const trail = [];
  for (let k = key, n = 0; k !== undefined && n < 6; n++) { trail.unshift([k, PAGES[k][0]]); k = PAGES[k][1]; }
  const nav = document.createElement('nav');
  nav.className = 'crumbs';
  nav.id = 'back';
  nav.setAttribute('aria-label', 'Where this page is');
  trail.forEach(([k, label], i) => {
    if (i) nav.append(Object.assign(document.createElement('span'), { className: 'sep', textContent: '/' }));
    if (i === trail.length - 1) {
      nav.append(Object.assign(document.createElement('span'), { className: 'here', textContent: label }));
      nav.lastChild.setAttribute('aria-current', 'page');
    } else {
      const a = Object.assign(document.createElement('a'), { href: new URL(k, root).href, textContent: label });
      nav.append(a);
    }
  });
  el.replaceWith(nav);
}

// Rows that scroll sideways (segmented controls and chip rows that don't fit a small screen): a soft fade on the side
// where there is more, and the chosen button scrolled into view, so nothing looks cut off. Decided Nov 12, 2026; since
// Nov 13, 2026 (version 2 of the look) tab bars wrap instead and every segmented control (.seg) gets the fade.
const HSCROLL = '.seg, .popular, .tabs.bar, [data-hscroll]';
function fades(el) {
  const more = el.scrollWidth - el.clientWidth;
  el.classList.toggle('hs-l', more > 2 && el.scrollLeft > 2);
  el.classList.toggle('hs-r', more > 2 && el.scrollLeft < more - 2);
}
// the selected item of a sideways row is scrolled into the middle only when it is not already fully in view (measured
// against the row itself: offsetLeft counts from the nearest positioned parent, which scrolled rows whose first item was
// chosen)
function centre(el) {
  const sel = el.querySelector('[aria-current="page"], [aria-current="location"], [aria-selected="true"], [aria-pressed="true"]');
  if (sel && el.scrollWidth > el.clientWidth) {
    const r = el.getBoundingClientRect(), q = sel.getBoundingClientRect(), x = q.left - r.left + el.scrollLeft;
    if (q.left < r.left || q.right > r.right) el.scrollLeft = Math.max(0, x - (el.clientWidth - q.width) / 2);
  }
  fades(el);
}
function wireScrollRows() {
  const ro = 'ResizeObserver' in window ? new ResizeObserver((es) => es.forEach((e) => fades(e.target))) : null;
  const init = (el) => {
    if (el.dataset.hs) return;
    el.dataset.hs = '1';
    el.classList.add('hscroll');
    el.addEventListener('scroll', () => fades(el), { passive: true });
    if (ro) ro.observe(el);
    // when a view switches inside the page (a tab bar's aria-current moves), the newly chosen tab is brought into view
    new MutationObserver(() => requestAnimationFrame(() => centre(el))).observe(el, { subtree: true, attributeFilter: ['aria-current', 'aria-selected', 'aria-pressed'] });
    centre(el);
  };
  const scan = () => document.querySelectorAll(HSCROLL).forEach(init);
  const all = () => document.querySelectorAll('.hscroll').forEach(fades);
  scan();
  addEventListener('resize', all, { passive: true });
  document.addEventListener('click', (e) => { if (e.target.closest && e.target.closest('.hscroll')) requestAnimationFrame(all); });
  // rows the pages add later (search chips, a view's controls): picked up as they appear
  let queued = false;
  new MutationObserver(() => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; scan(); all(); }); } })
    .observe(document.body, { childList: true, subtree: true });
}

// The live data status (shared/datastatus.js, rules in docs/DATA-UPDATES.md): a light and one line at the foot of the
// footer, on the credit line's row, refreshed every 3 minutes while the page is open; the times in it are kept current every 30 seconds.
async function addLiveStatus() {
  const footer = pageFooter();
  if (!footer || footer.querySelector('.livestatus')) return;
  const v = new URL(import.meta.url).search;
  let ds;
  try { ds = await import(new URL('datastatus.js' + v, import.meta.url).href); } catch { return; }
  const a = document.createElement('a');
  a.className = 'livestatus';
  a.href = new URL('data-collection/', root).href;
  if (location.pathname.includes('/data-collection/')) a.setAttribute('aria-current', 'page');
  a.dataset.state = 'unknown';
  a.innerHTML = '<span class="light" data-state="unknown" aria-hidden="true"></span><span class="ls-t">Checking the data…</span>'
    + '<span class="ls-s" hidden></span>';
  // under the NEDAP name in the site map (a page without it gets the line at the end)
  const toolsRow = footer.querySelector('.ftools');
  if (toolsRow) toolsRow.append(a); else footer.append(a);
  const [t, sub, light] = [a.querySelector('.ls-t'), a.querySelector('.ls-s'), a.querySelector('.light')];
  let last = null;
  const paint = () => {
    if (!last) return;
    const now = Date.now();
    a.dataset.state = light.dataset.state = last.state;
    t.textContent = last.headline;
    const l = last.latest;
    sub.textContent = { ok: l ? 'updated ' + ds.ago(l.changed, now) : '', updating: '', late: 'latest data shown',
      partial: 'previous data kept', failed: 'previous data kept', unknown: '' }[last.state];
    sub.hidden = !sub.textContent;
    a.setAttribute('aria-label', 'Live data status: ' + last.headline + (sub.textContent ? ', ' + sub.textContent : '') + '. How the data is collected.');
  };
  const jobs = footer.querySelector('.fjobs');
  const refresh = async (fresh) => {
    last = await ds.load({ fresh }); paint();
    const n = last && last.cfg && last.cfg.jobs ? Object.keys(last.cfg.jobs).length : 0;
    if (jobs && n) jobs.textContent = n;
  };
  await refresh(false);
  setInterval(paint, 30000);
  setInterval(() => { if (!document.hidden) refresh(false); }, ds.REFRESH_MS);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) refresh(false); });
}

// Reading progress, back to top, gliding tabs and rising sections (shared/motion.js, since Nov 18, 2026)
async function addMotion() {
  try { (await import(new URL('motion.js' + new URL(import.meta.url).search, import.meta.url).href)).startMotion(); } catch { /* the page works without it */ }
  // the small surprises (shared/eggs.js), once the page is idle
  const later = window.requestIdleCallback || ((f) => setTimeout(f, 1500));
  later(() => import(new URL('eggs.js' + new URL(import.meta.url).search, import.meta.url).href).catch(() => {}));
}

// a picture that cannot be loaded, from a page with no error handling of its own (no onerror), is hidden with its
// frame and caption instead of showing its description as a block of text (Nov 18, 2026)
document.addEventListener('error', (e) => {
  const img = e.target;
  if (!(img instanceof HTMLImageElement) || img.onerror || img.hasAttribute('data-keep')) return;
  img.classList.add('img-failed');
}, true);
// pictures that had already failed before this script ran
const failedEarly = () => { for (const img of document.images) if (img.complete && img.currentSrc && !img.naturalWidth && !img.onerror && !img.hasAttribute('data-keep')) img.classList.add('img-failed'); };


// The credit lines above the footer (p.srcline) fold into one "Credits" box, its summary naming the agencies, and a page's list of sources
// (.sources) into a "Show the N sources" fold-out under its heading (Nov 20, 2026), so the end of a page stays short.
// The NASA GIBS acknowledgement stays in view wherever GIBS pictures are shown (NASA's terms, CLAUDE.md).
function creditFolds() {
  const keep = (p) => /Global Imagery Browse Services/.test(p.textContent);
  const seen = new Set();
  for (const first of document.querySelectorAll('main p.srcline')) {
    if (seen.has(first) || first.closest('details')) continue;
    const group = [first];
    let n = first.nextElementSibling;
    while (n && n.matches('p.srcline')) { group.push(n); n = n.nextElementSibling; }
    group.forEach((p) => seen.add(p));
    const fold = group.filter((p) => !keep(p));
    if (!fold.length) continue;
    const d = document.createElement('details');
    d.className = 'howto credits';
    const text = fold.map((p) => p.textContent).join(' ');
    const who = ['NASA', 'ESA', 'NOAA', 'GFZ', 'CelesTrak', 'USGS', 'Caltech'].filter((w) => new RegExp(`\\b${w}\\b`).test(text));
    d.innerHTML = `<summary>Credits${who.length ? `<span class="who">${who.join(', ')}</span>` : ''}</summary>`;
    first.before(d);
    fold.forEach((p) => d.append(p));
    group.filter(keep).forEach((p) => d.after(p));
  }
  document.querySelectorAll('main p.srcline').forEach((p) => { if (keep(p)) p.classList.add('kept'); });
  document.documentElement.classList.add('folded');
  for (const list of document.querySelectorAll('main .sources')) {
    if (list.closest('details')) continue;
    const n = list.querySelectorAll(':scope > .s').length;
    if (n < 3) continue;
    const d = document.createElement('details');
    d.className = 'howto sourcefold';
    d.innerHTML = `<summary>Show the ${n} sources</summary>`;
    d.addEventListener('toggle', () => { d.querySelector('summary').textContent = d.open ? `Hide the ${n} sources` : `Show the ${n} sources`; });
    list.before(d);
    d.append(list);
  }
}


// ============================================================== the menu, the phone menu, light and dark (Dec 1, 2026)
// On a computer each part of the site in the top menu opens a panel listing its pages with a line on each (hover or
// keyboard focus; "More" opens on click too). Up to 900 px wide the menu's labels give way to one "Menu" button that
// opens every part of the site at once. The sun and moon button switches the whole site between dark (the default)
// and light; the choice is kept in this browser only (Privacy page) and applied before the page is drawn by the line
// in each page's <head>.
const ICON_SUN = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/></svg>';
const ICON_MOON = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M19.5 14.6A8 8 0 0 1 9.4 4.5a8 8 0 1 0 10.1 10.1z"/></svg>';
const ICON_MENU = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
// Three settings (Dec 1, 2026): dark (the default), light, and "device", which follows the light or dark setting of the
// visitor's phone or computer and changes with it. The top bar's button steps through them; the phone menu shows all three.
const ICON_AUTO = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor" stroke="none"/></svg>';
const MODES = { dark: ['Dark', ICON_MOON], light: ['Light', ICON_SUN], auto: ['Device', ICON_AUTO] };
const NEXT = { dark: 'light', light: 'auto', auto: 'dark' };
const prefersLight = matchMedia('(prefers-color-scheme: light)');
const setting = () => { try { const t = localStorage.getItem('nedap-theme'); return t in MODES ? t : 'dark'; } catch { return 'dark'; } };
const shown = (t) => (t === 'light' || (t === 'auto' && prefersLight.matches) ? 'light' : 'dark');
function applyTheme(t, soft) {
  const html = document.documentElement;
  if (soft) html.classList.add('theming');                 // every colour changes together, softly
  if (shown(t) === 'light') html.dataset.theme = 'light'; else delete html.dataset.theme;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = shown(t) === 'light' ? '#F3EEE3' : '#141B26';
  document.querySelectorAll('.themebtn').forEach(paintThemeButton);
  document.querySelectorAll('.md-theme button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.mode === t)));
  dispatchEvent(new CustomEvent('nedap-theme', { detail: shown(t) }));
  if (soft) setTimeout(() => html.classList.remove('theming'), 450);
}
export function setTheme(t) {
  try { localStorage.setItem('nedap-theme', t); } catch { /* kept for this visit only */ }
  applyTheme(t, true);
}
prefersLight.addEventListener('change', () => { if (setting() === 'auto') applyTheme('auto', true); });
function paintThemeButton(b) {
  const t = setting(), [name, icon] = MODES[t], [next] = MODES[NEXT[t]];
  b.innerHTML = icon + '<span class="t">' + name + '</span>';
  b.setAttribute('aria-label', `Colours: ${name.toLowerCase()}${t === 'auto' ? ', following this device' : ''}. Switch to ${next.toLowerCase()}`);
  b.title = `${t === 'auto' ? 'Following this device\'s setting' : name + ' mode'} · click for ${next === 'Device' ? 'the device\'s setting' : next.toLowerCase()}`;
}
const isHere = (href) => { const u = new URL(href, root); return norm(u.pathname) === norm(location.pathname) && (!u.hash || u.hash === location.hash); };
function pageList(items, cls) {
  const ul = document.createElement('ul');
  ul.className = cls;
  for (const [label, href, o = {}] of items) {
    if (o.soon) continue;
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.className = 'pl';                       // a link of the menu, not a link in running text (no underline)
    a.href = new URL(href, root).href;
    a.innerHTML = '<strong></strong>' + (o.d ? '<span></span>' : '');
    a.firstChild.textContent = label;
    if (o.d) a.lastChild.textContent = o.d;
    if (isHere(href)) a.setAttribute('aria-current', 'page');
    li.append(a); ul.append(li);
  }
  return ul;
}
// The menu sheet (approved from a mock-up and built Dec 3, 2026, in the manner of Apple's own top menu): one opaque sheet
// under the top bar for every part of the site, on every page, with the page behind dimmed and blurred (.gn-curtain).
// It opens after a short pause on a word (0.2 s, so moving the mouse across the bar opens nothing); once open, moving
// along the bar swaps the section at once while the sheet glides to its new height; it closes a quarter second after
// the pointer leaves. Touch: the first tap on a word opens its section, a second goes to its overview. Keyboard: ↓ on a
// word opens it and moves into it, Esc closes it. (Dec 3, 2026: the earlier panels were attached on the home page only,
// because the menu's links on other pages start with "../" and were read from the site's top folder.)
const SECTION_LINES = {
  'Asteroid Tracker': 'Near-Earth objects by size and distance, from NASA and ESA.',
  'Image Explorer': 'The Earth and space in pictures, by date, place and mission.',
  'Mars Data': 'Weather on Mars from two rovers, in figures.',
  'Space Watch': 'Four tools on the space around Earth and beyond.',
  Learn: 'Lessons with real data, and every word explained.',
  Map: 'The planets, every near-Earth asteroid and the spacecraft, on one map.',
  More: 'Tools, news and the site itself.',
};
const folderOfSite = (href) => new URL(href, root).pathname.slice(root.pathname.length).split('/')[0];   // a SECTIONS address
const folderOfLink = (a) => new URL(a.href).pathname.slice(root.pathname.length).split('/')[0];            // a link on this page
function menuSheet(navEl, bar) {
  const quiet = matchMedia('(prefers-reduced-motion: reduce)');
  const bySection = new Map(SECTIONS.map((sec) => [folderOfSite(sec[1][0][1]), sec]));
  const words = [];
  for (const a of navEl.querySelectorAll(':scope > a')) {
    const sec = bySection.get(folderOfLink(a));
    if (sec && sec[0] !== 'More') words.push([a, sec]);
  }
  const more = SECTIONS.find(([name]) => name === 'More');
  if (more) {
    const b = Object.assign(document.createElement('button'), { type: 'button', className: 'navmore', textContent: 'More' });
    if (more[1].some(([, h]) => isHere(h))) b.classList.add('on');
    navEl.append(b);
    words.push([b, more]);
  }
  const sheet = document.createElement('div');
  sheet.className = 'gn-sheet';
  sheet.id = 'gnSheet';
  sheet.setAttribute('role', 'region');
  sheet.setAttribute('aria-label', 'Pages of this part of the site');
  const inner = document.createElement('div');
  inner.className = 'gn-in';
  sheet.append(inner);
  sheet.inert = true;                  // closed: its links are out of the keyboard's and screen readers' way
  bar.append(sheet);
  const curtain = document.createElement('div');
  curtain.className = 'gn-curtain';
  curtain.setAttribute('aria-hidden', 'true');
  document.body.append(curtain);
  for (const [w, [name]] of words) { w.dataset.sec = name; w.setAttribute('aria-controls', 'gnSheet'); w.setAttribute('aria-expanded', 'false'); }

  const fill = ([name, items]) => {
    const live = items.filter(([, , o = {}]) => !o.soon);
    const lead = document.createElement('div');
    lead.className = 'gn-lead';
    const h = Object.assign(document.createElement('p'), { className: 'gn-name', textContent: name });
    const line = Object.assign(document.createElement('p'), { className: 'gn-line', textContent: SECTION_LINES[name] || '' });
    lead.append(h, line);
    let links = live;
    if (name !== 'More') {
      const ov = Object.assign(document.createElement('a'), { className: 'pl gn-over', href: new URL(live[0][1], root).href, textContent: 'Open the overview' });
      if (isHere(live[0][1])) ov.setAttribute('aria-current', 'page');
      lead.append(ov);
      links = live.slice(1);
    }
    const ul = pageList(links, 'gn-links');
    inner.replaceChildren(lead, ul);
    [...inner.querySelectorAll('.gn-lead, .gn-links li')].forEach((el, k) => { el.style.transitionDelay = quiet.matches ? '0s' : (0.04 + k * 0.025) + 's'; });
  };
  let cur = null, openT = 0, closeT = 0, lastPointer = 'mouse', shownAt = 0;
  const fit = () => { sheet.style.height = inner.offsetHeight + 'px'; };
  const show = (i) => {
    clearTimeout(closeT);
    if (cur === i) return;
    const was = cur;
    cur = i;
    shownAt = Date.now();
    sheet.inert = false;
    words.forEach(([w], k) => { w.classList.toggle('open', k === i); w.setAttribute('aria-expanded', String(k === i)); });
    sheet.classList.remove('shown');
    const go = () => {
      if (cur !== i) return;
      fill(words[i][1]);
      sheet.classList.add('open');
      fit();
      requestAnimationFrame(() => requestAnimationFrame(() => { if (cur === i) sheet.classList.add('shown'); }));
      curtain.classList.add('on');
    };
    if (was !== null && !quiet.matches) setTimeout(go, 110); else go();   // the section shown fades out first
  };
  const hide = () => {
    clearTimeout(openT);
    if (cur === null) return;
    cur = null;
    words.forEach(([w]) => { w.classList.remove('open'); w.setAttribute('aria-expanded', 'false'); });
    sheet.classList.remove('shown');
    setTimeout(() => { if (cur === null) { sheet.style.height = '0px'; sheet.classList.remove('open'); curtain.classList.remove('on'); sheet.inert = true; } }, quiet.matches ? 0 : 90);
  };
  navEl.addEventListener('pointerdown', (e) => { lastPointer = e.pointerType || 'mouse'; });
  words.forEach(([w], i) => {
    w.addEventListener('pointerenter', (e) => {
      if (e.pointerType !== 'mouse') return;
      clearTimeout(openT); clearTimeout(closeT);
      openT = setTimeout(() => show(i), cur !== null ? 60 : 200);
    });
    w.addEventListener('pointerleave', () => clearTimeout(openT));
    w.addEventListener('click', (e) => {
      // More opens and closes on click; a click just after resting on it (which opened it) keeps it open
      if (w.tagName === 'BUTTON') { if (cur === i && Date.now() - shownAt > 800) hide(); else show(i); return; }
      if (lastPointer !== 'mouse' && cur !== i) { e.preventDefault(); show(i); }          // touch: first tap opens
      lastPointer = 'mouse';
    });
    w.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowDown') return;
      e.preventDefault();
      show(i);
      setTimeout(() => inner.querySelector('a')?.focus(), quiet.matches || cur === i ? 130 : 0);
    });
  });
  bar.addEventListener('pointerleave', (e) => { if (e.pointerType !== 'mouse') return; clearTimeout(openT); closeT = setTimeout(hide, 250); });
  bar.addEventListener('pointerenter', () => clearTimeout(closeT));
  bar.addEventListener('focusout', (e) => { if (!bar.contains(e.relatedTarget)) hide(); });
  curtain.addEventListener('click', hide);
  addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || cur === null) return;
    const w = words[cur][0];
    hide();
    w.focus();
  });
  addEventListener('resize', () => { if (cur !== null) fit(); });
  addEventListener('pagehide', hide);
  addEventListener('nedap:closemenu', hide);          // (Dec 4, 2026) the top bar's search, opening, closes the sheet
}
let drawer = null;
function openDrawer(btn) {
  if (!drawer) {
    drawer = document.createElement('dialog');
    drawer.className = 'dlg menudlg';
    drawer.setAttribute('aria-label', 'Menu');
    drawer.innerHTML = '<div class="shead2"><h2>Menu</h2><button class="close" type="button" aria-label="Close the menu">×</button></div><div class="sbody"></div>';
    const body = drawer.querySelector('.sbody');
    const tools = document.createElement('div');
    tools.className = 'md-tools';
    const sb = Object.assign(document.createElement('button'), { type: 'button', className: 'md-search' });
    sb.innerHTML = ICON_SEARCH + '<span>Search the site</span>';
    sb.addEventListener('click', () => { drawer.close(); openSearch(); });
    tools.append(sb);
    const modes = document.createElement('div');
    modes.className = 'seg md-theme';
    modes.setAttribute('role', 'group');
    modes.setAttribute('aria-label', 'Colours');
    for (const m of ['dark', 'light', 'auto']) {
      const b = Object.assign(document.createElement('button'), { type: 'button' });
      b.dataset.mode = m;
      b.innerHTML = MODES[m][1] + '<span>' + MODES[m][0] + '</span>';
      b.setAttribute('aria-pressed', String(setting() === m));
      b.addEventListener('click', () => setTheme(m));
      modes.append(b);
    }
    const home = Object.assign(document.createElement('a'), { className: 'md-home', href: root.href, textContent: 'Home' });
    if (norm(location.pathname) === norm(root.pathname)) home.setAttribute('aria-current', 'page');
    body.append(tools, modes, home);
    for (const [name, items] of SECTIONS) {
      const sec = document.createElement('section');
      sec.className = 'md-sec';
      const h = document.createElement('h3');
      h.textContent = name;
      sec.append(h, pageList(items, 'md-list'));
      body.append(sec);
    }
    [...body.children].forEach((el, k) => el.style.setProperty('--i', Math.min(k, 10)));   // one after another as it opens
    drawer.querySelector('.close').addEventListener('click', () => drawer.close());
    drawer.addEventListener('click', (e) => { if (e.target === drawer) drawer.close(); });
    drawer.addEventListener('close', () => { document.body.classList.remove('noscroll'); btn.setAttribute('aria-expanded', 'false'); btn.focus(); });
    document.body.append(drawer);
  }
  drawer.showModal();
  document.body.classList.add('noscroll');
  btn.setAttribute('aria-expanded', 'true');
  drawer.querySelector('[aria-current="page"]')?.scrollIntoView({ block: 'center' });
}
function siteNav() {
  const wrap = document.querySelector('.topbar .wrap');
  const navEl = wrap && wrap.querySelector('.nav');
  if (!wrap || wrap.dataset.sitenav) return;
  wrap.dataset.sitenav = '1';
  applyTheme(setting(), false);             // the line in <head> chose the colours; this marks the buttons and follows the device
  if (navEl) try { menuSheet(navEl, wrap.closest('.topbar')); } catch { /* the plain menu still works */ }
  // the bar gains its hairline once the page is scrolled
  const topbar = wrap.closest('.topbar');
  const edge = () => topbar.classList.toggle('scrolled', scrollY > 8);
  addEventListener('scroll', edge, { passive: true });
  edge();
  const end = document.createElement('div');
  end.className = 'topend';
  const tb = Object.assign(document.createElement('button'), { type: 'button', className: 'themebtn' });
  paintThemeButton(tb);
  tb.addEventListener('click', () => setTheme(NEXT[setting()]));
  const mb = Object.assign(document.createElement('button'), { type: 'button', className: 'menubtn' });
  mb.innerHTML = ICON_MENU + '<span>Menu</span>';
  mb.setAttribute('aria-haspopup', 'dialog');
  mb.setAttribute('aria-expanded', 'false');
  mb.addEventListener('click', () => openDrawer(mb));
  end.append(tb, mb);
  wrap.append(end);
}

// ============================================================== site tools (Nov 19, 2026)
const VER = new URL(import.meta.url).search;
const shared = (f) => new URL(f + VER, import.meta.url).href;
const ICON_SEARCH = '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="7" cy="7" r="5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M11 11l3.5 3.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';
const ICON_LINK = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6.5 9.5l3-3M7 4.5l1.2-1.2a2.8 2.8 0 014 4L11 8.5M9 11.5l-1.2 1.2a2.8 2.8 0 01-4-4L5 7.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';
// the top bar's search where the bar shows it (from 761 px, shared/navfind.js), else the search panel (shared/search.js)
export const openSearch = async (q = '') => {
  const nf = document.querySelector('.topbar .navfind');
  if (nf && getComputedStyle(nf).display !== 'none') return (await import(shared('navfind.js'))).openNavFind(nf, q);
  return (await import(shared('search.js'))).openSearch(q);
};
const openKeys = async () => (await import(shared('keys.js'))).openKeys();

// typing in a box, or a control that uses the keys itself, keeps them
function typing(e) {
  const t = e.target;
  return e.defaultPrevented || e.altKey || (t && t.closest && t.closest('input, textarea, select, [contenteditable=""], [contenteditable="true"], dialog, [role="slider"], [role="application"], .mapframe, .frame'));
}
function shortcuts() {
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openSearch(); return; }
    if (e.ctrlKey || e.metaKey || typing(e)) return;
    if (e.key === '/') { e.preventDefault(); openSearch(); return; }
    if (e.key === '?') { e.preventDefault(); openKeys(); return; }
    // 1 to 9: the project's tabs (the project tab bar)
    if (/^[1-9]$/.test(e.key)) {
      const tabs = [...document.querySelectorAll('nav.tabs.bar:not(.sub):not([data-spy]) a[href]')];
      const a = tabs[+e.key - 1];
      if (a) { e.preventDefault(); a.click(); }
      return;
    }
    // ← and →: the previous and next period, on tools that mark their buttons with data-key="prev" / "next"
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      const b = [...document.querySelectorAll(`[data-key="${e.key === 'ArrowLeft' ? 'prev' : 'next'}"]`)]
        .find((x) => !x.disabled && x.offsetParent !== null);
      if (b) { e.preventDefault(); b.click(); }
    }
  });
}

// the search in the top bar (from 761 px: since Dec 4, 2026 a small icon that opens into a search field in the bar,
// shared/navfind.js) and "Search the site" in the footer (every width)
function searchButtons() {
  const wrap = document.querySelector('.topbar .wrap');
  if (wrap && !wrap.querySelector('.navsearch') && !document.body.hasAttribute('data-nosearch')) {
    const nf = Object.assign(document.createElement('div'), { className: 'navfind' });
    const b = Object.assign(document.createElement('button'), { type: 'button', className: 'navsearch' });
    b.innerHTML = ICON_SEARCH;
    b.setAttribute('aria-label', 'Search the site, or ask a question');
    b.setAttribute('aria-expanded', 'false');
    b.addEventListener('click', () => openSearch());
    nf.append(b);
    const end = wrap.querySelector('.topend');
    if (end) end.prepend(nf); else wrap.append(nf);
  }
  const toolsRow = document.querySelector('footer.footer .ftools');
  if (toolsRow && !toolsRow.querySelector('.fsearch')) {
    const f = Object.assign(document.createElement('button'), { type: 'button', className: 'fsearch' });
    f.innerHTML = ICON_SEARCH + 'Search the site';
    f.addEventListener('click', () => openSearch());
    toolsRow.prepend(f);
  }
}

// "Copy link to this section" after each section heading with an id; left out of pages whose address (#…) chooses a
// view, where a link to a section would open another view
const NOLINKS = [/\/asteroid-tracker\/(index\.html|tracker\.html)?$/, /\/image-explorer\/explore\.html$/, /\/planet-maps\//,
  /\/sky-finder\//, /\/design\//];
function sectionLinks() {
  if (NOLINKS.some((rx) => rx.test(location.pathname))) return;
  for (const h of document.querySelectorAll('main .section-head h2[id]')) {
    if (h.querySelector('.hlink')) continue;
    const b = Object.assign(document.createElement('button'), { type: 'button', className: 'hlink' });
    b.innerHTML = ICON_LINK;
    b.setAttribute('aria-label', 'Copy link to this section');
    b.title = 'Copy link to this section';
    b.addEventListener('click', async () => {
      const url = location.origin + location.pathname + location.search + '#' + h.id;
      let ok = true;
      try { await navigator.clipboard.writeText(url); } catch { ok = false; }
      try { (await import(shared('motion.js'))).toast(ok ? 'Link to “' + h.textContent.trim() + '” copied' : 'Couldn’t copy the link', { bad: !ok }); } catch { /* no notice */ }
    });
    h.append(' ', b);
  }
}

// (Dec 4, 2026) the menu's dot for parts of the site with new pages was removed (decided by the developer); the date of
// the last visit it kept in this browser is deleted (Privacy page)
function dropLastVisit() {
  try { localStorage.removeItem('nedap-last'); sessionStorage.removeItem('nedap-prev'); } catch { /* nothing kept */ }
}

// "On this page" bars (nav.tabs[data-spy] with links to #sections): the section being read is marked
function spy() {
  for (const bar of document.querySelectorAll('nav.tabs[data-spy]')) {
    const links = new Map([...bar.querySelectorAll('a[href^="#"]')].map((a) => [a.getAttribute('href').slice(1), a]));
    const seen = new Map();
    const io = new IntersectionObserver((es) => {
      for (const x of es) seen.set(x.target.id, x.isIntersecting ? x.intersectionRatio : 0);
      const best = [...seen].filter(([, r]) => r > 0).sort((a, b) => b[1] - a[1])[0];
      for (const [id, a] of links) if (best && id === best[0]) a.setAttribute('aria-current', 'location'); else if (best) a.removeAttribute('aria-current');
    }, { rootMargin: '-120px 0px -45% 0px', threshold: [0, .1, .3, .6] });
    for (const id of links.keys()) { const t = document.getElementById(id); if (t) io.observe(t); }
  }
}


// ============================================================== Dec 2, 2026: glossary words, downloads, the app
// A word linked to the glossary (a.term, docs/DESIGN.md "Glossary word"): on a computer, pointing at it or moving to it
// with the keyboard shows its explanation, read once from learn/glossary.html (the one place the words are written).
let glossary = null;
const loadGlossary = () => (glossary = glossary || fetch(new URL('learn/glossary.html', root)).then((r) => (r.ok ? r.text() : ''))
  .then((html) => {
    const doc = new DOMParser().parseFromString(html, 'text/html');
    return new Map([...doc.querySelectorAll('.gterms > div[id]')].map((d) => {
      const dt = d.querySelector('dt'), small = dt.querySelector('small');
      return [d.id, { t: (small ? dt.firstChild.textContent : dt.textContent).trim(), alt: small ? small.textContent : '', d: d.querySelector('dd p').textContent }];
    }));
  }).catch(() => new Map()));
function termTips() {
  if (!document.querySelector('a.term')) return;
  let tip = null, cur = null, timer = 0;
  const hide = () => {
    clearTimeout(timer);
    if (cur) cur.removeAttribute('aria-describedby');
    cur = null;
    if (tip) tip.hidden = true;
  };
  const show = async (a) => {
    cur = a;
    const id = new URL(a.href, location.href).hash.slice(1);
    const words = await loadGlossary();
    const w = words.get(id);
    if (cur !== a || !w) return;
    if (!tip) {
      tip = Object.assign(document.createElement('div'), { className: 'termtip', id: 'termtip' });
      tip.setAttribute('role', 'tooltip');
      document.body.append(tip);
    }
    tip.innerHTML = '<b></b><span></span><span class="more">Open the glossary →</span>';
    tip.firstChild.textContent = w.t + (w.alt ? ` (${w.alt})` : '');
    tip.children[1].textContent = w.d;
    tip.hidden = false;
    const r = a.getBoundingClientRect(), t = tip.getBoundingClientRect();
    const left = Math.max(12, Math.min(r.left, innerWidth - t.width - 12));
    const below = r.bottom + 8 + t.height < innerHeight;
    tip.style.left = left + 'px';
    tip.style.top = (below ? r.bottom + 8 : Math.max(8, r.top - t.height - 8)) + 'px';
    a.setAttribute('aria-describedby', 'termtip');
  };
  const near = (e) => e.target.closest && e.target.closest('a.term');
  document.addEventListener('pointerover', (e) => {
    if (e.pointerType !== 'mouse') return;
    const a = near(e);
    if (a && a !== cur) { clearTimeout(timer); timer = setTimeout(() => show(a), 150); }
  });
  document.addEventListener('pointerout', (e) => { const a = near(e); if (a && !a.contains(e.relatedTarget)) hide(); });
  document.addEventListener('focusin', (e) => { const a = near(e); if (a) show(a); });
  document.addEventListener('focusout', (e) => { if (near(e)) hide(); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape') hide(); });
  addEventListener('scroll', hide, { passive: true });
}

// Download buttons (button.dl in a panel's head, docs/DESIGN.md "Download buttons"): shared/download.js makes the file
function downloads() {
  document.addEventListener('click', async (e) => {
    const b = e.target.closest && e.target.closest('button.dl');
    if (!b) return;
    try { (await import(shared('download.js'))).download(b); } catch { /* the page works without it */ }
  });
}

// The site as an app (Dec 2, 2026): sw.js keeps a copy of the pages and data last seen, for when there is no
// connection (Privacy page), and "Install the app" appears in the footer where the browser offers it (or, on an
// iPhone or iPad, opens the steps). Not under automated testing (navigator.webdriver), where the page check's own
// handling of each request must stay in charge.
let installEvent = null;
addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); installEvent = e; installButton(); });
const standalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const appleTouch = () => /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const ICON_INSTALL = '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="4" y="1.5" width="8" height="13" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M8 4.5v5M5.8 7.5 8 9.7l2.2-2.2" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function installSteps() {
  const d = document.createElement('dialog');
  d.className = 'dlg';
  d.setAttribute('aria-label', 'Install the app');
  d.innerHTML = '<div class="shead2"><h2>Install the app</h2><button class="close" type="button" aria-label="Close">×</button></div>'
    + '<div class="sbody"><ol class="steps"><li><b>Share</b>In Safari, press the Share button (a square with an arrow).</li>'
    + '<li><b>Add to Home Screen</b>Scroll the list and choose it, then Add.</li>'
    + '<li><b>Open</b>NEDAP is on your home screen, full screen, with the pages last seen kept for when there is no connection.</li></ol></div>';
  d.querySelector('.close').addEventListener('click', () => d.close());
  d.addEventListener('click', (e) => { if (e.target === d) d.close(); });
  d.addEventListener('close', () => d.remove());
  document.body.append(d);
  d.showModal();
}
function installButton() {
  if (standalone()) return;
  const row = document.querySelector('footer.footer .ftools');
  if (!row || !(installEvent || appleTouch())) return;
  let b = row.querySelector('.finstall');
  if (!b) {
    b = Object.assign(document.createElement('button'), { type: 'button', className: 'finstall' });
    b.innerHTML = ICON_INSTALL + 'Install the app';
    b.addEventListener('click', async () => {
      if (installEvent) {
        installEvent.prompt();
        try { await installEvent.userChoice; } catch { /* closed */ }
        installEvent = null;
        b.hidden = true;
      } else installSteps();
    });
    const search = row.querySelector('.fsearch');
    if (search) search.after(b); else row.prepend(b);
  }
  b.hidden = false;
}
function offlineCopy() {
  if (!('serviceWorker' in navigator) || !isSecureContext || navigator.webdriver) return;
  const later = window.requestIdleCallback || ((f) => setTimeout(f, 2000));
  later(() => navigator.serviceWorker.register(new URL('sw.js', root).href).catch(() => {}));
}
addEventListener('appinstalled', () => { installEvent = null; document.querySelector('.finstall')?.setAttribute('hidden', ''); });

// The installed app on a phone (Dec 4, 2026): a bar of four at the foot of the screen (Home, Map, Search, Learn), as
// apps have; shown only when the site runs as the installed app and the screen is a phone's (shared/theme.css).
const ICON_BAR = {
  home: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11.5 12 5l8 6.5V20h-5.5v-5h-5v5H4z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>',
  map: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="2.2" fill="currentColor"/><ellipse cx="12" cy="12" rx="9" ry="4.2" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="20.2" cy="10.6" r="1.4" fill="currentColor"/></svg>',
  search: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="m15 15 5 5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
  learn: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6.5c3-1.2 5.6-1 8 .8 2.4-1.8 5-2 8-.8V18c-3-1.2-5.6-1-8 .8-2.4-1.8-5-2-8-.8z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M12 7.3v11.5" stroke="currentColor" stroke-width="1.5"/></svg>',
};
function appBar() {
  if (!standalone() || !document.querySelector('.topbar') || document.querySelector('nav.appbar:not(.demo)')) return;
  const here = location.pathname.replace(/index\.html$/, '');
  const at = (path) => { const p = new URL(path, root).pathname; return path ? here.startsWith(p) : here === p; };
  const nav = document.createElement('nav');
  nav.className = 'appbar';
  nav.setAttribute('aria-label', 'App');
  const link = (key, label, path) => `<a href="${new URL(path, root).href}"${at(path) ? ' aria-current="page"' : ''}>${ICON_BAR[key]}<span>${label}</span></a>`;
  nav.innerHTML = link('home', 'Home', '') + link('map', 'Map', 'map/')
    + `<button type="button">${ICON_BAR.search}<span>Search</span></button>` + link('learn', 'Learn', 'learn/');
  nav.querySelector('button').addEventListener('click', () => openSearch());
  document.body.append(nav);
  document.documentElement.classList.add('has-appbar');
}

/* Dropdowns drawn in the look (shared/theme.css, Dec 7, 2026) take the width of their current choice; the browser's own
   took the width of the longest, so a dropdown did not change size as it was used. Each dropdown is given that width
   (--fit, read by theme.css), measured from its choices' text and measured again when its choices change. */
function fitSelects() {
  if (!(window.CSS && CSS.supports('appearance', 'base-select'))) return;
  const ctx = document.createElement('canvas').getContext('2d');
  const fit = s => {
    const cs = getComputedStyle(s);
    ctx.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
    let w = 0;
    for (const o of s.options) w = Math.max(w, ctx.measureText(o.textContent.trim()).width);
    const pad = parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight) + parseFloat(cs.borderLeftWidth) * 2;
    s.style.setProperty('--fit', `${Math.ceil(w + pad + parseFloat(cs.fontSize) * 1.5)}px`);   /* the text, the padding and the arrow */
  };
  const watch = () => {
    for (const s of document.querySelectorAll('select:not([data-fit])')) {
      s.dataset.fit = '';
      fit(s);
      new MutationObserver(() => fit(s)).observe(s, { childList: true, subtree: true, characterData: true });
    }
  };
  watch();
  new MutationObserver(watch).observe(document.body, { childList: true, subtree: true });
  document.fonts?.ready.then(() => document.querySelectorAll('select[data-fit]').forEach(fit));   /* again in the page's own fonts */
}

function siteTools() {
  try { fitSelects(); } catch { /* dropdowns keep the width of their current choice */ }
  try { searchButtons(); shortcuts(); sectionLinks(); dropLastVisit(); spy(); } catch { /* the page works without them */ }
  try { termTips(); downloads(); installButton(); offlineCopy(); appBar(); } catch { /* the page works without them */ }
}

function start() { try { creditFolds(); } catch { document.documentElement.classList.add('folded'); } buildFooter(); crumbs(); siteNav(); wireScrollRows(); addLiveStatus(); addMotion(); failedEarly(); siteTools(); }
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
else start();
