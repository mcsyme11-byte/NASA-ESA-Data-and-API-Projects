// NASA and ESA Data Projects · map/preview.js · the home page's preview of the solar system map · © 2026 Malcolm Syme · mcsyme11@gmail.com
//
// (Dec 4, 2026) The solar system map, turning slowly at today's date: the potentially hazardous asteroids
// (asteroid-tracker/data/preview.json, about 2,500) as fine dots and the spacecraft as small diamonds in their agency's
// colour, with the planets. Not interactive: a click opens the full map. Pauses when off screen or in a background
// tab, and stays still for people who prefer reduced motion. Either half works without the other.
import { SpaceMap, TDB_UTC, usePlanetData } from '../spacecraft/spacemap.js';  // Horizons' TDB sample times to UTC (Dec 5, 2026)
import { Asteroids } from '../asteroid-tracker/skymap.js';
import { satrecOf } from '../shared/sats.js';
import { AU_KM, jdFromMs } from '../asteroid-tracker/orbit.js';

const getJson = (u) => fetch(u).then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))));
const MAIN = new Set(['NASA', 'ESA', 'JAXA', 'ISRO', 'CNSA']);
const COLOUR = { NASA: '#8AA9C9', ESA: '#8FB996', JAXA: '#C9784A', ISRO: '#B79AC8', CNSA: '#D1A956', Other: '#EDE6D3' };

export async function mountMapPreview(canvas, root, { onCount } = {}) {
  const [neos, cat, pos, tle] = await Promise.allSettled([getJson(root + 'asteroid-tracker/data/preview.json'),
    getJson(root + 'spacecraft/catalogue.json'), getJson(root + 'spacecraft/data/positions.json'), getJson(root + 'spacecraft/data/tle.json')]);
  const craft = [];
  if (cat.status === 'fulfilled') {
    const P = pos.status === 'fulfilled' ? pos.value.craft || {} : {}, T = tle.status === 'fulfilled' ? tle.value.sats || [] : [];
    if (pos.status === 'fulfilled') usePlanetData(pos.value);
    const tleBy = Object.fromEntries(T.map((s) => [s.key, s]));
    for (const info of cat.value.craft) {
      if (info.fleet) continue;
      const ag = info.agencies.find((a) => MAIN.has(a)) || 'Other';
      if (info.src.tle) { const rec = tleBy[info.key] && satrecOf(tleBy[info.key]); if (rec) craft.push({ key: info.key, info, ag, parent: 'Earth', rec }); continue; }
      if (info.src.site) { craft.push({ key: info.key, info, ag, parent: info.src.center, site: info.src.site, local: true }); continue; }
      const s = P[info.key];
      if (s && s.xyz && s.xyz.length >= 6) craft.push({ key: info.key, id: info.key, info, ag, parent: s.parent, local: !!info.src.local, samples: [s.jd0 - TDB_UTC, s.step, ...s.xyz.map((v) => v / AU_KM)] });
    }
  }
  const rows = neos.status === 'fulfilled' ? neos.value.rows : [];
  if (!rows.length && !craft.length) throw new Error('no data');
  const ast = rows.length ? new Asteroids(rows) : null;
  const map = new SpaceMap(canvas, { asteroids: ast, interactive: false, tilt: 58, spin: -30, viewR: 1.9 });
  map.markStyle = 'dot'; map.colourOf = (c) => COLOUR[c.ag];
  map.craft = craft; map.far = new Set();
  map.planets = ['Mercury', 'Venus', 'Earth', 'Mars'];   // the inner planets: further out, their orbits would cross the frame
  if (ast) { map.colorBy = 'tone'; map.tone = new Uint8Array(ast.n); map.tonePal = [[209, 169, 86, 0.75, 1]]; }
  map.quick = true;
  onCount && onCount(ast ? neos.value.total || ast.n : 0, craft.length);
  let jd = jdFromMs(Date.now()), last = 0, visible = true, raf = null;
  map.setDate(jd);
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return map;
  const frame = (t) => {
    raf = null;
    const dt = last ? Math.min(0.05, (t - last) / 1000) : 0; last = t;
    map.spin += dt * 2.5;                       // a slow turn; time stays at today, so the spacecraft stay where they are
    map.request();
    loop();
  };
  const loop = () => { if (visible && !document.hidden && !raf) raf = requestAnimationFrame(frame); };
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; last = 0; loop(); }).observe(canvas);
  document.addEventListener('visibilitychange', () => { last = 0; loop(); });
  loop();
  return map;
}
