// NASA and ESA Data Projects · shared/area.js · © 2026 Malcolm Syme · mcsyme11@gmail.com
//
// The general area of a point on the Earth, for a photo taken from the space station (Dec 4, 2026): the country it is
// in, from Natural Earth's country outlines that the Image Explorer keeps (image-explorer/data/countries.json, 1:50m,
// public domain; the same as the Earth map's "tap the map"), or else the ocean or sea, from rough boxes of longitude and
// latitude. The outlines (about 770 kB) are read only when an area is first asked for.
//
//   import { areaOf, fmtLL, earthMapLink, copyThenGo } from '…/shared/area.js';
//   await areaOf(-34.4, -72.5)   →  'the Pacific Ocean'      (await areaOf(-33.4, -70.6) → 'Chile')
//   fmtLL(-34.4, -72.5)          →  '34.40° S, 72.50° W'
//   earthMapLink(lat, lon, id)   →  the Earth map at that spot, with the photo's day: image-explorer/explore.html?at=…&photo=…#earth

const root = new URL('../', import.meta.url.split('?')[0]);
let outlines = null;
const load = () => outlines ??= fetch(new URL('image-explorer/data/countries.json', root)).then((r) => (r.ok ? r.json() : [])).catch(() => []);

function inRing(r, x, y) {                     // ray casting: is (x, y) inside the ring?
  let a = false;
  for (let i = 0, j = r.length - 1; i < r.length; j = i++) {
    const [xi, yi] = r[i], [xj, yj] = r[j];
    if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) a = !a;
  }
  return a;
}
// The oceans and the larger seas, by rough boxes (checked in this order); good enough for "the general area".
function waterAt(lat, lon) {
  if (lat <= -60) return 'the Southern Ocean';
  if (lat >= 66) return 'the Arctic Ocean';
  if (lat >= 30 && lat <= 46 && lon >= -6 && lon <= 36) return 'the Mediterranean Sea';
  if (lat >= 18 && lat <= 31 && lon >= -98 && lon <= -81) return 'the Gulf of Mexico';
  if (lat >= 8 && lat < 23 && lon >= -88 && lon <= -60) return 'the Caribbean Sea';
  if (lat >= 10 && lat <= 31 && lon >= 32 && lon <= 44) return 'the Red Sea';
  if (lat >= 23 && lat <= 31 && lon >= 47 && lon <= 57) return 'the Persian Gulf';
  if (lat >= 0 && lat <= 25 && lon >= 99 && lon <= 121) return 'the South China Sea';
  if ((lon >= -70 && lon < 20) || (lat > 25 && lon >= -82 && lon < -70) || (lat > 45 && lon >= -100 && lon < -70)) return 'the Atlantic Ocean';
  if ((lon >= 20 && lon < 100 && lat < 30) || (lon >= 100 && lon < 147 && lat < -10)) return 'the Indian Ocean';
  return 'the Pacific Ocean';
}
export async function areaOf(lat, lon) {
  const C = await load();
  const hit = (C || []).find(([, , [w, s, e, n], rings]) => lon >= w && lon <= e && lat >= s && lat <= n && rings.some((r) => inRing(r, lon, lat)));
  return hit ? hit[1] : waterAt(lat, lon);
}
export const fmtLL = (lat, lon) => `${Math.abs(lat).toFixed(2)}° ${lat >= 0 ? 'N' : 'S'}, ${Math.abs(lon).toFixed(2)}° ${lon >= 0 ? 'E' : 'W'}`;
export const earthMapLink = (lat, lon, id) => new URL(`image-explorer/explore.html?at=${lat.toFixed(4)},${lon.toFixed(4)}${id ? '&photo=' + encodeURIComponent(id) : ''}#earth`, root).href;
// A link that copies the coordinates first, then opens its page (a plain click; Ctrl- or middle-click open as usual).
export function copyThenGo(a, text) {
  a.addEventListener('click', async (e) => {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    try { await Promise.race([navigator.clipboard.writeText(text), new Promise((r) => setTimeout(r, 400))]); } catch { /* the page still opens */ }
    location.href = a.href;
  });
}
