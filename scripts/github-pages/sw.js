/* global __SW_PRECACHE__ -- replaced with the precache list by scripts/build-github-pages.mjs */
/**
 * Understory offline service worker (GitHub Pages build).
 *
 * `scripts/build-github-pages.mjs` copies this file to the site root as
 * `sw.js`, replacing the two placeholders below with the build's content hash
 * and the list of files to precache. URLs are relative to this file, so the
 * worker is the same whatever sub-path the site is served from.
 *
 * - Pages: network first (fresh after a deploy), cached copy when offline.
 * - Built assets, icons, images: cache first.
 * - Google Fonts: served from cache, refreshed in the background.
 *
 * A new deploy installs and activates straight away. The previous version's
 * cache is kept for one more deploy, so a tab still running the old build can
 * finish loading its code-split chunks.
 */
const VERSION = "__SW_VERSION__";
const PRECACHE_PREFIX = "understory-precache-";
const PRECACHE = `${PRECACHE_PREFIX}${VERSION}`;
const RUNTIME = "understory-runtime";
const FONTS = "understory-fonts";
const { core: CORE_URLS, optional: OPTIONAL_URLS } = __SW_PRECACHE__;

const SCOPE = new URL(self.registration.scope);
const SHELL_URL = new URL("404.html", SCOPE).href;
const NAVIGATION_TIMEOUT_MS = 4000;

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(PRECACHE);
      // Everything the app needs to start must land, or the install fails and
      // retries on the next visit. Images are best effort: they also fill in
      // the runtime cache as they are viewed.
      await cache.addAll(CORE_URLS.map((url) => new Request(url, { cache: "reload" })));
      await Promise.allSettled(
        OPTIONAL_URLS.map((url) => cache.add(new Request(url, { cache: "reload" }))),
      );
      await self.skipWaiting();
    })(),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const older = (await caches.keys()).filter(
        (key) => key.startsWith(PRECACHE_PREFIX) && key !== PRECACHE,
      );
      // caches.keys() lists caches in creation order: keep the newest older one.
      await Promise.all(older.slice(0, -1).map((key) => caches.delete(key)));
      if (self.registration.navigationPreload) {
        await self.registration.navigationPreload.enable();
      }
      await self.clients.claim();
    })(),
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  const url = new URL(request.url);

  if (url.origin === self.location.origin) {
    if (!url.pathname.startsWith(SCOPE.pathname)) return;
    if (request.mode === "navigate") {
      event.respondWith(handleNavigation(event));
      return;
    }
    event.respondWith(cacheFirst(request));
    return;
  }

  if (url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com") {
    event.respondWith(staleWhileRevalidate(event, FONTS));
  }
});

/** Look in this version's cache first, then any older Understory cache. */
async function fromCache(request, options) {
  const current = await caches.open(PRECACHE);
  const hit = await current.match(request, options);
  if (hit) return hit;
  return caches.match(request, options);
}

async function cachedPage(url) {
  const candidates = [url.href];
  if (!url.pathname.endsWith("/")) candidates.push(`${url.origin}${url.pathname}/`);
  for (const candidate of candidates) {
    const hit = await fromCache(candidate, { ignoreSearch: true });
    if (hit) return hit;
  }
  // Any route the router knows renders from the SPA shell.
  return fromCache(SHELL_URL);
}

async function handleNavigation(event) {
  const url = new URL(event.request.url);
  const network = (async () => {
    const preloaded = await event.preloadResponse;
    return preloaded || fetch(event.request);
  })();
  // Keep the network attempt alive even if the cached copy wins the race.
  event.waitUntil(network.catch(() => undefined));

  // A slow connection shouldn't hold the page hostage when a copy is cached.
  const timeout = new Promise((resolve) => setTimeout(resolve, NAVIGATION_TIMEOUT_MS));
  try {
    const response = await Promise.race([network, timeout]);
    if (response) return response;
  } catch {
    // Offline: fall through to the cache.
  }
  const cached = await cachedPage(url);
  if (cached) return cached;
  return network;
}

async function cacheFirst(request) {
  const cached = await fromCache(request);
  if (cached) return cached;
  const response = await fetch(request);
  if (response.ok && response.type === "basic") {
    const copy = response.clone();
    caches.open(RUNTIME).then((cache) => cache.put(request, copy));
  }
  return response;
}

async function staleWhileRevalidate(event, cacheName) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(event.request);
  const refresh = fetch(event.request)
    .then((response) => {
      if (response.ok || response.type === "opaque") cache.put(event.request, response.clone());
      return response;
    })
    .catch(() => undefined);
  if (cached) {
    event.waitUntil(refresh);
    return cached;
  }
  const response = await refresh;
  return response || Response.error();
}
