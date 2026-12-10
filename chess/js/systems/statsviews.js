/*
  PROJECT: Chess: Learn While You Play
  FILE: js/systems/statsview.js
  VERSION: 1.0.0
  PART: 1 of 1
  LOCATION: https://thebookkpr.github.io/games/chess/js/systems/statsview.js
  ALSO LIVE: https://games-gules-three.vercel.app/chess/js/systems/statsview.js
  ALSO LIVE (main): https://games-live.onrender.com/chess/js/systems/statsview.js
  TEST (chess-update): https://games-test-isvi.onrender.com/chess/js/systems/statsview.js
  NOTES: The statistics screen. Builds its own <dialog> and fills it from
         Stats.get(), so it always shows the latest saved numbers.
         Calls:
           StatsView.show()   open the statistics dialog
           StatsView.close()  close it
         Shows: games (played, wins, losses, draws), moves (captures,
         checks, checkmates, castles, promotions), achievements earned out
         of the total, and the three newest achievements.
         Numbers are the player's own, for encouragement, not ranking.
         Text is inserted as plain text, never as HTML.
         Needs when called: Stats (stats.js). Optional: Ach (achievements.js)
         and ACHIEVEMENTS (achievements-data.js).
         Load order: storage, notifications, achievements-data, achievements,
                     stats, engine, ai, guide, pieces-data, rules-data,
                     openings-data, tactics-data, openings, tactics,
                     recognition, lessons, summary, statsview, coach-core,
                     coach-messages, coach-data, coach-events,
                     coach-openings, coach-tactics, app, offline.
  VERSION HISTORY:
    1.0.0  First release: games, moves, achievements, newest unlocks.
*/

/* ---------- Statistics screen ---------- */
const StatsView=(()=>{
  let box=null;

  const make=(tag,text,cls)=>{
    const e=document.createElement(tag);
    if(text)e.textContent=text;
    if(cls)e.className=cls;
    return e};

  /* A heading plus a grid of label and number boxes. */
  function section(title,rows){
    const dl=make('dl','','statsGrid');
    for(const[label,value]of rows){
      const d=make('div');
      d.append(make('dt',label),make('dd',String(value)));
      dl.append(d)}
    return[make('h3',title),dl]}

  /* Achievement counts and the three newest unlocks. */
  function achievements(s){
    const has=typeof Ach!=='undefined',defs=typeof ACHIEVEMENTS!=='undefined'?ACHIEVEMENTS:{};
    const total=has?Ach.total():0,out=[];
    out.push(...section('Achievements',[['Earned',total?`${s.achievements} / ${total}`:s.achievements]]));
    if(has){
      const recent=Ach.list().slice(-3).reverse().filter(a=>defs[a.key]);
      if(recent.length){
        const ul=make('ul','','statsList');
        for(const a of recent)ul.append(make('li',defs[a.key].icon+' '+defs[a.key].title));
        out.push(make('h3','Newest'),ul)}}
    return out}

  function build(){
    if(!box){
      box=make('dialog','','statsDialog');
      box.setAttribute('aria-label','Statistics');
      document.body.append(box)}
    const s=Stats.get();
    box.replaceChildren(make('h2','Statistics'));

    const none=s.played+s.captures+s.checks+s.castles+s.promotions+s.achievements===0;
    if(none)box.append(make('p','Play a game and your numbers will grow here.','statsHint'));

    box.append(
      ...section('Games',[['Played',s.played],['Wins',s.wins],['Losses',s.losses],['Draws',s.draws]]),
      ...section('Moves',[['Captures',s.captures],['Checks',s.checks],['Checkmates',s.mates],['Castles',s.castles],['Promotions',s.promotions]]),
      ...achievements(s));

    const close=make('button','Close','statsClose');
    close.type='button';close.onclick=()=>box.close();
    box.append(close)}

  function show(){
    try{
      build();
      if(!box.open)box.showModal();
      box.scrollTop=0}
    catch(e){console.error('StatsView failed',e)}}

  function close(){if(box&&box.open)box.close()}

  return{show,close}})();