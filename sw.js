const C='cp-v11',M='cp-meta',F=['./','index.html','style.css','config.js','contenu.js','data.js','gen.js','qnew.js','qburkina.js','qmonde.js','recrut.js','fiches.js','extra.js','core.js','views.js','flows.js','manifest.json','icon.svg','logo-192.png','logo-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.allSettled(F.map(f=>fetch(f,{cache:'reload'}).then(r=>r.ok&&c.put(f,r))))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C&&x!=M).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
/* réseau d'abord (3 s max) pour toujours avoir la dernière version, cache en secours hors connexion */
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!='GET'||u.origin!=location.origin||u.pathname.endsWith('generateur.html'))return;
 e.respondWith((async()=>{
  const c=await caches.open(C);
  try{
   const r=await Promise.race([fetch(e.request),new Promise((_,rej)=>setTimeout(rej,3000))]);
   if(r&&r.ok)c.put(e.request,r.clone());return r;
  }catch(x){const h=await c.match(e.request,{ignoreSearch:true});return h||fetch(e.request)}
 })())
});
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
