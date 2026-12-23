const CACHE = 'travels-v1';
const PAGES = ['/en/itinerary', '/hi/itinerary'];

self.addEventListener('install', e => e.waitUntil((async () => {
  const cache = await caches.open(CACHE);
  for (const page of PAGES) {
    const res = await fetch(page);
    const html = await res.clone().text();
    await cache.put(page, res);
    const assets = html.match(/\/_next\/static\/[^"'\\\s)]+\.(js|css)/g) || [];
    await cache.addAll([...new Set(assets)]);
  }
  self.skipWaiting();
})()));

self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', e => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return;
  const shell = url.pathname.startsWith('/_next/static/') || url.pathname.endsWith('.png');
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    if (shell) {                       // cache first
      const hit = await cache.match(req);
      if (hit) return hit;
    }
    try {                              // network first for pages and prices
      const res = await fetch(req);
      if (res.ok && !res.redirected) await cache.put(req, res.clone());
      return res;
    } catch (err) {
      const hit = await cache.match(req);
      if (hit) {
        if (url.pathname !== '/api/price') return hit;
        const headers = new Headers(hit.headers);
        headers.set('x-from-cache', '1');
        return new Response(hit.body, {headers});
      }
      if (req.mode === 'navigate')
        return cache.match(url.pathname.startsWith('/hi') ? PAGES[1] : PAGES[0]);
      throw err;
    }
  })());
});
