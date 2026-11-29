/* One Pointer Each - offline support for the web version.
   CACHE is rewritten by scripts/publish-web.sh on every publish so players get updates. */
var CACHE = 'ope-90dee3c-202611291311';
var FILES = ['./', 'index.html', 'save.js', 'i18n.js', 'fx.js', 'ads.js', 'reminders.js', 'manifest.webmanifest',
  'fonts/outfit-latin-500-normal.woff2', 'fonts/outfit-latin-700-normal.woff2', 'fonts/outfit-latin-800-normal.woff2',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILES); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
/* Network first (fresh updates when online), cache as fallback (offline play). */
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(function (r) {
    var copy = r.clone(); caches.open(CACHE).then(function (c) { c.put(e.request, copy); }); return r;
  }).catch(function () { return caches.match(e.request, { ignoreSearch: true }); }));
});
