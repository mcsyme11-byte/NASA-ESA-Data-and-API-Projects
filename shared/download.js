// NASA and ESA Data Projects · download.js · downloads of charts and tables · © 2026 Malcolm Syme · mcsyme11@gmail.com
//
// The download buttons in a panel's head (docs/DESIGN.md, "Download buttons", added Dec 2, 2026):
//   <span class="dlbar" role="group" aria-label="Download"><button class="dl" type="button" data-dl="png">Image</button>
//     <button class="dl" type="button" data-dl="csv">CSV</button></span>
// shared/footer.js loads this file the first time one is pressed, and calls download(button).
//   png  the panel's chart (an svg.chart or a canvas), drawn on a dark panel at twice its size, with the panel's title
//        above it and the page's address and the site's name below, so a copy pasted into a report says where it is from;
//   csv  the panel's table (the first table.table), every row as shown, with the page's address in a last line.
// Nothing is sent anywhere: the file is made in the browser.

const SITE = 'NASA and ESA Data Projects';
// the computed styles copied onto each part of a chart, so it looks the same outside the page
const PROPS = ['fill', 'fill-opacity', 'stroke', 'stroke-width', 'stroke-opacity', 'stroke-dasharray', 'stroke-linecap', 'stroke-linejoin',
  'opacity', 'font-family', 'font-size', 'font-weight', 'font-style', 'letter-spacing', 'text-anchor', 'dominant-baseline',
  'text-transform', 'visibility', 'display', 'paint-order'];

const slug = (s) => (s || 'download').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60) || 'download';
const today = () => new Date().toISOString().slice(0, 10);
const clean = (s) => (s || '').replace(/\s+/g, ' ').trim();

function titleOf(panel) {
  const h = panel.querySelector('.ph :is(h2, h3)');
  return clean(h ? h.textContent : document.title.split(' · ')[0]);
}
function save(blob, name) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}

// ---- a table as CSV
function csv(panel) {
  const table = panel.querySelector('table');
  if (!table) throw new Error('no table');
  const cell = (c) => {
    const x = c.cloneNode(true);
    x.querySelectorAll('.sr, [aria-hidden="true"]').forEach((n) => n.remove());
    const t = clean(x.textContent);
    return /[",\n]/.test(t) ? `"${t.replace(/"/g, '""')}"` : t;
  };
  const lines = [];
  for (const tr of table.querySelectorAll('tr')) {
    if (tr.closest('table') !== table || tr.hidden) continue;
    lines.push([...tr.children].map(cell).join(','));
  }
  lines.push('', `"From ${location.href.split('#')[0]} (${SITE}), ${today()}"`);
  save(new Blob(['﻿' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8' }), `${slug(titleOf(panel))}-${today()}.csv`);
}

// ---- a chart as PNG
function inlineStyles(src, dst) {
  const cs = getComputedStyle(src);
  let style = '';
  for (const p of PROPS) { const v = cs.getPropertyValue(p); if (v) style += `${p}:${v};`; }
  dst.setAttribute('style', style);
  const a = src.children, b = dst.children;
  for (let i = 0; i < a.length; i++) if (b[i]) inlineStyles(a[i], b[i]);
}
async function svgImage(svg) {
  const r = svg.getBoundingClientRect();
  const copy = svg.cloneNode(true);
  inlineStyles(svg, copy);
  copy.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  copy.setAttribute('width', Math.round(r.width));
  copy.setAttribute('height', Math.round(r.height));
  const url = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(copy));
  const img = new Image();
  img.decoding = 'sync';
  await new Promise((ok, bad) => { img.onload = ok; img.onerror = bad; img.src = url; });
  return { img, w: r.width, h: r.height };
}
async function png(panel) {
  const chart = panel.querySelector('svg.chart, .pb canvas');
  if (!chart) throw new Error('no chart');
  const src = chart instanceof HTMLCanvasElement
    ? { img: chart, w: chart.getBoundingClientRect().width, h: chart.getBoundingClientRect().height }
    : await svgImage(chart);
  const frame = chart.closest('.pb') || panel;
  const fs = getComputedStyle(frame), ps = getComputedStyle(panel);
  const bg = fs.backgroundColor !== 'rgba(0, 0, 0, 0)' ? fs.backgroundColor : ps.backgroundColor;
  const ink = ps.getPropertyValue('--ink').trim() || '#EDE6D3';
  const muted = ps.getPropertyValue('--muted').trim() || '#98A0AB';
  const brass = ps.getPropertyValue('--brass').trim() || '#C0A062';
  const font = getComputedStyle(document.body).fontFamily;
  const S = 2, pad = 28, head = 58, foot = 44;
  const W = Math.round(src.w + 2 * pad), H = Math.round(src.h + head + foot);
  const c = document.createElement('canvas');
  c.width = W * S; c.height = H * S;
  const g = c.getContext('2d');
  g.scale(S, S);
  g.fillStyle = bg || '#0C1119';
  g.fillRect(0, 0, W, H);
  g.fillStyle = ink;
  g.font = `20px ${font}`;
  g.textBaseline = 'alphabetic';
  g.fillText(titleOf(panel), pad, 36, W - 2 * pad);
  g.drawImage(src.img, pad, head, src.w, src.h);
  g.fillStyle = brass;
  g.fillRect(pad, H - foot + 6, 28, 1);
  g.fillStyle = muted;
  g.font = `12px ${font}`;
  g.fillText(`${SITE} · ${location.href.split('#')[0]} · ${today()}`, pad, H - 16, W - 2 * pad);
  const blob = await new Promise((ok) => c.toBlob(ok, 'image/png'));
  if (!blob) throw new Error('canvas');
  save(blob, `${slug(titleOf(panel))}-${today()}.png`);
}

/** Makes the file for one download button. */
export async function download(button) {
  const panel = button.closest('.panel, figure, section');
  if (!panel) return;
  button.setAttribute('aria-busy', 'true');
  try {
    if (button.dataset.dl === 'csv') csv(panel); else await png(panel);
  } catch {
    try { (await import(new URL('motion.js' + new URL(import.meta.url).search, import.meta.url).href)).toast('Couldn’t make the file: the data is not loaded yet', { bad: true }); } catch { /* no notice */ }
  } finally {
    button.removeAttribute('aria-busy');
  }
}
