// İnternet varsa her zaman güncel sayfayı alır, yoksa cihazdaki kopyayı açar. Kayıtlar buradan geçmez.
const AD = 'apartman-1';
const DOSYA = ['./', 'manifest.webmanifest', 'apartman.webp', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(AD).then(c => c.addAll(DOSYA))); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.startsWith('/api/')) return;
  const sayfa = e.request.mode === 'navigate';
  e.respondWith(fetch(e.request.url, { cache: 'no-cache' }).then(r => {
    if (r.ok) { const k = r.clone(); e.waitUntil(caches.open(AD).then(c => c.put(sayfa ? './' : e.request, k))); }
    return r;
  }).catch(async () => (await caches.match(sayfa ? './' : e.request, { ignoreSearch: true })) || Response.error()));
});
