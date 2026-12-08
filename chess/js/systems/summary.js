/*
  PROJECT: Chess: Learn While You Play
  FILE: js/systems/summary.js
  VERSION: 1.0.0
  PART: 1 of 1
  LOCATION: https://thebookkpr.github.io/games/chess/js/systems/summary.js
  ALSO LIVE: https://games-gules-three.vercel.app/chess/js/systems/summary.js
  NOTES: End-of-game summary: result, reason, this game's numbers, new
         achievements and up to 3 lessons. Builds its own <dialog>.
         Calls:
           Summary.show({result,cpu,end,hist})  safe on every redraw
             result 'w','b','draw'; cpu 'w','b' or null
             end 'mate','stalemate','fifty','insufficient'
           Summary.close()    hide it and allow it to show again (undo)
           Summary.newGame()  close and clear this game's achievements
         Does nothing while the game screen is hidden.
         Needs when called: Lessons, Recognition, ACHIEVEMENTS, #newGame.
         Load after lessons.js and before app.js.
  VERSION HISTORY:
    1.0.0  First release.
*/

/* ---------- End-of-game summary ---------- */
const Summary=(()=>{
  const DELAY=700;
  let box=null,shown=false,timer=null,earned=[];

  document.addEventListener('chess:achievement',e=>earned.push(e.detail.key));

  const make=(tag,text,cls)=>{
    const e=document.createElement(tag);
    if(text)e.textContent=text;
    if(cls)e.className=cls;
    return e};

  const button=(label,fn)=>{
    const b=make('button',label);
    b.type='button';b.onclick=fn;
    return b};

  const hide=()=>{if(box&&box.open)box.close()};

  function title(result,cpu){
    if(result==='draw')return'Draw';
    if(cpu)return result===cpu?'Good Game':'Victory';
    return(result==='w'?'White':'Black')+' Wins'}

  const REASONS={
    mate:'Checkmate.',
    stalemate:'Stalemate: no legal move, and the king is not in check.',
    fifty:'The 50-move rule.',
    insufficient:'Neither side has enough material to mate.'};

  /* Numbers for this game only, human players' moves only. */
  function numbers(hist,cpu){
    const mine=hist.filter(h=>h.s.t!==cpu);
    return[
      ['Moves',mine.length],
      ['Captures',mine.filter(h=>h.m.x).length],
      ['Checks',mine.filter(h=>/[+#]$/.test(h.t)).length],
      ['Castled',mine.some(h=>h.m.ca)?'Yes':'No']]}

  function build(ctx){
    if(!box){
      box=make('dialog','','summaryDialog');
      box.setAttribute('aria-label','Game summary');
      document.body.append(box)}
    box.replaceChildren(
      make('h2',title(ctx.result,ctx.cpu)),
      make('p',REASONS[ctx.end]||''));

    const stats=make('dl','','sumStats');
    for(const[k,v]of numbers(ctx.hist,ctx.cpu)){
      const row=make('div');
      row.append(make('dt',k),make('dd',String(v)));
      stats.append(row)}
    box.append(stats);

    const defs=typeof ACHIEVEMENTS!=='undefined'?ACHIEVEMENTS:{};
    const got=earned.filter(k=>defs[k]);
    if(got.length){
      const ul=make('ul','','sumList');
      for(const k of got)ul.append(make('li',defs[k].icon+' '+defs[k].title));
      box.append(make('h3','New achievements'),ul)}

    const lessons=Lessons.review({
      ...ctx,summary:Recognition.summary()}).slice(0,3);
    box.append(make('h3','What to learn'));
    for(const l of lessons){
      const card=make('div','','sumLesson');
      card.append(
        make('b',l.title),
        make('p',l.msg),
        button('Open guide',()=>{hide();Lessons.open(l)}));
      box.append(card)}

    const actions=make('div','','sumActions');
    actions.append(
      button('New Game',()=>{
        hide();document.getElementById('newGame').click()}),
      button('Review Board',hide));
    box.append(actions)}

  function show(ctx){
    const screen=document.getElementById('gameScreen');
    if(shown||!screen||screen.hidden)return;
    shown=true;
    timer=setTimeout(()=>{
      if(screen.hidden){shown=false;return}
      try{build(ctx);box.showModal();box.scrollTop=0}
      catch(e){console.error('Summary failed',e)}},DELAY)}

  function close(){
    clearTimeout(timer);
    shown=false;
    hide()}

  function newGame(){
    close();
    earned=[]}

  return{show,close,newGame}})();