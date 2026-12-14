/* Modo sin conexión de Türkçe en 60 días.
   Cambiá VERSION si cambiás los íconos (el resto se actualiza solo). */
const VERSION = 'v1';
const CACHE = 'turkce-' + VERSION;
const LIBS = 'turkce-librerias';
const CORE = ['./', 'index.html', 'styles.css', 'app.js', 'data.js', 'firebase-config.js', 'manifest.webmanifest',
  'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png', 'icons/apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await c.addAll(CORE);
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith('turkce-') && k !== CACHE && k !== LIBS) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  /* Letras y Firebase (cada versión tiene su dirección y no cambia): siempre la copia guardada */
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com' || (url.hostname === 'www.gstatic.com' && url.pathname.startsWith('/firebasejs/'))) { e.respondWith(cacheFirst(req, LIBS)); return; }
  if (url.origin !== location.origin || !url.pathname.startsWith(new URL(self.registration.scope).pathname)) return;
  if (url.pathname.includes('/icons/')) { e.respondWith(cacheFirst(req, CACHE)); return; }
  e.respondWith(networkFirst(e, req));
});

async function cacheFirst(req, name){
  const c = await caches.open(name);
  const hit = await c.match(req);
  if (hit) return hit;
  const res = await fetch(req);
  if (res.ok || res.type === 'opaque') c.put(req, res.clone());
  return res;
}

/* La app en sí: la versión de internet si llega rápido (así se actualiza sola),
   y si no hay señal o tarda más de 2,5 s, la copia guardada */
async function networkFirst(e, req){
  const c = await caches.open(CACHE);
  const cached = (await c.match(req, {ignoreSearch: true})) || (req.mode === 'navigate' ? await c.match('index.html') : undefined);
  const net = fetch(req).then(res => { if (res.ok) c.put(req, res.clone()); return res; });
  e.waitUntil(net.then(() => {}, () => {}));
  if (!cached) return net;
  return Promise.race([net.catch(() => cached), new Promise(r => setTimeout(() => r(cached), 2500))]);
}
