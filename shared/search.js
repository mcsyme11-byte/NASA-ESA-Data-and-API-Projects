// NASA and ESA Data Projects · the site search panel · © 2026 Malcolm Syme · mcsyme11@gmail.com
//
// A panel over the page (added Nov 19, 2026), opened by the search button in the top bar, "Search the site" in the
// footer, or the keys / and Ctrl+K (Cmd+K on a Mac); shared/footer.js loads this file only when it is first needed.
// Since Dec 3, 2026 it uses the site's search engine (shared/finder.js), the same as the home page's large search:
// pages and their sections, glossary words, asteroids, planets around other stars, spacecraft and NASA's pictures,
// in groups, as you type. Keys in the panel: ↑ and ↓ choose a result, Enter opens it, Esc closes the panel.

const VER = new URL(import.meta.url).search;
const finderP = import(new URL('finder.js' + VER, import.meta.url).href);
let dlg, input, box, foot, cur = -1, stop = null;

function select(i) {
  const as = [...box.querySelectorAll('a.hit, a.fpic')];
  if (!as.length) { cur = -1; return; }
  cur = (i + as.length) % as.length;
  as.forEach((a, j) => (j === cur ? a.setAttribute('aria-selected', 'true') : a.removeAttribute('aria-selected')));
  as[cur].scrollIntoView({ block: 'nearest' });
  input.setAttribute('aria-activedescendant', as[cur].id || '');
}

async function render() {
  const f = await finderP;
  const q = input.value.trim();
  if (stop) stop();
  if (!q) {
    const groups = await f.start();
    if (input.value.trim()) return;
    box.innerHTML = f.draw(groups, '');
    foot.querySelector('.count').textContent = 'Where to start';
    select(0);
    return;
  }
  stop = f.find(q, (groups, done) => {
    if (input.value.trim() !== q) return;
    const n = f.count(groups);
    // nothing found on the site: said first, with the pictures' row (or why it is missing) and its link kept under it
    box.innerHTML = (n || !done ? '' : `<p class="fg-none">Nothing on the site matches “${f.esc(q)}”. Try fewer letters, or another word.</p>`) + f.draw(groups, q);
    foot.querySelector('.count').textContent = done ? (n ? `${n} result${n === 1 ? '' : 's'}` : 'No results') : 'Searching…';
    select(Math.max(cur, 0));
  });
}

function build() {
  if (dlg) return;
  dlg = document.createElement('dialog');
  dlg.className = 'dlg searchdlg';
  dlg.setAttribute('aria-label', 'Search the site');
  dlg.innerHTML = '<div class="shead2"><svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="7" cy="7" r="5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M11 11l3.5 3.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>'
    + '<input type="search" placeholder="Search, or ask a question…" aria-label="Search the site, or ask a question" autocomplete="off" spellcheck="false" aria-controls="sresults" role="combobox" aria-autocomplete="list" aria-expanded="true">'
    + '<button type="button" class="close" aria-label="Close the search">×</button></div>'
    + '<div class="sbody fresults" id="sresults" role="listbox" aria-label="Results"></div>'
    + '<div class="sfoot"><span class="count" aria-live="polite"></span><span class="keyhint"><kbd>↑</kbd> <kbd>↓</kbd> to choose · <kbd>Enter</kbd> to open · <kbd>Esc</kbd> to close</span></div>';
  document.body.append(dlg);
  input = dlg.querySelector('input');
  box = dlg.querySelector('.fresults');
  foot = dlg.querySelector('.sfoot');
  dlg.querySelector('.close').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });   // a click on the dimmed page
  dlg.addEventListener('close', () => { if (stop) stop(); });
  input.addEventListener('input', () => { cur = 0; render(); });
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { e.preventDefault(); dlg.close(); }   // closes at once (a search box would first clear itself)
    else if (e.key === 'ArrowDown') { e.preventDefault(); select(cur + 1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); select(cur - 1); }
    else if (e.key === 'Enter') {
      const a = box.querySelectorAll('a.hit, a.fpic')[Math.max(cur, 0)];
      if (a) { e.preventDefault(); a.click(); }
    }
  });
  // a result on this same page: close the panel and go there
  box.addEventListener('click', (e) => { if (e.target.closest('a')) setTimeout(() => dlg.close(), 0); });
}

export async function openSearch(q = '') {
  build();
  if (!dlg.open) dlg.showModal();
  input.value = q;
  input.focus();
  cur = 0;
  render();
}
