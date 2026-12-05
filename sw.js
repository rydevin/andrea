const CACHE_PREFIX = 'family-strength-e75d6a-';
const CACHE = CACHE_PREFIX + 'v2';
const ASSETS = ['./index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png'];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE).map(key => caches.delete(key))
  )).then(() => self.clients.claim()));
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  const scope = self.registration.scope;
  if (!url.href.startsWith(scope)) return;
  const resource = ASSETS.find(asset => new URL(asset, scope).href === url.href);
  if (event.request.mode === 'navigate' || resource) {
    event.respondWith(fetch(event.request).catch(async () => {
      const cache = await caches.open(CACHE);
      return (await cache.match(resource || './index.html')) || Response.error();
    }));
  }
});
