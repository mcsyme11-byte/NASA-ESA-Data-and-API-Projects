// NASA and ESA Data Projects · ground-station/station.js · the NEDAP Ground Station (NGS) page · © 2026 Malcolm Syme · mcsyme11@gmail.com
//
// Reads the station's list, index.json on the `data` branch of NEDAP-NGS-Data (its format: NEDAP-NGS-Data
// docs/FORMAT.md, schema 1), then only the pictures named in it, and fills the page: the status tiles, the latest
// full-Earth picture (one kind of light at a time, with the last day as a row of times), the latest Meteor pass and
// the week's passes, the last ARISS event's pictures, the ISS packets counted each week and the SatNOGS count.
// Until the station uploads, the list is empty and every part says so. Nothing here, nor in the data, places the
// station: Meteor and ISS times carry the date and hour only (NEDAP-NGS-Data docs/PRIVACY.md).

import { reloadPage } from '../shared/reload.js?v=2026121101';

const DATA = 'https://raw.githubusercontent.com/mcsyme11-byte/NEDAP-NGS-Data/data/';
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// only paths the format allows (goes/, meteor/, iss/sstv/; letters, digits, - and _; a picture's extension)
const SAFE = /^(goes|meteor|iss\/sstv)\/[\w-]+\.(jpg|png|webp)$/;
const url = (f) => (SAFE.test(f || '') ? DATA + f : '');
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const day = (y, m, d) => `${MONTHS[m - 1]} ${d}, ${y}`;
const dayOf = (iso) => { const [y, m, d] = iso.slice(0, 10).split('-').map(Number); return day(y, m, d); };
const shortDay = (iso) => { const [, m, d] = iso.slice(0, 10).split('-').map(Number); return `${MONTHS[m - 1]} ${d}`; };
const hhmm = (iso) => iso.slice(11, 16);
const HOUR = 3600e3, DAY = 24 * HOUR;

// the GOES products published (NEDAP-NGS-Data docs/RETENTION.md), in the order of the buttons
const PRODUCTS = [
  ['full-disk-fc', 'False colour', 'false colour, bands 2 and 13'],
  ['full-disk-ch02', 'Visible', 'band 2, red visible light; dark on the night side'],
  ['full-disk-ch07', 'Shortwave infrared', 'band 7: fog, low cloud and fires'],
  ['full-disk-ch08', 'Water vapour, high', 'band 8: moisture high in the atmosphere'],
  ['full-disk-ch09', 'Water vapour, middle', 'band 9: moisture in the middle of the atmosphere'],
  ['full-disk-ch13', 'Infrared', 'band 13: clouds by day and night'],
  ['full-disk-ch14', 'Infrared 11 µm', 'band 14: clouds and their temperature'],
  ['full-disk-ch15', '"Dirty" infrared', 'band 15: dust, ash and low moisture']
];

let state = { product: null, shown: null };
// the station has uploaded at least once (an empty list then means nothing new, not a station still being built)
const live = (ix) => !!(ix.status && ix.status.last_upload);

function fadeIn(root) {
  for (const im of root.querySelectorAll('img')) {
    const ok = () => im.classList.add('ok');
    if (im.complete && im.naturalWidth) ok(); else im.addEventListener('load', ok, { once: true });
  }
}

// a picture that cannot be loaded is hidden with its frame and says so (docs/CHECKS.md, rule 10)
function guard(img, msg, outer) {
  img.addEventListener('error', () => {
    const p = Object.assign(document.createElement('p'), { className: 'empty', textContent: msg });
    const shell = outer && img.closest(outer);
    if (shell) shell.replaceWith(p);                           // a picture inside a button: the button goes too
    else (img.closest('.ngs-pic') || img).replaceChildren(p);  // the frame (and its id) stays for the next picture
  }, { once: true });
}

function viewer(title, src, alt, facts, credit) {
  const d = document.createElement('dialog');
  d.className = 'dlg photo-dlg';
  d.setAttribute('aria-label', title);
  d.innerHTML = `<div class="shead2"><h2>${esc(title)}</h2><button class="close" type="button" aria-label="Close">×</button></div>`
    + `<div class="pbody"><img alt="${esc(alt)}" src="${esc(src)}"></div>`
    + `<div class="pfoot"><dl class="pfacts">${facts.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>`
    + `<p class="pcredit">${esc(credit)}</p></div>`;
  d.querySelector('.close').addEventListener('click', () => d.close());
  d.addEventListener('click', (e) => { if (e.target === d) d.close(); });
  d.addEventListener('close', () => d.remove());
  document.body.append(d);
  d.showModal();
}

// ------------------------------------------------------------------ the status tiles and the head's line
function status(ix) {
  const now = Date.now();
  const last = ix.status && ix.status.last_upload ? Date.parse(ix.status.last_upload) : NaN;
  if (Number.isNaN(last)) {
    $('sOnline').textContent = 'Not yet';
    $('sOnlineNote').textContent = 'being built; no upload yet';
  } else {
    const mins = Math.max(0, Math.round((now - last) / 60e3));
    $('sOnline').textContent = now - last <= 2 * HOUR ? 'Online' : 'Offline';
    $('sOnlineNote').textContent = 'last upload ' + (mins < 90 ? `${mins} minute${mins === 1 ? '' : 's'} ago`
      : mins < 48 * 60 ? `${Math.round(mins / 60)} hours ago` : `on ${dayOf(ix.status.last_upload)}`);
  }
  const pics = (ix.goes && ix.goes.pictures) || [];
  // full-Earth views: one per time received, whatever the number of kinds of light sent with it
  const recent = new Set(pics.filter((p) => now - Date.parse(p.time) <= DAY).map((p) => p.time));
  $('sGoes').textContent = String(recent.size);
  $('sGoesNote').textContent = ix.goes && ix.goes.satellite ? `from ${ix.goes.satellite}, kept for 24 hours` : 'kept for 24 hours';
  const passes = ((ix.meteor && ix.meteor.passes) || []).filter((p) => now - Date.parse(p.hour + ':00:00Z') <= 7 * DAY);
  $('sMeteor').textContent = String(passes.filter((p) => (p.pictures || []).length).length);
  // the week (starting Monday, UTC) that holds today; 0 when the station has no count for it
  const t = new Date(now), monday = new Date(Date.UTC(t.getUTCFullYear(), t.getUTCMonth(), t.getUTCDate() - ((t.getUTCDay() + 6) % 7)));
  const thisWeek = ((ix.iss && ix.iss.aprs_weeks) || []).find((w) => w.week_start === monday.toISOString().slice(0, 10));
  $('sIss').textContent = String(thisWeek ? +thisWeek.packets || 0 : 0);
  const newest = pics.reduce((a, p) => (!a || p.time > a ? p.time : a), null);
  $('lastPic').textContent = newest ? `Last picture received ${dayOf(newest)}, ${hhmm(newest)} UTC`
    : 'No pictures received yet';
}

// ------------------------------------------------------------------ GOES: the full-Earth picture
function goes(ix) {
  const sat = (ix.goes && ix.goes.satellite) || '';
  const known = new Set(PRODUCTS.map(([k]) => k));
  const pics = ((ix.goes && ix.goes.pictures) || []).filter((p) => url(p.file) && known.has(p.product)).sort((a, b) => (a.time < b.time ? 1 : -1));
  const body = $('goesBody');
  if (sat) $('goesCap').textContent = `Received by the NEDAP Ground Station from ${sat}'s HRIT broadcast (1694.1 MHz). `
    + 'Times in UTC. Choose a kind of light, or a time of day. Image credit: NOAA.';
  if (!pics.length) {
    body.innerHTML = `<p class="empty">${live(ix) ? 'No full-Earth pictures in the last day.' : 'No full-Earth pictures yet: the station is being built. Its pictures will appear here, a new one every 30 minutes.'}</p>`;
    $('goesTitle').textContent = 'Full-Earth view'; $('goesWhen').textContent = '';
    return;
  }
  const have = PRODUCTS.filter(([k]) => pics.some((p) => p.product === k));
  if (!have.some(([k]) => k === state.product)) state.product = have[0][0];
  const seg = `<div class="seg" role="group" aria-label="Kind of light">${have.map(([k, lbl]) =>
    `<button type="button" data-p="${esc(k)}" aria-pressed="${k === state.product}">${esc(lbl)}</button>`).join('')}</div>`;
  body.innerHTML = seg + '<div class="ngs-pic earth" id="goesPic"></div><div class="rail" id="goesRail" data-hscroll role="group" aria-label="The last day, one picture every three hours"></div>';
  body.querySelector('.seg').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-p]');
    if (!b) return;
    state.product = b.dataset.p; state.shown = null;
    for (const x of body.querySelectorAll('.seg button')) x.setAttribute('aria-pressed', String(x === b));
    show(pics, sat);
  });
  show(pics, sat);
}

function show(pics, sat) {
  const mine = pics.filter((p) => p.product === state.product);
  const pick = mine.find((p) => p.time === state.shown) || mine[0];
  state.shown = pick.time;
  const label = (PRODUCTS.find(([k]) => k === state.product) || [, state.product, ''])[2];
  $('goesTitle').textContent = `Full-Earth view, ${hhmm(pick.time)} UTC`;
  $('goesWhen').textContent = `${dayOf(pick.time)} · ${label}`;
  const box = $('goesPic');
  box.innerHTML = `<img src="${esc(url(pick.file))}" alt="The whole Earth seen by ${esc(sat || 'GOES')} on ${esc(dayOf(pick.time))} at ${esc(hhmm(pick.time))} UTC, ${esc(label)}" width="${+pick.width || 1808}" height="${+pick.height || 1808}">`;
  guard(box.querySelector('img'), 'This picture could not be loaded just now.');
  // the last day, one picture about every three hours, oldest first
  const day1 = mine.filter((p) => Date.parse(mine[0].time) - Date.parse(p.time) < DAY);
  const strip = [];
  for (const p of day1) if (!strip.length || Date.parse(strip[strip.length - 1].time) - Date.parse(p.time) >= 3 * HOUR - 60e3) strip.push(p);
  strip.reverse();
  const rail = $('goesRail');
  rail.hidden = strip.length < 2;
  rail.innerHTML = strip.map((p) => `<button class="shot" type="button" data-t="${esc(p.time)}" aria-pressed="${p.time === pick.time}">`
    + `<span class="pic"><img src="${esc(url(p.file))}" alt="" loading="lazy" width="320" height="240"></span>`
    + `<span class="cap">${esc(hhmm(p.time))} UTC</span><span class="when">${esc(shortDay(p.time))}</span></button>`).join('');
  for (const im of rail.querySelectorAll('img')) im.addEventListener('error', () => { im.hidden = true; }, { once: true });
  fadeIn(rail);
  rail.onclick = (e) => { const b = e.target.closest('.shot[data-t]'); if (b) { state.shown = b.dataset.t; show(pics, sat); } };
}

// ------------------------------------------------------------------ Meteor: the latest pass and the week's passes
function meteor(ix) {
  const passes = ((ix.meteor && ix.meteor.passes) || []).slice().sort((a, b) => (a.hour < b.hour ? 1 : -1));
  const when = (p) => `${dayOf(p.hour)} · ${p.hour.slice(11, 13)} h UTC`;
  const latest = passes.find((p) => (p.pictures || []).some((x) => url(x.file)));
  const body = $('meteorBody');
  if (!latest) {
    body.innerHTML = `<p class="empty">${live(ix) ? 'No Meteor pass with pictures this week.' : 'No Meteor passes yet: the station is being built. Each pass with pictures will appear here.'}</p>`;
    $('meteorWhen').textContent = '';
  } else {
    const pic = latest.pictures.find((x) => url(x.file));
    $('meteorWhen').textContent = `${when(latest)} · ${latest.satellite}`;
    body.innerHTML = `<button class="shot" type="button" aria-label="Open the picture full size"><span class="ngs-pic strip"><img src="${esc(url(pic.file))}" `
      + `alt="Meteor pass picture from ${esc(latest.satellite)}, ${esc(when(latest))}" width="${+pic.width || 1568}" height="${+pic.height || 2600}"></span></button>`;
    guard(body.querySelector('img'), 'This picture could not be loaded just now.', '.shot');
    body.querySelector('.shot').addEventListener('click', () => viewer(`${latest.satellite}, ${when(latest)}`, url(pic.file),
      `Meteor pass picture from ${latest.satellite}`, [['Pass', when(latest)], ['Satellite', latest.satellite], ['Picture', pic.product || '']],
      'Received by the NEDAP Ground Station from the Meteor-M LRPT broadcast. Image credit: Roshydromet / Roscosmos.'));
  }
  const week = passes.filter((p) => Date.now() - Date.parse(p.hour + ':00:00Z') <= 7 * DAY);
  const pb = $('passBody');
  $('passDl').hidden = !week.length;
  $('passOrder').hidden = !week.length;
  if (!week.length) {
    pb.className = 'pb flush'; pb.removeAttribute('tabindex'); pb.removeAttribute('aria-label');
    pb.innerHTML = '<p class="empty">No Meteor passes this week yet.</p>';
    return;
  }
  // a long week scrolls inside its own box (docs/DESIGN.md, "Scroll box"); a short one stays plain
  const long = week.length > 15;
  pb.className = long ? 'pb flush scrollbox' : 'pb flush';
  if (long) { pb.tabIndex = 0; pb.setAttribute('aria-label', 'This week\'s Meteor passes'); }
  else { pb.removeAttribute('tabindex'); pb.removeAttribute('aria-label'); }
  pb.innerHTML = '<table class="table stack"><thead><tr><th>Day</th><th>Hour (UTC)</th><th>Satellite</th><th class="r">Pictures</th></tr></thead><tbody>'
    + week.map((p) => {
      const n = (p.pictures || []).length;
      return `<tr><td data-l="Day">${esc(shortDay(p.hour))}</td><td data-l="Hour (UTC)">${esc(p.hour.slice(11, 13))} h</td>`
        + `<td data-l="Satellite">${esc(p.satellite)}</td><td data-l="Pictures" class="r">${n || '0, too weak'}</td></tr>`;
    }).join('') + '</tbody></table>';
}

// ------------------------------------------------------------------ the ISS: the last ARISS event and the packet counts
function iss(ix) {
  const all = ((ix.iss && ix.iss.sstv) || []).filter((s) => url(s.file)).sort((a, b) => (a.date < b.date ? 1 : -1));
  const body = $('sstvBody');
  if (!all.length) {
    body.innerHTML = '<p class="empty">No ARISS pictures yet. They are received only during announced ARISS events, a few times a year.</p>';
    $('sstvWhen').textContent = '';
  } else {
    const last = all.filter((s) => s.date === all[0].date && s.event === all[0].event);
    $('sstvWhen').textContent = `${dayOf(last[0].date)} · ${last[0].event}`;
    body.innerHTML = `<div class="rail" data-hscroll role="group" aria-label="Pictures received during the last ARISS event">${last.map((s, n) =>
      `<button class="shot" type="button" data-n="${n}"><span class="pic"><img src="${esc(url(s.file))}" alt="SSTV picture ${n + 1} from the ISS, ${esc(dayOf(s.date))}" loading="lazy" width="320" height="256"></span>`
      + `<span class="cap">Picture ${n + 1}</span><span class="when">${esc(dayOf(s.date))}</span></button>`).join('')}</div>`;
    for (const im of body.querySelectorAll('img')) im.addEventListener('error', () => { im.hidden = true; }, { once: true });
    fadeIn(body);
    body.querySelector('.rail').addEventListener('click', (e) => {
      const b = e.target.closest('.shot[data-n]');
      if (!b) return;
      const s = last[+b.dataset.n];
      viewer(`${s.event}, ${dayOf(s.date)}`, url(s.file), `SSTV picture from the ISS, ${dayOf(s.date)}`,
        [['Event', s.event], ['Received', dayOf(s.date)]], 'Received by the NEDAP Ground Station from the ISS\'s SSTV broadcast. Image credit: ARISS.');
    });
  }
  const weeks = ((ix.iss && ix.iss.aprs_weeks) || []).slice().sort((a, b) => (a.week_start < b.week_start ? -1 : 1)).slice(-12);
  const ab = $('aprsBody');
  $('aprsDl').hidden = !weeks.length;
  if (!weeks.length) {
    ab.innerHTML = `<p class="empty">${live(ix) ? 'No packets counted yet.' : 'No packets counted yet: the station is being built.'}</p>`;
    return;
  }
  const W = 400, H = 180, top = 18, base = 150, max = Math.max(1, ...weeks.map((w) => +w.packets || 0));
  const bw = (W - 20) / weeks.length;
  const bars = weeks.map((w, i) => {
    const v = +w.packets || 0, h = Math.round((base - top) * v / max), x = 10 + i * bw;
    return `<rect class="ngs-bar" x="${(x + bw * 0.15).toFixed(1)}" y="${base - h}" width="${(bw * 0.7).toFixed(1)}" height="${h}" rx="2"><title>Week of ${esc(shortDay(w.week_start))}: ${v} packets</title></rect>`
      + `<text class="ngs-val" x="${(x + bw / 2).toFixed(1)}" y="${base - h - 5}" text-anchor="middle">${v}</text>`;
  }).join('');
  const first = weeks[0], lastW = weeks[weeks.length - 1];
  ab.innerHTML = `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Packets heard from the ISS each week, from the week of ${esc(shortDay(first.week_start))} to the week of ${esc(shortDay(lastW.week_start))}; the latest week ${+lastW.packets || 0}">`
    + `<g class="grid"><line x1="10" x2="${W - 10}" y1="${base}" y2="${base}"/></g>${bars}`
    + `<text x="10" y="${H - 8}">${esc(shortDay(first.week_start))}</text><text x="${W - 10}" y="${H - 8}" text-anchor="end">${esc(shortDay(lastW.week_start))}</text></svg>`;
}

// ------------------------------------------------------------------ SatNOGS
function satnogs(ix) {
  const obs = (ix.satnogs && ix.satnogs.observations) || [];
  $('satCount').textContent = obs.length ? `${obs.length} observation${obs.length === 1 ? '' : 's'}` : 'None yet';
}

function failed() {
  const msg = 'The station\'s data could not be read just now. Try again in a few minutes.';
  for (const id of ['goesBody', 'meteorBody', 'sstvBody', 'aprsBody', 'passBody']) $(id).innerHTML = `<p class="empty">${msg}</p>`;
  $('passBody').className = 'pb flush'; $('passBody').removeAttribute('tabindex');
  $('passDl').hidden = true; $('aprsDl').hidden = true; $('passOrder').hidden = true;
  for (const id of ['sOnline', 'sGoes', 'sMeteor', 'sIss']) $(id).textContent = '–';
  $('sOnlineNote').textContent = 'could not be read'; $('satCount').textContent = '–';
  $('lastPic').textContent = 'Data not available just now';
  $('goesTitle').textContent = 'Full-Earth view';
  for (const id of ['goesWhen', 'meteorWhen', 'sstvWhen']) $(id).textContent = '';
}

async function load() {
  try {
    const r = await fetch(DATA + 'index.json', { cache: 'no-cache' });
    if (!r.ok) throw new Error(String(r.status));
    const ix = await r.json();
    if (!ix || ix.schema !== 1) throw new Error('schema');
    status(ix); goes(ix); meteor(ix); iss(ix); satnogs(ix);
    return true;
  } catch {
    failed();
    return false;
  }
}

load();
reloadPage($('reloadAll'), load);
