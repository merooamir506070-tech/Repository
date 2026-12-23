// ══ الرسمة المشتركة: الرحم والبيبي (راسه لتحت) وجهازه الهضمي ══
var FLU = "#cfe7ee", MEC = "#4c5a2a", MECD = "#333d1c", WALL = "#d98f88", WALLD = "#b9655f", BSK = "#f0c0a0", BSKD = "#dfa283", GUT = "#eda99a", GRN = "#a3b264", BRN = "#a5834f";
function K(u, a, d) { return ease((u - a) / (d || 0.5)); }
function mix(a, b, k) { k = clamp(k); var r = "#"; for (var i = 1; i < 7; i += 2) { var v = Math.round(lerp(parseInt(a.substr(i, 2), 16), parseInt(b.substr(i, 2), 16), k)); r += (v < 16 ? "0" : "") + v.toString(16); } return r; }
function stk(d, col, w, ex) { return '<path d="' + d + '" stroke="' + col + '" stroke-width="' + f(w) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"' + (ex || "") + '/>'; }
function circD(cx, cy, r) { return "M" + f(cx - r) + " " + f(cy) + " A" + f(r) + " " + f(r) + " 0 1 0 " + f(cx + r) + " " + f(cy) + " A" + f(r) + " " + f(r) + " 0 1 0 " + f(cx - r) + " " + f(cy) + " Z"; }
function partP(P, p) { var o = []; for (var i = 0; i <= 40; i++) o.push(along(P, clamp(p) * i / 40)); return o; }
// عناصر بمقاس الشاشة فوق كاميرا مقرّبة (cx, cy, z)
function scr(c, inner) { return '<g transform="translate(' + f(c[0]) + ' ' + f(c[1]) + ') scale(' + (1 / c[2]).toFixed(4) + ') translate(-320 -522)">' + inner + '</g>'; }
function hold(c) { return function (u, d) { var k = ease(u / 1.1); return [lerp(320, c[0], k), lerp(540, c[1], k), lerp(1, c[2], k)]; }; }

// مسارات جوه جسم البيبي (إحداثيات البيبي: راسه لفوق ووشه لليمين)
var MOUTH = [101, -106];
var ESOB = [[101, -106], [74, -104], [46, -96], [16, -76], [-14, -40], [-18, -8], [-2, 18]];
var TRACH = [[60, -98], [44, -74], [34, -50]];
var BOWEL = [[42, 26], [60, 36], [54, 52], [14, 55], [-32, 52], [-52, 64], [-34, 76], [8, 74], [44, 74], [56, 86], [40, 97], [2, 95], [-34, 96], [-58, 106], [-54, 126], [-32, 136], [-26, 158]];
var STO = "M-12 6 C-28 34 -8 58 22 50 C40 46 52 34 48 20 C34 30 16 24 6 6 Z";
var LUNG = "M30 -54 C6 -58 -22 -26 -20 6 C-6 14 34 12 58 0 C62 -20 50 -48 30 -54 Z";
var BX0 = 300, BY0 = 552, BSC = 1.3;
function W(p) { return [BX0 + BSC * p[0], BY0 - BSC * p[1]]; }
function WP(P) { return P.map(W); }
// o: mec (0..1 امتلاء الأمعاء)، gutGlow، lungRed، lungG (عقي جوه الرئة)، open (بق مفتوح)، org (0 يخفي الأعضاء)، kid (كلية ومثانة)، stoF (مية في المعدة)، eye
function fetus(t, o) {
  o = o || {}; var s = "", org = o.org == null ? 1 : o.org, k = Math.sin(t * 1.7) * 5, h = Math.sin(t * 1.3 + 1) * 5, br = Math.sin(t * 2) * 1.2;
  // الدراع والرجل البعاد
  s += limb2([22, -46], [108, -34 + h * .5], [138, -92 + h], 30, 24, 19, BSKD) + circle(141, -99 + h, 12, BSKD, false, 2);
  s += limb2([30, 116], [150, 70 + k], [112, 158 + k * .5], 52, 42, 28, BSKD) + shape("M100 150 C120 146 132 152 130 166 C146 176 150 188 140 192 C122 194 104 186 98 172 Z", BSKD, false, 2);
  // الجسم
  var bd = "M44 -88 C46 -68 54 -54 62 -38 C" + f(78 + br) + " 0 " + f(90 + br) + " 40 82 84 C76 114 58 134 32 148 C10 166 -30 174 -58 152 C-104 130 -114 60 -106 10 C-100 -40 -78 -78 -40 -104 Z";
  s += shape(bd, BSK, false, 2.6) + '<path d="M-58 152 C-104 130 -114 60 -106 10 C-100 -40 -78 -78 -40 -104 C-62 -60 -84 -20 -84 40 C-84 90 -76 130 -58 152 Z" fill="' + BSKD + '" opacity=".55"/>';
  // الرجل القريبة
  s += limb2([26, 128], [134, 96 - k], [74, 176 - k * .5], 58, 46, 31, BSK);
  s += shape("M60 164 C78 158 92 164 90 178 C108 186 114 200 102 204 C84 208 62 198 56 184 Z", BSK, false, 2.2) + stk("M98 203 q2 -5 -2 -8 M91 205 q2 -5 -2 -8", INK, 1.2);
  // الراس
  s += shape("M-62 -150 C-68 -216 -12 -248 40 -238 C84 -230 104 -198 100 -168 C98 -158 96 -152 98 -147 C108 -141 117 -132 113 -126 C110 -121 104 -121 100 -119 C108 -115 109 -109 102 -107 L" + f(98) + " " + f(-105) + " L102 " + f(-103 + 5 * (o.open || 0)) + " C107 -100 106 -94 99 -91 C103 -82 96 -71 82 -69 C66 -67 54 -72 44 -80 C20 -74 -20 -84 -40 -100 C-56 -112 -62 -130 -62 -150 Z", BSK, false, 2.6);
  s += '<path d="M-62 -150 C-68 -216 -12 -248 40 -238 C-6 -230 -36 -200 -36 -156 C-36 -128 -24 -104 -8 -90 C-24 -92 -34 -96 -40 -100 C-56 -112 -62 -130 -62 -150 Z" fill="' + BSKD + '" opacity=".45"/>';
  for (var i = 0; i < 9; i++) s += stk("M" + f(-56 + i * 13) + " " + f(-186 - 48 * Math.sin((i + 1.6) / 11 * 3.14)) + " q8 -4 14 3", "#8a5f44", 1.8);
  s += stk("M4 -140 C-12 -156 -10 -178 8 -176 C24 -174 22 -154 12 -148 C10 -138 8 -134 4 -140 M4 -164 q8 -4 10 6", INK, 2);   // ودن
  s += (o.wide ? E(79, -156, 12, 10 + 3 * (o.shock || 0), "#fff", 2) + circle(84, -156, 6.5, "#4d8aa8", false, 1.2) + circle(85, -156, 3, INK, false, 0) + circle(83, -158, 1.6, "#fff", false, 0) : o.eye ? E(80, -158, 6, 7, INK, 0) : stk("M70 -156 q9 7 18 0", INK, 2.4)) + stk("M70 -174 q9 -5 19 0", "#8a5f44", 2.4) + E(76, -124, 10, 7, "#ee9d86", 0, ' opacity=".55"');
  if (o.open) s += E(99, -105, 6, 2 + 5 * o.open, "#7a2f2a", 1.4);
  if (o.xr) s = op(1 - .42 * o.xr, s);
  // الأعضاء
  if (org > 0) {
    var g = '<path d="' + bd + '" fill="#fbeadf" opacity="' + (o.xr ? .3 : .62) + '"/>', mec = o.mec || 0;
    g += stk(smooth([[-46, -100], [-78, -50], [-92, 10], [-88, 70], [-66, 128]]), "#cdbfae", 13) + stk(smooth([[-46, -100], [-78, -50], [-92, 10], [-88, 70], [-66, 128]]), BONE, 9, ' stroke-dasharray="7 5" stroke-linecap="butt"');
    g += shape(LUNG, o.lungRed ? mix("#f0b9b4", "#d8503f", o.lungRed) : "#f0b9b4", true, 2);
    g += tube(TRACH, 8, "#c9dfe6") + stk("M34 -50 L14 -26 M34 -50 L44 -22 M22 -36 L20 -10 M40 -34 L28 -12", INK, 4.6) + stk("M34 -50 L14 -26 M34 -50 L44 -22 M22 -36 L20 -10 M40 -34 L28 -12", "#c9dfe6", 2.4);
    if (o.lungG) [[36, -56], [28, -40], [18, -22], [42, -26], [30, -14]].forEach(function (q, i) { g += circle(q[0], q[1], 4.6 * pop(o.lungG * 3 - i * .4), MEC, false, 1); });
    g += tube(ESOB, 7, GUT);
    if (o.kid) g += shape("M-52 14 C-72 8 -80 30 -70 44 C-60 54 -44 46 -50 34 C-54 28 -46 20 -52 14 Z", "#b9584c", true, 2) + stk("M-50 32 C-30 60 20 90 60 104", INK, 5) + stk("M-50 32 C-30 60 20 90 60 104", "#f0d27a", 2.6);
    if (o.gutGlow) g += E(0, 80, 90, 74, "url(#glowO)", 0, ' opacity="' + f(o.gutGlow) + '"');
    g += tube(BOWEL, 15, GUT);
    g += shape(STO, GUT, false, 2.2) + (o.stoF ? '<path d="M-14 28 C-12 50 0 54 22 50 C36 46 46 38 47 28 Z" fill="' + (o.stoCol || "#8fc3d8") + '" opacity="' + f(o.stoF) + '"/>' : "");
    if (mec > 0.01) { var R0 = BOWEL.slice().reverse(), Q = partP(R0, mec * .94 + .02); if (o.mecOut == null) Q = Q.slice(1); g += stk(smooth(Q), MECD, 12) + stk(smooth(Q), MEC, 8.5) + stk(smooth(Q), "#8c9c52", 2, ' stroke-dasharray="5 13" opacity=".8"'); }
    if (o.kid) g += shape("M46 96 C46 82 76 82 76 96 C76 112 66 116 60 116 C52 116 46 108 46 96 Z", "#f0d27a", false, 2);
    s += op(org, g);
  }
  // الدراع القريب
  var arm = limb2([18, -50], [104, -12 - h * .5], [124, -76 - h], 32, 26, 20, BSK) + shape("M112 " + f(-78 - h) + " C110 " + f(-98 - h) + " 122 " + f(-106 - h) + " 132 " + f(-100 - h) + " C142 " + f(-94 - h) + " 140 " + f(-76 - h) + " 132 " + f(-72 - h) + " Z", BSK, false, 2) + stk("M122 " + f(-102 - h) + " v10 M129 " + f(-100 - h) + " v10", INK, 1.2);
  return s + op(1 - .42 * (o.xr || 0), arm);
}
var CAV = "M320 176 C500 176 604 360 596 560 C588 730 480 880 360 934 L280 934 C160 880 52 730 44 560 C36 360 140 176 320 176 Z";
var CORD = [[404, 490], [474, 520], [548, 500], [556, 420], [500, 380], [508, 318]];
function cordS(t, o) {
  var P = CORD.map(function (q, i) { return i && i < 5 ? [q[0] + 4 * Math.sin(t * 1.4 + i), q[1] + 4 * Math.cos(t * 1.2 + i)] : q; }), d = smooth(P), s = stk(d, INK, 23) + stk(d, "#cfd4e6", 19) + stk(d, "#b64a4a", 5, ' stroke-dasharray="15 12"') + stk(d, "#5d7fae", 5, ' stroke-dasharray="12 15" stroke-dashoffset="13"');
  if (o.o2 != null) for (var i = 0; i < 9; i++) if (i < o.o2 * 9) { var q = along(P.slice().reverse(), (t * .22 + i / 9) % 1); s += circle(q[0], q[1], 10, "#8fd0ea", false, 1.6) + T("O2", q[0], q[1] + 4, 11, INK, 900); }
  return s;
}
// قطاع الرحم كله. o.col لون المية، o.cloud سحابة عقي خارجة (0..1)، o.bits حبيبات عايمة، وباقي o بتاع fetus
function womb(t, o) {
  o = o || {}; var col = o.col || FLU, s = "", i;
  s += stk(CAV, INK, 62) + stk(CAV, WALL, 56) + stk(CAV, WALLD, 14, ' opacity=".35"');
  s += '<path d="M268 930 C258 980 262 1030 270 1070 L370 1070 C378 1030 382 980 372 930 Z" fill="' + WALL + '" stroke="' + INK + '" stroke-width="3"/>' + stk("M320 944 V1070", WALLD, 7);
  s += '<path d="' + CAV + '" fill="' + col + '" stroke="' + INK + '" stroke-width="2.6"/>';
  var inn = '<path d="' + CAV + '" fill="url(#hatch)" opacity=".25"/><ellipse cx="250" cy="420" rx="170" ry="220" fill="#fff" opacity=".22"/>';
  for (i = 0; i < 7; i++) inn += stk("M" + f(60 + hash(i) * 380 + 12 * Math.sin(t + i)) + " " + f(230 + i * 102) + " q20 -10 40 0 t40 0", "#fff", 3, ' opacity=".55"');
  var B = o.bits == null ? 16 : o.bits, bc = ["#f6ead2", "#e6c9a0", "#ffffff"];
  for (i = 0; i < B; i++) inn += circle(wrap(60 + hash(i + 2) * 520 + 16 * Math.sin(t * .6 + i), 50, 590), wrap(200 + hash(i + 31) * 700 + t * 7, 190, 920), 3 + hash(i) * 3, bc[i % 3], false, 1);
  s += clipD(CAV, inn);
  // المشيمة
  s += shape("M432 214 C520 254 566 330 580 420 C560 420 540 398 524 366 C500 320 464 280 424 262 C410 244 414 214 432 214 Z", "#a8434a", true, 2.8) + stk("M452 238 C500 270 540 320 560 380 M440 236 C460 262 500 290 530 350", "#7c2b33", 3, ' opacity=".6"');
  var bob = 5 * Math.sin(t * 1.1);
  if (o.cloud) { var an = W([-26, 160]), cl = ""; for (i = 0; i < 26; i++) { var p = clamp(o.cloud * 1.7 - i * .027), a = hash(i + 7) * 6.28, r = p * (60 + hash(i) * 330); cl += E(an[0] + Math.cos(a) * r + 6 * Math.sin(t + i), an[1] + bob + Math.abs(Math.sin(a)) * r * 1.5 - 20 * p, 10 + 26 * p, 8 + 20 * p, o.cloudCol || MEC, 0, ' opacity="' + f(.42 * p * (1.25 - p)) + '"'); } s += clipD(CAV, cl); }
  s += cordS(t, o);
  s += '<g transform="translate(' + BX0 + ' ' + f(BY0 + bob) + ') scale(' + BSC + ' ' + (-BSC) + ')">' + fetus(t, o) + '</g>';
  if (o.cloud) { var cf = "", an2 = W([-26, 160]); for (i = 0; i < 7; i++) cf += circle(an2[0] + 26 * Math.sin(i * 2 + t), an2[1] - 6 - i * 9 * clamp(o.cloud * 3), 6 + 3 * hash(i), MEC, false, 1.4); s += op(clamp(o.cloud * 4), cf); }
  return s;
}
// رحم مصغّر
function wombMini(x, y, s, t, o) { return G(x, y, s, G(-320, -560, 1, womb(t, o))); }
// بقعة عقي لامعة
function blob(x, y, s, t) { var w = Math.sin(t * 2) * 4; return G(x, y, s, shape("M-96 10 C-110 -34 -56 -40 -40 -62 C-14 -92 34 -82 48 -52 C74 -52 112 -28 " + f(98 + w) + " 12 C88 46 40 40 6 46 C-34 54 -84 46 -96 10 Z", MECD, false, 3) + '<path d="M-78 4 C-84 -20 -44 -28 -28 -48 C-10 -70 26 -66 36 -42 C62 -42 88 -22 78 2 C60 26 -50 32 -78 4 Z" fill="' + MEC + '"/>' + stk("M-30 -40 C-16 -58 10 -60 22 -48", "#c4cf94", 7, ' opacity=".8"') + stk("M-62 -8 q6 -12 18 -16", "#c4cf94", 5, ' opacity=".7"')); }
// مولود من قدام نايم على ضهره. o.mec بقعة في الحفاضة، o.cry، o.mask
function newborn(x, y, s, t, o) {
  o = o || {}; var a = Math.sin(t * 3) * 9, b = Math.sin(t * 2.6 + 1) * 8, g = "", c = o.pale ? mix(BSK, "#b9b7cc", o.pale) : BSK;
  g += limb2([-34, 78], [-78, 106 + a], [-52, 150 + a], 42, 34, 25, c) + E(-50, 162 + a, 13, 17, c, 2) + limb2([34, 78], [78, 106 + b], [52, 150 + b], 42, 34, 25, c) + E(50, 162 + b, 13, 17, c, 2);
  if (o.down) g += limb2([-46, -34], [-88, 6 + b], [-92, 54 + b], 30, 25, 20, c) + circle(-93, 64 + b, 14, c, false, 2) + limb2([46, -34], [88, 6 + a], [92, 54 + a], 30, 25, 20, c) + circle(93, 64 + a, 14, c, false, 2);
  else g += limb2([-46, -34], [-92, -46 + b], [-98, -96 + b], 30, 25, 20, c) + circle(-99, -106 + b, 14, c, false, 2) + limb2([46, -34], [92, -46 + a], [98, -96 + a], 30, 25, 20, c) + circle(99, -106 + a, 14, c, false, 2);
  g += shape("M-48 -54 C-66 -10 -66 50 -50 88 C-24 104 24 104 50 88 C66 50 66 -10 48 -54 Z", c, false, 2.6) + shape("M-60 44 C-20 56 20 56 60 44 C62 70 58 88 44 98 C20 122 -20 122 -44 98 C-58 88 -62 70 -60 44 Z", "#fbfaf4", true, 2.6) + R(-62, 44, 20, 18, "#9cc9dd", 1.6, 3) + R(42, 44, 20, 18, "#9cc9dd", 1.6, 3);
  if (o.mec) g += op(o.mec, E(0, 90, 26 * o.mec, 14 * o.mec, MEC, 1.6));
  g += circle(0, 26, 4, BSKD, false, 1.4);
  g += E(-62, -112, 10, 14, c, 2) + E(62, -112, 10, 14, c, 2) + shape("M0 -182 C48 -182 66 -146 62 -108 C60 -70 32 -50 0 -50 C-32 -50 -60 -70 -62 -108 C-66 -146 -48 -182 0 -182 Z", c, false, 2.6) + stk("M-22 -178 C-10 -164 4 -166 10 -176 M-4 -182 C2 -172 14 -170 22 -176", "#7a5236", 4);
  g += E(-38, -94, 11, 8, "#ee9d86", 0, ' opacity=".5"') + E(38, -94, 11, 8, "#ee9d86", 0, ' opacity=".5"');
  g += o.wake ? E(-24, -112, 5, 6.5, INK, 0) + E(24, -112, 5, 6.5, INK, 0) : stk("M-33 -112 q9 7 18 0 M15 -112 q9 7 18 0", INK, 2.6);
  g += stk("M-34 -128 q9 -5 17 0 M17 -128 q9 -5 17 0", "#7a5236", 2.4) + stk("M-4 -98 q4 4 8 0", INK, 2) + (o.cry ? E(0, -78, 12, 9, "#7a2f2a", 2) : stk("M-9 -82 q9 8 18 0", "#a8483e", 2.6));
  if (o.mask) g += shape("M-26 -104 C-10 -114 10 -114 26 -104 C32 -84 18 -66 0 -64 C-18 -66 -32 -84 -26 -104 Z", "#bfe3ea", false, 2.6).replace('fill="#bfe3ea"', 'fill="#bfe3ea" fill-opacity=".8"');
  return G(x, y, s, g);
}
