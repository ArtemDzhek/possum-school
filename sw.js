const CACHE_NAME = "possum-school-b2-pakiet1-v3-final";
const ASSETS_TO_CACHE = [
  "./",
  "./index.html",
  "./styles.css",
  "./app.js",
  "./data/lessons.js",
  "./manifest.json",
  "./media/possum_school_logo.jpg",
  "./media/icon-192.png",
  "./media/icon-512.png",
  "./media/b2_job_interview_negotiation.jpg",
  "./media/b2_medical_consultation_doctor_patient.jpg",
  "./media/b2_apartment_key_handover_lease.jpg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return Promise.all(
        ASSETS_TO_CACHE.map((url) =>
          cache.add(url).catch((err) => {
            console.error("[SW] Failed to cache asset:", url, err);
            throw err;
          })
        )
      );
    })
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
