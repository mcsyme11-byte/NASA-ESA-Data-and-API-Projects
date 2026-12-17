// NASA and ESA Data Projects · shared/ics.js · events for a calendar (.ics files) · © 2026 Malcolm Syme · mcsyme11@gmail.com
//
// Dec 4, 2026: "Add to calendar" makes an iCalendar file (RFC 5545) in the browser and downloads it; nothing is sent
// anywhere (Privacy page). Calendar apps on phones and computers open it and offer to add the events.
//
//   import { downloadIcs } from '../shared/ics.js?v=…';
//   downloadIcs('asteroid-pass', [{ uid: 'pass-2026wz4@nedap', title: '…', start: ms, end: ms, description: '…', url: '…' }]);

const pad = (n) => String(n).padStart(2, '0');
const stamp = (ms) => { const d = new Date(ms); return `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}T${pad(d.getUTCHours())}${pad(d.getUTCMinutes())}${pad(d.getUTCSeconds())}Z`; };
// text values: backslash, semicolon, comma and line breaks are escaped
const text = (s) => String(s || '').replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');
// lines longer than 75 bytes are folded: a line break and one space, never inside a character
function fold(line) {
  const enc = new TextEncoder();
  if (enc.encode(line).length <= 75) return line;
  const out = [];
  let cur = '', bytes = 0;
  for (const ch of line) {
    const b = enc.encode(ch).length, limit = out.length ? 74 : 75;
    if (bytes + b > limit) { out.push(cur); cur = ''; bytes = 0; }
    cur += ch; bytes += b;
  }
  out.push(cur);
  return out.join('\r\n ');
}

const day = (ms) => stamp(ms).slice(0, 8);
/** The text of a calendar file with these events ({ uid, title, start, end, description, url, allDay }; times in ms, UTC). */
export function icsText(events) {
  const now = stamp(Date.now());
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//NEDAP//NASA and ESA Data Projects//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH'];
  for (const e of events) {
    // allDay (Dec 17, 2026: the space events calendar): an event known only to the day, on that UTC day
    const when = e.allDay ? [`DTSTART;VALUE=DATE:${day(e.start)}`, `DTEND;VALUE=DATE:${day(e.start + 864e5)}`]
      : [`DTSTART:${stamp(e.start)}`, `DTEND:${stamp(e.end || e.start + 30 * 60000)}`];
    lines.push('BEGIN:VEVENT', `UID:${e.uid}`, `DTSTAMP:${now}`, ...when, `SUMMARY:${text(e.title)}`);
    if (e.description) lines.push(`DESCRIPTION:${text(e.description)}`);
    if (e.url) lines.push(`URL:${e.url}`);
    lines.push('TRANSP:TRANSPARENT', 'END:VEVENT');
  }
  lines.push('END:VCALENDAR');
  return lines.map(fold).join('\r\n') + '\r\n';
}

/** Downloads the events as <name>.ics. */
export function downloadIcs(name, events) {
  const url = URL.createObjectURL(new Blob([icsText(events)], { type: 'text/calendar;charset=utf-8' }));
  const a = Object.assign(document.createElement('a'), { href: url, download: `${name}.ics` });
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}
