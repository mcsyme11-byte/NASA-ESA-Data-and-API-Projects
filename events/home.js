// NASA and ESA Data Projects · events/home.js · the home page's "Next launch" section · © 2026 Malcolm Syme · mcsyme11@gmail.com
//
// The countdown to the next launch and the events coming up (decided Dec 17, 2026; the rules of the clock are in
// events/events.js). The section is in the page's HTML with a board of the same size saying what the calendar holds
// ("Countdown soon"), so nothing moves as the page loads; that board stays while the data file is the sample (until the
// Data updates job runs) or cannot be read, and is replaced by the countdown once real events arrive. The figures change every second; screen readers hear one line
// a minute (#nlSay, aria-live). Nothing moves with "Reduce motion": the figures change in place, with no animation.
import { loadEvents, showSample, nextLaunch, clockMode, split, p2, clockWords, whenText, netText, operatorText,
  agencyBadges, statusPill, typeTag, esc, icsEvent, exact, timeText, past, safeUrl, cleanPad, STALE_MS } from './events.js';
import { downloadIcs } from '../shared/ics.js';

const $ = (id) => document.getElementById(id);
const root = $('next-launch');

function clockHtml(e, now) {
  const mode = clockMode(e, now);
  if (mode === 'words') {
    const s = e.status === 'scrubbed' ? 'Scrubbed' : e.status === 'hold' ? 'On hold' : exact(e) && e.t < now ? 'Liftoff' : netText(e);
    return `<div class="tminus"><span class="tm-words">${esc(s)}</span></div>`;
  }
  const g = (u, l) => `<span class="tm-g"><span class="tm-n" data-u="${u}">00</span><span class="tm-l">${l}</span></span>`;
  const c = '<span class="tm-c">:</span>';
  return `<div class="tminus${mode === 'up' ? ' up' : ''}" aria-hidden="true"><span class="tm-sign">${mode === 'up' ? 'T+' : 'T−'}</span>${g('d', 'days')}${c}${g('h', 'hours')}${c}${g('m', 'min')}${c}${g('s', 'sec')}</div>`;
}

// one event in "Coming up"
function item(x) {
  const d = new Date(x.t), coarse = !exact(x) && x.precision !== 'hour';
  const mon = d.toLocaleDateString('en-US', { month: 'short', ...(coarse ? { timeZone: 'UTC' } : {}) });
  const day = ['month', 'quarter', 'year'].includes(x.precision) ? '–' : d.toLocaleDateString('en-US', { day: 'numeric', ...(coarse ? { timeZone: 'UTC' } : {}) });
  const note = x.type === 'close-pass' && x.distance_ld != null ? `${x.distance_ld} Moon distances${Array.isArray(x.size_m) ? ` · ${x.size_m[0]}–${x.size_m.at(-1)} m` : ''}`
    : x.type === 'meteor-shower' && x.peak_zhr ? `Up to ${x.peak_zhr} an hour at the peak` : x.type === 'launch' && !exact(x) ? netText(x) : `${whenText(x, false)}`;
  return `<li><div class="ev-d"><span>${esc(mon)}</span><b>${esc(day)}</b></div><div><div class="ev-k">${typeTag(x)}<span class="small">${esc(operatorText(x))}</span></div>
    <h3><a href="events/#ev-${encodeURIComponent(x.id)}">${esc(x.title)}</a></h3><p>${esc(note)}</p></div></li>`;
}

function render(data) {
  const now = Date.now(), e = nextLaunch(data.events, now);
  const soon = data.events.filter((x) => x !== e && !past(x, now)).slice(0, 5);
  if (!e) {                         // nothing planned: the board says so, and lists what is coming
    root.querySelector('.lb-main').innerHTML = `<div class="lb-top"><span class="pill">No launch planned</span></div>
      <div class="tminus"><span class="tm-words">No launch yet</span></div><h3 class="lb-title">No launch is in the calendar just now</h3>
      <p class="small">The calendar is updated every few hours; the next launch appears here as soon as it is announced.</p>
      <div class="actions"><a class="btn outline" href="events/">Open the calendar</a></div>`;
    if (soon.length) root.querySelector('.lb-side').innerHTML = `<div class="kicker">Coming up</div><ul class="evlist compact">${soon.map(item).join('')}</ul><a class="btn outline small" href="events/">Full calendar</a>`;
    return;
  }
  const links = { webcast: safeUrl(e.links && e.links.webcast), official: safeUrl(e.links && e.links.official) }, src = e.source && safeUrl(e.source.url);
  const when = exact(e) ? `Liftoff <b>${esc(whenText(e, false))}</b> your time · ${esc(timeText(e.t, true))}${e.window_end ? ` · window until ${esc(timeText(Date.parse(e.window_end), true))}` : ''}`
    : `No earlier than <b>${esc(whenText(e, true, true))}</b>`;
  const facts = [['Rocket', e.rocket], ['Pad', cleanPad(e.pad)], ['Operator', operatorText(e)]].filter((f) => f[1]);
  const stale = now - data.updated > STALE_MS ? '<p class="small">Times may have changed since the calendar was last updated.</p>' : '';
  $('nlBoard').innerHTML = `
    <div class="lb-main">
      <div class="lb-top">${statusPill(e)}<span class="badges">${agencyBadges(e)}</span></div>
      <div id="nlClock">${clockHtml(e, now)}</div>
      <p class="sr" id="nlSay" aria-live="polite"></p>
      <h3 class="lb-title">${esc(e.title)}</h3>
      <p class="small">${when}</p>${stale}
      <dl class="lb-facts">${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
      <div class="actions">
        ${links.webcast ? `<a class="btn" href="${esc(links.webcast)}" target="_blank" rel="noopener">Watch the webcast</a>` : ''}
        ${icsEvent(e) ? '<button class="btn outline" type="button" id="nlIcs">Add to calendar</button>' : ''}
        ${links.official ? `<a class="btn quiet" href="${esc(links.official)}" target="_blank" rel="noopener">Official page</a>` : ''}
      </div>
      <p class="small">Source: ${e.source ? (src ? `<a href="${esc(src)}" target="_blank" rel="noopener">${esc(e.source.name)}</a>` : esc(e.source.name)) : 'the calendar'} · times can change until launch</p>
    </div>
    <div class="lb-side">
      <div class="kicker">Coming up</div>
      <ul class="evlist compact">${soon.map(item).join('')}</ul>
      <a class="btn outline small" href="events/">Full calendar</a>
    </div>`;

  const ics = $('nlIcs');
  if (ics) ics.addEventListener('click', () => downloadIcs(`launch-${e.id}`, [icsEvent(e)]));
  let lastMode = clockMode(e, now), lastMin = -1;
  const tick = () => {
    const t = Date.now(), mode = clockMode(e, t);
    if (mode !== lastMode) { lastMode = mode; $('nlClock').innerHTML = clockHtml(e, t); }
    if (mode === 'words') { $('nlSay').textContent = ''; return; }
    const u = split(e.t - t);
    for (const n of root.querySelectorAll('.tm-n')) n.textContent = p2(u[n.dataset.u]);
    const min = Math.floor(t / 60000);
    if (min !== lastMin) { lastMin = min; $('nlSay').textContent = clockWords(e.t, t); }
  };
  tick();
  clearInterval(render.timer);
  render.timer = setInterval(tick, 1000);
}

if (root) {
  loadEvents().then((data) => {
    if (data.sample && !showSample()) return;          // made-up events are never shown on the site
    render(data);
  }).catch(() => { /* the board as it is in the HTML: what the calendar holds */ });
}
