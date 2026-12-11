/* --- Configuración de caché --- */
const CACHE = 'direccion360-app-v8';

const FILES = [
  /* Archivos principales */
  './',
  './index.html',
  './styles.css',
  './app.js',
  './manifest.json',

  /* Ilustraciones de unidades */
  './assets/unidades/unidad-1.svg',
  './assets/unidades/unidad-2.svg',
  './assets/unidades/unidad-3.svg',
  './assets/unidades/unidad-4.svg',
  './assets/unidades/unidad-5.svg',
  './assets/unidades/unidad-6.svg',
  './assets/unidades/unidad-7.svg',

  /* Íconos de la app */
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',

  /* Personajes: Ana */
  './assets/img/ana-saludando.png',
  './assets/img/ana-explicando.png',
  './assets/img/ana-pensando.png',
  './assets/img/ana-celebrando.png',
  './assets/img/ana-presentando.png',

  /* Personajes: Max */
  './assets/img/max-saludando.png',
  './assets/img/max-pista.png',
  './assets/img/max-confundido.png',
  './assets/img/max-celebrando.png'
];

/* --- Instalación: guarda los archivos en caché --- */
self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE).then(cache => cache.addAll(FILES))
  );
});

/* --- Activación: elimina versiones antiguas de caché --- */
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(key => key !== CACHE)
          .map(key => caches.delete(key))
      )
    )
  );
});

/* --- Peticiones: responde desde caché o red --- */
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;

  e.respondWith(
    caches.match(e.request).then(cached => {
      return cached || fetch(e.request)
        .then(res => {
          const copy = res.clone();
          caches.open(CACHE).then(cache => cache.put(e.request, copy));
          return res;
        })
        .catch(() => caches.match('./index.html'));
    })
  );
});
