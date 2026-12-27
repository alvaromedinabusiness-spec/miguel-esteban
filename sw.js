// Versión 553326c7fd. Guarda el juego en el ordenador para que funcione sin internet.
const C='miguelesteban',L='archivos.json';
const lista=async()=>(await fetch(L,{cache:'no-store'})).json();
self.addEventListener('install',e=>e.waitUntil((async()=>{
 // lo que haya cambiado respecto a lo guardado se vuelve a bajar; lo demás se aprovecha
 const c=await caches.open(C),n=await lista(),v=await c.match(L),a=v?await v.json():{};
 for(const r of await c.keys()){const k=decodeURIComponent(r.url.slice(registration.scope.length));if(k!=L&&n[k]!==a[k])await c.delete(r)}
 await c.addAll(Object.keys(n).filter(k=>!k.includes('/')&&k!='sw.js').map(k=>new Request(k,{cache:'reload'})));
 await c.put('./',(await c.match('index.html')).clone());
 await c.put(L,new Response(JSON.stringify(n)));await skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
 if(e.request.method!='GET'||!u.href.startsWith(registration.scope)||/(sw\.js|archivos\.json)$/.test(u.pathname))return;
 e.respondWith((async()=>{const c=await caches.open(C),g=await c.match(e.request,{ignoreSearch:true});if(g)return g;
  const r=await fetch(e.request);if(r.status==200)e.waitUntil(c.put(u.origin+u.pathname,r.clone()));return r})())});
