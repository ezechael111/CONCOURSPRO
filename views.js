/* ConcoursPro v2 – vues */
let ROUTE='home',STACK=[],QZ=null,OB={step:0,d:{}},AM='signup',SEL={};
const TABS=['home','train','rec','fiches','pass','plus'];
const TABMAP={home:'home',train:'train',subject:'train',rec:'rec',soc:'rec',met:'rec',tst:'rec',entr:'rec',dos:'rec',art:'rec',fiches:'fiches',fiche:'fiches',pass:'pass',activate:'pass'};
function go(r){if(ROUTE!=r)STACK.push(ROUTE);ROUTE=r;render();scrollTo(0,0)}
function back(){ROUTE=STACK.pop()||'home';render();scrollTo(0,0)}
function tab(r){STACK=[];ROUTE=r;render();scrollTo(0,0)}
const row=(i,t,d,f,x,cls)=>`<div class="row ${cls||''}" role="button" onclick="${f}"><span class="ri">${ic(i,20)}</span><div class="rt"><b>${t}</b>${d?`<small>${d}</small>`:''}</div>${x==null?ic('right',18):x}</div>`;
const chipPass=()=>`<span class="chip pass">${ic('lock',12)} Pass</span>`;
const chipFree=t=>`<span class="chip free">${t}</span>`;
const sec=t=>`<h4 class="sec">${t}</h4>`;
const head=(t,sub)=>`<div class="top"><button class="bk" onclick="back()">${ic('left',22)}</button><b>${t}</b></div>`;
function gre(){const h=new Date().getHours();return h<18?'Bonjour':'Bonsoir'}
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const profLine=()=>{const p=S.prof||{};return [p.prec||(CONC[p.main]||{}).n,NIV[p.niv]].filter(Boolean).join(' · ')};
/* ---------- bandeau essai ---------- */
function trialCard(){
 if(hasPass())return '';
 const on=trialOn(),tot=CONFIG.gratuitQCM*SUBS.length,used=SUBS.reduce((t,x)=>t+Math.min(CONFIG.gratuitQCM,(S.tqs||{})[x.id]||0),0);
 const h=Math.max(0,Math.ceil((trialEnd()-Date.now())/36e5)),left=h>=24?Math.floor(h/24)+' jour'+(h>=48?'s':'')+(h%24?' et '+(h%24)+' h':''):h+' h';
 return `<div class="tcard ${on?'':'end'}" onclick="go('pass')"><b>${on?`Essai gratuit : ${CONFIG.gratuitQCM} QCM par matière`:'Ton essai gratuit est terminé'}</b><div class="tb"><i style="width:${Math.min(100,100*used/tot)}%"></i><span class="chip pass">${ic('lock',12)} Pass</span></div><small>${on?`Il te reste environ ${left}. Débloque tout avec un pass.`:'Prends un pass pour continuer sans limite.'}</small></div>`;
}
/* ---------- plan du jour ---------- */
function dayDone(){return (S.days[dkey()]||{}).done||{}}
function tasks(){
 const w=weakest(),ws=w?SUBN[w.id]:SUBN.ac,fl=FICHES.find(f=>!S.fl[f.id]&&canFiche(f))||FICHES[0],due=dueList().length;
 return[
  {id:'rev',t:'Révisions du jour',d:due?`${Math.min(10,due)} questions à revoir (erreurs d'abord)`:'10 questions pour démarrer la journée',ic:'refresh',f:"startRev()"},
  {id:'w20',t:`20 questions : ${ws.n}`,d:w?'Ta matière la plus fragile en ce moment':'Ta matière du moment',ic:'target',f:`startS20('${ws.id}')`},
  {id:'psy',t:'Psychotechnique et calcul',d:'10 exercices : suites, figures, pourcentages',ic:'grid',f:"startPsy()"},
  {id:'fic',t:'Lire une fiche',d:fl.n,ic:'book',f:`openFiche('${fl.id}')`}];
}
/* ---------- accueil ---------- */
function quotesHtml(){
 const d=Math.floor(Date.now()/DAY),n=QUOTES.length;
 return sec('POUR TE MOTIVER')+Array.from({length:n},(_,i)=>QUOTES[(i+d)%n]).map(q=>`<div class="qc" style="background:linear-gradient(150deg,${q.c},${q.c}cc)"><b>${esc(q.t)}</b><p>${esc(q.x)}</p></div>`).join('');
}
function vHome(){
 const T=tasks(),dn=dayDone(),nd=T.filter(x=>dn[x.id]).length,cur=T.find(x=>!dn[x.id]);
 const wk=weekDays(),goal=5,wd=wk.filter(x=>x.on).length;
 const dstr=cap(new Date().toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'}));
 const on='Notification' in window&&Notification.permission=='granted';
 const nA=annonces().length;
 return `<div class="hhd"><small>${dstr}</small><h1>${gre()}, ${esc(S.user?S.user.pre:'candidat')}</h1><div class="tgt">${ic('briefcase',14)} ${esc(profLine())||'Choisis ton concours dans Réglages'}</div></div>
 ${cur?`<div class="hero"><div class="hh"><small>POUR COMMENCER</small><small>${nd+1} sur ${T.length}</small></div><div class="seg4">${T.map((x,i)=>`<i class="${dn[x.id]?'on':i==nd?'cur':''}"></i>`).join('')}</div>
 <div class="hb"><span class="hi">${ic(cur.ic,24)}</span><div><b>${cur.t}</b><small>${cur.d}</small></div></div><button class="go" onclick="${cur.f}">Commencer ${ic('right',18)}</button></div>`
 :`<div class="hero done"><b>Objectif du jour atteint 🎉</b><small>Tu as terminé ton plan. Continue avec une série de plus.</small><button class="go" onclick="startS20('${(weakest()||{id:'cg'}).id}')">Une série de plus ${ic('right',18)}</button></div>`}
 <div class="card"><b>Cette semaine</b><div class="wk">${wk.map(x=>`<div class="${x.today?'td':''}"><i class="${x.on?'on':''}">${x.on?ic('check',14):''}</i><span>${x.l}</span></div>`).join('')}</div><p class="ctr">Objectif : réviser <b>${goal} jours sur 7</b>${wd?` · ${wd} fait${wd>1?'s':''}`:''}</p></div>
 ${sec('ENSUITE')}<div class="list">${T.filter(x=>x!==cur).map(x=>`<div class="trow" onclick="${x.f}"><i class="chk ${dn[x.id]?'on':''}">${dn[x.id]?ic('check',14):''}</i><div class="rt"><b>${x.t}</b><small>${x.d}</small></div><span class="ti">${ic(x.ic,18)}</span></div>`).join('')}</div>
 ${S.pass&&S.pass.pend?row('star','Termine le choix de ton pass','Matières, fiches ou option à confirmer',"choosePass()",null,'gold'):''}
 ${trialCard()}
 ${nA?row('calendar',`${nA} concours ouvert${nA>1?'s':''}`,'Communiqués officiels et dates limites',"go('conc')",null,'gold'):''}
 ${on?'':row('bell','Active les notifications','Sois prévenu dès qu\'un concours qui te concerne ouvre ses inscriptions.',"go('notif')",null,'')}
 ${quotesHtml()}`;
}
/* ---------- s'entraîner ---------- */
function vTrain(){
 const c=targetConc(),due=dueList(),er=due.filter(q=>S.qs[q.id].w).length;
 const pass=isAll();
 return `<h1 class="ph">S'entraîner</h1><p class="mut">Choisis un format ou une matière.</p>${trialCard()}
 <div class="g2"><div class="fmt" onclick="startBlanc('${c.id}',false)"><span class="fi">${ic('clock',22)}</span><b>Concours blanc</b><small>${esc(c.n)}</small>${pass?'':chipFree('Aperçu gratuit')}</div>
 <div class="fmt" onclick="startRev()"><span class="fi am">${ic('refresh',22)}</span><b>Révisions</b><small>${due.length?`${Math.min(due.length,10)} à revoir${er?`, dont ${Math.min(er,10)} erreurs`:''}`:'Rien à revoir pour l\'instant'}</small></div></div>
 <div class="fmt wide" onclick="startBlanc('${c.id}',true)"><span class="fi">${ic('monitor',22)}</span><div><b>Composition en ligne</b><small>Comme le jour J sur ordinateur : consignes, chrono, palette des questions, envoi de la copie.</small></div>${pass?'':chipFree('Aperçu gratuit')}</div>
 ${sec('AUTRES CONCOURS BLANCS')}<div class="list">${CONCOURS.filter(x=>x.id!=c.id&&!x.rec).map(x=>row(x.ic,x.n,'',`startBlanc('${x.id}',false)`)).join('')}</div>
 ${sec('PAR MATIÈRE')}<div class="list">${SUBS.map(s=>{const st=subStats(s.id);return `<div class="srow" onclick="go('subject:${s.id}')"><span class="ri" style="color:${s.c}">${ic(s.ic,20)}</span><div class="rt"><b>${s.n}</b><small>${st.n?`${st.seen} sur ${fmt(st.total)} questions vues · ${st.ok} bonnes réponses sur ${st.n} (${st.pct} %)`:`0 sur ${fmt(st.total)} questions vues`}</small>${st.n?`<div class="bar"><i class="${st.pct<50?'bad':st.pct<75?'mid':'good'}" style="width:${st.pct}%"></i></div>`:`<div class="bar"></div>`}</div>${ic('right',18)}</div>`}).join('')}</div>`;
}
function vSubject(s){
 const x=SUBN[s],pass=canFull(s);
 return head(x.n)+`<div class="pg">${trialCard()}${!canFull(s)?`<div class="note">${ic('info',16)}<div>${trialLeft(s)>0?`${trialLeft(s)} QCM gratuits restants dans cette matière.`:'Cette matière demande un pass.'}</div></div>`:''}<div class="list">${row('pencil','Série de 20','Questions jamais vues d\'abord, puis celles que tu rates',`startS20('${s}')`)}${row('zap','Série rapide de 10','Cinq minutes environ',`startRapide('${s}')`)}${row(pass?'zap':'lock','Série difficile','Niveau concours · 36 questions',`startDiff('${s}')`,pass?null:chipPass(),pass?'':'gold')}</div>
 ${sec('PAR THÈME')}<div class="list">${themesOf(s).map(([t,n])=>{const sn=BYS[s].filter(q=>q.t==t&&S.qs[q.id]).length;return `<div class="row" onclick="startTheme('${s}','${t.replace(/'/g,"\\'")}')"><div class="rt"><b>${esc(t)}</b><small>${sn} sur ${n} vues</small></div>${ic('right',18)}</div>`}).join('')}</div></div>`;
}
/* ---------- recrutements ---------- */
const rqCount=k=>RB.filter(q=>q.t==k).length;
const ENT_N=()=>ENTRETIEN.length;
function vRec(){
 const lvl=recLevel(),pass=lvl>=2;
 const notice=((typeof EXTRA!='undefined'&&EXTRA.r)||[]).concat((S.admin&&S.admin.r)||[]);
 const mast=Object.keys(S.mast).filter(k=>S.mast[k]).length;
 return `<div class="rhero"><span class="tag">${ic('briefcase',12)} RECRUTEMENTS · SOCIÉTÉS D'ÉTAT</span><h2>Décroche ton poste dans une société d'État</h2><p>Tests écrits, test de ton métier, entretien et dossier : prépare chaque étape avant la date limite.</p>
 <div class="g3"><div><b>${RB.length}</b><small>questions de tests</small></div><div><b>${METS.length}</b><small>tests métiers</small></div><div><b>${ENT_N()}</b><small>questions d'entretien</small></div></div>
 <button class="gold" onclick="startRQ('all')">${ic('clock',18)} Passer un test blanc</button>
 <div class="pbox" onclick="go('pass')"><div><b>${pass?'Recrutements complet : actif':lvl==1?'Tests écrits : actifs':'Pass Recrutements'}</b><small>${pass||lvl?`Actif jusqu'au ${dt(S.pass.exp)}`:'Inclus dans le Pass Complet (7 000 F) ou à choisir avec le Pass 5 matières (5 000 F)'}</small></div>${ic('right',18)}</div></div>
 <div class="card"><b>Ton objectif</b><small class="mut">Le test blanc et les séries suivent ton métier et la société que tu vises.</small><div class="g2s"><label>Ton métier<select onchange="setRec('met',this.value)"><option value="">Choisir mon métier</option>${METS.map(m=>`<option value="${m.id}" ${(S.rec||{}).met==m.id?'selected':''}>${m.n}</option>`).join('')}</select></label><label>Société visée<select onchange="setRec('soc',this.value)"><option value="">Pas encore choisie</option>${SOCS.map(m=>`<option ${(S.rec||{}).soc==m.id?'selected':''}>${m.id}</option>`).join('')}</select></label></div></div>
 ${sec('AVIS DE RECRUTEMENT')}${notice.length?notice.map(a=>`<div class="card"><b>${esc(a[0])}</b><small class="mut">${esc(a[1]||'')}</small>${a[2]?`<a class="lnk" target="_blank" rel="noopener" href="${esc(a[2])}">Voir l'avis ↗</a>`:''}</div>`).join(''):`<div class="note">${ic('bell',18)}<div><b>Aucun avis officiel ouvert en ce moment.</b> Tu reçois une notification dès qu'un société d'État en publie un. Les délais sont courts : prépare-toi maintenant.</div></div>`}
 ${sec('TON PARCOURS EN 4 ÉTAPES')}
 <div class="step"><div class="sh"><i class="num">1</i><div><b>Les tests écrits</b><small>Souvent la première sélection</small></div></div>
  <div class="g2">${TESTS.map(t=>`<div class="mini" onclick="startRQ('tst:${t.id}')">${ic(t.ic,18)}<b>${t.n}</b><small>${t.d}</small></div>`).join('')}</div>
  <h5>SOCIÉTÉ PAR SOCIÉTÉ</h5><div class="list in">${SOCS.map(s=>row('briefcase',s.n,`${rqCount('soc:'+s.id)} questions`,`startRQ('soc:${s.id}')`)).join('')}</div></div>
 <div class="step"><div class="sh"><i class="num">2</i><div><b>Le test de ton métier</b><small>Les questions techniques du poste</small></div>${pass?'':chipPass()}</div>
  <div class="g2">${METS.map(m=>`<div class="mini" onclick="startRQ('met:${m.id}')">${ic(m.ic,18)}<b>${m.n}</b><small>${rqCount('met:'+m.id)} questions</small></div>`).join('')}</div></div>
 <div class="step"><div class="sh"><i class="num">3</i><div><b>L'entretien avec le jury</b><small>Ce que le jury attend, réponses modèles</small></div></div>
  <div class="pr"><i style="width:${100*mast/ENT_N()}%"></i></div><small class="mut">${mast} sur ${ENT_N()} maîtrisées</small><button class="blue" onclick="go('entr')">${ic('user',16)} M'entraîner à l'entretien</button></div>
 <div class="step"><div class="sh"><i class="num">4</i><div><b>Ton dossier</b><small>Des modèles à recopier et adapter</small></div></div>
  <div class="list in">${DOSSIER.map(d=>row('pencil',d.n,'',`openDos('${d.id}')`,recLevel()>=2?null:chipPass())).join('')}</div></div>
 ${sec('POUR BIEN COMPRENDRE')}<div class="list">${ARTICLES.map(a=>row('book',a.n,'',`openArt('${a.id}')`,recLevel()>=2?null:chipPass())).join('')}</div>`;
}
function vEntr(){
 const i=S.entI||0,q=ENTRETIEN[i%ENTRETIEN.length],mast=S.mast[i%ENTRETIEN.length],pass=recLevel()>=2,lockd=!pass&&i>=5;
 return head('Entretien avec le jury')+`<div class="pg"><div class="pr"><i style="width:${100*Object.keys(S.mast).filter(k=>S.mast[k]).length/ENT_N()}%"></i></div><small class="mut">Question ${i+1} sur ${ENT_N()} · ${Object.keys(S.mast).filter(k=>S.mast[k]).length} maîtrisées</small>
 ${lockd?`<div class="card ctr"><b>${ic('lock',22)}</b><p>Les 5 premières questions sont offertes. Débloque les ${ENT_N()} avec le Pass Complet.</p><button class="go" onclick="go('pass')">Voir le Pass</button></div>`
 :`<div class="card big"><b>${esc(q[0])}</b><div id="ans" class="ans hid"><small>Réponse modèle</small><p>${esc(q[1])}</p></div><button class="b2" id="sh" onclick="$('#ans').classList.remove('hid');this.style.display='none';$('#jd').classList.remove('hid')">Voir la réponse modèle</button>
 <div id="jd" class="g2 hid"><button class="b2" onclick="mastE(${i},0)">À revoir</button><button class="go" onclick="mastE(${i},1)">Maîtrisée</button></div></div>`}
 <div class="g2"><button class="b2" onclick="S.entI=(S.entI||0)-1<0?${ENT_N()-1}:(S.entI||0)-1;save();render()">${ic('left',16)} Précédente</button><button class="b2" onclick="S.entI=((S.entI||0)+1)%${ENT_N()};save();render()">Suivante ${ic('right',16)}</button></div></div>`;
}
function renderBlocks(b){return b.map(x=>x[0]=='h'?`<h3 class="bh">${esc(x[1])}</h3>`:x[0]=='p'?`<p class="bp">${esc(x[1])}</p>`:x[0]=='ul'?`<ul class="bl">${x[1].map(t=>`<li>${esc(t)}</li>`).join('')}</ul>`:`<div class="warn">${esc(x[1])}</div>`).join('')}
function vArt(id){const a=ARTICLES.find(x=>x.id==id);return head(a.n)+`<div class="pg"><div class="card">${renderBlocks(a.b)}</div></div>`}
function vDos(id){const a=DOSSIER.find(x=>x.id==id);return head(a.n)+`<div class="pg"><div class="card">${renderBlocks(a.b)}</div><button class="go" onclick="back()">Terminé</button></div>`}
function openDos(id){if(recLevel()<2)return go('pass');go('dos:'+id)}
function openArt(id){if(recLevel()<2)return go('pass');go('art:'+id)}
function setRec(k,v){S.rec=S.rec||{};S.rec[k]=v;save()}
/* ---------- fiches ---------- */
function vFiches(){
 const pass=hasPass(),nf=FICHES.length;
 return `<h1 class="ph">Fiches</h1><p class="mut">Les essentiels à connaître avant l'épreuve.</p>
 ${pass?'':`<div class="promo" onclick="go('pass')"><span class="tag">${ic('star',12)} PASS</span><b>Toutes les fiches, sans limite</b><small>${nf} fiches de cours et l'actualité mise à jour.</small></div>`}
 ${FCATS.map((c,ci)=>{const l=FICHES.filter(f=>f.c==ci);return l.length?`${sec(c.toUpperCase())}<div class="list">${l.map(f=>row(f.ic,f.n,'',`openFiche('${f.id}')`,S.fl[f.id]?`<span class="chip free">Lue</span>`:(canFiche(f)?null:chipPass())) ).join('')}</div>`:''}).join('')}`;
}
function openFiche(id){const f=FICHES.find(x=>x.id==id);if(!canFiche(f))return go('pass');go('fiche:'+id)}
function vFiche(id){const f=FICHES.find(x=>x.id==id);return head(f.n)+`<div class="pg"><div class="card">${renderBlocks(f.b)}</div><button class="go" onclick="readFiche('${id}')">${ic('check',18)} J'ai lu cette fiche</button></div>`}
function readFiche(id){S.fl[id]=1;const d=S.days[dkey()]||(S.days[dkey()]={n:0,ok:0,m:0,done:{}});d.done.fic=1;save();back()}
/* ---------- Plus ---------- */
function vPlus(){
 const email=S.user?S.user.em:'Invité';
 return `<h1 class="ph">Plus</h1><p class="mut">Compte, outils et réglages.</p><div class="list">
 ${row('calendar','Concours ouverts','Communiqués officiels et dates limites',"go('conc')")}
 ${row('chart','Mes progrès','Niveau, réussite par matière, séries et objectifs',"go('progres')")}
 ${row('user','Mon compte',`Connecté : ${esc(email)}`,"go('compte')")}
 ${row('bell','Notifications','Concours qui ouvrent et annonces',"go('notif')")}
 ${row('lock','Activer un code','Entre le code reçu après ton paiement',"go('activate')")}
 ${row('dumbbell','Préparation physique','Programme de 8 semaines et suivi de tes tests',"go('phys')")}
 ${row('file','S\'inscrire aux concours','Plateforme officielle, calendrier, pièges à éviter',"openFiche('m3')")}
 ${row('target','Méthode QCM','Gérer son temps et éviter les pièges',"openFiche('m1')")}
 ${row('share','Inviter un ami','Partager l\'application sur WhatsApp',"partage()")}
 ${row('sliders','Réglages','Concours, niveau, date, points négatifs',"go('reg')")}
 ${row('info','À propos','Contenu, confidentialité, contact',"go('about')")}</div>`;
}
/* ---------- Concours ouverts ---------- */
function vConc(){
 const l=annonces();
 return head('Concours ouverts')+`<div class="pg"><p class="mut">Les communiqués officiels, avec les dates limites. Liste vérifiée le ${dt(Date.now())}.</p>
 ${l.length?l.map(a=>`<div class="card"><b>${esc(a[0])}</b><small class="mut">${esc(a[1]||'')}</small>${a[2]?`<a class="lnk" target="_blank" rel="noopener" href="${esc(a[2])}">Voir le communiqué ↗</a>`:''}</div>`).join(''):`<div class="empty">${ic('calendar',34)}<b>Aucun concours ouvert en ce moment</b><small>Dès qu'un communiqué officiel paraît, le concours apparaît avec sa date limite d'inscription.</small></div>`}
 ${row('bell','Être prévenu sur ton téléphone','Active les notifications : tu sauras dès qu\'un concours qui te concerne ouvre, et deux jours avant la clôture.',"go('notif')",null,'')}
 <div class="note">${ic('info',16)}<div>Touche un avis pour voir les postes, les conditions, le dossier et le communiqué officiel. <b onclick="openFiche('m3')" style="color:var(--g);cursor:pointer">Comment s'inscrire</b></div></div></div>`;
}
/* ---------- Notifications ---------- */
function vNotif(){
 const sup='Notification' in window,st=sup?Notification.permission:'denied',on=st=='granted';
 return head('Notifications')+`<div class="pg"><div class="card"><b>Reste informé, sans rien régler</b>
 <p class="bp"><b>Concours ouverts :</b> tu es prévenu dès qu'un concours qui te concerne ouvre ses inscriptions, puis deux jours avant la clôture.</p>
 <p class="bp"><b>Annonces :</b> nouvelles questions, conseils, informations importantes sur les concours.</p>
 <p class="bp"><b>Régularité :</b> un petit rappel le soir, seulement les jours où tu n'as pas encore révisé.</p></div>
 ${st=='denied'?`<div class="warnbox"><b>Les notifications sont bloquées sur ce téléphone</b><p>Le téléphone a refusé les notifications une première fois. Il faut les autoriser à la main, une seule fois.</p><ol><li>Appuie longuement sur l'icône de l'application sur ton écran d'accueil, puis touche Infos (ⓘ). Ou : Paramètres du téléphone → Applications → ${CONFIG.appName}.</li><li>Touche Notifications et active Autoriser les notifications.</li><li>Reviens ici : l'app continue toute seule.</li></ol><p>Tu ne trouves pas l'appli ? Ouvre Chrome → ⋮ → Paramètres → Paramètres des sites → Notifications, touche le site de l'appli et choisis Autoriser.</p></div><button class="go" onclick="notif()">C'est fait, réessayer</button>`
 :on?`<div class="okbox">${ic('check',18)} Notifications activées sur ce téléphone.</div>`:`<button class="go" onclick="notif()">${sup?'Activer les notifications':'Non disponibles sur ce navigateur'}</button>`}</div>`;
}
/* ---------- Progrès ---------- */
function vProgres(){
 const tt=totals(),st=streak(),all=BANK.length,seen=Object.keys(S.qs).length,prep=Math.min(100,Math.round(100*seen/Math.max(1,all)));
 const days=[...Array(14)].map((_,i)=>({k:dkey(NOW()-(13-i)*DAY)})).map(x=>({n:(S.days[x.k]||{}).n||0}));const mx=Math.max(1,...days.map(x=>x.n));
 const w=weakest(),subs=SUBS.map(s=>({s,st:subStats(s.id)})),started=subs.filter(x=>x.st.n),not=subs.filter(x=>!x.st.n);
 return head('Progrès')+`<div class="pg"><p class="mut">Ton travail, jour après jour.</p>
 <div class="g2"><div class="kpi"><b>${ic('flame',20)} ${st}</b><small>jour${st>1?'s':''} de suite</small></div><div class="kpi"><b>${prep} %</b><small>préparation</small></div><div class="kpi"><b>${fmt(tt.n)}</b><small>questions faites</small></div><div class="kpi"><b>${tt.pct} %</b><small>de bonnes réponses</small></div></div>
 ${sec('14 DERNIERS JOURS')}<div class="card"><div class="bars">${days.map(x=>`<i style="height:${Math.max(3,100*x.n/mx)}%" class="${x.n?'on':''}"></i>`).join('')}</div><div class="bl2"><small>il y a 2 semaines</small><small>aujourd'hui</small></div></div>
 ${w?`<div class="prio"><b>${ic('zap',16)} À travailler en priorité</b><p>${SUBN[w.id].n} : ${w.ok} bonnes réponses sur ${w.n} (${w.pct} %) pour l'instant.</p><button class="go" onclick="startS20('${w.id}')">S'entraîner maintenant ${ic('right',16)}</button></div>`:''}
 ${sec('PAR MATIÈRE')}${started.map(({s,st})=>`<div class="card"><div class="sp"><b>${ic(s.ic,16)} ${s.n}</b><b>${st.pct} % de réussite</b></div><div class="bar"><i class="${st.pct<50?'bad':st.pct<75?'mid':'good'}" style="width:${st.pct}%"></i></div><small class="mut">${st.ok} bonnes réponses sur ${st.n}<br>${st.seen} questions vues sur ${fmt(st.total)} · ${st.cov} % du programme parcouru</small></div>`).join('')||'<div class="note">Commence une série pour voir ta progression.</div>'}
 ${not.length&&started.length?`<small class="mut">Pas encore commencé : ${not.map(x=>x.s.n).join(', ')}.</small>`:''}
 ${sec('CONCOURS BLANCS')}${S.tests.length?S.tests.slice(-6).reverse().map(t=>`<div class="row"><span class="ri">${ic('trophy',20)}</span><div class="rt"><b>${esc(t.n)}</b><small>${dt(t.ts)} · ${t.ok}/${t.q} · ${t.note.toFixed(1).replace('.',',')}/20</small></div></div>`).join(''):`<div class="note">${ic('clock',18)}<div>Pas encore de concours blanc. Un par semaine suffit pour t'habituer au chronomètre et voir ta note monter.</div></div>`}</div>`;
}
/* ---------- Compte ---------- */
function vCompte(){
 if(!S.user)return head('Mon compte')+`<div class="pg"><div class="empty"><b>Tu es en mode invité</b><small>Crée ton compte pour sauvegarder ta progression et activer un pass.</small><button class="go" onclick="S.guest=false;save();render()">Créer mon compte</button></div></div>`;
 return head('Mon compte')+`<div class="pg"><div class="card"><small class="mut">Connecté avec</small><b>${esc(S.user.em)}</b></div><div class="card"><b>${esc(S.user.pre)} ${esc(S.user.nom)}</b><small class="mut">${esc(S.user.pays)} · ${esc(S.user.ind+' '+S.user.tel)}<br>Réf. compte : ${esc(acct())}</small></div><div class="card"><small class="mut">Ta progression est sauvegardée automatiquement sur cet appareil. Sur un autre téléphone, connecte-toi avec le même email et le même numéro : tu retrouveras ton compte, mais pas la progression de cet appareil.</small></div>
 ${row('bell','Notifications','',"go('notif')")}<button class="dng" onclick="logout()">Se déconnecter</button><p class="ctr"><a class="lnk red" onclick="delAcc()">Supprimer mon compte</a></p></div>`;
}
/* ---------- Préparation physique ---------- */
function physWeek(w){
 const a=6+w,b=13+2*w,g=25+5*w,k=3+(w>3?1:0);
 return{
  A:{n:'Séance A · Renforcement',l:[`Pompes : 3 séries de ${a}`,`Abdominaux (relevés de buste) : 3 séries de ${b}`,`Gainage : 3 × ${g} secondes`,`Flexions (squats) : 3 séries de ${b}`,`Suspension à une barre : 3 × ${15+3*(w-1)} secondes`,'1 min de repos entre les séries']},
  B:{n:'Séance B · Renforcement',l:[`Pompes : ${k} séries de ${a-1}`,`Abdominaux : ${k} séries de ${b+2}`,`Fentes : 3 séries de ${8+w} par jambe`,`Gainage latéral : 2 × ${15+3*w} secondes par côté`,'1 min de repos entre les séries']},
  C:{n:'Séance C · Fractionné',l:['10 min de footing léger',`${3+Math.ceil(w/2)} × (1 min 30 de course rapide + 1 min 30 de récupération en marchant)`,'5 min de retour au calme']}};
}
function vPhys(){
 const w=S.pw||1,sw=physWeek(w),pass=isAll(),lock=w>1&&!pass,l=S.phys.slice(-5).reverse();
 return head('Préparation physique')+`<div class="pg">
 <div class="warn">Consulte un médecin avant de commencer. Les barèmes de chaque corps figurent dans le communiqué d'ouverture.</div>
 <div class="wsel"><button onclick="S.pw=Math.max(1,(S.pw||1)-1);save();render()">${ic('left',18)}</button><b>Semaine ${w} sur 8</b><button onclick="S.pw=Math.min(8,(S.pw||1)+1);save();render()">${ic('right',18)}</button></div>
 ${lock?`<div class="promo" onclick="go('pass')"><span class="tag">${ic('lock',12)} PASS</span><b>Semaine ${w} : réservée au Pass Complet</b><small>La semaine 1 est offerte. Le Pass Complet ouvre tout le programme (8 semaines, progression jusqu'au jour de l'épreuve) et toute la préparation écrite.</small></div>`
 :Object.values(sw).map((s,i)=>`<div class="card"><b>${ic(i==2?'zap':'dumbbell',18)} ${s.n}</b><ul class="bl">${s.l.map(x=>`<li>${x}</li>`).join('')}</ul></div>`).join('')+`<p class="mut">3 séances par semaine, avec au moins un jour de repos entre deux séances.</p>`}
 ${sec('MES TESTS')}<div class="card"><small class="mut">Teste-toi toutes les 2 semaines pour mesurer tes progrès.</small>
 <label>Temps sur 3 000 m (ex. 14:30)<input id="p3" placeholder="mm:ss"></label><div class="g2s"><label>Pompes (max)<input id="pp" type="number" inputmode="numeric"></label><label>Abdos en 1 min<input id="pa" type="number" inputmode="numeric"></label></div><button class="go" onclick="savePhys()">Enregistrer le test</button></div>
 ${l.map(x=>`<div class="row"><span class="ri">${ic('check',18)}</span><div class="rt"><b>${dt(x.ts)}</b><small>3 000 m : ${esc(x.t||'—')} · pompes : ${x.p||'—'} · abdos : ${x.a||'—'}</small></div></div>`).join('')}</div>`;
}
function savePhys(){const t=$('#p3').value.trim(),p=$('#pp').value,a=$('#pa').value;if(!t&&!p&&!a)return toast('Renseigne au moins un résultat.');S.phys.push({ts:NOW(),t,p,a});save();toast('Test enregistré');render()}
/* ---------- Réglages ---------- */
function vReg(){
 if(!S.user||!S.prof)return head('Réglages')+`<div class="pg"><div class="empty"><b>Crée ton compte</b><small>Les réglages sont disponibles après l'inscription.</small><button class="go" onclick="S.guest=false;save();render()">Créer mon compte</button></div></div>`;
 const p=S.prof||{},cm=p.mine||[p.main],c=CONC[p.main]||{};
 return head('Réglages')+`<div class="pg"><label>Prénom<input id="rp" value="${esc(S.user?S.user.pre:'')}" onchange="S.user.pre=this.value.trim()||S.user.pre;save()"></label>
 <label>Date de l'épreuve<input type="date" value="${p.date||''}" onchange="S.prof.date=this.value;save()"></label>
 <small class="mut">Objectif quotidien</small><div class="seg">${[15,30,60].map(m=>`<button class="${(S.set.goal||60)==m?'on':''}" onclick="S.set.goal=${m};save();render()">${m} min</button>`).join('')}</div>
 ${sec('MES CONCOURS')}<div class="list">${CONCOURS.map(x=>`<div class="cc ${cm.includes(x.id)?'on':''}" onclick="toggleMine('${x.id}')"><span class="ri">${ic(x.ic,20)}</span><div class="rt"><b>${x.n}</b><small>${x.d}</small></div>${p.main==x.id?'<span class="chip free">Principal</span>':cm.includes(x.id)?`<span class="lnk" onclick="event.stopPropagation();setMain('${x.id}')">Rendre principal</span>`:''}</div>`).join('')}</div>
 ${sec('TON NIVEAU D\'ÉTUDES')}<div class="seg">${Object.entries(NIV).map(([k,v])=>`<button class="${p.niv==k?'on':''}" onclick="S.prof.niv='${k}';save();render()">${v}</button>`).join('')}</div>
 <small class="mut">Le niveau suggéré pour chaque sous-concours est indicatif : les diplômes exigés sont fixés par le communiqué officiel de chaque session.</small>
 ${c.p&&c.p.length?`${sec('MON OBJECTIF · '+esc(c.n).toUpperCase()+' : QUEL CONCOURS PRÉCISÉMENT ?')}<div class="list">${c.p.map(x=>`<div class="opt ${p.prec==x[0]?'on':''}" onclick="S.prof.prec='${x[0].replace(/'/g,"\\'")}';S.prof.niv='${x[1]}';save();render()"><i></i><div><b>${esc(x[0])}</b><small>Niveau suggéré : ${NIV[x[1]]}</small></div></div>`).join('')}</div>`:''}
 ${sec('CONCOURS BLANCS')}<div class="tg" onclick="S.set.neg=!S.set.neg;save();render()"><div><b>Points négatifs</b><small>Une mauvaise réponse retire un point. Active-le si ton concours pénalise les erreurs.</small></div><i class="sw ${S.set.neg?'on':''}"></i></div>
 <div class="tg" onclick="S.set.chrono=!S.set.chrono;save();render()"><div><b>Chrono par question</b><small>${CONFIG.chronoQ||20} secondes par question. Dès que tu réponds, la question suivante s'affiche automatiquement.</small></div><i class="sw ${S.set.chrono?'on':''}"></i></div>
 ${sec('CONFIDENTIALITÉ')}<div class="tg" onclick="S.set.share=!S.set.share;save();render()"><div><b>Statistiques d'utilisation anonymes</b><small>Nombre de séries, matières travaillées. Jamais ton nom ni ton numéro.</small></div><i class="sw ${S.set.share?'on':''}"></i></div>
 ${sec('ZONE SENSIBLE')}<button class="dng" onclick="resetProg()">Effacer ma progression</button></div>`;
}
function toggleMine(id){const p=S.prof;p.mine=p.mine||[p.main];if(p.mine.includes(id)){if(id==p.main)return toast('C\'est ton concours principal.');p.mine=p.mine.filter(x=>x!=id)}else p.mine.push(id);save();render()}
function setMain(id){S.prof.main=id;S.prof.prec=(CONC[id].p[0]||[])[0]||'';S.prof.niv=(CONC[id].p[0]||[])[1]||S.prof.niv;save();render()}
function resetProg(){if(confirm('Effacer toute ta progression sur cet appareil ?')){S.qs={};S.days={};S.fl={};S.tests=[];S.tqs={};S.mast={};save();render()}}
function vAbout(){
 const cnt={};SUBS.forEach(s=>cnt[s.id]=BYS[s.id].length);const tot=BANK.length+RB.length;
 return head('À propos')+`<div class="pg"><div class="card"><b>${CONFIG.appName} · version 2.0</b><p class="bp">Application indépendante de préparation aux concours directs et professionnels du Burkina Faso. Elle n'est pas affiliée à l'administration et ne donne accès à aucun sujet officiel.</p><p class="bp">Les questions sont des <b>sujets types</b> rédigés au format des concours, à partir des programmes, des textes officiels et de l'actualité, avec des explications pour chaque réponse.</p></div>
 <div class="card"><b>Contenu</b><ul class="bl"><li>${fmt(tot)} questions rédigées et corrigées</li><li>${FICHES.length} fiches de cours</li><li>${ENTRETIEN.length} questions d'entretien avec réponses modèles</li><li>Actualité : ${fmt(BANK.filter(q=>q.t=='Burkina Faso 2025-2026'||q.t=='AES et Afrique'||q.t=='Monde').length)} questions, mise à jour le 19 décembre 2026</li></ul></div>
 <div class="card"><b>Une erreur ?</b><p class="bp">Touche « Signaler » sous chaque correction. Chaque signalement est vérifié et corrigé dans la mise à jour suivante.</p></div>
 <div class="card"><b>Confidentialité</b><p class="bp">Tes données restent sur ton téléphone. Tu peux supprimer ton compte à tout moment.</p><a class="lnk" onclick="delAcc()">Supprimer mon compte</a></div>
 <p class="ctr"><a class="lnk" onclick="adminAsk()">Espace admin</a></p></div>`;
}
/* ---------- Pass ---------- */
function planLines(p){return p.l.map((x,i)=>`<small class="pl">${/^Option B/.test(x)?'<em>OU</em> ':''}${esc(x.replace(/^Option [AB] : /,''))}</small>`).join('')}
function vPass(){
 const has=hasPass(),P=CONFIG.plans,sel=SEL.plan||'p4',pl=P.find(x=>x.id==sel),c=targetConc(),stt=totals(),nm=esc(S.user?S.user.pre:'')||'Toi',cur=has&&P.find(x=>x.id==S.pass.id);
 const ben=[['zap','Questions illimitées','Chaque réponse expliquée, sur les matières de ton pass (toutes avec le Pass Complet).'],['clock','Concours blancs chronométrés','Le format de ton concours, correction détaillée (Pass Complet).'],['monitor','Composition en ligne','Comme le jour J : consignes, chrono, palette, envoi de la copie (Pass Complet).'],['briefcase','Recrutements des sociétés d\'État','Tests écrits, tests métiers, entretien, dossier.'],['book','Fiches de cours','Toutes avec le Pass Complet ; 1 ou 5 fiches à choisir avec les autres pass.'],['dumbbell','Préparation physique','Programme de 8 semaines (Pass Complet).']];
 const P0=S.pass;
 const act=has?`<div class="act"><small>Ton pass</small><b>${cur?cur.nom:'Accès gratuit complet'}</b><span>Actif jusqu'au ${dt(P0.exp)}</span><small>${P0.all?'Toute l\'application':`Matières : ${(P0.subs||[]).map(x=>SUBN[x].n).join(', ')||(P0.bonus>Date.now()?'toutes (jusqu\'au '+dt(P0.bonus)+')':'à choisir')}`}${!P0.all&&(P0.fic||[]).length?`<br>Fiches : ${P0.fic.map(i=>(FICHES.find(f=>f.id==i)||{n:i}).n).join(', ')}`:''}${!P0.all&&P0.rec&&P0.rec!='none'?`<br>Recrutements : ${P0.rec=='full'?'complet':'tests écrits'}`:''}</small>${P0.pend?`<button class="gold" onclick="choosePass()">Terminer mon choix</button>`:''}</div>`:'';
 const head0=STACK.length?head('Pass'):`<h1 class="ph">Pass</h1><p class="mut">Choisis ton pass, paie par Orange Money, puis active-le avec ton code.</p>`;
 return head0+`<div class="pg">
 ${!has?(trialOn()?`<div class="note">${ic('info',16)}<div><b>Essai gratuit :</b> ${CONFIG.gratuitQCM} QCM par matière pendant ${CONFIG.essaiJours} jours après l'inscription.</div></div>`:`<div class="gbanner"><b>Ton essai gratuit est terminé</b><p>Continue ta préparation sans limite avec un pass.</p></div>`):''}
 ${act}
 ${sec('CHOISIS TON PASS')}<div class="plans">${P.map(p=>`<div class="plan ${p.id==sel?'on':''}" onclick="SEL.plan='${p.id}';render()"><i class="rd"></i><div><b>${p.nom}</b>${planLines(p)}</div><b class="pp">${fmt(p.prix)} F</b></div>`).join('')}</div>
 <div class="pcard"><span class="tag">${ic('star',12)} ${pl.nom.toUpperCase()}</span>
 <h2>${nm}, réussis ton concours des ${esc(c.n)} avec une vraie préparation</h2>
 <div class="price"><b>${fmt(pl.prix)} FCFA</b><small>une seule fois · aucun renouvellement</small></div>
 <button class="gold" onclick="buy('${pl.id}')">Débloquer mon Pass ${ic('right',18)}</button><a class="lnk" onclick="go('activate')">${ic('search',14)} J'ai déjà un code d'activation</a><small class="pm">${ic('lock',12)} Orange Money · activé avec un code que je te donne</small></div>
 <p class="ctr"><a class="lnk" onclick="vipAsk()">${ic('star',14)} J'ai un code accès gratuit</a></p>
 <div class="g3 k"><div><b>${fmt(BANK.length)}+</b><small>QCM corrigés et expliqués</small></div><div><b>${CONCOURS.length}</b><small>familles de concours</small></div><div><b>${FICHES.length}</b><small>fiches de cours</small></div></div>
 ${stt.n&&!has?`<div class="gbanner"><b>Tu as déjà commencé : ne t'arrête pas là</b><p>Tu as répondu à ${stt.n} question${stt.n>1?'s':''} avec ${stt.pct} % de réussite. Avec un pass, tu progresses sans limite sur tes points faibles.</p></div>`:''}
 ${sec('CE QUE TU DÉBLOQUES AVEC LE PASS COMPLET')}<div class="list">${ben.map(b=>`<div class="row"><span class="ri g">${ic(b[0],20)}</span><div class="rt"><b>${b[1]}</b><small>${b[2]}</small></div></div>`).join('')}</div>
 ${sec('COMMENT PAYER')}<div class="card"><b>Orange Money</b><small class="mut">Tu paies depuis ton téléphone et tu saisis l'ID de transaction reçu par SMS. Je vérifie ton paiement et je te donne ton code d'activation sur WhatsApp.</small></div>
 ${sec('ACTIVÉ EN 3 ÉTAPES')}<div class="list"><div class="row"><i class="num">1</i><div class="rt"><b>Envoie ${fmt(pl.prix)} F au ${esc(CONFIG.receveur)}</b><small>Puis note l'ID de transaction du SMS de confirmation.</small></div></div><div class="row"><i class="num">2</i><div class="rt"><b>Demande ton code</b><small>Tu confirmes ton paiement sur WhatsApp et je te donne ton code secret.</small></div></div><div class="row"><i class="num">3</i><div class="rt"><b>Tape ton code</b><small>Ton pass s'active, tu choisis tes matières si besoin.</small></div></div></div>
 <div class="g2"><div class="mini2">${ic('check',14)} Paiement unique, aucun renouvellement automatique</div><div class="mini2">${ic('calendar',14)} 12 mois : toute la session, inscriptions aux résultats</div><div class="mini2">${ic('user',14)} Code lié à ton compte, utilisable une seule fois</div><div class="mini2">${ic('zap',14)} Fonctionne même sans connexion</div></div></div>
 ${has&&S.pass.all?'':`<div class="sbar"><div><small>${pl.nom}</small><b>${fmt(pl.prix)} FCFA</b></div><button class="gold" onclick="buy('${pl.id}')">Débloquer</button></div>`}`;
}
function vActivate(){
 const p=S.pending&&CONFIG.plans.find(x=>x.id==S.pending.id);
 const m=p?`Bonjour, j'ai payé le ${p.nom} (${fmt(p.prix)} F) par Orange Money. ID transaction : ${S.pending.tx}. Numéro payeur : ${S.user.ind}${S.pending.n}. Réf. compte : ${acct()}. N° d'inscription : ${S.rank||'—'}. Nom : ${S.user.pre} ${S.user.nom}.`:'';
 return head('Activer mon Pass')+`<div class="pg"><div class="ctr big"><span class="kk">${ic('lock',28)}</span><h2>Active ton Pass</h2><p class="mut">Tape le code que je t'ai donné après vérification de ton paiement.</p></div>
 ${p?`<div class="card"><b>Paiement signalé : ${p.nom}</b><small class="mut">ID de transaction : ${esc(S.pending.tx)}. Ton code est créé après vérification de ton paiement. Demande-le sur WhatsApp.</small><a class="go" target="_blank" href="${wa(m)}">Demander mon code sur WhatsApp</a></div>`:''}
 <div class="card"><label>Ton code d'activation<input id="cd" maxlength="6" placeholder="3 lettres + 1 chiffre" autocapitalize="characters"></label><button class="b2" onclick="pasteCode()">${ic('clip',16)} Coller le code</button><small class="mut">Majuscules et espaces : pas besoin d'y faire attention.</small><button class="go" onclick="unlock()">Activer mon Pass</button><small class="mut">Connecté : ${esc(S.user?S.user.em:'')}</small></div>
 <p class="ctr"><a class="lnk" onclick="tab('pass')">Pas de code ? Voir les pass ${ic('right',14)}</a></p>
 <div class="note">${ic('info',16)}<div>Réf. compte à donner pour recevoir ton code : <b>${esc(S.user?acct():'—')}</b></div></div></div>`;
}
const VIEWS={home:vHome,train:vTrain,subject:vSubject,rec:vRec,entr:vEntr,art:vArt,dos:vDos,fiches:vFiches,fiche:vFiche,plus:vPlus,conc:vConc,notif:vNotif,progres:vProgres,compte:vCompte,phys:vPhys,reg:vReg,about:vAbout,pass:vPass,activate:vActivate};
const SUBPAGES=['subject','entr','art','dos','fiche','conc','notif','progres','compte','phys','reg','about'];
