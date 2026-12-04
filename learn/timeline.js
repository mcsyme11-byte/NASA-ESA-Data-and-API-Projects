// NASA and ESA Data Projects · Learn · the timeline · © 2026 Malcolm Syme · mcsyme11@gmail.com
//
// Missions and discoveries on one line, built from files the site already keeps:
//   - spacecraft/catalogue.json (active craft) and spacecraft/past.json (ended missions), checked by hand: each craft's
//     launch, the dated steps of its "timeline", and, for ended missions, the end;
//   - exoplanets/data/summary.json (the Exoplanets project's weekly copy of NASA's archive): for each way of finding
//     planets, the year of its first confirmed planet.
// Filters (what and which agency) and the decade links act on the list in place.
// Since Dec 4, 2026: the line fills with brass as the page is read and each event appears as it comes into view (not
// with "Reduce motion"); a player held under the tab bar shows the year in view, with a slider to go to any year and
// Play, which scrolls through the years by itself until the reader scrolls, presses a key or presses Pause; each
// mission's first line links to it on the solar system map.

import { esc } from './learn.js';

const $ = (id) => document.getElementById(id);
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const METHODS = { T: 'the transit method', R: 'radial velocity', M: 'microlensing', I: 'direct imaging', A: 'astrometry',
  V: 'transit timing', E: 'eclipse timing', P: 'pulsar timing', U: 'pulsation timing', B: 'brightness changes along the orbit',
  K: 'the motion of a disc around its star' };
const BIG = ['NASA', 'ESA', 'JAXA'];
const TODAY = new Date().toISOString().slice(0, 10);

async function json(path) {
  const r = await fetch(new URL(path, import.meta.url));
  if (!r.ok) throw new Error(r.status);
  return r.json();
}
const whenText = (d) => {
  const [y, m, day] = d.split('-');
  return m ? `${day ? Number(day) + ' ' : ''}${MONTHS[Number(m) - 1]}` : 'During the year';
};
const badge = (a) => `<span class="badge${a === 'NASA' ? ' nasa' : a === 'ESA' ? ' esa' : ''}">${esc(a)}</span>`;

let events = [];
function build(craft, ended, summary) {
  const out = [];
  for (const c of [...craft.map((x) => ({ ...x, live: true })), ...ended]) {
    const link = c.links && c.links[0] ? c.links[0].url : null;
    const name = link ? `<a href="${esc(link)}" target="_blank" rel="noopener">${esc(c.full || c.name)}</a>` : esc(c.full || c.name);
    const onMap = c.route || c.src ? ` <a class="tl-map" href="../map/?view=1&amp;sel=s:${encodeURIComponent(c.key)}">On the map</a>` : '';
    let first = true;
    const mark = () => { if (!first) return ''; first = false; return onMap; };
    const steps = c.timeline || [];
    const launchMonth = (c.launch || '').slice(0, 7);
    const listed = steps.some(([d, t]) => /launch/i.test(t) && d.slice(0, 7) === launchMonth);
    if (c.launch && !listed) out.push({ d: c.launch, kind: 'launch', ag: c.agencies, html: `${name}: launched${c.vehicle ? ` on ${esc(c.vehicle.split(',')[0])}` : ''}${mark()}` });
    for (const [d, t] of steps) {
      const kind = /launch/i.test(t) ? 'launch' : /last contact|ended|silent|end of|deorbit|re-?entered|lost|retired/i.test(t) ? 'end' : 'event';
      out.push({ d, kind, ag: c.agencies, html: `${name}: ${esc(t)}${kind === 'launch' ? mark() : ''}` });
    }
    if (c.ended && !steps.some(([d]) => d.slice(0, 7) === c.ended.slice(0, 7))) {
      out.push({ d: c.ended, kind: 'end', ag: c.agencies, html: `${name}: mission over${c.end_word ? `, ${esc(c.end_word)}` : ''}` });
    }
  }
  if (summary && summary.years) {
    const first = {};
    for (const [y, by] of Object.entries(summary.years)) for (const [m, n] of Object.entries(by)) if (n > 0 && (!first[m] || y < first[m])) first[m] = y;
    for (const [m, y] of Object.entries(first)) if (METHODS[m]) {
      out.push({ d: y, kind: 'find', ag: ['NASA'], html: `First planet around another star confirmed by ${METHODS[m]} <a href="../exoplanets/methods.html">(how it works)</a>` });
    }
  }
  // twin craft with one name (two spacecraft flying together) give one line, not two
  const seen = new Set();
  const once = out.filter((e) => { const k = e.d + '|' + e.html.replace(/ <a class="tl-map"[^>]*>On the map<\/a>/, ''); if (seen.has(k)) return false; seen.add(k); return true; });
  once.sort((a, b) => (a.d < b.d ? -1 : a.d > b.d ? 1 : 0));
  return once;
}

function render() {
  const kinds = new Set([...document.querySelectorAll('[data-kind][aria-pressed="true"]')].map((b) => b.dataset.kind));
  const ags = new Set([...document.querySelectorAll('[data-ag][aria-pressed="true"]')].map((b) => b.dataset.ag));
  const agOk = (list) => list.some((a) => (BIG.includes(a) ? ags.has(a) : ags.has('other')));
  const shown = events.filter((e) => kinds.has(e.kind) && (e.kind === 'find' || agOk(e.ag)));
  const byYear = new Map();
  for (const e of shown) { const y = e.d.slice(0, 4); if (!byYear.has(y)) byYear.set(y, []); byYear.get(y).push(e); }
  const decades = new Set();
  $('tl').innerHTML = [...byYear].map(([y, es]) => {
    const dec = y.slice(0, 3) + '0';
    const id = decades.has(dec) ? '' : ` id="y${dec}"`;
    decades.add(dec);
    return `<li class="yr"${id}><h2>${y}</h2><ol>${es.map((e) => `<li class="ev ${e.kind}${e.d > TODAY ? ' plan' : ''}"><span class="when">${whenText(e.d)}</span>`
      + `<span class="what">${e.d > TODAY ? 'Planned: ' : ''}${e.html}</span>${e.kind === 'find' ? '' : `<span class="badges">${e.ag.map(badge).join('')}</span>`}</li>`).join('')}</ol></li>`;
  }).join('') || '<li class="state">Nothing matches these choices.</li>';
  for (const a of $('tlDecades').querySelectorAll('a')) a.hidden = !decades.has(a.getAttribute('href').slice(2));
  const years = [...byYear.keys()];
  const planned = shown.filter((e) => e.d > TODAY).length;
  setupYears(years);
  $('tlCount').textContent = shown.length ? `${shown.length} events from ${years[0]} to ${years[years.length - 1]}${planned ? `, ${planned} of them still to come` : ''}.` : 'Nothing matches these choices.';
}

for (const b of document.querySelectorAll('.tl-tools .chip')) b.addEventListener('click', () => {
  b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true'));
  render();
});

// ---------------------------------------------------------------- moving through the years (Dec 4, 2026)
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const tl = $('tl'), range = $('tlYear'), now = $('tlNow'), playBtn = $('tlPlay');
let yearEls = [], seenIo = null;

// the player is held just under the tab bar, whatever its height on this screen
function holdPlayer() {
  const bar = document.querySelector('.tabs.bar');
  if (bar) document.documentElement.style.setProperty('--tl-top', `${Math.round(parseFloat(getComputedStyle(bar).top) || 0) + bar.offsetHeight}px`);
}
holdPlayer();
addEventListener('resize', holdPlayer);
// the line under the top bar, the tab bar and the player (where it is held while scrolling), where the year in view is read
const topLine = () => { const pl = $('tlPlayer'); return (parseFloat(getComputedStyle(pl).top) || 0) + pl.offsetHeight + 8; };

function setupYears(years) {
  yearEls = [...tl.querySelectorAll('.yr')];
  range.disabled = playBtn.disabled = !years.length;
  if (years.length) { range.min = years[0]; range.max = years[years.length - 1]; } else { stopPlay(); now.value = ''; }
  if (!still && 'IntersectionObserver' in window) {
    // events below the screen appear as they come into view; those already on it are left as they are
    if (seenIo) seenIo.disconnect();
    seenIo = new IntersectionObserver((es) => { for (const e of es) if (e.isIntersecting) { e.target.classList.add('seen'); seenIo.unobserve(e.target); } },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.2 });
    tl.classList.add('anim');
    for (const ev of tl.querySelectorAll('.ev')) {
      if (ev.getBoundingClientRect().top < innerHeight) ev.classList.add('seen');
      else seenIo.observe(ev);
    }
  }
  onScroll();
}

// the year in view, the slider and the brass line follow the page
let ticking = false;
function onScroll() {
  ticking = false;
  if (!yearEls.length) return;
  const line = topLine();
  let cur = yearEls[0];
  for (const el of yearEls) { if (el.getBoundingClientRect().top <= line) cur = el; else break; }
  const y = cur.querySelector('h2').textContent;
  if (now.value !== y) now.value = y;
  if (document.activeElement !== range) range.value = y;
  const r = tl.getBoundingClientRect();
  const p = Math.min(1, Math.max(0, (innerHeight * 0.6 - r.top) / r.height));
  tl.style.setProperty('--tlp', p.toFixed(4));
}
addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
addEventListener('resize', () => requestAnimationFrame(onScroll));

// the slider: the first year shown at or after the one chosen
function goToYear(y, smooth) {
  const el = yearEls.find((e) => Number(e.querySelector('h2').textContent) >= y) || yearEls[yearEls.length - 1];
  if (!el) return;
  const top = el.getBoundingClientRect().top + scrollY - (topLine() - 4);
  scrollTo({ top, behavior: smooth && !still ? 'smooth' : 'auto' });
}
$('tlDecades').addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#y"]');
  if (!a) return;
  e.preventDefault(); stopPlay();
  history.replaceState(null, '', a.getAttribute('href'));
  goToYear(Number(a.getAttribute('href').slice(2)), true);
});
range.addEventListener('input', () => { stopPlay(); now.value = range.value; goToYear(Number(range.value), false); });

// Play: the page moves through the years by itself; anything the reader does stops it
let playing = false, last = 0, carry = 0, stepTimer = 0;
const SPEED = 260;                   // pixels a second (about two minutes from 1962 to today)
function frame(t) {
  if (!playing) return;
  const dt = last ? Math.min(0.1, (t - last) / 1000) : 0;
  last = t;
  carry += SPEED * dt;
  const step = Math.floor(carry);
  if (step) { carry -= step; scrollBy(0, step); }
  if (innerHeight + scrollY >= document.documentElement.scrollHeight - 2 || tl.getBoundingClientRect().bottom < topLine()) { stopPlay(); return; }
  requestAnimationFrame(frame);
}
function startPlay() {
  if (!yearEls.length) return;
  playing = true; last = 0; carry = 0;
  playBtn.textContent = 'Pause';
  const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 2 || tl.getBoundingClientRect().bottom < topLine() + 40;
  if (atEnd || tl.getBoundingClientRect().top > topLine()) goToYear(Number(range.min), false);
  if (still) {
    // with "Reduce motion", Play steps from year to year without gliding
    stepTimer = setInterval(() => {
      const i = yearEls.findIndex((e) => e.querySelector('h2').textContent === now.value);
      if (i < 0 || i >= yearEls.length - 1) { stopPlay(); return; }
      goToYear(Number(yearEls[i + 1].querySelector('h2').textContent), false);
    }, 1400);
  } else requestAnimationFrame(frame);
}
function stopPlay() {
  if (!playing) return;
  playing = false; clearInterval(stepTimer);
  playBtn.textContent = 'Play';
}
playBtn.addEventListener('click', () => (playing ? stopPlay() : startPlay()));
for (const ev of ['wheel', 'touchstart', 'keydown']) addEventListener(ev, (e) => { if (playing && !(e.target instanceof Node && playBtn.contains(e.target))) stopPlay(); }, { passive: true });
addEventListener('pointerdown', (e) => { if (playing && !playBtn.contains(e.target)) stopPlay(); });

(async () => {
  try {
    const [cat, past, summary] = await Promise.all([json('../spacecraft/catalogue.json'), json('../spacecraft/past.json'),
      json('../exoplanets/data/summary.json').catch(() => null)]);
    events = build(cat.craft || [], past.craft || [], summary);
    render();
    // a decade in the address, or a decade link: placed under the player like the slider's years
    const decade = /^#y(\d{4})$/.exec(location.hash);
    if (decade) requestAnimationFrame(() => goToYear(Number(decade[1]), false));
    else if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
  } catch {
    $('tlCount').textContent = '';
    $('tl').innerHTML = '<li class="state">The missions could not be loaded. Try again in a moment.</li>';
    range.disabled = true; playBtn.disabled = true;
  }
})();
