/*
  PROJECT: Chess: Learn While You Play
  FILE: js/analysis/recognition.js
  VERSION: 1.0.0
  PART: 1 of 1
  LOCATION: https://thebookkpr.github.io/games/chess/js/analysis/recognition.js
  ALSO LIVE: https://games-86ce.netlify.app/chess/js/analysis/recognition.js
  NOTES: The hub of the analysis layer. After each move it asks the opening
         and tactic detectors what happened, keeps a record of the current
         game, and fires an event so other systems can react without being
         called:
           Chess Engine -> Recognition -> events -> Stats, Progression,
                                                    the end-of-game summary
         Calls:
           Recognition.onMove(h, after, human, hist)
               h      the move history entry {s,m,t} just played
               after  the position after the move (cur in app.js)
               human  true if a human player made the move
               hist   the full move history array from app.js
               Returns the detail object below.
           Recognition.truncate(hist)  drop records beyond this history
                                       (call after an undo)
           Recognition.newGame()       clear the record for a new game
           Recognition.summary()       {opening, tactics, kinds} for the
                                       end-of-game summary
         Event "chess:recognition" on document, detail:
           {move, human, opening, openingChanged, tactic, tactics}
             move            number of moves played so far
             opening         {key,name,idea,moves} or null
             openingChanged  true the first time an opening is recognized
                             or when the game moves into a different one
             tactic          the most important tactic found, or null
             tactics         every tactic found on this move
         The record keeps every tactic found, for both sides, with who
         made it ('human' or 'cpu'). The coach explains each kind only once
         per game; this record is complete.
         If openings.js or tactics.js is missing, that part is skipped.
         A detector error is caught, so the game keeps running.
         Needs when called: Openings (openings.js), Tactics (tactics.js).
                  Load order: storage, notifications, achievements-data, achievements,
                     stats, engine, ai, guide, pieces-data, rules-data,
                     openings-data, tactics-data, openings, tactics,
                     recognition, lessons, coach-core, coach-messages,
                     coach-data, coach-events, coach-openings, coach-tactics,
                     app, offline.
  VERSION HISTORY:
    1.0.0  First release: per-move recognition, game record, event, summary.
*/

/* ---------- Recognition ---------- */
const Recognition=(()=>{
  let rec={opening:null,tactics:[]};

  const findOpening=hist=>{
    if(typeof Openings==='undefined')return null;
    try{return Openings.identify(hist)}catch(e){return null}};

  const findTactics=(h,after)=>{
    if(typeof Tactics==='undefined')return[];
    try{return Tactics.all(h,after)}catch(e){return[]}};

  const slim=(o,move)=>({key:o.key,name:o.name,idea:o.idea,move});

  /* Look at one finished move. */
  function onMove(h,after,human=true,hist=[]){
    const move=hist.length,o=findOpening(hist),found=findTactics(h,after);
    const changed=!!o&&(!rec.opening||rec.opening.key!==o.key);
    if(changed)rec.opening=slim(o,move);
    for(const t of found)rec.tactics.push({key:t.key,name:t.name,move,by:human?'human':'cpu'});
    const detail={move,human,opening:o,openingChanged:changed,tactic:found[0]||null,tactics:found};
    document.dispatchEvent(new CustomEvent('chess:recognition',{detail}));
    return detail}

  /* After an undo: forget anything beyond the shortened history. */
  function truncate(hist){
    rec.tactics=rec.tactics.filter(t=>t.move<=hist.length);
    const o=findOpening(hist);
    rec.opening=o?slim(o,rec.opening&&rec.opening.key===o.key?rec.opening.move:hist.length):null}

  const newGame=()=>{rec={opening:null,tactics:[]}};

  /* For the end-of-game summary. */
  function summary(){
    return{
      opening:rec.opening?{...rec.opening}:null,
      tactics:rec.tactics.map(t=>({...t})),
      kinds:[...new Set(rec.tactics.map(t=>t.key))]}}

  return{onMove,truncate,newGame,summary}})();