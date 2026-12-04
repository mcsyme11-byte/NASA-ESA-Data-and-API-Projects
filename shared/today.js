// NASA and ESA Data Projects · today.js · the home page's "Today in space" · © 2026 Malcolm Syme · mcsyme11@gmail.com
//
// Six cards, each a live figure from a file the site's data jobs already keep (no new source, nothing called from
// the visitor's browser but these files and, for the photo, NASA's picture of it):
//   asteroid  asteroid-tracker/data/soon.json      the closest pass of the next 7 days (NASA/JPL close-approach data)
//   sun       space-weather/data/latest.json       the latest measured Kp, and the flares of the past 7 days (DONKI)
//   orbit     orbit-watch/data/heights.json, close.json   objects tracked; the closest pass of the coming week
//   photo     image-explorer/data/astronaut.json   the newest photo of the Earth from the space station
//   mars      planet-maps/data/routes.json         the rovers' latest sols and distance driven
//   planets   exoplanets/data/summary.json         planets confirmed, and this year's
// A card whose file cannot be loaded says so in its own line; the rest are unaffected. Every card has its final
// height before the figures arrive (shared/theme.css, .card.now), so nothing on the page moves.

const root = new URL('../', import.meta.url);
const DAY = 86400000, LD_KM = 384400, AU_KM = 149597870.7;
const fmt = (n, d = 0) => Number(n).toLocaleString('en-CA', { minimumFractionDigits: d, maximumFractionDigits: d });
const day = (t) => new Date(t).toLocaleDateString('en-CA', { month: 'long', day: 'numeric' });
const ago = (t) => {
  const h = (Date.now() - t) / 3600000;
  return h < 1 ? 'in the past hour' : h < 36 ? `${Math.round(h)} hours ago` : `${Math.round(h / 24)} days ago`;
};
const json = async (p) => { const r = await fetch(new URL(p, root)); if (!r.ok) throw new Error(r.status); return r.json(); };

function fill(key, value, unit, line) {
  const card = document.querySelector(`[data-now="${key}"]`);
  if (!card) return;
  const v = card.querySelector('.now-v');
  v.textContent = value;
  if (unit) v.append(Object.assign(document.createElement('small'), { textContent: unit }));
  card.querySelector('p').textContent = line;
}
const failed = (key) => () => fill(key, '–', '', 'Not available just now: the copy of this data could not be loaded.');

const gName = (k) => (k >= 9 ? 'G5, extreme storm' : k >= 8 ? 'G4, severe storm' : k >= 7 ? 'G3, strong storm' : k >= 6 ? 'G2, moderate storm'
  : k >= 5 ? 'G1, minor storm' : k >= 4 ? 'active' : 'quiet');
const kpText = (k) => { const n = Math.round(k * 3) / 3, w = Math.round(n), f = n - w; return f > 0.1 ? `${w}+` : f < -0.1 ? `${w}−` : `${w}`; };

json('asteroid-tracker/data/soon.json').then((d) => {
  const now = Date.now();
  const due = d.rows.filter((r) => r[1] >= now && r[1] <= now + 7 * DAY);
  if (!due.length) { fill('asteroid', 'None', '', 'No asteroid is due within 10 Moon distances in the next 7 days.'); return; }
  const [name, t, ld, , , des] = due.reduce((a, b) => (b[2] < a[2] ? b : a));
  const who = name.startsWith('(') ? `Asteroid ${des || name.slice(1, -1)}` : name;
  const km = ld * LD_KM;
  fill('asteroid', fmt(ld, ld < 10 ? 1 : 0), 'Moon distances', `${who} passes on ${day(t)}, ${km >= 1e6 ? fmt(km / 1e6, 2) + ' million' : fmt(Math.round(km / 1000) * 1000)} km from the Earth.`);
  // (Dec 4, 2026) the card opens the solar system map at the moment of the pass, around Earth, with the asteroid picked
  const card = document.querySelector('[data-now="asteroid"]');
  if (card && des) card.href = new URL(`map/?view=1&sel=a:${encodeURIComponent(des)}&c=Earth&r=${Math.max(0.01, ld * LD_KM / AU_KM * 2.5).toPrecision(3)}&date=${new Date(t).toISOString().slice(0, 16)}Z`, root).href;
}).catch(failed('asteroid'));

json('space-weather/data/latest.json').then((d) => {
  const now = Date.now();
  const kp = (d.kp || []).filter((x) => x.kind === 'obs' && x.t <= now).pop();
  const fl = ((d.ev && d.ev.flares) || []).filter((x) => x.t >= now - 7 * DAY).sort((a, b) => b.t - a.t);
  const flares = fl.length ? `Latest flare ${fl[0].cls}, ${ago(fl[0].t)}; ${fl.length} this week.` : 'No flares in the past 7 days.';
  if (kp) fill('sun', `Kp ${kpText(kp.kp)}`, gName(kp.kp), flares);
  else fill('sun', fl.length ? fl[0].cls : '–', fl.length ? 'latest flare' : '', flares);
}).catch(failed('sun'));

Promise.all([json('orbit-watch/data/heights.json'), json('orbit-watch/data/close.json').catch(() => null)]).then(([h, c]) => {
  const total = h.total.reduce((a, b) => a + b, 0);
  const work = h.total[h.kinds.indexOf('working satellites')], junk = h.total[h.kinds.indexOf('debris')];
  // the closest pass between two objects moving past each other (docked craft, a few metres apart, are left out)
  const pass = c && (c.byRange || []).filter((x) => x.kms > 0.1 && x.tca >= Date.now()).sort((a, b) => a.km - b.km)[0];
  fill('orbit', fmt(total), 'objects tracked', `${fmt(work)} working satellites, ${fmt(junk)} pieces of debris`
    + (pass ? `; closest pass ${fmt(pass.km * 1000)} m.` : '.'));
}).catch(failed('orbit'));

json('image-explorer/data/astronaut.json').then((d) => {
  const f = d.fields, rows = d.photos || [];
  if (!rows.length) throw new Error('none');
  const i = (k) => f.indexOf(k);
  const p = rows[0];
  const week = rows.filter((r) => Date.parse(r[i('date (UTC)')]) >= Date.now() - 7 * DAY).length;
  const lat = p[i('lat')], lon = p[i('lon')];
  const where = p[i('place')] || `${fmt(Math.abs(lat), 1)}° ${lat >= 0 ? 'N' : 'S'}, ${fmt(Math.abs(lon), 1)}° ${lon >= 0 ? 'E' : 'W'}`;
  fill('photo', fmt(week || rows.length), week ? 'photos this week' : 'photos', `The newest, taken on ${day(Date.parse(p[i('date (UTC)')]))} over ${where}.`);
  // (Dec 4, 2026) the card opens the Earth map where the newest photo was taken, on its day
  const pc = document.querySelector('[data-now="photo"]');
  if (pc) pc.href = new URL(`image-explorer/explore.html?at=${lat.toFixed(4)},${lon.toFixed(4)}&photo=${encodeURIComponent(p[0])}#earth`, root).href;
  const img = document.querySelector('[data-now="photo"] .now-pic');
  if (img && p[i('small image')]) {
    img.onload = () => { img.hidden = false; };
    img.onerror = () => { img.remove(); };
    img.src = 'https://eol.jsc.nasa.gov/DatabaseImages/' + p[i('small image')];
  }
}).catch(failed('photo'));

json('planet-maps/data/routes.json').then((d) => {
  const c = d.rovers.curiosity, p = d.rovers.perseverance;
  fill('mars', `Sol ${fmt(c.sol)}`, 'for Curiosity', `Curiosity has driven ${fmt(c.driven_m / 1000, 1)} km`
    + (p ? `, Perseverance ${fmt(p.driven_m / 1000, 1)} km, on sol ${fmt(p.sol)}.` : '.'));
}).catch(failed('mars'));

json('exoplanets/data/summary.json').then((d) => {
  const y = String(new Date().getUTCFullYear());
  const thisYear = Object.values(d.years[y] || {}).reduce((a, b) => a + b, 0);
  fill('planets', fmt(d.total), 'planets', `confirmed around other stars; ${fmt(thisYear)} of them in ${y}${d.hz && d.hz.nasa ? `, ${d.hz.nasa} in the habitable zone` : ''}.`
    .replace(/^c/, 'C'));
}).catch(failed('planets'));
