/*
  PROJECT: Chess: Learn While You Play
  FILE: js/analysis/lessons.js
  VERSION: 1.1.0
  PART: 1 of 1
  LOCATION: https://thebookkpr.github.io/games/chess/js/analysis/lessons.js
  ALSO LIVE: https://games-gules-three.vercel.app/chess/js/analysis/lessons.js
  NOTES: Turns a finished game into lessons for the end-of-game summary.
         Each lesson links to a guide page, so the player can go straight
         from "what happened" to "how it works".
         Calls:
           Lessons.review(ctx)  -> list of up to 4 lessons, best first
           Lessons.best(ctx)    -> the single best lesson, or null
           Lessons.open(lesson) -> show that lesson's guide page
         ctx (all parts optional):
           summary  Recognition.summary()
           hist     the move history array from app.js
           end      how the game ended: 'mate', 'stalemate', 'fifty',
                    'insufficient', or null if it is still going
           result   'w', 'b' or 'draw'
           cpu      the computer's colour: 'w', 'b' or null (two players)
         A lesson: {key, title, msg, guide:{tab, id}}
           tab 'pieces' with id P N B R Q K, or tab 'rules' with id basics,
           check, checkmate, queenmate, castling, promotion, enpassant,
           draw, stalemate, opening, endgames (the keys in rules-data.js).
         A checkmate lesson opens 'queenmate' if the last piece moved (or
         promoted to) was a queen, otherwise 'checkmate'.
         Priority: how the game ended, tactics against the player, the
         player's own tactics, the opening played, then habits (no castling,
         early queen). A centre-control lesson fills in if nothing else
         applies. Each lesson appears once.
         Recognition counts half-moves. Lesson text shows the move number.
         Needs when called: nothing for review() and best().
                            open() needs gTab, gPiece, gRule, renderGuide,
                            setGuideOpen, guidePanel (app.js, guide.js).
         Load order: storage, notifications, achievements-data, achievements,
                     stats, engine, ai, guide, pieces-data, rules-data,
                     openings-data, tactics-data, openings, tactics,
                     recognition, lessons, summary, coach-core,
                     coach-messages, coach-data, coach-events,
                     coach-openings, coach-tactics, app, offline.
  VERSION HISTORY:
    1.0.0  First release: review, best, open.
    1.0.1  Tactic lessons show the full move number, not the half-move
           count. Header updated.
    1.1.0  A queen checkmate links to the Queen Mate page.
*/

/* ---------- Lessons ---------- */
const Lessons=(()=>{
  const L=(key,title,msg,tab,id)=>({key,title,msg,guide:{tab,id}});

  /* Where each tactic is taught in the guide. */
  const TACTIC_GUIDE={fork:['pieces','N'],pin:['pieces','B'],skewer:['pieces','R'],
    discovered:['rules','check'],'double-check':['rules','check']};

  function tacticLesson(t,by){
    const g=TACTIC_GUIDE[t.key]||['rules','check'];
    const n=Math.ceil(t.move/2);
    return by==='cpu'
      ?L('tactic-cpu-'+t.key,'Learn from the '+t.name,`Your opponent used a ${t.name.toLowerCase()} on move ${n}. Before each move, ask which of your pieces could be attacked at once.`,g[0],g[1])
      :L('tactic-you-'+t.key,'Your '+t.name,`You played a ${t.name.toLowerCase()} on move ${n}. Spotting these patterns is how games are won.`,g[0],g[1])}

  /* [1.1.0] Which checkmate page fits the final move? */
  function matePage(hist){
    const h=hist[hist.length-1];
    return h&&(h.m.p||h.s.b[h.m.f][1])==='Q'?'queenmate':'checkmate'}

  /* Lessons for the game, best first. */
  function review(ctx){
    const c=ctx||{},s=c.summary||{opening:null,tactics:[]},hist=c.hist||[];
    const end=c.end||null,result=c.result||null,cpu=c.cpu||null;
    const mine=cpu==='w'?['b']:cpu==='b'?['w']:['w','b'];
    const out=[],add=l=>{if(!out.some(o=>o.key===l.key))out.push(l)};

    /* How it ended */
    if(end==='mate'){
      if(cpu&&result&&!mine.includes(result))
        add(L('mate-loss','Learn from the Mate','Look back for the moment your king lost its escape squares. A pawn move in front of the king often gives it room.','rules',matePage(hist)));
      else add(L('mate-win','Checkmate','The king was attacked with no escape. Replay the game: which pieces worked together to trap it?','rules',matePage(hist)))}
    else if(end==='stalemate')
      add(L('stalemate','Stalemate','The player to move had no legal move but was not in check, so nobody won. Before each move ask: does my opponent still have a legal move?','rules','stalemate'));
    else if(end==='fifty'||end==='insufficient')
      add(L('draw','A Draw','Neither side could make progress. Knowing how draws happen helps you avoid them when winning and find them when losing.','rules','draw'));

    /* Tactics: the opponent's first, then the player's own */
    const seen=new Set(),tac=s.tactics||[];
    for(const by of['cpu','human'])
      for(const t of tac){
        if(t.by!==by||seen.has(by+t.key))continue;
        if(!cpu&&by==='cpu')continue;
        seen.add(by+t.key);add(tacticLesson(t,by))}

    /* Opening */
    if(s.opening)add(L('opening','The '+s.opening.name,`You played the ${s.opening.name}. ${s.opening.idea}`,'rules','opening'));

    /* Habits */
    if(hist.length>=20&&!hist.some(h=>h.m.ca&&mine.includes(h.s.t)))
      add(L('no-castle','Castle Earlier','The king never castled. Castling tucks it away and brings a rook into play, ideally within the first ten moves.','rules','castling'));
    if(hist.slice(0,14).some(h=>mine.includes(h.s.t)&&h.s.b[h.m.f][1]==='Q'))
      add(L('early-queen','Hold the Queen Back','The queen came out early. Enemy pieces can chase her and gain time. Develop knights and bishops first.','pieces','Q'));

    /* Fallback */
    if(!out.length)add(L('center','Center Control','Pawns and pieces in the center reach more squares. Try e4 or d4 on your first move next game.','rules','opening'));
    return out.slice(0,4)}

  const best=ctx=>review(ctx)[0]||null;

  /* Show a lesson's page in the guide panel. */
  function open(l){
    if(!l||!l.guide)return;
    gTab=l.guide.tab;
    if(gTab==='pieces')gPiece=l.guide.id;else gRule=l.guide.id;
    renderGuide();setGuideOpen(true);guidePanel.scrollTop=0}

  return{review,best,open}})();