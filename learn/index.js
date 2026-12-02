// NASA and ESA Data Projects · Learn · the overview · © 2026 Malcolm Syme · mcsyme11@gmail.com
//
// Ticks each lesson whose quiz has been finished in this browser (learn.js keeps the best score in localStorage).

import { progress } from './learn.js';

const done = progress();
for (const card of document.querySelectorAll('[data-lesson]')) {
  const p = done[card.dataset.lesson];
  const mark = card.querySelector('[data-done]');
  if (!p || !mark) continue;
  mark.textContent = p.score === p.of ? ` · ✓ all ${p.of} right` : ` · quiz done, ${p.score} of ${p.of}`;
  mark.hidden = false;
}
