// NASA and ESA Data Projects · home.js · the home page's search and photos · © 2026 Malcolm Syme · mcsyme11@gmail.com
//
// Added Dec 3, 2026:
//   - the large search under the page's heading: the site's search engine (shared/finder.js, the same as the search
//     panel), with its results in a floating panel; ↑ ↓ choose, Enter opens, Esc closes; the ideas under the box
//     search for themselves;
//   - "The Earth from the space station": the eight newest photos taken by astronauts, from the Image Explorer's daily
//     copy of NASA's Gateway to Astronaut Photography of Earth (image-explorer/data/astronaut.json); each opens large in
//     a panel, with a link to the photo's own page at NASA.

const VER = new URL(import.meta.url).search;
const root = new URL('../', import.meta.url.split('?')[0]);
import { areaOf, fmtLL, earthMapLink, copyThenGo } from './area.js?v=2026120401';
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// ---------------------------------------------------------------- the large search
const box = $('finderQ'), out = $('finderResults'), finder = $('finder');
if (box && out) {
  const enginePromise = import(new URL('finder.js' + VER, import.meta.url).href);
  let stop = null, cur = 0;
  const open = (yes) => { out.hidden = !yes; box.setAttribute('aria-expanded', String(yes)); if (!yes) box.removeAttribute('aria-activedescendant'); };
  const choose = (i) => {
    const as = [...out.querySelectorAll('a.hit, a.fpic')];
    if (!as.length) return;
    cur = (i + as.length) % as.length;
    as.forEach((a, j) => (j === cur ? a.setAttribute('aria-selected', 'true') : a.removeAttribute('aria-selected')));
    as[cur].scrollIntoView({ block: 'nearest' });
    box.setAttribute('aria-activedescendant', as[cur].id || '');
  };
  const hint = '<p class="fhint"><span><kbd>↑</kbd> <kbd>↓</kbd> to choose · <kbd>Enter</kbd> to open · <kbd>Esc</kbd> to close</span><span>Press <kbd>/</kbd> on any page to search from there</span></p>';
  const run = async () => {
    const f = await enginePromise;
    const q = box.value.trim();
    if (stop) stop();
    if (!q) { open(false); out.innerHTML = ''; return; }
    stop = f.find(q, (groups, done) => {
      if (box.value.trim() !== q) return;
      const n = f.count(groups);
      out.innerHTML = (n || !done ? '' : `<p class="fg-none">Nothing on the site matches “${esc(q)}”. Try fewer letters, or another word.</p>`)
        + (groups.length ? `<div class="fresults" id="finderList" role="listbox" aria-label="Results">${f.draw(groups, q, 'hf')}</div>` : '') + hint;
      open(true);
      choose(cur);
    }, { perGroup: 6 });
  };
  box.addEventListener('input', () => { cur = 0; run(); });
  // on a phone the results need the room under the box: the box moves up to just under the top bar
  const lift = () => { if (innerWidth <= 760 && finder.getBoundingClientRect().top > 140) $('find').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); };
  box.addEventListener('focus', () => { lift(); if (box.value.trim()) run(); });
  box.addEventListener('keydown', (e) => {
    // the arrows move through the results while they show, and bring them back after Esc
    if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && out.hidden) { if (box.value.trim()) { e.preventDefault(); cur = 0; run(); } }
    else if (e.key === 'ArrowDown') { e.preventDefault(); choose(cur + 1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); choose(cur - 1); }
    else if (e.key === 'Enter') { const a = out.querySelectorAll('a.hit, a.fpic')[cur]; if (a && !out.hidden) { e.preventDefault(); a.click(); } }
    else if (e.key === 'Escape') { e.preventDefault(); open(false); }
  });
  document.addEventListener('click', (e) => { if (!finder.contains(e.target)) open(false); });
  for (const b of finder.querySelectorAll('.finder-try .chip')) b.addEventListener('click', () => { box.value = b.textContent; cur = 0; box.focus({ preventScroll: true }); lift(); run(); });
}

// ---------------------------------------------------------------- the newest photos from the space station
const EOL = 'https://eol.jsc.nasa.gov/DatabaseImages/';
const rail = $('photoRail');
const day = (iso) => new Date(iso + 'T12:00:00Z').toLocaleDateString('en-CA', { month: 'long', day: 'numeric', timeZone: 'UTC' });
const placeOf = (p, i) => p[i.place] || `${Math.abs(p[i.lat]).toFixed(1)}° ${p[i.lat] >= 0 ? 'N' : 'S'}, ${Math.abs(p[i.lon]).toFixed(1)}° ${p[i.lon] >= 0 ? 'E' : 'W'}`
  + (p[i.pos] === 'below' ? ' (under the station)' : '');
// NASA's page for one photo: ISS075-E-281305 → mission ISS075, roll E, frame 281305
const pageOf = (id) => { const [m, r, f] = id.split('-'); return `https://eol.jsc.nasa.gov/SearchPhotos/photo.pl?mission=${m}&roll=${r}&frame=${f}`; };

function viewer(p, i) {
  const d = document.createElement('dialog'), lat = p[i.lat], lon = p[i.lon], ll = fmtLL(lat, lon), below = p[i.pos] === 'below';
  d.className = 'dlg photo-dlg';
  d.setAttribute('aria-label', 'A photo from the space station');
  // the facts beside "Show where this was taken" (Dec 4, 2026; mock-up approved Dec 3, 2026): the link copies the
  // coordinates and opens the Earth map at the spot, on the photo's day
  d.innerHTML = `<div class="shead2"><h2>${esc(placeOf(p, i))}</h2><button class="close" type="button" aria-label="Close">×</button></div>`
    + `<div class="pbody"><img alt="Photo of the Earth taken from the International Space Station over ${esc(placeOf(p, i))}" src="${esc(EOL + (p[i.large] || p[i.small]))}"></div>`
    + `<div class="pfoot"><dl class="pfacts"><dt>Taken</dt><dd>${esc(day(p[i.date]))}${p[i.time] ? ', ' + esc(p[i.time]) + ' UTC' : ''}</dd>`
    + `<dt>${below ? 'The station was over' : 'Shows'}</dt><dd class="parea">${esc(p[i.place] || '…')}</dd>`
    + `<dt>Coordinates</dt><dd>${esc(ll)}<button class="pcopy" type="button">Copy</button><span class="pmsg" role="status"></span></dd>`
    + `<dt>Photo</dt><dd>${esc(p[i.id])}</dd></dl>`
    + `<div class="pact"><a class="btn small" href="${esc(earthMapLink(lat, lon, p[i.id]))}">Show where this was taken</a>`
    + `<a class="btn small outline" href="${esc(pageOf(p[i.id]))}" target="_blank" rel="noopener">The photo at NASA ↗</a></div>`
    + `<p class="pcredit">${below ? 'The photo is placed where the station was when it was taken; it may show a place some way off. ' : ''}Image courtesy of the Earth Science and Remote Sensing Unit, NASA Johnson Space Center.</p></div>`;
  const img = d.querySelector('img');
  img.addEventListener('error', () => { if (p[i.large] && !img.dataset.small) { img.dataset.small = '1'; img.src = EOL + p[i.small]; } }, { once: false });
  copyThenGo(d.querySelector('.pact a.btn'), ll);
  d.querySelector('.pcopy').addEventListener('click', () => {
    const say = (t) => { d.querySelector('.pmsg').textContent = t; };
    (navigator.clipboard ? navigator.clipboard.writeText(ll) : Promise.reject()).then(() => say('Copied'), () => say('Select and copy the coordinates'));
  });
  if (!p[i.place]) areaOf(lat, lon).then((a) => { d.querySelector('.parea').textContent = a; d.querySelector('.shead2 h2').textContent = 'Over ' + a; }, () => { d.querySelector('.parea').textContent = ll; });
  d.querySelector('.close').addEventListener('click', () => d.close());
  d.addEventListener('click', (e) => { if (e.target === d) d.close(); });
  d.addEventListener('close', () => d.remove());
  document.body.append(d);
  d.showModal();
}

if (rail) {
  fetch(new URL('image-explorer/data/astronaut.json', root)).then((r) => (r.ok ? r.json() : Promise.reject(r.status))).then((d) => {
    const f = d.fields;
    const i = { id: 0, date: f.indexOf('date (UTC)'), time: f.indexOf('time (UTC)'), lat: f.indexOf('lat'), lon: f.indexOf('lon'),
      place: f.indexOf('place'), small: f.indexOf('small image'), large: f.indexOf('large image'), cloud: f.indexOf('cloud %'),
      pos: f.findIndex((n) => n.startsWith('position')) };
    // the newest photos, clear ones first (cloud cover under half) when there are enough of them
    const all = (d.photos || []).filter((p) => p[i.small]);
    const clear = all.filter((p) => !(p[i.cloud] > 50));
    const photos = (clear.length >= 8 ? clear : all).slice(0, 8);
    if (!photos.length) throw new Error('none');
    rail.innerHTML = photos.map((p, n) => `<button class="shot" type="button" data-n="${n}"><span class="pic"><img src="${esc(EOL + p[i.small])}" alt="Photo of the Earth over ${esc(placeOf(p, i))}" loading="lazy" width="320" height="240"></span>`
      + `<span class="cap">${esc(placeOf(p, i))}</span><span class="when">${esc(day(p[i.date]))}${p[i.time] ? ', ' + esc(p[i.time]) + ' UTC' : ''}</span></button>`).join('');
    rail.addEventListener('click', (e) => { const b = e.target.closest('.shot[data-n]'); if (b) viewer(photos[+b.dataset.n], i); });
    // a photo that does not load keeps its place (an empty frame), so nothing on the page moves
    for (const im of rail.querySelectorAll('img')) {
      im.addEventListener('error', () => { im.hidden = true; }, { once: true });
      // each photo fades in as it finishes loading (Dec 3, 2026)
      const ok = () => im.classList.add('ok');
      if (im.complete && im.naturalWidth) ok(); else im.addEventListener('load', ok, { once: true });
    }
    $('photoNote').textContent = `Taken by astronauts on the International Space Station; the newest on ${day(photos[0][i.date])}. Image courtesy of the Earth Science and Remote Sensing Unit, NASA Johnson Space Center.`;
  }).catch(() => {
    rail.innerHTML = '<p class="state">The photos could not be loaded just now. The <a href="image-explorer/explore.html#globe">globe</a> shows them all.</p>';
  });
}
