const CACHE = "hci-athlete-azevedo-luiz-4b375be46791e810f0d3";
const PREFIX = "hci-athlete-azevedo-luiz-";
const PRECACHE = ["./athlete.html","./portal-data-22e29ab5b4cdc1d5af45.json","./manifest.webmanifest","./icon-192.png","./icon-512.png","./assets/athlete-5NFwUBnD.js","./assets/athlete-weg4RqnM.css"];
const ROOT = new URL('./', self.registration.scope);
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(PRECACHE.map(file => new URL(file, ROOT)))));
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith(PREFIX) && key !== CACHE) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== ROOT.origin || !url.pathname.startsWith(ROOT.pathname)) return;
  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      try {
        const response = await fetch(request);
        if (!response.ok) throw new Error('PORTAL_NAVIGATION_FAILED');
        const usable = response.redirected
          ? new Response(await response.blob(), { status: response.status, statusText: response.statusText, headers: response.headers })
          : response;
        // The installed worker caches a whole package during installation.
        // An online navigation must not replace its offline HTML independently.
        return usable;
      } catch {
        return (await cache.match(new URL('./athlete.html', ROOT))) || Response.error();
      }
    })());
    return;
  }
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const cached = await cache.match(request);
    if (cached) return cached;
    const response = await fetch(request);
    if (response.ok) await cache.put(request, response.clone());
    return response;
  })());
});
