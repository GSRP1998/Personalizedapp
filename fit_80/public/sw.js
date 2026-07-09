const CACHE_NAME = 'fit-to-80-cache-v1';

// Install Event: cache index, manifest, and static assets
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll([
        './',
        './index.html',
        './manifest.json',
        './FitTo80_App_Icon.png',
        './FitTo80_App_Icon_512.png',
        './favicon.svg',
        './icons.svg'
      ]).catch((err) => console.log('Error pre-caching initial assets:', err));
    }).then(() => self.skipWaiting())
  );
});

// Activate Event: clear old versions of cache
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            console.log('Clearing old cache:', key);
            return caches.delete(key);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// Fetch Event: intercept network requests and serve from cache first
self.addEventListener('fetch', (event) => {
  // Only handle GET requests for local assets
  if (event.request.method !== 'GET' || !event.request.url.startsWith(self.location.origin)) {
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      // Serve from local cache immediately if found
      if (cachedResponse) {
        return cachedResponse;
      }

      // Otherwise, fetch from the web and cache it dynamically for next time
      return fetch(event.request).then((networkResponse) => {
        if (!networkResponse || networkResponse.status !== 200 || networkResponse.type !== 'basic') {
          return networkResponse;
        }

        const responseToCache = networkResponse.clone();
        caches.open(CACHE_NAME).then((cache) => {
          cache.put(event.request, responseToCache);
        });

        return networkResponse;
      }).catch((err) => {
        console.log('Fetch failed (probably offline):', err);
      });
    })
  );
});
