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

//   - Since Dec 4, 2026, more about each world (learn/worlds.js, each fact with its NASA source): how they measure up,
//     standing there, what they are made of and their air, their moons and rings, getting there (the missions read
//     from the spacecraft catalogue, checked by hand) and a NASA photograph of each.

import { fmt, sig, sci, esc } from './learn.js';
import { LAYERS, AIR, GAS_COLOUR, SKY, MOONS, PHOTOS, photoAssets, photoPage, ARRIVE_NAMES, EXTRA_NAMES } from './worlds.js?v=2026121101';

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
    return { key, name, d, mass, g, day, year, au, t, moons, sky: SKY[key], kind: key === 'sun' ? 'star' : key === 'moon' ? 'moon' : 'planet',
      auNote: key === 'moon' ? '0.00257 from the Earth' : null };
  }
  if (key.startsWith('a:')) {
    const des = key.slice(2);
    if (!phys) phys = getJson('../asteroid-tracker/data/phys.json');
    const p = await phys;
    const i = Object.fromEntries(p.fields.map((k, n) => [k, n]));
    const r = p.rows.find((x) => x[i.des] === des);
    if (!r || !r[i.diameter]) return null;
    return { key, des, name: `${des} ${ASTEROIDS[des] || ''}`.trim(), short: ASTEROIDS[des] || des, d: r[i.diameter], day: r[i.rot_per], albedo: r[i.albedo],
      density: r[i.density], kind: 'asteroid' };
  }
  if (key.startsWith('x:')) {
    if (!planets) planets = import('../exoplanets/data.js').then((m) => m.loadPlanets());
    const p = (await planets).byName.get(key.slice(2));
    if (!p || !p.radius) return null;
    // gravity at the surface (or cloud tops) in m/s², from its mass and width (both in Earth units), where both were
    // measured: g = 9.82 × M ÷ R²
    const g = p.mass && p.mass_kind === 'mass' && p.radius_kind === 'measured' ? 9.82 * p.mass / (p.radius * p.radius) : null;
    return { key, name: p.name, d: 2 * p.radius * R_EARTH_KM, dEst: p.radius_kind !== 'measured', mass: p.mass, massKind: p.mass_kind, g, gWorked: !!g,
      year: p.period, au: p.a, light: p.light, t: p.teq ? p.teq - 273.15 : null, ly: p.dist ? p.dist * PC_LY : null, host: p.host, kind: 'exoplanet' };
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
  more(a, b);
  $('cmpTable').innerHTML = `<table class="table stack wide"><thead><tr><th><span class="sr">Figure</span></th><th>${esc(a.name)}</th><th>${esc(b.name)}</th></tr></thead><tbody>`
    + rows(a, b).map(([l, x, y]) => `<tr><td>${l}</td><td data-l="${esc(a.name)}">${x}</td><td data-l="${esc(b.name)}">${y}</td></tr>`).join('')
    + '</tbody></table>';
}

// ---------------------------------------------------------------- more about the two (Dec 4, 2026)
const KM_LY = 9.4607e12, C_KMS = 299792.458, LD = 384400, AU = 149597870.7;
const JET_KMH = 900, VOYAGER_KMS = 17;      // an airliner's cruising speed; Voyager 1, the fastest craft leaving the solar system
const tone = (t) => `var(--${t})`;
const narrowOf = (svg) => svg.getBoundingClientRect().width < 600;
// a time as a figure and its unit: [figure, unit]
const timeParts = (s) => {
  if (s < 90) return [sig(s, 2), sig(s, 2) === '1' ? 'second' : 'seconds'];
  if (s < 5400) return [sig(s / 60, 2), 'minutes'];
  if (s < 172800) return [sig(s / 3600, 2), 'hours'];
  if (s < 3.15e7 * 2) return [fmt(s / 86400), 'days'];
  const y = s / 3.15576e7;
  return y >= 1e6 ? [sig(y / 1e6, 2), 'million years'] : [y >= 1000 ? sig(y, 2) : fmt(y), 'years'];
};
const timeTile = (s) => { const [v, u] = timeParts(s); return `${v} <small>${u}</small>`; };
let catalogue = null;
const getCatalogue = () => (catalogue ||= Promise.all([getJson('../spacecraft/catalogue.json'), getJson('../spacecraft/past.json')])
  .then(([c, p]) => [...(c.craft || []), ...(p.craft || [])]).catch(() => []));

function more(a, b) {
  bars(a, b);
  for (const [w, side] of [[a, 'A'], [b, 'B']]) { stand(w, side); photo(w, side); }
  inside(a, b);
  moons(a, b);
  getThere(a, b);
  bothOnMap(a, b);
}

// how they measure up: two bars for each figure both have, scaled to the larger
function bars(a, b) {
  const svg = $('cmpBars'); svg.replaceChildren();
  const list = [
    ['Width', (w) => w.d, size, (w) => w.dEst],
    ['Mass', (w) => (w.massKind === 'msini' ? null : w.mass), (v) => `${sig(v, 3)} Earth masses`, (w) => w.massKind === 'est'],
    ['Gravity', (w) => w.g, (v) => `${fmt(v, 1)} m/s²`],
    ['Day', (w) => w.day, hours],
    ['Year', (w) => w.year, days],
    ['Distance from its star', (w) => (w.kind === 'moon' ? null : w.au), (v) => `${sig(v, 3)} au`],
    ['Moons', (w) => w.moons, (v) => fmt(v)],
  ].filter(([, f]) => Number.isFinite(f(a)) && Number.isFinite(f(b)) && (f(a) > 0 || f(b) > 0));
  const narrow = narrowOf(svg), W = narrow ? 340 : 800, lab = narrow ? 0 : 190, rowH = narrow ? 104 : 58, barH = narrow ? 10 : 14;
  const H = Math.max(1, list.length) * rowH + 8;
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  list.forEach(([label, f, show, est], i) => {
    const y0 = 6 + i * rowH, va = f(a), vb = f(b), max = Math.max(va, vb), span = W - lab - (narrow ? 150 : 230);
    svg.append(node('text', { class: 'lb', x: 0, y: y0 + (narrow ? 12 : 22) }, label));
    [[a, va, 's1'], [b, vb, 's2']].forEach(([w, v, c], j) => {
      const words = `${shortName(w)}: ${show(v)}${est && est(w) ? ' (estimated)' : ''}`;
      if (narrow) {
        // a phone: the value on its own line, its bar under it, across the whole width
        const y = y0 + 34 + j * 36, len = Math.max(2, (W - 4) * v / max);
        svg.append(node('text', { class: 's', x: 0, y }, words));
        const r = node('rect', { x: 0, y: y + 6, width: len, height: barH, rx: 2 }); r.style.fill = tone(c); svg.append(r);
        return;
      }
      const y = y0 + 4 + j * (barH + 8), len = Math.max(2, span * v / max);
      const r = node('rect', { x: lab, y, width: len, height: barH, rx: 2 }); r.style.fill = tone(c); svg.append(r);
      svg.append(node('text', { class: 's', x: lab + len + 8, y: y + barH - 2 }, words));
    });
    const k = Math.max(va, vb) / Math.max(Math.min(va, vb), 1e-12);
    if (Math.min(va, vb) > 0 && k >= 1.1) svg.append(node('text', { class: 'x', x: W, y: y0 + (narrow ? 12 : 22), 'text-anchor': 'end' }, `× ${k < 10 ? sig(k, 2) : fmt(Math.round(k))}`));
  });
  svg.setAttribute('aria-label', list.map(([l, f, show]) => `${l}: ${a.name} ${show(f(a))}, ${b.name} ${show(f(b))}`).join('; '));
  $('cmpBarsKey').innerHTML = `<span><i class="s1"></i>${esc(a.name)}</span><span><i class="s2"></i>${esc(b.name)}</span>`;
}

const round2 = (v) => { const k = 10 ** (Math.floor(Math.log10(v)) - 1); return Math.round(v / k) * k; };   // two significant figures
// standing there: weight, a jump, the sunlight and the air, and the sky
function stand(w, side) {
  const el = $('cmpStand' + side);
  $('cmpStandH' + side).textContent = w.name;
  const solid = !['jupiter', 'saturn', 'uranus', 'neptune', 'sun'].includes(w.key) && w.kind !== 'exoplanet';
  if (!w.g) {
    el.innerHTML = `<p class="state">${w.kind !== 'asteroid' ? 'Its gravity is not known: its mass or width has not been measured.' : w.d < 4 ? 'Its pull is tiny: on an asteroid this small, a jump could carry you off it for good.' : 'Its pull is tiny: a jump would carry you up slowly and a long way before you came back down.'}</p>`;
    return;
  }
  const stats = [];
  stats.push(['You would weigh', `${fmt(70 * w.g / 9.82)} <small>kg</small>`, 'if you weigh 70 kg on Earth']);
  stats.push(['A 50 cm jump', `${sig(0.5 * 9.82 / w.g, 2)} <small>m</small>`, 'the same jump on Earth: 0.5 m']);
  if (w.kind === 'exoplanet' && w.light) stats.push(['Starlight', w.light >= 10 ? `${fmt(round2(w.light))} <small>times</small>` : `${sig(w.light * 100, 2)} <small>%</small>`, w.light >= 10 ? 'the sunlight on Earth' : 'of the sunlight on Earth']);
  else if (w.au && w.kind !== 'exoplanet') stats.push(['Sunlight', `${sig(100 / (w.au * w.au), 2)} <small>%</small>`, 'of the sunlight on Earth']);
  else if (w.key === 'moon') stats.push(['Sunlight', '100 <small>%</small>', 'as on Earth: the same distance from the Sun']);
  const air = AIR[w.key];
  if (air && air.bar !== null && solid) stats.push(['Air pressure', air.bar >= 0.01 ? `${sig(air.bar / 1.014, 2)} <small>× Earth’s</small>` : air.bar > 1e-9 ? `1/${fmt(round2(1.014 / air.bar))} <small>of Earth’s</small>` : '<small>none</small>', air.bar >= 0.001 ? `${sig(air.bar, 2)} bar at the surface` : air.bar >= 1e-9 ? `about ${fmt(air.bar * 1e6)} millionths of a bar` : 'close to a vacuum']);
  const notes = [];
  if (!solid) notes.push(w.kind === 'exoplanet' ? 'Worked out from its measured mass and width; whether it has a surface to stand on is not known.' : w.key === 'sun' ? 'The Sun has no surface to stand on: the figures are for its visible surface.' : 'There is no surface to stand on: the figures are for the cloud tops.');
  if (w.sky) notes.push(`The sky: ${w.sky}`);
  el.innerHTML = `<div class="stats">${stats.map(([l, v, n]) => `<div class="stat"><div class="label">${l}</div><div class="value">${v}</div><div class="note">${n}</div></div>`).join('')}</div>`
    + notes.map((t) => `<p class="caption">${esc(t)}</p>`).join('');
}

// a NASA photograph of each world of the solar system, with its credit
function photo(w, side) {
  const el = $('cmpPhoto' + side), ph = w.key && PHOTOS[w.key];
  $('cmpPhotoH' + side).textContent = w.name;
  if (!ph) {
    el.innerHTML = w.kind === 'exoplanet'
      ? '<p class="state">No photograph: a planet around another star is far too small and faint to see as more than a dot of light, and only a few have been seen at all.</p>'
      : `<p class="state">NASA’s pictures of ${esc(shortName(w))}: <a href="../image-explorer/explore.html?q=${encodeURIComponent(shortName(w))}#library">search the picture library</a>.</p>`;
    return;
  }
  const [id, what, credit] = ph, mine = turn;
  el.innerHTML = '<div class="skel cmp-photo" aria-hidden="true"></div>'
    + `<p class="caption">${esc(what)}. <a href="${photoPage(id)}" target="_blank" rel="noopener">${esc(credit)}</a></p>`;
  const failed = () => el.querySelector('.skel')?.replaceWith(Object.assign(document.createElement('p'), { className: 'state', textContent: 'The picture could not be loaded just now.' }));
  // the library says which files the picture has (docs/CHECKS.md: a picture viewer never guesses a file name)
  photoFiles(id).then((hrefs) => {
    if (mine !== turn) return;
    const pick = PHOTO_SIZES.map((sz) => hrefs.find((h) => h.endsWith(sz))).find(Boolean);
    if (!pick) { failed(); return; }
    const img = Object.assign(document.createElement('img'), { className: 'cmp-photo', alt: what, loading: 'lazy', decoding: 'async', src: pick.replace(/^http:/, 'https:') });
    img.addEventListener('error', failed);
    el.querySelector('.skel')?.replaceWith(img);
  }, () => { if (mine === turn) failed(); });
}
const PHOTO_SIZES = ['~medium.jpg', '~small.jpg', '~large.jpg', '~medium.png', '~orig.jpg', '~orig.png', '~thumb.jpg'];
const photoAsk = new Map();
const photoFiles = (id) => {
  if (!photoAsk.has(id)) photoAsk.set(id, fetch(photoAssets(id)).then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
    .then((j) => ((j.collection && j.collection.items) || []).map((x) => x.href)).catch((e) => { photoAsk.delete(id); throw e; }));
  return photoAsk.get(id);
};

// inside, and the air: a cut-away of each, then its air by volume
function inside(a, b) {
  const svg = $('cmpInside'); svg.replaceChildren();
  const narrow = narrowOf(svg), W = narrow ? 340 : 800, R = narrow ? 78 : 86, half = narrow ? W : W / 2 - 16;
  const tall = (w) => { const L = LAYERS[w.key], air = AIR[w.key]; return 34 + (L ? 2 * R + 18 + L.layers.length * 22 : 40) + (air ? (air.none ? 50 : 82) : 0); };
  const H = narrow ? tall(a) + tall(b) + 24 : Math.max(tall(a), tall(b)) + 8;
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  const notes = [];
  // thickness to two significant figures (the inner core: its radius, as NASA gives it)
  const thick = (km) => fmt(km >= 100 ? Number(sig(km, 2).replace(/,/g, '')) : km);
  [a, b].forEach((w, j) => {
    const L = LAYERS[w.key], air = AIR[w.key];
    const ox = narrow ? 0 : j * (W / 2 + 16), oy = narrow ? (j ? tall(a) + 24 : 0) : 0;
    let y = oy + 18;
    svg.append(node('text', { class: 'lb', x: ox, y }, w.name + (L && L.sketch ? ' (a sketch)' : '')));
    y += 16;
    if (!L) {
      const lines = w.kind === 'asteroid' ? ['Inside: rubble held together loosely, or solid rock;', 'spacecraft have found both.'] : ['Inside: not known.'];
      lines.forEach((t, i) => svg.append(node('text', { class: 's', x: ox, y: y + 16 + i * 20 }, t)));
      y += 24 + lines.length * 20;
    } else {
      const cx = ox + R, cy = y + R;
      // the layers as discs, outermost first; the surface over three quarters, the quarter at the top right cut away
      [...L.layers].reverse().forEach(([, r, c]) => {
        const ring = node('circle', { cx, cy, r: Math.max(R * (L.sketch ? r : r / L.r), 1.5) }); ring.style.fill = tone(c); svg.append(ring);
      });
      const skin = node('path', { class: 'skin', d: `M${cx},${cy} L${cx},${cy - R} A${R},${R} 0 1 0 ${cx + R},${cy} Z` });
      skin.style.fill = COLOUR[w.key] || 'var(--ink2)'; svg.append(skin);
      svg.append(node('path', { class: 'shade', d: skin.getAttribute('d') }));
      y = cy + R + 18;
      L.layers.forEach(([name, r, c], i) => {
        const sw = node('rect', { x: ox, y: y - 10, width: 10, height: 10, rx: 2 }); sw.style.fill = tone(c); svg.append(sw);
        const size = L.sketch ? '' : i ? ` · about ${thick(r - L.layers[i - 1][1])} km thick` : ` · ${fmt(r)} km in radius`;
        svg.append(node('text', { class: 's', x: ox + 16, y }, name + size));
        y += 22;
      });
    }
    if (!air) return;
    y += 8;
    if (air.none) { svg.append(node('text', { class: 's', x: ox, y }, 'Its air: almost none, close to a vacuum.')); return; }
    svg.append(node('text', { class: 's', x: ox, y }, `Its air${air.what ? ` (at ${air.what})` : ''}, by volume:`));
    y += 8;
    const total = Math.max(100, air.gases.reduce((t, [, v]) => t + v, 0));
    const rest = Math.max(0, 100 - air.gases.reduce((t, [, v]) => t + v, 0));
    let x = ox;
    for (const [gas, v] of [...air.gases, ...(rest > 0.05 ? [['Other gases', rest]] : [])]) {
      const len = half * v / total, rect = node('rect', { x, y, width: Math.max(len - 1, 1), height: 14 });
      rect.style.fill = tone(GAS_COLOUR[gas] || 'faint'); svg.append(rect);
      x += len;
    }
    const words = [...air.gases.map(([g, v]) => `${g} ${v} %`), ...(rest > 0.05 ? [`other ${sig(rest, 2)} %`] : [])];
    svg.append(node('text', { class: 's', x: ox, y: y + 32 }, words.slice(0, 2).join(' · ')));
    if (words.length > 2) svg.append(node('text', { class: 's', x: ox, y: y + 50 }, words.slice(2).join(' · ')));
  });
  for (const w of [a, b]) {
    const L = LAYERS[w.key], air = AIR[w.key];
    if (L && L.note) notes.push(`${w.name}: ${L.note}`);
    if (air && air.none) notes.push(`${w.name}’s air: ${air.none.replace(/^Almost none: /, '')}`);
  }
  $('cmpInsideNote').textContent = notes.join(' ');
  svg.setAttribute('aria-label', [a, b].map((w) => { const L = LAYERS[w.key], air = AIR[w.key]; return `${w.name}: ${L ? 'layers from the centre: ' + L.layers.map(([n]) => n).join(', ') : 'layers not known'}${air && air.gases ? '; air: ' + air.gases.map(([g, v]) => `${g} ${v} %`).join(', ') : air && air.none ? '; ' + air.none : ''}`; }).join('. '));
}

// moons and rings, each system to its own scale: true sizes and true distances from the planet's centre
function moons(a, b) {
  const svg = $('cmpMoons'); svg.replaceChildren();
  const narrow = narrowOf(svg), W = narrow ? 340 : 800, rowH = narrow ? 150 : 130;
  const ws = [a, b];
  svg.setAttribute('viewBox', `0 0 ${W} ${rowH * 2}`);
  const said = [];
  ws.forEach((w, j) => {
    const y0 = j * rowH, cy = y0 + rowH / 2 + 8, M = MOONS[w.key];
    svg.append(node('text', { class: 'lb', x: 0, y: y0 + 18 }, w.name));
    if (!M) {
      svg.append(node('text', { class: 's', x: 0, y: cy }, w.kind === 'asteroid' ? (w.key === 'a:65803' ? 'One small moon, Dimorphos (not drawn).' : 'No moon known.') : w.kind === 'exoplanet' ? 'Moons around planets of other stars: none confirmed yet.' : w.key === 'sun' ? 'The Sun’s family: eight planets and their moons.' : 'No moons.'));
      return;
    }
    // seen edge-on: the rings are a band along the line through the planet, so the system stays inside its row
    const R = w.d / 2, ringOut = Math.max(R, ...(M.rings || []).map((r) => r[2])), far = Math.max(...M.moons.map((m) => m[2]));
    const x0 = 10, s = Math.min((W - 90 - x0) / (far + ringOut), (rowH / 2 - 26) / R), px = x0 + ringOut * s;
    svg.append(node('line', { class: 'axis', x1: px, y1: cy, x2: W - 70, y2: cy }));
    for (const [, r1, r2] of M.rings || []) {
      for (const side of [-1, 1]) svg.append(node('rect', { class: 'ringband', x: side > 0 ? px + r1 * s : px - r2 * s, y: cy - 2, width: Math.max((r2 - r1) * s, 1), height: 4 }));
    }
    const disc = node('circle', { cx: px, cy, r: Math.max(R * s, 2) }); disc.style.fill = COLOUR[w.key] || 'var(--ink2)'; svg.append(disc);
    M.moons.forEach(([name, r, d], i) => {
      const x = px + d * s;
      svg.append(node('circle', { class: 'moon', cx: x, cy, r: Math.max(r * s, 1.6) }));
      svg.append(node('text', { class: 's', x, y: cy + (i % 2 ? 26 : -14), 'text-anchor': 'middle' }, name));
    });
    const n = w.moons || M.moons.length;
    said.push(`${w.name}: ${n > M.moons.length ? `${M.more} of its ${fmt(n)} moons` : n === 1 ? 'its moon' : `its ${n} moons`}${M.rings ? ', and its rings' : ''}`);
  });
  for (const t of svg.querySelectorAll('text')) {
    const half = t.getAttribute('text-anchor') === 'middle' ? t.getComputedTextLength() / 2 : 0, x = +t.getAttribute('x');
    if (half) t.setAttribute('x', Math.min(W - half - 2, Math.max(half + 2, x)));
  }
  $('cmpMoonsNote').textContent = said.length ? `Drawn: ${said.join('; ')}. Each system to its own scale; a moon too small to see is shown as a dot.` : '';
  svg.setAttribute('aria-label', ws.map((w) => { const M = MOONS[w.key]; return M ? `${w.name}: ${M.moons.map(([n, r, d]) => `${n}, ${fmt(2 * r)} km wide, ${fmt(d)} km away`).join('; ')}` : `${w.name}: no moons drawn`; }).join('. '));
}

// getting there from Earth: light, an airliner, and the missions that did it
async function getThere(a, b) {
  const mine = turn, craft = await getCatalogue();
  if (mine !== turn) return;
  for (const [w, side] of [[a, 'A'], [b, 'B']]) {
    const el = $('cmpGo' + side);
    $('cmpGoH' + side).textContent = w.name;
    if (w.key === 'earth') {
      el.innerHTML = `<div class="stats"><div class="stat"><div class="label">Sunlight takes</div><div class="value">${timeTile(AU / C_KMS)}</div><div class="note">from the Sun, 150 million km</div></div>`
        + `<div class="stat"><div class="label">Moonlight takes</div><div class="value">${timeTile(LD / C_KMS)}</div><div class="note">from the Moon, 384,400 km</div></div></div>`
        + '<p class="caption">You are here: every mission on this page started from Earth.</p>';
      continue;
    }
    const stats = [];
    let near = null, farD = null;
    if (w.kind === 'exoplanet') {
      if (w.ly) {
        stats.push(['Light takes', `${sig(w.ly, 3)} <small>years</small>`, 'its distance, in light years']);
        stats.push(['At Voyager 1’s speed', timeTile(w.ly * KM_LY / VOYAGER_KMS), 'about 17 km/s, the fastest craft leaving the solar system']);
      }
    } else if (w.key === 'moon') near = farD = LD;
    else if (w.key === 'sun') near = farD = AU;
    else if (w.au) { near = Math.abs(w.au - 1) * AU; farD = (w.au + 1) * AU; }
    if (near) {
      if (near === farD) stats.push(['Light takes', timeTile(near / C_KMS), 'at its average distance']);
      else stats.push(['Light, at its closest', timeTile(near / C_KMS), `${fmt(near / 1e6)} million km`], ['At its farthest', timeTile(farD / C_KMS), `${fmt(farD / 1e6)} million km`]);
      stats.push(['By airliner', timeTile(near / JET_KMH * 3600), `at ${JET_KMH} km/h, nonstop, at its closest`]);
    }
    const trips = w.kind === 'exoplanet' ? [] : visits(w, craft);
    el.innerHTML = (stats.length ? `<div class="stats">${stats.map(([l, v, n]) => `<div class="stat"><div class="label">${l}</div><div class="value">${v}</div><div class="note">${n}</div></div>`).join('')}</div>` : '')
      + (trips.length ? `<table class="table stack"><thead><tr><th>Mission</th><th>Launched</th><th>Got there</th><th class="r">Took</th></tr></thead><tbody>${trips.map((t) => `<tr><td data-l="Mission">${t.link ? `<a href="${t.link}">${esc(t.name)}</a>` : esc(t.name)}</td><td data-l="Launched">${t.launch.slice(0, 4)}</td><td data-l="Got there">${esc(t.what)}</td><td class="r" data-l="Took">${t.took}</td></tr>`).join('')}</tbody></table>`
        : w.kind === 'exoplanet' ? '<p class="caption">No spacecraft has been sent to a planet of another star.</p>'
        : w.kind === 'asteroid' ? `<p class="caption">Its distance from Earth changes widely along its orbit. No spacecraft in the solar system map’s catalogue has visited it.</p>`
        : '<p class="caption">No mission in the solar system map’s catalogue lists its arrival with a date.</p>');
  }
}
const TODAY = new Date().toISOString().slice(0, 10);
// the first world a timeline step names ("Earth flyby, then on to Mars" is about Earth)
const WORLD_RE = Object.entries(ARRIVE_NAMES).map(([k, ns]) => [k, new RegExp(`\\b(${ns.join('|')})\\b`)]);
function firstWorld(t) {
  let best = null, at = Infinity;
  for (const [k, re] of WORLD_RE) { const m = re.exec(t); if (m && m.index < at) { at = m.index; best = k; } }
  return best || 'other';
}
const whenMs = (d) => { const [y, m = 7, day = 15] = d.split('-').map(Number); return Date.UTC(y, m - 1, day); };
function visits(w, craft) {
  const names = w.kind === 'asteroid' ? [w.short, w.des, ...(EXTRA_NAMES[w.des] || [])] : ARRIVE_NAMES[w.key] || [];
  if (!names.length) return [];
  const re = new RegExp(`\\b(${names.map((n) => n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})\\b`);
  const verb = /arriv|orbit|land|touch|flies past|flyby|fly-by|reach|enters|rendezvous|impact|hits|sample|closest|first pass|plunge/i;
  const out = [];
  for (const c of craft) {
    if (!c.launch) continue;
    // a step that names the world and says it got there ("Enters orbit around Mars"), or is the world's name alone
    // (Voyager's "Jupiter"); not "Passes the orbit of Neptune", not a "Last of four flybys" with no date of the first
    const step = (c.timeline || []).find(([d, t]) => {
      const m = re.exec(t);
      return d.length >= 7 && d <= TODAY && m && (verb.test(t) || m.index === 0) && !/launch|orbit of|^last\b/i.test(t)
        && (w.kind === 'asteroid' || firstWorld(t) === w.key);
    });
    if (!step) continue;
    const ms = whenMs(step[0]) - whenMs(c.launch), dd = ms / 86400000;
    if (dd < 0) continue;
    const took = dd < 60 ? `${fmt(dd)} days` : dd < 730 ? `${fmt(dd / 30.44)} months` : `${sig(dd / 365.25, 2)} years`;
    out.push({ name: c.full || c.name, launch: c.launch, what: `${step[1]} (${step[0].slice(0, 4)})`, took: (step[0].length === 7 ? 'about ' : '') + took,
      link: c.route || c.src ? `../map/?view=1&amp;sel=s:${encodeURIComponent(c.key)}` : null });
  }
  return out.sort((x, y) => (x.launch < y.launch ? -1 : 1));
}

// both on the solar system map, when the map has them
const MAP_PLANETS = ['mercury', 'venus', 'earth', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune'];
function bothOnMap(a, b) {
  const btn = $('cmpMap'), ok = (w) => MAP_PLANETS.includes(w.key) || w.key === 'sun' || w.key === 'moon' || w.kind === 'asteroid';
  if (!ok(a) || !ok(b)) { btn.hidden = true; return; }
  const ws = [a, b], ast = ws.find((w) => w.kind === 'asteroid'), pl = ws.find((w) => MAP_PLANETS.includes(w.key) && w.key !== 'earth');
  const q = new URLSearchParams({ view: '1' });
  if (ws.every((w) => w.key === 'moon' || w.key === 'earth')) { q.set('c', 'Earth'); q.set('r', '0.006'); }
  else {
    const far = Math.max(1, ...ws.map((w) => (w.kind === 'asteroid' ? 1.6 : w.au || 1)));
    q.set('r', String(Math.round(far * 1.25 * 100) / 100));
    if (ast) q.set('sel', 'a:' + ast.des);
    else if (pl) q.set('sel', 'p:' + pl.name);
  }
  btn.href = `../map/?${q}`;
  btn.hidden = false;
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
