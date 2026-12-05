// Temple of Artemis at Ephesus: an Ionic dipteral front with carved lower
// drums, volute capitals, a painted blue frieze and a sculpted pediment, set
// among cypress and olive in sage hills. Motion: a procession up the path,
// altar fire and smoke, a grazing deer that lifts its head, birds.
{
// one Ionic column, centre cx, stylobate y0, capital top yc, lower radius r
function ionic(x,R,cx,y0,yc,r,o={}){
  const lit=o.lit||'#f3ecdd',sh=o.sh||'#d4c8b2',dk=o.dk||'#b9ab92',r1=r*.86,sT=yc+17,sB=y0-12;
  // base: plinth and torus
  F(x,wob(RC(cx-r-6,y0-6,cx+r+6,y0),R,.4,6),lit);F(x,RC(cx+r*.3,y0-6,cx+r+6,y0),sh);
  x.fillStyle=lit;x.beginPath();x.ellipse(cx,y0-9,r+4,3.6,0,0,TAU);x.fill();
  x.fillStyle=sh;x.beginPath();x.ellipse(cx+r*.55,y0-9,r*.55,3.4,0,0,TAU);x.fill();
  // shaft with entasis
  const N=14,Lp=[],Rp=[],w=f=>lerp(r,r1,f)+sin(PI*f)*r*.05;
  for(let i=0;i<=N;i++){const f=i/N,y=lerp(sB,sT,f);Lp.push([cx-w(f),y]);Rp.push([cx+w(f),y])}
  const shaft=Lp.concat(Rp.slice().reverse());F(x,shaft,lit);
  F(x,Lp.map(([px,py],i)=>[cx+w(i/N)*.28,py]).concat(Rp.slice().reverse()),sh);
  if(!o.dim)speck(x,R,shaft,['#e6dccb','#fbf7ee','#cbbfa8'],Math.round((sB-sT)*.9),[1,2.2],.7);
  // fluting
  x.save();P(x,shaft);x.clip();x.strokeStyle=o.dim?'rgba(80,65,50,.3)':'rgba(140,120,95,.42)';x.lineWidth=.8;x.beginPath();
  for(let k=-3;k<=3;k++){const u=k/3.6;x.moveTo(cx+u*r,sB);x.lineTo(cx+u*r1,sT)}x.stroke();x.restore();
  line(x,[[cx-r+1.6,sB-2],[cx-r1+1.6,sT+2]],'rgba(255,253,245,.85)',1.3);
  // carved lower drum (columna caelata)
  if(!o.dim){const d0=sB,d1=sB-34,dr=RC(cx-r-.6,d1,cx+r+.6,d0);F(x,wob(dr,R,.4,6),'#e8d9bd');F(x,RC(cx+r*.28,d1,cx+r+.6,d0),'#cdbb9a');
    x.fillStyle='rgba(120,95,65,.55)';for(let k=0;k<4;k++){const fx=cx-r+4+k*(2*r-6)/3+(R()-.5)*2,fy=d0-5;x.fillRect(fx-1,fy-14,2.2,9);x.beginPath();x.arc(fx+.1,fy-16.4,1.6,0,TAU);x.fill();x.fillRect(fx-1.6,fy-5,3.2,4)}
    line(x,[[cx-r,d1],[cx+r,d1]],'rgba(120,95,65,.5)',1);line(x,[[cx-r,d0-1],[cx+r,d0-1]],'rgba(120,95,65,.35)',1)}
  // capital: echinus, volute bar, two volutes, abacus
  x.fillStyle=lit;x.beginPath();x.ellipse(cx,sT-1,r1+3,4,0,0,TAU);x.fill();
  if(!o.dim){x.fillStyle='rgba(130,105,75,.6)';for(let k=-2;k<=2;k++){x.beginPath();x.ellipse(cx+k*4.4,sT-1,1.4,2,0,0,TAU);x.fill()}}
  const vb=RC(cx-r1-12,yc+5,cx+r1+12,yc+12);F(x,vb,lit);F(x,RC(cx+r1*.4,yc+5,cx+r1+12,yc+12),sh);
  for(const s of[-1,1]){const vx=cx+s*(r1+12),vy=yc+12;x.fillStyle=s<0?lit:sh;x.beginPath();x.arc(vx,vy,6.4,0,TAU);x.fill();
    x.strokeStyle=o.dim?'rgba(70,55,40,.5)':dk;x.lineWidth=1.1;x.beginPath();
    for(let a=0;a<TAU*2.2;a+=.25){const rr=6-a*.42,px=vx+cos(a*s+PI/2)*rr*s,py=vy-sin(a+PI/2)*rr;a?x.lineTo(px,py):x.moveTo(px,py)}x.stroke();
    x.fillStyle=dk;x.beginPath();x.arc(vx,vy,1.2,0,TAU);x.fill()}
  F(x,wob(RC(cx-r1-9,yc,cx+r1+9,yc+5),R,.3,6),o.dim?lit:'#fbf7ee');F(x,RC(cx+r1*.4,yc,cx+r1+9,yc+5),sh);
}
// pediment sculpture: 0 goddess with bow, 1 standing, 2 striding, 3 striding back, 4 kneeling, 5 seated, 6 crouching, 7 reclining
function pedFig(x,X,Y,h,pose,d,col){
  x.save();x.translate(X,Y);x.scale(d,1);x.fillStyle=col;x.strokeStyle=col;x.lineCap='round';x.lineWidth=max(1.2,h*.07);
  const head=(hx,hy)=>{x.beginPath();x.arc(hx,hy,h*.09,0,TAU);x.fill()};
  if(pose===7){x.beginPath();x.ellipse(0,-h*.22,h*1.05,h*.24,-.08,0,TAU);x.fill();head(h*.95,-h*.48);x.beginPath();x.moveTo(h*.7,-h*.35);x.lineTo(h*.55,-h*.05);x.stroke();x.restore();return}
  let top=-h*.8,lean=0;
  if(pose===4){top=-h*.58;x.beginPath();x.moveTo(-h*.22,0);x.lineTo(h*.24,0);x.lineTo(h*.1,-h*.3);x.lineTo(h*.06,top);x.lineTo(-h*.08,top);x.lineTo(-h*.16,-h*.25);x.closePath();x.fill();head(0,top-h*.08);x.beginPath();x.moveTo(0,top+h*.08);x.lineTo(h*.24,top-h*.05);x.stroke()}
  else if(pose===5){top=-h*.7;x.fillRect(-h*.2,-h*.36,h*.32,h*.36);x.beginPath();x.moveTo(-h*.16,-h*.3);x.lineTo(h*.32,-h*.36);x.lineTo(h*.3,0);x.lineTo(h*.2,0);x.lineTo(h*.18,-h*.24);x.lineTo(-h*.12,-h*.22);x.closePath();x.fill();
    x.beginPath();x.moveTo(-h*.12,-h*.3);x.lineTo(h*.1,-h*.3);x.lineTo(h*.04,top);x.lineTo(-h*.1,top);x.closePath();x.fill();head(-h*.02,top-h*.08)}
  else if(pose===6){top=-h*.5;x.beginPath();x.moveTo(-h*.3,0);x.lineTo(h*.3,0);x.quadraticCurveTo(h*.2,-h*.4,0,top);x.lineTo(-h*.16,-h*.2);x.closePath();x.fill();head(h*.1,top-h*.06);x.beginPath();x.moveTo(h*.05,top+h*.12);x.lineTo(h*.36,-h*.14);x.stroke()}
  else{lean=pose===2?h*.08:pose===3?-h*.06:0;const sp=pose===2||pose===3?h*.2:h*.12;
    x.beginPath();x.moveTo(-sp,0);x.lineTo(sp,0);x.lineTo(h*.09+lean,top);x.lineTo(-h*.09+lean,top);x.closePath();x.fill();head(lean*1.1,top-h*.1);
    x.beginPath();x.moveTo(lean+h*.04,top+h*.08);if(pose===0){x.lineTo(h*.28,top+h*.1);x.stroke();x.beginPath();x.arc(h*.3,top+h*.1,h*.24,-1.25,1.25);x.stroke()}
    else if(pose===2){x.lineTo(h*.3+lean,top-h*.12);x.stroke()}else{x.lineTo(h*.12,top+h*.34);x.stroke()}}
  x.restore();
}
function farCyp(x,R,cx,by,h,w,c,l){const sh=[[cx,by-h],[cx+w*.55,by-h*.55],[cx+w*.5,by],[cx-w*.5,by],[cx-w*.55,by-h*.55]];x.fillStyle=c;smoothP(x,sh);x.fill();
  x.fillStyle=l;x.beginPath();x.moveTo(cx,by-h);x.quadraticCurveTo(cx-w*.7,by-h*.5,cx-w*.45,by);x.lineTo(cx-w*.05,by);x.closePath();x.fill()}
function tinyFig(x,X,Y,h,col,lean=0){x.fillStyle=col;x.beginPath();x.moveTo(X-h*.16,Y);x.lineTo(X+h*.16,Y);x.lineTo(X+h*.07+lean,Y-h*.78);x.lineTo(X-h*.07+lean,Y-h*.78);x.closePath();x.fill();x.beginPath();x.arc(X+lean*1.1,Y-h*.88,h*.11,0,TAU);x.fill()}
function temple(x,R){
  const L=196,Rt=804,S=634,YC=434,stone=C.stone;
  // cast shadow on the meadow, to the lower right
  F(x,[[804,694],[804,640],[846,660],[860,700],[830,706]],'rgba(120,120,80,.18)');
  // dark interior and the inner row of columns
  F(x,wob(RC(234,YC,766,S),R,.5,10),'#4a3e32');
  speck(x,R,RC(234,YC,766,S),['#3c322a','#574a3c','#40352b'],500,[1,3],.8);
  F(x,RC(234,YC,766,YC+20),'#3a3028');
  F(x,wob(RC(478,500,522,S),R,.4,8),'#2c231c');line(x,[[478,500],[522,500],[522,S]],'rgba(150,120,80,.35)',1.2);
  for(let i=0;i<8;i++){const cx=500+(262+i*68-500)*.84;ionic(x,R,cx,S,YC+6,9.5,{lit:'#a89c86',sh:'#8a7e68',dk:'#6d624f',dim:1})}
  x.fillStyle='rgba(40,32,25,.35)';x.fillRect(234,YC,532,S-YC);
  // stylobate: three steps
  for(let k=0;k<3;k++){const x0=L+k*12,x1=Rt-k*12,y1=694-k*20,y0=y1-20,a=wob(RC(x0,y0,x1,y1),R,.5,12);
    F(x,a,'#e7dfcf');F(x,RC(x1-26,y0,x1,y1),'#cfc4ad');F(x,RC(x0,y0,x1,y0+3.2),'#fbf8f0');
    speck(x,R,a,['#d9cfbb','#f6f1e6','#cdc2ab'],Math.round((x1-x0)*.5),[1,2.4],.8);
    x.strokeStyle='rgba(150,130,100,.35)';x.lineWidth=.8;x.beginPath();for(let xx=x0+18+R()*20;xx<x1-6;xx+=34+R()*14){x.moveTo(xx,y0+3.5);x.lineTo(xx,y1-.5)}x.stroke();
    x.fillStyle='rgba(120,100,70,.25)';x.fillRect(x0,y1-2,x1-x0,2)}
  // front row of eight columns
  for(let i=0;i<8;i++)ionic(x,R,262+i*68,S,YC,12.5);
  // entablature: architrave (3 fasciae), blue frieze, dentils, cornice
  const aL=224,aR=776;
  F(x,wob(RC(aL,410,aR,YC),R,.4,12),stone);F(x,RC(aR-24,410,aR,YC),C.stoneS);
  for(const[y,dx]of[[418,1.5],[426,3]]){line(x,[[aL+dx,y],[aR-dx,y]],'rgba(150,130,100,.6)',1);line(x,[[aL+dx,y+1.2],[aR-dx,y+1.2]],'rgba(255,253,245,.8)',.8)}
  F(x,RC(aL-2,YC-3,aR+2,YC),'#d9cfbb');
  const fr=wob(RC(aL-3,388,aR+3,410),R,.4,12);F(x,fr,'#3f6c97');F(x,RC(aR-22,388,aR+3,410),'#335b82');
  speck(x,R,fr,['#4a7aa6','#36608a','#5585b0'],260,[1,2.2],.8);
  for(let xx=aL+8;xx<aR-6;xx+=9){const k=Math.round((xx-aL)/9);if(k%5===2){x.fillStyle=C.gold;x.beginPath();x.ellipse(xx,404,4.2,2.2,0,0,TAU);x.fill();x.fillRect(xx-3.4,404,1,4.5);x.fillRect(xx+2.6,404,1,4.5);x.fillRect(xx+3,400,1.6,4);tinyFig(x,xx-.5,401,8,C.goldL)}else tinyFig(x,xx,407.5,15,k%2?C.gold:'#e4b84c',(R()-.5)*2)}
  line(x,[[aL-3,388.5],[aR+3,388.5]],C.gold,1.2);line(x,[[aL-3,409.5],[aR+3,409.5]],C.gold,1.2);
  F(x,RC(aL-6,380,aR+6,388),stone);
  x.fillStyle='#8f8068';for(let xx=aL-4;xx<aR+4;xx+=7)x.fillRect(xx+4.2,381.5,2.8,6.5);
  F(x,wob(RC(212,369,788,380),R,.4,12),'#f7f2e7');F(x,RC(212,377,788,380),'#cbbfa8');F(x,RC(212,369,788,371),'#fffdf6');
  // pediment: raking cornice, pale blue tympanum, cream figures
  const ap=[500,270];
  F(x,wob([[206,371],[ap[0],ap[1]-6],[794,371]],R,.5,10),'#f7f2e7');
  F(x,[[ap[0],ap[1]-6],[794,371],[780,371],[ap[0],ap[1]+3]],'#d6ccb7');
  const ty=[[234,369],[ap[0],ap[1]+8],[766,369]];F(x,ty,'#a9c2d6');F(x,[[ap[0],ap[1]+8],[766,369],[ap[0],369]],'#98b3c9');
  speck(x,R,ty,['#b9cfdf','#93aec4','#c6d8e4'],320,[1,2.4],.7);
  const cream='#f0e6d0',creamS='#d8cbb0';
  const slots=[[500,0,1.08],[474,1,.95],[526,1,.95],[448,2,.9],[552,3,.9],[421,1,.9],[579,1,.9],[392,4,.9],[608,4,.9],[364,2,.95],[636,3,.95],[334,5,1],[666,5,1],[300,6,1],[700,6,1]];
  for(const[xx,pose,k]of slots){const av=(369-ap[1]-8)*(1-abs(xx-500)/266),h=av*.8*k,d=xx<500?1:xx>500?-1:1;pedFig(x,xx,368,h,pose,d,xx<=500?cream:creamS)}
  for(const s of[-1,1]){pedFig(x,500+s*240,368,12,7,-s,s<0?cream:creamS)}
  line(x,[[210,371],[ap[0],ap[1]-5]],'#fffdf6',1.6);
  // gold acroteria
  const acro=(X,Y,h)=>{for(let k=-2;k<=2;k++){x.fillStyle=k%2?C.goldS:C.gold;x.save();x.translate(X,Y);x.rotate(k*.42);x.beginPath();x.ellipse(0,-h*.55,h*.14,h*.48,0,0,TAU);x.fill();x.restore()}
    x.fillStyle=C.goldS;x.beginPath();x.moveTo(X-h*.3,Y+2);x.quadraticCurveTo(X,Y-h*.3,X+h*.3,Y+2);x.fill();x.fillStyle=C.goldL;x.beginPath();x.arc(X-h*.06,Y-h*.82,h*.08,0,TAU);x.fill()};
  acro(ap[0],ap[1]-5,30);acro(214,370,20);acro(786,370,20);
}
// grazing deer, feet at (X,Y), facing right; g = head up 0..1
function deer(x,X,Y,s,g,t){
  x.save();x.translate(X,Y);x.scale(s,s);x.lineCap='round';
  x.fillStyle='rgba(90,90,50,.2)';x.beginPath();x.ellipse(0,1,32,3.5,0,0,TAU);x.fill();
  const leg=(lx,a,c)=>{x.strokeStyle=c;x.lineWidth=2.8;x.beginPath();x.moveTo(lx,-30);x.lineTo(lx+a,-14);x.lineTo(lx+a*.4,0);x.stroke();x.fillStyle='#2e2420';x.fillRect(lx+a*.4-1.6,-2,3.2,2)};
  leg(-19,-2,'#6e4a2a');leg(17,1.5,'#6e4a2a');
  x.fillStyle='#9b6a3f';x.beginPath();x.ellipse(0,-37,28,12.5,-.04,0,TAU);x.fill();x.beginPath();x.ellipse(17,-39,11,12,.4,0,TAU);x.fill();
  x.save();x.beginPath();x.ellipse(0,-37,28,12.5,-.04,0,TAU);x.clip();x.fillStyle='#ead8b5';x.beginPath();x.ellipse(2,-24.5,24,6,0,0,TAU);x.fill();
  x.fillStyle='rgba(255,240,210,.25)';x.beginPath();x.ellipse(-4,-42,20,3.5,0,0,TAU);x.fill();x.restore();
  x.fillStyle='#f3ead8';x.beginPath();x.ellipse(-27,-38,4,5.5,0,0,TAU);x.fill();x.fillStyle='#5a3b22';x.beginPath();x.ellipse(-29.5,-42,2,4,.3,0,TAU);x.fill();
  leg(-14,2,'#8a5d36');leg(22,-1.5,'#8a5d36');
  // neck and head
  const a=lerp(1.1,-1.02,g)+sin(t*5.5)*.05*(1-g),nl=26,sx=20,sy=-42;
  const ex=sx+cos(a)*nl,ey=sy+sin(a)*nl,nx=-sin(a),ny=cos(a);
  x.fillStyle='#93633a';x.beginPath();x.moveTo(sx-8-nx*3,sy+8);x.lineTo(sx+nx*9+2,sy+ny*9);x.lineTo(ex+nx*4,ey+ny*4);x.lineTo(ex-nx*4,ey-ny*4);x.closePath();x.fill();
  x.fillStyle='#e8d6b4';x.beginPath();x.moveTo(sx+nx*6,sy+ny*6);x.lineTo(ex+nx*3.2,ey+ny*3.2);x.lineTo(ex+nx*1.2,ey+ny*1.2);x.lineTo(sx+nx*3,sy+ny*3);x.fill();
  const ha=lerp(1.45,.28,g)+(g>.9?sin(t*.8)*.12:0);
  x.save();x.translate(ex,ey);x.rotate(ha);x.scale(1.25,1.25);
  x.strokeStyle='#6b4a2e';x.lineWidth=1.5;x.beginPath();x.moveTo(-1,-3);x.lineTo(-6,-13);x.lineTo(-10,-17);x.moveTo(-6,-13);x.lineTo(-3,-18);x.moveTo(-8,-15.5);x.lineTo(-11,-14);
  x.moveTo(1,-3);x.lineTo(-2,-14);x.lineTo(-4,-19);x.moveTo(-2,-14);x.lineTo(2,-17);x.stroke();
  x.fillStyle='#8a5a33';x.beginPath();x.ellipse(-4,-4,2.4,5,-.9,0,TAU);x.fill();
  x.fillStyle='#9b6a3f';x.beginPath();x.moveTo(-3,-4);x.quadraticCurveTo(4,-6,12,-1.5);x.lineTo(12.5,1.5);x.quadraticCurveTo(4,4,-3,3.5);x.closePath();x.fill();
  x.fillStyle='#2e2420';x.beginPath();x.arc(12,0,1.3,0,TAU);x.fill();x.beginPath();x.arc(3,-1.6,1,0,TAU);x.fill();
  x.restore();x.restore();
}
SC.artemis=(B,R)=>{
  const H=640;
  const sc=B.layer(x=>{
    skyW(x,H);
    x.fillStyle='rgba(238,196,110,.26)';x.beginPath();x.arc(170,150,34,0,TAU);x.fill();
    // far and near hills
    const hill=(pts,col,sp)=>{const a=wob(pts,R,1.4,14);x.fillStyle=col;smoothP(x,a);x.fill();speck(x,R,a,sp,700,[1,2.6],.7);return a};
    hill([[-20,700],[-20,560],[90,522],[200,540],[330,508],[470,536],[600,520],[720,494],[850,522],[1020,500],[1020,700]],'#dcd8bd',['#cfcba9','#e8e4cc','#c9c5a4']);
    for(let i=0;i<26;i++){const cx=R()*1000;farCyp(x,R,cx,560+R()*40,14+R()*12,4+R()*2,'#a3ab88','#b7bd9c')}
    hill([[-20,700],[-20,606],[110,578],[260,600],[400,584],[560,604],[700,578],[860,596],[1020,572],[1020,700]],'#c8cba8',['#b9bc95','#d4d6b8','#aeb28c']);
    for(let i=0;i<14;i++){const cx=R()*1000;farCyp(x,R,cx,612+R()*30,20+R()*16,6+R()*2,'#7f8f6b','#97a582')}
    // meadow
    const mw=wob([[-10,640],[300,646],[700,636],[1010,644],[1010,1010],[-10,1010]],R,1.5,20);
    const g=x.createLinearGradient(0,640,0,1000);g.addColorStop(0,'#e4dcb6');g.addColorStop(1,'#d5cf9f');x.fillStyle=g;P(x,mw);x.fill();
    speck(x,R,mw,['#cfc895','#e8e2c2','#c3bf8a','#b9b882'],2600,[1,2.8]);
    for(let i=0;i<22;i++){const y=660+Math.pow(R(),.8)*330,cx=R()*1100-50,w=(60+R()*160)*(.5+(y-640)/400);
      x.lineWidth=1.2;x.strokeStyle='rgba(160,160,100,.25)';x.beginPath();x.moveTo(cx-w,y+2);x.quadraticCurveTo(cx,y-6,cx+w,y+2);x.stroke();
      x.strokeStyle='rgba(250,246,226,.6)';x.beginPath();x.moveTo(cx-w,y);x.quadraticCurveTo(cx,y-8,cx+w,y);x.stroke()}
    tufts(x,R,0,1000,660,760,60,['#a8a86a','#8f9a5a','#b9b27a']);
    for(let i=0;i<140;i++){const fx=R()*1000,fy=700+Math.pow(R(),.7)*290;if(fy>692&&fx>lerp(450,750,(fy-692)/308)&&fx<lerp(550,1000,(fy-692)/308))continue;x.fillStyle=pick(R,['#f6f1e6','#f6f1e6','#e7c048','#d9a0c0']);x.beginPath();x.arc(fx,fy,.9+(fy-690)/220,0,TAU);x.fill()}
    // stone path
    const pl=y=>lerp(466,760,(y-692)/308),pr=y=>lerp(534,990,(y-692)/308);
    const path=wob([[466,692],[534,692],[990,1000],[760,1000]],R,1,12);F(x,path,'#e9e1cc');
    F(x,[[466,692],[476,692],[790,1000],[760,1000]],'#d8ceb5');
    speck(x,R,path,['#d6ccb4','#f4efe2','#cbbfa6'],700,[1,2.6]);
    x.save();P(x,path);x.clip();x.strokeStyle='rgba(150,132,100,.4)';x.lineWidth=1;x.beginPath();
    let prev=692;for(let k=1;k<=16;k++){const y=692+308*Math.pow(k/16,1.45);x.moveTo(pl(y),y);x.lineTo(pr(y),y);
      const n=3+Math.floor(k/4);for(let j=1;j<n;j++){const u=(j+(k%2?.5:0))/n;if(u>=1)continue;x.moveTo(lerp(pl(prev),pr(prev),u),prev);x.lineTo(lerp(pl(y),pr(y),u),y)}prev=y}
    x.stroke();x.restore();
    // trees behind and beside the temple
    bush(x,R,40,700,46,['#4f6a4c','#6b8462','#8fa283','#b0bea0'],{trunk:60,n:10});
    bush(x,R,962,690,50,['#4f6a4c','#6b8462','#8fa283','#b0bea0'],{trunk:64,n:10});
    cypress(x,R,120,712,320,40);cypress(x,R,182,706,252,34);
    cypress(x,R,880,716,330,42);cypress(x,R,818,706,262,34);
    temple(x,R);
    // olive trees in front of the flanks
    bush(x,R,250,738,34,['#56704f','#728b66','#93a687','#b6c3a6'],{trunk:44,n:9,tc:'#6b5640'});
    bush(x,R,872,766,40,['#56704f','#728b66','#93a687','#b6c3a6'],{trunk:52,n:10,tc:'#6b5640'});
    // altar
    F(x,[[350,784],[440,784],[452,790],[350,790]],'rgba(110,110,70,.22)');
    const al=wob(RC(360,746,420,774),R,.4,8);F(x,al,'#efe8da');F(x,RC(404,746,420,774),'#d3c8b2');
    speck(x,R,al,['#ddd3c0','#f7f3ea'],60,[1,2]);
    F(x,wob(RC(352,774,428,782),R,.3,8),'#e6dece');F(x,RC(412,774,428,782),'#cbbfa8');
    F(x,wob(RC(354,738,426,747),R,.3,8),'#f7f2e7');F(x,RC(410,738,426,747),'#d6ccb7');
    F(x,RC(360,752,420,757),C.red);F(x,RC(404,752,420,757),'#9a3424');
    x.strokeStyle=C.red;x.lineWidth=2;for(let k=0;k<3;k++){x.beginPath();x.arc(370+k*20,756,9,.25,PI-.25);x.stroke()}
    x.fillStyle='#3a2e25';x.fillRect(370,734,40,4);
  },{seed:31});
  const front=B.layer(x=>{
    tufts(x,R,0,1000,955,1005,70,['#8f9a5a','#7d8a4a','#a8a86a','#6f7d44']);
    tufts(x,R,0,330,860,960,24,['#8f9a5a','#7d8a4a','#a8a86a']);
    for(let i=0;i<16;i++){const px=R()*1000,py=950+R()*45;if(px>730&&px<1000&&py<990&&R()<.6)continue;
      x.strokeStyle='#6f7d44';x.lineWidth=1.2;x.beginPath();x.moveTo(px,py+14);x.quadraticCurveTo(px+3,py+6,px,py);x.stroke();
      x.fillStyle=C.red;for(let k=0;k<4;k++){x.beginPath();x.ellipse(px+cos(k*1.6)*2.4,py+sin(k*1.6)*1.6,2.6,2,k,0,TAU);x.fill()}
      x.fillStyle='#2e2420';x.beginPath();x.arc(px,py,1,0,TAU);x.fill()}
  },{seed:33});
  const puff=B.layer(x=>{for(let i=0;i<9;i++){x.globalAlpha=.4;x.fillStyle=i%2?'#cdc7bc':'#b9b2a7';blobP(x,R,(R()-.5)*50,(R()-.5)*30,16+R()*14,9,.35,.8);x.fill()}
    for(let i=0;i<300;i++){const a=R()*TAU,r=Math.pow(R(),.6)*38;x.globalAlpha=.15+R()*.3;x.fillStyle=pick(R,['#b4ada3','#c9c3b9','#a39c92','#e8e3da']);x.fillRect(cos(a)*r*1.3,sin(a)*r*.8,3+R()*9,1.5+R()*2.5)}},{w:130,h:100,ox:65,oy:50,seed:9});
  const back=B.bake(sc);
  const robes=[[C.white,C.red],[C.red,C.white],[C.yellow,C.blue],[C.blue,C.white],[C.white,C.orange],[C.orange,null],[C.white,C.blue]];
  const loads=[null,'#d6a33a',null,null,'#e7c048',null,null];
  // procession path: p in [0,PA] the meadow path, [PA,PB] the steps, [PB,1]
  // the cella. Walk phase w is integrated along it with the cadence rule
  // (dw = on-screen distance * PI/(9*h/40)), so feet do not slide as figures shrink.
  const S=634,PA=.84,PB=.95,pathAt=p=>p<PA?(u=>({y:lerp(1030,694,u),cx:lerp(892,500,u),s:lerp(1.2,.5,u)}))(p/PA)
    :p<PB?(u=>({y:lerp(694,S,u),cx:500,s:lerp(.5,.46,u)}))((p-PA)/(PB-PA)):(u=>({y:lerp(S,622,u),cx:500,s:lerp(.46,.42,u)}))((p-PB)/(1-PB));
  const NW=1400,WT=new Float32Array(NW+1);
  for(let k=1,a=pathAt(0);k<=NW;k++){const b=pathAt(k/NW);WT[k]=WT[k-1]+Math.hypot(b.cx-a.cx,b.y-a.y)*PI/(9*50*(a.s+b.s)/2/40);a=b}
  const walkAt=p=>{const f=p*NW,k=Math.min(NW-1,Math.floor(f)),q=pathAt(p);q.w=lerp(WT[k],WT[k+1],f-k);return q};
  const birds=[{x:300,y:130,v:11,s:6,p:0},{x:330,y:150,v:11,s:5,p:1.4},{x:820,y:210,v:-8,s:4,p:2.1},{x:600,y:90,v:9,s:5,p:.8}];
  return(x,t)=>{
    put(x,back);
    // altar fire, glow and smoke
    glow(x,390,730,46,.35);
    // a continuous soft column of smoke from the flame top, drifting up and a
    // little to the left; thinner where it crosses the dark cella
    for(let i=0;i<18;i++){const u=(t*.09+i/18)%1,a=min(1,u/.04)*Math.pow(1-u,1.4)*.8,s=.45+u*1.2;if(a<.01)continue;
      const py=712-u*360,px=390-u*34+sin(t*.5-u*4)*10*u+sin(i*2.1)*3*u,cel=smooth01((640-py)/26)*smooth01((py-430)/26);
      x.globalAlpha=a*(1-.55*cel);put(x,puff,px,py,s)}
    x.globalAlpha=1;
    flame(x,390,736,24,t);flame(x,382,736,14,t,2);flame(x,399,736,15,t,4);
    // procession up the path, far ones first
    // linear progress: up the path, up the three steps to the stylobate top,
    // then in between the two middle columns into the dark cella
    const ppl=[];
    for(let i=0;i<7;i++){const p=(t/70+i/7)%1,q=walkAt(p),wig=sin(i*2.3)*8*(1-min(1,p/PA));
      ppl.push({y:q.y,cx:q.cx+wig,s:q.s,w:q.w,a:min(1,p/.04),fade:p>PB?1-smooth01((p-PB)/(1-PB)):1,i})}
    ppl.sort((p,q)=>p.y-q.y);
    for(const p of ppl){const al=p.a*p.fade;if(al<=.01)continue;const r=robes[p.i];
      x.save();if(p.y<S+.5){x.beginPath();x.rect(480,0,40,S+2);x.clip()}x.globalAlpha=al;
      fig(x,p.cx,p.y,50*p.s,{c:r[0],hd:r[1]||undefined,walk:1,dir:-1,sp:1,ph:p.w+p.i*1.7,load:loads[p.i]||undefined,sash:p.i===2?C.red:undefined},0);x.restore()}
    x.globalAlpha=1;
    // deer in the left foreground
    const q=(t+3)%13,g=q<6?0:q<7.2?smooth01((q-6)/1.2):q<10.8?1:q<12?1-smooth01((q-10.8)/1.2):0;
    deer(x,150,905,1.25,g,t);
    flock(x,t,birds);
    put(x,front);
  };
};
}
