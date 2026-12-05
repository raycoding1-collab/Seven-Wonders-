// Lighthouse of Alexandria (Pharos): a three-tier tower, square, octagonal and
// round, with a fire lantern and a bronze statue on top, inside the walled
// island of Pharos. Motion: a beam of light rotates around the tower,
// foreshortening and flaring as it faces us; smoke drifts downwind; the fire
// flickers; boats sail past; two watchers stand on the rocks; birds.
{
function blocks(x,R,a,col,gap,al){
  const[x0,y0,x1,y1]=bbox(a);x.save();P(x,a);x.clip();x.strokeStyle=col;x.globalAlpha=al;x.lineWidth=.9;x.beginPath();
  let row=0;for(let y=y1-gap;y>y0;y-=gap,row++){x.moveTo(x0,y+(R()-.5)*.6);x.lineTo(x1,y+(R()-.5)*.6);
    for(let xx=x0+(row%2?gap*1.1:0)+R()*4;xx<x1;xx+=gap*2.2+R()*6){if(R()<.4)continue;x.moveTo(xx,y);x.lineTo(xx,y+gap)}}
  x.stroke();x.restore();
}
function win(x,cx,by,w,h,c='#4a3e33'){x.fillStyle=c;x.beginPath();x.moveTo(cx-w/2,by);x.lineTo(cx-w/2,by-h+w/2);x.arc(cx,by-h+w/2,w/2,PI,TAU);x.lineTo(cx+w/2,by);x.closePath();x.fill();
  x.fillStyle='rgba(255,250,236,.55)';x.fillRect(cx-w/2-1,by,w+2,1.2)}
function face(x,R,a,col,sp,cols){const f=wob(a,R,.5,10);F(x,f,col);speck(x,R,f,cols,sp,[1,2.4],.75);return f}
function triton(x,cx,by,d){
  x.save();x.translate(cx,by);x.scale(d,1);
  x.fillStyle='#7a5a2e';x.beginPath();x.moveTo(-4,0);x.lineTo(4,0);x.lineTo(2.6,-10);x.lineTo(-2.4,-10);x.closePath();x.fill();
  x.fillStyle='#a07a3c';x.beginPath();x.moveTo(-3.5,-9);x.lineTo(3,-9);x.lineTo(2.4,-16);x.lineTo(-2.6,-16);x.closePath();x.fill();
  x.beginPath();x.arc(0,-18.5,2.6,0,TAU);x.fill();
  x.strokeStyle='#a07a3c';x.lineWidth=1.6;x.lineCap='round';x.beginPath();x.moveTo(1,-15);x.lineTo(5,-19);x.stroke();
  x.fillStyle='#c79a4c';x.beginPath();x.moveTo(4,-17);x.lineTo(10,-23);x.lineTo(11,-20);x.closePath();x.fill();
  x.fillStyle='#5e4422';x.beginPath();x.moveTo(-4,0);x.quadraticCurveTo(-9,-1,-8,-6);x.lineTo(-6,-4);x.closePath();x.fill();
  x.restore();
}
// pillars of the open lantern, redrawn every frame over the fire
function pillars(x){for(const a of[-1.1,-.37,.37,1.1]){const cx=500+26*sin(a);x.fillStyle=a<0?'#f1e9d9':'#d4c8b1';x.fillRect(cx-2.3,156,4.6,30);x.fillStyle=a<0?'#d9cdb7':'#b9ac94';x.fillRect(cx+.6,156,1.7,30)}}
function city(x,R,x0,x1,dir){
  for(let i=0;i<26;i++){const w=8+R()*20,bx=lerp(x0,x1,R()),f=dir>0?(bx-x0)/(x1-x0):(x1-bx)/(x1-x0),h=(4+R()*12)*(1-f*.6),by=712;
    F(x,RC(bx,by-h,bx+w,by),pick(R,['#e1d8c4','#ddd3bd','#e6dece']));F(x,RC(bx+w*.65,by-h,bx+w,by),'#cfc5b0')}
  for(let i=0;i<4;i++){const bx=lerp(x0,x1,.1+R()*.6);farPalm(x,R,bx,712,14+R()*12,'#b9bd9c')}
}
SC.lighthouse=(B,R)=>{
  const SEA=714;
  const sc=B.layer(x=>{
    skyW(x,SEA);
    const g=x.createLinearGradient(0,520,0,712);g.addColorStop(0,'rgba(236,206,160,0)');g.addColorStop(1,'rgba(236,200,150,.28)');x.fillStyle=g;x.fillRect(0,520,1000,192);
    for(const[cx,cy,w]of[[200,170,200],[820,330,160],[150,420,110]]){
      for(let i=0;i<9;i++){x.fillStyle=i%3?'rgba(255,253,246,.55)':'rgba(214,196,160,.18)';blobP(x,R,cx+(R()-.5)*w,cy+(R()-.5)*14+(i%3?0:6),w*.22+R()*w*.12,10,.25,.32);x.fill()}}
    // pale far shore of Alexandria
    F(x,wob([[0,700],[120,698],[230,708],[230,712],[0,712]],R,1,12),'#e2dac6');
    F(x,wob([[770,708],[880,699],[1000,696],[1000,712],[770,712]],R,1,12),'#e2dac6');
    city(x,R,0,200,1);city(x,R,800,1000,-1);
    F(x,RC(0,710,1000,714),'#d6e6ea');
    // rocky base of the island
    const rb=wob([[120,714],[160,704],[230,698],[500,700],[770,698],[840,704],[880,714]],R,1.2,10);F(x,rb,'#bba98d');
    for(let i=0;i<22;i++){const cx=140+R()*720;F(x,wob([[cx,714],[cx+4+R()*6,703+R()*4],[cx+14+R()*12,706],[cx+18+R()*14,714]],R,.6,5),pick(R,['#a08e72','#8f7e64','#c9b89b']))}
    // tier 1: tall square tower, slightly tapering
    const t1f=face(x,R,[[420,652],[548,652],[541,330],[430,330]],'#f2e8d4',520,['#e4dccb','#fbf7ee','#d9cfbc']);
    const t1s=face(x,R,[[548,652],[580,652],[570,330],[541,330]],'#d9cab0',160,['#cbbfa8','#e4dacb','#c2b59c']);
    blocks(x,R,t1f,'#a8987c',9,.38);blocks(x,R,t1s,'#8f8068',9,.38);
    line(x,[[431.5,334],[421.5,650]],'rgba(255,253,245,.9)',1.6);
    for(let y=372;y<640;y+=40){const f=(y-330)/322;for(const u of[.27,.62]){win(x,lerp(430,541,u)+lerp(0,-10,f)*(u-.5)*-1,y,7,13)}
      win(x,lerp(556,563,f),y,4.4,12,'#3e342b')}
    win(x,484,650,16,30,'#3b3128');
    // cornice with bronze Tritons at the corners
    F(x,wob(RC(424,322,566,332),R,.3,6),'#f6f0e3');F(x,RC(560,322,578,332),'#d2c6ae');F(x,[[424,330],[578,330],[574,334],[428,334]],'rgba(110,90,65,.45)');
    line(x,[[424,322.6],[566,322.6]],'#fffcf4',1.2);
    triton(x,433,322,-1);triton(x,569,322,1);
    // tier 2: octagonal, three faces
    const t2l=face(x,R,[[452,322],[470,322],[472,214],[457,214]],'#e6d9c2',60,['#d7ccb6','#efe7d8']);
    const t2c=face(x,R,[[470,322],[530,322],[528,214],[472,214]],'#f4ead7',200,['#e4dccb','#fbf7ee','#d9cfbc']);
    const t2r=face(x,R,[[530,322],[548,322],[543,214],[528,214]],'#d1c2a6',60,['#c1b49b','#dacfbb']);
    blocks(x,R,t2l,'#9a8a70',8,.3);blocks(x,R,t2c,'#a8987c',8,.32);blocks(x,R,t2r,'#8f8068',8,.36);
    for(const y of[250,292]){win(x,500,y,7,13);win(x,463,y+4,3.6,11,'#5a4c3e');win(x,537,y+4,3.6,11,'#3e342b')}
    F(x,wob(RC(450,206,550,214),R,.3,6),'#f6f0e3');F(x,RC(536,206,550,214),'#d2c6ae');F(x,[[450,213],[550,213],[546,216],[454,216]],'rgba(110,90,65,.45)');
    // tier 3: round lantern: drum, open colonnade, dome, statue
    const cyl=(x0,y0,x1,y1)=>{const gg=x.createLinearGradient(x0,0,x1,0);gg.addColorStop(0,'#e6dcc8');gg.addColorStop(.3,'#f6f0e2');gg.addColorStop(.7,'#ddd2bc');gg.addColorStop(1,'#c2b59c');x.fillStyle=gg;x.fillRect(x0,y0,x1-x0,y1-y0)};
    cyl(474,186,526,206);
    x.strokeStyle='rgba(120,100,75,.35)';x.lineWidth=.8;x.beginPath();for(const y of[192,199])x.moveTo(474,y),x.lineTo(526,y);x.stroke();
    win(x,489,203,4,10,'#4a3e33');win(x,505,203,4,10,'#4a3e33');
    F(x,RC(471,183,529,187),'#f4ede0');F(x,RC(518,183,529,187),'#cfc3ac');
    F(x,RC(474,156,526,184),'#3a2a20');F(x,RC(474,176,526,184),'#5a3a22');
    pillars(x);
    F(x,RC(470,152,530,157),'#f4ede0');F(x,RC(518,152,530,157),'#cfc3ac');
    x.fillStyle='#e9dfcb';x.beginPath();x.ellipse(500,153,26,14,0,PI,TAU);x.fill();
    x.fillStyle='#c9bca3';x.beginPath();x.moveTo(504,139);x.quadraticCurveTo(524,141,526,153);x.lineTo(504,153);x.closePath();x.fill();
    x.fillStyle='#fbf6ea';x.beginPath();x.ellipse(490,146,6,3,-.5,0,TAU);x.fill();
    // bronze statue (Zeus Soter) with staff
    F(x,RC(493,134,507,140),'#8a6a3a');F(x,RC(501,134,507,140),'#6e5228');
    F(x,[[494,134],[506,134],[504,112],[496,112]],'#a37c3e');F(x,[[500,134],[506,134],[504,112],[500,112]],'#7e5d2c');
    F(x,[[495,113],[505,113],[506,100],[494,100]],'#b38a45');F(x,[[500,113],[505,113],[506,100],[500,100]],'#8a662f');
    F(x,[[494,104],[506,101],[504,120],[497,122]],'rgba(140,105,50,.6)');
    x.fillStyle='#b38a45';x.beginPath();x.arc(500,95,4,0,TAU);x.fill();x.fillStyle='#8a662f';x.beginPath();x.arc(501.5,95.5,2.6,-1.2,1.6);x.fill();
    line(x,[[506,102],[511,94]],'#a37c3e',2.4);line(x,[[511,84],[511,138]],'#6e5228',1.6);line(x,[[494,102],[490,112]],'#a37c3e',2.2);
    x.fillStyle='#d9b064';x.beginPath();x.arc(511,84,1.6,0,TAU);x.fill();
    // palms inside the enclosure
    for(const[px,py,h,sc]of[[272,646,60,.44],[306,646,44,.36],[702,646,52,.4],[734,646,66,.48]]){trunk(x,R,[px,py],[px+4,py-h],7,5,-4);const L=palmSprite(B,R,90,28,{seed:px|0});x.save();x.translate(px+4,py-h);x.drawImage(L.c,-L.ox*sc,-L.oy*sc,L.w*sc,L.h*sc);x.restore()}
    // fortified enclosure wall with corner towers
    const wl=face(x,R,[[196,642],[804,642],[804,704],[196,704]],'#ece0c8',700,['#dfd5bf','#f6f0e2','#d6cbb4']);
    blocks(x,R,wl,'#a8987c',8,.32);
    F(x,RC(196,642,804,646),'#f8f3e8');
    crenel(x,200,800,642,'#ebe2cf',8,15);
    x.fillStyle='rgba(120,100,70,.22)';x.fillRect(196,698,608,6);
    for(let px=250;px<790;px+=68){if(abs(px-500)<70)continue;F(x,wob(RC(px,648,px+9,700),R,.3,6),'#f3e9d4');F(x,RC(px+6,648,px+9,700),'#d3c6ac')}
    x.fillStyle='rgba(120,100,70,.18)';x.fillRect(196,646,608,3);
    for(let i=0;i<9;i++){const sx=262+i*60;if(abs(sx-500)<40)continue;x.fillStyle='#5a4c3e';x.fillRect(sx,662,2.2,11)}
    win(x,500,704,22,36,'#3b3128');
    for(const[a,b]of[[184,240],[760,816]]){const tw=face(x,R,[[a,618],[b,618],[b,706],[a,706]],'#efe7d6',160,['#e2d8c3','#f8f2e6']);
      const ts=b-a,sh=[[a+ts*.62,618],[b,618],[b,706],[a+ts*.62,706]];F(x,sh,'#d6cbb5');blocks(x,R,tw,'#a8987c',8,.3);
      F(x,RC(a,618,b,622),'#f8f3e8');crenel(x,a+1,b,618,'#efe7d6',8,12.5);
      x.fillStyle='#4f4337';for(const[sx,sy]of[[a+ts*.3,640],[a+ts*.3,672],[a+ts*.8,656]]){x.fillRect(sx-1.1,sy,2.2,12);x.fillRect(sx-3,sy+5,6,1.6)}}
  },{seed:7});
  const front=B.layer(x=>{
    // small rocks at the waterline of the island
    for(let i=0;i<14;i++){const cx=140+R()*720;if(abs(cx-500)<50)continue;const w=12+R()*26,h=5+R()*6;
      x.fillStyle=pick(R,['#a8957a','#9d8b70','#b4a284']);blobP(x,R,cx,716,w/2,9,.35,h/w*2);x.fill();
      x.fillStyle='#7d6c56';blobP(x,R,cx+w*.18,718,w*.3,8,.3,h/w*1.6);x.fill();
      x.fillStyle='rgba(250,246,236,.7)';x.fillRect(cx-w*.55,720+R()*2,w*1.1,1.3)}
  },{seed:8,w:780,ox:-110,h:32,oy:-700});
  const front2=B.layer(x=>{
    // dark rocks in the bottom-right corner
    const rk=wob([[690,1000],[716,950],[760,918],[812,900],[860,892],[912,882],[960,872],[1000,868],[1000,1000]],R,1.6,10);
    F(x,rk,'#5d5045');
    x.save();P(x,rk);x.clip();
    for(let i=0;i<13;i++){const cx=710+i*23+R()*10;F(x,wob([[cx,960-i*6],[cx+14,930-i*5],[cx+26,1000],[cx-6,1000]],R,1,8),'#3e352d')}
    F(x,wob([[690,1000],[716,950],[760,918],[812,900],[860,892],[912,882],[960,872],[1000,868],[1000,884],[912,898],[860,906],[812,915],[768,934],[730,966],[708,1000]],R,1,8),'#7d6c5a');
    for(let i=0;i<9;i++){const cx=720+i*32+R()*12,cy=930-i*6+R()*30;F(x,wob([[cx,cy],[cx+18+R()*10,cy-8],[cx+30,cy-2],[cx+12,cy+6]],R,.8,6),'#857360')}
    speck(x,R,rk,['#4a3f36','#6d5f51','#2f2822','#8a7a66'],700,[1,3]);
    x.restore();
    tufts(x,R,740,1000,905,990,12,['#6f7d44','#7d8a4a','#9a9a5a']);
  },{seed:9,w:320,ox:-684,h:140,oy:-862});
  const back=B.bake(sc);
  // beam sprite: textured wedge, origin at its narrow end
  const beam=B.layer(x=>{
    const g=x.createLinearGradient(0,0,760,0);g.addColorStop(0,'rgba(246,200,90,.85)');g.addColorStop(.45,'rgba(246,206,110,.35)');g.addColorStop(1,'rgba(246,200,90,0)');
    x.fillStyle=g;P(x,[[0,-4],[760,-70],[760,70],[0,4]]);x.fill();
    x.lineCap='round';
    for(let i=0;i<260;i++){const u0=Math.pow(R(),1.4)*650,u1=u0+30+R()*160,v=(R()-.5)*1.8,w0=4+u0*66/760,w1=4+u1*66/760;
      x.globalAlpha=(.12+R()*.35)*(1-u0/760);x.strokeStyle=pick(R,['#fbe7a0','#f6c95c','#fff4cf','#e9b448']);x.lineWidth=.6+R()*1.4;
      x.beginPath();x.moveTo(u0,v*w0);x.lineTo(u1,v*w1);x.stroke()}
  },{w:780,h:160,ox:0,oy:80,seed:12,g:.7});
  const puff=puffSprite(B,R,['#b3aca2','#cbc4b8','#a39c92','#e2dbcf']);
  const wat=water(B,R,SEA,{top:'#b9d8e6',bot:'#7fb4da',dens:11,refl:[{x:500,w:150,c:'#efe7d6',h:280,n:300,a:.75},{x:500,w:46,c:'#f2c060',h:230,n:160,a:.6},{x:500,w:620,c:'#ebe2cf',h:50,n:200,a:.6}]});
  const NP=26,LIFE=16,pf=[];for(let i=0;i<NP;i++)pf.push([R()*TAU,.8+R()*.5,(R()-.5)*30]);
  const birds=[{x:200,y:260,v:12,s:6,p:0},{x:240,y:280,v:12,s:5,p:1.1},{x:700,y:420,v:-9,s:5,p:2.2},{x:1000,y:120,v:8,s:4,p:.6}];
  return(x,t)=>{
    put(x,back);
    // smoke drifting right and up from the lantern
    for(let i=0;i<NP;i++){const[ph,sz,dy]=pf[i],age=((t+i*LIFE/NP)%LIFE),f=age/LIFE;
      const px=508+f*470+sin(t*.4+ph)*12*f,py=148-f*130-f*f*60+dy*f+sin(t*.3+ph)*6*f,s=(.25+f*1.5)*sz,a=min(1,f*7)*Math.pow(1-f,1.6)*.6;
      if(a<.02)continue;x.globalAlpha=a;x.save();x.translate(px,py);x.rotate(ph*.3);put(x,puff,0,0,s);x.restore()}
    x.globalAlpha=1;
    wat(x,t);
    // boats
    boat(x,((t*7+300)%1400)-200,736,.55,t,1.1,{sail:C.red,hull:'#5a3d2a'});
    const bx=1180-((t*17+700)%1400);
    boat(x,bx,800,1.7,t,.3,{dir:-1,sail:'#efe3c8',hull:'#4f3424'});
    // rowing boat heading right, wrapping fully off-screen
    const rx=((t*8+210)%1120)-60;
    boat(x,rx,905,1.3,t,2.4,{sail:null,oars:1,hull:'#6a4630'});fig(x,rx-2,898,17,{c:C.orange,hd:C.white},t);
    flock(x,t,birds);
    // lantern: glow, fire, pillars
    const pulse=.5+.5*sin(t*2.3)*sin(t*1.3+1);
    glow(x,500,170,95+pulse*20,.4+pulse*.15);
    x.save();P(x,RC(474,156,526,186));x.clip();
    flame(x,492,186,22,t,0);flame(x,508,186,25,t,1.7);flame(x,500,186,29,t,3.1);
    x.restore();
    pillars(x);
    // rotating beam
    const phi=t*.5,c=cos(phi),sn=sin(phi);
    x.save();x.globalAlpha=.25+.75*Math.pow(abs(c),.7);x.translate(500,172);x.scale(c,1);x.rotate(-.2);put(x,beam);x.restore();
    x.globalAlpha=1;
    if(sn>0){const s=Math.pow(sn,6);glow(x,500,172,170,.75*s,'255,226,140');glow(x,500,172,46,.9*s,'255,248,220')}
    put(x,front);put(x,front2);
    // two watchers on the rocks
    fig(x,856,900,46,{c:C.blue,hd:C.white,dir:-1,ph:.3},t);
    fig(x,884,895,42,{c:C.red,hd:C.yellow,dir:-1,ph:2.1,sash:C.yellow},t);
  };
};
}
