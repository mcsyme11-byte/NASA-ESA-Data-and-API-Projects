// NASA and ESA Data Projects · Learn · lesson 5, weather on Mars · © 2026 Malcolm Syme · mcsyme11@gmail.com
//
// Two calculators (an age in Mars years and sols; a temperature from kelvin) and the latest sols of Curiosity's weather
// from the Mars Data project's cleaned table (mars-data/data/summary.json: daily values, temperatures in kelvin,
// pressure in pascals).

import { fmt, esc } from './learn.js';

const $ = (id) => document.getElementById(id);
const SOL_DAYS = 88775.244 / 86400;     // 1.02749
const MARS_YEAR_DAYS = 686.98;

function age() {
  const b = Date.parse($('bDay').value), out = $('bOut');
  const days = (Date.now() - b) / 86400000;
  const ok = isFinite(days) && days >= 0;
  out.querySelector('[data-u="y"]').textContent = ok ? fmt(days / MARS_YEAR_DAYS, 1) : '—';
  out.querySelector('[data-u="s"]').textContent = ok ? fmt(Math.floor(days / SOL_DAYS)) : '—';
}
function temp() {
  const k = parseFloat($('tK').value), out = $('tOut');
  const ok = isFinite(k) && k >= 0;
  const c = k - 273.15;
  out.querySelector('[data-u="c"]').textContent = ok ? `${fmt(c, 1)} °C`.replace('-', '−') : '—';
  out.querySelector('[data-u="f"]').textContent = ok ? `${fmt(c * 9 / 5 + 32, 1)} °F`.replace('-', '−') : '—';
}
$('bDay').addEventListener('input', age);
$('tK').addEventListener('input', temp);
age(); temp();

/** The northern season at a solar longitude. */
export function season(ls) {
  const s = ['spring', 'summer', 'autumn', 'winter'][Math.floor(((ls % 360) + 360) % 360 / 90)];
  return `northern ${s}`;
}
const c = (k) => (k === null || k === undefined ? '—' : `${fmt(k - 273.15)} °C`.replace('-', '−'));

async function sols() {
  const box = $('sols');
  try {
    const r = await fetch(new URL('../mars-data/data/summary.json', import.meta.url));
    if (!r.ok) throw new Error(r.status);
    const d = await r.json();
    const i = Object.fromEntries(d.cols.map((k, n) => [k, n]));
    const rows = d.rows.slice(-10).reverse();
    box.innerHTML = '<table class="table stack"><thead><tr><th>Sol</th><th>Earth date</th><th class="r">Ls</th><th>Season</th>'
      + '<th class="r">High</th><th class="r">Low</th><th class="r">Pressure</th></tr></thead><tbody>'
      + rows.map((x) => `<tr><td>${fmt(x[i.sol])}</td><td data-l="Earth date">${esc(x[i.utc_date])}</td><td class="r" data-l="Ls">${fmt(x[i.ls], 1)}°</td>`
        + `<td data-l="Season">${season(x[i.ls])}</td><td class="r" data-l="High">${c(x[i.air_temp_max])}</td><td class="r" data-l="Low">${c(x[i.air_temp_min])}</td>`
        + `<td class="r" data-l="Pressure">${x[i.pressure_mean] ? fmt(x[i.pressure_mean]) + ' Pa' : '—'}</td></tr>`).join('')
      + '</tbody></table>';
    if (d.meta && d.meta.last_date) $('realAside').textContent = `The newest sol released so far is ${fmt(d.meta.last_sol)}, ${d.meta.last_date}: NASA releases the rover’s weather files a few months after they are measured.`;
  } catch {
    box.innerHTML = '<p class="state">The weather could not be loaded. The calculators above still work.</p>';
  }
}
sols();
