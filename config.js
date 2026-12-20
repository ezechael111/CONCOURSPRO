// ===== CONFIGURATION : modifiez ici =====
const CONFIG={
 appName:"ConcoursPro",
 receveur:"+22667200308",      // numéro Orange Money qui reçoit l'argent
 whatsapp:"22654281672",       // WhatsApp pour demander le code
 adminPin:"2026",              // code de l'espace admin (changez-le)
 secret:"CHANGEZ-MOI-2026",    // mot secret des codes (le même dans generateur.html)
 gratuits:10,                  // nombre de premiers inscrits qui peuvent recevoir un accès gratuit
 essaiQ:10,                    // questions offertes pendant l'essai gratuit
 apercuQ:5,                    // questions d'un concours blanc en aperçu gratuit
 chronoQ:5,                    // secondes par question (séries d'entraînement). 0 = sans chrono
 splashPasser:true,            // bouton « Passer » sur l'écran de motivation (false = 10 s obligatoires)
 compteur:{ns:"concourspro-bf",nom:"inscrits",base:0},  // compteur d'inscrits (visible seulement dans l'espace admin)
 plans:{
  c:{id:"p4",nom:"Pass Concours",prix:7500,mois:12,d:"Concours directs et professionnels · toute ta session (12 mois)"},
  r:{id:"p5",nom:"Pass Recrutements",prix:5000,mois:6,d:"Recrutements des sociétés d'État · 6 mois"}},
 pays:[["Burkina Faso","+226"],["Côte d'Ivoire","+225"],["Mali","+223"],["Sénégal","+221"],["Niger","+227"],["Togo","+228"],["Bénin","+229"],["Guinée","+224"],["Cameroun","+237"]]
};
// Codes : 3 lettres + 1 chiffre, liés au compte et au pass, utilisables une seule fois
const h53=s=>{let a=0xdeadbeef,b=0x41c6ce57;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);a=Math.imul(a^c,2654435761);b=Math.imul(b^c,1597334677)}a=Math.imul(a^a>>>16,2246822507)^Math.imul(b^b>>>13,3266489909);b=Math.imul(b^b>>>16,2246822507)^Math.imul(a^a>>>13,3266489909);return 4294967296*(2097151&b)+(a>>>0)};
const mkCode=(compte,plan,secret)=>{let n=h53((secret||CONFIG.secret)+'|'+compte+'|'+plan),c='';for(let i=0;i<3;i++){c+=String.fromCharCode(65+n%26);n=Math.floor(n/26)}return c+(n%10)};
