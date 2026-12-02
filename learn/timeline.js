// NASA and ESA Data Projects · Learn · the timeline · © 2026 Malcolm Syme · mcsyme11@gmail.com
//
// Missions and discoveries on one line, built from files the site already keeps:
//   - spacecraft/catalogue.json (active craft) and spacecraft/past.json (ended missions), checked by hand: each craft's
//     launch, the dated steps of its "timeline", and, for ended missions, the end;
//   - exoplanets/data/summary.json (the Exoplanets project's weekly copy of NASA's archive): for each way of finding
//     planets, the year of its first confirmed planet.
// Filters (what and which agency) and the decade links act on the list in place.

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
    const steps = c.timeline || [];
    const launchMonth = (c.launch || '').slice(0, 7);
    const listed = steps.some(([d, t]) => /launch/i.test(t) && d.slice(0, 7) === launchMonth);
    if (c.launch && !listed) out.push({ d: c.launch, kind: 'launch', ag: c.agencies, html: `${name}: launched${c.vehicle ? ` on ${esc(c.vehicle.split(',')[0])}` : ''}` });
    for (const [d, t] of steps) {
      const kind = /launch/i.test(t) ? 'launch' : /last contact|ended|silent|end of|deorbit|re-?entered|lost|retired/i.test(t) ? 'end' : 'event';
      out.push({ d, kind, ag: c.agencies, html: `${name}: ${esc(t)}` });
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
  const once = out.filter((e) => { const k = e.d + '|' + e.html; if (seen.has(k)) return false; seen.add(k); return true; });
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
  $('tlCount').textContent = shown.length ? `${shown.length} events from ${years[0]} to ${years[years.length - 1]}${planned ? `, ${planned} of them still to come` : ''}.` : 'Nothing matches these choices.';
}

for (const b of document.querySelectorAll('.tl-tools .chip')) b.addEventListener('click', () => {
  b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true'));
  render();
});

(async () => {
  try {
    const [cat, past, summary] = await Promise.all([json('../spacecraft/catalogue.json'), json('../spacecraft/past.json'),
      json('../exoplanets/data/summary.json').catch(() => null)]);
    events = build(cat.craft || [], past.craft || [], summary);
    render();
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
  } catch {
    $('tlCount').textContent = '';
    $('tl').innerHTML = '<li class="state">The missions could not be loaded. Try again in a moment.</li>';
  }
})();
