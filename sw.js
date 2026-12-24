// 인터넷이 되면 새 파일을, 안 되면 저장해 둔 파일을 쓴다
const 저장소 = "sleep-app-v1";
const 파일 = ["./", "index.html", "manifest.json", "icon.png"];
self.addEventListener("install", e => {
  self.skipWaiting();
  e.waitUntil(caches.open(저장소).then(c => c.addAll(파일)));
});
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(
    fetch(e.request).then(r => {
      if (r.ok) { const 사본 = r.clone(); e.waitUntil(caches.open(저장소).then(c => c.put(e.request, 사본))); }
      return r;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
