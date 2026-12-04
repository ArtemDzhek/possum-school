const CACHE_NAME = 'possum-school-v4';
const CORE_ASSETS = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './data/courses.js',
  './manifest.json',
  './media/possum_school_logo.jpg',
  './media/icon-192.png',
  './media/icon-512.png',
  './media/b2_job_interview_negotiation.jpg',
  './media/b2_medical_consultation_doctor_patient.jpg',
  './media/b2_apartment_key_handover_lease.jpg',
  './media/a1_cafe_greeting_friends.jpg',
  './media/a1_morning_kitchen_breakfast.jpg',
  './media/a1_city_street_park_walk.jpg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request)
        .then((response) => {
          if (!response || response.status !== 200 || response.type !== 'basic') {
            return response;
          }
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          return response;
        })
        .catch(() => caches.match('./index.html'));
    })
  );
});
