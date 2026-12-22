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
