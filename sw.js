// Service worker: guarda la app en el teléfono para que funcione sin internet.
// Si cambiás index.html, subí también este archivo con un número de versión nuevo.
const CACHE = 'planner-foco-v1';
const SHELL = ['./', './index.html', './manifest.webmanifest',
  './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
const guardar = (req, res) => { const cp = res.clone(); caches.open(CACHE).then(c => c.put(req, cp)); return res; };
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const url = new URL(r.url);
  if (url.origin === location.origin) {
    if (r.mode === 'navigate') {
      // Primero la red (para recibir actualizaciones); sin conexión, la copia guardada.
      e.respondWith(fetch(r).then(res => guardar('./index.html', res)).catch(() => caches.match('./index.html')));
    } else {
      e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => guardar(r, res))));
    }
  } else if (/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) {
    e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => guardar(r, res))));
  }
});
