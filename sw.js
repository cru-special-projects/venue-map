// Saves the page and every floor image on the first visit.
// After that: show the saved copy right away, and refresh it in the background.
const BOX = 'venue-map-3';
const FILES = ['./', 'index.html', 'map.js', 'venues.js', 'img/indy-1st.webp', 'img/indy-2nd.webp', 'img/indy-3rd.webp'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(BOX).then(c => c.addAll(FILES))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('venue-map-') && n !== BOX).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  if (e.request.url.includes('demo.html')) return;
  e.respondWith(caches.open(BOX).then(async c => {
    const saved = await c.match(e.request, { ignoreSearch: true });
    const fresh = fetch(e.request).then(r => { if (r.ok) c.put(e.request.url.split('?')[0], r.clone()); return r; });
    if (saved) { e.waitUntil(fresh.catch(() => {})); return saved; }
    return fresh;
  }));
});
