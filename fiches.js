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
