/* Offline copy. The network comes first, so a new version on GitHub shows at once; without internet the saved copy is used.
   "Save everything" in Settings asks for the full list in core/files.json. */
const CACHE = "engineering-physics-v1";
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(["./","index.html","courses.js","manifest.webmanifest","core/theme.js","core/common.js","core/art.js","core/search.js","core/hub.js","core/style.css","core/fonts/archivo.woff2"])).catch(()=>{})); });
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
const heavy = u => /\.(svg|png|jpg|webp|woff2)$/.test(u.pathname) || /\/pages\//.test(u.pathname) || /\/katex\//.test(u.pathname);
self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url); if(r.method!=="GET" || u.origin!==location.origin || !r.url.startsWith(self.registration.scope)) return;
  e.respondWith((async()=>{ const c = await caches.open(CACHE), key = u.origin+u.pathname, hit = await c.match(key);
    const net = () => fetch(r.mode==="navigate"?r:new Request(r.url,{cache:"no-cache",credentials:"same-origin"})).then(x=>{ if(x.ok) c.put(key, x.clone()); return x; });
    if(hit && heavy(u)){ return hit; }
    if(!hit) return net().catch(()=>r.mode==="navigate" ? c.match(self.registration.scope+"index.html").then(x=>x||Response.error()) : Response.error());
    // at most three seconds of patience on a slow connection, then the saved copy
    const n = net(); n.catch(()=>{}); return Promise.race([n, new Promise(ok=>setTimeout(()=>ok(hit),3000))]).catch(()=>hit); })());
});
self.addEventListener("message", e => { if(e.data!=="save-all") return; const p = e.ports[0];
  e.waitUntil((async()=>{ let list=[]; const c = await caches.open(CACHE), base=self.registration.scope; try{ list = await (await fetch(base+"core/files.json",{cache:"no-cache"})).json(); }catch(x){ p.postMessage({done:true,total:0,failed:0}); return; }
    let n=0, failed=0; const q=list.slice(), work=async()=>{ while(q.length){ const f=q.shift(), url=new URL(f,base).href; try{ const r=await fetch(url,{cache:"no-cache"}); if(!r.ok) throw 0; await c.put(url.split("?")[0], r); }catch(x){ failed++; } n++; if(n%5===0||!q.length) p.postMessage({n,total:list.length}); } };
    await Promise.all([1,2,3,4,5,6].map(work)); p.postMessage({done:true,total:list.length,failed}); })()); });
