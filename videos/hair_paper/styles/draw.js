// ===== محرك رسم واحد بـ ٣ خامات: pencil / chalk / water =====
const W=1080,H=1920;let ctx,ST,seed=1;
const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647},rr=(a,b)=>a+(b-a)*rnd();
const I=[1,0,0,1,0,0];
const TR=(x,y,s=1,a=0,fx=1)=>{a*=Math.PI/180;const c=Math.cos(a)*s,n=Math.sin(a)*s;return[c*fx,n*fx,-n,c,x,y]};
const mul=(A,B)=>[A[0]*B[0]+A[2]*B[1],A[1]*B[0]+A[3]*B[1],A[0]*B[2]+A[2]*B[3],A[1]*B[2]+A[3]*B[3],A[0]*B[4]+A[2]*B[5]+A[4],A[1]*B[4]+A[3]*B[5]+A[5]];
const PC=new Map();function pts(d,M,step=9){const key=step+d;let L0=PC.get(key);if(!L0){const p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('d',d);const L=p.getTotalLength(),n=Math.max(3,Math.ceil(L/step));L0=[];for(let i=0;i<=n;i++){const q=p.getPointAtLength(L*i/n);L0.push([q.x,q.y])}if(PC.size>20000)PC.clear();PC.set(key,L0)}return L0.map(q=>[M[0]*q[0]+M[2]*q[1]+M[4],M[1]*q[0]+M[3]*q[1]+M[5]])}
function wob(P,a){let p1=rr(0,9),p2=rr(0,9),f1=rr(.06,.12),f2=rr(.2,.33);return P.map((q,i)=>[q[0]+a*(Math.sin(i*f1+p1)+.5*Math.sin(i*f2+p2)),q[1]+a*(Math.cos(i*f1*1.1+p2)+.5*Math.sin(i*f2*.9+p1))])}
function trace(P,cl){ctx.beginPath();P.forEach((q,i)=>i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]));if(cl)ctx.closePath()}
function bbox(P){let a=1e9,b=1e9,c=-1e9,d=-1e9;P.forEach(q=>{a=Math.min(a,q[0]);b=Math.min(b,q[1]);c=Math.max(c,q[0]);d=Math.max(d,q[1])});return[a,b,c,d]}
function taper(P,w,c,al,tp){ // خط بسُمك متغيّر
  ctx.fillStyle=c;ctx.globalAlpha=al;const n=P.length-1,l=[],r=[];const ph=rr(0,6);
  P.forEach((q,i)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(n,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],m=Math.hypot(dx,dy)||1,u=i/n;let k=tp===2?1-u:tp===0?1:Math.min(1,Math.min(u,1-u)*5+.25);k*=.82+.3*Math.sin(i*.17+ph);const h=Math.max(.35,w*k/2);l.push([q[0]-dy/m*h,q[1]+dx/m*h]);r.unshift([q[0]+dy/m*h,q[1]-dx/m*h])});
  trace(l.concat(r),1);ctx.fill();ctx.globalAlpha=1}
const PAL={pencil:{bg:'#f7f5ef',ink:'#33323a'},chalk:{bg:'#22302c',ink:'#f3efe2'},water:{bg:'#fdfbf5',ink:'#3a2c34'}};
// o: c اللون لكل خامة {p,c,w}، t درجة الظل، a زاوية التهشير
function hatch(P,tone,ang,c,al=.5,w=2){const b=bbox(P),cx=(b[0]+b[2])/2,cy=(b[1]+b[3])/2,R=Math.hypot(b[2]-b[0],b[3]-b[1])/2,sp=22-17*tone;ctx.save();trace(P,1);ctx.clip();const a=ang*Math.PI/180;for(let v=-R;v<R;v+=sp*rr(.75,1.25)){const u0=-R+rr(0,40),u1=R-rr(0,40);const Q=[];for(let k=0;k<=8;k++){const u=u0+(u1-u0)*k/8,vv=v+12*Math.sin(k/8*3.14)+rr(-1.2,1.2);Q.push([cx+u*Math.cos(a)-vv*Math.sin(a),cy+u*Math.sin(a)+vv*Math.cos(a)])}taper(Q,w*rr(.7,1.3),c,al*rr(.6,1.1),0)}ctx.restore()}
function shape(d,M,o={}){const P=pts(d,M,Math.max(3,Math.min(9,Math.round(9/Math.hypot(M[0],M[1]))))),c=o.c||{};ctx.lineJoin='round';
  if(ST==='pencil'){if(!o.open){trace(P,1);ctx.fillStyle=PAL.pencil.bg;ctx.fill()}const col=c.p||'#3a3942',t=o.t||0;
    if(t){trace(P,1);ctx.globalAlpha=t*.42;ctx.fillStyle=col;ctx.fill();ctx.globalAlpha=1;hatch(P,t,o.a??-50,col,.5);if(t>.5)hatch(P,t*.9,(o.a??-50)+38,col,.42);if(t>.8)hatch(P,.95,(o.a??-50)+80,col,.5,3)}}
  if(ST==='chalk'){if(!o.open){trace(P,1);ctx.fillStyle=PAL.chalk.bg;ctx.fill()}if(c.c){trace(P,1);ctx.globalAlpha=o.ca??.42;ctx.fillStyle=c.c;ctx.fill();ctx.globalAlpha=1;hatch(P,.35,o.a??-35,c.c,.38,13)}}
  if(ST==='water'){if(!o.open){trace(P,1);ctx.fillStyle=PAL.water.bg;ctx.fill()}if(c.w)wash(P,c.w,o.wa??1,c.w2)}
  if(!o.nl)stroke(P,o.w||5,o.lc)}
function wash(P,c,k=1,c2){const b=bbox(P);ctx.globalCompositeOperation='multiply';
  for(let i=0;i<9;i++){const Q=wob(P,rr(1,6)).map(q=>[q[0]+3,q[1]+4]);trace(Q,1);ctx.globalAlpha=.095*k;ctx.fillStyle=c;ctx.fill()}
  ctx.save();trace(wob(P,3).map(q=>[q[0]+3,q[1]+4]),1);ctx.clip();
  for(let i=0;i<16;i++){const x=rr(b[0],b[2]),y=rr(b[1],b[3]),r=rr(.12,.42)*Math.max(b[2]-b[0],b[3]-b[1]),g=ctx.createRadialGradient(x,y,0,x,y,r),q=i%3===0&&c2?c2:c;g.addColorStop(0,q+'88');g.addColorStop(.7,q+'44');g.addColorStop(1,q+'00');ctx.globalAlpha=.42*k;ctx.fillStyle=g;ctx.fillRect(x-r,y-r,2*r,2*r)}
  ctx.globalCompositeOperation='source-over';for(let i=0;i<4;i++){const x=rr(b[0],b[2]),y=rr(b[1],b[3]),r=rr(.1,.25)*Math.max(b[2]-b[0],b[3]-b[1]),g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'#fffdf7aa');g.addColorStop(1,'#fffdf700');ctx.globalAlpha=.5;ctx.fillStyle=g;ctx.fillRect(x-r,y-r,2*r,2*r)}
  ctx.globalCompositeOperation='multiply';ctx.lineWidth=9;ctx.strokeStyle=c;ctx.globalAlpha=.3*k;trace(P,1);ctx.stroke();ctx.restore();ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1}
function stroke(P,w=5,lc,tp){const k=PAL[ST].ink;
  if(ST==='pencil'){const c=(lc&&lc.p)||k;taper(wob(P,1.6),w*.8,c,.8,tp);taper(wob(P,2.6),w*.5,c,.55,tp);if(w>4)taper(wob(P,4),w*.3,c,.4,tp)}
  if(ST==='chalk'){const c=(lc&&lc.c)||k;taper(wob(P,1.4),w*1.35,c,.9,tp);taper(wob(P,3.4),w*.7,c,.35,tp)}
  if(ST==='water'){const c=(lc&&lc.w)||k;taper(wob(P,1.8),w*.72,c,.9,tp)}}
const line=(d,M,w,lc,tp)=>stroke(pts(d,M,6),w,lc,tp);
function smudge(x,y,rx,ry,c,al,rot=0){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(1,ry/rx);const g=ctx.createRadialGradient(0,0,0,0,0,rx);g.addColorStop(0,c);g.addColorStop(.55,c+'99');g.addColorStop(1,c+'00');ctx.globalAlpha=al;ctx.globalCompositeOperation=ST==='chalk'?'source-over':'multiply';ctx.fillStyle=g;ctx.fillRect(-rx,-rx,2*rx,2*rx);ctx.restore()}
const ap=(M,x,y)=>[M[0]*x+M[2]*y+M[4],M[1]*x+M[3]*y+M[5]];
const C=(p,c,w,w2)=>({p,c,w,w2});
const SKIN=C('#6b6660','#f2c3a2','#f3c3a0','#ee9f8a'),HAIR=C('#26252c','#7a4a34','#5b3a34','#2f2036'),PIL=C('#8a8a92','#dfe6ea','#dfe3f0','#cfc6e2'),RED=C('#c2333c','#ff7d86','#d63a56','#a51f4a'),BLK={p:'#1d1c22',c:'#0e1513',w:'#1d1720'};
const MAS=()=>ST==='chalk'?'#0a0f0e':'#1d1a22';
function flake(x,y,r){const n=6,P=[];const a0=rr(0,6);for(let i=0;i<n;i++){const a=a0+i/n*6.283,q=r*rr(.6,1.15);P.push([x+Math.cos(a)*q,y+Math.sin(a)*q])}trace(P,1);ctx.fillStyle=MAS();ctx.globalAlpha=.95;ctx.fill();ctx.globalAlpha=1;if(ST==='chalk'){ctx.strokeStyle='#f3efe2';ctx.lineWidth=2.6;ctx.stroke()}}
function lash(x0,y0,cx,cy,x1,y1,w){const P=pts(`M${x0} ${y0} Q${cx} ${cy} ${x1} ${y1}`,I,5);if(ST==='chalk')taper(P,w+(w>12?9:4),'#f3efe2',.95,2);taper(P,w,MAS(),1,2)}
// ===== الوش =====
function face(M){const E=[];
 shape('M0 -375 C-170 -385 -275 -260 -262 -90 C-255 60 -330 130 -360 300 C-385 440 -270 520 -190 430 C-130 350 -120 260 -110 180 L110 180 C120 260 150 350 215 400 C310 460 385 390 350 270 C315 160 255 60 262 -90 C275 -260 170 -385 0 -375Z',M,{c:HAIR,t:.8,a:70,w:7,ca:.75});
 for(let i=0;i<7;i++){const k=i/6;line(`M${-215+k*60} ${40+k*30} C${-230+k*50} 150 ${-330+k*110} 220 ${-325+k*135} ${400-k*10}`,M,3,{p:'#111',c:'#caa48c',w:'#241820'});line(`M${215-k*60} ${40+k*30} C${225-k*50} 150 ${325-k*110} 200 ${325-k*125} ${360-k*20}`,M,3,{p:'#111',c:'#caa48c',w:'#241820'})}
 shape('M-72 215 L-78 350 C-190 385 -320 410 -400 560 L400 560 C320 410 190 385 78 350 L72 215Z',M,{c:SKIN,t:.22,a:20,ca:.7});
 shape('M-130 372 C-250 395 -350 430 -420 600 L420 600 C350 430 250 395 130 372 C90 440 40 470 0 476 C-40 470 -90 440 -130 372Z',M,{c:C('#77747e','#9fc4e8','#8fb2d8','#a99fd6'),t:.4,a:-60});
 shape('M-190 -60 C-195 -230 -90 -300 0 -300 C90 -300 195 -230 190 -60 C186 60 150 160 90 230 C55 270 25 285 0 285 C-25 285 -55 270 -90 230 C-150 160 -186 60 -190 -60 Z',M,{c:SKIN,t:0,a:-50,w:6,ca:.86});
 // ظل جنب الوش والخدود
 if(ST==='pencil'){const Q=pts('M188 -40 C186 60 150 160 90 230 C55 270 25 285 0 285 C70 215 130 90 150 -40Z',M);hatch(Q,.55,-50,'#4a4850',.35)}
 [-1,1].forEach(d=>{const q=ap(M,d*112,78);smudge(q[0],q[1],78,58,ST==='pencil'?'#c2333c':ST==='chalk'?'#ff8f96':'#e8516d',ST==='pencil'?.22:.5)});
 [-1,1].forEach(d=>{const N=mul(M,[d,0,0,1,d*86,-18]);
  shape('M-52 -4 C-40 -46 28 -58 60 -14 C30 22 -20 24 -52 -4Z',N,{open:1,nl:1,c:C('#6a5a78','#b79be0','#a884c9','#7d5fa8'),t:.5,a:d*30,ca:.6});
  const s=ap(N,4,36);smudge(s[0],s[1],82,44,MAS(),ST==='chalk'?.9:.85);
  [[-22,92,5],[6,134,7],[30,78,5]].forEach(q=>{const P=pts(`M${q[0]} 20 q${rr(-8,8)} ${q[1]*.5} ${rr(-5,5)} ${q[1]}`,N,5);if(ST==='chalk')taper(P,q[2]+9,'#cfd8d4',.7,1);taper(P,q[2]+3,MAS(),.8,1);const e=P[P.length-1];ctx.beginPath();ctx.arc(e[0],e[1],q[2]*.95,0,7);ctx.fillStyle=MAS();ctx.globalAlpha=.9;ctx.fill();ctx.globalAlpha=1});
  for(let i=0;i<9;i++){const k=i/8,x=-48+k*104,y=-2+24*Math.sin(k*3.14)-k*8,a=ap(N,x,y),b=ap(N,x+(k-.42)*34,y+34-6*k),m=ap(N,x+(k-.42)*8,y+24);lash(a[0],a[1],m[0],m[1],b[0],b[1],8)}
  if(ST==='chalk')line('M-54 -4 C-34 28 28 30 62 -14',N,11);{const P=pts('M-54 -4 C-34 28 28 30 62 -14',N,5);taper(P,ST==='chalk'?6:11,MAS(),1,1)}
  shape('M-60 -74 C-34 -98 18 -106 66 -82 C20 -90 -24 -84 -56 -60 Z',N,{open:1,c:C('#26252c','#8d6a55','#4a2f2c','#2f2036'),t:.95,w:3,ca:.9})});
 line('M-15 -8 C-9 30 -14 48 -24 66',M,3);line('M-32 90 C-38 72 -26 62 -17 74',M,5);line('M32 90 C38 72 26 62 17 74',M,5);line('M-16 90 C-7 101 7 101 16 90',M,5);
 shape('M-60 160 C-35 148 -18 137 -8 139 C-4 140 -2 144 0 144 C2 144 4 140 8 139 C18 137 35 148 60 160 C30 166 -30 166 -60 160Z',M,{open:1,c:RED,t:.75,a:0,w:4,ca:.95});
 shape('M-60 160 C-30 167 30 167 60 160 C42 190 20 197 0 197 C-20 197 -42 190 -60 160Z',M,{open:1,c:RED,t:.5,a:10,w:4,ca:.75});
 shape('M-20 -300 C-60 -200 -150 -150 -186 -20 C-200 40 -205 80 -215 130 C-270 0 -275 -200 -170 -310 C-110 -380 -20 -385 30 -365 C10 -340 -5 -325 -20 -300Z',M,{c:HAIR,t:.8,a:110,w:7,ca:.75});
 shape('M-20 -300 C40 -215 150 -170 186 -20 C200 40 205 80 215 130 C270 0 275 -200 170 -310 C110 -380 50 -385 10 -370 C-8 -345 -15 -325 -20 -300Z',M,{c:HAIR,t:.8,a:60,w:7,ca:.75});
 for(let i=0;i<6;i++){const k=(i+1)/7;line(`M${-22-k*10} ${-306-k*40} C${-70-k*40} ${-215-k*50} ${-158-k*50} ${-150-k*50} ${-195-k*40} ${-20-k*20}`,M,3,{p:'#111',c:'#e2bca3',w:'#1f141c'});line(`M${-10+k*20} ${-306-k*40} C${50+k*50} ${-225-k*50} ${158+k*50} ${-165-k*50} ${195+k*40} ${-20-k*20}`,M,3,{p:'#111',c:'#e2bca3',w:'#1f141c'})}
}
function star(x,y,r){line(`M${x-r} ${y} L${x+r} ${y}`,I,4,{p:'#33323a',c:'#ffe27a',w:'#c79a2e'});line(`M${x} ${y-r} L${x} ${y+r}`,I,4,{p:'#33323a',c:'#ffe27a',w:'#c79a2e'})}
function sceneA(){
 // حيطة + شباك + ساعة
 shape('M-40 -40 H1120 V900 H-40Z',I,{nl:1,c:C('#8a8a92',null,'#b9c4e6','#d8bfe0'),t:.1,a:-40,wa:.55});
 shape('M640 330 H960 V640 H640Z',I,{c:C('#3a3a48','#5b7fb8','#34447f','#5b3f86'),t:.85,a:-45,ca:.7,w:7});
 shape('M850 395 a66 66 0 1 0 40 118 a82 82 0 0 1 -40 -118Z',I,{c:C(null,'#ffe27a','#ffe9a0'),t:0,ca:.95});
 line('M800 330 V640',I,6);line('M640 485 H960',I,6);
 shape('M260 340 a112 112 0 1 0 .1 0Z',I,{c:C(null,null,'#fff3d8'),t:0,w:9});for(let i=0;i<12;i++){const a=i/12*6.283;line(`M${260+Math.cos(a)*88} ${452+Math.sin(a)*88} L${260+Math.cos(a)*100} ${452+Math.sin(a)*100}`,I,5)}line('M260 452 V376',I,7,{p:'#33323a',c:'#fff',w:'#3a2c34'});line('M260 452 H318',I,10,{p:'#c2333c',c:'#ff7d86',w:'#d63a56'});
 // ضهر السرير، المخدة
 shape('M-30 720 C200 660 880 660 1110 720 V1200 H-30Z',I,{c:C('#5a5660','#a9805f','#b98a66','#8a5a56'),t:.5,a:88});
 shape('M-40 1080 H1120 V1960 H-40Z',I,{c:C('#9a9aa2','#8ea6b4','#e4e6f2','#cbd4ec'),t:.12,a:5,ca:.16});
 shape('M70 860 C40 780 110 740 230 770 C440 735 660 735 860 770 C980 740 1050 790 1010 870 C1040 1040 1040 1220 1015 1370 C1050 1460 960 1500 850 1465 C650 1500 430 1500 230 1465 C120 1500 40 1450 70 1370 C40 1200 40 1030 70 860Z',I,{c:PIL,t:.1,a:-30,w:7,ca:.5});
 line('M120 850 q70 40 80 120',I,4);line('M960 850 q-70 40 -70 110',I,4);line('M130 1390 q50 -50 110 -60',I,4);line('M950 1390 q-40 -40 -100 -50',I,4);
 // بقعة على المخدة
 smudge(905,1130,110,74,ST==='chalk'?'#e9a56e':ST==='pencil'?'#8a7f76':'#d08a5a',.75,.3);smudge(915,1215,70,42,MAS(),.8,-.3);smudge(925,1050,55,30,ST==='pencil'?'#c2333c':'#e0405e',.6,.2);
 face(TR(530,1110,1.12,-9));
 [[880,1190,11],[932,1240,8],[860,1265,9],[955,1170,6],[812,1300,7],[905,1290,6]].forEach(q=>flake(...q));
 shape('M-40 1590 C200 1500 420 1560 560 1530 C760 1490 940 1520 1120 1580 V1980 H-40Z',I,{c:C('#55525c','#5fb3a6','#4fa39a','#3c7fa8'),t:.55,a:-20,w:7,ca:.6});
 shape('M-40 1590 C200 1500 420 1560 560 1530 C760 1490 940 1520 1120 1580 V1680 C940 1620 760 1590 560 1630 C420 1660 200 1600 -40 1690Z',I,{c:C(null,'#dff0ec','#e8f3ee','#cfe6e6'),t:0,w:6,ca:.35});
 line('M200 1960 C240 1850 200 1780 250 1690',I,5);line('M620 1960 C600 1840 660 1760 640 1660',I,5);line('M900 1960 C930 1860 890 1760 920 1660',I,5);
 [['z',430,655,56],['Z',490,600,76],['Z',565,530,96]].forEach(q=>txt(q[0],q[1],q[2],q[3],PAL[ST].ink));
}
function sceneB(){
 if(ST!=='pencil')shape('M-40 -40 H1120 V1960 H-40Z',I,{nl:1,c:ST==='chalk'?{}:SKIN,wa:.8});
 if(ST!=='chalk'){smudge(540,790,560,190,ST==='pencil'?'#6d6a74':'#a884c9',ST==='pencil'?.4:.9)}else smudge(540,790,560,190,'#b79be0',.95);
 if(ST==='pencil')hatch(pts('M110 1000 C180 760 360 640 560 640 C780 640 930 760 985 900 C900 800 740 730 550 735 C360 740 200 850 110 1000Z',I),.65,-35,'#3a3942',.45);
 shape('M120 640 C260 470 560 420 980 590 C700 520 420 520 150 690 Z',I,{open:1,c:C('#26252c','#8d6a55','#4a2f2c','#2f2036'),t:.8,a:-20,w:4,ca:.8});
 for(let i=0;i<26;i++){const k=i/25,x=150+k*690,y=650-125*Math.sin(k*2.5+.1)-k*20;line(`M${x} ${y+26} q26 -30 ${58} -44`,I,4,{p:'#1d1c22',c:'#d8b49c',w:'#2f1f22'})}
 line('M130 960 C260 730 460 670 600 690 C780 710 900 800 975 925',I,7);
 const eye='M110 1080 C230 860 430 780 580 790 C760 800 900 900 985 1030 C880 1170 720 1250 540 1250 C360 1250 200 1190 110 1080Z';
 smudge(560,1250,430,130,MAS(),ST==='chalk'?.75:.7);
 shape(eye,I,{c:C(null,'#f3efe2','#fbf3f0','#f3c9cc'),t:0,w:8,ca:.88});
 ctx.save();trace(pts(eye,I),1);ctx.clip();
 for(const s of[-1,1])for(let i=0;i<6;i++){const x=s<0?rr(140,170):rr(925,960),y=1060+(i-2.5)*32,l=-s*rr(120,190);line(`M${x} ${y} q${l*.3} ${rr(-26,26)} ${l*.55} ${rr(-10,10)} t${l*.45} ${rr(-26,26)}`,I,5,{p:'#c2333c',c:'#ff7d86',w:'#d63a56'})}
 shape('M550 850 a172 172 0 1 0 .1 0Z',I,{c:C('#6b6660','#c98f5a','#a8693a','#6b3a24'),t:.4,a:45,w:8,ca:.95});
 for(let i=0;i<44;i++){const a=i/44*6.283;line(`M${550+Math.cos(a)*86} ${1022+Math.sin(a)*86} L${550+Math.cos(a+.05)*rr(125,162)} ${1022+Math.sin(a+.05)*rr(125,162)}`,I,3,{p:'#26252c',c:'#5a3216',w:'#4a2a1a'})}
 ctx.beginPath();ctx.arc(550,1022,78,0,7);ctx.fillStyle=ST==='chalk'?'#0a0f0e':'#1b161c';ctx.fill();ctx.beginPath();ctx.ellipse(498,965,34,26,-.5,0,7);ctx.fillStyle='#fff';ctx.fill();
 smudge(550,800,460,90,ST==='chalk'?'#5d6a68':'#5a4a5c',.6);
 ctx.restore();
 // خط الجفن والرموش المكلكعة
 {const P=pts('M108 1082 C230 860 430 780 580 790 C760 800 900 900 988 1030',I,6);if(ST==='chalk')taper(P,30,'#f3efe2',.95,0);taper(P,ST==='chalk'?20:24,MAS(),1,0);
 const n=17;for(let i=0;i<n;i++){const q=P[Math.floor((i+.5)/n*P.length)],k=i/(n-1),dx=(k-.5)*250,L=i===10?85:rr(175,225)*(1-.35*Math.abs(k-.5));const x1=q[0]+dx*.8,y1=q[1]-L;lash(q[0],q[1],q[0]+dx*.05,q[1]-L*.6,x1,y1,21);if(i===10)continue;for(let j=1;j<4;j++){const u=j/4,a=1-u,bx=a*a*q[0]+2*a*u*(q[0]+dx*.05)+u*u*x1,by=a*a*q[1]+2*a*u*(q[1]-L*.6)+u*u*y1;if(rnd()>.3)flake(bx+rr(-4,4),by,rr(7,13))}}}
 for(let i=0;i<13;i++){const k=(i+.5)/13,x=170+k*750,y=1125+125*Math.sin(k*3.1);lash(x,y,x+(k-.5)*30,y+45,x+(k-.5)*110,y+rr(62,85),9)}
 // قشور نازلة + رمش مكسور
 lash(850,500,890,455,965,440,22);flake(862,492,10);
 [[330,1010,13],[395,1120,11],[300,1085,9],[742,1060,14],[800,985,10],[690,1170,11],[455,1190,9],[850,1070,8],[250,1330,13],[420,1400,15],[620,1370,11],[770,1420,16],[870,1310,10],[540,1480,12],[690,1530,9],[330,1500,9]].forEach(q=>flake(...q));
 const lc={p:'#c2333c',c:'#ffe27a',w:'#c22f4e'};
 line('M715 385 C770 385 815 410 838 458',I,7,lc);line('M800 440 L841 464 L852 418',I,7,lc);txt('رمش اتكسر',530,405,66,lc[ST==='pencil'?'p':ST==='chalk'?'c':'w']);
 line('M560 1640 C500 1610 440 1540 432 1440',I,7,lc);line('M402 1476 L431 1432 L464 1470',I,7,lc);txt('قشور المسكرة',600,1712,74,lc[ST==='pencil'?'p':ST==='chalk'?'c':'w']);
}
const FONT={pencil:'Playpen',chalk:'Playpen',water:'Ruqaa'};
function txt(s,x,y,z,c){ctx.font=`700 ${z*(ST==='water'?1.3:1)}px ${FONT[ST]}`;ctx.textAlign='center';ctx.direction='rtl';ctx.fillStyle=c;ctx.globalAlpha=1;ctx.fillText(s,x,y)}
function caption(s,hi){const z=ST==='water'?88:66;ctx.font=`700 ${z}px ${FONT[ST]}`;ctx.direction='rtl';ctx.textAlign='right';const ws=s.split(' '),sp=ctx.measureText(' ').width+4,w=ws.map(q=>ctx.measureText(q).width),T=w.reduce((a,b)=>a+b,0)+sp*(ws.length-1);let x=540+T/2;const y=222;
 const tp=ST==='water'?112:138,box=`M${540-T/2-50} ${tp} H${540+T/2+50} V260 H${540-T/2-50}Z`;
 if(ST==='pencil'){ctx.save();ctx.shadowColor='#0004';ctx.shadowBlur=14;ctx.shadowOffsetY=6;trace(wob(pts(box,I),2),1);ctx.fillStyle='#fffef9';ctx.fill();ctx.restore();stroke(pts(box,I),5)}
 if(ST==='chalk'){shape(box,I,{w:6})}
 if(ST==='water'){trace(pts(box,I),1);ctx.fillStyle='#fffdf8';ctx.globalAlpha=.93;ctx.fill();ctx.globalAlpha=1;stroke(pts(box,I),5)}
 ctx.font=`700 ${z}px ${FONT[ST]}`;ctx.textAlign='right';
 ws.forEach((q,i)=>{const h=i===hi;if(h&&ST==='pencil'){ctx.fillStyle='#ffd84d';ctx.globalAlpha=.85;trace(wob(pts(`M${x-w[i]-12} 158 H${x+12} V244 H${x-w[i]-12}Z`,I),3),1);ctx.fill()}if(h&&ST==='water')wash(pts(`M${x-w[i]-16} 160 Q${x-w[i]/2} 146 ${x+16} 160 L${x+12} 244 Q${x-w[i]/2} 252 ${x-w[i]-14} 240Z`,I),'#f06a86',.9,'#f7a34f');ctx.globalAlpha=1;ctx.fillStyle=h&&ST==='chalk'?'#ffe27a':PAL[ST].ink;ctx.fillText(q,x,y);if(h&&ST==='chalk')line(`M${x-w[i]-6} 246 Q${x-w[i]/2} 238 ${x+6} 247`,I,6,{c:'#ffe27a'});x-=w[i]+sp})}
function noiseMap(){const n=new Float32Array(W*H);for(let i=0;i<n.length;i++)n[i]=Math.random();const m=new Float32Array(W*H);for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const i=y*W+x;m[i]=(n[i]*2+n[i-1]+n[i+1]+n[i-W]+n[i+W]+n[i+W+1]+n[i-W-1])/8}return m}
function grain(){const im=ctx.getImageData(0,0,W,H),d=im.data,m=noiseMap(),B=ST==='chalk'?[34,48,44]:ST==='pencil'?[247,245,239]:[253,251,245];
 for(let i=0;i<m.length;i++){const j=i*4,x=i%W,y=(i/W)|0;let v=m[i];const cap=y>135&&y<265;
  if(ST==='chalk'){let k=cap?.88+.3*(v-.5):Math.min(1,Math.max(.45,.55+(v-.36)*3.2));const dk=d[j]+d[j+1]+d[j+2]<70;if(dk)k=1;for(let c=0;c<3;c++)d[j+c]=B[c]+(d[j+c]-B[c])*k+(v-.5)*10}
  if(ST==='pencil'){const k=cap?1:Math.min(1.05,Math.max(.35,1.5-(v)*1.15));for(let c=0;c<3;c++)d[j+c]=B[c]+(d[j+c]-B[c])*k+(v-.5)*9}
  if(ST==='water'){const t=(Math.sin(x*.05+Math.sin(y*.031)*2)+Math.sin(y*.047+Math.sin(x*.027)*2))*.018;const k=1+(v-.5)*(cap?.1:.62)+t;for(let c=0;c<3;c++)d[j+c]=B[c]+(d[j+c]-B[c])*k+(v-.5)*7}}
 ctx.putImageData(im,0,0)}
async function go(st,sc){ST=st;seed=sc==='A'?77:4242;const cv=document.querySelector('canvas');cv.width=W;cv.height=H;ctx=cv.getContext('2d',{willReadFrequently:true});await document.fonts.load('700 60px '+FONT[st],'ابجد');await document.fonts.load('700 60px '+FONT[st],'Zz');
 ctx.fillStyle=PAL[st].bg;ctx.fillRect(0,0,W,H);sc==='A'?sceneA():sceneB();
 if(st==='water'){for(let i=0;i<26;i++){ctx.beginPath();ctx.arc(rr(0,W),rr(290,H),rr(2,8),0,7);ctx.fillStyle=['#a884c9','#f06a86','#4fa39a'][i%3];ctx.globalAlpha=.35;ctx.fill()}ctx.globalAlpha=1}
 sc==='A'?caption('أول ما تحطي راسك على المخدة',5):caption('المسكرة بتتفتت قشور صغيرة',2);grain();
 if(st==='chalk'){for(let i=0;i<9;i++){ctx.save();ctx.globalCompositeOperation='screen';ctx.globalAlpha=.05;ctx.translate(rr(0,W),rr(0,H));ctx.rotate(rr(-.5,.5));ctx.scale(1,.3);const g=ctx.createRadialGradient(0,0,0,0,0,420);g.addColorStop(0,'#fff');g.addColorStop(1,'#0000');ctx.fillStyle=g;ctx.fillRect(-420,-420,840,840);ctx.restore()}ctx.strokeStyle='#8a5f3c';ctx.lineWidth=36;ctx.strokeRect(0,0,W,H);ctx.strokeStyle='#5d3d25';ctx.lineWidth=5;ctx.strokeRect(20,20,W-40,H-40)}
}
