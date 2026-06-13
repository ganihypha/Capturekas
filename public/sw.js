/* CaptureKas SW — cache shell statis saja. Foto private TIDAK di-cache offline (privasi Gyss). */
const CACHE = 'capturekas-shell-v1';
const SHELL = ['/', '/static/style.css', '/static/app.js', '/manifest.json'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  // Jangan cache API & foto (privasi + data fresh). Hanya shell statis.
  if (url.pathname.startsWith('/api/') || e.request.method !== 'GET') return;
  if (SHELL.includes(url.pathname)) {
    e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request)));
  }
});
