// Great Pyramid of Giza, seen from the north: Khufu in front, Khafre (white
// cap) behind it to the right, Menkaure farthest, the Sphinx beyond Khufu's
// left corner, palms framing the right edge.
// Motion: camel caravan with a guide, two travellers, swaying palms, birds.
{
// one pyramid face pair: apex A, left corner Lc, front corner Fr, right corner Rt
function courses(x,R,A,P1,P2,col,al,step){
  const n=Math.max(3,Math.round((max(P1[1],P2[1])-A[1])/step));
  x.save();P(x,[A,P1,P2]);x.clip();x.strokeStyle=col;x.globalAlpha=al;x.lineWidth=1.05;x.beginPath();
  for(let i=1;i<n;i++){const f=i/n,a=L2(P1,A,f),b=L2(P2,A,f);x.moveTo(a[0],a[1]+(R()-.5));x.lineTo(b[0],b[1]+(R()-.5))}
  x.stroke();x.globalAlpha=al*.8;x.beginPath();
  for(let i=0;i<n;i++){const f0=i/n,f1=(i+1)/n,a0=L2(P1,A,f0),b0=L2(P2,A,f0),a1=L2(P1,A,f1),b1=L2(P2,A,f1),rl=Math.hypot(b0[0]-a0[0],b0[1]-a0[1]),st=20/max(rl,1);
    for(let u=(i%2?st/2:0)+st*R()*.3;u<1;u+=st){if(R()<.45)continue;const p=L2(a0,b0,u),q=L2(a1,b1,u);x.moveTo(p[0],p[1]);x.lineTo(q[0],q[1])}}
  x.stroke();x.restore();
}
function pyr(x,R,A,Lc,Fr,Rt,o={}){
  const f1=wob([A,Lc,Fr],R,1.1,10),f2=wob([A,Fr,Rt],R,1.1,10),st=o.step||13;
  F(x,f1,o.lit||C.och);F(x,f2,o.sh||C.ochS);
  speck(x,R,f1,['#efc77e','#c9923f','#e8b866'],o.sp||520,[1,2.6]);
  speck(x,R,f2,['#c58b3b','#98622a','#a96f2c'],o.sp||520,[1,2.6]);
  courses(x,R,A,Lc,Fr,C.ochD,.42,st);courses(x,R,A,Fr,Rt,'#6a4518',.36,st);
  if(o.cap){const c1=[A,L2(A,Lc,o.cap),L2(A,Fr,o.cap)],c2=[A,L2(A,Fr,o.cap),L2(A,Rt,o.cap)];F(x,wob(c1,R,.6,6),'#f1dcab');F(x,wob(c2,R,.6,6),'#d6b77c')}
  line(x,[[A[0]-1.2,A[1]+2],[Fr[0]-1.5,Fr[1]-1]],'rgba(252,232,180,.85)',1.6);
}
function shadow(x,Fr,Rt,len=60){F(x,[Fr,Rt,[Rt[0]+len,Rt[1]+10],[Fr[0]+len*.7,Fr[1]+14]],'rgba(160,110,55,.2)')}
function sphinx(x,R,bx,by){
  F(x,wob([[bx+20,by],[bx+108,by],[bx+108,by-17],[bx+86,by-25],[bx+40,by-26],[bx+30,by-14],[bx+20,by-12]],R,.7,8),'#d3a862');
  F(x,wob([[bx+70,by],[bx+108,by],[bx+108,by-17],[bx+90,by-23]],R,.5,8),'#b98d4c');
  F(x,wob([[bx-8,by],[bx+26,by],[bx+26,by-7],[bx-8,by-6]],R,.5,6),'#c99a57');
  F(x,wob([[bx+16,by-12],[bx+38,by-12],[bx+40,by-33],[bx+33,by-45],[bx+21,by-45],[bx+15,by-33]],R,.5,5),'#cc9b56');
  F(x,[[bx+19,by-32],[bx+26,by-40],[bx+26,by-20],[bx+20,by-18]],'#b08347');
  line(x,[[bx+40,by-26],[bx+48,by-25]],'#a27a42',1.2);
}
SC.pyramid=(B,R)=>{
  const H=612;
  const sc=B.layer(x=>{
    skyW(x,H);
    x.fillStyle='rgba(238,196,110,.3)';x.beginPath();x.arc(808,172,40,0,TAU);x.fill();
    F(x,wob([[0,H-6],[180,H-15],[380,H-4],[620,H-17],[820,H-6],[1000,H-13],[1000,H+20],[0,H+20]],R,1.5,20),'#eadcbc');
    const g=x.createLinearGradient(0,H,0,1000);g.addColorStop(0,'#e7d5ab');g.addColorStop(1,'#f1e6ca');x.fillStyle=g;x.fillRect(0,H+4,1000,1000);
    for(let i=0;i<26;i++){const y=H+30+Math.pow(R(),.8)*350,cx=R()*1100-50,w=(80+R()*220)*(.5+(y-H)/400),a=(R()-.5)*14,lw=1.2+(y-H)/260;
      x.lineWidth=lw;x.strokeStyle='rgba(196,160,104,.26)';x.beginPath();x.moveTo(cx-w,y+2.5);x.quadraticCurveTo(cx,y-10+a,cx+w,y+2.5);x.stroke();
      x.strokeStyle='rgba(252,246,230,.8)';x.beginPath();x.moveTo(cx-w,y);x.quadraticCurveTo(cx,y-12+a,cx+w,y);x.stroke()}
    speck(x,R,RC(0,H,1000,1000),['#d8c08f','#cdb07a','#e2cfa2','#bf9f6a'],2600,[1,2.6]);
    // farthest first: Menkaure peeking out right of Khafre, hazed by distance
    // (the queens' pyramids beyond it would sit behind the palms, so are left out)
    const haze=(a,al)=>F(x,a,`rgba(238,224,192,${al})`);
    const mA=[856,476],mL=[758,616],mF=[846,627],mR=[938,617];
    shadow(x,mF,mR,26);
    pyr(x,R,mA,mL,mF,mR,{step:9,sp:170,lit:'#e6b764',sh:'#c3914b'});haze([mA,mL,mF,mR],.22);
    shadow(x,[694,644],[872,624]);shadow(x,[420,670],[704,634],50);
    pyr(x,R,[652,298],[432,622],[694,644],[872,624],{cap:.15,step:12});
    // the Sphinx, far off beyond Khufu's left (east) corner, facing east
    x.save();x.translate(26,662);x.scale(.65,.65);
    F(x,[[-6,0],[110,0],[136,8],[4,7]],'rgba(160,110,55,.18)');sphinx(x,R,0,0);x.restore();
    pyr(x,R,[394,262],[96,632],[420,670],[704,634],{step:13});
    for(let i=0;i<14;i++){const sx=R()*1000,sy=690+R()*290;F(x,wob(RC(sx,sy,sx+4+R()*8,sy+3+R()*4),R,.6,4),pick(R,['#c9a46a','#b8935c','#d9bd88']))}
    // a scatter of fallen casing stones and a low drift in the middle ground
    for(const[sx,sy,w]of[[180,738,20],[206,745,12],[262,731,15],[322,750,9],[140,756,8],[566,713,10]]){const h=w*.55,a=wob(RC(sx,sy-h,sx+w,sy),R,.5,4);
      F(x,[[sx+2,sy],[sx+w+6,sy],[sx+w+3,sy+2.5],[sx,sy+2]],'rgba(160,110,55,.22)');F(x,a,'#d9bd88');F(x,RC(sx+w*.62,sy-h,sx+w,sy),'#b8935c');F(x,RC(sx,sy-h,sx+w,sy-h+1.4),'#f0dcae')}
    x.lineWidth=1.4;x.strokeStyle='rgba(196,160,104,.3)';x.beginPath();x.moveTo(110,762);x.quadraticCurveTo(230,748,350,760);x.stroke();
    x.strokeStyle='rgba(252,246,230,.85)';x.beginPath();x.moveTo(110,759);x.quadraticCurveTo(230,745,350,757);x.stroke();
  },{seed:2});
  const front=B.layer(x=>{
    trunk(x,R,[922,1015],[940,452],15,9,-24);
    trunk(x,R,[986,1015],[973,600],13,8,14);
    trunk(x,R,[868,1015],[881,722],11,7,-8);
    bush(x,R,928,990,44,[C.g1,C.g2,C.g3]);
    bush(x,R,858,1000,28,[C.g2,C.g3,C.g4]);
    tufts(x,R,10,330,940,1000,26);
    tufts(x,R,520,800,930,995,10);
  },{seed:4});
  const palms=[{L:palmSprite(B,R,128,36),cx:940,cy:452,ph:0},{L:palmSprite(B,R,100,30,{seed:5}),cx:973,cy:600,ph:1.7},{L:palmSprite(B,R,78,26,{seed:6}),cx:881,cy:722,ph:2.6}];
  const back=B.bake(sc);
  const birds=[{x:100,y:118,v:14,s:6,p:0},{x:130,y:140,v:14,s:5,p:1.3},{x:600,y:90,v:10,s:5,p:2.2},{x:900,y:210,v:-9,s:4,p:.7}];
  return(x,t)=>{
    put(x,back);
    fig(x,((t*5)%1200)-100,703,13,{c:C.white,walk:1,sp:5*PI/(9*13/40)},t);
    const base=(t*15)%1500-250;
    fig(x,base+52,792,34,{c:C.blue,walk:1,hd:C.white,sp:15*PI/(9*34/40)},t);
    const bl=[C.red,C.blue,C.orange,C.red];
    for(let i=0;i<4;i++)camel(x,base-i*62,792,.74,t,i*1.3,{rider:i%2===0,blanket:bl[i],robe:i?C.white:C.yellow,hd:C.white});
    flock(x,t,birds);
    const px=1150-((t*8+420)%1400);
    fig(x,px,872,52,{c:C.red,walk:1,dir:-1,hd:C.yellow,sp:8*PI/(9*52/40)},t);
    fig(x,px+20,875,48,{c:C.yellow,walk:1,dir:-1,ph:1.4,sp:8*PI/(9*48/40),sash:C.red},t);
    put(x,front);
    for(const p of palms)crown(x,p,t);
  };
};
}
