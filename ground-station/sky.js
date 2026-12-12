// NASA and ESA Data Projects · ground-station/sky.js · the NGS page's sky camera, sky brightness and meteor radar · © 2026 Malcolm Syme · mcsyme11@gmail.com
//
// The three sections of the mock-up approved on Dec 12, 2026 (docs/documents/source/2026-12-12 - NGS sky and radar
// mock-up.html): the night sky (the latest all-sky frame, the night as a film, its keogram and star trails, meteors
// seen each hour), how dark the sky is (the sky-quality sensor's hourly readings) and meteors heard by radar (each
// hour, and the day's strongest echoes). They read the `sky` and `radar` parts of index.json and the files they name
// (NEDAP-NGS-Data docs/FORMAT.md, "The sky camera, the sky brightness and the meteor radar").
//
// Built before the station had real data (decided Dec 12, 2026): every scale, limit, label and wording that real
// data may change is in SETTINGS below, so a later adjustment is made there and not inside the drawing code; each
// section is one function, so one can be changed or reworked without touching the others.

import { $, esc, url, dayOf, shortDay, hh, live, fadeIn, guard, viewer, getJSON } from './lib.js?v=2026121201';

export const SETTINGS = {
  sky: {
    nights: 7,                      // nights offered in the night chooser (docs/RETENTION.md keeps 7)
    maskAltitude: 20,               // the horizon mask, degrees (docs/PRIVACY.md)
    credit: 'Received by the NEDAP Ground Station\'s sky camera.'
  },
  brightness: {
    hours: 24,                      // the chart's window, the last N hours with a reading
    min: 16.5, max: 21,             // the chart's scale, mag/arcsec² (larger is darker, drawn upwards)
    ticks: [17, 18, 19, 20, 21],
    limit: 20                       // used only when a file gives no limit; written "darker than 20" past it
  },
  radar: {
    echoes: 5,                      // the strongest echoes listed (docs/RETENTION.md)
    tickEvery: 3,                   // hour labels on the chart
    // the colour scale of the echo pictures: station/radar/ngs_radar/store.py, _colours() (noise to 30 dB above it)
    colours: [[0, '#000000'], [0.3, '#14288c'], [0.6, '#00bedc'], [0.85, '#fadc28'], [1, '#ffffff']]
  }
};

// a chart's drawing width follows its panel (about one unit to a pixel), so its text stays readable on a phone
const chartWidth = (el) => Math.round(Math.min(1000, Math.max(320, el.clientWidth || 1000)));
const list = (v) => (Array.isArray(v) ? v.filter((x) => x && typeof x === 'object') : []);   // a list of objects, or none
const num = (v) => (typeof v === 'number' && Number.isFinite(v) ? v : null);                    // a number, or none
const HOURLY = /^\d{4}-\d{2}-\d{2}T\d{2}$/;
const empty = (msg) => `<p class="empty">${esc(msg)}</p>`;
const NIGHT = /^\d{4}-\d{2}-\d{2}$/;
let chosenNight = null;
const cache = new Map();                                       // JSON files read during one load
const read = (f) => { if (!cache.has(f)) cache.set(f, getJSON(f)); return cache.get(f); };

// ------------------------------------------------------------------ the night sky
export async function sky(ix) {
  cache.clear();
  const s = ix.sky || {};
  await latest(ix, s);
  film(ix, s);
  const nights = list(s.nights).filter((n) => NIGHT.test(n.night || '')).sort((a, b) => (a.night < b.night ? 1 : -1))
    .slice(0, SETTINGS.sky.nights);
  const seg = $('nightSeg');
  seg.hidden = nights.length < 2;
  if (!nights.some((n) => n.night === chosenNight)) chosenNight = nights.length ? nights[0].night : null;
  seg.innerHTML = nights.map((n) => `<button type="button" data-n="${esc(n.night)}" aria-pressed="${n.night === chosenNight}">${esc(shortDay(n.night))}</button>`).join('');
  seg.onclick = (e) => {
    const b = e.target.closest('button[data-n]');
    if (!b) return;
    chosenNight = b.dataset.n;
    for (const x of seg.querySelectorAll('button')) x.setAttribute('aria-pressed', String(x === b));
    night(ix, nights.find((n) => n.night === chosenNight));
  };
  await night(ix, nights.find((n) => n.night === chosenNight));
}

async function latest(ix, s) {
  const body = $('skyLatestBody');
  const f = s.latest && url(s.latest.file);
  if (!f) {
    $('skyLatestTitle').textContent = 'Latest frame'; $('skyLatestWhen').textContent = '';
    body.innerHTML = empty(live(ix) ? 'No frame from the sky camera just now.' : 'No pictures yet: the sky camera is not running yet.');
    return;
  }
  const t = HOURLY.test(s.latest.time || '') ? s.latest.time : '';
  const d = (await read('sky/latest.json')) || {};
  const moon = d.moon ? `Moon ${num(d.moon_illuminated) !== null ? Math.round(d.moon_illuminated * 100) + ' % lit' : d.moon}` : '';
  $('skyLatestTitle').textContent = t ? `Latest frame, ${hh(t)} h UTC` : 'Latest frame';
  $('skyLatestWhen').textContent = [t && dayOf(t), d.exposure_s != null && `${d.exposure_s} s`, d.gain != null && `gain ${d.gain}`, moon]
    .filter(Boolean).join(' · ');
  body.innerHTML = `<button class="shot" type="button" aria-label="Open the frame full size"><span class="ngs-pic sky">`
    + `<img src="${esc(f)}" alt="The whole sky above ${SETTINGS.sky.maskAltitude} degrees${t ? `, ${esc(dayOf(t))}, ${esc(hh(t))} h UTC` : ''}" width="960" height="960"></span></button>`;
  guard(body.querySelector('img'), 'This frame could not be loaded just now.', '.shot');
  body.querySelector('.shot').addEventListener('click', () => viewer(`The sky${t ? `, ${dayOf(t)}, ${hh(t)} h UTC` : ''}`, f,
    'The whole sky above the horizon mask', [['Time', t ? `${dayOf(t)}, ${hh(t)} h UTC` : '–'], ['Exposure', d.exposure_s != null ? `${d.exposure_s} s` : '–'],
      ['Gain', d.gain != null ? String(d.gain) : '–'], ['Moon', moon ? moon.replace('Moon ', '') : '–']], SETTINGS.sky.credit));
}

function film(ix, s) {
  const body = $('skyFilmBody');
  const nights = list(s.nights).filter((n) => NIGHT.test(n.night || '') && url(n.timelapse)).sort((a, b) => (a.night < b.night ? 1 : -1));
  const tonight = s.tonight && url(s.tonight.file);
  const src = tonight || (nights[0] && url(nights[0].timelapse));
  if (!src) {
    $('skyFilmTitle').textContent = 'The night as a film'; $('skyFilmWhen').textContent = '';
    body.innerHTML = empty(live(ix) ? 'No film of the night yet.' : 'No film yet: the sky camera is not running yet.');
    return;
  }
  $('skyFilmTitle').textContent = tonight ? 'Tonight so far' : 'The night as a film';
  $('skyFilmWhen').textContent = tonight ? 'grows each hour' : `night of ${dayOf(nights[0].night)}`;
  // the still before the film plays: the latest frame for tonight, the night's star trails for a past night
  const poster = tonight ? s.latest && url(s.latest.file) : url(nights[0].startrails);
  body.innerHTML = `<div class="ngs-pic sky"><video controls muted loop playsinline preload="none"${poster ? ` poster="${esc(poster)}"` : ''} width="960" height="960" `
    + `aria-label="${tonight ? 'The night so far as a film' : `The night of ${esc(dayOf(nights[0].night))} as a film`}"><source src="${esc(src)}" type="video/mp4"></video></div>`;
  body.querySelector('video').addEventListener('error', () => { body.innerHTML = empty('This film could not be loaded just now.'); }, { once: true, capture: true });
}

async function night(ix, n) {
  const when = n ? `night of ${dayOf(n.night)}` : '';
  $('keoWhen').textContent = when; $('trailsWhen').textContent = when; $('camWhen').textContent = when;
  const none = live(ix) ? 'Not made for this night.' : 'Nothing yet: the sky camera is not running yet.';
  for (const [id, key, alt] of [['keoBody', 'keogram', 'Keogram: the line of sky from north to south through the zenith, through the night'],
    ['trailsBody', 'startrails', 'Star trails: the night\'s frames stacked']]) {
    const body = $(id), f = n && url(n[key]);
    if (!f) { body.innerHTML = empty(none); continue; }
    body.innerHTML = `<div class="ngs-pic${key === 'startrails' ? ' sky' : ''}"><img src="${esc(f)}" alt="${esc(alt)}, ${esc(when)}"></div>`;
    guard(body.querySelector('img'), 'This picture could not be loaded just now.');
    fadeIn(body);
  }
  await meteorsSeen(ix, n);
}

// meteors seen by the camera each hour, beside the radar's count for the same hour
async function meteorsSeen(ix, n) {
  const body = $('camBody');
  const m = n && url(n.meteors) ? await read(n.meteors) : null;
  const hours = list(m && m.hours).filter((h) => HOURLY.test(h.hour || ''));
  $('camDl').hidden = !hours.length;
  if (!hours.length) { body.innerHTML = empty(live(ix) ? 'No meteor counts for this night.' : 'No counts yet: the sky camera is not running yet.'); return; }
  const radarHours = new Map();
  for (const d of new Set(hours.map((h) => h.hour.slice(0, 10)))) {
    const entry = list(ix.radar && ix.radar.days).find((x) => x.date === d);
    const r = entry ? await read(entry.file) : null;
    for (const h of list(r && r.hours)) radarHours.set(h.hour, num(h.meteors) ?? 0);
  }
  body.innerHTML = '<table class="table stack"><thead><tr><th>Hour (UTC)</th><th class="r">Camera</th><th class="r">Radar</th></tr></thead><tbody>'
    + hours.map((h) => {
      const cam = h.minutes_watched === 0 ? 'not watched' : String(+h.meteors || 0);
      const rad = radarHours.has(h.hour) ? String(radarHours.get(h.hour)) : '–';
      return `<tr><td data-l="Hour (UTC)">${esc(shortDay(h.hour))} · ${esc(hh(h.hour))} h</td><td class="r" data-l="Camera">${esc(cam)}</td><td class="r" data-l="Radar">${esc(rad)}</td></tr>`;
    }).join('') + '</tbody></table>';
}

// ------------------------------------------------------------------ how dark the sky is
let lastIx = null, lastW = 0, timer = 0;
addEventListener('resize', () => {
  clearTimeout(timer);
  timer = setTimeout(() => {
    const w = chartWidth($('darkBody'));
    if (lastIx && Math.abs(w - lastW) > 40) {
      lastW = w;
      dark(lastIx).catch(() => {}); radarChart(lastIx).catch(() => {});
      if (echoShown) drawEcho(...echoShown);
    }
  }, 250);
});

export async function dark(ix) {
  lastIx = ix; lastW = chartWidth($('darkBody'));
  const B = SETTINGS.brightness, body = $('darkBody');
  const files = list(ix.sky && ix.sky.brightness).filter((d) => NIGHT.test(d.date || '')).sort((a, b) => (a.date < b.date ? -1 : 1)).slice(-2);
  const docs = (await Promise.all(files.map((d) => read(d.file)))).filter(Boolean);
  const limit = (docs.find((d) => typeof d.limit === 'number') || {}).limit ?? B.limit;
  const hours = docs.flatMap((d) => list(d.hours)).filter((h) => HOURLY.test(h.hour || '') && (num(h.value) !== null || h.darker_than != null))
    .sort((a, b) => (a.hour < b.hour ? -1 : 1)).slice(-B.hours);
  $('darkDl').hidden = !hours.length;
  if (!hours.length) {
    $('darkWhen').textContent = '';
    body.innerHTML = empty(live(ix) ? 'No readings in the last day (daylight, or the sensor is off).' : 'No readings yet: the sky-quality sensor is not running yet.');
    return;
  }
  const first = hours[0].hour, last = hours[hours.length - 1].hour;
  $('darkWhen').textContent = `${shortDay(first)} ${hh(first)} h to ${shortDay(last)} ${hh(last)} h UTC · an estimate`;
  const W = chartWidth(body), H = 300, L = 50, R = 14, T = 26, Bt = 256;
  const t0 = Date.parse(first + ':00:00Z'), span = Math.max(1, (Date.parse(last + ':00:00Z') - t0) / 3600e3 + 1);
  const x = (h) => L + ((Date.parse(h + ':00:00Z') - t0) / 3600e3 + 0.5) * (W - L - R) / span;
  const y = (v) => Bt - (Bt - T) * (Math.min(Math.max(v, B.min), B.max) - B.min) / (B.max - B.min);
  const step = (W - L - R) / span;
  const moon = hours.filter((h) => h.moon_up).map((h) => `<rect x="${(x(h.hour) - step / 2).toFixed(1)}" y="${T}" width="${step.toFixed(1)}" height="${Bt - T}" class="ngs-moon"><title>Moon up</title></rect>`).join('');
  const grid = B.ticks.map((v) => `<line x1="${L}" x2="${W - R}" y1="${y(v).toFixed(1)}" y2="${y(v).toFixed(1)}"${v === limit ? ' stroke-dasharray="4 4"' : ''}/>`).join('');
  const labels = B.ticks.map((v) => `<text x="${L - 6}" y="${(y(v) + 4).toFixed(1)}" text-anchor="end">${v}</text>`).join('');
  const pts = hours.map((h) => [x(h.hour), y(typeof h.value === 'number' ? h.value : limit)]);
  const marks = hours.map((h, i) => {
    const [px, py] = pts[i];
    return typeof h.value === 'number'
      ? `<circle class="ngs-bar" cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="4"><title>${esc(shortDay(h.hour))} ${esc(hh(h.hour))} h UTC: ${h.value.toFixed(1)} mag/arcsec²${h.moon_up ? ', Moon up' : ''}</title></circle>`
      : `<path class="ngs-past" d="M${(px - 6).toFixed(1)} ${(py - 2).toFixed(1)} L${(px + 6).toFixed(1)} ${(py - 2).toFixed(1)} L${px.toFixed(1)} ${(py - 12).toFixed(1)} Z"><title>${esc(shortDay(h.hour))} ${esc(hh(h.hour))} h UTC: darker than ${limit}</title></path>`;
  }).join('');
  const every = Math.max(1, Math.ceil(span / (W < 600 ? 6 : 12)));
  const xt = hours.filter((h, i) => i % every === 0).map((h) => `<text x="${x(h.hour).toFixed(1)}" y="${Bt + 16}" text-anchor="middle">${esc(hh(h.hour))}</text>`).join('');
  const nPast = hours.filter((h) => typeof h.value !== 'number').length;
  body.innerHTML = `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Sky brightness each hour from ${esc(shortDay(first))} ${esc(hh(first))} h to ${esc(shortDay(last))} ${esc(hh(last))} h UTC, in magnitudes per square arcsecond, larger is darker${nPast ? `; darker than ${limit} in ${nPast} hours` : ''}">`
    + `${moon}<g class="grid">${grid}</g>${labels}<g class="grid"><line x1="4" x2="30" y1="${H - 8}" y2="${H - 8}" stroke-dasharray="4 4"/></g><text x="36" y="${H - 4}">the sensor's limit, about ${limit}</text>`
    + `<polyline class="ngs-line" points="${pts.map(([a, b]) => `${a.toFixed(1)},${b.toFixed(1)}`).join(' ')}"/>${marks}${xt}`
    + `<text x="${W - R}" y="${H - 4}" text-anchor="end">hour, UTC</text><text x="4" y="14">mag/arcsec², darker ↑</text></svg>`;
}

// ------------------------------------------------------------------ meteors heard by radar
export async function radar(ix) {
  const d = await radarChart(ix);
  await echoes(ix, d);
}

async function radarChart(ix) {
  const S = SETTINGS.radar;
  const days = list(ix.radar && ix.radar.days).filter((d) => NIGHT.test(d.date || '')).sort((a, b) => (a.date < b.date ? 1 : -1));
  const d = days[0], doc = d ? await read(d.file) : null;
  const hours = list(doc && doc.hours).filter((h) => HOURLY.test(h.hour || '') && h.hour.slice(0, 10) === d.date);
  const body = $('radarBody');
  $('radarDl').hidden = !hours.length;
  if (!hours.length) {
    $('radarTitle').textContent = 'Meteors each hour'; $('radarWhen').textContent = '';
    body.innerHTML = empty(live(ix) ? 'No counts from the radar today.' : 'No counts yet: the meteor radar is not running yet.');
  } else {
    const byHour = new Map(hours.map((h) => [+hh(h.hour), h]));
    const total = hours.reduce((a, h) => a + (+h.meteors || 0), 0);
    const max = Math.max(10, ...hours.map((h) => +h.meteors || 0));
    const top = Math.ceil(max / 10) * 10;
    $('radarTitle').textContent = `Meteors each hour, ${dayOf(d.date)}`;
    $('radarWhen').textContent = `${total} in the day`;
    const W = chartWidth(body), H = 300, L = 44, R = 10, T = 22, Bt = 258, bw = (W - L - R) / 24;
    const tickEvery = W < 600 ? 6 : S.tickEvery;
    const ticks = [0, top / 2, top];
    const bars = Array.from({ length: 24 }, (_, i) => {
      const h = byHour.get(i);
      if (!h) return '';
      const v = +h.meteors || 0, bh = (Bt - T) * v / top;
      return `<rect class="ngs-bar" x="${(L + i * bw + bw * 0.14).toFixed(1)}" y="${(Bt - bh).toFixed(1)}" width="${(bw * 0.72).toFixed(1)}" height="${bh.toFixed(1)}">`
        + `<title>${String(i).padStart(2, '0')} h UTC: ${v} meteors${h.long_echoes ? `, ${+h.long_echoes} long echoes` : ''}${h.minutes_listened != null && h.minutes_listened < 60 ? `, ${+h.minutes_listened} minutes listened` : ''}</title></rect>`;
    }).join('');
    body.innerHTML = `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Meteors heard by the radar each hour on ${esc(dayOf(d.date))}, UTC: ${total} in the day, at most ${max} in an hour">`
      + `<g class="grid">${ticks.map((v) => `<line x1="${L}" x2="${W - R}" y1="${(Bt - (Bt - T) * v / top).toFixed(1)}" y2="${(Bt - (Bt - T) * v / top).toFixed(1)}"/>`).join('')}</g>`
      + ticks.map((v) => `<text x="${L - 6}" y="${(Bt - (Bt - T) * v / top + 4).toFixed(1)}" text-anchor="end">${v}</text>`).join('')
      + bars + Array.from({ length: 24 / tickEvery }, (_, k) => k * tickEvery)
        .map((i) => `<text x="${(L + i * bw + bw / 2).toFixed(1)}" y="${Bt + 16}" text-anchor="middle">${String(i).padStart(2, '0')}</text>`).join('')
      + `<text x="${W - R}" y="${H - 4}" text-anchor="end">hour, UTC</text><text x="4" y="12">meteors an hour</text></svg>`;
  }
  return d;
}

async function echoes(ix, d) {
  const box = $('echoBody'), pic = $('echoPicBody');
  const items = list(d && d.echoes).filter((e) => url(e.image) && url(e.file)).slice(0, SETTINGS.radar.echoes);
  const meta = (await Promise.all(items.map((e) => read(e.file)))).map((m, i) => ({ ...(m || {}), image: items[i].image }))
    .filter((m) => num(m.peak_db) !== null && HOURLY.test(m.hour || '')).sort((a, b) => b.peak_db - a.peak_db);
  if (!meta.length) {
    $('echoWhen').textContent = ''; $('echoListWhen').textContent = '';
    $('echoTitle').textContent = 'The day\'s strongest echo'; echoShown = null; echoTurn++;
    const msg = live(ix) ? 'No meteor echoes kept for this day.' : 'No echoes yet: the meteor radar is not running yet.';
    box.innerHTML = empty(msg); pic.innerHTML = empty(msg);
    return;
  }
  $('echoListWhen').textContent = dayOf(d.date);
  box.innerHTML = '<table class="table stack"><thead><tr><th>Echo</th><th>Hour (UTC)</th><th class="r">Lasted</th><th class="r">Peak</th></tr></thead><tbody>'
    + meta.map((m, i) => `<tr><td data-l="Echo"><button class="linkbtn" type="button" data-i="${i}" aria-pressed="${i === 0}">${i + 1}</button></td>`
      + `<td data-l="Hour (UTC)">${esc(hh(m.hour || ''))} h</td><td class="r" data-l="Lasted">${(+m.duration_s || 0).toFixed(1)} s</td>`
      + `<td class="r" data-l="Peak">${(+m.peak_db || 0).toFixed(1)} dB</td></tr>`).join('') + '</tbody></table>';
  box.onclick = (e) => {
    const b = e.target.closest('button[data-i]');
    if (!b) return;
    for (const x of box.querySelectorAll('button[data-i]')) x.setAttribute('aria-pressed', String(x === b));
    drawEcho(meta[+b.dataset.i], +b.dataset.i);
  };
  drawEcho(meta[0], 0);
}

// one echo picture as the station writes it (time downwards, frequency across: station/radar/ngs_radar/store.py),
// with its axes and colour scale
let echoShown = null, echoTurn = 0;                           // the echo on show; a picture that arrives late is ignored
function drawEcho(m, i) {
  const pic = $('echoPicBody'), src = url(m.image), turn = ++echoTurn;
  echoShown = [m, i];
  $('echoTitle').textContent = i === 0 ? 'The day\'s strongest echo' : `Echo ${i + 1}`;
  $('echoWhen').textContent = `${hh(m.hour || '')} h UTC · ${(+m.duration_s || 0).toFixed(1)} s · ${(+m.peak_db || 0).toFixed(1)} dB`;
  const img = new Image();
  img.onerror = () => { if (turn === echoTurn) pic.innerHTML = empty('This echo could not be loaded just now.'); };
  img.onload = () => {
    if (turn !== echoTurn) return;
    // the frequency span and colour scale only when the file gives two different numbers
    const pair = (v) => (Array.isArray(v) && num(v[0]) !== null && num(v[1]) !== null && v[0] < v[1] ? v : null);
    const [lo, hi] = pair(m.offset_hz) || [null, null];
    const [c0, c1] = pair(m.colour_db) || [0, 30];
    const secs = (+m.seconds_per_pixel || 0) * img.naturalHeight;
    const PW = Math.min(340, chartWidth(pic) - 122), PH = Math.round(PW * img.naturalHeight / Math.max(1, img.naturalWidth));
    const H = Math.min(Math.max(PH, 200), 420), X = 52, Y = 10, W = X + PW + 70;
    const fx = (f) => X + PW * (f - lo) / (hi - lo);
    const fticks = lo != null ? [lo, (lo + hi) / 2, hi] : [];
    const tStep = secs > 20 ? 5 : secs > 6 ? 2 : secs > 2 ? 1 : 0.5;
    const tticks = secs ? Array.from({ length: Math.floor(secs / tStep) + 1 }, (_, k) => k * tStep) : [];
    const stops = SETTINGS.radar.colours.map(([o, c]) => `<stop offset="${1 - o}" stop-color="${c}"/>`).reverse().join('');
    pic.innerHTML = `<svg class="chart" viewBox="0 0 ${W} ${H + 50}" role="img" aria-label="Radar echo at ${esc(hh(m.hour || ''))} h UTC: time runs downwards over ${secs.toFixed(1)} seconds, frequency across${lo != null ? ` from ${lo} to ${hi} Hz about the channel's middle` : ''}; brighter is stronger, up to ${c1} dB">`
      + `<image href="${esc(src)}" x="${X}" y="${Y}" width="${PW}" height="${H}" preserveAspectRatio="none"/><rect x="${X}" y="${Y}" width="${PW}" height="${H}" class="ngs-frame"/>`
      + fticks.map((f) => `<text x="${fx(f).toFixed(1)}" y="${Y + H + 16}" text-anchor="middle">${f > 0 ? '+' : ''}${Math.round(f)}</text>`).join('')
      + `<text x="${X + PW / 2}" y="${Y + H + 34}" text-anchor="middle">offset from the channel's middle, Hz</text>`
      + tticks.map((t) => `<text x="${X - 6}" y="${(Y + H * t / secs + 4).toFixed(1)}" text-anchor="end">${t}</text>`).join('')
      + `<text transform="translate(14 ${Y + H / 2}) rotate(-90)" text-anchor="middle">seconds</text>`
      + `<defs><linearGradient id="echoScale" x1="0" x2="0" y1="0" y2="1">${stops}</linearGradient></defs>`
      + `<rect x="${X + PW + 16}" y="${Y}" width="12" height="${H}" fill="url(#echoScale)"/>`
      + [c1, (c0 + c1) / 2, c0].map((v, k) => `<text x="${X + PW + 32}" y="${(Y + H * k / 2 + 4).toFixed(1)}">${v}${k === 0 ? ' dB' : ''}</text>`).join('')
      + '</svg>';
  };
  img.src = src;
}

// each section on its own: a file it cannot use leaves the rest of the page as it is
export async function skyAll(ix) {
  const msg = 'This part of the station\'s data could not be read just now.';
  const ids = { sky: ['skyLatestBody', 'skyFilmBody', 'keoBody', 'trailsBody', 'camBody'], dark: ['darkBody'], radar: ['radarBody', 'echoBody', 'echoPicBody'] };
  await Promise.all([['sky', sky], ['dark', dark], ['radar', radar]].map(([k, f]) => f(ix).catch(() => {
    for (const id of ids[k]) $(id).innerHTML = empty(msg);
  })));
}

export function skyFailed(msg) {
  lastIx = null; echoShown = null; echoTurn++;
  $('skyLatestTitle').textContent = 'Latest frame'; $('skyFilmTitle').textContent = 'The night as a film';
  $('radarTitle').textContent = 'Meteors each hour'; $('echoTitle').textContent = 'The day\'s strongest echo';
  for (const id of ['skyLatestBody', 'skyFilmBody', 'keoBody', 'trailsBody', 'camBody', 'darkBody', 'radarBody', 'echoBody', 'echoPicBody']) $(id).innerHTML = empty(msg);
  for (const id of ['skyLatestWhen', 'skyFilmWhen', 'keoWhen', 'trailsWhen', 'camWhen', 'darkWhen', 'radarWhen', 'echoWhen', 'echoListWhen']) $(id).textContent = '';
  for (const id of ['camDl', 'darkDl', 'radarDl']) $(id).hidden = true;
  $('nightSeg').hidden = true;
}
