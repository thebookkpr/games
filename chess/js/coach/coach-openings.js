/*
  PROJECT: Chess: Learn While You Play
  FILE: js/coach/coach-openings.js
  VERSION: 1.0.0
  PART: 1 of 1
  LOCATION: https://thebookkpr.github.io/games/chess/js/coach/coach-openings.js
  ALSO LIVE: https://games-86ce.netlify.app/chess/js/coach/coach-openings.js
  NOTES: Coach side of opening recognition. A thin handler: it asks the
         analysis layer which opening is on the board and announces it once.
         It does not know any opening itself.
         Contract with analysis/openings.js (to be written):
           Openings.identify(hist) -> {key, name, idea} or null
             hist  the move history array from app.js
             key   short id, such as 'italian'
             name  display name, such as 'Italian Game'
             idea  one sentence on what the opening aims for
         Behavior:
           - Announces an opening once, when it is first recognized.
           - If the player reaches a different opening, announces that one.
           - Stays quiet after move 30 and while no opening is recognized.
           - Announces again after an undo or new game that goes back
             before the announcement.
           - If analysis/openings.js is not loaded, it does nothing.
         Registered to be asked just before the quiet-move handlers, so a
         plain "Bishop Development" message does not hide the opening name.
         (This position takes effect once coach-core.js supports the optional
         third argument of Coach.register. Until then it is asked last.)
         Wording: CoachMessages.opening(name,idea) if it exists, otherwise
         the built-in text below.
         Needs at load time: Coach (coach-core.js).
         Needs when called: Openings (analysis/openings.js), hist (app.js).
                  Load order: storage, notifications, achievements-data, achievements,
                     stats, engine, ai, guide, pieces-data, rules-data,
                     openings-data, tactics-data, openings, tactics,
                     recognition, lessons, coach-core, coach-messages,
                     coach-data, coach-events, coach-openings, coach-tactics,
                     app, offline.
  VERSION HISTORY:
    1.0.0  First release: announce-once handler, ready for analysis/openings.js.
*/

/* ---------- Coach openings ---------- */
(()=>{
  const LAST_MOVE=30;
  let said=null,saidAt=0;

  const wording=(name,idea)=>{
    const f=typeof CoachMessages!=='undefined'&&CoachMessages.opening;
    return f?f(name,idea):['Opening Detected',`${name}. ${idea}`]};

  Coach.register('opening',c=>{
    if(typeof Openings==='undefined')return null;
    if(c.moveCount<saidAt){said=null;saidAt=0}
    if(c.moveCount>LAST_MOVE)return null;
    const o=Openings.identify(hist);
    if(!o||o.key===said)return null;
    said=o.key;saidAt=c.moveCount;
    return wording(o.name,o.idea)},'early-queen');
})();