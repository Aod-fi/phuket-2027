// Offline-Betrieb: Seite zuerst aus dem Netz, ohne Empfang aus dem Speicher. Schriften werden dauerhaft gespeichert.
const NAME = "phuket-1";
const DATEIEN = ["./", "manifest.webmanifest", "icons/icon-192.png"];
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(NAME).then(c => c.addAll(DATEIEN))); });
self.addEventListener("activate", e => e.waitUntil(
  caches.keys().then(k => Promise.all(k.filter(n => n.startsWith("phuket-") && n !== NAME).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET") return;
  if (u.origin === location.origin) {
    const key = e.request.mode === "navigate" ? "./" : e.request;
    e.respondWith(fetch(e.request).then(r => {
      if (r.ok) { const k = r.clone(); e.waitUntil(caches.open(NAME).then(c => c.put(key, k))); }
      return r;
    }).catch(() => caches.match(key)));
  } else if (/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) {
    e.respondWith(caches.match(e.request).then(m => m || fetch(e.request).then(r => {
      const k = r.clone(); e.waitUntil(caches.open(NAME).then(c => c.put(e.request, k)));
      return r;
    })));
  }
});
