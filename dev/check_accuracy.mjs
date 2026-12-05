// NASA and ESA Data Projects · dev/check_accuracy.mjs · © 2026 Malcolm Syme · mcsyme11@gmail.com
//
// The accuracy check of the solar system map (added Dec 5, 2026, after the path of the Roman telescope was drawn as a
// huge arc round the Earth that was not its path; docs/CHECKS.md, "The accuracy check"). The page check sees how a page
// looks; this checks that what the map shows is true. It builds the craft with the map's own code
// (spacecraft/spacemap.js, buildCraft, relAt, craftPos and pathPoints) from the data files and checks:
//   source     every craft's position at its sample times is the sample NASA/JPL Horizons gave (no frame or unit slip)
//   reference  the planets, the Moon and a few spacecraft against positions copied from Horizons
//              (dev/accuracy_reference.json), within the stated accuracy of the map's formulas
//   limits     where each kind of craft must be: L1 and L2 craft 0.9 to 2.1 million km from the Earth, on the Sun's side
//              (L1) or the far side (L2); satellites between their perigee and apogee; lunar orbiters close to the Moon;
//              Mars orbiters close to Mars and rovers on its surface; the Voyagers and New Horizons at their distances
//   path       every path line passes through its craft and stays where that kind of craft can be, with no jumps
//   coverage   a note (not a failure, as the data's age depends on the day; the Data health check reports stale data) for
//              each craft with no data for the date shown, and for orbital elements over 14 days old
// A finding listed in dev/known_issues.json (check "accuracy") is printed as known and does not fail the check.
//
//   node dev/check_accuracy.mjs                 now
//   node dev/check_accuracy.mjs 2026-12-24      another date (UTC)

import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { buildCraft, usePlanetData, relAt, craftPos, parentAt, moonGeo, SpaceMap, R_EARTH, R_MOON, R_MARS, AU_KM, TDB_UTC } from '../spacecraft/spacemap.js';
import { planetPosition, keplerPosition, jdFromMs } from '../asteroid-tracker/orbit.js';
import { spacecraftAt } from '../asteroid-tracker/skymap.js';
import { satrecOf } from '../shared/sats.js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const json = (p) => JSON.parse(readFileSync(join(ROOT, p), 'utf8'));
const jdNow = process.argv[2] ? jdFromMs(Date.parse(process.argv[2] + 'T00:00:00Z')) : jdFromMs(Date.now());

const problems = [], notes = [];
const POS = json('spacecraft/data/positions.json');
usePlanetData(POS);                                 // as the map does: the planets from Horizons where the data has them
const fail = (craft, what) => problems.push([craft, what]);
const km = (v) => Math.hypot(...v) * AU_KM;
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const angle = (a, b) => Math.acos(Math.max(-1, Math.min(1, (a[0] * b[0] + a[1] * b[1] + a[2] * b[2]) / (Math.hypot(...a) * Math.hypot(...b))))) * 180 / Math.PI;
const fmt = (n) => Math.round(n).toLocaleString('en-CA');

const craft = buildCraft(json('spacecraft/catalogue.json'), POS, json('spacecraft/data/tle.json'),
  json('spacecraft/past.json'), json('spacecraft/data/routes.json'), satrecOf);
const earth = (jd) => planetPosition('Earth', jd);   // as the map (SolarMap.earthAt outside a tour)
const view = { jd: jdNow, earthAt: earth };
const active = craft.filter((c) => !c.past);

// ---------------------------------------------------------------- source: the samples come back unchanged
// read from the raw file, with Horizons' TDB time moved to UTC here, so a missing, doubled or reversed time shift in
// the map's code fails too
for (const c of active.filter((c) => c.samples)) {
  const raw = POS.craft[c.key], n = raw.xyz.length / 3;
  for (let k = 0; k < n; k += Math.max(1, Math.floor(n / 25))) {
    const jd = raw.jd0 + k * raw.step - TDB_UTC, r = spacecraftAt(c, jd), want = raw.xyz.slice(3 * k, 3 * k + 3).map((v) => v / AU_KM);
    if (!r || km(sub(r, want)) > 0.001) { fail(c.key, `source: at sample ${k} the map is ${r ? fmt(km(sub(r, want))) + ' km' : 'missing'} away from Horizons' sample`); break; }
  }
}

// ---------------------------------------------------------------- check points: Horizons half-way between two samples
// (positions.json "check", since Dec 5, 2026): the map's interpolation against Horizons' own position at that moment
// allowed: Moon and Mars orbiters (5 min samples) 10 km; L1 and L2 craft (6 h) 150 km; TESS (1 h) 400 km; Juno (30 min,
// up to 60 km/s at Jupiter) 3,000 km; craft around the Sun, read from their 2-hour samples around today, 2,000 km
const CHECK_KM = (c) => ({ Moon: 10, Mars: 10, Jupiter: 3000, Sun: 2000, Earth: /^L[12]$/.test(c.info.where || '') ? 150 : 400 })[c.parent];
for (const c of active.filter((c) => c.samples)) {
  const chk = POS.craft[c.key].check;
  if (!chk) continue;
  if (c.parent === 'Sun' && !c.near) { notes.push(`${c.key}: no samples around today this run, so its check point (between samples days apart) is not compared`); continue; }
  const r = relAt(c, chk[0] - TDB_UTC), want = chk.slice(1).map((v) => v / AU_KM);
  if (!r) { fail(c.key, 'check point: outside the samples'); continue; }
  const d = km(sub(r, want)), allowed = CHECK_KM(c);
  if (d > allowed) fail(c.key, `check point: the map is ${fmt(d)} km from Horizons between two samples (allowed ${fmt(allowed)})`);
}

// ---------------------------------------------------------------- reference: against Horizons
// JPL's stated nominal errors of Table 1 (1800-2050) in heliocentric longitude, arcsec (ssd.jpl.nasa.gov/planets/approx_pos.html);
// allowed: three times that, plus 10" (Neptune measured 31" on Dec 5, 2026, against a nominal 10"). A frame or unit
// slip is degrees, far beyond this.
const MAX_ARCSEC = { Mercury: 15, Venus: 20, Earth: 20, Mars: 40, Jupiter: 400, Saturn: 600, Uranus: 50, Neptune: 10 };
const CRAFT_KM = { juno: 20000, voyager1: 2000, newhorizons: 2000, jwst: 200, lro: 5 };   // interpolation of the samples
for (const ep of json('dev/accuracy_reference.json').epochs) {
  const jd = ep.jd_tdb - TDB_UTC;
  for (const [name, ref] of Object.entries(ep.planets_au)) {
    // Horizons' daily planets, read by the map around today: within a few km of Horizons' own value
    if (POS.planets && POS.planets[name]) {
      const s = POS.planets[name], inside = jd > s.jd0 + 1 && jd < s.jd0 + s.step * (s.xyz.length / 3 - 2);
      if (inside) { const d = km(sub(planetPosition(name, jd), ref)); if (d > 300) fail(name, `reference ${ep.tdb}: the map's ${name} (from Horizons' daily positions) is ${fmt(d)} km from Horizons (allowed 300: Mercury moves 4° a day)`); }
    }
    const p = keplerPosition(name, jd), a = angle(p, ref) * 3600, dr = Math.abs(Math.hypot(...p) - Math.hypot(...ref)) / Math.hypot(...ref);
    // the map's Earth is the Earth-Moon barycentre (JPL Table 1): up to 4,700 km from the Earth's centre, 7 arcsec
    if (a > MAX_ARCSEC[name] * 3 + 10 || dr > 0.002) fail(name, `reference ${ep.tdb}: JPL's elements are ${a.toFixed(0)}" and ${(dr * 100).toFixed(2)} % from Horizons (allowed ${MAX_ARCSEC[name] * 3 + 10}"; JPL Table 1: ${MAX_ARCSEC[name]}")`);
  }
  const m = moonGeo(jd).map((v) => v * AU_KM), dm = Math.hypot(...sub(m, ep.moon_km));
  if (dm > 300) fail('Moon', `reference ${ep.tdb}: ${fmt(dm)} km from Horizons (allowed 300)`);
  for (const [key, ref] of Object.entries(ep.craft)) {
    const c = active.find((x) => x.key === key);
    if (!c) { fail(key, `reference ${ep.tdb}: not on the map`); continue; }
    const r = relAt(c, jd);
    if (!r) { notes.push(`${key}: reference ${ep.tdb} is outside its samples, not compared`); continue; }
    if ((ref.center || 'Sun') !== c.parent) { notes.push(`${key}: reference ${ep.tdb} is around ${ref.center}, its data around ${c.parent}; compared by the check points`); continue; }
    const want = ref.au ? ref.au : ref.km.map((v) => v / AU_KM), d = km(sub(r, want));
    if (d > CRAFT_KM[key]) fail(key, `reference ${ep.tdb}: ${fmt(d)} km from Horizons (allowed ${fmt(CRAFT_KM[key])})`);
  }
  // a craft drawn at a planet: the planet's error moves the planet, not the craft (Juno around Jupiter)
  const juno = ep.craft.juno && active.find((x) => x.key === 'juno');
  if (juno && relAt(juno, jd)) {
    const real = km(sub(ep.craft.juno.au, ep.planets_au.Jupiter)), shown = km(sub(craftPos(juno, jd, earth), planetPosition('Jupiter', jd)));
    if (Math.abs(shown - real) > 0.05 * real) fail('juno', `Juno is drawn ${fmt(shown)} km from the map's Jupiter; Horizons has ${fmt(real)} km`);
  }
}

// ---------------------------------------------------------------- limits by kind
const where = (c) => c.info.where || '';
function limit(c, pos, jd, tag, onPath) {
  const P = parentAt(c.parent, jd, earth), r = sub(pos, P), d = km(r);
  if (/^L[12]$/.test(where(c))) {
    // on its path a craft can still be on its way out from the Earth: nearer than 0.9 million km, any direction
    const sunward = earth(jd).map((v) => -v), off = where(c) === 'L1' ? angle(r, sunward) : angle(r, sunward.map((v) => -v));
    if ((!onPath && d < 0.9e6) || d > 2.1e6) return `${tag} ${fmt(d)} km from the Earth (an ${where(c)} craft: 0.9 to 2.1 million)`;
    if (d >= 0.9e6 && off > (onPath ? 60 : 45)) return `${tag} ${off.toFixed(0)}° away from the direction of ${where(c)} (allowed ${onPath ? 60 : 45}°)`;
  } else if (c.rec) {
    const n = c.rec.no / 60, a = Math.cbrt(398600.4418 / (n * n)), e = c.rec.ecco;
    const m = Math.max(60, 0.015 * a), lo = a * (1 - e) - m, hi = a * (1 + e) + m;   // mean elements: the osculating orbit differs a little
    if (d < R_EARTH + 100 || d < lo || d > hi) return `${tag} ${fmt(d - R_EARTH)} km up (its orbit: about ${fmt(lo + m - R_EARTH)} to ${fmt(hi - m - R_EARTH)} km)`;
  } else if (c.parent === 'Moon') {
    if (d < R_MOON + 5 || d > 100000) return `${tag} ${fmt(d - R_MOON)} km above the Moon (a lunar orbiter: 5 to ${fmt(100000 - R_MOON)})`;
  } else if (c.parent === 'Mars') {
    if (c.site || c.info.kind === 'surface') { if (Math.abs(d - R_MARS) > 25) return `${tag} ${fmt(d - R_MARS)} km from Mars's surface (a rover: within 25 km)`; }
    else if (d < R_MARS + 100 || d > 120000) return `${tag} ${fmt(d - R_MARS)} km above Mars (an orbiter: 100 to ${fmt(120000 - R_MARS)})`;
  } else if (c.parent === 'Jupiter') {
    // the cloud tops are 66,854 km from the centre at the poles, where Juno passes; 30-minute samples cut the corner
    if (d < 60000 || d > 15e6) return `${tag} ${fmt(d)} km from Jupiter's centre (a Jupiter orbiter: 60,000 km to 15 million km)`;
  } else if (c.parent === 'Earth') {                 // Earth-centred samples, not at L1 or L2 (TESS)
    if (d < R_EARTH + 100 || d > 500000) return `${tag} ${fmt(d - R_EARTH)} km above the Earth (allowed up to ${fmt(500000 - R_EARTH)})`;
  } else if (c.parent === 'Sun') {
    const au = d / AU_KM, RANGE = { voyager1: [160, 185], voyager2: [130, 155], newhorizons: [55, 75] }[c.key] || [0.04, 60];
    if (au < RANGE[0] || au > RANGE[1]) return `${tag} ${au.toFixed(2)} au from the Sun (allowed ${RANGE[0]} to ${RANGE[1]})`;
  }
  return null;
}
for (const c of active) {
  const r = relAt(c, jdNow);
  if (!r) { notes.push(`${c.key}: coverage: no data for ${new Date((jdNow - 2440587.5) * 864e5).toISOString().slice(0, 16)} UTC${c.local ? ' (the map puts it at the centre of ' + c.parent + ')' : ' (the map leaves it out)'}`); continue; }
  const why = limit(c, craftPos(c, jdNow, earth), jdNow, 'now');
  if (why) fail(c.key, 'limits: ' + why);
  if (c.rec) {
    const age = jdNow - (c.rec.jdsatepoch + (c.rec.jdsatepochF || 0));
    if (age > 14) notes.push(`${c.key}: its orbital elements are ${age.toFixed(0)} days old (SGP4 drifts by kilometres a day)`);
  }
}
// craft in the catalogue that the data leaves out
for (const info of json('spacecraft/catalogue.json').craft) if (!active.some((c) => c.key === info.key)) notes.push(`${info.key}: in the catalogue, but not in the data files, so not on the map`);

// ---------------------------------------------------------------- path lines
for (const c of craft) {
  if (c.past && !c.route) continue;
  const [pts, ahead] = SpaceMap.prototype.pathPoints.call(view, c), all = pts.concat(ahead);
  if (c.past && all.length < 2) { fail(c.key, 'path: its route has no line (a past mission keeps its whole route)'); continue; }
  if (all.length < 2) continue;
  if (!c.past) {
    const here = craftPos(c, jdNow, earth);
    if (here) {
      const near = Math.min(...all.map((p) => km(sub(p, here))));
      if (near > 1) { fail(c.key, `path: the line misses the craft by ${fmt(near)} km`); continue; }
    }
    // a craft around the Sun: its line is its whole journey, from the Earth onwards; only the jumps are checked
    const bad = c.parent === 'Sun' ? null : all.map((p) => limit(c, p, jdNow, 'a point of its path is', true)).find(Boolean);
    if (bad) { fail(c.key, 'path: ' + bad); continue; }
  }
  // no jump: no step longer than a quarter of the whole line's size
  const xs = all.map((p) => p[0]), ys = all.map((p) => p[1]), zs = all.map((p) => p[2]);
  const size = Math.hypot(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys), Math.max(...zs) - Math.min(...zs));
  for (const line of [pts, ahead]) for (let i = 1; i < line.length; i++) {
    const step = km(sub(line[i], line[i - 1]));
    if (step > 0.25 * size * AU_KM && step > 1000) { fail(c.key, `path: a jump of ${fmt(step)} km in the line (the whole line is ${fmt(size * AU_KM)} km)`); i = line.length; }
  }
}

// ---------------------------------------------------------------- the report
const known = (json('dev/known_issues.json').issues || []).filter((k) => k.check === 'accuracy');
const isKnown = ([who, what]) => known.some((k) => k.craft === who && what.startsWith(k.starts || ''));
const fresh = problems.filter((p) => !isKnown(p)), old = problems.filter(isKnown);
console.log(`Accuracy check: ${active.length} spacecraft, ${craft.length - active.length} past missions, the planets and the Moon, on ${new Date((jdNow - 2440587.5) * 864e5).toISOString().slice(0, 16)} UTC.`);
for (const [who, what] of fresh) console.log(`  ${who}: ${what}`);
for (const [who, what] of old) console.log(`  (known) ${who}: ${what}`);
for (const n of notes) console.log(`  note: ${n}`);
console.log(fresh.length ? `Accuracy check: ${fresh.length} to fix.` : 'Accuracy check: no problems.');
process.exit(fresh.length ? 1 : 0);
