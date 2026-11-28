const CACHE = "hci-athlete-azevedo-luiz-34f16e968f6c3f51bbbd";
const PREFIX = "hci-athlete-azevedo-luiz-";
const PRECACHE = ["./athlete.html","./portal-data-f14e40dda0b46de26782.json","./manifest.webmanifest","./icon-192.png","./icon-512.png","./assets/athlete-wk8mNHz-.js","./assets/athlete-CynxZ3rs.css","./assets/training-library/generated/paralympic-aerobic/indoor-walk-unilateral-amputee.webp","./assets/training-library/generated/physical-neuromuscular/abdominal-crunch.png","./assets/training-library/generated/physical-neuromuscular/rifle-aiming-focus-crop-aimin-iris.png","./assets/training-library/generated/physical-neuromuscular/side-lying-hip-adduction.png","./assets/training-library/generated/physical-neuromuscular/wrist-forearm-proprioception.png","./assets/training-library/generated/qgkcoach-physical/chair-squat.png","./assets/training-library/generated/qgkcoach-physical/hip-hinge.png","./assets/training-library/generated/qgkcoach-physical/knee-plank.png","./assets/training-library/generated/qgkcoach-physical/source/bird-dog.jpg","./assets/training-library/generated/qgkcoach-physical/source/deadbug.jpg","./assets/training-library/generated/qgkcoach-physical/source/side-plank.jpg","./assets/training-library/generated/qgkcoach-physical/tucked-hollow-hold.png","./assets/training-library/generated/shooting-support/mental-visualization-neutral.png","./assets/training-library/generated/shooting-support/rifle-position-trigger-support.svg","./assets/training-library/generated/technical-support/rifle-coin-group-reference.svg","./assets/training-library/generated/technical-support/rifle-controlled-descent.svg","./assets/training-library/generated/technical-support/rifle-follow-through.svg","./assets/training-library/generated/technical-support/target-zone-cross-movement.svg"];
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
