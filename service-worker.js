/* PDF Studio PWA service worker. */
const VERSION = 'pdf-studio-pwa-v1';
const SHELL_CACHE = `${VERSION}-shell`;
const LIB_CACHE = `${VERSION}-libraries`;
const APP_FILES = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/maskable-512.png'
];
const LIBRARIES = [
  'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js',
  'https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/dist/pdf-lib.min.js'
];
const BASE = new URL('./', self.location.href);

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const shell = await caches.open(SHELL_CACHE);
    await shell.addAll(APP_FILES.map(path => new URL(path, BASE).href));
    // Cache the PDF libraries during installation when the device is online.
    // A failed CDN fetch must not prevent the app shell from installing.
    const libs = await caches.open(LIB_CACHE);
    await Promise.allSettled(LIBRARIES.map(async url => {
      const request = new Request(url, { mode: 'no-cors', credentials: 'omit' });
      const response = await fetch(request);
      if (response.ok || response.type === 'opaque') {
        await libs.put(request, response.clone());
      }
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keep = new Set([SHELL_CACHE, LIB_CACHE]);
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith('pdf-studio-pwa-') && !keep.has(key)).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  const sameOrigin = url.origin === self.location.origin;
  const allowedLibraryHost = url.hostname === 'cdnjs.cloudflare.com' || url.hostname === 'cdn.jsdelivr.net';

  if (!sameOrigin && !allowedLibraryHost) return;

  if (!sameOrigin && allowedLibraryHost) {
    event.respondWith((async () => {
      const cache = await caches.open(LIB_CACHE);
      const cached = await cache.match(request);
      if (cached) return cached;
      const response = await fetch(request);
      if (response.ok || response.type === 'opaque') {
        await cache.put(request, response.clone());
      }
      return response;
    })());
    return;
  }

  if (sameOrigin && request.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        const cache = await caches.open(SHELL_CACHE);
        await cache.put(new URL('./index.html', BASE).href, response.clone());
        return response;
      } catch (_) {
        return (await caches.match(new URL('./index.html', BASE).href)) || Response.error();
      }
    })());
    return;
  }

  event.respondWith((async () => {
    const cache = await caches.open(SHELL_CACHE);
    const cached = await cache.match(request);
    if (cached) return cached;
    const response = await fetch(request);
    if (response.ok) await cache.put(request, response.clone());
    return response;
  })());
});
