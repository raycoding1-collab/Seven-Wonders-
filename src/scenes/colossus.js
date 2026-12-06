// Colossus of Rhodes: a bronze Helios with a radiate crown straddling the
// harbour mouth on two marble plinths, shading his eyes, cloth over one arm.
// The white town climbs a hill on the left; a rocky headland with cypress and
// umbrella pines on the right. Motion: a sail boat passes between his legs,
// moored boats bob, a rowboat, gulls circle his head, a glint runs along the
// crown, the water shimmers.
{
const hillY=x=>{const p=[[0,600],[90,560],[200,580],[300,640],[310,712]];for(let i=0;i<p.length-1;i++)if(x<=p[i+1][0])return lerp(p[i][1],p[i+1][1],(x-p[i][0])/(p[i+1][0]-p[i][0]));return 712};
const HEAD=[[742,712],[768,680],[786,646],[812,626],[852,604],[898,594],[944,590],[1000,602]];
const headY=x=>{const p=HEAD;if(x<=p[0][0])return 712;for(let i=0;i<p.length-1;i++)if(x<=p[i+1][0])return lerp(p[i][1],p[i+1][1],(x-p[i][0])/(p[i+1][0]-p[i][0]));return 602};
// limb as a tapered tube through [x,y,width] points (Catmull-Rom); A is the lit side
function tube(pts,n=5){
  const S=[];
  for(let i=0;i<pts.length-1;i++){const p0=pts[max(0,i-1)],p1=pts[i],p2=pts[i+1],p3=pts[min(pts.length-1,i+2)];
    for(let k=0;k<n;k++){const t=k/n,t2=t*t,t3=t2*t,f=(a,b,c,d)=>.5*(2*b+(-a+c)*t+(2*a-5*b+4*c-d)*t2+(-a+3*b-3*c+d)*t3);
      S.push([f(p0[0],p1[0],p2[0],p3[0]),f(p0[1],p1[1],p2[1],p3[1]),lerp(p1[2],p2[2],t)])}}
  S.push(pts[pts.length-1]);
  const A=[],Z=[];let s=0;
  for(let i=0;i<S.length;i++){const a=S[max(0,i-1)],b=S[min(S.length-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],m=Math.hypot(dx,dy)||1,nx=-dy/m,ny=dx/m,w=S[i][2]/2;
    A.push([S[i][0]+nx*w,S[i][1]+ny*w]);Z.push([S[i][0]-nx*w,S[i][1]-ny*w]);s+=nx+ny*.6}
  return s<0?{A,Z}:{A:Z,Z:A};
}
const GS=['#e9bf58','#b6802a','#f0d27a','#c99539'];
// bronze part: base gold, shadow plane on the right side, light edge on the left
function gpart(x,R,poly,shadow,lit,sp=1){
  F(x,poly,C.gold);
  if(sp)speck(x,R,poly,GS,Math.round(sp),[1,2.4],.8);
  x.save();P(x,poly);x.clip();
  if(shadow){x.globalAlpha=.88;F(x,shadow,C.goldS);x.globalAlpha=1}
  if(lit){x.globalAlpha=.9;F(x,lit,C.goldL);x.globalAlpha=1}
  x.restore();
}
function limb(x,R,pts,o={}){
  const{A,Z}=tube(pts,o.n||5),poly=A.concat(Z.slice().reverse()),M=A.map((p,i)=>L2(p,Z[i],o.m||.52)),H=A.map((p,i)=>L2(p,Z[i],.16));
  for(const e of[pts[0],pts[pts.length-1]]){if(o.caps===0)break;x.fillStyle=C.gold;x.beginPath();x.arc(e[0],e[1],e[2]/2-.5,0,TAU);x.fill()}
  gpart(x,R,poly,M.concat(Z.slice().reverse()),A.concat(H.slice().reverse()),o.sp??poly.length*3);
  return{A,Z,poly};
}
function box(x,R,x0,y0,x1,y1,d,o={}){
  const fr=wob(RC(x0,y0,x1-d,y1),R,.5,10),sd=[[x1-d,y0],[x1,y0-4.5],[x1,y1-3],[x1-d,y1]],tp=[[x0,y0],[x1-d,y0],[x1,y0-4.5],[x0+d,y0-4.5]];
  F(x,tp,o.top||'#fbf8f1');F(x,fr,o.c||'#f2ede2');F(x,sd,o.s||'#d2c7b2');
  speck(x,R,fr,['#e2dccd','#fbf8f0','#d7cfbd'],Math.round((x1-x0)*(y1-y0)*.05),[1,2.2],.8);
  line(x,[[x0,y0+1],[x1-d,y0+1]],'rgba(255,255,252,.9)',1.2);
  line(x,[[x0,y1-.6],[x1-d,y1-.6]],'rgba(130,115,90,.35)',1.2);
}
function plinth(x,R,x0,x1){
  const d=12;
  box(x,R,x0,698,x1,712,d);
  box(x,R,x0+4,690,x1-4,698,d-1);
  box(x,R,x0+10,660,x1-10,690,d-2);
  // die panel
  x.strokeStyle='rgba(150,135,110,.45)';x.lineWidth=1;x.strokeRect(x0+18,666,x1-x0-d-26,18);
  line(x,[[x0+19,667.2],[x1-d-8,667.2]],'rgba(255,255,250,.8)',.8);
  box(x,R,x0+4,652,x1-4,660,d-1);
  box(x,R,x0-2,640,x1+2,652,d+1);
  line(x,[[x0-2,646],[x1+2-d-1,646]],'rgba(150,135,110,.4)',1);
  F(x,[[x0+4,660],[x1-4-d+1,660],[x1-4-d+1,663],[x0+4,662.5]],'rgba(120,100,70,.22)');
  F(x,[[x0-2,652],[x1+2-d-1,652],[x1+2-d-1,655],[x0-2,654.5]],'rgba(120,100,70,.22)');
}
// tiny white town house: front, shaded side, flat roof
function house(x,R,bx,by,w,h){
  const sd=w*.34;
  F(x,[[bx+w,by-h],[bx+w+sd,by-h-3],[bx+w+sd,by-3],[bx+w,by]],'#d8ceba');
  F(x,[[bx,by-h],[bx+w,by-h],[bx+w+sd,by-h-3],[bx+sd,by-h-3]],'#fbf8f0');
  const f=wob(RC(bx,by-h,bx+w,by),R,.35,6);F(x,f,'#f4efe4');
  speck(x,R,f,['#e6dfd0','#fffdf8'],Math.round(w*h*.06),[1,2],.7);
  if(R()<.4){x.fillStyle=pick(R,[C.blue,C.blue,C.red,'#3f7a9a']);x.fillRect(bx+w*.25+R()*w*.3,by-h*.55,w*.2+1,h*.55)}
  else{x.fillStyle='#8a7a64';x.fillRect(bx+w*.3,by-h*.42,2.6,3)}
  if(R()<.5){x.fillStyle='#8a7a64';x.fillRect(bx+w*.65,by-h*.75,2.4,2.8)}
  if(R()<.18){x.fillStyle='#e7c995';x.beginPath();x.arc(bx+w*.5,by-h,w*.28,PI,TAU);x.fill()}
}
function pine(x,R,cx,by,h,r){
  x.strokeStyle='#5a3f28';x.lineWidth=3;x.lineCap='round';x.beginPath();x.moveTo(cx,by);x.quadraticCurveTo(cx+4,by-h*.6,cx+1,by-h);x.stroke();
  x.lineWidth=2;x.beginPath();x.moveTo(cx+1,by-h*.7);x.lineTo(cx-r*.45,by-h);x.moveTo(cx+2,by-h*.75);x.lineTo(cx+r*.5,by-h-1);x.stroke();
  for(let i=0;i<7;i++){x.fillStyle=i<4?'#233f2b':'#2f5638';blobP(x,R,cx+(R()-.5)*r*1.3-i*.6,by-h-3-i*.7+(R()-.5)*3,r*(.42+R()*.18),9,.3,.45);x.fill()}
  x.fillStyle='#4b7a4e';blobP(x,R,cx-r*.35,by-h-6,r*.35,8,.3,.4);x.fill();
}
SC.colossus=(B,R)=>{
  const H=615,SEA=712;
  // mo (moles), pl (plinths) and st (statue) are cropped sub-layers made inside
  // sc's painter so the random sequence is unchanged; the sail boat passes
  // between the hill and headland outlines (hl, hp), behind moles and plinths.
  let mo,pl,st,hl,hp;
  const sc=B.layer(x=>{
    skyW(x,H);
    x.fillStyle='rgba(238,196,110,.3)';x.beginPath();x.arc(172,138,38,0,TAU);x.fill();
    for(const[cx,cy,w]of[[760,150,190],[860,190,120],[300,250,140]]){
      for(let i=0;i<9;i++){x.fillStyle=i%3?'rgba(255,253,246,.55)':'rgba(214,196,160,.18)';blobP(x,R,cx+(R()-.5)*w,cy+(R()-.5)*14+(i%3?0:6),w*.22+R()*w*.12,10,.25,.32);x.fill()}}
    // distant sea band and far coast of Asia Minor
    F(x,wob([[330,H+2],[400,H-10],[470,H-7],[560,H-18],[650,H-14],[740,H-6],[800,H+2]],R,1,14),'#cfd3c7');
    F(x,wob([[560,H-18],[650,H-14],[740,H-6],[800,H+2],[600,H+2]],R,1,14),'#c2c6bc');
    const g=x.createLinearGradient(0,H,0,SEA);g.addColorStop(0,'#d9e6e2');g.addColorStop(1,'#bcd7e0');x.fillStyle=g;x.fillRect(0,H,1000,SEA-H);
    for(let i=0;i<260;i++){const y=H+3+Math.pow(R(),.8)*(SEA-H-3),dp=(y-H)/(SEA-H);x.fillStyle=pick(R,['rgba(146,198,228,.55)','rgba(250,247,236,.8)','rgba(120,176,214,.4)']);x.fillRect(R()*1000,y,(10+R()*40)*(.5+dp),.8+dp*1.4)}
    // headland (right)
    hp=wob(HEAD.concat([[1000,SEA],[742,SEA]]),R,1.6,10);
    F(x,hp,'#a6937a');
    x.save();P(x,hp);x.clip();
    for(let i=0;i<16;i++){const cx=750+i*16+R()*10,ty=headY(cx);x.globalAlpha=.75;F(x,wob([[cx,ty+14+R()*10],[cx+10+R()*8,ty+20+R()*20],[cx+16+R()*10,SEA],[cx-4,SEA]],R,1,8),'#7d6d58')}
    x.globalAlpha=1;
    for(let i=0;i<7;i++){const cx=760+R()*230,ty=headY(cx)+30+R()*50;F(x,wob([[cx,ty],[cx+26+R()*20,ty-4],[cx+36,ty+8],[cx+6,ty+10]],R,1,6),'#bba98b')}
    const top=[];for(let xx=742;xx<=1000;xx+=8)top.push([xx,headY(xx)-2]);for(let xx=1000;xx>=742;xx-=8)top.push([xx,headY(xx)+9+sin(xx*.07)*3]);
    F(x,top,'#c7b592');
    speck(x,R,hp,['#8c7b64','#bfae8f','#6f604d','#b09d80'],900,[1,3]);
    x.restore();
    tufts(x,R,790,990,600,640,14,['#7d8a4a','#6f7d44','#9a9a5a']);
    // town hill (left)
    hl=wob([[0,600],[90,560],[200,580],[300,640],[312,SEA],[0,SEA]],R,1.2,10);
    F(x,hl,'#d9cfb3');
    F(x,wob([[0,600],[90,560],[70,640],[30,712],[0,712]],R,1,10),'#e3dac2');
    F(x,wob([[200,580],[300,640],[312,712],[230,712],[240,640]],R,1,10),'#cbbf9f');
    speck(x,R,hl,['#c9bd9c','#e7dfca','#bfb291'],700,[1,2.6]);
    // temple of Helios on the acropolis
    {const cx=92,by=563;
      F(x,wob([[cx-40,by],[cx+40,by],[cx+44,by+24],[cx-46,by+30]],R,.6,8),'#e2d8c2');F(x,wob([[cx+26,by],[cx+40,by],[cx+44,by+24],[cx+30,by+26]],R,.5,6),'#cfc4ab');
      x.strokeStyle='rgba(140,120,90,.35)';x.lineWidth=.8;x.beginPath();for(let y=by+6;y<by+26;y+=6){x.moveTo(cx-42,y);x.lineTo(cx+42,y)}x.stroke();
      for(let k=0;k<2;k++)F(x,RC(cx-34+k*3,by-5-k*4,cx+34-k*3,by-k*4),k?'#f4efe4':'#e5dccb');
      for(let i=0;i<6;i++){const c=cx-26+i*10.4;F(x,RC(c-1.9,by-28,c+1.9,by-8),'#f7f3ea');F(x,RC(c+.6,by-28,c+1.9,by-8),'#d8ceba')}
      F(x,RC(cx-30,by-32,cx+30,by-27),'#f4efe4');F(x,RC(cx+18,by-32,cx+30,by-27),'#d8ceba');
      F(x,[[cx-31,by-32],[cx,by-43],[cx+31,by-32]],'#f7f3ea');F(x,[[cx,by-43],[cx+31,by-32],[cx,by-32]],'#ddd3bf');
      x.fillStyle='rgba(90,75,55,.4)';x.fillRect(cx-26,by-26,52,2)}
    // houses
    const hs=[];for(let i=0;i<160&&hs.length<38;i++){const w=15+R()*16,bx=4+R()*(284-w),tp=max(hillY(bx),hillY(bx+w))+12,by=tp+R()*(686-tp);
      if(by>686||(bx<130&&by<585)||bx+w*1.4>hillX(by))continue;hs.push([bx,by,w,10+R()*14])}
    hs.sort((a,b)=>a[1]-b[1]);
    for(const[bx,by,w,h]of hs)house(x,R,bx,by,w,h);
    for(let i=0;i<7;i++){const cx=20+R()*240,by=hillY(cx)+20+R()*80;if(by<695)cypress(x,R,cx,by,16+R()*14,5,{c:'#3a5a3c',l:'#56805a'})}
    // city wall with towers along the water
    {const wy=688;F(x,wob(RC(0,wy,306,SEA),R,.5,10),'#e9e0cb');
      x.strokeStyle='rgba(150,130,100,.35)';x.lineWidth=.8;x.beginPath();for(let y=wy+6;y<SEA;y+=6){x.moveTo(0,y);x.lineTo(306,y)}x.stroke();
      crenel(x,2,304,wy,'#e9e0cb',6,10);
      for(const tx of[18,106,196,282]){const tw=22;F(x,wob(RC(tx,wy-18,tx+tw,SEA),R,.4,6),'#efe7d4');F(x,RC(tx+tw*.62,wy-18,tx+tw,SEA),'#d3c8b0');crenel(x,tx,tx+tw,wy-18,'#efe7d4',5,8.5);
        x.fillStyle='#6a5a46';x.fillRect(tx+8,wy-10,2.2,6);x.fillStyle='#6a5a46';x.fillRect(tx+8,wy+4,2.2,5)}}
    // moles (harbour breakwaters)
    mo=B.layer(x=>{for(const[a,b]of[[290,330],[690,782]]){const m=wob(RC(a,697,b,SEA),R,.5,8);F(x,m,'#d7cab0');F(x,RC(a,697,b,700),'#ece3d0');
      x.strokeStyle='rgba(120,100,75,.4)';x.lineWidth=.9;x.beginPath();x.moveTo(a,705);x.lineTo(b,705);for(let xx=a+6;xx<b;xx+=14){x.moveTo(xx,700);x.lineTo(xx,705);x.moveTo(xx+7,705);x.lineTo(xx+7,SEA)}x.stroke()}},
      {w:510,h:24,ox:-282,oy:-692,seed:6});
    // things on the headland
    for(const[cx,h]of[[792,62],[806,48],[830,74]])cypress(x,R,cx,headY(cx)+5,h,13);
    pine(x,R,872,headY(872)+4,40,30);pine(x,R,944,headY(944)+3,46,36);pine(x,R,986,headY(986)+4,34,24);
    cypress(x,R,912,headY(912)+4,58,12);
    bush(x,R,850,headY(850)+2,10,[C.g2,C.g3,C.g4],{n:5});bush(x,R,965,headY(965),9,[C.g2,C.g3],{n:4});
    pl=B.layer(x=>{plinth(x,R,318,432);plinth(x,R,588,702)},{w:410,h:86,ox:-305,oy:-630,seed:6});
    st=B.layer(x=>statue(x,R),{w:360,h:500,ox:-330,oy:-160,seed:6});
  },{seed:6});
  function hillX(y){return y<640?lerp(200,300,(y-580)/60)+8:lerp(300,310,(y-640)/72)}
  function statue(x,R){
    // legs
    limb(x,R,[[482,410,60],[464,462,52],[442,508,40],[428,537,33],[414,566,37],[399,600,27],[388,628,18]]);
    limb(x,R,[[538,410,60],[556,462,52],[578,508,40],[592,537,33],[606,566,37],[621,600,27],[632,628,18]]);
    // knee and calf lines
    x.strokeStyle='rgba(140,90,25,.55)';x.lineWidth=1.6;x.lineCap='round';
    x.beginPath();x.arc(430,534,9,.3,2.4);x.moveTo(424,560);x.quadraticCurveTo(415,580,410,604);x.stroke();
    x.beginPath();x.arc(590,534,9,.7,2.8);x.moveTo(608,560);x.quadraticCurveTo(616,580,618,604);x.stroke();
    // feet on the plinth tops
    for(const s of[-1,1]){const cx=510+s*(s<0?132:127),f=[[cx-9,622],[cx+9,622],[cx+12+s*2,634],[cx+s*24,636],[cx+s*24,640],[cx-14,640],[cx-12,632]];
      gpart(x,R,wob(f,R,.4,5),[[cx+2,618],[cx+30,618],[cx+30,641],[cx+2,641]],null,30)}
    // torso
    const tor=[[449,298],[470,286],[498,280],[522,280],[550,286],[572,298],[568,330],[557,362],[549,400],[471,400],[463,362],[452,330]];
    x.beginPath();smoothP(x,tor);x.fillStyle=C.gold;x.fill();
    x.save();smoothP(x,tor);x.clip();
    speck(x,R,RC(440,270,580,405),GS,320,[1,2.4],.8);
    x.globalAlpha=.88;F(x,[[517,270],[590,270],[590,405],[527,405],[520,372],[524,340],[528,316]],C.goldS);
    x.globalAlpha=.9;F(x,[[440,290],[466,282],[462,330],[470,368],[476,405],[440,405]],C.goldL);x.globalAlpha=1;
    // pectorals, abdominals, serratus
    x.strokeStyle='rgba(130,80,20,.6)';x.lineWidth=2;x.lineCap='round';x.beginPath();
    x.moveTo(466,330);x.quadraticCurveTo(486,350,508,340);x.moveTo(512,340);x.quadraticCurveTo(534,350,556,330);
    x.moveTo(510,300);x.lineTo(510,394);
    x.moveTo(492,360);x.quadraticCurveTo(500,358,507,362);x.moveTo(513,362);x.quadraticCurveTo(520,358,528,360);
    x.moveTo(494,378);x.quadraticCurveTo(500,376,507,379);x.moveTo(513,379);x.quadraticCurveTo(520,376,527,378);
    x.moveTo(470,352);x.quadraticCurveTo(480,376,486,398);x.moveTo(550,352);x.quadraticCurveTo(540,376,534,398);
    x.moveTo(488,296);x.quadraticCurveTo(498,302,506,296);x.moveTo(514,296);x.quadraticCurveTo(522,302,532,296);x.stroke();
    x.fillStyle='rgba(130,80,20,.6)';x.beginPath();x.arc(510,388,1.8,0,TAU);x.fill();
    x.fillStyle='rgba(255,232,150,.45)';x.beginPath();x.moveTo(470,318);x.quadraticCurveTo(486,308,500,318);x.quadraticCurveTo(486,332,470,326);x.fill();
    x.restore();
    // short drapery / kilt at the hips
    const k=wob([[466,396],[554,396],[567,424],[562,448],[547,441],[532,455],[514,472],[498,456],[482,446],[463,452],[454,428]],R,.6,6);
    F(x,k,'#efe4cc');
    x.save();P(x,k);x.clip();F(x,[[526,390],[580,390],[580,480],[516,480],[522,440]],'#cdbd9c');
    speck(x,R,k,['#e2d6bb','#f8f1e2','#cbbb98'],140,[1,2.4],.8);
    x.strokeStyle='rgba(150,125,85,.6)';x.lineWidth=1.3;x.beginPath();
    for(const[a,b,c]of[[548,470,446],[548,488,458],[546,504,468],[546,518,468],[550,532,458],[552,548,444]]){x.moveTo(a,402);x.quadraticCurveTo(lerp(a,b,.6),lerp(402,c,.4),b,c)}x.stroke();
    x.restore();
    F(x,wob([[544,398],[556,396],[560,414],[552,432],[546,420]],R,.4,4),'#e6d9bc');F(x,[[550,400],[556,397],[560,414],[553,428]],'#c4b391');
    F(x,wob(RC(468,392,552,401),R,.4,6),C.goldS);line(x,[[470,393.5],[550,393.5]],C.goldL,1.2);
    // hanging left arm (viewer right) with hand
    limb(x,R,[[566,300,33],[578,334,27],[586,370,23],[594,406,21],[601,440,16]]);
    // radiate crown: rays behind the head
    const rays=[];for(let i=0;i<9;i++){const a=-PI*.93+i/8*PI*.86;rays.push(a);
      const bx=510+cos(a)*22,by=232+sin(a)*26,tx=510+cos(a)*56,ty=232+sin(a)*58,nx=-sin(a)*5.2,ny=cos(a)*5.2;
      F(x,[[bx-nx,by-ny],[tx,ty],[bx+nx,by+ny]],C.goldL);F(x,[[bx,by],[tx,ty],[bx+nx,by+ny]],C.gold);
      line(x,[[bx-nx*.5,by-ny*.5],[lerp(bx,tx,.8),lerp(by,ty,.8)]],'#fbe7a6',1)}
    // neck
    gpart(x,R,wob([[494,288],[526,288],[526,254],[494,254]],R,.4,5),[[512,250],[530,250],[530,290],[514,290]],[[490,250],[500,250],[499,290],[490,290]],40);
    line(x,[[500,262],[510,268],[520,262]],'rgba(130,80,20,.45)',1.4);
    // head
    x.fillStyle=C.gold;x.beginPath();x.ellipse(510,232,24,29,0,0,TAU);x.fill();
    x.save();x.beginPath();x.ellipse(510,232,24,29,0,0,TAU);x.clip();
    speck(x,R,RC(486,203,534,261),GS,70,[1,2.2],.8);
    x.globalAlpha=.88;x.fillStyle=C.goldS;x.beginPath();x.ellipse(530,236,20,34,0,0,TAU);x.fill();
    x.globalAlpha=.85;x.fillStyle=C.goldL;x.beginPath();x.ellipse(492,228,8,22,0,0,TAU);x.fill();x.globalAlpha=1;
    // hair curls and diadem band
    for(let i=0;i<11;i++){const a=-PI*.98+i/10*PI*.96;x.fillStyle=i%2?C.goldS:'#bd8a2e';x.beginPath();x.arc(510+cos(a)*21,230+sin(a)*24,4.4,0,TAU);x.fill()}
    x.strokeStyle='#f4d98a';x.lineWidth=3;x.beginPath();x.ellipse(510,232,23,27,0,PI*1.05,PI*1.95);x.stroke();
    // face in the hand's shade
    x.fillStyle='rgba(120,72,18,.45)';x.beginPath();x.ellipse(510,219,26,9,0,0,TAU);x.fill();
    x.fillStyle='rgba(95,58,15,.7)';x.fillRect(498,224,7,2.6);x.fillRect(515,224,7,2.6);
    F(x,[[510,226],[515,242],[509,243]],'rgba(130,80,20,.55)');
    line(x,[[504,250],[515,250]],'rgba(110,65,15,.7)',1.6);
    x.restore();
    x.fillStyle=C.goldS;x.beginPath();x.ellipse(486.5,236,3,6,0,0,TAU);x.fill();
    // raised right arm (viewer left) shading the eyes
    limb(x,R,[[452,300,34],[434,282,28],[416,262,23],[420,246,21],[446,232,19],[472,222,15]],{n:6});
    // hand, flat across the brow
    gpart(x,R,wob([[466,214],[490,206],[514,203],[521,207],[516,212],[493,220],[472,230]],R,.3,5),[[466,220],[525,206],[525,214],[466,234]],[[466,214],[520,202],[520,205],[466,218]],20);
    line(x,[[492,212],[516,206]],'rgba(130,80,20,.5)',1);
    // cloth draped over the forearm, falling long
    const tail=(y0,y1,c0,c1,w0,w1,ph)=>{const Lp=[],Rp=[],n=14;
      for(let i=0;i<=n;i++){const f=i/n,y=lerp(y0,y1,f),c=lerp(c0,c1,f*f)+sin(f*7+ph)*2.2,w=lerp(w0,w1,f)/2;Lp.push([c-w+sin(f*11+ph)*1.4,y]);Rp.push([c+w+sin(f*9+ph*2)*1.4,y])}
      const hem=[];const z=Rp[n],a=Lp[n],m=5;for(let k=1;k<m;k++){const f=k/m;hem.push([lerp(z[0],a[0],f),lerp(z[1],a[1],f)+(k%2?-8:2)+f*-4])}
      return Rp.concat(hem,Lp.slice().reverse())};
    const tails=[tail(402,562,587,584,22,15,0),tail(410,606,614,626,22,30,2)];
    for(const tl of tails){F(x,tl,'#efe4cc');x.save();P(x,tl);x.clip();const[x0,,x1]=bbox(tl),m=lerp(x0,x1,.55);
      F(x,[[m,390],[660,390],[660,620],[m+3,620]],'#cdbd9c');F(x,[[x0-2,390],[x0+4,390],[x0+4,620],[x0-2,620]],'#fbf6ea');
      speck(x,R,tl,['#e2d6bb','#f8f1e2','#cbbb98'],90,[1,2.4],.8);
      x.strokeStyle='rgba(150,125,85,.6)';x.lineWidth=1.2;x.beginPath();x.moveTo(lerp(x0,x1,.35),412);x.quadraticCurveTo(lerp(x0,x1,.3),500,lerp(x0,x1,.38),600);x.moveTo(lerp(x0,x1,.75),416);x.quadraticCurveTo(lerp(x0,x1,.7),510,lerp(x0,x1,.8),604);x.stroke();x.restore()}
    gpart(x,R,wob([[594,436],[608,434],[613,450],[609,462],[597,460]],R,.3,4),[[604,430],[616,430],[616,466],[604,466]],null,10);
    line(x,[[600,452],[608,450]],'rgba(130,80,20,.5)',1);
    const wr=wob([[575,394],[600,397],[627,408],[626,424],[601,416],[575,413]],R,.4,5);F(x,wr,'#f3ead6');
    F(x,[[600,397],[627,408],[626,424],[601,416]],'#d9cbab');line(x,[[578,405],[600,408],[624,418]],'rgba(150,125,85,.6)',1.2);
  }
  const front=B.layer(x=>{
    const rk=wob([[770,1000],[792,950],[830,918],[880,896],[930,880],[970,872],[1000,866],[1000,1000]],R,1.6,10);
    F(x,rk,'#8f7d65');
    x.save();P(x,rk);x.clip();
    for(let i=0;i<10;i++){const cx=790+i*22+R()*10;F(x,wob([[cx,960-i*8],[cx+14,930-i*6],[cx+24,1000],[cx-4,1000]],R,1,8),'#6b5b47')}
    F(x,wob([[770,1000],[792,950],[830,918],[880,896],[930,880],[970,872],[1000,866],[1000,880],[930,893],[880,910],[836,930],[800,960],[786,1000]],R,1,8),'#b7a385');
    speck(x,R,rk,['#7a6a55','#a8957a','#5f513f','#c2b091'],600,[1,3]);
    x.restore();
    cypress(x,R,880,918,170,32);cypress(x,R,936,894,310,56);
    bush(x,R,862,910,22,[C.g1,C.g2,C.g3,C.g4]);bush(x,R,986,880,20,[C.g1,C.g2,C.g3]);bush(x,R,812,955,15,[C.g2,C.g3,C.g4],{n:6});
    tufts(x,R,800,1000,905,990,16,['#7d8a4a','#6f7d44','#9a9a5a','#b7a76a']);
  },{w:240,h:440,ox:-760,oy:-560,seed:8});
  B.keep(mo,pl);// also drawn over the passing boat each frame
  const back=B.bake(sc,mo,pl,st);
  // the passing lane: inside x 300..790 but outside the hill and the headland;
  // below the waterline only between the hill's foot and the headland's foot
  const lane=x=>{x.beginPath();P(x,[[300,600],[790,600],[790,SEA],[742,SEA],[742,740],[312,740],[312,SEA],[300,SEA]]);
    for(const q of[hl,hp]){x.moveTo(q[0][0],q[0][1]);for(let i=1;i<q.length;i++)x.lineTo(q[i][0],q[i][1]);x.closePath()}x.clip('evenodd')};
  const PB=644,plk=B.k;// plinth rows below the feet, redrawn over the boat
  const wat=water(B,R,SEA,{refl:[{x:510,w:90,c:'#c9963a',h:240,n:260,a:.75},{x:375,w:112,c:'#f6f1e6',h:70,n:120,a:.85},{x:645,w:112,c:'#f6f1e6',h:70,n:120,a:.85},
    {x:150,w:300,c:'#f2ece0',h:60,n:180,a:.7},{x:880,w:240,c:'#7d6d58',h:60,n:140,a:.5}]});
  const rays=[];for(let i=0;i<9;i++)rays.push(-PI*.93+i/8*PI*.86);
  const gulls=[{p:0,r:118,v:.42,y:-20},{p:2.3,r:96,v:.36,y:10},{p:4.4,r:140,v:.3,y:-40}];
  return(x,t)=>{
    put(x,back);
    wat(x,t);
    // sail boat passing between the legs, behind the moles and plinths
    {const sx=((t*21+400)%1400)-200,BY=709,bs=1.05;
      if(sx>270&&sx<830){x.save();lane(x);
        boat(x,sx,BY,bs,t,.7,{sail:'#efe3c8',hull:'#5b3a24'});
        const b=sin(t*1.6+.7)*1.1;x.translate(sx,BY+b);x.rotate(sin(t*1.1+.7)*.035);x.scale(bs,bs);x.fillStyle='rgba(196,70,47,.85)';x.fillRect(-10.5,-27,24,6);x.restore();
        put(x,mo);const r0=Math.floor((PB-630)*plk);x.drawImage(pl.c,0,r0,pl.c.width,pl.c.height-r0,305,630+r0/plk,pl.w,(pl.c.height-r0)/plk)}}
    // moored boats near the town, rowboat
    for(const[bx,by,s,ph]of[[118,734,.95,0],[170,742,1.05,1.4]]){const b=sin(t*1.6+ph)*1.1;line(x,[[bx+1*s,by+b-4*s],[bx+1*s,by+b-34*s]],'#3a2a1e',1.4);
      line(x,[[bx-10*s,by+b-30*s],[bx+12*s,by+b-30*s]],'#efe6d2',2.6);boat(x,bx,by,s,t,ph,{sail:null,hull:ph?'#5a3d2a':'#38506a'})}
    const rx=1180-((t*9+500)%1400);
    boat(x,rx,880,1.35,t,2.2,{sail:null,oars:1,dir:-1,hull:'#6a4630'});
    fig(x,rx+2,872,17,{c:C.red,hd:C.white},t);
    // people on the right mole
    fig(x,742,697,13,{c:C.blue,hd:C.white,ph:.4},t);fig(x,754,697,12,{c:C.orange,ph:1.8},t);
    // glint travelling along the crown
    const u=(t*.32)%1.5;
    if(u<1){const f=u*8,i=Math.floor(f),fr=f-i,a=lerp(rays[i],rays[min(8,i+1)],fr),r=50+sin(fr*PI)*-6,gx=510+cos(a)*r,gy=232+sin(a)*(r+2),al=sin(PI*u)*.95;
      x.save();x.globalAlpha=al;glow(x,gx,gy,14,.8,'255,244,200');x.fillStyle='#fffbe8';x.translate(gx,gy);x.rotate(t*1.5);
      x.beginPath();for(let k=0;k<8;k++){const rr=k%2?1.4:7;x.lineTo(cos(k*PI/4)*rr,sin(k*PI/4)*rr)}x.closePath();x.fill();x.restore()}
    // gulls circling the head
    for(const g of gulls){const a=t*g.v+g.p;bird(x,510+cos(a)*g.r,205+g.y+sin(a)*g.r*.32,6+sin(a)*1.2,t,g.p*3,'#4b4540')}
    put(x,front);
  };
};
}
