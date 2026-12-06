/*
  PROJECT: Chess: Learn While You Play
  FILE: js/coach/coach-core.js
  VERSION: 1.0.0
  PART: 1 of 1
  LOCATION: https://thebookkpr.github.io/games/chess/js/coach/coach-core.js
  ALSO LIVE: https://games-86ce.netlify.app/chess/js/coach/coach-core.js
  NOTES: Main Chess Coach controller. Builds one context object per move,
         asks achievements first, then routes the move to the coach
         subsystems in order. The first one with something to say wins.
         Calls:
           Coach.onMove(h)           handle one finished move (h = {s,m,t})
           Coach.register(name,fn)   add a subsystem; fn(c) returns
                                     [title,message] or null
           Coach.say(title,msg)      show a coach message
           Coach.welcome()           show the welcome message
           Coach.undone()            show the move-undone message
           Coach.handlers()          list of registered names (for testing)
         Registration order is priority order, so subsystems must be loaded
         in the order they should be asked.
         Context object c: h, m, before, after, mover, cpu, human, piece,
           mate, chk, moveCount, name(color)
         This file never builds page elements. Messages go through Notify.
         Needs when called: Notify, Ach, cur, hist, cpuColor (app.js).
         Text: CoachMessages (coach-messages.js), with built-in fallbacks.
         Load order: storage, notifications, achievements-data, achievements,
                     engine, guide, pieces-data, rules-data, coach-core,
                     coach-messages, coach-events, coach-openings,
                     coach-tactics, app, offline.
  VERSION HISTORY:
    1.0.0  First release: context, routing, welcome, undone, registry.
*/

/* ---------- Coach core ---------- */
const Coach=(()=>{
  const routes=[];

  /* Text lookup with a safe fallback if coach-messages.js is missing. */
  const text=(key,fallback)=>
    (typeof CoachMessages!=='undefined'&&CoachMessages[key])||fallback;

  const say=(title,msg)=>Notify.coach(title,msg);

  const welcome=()=>{
    const w=text('welcome',['Welcome','Tap any piece to see its lesson. As you play, I will point out useful ideas the moment they come up.']);
    say(w[0],w[1])};

  const undone=()=>{
    const u=text('undone',['Move undone','Try a different idea. Ask what your opponent threatens before you choose.']);
    say(u[0],u[1])};

  /* Subsystems add themselves here when their file loads. */
  function register(name,fn){routes.push({name,fn})}
  const handlers=()=>routes.map(r=>r.name);

  /* Everything a subsystem needs to know about the move just played. */
  function context(h){
    const mover=h.s.t,cpu=cpuColor();
    return{
      h,m:h.m,before:h.s,after:cur,
      mover,cpu,human:mover!==cpu,
      piece:h.s.b[h.m.f][1],
      mate:h.t.endsWith('#'),chk:h.t.endsWith('+'),
      moveCount:hist.length,
      name:col=>col==='w'?'White':'Black'}}

  /* Handle one finished move. */
  function onMove(h){
    const c=context(h);
    if(Ach.check(h,c.human).length)return;
    for(const r of routes){
      let out=null;
      try{out=r.fn(c)}catch(e){console.error('Coach: '+r.name+' failed',e)}
      if(out){say(out[0],out[1]);return}}}

  return{onMove,register,say,welcome,undone,handlers}})();