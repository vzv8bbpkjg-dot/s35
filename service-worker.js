const cacheName = 'sns-app-cache-v1';
const filesToCache = ['./','./index.html','./manifest.json'];

self.addEventListener('install', evt => {
  evt.waitUntil(caches.open(cacheName).then(cache => cache.addAll(filesToCache)));
});

self.addEventListener('fetch', evt => {
  evt.respondWith(caches.match(evt.request).then(resp => resp || fetch(evt.request)));
});