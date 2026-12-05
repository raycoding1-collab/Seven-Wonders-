// Mausoleum at Halicarnassus: podium with painted friezes, Ionic colonnade,
// 24-step pyramid roof and the bronze quadriga, on a terrace above the
// harbour of Halicarnassus, flanked by cypress.
// Motion: harbour ripples, boats sail and bob, people stroll, birds pass.
{
const VS=[2900,590];// side faces recede toward a far vanishing point
const sd=(p,f)=>L2(p,VS,f);
// side face of a box: front-right edge from (xr,y0) to (xr,y1), depth f
function sideF(x,xr,y0,y1,f,c){F(x,[[xr,y0],sd([xr,y0],f),sd([xr,y1],f),[xr,y1]],c)}
// fighting figures for a frieze band; h figure height, baseline y
function fighters(x,R,x0,x1,y,h,c,c2){
  x.lineCap='round';let i=0;
  for(let fx=x0+h*.5;fx<x1-h*.4;fx+=h*.95,i++){const d=i%2?1:-1,s=h/16;x.strokeStyle=i%3===2?c2:c;x.fillStyle=x.strokeStyle;x.lineWidth=1.5*s;
    x.beginPath();x.moveTo(fx-3*s*d,y);x.lineTo(fx,y-6*s);x.lineTo(fx+4*s*d,y);x.moveTo(fx,y-6*s);x.lineTo(fx+d*1.2*s,y-12*s);
    x.moveTo(fx+d*1.2*s,y-11*s);x.lineTo(fx+d*7*s,y-14*s+(i%4)*s);x.stroke();
    x.beginPath();x.arc(fx+d*1.6*s,y-14.2*s,1.7*s,0,TAU);x.fill();
    if(i%2===0){x.beginPath();x.arc(fx-d*2.6*s,y-9*s,3*s,0,TAU);x.fill()}}
}
// small standing marble statue, feet at (X,Y)
function statuette(x,X,Y,h,lit,sh,i=0){x.fillStyle=sh;x.fillRect(X-h*.24,Y-h*.08,h*.48,h*.08);x.fillStyle=lit;x.beginPath();x.moveTo(X-h*.17,Y-h*.76);x.lineTo(X+h*.17,Y-h*.76);x.lineTo(X+h*.2,Y-h*.08);x.lineTo(X-h*.2,Y-h*.08);x.closePath();x.fill();
  x.beginPath();x.arc(X,Y-h*.87,h*.1,0,TAU);x.fill();x.fillStyle=sh;x.fillRect(X+h*.03,Y-h*.76,h*.17,h*.68);
  x.strokeStyle=lit;x.lineWidth=h*.08;x.lineCap='round';x.beginPath();x.moveTo(X-h*.15,Y-h*.72);x.lineTo(X-h*.26,i%2?Y-h*.98:Y-h*.45);x.stroke()}
// horse facing left, hooves at (0,0) before transform
function horse(x,X,Y,s,c,cs,cl,up,ph){
  x.save();x.translate(X,Y);x.scale(s,s);x.lineCap='round';x.lineJoin='round';
  const leg=(pts,col)=>{x.strokeStyle=col;x.lineWidth=3.4;x.beginPath();x.moveTo(pts[0][0],pts[0][1]);for(const p of pts.slice(1))x.lineTo(p[0],p[1]);x.stroke()};
  leg([[16,-22],[19,-11],[17,0]],cs);leg([[-14,-22],[-15,-10],[-14,0]],cs);
  x.strokeStyle=cs;x.lineWidth=2.6;x.beginPath();x.moveTo(25,-33);x.quadraticCurveTo(34,-26,30,-10);x.stroke();
  x.fillStyle=c;smoothP(x,[[-24,-30],[-16,-39],[4,-37],[20,-38],[27,-31],[25,-23],[12,-19],[-12,-19],[-23,-23]]);x.fill();
  x.fillStyle=c;P(x,[[-11,-37],[-19,-50],[-25,-56],[-37,-46],[-39,-42],[-35,-40],[-27,-44],[-24,-38],[-22,-27]]);x.fill();
  x.fillStyle=cl;P(x,[[-16,-38],[-21,-50],[-26,-55],[-35,-47],[-27,-48],[-22,-42],[-21,-33]]);x.fill();
  x.fillStyle=cs;x.beginPath();x.moveTo(-12,-39);x.lineTo(-20,-52);x.lineTo(-24,-58);x.lineTo(-23,-50);x.lineTo(-16,-42);x.closePath();x.fill();
  P(x,[[-23,-55],[-22,-61],[-20,-55]]);x.fill();
  x.fillStyle=cl;smoothP(x,[[-20,-34],[-12,-38],[6,-36],[12,-34],[-4,-32],[-16,-30]]);x.fill();
  if(up)leg([[-18,-22],[-25,-14],[-30,-16]],c);else leg([[-18,-22],[-19,-11],[-20,0]],c);
  leg([[20,-22],[24,-11],[23,0]],c);
  x.restore();
}
SC.mausoleum=(B,R)=>{
  const mar='#efe5cf',marS='#cdbf9f',marD='#a8987a',blue='#3d6a96',gold=C.gold;
  const sc=B.layer(x=>{
    skyW(x,560);
    const sk=x.createLinearGradient(0,0,0,560);sk.addColorStop(0,'rgba(150,186,206,.34)');sk.addColorStop(.75,'rgba(190,210,212,.12)');sk.addColorStop(1,'rgba(230,225,200,0)');x.fillStyle=sk;x.fillRect(0,0,1000,560);
    for(let i=0;i<5;i++){const cy=60+R()*200,cx=R()*1000;x.fillStyle='rgba(250,247,238,.55)';blobP(x,R,cx,cy,30+R()*40,10,.4,.28);x.fill()}
    // far hills, pale
    F(x,wob([[0,560],[60,536],[150,522],[240,534],[330,552],[420,560],[520,548],[600,530],[700,518],[790,528],[880,540],[1000,530],[1000,660],[0,660]],R,1.5,22),'#d5d3b8');
    speck(x,R,RC(0,515,1000,640),['#c9c8aa','#dcdbc3','#c4c3a3'],700,[1,3],.8);
    // nearer hills on both sides
    F(x,wob([[0,586],[70,570],[150,574],[250,600],[330,630],[350,660],[0,660]],R,1.5,18),'#c2c49f');
    F(x,wob([[1000,580],[930,568],[850,578],[760,602],[680,632],[660,660],[1000,660]],R,1.5,18),'#c2c49f');
    speck(x,R,[[0,570],[350,570],[350,660],[0,660]],['#b3b68f','#cfd0ad','#a9ad86'],350,[1,3]);
    speck(x,R,[[650,570],[1000,570],[1000,660],[650,660]],['#b3b68f','#cfd0ad','#a9ad86'],350,[1,3]);
    // white cube houses on the slopes
    const houses=(x0,x1,ybase,n,slope)=>{for(let i=0;i<n;i++){const hx=lerp(x0,x1,R()),hy=ybase+(hx-x0)*slope+R()*20,w=10+R()*12,h=7+R()*8;
      F(x,RC(hx,hy-h,hx+w,hy),'#f6f1e6');F(x,RC(hx+w,hy-h+1,hx+w+w*.35,hy),'#d8cfbd');F(x,RC(hx-.6,hy-h-1.6,hx+w+w*.35,hy-h),'#c9bda5');
      if(R()<.7){x.fillStyle='#6b5d4c';x.fillRect(hx+w*.3,hy-h*.55,1.8,2.4)}if(R()<.3){x.fillStyle='#3d6a96';x.fillRect(hx+w*.65,hy-h*.6,1.6,2.6)}}};
    houses(20,300,582,16,.16);houses(30,200,612,8,.12);
    houses(700,990,618,15,-.17);houses(800,990,600,8,-.1);
    for(let i=0;i<9;i++){const tx=R()<.5?20+R()*290:700+R()*280;x.fillStyle=pick(R,['#7d8a5e','#8f9b6b','#6f7d55']);blobP(x,R,tx,600+R()*40,4+R()*4,8,.3,.8);x.fill()}
    // terrace plaza
    const tr=RC(0,640,1000,822),g=x.createLinearGradient(0,640,0,822);g.addColorStop(0,'#e2d6bb');g.addColorStop(1,'#ece2cb');x.fillStyle=g;P(x,tr);x.fill();
    for(let i=0;i<9;i++){const yy=640+Math.pow(i/9,1.4)*182;line(x,[[0,yy],[1000,yy]],'#cdbd9c',.9+i*.12,.55)}
    for(let i=-14;i<=14;i++){const bx=500+i*80;line(x,[[500+i*24,640],[bx,822]],'#cdbd9c',.8,.4)}
    speck(x,R,tr,['#d8c9a8','#f3ead6','#cfbf9c'],1600,[1,3]);
    F(x,[[420,700],[580,700],[640,822],[360,822]],'rgba(200,180,140,.18)');
    line(x,[[420,700],[360,822]],'#c9b693',1.2,.6);line(x,[[580,700],[640,822]],'#c9b693',1.2,.6);
    for(const[cx,by,h]of[[208,722,236],[256,716,268],[758,716,270],[806,722,226]])F(x,[[cx-8,by],[cx+14,by],[cx+h*.42,by+14],[cx+h*.34,by+18]],'rgba(110,100,70,.16)');
    // stone benches and a small altar on the terrace
    for(const[bx,by]of[[130,770],[820,770]]){F(x,RC(bx,by-8,bx+56,by),'#efe6d2');F(x,RC(bx,by-3,bx+56,by),'#cdbd9c');F(x,RC(bx+4,by,bx+10,by+6),'#b8a681');F(x,RC(bx+46,by,bx+52,by+6),'#b8a681')}
    // shadow cast by the monument to the right
    F(x,[[700,700],[850,700],[930,722],[790,724]],'rgba(150,120,80,.2)');
    // retaining wall
    F(x,RC(0,822,1000,868),'#d5c4a0');
    for(let r=0;r<2;r++){const y=828+r*20;line(x,[[0,y],[1000,y]],'#a8946f',1.1,.7);
      for(let bx=(r?-30:0)+R()*10;bx<1000;bx+=44+R()*26)line(x,[[bx,y],[bx,y+20]],'#a8946f',1,.6)}
    speck(x,R,RC(0,822,1000,868),['#c4b28d','#e3d5b7','#b39f7a'],700,[1,3]);
    F(x,RC(0,818,1000,826),'#f4ecd8');F(x,RC(0,826,1000,829),'rgba(120,95,60,.35)');
    F(x,RC(0,864,1000,868),'rgba(90,70,45,.3)');
    // olive trees, further out
    for(const[ox,oy,r]of[[95,690,46],[38,712,34],[905,688,44],[970,708,32]]){x.fillStyle='rgba(120,100,70,.2)';x.beginPath();x.ellipse(ox+14,oy+r*.9,r*.8,5,0,0,TAU);x.fill();
      bush(x,R,ox,oy,r,['#5f6e4c','#76865c','#93a176','#b2bc95'],{trunk:r*.95,tc:'#6b5a44',n:12})}
  },{seed:51});
  // ---------- the Mausoleum ----------
  const mon=B.layer(x=>{
    const f0=.0095;
    // base steps
    const s1=RC(290,688,710,700),s2=RC(302,676,698,688);
    F(x,s1,'#e6dcc6');F(x,RC(290,688,710,691),'#f8f3e8');sideF(x,710,688,700,f0*1.1,marD);
    F(x,s2,'#ece3cf');F(x,RC(302,676,698,679),'#f8f3e8');sideF(x,698,676,688,f0*1.05,marD);
    // podium
    const pd=RC(318,472,682,676);F(x,pd,mar);sideF(x,682,472,676,f0,marS);
    for(let y=520,r=0;y<596;y+=19,r++){line(x,[[318,y],[682,y]],'#cbbfa6',1,.8);for(let bx=318+(r%2?18:0);bx<682;bx+=36)line(x,[[bx,y],[bx,y+19]],'#cbbfa6',.9,.7)}
    for(let y=616,r=0;y<660;y+=19,r++){line(x,[[318,y],[682,y]],'#cbbfa6',1,.8);for(let bx=318+(r%2?18:0);bx<682;bx+=36)line(x,[[bx,y],[bx,y+19]],'#cbbfa6',.9,.7)}
    speck(x,R,pd,['#e3dac6','#faf6ec','#d6ccb5'],900,[1,2.6]);
    // podium crown moulding, Amazonomachy frieze, red band, base moulding
    F(x,RC(314,472,686,480),'#faf5ea');F(x,RC(314,480,686,483),marD);sideF(x,686,472,483,f0,marS);
    F(x,RC(318,484,682,510),blue);fighters(x,R,322,678,508,20,'#e2b74e','#f2cf6c');
    sideF(x,682,484,510,f0,'#2c4f73');line(x,[[318,510],[682,510]],'#f2e9d6',1.6);
    F(x,RC(318,598,682,612),'#9b4a32');F(x,RC(318,598,682,600),'#c46a48');sideF(x,682,598,612,f0,'#7a3826');
    for(let bx=322;bx<678;bx+=10){x.fillStyle='#e9c97a';x.fillRect(bx,603,4,4)}
    F(x,RC(314,660,686,676),'#e9e0cc');F(x,RC(314,660,686,663),'#faf5ea');sideF(x,686,660,676,f0,marD);
    // colonnade storey: stylobate, dark cella wall, columns, statues
    F(x,RC(322,462,678,474),'#efe7d6');F(x,RC(322,462,678,465),'#fbf7ee');sideF(x,678,462,474,f0,marS);
    const ig=x.createLinearGradient(0,370,0,462);ig.addColorStop(0,'#4a4038');ig.addColorStop(1,'#6e6254');x.fillStyle=ig;x.fillRect(326,370,350,92);
    sideF(x,676,370,462,f0*.95,'#5a4e43');
    for(let i=0;i<3;i++){const p=sd([678,0],f0*(.25+i*.33))[0];F(x,RC(p-2.5,378,p+2.5,458),'#cbbfa6')}
    for(let i=0;i<8;i++){const gx=342+(i+.5)*39.5;statuette(x,gx,462,30,'#efe8d8','#b9ad95',i)}
    for(let i=0;i<9;i++){const cx=342+i*39.5;
      F(x,RC(cx-6,456,cx+6,462),'#f4eee0');F(x,RC(cx-4.8,382,cx+4.8,456),mar);F(x,RC(cx+.8,382,cx+4.8,456),marS);
      line(x,[[cx-2,383],[cx-2,455]],'#d8ccb4',.8,.8);line(x,[[cx+2.6,383],[cx+2.6,455]],'#b3a68c',.8,.8);
      F(x,RC(cx-9,375,cx+9,382),'#f6f0e3');
      for(const d of[-1,1]){x.fillStyle=d<0?'#f6f0e3':marS;x.beginPath();x.arc(cx+d*8.5,380,3.6,0,TAU);x.fill();x.fillStyle=marD;x.beginPath();x.arc(cx+d*8.5,380,1.2,0,TAU);x.fill()}
      F(x,RC(cx-10,372,cx+10,375),'#fbf7ee')}
    // entablature: architrave, blue frieze, cornice with dentils
    F(x,RC(324,358,676,372),'#ede5d3');line(x,[[324,363],[676,363]],'#cbbfa6',1,.8);line(x,[[324,367.5],[676,367.5]],'#cbbfa6',1,.8);sideF(x,676,358,372,f0,marS);
    F(x,RC(324,344,676,358),blue);fighters(x,R,326,674,357,12,'#e2b74e','#f2cf6c');sideF(x,676,344,358,f0,'#2c4f73');
    F(x,RC(320,336,680,344),'#f3ecdd');for(let dx=322;dx<678;dx+=6)F(x,RC(dx,338,dx+3.2,343),'#c9bca2');
    F(x,RC(314,324,686,336),'#faf6ec');F(x,RC(314,333,686,336),'#d0c3a8');sideF(x,686,324,336,f0,marS);
    speck(x,R,RC(314,324,686,372),['#e3dac6','#faf6ec','#d6ccb5'],260,[.8,2]);
    // 24-step pyramid roof
    const N=24,hS=(324-221)/N;
    for(let i=0;i<N;i++){const w=lerp(340,160,i/(N-1)),y1=324-i*hS,y0=y1-hS,x0=500-w/2,x1=500+w/2,f=f0*(w/364);
      F(x,RC(x0,y0,x1,y1+.3),i%2?'#e6dcc5':'#f1e9d7');F(x,RC(x0,y0,x0+w*.06,y1+.3),'rgba(255,252,240,.5)');sideF(x,x1,y0,y1+.3,f,i%2?'#bfb193':'#cbbd9f');
      line(x,[[x0,y0+.5],[x1,y0+.5]],'#fffbf2',1,.95);line(x,[[x0,y1-.4],[x1,y1-.4]],'#a99a7c',.9,.7)}
    speck(x,R,[[330,324],[670,324],[580,221],[420,221]],['#e0d7c3','#fbf8f0','#cfc4ab'],400,[.8,2]);
    line(x,[[330,324],[420,221],[580,221],[670,324]],'rgba(150,130,100,.5)',1);
    const lg=x.createLinearGradient(318,0,682,0);lg.addColorStop(0,'rgba(255,252,240,.16)');lg.addColorStop(.5,'rgba(255,252,240,0)');lg.addColorStop(1,'rgba(110,90,60,.09)');
    x.fillStyle=lg;P(x,[[330,324],[420,221],[580,221],[670,324]]);x.fill();x.fillRect(318,510,364,166);
    // quadriga plinth
    F(x,RC(412,206,588,221),'#ebe2cf');F(x,RC(412,206,588,209),'#fbf7ee');sideF(x,588,206,221,f0*.45,marS);
    // the bronze quadriga: chariot first, then horses far to near
    const hc=[['#6b5a3e','#4e4029','#8a7450'],['#94805a','#6b5a3e','#b39b70'],['#7a6544','#55452d','#9c8459'],['#8b7350','#5e4c33','#ad9364']];
    // charioteers: Mausolus and Artemisia
    x.save();x.translate(500,208);x.scale(1.3,1.3);x.translate(-500,-208);
    for(const[fx,h,c]of[[548,44,'#7a6544'],[534,40,'#94805a']]){F(x,[[fx-4.5,208-h*.76],[fx+4.5,208-h*.76],[fx+6,196],[fx-6,196]],c);F(x,[[fx+1,208-h*.76],[fx+4.5,208-h*.76],[fx+6,196],[fx+1.5,196]],'#5e4c33');
      x.fillStyle=c;x.beginPath();x.arc(fx,208-h*.86,4,0,TAU);x.fill()}
    line(x,[[548,175],[532,178],[505,170]],'#6b5a3e',1.4);
    F(x,[[520,196],[566,196],[568,180],[556,178],[548,190],[522,188]],'#7a6544');F(x,[[548,190],[556,178],[568,180],[566,196],[548,196]],'#5e4c33');
    x.strokeStyle='#4e4029';x.lineWidth=2.4;x.beginPath();x.arc(546,196,11,0,TAU);x.stroke();
    x.lineWidth=1.2;for(let k=0;k<4;k++){const a=k*PI/4;x.beginPath();x.moveTo(546+cos(a)*11,196+sin(a)*11);x.lineTo(546-cos(a)*11,196-sin(a)*11);x.stroke()}
    line(x,[[522,192],[490,186]],'#5e4c33',2);
    for(let i=3;i>=0;i--){const c=hc[i];horse(x,474+i*5,208-(3-i)*1.6,1.04,c[0],c[1],c[2],i%2===0,i)}
    x.restore();
    // stone lions on the lower step, facing outward
    for(const[lx,d]of[[300,-1],[700,1]]){x.save();x.translate(lx,688);x.scale(d*1.5,1.5);
      x.fillStyle='rgba(90,70,40,.3)';x.beginPath();x.ellipse(2,0,18,1.6,0,0,TAU);x.fill();
      const lg=(a,b,c)=>line(x,[a,b],c,3.2);
      lg([-10,-9],[-11,0],'#a8946f');lg([8,-9],[9,0],'#a8946f');
      x.fillStyle='#e4d6b5';smoothP(x,[[-14,-16],[0,-17],[12,-17],[16,-12],[12,-7],[-12,-7],[-16,-11]]);x.fill();
      x.fillStyle='#bba783';smoothP(x,[[-14,-10],[0,-9],[12,-9],[13,-7],[-12,-6]]);x.fill();
      line(x,[[-15,-14],[-20,-18],[-22,-12],[-20,-9]],'#bba783',1.4);
      lg([-7,-9],[-7,0],'#d8c8a4');lg([11,-9],[13,0],'#d8c8a4');
      x.fillStyle='#c9b48a';x.beginPath();x.ellipse(13,-16,7.5,8,0,0,TAU);x.fill();
      x.fillStyle='#e8dcbf';P(x,[[14,-20],[22,-18],[23,-13],[16,-11]]);x.fill();
      x.fillStyle='#4a3a2a';x.beginPath();x.arc(18,-17.5,.9,0,TAU);x.fill();
      x.restore()}
  },{seed:52,g:.85});
  // terrace cypresses and side figures
  const trees=B.layer(x=>{
    for(const[cx,by,h,w]of[[208,722,236,44],[256,716,268,50],[758,716,270,50],[806,722,226,44]]){
      x.fillStyle='rgba(120,100,70,.22)';x.beginPath();x.ellipse(cx+16,by,w*.7,5,0,0,TAU);x.fill();
      cypress(x,R,cx,by,h,w)}
  },{seed:53,w:690,ox:-172,h:292,oy:-440});
  // foreground shore banks the big cypress and the flowering bushes stand on
  const shore=(x,pts,edge)=>{const a=wob(pts,R,2,14);F(x,a,'#cdb98f');
    speck(x,R,a,['#bfa877','#dccaa0','#b19a6c','#e6d7b4'],420,[1,2.6]);
    hatch(x,R,a,'#a08a5e',7,.18,1,-.25);
    line(x,edge.map(p=>[p[0],p[1]+2.5]),'rgba(70,58,40,.45)',2.2);
    line(x,edge.map(p=>[p[0]+(p[0]<500?3:-3),p[1]+6]),'rgba(252,246,230,.75)',1.2)};
  const frontL=B.layer(x=>{
    const e=[[120,874],[196,886],[236,912],[252,960],[256,1004]];
    shore(x,[[-10,876],...e,[-10,1010]],e);
    for(const[rx,ry,r]of[[12,960,7],[210,930,6],[236,986,8]]){x.fillStyle='#a4916b';blobP(x,R,rx,ry,r,8,.4,.7);x.fill();x.fillStyle='#d4c39c';blobP(x,R,rx-2,ry-2,r*.55,7,.4,.6);x.fill()}
    tufts(x,R,150,245,930,1000,9);
    bush(x,R,58,872,74,[C.g1,C.g2,C.g3,C.g4],{n:14});
    bush(x,R,150,900,46,[C.g1,C.g2,C.g3],{n:9});
    const fc=['#d8487a','#e86f95','#c4462f','#f2a0b8','#f6f1e6'];
    for(let i=0;i<110;i++){const a=R()*TAU,r=Math.sqrt(R()),fx=60+cos(a)*r*90,fy=868+sin(a)*r*56;if(fy>995)continue;
      x.fillStyle=pick(R,fc);x.beginPath();x.arc(fx,fy,1.6+R()*2.2,0,TAU);x.fill()}
  },{seed:54,w:280,ox:10,h:250,oy:-760});
  const frontR=B.layer(x=>{
    const e=[[904,876],[878,900],[864,940],[858,1004]];
    shore(x,[[1010,872],...e,[1010,1010]],e);
    for(const[rx,ry,r]of[[884,926,7],[872,982,8]]){x.fillStyle='#a4916b';blobP(x,R,rx,ry,r,8,.4,.7);x.fill();x.fillStyle='#d4c39c';blobP(x,R,rx-2,ry-2,r*.55,7,.4,.6);x.fill()}
    tufts(x,R,868,920,900,1000,6);
    cypress(x,R,962,1012,560,96,{c:'#1f3b28',l:'#335f3d'});
  },{seed:55,w:160,ox:-850,h:565,oy:-445});
  const back=B.bake(sc,mon,trees);
  const sea=water(B,R,868,{refl:[{x:500,w:360,c:'#f3ede0',h:110,n:420,a:.6},{x:500,w:300,c:'#e2d3b0',h:40,n:160,a:.5},{x:500,w:240,c:'#3d6a96',h:70,n:100,a:.35},
    {x:232,w:46,c:'#2e5639',h:100,n:120,a:.55},{x:782,w:46,c:'#2e5639',h:100,n:120,a:.55},{x:80,w:120,c:'#5f6e4c',h:60,n:90,a:.4}]});
  const people=[{x:0,y:740,v:9,h:30,c:C.red,hd:C.white},{x:40,y:744,v:9,h:28,c:C.yellow,sash:C.red,ph:1.3},{x:520,y:756,v:-7,h:31,c:C.blue,hd:null},{x:160,y:796,v:-8.5,h:36,c:C.orange,hd:C.white},
    {x:760,y:788,v:7.5,h:35,c:C.white,sash:C.blue},{x:1000,y:766,v:-6.5,h:32,c:'#2f7d6d'}];
  const birds=[{x:200,y:150,v:16,s:6,p:0},{x:228,y:170,v:16,s:5,p:1.1},{x:700,y:110,v:-11,s:5,p:2.3},{x:500,y:250,v:13,s:4,p:.6},{x:1000,y:70,v:-9,s:5,p:3}];
  return(x,t)=>{
    put(x,back);
    for(const p of people){const X=(((t*p.v+p.x)%1200)+1200)%1200-100;fig(x,X,p.y,p.h,{c:p.c,hd:p.hd,sash:p.sash,walk:1,dir:p.v<0?-1:1,sp:4.4,ph:p.ph||0},t)}
    flock(x,t,birds);
    sea(x,t);
    // moored boat with a red furled sail, gently bobbing
    boat(x,720,925,1.15,t,1.3,{sail:null,hull:'#5a3a26',dir:-1});
    const by=925+sin(t*1.6+1.3)*1.1;x.save();x.translate(720,by);x.rotate(sin(t*1.1+1.3)*.035);
    x.strokeStyle='#3a2a1e';x.lineWidth=1.6;x.beginPath();x.moveTo(0,-6);x.lineTo(0,-48);x.stroke();
    x.fillStyle='#b8402c';x.beginPath();x.moveTo(-18,-44);x.quadraticCurveTo(0,-38,18,-44);x.lineTo(18,-40);x.quadraticCurveTo(0,-34,-18,-40);x.closePath();x.fill();
    x.restore();
    // a small rowing boat near the wall
    const rx=((t*6+300)%1300)-150;boat(x,rx,898,.7,t,2.2,{sail:null,hull:'#6b4a30',oars:1});
    fig(x,rx+1,893,14,{c:C.orange,hd:C.white},t);
    // a sailing boat crossing the harbour
    const sx=1150-((t*11+200)%1400);boat(x,sx,962,1.35,t,0,{sail:'#efe6d2',dir:-1});
    put(x,frontL);put(x,frontR);
  };
};
}
