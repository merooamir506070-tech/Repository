// المشهد 0: أوضة نوم، ليل بيتحول لصبح، المنبه يرن والراجل يصحى مستغرب
const g=document.getElementById('c').getContext('2d'),TAU=Math.PI*2,DUR=7;
const cl=x=>Math.max(0,Math.min(1,x)),ss=(a,b,t)=>{t=cl((t-a)/(b-a));return t*t*(3-2*t)},mix=(a,b,k)=>a+(b-a)*k;
const hx=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16));
const mc=(a,b,k)=>{a=hx(a);b=hx(b);return'rgb('+a.map((v,i)=>Math.round(mix(v,b[i],k)))+')'};
const lin=(x0,y0,x1,y1,...s)=>{const q=g.createLinearGradient(x0,y0,x1,y1);s.forEach((c,i)=>q.addColorStop(i/(s.length-1),c));return q};
const rad=(x,y,r,...s)=>{const q=g.createRadialGradient(x,y,0,x,y,r);s.forEach((c,i)=>q.addColorStop(i/(s.length-1),c));return q};
const rr=(x,y,w,h,r,f)=>{g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=f;g.fill()};
const el=(x,y,a,b,f,r=0)=>{g.beginPath();g.ellipse(x,y,a,b,r,0,TAU);g.fillStyle=f;g.fill()};
const pa=(d,f,s,w)=>{const p=new Path2D(d);if(f){g.fillStyle=f;g.fill(p)}if(s){g.strokeStyle=s;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.stroke(p)}};
// كلمات السطر 0 مقسومة على شاشات (توقيت تقريبي لحد ما الصوت ييجي)
const CAP=[['ليه','الرجالة','بيحصل'],['عندهم','انتصاب','وهم','نايمين…'],['حتى','من','غير','أي','إثارة'],['أو','أحلام','جنسية؟']],KEY=['انتصاب','نايمين…'];
function win(k,t){const x=130,y=500,w=400,h=440;
 rr(x-22,y-22,w+44,h+44,30,mc('#4a3a86','#f2e2f5',k));
 g.save();g.beginPath();g.roundRect(x,y,w,h,12);g.clip();
 g.fillStyle=lin(0,y,0,y+h,mc('#0c0f33','#6db4ee',k),mc('#1b2059','#ffd9a8',k),mc('#3b3a80','#ffe98f',k));g.fillRect(x,y,w,h);
 for(let i=0;i<34;i++){g.globalAlpha=(1-k)*(.45+.5*Math.sin(t*3+i*2.1));el(x+(i*137)%w,y+(i*89)%(h*.75),2.6,2.6,'#fff')}
 g.globalAlpha=1-k;const my=y+130+k*200;el(x+280,my,130,130,rad(x+280,my,130,'rgba(190,190,255,.5)','rgba(190,190,255,0)'));g.beginPath();g.arc(x+280,my,48,.35,4.4);g.arc(x+300,my-16,42,4.05,.75,true);g.closePath();g.fillStyle='#fffbe6';g.fill();
 g.globalAlpha=1;const sy=y+h+90-k*260;el(x+130,sy,260,260,rad(x+130,sy,260,'rgba(255,250,200,.95)','rgba(255,240,160,0)'));el(x+130,sy,58,58,'#fffbe0');
 // أسطح بيوت بره
 g.fillStyle=mc('#15153f','#c78aa0',k);[[0,70,90],[80,60,130],[150,90,70],[230,70,110],[300,110,60]].forEach(([a,b,c])=>g.fillRect(x+a,y+h-c,b,c));
 g.restore();const f=mc('#4a3a86','#f2e2f5',k);g.fillStyle=f;g.fillRect(x+w/2-8,y,16,h);g.fillRect(x,y+h*.42,w,14);rr(x-40,y+h+14,w+80,24,10,f)}
function head(t,wk){ // وش جانبي باصص شمال، بيتلف عشان ينام على ضهره
 const S='#c98a5e',D='#1d1822';
 pa('M10 40 L58 34 L62 112 L-4 108 Z','#b5774e');
 pa('M-58 -48 C-40 -88 52 -92 74 -30 C86 14 68 56 30 68 C4 84 -34 86 -50 66 C-60 54 -56 44 -57 34 C-60 26 -62 20 -58 12 C-74 8 -84 0 -80 -8 C-74 -18 -64 -26 -62 -34 Z',lin(-70,-60,60,70,'#dba176',S));
 pa('M-55 34 C-40 28 -26 26 -12 8 C-4 -2 8 0 14 10 L34 8 C52 26 48 58 30 68 C4 84 -34 88 -50 68 C-60 56 -56 44 -55 34Z','#2b2129');
 // بق
 if(wk>.3)el(-50,47,9*wk,11*wk,'#5a1f2b');else pa('M-56 46 Q-46 50 -36 45',null,'#8a4a40',5);
 [[-50,-62,24],[-22,-84,29],[14,-90,31],[48,-74,31],[72,-44,29],[78,-10,25],[66,20,22],[10,-62,40],[42,-36,38]].forEach(([x,y,r])=>el(x,y,r,r,D));
 [[-20,-94],[14,-102],[50,-84]].forEach(([x,y])=>{g.beginPath();g.arc(x,y,11,3.4,5.6);g.strokeStyle='#4a3f58';g.lineWidth=4;g.stroke()});
 el(28,2,15,21,S);pa('M24 -8 Q36 0 26 12',null,'#96603f',4);
 // عين
 if(wk<.05)pa('M-52 -12 Q-40 -2 -26 -12',null,'#3a2430',6);
 else{const b=Math.abs(t-5.75)<.08?.12:1;el(-39,-14,15,17*wk*b,'#fff');el(-44+3*Math.sin(t*2.4),-13,7,8*wk*b,'#241a2a')}
 pa(`M-60 ${-34-9*wk} Q-42 ${-46-9*wk} -22 ${-35-6*wk}`,null,D,9)}
function clock(t,k){const r=t>3.5&&t<5.1,j=r?Math.sin(t*70)*7:0;g.save();g.translate(985+j*.5,1010);g.rotate(j*.012);
 pa('M-34 58 L-46 80 M34 58 L46 80',null,'#23405a',12);el(-38,-54,25,20,'#17a398',-.6);el(38,-54,25,20,'#17a398',.6);el(0,0,66,66,lin(0,-66,0,66,'#2cc7b8','#0f7f7a'));el(0,0,50,50,'#fff8e8');
 for(let i=0;i<12;i++){g.save();g.rotate(i*TAU/12);rr(-2,-45,4,9,2,'#c9b99a');g.restore()}
 const m=mix(-2.4,4.2,ss(1.2,3.5,t))*TAU/2;[[m*2,34,5],[mix(2.2,3.6,ss(1.2,3.5,t)),23,7]].forEach(([a,l,w])=>{g.beginPath();g.moveTo(0,0);g.lineTo(Math.sin(a)*l,-Math.cos(a)*l);g.lineWidth=w;g.strokeStyle='#2a2140';g.lineCap='round';g.stroke()});g.restore();
 if(r)for(let i=0;i<3;i++){g.globalAlpha=.5+.5*Math.sin(t*22+i);[-1,1].forEach(s=>{const a=-Math.PI/2+s*(.65+i*.28);g.beginPath();g.moveTo(985+Math.cos(a)*92,1000+Math.sin(a)*92);g.lineTo(985+Math.cos(a)*122,1000+Math.sin(a)*122);g.lineWidth=7;g.strokeStyle='#ffd76a';g.stroke()});g.globalAlpha=1}}
function draw(t){const k=ss(1.5,3.3,t),wk=ss(3.9,4.4,t),br=Math.sin(t*2)*5;
 g.setTransform(1,0,0,1,0,0);
 // كاميرا: قريبة من الشباك، تبعد على الأوضة، وبعدين تقرب على الراجل
 const o=ss(.5,3,t),p=ss(4,7,t),z=mix(mix(1.65,1,o),1.22,p),cx=mix(mix(390,540,o),640,p),cy=mix(mix(830,960,o),985,p);
 g.translate(540,960);g.scale(z,z);g.translate(-cx,-cy);
 g.fillStyle=lin(0,150,0,1420,mc('#130a33','#3d2352',k),mc('#24125a','#a0568f',k),mc('#2c1a63','#d9838b',k));g.fillRect(-400,-400,1900,2700);
 // نور الشباك
 pa('M130 500 L530 500 L1010 1420 L330 1420 Z',lin(200,500,700,1420,`rgba(${k>.5?'255,225,190':'150,140,255'},${mix(.2,.34,k)})`,'rgba(255,200,200,.03)'));
 win(k,t);
 // برواز
 g.fillStyle=lin(0,1420,0,2100,mc('#1b1040','#8a5566',k),mc('#0d0826','#3f2440',k));g.fillRect(-400,1420,1900,900);
 el(470,1500,440,46,mc('#2a1a5c','#a86a7c',k));
 // كومودينو
 rr(885,1090,240,330,14,mc('#2e1c5a','#8a5278',k));rr(870,1080,270,26,10,mc('#3c2670','#a8688e',k));rr(905,1130,200,110,10,mc('#38236a','#9a5f86',k));el(1005,1185,11,11,'#e8c27a');
 clock(t,k);
 // سرير
 const W=mc('#33205f','#74405f',k);rr(800,900,56,520,26,W);rr(70,1230,770,48,14,W);rr(95,1270,30,150,6,W);
 rr(80,1160,730,84,30,mc('#7d74c4','#f6e8ee',k));
 pa('M600 1150 C590 1090 660 1070 710 1080 C770 1066 806 1090 800 1140 C802 1180 760 1180 700 1174 C650 1180 604 1180 600 1150Z',lin(0,1070,0,1180,mc('#b4adea','#ffffff',k),mc('#8a81cc','#e6d3e6',k)));
 // كتف البيجامة والرقبة
 pa('M520 1170 C520 1090 580 1062 640 1070 C664 1080 664 1150 640 1172Z',mc('#a77a3a','#f0b24a',k));
 // الراس
 g.save();g.translate(mix(716,712,wk),mix(1046,1000,wk));g.rotate(mix(1.5,.62,wk)+.02*Math.sin(t*2));g.scale(1.02,1.02);head(t,wk);g.restore();
 // البطانية: مسطحة، مع نفس خفيف عند الصدر
 const top=1092-br;
 pa(`M84 1262 C70 1180 90 1104 140 1098 C190 1094 200 1126 270 1130 C350 1134 420 ${top+20} 500 ${top} C570 ${top-14} 612 ${top+10} 622 1140 C630 1190 624 1230 622 1262 Z`,lin(0,1080,0,1262,mc('#2f6fb0','#4fb6d6',k),mc('#1b3f86','#1f6fa8',k)));
 pa(`M500 ${top} C570 ${top-14} 612 ${top+10} 622 1140 L623 1172 C600 1120 560 ${top+34} 492 ${top+36} Z`,mc('#8fb4e6','#d9f4fb',k));
 pa('M170 1112 C186 1160 180 1220 176 1258 M330 1136 C344 1180 340 1224 336 1258 M455 1130 C470 1180 468 1224 464 1258',null,'rgba(10,40,100,.28)',6);
 // دراع
 pa(`M592 ${top+30} C560 ${top+44} 520 ${top+46} 486 ${top+36}`,null,mc('#b8873f','#f6bf5c',k),42);
 pa(`M480 ${top+34} L446 ${top+30}`,null,mc('#8f5f4a','#cf9166',k),32);
 // Zzz
 g.textAlign='center';for(let i=0;i<3;i++){const q=(t*.45+i/3)%1;g.globalAlpha=(1-ss(3.3,3.8,t))*Math.sin(q*Math.PI);g.font=`800 ${34+q*36}px "Noto Sans Arabic"`;g.fillStyle='#cfc6ff';g.fillText('Z',690-q*70+Math.sin(q*7)*12,930-q*170)}g.globalAlpha=1;
 // علامة استفهام واستغراب
 if(t>4.4){const q=ss(4.4,4.7,t),s=q*(1+.25*Math.sin(q*Math.PI))*(1+.05*Math.sin(t*6));g.save();g.translate(640,830);g.scale(s,s);g.rotate(.1*Math.sin(t*3));el(0,-20,130,130,rad(0,-20,130,'rgba(255,215,90,.4)','rgba(255,215,90,0)'));g.font='900 150px "Noto Sans Arabic"';g.fillStyle='#ffd84d';g.fillText('؟',0,30);g.restore()}
 // تراب في النور
 for(let i=0;i<16;i++){g.globalAlpha=k*(.25+.2*Math.sin(t*2+i));el(330+(i*83)%430+Math.sin(t*.6+i)*22,640+((i*131+t*14)%700),3.5,3.5,'#fff2d0')}g.globalAlpha=1;
 // الترجمة
 g.setTransform(1,0,0,1,0,0);g.fillStyle=lin(0,0,0,480,'rgba(15,6,40,.72)','rgba(15,6,40,0)');g.fillRect(0,0,1080,480);
 let n=CAP.flat().length,ix=Math.min(n-1,Math.floor(t/(6.5/n))),a=0,L;for(L of CAP){if(ix<a+L.length)break;a+=L.length}
 g.font='800 74px "Noto Sans Arabic"';g.direction='rtl';g.textAlign='right';const sp=22,ws=L.map(w=>g.measureText(w).width);let x=540+(ws.reduce((p,c)=>p+c,0)+sp*(L.length-1))/2;
 g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=14;L.forEach((w,i)=>{const c=a+i;if(c<=ix){g.fillStyle=c==ix?(KEY.includes(w)?'#ffd84d':'#fff'):mc('#8f86b8','#b9a3c4',k);g.fillText(w,x,300)}x-=ws[i]+sp});g.shadowBlur=0;g.direction='ltr'}
