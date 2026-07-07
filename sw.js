/**
 * NutriCalc Android - Service Worker
 * Provides offline caching capabilities for smooth offline PWA usage.
 */

const CACHE_NAME = 'nutricalc-cache-v9'; // Bumped version to force update
const ASSETS = [
  '/',
  'index.html',
  'css/styles.css',
  'js/db.js',
  'js/app.js',
  'manifest.json',
  'assets/icon.svg'
];

// Install Event - Caching Assets
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('Service Worker: Caching Files...');
        // Using Promise.allSettled or caching one-by-one to avoid installation failing if a single resource fails
        return Promise.all(
          ASSETS.map(url => {
            return cache.add(url).catch(err => {
              console.warn(`Failed to cache asset: ${url}`, err);
            });
          })
        );
      })
      .then(() => self.skipWaiting())
  );
});

// Activate Event - Clean old caches
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            console.log('Service Worker: Clearing Old Cache...');
            return caches.delete(key);
          }
        })
      );
    })
  );
});

// Fetch Event - Offline First / Cache Falling Back to Network
self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((cachedResponse) => {
      if (cachedResponse) {
        return cachedResponse;
      }
      
      // Fallback for directory routing (if request is for '/', return cached '/index.html' or '/')
      const url = new URL(e.request.url);
      if (url.origin === location.origin && url.pathname === '/') {
        return caches.match('index.html') || caches.match('/');
      }

      // Fallback to fetch from network
      return fetch(e.request);
    })
  );
});
