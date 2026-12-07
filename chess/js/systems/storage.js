/*
  PROJECT: Chess: Learn While You Play
  FILE: js/systems/storage.js
  VERSION: 1.0.0
  PART: 1 of 1
  LOCATION: https://thebookkpr.github.io/games/chess/js/systems/storage.js
  ALSO LIVE: https://games-86ce.netlify.app/chess/js/systems/storage.js
  NOTES: Storage abstraction. The only file allowed to touch localStorage.
         Other files call Store.save, Store.load, Store.remove, Store.reset.
         Every key is saved under the prefix "chess:" so the game never
         collides with other games on the same site.
         If localStorage is blocked or full, data is kept in memory for the
         current session and the game keeps working.
         Needs nothing from other files, so it loads first.
         Planned users: settings, stats, achievements, progression, unlocks.
                  Load order: storage, notifications, achievements-data, achievements,
                     stats, engine, ai, guide, pieces-data, rules-data,
                     openings-data, tactics-data, openings, tactics,
                     recognition, lessons, coach-core, coach-messages,
                     coach-data, coach-events, coach-openings, coach-tactics,
                     app, offline.
  VERSION HISTORY:
    1.0.0  First release: save, load, remove, reset, has, keys.
*/

/* ---------- Storage ---------- */
const Store=(()=>{
  const PREFIX='chess:',mem=new Map();
  let ls=null;

  /* Find out whether real storage works (private modes and some embedded views block it) */
  try{
    ls=window.localStorage;
    const t=PREFIX+'__test';
    ls.setItem(t,'1');ls.removeItem(t)}
  catch(e){ls=null}

  const full=k=>PREFIX+k;

  /* Save any value that JSON can hold. Returns true if it was kept. */
  function save(key,value){
    const s=JSON.stringify(value);
    mem.set(key,s);
    if(!ls)return false;
    try{ls.setItem(full(key),s);return true}
    catch(e){return false}}

  /* Load a value. Returns fallback if nothing is saved or the data is damaged. */
  function load(key,fallback=null){
    let s=null;
    if(ls){try{s=ls.getItem(full(key))}catch(e){s=null}}
    if(s===null&&mem.has(key))s=mem.get(key);
    if(s===null)return fallback;
    try{return JSON.parse(s)}catch(e){return fallback}}

  /* Does a saved value exist for this key? */
  function has(key){
    if(ls){try{if(ls.getItem(full(key))!==null)return true}catch(e){}}
    return mem.has(key)}

  /* Remove one saved value. */
  function remove(key){
    mem.delete(key);
    if(ls){try{ls.removeItem(full(key))}catch(e){}}}

  /* List every saved key for this game (prefix removed). */
  function keys(){
    const out=new Set(mem.keys());
    if(ls){
      try{
        for(let i=0;i<ls.length;i++){
          const k=ls.key(i);
          if(k&&k.startsWith(PREFIX)&&k!==PREFIX+'__test')out.add(k.slice(PREFIX.length))}}
      catch(e){}}
    return[...out]}

  /* Erase everything this game saved. Other sites and games are untouched. */
  function reset(){
    for(const k of keys())remove(k);
    mem.clear()}

  return{save,load,has,remove,keys,reset,get persistent(){return!!ls}}})();