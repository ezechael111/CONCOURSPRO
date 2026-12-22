/* ConcoursPro v2 – noyau */
const $=s=>document.querySelector(s);
const DAY=864e5;
let L;try{L=localStorage;L.getItem('cp2')}catch(e){L={}}
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fmt=n=>Number(n).toLocaleString('fr-FR').replace(/[\u202f\u00a0]/g,' ');
const shuf=a=>a.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
const dkey=(t)=>{const d=new Date(t||Date.now());return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const dt=t=>new Date(t).toLocaleDateString('fr-FR');
const mmss=l=>Math.floor(l/60)+':'+String(Math.floor(l%60)).padStart(2,'0');
/* ---------- état ---------- */
function load(){
 try{const x=JSON.parse(L.cp2||'null');if(x)return x}catch(e){}
 try{const o=JSON.parse(L.cp||'null');if(o&&o.user){const n={user:o.user,t0:o.t0||Date.now(),used:o.used||[],set:{}};if(o.pass&&o.pass.exp>Date.now())n.pass=o.pass;return n}}catch(e){}
 return {};
}
let S=load();
const save=()=>{try{L.cp2=JSON.stringify(S)}catch(e){}};
if(!S.t0){S.t0=Date.now();save()}
S.qs=S.qs||{};S.days=S.days||{};S.set=S.set||{};S.fl=S.fl||{};S.tests=S.tests||[];S.marks=S.marks||{};S.phys=S.phys||[];S.mast=S.mast||{};
if(S.set.chrono==null)S.set.chrono=CONFIG.chronoQ>0;
if(S.set.neg==null)S.set.neg=false;
if(S.set.share==null)S.set.share=true;
/* ---------- icônes ---------- */
const ICONS={
 home:'<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
 pencil:'<path d="M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"/>',
 briefcase:'<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
 book:'<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
 menu:'<line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/>',
 bell:'<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/>',
 target:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
 clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
 refresh:'<polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.5 9a9 9 0 0 1 14.9-3.4L23 10M1 14l4.6 4.4A9 9 0 0 0 20.5 15"/>',
 monitor:'<rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>',
 shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
 right:'<polyline points="9 18 15 12 9 6"/>',left:'<line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>',
 x:'<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
 star:'<polygon points="12 2 15.1 8.3 22 9.3 17 14.1 18.2 21 12 17.8 5.8 21 7 14.1 2 9.3 8.9 8.3"/>',
 lock:'<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
 check:'<polyline points="20 6 9 17 4 12"/>',
 user:'<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
 globe:'<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15 15 0 0 1 4 10 15 15 0 0 1-4 10 15 15 0 0 1-4-10 15 15 0 0 1 4-10z"/>',
 zap:'<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
 trophy:'<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>',
 calendar:'<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>',
 chart:'<line x1="12" y1="20" x2="12" y2="10"/><line x1="18" y1="20" x2="18" y2="4"/><line x1="6" y1="20" x2="6" y2="16"/>',
 share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.6" y1="13.5" x2="15.4" y2="17.5"/><line x1="15.4" y1="6.5" x2="8.6" y2="10.5"/>',
 sliders:'<line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/>',
 info:'<circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>',
 doc:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',
 file:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/>',
 box:'<path d="M21 16V8a2 2 0 0 0-1-1.7l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.7l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.3 7 12 12 20.7 7"/><line x1="12" y1="22" x2="12" y2="12"/>',
 scale:'<path d="M12 3v18"/><path d="M5 7h14"/><path d="M5 7l-3 7a3 3 0 0 0 6 0z"/><path d="M19 7l-3 7a3 3 0 0 0 6 0z"/>',
 calc:'<rect x="4" y="2" width="16" height="20" rx="2"/><line x1="8" y1="6" x2="16" y2="6"/><line x1="8" y1="11" x2="8.01" y2="11"/><line x1="12" y1="11" x2="12.01" y2="11"/><line x1="16" y1="11" x2="16.01" y2="11"/><line x1="8" y1="15" x2="8.01" y2="15"/><line x1="12" y1="15" x2="12.01" y2="15"/><line x1="16" y1="15" x2="16.01" y2="15"/>',
 grid:'<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>',
 type:'<polyline points="4 7 4 4 20 4 20 7"/><line x1="9" y1="20" x2="15" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/>',
 coins:'<circle cx="8" cy="8" r="6"/><path d="M18.1 10.4A6 6 0 1 1 10.4 18.1"/><path d="M7 6h1v4"/>',
 news:'<path d="M4 4h13a2 2 0 0 1 2 2v14H6a2 2 0 0 1-2-2z"/><path d="M19 8h2v10a2 2 0 0 1-2 2"/><line x1="8" y1="8" x2="15" y2="8"/><line x1="8" y1="12" x2="15" y2="12"/><line x1="8" y1="16" x2="12" y2="16"/>',
 heart:'<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/>',
 bolt:'<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
 drop:'<path d="M12 2.7s7 7 7 12a7 7 0 0 1-14 0c0-5 7-12 7-12z"/>',
 wrench:'<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.2-.6-.6-2.2z"/>',
 bank:'<path d="M3 21h18M5 21V10M9 21V10M15 21V10M19 21V10M3 10l9-6 9 6z"/>',
 map:'<polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/>',
 percent:'<line x1="19" y1="5" x2="5" y2="19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/>',
 dumbbell:'<path d="M6 5v14M18 5v14M2 9v6M22 9v6M6 12h12"/>',
 bolt2:'<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
 flag:'<path d="M4 22V4M4 4h14l-2 4 2 4H4"/>',
 download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
 clip:'<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/>',
 play:'<polygon points="5 3 19 12 5 21 5 3"/>',
 flame:'<path d="M12 2s5 4 5 9a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 1-8z"/>',
 search:'<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
 trash:'<polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/>'
};
const ic=(n,s)=>`<svg class="ic" width="${s||20}" height="${s||20}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICONS[n]||''}</svg>`;
/* ---------- banque de questions ---------- */
const BANK=[],BYID={},RB=[];
function pushQ(s,t,q,o,a,e,h,arr){
 const id=s+':'+(h53(q)%1e9).toString(36);if(BYID[id])return;
 const x={id,s,t,q,o,a,e:e||'',hd:h?1:0};
 x.sc=q.length+(/TVA|CAF|seuil|déflateur|composés|PGCD|amort|Tous les|intérêts/.test(q)?60:0)+(h?200:0);
 BYID[id]=x;(arr||BANK).push(x);
}
(function build(){
 const fix=t=>String(t).replace(/L'Alliance des États du Sahel/g,"La Confédération des États du Sahel").replace(/Alliance des États du Sahel/g,'Confédération des États du Sahel');
 for(const s of SUBS.map(x=>x.id))(QB[s]||[]).forEach(r=>pushQ(s,themeOf(s,r[0]),fix(r[0]),r[1].map(fix),r[2],fix(r[3]||''),0));
 if(typeof EXTRA!=='undefined')for(const s in EXTRA.q||{})(EXTRA.q[s]||[]).forEach(r=>pushQ(s,'Ajouts',r[0],r[1],r[2],r[3],0));
 NQ.forEach(n=>{const p=h53(n.q)%4,o=n.w.slice(0,3);o.splice(p,0,n.g);pushQ(n.s,n.t,n.q,o,p,n.e,n.h)});
 RQ.forEach(n=>{const p=h53(n.q)%4,o=n.w.slice(0,3);o.splice(p,0,n.g);pushQ('rc',n.k,n.q,o,p,n.e,0,RB)});
})();
function adminQs(){const a=(S.admin&&S.admin.q)||{};for(const s in a)a[s].forEach(r=>pushQ(s,'Ajouts',r[0],r[1],r[2],r[3],0))}
adminQs();
const poolOf=(s,t)=>BANK.filter(x=>x.s==s&&(!t||x.t==t));
const BYS={};SUBS.forEach(x=>BYS[x.id]=BANK.filter(q=>q.s==x.id));
const themesOf=s=>{const m={};(BYS[s]||[]).forEach(q=>m[q.t]=(m[q.t]||0)+1);const order=THEMES[s]||[];return Object.keys(m).sort((a,b)=>{const i=order.indexOf(a),j=order.indexOf(b);return (i<0?99:i)-(j<0?99:j)||a.localeCompare(b)}).map(t=>[t,m[t]])};
/* ---------- accès / essai ---------- */
const hasPass=()=>!!(S.pass&&S.pass.exp>Date.now());
const canFull=s=>hasPass()&&(S.pass.all||(S.pass.subs||[]).includes(s)||(S.pass.bonus||0)>Date.now());
const isAll=()=>hasPass()&&!!S.pass.all;
const recLevel=()=>!hasPass()?0:(S.pass.all||S.pass.rec=='full')?2:(S.pass.rec=='tests'?1:0);
const canFiche=f=>!!(f.free||(hasPass()&&(S.pass.all||(S.pass.fic||[]).includes(f.id))));
const trialEnd=()=>(S.t0||0)+CONFIG.essaiJours*DAY;
const trialOn=()=>Date.now()<trialEnd();
const trialLeft=s=>trialOn()?Math.max(0,CONFIG.gratuitQCM-((S.tqs||{})[s]||0)):0;
const trialAny=()=>trialOn()&&SUBS.some(x=>trialLeft(x.id)>0);
const acct=()=>S.user?S.user.ind.replace('+','')+S.user.tel.replace(/^0+/,''):'';
const wa=t=>'https://wa.me/'+CONFIG.whatsapp+'?text='+encodeURIComponent(t);
/* ---------- statistiques ---------- */
const NOW=()=>Date.now();
const GAP=[0,1,3,7,14,30];
function rec(q,ok){
 const r=S.qs[q.id]||(S.qs[q.id]={n:0,ok:0,b:0,d:0,w:0});
 r.n++;if(ok)r.ok++;
 if(ok){r.b=Math.min(5,r.b+1);r.d=NOW()+GAP[r.b]*DAY;r.w=0}else{r.b=0;r.d=NOW()+DAY*0.5;r.w=1}
 const k=dkey(),d=S.days[k]||(S.days[k]={n:0,ok:0,m:0,done:{}});d.n++;if(ok)d.ok++;
}
const seenN=ids=>ids.filter(q=>S.qs[q.id]).length;
function subStats(s){const l=BYS[s]||[];let n=0,ok=0,seen=0;l.forEach(q=>{const r=S.qs[q.id];if(r){seen++;n+=r.n;ok+=r.ok}});return{seen,n,ok,total:l.length,pct:n?Math.round(100*ok/n):null,cov:l.length?Math.round(100*seen/l.length):0}}
function weakest(){let best=null;SUBS.forEach(x=>{const st=subStats(x.id);if(st.n>=3){if(!best||st.pct<best.pct)best={id:x.id,pct:st.pct,n:st.n,ok:st.ok}}});return best}
function dueList(){const t=NOW();return BANK.filter(q=>{const r=S.qs[q.id];return r&&r.d<=t}).sort((a,b)=>S.qs[b.id].w-S.qs[a.id].w||S.qs[a.id].d-S.qs[b.id].d)}
const totals=()=>{let n=0,ok=0;Object.values(S.days).forEach(d=>{n+=d.n;ok+=d.ok});return{n,ok,pct:n?Math.round(100*ok/n):0}};
function streak(){let c=0,t=NOW();if(!(S.days[dkey(t)]||{}).n)t-=DAY;while((S.days[dkey(t)]||{}).n>0){c++;t-=DAY}return c}
function weekDays(){const d=new Date();const wd=(d.getDay()+6)%7;const mon=NOW()-wd*DAY;return ['L','M','M','J','V','S','D'].map((l,i)=>{const t=mon+i*DAY,k=dkey(t);return{l,on:((S.days[k]||{}).n||0)>0,today:i==wd}})}
/* ---------- constructeurs de séries ---------- */
function pickNew(list,n){
 const un=shuf(list.filter(q=>!S.qs[q.id])),wr=shuf(list.filter(q=>S.qs[q.id]&&S.qs[q.id].w)),rest=shuf(list.filter(q=>S.qs[q.id]&&!S.qs[q.id].w));
 return un.concat(wr,rest).slice(0,n);
}
function mixPick(weights,n,pool){
 const out=[],used=new Set();
 const ids=Object.keys(weights);
 ids.forEach(s=>{const k=Math.max(1,Math.round(weights[s]*n)),l=pickNew(pool?pool.filter(q=>q.s==s):BYS[s]||[],k);l.forEach(q=>{if(!used.has(q.id)){used.add(q.id);out.push(q)}})});
 if(out.length<n){const rest=shuf(Object.values(BYID).filter(q=>weights[q.s]&&!used.has(q.id)));rest.slice(0,n-out.length).forEach(q=>out.push(q))}
 return shuf(out).slice(0,n);
}
const targetConc=()=>CONC[(S.prof&&S.prof.main)||'au']||CONC.au;
