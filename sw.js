// Macht das Cockpit offline nutzbar. Mit Internet kommt immer die neueste Fassung.
const LAGER = "cockpit-1";
const DATEIEN = ["./", "manifest.webmanifest", "icon-192.png", "icon-512.png", "apple-touch-icon.png"];
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(LAGER).then(c => c.addAll(DATEIEN))); });
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(a => {
    if (a.ok) { const kopie = a.clone(); e.waitUntil(caches.open(LAGER).then(c => c.put(e.request, kopie))); }
    return a;
  }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(a => a || caches.match("./"))));
});
