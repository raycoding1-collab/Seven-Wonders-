// ---------------------------------------------------------------------------
// boot.js: wonders data, grid, dialog, and the shared animation loop.
// ---------------------------------------------------------------------------
const WONDERS=[
 {id:'great-pyramid',k:'pyramid',seed:11,name:'Great Pyramid of Giza',place:'Giza, Egypt',date:'c. 2560 BC',ht:'146 m when finished, about 139 m today',fate:'Still standing, the last of the seven',
  text:'Raised for the pharaoh Khufu from roughly 2.3 million blocks of limestone and granite. It was the tallest thing people had built for almost 3,900 years, and it is the only ancient wonder you can still visit.'},
 {id:'hanging-gardens',k:'gardens',seed:23,name:'Hanging Gardens of Babylon',place:'Babylon, Iraq',date:'c. 600 BC',ht:'Unknown; one ancient account says about 23 m',fate:'Lost; no trace has been found',
  text:'Said to have been built by Nebuchadnezzar II for his wife Amytis, who missed the green hills of home, with water lifted from the Euphrates to the terraces. No Babylonian text mentions them, and some historians think they stood at Nineveh instead.'},
 {id:'temple-of-artemis',k:'artemis',seed:37,name:'Temple of Artemis',place:'Ephesus, Turkey',date:'c. 550 BC',ht:'Over 100 m long; columns about 18 m',fate:'Burned in 356 BC, rebuilt, destroyed by AD 401',
  text:'One of the largest Greek temples ever built, ringed by more than a hundred marble columns. A man named Herostratus burned it to make himself famous, and it was rebuilt even grander. A single re-erected column stands in the marsh today.'},
 {id:'statue-of-zeus',k:'zeus',seed:41,name:'Statue of Zeus at Olympia',place:'Olympia, Greece',date:'c. 435 BC',ht:'About 12 m, seated',fate:'Lost in the 5th century AD',
  text:'Phidias built the seated god from ivory and gold over a wooden frame. He filled the temple so completely that, wrote Strabo, if Zeus stood up he would unroof it. A pool of olive oil at his feet protected the ivory from the damp.'},
 {id:'mausoleum',k:'mausoleum',seed:53,name:'Mausoleum at Halicarnassus',place:'Bodrum, Turkey',date:'c. 351 BC',ht:'About 45 m',fate:'Felled by earthquakes, 12th to 15th century',
  text:'The tomb of Mausolus and his wife Artemisia II: a tall podium, a ring of columns and a stepped roof crowned by a four-horse chariot. The Knights of St John later reused its stones in Bodrum Castle. His name gave us the word mausoleum.'},
 {id:'colossus',k:'colossus',seed:67,name:'Colossus of Rhodes',place:'Rhodes, Greece',date:'280 BC',ht:'About 33 m',fate:'Toppled by an earthquake in 226 BC',
  text:'A bronze Helios by Chares of Lindos, paid for by selling the siege engines left behind after a failed attack on the city. It stood only 54 years. The pose astride the harbour is a later legend; it most likely stood on land.'},
 {id:'lighthouse',k:'lighthouse',seed:79,name:'Lighthouse of Alexandria',place:'Alexandria, Egypt',date:'c. 280 BC',ht:'Probably over 100 m',fate:'Ruined by earthquakes by 1323',
  text:'Built on the island of Pharos in three tiers, square, octagonal and round, with a fire burning at the top. Its stones went into the Citadel of Qaitbay, and the island’s name became the word for lighthouse in Greek, French, Italian and Spanish.'}
];

// A Scene paints one wonder into one canvas, rebuilding its layers on resize.
class Scene{
  constructor(w,cv){this.w=w;this.cv=cv;this.x=cv.getContext('2d');this.px=0;this.want=0;this.at=0;this.f=null;this.drawn=false}
  measure(now){const px=Math.round(this.cv.clientWidth*D);if(px&&px!==this.want){this.want=px;this.at=now}}
  stale(now){return this.want&&this.want!==this.px&&(!this.f||now-this.at>180)}
  build(){
    const px=this.want;if(!px)return;const make=SC[this.w.k];if(!make)return;
    this.cv.width=this.cv.height=px;this.px=px;
    try{this.f=make(mk(px/1000),RNG(this.w.seed))}catch(e){console.error(this.w.k,e);this.f=null}
    this.drawn=false;
  }
  draw(t){if(!this.f)return;const x=this.x,k=this.px/1000;x.setTransform(k,0,0,k,0,0);
    try{this.f(x,t)}catch(e){console.error(this.w.k,e);this.f=null}this.drawn=true}
}

const grid=document.getElementById('grid'),dlg=document.getElementById('dlg'),bigCv=document.getElementById('bc');
grid.insertAdjacentHTML('beforeend',WONDERS.map((w,i)=>`<figure class="w"><button class="pic" type="button" data-i="${i}" aria-label="Open ${w.name}"><canvas width="1" height="1"></canvas></button><figcaption><b>${w.name}</b><span>${w.place}, ${w.date}</span></figcaption></figure>`).join(''));

const scenes=[...grid.querySelectorAll('canvas')].map((cv,i)=>new Scene(WONDERS[i],cv));
const visible=new Set();
const io=new IntersectionObserver(es=>{for(const e of es){const s=scenes[+e.target.dataset.i];if(e.isIntersecting)visible.add(s);else visible.delete(s)}},{rootMargin:'120px'});
grid.querySelectorAll('.pic').forEach(b=>io.observe(b));

let big=null,cur=-1,lastFocus=null;
function openW(i,fromHash){
  cur=(i+WONDERS.length)%WONDERS.length;const w=WONDERS[cur];
  document.getElementById('dn').textContent=w.name;
  document.getElementById('dm').textContent=`${w.place}, ${w.date}`;
  document.getElementById('dx').textContent=w.text;
  document.getElementById('dh').textContent=w.ht;
  document.getElementById('df').textContent=w.fate;
  big=new Scene(w,bigCv);
  if(!dlg.open){lastFocus=document.activeElement;dlg.showModal()}
  big.measure(performance.now());big.build();
  if(!fromHash)try{history.replaceState(null,'','#'+w.id)}catch(e){}
}
function closeW(){if(dlg.open)dlg.close()}
dlg.addEventListener('close',()=>{big=null;cur=-1;try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}if(lastFocus)lastFocus.focus()});
grid.addEventListener('click',e=>{const b=e.target.closest('.pic');if(b)openW(+b.dataset.i)});
document.getElementById('pv').addEventListener('click',()=>openW(cur-1));
document.getElementById('nx').addEventListener('click',()=>openW(cur+1));
document.getElementById('cl').addEventListener('click',closeW);
dlg.addEventListener('click',e=>{if(e.target===dlg)closeW()});
dlg.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();openW(cur-1)}else if(e.key==='ArrowRight'){e.preventDefault();openW(cur+1)}});
function fromHash(){const id=location.hash.slice(1),i=WONDERS.findIndex(w=>w.id===id);if(i>=0)openW(i,true);else if(id==='')closeW()}
window.addEventListener('hashchange',fromHash);

// One loop for every live canvas; builds at most one scene per frame.
const RM=matchMedia('(prefers-reduced-motion: reduce)');
function tick(now){
  const t=RM.matches?14:now/1000,live=big?[big]:[...visible];
  let built=false;
  for(const s of live){s.measure(now);if(s.stale(now)&&!built){s.build();built=true}}
  for(const s of live){if(!s.f)continue;if(RM.matches&&s.drawn&&s.px===s.want)continue;s.draw(t)}
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);
fromHash();

// Debug hook used by tools/shot.mjs: render one scene at a size and time.
window.__wonders={keys:WONDERS.map(w=>w.k),render(k,px,t){const w=WONDERS.find(v=>v.k===k);const cv=document.createElement('canvas');const s=new Scene(w,cv);s.want=px;s.build();if(!s.f)return null;s.draw(t);return cv.toDataURL('image/png')}};
