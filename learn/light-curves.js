// NASA and ESA Data Projects · Learn · lesson 3, light curves · © 2026 Malcolm Syme · mcsyme11@gmail.com
//
// A transit to change (the dip a planet of a chosen size makes in front of a star of a chosen size: depth =
// (Rp ÷ Rs)², drawn with a little made-up scatter so it looks like measurements), and real planets from the
// Exoplanets project's weekly copy of the NASA Exoplanet Archive (exoplanets/data/planets.json, read through
// exoplanets/data.js), each with its size worked out from its dip.

import { fmt, sig, esc } from './learn.js';
import { loadPlanets, planetUrl } from '../exoplanets/data.js';

const $ = (id) => document.getElementById(id);
const SUN_IN_EARTHS = 109.2;          // the Sun's radius in Earth radii (695,700 km ÷ 6,371 km)
const NS = 'http://www.w3.org/2000/svg';
const el = (tag, attrs = {}, style = {}) => {
  const e = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  Object.assign(e.style, style);
  return e;
};

/** The depth as a fraction for a planet of rp Earth radii and a star of rs Sun radii. */
export const depthOf = (rp, rs) => Math.min(1, (rp / (rs * SUN_IN_EARTHS)) ** 2);
const depthText = (d) => (d >= 0.001 ? `${sig(d * 100, 3)} %` : `${sig(d * 100, 2)} %, ${fmt(d * 1e6)} parts per million`);

function draw() {
  const rp = parseFloat($('rpVal').value), rs = parseFloat($('rsVal').value);
  $('rpOut').textContent = `${rp.toFixed(1)} Earth`;
  $('rsOut').textContent = `${rs.toFixed(2)} Sun`;
  const depth = depthOf(rp, rs);
  const svg = $('toy');
  svg.replaceChildren();
  // a phone gets a smaller drawing space, so the numbers keep a readable size (learn.css gives the frame its shape)
  const narrow = svg.getBoundingClientRect().width < 560;
  const W = narrow ? 360 : 720, H = narrow ? 300 : 260, L = narrow ? 58 : 64, R = 14, T = narrow ? 34 : 14, B = 40;
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  const span = Math.max(depth * 1.35, 0.0002);
  const y = (v) => T + (1 - v) / span * (H - T - B);           // v: brightness as a fraction of normal
  const x = (t) => L + (t + 1) / 2 * (W - L - R);               // t: -1 … 1, the transit in the middle
  const dec = Math.min(5, Math.max(0, Math.ceil(-Math.log10(span * 100 / 4)) + 1));
  const g = el('g', { class: 'grid' });
  for (let i = 0; i <= 4; i++) {
    const v = 1 - span * i / 4;
    g.append(el('line', { x1: L, x2: W - R, y1: y(v), y2: y(v) }));
    const t = el('text', { x: L - 8, y: y(v) + 4, 'text-anchor': 'end' });
    t.textContent = (v * 100).toFixed(dec).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');
    g.append(t);
  }
  svg.append(g);
  // the axis title: along the axis on a computer, above it on a phone, where the numbers take the room beside it
  const yt = narrow ? el('text', { class: 'axt', x: 4, y: 16 })
    : el('text', { class: 'axt', x: 14, y: T + 4, transform: `rotate(-90 14 ${T + 4})`, 'text-anchor': 'end' });
  yt.textContent = 'Brightness, %';
  const xt = el('text', { class: 'axt', x: (L + W - R) / 2, y: H - 10, 'text-anchor': 'middle' });
  xt.textContent = 'Time →';
  svg.append(yt, xt);
  // the shape: flat, a slope in (the planet crossing the star's edge), flat bottom, a slope out
  const edge = Math.min(0.45, 0.06 + 0.5 * rp / (rs * SUN_IN_EARTHS) * 3);
  const shape = (t) => {
    const a = Math.abs(t), half = 0.45;
    if (a >= half) return 1;
    if (a <= half - edge) return 1 - depth;
    return 1 - depth * (half - a) / edge;
  };
  // made-up scatter, the same every time for the same settings
  let seed = 7;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647 - 0.5; };
  const noise = span * 0.06;
  const dots = el('g');
  for (let i = 0; i <= 160; i++) {
    const t = -1 + 2 * i / 160;
    dots.append(el('circle', { cx: x(t), cy: y(shape(t) + rnd() * noise), r: 2.4 }, { fill: 'var(--s2)', opacity: '.75' }));
  }
  svg.append(dots);
  let d = '';
  for (let i = 0; i <= 400; i++) { const t = -1 + 2 * i / 400; d += (i ? 'L' : 'M') + x(t).toFixed(1) + ' ' + y(shape(t)).toFixed(1); }
  svg.append(el('path', { d, fill: 'none' }, { stroke: 'var(--s1)', strokeWidth: '2' }));
  // the depth, marked
  const mx = narrow ? x(0.9) : x(0.62);
  svg.append(el('line', { x1: mx, x2: mx, y1: y(1), y2: y(1 - depth) }, { stroke: 'var(--brass)', strokeDasharray: '3 3' }));
  const lab = el('text', { x: narrow ? mx - 8 : mx + 8, y: (y(1) + y(1 - depth)) / 2 + 4, 'text-anchor': narrow ? 'end' : 'start' }, { fill: 'var(--ink)', fontSize: narrow ? '14px' : '13px' });
  lab.textContent = `depth ${sig(depth * 100, 2)} %`;
  svg.append(lab);
  $('toyAside').textContent = `planet ${rp.toFixed(1)} Earth radii, star ${rs.toFixed(2)} Sun radii`;
  $('toyCap').textContent = `A planet ${rp.toFixed(1)} times the Earth’s width in front of a star ${rs.toFixed(2)} times the Sun’s dims it by ${depthText(depth)}: (${rp.toFixed(1)} ÷ ${fmt(rs * SUN_IN_EARTHS, 1)})².`;
  svg.setAttribute('aria-label', `The star's brightness dipping by ${sig(depth * 100, 2)} per cent as the planet crosses it`);
}
$('rpVal').addEventListener('input', draw);
$('rsVal').addEventListener('input', draw);
draw();

const PICKS = ['KELT-9 b', 'WASP-12 b', 'WASP-17 b', 'HD 209458 b', 'HD 189733 b', 'GJ 1214 b', 'K2-18 b', 'Kepler-22 b',
  'LHS 1140 b', 'Kepler-452 b', 'Kepler-10 b', 'Kepler-186 f', 'TOI-700 d', 'TRAPPIST-1 e'];
async function real() {
  const box = $('realList');
  try {
    const d = await loadPlanets();
    const rows = PICKS.map((n) => d.byName.get(n)).filter((p) => p && p.depth && p.srad);
    if (!rows.length) throw new Error('none');
    box.innerHTML = '<table class="table stack wide"><thead><tr><th>Planet</th><th class="r">Dip</th><th class="r">Star’s radius, Earths</th>'
      + '<th class="r">Planet worked out, Earths</th><th class="r">Archive’s figure, Earths</th></tr></thead><tbody>'
      + rows.map((p) => {
        const rsE = p.srad * SUN_IN_EARTHS, rp = rsE * Math.sqrt(p.depth / 100);
        return `<tr><td><a href="../exoplanets/${planetUrl(p.name)}">${esc(p.name)}</a></td>`
          + `<td class="r" data-l="Dip">${sig(p.depth, 3)} %</td>`
          + `<td class="r" data-l="Star, Earths">${fmt(rsE, 1)}</td>`
          + `<td class="r" data-l="Worked out">${fmt(rp, 2)}</td>`
          + `<td class="r" data-l="Archive’s figure">${p.radius ? fmt(p.radius, 2) : '—'}</td></tr>`;
      }).join('') + '</tbody></table>';
  } catch {
    box.innerHTML = '<p class="state">The planet list could not be loaded. The transit above still works.</p>';
  }
}
real();
