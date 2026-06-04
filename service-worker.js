const CACHE_NAME = 'aquasense-v1';
const ASSETS = [
  '/',
  '/index.html',
  '/css/theme.css',
  '/css/main.css',
  '/css/components.css',
  '/css/animations.css',
  '/js/firebase-config.js',
  '/js/auth.js',
  '/js/ui.js',
  '/js/realtime.js',
  '/js/feeding.js',
  '/js/charts.js',
  '/js/schedule.js',
  '/js/app.js',
  'manifest.json'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(ASSETS);
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => {
      return Promise.all(
        keys.map(key => {
          if (key !== CACHE_NAME) return caches.delete(key);
        })
      );
    })
  );
});

self.addEventListener('fetch', e => {
  // bypass data realtime Firebase agar tidak ter-cache salah
  if (e.request.url.includes('firebaseio.com')) {
    return fetch(e.request);
  }
  e.respondWith(
    caches.match(e.request).then(cachedResponse => {
      return cachedResponse || fetch(e.request);
    })
  );
});