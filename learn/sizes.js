// NASA and ESA Data Projects · Learn · lesson 2, sizes · © 2026 Malcolm Syme · mcsyme11@gmail.com
//
// The size calculator (D = 1329 ÷ √p × 10^(−H/5) km, the formula of NASA/JPL's Center for Near Earth Object Studies,
// the same as the Asteroid Tracker's asteroid-tracker/format.js), the coming fortnight's passes sized from H
// (asteroid-tracker/data/soon.json) and asteroids with a measured size and albedo (asteroid-tracker/data/phys.json).

import { fmt, sig, esc } from './learn.js';
import { compareSize } from '../asteroid-tracker/compare.js';

const $ = (id) => document.getElementById(id);
export const diameterKm = (H, p) => 1329 / Math.sqrt(p) * 10 ** (-H / 5);
/** A size in metres or kilometres. */
export const sizeText = (km) => (km >= 1 ? `${sig(km, 3)} km` : `${sig(km * 1000, km < 0.01 ? 2 : 3)} m`);

function calc() {
  const H = parseFloat($('hVal').value), p = parseFloat($('pVal').value);
  $('hOut').textContent = H.toFixed(1);
  const d = diameterKm(H, p), lo = diameterKm(H, 0.25), hi = diameterKm(H, 0.05);
  const out = $('sOut');
  out.querySelector('[data-u="d"]').textContent = sizeText(d);
  out.querySelector('[data-u="r"]').textContent = `${sizeText(lo)} to ${sizeText(hi)}`;
  const c = compareSize(d * 1000, d * 1000).replace(/^About /, '').replace(/^A little more than /, 'a little more than ');
  out.querySelector('[data-u="c"]').textContent = c || '—';
}
$('hVal').addEventListener('input', calc);
$('pVal').addEventListener('change', calc);
calc();

const NAMES = { 433: 'Eros', 887: 'Alinda', 1036: 'Ganymed', 1566: 'Icarus', 1620: 'Geographos', 1862: 'Apollo', 1866: 'Sisyphus',
  2062: 'Aten', 3122: 'Florence', 3200: 'Phaethon', 4179: 'Toutatis', 4660: 'Nereus', 25143: 'Itokawa', 65803: 'Didymos',
  99942: 'Apophis', 101955: 'Bennu', 162173: 'Ryugu' };

async function json(path) {
  const r = await fetch(new URL(path, import.meta.url));
  if (!r.ok) throw new Error(r.status);
  return r.json();
}

async function byH() {
  const box = $('byH');
  try {
    const d = await json('../asteroid-tracker/data/soon.json');
    const rows = d.rows.filter((x) => x[1] >= Date.now() - 86400000 && x[3] !== null).sort((a, b) => a[3] - b[3]);
    if (!rows.length) { box.innerHTML = '<p class="state">No passes in the coming fortnight.</p>'; return; }
    box.innerHTML = '<table class="table stack"><thead><tr><th>Asteroid</th><th class="r">H</th><th class="r">Could be</th></tr></thead><tbody>'
      + rows.map(([name, , , H]) => `<tr><td>${esc(name)}</td><td class="r" data-l="H">${fmt(H, 1)}</td>`
        + `<td class="r" data-l="Could be">${sizeText(diameterKm(H, 0.25))} to ${sizeText(diameterKm(H, 0.05))}</td></tr>`).join('')
      + '</tbody></table>';
  } catch { box.innerHTML = '<p class="state">The passes could not be loaded.</p>'; }
}

async function measured() {
  const box = $('measured');
  try {
    const d = await json('../asteroid-tracker/data/phys.json');
    const f = d.fields;
    const [iD, iDia, iAlb] = ['des', 'diameter', 'albedo'].map((k) => f.indexOf(k));
    const rows = d.rows.filter((r) => NAMES[r[iD]] && r[iDia] && r[iAlb]).sort((a, b) => a[iAlb] - b[iAlb]);
    if (!rows.length) throw new Error('none');
    box.innerHTML = '<table class="table stack"><thead><tr><th>Asteroid</th><th class="r">Measured size</th><th class="r">Albedo</th></tr></thead><tbody>'
      + rows.map((r) => `<tr><td>${esc(r[iD])} ${esc(NAMES[r[iD]])}</td><td class="r" data-l="Measured size">${sizeText(r[iDia])}</td>`
        + `<td class="r" data-l="Albedo">${fmt(r[iAlb], 3)}</td></tr>`).join('')
      + '</tbody></table>';
  } catch { box.innerHTML = '<p class="state">The measured sizes could not be loaded.</p>'; }
}
byH(); measured();
