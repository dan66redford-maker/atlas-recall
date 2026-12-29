// Atlas Recall offline cache. Bump VERSION whenever index.html changes so phones pick up the update.
// Bump FILMS only when a file in films/ is replaced (the films are big; a page update should not make phones fetch them again).
const VERSION = 'atlas-v34', FILMS = 'atlas-films-v1';
// Kept from the start: the page, the icons, and the three films every player meets (the opening, the harbour, the grounding).
const FILES = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/icon-180.png'];
const FIRST_FILMS = ['./films/sail.json', './films/land.json', './films/reef.json', './flags.json', './music/shanty.mp3'];      // plus the flags and the song: also big, also rarely replaced
// A film that was redrawn: raise its number and each phone fetches that one file again, once, without touching the others.
const REDRAWN = { './films/land.json': 2 };
const redraw = c => Promise.all(Object.entries(REDRAWN).map(([u, n]) => c.match(u + '?drawn=' + n).then(done => done || fetch(new Request(u, { cache: 'reload' })).then(r => r.ok ? c.put(u, r).then(() => c.put(u + '?drawn=' + n, new Response(''))) : 0).catch(() => { }))));
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
  // the films are fetched alongside, not as a condition: a slow line must not stop the game installing
  caches.open(FILMS).then(c => Promise.all(FIRST_FILMS.map(u => c.match(u).then(hit => hit || c.add(u).catch(() => { })))).then(() => redraw(c))).catch(() => { });
});
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION && k !== FILMS).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
// Network first for the page (so updates arrive when online), cache first for everything else.
// A creature film (one per creature and boat, 2 to 3 MB) is kept the first time it is played, so it works offline from then on.
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url); if (r.method !== 'GET' || u.origin !== location.origin) return;
  if (r.mode === 'navigate') {
    e.respondWith(fetch(r).then(res => { const c = res.clone(); caches.open(VERSION).then(x => x.put('./index.html', c)); return res; }).catch(() => caches.match('./index.html')));
    return;
  }
  e.respondWith(caches.match(r).then(hit => hit || fetch(r).then(res => {
    if (res.ok && res.status === 200 && /\/films\/|flags\.json$|\/music\//.test(u.pathname)) { const c = res.clone(); caches.open(FILMS).then(x => x.put(r, c)); }
    return res;
  })));
});
