/*
  PROJECT: Chess: Learn While You Play
  FILE: js/analysis/tactics.js
  VERSION: 1.0.1
  PART: 1 of 1
  LOCATION: https://thebookkpr.github.io/games/chess/js/analysis/tactics.js
  ALSO LIVE: https://games-86ce.netlify.app/chess/js/analysis/tactics.js
  NOTES: Tactical recognition. Looks at the move just played and reports
         the tactic it created: fork, pin, skewer, discovered attack, or
         double check.
         Calls:
           Tactics.detect(h, after) -> {key, name, idea} or null
                                       the most important tactic found
           Tactics.all(h, after)    -> list of every tactic found
             h      the move history entry {s,m,t} just played
             after  the position after the move (cur in app.js)
             key    'double-check', 'discovered', 'fork', 'skewer' or 'pin'
         Order of importance: double check, discovered attack, fork,
         skewer, pin.
         How each is found (simple value rules, built for teaching):
           Fork        the moved piece attacks two or more targets worth
                       attacking, and it cannot just be captured for free.
           Pin         the moved bishop, rook or queen attacks an enemy piece
                       with a more valuable one, or the king, directly behind it.
           Skewer      the same line, but the front piece is worth more than
                       the one behind it.
           Discovered  moving a piece opened a line for another of your
                       bishops, rooks or queens onto a valuable target.
           Double      two of your pieces attack the king at the same time.
         A target is worth attacking if it is the king, is worth more than
         the attacker, or is unprotected. Pawns do not count as targets for
         discovered attacks.
         Idea text can be replaced by a TACTICS object (tactics-data.js, to be
         written): one sentence per key. The keys are 'double-check',
         'discovered', 'fork', 'skewer', 'pin-absolute' and 'pin-relative'.
         Without it, the built-in text below is used.
         Needs when called: engine.js constants and functions
           (V, NAMES, opp, ok, ND, KD, DD, OD).
                  Load order: storage, notifications, achievements-data, achievements,
                     stats, engine, ai, guide, pieces-data, rules-data,
                     openings-data, tactics-data, openings, tactics,
                     recognition, lessons, coach-core, coach-messages,
                     coach-data, coach-events, coach-openings, coach-tactics,
                     app, offline.
  VERSION HISTORY:
    1.0.0  First release: five detectors, detect and all.
    1.0.1  Pin text split into pin-absolute (king behind) and pin-relative.
*/

/* ---------- Tactical recognition ---------- */
const Tactics=(()=>{
  const val=p=>p[1]==='K'?20000:V[p[1]];
  const cap=s=>s[0].toUpperCase()+s.slice(1);
  const say=(k,fallback)=>(typeof TACTICS!=='undefined'&&TACTICS[k])||fallback;

  /* Squares a piece attacks (the first piece on each line is included). */
  function reach(b,sq){
    const p=b[sq],k=p[1],r=sq>>3,c=sq&7,out=[];
    if(k==='P'){
      const d=p[0]==='w'?-1:1;
      for(const dc of[-1,1])if(ok(r+d,c+dc))out.push((r+d)*8+c+dc)}
    else if(k==='N'||k==='K'){
      for(const[dr,dc]of k==='N'?ND:KD)if(ok(r+dr,c+dc))out.push((r+dr)*8+c+dc)}
    else for(const dd of k==='B'?[DD]:k==='R'?[OD]:[DD,OD])for(const[dr,dc]of dd){
      let rr=r+dr,cc=c+dc;
      while(ok(rr,cc)){const t=rr*8+cc;out.push(t);if(b[t])break;rr+=dr;cc+=dc}}
    return out}

  /* Squares of every piece of colour "by" that attacks sq. */
  function attackers(b,sq,by){
    const out=[];
    for(let i=0;i<64;i++)if(b[i]&&b[i][0]===by&&reach(b,i).includes(sq))out.push(i);
    return out}

  /* Is the piece on sq safe from being won for free? */
  function safe(b,sq,owner){
    const foes=attackers(b,sq,opp(owner));
    if(!foes.length)return true;
    if(!attackers(b,sq,owner).length)return false;
    return Math.min(...foes.map(i=>val(b[i])))>=val(b[sq])}

  /* Is the enemy piece on t worth attacking with a piece worth aval? */
  const worth=(b,t,aval)=>b[t][1]==='K'||val(b[t])>aval||!attackers(b,t,b[t][0]).length;

  /* ----- Double check ----- */
  function doubleCheck(h,after){
    const b=after.b,ksq=b.indexOf(after.t+'K');
    if(ksq<0||attackers(b,ksq,h.s.t).length<2)return null;
    return{key:'double-check',name:'Double Check',
      idea:say('double-check','Two pieces give check at once. The king must move, because one move cannot block or capture both attackers.')}}

  /* ----- Discovered attack ----- */
  function discovered(h,after){
    const m=h.m;
    if(m.ca)return null;
    const bb=h.s.b,ab=after.b,me=bb[m.f][0];
    for(let i=0;i<64;i++){
      const p=ab[i];
      if(i===m.t||!p||p[0]!==me||!'BRQ'.includes(p[1])||bb[i]!==p)continue;
      const was=new Set(reach(bb,i));
      if(!was.has(m.f))continue;
      for(const t of reach(ab,i)){
        const q=ab[t];
        if(!q||q[0]===me||was.has(t)||(q[1]!=='K'&&V[q[1]]<300))continue;
        if(worth(ab,t,val(p)))return{key:'discovered',name:'Discovered Attack',
          idea:say('discovered','Moving one piece uncovered an attack from another. The opponent now faces two threats at once.')}}}
    return null}

  /* ----- Fork ----- */
  function fork(h,after){
    const b=after.b,to=h.m.t,p=b[to],k=p[1];
    if(k==='K')return null;
    const targets=reach(b,to).filter(t=>b[t]&&b[t][0]!==p[0]&&worth(b,t,val(p)));
    if(targets.length<2||!safe(b,to,p[0]))return null;
    const text=k==='N'?'The knight attacks two valuable targets at once. Knights jump, so a fork is hard to block.':
      k==='P'?'The pawn attacks two pieces at once. Pawns are worth the least, so the attacked pieces must run.':
      'This piece attacks two valuable targets at once. The opponent can save only one.';
    return{key:'fork',name:cap(NAMES[k])+' Fork',idea:say('fork',text)}}

  /* ----- Pin and skewer ----- */
  function lines(h,after){
    const b=after.b,to=h.m.t,p=b[to],k=p[1],me=p[0],out=[];
    if(!'BRQ'.includes(k)||!safe(b,to,me))return out;
    for(const dd of k==='B'?[DD]:k==='R'?[OD]:[DD,OD])for(const[dr,dc]of dd){
      let rr=(to>>3)+dr,cc=(to&7)+dc,front=-1;
      while(ok(rr,cc)){
        const t=rr*8+cc,q=b[t];
        if(q){
          if(q[0]===me)break;
          if(front<0)front=t;
          else{
            const A=b[front];
            if(A[1]!=='K'&&(q[1]==='K'||val(q)>val(A)))
              out.push({key:'pin',name:'Pin',idea:q[1]==='K'
                ?say('pin-absolute','The pinned piece cannot legally move, because it shields the king.')
                :say('pin-relative','The pinned piece should stay put, or the more valuable piece behind it is lost.')});
            else if(val(A)>val(q))
              out.push({key:'skewer',name:'Skewer',idea:say('skewer','The valuable piece in front must move, and then the piece behind it can be captured.')});
            break}}
        rr+=dr;cc+=dc}}
    return out}

  /* Every tactic found, most important first. */
  function all(h,after){
    if(!h||!after)return[];
    const out=[];
    for(const f of[doubleCheck,discovered,fork,lines]){
      const r=f(h,after);
      if(Array.isArray(r))out.push(...r);else if(r)out.push(r)}
    return out}

  const detect=(h,after)=>all(h,after)[0]||null;

  return{detect,all}})();