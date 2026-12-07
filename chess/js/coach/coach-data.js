/*
  PROJECT: Chess: Learn While You Play
  FILE: js/coach/coach-data.js
  VERSION: 1.0.0
  PART: 1 of 1
  LOCATION: https://thebookkpr.github.io/games/chess/js/coach/coach-data.js
  ALSO LIVE: https://games-86ce.netlify.app/chess/js/coach/coach-data.js
  NOTES: Data only. General teaching tips (COACH_TIPS) for the Chess Coach,
         grouped by stage of the game. Unlike coach-messages.js, which holds
         the reply to a particular move, these are standing pieces of advice.
         Intended for a tips feature, such as a quiet hint when the player
         has not triggered a coach event for a while, or a daily tip on the
         main menu. Nothing reads this file yet.
         Structure:
           COACH_TIPS.phases  where each stage ends, counted in half-moves
                              (the same count as hist.length in app.js)
           COACH_TIPS.opening, .middlegame, .endgame, .safety
                              lists of [title, message] pairs, the same
                              shape as coach-messages.js
         Stage rules: opening up to the "opening" limit, middlegame up to the
         "middlegame" limit, endgame after that. The safety tips fit any stage.
         To add a tip: add one [title, message] pair to a list.
         Needs nothing from other files.
                  Load order: storage, notifications, achievements-data, achievements,
                     stats, engine, ai, guide, pieces-data, rules-data,
                     openings-data, tactics-data, openings, tactics,
                     recognition, lessons, coach-core, coach-messages,
                     coach-data, coach-events, coach-openings, coach-tactics,
                     app, offline.
  VERSION HISTORY:
    1.0.0  First release: 21 tips in four groups.
*/

/* ---------- Coach tips ---------- */
const COACH_TIPS={

  /* Stage limits, in half-moves */
  phases:{opening:20,middlegame:60},

  opening:[
    ['Fight for the Center','Pawns on e4 and d4 give your pieces room to move. Try to claim the center in your first few moves.'],
    ['Develop Your Pieces','Bring your knights and bishops into the game before you move the same piece twice.'],
    ['Castle Early','Castling tucks the king away and brings a rook into play. Aim to do it within the first ten moves.'],
    ['Knights First','Knights have fewer good squares than bishops, so they are usually developed first. Bishops follow.'],
    ['Hold the Queen Back','An early queen can be chased by minor pieces. Develop them first and bring her out later.'],
    ['Watch Your Opponent','After every move, ask what your opponent now threatens.']
  ],

  middlegame:[
    ['Improve Your Worst Piece','Find the piece doing the least and move it to a better square.'],
    ['Use Open Files','Rooks work best on columns with no pawns. Place them there.'],
    ['Look for Double Attacks','Knights, queens and even pawns can attack two things at once. Check for forks on every move.'],
    ['Protect What You Have','Before you move, check that each of your pieces is protected or not under attack.'],
    ['Trade When Ahead','When you are ahead in material, trading pieces makes your advantage count for more.'],
    ['Keep Your King Cover','After castling, keep the pawns in front of your king where they are.']
  ],

  endgame:[
    ['Wake Up Your King','With the queens gone, the king becomes a fighter. Bring it toward the center.'],
    ['Make a Passed Pawn','A pawn with no enemy pawn in its way can decide the game.'],
    ['Rooks Behind Pawns','Place a rook behind a passed pawn to support it as it advances.'],
    ['Count the Race','Before you push a pawn, count how many moves it needs and whether the enemy king can catch it.'],
    ['Beware Stalemate','If you are winning, make sure your opponent still has a legal move.']
  ],

  safety:[
    ['Check Before You Capture','Ask whether your capturing piece can be taken back.'],
    ['Is It Protected?','Before you move a piece to an attacked square, check that it is protected or that the trade is fair.'],
    ['Checks, Captures, Threats','Look at checks first, then captures, then threats, for both sides.'],
    ['Leave Your King Room','A flight square for your king protects you from a back-rank mate.']
  ]
};