// ---------------------------------------------------------------------------
// boot.js: wonders data, grid, dialog, and the shared animation loop.
// ---------------------------------------------------------------------------
const WONDERS=[
 {id:'great-pyramid',alt:'Painting: a camel caravan crosses the sand below the three pyramids of Giza and the Sphinx, while palms sway at the edge.',k:'pyramid',seed:11,name:'Great Pyramid of Giza',place:'Giza, Egypt',date:'c. 2560 BC',ht:'146 m when finished, about 139 m today',fate:'Still standing, the last of the seven',
  text:'Raised for the pharaoh Khufu from roughly 2.3 million blocks of limestone and granite. It was the tallest thing people had built for almost 3,900 years, and it is the only ancient wonder you can still visit.'},
 {id:'hanging-gardens',alt:'Painting: green terraces spill vines and waterfalls into the Euphrates beside the blue Ishtar Gate, as a round reed boat drifts past.',k:'gardens',seed:23,name:'Hanging Gardens of Babylon',place:'Babylon, Iraq',date:'c. 600 BC',ht:'Unknown; one ancient account says about 23 m',fate:'Lost; no trace has been found',
  text:'Said to have been built by Nebuchadnezzar II for his wife Amytis, who missed the green hills of home, with water lifted from the Euphrates to the terraces. No Babylonian text mentions them, and some historians think they stood at Nineveh instead.'},
 {id:'temple-of-artemis',alt:'Painting: a procession walks up a stone path to a white Ionic temple between cypress trees; smoke rises from an altar and a deer grazes.',k:'artemis',seed:37,name:'Temple of Artemis',place:'Ephesus, Turkey',date:'c. 550 BC',ht:'Over 100 m long; columns about 18 m',fate:'Burned in 356 BC, rebuilt, destroyed by AD 401',
  text:'One of the largest Greek temples ever built, ringed by more than a hundred marble columns. A man named Herostratus burned it to make himself famous, and it was rebuilt even grander. A single column, pieced together from fragments, stands in the marsh today.'},
 {id:'statue-of-zeus',alt:'Painting: inside the temple, the gold and ivory Zeus sits enthroned between colonnades, lamps flicker and his reflection ripples in a pool of oil.',k:'zeus',seed:41,name:'Statue of Zeus at Olympia',place:'Olympia, Greece',date:'c. 435 BC',ht:'About 12 m, seated',fate:'Lost in the 5th century AD',
  text:'Phidias built the seated god from ivory and gold over a wooden frame. He filled the temple so completely that, wrote Strabo, if Zeus stood up he would unroof it. A pool of olive oil at his feet protected the ivory from the damp.'},
 {id:'mausoleum',alt:'Painting: a white tomb with a ring of columns and a stepped roof topped by a bronze chariot stands above a harbour where boats sail.',k:'mausoleum',seed:53,name:'Mausoleum at Halicarnassus',place:'Bodrum, Turkey',date:'c. 351 BC',ht:'About 45 m',fate:'Felled by earthquakes, 12th to 15th century',
  text:'The tomb of Mausolus and his wife Artemisia II: a tall podium, a ring of columns and a stepped roof crowned by a four-horse chariot. The Knights of St John later reused its stones in Bodrum Castle. His name gave us the word mausoleum.'},
 {id:'colossus',alt:'Painting: a bronze sun god with a crown of rays stands astride the harbour of Rhodes, gulls circling, as a ship sails between his legs.',k:'colossus',seed:67,name:'Colossus of Rhodes',place:'Rhodes, Greece',date:'c. 280 BC',ht:'About 33 m',fate:'Toppled by an earthquake in 226 BC',
  text:'A bronze Helios by Chares of Lindos, paid for by selling the siege engines left behind after a failed attack on the city. It stood only about 54 years. The pose astride the harbour is a later legend; it most likely stood on land.'},
 {id:'lighthouse',alt:'Painting: the three-tiered lighthouse rises from its walled island, a beam of firelight turning and smoke drifting across the sky.',k:'lighthouse',seed:79,name:'Lighthouse of Alexandria',place:'Alexandria, Egypt',date:'c. 280 BC',ht:'Probably over 100 m',fate:'Ruined by earthquakes by 1323',
  text:'Built on the island of Pharos in three tiers, square, octagonal and round, with a fire at the top that some accounts say a great mirror cast out to sea; the turning beam here is artistic licence. Its stones went into the Citadel of Qaitbay, and the island’s name became the word for lighthouse in Greek, French, Italian and Spanish.'}
];

// ---- resolution and memory policy -------------------------------------------
// Plates are drawn at up to 2x. Phones and tablets (coarse pointer), devices
// reporting 2 GB of memory or less, and computers too slow to animate at 2x
// (see tick) use 1.5x: about half the pixels to hold and paint per frame.
// Every canvas the page holds counts against one memory budget (see total):
// the plates, the large view, the offscreen layers of each built scene, a job
// being built and the paper cache. Past the budget the scenes farthest off
// screen are released and their plates emptied; they are rebuilt before they
// come back. On touch devices plates are built ahead only within a screen of
// the viewport, those more than two screens away are released once half the
// budget is used, and animation runs at 30 fps.
const MB=1048576,DM=navigator.deviceMemory||(TOUCH?3:8);
let LOW=TOUCH||DM<=2;
const MAXPX=TOUCH?1024:2048,dprNow=()=>Math.min(D,LOW?1.5:2);
let BUDGET=(TOUCH?(DM<=2?32:48):256)*MB;

// A Scene paints one wonder into one canvas. Builds run in slices (see mk);
// the canvas keeps showing its last frame until the new build is complete.
class Scene{
  constructor(w,cv){this.w=w;this.cv=cv;this.x=cv.getContext('2d');this.px=0;this.want=0;this.wd=D;this.at=0;this.f=null;this.B=null;this.job=null;this.bad=0;this.drawn=false;this.painted=false;this.used=0;this.src=null;this.hold=0;this.dropAt=-1e9}
  // layout width, so transforms (the pressed plate's scale) never cause a rebuild
  measure(now){const d=dprNow(),px=Math.min(MAXPX,Math.round(this.cv.clientWidth*d));if(px&&px!==this.want){this.want=px;this.wd=d;this.at=now}}
  // should a (re)build start now? (immediately if there is nothing built,
  // after the size has settled for 180ms otherwise; never before `hold`)
  due(now){const w=this.want;if(!w||this.src||w===this.bad||now<this.hold)return false;
    const have=this.job?this.job.px:this.f?this.px:0;
    return have!==w&&((!this.f&&!this.job)||now-this.at>180)}
  busy(now){return!!this.job||this.due(now)}
  bytes(){return(this.B?this.B.bytes():0)+(this.job?this.job.B.bytes():0)}
  start(){
    if(this.job){this.job.B.free();this.job=null}
    const px=this.want,make=SC[this.w.k];if(!px||!make)return;
    // on touch devices a rebuild lets go of the old layers first (the canvas
    // keeps its last frame), so two builds of one scene never coexist
    if(TOUCH&&this.B){this.B.free();this.B=null;this.f=null}
    const t0=performance.now();let B=null;
    try{B=mk(px/1000,nq(this.wd));const f=make(B,RNG(this.w.seed));PEAK[this.w.k]=B.bytes()/(px*px*4)+1;this.job={B,f,px,t0,a:performance.now()-t0}}
    catch(e){console.error(this.w.k,e);if(B)B.free();this.bad=px}
  }
  // run queued work until `end`; true once the build is finished (or failed)
  step(end){const j=this.job;if(!j)return true;
    try{if(!j.B.run(end))return false}catch(e){console.error(this.w.k,e);j.B.free();this.job=null;this.bad=j.px;return true}
    this.commit();return true}
  commit(t){const j=this.job;this.job=null;if(this.B)this.B.free();
    this.B=j.B;this.f=j.f;this.px=j.px;this.cv.width=this.cv.height=j.px;this.drawn=false;
    LOG.push({k:this.w.k,px:j.px,a:Math.round(j.a),ms:Math.round(performance.now()-j.t0),at:Math.round(performance.now())});if(LOG.length>60)LOG.shift();
    this.draw(t??clock(performance.now()))}
  // release the offscreen layers; the canvas keeps its last frame
  drop(){if(this.B)this.B.free();if(this.job)this.job.B.free();this.B=this.job=null;this.f=null}
  // release the layers and empty the canvas too (for plates off screen)
  park(){this.drop();if(this.cv.width>1){this.cv.width=this.cv.height=1;this.painted=this.drawn=false}}
  draw(t){const f=this.src?this.src.f:this.f;if(!f)return false;const x=this.x,k=this.cv.width/1000;x.setTransform(k,0,0,k,0,0);
    try{f(x,t)}catch(e){console.error(this.w.k,e);if(this.src)this.src=null;else{this.drop();this.bad=this.px}return false}
    this.drawn=this.painted=true;this.used=performance.now();return true}
}
// Peak bytes of each scene's build per device pixel, learnt from its last
// build (all layers plus the paper); a scene not built yet is assumed at 8.
const PEAK={},LOG=[],RM=matchMedia('(prefers-reduced-motion: reduce)');

// ---- motion ------------------------------------------------------------------
// "Pause motion" stops all animation: each plate keeps one still frame and
// nothing is drawn until something changes. The choice is remembered; with
// no choice made, reduced motion means paused (on the same frame as before).
const MOK='wonders-motion',pref=()=>{try{return localStorage.getItem(MOK)}catch(e){return null}};
let still=pref()?pref()==='paused':RM.matches,frozen=14,tOff=0;
const clock=now=>still?frozen:(now-tOff)/1000;

const grid=document.getElementById('grid'),dlg=document.getElementById('dlg'),bigCv=document.getElementById('bc'),bigBox=bigCv.parentElement;
// The first plate hangs large beside the wall text; the other six hang below.
// Both rooms sit inside #grid, so plates keep their WONDERS order in the DOM.
const plate=(w,i)=>`<figure class="w"><button class="pic" type="button" data-i="${i}" aria-label="Open ${w.name}: ${w.alt}"><canvas width="1" height="1"></canvas></button><figcaption><h3>${w.name}</h3><p class="pl">${w.place}, ${w.date}</p><p class="fa">${w.fate}</p></figcaption></figure>`;
document.getElementById('lead').insertAdjacentHTML('beforeend',plate(WONDERS[0],0));
document.getElementById('hang').insertAdjacentHTML('beforeend',WONDERS.slice(1).map((w,i)=>plate(w,i+1)).join(''));

// ---- timeline -----------------------------------------------------------------
// When each wonder stood, on one true-scale axis from 2600 BC to AD 1500, drawn
// once as plain markup. LIFE is [built, solid until, faded out by] in years
// (negative = BC); a wonder with only a start is still standing. nick marks the
// fire at Ephesus in 356 BC, after which the temple was rebuilt.
const LIFE={
  'great-pyramid':{y:[-2560],when:'c. 2560 BC, still standing'},
  'hanging-gardens':{y:[-600,-600,0],when:'c. 600 BC, lost at an unknown date'},
  'temple-of-artemis':{y:[-550,401,401],nick:-356,when:'c. 550 BC, burned 356 BC, rebuilt, gone by AD 401'},
  'statue-of-zeus':{y:[-435,400,500],when:'c. 435 BC, lost in the 5th century AD'},
  'mausoleum':{y:[-351,1100,1500],when:'c. 351 BC, felled by earthquakes, 12th–15th century'},
  'colossus':{y:[-280,-226,-226],when:'c. 280 BC, toppled in 226 BC after about 54 years'},
  'lighthouse':{y:[-280,1323,1323],when:'c. 280 BC, ruined by earthquakes by AD 1323'}};
{const A=-2600,Z=1600,pc=v=>(v*100).toFixed(2)+'%',x=y=>pc((y-A)/(Z-A)),len=(a,b)=>pc((b-a)/(Z-A));
  const T=[-2500,-2000,-1500,-1000,-500,0,500,1000,1500],ANT=-140,yr=y=>y<0?`${-y} BC`:`AD ${y||1}`;
  const rule=T.map(y=>`<i style="left:${x(y)}"></i>`).join('')+`<i class="an" style="left:${x(ANT)}"></i>`;
  const bar=L=>{const[a,b,c]=L.y;
    if(b===undefined)return`<span class="bar on" style="left:${x(a)};width:calc(${len(a,Z)} - 12px)"></span>`;
    const nick=L.nick?`<span class="nick" style="left:${pc((L.nick-a)/(c-a))}"></span>`:'';
    return`<span class="bar${c>b?' fd':''}" style="left:${x(a)};width:${len(a,c)};--s:${pc(c>b?(b-a)/(c-a):1)}">${nick}</span>`};
  document.getElementById('tl').innerHTML=
    `<div class="tr"><span class="lb"></span><div class="tk">${rule}<span style="left:${x(ANT)}">Antipater of Sidon’s list, <span>2nd century BC</span></span></div></div>`+
    `<ol>${WONDERS.map(w=>`<li><span class="lb"><b>${w.name}</b><span>${LIFE[w.id].when}</span></span><div class="tk" aria-hidden="true">${rule}${bar(LIFE[w.id])}</div></li>`).join('')}</ol>`+
    `<div class="ax" aria-hidden="true"><span class="lb"></span><div class="tk">${T.map(y=>`<i style="left:${x(y)}"></i>`).join('')}${T.map((y,i)=>`<span${i%2?' class="o"':''} style="left:${x(y)}">${yr(y)}</span>`).join('')}</div></div>`;
}

const NW=WONDERS.length,scenes=[...grid.querySelectorAll('canvas')].map((cv,i)=>new Scene(WONDERS[i],cv));
// Only plates on screen animate. The others are built ahead of time, nearest
// first, while they fit in the memory budget (see nextWork).
const visible=new Set();
const io=new IntersectionObserver(es=>{for(const e of es){const s=scenes[+e.target.dataset.i];if(e.isIntersecting)visible.add(s);else visible.delete(s)}evict();kick()});
grid.querySelectorAll('.pic').forEach(b=>io.observe(b));

// ---- large view -------------------------------------------------------------
let big=null,cur=-1,lastFocus=null;
// Opening pushes one history entry, so the phone back gesture closes the
// large view instead of leaving the page; Previous/Next only replace it.
let pushed=false;
function openW(i,fromHash){
  const wasOpen=dlg.open;
  cur=(i+WONDERS.length)%WONDERS.length;const w=WONDERS[cur];
  document.getElementById('dn').textContent=w.name;
  document.getElementById('dm').textContent=`${w.place}, ${w.date}`;
  document.getElementById('dx').textContent=w.text;
  document.getElementById('dh').textContent=w.ht;
  document.getElementById('df').textContent=w.fate;
  bigCv.setAttribute('aria-label',w.alt);
  if(!dlg.open){lastFocus=document.activeElement;dlg.showModal()}
  dlg.scrollTop=0;
  if(big)big.drop();
  const now=performance.now();
  // Previous/Next/swipe: a build of its own waits until the choice settles
  big=new Scene(w,bigCv);big.measure(now);big.hold=wasOpen?now+300:0;
  // On phones the plate and the large view are about the same size, so the
  // large view draws with the plate's build instead of making its own.
  const g=scenes[cur];g.measure(now);
  if(big.want&&g.want>=big.want*(TOUCH?.75:.85))big.src=g;
  // until it is ready, show the plate's last frame scaled up rather than a blank
  bigCv.width=bigCv.height=big.want||1;
  if(g.painted&&big.want){const x=big.x;x.setTransform(1,0,0,1,0,0);x.drawImage(g.cv,0,0,big.want,big.want)}
  if(big.src&&g.f)big.draw(clock(performance.now()));
  evict();kick();
  if(!fromHash)try{if(!wasOpen&&!pushed){history.pushState({wonder:w.id},'','#'+w.id);pushed=true}else history.replaceState(history.state,'','#'+w.id)}catch(e){}
}
function closeW(){if(dlg.open)dlg.close()}
dlg.addEventListener('close',()=>{const b=grid.querySelector(`.pic[data-i="${cur}"]`);if(big)big.drop();big=null;cur=-1;bigCv.width=bigCv.height=1;
  // step back only over our own entry, never out of the page (or its host)
  try{const own=pushed&&history.state&&history.state.wonder;pushed=false;if(own)history.back();else history.replaceState(null,'',location.pathname+location.search)}catch(e){}(b||lastFocus)?.focus?.();evict();kick()});
grid.addEventListener('click',e=>{const b=e.target.closest('.pic');if(b)openW(+b.dataset.i)});
document.getElementById('pv').addEventListener('click',()=>openW(cur-1));
document.getElementById('nx').addEventListener('click',()=>openW(cur+1));
document.getElementById('cl').addEventListener('click',closeW);
dlg.addEventListener('click',e=>{if(e.target===dlg)closeW()});
dlg.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();openW(cur-1)}else if(e.key==='ArrowRight'){e.preventDefault();openW(cur+1)}});
function fromHash(){const id=location.hash.slice(1),i=WONDERS.findIndex(w=>w.id===id);if(i>=0)openW(i,true);else if(id===''){pushed=false;closeW()}}
window.addEventListener('hashchange',fromHash);

// Swipe the large painting sideways for the previous or next wonder. Only a
// mostly horizontal drag counts; vertical drags scroll the dialog as usual.
bigBox.style.touchAction='pan-y pinch-zoom';
{let sx=0,sy=0,mode=0,dx=0;// mode 0 idle, 1 undecided, 2 horizontal, -1 vertical
  const ease='cubic-bezier(.2,.7,.3,1)',anim=(k,ms)=>{if(!RM.matches&&bigCv.animate)bigCv.animate(k,{duration:ms,easing:ease})};
  const reset=()=>{if(mode===2&&dx){const f=bigCv.style.transform;bigCv.style.transform='';anim([{transform:f},{transform:'none'}],180)}mode=0;dx=0};
  bigBox.addEventListener('touchstart',e=>{if(e.touches.length!==1){reset();return}sx=e.touches[0].clientX;sy=e.touches[0].clientY;mode=1;dx=0},{passive:true});
  bigBox.addEventListener('touchmove',e=>{if(mode<1)return;if(e.touches.length!==1){reset();return}
    const ddx=e.touches[0].clientX-sx,ddy=e.touches[0].clientY-sy;
    if(mode===1&&Math.hypot(ddx,ddy)>10)mode=Math.abs(ddx)>Math.abs(ddy)*1.2?2:-1;
    if(mode===2){dx=ddx;if(!RM.matches)bigCv.style.transform=`translateX(${(dx*.35).toFixed(1)}px)`}},{passive:true});
  bigBox.addEventListener('touchend',e=>{if(mode!==2){mode=0;return}
    const t=e.changedTouches[0],ddx=t.clientX-sx,ddy=t.clientY-sy;
    if(Math.abs(ddx)>=50&&Math.abs(ddx)>Math.abs(ddy)*1.2){const d=ddx<0?1:-1;bigCv.style.transform='';mode=0;dx=0;
      openW(cur+d);anim([{transform:`translateX(${d*56}px)`,opacity:.35},{transform:'none',opacity:1}],240)}
    else reset()},{passive:true});
  bigBox.addEventListener('touchcancel',reset,{passive:true});
}

// ---- scheduling -------------------------------------------------------------
// One rAF loop draws the live canvases. Build work runs in a separate task
// after the frame, one slice per frame: big if a blank canvas is waiting,
// small for building ahead. Only one build exists at a time. The loop stops
// when nothing is animating and no work is waiting, and nothing runs while
// the page is hidden.
const cvB=c=>c.width*c.height*4,live1=s=>s.src?s.src.f:s.f;
const total=()=>{let n=paperBytes()+cvB(bigCv);for(const s of scenes)n+=s.bytes()+cvB(s.cv);if(big&&!big.src)n+=big.bytes();return n};
const gap=s=>{const r=s.cv.getBoundingClientRect();return r.bottom<0?-r.bottom:r.top>innerHeight?r.top-innerHeight:0};
const est=s=>{const px=s.want||1;return px*px*4*((PEAK[s.w.k]||8)+(s.cv.width<2?1:0))};
function evict(){
  const now=performance.now(),has=s=>s.B||s.job;
  const keep=new Set(big?[big.src,scenes[(cur+1)%NW],scenes[(cur+NW-1)%NW]]:visible);
  let tot=total();
  // touch: past half the budget, plates more than two screens away are let go,
  // farthest first (they are only built again once within one screen)
  if(TOUCH&&tot>BUDGET/2){const far=scenes.filter(s=>has(s)&&!keep.has(s)&&!visible.has(s)).map(s=>[s,gap(s)]).filter(e=>e[1]>2*innerHeight).sort((a,b)=>b[1]-a[1]);
    for(const[s]of far){if(tot<=BUDGET/2)break;const b=s.bytes()+cvB(s.cv);s.park();tot-=b-cvB(s.cv)}}
  if(tot<=BUDGET)return;
  // farthest from the screen first (behind the dialog: least recently drawn)
  const c=scenes.filter(s=>has(s)&&!keep.has(s)).map(s=>[s,big?-s.used:gap(s)]).sort((a,b)=>b[1]-a[1]);
  for(const[s]of c){if(tot<=BUDGET)break;const b=s.bytes()+cvB(s.cv);
    if(visible.has(s))s.drop();else s.park();s.dropAt=now;tot-=b-cvB(s.cv)}
}
// May an off-screen scene be built ahead of time? Only once the resolution is
// settled, if its expected peak fits in what is left of the budget, not within
// 10 s of being released for room, and at most 20 times a minute. On touch
// devices only within a screen of the viewport, and not while scrolling.
const ahead=[];
function mayAhead(s,now,tot,near){
  if(!settled||now-s.dropAt<10000||BUDGET-tot<est(s))return false;
  if(TOUCH&&!near&&(now-lastScroll<250||gap(s)>innerHeight))return false;
  while(ahead.length&&now-ahead[0]>60000)ahead.shift();
  return ahead.length<20;
}
// What to work on next, and for how long (ms) per slice. Visible blank plates
// come first, then visible plates being resized, then plates nearest the
// screen; a build already under way wins a tie. A plate that is already
// built is only rebuilt (e.g. after a resize) once it is visible.
let settled=LOW;setTimeout(()=>{settled=true;kick()},3000);
function nextWork(now){
  const tot=total();let best=null,bp=1e9;
  const offer=(s,p,ms)=>{if(s.job)p-=.5;if(p<bp){bp=p;best=[s,ms]}};
  if(big){const s=big.src||big;if(s.busy(now))offer(s,0,!s.painted&&!big.painted?60:16);
    // build the neighbours ahead too, when they can share the plate's build
    else if(big.src)for(const d of[1,-1]){const g=scenes[(cur+d+NW)%NW];g.measure(now);
      if(g.job||!g.f&&g.busy(now)&&mayAhead(g,now,tot,true)){offer(g,2,6);break}}
    return best}
  for(const s of scenes){const v=visible.has(s);
    if(!v){if(s.f&&!s.job)continue;s.measure(now);if(!s.job&&!(s.busy(now)&&mayAhead(s,now,tot)))continue}
    if(!s.busy(now)||s.f&&!s.job&&now-lastScroll<250)continue;// resizes wait for scrolling to stop
    offer(s,v?(s.painted?1:0):2+Math.max(0,gap(s)-(s.job?innerHeight:0)),v?(s.painted?12:60):6)}
  return best;
}
const holders=()=>big?[...scenes,big]:scenes;
let pumpQ=0,worked=0,idle=0;
function pump(){pumpQ=0;if(document.hidden)return;const now=performance.now(),w=nextWork(now);if(!w)return;const[s,ms]=w;worked=1;
  if(!s.job){// one build at a time: a lower-priority one is set aside
    for(const o of holders())if(o!==s&&o.job){o.job.B.free();o.job=null}
    if(s!==big&&!visible.has(s))ahead.push(now);
    s.start();evict();return}// the scene's own drawing code: one task, the rest is sliced
  if(s.step(now+(idle?Math.max(ms,24):ms))){evict();if(!holders().some(o=>o.job))paperFree()}// longer slices when nothing is animating
}
function kick(){if(!raf&&!document.hidden)raf=requestAnimationFrame(tick)}
// wake the loop later for work that is waiting on a timer (size settling,
// the large view's debounce), since a still page has no frames to wait in
let kt=0;const later=ms=>{if(!kt)kt=setTimeout(()=>{kt=0;kick()},ms)};
const waiting=(now,live)=>live.some(s=>{const o=s.src||s;return o.want&&o.want!==o.bad&&o.want!==(o.job?o.job.px:o.f?o.px:0)||s.hold>now});
let raf=0,lastT=0,ivs=[],minIv=1e9,lastDraw=-1e9;
const FRAME=TOUCH?1000/30-4:0;// touch: draw at most 30 times a second
function tick(now){
  raf=0;if(document.hidden){lastT=0;return}
  const live=big?[big]:[...visible],anim=!still&&live.some(live1);let drew=0;
  for(const s of live){s.measure(now);if(s.src&&s.cv.width!==s.want&&s.want){s.cv.width=s.cv.height=s.want;s.drawn=false}}
  if(still||now-lastDraw>=FRAME){const t=clock(now);
    for(const s of live){if(still&&s.drawn)continue;if(s.draw(t))drew++}
    if(drew)lastDraw=now}
  // too slow to animate at full resolution? (ignores frames with build work,
  // and judges against the display's own rate so 30 Hz power saving is fine)
  if(drew&&lastT&&!worked&&!LOW){const iv=now-lastT;minIv=Math.min(minIv,iv);ivs.push(iv);
    if(ivs.length>=60){ivs.sort((a,b)=>a-b);if(ivs[30]>Math.max(22,minIv*1.45)){LOW=true;LOG.push({low:Math.round(now)})}ivs=[];settled=true}}
  lastT=drew?now:0;worked=0;
  if(!pumpQ&&nextWork(now)){pumpQ=1;idle=!anim;setTimeout(pump,0)}
  if(anim||pumpQ||live.some(s=>!s.drawn&&live1(s)))raf=requestAnimationFrame(tick);
  else if(waiting(now,live))later(200);
}
document.addEventListener('visibilitychange',()=>{lastT=0;ivs=[];kick()});
const repaint=()=>{for(const s of scenes)s.drawn=false;if(big)big.drawn=false;kick()};
let lastScroll=0,st=0;addEventListener('scroll',()=>{lastScroll=performance.now();clearTimeout(st);st=setTimeout(()=>{evict();kick()},300)},{passive:true});
addEventListener('resize',kick);
if(window.ResizeObserver){const ro=new ResizeObserver(()=>kick());for(const s of scenes)ro.observe(s.cv);ro.observe(bigCv)}

// ---- pause motion -------------------------------------------------------------
const moBtns=[...document.querySelectorAll('.mo')];
function setStill(v,save){
  if(save)try{localStorage.setItem(MOK,v?'paused':'playing')}catch(e){}
  if(v!==still){const now=performance.now();if(v)frozen=(now-tOff)/1000;else tOff=now-frozen*1000;still=v;lastDraw=-1e9}
  for(const b of moBtns)b.setAttribute('aria-pressed',String(still));repaint()}
moBtns.forEach(b=>b.addEventListener('click',()=>setStill(!still,true)));
const onRM=()=>{if(!pref())setStill(RM.matches,false)};
RM.addEventListener?RM.addEventListener('change',onRM):RM.addListener(onRM);
setStill(still,false);
kick();
fromHash();

// Debug hooks used by tools/shot.mjs: render one scene at a size and time.
window.__wonders={keys:WONDERS.map(w=>w.k),log:LOG,
  render(k,px,t){const w=WONDERS.find(v=>v.k===k);if(!w)return null;const s=new Scene(w,document.createElement('canvas'));s.want=px;s.start();if(!s.job)return null;
    try{s.job.B.flush()}catch(e){console.error(k,e);s.drop();return null}s.commit(t);const u=s.f?s.cv.toDataURL('image/png'):null;s.drop();s.cv.width=s.cv.height=0;return u},
  stats(){return{low:LOW,touch:TOUCH,still,budgetMB:BUDGET/MB,totalMB:+(total()/MB).toFixed(1),layerMB:+(scenes.reduce((a,s)=>a+s.bytes(),0)/MB).toFixed(1),built:scenes.filter(s=>s.f).map(s=>s.w.k),pending:scenes.filter(s=>s.job).map(s=>s.w.k),big:big&&{k:big.w.k,shared:!!big.src,px:big.want,ready:!!(big.src?big.src.f:big.f)}}},
  setBudget(mb){BUDGET=mb*1048576;evict()}};
