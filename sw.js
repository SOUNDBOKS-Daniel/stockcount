// Offline cache for Stock Count. Bump VERSION when any file changes.
const VERSION = 'stockcount-v1';
const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './vendor/barcode.js',
  './vendor/zxing_reader.wasm',
  './icon-180.png',
  './icon-192.png',
  './icon-512.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function timeout(ms) {
  return new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // App page: try the network briefly (to pick up updates), fall back to cache.
  // Storage rooms often have weak signal, so never wait long.
  if (req.mode === 'navigate') {
    e.respondWith(
      Promise.race([fetch(req), timeout(2500)])
        .then((res) => {
          const copy = res.clone();
          caches.open(VERSION).then((c) => c.put('./index.html', copy));
          return res;
        })
        .catch(() => caches.match('./index.html'))
    );
    return;
  }

  // Everything else: cache first.
  e.respondWith(caches.match(req).then((hit) => hit || fetch(req)));
});
