// NASA and ESA Data Projects · ground-station/lib.js · what the NGS page's scripts share · © 2026 Malcolm Syme · mcsyme11@gmail.com
//
// The station's data address, the paths it may read (NEDAP-NGS-Data docs/FORMAT.md), dates and times as the page
// writes them (Meteor, ISS, sky and radar times to the hour only: docs/PRIVACY.md there), and the picture helpers
// (fade-in, a picture that fails to load, the full-size viewer). Used by station.js and sky.js.

export const DATA = 'https://raw.githubusercontent.com/mcsyme11-byte/NEDAP-NGS-Data/data/';
export const $ = (id) => document.getElementById(id);
export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// only paths the format allows (NEDAP-NGS-Data docs/FORMAT.md): each folder with its own kinds of file; letters,
// digits, - and _ in the name
const SAFE = new RegExp('^(?:(?:goes|meteor|iss/sstv)/[\\w-]+\\.(?:jpg|png|webp)'
  + '|sky/(?:nights/\\d{4}-\\d{2}-\\d{2}/)?[\\w-]+\\.(?:jpg|mp4|json)'
  + '|sky/brightness/[\\w-]+\\.json'
  + '|radar/[\\w-]+\\.(?:png|json))$');
export const url = (f) => (SAFE.test(f || '') ? DATA + f : '');
export const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export const day = (y, m, d) => `${MONTHS[m - 1]} ${d}, ${y}`;
export const dayOf = (iso) => { const [y, m, d] = iso.slice(0, 10).split('-').map(Number); return day(y, m, d); };
export const shortDay = (iso) => { const [, m, d] = iso.slice(0, 10).split('-').map(Number); return `${MONTHS[m - 1]} ${d}`; };
export const hhmm = (iso) => iso.slice(11, 16);
export const hh = (iso) => iso.slice(11, 13);                 // the hour of "2026-12-20T03"
export const HOUR = 3600e3, DAY = 24 * HOUR;

// one of the station's JSON files, or null when it cannot be read
export async function getJSON(f) {
  const u = url(f);
  if (!u) return null;
  try { const r = await fetch(u, { cache: 'no-cache' }); return r.ok ? await r.json() : null; } catch { return null; }
}

// the station has uploaded at least once (an empty list then means nothing new, not a station still being built)
export const live = (ix) => !!(ix.status && ix.status.last_upload);

export function fadeIn(root) {
  for (const im of root.querySelectorAll('img')) {
    const ok = () => im.classList.add('ok');
    if (im.complete && im.naturalWidth) ok(); else im.addEventListener('load', ok, { once: true });
  }
}

// a picture that cannot be loaded is hidden with its frame and says so (docs/CHECKS.md, rule 10)
export function guard(img, msg, outer) {
  img.addEventListener('error', () => {
    const p = Object.assign(document.createElement('p'), { className: 'empty', textContent: msg });
    const shell = outer && img.closest(outer);
    if (shell) shell.replaceWith(p);                           // a picture inside a button: the button goes too
    else (img.closest('.ngs-pic') || img).replaceChildren(p);  // the frame (and its id) stays for the next picture
  }, { once: true });
}

export function viewer(title, src, alt, facts, credit) {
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
