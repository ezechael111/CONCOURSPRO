const SUBJECTS=[
 {id:"cg",n:"Culture générale",c:"#1e88e5",i:"🌍"},{id:"ac",n:"Actualité",c:"#00acc1",i:"📰"},
 {id:"df",n:"Défense et sécurité",c:"#e53935",i:"🛡️"},{id:"ec",n:"Économie et finances",c:"#8e24aa",i:"💰"},
 {id:"dn",n:"Douane",c:"#ef6c00",i:"🛃"},{id:"dr",n:"Droit",c:"#3949ab",i:"⚖️"},
 {id:"ma",n:"Mathématiques",c:"#d81b60",i:"🔢"},{id:"fr",n:"Français",c:"#00897b",i:"📖"},{id:"lg",n:"Logique et psychotechnique",c:"#6d4c41",i:"🧩"}];
// Format : [question,[4 choix],index bonne réponse,explication]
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
const CIBLES={
"Concours directs":{
 "Défense et sécurité":["Gendarmerie – officier","Armée – officier","Police – inspecteur","Sapeur-pompier","Eaux et forêts"],
 "Santé":["Médecin","Infirmier d'État","Sage-femme","Pharmacien"],
 "Économie et finances":["Inspecteur des impôts","Contrôleur du Trésor","Administrateur des finances"],
 "Douane":["Inspecteur des douanes","Contrôleur des douanes","Agent de constatation"],
 "Justice et droit":["Greffier","Magistrat","Garde de sécurité pénitentiaire"],
 "Autres":["Enseignant","Administration générale","Ingénieur"]},
"Concours professionnels":{
 "Défense et sécurité":["Officier – avancement","Sous-officier – avancement"],
 "Santé":["Infirmier – spécialisation","Médecin – spécialisation"],
 "Économie et finances":["Inspecteur principal","Attaché des finances"],
 "Douane":["Contrôleur → Inspecteur","Agent → Contrôleur"],
 "Autres":["Fonctionnaire – promotion","Enseignant – promotion"]}};
const FICHES=[
["Planifier ses révisions","Fixez un calendrier de 8 à 12 semaines : 2 matières par jour, 1 jour de révision globale par semaine. Alternez matières dures et faciles."],
["Gérer le temps le jour J","Visez 45 secondes par QCM. Si vous bloquez, passez et revenez. Gardez 10 % du temps pour la relecture."],
["Éliminer les mauvaises réponses","Rayez d'abord les choix absurdes ou absolus (« toujours », « jamais »). Entre deux choix restants, relisez la question."],
["Réussir la culture générale","Lisez chaque jour un article sur l'histoire, la géographie et les institutions de votre pays et de l'Afrique."],
["Suivre l'actualité","Retenez dates, lieux, personnes et organisations. Faites une fiche mensuelle des 10 faits majeurs."],
["Droit : les réflexes","Maîtrisez la hiérarchie des normes, les principes généraux et les adages latins courants."],
["Économie et finances","Apprenez les agrégats (PIB, inflation, balance commerciale), le rôle des banques centrales et les sigles UEMOA/BCEAO/BAD."],
["Douane : l'essentiel","Retenez régimes douaniers, origine, valeur, espèce tarifaire (SH) et les accords OMC."],
["Défense et sécurité","Connaissez l'organisation des forces, le DIH, les alliances régionales et les enjeux sécuritaires du Sahel."],
["Maths et logique","Entraînez-vous aux pourcentages, proportions, suites et vitesses. Posez les calculs, ne devinez pas."],
["Le sommeil et la forme","Dormez 7 h, mangez léger la veille, arrivez 1 h avant. Une tête reposée vaut 10 fiches."],
["Les erreurs à éviter","Ne changez pas une réponse sans raison, ne laissez pas de blanc si pas de pénalité, ne négligez pas les documents à fournir."]];
const ANNONCES=[ // à remplacer par les vrais concours ouverts
["Exemple : Concours direct Douane","Ouvert – consultez le portail officiel de votre pays."],
["Exemple : Concours Santé (infirmiers)","Dépôt des dossiers en cours."],
["Exemple : Concours Gendarmerie","Annonce à venir."]];
