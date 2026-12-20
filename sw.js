const C='cp-v9',M='cp-meta',F=['./','index.html','style.css','config.js','contenu.js','data.js','gen.js','qnew.js','qburkina.js','qmonde.js','recrut.js','fiches.js','extra.js','core.js','views.js','flows.js','manifest.json','icon.svg','logo-192.png','logo-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.allSettled(F.map(f=>c.add(f)))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C&&x!=M).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!='GET'||new URL(e.request.url).origin!=location.origin)return;
 e.respondWith(caches.open(C).then(c=>c.match(e.request).then(hit=>{const net=fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r}).catch(()=>hit);return hit||net})))});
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
