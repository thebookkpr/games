/*
  PROJECT: Chess: Learn While You Play
  FILE: sw.js
  VERSION: 1.4.0
  PART: 1 of 1
  LOCATION: https://thebookkpr.github.io/games/chess/sw.js
  ALSO LIVE: https://games-gules-three.vercel.app/chess/sw.js
  ALSO LIVE (main): https://games-live.onrender.com/chess/sw.js
  TEST (chess-update): https://games-test-isvi.onrender.com/chess/sw.js
  NOTES: Offline support. Saves every game file on first visit,
         then serves them from the device when there is no network.
         Must stay in the chess root folder so it covers the whole game.
         To push an update to players, change CACHE (for example
         chess-v1.4.1) whenever any other file changes.
         When a file is added, moved or removed, update FILES to match.
         A wrong path does not stop the install, but that file will not
         work offline.
  VERSION HISTORY:
    1.0.0  First release: precache, cache-first, offline fallback.
    1.0.1  Added icons/icon-512.png to the precache list.
           CACHE bumped to chess-v1.0.1.
    1.1.0  Scripts moved into feature folders and new modules added
           (systems, achievements, engine, guide, data, analysis, coach).
           Old js/coach.js, engine.js, guide.js, pieces-data.js and
           rules-data.js removed from the list.
           CACHE bumped to chess-v1.1.0.
    1.1.1  Styles split by feature: css/effects.css replaced by coach.css,
           achievements.css and toast.css, and css/modal.css added.
           CACHE bumped to chess-v1.1.1.
    1.2.0  Added css/summary.css and js/systems/summary.js. Activate now
           removes only older chess caches. CACHE bumped to chess-v1.2.0.
    1.3.x  Cache numbers raised during testing. No file list changes.
    1.4.0  Added css/statsview.css and js/systems/statsview.js.
           CACHE bumped to chess-v1.4.0.
*/

const CACHE='chess-v1.4.0';

const FILES=[
  './',
  'index.html',
  'manifest.webmanifest',

  /* Styles */
  'css/variables.css',
  'css/base.css',
  'css/menu.css',
  'css/board.css',
  'css/guide.css',
  'css/coach.css',
  'css/achievements.css',
  'css/toast.css',
  'css/modal.css',
  'css/summary.css',
  'css/statsview.css',
  'css/layout.css',

  /* Systems and achievements */
  'js/systems/storage.js',
  'js/systems/notifications.js',
  'js/systems/stats.js',
  'js/systems/summary.js',
  'js/systems/statsview.js',
  'js/achievements/achievements-data.js',
  'js/achievements/achievements.js',

  /* Engine */
  'js/engine/engine.js',
  'js/engine/ai.js',

  /* Guide */
  'js/guide/guide.js',
  'js/guide/data/pieces-data.js',
  'js/guide/data/rules-data.js',

  /* Analysis and its data */
  'js/data/openings-data.js',
  'js/data/tactics-data.js',
  'js/analysis/openings.js',
  'js/analysis/tactics.js',
  'js/analysis/recognition.js',
  'js/analysis/lessons.js',

  /* Coach */
  'js/coach/coach-core.js',
  'js/coach/coach-messages.js',
  'js/coach/coach-data.js',
  'js/coach/coach-events.js',
  'js/coach/coach-openings.js',
  'js/coach/coach-tactics.js',

  /* App and offline */
  'js/app.js',
  'js/offline.js',

  /* Icons */
  'icons/icon-192.png',
  'icons/icon-512.png'
];

/* ---------- Install: save every file (a missing file will not block the rest) ---------- */
self.addEventListener('install',e=>{
  e.waitUntil(
    caches.open(CACHE)
      .then(c=>Promise.all(FILES.map(f=>c.add(f).catch(()=>{}))))
      .then(()=>self.skipWaiting()))});

/* ---------- Activate: remove older saved chess versions ---------- */
self.addEventListener('activate',e=>{
  e.waitUntil(
    caches.keys()
      .then(keys=>Promise.all(keys
        .filter(k=>k.startsWith('chess-')&&k!==CACHE)
        .map(k=>caches.delete(k))))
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