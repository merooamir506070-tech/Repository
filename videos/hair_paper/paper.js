// ===== خامة «ورق مقصوص»: بتبدّل دوال الرسم الأساسية بعد ما المشاهد تتحمّل. كل شكل = قصاصة ورق بلون سادة وحرف فاتح وضل =====
const NVYP='#33405e',FN='"Noto Sans Arabic"';
const MAP={'#6f9fd0':'#2f8f8b','#3a2c34':NVYP,'#f3c3a0':'#f2b48c','#f4ba92':'#f2b48c','#c22f4e':'#d9485a','#b9694f':'#dc8a66','#4a2f2c':NVYP,'#241820':'#232c44','#1c1218':'#232c44','#8fd0c8':'#2f8f8b'};
const col=x=>MAP[x]||x;
// ألوان ثابتة متشاركة
[[SK,'#f2b48c'],[DHAIR,NVYP],[HAIR,NVYP],[BLU,'#2f8f8b'],[LIPC,'#d9485a'],[TNGC,'#f27d86'],[GUMC,'#ef9a9c'],[ROOF,'#c04a5c'],[ARCH,'#8a2340'],[THR,'#4a1734'],[TON,'#e0707c'],[TTH,'#fffaf0'],[WHT,'#fffaf0'],[WOOD,'#b5784e'],[WAT,'#6fbbe0'],[YEL,'#f6bd3a'],[BAN,'#f6c63a']].forEach(([o,v])=>{o.w=v});
const lift=(P,k=1)=>{const b=bbox(P);return Math.max(3,Math.min(15,Math.min(b[2]-b[0],b[3]-b[1])*.07))*k};
const shOn=h=>{ctx.shadowColor='rgba(42,16,34,.42)';ctx.shadowOffsetX=h*.45;ctx.shadowOffsetY=h;ctx.shadowBlur=h*1.5},shOff=()=>{ctx.shadowColor='transparent';ctx.shadowBlur=ctx.shadowOffsetX=ctx.shadowOffsetY=0};
const tone=(h,s,l)=>{const n=parseInt(h.slice(1),16),c=[n>>16,n>>8&255,n&255],g=c[0]*.3+c[1]*.59+c[2]*.11;return'#'+c.map(v=>Math.max(0,Math.min(255,Math.round((g+(v-g)*s)*l))).toString(16).padStart(2,'0')).join('')};
const mixc=(a,b,k)=>{const f=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),A=f(a),B=f(b);return'#'+A.map((v,i)=>Math.round(v+(B[i]-v)*k).toString(16).padStart(2,'0')).join('')};
const BGD='M-40 -40 H1120 V1960 H-40Z';
function backdrop(c){const a=tone(col(c.w),1.35,.97),b=tone(c.w2,1.45,.95);ctx.globalAlpha=1;ctx.fillStyle=a;ctx.fillRect(-60,-60,1200,2040);if(c===SK||c.w==='#8d3448')return;
 [[620,.35],[960,.65],[1330,.95]].forEach(([y,k],i)=>{const d=26*Math.sin(TT*.5+i*2);const P=pts(`M-80 ${y} Q200 ${y-120} 480 ${y+20} T1160 ${y-60} V2000 H-80Z`,I,9).map(q=>[q[0]+d*(q[1]<y+60?1:0),q[1]]);trace(P,1);shOn(12);ctx.fillStyle=mixc(a,b,k);ctx.fill();shOff();ctx.lineWidth=2.5;ctx.strokeStyle='rgba(255,255,255,.3)';ctx.stroke()})}
shape=function(d,M,o={}){const c=o.c||{};if(d===BGD&&o.nl){backdrop(c);return}
 const P=pts(d,M,Math.max(3,Math.min(9,Math.round(9/Math.hypot(M[0],M[1])))));ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';if(!c.w)return;
 trace(P,1);if(!o.nl)shOn(lift(P));ctx.fillStyle=col(c.w);ctx.fill();shOff();if(!o.nl){ctx.lineJoin='round';ctx.lineWidth=2.5;ctx.strokeStyle='rgba(255,255,255,.34)';ctx.stroke()}};
stroke=function(P,w=5,lc){const c=col((lc&&lc.w)||NVYP);if(c.length>7&&c.endsWith('00'))return;ctx.globalAlpha=1;ctx.lineCap=ctx.lineJoin='round';trace(P);shOn(Math.min(9,2+w*.28));ctx.lineWidth=w*1.12;ctx.strokeStyle=c;ctx.stroke();shOff()};
taper=function(P,w,c,al=1,tp){ctx.globalAlpha=al;ctx.lineCap=ctx.lineJoin='round';trace(P);ctx.lineWidth=w;ctx.strokeStyle=col(c);ctx.stroke();ctx.globalAlpha=1};
wob=P=>P;
// توهج/خدود: طبقات بيضاوي سادة فوق بعض بدل التدرّج
smudge=function(x,y,rx,ry,c,al,rot=0){ctx.save();ctx.translate(x,y);ctx.rotate(rot);const big=rx>95;ctx.fillStyle=c;for(const[k,a]of big?[[.96,.3],[.7,.42],[.44,.55]]:[[.72,.62]]){ctx.globalAlpha=Math.min(1,al*a);ctx.beginPath();ctx.ellipse(0,0,rx*k,ry*k,0,0,7);ctx.fill()}ctx.restore();ctx.globalAlpha=1};
limb=function(L,c0='#f2b48c'){const sc=Math.hypot(M0[0],M0[1]),c=col(c0);ctx.globalAlpha=1;ctx.lineCap=ctx.lineJoin='round';for(const[d,w]of L){const P=pts(d,M0);trace(P);shOn(Math.max(4,Math.min(12,w*sc*.09)));ctx.lineWidth=w*sc;ctx.strokeStyle=mixc(c,'#ffffff',.38);ctx.stroke();shOff();ctx.lineWidth=w*sc-5;ctx.strokeStyle=c;ctx.stroke()}};
const hairStrip=(P,w)=>{ctx.globalAlpha=1;ctx.lineCap=ctx.lineJoin='round';trace(P);shOn(Math.max(5,w*.9));ctx.lineWidth=w*1.75;ctx.strokeStyle='#fff3e2';ctx.stroke();shOff();ctx.lineWidth=w;ctx.strokeStyle='#22283d';ctx.stroke()};
strand=function(d,w=9){hairStrip(pts(d,M0,4),w*1.15*Math.hypot(M0[0],M0[1]))};
// عين ورق: دايرة بيضا وحدقة
eyeF=function(d,o){at([d,0,0,1,d*86,-18],()=>{let e=o.eyes==='wink'?(d<0?'shut':'open'):o.eyes||'open';if(e==='open'&&(TT+.4)%2.4<.12)e='shut';const g=(o.gx||0)*d*1.1;
 if(e==='shut')l('M-42 -4 Q2 30 46 -6',11);else{const E=circ(2,-10,34,40);s(E,TTH,{w:4});clip(E,()=>{s(circ(4+g,-6+(o.gy||0)*1.2,19,23),c('#22283d'),{w:3});s(circ(11+g,-15+(o.gy||0)*1.2,6),c('#ffffff'),{nl:1});if(e==='half')s('M-60 -80 H70 V-14 Q0 -4 -60 -14Z',c('#e39f78'),{w:4})})}
 if(o.lsh&&e!=='shut')l('M-34 -30 Q0 -62 38 -34 L52 -44',10);
 const w=o.sad?20:0;l(`M-46 ${-70-w} Q0 ${-96-w*.4} 54 ${-76}`,16)})};
// كتابة
txt=function(t,x,y,z,cc){ctx.font=`900 ${z}px ${FN}`;ctx.textAlign='center';ctx.direction='rtl';ctx.fillStyle=col(cc);ctx.globalAlpha=1;ctx.fillText(t,x,y)};
const labP=(t,x,y,z,cc)=>{ctx.font=`900 ${z}px ${FN}`;ctx.textAlign='center';ctx.direction='rtl';ctx.lineJoin='round';const hw=ctx.measureText(t).width/2+z*.12+42;x=Math.max(hw,Math.min(W-hw,x));y=Math.min(y,H-50-z*.45);ctx.globalAlpha=1;ctx.lineWidth=z*.24;ctx.strokeStyle=NVYP;shOn(8);ctx.strokeText(t,x,y);shOff();ctx.fillStyle=cc==='#c22f4e'?'#ffb52e':'#7fdca6';ctx.fillText(t,x,y)};
caption=function(t,hi){let z=60;const ws=t.split(' ');ctx.direction='rtl';ctx.textAlign='right';let sp,w,T;for(;;z-=2){ctx.font=`900 ${z}px ${FN}`;sp=z*.3;w=ws.map(q=>ctx.measureText(q).width);T=w.reduce((a,b)=>a+b,0)+sp*(ws.length-1);if(T<900)break}
 ctx.save();ctx.translate(540,190);ctx.rotate(-.014);shOn(12);ctx.fillStyle='#fffaf0';ctx.beginPath();ctx.moveTo(-T/2-44,-66);ctx.lineTo(T/2+40,-70);ctx.lineTo(T/2+46,66);ctx.lineTo(-T/2-40,70);ctx.closePath();ctx.fill();shOff();let x=T/2;ws.forEach((q,i)=>{if(i===hi){shOn(4);ctx.fillStyle='#f6a821';ctx.fillRect(x-w[i]-12,-46,w[i]+24,94);shOff()}ctx.fillStyle=NVYP;ctx.fillText(q,x,z*.34);x-=w[i]+sp});ctx.restore()};
// ملمس الورق (ثابت في كل المتصفحات)
prep=function(){let v=7;const r=()=>{v=(v*16807)%2147483647;return v/2147483647},n=new Float32Array(W*H);for(let i=0;i<n.length;i++)n[i]=r();const m=new Float32Array(W*H);for(let y=2;y<H-2;y++)for(let x=2;x<W-2;x++){const i=y*W+x;m[i]=(n[i]+n[i-1]+n[i+1]+n[i-W]+n[i+W]+n[i+W+1]+n[i-W-1]+n[i+2]+n[i-2])/9}NK=new Float32Array(W*H).fill(1);for(let i=W*2;i<NK.length-W*2-2;i++)NK[i]=1+(m[i-W-1]-m[i+W+1])*.2+(n[i]-.5)*.03};
grain2=function(){const im=ctx.getImageData(0,0,W,H),d=im.data;for(let i=0,j=0;i<NK.length;i++,j+=4){const k=NK[i];d[j]*=k;d[j+1]*=k;d[j+2]*=k}ctx.putImageData(im,0,0)};
init=async function(){ST='water';const cv=document.querySelector('canvas');cv.width=W;cv.height=H;ctx=cv.getContext('2d',{willReadFrequently:true});await document.fonts.load(`900 60px ${FN}`,'ابجد');await document.fonts.load(`900 60px ${FN}`,'Zz؟!');prep()};
