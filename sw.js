// V11.0.6 service worker: network-first with a 2.5 s fallback to cache, so a weak signal at the site never stalls app start.
// OneSignal push handlers live in this same worker (one worker per scope; a second root worker would replace this one).
// V11.0.23: bấm thông báo → app đang mở thì ĐƯA LÊN (không tải lại trang → chuông/âm thanh không bị khoá), chưa mở thì mở app.
// Đăng ký TRƯỚC OneSignal và chặn bộ xử lý của OneSignal (nó mở lại trang theo link).
self.addEventListener('notificationclick',e=>{e.stopImmediatePropagation();e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(list=>{const c=list.find(w=>w.url.startsWith(self.registration.scope));if(c){try{c.postMessage({type:'ntf-click'})}catch(_){}return c.focus()}return self.clients.openWindow(self.registration.scope)}))});
try{importScripts('https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js')}catch(e){}
const CACHE='cuatung-lighting-v11.0.23-shell';
const ASSETS=['./','./index.html','./style.css','./app.js','./len-don.js','./config.js','./manifest.json','./assets/logo.png','./assets/icon-192x192.png','./assets/icon-512x512.png','./assets/apple-touch-icon.png','./assets/favicon-32.png','./assets/icon-maskable-192x192.png','./assets/icon-maskable-512x512.png','./assets/icon-32x32.png','./assets/icon-96x96.png'];
const NET_TIMEOUT_MS=2500;
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
  const req=event.request;if(req.method!=='GET')return;
  const url=new URL(req.url);if(url.origin!==self.location.origin)return;
  event.respondWith((async()=>{
    const cache=await caches.open(CACHE);
    const network=fetch(req,{cache:'no-store'}).then(res=>{if(res&&res.ok)cache.put(req,res.clone()).catch(()=>{});return res});
    const timeout=new Promise(resolve=>setTimeout(()=>resolve(null),NET_TIMEOUT_MS));
    const fast=await Promise.race([network.catch(()=>null),timeout]);
    if(fast)return fast;
    const cached=(await cache.match(req,{ignoreSearch:true}))||(req.mode==='navigate'?await cache.match('./index.html'):null);
    if(cached){event.waitUntil(network.catch(()=>{}));return cached}
    try{return await network}catch(_){return (await cache.match('./index.html'))||Response.error()}
  })());
});
