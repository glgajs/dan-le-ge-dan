/* 蛋了个蛋 — 离线外壳（PWA）
   网络正常时打开最新网页；GitHub Pages 打不开或断网时，用缓存的单文件版兜底。 */
const CACHE = "eggs-shell-v12";
const SCOPE = new URL("./", self.location.href);
const OFFLINE_URL = new URL("eggs-mobile.html", SCOPE).href;
const SHELL = [
  OFFLINE_URL,
  new URL("manifest.json", SCOPE).href,
  new URL("icons/icon-180.png", SCOPE).href,
  new URL("icons/icon-192.png", SCOPE).href,
  new URL("icons/icon-512.png", SCOPE).href,
  new URL("icons/icon-maskable-512.png", SCOPE).href,
];

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await Promise.all(SHELL.map(async url => {
      try {
        const response = await fetch(new Request(url, { cache: "reload" }));
        if (response.ok) await cache.put(url, response);
      } catch {}
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys
      .filter(key => key.startsWith("eggs-shell-") && key !== CACHE)
      .map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET" || request.mode !== "navigate") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin || !url.pathname.startsWith(SCOPE.pathname)) return;
  event.respondWith(handleNavigation(request));
});

async function handleNavigation(request) {
  try {
    const response = await fetchWithTimeout(request, 3500);
    if (response.ok) return response;
  } catch {}
  const cached = await caches.match(OFFLINE_URL);
  return cached || Response.error();
}

function fetchWithTimeout(request, ms) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), ms);
  return fetch(request, { signal: controller.signal, cache: "no-store" }).finally(() => clearTimeout(timer));
}
