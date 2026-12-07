/*
  PROJECT: Chess: Learn While You Play
  FILE: js/coach/coach-events.js
  VERSION: 1.0.0
  PART: 1 of 1
  LOCATION: https://thebookkpr.github.io/games/chess/js/coach/coach-events.js
  ALSO LIVE: https://games-86ce.netlify.app/chess/js/coach/coach-events.js
  NOTES: The basic coach events: checkmate, promotion, castling, check,
         captures, and the quiet moves of a human player (early queen,
         center pawn, knight to the center, bishop development).
         Each event is registered with Coach.register() as its own named
         handler. A handler receives the move context from coach-core.js and
         returns [title, message], or null if it has nothing to say.
         Registration order below is priority order, the same order the old
         onMove() in coach.js used. Achievements are always checked first.
         All wording lives in coach-messages.js.
         Needs at load time: Coach (coach-core.js).
         Needs when called: CoachMessages (coach-messages.js),
                            NAMES, V, opp, attacked (engine.js).
                  Load order: storage, notifications, achievements-data, achievements,
                     stats, engine, ai, guide, pieces-data, rules-data,
                     openings-data, tactics-data, openings, tactics,
                     recognition, lessons, coach-core, coach-messages,
                     coach-data, coach-events, coach-openings, coach-tactics,
                     app, offline.
  VERSION HISTORY:
    1.0.0  First release: the seven event rules moved out of coach.js onMove.
*/

/* ---------- Coach events ---------- */
(()=>{
  const CENTER=[27,28,35,36];
  const mid=sq=>{const r=sq>>3,c=sq&7;return r>=2&&r<=5&&c>=2&&c<=5};

  /* 'both' = two human players, 'human' = you moved, 'cpu' = the computer moved */
  const who=c=>c.cpu===null?'both':c.human?'human':'cpu';

  /* ----- Moves that matter to everyone ----- */
  Coach.register('mate',c=>
    c.mate?CoachMessages.mate(who(c),c.name(c.mover),c.name(opp(c.mover))):null);

  Coach.register('promotion',c=>
    c.m.p?CoachMessages.promotion(NAMES[c.m.p]):null);

  Coach.register('castle',c=>
    c.m.ca?CoachMessages.castle:null);

  Coach.register('check',c=>
    c.chk?CoachMessages.check(who(c),c.name(opp(c.mover))):null);

  Coach.register('capture',c=>{
    if(!c.m.x)return null;
    const piece=c.m.e?'P':c.before.b[c.m.t][1],pts=V[piece]/100;
    const exposed=attacked(c.after.b,c.m.t,opp(c.mover))&&!attacked(c.after.b,c.m.t,c.mover);
    return CoachMessages.capture(NAMES[piece],pts,exposed)});

  /* ----- Quiet moves: only for a human player's moves ----- */
  Coach.register('early-queen',c=>
    c.human&&c.piece==='Q'&&[59,3].includes(c.m.f)&&c.moveCount<=10?CoachMessages.earlyQueen:null);

  Coach.register('center-pawn',c=>
    c.human&&c.piece==='P'&&CENTER.includes(c.m.t)?CoachMessages.centerPawn:null);

  Coach.register('strong-knight',c=>
    c.human&&c.piece==='N'&&mid(c.m.t)&&!mid(c.m.f)?CoachMessages.strongKnight:null);

  Coach.register('bishop-development',c=>
    c.human&&c.piece==='B'&&[58,61,2,5].includes(c.m.f)?CoachMessages.bishopDev:null);
})();