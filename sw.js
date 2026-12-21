const CACHE = 'collect-hub-' + "mxxjht96";
const FILES = ["./","./index.html","./manifest.webmanifest","./icon.svg","./assets/reading-desk-kUur22i1.jpg","./assets/index-DedPlLxF.css","./assets/index-BEZIcZjb.js"];
self.addEventListener('install', event => event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', event => event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('collect-hub-') && key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim())));
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || new URL(event.request.url).origin !== self.location.origin) return;
  const fallback = () => caches.open(CACHE).then(cache => cache.match(event.request, {ignoreVary:true}).then(response => response || (event.request.mode === 'navigate' ? cache.match('./index.html') : undefined))).then(response => response || Response.error());
  event.respondWith(fetch(event.request).then(response => response.ok ? response : fallback()).catch(fallback));
});