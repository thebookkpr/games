/*
  PROJECT: Chess: Learn While You Play
  FILE: js/data/openings-data.js
  VERSION: 1.0.0
  PART: 1 of 1
  LOCATION: https://thebookkpr.github.io/games/chess/js/data/openings-data.js
  ALSO LIVE: https://games-86ce.netlify.app/chess/js/data/openings-data.js
  NOTES: Data only. The opening lines (OPENINGS) read by analysis/openings.js.
         Each entry:
           key    short id, unique
           name   display name shown by the coach
           idea   one sentence on what the opening aims for
           moves  the line in standard notation, one move per entry,
                  White's first: ['e4','e5','Nf3',...]
         Rules for the lines:
           - Write moves exactly as the game writes them (O-O for castling,
             exd5 for pawn captures). Leave out + and #, they are ignored.
           - The game must begin with the whole line to match.
           - If several lines match, the longest wins. A short line is a
             fallback that a longer line replaces as the game goes on.
           - Order in this list does not matter.
         To add an opening: add one entry. No other file needs to change.
         Needs nothing from other files.
                  Load order: storage, notifications, achievements-data, achievements,
                     stats, engine, ai, guide, pieces-data, rules-data,
                     openings-data, tactics-data, openings, tactics,
                     recognition, lessons, coach-core, coach-messages,
                     coach-data, coach-events, coach-openings, coach-tactics,
                     app, offline.
  VERSION HISTORY:
    1.0.0  First release: 15 openings, including the four in the spec
           (Italian Game, Ruy Lopez, French Defense, Sicilian Defense).
*/

/* ---------- Opening lines ---------- */
const OPENINGS=[

  /* First moves (fallbacks) */
  {key:'kings-pawn',name:"King's Pawn Opening",moves:['e4'],
   idea:'White claims the center and opens lines for the queen and a bishop.'},
  {key:'queens-pawn',name:"Queen's Pawn Opening",moves:['d4'],
   idea:'White claims the center with a pawn that the queen already protects.'},
  {key:'english',name:'English Opening',moves:['c4'],
   idea:'White fights for the center from the side by controlling the d5 square.'},

  /* After 1.e4 e5 */
  {key:'kings-pawn-game',name:"King's Pawn Game",moves:['e4','e5'],
   idea:'Both sides claim the center, and the position opens up quickly.'},
  {key:'italian',name:'Italian Game',moves:['e4','e5','Nf3','Nc6','Bc4'],
   idea:'It focuses on rapid development, with the bishop aiming at the weak f7 square.'},
  {key:'ruy-lopez',name:'Ruy Lopez',moves:['e4','e5','Nf3','Nc6','Bb5'],
   idea:'The bishop pressures the knight that defends the e5 pawn, a slow and lasting plan.'},
  {key:'scotch',name:'Scotch Game',moves:['e4','e5','Nf3','Nc6','d4'],
   idea:'White opens the center at once and tries to gain space and activity.'},
  {key:'petrov',name:'Petrov Defense',moves:['e4','e5','Nf3','Nf6'],
   idea:'Black copies the attack and strikes back at the e4 pawn instead of defending.'},
  {key:'kings-gambit',name:"King's Gambit",moves:['e4','e5','f4'],
   idea:'White offers a pawn to open the f-file and attack quickly.'},

  /* Replies to 1.e4 */
  {key:'sicilian',name:'Sicilian Defense',moves:['e4','c5'],
   idea:'Black fights for the center from the side, leading to sharp and unbalanced play.'},
  {key:'french',name:'French Defense',moves:['e4','e6'],
   idea:'Black builds a solid pawn chain and prepares to challenge the center with d5.'},
  {key:'caro-kann',name:'Caro-Kann Defense',moves:['e4','c6'],
   idea:'Black prepares d5 with a pawn that supports it, keeping a safe and solid position.'},
  {key:'scandinavian',name:'Scandinavian Defense',moves:['e4','d5'],
   idea:'Black challenges the e4 pawn immediately, though the queen may come out early.'},

  /* After 1.d4 */
  {key:'queens-gambit',name:"Queen's Gambit",moves:['d4','d5','c4'],
   idea:'White offers a pawn to pull Black\u2019s center pawn away and gain control of the center.'},
  {key:'london',name:'London System',moves:['d4','d5','Bf4'],
   idea:'White develops the bishop outside the pawn chain, then builds a simple, solid setup.'}
];