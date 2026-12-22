/* ConcoursPro v3 – application (fichier unique) */
/* ===== contenu.js ===== */
/* ConcoursPro v2 – structure des contenus */
const SUBS=[
 {id:'cg',n:'Culture générale',ic:'globe',c:'#4aa3ff'},
 {id:'ac',n:'Actualité',ic:'news',c:'#2ec4b6'},
 {id:'fr',n:'Français',ic:'type',c:'#f5a524'},
 {id:'ec',n:'Finances et économie',ic:'coins',c:'#b48bff'},
 {id:'dn',n:'Douane',ic:'box',c:'#ff8a4c'},
 {id:'df',n:'Défense et sécurité',ic:'shield',c:'#ff6b6b'},
 {id:'dr',n:'Droit et institutions',ic:'scale',c:'#6c8cff'},
 {id:'ma',n:'Calcul et maths',ic:'calc',c:'#ff6fae'},
 {id:'lg',n:'Psychotechnique',ic:'grid',c:'#e6c9a8'}];
const SUBN=Object.fromEntries(SUBS.map(s=>[s.id,s]));
const THEMES={
 cg:['Histoire du Burkina','Institutions','Symboles nationaux','Géographie du Burkina','Culture et arts','Économie du Burkina','AES et intégration régionale','Organisations internationales','Géographie de l\'Afrique','Histoire de l\'Afrique','Histoire du monde','Géographie du monde','Littérature','Sciences','Santé et environnement','Sport','Personnalités','Économie'],
 ac:['Burkina Faso 2025-2026','AES et Afrique','Monde','Sport','Sigles et organisations'],
 fr:['Conjugaison','Grammaire et orthographe','Vocabulaire','Figures de style'],
 ec:['Finances publiques','Comptabilité','Économie générale','Calculs financiers'],
 dn:['Notions de douane','Valeur et droits','Régimes douaniers','Commerce et intégration'],
 df:['Sécurité au Burkina','Grades et hiérarchie','Droit humanitaire','Vocabulaire militaire'],
 dr:['Procédure pénale','Institutions','Adages et notions'],
 ma:['Pourcentages et proportions','Calcul numérique','Géométrie','Vitesse et durées','Algèbre'],
 lg:['Suites logiques','Raisonnement logique','Problèmes','Alphabet et codes']};
/* Concours : mix = poids des matières dans le concours blanc */
const NIV={bepc:'BEPC',bac:'BAC',lic:'Licence et plus'};
const CONCOURS=[
 {id:'dn',n:'Douanes',d:'Assistants, contrôleurs, inspecteurs des douanes',ic:'box',blanc:{q:60,min:60},mix:{dn:.3,cg:.15,ac:.15,ec:.1,fr:.1,ma:.1,lg:.1},
  p:[['Assistants des douanes','bepc'],['Contrôleurs des douanes','bac'],['Inspecteurs des douanes','lic']]},
 {id:'df',n:'Défense et paramilitaires',d:'Armée, gendarmerie, police, eaux et forêts, garde pénitentiaire',ic:'shield',blanc:{q:50,min:50},mix:{df:.25,cg:.2,ac:.15,fr:.15,ma:.1,lg:.15},
  p:[['Armée','bepc'],['Gendarmerie','bepc'],['Police nationale','bepc'],['Eaux et forêts','bepc'],['Garde de sécurité pénitentiaire','bepc']]},
 {id:'ij',n:'Justice',d:'Greffiers, secrétaires des greffes et parquets',ic:'scale',blanc:{q:60,min:60},mix:{dr:.3,cg:.2,ac:.15,fr:.2,lg:.15},
  p:[['Greffiers','lic'],['Secrétaires des greffes et parquets','bac']]},
 {id:'if',n:'IFPB (ex-ENAREF)',d:'Institut des finances publiques du Burkina · cycles A, B, C',ic:'coins',blanc:{q:60,min:60},mix:{ec:.3,cg:.15,ac:.15,fr:.1,ma:.15,lg:.15},
  p:[['Cycle A · Licence : inspecteurs du Trésor, des impôts, administrateurs des services financiers','lic'],['Cycle B · BAC : contrôleurs du Trésor, des impôts, des services financiers','bac'],['Cycle C · BEPC : agents de recouvrement, d\'assiette, adjoints des services financiers','bepc']]},
 {id:'sa',n:'Santé',d:'Infirmiers, sages-femmes et maïeuticiens · formation à l\'ENSP',ic:'heart',blanc:{q:50,min:50},mix:{cg:.3,ac:.15,fr:.2,ma:.15,lg:.2},p:[['Infirmiers','bac'],['Sages-femmes et maïeuticiens','bac']]},
 {id:'en',n:'Enseignement',d:'Professeurs des écoles (ENEP), professeurs certifiés (ENS)',ic:'book',blanc:{q:50,min:50},mix:{cg:.3,fr:.3,ac:.1,ma:.15,lg:.15},p:[['Instituteurs / professeurs des écoles','bac'],['Professeurs certifiés','lic']]},
 {id:'ad',n:'Administration',d:'Attachés et secrétaires administratifs, travail, GRH, archives',ic:'file',blanc:{q:50,min:50},mix:{dr:.2,cg:.25,ac:.15,fr:.25,lg:.15},p:[['Attachés d\'administration','lic'],['Secrétaires administratifs','bac']]},
 {id:'cp',n:'Concours professionnels',d:'Agents en service · promotion, changement de catégorie ou de corps',ic:'chart',blanc:{q:50,min:50},mix:{cg:.25,dr:.2,fr:.25,ac:.15,ma:.15},p:[['Promotion ou changement de corps','bac']]},
 {id:'so',n:'Recrutements des sociétés d\'État',d:'Sociétés d\'État : tests écrits, tests métiers, entretien, dossier',ic:'briefcase',blanc:{q:40,min:40},mix:{cg:.3,lg:.3,fr:.2,ma:.2},p:[],rec:true},
 {id:'au',n:'Autre concours direct',d:'Tronc commun : culture générale, français, psychotechnique',ic:'doc',blanc:{q:50,min:50},mix:{cg:.3,ac:.15,fr:.25,ma:.15,lg:.15},p:[['Tronc commun','bac']]}];
const CONC=Object.fromEntries(CONCOURS.map(c=>[c.id,c]));
const QUOTES=[
{t:"La constance bat le talent",c:"#0f5c63",x:"Beaucoup de candidats pensent que ceux qui réussissent sont plus intelligents que les autres. C'est rarement vrai. Ceux qui réussissent sont presque toujours ceux qui reviennent chaque jour, même fatigués, même découragés, même quand personne ne les voit travailler. Vingt questions par jour, c'est peu, mais en trois mois cela fait près de deux mille questions comprises et retenues. Ne cherche pas la journée parfaite : cherche la journée faite. Un petit pas répété chaque jour t'emmène plus loin qu'un grand effort suivi de l'abandon."},
{t:"Ton échec d'hier n'est pas ton verdict",c:"#7a2336",x:"Tu as raté un concours, une épreuve, une série de questions ? Cela fait mal, et c'est normal. Mais regarde cela autrement : chaque erreur te montre exactement ce qu'il te reste à apprendre. Les candidats qui finissent par réussir ne sont pas ceux qui n'ont jamais échoué, ce sont ceux qui ont transformé chaque échec en leçon. Relis tes erreurs, comprends pourquoi tu t'es trompé, puis recommence plus fort. Le jour de l'épreuve, tu seras content d'avoir déjà fait ces erreurs ici."},
{t:"Réussir avec honnêteté",c:"#2f3f8f",x:"Dans notre pays, des milliers de jeunes se préparent avec sérieux, sans raccourci et sans intermédiaire. Si on te propose d'acheter une place ou des sujets à l'avance, refuse : c'est une arnaque, et ce n'est pas la manière dont tu veux commencer ta carrière. Un poste obtenu par la fraude ne te donne ni la confiance, ni le respect, ni la compétence dont tu auras besoin. Un poste obtenu par ton travail, lui, personne ne pourra te l'enlever. Prépare-toi avec fierté : ta réussite sera vraiment la tienne."},
{t:"Le temps est ton meilleur allié",c:"#8a5a12",x:"Tu n'as pas besoin de dix heures d'étude par jour. Tu as besoin d'une heure sérieuse, sans téléphone, sans bruit, sans distraction. Fixe un horaire, toujours le même, et protège-le comme un rendez-vous important. Au début, ce sera difficile ; après deux semaines, ce sera devenu une habitude ; après deux mois, cela fera partie de toi. Les concours se gagnent souvent pendant les mois où personne ne regarde, quand tu travailles seul pendant que les autres se disent qu'il est encore trop tôt. Commence aujourd'hui, pas demain."},
{t:"Crois en ce que tu construis",c:"#5d2e86",x:"Il y aura des soirs où tu te demanderas si tout cela en vaut la peine. Souviens-toi pourquoi tu as commencé : aider ta famille, avoir un métier qui a du sens, servir ton pays, être fier de toi. Ce but est plus grand que ta fatigue d'aujourd'hui. Tu ne cours pas contre les autres candidats, tu avances contre ta propre hésitation. Chaque série terminée, chaque fiche lue, chaque erreur comprise est une brique posée. Un jour, tu regarderas le mur construit et tu seras surpris de la hauteur atteinte."},
{t:"Le jour J se prépare avant",c:"#9a3d1c",x:"Le jour de l'épreuve, le calme est une arme. Arrive tôt, respire profondément, lis les consignes jusqu'au bout, puis commence par ce que tu sais. Si une question te bloque, laisse-la et passe à la suivante : tu y reviendras avec la tête reposée. Ne laisse pas une seule difficulté voler le temps de dix questions faciles. Garde de la lucidité jusqu'à la dernière minute et relis tes réponses. Tout ce que tu fais ici, les concours blancs, le chrono, les révisions, sert à ce que ce jour te paraisse presque familier."}];

/* Classement des anciennes questions par thème */
const AFR=/Rwanda|Côte d'Ivoire|Kenya|Niger\b|Niamey|Maroc|Rabat|Soudan|Khartoum|Algérie|Alger|Sénégal|Dakar|Cap-Vert|Praia|Sierra Leone|Freetown|Ouagadougou|Burkina|Mali|Bamako|Ghana|Accra|Togo|Lomé|Bénin|Porto|Nigeria|Abuja|Cameroun|Yaoundé|Gabon|Libreville|Congo|Kinshasa|Brazzaville|Tchad|N'Djamena|Guinée|Conakry|Mauritanie|Nouakchott|Tunisie|Tunis|Égypte|Caire|Éthiopie|Addis|Angola|Luanda|Zambie|Lusaka|Zimbabwe|Harare|Namibie|Botswana|Gaborone|Mozambique|Maputo|Tanzanie|Dodoma|Ouganda|Kampala|Madagascar|Antananarivo|Libéria|Monrovia|Gambie|Banjul|Burundi|Gitega|Somalie|Mogadiscio|Libye|Tripoli|Afrique|Malawi|Lilongwe|Lesotho|Eswatini|Djibouti|Érythrée|Asmara|Comores|Moroni|Maurice|Seychelles|Centrafrique|Bangui|Soudan du Sud|Juba|Sao Tomé|Guinée-Bissau|Bissau/i;
function themeOf(s,q){
 const t=q;
 if(s=='cg'){
  if(/Burkina|Ouagadougou|Haute-Volta/i.test(t))return /capitale|Ouagadougou est/.test(t)?'Géographie du Burkina':'Histoire du Burkina';
  if(/capitale|est la capitale/.test(t))return AFR.test(t)?'Géographie de l\'Afrique':'Géographie du monde';
  if(/monnaie/i.test(t))return 'Économie';
  if(/auteur|roman|poète|écrivain/i.test(t))return 'Littérature';
  if(/symbole chimique|élément|chimique|atome|planète/i.test(t))return 'Sciences';
  if(/Union africaine|ONU|traité|siège|organisation|OTAN|Commission/i.test(t))return 'Organisations internationales';
  if(/Afrique|OUA|apartheid/i.test(t))return 'Histoire de l\'Afrique';
  return 'Histoire du monde';}
 if(s=='ac')return 'Sigles et organisations';
 if(s=='fr'){if(/Conjugu/.test(t))return 'Conjugaison';if(/oxymore|métaphore|figure|comparaison|hyperbole|litote|antithèse|allégorie|personnification|euphémisme/i.test(t))return 'Figures de style';if(/synonyme|antonyme|homonyme|sens du mot|paronyme|signifie|contraire/i.test(t))return 'Vocabulaire';return 'Grammaire et orthographe'}
 if(s=='ec'){if(/PIB|inflation|chômage|balance|taux directeur|multiplicateur|déflateur|indice des prix|croissance|épargne|monétaire|banque centrale/i.test(t))return 'Économie générale';if(/bilan|résultat|amort|charges|produits|seuil|capital|stock|trésorerie|compte|actif|passif|débit|crédit|SYSCOHADA/i.test(t))return 'Comptabilité';return 'Calculs financiers'}
 if(s=='dn'){if(/CAF|FOB|TVA|DD|TEC|redevance|droit de douane|taux|valeur/i.test(t))return 'Valeur et droits';if(/régime|admission|transit|entrepôt|réexport|perfectionnement/i.test(t))return 'Régimes douaniers';return 'Notions de douane'}
 if(s=='df'){if(/grade|Sous-lieutenant|Général|Colonel|Adjudant|sous-officier|officier/i.test(t))return 'Grades et hiérarchie';if(/Convention|droit|Charte|ONU|humanitaire|génocide|crime/i.test(t))return 'Droit humanitaire';return 'Vocabulaire militaire'}
 if(s=='dr'){return /adage|signifie|Nullum|Ultra|Habeas|Dura|Bona|facit/i.test(t)?'Adages et notions':'Institutions'}
 if(s=='ma'){if(/Aire|Périmètre|volume|triangle|cercle|rectangle|carré|diagonale/i.test(t))return 'Géométrie';if(/km|vitesse|heure|durée|minutes/i.test(t))return 'Vitesse et durées';if(/%|pour cent|proportion|réduction|intérêt|augmentation|remise|Combien font/i.test(t))return 'Pourcentages et proportions';if(/Résoudre|équation|x\b|inconnu/i.test(t))return 'Algèbre';return 'Calcul numérique'}
 if(s=='lg'){if(/alphabet|A=1|lettre|mot /i.test(t))return 'Alphabet et codes';if(/Suite|suite|intrus/.test(t))return 'Suites logiques';if(/âge|ans|train|km\/h|travaille|robinet/i.test(t))return 'Problèmes';return 'Raisonnement logique'}
 return '';
}

;
/* ===== data.js ===== */
/* Banque de base (questions historiques) */
const QB={
cg:[["Quel traité de 1957 a créé la Communauté économique européenne ?",["Maastricht","Rome","Lisbonne","Paris"],1,"Le traité de Rome (1957)."],
["Le siège de l'Union africaine est situé à :",["Abuja","Addis-Abeba","Abidjan","Nairobi"],1,"Addis-Abeba (Éthiopie)."],
["Le Burkina Faso a adopté son nom actuel en :",["1960","1974","1984","1991"],2,"4 août 1984, sous Thomas Sankara."]],
ac:[["L'Alliance des États du Sahel (AES) regroupe :",["Burkina, Mali, Niger","Mali, Niger, Tchad","Burkina, Niger, Togo","Mali, Mauritanie, Sénégal"],0,"Burkina Faso, Mali et Niger."],
["Le franc CFA de l'UEMOA est émis par :",["BEAC","BCEAO","BAD","Banque mondiale"],1,"La BCEAO (Dakar)."],
["Le secrétariat de la ZLECAf est établi à :",["Accra","Addis-Abeba","Nairobi","Kigali"],0,"Accra (Ghana)."]],
df:[["Le droit de légitime défense est consacré par quel article de la Charte de l'ONU ?",["2","27","51","103"],2,"Article 51."],
["Les Conventions de 1949 relèvent :",["Du droit international humanitaire","Du droit de la mer","Du droit diplomatique","Du droit pénal international"],0,"Conventions de Genève."],
["Quel grade est le plus élevé ?",["Commandant","Lieutenant-colonel","Capitaine","Colonel"],3,"Colonel > Lt-colonel > Commandant > Capitaine."]],
ec:[["Le PIB mesure :",["Les exportations nettes","La valeur ajoutée produite sur un territoire","Le revenu national brut","La dette publique"],1,"Somme des valeurs ajoutées."],
["Une hausse du taux directeur tend à :",["Freiner le crédit","Stimuler l'inflation","Dévaluer la monnaie","Augmenter la masse monétaire"],0,"Le crédit devient plus cher."],
["Le multiplicateur keynésien est égal à :",["1/(1−s)","1/s, s étant la propension à épargner","c×s","1+c"],1,"k = 1/(1−c) = 1/s."]],
dn:[["Le Système harmonisé identifie les marchandises avec combien de chiffres (niveau international) ?",["4","6","8","10"],1,"6 chiffres."],
["La méthode principale d'évaluation en douane (OMC) repose sur :",["La valeur transactionnelle","Le poids","Le pays d'origine","La valeur de revente"],0,"Accord sur l'évaluation en douane, art. 1."],
["Importer temporairement pour transformer puis réexporter relève de :",["Transit","Admission temporaire pour perfectionnement actif","Entrepôt","Mise à la consommation"],1,"Perfectionnement actif."]],
dr:[["« Nullum crimen sine lege » signifie :",["Pas de crime sans loi","Nul n'est censé ignorer la loi","La loi est dure mais c'est la loi","Pas de peine sans juge"],0,"Principe de légalité."],
["La prescription extinctive :",["Crée un droit par le temps","Éteint le droit d'agir par l'écoulement du temps","Suspend un contrat","Annule un jugement"],1,"Elle éteint l'action."],
["Au sommet de la hiérarchie des normes internes se trouve :",["La loi","Le règlement","La Constitution","Le décret"],2,"Kelsen."]],
ma:[["Somme des 20 premiers entiers naturels non nuls :",["190","200","210","420"],2,"20×21/2 = 210."],
["100 000 F placés 2 ans à 10 % (intérêts composés) donnent :",["120 000","121 000","110 000","122 000"],1,"100000×1,1²."],
["log₁₀(1000)+ln(e²) =",["3","5","6","8"],1,"3+2."]],
fr:[["Les efforts qu'il a ___ ont payé.",["fourni","fournis","fournies","fournit"],1,"COD « efforts » placé avant : accord."],
["« Cette obscure clarté » est :",["Une litote","Un oxymore","Une hyperbole","Une métonymie"],1,"Deux termes contraires."],
["Il faut que tu ___ demain.",["viens","viennes","viendras","viendrais"],1,"Subjonctif après « il faut que »."]],
lg:[["Suite : 2, 6, 12, 20, 30, ?",["40","42","44","36"],1,"n(n+1) : 6×7=42."],
["Tous les A sont B ; certains B sont C. Conclusion certaine :",["Certains A sont C","Tous les A sont C","Aucune conclusion certaine entre A et C","Aucun A n'est C"],2,"Syllogisme invalide."],
["Un train à 120 km/h parcourt 90 km en :",["30 min","45 min","50 min","60 min"],1,"90/120 = 0,75 h."]]};
// Banques supplémentaires : chaque fichier js/qb/<id>.js fait QB.<id>.push([...])

;
/* ===== gen.js ===== */
// Générateur de QCM déterministe : les 25 premiers de chaque matière sont toujours les mêmes (essai gratuit).
let r=Math.random;
const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const sh=a=>a.map(x=>[r(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
const ri=(a,b)=>a+Math.floor(r()*(b-a+1)),pk=a=>a[Math.floor(r()*a.length)];
const nf=n=>(Math.round(n*100)/100).toLocaleString('fr-FR').replace(/[\u202f\u00a0]/g,' ');
const mk=(q,g,b,e)=>{g=String(g);b=[...new Set(b.map(String))].filter(x=>x!==g);if(b.length<3)return null;const o=sh([g,...sh(b).slice(0,3)]);return[q,o,o.indexOf(g),e||'']};
const nb=v=>{const I=Number.isInteger(v),d=Math.max(I?1:.1,Math.abs(v)*.1);return[v+d,v-d,v+2*d,v-2*d,v*2,v/2,v+3*d,v*1.5,v+1,v-1,v+10,v*.9].map(x=>I?Math.round(x):Math.round(x*100)/100).filter(x=>x!==v&&(v<0||x>=0)&&(Math.abs(v)<50||Math.abs(x-v)>=Math.abs(v)*.05))};
const nq=(q,v,e)=>mk(q,nf(v),nb(v).map(nf),e);
const gcd=(a,b)=>b?gcd(b,a%b):a;
function PQ(s,f,rv,o){const t=s.split(';').map(x=>x.split('|')),c={};t.forEach(x=>c[x[1]]=(c[x[1]]||0)+1);
 t.forEach(x=>{const e=x[0]+' : '+x[1];let q=mk(f(x[0]),x[1],t.map(y=>y[1]),e);q&&o.push(q);
  if(rv&&c[x[1]]==1){q=mk(rv(x[1]),x[0],t.map(y=>y[0]),e);q&&o.push(q)}})}
function YR(s,f,o){s.split(';').forEach(x=>{const[a,y]=x.split('|'),n=+y,q=mk(f(a),n,[n+1,n-1,n+2,n-2,n+3,n-3,n+5,n-5],a+' : '+n);q&&o.push(q)})}
function fill(id,tp,fx,N=1700){r=rng([...id].reduce((a,c)=>a*31+c.charCodeAt(0)|0,7));const o=[],seen=new Set(QB[id].map(q=>q[0])),add=q=>{if(q&&!seen.has(q[0])){seen.add(q[0]);o.push(q)}};
 (fx?fx():[]).forEach(add);for(let n=0;tp&&o.length<N&&n<N*40;n++)add(pk(tp)());QB[id].push(...sh(o).slice(0,N))}

// ---------- CULTURE GÉNÉRALE ----------
const CAP="France|Paris;Allemagne|Berlin;Italie|Rome;Espagne|Madrid;Portugal|Lisbonne;Belgique|Bruxelles;Suisse|Berne;Canada|Ottawa;Brésil|Brasilia;Argentine|Buenos Aires;Australie|Canberra;Japon|Tokyo;Chine|Pékin;Inde|New Delhi;Russie|Moscou;Turquie|Ankara;Égypte|Le Caire;Maroc|Rabat;Algérie|Alger;Tunisie|Tunis;Sénégal|Dakar;Mali|Bamako;Niger|Niamey;Burkina Faso|Ouagadougou;Côte d'Ivoire|Yamoussoukro;Ghana|Accra;Togo|Lomé;Bénin|Porto-Novo;Nigeria|Abuja;Cameroun|Yaoundé;Gabon|Libreville;Congo|Brazzaville;RD Congo|Kinshasa;Tchad|N'Djamena;Guinée|Conakry;Mauritanie|Nouakchott;Kenya|Nairobi;Éthiopie|Addis-Abeba;Tanzanie|Dodoma;Angola|Luanda;Madagascar|Antananarivo;Rwanda|Kigali;Libye|Tripoli;Soudan|Khartoum;Ouganda|Kampala;Zambie|Lusaka;Sierra Leone|Freetown;Liberia|Monrovia;Gambie|Banjul;Cap-Vert|Praia;Mexique|Mexico;Pérou|Lima;Chili|Santiago;Colombie|Bogota;Cuba|La Havane;Pologne|Varsovie;Grèce|Athènes;Norvège|Oslo";
const MON="Japon|Yen;Royaume-Uni|Livre sterling;Suisse|Franc suisse;Nigeria|Naira;Ghana|Cedi;Kenya|Shilling kényan;Afrique du Sud|Rand;Maroc|Dirham;Algérie|Dinar algérien;Égypte|Livre égyptienne;Inde|Roupie;Chine|Yuan;Russie|Rouble;Brésil|Réal;Mexique|Peso mexicain;Turquie|Livre turque;Éthiopie|Birr;Guinée|Franc guinéen;Mauritanie|Ouguiya;Gambie|Dalasi;Zambie|Kwacha;Angola|Kwanza;Pologne|Zloty;Suède|Couronne suédoise";
const CHI="Fe|Fer;Au|Or;Ag|Argent;Na|Sodium;K|Potassium;Pb|Plomb;Cu|Cuivre;Hg|Mercure;Sn|Étain;Zn|Zinc;He|Hélium;Ne|Néon;N|Azote;O|Oxygène;H|Hydrogène;C|Carbone;Ca|Calcium;Cl|Chlore;S|Soufre;P|Phosphore;Mg|Magnésium;Al|Aluminium;Li|Lithium;Si|Silicium;I|Iode;Ni|Nickel";
const AUT="Les Misérables|Victor Hugo;Germinal|Émile Zola;Le Petit Prince|Antoine de Saint-Exupéry;L'Étranger|Albert Camus;Les Fleurs du mal|Charles Baudelaire;Le Rouge et le Noir|Stendhal;Madame Bovary|Gustave Flaubert;Candide|Voltaire;Le Cid|Pierre Corneille;Phèdre|Jean Racine;Tartuffe|Molière;Les Soleils des indépendances|Ahmadou Kourouma;Une si longue lettre|Mariama Bâ;L'Enfant noir|Camara Laye;Le monde s'effondre|Chinua Achebe;Le Devoir de violence|Yambo Ouologuem;Crépuscule des temps anciens|Nazi Boni;L'Aventure ambiguë|Cheikh Hamidou Kane;Le Père Goriot|Honoré de Balzac;Le Comte de Monte-Cristo|Alexandre Dumas;Les Fables|Jean de La Fontaine;Cahier d'un retour au pays natal|Aimé Césaire;Hamlet|William Shakespeare;Don Quichotte|Cervantès";
const IND="Ghana|1957;Guinée|1958;Sénégal|1960;Mali|1960;Côte d'Ivoire|1960;Niger|1960;Togo|1960;Bénin|1960;Burkina Faso|1960;Cameroun|1960;Tchad|1960;Nigeria|1960;Madagascar|1960;Gabon|1960;Congo|1960;Mauritanie|1960;Algérie|1962;Ouganda|1962;Kenya|1963;Zambie|1964;Gambie|1965;Angola|1975;Mozambique|1975;Cap-Vert|1975;Zimbabwe|1980;Namibie|1990;Soudan|1956;Maroc|1956;Tunisie|1956";
// ---------- ACTUALITÉ / INSTITUTIONS ----------
const ORG="UEMOA|Union économique et monétaire ouest-africaine;CEDEAO|Communauté économique des États de l'Afrique de l'Ouest;BCEAO|Banque centrale des États de l'Afrique de l'Ouest;BOAD|Banque ouest-africaine de développement;UA|Union africaine;ONU|Organisation des Nations unies;OMS|Organisation mondiale de la santé;OMC|Organisation mondiale du commerce;FMI|Fonds monétaire international;UNESCO|Organisation des Nations unies pour l'éducation, la science et la culture;FAO|Organisation des Nations unies pour l'alimentation et l'agriculture;OIT|Organisation internationale du travail;OTAN|Organisation du traité de l'Atlantique Nord;CEMAC|Communauté économique et monétaire de l'Afrique centrale;BAD|Banque africaine de développement;AES|Alliance des États du Sahel;OHADA|Organisation pour l'harmonisation en Afrique du droit des affaires;UNICEF|Fonds des Nations unies pour l'enfance;HCR|Haut-Commissariat des Nations unies pour les réfugiés;PAM|Programme alimentaire mondial;PNUD|Programme des Nations unies pour le développement;CPI|Cour pénale internationale;CIJ|Cour internationale de justice;OIF|Organisation internationale de la francophonie;OUA|Organisation de l'unité africaine;CILSS|Comité permanent inter-États de lutte contre la sécheresse dans le Sahel;OPEP|Organisation des pays exportateurs de pétrole;ZLECAf|Zone de libre-échange continentale africaine";
const SIE="UEMOA|Ouagadougou;CEDEAO|Abuja;BCEAO|Dakar;BOAD|Lomé;UA|Addis-Abeba;ONU|New York;OMS|Genève;OMC|Genève;FMI|Washington;UNESCO|Paris;FAO|Rome;OIT|Genève;OTAN|Bruxelles;CEMAC|Bangui;BAD|Abidjan;OHADA|Yaoundé;UNICEF|New York;HCR|Genève;PAM|Rome;PNUD|New York;CPI|La Haye;CIJ|La Haye;OIF|Paris;CILSS|Ouagadougou;OPEP|Vienne;ZLECAf|Accra";
const FON="UA|2002;OUA|1963;ONU|1945;CEDEAO|1975;UEMOA|1994;OMC|1995;OTAN|1949;FMI|1944;UNESCO|1945;OMS|1948;BAD|1964;BCEAO|1962;UNICEF|1946;OPEP|1960;OHADA|1993;CEMAC|1994";
// ---------- DÉFENSE ----------
const GR=["Sous-lieutenant","Lieutenant","Capitaine","Commandant","Lieutenant-colonel","Colonel","Général de brigade","Général de division","Général de corps d'armée","Général d'armée"],SO=["Sergent","Sergent-chef","Adjudant","Adjudant-chef","Major"];
const DEF="Légitime défense|riposte proportionnée à une attaque injustifiée et actuelle;Casque bleu|soldat placé sous l'autorité de l'ONU en mission de paix;Cessez-le-feu|arrêt temporaire des hostilités;Armistice|accord mettant fin aux combats;Capitulation|reddition d'une armée;Contre-espionnage|protection contre l'espionnage adverse;Renseignement|recueil et analyse d'informations utiles à la décision;Logistique|approvisionnement et soutien des forces;Embuscade|attaque surprise depuis une position dissimulée;Reconnaissance|mission d'observation de l'ennemi et du terrain;Guérilla|guerre de harcèlement menée par de petits groupes mobiles;Terrorisme|violence visant à terroriser pour un but politique;Neutralité|non-participation d'un État à un conflit;Désarmement|réduction ou suppression des armements;Cyberdéfense|protection des systèmes d'information;Mercenaire|combattant étranger recruté pour un gain personnel;Prisonnier de guerre|combattant capturé protégé par les Conventions de Genève;Zone démilitarisée|espace où toute présence militaire est interdite;Blindé|véhicule de combat protégé par un blindage;Mobilisation|mise sur pied de guerre des forces et ressources";
// ---------- DROIT ----------
const LAT="Nullum crimen sine lege|pas de crime sans loi;Nulla poena sine lege|pas de peine sans loi;Pacta sunt servanda|les conventions doivent être respectées;Non bis in idem|nul ne peut être jugé deux fois pour les mêmes faits;In dubio pro reo|le doute profite à l'accusé;Res judicata|chose jugée;Actori incumbit probatio|la preuve incombe au demandeur;Fraus omnia corrumpit|la fraude corrompt tout;Lex specialis derogat generali|la loi spéciale déroge à la loi générale;Habeas corpus|protection contre la détention arbitraire;Ultra petita|au-delà de ce qui est demandé;Intuitu personae|en considération de la personne;Ex aequo et bono|selon l'équité;Jus cogens|norme impérative du droit international;Bona fide|de bonne foi;Ignorantia legis non excusat|nul n'est censé ignorer la loi;Dura lex sed lex|la loi est dure mais c'est la loi;Error communis facit jus|l'erreur commune fait le droit";
const DRC="Personnalité juridique|aptitude à être titulaire de droits et d'obligations;Capacité de jouissance|aptitude à être titulaire de droits;Capacité d'exercice|aptitude à exercer soi-même ses droits;Contrat synallagmatique|contrat créant des obligations réciproques;Contrat unilatéral|contrat où une seule partie s'oblige;Crime|infraction la plus grave;Délit|infraction de gravité moyenne;Contravention|infraction la moins grave;Prescription acquisitive|acquisition d'un droit par une possession prolongée;Tutelle|protection d'un mineur ou d'un majeur incapable;Servitude|charge imposée à un fonds au profit d'un autre fonds;Usufruit|droit d'user et de jouir d'un bien appartenant à autrui;Dol|manœuvres frauduleuses viciant le consentement;Hypothèque|sûreté réelle portant sur un immeuble;Gage|sûreté réelle portant sur un meuble;Cautionnement|engagement de payer la dette d'autrui;Recours pour excès de pouvoir|demande d'annulation d'un acte administratif;Séparation des pouvoirs|distinction des pouvoirs législatif, exécutif et judiciaire;Ratification|acte par lequel un État s'engage à respecter un traité;Extradition|remise d'une personne à un autre État pour être jugée;Flagrant délit|infraction qui se commet ou vient de se commettre";
// ---------- ÉCONOMIE ----------
const ECD="Inflation|hausse générale et durable des prix;Déflation|baisse générale et durable des prix;Stagflation|stagnation de l'activité accompagnée d'inflation;PIB|valeur ajoutée produite sur un territoire en un an;Monopole|marché avec un seul offreur;Oligopole|marché avec un petit nombre d'offreurs;Taux d'intérêt|prix de l'argent emprunté;Déficit budgétaire|dépenses publiques supérieures aux recettes;Dette publique|ensemble des emprunts de l'État;Balance commerciale|écart entre exportations et importations de biens;Amortissement|constatation de la dépréciation d'un bien;Actif|ce que possède l'entreprise;Passif|ce que doit l'entreprise;Bilan|photographie du patrimoine d'une entreprise;Compte de résultat|produits et charges d'un exercice;Dividende|part des bénéfices versée aux actionnaires;Action|titre de propriété d'une part du capital;Obligation|titre de créance;Politique monétaire|action sur la masse monétaire et le crédit;Politique budgétaire|action par les recettes et dépenses publiques;Croissance|augmentation durable de la production;Épargne|part du revenu non consommée;Investissement|dépense visant à accroître le capital productif;Devise|monnaie étrangère;Dévaluation|baisse officielle de la valeur d'une monnaie;Taux de change|prix d'une monnaie exprimé en une autre";
// ---------- DOUANE ----------
const DNT="SH|Système harmonisé de désignation et de codification des marchandises;TEC|Tarif extérieur commun;CAF|Coût, assurance, fret;FOB|Free on board (franco à bord);OMD|Organisation mondiale des douanes;DD|Droit de douane;TVA|Taxe sur la valeur ajoutée;RS|Redevance statistique;PCS|Prélèvement communautaire de solidarité;EXW|Ex Works (départ usine);DDP|Rendu droits acquittés;Transit|circulation de marchandises sous contrôle douanier d'un point à un autre;Entrepôt sous douane|stockage de marchandises sans paiement des droits;Admission temporaire|importation temporaire en suspension des droits;Drawback|remboursement des droits à la réexportation;Contrebande|introduction ou sortie frauduleuse de marchandises;Dédouanement|accomplissement des formalités douanières;Origine|pays où la marchandise a été produite ou transformée;Biens sociaux essentiels|taxés à 0 % (TEC);Biens de consommation finale|taxés à 20 % (TEC);Intrants et produits intermédiaires|taxés à 10 % (TEC)";
// ---------- FRANÇAIS ----------
const SYN="Maison|Demeure;Ami|Camarade;Peur|Crainte;Colère|Courroux;Malin|Rusé;Brave|Vaillant;Rapide|Véloce;Ancien|Antique;Aider|Secourir;Finir|Achever;Commencer|Débuter;Cacher|Dissimuler;Montrer|Exhiber;Détester|Haïr;Demander|Solliciter;Prier|Implorer;Choisir|Opter;Fatigué|Las;Joli|Charmant;Pauvre|Indigent";
const ANT="Grand|Petit;Riche|Pauvre;Ouvrir|Fermer;Accepter|Refuser;Début|Fin;Victoire|Défaite;Guerre|Paix;Joie|Tristesse;Courage|Lâcheté;Généreux|Avare;Amont|Aval;Abondance|Pénurie;Éloge|Critique;Hausse|Baisse;Construire|Détruire;Autoriser|Interdire;Rapide|Lent;Clair|Obscur;Vrai|Faux;Exagérer|Minimiser;Rare|Fréquent;Gain|Perte;Union|Division;Courageux|Peureux;Présent|Absent";
const HOM=[["Il ___ réussi son concours.","a",["à","as","ah"]],["Je vais ___ Ouagadougou.","à",["a","as","ah"]],["Pierre ___ Marie sont amis.","et",["est","ait","ai"]],["Il ___ très fatigué.","est",["et","ai","es"]],["Ils ___ réussi.","ont",["on","ons","om"]],["___ ne sait jamais.","On",["Ont","Ons","Om"]],["Ils ___ nombreux.","sont",["son","sons","somme"]],["Il range ___ sac.","son",["sont","sons","som"]],["Je n'aime pas ___ chaussures.","ces",["ses","c'est","s'est"]],["Il a perdu ___ clés.","ses",["ces","c'est","s'est"]],["___ un bon élève.","C'est",["S'est","Ces","Ses"]],["Il ___ levé tôt.","s'est",["c'est","ces","ses"]],["Du thé ___ du café ?","ou",["où","ous","hou"]],["___ habites-tu ?","Où",["Ou","Ous","Hou"]],["Elle est ___, devant moi.","là",["la","l'a","las"]],["Il ___ vu hier.","l'a",["la","là","las"]],["Ils ont pris ___ affaires.","leurs",["leur","leure","leures"]],["Il est fatigué ___ il travaille.","mais",["mes","met","m'est"]],["J'ai perdu ___ lunettes.","mes",["mais","met","m'es"]],["Il faut que tu ___ prudent.","sois",["soit","soi","soie"]]];
const VB="chanter parler aimer donner marcher travailler regarder écouter porter trouver jouer penser montrer demander arriver rester entrer tomber laver chercher laisser passer danser ajouter apporter rêver sauter tourner utiliser pousser fermer gagner garder oublier étudier accepter adorer déposer éviter expliquer imaginer inviter livrer mériter noter observer organiser préparer présenter proposer quitter raconter refuser remarquer rencontrer signaler supporter terminer visiter voler".split(' ');
const PRN=["je","tu","il/elle","nous","vous","ils/elles"],PLB=["1re personne du singulier","2e personne du singulier","3e personne du singulier","1re personne du pluriel","2e personne du pluriel","3e personne du pluriel"];
const TN={pre:["e","es","e","ons","ez","ent"],imp:["ais","ais","ait","ions","iez","aient"],fut:["ai","as","a","ons","ez","ont"],con:["ais","ais","ait","ions","iez","aient"],sub:["e","es","e","ions","iez","ent"]};
const TL={pre:"au présent de l'indicatif",imp:"à l'imparfait",fut:"au futur simple",con:"au conditionnel présent",sub:"au subjonctif présent",pc:"au passé composé"};
const vf=(v,t,p)=>{const el=/^[aeiouéèêh]/.test(v),st=v.slice(0,-2);
 if(t=='pc')return(p?PRN[p]+' ':"j'")+['ai','as','a','avons','avez','ont'][p]+' '+st+'é';
 const pn=t=='sub'?(p==0?(el?"que j'":"que je "):["","que tu ","qu'il/elle ","que nous ","que vous ","qu'ils/elles "][p]):(p==0?(el?"j'":"je "):PRN[p]+' ');
 return pn+((t=='fut'||t=='con')?v:st)+TN[t][p]};
const ETRE=['arriver','rester','entrer','tomber'];

// ---------- GÉNÉRATEURS NUMÉRIQUES ----------
const DAYS=["lundi","mardi","mercredi","jeudi","vendredi","samedi","dimanche"],ALP="ABCDEFGHIJKLMNOPQRSTUVWXYZ",
 NM=["Ali","Awa","Moussa","Fatou","Issa","Salif","Mariam","Paul","Hamid","Aïcha","Boukary","Clarisse"],
 WD="BURKINA DOUANE CONCOURS DROIT SAHEL AFRIQUE BANQUE FINANCE ARMEE PAIX LOI ECOLE JUSTICE SANTE POLICE PREUVE TRESOR".split(' '),
 CT=["chats","félins","animaux","médecins","diplômés","adultes","oiseaux","volants","vivants","juges","magistrats","fonctionnaires","avions","machines","métaux","fers","solides","douaniers","agents","citoyens"];
const MA=[
()=>{const p=pk([5,10,12,15,20,25,30,35,40,45,60,75,80]),n=ri(2,200)*20;return nq(`Combien font ${p} % de ${nf(n)} ?`,p*n/100,'Pourcentage = n × p / 100')},
()=>{const P=ri(5,100)*100,x=pk([5,8,10,12,15,20,25,30]);return nq(`Un article coûte ${nf(P)} F et son prix augmente de ${x} %. Quel est le nouveau prix (F) ?`,P*(100+x)/100,'P × (1 + x/100)')},
()=>{const P=ri(5,100)*100,x=pk([5,10,15,20,25,30,40]);return nq(`Un article de ${nf(P)} F bénéficie d'une réduction de ${x} %. Prix payé (F) ?`,P*(100-x)/100,'P × (1 − x/100)')},
()=>{const C=ri(1,50)*10000,t=pk([3,4,5,6,8,10,12]),a=ri(1,5);return nq(`Intérêts simples de ${nf(C)} F placés à ${t} % pendant ${a} an(s) (en F) ?`,C*t*a/100,'I = C × t × n')},
()=>{const C=ri(1,20)*10000,t=pk([5,10,20]);return nq(`Capital acquis par ${nf(C)} F placés 2 ans à ${t} % (intérêts composés), en F ?`,C*(1+t/100)**2,'C × (1+t)²')},
()=>{const v=ri(2,20)*10,h=ri(2,9);return nq(`Un véhicule roule à ${v} km/h pendant ${h} heures. Distance parcourue (km) ?`,v*h,'d = v × t')},
()=>{const v=ri(2,20)*10,h=ri(2,9);return nq(`Quelle durée (en heures) pour parcourir ${v*h} km à ${v} km/h ?`,h,'t = d / v')},
()=>{const x=ri(2,15),a=ri(2,9),b=ri(1,30);return nq(`Résoudre ${a}x + ${b} = ${a*x+b}. Que vaut x ?`,x,'x = (c − b) / a')},
()=>{const a=ri(2,9),p=a*ri(1,50)*100,b=ri(2,20);return nq(`${a} kg de riz coûtent ${nf(p)} F. Combien coûtent ${b} kg (F) ?`,p*b/a,'Règle de trois')},
()=>{const L=ri(3,40),l=ri(2,L);return nq(`Aire (m²) d'un rectangle de ${L} m sur ${l} m ?`,L*l,'A = L × l')},
()=>{const L=ri(3,40),l=ri(2,L);return nq(`Périmètre (m) d'un rectangle de ${L} m sur ${l} m ?`,2*(L+l),'P = 2(L + l)')},
()=>{const g=ri(2,9),a=g*ri(2,12),b=g*ri(2,12);return a==b?null:nq(`PGCD de ${a} et ${b} ?`,gcd(a,b),'PGCD')},
()=>{const a=ri(2,20),b=ri(2,20);return a==b?null:nq(`PPCM de ${a} et ${b} ?`,a*b/gcd(a,b),'PPCM = a×b / PGCD')},
()=>{const n=ri(10,200);return nq(`Somme des ${n} premiers entiers naturels non nuls ?`,n*(n+1)/2,'n(n+1)/2')},
()=>{const u=ri(1,30),d=ri(2,9),n=ri(10,50);return nq(`Suite arithmétique de premier terme ${u} et de raison ${d}. Quel est le terme de rang ${n} ?`,u+(n-1)*d,'u_n = u_1 + (n−1)d')},
()=>{const T=pk([20,25,40,50,100]),R=ri(1,T-1);return nq(`Un sac contient ${R} boules rouges sur ${T}. Probabilité (en %) de tirer une rouge ?`,100*R/T,'R / T')},
()=>{const R=ri(1,25);return nq(`Aire d'un disque de rayon ${R} cm (π = 3,14), en cm² ?`,3.14*R*R,'A = π r²')},
()=>{const n=ri(2,40);return nq(`Que vaut √${n*n} ?`,n,'Carré parfait')},
()=>{const n=ri(2,40);return nq(`Que vaut ${n}² ?`,n*n,'n × n')},
()=>{const b=pk([2,3,5]),k=ri(2,9);return nq(`Que vaut ${b}^${k} ?`,b**k,'Puissance')},
()=>{const v=ri(1,25)*18;return nq(`Convertir ${v} km/h en m/s ?`,v/3.6,'Diviser par 3,6')},
()=>{const a=ri(1,10)*10,b=ri(1,10)*10,c=ri(1,10)*10,d=ri(1,10)*10;return nq(`Moyenne de ${a}, ${b}, ${c} et ${d} ?`,(a+b+c+d)/4,'Somme / effectif')}];
const LG=[
()=>{const a=ri(1,40),d=ri(2,15),s=[0,1,2,3,4].map(i=>a+i*d);return nq(`Complétez la suite : ${s.join(', ')}, ?`,a+5*d,`Raison +${d}`)},
()=>{const a=ri(1,5),q=ri(2,4),s=[0,1,2,3].map(i=>a*q**i);return nq(`Complétez la suite : ${s.join(', ')}, ?`,a*q**4,`Multiplier par ${q}`)},
()=>{const n=ri(2,15),s=[0,1,2,3].map(i=>(n+i)**2);return nq(`Complétez la suite : ${s.join(', ')}, ?`,(n+4)**2,'Carrés consécutifs')},
()=>{const a=ri(1,20),k=ri(1,4),s=[a];for(let i=1;i<5;i++)s.push(s[i-1]+k*i);return nq(`Complétez la suite : ${s.join(', ')}, ?`,s[4]+5*k,`Écarts croissants de ${k}`)},
()=>{const a=ri(1,9),b=ri(1,9),s=[a,b];for(let i=2;i<6;i++)s.push(s[i-1]+s[i-2]);return nq(`Complétez la suite : ${s.join(', ')}, ?`,s[5]+s[4],'Somme des deux précédents')},
()=>{const i=ri(0,6),n=ri(2,300);return mk(`Aujourd'hui, c'est ${DAYS[i]}. Quel jour serons-nous dans ${n} jours ?`,DAYS[(i+n)%7],DAYS,'Modulo 7')},
()=>{const x=ri(0,25),k=ri(1,9);return mk(`Dans l'alphabet, quelle lettre se trouve ${k} rang(s) après ${ALP[x]} ?`,ALP[(x+k)%26],[...ALP],'Décalage dans l\'alphabet')},
()=>{const w=pk(WD),v=[...w].reduce((a,c)=>a+ALP.indexOf(c)+1,0);return nq(`Avec A=1, B=2, C=3…, quelle est la somme des valeurs des lettres du mot ${w} ?`,v,'Somme des rangs')},
()=>{const F=ri(5,20),t=ri(1,15);return nq(`Un père a ${2*F+t} ans et son fils ${F} ans. Dans combien d'années l'âge du père sera-t-il le double de celui du fils ?`,t,'P + x = 2(F + x)')},
()=>{const[a,b,c]=sh(NM).slice(0,3);return mk(`${a} est plus grand que ${b}. ${b} est plus grand que ${c}. Qui est le plus petit ?`,c,[a,b,'Impossible à déterminer'],'Transitivité')},
()=>{const[a,b,c]=sh(CT).slice(0,3);return mk(`Tous les ${a} sont des ${b}. Tous les ${b} sont des ${c}. Que peut-on conclure ?`,`Tous les ${a} sont des ${c}`,[`Aucun ${a} n'est un ${c}`,`Tous les ${c} sont des ${a}`,'Rien ne peut être conclu'],'Syllogisme valide')},
()=>{const[a,b,c]=sh(CT).slice(0,3);return mk(`Tous les ${a} sont des ${b}. Tous les ${c} sont des ${b}. Que peut-on conclure avec certitude ?`,`Rien de certain entre les ${a} et les ${c}`,[`Tous les ${a} sont des ${c}`,`Aucun ${a} n'est un ${c}`,`Tous les ${c} sont des ${a}`],'Moyen terme non distribué')},
()=>{const m=ri(3,9),k=sh([1,2,3,4,5,6,7,8]).slice(0,3).map(x=>x*m),x=ri(1,40)*m+ri(1,m-1),L=sh([...k,x]);return mk(`Quel nombre est l'intrus : ${L.join(', ')} ?`,x,k,`Les autres sont multiples de ${m}`)},
()=>{const h=ri(1,11);return nq(`Quel est le plus petit angle (en degrés) entre les aiguilles d'une horloge à ${h} h 00 ?`,Math.min(30*h,360-30*h),'30° par heure')}];
const EC=[
()=>{const A=ri(1,30)*100,g=ri(1,15);return nq(`Le PIB passe de ${nf(A)} à ${nf(A*(100+g)/100)} milliards de F. Taux de croissance (%) ?`,g,'(final − initial) / initial')},
()=>{const A=ri(5,40)*10,g=ri(1,12);return nq(`L'indice des prix passe de ${A} à ${A*(100+g)/100}. Taux d'inflation (%) ?`,g,'Variation relative')},
()=>{const H=ri(1,500)*1000;return nq(`Un produit coûte ${nf(H)} F HT. Prix TTC avec une TVA de 18 % (F) ?`,H*1.18,'HT × 1,18')},
()=>{const H=ri(1,500)*1000;return nq(`Un produit coûte ${nf(H*1.18)} F TTC (TVA 18 %). Prix HT (F) ?`,H,'TTC / 1,18')},
()=>{const A=ri(10,100)*1000,p=ri(2,30);return nq(`La population active compte ${nf(A)} personnes dont ${nf(A*p/100)} chômeurs. Taux de chômage (%) ?`,p,'Chômeurs / actifs')},
()=>{const pop=pk([2,4,5,10,20,25]),P=ri(1,100)*100;return nq(`PIB de ${nf(P)} milliards de F pour ${pop} millions d'habitants. PIB par habitant (F) ?`,P*1000/pop,'PIB / population')},
()=>{const X=ri(10,500)*10,M=ri(10,500)*10;return nq(`Exportations : ${nf(X)} Md F ; importations : ${nf(M)} Md F. Solde de la balance commerciale (Md F) ?`,X-M,'X − M')},
()=>{const e=ri(1,500);return nq(`Avec 1 € = 655,957 F CFA, ${e} € valent combien de F CFA (arrondi à l'unité) ?`,Math.round(e*655.957),'Taux fixe')},
()=>{const c=pk([.5,.6,.7,.75,.8,.9]);return nq(`Avec une propension marginale à consommer de ${nf(c)}, quel est le multiplicateur keynésien ?`,1/(1-c),'k = 1/(1−c)')},
()=>{const q=ri(10,500),p=ri(5,20)*1000,cv=ri(1,p/1000-1)*1000;return nq(`Prix de vente ${nf(p)} F, coût variable unitaire ${nf(cv)} F, charges fixes ${nf(q*(p-cv))} F. Seuil de rentabilité (unités) ?`,q,'CF / (p − cv)')},
()=>{const V=ri(1,100)*100000,n=pk([4,5,8,10]);return nq(`Un bien de ${nf(V)} F est amorti linéairement sur ${n} ans. Annuité (F) ?`,V/n,'Valeur / durée')},
()=>{const R=ri(1,50)*10000,p=pk([5,10,15,20,25,30,40,50,60,70,80,90]);return nq(`Un ménage dispose de ${nf(R)} F et consomme ${nf(R*(100-p)/100)} F. Taux d'épargne (%) ?`,p,'Épargne / revenu')},
()=>{const d=pk([100,110,120,125,150]),re=ri(1,15)*20;return nq(`PIB nominal : ${nf(re*d/100)} ; déflateur : ${d} (base 100). PIB réel ?`,re,'Nominal / déflateur × 100')},
()=>{const CA=ri(10,500)*100000,Ch=ri(5,CA/100000-1)*100000;return nq(`Chiffre d'affaires de ${nf(CA)} F et charges de ${nf(Ch)} F. Résultat (F) ?`,CA-Ch,'Produits − charges')}];
const DN=[
()=>{const f=ri(5,500)*10000,t=ri(1,50)*10000,a=ri(1,20)*1000;return nq(`Marchandise : FOB ${nf(f)} F, fret ${nf(t)} F, assurance ${nf(a)} F. Valeur CAF (F) ?`,f+t+a,'CAF = FOB + fret + assurance')},
()=>{const V=ri(1,200)*100000,t=pk([0,5,10,20]);return nq(`Valeur CAF : ${nf(V)} F ; taux du TEC : ${t} %. Montant du droit de douane (F) ?`,V*t/100,'DD = CAF × taux')},
()=>{const V=ri(1,200)*100000,t=pk([5,10,20]);return nq(`CAF : ${nf(V)} F ; DD : ${t} % ; TVA : 18 % calculée sur CAF + DD. Montant de la TVA (F) ?`,(V+V*t/100)*.18,'TVA = (CAF + DD) × 18 %')},
()=>{const V=ri(1,200)*100000,t=pk([5,10,20]);return nq(`CAF : ${nf(V)} F ; DD : ${t} % ; TVA : 18 % sur CAF + DD. Total DD + TVA (F) ?`,V*t/100+(V+V*t/100)*.18,'DD + TVA')},
()=>{const V=ri(1,200)*100000;return nq(`Redevance statistique de 1 % sur une valeur CAF de ${nf(V)} F : montant (F) ?`,V/100,'RS = 1 % de la CAF')},
()=>{const V=ri(1,200)*100000,t=pk([5,10,20]);return nq(`Valeur CAF ${nf(V)} F, DD ${t} %. Valeur taxable à la TVA (F) ?`,V+V*t/100,'Base TVA = CAF + DD')}];

// ---------- CONSTRUCTION ----------
function buildAll(){
 fill('cg',null,()=>{const o=[];PQ(CAP,a=>`Quelle est la capitale du pays suivant : ${a} ?`,b=>`${b} est la capitale de quel pays ?`,o);
  PQ(MON,a=>`Quelle est la monnaie nationale du pays suivant : ${a} ?`,b=>`Quel pays utilise « ${b} » comme monnaie ?`,o);
  PQ(CHI,a=>`Quel élément chimique a pour symbole « ${a} » ?`,b=>`Quel est le symbole chimique de l'élément « ${b} » ?`,o);
  PQ(AUT,a=>`Qui est l'auteur de « ${a} » ?`,null,o);YR(IND,a=>`En quelle année ${a} est-il devenu indépendant ?`,o);return o});
 fill('ac',null,()=>{const o=[];PQ(ORG,a=>`Que signifie le sigle ${a} ?`,b=>`Quel sigle désigne : ${b} ?`,o);
  PQ(SIE,a=>`Où se situe le siège de l'organisation « ${a} » ?`,b=>`Quelle organisation a son siège à ${b} ?`,o);YR(FON,a=>`En quelle année a été créée l'organisation « ${a} » ?`,o);return o});
 fill('df',null,()=>{const o=[];GR.forEach((g,i)=>{let q;if(i<9&&(q=mk(`Quel grade d'officier est immédiatement supérieur à « ${g} » ?`,GR[i+1],GR,'Ordre croissant : '+GR.join(' < '))))o.push(q);if(i&&(q=mk(`Quel grade d'officier est immédiatement inférieur à « ${g} » ?`,GR[i-1],GR,'Ordre croissant : '+GR.join(' < '))))o.push(q)});
  SO.forEach((g,i)=>{if(i<4){const q=mk(`Quel grade de sous-officier est immédiatement supérieur à « ${g} » ?`,SO[i+1],SO,'Ordre : '+SO.join(' < '));q&&o.push(q)}});
  r=rng(5);for(let n=0;n<900;n++){const k=sh(GR.map((g,i)=>i)).slice(0,4).sort((a,b)=>a-b),L=k.map(i=>GR[i]);
   [[k[3],'le plus élevé'],[k[0],'le moins élevé']].forEach(([w,t])=>{const q=mk(`Parmi ces grades d'officier (${L.join(', ')}), lequel est ${t} ?`,GR[w],L.filter(x=>x!=GR[w]).concat(['Aucun de ces grades']),'Ordre croissant : '+GR.join(' < '));q&&o.push(q)})}
  PQ(DEF,a=>`Que désigne le terme « ${a} » ?`,b=>`Quel terme correspond à : ${b} ?`,o);return o});
 fill('ec',EC,()=>{const o=[];PQ(ECD,a=>`Que désigne « ${a} » en économie ?`,b=>`Quel concept correspond à : ${b} ?`,o);return o});
 fill('dn',DN,()=>{const o=[];PQ(DNT,a=>`En douane, que désigne « ${a} » ?`,b=>`Quel terme douanier correspond à : ${b} ?`,o);return o});
 fill('dr',null,()=>{const o=[];PQ(LAT,a=>`Que signifie l'adage « ${a} » ?`,b=>`Quel adage signifie « ${b} » ?`,o);PQ(DRC,a=>`En droit, que désigne « ${a} » ?`,b=>`Quel terme juridique correspond à : ${b} ?`,o);return o});
 fill('ma',MA);fill('lg',LG);
 fill('fr',null,()=>{const o=[];
  VB.forEach(v=>Object.keys(TL).forEach(t=>{if(t=='pc'&&ETRE.includes(v))return;for(let p=0;p<6;p++){const g=vf(v,t,p),bad=[];Object.keys(TL).forEach(u=>{if(u!=t&&!(u=='pc'&&ETRE.includes(v)))bad.push(vf(v,u,p))});for(let k=0;k<6;k++)if(k!=p)bad.push(vf(v,t,k));
   const q=mk(`Conjuguez « ${v} » ${TL[t]}, ${PLB[p]} (${PRN[p]}) :`,g,bad,`« ${v} » ${TL[t]}, ${PRN[p]} → ${g}. On ajoute la terminaison propre à ce temps et à cette personne.`);q&&o.push(q)}}));
  PQ(SYN,a=>`Quel est un synonyme de « ${a} » ?`,null,o);PQ(ANT,a=>`Quel est le contraire de « ${a} » ?`,null,o);
  HOM.forEach(h=>{const q=mk(`Complétez : ${h[0]}`,h[1],h[2],'Homophones grammaticaux');q&&o.push(q)});return o});
}
buildAll();

;
/* ===== qnew.js ===== */
/* ConcoursPro v2 – nouvelles questions
   Q(matière, thème, question, bonne réponse, [3 mauvaises], explication, difficile?) */
const NQ=[];
const Q=(s,t,q,g,w,e,h)=>NQ.push({s,t,q,g,w,e,h:h?1:0});
/* Questions d'actualité vérifiées (décembre 2026) – converties */
Q("ac","Burkina Faso 2025-2026","Qui est le Président du Faso (chef de l'État du Burkina Faso) en 2026 ?","Capitaine Ibrahim Traoré",["Roch Marc Christian Kaboré", "Paul-Henri Sandaogo Damiba", "Blaise Compaoré"],"Le capitaine Ibrahim Traoré dirige le pays depuis le 30 septembre 2022.");
Q("ac","Burkina Faso 2025-2026","Le capitaine Ibrahim Traoré a pris le pouvoir le :","30 septembre 2022",["24 janvier 2022", "30 octobre 2014", "15 octobre 1987"],"Il a écarté le lieutenant-colonel Damiba, lui-même arrivé au pouvoir le 24 janvier 2022.");
Q("ac","Burkina Faso 2025-2026","Le coup d'État du 24 janvier 2022 a renversé le président :","Roch Marc Christian Kaboré",["Paul-Henri Sandaogo Damiba", "Blaise Compaoré", "Thomas Sankara"],"Kaboré, élu en 2015 et réélu en 2020, a été renversé par le lieutenant-colonel Damiba.");
Q("ac","Burkina Faso 2025-2026","Qui est le Premier ministre du Burkina Faso en 2026 ?","Rimtalba Jean Emmanuel Ouédraogo",["Apollinaire Kyélem de Tambèla", "Christophe Dabiré", "Albert Ouédraogo"],"Ancien ministre de la Communication, il est Premier ministre depuis le 7 décembre 2024.");
Q("ac","Burkina Faso 2025-2026","Combien de membres compte le gouvernement burkinabè remanié le 12 janvier 2026 ?","22",["24", "30", "18"],"Le gouvernement Rimtalba II est passé de 24 à 22 membres.");
Q("ac","Burkina Faso 2025-2026","Que s'est-il passé au Burkina Faso le 29 janvier 2026 ?","Un décret a dissous tous les partis politiques",["Une élection présidentielle a eu lieu", "Le pays a quitté l'UEMOA", "Une nouvelle monnaie a été lancée"],"Leurs activités étaient suspendues depuis septembre 2022. L'Assemblée législative de transition a approuvé la dissolution le 9 février 2026.");
Q("ac","Burkina Faso 2025-2026","Quel texte, adopté le 27 mars 2026, a remplacé la Charte de la transition au Burkina Faso ?","La Charte de la Révolution",["La Constitution de 1991", "L'Acte additionnel de la CEDEAO", "Le Pacte de Ouagadougou"],"Elle rebaptise l'Assemblée législative de transition en « Assemblée législative du Peuple ».");
Q("ac","Burkina Faso 2025-2026","Que prévoit le projet de loi adopté en Conseil des ministres le 4 décembre 2025 au Burkina Faso ?","Le rétablissement de la peine de mort pour certains crimes",["L'abolition du service militaire", "La création d'une nouvelle monnaie", "Le report de la fête nationale"],"Il vise la haute trahison, le terrorisme et l'espionnage. La peine de mort avait été abolie du Code pénal en 2018.");
Q("ac","Burkina Faso 2025-2026","Comment s'appelle le référentiel national de développement du Burkina Faso pour 2026-2030 ?","Plan RELANCE",["PNDES II", "SCADD", "Plan Marshall du Faso"],"Il a été adopté en Conseil des ministres le 29 janvier 2026.");
Q("ac","Burkina Faso 2025-2026","La fête nationale du Burkina Faso, dont la célébration a repris en 2026 avec un grand défilé, est le :","11 décembre",["5 août", "4 août", "15 octobre"],"Le 11 décembre 2026, le pays a célébré la fête avec un défilé de 15 000 hommes et femmes. L'indépendance date du 5 août 1960.");
Q("ac","Burkina Faso 2025-2026","Quelle pratique commune au Burkina, au Mali et au Niger a été inscrite à l'UNESCO le 2 décembre 2026 ?","La parenté et l'alliance à plaisanterie",["Le balafon", "Le masque de Boni", "La danse du Warba"],"Elle figure désormais sur la Liste représentative du patrimoine culturel immatériel de l'humanité (session à Xiamen, en Chine).");
Q("ac","Burkina Faso 2025-2026","Où s'est tenue la Semaine nationale de la culture (SNC) 2026 ?","Bobo-Dioulasso",["Ouagadougou", "Koudougou", "Ouahigouya"],"La SNC est organisée à Bobo-Dioulasso, capitale culturelle du Burkina Faso.");
Q("ac","Burkina Faso 2025-2026","Quel titre porte le ministre burkinabè chargé de la défense en 2026 ?","Ministre de la Guerre et de la Défense de la Patrie",["Ministre des Armées", "Ministre de la Sécurité nationale", "Ministre de la Défense et des Anciens combattants"],"Ce poste est occupé par le général Célestin Simporé.");
Q("ac","AES et Afrique","Quand la Charte du Liptako-Gourma, qui a créé l'Alliance des États du Sahel (AES), a-t-elle été signée ?","Le 16 septembre 2023",["Le 6 juillet 2024", "Le 29 janvier 2025", "Le 20 décembre 2025"],"Elle liait le Burkina Faso, le Mali et le Niger dans une alliance de défense mutuelle.");
Q("ac","AES et Afrique","La Confédération des États du Sahel (AES) a été créée en juillet 2024 lors d'un sommet à :","Niamey",["Bamako", "Ouagadougou", "Dakar"],"Le premier sommet s'est tenu à Niamey. Le deuxième a eu lieu à Bamako en décembre 2025.");
Q("ac","AES et Afrique","Le retrait du Burkina, du Mali et du Niger de la CEDEAO est devenu effectif en :","Janvier 2025",["Janvier 2024", "Juillet 2024", "Décembre 2025"],"Le retrait a été annoncé le 28 janvier 2024 puis est devenu effectif le 29 janvier 2025.");
Q("ac","AES et Afrique","Qu'est-il arrivé le 20 décembre 2025 à Bamako ?","La remise de l'étendard à la Force unifiée de l'AES",["L'ouverture de la Banque centrale de l'AES", "La création de la monnaie de l'AES", "L'élection du Parlement confédéral"],"Cette cérémonie a marqué l'entrée en activité de la force commune de lutte contre le terrorisme.");
Q("ac","AES et Afrique","Où est établi le siège de la Banque confédérale pour l'investissement et le développement de l'AES ?","Bamako",["Ouagadougou", "Niamey", "Abidjan"],"Cette banque doit financer des projets communs aux trois pays.");
Q("ac","AES et Afrique","Qui a assuré la première présidence tournante de la Confédération AES ?","Assimi Goïta (Mali)",["Ibrahim Traoré (Burkina Faso)", "Abdourahamane Tiani (Niger)", "Mahamat Idriss Déby (Tchad)"],"Son mandat s'est terminé lors du deuxième sommet à Bamako, les 22 et 23 décembre 2025.");
Q("ac","AES et Afrique","Où est prévu le troisième sommet des chefs d'État de l'AES, le 23 décembre 2026 ?","Ouagadougou",["Bamako", "Niamey", "Dakar"],"Le Conseil des ministres de la Confédération se réunit la veille, les 21 et 22 décembre.");
Q("ac","AES et Afrique","En septembre 2025, les États de l'AES ont annoncé leur retrait de :","La Cour pénale internationale (CPI)",["L'Organisation des Nations unies", "L'Union africaine", "L'OMC"],"L'annonce date du 22 septembre 2025. Ils dénoncent un instrument de « répression néocoloniale ».");
Q("ac","AES et Afrique","Qui a remporté la présidentielle du Bénin du 12 avril 2026 ?","Romuald Wadagni",["Paul Hounkpè", "Patrice Talon", "Boni Yayi"],"Ancien ministre de l'Économie et des Finances, il succède à Patrice Talon, qui ne pouvait pas se représenter.");
Q("ac","AES et Afrique","Que s'est-il passé au Sénégal le 22 mai 2026 ?","Le président Faye a mis fin aux fonctions du Premier ministre Sonko et du gouvernement",["Le président Faye a démissionné", "Une élection présidentielle anticipée a eu lieu", "L'Assemblée nationale a été dissoute"],"Ahmadou Al Aminou Lo a été nommé Premier ministre le 26 mai. Ousmane Sonko est devenu président de l'Assemblée nationale.");
Q("ac","AES et Afrique","Quel général a prêté serment le 17 janvier 2026 comme président élu de la Guinée ?","Mamadi Doumbouya",["Assimi Goïta", "Horta N'Tam", "Mahamat Déby"],"Il avait remporté la présidentielle du 28 décembre 2025 avec 86,72 % des voix.");
Q("ac","AES et Afrique","Que s'est-il passé en Guinée-Bissau le 26 novembre 2025 ?","Un coup d'État militaire",["Une élection présidentielle", "Un référendum", "L'adhésion à l'AES"],"Les élections ont depuis été reportées au 26 novembre 2028 par les autorités de transition.");
Q("ac","AES et Afrique","Qui est arrivé en tête de la présidentielle gambienne du 5 décembre 2026 (résultats provisoires) ?","Adama Barrow",["Ousainou Darboe", "Talib Bensouda", "Yahya Jammeh"],"Le président sortant a devancé Ousainou Darboe d'environ 37 500 voix.");
Q("ac","AES et Afrique","Qui a été réélu président du Congo-Brazzaville le 15 mars 2026 ?","Denis Sassou Nguesso",["Pascal Lissouba", "Mabio Mavoungou Zinga", "Alassane Ouattara"],"Il a été réélu dès le premier tour, avec 94,82 % des voix selon les résultats provisoires.");
Q("ac","AES et Afrique","Qui est devenue en 2026 la première femme cheffe du gouvernement du Maroc ?","Fatima Ezzahra El Mansouri",["Nadia Fettah", "Nezha Bidouane", "Latifa Akharbach"],"Dirigeante du PAM (arrivé en tête des législatives du 23 septembre 2026), elle a été nommée le 29 septembre.");
Q("ac","AES et Afrique","Pour quelle date les élections législatives et municipales du Cameroun ont-elles été fixées ?","Le 7 février 2027",["Le 7 février 2026", "Le 15 mars 2026", "Le 1er janvier 2028"],"Le décret du président Paul Biya date du 9 novembre 2026.");
Q("ac","Sport","Quel pays a organisé la CAN 2025 (du 21 décembre 2025 au 18 janvier 2026) ?","Le Maroc",["La Côte d'Ivoire", "Le Sénégal", "Le Cameroun"],"C'était la 35e édition de la Coupe d'Afrique des nations.");
Q("ac","Sport","Qui le Tribunal arbitral du sport (TAS) a-t-il désigné vainqueur de la CAN 2025 en novembre 2026 ?","Le Sénégal",["Le Maroc", "Le Nigeria", "L'Égypte"],"La CAF avait attribué le titre au Maroc le 17 mars 2026 (3-0 par forfait). Le TAS a annulé cette décision.");
Q("ac","Sport","Quels pays organiseront la CAN 2027 ?","Kenya, Ouganda et Tanzanie",["Maroc, Algérie et Tunisie", "Sénégal, Mali et Guinée", "Côte d'Ivoire, Ghana et Togo"],"Les trois pays d'Afrique de l'Est organisent l'édition 2027 ensemble.");
Q("ac","AES et Afrique","Dans quel pays une épidémie d'Ebola (souche Bundibugyo) a-t-elle été déclarée le 15 mai 2026 ?","La République démocratique du Congo",["Le Mali", "Le Burkina Faso", "L'Éthiopie"],"C'est la flambée la plus meurtrière de l'histoire de la RDC, avec plus de 6 400 morts selon les autorités.");
Q("ac","Monde","Quand l'armée russe a-t-elle lancé son invasion à grande échelle de l'Ukraine ?","Le 24 février 2022",["Le 24 février 2014", "Le 24 février 2023", "Le 7 octobre 2023"],"En décembre 2026 la guerre continue, malgré des négociations sous médiation américaine. Les Russes et les Ukrainiens ont échangé des prisonniers le 15 décembre 2026.");
Q("ac","Monde","Dans quel pays se sont tenues en novembre 2026 les dernières négociations directes russo-ukrainiennes sous médiation américaine ?","Les Émirats arabes unis",["La Suisse", "La Turquie", "Le Qatar"],"Un échange de prisonniers y a été convenu, puis réalisé le 15 décembre 2026.");
Q("ac","Monde","Que s'est-il passé à Caracas le 3 janvier 2026 ?","L'armée américaine a capturé le président Nicolás Maduro",["Maduro a démissionné", "Un coup d'État a renversé Maduro", "Maduro a été réélu"],"Il est détenu à New York. Delcy Rodríguez gouverne par intérim.");
Q("ac","Monde","Quel détroit stratégique l'Iran a-t-il verrouillé pendant la guerre de 2026, faisant flamber le pétrole ?","Le détroit d'Ormuz",["Le détroit de Gibraltar", "Le détroit de Malacca", "Le canal de Suez"],"Il voit passer une grande part des exportations mondiales d'hydrocarbures.");
Q("ac","Monde","Quel guide suprême iranien a été tué lors de l'offensive israélo-américaine lancée fin février 2026 ?","Ali Khamenei",["Hassan Rohani", "Ebrahim Raïssi", "Massoud Pezeshkian"],"Cette offensive a déclenché un conflit régional au Moyen-Orient.");
Q("ac","Monde","Qui a battu Benjamin Netanyahou aux législatives israéliennes de fin octobre 2026 ?","Gadi Eisenkot",["Naftali Bennett", "Yaïr Lapid", "Avigdor Liberman"],"L'AFP note que le Premier ministre a été « détrôné » par l'ancien chef d'état-major.");
Q("ac","Monde","En avril 2026, la mission Artemis II de la NASA a :","Fait le tour de la Lune avec quatre astronautes sans alunir",["Posé des astronautes sur la Lune", "Atterri sur Mars", "Construit une station lunaire"],"C'est la première fois depuis 1972 que des humains vont jusqu'à la Lune. L'alunissage est prévu en 2028.");
Q("ac","Monde","Quel parti a remporté la majorité dans les deux chambres du Congrès américain aux élections de mi-mandat du 3 novembre 2026 ?","Le Parti démocrate",["Le Parti républicain", "Le Parti libertarien", "Aucun des deux"],"Le nouveau Congrès entre en fonction le 3 janvier 2027.");
Q("ac","Monde","Qui a été réélu président du Brésil le 25 octobre 2026 ?","Luiz Inácio Lula da Silva",["Flávio Bolsonaro", "Jair Bolsonaro", "Fernando Haddad"],"Il l'a emporté au second tour face à Flávio Bolsonaro.");
Q("ac","Monde","Qui a reçu le prix Nobel de la paix 2026 ?","Navi Pillay",["María Corina Machado", "Narges Mohammadi", "Maria Ressa"],"Cette juriste sud-africaine, ancienne Haut-Commissaire de l'ONU aux droits de l'homme, a été récompensée le 9 octobre 2026.");
Q("ac","Sport","Quel pays a remporté la Coupe du monde de football 2026 ?","L'Espagne",["L'Argentine", "La France", "Le Maroc"],"Elle a battu l'Argentine 1-0 après prolongation, le 19 juillet 2026 dans le New Jersey.");
Q("ac","Sport","Combien d'équipes participent à la Coupe du monde de football 2026, pour la première fois ?","48",["32", "40", "64"],"Le tournoi s'est joué dans trois pays hôtes : les États-Unis, le Canada et le Mexique.");
Q("ac","Monde","Quel Premier ministre hongrois a été battu aux élections de 2026 ?","Viktor Orbán",["Péter Magyar", "Robert Fico", "Andrej Babiš"],"Il fait partie des alliés de Donald Trump qui ont perdu des élections en 2026.");
Q("ac","Monde","Quel mouvement a remporté les législatives anticipées de Serbie du 25 octobre 2026 ?","Le mouvement étudiant",["Le Parti progressiste serbe", "Le Parti socialiste de Serbie", "Le Parti démocratique"],"Cette victoire met fin à 14 ans de pouvoir d'Aleksandar Vučić.");
Q("ac","Monde","En 2026, l'Europe de l'Ouest a connu :","Son été le plus chaud de son histoire",["Son hiver le plus froid", "Une sécheresse sans chaleur", "Aucune canicule"],"Selon Copernicus, avec des vagues de chaleur et des incendies d'une ampleur inédite en France et en Espagne.");
Q("cg","Personnalités","Qui est le pape élu en mai 2025 pour succéder à François ?","Léon XIV",["Benoît XVII", "Jean-Paul III", "Pie XIII"],"Robert Francis Prevost est le premier pape américain de l'histoire.");
Q("cg","Personnalités","Qui est le 47e président des États-Unis, investi en janvier 2025 ?","Donald Trump",["Joe Biden", "Kamala Harris", "Barack Obama"],"Il a été investi le 20 janvier 2025, pour un second mandat non consécutif.");
Q("cg","Organisations internationales","Qui préside la Commission de l'Union africaine depuis février 2025 ?","Mahmoud Ali Youssouf",["Moussa Faki Mahamat", "Macky Sall", "Akinwumi Adesina"],"Ce diplomate djiboutien a succédé au Tchadien Moussa Faki Mahamat.");
Q("cg","Économie","Qui préside la Commission européenne en 2026 ?","Ursula von der Leyen",["Charles Michel", "Josep Borrell", "Jean-Claude Juncker"],"Elle a entamé un second mandat en décembre 2024.");
Q("cg","Organisations internationales","Qui est le directeur général de l'Organisation mondiale du commerce (OMC) ?","Ngozi Okonjo-Iweala",["Pascal Lamy", "Roberto Azevêdo", "Christine Lagarde"],"La Nigériane est la première femme et la première Africaine à ce poste. Elle a entamé un second mandat en 2025.");
Q("cg","Organisations internationales","Qui dirige le Fonds monétaire international (FMI) ?","Kristalina Georgieva",["Ajay Banga", "Christine Lagarde", "Dominique Strauss-Kahn"],"Cette économiste bulgare est directrice générale du FMI depuis 2019.");
Q("cg","Organisations internationales","Qui préside le groupe de la Banque mondiale depuis juin 2023 ?","Ajay Banga",["David Malpass", "Jim Yong Kim", "Robert Zoellick"],"Il a succédé à David Malpass.");
Q("cg","Organisations internationales","Qui préside la Banque africaine de développement (BAD) depuis septembre 2025 ?","Sidi Ould Tah",["Akinwumi Adesina", "Donald Kaberuka", "Makhtar Diop"],"Ce Mauritanien a succédé au Nigérian Akinwumi Adesina.");
Q("cg","Organisations internationales","Qui dirige l'Organisation des Nations unies pour l'alimentation et l'agriculture (FAO) ?","Qu Dongyu",["José Graziano da Silva", "Jacques Diouf", "António Guterres"],"Il a effectué une visite officielle au Burkina Faso du 12 au 15 décembre 2026.");
Q("cg","Organisations internationales","Depuis quelle année António Guterres est-il secrétaire général de l'ONU ?","2017",["2007", "2012", "2021"],"Son deuxième mandat s'achève le 31 décembre 2026.");
Q("cg","Personnalités","Qui est le Premier ministre français en décembre 2026 ?","Sébastien Lecornu",["François Bayrou", "Michel Barnier", "Gabriel Attal"],"Il défend à l'Assemblée les budgets pour 2027.");
Q("cg","Personnalités","Qui est le chancelier fédéral d'Allemagne depuis mai 2025 ?","Friedrich Merz",["Olaf Scholz", "Angela Merkel", "Robert Habeck"],"Il a succédé à Olaf Scholz.");
Q("cg","Organisations internationales","Quelle ville a accueilli en novembre 2025 le premier sommet du G20 organisé sur le sol africain ?","Johannesburg",["Le Caire", "Nairobi", "Lagos"],"L'Afrique du Sud assurait la présidence du G20 en 2025.");
Q("cg","Santé et environnement","Dans quelle ville brésilienne la COP30 sur le climat s'est-elle tenue en novembre 2025 ?","Belém",["Rio de Janeiro", "Brasília", "São Paulo"],"La ville est située aux portes de l'Amazonie.");
Q("cg","Économie","Quel pays a adopté l'euro le 1er janvier 2026 ?","La Bulgarie",["La Roumanie", "La Pologne", "La Hongrie"],"Elle devient le 21e membre de la zone euro.");
Q("cg","Sport","Quelle ville africaine a accueilli les Jeux olympiques de la jeunesse en 2026, une première sur le continent ?","Dakar",["Abidjan", "Casablanca", "Lagos"],"Ils se sont déroulés du 31 octobre au 13 novembre 2026 au Sénégal.");
Q("cg","Sport","Où se dérouleront les Jeux olympiques d'été de 2028 ?","Los Angeles",["Paris", "Brisbane", "Tokyo"],"Paris a accueilli l'édition 2024. Brisbane organisera celle de 2032.");
Q("cg","Sport","Quelles villes italiennes ont accueilli les Jeux olympiques d'hiver de février 2026 ?","Milan et Cortina d'Ampezzo",["Turin et Sestrières", "Rome et Naples", "Venise et Florence"],"Turin avait accueilli ceux de 2006.");
Q("cg","Sport","Quels pays organisent la Coupe du monde de football 2030 ?","Le Maroc, l'Espagne et le Portugal",["La France et l'Allemagne", "Le Brésil et l'Argentine", "L'Afrique du Sud et l'Égypte"],"C'est la première fois qu'une Coupe du monde se joue sur trois continents, avec des matchs d'ouverture en Amérique du Sud.");
Q("cg","Sport","Quel joueur a remporté le Ballon d'or 2025 ?","Ousmane Dembélé",["Lamine Yamal", "Kylian Mbappé", "Vinícius Júnior"],"Il avait gagné la Ligue des champions avec le Paris Saint-Germain.");
Q("cg","Personnalités","Qui a reçu le prix Nobel de la paix 2025 ?","María Corina Machado",["Narges Mohammadi", "Maria Ressa", "Alexeï Navalny"],"Cette opposante vénézuélienne est rentrée dans son pays en octobre 2026.");
Q("cg","Culture et arts","Quel est le nom de la plus haute récompense du FESPACO ?","L'Étalon d'or de Yennenga",["Le Baobab d'or", "La Palme d'or", "Le Lion d'or"],"Le Festival panafricain du cinéma et de la télévision de Ouagadougou se tient tous les deux ans.");
Q("cg","Géographie de l'Afrique","Quelle est la capitale du Mali ?","Bamako",["Niamey", "Ouagadougou", "Dakar"],"Avec Ouagadougou et Niamey, c'est l'une des trois capitales des États de l'AES.");
Q("cg","Géographie de l'Afrique","Quelle est la capitale du Niger ?","Niamey",["Zinder", "Agadez", "Maradi"],"Niamey a accueilli le sommet de création de la Confédération AES en juillet 2024.");
Q("df","Sécurité au Burkina","Quelle est la mission de la Force unifiée de l'AES ?","Lutter contre le terrorisme et sécuriser le territoire des trois pays",["Surveiller les élections", "Mener des missions de l'ONU", "Protéger les frontières de la CEDEAO"],"Elle regroupe des unités du Burkina Faso, du Mali et du Niger, qui peuvent intervenir sur l'ensemble de leurs territoires.");
Q("df","Sécurité au Burkina","Que signifie VDP au Burkina Faso ?","Volontaires pour la défense de la patrie",["Vigiles de la police", "Volontaires pour le développement du pays", "Voie de défense populaire"],"Ces auxiliaires civils de l'armée ont été créés par une loi de janvier 2020.");
Q("df","Sécurité au Burkina","En quelle année le Burkina Faso a-t-il connu l'attentat contre l'hôtel Splendid à Ouagadougou ?","2016",["2010", "2012", "2020"],"L'attaque du 15 janvier 2016 a marqué le début de la vague d'attentats terroristes au Burkina.");
Q("df","Vocabulaire militaire","Combien de pays membres compte l'OTAN depuis l'adhésion de la Suède en 2024 ?","32",["28", "30", "35"],"La Finlande avait rejoint l'Alliance en 2023 et la Suède en mars 2024.");
Q("df","Vocabulaire militaire","Lors du sommet de La Haye en juin 2025, les alliés de l'OTAN se sont engagés à consacrer combien de leur PIB à la défense d'ici 2035 ?","5 %",["2 %", "3 %", "10 %"],"Cet objectif remplace celui de 2 % fixé en 2014.");
Q("ec","Finances publiques","Quelle institution est chargée de financer des projets communs à l'AES ?","La Banque confédérale pour l'investissement et le développement",["La BOAD", "La Banque africaine de développement", "La BCEAO"],"Son siège doit être à Bamako.");
Q("ec","Économie générale","Depuis quand les échanges commerciaux de la ZLECAf ont-ils démarré ?","Le 1er janvier 2021",["Le 1er janvier 2015", "Le 1er janvier 2024", "Le 1er juillet 2019"],"La Zone de libre-échange continentale africaine est la plus grande zone de libre-échange du monde par le nombre de pays.");
Q("ec","Économie générale","Quel est le premier produit d'exportation du Burkina Faso ?","L'or",["Le coton", "Le sésame", "Le karité"],"L'or a dépassé le coton depuis 2009.");
Q("ec","Finances publiques","Quel effet a eu le verrouillage du détroit d'Ormuz en 2026 sur le prix du pétrole ?","Une hausse brutale",["Une baisse", "Aucun effet", "Une stabilité totale"],"Elle a aussi exacerbé la crise du coût de la vie dans de nombreux pays.");
Q("ec","Économie générale","Quel est l'objectif du « Plan RELANCE » burkinabè ?","Servir de référentiel de développement pour 2026-2030",["Remplacer le franc CFA", "Dissoudre l'armée", "Organiser des élections"],"Adopté le 29 janvier 2026 par le Conseil des ministres.");
Q("ec","Finances publiques","Que mesure l'inflation ?","La hausse générale et durable des prix",["La hausse du chômage", "La baisse des impôts", "Le volume des exportations"],"En 2026, le coût de la vie a été alimenté par la flambée du pétrole et par les droits de douane.");
Q("dn","Commerce et intégration","Que sont les droits de douane « réciproques » annoncés par les États-Unis le 2 avril 2025 ?","Des taxes sur les produits importés, fixées pays par pays",["Des taxes sur les exportations américaines", "Un impôt sur les entreprises étrangères", "Une aide aux pays pauvres"],"Ils ont renchéri le coût de la vie et pesé sur les échanges mondiaux.");
Q("dn","Commerce et intégration","Que signifie AFE à l'OMC ?","Accord sur la facilitation des échanges",["Accord sur les finances extérieures", "Association des fabricants d'engrais", "Alliance du fret européen"],"Il est entré en vigueur en 2017 pour simplifier et accélérer le dédouanement.");
Q("dn","Commerce et intégration","Quel est le taux le plus élevé du tarif extérieur commun (TEC) de la CEDEAO et de l'UEMOA ?","35 %",["10 %", "20 %", "50 %"],"La cinquième bande à 35 % existe depuis 2015. Les autres sont 0, 5, 10 et 20 %.");
Q("dn","Commerce et intégration","Quelle part des lignes tarifaires doit être libéralisée dans le cadre de la ZLECAf ?","90 %",["50 %", "75 %", "100 %"],"Le calendrier s'étale sur plusieurs années selon le niveau de développement des pays.");
Q("dn","Commerce et intégration","Quel système informatique de dédouanement le Burkina Faso utilise-t-il ?","SYDONIA World (ASYCUDA)",["GAINDE", "ORBUS", "TradeNet"],"GAINDE est le système sénégalais.");
Q("dn","Commerce et intégration","Qu'est-ce que le « guichet unique du commerce extérieur » ?","Un point d'entrée qui regroupe les formalités du commerce",["Un bureau de change", "Une banque douanière", "Un entrepôt"],"Il évite à l'opérateur de déposer plusieurs dossiers auprès de différentes administrations.");
Q("dr","Procédure pénale","Quel traité a créé la Cour pénale internationale ?","Le Statut de Rome",["La Charte de l'ONU", "La Convention de Genève", "Le Traité de Maastricht"],"Adopté en 1998, il est entré en vigueur en 2002.");
Q("dr","Institutions","Combien de temps après sa notification au Secrétaire général de l'ONU un retrait du Statut de Rome devient-il effectif ?","Un an",["Immédiatement", "Six mois", "Cinq ans"],"Les États de l'AES, qui ont annoncé leur retrait en septembre 2025, restent tenus de coopérer jusqu'à cette date.");
Q("dr","Institutions","Où siège le Tribunal arbitral du sport (TAS) ?","Lausanne",["Genève", "La Haye", "Paris"],"Il a tranché en novembre 2026 le litige de la finale de la CAN 2025.");
Q("dr","Procédure pénale","Le Code pénal burkinabè de 2018 a :","Aboli la peine de mort",["Rétabli la peine de mort", "Supprimé les prisons", "Interdit les partis politiques"],"Un projet de loi adopté en décembre 2025 vise à la rétablir pour certains crimes.");
Q("dr","Procédure pénale","Quel organe exerce le pouvoir législatif au Burkina Faso depuis la Charte de la Révolution (2026) ?","L'Assemblée législative du Peuple",["Le Sénat", "Le Parlement de la CEDEAO", "La Cour constitutionnelle"],"Elle remplace l'Assemblée législative de transition.");
Q("dr","Procédure pénale","Qu'est-ce qu'un décret ?","Un acte pris par le pouvoir exécutif",["Une loi votée par le Parlement", "Un jugement d'un tribunal", "Un traité international"],"Le décret du 29 janvier 2026 portait dissolution des partis politiques.");
Q("dr","Institutions","Quelle juridiction juge les États dans les litiges entre eux et siège à La Haye ?","La Cour internationale de justice",["La Cour pénale internationale", "La Cour de justice de la CEDEAO", "Le Tribunal arbitral du sport"],"La CIJ est l'organe judiciaire principal de l'ONU.");

;
/* ===== qburkina.js ===== */
/* Culture générale : Burkina Faso (faits vérifiés, décembre 2026) */
const HB='Histoire du Burkina',IN='Institutions',SY='Symboles nationaux',GB='Géographie du Burkina',CA='Culture et arts',EB='Économie du Burkina',AE='AES et intégration régionale';
/* ---- Histoire ---- */
Q('cg',HB,"En quelle année la colonie de Haute-Volta a-t-elle été créée ?","1919",["1895","1932","1947"],"Elle a été créée en 1919, supprimée en 1932 puis reconstituée en 1947.");
Q('cg',HB,"En 1932, la Haute-Volta a été :","Partagée entre la Côte d'Ivoire, le Soudan français et le Niger",["Rendue indépendante","Rattachée au Ghana","Transformée en protectorat britannique"],"Elle a été reconstituée dans ses limites en 1947.");
Q('cg',HB,"La République de Haute-Volta a été proclamée le :","11 décembre 1958",["5 août 1960","3 janvier 1966","4 août 1983"],"Cette date est aujourd'hui la fête nationale.");
Q('cg',HB,"Quand la Haute-Volta est-elle devenue indépendante ?","Le 5 août 1960",["Le 11 décembre 1958","Le 3 janvier 1966","Le 4 août 1984"],"Le pays est devenu membre de l'ONU en septembre 1960.");
Q('cg',HB,"Qui a été le premier président de la Haute-Volta indépendante ?","Maurice Yaméogo",["Sangoulé Lamizana","Saye Zerbo","Thomas Sankara"],"Il a dirigé le pays de 1960 à 1966.");
Q('cg',HB,"Que s'est-il passé le 3 janvier 1966 en Haute-Volta ?","Un soulèvement populaire a conduit le général Lamizana au pouvoir",["Un référendum a changé le nom du pays","Le pays a quitté la Communauté","Une guerre a éclaté avec le Mali"],"Le général Sangoulé Lamizana a dirigé le pays jusqu'en 1980.");
Q('cg',HB,"Quel colonel a pris le pouvoir le 25 novembre 1980 ?","Saye Zerbo",["Jean-Baptiste Ouédraogo","Blaise Compaoré","Thomas Sankara"],"Il a été renversé en novembre 1982 par le médecin commandant Jean-Baptiste Ouédraogo.");
Q('cg',HB,"Quel dirigeant a pris le pouvoir le 4 août 1983 ?","Thomas Sankara",["Blaise Compaoré","Saye Zerbo","Maurice Yaméogo"],"Il présidait le Conseil national de la révolution (CNR).");
Q('cg',HB,"Quand la Haute-Volta est-elle devenue le Burkina Faso ?","Le 4 août 1984",["Le 5 août 1960","Le 15 octobre 1987","Le 2 juin 1991"],"Le changement de nom a été décidé sous Thomas Sankara.");
Q('cg',HB,"Que signifie « Burkina Faso » ?","Le pays des hommes intègres",["La terre des fleuves","Le pays du soleil levant","La patrie des Mossi"],"« Burkina » (mooré) signifie intègre et « Faso » (dioula) signifie patrie.");
Q('cg',HB,"Quel événement s'est produit le 15 octobre 1987 ?","L'assassinat de Thomas Sankara",["La chute de Blaise Compaoré","L'adoption de la Constitution","L'indépendance du pays"],"Blaise Compaoré lui a succédé et est resté au pouvoir jusqu'en 2014.");
Q('cg',HB,"Pendant combien d'années Blaise Compaoré a-t-il dirigé le Burkina Faso ?","27 ans (1987-2014)",["10 ans","15 ans","40 ans"],"Il a démissionné le 31 octobre 2014 après une insurrection populaire.");
Q('cg',HB,"Quelle Constitution, adoptée en 1991, a fondé la IVe République du Burkina Faso ?","La Constitution de 1991",["La Constitution de 1960","La Constitution de 1977","La Constitution de 2015"],"Elle a été modifiée à plusieurs reprises, notamment en 2024.");
Q('cg',HB,"Quel journaliste d'investigation a été assassiné le 13 décembre 1998 ?","Norbert Zongo",["Joseph Ki-Zerbo","Gaston Kaboré","Idrissa Ouédraogo"],"Directeur de L'Indépendant, il enquêtait sur la mort de David Ouédraogo. La phase d'instruction du dossier a été close en décembre 2026.");
Q('cg',HB,"Qui a présidé la transition de 2014-2015 après la chute de Compaoré ?","Michel Kafando",["Isaac Zida","Roch Marc Christian Kaboré","Gilbert Diendéré"],"Isaac Zida était son Premier ministre.");
Q('cg',HB,"Quel général a tenté un coup d'État en septembre 2015 ?","Gilbert Diendéré",["Honoré Traoré","Isaac Zida","Pingrenoma Zagré"],"Le putsch du Régiment de sécurité présidentielle (RSP) a échoué en une semaine.");
Q('cg',HB,"Quand Roch Marc Christian Kaboré a-t-il été élu président pour la première fois ?","En novembre 2015",["En novembre 2010","En octobre 2014","En janvier 2022"],"Il a été réélu en novembre 2020 et renversé le 24 janvier 2022.");
Q('cg',HB,"Quel est le nom de la guerre de décembre 1985 qui a opposé le Burkina au Mali ?","La guerre de la bande d'Agacher",["La guerre du Sahel","La guerre de l'Oudalan","La guerre du Liptako"],"La Cour internationale de justice a tranché le litige frontalier en 1986.");
Q('cg',HB,"Qui est la princesse légendaire à l'origine du peuple mossi ?","Yennenga",["Pabré","Ouidi","Zoodnoma"],"Son fils Ouédraogo (« étalon » en mooré) est l'ancêtre des Mossi.");
Q('cg',HB,"Comment s'appelle le chef traditionnel des Mossi de Ouagadougou ?","Le Mogho Naba",["Le Yatenga Naba","Le Tengsoba","Le Kombèmba"],"Sa cour se situe à Ouagadougou et il est le garant de la tradition mossi.");
Q('cg',HB,"Quelle ville était la capitale du royaume mossi du Yatenga ?","Ouahigouya",["Tenkodogo","Fada N'Gourma","Koudougou"],"Aujourd'hui, Ouahigouya est le chef-lieu de la région du Yaadga.");
Q('cg',HB,"Quel organe a dirigé le pays de 1983 à 1987 ?","Le Conseil national de la révolution (CNR)",["Le Front populaire","Le Comité militaire de redressement","Le Conseil de l'Entente"],"Le Front populaire de Blaise Compaoré lui a succédé en 1987.");
Q('cg',HB,"Quel lieutenant-colonel est arrivé au pouvoir le 24 janvier 2022 ?","Paul-Henri Sandaogo Damiba",["Ibrahim Traoré","Isaac Zida","Gilbert Diendéré"],"Il a été renversé le 30 septembre 2022 par le capitaine Ibrahim Traoré.");
Q('cg',HB,"Quel mouvement s'est inscrit dans la continuité de la Révolution démocratique et populaire de Sankara et a été lancé le 1er avril 2025 ?","La Révolution progressiste populaire (RPP)",["Le Front populaire","Le Mouvement des Serviteurs du Peuple","L'Alliance patriotique"],"Le capitaine Ibrahim Traoré l'a lancée officiellement le 1er avril 2025.");
/* ---- Institutions ---- */
Q('cg',IN,"Quel est le titre du chef de l'État burkinabè ?","Président du Faso",["Président de la République","Président du Burkina","Chef du gouvernement"],"Le mot « Faso » signifie « patrie » en dioula.");
Q('cg',IN,"Quelle est la capitale politique du Burkina Faso ?","Ouagadougou",["Bobo-Dioulasso","Koudougou","Ouahigouya"],"Bobo-Dioulasso est la capitale économique et culturelle.");
Q('cg',IN,"Quel organe exerce le pouvoir législatif depuis la Charte de la Révolution de 2026 ?","L'Assemblée législative du Peuple",["Le Sénat","Le Parlement de la CEDEAO","Le Conseil constitutionnel"],"Elle succède à l'Assemblée législative de transition.");
Q('cg',IN,"Qui dirige le gouvernement burkinabè ?","Le Premier ministre",["Le président de l'Assemblée","Le ministre de la Défense","Le Médiateur du Faso"],"Il est nommé par le Président du Faso.");
Q('cg',IN,"Quelle juridiction contrôle les comptes publics au Burkina Faso ?","La Cour des comptes",["La Cour de cassation","Le Conseil d'État","Le Conseil constitutionnel"],"Elle vérifie l'exécution du budget de l'État.");
Q('cg',IN,"Quelle juridiction est la plus haute en matière administrative ?","Le Conseil d'État",["La Cour de cassation","La Cour des comptes","Le Tribunal de commerce"],"La Cour de cassation est la plus haute juridiction de l'ordre judiciaire.");
Q('cg',IN,"Quelle institution reçoit les réclamations des citoyens contre l'administration ?","Le Médiateur du Faso",["Le Conseil d'État","La Cour des comptes","Le Haut-commissaire"],"Il est chargé de régler à l'amiable les litiges avec l'administration.");
Q('cg',IN,"Combien de régions compte le Burkina Faso depuis juillet 2025 ?","17",["13","15","20"],"La réforme du 2 juillet 2025 est passée de 13 à 17 régions et de 45 à 47 provinces, avec 350 départements.");
Q('cg',IN,"Combien de provinces compte le Burkina Faso depuis la réforme de 2025 ?","47",["45","50","13"],"Deux provinces ont été créées : Dyamongou et Karo-Peli.");
Q('cg',IN,"Qui dirige une région au Burkina Faso ?","Un gouverneur",["Un haut-commissaire","Un préfet","Un maire"],"Le haut-commissaire dirige la province, le préfet le département et le maire la commune.");
Q('cg',IN,"Quel ministère organise les concours directs de la fonction publique en 2026 ?","Le ministère des Serviteurs du Peuple (MSP)",["Le ministère de l'Éducation nationale","Le ministère de l'Économie","Le ministère de la Justice"],"Les inscriptions se font en ligne sur la plateforme e-concours.");
Q('cg',IN,"Sur quelle plateforme s'inscrit-on aux concours directs de la fonction publique ?","e-concours (econcours.gov.bf)",["facebook.com","burkina.gov.fr","concours.int"],"Les candidatures sont reçues exclusivement en ligne.");
Q('cg',IN,"Quel organisme délivre la carte nationale d'identité burkinabè (CNIB) ?","L'Office national d'identification (ONI)",["La Poste","La Mairie","La Douane"],"L'ONI aide aussi à authentifier les candidats des concours.");
/* ---- Symboles ---- */
Q('cg',SY,"Quelles sont les couleurs du drapeau du Burkina Faso ?","Rouge et vert avec une étoile jaune",["Noir, blanc et rouge","Vert, jaune et rouge","Bleu, blanc et rouge"],"Les deux bandes horizontales portent une étoile jaune-or à cinq branches au centre.");
Q('cg',SY,"Le drapeau de la Haute-Volta (1959-1984) comportait des bandes :","Noire, blanche et rouge",["Rouge et verte","Vertes et jaunes","Bleues et blanches"],"Elles rappelaient les trois Volta : noire, blanche et rouge.");
Q('cg',SY,"Combien de branches compte l'étoile du drapeau burkinabè ?","Cinq",["Trois","Quatre","Sept"],"Elle est de couleur jaune-or.");
Q('cg',SY,"Comment s'appelle l'hymne national du Burkina Faso ?","Le Ditanyè",["La Voltaïque","Le Chant du Faso","L'Étalon"],"Il a été adopté en 1984 sous Thomas Sankara et on l'appelle aussi « Chant de la victoire ».");
Q('cg',SY,"Quelle est la devise du Burkina Faso depuis la révision constitutionnelle de 2024 ?","La Patrie ou la mort, nous vaincrons",["Unité, Progrès, Justice","Travail, Liberté, Patrie","Dignité et Souveraineté"],"Elle est inscrite à l'article 34 de la Constitution.");
Q('cg',SY,"Quelle devise le Burkina Faso a-t-il utilisée de 1997 à 2024 ?","Unité, Progrès, Justice",["La Patrie ou la mort, nous vaincrons","Fraternité, Travail, Progrès","Union, Discipline, Travail"],"Elle avait été adoptée sous Blaise Compaoré.");
Q('cg',SY,"Quelle monnaie est utilisée au Burkina Faso ?","Le franc CFA (XOF)",["Le cédi","Le naira","Le dalasi"],"Elle est émise par la BCEAO.");
Q('cg',SY,"Quelle est la langue la plus parlée au Burkina Faso ?","Le mooré",["Le dioula","Le fulfuldé","Le gulmancema"],"Le dioula et le fulfuldé sont aussi très répandus.");
Q('cg',SY,"Quel jour célèbre-t-on la fête nationale du Burkina Faso ?","Le 11 décembre",["Le 5 août","Le 4 août","Le 1er mai"],"Elle commémore la proclamation de la République en 1958.");
/* ---- Géographie ---- */
Q('cg',GB,"Le Burkina Faso est un pays :","Enclavé d'Afrique de l'Ouest",["Côtier d'Afrique de l'Ouest","Insulaire","D'Afrique centrale"],"Il n'a pas de façade maritime.");
Q('cg',GB,"Quelle est la superficie approximative du Burkina Faso ?","274 000 km²",["100 000 km²","450 000 km²","1 000 000 km²"],"Soit environ la moitié de la France.");
Q('cg',GB,"Combien de pays voisins le Burkina Faso a-t-il ?","6",["4","5","8"],"Mali, Niger, Bénin, Togo, Ghana et Côte d'Ivoire.");
Q('cg',GB,"Lequel de ces pays n'est PAS voisin du Burkina Faso ?","Le Sénégal",["Le Ghana","Le Togo","Le Niger"],"Le Sénégal n'a pas de frontière avec le Burkina.");
Q('cg',GB,"Quel est le point culminant du Burkina Faso ?","Le Tenakourou (749 m)",["Le mont Nimba","Le mont Cameroun","Les pics de Sindou"],"Il se situe dans l'Ouest du pays.");
Q('cg',GB,"Quel est l'ancien nom du fleuve Mouhoun ?","La Volta noire",["La Volta blanche","La Volta rouge","Le Niger"],"Le Nakambé est la Volta blanche et le Nazinon la Volta rouge.");
Q('cg',GB,"Comment s'appelle la Volta blanche ?","Le Nakambé",["Le Mouhoun","Le Nazinon","La Comoé"],"Les trois Volta convergent vers le Ghana.");
Q('cg',GB,"Quel est le plus grand lac naturel du Burkina Faso ?","Le lac Bam",["Le lac Tengrela","Le lac de Bagré","Le lac Volta"],"Il se trouve près de Kaya.");
Q('cg',GB,"Quel barrage alimente en grande partie Ouagadougou en eau ?","Le barrage de Ziga",["Le barrage de Bagré","Le barrage de Kompienga","Le barrage de Samandéni"],"L'ONEA exploite cette ressource.");
Q('cg',GB,"Quel site proche de Banfora est célèbre pour ses cascades ?","Karfiguéla",["Loropéni","Tiébélé","Nazinga"],"Les cascades de Karfiguéla et les pics de Sindou attirent les touristes.");
Q('cg',GB,"Quel site burkinabè a été inscrit en 2009 au patrimoine mondial de l'UNESCO ?","Les ruines de Loropéni",["Le palais de Ouagadougou","Le lac Bam","La mare de Bala"],"C'était le premier site burkinabè inscrit.");
Q('cg',GB,"Quel est le climat dominant du Burkina Faso ?","Soudano-sahélien",["Équatorial","Méditerranéen","Océanique"],"Il comprend une saison des pluies et une longue saison sèche.");
Q('cg',GB,"Comment appelle-t-on le vent sec et poussiéreux de la saison sèche ?","L'harmattan",["La mousson","Le sirocco","Le mistral"],"Il souffle du Sahara vers le golfe de Guinée.");
Q('cg',GB,"Quelle est la deuxième ville du Burkina Faso ?","Bobo-Dioulasso",["Koudougou","Ouahigouya","Banfora"],"Elle est le chef-lieu de la région du Guiriko.");
Q('cg',GB,"Quel est le chef-lieu de la région du Kadiogo ?","Ouagadougou",["Bobo-Dioulasso","Kaya","Dori"],"Kadiogo est la région de la capitale.");
Q('cg',GB,"Quelle est la nouvelle appellation de l'ancienne région du Nord ?","Yaadga",["Kuilsé","Liptako","Nakambé"],"Son chef-lieu est Ouahigouya.");
Q('cg',GB,"Quelle est la nouvelle appellation de l'ancienne région du Sahel (chef-lieu Dori) ?","Liptako",["Soum","Sirba","Goulmou"],"Le Soum (chef-lieu Djibo) a été créé à côté.");
Q('cg',GB,"Quelle région a pour chef-lieu Bobo-Dioulasso depuis 2025 ?","Le Guiriko",["Le Kadiogo","Le Nando","Le Bankui"],"Elle correspond à l'ancienne région des Hauts-Bassins.");
Q('cg',GB,"Quelle région a pour chef-lieu Dédougou ?","Le Bankui",["Le Sourou","Le Nando","Le Goulmou"],"Le Sourou (Tougan) a été créé à partir de la Boucle du Mouhoun.");
Q('cg',GB,"Quelles sont les quatre régions créées par la réforme de juillet 2025 ?","Soum, Sirba, Tapoa et Sourou",["Kadiogo, Guiriko, Nando et Bankui","Yaadga, Liptako, Goulmou et Nakambé","Djôrô, Kuilsé, Tapoa et Soum"],"Chefs-lieux : Djibo, Bogandé, Diapaga et Tougan.");
Q('cg',GB,"Quelle ville est le chef-lieu de la région de Nakambé ?","Tenkodogo",["Manga","Gaoua","Fada N'Gourma"],"Tenkodogo est aussi réputée pour son passé mossi.");
Q('cg',GB,"Quelle est la ville chef-lieu du Goulmou (ex-région de l'Est) ?","Fada N'Gourma",["Dori","Diapaga","Bogandé"],"L'Est a été divisé en trois régions : Goulmou, Sirba et Tapoa.");
Q('cg',GB,"Quel recensement a dénombré environ 20,5 millions de Burkinabè ?","Le recensement général de 2019",["Le recensement de 1985","Le recensement de 1996","Le recensement de 2006"],"La population est estimée à plus de 22 millions d'habitants aujourd'hui.");
/* ---- Culture et arts ---- */
Q('cg',CA,"Que signifie FESPACO ?","Festival panafricain du cinéma et de la télévision de Ouagadougou",["Foire économique et sociale du Pays et de l'Afrique","Festival de la paix et de la culture de l'Ouest","Fête des sports et de la culture de Ouaga"],"Créé en 1969, il a lieu tous les deux ans à Ouagadougou.");
Q('cg',CA,"Quelle est la plus haute récompense du FESPACO ?","L'Étalon d'or de Yennenga",["Le Baobab d'or","La Palme de Ouaga","Le Lion du Faso"],"Elle fait référence à la princesse Yennenga.");
Q('cg',CA,"Que signifie SIAO ?","Salon international de l'artisanat de Ouagadougou",["Société internationale des arts d'Ouaga","Semaine internationale des arts et objets","Salon industriel d'Afrique de l'Ouest"],"Il se tient tous les deux ans.");
Q('cg',CA,"Quelle manifestation biennale se déroule à Bobo-Dioulasso ?","La Semaine nationale de la culture (SNC)",["Le FESPACO","Le SIAO","Les Nuits atypiques de Koudougou"],"La SNC 2026 a eu lieu à Bobo-Dioulasso.");
Q('cg',CA,"Dans quelle ville se tiennent les Nuits atypiques (NAK) ?","Koudougou",["Gaoua","Banfora","Dori"],"C'est un festival de musique organisé en décembre.");
Q('cg',CA,"Dans quelle ville se tient le festival des masques FESTIMA ?","Dédougou",["Tenkodogo","Ziniaré","Diapaga"],"Le festival met à l'honneur les masques des peuples de l'Ouest.");
Q('cg',CA,"Quel instrument traditionnel est fait de lames de bois et de calebasses ?","Le balafon",["Le djembé","La flûte peule","Le tam-tam parleur"],"Il est joué dans plusieurs régions de l'Afrique de l'Ouest.");
Q('cg',CA,"Le « tô » est un plat à base de :","Farine de mil, de sorgho ou de maïs",["Riz et poisson","Manioc et igname","Pomme de terre"],"Il se mange avec une sauce.");
Q('cg',CA,"Qu'est-ce que le « Faso dan fani » ?","Un pagne tissé en coton",["Une danse traditionnelle","Un masque","Un instrument de musique"],"Son usage a été encouragé sous Thomas Sankara.");
Q('cg',CA,"Quel cinéaste burkinabè a réalisé « Tilaï », Grand prix du jury à Cannes en 1990 ?","Idrissa Ouédraogo",["Gaston Kaboré","Ousmane Sembène","Dani Kouyaté"],"Il est aussi l'auteur de « Yaaba ».");
Q('cg',CA,"Quel cinéaste burkinabè est l'auteur de « Wend Kuuni » ?","Gaston Kaboré",["Idrissa Ouédraogo","Pierre Yaméogo","Fanta Régina Nacro"],"Ce film de 1982 est un classique du cinéma africain.");
Q('cg',CA,"Quel historien burkinabè a écrit « Histoire de l'Afrique noire » ?","Joseph Ki-Zerbo",["Cheikh Anta Diop","Norbert Zongo","Frantz Fanon"],"Il est une grande figure de l'historiographie africaine.");
Q('cg',CA,"Quel peuple représente la majorité de la population burkinabè ?","Les Mossi",["Les Peuls","Les Bobo","Les Gourmantché"],"On y trouve aussi des Peuls, Gourounsi, Bissa, Lobi, Dagara, Bobo…");
Q('cg',CA,"Quel village du Sud est célèbre pour ses concessions aux murs peints ?","Tiébélé",["Loropéni","Nazinga","Boromo"],"Il est habité par les Kassena.");
Q('cg',CA,"Quel mouvement citoyen, fondé en 2013 par des artistes, a joué un rôle clé en 2014 ?","Le Balai citoyen",["Le Front populaire","Le Mouvement du 3 janvier","L'Union des artistes"],"Il a été cofondé par le rappeur Smockey et le reggaeman Sams'K Le Jah.");
/* ---- Économie du Burkina ---- */
Q('cg',EB,"Quel est le premier produit d'exportation du Burkina Faso ?","L'or",["Le coton","Le sésame","Le zinc"],"Il devance le coton depuis 2009.");
Q('cg',EB,"Quelle culture est surnommée « l'or blanc » ?","Le coton",["Le sésame","Le karité","Le mil"],"Le Burkina est l'un des principaux producteurs africains de coton.");
Q('cg',EB,"Quelle société encadre la filière coton à l'Ouest du Burkina Faso ?","La SOFITEX",["La SONABEL","La SONATUR","Le LONAB"],"Faso Coton et la SOCOMA sont les deux autres sociétés cotonnières.");
Q('cg',EB,"Que signifie PNDES ?","Plan national de développement économique et social",["Programme national de défense de l'État et de la Société","Plan numérique pour le développement de l'éducation et du savoir","Pacte national pour la démocratie et l'égalité sociale"],"Il a été mis en œuvre à partir de 2016.");
Q('cg',EB,"Quel est le nouveau plan de développement du Burkina pour 2026-2030 ?","Le Plan RELANCE",["Le PNDES II","Le Plan Sahel","Le Plan Marshall du Faso"],"Il a été adopté en janvier 2026.");
Q('cg',EB,"Quel est le nom de l'initiative présidentielle qui vise l'autosuffisance alimentaire ?","L'Offensive agropastorale et halieutique",["Le Plan Sahel Vert","L'Opération Mil d'or","La Marche du riz"],"Le chef de l'État a affirmé dans son message du 31 décembre 2025 que l'autosuffisance alimentaire était atteinte en 2025.");
Q('cg',EB,"Quelle mine d'or se trouve dans le Sahel burkinabè ?","Essakane",["Tambao","Poura","Karma"],"Tambao est un gisement de manganèse dans le Nord-Est.");
Q('cg',EB,"Quel produit est tiré de la noix de karité ?","Le beurre de karité",["L'huile de palme","Le miel","Le coton"],"Il est surtout produit par des groupements de femmes.");
/* ---- AES et intégration régionale ---- */
Q('cg',AE,"Quels pays forment la Confédération des États du Sahel (AES) ?","Burkina Faso, Mali et Niger",["Burkina Faso, Ghana et Togo","Mali, Sénégal et Mauritanie","Niger, Tchad et Burkina Faso"],"Les trois pays ont quitté la CEDEAO en janvier 2025.");
Q('cg',AE,"Combien de pays la CEDEAO compte-t-elle après le départ des trois États de l'AES ?","12",["15","10","8"],"Elle en comptait 15 avant le retrait.");
Q('cg',AE,"Combien d'États sont membres de l'UEMOA ?","8",["5","12","15"],"Bénin, Burkina, Côte d'Ivoire, Guinée-Bissau, Mali, Niger, Sénégal et Togo.");
Q('cg',AE,"Où se trouve le siège de la Commission de l'UEMOA ?","Ouagadougou",["Dakar","Abidjan","Lomé"],"La BCEAO est à Dakar et la BOAD à Lomé.");
Q('cg',AE,"Depuis avril 2025, quel passeport le Burkina Faso utilise-t-il exclusivement ?","Le passeport AES",["Le passeport CEDEAO","Le passeport UEMOA","Le passeport UA"],"Une carte d'identité biométrique AES a suivi en décembre 2025.");
Q('cg',AE,"De quelle organisation le Burkina Faso a-t-il annoncé son retrait en 2025 ?","L'Organisation internationale de la Francophonie (OIF)",["L'Union africaine","L'ONU","La Banque mondiale"],"Il s'est aussi retiré de la Cour pénale internationale en septembre 2025.");
Q('cg',AE,"Combien d'États membres compte l'Union africaine ?","55",["44","54","60"],"Son siège est à Addis-Abeba.");

;
/* ===== qmonde.js ===== */
/* Culture générale (monde et Afrique) + matières spécialisées */
const HA="Histoire de l'Afrique",HM='Histoire du monde',GA="Géographie de l'Afrique",GM='Géographie du monde',SC='Sciences',SE='Santé et environnement',SP='Sport',PE='Personnalités';
Q('cg',HA,"En quelle année la plupart des colonies françaises d'Afrique sont-elles devenues indépendantes ?","1960",["1945","1975","1990"],"1960 est surnommée « l'année de l'Afrique » : dix-sept pays accèdent à l'indépendance.");
Q('cg',HA,"Quel pays d'Afrique subsaharienne est devenu indépendant le premier, en 1957 ?","Le Ghana",["Le Nigeria","Le Sénégal","La Guinée"],"Kwame Nkrumah en fut le premier dirigeant.");
Q('cg',HA,"La conférence de Berlin (1884-1885) a organisé :","Le partage de l'Afrique entre puissances européennes",["L'indépendance de l'Afrique","La création de l'OUA","La fin de la Seconde Guerre mondiale"],"Elle a fixé les règles de la colonisation du continent.");
Q('cg',HA,"Où a été créée l'Organisation de l'unité africaine (OUA) en 1963 ?","À Addis-Abeba",["À Dakar","À Accra","À Alger"],"Elle est devenue l'Union africaine en 2002.");
Q('cg',HA,"Quel dirigeant a été élu président de l'Afrique du Sud en 1994 après la fin de l'apartheid ?","Nelson Mandela",["Desmond Tutu","Thabo Mbeki","Jacob Zuma"],"Il a reçu le prix Nobel de la paix en 1993.");
Q('cg',HA,"Qui est le fondateur de l'empire du Mali, au XIIIe siècle ?","Soundiata Keïta",["Kankou Moussa","Askia Mohammed","Samory Touré"],"Il est associé à la charte du Kouroukan Fouga.");
Q('cg',HA,"Quel résistant malinké a lutté contre la conquête coloniale française ?","Samory Touré",["Soundiata Keïta","Behanzin","Lat Dior"],"Il a fondé l'empire wassoulou.");
Q('cg',HM,"En quelle année a eu lieu la Révolution française ?","1789",["1492","1815","1914"],"Elle a donné naissance à la Déclaration des droits de l'homme et du citoyen.");
Q('cg',HM,"Quelles années ont marqué la Première Guerre mondiale ?","1914-1918",["1905-1910","1939-1945","1950-1953"],"Elle s'est terminée par l'armistice du 11 novembre 1918.");
Q('cg',HM,"En quelle année l'ONU a-t-elle été créée ?","1945",["1919","1960","1989"],"La Charte des Nations unies a été signée à San Francisco.");
Q('cg',HM,"En quelle année le mur de Berlin est-il tombé ?","1989",["1961","1975","2001"],"Il symbolisait la division de l'Europe pendant la guerre froide.");
Q('cg',HM,"Quand l'Organisation mondiale de la santé a-t-elle déclaré la pandémie de COVID-19 ?","En mars 2020",["En décembre 2018","En janvier 2022","En juin 2021"],"La déclaration a eu lieu le 11 mars 2020.");
Q('cg',GA,"Quel est le plus long fleuve d'Afrique ?","Le Nil",["Le Niger","Le Congo","Le Zambèze"],"Il traverse notamment le Soudan et l'Égypte.");
Q('cg',GA,"Quel est le plus grand désert chaud du monde ?","Le Sahara",["Le Kalahari","Le Gobi","Le Namib"],"Il couvre une grande partie de l'Afrique du Nord.");
Q('cg',GA,"Quelle est la capitale du Mali ?","Bamako",["Niamey","Dakar","Conakry"],"Elle a accueilli le deuxième sommet de l'AES en décembre 2025.");
Q('cg',GA,"Quelle est la capitale du Niger ?","Niamey",["Zinder","Agadez","Maradi"],"Niamey a accueilli le sommet de création de la Confédération AES en juillet 2024.");
Q('cg',GA,"Quelle est la capitale économique de la Côte d'Ivoire ?","Abidjan",["Yamoussoukro","Bouaké","San-Pédro"],"Yamoussoukro est la capitale politique.");
Q('cg',GM,"Quel est le plus grand océan du monde ?","L'océan Pacifique",["L'océan Atlantique","L'océan Indien","L'océan Arctique"],"Il couvre environ un tiers de la surface du globe.");
Q('cg',GM,"Quel est le pays le plus peuplé du monde depuis 2023 ?","L'Inde",["La Chine","Les États-Unis","L'Indonésie"],"Elle a dépassé la Chine en 2023.");
Q('cg',GM,"Quel est le plus haut sommet du monde ?","L'Everest",["Le Kilimandjaro","Le mont Blanc","Le K2"],"Il culmine à environ 8 849 m dans l'Himalaya.");
Q('cg',SC,"Quelle est la formule chimique de l'eau ?","H2O",["CO2","O2","NaCl"],"Elle est formée de deux atomes d'hydrogène et d'un atome d'oxygène.");
Q('cg',SC,"Quel scientifique a découvert la pénicilline ?","Alexander Fleming",["Louis Pasteur","Marie Curie","Isaac Newton"],"La découverte date de 1928.");
Q('cg',SC,"Quelle planète est surnommée la planète rouge ?","Mars",["Vénus","Jupiter","Mercure"],"Sa couleur vient de l'oxyde de fer présent à sa surface.");
Q('cg',SC,"Quel gaz est le principal responsable de l'effet de serre ?","Le dioxyde de carbone (CO2)",["L'azote","L'hélium","L'oxygène"],"Son excès est lié à la combustion des énergies fossiles.");
Q('cg',SE,"Quel insecte transmet le paludisme ?","Le moustique anophèle femelle",["La mouche tsé-tsé","Le criquet","La puce"],"Il transmet le parasite Plasmodium.");
Q('cg',SE,"Où se situe le siège de l'Organisation mondiale de la santé (OMS) ?","À Genève",["À New York","À Paris","À Addis-Abeba"],"L'OMS est une agence spécialisée de l'ONU.");
Q('cg',SE,"Quelle est la Journée mondiale de l'eau ?","Le 22 mars",["Le 8 mars","Le 5 juin","Le 1er décembre"],"Le 5 juin est la Journée mondiale de l'environnement.");
Q('cg',SE,"Qu'est-ce que la désertification ?","L'avancée du désert sur des terres productives",["Le recul du désert","La montée des eaux","La culture sous serre"],"Elle touche fortement le Sahel.");
Q('cg',SP,"Quel est le surnom de l'équipe nationale de football du Burkina Faso ?","Les Étalons",["Les Lions","Les Aigles","Les Éléphants"],"Le surnom fait référence à l'étalon de la princesse Yennenga.");
Q('cg',SP,"Contre quel pays le Burkina Faso a-t-il disputé la finale de la CAN 2013 ?","Le Nigeria",["Le Ghana","La Côte d'Ivoire","L'Égypte"],"Les Étalons ont perdu 1-0, un résultat historique pour le pays.");
Q('cg',SP,"Quel athlète burkinabè a remporté le bronze au triple saut aux Jeux olympiques de Tokyo ?","Hugues Fabrice Zango",["Pierre Mabo","Sidiki Traoré","Mamadou Konaté"],"C'était la première médaille olympique du Burkina Faso.");
Q('cg',SP,"Comment s'appelle la grande course cycliste du Burkina Faso ?","Le Tour du Faso",["Le Tour du Sahel","Le Tour de l'Étalon","La Route du coton"],"Elle se déroule chaque année à l'automne.");
Q('cg',PE,"Qui est le secrétaire général de l'ONU jusqu'au 31 décembre 2026 ?","António Guterres",["Ban Ki-moon","Kofi Annan","Boutros Boutros-Ghali"],"Il a été reconduit pour un second mandat en 2022.");
Q('cg',PE,"Quelle militante kényane a reçu le prix Nobel de la paix en 2004 ?","Wangari Maathai",["Ellen Johnson Sirleaf","Malala Yousafzai","Leymah Gbowee"],"Elle a fondé le mouvement de la Ceinture verte.");
Q('cg',PE,"Quel cinéaste sénégalais est surnommé le père du cinéma africain ?","Ousmane Sembène",["Idrissa Ouédraogo","Souleymane Cissé","Abderrahmane Sissako"],"Il est notamment l'auteur de « La Noire de… ».");
/* ===== ACTUALITÉ : Burkina Faso 2025-2026 (compléments) ===== */
const B26='Burkina Faso 2025-2026';
Q('ac',B26,"Quelle réforme a été adoptée en Conseil des ministres le 2 juillet 2025 ?","Un nouveau découpage : 17 régions et 47 provinces",["La création d'une nouvelle monnaie","La suppression des communes","Le retour à 13 régions"],"Le pays est passé de 13 à 17 régions et de 45 à 47 provinces, avec 350 départements. Les noms sont désormais en langues nationales.");
Q('ac',B26,"Quelle région a été créée en 2025 avec Djibo pour chef-lieu ?","Le Soum",["Le Sourou","La Tapoa","La Sirba"],"Les trois autres nouvelles régions sont la Sirba, la Tapoa et le Sourou.");
Q('ac',B26,"Quel type de passeport le Burkina Faso utilise-t-il exclusivement depuis avril 2025 ?","Le passeport de l'AES",["Le passeport de la CEDEAO","Le passeport de l'UEMOA","Le passeport de la Francophonie"],"Une carte d'identité biométrique de l'AES a suivi en décembre 2025.");
Q('ac',B26,"Quel mouvement politique a été lancé le 1er avril 2025 par le capitaine Ibrahim Traoré ?","La Révolution progressiste populaire (RPP)",["Le Front populaire","L'Union pour le progrès","La Transition démocratique"],"Elle s'inscrit dans la continuité de la Révolution démocratique et populaire de Thomas Sankara.");
Q('ac',B26,"De quelle organisation le Burkina Faso a-t-il annoncé son retrait en 2025, en plus de la CPI ?","L'Organisation internationale de la Francophonie",["L'ONU","L'Union africaine","L'UEMOA"],"Le retrait de la CPI a été annoncé en septembre 2025.");
Q('ac',B26,"Quel événement a eu lieu le 8 décembre 2025 à Bobo-Dioulasso ?","L'atterrissage forcé d'un avion militaire nigérian",["L'ouverture d'un sommet de l'AES","Le FESPACO","L'inauguration d'un barrage"],"Le Nigeria a présenté ses excuses officielles au Burkina Faso.");
Q('ac',B26,"En 2025, le gouvernement burkinabè a déclaré persona non grata :","La coordinatrice résidente de l
Q('ac',B26,"Quel centre de soins a été rendu opérationnel à Bobo-Dioulasso en 2025 ?","Le centre de radiothérapie",["Le centre de dialyse","Un laboratoire de génétique","Une école de médecine"],"Le CHU de Pala a aussi été mis en service.");
Q('ac',B26,"Quelle date a marqué la clôture de l'instruction du dossier Norbert Zongo ?","Le 4 décembre 2026",["Le 13 décembre 1998","Le 15 octobre 1987","Le 31 octobre 2014"],"Le procès pourrait se tenir au premier trimestre 2027.");
Q('ac',B26,"Combien de candidatures ont été enregistrées pour les concours directs 2026 de la fonction publique, pour 7 545 postes ?","Plus de 2 millions",["Environ 50 000","Environ 300 000","Moins de 10 000"],"Les épreuves se sont déroulées du 15 au 22 juillet 2026 sur l'ensemble du territoire.");
Q('ac',B26,"Quand les inscriptions des concours directs 2026 ont-elles été reçues pour les « autres concours directs » ?","Du 11 mai au 11 juin 2026",["En janvier 2026","En septembre 2026","En décembre 2026"],"Elles se font exclusivement en ligne sur econcours.gov.bf.");
Q('ac',B26,"Quelle institution est chargée des concours directs en 2026 ?","Le ministère des Serviteurs du Peuple",["Le ministère de la Santé","Le ministère de l'Économie","Le ministère de la Justice"],"Son secrétaire général est Suanyaba Rodrigue Oboulbiga.");
Q('ac',B26,"Quelle devise est inscrite à l'article 34 de la Constitution depuis 2024 ?","La Patrie ou la mort, nous vaincrons",["Unité, Progrès, Justice","Honneur et Patrie","Travail, Liberté, Fraternité"],"Elle remplace la devise « Unité, Progrès, Justice » en vigueur depuis 1997.");
/* ===== ACTUALITÉ : AES, Afrique, monde ===== */
Q('ac','AES et Afrique',"Quelle institution militaire commune les États de l'AES ont-ils activée en décembre 2025 ?","La Force unifiée de l'AES",["La Force de la CEDEAO","La Force de l'OTAN","La Brigade de l'ONU"],"L'étendard lui a été remis à Bamako le 20 décembre 2025.");
Q('ac','AES et Afrique',"Dans quelle ville s'est tenu le 2e sommet de la Confédération AES, en décembre 2025 ?","Bamako",["Niamey","Ouagadougou","Dakar"],"Le 3e sommet est prévu à Ouagadougou le 23 décembre 2026.");
Q('ac','Monde',"Quel pape a été élu en mai 2025 ?","Léon XIV",["François II","Benoît XVII","Jean XXIV"],"Premier pape américain de l'histoire.");
Q('ac','Monde',"Quelle ville a accueilli la COP30 en novembre 2025 ?","Belém (Brésil)",["Dubaï","Glasgow","Charm el-Cheikh"],"C'était la 30e conférence de l'ONU sur le climat.");
Q('ac','Monde',"Qui a reçu le Nobel de la paix 2025 ?","María Corina Machado",["Narges Mohammadi","Greta Thunberg","Navi Pillay"],"L'opposante vénézuélienne a été récompensée pour son combat pour la démocratie.");
Q('ac','Sport',"Quel joueur a remporté le Ballon d'or 2025 ?","Ousmane Dembélé",["Lamine Yamal","Mohamed Salah","Raphinha"],"Il avait remporté la Ligue des champions avec le PSG.");
/* ===== FINANCES PUBLIQUES, DOUANE, DROIT, DÉFENSE (compléments) ===== */
Q('ec','Finances publiques',"Que fait la loi de finances ?","Elle prévoit et autorise les recettes et les dépenses de l'État pour l'année",["Elle fixe le taux de change","Elle crée les tribunaux","Elle organise les élections"],"Elle est votée par le Parlement avant le début de l'exercice.");
Q('ec','Finances publiques',"Quelle est la durée de l'exercice budgétaire au Burkina Faso ?","Du 1er janvier au 31 décembre",["Du 1er juillet au 30 juin","Du 1er avril au 31 mars","Du 1er octobre au 30 septembre"],"Il correspond à l'année civile.");
Q('ec','Finances publiques',"Quel principe sépare les ordonnateurs des comptables publics ?","La séparation de l'ordonnateur et du comptable",["L'universalité budgétaire","L'annualité budgétaire","L'unité de caisse"],"L'ordonnateur décide la dépense et le comptable la paie.");
Q('ec','Finances publiques',"Quelle direction collecte les impôts au Burkina Faso ?","La Direction générale des impôts (DGI)",["La Direction générale des douanes (DGD)","La BCEAO","La Cour des comptes"],"La DGD s'occupe des droits de douane et le Trésor de la caisse de l'État.");
Q('ec','Finances publiques',"Quelle est la limite du déficit budgétaire fixée par le pacte de convergence de l'UEMOA ?","3 % du PIB",["1 % du PIB","8 % du PIB","15 % du PIB"],"Les autres critères sont un endettement inférieur à 70 % du PIB et une inflation inférieure à 3 %.");
Q('ec','Finances publiques',"Quel est le taux normal de la TVA au Burkina Faso ?","18 %",["5 %","10 %","25 %"],"Elle s'applique à la plupart des biens et services.");
Q('ec','Comptabilité',"Quel est le plan comptable applicable dans les pays de l'OHADA ?","Le SYSCOHADA révisé",["Le Plan comptable général français","Les normes US GAAP","Le plan comptable ONU"],"Le SYSCOHADA révisé est en vigueur depuis 2018.");
Q('ec','Économie générale',"Que mesure le PIB ?","La richesse produite sur un territoire pendant une année",["La dette publique","Le nombre d'habitants","Les exportations seulement"],"PIB signifie produit intérieur brut.");
Q('dn','Notions de douane',"Quel jour célèbre-t-on la Journée internationale de la douane ?","Le 26 janvier",["Le 1er mai","Le 8 mars","Le 5 juin"],"Elle a été instituée par l'Organisation mondiale des douanes.");
Q('dn','Notions de douane',"Où se situe le siège de l'Organisation mondiale des douanes (OMD) ?","À Bruxelles",["À Genève","À Paris","À Washington"],"Elle est née en 1952 sous le nom de Conseil de coopération douanière.");
Q('dn','Notions de douane',"Que signifie TEC ?","Tarif extérieur commun",["Taxe exceptionnelle de crise","Traité d'entente commerciale","Taux d'échange courant"],"Il est appliqué aux produits importés de l'extérieur de l'union douanière.");
Q('dn','Notions de douane',"Quelle est la mission d'un agent des douanes à la frontière ?","Contrôler les marchandises qui entrent et sortent",["Délivrer les passeports","Juger les infractions","Vérifier les diplômes"],"La douane a aussi une mission fiscale et de lutte contre la fraude.");
Q('dn','Commerce et intégration',"Quelle zone vise à supprimer les droits de douane sur la plupart des marchandises échangées en Afrique ?","La ZLECAf",["La CEDEAO seule","L'OTAN","L'OPEP"],"Les échanges ont démarré le 1er janvier 2021.");
Q('dn','Notions de douane',"Quelle marchandise est généralement prohibée à l'importation ?","Les stupéfiants",["Les médicaments homologués","Le riz","Les livres scolaires"],"Les armes et munitions non autorisées sont également prohibées.");
Q('dr','Procédure pénale',"Quel principe signifie qu'une personne est considérée innocente tant qu'elle n'est pas jugée coupable ?","La présomption d'innocence",["Le droit de grâce","La légitime défense","Le flagrant délit"],"Il protège toute personne poursuivie.");
Q('dr','Procédure pénale',"Comment appelle-t-on la privation de liberté d'une personne par un officier de police judiciaire pour les besoins de l'enquête ?","La garde à vue",["La détention provisoire","La libération conditionnelle","La mise en demeure"],"Elle est encadrée par la loi et dure un temps limité.");
Q('dr','Procédure pénale',"Quel magistrat conduit l'instruction préparatoire ?","Le juge d'instruction",["Le procureur","Le greffier","Le bâtonnier"],"Il recueille les preuves à charge et à décharge.");
Q('dr','Procédure pénale',"Quelle est la classification des infractions pénales ?","Contravention, délit, crime",["Faute, délit, drame","Amende, prison, mort","Vol, fraude, crime"],"Les crimes sont les infractions les plus graves.");
Q('dr','Procédure pénale',"Quelle voie de recours permet de contester un jugement devant la cour d'appel ?","L'appel",["Le pourvoi en cassation","La grâce","La prescription"],"Le pourvoi en cassation est porté devant la Cour de cassation.");
Q('dr','Procédure pénale',"Quel organe représente la société dans un procès pénal et requiert une peine ?","Le ministère public (parquet)",["Le greffe","Le jury","Le syndic"],"Le procureur est le chef du parquet.");
Q('dr','Procédure pénale',"Qu'est-ce que le flagrant délit ?","Une infraction qui se commet ou vient de se commettre",["Une infraction prescrite","Une infraction civile","Une peine avec sursis"],"Il permet des procédures accélérées.");
Q('dr','Institutions',"Quelle juridiction est la plus haute de l'ordre judiciaire au Burkina Faso ?","La Cour de cassation",["Le Conseil d'État","La Cour des comptes","Le tribunal de grande instance"],"Elle veille à la bonne application du droit.");
Q('df','Sécurité au Burkina',"Que signifie FDS ?","Forces de défense et de sécurité",["Fonds de développement du Sahel","Force de dissuasion stratégique","Fédération de défense sociale"],"Elle regroupe l'armée, la gendarmerie, la police et les autres corps armés.");
Q('df','Sécurité au Burkina',"De quel ministère relève la gendarmerie nationale burkinabè ?","Le ministère de la Guerre et de la Défense de la Patrie",["Le ministère de la Justice","Le ministère de l'Économie","Le ministère de la Santé"],"Elle a un statut militaire.");
Q('df','Droit humanitaire',"Qui a fondé le Comité international de la Croix-Rouge (CICR) ?","Henry Dunant",["Louis Pasteur","Nelson Mandela","Albert Schweitzer"],"Le CICR a été fondé en 1863 à Genève.");
Q('df','Droit humanitaire',"Combien de Conventions de Genève ont été adoptées en 1949 ?","4",["2","6","10"],"Elles protègent les blessés, les prisonniers de guerre et les civils.");
Q('df','Droit humanitaire',"Combien de membres permanents compte le Conseil de sécurité de l'ONU ?","5",["3","10","15"],"États-Unis, Russie, Chine, France et Royaume-Uni.");
Q('df','Droit humanitaire',"Où se situe le siège d'Interpol ?","À Lyon",["À Bruxelles","À Genève","À La Haye"],"Interpol coordonne la coopération policière internationale.");

;
/* ===== recrut.js ===== */
/* ConcoursPro v2 – Recrutements des sociétés d'État */
const SOCS=[
 {id:'ONEA',n:'ONEA',d:'Eau potable et assainissement'},{id:'LONAB',n:'LONAB',d:'Loterie nationale burkinabè'},
 {id:'SONABHY',n:'SONABHY',d:'Hydrocarbures'},{id:'SONAGESS',n:'SONAGESS',d:'Stock de sécurité alimentaire'},
 {id:'SONATUR',n:'SONATUR',d:'Aménagement des terrains urbains'},{id:'SONABEL',n:'SONABEL',d:'Électricité'}];
const METS=[
 {id:'elec',n:'Électricité',ic:'bolt'},{id:'eau',n:'Eau et assainissement',ic:'drop'},{id:'compta',n:'Comptabilité',ic:'coins'},
 {id:'secr',n:'Secrétariat',ic:'doc'},{id:'info',n:'Informatique',ic:'monitor'},{id:'comm',n:'Commerce et clientèle',ic:'user'},{id:'meca',n:'Mécanique',ic:'wrench'}];
const TESTS=[{id:'vue',n:'Vue d\'ensemble',d:'Qui fait quoi, sigles',ic:'briefcase'},{id:'monde',n:'Le monde du travail',d:'Contrat, paie, organisation',ic:'doc'},{id:'logique',n:'Logique',d:'Suites, figures, calcul',ic:'grid'},{id:'cult',n:'Culture générale',d:'Pays, Afrique, monde',ic:'globe'}];
const RQ=[];
const R=(k,q,g,w,e)=>RQ.push({k,q,g,w,e});
/* --- Vue d'ensemble --- */
R('tst:vue',"Quelle est la particularité d'une société d'État ?","Son capital appartient entièrement à l'État",["Elle n'a aucun employé","Elle appartient à des actionnaires étrangers","Elle ne peut pas faire de bénéfices"],"Elle est créée pour remplir une mission d'intérêt général tout en étant gérée comme une entreprise.");
R('tst:vue',"Que signifie « DG » dans une entreprise ?","Directeur général",["Directeur de gestion","Délégué du gouvernement","Directeur des grandes surfaces"],"Il dirige la société sous le contrôle du conseil d'administration.");
R('tst:vue',"Que signifie « DRH » ?","Directeur des ressources humaines",["Directeur des réseaux hydrauliques","Délégué régional de l'hygiène","Directeur de la recherche historique"],"Le DRH gère le personnel : recrutement, paie, formation.");
R('tst:vue',"Quel organe contrôle la direction d'une société d'État ?","Le conseil d'administration",["Le syndicat","Le service du courrier","L'atelier"],"Il fixe les grandes orientations.");
R('tst:vue',"Quelle société fournit l'eau potable dans les villes du Burkina Faso ?","L'ONEA",["La SONABEL","La SONABHY","Le LONAB"],"L'ONEA est aussi chargé de l'assainissement.");
R('tst:vue',"Quelle société gère les jeux de hasard et les paris au Burkina Faso ?","Le LONAB",["La SONATUR","La SONAGESS","L'ONEA"],"LONAB signifie Loterie nationale burkinabè.");
R('tst:vue',"Quelle société importe et distribue les produits pétroliers ?","La SONABHY",["La SONABEL","La SONATUR","L'ONEA"],"SONABHY signifie Société nationale burkinabè d'hydrocarbures.");
R('tst:vue',"Quelle société gère les stocks de céréales de sécurité alimentaire ?","La SONAGESS",["La SONABEL","La SONATUR","Le LONAB"],"Elle intervient aussi lors des crises alimentaires.");
R('tst:vue',"Quelle société aménage et vend des terrains urbains lotis ?","La SONATUR",["La SONABHY","L'ONEA","La SONABEL"],"SONATUR signifie Société nationale d'aménagement des terrains urbains.");
R('tst:vue',"Quelle société produit, transporte et distribue l'électricité ?","La SONABEL",["La SONAGESS","Le LONAB","L'ONEA"],"SONABEL signifie Société nationale d'électricité du Burkina.");
R('tst:vue',"Quelle société encadre la filière coton à l'Ouest du Burkina Faso ?","La SOFITEX",["La SONABHY","L'ONEA","La SONATUR"],"SOFITEX signifie Société burkinabè des fibres textiles.");
R('tst:vue',"Quel était le nom de la société d'électricité créée en 1968 en Haute-Volta ?","VOLTELEC",["SAFELEC","Énergie AOF","SNE"],"Elle est l'ancêtre de la SONABEL.");
/* --- Société par société --- */
R('soc:ONEA',"Que signifie ONEA ?","Office national de l'eau et de l'assainissement",["Organisme national des eaux et de l'agriculture","Office national d'énergie et d'aménagement","Observatoire national de l'eau africaine"],"C'est la société d'État qui fournit l'eau potable en milieu urbain.");
R('soc:ONEA',"Quelle est la mission principale de l'ONEA ?","Produire et distribuer l'eau potable et assurer l'assainissement collectif",["Produire l'électricité","Importer des hydrocarbures","Gérer les stocks de céréales"],"Elle intervient surtout dans les centres urbains.");
R('soc:ONEA',"Quel barrage alimente en grande partie Ouagadougou en eau potable ?","Le barrage de Ziga",["Le barrage de Kompienga","Le barrage de Bagré","Le barrage de Samandéni"],"L'eau est traitée avant d'être distribuée.");
R('soc:ONEA',"Quelles sont les étapes classiques du traitement de l'eau potable ?","Décantation, filtration, désinfection",["Chauffage, congélation, salage","Pompage, coloration, emballage","Évaporation, distillation, stockage"],"La désinfection se fait souvent au chlore.");
R('soc:ONEA',"Que signifie « assainissement » ?","La collecte et le traitement des eaux usées et des excréta",["La distribution d'eau potable uniquement","La production d'électricité","Le gardiennage d'un site"],"Il protège la santé et l'environnement.");
R('soc:ONEA',"Quelle est l'unité de mesure de la consommation d'eau sur un compteur ?","Le mètre cube (m³)",["Le kilowattheure","Le gramme","Le mètre carré"],"1 m³ = 1 000 litres.");
R('soc:ONEA',"Que doit faire un abonné qui constate une fuite sur le réseau ?","Alerter le service client de l'ONEA",["Boucher la fuite avec de la terre","Attendre qu'elle s'arrête","Couper le compteur de son voisin"],"Une intervention rapide évite les pertes d'eau.");
R('soc:ONEA',"À quoi sert un branchement social ?","À raccorder à l'eau potable des ménages modestes dans des conditions facilitées",["À augmenter le prix de l'eau","À alimenter les industries","À vendre des terrains"],"Il favorise l'accès à l'eau pour tous.");
R('soc:LONAB',"Que signifie LONAB ?","Loterie nationale burkinabè",["Ligue nationale de basket","Loi nationale d'orientation budgétaire","Liste nationale des agents burkinabè"],"C'est une société d'État.");
R('soc:LONAB',"Quelle est l'activité de la LONAB ?","Organiser les jeux de hasard et les paris",["Distribuer de l'eau","Vendre des carburants","Aménager des terrains"],"Les jeux sont encadrés par la loi.");
R('soc:LONAB',"Qu'est-ce qu'un jeu de hasard ?","Un jeu dont le résultat dépend surtout du hasard",["Un jeu de réflexion pure","Un jeu de rôle","Un jeu sans mise"],"La loterie en est un exemple.");
R('soc:LONAB',"Dans un pari mutuel, comment sont répartis les gains ?","Les mises sont partagées entre les gagnants",["Le premier parieur emporte tout","L'État paie seul les gains","Personne ne gagne"],"Une part est prélevée pour les frais et les prélèvements.");
R('soc:LONAB',"Quel est le rôle d'un point de vente agréé ?","Enregistrer les mises et payer les gains",["Imprimer la monnaie","Contrôler les impôts","Transporter les fonds"],"Il remet un ticket au joueur.");
R('soc:LONAB',"Que prouve le ticket de jeu remis au joueur ?","La mise du joueur et ses numéros",["Son identité","Son salaire","Son adresse"],"Il doit être conservé pour réclamer un gain.");
R('soc:LONAB',"Pourquoi encadre-t-on les jeux de hasard ?","Pour protéger les joueurs et éviter les fraudes",["Pour interdire tout loisir","Pour augmenter les prix","Pour fermer les commerces"],"Le jeu excessif peut devenir une addiction.");
R('soc:LONAB',"À qui appartient le capital de la LONAB ?","À l'État",["À des actionnaires étrangers","Aux joueurs","Aux banques"],"C'est une société d'État.");
R('soc:SONABHY',"Que signifie SONABHY ?","Société nationale burkinabè d'hydrocarbures",["Société nationale du bétail et de l'hygiène","Société nationale burkinabè d'habitat","Service national des barrages hydrauliques"],"Elle importe et stocke les produits pétroliers.");
R('soc:SONABHY',"Quelle est la mission principale de la SONABHY ?","Importer, stocker et approvisionner le pays en produits pétroliers",["Produire de l'électricité","Fournir l'eau potable","Gérer les stocks de céréales"],"Le Burkina ne produit pas de pétrole brut.");
R('soc:SONABHY',"Comment le Burkina Faso s'approvisionne-t-il en carburant ?","Par importation",["Par raffinage local de pétrole brut","Par la production de ses puits","Par des éoliennes"],"Les produits arrivent par camions-citernes depuis les ports de la sous-région.");
R('soc:SONABHY',"Lequel de ces produits n'est PAS un hydrocarbure ?","L'eau",["Le gasoil","L'essence","Le pétrole lampant"],"L'eau n'est pas dérivée du pétrole.");
R('soc:SONABHY',"À quoi sert le gaz butane ?","À la cuisson",["À l'irrigation","À la peinture","À la construction"],"Il est vendu en bouteilles.");
R('soc:SONABHY',"Quelle règle de sécurité s'applique dans un dépôt de carburant ?","Interdiction de fumer et de toute flamme nue",["Ouvrir les cuves à l'air","Stocker près d'un feu","Utiliser un téléphone en fumant"],"Le risque d'incendie ou d'explosion est élevé.");
R('soc:SONABHY',"À quoi sert une cuve de stockage ?","À conserver le carburant en dépôt",["À produire de l'électricité","À traiter l'eau","À fabriquer des engrais"],"Les dépôts permettent d'assurer des réserves.");
R('soc:SONABHY',"Le carburant à la pompe se vend généralement au :","Litre",["Gramme","Mètre","Kilowatt"],"On parle aussi de mètres cubes pour les grandes quantités.");
R('soc:SONAGESS',"Que signifie SONAGESS ?","Société nationale de gestion du stock de sécurité alimentaire",["Société nationale de gestion des services de santé","Société nationale d'aménagement des eaux et des sols","Syndicat des opérateurs nationaux des grains"],"Elle gère les stocks de céréales de l'État.");
R('soc:SONAGESS',"Quelle est la mission de la SONAGESS ?","Constituer et gérer des stocks de céréales pour faire face aux crises alimentaires",["Vendre des lotissements","Produire du carburant","Distribuer l'électricité"],"Elle vend aussi des céréales à prix social.");
R('soc:SONAGESS',"À quoi sert un stock de sécurité alimentaire ?","À faire face aux déficits de production et aux crises",["À gagner de l'argent uniquement","À nourrir les animaux sauvages","À exporter à l'étranger"],"Il protège les populations vulnérables.");
R('soc:SONAGESS',"Quelle céréale n'est pas traditionnellement cultivée au Burkina Faso ?","Le blé",["Le mil","Le sorgho","Le maïs"],"Le blé est surtout importé.");
R('soc:SONAGESS',"Qu'appelle-t-on « période de soudure » ?","La période avant les récoltes où les stocks des ménages s'épuisent",["La période des récoltes","La saison des fêtes","La période des examens"],"Elle se situe en général entre juin et août.");
R('soc:SONAGESS',"Que signifie le principe FIFO ?","Premier entré, premier sorti",["Dernier entré, premier sorti","Fabriqué ici, fourni ailleurs","Finance, industrie, fiscalité, organisation"],"Il évite que les stocks anciens ne s'abîment.");
R('soc:SONAGESS',"Pourquoi les magasins de stockage doivent-ils être secs et aérés ?","Pour éviter les moisissures et les insectes",["Pour mieux chauffer les grains","Pour économiser les sacs","Pour faire pousser les céréales"],"L'humidité détruit les stocks.");
R('soc:SONATUR',"Que signifie SONATUR ?","Société nationale d'aménagement des terrains urbains",["Société nationale des travaux urbains et ruraux","Syndicat des opérateurs du tourisme urbain","Service national de la tutelle urbaine"],"Elle prépare des parcelles viabilisées.");
R('soc:SONATUR',"Quelle est la mission de la SONATUR ?","Aménager des terrains et les vendre sous forme de parcelles",["Produire du ciment","Distribuer l'eau","Gérer les prisons"],"L'aménagement comprend le lotissement et la viabilisation.");
R('soc:SONATUR',"Que veut dire « lotir » un terrain ?","Le diviser en parcelles",["Le vendre à un prix unique","L'acheter","Le clôturer"],"Un plan de lotissement indique les parcelles et les voies.");
R('soc:SONATUR',"En quoi consiste la viabilisation d'un terrain ?","L'équiper en voirie, eau et électricité",["Le construire entièrement","Le détruire","Le louer"],"Un terrain viabilisé peut recevoir des habitations.");
R('soc:SONATUR',"Qu'est-ce qu'une parcelle ?","Une portion de terrain délimitée",["Une maison","Un contrat","Un impôt"],"Elle est repérée dans un plan.");
R('soc:SONATUR',"Quelle unité mesure la superficie d'une parcelle ?","Le mètre carré (m²)",["Le mètre","Le kilogramme","Le litre"],"Un lot courant fait par exemple 300 m².");
R('soc:SONATUR',"Qui délivre les titres fonciers ?","L'administration chargée des domaines et du foncier",["La poste","La gendarmerie","Les banques"],"Le titre prouve le droit du propriétaire.");
R('soc:SONABEL',"Que signifie SONABEL ?","Société nationale d'électricité du Burkina",["Société nationale des eaux et du bois","Syndicat des opérateurs nationaux du bâtiment","Service national d'entretien des lignes"],"Elle est issue de l'ancienne Voltelec.");
R('soc:SONABEL',"Quelle est la mission de la SONABEL ?","Produire, transporter et distribuer l'électricité",["Distribuer l'eau potable","Vendre du carburant","Gérer les stocks de grains"],"Elle fournit l'électricité aux ménages et aux entreprises.");
R('soc:SONABEL',"Quelle centrale solaire près de Ouagadougou a été inaugurée en 2017 ?","La centrale de Zagtouli",["La centrale de Bagré","La centrale de Samandéni","La centrale de Ziga"],"Elle était alors l'une des plus grandes d'Afrique de l'Ouest.");
R('soc:SONABEL',"Quel barrage de l'Est du Burkina produit de l'électricité ?","Le barrage de Kompienga",["Le barrage de Ziga","Le barrage de Loumbila","Le barrage de Dourou"],"Le barrage de Bagré en produit aussi.");
R('soc:SONABEL',"Que mesure le kilowattheure (kWh) ?","L'énergie électrique consommée",["La tension","La résistance","La fréquence"],"Le compteur enregistre la consommation en kWh.");
R('soc:SONABEL',"Pourquoi y a-t-il des délestages ?","Quand la demande dépasse la production disponible",["Quand il pleut","Quand les prix baissent","Quand les compteurs sont neufs"],"Le délestage consiste à couper le courant par zones.");
R('soc:SONABEL',"Auprès de quels pays voisins le Burkina Faso importe-t-il de l'électricité ?","La Côte d'Ivoire et le Ghana",["Le Niger et le Mali uniquement","Le Sénégal et la Mauritanie","L'Algérie et la Libye"],"Les interconnexions complètent la production nationale.");
R('soc:SONABEL',"Quel équipement protège une installation contre les surcharges ?","Le disjoncteur",["Le thermomètre","Le voltmètre","Le haut-parleur"],"Il coupe le circuit en cas de problème.");
/* --- Le monde du travail --- */
R('tst:monde',"Quel document fixe les règles d'hygiène, de sécurité et de discipline dans une entreprise ?","Le règlement intérieur",["L'organigramme","Le bilan comptable annuel","Le bon de livraison"],"Il s'impose à tous les employés.");
R('tst:monde',"Que représente un organigramme ?","La structure et la hiérarchie de l'entreprise",["Le plan comptable","La liste des clients","Le calendrier des congés"],"Il montre qui dépend de qui.");
R('tst:monde',"Que signifie CDI ?","Contrat à durée indéterminée",["Contrat de développement interne","Convention de dépôt international","Certificat de durée d'impôt"],"Il n'a pas de date de fin fixée.");
R('tst:monde',"Que signifie CDD ?","Contrat à durée déterminée",["Contrat de dépôt direct","Certificat de décision définitive","Contrat de développement durable"],"Il s'achève à une date fixée à l'avance.");
R('tst:monde',"À quoi sert la période d'essai ?","À vérifier que le salarié convient au poste",["À payer une prime","À licencier sans motif à tout moment","À valider les congés"],"Elle permet aussi au salarié d'apprécier le poste.");
R('tst:monde',"Quelle est la différence entre salaire brut et salaire net ?","Le net est le brut moins les cotisations sociales et les retenues",["Le brut est le net moins les primes","Il n'y a aucune différence","Le net est versé aux impôts"],"Le salaire net est celui que l'on reçoit.");
R('tst:monde',"Que signifie CNSS ?","Caisse nationale de sécurité sociale",["Centre national des services sociaux","Comité national de santé et de sécurité","Caisse nationale des salaires et services"],"Elle gère notamment les pensions et prestations des salariés du secteur privé.");
R('tst:monde',"Qu'est-ce qu'un préavis ?","Le délai à respecter avant la fin d'un contrat",["Une sanction","Un congé payé","Une augmentation"],"Il permet de prévenir l'autre partie.");
R('tst:monde',"Qui représente les salariés auprès de l'employeur ?","Les délégués du personnel",["Les clients","Les fournisseurs","Les actionnaires"],"Les syndicats peuvent aussi les représenter.");
R('tst:monde',"Que signifie « heures supplémentaires » ?","Des heures travaillées au-delà de la durée légale",["Des heures de pause","Des heures de formation gratuites","Des heures de retard"],"Elles donnent droit à une majoration.");
R('tst:monde',"Quel comportement est essentiel dans une société d'État ?","L'intégrité et le respect de l'argent public",["La rapidité à tout prix","La discrétion sur les erreurs","L'indépendance totale vis-à-vis de la hiérarchie"],"Les agents gèrent des biens publics.");
R('tst:monde',"Que doit faire un agent qui constate une erreur dans un dossier ?","La signaler et la corriger selon la procédure",["La cacher","La laisser passer","L'attribuer à un collègue"],"La transparence protège l'entreprise.");
/* --- Métiers --- */
R('met:elec',"Quel appareil protège contre les fuites de courant ?","Le disjoncteur différentiel",["Le compteur","Le transformateur","Le fusible de téléphone"],"Il coupe le courant dès qu'une fuite est détectée.");
R('met:elec',"Quelle est l'unité de la tension électrique ?","Le volt",["L'ampère","Le watt","L'ohm"],"L'ampère mesure l'intensité et l'ohm la résistance.");
R('met:elec',"Quelle est la formule de la loi d'Ohm ?","U = R × I",["P = U + I","R = U × I","I = R × U"],"U est la tension, R la résistance et I l'intensité.");
R('met:elec',"Quelle est la couleur normale du fil de terre ?","Vert et jaune",["Rouge","Bleu","Noir"],"Le fil de terre protège les personnes.");
R('met:elec',"Quel appareil transforme la tension d'un courant alternatif ?","Le transformateur",["L'onduleur","Le rectificateur seul","Le condensateur"],"Il fonctionne uniquement en alternatif.");
R('met:elec',"Qu'est-ce qu'un court-circuit ?","Un contact direct entre deux conducteurs à potentiels différents",["Une coupure volontaire","Une panne de compteur","Une baisse de tension"],"Il provoque un fort courant dangereux.");
R('met:elec',"Quelle est l'unité de l'énergie facturée sur une facture d'électricité ?","Le kilowattheure (kWh)",["Le volt","L'ampère","Le hertz"],"Le compteur mesure la consommation en kWh.");
R('met:elec',"Quelle est la fréquence du courant alternatif distribué au Burkina Faso ?","50 Hz",["25 Hz","60 Hz","100 Hz"],"La tension domestique est d'environ 220 à 230 V.");
R('met:elec',"À quoi sert un fusible ?","À couper le circuit en cas de surintensité",["À augmenter la tension","À mesurer l'énergie","À stocker le courant"],"Il fond lorsque le courant est trop fort.");
R('met:eau',"À quoi sert la chloration de l'eau ?","À la désinfecter",["À la colorer","À la rendre plus froide","À la saler"],"Le chlore détruit les microbes.");
R('met:eau',"Quel appareil permet de relever la consommation d'eau d'un abonné ?","Le compteur d'eau",["Le manomètre","Le débitmètre de forage","Le clapet"],"Il mesure en mètres cubes (m³).");
R('met:eau',"Qu'est-ce que la turbidité d'une eau ?","Son manque de clarté dû aux particules en suspension",["Sa température","Sa dureté","Son odeur"],"Une eau potable doit être limpide.");
R('met:eau',"Quel est le pH d'une eau neutre ?","7",["0","10","14"],"En dessous de 7, l'eau est acide, au-dessus elle est basique.");
R('met:eau',"Qu'est-ce que la décantation ?","La séparation des particules solides de l'eau par dépôt",["Le chauffage de l'eau","L'ajout de sel","Le pompage"],"C'est une étape du traitement.");
R('met:eau',"À quoi sert une station d'épuration ?","À traiter les eaux usées avant leur rejet",["À produire de l'électricité","À stocker du carburant","À irriguer les cultures"],"Elle protège l'environnement.");
R('met:eau',"Quelle est l'unité usuelle de la pression dans un réseau d'eau ?","Le bar",["Le litre","Le watt","Le kelvin"],"Un manomètre mesure la pression.");
R('met:eau',"À quoi sert une fosse septique ?","À traiter les eaux usées d'une habitation non raccordée au réseau",["À stocker l'eau potable","À refroidir l'eau","À irriguer un champ"],"Elle retient et décompose les matières.");
R('met:eau',"Qu'est-ce qu'un forage ?","Un puits profond foré mécaniquement pour atteindre une nappe",["Un petit étang","Un canal d'irrigation","Un réservoir surélevé"],"Il est souvent équipé d'une pompe.");
R('met:compta',"Dans un bilan, que représente l'actif ?","Ce que possède l'entreprise",["Ce qu'elle doit","Les salaires versés","Les impôts payés"],"Le passif représente les ressources et les dettes.");
R('met:compta',"Quelle formule donne le résultat d'une entreprise ?","Produits − Charges",["Actif − Passif","Charges + Produits","Ventes × Achats"],"Si le résultat est positif, c'est un bénéfice.");
R('met:compta',"Quel document enregistre chronologiquement les opérations comptables ?","Le journal",["Le bilan","La balance","Le devis"],"Il est ensuite reporté au grand livre.");
R('met:compta',"Qu'est-ce qu'un amortissement ?","La constatation de la perte de valeur d'un bien dans le temps",["Un paiement d'impôt","Une dette bancaire","Un bénéfice exceptionnel"],"Il est comptabilisé chaque année.");
R('met:compta',"Que signifie TVA ?","Taxe sur la valeur ajoutée",["Taxe de vente annuelle","Tarif de valeur actuelle","Titre de valeur autorisée"],"Elle est payée par le consommateur final.");
R('met:compta',"Que signifie « débit » en comptabilité ?","La partie gauche d'un compte",["La partie droite d'un compte","Une dette","Un gain"],"Le crédit est la partie droite.");
R('met:compta',"Quel est le principe de la comptabilité en partie double ?","Chaque opération est enregistrée au débit et au crédit pour le même montant",["Chaque opération est notée deux fois par deux personnes","On enregistre uniquement les ventes","On compte deux fois par an"],"Le total des débits égale le total des crédits.");
R('met:compta',"Quelle est la durée d'un exercice comptable courant ?","12 mois",["3 mois","6 mois","24 mois"],"Il coïncide en général avec l'année civile.");
R('met:compta',"Quel est le système comptable applicable dans l'espace OHADA ?","Le SYSCOHADA révisé",["Le plan comptable américain","Le plan français 1957","Le système ONU"],"L'OHADA harmonise le droit des affaires en Afrique.");
R('met:secr',"Quel document résume ce qui s'est dit lors d'une réunion ?","Le compte rendu",["Le devis","Le bon de commande","La facture"],"Le procès-verbal a une valeur plus formelle.");
R('met:secr',"À quoi sert un ordre du jour ?","À lister les sujets à traiter lors d'une réunion",["À noter les présents","À calculer les frais","À inviter la presse"],"Il est envoyé avant la réunion.");
R('met:secr',"Quelle est la bonne méthode d'archivage ?","Classer les documents selon un ordre logique et clair",["Les empiler sur un bureau","Les jeter après lecture","Les garder dans son sac"],"Un bon classement fait gagner du temps.");
R('met:secr',"Qu'est-ce qu'un accusé de réception ?","Une preuve que le courrier a bien été reçu",["Une lettre de remerciement","Un bon de commande","Une demande d'emploi"],"Il est daté et signé.");
R('met:secr',"Quelle mention indique qu'une copie est identique à l'original ?","Pour copie conforme",["Sous réserve","Ci-joint","Cordialement"],"Elle est suivie d'une signature.");
R('met:secr',"À quoi sert le registre du courrier ?","À enregistrer les courriers arrivés et départ",["À noter les salaires","À gérer les stocks","À réserver les salles"],"Il permet un suivi.");
R('met:secr',"Quel est le rôle d'une note de service ?","Transmettre une information ou une consigne à plusieurs agents",["Facturer un client","Postuler à un emploi","Commander du matériel"],"Elle est brève et émane d'un responsable.");
R('met:secr',"Quelle formule de politesse termine une lettre officielle ?","Veuillez agréer, Monsieur, l'expression de ma considération distinguée",["Salut et à bientôt","Bisous","À plus tard"],"Elle est adaptée au destinataire.");
R('met:info',"Quel appareil protège l'ordinateur des coupures et variations de courant ?","L'onduleur",["Le routeur","La souris","Le haut-parleur"],"Il fournit un courant de secours quelques minutes.");
R('met:info',"Dans un courriel, à quoi sert le champ « Cci » ?","À envoyer une copie cachée",["À joindre un fichier","À mettre le message en priorité","À programmer l'envoi"],"Les destinataires en Cci ne sont pas visibles des autres.");
R('met:info',"Quelle extension correspond à un classeur Excel moderne ?",".xlsx",[".docx",".pptx",".pdf"],".docx est un document Word et .pptx un diaporama PowerPoint.");
R('met:info',"Qu'est-ce que le phishing (hameçonnage) ?","Une fraude qui vole des informations via de faux messages",["Un virus matériel","Une panne de réseau","Un logiciel de bureau"],"Il ne faut jamais communiquer son mot de passe.");
R('met:info',"À quoi sert un pare-feu (firewall) ?","À filtrer les connexions réseau et à protéger l'ordinateur",["À refroidir le processeur","À augmenter la vitesse du clavier","À imprimer plus vite"],"Il bloque les accès non autorisés.");
R('met:info',"Quel équipement relie un réseau local à Internet ?","Le routeur",["L'imprimante","Le clavier","Le scanner"],"Il distribue aussi les adresses IP.");
R('met:info',"Pourquoi faire des sauvegardes régulières ?","Pour retrouver les données en cas de perte ou de panne",["Pour accélérer l'ordinateur","Pour économiser l'électricité","Pour changer de logiciel"],"Idéalement sur un support externe.");
R('met:info',"Quel est un mot de passe solide ?","Long, avec lettres, chiffres et symboles",["Votre date de naissance","1234","Votre prénom"],"Il ne doit pas être partagé.");
R('met:comm',"Quel document le vendeur remet-il pour réclamer le paiement ?","La facture",["Le bon de commande","Le devis","Le catalogue"],"Elle indique le montant dû et la TVA.");
R('met:comm',"Quel document est remis avant l'achat pour indiquer un prix prévu ?","Le devis",["La facture","Le bon de livraison","Le reçu"],"Une fois accepté, il engage le vendeur.");
R('met:comm',"Comment calcule-t-on la marge brute ?","Prix de vente − prix d'achat",["Prix d'achat + prix de vente","Prix de vente × 2","Prix d'achat ÷ prix de vente"],"Elle est ensuite divisée par le prix pour obtenir un taux.");
R('met:comm',"Que faire face à un client mécontent ?","L'écouter calmement, s'excuser et proposer une solution",["Ignorer sa plainte","Hausser le ton","Le renvoyer"],"La fidélisation en dépend.");
R('met:comm',"Qu'est-ce que la fidélisation de la clientèle ?","Faire en sorte que les clients reviennent",["Chercher des fournisseurs","Réduire les stocks","Augmenter les prix"],"Elle coûte moins cher que la recherche de nouveaux clients.");
R('met:comm',"Que prouve le bon de livraison ?","Que la marchandise a été livrée",["Que la facture est payée","Que le prix est négocié","Que la commande est annulée"],"Il est signé par le client.");
R('met:comm',"Que signifie « stock » ?","L'ensemble des marchandises détenues par l'entreprise",["Les employés","Les clients","Les dettes"],"Il doit être suivi régulièrement.");
R('met:comm',"Quel est le premier devoir d'un agent d'accueil ?","Recevoir poliment et orienter le client",["Faire attendre le client","Refuser toute demande","Parler de sa vie privée"],"Une bonne première impression compte.");
R('met:meca',"Quel est le rôle de l'huile moteur ?","Lubrifier et refroidir les pièces en mouvement",["Éclairer le moteur","Augmenter la vitesse","Nettoyer la carrosserie"],"Elle doit être renouvelée régulièrement.");
R('met:meca',"Quels sont les 4 temps d'un moteur à essence ?","Admission, compression, combustion-détente, échappement",["Allumage, freinage, démarrage, arrêt","Charge, décharge, charge, repos","Refroidissement, graissage, filtrage, frein"],"Le cycle se répète en continu.");
R('met:meca',"Quelle est la tension d'une batterie de voiture standard ?","12 V",["6 V","24 V","110 V"],"Les camions utilisent souvent 24 V.");
R('met:meca',"À quoi sert le radiateur ?","À refroidir le liquide de refroidissement du moteur",["À chauffer l'habitacle uniquement","À filtrer l'huile","À gonfler les pneus"],"Une surchauffe peut endommager le moteur.");
R('met:meca',"À quoi sert l'embrayage ?","À désolidariser le moteur de la boîte de vitesses",["À refroidir le moteur","À démarrer la radio","À éclairer la route"],"Il est actionné par la pédale de gauche.");
R('met:meca',"Quel élément arrête le véhicule ?","Les freins",["La courroie","L'alternateur","Le filtre à huile"],"Il existe des freins à disque et à tambour.");
R('met:meca',"À quoi sert le filtre à air ?","À empêcher les poussières d'entrer dans le moteur",["À refroidir l'huile","À augmenter la vitesse","À éclairer le tableau de bord"],"Il est sale plus vite dans la poussière.");
R('met:meca',"À quoi sert l'alternateur ?","À recharger la batterie et alimenter l'électricité du véhicule",["À refroidir le moteur","À tourner les roues","À injecter le carburant"],"Il est entraîné par une courroie.");
/* --- Entretien avec le jury : question / réponse modèle --- */
const ENTRETIEN=[
["Présentez-vous en une minute.","Donnez votre nom, votre formation, votre expérience utile et pourquoi ce poste vous correspond. Terminez par votre motivation. Exemple : « Je m'appelle… titulaire d'un diplôme en… Je souhaite mettre mes compétences au service de votre société. »"],
["Pourquoi voulez-vous travailler dans notre société ?","Montrez que vous connaissez la mission de la société, son rôle pour le public et que vous voulez y contribuer, pas seulement obtenir un salaire."],
["Que savez-vous de notre société ?","Citez sa mission, son secteur, ses principaux services et un fait récent. Préparez ces éléments avant l'entretien."],
["Quelles sont vos qualités ?","Choisissez 2 ou 3 qualités utiles au poste (rigueur, ponctualité, sens du service) et illustrez-les avec un exemple concret."],
["Quels sont vos défauts ?","Citez un vrai défaut mineur et expliquez ce que vous faites pour l'améliorer. Évitez « je n'en ai pas »."],
["Pourquoi devrions-nous vous recruter ?","Résumez vos compétences, votre sérieux et votre motivation en lien avec les besoins du poste."],
["Où vous voyez-vous dans 5 ans ?","Parlez d'évolution au sein de la société : montée en compétences, responsabilités, formation."],
["Parlez-nous d'un échec.","Racontez un échec réel, ce que vous avez appris et ce que vous avez changé ensuite."],
["Comment travaillez-vous en équipe ?","Dites que vous écoutez, partagez l'information et respectez les délais communs. Donnez un exemple."],
["Comment gérez-vous le stress ?","Expliquez votre méthode : prioriser, respirer, demander de l'aide si besoin, rester calme."],
["Que faites-vous en cas de conflit avec un collègue ?","Parler calmement avec la personne, chercher la cause, et si besoin demander l'avis du supérieur. Éviter les attaques personnelles."],
["Quelles sont vos prétentions salariales ?","Renseignez-vous avant. Dites que vous acceptez la grille salariale de la société selon votre catégorie."],
["Êtes-vous mobile géographiquement ?","Répondez honnêtement. Une société d'État peut vous affecter dans d'autres villes : montrez votre ouverture."],
["Que feriez-vous si on vous demande une chose contraire à la règle ?","Refuser poliment, rappeler la règle et alerter la hiérarchie si nécessaire. L'intégrité est essentielle."],
["Comment réagissez-vous face à la corruption ?","Je la refuse et je la signale par les voies prévues. Je protège l'argent public."],
["Comment organisez-vous votre travail ?","Je liste mes tâches, je fixe des priorités, je respecte les délais et je fais le point avec mon responsable."],
["Que feriez-vous si vous aviez fini votre travail avant l'heure ?","Je le vérifie puis je propose mon aide à l'équipe ou je prends de l'avance sur une autre tâche."],
["Que ferez-vous si vous ne savez pas faire une tâche ?","Je demande des explications, je lis les procédures et je m'entraîne jusqu'à maîtriser."],
["Comment accueillez-vous un usager mécontent ?","Je l'écoute, je reste poli, je reformule son problème et je propose une solution ou je le dirige vers la bonne personne."],
["Quelle est votre plus grande réussite ?","Choisissez un résultat concret, chiffré si possible, et expliquez votre rôle."],
["Pourquoi avez-vous choisi cette formation ?","Reliez votre choix à votre intérêt pour le métier et à vos projets professionnels."],
["Avez-vous des questions pour nous ?","Oui. Posez 1 ou 2 questions sur la formation, l'évolution de carrière ou l'intégration des nouveaux agents."],
["Comment gérez-vous les critiques ?","Je les écoute sans me vexer, je cherche ce qui peut m'aider à progresser et je corrige."],
["Que signifie pour vous le service public ?","Servir l'intérêt général avec neutralité, honnêteté et efficacité."],
["Comment gérez-vous un retard imprévu ?","J'informe mon responsable, je m'organise pour rattraper et j'évite que cela se reproduise."],
["Que ferez-vous la première semaine ?","Apprendre l'organisation, rencontrer l'équipe, comprendre mes tâches et poser des questions."],
["Quel est votre plus grand atout ?","Citez celui qui sert le poste et prouvez-le par une situation vécue."],
["Comment gérez-vous la pression d'un délai court ?","Je clarifie ce qui est essentiel, je me concentre et je préviens si le délai est impossible."],
["Comment protégez-vous les informations confidentielles ?","Je ne les partage qu'avec les personnes autorisées et je range les documents en sécurité."],
["Que pensez-vous de l'utilisation du matériel de l'entreprise ?","Il sert uniquement aux besoins du service, avec soin."],
["Comment faites-vous quand vous n'êtes pas d'accord avec votre chef ?","Je donne mon avis avec respect et arguments, puis j'applique la décision finale."],
["Que faites-vous pour vous former ?","Je lis, je me forme en ligne, je m'entraîne et je demande des retours."],
["Quelle est votre disponibilité ?","Dites que vous êtes disponible immédiatement ou à une date précise, sans promesse irréaliste."],
["Savez-vous travailler sur ordinateur ?","Citez les outils maîtrisés : traitement de texte, tableur, courriel, internet."],
["Comment expliquez-vous un trou dans votre parcours ?","Soyez honnête et montrez ce que vous avez fait : formation, bénévolat, petits métiers, recherches."],
["Qu'est-ce qui vous motive ?","Le travail bien fait, la progression, l'utilité du travail pour la population."],
["Quelle est la qualité la plus importante pour un agent ?","L'intégrité, associée au sens du service et à la ponctualité."],
["Comment prendriez-vous en charge un nouveau collègue ?","Je l'accueille, je lui présente l'équipe et les règles et je reste disponible pour ses questions."],
["Que ferez-vous si vous faites une erreur ?","Je la reconnais, je la signale, je la corrige vite et j'en tire une leçon."],
["Pour conclure, pourquoi nous faire confiance ?","Rappelez votre sérieux, votre motivation et votre engagement à bien servir la société."]];
/* --- Dossier : modèles --- */
const DOSSIER=[
 {id:'cv',n:'Modèle de CV',pass:1,b:[['h','Structure conseillée (1 page)'],['p','NOM Prénom — Adresse — Téléphone — E-mail — Date de naissance'],['h','Objectif'],['p','Une phrase : « Candidat au poste de … au sein de [société]. »'],['h','Formation'],['ul',['2024 : Diplôme (intitulé, établissement, ville)','2022 : Baccalauréat série …']],['h','Expériences'],['ul',['2023-2024 : Stage / emploi (structure, tâches principales)']],['h','Compétences'],['ul',['Bureautique : Word, Excel, courriel','Langues : français, mooré, anglais (niveau)']],['h','Centres d\'intérêt'],['p','Sport, lecture, bénévolat. Restez bref et vrai.'],['warn','Pas de photo obligatoire. Aucune faute d\'orthographe. Enregistrez en PDF.']]},
 {id:'lm',n:'Modèle de lettre de motivation',pass:1,b:[['p','Prénom NOM — Adresse — Téléphone'],['p','À Monsieur le Directeur général de [société], Ouagadougou, le [date]'],['p','Objet : Candidature au poste de [poste]'],['p','Monsieur le Directeur général,'],['p','Titulaire de [diplôme], je souhaite rejoindre [société] dont la mission de [mission] m\'intéresse particulièrement. Mon sérieux, ma ponctualité et ma capacité à travailler en équipe me permettront de répondre aux exigences du poste.'],['p','Je me tiens à votre disposition pour un entretien. Veuillez agréer, Monsieur le Directeur général, l\'expression de ma considération distinguée.'],['p','Signature'],['warn','Une page maximum. Personnalisez le nom de la société et le poste.']]},
 {id:'dm',n:'Modèle de demande manuscrite (demande d\'emploi)',pass:1,b:[['p','Prénom NOM, né(e) le … à …, domicilié(e) à …, Tél : …'],['p','À Monsieur le Directeur général de [société]'],['p','Objet : Demande d\'emploi / Candidature au poste de …'],['p','Monsieur le Directeur général, j\'ai l\'honneur de solliciter auprès de votre haute bienveillance un emploi de … dans votre société. Je reste disponible pour tout renseignement et vous prie d\'agréer l\'expression de mes salutations distinguées.'],['p','Fait à …, le … — Signature'],['warn','Écrivez lisiblement, à l\'encre bleue ou noire, sans rature. Joignez les pièces demandées.']]},
 {id:'cr',n:'Exercice corrigé : rédiger un compte rendu',pass:1,b:[['h','Sujet'],['p','Vous avez assisté à une réunion de service sur l\'organisation des congés. Rédigez le compte rendu.'],['h','Corrigé type'],['p','COMPTE RENDU DE LA RÉUNION DU … — Lieu : … — Heure : … — Présents : … — Absents : …'],['ul',['Point 1 : calendrier des congés — décision : les agents remettent leurs souhaits avant le …','Point 2 : permanence du service — décision : un agent par semaine','Divers : rappel du règlement intérieur']],['p','La séance est levée à … Rédigé par : … (nom, fonction)']]},
 {id:'ns',n:'Exercice corrigé : rédiger une note de service',pass:1,b:[['h','Sujet'],['p','Informez les agents de la modification des horaires de travail à compter du lundi prochain.'],['h','Corrigé type'],['p','NOTE DE SERVICE N° …/… — De : le Directeur — À : tous les agents — Objet : modification des horaires'],['p','À compter du lundi …, les horaires de travail sont fixés de 7 h 30 à 12 h 30 et de 14 h 30 à 17 h 30. Les chefs de service veilleront à l\'application de la présente note.'],['p','Ouagadougou, le … — Signature']]}];
const ARTICLES=[
 {id:'a1',n:'Recrutement dans une société d\'État : comment ça se passe',b:[['p','Le recrutement suit en général quatre étapes : un avis publié, le dépôt du dossier, des tests écrits puis un test technique de métier, enfin un entretien avec un jury.'],['ul',['Surveillez les avis officiels : ils fixent les délais et les pièces à fournir.','Les délais sont courts : préparez votre dossier avant.','Les tests portent sur la logique, la culture générale, la société visée et votre métier.']],['warn','Personne ne peut vous vendre une place. Ne donnez jamais d\'argent à un intermédiaire.']]},
 {id:'a2',n:'Recrutement : constituer un dossier sans faute',b:[['p','Un dossier incomplet est écarté. Lisez l\'avis mot à mot.'],['ul',['Faites les copies légalisées demandées (diplômes, acte de naissance, certificat de nationalité).','Vérifiez l\'orthographe de votre nom sur tous les documents.','Gardez un exemplaire de chaque pièce.','Déposez avant la date limite, pas le dernier jour.']]]},
 {id:'a3',n:'CV et lettre de motivation : la méthode',b:[['p','Le CV présente vos faits, la lettre explique votre motivation.'],['ul',['CV : une page, clair, sans faute.','Lettre : adaptée à la société et au poste.','Montrez des résultats, pas seulement des tâches.']]]},
 {id:'a4',n:'Réussir l\'entretien d\'embauche',b:[['p','L\'entretien dure en général 15 à 30 minutes.'],['ul',['Arrivez 30 minutes avant, tenue sobre.','Saluez, regardez le jury, parlez posément.','Répondez avec des exemples concrets.','Restez honnête : ne mentez pas sur votre parcours.']]]},
 {id:'a5',n:'Les sociétés d\'État du Burkina : l\'essentiel',b:[['p','Les sociétés d\'État appartiennent à l\'État et remplissent des missions de service public : eau (ONEA), électricité (SONABEL), hydrocarbures (SONABHY), stocks alimentaires (SONAGESS), terrains urbains (SONATUR), loterie (LONAB).'],['ul',['Retenez la mission de chacune.','Suivez leur actualité sur leurs sites officiels.']]]}];

;
/* ===== fiches.js ===== */
/* ConcoursPro v2 – fiches de cours. Blocs : h = titre, p = texte, ul = liste, warn = encadré */
const FCATS=['Méthode','Actualité','Culture générale','Droit et justice','Finances et économie','Douane','Défense et sécurité','Psychotechnique','Français et calcul'];
const FICHES=[
{id:'m1',c:0,free:1,ic:'target',n:'Méthode : réussir un QCM de concours',b:[
 ['h','Avant l\'épreuve'],['ul',['Lis attentivement les consignes de la feuille de réponses : une case mal remplie peut être rejetée par la machine.','Vérifie s\'il y a des points négatifs (mauvaise réponse pénalisée). Si oui, ne réponds pas au hasard.']],
 ['h','Pendant l\'épreuve'],['ul',['Fais un premier passage rapide : réponds à tout ce que tu sais immédiatement.','Fais un deuxième passage pour les questions où tu hésites entre deux réponses.','Méfie-toi des mots absolus dans les choix : toujours, jamais, uniquement.','Garde 5 minutes à la fin pour reporter et vérifier toutes tes réponses.']],
 ['h','Gestion du temps'],['ul',['Calcule ton temps par question : 60 questions en 60 minutes = 1 minute par question.','Ne reste jamais bloqué : passe et reviens plus tard.']],
 ['h','La veille'],['ul',['Prépare ta convocation, ta pièce d\'identité et tes stylos.','Repère le centre de composition et dors suffisamment.']]]},
{id:'m2',c:0,free:1,ic:'refresh',n:'Méthode : bien réviser avec l\'application',b:[
 ['h','Les erreurs sont précieuses'],['ul',['Chaque question ratée revient dans « Révisions » au bon moment.','Lis toujours l\'explication, même quand tu as bon : tu apprends aussi les pièges.']],
 ['h','Chaque semaine'],['ul',['Fais un concours blanc chronométré dans les conditions réelles.','Regarde la page Progrès : travaille d\'abord la matière la plus faible.']],
 ['h','Le dernier mois'],['ul',['Un concours blanc tous les 2-3 jours.','Révise les fiches et l\'actualité des 12 derniers mois.']]]},
{id:'m3',c:0,free:1,ic:'doc',n:'S\'inscrire aux concours directs',b:[
 ['h','Où s\'informer ?'],['ul',['Inscriptions : uniquement en ligne sur la plateforme officielle e-concours (econcours.gov.bf).','Les communiqués officiels du ministère des Serviteurs du Peuple (MSP) donnent les dates, les conditions et le nombre de postes.']],
 ['h','Calendrier habituel'],['ul',['Publication des communiqués d\'ouverture (conditions d\'âge, diplôme, nombre de postes).','Inscriptions en ligne dans un délai court : ne t\'y prends pas au dernier moment.','Épreuves écrites (QCM corrigés par machine).','Résultats, puis dépôt des dossiers physiques des admis et, selon les corps, visite médicale et épreuves sportives.']],
 ['h','Attention aux arnaques'],['ul',['Personne ne peut te « vendre » une place ou des sujets officiels à l\'avance.','Ne donne jamais d\'argent à un intermédiaire qui promet l\'admission.']],
 ['warn','Les dates changent chaque année : consulte l\'écran « Concours ouverts » dès la parution du communiqué officiel.']]},
{id:'a1',c:1,ic:'news',n:'L\'essentiel de l\'actualité 2025-2026',b:[
 ['p','Fiche mise à jour le 19 décembre 2026.'],
 ['h','Burkina Faso'],['ul',['1er avril 2025 : lancement de la Révolution progressiste populaire (RPP) par le capitaine Ibrahim Traoré.','2025 : passeport AES exclusif (avril) et carte d\'identité biométrique AES (décembre) ; retrait de l\'OIF et annonce du retrait de la CPI (septembre).','2 juillet 2025 : nouveau découpage — 17 régions, 47 provinces, 350 départements, avec des noms en langues nationales.','29 janvier 2026 : dissolution de tous les partis politiques ; adoption du Plan RELANCE 2026-2030.','12 janvier 2026 : gouvernement Rimtalba II de 22 membres.','27 mars 2026 : Charte de la Révolution (remplace la Charte de la transition).','Novembre 2024 : la devise redevient « La Patrie ou la mort, nous vaincrons ».','2026 : plus de 2 millions de candidatures pour 7 545 postes aux concours directs ; épreuves du 15 au 22 juillet.','11 décembre 2026 : fête nationale avec défilé ; 2 décembre : l\'alliance à plaisanterie inscrite à l\'UNESCO.','4 décembre 2026 : clôture de l\'instruction du dossier Norbert Zongo.']],
 ['h','AES et Afrique'],['ul',['AES : charte du Liptako-Gourma (16 septembre 2023), Confédération (6 juillet 2024, Niamey), sortie de la CEDEAO effective le 29 janvier 2025.','20 décembre 2025 : Force unifiée de l\'AES à Bamako. 3e sommet prévu à Ouagadougou le 23 décembre 2026.','Élections : Bénin (Wadagni, avril 2026), Guinée (Doumbouya, investi le 17 janvier 2026), Congo (Sassou Nguesso, mars 2026), Gambie (Barrow, 5 décembre 2026).','Coup d\'État en Guinée-Bissau le 26 novembre 2025.','Ebola : épidémie en RDC déclarée le 15 mai 2026.']],
 ['h','Monde'],['ul',['Ukraine : l\'invasion russe a débuté le 24 février 2022 ; la guerre se poursuit en décembre 2026.','3 janvier 2026 : capture de Nicolás Maduro par l\'armée américaine.','2026 : guerre au Moyen-Orient et fermeture du détroit d\'Ormuz par l\'Iran.','Avril 2026 : Artemis II fait le tour de la Lune.','Pape Léon XIV (mai 2025). Nobel de la paix : Machado (2025), Navi Pillay (2026).']],
 ['h','Sport'],['ul',['CAN 2025 au Maroc : le TAS a désigné le Sénégal vainqueur en novembre 2026.','Coupe du monde 2026 : Espagne championne (finale du 19 juillet).','CAN 2027 : Kenya, Ouganda, Tanzanie. Coupe du monde 2030 : Maroc, Espagne, Portugal.','JOJ Dakar 2026 du 31 octobre au 13 novembre.']]]},
{id:'c1',c:2,ic:'bank',n:'Les institutions du Burkina Faso',b:[
 ['h','Le pouvoir exécutif'],['ul',['Président du Faso : chef de l\'État (capitaine Ibrahim Traoré depuis le 30 septembre 2022).','Premier ministre : chef du gouvernement (Rimtalba Jean Emmanuel Ouédraogo depuis décembre 2024).','Le gouvernement compte 22 membres depuis janvier 2026.']],
 ['h','Le pouvoir législatif'],['ul',['Assemblée législative du Peuple (depuis la Charte de la Révolution de mars 2026), qui a succédé à l\'Assemblée législative de transition.']],
 ['h','Le pouvoir judiciaire'],['ul',['Cour de cassation (ordre judiciaire), Conseil d\'État (administratif), Conseil constitutionnel, Cour des comptes.','Médiateur du Faso : traite les réclamations contre l\'administration.']],
 ['h','L\'administration du territoire'],['ul',['17 régions (gouverneur), 47 provinces (haut-commissaire), 350 départements (préfet), communes (maire).']]]},
{id:'c2',c:2,ic:'clock',n:'Histoire politique du Burkina Faso',b:[
 ['h','Repères chronologiques'],['ul',['1919 : création de la colonie de Haute-Volta ; 1932 : suppression ; 1947 : reconstitution.','11 décembre 1958 : proclamation de la République.','5 août 1960 : indépendance ; Maurice Yaméogo premier président.','3 janvier 1966 : Sangoulé Lamizana au pouvoir.','1980 : Saye Zerbo ; 1982 : Jean-Baptiste Ouédraogo.','4 août 1983 : Thomas Sankara ; 4 août 1984 : Haute-Volta devient Burkina Faso.','15 octobre 1987 : mort de Sankara ; Blaise Compaoré au pouvoir.','1991 : Constitution de la IVe République.','31 octobre 2014 : insurrection populaire, démission de Compaoré. Transition (Kafando, Zida).','Novembre 2015 : Roch Marc Christian Kaboré élu ; réélu en 2020.','24 janvier 2022 : Damiba ; 30 septembre 2022 : Ibrahim Traoré.']]]},
{id:'c3',c:2,ic:'map',n:'Géographie du Burkina Faso',b:[
 ['h','Repères'],['ul',['Pays enclavé d\'Afrique de l\'Ouest : environ 274 000 km². Six voisins : Mali, Niger, Bénin, Togo, Ghana, Côte d\'Ivoire.','Point culminant : Tenakourou (749 m).','Fleuves : Mouhoun (Volta noire), Nakambé (Volta blanche), Nazinon (Volta rouge).','Climat soudano-sahélien ; harmattan en saison sèche.','Population : 20,5 millions en 2019 (recensement).']],
 ['h','Régions depuis 2025'],['ul',['Kadiogo (Ouagadougou), Guiriko (Bobo-Dioulasso), Yaadga (Ouahigouya), Liptako (Dori), Goulmou (Fada N\'Gourma), Bankui (Dédougou), Nando (Koudougou), Nakambé (Tenkodogo), Kuilsé (Kaya), Djôrô (Gaoua).','Nouvelles : Soum (Djibo), Sirba (Bogandé), Tapoa (Diapaga), Sourou (Tougan).']]]},
{id:'d1',c:3,ic:'scale',n:'Procédure pénale et voies de recours',b:[
 ['h','Les infractions'],['ul',['Contravention, délit, crime : du moins grave au plus grave.']],
 ['h','Les étapes'],['ul',['Enquête (police ou gendarmerie sous le contrôle du parquet) : garde à vue possible.','Poursuites : le procureur (ministère public) décide de poursuivre.','Instruction : le juge d\'instruction recueille preuves à charge et à décharge.','Jugement : le tribunal compétent juge selon la gravité.']],
 ['h','Les recours'],['ul',['Voies ordinaires : opposition et appel.','Voies extraordinaires : pourvoi en cassation, révision.']],
 ['warn','La présomption d\'innocence s\'applique jusqu\'à la condamnation définitive.']]},
{id:'f1',c:4,ic:'coins',n:'Finances publiques : l\'essentiel',b:[
 ['h','Vocabulaire clé'],['ul',['Loi de finances : prévoit et autorise recettes et dépenses de l\'année.','Exercice budgétaire : 1er janvier au 31 décembre.','Ordonnateur : décide la dépense ; comptable public : la paie (séparation obligatoire).','DGI : impôts ; DGD : douanes ; Trésor : caisse de l\'État.']],
 ['h','Pacte de convergence UEMOA'],['ul',['Déficit budgétaire ≤ 3 % du PIB, dette ≤ 70 % du PIB, inflation ≤ 3 %.']],
 ['h','Impôts'],['ul',['TVA normale : 18 %.','Impôts directs (sur les revenus) et indirects (sur la consommation).']]]},
{id:'f2',c:4,ic:'calc',n:'Comptabilité SYSCOHADA',b:[
 ['h','Principes'],['ul',['Comptabilité en partie double : tout enregistrement est débité et crédité du même montant.','Bilan : actif (ce que possède l\'entreprise) = passif (ce qu\'elle doit + ses capitaux propres).','Résultat = produits − charges.']],
 ['h','Classes de comptes'],['ul',['Classe 1 : ressources durables. 2 : immobilisations. 3 : stocks. 4 : tiers. 5 : trésorerie. 6 : charges. 7 : produits. 8 : autres charges et produits. 9 : comptabilité analytique.']],
 ['h','Formules utiles'],['ul',['Amortissement linéaire = valeur ÷ durée.','Seuil de rentabilité = charges fixes ÷ (prix − coût variable unitaire).']]]},
{id:'dn1',c:5,ic:'box',n:'Douane : notions essentielles',b:[
 ['h','Missions'],['ul',['Fiscale : percevoir droits et taxes à l\'importation et à l\'exportation.','Économique et de protection : lutter contre la fraude, la contrefaçon, les trafics.']],
 ['h','Calculs'],['ul',['Valeur CAF = FOB + fret + assurance.','Droit de douane (DD) = CAF × taux du TEC (0, 5, 10, 20 ou 35 %).','TVA = (CAF + DD) × 18 % (selon les cas).']],
 ['h','Vocabulaire'],['ul',['TEC : tarif extérieur commun. SH : système harmonisé (6 chiffres). Admission temporaire : importation temporaire sans droits.','Journée internationale de la douane : 26 janvier.']]]},
{id:'df1',c:6,ic:'shield',n:'Défense et sécurité : l\'essentiel',b:[
 ['h','Au Burkina Faso'],['ul',['Ministère de la Guerre et de la Défense de la Patrie ; FDS : forces de défense et de sécurité (armée, gendarmerie, police…).','VDP : volontaires pour la défense de la patrie (loi de 2020).','Force unifiée de l\'AES : opérationnelle depuis décembre 2025.']],
 ['h','Droit international humanitaire'],['ul',['4 Conventions de Genève (1949) ; CICR fondé en 1863 par Henry Dunant.','Conseil de sécurité de l\'ONU : 5 membres permanents.']],
 ['h','Grades (ordre croissant des officiers)'],['p','Sous-lieutenant, lieutenant, capitaine, commandant, lieutenant-colonel, colonel, général de brigade, général de division, général de corps d\'armée, général d\'armée.']]},
{id:'p1',c:7,ic:'grid',n:'Psychotechnique : les astuces',b:[
 ['h','Suites numériques'],['ul',['Cherche d\'abord la différence entre deux nombres successifs.','Si elle varie, regarde la différence des différences (+2, +4, +6…).','Pense aussi aux multiplications, aux carrés et aux alternances.']],
 ['h','Syllogismes'],['ul',['« Tous les A sont B » ne signifie pas « tous les B sont A ».','Sans conclusion certaine, choisis « rien de certain ».']],
 ['h','Problèmes d\'âge et de vitesse'],['ul',['Pose une équation simple avec x.','Vitesse = distance ÷ temps ; temps = distance ÷ vitesse.']]]},
{id:'f3',c:8,ic:'percent',n:'Pourcentages : la méthode',b:[
 ['h','Trois formules'],['ul',['Part : x % de N = N × x ÷ 100.','Augmentation de x % : multiplier par (1 + x/100).','Réduction de x % : multiplier par (1 − x/100).']],
 ['h','Exemple'],['p','Un article de 4 100 F avec 40 % de réduction : 4 100 × 0,6 = 2 460 F.']]},
{id:'fr1',c:8,ic:'type',n:'Orthographe et grammaire : pièges à éviter',b:[
 ['h','Accords'],['ul',['Le participe passé avec avoir s\'accorde avec le COD placé avant : « les efforts qu\'il a fournis ».','Après « il faut que », utilise le subjonctif : « il faut que tu viennes ».']],
 ['h','Homophones'],['ul',['a / à, ou / où, et / est, son / sont, ses / ces / c\'est.','Astuce : remplace « a » par « avait » ; si c\'est possible, c\'est le verbe avoir.']]]}
];

;
/* ===== core.js ===== */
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

;
/* ===== views.js ===== */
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

;
/* ===== flows.js ===== */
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

