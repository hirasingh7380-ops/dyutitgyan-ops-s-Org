const CACHE_NAME = 'dyudit-gyan-v3';
const APP_SHELL = [
  '/manifest.webmanifest',
  '/icon.svg',
  '/pwa-192x192.png',
  '/pwa-512x512.png',
  '/apple-touch-icon.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

function shouldBypassCache(url) {
  if (url.pathname.startsWith('/api/')) return true;
  if (url.pathname.startsWith('/__/auth/')) return true;
  if (url.pathname.startsWith('/__/firebase/')) return true;
  if (url.hostname.includes('firebaseapp.com')) return true;
  if (url.hostname.includes('firebaseio.com')) return true;
  if (url.hostname.includes('googleapis.com')) return true;
  if (url.hostname.includes('accounts.google.com')) return true;
  if (url.hostname.includes('gstatic.com') && !url.pathname.includes('/s/')) return true;
  return false;
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (shouldBypassCache(url)) return;

  // Navigation requests & JS/CSS bundles: Network first so updates/fixes always reach Android immediately
  if (
    req.mode === 'navigate' ||
    (url.origin === self.location.origin &&
      (url.pathname.startsWith('/assets/') ||
        url.pathname.endsWith('.js') ||
        url.pathname.endsWith('.mjs') ||
        url.pathname.endsWith('.css')))
  ) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res.ok && res.status === 200) {
            const copy = res.clone();
            const cacheKey = req.mode === 'navigate' ? '/' : req;
            caches.open(CACHE_NAME).then((cache) => cache.put(cacheKey, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => caches.match(req.mode === 'navigate' ? '/' : req))
    );
    return;
  }

  // Same-origin static media/icons: cache first, populate in background
  if (url.origin === self.location.origin) {
    event.respondWith(
      caches.match(req).then((cached) => {
        if (cached) return cached;
        return fetch(req).then((res) => {
          if (res.ok && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch(() => {});
          }
          return res;
        });
      })
    );
  }
});
