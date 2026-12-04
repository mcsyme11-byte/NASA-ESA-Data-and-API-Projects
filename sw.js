// NASA and ESA Data Projects · sw.js · the site as an app, with a copy for when there is no connection · © 2026 Malcolm Syme · mcsyme11@gmail.com
//
// Registered by shared/footer.js (Dec 2, 2026) for the whole site; Sky Finder keeps its own (sky-finder/sw.js), which
// takes charge of its own folder. Rules:
//   1. The network first, always: every page and data file is fetched fresh when there is a connection, so the site
//      never shows older data than it would without this file.
//   2. A copy of each page, style sheet, script, picture and data file of this site that loads is kept on the device
//      (the Privacy page says so), at most 250 of them and none over 3 MB; requests to other sites are left alone.
//   3. With no connection, the kept copy is used; a page never opened before gets a short "No connection" page.
//   4. VERSION follows the site's version tag (?v=YYYYMMDDNN, raised with every change of the shared files;
//      dev/check_styles.py refuses one that differs): a new version starts a new store and deletes the old.

const VERSION = 'nedap-2026120403';
const MAX_ITEMS = 250, MAX_BYTES = 3e6;
const OFFLINE = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>No connection · NASA and ESA Data Projects</title><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#141B26;
color:#EDE6D3;font:17px/1.6 Georgia,serif;text-align:center;padding:24px}h1{font-weight:400;font-size:34px;margin:0 0 8px}p{color:#B4AFA2;margin:0 0 20px}
a{color:#E2C88E}</style></head><body><main><h1>No connection</h1><p>This page has not been opened on this device before, so there is no copy of it.<br>
The pages you have opened are kept, and work without a connection.</p><p><a href="./">Back to the home page</a></p></main></body></html>`;

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.add(new Request('./', { cache: 'reload' }))).catch(() => {}).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith('nedap-') && k !== VERSION).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

async function keep(req, res) {
  const len = Number(res.headers.get('content-length') || 0);
  if (!res.ok || res.status !== 200 || len > MAX_BYTES || res.type !== 'basic') return;
  const c = await caches.open(VERSION);
  await c.put(req, res);
  const keys = await c.keys();
  for (const k of keys.slice(0, Math.max(0, keys.length - MAX_ITEMS))) await c.delete(k);
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin || req.headers.has('range')) return;
  if (!url.pathname.startsWith(new URL('./', self.registration.scope).pathname)) return;
  e.respondWith((async () => {
    try {
      const res = await fetch(req);
      e.waitUntil(keep(req, res.clone()).catch(() => {}));
      return res;
    } catch (err) {
      const hit = await caches.match(req, { ignoreVary: true }) || (req.mode === 'navigate' && await caches.match(req, { ignoreSearch: true }));
      if (hit) return hit;
      if (req.mode === 'navigate') return new Response(OFFLINE.replace('href="./"', `href="${self.registration.scope}"`), { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
      throw err;
    }
  })());
});
