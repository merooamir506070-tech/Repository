// ══ رسومات «كدمة سحب الدم»: armB() دراع كامل بالإيد لفوق والكوع عند (0,0)، bru() كدمة، secB() قطاع الجلد والوريد المشترك، manN() راجل، ndl() إبرة، cot() قطنة ══
var SU = 400, FA = 520, VT = 690, VL = 724, VB = 930, HOX = 330, SKX = 428, NTX = 292, NTY = 808;
var BCOL = ["#d8342f", "#6d2a63", "#5f8f34", "#e3bf3a"], BCOD = ["#8a1a1c", "#3d1440", "#35591b", "#a17f18"], BCOL2 = ["#f58a7c", "#a05c9a", "#9cc76a", "#f8e48a"];
function cmix(A, c) { var i = Math.min(2, Math.floor(c)); return mix(A[i], A[i + 1], c - i); }
// كرة دم: c = 0 أحمر، 1 بنفسجي، 2 أخضر، 3 أصفر
function rb(x, y, r, rot, c, face) { c = clamp((c || 0) / 3) * 3; return G(x, y, r / 20, E(0, 0, 20, 14.5, cmix(BCOL, c), 2.8) + E(0, 1, 9, 5.4, cmix(BCOD, c), 0, ' opacity=".75"') + P_("M-13 -6 Q-6 -11 3 -11", cmix(BCOL2, c), 3) + (face ? circle(-7, -2, 5.4, "#fff", false, 1.6) + circle(7, -2, 5.4, "#fff", false, 1.6) + circle(-7 + face, -1, 2.6, INK, false, 0) + circle(7 + face, -1, 2.6, INK, false, 0) + P_("M-4 7 q4 3 8 0", INK, 2) : ""), face ? 0 : rot); }
// صفيحة دموية
function plt(x, y, s, t, i) { var P = [], k; for (k = 0; k < 12; k++) { var a = k / 12 * 6.283, r = (k % 2 ? 15 : 25) + 1.5 * Math.sin(t * 5 + k + i); P.push([Math.cos(a) * r, Math.sin(a) * r]); } return G(x, y, s, '<path d="' + closed(P) + '" fill="#f6e3b0" stroke="' + INK + '" stroke-width="3.2"/>' + circle(-6, -3, 5, "#fff", false, 1.6) + circle(6, -3, 5, "#fff", false, 1.6) + circle(-5, -2, 2.4, INK, false, 0) + circle(7, -2, 2.4, INK, false, 0) + P_("M-4 6 q4 4 8 0", INK, 2)); }
// إبرة: السن عند (0,0) والجسم على +x. fill 0..1 دم جواها
function ndl(x, y, rot, fill, t, s) {
  var g = shape("M0 0 L74 -17 L1100 -17 V17 L34 17 Z", "#c9d2d7", false, 3.8) + P_("M80 -9 H1090", "#f7fbfc", 5) + P_("M60 11 H1090", "#8b99a3", 4) + E(44, 2, 26, 7, "#4f5b63", 2);
  if (fill) { g += clipD("M30 -9 H1100 V10 H30 Z", '<rect x="30" y="-9" width="' + f(1070 * fill) + '" height="19" fill="#b3232a"/>'); for (var i = 0; i < 13; i++) { var q = wrap((t || 0) * 0.6 + i / 13, 0, 1) * 1050; if (q < 1070 * fill) g += E(40 + q, 0, 11, 7, "#ef6a5e", 1.8); } }
  return G(x, y, s || 1, g, rot);
}
// قطنة
function cot(x, y, s, sq, bl) { var P = [], k; for (k = 0; k < 14; k++) { var a = k / 14 * 6.283, r = k % 2 ? 78 : 88; P.push([Math.cos(a) * r * (1 + 0.28 * (sq || 0)), Math.sin(a) * r * (0.78 - 0.34 * (sq || 0))]); } return G(x, y, s, '<path d="' + closed(P) + '" fill="#fffdf7" stroke="' + INK + '" stroke-width="4"/>' + (bl ? E(0, 8, 30 * bl, 20 * bl, "#d8342f", 0, ' opacity=".8"') : "") + P_("M-44 -18 q20 -18 40 -2 M6 -26 q22 -10 36 8 M-30 18 q16 14 36 4 M22 18 q16 6 26 -6", "#c9cfd2", 4)); }
// كدمة: k حجم، c لون (1..3)، a شفافية
function bru(x, y, s, k, c, a) {
  if (k <= 0 || a <= 0) return ""; var g = "", A = [cmix(BCOL2, c), cmix(BCOL, c), cmix(BCOD, c)];
  [[108, 0.45, 1], [80, 0.62, 3], [50, 0.72, 7]].forEach(function (L_, j) { var P = [], i; for (i = 0; i < 13; i++) { var w = i / 13 * 6.283, r = L_[0] * k * (0.78 + 0.42 * hash(i * 3 + L_[2])); P.push([Math.cos(w) * r * 0.84 + j * 5, Math.sin(w) * r * 1.14]); } g += '<path d="' + closed(P) + '" fill="' + A[j] + '" opacity="' + L_[1] + '" filter="url(#bS)"/>'; });
  for (var i = 0; i < 16; i++) { var w = i * 2.4, r = (40 + 74 * hash(i + 3)) * k; g += circle(Math.cos(w) * r * 0.8, Math.sin(w) * r * 1.1, 2 + 4 * hash(i + 8), A[1], false, 0).replace("/>", ' opacity=".6"/>'); }
  return G(x, y, s, '<defs><filter id="bS" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="7"/></filter></defs><g opacity="' + f(a == null ? 1 : a) + '">' + g + '</g>');
}
// دراع كامل والإيد لفوق. o: k كدمة, c لونها, ba شفافيتها, dot نقطة الإبرة, in إضافات فوق الجلد
var ARMD = "M-58 -500 C-74 -380 -112 -270 -112 -150 C-112 -70 -96 -40 -98 20 C-102 120 -122 220 -124 420 L-124 900 H124 L124 420 C122 220 106 120 100 20 C100 -40 116 -80 112 -170 C108 -280 72 -380 58 -500 Z";
function armB(x, y, s, rot, t, o) {
  o = o || {}; var g = handO(0, -628, 0.62, t, {}), sl = o.sleeve || 260, ven = "M-16 -470 C-40 -330 30 -210 6 -60 C-4 0 -30 60 -24 320 M6 -60 C40 -120 58 -230 46 -330 M4 -50 C-34 -110 -62 -170 -58 -260";
  g += '<path d="' + ARMD + '" fill="' + SK1 + '"/>' + clipD(ARMD, '<path d="M60 -520 C66 -380 74 -280 72 -150 C64 -60 60 0 66 60 C74 180 84 300 84 900 H200 V-520 Z" fill="' + SK2 + '" opacity=".5"/>' + P_(ven, "#8fa0a8", 9, ' opacity=".55"') + P_("M-84 26 C-40 44 30 42 82 20 M-62 8 C-30 18 20 18 58 4", SK3, 4.4) + bru(o.bx || 0, o.by || 0, o.bs || 1, o.k || 0, o.c == null ? 1 : o.c, o.ba == null ? 1 : o.ba) + (o.in || "")) + P_("M-58 -500 C-74 -380 -112 -270 -112 -150 C-112 -70 -96 -40 -98 20 C-102 120 -122 220 -124 420 M124 420 C122 220 106 120 100 20 C100 -40 116 -80 112 -170 C108 -280 72 -380 58 -500", INK, 4.4);
  if (o.dot) g += circle(0, 0, 5, "#a51f22", false, 2);
  g += shape("M-140 " + sl + " C-60 " + (sl + 22) + " 60 " + (sl + 22) + " 140 " + sl + " L160 1100 H-160 Z", POLO, true, 4.4) + P_("M-138 " + (sl + 16) + " C-60 " + (sl + 38) + " 60 " + (sl + 38) + " 138 " + (sl + 16), "#f4e7cf", 12);
  return G(x, y, s, g + (o.top || ""), rot);
}
// ══ قطاع الجلد والوريد ══ o: press, hole 0..1, ch قناة الإبرة, leak 0..1, c لون الدم المتسرب, jet, plug 0..1, eat 0..1, eyes, calm(سرعة), over, mid
function dipB(o, x, y) { var p = o.press || 0; return p ? 30 * p * Math.exp(-Math.pow((x - (o.px || 370)) / 120, 2)) * clamp(1 - (y - SU) / 460) : 0; }
var LK = (function () { var A = [], i; for (i = 0; i < 300 && A.length < 120; i++) { var x = 30 + hash(i * 2 + 1) * 590, y = 544 + hash(i * 5 + 3) * 126, d = Math.hypot((x - HOX) * 0.9, (y - 690) * 0.8) / 330; if (Math.pow((x - 330) / 300, 2) + Math.pow((y - 640) / 105, 2) < 1) A.push([x, y, d, i]); } return A.sort(function (a, b) { return a[2] - b[2]; }); })();
function secB(t, o) {
  o = o || {}; var s = defsN() + bgCol("#d3e6ee") + '<rect x="-900" y="-900" width="2440" height="2900" fill="url(#hatch)" opacity=".2"/>' + (o.back || ""), i, j, x, g = "";
  var ln_ = function (y, a, w) { var P = []; for (x = -260; x <= 900; x += 20) P.push([x, y + a * Math.sin(x / w) + dipB(o, x, y)]); return poly(P); };
  var top = ln_(SU, 4, 31), fill = function (d, c, sw) { return '<path d="' + d + ' V1900 H-260 Z" fill="' + c + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 3.4 : sw) + '"/>'; };
  g += fill(top, "#f5cfae", 4.4) + fill(ln_(SU + 30, 7, 15), "#f0a892") + fill(ln_(FA, 9, 44), "#f0cd78");
  for (i = 0; i < 26; i++) { x = -240 + i * 46 + 10 * hash(i); var yy = SU + 54 + (i % 3) * 22; g += P_("M" + f(x) + " " + f(yy + dipB(o, x, yy)) + " q12 -8 26 0", i % 2 ? "#d27f6c" : "#f8c9b8", 4); }
  for (j = 0; j < 3; j++) for (i = 0; i < 17; i++) { x = -240 + i * 70 + (j % 2) * 35; yy = FA + 40 + j * 54 + dipB(o, x, FA + 40 + j * 54); g += circle(x, yy, 35, j % 2 ? "#f4d88e" : "#f9e3a8", false, 2.8) + E(x - 11, yy - 13, 10, 6, "#fff6d6", 0); }
  // شعر
  // قناة الإبرة
  if (o.ch) g += op(o.ch, '<path d="M' + (SKX - 9) + ' ' + (SU - 6) + ' L' + (HOX - 8) + ' ' + VT + ' L' + (HOX + 10) + ' ' + VT + ' L' + (SKX + 11) + ' ' + (SU - 6) + ' Z" fill="#9b2a2a" opacity=".65"/>');
  // الدم المتسرب
  var lk = o.leak || 0, c = o.c || 0, rest = "", eat = o.eat || 0;
  if (lk > 0) { var tk = clamp(lk * 1.3); g += '<ellipse cx="330" cy="' + f(lerp(690, 618, tk)) + '" rx="' + f(330 * tk) + '" ry="' + f(92 * tk) + '" fill="' + cmix(BCOD, clamp(c / 3) * 3) + '" opacity="' + f(0.62 * (1 - eat * 0.8)) + '"/>';
    LK.forEach(function (q, k) { var p = clamp((lk * 1.5 - q[2] * 1.2) * 3.5), e = eat > 0 ? clamp(1 - clamp(eat * 1.5 - hash(q[3] + 77) * 0.6)) : 1; if (p <= 0 || e <= 0) return; p = ease(p); rest += rb(lerp(HOX, q[0], p) + 2.5 * Math.sin(t * 2.2 + k), lerp(VT + 10, q[1], p) + 2.5 * Math.cos(t * 1.9 + k), 20 * e, q[3] * 53, clamp((c - Math.floor(c)) * 1.6 - hash(q[3] + 5) * 0.6) + Math.floor(c), o.eyes && k % 7 === 3 ? 2.5 * Math.sin(t * 2.4) : 0); }); }
  g += rest + (o.mid || "");
  // الوريد
  g += '<rect x="-260" y="' + VT + '" width="1160" height="' + (VB + 32 - VT) + '" fill="#b5272d"/><rect x="-260" y="' + VL + '" width="1160" height="70" fill="#8c171f" opacity=".7"/><rect x="-260" y="850" width="1160" height="40" fill="#e0574f" opacity=".45"/>';
  var sp = o.sp == null ? 120 : o.sp; for (i = 0; i < 40; i++) { x = wrap(hash(i) * 1160 + t * sp * (0.8 + 0.5 * hash(i + 60)), -250, 890); yy = VL + 30 + hash(i + 20) * 150 + 5 * Math.sin(t * 2 + i); g += rb(x, yy, 21 + 5 * hash(i + 9), i * 47 + t * 30, 0); }
  // الجدار
  var hw = 36 * (o.hole || 0), dW = dipB(o, HOX, VT), wl = function (x1, x2) { return R(x1, VT + dW * 0.8, x2 - x1, 34, "#ef9b93", 4, 12) + P_("M" + (x1 + 14) + " " + f(VT + 10 + dW * 0.8) + " H" + (x2 - 14), "#fbd0c8", 5); };
  g += hw > 1 ? wl(-280, HOX - hw) + wl(HOX + hw, 920) : wl(-280, 920);
  g += R(-280, VB, 1200, 34, "#ef9b93", 4, 12) + R(-280, VB + 34, 1200, 900, "#c9574f", 3.4) + [0, 1, 2, 3, 4].map(function (k) { return P_("M-260 " + (VB + 62 + k * 26) + " C0 " + (VB + 50 + k * 26) + " 300 " + (VB + 78 + k * 26) + " 900 " + (VB + 60 + k * 26), k % 2 ? "#a3443f" : "#e08a80", 5); }).join("");
  if (o.jet) for (i = 0; i < 9; i++) { var q = wrap(t * 0.85 + i / 9, 0, 1); g += rb(HOX + (q < 0.5 ? (1 - q * 2) * (i % 2 ? 60 : -60) : (q - 0.5) * (i % 3 - 1) * 130), lerp(820, 600, q), 21 * clamp(o.jet), i * 60 + t * 200, 0); }
  // سدة الصفايح
  if (o.plug) { for (i = 0; i < 15; i++) { var pa = i * 2.4, pr = 13 * Math.sqrt(i + 0.4), k2 = ease(clamp(o.plug * 1.9 - i * 0.06)), sx = i % 2 ? 760 : -130, sy = 800 + 90 * hash(i); g += plt(lerp(sx, HOX + Math.cos(pa) * pr * 1.25, k2), lerp(sy, VT + 20 + Math.sin(pa) * pr * 0.95, k2) + 1.5 * Math.sin(t * 4 + i), 1.05, t, i); } if (o.net) g += op(o.net, P_("M" + (HOX - 62) + " 692 L" + (HOX + 50) + " 738 M" + (HOX - 50) + " 742 L" + (HOX + 60) + " 690 M" + (HOX - 66) + " 716 L" + (HOX + 66) + " 714 M" + (HOX - 12) + " 664 L" + (HOX + 8) + " 764", "#fff", 5) ); }
  return s + g + [70, 130, 560, 620].map(function (h, k) { return P_("M" + h + " " + (SU + 2 + dipB(o, h, SU)) + " C" + (h + 4) + " " + (SU - 40) + " " + (h + 16) + " " + (SU - 66) + " " + (h + 32 + 4 * Math.sin(t * 2 + k)) + " " + (SU - 84), "#3b2a22", 6); }).join("") + (o.over || "");
}
var POLO = "#8c4257", POLOD = "#6a2c40", HRN = "#3a2619", HRL = "#6d4c35";
// ══ الراجل: شعر بني ناعم متسرّح على جنب، شنب ودقن خفيفة، بولو نبيتي ══ (جسم manK بشعر ولبس جداد)
function manN(x, y, s, t, o) {
  o = o || {}; o.polo = 1; return manK(x, y, s, t, o);
}
// دراع من الجنب: الكتف شمال والكوع عند (0,0). a = زاوية الساعد (0 مفرود .. -140 متني)
function bendA(x, y, s, a, t, cs) {
  var U = "M-620 -100 C-400 -110 -200 -92 -20 -74 C40 -66 74 -30 70 14 C64 62 20 86 -40 84 C-200 92 -400 110 -620 110 Z", F = "M-30 -60 C60 -86 160 -84 250 -62 C310 -46 360 -36 412 -34 L412 40 C340 46 260 64 160 76 C80 84 0 84 -36 72 C-60 30 -62 -40 -30 -60 Z", rt = '<g transform="rotate(' + f(a) + ' 6 6)">', bent = a < -60;
  var fist = shape("M396 -10 C420 -52 480 -54 506 -30 C526 0 514 44 482 52 C450 60 410 48 396 22 Z", SK1, false, 4.4) + P_("M462 -40 C440 -20 444 20 466 44 M482 -42 C466 -20 470 18 488 40", SK3, 4), sk = function (d) { return '<path d="' + d + '" fill="' + SK1 + '"/>'; };
  var g = P_(U, INK, 9) + rt + fist + P_(F, INK, 9) + '</g>' + sk(U) + clipD(U, '<path d="M-640 50 C-380 66 -180 42 40 46 L60 140 H-640 Z" fill="' + SK2 + '" opacity=".6"/>') + (bent ? cs || "" : "") + rt + sk(F) + clipD(F, '<path d="M-60 52 C80 60 240 44 420 20 V120 H-60 Z" fill="' + SK2 + '" opacity=".6"/>') + (bent ? P_("M60 -82 C130 -86 200 -74 250 -62 C310 -46 360 -36 412 -34", INK, 4.4) : P_("M-26 -44 C-14 -20 -14 10 -26 34 M-6 -50 C4 -24 4 4 -6 26", SK3, 4)) + '</g>';
  var sl = shape("M-640 -128 L-330 -116 C-312 -40 -312 50 -326 122 L-640 140 Z", POLO, true, 4.4) + P_("M-344 -112 C-328 -40 -328 50 -340 118", "#f4e7cf", 12);
  return G(x, y, s, g + sl + (bent ? "" : cs || ""));
}
// أنبوبة عينة واقفة
function tubB(x, y, s, l, rot, t) { return G(x, y, s, shape("M-40 -150 V120 C-40 176 40 176 40 120 V-150 Z", "#eef6f8", false, 4.4) + clipD("M-36 -150 V120 C-36 170 36 170 36 120 V-150 Z", '<rect x="-40" y="' + f(164 - 270 * l) + '" width="80" height="400" fill="#b3232a"/>' + E(0, 164 - 270 * l, 40, 7 + 2 * Math.sin((t || 0) * 5), "#e0574f", 0)) + R(-48, -192, 96, 52, "#8a5aa8", 4, 8) + R(-28, -60, 56, 90, "#fffdf6", 3, 4) + P_("M-18 -40 H18 M-18 -20 H18 M-18 0 H8", "#8b99a3", 4) + P_("M-26 -124 V100", "#fff", 5), rot); }
function labW(t) { return plainW("#cfdfe4") + R(-300, 640, 1300, 900, "#b9cdd3", 4) + [0, 1].map(function (i) { return R(36 + i * 420, 190, 150, 190, "#eef5f4", 4, 6) + P_("M" + (60 + i * 420) + " 230 h100 M" + (60 + i * 420) + " 262 h100 M" + (60 + i * 420) + " 294 h66", "#9fb5bd", 6); }).join(""); }
function homeW(t) { return plainW("#ead9bd") + R(390, 250, 190, 700, "#a8744a", 4.4, 6) + R(416, 290, 138, 230, "#bd8a5c", 3.4, 4) + R(416, 560, 138, 260, "#bd8a5c", 3.4, 4) + circle(412, 560, 11, "#e5c05a", false, 3) + R(-400, 930, 1500, 500, "#c79b6c", 4.4) + R(60, 260, 150, 120, "#f8f2e4", 4, 4) + P_("M70 370 L110 310 L140 346 L164 322 L200 370", OLIVE, 6); }
