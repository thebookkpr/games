/*
  PROJECT: Chess: Learn While You Play
  FILE: js/data/tactics-data.js
  VERSION: 1.0.0
  PART: 1 of 1
  LOCATION: https://thebookkpr.github.io/games/chess/js/data/tactics-data.js
  ALSO LIVE: https://games-86ce.netlify.app/chess/js/data/tactics-data.js
  NOTES: Data only. The tactic explanations (TACTICS) read by
         analysis/tactics.js. One sentence per key, shown by the coach
         when that tactic appears on the board.
         Keys used by the detector:
           double-check, discovered, skewer, pin-absolute, pin-relative
         pin-absolute is used when the piece behind is the king.
         pin-relative is used when the piece behind is only more valuable.
         The fork has no entry on purpose. The detector writes a different
         sentence for a knight, a pawn and any other piece, and a single
         entry here would replace all three. Without an entry, those
         built-in sentences are used.
         Not to be confused with TACTIC (no S) in pieces-data.js, which holds
         the one tactic lesson shown on each piece's guide page.
         Without this file, analysis/tactics.js uses the same text built in,
         so the game works either way.
         Needs nothing from other files.
                  Load order: storage, notifications, achievements-data, achievements,
                     stats, engine, ai, guide, pieces-data, rules-data,
                     openings-data, tactics-data, openings, tactics,
                     recognition, lessons, coach-core, coach-messages,
                     coach-data, coach-events, coach-openings, coach-tactics,
                     app, offline.
  VERSION HISTORY:
    1.0.0  First release: five tactic texts (fork left to the detector).
*/

/* ---------- Tactic explanations ---------- */
const TACTICS={
  'double-check':'Two pieces give check at once. The king must move, because one move cannot block or capture both attackers.',
  'discovered':'Moving one piece uncovered an attack from another. The opponent now faces two threats at once.',
  'skewer':'The valuable piece in front must move, and then the piece behind it can be captured.',
  'pin-absolute':'The pinned piece cannot legally move, because it shields the king.',
  'pin-relative':'The pinned piece should stay put, or the more valuable piece behind it is lost.'
};