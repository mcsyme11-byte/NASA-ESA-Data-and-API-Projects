// NASA and ESA Data Projects · Learn · the glossary's filter · © 2026 Malcolm Syme · mcsyme11@gmail.com
//
// Typing in the box hides the words that do not match (in the word, its short form or its explanation); letters with
// no word left are hidden too. The address may carry a word to find: glossary.html?q=kp.

const $ = (id) => document.getElementById(id);
const q = $('gq'), list = $('glist'), none = $('gnone'), count = $('gcount');
const items = [...list.querySelectorAll('.gterms > div')];
const total = items.length;
const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const text = new Map(items.map((d) => [d, norm(d.textContent)]));
const head = new Map(items.map((d) => [d, norm(d.querySelector('dt').textContent)]));

function filter() {
  const v = norm(q.value.trim());
  let shown = 0;
  for (const d of items) {
    const hit = !v || head.get(d).includes(v) || text.get(d).includes(v);
    d.hidden = !hit;
    if (hit) shown += 1;
  }
  for (const g of list.querySelectorAll('.ggroup')) g.hidden = !g.querySelector('.gterms > div:not([hidden])');
  none.hidden = shown > 0;
  count.textContent = v ? `${shown} of ${total} words match “${q.value.trim()}”.` : `${total} words and units.`;
}
q.addEventListener('input', filter);
const start = new URLSearchParams(location.search).get('q');
if (start) { q.value = start; filter(); }
