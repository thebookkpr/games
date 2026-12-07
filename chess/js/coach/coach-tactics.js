/*
  PROJECT: Chess: Learn While You Play
  FILE: js/coach/coach-tactics.js
  VERSION: 1.0.0
  PART: 1 of 1
  LOCATION: https://thebookkpr.github.io/games/chess/js/coach/coach-tactics.js
  ALSO LIVE: https://games-86ce.netlify.app/chess/js/coach/coach-tactics.js
  NOTES: Coach side of tactical recognition. A thin handler: it asks the
         analysis layer whether the move just played created a tactic and
         explains it. It does not detect anything itself.
         Contract with analysis/tactics.js (to be written):
           Tactics.detect(h, after) -> {key, name, idea} or null
             h      the move history entry {s,m,t} just played
             after  the position after the move (cur in app.js)
             key    short id: 'fork', 'pin', 'skewer', 'discovered', 'double-check'
             name   display name, such as 'Knight Fork'
             idea   one sentence explaining the pattern
         Behavior:
           - Explains each kind of tactic once per game, so the coach
             teaches the idea without repeating it. Reaching the same
             tactic again stays quiet.
           - Works for both sides. When the computer creates the tactic,
             the message tells the player what to watch for.
           - After an undo or new game that goes back before an
             explanation, that tactic can be explained again.
           - If analysis/tactics.js is not loaded, it does nothing.
         Registered just before the 'check' handler, so a fork that gives
         check is taught as a fork. Mate, promotion and castling still win.
         (This position takes effect once coach-core.js supports the optional
         third argument of Coach.register. Until then it is asked last.)
         Wording: CoachMessages.tactic(name,idea,who) if it exists, otherwise
         the built-in text below. who is 'both', 'human' or 'cpu'.
         Needs at load time: Coach (coach-core.js).
         Needs when called: Tactics (analysis/tactics.js).
                  Load order: storage, notifications, achievements-data, achievements,
                     stats, engine, ai, guide, pieces-data, rules-data,
                     openings-data, tactics-data, openings, tactics,
                     recognition, lessons, coach-core, coach-messages,
                     coach-data, coach-events, coach-openings, coach-tactics,
                     app, offline.
  VERSION HISTORY:
    1.0.0  First release: explain-once handler, ready for analysis/tactics.js.
*/

/* ---------- Coach tactics ---------- */
(()=>{
  const seen=new Map();

  const wording=(name,idea,who)=>{
    const f=typeof CoachMessages!=='undefined'&&CoachMessages.tactic;
    if(f)return f(name,idea,who);
    return who==='cpu'
      ?['Tactic Alert',`Your opponent set up a ${name}. ${idea}`]
      :['Tactic: '+name,idea]};

  Coach.register('tactic',c=>{
    if(typeof Tactics==='undefined')return null;
    for(const[k,n]of seen)if(n>c.moveCount)seen.delete(k);
    const t=Tactics.detect(c.h,c.after);
    if(!t||seen.has(t.key))return null;
    seen.set(t.key,c.moveCount);
    const who=c.cpu===null?'both':c.human?'human':'cpu';
    return wording(t.name,t.idea,who)},'check');
})();