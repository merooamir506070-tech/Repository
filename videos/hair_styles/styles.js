// نفس المشهدين بـ٦ استايلات: build(style 1..6, scene 0|1) → SVG
const ST={
1:{n:'ورق مقصوص',font:'Noto Sans Arabic',skin:'#f2b48c',skinD:'#e08f68',hair:'#33405e',shirt:'#2f8f8b',shirtD:'#1f6e70',lip:'#d9485a',lipD:'#b8324a',cav:'#8a2340',hole:'#3a1230',tongue:'#f27d86',tongueD:'#d95f70',tooth:'#fffaf0',uv:'#e35d70',bg:['#fbe3b5','#f7cf8e','#f2b56b'],ink:'#33405e',acc:'#f6a821',strand:'#22283d',cap:'#fffaf0',capT:'#33405e',mark:'#f6a821'},
2:{n:'صلصال',font:'Noto Sans Arabic',skin:'#f4b28e',skinD:'#e8946f',hair:'#5a3a2c',shirt:'#4f8fe0',shirtD:'#3a75c4',lip:'#e8566c',lipD:'#d04058',cav:'#a02c48',hole:'#4a1428',tongue:'#ff8a96',tongueD:'#ee7080',tooth:'#fffdf6',uv:'#f06a7c',bg:['#bfe6df','#a4d8d0','#8accc2'],ink:'#5a3a2c',acc:'#ffcf4a',strand:'#3a2018',cap:'#ffffff',capT:'#4a2e24',mark:'#ffcf4a'},
3:{n:'كوميكس',font:'Noto Sans Arabic',skin:'#ffc79a',skinD:'#f08c5a',hair:'#1a1a2a',shirt:'#e8322c',shirtD:'#b01a20',lip:'#f0304a',lipD:'#b8142e',cav:'#7a1030',hole:'#160810',tongue:'#ff7a8a',tongueD:'#e84a62',tooth:'#ffffff',uv:'#ff5068',bg:['#ffd91a','#ff9d0a','#fff06a'],ink:'#0c0c14',acc:'#18a0f0',strand:'#0c0c14',cap:'#ffffff',capT:'#0c0c14',mark:'#ffd91a'},
4:{n:'فلات حديث',font:'Noto Sans Arabic',skin:'#ff9f80',skinD:'#f27a66',hair:'#1f1b4d',shirt:'#6c5ce7',shirtD:'#5140c8',lip:'#ff4f79',lipD:'#dd2f62',cav:'#8c1d5c',hole:'#2a0f3f',tongue:'#ff86a5',tongueD:'#ff6a90',tooth:'#ffffff',uv:'#ff6a90',bg:['#2b1f6b','#3b2b8c','#5a3fc0'],ink:'#1f1b4d',acc:'#27e0c0',strand:'#140c38',cap:'#ffffff',capT:'#1f1b4d',mark:'#27e0c0'},
5:{n:'كتاب طب قديم',font:'Aref',skin:'#ecd9b0',skinD:'#d8bd8a',hair:'#5a4630',shirt:'#c9b485',shirtD:'#a89060',lip:'#cf7a60',lipD:'#b05a46',cav:'#a04a3c',hole:'#3a2418',tongue:'#d98a72',tongueD:'#c06a56',tooth:'#f8efd4',uv:'#cc7460',bg:['#efe0ba','#e6d3a4','#dcc48e'],ink:'#3a2818',acc:'#a8322a',strand:'#20140c',cap:'#f6ebcb',capT:'#3a2818',mark:'#d98a72'},
6:{n:'جوخ وخيط',font:'Noto Sans Arabic',skin:'#edb48e',skinD:'#d8906c',hair:'#43332e',shirt:'#c8553d',shirtD:'#a8402c',lip:'#c43c52',lipD:'#9c2a40',cav:'#74203a',hole:'#30101e',tongue:'#e67c88',tongueD:'#cc5f70',tooth:'#f8f2e2',uv:'#d65a6c',bg:['#7d9b76','#6a8a66','#587858'],ink:'#43332e',acc:'#f0c24a',strand:'#1c1210',cap:'#f8f2e2',capT:'#43332e',mark:'#f0c24a'}};
const rr=(x,y,w,h,r)=>`M${x+r} ${y}H${x+w-r}Q${x+w} ${y} ${x+w} ${y+r}V${y+h-r}Q${x+w} ${y+h} ${x+w-r} ${y+h}H${x+r}Q${x} ${y+h} ${x} ${y+h-r}V${y+r}Q${x} ${y} ${x+r} ${y}Z`;
const el=(x,y,a,b=a)=>`M${x-a} ${y}A${a} ${b} 0 1 1 ${x+a} ${y}A${a} ${b} 0 1 1 ${x-a} ${y}Z`;
function build(k,sc){const P=ST[k];let o='',id=0,defs='';
 // S: شكل مليان — L: خط
 const S=(d,f,q={})=>{const c=P[f]||f,i='s'+k+sc+(id++);
  const noL=q.flat;
  if(k===1)o+=`<path d="${d}" fill="${c}" filter="url(#paper${q.s?'S':''})"/>`+(noL?'':`<path d="${d}" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="3"/>`);
  if(k===2)o+=`<path d="${d}" fill="${c}" stroke="${c}" stroke-width="8" stroke-linejoin="round" filter="url(#clay${q.s?'S':''})"/>`;
  if(k===3){o+=`<path d="${d}" fill="${c}"/>`;if(!q.s){defs+=`<clipPath id="${i}"><path d="${d}"/></clipPath>`;o+=`<g clip-path="url(#${i})"><path d="${d}" fill="url(#dots)" mask="url(#fade)"/></g>`}o+=`<path d="${d}" fill="none" stroke="${P.ink}" stroke-width="${q.s?8:15}" stroke-linejoin="round"/>`}
  if(k===4){defs+=`<clipPath id="${i}"><path d="${d}"/></clipPath>`;o+=`<path d="${d}" fill="${c}"/>`+(q.s?'':`<g clip-path="url(#${i})"><path d="${d}" fill="#2a0f6a" opacity=".16" transform="translate(${q.sh??70} 40)"/></g>`)}
  if(k===5){const dark=/hole|hair|cav|strand/.test(f);o+=`<g filter="url(#wob)"><path d="${d}" fill="${c}"/><path d="${d}" fill="url(#h${dark?2:1})" ${dark?'':'mask="url(#fade2)"'}/><path d="${d}" fill="none" stroke="${P.ink}" stroke-width="${q.s?4:7}" stroke-linejoin="round"/></g>`}
  if(k===6)o+=`<path d="${d}" fill="${c}" filter="url(#felt${q.s?'S':''})"/>`+(q.s||noL?'':`<path class="st" d="${d}" fill="none" stroke="#fff6e0" stroke-opacity=".8" stroke-width="5" stroke-linecap="round" stroke-dasharray="20 15"/>`)};
 const L=(d,f,w=8)=>{const c=P[f]||f;const A=`d="${d}" fill="none" stroke="${c}" stroke-linecap="round" stroke-linejoin="round"`;
  if(k===1)o+=`<path ${A} stroke-width="${w}" filter="url(#paperS)"/>`;
  else if(k===2)o+=`<path ${A} stroke-width="${w*1.5}" filter="url(#clayS)"/>`;
  else if(k===6)o+=`<path ${A} stroke-width="${w*1.15}" filter="url(#yarn)"/><path d="${d}" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="${w*.6}" stroke-dasharray="4 8"/>`;
  else if(k===5)o+=`<path ${A} stroke-width="${w*.8}" filter="url(#wob)"/>`;
  else o+=`<path ${A} stroke-width="${w*(k===3?1.3:1)}"/>`};
 const T=(x,y,t,f,z=64,r=0)=>{const c=P[f]||f,w={3:`stroke="${P.ink}" stroke-width="16"`,4:'',5:'',1:`stroke="#33405e" stroke-width="16"`,2:`stroke="#5a3a2c" stroke-width="18"`,6:`stroke="#43332e" stroke-width="16"`}[k];
  o+=`<text x="${x}" y="${y}" transform="rotate(${r} ${x} ${y})" text-anchor="middle" direction="rtl" font-family="${P.font}" font-weight="900" font-size="${z}" fill="${c}" ${w} paint-order="stroke" stroke-linejoin="round" ${k===1||k===6?'filter="url(#paperS)"':''}>${t}</text>`};
 const hairL=(d,w)=>{if(k===4||k===1)o+=`<path d="${d}" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="${w*2}" stroke-linecap="round"/>`;L(d,'strand',w)};
 // خلفية
 const bg=(m)=>{o+=`<rect width="1080" height="1920" fill="${m||P.bg[0]}"/>`;if(m)return;
  if(k===1)for(let i=0;i<3;i++)S(`M-60 ${620+i*330}Q200 ${500+i*330} 480 ${640+i*330}T1140 ${560+i*330}V2000H-60Z`,P.bg[Math.min(2,i)],{flat:1});
  if(k===2){S(el(170,560,120,60),'#fff');S(el(250,520,90,70),'#fff');S(el(900,420,110,60),'#fff')}
  if(k===3){for(let i=0;i<18;i++){const a=i*20*Math.PI/180,b=a+.175;o+=`<path d="M540 1000L${540+2000*Math.cos(a)} ${1000+2000*Math.sin(a)}L${540+2000*Math.cos(b)} ${1000+2000*Math.sin(b)}Z" fill="${P.bg[1]}"/>`}o+='<rect width="1080" height="1920" fill="url(#dots)" opacity=".5"/>'}
  if(k===4){o+=`<circle cx="540" cy="980" r="640" fill="${P.bg[1]}"/><circle cx="540" cy="980" r="460" fill="${P.bg[2]}"/><circle cx="130" cy="470" r="34" fill="${P.acc}"/><path d="M900 420l90 0l-45 78z" fill="${P.lip}"/><circle cx="960" cy="1500" r="26" fill="none" stroke="${P.acc}" stroke-width="12"/>`}
  if(k===5)o+=`<rect x="36" y="36" width="1008" height="1848" fill="none" stroke="${P.ink}" stroke-width="6"/><rect x="54" y="54" width="972" height="1812" fill="none" stroke="${P.ink}" stroke-width="2"/>`;
  if(k===6)for(let i=0;i<6;i++)for(let j=0;j<3;j++)o+=`<circle cx="${100+i*180+(j%2)*90}" cy="${420+j*560}" r="16" fill="#fff6e0" opacity=".35"/>`};
 if(sc===0){ // البُق
  bg(P.skin);
  S('M-60 1500Q60 1700 540 1740T1140 1500V2000H-60Z','skinD',{flat:1});
  S('M390 470Q330 480 340 400Q350 340 420 350Q470 200 480 -60H600Q610 200 660 350Q730 340 740 400Q750 480 690 470Q610 520 540 505Q470 520 390 470Z','skinD');
  S(el(445,432,42,24),'hole',{s:1});S(el(635,432,42,24),'hole',{s:1});
  S('M540 640Q610 560 720 620Q900 740 930 1030Q940 1400 740 1540Q640 1600 540 1600Q440 1600 340 1540Q140 1400 150 1030Q180 740 360 620Q470 560 540 640Z','lip');
  S('M540 740Q700 690 800 860Q860 980 840 1140Q800 1400 660 1470Q540 1510 420 1470Q280 1400 240 1140Q220 980 280 860Q380 690 540 740Z','cav',{sh:0});
  S('M540 850Q760 840 770 1090Q770 1300 540 1310Q310 1300 310 1090Q320 840 540 850Z','lipD',{sh:30});
  S('M540 930Q690 930 690 1100Q690 1250 540 1250Q390 1250 390 1100Q390 930 540 930Z','hole',{sh:0});
  S('M492 890H588Q580 960 566 1030Q540 1080 514 1030Q500 960 492 890Z','uv',{s:k!==2});
  const up=[[300,880,70,105,-20],[368,800,82,125,-9],[455,768,88,142,-2],[548,768,88,142,2],[634,800,82,125,9],[712,880,70,105,20]];
  const tooth=(x,y,w,h,r)=>{o+=`<g transform="rotate(${r} ${x+w/2} ${y+h/2})">`;S(rr(x,y,w,h,k===3?14:26),'tooth',{s:1});o+='</g>'};
  up.forEach(q=>tooth(...q));
  [[345,1345,66,84,14],[418,1378,70,84,6],[495,1390,72,84,0],[572,1386,72,84,-4],[648,1368,68,84,-10]].forEach(q=>tooth(...q));
  S('M540 1130Q600 1080 690 1110Q800 1170 770 1290Q730 1400 540 1405Q350 1400 310 1290Q280 1170 390 1110Q480 1080 540 1130Z','tongue');
  L('M540 1160Q528 1260 542 1350','tongueD',10);
  hairL('M600 1015C520 1070 430 1130 520 1200S720 1290 700 1390S640 1530 780 1650',k===5?9:12);
  T(860,620-10,'شعرة!','acc',92,8);L('M850 680Q880 900 730 1240',k===4?'acc':k===1||k===6?'ink':'acc',12);L('M790 1190L728 1244L712 1164',k===1||k===6?'ink':'acc',12);
 }else{ // الراجل
  bg();
  S('M90 2000Q90 1560 330 1500Q540 1450 750 1500Q990 1560 990 2000Z','shirt');
  S('M440 1240H640V1500Q540 1620 440 1500Z','skinD');
  S(el(262,900,58,82),'skinD');S(el(818,900,58,82),'skinD');
  S('M540 500Q800 500 800 830Q800 1130 670 1260Q540 1350 410 1260Q280 1130 280 830Q280 500 540 500Z','skin');
  S(k===4?'M270 800Q250 440 560 430Q840 440 810 800Q770 640 640 640Q420 670 330 640Q290 700 270 800Z':'M262 820Q220 440 540 420Q860 440 818 820Q790 690 720 640Q640 690 540 660Q430 700 350 640Q290 700 262 820Z','hair');
  if(k!==5){o+=`<ellipse cx="370" cy="1010" rx="56" ry="38" fill="${P.lip}" opacity=".3"/><ellipse cx="710" cy="1010" rx="56" ry="38" fill="${P.lip}" opacity=".3"/>`}
  L('M370 770Q420 725 480 760','hair',k===3?22:18);L('M600 760Q660 725 710 770','hair',k===3?22:18);
  if(k===1||k===2||k===6){for(const x of[430,650]){S(el(x,870,46,52),'tooth',{s:1});S(el(x+8,882,24,28),'hole',{s:1});o+=`<circle cx="${x+16}" cy="872" r="8" fill="#fff"/>`}}
  else if(k===4){for(const x of[430,650]){S(el(x,875,26,34),'hole',{s:1});o+=`<circle cx="${x+9}" cy="863" r="8" fill="#fff"/>`}}
  else for(const x of[430,650]){S(`M${x-62} 880Q${x} 800 ${x+62} 880Q${x} 935 ${x-62} 880Z`,'tooth',{s:1});S(el(x+6,872,28,30),'hair',{s:1});o+=`<circle cx="${x+15}" cy="862" r="9" fill="#fff"/>`}
  if(k===4)S('M540 890L580 1000H520Z','skinD',{s:1});else L('M548 890Q590 980 560 1000Q540 1010 515 995','skinD',12);
  S('M455 1090Q540 1040 625 1090Q630 1190 540 1195Q450 1190 455 1090Z','cav',{s:1});S('M480 1165Q540 1125 600 1165Q540 1210 480 1165Z','tongue',{s:1});
  // دايرة الزور والشعرة
  S(el(540,1450,128),k===4?'acc':'tooth');S(el(540,1450,102),'tongueD',{s:1});S('M492 1360Q540 1345 588 1360V1540Q540 1556 492 1540Z','hole',{s:1});
  o+=`<path d="M566 1374C520 1410 610 1450 556 1520" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="17" stroke-linecap="round"/>`;L('M566 1374C520 1410 610 1450 556 1520','strand',7);
  // إيده على زوره
  S('M1000 2000Q960 1760 860 1640L770 1700Q800 1840 800 2000Z','shirtD');
  S('M860 1650Q800 1540 700 1500Q650 1490 655 1530Q670 1560 710 1575Q640 1560 620 1590Q615 1625 680 1640Q630 1640 625 1675Q640 1710 700 1705Q720 1740 780 1725Z','skin');
  T(215,1330,'حاجة','acc',70,-8);T(215,1425,'بتشوك!','acc',80,-8);
 }
 // الكابشن
 const w=sc?['بخيط','رفيع','بيشوكك','في','زورك']:['لو','حسيت','بشعرة','نزلت','مع','أكلك'],hi=sc?2:2;
 const cap=`<foreignObject x="0" y="130" width="1080" height="190"><div xmlns="http://www.w3.org/1999/xhtml" style="display:flex;justify-content:center"><div dir="rtl" style="font:900 ${k===5?58:54}px '${P.font}';color:${P.capT};background:${P.cap};padding:16px 30px 24px;white-space:nowrap;${{1:'box-shadow:4px 10px 14px #0005;transform:rotate(-1deg)',2:'border-radius:44px;box-shadow:0 14px 22px #0003,inset 0 -8px 10px #0001,inset 0 6px 8px #fff',3:'border:9px solid #0c0c14;box-shadow:12px 12px 0 #0c0c14',4:'border-radius:26px',5:'border:4px double #3a2818',6:'border-radius:16px;outline:4px dashed #c8553d;outline-offset:-10px;box-shadow:3px 8px 12px #0005;padding:22px 36px 30px'}[k]}">${w.map((t,i)=>i===hi?`<span style="background:${P.mark};border-radius:${k===3||k===1?0:14}px;padding:0 10px">${t}</span>`:t).join(' ')}</div></div></foreignObject>`;
 const noise=(f,oc,s=3)=>`<feTurbulence type="fractalNoise" baseFrequency="${f}" numOctaves="${oc}" seed="${s}" result="n"/>`;
 const paper=(id,dy,b)=>`<filter id="${id}" x="-20%" y="-20%" width="140%" height="140%">${noise(.35,3)}<feDiffuseLighting in="n" surfaceScale="1.6" lighting-color="#fff" result="li"><feDistantLight azimuth="235" elevation="62"/></feDiffuseLighting><feComposite in="li" in2="SourceGraphic" operator="arithmetic" k1="1.12" k2="0" k3="0" k4="0" result="p"/><feComposite in="p" in2="SourceAlpha" operator="in" result="p2"/><feDropShadow in="SourceAlpha" dx="${dy*.5}" dy="${dy}" stdDeviation="${b}" flood-color="#2a1020" flood-opacity=".45" result="sh"/><feMerge><feMergeNode in="sh"/><feMergeNode in="p2"/></feMerge></filter>`;
 const clay=(id,b,s,dy)=>`<filter id="${id}" x="-20%" y="-20%" width="140%" height="140%">${noise(.012,2,5)}<feDisplacementMap in="SourceGraphic" in2="n" scale="${s>10?16:6}" result="g"/><feColorMatrix in="g" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0" result="al"/><feGaussianBlur in="al" stdDeviation="${b}" result="bl"/><feTurbulence type="fractalNoise" baseFrequency=".03 .05" numOctaves="3" seed="8" result="fp"/><feColorMatrix in="fp" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .28 0" result="fa"/><feComposite in="bl" in2="fa" operator="arithmetic" k2="1" k3=".35" result="hm"/><feDiffuseLighting in="hm" surfaceScale="${s}" diffuseConstant="1.18" lighting-color="#fff" result="di"><feDistantLight azimuth="235" elevation="60"/></feDiffuseLighting><feComposite in="di" in2="g" operator="arithmetic" k1="1.05" k3=".08" result="c1"/><feSpecularLighting in="hm" surfaceScale="${s}" specularConstant=".42" specularExponent="22" lighting-color="#fff" result="sp"><feDistantLight azimuth="235" elevation="50"/></feSpecularLighting><feComposite in="c1" in2="sp" operator="arithmetic" k2="1" k3=".55" result="c2"/><feComposite in="c2" in2="al" operator="in" result="c3"/><feDropShadow in="al" dx="6" dy="${dy}" stdDeviation="${dy*.8}" flood-color="#3a1020" flood-opacity=".4" result="sh"/><feMerge><feMergeNode in="sh"/><feMergeNode in="c3"/></feMerge></filter>`;
 const felt=(id,sc2,dy)=>`<filter id="${id}" x="-20%" y="-20%" width="140%" height="140%">${noise(.16,3,4)}<feDisplacementMap in="SourceGraphic" in2="n" scale="${sc2}" result="g"/><feTurbulence type="fractalNoise" baseFrequency=".09 .22" numOctaves="4" seed="2" result="f"/><feDiffuseLighting in="f" surfaceScale="4.5" lighting-color="#fff" result="li"><feDistantLight azimuth="235" elevation="58"/></feDiffuseLighting><feComposite in="li" in2="g" operator="arithmetic" k1="1.2" result="p"/><feComposite in="p" in2="g" operator="in" result="p2"/><feDropShadow in="g" dx="4" dy="${dy}" stdDeviation="${dy*.7}" flood-color="#1a0c08" flood-opacity=".5" result="sh"/><feMerge><feMergeNode in="sh"/><feMergeNode in="p2"/></feMerge></filter>`;
 const D={1:paper('paper',14,10)+paper('paperS',7,5),2:clay('clay',19,26,14)+clay('clayS',6,10,6),
 3:`<pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="11" cy="11" r="6" fill="#c81a28" fill-opacity=".45"/></pattern><linearGradient id="fg" x1="0" y1="0" x2="1" y2="1"><stop offset=".45" stop-color="#000"/><stop offset=".62" stop-color="#fff"/></linearGradient><mask id="fade" maskContentUnits="objectBoundingBox"><rect width="1" height="1" fill="url(#fg)"/></mask>`,4:'',
 5:`<pattern id="h1" width="13" height="13" patternUnits="userSpaceOnUse" patternTransform="rotate(-38)"><rect width="13" height="3.4" fill="#3a2818"/></pattern><pattern id="h2" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><rect width="10" height="3.6" fill="#1c1008" opacity=".75"/><rect width="3" height="10" fill="#1c1008" opacity=".5"/></pattern><linearGradient id="fg2" x1="0" y1="0" x2="1" y2=".6"><stop offset=".3" stop-color="#000"/><stop offset="1" stop-color="#bbb"/></linearGradient><mask id="fade2" maskContentUnits="objectBoundingBox"><rect width="1" height="1" fill="url(#fg2)"/></mask><filter id="wob">${noise(.02,2)}<feDisplacementMap in="SourceGraphic" in2="n" scale="9"/></filter><filter id="old" x="0" y="0" width="100%" height="100%">${noise(.006,4,9)}<feColorMatrix values="0 0 0 0 .42 0 0 0 0 .26 0 0 0 0 .08 0 0 0 1.1 -.52"/></filter>`,
 6:felt('felt',13,9)+felt('feltS',8,5)+`<filter id="yarn" x="-20%" y="-20%" width="140%" height="140%">${noise(.3,2)}<feDisplacementMap in="SourceGraphic" in2="n" scale="7" result="g"/><feDropShadow in="g" dx="3" dy="5" stdDeviation="3" flood-opacity=".5"/></filter>`}[k];
 const over=k===5?'<rect width="1080" height="1920" filter="url(#old)" style="mix-blend-mode:multiply"/>':'';
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1920" width="1080" height="1920"><defs>${D}${defs}</defs>${k===6?`<g>${o.replace('<rect width="1080" height="1920" fill="'+(sc?P.bg[0]:P.skin)+'"/>','<rect x="-20" y="-20" width="1120" height="1960" fill="'+(sc?P.bg[0]:P.skin)+'" filter="url(#felt)"/>')}</g>`:o}${over}${cap}</svg>`}
