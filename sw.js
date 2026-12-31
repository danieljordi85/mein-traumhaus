// Die alte Version 1.0 gibt es nicht mehr. Dieser Service Worker ersetzt den alten auf Geräten, die sie noch gespeichert haben:
// er löscht nur den Dateispeicher „traumhaus-“ und meldet sich ab. Spielstände und die anderen Spiele rührt er nicht an.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.indexOf('traumhaus-') === 0) await caches.delete(k);
  await self.registration.unregister();
  const own = new URL('./', self.registration.scope).pathname;
  for (const c of await self.clients.matchAll({ type: 'window' })) {
    const p = new URL(c.url).pathname;
    if (p === own || p === own + 'index.html') { try { await c.navigate(c.url); } catch (_) {} }
  }
})()));
