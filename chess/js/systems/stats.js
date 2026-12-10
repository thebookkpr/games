/*
  PROJECT: Chess: Learn While You Play
  FILE: js/systems/stats.js
  VERSION: 1.1.0
  PART: 1 of 1
  LOCATION: https://thebookkpr.github.io/games/chess/js/systems/stats.js
  ALSO LIVE: https://games-gules-three.vercel.app/chess/js/systems/stats.js
  ALSO LIVE (main): https://games-live.onrender.com/chess/js/systems/stats.js
  TEST (chess-update): https://games-test-isvi.onrender.com/chess/js/systems/stats.js
  NOTES: Player statistics, saved between visits with Store.
         Calls:
           Stats.onMove(h, human)       count one finished move (h = {s,m,t})
           Stats.gameOver(result, cpu)  count a finished game once
                                        result: 'w', 'b' or 'draw'
                                        cpu: 'w', 'b' or null (two players)
           Stats.undoEnd()              take back a counted game result
                                        (use when a move is undone after the
                                        game ended)
           Stats.newGame()              get ready to count the next game
           Stats.get()                  copy of all numbers, with achievements
           Stats.reset()                erase all statistics
         What is counted:
           played, wins, losses, draws   completed games only. Wins and losses
                                         count only against the computer;
                                         two-player games add to played and
                                         draws only.
           captures, checks, mates,      a human player's moves only. A
           castles, promotions           checkmate also counts as a check.
           achievements                  read live from Ach.count(), so
                                         Stats.reset() does not erase it.
         Moves that are later undone stay counted.
         Games and moves played before 1.1.0 have no capture count.
         Needs at load time: Store (storage.js).
         Needs when called: Ach (achievements.js), only for the achievements number.
         Load order: storage, notifications, achievements-data, achievements,
                     stats, engine, ai, guide, pieces-data, rules-data,
                     openings-data, tactics-data, openings, tactics,
                     recognition, lessons, summary, coach-core,
                     coach-messages, coach-data, coach-events,
                     coach-openings, coach-tactics, app, offline.
  VERSION HISTORY:
    1.0.0  First release: move counts, game results, undo of a result, reset.
    1.1.0  Counts captures (a human player's captures, en passant included).
*/

/* ---------- Statistics ---------- */
const Stats=(()=>{
  const KEY='stats';
  const BLANK={played:0,wins:0,losses:0,draws:0,captures:0,checks:0,mates:0,castles:0,promotions:0};
  let s={...BLANK,...Store.load(KEY,{})};
  let counted=false,last=null;
  const save=()=>Store.save(KEY,s);

  /* One finished move. Only a human player's moves count. */
  function onMove(h,human=true){
    if(!human)return;
    const m=h.m;
    if(h.t.endsWith('+')||h.t.endsWith('#'))s.checks++;
    if(h.t.endsWith('#'))s.mates++;
    if(m.ca)s.castles++;
    if(m.x)s.captures++;
    if(m.p)s.promotions++;
    save()}

  /* A finished game. Safe to call on every screen redraw: counts once. */
  function gameOver(result,cpu=null){
    if(counted)return;
    counted=true;last={result,cpu};
    s.played++;
    if(result==='draw')s.draws++;
    else if(cpu){if(result===cpu)s.losses++;else s.wins++}
    save()}

  /* A move was undone after the game ended: remove that result. */
  function undoEnd(){
    if(!counted||!last)return;
    const{result,cpu}=last;
    s.played=Math.max(0,s.played-1);
    if(result==='draw')s.draws=Math.max(0,s.draws-1);
    else if(cpu){
      if(result===cpu)s.losses=Math.max(0,s.losses-1);
      else s.wins=Math.max(0,s.wins-1)}
    counted=false;last=null;
    save()}

  const newGame=()=>{counted=false;last=null};

  const get=()=>({...s,achievements:typeof Ach!=='undefined'?Ach.count():0});

  function reset(){s={...BLANK};counted=false;last=null;Store.remove(KEY)}

  return{onMove,gameOver,undoEnd,newGame,get,reset}})();