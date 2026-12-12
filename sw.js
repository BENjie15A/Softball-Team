
const prefix='pitch-'+self.registration.scope, key=prefix+'-1797064194721'
self.oninstall=e=>e.waitUntil(caches.open(key).then(c=>c.addAll(["./","./180.png","./192.png","./512.png","./index.html","./manifest.webmanifest","./index-BATkQgEa.css","./index-BOqdwccA.js"])))
self.onactivate=e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix+'-')&&k!==key).map(k=>caches.delete(k)))).then(()=>clients.claim()))
self.onfetch=e=>{if(e.request.method!=="GET"||!e.request.url.startsWith(self.registration.scope))return;e.respondWith(caches.open(key).then(async c=>await c.match(e.request,{ignoreSearch:true,ignoreVary:true})||fetch(e.request)))}
