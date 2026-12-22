// ===== CONFIGURATION : modifiez ici =====
const CONFIG={
 appName:"ConcoursPro",
 receveur:"+22667200308",      // numéro Orange Money qui reçoit l'argent
 whatsapp:"22654281672",       // WhatsApp pour demander le code
 adminPin:"2026",              // code de l'espace admin (changez-le)
 secret:"CHANGEZ-MOI-2026",    // mot secret des codes (le même dans generateur.html)
 gratuits:10,                  // nombre de premiers inscrits qui peuvent recevoir un accès gratuit
 apercuQ:5,                    // questions d'un concours blanc en aperçu gratuit
 chronoQ:20,                   // secondes par question (séries d'entraînement). 0 = sans chrono
 autoOk:1500,                  // passage automatique à la question suivante après une bonne réponse (ms)
 autoKo:3500,                  // idem après une mauvaise réponse ou un temps écoulé (ms)
 essaiJours:2,                 // durée de l'essai gratuit après l'inscription (jours)
 gratuitQCM:25,                // QCM gratuits par matière pendant l'essai
 txFormat:"^[A-Z]{2}\\d{6}\\.\\d{4}\\.[A-Z]\\d{4,6}$",  // format d'un ID de transaction Orange Money (ex. PP240315.1530.A12345)
 splashPasser:true,            // bouton « Passer » sur l'écran de motivation (false = 10 s obligatoires)
 compteur:{ns:"concourspro-bf",nom:"inscrits",base:0},  // compteur d'inscrits (visible seulement dans l'espace admin)
 plans:[
  {id:"p1",nom:"Pass 1 matière",prix:1000,l:["Option A : 1 matière + 1 fiche · 12 mois","Option B : toutes les matières · 5 jours"]},
  {id:"p2",nom:"Pass 3 matières",prix:2000,l:["3 matières de ton choix · 12 mois"]},
  {id:"p3",nom:"Pass 5 matières",prix:5000,l:["Option A : 5 matières + 5 fiches + les tests écrits des Recrutements · 12 mois","Option B : le Pass Recrutements complet · 12 mois"]},
  {id:"p4",nom:"Pass Complet",prix:7000,l:["Toute l'application pendant 12 mois","Toutes les matières et toutes les fiches","Concours blancs et composition en ligne","Recrutements complet et préparation physique"]}],
 pays:[["Burkina Faso","+226"],["Côte d'Ivoire","+225"],["Mali","+223"],["Sénégal","+221"],["Niger","+227"],["Togo","+228"],["Bénin","+229"],["Guinée","+224"],["Cameroun","+237"]]
};
// Codes : 3 lettres + 1 chiffre, liés au compte et au pass, utilisables une seule fois
const h53=s=>{let a=0xdeadbeef,b=0x41c6ce57;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);a=Math.imul(a^c,2654435761);b=Math.imul(b^c,1597334677)}a=Math.imul(a^a>>>16,2246822507)^Math.imul(b^b>>>13,3266489909);b=Math.imul(b^b>>>16,2246822507)^Math.imul(a^a>>>13,3266489909);return 4294967296*(2097151&b)+(a>>>0)};
const mkCode=(compte,plan,secret)=>{let n=h53((secret||CONFIG.secret)+'|'+compte+'|'+plan),c='';for(let i=0;i<3;i++){c+=String.fromCharCode(65+n%26);n=Math.floor(n/26)}return c+(n%10)};
