// NASA and ESA Data Projects · Learn · compare worlds · © 2026 Malcolm Syme · mcsyme11@gmail.com
//
// Two worlds side by side: drawn to scale (circles of their true widths), their figures in a table, and how many of the
// smaller would fit inside the larger, (D1 ÷ D2)³. The choices are kept in the address (?a=earth&b=mars).
//   - The Sun, planets, the Moon and Pluto: NASA NSSDCA Planetary Fact Sheets (metric table and the Earth-ratio
//     table, last updated March 18, 2025; checked Dec 2, 2026). Diameter: twice the volumetric mean radius; mass in
//     Earth masses (5.97 × 10²⁴ kg); day: the length of the day, sunrise to sunrise; distance: the mean distance from
//     the Sun (the Moon: from the Earth); temperature: the mean temperature.
//   - Asteroids: their measured sizes in the Asteroid Tracker's copy of the NASA/JPL Small-Body Database
//     (asteroid-tracker/data/phys.json).
//   - Planets around other stars: the Exoplanets project's weekly copy of the NASA Exoplanet Archive
//     (exoplanets/data/planets.json, through exoplanets/data.js).

import { fmt, sig, sci, esc } from './learn.js';

const $ = (id) => document.getElementById(id);
const EARTH_D = 12756, R_EARTH_KM = 6371, PC_LY = 3.26156;
// key: [name, diameter km, mass (Earth = 1), gravity m/s², day hours, year days, distance au, mean temperature °C, moons]
const SOLAR = {
  sun: ['The Sun', 1392000, 333000, 274, 609.1, null, null, 5500, null],
  mercury: ['Mercury', 4879, 0.0553, 3.7, 4222.6, 88.0, 0.387, 167, 0],
  venus: ['Venus', 12104, 0.815, 8.9, 2802.0, 224.7, 0.723, 464, 0],
  earth: ['Earth', 12756, 1, 9.8, 24.0, 365.2, 1, 15, 1],
  moon: ['The Moon', 3475, 0.0123, 1.6, 708.7, 27.3, null, -20, 0],
  mars: ['Mars', 6792, 0.107, 3.7, 24.7, 687.0, 1.52, -65, 2],
  jupiter: ['Jupiter', 142984, 317.8, 23.1, 9.9, 4331, 5.20, -110, 95],
  saturn: ['Saturn', 120536, 95.2, 9.0, 10.7, 10747, 9.57, -140, 274],
  uranus: ['Uranus', 51118, 14.5, 8.7, 17.2, 30589, 19.17, -195, 28],
  neptune: ['Neptune', 49528, 17.1, 11.0, 16.1, 59800, 30.18, -200, 16],
  pluto: ['Pluto', 2376, 0.0022, 0.7, 153.3, 90560, 39.48, -225, 5],
};
// each body in a colour of its own where it has one (the Earth blue, Mars rust); others take the first and second
// colours of the site's chart series
const COLOUR = { sun: 'var(--s1)', earth: 'var(--s2)', mars: 'var(--s4)', venus: 'var(--s6)', jupiter: 'var(--s6)', saturn: 'var(--s1)',
  uranus: 'var(--s3)', neptune: 'var(--s2)', moon: 'var(--ink2)', mercury: 'var(--muted)', pluto: 'var(--s5)' };
const ASTEROIDS = { 433: 'Eros', 1036: 'Ganymed', 3200: 'Phaethon', 4179: 'Toutatis', 25143: 'Itokawa', 65803: 'Didymos',
  99942: 'Apophis', 101955: 'Bennu', 162173: 'Ryugu' };

let phys = null, planets = null;
async function getJson(path) {
  const r = await fetch(new URL(path, import.meta.url));
  if (!r.ok) throw new Error(r.status);
  return r.json();
}

/** One world as an object with its figures, or null if its data cannot be loaded. */
async function world(key) {
  if (SOLAR[key]) {
    const [name, d, mass, g, day, year, au, t, moons] = SOLAR[key];
    return { key, name, d, mass, g, day, year, au, t, moons, kind: key === 'sun' ? 'star' : key === 'moon' ? 'moon' : 'planet',
      auNote: key === 'moon' ? '0.00257 from the Earth' : null };
  }
  if (key.startsWith('a:')) {
    const des = key.slice(2);
    if (!phys) phys = getJson('../asteroid-tracker/data/phys.json');
    const p = await phys;
    const i = Object.fromEntries(p.fields.map((k, n) => [k, n]));
    const r = p.rows.find((x) => x[i.des] === des);
    if (!r || !r[i.diameter]) return null;
    return { name: `${des} ${ASTEROIDS[des] || ''}`.trim(), short: ASTEROIDS[des] || des, d: r[i.diameter], day: r[i.rot_per], albedo: r[i.albedo],
      density: r[i.density], kind: 'asteroid' };
  }
  if (key.startsWith('x:')) {
    if (!planets) planets = import('../exoplanets/data.js').then((m) => m.loadPlanets());
    const p = (await planets).byName.get(key.slice(2));
    if (!p || !p.radius) return null;
    return { name: p.name, d: 2 * p.radius * R_EARTH_KM, dEst: p.radius_kind !== 'measured', mass: p.mass, massKind: p.mass_kind,
      year: p.period, au: p.a, t: p.teq ? p.teq - 273.15 : null, ly: p.dist ? p.dist * PC_LY : null, host: p.host, kind: 'exoplanet' };
  }
  return null;
}

const shortName = (w) => w.short || w.name.replace(/^The /, 'the ');
const plural = (w) => {
  const n = shortName(w).replace(/^the /, '');
  return /^(Earth|Mars|Venus|Mercury|Jupiter|Saturn|Uranus|Neptune|Pluto)$/.test(n) ? (n === 'Mars' ? 'Marses' : n + 's')
    : /^Moon$/.test(n) ? 'Moons' : n === 'Sun' ? 'Suns' : `copies of ${shortName(w)}`;
};
const size = (km) => (km >= 1 ? `${fmt(km, km < 10 ? 2 : 0)} km` : `${fmt(km * 1000)} m`);
const temp = (c) => (c === null || c === undefined ? '—' : `${fmt(c)} °C`.replace('-', '−'));
const days = (d) => (d === null || d === undefined ? '—' : d >= 1000 ? `${fmt(d)} days (${sig(d / 365.25, 3)} years)` : `${sig(d, 3)} days`);
const hours = (h) => (h === null || h === undefined ? '—' : h >= 48 ? `${sig(h, 3)} hours (${sig(h / 24, 3)} days)` : `${sig(h, 3)} hours`);

function rows(a, b) {
  const both = (f) => [f(a), f(b)];
  const out = [
    ['Width', ...both((w) => size(w.d) + (w.dEst ? ' (estimated)' : ''))],
    ['Width, Earth = 1', ...both((w) => sig(w.d / EARTH_D, 3))],
  ];
  const add = (label, f) => { const v = both(f); if (v.some((x) => x !== '—')) out.push([label, ...v]); };
  add('Mass, Earth = 1', (w) => (w.mass ? `${w.massKind === 'msini' ? 'at least ' : ''}${sig(w.mass, 3)}${w.massKind === 'est' ? ' (estimated)' : ''}` : '—'));
  add('Gravity at the surface', (w) => (w.g ? `${fmt(w.g, 1)} m/s²` : '—'));
  add(a.kind === 'asteroid' || b.kind === 'asteroid' ? 'Day (one turn)' : 'Day', (w) => hours(w.day));
  add('Year (one orbit)', (w) => days(w.year));
  add('Distance from its star', (w) => (w.auNote ? `${w.auNote} au` : w.au ? `${sig(w.au, 3)} au` : '—'));
  add('Temperature', (w) => temp(w.t));
  add('Moons', (w) => (w.moons === null || w.moons === undefined ? '—' : fmt(w.moons)));
  add('Surface reflects (albedo)', (w) => (w.albedo ? `${fmt(w.albedo * 100)} %` : '—'));
  add('Density', (w) => (w.density ? `${fmt(w.density, 2)} g/cm³` : '—'));
  add('Distance from us', (w) => (w.ly ? `${sig(w.ly, 3)} light years` : '—'));
  add('Its star', (w) => (w.host ? esc(w.host) : '—'));
  return out;
}

const NS = 'http://www.w3.org/2000/svg';
const node = (tag, attrs = {}, text) => {
  const e = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  if (text) e.textContent = text;
  return e;
};
function draw(a, b) {
  const svg = $('cmpDraw');
  svg.replaceChildren();
  // a phone gets a smaller drawing space, so the names keep a readable size (the frame's shape is set by learn.css)
  const narrow = svg.getBoundingClientRect().width < 600;
  const W = narrow ? 320 : 800, H = narrow ? 240 : 400, pad = narrow ? 16 : 26, top = narrow ? 16 : 30, bottom = 76;
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  const big = Math.max(a.d, b.d);
  // the larger as big as the space allows; the two never closer than 260 px centre to centre, so their names fit
  const k = Math.min((H - top - bottom) / big, (W - 3 * pad) / (a.d + b.d));
  const ra = a.d / 2 * k, rb = b.d / 2 * k;
  const cy = top + (H - top - bottom) / 2;
  const gap = Math.max(pad, (narrow ? 160 : 260) - ra - rb);
  const total = 2 * ra + 2 * rb + gap;
  const x0 = (W - total) / 2;
  const ca = x0 + ra, cb = x0 + 2 * ra + gap + rb;
  const tiny = 1.5;
  for (const [w, cx, r, cls] of [[a, ca, ra, 'a'], [b, cb, rb, 'b']]) {
    const dot = node('circle', { class: cls, cx, cy, r: Math.max(r, tiny) });
    if (w.key && COLOUR[w.key]) dot.style.fill = COLOUR[w.key];
    else if (w.kind === 'asteroid') dot.style.fill = 'var(--muted)';
    svg.append(dot);
    if (r < tiny) {
      svg.append(node('circle', { class: 'ring', cx, cy, r: 9 }));
    }
    const label = node('text', { x: cx, y: H - bottom + 24, 'text-anchor': 'middle' }, w.name);
    const sub = node('text', { class: 's', x: cx, y: H - bottom + 44, 'text-anchor': 'middle' }, size(w.d));
    svg.append(label, sub);
    if (r < tiny) svg.append(node('text', { class: 's', x: cx, y: H - bottom + 62, 'text-anchor': 'middle' }, 'too small to see at this scale'));
  }
  // every name stays inside the drawing
  for (const t of svg.querySelectorAll('text')) {
    const half = t.getComputedTextLength() / 2, x = +t.getAttribute('x');
    t.setAttribute('x', Math.min(W - half - 4, Math.max(half + 4, x)));
  }
  svg.setAttribute('aria-label', `${a.name}, ${size(a.d)} wide, beside ${b.name}, ${size(b.d)} wide, to scale`);
}

function fit(a, b) {
  const [big, small] = a.d >= b.d ? [a, b] : [b, a];
  const n = (big.d / small.d) ** 3;
  if (n < 1.05) return `${a.name} and ${b.name} are about the same size.`;
  const count = n >= 1e9 ? sci(n, 2) : n >= 1e6 ? `${sig(n / 1e6, 2)} million` : n >= 1e4 ? fmt(Math.round(n / 100) * 100) : n >= 100 ? fmt(Math.round(n)) : sig(n, 2);
  return `About ${count} ${plural(small)} would fit inside ${shortName(big)}.`;
}

let turn = 0;
async function show() {
  const ka = $('cmpA').value, kb = $('cmpB').value, mine = ++turn;
  const url = new URL(location.href);
  url.searchParams.set('a', ka); url.searchParams.set('b', kb);
  history.replaceState(null, '', url);
  let a, b;
  try { [a, b] = await Promise.all([world(ka), world(kb)]); } catch { a = b = null; }
  if (mine !== turn) return;
  if (!a || !b) {
    $('cmpTable').innerHTML = '<p class="state">The figures for this choice could not be loaded. The Sun, planets and the Moon always work.</p>';
    $('cmpFit').textContent = '';
    $('cmpDraw').replaceChildren();
    return;
  }
  draw(a, b);
  $('cmpFit').innerHTML = fit(a, b);
  $('cmpTable').innerHTML = `<table class="table stack wide"><thead><tr><th><span class="sr">Figure</span></th><th>${esc(a.name)}</th><th>${esc(b.name)}</th></tr></thead><tbody>`
    + rows(a, b).map(([l, x, y]) => `<tr><td>${l}</td><td data-l="${esc(a.name)}">${x}</td><td data-l="${esc(b.name)}">${y}</td></tr>`).join('')
    + '</tbody></table>';
}

const params = new URLSearchParams(location.search);
for (const [id, p] of [['cmpA', 'a'], ['cmpB', 'b']]) {
  const v = params.get(p);
  if (v && [...$(id).options].some((o) => o.value === v)) $(id).value = v;
}
$('cmpA').addEventListener('change', show);
$('cmpB').addEventListener('change', show);
$('cmpSwap').addEventListener('click', () => { const t = $('cmpA').value; $('cmpA').value = $('cmpB').value; $('cmpB').value = t; show(); });
show();
