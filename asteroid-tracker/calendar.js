// NASA and ESA Data Projects · asteroid-tracker/calendar.js · "Add to calendar" for asteroid passes · © 2026 Malcolm Syme · mcsyme11@gmail.com
//
// Decided Dec 4, 2026: a pass goes into a calendar as the moment of closest approach (NASA/JPL's close-approach time),
// a half-hour event, with the distance and a link to the solar system map. The file is made in the browser
// (shared/ics.js) and downloaded; nothing is sent anywhere. The solar system map does the same (map/app.js).

import { downloadIcs } from '../shared/ics.js?v=2026120503';
import { fmt, LD_KM, plainName } from './format.js';
// the designation the map finds an asteroid by: its number if it has one, else its provisional designation
export function desOf(n) {
  const s = String(n || '').trim(), num = /^(\d+)\s/.exec(s);
  if (num) return num[1];
  const p = /\(([^)]+)\)\s*$/.exec(s);
  return p ? p[1] : s;
}

/** Downloads passes ({ name, t, ld }: NASA's name, the time of closest approach in ms, the distance in Moon distances). */
export function passesToCalendar(list, file) {
  const site = new URL('../', location.href).href;
  downloadIcs(file, list.map((v) => {
    const des = desOf(v.name), name = plainName(v.name), map = `${site}map/?focus=${encodeURIComponent(des)}`;
    return {
      uid: `pass-${des.replace(/\W+/g, '')}-${v.t}@nedap`, start: v.t, end: v.t + 30 * 60000,
      title: `Asteroid ${name} passes Earth, ${fmt(v.ld, 1)} Moon distances`,
      description: `Closest approach to Earth: about ${fmt(v.ld, 1)} Moon distances (${fmt(v.ld * LD_KM / 1e6, 2)} million km), at about this time (NASA/JPL close-approach data). On the solar system map: ${map}`,
      url: map,
    };
  }));
}
export const fileName = (s) => String(s).replace(/\W+/g, '-').replace(/^-|-$/g, '').toLowerCase();
