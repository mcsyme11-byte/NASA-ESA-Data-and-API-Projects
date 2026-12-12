// NASA and ESA Data Projects · map/app.js · The solar system map · © 2026 Malcolm Syme · mcsyme11@gmail.com
//
// The one map of the planets, every near-Earth asteroid and comet and the spacecraft (Dec 4, 2026; mock-up approved
// Dec 3, 2026). It took the place of the Asteroid Tracker's solar system map (asteroid-tracker/map.html) and the
// spacecraft map (spacecraft/), whose old addresses forward here (404.html), and keeps what each of them did.
//
// The drawing is the spacecraft map's renderer (spacecraft/spacemap.js), which is the asteroid map's
// (asteroid-tracker/skymap.js) with the spacecraft added, from deep space down to low Earth orbit. This file is the
// page around it: the filters, the views, time, finding, the card of what is picked, famous passes, discoveries,
// a past mission's route replay, and links to a view.
//
// Data, all copied by the site's data jobs (nothing is fetched from NASA or ESA by the page):
//   ../asteroid-tracker/data/neos.json        every near-Earth asteroid's and comet's orbit (NASA/JPL SBDB)
//   ../asteroid-tracker/data/risk.json        ESA's and NASA's impact-risk lists (through esa.js)
//   ../asteroid-tracker/data/YYYY.json        close passes within 10 Moon distances (NASA/JPL), for "passing soon"
//   ../asteroid-tracker/data/years.json, famous.json   the years with passes, and the famous passes (Horizons)
//   ../spacecraft/catalogue.json, past.json   the spacecraft and past missions (facts checked by hand)
//   ../spacecraft/data/positions.json, routes.json   NASA/JPL Horizons; data/tle.json CelesTrak; data/links.json
// How close each asteroid's orbit comes to Earth's is worked out here, in a background thread (moid.js).

import { SpaceMap, buildCraft, usePlanetData, relAt, R_EARTH, R_MOON, R_MARS, AU_KM, jdFromMs, msFromJd, moonGeo } from '../spacecraft/spacemap.js';
import { Asteroids, CLASSES, COL, classOf, COMET_CODES, hermiteAt, hermiteVel, wrap180 } from '../asteroid-tracker/skymap.js';
import { planetPosition, dist, LD_AU } from '../asteroid-tracker/orbit.js';
import { fmt, sizeText, sizePicture, diameterM, LD_KM } from '../asteroid-tracker/format.js';
import { searchNames, neowsId, decodeName } from '../asteroid-tracker/search.js';
import { riskDesignations, forgetLists } from '../asteroid-tracker/esa.js';
import { takeShared, linkWith, shareButton } from '../asteroid-tracker/share.js';
import { placeKeeper, scrollBack } from '../asteroid-tracker/back.js';
import { satrecOf } from '../shared/sats.js';
import { reloadPage } from '../shared/reload.js?v=2026121101';
import { mapFrame } from '../shared/mapframe.js?v=2026121101';
import { pageName } from '../shared/footer.js?v=2026121101';
import { downloadIcs } from '../shared/ics.js?v=2026121101';

const $ = (id) => document.getElementById(id);
const $$ = (s) => [...document.querySelectorAll(s)];
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const AST_DATA = '../asteroid-tracker/data/', CRAFT = '../spacecraft/';
const DAY = 86400000, MIN_MS = Date.UTC(1900, 0, 1), MAX_MS = Date.UTC(2050, 11, 31), LIGHT_KM_S = 299792.458;
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const monthText = (s) => { const [y, m, d] = s.split('-'); return d ? `${Number(d)} ${MONTHS[m - 1]} ${y}` : m ? `${MONTHS[m - 1]} ${y}` : y; };
const longDate = (ms) => new Date(ms).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
const getJson = (u, fresh) => fetch(u, fresh ? { cache: 'no-cache' } : undefined).then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))));
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------------------------------------------------------------- the choices of the filters
// sizes (m): the steps of the size slider; the last means "no upper limit"
const SIZES = [10, 20, 50, 100, 140, 200, 500, 1000, 2000, 5000, 10000];
const SIZE_ANY = SIZES.length - 1;
// how close an orbit comes to Earth's, in Moon distances: the steps of that slider; the last means "any distance"
const PASSES = [0.1, 0.25, 0.5, 1, 2, 5, 10, 20, 50, 100, Infinity];
const PASS_ANY = PASSES.length - 1;
const ORBITS = ['IEO', 'ATE', 'APO', 'AMO', 'COM'];
const CLASS_CODES = Object.keys(CLASSES);   // APO, ATE, AMO, IEO, COM: the index the renderer keeps for each asteroid
const ORBIT_NAME = { IEO: 'Atira', ATE: 'Aten', APO: 'Apollo', AMO: 'Amor', COM: 'comets' };
const AGENCIES = [['NASA', 'nasa'], ['ESA', 'esa'], ['JAXA', 'jaxa'], ['ISRO', 'isro'], ['CNSA', 'cnsa'], ['Other', 'other']];
const MAIN_AGENCY = new Set(['NASA', 'ESA', 'JAXA', 'ISRO', 'CNSA']);
const AGENCY_RGB = { NASA: '#8AA9C9', ESA: '#8FB996', JAXA: '#C9784A', ISRO: '#B79AC8', CNSA: '#D1A956', Other: '#EDE6D3' };
const KINDS = [['station', 'Stations'], ['telescope', 'Telescopes'], ['planetary', 'Planet missions'], ['sun', 'The Sun'], ['surface', 'Landers and rovers'], ['earth', 'Earth watchers'], ['capsule', 'Moon flights']];
const KIND_WORD = { station: 'Crewed station', telescope: 'Telescope', planetary: 'Planetary mission', sun: 'Watching the Sun', surface: 'Rover', earth: 'Watching Earth', capsule: 'Moon flight' };
const kindWord = (i) => (i.kind === 'surface' && i.past ? 'Lander' : KIND_WORD[i.kind] || '') + (i.crewed && i.kind === 'capsule' ? ', crewed' : '');
// the asteroids' colours by risk or by size: [r, g, b, brightness, 2 for a 2 × 2 dot] (canvas: the same in both modes)
const TONES = [[206, 198, 178, 0.42, 1], [209, 169, 86, 0.62, 2], [201, 103, 90, 0.85, 2], [214, 180, 106, 0.7, 1], [242, 227, 179, 0.95, 2]];
// the camera's places and angles (from the two maps this one replaced)
const GO = {
  inner: { center: 'Sun', viewR: 1.7 }, belt: { center: 'Sun', viewR: 3.2 }, jupiter: { center: 'Sun', viewR: 6 },
  neptune: { center: 'Sun', viewR: 34 }, voyagers: { center: 'Sun', viewR: 185 },
  near: { center: 'Earth', viewR: 0.012 }, orbit: { center: 'Earth', viewR: 0.0003 }, moon: { center: 'Moon', viewR: 0.000045 }, mars: { center: 'Mars', viewR: 0.00013 },
};
const ANGLES = { top: 0, tilt: 55, side: 86 };
const START = { tilt: 0, spin: 0, ...GO.inner, panX: 0, panY: 0 };

const DEF = () => ({ onA: true, onS: true, onP: true, sMin: 0, sMax: SIZE_ANY, pass: PASS_ANY, haz: false, risk: false, soon: false,
  week: false, orbits: [...ORBITS], colour: 'risk', ag: AGENCIES.map((a) => a[0]), kinds: KINDS.map((k) => k[0]), crewed: false, past: false, fleet: false,
  pOrbits: true, pNames: true, pLine: false });
let F = DEF();

// ---------------------------------------------------------------- state
const map = new SpaceMap($('map'), { tilt: START.tilt, spin: START.spin, viewR: START.viewR });
map.markStyle = 'dot';
map.far = new Set(['voyager1', 'voyager2', 'newhorizons']);
let soonAll = [];
let craftOk = null, soonOk = null;   // whether the spacecraft and the close passes loaded (null: not yet), for the figures above the map
let rows = [], ast = null, byDes = new Map(), size = null, est = null, moid = null, riskFlag = null, soon = new Map();
let craft = [], counts = { active: 0, past: 0, fleet: 0 }, broken = new Set(), craftUpdated = '';
let selected = null, live = true, playing = false, rp = null, tour = null, famousData = null;
let foundMax = 9999, closeSet = null, closeYear = '';
const mask = { a: null };

// ---------------------------------------------------------------- loading
async function start() {
  if (/^#(week|tonight)$/.test(location.hash) && !shared && !place) {
    $('card').classList.add('cc-week');
    $('card').innerHTML = cardTop('Close passes', 'This week') + '<p class="cc-about">Loading the passes of the next seven days…</p><ol class="sm-week"></ol>';
    $('card').hidden = false;
  }
  let neos;
  try { neos = await getJson(AST_DATA + 'neos.json'); } catch {
    $('loading').innerHTML = '<span>The asteroid data could not be loaded. <button class="linkbtn" type="button" id="retry">Try again</button></span>';
    $('retry').addEventListener('click', () => location.reload());
    return;
  }
  rows = neos.rows;
  ast = new Asteroids(rows);
  ast.update(jdFromMs(Date.now()));
  ast.useWorker(() => map.request());
  map.ast = ast;
  byDes = new Map(rows.map((r, k) => [String(r[COL.pdes]), k]));
  size = new Float32Array(ast.n); est = new Uint8Array(ast.n);
  for (let k = 0; k < ast.n; k++) {
    const d = rows[k][COL.diameter], H = rows[k][COL.H];
    if (d) size[k] = d * 1000; else if (H !== null) { size[k] = diameterM(H, 0.14); est[k] = 1; } else size[k] = NaN;
  }
  mask.a = new Uint8Array(ast.n);
  map.tonePal = TONES;
  workOutMoids();
  await loadCraft(false);
  loadRisk(); const passes = loadSoon(false).catch(() => false); setupYears();
  map.onFrame = afterFrame;
  map.onView = () => { syncButtons(); mapUi.used(); };
  map.onTap = tap;
  map.onHover = hover; map.onLeave = () => { $('tip').hidden = true; };
  await passes;                      // the views and links below may need the passes of the coming days
  update();
  $('loading').hidden = true;
  const legacy = legacyLink();
  if (shared) restore(shared); else if (place) restore(place); else if (legacy) restore(legacy);
  else { setDate(Date.now(), true); syncButtons(); }
  if (!shared && !place) fromHash();
  requestAnimationFrame(tick);
}

// how close each orbit comes to Earth's: worked out in a background thread; the slider waits for it
function workOutMoids() {
  const cols = { a: ast.a, e: ast.e, i: new Float64Array(ast.n), om: new Float64Array(ast.n), w: new Float64Array(ast.n) };
  for (let k = 0; k < ast.n; k++) { cols.i[k] = rows[k][COL.i]; cols.om[k] = rows[k][COL.om]; cols.w[k] = rows[k][COL.w]; }
  const done = (out) => { moid = out; $('pass').disabled = false; update(); };
  $('pass').disabled = true;
  try {
    const w = new Worker(new URL('./moid.js', import.meta.url), { type: 'module' });
    w.onmessage = (ev) => { done(ev.data); w.terminate(); };
    w.onerror = () => { w.terminate(); here(); };
    w.postMessage({ a: Float64Array.from(cols.a), e: Float64Array.from(cols.e), i: cols.i, om: cols.om, w: cols.w });
  } catch { here(); }
  async function here() {                          // no worker: in slices on this thread
    const { moid: one } = await import('./moid.js');
    const out = new Float32Array(ast.n);
    let k = 0;
    const slice = () => { const end = Math.min(ast.n, k + 2000); for (; k < end; k++) out[k] = one(cols.a[k], cols.e[k], cols.i[k], cols.om[k], cols.w[k]); if (k < ast.n) setTimeout(slice, 0); else done(out); };
    slice();
  }
}

// the spacecraft (the spacecraft map's loading, unchanged): again = the reload button
async function loadCraft(again) {
  const [cat, pos, tle, links, past, routes] = await Promise.allSettled([getJson(CRAFT + 'catalogue.json', again), getJson(CRAFT + 'data/positions.json', again),
    getJson(CRAFT + 'data/tle.json', again), getJson(CRAFT + 'data/links.json', again), getJson(CRAFT + 'past.json', again), getJson(CRAFT + 'data/routes.json', again)]);
  if (cat.status !== 'fulfilled' || (pos.status !== 'fulfilled' && tle.status !== 'fulfilled')) {
    if (!craft.length) craftOk = false;
    if (again) return false;
    note('The spacecraft could not be loaded just now; the asteroids and planets work. <button class="linkbtn" type="button" data-retry>Try again</button>');
    return false;
  }
  const P = pos.status === 'fulfilled' ? pos.value : { craft: {} }, T = tle.status === 'fulfilled' ? tle.value : { sats: [] };
  if (links.status === 'fulfilled') broken = new Set(links.value.broken || []);
  const R = routes.status === 'fulfilled' ? routes.value : { craft: {}, now: {} };
  usePlanetData(P);                                 // the planets from Horizons (Dec 5, 2026)
  const all = buildCraft(cat.value, P, T, past.status === 'fulfilled' ? past.value : { craft: [] }, R, satrecOf);
  for (const c of all) c.ag = c.info.agencies.find((a) => MAIN_AGENCY.has(a)) || 'Other';
  craft = all; craftOk = true;
  counts = { active: all.filter((c) => !c.past && !c.info.fleet).length, past: all.filter((c) => c.past).length, fleet: all.filter((c) => c.info.fleet).length };
  map.craft = craft;
  map.colourOf = (c) => AGENCY_RGB[c.ag];
  craftUpdated = [P.updated, T.updated].filter(Boolean).sort().pop() || '';
  if (tle.status !== 'fulfilled') note('The satellites in Earth orbit could not be loaded just now; the rest of the map works.');
  else if (pos.status !== 'fulfilled') note('The deep-space positions could not be loaded just now; the satellites in Earth orbit work.');
  buildCraftFilters();
  if (again && selected && selected.kind === 'craft' && !map.byKey(selected.key)) unselect();
  return tle.status === 'fulfilled' && pos.status === 'fulfilled';
}
function note(html) {
  const s = $('state'); s.innerHTML = html; s.hidden = false;
  const b = s.querySelector('[data-retry]');
  if (b) b.addEventListener('click', async () => { s.hidden = true; if (await loadCraft(true)) update(); });
  else setTimeout(() => { s.hidden = true; }, 8000);
}

// the impact-risk lists (ESA and NASA): loaded once the map is up; without them the map works as before
let riskLoad = null;
function loadRisk() {
  riskLoad = riskLoad || riskDesignations(AST_DATA).then((des) => {
    if (!des) { riskLoad = null; $('nRisk').textContent = 'unavailable'; return false; }
    riskFlag = new Uint8Array(ast.n);
    map.riskSet = new Set();
    des.forEach((d) => { const k = byDes.get(d); if (k !== undefined) { riskFlag[k] = 1; map.riskSet.add(k); } });
    update();
    return true;
  });
  return riskLoad;
}
// passing Earth within 10 Moon distances in the next 30 days (this year's and, near its end, next year's passes)
async function loadSoon(fresh) {
  const now = Date.now(), y = new Date(now).getUTCFullYear(), years = [y];
  if (new Date(now + 30 * DAY).getUTCFullYear() > y) years.push(y + 1);
  const got = await Promise.all(years.map((yy) => getJson(`${AST_DATA}${yy}.json`, fresh).catch(() => null)));
  if (got.every((g) => !g)) { if (!soonAll.length) { soonOk = false; update(); } return false; }
  const next = new Map(), all = [];
  for (const g of got) for (const r of g ? g.rows : []) {
    if (r[1] < now || r[1] > now + 30 * DAY) continue;
    const k = byDes.get(String(r[5]));
    all.push({ k: k === undefined ? -1 : k, name: r[0].replace(/^\((.*)\)$/, '$1'), des: String(r[5]), t: r[1], ld: r[2], h: r[3] });
    if (k !== undefined && (!next.has(k) || next.get(k).t > r[1])) next.set(k, { t: r[1], ld: r[2] });
  }
  soon = next; soonAll = all.sort((a, b) => a.t - b.t); soonOk = got.every(Boolean);   // a year's file missing: the figures say so
  map.highlight = new Set(soon.keys());
  update();
  return true;
}

// ---------------------------------------------------------------- the filters
const sizeTxt = (m) => (m >= 1000 ? fmt(m / 1000, m % 1000 ? 1 : 0) + ' km' : fmt(m) + ' m');
const passTxt = (ld) => (ld < 1 ? `${ld} Moon distance` : `${fmt(ld)} Moon distance${ld === 1 ? '' : 's'}`);
function astShown(k) {
  if (ast.found[k] > foundMax) return false;
  if (closeSet && !closeSet.has(k)) return false;
  return astPasses(k);
}
// the asteroid filters alone (not the years), for the counts beside the checks
function astPasses(k, skip) {
  if (!F.orbits.includes(CLASS_CODES[ast.cls[k]])) return false;     // ast.cls: the renderer's order of CLASSES
  const s = size[k];
  if (F.sMin > 0 && !(s >= SIZES[F.sMin])) return false;
  if (F.sMax < SIZE_ANY && !(s <= SIZES[F.sMax])) return false;
  if (F.pass < PASS_ANY && moid && !(moid[k] * AU_KM / LD_KM <= PASSES[F.pass])) return false;
  if (F.haz && skip !== 'haz' && !ast.haz[k]) return false;
  if (F.risk && skip !== 'risk' && !(riskFlag && riskFlag[k])) return false;
  if (F.soon && skip !== 'soon' && !soon.has(k)) return false;
  if (F.week && !(soon.has(k) && soon.get(k).t <= Date.now() + 7 * DAY)) return false;
  return true;
}
// satellites in Earth orbit are worked out from orbital elements of the last few days (CelesTrak), which describe
// the orbit only for a few weeks: further from today they are left off
const SAT_DAYS = 30;
let satsOk = true;
function craftShown(c) {
  const i = c.info;
  if (c.rec && !satsOk) return false;
  if (!(c.past ? F.past : i.fleet ? F.fleet : true)) return false;
  if (!F.ag.some((a) => (a === 'Other' ? i.agencies.some((x) => !MAIN_AGENCY.has(x)) : i.agencies.includes(a)))) return false;
  if (!F.kinds.includes(i.kind)) return false;
  if (F.crewed && !i.crewed) return false;
  return true;
}
function buildCraftFilters() {
  const kinds = new Set(craft.map((c) => c.info.kind));
  $('agencies').innerHTML = AGENCIES.map(([a, slug]) => `<button class="fp-opt" type="button" data-ag="${a}" aria-pressed="${F.ag.includes(a)}"><span class="k ag-${slug}" aria-hidden="true"></span>${a === 'Other' ? 'Others' : a}</button>`).join('');
  $('kinds').innerHTML = KINDS.filter(([k]) => kinds.has(k)).map(([k, l]) => `<button class="fp-opt" type="button" data-kind="${k}" aria-pressed="${F.kinds.includes(k)}">${l}</button>`).join('');
  $('nCrewed').textContent = fmt(craft.filter((c) => c.info.crewed && !c.past).length);
  $('nPast').textContent = fmt(counts.past); $('nFleet').textContent = fmt(counts.fleet);
}
// every control from the state F, the chips, the masks, the counts and the list; then a frame
function update() {
  paintControls();
  if (!ast) { chips(); return; }
  // the asteroids
  let nA = 0;
  const m = mask.a;
  for (let k = 0; k < ast.n; k++) { const on = astShown(k) ? 1 : 0; m[k] = on; nA += on; }
  map.mask = m; map.astOn = F.onA; map.foundMax = foundMax;
  map.only = null;
  if (F.colour === 'class') { map.colorBy = 'class'; map.riskMark = true; }
  else {
    const t = map.tone && map.tone.length === ast.n ? map.tone : new Uint8Array(ast.n);
    for (let k = 0; k < ast.n; k++) t[k] = F.colour === 'size' ? (size[k] >= 1000 ? 4 : size[k] >= 140 ? 3 : 0) : riskFlag && riskFlag[k] ? 2 : ast.haz[k] ? 1 : 0;
    map.tone = t; map.colorBy = 'tone'; map.riskMark = false;
  }
  // the counts beside the checks: how many each would leave, given the other filters
  let nH = 0, nR = 0, nS = 0;
  for (let k = 0; k < ast.n; k++) {
    if (ast.haz[k] && astPasses(k, 'haz')) nH++;
    if (riskFlag && riskFlag[k] && astPasses(k, 'risk')) nR++;
    if (soon.has(k) && astPasses(k, 'soon')) nS++;
  }
  $('nHaz').textContent = fmt(nH); if (riskFlag) $('nRisk').textContent = fmt(nR); $('nSoon').textContent = fmt(nS);
  // the spacecraft
  const shown = craft.filter(craftShown);
  map.shown = new Set(shown.map((c) => c.key)); map.craftOn = F.onS;
  // the planets
  map.planets = F.onP ? ['Mercury', 'Venus', 'Earth', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune'] : [];
  map.orbitsOn = F.pOrbits; map.names = F.pNames;
  // of how many: the active spacecraft, with the past missions and the fleet when they are switched on
  const nS2 = shown.length, allCraft = counts.active + (F.past ? counts.past : 0) + (F.fleet ? counts.fleet : 0);
  $('cA').textContent = F.onA ? `${fmt(nA)} of ${fmt(ast.n)} shown` : 'Hidden';
  $('cS').textContent = !craft.length ? 'Not loaded' : F.onS ? `${fmt(nS2)} of ${fmt(allCraft)} shown` : 'Hidden';
  $('fShown').textContent = fmt((F.onA ? nA : 0) + (F.onS ? nS2 : 0)); $('fAll').textContent = fmt(ast.n + allCraft);
  $('mCount').textContent = `${F.onA ? fmt(nA) : 'No'} asteroids and comets · ${F.onS ? fmt(nS2) : 'no'} spacecraft`;
  chips(); key(); craftList(shown); belowMap();
  map.request();
}
function paintControls() {
  $('onA').checked = F.onA; $('onS').checked = F.onS; $('onP').checked = F.onP;
  $('gA').classList.toggle('off', !F.onA); $('gS').classList.toggle('off', !F.onS); $('gP').classList.toggle('off', !F.onP);
  $('sizeMin').value = F.sMin; $('sizeMax').value = F.sMax; $('pass').value = F.pass;
  $('fHaz').checked = F.haz; $('fRisk').checked = F.risk; $('fSoon').checked = F.soon;
  $('fCrewed').checked = F.crewed; $('fPast').checked = F.past; $('fFleet').checked = F.fleet;
  $('pOrbits').checked = F.pOrbits; $('pNames').checked = F.pNames; $('pLine').checked = F.pLine;
  $$('#orbits [data-o]').forEach((b) => b.setAttribute('aria-pressed', F.orbits.includes(b.dataset.o)));
  $$('#agencies [data-ag]').forEach((b) => b.setAttribute('aria-pressed', F.ag.includes(b.dataset.ag)));
  $$('#kinds [data-kind]').forEach((b) => b.setAttribute('aria-pressed', F.kinds.includes(b.dataset.kind)));
  $$('#colourBy [data-c]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.c === F.colour));
  const lo = F.sMin / SIZE_ANY * 100, hi = F.sMax / SIZE_ANY * 100;
  Object.assign($('sizeFill').style, { left: lo + '%', width: (hi - lo) + '%' });
  $('oSize').textContent = sizeLabel();
  $('passFill').style.width = F.pass / PASS_ANY * 100 + '%';
  $('oPass').textContent = !moid ? 'Working it out…' : passLabel();
}
const sizeLabel = () => (F.sMin === 0 && F.sMax === SIZE_ANY ? 'Any size' : F.sMax === SIZE_ANY ? 'From ' + sizeTxt(SIZES[F.sMin])
  : F.sMin === 0 ? 'Up to ' + sizeTxt(SIZES[F.sMax]) : `${sizeTxt(SIZES[F.sMin])} to ${sizeTxt(SIZES[F.sMax])}`);
const passLabel = () => (F.pass === PASS_ANY ? 'Any distance' : 'Within ' + passTxt(PASSES[F.pass]));
// the slider's labels, placed under their steps
function ticks(id, marks) {
  $(id).innerHTML = marks.map(([at, t]) => `<span>${t}</span>`).join('');
  [...$(id).children].forEach((s, j) => { s.style.left = marks[j][0] * 100 + '%'; });
}
ticks('sizeTicks', [[0, '10 m'], [3 / SIZE_ANY, '100 m'], [7 / SIZE_ANY, '1 km'], [1, '10 km +']]);
ticks('passTicks', [[0, '0.1'], [3 / PASS_ANY, '1 Moon distance'], [6 / PASS_ANY, '10'], [1, 'Any']]);

// the chips under the map: every filter that is on, each with × to take it off
function chips() {
  const c = [];
  if (!F.onA) c.push(['Asteroids hidden', () => { F.onA = true; }]);
  else {
    if (F.sMin !== 0 || F.sMax !== SIZE_ANY) c.push([sizeLabel(), () => { F.sMin = 0; F.sMax = SIZE_ANY; }]);
    if (F.pass !== PASS_ANY) c.push([passLabel() + ' of Earth\'s orbit', () => { F.pass = PASS_ANY; }]);
    if (F.haz) c.push(['Potentially hazardous', () => { F.haz = false; }]);
    if (F.risk) c.push(['On a risk list', () => { F.risk = false; }]);
    if (F.soon) c.push(['Passing in the next 30 days', () => { F.soon = false; }]);
    if (F.week) c.push(['Passing this week', () => { F.week = false; }]);
    if (F.orbits.length < ORBITS.length) c.push([F.orbits.length ? 'Orbits: ' + F.orbits.map((o) => ORBIT_NAME[o]).join(', ') : 'No orbit type', () => { F.orbits = [...ORBITS]; }]);
    if (foundMax < 9999) c.push([`Found by ${foundMax}`, () => { $('foundBy').value = $('foundBy').max; $('foundBy').dispatchEvent(new Event('input')); }]);
    if (closeSet) c.push([`Near Earth in ${closeYear}`, () => { $('closeIn').value = ''; $('closeIn').dispatchEvent(new Event('change')); }]);
  }
  if (!F.onS) c.push(['Spacecraft hidden', () => { F.onS = true; }]);
  else {
    if (F.ag.length < AGENCIES.length) c.push([F.ag.length ? F.ag.map((a) => (a === 'Other' ? 'other agencies' : a)).join(', ') : 'No agency', () => { F.ag = AGENCIES.map((a) => a[0]); }]);
    const allKinds = new Set(craft.map((x) => x.info.kind));
    if ([...allKinds].some((k) => !F.kinds.includes(k))) c.push([F.kinds.some((k) => allKinds.has(k)) ? KINDS.filter(([k]) => F.kinds.includes(k) && allKinds.has(k)).map(([, l]) => l).join(', ') : 'No kind', () => { F.kinds = KINDS.map((k) => k[0]); }]);
    if (F.crewed) c.push(['Crewed only', () => { F.crewed = false; }]);
    if (F.past) c.push(['With past missions', () => { F.past = false; }]);
    if (F.fleet) c.push(['With the Earth-orbit fleet', () => { F.fleet = false; }]);
  }
  if (!F.onP) c.push(['Planets hidden', () => { F.onP = true; }]);
  const row = $('chips');
  row.innerHTML = c.length ? c.map(([t], k) => `<button type="button" class="fp-chip" data-k="${k}" aria-label="Remove the filter: ${esc(t)}">${esc(t)}<span class="fp-x2" aria-hidden="true">×</span></button>`).join('') : '<span>No filters: everything is shown.</span>';
  row.querySelectorAll('button[data-k]').forEach((b) => b.addEventListener('click', () => { c[Number(b.dataset.k)][1](); markView(null); update(); }));
  $('nActive').textContent = c.length;
  $('reset').disabled = !c.length;
}
// the key under the map, for the colours shown
function key() {
  const k = [];
  if (F.onA) {
    if (F.colour === 'risk') k.push(['t-risk', 'On a risk list'], ['t-haz', 'Potentially hazardous'], ['t-base', 'Other asteroids and comets']);
    else if (F.colour === 'size') k.push(['t-km', 'Over 1 km'], ['t-140', 'Over 140 m'], ['t-base', 'Smaller, or size not known']);
    else for (const o of ORBITS) k.push(['c-' + o, ORBIT_NAME[o] === 'comets' ? 'Comets' : ORBIT_NAME[o]]);
    k.push(['ring', 'Passing within 10 Moon distances in 30 days']);
    if (foundMax < 9999) k.push(['t-fresh', `Found in ${foundMax}`]);
  }
  if (F.onS) { for (const [a, slug] of AGENCIES) if (F.ag.includes(a)) k.push(['dia ag-' + slug, a === 'Other' ? 'Other agencies' : a]); if (F.past) k.push(['dia ag-past', 'Past missions']); }
  $('key').innerHTML = k.map(([c, t]) => `<span><i class="k ${c}" aria-hidden="true"></i>${esc(t)}</span>`).join('');
}
// the spacecraft shown, nearest to Earth first
function craftList(shown) {
  const E = map.earthAt(map.jd);
  const listed = shown.map((c) => { const p = map.pos(c); return { c, d: p ? Math.hypot(p[0] - E[0], p[1] - E[1], p[2] - E[2]) : Infinity }; }).sort((a, b) => a.d - b.d);
  $('listN').textContent = `${shown.length} · nearest first`;
  $('craftList').innerHTML = listed.length ? listed.map(({ c, d }) => `<button type="button" class="sc-row${c.past ? ' is-past' : ''}" data-key="${c.key}" aria-pressed="${!!(selected && selected.key === c.key)}">
    <span class="n"><i class="k dia ag-${c.past ? 'past' : AGENCIES.find((a) => a[0] === c.ag)[1]}" aria-hidden="true"></i>${esc(c.info.name)}${c.past ? '<small>past</small>' : ''}</span><span class="d">${esc(c.past ? pastYears(c.info) : distWord(c, d))}</span>
    <span class="a">${esc(c.info.agencies.join(' · '))}${c.info.where && !c.past ? ' · ' + esc(c.info.where) : c.past ? ' · ' + esc(c.info.end_word) : ''}</span></button>`).join('')
    : '<p class="fp-note">No spacecraft match these filters.</p>';
}
const pastYears = (i) => (i.launch.slice(0, 4) === i.ended.slice(0, 4) ? i.launch.slice(0, 4) : `${i.launch.slice(0, 4)}–${i.ended.slice(0, 4)}`);
function distWord(c, dAu) {
  if (!Number.isFinite(dAu)) return '';
  if (c.parent === 'Earth' && c.rec) { const r = relAt(c, map.jd); return r ? `${fmt(Math.hypot(...r) * AU_KM - R_EARTH)} km up` : ''; }
  if (c.parent === 'Mars') return c.info.kind === 'surface' ? 'on Mars' : 'at Mars';
  if (c.parent === 'Moon') return 'at the Moon';
  if (c.parent === 'Jupiter') return 'at Jupiter';
  const km = dAu * AU_KM;
  return km < 1e7 ? `${fmt(km / 1e6, 1)} million km` : `${dAu >= 10 ? fmt(dAu) : fmt(dAu, dAu < 1 ? 2 : 1)} au`;
}
$('craftList').addEventListener('click', (e) => { const b = e.target.closest('[data-key]'); if (b) selectCraft(b.dataset.key, true); });

// ---------------------------------------------------------------- the filter controls
const VIEWS = {
  all: () => { F = DEF(); },
  haz: () => { F = DEF(); F.haz = true; F.onS = false; },
  soon: () => { F = DEF(); F.soon = true; F.onS = false; },
  missions: () => { F = DEF(); F.onA = false; openGroup('bS'); },
  big: () => { F = DEF(); F.sMin = SIZES.indexOf(1000); F.onS = false; },
  week: () => { F = DEF(); F.week = true; F.onS = false; },
};
const markView = (v) => $$('#views [data-view]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.view === v)));
$$('#views [data-view]').forEach((b) => b.addEventListener('click', () => { if (b.dataset.view === 'week') { showWeek(); return; } VIEWS[b.dataset.view](); markView(b.dataset.view); update(); }));
const changed = () => { markView(null); update(); };
const onChange = (id, f) => $(id).addEventListener('change', (e) => { f(e.target.checked); changed(); });
onChange('onA', (v) => { F.onA = v; }); onChange('onS', (v) => { F.onS = v; }); onChange('onP', (v) => { F.onP = v; });
onChange('fHaz', (v) => { F.haz = v; }); onChange('fRisk', (v) => { F.risk = v; }); onChange('fSoon', (v) => { F.soon = v; });
onChange('fCrewed', (v) => { F.crewed = v; }); onChange('fPast', (v) => { F.past = v; }); onChange('fFleet', (v) => { F.fleet = v; });
onChange('pOrbits', (v) => { F.pOrbits = v; }); onChange('pNames', (v) => { F.pNames = v; }); onChange('pLine', (v) => { F.pLine = v; });
$('sizeMin').addEventListener('input', (e) => { F.sMin = Math.min(Number(e.target.value), F.sMax - 1); changed(); });
$('sizeMax').addEventListener('input', (e) => { F.sMax = Math.max(Number(e.target.value), F.sMin + 1); changed(); });
$('pass').addEventListener('input', (e) => { F.pass = Number(e.target.value); changed(); });
const toggleIn = (arr, v) => (arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);
$('orbits').addEventListener('click', (e) => { const b = e.target.closest('[data-o]'); if (b) { F.orbits = toggleIn(F.orbits, b.dataset.o); changed(); } });
$('agencies').addEventListener('click', (e) => { const b = e.target.closest('[data-ag]'); if (b) { F.ag = toggleIn(F.ag, b.dataset.ag); changed(); } });
$('kinds').addEventListener('click', (e) => { const b = e.target.closest('[data-kind]'); if (b) { F.kinds = toggleIn(F.kinds, b.dataset.kind); changed(); } });
$('colourBy').addEventListener('click', (e) => { const b = e.target.closest('[data-c]'); if (b) { F.colour = b.dataset.c; update(); } });
// one group open at a time, so the column stays about as tall as the map
function openGroup(id, open = true) {
  $$('.fp-more').forEach((b) => { const on = b.getAttribute('aria-controls') === id && open; b.setAttribute('aria-expanded', String(on)); $(b.getAttribute('aria-controls')).hidden = !on; });
}
$$('.fp-more').forEach((b) => b.addEventListener('click', () => openGroup(b.getAttribute('aria-controls'), b.getAttribute('aria-expanded') !== 'true')));
$('reset').addEventListener('click', () => {
  F = DEF(); markView('all');
  if (foundMax < 9999) { $('foundBy').value = $('foundBy').max; showFound($('foundBy').max, true); }
  if (closeSet) { $('closeIn').value = ''; closeSet = null; closeYear = ''; $('closeNote').textContent = CLOSE_NOTE; }
  update();
});
// phones: the filters as a sheet
const sheet = $('sheet');
function openSheet(on) {
  sheet.classList.toggle('open', on); $('openSheet').setAttribute('aria-expanded', String(on));
  if (on) $('closeSheet').focus(); else $('openSheet').focus();
}
$('openSheet').addEventListener('click', () => openSheet(true));
$('closeSheet').addEventListener('click', () => openSheet(false));
$('sheetBg').addEventListener('click', () => openSheet(false));
addEventListener('keydown', (e) => { if (e.key === 'Escape' && sheet.classList.contains('open')) openSheet(false); });

// found by the end of a year, and the passes near Earth in one year (from the asteroid map)
const CLOSE_NOTE = 'Pick a year to see only the asteroids that passed within 10 Moon distances of Earth that year.';
let watching = null, byYear = null;
function showFound(y, user) {
  const now = Number($('foundBy').max);
  y = Number(y);
  foundMax = y >= now ? 9999 : y;
  $('foundYear').textContent = y;
  if (!byYear) { byYear = new Map(); rows.forEach((r) => { const yy = r[COL.found]; if (yy) byYear.set(yy, (byYear.get(yy) || 0) + 1); }); }
  let known = 0; for (const [yy, c] of byYear) if (yy <= y) known += c;
  const that = byYear.get(y) || 0;
  $('foundNote').textContent = y >= now ? 'Every known asteroid (comets are always shown). Move the slider back in time, or press Watch.'
    : `${fmt(known)} known by the end of ${y}${that ? `; the ${fmt(that)} found in ${y} shine white` : ''}.${y < 1990 ? ' Before the 1990s few were known: telescope surveys had not yet started searching the sky every night.' : ''}`;
  if (user) stopWatch();
  update();
}
function setupYears() {
  const now = new Date().getUTCFullYear(), slider = $('foundBy');
  slider.max = now; slider.value = now;
  slider.addEventListener('input', () => { markView(null); showFound(slider.value, true); });
  $('watch').addEventListener('click', () => {
    if (watching) { stopWatch(); return; }
    let y = Number(slider.value) >= now ? 1960 : Number(slider.value);
    $('watch').setAttribute('aria-pressed', 'true'); $('watch').textContent = '❚❚ Pause';
    watching = setInterval(() => { y += 1; slider.value = y; showFound(y, false); if (y >= now) stopWatch(); }, reduce ? 900 : 380);
    showFound(y, false);
  });
  getJson(AST_DATA + 'years.json').then((ix) => {
    $('closeIn').innerHTML = '<option value="">Any year</option>' + ix.years.slice().reverse().map((y) => `<option value="${y.year}">${y.year} · ${fmt(y.counts['10'])} passes</option>`).join('');
    if (pendingClose && [...$('closeIn').options].some((o) => o.value === pendingClose)) { $('closeIn').value = pendingClose; $('closeIn').dispatchEvent(new Event('change')); }
    pendingClose = null;
  }).catch(() => {});
  $('closeIn').addEventListener('change', async (e) => {
    const y = e.target.value;
    markView(null);
    if (!y) { closeSet = null; closeYear = ''; $('closeNote').textContent = CLOSE_NOTE; update(); return; }
    $('closeNote').textContent = 'Loading…';
    try {
      const d = await getJson(`${AST_DATA}${y}.json`);
      const set = new Set(); d.rows.forEach((r) => { const k = byDes.get(String(r[5])); if (k !== undefined) set.add(k); });
      closeSet = set; closeYear = y;
      $('closeNote').textContent = `${fmt(set.size)} asteroids passed within 10 Moon distances of Earth in ${y}, shown where they are on the date above.`;
    } catch { $('closeNote').textContent = 'That year could not be loaded. Try again.'; }
    update();
  });
}
let pendingClose = null;
function stopWatch() { if (watching) clearInterval(watching); watching = null; $('watch').setAttribute('aria-pressed', 'false'); $('watch').textContent = '▶ Watch the discoveries'; }

// ---------------------------------------------------------------- time
let shownDay = null;
function setDate(ms, isLive = false) {
  live = isLive;
  ms = Math.max(MIN_MS, Math.min(MAX_MS, ms));
  map.setDate(jdFromMs(ms));
  const now = Date.now(), dd = Math.round((ms - now) / DAY);
  const small = live ? `Live · ${new Date(ms).toISOString().slice(11, 16)} UTC` : Math.abs(ms - now) < DAY / 2 ? 'Today' : `${fmt(Math.abs(dd))} day${Math.abs(dd) === 1 ? '' : 's'} ${dd > 0 ? 'from now' : 'ago'}`;
  $('when').innerHTML = `${longDate(ms)}<small${live ? ' class="live"' : ''}>${small}</small>`;
  $('date').value = Math.max(-730, Math.min(730, dd));
  const p = (Number($('date').value) + 730) / 1460 * 100;
  Object.assign($('dateFill').style, { left: Math.min(50, p) + '%', width: Math.abs(p - 50) + '%' });
  const ok = Math.abs(ms - now) <= SAT_DAYS * DAY;
  if (ok !== satsOk) { satsOk = ok; if (ast) update(); }
  const day = Math.floor(ms / DAY);
  if (day !== shownDay) { shownDay = day; $('mDate').textContent = longDate(ms); $('dateIn').value = new Date(ms).toISOString().slice(0, 10); }
}
const nowMs = () => msFromJd(map.jd);
function stop() {
  if (playing) { map.quick = false; if (map.ast) map.ast.jd = null; map.request(); }
  playing = false;
  $('play').setAttribute('aria-pressed', 'false'); $('play').setAttribute('aria-label', 'Play time forward');
  $('playIcon').innerHTML = '<path d="M5 3v10l8-5z" fill="currentColor"/>';
}
function play() {
  if (rp) stopReplay(true);
  playing = true; live = false; map.quick = true; last = 0;
  $('play').setAttribute('aria-pressed', 'true'); $('play').setAttribute('aria-label', 'Pause');
  $('playIcon').innerHTML = '<path d="M5 3h2v10H5zM9 3h2v10H9z" fill="currentColor"/>';
}
$('play').addEventListener('click', () => (playing ? stop() : play()));
$('back30').addEventListener('click', () => { stop(); setDate(nowMs() - 30 * DAY); });
$('fwd30').addEventListener('click', () => { stop(); setDate(nowMs() + 30 * DAY); });
$('today').addEventListener('click', () => { stop(); if (rp) stopReplay(true); setDate(Date.now(), true); });
$('date').addEventListener('input', (e) => { stop(); const d = Number(e.target.value); setDate(d === 0 ? Date.now() : Date.now() + d * DAY, d === 0); });
$('dateIn').addEventListener('change', (e) => { const ms = Date.parse(e.target.value + 'T00:00:00Z'); if (!isNaN(ms)) { stop(); setDate(ms); } });
document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });
// one loop for everything that moves: playing, a route replay, the live clock (satellites close to Earth move visibly)
let last = 0, lastSlow = 0, lastUi = 0;
function tick(t) {
  const dt = last ? Math.min(0.1, (t - last) / 1000) : 0; last = t;
  let moved = false;
  if (rp) {
    if (rp.playing) { map.jd = Math.min(rp.jd1, map.jd + rp.rate * dt); moved = true; if (map.jd >= rp.jd1) { rp.playing = false; rpMarks(); } }
  } else if (playing) {
    const cur = nowMs(), next = cur + dt * Number($('speed').value) * DAY;
    if (next >= MAX_MS) { setDate(MAX_MS); stop(); }
    else if (tour && !tour.paused && cur < tour.tMs && next >= tour.tMs) { tour.paused = true; setDate(tour.tMs); stop(); banner('Closest approach'); showCard(true); }
    else setDate(next);
    moved = true;
  } else if (live && !document.hidden) {
    if (map.viewR < 0.002 || (map.center && map.center.craft) || t - lastSlow > 20000) { lastSlow = t; setDate(Date.now(), true); moved = true; }
  }
  if (moved && t - lastUi > 500) { lastUi = t; if (rp) rpText(); if (selected) showCard(false); }
  requestAnimationFrame(tick);
}

// ---------------------------------------------------------------- the camera: places, angles, panning
function syncButtons() {
  $$('[data-a]').forEach((b) => b.setAttribute('aria-pressed', String(Math.abs(wrap180(map.tilt - ANGLES[b.dataset.a])) < 1)));
  $$('[data-go]').forEach((b) => { const g = GO[b.dataset.go]; b.setAttribute('aria-pressed', String(map.center === g.center && Math.abs(Math.log(map.viewR / g.viewR)) < 0.05 && !map.panX && !map.panY)); });
  const off = Math.hypot(map.panX, map.panY) > map.viewR * 0.02;
  $('recentre').hidden = !off;
  $('panBtn').setAttribute('aria-pressed', String(map.panMode));
  $('map').classList.toggle('panmode', map.panMode);
}
function animateTo(target, ms = 600) {
  if (reduce) { map.setView(target); syncButtons(); return; }
  const from = { tilt: map.tilt, spin: map.spin, viewR: map.viewR, panX: map.panX, panY: map.panY }, t0 = performance.now();
  const step = (t) => {
    const f = Math.min(1, (t - t0) / ms), e = f < 0.5 ? 2 * f * f : 1 - (-2 * f + 2) ** 2 / 2, v = {};
    if (target.tilt !== undefined) v.tilt = from.tilt + wrap180(target.tilt - from.tilt) * e;
    if (target.spin !== undefined) v.spin = from.spin + wrap180(target.spin - from.spin) * e;
    if (target.viewR !== undefined) v.viewR = Math.exp(Math.log(from.viewR) + (Math.log(target.viewR) - Math.log(from.viewR)) * e);
    if (target.panX !== undefined) { v.panX = from.panX + (target.panX - from.panX) * e; v.panY = from.panY + (target.panY - from.panY) * e; }
    map.setView(v);
    if (f < 1) requestAnimationFrame(step); else syncButtons();
  };
  requestAnimationFrame(step);
}
function goTo(name) {
  const g = GO[name];
  if (map.center !== g.center) { map.setView({ center: g.center, viewR: g.viewR, panX: 0, panY: 0 }); syncButtons(); }
  else animateTo({ viewR: g.viewR, panX: 0, panY: 0 }, 900);
}
$$('[data-go]').forEach((b) => b.addEventListener('click', () => goTo(b.dataset.go)));
$$('[data-a]').forEach((b) => b.addEventListener('click', () => animateTo({ tilt: ANGLES[b.dataset.a] })));
function centre(c) { map.setView({ center: c, panX: 0, panY: 0 }); syncButtons(); }
$('panBtn').addEventListener('click', () => { map.panMode = !map.panMode; syncButtons(); mapUi.used(); });
$('recentre').addEventListener('click', () => { animateTo({ panX: 0, panY: 0 }, 500); });
const mapUi = mapFrame($('frame'), {
  zoomIn: () => animateTo({ viewR: map.viewR / 1.8 }, 300),
  zoomOut: () => animateTo({ viewR: map.viewR * 1.8 }, 300),
  reset: () => { map.setView({ center: 'Sun' }); animateTo({ tilt: START.tilt, spin: START.spin, viewR: START.viewR, panX: 0, panY: 0 }, 700); },
  pan: (dx, dy) => { map.panX += dx * 0.2 * map.viewR; map.panY -= dy * 0.2 * map.viewR; map.request(); syncButtons(); mapUi.used(); },
  resize: () => map.resize(),
  extra: [$('recentre'), $('measureBtn'), $('panBtn')],
  hint: 'Drag to turn · right-drag or ✥ to move · scroll or pinch to zoom · tap anything',
  keys: false,
});
$('recentre').classList.add('wide');

// after each frame: the scale bar, and the line from Earth to what is picked
function afterFrame(m) {
  const pxPerAu = (Math.min(m.cv.width, m.cv.height) / 2 - 10 * m.dpr) / m.viewR / m.dpr;
  const steps = [0.00002, 0.00005, 0.0001, 0.0002, LD_AU / 2, LD_AU, 2 * LD_AU, 5 * LD_AU, 10 * LD_AU, 0.05, 0.1, 0.25, 0.5, 1, 2, 5, 10, 20, 50, 100];
  const u = steps.find((v) => v * pxPerAu >= 70) || 100;
  $('scaleBar').style.width = Math.round(u * pxPerAu) + 'px';
  const nLd = Math.round(u / LD_AU);
  $('scaleLbl').textContent = u < LD_AU * 0.9 ? `${fmt(u * AU_KM)} km` : u < 0.05 ? `${fmt(nLd)} Moon distance${nLd === 1 ? '' : 's'}` : `${u} au · ${fmt(u * 149.6, u < 1 ? 1 : 0)} million km`;
  if (measure.a && m.proj) drawMeasure(m);
  if (F.pLine && selected && m.proj) {
    const p = selPos(), e = m.earthAt(m.jd);
    if (p) {
      const a = m.proj(e[0], e[1], e[2]), b = m.proj(p[0], p[1], p[2]), ctx = m.ctx;
      ctx.save(); ctx.strokeStyle = 'rgba(138,169,201,.75)'; ctx.lineWidth = 1.2 * m.dpr; ctx.setLineDash([3 * m.dpr, 4 * m.dpr]);
      ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); ctx.restore();
    }
  }
}

// ---------------------------------------------------------------- picking: tap, hover, find
function tap(e) {
  const b = map.pick(e.clientX, e.clientY, 14);
  if (!b) return;
  if (measure.on && b.kind !== 'cluster') { measurePick(b); return; }
  if (b.kind === 'cluster') { goTo(b.group === 'Mars' ? 'mars' : map.viewR > 0.05 ? 'near' : 'orbit'); return; }
  if (b.kind === 'craft') selectCraft(b.key, false);
  else if (b.kind === 'asteroid') select({ kind: 'asteroid', k: b.k });
  else if (b.kind === 'planet') select({ kind: 'planet', name: b.name });
  else if (b.kind === 'moon') select({ kind: 'moon', name: 'The Moon' });
  mapUi.used();
}
let hoverRaf = null;
function hover(e) {
  if (e.pointerType !== 'mouse' || hoverRaf) return;
  hoverRaf = requestAnimationFrame(() => {
    hoverRaf = null;
    const b = map.pick(e.clientX, e.clientY, 9), tip = $('tip');
    if (!b) { tip.hidden = true; return; }
    let html = `<b>${esc(b.name)}</b>`;
    if (b.kind === 'asteroid') {
      const r = rows[b.k], comet = COMET_CODES.has(r[COL.cls]);
      html += `<br>${comet ? 'Comet' : `${est[b.k] ? 'about ' : ''}${Number.isFinite(size[b.k]) ? sizeTxt(Math.round(size[b.k])) : 'size not known'}`}${ast.haz[b.k] ? ' · potentially hazardous' : ''}`;
    } else if (b.kind === 'craft') { const c = map.byKey(b.key); if (c) html += `<br>${esc(c.info.agencies.slice(0, 2).join(' · '))}${c.past ? ' · past' : ''}`; }
    html += '<br><span class="note">tap for details</span>';
    tip.innerHTML = html; tip.hidden = false;
    tip.style.left = Math.min(e.clientX + 14, innerWidth - tip.offsetWidth - 8) + 'px'; tip.style.top = e.clientY + 14 + 'px';
  });
}
const PLANETS = ['Mercury', 'Venus', 'Earth', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune'];
let hits = [], hitIdx = -1;
$('find').addEventListener('input', () => {
  const q = $('find').value.trim(), ql = q.toLowerCase(), list = $('findList');
  hits = [];
  if (q) {
    for (const p of PLANETS) if (p.toLowerCase().startsWith(ql)) hits.push({ kind: 'planet', name: p, label: p, note: 'Planet' });
    if ('the moon'.startsWith(ql) || 'moon'.startsWith(ql)) hits.push({ kind: 'moon', name: 'The Moon', label: 'The Moon', note: 'Moon' });
    for (const c of craft) if (`${c.info.name} ${c.info.full || ''} ${c.info.agencies.join(' ')}`.toLowerCase().includes(ql)) hits.push({ kind: 'craft', key: c.key, label: c.info.name, note: c.past ? 'Past mission' : 'Spacecraft' });
    hits = hits.slice(0, 5);
    if (ast) for (const k of searchNames(rows, q, 8 - hits.length)) hits.push({ kind: 'asteroid', k, label: rows[k][COL.name].trim(), note: COMET_CODES.has(rows[k][COL.cls]) ? 'Comet' : ast.haz[k] ? 'Hazardous asteroid' : 'Asteroid' });
  }
  hitIdx = -1;
  list.innerHTML = hits.map((h, i) => `<li role="option" id="hit${i}" data-i="${i}">${esc(h.label)}<small>${esc(h.note)}</small></li>`).join('') || (q ? '<li class="none">Nothing by that name</li>' : '');
  list.hidden = !q;
  $('find').setAttribute('aria-expanded', String(!!q));
});
$('find').addEventListener('keydown', (e) => {
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault(); if (!hits.length) return;
    hitIdx = (hitIdx + (e.key === 'ArrowDown' ? 1 : -1) + hits.length) % hits.length;
    $$('#findList li').forEach((li, i) => li.setAttribute('aria-selected', String(i === hitIdx)));
    $('find').setAttribute('aria-activedescendant', 'hit' + hitIdx);
  } else if (e.key === 'Enter' && hits.length) { e.preventDefault(); found(hits[Math.max(0, hitIdx)]); }
  else if (e.key === 'Escape') { $('findList').hidden = true; $('find').removeAttribute('aria-activedescendant'); }
});
$('findList').addEventListener('click', (e) => { const li = e.target.closest('li[data-i]'); if (li) found(hits[Number(li.dataset.i)]); });
document.addEventListener('click', (e) => { if (!e.target.closest('.ovl-find')) $('findList').hidden = true; });
function found(h) {
  $('findList').hidden = true; $('find').value = h.label; $('find').removeAttribute('aria-activedescendant');
  if (h.kind === 'craft') { selectCraft(h.key, true); return; }
  if (h.kind === 'asteroid') {
    select({ kind: 'asteroid', k: h.k });
    const r = Math.hypot(ast.x[h.k], ast.y[h.k], ast.z[h.k]);
    if (map.center !== 'Sun') map.setView({ center: 'Sun', panX: 0, panY: 0 });
    animateTo({ viewR: Math.max(1.4, r * 1.3), panX: 0, panY: 0 }, 700);
    return;
  }
  if (h.kind === 'moon') { select({ kind: 'moon', name: 'The Moon' }); goTo('near'); return; }
  select({ kind: 'planet', name: h.name });
  const p = planetPosition(h.name, map.jd), d = Math.hypot(...p);
  if (map.center !== 'Sun') map.setView({ center: 'Sun', panX: 0, panY: 0 });
  animateTo({ viewR: Math.max(1.7, d * 1.25), panX: 0, panY: 0 }, 800);
}

// ---------------------------------------------------------------- selection and the card
function select(s, fromGuide) {
  if (guide && !fromGuide) endGuide(true);
  if (rp && !(s.kind === 'craft' && s.key === rp.c.key)) stopReplay(true);
  if (tour && !(s.kind === 'asteroid' && s.k === tour.k)) endTour(true);
  if (tour && s.kind === 'asteroid' && s.k === tour.k) s = { kind: 'tour', k: s.k };
  selected = s;
  map.selected = s.kind === 'asteroid' || s.kind === 'tour' ? s.k : -1;
  map.sel = s.kind === 'craft' ? s.key : null;
  map.showPath = true;
  $$('.sc-row').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.key === s.key)));
  showCard(true);
  map.request();
}
function unselect() {
  if (rp) stopReplay(true);
  selected = null; map.selected = -1; map.sel = null;
  if (map.center && typeof map.center === 'object') map.setView({ center: 'Sun', panX: 0, panY: 0 });
  $('card').hidden = true; $$('.sc-row').forEach((b) => b.setAttribute('aria-pressed', 'false'));
  map.request(); syncButtons();
}
function selPos() {
  const s = selected; if (!s) return null;
  if (s.kind === 'asteroid' || s.kind === 'tour') return map.asteroidPos(s.k);
  if (s.kind === 'craft') { const c = map.byKey(s.key); return c ? map.pos(c) : null; }
  if (s.kind === 'moon') { const m = map.moonAt(map.jd); if (m) return m; const e = map.earthAt(map.jd); return e; }
  return s.name === 'Earth' ? map.earthAt(map.jd) : planetPosition(s.name, map.jd);
}
// a spacecraft: picked, and the view moved to where it can be seen (the spacecraft map's choices)
function selectCraft(key, move) {
  const c = map.byKey(key); if (!c) return;
  if (!F.onS) { F.onS = true; update(); }
  select({ kind: 'craft', key });
  if (!move) return;
  const v = viewFor(c);
  map.setView({ center: GO[v.go].center, viewR: v.viewR || GO[v.go].viewR, panX: 0, panY: 0 });
  syncButtons();
  if (matchMedia('(max-width: 1100px)').matches) $('frame').scrollIntoView({ block: 'start', behavior: reduce ? 'auto' : 'smooth' });
}
function viewFor(c) {
  if (c.past) {
    if (c.rest && c.rest.site) return { go: 'mars' };
    if (c.parent === 'Moon') return { go: 'moon', viewR: 0.00005 };
    const p = map.pos(c), d = p ? Math.hypot(...p) : 6;
    return { go: 'inner', viewR: Math.min(240, Math.max(1.6, d * 1.25)) };
  }
  if (c.parent === 'Mars' || c.parent === 'Moon') {
    const g = c.parent === 'Mars' ? 'mars' : 'moon', r = relAt(c, map.jd);
    return { go: g, viewR: r ? Math.max(GO[g].viewR, Math.hypot(...r) * 1.35) : GO[g].viewR };
  }
  if (c.parent === 'Earth' && c.rec) { const r = relAt(c, map.jd); return { go: 'orbit', viewR: Math.max(GO.orbit.viewR, (r ? Math.hypot(...r) : 0.0003) * 1.35) }; }
  if (c.parent === 'Earth') return { go: 'near' };
  const p = map.pos(c), d = p ? Math.hypot(...p) : 6;
  return { go: 'inner', viewR: Math.min(240, Math.max(1.6, d * 1.25)) };
}
const cardTop = (kind, name, full) => `<div class="cc-top"><div><div class="cc-kind">${esc(kind)}</div><h2>${esc(name)}</h2>${full ? `<div class="cc-full">${esc(full)}</div>` : ''}</div>
  <button class="cc-x" type="button" id="ccX" aria-label="Close">×</button></div>`;
const figHtml = (list, cls = '') => `<dl class="cc-fig${cls}" id="ccFig">${list.map(([k, v, s]) => `<div><dt>${esc(k)}</dt><dd>${v}${s ? `<span>${esc(s)}</span>` : ''}</dd></div>`).join('')}</dl>`;
function distText(dAu) { return dAu < 0.26 ? `${fmt(dAu / LD_AU, 1)} Moon distances` : `${fmt(dAu, dAu < 10 ? 2 : 1)} au`; }
// Where the card of what was picked sits (Dec 5, 2026): beside the map in the side column; over the map in full screen,
// and up to 1100 px, where the side column drops below the map and the card would be out of sight. The hover tip goes
// into the frame in full screen too, as only the frame is shown then.
function placeCard() {
  const card = $('card'), frame = $('frame');
  const over = mapUi.isFull() || matchMedia('(min-width: 761px) and (max-width: 1100px)').matches;   // phones: below the map, as before
  const move = (fn) => { const f = card.contains(document.activeElement) ? document.activeElement : null; fn(); if (f) f.focus({ preventScroll: true }); };
  if (over && card.parentNode !== frame) move(() => { frame.appendChild(card); card.classList.add('cc-over'); });
  else if (!over && card.parentNode === frame) move(() => { card.classList.remove('cc-over'); document.querySelector('.mapside').prepend(card); });
  const tip = $('tip'), tipHome = mapUi.isFull() ? frame : document.body;
  if (tip.parentNode !== tipHome) tipHome.appendChild(tip);
}
addEventListener('resize', placeCard, { passive: true });
// every card (a pick, a tour, This week) is placed when it opens; over the map, its own keys, wheel and touches stay
// with the card instead of turning or zooming the map
// the side column scrolls inside itself above 1100 px (.maplayout.level): a card opening in it is brought into view
const sideTop = () => { const side = document.querySelector('.mapside'); if (side && $('card').parentNode === side) side.scrollTop = 0; };
new MutationObserver(() => { if (!$('card').hidden) { placeCard(); sideTop(); } }).observe($('card'), { attributes: true, attributeFilter: ['hidden'] });
for (const ev of ['pointerdown', 'touchstart', 'wheel']) $('card').addEventListener(ev, (e) => { if ($('card').classList.contains('cc-over')) e.stopPropagation(); }, { passive: true });
$('card').addEventListener('keydown', (e) => { if ($('card').classList.contains('cc-over') && e.key !== 'Escape') e.stopPropagation(); });
function showCard(full) {
  placeCard(); if (full) sideTop();
  if (guide) { if (full) guideCard(); return; }
  $('card').classList.remove('cc-week');
  const s = selected, el = $('card'); if (!s) return;
  if (s.kind === 'tour') { tourCard(full); return; }
  if (s.kind === 'craft') { const c = map.byKey(s.key); if (!c) return; if (full) (c.past ? pastCard : craftCard)(c); else figs(c); return; }
  const E = map.earthAt(map.jd), p = selPos();
  const where = p ? [['From the Sun', `${fmt(Math.hypot(...p), 2)} au`, `${fmt(Math.hypot(...p) * 149.6)} million km`], ['From Earth', distText(dist(p, E)), `${fmt(dist(p, E) * 149.6, 1)} million km`]] : [];
  if (!full) { const f = $('ccFig'); if (f && s.kind !== 'asteroid') f.outerHTML = figHtml(s.name === 'Earth' ? where.slice(0, 1) : where); else if (f) f.outerHTML = figHtml(astFigs(s.k, where)); return; }
  let html;
  if (s.kind === 'asteroid') {
    const r = rows[s.k], comet = COMET_CODES.has(r[COL.cls]), cls = CLASSES[classOf(r[COL.cls])] || { name: r[COL.cls] || '–', note: '' };
    const dec = comet ? null : decodeName(r[COL.name]);
    const page = comet ? `https://ssd.jpl.nasa.gov/tools/sbdb_lookup.html#/?sstr=${encodeURIComponent(r[COL.pdes])}` : `../asteroid-tracker/object.html?id=${neowsId(r)}`;
    html = cardTop(comet ? 'Comet' : 'Asteroid', r[COL.name].trim()) +
      `<p class="tags">${ast.haz[s.k] ? '<span class="tag haz">Potentially hazardous</span>' : ''}${riskFlag && riskFlag[s.k] ? '<span class="tag haz">On a risk list</span>' : ''}<span class="tag">${esc(cls.name)}</span></p>` +
      (dec ? `<p class="cc-decode">${esc(dec)}</p>` : '') + figHtml(astFigs(s.k, where)) +
      `<div class="cc-act"><a class="btn" href="${page}"${comet ? ' target="_blank" rel="noopener"' : ''}>${comet ? 'NASA/JPL\'s page ↗' : 'Open its page'}</a><button class="btn ghost" type="button" id="ccCentre">Centre on it</button>${soon.has(s.k) ? '<button class="btn ghost" type="button" id="ccCal">Add the pass to a calendar</button>' : ''}</div>` +
      `<p class="cc-src">Orbit: NASA/JPL Small-Body Database. ${est[s.k] ? 'Size estimated from its brightness.' : ''}</p>`;
  } else {
    html = cardTop(s.kind === 'moon' ? 'Moon' : s.name === 'Earth' ? 'Our planet' : 'Planet', s.name) + figHtml(s.name === 'Earth' ? where.slice(0, 1) : where) +
      `<div class="cc-act"><button class="btn ghost" type="button" id="ccCentre">Centre on it</button></div>`;
  }
  el.innerHTML = html; el.hidden = false;
  $('ccX').addEventListener('click', unselect);
  if ($('ccCal')) $('ccCal').addEventListener('click', () => { const sn = soon.get(s.k); if (!sn) return; passesToCalendar([{ name: plainName(rows[s.k][COL.name]), des: pdesOf(s.k), t: sn.t, ld: sn.ld }]); });
  const cb = $('ccCentre');
  if (cb) cb.addEventListener('click', () => { if (s.kind === 'asteroid') centre({ asteroid: s.k }); else if (s.kind === 'moon') goTo('moon'); else if (['Earth', 'Mars'].includes(s.name)) centre(s.name); else { map.setView({ center: 'Sun' }); animateTo({ viewR: Math.max(1.7, Math.hypot(...selPos()) * 1.25), panX: 0, panY: 0 }); } });
}
function astFigs(k, where) {
  const r = rows[k], comet = COMET_CODES.has(r[COL.cls]), H = r[COL.H], d = r[COL.diameter];
  const sz = d ? { dmin: d * 1000, dmax: d * 1000, measured: true } : H !== null ? { dmin: diameterM(H, 0.25), dmax: diameterM(H, 0.05) } : null;
  const out = [];
  if (!comet && sz) out.push(['Size', esc(sizeText(sz)), sizePicture(sz)]);
  if (moid) { const ld = moid[k] * AU_KM / LD_KM; out.push(['Closest to Earth\'s orbit', `about ${ld < 10 ? fmt(ld, ld < 1 ? 2 : 1) : fmt(ld)} Moon distances`, 'how near the two paths come']); }
  const sn = soon.get(k);
  if (sn) out.push(['Next pass', `<b>${fmt(sn.ld, 1)} Moon distances</b>`, longDate(sn.t)]);
  if (r[COL.found]) out.push(['Found', String(r[COL.found]), r[COL.firstSeen] && r[COL.firstSeen] < r[COL.found] ? `first seen in ${r[COL.firstSeen]}, in older images` : '']);
  return out.concat(where);
}
// a spacecraft's card (the spacecraft map's, unchanged in content)
function figures(c) {
  const jd = map.jd, p = map.pos(c, jd), E = map.earthAt(jd);
  if (c.past && !(rp && rp.c === c)) {
    if (!p || !c.rest || c.rest.body === 'Moon' || c.rest.site) return [];
    const dE = Math.hypot(p[0] - E[0], p[1] - E[1], p[2] - E[2]) * AU_KM;
    return [['From Earth now', dE < 1e7 ? `${fmt(dE / 1e6, 2)} million km` : `${fmt(dE / AU_KM, dE / AU_KM < 10 ? 2 : 1)} au`, `light takes ${lightText(dE)}`],
      ['From the Sun now', `${fmt(Math.hypot(...p), 2)} au`, c.rest.body ? `at ${c.rest.body}` : 'drifting']];
  }
  if (!p) return [['Position', 'outside the data for this date']];
  // a Moon or Mars orbiter away from its two days of samples is held at its planet's centre (Dec 5, 2026)
  if (c.local && !c.site && !relAt(c, jd)) return [['Position', `known only around today`, `shown at the centre of ${({ Moon: 'the Moon', Earth: 'the Earth' })[c.parent] || c.parent}; choose today for where it is`]];
  const dE = Math.hypot(p[0] - E[0], p[1] - E[1], p[2] - E[2]) * AU_KM, dS = Math.hypot(...p), out = [];
  const step = c.rec || c.local ? 1 / 1440 : 0.05, p1 = map.pos(c, jd - step), p2 = map.pos(c, jd + step);
  const vSun = p1 && p2 ? Math.hypot(p2[0] - p1[0], p2[1] - p1[1], p2[2] - p1[2]) * AU_KM / (2 * step * 86400) : null;
  if (c.rec) {
    const r = relAt(c, jd), r1 = relAt(c, jd - 1 / 1440), r2 = relAt(c, jd + 1 / 1440);
    const h = Math.hypot(...r) * AU_KM - R_EARTH, v = Math.hypot(r2[0] - r1[0], r2[1] - r1[1], r2[2] - r1[2]) * AU_KM / 120, period = 2 * Math.PI / c.rec.no;
    out.push(['Height', `${fmt(h)} km`, 'above the surface'], ['Speed', `${fmt(v, 2)} km/s`, `${fmt(v * 3600)} km/h`],
      ['Once round', period < 180 ? `${fmt(period)} min` : period < 2880 ? `${fmt(period / 60, 1)} hours` : `${fmt(period / 1440, 1)} days`, 'one orbit']);
  } else if (c.local) {
    // Moon and Mars orbiters, and since Dec 5, 2026 Juno (around Jupiter) and TESS (around the Earth)
    const r = relAt(c, jd), world = { Mars: 'Mars', Moon: 'the Moon', Jupiter: 'Jupiter', Earth: 'the Earth' }[c.parent] || c.parent;
    if (c.info.kind === 'surface') out.push(['Where', esc(c.info.where), 'on the surface']);
    else if (r) {
      const r1 = relAt(c, jd - 1 / 1440), r2 = relAt(c, jd + 1 / 1440), d = Math.hypot(...r) * AU_KM;
      // Jupiter's cloud tops are 4,600 km lower at the poles than at the equator: its distance from the centre instead
      if (c.parent === 'Jupiter') out.push(['From Jupiter', `${fmt(d)} km`, 'from its centre (the cloud tops: 66,900 to 71,500 km)']);
      else out.push(['Height', `${fmt(d - ({ Mars: R_MARS, Moon: R_MOON, Earth: R_EARTH }[c.parent] || 0))} km`, `above ${world}`]);
      if (r1 && r2) out.push(['Speed', `${fmt(Math.hypot(r2[0] - r1[0], r2[1] - r1[1], r2[2] - r1[2]) * AU_KM / 120, 2)} km/s`, `around ${world}`]);
    }
    out.push(['From Earth', dE > 1e7 ? `${fmt(dE / AU_KM, 2)} au` : `${fmt(dE)} km`, `light takes ${lightText(dE)}`]);
  } else {
    out.push(['From Earth', dE < 1e7 ? `${fmt(dE / 1e6, 2)} million km` : `${fmt(dE / AU_KM, dE / AU_KM < 10 ? 2 : 1)} au`, `light takes ${lightText(dE)}`]);
    out.push(['From the Sun', `${fmt(dS, dS < 10 ? 2 : 1)} au`, `${fmt(dS * AU_KM / 1e6)} million km`]);
    if (vSun) out.push(['Speed', `${fmt(vSun, 1)} km/s`, 'relative to the Sun']);
  }
  return out;
}
function lightText(km) { const s = km / LIGHT_KM_S; return s < 60 ? `${fmt(s, 1)} s` : s < 3600 ? `${fmt(s / 60, 1)} min` : `${fmt(s / 3600, 1)} hours`; }
function figs(c) { const el = $('ccFig'); if (el) el.outerHTML = figHtml(figures(c)); }
function linksOf(c) {
  const links = (c.info.links || []).filter((l) => !broken.has(l.url));
  links.push(c.past || !c.rec ? { label: 'NASA/JPL Horizons: its ' + (c.past ? 'route' : 'position') + ' data', url: 'https://ssd.jpl.nasa.gov/horizons/' } : { label: 'CelesTrak: its orbital elements', url: 'https://celestrak.org/' });
  return `<p class="lbl">Read more</p><ul class="cc-links">${links.map((l) => `<li><a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} <span class="ext">↗</span></a></li>`).join('')}</ul>`;
}
// The spacecraft whose pictures NASA's library (and ESA's for Webb and Hubble) files by name
// (image-explorer/craft-pictures.json, Dec 4, 2026).
let picCraft = null;
fetch('../image-explorer/craft-pictures.json').then(r => (r.ok ? r.json() : null)).then(j => {
  if (!j) return;
  picCraft = new Set(Object.entries(j.craft).flatMap(([k, v]) => [k, ...(v.also || [])]));
  if (selected && selected.kind === 'craft' && picCraft.has(selected.key)) showCard(true);
}).catch(() => {});
// Every spacecraft's and rover's card (Dec 5, 2026): "See <name>'s photos". The spacecraft in craft-pictures.json open the
// library with the Spacecraft filter set; the rest open a search of the library for the craft's full name.
const picsLink = (c) => {
  const i = c.info || {}, name = i.name || c.key;
  if (i.fleet) return '';
  const words = /^[A-Z0-9-]+$/.test(name) || !i.full ? name : i.full.replace(/\s*\(.*?\)/g, '');   // an acronym (THEMIS) is searched as it is
  const ask = picCraft && picCraft.has(c.key) ? `craft=${encodeURIComponent(c.key)}` : `q=${encodeURIComponent(words)}`;
  return `<a class="btn ghost" href="../image-explorer/explore.html?${ask}#library">See ${esc(/s$/i.test(name) ? `${name}’` : `${name}’s`)} photos</a>`;
};
function craftCard(c) {
  const i = c.info, el = $('card'), today = new Date(msFromJd(map.jd)).toISOString().slice(0, 7);
  el.innerHTML = cardTop(`${i.agencies.join(' · ')} · ${kindWord(i)}${(i.tags || []).includes('military') ? ' · military' : ''}`, i.name, i.full) +
    figHtml(figures(c)) + `<dl class="cc-fig one"><div><dt>Launched</dt><dd>${esc(monthText(i.launch))}<span>${esc(i.vehicle)}</span></dd></div></dl>` +
    `<p class="cc-about">${esc(i.about)}</p>` +
    (i.timeline && i.timeline.length ? `<p class="lbl">Timeline</p><ol class="cc-tl">${i.timeline.map(([d, t]) => `<li class="${d.slice(0, 7) > today ? 'next' : ''}"><span>${esc(monthText(d))}</span>${esc(t)}</li>`).join('')}</ol>` : '') +
    linksOf(c) +
    `<div class="cc-act"><button class="btn" type="button" id="ccFollow" aria-pressed="${!!(map.center && map.center.craft === c.key)}">Follow it</button>
      <button class="btn ghost" type="button" id="ccPath" aria-pressed="${map.showPath}">Show its path</button>
      <button class="btn ghost" type="button" id="ccShare">Share</button>
      ${picsLink(c)}${c.key === 'iss' || c.key === 'tiangong' ? `<a class="btn ghost" href="../sky-finder/?find=${c.key}">See it from here</a>` : ''}</div>
    <p class="sharemsg" id="ccShareMsg" hidden></p>
    <p class="cc-src">Position: ${c.rec ? `CelesTrak orbital elements of ${esc(c.tle.epoch)} UTC, worked out in your browser (SGP4)` : 'NASA/JPL Horizons'}. Mission facts: ${esc(i.agencies.slice(0, 2).join(' and '))}.</p>`;
  el.hidden = false;
  $('ccX').addEventListener('click', unselect);
  $('ccFollow').addEventListener('click', () => {
    const on = !(map.center && map.center.craft === c.key);
    if (on) map.setView({ center: { craft: c.key }, panX: 0, panY: 0 }); else { const v = viewFor(c); map.setView({ center: GO[v.go].center, panX: 0, panY: 0 }); }
    $('ccFollow').setAttribute('aria-pressed', String(on)); syncButtons();
  });
  $('ccPath').addEventListener('click', () => { map.showPath = !map.showPath; $('ccPath').setAttribute('aria-pressed', String(map.showPath)); map.request(); });
  shareButton($('ccShare'), $('ccShareMsg'), () => link({ sel: 's:' + c.key }), `${i.name}, on the solar system map`);
}
function pastCard(c) {
  const i = c.info, el = $('card');
  const yrs = (Date.parse(i.ended) - Date.parse(i.launch)) / (365.25 * DAY);
  const lasted = yrs >= 1.5 ? `after ${fmt(yrs)} years` : yrs >= 2 / 12 ? `after ${fmt(yrs * 12)} months` : `after ${fmt(yrs * 365.25)} days`;
  const f = figures(c);
  el.innerHTML = cardTop(`${i.agencies.join(' · ')} · ${kindWord(i)} · past`, i.name, i.full) + (f.length ? figHtml(f) : '<dl class="cc-fig" id="ccFig"></dl>') +
    `<dl class="cc-fig"><div><dt>Launched</dt><dd>${esc(monthText(i.launch))}<span>${esc(i.vehicle)}</span></dd></div><div><dt>Ended</dt><dd>${esc(monthText(i.ended))}<span>${esc(lasted)}</span></dd></div></dl>` +
    `<p class="cc-about">${esc(i.about)}</p><div class="cc-end"><span class="lbl">How it ended</span>${esc(i.end)}</div>` +
    (i.timeline && i.timeline.length ? `<p class="lbl">Timeline</p><ol class="cc-tl">${i.timeline.map(([d, t]) => `<li><span>${esc(monthText(d))}</span>${esc(t)}</li>`).join('')}</ol>` : '') +
    linksOf(c) +
    `<div class="cc-act">${c.route ? `<button class="btn" type="button" id="ccReplay" aria-pressed="${!!(rp && rp.c === c)}">Replay its route</button>` : ''}<button class="btn ghost" type="button" id="ccShare">Share</button>${picsLink(c)}</div>
    <p class="sharemsg" id="ccShareMsg" hidden></p>
    <p class="cc-src">${c.route ? 'Route: NASA/JPL Horizons. ' : ''}${c.rest ? 'Drawn in grey ' + (c.rest.samples ? 'where Horizons places it today.' : 'where it rests now.') : 'Not drawn on the map now: ' + esc(i.end_word) + '.'} Mission facts: ${esc(i.agencies.slice(0, 2).join(' and '))}.</p>`;
  el.hidden = false;
  $('ccX').addEventListener('click', unselect);
  const b = $('ccReplay');
  if (b) b.addEventListener('click', () => (rp && rp.c === c ? stopReplay() : startReplay(c)));
  shareButton($('ccShare'), $('ccShareMsg'), () => link({ sel: 's:' + c.key }), `${i.name}, on the solar system map`);
}
addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && selected && !sheet.classList.contains('open') && !e.target.closest('input, select')) unselect();
  if (rp && e.key === ' ' && document.activeElement && document.activeElement.closest('#rpBar')) { e.preventDefault(); $('rpPlay').click(); }
});

// ---------------------------------------------------------------- a past mission's route (the spacecraft map's replay)
const RATES = [1, 7, 30.44, 365.25];
function startReplay(c) {
  stop(); if (tour) endTour(true);
  const s = c.route.samples, n = (s.length - 2) / 3, jd0 = s[0], jd1 = s[0] + (n - 1) * s[1];
  let far = 0;
  for (let k = 0; k < n; k++) far = Math.max(far, Math.hypot(s[2 + 3 * k], s[3 + 3 * k], s[4 + 3 * k]));
  const want = (jd1 - jd0) / 40;
  rp = { c, jd0, jd1, playing: true, rate: RATES.reduce((a, b) => (Math.abs(Math.log(b / want)) < Math.abs(Math.log(a / want)) ? b : a)) };
  live = false;
  map.replay = c.key; map.sel = c.key; map.showPath = true; map.jd = jd0;
  if (c.route.parent === 'Sun') map.setView({ center: 'Sun', viewR: Math.min(240, Math.max(1.6, far * 1.15)), panX: 0, panY: 0 });
  else map.setView({ center: 'Earth', viewR: Math.max(0.003, far * 1.2), panX: 0, panY: 0 });
  const tl = (c.info.timeline || []).filter(([d]) => d.length >= 7), mid = tl.length > 2 ? tl[Math.floor(tl.length / 2)] : null;
  const late = jd0 - jdFromMs(Date.parse(c.info.launch)) > 30;
  const cut = (t) => (t.length <= 40 ? t : t.slice(0, t.lastIndexOf(' ', 38)) + '…');
  const ym = (jd) => new Date(msFromJd(jd)).toISOString().slice(0, 7);
  $('rpMarks').innerHTML = `<span>${late ? `${esc(monthText(ym(jd0)))} route starts` : `${esc(monthText(c.info.launch.slice(0, 7)))} launch`}</span>${mid ? `<span>${esc(monthText(mid[0].slice(0, 7)))}: ${esc(cut(mid[1].split(';')[0]))}</span>` : ''}<span>${esc(monthText(ym(jd1)))} ${c.route.parent === 'Sun' && c.info.rest && c.info.rest.site ? 'landing' : 'end'}</span>`;
  $('rpBar').hidden = false;
  rpMarks(); rpText(); syncButtons();
  const b = $('ccReplay'); if (b) b.setAttribute('aria-pressed', 'true');
  if (matchMedia('(max-width: 1100px)').matches) $('frame').scrollIntoView({ block: 'start', behavior: reduce ? 'auto' : 'smooth' });
  map.request();
}
function stopReplay(quiet) {
  if (!rp) return;
  const c = rp.c;
  rp = null; map.replay = null; $('rpBar').hidden = true;
  const b = $('ccReplay'); if (b) b.setAttribute('aria-pressed', 'false');
  if (!quiet) { setDate(Date.now(), true); const v = viewFor(c); map.setView({ center: GO[v.go].center, viewR: v.viewR || GO[v.go].viewR, panX: 0, panY: 0 }); if (selected && selected.key === c.key) showCard(true); }
  map.request();
}
function rpMarks() {
  $('rpPlay').textContent = rp.playing ? '❚❚' : '▶'; $('rpPlay').setAttribute('aria-label', rp.playing ? 'Pause' : 'Play');
  $$('[data-rp]').forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.rp) === rp.rate)));
}
function rpText() {
  const d = new Date(msFromJd(map.jd)), ymd = d.toISOString().slice(0, 10), ev = (rp.c.info.timeline || []).filter(([t]) => t <= ymd).pop();
  $('rpWhat').innerHTML = `<b>${esc(rp.c.info.name)}</b> · ${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}${ev ? ` · ${esc(ev[1])}` : ''}`;
  $('rpRange').value = Math.round((map.jd - rp.jd0) / (rp.jd1 - rp.jd0) * 1000);
  const ms = msFromJd(map.jd); $('mDate').textContent = longDate(ms); shownDay = null;
  $('when').innerHTML = `${longDate(ms)}<small>Route replay</small>`;
}
$('rpPlay').addEventListener('click', () => { if (!rp) return; if (map.jd >= rp.jd1) map.jd = rp.jd0; rp.playing = !rp.playing; rpMarks(); });
$('rpClose').addEventListener('click', () => stopReplay());
$('rpRange').addEventListener('input', () => { if (!rp) return; rp.playing = false; rpMarks(); map.jd = rp.jd0 + $('rpRange').value / 1000 * (rp.jd1 - rp.jd0); rpText(); map.request(); });
$$('[data-rp]').forEach((b) => b.addEventListener('click', () => { if (!rp) return; rp.rate = Number(b.dataset.rp); rp.playing = true; rpMarks(); }));

// ---------------------------------------------------------------- famous close passes (the asteroid map's tours)
// Facts checked Nov 9, 2026: times and distances from NASA/JPL's close-approach data (distances from Earth's centre);
// positions from NASA/JPL Horizons (data/famous.json); stories from NASA/JPL and news reports of the time. The view
// (half-width in Moon distances), the days before closest approach the tour starts, and the playing speed (days of
// map time a second).
const TOURS = {
  'toutatis-2004': { des: '4179', title: 'Toutatis', view: 12, pre: 3, speed: 0.25, stories: [
    'A lumpy, elongated rock about 5 km long, Toutatis passed about four times the Moon\'s distance from Earth on September 29, 2004. At the time, NASA called it the closest pass this century by any known asteroid of its size.',
    'In December 2012, China\'s Chang\'e 2 spacecraft flew past it about 3 km away and photographed it. Its next notably close pass to Earth is in 2069.'] },
  '2012tc4-2017': { des: '2012 TC4', title: '2012 TC4', view: 0.5, pre: 0.3, speed: 0.0416667, stories: [
    'A house-sized rock, which radar measured at roughly 10 to 20 m, that passed about an eighth of the way to the Moon on October 12, 2017. The Pan-STARRS telescope in Hawaii had found it in 2012, a week before an earlier close pass.',
    'Observatories around the world used this pass for the first global planetary defence exercise: tracking it as if it might hit, to test how quickly they could find, measure and warn. It turned out to be long and narrow, tumbling about once every 12 minutes.'] },
  '2023bu-2023': { des: '2023 BU', title: '2023 BU', view: 0.12, pre: 0.0625, speed: 0.00694444, stories: [
    'A rock a few metres across, about the size of a box truck, that passed about 3,600 km above the southern tip of South America on January 27, 2023 (UTC): one of the closest passes by a known asteroid ever recorded.',
    'An amateur astronomer, Gennadiy Borisov, found it only six days earlier. Earth\'s pull reshaped its orbit: its year around the Sun went from 359 days to 425. Watch the bend in its path.'] },
  'apophis-2029': { des: '99942', title: 'Apophis', view: 0.4, pre: 0.25, speed: 0.0416667, stories: [
    'On April 13, 2029, Apophis, a rock about 340 m across, will pass closer than the satellites that circle 36,000 km above the equator, bright enough to be seen without a telescope from the Eastern Hemisphere.',
    'When it was found in 2004 it briefly had a 2.7% chance of hitting Earth in 2029. Later observations, and radar in 2021, ruled out any impact for at least a century. NASA\'s OSIRIS-APEX spacecraft will meet it just after the pass.'] },
  'duende-2013': { des: '367943', title: 'Duende (2012 DA14)', view: 0.4, pre: 0.25, speed: 0.0416667, stories: [
    'Found a year earlier by an amateur observatory in Spain, Duende passed inside the ring of weather and TV satellites on February 15, 2013.',
    'Earlier that same day, by coincidence, an unrelated, smaller rock exploded over Chelyabinsk in Russia. Nobody had seen that one coming. Duende\'s pass also bent its orbit: it now spends most of its time closer to the Sun than Earth.'] },
  '2020qg-2020': { des: '2020 QG', title: '2020 QG', view: 0.12, pre: 0.0625, speed: 0.00694444, stories: [
    'A car-sized rock that skimmed about 2,900 km above the southern Indian Ocean on August 16, 2020, one of the closest misses ever recorded.',
    'It came from the direction of the Sun, where telescopes cannot look, and was only found about six hours after it had passed. Had it hit, it would have burned up as a bright fireball. Earth\'s pull bent its path sharply: watch the curve.'] },
  '2019ok-2019': { des: '2019 OK', title: '2019 OK', view: 0.7, pre: 0.0625, speed: 0.00694444, stories: [
    'An asteroid roughly 60 to 130 m across that passed at about a fifth of the Moon\'s distance on July 25, 2019.',
    'It was spotted by an observatory in Brazil only about a day before, a reminder of how many mid-sized asteroids are still undiscovered.'] },
  '2024yr4-2032': { des: '2024 YR4', title: '2024 YR4', view: 1.8, pre: 0.6, speed: 0.0416667, moon: true, stories: [
    'Found on December 27, 2024 by a telescope in Chile, this rock about 60 m across briefly had a 3.1% chance of hitting Earth on December 22, 2032. Further observations ruled that out within weeks.',
    'Its chance of hitting the Moon then rose to about 4%, until observations by the James Webb Space Telescope in early 2026 ruled that out too. Keep playing after the pass by Earth: about six and a half hours later it passes the Moon.'] },
};
async function startTour(id) {
  const P = TOURS[id];
  try { if (!famousData) famousData = await getJson(AST_DATA + 'famous.json'); } catch { banner('The famous passes could not be loaded. Try again.', 3000); return; }
  const f = famousData.passes.find((p) => p.id === id), k = byDes.get(P.des);
  if (!f || k === undefined) { banner('That pass is not available.', 3000); return; }
  stop(); if (rp) stopReplay(true);
  const tMs = Date.parse((f.cad ? f.cad.cd : f.closest).replace(' ', 'T') + ':00Z');
  tour = { id, P, f, k, tMs, paused: false };
  map.tour = { k, asteroid: f.asteroid, earth: f.earth, moon: f.moon };
  $$('[data-pass]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.pass === id)));
  const fr = $('frame').getBoundingClientRect();
  if (!mapUi.isFull() && (fr.top < 64 || fr.bottom > innerHeight)) $('frame').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  stopWatch();
  F = DEF(); foundMax = 9999; closeSet = null; closeYear = ''; $('closeIn').value = ''; $('foundBy').value = $('foundBy').max;
  showFound($('foundBy').max, false); $('closeNote').textContent = CLOSE_NOTE; markView('all'); update();
  selected = { kind: 'tour', k }; map.selected = k; map.sel = null;
  map.setView({ center: 'Earth', panX: 0, panY: 0 });
  setDate(tMs - P.pre * DAY);
  $('speed').value = String(P.speed);
  showCard(true); syncButtons();
  animateTo({ viewR: P.view * LD_AU, tilt: 35 }, 1400);
  banner(`${P.title}: ${longDate(tMs)}`, 2600);
  setTimeout(() => { if (tour && tour.id === id && !playing) play(); }, reduce ? 200 : 1500);
}
function endTour(quiet) {
  if (!tour) return;
  tour = null; map.tour = null; map.selected = -1;
  if (selected && selected.kind === 'tour') selected = null;
  $$('[data-pass]').forEach((b) => b.setAttribute('aria-pressed', 'false'));
  if (quiet) return;
  stop(); $('card').hidden = true; $('speed').value = '10';
  map.setView({ center: 'Sun', panX: 0, panY: 0 }); setDate(Date.now(), true);
  animateTo({ viewR: START.viewR, tilt: START.tilt }, 900); syncButtons();
}
function tourCard(full) {
  const { P, f, k, tMs } = tour, r = rows[k], tj = jdFromMs(tMs);
  const va = hermiteVel(f.asteroid, tj), ve = hermiteVel(f.earth, tj);
  const vRel = va && ve ? Math.hypot(va[0] - ve[0], va[1] - ve[1], va[2] - ve[2]) * AU_KM / 86400 : null;
  const km = f.cad ? f.cad.km : null, moonKm = f.cad && f.cad.moon ? f.cad.moon.km : null;
  const nowTxt = tourNow();
  if (!full) { const n = $('tourNow'); if (n) n.textContent = nowTxt; return; }
  const sz = r[COL.diameter] ? { dmin: r[COL.diameter] * 1000, dmax: r[COL.diameter] * 1000, measured: true } : { dmin: diameterM(r[COL.H], 0.25), dmax: diameterM(r[COL.H], 0.05) };
  const facts = [];
  if (km) facts.push(['Closest to Earth', `<b>${fmt(km)} km</b>`, km < 100000 ? `from its centre, about ${fmt(Math.round((km - 6371) / 100) * 100)} km above the surface` : `from its centre, ${fmt(km / LD_KM, 1)} Moon distances`]);
  if (P.moon && moonKm) facts.push(['Past the Moon', `<b>${fmt(moonKm)} km</b>`, `from its centre, ${f.cad.moon.cd ? f.cad.moon.cd.slice(11) + ' UTC' : ''}`]);
  facts.push(['Speed past Earth', `${fmt(f.cad ? f.cad.v_rel : vRel, 1)} km/s`, ''], ['Size, est.', esc(sizeText(sz)), sizePicture(sz)]);
  $('card').innerHTML = cardTop('Famous close pass', r[COL.name].trim()) +
    `<p class="cc-decode">${tMs < Date.now() ? 'Passed' : 'Will pass'} ${longDate(tMs)}, ${new Date(tMs).toISOString().slice(11, 16)} UTC</p>` +
    figHtml(facts) + `<dl class="cc-fig one"><div><dt>Now on the map</dt><dd id="tourNow">${esc(nowTxt)}</dd></div></dl>` +
    P.stories.map((t) => `<p class="cc-story">${esc(t)}</p>`).join('') +
    '<p class="cc-src">Positions: NASA/JPL Horizons, including Earth\'s pull. Closest-approach figures: NASA/JPL close-approach data.</p>' +
    `<div class="cc-act"><button class="btn" type="button" id="tourReplay">Replay</button><button class="btn ghost" type="button" id="tourEnd">End tour</button><a class="btn ghost" href="../asteroid-tracker/object.html?id=${neowsId(r)}">Its page</a></div>`;
  $('card').hidden = false;
  $('ccX').addEventListener('click', () => endTour());
  $('tourReplay').addEventListener('click', () => startTour(tour.id));
  $('tourEnd').addEventListener('click', () => endTour());
}
function tourNow() {
  const jd = map.jd, a = map.tourAst(jd), e = map.earthAt(jd);
  if (!a) return 'outside the tour\'s dates: the asteroid is placed from its orbit';
  const d = Math.hypot(a[0] - e[0], a[1] - e[1], a[2] - e[2]);
  return d / LD_AU < 2 ? `${fmt(Math.round(d * AU_KM))} km from Earth's centre` : `${fmt(d / LD_AU, 1)} Moon distances from Earth`;
}
let bannerTimer = null;
function banner(text, ms = 2200) { const b = $('tourBanner'); b.textContent = text; b.hidden = false; clearTimeout(bannerTimer); bannerTimer = setTimeout(() => { b.hidden = true; }, ms); }
$$('[data-pass]').forEach((b) => b.addEventListener('click', () => (tour && tour.id === b.dataset.pass ? endTour() : startTour(b.dataset.pass))));

// ---------------------------------------------------------------- links to a view, and coming back to one
// The link: ?view=1 and, where they differ from the start, the camera (r, tilt, spin, px, py, c), the picked object
// (sel: a:<designation>, s:<spacecraft>, p:<planet>), the date (absent: live), the filters, a tour, the years.
// The old maps' links still work: ?focus=<asteroid> from an asteroid's page, the asteroid map's own (with f=haz, big,
// km or risk) and the spacecraft map's (craft=<key>, v=<view>).
const KEYS = ['r', 'tilt', 'spin', 'px', 'py', 'c', 'sel', 'date', 'tour', 'found', 'close', 'hide', 'size', 'pass', 'only', 'orb', 'col', 'ag', 'kind', 'sc', 'pl', 'f', 'craft', 'v'];
const shared = takeShared(KEYS);
const pdesOf = (k) => String(rows[k][COL.pdes]);
function state() {
  const c = map.center, s = selected, num = (v, n) => String(Number(v.toPrecision(n))), D = DEF(), list = (a, all) => (a.length === all.length ? '' : a.join(',') || '-');
  const sel = !s ? '' : s.kind === 'asteroid' || s.kind === 'tour' ? 'a:' + pdesOf(s.k) : s.kind === 'craft' ? 's:' + s.key : s.kind === 'planet' ? 'p:' + s.name : '';
  return {
    r: num(map.viewR, 4), tilt: map.tilt.toFixed(1), spin: map.spin.toFixed(1), px: map.panX ? num(map.panX, 5) : '', py: map.panY ? num(map.panY, 5) : '',
    c: typeof c === 'string' ? (c === 'Sun' ? '' : c) : c && c.asteroid !== undefined ? 'a:' + pdesOf(c.asteroid) : c && c.craft ? 's:' + c.craft : '',
    sel, date: live ? '' : new Date(nowMs()).toISOString().slice(0, 16) + 'Z', tour: tour ? tour.id : '',
    found: foundMax < 9999 ? String(foundMax) : '', close: closeYear,
    hide: [!F.onA && 'a', !F.onS && 's', !F.onP && 'p'].filter(Boolean).join(','),
    size: F.sMin !== 0 || F.sMax !== SIZE_ANY ? `${SIZES[F.sMin]}-${F.sMax === SIZE_ANY ? '' : SIZES[F.sMax]}` : '',
    pass: F.pass !== PASS_ANY ? String(PASSES[F.pass]) : '', only: [F.haz && 'haz', F.risk && 'risk', F.soon && 'soon', F.week && 'week'].filter(Boolean).join(','),
    orb: list(F.orbits, D.orbits), col: F.colour === 'risk' ? '' : F.colour, ag: list(F.ag, D.ag), kind: list(F.kinds, D.kinds),
    sc: [F.crewed && 'crewed', F.past && 'past', F.fleet && 'fleet'].filter(Boolean).join(','),
    pl: [!F.pOrbits && 'noorbits', !F.pNames && 'nonames', F.pLine && 'line'].filter(Boolean).join(','),
  };
}
const link = (extra = {}) => linkWith({ ...state(), ...extra });
shareButton($('shareBtn'), $('shareMsg'), () => link(), 'The solar system map');
shareButton($('copyView'), $('copyMsg'), () => link(), 'The solar system map');
const place = placeKeeper('solar-map', () => (ast ? state() : {}));
// ?focus=<asteroid> (an asteroid's page links here with it)
function legacyLink() {
  const q = new URLSearchParams(location.search), focus = q.get('focus');
  if (!focus) return null;
  const k = byDes.has(focus) ? byDes.get(focus) : rows.findIndex((r) => String(r[COL.spkid]) === focus);
  return k >= 0 ? { sel: 'a:' + pdesOf(k), r: '1.6', focus: true } : null;
}
function restore(p) {
  const num = (v) => (v === undefined || v === null || v === '' ? NaN : Number(v));
  const kOf = (d) => (byDes.has(d) ? byDes.get(d) : -1);
  if (p.tour && TOURS[p.tour]) { startTour(p.tour); scrollBack(p.scrollY); return; }
  // the filters
  F = DEF();
  const hide = (p.hide || '').split(','), only = (p.only || '').split(','), sc = (p.sc || '').split(','), pl = (p.pl || '').split(',');
  F.onA = !hide.includes('a'); F.onS = !hide.includes('s'); F.onP = !hide.includes('p');
  if (p.size) { const [a, b] = p.size.split('-'); const i = SIZES.indexOf(Number(a)), j = b ? SIZES.indexOf(Number(b)) : SIZE_ANY; if (i >= 0) F.sMin = i; if (j > F.sMin) F.sMax = j; }
  if (p.pass) { const i = PASSES.indexOf(Number(p.pass)); if (i >= 0) F.pass = i; }
  F.haz = only.includes('haz'); F.risk = only.includes('risk'); F.soon = only.includes('soon'); F.week = only.includes('week');
  if (p.orb) F.orbits = p.orb === '-' ? [] : p.orb.split(',').filter((o) => ORBITS.includes(o));
  if (['size', 'class'].includes(p.col)) F.colour = p.col;
  if (p.ag) F.ag = p.ag === '-' ? [] : p.ag.split(',').filter((a) => AGENCIES.some((x) => x[0] === a));
  if (p.kind) F.kinds = p.kind === '-' ? [] : p.kind.split(',');
  F.crewed = sc.includes('crewed'); F.past = sc.includes('past'); F.fleet = sc.includes('fleet');
  F.pOrbits = !pl.includes('noorbits'); F.pNames = !pl.includes('nonames'); F.pLine = pl.includes('line');
  // the asteroid map's single filter
  if (p.f === 'haz') F.haz = true; else if (p.f === 'risk') F.risk = true; else if (p.f === 'big') F.sMin = SIZES.indexOf(140); else if (p.f === 'km') F.sMin = SIZES.indexOf(1000);
  markView(null);
  if (p.found && Number(p.found) < Number($('foundBy').max)) { $('foundBy').value = p.found; showFound(p.found, false); }
  if (p.close) pendingClose = p.close;
  update();
  // the date
  const t = Date.parse(p.date || '');
  if (Number.isFinite(t)) setDate(t); else if (Number.isFinite(p.ms)) setDate(p.ms); else setDate(Date.now(), true);
  // the picked object
  const sel = p.sel || (p.craft ? 's:' + p.craft : '');
  const m = /^([asp]):(.+)$/.exec(sel);
  if (m && m[1] === 'a') { const k = kOf(m[2]); if (k >= 0) select({ kind: 'asteroid', k }); else banner(`${m[2]} was found too recently to be on the map yet`, 5000); }
  else if (m && m[1] === 's' && map.byKey(m[2])) {
    const c = map.byKey(m[2]);
    if (c.past) F.past = true; else if (c.info.fleet) F.fleet = true;
    update(); select({ kind: 'craft', key: m[2] });
    if (!p.r && !p.v) { const v = viewFor(c); map.setView({ center: GO[v.go].center, viewR: v.viewR || GO[v.go].viewR }); }
  }
  else if (m && m[1] === 'p' && PLANETS.includes(m[2])) select({ kind: 'planet', name: m[2] });
  // the camera
  const V = { solar: 'jupiter', near: 'near', orbit: 'orbit', moon: 'moon', mars: 'mars' };
  if (p.v && V[p.v]) { const g = GO[V[p.v]]; map.setView({ center: g.center, viewR: g.viewR, tilt: ANGLES.tilt }); }
  const c = p.c;
  if (['Earth', 'Moon', 'Mars'].includes(c)) map.setView({ center: c });
  else if (c && c.startsWith('a:')) { const k = kOf(c.slice(2)); if (k >= 0) map.setView({ center: { asteroid: k } }); }
  else if (c && c.startsWith('s:') && map.byKey(c.slice(2))) map.setView({ center: { craft: c.slice(2) } });
  const v = { viewR: num(p.r), tilt: num(p.tilt), spin: num(p.spin), panX: num(p.px), panY: num(p.py) };
  for (const [k2, val] of Object.entries(v)) if (!Number.isFinite(val)) delete v[k2];
  if (Object.keys(v).length) map.setView(v);
  if (p.focus && selected && selected.kind === 'asteroid') centre({ asteroid: selected.k });
  syncButtons(); mapUi.used();
  scrollBack(p.scrollY);
}

// ---------------------------------------------------------------- the reload button
// Reads again what changes during the day: the spacecraft positions, the passes and the risk lists. The asteroids'
// orbits (copied once a day) stay as loaded; the view, the date, the filters and what is picked stay as they are.
reloadPage($('reloadAll'), async () => {
  if (!ast) return false;
  const ok = await loadCraft(true);
  forgetLists(); riskLoad = null;
  const [risk, passes] = await Promise.all([loadRisk(), loadSoon(true)]);
  update();
  if (selected) showCard(true);
  return ok && risk !== false && passes;
});

// ---------------------------------------------------------------- views by address (map/#…), from the menu and the home page
// #spacecraft #hazardous #soon #biggest #week (#tonight) set the filters; #tours and #famous bring their row into view
const HASHES = { spacecraft: 'missions', hazardous: 'haz', soon: 'soon', biggest: 'big' };
// before a view by address: any guided tour, famous pass or replay ends and the date returns to today (Dec 4, 2026)
function clearModes() {
  if (guide) { guide = null; $$('[data-guide]').forEach((b) => b.setAttribute('aria-pressed', 'false')); $('card').hidden = true; }
  if (tour) endTour(true);
  if (rp) stopReplay(true);
  if (foundMax < 9999) { $('foundBy').value = $('foundBy').max; showFound($('foundBy').max, false); }
  setDate(Date.now(), true);
}
function fromHash() {
  const h = location.hash.slice(1);
  if (!h || !ast) return false;
  if (HASHES[h]) { clearModes(); VIEWS[HASHES[h]](); markView(HASHES[h]); update(); if (h === 'spacecraft') map.setView({ center: 'Sun', viewR: GO.jupiter.viewR, panX: 0, panY: 0 }); syncButtons(); return true; }
  if (h === 'week' || h === 'tonight') { showWeek(); return true; }
  if (h === 'tours' || h === 'famous') { $(h).scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' }); $(h).querySelector('button').focus({ preventScroll: true }); return true; }
  return false;
}
let hashSteps = 0;                   // views opened by address since the page loaded, for "Back to …"
addEventListener('hashchange', () => {
  hashSteps++;
  if (!ast) return;
  if (location.hash.length > 1) { fromHash(); return; }
  clearModes(); $('card').hidden = true; selected = null; map.selected = -1; map.sel = null;
  F = DEF(); markView('all'); update();
  map.setView({ center: 'Sun', panX: 0, panY: 0 }); animateTo({ viewR: START.viewR, tilt: START.tilt }, 800);
});

// ---------------------------------------------------------------- "Right now" and the panels under the map (Dec 5, 2026)
// The mock-up of Dec 5, 2026, approved the same day: four figures in the page head, each a link to that view, and three
// panels under the map from the data the map already holds: the next close passes, the spacecraft's news about a month
// either side of today (their timelines in catalogue.json), and how many spacecraft are where.
HASHES.everything = 'all';
const shortDate = (ms) => new Date(ms).toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });
const toMap = () => $('frame').scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' });
function placeOf(c) {
  if (c.rec) return 'orbit';
  if (c.parent === 'Earth') return /^L[12]$/.test(c.info.where || '') ? 'near' : 'orbit';
  if (c.parent === 'Moon') return 'moon';
  if (c.parent === 'Mars') return 'mars';
  if (c.parent === 'Jupiter') return 'jupiter';
  const p = map.pos(c, Date.now() / DAY + 2440587.5);   // where it is today, whatever the map's date
  return p && Math.hypot(...p) > 30 ? 'voyagers' : 'inner';
}
let belowHtml = '';
function belowMap() {
  const set = (id, html) => { const e = $(id); if (e && e.innerHTML !== html) e.innerHTML = html; };
  if (ast) set('nsAst', fmt(ast.n));
  const act = craft.filter((c) => !c.past && !c.info.fleet), at = {};
  // a craft Horizons gives no position for today (Parker Solar Probe since Dec 9, 2026: 0, 0, 0 km from Nov 22, 2026 to
  // about Apr 5, 2027, left out of the data by spacecraft/fetch_spacecraft.py): named here, with its last position's date
  const jdNow = Date.now() / DAY + 2440587.5;
  const gaps = act.filter((c) => c.samples && !c.local && !c.rec && !c.site && !relAt(c, jdNow)).map((c) => {
    const s = c.samples, last = s[0] + s[1] * ((s.length - 2) / 3 - 1);
    return `${esc(c.info.name)} (NASA/JPL Horizons has no position for it after ${esc(new Date(msFromJd(last)).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' }))}; it returns when Horizons does)`;
  });
  set('gapNote', gaps.length ? ` Also left out for now: ${gaps.join('; ')}.` : '');
  for (const c of act) { const w = placeOf(c); at[w] = (at[w] || 0) + 1; }
  if (craftOk === false) { set('nsCraft', '—'); set('nsCraftNote', 'could not be loaded just now'); }
  if (act.length) {
    set('nsCraft', fmt(act.length));
    set('nsCraftNote', `${fmt((at.orbit || 0) + (at.near || 0))} near the Earth · ${fmt(at.mars || 0)} at Mars · ${fmt(at.moon || 0)} at the Moon`);
  }
  const now = Date.now(), passes = soonAll.filter((v) => v.t >= now);
  const link = $('nsNextLink');
  if (soonOk === false) {
    set('nsSoon', '—'); set('nsNext', '— <small>LD</small>'); set('nsNextNote', 'could not be loaded just now');
    delete link.dataset.k;
  } else if (soonOk) {
    set('nsSoon', fmt(new Set(passes.map((v) => v.des)).size));
    const best = passes.reduce((m, v) => (!m || v.ld < m.ld ? v : m), null);
    if (best) {
      set('nsNext', `${fmt(best.ld, 2)} <small>LD</small>`);
      set('nsNextNote', `${esc(best.name)} · ${esc(shortDate(best.t))}`);
      // a pass found too recently to be on the map: This week lists it, when it is within seven days
      if (best.k >= 0) link.dataset.k = String(best.k); else delete link.dataset.k;
      link.setAttribute('href', best.k >= 0 || best.t <= now + 7 * DAY ? '#week' : '#soon');
    } else { set('nsNext', '— <small>LD</small>'); set('nsNextNote', 'none within 10 Moon distances in 30 days'); delete link.dataset.k; }
  }
  // the three panels
  const row = (a, b) => `<tr><td>${a}</td><td class="r">${b}</td></tr>`;
  const pass = passes.slice(0, 6).map((v) => row(v.k >= 0 ? `<button class="linkbtn" type="button" data-k="${v.k}">${esc(v.name)}</button>` : esc(v.name),
    `${esc(shortDate(v.t))} · ${fmt(v.ld, 2)} LD`)).join('') ||
    row(soonOk === false ? 'The close passes could not be loaded just now' : soonOk ? 'None within 10 Moon distances in the next 30 days' : 'Loading…', '');
  const today = new Date(now).toISOString().slice(0, 10), lo = new Date(now - 35 * DAY).toISOString().slice(0, 10), hi = new Date(now + 35 * DAY).toISOString().slice(0, 10);
  // a day within 35 days; an event dated by its month only, last month, this month or next
  const month = (k) => new Date(Date.UTC(+today.slice(0, 4), +today.slice(5, 7) - 1 + k, 1)).toISOString().slice(0, 7);
  const months = [month(-1), month(0), month(1)];
  const inWindow = (d) => (d.length >= 10 ? d >= lo && d <= hi : d.length === 7 ? months.includes(d) : false);
  const news = [];
  for (const c of act) for (const [d, t] of c.info.timeline || []) if (inWindow(d)) news.push({ c, d, t });
  news.sort((x, y) => Math.abs(Date.parse(x.d) - Date.parse(today)) - Math.abs(Date.parse(y.d) - Date.parse(today)));
  const newsRows = news.slice(0, 6).sort((x, y) => (x.d < y.d ? -1 : x.d > y.d ? 1 : 0)).map(({ c, d, t }) =>
    row(`<button class="linkbtn" type="button" data-key="${esc(c.key)}">${esc(c.info.name)}</button>: ${esc(t.replace(/,\s*next$/, ''))}`, esc(monthText(d)))).join('') ||
    row('No dated events in the spacecraft\'s timelines this month', '');
  const PLACES = [['orbit', 'In orbit around the Earth'], ['near', 'Near L1 and L2'], ['moon', 'At the Moon'], ['mars', 'At Mars'],
    ['jupiter', 'At Jupiter'], ['inner', 'Around the Sun, on the way'], ['voyagers', 'Beyond the planets']];
  const where = PLACES.filter(([w]) => at[w]).map(([w, label]) => row(`<button class="linkbtn" type="button" data-go="${w}">${label}</button>`, fmt(at[w]))).join('');
  const html = pass + '|' + newsRows + '|' + where;
  if (html === belowHtml) return;
  belowHtml = html;
  if (soonOk !== null) set('bPass', pass);
  if (act.length) { set('bNews', newsRows); set('bWhere', where); }
  else if (craftOk === false) { const no = row('The spacecraft could not be loaded just now', ''); set('bNews', no); set('bWhere', no); }
}
// an asteroid picked from the figures or the panels: the asteroids are shown, and the map turns to Earth's neighbourhood
function pickAsteroid(k) {
  if (!F.onA) { F.onA = true; update(); }
  select({ kind: 'asteroid', k });
  map.setView({ center: 'Earth', viewR: 0.035, panX: 0, panY: 0 }); syncButtons();
}
$('below').addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  if (b.dataset.k) pickAsteroid(Number(b.dataset.k));
  else if (b.dataset.key) selectCraft(b.dataset.key, true);
  else if (b.dataset.go) { if (!F.onS) { F.onS = true; update(); } goTo(b.dataset.go); }
  toMap();
});
for (const a of $$('.pagehead .stats a.stat')) a.addEventListener('click', (e) => {
  if (a.id === 'nsNextLink' && a.dataset.k) { e.preventDefault(); pickAsteroid(Number(a.dataset.k)); toMap(); return; }
  if (location.hash === a.getAttribute('href')) { e.preventDefault(); fromHash(); }
  toMap();
});
for (const a of $$('#below a.aside')) a.addEventListener('click', (e) => { if (location.hash === a.getAttribute('href')) { e.preventDefault(); fromHash(); } toMap(); });

// ---------------------------------------------------------------- "Back to …" (Dec 4, 2026)
// Opened from another page of the site, the trail ends with a link back to it, which returns to the same place on it.
function backTo() {
  const ref = document.referrer, name = ref && pageName(ref);
  if (!name || new URL(ref).pathname === location.pathname) return;
  let tries = 0;
  const place = () => {
    const nav = document.querySelector('nav.crumbs');
    if (!nav) { if (++tries < 300) requestAnimationFrame(place); return; }
    const a = Object.assign(document.createElement('a'), { className: 'sm-back', href: ref, textContent: `‹ Back to ${name.replace(/^The /, 'the ')}` });
    // the browser's own Back returns to the same place on that page, unless views opened by address came in between
    a.addEventListener('click', (e) => {
      if (hashSteps || history.length < 2 || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault(); history.back();
    });
    nav.append(a);
  };
  place();
}
backTo();

// ---------------------------------------------------------------- this week: what passes Earth in the next seven days
const nextPass = () => { const v = soonAll[0]; return v ? ` The next is ${esc(v.name)}, on ${longDate(v.t)}, at ${fmt(v.ld, 1)} Moon distances.` : ''; };
function showWeek() {
  clearModes();
  VIEWS.week(); markView('week'); update();
  map.setView({ center: 'Earth', viewR: 0.035, tilt: ANGLES.top, panX: 0, panY: 0 }); syncButtons();
  selected = null; map.selected = -1; map.sel = null;
  // every pass of NASA/JPL's close-approach data; one found after the day's orbit list was copied cannot be drawn yet
  const now = Date.now(), list = soonAll.filter((v) => v.t <= now + 7 * DAY);
  $('card').classList.add('cc-week');
  $('card').innerHTML = cardTop('Close passes', 'This week') +
    `<p class="cc-about">${list.length ? `${list.length === 1 ? 'One asteroid passes' : `${list.length} asteroids pass`} within 10 Moon distances of Earth in the next seven days. The map shows Earth's neighbourhood: the grey ring is the Moon's orbit.` : `No known asteroid passes within 10 Moon distances of Earth in the next seven days.${nextPass()}`}</p>` +
    (list.length ? `<ol class="sm-week">${list.map((v) => { const k = v.k, sz = k >= 0 ? size[k] : diameterM(v.h, 0.14);
      const line = `${esc(longDate(v.t))} · ${fmt(v.ld, 1)} Moon distances${Number.isFinite(sz) ? ` · about ${sizeTxt(Math.round(sz))}` : ''}${k < 0 ? ' · found too recently to be on the map yet' : ''}`;
      return k >= 0 ? `<li><button type="button" data-k="${k}"><strong>${esc(v.name)}</strong><span>${line}</span></button></li>` : `<li><div class="sm-wk"><strong>${esc(v.name)}</strong><span>${line}</span></div></li>`; }).join('')}</ol>` : '') +
    (list.length ? '<div class="cc-act"><button class="btn ghost" type="button" id="wkCal">Add these passes to a calendar</button></div>' : '') +
    '<p class="cc-src">Close passes: NASA/JPL close-approach data. Distances from Earth\'s centre.</p>';
  $('card').hidden = false;
  if ($('wkCal')) $('wkCal').addEventListener('click', () => passesToCalendar(list));
  $('ccX').addEventListener('click', () => { $('card').hidden = true; });
  $('card').querySelector('.sm-week')?.setAttribute('tabindex', '0');
  $('card').querySelectorAll('[data-k]').forEach((b) => b.addEventListener('click', () => select({ kind: 'asteroid', k: Number(b.dataset.k) })));
}

// "Add to calendar" (Dec 4, 2026): a calendar file made here and downloaded (shared/ics.js); nothing is sent anywhere.
// Each pass is the moment of closest approach, as NASA/JPL's close-approach data gives it, with a half-hour event.
function passesToCalendar(list) {
  const site = new URL('../', location.href).href;
  downloadIcs(list.length === 1 ? `asteroid-pass-${list[0].des.replace(/\W+/g, '-')}` : 'asteroid-passes-this-week', list.map((v) => ({
    uid: `pass-${v.des.replace(/\W+/g, '')}-${v.t}@nedap`, start: v.t, end: v.t + 30 * 60000,
    title: `Asteroid ${v.name} passes Earth, ${fmt(v.ld, 1)} Moon distances`,
    description: `Closest approach to Earth: about ${fmt(v.ld, 1)} Moon distances (${fmt(v.ld * LD_KM / 1e6, 2)} million km), at about this time (NASA/JPL close-approach data). On the solar system map: ${site}map/?view=1&sel=a:${encodeURIComponent(v.des)}`,
    url: `${site}map/?view=1&sel=a:${encodeURIComponent(v.des)}`,
  })));
}

// ---------------------------------------------------------------- guided tours (Dec 4, 2026)
// Each step moves the map and tells one thing. The words are written here; the counts, distances and light times are
// worked out from the map's own data when the step is shown, and Hera's arrival is read from the spacecraft catalogue.
let guide = null;
const craftName = (key) => { const c = map.byKey(key); return c ? c.info.name : key; };
const lightFrom = (key) => { const c = map.byKey(key), p = c && map.pos(c); if (!p) return ''; const d = dist(p, map.earthAt(map.jd)) * AU_KM; return lightText(d); };
const GUIDES = {
  voyagers: { title: 'Where are the Voyagers?', steps: [
    { go: { center: 'Sun', viewR: 1.7, tilt: 0 }, f: () => { F = DEF(); F.onA = false; }, text: () => 'The inner solar system today: the Sun, Mercury, Venus, Earth (the blue ring) and Mars. Earth\'s distance from the Sun, 1 astronomical unit (au), is about 150 million km.' },
    { go: { center: 'Sun', viewR: 6, tilt: 0 }, text: () => 'Jupiter, about 5 au from the Sun. Juno has circled it since 2016, and JUICE, ESA\'s mission to its icy moons, arrives in 2031.' },
    { go: { center: 'Sun', viewR: 34, tilt: 0 }, text: () => 'Neptune, about 30 au out. Voyager 2 is the only spacecraft to have visited it and Uranus, in 1989 and 1986.' },
    { go: { center: 'Sun', viewR: 185, tilt: 0 }, sel: { kind: 'craft', key: 'voyager1' }, text: () => `Voyager 1, the farthest human-made object, in interstellar space since 2012; Voyager 2, heading another way, followed in 2018.${lightFrom('voyager1') ? ` A radio signal from Voyager 1 takes ${lightFrom('voyager1')} to reach Earth.` : ''}` },
  ] },
  defence: { title: 'Moving an asteroid', steps: [
    { go: { center: 'Sun', viewR: 1.7, tilt: 0 }, f: () => { F = DEF(); }, sel: { kind: 'asteroid', des: '65803' }, text: () => `${astName('65803')}, about ${sizeOf('65803')} across, and its small moon Dimorphos. In 2022 NASA's DART spacecraft struck Dimorphos on purpose: the first test of moving an asteroid.` },
    { go: { center: 'Sun', viewR: 1.7, tilt: 0 }, sel: { kind: 'craft', key: 'hera' }, text: () => `${craftName('hera')}, ESA's mission to the pair, launched in October 2024 to measure what DART did. Its own timeline: ${heraStep()}.` },
    { go: { center: 'Sun', viewR: 1.7, tilt: 0 }, f: () => { F = DEF(); F.haz = true; F.onS = false; }, text: () => `The ${fmt(countHaz())} potentially hazardous asteroids: at least about 140 m across, on orbits that pass within 0.05 au (about 19.5 Moon distances) of Earth's. Being on this list means watching, not danger.` },
    { go: { center: 'Sun', viewR: 1.7, tilt: 0 }, f: () => { F = DEF(); F.risk = true; F.onS = false; }, text: () => `The ${fmt(riskFlag ? riskFlag.reduce((a, b) => a + b, 0) : 0)} asteroids on NASA's or ESA's impact-risk list: each has some chance of hitting Earth one day that further observations have not yet ruled out. Most come off the lists as their orbits are measured better.` },
  ] },
  crowd: { title: 'The crowd near Earth', steps: [
    { go: { center: 'Sun', viewR: 1.7, tilt: 0 }, f: () => { F = DEF(); F.onS = false; }, text: () => `Each dot is one of the ${fmt(ast.n)} known near-Earth asteroids and comets, where it is today: objects whose orbits bring them within about 1.3 au of the Sun.` },
    { go: { center: 'Sun', viewR: 1.7, tilt: 0 }, f: () => { F = DEF(); F.onS = false; F.colour = 'class'; }, text: () => `Coloured by orbit: ${fmt(classCount('APO'))} Apollos and ${fmt(classCount('ATE'))} Atens cross Earth's orbit, ${fmt(classCount('AMO'))} Amors come close from outside it, and ${fmt(classCount('IEO'))} Atiras stay inside it.` },
    { go: { center: 'Sun', viewR: 1.7, tilt: 0 }, found: 1995, f: () => { F = DEF(); F.onS = false; }, text: () => `Only those known by the end of 1995: before the 1990s few were known, until telescope surveys began searching the sky every night.` },
    { go: { center: 'Earth', viewR: 0.035, tilt: 0 }, f: () => { F = DEF(); F.onS = false; F.soon = true; }, text: () => { const extra = soonAll.filter((v) => v.k < 0).length; return `Earth's neighbourhood: the ${fmt(soon.size)} asteroids that pass within 10 Moon distances in the next 30 days, ringed${extra ? ` (and ${fmt(extra)} found too recently to be drawn)` : ''}. The grey ring is the Moon's orbit.`; } },
  ] },
  mars: { title: 'At Mars today', steps: [
    { go: { center: 'Mars', viewR: 0.00013, tilt: 0 }, f: () => { F = DEF(); F.onA = false; }, text: () => 'Mars and the spacecraft orbiting it, drawn as small pictures of what they look like; tap one for its story.' },
    { go: { center: 'Mars', viewR: 0.00013, tilt: 0 }, sel: { kind: 'craft', key: 'curiosity' }, text: () => 'Curiosity, a car-sized rover in Gale crater since August 2012, climbing Mount Sharp and reading its layers of rock. Perseverance has worked in Jezero crater since February 2021, collecting samples.' },
  ] },
};
const heraStep = () => { const c = map.byKey('hera'), t = c && c.info.timeline; const last = t && t[t.length - 1]; return last ? last[1].replace(/^./, (x) => x.toLowerCase()) : 'on its way'; };
const astName = (des) => { const k = byDes.get(des); return k === undefined ? des : rows[k][COL.name].replace(/\s*\(.*\)$/, '').trim(); };
const sizeOf = (des) => { const k = byDes.get(des); return k === undefined || !Number.isFinite(size[k]) ? 'an unknown size' : sizeTxt(Math.round(size[k] / 10) * 10); };
const countHaz = () => { let n = 0; for (let k = 0; k < ast.n; k++) n += ast.haz[k]; return n; };
const classCount = (code) => { const j = CLASS_CODES.indexOf(code); let n = 0; for (let k = 0; k < ast.n; k++) if (ast.cls[k] === j) n++; return n; };
function startGuide(id, i = 0) {
  if (tour) endTour(true); if (rp) stopReplay(true); stop();
  guide = { id, i };
  $$('[data-guide]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.guide === id)));
  stepGuide();
  const fr = $('frame').getBoundingClientRect();
  if (!mapUi.isFull() && (fr.top < 64 || fr.bottom > innerHeight)) $('frame').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
}
function stepGuide() {
  const G = GUIDES[guide.id], st = G.steps[guide.i];
  if (st.f) st.f();
  if (st.found || foundMax < 9999) { $('foundBy').value = st.found || $('foundBy').max; showFound($('foundBy').value, false); }
  markView(null); update();
  setDate(Date.now(), true);
  if (st.sel && st.sel.kind === 'asteroid') { const k = byDes.get(st.sel.des); if (k !== undefined) select({ kind: 'asteroid', k }, true); }
  else if (st.sel) { const c = map.byKey(st.sel.key); if (c) select(st.sel, true); }
  else { selected = null; map.selected = -1; map.sel = null; }
  if (map.center !== st.go.center) map.setView({ center: st.go.center, panX: 0, panY: 0 });
  animateTo({ viewR: st.go.viewR, tilt: st.go.tilt, panX: 0, panY: 0 }, 1100);
  guideCard();
}
function guideCard() {
  const G = GUIDES[guide.id], n = G.steps.length, i = guide.i;
  $('card').classList.remove('cc-week');
  $('card').innerHTML = cardTop(`Guided tour · ${i + 1} of ${n}`, G.title) + `<p class="cc-about">${esc(G.steps[i].text())}</p>` +
    `<div class="cc-act"><button class="btn ghost" type="button" id="gPrev"${i ? '' : ' disabled'}>‹ Back</button>${i < n - 1 ? '<button class="btn" type="button" id="gNext">Next ›</button>' : '<button class="btn" type="button" id="gDone">Finish</button>'}<button class="btn ghost" type="button" id="gEnd">End tour</button></div>`;
  $('card').hidden = false;
  $('ccX').addEventListener('click', () => endGuide());
  $('gPrev').addEventListener('click', () => { guide.i--; guide.focus = 'gPrev'; stepGuide(); });
  if ($('gNext')) $('gNext').addEventListener('click', () => { guide.i++; guide.focus = 'gNext'; stepGuide(); });
  // the card is rebuilt at each step: the keyboard stays on the button pressed (or the one that took its place)
  if (guide.focus) { const f = [$(guide.focus), $('gNext'), $('gDone'), $('gPrev')].find((b) => b && !b.disabled); if (f) f.focus({ preventScroll: true }); guide.focus = null; }
  if ($('gDone')) $('gDone').addEventListener('click', () => endGuide());
  $('gEnd').addEventListener('click', () => endGuide());
}
function endGuide(quiet) {
  if (!guide) return;
  guide = null;
  $$('[data-guide]').forEach((b) => b.setAttribute('aria-pressed', 'false'));
  if (quiet) return;
  $('card').hidden = true; selected = null; map.selected = -1; map.sel = null;
  F = DEF(); if (foundMax < 9999) { $('foundBy').value = $('foundBy').max; showFound($('foundBy').max, false); }
  markView('all'); update();
  map.setView({ center: 'Sun', panX: 0, panY: 0 }); animateTo({ viewR: START.viewR, tilt: START.tilt }, 800);
}
$$('[data-guide]').forEach((b) => b.addEventListener('click', () => (guide && guide.id === b.dataset.guide ? endGuide() : startGuide(b.dataset.guide))));

// ---------------------------------------------------------------- measuring: tap two objects (Dec 4, 2026)
const measure = { on: false, a: null, b: null };
function objPos(o) {
  if (o.kind === 'asteroid') return map.asteroidPos(o.k);
  if (o.kind === 'craft') { const c = map.byKey(o.key); return c ? map.pos(c) : null; }
  if (o.kind === 'moon') { const e = map.earthAt(map.jd), m = moonGeo(map.jd); return [e[0] + m[0], e[1] + m[1], e[2] + m[2]]; }
  return o.name === 'Earth' ? map.earthAt(map.jd) : planetPosition(o.name, map.jd);
}
const plainName = (n) => String(n || '').replace(/^\((.*)\)$/, '$1').replace(/\s+\([^)]*\)$/, '');
function measurePick(b) {
  const o = b.kind === 'asteroid' ? { kind: 'asteroid', k: b.k, name: plainName(b.name) } : b.kind === 'craft' ? { kind: 'craft', key: b.key, name: map.byKey(b.key) ? map.byKey(b.key).info.name : b.name } : { kind: b.kind, name: b.name };
  if (!measure.a || measure.b) { measure.a = o; measure.b = null; } else measure.b = o;
  measureText(); map.request();
}
function measureText() {
  const el = $('meas');
  if (!measure.on) { el.hidden = true; return; }
  el.hidden = false;
  // the line is a live region: written only when its words change, not at every frame while time runs
  const say = (t) => { if (el.textContent !== t) el.textContent = t; };
  if (!measure.a) { say('Measuring: tap an asteroid, a planet or a spacecraft'); return; }
  if (!measure.b) { say(`From ${measure.a.name}: now tap a second object`); return; }
  const p = objPos(measure.a), q = objPos(measure.b);
  if (!p || !q) { say('One of the two has no position on this date'); return; }
  const au = dist(p, q), km = au * AU_KM;
  say(`${measure.a.name} to ${measure.b.name}: ${km < 1e7 ? fmt(km) + ' km' : fmt(au, au < 10 ? 3 : 1) + ' au · ' + fmt(km / 1e6) + ' million km'}${au < 0.26 ? ` · ${fmt(au / LD_AU, 1)} Moon distances` : ''} · light takes ${lightText(km)}`);
}
function drawMeasure(m) {
  const p = objPos(measure.a), q = measure.b ? objPos(measure.b) : null;
  if (!p) return;
  const a = m.proj(p[0], p[1], p[2]), ctx = m.ctx, d = m.dpr;
  ctx.save(); ctx.strokeStyle = '#E2C88E'; ctx.lineWidth = 1.4 * d;
  ctx.beginPath(); ctx.arc(a[0], a[1], 7 * d, 0, 7); ctx.stroke();
  if (q) { const b = m.proj(q[0], q[1], q[2]); ctx.setLineDash([5 * d, 4 * d]); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); ctx.setLineDash([]); ctx.beginPath(); ctx.arc(b[0], b[1], 7 * d, 0, 7); ctx.stroke(); }
  ctx.restore();
  if (q && performance.now() - (drawMeasure.t || 0) > 400) { drawMeasure.t = performance.now(); measureText(); }
}
$('measureBtn').addEventListener('click', () => {
  measure.on = !measure.on; measure.a = measure.b = null;
  $('measureBtn').setAttribute('aria-pressed', String(measure.on)); $('map').classList.toggle('measuring', measure.on);
  measureText(); map.request(); mapUi.used();
});

start();
