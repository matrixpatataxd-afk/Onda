// Sube este número (onda-v11, onda-v12...) cada vez que subas cambios.
// Es lo que hace aparecer el aviso "Hay una versión nueva" a quien tenga la app abierta.
const V = 'onda-v10';
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(V).then(function (c) { return c.addAll(SHELL); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys()
      .then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== V; }).map(function (k) { return caches.delete(k); })); })
      .then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);

  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req)
        .then(function (r) { var cp = r.clone(); caches.open(V).then(function (c) { c.put('index.html', cp); }); return r; })
        .catch(function () { return caches.match('index.html'); })
    );
    return;
  }

  var ok = url.origin === location.origin || url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';
  if (!ok) return;
  e.respondWith(
    caches.match(req).then(function (hit) {
      var net = fetch(req)
        .then(function (r) {
          if (r && (r.ok || r.type === 'opaque')) { var cp = r.clone(); caches.open(V).then(function (c) { c.put(req, cp); }); }
          return r;
        })
        .catch(function () { return hit; });
      return hit || net;
    })
  );
});
