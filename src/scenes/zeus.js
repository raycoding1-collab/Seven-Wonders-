// Statue of Zeus at Olympia: the cella seen from the doorway, one-point
// perspective, two-storey Doric colonnades, Zeus enthroned in ivory and gold,
// the pool of olive oil at his feet.
// Motion: lamp flames flicker, a breathing shaft of light with drifting dust,
// the oil ripples his reflection, visitors look up, one walks past.
{
const VX=500,VY=430;
// room coords: X -1..1 across, Y 0 floor..1 ceiling, z 0 doorway..1 back wall
const SZ=z=>1/(.512+.488*z);
const pr=(X,Y,z)=>{const s=SZ(z);return[VX+X*250*s,VY+(292-602*Y)*s]};
const quadZ=(X0,X1,Y0,Y1,z0,z1)=>X0===X1?[pr(X0,Y0,z0),pr(X0,Y0,z1),pr(X0,Y1,z1),pr(X0,Y1,z0)]:[pr(X0,Y0,z0),pr(X1,Y0,z0),pr(X1,Y1,z1),pr(X0,Y1,z1)];
// Doric column (X centre, depth z) from Y0 to Y1, radius r in room units
function column(x,R,X,z,Y0,Y1,r,o={}){
  const s=SZ(z),cx=pr(X,0,z)[0],hw=r*250*s,yb=pr(X,Y0,z)[1],yt=pr(X,Y1,z)[1],ht=hw*.84,ch=hw*.36;
  const sh=[[cx-hw,yb],[cx+hw,yb],[cx+ht,yt+ch*1.6],[cx-ht,yt+ch*1.6]];
  F(x,wob(sh,R,.5,14),'#efe5cf');
  F(x,[[cx+hw*.28,yb],[cx+hw,yb],[cx+ht,yt+ch*1.6],[cx+ht*.28,yt+ch*1.6]],'#d4c3a0');
  F(x,[[cx+hw*.72,yb],[cx+hw,yb],[cx+ht,yt+ch*1.6],[cx+ht*.72,yt+ch*1.6]],'#bba783');
  const nf=o.fl||9;
  for(let i=1;i<nf;i++){const u=i/nf*2-1;line(x,[[cx+u*hw*.97,yb],[cx+u*ht*.97,yt+ch*1.6]],u>.2?'#a08c6a':'#cdbd9a',max(.6,hw*.045),.75)}
  line(x,[[cx-hw*.88,yb],[cx-ht*.88,yt+ch*1.6]],'#fbf5e6',max(.8,hw*.08),.8);
  speck(x,R,sh,['#e2d6bb','#c9b996','#f7f0df'],Math.round(hw*(yb-yt)/40),[.8,2.2]);
  // echinus + abacus
  const e=[[cx-ht,yt+ch*1.6],[cx+ht,yt+ch*1.6],[cx+hw*1.18,yt+ch*.75],[cx-hw*1.18,yt+ch*.75]];
  F(x,e,'#e8dcc0');F(x,[[cx+ht*.3,yt+ch*1.6],[cx+ht,yt+ch*1.6],[cx+hw*1.18,yt+ch*.75],[cx+hw*.4,yt+ch*.75]],'#c8b692');
  F(x,RC(cx-hw*1.25,yt,cx+hw*1.25,yt+ch*.78),'#f2e9d4');F(x,RC(cx+hw*.45,yt,cx+hw*1.25,yt+ch*.78),'#cbb995');
  line(x,[[cx-ht,yt+ch*1.6+1],[cx+ht,yt+ch*1.6+1]],'#a8946f',max(.6,hw*.04),.8);
}
// gallery band (architrave, triglyph frieze, gallery lip) along X face
function band(x,R,X,Y0,Y1,z0,z1,tri){
  const sd=Math.sign(X),a=quadZ(X,X,Y0,Y1,z0,z1);
  F(x,a,'#e9dcc0');
  const ym=lerp(Y0,Y1,.45);F(x,quadZ(X,X,ym,Y1,z0,z1),'#dccbaa');
  if(tri)for(let z=z0+.03;z<z1-.02;z+=.055){F(x,quadZ(X,X,ym+.006,Y1-.008,z,z+.018),'#5d6a78');
    line(x,[pr(X,ym+.01,z+.009),pr(X,Y1-.012,z+.009)],'#3c4652',.8,.8)}
  F(x,quadZ(X,X,Y1-.006,Y1+.016,z0,z1),'#f4ecd9');
  line(x,[pr(X,Y0,z0),pr(X,Y0,z1)],'#a89574',1.2,.8);line(x,[pr(X,ym,z0),pr(X,ym,z1)],'#b8a582',1,.8);
  line(x,[pr(X,Y1+.016,z0),pr(X,Y1+.016,z1)],'#9a876a',1.1,.7);
  speck(x,R,a,['#d1c2a0','#f5eedc','#c2b08a'],260,[.8,2.4]);
}
// tiny gold figure (relief / finial)
function gfig(x,X,Y,h,c,c2){x.fillStyle=c;x.beginPath();x.moveTo(X-h*.13,Y-h*.72);x.lineTo(X+h*.13,Y-h*.72);x.lineTo(X+h*.2,Y);x.lineTo(X-h*.2,Y);x.closePath();x.fill();
  x.beginPath();x.arc(X,Y-h*.84,h*.12,0,TAU);x.fill();if(c2){x.fillStyle=c2;x.fillRect(X+h*.03,Y-h*.72,h*.15,h*.72)}}
// person seen from behind, feet at (X,Y), looking up at the statue
function viewer(x,X,Y,h,o,t){
  const s=h/40,ph=o.ph||0,tilt=sin(t*.35+ph)*.06;
  x.save();x.translate(X,Y);x.scale(s,s);
  x.fillStyle='rgba(30,20,12,.22)';x.beginPath();x.ellipse(1,0,9,1.6,0,0,TAU);x.fill();
  x.fillStyle=o.skin||C.skin;x.fillRect(-3.6,-3,2.4,3);x.fillRect(1.2,-3,2.4,3);
  x.fillStyle=o.c;x.beginPath();x.moveTo(-4.6,-31.5);x.lineTo(4.6,-31.5);x.lineTo(7.4,-3);x.lineTo(-7,-3);x.closePath();x.fill();
  x.fillStyle='rgba(40,20,10,.22)';x.beginPath();x.moveTo(1.6,-31.5);x.lineTo(4.6,-31.5);x.lineTo(7.4,-3);x.lineTo(3,-3);x.closePath();x.fill();
  if(o.m){x.fillStyle=o.m;x.beginPath();x.moveTo(-5,-31);x.lineTo(-1,-31.5);x.lineTo(6.8,-12);x.lineTo(7.2,-7);x.lineTo(-6.6,-9);x.lineTo(-5.6,-18);x.closePath();x.fill();
    x.fillStyle='rgba(40,20,10,.18)';x.beginPath();x.moveTo(-6.6,-9);x.lineTo(7.2,-7);x.lineTo(7.1,-9.5);x.lineTo(-6.3,-11.5);x.closePath();x.fill()}
  x.lineCap='round';x.strokeStyle=o.arm||o.c;x.lineWidth=2.6;x.beginPath();
  if(o.point){const a=sin(t*.5+ph)*.08;x.moveTo(3.6,-29);x.lineTo(9+a*10,-41-a*6);x.stroke();x.fillStyle=o.skin||C.skin;x.beginPath();x.arc(9.6+a*10,-42.5-a*6,1.4,0,TAU);x.fill()}
  else{x.moveTo(-4.4,-29);x.lineTo(-6,-17);x.stroke()}
  x.translate(0,-31.5);x.rotate(tilt);
  x.fillStyle=o.skin||C.skin;x.fillRect(-1.4,-3,2.8,3);
  x.fillStyle=o.hair||'#2e2119';x.beginPath();x.ellipse(0,-6.6+(o.up||0),3.9,4.1,0,0,TAU);x.fill();
  if(o.hd){x.fillStyle=o.hd;x.beginPath();x.ellipse(0,-7.4+(o.up||0),4.3,3.6,0,PI*1.05,PI*1.95+PI);x.fill()}
  x.restore();
}
SC.zeus=(B,R)=>{
  const ivory='#f0e2c6',ivS='#d8c19b',gold=C.gold,goldS=C.goldS,goldL=C.goldL,ebony='#3a2a1f';
  const colsZ=[-.2,.17,.47,.76],CX=.8,CR=.072;
  // ---------- room ----------
  const room=B.layer(x=>{
    // ceiling, coffered
    F(x,[pr(-1,1,1),pr(1,1,1),pr(1,1,.25),pr(-1,1,.25)],'#b69a70');
    const zs=[];for(let z=1;z>.25;z-=.075)zs.push(z);
    for(let i=0;i<zs.length;i++){const z1=zs[i],z0=z1-.075;
      for(let X=-1;X<.99;X+=.2){const ix=.035,iz=.012;
        F(x,[pr(X+ix,1,z0+iz),pr(X+.2-ix,1,z0+iz),pr(X+.2-ix,1,z1-iz),pr(X+ix,1,z1-iz)],'#8e7150');
        F(x,[pr(X+ix*1.9,1,z0+iz*2),pr(X+.2-ix*1.9,1,z0+iz*2),pr(X+.2-ix*1.9,1,z1-iz*2),pr(X+ix*1.9,1,z1-iz*2)],'#33496a');
        const c=pr(X+.1,1,z1-.0375),s=SZ(z1);x.fillStyle='#d9ab45';x.beginPath();x.arc(c[0],c[1],1.3*s,0,TAU);x.fill();
        line(x,[pr(X+ix,1,z1-iz),pr(X+.2-ix,1,z1-iz)],'#d2b78a',.9*s,.7)}
      line(x,[pr(-1,1,z1),pr(1,1,z1)],'#7a603f',1.4*SZ(z1),.6)}
    for(let X=-1;X<=1.01;X+=.2)line(x,[pr(X,1,1),pr(X,1,.25)],'#d6bd90',1.1,.55);
    // side walls
    const LW=[pr(-1,1,1),pr(-1,0,1),pr(-1,0,-.3),pr(-1,1,-.3)],RW=[pr(1,1,1),pr(1,0,1),pr(1,0,-.3),pr(1,1,-.3)];
    F(x,wob(LW,R,1,20),'#cfb98f');F(x,wob(RW,R,1,20),'#dcc79f');
    for(const sd of[-1,1]){
      F(x,quadZ(sd,sd,0,.12,-.3,1),'#9b5236');F(x,quadZ(sd,sd,.12,.135,-.3,1),'#e8d8b5');
      F(x,quadZ(sd,sd,.58,.64,-.3,1),'#a24f34');
      for(let z=-.28;z<1;z+=.04)F(x,quadZ(sd,sd,.595,.625,z,z+.018),'#e6c66e');
      speck(x,R,sd<0?LW:RW,['#c4ab7e','#e6d5b0','#bba27a'],900,[1,3]);
      // high window on the left wall
    }
    // the window that lets the shaft in
    const wn=quadZ(-1,-1,.76,.93,.27,.37);F(x,wn,'#fbf4e0');
    F(x,[wn[0],wn[1],pr(-1,.78,.37),pr(-1,.78,.27)],'#d8c49c');
    line(x,[wn[0],wn[3]],'#a8916b',1.3,.8);
    // back wall
    const bw=RC(250,120,750,722);F(x,bw,'#e6d4ad');
    F(x,RC(250,660,750,722),'#9b5236');F(x,RC(250,656,750,662),'#e8d8b5');
    F(x,RC(250,120,750,136),'#d9c59b');line(x,[[250,136],[750,136]],'#a8916b',1.2,.8);
    speck(x,R,bw,['#d6c194','#efe1c0','#cdb78a'],1100,[1,3]);
    // blue panel behind the god
    const pn=RC(320,140,680,700);F(x,pn,'#2d4a6b');
    speck(x,R,pn,['#25405f','#3a5a7e','#203852'],1500,[1,3.2]);
    for(let i=0;i<70;i++){const sx=330+R()*340,sy=150+R()*540;x.fillStyle='rgba(222,178,80,.55)';x.beginPath();x.arc(sx,sy,.9+R()*.8,0,TAU);x.fill()}
    x.strokeStyle='#c99a3a';x.lineWidth=3;x.strokeRect(323,143,354,554);x.lineWidth=1;x.strokeStyle='#e8c46a';x.strokeRect(329,149,342,542);
    // floor
    const fl=[pr(-1,0,1),pr(1,0,1),pr(1,0,-.3),pr(-1,0,-.3)];
    const g=x.createLinearGradient(0,722,0,1000);g.addColorStop(0,'#7d6c56');g.addColorStop(1,'#b8a483');x.fillStyle=g;P(x,fl);x.fill();
    for(let z=-.3;z<1;z+=.1)for(let X=-1;X<1;X+=.2){if(R()<.5)continue;x.globalAlpha=.12+R()*.12;F(x,[pr(X,0,z),pr(X+.2,0,z),pr(X+.2,0,z+.1),pr(X,0,z+.1)],R()<.5?'#5d4f3e':'#d6c4a2')}
    x.globalAlpha=1;
    for(let X=-1;X<=1.01;X+=.2)line(x,[pr(X,0,1),pr(X,0,-.3)],'#5b4c3a',1.1,.45);
    for(let z=-.3;z<1;z+=.1)line(x,[pr(-1,0,z),pr(1,0,z)],'#5b4c3a',1.2*SZ(z)*.7,.45);
    speck(x,R,fl,['#6f604c','#a8957a','#c9b593','#5a4c3c'],1800,[1,3]);
    // dark pavement in front of the statue (black Eleusinian stone)
    F(x,[pr(-.7,0,1),pr(.7,0,1),pr(.7,0,.44),pr(-.7,0,.44)],'rgba(48,42,40,.55)');
    line(x,[pr(-.7,0,.44),pr(.7,0,.44)],'#e8dcc4',1.5,.7);
    const vg=x.createRadialGradient(500,470,180,500,470,720);vg.addColorStop(0,'rgba(70,45,20,0)');vg.addColorStop(1,'rgba(70,45,20,.26)');x.fillStyle=vg;x.fillRect(0,0,1000,1000);
  },{seed:21});
  // ---------- statue ----------
  const statue=B.layer(x=>{
    // pedestal (dark Eleusinian stone with a gold relief frieze)
    F(x,wob([[322,640],[678,640],[682,648],[318,648]],R,.4,10),'#4a4242');
    const pf=RC(318,648,682,726);F(x,pf,'#2b2626');
    F(x,RC(318,648,682,654),'#3e3636');F(x,RC(318,716,682,726),'#3a3232');
    F(x,RC(332,662,668,696),'#1f2c3c');F(x,RC(332,662,668,665),goldL);F(x,RC(332,693,668,696),goldS);
    for(let i=0;i<13;i++){const fx=346+i*25.6,h=26+(i===6?3:0),c=i%2?'#e2b74e':'#d6a33a';gfig(x,fx,692,h,c,'rgba(110,70,20,.4)');
      const sd=i%2?1:-1;line(x,[[fx,692-h*.62],[fx+sd*7,692-h*.86]],c,1.6);line(x,[[fx-1,692-h*.55],[fx-sd*6,692-h*.3]],c,1.4)}
    F(x,RC(640,648,682,726),'rgba(0,0,0,.18)');
    speck(x,R,pf,['#3a3333','#1f1b1b','#453c3a'],380,[1,2.6]);
    // throne back
    const tb=[[386,236],[614,236],[618,500],[382,500]];F(x,tb,ebony);
    x.strokeStyle=gold;x.lineWidth=5;P(x,[[392,242],[608,242],[611,496],[389,496]]);x.stroke();
    x.lineWidth=1.5;x.strokeStyle=goldL;P(x,[[400,250],[600,250],[603,490],[397,490]]);x.stroke();
    for(let r=0;r<6;r++)for(const sx of[412,588]){const yy=275+r*36;x.fillStyle=gold;x.beginPath();x.arc(sx,yy,5,0,TAU);x.fill();x.fillStyle=ebony;x.beginPath();x.arc(sx,yy,1.8,0,TAU);x.fill()}
    F(x,[[600,242],[611,242],[614,496],[603,496]],'rgba(0,0,0,.25)');
    // top rail + finials (Graces and Seasons)
    F(x,RC(378,224,622,240),gold);F(x,RC(378,224,622,228),goldL);F(x,RC(560,224,622,240),goldS);
    for(const fx of[390,414,586,610]){const c=fx<500?'#e2b04a':'#c79230',sd=fx%3?1:-1;gfig(x,fx,224,30,c,fx<500?null:'rgba(110,70,20,.3)');
      line(x,[[fx-3,203],[fx-8,192+sd*2]],c,1.6);line(x,[[fx+3,203],[fx+8,192-sd*2]],c,1.6)}
    F(x,[[470,224],[530,224],[522,214],[500,208],[478,214]],gold);
    // armrests + posts
    for(const sd of[-1,1]){const ax=500+sd*124;
      F(x,RC(ax-14,412,ax+14,492),ebony);F(x,RC(ax-14,412,ax+14,416),gold);F(x,RC(ax+4,412,ax+14,492),'#251a13');
      for(const yy of[440,466])F(x,RC(ax-14,yy,ax+14,yy+4),gold);
      F(x,wob([[ax-17,398],[ax+17,398],[ax+16,413],[ax-16,413]],R,.4,8),gold);F(x,RC(ax+4,398,ax+17,413),goldS);
      x.fillStyle=goldL;x.beginPath();x.arc(ax-6,405,4,0,TAU);x.fill()}
    // seat front, legs, screens
    F(x,RC(350,490,650,510),ebony);F(x,RC(350,490,650,495),gold);F(x,RC(350,505,650,510),goldS);
    for(const lx of[364,636]){F(x,RC(lx-12,510,lx+12,632),ebony);F(x,RC(lx+3,510,lx+12,632),'#22180f');
      for(const yy of[528,560,594])F(x,RC(lx-13,yy,lx+13,yy+5),gold);
      F(x,wob([[lx-15,640],[lx-12,624],[lx+12,624],[lx+16,640]],R,.5,6),gold)}
    for(const sd of[-1,1]){const a=sd<0?376:592,b=sd<0?408:624;F(x,RC(a,512,b,624),'#28415c');gfig(x,(a+b)/2,616,40,'#c99a3a');F(x,RC(a,570,b,575),gold)}
    // footstool
    F(x,RC(414,618,586,640),ebony);F(x,RC(414,618,586,623),gold);F(x,RC(414,634,586,640),goldS);
    for(let i=0;i<7;i++){x.fillStyle=goldL;x.beginPath();x.arc(426+i*24.6,629,2.2,0,TAU);x.fill()}
    // sceptre (banded metals), standing beside the throne
    const SX=650;
    for(let y=150,i=0;y<640;y+=13,i++){x.fillStyle=['#d6a33a','#c9c3b4','#a0703a','#e8c46a'][i%4];x.fillRect(SX-3.2,y,6.4,13.5)}
    F(x,RC(SX+1,150,SX+3.2,640),'rgba(60,35,10,.3)');
    // eagle on the sceptre
    F(x,wob([[SX-24,136],[SX-6,142],[SX-3,150],[SX-14,148]],R,.6,5),goldS);
    F(x,wob([[SX+24,134],[SX+6,142],[SX+3,150],[SX+16,147]],R,.6,5),gold);
    x.fillStyle=gold;x.beginPath();x.ellipse(SX,145,6,9,0,0,TAU);x.fill();
    x.fillStyle=goldL;x.beginPath();x.arc(SX-1,134,4.4,0,TAU);x.fill();
    F(x,[[SX-4,133],[SX-9,135],[SX-4,137]],goldS);F(x,RC(SX-4,152,SX+4,156),'#a0703a');
    // --- Zeus ---
    const SF=(pts,c)=>{smoothP(x,pts);x.fillStyle=c;x.fill()};
    // left arm (viewer right): out to the elbow, forearm up to the sceptre
    SF([[572,276],[606,286],[640,330],[656,350],[640,370],[620,352],[584,312]],ivory);
    SF([[600,296],[612,300],[644,336],[652,352],[640,364],[628,344]],ivS);
    SF([[626,366],[648,358],[662,300],[662,262],[642,262],[634,300]],ivory);
    SF([[648,356],[656,350],[664,300],[662,262],[654,262],[652,300]],ivS);
    x.fillStyle=ivory;x.beginPath();x.ellipse(SX,258,12,14,0,0,TAU);x.fill();
    x.fillStyle=ivS;x.beginPath();x.ellipse(SX+5,259,6,12,0,0,TAU);x.fill();
    for(const yy of[251,258,265])line(x,[[SX-10,yy],[SX+4,yy]],'#c4a77c',1,.7);
    // torso
    const to=[[484,252],[516,252],[566,266],[596,282],[600,316],[586,342],[576,412],[424,412],[414,342],[400,316],[404,282],[434,266]];
    SF(to,ivory);
    SF([[520,258],[566,266],[596,282],[600,316],[586,342],[576,412],[540,412],[552,330]],ivS);
    line(x,[[446,328],[470,342],[497,336]],'#c9ae86',1.8,.85);line(x,[[503,336],[530,342],[554,328]],'#b0946a',1.8,.85);
    x.globalAlpha=.4;SF([[446,336],[470,346],[498,340],[494,352],[470,356],[448,348]],'#d6bf98');SF([[504,340],[530,346],[556,334],[552,350],[530,358],[506,352]],'#c9ad83');
    SF([[404,300],[420,330],[418,380],[408,350]],'#d9c29c');x.globalAlpha=1;
    line(x,[[452,296],[476,290]],'#d9c29c',1.4,.6);
    line(x,[[500,300],[500,404]],'#cfb48b',1.3,.5);
    for(const yy of[364,386])line(x,[[476,yy],[524,yy]],'#cfb48b',1.1,.45);
    x.fillStyle='#b99d74';x.beginPath();x.arc(468,340,1.6,0,TAU);x.arc(532,340,1.6,0,TAU);x.fill();
    speck(x,R,to,['#e6d3b0','#f8eedb','#d9c29c'],240,[.8,2]);
    // himation over his left shoulder and down the flank
    const hm=[[522,256],[566,262],[604,284],[616,318],[612,372],[606,420],[562,420],[566,360],[560,306],[536,276]];
    SF(hm,gold);SF([[582,270],[604,284],[616,318],[612,372],[606,420],[586,420],[594,330]],goldS);
    for(const fx of[566,580,594])line(x,[[fx-14,284],[fx-4,350],[fx-2,416]],'#9a6a1c',1.3,.75);
    line(x,[[528,262],[556,296],[566,360],[564,416]],goldL,1.8,.8);
    // right arm (viewer left): forward, holding Nike on the palm
    SF([[404,280],[436,288],[440,330],[434,384],[416,394],[398,382],[394,330]],ivory);
    SF([[424,290],[436,288],[440,330],[434,384],[424,390],[428,330]],ivS);
    SF([[400,378],[434,382],[420,410],[396,436],[372,432],[380,408]],ivory);
    SF([[424,384],[434,382],[420,410],[400,436],[392,432],[410,408]],ivS);
    x.fillStyle=ivory;x.beginPath();x.ellipse(370,432,20,7.5,-.12,0,TAU);x.fill();
    x.fillStyle=ivS;x.beginPath();x.ellipse(380,435,11,4,-.12,0,TAU);x.fill();
    // Nike, winged, on his palm
    const NX=368,NY=428;
    F(x,wob([[NX-3,NY-42],[NX-30,NY-74],[NX-25,NY-58],[NX-35,NY-56],[NX-21,NY-45],[NX-26,NY-38],[NX-7,NY-32]],R,.5,5),gold);
    F(x,wob([[NX+3,NY-42],[NX+30,NY-74],[NX+25,NY-58],[NX+35,NY-56],[NX+21,NY-45],[NX+26,NY-38],[NX+7,NY-32]],R,.5,5),goldS);
    for(let i=0;i<3;i++){line(x,[[NX-6,NY-38-i*2],[NX-22-i*3,NY-62+i*5]],'#a8721f',.9,.7);line(x,[[NX+6,NY-38-i*2],[NX+22+i*3,NY-62+i*5]],'#7d5214',.9,.7)}
    F(x,[[NX-5,NY-42],[NX+5,NY-42],[NX+9,NY-1],[NX-9,NY-1]],goldL);F(x,[[NX+1,NY-42],[NX+5,NY-42],[NX+9,NY-1],[NX+3,NY-1]],gold);
    line(x,[[NX-6,NY-22],[NX+6,NY-24]],goldS,1,.8);line(x,[[NX-3,NY-16],[NX-5,NY-2]],goldS,.9,.7);
    x.fillStyle=ivory;x.beginPath();x.arc(NX,NY-47,5,0,TAU);x.fill();x.fillStyle=gold;x.beginPath();x.arc(NX,NY-49,5,PI*1.05,PI*1.95);x.fill();
    line(x,[[NX+5,NY-35],[NX+14,NY-41],[NX+16,NY-32]],'#c4462f',1.3,.9);
    // lap: thighs come toward us, knees forward
    const lap=[[420,404],[580,404],[606,420],[616,470],[604,500],[560,506],[500,500],[440,506],[396,500],[384,470],[394,420]];
    SF(lap,gold);SF([[530,404],[580,404],[606,420],[616,470],[604,500],[560,506],[536,470]],goldS);
    x.globalAlpha=.55;x.fillStyle=goldL;x.beginPath();x.ellipse(446,476,30,16,-.1,0,TAU);x.fill();
    x.globalAlpha=.35;x.fillStyle='#f6dc8a';x.beginPath();x.ellipse(546,474,24,12,.1,0,TAU);x.fill();x.globalAlpha=1;
    for(const[a,b,c]of[[[404,440],[446,446],[488,476]],[[412,462],[452,470],[492,494]],[[540,420],[548,450],[574,470]],[[512,440],[530,470],[566,494]],[[398,476],[408,488],[420,500]]])line(x,[a,b,c],'#9a6a1c',1.5,.7);
    // the cloak's rolled edge, wrapping from the right hip up to the shoulder
    SF([[398,430],[460,414],[530,402],[570,392],[590,398],[566,412],[500,422],[420,442]],goldL);
    line(x,[[402,438],[470,422],[540,408],[588,400]],'#b5802a',1.4,.85);
    // lower legs wrapped in the cloak, a deep fold between the knees
    const lg=[[414,496],[488,500],[500,510],[512,500],[586,496],[592,560],[596,614],[404,614],[408,560]];
    SF(lg,gold);SF([[512,500],[586,496],[592,560],[596,614],[516,614],[520,540]],goldS);
    F(x,[[490,500],[510,500],[514,614],[486,614]],'#a87628');F(x,[[496,506],[504,506],[506,614],[494,614]],'#8a5c1c');
    for(const fx of[426,446,466])line(x,[[fx+4,510],[fx,560],[fx-2,612]],'#9a6a1c',1.3,.7);
    for(const fx of[534,554,574])line(x,[[fx-4,510],[fx,560],[fx+2,612]],'#7d5214',1.3,.7);
    line(x,[[418,508],[414,560],[412,612]],goldL,1.6,.75);line(x,[[456,508],[456,612]],goldL,1.2,.55);
    for(let i=0;i<8;i++){const hx=410+i*24;x.fillStyle=i<4?'#c48f2c':'#9a6a1c';x.beginPath();x.ellipse(hx+12,613,12,3,0,0,PI);x.fill()}
    speck(x,R,lap.concat(lg),['#e8bd55','#b6822a','#f0cd70'],560,[.8,2.4]);
    // feet in gold sandals
    for(const fx of[452,548]){x.fillStyle=ivory;x.beginPath();x.ellipse(fx,618,16,6,0,0,TAU);x.fill();
      x.fillStyle=gold;x.fillRect(fx-16,620,32,3);line(x,[[fx-8,613],[fx+8,622]],gold,1.6);line(x,[[fx+8,613],[fx-8,622]],gold,1.6);
      x.fillStyle=ivS;x.beginPath();x.ellipse(fx+8,618,6,4,0,0,TAU);x.fill()}
    // neck, head, beard, hair, wreath
    F(x,RC(484,226,516,264),ivory);F(x,RC(504,226,516,264),ivS);
    x.fillStyle=ivory;x.beginPath();x.ellipse(500,203,28,35,0,0,TAU);x.fill();
    x.fillStyle=ivS;x.beginPath();x.ellipse(514,206,13,31,0,0,TAU);x.fill();
    const hair=[[466,210],[464,186],[472,168],[490,159],[510,159],[528,168],[536,186],[534,210],[528,192],[516,181],[500,178],[484,181],[472,192]];
    F(x,wob(hair,R,.6,5),gold);F(x,[[512,161],[528,168],[536,186],[534,210],[528,192],[516,181]],goldS);
    for(let i=0;i<10;i++){x.fillStyle=i%2?goldL:'#c48f2c';x.beginPath();x.arc(471+i*6.4,174+abs(i-4.5)*1.8,2.8,0,TAU);x.fill()}
    for(const sd of[-1,1])for(let i=0;i<4;i++){x.fillStyle=sd<0?'#e0b04a':'#b5802a';x.beginPath();x.arc(500+sd*(30-i*.5),196+i*8,3.2,0,TAU);x.fill()}
    F(x,wob([[466,214],[474,228],[486,226],[514,226],[526,228],[534,214],[540,242],[526,270],[500,282],[474,270],[460,242]],R,.5,5),gold);
    F(x,[[514,226],[526,228],[534,214],[540,242],[526,270],[506,280]],goldS);
    for(let i=0;i<6;i++){const bx=474+i*10.4;line(x,[[bx,236],[bx+(500-bx)*.2,256],[bx+(500-bx)*.35,272]],i<3?'#a8721f':'#7d5214',1.2,.75)}
    for(let i=0;i<5;i++){x.fillStyle=i<3?goldL:'#c48f2c';x.beginPath();x.arc(480+i*10,246+abs(i-2)*-1.5,2.2,0,TAU);x.fill()}
    x.fillStyle=ivory;x.beginPath();x.ellipse(500,229,7,2.4,0,0,TAU);x.fill();
    line(x,[[484,227],[499,222],[516,227]],'#b5802a',2.6,.95);
    line(x,[[485,202],[495,201]],'#3a2a1f',1.8);line(x,[[505,201],[515,202]],'#3a2a1f',1.8);
    x.fillStyle='#4a3a2a';x.beginPath();x.arc(491,202.5,1.2,0,TAU);x.arc(510,202.5,1.2,0,TAU);x.fill();
    line(x,[[482,194],[496,193]],'#b5802a',1.8);line(x,[[504,193],[518,194]],'#b5802a',1.8);
    line(x,[[501,204],[505,216],[499,219]],'#c4a77c',1.5);
    for(let i=0;i<19;i++){const a=PI*(1.02+i/18*.96),lx=500+cos(a)*33,ly=193+sin(a)*22;
      x.save();x.translate(lx,ly);x.rotate(a+PI/2+(i%2?.55:-.55));x.fillStyle=i%3===0?'#6b9a5c':i%2?'#4f7d47':'#2f5d3b';x.beginPath();x.ellipse(0,0,6.5,2.6,0,0,TAU);x.fill();x.restore()}
    // shade from the right over the whole figure
    const gs=x.createLinearGradient(380,0,660,0);gs.addColorStop(0,'rgba(255,240,200,.08)');gs.addColorStop(.6,'rgba(0,0,0,0)');gs.addColorStop(1,'rgba(40,20,0,.06)');
    x.fillStyle=gs;x.fillRect(360,150,320,490);
  },{seed:22,g:.8});
  // ---------- colonnades, pool rim, lamp stands ----------
  const archi=B.layer(x=>{
    for(const sd of[-1,1]){
      const Xi=sd*(CX-CR);
      // stylobate
      F(x,quadZ(Xi,Xi,0,.03,-.4,1),'#cdbd9c');F(x,[pr(sd,0,-.4),pr(sd,0,1),pr(Xi,0,1),pr(Xi,0,-.4)],'rgba(60,45,30,.22)');F(x,[pr(Xi,.03,-.4),pr(Xi,.03,1),pr(sd*.88,.03,1),pr(sd*.88,.03,-.4)],'#e3d6b9');
      for(const z of colsZ.slice(1).reverse())column(x,R,sd*CX,z,.03,.46,CR);
      band(x,R,Xi,.46,.555,-.4,1,true);
      for(const z of colsZ.slice(1).reverse())column(x,R,sd*CX,z,.571,.955,CR*.72,{fl:7});
      band(x,R,Xi,.955,1,-.4,1,false);
    }
  },{seed:23});
  const front=B.layer(x=>{
    for(const sd of[-1,1]){const z=colsZ[0];column(x,R,sd*CX,z,.03,.46,CR,{fl:11});column(x,R,sd*CX,z,.571,.955,CR*.72,{fl:9});
      // shadow cast toward the room by the near column
      x.fillStyle='rgba(40,25,10,.08)';P(x,[pr(sd*(CX-CR),0,z),pr(sd*(CX-CR*3),0,z+.06),pr(sd*(CX-CR*3),0,z+.18),pr(sd*(CX-CR),0,z+.12)]);x.fill()}
  },{seed:24});
  // pool: outer rim and inner oil, in floor plane
  const PO=[pr(-.62,0,.95),pr(.62,0,.95),pr(.62,0,.5),pr(-.62,0,.5)],PI_=[pr(-.56,0,.91),pr(.56,0,.91),pr(.56,0,.535),pr(-.56,0,.535)];
  const rim=B.layer(x=>{
    F(x,[PO[3],PO[2],[PO[2][0],PO[2][1]+7],[PO[3][0],PO[3][1]+7]],'#cfc4ae');
    F(x,PO,'#f4efe3');speck(x,R,PO,['#e2dacb','#fbf8f0','#d4cab6'],420,[1,2.6]);
    F(x,[PI_[0],PI_[1],[PI_[1][0],PI_[1][1]+4],[PI_[0][0],PI_[0][1]+4]],'#a89d88');
    F(x,PI_,'#241e1a');
    line(x,[PO[3],PO[2]],'#fffaf0',1.4,.9);
  },{seed:25});
  // lamp stands (bronze candelabra), beside the pool
  const lamps=[];
  const lampL=B.layer(x=>{
    for(const sd of[-1,1]){const z=.6,b=pr(sd*.7,0,z),tY=pr(sd*.7,.25,z)[1],cx=b[0];
      x.fillStyle='rgba(25,15,8,.3)';x.beginPath();x.ellipse(cx+8,b[1],26,5,0,0,TAU);x.fill();
      for(const d of[-1,0,1])line(x,[[cx,b[1]-26],[cx+d*20,b[1]+(d?0:2)]],'#6b5434',3.2);
      for(const d of[-1,1]){x.fillStyle='#8b6a3a';x.beginPath();x.ellipse(cx+d*20,b[1],4,2.2,0,0,TAU);x.fill()}
      F(x,RC(cx-3,tY+8,cx+3,b[1]-24),'#8b6c3e');F(x,RC(cx+.5,tY+8,cx+3,b[1]-24),'#5d4628');
      for(let y=tY+30;y<b[1]-30;y+=34){F(x,RC(cx-5.5,y,cx+5.5,y+4),'#a88450');F(x,RC(cx+1.5,y,cx+5.5,y+4),'#6b5434')}
      F(x,[[cx-16,tY],[cx+16,tY],[cx+8,tY+9],[cx-8,tY+9]],'#9a7a46');F(x,[[cx+3,tY],[cx+16,tY],[cx+8,tY+9],[cx+2,tY+9]],'#6b5434');
      F(x,RC(cx-17,tY-3,cx+17,tY),'#c29a58');
      lamps.push([cx,tY-2,sd])}
  },{seed:26});
  const back=B.bake(room,statue,archi,rim,lampL);
  // oil pool: dark, with the god's gold and ivory rippling in it
  const y0=Math.floor(PI_[0][1])-2,pc=500;
  const oil=water(B,R,y0,{top:'#2a2420',bot:'#1f1a16',cols:['#3a3129','#4a3d31','#2c241e'],gap:'rgba(90,75,60,.5)',dens:7,amp:.7,sparks:8,spark:'#e8c46a',
    refl:[{x:pc,w:250,c:'#d6a33a',h:66,n:340,a:.75},{x:pc,w:120,c:'#f0e2c6',h:40,n:120,a:.6},{x:pc,w:170,c:'#2d4a6b',h:60,n:120,a:.5},{x:pc-185,w:22,c:'#f2a33b',h:30,n:40,a:.6},{x:pc+185,w:22,c:'#f2a33b',h:30,n:40,a:.6}]});
  // light shaft geometry, from the window down to the floor
  const wA=pr(-1,.93,.27),wB=pr(-1,.76,.37),sA=[640,930],sB=[455,1000];
  const motes=[];for(let i=0;i<46;i++)motes.push([R(),R(),R()*TAU,.6+R()*1.2,.004+R()*.01]);
  return(x,t)=>{
    put(x,back);
    x.save();P(x,PI_);x.clip();oil(x,t);x.restore();
    // shaft of light, breathing
    const a=.2+.06*sin(t*.42)+.02*sin(t*1.3);
    const g=x.createLinearGradient(wA[0],wA[1],(sA[0]+sB[0])/2,(sA[1]+sB[1])/2);
    g.addColorStop(0,`rgba(255,246,222,${a*1.6})`);g.addColorStop(.55,`rgba(255,240,205,${a})`);g.addColorStop(1,`rgba(255,236,196,${a*.35})`);
    x.fillStyle=g;P(x,[wA,wB,sA,sB]);x.fill();
    x.fillStyle=`rgba(255,240,205,${a*.8})`;P(x,[wA,wB,L2(wB,sA,.25),L2(wA,sB,.25)]);x.fill();
    // dust motes drifting inside the shaft
    x.fillStyle='#fff8e6';
    for(const[u0,v0,ph,s,sp]of motes){const u=(u0+t*sp)%1,v=clamp(v0+sin(t*.3+ph)*.08,0,1),p=L2(L2(wA,wB,v),L2(sB,sA,v),u);
      x.globalAlpha=(.35+.45*max(0,sin(t*.8+ph)))*min(1,u/.08)*(1-u);x.fillRect(p[0]+sin(t*.5+ph)*4,p[1],s*1.5,s*1.5)}
    x.globalAlpha=1;
    // lamp flames
    for(const[lx,ly,sd]of lamps){const ph=sd*1.7,fl=.85+.15*sin(t*7+ph)*sin(t*3.1+ph);
      glow(x,lx,ly-10,95*fl,.22*fl);glow(x,lx,ly-8,30,.35*fl,'255,220,140');flame(x,lx,ly,22,t,ph)}
    // visitors at the pool edge, looking up
    viewer(x,384,846,88,{c:'#2c5fa6',m:'#e9dfc8',hd:null,hair:'#3a2a1f',ph:0,point:1},t);
    viewer(x,622,850,84,{c:'#c4462f',m:'#e0aa52',hd:'#efe6d2',ph:2.1},t);
    viewer(x,598,862,58,{c:C.orange,hair:'#2e2119',ph:4},t);
    // a visitor walking slowly across the foreground
    const wx=((t*17+260)%1400)-200;
    fig(x,wx,982,104,{c:'#e7c048',walk:1,sp:17*PI/(9*104/40),hd:null,sash:C.red,skin:'#8a5a3c'},t);
    put(x,front);
  };
};
}
