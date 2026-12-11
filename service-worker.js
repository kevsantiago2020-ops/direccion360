/* Service Worker · Dirección 360° */

/* 1. Configuración de caché y recursos */
const CACHE = 'direccion360-app-v6';

const FILES = [
  // Archivos base
  './',
  './index.html',
  './styles.css',
  './app.js',
  './manifest.json',

  // Iconos de la aplicación
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',

  // Ilustraciones de personajes
  './assets/img/ana-saludando.png',
  './assets/img/ana-explicando.png',
  './assets/img/ana-pensando.png',
  './assets/img/ana-celebrando.png',
  './assets/img/ana-presentando.png',
  './assets/img/max-saludando.png',
  './assets/img/max-pista.png',
  './assets/img/max-confundido.png',
  './assets/img/max-celebrando.png'
];

/* 2. Instalación: guarda los recursos iniciales en caché */
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(FILES))
  );
});

/* 3. Activación: elimina versiones antiguas de la caché */
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE)
          .map((key) => caches.delete(key))
      )
    )
  );
});

/* 4. Intercepción de peticiones (estrategia Cache First) */
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;

  e.respondWith(
    caches.match(e.request).then((cached) => {
      if (cached) return cached;

      return fetch(e.request)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((cache) => cache.put(e.request, copy));
          return res;
        })
        .catch(() => caches.match('./index.html'));
    })
  );
});
