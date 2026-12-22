// VosFit: werkt ook zonder internet
const CACHE='vosfit-v17';
const FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))));self.clients.claim()});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(r=>{const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy)).catch(()=>{});return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))));
});
// meldingen over uitdagingen
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(x){}
  e.waitUntil(self.registration.showNotification(d.title||'VosFit',{body:d.body||'Er is nieuws over een uitdaging.',icon:'icon-192.png',tag:d.tag,lang:'nl',data:{mid:d.mid||''}}));
});
self.addEventListener('notificationclick',e=>{e.notification.close();const mid=(e.notification.data||{}).mid||'';
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(async cs=>{
    const c=cs.find(x=>x.url.startsWith(self.registration.scope));
    if(c){try{await c.focus();c.postMessage({vosfit:'open',mid});return}catch(x){}}
    return self.clients.openWindow('./#voor='+mid);
  }));
});
