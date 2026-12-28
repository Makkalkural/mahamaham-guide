/* Offline shell for the Mahamaham sample app.
   Caches the app files and the MapLibre library so the lists, plan and help still open on a weak signal.
   Map tiles are not cached: the map needs a connection to load them.
   Bump CACHE when any cached file changes, so visitors get the new version. */
const CACHE = "mahamaham-v21";
const SHELL = ["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png",
  "./maplibre-gl.css", "./maplibre-gl.js"];
const CDN = [];

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(SHELL);
    await Promise.all(CDN.map(async url => {
      try { await cache.put(url, await fetch(url, { mode: "no-cors" })); } catch (e) { /* offline at install: fetched later */ }
    }));
    self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const url = new URL(event.request.url);
  if (event.request.method !== "GET") return;
  if (url.hostname.endsWith("tile.openstreetmap.org") || url.hostname.endsWith("stadiamaps.com")) return; // map tiles and styles: network only
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    // Pages: try the network first, so a redeploy shows up at once. Fall back to the cached copy offline.
    if (event.request.mode === "navigate") {
      try {
        const fresh = await fetch(event.request);
        if (fresh.ok) cache.put("./index.html", fresh.clone());
        return fresh;
      } catch (e) {
        return (await cache.match("./index.html")) || Response.error();
      }
    }
    const hit = await cache.match(event.request);
    if (hit) return hit;
    try {
      const response = await fetch(event.request);
      if (response.ok || response.type === "opaque") cache.put(event.request, response.clone());
      return response;
    } catch (e) {
      return (await cache.match("./index.html")) || Response.error();
    }
  })());
});
