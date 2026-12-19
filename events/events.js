// NASA and ESA Data Projects · events/events.js · the space events: data, words and the countdown · © 2026 Malcolm Syme · mcsyme11@gmail.com
//
// Shared by the calendar page (events/app.js) and the home page's "Next launch" section (events/home.js); decided
// Dec 17, 2026 (Data updates handoff "Space events calendar"). The data file, events/data/events.json, is written by the
// Data updates job "space-events-data.yml" about every 2–3 hours: times in UTC (ISO 8601), shown here in the visitor's
// own time zone, with UTC on request. Until that job runs the file is a sample of made-up events ("sample": true),
// which the pages do not show (only with ?sample in the address, for checking).
//
// The rules of the countdown:
//   ticking   a launch timed to the second or minute (precision) whose status is Go or To be confirmed
//   T+        from T-0 until the data gives the outcome ("Liftoff window", counting up), for at most the launch window
//   words     every other launch: "No earlier than" with the date at its precision ("NET January 2027"); a scrub or a
//             hold shows the status in words, never a clock
export const DATA_URL = new URL('./data/events.json', import.meta.url);
export const STALE_MS = 12 * 3600e3;          // older than this, the pages say "Times may have changed"

export const TYPES = {
  launch: 'Launch', 'close-pass': 'Close pass', eclipse: 'Eclipse', 'meteor-shower': 'Meteor shower',
  spacewalk: 'Spacewalk', docking: 'Docking', landing: 'Landing', iss: 'ISS flyover',
};
// the calendar's type filter: its groups, by the value kept in the address (?type=…)
export const GROUPS = [
  ['launch', 'Launches', ['launch']], ['close-pass', 'Close passes', ['close-pass']], ['eclipse', 'Eclipses', ['eclipse']],
  ['meteor-shower', 'Meteor showers', ['meteor-shower']],
  ['station', 'Spacewalks and dockings', ['spacewalk', 'docking', 'landing']], ['iss', 'ISS flyovers', ['iss']],
];
export const AGENCIES = { spacex: 'SpaceX', nasa: 'NASA', esa: 'ESA', other: 'Others' };
export const STATUS = {
  go: ['Go for launch', 'good'], tbc: ['To be confirmed', 'warn'], tbd: ['To be determined', ''], hold: ['On hold', 'warn'],
  'in-flight': ['In flight', 'good'], success: ['Success', 'good'], failure: ['Failure', 'bad'], partial: ['Partial success', 'warn'],
  scrubbed: ['Scrubbed', 'bad'],
};

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
export const ms = (iso) => Date.parse(iso);
export const exact = (e) => e.precision === 'second' || e.precision === 'minute';
export const fmtInt = (n) => Number(n).toLocaleString('en-US');
/** A pad as the data gives it, without Launch Library's "Unknown Pad, " before a known site. */
export const cleanPad = (p) => String(p || '').replace(/^Unknown Pad,\s*/i, '');
/** Whether an event is over: its end, else an hour after an exact time, else the end of its day (UTC), month or year. */
export function past(e, now = Date.now()) {
  if (e.end && !e.window_end) return ms(e.end) < now;
  // a launch stays current through its window and three hours after it (the T+ of the countdown), anything else an hour
  if (exact(e) || e.precision === 'hour') return Math.max(e.t, ms(e.window_end || e.end) || 0) + (e.type === 'launch' ? 3 : 1) * 3600e3 < now;
  const d = new Date(e.t), y = d.getUTCFullYear(), m = d.getUTCMonth();
  const end = e.precision === 'month' ? Date.UTC(y, m + 1, 1) : e.precision === 'quarter' ? Date.UTC(y, m - (m % 3) + 3, 1)
    : e.precision === 'year' ? Date.UTC(y + 1, 0, 1) : e.t + 864e5;
  return end < now;
}

/** The events file: { updated, sample, events }, each event with t (ms) added; throws when it cannot be read. */
export async function loadEvents() {
  const r = await fetch(DATA_URL, { cache: 'no-cache' });
  if (!r.ok) throw new Error(`events.json: ${r.status}`);
  const d = await r.json();
  const events = (Array.isArray(d.events) ? d.events : []).filter((e) => e && e.id && Object.hasOwn(TYPES, e.type) && Number.isFinite(ms(e.start)))
    .map((e) => ({ ...e, t: ms(e.start), agencies: Array.isArray(e.agencies) ? e.agencies : [] }))
    .sort((a, b) => a.t - b.t);
  return { updated: d.updated ? ms(d.updated) : NaN, sample: !!d.sample, events };
}
/** Whether made-up events may be shown: only with ?sample in the address (for checking the pages). */
export const showSample = () => new URLSearchParams(location.search).has('sample');

// ---------------------------------------------------------------- dates and times in the visitor's time zone (or UTC)
const zone = (utc) => (utc ? { timeZone: 'UTC' } : {});
export const timeText = (t, utc) => new Date(t).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', ...zone(utc) }).replace(' AM', ' am').replace(' PM', ' pm') + (utc ? ' UTC' : '');
export const dayText = (t, utc, o = {}) => new Date(t).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', ...o, ...zone(utc) });
/** The date at the event's precision ("Dec 20, 7:32 am", "Dec 26", "January 2027", "Q1 2027", "2027"). Coarse dates are
 *  read in UTC: a month or a quarter has no time of day to move. */
export function whenText(e, utc, withYear = false) {
  const y = withYear ? { year: 'numeric' } : {};
  switch (e.precision) {
    case 'second': case 'minute': return `${dayText(e.t, utc, y)}, ${timeText(e.t, utc)}`;
    case 'hour': return `${dayText(e.t, utc, y)}, about ${timeText(e.t, utc).replace(/:\d\d/, '')}`;
    case 'day': return dayText(e.t, true, y);
    case 'month': return new Date(e.t).toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' });
    case 'quarter': { const d = new Date(e.t); return `Q${Math.floor(d.getUTCMonth() / 3) + 1} ${d.getUTCFullYear()}`; }
    case 'year': return String(new Date(e.t).getUTCFullYear());
    default: return dayText(e.t, utc, y);
  }
}
/** "NET December 26" style text for a launch not timed to the minute. */
export const netText = (e) => `NET ${e.precision === 'day' ? new Date(e.t).toLocaleDateString('en-US', { month: 'long', day: 'numeric', timeZone: 'UTC' }) : whenText(e, true)}`;
/** The day an event falls on, as YYYY-MM-DD in the visitor's zone (exact times) or in UTC (coarser dates). */
export function dayKey(e, utc) {
  const d = new Date(e.t);
  if (exact(e) || e.precision === 'hour') {
    return utc ? d.toISOString().slice(0, 10) : `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }
  return d.toISOString().slice(0, 10);
}

/** Who runs it: the operator's name when the file gives one, otherwise the agencies ("SpaceX · NASA"). */
const agencyName = (a) => (Object.hasOwn(AGENCIES, a) ? AGENCIES[a] : a);
export const operatorText = (e) => e.operator || e.agencies.map(agencyName).join(' · ') || (e.type === 'iss' ? 'Space station' : '');
export const agencyBadges = (e) => e.agencies.map((a) => `<span class="badge${a === 'nasa' ? ' nasa' : a === 'esa' ? ' esa' : ''}">${esc(agencyName(a))}</span>`).join('');
/** A link from the data file, only when it is a full https:// address (anything else is left out). */
export const safeUrl = (u) => (typeof u === 'string' && /^https:\/\/[^\s"<>]+$/.test(u) ? u : '');
export const statusPill = (e) => {
  const s = e.status && Object.hasOwn(STATUS, e.status) && STATUS[e.status];
  return s ? `<span class="pill${s[1] ? ' ' + s[1] : ''}">${esc(s[0])}</span>` : '';
};
export const typeTag = (e) => `<span class="tag ev-t t-${esc(e.type)}">${esc(TYPES[e.type])}</span>`;

// ---------------------------------------------------------------- the countdown
/** The parts of a time left (or past, for T+): days, hours, minutes, seconds. */
export function split(dt) {
  let s = Math.max(0, Math.floor(Math.abs(dt) / 1000));
  const d = Math.floor(s / 86400); s -= d * 86400;
  const h = Math.floor(s / 3600); s -= h * 3600;
  const m = Math.floor(s / 60); s -= m * 60;
  return { d, h, m, s };
}
export const p2 = (n) => String(n).padStart(2, '0');
/** "T−2d 14:37:09" or "T+00:04:12". */
export function clockText(t, now = Date.now()) {
  const dt = t - now, { d, h, m, s } = split(dt);
  return `T${dt >= 0 ? '−' : '+'}${d ? d + 'd ' : ''}${p2(h)}:${p2(m)}:${p2(s)}`;
}
/** Words for screen readers, once a minute: "Launch in 2 days, 14 hours and 37 minutes." */
export function clockWords(t, now = Date.now()) {
  const dt = t - now, { d, h, m } = split(dt);
  const parts = [d && `${d} day${d === 1 ? '' : 's'}`, h && `${h} hour${h === 1 ? '' : 's'}`, `${m} minute${m === 1 ? '' : 's'}`].filter(Boolean);
  const list = parts.length > 1 ? parts.slice(0, -1).join(', ') + ' and ' + parts.at(-1) : parts[0];
  return dt >= 0 ? `Launch in ${list}.` : `Liftoff window: ${list} since T-0.`;
}
/** What a launch's clock shows now: 'tick' (T−), 'up' (T+, after T-0 before the outcome), or 'words'. */
export function clockMode(e, now = Date.now()) {
  if (e.type !== 'launch' || !exact(e)) return 'words';
  const done = ['success', 'failure', 'partial', 'scrubbed'].includes(e.status);
  if (done || e.status === 'hold') return 'words';
  if (now < e.t) return ['go', 'tbc'].includes(e.status) ? 'tick' : 'words';
  const until = e.window_end ? ms(e.window_end) : e.t;
  return now - Math.max(until, e.t) < 3 * 3600e3 ? 'up' : 'words';   // T+ for at most three hours past the window
}
/** The launch the home page counts down to: the next timed Go or To-be-confirmed launch (or one in its liftoff window),
 *  else the next launch of any kind, shown in words. */
export function nextLaunch(events, now = Date.now()) {
  const launches = events.filter((e) => e.type === 'launch' && !['success', 'failure', 'partial'].includes(e.status) && !past(e, now));
  const live = launches.find((e) => clockMode(e, now) === 'up');
  if (live) return live;
  // the soonest launch, when it is scrubbed or on hold (shown plainly); else the next one that ticks; else the soonest
  const first = launches[0];
  if (first && ['hold', 'scrubbed'].includes(first.status)) return first;
  return launches.find((e) => clockMode(e, now) === 'tick') || first || null;
}

// ---------------------------------------------------------------- a calendar file for one event or a list
/** The calendar entry of an event, or null when its date is not set to the day. */
export function icsEvent(e) {
  if (!['second', 'minute', 'hour', 'day'].includes(e.precision)) return null;
  const allDay = e.precision === 'day';
  const end = e.end ? ms(e.end) : e.window_end ? ms(e.window_end) : e.t + (e.type === 'iss' ? 6 : 30) * 60000;
  const lines = [operatorText(e), e.rocket && `Rocket: ${e.rocket}`, e.pad && `Pad: ${e.pad}`, e.mission || e.details,
    e.distance_ld != null && `${e.distance_ld} lunar distances${e.distance_km != null ? ` (${fmtInt(e.distance_km)} km)` : ''}`, e.visible_from && `Visible: ${e.visible_from}`,
    e.source && `Source: ${e.source.name}`, 'From the NEDAP space events calendar. Times can change: check before you go.'].filter(Boolean);
  return { uid: `${e.id}@nedap`, title: e.title, start: e.t, end: allDay ? undefined : end, allDay,
    description: lines.join('\n'), url: (e.links && (safeUrl(e.links.official) || safeUrl(e.links.webcast))) || undefined };
}
