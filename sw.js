// Offline support: keeps a copy of the app so it opens with no signal.
// The page is fetched fresh when the network answers within 3 seconds; otherwise the saved copy is used.
const CACHE = 'daily-grind-v1';
const ASSETS = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

async function page(req) {
  const cache = await caches.open(CACHE);
  const net = fetch(req).then(r => { if (r.ok) cache.put('./index.html', r.clone()); return r; });
  const saved = await cache.match('./index.html');
  if (!saved) return net;
  return Promise.race([net.catch(() => saved), new Promise(r => setTimeout(() => r(saved), 3000))]);
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  if (req.mode === 'navigate') { e.respondWith(page(req)); return; }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req)));
});
