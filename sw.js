/* PROJECT 89 — 인터넷이 되면 늘 새 index.html을, 안 되면 마지막으로 받은 것을 연다. 기록은 다루지 않는다. */
const C="project89-app-v0.10.25";
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(["./index.html","./manifest.webmanifest","./icon-180.png","./icon-512.png"])))});
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
async function page(){const c=await caches.open(C),old=await c.match("./index.html"),ctl=new AbortController,t=old?setTimeout(()=>ctl.abort(),4000):0;
 try{const r=await fetch("./index.html",{cache:"no-store",signal:ctl.signal});if(!r.ok)throw Error(r.status);const b=await r.blob();clearTimeout(t);const h={headers:{"content-type":"text/html; charset=utf-8"}};await c.put("./index.html",new Response(b,h));return new Response(b,h)}catch(x){clearTimeout(t);if(old)return old;throw x}}
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin||u.searchParams.has("check"))return;
 if(e.request.mode==="navigate"){e.respondWith(page());return}
 e.respondWith(caches.open(C).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)))});
