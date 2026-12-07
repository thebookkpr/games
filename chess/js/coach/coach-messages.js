/*
  PROJECT: Chess: Learn While You Play
  FILE: js/coach/coach-messages.js
  VERSION: 1.0.0
  PART: 1 of 1
  LOCATION: https://thebookkpr.github.io/games/chess/js/coach/coach-messages.js
  ALSO LIVE: https://games-86ce.netlify.app/chess/js/coach/coach-messages.js
  NOTES: Data only. All Chess Coach wording in one place (CoachMessages),
         moved out of coach.js. Each entry is either:
           [title, message]            fixed text, or
           function(args) -> [title, message]   text with a detail filled in
         Used by coach-core.js (welcome, undone) and coach-events.js (the rest).
         The functions take plain values and use nothing else, so this file
         needs nothing from other files and can be translated on its own.
         To change what the coach says, edit the text here.
                  Load order: storage, notifications, achievements-data, achievements,
                     stats, engine, ai, guide, pieces-data, rules-data,
                     openings-data, tactics-data, openings, tactics,
                     recognition, lessons, coach-core, coach-messages,
                     coach-data, coach-events, coach-openings, coach-tactics,
                     app, offline.
  VERSION HISTORY:
    1.0.0  First release: all coach text from coach.js onMove, welcome, undo.
*/

/* ---------- Coach messages ---------- */
const CoachMessages={

  /* General */
  welcome:['Welcome','Tap any piece to see its lesson. As you play, I will point out useful ideas the moment they come up.'],
  undone:['Move undone','Try a different idea. Ask what your opponent threatens before you choose.'],

  /* Checkmate: who = 'both' (two players), 'human', or 'cpu' */
  mate:(who,winner,loser)=>
    who==='human'?['Checkmate','You trapped the enemy king. It is attacked and has no escape. Well played.']:
    who==='cpu'?['Checkmate','The computer trapped your king. Look back: where could the king have found safety, or a piece blocked the attack?']:
    ['Checkmate',`${winner} wins. The ${loser.toLowerCase()} king is attacked and has no escape.`],

  /* Promotion: pieceName is the new piece, such as 'queen' */
  promotion:pieceName=>['Promotion',`A pawn reached the far row and became a ${pieceName}.`],

  /* Castling */
  castle:['King Safety','Castling protects the king and activates a rook.'],

  /* Check: who = 'both', 'human', or 'cpu' */
  check:(who,loser)=>{
    const tail='It must move, block, or capture the checking piece.';
    return who==='human'?['Check',`The enemy king is under attack. ${tail}`]:
           who==='cpu'?['Check','Your king is under attack. Move it, block the attack, or capture the checking piece.']:
           ['Check',`The ${loser.toLowerCase()} king is under attack. ${tail}`]},

  /* Capture: pieceName and points of the captured piece; exposed = capturer can be taken for free */
  capture:(pieceName,points,exposed)=>['Capture',
    `A ${pieceName} worth ${points} point${points===1?'':'s'} was captured. Remember: pawn 1, knight and bishop 3, rook 5, queen 9.`+
    (exposed?' The capturing piece is now attacked and unprotected.':'')],

  /* Human player's quiet moves */
  earlyQueen:['Early Queen','The queen is powerful but valuable. Out early, she can be chased by minor pieces. Bring your knights and bishops out first.'],
  centerPawn:['Center Control','The center gives your pieces more freedom and influence.'],
  strongKnight:['Strong Knight','Knights are strongest near the center, where they reach the most squares.'],
  bishopDev:['Bishop Development','Bringing pieces into the game improves coordination. Look for the open diagonals your bishop now eyes.']
};