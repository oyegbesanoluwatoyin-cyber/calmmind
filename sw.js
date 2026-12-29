const CACHE='calmmind-v1';
const FB='https://www.gstatic.com/firebasejs/10.12.0/';
const FILES=['./','privacy.html','manifest.json','icon-512.png',FB+'firebase-app.js',FB+'firebase-auth.js',FB+'firebase-firestore.js'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 const r=e.request;
 if(r.method!=='GET'||!(r.url.startsWith(self.registration.scope)||r.url.startsWith(FB)))return;
 e.respondWith(fetch(r).then(res=>{
  if(res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put(r,copy))}
  return res;
 }).catch(async()=>(await caches.match(r,{ignoreSearch:true}))||(r.mode==='navigate'?caches.match('./'):Response.error())));
});
