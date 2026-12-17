const C='cp-v6',M='cp-meta',F=['./','index.html','style.css','config.js','data.js','gen.js','extra.js','app.js','manifest.json','icon.svg','logo-192.png','logo-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.allSettled(F.map(f=>c.add(f)))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C&&x!=M).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!='GET'||new URL(e.request.url).origin!=location.origin)return;e.respondWith(fetch(e.request).then(r=>{const k=r.clone();caches.open(C).then(c=>c.put(e.request,k)).catch(()=>{});return r}).catch(()=>caches.match(e.request)))});

// Nouveaux concours : vérification en arrière-plan (Android/Chrome, appli installée + notifications autorisées)
async function chk(){
 try{
  const t=await (await fetch('extra.js',{cache:'no-store'})).text();
  const E=new Function('return ('+t.replace(/^\s*const\s+EXTRA\s*=\s*/,'').replace(/;\s*$/,'')+')')();
  const titres=(E.a||[]).map(a=>a[0]),c=await caches.open(M),r=await c.match('known');
  if(!r){await c.put('known',new Response(JSON.stringify(titres)));return}
  const known=await r.json(),nw=titres.filter(x=>!known.includes(x));
  if(!nw.length)return;
  await self.registration.showNotification('🔔 Nouveau concours',{body:nw.join(' • '),icon:'logo-192.png',badge:'logo-192.png',tag:'concours'});
  await c.put('known',new Response(JSON.stringify(known.concat(nw))));
 }catch(e){}
}
self.addEventListener('periodicsync',e=>{if(e.tag=='annonces')e.waitUntil(chk())});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window'}).then(l=>l.length?l[0].focus():clients.openWindow('./')))});
