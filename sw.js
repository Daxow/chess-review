if (typeof window === "undefined") {
  const CACHE = "engine-338ae6b9fb";

  self.addEventListener("install", () => self.skipWaiting());
  self.addEventListener("activate", e => e.waitUntil((async () => {
    for (const k of await caches.keys()) if (/^engine-/.test(k) && k !== CACHE) {
      try {
        const from = await caches.open(k), to = await caches.open(CACHE);
        for (const r of await from.keys()) if (/-p\d+\.wasm$/.test(r.url)) { await to.put(r, await from.match(r)); await from.delete(r); }
      } catch (_) {}
      await caches.delete(k);
    }
    await self.clients.claim();
  })()));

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
    const res = await fetch(e.request, { cache: "no-cache", priority: /-lite/.test(key) ? "high" : "low" });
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
    let bad = false, again = false;
    addEventListener("error", e => {
      const t = e.target;
      if (bad || !t || t.tagName !== "SCRIPT" || t.id === "opjs" || !t.src.startsWith(new URL("assets/js/", location.href).href)) return;
      bad = true;
      try { again = !sessionStorage.getItem("retry"); sessionStorage.setItem("retry", "1"); } catch (_) {}
      if (again) setTimeout(() => location.reload(), 1500);
    }, true);
    addEventListener("load", () => {
      if (!bad) { try { sessionStorage.removeItem("retry"); } catch (_) {} return; }
      if (again) return;
      document.body.textContent = (typeof LANG === "undefined" ? /^fr/i.test(navigator.language) : LANG === "fr") ? "Le site n'a pas pu se charger. Vérifie ta connexion, puis recharge la page." : "The site could not load. Check your connection, then reload the page.";
      document.body.style.cssText = "display:block;padding:40px 20px;text-align:center;color:#fff;background:#302e2b";
      document.documentElement.classList.remove("boot");
    });
    const typed = () => {
      let t = null;
      try { t = JSON.parse(sessionStorage.getItem("typed")); sessionStorage.removeItem("typed"); } catch (_) {}
      const field = t && document.getElementById(t[0]), box = field && field.closest("details");
      if (field) field.value = t[1];
      if (box) box.open = true;
    };
    if (document.readyState === "loading") addEventListener("DOMContentLoaded", typed); else typed();
    const sw = navigator.serviceWorker;
    const own = sw && sw.controller && /\/sw\.js$/.test(new URL(sw.controller.scriptURL).pathname);
    if (!window.isSecureContext || !sw || (window.crossOriginIsolated !== false && (!sw.controller || own))) return;
    const reload = () => {
      const field = document.activeElement;
      try { if (field && field.selectionStart > 0) sessionStorage.setItem("typed", JSON.stringify([field.id, field.value])); } catch (_) {}
      location.reload();
    };
    window.swPending = true;
    sw.register(document.currentScript.src).then(reg => {
      if (!reg) { window.swPending = false; return; }
      reg.addEventListener("updatefound", reload);
      if (reg.active && !sw.controller) reload();
      else if (!reg.installing && !reg.waiting) window.swPending = false;
    }, err => { window.swPending = false; console.error("Service worker :", err); });
  })();
}
