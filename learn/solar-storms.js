// NASA and ESA Data Projects · Learn · lesson 4, storms from the Sun · © 2026 Malcolm Syme · mcsyme11@gmail.com
//
// Three small calculators (a flare class into X-ray brightness; Kp into the storm's name and the aurora's reach; a
// cloud's speed into its travel time) and the Sun's week, from the Space Weather project's twice-daily copy
// (space-weather/data/latest.json). The rules are the Space Weather page's (space-weather/app.js, charts.js, aurora.js).

import { fmt, sig, sci, esc } from './learn.js';

const $ = (id) => document.getElementById(id);
const AU = 149597870.7, DAY = 86400000;
const BASE = { A: 1e-8, B: 1e-7, C: 1e-6, M: 1e-5, X: 1e-4 };

/** A class such as "M2.5" as W/m², or null. */
export function flux(cls) {
  const m = /^\s*([ABCMX])\s*(\d+(?:\.\d+)?)?\s*$/i.exec(cls || '');
  return m ? BASE[m[1].toUpperCase()] * (m[2] ? parseFloat(m[2]) : 1) : null;
}
export const gName = (k) => (k >= 9 ? 'G5, extreme' : k >= 8 ? 'G4, severe' : k >= 7 ? 'G3, strong' : k >= 6 ? 'G2, moderate'
  : k >= 5 ? 'G1, minor' : k >= 4 ? 'active, no storm' : 'quiet');
/** Kp in thirds: 5, 5+, 6−. */
export function kpText(k) {
  const n = Math.round(k * 3) / 3, w = Math.round(n), f = n - w;
  return f > 0.1 ? `${w}+` : f < -0.1 ? `${w}−` : `${w}`;
}

function flare() {
  const f = flux($('fCls').value), out = $('fOut');
  out.querySelector('[data-u="f"]').innerHTML = f ? `${sci(f, 3)} W/m²` : 'a letter A, B, C, M or X, then a number';
  out.querySelector('[data-u="c"]').textContent = f ? `${sig(f / 1e-6, 2)} times` : '—';
}
function storm() {
  const k = Math.round(parseFloat($('kVal').value) * 3) / 3, out = $('kAns');
  $('kOut').textContent = kpText(k);
  out.querySelector('[data-u="n"]').textContent = gName(k);
  const edge = 66 - 2 * k;
  out.querySelector('[data-u="e"]').textContent = `${fmt(edge)}°`;
  out.querySelector('[data-u="h"]').textContent = `${fmt(edge - 4)}°`;
}
function cloud() {
  const v = parseFloat($('cSpd').value), out = $('cOut');
  const ok = isFinite(v) && v > 0;
  const h = ok ? AU / v / 3600 : NaN;
  out.querySelector('[data-u="t"]').textContent = ok ? `${sig(h, 3)} hours` : '—';
  out.querySelector('[data-u="d"]').textContent = ok ? `${sig(h / 24, 2)} days` : '—';
}
$('fCls').addEventListener('input', flare);
$('kVal').addEventListener('input', storm);
$('cSpd').addEventListener('input', cloud);
flare(); storm(); cloud();

const when = (t) => new Date(t).toLocaleString('en-CA', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'UTC' });
const classOf = (f) => {
  const [L, b] = f >= 1e-4 ? ['X', 1e-4] : f >= 1e-5 ? ['M', 1e-5] : f >= 1e-6 ? ['C', 1e-6] : f >= 1e-7 ? ['B', 1e-7] : ['A', 1e-8];
  return L + (f / b).toFixed(1);
};

async function week() {
  const box = $('flares');
  try {
    const r = await fetch(new URL('../space-weather/data/latest.json', import.meta.url));
    if (!r.ok) throw new Error(r.status);
    const d = await r.json();
    const now = Date.parse(d.updated) || Date.now();
    const obs = (d.kp || []).filter((x) => x.kind === 'obs' && x.t <= now).pop();
    if (obs) {
      $('kpNow').textContent = kpText(obs.kp);
      $('kpNote').textContent = `${gName(obs.kp)} · ${when(obs.t)} UTC`;
    } else $('kpNote').textContent = 'not in the copy';
    const fl = (d.ev && d.ev.flares || []).filter((x) => x.t >= now - 7 * DAY).sort((a, b) => b.t - a.t);
    $('flCount').textContent = fmt(fl.length);
    const big = fl.filter((x) => /^[MX]/.test(x.cls)).length;
    $('flNote').textContent = `${big} of them M or X class`;
    const top = fl.reduce((a, b) => (!a || b.flux > a.flux ? b : a), null);
    $('flTop').textContent = top ? top.cls : 'none';
    $('flTopNote').textContent = top ? `${when(top.t)} UTC` : 'no flare this week';
    const cm = (d.ev && d.ev.cmes || []).filter((x) => x.t >= now - 7 * DAY && x.speed);
    const fast = cm.reduce((a, b) => (!a || b.speed > a.speed ? b : a), null);
    $('cmeTop').innerHTML = fast ? `${fmt(fast.speed)}<small>km/s</small>` : 'none';
    $('cmeNote').textContent = fast ? `${when(fast.t)} UTC · ${sig(AU / fast.speed / 3600, 2)} hours to cross` : 'no coronal mass ejection this week';
    const rows = (d.ev && d.ev.flares || []).slice().sort((a, b) => b.t - a.t).slice(0, 25);
    box.innerHTML = rows.length ? '<table class="table stack"><thead><tr><th>Peak (UTC)</th><th>Class</th><th class="r">X-rays at the Earth</th><th class="r">Times a C1</th><th>Where on the Sun</th></tr></thead><tbody>'
      + rows.map((x) => `<tr><td>${when(x.t)}</td><td data-l="Class">${esc(x.cls || classOf(x.flux))}</td><td class="r" data-l="X-rays at the Earth">${sci(x.flux, 2)} W/m²</td>`
        + `<td class="r" data-l="Times a C1">${sig(x.flux / 1e-6, 2)}</td><td data-l="Where on the Sun">${x.region ? 'region ' + x.region + ', ' : ''}${esc(x.loc || '')}</td></tr>`).join('')
      + '</tbody></table>' : '<p class="state">No flares in the copy.</p>';
  } catch {
    box.innerHTML = '<p class="state">The Sun’s week could not be loaded. The calculators above still work.</p>';
    for (const id of ['kpNote']) $(id).textContent = 'could not be loaded';
  }
}
week();
