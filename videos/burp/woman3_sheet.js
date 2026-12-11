var INK="#2a2622",PAPER="#ede4cf",ORANGE="#c4532c",OLIVE="#6b7d3c",SKINB="#f2c7a6";
function f(n){return (+n).toFixed(1);}
function shape(d,fill,h,sw){return '<path d="'+d+'" fill="'+fill+'" stroke="'+INK+'" stroke-width="'+(sw||2)+'" stroke-linejoin="round"/>'+(h?'<path d="'+d+'" fill="url(#hatch)"/>':"");}
function circle(x,y,r,fill,h,sw){return '<circle cx="'+f(x)+'" cy="'+f(y)+'" r="'+f(r)+'" fill="'+fill+'" stroke="'+INK+'" stroke-width="'+(sw||2)+'"/>'+(h?'<circle cx="'+f(x)+'" cy="'+f(y)+'" r="'+f(r)+'" fill="url(#hatch)"/>':"");}
function E(cx,cy,rx,ry,fill,sw){return '<ellipse cx="'+f(cx)+'" cy="'+f(cy)+'" rx="'+f(rx)+'" ry="'+f(ry)+'" fill="'+fill+'" stroke="'+INK+'" stroke-width="'+(sw==null?2:sw)+'"/>';}
function line(x1,y1,x2,y2,col,w,ex){return '<path d="M'+f(x1)+' '+f(y1)+' L'+f(x2)+' '+f(y2)+'" stroke="'+(col||INK)+'" stroke-width="'+(w||2)+'" stroke-linecap="round"'+(ex||"")+'/>';}
function poly(P){return P.map(function(q,i){return (i?"L":"M")+f(q[0])+" "+f(q[1]);}).join(" ");}
function limb(P,col,w){var d=poly(P);return '<path d="'+d+'" stroke="'+INK+'" stroke-width="'+(w+6)+'" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="'+d+'" stroke="'+col+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round" fill="none"/>';}
function T(t,x,y,sz,col,w){return '<text x="'+f(x)+'" y="'+f(y)+'" text-anchor="middle" style="font:'+(w||700)+' '+sz+'px Noto Sans Arabic;fill:'+(col||INK)+'">'+t+'</text>';}
// ستايل ٣: طرحة موف، كارديجان أخضر زرعي طويل فوق بلوزة كريمي، بنطلون جينز واسع، باليرينا كراميل
var HIJ="#9b86b8",HIJD="#7d6a99",CARD="#8fa47e",CARDD="#71865f",TOP="#f1e6d0",JEAN="#4a5873",JEAND="#3a4660",SHOE="#b9773f";
function baby(o){ // بيبي صغير بأوفرول أصفر فاتح، الراس حوالين 0,0
  var g="";
  g+=shape("M-26 10 C-34 40 -30 78 -10 92 L22 92 C34 70 30 36 18 10 Z","#f3dc8c",true,2.2);
  g+=limb([[-14,88],[-20,118]],"#f3dc8c",16)+circle(-20,122,8,SKINB,false,1.6);
  g+=limb([[12,88],[8,118]],"#e6cd78",16)+circle(8,122,8,SKINB,false,1.6);
  g+=circle(0,-4,30,SKINB,false,2.2)+'<path d="M-20 -26 q8 -10 18 -4 q6 -8 14 0" stroke="#6b4a32" stroke-width="2.2" fill="none"/>';
  g+=circle(-26,-2,6,SKINB,false,1.6);
  if(o&&o.burp){g+='<path d="M-10 -6 q4 3 8 0" stroke="'+INK+'" stroke-width="2" fill="none"/><path d="M4 -6 q4 3 8 0" stroke="'+INK+'" stroke-width="2" fill="none"/>'+E(2,10,6,5,"#b8434f",1.4);}
  else g+=circle(-4,-6,2.6,INK,false,0)+circle(10,-6,2.6,INK,false,0)+'<path d="M-2 8 q5 4 10 0" stroke="#b8434f" stroke-width="2.4" fill="none"/>';
  return g;
}
function mama3(x,y,s,o){
  o=o||{};var g="";
  // الرجلين: بنطلون جينز واسع
  g+=shape("M-30 -250 L-36 -14 L-4 -14 L2 -190 Z",JEAND,true,2.4)+shape("M-38 -14 C-40 -2 -6 -2 2 -10 L-4 -14 Z",SHOE,false,2);
  g+=shape("M-16 -250 L30 -250 L36 -14 L2 -14 Z",JEAN,true,2.4)+shape("M0 -14 C-2 -2 40 0 44 -8 L36 -14 Z",SHOE,false,2)+line(14,-236,18,-30,"#2e3850",1.4,' opacity=".5"');
  // البلوزة الكريمي
  g+=shape("M-26 -400 Q2 -414 30 -400 L36 -240 Q2 -230 -34 -240 Z",TOP,false,2.4);
  // الكارديجان الطويل (مفتوح، طرفه لحد الركبة)
  g+=shape("M-30 -404 Q-16 -410 -4 -404 L6 -330 L14 -150 Q-14 -142 -46 -152 L-38 -300 Z",CARD,true,2.4);
  g+=shape("M22 -398 Q30 -404 36 -396 L46 -160 Q36 -154 26 -158 L22 -300 Z",CARDD,true,2.2);
  g+=line(-40,-170,10,-166,INK,1.4,' opacity=".5"')+line(-34,-240,8,-236,"#5c6e4c",1.2);
  // الدراع اللي ورا
  if(!o.holdBaby) g+=limb([[-8,-392],[-22,-310],[-14,-236]],CARDD,22)+circle(-14,-230,10,SKINB,false,1.8);
  // الطرحة: بتلف الراس وبتنزل على الكتاف والصدر
  g+=shape("M-44 -460 C-56 -520 -8 -556 34 -530 C58 -512 60 -470 50 -440 C60 -420 54 -394 30 -386 L-38 -380 C-52 -400 -50 -430 -44 -460 Z",HIJ,true,2.4);
  // الوش: يطل من فتحة الطرحة
  g+=shape("M8 -514 C34 -516 46 -494 44 -470 C44 -452 34 -436 16 -436 C4 -436 -2 -450 -2 -470 C-2 -494 0 -512 8 -514 Z",SKINB,false,2.2);
  g+='<path d="M44 -480 q8 6 2 13" fill="'+SKINB+'" stroke="'+INK+'" stroke-width="2"/>'; // المناخير
  // حواف الطرحة حوالين الوش + الطيّة اللي تحت الدقن
  g+='<path d="M6 -516 C-8 -500 -10 -460 4 -436 C14 -426 34 -428 44 -440" stroke="'+HIJD+'" stroke-width="7" fill="none" stroke-linecap="round"/>';
  g+='<path d="M-30 -420 C-10 -404 20 -404 46 -420" stroke="'+HIJD+'" stroke-width="2" fill="none"/><path d="M-36 -440 C-20 -470 -14 -500 -4 -520" stroke="'+HIJD+'" stroke-width="1.6" fill="none"/>';
  g+=circle(-12,-480,3.4,"#e8c66a",false,1.1); // دبوس الطرحة دهبي
  // العين والحواجب والبوق
  g+=circle(28,-484,4,INK,false,0)+line(28,-488,37,-491,INK,1.8)+line(20,-498,38,-500,"#3a2418",2.6);
  if(o.smile) g+='<path d="M26 -458 q8 7 15 -1" stroke="#b8434f" stroke-width="3" fill="none" stroke-linecap="round"/>'+'<circle cx="20" cy="-466" r="7" fill="#f0a58e" opacity=".7"/>';
  else g+=line(27,-456,37,-457,"#b8434f",3);
  if(o.holdBaby){
    // الإيد اللي ورا سانده البيبي من تحت
    g+=limb([[-8,-392],[6,-300],[62,-276]],CARDD,22)+circle(66,-276,11,SKINB,false,1.8);
    // البيبي على كتفها: راسه على كتفها تحت دقنها، وجسمه على صدرها
    g+='<g transform="translate(58 -398) scale(0.92) rotate(6)">'+baby({burp:o.burp})+'</g>';
    // الإيد اللي قدام بتطبطب على ضهر البيبي بإيد مقوّسة
    g+=limb([[14,-392],[48,-318],[86,-346]],CARD,22)+'<path d="M84 -358 q16 -2 18 12 q-6 10 -18 6 Z" fill="'+SKINB+'" stroke="'+INK+'" stroke-width="2"/>';
    g+='<path d="M112 -362 q8 8 0 16 M122 -370 q14 14 0 32" stroke="'+ORANGE+'" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
  } else {
    g+=limb([[14,-392],[22,-312],[34,-236]],CARD,22)+circle(36,-230,11,SKINB,false,2);
  }
  return '<g transform="translate('+f(x)+' '+f(y)+') scale('+f(s)+')">'+g+'</g>';
}
var defs='<defs><pattern id="hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0 V7" stroke="#2b2b2b" stroke-width="1" opacity=".16"/></pattern><pattern id="grid" width="34" height="34" patternUnits="userSpaceOnUse"><path d="M34 0 H0 V34" stroke="#ddd2ba" stroke-width="1.1" fill="none"/></pattern></defs>';
var W=1100,H=820,s='<svg xmlns="http://www.w3.org/2000/svg" width="'+W+'" height="'+H+'" viewBox="0 0 '+W+' '+H+'">'+defs+'<rect width="'+W+'" height="'+H+'" fill="'+PAPER+'"/><rect width="'+W+'" height="'+H+'" fill="url(#grid)"/>';
s+=T("الست — استايل ٣",W/2,70,44,INK,900);
s+=line(60,740,W-60,740,INK,3);
s+=mama3(200,740,1.15,{});
s+=mama3(540,740,1.15,{smile:1});
s+=mama3(880,740,1.15,{smile:1,holdBaby:1,burp:1});
s+=T("واقفة",200,790,26,"#6b6152")+T("بتضحك",540,790,26,"#6b6152")+T("بتكرّع البيبي على كتفها",880,790,26,"#6b6152");
s+='</svg>';
require("fs").writeFileSync("sheet.svg",s);
