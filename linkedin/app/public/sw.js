// Offline support for the games (served at /brain-teasers/games/ inside the Brain Teasers app).
// Puzzles and pages come from the network when online, from the cache otherwise.
// The Brain Teasers service worker shares this origin's cache storage, so only touch caches named "games-…".
const CACHE = "games-v1";

// Cache the games page and the files it loads, so the games open offline after the first visit.
async function precache() {
  const cache = await caches.open(CACHE);
  const res = await fetch("./", { cache: "no-cache" });
  if (!res.ok) return;
  const html = await res.clone().text();
  await cache.put("./", res);
  const files = [...html.matchAll(/(?:src|href)="(?!https?:|data:|#)([^"]+)"/g)].map((m) => m[1]);
  await Promise.all(files.map((f) => cache.add(f).catch(() => {})));
}

self.addEventListener("install", (e) => {
  self.skipWaiting();
  e.waitUntil(precache().catch(() => {}));
});
self.addEventListener("activate", (e) =>
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("games-") && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  )
);
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    fetch(req)
      .then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy));
        }
        return res;
      })
      .catch(() => caches.match(req, { ignoreSearch: true, cacheName: CACHE }).then((r) => r || Response.error()))
  );
});
