const CACHE_NAME = "jlps-pwa-v44";
const APP_SHELL = ["./", "./index.html", "./style.css", "./app.js", "./offline.js", "./config.js", "./manifest.json", "./icon.svg"];
const CDN_ASSETS = [
  "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2",
  "https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js"
];

self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE_NAME).then(async cache => {
    await cache.addAll(APP_SHELL);
    await Promise.allSettled(CDN_ASSETS.map(url => cache.add(url)));
  }).then(() => self.skipWaiting()));
});

self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  const sameOrigin = url.origin === self.location.origin;
  const approvedCdn = url.origin === "https://cdn.jsdelivr.net";
  if (!sameOrigin && !approvedCdn) return;
  event.respondWith(fetch(request).then(response => {
    if (response && (response.ok || response.type === "opaque")) {
      const copy = response.clone();
      caches.open(CACHE_NAME).then(cache => cache.put(request, copy)).catch(() => {});
    }
    return response;
  }).catch(async () => {
    const cached = await caches.match(request);
    if (cached) return cached;
    if (sameOrigin && request.mode === "navigate") return caches.match("./index.html");
    return new Response("Offline resource not cached yet.", { status: 503, headers: { "Content-Type": "text/plain" } });
  }));
});

self.addEventListener("push", event => {
  let data = {};
  try { data = event.data ? event.data.json() : {}; } catch (_) { data = { body: event.data?.text() || "" }; }
  event.waitUntil(self.registration.showNotification(data.title || "J L PUBLIC SCHOOL", {
    body: data.body || data.message || "A new school notice is available.",
    icon: "./icon.svg",
    badge: "./icon.svg",
    data: { url: data.url || "./", noticeId: data.noticeId || null },
    tag: data.tag || "jlps-push-notice"
  }));
});

self.addEventListener("notificationclick", event => {
  event.notification.close();
  const target = new URL(event.notification.data?.url || "./", self.location.href).href;
  event.waitUntil(self.clients.matchAll({ type:"window", includeUncontrolled:true }).then(list => {
    for (const client of list) {
      if ("focus" in client) {
        client.postMessage({
          type: event.notification.data?.timetableNotificationId ? "OPEN_TIMETABLE" : "OPEN_NOTICES"
        });
        return client.focus();
      }
    }
    return self.clients.openWindow(target);
  }));
});
