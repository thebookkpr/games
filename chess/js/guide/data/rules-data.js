/*
  PROJECT: Chess: Learn While You Play
  FILE: js/guide/data/rules-data.js
  VERSION: 1.3.0
  PART: 1 of 1
  LOCATION: https://thebookkpr.github.io/games/chess/js/guide/data/rules-data.js
  ALSO LIVE: https://games-gules-three.vercel.app/chess/js/guide/data/rules-data.js
  NOTES: Data only. Rule lessons (RULE_DEFS) and the finished page list (RULES).
         RULES is built at load time using ruleHTML() and si() from guide.js
         and start() from engine.js, so this file must load after both.
         Rule keys used by analysis/lessons.js to link to a page:
           basics, check, checkmate, queenmate, castling, promotion,
           enpassant, draw, stalemate, opening, endgames
         Do not rename these keys without updating lessons.js.
         Load order: storage, notifications, achievements-data, achievements,
                     stats, engine, ai, guide, pieces-data, rules-data,
                     openings-data, tactics-data, openings, tactics,
                     recognition, lessons, summary, coach-core,
                     coach-messages, coach-data, coach-events,
                     coach-openings, coach-tactics, app, offline.
  VERSION HISTORY:
    1.0.0  First release as a website.
    1.1.0  Moved to js/guide/data/. Header updated. No content changes.
    1.2.0  Added a queen checkmate example.
    1.3.0  Queen example moved to its own Queen Mate page.
*/

/* ---------- Rule lessons ---------- */
const RULE_DEFS=[
{k:'check',name:'Check',
 def:'A king is in check when an enemy piece attacks it. You must fix this immediately: move the king to a safe square, block the attack, or capture the attacking piece.',
 pos:{e8:'bK',e1:'wR',h1:'wK'},marks:{e8:'chk',e1:'hl'},
 cap:'The white rook attacks the black king along the open e-file. That is check.',
 mistakes:['Trying to block a knight check. Knights jump, so only moving the king or capturing the knight works.','Moving the king onto another attacked square.','Forgetting that a piece shielding your king cannot step away.'],
 advice:['Before every move, scan for enemy checks.','Capturing the attacker is often best. Blocking can cost you the blocking piece.']},
{k:'checkmate',name:'Checkmate',
 def:'Checkmate is a check with no escape. The game ends at once and the side that is checkmated loses.',
 pos:{g8:'bK',f7:'bP',g7:'bP',h7:'bP',d8:'wR',g1:'wK'},marks:{g8:'chk',d8:'hl'},
 cap:'Back-rank mate: the rook checks along the top row and the king is boxed in by its own pawns.',
 mistakes:['Giving checks with no plan and letting the king escape.','Leaving your own king with no flight square.','Missing a mate in one for yourself or your opponent.'],
 advice:['Give your king room by moving a pawn in front of it.','Look at checks first, then captures, then threats.']},
{k:'queenmate',name:'Queen Mate',
 def:'The queen can checkmate with help. In this pattern she checks from right beside the king, and a friendly piece protects her.',
 pos:{e8:'bK',e7:'wQ',e6:'wK'},marks:{e8:'chk',e7:'hl'},
 cap:'The queen checks and covers the escape squares. Her own king protects her, so she cannot be captured.',
 mistakes:['Placing the queen beside the enemy king with nothing protecting her.','Taking every square away without giving check, which is stalemate.'],
 advice:['Bring a helper close before the final queen move.','Before you move, check whether the king can capture her or step away.']},
{k:'castling',name:'Castling',
 def:'The king moves two squares toward a rook, and that rook jumps over to the square beside the king. It is allowed only if neither piece has moved, nothing stands between them, the king is not in check, and it does not pass through or land on an attacked square.',
 pos:{e1:'wK',h1:'wR',e8:'bK'},marks:{g1:'mv',f1:'mv'},
 cap:'Castling kingside: the king goes to g1 and the rook to f1.',
 mistakes:['Moving the king or rook early and losing the right to castle.','Trying to castle through an attacked square.','Castling and then pushing the pawns in front of the king.'],
 advice:['Castle within the first ten moves.','Castling kingside is quicker. Castling queenside puts the rook in the center sooner.']},
{k:'promotion',name:'Promotion',
 def:'When a pawn reaches the far end of the board it must become a queen, rook, bishop or knight of its own color.',
 pos:{e7:'wP',h1:'wK',a8:'bK'},marks:{e8:'mv'},
 cap:'The pawn on e7 steps to e8 and becomes a new piece, usually a queen.',
 mistakes:['Pushing the pawn without check