# بيعمل ٨ اختيارات للغلاف (A..H) كل واحد ملف HTML، ورسمهم بيستخدم دوال shots.js
import os
D = os.path.dirname(os.path.abspath(__file__))
DEFS = open(D + "/defs.svg", encoding="utf-8").read()
HEAD = '''<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><link href="../../../.claude/skills/eh-elhekaya-animation/engine/fonts/fonts.css" rel="stylesheet">
<style>html,body{margin:0}.c{position:relative;width:360px;height:640px;overflow:hidden;font-family:"Noto Sans Arabic"}svg.s{position:absolute;inset:0}.abs{position:absolute;left:0;right:0;text-align:center}%s</style></head><body>''' 
STUB = '''<script>window.TIMING={duration:1,lines:[]};function shot(){};function camMove(){};function camPush(){};function camPan(){};</script>
<script src="../style/helpers.js"></script><script src="../shots.js"></script>'''
def page(css, bg_html, draw_js, over_html):
    return (HEAD % css) + DEFS + '<div class="c">' + bg_html + '<svg class="s" viewBox="0 0 360 640" id="s"></svg>' + over_html + '</div>' + STUB + \
        '<script>CLIPN=0;var t=1.3;function SC(x,y,s,inner,rot){return G(x,y,s,inner,rot);}\nfunction clipCirc(cx,cy,r,inner){var id="cc"+(++CLIPN);return \'<clipPath id="\'+id+\'"><circle cx="\'+cx+\'" cy="\'+cy+\'" r="\'+r+\'"/></clipPath><g clip-path="url(#\'+id+\')">\'+inner+\'</g>\';}\n' + \
        'function pullScene(){var ph=pulledHair(320,320,SK-120,120,128,6,0,t);return skinSec(t,{hair:function(j){return j===3?{custom:1}:{len:60};}})+drumSec(320,SK-120,120,128,t,{hl:0})+ph.svg;}\n' + \
        'document.getElementById("s").innerHTML=(function(){' + draw_js + '})();</script></body></html>'
L1, L2, PILL = "مكنة إزالة الشعر", "بتشيل الشعر إزاي؟", "جواها ٤٠ ملقاط!"
O = {}
# A: بوب باستيل بينك، نقط بولكا
O["A"] = page('''.c{background:#f7c6d4}.dots{position:absolute;inset:0;background-image:radial-gradient(#fff 3px,transparent 3.5px);background-size:22px 22px;opacity:.7}
.t{top:54px}.l1{display:inline-block;background:#fff;border:3px solid #2a2622;border-radius:18px;padding:2px 16px 8px;font:900 30px/1.3 "Noto Sans Arabic";color:#2a2622;box-shadow:6px 6px 0 #b8607c}
.l2{display:block;margin-top:12px;font:900 31px/1.2 "Noto Sans Arabic";color:#fff;-webkit-text-stroke:2px #2a2622;paint-order:stroke fill;text-shadow:4px 4px 0 #b8607c}
.p{bottom:44px}.p span{display:inline-block;background:#2a2622;color:#fff;border-radius:30px;padding:3px 18px 8px;font:800 20px "Noto Sans Arabic"}''',
 '<div class="dots"></div>',
 'return \'<circle cx="180" cy="360" r="130" fill="#fff" stroke="#2a2622" stroke-width="3"/>\'+SC(180,300,0.62,epil(0,0,1,-14,t,{rollers:1}))+heart(70,250,0.9,"#b8607c")+heart(300,470,0.7,"#fff")+sparkleS(300,230)+sparkleS(60,470);function sparkleS(x,y){return \'<path d="M\'+x+\' \'+(y-14)+\' L\'+(x+4)+\' \'+(y-4)+\' L\'+(x+14)+\' \'+y+\' L\'+(x+4)+\' \'+(y+4)+\' L\'+x+\' \'+(y+14)+\' L\'+(x-4)+\' \'+(y+4)+\' L\'+(x-14)+\' \'+y+\' L\'+(x-4)+\' \'+(y-4)+\' Z" fill="#fff" stroke="#2a2622" stroke-width="2"/>\';}',
 f'<div class="abs t"><div class="l1">{L1}</div><div class="l2">{L2}</div></div><div class="abs p"><span>{PILL}</span></div>')
# B: غلاف مجلة
O["B"] = page('''.c{background:linear-gradient(#fbf7f2,#f1e4e6)}.mast{position:absolute;top:0;left:0;right:0;height:92px;background:#2a2622;color:#fff;text-align:center;font:900 40px/92px "Noto Sans Arabic";letter-spacing:1px}
.mast b{color:#f39ab4}.issue{position:absolute;top:96px;left:14px;font:700 12px "Noto Sans Arabic";color:#8a8070}
.side{position:absolute;right:14px;top:150px;width:120px;text-align:right}.side div{font:900 22px/1.15 "Noto Sans Arabic";color:#c4316a;margin-bottom:4px}.side p{margin:0 0 14px;font:700 13px/1.3 "Noto Sans Arabic";color:#2a2622;border-bottom:2px solid #2a2622;padding-bottom:8px}
.big{bottom:26px}.big div{font:900 34px/1.15 "Noto Sans Arabic";color:#2a2622}.big span{color:#c4316a}''',
 '<div class="mast">مكنة <b>الشعر</b></div><div class="issue">عدد خاص · سر الجذور</div>',
 'return \'<circle cx="120" cy="330" r="110" fill="#f7d3de"/>\'+SC(120,250,0.6,epil(0,0,1,8,t,{rollers:1}))+\'<path d="M30 470 Q120 440 220 470" stroke="#c4316a" stroke-width="3" fill="none"/>\';',
 '<div class="side"><div>٤٠</div><p>ملقاط بيلفوا جوه الأسطوانة</p><div>٤ أسابيع</div><p>على ما الشعرة ترجع</p><div>فرعوني!</div><p>أصل الحلاوة</p></div><div class="abs big"><div>بتشيل الشعر</div><div><span>من جذوره</span> إزاي؟</div></div>')
# C: عدسة مكبرة على الجلد (نعناعي طبي)
O["C"] = page('''.c{background:#dff1ea}.c:before{content:"";position:absolute;inset:0;background-image:linear-gradient(#c6e3d8 1px,transparent 1px),linear-gradient(90deg,#c6e3d8 1px,transparent 1px);background-size:24px 24px}
.t{top:40px}.l1{font:900 30px/1.25 "Noto Sans Arabic";color:#1f4d45}.l2{font:900 38px/1.2 "Noto Sans Arabic";color:#c4532c}
.p{bottom:30px}.p span{display:inline-block;background:#1f4d45;color:#fff;border-radius:8px;padding:3px 16px 8px;font:800 19px "Noto Sans Arabic"}''',
 '',
 'var M=pullScene();return \'<circle cx="170" cy="350" r="124" fill="#fff" stroke="#1f4d45" stroke-width="10"/>\'+clipCirc(170,350,118,SC(170,350,0.62,\'<g transform="translate(-320 -660)">\'+M+\'</g>\'))+\'<path d="M255 440 L320 520" stroke="#1f4d45" stroke-width="22" stroke-linecap="round"/><path d="M255 440 L320 520" stroke="#3f8f7a" stroke-width="14" stroke-linecap="round"/>\'+SC(305,215,0.3,epil(0,0,1,25,t,{}));',
 f'<div class="abs t"><div class="l1">{L1}</div><div class="l2">بتشد الشعرة كده!</div></div><div class="abs p"><span>من البصلة اللي تحت الجلد</span></div>')
# D: جورنال أبيض وأسود + بينك واحد
O["D"] = page('''.c{background:#f4f1ea}.ht{position:absolute;inset:0;background-image:radial-gradient(#2a2622 1.2px,transparent 1.6px);background-size:7px 7px;opacity:.13}
.hd{position:absolute;top:14px;left:14px;right:14px;border-top:4px solid #111;border-bottom:1.5px solid #111;padding:4px 0;text-align:center;font:900 15px "Noto Sans Arabic";color:#111}
.t{top:62px}.l1{font:900 40px/1.1 "Noto Sans Arabic";color:#111}.l2{display:inline-block;margin-top:6px;background:#ff3d7f;color:#fff;padding:0 12px 6px;font:900 30px/1.3 "Noto Sans Arabic"}
.p{bottom:22px;font:700 15px "Noto Sans Arabic";color:#111;border-top:1.5px solid #111;margin:0 14px;padding-top:6px}''',
 '<div class="ht"></div><div class="hd">خبر عاجل · علوم البيت</div>',
 'return \'<rect x="40" y="215" width="280" height="330" fill="#fff" stroke="#111" stroke-width="3"/><rect x="40" y="215" width="280" height="330" fill="url(#hatch)"/>\'+SC(180,300,0.62,epil(0,0,1,0,t,{}))+\'<circle cx="180" cy="300" r="56" fill="none" stroke="#ff3d7f" stroke-width="5"/>\';',
 f'<div class="abs t"><div class="l1">{L1}</div><div class="l2">{L2}</div></div><div class="abs p">الإجابة: ٤٠ ملقاط بيلفوا… وحاجة فرعونية</div>')
# D2: الجورنال بألوان السكتش الكريمي (الاختيار النهائي لاستايل ٤)
O["D2"] = page('''.c{background:#ede4cf}.c:before{content:"";position:absolute;inset:0;background-image:linear-gradient(#ddd2ba 1px,transparent 1px),linear-gradient(90deg,#ddd2ba 1px,transparent 1px);background-size:20px 20px;opacity:.8}
.ht{position:absolute;inset:0;background-image:radial-gradient(#2a2622 1.1px,transparent 1.5px);background-size:7px 7px;opacity:.07}
.hd{position:absolute;top:14px;left:14px;right:14px;border-top:4px solid #2a2622;border-bottom:1.5px solid #2a2622;padding:4px 0;text-align:center;font:900 15px "Noto Sans Arabic";color:#2a2622}
.t{top:62px}.l1{font:900 40px/1.1 "Noto Sans Arabic";color:#2a2622}.l2{display:inline-block;margin-top:6px;background:#c4532c;color:#fff;padding:0 12px 6px;font:900 30px/1.3 "Noto Sans Arabic";border:2px solid #2a2622;box-shadow:4px 4px 0 #2a2622}
.p{bottom:22px;font:700 15px "Noto Sans Arabic";color:#2a2622;border-top:1.5px solid #2a2622;margin:0 14px;padding-top:6px}''',
 '<div class="ht"></div><div class="hd">خبر عاجل · علوم البيت</div>',
 'return \'<rect x="45" y="221" width="280" height="330" fill="#2a2622"/><rect x="40" y="215" width="280" height="330" fill="#f4efe0" stroke="#2a2622" stroke-width="3"/><rect x="40" y="215" width="280" height="330" fill="url(#hatch)"/>\'+SC(180,300,0.62,epil(0,0,1,0,t,{}))+\'<circle cx="180" cy="300" r="56" fill="none" stroke="#c4532c" stroke-width="5"/>\';',
 f'<div class="abs t"><div class="l1">{L1}</div><div class="l2">{L2}</div></div><div class="abs p">الإجابة: ٤٠ ملقاط بيلفوا… وحاجة فرعونية</div>')
# ألوان بديلة لاستايل ٤ (نفس التقسيم): bg، grid، ink، accent، card، accText
def news(bg, grid, ink, acc, card, acct="#fff"):
    return page(f'''.c{{background:{bg}}}.c:before{{content:"";position:absolute;inset:0;background-image:linear-gradient({grid} 1px,transparent 1px),linear-gradient(90deg,{grid} 1px,transparent 1px);background-size:20px 20px;opacity:.8}}
.ht{{position:absolute;inset:0;background-image:radial-gradient({ink} 1.1px,transparent 1.5px);background-size:7px 7px;opacity:.07}}
.hd{{position:absolute;top:14px;left:14px;right:14px;border-top:4px solid {ink};border-bottom:1.5px solid {ink};padding:4px 0;text-align:center;font:900 15px "Noto Sans Arabic";color:{ink}}}
.t{{top:62px}}.l1{{font:900 40px/1.1 "Noto Sans Arabic";color:{ink}}}.l2{{display:inline-block;margin-top:6px;background:{acc};color:{acct};padding:0 12px 6px;font:900 30px/1.3 "Noto Sans Arabic";border:2px solid {ink};box-shadow:4px 4px 0 {ink}}}
.p{{bottom:22px;font:700 15px "Noto Sans Arabic";color:{ink};border-top:1.5px solid {ink};margin:0 14px;padding-top:6px}}''',
     '<div class="ht"></div><div class="hd">خبر عاجل · علوم البيت</div>',
     f'return \'<rect x="45" y="221" width="280" height="330" fill="{ink}"/><rect x="40" y="215" width="280" height="330" fill="{card}" stroke="{ink}" stroke-width="3"/><rect x="40" y="215" width="280" height="330" fill="url(#hatch)"/>\'+SC(180,300,0.62,epil(0,0,1,0,t,{{}}))+\'<circle cx="180" cy="300" r="56" fill="none" stroke="{acc}" stroke-width="5"/>\';',
     f'<div class="abs t"><div class="l1">{L1}</div><div class="l2">{L2}</div></div><div class="abs p">الإجابة: ٤٠ ملقاط بيلفوا… وحاجة فرعونية</div>')
O["N1"] = news("#1f2a44", "#2b3a5c", "#f4ead2", "#ffd23a", "#f4efe0", "#1f2a44")
O["N2"] = news("#dcefe6", "#c3e0d3", "#1f4d45", "#e8604c", "#f7fbf8")
O["N3"] = news("#f6dce4", "#ecc6d2", "#3a2330", "#c2346a", "#fff6f8")
O["N4"] = news("#d8e7f4", "#c1d6ea", "#1d3557", "#f08a24", "#f6fafd")
O["N5"] = news("#e6e3c4", "#d6d2ab", "#3b3a1e", "#b8483e", "#f7f5e6")
O["N6"] = news("#232227", "#2f2e34", "#f4efe0", "#ff5d8f", "#f4efe0")
# N7: استايل ٤ بفكرة الصورة المرجع (خلفية غامقة، إضاءة دافية في النص، دايرة تكبير برتقالي، تاجات ملونة، بيل أبيض تحت) من غير نسخ
O["N7"] = page('''.c{background:radial-gradient(ellipse 70% 45% at 50% 52%,#3a3226 0%,#1d1c20 62%,#121216 100%)}
.hd{position:absolute;top:16px;left:18px;right:18px;border-top:3px solid #f4efe0;border-bottom:1px solid rgba(244,239,224,.5);padding:3px 0 5px;text-align:center;font:800 13px "Noto Sans Arabic";color:#f4efe0;opacity:.9}
.t{top:26px;left:16px;right:16px;padding:12px 6px 14px;border:2.5px solid #f4efe0;border-radius:14px;background:rgba(20,20,24,.75);box-shadow:5px 5px 0 #ff9a3c}.l1{font:900 36px/1.15 "Noto Sans Arabic";color:#fff;text-shadow:0 3px 0 #000}.l1 b{color:#ffc83a}.l2{margin-top:4px;font:800 17px/1.3 "Noto Sans Arabic";color:#ff9a3c}
.bt{bottom:70px;font:900 26px/1.2 "Noto Sans Arabic";color:#fff;text-shadow:0 3px 0 #000}.bt b{color:#ffc83a}
.p{bottom:22px}.p span{display:inline-block;background:#f4efe0;color:#1d1c20;border-radius:12px;padding:2px 18px 7px;font:800 16px "Noto Sans Arabic";box-shadow:0 4px 0 #000}
.tg{position:absolute;padding:1px 9px 5px;border-radius:7px;font:800 13px "Noto Sans Arabic";color:#fff;border:1.5px solid #111}''',
 '',
 'var M=pullScene();return \'<circle cx="190" cy="360" r="170" fill="url(#glowO)" opacity=".45"/>\'+SC(108,215,0.58,epil(0,0,1,-10,t,{}))+\'<path d="M150 230 L190 300" stroke="#ff9a3c" stroke-width="3" stroke-dasharray="5 4"/>\'+\'<circle cx="250" cy="395" r="96" fill="#f4efe0"/>\'+clipCirc(250,395,92,SC(250,395,0.44,\'<g transform="translate(-290 -670)">\'+M+\'</g>\'))+\'<circle cx="250" cy="395" r="96" fill="none" stroke="#ff9a3c" stroke-width="7"/><circle cx="250" cy="395" r="103" fill="none" stroke="#000" stroke-width="2" opacity=".6"/>\';',
 '<div class="abs t"><div class="l1">مكنة <b>إزالة الشعر</b></div><div class="l2">بتشد الشعرة من جذرها… مش بتقصها!</div></div>'
 '<div class="tg" style="top:478px;left:212px;background:#e8603c">البصيلة</div><div class="tg" style="top:282px;left:248px;background:#3d7fd0">ملقاط</div><div class="tg" style="top:452px;left:30px;background:#5a9a4a">٤٠ ملقاط</div>'
 '<div class="abs bt">إزاي <b>بتشتغل</b>؟</div><div class="abs p"><span>والشعرة ترجع بعد ٤ أسابيع!</span></div>')
# E: نيون
O["E"] = page('''.c{background:radial-gradient(circle at 50% 55%,#2a1030,#0b0710 70%)}
.t{top:50px}.l1{font:900 30px/1.3 "Noto Sans Arabic";color:#fff;text-shadow:0 0 6px #5ff0ff,0 0 16px #5ff0ff}.l2{font:900 31px/1.25 "Noto Sans Arabic";color:#ffd6e8;text-shadow:0 0 6px #ff3d9a,0 0 18px #ff3d9a,0 0 30px #ff3d9a}
.p{bottom:46px}.p span{display:inline-block;border:2px solid #5ff0ff;color:#d8fbff;border-radius:30px;padding:3px 16px 8px;font:800 19px "Noto Sans Arabic";box-shadow:0 0 12px #5ff0ff,inset 0 0 10px #5ff0ff}''',
 '',
 'var dev=SC(180,290,0.62,epil(0,0,1,-10,t,{}));return \'<filter id="nf" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6"/></filter><g filter="url(#nf)" opacity=".9"><circle cx="180" cy="360" r="120" fill="none" stroke="#ff3d9a" stroke-width="10"/></g><circle cx="180" cy="360" r="120" fill="none" stroke="#ffd6e8" stroke-width="3"/>\'+dev+\'<g filter="url(#nf)"><circle cx="180" cy="290" r="40" fill="#5ff0ff" opacity=".35"/></g>\';',
 f'<div class="abs t"><div class="l1">{L1}</div><div class="l2">{L2}</div></div><div class="abs p"><span>{PILL}</span></div>')
# F: سبورة طباشير
O["F"] = page('''.c{background:radial-gradient(circle at 50% 40%,#3c5a48,#22362b);border:12px solid #8a5a32;box-sizing:border-box}
.t{top:34px}.l1{font:900 30px/1.3 "Noto Sans Arabic";color:#f4f1e6;opacity:.95}.l2{font:900 32px/1.25 "Noto Sans Arabic";color:#ffd86b}
.p{bottom:28px}.p span{font:800 22px "Noto Sans Arabic";color:#f7b0c8;border-bottom:3px dashed #f7b0c8}''',
 '',
 'var ch="#f4f1e6",y="#ffd86b",s="";var st=\' fill="none" stroke-linecap="round" stroke-linejoin="round" filter="url(#chalk)"\';s+=\'<filter id="chalk"><feTurbulence baseFrequency=".9" numOctaves="2" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="2.5"/></filter>\';' 
 's+=\'<path d="M30 420 H330" stroke="\'+ch+\'" stroke-width="3"\'+st+\'/><path d="M30 450 H330" stroke="\'+ch+\'" stroke-width="1.5" opacity=".6"\'+st+\'/>\';'
 'for(var i=0;i<5;i++){var x=60+i*60;s+=\'<path d="M\'+(x-7)+\' 420 V500 M\'+(x+7)+\' 420 V500" stroke="\'+ch+\'" stroke-width="2"\'+st+\'/><ellipse cx="\'+x+\'" cy="508" rx="11" ry="12" stroke="\'+ch+\'" stroke-width="2.4"\'+st+\'/>\';if(i!=2)s+=\'<path d="M\'+x+\' 504 V370" stroke="\'+ch+\'" stroke-width="3.5"\'+st+\'/>\';}'
 's+=\'<path d="M180 470 V300" stroke="\'+y+\'" stroke-width="3.5"\'+st+\'/><ellipse cx="180" cy="470" rx="5" ry="8" stroke="\'+y+\'" stroke-width="3"\'+st+\'/><path d="M206 470 V330 M196 344 L206 330 L216 344" stroke="#f7b0c8" stroke-width="4"\'+st+\'/>\';'
 's+=\'<circle cx="180" cy="235" r="70" stroke="\'+ch+\'" stroke-width="3"\'+st+\'/><circle cx="180" cy="235" r="26" stroke="\'+ch+\'" stroke-width="2.5"\'+st+\'/>\';for(var k=0;k<10;k++){var a=k*Math.PI/5;s+=\'<path d="M\'+(180+30*Math.cos(a))+\' \'+(235+30*Math.sin(a))+\' L\'+(180+66*Math.cos(a))+\' \'+(235+66*Math.sin(a))+\'" stroke="\'+ch+\'" stroke-width="2.4"\'+st+\'/>\';}'
 's+=\'<text x="290" y="250" style="font:800 18px Noto Sans Arabic;fill:\'+y+\'" text-anchor="middle">ملقاط</text><path d="M260 245 L240 240" stroke="\'+y+\'" stroke-width="2"\'+st+\'/>\';return s;',
 f'<div class="abs t"><div class="l1">{L1}</div><div class="l2">{L2}</div></div><div class="abs p"><span>بتشدها من الجذر!</span></div>')
# G: سكرابوك على ورق كرافت مع ستيكرز
O["G"] = page('''.c{background:#c9a173}.c:before{content:"";position:absolute;inset:0;background-image:radial-gradient(#8a6a44 1px,transparent 1.5px);background-size:9px 9px;opacity:.25}
.tape{position:absolute;background:rgba(245,236,200,.85);height:26px}
.t{top:46px}.l1{display:inline-block;background:#fffaf0;padding:2px 16px 8px;font:900 28px/1.3 "Noto Sans Arabic";color:#2a2622;transform:rotate(2deg);box-shadow:2px 3px 0 rgba(0,0,0,.25)}
.l2{display:inline-block;margin-top:10px;background:#2a2622;color:#ffd6e3;padding:2px 14px 8px;font:900 32px/1.3 "Noto Sans Arabic";transform:rotate(-2deg)}
.p{bottom:40px}.p span{display:inline-block;background:#ffd23a;padding:2px 14px 7px;font:800 19px "Noto Sans Arabic";color:#2a2622;transform:rotate(-3deg);box-shadow:2px 3px 0 rgba(0,0,0,.25)}''',
 '<div class="tape" style="top:42px;left:40px;width:70px;transform:rotate(-12deg)"></div><div class="tape" style="top:42px;right:40px;width:70px;transform:rotate(10deg)"></div>',
 'function stk(inner){return \'<g filter="url(#stk)">\'+inner+\'</g>\';}var s=\'<filter id="stk"><feMorphology in="SourceAlpha" operator="dilate" radius="5" result="d"/><feFlood flood-color="#fff"/><feComposite in2="d" operator="in" result="w"/><feOffset in="w" dx="2" dy="3" result="sh"/><feFlood flood-color="#000" flood-opacity=".25"/><feComposite in2="sh" operator="in" result="s2"/><feMerge><feMergeNode in="s2"/><feMergeNode in="w"/><feMergeNode in="SourceGraphic"/></feMerge></filter>\';'
 's+=stk(SC(180,280,0.56,epil(0,0,1,-12,t,{rollers:1})));s+=stk(SC(70,470,0.6,lemon(0,0,1)));s+=stk(G(290,470,0.6,cal2(0,0,"٤ أسابيع",1,28)));s+=stk(heart(300,250,1,"#e66b94"));s+=stk(SC(60,260,0.5,razor(0,0,1,30)))+crossMark(60,260,0.6,1);return s;',
 f'<div class="abs t"><div class="l1">{L1}</div><br><div class="l2">{L2}</div></div><div class="abs p"><span>{PILL}</span></div>')
# H: رقم عملاق ورا المكنة
O["H"] = page('''.c{background:linear-gradient(160deg,#6a3fc4,#e2558f)}.num{position:absolute;top:150px;left:0;right:0;text-align:center;font:900 300px/1 "Noto Sans Arabic";color:rgba(255,255,255,.16)}
.t{top:40px}.l1{font:900 30px/1.3 "Noto Sans Arabic";color:#fff}.l2{font:900 32px/1.3 "Noto Sans Arabic";color:#ffe25c}
.p{bottom:40px}.p span{display:inline-block;background:#fff;color:#6a3fc4;border-radius:12px;padding:3px 18px 8px;font:900 22px "Noto Sans Arabic";box-shadow:0 6px 0 #3d2378}''',
 '<div class="num">٤٠</div>',
 'return \'<ellipse cx="180" cy="560" rx="90" ry="14" fill="#000" opacity=".2"/>\'+SC(180,300,0.66,epil(0,0,1,0,t,{rollers:1}));',
 f'<div class="abs t"><div class="l1">{L1}</div><div class="l2">{L2}</div></div><div class="abs p"><span>٤٠ ملقاط في أسطوانة!</span></div>')
for k, v in O.items(): open(f"{D}/opt{k}.html", "w", encoding="utf-8").write(v)
print("ok", list(O))
