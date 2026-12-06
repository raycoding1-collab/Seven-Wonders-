// ---------------------------------------------------------------------------
// core.js: the shared painting toolkit. Every scene draws in a 1000x1000 unit
// space; B.k converts units to device pixels. Nothing here loads an image.
// ---------------------------------------------------------------------------
let D=Math.min(window.devicePixelRatio||1,2);
// Phones and tablets (coarse pointer) get a lighter policy: see boot.js.
const TOUCH=matchMedia('(pointer: coarse)').matches;
const TAU=Math.PI*2,PI=Math.PI,sin=Math.sin,cos=Math.cos,abs=Math.abs,min=Math.min,max=Math.max;
const lerp=(a,b,t)=>a+(b-a)*t,L2=(p,q,t)=>[lerp(p[0],q[0],t),lerp(p[1],q[1],t)];
const clamp=(v,a,b)=>v<a?a:v>b?b:v,smooth01=t=>{t=clamp(t,0,1);return t*t*(3-2*t)};
const RNG=s=>{s=Math.abs(Math.floor(s))%2147483647||7;return()=>(s=s*16807%2147483647)/2147483647};
const pick=(R,a)=>a[Math.floor(R()*a.length)];
const SC={};// scene registry: SC.key=(B,R)=>(x,t)=>{...}

// Palette (gouache on cream paper)
const C={
  ink:'#2e2924',paper:'#f3ebd8',
  sand:'#ecdcb7',sand2:'#e2cb9c',sand3:'#cfb07c',
  och:'#e0aa52',ochS:'#b57b2d',ochD:'#8d5f22',
  stone:'#f0e8d8',stoneS:'#d6cab3',stoneD:'#a89a80',
  gold:'#d6a33a',goldS:'#a8721f',goldL:'#f2cf6c',
  g1:'#1f4630',g2:'#2f5d3b',g3:'#467d4c',g4:'#6b9a5c',g5:'#8fae6c',
  trunk:'#7a5433',trunkS:'#56391f',
  w1:'#1b5590',w2:'#2d79b8',w3:'#55a0d3',w4:'#92c6e4',w5:'#c4e0ea',
  red:'#c4462f',orange:'#e08a2c',yellow:'#e7c048',blue:'#2c5fa6',lapis:'#2a5aa3',white:'#f6f1e6',skin:'#7b4e34',dark:'#3a2e25'
};

// ---- noise tiles (computed once) -------------------------------------------
const NT=512;
const hsh=(a,b)=>{let n=(Math.imul(a,374761393)+Math.imul(b,668265263))|0;n=Math.imul(n^(n>>>13),1274126177);return((n^(n>>>16))>>>0)/4294967296};
function vn2(x,y,sx,sy,o){
  const X=x/sx,Y=y/sy,x0=Math.floor(X),y0=Math.floor(Y),u=X-x0,v=Y-y0,px=NT/sx,py=NT/sy,x1=(x0+1)%px,y1=(y0+1)%py,
  uu=u*u*(3-2*u),vv=v*v*(3-2*v),a=hsh(x0+o*101,y0+o*7),b=hsh(x1+o*101,y0+o*7),c=hsh(x0+o*101,y1+o*7),d=hsh(x1+o*101,y1+o*7);
  return lerp(lerp(a,b,uu),lerp(c,d,uu),vv);
}
const G1=new Float32Array(NT*NT),G2=new Float32Array(NT*NT);
for(let y=0;y<NT;y++)for(let x=0;x<NT;x++){const i=y*NT+x;
  G1[i]=.38*vn2(x,y,4,4,1)+.34*vn2(x,y,16,4,2)+.28*hsh(x+11,y+5);
  G2[i]=.55*vn2(x,y,64,64,3)+.45*vn2(x,y,16,16,4);}

// Dry-brush texture: speckled flecks of bare paper plus value jitter.
// Flecks are painted paper-coloured (alpha kept), so a layer drawn over
// moving water or a dark panel never shows what is behind it. The effect
// is scaled by k so small thumbnails are not dirtier than the large view.
// q maps device pixels to noise texels: one texel per CSS pixel on HiDPI
// screens (q=1/dpr), one per device pixel at 1x. grainRows() works on a
// band of rows so a big layer can be textured over several short tasks.
const nq=d=>d>1.4?1/d:1;
const BAND=1<<17;// pixels per slice of pixel work
function grainRows(c,amt,seed,k,q,y0,y1,col){
  const W=c.width;if(!W||y1<=y0)return col;
  const x=c.getContext('2d'),d=x.getImageData(0,y0,W,y1-y0),p=d.data,ox=(seed*131)&511,oy=(seed*71)&511,e=Math.min(1,k*q/.8),th=.3*amt*e,br=30*amt*(.5+.5*e);
  if(!col){col=new Int32Array(W);for(let xx=0;xx<W;xx++)col[xx]=(Math.floor(xx*q)+ox)&511}
  for(let y=y0,i=0;y<y1;y++){const r=((Math.floor(y*q)+oy)&511)*NT;
    for(let xx=0;xx<W;xx++,i+=4){if(!p[i+3])continue;
      const n=G1[r+col[xx]];
      if(n<th){const f=n/th,m=1-f*f*f;p[i]+=(244-p[i])*m;p[i+1]+=(236-p[i+1])*m;p[i+2]+=(218-p[i+2])*m}
      else{const v=(n-.5)*br;p[i]+=v;p[i+1]+=v;p[i+2]+=v}}}
  x.putImageData(d,0,y0);return col;
}
function grain(c,amt=1,seed=1,k=1,q=nq(D)){grainRows(c,amt,seed,k,q,0,c.height)}
// Track devicePixelRatio (zoom, moving between displays); scenes re-measure.
(function watchDPR(){const q=matchMedia(`(resolution: ${window.devicePixelRatio||1}dppx)`),f=()=>{D=Math.min(window.devicePixelRatio||1,2);paperFree();watchDPR()};q.addEventListener?q.addEventListener('change',f,{once:true}):q.addListener(f)})();
// Cream paper with mottling and tooth, cached per pixel size (the last two
// kept, or only the newest on touch devices; boot.js empties the cache once
// no build is running). Filled one band at a time through a single reused
// ImageData, so it never needs a full-size pixel buffer.
const paperCache=new Map();
function paper(px,q=nq(D)){
  const key=px+'/'+q;if(paperCache.has(key))return paperCache.get(key);
  const c=document.createElement('canvas');c.width=c.height=px;
  const n=Math.max(1,Math.min(px,Math.floor(BAND/px))),x=c.getContext('2d'),d=x.createImageData(px,n),p=d.data,col=new Int32Array(px);
  for(let xx=0;xx<px;xx++)col[xx]=Math.floor(xx*q);
  for(let y0=0;y0<px;y0+=n){const y1=Math.min(px,y0+n);
    for(let y=y0;y<y1;y++){const yy=Math.floor(y*q),r1=(yy&511)*NT,r2=((yy+77)&511)*NT;
      for(let xx=0,i=(y-y0)*px*4;xx<px;xx++,i+=4){const cx=col[xx],a=G2[r1+(cx&511)],f=G1[r2+((cx+90)&511)],v=(a-.5)*12+(f-.5)*10;
        p[i]=244+v;p[i+1]=236+v;p[i+2]=218+v*1.15;p[i+3]=255}}
    x.putImageData(d,0,y0,0,0,px,y1-y0)}
  const old=[...paperCache.keys()];
  for(const k of old.slice(0,Math.max(0,old.length-(TOUCH?0:1)))){const o=paperCache.get(k);paperCache.delete(k);o.width=o.height=0}
  paperCache.set(key,c);return c;
}
function paperFree(){for(const c of paperCache.values())c.width=c.height=0;paperCache.clear()}
function paperBytes(){let n=0;for(const c of paperCache.values())n+=c.width*c.height*4;return n}

// ---- builder ---------------------------------------------------------------
// B.layer(fn,{w,h,ox,oy,g,seed}) paints fn into an offscreen canvas (origin
// moved to ox,oy), applies grain (g=0 for none) and returns {c,w,h,ox,oy}.
// The slow pixel work (grain bands, paper, baking) is queued rather than run
// at once: B.run(deadline) works through the queue in short slices and
// B.flush() finishes it. A layer is always finished before anything reads it
// (drawImage/createPattern in another layer), and a scene's frame function
// must not run until the queue is empty, so the result is the same pixels.
// q: noise texel scale (see nq). B.free() releases every canvas at once.
// B.bake releases its input layers (width 0) as soon as they are baked in,
// so their memory goes at once rather than at the next garbage collection;
// a scene that still draws an input in its frame marks it with B.keep(L).
function mk(k,q=nq(D)){
  // canvases are held weakly, so layers a scene only needed while building
  // (e.g. ones baked into its background) can still be garbage collected
  const WR=window.WeakRef,ref=c=>WR?new WR(c):{deref:()=>c};
  const B={k,q,all:[]},Q=[],pend=new Set();let qi=0;
  const step=()=>{const j=Q[qi];Q[qi++]=null;j()};
  const until=s=>{while(pend.has(s)&&qi<Q.length)step()};
  const ctx=c=>{const x=c.getContext('2d'),di=x.drawImage,cp=x.createPattern;
    x.drawImage=function(s,...a){if(pend.has(s))until(s);return di.call(this,s,...a)};
    x.createPattern=function(s,...a){if(pend.has(s))until(s);return cp.call(this,s,...a)};
    return x};
  const canvas=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,Math.ceil(w*k));c.height=Math.max(1,Math.ceil(h*k));B.all.push(ref(c));return c};
  B.layer=(fn,o={})=>{
    const w=o.w||1000,h=o.h||1000,ox=o.ox||0,oy=o.oy||0,c=canvas(w,h);
    const x=ctx(c);x.scale(k,k);x.translate(ox,oy);fn(x);
    if(o.g!==0){const amt=o.g||1,seed=o.seed||1,H=c.height,n=Math.max(8,Math.floor(BAND/c.width));let col;pend.add(c);
      for(let y=0;y<H;y+=n){const y0=y,y1=Math.min(H,y+n);Q.push(()=>{col=grainRows(c,amt,seed,k,q,y0,y1,col);if(y1>=H)pend.delete(c)})}}
    return{c,w,h,ox,oy};
  };
  B.bake=(...Ls)=>{const c=canvas(1000,1000),px=Math.round(1000*k);pend.add(c);
    Q.push(()=>paper(px,q));
    Q.push(()=>{const x=ctx(c);x.scale(k,k);x.drawImage(paper(px,q),0,0,1000,1000);for(const L of Ls)put(x,L);pend.delete(c);
      for(const L of Ls)if(!L.keep)L.c.width=L.c.height=0});
    return{c,w:1000,h:1000,ox:0,oy:0}};
  B.keep=(...Ls)=>{for(const L of Ls)L.keep=true};
  B.run=end=>{while(qi<Q.length){step();if(performance.now()>=end)break}return qi>=Q.length};
  B.flush=()=>{while(qi<Q.length)step()};
  B.bytes=()=>{let n=0;for(const r of B.all){const c=r.deref();if(c)n+=c.width*c.height*4}return n};
  B.free=()=>{for(const r of B.all){const c=r.deref();if(c)c.width=c.height=0}B.all.length=0;Q.length=qi=0;pend.clear()};
  return B;
}
const put=(x,L,dx=0,dy=0,s=1)=>x.drawImage(L.c,dx-L.ox*s,dy-L.oy*s,L.w*s,L.h*s);

// ---- path helpers ----------------------------------------------------------
const P=(x,a)=>{x.beginPath();x.moveTo(a[0][0],a[0][1]);for(let i=1;i<a.length;i++)x.lineTo(a[i][0],a[i][1]);x.closePath()};
const F=(x,a,c)=>{P(x,a);x.fillStyle=c;x.fill()};
const RC=(x0,y0,x1,y1)=>[[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
function wob(a,R,j=1.5,st=12){const o=[];
  for(let i=0;i<a.length;i++){const p=a[i],q=a[(i+1)%a.length],n=Math.max(1,Math.round(Math.hypot(q[0]-p[0],q[1]-p[1])/st));
    for(let k=0;k<n;k++){const t=k/n;o.push([lerp(p[0],q[0],t)+(R()-.5)*2*j,lerp(p[1],q[1],t)+(R()-.5)*2*j])}}
  return o}
function bbox(a){let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const[p,q]of a){if(p<x0)x0=p;if(p>x1)x1=p;if(q<y0)y0=q;if(q>y1)y1=q}return[x0,y0,x1,y1]}
// speckle: dry-brush dabs clipped to polygon a
function speck(x,R,a,cols,n,sz=[1,3],al=1){
  x.save();P(x,a);x.clip();const[x0,y0,x1,y1]=bbox(a);x.globalAlpha=al;
  for(let i=0;i<n;i++){x.fillStyle=cols[i%cols.length];const w=sz[0]+R()*(sz[1]-sz[0]);x.fillRect(x0+R()*(x1-x0),y0+R()*(y1-y0),w*(1.2+R()*1.6),w*.6)}
  x.restore()}
// parallel hatching clipped to polygon a
function hatch(x,R,a,col,gap=6,al=.35,lw=1,ang=0){
  x.save();P(x,a);x.clip();const[x0,y0,x1,y1]=bbox(a),cx=(x0+x1)/2,cy=(y0+y1)/2,r=Math.hypot(x1-x0,y1-y0)/2+4;
  x.translate(cx,cy);x.rotate(ang);x.strokeStyle=col;x.globalAlpha=al;x.lineWidth=lw;x.beginPath();
  for(let y=-r;y<r;y+=gap){x.moveTo(-r,y+(R()-.5));x.lineTo(r,y+(R()-.5)*2)}x.stroke();x.restore()}
function smoothP(x,p){const n=p.length,m=i=>[(p[i%n][0]+p[(i+1)%n][0])/2,(p[i%n][1]+p[(i+1)%n][1])/2];
  x.beginPath();const s=m(n-1);x.moveTo(s[0],s[1]);for(let i=0;i<n;i++){const e=m(i);x.quadraticCurveTo(p[i][0],p[i][1],e[0],e[1])}x.closePath()}
function blobP(x,R,cx,cy,r,n=11,j=.3,sy=.9){const pts=[];for(let i=0;i<n;i++){const a=i/n*TAU,rr=r*(1-j/2+R()*j);pts.push([cx+cos(a)*rr,cy+sin(a)*rr*sy])}smoothP(x,pts)}
function line(x,pts,col,w=1.5,al=1){x.save();x.globalAlpha=al;x.strokeStyle=col;x.lineWidth=w;x.lineCap='round';x.lineJoin='round';x.beginPath();x.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++)x.lineTo(pts[i][0],pts[i][1]);x.stroke();x.restore()}
// faint warm wash over the sky region
function skyW(x,H){const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'rgba(222,198,150,.16)');g.addColorStop(1,'rgba(255,250,236,0)');x.fillStyle=g;x.fillRect(0,0,1000,H)}
// soft radial glow, for fire and lamps (use per frame)
function glow(x,X,Y,r,a,rgb='250,190,80'){const g=x.createRadialGradient(X,Y,0,X,Y,r);g.addColorStop(0,`rgba(${rgb},${a})`);g.addColorStop(1,`rgba(${rgb},0)`);x.fillStyle=g;x.fillRect(X-r,Y-r,2*r,2*r)}

// ---- vegetation ------------------------------------------------------------
function frond(x,R,a,L,leaf,cd,cl,droop){
  const N=18,st=L/N,pts=[];let px=0,py=0,an=a;
  for(let i=0;i<=N;i++){pts.push([px,py,an]);px+=cos(an)*st;py+=sin(an)*st;let da=PI/2-an;da=Math.atan2(sin(da),cos(da));an+=da*droop*(.4+i/N)}
  for(let i=1;i<N;i++){const[qx,qy,qa]=pts[i],f=i/N,ll=leaf*Math.pow(sin(PI*min(1,f*1.06)),.55)*(.8+R()*.4);
    for(const sd of[-1,1]){let la=qa+sd*1.05,dd=PI/2-la;dd=Math.atan2(sin(dd),cos(dd));la+=dd*.42;
      const tx=qx+cos(la)*ll,ty=qy+sin(la)*ll,nx=-sin(qa)*1.7,ny=cos(qa)*1.7;
      x.fillStyle=(sd<0?cl:cd)[(i+(R()<.3?1:0))%2];
      x.beginPath();x.moveTo(qx+nx,qy+ny);x.lineTo(tx,ty);x.lineTo(qx-nx+cos(qa)*st*.7,qy-ny+sin(qa)*st*.7);x.closePath();x.fill()}}
  x.strokeStyle=cd[0];x.lineWidth=2.2;x.lineCap='round';x.beginPath();x.moveTo(0,0);for(const p of pts)x.lineTo(p[0],p[1]);x.stroke();
}
// A palm crown as a textured sprite; origin is the crown centre.
function palmSprite(B,R,len=110,leaf=34,o={}){
  const r=Math.ceil(len+leaf+14);
  return B.layer(x=>{
    const n=o.n||12,cd=o.cd||[C.g1,C.g2],cl=o.cl||[C.g3,C.g4],fr=[];
    for(let i=0;i<n;i++){const u=i/(n-1);fr.push({a:-PI/2+(u-.5)*PI*1.8+(R()-.5)*.3,L:len*(.72+R()*.32)*(1-.22*abs(u-.5))})}
    fr.sort((p,q)=>abs(q.a+PI/2)-abs(p.a+PI/2));
    for(const f of fr)frond(x,R,f.a,f.L,leaf,cd,cl,o.droop||.09);
    x.fillStyle='#6b4524';for(let i=0;i<11;i++){x.beginPath();x.arc((R()-.5)*16,4+R()*10,2.3+R()*1.2,0,TAU);x.fill()}
    x.fillStyle=cd[0];blobP(x,R,0,0,8);x.fill();
  },{w:2*r,h:2*r,ox:r,oy:r,seed:o.seed||3});
}
// draw a swaying crown {L,cx,cy,s,ph}
function crown(x,p,t){x.save();x.translate(p.cx,p.cy);x.rotate(sin(t*.85+p.ph)*.035+sin(t*2.1+p.ph*2)*.008);const s=p.s||1;x.drawImage(p.L.c,-p.L.ox*s,-p.L.oy*s,p.L.w*s,p.L.h*s);x.restore()}
// curved ringed trunk from base b to crown c
function trunk(x,R,b,c,w0=13,w1=8,bend=0,col=C.trunk,sh=C.trunkS){
  const q=[(b[0]+c[0])/2+bend,(b[1]+c[1])/2],len=Math.hypot(c[0]-b[0],c[1]-b[1]),N=Math.max(8,Math.round(len/9)),A=[],Z=[];
  const Q=t=>[(1-t)**2*b[0]+2*(1-t)*t*q[0]+t*t*c[0],(1-t)**2*b[1]+2*(1-t)*t*q[1]+t*t*c[1]];
  for(let i=0;i<=N;i++){const t=i/N,p=Q(t),p2=Q(min(1,t+.01)),p1=Q(max(0,t-.01)),dx=p2[0]-p1[0],dy=p2[1]-p1[1],m=Math.hypot(dx,dy)||1,nx=-dy/m,ny=dx/m,w=lerp(w0,w1,t)/2;
    A.push([p[0]+nx*w,p[1]+ny*w]);Z.push([p[0]-nx*w,p[1]-ny*w])}
  F(x,A.concat(Z.slice().reverse()),col);
  const M=[];for(let i=0;i<=N;i++)M.push(L2(A[i],Z[i],.45));F(x,A.concat(M.slice().reverse()),sh);
  for(let i=1;i<N;i++){x.strokeStyle=sh;x.globalAlpha=.75;x.lineWidth=1.3;x.beginPath();x.moveTo(A[i][0],A[i][1]);const m=L2(A[i],Z[i],.5);x.lineTo(m[0],m[1]+2.2);x.lineTo(Z[i][0],Z[i][1]);x.stroke()}
  x.globalAlpha=1;
}
// Italian cypress: tall flame shape, lit on the left
function cypress(x,R,cx,by,h,w,o={}){
  const n=22,Lp=[],Rp=[],wf=f=>w*Math.pow(sin(PI*(.1+f*.9)),.85)*(1-f*.1);
  for(let i=0;i<=n;i++){const f=i/n,y=by-f*h,ww=wf(f)/2;Lp.push([cx-ww+(R()-.5)*3,y]);Rp.push([cx+ww+(R()-.5)*3,y])}
  const shape=Lp.concat(Rp.reverse());
  F(x,shape,o.c||'#24432e');
  const lit=[];for(let i=0;i<=n;i++){const f=i/n;lit.push([cx-wf(f)*.08+(R()-.5)*3,by-f*h])}
  F(x,Lp.concat(lit.reverse()),o.l||'#3a6a45');
  speck(x,R,shape,['#1a3524','#4d7d52','#2e5639'],Math.round(h*1.6),[1.2,3]);
  x.fillStyle='#4a3522';x.fillRect(cx-2.5,by-4,5,8);
}
// rounded tree / shrub (olive, bush): cluster of blobs, light from upper left
function bush(x,R,cx,cy,r,cols=[C.g1,C.g2,C.g3,C.g4],o={}){
  if(o.trunk){x.fillStyle=o.tc||C.trunkS;x.beginPath();x.moveTo(cx-3,cy+r*.4);x.lineTo(cx+3,cy+r*.4);x.lineTo(cx+5,cy+o.trunk);x.lineTo(cx-5,cy+o.trunk);x.fill()}
  const n=o.n||9;
  for(let i=0;i<n;i++){const t=i/n,bx=cx+(R()-.5)*r*1.3,by=cy+(R()-.5)*r*.7+(1-t)*r*.15;
    x.fillStyle=cols[Math.min(cols.length-1,Math.floor(t*cols.length))];blobP(x,R,bx-t*r*.15,by-t*r*.2,r*(.42+R()*.25));x.fill()}
}
function tufts(x,R,x0,x1,y0,y1,n,cols=['#9a9a5a','#7d8a4a','#b7a76a','#6f7d44']){
  x.lineCap='round';
  for(let i=0;i<n;i++){const bx=lerp(x0,x1,R()),by=lerp(y0,y1,R()),h=6+R()*12;x.strokeStyle=pick(R,cols);x.lineWidth=1.4;x.beginPath();
    for(let j=0;j<6;j++){const a=-PI/2+(j/5-.5)*1.4+(R()-.5)*.3;x.moveTo(bx,by);x.quadraticCurveTo(bx+cos(a)*h*.4,by+sin(a)*h*.7,bx+cos(a)*h*.8,by+sin(a)*h)}x.stroke()}
}
// tiny distant palm silhouette
function farPalm(x,R,cx,by,h,col='#a9b58f'){
  x.strokeStyle=col;x.lineWidth=2;x.lineCap='round';x.beginPath();x.moveTo(cx,by);x.quadraticCurveTo(cx+3,by-h*.5,cx+1,by-h);x.stroke();
  x.lineWidth=2.4;for(let i=0;i<7;i++){const a=-PI/2+(i/6-.5)*2.9;x.beginPath();x.moveTo(cx+1,by-h);x.quadraticCurveTo(cx+1+cos(a)*h*.25,by-h+sin(a)*h*.25-3,cx+1+cos(a)*h*.4,by-h+sin(a)*h*.3+h*.12);x.stroke()}
}
// stepped (Babylonian) or plain merlons along y between x0..x1
function crenel(x,x0,x1,y,col,w=10,step=14,stepped=false){
  x.fillStyle=col;for(let xx=x0;xx+w<=x1+.1;xx+=step){
    if(stepped)P(x,[[xx,y],[xx,y-3],[xx+w*.2,y-3],[xx+w*.2,y-6],[xx+w*.4,y-6],[xx+w*.4,y-9],[xx+w*.6,y-9],[xx+w*.6,y-6],[xx+w*.8,y-6],[xx+w*.8,y-3],[xx+w,y-3],[xx+w,y]]);
    else P(x,RC(xx,y-w*.9,xx+w,y+.5));x.fill()}
}

// ---- water -----------------------------------------------------------------
// Returns frame fn (x,t). Texture of brush dabs, redrawn in rows with sine
// offsets so it ripples and reflections break up. o.refl: [{x,w,c,h,n,a}]
function water(B,R,y0,o={}){
  const M=50,h=1000-y0,cols=o.cols||[C.w5,C.w4,C.w3,C.w2,C.w1];
  const tex=B.layer(x=>{
    const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,o.top||'#d6e7ea');g.addColorStop(1,o.bot||'#a6cfe4');x.fillStyle=g;x.fillRect(-M,0,1000+2*M,h);
    for(const r of o.refl||[]){const n=r.n||160;for(let i=0;i<n;i++){const yy=Math.pow(R(),1.3)*r.h,w=5+R()*22;x.globalAlpha=(r.a||.7)*(1-yy/r.h);x.fillStyle=r.c;x.fillRect(r.x+(R()-.5)*r.w*(1-yy/r.h*.35)-w/2,yy,w,1.4+R()*2.6)}}
    x.globalAlpha=1;
    const n=o.n||Math.round(h*(o.dens||9));
    for(let i=0;i<n;i++){const yy=Math.pow(R(),.75)*h,dp=yy/h;let ci=Math.floor((dp*.9+R()*.5)*(cols.length-1)*.85);ci=clamp(ci,0,cols.length-1);
      x.fillStyle=cols[ci];const len=(8+R()*34)*(.45+dp),th=(1+R()*2)*(.55+dp*.9);x.fillRect(-M+R()*(1000+2*M),yy,len,th)}
    x.fillStyle=o.gap||'rgba(248,243,230,.85)';for(let i=0;i<h*1.4;i++){x.fillRect(-M+R()*(1000+2*M),R()*h,4+R()*16,1+R()*1.4)}
  },{w:1000+2*M,h,ox:M,seed:o.seed||5});
  const sp=[];for(let i=0;i<(o.sparks??26);i++)sp.push([R()*1000,y0+Math.pow(R(),.8)*h,R()*TAU,6+R()*14]);
  const amp=o.amp||1;
  return(x,t)=>{const k=B.k,rh=6;
    for(let y=0;y<h;y+=rh){const dp=y/h,off=amp*(sin(t*1.25+y*.12)*(.6+dp*3.2)+sin(t*.55-y*.045)*(.8+dp*2.4)),sh=min(rh+.8,h-y);
      x.drawImage(tex.c,(M-off)*k,y*k,1000*k,sh*k,0,y0+y,1000,sh)}
    x.fillStyle=o.spark||'#fbf8ef';
    for(const[sx,sy,ph,w]of sp){const a=Math.pow(max(0,sin(t*1.6+ph)),6);if(a<.02)continue;x.globalAlpha=a*.9;x.fillRect(sx+sin(t*.3+ph)*6,sy,w,1.6)}
    x.globalAlpha=1};
}
// speckled grey smoke puff sprite (origin at centre, ~120x90 units)
function puffSprite(B,R,cols=['#9c968e','#b4ada3','#847e77','#cfc8bc']){
  return B.layer(x=>{for(let i=0;i<460;i++){const a=R()*TAU,r=Math.pow(R(),.6)*40;x.globalAlpha=.25+R()*.5;x.fillStyle=cols[i%cols.length];x.fillRect(cos(a)*r*1.3,sin(a)*r*.8,3+R()*9,1.5+R()*2.5)}},{w:130,h:100,ox:65,oy:50,seed:9});
}

// ---- animated figures (vector, drawn per frame) ----------------------------
function bird(x,X,Y,s,t,ph,c='#3a322b'){const f=sin(t*7+ph);x.strokeStyle=c;x.lineWidth=1.5;x.lineCap='round';x.beginPath();x.moveTo(X-s,Y-f*s*.6);x.quadraticCurveTo(X-s*.4,Y-s*.35,X,Y);x.quadraticCurveTo(X+s*.4,Y-s*.35,X+s,Y-f*s*.6);x.stroke()}
// list of {x,y,v,s,p,a}: start x, height, speed (units/s, may be negative), size, phase, bob amplitude
function flock(x,t,list,c){for(const b of list){const X=(((t*b.v+b.x)%1300)+1300)%1300-150;bird(x,X,b.y+sin(t*.6+b.p)*(b.a||8),b.s||6,t,b.p,c)}}
// person, feet at (X,Y), height h. o:{c robe,hd headcloth,skin,walk,sp,ph,dir,sash,load}
function fig(x,X,Y,h,o={},t=0){
  const s=h/40,w=o.walk?t*(o.sp||5.5)+(o.ph||0):0,sw=o.walk?sin(w):sin(t*.7+(o.ph||0))*.08,bob=o.walk?abs(cos(w))*.6:0,sk=o.skin||C.skin,rc=o.c||C.red;
  x.save();x.translate(X,Y);x.scale(s*(o.dir||1),s);x.lineCap='round';
  x.strokeStyle=sk;x.lineWidth=2.4;x.beginPath();x.moveTo(-1.2,-12);x.lineTo(-1.2+sw*4.5,0);x.moveTo(1.2,-12);x.lineTo(1.2-sw*4.5,0);x.stroke();
  x.translate(0,-bob);
  x.lineWidth=2;x.beginPath();x.moveTo(0,-29);x.lineTo(-sw*5+.5,-18);x.stroke();
  x.fillStyle=rc;x.beginPath();x.moveTo(-4,-31.5);x.lineTo(4,-31.5);x.lineTo(6.6,-8.5);x.lineTo(-6.2,-8.5);x.closePath();x.fill();
  x.fillStyle='rgba(40,20,10,.2)';x.beginPath();x.moveTo(1.5,-31.5);x.lineTo(4,-31.5);x.lineTo(6.6,-8.5);x.lineTo(2.6,-8.5);x.closePath();x.fill();
  if(o.sash){x.fillStyle=o.sash;x.fillRect(-4.6,-22,9.8,2.2)}
  x.strokeStyle=rc;x.lineWidth=2.6;x.beginPath();x.moveTo(0,-29.5);x.lineTo(sw*5,-19);x.stroke();
  x.fillStyle=sk;x.beginPath();x.arc(sw*5,-18.6,1.3,0,TAU);x.fill();
  x.beginPath();x.arc(0,-35.3,3.7,0,TAU);x.fill();
  if(o.hd){x.fillStyle=o.hd;x.beginPath();x.arc(0,-35.8,4.1,PI*1.02,PI*2.1);x.lineTo(3.2,-31.5);x.lineTo(-3.6,-34);x.closePath();x.fill()}
  if(o.load){x.fillStyle=o.load;x.beginPath();x.ellipse(0,-41.5,5,2.6,0,0,TAU);x.fill()}
  x.restore();
}
// dromedary facing right, feet at (X,Y). o:{rider,blanket,robe}
function camel(x,X,Y,s,t,ph=0,o={}){
  const w=t*3.1+ph,bob=abs(sin(w))*1.3;
  x.save();x.translate(X,Y);x.scale(s,s);x.lineCap='round';
  const leg=(hx,a,col)=>{x.strokeStyle=col;x.lineWidth=3.6;const kx=hx+sin(a)*7,lift=max(0,cos(a+.6))*2.5;x.beginPath();x.moveTo(hx,-29);x.lineTo(kx,-14);x.lineTo(kx+sin(a)*5,-lift);x.stroke()};
  leg(12,sin(w+PI)*.5,'#8e6640');leg(-15,sin(w+PI)*.5,'#8e6640');
  x.translate(0,-bob);
  x.fillStyle='#c3925a';x.beginPath();x.moveTo(-27,-34);x.bezierCurveTo(-26,-48,-16,-60,-6,-58);x.bezierCurveTo(2,-57,8,-46,14,-42);
  x.bezierCurveTo(20,-44,24,-52,27,-60);x.bezierCurveTo(29,-66,36,-67,39,-63);x.lineTo(44,-59);x.lineTo(43,-55);x.lineTo(35,-55);
  x.bezierCurveTo(31,-52,27,-44,22,-34);x.bezierCurveTo(18,-27,10,-25,2,-25);x.lineTo(-18,-26);x.bezierCurveTo(-25,-27,-28,-29,-27,-34);x.closePath();x.fill();
  x.fillStyle='rgba(90,55,25,.25)';x.beginPath();x.moveTo(-24,-30);x.lineTo(16,-30);x.lineTo(10,-25);x.lineTo(-18,-26);x.closePath();x.fill();
  x.strokeStyle='#8e6640';x.lineWidth=1.6;x.beginPath();x.moveTo(-27,-36);x.quadraticCurveTo(-31,-30,-30,-24);x.stroke();
  x.fillStyle=C.ink;x.beginPath();x.arc(37,-62,1,0,TAU);x.fill();
  if(o.blanket){x.fillStyle=o.blanket;x.beginPath();x.moveTo(-17,-50);x.quadraticCurveTo(-6,-62,4,-51);x.lineTo(2,-40);x.lineTo(-15,-40);x.closePath();x.fill()}
  if(o.rider){x.fillStyle=o.robe||C.white;x.beginPath();x.moveTo(-11,-56);x.lineTo(-1,-56);x.lineTo(-4,-71);x.lineTo(-8,-71);x.closePath();x.fill();
    x.fillStyle=C.skin;x.beginPath();x.arc(-6,-74,3,0,TAU);x.fill();x.fillStyle=o.hd||C.white;x.beginPath();x.arc(-6,-75,3.2,PI,TAU);x.fill()}
  x.translate(0,bob);
  leg(15,sin(w)*.5,'#b5844e');leg(-12,sin(w)*.5,'#b5844e');
  x.restore();
}
// sailing boat on waterline (X,Y). o:{sail,hull,dir:1|-1,oars}
function boat(x,X,Y,s,t,ph=0,o={}){
  const bob=sin(t*1.6+ph)*1.1,rock=sin(t*1.1+ph)*.035;
  x.save();x.translate(X,Y+bob);x.rotate(rock);x.scale(s*(o.dir||1),s);
  x.fillStyle='rgba(25,55,85,.32)';x.fillRect(-18,2,36,2);x.fillRect(-12,6,24,1.6);
  x.fillStyle=o.hull||'#4a3426';x.beginPath();x.moveTo(-22,-7);x.quadraticCurveTo(-18,1,-10,1.5);x.lineTo(12,1.5);x.quadraticCurveTo(19,0,24,-9);x.lineTo(20,-6);x.lineTo(-18,-5);x.closePath();x.fill();
  x.fillStyle='rgba(255,255,255,.18)';x.fillRect(-17,-5,36,1.2);
  if(o.oars){x.strokeStyle='#5a4030';x.lineWidth=1.2;const a=sin(t*2.5+ph)*.4;for(let i=-1;i<=1;i++){x.beginPath();x.moveTo(i*8,-4);x.lineTo(i*8-6+a*6,7);x.stroke()}}
  if(o.sail!==null){x.strokeStyle='#3a2a1e';x.lineWidth=1.4;x.beginPath();x.moveTo(1,-5);x.lineTo(1,-40);x.stroke();
    x.beginPath();x.moveTo(-13,-37);x.lineTo(15,-37);x.stroke();
    x.fillStyle=o.sail||'#efe6d2';x.beginPath();x.moveTo(-12,-36);x.lineTo(14,-36);x.quadraticCurveTo(17+sin(t*.9+ph)*1.5,-22,13,-11);x.lineTo(-10,-11);x.quadraticCurveTo(-8,-22,-12,-36);x.closePath();x.fill();
    x.fillStyle='rgba(60,40,20,.15)';x.fillRect(1,-36,13,25)}
  x.restore();
}
// flickering flame, base (X,Y), height s
function flame(x,X,Y,s,t,ph=0){
  const tongue=(w,h,c,dx)=>{x.fillStyle=c;x.beginPath();x.moveTo(X-w+dx,Y);x.quadraticCurveTo(X-w*.9+dx,Y-h*.55,X+dx+sin(t*9+ph)*w*.35,Y-h);x.quadraticCurveTo(X+w*.9+dx,Y-h*.55,X+w+dx,Y);x.closePath();x.fill()};
  const h=s*(1+.22*sin(t*11+ph)+.12*sin(t*17.3+ph*2));
  tongue(s*.42,h,'#e2672a',0);tongue(s*.3,h*.8,'#f2a33b',sin(t*7+ph)*s*.05);tongue(s*.17,h*.5,'#fbe08a',0);
}
