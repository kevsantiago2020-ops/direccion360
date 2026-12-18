// Nombre de la caché actual
const CACHE = 'direccion360-app-v11';

// Archivos que se guardarán para uso sin conexión
const FILES = [
  // Archivos principales
  './',
  './index.html',
  './styles.css',
  './app.js',
  './manifest.json',

  // Audios
  './assets/audio/u1-0.mp3',
  './assets/audio/u1-1.mp3',
  './assets/audio/u1-2.mp3',
  './assets/audio/u1-3.mp3',
  './assets/audio/u2-0.mp3',
  './assets/audio/u2-1.mp3',
  './assets/audio/u2-2.mp3',
  './assets/audio/u2-3.mp3',
  './assets/audio/u3-0.mp3',
  './assets/audio/u3-1.mp3',
  './assets/audio/u3-2.mp3',
  './assets/audio/u3-3.mp3',
  './assets/audio/u4-0.mp3',
  './assets/audio/u4-1.mp3',
  './assets/audio/u4-2.mp3',
  './assets/audio/u4-3.mp3',
  './assets/audio/u5-0.mp3',
  './assets/audio/u5-1.mp3',
  './assets/audio/u5-2.mp3',
  './assets/audio/u5-3.mp3',
  './assets/audio/u6-0.mp3',
  './assets/audio/u6-1.mp3',
  './assets/audio/u6-2.mp3',
  './assets/audio/u6-3.mp3',
  './assets/audio/u7-0.mp3',
  './assets/audio/u7-1.mp3',
  './assets/audio/u7-2.mp3',
  './assets/audio/u7-3.mp3',

  // Gráficos de unidades
  './assets/unidades/unidad-1.svg',
  './assets/unidades/unidad-2.svg',
  './assets/unidades/unidad-3.svg',
  './assets/unidades/unidad-4.svg',
  './assets/unidades/unidad-5.svg',
  './assets/unidades/unidad-6.svg',
  './assets/unidades/unidad-7.svg',

  // Iconos de la aplicación
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',

  // Imágenes de personajes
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

// Instalación del service worker y guardado de archivos
self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE).then(cache => cache.addAll(FILES))
  );
});

// Activación y limpieza de cachés antiguas
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys.filter(key => key !== CACHE).map(key => caches.delete(key))
      )
    )
  );
});

// Interceptar peticiones de red
self.addEventListener('fetch', e => {
  // Ignorar videos o peticiones parciales
  if (e.request.headers.has('range') || /\.mp4(\?|$)/.test(e.request.url)) {
    return;
  }

  // Responder desde caché o buscar en la red si es GET
  if (e.request.method === 'GET') {
    e.respondWith(
      caches.match(e.request).then(cached => {
        return cached || fetch(e.request).then(res => {
          const copy = res.clone();
          caches.open(CACHE).then(cache => cache.put(e.request, copy));
          return res;
        }).catch(() => caches.match('./index.html'));
      })
    );
  }
});
