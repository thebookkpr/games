/*
  PROJECT: Chess: Learn While You Play
  FILE: js/offline.js
  VERSION: 1.0.0
  PART: 1 of 1
  LOCATION: https://thebookkpr.github.io/games/chess/js/offline.js
  NOTES: Registers the service worker (sw.js) so the game can run
         without a connection. Needs nothing from the other files.
         Safe to load in any browser: it does nothing where service
         workers are not supported.
         Load order: engine, guide, pieces-data, rules-data, coach, app, offline.
  VERSION HISTORY:
    1.0.0  First release: register sw.js, quiet failure if unsupported.
*/

/* ---------- Offline support ---------- */
if('serviceWorker' in navigator){
  window.addEventListener('load',()=>{
    navigator.serviceWorker.register('sw.js').catch(()=>{})})}