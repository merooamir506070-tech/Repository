// ══ رسومات «حشرة جوه الودن»: صرصار من فوق/الجنب، الودن من بره earOut()، قطاع الودن earSec()، الطبلة من قدام drumF()، الوش faceF() ══
var BUG = "#54321f", BUGD = "#331d11", BUGL = "#96643f", WAX = "#dfa437", WAXL = "#f6d480", WAXD = "#a8701c", CAN = "#e59a8c", CAND = "#c26a5e", CART = "#a9cbe0", OIL = "#f0c13c", SKD = "#dd9f7c";
function hatchAll(o) { return '<rect x="-900" y="-900" width="2440" height="2900" fill="url(#hatch)" opacity="' + (o || .25) + '"/>'; }
function leg2(a, b, c, w) { var d = "M" + a.map(f).join(" ") + " L" + b.map(f).join(" ") + " L" + c.map(f).join(" "); return P_(d, INK, w + 3.4) + P_(d, BUGD, w); }
// ── صرصار من الجنب: رجليه عند y=0، راسه ناحية +x، طوله ~150 ──
function bugS(x, y, s, t, o) {
  o = o || {}; var v = o.v == null ? 7 : o.v, g = "", i, st = o.stuck || 0;
  [[-26, -12], [6, -11], [40, -12]].forEach(function (q, k) { var p = Math.sin(t * v + k * 2.1 + 3) * 9; g += leg2([q[0] + 6, q[1]], [q[0] + 10 + p * 0.5 + (k - 1) * 14, -25], [q[0] + 14 + p + (k - 1) * 24, 0], 3.4); });
  if (o.fl) for (i = 0; i < 2; i++) { var a = -34 - 26 * i + 24 * Math.sin(t * 55 + i); g += '<g transform="translate(26 -34) rotate(' + f(-a) + ')" opacity="' + f(o.fl * 0.85) + '">' + shape("M0 0 C-30 -34 -100 -38 -124 -10 C-110 12 -40 14 0 0 Z", "#ecd3a6", false, 2.4) + P_("M-4 -2 C-40 -14 -80 -18 -112 -10 M-10 0 C-44 -2 -80 0 -108 0", "#a8794a", 2) + '</g>'; }
  g += P_("M-72 -16 l-18 -9 M-72 -13 l-19 2", INK, 3.4);
  g += shape("M-78 -14 C-62 -36 8 -44 42 -36 C54 -30 54 -14 44 -9 C8 -2 -52 -3 -78 -14 Z", "#3d2415", false, 3) + P_("M-60 -11 q3 5 2 7 M-40 -8 q3 4 2 6 M-20 -6 q3 3 2 5 M0 -5 q3 3 2 5", INK, 2);
  g += shape("M-88 -18 C-64 -40 6 -48 42 -37 C40 -26 20 -18 -10 -15 C-40 -12 -70 -12 -88 -18 Z", BUG, true, 3) + P_("M-74 -20 C-40 -32 0 -36 34 -32 M-60 -18 C-30 -24 0 -26 26 -25", BUGL, 2.4);
  g += shape("M26 -38 C40 -47 62 -40 66 -24 C66 -13 50 -8 36 -11 C28 -18 25 -28 26 -38 Z", BUGL, false, 3) + P_("M36 -38 C42 -30 42 -22 40 -14 M52 -38 C57 -30 58 -22 54 -13", "#1d1009", 4.6);
  g += E(68, -17, 11, 13, BUG, 3) + circle(72, -21, 4.2, "#1a1210", false, 1) + circle(73.4, -22.6, 1.4, "#fff", false, 0) + P_("M70 -5 q4 6 9 5", INK, 2.6);
  var w = Math.sin(t * 5) * 10, w2 = Math.sin(t * 4.2 + 1) * 10; g += P_("M74 -28 C92 " + f(-50 + w * 0.4) + " 116 " + f(-54 + w) + " 134 " + f(-42 + w), INK, 3) + P_("M77 -24 C98 " + f(-34 + w2 * 0.4) + " 122 " + f(-30 + w2) + " 138 " + f(-16 + w2), INK, 3);
  [[-34, -9], [-2, -8], [34, -10]].forEach(function (q, k) { var p = Math.sin(t * v + k * 2.1) * (st ? 4 : 10), n = k - 1, kn = [q[0] + n * 18 + p * 0.5 - 4, -24 - (k === 0 ? 2 : 0)], ft = [q[0] + n * 30 + p - 2, 0]; g += leg2(q, kn, ft, 5); g += P_("M" + f((kn[0] + ft[0]) / 2) + " " + f((kn[1] + ft[1]) / 2) + " l-6 1 M" + f(kn[0] * 0.3 + ft[0] * 0.7) + " " + f(kn[1] * 0.3 + ft[1] * 0.7) + " l-6 1", INK, 2); if (st) g += '<path d="M' + f(ft[0] - 13) + ' 5 Q' + f(ft[0] - 3) + ' ' + f(-22 * st) + ' ' + f(ft[0]) + ' ' + f(-20 * st) + ' Q' + f(ft[0] + 3) + ' ' + f(-22 * st) + ' ' + f(ft[0] + 13) + ' 5 Z" fill="' + WAX + '" stroke="' + WAXD + '" stroke-width="2"/>'; });
  return G(x, y, s, g, o.rot);
}
// ── صرصار من فوق: الراس ناحية +x ──
function bugT(x, y, s, rot, t, o) {
  o = o || {}; var g = "", v = o.v == null ? 16 : o.v, k;
  [-1, 1].forEach(function (z) { for (k = 0; k < 3; k++) { var p = Math.sin(t * v + k * 2.1 + (z > 0 ? 3.1 : 0)) * 9, n = k - 1, bx = 8 + n * 20; g += leg2([bx, z * 14], [bx + n * 16 + p * 0.5 + 4, z * 38], [bx + n * 34 + p - 4, z * (62 - Math.abs(n) * 6)], 4.4); } var w = Math.sin(t * 6 + z) * 9; g += P_("M66 " + z * 7 + " C88 " + f(z * 14 + w * 0.3) + " 112 " + f(z * 34 + w) + " 138 " + f(z * 30 + w), INK, 3); g += P_("M-74 " + z * 8 + " l-16 " + z * 9, INK, 4); });
  g += shape("M-82 0 C-80 -24 -20 -34 28 -26 C36 -14 36 14 28 26 C-20 34 -80 24 -82 0 Z", BUG, true, 3) + P_("M28 0 C-10 -4 -50 6 -80 2", INK, 2.6) + P_("M20 -16 C-14 -22 -44 -18 -66 -9 M20 14 C-14 20 -44 18 -64 10", BUGL, 2.4);
  g += E(62, 0, 14, 13, BUG, 3) + circle(66, -9, 4, "#1a1210", false, 0) + circle(66, 9, 4, "#1a1210", false, 0);
  g += shape("M22 -24 C44 -32 62 -16 60 0 C62 16 44 32 22 24 C16 10 16 -10 22 -24 Z", BUGL, false, 3) + P_("M28 -9 C36 -12 44 -11 52 -8 M28 9 C36 12 44 11 52 8", "#1d1009", 6);
  return G(x, y, s, g, rot);
}
function flyT(x, y, s, rot) { return G(x, y, s, P_("M-10 -12 l-14 -20 M4 -14 l2 -22 M14 -10 l16 -16 M-10 12 l-14 20 M4 14 l2 22 M14 10 l16 16", INK, 3.4) + E(-14, 0, 24, 15, "#4a5560", 2.8) + E(12, 0, 15, 14, "#6b7782", 2.8) + E(30, 0, 10, 13, "#b5402f", 2.6) + '<path d="M10 -6 C-10 -30 -50 -30 -54 -14 C-40 -4 -10 -2 10 -6 Z M10 6 C-10 30 -50 30 -54 14 C-40 4 -10 2 10 6 Z" fill="#dfeaf0" fill-opacity=".8" stroke="' + INK + '" stroke-width="2.2"/>', rot); }
function beetT(x, y, s, rot) { return G(x, y, s, P_("M-14 -20 l-10 -18 M4 -22 l0 -20 M18 -16 l12 -14 M-14 20 l-10 18 M4 22 l0 20 M18 16 l12 14 M40 -4 l14 -10 M40 4 l14 10", INK, 3.4) + E(34, 0, 12, 14, "#2f3b30", 2.8) + E(-4, 0, 34, 25, "#4e6b46", 3) + line(-38, 0, 28, 0, INK, 2.8) + E(-6, -13, 16, 4, "#8fae80", 0), rot); }

// ══ الودن من بره (الراس من الجنب، الوش ناحية الشمال). مركز الودن (0,0) والفتحة عند HX,HY ══
var HX = -34, HY = 34, EARP = "M-70 -44 C-104 -150 -66 -246 34 -250 C136 -250 172 -150 148 -48 C132 24 88 66 70 128 C54 186 14 222 -30 208 C-70 194 -76 142 -74 96 Z";
// o: over (اللي جوه التجويف ورا الزنمة)، hole توهج، blood، pus، red
function earOut(x, y, s, t, o) {
  o = o || {}; var g = "";
  g += shape("M-1200 -1100 H380 C420 -700 380 -420 300 -300 C286 -100 270 60 220 190 C200 300 220 420 250 520 C300 640 420 720 700 800 L700 1700 L-1200 1700 Z", SKINB, false, 3.6);
  g += '<path d="M250 520 C300 640 420 720 700 800 L700 1500 L300 1500 C250 1100 190 800 150 560 C130 440 150 330 206 226 C200 300 220 420 250 520 Z" fill="' + SKD + '" opacity=".5"/>' + P_("M-1000 760 C-500 700 -200 560 -90 330", "#b9775a", 5) + '<path d="M-1000 760 C-500 700 -200 560 -90 330 C-60 560 -40 900 -60 1500 L-1000 1500 Z" fill="' + SKD + '" opacity=".45"/>';
  // الشعر
  var H = "M-1200 -1200 H700 C560 -700 470 -420 400 -200 C360 -40 330 90 268 210 C240 250 214 250 206 226 C200 150 214 40 190 -60 C214 -200 160 -300 40 -306 C-60 -306 -116 -230 -112 -110 C-108 -60 -104 0 -112 60 L-138 54 C-150 -30 -160 -120 -190 -190 C-260 -260 -400 -300 -520 -300 L-1200 -420 Z";
  g += shape(H, "#5a3b26", true, 3.6) + clipD(H, P_("M-420 -420 C-250 -420 -150 -380 -100 -330 M-380 -560 C-200 -560 -40 -470 40 -360 M-260 -700 C-60 -680 130 -560 200 -400 M-60 -800 C120 -740 260 -560 280 -340 M160 -800 C300 -660 360 -460 330 -220 M300 -300 C310 -140 280 20 240 160 M250 -260 C260 -120 240 40 220 150", "#80583a", 7) + P_("M-300 -470 C-140 -460 0 -400 70 -340 M60 -700 C220 -600 310 -440 306 -250 M270 -100 C264 0 246 90 226 190", "#3d2616", 6));
  // الصوان
  g += '<path d="' + EARP + '" fill="#8a5a42" opacity=".35" transform="translate(12 12)"/>' + shape(EARP, SKINB, false, 4);
  g += clipD(EARP, '<path d="M-60 -60 C-84 -150 -50 -214 32 -216 C112 -216 138 -140 116 -52 C100 10 62 48 44 104 C30 60 60 0 72 -50 C86 -120 60 -166 16 -160 C-30 -154 -40 -100 -30 -60 Z" fill="' + SKD + '"/><path d="M-70 60 C-60 100 -40 130 0 130 C40 120 52 90 60 70 L80 110 L30 230 L-90 220 Z" fill="#f6cfb2" opacity=".7"/>');
  g += P_("M-58 -46 C-86 -146 -50 -216 32 -218 C116 -218 140 -138 116 -50 C102 2 72 36 56 80", "#9c5f45", 5) + P_("M-20 -124 C10 -150 52 -134 50 -84 C48 -40 34 -10 30 20 M46 -112 C64 -124 78 -112 80 -92", "#b9775a", 5);
  // التجويف
  var CO = "M-52 -30 C-10 -66 40 -40 36 6 C34 50 20 84 -14 92 C-50 98 -66 70 -64 34 Z"; g += shape(CO, "#cf8a6a", true, 3) + clipD(CO, E(HX, HY, 40, 46, "#a85c4a", 0, ' opacity=".7"') + E(HX, HY, 27, 34, "#4a171b", 3) + E(HX - 4, HY + 2, 15, 22, "#1f080a", 0));
  if (o.pus) { var q = o.pus; g += P_("M-30 62 C-26 90 -10 100 -4 " + f(110 + 90 * q), INK, 19) + P_("M-30 62 C-26 90 -10 100 -4 " + f(110 + 90 * q), "#e6dc8e", 14); }
  if (o.blood) { var b = o.blood; g += P_("M-40 62 C-44 100 -34 130 -36 " + f(130 + 130 * b), INK, 18) + P_("M-40 62 C-44 100 -34 130 -36 " + f(130 + 130 * b), "#c9281f", 13) + dropS(-36, 160 + 130 * b, 0.6, "#c9281f"); }
  g += o.over || "";
  g += shape("M-78 -20 C-62 -16 -44 8 -46 30 C-48 54 -58 62 -80 66 Z", SKINB, false, 3.2) + '<rect x="-94" y="-18" width="18" height="84" fill="' + SKINB + '"/>' + P_("M-60 4 q8 14 6 30", SKD, 5);
  if (o.red) g += glowC(HX, HY, 130 + 8 * Math.sin(t * 6), "gR", o.red);
  return G(x, y, s, g, o.rot);
}
// صرصار داخل الفتحة: كل اللي عدّى الفتحة بيختفي
function bugIn(px, py, rot, s, t) { return clipD("M" + (HX - 2) + " -400 H600 V500 H" + (HX - 2) + " V72 C" + (HX - 26) + " 62 " + (HX - 26) + " 6 " + (HX - 2) + " -2 Z", bugT(px, py, s, rot, t)); }

// ══ قطاع الودن: القناة من x=150 (الفتحة) لـ x=500 (الطبلة) ══
function cc(p) { return [lerp(150, 498, p), 575 + 20 * Math.sin(p * 5.2 + 0.4)]; }
function hh(p) { return 80 - 26 * Math.exp(-Math.pow((p - 0.58) / 0.2, 2)) - 6 * p + 26 * Math.pow(clamp(1 - p * 5), 2); }
function flr(p) { return cc(p)[1] + hh(p); }
function rf(p) { return cc(p)[1] - hh(p); }
function edge(fn, a, b, dy) { var r = [], i, n = 24; for (i = 0; i <= n; i++) { var p = lerp(a, b, i / n); r.push([cc(p)[0], fn(p) + (dy || 0)]); } return r; }
var DTL = -14;  // ميل الطبلة
function canD(a, b) { return poly(edge(rf, a, b)) + " " + poly(edge(flr, b, a)).replace("M", "L") + " Z"; }
function onFloor(p, s, t, o) { o = o || {}; var a = Math.atan2(flr(p + 0.12) - flr(p - 0.12), 0.24 * 348) * 57.3, y = (flr(p + 0.12) + flr(p - 0.12)) / 2; return bugS(cc(p)[0], y - 1 + (o.dy || 0), s, t, Object.assign({}, o, { rot: a + (o.rot || 0) })); }
function lump(x, y, r, i) { var d = "", j, n = 9; for (j = 0; j < n; j++) { var A = j / n * 6.283, q = r * (0.86 + 0.26 * hash(i * 9 + j)); d += (j ? " L" : "M") + f(x + Math.cos(A) * q) + " " + f(y + Math.sin(A) * q * 0.8); } return '<path d="' + d + ' Z" fill="' + WAX + '" stroke="' + WAXD + '" stroke-width="3" stroke-linejoin="round"/>' + E(x - r * 0.25, y - r * 0.3, r * 0.34, r * 0.16, WAXL, 0); }
function drumS(t, o) {   // الطبلة من الجنب
  o = o || {}; var v = (o.vib || 0) * Math.sin(t * 60) * 7, x = 498, y0 = rf(1) - 6, y1 = flr(1) + 6, sk = 22, m = (y0 + y1) / 2;
  var d = "M" + (x + sk) + " " + f(y0) + " Q" + f(x + 24 + v) + " " + f(m) + " " + (x - sk) + " " + f(y1), S = P_(d, INK, 15) + P_(d, o.red ? mix("#dfd9ec", "#e4574a", o.red) : "#d9d3ea", 9.5) + P_("M" + (x + sk - 3) + " " + f(y0 + 12) + " Q" + f(x + 18 + v) + " " + f(m - 14) + " " + f(x + 6 + v * .7) + " " + f(m + 10), "#fff", 2.6);
  if (o.hole) S += P_("M" + f(x + 4 + v) + " " + f(m + 16) + " L" + f(x - 6 + v) + " " + f(m + 16 + 24 * o.hole), CAND, 13) + P_("M" + f(x + 4) + " " + f(m + 14) + " l-14 -8 M" + f(x - 6) + " " + f(m + 18 + 24 * o.hole) + " l-15 4", RED_, 5);
  return S;
}
// o: bug (HTML جوه القناة)، wax 0..1، push (كومة الشمع عند p)، red، drum{}, oil 0..1، dark، over، noear
function earSec(t, o) {
  o = o || {}; var S = "", i, L_ = 0;
  // أنسجة الراس
  var TIS = "M168 -900 L168 300 C160 360 176 420 160 " + f(rf(0) - 4) + " L160 " + f(flr(0) + 4) + " C176 760 190 820 230 900 C270 1000 280 1200 280 1900 L1540 1900 L1540 -900 Z";
  S += shape(TIS, "#f3cdb0", true, 4);
  S += shape("M196 -900 L196 330 C190 400 196 440 206 " + f(rf(0.16) - 26) + " L330 " + f(rf(0.5) - 26) + " C330 400 300 300 300 -900 Z", "#f3d27c", false, 3);
  for (i = 0; i < 70; i++) { var fx = 214 + (i % 4) * 26 + (i % 8 > 3 ? 12 : 0), fy = 40 + Math.floor(i / 4) * 27; if (fy < 440) S += circle(fx, fy, 13 + 4 * hash(i), "#fae7ad", false, 1.8); }
  S += shape("M300 -900 L300 300 C300 380 316 420 340 440 C362 420 366 340 366 -900 Z", "#cf5a50", true, 3) + P_("M322 -400 V390 M344 -400 V380", "#eb8f84", 5);
  // العضم
  var B1 = "M372 -900 C372 200 380 330 350 450 L344 " + f(rf(0.52) - 20) + " L" + f(530) + " " + f(rf(1) - 22) + " C560 470 600 450 640 440 L1540 380 L1540 -900 L470 -900 C470 100 480 250 560 300 C500 300 430 260 420 -900 Z";
  var B2 = "M330 " + f(flr(0.52) + 22) + " L490 " + f(flr(1) + 22) + " C520 720 560 760 640 780 L700 960 C600 940 480 900 400 860 C350 830 320 760 330 " + f(flr(0.52) + 22) + " Z", B0 = "M350 440 C400 400 480 380 560 370 L1540 330 L1540 460 L640 470 C600 470 560 480 530 " + f(rf(1) - 20) + " L340 " + f(rf(0.52) - 20) + " Z";
  S += shape("M376 -900 C376 200 384 330 350 440 C400 400 480 380 560 370 L1540 330 L1540 -900 Z", "#efc2b8", true, 3) + P_("M430 340 q30 -50 80 -20 q40 24 70 -14 M420 250 q40 -50 90 -14 q40 26 80 -20 M430 150 q40 -40 84 -8 q40 24 84 -14", "#c5877b", 5);
  S += shape(B0, "#f3e7c8", false, 3.4) + shape(B2, "#f3e7c8", false, 3.4);
  for (i = 0; i < 46; i++) { var bx = 366 + 340 * hash(i * 7 + 2), by = 400 + (bx - 372) * -0.06 + 66 * hash(i * 3 + 1); if (by < rf(clamp((bx - 150) / 348)) - 32 && bx < 720) S += E(bx, by, 7 + 5 * hash(i), 5 + 3 * hash(i + 4), "#d9bd8b", 1.6); var cx_ = 350 + 250 * hash(i * 5 + 3), cy_ = 680 + 190 * hash(i * 11 + 6); if (cy_ > flr(1) + 40 + Math.max(0, (cx_ - 500) * .8) && cy_ < 740 + (cx_ - 350) * 0.7) S += E(cx_, cy_, 7 + 5 * hash(i + 9), 5 + 3 * hash(i), "#d9bd8b", 1.6); }
  // دهن تحت وغضروف
  S += shape("M190 " + f(flr(0.12) + 26) + " L318 " + f(flr(0.5) + 26) + " C310 780 330 830 370 860 C330 910 270 890 236 850 C206 800 186 740 190 " + f(flr(0.12) + 26) + " Z", "#f3d27c", false, 3); for (i = 0; i < 24; i++) { var gx = 216 + (i % 4) * 28 + (i % 8 > 3 ? 12 : 0), gy = flr(0.12) + 48 + Math.floor(i / 4) * 27; if (gy < 850) S += circle(gx, gy, 12 + 4 * hash(i + 3), "#fae7ad", false, 1.8); }
  [[rf, -1], [flr, 1]].forEach(function (q) { [[0.06, 0.2], [0.25, 0.42]].forEach(function (z) { var P = edge(q[0], z[0], z[1], q[1] * 25); S += P_(smooth(P), INK, 21) + P_(smooth(P), CART, 15) + P_(smooth(P.map(function (r) { return [r[0], r[1] - 3]; })), "#d9ebf4", 4); }); });
  // الأذن الوسطى والداخلية
  S += shape("M514 " + f(rf(1) - 14) + " C560 470 610 480 616 530 C622 580 600 620 590 660 C600 740 660 800 760 880 L740 920 C640 850 560 760 540 700 C520 690 490 680 480 " + f(flr(1) + 12) + " Z", "#b9544c", true, 3.2);
  S += P_("M650 500 C610 440 640 390 690 410 C730 430 720 490 672 510 M660 500 C690 430 760 420 770 470 C776 520 720 540 680 520 M650 510 C600 470 590 430 620 414", INK, 21) + P_("M650 500 C610 440 640 390 690 410 C730 430 720 490 672 510 M660 500 C690 430 760 420 770 470 C776 520 720 540 680 520 M650 510 C600 470 590 430 620 414", "#c3b1e0", 15);
  S += circle(680, 580, 62, "#d9cbee", true, 3.2) + P_("M626 570 C640 530 720 530 728 580 C730 626 660 636 654 594 C654 566 700 560 702 586 C700 604 680 606 678 592", "#7d68a8", 6) + P_("M740 570 C790 560 840 570 900 590", INK, 27) + P_("M740 570 C790 560 840 570 900 590", "#f0cf62", 21);
  var vb = (o.drum && o.drum.vib || 0) * Math.sin(t * 60) * 4; S += G(vb, 0, 1, P_("M516 588 L544 514 L566 510 M556 512 L580 560 L600 566", INK, 17) + P_("M516 588 L544 514 L566 510 M556 512 L580 560 L600 566", "#f8f2e0", 11) + circle(550, 510, 13, "#f8f2e0", false, 3) + E(608, 568, 7, 17, "#f8f2e0", 3));
  // الصوان
  if (!o.noear) { var PN = "M166 330 C160 236 60 200 6 270 C-46 340 -40 470 0 580 C24 650 24 740 56 800 C84 850 146 842 166 790 L168 " + f(flr(0) - 2) + " L152 " + f(rf(0)) + " Z"; S += shape(PN, SKINB, false, 4) + clipD(PN, '<path d="M150 330 C130 270 70 250 36 296 C0 350 10 460 40 560 C56 620 60 690 96 740 C116 770 140 790 176 792 L176 330 Z" fill="' + SKD + '"/><path d="M160 430 C110 420 74 470 74 560 C74 640 100 690 170 690 Z" fill="#c97f66"/><ellipse cx="164" cy="' + f(cc(0)[1]) + '" rx="58" ry="' + f(hh(0) + 4) + '" fill="' + CAND + '" opacity=".75"/><ellipse cx="164" cy="' + f(cc(0)[1] + 4) + '" rx="40" ry="' + f(hh(0) - 8) + '" fill="' + CAN + '"/>') + P_("M150 340 C130 272 72 250 36 296 C0 350 12 460 42 560 M150 420 C110 380 70 400 62 450 C56 500 60 540 74 580 M96 700 C80 660 72 620 74 580", "#9c5f45", 5) + P_("M60 770 q20 26 56 18", "#b9775a", 4); }
  // القناة
  var CD = canD(0.0, 1.06); S += '<path d="' + CD + '" fill="' + CAN + '"/>' + clipD(CD, '<path d="' + poly(edge(rf, -0.1, 1.1)) + " " + poly(edge(rf, 1.1, -0.1, 44)).replace("M", "L") + ' Z" fill="' + CAND + '" opacity=".75"/><path d="' + poly(edge(flr, -0.1, 1.1, -26)) + " " + poly(edge(flr, 1.1, -0.1, 4)).replace("M", "L") + ' Z" fill="#f4b9a9" opacity=".8"/>');
  var rd = o.red || 0; [rf, flr].forEach(function (fn) { var P = smooth(edge(fn, 0.0, 1.04)); S += P_(P, INK, 17) + P_(P, mix("#f6cdb0", "#e2463a", rd), 12); });
  if (rd) { var rp = o.redP == null ? 0.65 : o.redP; S += clipD(canD(-0.1, 1.1), glowC(cc(rp)[0], flr(rp), 120 + 10 * Math.sin(t * 7), "gR", rd)) + glowC(cc(rp)[0], flr(rp) + 10, 90, "gR", rd * 0.6); }
  // شعيرات عند الباب وشمع
  for (i = 0; i < 9; i++) { var hp = 0.03 + i * 0.036, w = Math.sin(t * 2 + i) * 2; S += P_("M" + f(cc(hp)[0]) + " " + f(rf(hp) + 6) + " q-6 10 " + f(-4 + w) + " 22", "#5a3a28", 3) + (i % 2 ? P_("M" + f(cc(hp)[0]) + " " + f(flr(hp) - 6) + " q-6 -9 " + f(-4 + w) + " -18", "#5a3a28", 3) : ""); }
  var wx = o.wax == null ? 0.35 : o.wax; for (i = 0; i < 15; i++) { var wp = 0.12 + i * 0.023, up = i % 2; if (o.push != null && !up && wp > 0.2) continue; S += lump(cc(wp)[0], up ? rf(wp) + 5 : flr(wp) - 5, (9 + 11 * hash(i + 2)) * (0.5 + wx), i); }
  S += drumS(t, o.drum);
  if (o.oil) S += clipD(canD(-0.05, 1.02), '<path d="' + canD(1.05 - 1.12 * o.oil, 1.06) + '" fill="' + OIL + '" opacity=".62"/>' + (function () { var q = 1.05 - 1.12 * o.oil, X = cc(q)[0]; return P_("M" + f(X + 3 * Math.sin(t * 4)) + " " + f(rf(q)) + " Q" + f(X + 8 * Math.sin(t * 5)) + " " + f(cc(q)[1]) + " " + f(X - 3 * Math.sin(t * 4)) + " " + f(flr(q)), "#fff0b0", 7); })() + [0, 1, 2, 3, 4, 5].map(function (j) { var q = wrap(t * 0.4 + j / 6, 0, 1), P = lerp(0.98, 1.05 - 1.12 * o.oil, q); return P > 0.99 ? "" : circle(cc(P)[0], cc(P)[1] + (hash(j) - 0.5) * hh(P) * 1.3, 5 + 5 * hash(j + 5), "#fff3c0", false, 1.6); }).join(""));
  S += o.bug || "";
  if (o.push != null) { var pp = o.push; for (i = 0; i < 22; i++) { var A = i * 2.4, Q = Math.sqrt(i / 22); S += lump(cc(pp)[0] + Math.cos(A) * Q * 40, cc(pp)[1] + Math.sin(A) * Q * hh(pp) * 0.86, 20 + 7 * hash(i + 3), i + 30); } }
  return S + (o.over || "");
}
function secBg() { return glowDefs() + bgCol("#dbe8e6") + hatchAll(.2); }
// عود قطن: الطرف عند (0,0) والعود ناحية -x
function swab(x, y, s, rot) { return G(x, y, s, R(-620, -8, 580, 16, "#6fa7d6", 3, 7) + R(-600, -4, 540, 4, "#b8d8ef", 0, 2) + shape("M-86 -12 C-70 -30 -20 -32 -4 -16 C8 -4 8 6 -4 16 C-20 32 -70 30 -86 12 Z", "#fdfcf6", true, 3.4) + P_("M-66 -12 q22 -8 44 0 M-60 6 q22 8 44 0 M-40 -2 q14 -4 28 0", "#cfcabb", 3), rot); }
// ══ الطبلة من قدام: نظرة المنظار ══  o: scratch, hole, leg, red
function drumF(x, y, r, t, o) {
  o = o || {}; var g = '<circle r="' + r + '" fill="#c9746a" stroke="' + INK + '" stroke-width="5"/>', i, q = r * 0.8;
  for (i = 0; i < 3; i++) g += '<circle r="' + f(r * (0.96 - i * 0.05)) + '" fill="none" stroke="#a95349" stroke-width="3" opacity=".6"/>';
  g += E(0, 0, q, q * 0.95, mix("#e6dfef", "#eb8a7c", o.red || 0), 4) + E(-q * 0.2, -q * 0.2, q * 0.6, q * 0.5, "#f7f3fb", 0, ' opacity=".6"') + '<ellipse rx="' + f(q * 0.94) + '" ry="' + f(q * 0.89) + '" fill="url(#hatch)" opacity=".6"/>';
  g += P_("M" + f(-q * 0.24) + " " + f(-q * 0.72) + " L" + f(q * 0.0) + " " + f(q * 0.06), INK, r * 0.12) + P_("M" + f(-q * 0.24) + " " + f(-q * 0.72) + " L" + f(q * 0.0) + " " + f(q * 0.06), "#efe2c4", r * 0.08);
  g += '<path d="M' + f(q * 0.05) + ' ' + f(q * 0.14) + ' L' + f(q * 0.56) + ' ' + f(q * 0.5) + ' L' + f(q * 0.36) + ' ' + f(q * 0.7) + ' Z" fill="#fff" opacity="' + f(0.7 + 0.2 * Math.sin(t * 3)) + '"/>';
  if (o.scratch) { var k = clamp(o.scratch); g += [0, 1, 2].map(function (j) { var X = -q * 0.62 + j * 26, Y = -q * 0.1 + j * 6; return P_("M" + f(X) + " " + f(Y) + " L" + f(X + 50 * k) + " " + f(Y + 100 * k), RED_, 8); }).join(""); }
  if (o.hole) g += glowC(q * 0.42, -q * 0.28, 70, "gR", o.hole) + G(q * 0.42, -q * 0.28, clamp(o.hole), shape("M-32 -8 L-12 -30 L14 -24 L34 -4 L22 24 L-6 32 L-28 16 Z", "#3a0f12", false, 5) + P_("M-32 -8 l-18 -6 M14 -24 l10 -18 M22 24 l14 14", RED_, 5));
  return G(x, y, 1, g + (o.over || ""));
}
// ══ الوش من قدام ══  who: man | doc.  o: eyes shut|open|wide|squint, mouth, tilt, sweat
var FC = { man: { hair: "#5a3b26", hl: "#80583a", top: "#d98a4a", topd: "#a9622b" }, doc: { hair: "#2b2523", hl: "#54483f", top: "#f7f5ee", topd: "#cfcabb" } };
function faceF(x, y, s, t, o) {
  o = o || {}; var w = o.who || "man", C = FC[w], g = "", h = "", md = o.mouth || "calm", ey = o.eyes || "open", bl = ey === "open" && wrap(t, 0, 3.3) < 0.12, z;
  if (!o.headOnly) {
    g += shape("M-60 180 C-120 236 -290 250 -330 410 L-350 1000 L350 1000 L330 410 C290 250 120 236 60 180 Z", C.top, true, 3.6);
    if (w === "doc") g += shape("M-70 200 L0 420 L70 200 C40 260 -40 260 -70 200 Z", "#6fa3b8", true, 3) + shape("M-78 192 L-150 250 L-60 440 L0 560 L0 420 Z", "#fff", false, 3.2) + shape("M78 192 L150 250 L60 440 L0 560 L0 420 Z", "#fff", false, 3.2) + line(0, 560, 0, 1000, INK, 3.4) + P_("M-110 236 C-130 420 -60 470 -70 560 M110 236 C130 400 90 430 96 500", INK, 13) + P_("M-110 236 C-130 420 -60 470 -70 560 M110 236 C130 400 90 430 96 500", "#4b6a86", 8) + circle(-70, 580, 24, "#c3ccd2", true, 3.4);
    else g += P_("M-90 220 C-50 300 50 300 90 220", INK, 15) + P_("M-90 220 C-50 300 50 300 90 220", C.topd, 10) + P_("M-210 420 C-200 560 -210 700 -200 900 M210 420 C200 560 210 700 200 900", C.topd, 5);
    g += shape("M-62 140 L-68 226 C-46 280 46 280 68 226 L62 140 Z", SKINB, false, 3.2) + '<path d="M-62 160 C-30 220 40 220 62 170 L66 214 C30 246 -40 246 -66 214 Z" fill="' + SKD + '" opacity=".8"/>';
  }
  for (z = -1; z < 2; z += 2) h += shape("M" + z * 138 + " -44 C" + z * 178 + " -76 " + z * 196 + " -20 " + z * 176 + " 26 C" + z * 166 + " 56 " + z * 144 + " 52 " + z * 138 + " 32 Z", SKINB, false, 3.4) + P_("M" + z * 150 + " -34 C" + z * 172 + " -46 " + z * 176 + " -10 " + z * 160 + " 20", "#b9775a", 4) + E(z * 150, 6, 7, 10, "#7a3a32", 0);
  h += shape("M0 -206 C100 -206 148 -130 146 -30 C144 60 122 124 76 168 C50 194 24 204 0 204 C-24 204 -50 194 -76 168 C-122 124 -144 60 -146 -30 C-148 -130 -100 -206 0 -206 Z", SKINB, false, 3.6) + '<path d="M146 -30 C144 60 122 124 76 168 C50 194 24 204 0 204 C70 170 108 90 112 -30 Z" fill="' + SKD + '" opacity=".5"/>';
  if (w === "man") { h += shape("M-150 -20 C-176 -150 -120 -262 10 -262 C130 -262 178 -150 150 -20 C140 -60 136 -96 118 -122 C70 -100 -20 -110 -70 -150 C-90 -120 -130 -100 -134 -66 C-140 -50 -146 -36 -150 -20 Z", C.hair, true, 3.6) + P_("M-70 -150 C-50 -210 10 -236 70 -226 M-60 -146 C0 -190 80 -190 122 -150 M-120 -110 C-120 -170 -100 -206 -60 -230", C.hl, 6) + '<path d="M-110 120 C-60 60 60 60 110 120 C90 170 50 200 0 202 C-50 200 -90 170 -110 120 Z" fill="#5a3b26" opacity=".13"/>'; }
  else { h += shape("M-150 -16 C-180 -170 -100 -258 0 -258 C100 -258 180 -170 150 -16 C138 -60 130 -110 90 -150 C30 -176 -30 -176 -90 -150 C-130 -110 -138 -60 -150 -16 Z", C.hair, true, 3.6) + P_("M-120 -130 C-90 -210 -30 -236 30 -232 M-60 -166 C-10 -200 60 -200 110 -140", C.hl, 6) + P_("M-146 -196 C-60 -240 60 -240 146 -196", INK, 17) + P_("M-146 -196 C-60 -240 60 -240 146 -196", "#c3ccd2", 11) + circle(0, -222, 36, "#dfe9ee", true, 3.6) + circle(0, -222, 9, INK, false, 0); }
  for (z = -1; z < 2; z += 2) {
    var X = z * 56, by = ey === "wide" ? -92 : ey === "squint" ? -56 : -78; h += P_("M" + (X - 32) + " " + f(by + (ey === "squint" ? (z < 0 ? -6 : 14) : 4)) + " Q" + X + " " + f(by - 14) + " " + (X + 32) + " " + f(by + (ey === "squint" ? (z < 0 ? 14 : -6) : 4)), C.hair, 13);
    if (ey === "shut" || bl) h += P_("M" + (X - 28) + " -26 Q" + X + " -8 " + (X + 28) + " -26", INK, 6) + P_("M" + (X - 14) + " -15 l-3 9 M" + X + " -12 v9 M" + (X + 14) + " -15 l3 9", INK, 3);
    else if (ey === "squint") h += P_("M" + (X - z * -26) + " -40 L" + (X - z * 22) + " -26 L" + (X - z * -26) + " -12", INK, 7);
    else { var R_ = ey === "wide" ? 27 : 19, lx = o.look || 0; h += E(X, -26, 29, R_, "#fff", 4) + circle(X + lx, -26, ey === "wide" ? 10 : 14, "#5d3b22", false, 2.4) + circle(X + lx, -26, ey === "wide" ? 5 : 7, "#140d0a", false, 0) + circle(X + lx + 4, -31, 3.4, "#fff", false, 0) + P_("M" + (X - 29) + " -28 Q" + X + " " + (-30 - R_ * 1.2) + " " + (X + 29) + " -28", INK, 5); }
  }
  if (w === "doc") h += R(-94, -58, 74, 62, "#dcebf2", 5, 20, ' fill-opacity=".25"') + R(20, -58, 74, 62, "#dcebf2", 5, 20, ' fill-opacity=".25"') + P_("M-20 -34 Q0 -44 20 -34", INK, 5);
  h += P_("M-6 -14 C-14 20 -26 40 -18 50 C-8 58 10 58 20 48", "#9c5f45", 5);
  h += md === "smile" ? P_("M-46 100 Q0 142 46 100", INK, 6) + P_("M-16 134 q16 6 32 0", "#c98a6a", 4) : md === "o" ? E(0, 118, 26, 32 + 3 * Math.sin(t * 9), "#6a1f22", 4.4) + E(0, 136, 15, 9, "#d9736c", 0) : md === "pain" ? shape("M-46 104 Q0 84 46 104 Q44 138 0 136 Q-44 138 -46 104 Z", "#fff", false, 4.6) + P_("M-44 118 H44 M-22 98 V134 M0 94 V136 M22 98 V134", INK, 3) : md === "sleep" ? E(0, 112, 14, 9 + 4 * Math.sin(t * 2), "#6a1f22", 4) : P_("M-34 110 Q0 122 34 110", INK, 6);
  if (o.sweat) h += dropS(-120, -80 + 14 * Math.sin(t * 3), 0.6, "#bfe0ef") + dropS(112, -118 + 14 * Math.sin(t * 3 + 1), 0.5, "#bfe0ef");
  h += o.over || "";
  return G(x, y, s, g + '<g transform="rotate(' + f(o.tilt || 0) + ' 0 170)">' + h + '</g>', o.rot);
}
// كف إيد على الودن (صوابع لفوق)
function palmE(x, y, s, rot, sl) { return G(x, y, s, shape("M-46 60 L-60 420 L70 420 L52 60 Z", sl || "#d98a4a", true, 3.6) + shape("M-46 70 C-58 20 -56 -20 -52 -80 C-50 -100 -26 -100 -26 -80 L-24 -20 L-20 -112 C-18 -134 8 -134 8 -110 L8 -20 L14 -104 C16 -124 40 -122 38 -100 L36 -10 L44 -66 C48 -84 68 -80 66 -60 C64 0 64 40 52 76 Z", SKINB, false, 3.6) + P_("M-24 -20 V10 M8 -20 V10 M36 -10 V16", "#b9775a", 4), rot); }
function bolt(x, y, s, rot) { return G(x, y, s, shape("M-8 -46 L22 -46 L6 -10 L28 -10 L-18 52 L-4 6 L-26 6 Z", "#f2c14e", false, 4), rot); }
function oilB(x, y, s, rot) { return G(x, y, s, shape("M-12 0 L-22 -64 L22 -64 L12 0 Z", "#f8f2e4", true, 3.4) + R(-46, -104, 92, 44, "#e98a9a", 3.4, 8) + shape("M-46 -104 C-92 -124 -98 -160 -98 -190 L-98 -330 Q-98 -356 -70 -356 H70 Q98 -356 98 -330 L98 -190 C98 -160 92 -124 46 -104 Z", "#fbeec0", false, 3.6) + '<path d="M-90 -250 H90 V-190 C90 -160 80 -130 44 -112 H-44 C-80 -130 -90 -160 -90 -190 Z" fill="' + OIL + '" opacity=".8"/>' + R(-66, -300, 132, 104, "#fff", 2.6, 10) + '' + T("زيت", 0, -258, 32, INK, 900) + T("أطفال", 0, -218, 32, INK, 900), rot); }
function waves(x, y, t, n, col, r0, a0, a1, k) { var s = "", i; for (i = 0; i < n; i++) { var p = wrap(t * 0.9 + i / n, 0, 1), r = r0 + p * r0 * 1.9; s += op((k == null ? 1 : k) * (1 - p), '<path d="M' + f(x + Math.cos(a0) * r) + ' ' + f(y + Math.sin(a0) * r) + ' A' + f(r) + ' ' + f(r) + ' 0 0 1 ' + f(x + Math.cos(a1) * r) + ' ' + f(y + Math.sin(a1) * r) + '" fill="none" stroke="' + col + '" stroke-width="8" stroke-linecap="round"/>'); } return s; }
