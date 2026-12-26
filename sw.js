if (typeof window === "undefined") {
  const CACHE = "engine-5847d184a7";

  self.addEventListener("install", () => self.skipWaiting());
  self.addEventListener("activate", e => e.waitUntil((async () => {
    for (const k of await caches.keys()) if (/^engine-/.test(k) && k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })()));
  self.addEventListener("message", e => {
    if (e.data && e.data.type === "deregister") self.registration.unregister()
      .then(() => self.clients.matchAll()).then(cs => cs.forEach(c => c.navigate(c.url)));
  });

  const isolate = r => {
    if (r.status === 0) return r;
    const h = new Headers(r.headers);
    h.set("Cross-Origin-Embedder-Policy", "require-corp");
    h.set("Cross-Origin-Resource-Policy", "cross-origin");
    h.set("Cross-Origin-Opener-Policy", "same-origin");
    h.set("X-Frame-Options", "SAMEORIGIN");
    return new Response(r.body, { status: r.status, statusText: r.statusText, headers: h });
  };

  const isEngine = u => u.origin === location.origin && /\/engine\/[^/]+\.(js|wasm)$/.test(u.pathname);

  async function engineFile(e) {
    const key = new URL(e.request.url).pathname;
    let cache = null;
    try { cache = await caches.open(CACHE); const hit = await cache.match(key); if (hit) return isolate(hit); } catch (_) {}
    const res = await fetch(e.request, { cache: "no-cache" });
    if (cache && res.ok && res.status === 200) e.waitUntil(res.clone().arrayBuffer().then(buf => {
      const n = +res.headers.get("content-length");
      if (n && !res.headers.get("content-encoding") && buf.byteLength !== n) return;
      return cache.put(key, new Response(buf, { status: 200, headers: res.headers }));
    }).catch(() => {}));
    return isolate(res);
  }

  self.addEventListener("fetch", e => {
    const r = e.request;
    if (r.cache === "only-if-cached" && r.mode !== "same-origin") return;
    if (r.method === "GET" && isEngine(new URL(r.url))) { e.respondWith(engineFile(e)); return; }
    const fresh = r.mode === "navigate" && r.method === "GET" ? fetch(r.url, { cache: "no-cache", credentials: "same-origin", redirect: "manual" }) : fetch(r);
    e.respondWith(fresh.then(isolate).catch(err => { console.error(err); return Response.error(); }));
  });
} else {
  (() => {
    const sw = navigator.serviceWorker;
    const own = sw && sw.controller && /\/sw\.js$/.test(new URL(sw.controller.scriptURL).pathname);
    if (!window.isSecureContext || !sw || (window.crossOriginIsolated !== false && (!sw.controller || own))) return;
    window.swPending = true;
    sw.register(document.currentScript.src).then(reg => {
      if (!reg) { window.swPending = false; return; }
      reg.addEventListener("updatefound", () => location.reload());
      if (reg.active && !sw.controller) location.reload();
      else if (!reg.installing && !reg.waiting) window.swPending = false;
    }, err => { window.swPending = false; console.error("Service worker :", err); });
  })();
}
