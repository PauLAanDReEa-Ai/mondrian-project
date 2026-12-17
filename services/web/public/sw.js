const CACHE = "neoplastix-pwa-v2";
const PRECACHE = [
  "./",
  "./kiosk/",
  "./site.webmanifest",
  "./favicon.svg",
  "./icons/android-chrome-192.png",
  "./icons/android-chrome-512.png",
  "./patterns/kunsthaus-1930-rbby.json",
  "./patterns/kunsthaus-1930-rbby.svg",
  "./patterns/kunsthaus-1930-rbby--invert-contrast.json",
  "./patterns/kunsthaus-1930-rbby--invert-contrast.svg",
  "./patterns/kunsthaus-1930-rbby--mirror-h.json",
  "./patterns/kunsthaus-1930-rbby--mirror-h.svg",
  "./patterns/kunsthaus-1930-rbby--mirror-v.json",
  "./patterns/kunsthaus-1930-rbby--mirror-v.svg",
  "./patterns/kunsthaus-1930-rbby--rotate-180.json",
  "./patterns/kunsthaus-1930-rbby--rotate-180.svg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(PRECACHE.map((url) => new Request(url, { credentials: "omit" }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(new Request(request, { credentials: "omit" }))
        .then((response) => {
          const copy = response.clone();
          caches.open(CACHE).then((cache) => cache.put(request, copy));
          return response;
        })
        .catch(() => caches.match(request).then((cached) => cached || caches.match("./kiosk/")))
    );
    return;
  }

  event.respondWith(
    caches.match(request).then((cached) => cached || fetch(new Request(request, { credentials: "omit" })).then((response) => {
      if (response.ok) {
        const copy = response.clone();
        caches.open(CACHE).then((cache) => cache.put(request, copy));
      }
      return response;
    }))
  );
});
