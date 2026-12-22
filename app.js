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
