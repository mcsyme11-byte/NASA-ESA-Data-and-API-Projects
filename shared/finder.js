// NASA and ESA Data Projects · finder.js · the site's search engine · © 2026 Malcolm Syme · mcsyme11@gmail.com
//
// One engine for both searches (Dec 3, 2026): the panel opened from the top bar (shared/search.js) and the large search
// on the home page (shared/home.js). As you type it lists, in groups:
//   Pages        every page, its sections and the views in the footer        shared/search.json (dev/build_search.py)
//   Words        the glossary                                                 shared/search.json (from learn/glossary.html)
//   Asteroids    well-known near-Earth asteroids, each opening its own page   the list below
//   Planets      every confirmed planet around another star                  exoplanets/data/planets.json (once 2 letters are typed)
//   Spacecraft   the spacecraft of the solar system map                     shared/search.json
//   Pictures     NASA's Image and Video Library, as thumbnails               images-api.nasa.gov (once 3 letters are typed)
// The first five are searched in the browser. For the pictures, the words typed are sent to NASA's library, the same
// service the Image Explorer's picture library uses (the Privacy page says so); nothing else leaves the browser.
// Since Dec 4, 2026 a question is understood as well as a word (shared/ask.js): typing slips are put right, the words
// of the question are set aside ("I want to learn about the sun" looks for "sun"), and an "Answer" group above the
// results answers it from the site's own data where it can (where the space station is now, the largest asteroid);
// a result needs every word looked for, or, when none has them all, most of them.

const root = new URL('../', import.meta.url.split('?')[0]);
const VER = new URL(import.meta.url).search;
const askP = import(new URL('ask.js' + VER, import.meta.url).href);

export const fold = (s) => (s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’'‘ʻ]/g, '');
export const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const href = (u) => new URL(u, root).href;

// well-known near-Earth asteroids: name, number (their NASA page is object.html?id=2000000 + the number)
const ASTEROIDS = [['Eros', 433], ['Ganymed', 1036], ['Amor', 1221], ['Icarus', 1566], ['Geographos', 1620], ['Apollo', 1862],
  ['Sisyphus', 1866], ['Aten', 2062], ['Florence', 3122], ['Phaethon', 3200], ['Cruithne', 3753], ['Toutatis', 4179],
  ['Nereus', 4660], ['Castalia', 4769], ['Itokawa', 25143], ['Didymos', 65803], ['Hermes', 69230], ['Apophis', 99942],
  ['Bennu', 101955], ['Ryugu', 162173], ['Kamoʻoalewa', 469219]];

// one load, shared by every search started while it runs (Dec 3, 2026: a second search started during the load must
// wait for it, not search an empty list); a load that fails is tried again by the next search
let basePromise = null;
function loadBase() {
  if (!basePromise) basePromise = readBase().then((b) => { if (!b.ok) basePromise = null; return b; });
  return basePromise;
}
async function readBase() {
  const base = { pages: [], terms: [], craft: [], asteroids: [], ok: false };
  try {
    const d = await (await fetch(new URL('search.json' + VER, import.meta.url), { cache: 'no-cache' })).json();
    for (const p of d.pages) {
      base.pages.push({ t: p.t, u: p.u, d: p.d, k: p.k, hay: fold([p.t, p.d, p.k, p.a || ''].join(' ')), page: true, top: p.top || 0 });
      for (const [h, id] of p.h || []) base.pages.push({ t: h, u: p.u + '#' + id, d: p.t, k: p.k, hay: fold(h + ' ' + p.t + ' ' + p.k), sub: true });
    }
    for (const c of d.craft || []) base.craft.push({ t: c.t, u: c.u, d: c.d, k: 'Spacecraft', hay: fold([c.t, c.a || '', c.d].join(' ')) });
    for (const w of d.terms || []) base.terms.push({ t: w.t + (w.a ? ` (${w.a})` : ''), u: w.u, d: w.d, k: 'Glossary', hay: fold([w.t, w.a || '', w.d].join(' ')) });
    base.ok = true;
  } catch { /* the list could not be loaded: the groups stay empty */ }
  // the site's own words, for putting typing slips right (shared/ask.js)
  base.vocab = new Set();
  const NOT = new Set(['home', 'what', 'where', 'this', 'with', 'from', 'about', 'every', 'their']);
  for (const x of [...base.pages.filter((p) => p.page), ...base.terms, ...base.craft]) {
    for (const w of fold(x.t).split(/[^a-z0-9]+/)) if (w.length >= 4 && !/\d/.test(w) && !NOT.has(w)) base.vocab.add(w);
  }
  for (const [n] of ASTEROIDS) base.vocab.add(fold(n));
  base.asteroids = ASTEROIDS.map(([n, num]) => ({ t: `${num} ${n}`, u: `asteroid-tracker/object.html?id=${2000000 + num}`,
    d: 'Near-Earth asteroid: its orbit, its passes, its size and its risk', k: 'Asteroid', hay: fold(`${n} ${num}`) }));
  return base;
}

let planets = null;
function loadPlanets() {
  if (!planets) planets = import(href('exoplanets/data.js') + VER).then((m) => m.loadPlanets().then((d) => ({ d, url: m.planetUrl })))
    .then(({ d, url }) => d.list.map((p) => ({ t: p.name, u: 'exoplanets/' + url(p.name),
      d: `${p.host ? 'Around ' + p.host + ', ' : ''}found in ${p.year || '?'}${p.dist ? `, ${Math.round(p.dist * 3.26156).toLocaleString('en-CA')} light years away` : ''}`,
      k: 'Planet', hay: fold(p.name + ' ' + (p.host || '')) })))
    .catch(() => []);
  return planets;
}

function score(it, words, q) {
  const t = fold(it.t);
  let s = 0;
  for (const w of words) {
    // a word of three letters or fewer starts a word ("iss" is not found inside "missions")
    if (w.length <= 3 ? !(' ' + it.hay).includes(' ' + w) : !it.hay.includes(w)) return 0;
    s += t.startsWith(w) ? 30 : (' ' + t).includes(' ' + w) ? 22 : t.includes(w) ? 14 : 4;
  }
  if (t === q) s += 60; else if (t.startsWith(q)) s += 25;
  if (it.page) s += 8;
  if (it.sub) s -= 3;
  return s;
}
// with several words and no result holding them all: the results holding most of them, ranked below (Dec 4, 2026)
function scoreSome(it, words) {
  const t = fold(it.t), long = words.filter((w) => w.length >= 3);
  let s = 0, n = 0;
  for (const w of long) if (w.length === 3 ? (' ' + it.hay).includes(' ' + w) : it.hay.includes(w)) { n++; s += (' ' + t).includes(' ' + w) ? 22 : 8; }
  return long.length && n >= Math.max(1, Math.ceil(long.length / 2)) ? s - 10 : 0;
}
// the best n, each title shown once in its group (What's new names a project in several of its sections)
const best = (list, words, q, n) => {
  const seen = new Set();
  let scored = list.map((x) => [score(x, words, q), x]).filter(([s]) => s > 0);
  if (!scored.length && words.length > 1) scored = list.map((x) => [scoreSome(x, words), x]).filter(([s]) => s > 0);
  return scored.sort((a, b) => b[0] - a[0])
    .filter(([, x]) => { const k = x.k + '|' + fold(x.t); if (seen.has(k)) return false; seen.add(k); return true; })
    .slice(0, n).map(([, x]) => x);
};

// NASA's Image and Video Library: the first pictures for the words, as thumbnails
const picCache = new Map();
async function pictures(q, signal) {
  const key = fold(q);
  if (picCache.has(key)) return picCache.get(key);
  const u = new URL('https://images-api.nasa.gov/search');
  u.searchParams.set('q', q);
  u.searchParams.set('media_type', 'image');
  u.searchParams.set('page_size', '12');
  const r = await fetch(u, { signal });
  if (!r.ok) throw new Error(r.status);
  const j = await r.json();
  const out = (j.collection.items || []).slice(0, 12).map((it) => {
    const d = (it.data || [])[0] || {};
    const thumb = ((it.links || []).find((l) => l.render === 'image') || {}).href;
    return thumb && { t: d.title || d.nasa_id, img: thumb.replace(/^http:/, 'https:'), when: (d.date_created || '').slice(0, 4),
      u: `image-explorer/explore.html?q=${encodeURIComponent(q)}#library` };
  }).filter(Boolean);
  picCache.set(key, out);
  return out;
}

/** The starting list (nothing typed): the projects and tools, in the menu's order. */
export async function start() {
  const b = await loadBase();
  return [{ key: 'start', label: 'Where to start', items: b.pages.filter((x) => x.top).sort((a, c) => a.top - c.top) }];
}

/**
 * Searches for q. onUpdate(groups, done) is called at once with what the browser holds, then again as the planets
 * and the pictures arrive. Returns a function that stops the pending lookups.
 */
export function find(q, onUpdate, { pics = true, perGroup = 5 } = {}) {
  const ctl = new AbortController();
  const typed = q.trim();
  let stopped = false;
  (async () => {
    const [b, ask] = await Promise.all([loadBase(), askP]);
    if (stopped) return;
    // what was typed, understood: slips put right, the question's own words set aside
    const u = ask.understand(typed, b.vocab), words = u.words, qf = words.join(' '), none = !words.length;
    const text = u.has(['picture', 'pictures', 'photo', 'photos', 'image', 'images']) ? words.filter((w) => !/^(pictures?|photos?|images?)$/.test(w)).join(' ') || qf : qf;
    const groups = [
      { key: 'answer', label: 'Answer', items: [], wait: true },
    ].concat(none ? [] : [
      { key: 'pages', label: 'Pages', items: best(b.pages, words, qf, perGroup + 2) },
      { key: 'terms', label: 'Words, explained', items: best(b.terms, words, qf, 3) },
      { key: 'asteroids', label: 'Asteroids', items: best(b.asteroids, words, qf, 4) },
      { key: 'planets', label: 'Planets around other stars', items: [], wait: words.length && qf.length >= 2 },
      { key: 'craft', label: 'Spacecraft', items: best(b.craft, words, qf, 4) },
      { key: 'pics', label: 'Pictures from NASA’s library', items: [], wait: pics && text.length >= 3, more: text.length >= 3
        ? { t: `Search every NASA and ESA picture for “${text}”`, u: `image-explorer/explore.html?q=${encodeURIComponent(text)}#library` } : null },
    ]);
    const send = (done) => {
      if (stopped) return;
      // the answer group waits quietly (no "Looking…" line); the words read differently from what was typed, said above
      const out = groups.filter((g) => g.items.length || (g.wait && g.key !== 'answer') || g.more);
      out.marks = words;
      if (u.fixed.length) out.readAs = u.all.join(' ');
      onUpdate(out, done);
    };
    send(false);
    const [A, , , , P, , G] = groups;
    const jobs = [ask.answers(u, { asteroidName: (num) => (ASTEROIDS.find(([, n]) => n === num) || [])[0] })
      .then((list) => { A.items = list; }).catch(() => {}).finally(() => { A.wait = false; send(false); })];
    if (P && P.wait) jobs.push(loadPlanets().then((list) => { P.items = best(list, words, qf, 4); P.wait = false; send(false); }));
    if (G && G.wait) {
      jobs.push(new Promise((r) => setTimeout(r, 280)).then(() => (stopped ? [] : pictures(text, ctl.signal)))
        .then((list) => { G.items = list; }).catch(() => { G.failed = true; })
        .finally(() => { G.wait = false; send(false); }));
    }
    await Promise.allSettled(jobs);
    send(true);
  })();
  return () => { stopped = true; ctl.abort(); };
}

// ---- drawing the results (the same in the panel and on the home page)
// the words found are marked on the text as it is shown: matched letter by letter without accents (Kamoʻoalewa is
// found and marked by "kamooalewa"), then escaped piece by piece, so a mark never lands inside an escaped "&amp;"
function mark(textIn, words) {
  const chars = [...String(textIn ?? '')];
  let folded = '';
  const at = [];                                     // for each letter of the folded text, its letter in the text shown
  chars.forEach((c, i) => { for (const f of fold(c)) { folded += f; at.push(i); } });
  const on = new Array(chars.length).fill(false);
  for (const w of words) {
    if (w.length < 2) continue;
    for (let k = folded.indexOf(w); k >= 0; k = folded.indexOf(w, k + 1)) for (let j = k; j < k + w.length; j++) on[at[j]] = true;
  }
  chars.forEach((c, i) => { if (!on[i] && !fold(c) && on[i - 1] && on[i + 1]) on[i] = true; });   // Kamoʻoalewa marked whole
  let out = '', open = false;
  chars.forEach((c, i) => {
    if (on[i] !== open) { out += on[i] ? '<mark>' : '</mark>'; open = on[i]; }
    out += esc(c);
  });
  return open ? out + '</mark>' : out;
}
/** The groups as HTML: lists of links, and a row of thumbnails for the pictures. Every result is an a.hit or a.fpic,
 *  with role="option" inside role="group" (the results box itself is the role="listbox" the search box controls);
 *  `ids` starts each result's id, so two result boxes on one page never share one. */
export function draw(groups, q, ids = 'fh') {
  const words = groups.marks || fold(q).split(/\s+/).filter(Boolean);
  let n = 0;
  const read = groups.readAs ? `<p class="fg-read" aria-hidden="true">Searched for “${esc(groups.readAs)}”</p>` : '';
  return read + groups.map((g) => {
    const head = `<p class="fg-head" aria-hidden="true">${esc(g.label)}</p>`, grp = `role="group" aria-label="${esc(g.label)}"`;
    if (g.key === 'pics') {
      const body = g.items.length
        ? `<div class="fpics" role="presentation">${g.items.map((p) => `<a class="fpic" id="${ids}-${n++}" role="option" href="${esc(href(p.u))}"><img src="${esc(p.img)}" alt="" loading="lazy" referrerpolicy="no-referrer"><span>${esc(p.t)}</span></a>`).join('')}</div>`
        : g.wait ? '<p class="fg-wait">Looking in NASA’s library…</p>' : g.failed ? '<p class="fg-wait">NASA’s library can’t be reached just now.</p>' : '<p class="fg-wait">No pictures for these words.</p>';
      const more = g.more ? `<ul class="hits" role="presentation"><li role="presentation"><a class="hit more" id="${ids}-${n++}" role="option" href="${esc(href(g.more.u))}"><span class="ht">${esc(g.more.t)}</span></a></li></ul>` : '';
      return `<div class="fgroup pics" ${grp}>${head}${body}${more}</div>`;
    }
    const body = g.items.length ? `<ul class="hits" role="presentation">${g.items.map((x) => `<li role="presentation"><a class="hit" id="${ids}-${n++}" role="option" href="${esc(href(x.u))}">`
      + `<span class="ht">${x.k ? `<span class="hk">${esc(x.k)}</span>` : ''}${mark(x.t, words)}</span>`
      + (x.d ? `<span class="hs">${mark(x.d, words)}</span>` : '') + '</a></li>').join('')}</ul>`
      : '<p class="fg-wait">Looking…</p>';
    return `<div class="fgroup" ${grp}>${head}${body}</div>`;
  }).join('');
}
/** How many results the groups hold. */
export const count = (groups) => groups.reduce((a, g) => a + g.items.length, 0);
