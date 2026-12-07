/*
  PROJECT: Chess: Learn While You Play
  FILE: js/systems/notifications.js
  VERSION: 1.0.0
  PART: 1 of 1
  LOCATION: https://thebookkpr.github.io/games/chess/js/systems/notifications.js
  ALSO LIVE: https://games-86ce.netlify.app/chess/js/systems/notifications.js
  NOTES: The single visual messaging system. Coach and achievements send
         messages here and never build page elements themselves:
           Coach / Achievements  ->  Notify  ->  page
         Calls:
           Notify.toast({icon,title,msg})   achievement toast
           Notify.alert({icon,title,msg})   system alert (same toast box)
           Notify.coach(title,msg)          update the Chess Coach panel
           Notify.clear()                   remove every toast and the queue
         Toasts show 3 at a time for 5 seconds each. Extra toasts wait in a
         queue and appear as space opens, so none are lost or cut off.
         Toasts are dropped while the game screen is hidden.
         Text is inserted as plain text, never as HTML.
         Page elements used: #toasts, #gameScreen, #coach, #coachTitle, #coachMsg.
         Needs nothing from other files at load time.
                  Load order: storage, notifications, achievements-data, achievements,
                     stats, engine, ai, guide, pieces-data, rules-data,
                     openings-data, tactics-data, openings, tactics,
                     recognition, lessons, coach-core, coach-messages,
                     coach-data, coach-events, coach-openings, coach-tactics,
                     app, offline.
  VERSION HISTORY:
    1.0.0  First release: toast queue, alerts, coach panel updates, clear.
*/

/* ---------- Notifications ---------- */
const Notify=(()=>{
  const MAX_VISIBLE=3,SHOW_MS=5000,queue=[];
  let visible=0;
  const el=id=>document.getElementById(id);

  /* Build one toast element from plain text (no innerHTML). */
  function build(n,kind){
    const t=document.createElement('div');
    t.className='toast '+kind;
    const ic=document.createElement('span');
    ic.className='ti';ic.textContent=n.icon||'';
    const body=document.createElement('div');
    const b=document.createElement('b');b.textContent=n.title||'';
    const m=document.createElement('div');m.textContent=n.msg||'';
    body.append(b,m);t.append(ic,body);
    return t}

  /* Show queued toasts while there is room. */
  function drain(){
    const box=el('toasts');
    if(!box)return;
    while(visible<MAX_VISIBLE&&queue.length){
      const item=queue.shift(),t=build(item.n,item.kind);
      box.append(t);visible++;
      setTimeout(()=>{t.remove();visible=Math.max(0,visible-1);drain()},SHOW_MS)}}

  /* Add a toast. Returns false when the game screen is not showing. */
  function push(n,kind){
    const gs=el('gameScreen');
    if(!gs||gs.hidden)return false;
    queue.push({n,kind});
    drain();
    return true}

  const toast=n=>push(n,'achievement');
  const alert=n=>push(n,'system');

  /* Update the Chess Coach panel and replay its pulse. */
  function coach(title,msg){
    const t=el('coachTitle'),m=el('coachMsg'),c=el('coach');
    if(!t||!m||!c)return;
    t.textContent=title;m.textContent=msg;
    c.classList.remove('pulse');void c.offsetWidth;c.classList.add('pulse')}

  /* Remove everything: visible toasts and the waiting queue. */
  function clear(){
    queue.length=0;
    const box=el('toasts');
    if(box)box.replaceChildren();
    visible=0}

  return{toast,alert,coach,clear}})();