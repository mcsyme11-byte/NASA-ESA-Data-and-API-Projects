// NASA and ESA Data Projects · events/app.js · the space events calendar · © 2026 Malcolm Syme · mcsyme11@gmail.com
//
// The calendar page (decided Dec 17, 2026; mock-up of Dec 17, approved with two changes: the page looks like a calendar,
// and a tapped event opens its details under its week, with the time and the operator shown in every day). Views: the
// month (the default) and a list by month. Filters (kept in the address, so a view can be shared): ?type= (a group of
// GROUPS in events.js), ?agency=, ?q=, ?past=1 (the past 30 days), ?view=list, ?month=YYYY-MM, ?utc=1; #ev-<id> opens one
// event. ISS flyovers are worked out in this browser from CelesTrak's orbital elements for the space station
// (spacecraft/data/tle.json, copied daily) and the visitor's place (shared/place.js); nothing about the place leaves the
// browser (Privacy page).
import { loadEvents, showSample, TYPES, GROUPS, AGENCIES, STALE_MS, esc, exact, past, whenText, timeText, dayText, netText, dayKey,
  operatorText, agencyBadges, statusPill, typeTag, clockText, clockMode, icsEvent, fmtInt, safeUrl, nextLaunch, cleanPad } from './events.js';
import { downloadIcs } from '../shared/ics.js';
import { reloadPage } from '../shared/reload.js?v=2026121901';
import { currentPlace, locate, searchPlaces, setPlace, forgetPlace, placeText } from '../shared/place.js';
import { satrecOf, visiblePasses } from '../shared/sats.js';
import { jdFromMs, observer, topocentric, sunVector, compass } from '../shared/sky.js';

const $ = (id) => document.getElementById(id);
const DAY = 864e5, ISS_DAYS = 10;
const TLE_URL = new URL('../spacecraft/data/tle.json', import.meta.url);
const WEEK = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

// ---------------------------------------------------------------- state, kept in the address
const q0 = new URLSearchParams(location.search);
const S = {
  type: GROUPS.some((g) => g[0] === q0.get('type')) ? q0.get('type') : '',
  agency: Object.hasOwn(AGENCIES, q0.get('agency') || '') ? q0.get('agency') : '',
  q: (q0.get('q') || '').slice(0, 80), past: q0.get('past') === '1', view: q0.get('view') === 'list' ? 'list' : 'month',
  utc: q0.get('utc') === '1', month: /^\d{4}-\d{2}$/.test(q0.get('month') || '') ? q0.get('month') : '', open: null,
};
function saveState() {
  const p = new URLSearchParams(location.search);
  for (const [k, v] of [['type', S.type], ['agency', S.agency], ['q', S.q], ['past', S.past ? '1' : ''], ['view', S.view === 'list' ? 'list' : ''],
    ['month', S.month], ['utc', S.utc ? '1' : '']]) { if (v) p.set(k, v); else p.delete(k); }
  const s = p.toString();
  const hash = S.open && !S.open.startsWith('d:') ? '#ev-' + encodeURIComponent(S.open) : '';
  history.replaceState(null, '', location.pathname + (s ? '?' + s : '') + hash);
}

let data = null, iss = [], loadErr = false;
const all = () => [...(data && (!data.sample || showSample()) ? data.events : []), ...iss].sort((a, b) => a.t - b.t);

// ---------------------------------------------------------------- the filters
const groupOf = (e) => (GROUPS.find((g) => g[2].includes(e.type)) || [''])[0];
// the month view shows the days already gone too (the file keeps the past 30 days), dimmed; the list shows them only
// with "Past 30 days"
function shown(view = S.view) {
  const now = Date.now(), q = S.q.trim().toLowerCase();
  return all().filter((e) => {
    if (S.type && groupOf(e) !== S.type) return false;
    if (S.agency && !e.agencies.includes(S.agency)) return false;
    if (past(e, now) && (view !== 'month' && !S.past || e.t < now - 30 * DAY)) return false;
    if (q) {
      const text = [e.title, operatorText(e), e.rocket, e.pad, e.mission, e.details, e.designation, e.visible_from, TYPES[e.type]].join(' ').toLowerCase();
      if (!q.split(/\s+/).every((w) => text.includes(w))) return false;
    }
    return true;
  });
}

function buildFilters() {
  // the buttons are in the HTML (so nothing moves as the page loads); only their state is set here
  for (const [id, cur] of [['evType', S.type], ['evAgency', S.agency]]) {
    for (const b of $(id).querySelectorAll('button[data-k]')) b.setAttribute('aria-pressed', String(b.dataset.k === cur));
  }
  $('evQ').value = S.q; $('evPast').checked = S.past;
  for (const b of $('evView').querySelectorAll('button')) b.setAttribute('aria-pressed', String(b.dataset.k === S.view));
  $('evUtc').textContent = S.utc ? 'Show my time' : 'Show in UTC';
  $('evZone').textContent = S.utc ? ' · times in UTC' : '';
  $('evPastWrap').hidden = S.view !== 'list';
}
function onSeg(id, key) {
  $(id).addEventListener('click', (ev) => {
    const b = ev.target.closest('button[data-k]');
    if (!b) return;
    S[key] = b.dataset.k; S.open = null;
    for (const x of $(id).querySelectorAll('button[data-k]')) x.setAttribute('aria-pressed', String(x === b));
    saveState(); render();
  });
}

// ---------------------------------------------------------------- one event, in full
function details(e) {
  switch (e.type) {
    case 'launch': return [e.rocket && esc(`${e.rocket}${padText(e) ? ` from ${padText(e)}` : ''}`), e.mission && esc(e.mission)].filter(Boolean).join(' · ');
    case 'close-pass': return [e.distance_ld != null && `<b>${esc(e.distance_ld)} Moon distances</b>${e.distance_km != null ? ` (${esc(fmtInt(e.distance_km))} km)` : ''}`,
      Array.isArray(e.size_m) && `${esc(e.size_m[0])} to ${esc(e.size_m.at(-1))} m across`, e.speed_kms && `${esc(e.speed_kms)} km/s`].filter(Boolean).join(' · ');
    case 'meteor-shower': return [e.peak_zhr && `<b>Up to about ${esc(e.peak_zhr)} meteors an hour</b> at the peak under a dark sky`, e.visible_from && esc(e.visible_from), e.details && esc(e.details)].filter(Boolean).join(' · ');
    case 'eclipse': return [e.visible_from && `<b>Seen from:</b> ${esc(e.visible_from)}`, e.details && esc(e.details)].filter(Boolean).join(' · ');
    default: return esc(e.details || e.mission || '');
  }
}
// a pad as the data gives it, without Launch Library's "Unknown Pad, " before a known site
const padText = (e) => cleanPad(e.pad);
const STATUS_WORDS = { hold: 'On hold', scrubbed: 'Scrubbed', success: 'Success', failure: 'Failure', partial: 'Partial success', 'in-flight': 'In flight' };
const typeWord = (e) => (e.type === 'iss' ? 'ISS flyover' : TYPES[e.type].toLowerCase());
// calendar days from today to the event's day (its own day in the visitor's zone, or in UTC for a coarse date)
const daysTo = (e, now) => Math.round((Date.parse(dayKey(e, S.utc)) - Date.parse(dayKey({ t: now, precision: e.precision === 'day' ? 'day' : 'minute' }, S.utc))) / DAY);
function rightSide(e, now) {
  if (e.type === 'launch' && STATUS_WORDS[e.status] && (past(e, now) || ['hold', 'scrubbed'].includes(e.status))) return `<b>${STATUS_WORDS[e.status]}</b>${esc(whenText(e, S.utc, true))}`;
  if (past(e, now)) return `<b>Past</b>${esc(whenText(e, S.utc, true))}`;
  if (e.type === 'launch' && clockMode(e, now) === 'up') return `<b data-t="${e.t}">${esc(clockText(e.t, now))}</b>liftoff window`;
  if (e.type === 'launch' && clockMode(e, now) !== 'tick') return `<b>${esc(netText(e))}</b>no earlier than`;
  if (exact(e) && e.t > now && e.t - now < 7 * DAY) return `<b data-t="${e.t}">${esc(clockText(e.t, now))}</b>${e.type === 'launch' ? 'to liftoff' : 'to go'}`;
  if (['month', 'quarter', 'year'].includes(e.precision)) return `<b>${esc(whenText(e, true))}</b>${esc(typeWord(e))}`;
  const days = daysTo(e, now);
  return `<b>${days <= 0 ? 'Today' : days === 1 ? 'Tomorrow' : `in ${days} days`}</b>${esc(typeWord(e))}`;
}
function evItem(e, now) {
  const d = new Date(e.t), coarse = !exact(e) && e.precision !== 'hour', z = S.utc || coarse ? { timeZone: 'UTC' } : {};
  const coarseDay = ['month', 'quarter', 'year'].includes(e.precision);
  const wd = coarseDay ? new Date(e.t).toLocaleDateString('en-US', { month: 'short', timeZone: 'UTC' }) : d.toLocaleDateString('en-US', { weekday: 'short', ...z });
  const dn = coarseDay ? String(d.getUTCFullYear()) : d.toLocaleDateString('en-US', { day: 'numeric', ...z });
  const tm = exact(e) || e.precision === 'hour' ? timeText(e.t, S.utc) : e.precision === 'day' ? 'time not set' : 'day not set';
  const L = { webcast: safeUrl(e.links && e.links.webcast), official: safeUrl(e.links && e.links.official) }, src = e.source && safeUrl(e.source.url);
  const ext = (u, t) => `<a href="${esc(u)}" target="_blank" rel="noopener">${t}</a>`;
  const links = [L.webcast && ext(L.webcast, 'Webcast'), L.official && ext(L.official, 'Official page'),
    e.type === 'close-pass' && `<a href="../asteroid-tracker/tracker.html">On the Asteroid Tracker</a>`, e.type === 'close-pass' && '<a href="../map/#soon">On the map</a>',
    icsEvent(e) && !past(e, now) && `<button class="linkbtn" type="button" data-ics="${esc(e.id)}">Add to calendar</button>`,
    e.source && `<span class="small">Source: ${src ? ext(src, esc(e.source.name)) : esc(e.source.name)}</span>`].filter(Boolean).join('');
  const both = exact(e) ? ` · <span class="nw">${esc(S.utc ? timeText(e.t, false) + ' your time' : timeText(e.t, true))}</span>` : '';
  return `<li data-ev="${esc(e.id)}">
    <div class="ev-d"><span>${esc(wd)}</span><b>${esc(dn)}</b><small>${esc(tm)}</small></div>
    <div><div class="ev-k">${typeTag(e)}${statusPill(e)}${agencyBadges(e)}</div>
      <h3>${esc(e.title)}</h3>
      <p><b>${esc(operatorText(e))}</b> · <span class="nw">${esc(whenText(e, S.utc, true))}</span>${both}</p>
      ${details(e) ? `<p>${details(e)}</p>` : ''}
      <div class="ev-l">${links}</div></div>
    <div class="ev-r">${rightSide(e, now)}</div></li>`;
}

// ---------------------------------------------------------------- the month
const monthOf = (y, m) => `${y}-${String(m + 1).padStart(2, '0')}`;
function curMonth() {
  if (S.month) { const [y, m] = S.month.split('-').map(Number); return [y, m - 1]; }
  const n = new Date(); return [n.getFullYear(), n.getMonth()];
}
// the short words of an event in a day of the month: its time, and who runs it (or what it is)
function chipText(e) {
  const when = e.type === 'launch' && !exact(e) ? 'NET' : exact(e) || e.precision === 'hour' ? timeText(e.t, S.utc).replace(' UTC', '') : 'All day';
  const who = e.type === 'launch' || ['spacewalk', 'docking', 'landing'].includes(e.type) ? (e.operator || operatorText(e)) : e.type === 'iss' ? 'ISS' : TYPES[e.type];
  // a launch's title is "Rocket · Mission": the day shows the mission (the rocket is in the details)
  const what = e.type === 'launch' && e.title.includes(' · ') ? e.title.split(' · ').slice(1).join(' · ') : e.title.replace(/^Asteroid /, '').replace(/ passes (the )?Earth$/, '');
  return { when, who, what };
}
function renderMonth(list, now) {
  const [y, m] = curMonth(), first = new Date(y, m, 1), start = new Date(y, m, 1 - first.getDay());
  $('calTitle').textContent = first.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  const byDay = new Map(), coarse = [];
  for (const e of list) {
    if (['month', 'quarter', 'year'].includes(e.precision)) {        // no day yet: listed under the grid, in its months
      const d = new Date(e.t), ey = d.getUTCFullYear(), em = d.getUTCMonth();
      const span = e.precision === 'month' ? em === m : e.precision === 'quarter' ? Math.floor(em / 3) === Math.floor(m / 3) : true;
      if (ey === y && span) coarse.push(e);
      continue;
    }
    const k = dayKey(e, S.utc); if (!byDay.has(k)) byDay.set(k, []); byDay.get(k).push(e);
  }
  $('calMore').hidden = !coarse.length;
  $('calMore').innerHTML = coarse.length ? '<span class="lbl">Day not set yet</span>' + coarse.map((e) => {
    const c = chipText(e);
    return `<button class="cg-e t-${esc(e.type)}" type="button" data-id="${esc(e.id)}" aria-expanded="${S.open === e.id}" aria-controls="calMoreDetail">
      <b>${esc(whenText(e, true))}</b> <i>${esc(c.who)}</i><span>${esc(e.title)}</span></button>`;
  }).join('') : '';
  const openCoarse = coarse.find((e) => e.id === S.open);
  $('calMoreDetail').hidden = !openCoarse;
  $('calMoreDetail').innerHTML = openCoarse ? `<div class="cd-head"><h3>${esc(whenText(openCoarse, true, true))}, the day not set yet</h3><button class="btn quiet small" type="button" data-close>Close</button></div>
    <ul class="evlist">${evItem(openCoarse, now)}</ul>` : '';
  let shownCoarse = coarse.length;
  const todayKey = dayKey({ t: now, precision: 'minute' }, S.utc);
  let html = WEEK.map((w) => `<div class="cg-h">${w}</div>`).join(''), shownHere = 0;
  const cells = [];
  for (let i = 0; i < 42; i++) {
    const d = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
    if (i >= 35 && d.getMonth() !== m) break;
    const k = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    const evs = byDay.get(k) || [], out = d.getMonth() !== m;
    if (!out) shownHere += evs.length;
    const sel = S.open && (S.open === 'd:' + k || evs.some((e) => S.open === e.id));
    const chips = evs.slice(0, 2).map((e) => {
      const c = chipText(e);
      return `<button class="cg-e t-${esc(e.type)}" type="button" data-id="${esc(e.id)}" aria-expanded="${S.open === e.id}"
        aria-label="${esc(`${c.when}, ${e.title}, ${operatorText(e) || TYPES[e.type]}`)}"><b>${esc(c.when)}</b> <i>${esc(c.who)}</i><span>${esc(c.what)}</span></button>`;
    }).join('');
    const more = evs.length > 2 ? `<button class="linkbtn cg-more" type="button" data-day="${k}">+${evs.length - 2} more</button>` : '';
    const dots = evs.length ? `<span class="cg-dots" aria-hidden="true">${evs.slice(0, 6).map((e) => `<i class="t-${esc(e.type)}"></i>`).join('')}</span>` : '';
    const label = `${d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}${evs.length ? `, ${evs.length} event${evs.length === 1 ? '' : 's'}` : ''}`;
    cells.push(`<div class="cg-d${out ? ' cg-out' : ''}${k < todayKey ? ' cg-past' : ''}${k === todayKey ? ' cg-today' : ''}${sel ? ' cg-sel' : ''}" data-day="${k}"><button class="cg-n" type="button" data-day="${k}" aria-label="${esc(label)}"${out ? ' tabindex="-1"' : ''}>${d.getDate()}</button>${dots}${chips}${more}</div>`);
  }
  // the details of the open event (or day) under its week
  let openRow = -1, openHtml = '';
  if (S.open && !openCoarse) {
    const isDay = S.open.startsWith('d:'), dk = isDay ? S.open.slice(2) : null;
    const evs = isDay ? (byDay.get(dk) || []) : all().filter((e) => e.id === S.open);
    const k = isDay ? dk : evs[0] && dayKey(evs[0], S.utc);
    const idx = cells.findIndex((c) => c.includes(`data-day="${k}"`));
    if (idx >= 0) {
      openRow = Math.floor(idx / 7);
      const day = new Date(k + 'T12:00:00Z').toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', timeZone: 'UTC' });
      openHtml = `<div class="caldetail" id="calDetail" tabindex="-1" role="region" aria-label="Details">
        <div class="cd-head"><h3>${esc(day)}</h3><button class="btn quiet small" type="button" data-close>Close</button></div>
        ${evs.length ? `<ul class="evlist">${evs.map((e) => evItem(e, now)).join('')}</ul>` : '<p class="small">Nothing on this day for the filters chosen.</p>'}</div>`;
    }
  }
  cells.forEach((c, i) => { html += c; if (i % 7 === 6 && Math.floor(i / 7) === openRow) html += openHtml; });
  $('calGrid').innerHTML = html;
  // on phones, the month's events as a list under the grid (the days show only dots there)
  // (from today on; the days already gone keep their dots)
  const inMonth = list.filter((e) => !coarse.includes(e) && !past(e, now) && dayKey(e, S.utc).slice(0, 7) === monthOf(y, m));
  const gone = list.filter((e) => !coarse.includes(e) && past(e, now) && dayKey(e, S.utc).slice(0, 7) === monthOf(y, m)).length;
  $('calAgenda').innerHTML = inMonth.length || gone ? `<div class="scrollbox evbox" tabindex="0"><div class="monthhead"><h3>${esc($('calTitle').textContent)}</h3>
    <span class="small">${inMonth.length} to come${gone ? ` · ${gone} already past` : ''}</span></div>
    ${inMonth.length ? `<ul class="evlist compact">${inMonth.map((e) => agendaItem(e, now)).join('')}</ul>` : '<p class="small">Nothing more this month; tap a day to see the events already past.</p>'}</div>` : '';
  $('calGrid').setAttribute('aria-label', $('calTitle').textContent);
  return shownHere + shownCoarse;
}

// one event in the phone's list under the month: its day and time, type and operator, and its title (which opens it)
function agendaItem(e, now) {
  const d = new Date(e.t), coarse = !exact(e) && e.precision !== 'hour', z = S.utc || coarse ? { timeZone: 'UTC' } : {};
  const noDay = ['month', 'quarter', 'year'].includes(e.precision);
  const wd = noDay ? 'Day' : d.toLocaleDateString('en-US', { weekday: 'short', ...z });
  const dn = noDay ? '–' : d.toLocaleDateString('en-US', { day: 'numeric', ...z });
  const tm = exact(e) || e.precision === 'hour' ? timeText(e.t, S.utc) : e.type === 'launch' ? netText(e) : 'all day';
  return `<li${past(e, now) ? ' class="ev-past"' : ''}><div class="ev-d"><span>${esc(wd)}</span><b>${esc(dn)}</b></div><div>
    <div class="ev-k">${typeTag(e)}<span class="small">${esc(operatorText(e) || TYPES[e.type])}</span></div>
    <h3><button class="linkbtn" type="button" data-id="${esc(e.id)}">${esc(e.title)}</button></h3><p><span class="nw">${esc(tm)}</span></p></div></li>`;
}

// ---------------------------------------------------------------- the list
function renderList(list, now) {
  const groups = new Map();
  for (const e of list) {
    const d = new Date(e.t), coarse = !exact(e) && e.precision !== 'hour';
    const k = coarse || S.utc ? d.toISOString().slice(0, 7) : monthOf(d.getFullYear(), d.getMonth());
    if (!groups.has(k)) groups.set(k, []);
    groups.get(k).push(e);
  }
  $('evList').innerHTML = [...groups].sort((a, b) => (a[0] < b[0] ? -1 : 1)).map(([k, evs]) => {
    const name = new Date(k + '-15T12:00:00Z').toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' });
    return `<div class="monthhead"><h2>${esc(name)}</h2><span class="small">${evs.length} event${evs.length === 1 ? '' : 's'}</span></div>
      <ul class="evlist">${evs.map((e) => evItem(e, now)).join('')}</ul>`;
  }).join('');
}

// ---------------------------------------------------------------- the whole view
function render() {
  const now = Date.now(), list = shown();
  $('evMonth').hidden = S.view !== 'month'; $('evListBox').hidden = S.view !== 'list';
  // only the view shown is drawn (the other is emptied: no event is in the page twice)
  let n = list.length;
  if (S.view === 'month') { n = renderMonth(list, now); $('evList').innerHTML = ''; } else { renderList(list, now); $('calGrid').querySelectorAll('.caldetail').forEach((d) => d.remove()); $('calMoreDetail').innerHTML = ''; $('calMoreDetail').hidden = true; }
  const filtered = S.type || S.agency || S.q;
  const waiting = !data || (data.sample && !showSample());           // nothing of the file to show yet
  const none = !loadErr && data && n === 0 && (filtered || !waiting);
  $('evEmpty').hidden = !none;
  if (none) $('evEmpty').innerHTML = !filtered ? 'Nothing in the calendar this month. Try the next month.'
    : S.view === 'month' && list.length ? 'Nothing this month for these filters. Try the next month, or <button class="linkbtn" type="button" data-clear>clear the filters</button>.'
      : 'No events match these filters. <button class="linkbtn" type="button" data-clear>Clear the filters</button>';
  const counted = S.view === 'month' ? shown('list').length : list.length;     // the same figure in both views
  $('evCount').textContent = waiting && !list.length ? '' : `${counted} event${counted === 1 ? '' : 's'}`;
  $('evIcs').disabled = !list.some((e) => icsEvent(e) && !past(e, now));
}
$('evEmpty').addEventListener('click', (ev) => {
  if (!ev.target.closest('[data-clear]')) return;
  Object.assign(S, { type: '', agency: '', q: '', open: null }); saveState(); buildFilters(); render();
});
// countdowns in the open details and the list, every second
setInterval(() => { const now = Date.now(); for (const b of document.querySelectorAll('[data-t]')) b.textContent = clockText(Number(b.dataset.t), now); }, 1000);

function openEvent(id, focus) {
  const was = S.open;
  S.open = S.open === id ? null : id;
  render();
  if (S.open && focus) { const d = $('calDetail') || (!$('calMoreDetail').hidden && $('calMoreDetail')); if (d) { d.focus({ preventScroll: true }); d.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); } }
  if (!S.open && was) {         // closed: the focus goes back to what opened it
    const seen = (el) => el && el.offsetParent !== null;
    const id = CSS.escape(was), cands = was.startsWith('d:') ? [document.querySelector(`.cg-n[data-day="${was.slice(2)}"]`)]
      : [document.querySelector(`.cg-e[data-id="${id}"]`), document.querySelector(`#calAgenda button[data-id="${id}"]`)];
    const back = cands.find(seen);
    if (back) back.focus({ preventScroll: true });
  }
  saveState();
}
$('calAgenda').addEventListener('click', (ev) => {
  const b = ev.target.closest('button[data-id]');
  if (b) { S.open = null; openEvent(b.dataset.id, true); }
});
for (const id of ['calMore', 'calMoreDetail']) {
  $(id).addEventListener('click', (ev) => {
    if (ev.target.closest('[data-close]')) { openEvent(S.open, false); return; }
    const b = ev.target.closest('.cg-e');
    if (b) openEvent(b.dataset.id, true);
  });
}
$('calGrid').addEventListener('click', (ev) => {
  if (ev.target.closest('[data-close]')) { openEvent(S.open, false); return; }
  if (ev.target.closest('.caldetail')) return;
  const b = ev.target.closest('.cg-e');
  if (b) { openEvent(b.dataset.id, true); return; }
  const more = ev.target.closest('.cg-more'), cell = ev.target.closest('.cg-d:not(.cg-out)');
  if (more || cell) openEvent('d:' + (more || cell).dataset.day, true);
});
document.addEventListener('click', (ev) => {
  const b = ev.target.closest('[data-ics]');
  if (!b) return;
  const e = all().find((x) => x.id === b.dataset.ics), it = e && icsEvent(e);
  if (it) downloadIcs(`event-${e.id}`, [it]);
});
$('evIcs').addEventListener('click', () => {
  const now = Date.now(), items = shown().filter((e) => !past(e, now)).map(icsEvent).filter(Boolean);
  if (items.length) downloadIcs('space-events', items);
});
const step = (k) => {
  const [y, m] = curMonth(), d = new Date(y, m + k, 1);
  S.month = monthOf(d.getFullYear(), d.getMonth()); S.open = null; saveState(); render();
};
$('calPrev').addEventListener('click', () => step(-1));
$('calNext').addEventListener('click', () => step(1));
$('calToday').addEventListener('click', () => { S.month = ''; S.open = null; saveState(); render(); });
onSeg('evType', 'type'); onSeg('evAgency', 'agency');
$('evView').addEventListener('click', (ev) => {
  const b = ev.target.closest('button[data-k]');
  if (!b) return;
  S.view = b.dataset.k; buildFilters(); saveState(); render();
});
let qt = null;
$('evQ').addEventListener('input', () => { clearTimeout(qt); qt = setTimeout(() => { S.q = $('evQ').value.slice(0, 80); S.open = null; saveState(); render(); }, 150); });
$('evPast').addEventListener('change', () => { S.past = $('evPast').checked; saveState(); render(); });
$('evUtc').addEventListener('click', () => { S.utc = !S.utc; buildFilters(); saveState(); render(); });

// ---------------------------------------------------------------- the space station over the visitor's place
let tle = null;
const sunAltAt = (place, t) => { const jd = jdFromMs(t); return topocentric(sunVector(jd), observer(place.lat, place.lon, jd), jd).trueAlt; };
function computeIss() {
  const place = currentPlace();
  $('issPlace').textContent = place ? placeText(place) : 'Not set yet';
  $('issForget').hidden = !place;
  iss = [];
  if (!place || !tle) { $('issNote').textContent = place && tleErr ? 'The space station\'s orbit could not be loaded just now.' : 'Choose a place to see when the space station passes over it, bright enough to see.'; return; }
  const rec = satrecOf((tle.sats || []).find((s) => s.key === 'iss') || {});
  if (!rec) return;
  const from = Date.now(), passes = visiblePasses(rec, place, from, from + ISS_DAYS * DAY, (t) => sunAltAt(place, t));
  iss = passes.map((p) => {
    const mins = Math.max(1, Math.round((p.end.ms - p.start.ms) / 60000));
    return { id: `iss-${Math.round(p.start.ms / 300000)}`, type: 'iss', t: p.start.ms, start: new Date(p.start.ms).toISOString(), end: new Date(p.end.ms).toISOString(),
      precision: 'minute', agencies: [], operator: 'Space station', title: `The space station passes over ${/^your location$/i.test(place.name) ? 'your location' : place.name}`,
      details: `For ${mins} minute${mins === 1 ? '' : 's'} · up to ${Math.round(p.top.alt)}° high · from the ${compass(p.start.az)} to the ${compass(p.end.az)}`,
      source: { name: 'Worked out in your browser from CelesTrak\'s orbital elements', url: 'https://celestrak.org/' } };
  });
  $('issNote').textContent = iss.length ? `${iss.length} pass${iss.length === 1 ? '' : 'es'} you can see in the next ${ISS_DAYS} days, in the calendar.`
    : `No pass you can see in the next ${ISS_DAYS} days: the station passes over in daylight, or below 10°, until then.`;
}
let tleErr = false;
async function loadTle() {
  try { const r = await fetch(TLE_URL, { cache: 'no-cache' }); if (!r.ok) throw new Error(); tle = await r.json(); tleErr = false; }
  catch { tleErr = true; }
}
const say = (m) => { $('issMsg').textContent = m || ''; $('issMsg').hidden = !m; };
$('issLocate').addEventListener('click', async () => {
  $('issLocate').disabled = true; $('issLocate').textContent = 'Finding you…'; say('');
  try { await locate(); } catch (e) { say(e.message); }
  $('issLocate').disabled = false; $('issLocate').textContent = 'Use my location';
});
$('issForget').addEventListener('click', () => { forgetPlace(); say('This place has been forgotten on this device.'); computeIss(); render(); });
let hits = [], cur = -1, ht = null;
const showHits = () => { const box = $('issHits'); box.hidden = !hits.length;
  box.innerHTML = hits.map((h, i) => `<button type="button" role="option" aria-selected="${i === cur}" data-i="${i}">${esc(h.name)}</button>`).join(''); };
$('issQ').addEventListener('input', () => { clearTimeout(ht); ht = setTimeout(async () => {
  try { hits = await searchPlaces($('issQ').value); cur = -1; showHits(); } catch { say('The list of towns could not be loaded. Try "Use my location", or try again later.'); } }, 120); });
$('issQ').addEventListener('keydown', (e) => {
  if (!hits.length) return;
  if (e.key === 'ArrowDown') { cur = (cur + 1) % hits.length; showHits(); e.preventDefault(); }
  else if (e.key === 'ArrowUp') { cur = (cur - 1 + hits.length) % hits.length; showHits(); e.preventDefault(); }
  else if (e.key === 'Enter') { pick(cur >= 0 ? cur : 0); e.preventDefault(); }
  else if (e.key === 'Escape') { hits = []; showHits(); }
});
$('issHits').addEventListener('click', (e) => { const b = e.target.closest('[data-i]'); if (b) pick(Number(b.dataset.i)); });
const pick = (i) => { const h = hits[i]; if (!h) return; setPlace({ ...h, how: 'search' }); hits = []; showHits(); $('issQ').value = ''; say(''); };
addEventListener('skyplace', () => { computeIss(); render(); });

// ---------------------------------------------------------------- loading
function notice() {
  const n = $('evNotice'), now = Date.now();
  if (loadErr) { n.className = 'notice evnote error'; n.innerHTML = '<span class="t">The calendar could not be loaded just now. Try the reload button in a moment; ISS flyovers still work.</span>'; n.hidden = false; return; }
  if (data && data.sample && !showSample()) { n.className = 'notice evnote'; n.innerHTML = '<span class="t"><b>The calendar starts soon.</b> Launches, close passes, eclipses, meteor showers, spacewalks and dockings appear here once the calendar\'s automatic update begins. ISS flyovers over your place work already.</span>'; n.hidden = false; return; }
  if (data && data.sample) { n.className = 'notice evnote warn'; n.innerHTML = '<span class="t"><b>Example events</b> (the page opened with ?sample): made up, for checking the page.</span>'; n.hidden = false; return; }
  if (data && now - data.updated > STALE_MS) { n.className = 'notice evnote warn'; n.innerHTML = `<span class="t"><b>Times may have changed.</b> The calendar was last updated ${Math.round((now - data.updated) / 3600e3)} hours ago.</span>`; n.hidden = false; return; }
  const next = data && nextLaunch(data.events, now);
  n.className = 'notice evnote';
  n.innerHTML = next ? `<span class="t"><b>Next launch:</b> ${esc(next.title)}, ${esc(exact(next) ? whenText(next, S.utc, true) : netText(next))}${next.operator ? ` · ${esc(next.operator)}` : ''}</span>`
    : '<span class="t">No launch is planned in the calendar just now.</span>';
}
async function load() {
  let ok = true;
  try { data = await loadEvents(); loadErr = false; }
  catch { loadErr = true; ok = false; }
  $('evUpdated').textContent = data && Number.isFinite(data.updated) && !(data.sample && !showSample())
    ? `Updated ${dayText(data.updated, S.utc, { weekday: undefined })}, ${timeText(data.updated, S.utc)}` : 'Updated every few hours';
  notice(); render();
  return ok;
}
buildFilters();
reloadPage($('evReload'), async () => { const ok = await load(); await loadTle(); computeIss(); render(); return ok; });
Promise.all([load(), loadTle()]).then(() => {
  computeIss();
  const m = /^#ev-(.+)$/.exec(location.hash);
  const e = m && all().find((x) => x.id === decodeURIComponent(m[1]));
  if (e) {
    if (S.view === 'month') { S.month = dayKey(e, S.utc).slice(0, 7); S.open = e.id; }
    render();
    const el = S.view === 'month' ? ($('calDetail') || $('calMoreDetail')) : document.querySelector(`[data-ev="${CSS.escape(e.id)}"]`);
    if (el) el.scrollIntoView({ block: 'center' });
  } else render();
});
render();          // the empty month at once, so nothing moves when the events arrive
