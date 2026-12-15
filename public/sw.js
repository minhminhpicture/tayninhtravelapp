const CACHE = "kham-pha-tay-ninh-v5";
const APP_SHELL = [
  "/",
  "/kham-pha",
  "/cam-nang",
  "/tour",
  "/am-thuc",
  "/le-hoi",
  "/thue-xe",
  "/lich-trinh",
  "/manifest.webmanifest",
  "/icon-192.png",
  "/icon-512.png",
  "/uu-dai-cap-treo-cuoi-nam-2026.jpg",
  "/bang-gia-ve-sun-world-2026.jpg",
  "/hero.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(APP_SHELL)));
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key)))),
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET" || new URL(event.request.url).origin !== self.location.origin) return;
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response.ok) {
          const clone = response.clone();
          caches.open(CACHE).then((cache) => cache.put(event.request, clone));
        }
        return response;
      })
      .catch(() => caches.match(event.request).then((cached) => cached || caches.match("/"))),
  );
});
