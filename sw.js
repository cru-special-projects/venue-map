// Saves the page and every floor image on the first visit, so the map opens on bad wifi.
// Images: show the saved copy. Page and code: try for a fresh copy for 2.5 seconds, then use the saved one.
const BOX = 'venue-map-23';
const FILES = ['./', 'index.html', 'map.js', 'venues.js', 'img/indy-1st.webp', 'img/indy-2nd.webp', 'img/indy-3rd.webp'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(BOX).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('venue-map-') && n !== BOX).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope) || e.request.url.includes('demo')) return;
  const saved = caches.open(BOX).then(c => c.match(e.request, { ignoreSearch: true }));
  if (e.request.url.includes('/img/')) { e.respondWith(saved.then(r => r || fetch(e.request))); return; }
  // no-cache: always ask if there is a newer page, instead of trusting the browser's 10-minute copy.
  const fresh = fetch(e.request.url, { cache: 'no-cache' }).then(async r => { if (r.ok) (await caches.open(BOX)).put(e.request.url.split('?')[0], r.clone()); return r; });
  e.waitUntil(fresh.catch(() => {}));
  const slow = new Promise(done => setTimeout(done, 2500));
  // "Too many requests" or a server error counts as no answer, so the saved copy shows instead.
  e.respondWith(Promise.race([fresh.then(r => r.ok ? r : null, () => null), slow]).then(async r => r || (await saved) || fresh));
});
