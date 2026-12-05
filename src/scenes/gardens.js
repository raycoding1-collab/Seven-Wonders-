// Hanging Gardens of Babylon: stepped arcaded terraces drowning in green,
// the blue Ishtar Gate and the pale ziggurat Etemenanki behind, the Euphrates
// in front. Motion: cascades down the terraces, a reed coracle drifting,
// rippling river, two people on the sandbar, swaying palms, birds.
{
// tiny glazed-brick animal in side view, feet at (X,Y), facing dir
function beast(x,X,Y,s,kind,dir,col){
  x.save();x.translate(X,Y);x.scale(s*dir,s);x.fillStyle=col;x.strokeStyle=col;x.lineCap='round';
  if(kind===0){// aurochs: heavy body, short legs, forward horn
    x.beginPath();x.ellipse(0,-5.2,5.4,2.6,0,0,TAU);x.fill();
    x.beginPath();x.moveTo(4,-6.6);x.lineTo(7.4,-6.2);x.lineTo(7.6,-4.2);x.lineTo(4.6,-3.4);x.closePath();x.fill();
    x.lineWidth=1.1;x.beginPath();x.moveTo(-4,-3);x.lineTo(-4.2,0);x.moveTo(-1.8,-3);x.lineTo(-1.6,0);x.moveTo(2,-3);x.lineTo(2.2,0);x.moveTo(3.8,-3);x.lineTo(4.1,0);
    x.moveTo(5.6,-6.6);x.quadraticCurveTo(6.6,-9.6,8.6,-9.2);x.moveTo(-5.2,-5.6);x.quadraticCurveTo(-6.8,-4,-6.4,-1.4);x.stroke();
  }else{// sirrush: slim scaly body, long upright neck, horned head, raised tail
    x.beginPath();x.ellipse(-.5,-4.6,4.6,1.8,0,0,TAU);x.fill();
    x.lineWidth=1.3;x.beginPath();x.moveTo(3,-5.4);x.quadraticCurveTo(4.6,-7.4,4.6,-10.2);x.stroke();
    x.beginPath();x.moveTo(3.6,-11.2);x.lineTo(7.4,-10.4);x.lineTo(4.4,-9.2);x.closePath();x.fill();
    x.lineWidth=.9;x.beginPath();x.moveTo(4.2,-11);x.lineTo(5.6,-13);
    x.moveTo(-4.6,-5);x.quadraticCurveTo(-7.6,-6,-8,-9);x.lineWidth=1;
    x.moveTo(-3,-3.4);x.lineTo(-3.4,0);x.moveTo(2.4,-3.4);x.lineTo(2.6,0);x.stroke();
  }
  x.restore();
}
function rosettes(x,x0,x1,y,gap=6.2){x.fillStyle=C.white;for(let xx=x0+gap/2;xx<x1-1;xx+=gap){x.beginPath();x.arc(xx,y,1.15,0,TAU);x.fill()}}
// glazed tower or wall block of the gate: lapis with a shaded right side
function gateBlock(x,R,x0,x1,yT,yB,shf=.3){
  const a=wob(RC(x0,yT,x1,yB),R,.6,8);F(x,a,C.lapis);
  F(x,wob(RC(x1-(x1-x0)*shf,yT,x1,yB),R,.4,8),'#1e4683');
  speck(x,R,a,['#3a6cb6','#1d4a8a','#4a7cc0','#244f93'],Math.round((x1-x0)*(yB-yT)/14),[1,2.4],.8);
  x.save();P(x,a);x.clip();x.strokeStyle='rgba(15,35,70,.35)';x.lineWidth=.7;x.beginPath();
  for(let y=yB-5;y>yT;y-=5){x.moveTo(x0,y);x.lineTo(x1,y)}x.stroke();x.restore();
}
function ishtar(x,R){
  const T=468,M=532,B0=702;
  // central block (lower), then two towers
  gateBlock(x,R,186,274,M,B0,.12);
  for(const[a,b]of[[128,188],[272,332]])gateBlock(x,R,a,b,T,B0,.32);
  // merlons
  crenel(x,128,188,T+.5,C.lapis,10,12.5,true);crenel(x,272,332,T+.5,'#244f93',10,12.5,true);
  crenel(x,188,272,M+.5,C.lapis,10,12.8,true);
  // decorative bands on towers and centre
  const yel='#e9c04e',och='#d39a35';
  for(const[a,b,dir]of[[128,188,1],[272,332,-1]]){
    line(x,[[a+2,T+7],[b-2,T+7]],yel,1.4,.9);
    rosettes(x,a+2,b-2,T+14);
    for(let r=0;r<4;r++){const y=T+42+r*52,kind=r%2;
      for(let i=0;i<3;i++)beast(x,a+11+i*19,y,1.05,kind,dir,r%2?och:yel);
      rosettes(x,a+2,b-2,y+9);line(x,[[a+2,y+14],[b-2,y+14]],yel,1,.6)}
  }
  line(x,[[188,M+7],[272,M+7]],yel,1.4,.9);rosettes(x,190,270,M+14);
  for(let i=0;i<4;i++)beast(x,203+i*18.5,M+38,1,1,i<2?1:-1,yel);
  rosettes(x,190,270,M+46);
  // arched doorway with a yellow and white border
  const ax0=208,ax1=252,ar=22,ay=622,arch=(e)=>{x.beginPath();x.moveTo(ax0-e,B0);x.lineTo(ax0-e,ay);x.arc(230,ay,ar+e,PI,0);x.lineTo(ax1+e,B0);x.closePath()};
  arch(7);x.fillStyle=C.white;x.fill();arch(5);x.fillStyle=yel;x.fill();
  for(let a=PI;a<=TAU+.01;a+=PI/9){x.fillStyle='#1e4683';x.beginPath();x.arc(230+cos(a)*(ar+5.8),ay+sin(a)*(ar+5.8),1,0,TAU);x.fill()}
  arch(1.5);x.fillStyle='#d9b35a';x.fill();arch(0);x.fillStyle='#2a2019';x.fill();
  x.fillStyle='rgba(120,80,40,.35)';x.fillRect(ax0,ay+18,6,B0-ay-18);
  // lit edge on the towers' left sides
  for(const a of[128,272])line(x,[[a+1,T+2],[a+1,B0-2]],'rgba(170,200,240,.6)',1.4);
}
// pale stepped ziggurat with central stair and a blue shrine
function ziggurat(x,R,cx){
  const ys=[645,581,525,473,425,387],hw=[186,146,108,76,48],lit='#e7dbc0',sh='#cbb995';
  for(let i=0;i<5;i++){const y0=ys[i],y1=ys[i+1],w=hw[i],a=wob(RC(cx-w,y1,cx+w,y0),R,.6,10);
    F(x,a,lit);F(x,wob(RC(cx+w*.42,y1,cx+w,y0),R,.5,10),sh);
    speck(x,R,a,['#d9cbad','#efe6d2','#cdbd9c'],Math.round(w*1.6),[1,2.4],.8);
    x.strokeStyle='rgba(150,130,95,.35)';x.lineWidth=.9;x.beginPath();
    for(let xx=cx-w+9;xx<cx+w-4;xx+=11){x.moveTo(xx,y1+3);x.lineTo(xx,y0-1)}x.stroke();
    F(x,RC(cx-w,y1,cx+w,y1+2.6),'#f3ecdc');F(x,RC(cx+w*.42,y1,cx+w,y1+2.6),'#ddd0b4');F(x,RC(cx-w,y1+2.6,cx+w,y1+5),'rgba(150,125,85,.25)')}
  const st=wob([[cx-13,645],[cx+13,645],[cx+7,387],[cx-7,387]],R,.4,10);F(x,st,'#efe6d3');
  F(x,[[cx+3,645],[cx+13,645],[cx+7,387],[cx+2,387]],'#ddd0b3');
  x.save();P(x,st);x.clip();x.strokeStyle='rgba(140,120,90,.4)';x.lineWidth=.8;x.beginPath();for(let y=643;y>387;y-=4.5){x.moveTo(cx-14,y);x.lineTo(cx+14,y)}x.stroke();x.restore();
  F(x,wob(RC(cx-24,363,cx+24,388),R,.5,8),'#9fb9cf');F(x,RC(cx+8,363,cx+24,388),'#86a1ba');
  F(x,RC(cx-27,359,cx+27,364),'#b7cad8');crenel(x,cx-26,cx+26,359,'#b7cad8',6,8.6,true);
  x.fillStyle='#4a5866';x.beginPath();x.moveTo(cx-5,388);x.lineTo(cx-5,375);x.arc(cx,375,5,PI,0);x.lineTo(cx+5,388);x.fill();
}
// one arcaded terrace face [x0,x1,yB,yT]; ch = x of the cascade channel
function face(x,R,T,ch){
  const[x0,x1,yB,yT]=T,h=yB-yT,sd=Math.min(16,(x1-x0)*.06),fx1=x1-sd;
  const a=wob(RC(x0,yT,fx1,yB),R,.7,10);F(x,a,'#dcbd8f');
  F(x,wob([[fx1,yT],[x1,yT+4],[x1,yB],[fx1,yB]],R,.5,8),'#b38d5f');
  speck(x,R,a,['#e8d0a4','#c9a674','#d4b384'],Math.round((x1-x0)*h/50),[1,2.6],.8);
  x.save();P(x,a);x.clip();x.strokeStyle='rgba(140,100,55,.22)';x.lineWidth=.8;x.beginPath();
  for(let y=yB-4;y>yT;y-=4.2){x.moveTo(x0,y+(R()-.5));x.lineTo(fx1,y+(R()-.5))}x.stroke();
  x.globalAlpha=.25;x.beginPath();for(let y=yB-4,r=0;y>yT;y-=4.2,r++)for(let xx=x0+(r%2?5:0);xx<fx1;xx+=10){if(R()<.5)continue;x.moveTo(xx,y);x.lineTo(xx,y+4.2)}x.stroke();x.restore();
  // arcade
  const top=yT+h*.34,bot=yB-3,aw=clamp(h*.3,10,26),pit=aw*1.62,n=Math.floor((fx1-x0-12)/pit),off=x0+(fx1-x0-n*pit)/2;
  for(let i=0;i<n;i++){const ax=off+i*pit+(pit-aw)/2,cx=ax+aw/2;if(ch&&abs(cx-ch)<aw)continue;
    x.fillStyle='#ecd6ad';x.fillRect(ax-pit*.19+aw*.0,top-2,pit*.19-1,bot-top+2);
    x.fillStyle='#e6cb9b';x.beginPath();x.moveTo(ax-2.5,bot);x.lineTo(ax-2.5,top+aw/2);x.arc(cx,top+aw/2,aw/2+2.5,PI,0);x.lineTo(ax+aw+2.5,bot);x.closePath();x.fill();
    x.fillStyle='#5c3f28';x.beginPath();x.moveTo(ax,bot);x.lineTo(ax,top+aw/2);x.arc(cx,top+aw/2,aw/2,PI,0);x.lineTo(ax+aw,bot);x.closePath();x.fill();
    x.fillStyle='rgba(30,18,10,.35)';x.fillRect(ax,top+aw/2,aw*.32,bot-top-aw/2);
    x.fillStyle='rgba(120,90,55,.5)';x.fillRect(ax-3,bot-1,aw+6,2)}
  line(x,[[x0+1,yT+2],[x0+1,yB-1]],'rgba(250,236,205,.8)',1.4);
  x.fillStyle='rgba(120,85,45,.35)';x.fillRect(x0,yB-3,x1-x0,3);
  if(ch){const c=wob(RC(ch-10,yT+4,ch+10,yB),R,.5,8);F(x,c,'#7a5a3a');F(x,wob(RC(ch-7.5,yT+4,ch+7.5,yB),R,.4,8),'#a9cfe0');F(x,RC(ch+2,yT+4,ch+7.5,yB),'rgba(60,110,150,.25)');
    speck(x,R,c,['#e6f2f4','#7fb3d2','#cfe6ee'],Math.round(h*.8),[1,3]);line(x,[[ch-6.5,yT+4],[ch-6.5,yB]],'rgba(255,255,255,.8)',1.4)}
}
// dense overhanging foliage along a terrace top, with vines and flowers
function foliage(x,R,x0,x1,y,ch,depth){
  const G=['#1f4630','#2f5d3b','#3f7447','#5a8c52','#7ea661'];
  for(let pass=0;pass<5;pass++){const r0=pass<2?11:8;
    for(let xx=x0-6;xx<x1+6;xx+=r0*.9+R()*5){if(ch&&abs(xx-ch)<9&&pass>1)continue;
      x.fillStyle=G[clamp(pass+(R()<.3?1:0),0,4)];blobP(x,R,xx,y+4-pass*3.2+(R()-.5)*6,r0*(.7+R()*.6),9,.4,.8);x.fill()}}
  // vines
  x.lineCap='round';
  for(let xx=x0+3;xx<x1-3;xx+=3+R()*7){if(ch&&abs(xx-ch)<11)continue;if(R()<.25)continue;
    const L=8+Math.pow(R(),1.6)*depth,ph=R()*TAU;x.strokeStyle=pick(R,['#2f5d3b','#3f7447','#5a8c52','#24492f']);x.lineWidth=1.1+R()*1.1;x.beginPath();x.moveTo(xx,y+6);
    for(let k=1;k<=8;k++){const f=k/8;x.lineTo(xx+sin(ph+f*7)*2.2*f,y+6+f*L)}x.stroke();
    if(R()<.6){x.fillStyle=pick(R,['#4f8a4e','#2f5d3b','#6e9e5a']);for(let k=0;k<3;k++){const f=R();x.beginPath();x.ellipse(xx+sin(ph+f*7)*2.2*f+(R()-.5)*3,y+6+f*L,1.8,1.1,R()*3,0,TAU);x.fill()}}}
  // flowers
  const FL=['#d9576b','#d9576b','#c4462f','#f6f1e6','#e7c048','#e889a0'];
  for(let i=0;i<(x1-x0)*.22;i++){x.fillStyle=pick(R,FL);const fx=lerp(x0-4,x1+4,R()),fy=y-10+R()*26+(R()<.3?R()*depth*.6:0);x.beginPath();x.arc(fx,fy,1.1+R()*1.5,0,TAU);x.fill()}
}
SC.gardens=(B,R)=>{
  const H=712;
  const TI=[[360,930,700,600],[412,876,600,512],[466,822,512,436],[520,768,436,372],[578,710,372,330]];
  const CH=TI.map(T=>T[1]-40);
  const palms=[],crowns=[];
  const addPalm=(bx,by,cx,cy,len,ph,bend=0)=>palms.push({b:[bx,by],c:[cx,cy],len,ph,bend});
  // palms: [tier, base x, height]
  addPalm(392,606,386,494,74,.3,-6);addPalm(912,606,920,488,78,1.9,8);
  addPalm(488,440,482,356,62,2.7,-5);addPalm(806,440,812,352,64,.9,6);
  addPalm(600,334,594,262,56,1.4,-4);addPalm(652,334,660,268,52,3.3,5);
  addPalm(436,516,432,446,50,4.1,-3);
  const sc=B.layer(x=>{
    skyW(x,H);
    x.fillStyle='rgba(238,196,110,.28)';x.beginPath();x.arc(832,150,36,0,TAU);x.fill();
    // distant hazy horizon line
    F(x,wob([[0,646],[200,640],[500,648],[800,638],[1000,644],[1000,700],[0,700]],R,1.2,20),'#ece0c4');
    ziggurat(x,R,262);
    for(let i=0;i<34;i++){const px=R()*1000;if(px>110&&px<350)continue;farPalm(x,R,px,648,22+R()*22,pick(R,['#b4bd95','#a9b58f','#bfc6a0']))}
    // city wall band with towers
    const wy=652;F(x,wob(RC(-5,wy,1005,702),R,.8,14),'#e9d8b4');
    speck(x,R,RC(0,wy,1000,702),['#dcc79c','#f1e4c6','#d3bd90'],700,[1,2.4],.7);
    x.strokeStyle='rgba(170,140,95,.28)';x.lineWidth=.8;x.beginPath();for(let y=wy+6;y<700;y+=6){x.moveTo(0,y);x.lineTo(1000,y)}x.stroke();
    crenel(x,0,1000,wy+.5,'#e9d8b4',6,10);
    for(let tx=24;tx<1000;tx+=118){F(x,wob(RC(tx,wy-12,tx+26,702),R,.5,8),'#ecdcba');F(x,RC(tx+17,wy-12,tx+26,702),'#d8c29a');crenel(x,tx,tx+26,wy-11.5,'#ecdcba',6,6.6)}
    ishtar(x,R);
    // gardens, top tier first
    for(let i=4;i>=0;i--){const T=TI[i];
      for(const p of palms)if(abs(p.b[1]-T[3]-6)<3)trunk(x,R,p.b,p.c,7,4.5,p.bend);
      if(i===3){cypress(x,R,548,378,74,15);cypress(x,R,742,378,66,14);bush(x,R,652,360,20,[C.g1,C.g2,C.g3,C.g4],{n:8})}
      if(i===2){bush(x,R,545,430,22,undefined,{n:9});bush(x,R,700,432,20,undefined,{n:8})}
      if(i===1){cypress(x,R,858,518,86,16);bush(x,R,600,506,24,[C.g1,C.g2,C.g3,C.g5],{n:9});bush(x,R,760,508,20,undefined,{n:8})}
      if(i===0){cypress(x,R,404,606,70,14);bush(x,R,520,594,22,undefined,{n:8});bush(x,R,690,596,24,[C.g1,C.g2,C.g3,C.g5],{n:9})}
      if(i===4){bush(x,R,626,326,16,undefined,{n:7})}
      face(x,R,T,CH[i]);
      foliage(x,R,T[0],T[1],T[3],CH[i],(T[2]-T[3])*.62);
    }
    // low foliage hiding the bottom of the arcade by the bank
    for(let xx=356;xx<940;xx+=10){x.fillStyle=pick(R,['#2f5d3b','#3f7447','#5a8c52']);blobP(x,R,xx,700+R()*3,5+R()*6,8,.4,.6);x.fill()}
    // bank
    const bank=wob([[-5,692],[200,694],[500,691],[800,695],[1005,692],[1005,716],[-5,716]],R,1.2,16);F(x,bank,'#e6d2a2');
    speck(x,R,bank,['#d4ba86','#efe0bd','#c9ad78'],300,[1,2.4]);
  },{seed:21});
  // bank lip and reeds over the water edge
  const lip=B.layer(x=>{
    const a=wob([[-5,704],[250,708],[520,705],[880,709],[1005,705],[1005,716],[905,717],[878,713],[-5,716]],R,1.1,14);
    F(x,a,'#e2cd9c');F(x,wob([[-5,713],[1005,712],[1005,718],[-5,719]],R,.8,16),'rgba(150,120,70,.35)');
    line(x,[[0,704.5],[1000,705]],'rgba(252,244,224,.7)',1.2);
    for(let i=0;i<16;i++){const rx=R()*820;if(rx>860)continue;x.lineCap='round';for(let k=0;k<6;k++){x.strokeStyle=pick(R,['#7d8a4a','#6f7d44','#9a9a5a']);x.lineWidth=1.2;const hh=8+R()*10;x.beginPath();x.moveTo(rx+k*1.6,708);x.quadraticCurveTo(rx+k*1.6+1,708-hh*.6,rx+k*1.6+(R()-.3)*4,708-hh);x.stroke()}}
  },{seed:24,h:40,oy:-684});
  const riv=water(B,R,H,{top:'#d4e4e2',bot:'#9fcbe0',refl:[
    {x:640,w:560,c:'#3f7447',h:150,n:260,a:.6},{x:650,w:480,c:'#2f5d3b',h:110,n:180,a:.55},
    {x:660,w:500,c:'#c9a674',h:90,n:120,a:.45},{x:600,w:120,c:'#5a8c52',h:250,n:80,a:.4},
    {x:230,w:200,c:C.lapis,h:160,n:200,a:.6},{x:230,w:60,c:'#2a2019',h:60,n:40,a:.5},
    {x:262,w:240,c:'#e7dbc0',h:110,n:60,a:.4},{x:890,w:20,c:'#f6f1e6',h:70,n:50,a:.6}]});
  const front=B.layer(x=>{
    const sb=wob([[-10,846],[90,850],[200,866],[300,886],[400,914],[490,946],[560,978],[615,1010],[-10,1010]],R,2,14);
    F(x,sb,'#e9d6a8');
    F(x,wob([[-10,846],[90,850],[200,866],[300,886],[400,914],[490,946],[560,978],[615,1010],[600,1010],[540,990],[470,960],[380,932],[280,904],[180,884],[80,866],[-10,860]],R,1,14),'#c8ab76');
    line(x,[[0,848],[90,852],[200,868],[300,888],[400,916],[490,948],[560,980]],'rgba(130,110,80,.45)',1.4);
    speck(x,R,sb,['#d8c08f','#cdb07a','#f1e4c6','#bf9f6a'],900,[1,2.6]);
    for(let i=0;i<10;i++){const y=880+R()*110,cx=R()*400,w=30+R()*60;x.strokeStyle='rgba(252,246,230,.7)';x.lineWidth=1.3;x.beginPath();x.moveTo(cx-w,y);x.quadraticCurveTo(cx,y-6,cx+w,y);x.stroke()}
    // reeds with cattail heads
    const reed=(rx,ry,n,hh)=>{x.lineCap='round';for(let k=0;k<n;k++){const bx=rx+(R()-.5)*n*3,h=hh*(.6+R()*.5),lean=(R()-.5)*14;x.strokeStyle=pick(R,['#6f7d44','#7d8a4a','#5c6a37','#9a9a5a']);x.lineWidth=1.6;
      x.beginPath();x.moveTo(bx,ry);x.quadraticCurveTo(bx+lean*.3,ry-h*.6,bx+lean,ry-h);x.stroke();
      if(R()<.3){x.fillStyle='#6b4524';x.beginPath();x.ellipse(bx+lean*.92,ry-h*.92,1.8,4.5,lean*.02,0,TAU);x.fill()}}};
    reed(205,872,14,60);reed(258,884,10,48);reed(440,930,12,52);reed(500,958,9,42);reed(160,866,8,44);
    trunk(x,R,[30,1015],[60,470],20,11,-34);
    trunk(x,R,[150,1015],[118,600],17,10,20);
    bush(x,R,96,996,40,[C.g1,C.g2,C.g3]);bush(x,R,20,990,30,[C.g2,C.g3,C.g4]);
    tufts(x,R,180,560,930,1000,30);
  },{seed:26,w:630,ox:10,h:560,oy:-460});
  for(const p of palms)crowns.push({L:palmSprite(B,R,p.len,p.len*.3,{seed:30+crowns.length,n:11}),cx:p.c[0],cy:p.c[1],ph:p.ph});
  const big=[{L:palmSprite(B,R,140,40,{seed:41}),cx:60,cy:470,ph:.6},{L:palmSprite(B,R,108,32,{seed:42}),cx:118,cy:600,ph:2.2}];
  const back=B.bake(sc);
  // falling-water dashes per channel
  const falls=TI.map((T,i)=>{const ds=[];const top=T[3]+16,bot=T[2]-(i===0?-4:7);for(let k=0;k<Math.round((bot-top)/3.2);k++)ds.push([(R()-.5)*12,R(),5+R()*9,R()<.55]);return{x:CH[i],top,bot,ds}});
  const birds=[{x:200,y:150,v:12,s:6,p:0},{x:228,y:168,v:12,s:5,p:1.1},{x:260,y:140,v:12,s:5,p:2.3},{x:700,y:96,v:-9,s:4,p:.6},{x:1000,y:220,v:-11,s:5,p:1.7}];
  return(x,t)=>{
    put(x,back);
    for(const f of falls){const L=f.bot-f.top;
      for(const[dx,u,len,w]of f.ds){const y=f.top+((u*L+t*(48+u*30))%L),a=min(1,(y-f.top)/10,(f.bot-y)/10);if(a<=0)continue;
        x.globalAlpha=a*.9;x.fillStyle=w?'#fbf8ef':'#cfe6ee';x.fillRect(f.x+dx-1.1,y,2.2,min(len,f.bot-y))}}
    x.globalAlpha=1;
    riv(x,t);
    put(x,lip);
    // splash where the cascade meets the river
    const sx=CH[0];
    for(let i=0;i<7;i++){const u=((t*.9+i/7)%1),a=1-u;x.globalAlpha=a*.85;x.fillStyle=i%2?'#fbf8ef':'#d7ecf2';
      x.beginPath();x.arc(sx+(i-3)*3.4+sin(i*2.1)*u*8,712-sin(u*PI)*9*(.6+(i%3)*.2),1.3+u,0,TAU);x.fill()}
    for(let i=0;i<2;i++){const u=(t*.45+i*.5)%1;x.globalAlpha=(1-u)*.6;x.strokeStyle='#fbf8ef';x.lineWidth=1.2;x.beginPath();x.ellipse(sx,716+u*4,6+u*26,1.5+u*3,0,0,TAU);x.stroke()}
    x.globalAlpha=1;
    // reed coracle (guffa) drifting downstream
    const gx=(t*9+520)%1300-150,gy=800+sin(t*.5)*3,rk=sin(t*1.3)*.04;
    x.save();x.translate(gx,gy);x.scale(1.4,1.4);
    x.fillStyle='rgba(25,55,85,.28)';x.beginPath();x.ellipse(0,1.5,28,3,0,0,TAU);x.fill();x.fillRect(-16,5.5,32,1.4);
    x.rotate(rk);
    x.fillStyle='#3e2a1a';x.beginPath();x.ellipse(0,-9,24,5.5,0,0,TAU);x.fill();
    const pa=t*1.6,side=sin(pa)>0?1:-1;
    fig(x,2,-6,22,{c:C.orange,hd:C.white},t);
    x.fillStyle='#5a3b22';x.beginPath();x.moveTo(-24,-9);x.bezierCurveTo(-24,4,24,4,24,-9);x.ellipse(0,-9,24,4,0,0,PI,false);x.closePath();x.fill();
    x.strokeStyle='#8a6440';x.lineWidth=2;x.beginPath();x.ellipse(0,-9,24,5,0,0,PI);x.stroke();
    x.strokeStyle='rgba(40,25,12,.5)';x.lineWidth=.8;x.beginPath();for(let k=-2;k<=2;k++){x.moveTo(k*8,-4);x.lineTo(k*7.4,1.5)}x.stroke();
    x.globalAlpha=.55+.15*sin(t*1.7);x.strokeStyle='#fbf8ef';x.lineWidth=.9;x.beginPath();x.ellipse(0,1.2,26+sin(t*1.7)*1.5,2.4,0,.15,PI-.15);x.stroke();x.globalAlpha=1;
    const tx=-29-sin(pa)*6,ty=-1+cos(pa)*1.5;x.strokeStyle='#5a4030';x.lineWidth=1.5;x.lineCap='round';x.beginPath();x.moveTo(-1,-20);x.lineTo(tx,ty);x.stroke();
    x.fillStyle='#6a4a2c';x.beginPath();x.ellipse(tx+1,ty+1,1.8,3.4,.6,0,TAU);x.fill();
    x.globalAlpha=.6;x.strokeStyle='#fbf8ef';x.lineWidth=.9;x.beginPath();x.ellipse(tx,ty+3,5+abs(sin(pa))*4,1.2,0,0,TAU);x.stroke();x.globalAlpha=1;
    x.restore();
    flock(x,t,birds);
    for(const p of crowns)crown(x,p,t);
    put(x,front);
    // two people on the sandbar
    fig(x,330,914+sin(t*.4)*.3,46,{c:C.red,hd:C.white,dir:1,ph:0,sash:C.yellow},t);
    fig(x,356,918,42,{c:C.blue,hd:C.yellow,dir:-1,ph:1.7},t+sin(t*.3)*.8);
    for(const p of big)crown(x,p,t);
  };
};
}
