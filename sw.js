// VosFit: werkt ook zonder internet
const CACHE='vosfit-v28';
const FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
// 3D-skier: lukt dit niet, dan werkt de app gewoon met de tekeningen
const DRIED=[...'rood rood-klein rood-slaap pool pool-klein pool-slaap zilver zilver-klein zilver-slaap woestijn woestijn-klein woestijn-slaap zwart zwart-klein zwart-slaap goud goud-klein goud-slaap regenboog regenboog-klein regenboog-slaap bril sjaal muts muts-groot ski choco medaille brilgoud'.split(' ').map(n=>'3d/vos/'+n+'.webp'),'3d/vos.glb','3d/skier3d.js','3d/meisje.glb','3d/jongen.glb','3d/vrouw.glb','3d/man.glb','3d/les.js',...['meisje','jongen','vrouw','man'].map(b=>'3d/'+b+'-fouten.glb')];
// nieuwe stijl: grote bestanden met een versienummer, die hoeven maar een keer over het net
const HD='vosfit-hd-1';
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES).then(()=>Promise.all(DRIED.map(f=>c.add(f).catch(()=>{}))))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&k!==HD).map(k=>caches.delete(k)))));self.clients.claim()});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  if(e.request.url.includes('/3d/hd/')){e.respondWith(caches.open(HD).then(c=>c.match(e.request).then(r=>r||fetch(e.request).then(n=>{if(n.ok){const p=new URL(e.request.url).pathname;c.put(e.request,n.clone()).then(()=>c.keys()).then(ks=>ks.forEach(k=>{if(k.url!==e.request.url&&new URL(k.url).pathname===p)c.delete(k)})).catch(()=>{})}return n}))));return}
  e.respondWith(fetch(e.request).then(r=>{const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy)).catch(()=>{});return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))));
});
// meldingen over uitdagingen
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(x){}
  e.waitUntil(self.registration.showNotification(d.title||'VosFit',{body:d.body||'Er is nieuws over een uitdaging.',icon:'icon-192.png',tag:d.tag,lang:'nl',data:{mid:d.mid||'',naar:d.naar||''}}));
});
self.addEventListener('notificationclick',e=>{e.notification.close();const {mid='',naar=''}=e.notification.data||{};
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(async cs=>{
    const c=cs.find(x=>x.url.startsWith(self.registration.scope));
    if(c){try{await c.focus();c.postMessage({vosfit:'open',mid,naar});return}catch(x){}}
    return self.clients.openWindow('./#voor='+mid+(naar?'&naar='+naar:''));
  }));
});
