/* JARVIS service worker — network-first, taaki naye update hamesha
   pehle milein; net na ho to purana saved page khul jata hai. */
const CACHE = "jarvis-v1";
self.addEventListener("install", e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c =>
    c.addAll(["./jarvis.html", "./orb.svg", "./manifest.json"])));
});
self.addEventListener("activate", e => { e.waitUntil(clients.claim()); });
self.addEventListener("fetch", e => {
  e.respondWith(
    fetch(e.request).then(r => {
      const copy = r.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
      return r;
    }).catch(() => caches.match(e.request))
  );
});
