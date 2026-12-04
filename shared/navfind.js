// NASA and ESA Data Projects · navfind.js · the top bar's search · © 2026 Malcolm Syme · mcsyme11@gmail.com
//
// Added Dec 4, 2026 (decided by the developer): the top bar's search is a small icon that opens into a search field
// in the bar when pressed, with the results in a panel under it. It uses the site's search engine (shared/finder.js,
// with its questions, shared/ask.js), the same as the home page's large search and the search panel. Keys: / or
// Ctrl+K (Cmd+K on a Mac) open it; ↑ and ↓ choose a result, Enter opens it, Esc closes it. On phones the bar has no
// room for it, and the search panel (shared/search.js) opens instead. shared/footer.js loads this file when first needed.

const VER = new URL(import.meta.url).search;
const finderP = import(new URL('finder.js' + VER, import.meta.url).href);
let wrap, btn, box, input, list, nav, cur = -1, stop = null, seq = 0, chosen = '', pendingEnter = false, downInside = false;

// the chosen result is kept by its address, not its place: results that arrive later (the answer, the planets, the
// pictures) do not move the choice to another result
function select(i) {
  const as = [...list.querySelectorAll('a.hit, a.fpic')];
  if (!as.length) { cur = -1; chosen = ''; input.removeAttribute('aria-activedescendant'); return; }
  cur = (i + as.length) % as.length;
  chosen = as[cur].getAttribute('href');
  as.forEach((a, j) => (j === cur ? a.setAttribute('aria-selected', 'true') : a.removeAttribute('aria-selected')));
  as[cur].scrollIntoView({ block: 'nearest' });
  input.setAttribute('aria-activedescendant', as[cur].id || '');
}
const keepChoice = () => {
  const as = [...list.querySelectorAll('a.hit, a.fpic')], i = chosen ? as.findIndex((a) => a.getAttribute('href') === chosen) : -1;
  select(i >= 0 ? i : 0);
};

async function render() {
  const f = await finderP, q = input.value.trim(), mine = ++seq;
  if (stop) { stop(); stop = null; }
  list.hidden = false;
  input.setAttribute('aria-expanded', 'true');
  if (!q) {
    const groups = await f.start();
    if (mine !== seq) return;
    list.innerHTML = f.draw(groups, '', 'nf');
    cur = -1;
    return;
  }
  stop = f.find(q, (groups, done) => {
    if (mine !== seq) return;
    const n = f.count(groups);
    list.innerHTML = (n || !done ? '' : `<p class="fg-none">Nothing on the site matches “${f.esc(q)}”. Try fewer letters, or another word.</p>`) + f.draw(groups, q, 'nf');
    keepChoice();
    // Enter pressed before the results came: the first result opens once it is there
    if (pendingEnter && n) { pendingEnter = false; list.querySelectorAll('a.hit, a.fpic')[Math.max(cur, 0)]?.click(); }
    else if (done) pendingEnter = false;
  });
}

function build(holder) {
  wrap = holder;
  btn = wrap.querySelector('.navsearch');
  box = document.createElement('div');
  box.className = 'navfind-box';
  box.innerHTML = '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="7" cy="7" r="5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M11 11l3.5 3.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>'
    + '<input type="search" placeholder="Search, or ask a question…" aria-label="Search the site, or ask a question" autocomplete="off" spellcheck="false" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="navfindList">'
    + '<button type="button" class="nf-close" aria-label="Close the search">×</button>';
  list = document.createElement('div');
  list.className = 'navfind-list fresults';
  list.id = 'navfindList';
  list.setAttribute('role', 'listbox');
  list.setAttribute('aria-label', 'Results');
  list.hidden = true;
  wrap.append(box, list);
  input = box.querySelector('input');
  box.querySelector('.nf-close').addEventListener('click', () => close(true));
  input.addEventListener('input', () => { cur = 0; chosen = ''; pendingEnter = false; render(); });
  input.addEventListener('focus', () => { if (list.hidden) render(); });
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { e.preventDefault(); close(true); }
    else if (e.key === 'ArrowDown') { e.preventDefault(); select(cur + 1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); select(cur - 1); }
    else if (e.key === 'Enter') {
      const a = list.querySelectorAll('a.hit, a.fpic')[Math.max(cur, 0)];
      e.preventDefault();
      if (a) a.click(); else if (input.value.trim()) pendingEnter = true;
    }
  });
  list.addEventListener('click', (e) => { if (e.target.closest('a')) setTimeout(() => close(false), 0); });
  // a press anywhere else closes it (what was typed stays for the next time it opens), and so does the keyboard leaving
  // it; a press inside it on something that takes no focus (a heading) keeps it open
  document.addEventListener('pointerdown', (e) => {
    downInside = wrap.contains(e.target);
    if (wrap.classList.contains('open') && !downInside) close(false);
  });
  document.addEventListener('pointerup', () => setTimeout(() => { downInside = false; }, 0));   // a press lasts until it ends
  wrap.addEventListener('focusout', () => setTimeout(() => {
    if (!wrap.classList.contains('open') || wrap.contains(document.activeElement)) return;
    if (downInside) { downInside = false; input.focus(); return; }
    close(false);
  }, 0));
}

export function openNavFind(holder, q = '') {
  if (!wrap) build(holder);
  dispatchEvent(new Event('nedap:closemenu'));                  // the menu's sheet closes
  nav = nav || document.querySelector('.topbar .nav');
  if (nav) nav.inert = true;                                     // the menu's words, faded out, take no focus
  wrap.classList.add('open');
  btn.setAttribute('aria-expanded', 'true');
  if (q) input.value = q;
  input.focus();
  render();
}

function close(toButton) {
  if (!wrap || !wrap.classList.contains('open')) return;
  ++seq;
  if (stop) { stop(); stop = null; }
  wrap.classList.remove('open');
  if (nav) nav.inert = false;
  pendingEnter = false;
  btn.setAttribute('aria-expanded', 'false');
  list.hidden = true;
  input.setAttribute('aria-expanded', 'false');
  if (toButton) btn.focus();
}
