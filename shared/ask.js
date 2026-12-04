// NASA and ESA Data Projects · ask.js · questions typed into the site search · © 2026 Malcolm Syme · mcsyme11@gmail.com
//
// Added Dec 4, 2026 (decided by the developer): the site search (shared/finder.js, behind every search box: the top
// bar's, the home page's large one, the panel from the footer and the installed app's bar) understands a question as
// well as a word. understand() turns what was typed into the words to look for:
//   - small typing slips are put right against the site's own words ("wjere" → "where", "astroid" → "asteroid"): one
//     letter wrong, missing, extra or two letters swapped (two such slips in words of seven letters or more);
//   - the words of the question itself are set aside ("I want to learn about the sun" → "sun").
// answers() gives the "Answer" group shown above the results, worked out in the browser from the site's own data files:
//   where the International Space Station (or Tiangong) is now   spacecraft/data/tle.json, SGP4 (shared/sats.js'
//                                                               library), its country or ocean (shared/area.js)
//   the largest near-Earth asteroid known                       asteroid-tracker/data/phys.json (NASA/JPL SBDB)
//   the biggest and the closest asteroid passing soon            asteroid-tracker/data/<year>.json (NASA/JPL CAD)
//   a world, the Sun, the Moon, the aurora, space junk …        the pages about it (TOPICS below)
// Nothing typed leaves the browser here; only the picture search (finder.js) asks NASA's library, as before.

const root = new URL('../', import.meta.url.split('?')[0]);
const VER = new URL(import.meta.url).search;
const href = (u) => new URL(u, root).href;
const fold = (s) => (s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’'‘ʻ]/g, '');
const fmt = (v, d = 0) => Number(v).toLocaleString('en-CA', { minimumFractionDigits: d, maximumFractionDigits: d });
const LD_KM = 384400;

// the words of a question, set aside when looking for pages (the words that say what is asked stay in INTENT below)
const STOP = new Set(('i im ive id want wanna would like to learn about know the a an of on in at for is are was were be been being '
  + 'what whats when where wheres who whos which how why show me tell give find see look looking please can could you do does did '
  + 'there theres any some my us we our it its this that these those and or with from get go page pages site info information '
  + 'explain more much many tell us right now today currently current anything something some thing things will gonna going '
  + 'should shall may might just really very lot lots kind sort type types into onto than then them they their').split(' '));

// what a question asks, by its words
const ASK = {
  where: ['where', 'location', 'position', 'located', 'over', 'above', 'track', 'tracking', 'live'],
  big: ['largest', 'biggest', 'big', 'bigger', 'huge', 'giant', 'large', 'size', 'sized'],
  when: ['when', 'next', 'coming', 'upcoming', 'soon', 'passing', 'pass', 'passes', 'flyby', 'approach', 'week', 'tonight', 'today'],
  close: ['closest', 'nearest', 'close', 'near'],
  hit: ['hit', 'hits', 'impact', 'impacts', 'crash', 'collide', 'collision', 'danger', 'dangerous', 'hazard', 'hazardous', 'threat', 'risk', 'doom', 'killer'],
  far: ['far', 'distance', 'distant', 'away', 'long'],
  see: ['see', 'watch', 'spot', 'visible', 'overhead', 'sky', 'tonight', 'naked', 'eye'],
  weather: ['weather', 'temperature', 'cold', 'hot', 'climate', 'wind', 'dust'],
  pics: ['picture', 'pictures', 'photo', 'photos', 'image', 'images', 'photograph', 'photographs'],
};
const STATION = ['iss', 'station', 'spacestation', 'tiangong'];
const ROCK = ['asteroid', 'asteroids', 'neo', 'neos', 'rock', 'rocks', 'meteor', 'meteors', 'meteoroid'];

// the solar system's worlds: the key used by Compare worlds, the name on the solar system map (null: not drawn there)
const WORLDS = { sun: 'Sun', mercury: 'Mercury', venus: 'Venus', earth: 'Earth', moon: 'Moon', mars: 'Mars', jupiter: 'Jupiter',
  saturn: 'Saturn', uranus: 'Uranus', neptune: 'Neptune', pluto: null };
const ALIAS = { solar: 'sun', sunspot: 'sun', sunspots: 'sun', lunar: 'moon', martian: 'mars', jovian: 'jupiter' };

// the pages about a subject: [title, what it is, address]
const TOPICS = [
  { keys: ['sun', 'solar', 'sunspot', 'sunspots', 'flare', 'flares', 'cme', 'cmes', 'corona'], items: [
    ['The Sun now', 'Flares, the solar wind and storms on the Sun, read live', 'space-weather/'],
    ['Storms from the Sun (lesson)', 'How a flare and a cloud of plasma reach Earth, with real data', 'learn/solar-storms.html'],
    ['The Sun beside Earth', 'Its size, its layers and how long its light takes', 'learn/compare.html?a=sun&b=earth']] },
  { keys: ['moon', 'lunar'], items: [
    ['The Moon, mapped', 'A zoomable map with the landing sites and place names', 'planet-maps/#moon'],
    ['The Moon beside Earth', 'Its size, its layers, its sky and how far it is', 'learn/compare.html?a=moon&b=earth']] },
  { keys: ['mars', 'martian'], items: [
    ['Mars Data', 'Weather measured on Mars by Curiosity and Perseverance', 'mars-data/'],
    ['Mars, mapped', 'A zoomable map with the rover routes and landing sites', 'planet-maps/#mars'],
    ['Mars beside Earth', 'Its size, its air, its sky and how long it takes to get there', 'learn/compare.html?a=mars&b=earth']] },
  { keys: ['aurora', 'auroras', 'borealis', 'australis'], need: [['aurora', 'auroras', 'borealis', 'australis', 'northern', 'southern']], items: [
    ['The aurora now', 'Where the northern and southern lights may be seen, from the latest forecast', 'space-weather/#hAur'],
    ['Storms from the Sun (lesson)', 'Why a storm on the Sun lights up the sky', 'learn/solar-storms.html']] },
  { keys: ['junk', 'debris', 'satellite', 'satellites', 'starlink', 'orbit', 'orbits', 'kessler'], items: [
    ['What’s in orbit', 'Every satellite and piece of space junk on a live globe', 'orbit-watch/tracker.html'],
    ['Close calls and collisions', 'Close passes in orbit, and a collision calculator', 'orbit-watch/collisions.html'],
    ['Cleaning up', 'How orbit could be cleaned up', 'orbit-watch/cleanup.html']] },
  { keys: ['exoplanet', 'exoplanets', 'alien', 'aliens', 'habitable', 'kepler', 'tess', 'trappist'], items: [
    ['Planets around other stars', 'How they are found, and every confirmed planet', 'exoplanets/'],
    ['Every confirmed planet', 'Search and sort them all', 'exoplanets/explorer.html']] },
  { keys: ['comet', 'comets'], items: [
    ['Comets on the solar system map', 'Every comet that comes near Earth, with its orbit', 'map/'],
    ['Near-Earth object (the word, explained)', 'The asteroids and comets that come near Earth', 'learn/glossary.html#neo']] },
  { keys: ['spacecraft', 'probe', 'probes', 'rover', 'rovers', 'mission', 'missions'], items: [
    ['Where the spacecraft are', 'Every active spacecraft on the solar system map', 'map/#spacecraft'],
    ['Timeline', 'Missions and discoveries, year by year', 'learn/timeline.html']] },
];
// a topic is also asked by two words together
const PAIRS = [[['northern', 'southern', 'polar'], ['lights', 'light'], 'aurora'], [['space'], ['junk', 'debris', 'trash'], 'junk'],
  [['planet', 'planets', 'world', 'worlds'], ['other', 'another', 'stars', 'star', 'outside'], 'exoplanet'], [['space'], ['station'], 'station']];

// ---------------------------------------------------------------- typing slips
// Damerau–Levenshtein distance, stopped early once it passes max
function dist(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    let low = Infinity;
    for (let j = 1; j <= b.length; j++) {
      const c = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + c);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
      low = Math.min(low, d[i][j]);
    }
    if (low > max) return max + 1;
  }
  return d[a.length][b.length];
}
const OWN = new Set([...STOP, ...Object.values(ASK).flat(), ...STATION, ...ROCK, ...Object.keys(WORLDS), ...Object.keys(ALIAS),
  ...TOPICS.flatMap((t) => t.keys), ...PAIRS.flatMap(([a, b]) => [...a, ...b])]);
// the nearest known word, when the word typed is not one (short words, numbers and designations are left alone).
// vocab holds names only (spacecraft, asteroids, glossary terms, page titles), never the site's prose, so a real word
// the site does not use is not turned into one it does ("hole" is not read as "home"). Rules (Dec 4, 2026):
//   - one slip in a word of 4 to 6 letters (a four-letter word: a letter changed or two swapped, so "mons" stays),
//     two in a longer one, and a word with two slips keeps its first letter
//   - never only letters added or dropped at the end ("spacex" is not "space", "volcano" is not "volcanoes")
//   - a question's own word (where, what …) only for a word of five letters or more, or two letters swapped
//     ("wjere" is "where", "whta" is "what"; "jwst" and "oort" stay as typed)
function mend(w, vocab) {
  if (w.length < 4 || /\d/.test(w) || OWN.has(w) || vocab.has(w)) return w;
  const max = w.length >= 7 ? 2 : 1;
  // the nearest word; between equally near ones, one of the same length ("wjere" is "where", not "were"), then the
  // question's own words before the names
  let best = w, bd = max + 1, same = false;
  for (const pool of [OWN, vocab]) {
    for (const v of pool) {
      if (Math.abs(v.length - w.length) > max || v[0] !== w[0] && v[1] !== w[1]) continue;
      if (v.startsWith(w) || w.startsWith(v)) continue;
      if (w.length === 4 && v.length !== 4) continue;                // a four-letter word: one letter changed, or two swapped
      const d = dist(w, v, max);
      if (d > max || (d === 2 && v[0] !== w[0])) continue;
      if (STOP.has(v) && w.length < 5 && !(v.length === w.length && [...v].sort().join() === [...w].sort().join())) continue;
      const s = v.length === w.length;
      if (d < bd || (d === bd && s && !same)) { bd = d; best = v; same = s; }
    }
    if (bd === 1 && same) return best;
  }
  return best;
}

/**
 * What was typed, understood: { all, words, fixed, has } — all: every word after the slips are put right; words: the
 * words to look for (the question's own words set aside; all of them if nothing else is left); fixed: [typed, read as].
 */
export function understand(text, vocab = new Set()) {
  const raw = fold(text).replace(/[^a-z0-9\s.-]/g, ' ').split(/\s+/).filter(Boolean);
  const fixed = [];
  const all = raw.map((w) => { const m = mend(w, vocab); if (m !== w) fixed.push([w, m]); return m; });
  const set = new Set(all);
  const has = (list) => list.some((w) => set.has(w));
  const words = all.filter((w) => !STOP.has(w) && /[a-z0-9]/.test(w));
  return { all, words, fixed, has, set };
}

// ---------------------------------------------------------------- data, read once
const jsonCache = new Map();
const getJson = (u) => {
  if (!jsonCache.has(u)) jsonCache.set(u, fetch(href(u), { cache: 'no-cache' }).then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
    .catch((e) => { jsonCache.delete(u); throw e; }));
  return jsonCache.get(u);
};
const day = (ms) => new Date(ms).toLocaleDateString('en-CA', { month: 'long', day: 'numeric', timeZone: 'UTC' });
const plain = (n) => String(n || '').replace(/^\((.*)\)$/, '$1');
// the size of an asteroid from its brightness (H), for an albedo of 0.14 (the lesson "How big is an asteroid?")
const sizeFromH = (h) => 1329 / Math.sqrt(0.14) * 10 ** (-h / 5);
const sizeText = (km) => (km >= 1 ? `${fmt(km, km < 10 ? 1 : 0)} km` : `${fmt(Math.round(km * 1000 / (km < 0.1 ? 1 : 10)) * (km < 0.1 ? 1 : 10))} m`);

// a country's name as it reads in a sentence ("over the United States of America")
const theName = (n) => (/^(United |Republic of |Dem\. Rep\.|Democratic |Central African|Czech|Dominican|Netherlands|Philippines|Bahamas|Gambia|Maldives|Marshall|Solomon|Comoros|Seychelles|Falkland|Faroe|Cayman)/.test(n) ? 'the ' + n : n);
// where a space station is now: over which country or ocean, how high and how fast
async function stationNow(key) {
  const [d, sat, area] = await Promise.all([getJson('spacecraft/data/tle.json'), import(href('shared/vendor/satellite.min.js')), import(href('shared/area.js') + VER)]);
  const t = (d.sats || []).find((s) => s.key === key);
  if (!t) return null;
  const rec = t.omm ? sat.json2satrec(t.omm) : sat.twoline2satrec(t.line1, t.line2);
  const now = new Date(), pv = sat.propagate(rec, now);
  if (!pv || !pv.position) return null;
  const g = sat.eciToGeodetic(pv.position, sat.gstime(now));
  const lat = g.latitude * 180 / Math.PI, lon = ((g.longitude * 180 / Math.PI + 540) % 360) - 180;
  const v = Math.hypot(pv.velocity.x, pv.velocity.y, pv.velocity.z);
  return { lat, lon, km: g.height, v, where: await area.areaOf(lat, lon), fmtLL: area.fmtLL, link: area.earthMapLink(lat, lon), epoch: t.epoch };
}

// the passes of the next `days` days within 10 Moon distances (the files the map and the tracker read)
async function passes(days) {
  const now = Date.now(), years = [...new Set([0, days].map((dd) => new Date(now + dd * 86400000).getUTCFullYear()))];
  const files = await Promise.all(years.map((y) => getJson(`asteroid-tracker/data/${y}.json`).catch(() => null)));
  const out = [];
  for (const f of files) for (const r of f ? f.rows : []) {
    if (r[1] < now || r[1] > now + days * 86400000) continue;
    out.push({ name: plain(r[0]), t: r[1], ld: r[2], h: r[3], km: r[4] || (r[3] ? sizeFromH(r[3]) : null), measured: !!r[4], des: String(r[5]) });
  }
  return out;
}
const passLink = (p) => `map/?view=1&sel=a:${encodeURIComponent(p.des)}&c=Earth&r=${Math.max(0.01, p.ld * LD_KM / 149597870.7 * 2.5).toFixed(4)}&date=${new Date(p.t).toISOString().slice(0, 16)}Z`;

/**
 * The "Answer" group for what was understood: a list of { k, t, d, u }, worked out from the site's data (an empty list
 * if the question is not one of these). ctx.asteroidName(number) names a numbered asteroid.
 */
export async function answers(u, ctx = {}) {
  const out = [], { has, set } = u;
  // rank: 3 what was asked first ("when can I see it"), 2 worked out from data, 1 the pages about it
  const put = (t, d, link, rank = 1) => { if (!out.some((x) => x.u === link)) out.push({ k: '', t, d, u: link, rank }); };
  const pair = (a, b) => has(a) && has(b);
  const station = set.has('tiangong') ? 'tiangong' : has(['iss', 'spacestation']) || pair(['space', 'international'], ['station']) || set.has('station') ? 'iss' : null;
  const rock = has(ROCK);
  const jobs = [];

  // a space station: where it is now; when to see it
  if (station) {
    const name = station === 'iss' ? 'The International Space Station' : 'China’s Tiangong space station';
    if (has(ASK.see) && !has(ASK.where)) put(`When to see ${station === 'iss' ? 'the space station' : 'Tiangong'} from where you are`, 'Sky Finder lists its passes over you, and where to look', 'sky-finder/', 3);
    jobs.push(stationNow(station).then((s) => {
      if (!s) return;
      put(`${name} is over ${theName(s.where)} right now`, `${s.fmtLL(s.lat, s.lon)}, ${fmt(s.km)} km up, moving at ${fmt(s.v, 1)} km/s; worked out from CelesTrak’s orbital elements of ${String(s.epoch || '').slice(0, 10)}. Open the Earth map at that spot.`, s.link, 2);
    }).catch(() => {}));
    put(`Follow ${station === 'iss' ? 'it' : 'Tiangong'} on the solar system map`, 'Around Earth, with every other spacecraft', `map/?view=1&sel=s:${station}`);
    if (!has(ASK.see)) put('When to see it from where you are', 'Sky Finder lists its passes over you, and where to look', 'sky-finder/');
  }

  // asteroids: the largest known, the biggest and the closest passing soon, the impact risk
  if (rock || (has(ASK.big) && set.has('neo'))) {
    const soonFirst = has(ASK.when) || has(ASK.close);
    if (has(ASK.big)) {
      const known = getJson('asteroid-tracker/data/phys.json').then((d) => {
        const i = d.fields.indexOf('diameter'), j = d.fields.indexOf('des');
        const top = d.rows.filter((r) => r[i]).sort((a, b) => b[i] - a[i])[0];
        if (!top) return null;
        const des = String(top[j]), name = /^\d+$/.test(des) && ctx.asteroidName ? ctx.asteroidName(Number(des)) : null;
        return { t: `The largest near-Earth asteroid known: ${des}${name ? ' ' + name : ''}, about ${fmt(top[i], 0)} km across`,
          d: `From the sizes of ${fmt(d.rows.length)} near-Earth asteroids in NASA/JPL’s Small-Body Database. The largest body of the main belt, beyond Mars, is the dwarf planet Ceres, about 940 km across.`,
          u: /^\d+$/.test(des) ? `asteroid-tracker/object.html?id=${2000000 + Number(des)}` : `map/?view=1&sel=a:${encodeURIComponent(des)}` };
      }).catch(() => null);
      const coming = passes(30).then((list) => {
        const sized = list.filter((p) => p.km).sort((a, b) => b.km - a.km)[0];
        return sized ? { t: `The biggest passing within 10 Moon distances in the next 30 days: ${sized.name}, about ${sizeText(sized.km)} across`,
          d: `On ${day(sized.t)}, ${fmt(sized.ld, 1)} Moon distances from Earth (NASA/JPL close-approach data; its size ${sized.measured ? 'measured' : 'estimated from its brightness'}). Open it on the map at that moment.`,
          u: passLink(sized) } : null;
      }).catch(() => null);
      jobs.push(Promise.all(soonFirst ? [coming, known] : [known, coming]).then((xs) => xs.filter(Boolean).forEach((x) => put(x.t, x.d, x.u, 2))));
    } else if (has(ASK.when) || has(ASK.close)) {
      jobs.push(passes(7).then((list) => {
        const near = list.sort((a, b) => a.ld - b.ld)[0];
        if (near) put(`Closest this week: ${near.name}, ${fmt(near.ld, 1)} Moon distances from Earth on ${day(near.t)}`,
          `${list.length} asteroid${list.length === 1 ? '' : 's'} pass within 10 Moon distances in the next 7 days (NASA/JPL close-approach data). Open it on the map at that moment.`, passLink(near), 2);
      }).catch(() => {}));
      put('Every asteroid passing this week', 'Earth’s neighbourhood on the solar system map, with the list of passes', 'map/#week');
    }
    if (has(ASK.hit)) {
      put('Impact risk', 'Every known asteroid with a chance of hitting Earth, as NASA’s Sentry and ESA’s risk list rate it', 'asteroid-tracker/tracker.html#risk');
      put('Hazardous asteroids on the map', 'The potentially hazardous asteroids and their orbits', 'map/#hazardous');
    }
    if (!out.length && !jobs.length) put('Asteroid Tracker', 'Near-Earth asteroids by size and distance: this week, by year, impact risk', 'asteroid-tracker/');
  }

  // a world of the solar system: its pages, how big and how far
  const world = [...set].map((w) => (WORLDS[w] !== undefined ? w : ALIAS[w])).find((w) => w && w !== 'earth');
  if (world) {
    const name = world === 'sun' ? 'The Sun' : world === 'moon' ? 'The Moon' : world[0].toUpperCase() + world.slice(1);
    if (has(ASK.far)) put(`How far is ${name.replace(/^The /, 'the ')}?`, 'Light, an airliner and the spacecraft that went there', `learn/compare.html?a=${world}&b=earth#go`);
    if (has(ASK.big)) put(`How big is ${name.replace(/^The /, 'the ')}?`, 'Beside Earth, figure by figure', `learn/compare.html?a=${world}&b=earth#measure`);
    if (world === 'mars' && has(ASK.weather)) put('Weather on Mars', 'Measured by Curiosity and Perseverance, cleaned and charted', 'mars-data/');
  }
  if (has(ASK.weather) && (set.has('space') || world === 'sun')) put('Space weather now', 'Flares, the solar wind, storms and the aurora', 'space-weather/');

  // the pages about the subject
  const topicWords = new Set([...set, ...PAIRS.filter(([a, b]) => has(a) && has(b)).map(([, , k]) => k)]);
  for (const tp of TOPICS) {
    if (tp.keys.some((k) => topicWords.has(k))) for (const [t, d, link] of tp.items) put(t, d, link);
  }
  if (world && !['sun', 'moon', 'mars'].includes(world)) {
    put(`${world[0].toUpperCase() + world.slice(1)} beside Earth`, 'Its size, its layers, its air, its moons and how long it takes to get there', `learn/compare.html?a=${world}&b=earth`);
    if (WORLDS[world]) put(`${WORLDS[world]} on the solar system map`, 'Where it is today, with its orbit', `map/?view=1&sel=p:${WORLDS[world]}`);
  }
  if (has(ASK.pics) && u.words.some((w) => !ASK.pics.includes(w))) {
    const what = u.words.filter((w) => !ASK.pics.includes(w)).map((w) => (w === 'sun' || w === 'moon' ? 'the ' + w[0].toUpperCase() + w.slice(1) : WORLDS[w] !== undefined ? w[0].toUpperCase() + w.slice(1) : w)).join(' ');
    put(`Pictures of ${what}`, 'NASA’s and ESA’s pictures, in the Image Explorer’s library', `image-explorer/explore.html?q=${encodeURIComponent(what)}#library`, 3);
  }

  await Promise.all(jobs);
  // what was asked, then the answers worked out from data, then the pages (in the order they were put)
  return out.map((x, i) => [x, i]).sort((a, b) => b[0].rank - a[0].rank || a[1] - b[1]).slice(0, 5).map(([{ rank, ...x }]) => x);
}
