// NASA and ESA Data Projects · learn.js · © 2026 Malcolm Syme · mcsyme11@gmail.com
//
// What every Learn page shares (added Dec 2, 2026): the quiz at the end of each lesson, the record of finished
// lessons, and number formatting.
//
// A quiz is written in the page itself, so it reads without this script:
//   <div class="quiz" data-quiz="distances">
//     <fieldset class="q"><legend>The question</legend>
//       <div class="opts"><button type="button" data-ok>The right answer</button><button type="button">A wrong one</button></div>
//       <p class="why" hidden>Why the right answer is right.</p></fieldset>
//     …
//     <div class="qscore" aria-live="polite"><p>…</p></div>
//   </div>
// Pressing a choice marks it right or wrong, shows the right one and the reason, and counts the score. Once every
// question is answered, the lesson's best score is kept in this browser only (localStorage "nedap-learn", listed on
// the Privacy page) and the Learn page ticks the lesson.

const KEY = 'nedap-learn';
export function progress() {
  try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch { return {}; }
}
function save(lesson, score, of) {
  try {
    const p = progress();
    const best = p[lesson];
    if (!best || score > best.score) p[lesson] = { score, of, on: new Date().toISOString().slice(0, 10) };
    localStorage.setItem(KEY, JSON.stringify(p));
  } catch { /* private browsing: the score is shown but not kept */ }
}

export const fmt = (n, d = 0) => (n === null || n === undefined || !isFinite(n) ? '—'
  : Number(n).toLocaleString('en-CA', { minimumFractionDigits: d, maximumFractionDigits: d }));
/** n to s significant figures, written in full (0.000613, 1,234,000). */
export function sig(n, s = 3) {
  if (n === null || n === undefined || !isFinite(n)) return '—';
  if (n === 0) return '0';
  const d = Math.max(0, s - 1 - Math.floor(Math.log10(Math.abs(n))));
  return fmt(Number(n.toPrecision(s)), Math.min(d, 10));
}
/** n as "a × 10<sup>n</sup>" (HTML) for very large or very small numbers, else written in full. */
export function sci(n, s = 3) {
  if (!isFinite(n) || n === 0) return sig(n, s);
  const e = Math.floor(Math.log10(Math.abs(n)));
  if (e > -4 && e < 7) return sig(n, s);
  return `${(n / 10 ** e).toFixed(Math.max(0, s - 1))} × 10<sup>${String(e).replace('-', '−')}</sup>`;
}
export const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
export const dateText = (ms, opt = {}) => new Date(ms).toLocaleDateString('en-CA', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC', ...opt });

function quiz(box) {
  const lesson = box.dataset.quiz;
  const qs = [...box.querySelectorAll('.q')];
  const score = box.querySelector('.qscore');
  const text = score && score.querySelector('p');
  const first = text ? text.innerHTML : '';
  let right = 0, answered = 0;
  const paint = () => {
    if (!text) return;
    if (!answered) { text.innerHTML = first; score.dataset.done = ''; return; }
    const all = answered === qs.length;
    text.innerHTML = `<strong>${right} of ${qs.length}</strong> right` + (all
      ? (right === qs.length ? ': every one. The lesson is ticked on the Learn page.' : '. The lesson is ticked on the Learn page; try again for all of them.')
      : `, ${qs.length - answered} still to answer.`);
    score.dataset.done = all ? 'all' : '';
    again.hidden = !all;
  };
  const again = Object.assign(document.createElement('button'), { type: 'button', className: 'btn outline small', textContent: 'Try again', hidden: true });
  again.addEventListener('click', () => {
    right = answered = 0;
    for (const q of qs) {
      for (const b of q.querySelectorAll('.opts button')) { b.removeAttribute('aria-disabled'); b.classList.remove('right', 'wrong', 'dim'); b.removeAttribute('aria-pressed'); }
      const why = q.querySelector('.why'); if (why) { why.hidden = true; why.querySelector('.verdict')?.remove(); }
    }
    paint();
    qs[0].scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' });
    qs[0].querySelector('.opts button').focus({ preventScroll: true });
  });
  if (score) score.append(again);
  for (const q of qs) {
    const opts = [...q.querySelectorAll('.opts button')];
    for (const b of opts) b.addEventListener('click', () => {
      if (opts.some((o) => o.getAttribute('aria-disabled'))) return;
      const ok = b.hasAttribute('data-ok');
      for (const o of opts) {
        o.setAttribute('aria-disabled', 'true');
        if (o.hasAttribute('data-ok')) o.classList.add('right');
        else if (o === b) o.classList.add('wrong');
        else o.classList.add('dim');
      }
      b.setAttribute('aria-pressed', 'true');
      const why = q.querySelector('.why');
      if (why) {
        why.hidden = false;
        why.querySelector('.verdict')?.remove();
        why.insertAdjacentHTML('afterbegin', `<b class="verdict">${ok ? 'Right.' : 'Not quite.'}</b> `);
        why.tabIndex = -1;
        why.focus({ preventScroll: true });
      }
      answered += 1; if (ok) right += 1;
      if (answered === qs.length && lesson) save(lesson, right, qs.length);
      paint();
    });
  }
}

for (const box of document.querySelectorAll('.quiz')) quiz(box);
