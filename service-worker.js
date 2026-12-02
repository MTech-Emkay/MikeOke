const CACHE_NAME = "MikeOke";

const FILES_TO_CACHE = [
  "/",
  "/index.html",
  "/about.html",
  "/car-details.html",
  "/cars.html",
  "/contact.html",
  "/faq.html",
  "/import-car.html",
  "/sell-car.html",
  "/source-car.html",
  "/styles/style.css",
  "/styles/about.css",
  "/styles/car-details.css",
  "/styles/cars.css",
  "/styles/contact.css",
  "/styles/faq.css",
  "/styles/general.css",
  "/styles/services/import-car.css",
  "/styles/services/sell-car.css",
  "/styles/services/source-car.css",
  "/script/main.js",
  "/script/car-details.js",
  "/script/cars.js",
  "/script/faq.js",
  "/script/featured-cars.js",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(FILES_TO_CACHE);
    }),
  );
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    }),
  );
});
