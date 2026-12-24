// apre l'app anche senza rete: prima la versione online, poi la copia salvata
const C = 'ldi-1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => { const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith((async () => { const c = await caches.open(C); try { const r = await Promise.race([fetch(e.request.url, {cache: 'no-cache'}), new Promise((s, n) => setTimeout(() => n(new Error('lenta')), 4000))]); if (r.ok) c.put(u.pathname, r.clone()); return r; } catch (x) { return (await c.match(u.pathname)) || fetch(e.request); } })()); });
