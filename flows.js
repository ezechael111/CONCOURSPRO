/* ConcoursPro v2 – flux, quiz, paiement, notifications, démarrage */
/* ---------- annonces / concours ouverts ---------- */
const annonces=()=>{const k=new Set(),all=[...((S.admin&&S.admin.a)||[]).slice().reverse(),...((typeof EXTRA!='undefined'&&EXTRA.a)||[]).slice().reverse()];return all.filter(a=>!k.has(a[0])&&k.add(a[0]))},aKeys=()=>annonces().map(a=>a[0]);
/* ---------- modal / toast ---------- */
let MLOCK=false;
function modal(h,o){o=o||{};const m=$('#m'),prev=m.querySelector('.mc'),st=o.keep&&prev?prev.scrollTop:0;MLOCK=!!o.lock;m.innerHTML=`<div class="mb" ${o.lock?'':'onclick="if(event.target==this)closeM()"'}><div class="mc">${h}</div></div>`;m.style.display='block';if(st){const n=m.querySelector('.mc');if(n)n.scrollTop=st}}
function closeM(){const m=$('#m');m.style.display='none';m.innerHTML='';MLOCK=false}
let TT;function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(TT);TT=setTimeout(()=>e.classList.remove('on'),2600)}
/* ---------- rendu principal ---------- */
function render(){
 const A=$('#app');
 try{
  if(!S.user&&!S.guest)return authView(A);
  if(S.user&&!S.prof)return onboard(A);
  if(QZ&&QZ.show)return quizRender(A);
  const [n,arg]=ROUTE.split(/:(.+)/);
  let v;
  try{v=(VIEWS[n]||vHome)(arg)}catch(e){console.error(e);v=`<div class="empty"><b>Cette page a rencontré un problème</b><small>${esc(e.message)}</small><button class="go" onclick="STACK=[];tab('home')">Retour à l'accueil</button></div>`}
  const isTab=TABS.includes(ROUTE),act=isTab?ROUTE:(TABMAP[n]||'plus');
  const items=[['home','home','Accueil'],['train','pencil','S\'entraîner'],['rec','briefcase','Recrutement'],['fiches','book','Fiches'],['pass','star','Pass'],['plus','menu','Plus']];
  A.innerHTML=`<main class="${SUBPAGES.includes(n)?'subm':''}">${v}</main><nav>${items.map(t=>`<button class="${act==t[0]?'on':''}" onclick="tab('${t[0]}')"><i>${ic(t[1],20)}</i><span>${t[2]}</span></button>`).join('')}</nav>`;
 }catch(e){console.error(e);A.innerHTML=`<div class="empty" style="margin:40px 16px"><b>Un problème est survenu</b><small>${esc(e.message)}</small><button class="go" onclick="QZ=null;STACK=[];ROUTE='home';render()">Revenir à l'accueil</button></div>`}
}
window.addEventListener('error',e=>{try{console.error(e.message)}catch(x){}});
/* ---------- authentification ---------- */
function authView(A){
 A.innerHTML=`<div class="auth"><img src="icon.svg" width="76" height="76" alt=""><h1>Concours<span>Pro</span></h1><p class="mut">Concours directs et professionnels du Burkina Faso</p>
 <div class="seg"><button class="${AM=='signup'?'on':''}" onclick="AM='signup';render()">Inscription</button><button class="${AM=='login'?'on':''}" onclick="AM='login';render()">Connexion</button></div>
 ${AM=='signup'?`<input id="nom" placeholder="Nom"><input id="pre" placeholder="Prénom"><input id="em" type="email" placeholder="Email">
 <select id="pays" onchange="$('#ind').textContent=CONFIG.pays[this.selectedIndex][1]">${CONFIG.pays.map(p=>`<option>${p[0]}</option>`).join('')}</select>
 <div class="tel"><span id="ind">${CONFIG.pays[0][1]}</span><input id="tel" type="tel" placeholder="Numéro de téléphone"></div><button class="go" onclick="signup()">Créer mon compte</button>`
 :`<input id="em" type="email" placeholder="Email"><input id="tel" type="tel" placeholder="Numéro de téléphone (sans indicatif)"><button class="go" onclick="login()">Me connecter</button>`}
 <button class="b2" onclick="S.guest=true;save();render()">Essayer sans compte</button></div>`;
}
function signup(){
 const g=i=>$('#'+i).value.trim(),i=$('#pays').selectedIndex,em=g('em').toLowerCase();
 if(!g('nom')||!g('pre')||!/^\S+@\S+\.\S+$/.test(em)||g('tel').replace(/\D/g,'').length<8)return toast('Remplis tous les champs (email valide, numéro complet).');
 if(L['cp2_'+em]||L['cp_'+em])return toast('Ce compte existe déjà : utilise Connexion.');
 const keep={qs:S.qs,days:S.days,fl:S.fl,tests:S.tests};
 S=Object.assign({t0:Date.now(),qs:{},days:{},set:S.set,fl:{},tests:[],marks:{},phys:[],mast:{}},keep);
 S.user={nom:g('nom'),pre:g('pre'),em,pays:CONFIG.pays[i][0],ind:CONFIG.pays[i][1],tel:g('tel').replace(/\D/g,'')};S.guest=false;S.newacc=1;save();OB={step:0,d:{}};render();cnt(true);
}
function login(){
 const em=$('#em').value.trim().toLowerCase(),t=$('#tel').value.replace(/\D/g,'').replace(/^0+/,'');let sn=L['cp2_'+em],old=false;
 if(!sn&&L['cp_'+em]){sn=L['cp_'+em];old=true}
 if(!sn)return toast('Aucun compte trouvé avec cet email sur cet appareil.');
 let d=JSON.parse(sn);if(old){d={user:d.user,t0:d.t0,used:d.used||[],set:{},pass:d.pass&&d.pass.exp>Date.now()?d.pass:undefined}}
 if(d.user.tel.replace(/^0+/,'')!==t)return toast('Numéro incorrect.');
 S=d;S.qs=S.qs||{};S.days=S.days||{};S.set=S.set||{};S.fl=S.fl||{};S.tests=S.tests||[];S.marks=S.marks||{};S.phys=S.phys||[];S.mast=S.mast||{};
 if(S.set.chrono==null)S.set.chrono=CONFIG.chronoQ>0;STACK=[];ROUTE='home';save();render();if(!S.counted)cnt(true);
}
function logout(){modal(`<h3>Se déconnecter ?</h3><p>Tes données restent sur cet appareil. Reconnecte-toi avec ton email et ton numéro.</p><button class="go" onclick="doLogout()">Oui, me déconnecter</button><button class="b2" onclick="closeM()">Annuler</button>`)}
function doLogout(){QZ=null;clearInterval(TM);L['cp2_'+S.user.em]=JSON.stringify(S);S={t0:S.t0,qs:{},days:{},set:S.set,fl:{},tests:[],marks:{},phys:[],mast:{}};AM='login';ROUTE='home';STACK=[];save();closeM();render()}
function delAcc(){modal(`<h3>Supprimer mon compte ?</h3><p>Ton compte et ta progression seront effacés de cet appareil. Cette action est définitive.</p><button class="dng" onclick="doDel()">Supprimer définitivement</button><button class="b2" onclick="closeM()">Annuler</button>`)}
function doDel(){if(S.user){delete L['cp2_'+S.user.em];delete L['cp_'+S.user.em]}S={t0:Date.now(),qs:{},days:{},set:{},fl:{},tests:[],marks:{},phys:[],mast:{}};save();closeM();AM='signup';ROUTE='home';STACK=[];render()}
/* ---------- onboarding ---------- */
function onboard(A){
 const d=OB.d,s=OB.step,c=CONC[d.main];
 const steps=[()=>`<h2>Quel concours prépares-tu ?</h2><p class="mut">Tu pourras en ajouter d'autres plus tard dans Réglages.</p><div class="list">${CONCOURS.map(x=>`<div class="cc ${d.main==x.id?'on':''}" onclick="OB.d.main='${x.id}';OB.d.prec='';render()"><span class="ri">${ic(x.ic,20)}</span><div class="rt"><b>${x.n}</b><small>${x.d}</small></div></div>`).join('')}</div>`,
  ()=>`<h2>${esc(c.n)} : quel concours précisément ?</h2><div class="list">${c.p.map(x=>`<div class="opt ${d.prec==x[0]?'on':''}" onclick="OB.d.prec='${x[0].replace(/'/g,"\\'")}';OB.d.niv='${x[1]}';render()"><i></i><div><b>${esc(x[0])}</b><small>Niveau suggéré : ${NIV[x[1]]}</small></div></div>`).join('')}<div class="opt ${d.prec==='?'?'on':''}" onclick="OB.d.prec='?';render()"><i></i><div><b>Je ne sais pas encore</b><small>Tous les thèmes</small></div></div></div>`,
  ()=>`<h2>Ton niveau d'études</h2><div class="seg">${Object.entries(NIV).map(([k,v])=>`<button class="${d.niv==k?'on':''}" onclick="OB.d.niv='${k}';render()">${v}</button>`).join('')}</div><p class="mut">Le niveau suggéré est indicatif : les diplômes exigés sont fixés par le communiqué officiel de chaque session.</p>`,
  ()=>`<h2>Ta date d'épreuve et ton rythme</h2><label>Date de l'épreuve<input type="date" value="${d.date||''}" onchange="OB.d.date=this.value"></label><small class="mut">Laisse vide si tu ne la connais pas encore.</small><h4 class="sec">OBJECTIF QUOTIDIEN</h4><div class="seg">${[15,30,60].map(m=>`<button class="${(d.goal||30)==m?'on':''}" onclick="OB.d.goal=${m};render()">${m} min</button>`).join('')}</div>`,
  ()=>`<h2>Active les notifications</h2><div class="card"><b>Ne rate aucun concours</b><p class="bp"><b>Concours ouverts :</b> tu es prévenu dès que ton concours ouvre ses inscriptions, puis deux jours avant la clôture.</p><p class="bp"><b>Annonces :</b> nouvelles questions, conseils, informations importantes.</p><p class="bp"><b>Régularité :</b> un petit rappel le soir, seulement les jours où tu n'as pas révisé.</p></div>`];
 const skip=()=>s==1&&!(c&&c.p.length);
 let st=s;if(skip())st=2;
 const ok=[!!d.main,d.prec!=null&&d.prec!=='',!!d.niv,true,true][st];
 A.innerHTML=`<div class="ob"><div class="seg4 ob4">${[0,1,2,3,4].map(i=>`<i class="${i<=st?'on':''}"></i>`).join('')}</div><div class="obb">${steps[st]()}</div><div class="obf">${st>0?`<button class="b2" onclick="OB.step=${st==2&&!(c&&c.p.length)?0:st-1};render()">Retour</button>`:''}${st<4?`<button class="go" ${ok?'':'disabled'} onclick="OB.step=${st+1};render()">Continuer</button>`:`<button class="b2" onclick="finishOb(0)">Plus tard</button><button class="go" onclick="finishOb(1)">Activer</button>`}</div></div>`;
}
function finishOb(n){
 const d=OB.d;S.prof={main:d.main,mine:[d.main],prec:d.prec&&d.prec!='?'?d.prec:'',niv:d.niv||'bac',date:d.date||''};S.set.goal=d.goal||30;save();ROUTE='home';STACK=[];
 const go2=()=>{render();if(S.newacc){S.newacc=0;save();modal(`<h3>✅ Compte créé</h3><p>Confirme ton inscription sur WhatsApp : <b>les ${CONFIG.gratuits} premiers inscrits ont le contenu gratuitement.</b> Envoie ce message : si tu es dans les ${CONFIG.gratuits} premiers, tu reçois ton code d'accès gratuit.</p><a class="go" target="_blank" href="${wa('Inscription ConcoursPro. Nom : '+S.user.pre+' '+S.user.nom+'. Pays : '+S.user.pays+'. Réf. compte : '+acct()+'. N° d\'inscription : '+(S.rank||'—'))}">Confirmer sur WhatsApp</a><button class="b2" onclick="closeM()">Plus tard</button>`)}};
 if(n)notif(go2);else go2();
}
/* ---------- moteur de quiz ---------- */
let TM=null;
const NQZ=()=>QZ.list.length;
function gate(s,n){if(canFull(s))return n;const l=trialLeft(s);if(l>0)return Math.min(n,l);toast(hasPass()?"Cette matière n'est pas incluse dans ton pass.":trialOn()?"Tes "+CONFIG.gratuitQCM+" QCM gratuits de cette matière sont terminés.":'Ton essai gratuit est terminé.');tab('pass');return 0}
function capTrial(l){const c={};return l.filter(q=>{if(canFull(q.s))return true;const k=c[q.s]=(c[q.s]||0)+1;return k<=trialLeft(q.s)})}
function gateMix(n){const f=q=>canFull(q.s)||trialLeft(q.s)>0;if(!BANK.some(f)){toast(hasPass()?'Ces matières ne sont pas incluses dans ton pass.':'Ton essai gratuit est terminé.');tab('pass');return null}return{n,f}}
function launch(o){
 if(!o.list||!o.list.length){toast('Aucune question disponible pour le moment.');return}
 QZ=Object.assign({i:0,ans:[],t0:NOW(),show:true,done:false,intro:false},o);
 if(QZ.mode=='serie'&&QZ.chrono&&S.set.chrono&&CONFIG.chronoQ)QZ.qEnd=NOW()+CONFIG.chronoQ*1000;
 if(QZ.limit&&!QZ.intro)QZ.endAt=NOW()+QZ.limit*1000;
 clearInterval(TM);TM=setInterval(tickQ,250);render();
}
function tickQ(){
 if(!QZ||!QZ.show||QZ.done||QZ.intro)return;
 if(QZ.endAt){const r=Math.max(0,Math.ceil((QZ.endAt-NOW())/1000)),e=$('#qt');if(e)e.textContent=mmss(r);if(r<=0)return finishQ()}
 if(QZ.qEnd&&QZ.ans[QZ.i]==null){const r=Math.max(0,Math.ceil((QZ.qEnd-NOW())/1000)),e=$('#qc');if(e)e.textContent=r+'s';const b=$('#qcb');if(b)b.style.width=(100*Math.max(0,QZ.qEnd-NOW())/(CONFIG.chronoQ*1000))+'%';if(r<=0)answerQ(-1)}
}
const poolC=(s,t)=>BANK.filter(q=>q.s==s&&(!t||q.t==t));
function startS20(s,t){const n=gate(s,20);if(!n)return;launch({title:SUBN[s].n,list:pickNew(poolC(s,t),n),mode:'serie',chrono:1,task:'w20'})}
function startTheme(s,t){const n=gate(s,20);if(!n)return;launch({title:t,list:pickNew(poolC(s,t),n),mode:'serie',chrono:1})}
function startRapide(s){const n=gate(s,10);if(!n)return;launch({title:SUBN[s].n+' · rapide',list:pickNew(poolC(s),n),mode:'serie',limit:300})}
function startDiff(s){if(!canFull(s)){toast('La série difficile demande un pass qui inclut cette matière.');return go('pass')}const l=poolC(s).sort((a,b)=>b.sc-a.sc).slice(0,150);launch({title:SUBN[s].n+' · difficile',list:shuf(l).slice(0,36),mode:'serie'})}
function startRev(){const g=gateMix(10);if(!g)return;let l=dueList().filter(g.f).slice(0,g.n);if(l.length<g.n){const w=weakest();let c=BANK.filter(q=>g.f(q)&&!l.includes(q)&&(!w||q.s==w.id));if(c.length<g.n-l.length)c=BANK.filter(q=>g.f(q)&&!l.includes(q));l=l.concat(pickNew(c,g.n-l.length))}l=capTrial(l);if(!l.length){tab('pass');return}launch({title:'Révisions du jour',list:l,mode:'serie',chrono:1,task:'rev'})}
function startPsy(){const g=gateMix(10);if(!g)return;const lg=BYS.lg.filter(g.f),ma=BYS.ma.filter(g.f);if(!lg.length&&!ma.length){toast('Ces matières ne sont pas incluses dans ton pass.');return tab('pass')}const l=capTrial(pickNew(lg,Math.ceil(g.n/2)).concat(pickNew(ma,Math.floor(g.n/2))));if(!l.length)return tab('pass');launch({title:'Psychotechnique et calcul',list:l,mode:'serie',chrono:1,task:'psy'})}
function startBlanc(cid,compo){
 const c=CONC[cid];if(c.rec)return tab('rec');
 const pass=isAll();let l=mixPick(c.mix,c.blanc.q),lim=c.blanc.min*60;
 if(!pass){l=l.slice(0,CONFIG.apercuQ);lim=CONFIG.apercuQ*60}
 launch({title:(compo?'Composition en ligne · ':'Concours blanc · ')+c.n,list:l,mode:'exam',limit:lim,intro:!!compo,compo:!!compo,preview:!pass,conc:c.n})
}
function startRQ(key){
 const need=(key=='all'||key.startsWith('met:'))?2:1,pass=recLevel()>=need;let l,t='Test blanc';
 if(key=='all'){l=shuf(RB).slice(0,20).concat(pickNew(BYS.lg,6),pickNew(BYS.cg,4));l=shuf(l);t='Test blanc · société d\'État'}
 else if(key=='tst:logique'){l=pickNew(BYS.lg,15);t='Logique'}
 else if(key=='tst:cult'){l=pickNew(BYS.cg,15);t='Culture générale'}
 else{l=shuf(RB.filter(q=>q.t==key));t=key.startsWith('soc:')?key.slice(4):(METS.find(m=>'met:'+m.id==key)||TESTS.find(x=>'tst:'+x.id==key)||{n:key}).n}
 if(key=='all'&&!pass){return launch({title:t,list:l.slice(0,CONFIG.apercuQ),mode:'exam',limit:CONFIG.apercuQ*60,preview:true,rec:true})}
 if(!pass)l=l.slice(0,CONFIG.apercuQ);
 launch({title:t,list:l,mode:key=='all'?'exam':'serie',limit:key=='all'?l.length*60:0,chrono:key!='all',preview:!pass,rec:true})
}
function startErr(){const w=QZ.list.filter((q,i)=>QZ.ans[i]!==q.a);if(!w.length)return;const l=QZ.rec||QZ.preview?shuf(w):capTrial(shuf(w));if(!l.length)return tab('pass');launch({title:'Mes erreurs',list:l,mode:'serie',chrono:0,preview:QZ.preview,rec:QZ.rec})}
function scheduleNext(ok){clearTimeout(QZ.nt);QZ.hold=false;QZ.nt=setTimeout(()=>{if(QZ&&QZ.show&&!QZ.done&&!QZ.hold)nextQ()},ok?CONFIG.autoOk:CONFIG.autoKo)}
function holdQ(){if(!QZ||QZ.hold)return;QZ.hold=true;clearTimeout(QZ.nt);const a=document.querySelector('.auto');if(a)a.remove();toast('Correction gardée : touche Suivante')}
function answerQ(k){
 const q=QZ.list[QZ.i];
 if(QZ.mode=='exam'){QZ.ans[QZ.i]=QZ.ans[QZ.i]===k?null:k;return render()}
 if(QZ.ans[QZ.i]!=null)return;
 QZ.ans[QZ.i]=k;const ok=k==q.a;rec(q,ok);
 if(!QZ.preview&&!QZ.rec&&!canFull(q.s)){S.tqs=S.tqs||{};S.tqs[q.s]=(S.tqs[q.s]||0)+1}
 save();render();scheduleNext(ok);
}
function nextQ(){
 clearTimeout(QZ.nt);
 if(QZ.i<NQZ()-1){QZ.i++;if(QZ.qEnd)QZ.qEnd=NOW()+CONFIG.chronoQ*1000;render()}else finishQ();
}
function prevQ(){if(QZ.i>0){QZ.i--;render()}}
function gotoQ(i){QZ.i=i;closeM();render()}
function startExam(){QZ.intro=false;QZ.t0=NOW();QZ.endAt=NOW()+QZ.limit*1000;render()}
function confirmFinish(){const b=QZ.list.filter((_,i)=>QZ.ans[i]==null).length;modal(`<h3>${QZ.mode=='exam'?'Envoyer la copie ?':'Terminer la série ?'}</h3><p>${b?`Il te reste ${b} question${b>1?'s':''} sans réponse.`:'Toutes les questions ont une réponse.'} Après l'envoi, tu ne pourras plus modifier.</p><button class="go" onclick="closeM();finishQ()">${QZ.mode=='exam'?'Envoyer ma copie':'Terminer'}</button><button class="b2" onclick="closeM()">Continuer</button>`)}
function quitQ(){modal(`<h3>Quitter ?</h3><p>${QZ.mode=='exam'?'Ta copie ne sera pas corrigée.':'Ta progression dans cette série est conservée.'}</p><button class="go" onclick="closeM();exitQ()">Quitter</button><button class="b2" onclick="closeM()">Rester</button>`)}
function exitQ(){clearInterval(TM);if(QZ)clearTimeout(QZ.nt);QZ=null;render()}
function finishQ(){
 if(QZ.done)return;clearInterval(TM);clearTimeout(QZ.nt);QZ.done=true;
 const L2=QZ.list,N=L2.length;let ok=0,wr=0,bl=0;const by={};
 L2.forEach((q,i)=>{const a=QZ.ans[i],g=a===q.a;if(QZ.mode=='exam'&&a!=null&&a>=0)rec(q,g);const k=q.s=='rc'?'Recrutements':SUBN[q.s].n;(by[k]=by[k]||{ok:0,n:0}).n++;if(a==null||a<0){if(a==null)bl++;else wr++}else if(g){ok++;by[k].ok++}else wr++});
 const net=S.set.neg&&QZ.mode=='exam'?Math.max(0,ok-wr):ok,dur=Math.round((NOW()-QZ.t0)/1000),note=net/N*20;
 QZ.res={ok,wr,bl,N,net,note,dur,by};
 const d=S.days[dkey()]||(S.days[dkey()]={n:0,ok:0,m:0,done:{}});d.m=(d.m||0)+Math.max(1,Math.round(dur/60));if(QZ.task&&N>=1)d.done[QZ.task]=1;
 if(QZ.mode=='exam'&&!QZ.preview)S.tests.push({ts:NOW(),n:QZ.title,q:N,ok,note});
 save();render();
}
function toggleMark(){const q=QZ.list[QZ.i];S.marks[q.id]=S.marks[q.id]?0:1;save();render()}
function palette(){modal(`<h3>Palette des questions</h3><div class="pal">${QZ.list.map((q,i)=>`<button class="${i==QZ.i?'cur':''} ${QZ.ans[i]!=null?'an':''} ${S.marks[q.id]?'mk':''}" onclick="gotoQ(${i})">${i+1}</button>`).join('')}</div><div class="lgd"><small><i class="an"></i> Répondue</small><small><i class="mk"></i> Marquée</small><small><i></i> Sans réponse</small></div><button class="b2" onclick="closeM()">Fermer</button>`)}
function signalQ(){const q=QZ.list[QZ.i];window.open(wa('Signalement ConcoursPro. Question : '+q.q+' (id '+q.id+')'),'_blank')}
function quizRender(A){
 const q=QZ.list[QZ.i],N=NQZ();
 if(QZ.done)return resultRender(A);
 if(QZ.intro){const r=QZ.limit/60;A.innerHTML=`<div class="qz"><div class="qtop"><button class="bk" onclick="exitQ()">${ic('x',22)}</button><b>${esc(QZ.title)}</b></div><div class="pg"><div class="card"><h3>Consignes de l'épreuve</h3><ul class="bl"><li>Durée : <b>${r} minutes</b>, ${N} questions à choix multiples.</li><li>Une seule réponse est bonne. ${S.set.neg?'<b>Une mauvaise réponse retire un point.</b>':'Une mauvaise réponse ne retire pas de point (tu peux changer ce réglage).'}</li><li>Tu peux revenir sur tes réponses et marquer les questions douteuses avant d'envoyer ta copie.</li><li>La palette en bas te montre les questions répondues.</li><li>Quand le temps est écoulé, la copie est envoyée automatiquement.</li></ul></div>${QZ.preview?`<div class="note">${ic('info',16)}<div>Aperçu gratuit : ${N} questions. Le Pass Concours ouvre l'épreuve complète.</div></div>`:''}<button class="go" onclick="startExam()">Commencer l'épreuve</button></div></div>`;return}
 const a=QZ.ans[QZ.i],ex=QZ.mode=='exam',sub=q.s=='rc'?'Recrutements':SUBN[q.s].n,done=a!=null&&!ex;
 const letters='ABCD',head=`<div class="qtop"><button class="bk" onclick="quitQ()">${ic('x',22)}</button><div class="qbar"><i style="width:${100*(QZ.i+(done||ex&&a!=null?1:0))/N}%"></i></div><b class="qn">${QZ.i+1}/${N}</b>${QZ.endAt?`<span class="qtm" id="qt">${mmss(Math.max(0,Math.ceil((QZ.endAt-NOW())/1000)))}</span>`:''}</div>`;
 const qtxt=esc(q.q).replace(/^(.)/,'<u>$1</u>');
 A.innerHTML=`<div class="qz">${head}${QZ.qEnd&&!done?`<div class="cbar"><i id="qcb" style="width:100%"></i><span id="qc">${CONFIG.chronoQ}s</span></div>`:''}
 <div class="qb"><div class="qmeta"><span class="pill">${esc(sub)}${q.t&&q.s!='rc'?' · '+esc(q.t):''}</span><button class="mk ${S.marks[q.id]?'on':''}" onclick="toggleMark()">${ic('star',16)} ${S.marks[q.id]?'Marquée':'Marquer'}</button></div>
 <h2 class="qq">${qtxt}</h2>
 <div class="opts">${q.o.map((o,k)=>`<button class="op ${ex?(a===k?'sel':''):(done?(k==q.a?'ok':a===k?'bad':'dim'):'')}" ${done?'disabled':''} onclick="answerQ(${k})"><i>${letters[k]}</i><span>${esc(o)}</span></button>`).join('')}</div>
 ${done?`<div class="fb ${a==q.a?'ok':'bad'}" onclick="holdQ()"><b>${a==q.a?'Bonne réponse !':a<0?'Temps écoulé':'Mauvaise réponse'}</b>${a!=q.a?`<p>La bonne réponse : <b>${letters[q.a]}. ${esc(q.o[q.a])}</b></p>`:''}${q.e?`<p>${esc(q.e)}</p>`:''}<a class="lnk" onclick="event.stopPropagation();signalQ()">Signaler une erreur</a>${QZ.hold?'':`<div class="auto"><i style="animation:fill ${a==q.a?CONFIG.autoOk:CONFIG.autoKo}ms linear forwards"></i></div><small>Passage automatique · touche pour garder la correction</small>`}</div>`:''}</div>
 <div class="qf">${ex?`<button class="b2 sm" onclick="palette()">${ic('grid',16)}</button><button class="b2 sm" onclick="prevQ()" ${QZ.i?'':'disabled'}>${ic('left',16)}</button>${QZ.i<N-1?`<button class="go" onclick="nextQ()">Suivante ${ic('right',16)}</button>`:`<button class="go" onclick="confirmFinish()">Envoyer ma copie</button>`}`:(done?`<button class="go" onclick="nextQ()">${QZ.i<N-1?'Suivante':'Voir mon score'} ${ic('right',16)}</button>`:`<button class="b2" onclick="confirmFinish()">Terminer</button>`)}</div></div>`;
}
function resultRender(A){
 const r=QZ.res,ex=QZ.mode=='exam',pct=Math.round(100*r.ok/r.N);
 const wrong=QZ.list.map((q,i)=>[q,QZ.ans[i]]).filter(([q,a])=>a!==q.a);
 const sub0=QZ.list[0]&&QZ.list[0].s,endTrial=!hasPass()&&!QZ.preview&&!QZ.rec&&sub0&&sub0!='rc'&&trialLeft(sub0)==0;
 A.innerHTML=`<div class="qz"><div class="qtop"><button class="bk" onclick="exitQ()">${ic('x',22)}</button><b>${ex?'Copie envoyée':'Série terminée'}</b></div><div class="pg">
 <div class="rcard"><small>${esc(QZ.title)}</small><div class="rs">${ex?r.note.toFixed(1).replace('.',',')+'<em>/20</em>':r.ok+'<em>/'+r.N+'</em>'}</div><div class="bar big"><i class="${pct<50?'bad':pct<75?'mid':'good'}" style="width:${pct}%"></i></div><b>${pct<50?'Continue, tu progresses':pct<75?'Bien, encore un effort':'Excellent !'}</b></div>
 <div class="g3 k"><div><b>${r.ok}</b><small>bonnes</small></div><div><b>${r.wr}</b><small>fausses</small></div><div><b>${r.bl}</b><small>sans réponse</small></div></div>
 <small class="mut">Temps : ${mmss(r.dur)}${S.set.neg&&ex?' · points négatifs appliqués : '+r.net+' point(s) nets':''}</small>
 ${Object.keys(r.by).length>1?`${sec('PAR MATIÈRE')}<div class="card">${Object.entries(r.by).map(([k,v])=>`<div class="sp"><span>${esc(k)}</span><b>${v.ok}/${v.n}</b></div>`).join('')}</div>`:''}
 ${endTrial||(QZ.preview)?`<div class="gbanner"><b>${QZ.preview?'Aperçu gratuit terminé':'Tes '+CONFIG.gratuitQCM+' QCM gratuits de cette matière sont terminés'}</b><p>Continue ta préparation sans limite avec un pass.</p><button class="go" onclick="exitQ();go('pass:${QZ.rec?'r':'c'}')">Voir le Pass</button></div>`:''}
 ${wrong.length?`${sec('À REVOIR ('+wrong.length+')')}${wrong.slice(0,15).map(([q,a])=>`<div class="card cor"><b>${esc(q.q)}</b><small class="tbad">${a==null?'Sans réponse':a<0?'Temps écoulé':'Ta réponse : '+esc(q.o[a])}</small><small class="tgood">Bonne réponse : ${esc(q.o[q.a])}</small>${q.e?`<small class="mut">${esc(q.e)}</small>`:''}</div>`).join('')}<button class="b2" onclick="startErr()">Refaire mes erreurs</button>`:''}
 <button class="go" onclick="exitQ()">Terminer</button></div></div>`;
}
/* ---------- paiement / codes ---------- */
function needUser(){if(S.user)return false;modal(`<h3>Crée ton compte</h3><p>Le Pass est lié à ton compte. Crée-le en 30 secondes.</p><button class="go" onclick="S.guest=false;save();closeM();render()">Créer mon compte</button>`);return true}
function normTx(raw){
 let id=String(raw||'').toUpperCase().replace(/[^A-Z0-9.]/g,'');
 const m=id.match(/^([A-Z]{2}\d{6})\.?(\d{4})\.?([A-Z]\d{4,6})$/);
 return m?m[1]+'.'+m[2]+'.'+m[3]:id;
}
function checkTx(raw){
 const id=normTx(raw);
 if(!id)return{ok:false,msg:"Entre l'ID de transaction reçu par SMS."};
 if(!new RegExp(CONFIG.txFormat).test(id))return{ok:false,msg:"Ce n'est pas un ID de transaction Orange Money valide. Il ressemble à PP240315.1530.A12345 (2 lettres, la date, l'heure, puis un code). Copie-le depuis le SMS de confirmation."};
 const m=id.match(/^[A-Z]{2}(\d{2})(\d{2})(\d{2})\.(\d{2})(\d{2})\./),y=2000+ +m[1],mo=+m[2],d=+m[3],h=+m[4],mi=+m[5],t=new Date(y,mo-1,d,h,mi);
 if(t.getMonth()!=mo-1||t.getDate()!=d||h>23||mi>59)return{ok:false,msg:"La date ou l'heure contenue dans cet ID est impossible. Vérifie-le."};
 const age=Date.now()-t.getTime();
 if(age<-36e5)return{ok:false,msg:"La date de cet ID est dans le futur. Vérifie-le."};
 if(age>30*DAY)return{ok:false,msg:"Cet ID date de plus de 30 jours. Entre l'ID du paiement que tu viens de faire."};
 if((S.usedTx||[]).includes(id))return{ok:false,msg:"Cet ID de transaction a déjà été utilisé."};
 return{ok:true,id};
}
function txHint(){const e=$('#txh'),v=$('#tx').value;if(!v){e.textContent='';return}const r=checkTx(v);e.className=r.ok?'tgood':'tbad';e.textContent=r.ok?'✓ Format valide : '+r.id:r.msg}
function buy(id){
 if(needUser())return;const p=CONFIG.plans.find(x=>x.id==id);
 modal(`<h3>Payer : ${p.nom}</h3><p>Montant : <b>${fmt(p.prix)} F CFA</b> par Orange Money</p>
 <ol class="steps"><li>Ouvre Orange Money (Max it ou menu USSD).</li><li>Envoie <b>${fmt(p.prix)} F</b> au <b>${CONFIG.receveur}</b>.</li><li>Dans le SMS de confirmation, copie l'<b>ID de transaction</b> (exemple : PP240315.1530.A12345).</li><li>Saisis-le ci-dessous : il est contrôlé.</li></ol>
 <label>Numéro qui a payé</label><div class="tel"><span>${S.user.ind}</span><input id="pt" type="tel" value="${S.user.tel}"></div>
 <label>ID de transaction Orange Money</label><input id="tx" placeholder="PP240315.1530.A12345" autocapitalize="characters" autocomplete="off" oninput="txHint()"><small id="txh"></small>
 <button class="go" onclick="paid('${id}')">J'ai payé</button><button class="b2" onclick="closeM()">Annuler</button>`);
}
function paid(id){
 const n=$('#pt').value.replace(/\D/g,''),r=checkTx($('#tx').value);
 if(n.length<8)return toast('Entre le numéro qui a payé.');
 if(!r.ok){txHint();return toast(r.msg.length>90?"ID de transaction invalide : vérifie le format.":r.msg)}
 S.usedTx=S.usedTx||[];S.usedTx.push(r.id);S.pending={id,tx:r.id,n};save();closeM();go('activate');
}
async function pasteCode(){try{const t=await navigator.clipboard.readText();$('#cd').value=t.replace(/\s/g,'').toUpperCase().slice(0,6)}catch(e){toast('Colle le code à la main.')}}
function unlock(){
 if(needUser())return;
 const c=($('#cd').value||'').replace(/\s/g,'').toUpperCase();S.used=S.used||[];
 if(!/^[A-Z]{3}\d$/.test(c))return toast('Format invalide : 3 lettres + 1 chiffre.');
 if(S.used.includes(c))return toast('Ce code a déjà été utilisé.');
 if(c===mkCode(acct(),'vip'))return grantVip(c);
 const p=CONFIG.plans.find(x=>mkCode(acct(),x.id)===c);
 if(!p)return toast('Code invalide pour ce compte (Réf. '+acct()+').');
 S.used.push(c);newPass(p);
}
function grantVip(c){
 S.used=S.used||[];if(!S.used.includes(c))S.used.push(c);
 S.pass={id:'vip',exp:Date.now()+3650*DAY,all:true,subs:[],fic:[],rec:'full',bonus:0,pend:false};S.pending=null;save();closeM();STACK=[];ROUTE='home';render();
 modal(`<h3>🎁 Accès complet activé</h3><p>Tu as accès gratuitement à tout le contenu de l'application.</p><button class="go" onclick="closeM()">Continuer</button>`);
}
function newPass(p){
 S.pass={id:p.id,exp:Date.now()+365*DAY,all:p.id=='p4',subs:[],fic:[],rec:p.id=='p4'?'full':'none',bonus:0,opt:null,pend:p.id!='p4'};S.pending=null;save();STACK=[];ROUTE='home';render();
 if(p.id=='p4')modal(`<h3>✅ Pass Complet activé</h3><p>Toute l'application est ouverte jusqu'au ${dt(S.pass.exp)}.</p><button class="go" onclick="closeM()">Continuer</button>`);else choosePass();
}
const nSub=P=>P.id=='p1'?(P.opt=='a'?1:0):P.id=='p2'?3:P.id=='p3'?(P.opt=='a'?5:0):0;
const nFic=P=>P.id=='p1'?(P.opt=='a'?1:0):P.id=='p3'?(P.opt=='a'?5:0):0;
function doneMsg(){const P=S.pass,p=CONFIG.plans.find(x=>x.id==P.id)||{nom:'Pass'};P.pend=false;save();closeM();render();modal(`<h3>✅ ${p.nom} activé</h3><p>Actif jusqu'au ${dt(P.exp)}.</p><button class="go" onclick="closeM()">Continuer</button>`)}
function choosePass(){
 const P=S.pass;if(!P||!P.pend)return;
 if(P.id=='p1'&&!P.opt)return modal(`<h3>Choisis ton option</h3><p>Ton pass à 1 000 F te donne l'un des deux avantages :</p><button class="b2 big3" onclick="optP1('a')"><b>1 matière + 1 fiche</b><small>au choix, pendant 12 mois</small></button><button class="b2 big3" onclick="optP1('b')"><b>Toutes les matières</b><small>pendant 5 jours</small></button>`,{lock:1});
 if(P.id=='p3'&&!P.opt)return modal(`<h3>Choisis ton option</h3><p>Ton pass à 5 000 F te donne l'un des deux avantages :</p><button class="b2 big3" onclick="optP3('a')"><b>5 matières + 5 fiches</b><small>+ les tests écrits des Recrutements · 12 mois</small></button><button class="b2 big3" onclick="optP3('b')"><b>Pass Recrutements complet</b><small>tests écrits, tests métiers, entretien, dossier · 12 mois</small></button>`,{lock:1});
 if((P.subs||[]).length<nSub(P))return pickSubs(nSub(P));
 if((P.fic||[]).length<nFic(P))return pickFic(nFic(P));
 doneMsg();
}
function optP1(o){S.pass.opt=o;if(o=='b'){S.pass.exp=Date.now()+5*DAY;S.pass.bonus=S.pass.exp;save();return doneMsg()}save();choosePass()}
function optP3(o){S.pass.opt=o;S.pass.rec=o=='a'?'tests':'full';save();if(o=='b')return doneMsg();choosePass()}
let PK={};
function pickList(o){PK=Object.assign({sel:[]},o);pkView(0)}
function pkView(keep){const n=PK.n;modal(`<h3>${PK.title}</h3><p>${PK.sel.length}/${n} choisi${PK.sel.length>1?'s':''}</p><div class="list">${PK.items.map(it=>`<div class="row" onclick="pkTog('${it.id}')"><span class="ri" style="color:${it.c||'var(--g)'}">${ic(it.ic||'check',20)}</span><div class="rt"><b>${esc(it.n)}</b>${it.s?`<small>${esc(it.s)}</small>`:''}</div><i class="chk ${PK.sel.includes(it.id)?'on':''}">${PK.sel.includes(it.id)?ic('check',14):''}</i></div>`).join('')}</div><button class="go" onclick="pkOk()">Valider mon choix</button>`,{lock:1,keep:keep});}
function pkTog(id){const s=PK.sel;PK.sel=s.includes(id)?s.filter(x=>x!=id):s.length<PK.n?[...s,id]:s;pkView(1)}
function pkOk(){if(PK.sel.length!=PK.n)return toast('Choisis exactement '+PK.n+'.');PK.done(PK.sel)}
function pickSubs(n){pickList({title:n>1?`Choisis tes ${n} matières`:'Choisis ta matière',n,items:SUBS.map(s=>({id:s.id,n:s.n,ic:s.ic,c:s.c})),done:sel=>{S.pass.subs=sel;save();choosePass()}})}
function pickFic(n){pickList({title:`Choisis ${n>1?'tes '+n+' fiches':'ta fiche'}`,n,items:FICHES.filter(f=>!f.free).map(f=>({id:f.id,n:f.n,s:FCATS[f.c],ic:f.ic})),done:sel=>{S.pass.fic=sel;save();choosePass()}})}
function vipAsk(){modal(`<h3>🎁 Code accès gratuit</h3><p>Réservé aux ${CONFIG.gratuits} premiers inscrits. Le code est donné par l'administrateur.</p><input id="cv" maxlength="6" placeholder="Code : 3 lettres + 1 chiffre" autocapitalize="characters"><button class="go" onclick="vipGo()">Valider</button>`)}
function vipGo(){
 if(needUser())return;const c=($('#cv').value||'').replace(/\s/g,'').toUpperCase();S.used=S.used||[];
 if(S.used.includes(c)||c!==mkCode(acct(),'vip'))return toast('Code invalide ou déjà utilisé.');
 grantVip(c);
}
/* ---------- partage ---------- */
function partage(){
 const u=location.href.split('#')[0],t='Prépare tes concours avec '+CONFIG.appName+' : ';
 if(navigator.share)navigator.share({title:CONFIG.appName,text:'Prépare tes concours !',url:u}).catch(()=>{});
 else modal(`<h3>Inviter un ami</h3><a class="go" target="_blank" href="https://wa.me/?text=${encodeURIComponent(t+u)}">WhatsApp</a><button class="b2" onclick="navigator.clipboard&&navigator.clipboard.writeText('${u}');closeM();toast('Lien copié')">Copier le lien</button>`);
}
function mastE(i,ok){S.mast[i]=ok?1:0;S.entI=(i+1)%ENTRETIEN.length;save();render()}
/* ---------- notifications ---------- */
function psync(){try{if('Notification' in window&&Notification.permission=='granted'&&navigator.serviceWorker)navigator.serviceWorker.ready.then(r=>r.periodicSync&&r.periodicSync.register('annonces',{minInterval:12*36e5})).catch(()=>{})}catch(e){}}
function notif(cb){
 if(!('Notification' in window)){toast('Notifications non disponibles sur ce navigateur.');if(typeof cb=='function')cb();return}
 if(Notification.permission=='denied'){render();if(typeof cb=='function')cb();return}
 Notification.requestPermission().then(r=>{if(r=='granted'){psync();navigator.serviceWorker&&navigator.serviceWorker.ready.then(g=>g.showNotification(CONFIG.appName,{body:"✅ Tu seras prévenu dès qu'un nouveau concours est publié.",icon:'logo-192.png'}))}if(typeof cb=='function')cb();else render()});
}
async function metaSave(){try{await (await caches.open('cp-meta')).put('known',new Response(JSON.stringify(aKeys())))}catch(e){}}
function checkNew(){
 const ks=aKeys();if(!S.seenA){S.seenA=ks;save();metaSave();return}
 const nw=annonces().filter(a=>!S.seenA.includes(a[0]));S.seenA=ks;save();metaSave();if(!nw.length)return;
 modal(`<h3>🔔 ${nw.length>1?'Nouveaux concours':'Nouveau concours'}</h3>${nw.map(a=>`<div class="card"><b>${esc(a[0])}</b><small class="mut">${esc(a[1]||'')}</small></div>`).join('')}<button class="go" onclick="closeM();go('conc')">Voir les concours</button>`);
 try{if('Notification' in window&&Notification.permission=='granted')navigator.serviceWorker.ready.then(r=>r.showNotification('🔔 Nouveau concours',{body:nw.map(a=>a[0]).join(' • '),icon:'logo-192.png',badge:'logo-192.png',tag:'concours'}))}catch(e){}
}
/* ---------- compteur d'inscrits (admin seulement) ---------- */
let cntBusy=false;
async function cnt(up){
 const C=CONFIG.compteur;if(!C||cntBusy||(up&&S.counted))return;cntBusy=true;
 try{const r=await fetch('https://api.counterapi.dev/v1/'+C.ns+'/'+C.nom+(up?'/up':''),{cache:'no-store'}),j=await r.json(),n=+(j.count!=null?j.count:j.value);if(isFinite(n)){S.nbIns=n+(C.base||0);if(up){S.counted=true;S.rank=n}save()}}catch(e){}
 cntBusy=false;
}
function cntInner(){const C=CONFIG.compteur||{},n=S.nbIns!=null?S.nbIns:(C.base||0),r=CONFIG.gratuits-n;return `<b style="font-size:24px">${fmt(n)}</b> inscrits au total<br><small>${r>0?`Accès gratuit : encore ${r} place(s) sur ${CONFIG.gratuits}`:`Les ${CONFIG.gratuits} places gratuites sont prises`} · visible uniquement par l'admin</small>`}
/* ---------- admin ---------- */
function adminAsk(){modal(`<h3>Espace admin</h3><input id="ap" type="password" placeholder="Code admin"><button class="go" onclick="$('#ap').value==CONFIG.adminPin?adminPanel():toast('Code incorrect')">Entrer</button>`)}
function adminPanel(){
 S.admin=S.admin||{q:{},a:[],r:[]};S.admin.r=S.admin.r||[];const nq=Object.values(S.admin.q).reduce((a,b)=>a+b.length,0);
 modal(`<div class="card" id="adc">${cntInner()}</div><h3>Ajouter une question</h3><select id="aq">${SUBS.map(s=>`<option value="${s.id}">${s.n}</option>`).join('')}</select><textarea id="aqq" rows="2" placeholder="Question"></textarea>${[0,1,2,3].map(i=>`<input id="ao${i}" placeholder="Choix ${'ABCD'[i]}">`).join('')}<select id="aok"><option value="0">Bonne réponse : A</option><option value="1">Bonne réponse : B</option><option value="2">Bonne réponse : C</option><option value="3">Bonne réponse : D</option></select><textarea id="aqe" rows="3" placeholder="Explication"></textarea><button class="go" onclick="addQ()">Ajouter la question</button>
 <h3>Ajouter un concours ouvert</h3><input id="at" placeholder="Titre"><input id="ad" placeholder="Description / date limite"><input id="al" placeholder="Lien (facultatif)"><button class="go" onclick="addA()">Ajouter le concours</button>
 <h3>Ajouter un avis de recrutement (sociétés d'État)</h3><input id="rt" placeholder="Titre"><input id="rd" placeholder="Description / date limite"><input id="rl" placeholder="Lien (facultatif)"><button class="go" onclick="addR()">Ajouter l'avis</button>
 <p class="mut">${nq} question(s), ${S.admin.a.length} concours, ${S.admin.r.length} avis ajoutés sur cet appareil.</p><button class="b2" onclick="exportX()">Exporter pour tous les utilisateurs</button><button class="b2" onclick="S.admin={q:{},a:[],r:[]};save();closeM()">Vider mes ajouts locaux</button><button class="b2" onclick="closeM()">Fermer</button>`);
 cnt(false).then(()=>{const e=$('#adc');if(e)e.innerHTML=cntInner()});
}
function addQ(){const v=i=>$('#'+i).value.trim(),o=[0,1,2,3].map(i=>v('ao'+i));if(!v('aqq')||o.some(x=>!x)||new Set(o).size<4||!v('aqe'))return toast('Remplis la question, 4 choix différents et l\'explication.');const id=v('aq');(S.admin.q[id]=S.admin.q[id]||[]).push([v('aqq'),o,+v('aok'),v('aqe')]);pushQ(id,'Ajouts',v('aqq'),o,+v('aok'),v('aqe'),0);BYS[id]=BANK.filter(q=>q.s==id);save();adminPanel();toast('Question ajoutée')}
function addA(){if(!$('#at').value.trim())return toast('Titre requis.');S.admin.a.push([$('#at').value.trim(),$('#ad').value.trim(),$('#al').value.trim()]);S.seenA=aKeys();save();adminPanel();toast('Concours ajouté')}
function addR(){if(!$('#rt').value.trim())return toast('Titre requis.');S.admin.r.push([$('#rt').value.trim(),$('#rd').value.trim(),$('#rl').value.trim()]);save();adminPanel();toast('Avis ajouté')}
function exportX(){
 const E=typeof EXTRA!='undefined'?EXTRA:{q:{},a:[],r:[]},q={};
 SUBS.forEach(s=>{const l=(E.q[s.id]||[]).concat(S.admin.q[s.id]||[]);if(l.length)q[s.id]=l});
 const t='const EXTRA='+JSON.stringify({q,a:(E.a||[]).concat(S.admin.a),r:(E.r||[]).concat(S.admin.r||[])})+';';
 modal(`<h3>Exporter</h3><p>Copie ce texte et remplace tout le contenu du fichier <b>extra.js</b> sur GitHub (Commit). Tous les utilisateurs recevront tes ajouts. Ensuite, touche « Vider mes ajouts locaux ».</p><textarea id="ex" rows="8">${esc(t)}</textarea><button class="go" onclick="$('#ex').select();navigator.clipboard&&navigator.clipboard.writeText($('#ex').value);toast('Copié')">Copier</button><button class="b2" onclick="adminPanel()">Retour</button>`);
}
/* ---------- démarrage ---------- */
try{if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js')}catch(e){}
render();
const bt=$('#boot');if(bt)bt.remove();
cnt(!!(S.user&&!S.counted));
setTimeout(()=>{try{checkNew();psync()}catch(e){}},1200);

/* ---------- bouton retour de l'appareil ---------- */
let exiting=false;
const sentinel=()=>{try{history.pushState({cp:1},'')}catch(e){}};
try{history.replaceState({cp:0},'')}catch(e){}sentinel();
window.addEventListener('popstate',()=>{
 if(exiting)return;sentinel();
 const m=$('#m');if(m&&m.style.display=='block'){if(MLOCK){toast('Termine ton choix pour continuer');return}closeM();return}
 if(QZ&&QZ.show){if(QZ.done)exitQ();else if(QZ.intro)exitQ();else quitQ();return}
 if(S.user&&!S.prof&&OB.step>0){OB.step--;render();return}
 if(STACK.length){back();return}
 if(S.user&&S.prof&&ROUTE!='home'){tab('home');return}
 askExit();
});
function askExit(){modal(`<h3>Quitter l'application ?</h3><p>Veux-tu vraiment sortir de ${CONFIG.appName} ?</p><button class="go" onclick="doExit()">Oui, quitter</button><button class="b2" onclick="closeM()">Rester</button>`)}
function doExit(){exiting=true;closeM();try{window.close()}catch(e){}try{history.go(-2)}catch(e){}}
