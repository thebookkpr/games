/*
  PROJECT: Chess: Learn While You Play
  FILE: js/achievements/achievements-data.js
  VERSION: 1.0.0
  PART: 1 of 1
  LOCATION: https://thebookkpr.github.io/games/chess/js/achievements/achievements-data.js
  ALSO LIVE: https://games-86ce.netlify.app/chess/js/achievements/achievements-data.js
  NOTES: Data only. The achievement definitions (ACHIEVEMENTS), moved out of
         coach.js where they were called ACH.
         Read by achievements.js when a move is checked.
         Each entry:
           icon   the symbol shown on the toast
           title  the toast heading
           msg    the toast text
           coach  [title, message] shown in the Chess Coach panel
         The key names (capture, check, castle, center, knight, promo, mate)
         must match the names used in achievements.js detect().
         To add an achievement: add an entry here, then add its test to
         detect() in achievements.js.
         Needs nothing from other files.
                  Load order: storage, notifications, achievements-data, achievements,
                     stats, engine, ai, guide, pieces-data, rules-data,
                     openings-data, tactics-data, openings, tactics,
                     recognition, lessons, coach-core, coach-messages,
                     coach-data, coach-events, coach-openings, coach-tactics,
                     app, offline.
  VERSION HISTORY:
    1.0.0  First release: the seven achievements from coach.js ACH.
*/

/* ---------- Achievement definitions ---------- */
const ACHIEVEMENTS={
 capture:{icon:'\u2694',title:'First Capture',msg:'You won material for the first time.',coach:['Winning Material','Every capture changes the balance of the game. Pawn 1, knight 3, bishop 3, rook 5, queen 9. Before capturing, check whether your piece can be recaptured.']},
 check:{icon:'\uD83C\uDFC6',title:'First Check',msg:'The enemy king is under attack.',coach:['Check','A check forces a reply: move, block, or capture. Use checks with a purpose, because a check that gains nothing can waste time.']},
 castle:{icon:'\uD83C\uDFF0',title:'Castled',msg:'Your king is safe and your rook is active.',coach:['Castling','Castling is one of the most important defensive ideas in chess. Keep the pawns in front of your king in place.']},
 center:{icon:'\uD83C\uDFAF',title:'Center Control',msg:'You occupy an important central square.',coach:['Center Control','Pieces in or near the center reach more squares. Pawns on d4, e4, d5 and e5 claim it, and your pieces then support them.']},
 knight:{icon:'\u265E',title:'Knight Developed',msg:'A knight enters the game.',coach:['Knight Development','Knights are usually developed early, because their best squares are toward the center. Bishops follow.']},
 promo:{icon:'\uD83D\uDC51',title:'Promotion',msg:'A pawn completed its journey.',coach:['Promotion','A pawn that completes the journey becomes a new piece. A queen is usually best, but a knight can sometimes win material with a fork.']},
 mate:{icon:'\u265A',title:'Checkmate',msg:'You trapped the enemy king.',coach:['Checkmate','The king is attacked and cannot escape. Look back over the game: which pieces worked together to trap it?']}
};