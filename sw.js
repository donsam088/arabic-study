/* Offline cache. Bump VERSION when lessons change so the iPad picks up updates. */
const VERSION="v4-21";
const FILES=["./engine/engine.css", "./engine/engine.js", "./help.js", "./index.html", "./lessons/01-wasiyyat-jar/help-data.js", "./lessons/01-wasiyyat-jar/index.html", "./lessons/02-ajnihat-altumouh/data.js", "./lessons/02-ajnihat-altumouh/index.html", "./lessons/03-balagha/data.js", "./lessons/03-balagha/index.html", "./lessons/04-nahw/data.js", "./lessons/04-nahw/index.html", "./lessons/05-tabeer/data.js", "./lessons/05-tabeer/index.html", "./manifest.webmanifest", "./pwa.js", "./rio-180.png", "./rio-192.png", "./rio-512.png", "./sync.js", "./voice.js"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES.concat(["./"]))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION&&k!=="fonts").map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=="GET")return;
  if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){
    e.respondWith(caches.open("fonts").then(c=>c.match(e.request).then(r=>r||fetch(e.request).then(n=>{c.put(e.request,n.clone());return n}).catch(()=>r))));return}
  if(u.origin!==location.origin)return;
  /* network first (gets new lessons), fall back to cache when offline */
  e.respondWith(fetch(e.request,{cache:"no-cache"}).then(n=>{const cp=n.clone();caches.open(VERSION).then(c=>c.put(e.request,cp));return n}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match("./index.html"))));
});
