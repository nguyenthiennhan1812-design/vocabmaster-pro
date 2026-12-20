/* VocabMaster PRO v11 PWA service worker — versioned scoped cache with external asset fallback. */
const CACHE='vocabmaster-v11-shell';
const SHELL=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
const SCOPE_PATH=new URL(self.registration.scope).pathname;
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(SHELL)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',event=>{
  event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('vocabmaster-')&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',event=>{
  const req=event.request;
  if(req.method!=='GET') return;
  const url=new URL(req.url);
  if(url.origin!==self.location.origin){
    if(['script','style','font'].includes(req.destination)){
      event.respondWith(caches.match(req).then(hit=>hit||fetch(req).then(response=>{
        if(response&&(response.ok||response.type==='opaque')){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(req,copy));}
        return response;
      })));
    }
    return;
  }
  if(!url.pathname.startsWith(SCOPE_PATH)) return;
  if(req.mode==='navigate'){
    event.respondWith(fetch(req).then(response=>{
      if(response&&response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put('./index.html',copy));}
      return response;
    }).catch(()=>caches.match('./index.html')));
    return;
  }
  event.respondWith(caches.match(req).then(hit=>{
    const network=fetch(req).then(response=>{
      if(response&&response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(req,copy));}
      return response;
    });
    return hit||network;
  }).catch(()=>caches.match('./index.html')));
});
