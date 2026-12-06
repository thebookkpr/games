/*
  PROJECT: Chess: Learn While You Play
  FILE: js/engine/ai.js
  VERSION: 1.0.0
  PART: 1 of 1
  LOCATION: https://thebookkpr.github.io/games/chess/js/engine/ai.js
  ALSO LIVE: https://games-86ce.netlify.app/chess/js/engine/ai.js
  NOTES: The computer player: position scoring (evalS), minimax search
         with alpha-beta cutting (search), and move choice (pick).
         Easy, Medium and Hard are the search depths 1, 2 and 3 passed to
         pick() by app.js. Easy also adds a larger random amount to each
         move's score, so it plays weaker.
         Calls:
           pick(state, depth)  -> the chosen move, or null if none
         Moved here unchanged from engine.js.
         No page elements are used here.
         Needs from engine.js: V, legal, apply, inCheck.
         Load order: storage, notifications, achievements-data, achievements,
                     stats, engine, ai, guide, pieces-data, rules-data,
                     openings-data, tactics-data, openings, tactics,
                     recognition, lessons, coach-core, coach-messages,
                     coach-data, coach-events, coach-openings, coach-tactics,
                     app, offline.
  VERSION HISTORY:
    1.0.0  Split out of engine.js (evalS, search, pick). No code changes.
*/

/* ---------- Computer player ---------- */
function evalS(s){
  let v=0;
  for(let i=0;i<64;i++){
    const p=s.b[i];if(!p)continue;
    const r=i>>3,c=i&7,k=p[1],cen=7-Math.abs(3.5-r)*1-Math.abs(3.5-c)*1-0;
    let x=V[k];
    if(k==='P')x+=(p[0]==='w'?6-r:r-1)*6+(cen-4)*3;
    else if(k==='N'||k==='B')x+=(cen-4)*8;
    v+=p[0]==='w'?x:-x}
  return v}
function search(s,d,a,b){
  const L=legal(s);
  if(!L.length)return inCheck(s)?-99999-d:0;
  if(d===0)return(s.t==='w'?1:-1)*evalS(s);
  L.sort((x,y)=>(y.x?1:0)-(x.x?1:0));
  let best=-Infinity;
  for(const m of L){
    const v=-search(apply(s,m),d-1,-b,-a);
    if(v>best)best=v;if(best>a)a=best;if(a>=b)break}
  return best}
function pick(s,d){
  let best=-Infinity,bm=null;
  for(const m of legal(s)){
    const v=-search(apply(s,m),d-1,-Infinity,Infinity)+Math.random()*(d===1?120:8);
    if(v>best){best=v;bm=m}}
  return bm}