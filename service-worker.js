/* Service Worker · Dirección 360° */

const CACHE = 'direccion360-app-v7';

const FILES = [
  /* Base de la aplicación */
  './',
  './index.html',
  './styles.css',
  './app.js',
  './manifest.json',

  /* Unidades */
  './assets/unidades/unidad-1.svg',
  './assets/unidades/unidad-2.svg',
  './assets/unidades/unidad-3.svg',
  './assets/unidades/unidad-4.svg',
  './assets/unidades/unidad-5.svg',
  './assets/unidades/unidad-6.svg',
  './assets/unidades/unidad-7.svg',

  /* Íconos */
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',

  /* Personajes */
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

/* Instalación y guardado en caché */
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE).then((c) => c.addAll(FILES))
  );
});

/* Activación y limpieza de cachés antiguas */
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))
      )
    )
  );
});

/* Estrategia de caché con respaldo de red */
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;

  e.respondWith(
    caches.match(e.request).then((cached) => {
      if (cached) return cached;

      return fetch(e.request)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(e.request, copy));
          return res;
        })
        .catch(() => caches.match('./index.html'));
    })
  );
});
