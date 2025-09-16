const CACHE_NAME = "music-app-v1";
const urlsToCache = [
  "/",
  "/index.html",
  "/main.js",
  "/tailwind.config.js",
  "/data/artist/eminem.jpg",
  "/data/artist/macan.jpg",
  "/data/music/Horosha.mp3"
];

// Установка кеша
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(urlsToCache);
    })
  );
});

// Перехват запросов
self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});
