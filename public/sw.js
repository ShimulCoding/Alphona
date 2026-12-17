/*
 * Alpona Studio service worker: makes the web studio installable and usable offline.
 *
 * Strategy
 *  - Page navigations: network first, so users get a new release on their next visit;
 *    the cached copy is served when offline.
 *  - Hashed JS/CSS in assets/: cache first. Their names change on every build,
 *    so a cached file is never stale.
 *  - Other files of ours (icons, manifest, favicon): stale-while-revalidate.
 *  - Google Fonts: stale-while-revalidate, so the studio keeps its typefaces offline.
 *
 * Bump CACHE_VERSION only if this caching logic itself changes; normal releases
 * do not need it because index.html is always fetched from the network first.
 */
const CACHE_VERSION = 'v1';
const APP_CACHE = `alpona-app-${CACHE_VERSION}`;
const FONT_CACHE = `alpona-fonts-${CACHE_VERSION}`;

// Resolved against the service worker's own URL, so this works at "/" and at "/Alphona/".
const SCOPE = new URL('./', self.location).href;
const APP_SHELL = ['./', './manifest.webmanifest', './favicon.ico', './icons/icon-192.png', './icons/icon-512.png'].map(
  (p) => new URL(p, SCOPE).href,
);

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(APP_CACHE)
      .then((cache) => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => k.startsWith('alpona-') && k !== APP_CACHE && k !== FONT_CACHE)
            .map((k) => caches.delete(k)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

async function networkFirstPage(request) {
  const cache = await caches.open(APP_CACHE);
  try {
    const response = await fetch(request);
    if (response.ok) {
      // Store under the scope URL so any navigation (e.g. "?skipSplash=1") can fall back to it.
      cache.put(SCOPE, response.clone());
    }
    return response;
  } catch (err) {
    const cached = (await cache.match(request, { ignoreSearch: true })) || (await cache.match(SCOPE));
    if (cached) return cached;
    throw err;
  }
}

async function cacheFirst(request, cacheName) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(request);
  if (cached) return cached;
  const response = await fetch(request);
  if (response.ok) cache.put(request, response.clone());
  return response;
}

async function staleWhileRevalidate(request, cacheName) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(request);
  const network = fetch(request)
    .then((response) => {
      // Cross-origin font files come back opaque (status 0); those are still safe to cache.
      if (response.ok || response.type === 'opaque') cache.put(request, response.clone());
      return response;
    })
    .catch((err) => {
      if (cached) return cached;
      throw err;
    });
  return cached || network;
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);

  if (request.mode === 'navigate' && url.href.startsWith(SCOPE)) {
    event.respondWith(networkFirstPage(request));
    return;
  }

  if (url.origin === 'https://fonts.googleapis.com' || url.origin === 'https://fonts.gstatic.com') {
    event.respondWith(staleWhileRevalidate(request, FONT_CACHE));
    return;
  }

  if (url.origin === self.location.origin && url.href.startsWith(SCOPE)) {
    // Hashed build output never changes under the same name; other files (icons,
    // manifest) are served from cache and refreshed in the background.
    const hashed = url.href.startsWith(new URL('assets/', SCOPE).href);
    event.respondWith(hashed ? cacheFirst(request, APP_CACHE) : staleWhileRevalidate(request, APP_CACHE));
  }
});
