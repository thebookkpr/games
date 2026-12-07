/*
  PROJECT: Chess: Learn While You Play
  FILE: js/analysis/openings.js
  VERSION: 1.0.0
  PART: 1 of 1
  LOCATION: https://thebookkpr.github.io/games/chess/js/analysis/openings.js
  ALSO LIVE: https://games-86ce.netlify.app/chess/js/analysis/openings.js
  NOTES: Opening recognition. Compares the moves played so far with a list
         of known opening lines and reports the most specific match.
         Calls:
           Openings.identify(hist)  -> {key, name, idea, moves} or null
                                       hist is the move history from app.js
           Openings.get(key)        -> one opening definition or null
           Openings.list()          -> every opening definition
           Openings.line(hist)      -> the game's moves as plain text,
                                       such as "e4 e5 Nf3 Nc6"
         How it matches:
           - The game's moves must begin with an opening's whole line.
           - If several lines match, the longest one wins, so 1.e4 e5
             2.Nf3 Nc6 3.Bc4 is the Italian Game, not just "King's Pawn".
           - Check marks and mate marks (+ and #) are ignored.
           - A game that leaves book simply keeps its last match.
         Data: OPENINGS (js/data/openings-data.js, to be written), a list of
           {key, name, idea, moves:['e4','e5','Nf3',...]} in standard
           notation, one move per entry, White's first.
         If OPENINGS is missing, identify() returns null and the game runs
         normally.
         Needs when called: OPENINGS (openings-data.js).
                  Load order: storage, notifications, achievements-data, achievements,
                     stats, engine, ai, guide, pieces-data, rules-data,
                     openings-data, tactics-data, openings, tactics,
                     recognition, lessons, coach-core, coach-messages,
                     coach-data, coach-events, coach-openings, coach-tactics,
                     app, offline.
  VERSION HISTORY:
    1.0.0  First release: longest-line matching, lookup helpers.
*/

/* ---------- Opening recognition ---------- */
const Openings=(()=>{
  const defs=()=>typeof OPENINGS!=='undefined'?OPENINGS:[];
  const clean=t=>t.replace(/[+#]/g,'');

  /* The game so far as an array of plain moves. */
  const played=hist=>hist.map(h=>clean(h.t));
  const line=hist=>played(hist).join(' ');

  /* Does the game begin with this whole opening line? */
  function begins(game,moves){
    if(game.length<moves.length)return false;
    for(let i=0;i<moves.length;i++)if(game[i]!==moves[i])return false;
    return true}

  /* Most specific known opening for these moves, or null. */
  function identify(hist){
    if(!hist||!hist.length)return null;
    const game=played(hist);
    let best=null;
    for(const o of defs()){
      if(!o.moves||!begins(game,o.moves))continue;
      if(!best||o.moves.length>best.moves.length)best=o}
    return best&&{key:best.key,name:best.name,idea:best.idea,moves:best.moves}}

  const get=key=>defs().find(o=>o.key===key)||null;
  const list=()=>defs().slice();

  return{identify,get,list,line}})();