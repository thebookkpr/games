/*
  PROJECT: Chess: Learn While You Play
  FILE: js/achievements/achievements.js
  VERSION: 1.0.0
  PART: 1 of 1
  LOCATION: https://thebookkpr.github.io/games/chess/js/achievements/achievements.js
  ALSO LIVE: https://games-86ce.netlify.app/chess/js/achievements/achievements.js
  NOTES: Achievement detection, unlock tracking, history, toast and coach
         integration. Achievement logic lives here, not in app.js or coach.js.
         Calls:
           Ach.check(h, human)  look at one finished move; returns the keys
                                unlocked by it (empty list if none)
           Ach.has(key)         true if already unlocked
           Ach.list()           history: [{key,time}] oldest first
           Ach.count()          number unlocked
           Ach.total()          number of achievements defined
           Ach.reset()          erase all progress
         h is a move history entry {s,m,t}, as built in app.js doMove().
         Each achievement unlocks once. Unlocks are saved with Store, so they
         persist between visits. Set PERSIST to false to go back to
         once-per-session behavior.
         On unlock it sends the toast and the coach text through Notify, and
         fires a "chess:achievement" event on document ({detail:{key}}) so the
         stats and progression modules can listen without being called.
         Needs at load time: Store (storage.js).
         Needs when called: Notify (notifications.js), ACHIEVEMENTS
                            (achievements-data.js, text only).
                  Load order: storage, notifications, achievements-data, achievements,
                     stats, engine, ai, guide, pieces-data, rules-data,
                     openings-data, tactics-data, openings, tactics,
                     recognition, lessons, coach-core, coach-messages,
                     coach-data, coach-events, coach-openings, coach-tactics,
                     app, offline.
  VERSION HISTORY:
    1.0.0  First release: detection moved out of coach.js, history, persistence.
*/

/* ---------- Achievements ---------- */
const Ach=(()=>{
  const PERSIST=true,KEY='achievements';
  const CENTER4=[27,28,35,36],KNIGHT_HOME=[57,62,1,6];
  let log=PERSIST?Store.load(KEY,{}):{};
  const defs=()=>typeof ACHIEVEMENTS!=='undefined'?ACHIEVEMENTS:{};

  /* Which achievements does this one move qualify for? (order = priority) */
  function detect(h){
    const m=h.m,k=h.s.b[m.f][1],out=[];
    if(h.t.endsWith('#'))out.push('mate');
    if(m.p)out.push('promo');
    if(m.ca)out.push('castle');
    if(h.t.endsWith('+'))out.push('check');
    if(m.x)out.push('capture');
    if(CENTER4.includes(m.t))out.push('center');
    if(k==='N'&&KNIGHT_HOME.includes(m.f))out.push('knight');
    return out}

  /* Check a finished move. Only a human player's moves can unlock. */
  function check(h,human=true){
    if(!human)return[];
    const d=defs(),got=detect(h).filter(k=>d[k]&&!(k in log));
    if(!got.length)return got;
    const now=Date.now();
    for(const k of got){
      log[k]=now;
      Notify.toast(d[k]);
      document.dispatchEvent(new CustomEvent('chess:achievement',{detail:{key:k}}))}
    if(PERSIST)Store.save(KEY,log);
    const c=d[got[0]].coach;
    if(c)Notify.coach(c[0],c[1]);
    return got}

  const has=key=>key in log;
  const list=()=>Object.entries(log).map(([key,time])=>({key,time})).sort((a,b)=>a.time-b.time);
  const count=()=>Object.keys(log).length;
  const total=()=>Object.keys(defs()).length;
  function reset(){log={};Store.remove(KEY)}

  return{check,has,list,count,total,reset}})();