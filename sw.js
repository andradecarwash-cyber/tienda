const V = 'tienda-v14';
const CORE = ['./', './index.html', './manifest.webmanifest', './firebase-config.js', './icon-192.png', './icon-512.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(CORE.map(u => new Request(u, {cache: 'reload'})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
const EXTERNOS = u => (u.hostname === 'www.gstatic.com' && u.pathname.startsWith('/firebasejs/')) ||
  u.hostname === 'fonts.googleapis.com' || u.hostname === 'fonts.gstatic.com' || u.hostname === 'cdn.jsdelivr.net';
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.origin === location.origin) {
    // Primero busca la versión nueva; sin internet usa la guardada
    e.respondWith(caches.open(V).then(async c => {
      const key = r.mode === 'navigate' ? './index.html' : r;
      const net = fetch(r.mode === 'navigate' ? new Request('./index.html', {cache: 'no-cache'}) : new Request(r, {cache: 'no-cache'}))
        .then(res => { if (res.ok) c.put(key, res.clone()); return res; });
      const espera = new Promise(ok => setTimeout(ok, 4000));
      try {
        const res = await Promise.race([net, espera.then(() => { throw 0; })]);
        return res;
      } catch (_) {
        const hit = await c.match(key, {ignoreSearch: r.mode === 'navigate'});
        return hit || net;
      }
    }));
  } else if (EXTERNOS(u)) {
    e.respondWith(caches.open(V).then(async c => {
      const hit = await c.match(r);
      if (hit) return hit;
      const res = await fetch(r);
      if (res.ok || res.type === 'opaque') c.put(r, res.clone());
      return res;
    }));
  }
});
