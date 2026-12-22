/* ConcoursPro — Service Worker */
const C = 'cp-v14';
const M = 'cp-meta';

const F = [
  './',
  'index.html',
  'style.css',
  'config.js',
  'contenu.js',
  'data.js',
  'gen.js',
  'qnew.js',
  'qburkina.js',
  'qmonde.js',
  'recrut.js',
  'fiches.js',
  'extra.js',
  'core.js',
  'views.js',
  'flows.js',
  'manifest.json',
  'icon.svg',
  'logo-192.png',
  'logo-512.png'
];

/* Installation : précharge les fichiers disponibles.
   Un fichier absent ne bloque pas toute l'installation. */
self.addEventListener('install', event => {
  self.skipWaiting();

  event.waitUntil((async () => {
    const cache = await caches.open(C);

    await Promise.allSettled(F.map(async file => {
      const response = await fetch(file, { cache: 'reload' });

      if (response.ok) {
        await cache.put(file, response);
      }
    }));
  })());
});

/* Activation : supprime les anciens caches de l'application. */
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();

    await Promise.all(
      keys
        .filter(key => key !== C && key !== M)
        .map(key => caches.delete(key))
    );

    await self.clients.claim();
  })());
});

/* Réseau d'abord, avec un délai maximal de 3 secondes.
   Si le réseau échoue ou tarde, le cache sert de secours. */
self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);

  if (
    request.method !== 'GET' ||
    url.origin !== self.location.origin ||
    url.pathname.endsWith('/generateur.html')
  ) {
    return;
  }

  event.respondWith((async () => {
    const cache = await caches.open(C);
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 3000);

    try {
      const response = await fetch(request, {
        signal: controller.signal
      });

      clearTimeout(timeout);

      if (response && response.ok) {
        event.waitUntil(cache.put(request, response.clone()));
      }

      return response;
    } catch (error) {
      clearTimeout(timeout);

      const cached = await cache.match(request, {
        ignoreSearch: true
      });

      if (cached) return cached;

      /* Pour une navigation, tente aussi la page d'accueil en cache. */
      if (request.mode === 'navigate') {
        const home = await cache.match('./');
        if (home) return home;
      }

      return new Response(
        'Vous êtes hors connexion et cette page n’est pas encore disponible.',
        {
          status: 503,
          statusText: 'Hors connexion',
          headers: { 'Content-Type': 'text/plain; charset=utf-8' }
        }
      );
    }
  })());
});

/* Détecte les nouveaux concours présents dans extra.js. */
async function chk() {
  try {
    const response = await fetch('extra.js', { cache: 'no-store' });
    if (!response.ok) return;

    const source = await response.text();

    const expression = source
      .replace(/^\s*const\s+EXTRA\s*=\s*/, '')
      .replace(/;\s*$/, '');

    const extra = new Function('return (' + expression + ')')();
    const titres = (extra.a || []).map(item => item[0]);

    const cache = await caches.open(M);
    const saved = await cache.match('known');

    /* Première vérification : mémorise les concours sans notifier. */
    if (!saved) {
      await cache.put(
        'known',
        new Response(JSON.stringify(titres))
      );
      return;
    }

    const known = await saved.json();
    const nouveaux = titres.filter(title => !known.includes(title));

    if (nouveaux.length === 0) return;

    await self.registration.showNotification('🔔 Nouveau concours', {
      body: nouveaux.join(' • '),
      icon: 'logo-192.png',
      badge: 'logo-192.png',
      tag: 'concours'
    });

    await cache.put(
      'known',
      new Response(JSON.stringify([...known, ...nouveaux]))
    );
  } catch (error) {
    /* Une erreur de vérification ne doit pas bloquer l'application. */
  }
}

/* Nécessite que l'application ait enregistré la tâche périodique
   avec le tag "annonces" et que le navigateur la prenne en charge. */
self.addEventListener('periodicsync', event => {
  if (event.tag === 'annonces') {
    event.waitUntil(chk());
  }
});

/* Ouvre ou remet ConcoursPro au premier plan au clic sur la notification. */
self.addEventListener('notificationclick', event => {
  event.notification.close();

  event.waitUntil((async () => {
    const windows = await self.clients.matchAll({
      type: 'window',
      includeUncontrolled: true
    });

    if (windows.length > 0) {
      await windows[0].focus();
    } else {
      await self.clients.openWindow('./');
    }
  })());
});
