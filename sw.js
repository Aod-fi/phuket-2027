// Offline-Betrieb: Seite zuerst aus dem Netz, ohne Empfang aus dem Speicher. Schriften werden dauerhaft gespeichert.
const NAME = "phuket-35";
const DATEIEN = ["./", "manifest.webmanifest", "icons/icon-192.png", "karte/netz.js", "karte/relief.webp", "karte/ufer.webp", "karte/sat.webp", "karte/mini.webp",
  "fotos/ao-yon.jpg", "fotos/bars.jpg", "fotos/banana-beach.jpg", "fotos/big-buddha.jpg", "fotos/cafe.jpg", "fotos/essen.jpg", "fotos/fischmarkt-rawai.jpg", "fotos/k-ao-yon.jpg", "fotos/k-banana-beach.jpg", "fotos/k-big-buddha.jpg", "fotos/k-fischmarkt-rawai.jpg", "fotos/k-kap-promthep.jpg", "fotos/k-karon-viewpoint.jpg", "fotos/k-kata-beach.jpg", "fotos/k-kata-noi.jpg", "fotos/k-khao-khad.jpg", "fotos/k-khao-rang.jpg", "fotos/k-lard-yai-sonntagsmarkt.jpg", "fotos/k-layan.jpg", "fotos/k-nai-harn.jpg", "fotos/k-nai-thon.jpg", "fotos/k-nai-yang.jpg", "fotos/k-racha-yai.jpg", "fotos/k-samet-nangshe.jpg", "fotos/k-wat-chalong.jpg", "fotos/k-wat-phra-thong.jpg", "fotos/k-windmuehle-rawai.jpg", "fotos/k-ya-nui.jpg", "fotos/kap-promthep.jpg", "fotos/karon-viewpoint.jpg", "fotos/kata-beach.jpg", "fotos/kata-noi.jpg", "fotos/khao-khad.jpg", "fotos/khao-rang.jpg", "fotos/lard-yai-sonntagsmarkt.jpg", "fotos/massage.jpg", "fotos/layan.jpg", "fotos/nai-harn.jpg", "fotos/nai-thon.jpg", "fotos/nai-yang.jpg", "fotos/racha-yai.jpg", "fotos/samet-nangshe.jpg", "fotos/titel.jpg", "fotos/wat-chalong.jpg", "fotos/wat-phra-thong.jpg", "fotos/windmuehle-rawai.jpg", "fotos/ya-nui.jpg"];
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
