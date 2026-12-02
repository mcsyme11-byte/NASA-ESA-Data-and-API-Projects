// NASA and ESA Data Projects · Learn · lesson 1, distances · © 2026 Malcolm Syme · mcsyme11@gmail.com
//
// The converter (any distance into the four units and light time) and the table of the coming fortnight's asteroid
// passes, read from the Asteroid Tracker's copy of NASA/JPL's close-approach data (asteroid-tracker/data/soon.json).

import { fmt, sig, sci, esc, dateText } from './learn.js';

const LD = 384400, AU = 149597870.7, LY = 9.4607304725808e12, C = 299792.458;
const KM = { km: 1, ld: LD, au: AU, ly: LY };
const $ = (id) => document.getElementById(id);

/** Light time for a distance in km, in the unit that reads best. */
export function lightTime(km) {
  const s = km / C;
  if (s < 120) return `${sig(s, 3)} seconds`;
  if (s < 7200) return `${sig(s / 60, 3)} minutes`;
  if (s < 172800) return `${sig(s / 3600, 3)} hours`;
  if (s < 3 * 365.25 * 86400) return `${sig(s / 86400, 3)} days`;
  return `${sig(s / (365.25 * 86400), 3)} years`;
}

function convert() {
  const v = parseFloat($('dVal').value);
  const out = $('dOut');
  const set = (u, t) => { out.querySelector(`[data-u="${u}"]`).innerHTML = t; };
  if (!isFinite(v) || v < 0) { for (const u of ['km', 'ld', 'au', 't', 'ly']) set(u, '—'); return; }
  const km = v * KM[$('dUnit').value];
  set('km', sci(km, 4));
  set('ld', sci(km / LD, 3));
  set('au', sci(km / AU, 3));
  set('t', km ? lightTime(km) : '0 seconds');
  set('ly', sci(km / LY, 3));
}
$('dVal').addEventListener('input', convert);
$('dUnit').addEventListener('change', convert);
convert();

async function passes() {
  const box = $('passes');
  try {
    const r = await fetch(new URL('../asteroid-tracker/data/soon.json', import.meta.url));
    if (!r.ok) throw new Error(r.status);
    const d = await r.json();
    const now = Date.now();
    const rows = d.rows.filter((x) => x[1] >= now - 86400000).sort((a, b) => a[1] - b[1]);
    if (!rows.length) {
      box.innerHTML = '<p class="state">No asteroid is due within 10 lunar distances in the coming fortnight.</p>';
      return;
    }
    box.innerHTML = '<table class="table stack"><thead><tr><th>Asteroid</th><th>Closest (UTC)</th><th class="r">Lunar distances</th>'
      + '<th class="r">Kilometres</th><th class="r">Astronomical units</th><th class="r">Light takes</th></tr></thead><tbody>'
      + rows.map(([name, t, ld, , id]) => {
        const km = ld * LD;
        const n = id ? `<a href="../asteroid-tracker/object.html?id=${encodeURIComponent(id)}&amp;t=${t}">${esc(name)}</a>` : esc(name);
        return `<tr><td>${n}</td><td data-l="Closest (UTC)">${dateText(t)}</td><td class="r" data-l="Lunar distances">${fmt(ld, 2)}</td>`
          + `<td class="r" data-l="Kilometres">${fmt(Math.round(km / 100) * 100)}</td><td class="r" data-l="Astronomical units">${fmt(km / AU, 4)}</td>`
          + `<td class="r" data-l="Light takes">${lightTime(km)}</td></tr>`;
      }).join('') + '</tbody></table>';
    $('passesNote').textContent = `Distances are from the centre of the Earth, at the moment of closest approach. NASA/JPL's list as of ${dateText(Date.parse(d.updated))}.`;
  } catch {
    box.innerHTML = '<p class="state">The list of passes could not be loaded. The converter above still works.</p>';
  }
}
passes();
