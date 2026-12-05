/*
  PROJECT: Chess: Learn While You Play
  FILE: sw.js
  VERSION: 1.0.0
  PART: 1 of 1
  LOCATION: https://thebookkpr.github.io/games/chess/sw.js
  NOTES: Offline support. Saves every game file on first visit,
         then serves them from the device when there is no network.
         Must stay in the chess root folder so it covers the whole game.
         To push an update to players, change CACHE (for example
         chess-v1.0.1) whenever any other file changes.
  VERSION HISTORY:
    1.0.0  First release: precache, cache-first, offline fallback.
*/

const CACHE='chess-v1.0.0';

const FILES=[
  './',
  'index.html',
  'manifest.webmanifest',
  'css/variables.css',
  'css/base.css',
  'css/menu.css',
  'css/board.css',
  'css/guide.css',
  'css/effects.css',
  'css/layout.css',
  'js/engine.js',
  'js/guide.js',
  'js/pieces-data.js',
  'js/rules-data.js',
  'js/coach.js',
  'js/app.js',
  'js/offline.js',
  'icons/icon-192.png'
];

/* ---------- Install: save every file (a missing file will not block the rest) ---------- */
self.addEventListener('install',e=>{
  e.waitUntil(
    caches.open(CACHE)
      .then(c=>Promise.all(FILES.map(f=>c.add(f).catch(()=>{}))))
      .then(()=>self.skipWaiting()))});

/* ---------- Activate: remove older saved versions ---------- */
self.addEventListener('activate',e=>{
  e.waitUntil(
    caches.keys()
      .then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k))))
      .then(()=>self.clients.claim()))});

/* ---------- Fetch: saved copy first, network second ---------- */
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  e.respondWith(
    caches.match(r).then(hit=>hit||fetch(r).then(res=>{
      if(res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put(r,copy))}
      return res
    }).catch(()=>r.mode==='navigate'?caches.match('index.html'):Response.error())))});