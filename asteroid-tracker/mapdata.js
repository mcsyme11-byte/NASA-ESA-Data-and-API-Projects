// NASA and ESA Data Projects · Asteroid Tracker · data for the map and search · © 2026 Malcolm Syme · mcsyme11@gmail.com
//
// data/neos.json        every near-Earth asteroid's orbit (NASA/JPL Small-Body Database), refreshed daily
// Written by fetch_map_data.py on GitHub Actions (JPL's APIs cannot be called from a web page).

let neosPromise = null;
// fresh (a reload button): read the file again, checking with the server for a newer copy
export function loadNeos({ fresh = false } = {}) {
  if (fresh) neosPromise = null;
  if (!neosPromise) neosPromise = fetch('data/neos.json', fresh ? { cache: 'no-cache' } : undefined).then((r) => { if (!r.ok) throw new Error('status ' + r.status); return r.json(); })
    .catch((e) => { neosPromise = null; throw e; });
  return neosPromise;
}
