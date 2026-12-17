const $=s=>document.querySelector(s);let L;try{L=localStorage;L.getItem('cp')}catch(e){L={}}
let S=JSON.parse(L.cp||'{}'),tab='home',sel=[],Q=null,ob=[],mode='train',am='signup',QT=null,NT=null,tmp=[];
const save=()=>{try{L.cp=JSON.stringify(S)}catch(e){}},DAY=864e5,SEC=15;
if(!S.t0){S.t0=Date.now();save()}
if(S.pass&&!('all' in S.pass)){S.pass.all=true;save()}
if(typeof EXTRA!='undefined')for(const id in EXTRA.q||{})if(QB[id])QB[id].push(...EXTRA.q[id]);
const hasPass=()=>S.pass&&S.pass.exp>Date.now(),trial=()=>Date.now()<S.t0+CONFIG.essaiJours*DAY;
const bank=id=>QB[id].concat((S.admin&&S.admin.q&&S.admin.q[id])||[]);
const canFull=id=>hasPass()&&(S.pass.all||(S.pass.subs||[]).includes(id)||(S.pass.bonus||0)>Date.now());
const lim=id=>canFull(id)?bank(id).length:trial()?Math.min(CONFIG.gratuitQCM,bank(id).length):0;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const shuf=a=>a.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
const fmt=n=>n.toLocaleString('fr-FR').replace(/[\u202f\u00a0]/g,' '),sname=id=>SUBJECTS.find(s=>s.id==id).n;
const dt=t=>new Date(t).toLocaleDateString('fr-FR'),mmss=l=>Math.floor(l/60)+':'+String(l%60).padStart(2,'0');
const annonces=()=>{const k=new Set(),all=[...((S.admin&&S.admin.a)||[]).slice().reverse(),...((typeof EXTRA!='undefined'&&EXTRA.a)||[]).slice().reverse(),...ANNONCES];return all.filter(a=>!k.has(a[0])&&k.add(a[0]))},aKeys=()=>annonces().map(a=>a[0]);
const acct=()=>S.user.ind.replace('+','')+S.user.tel.replace(/^0+/,'');
const wa=t=>'https://wa.me/'+CONFIG.whatsapp+'?text='+encodeURIComponent(t);
const stopQ=()=>{clearInterval(QT);clearTimeout(NT)};
function modal(h){$('#m').innerHTML='<div class="box">'+h+'</div>';$('#m').classList.add('show')}
function closeM(){$('#m').classList.remove('show')}
function go(t){stopQ();Q=null;tab=t;render()}
function lock(msg){modal(`<h3>🔒 Contenu verrouillé</h3><p>${msg||'Débloquez un pass pour accéder à ce contenu.'}</p><button class="b pri" onclick="closeM();go('pass')">Voir les pass</button><button class="b ghost" onclick="closeM()">Plus tard</button>`)}
function gate(){return `<div class="card"><h3>🔒 Inscription requise</h3><p>Créez un compte gratuit pour accéder à cette partie.</p><button class="b pri" onclick="S.guest=false;save();render()">Créer mon compte</button></div>`}

function render(){
 const A=$('#app');
 if(!S.user&&!S.guest)return auth(A);
 if(S.user&&!S.cible)return onboard(A);
 const v=(!S.user&&tab!='train')?gate():{home,train,fiches,pass,settings}[tab]();
 A.innerHTML=`<header><b>${CONFIG.appName}</b><span ${!S.user?'onclick="S.guest=false;save();render()"':''}>${!S.user?'Invité · S\'inscrire':hasPass()?'⭐ Pass actif':trial()?'Essai gratuit':'Essai terminé'}</span></header><main>${v}</main>
 <nav>${[['home','🏠','Accueil'],['train','🎯',"S'entraîner"],['fiches','📘','Fiches'],['pass','⭐','Pass'],['settings','⚙️','Paramètres']].map(t=>`<button class="${tab==t[0]?'on':''}" onclick="go('${t[0]}')"><i>${t[1]}</i>${t[2]}</button>`).join('')}</nav>`;
}
/* ---------- Inscription / connexion ---------- */
function auth(A){
 A.innerHTML=`<div class="auth"><img src="icon.svg" width="84"><h1>${CONFIG.appName}</h1><div class="seg"><button class="${am=='signup'?'on':''}" onclick="am='signup';render()">Inscription</button><button class="${am=='login'?'on':''}" onclick="am='login';render()">Connexion</button></div>
 ${am=='signup'?`<input id="nom" placeholder="Nom"><input id="pre" placeholder="Prénom"><input id="em" type="email" placeholder="Email">
 <select id="pays" onchange="$('#ind').textContent=CONFIG.pays[this.selectedIndex][1]">${CONFIG.pays.map(p=>`<option>${p[0]}</option>`).join('')}</select>
 <div class="tel"><span id="ind">${CONFIG.pays[0][1]}</span><input id="tel" type="tel" placeholder="Numéro de téléphone"></div><button class="b pri" onclick="signup()">Créer mon compte</button>`
 :`<input id="em" type="email" placeholder="Email"><input id="tel" type="tel" placeholder="Numéro de téléphone (sans indicatif)"><button class="b pri" onclick="login()">Me connecter</button>`}
 <button class="b ghost" onclick="S.guest=true;tab='train';save();render()">Essayer les ${CONFIG.gratuitQCM} QCM par matière</button><p class="mut">Sans compte, seuls ${CONFIG.gratuitQCM} QCM par matière sont disponibles.</p></div>`;
}
function signup(){
 const g=i=>$('#'+i).value.trim(),i=$('#pays').selectedIndex,em=g('em').toLowerCase();
 if(!g('nom')||!g('pre')||!/^\S+@\S+\.\S+$/.test(em)||g('tel').replace(/\D/g,'').length<8)return alert('Remplissez tous les champs correctement (email valide, numéro complet).');
 if(L['cp_'+em])return alert('Ce compte existe déjà : utilisez Connexion.');
 S.user={nom:g('nom'),pre:g('pre'),em,pays:CONFIG.pays[i][0],ind:CONFIG.pays[i][1],tel:g('tel').replace(/\D/g,'')};S.guest=false;tab='home';save();render();cnt(true);
 modal(`<h3>✅ Compte créé</h3><p>Confirmez votre inscription sur WhatsApp : <b>les ${CONFIG.gratuits} premiers inscrits ont l'accès complet gratuit.</b></p><a class="b wa" target="_blank" href="${wa('Inscription ConcoursPro. Nom : '+S.user.pre+' '+S.user.nom+'. Pays : '+S.user.pays+'. Réf. compte : '+acct())}">Confirmer sur WhatsApp</a><button class="b ghost" onclick="closeM()">Plus tard</button>`);
}
function login(){
 const em=$('#em').value.trim().toLowerCase(),t=$('#tel').value.replace(/\D/g,'').replace(/^0+/,''),sn=L['cp_'+em];
 if(!sn)return alert('Aucun compte trouvé avec cet email sur cet appareil.');
 const d=JSON.parse(sn);if(d.user.tel.replace(/^0+/,'')!==t)return alert('Numéro incorrect.');
 S=d;S.t0=Math.min(S.t0||Date.now(),Date.now());tab='home';save();render();if(!S.counted)cnt(true);
}
function logout(){modal(`<h3>Se déconnecter ?</h3><p>Vos données restent sur cet appareil. Reconnectez-vous avec votre email et votre numéro.</p><button class="b pri" onclick="doLogout()">Oui, me déconnecter</button><button class="b ghost" onclick="closeM()">Annuler</button>`)}
function doLogout(){stopQ();Q=null;L['cp_'+S.user.em]=JSON.stringify(S);S={t0:S.t0};am='login';tab='home';save();closeM();render()}
function onboard(A){
 const cats=Object.keys(CIBLES),opts=ob.length==0?cats:ob.length==1?Object.keys(CIBLES[ob[0]]):CIBLES[ob[0]][ob[1]];
 const t=['Quelle catégorie de concours ?','Quel type de concours ?','Quel poste visez-vous ?'][ob.length];
 A.innerHTML=`<div class="auth"><h2>${t}</h2>${ob.length?`<button class="b ghost" onclick="ob.pop();render()">← Retour</button>`:''}${opts.map(o=>`<button class="b opt" onclick="pick(this.dataset.o)" data-o="${esc(o)}">${esc(o)}</button>`).join('')}</div>`;
}
function pick(o){ob.push(o);if(ob.length==3){S.cible={cat:ob[0],type:ob[1],poste:ob[2]};save();ob=[]}render()}
/* ---------- Accueil ---------- */
const cardA=a=>`<div class="card"><b>${esc(a[0])}</b><br><small>${esc(a[1]||'')}</small>${a[2]?`<br><a href="${esc(a[2])}" target="_blank">Ouvrir le lien ↗</a>`:''}</div>`;
function home(){
 const days=Math.max(0,Math.ceil((S.t0+CONFIG.essaiJours*DAY-Date.now())/DAY));
 return `<h2>Bonjour ${esc(S.user.pre)} 👋</h2><div class="card hero"><small>Votre objectif</small><b>${esc(S.cible.poste)}</b><small>${esc(S.cible.type)} · ${esc(S.cible.cat)}</small></div>
 <div class="card">${hasPass()?`⭐ Pass actif jusqu'au ${dt(S.pass.exp)}`:trial()?`🎁 Essai gratuit : ${CONFIG.gratuitQCM} QCM par matière, encore ${days} jour(s).`:'⏰ Essai terminé. Débloquez un pass pour continuer.'}</div>
 <div class="card"><b>${S.done||0}</b> questions répondues · <b>${S.ok||0}</b> bonnes réponses</div>
 <h3>📢 Concours disponibles</h3>${annonces().slice(0,3).map(cardA).join('')}<button class="b ghost" onclick="concours()">Voir tous les concours</button><button class="b pri" onclick="go('train')">Commencer à s'entraîner</button>`;
}
/* ---------- S'entraîner ---------- */
function train(){
 if(Q)return quiz();
 return `${!S.user?`<div class="card">👋 Mode invité : ${CONFIG.gratuitQCM} QCM par matière. <b onclick="S.guest=false;save();render()" style="text-decoration:underline">Créer mon compte</b></div>`:''}<div class="seg"><button class="${mode=='train'?'on':''}" onclick="mode='train';render()">Entraînement</button><button class="${mode=='exam'?'on':''}" onclick="mode='exam';render()">📝 Examen blanc</button></div>
 <p class="mut">${mode=='exam'?`${CONFIG.serie} questions, ${CONFIG.serie} minutes, correction à la fin, puis les ${CONFIG.serie} suivantes jusqu'à la fin de la banque.`:`Séries de ${CONFIG.serie} questions : 15 secondes par question, explication après chaque réponse, puis les ${CONFIG.serie} suivantes jusqu'à la fin, sans répétition.`}</p>
 <div class="grid">${SUBJECTS.map(s=>{const n=lim(s.id),p=((S[mode=='exam'?'seenE':'seen']||{})[s.id]||[]).length;return `<div class="sub ${sel.includes(s.id)?'on':''}${n?'':' lk'}" role="button" style="background-color:${s.c}" onclick="tog('${s.id}')"><span class="ck">${sel.includes(s.id)?'✓':''}</span><span class="ic">${s.i}</span><b>${s.n}</b><small>${n?fmt(Math.min(p,n))+' / '+fmt(n)+(canFull(s.id)?' QCM':' (gratuits)'):'🔒 Verrouillé'}</small><button class="go" onclick="event.stopPropagation();start('${s.id}',${mode=='exam'})">▶ Lancer</button></div>`}).join('')}</div>
 <div class="bar"><button class="b ghost" onclick="sel=sel.length==SUBJECTS.length?[]:SUBJECTS.map(s=>s.id);render()">Tout cocher</button><button class="b pri" ${sel.length||mode=='exam'?'':'disabled'} onclick="start(null,${mode=='exam'})">${mode=='exam'?'Lancer l\'examen':'Commencer'} (${sel.length})</button></div>`;
}
function tog(id){sel=sel.includes(id)?sel.filter(x=>x!=id):[...sel,id];render()}
function start(only,exam){
 if(only)sel=[only];
 const K=exam?'seenE':'seen',ids=sel.length?sel:SUBJECTS.map(x=>x.id),N=CONFIG.serie;let blocked=0;
 S[K]=S[K]||{};
 const info=ids.map(id=>{const n=lim(id);if(!n){blocked++;return null}const sn=new Set(S[K][id]||[]),idx=[];for(let i=0;i<n;i++)if(!sn.has(i))idx.push(i);return{id,n,idx}}).filter(Boolean);
 if(info.length&&info.every(x=>!x.idx.length)&&info.some(x=>canFull(x.id)))info.forEach(x=>{if(canFull(x.id)){S[K][x.id]=[];x.idx=[...Array(x.n).keys()]}});
 const pool=[];info.forEach(x=>{const b=bank(x.id);shuf(x.idx).slice(0,N).forEach(i=>pool.push({s:x.id,i,q:b[i][0],o:b[i][1],a:b[i][2],e:b[i][3]}))});
 if(!pool.length)return lock(blocked==ids.length?"Cette matière n'est pas disponible avec votre accès actuel (essai terminé ou matière non incluse dans votre pass).":"Vous avez terminé tous les QCM gratuits de cette matière. Débloquez un pass pour continuer.");
 save();stopQ();
 Q={list:shuf(pool).slice(0,N),i:0,sc:0,ans:null,exam:!!exam,left:SEC,wr:[],end:Date.now()+N*60e3,K,ids};
 render();tick();
}
function tick(){clearInterval(QT);QT=setInterval(()=>{if(!Q)return clearInterval(QT);const e=$('#tm');
 if(Q.exam){const l=Math.max(0,Math.ceil((Q.end-Date.now())/1e3));if(e)e.textContent=mmss(l);if(!l){clearInterval(QT);Q.i=Q.list.length;render()}}
 else if(Q.ans==null){Q.left--;if(e)e.textContent=Q.left+'s';const b=$('#pb');if(b)b.style.width=100*Q.left/SEC+'%';if(Q.left<=0)answer(-1)}},1000)}
function quiz(){
 if(Q.i>=Q.list.length)return endView();
 const q=Q.list[Q.i],s=SUBJECTS.find(x=>x.id==q.s),rev=Q.ans!=null&&!Q.exam;
 return `<div class="qh"><span style="background:${s.c}">${Q.exam?'Examen':s.n}</span><b>${Q.i+1}/${Q.list.length}</b><span class="tm" id="tm">${Q.exam?mmss(Math.max(0,Math.ceil((Q.end-Date.now())/1e3))):Q.left+'s'}</span></div>
 <div class="prog"><i id="pb" style="width:${Q.exam?100*Q.i/Q.list.length:100*Q.left/SEC}%"></i></div><h3 class="qt">${esc(q.q)}</h3>
 ${q.o.map((o,k)=>`<button class="b opt ${rev?(k==q.a?'good':k==Q.ans?'bad':''):(Q.exam&&Q.ans==k?'pick':'')}" ${Q.ans!=null?'disabled':''} onclick="answer(${k})">${'ABCD'[k]}. ${esc(o)}</button>`).join('')}
 ${rev?`<div class="exp"><b>${Q.ans==q.a?'✅ Bonne réponse':Q.ans<0?'⏱ Temps écoulé':'❌ Mauvaise réponse'}</b><br>Réponse : ${'ABCD'[q.a]}. ${esc(q.o[q.a])}<br>${esc(q.e||'')}</div><button class="b pri" onclick="next()">Suivant →</button>`:''}
 <button class="b ghost" onclick="stopQ();Q=null;render()">Quitter</button>`;
}
function answer(k){
 if(!Q||Q.ans!=null)return;const q=Q.list[Q.i];Q.ans=k;clearTimeout(NT);S.done=(S.done||0)+1;
 if(k==q.a){Q.sc++;S.ok=(S.ok||0)+1}else{Q.wr.push({q,k});if(!Q.exam&&navigator.vibrate)navigator.vibrate([250,100,250])}
 {const sn=S[Q.K]=S[Q.K]||{};(sn[q.s]=sn[q.s]||[]).push(q.i)}
 save();render();NT=setTimeout(next,Q.exam?300:5000);
}
function next(){clearTimeout(NT);if(!Q)return;Q.i++;Q.ans=null;Q.left=SEC;if(Q.i>=Q.list.length)clearInterval(QT);render()}
function endView(){
 const n=Q.list.length,p=Math.round(100*Q.sc/n),tot=Q.ids.reduce((t,id)=>t+lim(id),0),fait=Q.ids.reduce((t,id)=>t+Math.min(lim(id),((S[Q.K]||{})[id]||[]).length),0),reste=Math.max(0,tot-fait);
 return `<div class="card end"><h2>${p>=70?'🎉 Excellent':p>=50?'👍 Bien':'💪 Continuez'}</h2><div class="score">${Q.exam?(Q.sc/n*20).toFixed(1).replace('.',',')+'/20':Q.sc+'/'+n}</div><p>${p} % de bonnes réponses</p></div>
 <div class="card"><div class="sess"><span>Progression</span><b>${fmt(fait)} / ${fmt(tot)}</b></div><div class="pg"><i style="width:${tot?Math.min(100,100*fait/tot):0}%"></i></div><small>${reste?`Il reste ${fmt(reste)} question(s).`:'🏁 Bravo, vous avez tout terminé !'}</small></div>
 <button class="b redo" onclick="start(null,${Q.exam})">▶ ${reste?CONFIG.serie+' questions suivantes':'Recommencer depuis le début'}</button><button class="b chg" onclick="Q=null;render()">📚 Changer de domaine</button>
 ${Q.wr.length?`<h3>À revoir</h3>${Q.wr.slice(0,25).map(w=>`<div class="card"><b>${esc(w.q.q)}</b><br>✅ ${esc(w.q.o[w.q.a])}<br><small>${esc(w.q.e||'')}</small></div>`).join('')}`:''}`;
}
/* ---------- Fiches ---------- */
function fiches(){return `<h2>Fiches de conseils</h2>${FICHES.map((f,i)=>`<div class="card fi" onclick="fiche(${i})"><b>${f[0]}</b><span>${hasPass()||i<2?'Lire':'🔒'}</span></div>`).join('')}`}
function fiche(i){if(!hasPass()&&i>=2)return lock("Les fiches complètes sont réservées aux abonnés.");modal(`<h3>${FICHES[i][0]}</h3><p>${FICHES[i][1]}</p><button class="b pri" onclick="closeM()">Fermer</button>`)}
/* ---------- Pass ---------- */
function pass(){
 const p=S.pass,pl=p&&CONFIG.plans.find(x=>x.id==p.id);
 return `<h2>Choisissez votre pass</h2>${hasPass()?`<div class="card">⭐ <b>${pl?pl.nom:'Accès gratuit complet'}</b> jusqu'au ${dt(p.exp)}<br><small>${p.all?'Toutes les matières':'Matières : '+((p.subs||[]).map(sname).join(', ')||'à choisir')}${p.bonus>Date.now()?` · Toutes les matières jusqu'au ${dt(p.bonus)}`:''}</small>${!p.all&&(p.subs||[]).length<p.n?`<button class="b pri sm" onclick="chooseSubs()">Choisir mes matières</button>`:''}</div>`:''}
 ${S.pending&&!hasPass()?`<div class="card">⏳ Paiement signalé. <b onclick="codeAsk()" style="text-decoration:underline">Entrer mon code</b></div>`:''}
 ${CONFIG.plans.map(p=>`<div class="card plan"><div><b>${p.nom}</b><small>${p.d}</small></div><div><b>${fmt(p.prix)} F</b><button class="b pri sm" onclick="buy('${p.id}')">Choisir</button></div></div>`).join('')}
 <button class="b ghost" onclick="vipAsk()">🎁 J'ai un code accès gratuit</button>`;
}
function buy(id){
 const p=CONFIG.plans.find(x=>x.id==id);
 modal(`<h3>Payer : ${p.nom}</h3><p>${p.d}<br>Montant : <b>${fmt(p.prix)} F CFA</b> par Orange Money</p>
 <ol class="st"><li>Ouvrez Orange Money (Max it ou menu USSD).</li><li>Envoyez <b>${fmt(p.prix)} F</b> au <b>${CONFIG.receveur}</b>.</li><li>Notez l'<b>ID de transaction</b> reçu par SMS.</li><li>Saisissez-le ci-dessous.</li></ol>
 <label>Pays</label><input value="${esc(S.user.pays)}" readonly><label>Numéro qui paie</label><div class="tel"><span>${S.user.ind}</span><input id="pt" type="tel" value="${S.user.tel}"></div>
 <label>ID de transaction Orange Money</label><input id="tx" placeholder="ID reçu par SMS"><button class="b pri" onclick="paid('${id}')">J'ai payé</button><button class="b ghost" onclick="closeM()">Annuler</button>`);
}
function paid(id){
 const tx=$('#tx').value.trim(),n=$('#pt').value.replace(/\D/g,'');
 if(!/^[A-Za-z0-9.\-_]{6,}$/.test(tx)||n.length<8)return alert("Entrez le numéro qui a payé et l'ID de transaction reçu par SMS.");
 S.pending={id,tx,n};save();codeAsk();
}
function codeAsk(){
 if(!S.pending)return alert("Choisissez d'abord un pass et payez.");
 const p=CONFIG.plans.find(x=>x.id==S.pending.id),m=`Bonjour, j'ai payé le ${p.nom} (${fmt(p.prix)} F) par Orange Money. ID transaction : ${S.pending.tx}. Numéro payeur : ${S.user.ind}${S.pending.n}. Réf. compte : ${acct()}. Nom : ${S.user.pre} ${S.user.nom}.`;
 modal(`<h3>🔑 Code de déblocage</h3><p>Votre code est créé après vérification de votre paiement. Demandez-le sur WhatsApp. Il ne sert qu'une fois.<br><small>Pass choisi : <b>${p.nom}</b> · Réf. compte : <b>${acct()}</b></small></p>
 <a class="b wa" target="_blank" href="${wa(m)}">Demander mon code sur WhatsApp</a><input id="cd" maxlength="6" placeholder="Code : 3 lettres + 1 chiffre"><button class="b pri" onclick="unlock()">Débloquer mon pass</button>`);
}
function unlock(){
 const c=$('#cd').value.replace(/\s/g,'').toUpperCase();S.used=S.used||[];
 if(!S.pending)return alert("Effectuez d'abord le paiement.");
 if(!/^[A-Z]{3}\d$/.test(c))return alert('Format invalide : 3 lettres + 1 chiffre.');
 if(S.used.includes(c))return alert('Ce code a déjà été utilisé.');
 const p=CONFIG.plans.find(x=>mkCode(acct(),x.id)===c);
 if(!p)return alert('Code invalide pour ce compte (Réf. '+acct()+'). Vérifiez que le générateur a bien cette référence.');
 S.used.push(c);
 S.pass={id:p.id,exp:Date.now()+365*DAY,all:p.n>=9,subs:[],n:p.n,bonus:p.bonus?Date.now()+p.bonus*DAY:0};S.pending=null;save();
 if(S.pass.all)modal(`<h3>✅ Pass activé</h3><p>${p.nom} actif jusqu'au ${dt(S.pass.exp)}.</p><button class="b pri" onclick="closeM();go('home')">Continuer</button>`);else chooseSubs();
}
function chooseSubs(){tmp=[];csView()}
function csView(){const n=S.pass.n;modal(`<h3>Choisissez ${n} matière${n>1?'s':''}</h3><p class="mut">Choix définitif pendant 12 mois. Sélectionnées : ${tmp.length}/${n}</p><div class="grid">${SUBJECTS.map(s=>`<div class="sub ${tmp.includes(s.id)?'on':''}" style="background-color:${s.c};min-height:84px" onclick="csTog('${s.id}')"><span class="ck">${tmp.includes(s.id)?'✓':''}</span><span class="ic">${s.i}</span><b>${s.n}</b></div>`).join('')}</div><button class="b pri" onclick="csOk()">Valider</button>`)}
function csTog(id){tmp=tmp.includes(id)?tmp.filter(x=>x!=id):tmp.length<S.pass.n?[...tmp,id]:tmp;csView()}
function csOk(){if(tmp.length!=S.pass.n)return alert('Choisissez exactement '+S.pass.n+' matière(s).');S.pass.subs=[...tmp];save();closeM();go('train')}
function vipAsk(){modal(`<h3>🎁 Code accès gratuit</h3><p>Réservé aux ${CONFIG.gratuits} premiers inscrits.</p><input id="cv" maxlength="6" placeholder="Code : 3 lettres + 1 chiffre"><button class="b pri" onclick="vipGo()">Valider</button>`)}
function vipGo(){
 const c=$('#cv').value.replace(/\s/g,'').toUpperCase();S.used=S.used||[];
 if(S.used.includes(c)||c!==mkCode(acct(),'vip'))return alert('Code invalide ou déjà utilisé.');
 S.used.push(c);S.pass={id:'vip',exp:Date.now()+3650*DAY,all:true,subs:[],n:9,bonus:0};save();closeM();go('home');
}
/* ---------- Paramètres ---------- */
function settings(){
 const row=(f,t,r)=>`<div class="card fi" onclick="${f}"><b>${t}</b><span>${r}</span></div>`;
 return `<h2>Paramètres</h2>${row('notif()','🔔 Notifications','Notification' in window&&Notification.permission=='granted'?'Activées':'Activer')}${row('compte()','👤 Compte','Voir')}${row('concours()','📢 Concours ouverts','Voir')}${row('partage()',"📤 Partager l'application",'Partager')}${row('cibleReset()','🎯 Changer ma cible','Modifier')}${row('adminAsk()','➕ Ajouter des questions','Admin')}
 <a class="card fi" target="_blank" href="https://wa.me/${CONFIG.whatsapp}"><b>💬 Aide / WhatsApp</b><span>Écrire</span></a>${row('logout()','🚪 Se déconnecter','')}`;
}
function notif(){
 if(!('Notification' in window))return alert('Notifications non supportées sur ce navigateur.');
 if(Notification.permission=='denied')return alert('Les notifications sont bloquées. Autorisez-les pour ce site dans les réglages du navigateur.');
 Notification.requestPermission().then(r=>{if(r=='granted'){psync();navigator.serviceWorker&&navigator.serviceWorker.ready.then(g=>g.showNotification(CONFIG.appName,{body:"✅ Vous serez prévenu dès qu'un nouveau concours est publié.",icon:'logo-192.png'}))}render()});
}
/* ---------- Nouveaux concours : alerte + notification ---------- */
async function metaSave(){try{await (await caches.open('cp-meta')).put('known',new Response(JSON.stringify(aKeys())))}catch(e){}}
function psync(){try{if('Notification' in window&&Notification.permission=='granted'&&navigator.serviceWorker)navigator.serviceWorker.ready.then(r=>r.periodicSync&&r.periodicSync.register('annonces',{minInterval:12*36e5})).catch(()=>{})}catch(e){}}
function checkNew(){
 const ks=aKeys();
 if(!S.seenA){S.seenA=ks;save();metaSave();return}
 const nw=annonces().filter(a=>!S.seenA.includes(a[0]));
 S.seenA=ks;save();metaSave();if(!nw.length)return;
 modal(`<h3>🔔 ${nw.length>1?'Nouveaux concours':'Nouveau concours'}</h3>${nw.map(a=>cardA(a).replace('<b>','<span class=\"nw\">NOUVEAU</span><b>')).join('')}<button class="b pri" onclick="closeM()">OK</button>`);
 try{if('Notification' in window&&Notification.permission=='granted')navigator.serviceWorker.ready.then(r=>r.showNotification('🔔 Nouveau concours',{body:nw.map(a=>a[0]).join(' • '),icon:'logo-192.png',badge:'logo-192.png',tag:'concours'}))}catch(e){}
}
/* ---------- Compteur d'inscrits ---------- */
let cntBusy=false;
async function cnt(up){
 const C=CONFIG.compteur;if(!C||cntBusy||(up&&S.counted))return;cntBusy=true;
 try{const r=await fetch('https://api.counterapi.dev/v1/'+C.ns+'/'+C.nom+(up?'/up':''),{cache:'no-store'}),j=await r.json(),n=+(j.count!=null?j.count:j.value);
  if(isFinite(n)){S.nbIns=n+(C.base||0);if(up)S.counted=true;save();if(tab=='home'&&!Q&&S.user&&S.cible)render()}}catch(e){}
 cntBusy=false;
}
function cntInner(){
 const C=CONFIG.compteur||{},n=S.nbIns!=null?S.nbIns:(C.base||0),r=CONFIG.gratuits-n;
 return `<big>👥 ${fmt(n)}</big><div><b>inscrits</b> au total<br><small>${r>0?`🎁 Accès gratuit : encore ${r} place(s) sur ${CONFIG.gratuits}`:`🎁 Les ${CONFIG.gratuits} places gratuites sont prises`}<br>Visible uniquement par l'admin</small></div>`;
}
function compte(){const u=S.user;modal(`<h3>Mon compte</h3><p>${esc(u.pre)} ${esc(u.nom)}<br>${esc(u.em)}<br>${esc(u.pays)} · ${u.ind} ${u.tel}</p><button class="b pri" onclick="closeM()">Fermer</button>`)}
function concours(){modal(`<h3>📢 Concours disponibles</h3>${annonces().map(cardA).join('')}<button class="b pri" onclick="closeM()">Fermer</button>`)}
function cibleReset(){S.cible=null;save();render()}
function partage(){
 const u=location.href.split('#')[0],t=encodeURIComponent('Prépare tes concours avec '+CONFIG.appName+' : '),e=encodeURIComponent(u);
 if(navigator.share)navigator.share({title:CONFIG.appName,text:'Prépare tes concours !',url:u}).catch(()=>{});
 else modal(`<h3>Partager</h3><a class="b wa" target="_blank" href="https://wa.me/?text=${t}${e}">WhatsApp</a><a class="b tg" target="_blank" href="https://t.me/share/url?url=${e}&text=${t}">Telegram</a><a class="b fb" target="_blank" href="https://www.facebook.com/sharer/sharer.php?u=${e}">Facebook</a><button class="b ghost" onclick="navigator.clipboard.writeText('${u}');closeM()">Copier le lien</button>`);
}
/* ---------- Admin : ajouter des questions / annonces ---------- */
function adminAsk(){modal(`<h3>➕ Espace admin</h3><input id="ap" type="password" placeholder="Code admin"><button class="b pri" onclick="$('#ap').value==CONFIG.adminPin?adminPanel():alert('Code incorrect')">Entrer</button>`)}
function adminPanel(){
 S.admin=S.admin||{q:{},a:[]};const nq=Object.values(S.admin.q).reduce((a,b)=>a+b.length,0);
 modal(`<div class="card cnt" id="adc">${cntInner()}</div><h3>➕ Ajouter une question</h3><select id="aq">${SUBJECTS.map(s=>`<option value="${s.id}">${s.n}</option>`).join('')}</select><textarea id="aqq" rows="2" placeholder="Question"></textarea>
 ${[0,1,2,3].map(i=>`<input id="ao${i}" placeholder="Choix ${'ABCD'[i]}">`).join('')}<select id="aok"><option value="0">Bonne réponse : A</option><option value="1">Bonne réponse : B</option><option value="2">Bonne réponse : C</option><option value="3">Bonne réponse : D</option></select>
 <textarea id="aqe" rows="3" placeholder="Explication de la réponse"></textarea><button class="b pri" onclick="addQ()">Ajouter la question</button>
 <h3>📢 Ajouter un concours</h3><input id="at" placeholder="Titre"><input id="ad" placeholder="Description / date limite"><input id="al" placeholder="Lien (facultatif)"><button class="b pri" onclick="addA()">Ajouter le concours</button>
 <p class="mut">${nq} question(s) et ${S.admin.a.length} concours ajoutés sur cet appareil.</p><button class="b chg" onclick="exportX()">📤 Exporter pour tous les utilisateurs</button><button class="b ghost" onclick="S.admin={q:{},a:[]};save();closeM()">Vider mes ajouts locaux</button><button class="b ghost" onclick="closeM()">Fermer</button>`);
 cnt(false).then(()=>{const e=$('#adc');if(e)e.innerHTML=cntInner()});
}
function addQ(){
 const v=i=>$('#'+i).value.trim(),o=[0,1,2,3].map(i=>v('ao'+i));
 if(!v('aqq')||o.some(x=>!x)||new Set(o).size<4||!v('aqe'))return alert('Remplissez la question, les 4 choix (différents) et l\'explication.');
 const id=v('aq');(S.admin.q[id]=S.admin.q[id]||[]).push([v('aqq'),o,+v('aok'),v('aqe')]);save();adminPanel();alert('Question ajoutée à '+sname(id));
}
function addA(){if(!$('#at').value.trim())return alert('Titre requis.');S.admin.a.push([$('#at').value.trim(),$('#ad').value.trim(),$('#al').value.trim()]);S.seenA=aKeys();save();adminPanel();alert('Concours ajouté')}
function exportX(){
 const E=typeof EXTRA!='undefined'?EXTRA:{q:{},a:[]},q={};
 SUBJECTS.forEach(s=>{const l=(E.q[s.id]||[]).concat(S.admin.q[s.id]||[]);if(l.length)q[s.id]=l});
 const t='const EXTRA='+JSON.stringify({q,a:(E.a||[]).concat(S.admin.a)})+';';
 modal(`<h3>Exporter</h3><p>Copiez ce texte et remplacez tout le contenu du fichier <b>extra.js</b> sur GitHub (Commit). Tous les utilisateurs recevront vos ajouts. Ensuite, touchez « Vider mes ajouts locaux ».</p><textarea id="ex" rows="8">${esc(t)}</textarea><button class="b pri" onclick="$('#ex').select();navigator.clipboard&&navigator.clipboard.writeText($('#ex').value);alert('Copié')">Copier</button><button class="b ghost" onclick="adminPanel()">Retour</button>`);
}
try{if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js')}catch(e){}
const QUOTES=[["🎯","Le succès appartient à ceux qui se préparent dès aujourd'hui.","#0a5c36"],["💪","Chaque question travaillée te rapproche de ta réussite.","#1565c0"],["🚀","Ne rêve pas ton avenir : prépare-le.","#6a1b9a"],["🔥","La discipline d'aujourd'hui est la victoire de demain.","#e65100"],["🏆","Tu peux le faire. Ton concours t'attend : donne le meilleur de toi !","#ad1457"]];
function splash(done){
 const el=$('#splash');let i=0,T;
 const end=()=>{clearTimeout(T);el.remove();done()};
 window.skipSplash=end;
 const show=()=>{const q=QUOTES[i];el.style.background=q[2];
  el.innerHTML=`<div class="lg">${CONFIG.appName.toUpperCase()}</div><div class="em">${q[0]}</div><div class="ql">${q[1]}</div><div class="dots">${QUOTES.map((_,k)=>`<i class="${k<i?'dn':k==i?'on':''}"><b></b></i>`).join('')}</div>${CONFIG.splashPasser?'<button class="sk" onclick="skipSplash()">Passer ›</button>':''}`;
  i++;T=setTimeout(i<QUOTES.length?show:end,2000)};
 show();
}
render();
cnt(!!(S.user&&!S.counted));
splash(()=>{checkNew();psync()});
