
// ══════════════ تكميم المعدة: مشهد لكل سطر (0 لـ24) ══════════════
// الرسمة المشتركة: جسم المريض من قدام وشفاف (abd). المعدة في مكانها الحقيقي: فوق شمال البطن (يمين الشاشة) تحت الضلوع والحجاب الحاجز.
// الكبد فوق يمين البطن (شمال الشاشة)، والطحال ورا المعدة على الجنب، والبنكرياس وراها، والقولون تحتها، والأمعاء الدقيقة في النص.
// المعدة مرسومة في "مساحة المعدة" وبتتحط في الجسم بـ W(): translate(SX SY) scale(SK).
var STO = "#e9a6a0", STOD = "#c97c76", STOL = "#f6c9c2", GREYP = "#c4bdb3", LIV = "#b9715a", SPL = "#9c5c78", GUT = "#efc9a8", FOOD = "#e8c27a", DYE = "#3f74c9", TIT = "#a9b0b8", BOUGC = "#bfe0ea", ESO = "#e3958e",
    LUNG = "#f4d6cf", COLON = "#e7b98f", PANC = "#ecc98a", GALL = "#8fae5a";
var STO_P = [[305, 342], [296, 400], [290, 470], [292, 545], [296, 600], [282, 652], [244, 690], [204, 702], [198, 742], [258, 772], [340, 778], [410, 750], [458, 684], [482, 596], [490, 505], [482, 420], [462, 350], [420, 300], [372, 290], [334, 308], [318, 330]];
var STO_D = smoothClosed(STO_P);
var CUT = [[338, 778], [334, 700], [335, 620], [338, 540], [340, 460], [343, 390], [348, 300]];
var LEFT_D = "M-300 240 L350 240 L" + CUT.slice().reverse().map(function (q) { return f(q[0]) + " " + f(q[1]); }).join(" L") + " L338 860 L-300 860 Z";
var RIGHT_D = "M350 240 L900 240 L900 860 L338 860 L" + CUT.map(function (q) { return f(q[0]) + " " + f(q[1]); }).join(" L") + " L350 240 Z";
var BOUG = [[320, 212], [318, 250], [312, 300], [308, 345], [304, 395], [304, 460], [306, 530], [310, 595], [294, 648], [258, 684], [214, 708]];
var FUNDUS = [430, 360];
// من مساحة المعدة للجسم
var SK = 0.62, SX = 158, SY = 197;
function W(q) { return [SX + SK * q[0], SY + SK * q[1]]; }
function Winv(q) { return [(q[0] - SX) / SK, (q[1] - SY) / SK]; }
var CUTW = CUT.map(W), FUNW = W(FUNDUS);
// الفتحات على البطن: [0] الكاميرا فوق السُرة، [1] و[2] و[3] أدوات، [4] الدبّاسة
var PORTS = [[318, 700], [190, 610], [262, 540], [462, 668], [498, 612]];
function sub(P, p) { var out = [P[0]], n = 40; for (var i = 1; i <= n; i++) { var k = i / n * clamp(p); out.push(along(P, k)); } return out; }
function clipStr(d, inner) { var id = "cs" + (++CLIPN); return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
// الجسم من قدام: كتاف، وصدر، ووسط أضيق، وحوض. inf = نفخ البطن من 0 لـ1
function torsoD(inf) {
  var g = 22 * clamp(inf), H = [[344, 214], [348, 248], [420, 262], [512, 276], [552, 302], [562, 344], [548, 390], [540, 470], [528 + g * 0.4, 560], [508 + g, 650], [512 + g, 750], [532 + g * 0.6, 850], [540, 950], [542, 1000]];
  H = H.map(function (q) { return q[1] >= 262 ? [320 + (q[0] - 320) * 0.93, q[1]] : q; });
  return smoothClosed(H.concat(mir2(H).reverse()));
}
function mir2(P) { return P.map(function (q) { return [640 - q[0], q[1]]; }); }
function headSleep(t) {
  var s = R(288, 192, 64, 62, SKINB, 2.2, 14), h = E(320, 156, 48, 56, SKINB, 2.4) + E(272, 160, 8, 14, SKINB, 2) + E(368, 160, 8, 14, SKINB, 2);
  h += '<path d="M272 150 C270 96 370 96 368 150 C358 124 340 114 320 114 C300 114 282 124 272 150 Z" fill="#3b2c24" stroke="' + INK + '" stroke-width="1.8"/>';
  h += '<path d="M297 160 q8 5 16 0 M327 160 q8 5 16 0" stroke="' + INK + '" stroke-width="2.4" fill="none" stroke-linecap="round"/>' + '<path d="M320 166 L316 180 L324 180" stroke="' + SKINS + '" stroke-width="2" fill="none"/>' + '<path d="M311 193 q9 4 18 0" stroke="' + INK + '" stroke-width="2" fill="none" stroke-linecap="round"/>';
  return s + '<g transform="' + HEADTF + '">' + h.replace(/E\(/g, 'E(') + '</g>';
}
var HEADTF = 'translate(320 205) scale(1.45) translate(-320 -205)';
function brainIn(k, glow) { if (k <= 0) return ""; return '<g transform="' + HEADTF + '">' + op(k, (glow ? '<ellipse cx="320" cy="132" rx="70" ry="54" fill="url(#glowO)" opacity="' + f(glow) + '"/>' : "") + '<g transform="translate(320 134) scale(.8) translate(-320 -134)"><path d="M276 146 C268 104 372 104 364 146 C362 160 278 160 276 146 Z" fill="#efb6ad" stroke="' + INK + '" stroke-width="1.8"/><path d="M286 136 q8 -10 16 0 q8 -11 16 0 q8 -10 16 0 q8 -11 16 0 M320 110 V156" stroke="#b9766e" stroke-width="1.8" fill="none"/></g>') + '</g>'; }
function stomachWhole(o) {
  var s = shape(STO_D, STO, false, 2.6);
  s += clipStr(STO_D, '<path d="M300 420 q20 30 0 60 q-20 30 0 60 M330 360 q30 40 10 90 q-20 50 10 100 q30 50 0 120 M380 330 q40 60 20 140 q-20 80 20 160 q20 50 -10 110 M430 340 q30 70 10 160 q-10 80 10 150 M250 720 q40 20 80 10" stroke="' + STOD + '" stroke-width="2.4" fill="none" opacity=".7"/>');
  return s;
}
function staples(P, p, t) {
  if (p <= 0) return ""; var Q = sub(P, p), d = poly(Q), s = "";
  s += '<path d="' + d + '" stroke="' + WOUND + '" stroke-width="3.4" fill="none" stroke-linecap="round"/>';
  [-8, -4, 4, 8].forEach(function (dx) { s += '<path d="' + poly(Q.map(function (q) { return [q[0] + dx, q[1]]; })) + '" stroke="' + TIT + '" stroke-width="2.4" fill="none" stroke-dasharray="5 4"/>'; });
  return s;
}
// المعدة بكل حالاتها (في مساحة المعدة، والدالة بتحطها في الجسم)
function stomach(t, o) {
  o = o || {}; var s = "", gone = ease(o.gone || 0), cut = clamp(o.cut || 0);
  s += tube([[206, 722], [172, 726], [146, 746], [140, 800], [160, 842]], 26, STOL);   // الإتناشر
  var whole = stomachWhole(o);
  if (o.fill) { var lv = 780 - 480 * clamp(o.fill); whole += clipStr(STO_D, '<rect x="150" y="' + f(lv + Math.sin(t * 3) * 4) + '" width="400" height="600" fill="' + FOOD + '" opacity=".85"/>' + dots(t, 200, lv + 20, 280, 760 - lv, 14, "#c9953f", 0.3)) + shape(STO_D, "none", false, 2.6); }
  var glow = o.fundusGlow ? '<ellipse cx="' + FUNDUS[0] + '" cy="' + FUNDUS[1] + '" rx="80" ry="60" fill="url(#glowO)" opacity="' + f(o.fundusGlow) + '"/>' : "";
  if (cut <= 0 && !o.split) return '<g transform="translate(' + SX + ' ' + SY + ') scale(' + SK + ')">' + s + whole + glow + '</g>';
  var left = clipStr(LEFT_D, whole), right = clipStr(RIGHT_D, whole);
  if (o.grey) right += op(o.grey, clipStr(RIGHT_D, shape(STO_D, GREYP, true, 2.6)));
  if (o.tint) right += op(o.tint, clipStr(RIGHT_D, shape(STO_D, ORANGE, false, 2.6).replace('fill="' + ORANGE + '"', 'fill="' + ORANGE + '" fill-opacity=".45"')));
  if (o.ghost != null) right = op(o.ghost, '<g opacity=".55">' + clipStr(RIGHT_D, '<path d="' + STO_D + '" fill="' + STOL + '" stroke="' + INK + '" stroke-width="2.2" stroke-dasharray="8 6"/>') + '</g>');
  if (o.dye) left += op(o.dye, clipStr(LEFT_D, clipStr(STO_D, '<rect x="150" y="' + f(780 - 500 * o.dye) + '" width="300" height="600" fill="' + DYE + '" opacity=".55"/>')));
  if (gone > 0) { var pp = Winv(PORTS[4]); right = '<g transform="translate(' + f(lerp(0, pp[0] - 420, gone)) + ' ' + f(lerp(0, pp[1] - 520, gone)) + ') translate(420 520) scale(' + f(lerp(1, 0.08, gone)) + ') translate(-420 -520)">' + right + '</g>'; }
  if (gone < 1 || o.ghost != null) s += right;
  s += left;
  if (o.sleeveLine !== false) s += clipStr(LEFT_D, shape(STO_D, "none", false, 2.6));
  s += staples(CUT, cut, t) + glow;
  return '<g transform="translate(' + SX + ' ' + SY + ') scale(' + SK + ')">' + s + '</g>';
}
// المريء من الزور لحد المعدة (بيعدّي من الحجاب الحاجز شمال النص شوية)
var ESO_W = [[320, 205], [320, 260], [324, 320], [334, 370], [W([308, 345])[0], W([308, 345])[1]]];
var BOUG_W = [[320, 190], [320, 250], [324, 320], [334, 370]].concat(BOUG.slice(3).map(W));
function bougie(p, t) { if (p <= 0) return ""; var Q = sub(BOUG_W, p), d = smooth(Q); return '<path d="' + d + '" stroke="' + INK + '" stroke-width="11" fill="none" stroke-linecap="round" opacity=".9"/><path d="' + d + '" stroke="' + BOUGC + '" stroke-width="7.5" fill="none" stroke-linecap="round"/>' + '<path d="' + d + '" stroke="#fff" stroke-width="1.6" fill="none" stroke-dasharray="3 8" opacity=".8"/>'; }
function port(x, y, k, closed) { k = pop(k); if (k <= 0) return ""; if (closed) return G(x, y, k, E(0, 0, 12, 5, SKINS, 1.6) + '<path d="M-9 -5 L9 5 M-9 5 L9 -5 M-4 -7 L4 7" stroke="' + INK + '" stroke-width="2"/>'); return G(x, y, k, E(0, 0, 15, 7.5, "#7b7f85", 2) + E(0, 0, 7.5, 3.8, "#2b2b2b", 1.4)); }
function rod(P, tip, col, w) { return line(P[0], P[1], tip[0], tip[1], INK, (w || 8) + 3.4) + line(P[0], P[1], tip[0], tip[1], col || "#9aa0a6", w || 8); }
function grasper(P, tip, t) { var a = Math.atan2(tip[1] - P[1], tip[0] - P[0]), o = 0.25 + 0.2 * Math.sin(t * 4), s = rod(P, tip); for (var sgn = -1; sgn <= 1; sgn += 2) { var b = a + sgn * o; s += line(tip[0], tip[1], tip[0] + Math.cos(b) * 18, tip[1] + Math.sin(b) * 18, INK, 4.5); } return s; }
function scope(P, tip, t) { var a = Math.atan2(tip[1] - P[1], tip[0] - P[0]); return '<path d="M' + f(tip[0]) + ' ' + f(tip[1]) + ' L' + f(tip[0] + Math.cos(a - 0.4) * 130) + ' ' + f(tip[1] + Math.sin(a - 0.4) * 130) + ' L' + f(tip[0] + Math.cos(a + 0.4) * 130) + ' ' + f(tip[1] + Math.sin(a + 0.4) * 130) + ' Z" fill="#fff3c8" opacity="' + f(0.35 + 0.1 * Math.sin(t * 5)) + '"/>' + rod(P, tip, "#4a4f55", 9) + circle(tip[0], tip[1], 5, "#fff3c8", false, 1.6); }
// الدبّاسة: جاية من فتحة [4]، وفكّينها على خط القص عند p
function stapler(p, open, t) {
  var q = along(CUTW, clamp(p)), P = PORTS[4], base = [q[0] + 3, q[1] + 28], s = rod(P, base, "#5f6670", 12);
  var o = clamp(open) * 8, top = [q[0], q[1] - 40];
  s += '<path d="M' + f(base[0] - 3 - o) + ' ' + f(base[1]) + ' L' + f(top[0] - 3 - o) + ' ' + f(top[1]) + '" stroke="' + INK + '" stroke-width="10" stroke-linecap="round"/><path d="M' + f(base[0] - 3 - o) + ' ' + f(base[1]) + ' L' + f(top[0] - 3 - o) + ' ' + f(top[1]) + '" stroke="#d7dade" stroke-width="6" stroke-linecap="round"/>';
  s += '<path d="M' + f(base[0] + 5 + o) + ' ' + f(base[1]) + ' L' + f(top[0] + 5 + o) + ' ' + f(top[1]) + '" stroke="' + INK + '" stroke-width="10" stroke-linecap="round"/><path d="M' + f(base[0] + 5 + o) + ' ' + f(base[1]) + ' L' + f(top[0] + 5 + o) + ' ' + f(top[1]) + '" stroke="#b9bcc0" stroke-width="6" stroke-linecap="round"/>';
  return s + R(P[0] - 18, P[1] + 8, 36, 50, "#4a4f55", 2.2, 7) + R(P[0] - 12, P[1] + 58, 24, 34, "#2f343a", 2, 5);
}
// الأحشاء ورا المعدة وحواليها
function viscera(t) {
  var s = "";
  // الرئتين فوق الحجاب
  s += '<path d="M300 268 C230 262 150 300 140 380 C136 420 150 440 190 432 C240 420 280 410 304 412 Z" fill="' + LUNG + '" stroke="' + INK + '" stroke-width="1.6" opacity=".55"/>';
  s += '<path d="M340 268 C410 262 490 300 500 380 C504 420 490 440 450 432 C400 420 360 410 336 412 Z" fill="' + LUNG + '" stroke="' + INK + '" stroke-width="1.6" opacity=".55"/>';
  s += '<path d="M318 330 C298 336 296 376 326 396 C350 380 360 340 338 330 Z" fill="' + BLOOD + '" stroke="' + INK + '" stroke-width="1.4" opacity=".45"/>';   // القلب
  // الأمعاء الدقيقة في النص
  s += '<path d="M196 740 C200 712 444 712 448 740 L452 900 C420 930 220 930 190 900 Z" fill="' + GUT + '" stroke="' + INK + '" stroke-width="1.8" opacity=".7"/>';
  s += '<path d="M210 760 q16 -16 32 0 t32 0 t32 0 t32 0 t32 0 t32 0 t32 0 M210 800 q16 16 32 0 t32 0 t32 0 t32 0 t32 0 t32 0 t32 0 M210 840 q16 -16 32 0 t32 0 t32 0 t32 0 t32 0 t32 0 t32 0 M216 880 q16 16 32 0 t32 0 t32 0 t32 0 t32 0 t32 0" stroke="#c99a7a" stroke-width="2" fill="none" opacity=".7"/>';
  // القولون: صاعد شمال الشاشة، مستعرض تحت المعدة، ونازل يمين الشاشة
  var CP = [[176, 930], [168, 820], [172, 712], [240, 690], [330, 700], [420, 684], [478, 668], [488, 760], [482, 930]];
  s += '<path d="' + smooth(CP) + '" stroke="' + INK + '" stroke-width="40" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".55"/><path d="' + smooth(CP) + '" stroke="' + COLON + '" stroke-width="35" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".85"/>';
  s += '<path d="' + smooth(CP) + '" stroke="#c99a6e" stroke-width="35" fill="none" stroke-dasharray="2 22" opacity=".8"/>';
  // البنكرياس ورا المعدة، والطحال على الجنب
  s += '<path d="M272 640 C320 620 420 600 488 560 C500 566 498 584 486 590 C430 620 340 660 286 664 C268 662 262 648 272 640 Z" fill="' + PANC + '" stroke="' + INK + '" stroke-width="1.6" opacity=".8"/>';
  s += '<ellipse cx="496" cy="468" rx="22" ry="48" fill="' + SPL + '" stroke="' + INK + '" stroke-width="1.8" opacity=".75" transform="rotate(18 496 468)"/>';
  // الكبد: فوق يمين البطن (شمال الشاشة) تحت الحجاب، وفصّه الشمال بيوصل لحد المعدة
  s += '<path d="M138 436 C200 398 270 404 320 418 C356 408 392 410 410 424 C392 452 352 476 318 492 C264 520 210 558 168 572 C140 560 124 500 138 436 Z" fill="' + LIV + '" stroke="' + INK + '" stroke-width="2" opacity=".8"/>';
  s += '<path d="M318 420 C312 450 300 470 290 500" stroke="#8e523f" stroke-width="2" fill="none" opacity=".8"/>';
  s += '<ellipse cx="246" cy="560" rx="14" ry="22" fill="' + GALL + '" stroke="' + INK + '" stroke-width="1.6" transform="rotate(-20 246 560)"/>';   // المرارة
  // الحجاب الحاجز
  s += '<path d="M134 444 Q220 380 320 410 Q420 380 506 444" stroke="#a0574a" stroke-width="3.4" fill="none" opacity=".7"/>';
  return s;
}
// الدراعين والرجلين (ورا الجسم) والشورت
function armP(sx) { var P = [[524, 336], [560, 590], [574, 830]]; return P.map(function (q) { return sx > 0 ? q : [640 - q[0], q[1]]; }); }
function limbs(t) {
  var s = "", sw = Math.sin(t * 1.2) * 2;
  [1, -1].forEach(function (sx) {
    var A = armP(sx), d = poly(A);
    var d1 = poly(A.slice(0, 2)), d2 = poly(A.slice(1));
    s += '<path d="' + d2 + '" stroke="' + INK + '" stroke-width="66" fill="none" stroke-linecap="round"/><path d="' + d1 + '" stroke="' + INK + '" stroke-width="82" fill="none" stroke-linecap="round"/>';
    s += '<path d="' + d2 + '" stroke="' + SKINB + '" stroke-width="61" fill="none" stroke-linecap="round"/><path d="' + d1 + '" stroke="' + SKINB + '" stroke-width="77" fill="none" stroke-linecap="round"/>';
    s += '<path d="M' + f(A[1][0] - 14 * sx) + ' ' + f(A[1][1] - 6) + ' q' + f(10 * sx) + ' 10 ' + f(22 * sx) + ' 4" stroke="' + SKINS + '" stroke-width="2.2" fill="none"/>';   // الكوع
    var hx = A[2][0] + 4 * sx, hy = A[2][1] + 56 + sw;   // الكف والصوابع
    for (var i = 0; i < 4; i++) { var fx = hx - 19 * sx + i * 13 * sx; s += line(fx, hy + 10, fx + 2 * sx, hy + 60 - Math.abs(i - 1.5) * 8, INK, 14) + line(fx, hy + 10, fx + 2 * sx, hy + 60 - Math.abs(i - 1.5) * 8, SKINB, 10); }
    s += E(hx, hy, 30, 38, SKINB, 2.2) + '<path d="M' + f(hx - 28 * sx) + ' ' + f(hy - 6) + ' q' + f(-12 * sx) + ' 24 ' + f(-6 * sx) + ' 42" stroke="' + INK + '" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M' + f(hx - 22 * sx) + ' ' + f(hy - 6) + ' q' + f(-12 * sx) + ' 24 ' + f(-6 * sx) + ' 42" stroke="' + SKINB + '" stroke-width="7.5" fill="none" stroke-linecap="round"/>';
    var M = function (x) { return sx > 0 ? x : 640 - x; };
    s += shape("M" + M(548) + " 960 C" + M(554) + " 1080 " + M(532) + " 1180 " + M(512) + " 1262 C" + M(500) + " 1330 " + M(482) + " 1420 " + M(472) + " 1492 L" + M(420) + " 1492 C" + M(416) + " 1420 " + M(410) + " 1340 " + M(404) + " 1270 C" + M(396) + " 1180 " + M(362) + " 1080 " + M(326) + " 1030 Z", SKINB, false, 2.4);
    s += '<path d="M' + M(440) + ' 1256 q' + (22 * sx) + ' -12 ' + (44 * sx) + ' 0 q' + (-22 * sx) + ' 18 ' + (-44 * sx) + ' 0" stroke="' + SKINS + '" stroke-width="2.2" fill="none"/>';   // الركبة
    s += '<path d="M' + M(490) + ' 1100 q' + (-10 * sx) + ' 60 ' + (-6 * sx) + ' 120 M' + M(470) + ' 1320 q' + (-6 * sx) + ' 50 ' + (-2 * sx) + ' 100" stroke="' + SKINS + '" stroke-width="1.8" fill="none"/>';
    s += shape("M" + M(418) + " 1486 L" + M(474) + " 1486 C" + M(482) + " 1500 " + M(496) + " 1508 " + M(498) + " 1522 C" + M(498) + " 1534 " + M(482) + " 1538 " + M(450) + " 1538 L" + M(426) + " 1538 C" + M(410) + " 1538 " + M(408) + " 1520 " + M(418) + " 1486 Z", SKINB, false, 2.2);
    for (var j = 0; j < 4; j++) s += line(M(436 + j * 14), 1538, M(436 + j * 14), 1530, INK, 1.4);
  });
  return s;
}
function shorts() { return shape("M98 940 C94 1000 92 1050 96 1100 L306 1100 L320 1056 L334 1100 L544 1100 C548 1050 546 1000 542 940 C420 958 220 958 98 940 Z", "#5d7088", true, 2.4) + '<path d="M97 958 C220 976 420 976 543 958" stroke="' + INK + '" stroke-width="2" fill="none"/>'; }
// الرسمة المشتركة كلها
function abd(t, o) {
  o = o || {}; var inf = o.inf == null ? 0 : o.inf, s = paper() + '<rect x="-600" y="1300" width="1840" height="900" fill="' + PAPER + '"/><rect x="-600" y="1300" width="1840" height="900" fill="url(#grid)"/>';
  s += limbs(t);
  s += '<path d="' + torsoD(inf) + '" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2.6"/>';
  s += '<path d="M226 262 Q270 280 306 270 M414 262 Q370 280 334 270" stroke="' + SKINS + '" stroke-width="2.4" fill="none"/>';   // الترقوة
  s += shorts() + headSleep(t) + brainIn(o.brain || 0, o.brainGlow || 0);
  s += viscera(t);
  s += '<path d="M320 286 V420 M150 330 Q240 360 320 334 Q400 360 490 330 M146 380 Q240 410 320 380 Q400 410 494 380 M140 560 Q230 470 320 422 Q410 470 500 560" stroke="' + SKINS + '" stroke-width="2.2" fill="none" opacity=".75"/>';   // القفص الصدري
  if (inf > 0) s += op(inf, dots(t, 170, 600, 300, 260, 18, "#ffffff", 0.25));
  s += tube(ESO_W, 18, ESO);
  s += stomach(t, o.st);
  s += circle(320, 780, 5, SKINS, false, 1.4);   // السُرة
  s += bougie(o.boug || 0, t);
  if (o.ports) for (var i = 0; i < PORTS.length; i++) s += port(PORTS[i][0], PORTS[i][1], typeof o.ports === "number" ? o.ports : o.ports[i], o.closed);
  if (o.tools) { var k = clamp(o.tools); s += op(k, scope(PORTS[0], [lerp(318, 360, k), lerp(700, 610, k)], t) + grasper(PORTS[1], [lerp(190, 300, k), lerp(610, 520, k)], t) + grasper(PORTS[3], [lerp(462, 440, k), lerp(668, 580, k)], t + 1)); }
  if (o.stap != null) s += stapler(o.stap, o.open || 0, t);
  return s;
}
function bananaI(x, y, s) { return G(x, y, s, shape("M-60 -20 C-40 40 40 50 70 -10 C60 -4 40 30 0 22 C-30 16 -50 -4 -60 -20 Z", "#f2cf4a", true, 2.4) + line(-60, -20, -66, -30, "#6b5a2a", 5), 0); }
function glass(x, y, s, lv, col) { return G(x, y, s, clipStr("M-40 -70 L40 -70 L32 70 L-32 70 Z", '<rect x="-50" y="' + f(70 - 140 * lv) + '" width="100" height="160" fill="' + (col || FOOD) + '" opacity=".85"/>') + shape("M-40 -70 L40 -70 L32 70 L-32 70 Z", "none", false, 2.6) + '<path d="M-28 -50 L-22 50" stroke="#fff" stroke-width="4" opacity=".7"/>'); }
function manLying(t, o) {
  o = o || {}; var br = Math.sin(t * 1.6) * 3, s = "";
  // مريض تخين: بطن كبيرة مدورة تحت الملاية، وصدر عريض
  s += shape("M60 " + TY + " C66 " + (TY - 56) + " 110 " + (TY - 62) + " 150 " + (TY - 58) + " C170 " + (TY - 120 - br) + " 250 " + (TY - 165 - br) + " 310 " + (TY - 158 - br) + " C360 " + (TY - 150 - br) + " 390 " + (TY - 120) + " 400 " + (TY - 110) + " C410 " + (TY - 96) + " 430 " + (TY - 70) + " 440 " + (TY - 44) + " L440 " + TY + " Z", SHEET, true, 2.4);
  s += '<path d="M170 ' + (TY - 100) + ' C220 ' + (TY - 70) + ' 300 ' + (TY - 76) + ' 360 ' + (TY - 120) + ' M190 ' + (TY - 150) + ' C230 ' + (TY - 130) + ' 290 ' + (TY - 134) + ' 330 ' + (TY - 160) + '" stroke="#7f9ba8" stroke-width="1.8" fill="none"/>';
  s += R(428, TY - 40, 30, 32, SKINB, 2, 8) + E(HX, HY, 40, 36, SKINB, 2.4) + '<path d="M' + (HX - 30) + ' ' + (HY + 22) + ' q22 14 46 4" stroke="' + SKINS + '" stroke-width="2.4" fill="none"/>' + E(HX - 22, HY - 2, 7, 5, "#f0a58e", 0);
  s += '<path d="M' + (HX + 2) + ' ' + (HY - 30) + ' q6 -14 14 -4 q-2 6 -6 8" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2"/>';
  s += '<path d="M' + (HX + 10) + ' ' + (HY - 26) + ' C' + (HX + 50) + ' ' + (HY - 20) + ' ' + (HX + 54) + ' ' + (HY + 30) + ' ' + (HX + 18) + ' ' + (HY + 34) + ' C' + (HX + 26) + ' ' + (HY + 10) + ' ' + (HX + 24) + ' ' + (HY - 6) + ' ' + (HX + 6) + ' ' + (HY - 14) + ' Z" fill="' + CAP + '" stroke="' + INK + '" stroke-width="2"/>';
  s += '<path d="M' + (HX - 20) + ' ' + (HY - 18) + ' q6 4 12 0" stroke="' + INK + '" stroke-width="2.2" fill="none"/>' + '<path d="M' + (HX - 22) + ' ' + (HY - 28) + ' q8 -5 15 -1" stroke="' + INK + '" stroke-width="2" fill="none" stroke-linecap="round"/>';
  if (o.mask) s += G(HX - 30, HY + 2, 1, '<path d="M-14 -14 Q-24 0 -14 16 L8 12 Q12 0 8 -12 Z" fill="#cfe3e6" fill-opacity=".9" stroke="' + INK + '" stroke-width="2.2"/>' + tube([[-16, 4], [-60, 10], [-90, -30]], 6, "#9fc1c9"));
  s += '<path d="M430 ' + (TY - 26) + ' C410 ' + (TY - 14) + ' 380 ' + (TY - 12) + ' 350 ' + (TY - 10) + '" stroke="' + INK + '" stroke-width="28" stroke-linecap="round" fill="none"/><path d="M430 ' + (TY - 26) + ' C410 ' + (TY - 14) + ' 380 ' + (TY - 12) + ' 350 ' + (TY - 10) + '" stroke="' + SKINB + '" stroke-width="23" stroke-linecap="round" fill="none"/>';
  return s;
}
function orRoom2(t, o) {
  o = o || {}; var s = paper() + '<rect x="-600" y="' + (TY + 184) + '" width="1840" height="600" fill="#ddd2ba"/>' + line(-600, TY + 184, 1240, TY + 184, INK, 2.4) + orLamp(t);
  s += monitor(110, 400, 1, t, { hr: 72 });
  s += fikri(o.dx || 250, 470, 1.05, t, { col: SCRUB, hand: o.hand == null ? 0.6 : o.hand, hx: o.hx || 60, hy: o.hy || 100, extra: MASKD });
  return s + orTable() + manLying(t, o);
}

// ══════════════ المشاهد ══════════════
// 0: الجسم من قدام، والمعدة بخط متقطع، و٨٠٪ بيتلون… ومن غير جرح كبير
shot(0, camMove([320, 820, 0.6], [330, 580, 1.05]), function (u, d, t) {
  var k = ease((u - 0.8) / 1.6), s = abd(t, { st: { split: true, tint: k } });
  s += '<path d="' + poly(CUTW) + '" stroke="' + ORANGE + '" stroke-width="3.4" fill="none" stroke-dasharray="10 8" opacity="' + f(ease((u - 0.4) / 0.5)) + '"/>';
  s += op(k, nb(ar(Math.round(80 * k)) + "٪", 430, 500, 1, 22));
  var inc = ease((u - 3.2) / 0.6); if (inc > 0) s += line(300, 440, 300, lerp(440, 900, inc), BLOOD, 5, ' stroke-dasharray="14 8"') + crossMark(300, 680, 1.6, (u - 3.9) / 0.4);
  return s + tag("تكميم المعدة", 320, 300, (u - 0.2) / 0.4, ORANGE, 30);
});
// 1: اللغز: بيقصّها إزاي؟ وليه الجوع بيختفي؟
shot(1, camMove([340, 480, 1.25], [340, 460, 1.35]), function (u, d, t) {
  var s = abd(t, { st: {}, brain: ease((u - 1.4) / 0.4) });
  s += qMark(395, 520, (u - 0.2) / 0.3, t, 0.55) + qMark(430, 200, (u - 1.5) / 0.3, t, 0.55);
  return s + tag("بتتقص إزاي؟", 380, 660, (u - 0.5) / 0.4, ORANGE, 26) + tag("الجوع؟", 200, 230, (u - 1.7) / 0.4, BLUE, 26);
});
// 2: المعدة كيس، وبتتملى لحد لتر ونص
shot(2, camMove([380, 520, 1.6], [380, 510, 1.72]), function (u, d, t) {
  var s = abd(t, { st: { fill: ease((u - 0.8) / 2.6) } });
  s += label(445, 420, 470, 330, "المعدة", OLIVE, ease((u - 0.2) / 0.5), 24);
  return s + nb("١٫٥ لتر", 390, 700, (u - 2.6) / 0.4, 24) + tag("زي الكيس", 290, 380, (u - 1.0) / 0.4, ORANGE, 24);
});
// 3: أوضة العمليات: بنج كلي، والمريض نايم
shot(3, camMove([330, 560, 1.15], [400, 600, 1.4]), function (u, d, t) {
  var s = orRoom2(t, { dx: 300, hand: ease((u - 0.3) / 0.8), hx: 120, hy: 150, mask: u > 0.9 });
  s += zzz(HX - 10, HY - 60, t, ease((u - 1.6) / 0.5));
  return s + tag("بنج كلي", 470, 330, (u - 0.5) / 0.4, BLUE, 28);
});
// 4: أربع لخمس فتحات صغيرة، كل واحدة قد عقلة الصباع
shot(4, camMove([320, 760, 0.72], [320, 700, 0.85]), function (u, d, t) {
  var P = [], i; for (i = 0; i < 5; i++) P.push((u - 0.4 - i * 0.45) / 0.3);
  var s = abd(t, { st: {}, ports: P });
  var fin = G(0, 0, 1, R(-30, -70, 60, 160, SKINB, 2.4, 28) + R(-20, -62, 40, 36, "#f6dccb", 1.8, 14) + '<path d="M-26 20 q26 10 52 0 M-26 34 q26 8 52 0" stroke="' + SKINS + '" stroke-width="2" fill="none"/>' + E(70, 10, 18, 9, "#7b7f85", 2.2) + E(70, 10, 9, 4.5, "#2b2b2b", 1.4) + '<path d="M52 40 L88 40 M52 34 v12 M88 34 v12" stroke="' + INK + '" stroke-width="2"/>' + T("≈ ١ سم", 70, 74, 22, INK, 800));
  s += inset(455, 330, 70, fin, (u - 2.8) / 0.4);
  return s + tag("٤ – ٥ فتحات", 200, 330, (u - 1.0) / 0.4, ORANGE, 26);
});
// 5: نفخ البطن بثاني أكسيد الكربون
shot(5, camMove([320, 720, 0.8], [320, 700, 0.85]), function (u, d, t) {
  var g = ease((u - 0.5) / 2.2), s = abd(t, { st: {}, ports: 1, inf: g });
  s += R(-90, 760, 70, 200, "#9aa0a6", 2.4, 20) + '<rect x="-90" y="760" width="70" height="200" fill="url(#hatch)"/>' + R(-70, 730, 30, 36, "#5f6670", 2) + T("CO₂", -55, 880, 24, INK, 900);
  s += tube([[-55, 730], [40, 690], [140, 640], [190, 610]], 7, "#d9dcd6") + flow([[-55, 730], [40, 690], [140, 640], [190, 610]], t, 5, "#fff", 0.8, 3.5);
  for (var i = 0; i < 4; i++) { var a = i / 4 * 6.283 + 0.6; s += op(g, arrow(320 + Math.cos(a) * 140, 700 + Math.sin(a) * 110, 320 + Math.cos(a) * (180 + 10 * Math.sin(t * 4)), 700 + Math.sin(a) * (150 + 8 * Math.sin(t * 4)), BLUE, 4, 1)); }
  return s + tag("ثاني أكسيد الكربون", 360, 980, (u - 0.6) / 0.4, BLUE, 24) + tag("مساحة", 320, 520, (u - 2.4) / 0.4, OLIVE, 26);
});
// 6: كاميرا من فتحة، وأدوات من الباقي، والدكتور بيتابع على شاشة
shot(6, camMove([320, 640, 1.0], [330, 600, 1.08]), function (u, d, t) {
  var s = abd(t, { st: {}, ports: 1, inf: 1, tools: ease((u - 0.3) / 1.4) });
  var scr = R(-120, -80, 240, 160, SCREEN, 3, 12) + clipStr("M-110 -70 H110 V70 H-110 Z", '<ellipse cx="0" cy="10" rx="120" ry="80" fill="' + STO + '"/><path d="M-90 -10 q30 30 60 0 t60 0 t60 0" stroke="' + STOD + '" stroke-width="3" fill="none"/>' + line(-130, 70, -30, 0, "#9aa0a6", 8) + line(130, 70, 40, -10, "#9aa0a6", 8) + '<ellipse cx="0" cy="0" rx="110" ry="70" fill="url(#glowW)" opacity=".35"/>') + line(0, 80, 0, 120, "#7b7f85", 8);
  s += pbub(470, 250, (u - 2.4) / 0.4, scr);
  s += label(335, 660, 470, 780, "كاميرا", BLUE, ease((u - 0.9) / 0.5), 22) + label(240, 570, 140, 500, "أدوات", OLIVE, ease((u - 1.6) / 0.5), 22);
  return s + tag("شاشة", 470, 380, (u - 2.8) / 0.4, ORANGE, 22);
});
// 7: أنبوبة من البق لحد المعدة، على الجنب الداخلي
shot(7, camMove([320, 300, 1.35], [340, 520, 1.35]), function (u, d, t) {
  var s = abd(t, { st: {}, ports: 1, inf: 1, boug: ease((u - 0.3) / 3.2) });
  return s + label(321, 270, 220, 250, "أنبوبة", BLUE, ease((u - 0.6) / 0.5), 24) + label(347, 520, 190, 640, "الجنب الداخلي", OLIVE, ease((u - 3.0) / 0.5), 22);
});
// 8: الأنبوبة هي المسطرة: ١ سم، وخط القص بيترسم على مقاسها
shot(8, camMove([370, 520, 1.75], [372, 525, 1.85]), function (u, d, t) {
  var s = abd(t, { st: {}, ports: 1, inf: 1, boug: 1 });
  s += '<path d="' + poly(sub(CUTW, ease((u - 2.2) / 1.6))) + '" stroke="' + ORANGE + '" stroke-width="3.4" fill="none" stroke-dasharray="10 7"/>';
  var ruler = R(-30, -90, 60, 180, BOUGC, 2.4, 30) + '<path d="M-30 -60 h14 M-30 -30 h22 M-30 0 h14 M-30 30 h22 M-30 60 h14" stroke="' + INK + '" stroke-width="2"/>' + '<path d="M-30 110 H30 M-30 102 v16 M30 102 v16" stroke="' + ORANGE + '" stroke-width="3"/>' + T("١ سم", 0, 146, 24, ORANGE, 900);
  s += inset(478, 420, 62, G(0, 0, 0.7, ruler), (u - 0.9) / 0.4);
  return s + tag("المسطرة", 290, 380, (u - 0.3) / 0.4, ORANGE, 26);
});
// 9: الدبّاسة: بتقص وتدبّس في نفس اللحظة
shot(9, camMove([410, 640, 1.3], [400, 620, 1.45]), function (u, d, t) {
  var k = ease((u - 0.2) / 1.2), s = abd(t, { st: {}, ports: 1, inf: 1, boug: 1 });
  s += op(k, stapler(0, 0.5 + 0.5 * Math.sin(t * 5), t));
  s += label(470, 650, 500, 780, "الدبّاسة", OLIVE, ease((u - 1.0) / 0.5), 24);
  return s + tag("تقص ✂ + تدبّس", 330, 500, (u - 2.2) / 0.4, ORANGE, 24);
});
// 10: تقفل جنب الأنبوبة، وتلات صفوف دبابيس تيتانيوم
shot(10, camMove([390, 620, 1.55], [385, 600, 1.65]), function (u, d, t) {
  var c = ease((u - 0.4) / 0.4), p = 0.2 * ease((u - 0.9) / 0.8), s = abd(t, { st: { split: true, cut: p }, ports: 1, inf: 1, boug: 1, stap: p, open: 1 - c });
  var rows = ""; for (var r = 0; r < 3; r++) { var k = ease((u - 1.8 - r * 0.5) / 0.4); for (var j = 0; j < 5; j++) rows += op(k, '<path d="M' + (-70 + j * 30) + ' ' + (-40 + r * 40) + ' v-10 h18 v10" stroke="' + TIT + '" stroke-width="5" fill="none"/><path d="M' + (-70 + j * 30) + ' ' + (-40 + r * 40) + ' v-10 h18 v10" stroke="' + INK + '" stroke-width="1.2" fill="none"/>'); }
  rows += line(-90, 60, 90, 60, WOUND, 4) + T("٣ صفوف", 0, 100, 22, INK, 800);
  s += inset(480, 440, 70, '<rect x="-110" y="-110" width="220" height="220" fill="' + STOL + '"/>' + rows + '<ellipse cx="0" cy="-20" rx="90" ry="40" fill="url(#glowW)" opacity="' + f(0.3 + 0.2 * Math.sin(t * 5)) + '"/>', (u - 1.5) / 0.4);
  return s + tag("تيتانيوم", 470, 540, (u - 3.0) / 0.4, BLUE, 24);
});
// 11: خطوة ورا خطوة من تحت لفوق، لحد ما المعدة تتقسم نصين
shot(11, camMove([390, 640, 1.4], [370, 460, 1.45]), function (u, d, t) {
  var steps = 4, x = clamp((u - 0.3) / (d - 0.8)) * steps, st = Math.floor(x), fr = x - st, p = 0.2 + 0.8 * Math.min(1, (st + ease(Math.min(1, fr / 0.6))) / steps);
  var open = fr > 0.6 && st < steps ? 0.6 : 0, s = abd(t, { st: { split: true, cut: p }, ports: 1, inf: 1, boug: 1, stap: p, open: open });
  s += arrow(300, 690, 300, lerp(690, 420, ease(u / 2)), ORANGE, 5, 1);
  return s + tag("من تحت لفوق", 270, 730, (u - 0.4) / 0.4, ORANGE, 24) + nb(ar(Math.min(steps + 1, st + 1)), 470, 700, 1, 20);
});
// 12: الجزء الكبير (٨٠٪) بيطلع بره من فتحة
shot(12, camMove([380, 560, 1.2], [400, 600, 1.25]), function (u, d, t) {
  var g = ease((u - 0.3) / 0.6), gone = ease((u - 1.8) / 2.2), s = abd(t, { st: { split: true, cut: 1, grey: g, gone: gone }, ports: 1, inf: 1, boug: 1 });
  s += op(g * (1 - gone), nb("٨٠٪", 430, 500, 1, 22));
  return s + tag("بره البطن", 470, 780, (u - 3.2) / 0.4, OLIVE, 24);
});
// 13: اللي فاضل أنبوبة زي الموزة، ١٥٠ مللي بس
shot(13, camMove([370, 520, 1.6], [365, 520, 1.7]), function (u, d, t) {
  var s = abd(t, { st: { split: true, cut: 1, gone: 1 }, ports: 1, inf: 1, boug: 1 - ease((u - 0.2) / 0.8) });
  s += pbub(460, 420, (u - 0.8) / 0.4, bananaI(0, 0, 0.75));
  s += pbub(450, 650, (u - 2.2) / 0.4, glass(-36, 10, 0.35, 0.9) + glass(36, -10, 0.7, 0.95) + T("١٥٠ مللي", -40, 64, 16, ORANGE, 900) + T("١٫٥ لتر", 40, 64, 16, GREY, 800));
  return s + label(348, 520, 260, 450, "الكُم", OLIVE, ease((u - 0.5) / 0.5), 24);
});
// 14: صبغة زرقا جوه الكُم: مفيش تسريب
shot(14, camMove([370, 520, 1.6], [370, 520, 1.7]), function (u, d, t) {
  var s = abd(t, { st: { split: true, cut: 1, gone: 1, dye: ease((u - 0.8) / 2.0) }, ports: 1, inf: 1 });
  for (var i = 0; i < 4; i++) s += G(410, 410 + i * 85, 0.55, check(0, 0, (u - 2.8 - i * 0.3) / 0.3)).replace('<g transform', '<g transform') ;
  return s + tag("صبغة زرقا", 270, 380, (u - 0.6) / 0.4, BLUE, 24) + tag("مفيش تسريب", 370, 760, (u - 4.0) / 0.4, OLIVE, 24);
});
// 15: الأدوات تطلع، والفتحات تتقفل بغرز، ساعة لساعتين
shot(15, camMove([320, 760, 0.7], [320, 700, 0.78]), function (u, d, t) {
  var out = ease((u - 0.2) / 1.0), cl = u > 1.6, s = abd(t, { st: { split: true, cut: 1, gone: 1 }, ports: cl ? PORTS.map(function (q, i) { return (u - 1.6 - i * 0.25) / 0.3; }) : 1, closed: cl, tools: 1 - out, inf: 1 - out });
  s += pbub(480, 300, (u - 3.0) / 0.4, card(-110, -110, 220, 220) + clockC(0, -10, 70, (t * 0.25) % 1, t, BLUE) + T("١ – ٢ ساعة", 0, 90, 22, INK, 900));
  return s + tag("غرز صغيرة", 210, 880, (u - 2.0) / 0.4, OLIVE, 24);
});
// 16: ليه الجوع بيقل؟ القاع بيعمل هرمون الجريلين
shot(16, camMove([400, 470, 1.55], [410, 450, 1.7]), function (u, d, t) {
  var fade = 1 - ease((u - 4.6) / 1.2), gl = ease((u - 2.0) / 0.6) * fade, s = abd(t, { st: { split: true, cut: 1, ghost: fade, fundusGlow: gl * (0.6 + 0.3 * Math.sin(t * 5)) } });
  if (gl > 0) for (var i = 0; i < 10; i++) { var p = (t * 0.5 + i / 10) % 1, a = i * 2.4; s += op(gl * (1 - p), circle(FUNW[0] + Math.cos(a) * p * 100, FUNW[1] + Math.sin(a) * p * 80, 5, "#f29a3e", false, 1.4)); }
  s += qMark(300, 330, (u - 0.2) / 0.3, t, 0.4);
  return s + label(435, 400, 520, 310, "القاع", OLIVE, ease((u - 1.6) / 0.5), 24) + tag("جريلين = هرمون الجوع", 400, 680, (u - 3.0) / 0.4, ORANGE, 22);
});
// 17: معدة أصغر، وإشارة جوع أقل للمخ
shot(17, camMove([320, 520, 1.0], [320, 360, 1.2]), function (u, d, t) {
  var s = abd(t, { st: { split: true, cut: 1, gone: 1 }, brain: 1, brainGlow: 0.5 - 0.35 * ease((u - 1.5) / 1.5) });
  var P = [[350, 560], [348, 470], [345, 410], [330, 340], [320, 250], [320, 110]], n = Math.round(lerp(6, 2, ease((u - 1.4) / 1.4)));
  s += flow(P, t, n, "#f29a3e", 0.5, 7);
  var lv = lerp(1, 0.3, ease((u - 1.4) / 1.6));
  s += R(470, 160, 50, 220, "#f8f2e4", 2.6, 10) + R(474, 164 + 212 * (1 - lv), 42, 212 * lv, ORANGE, 0, 8) + T("الجوع", 495, 410, 22, INK, 800);
  return s + tag("أصغر", 180, 560, (u - 0.2) / 0.4, OLIVE, 24) + tag("إشارة أقل", 200, 240, (u - 2.0) / 0.4, BLUE, 24);
});
// 18: الأكل بعد العملية: سوايل أسبوعين، مهروس، والأكل العادي بعد شهرين
shot(18, camMove([320, 540, 1.25], [320, 530, 1.32]), function (u, d, t) {
  var s = paper() + line(80, 640, 560, 640, INK, 4);
  var items = [[460, "أسبوعين", "سوايل", 1.2], [320, "بعدها", "مهروس", 3.0], [185, "≈ شهرين", "عادي", 4.6]];
  items.forEach(function (it, i) {
    var k = (u - it[3]) / 0.4, x = it[0], g = "";
    if (i === 0) g = glass(0, -10, 0.9, 0.7 + 0.04 * Math.sin(t * 3), "#f3e3a8");
    if (i === 1) g = shape("M-70 -10 Q0 90 70 -10 Z", "#f8f2e4", false, 2.6) + '<ellipse cx="0" cy="-12" rx="66" ry="16" fill="#e7b46a" stroke="' + INK + '" stroke-width="2"/>' + line(40, -40, 70, -90, "#9aa0a6", 6);
    if (i === 2) g = E(0, 10, 90, 26, "#f8f2e4", 2.6) + circle(-30, 0, 18, "#c4524a", false, 2) + R(0, -10, 44, 20, "#e8c27a", 2, 6) + circle(40, 10, 12, "#6f9f72", false, 2);
    s += pbub(x, 520, k, g) + op(ease(k), circle(x, 640, 12, i === 2 ? OLIVE : ORANGE, false, 2.4) + T(it[1], x, 700, 24, INK, 900) + T(it[2], x, 400, 26, GREY, 800));
  });
  return s + arrow(540, 760, lerp(540, 100, ease((u - 0.8) / (d - 1))), 760, ORANGE, 5, 1) + tag("مش سحر", 320, 260, (u - 0.2) / 0.4, ORANGE, 28);
});
// 19: فيتامينات طول العمر: B12 وحديد
shot(19, camMove([320, 580, 1.15], [320, 560, 1.22]), function (u, d, t) {
  var s = paper();
  s += R(220, 460, 200, 300, "#f2a65a", 2.6, 26) + R(240, 420, 160, 50, "#f8f2e4", 2.6, 10) + R(240, 540, 160, 120, "#f8f2e4", 2.2, 8) + T("فيتامينات", 320, 610, 28, INK, 900) + '<rect x="220" y="460" width="200" height="300" rx="26" fill="url(#hatch)" opacity=".4"/>';
  for (var i = 0; i < 5; i++) { var ph = (t * 0.9 + i * 0.37) % 1, x = 260 + i * 30, y = 400 - Math.sin(ph * Math.PI) * 130; s += G(x, y, 1, R(-16, -8, 32, 16, i % 2 ? "#e0eef5" : "#f6e08a", 2, 8), ph * 360); }
  s += pbub(140, 830, (u - 0.9) / 0.4, circle(0, 0, 70, "#d24a3a", false, 3) + T("B12", 0, 12, 34, "#fff", 900));
  s += pbub(500, 830, (u - 2.0) / 0.4, circle(0, 0, 70, "#7b6f5f", false, 3) + T("حديد", 0, 12, 30, "#fff", 900));
  return s + tag("طول العمر ∞", 320, 300, (u - 0.4) / 0.4, ORANGE, 26);
});
// 20: مش بترجع: الجزء اللي اتشال بعيد، والسهم لورا عليه ✗
shot(20, camMove([330, 800, 0.62], [330, 780, 0.66]), function (u, d, t) {
  var s = abd(t, { st: { split: true, cut: 1, gone: 1 }, ports: 1, closed: true });
  var jar = R(-70, -90, 140, 180, "#dfeaee", 2.6, 20) + R(-76, -104, 152, 22, "#9aa0a6", 2.4, 6) + G(10, 30, 0.42, clipStr(RIGHT_D, shape(STO_D, GREYP, true, 3)).replace(/^/, '<g transform="translate(-420 -540)">') + '</g>');
  s += pbub(560, 270, (u - 0.2) / 0.4, G(0, 0, 1.4, jar));
  s += op(ease((u - 1.2) / 0.5), '<path d="M450 330 C380 300 360 360 360 420" stroke="' + INK + '" stroke-width="6" fill="none" stroke-dasharray="12 8"/>' + arrow(362, 400, 360, 430, INK, 6, 1)) + crossMark(400, 340, 1.8, (u - 2.0) / 0.4);
  return s + tag("مش بترجع", 320, 1600, (u - 2.4) / 0.4, ORANGE, 44);
});
// 21: المفاجأة: ورقة قديمة من أواخر التسعينات
shot(21, camMove([320, 540, 1.0], [320, 520, 1.1]), function (u, d, t) {
  var k = ease((u - 0.2) / 1.0), s = dark("#2a2420") + '<rect x="-600" y="-600" width="1840" height="2000" fill="url(#glowO)" opacity=".25"/>';
  s += R(110, 540 - 260 * k, 420, 520 * k, SEPIA, 2.6, 8);
  if (k > 0.6) { s += op((k - 0.6) / 0.4, T("أواخر التسعينات", 320, 380, 32, INK, 900) + G(320, 590, 0.35, '<g transform="translate(-340 -540)">' + clipStr(LEFT_D, stomachWhole()) + '<path d="' + STO_D + '" fill="none" stroke="' + INK + '" stroke-width="5" stroke-dasharray="14 10"/></g>') + T("خطوة ١", 320, 740, 30, ORANGE, 900)); }
  s += E(320, 278 - 0 * k, 220, 18, "#c9b48a", 2.4) + E(320, 802, 220, 18, "#c9b48a", 2.4).replace('cy="802.0"', 'cy="' + f(540 + 262 * k) + '"');
  return s + tag("المفاجأة!", 320, 180, (u - 0.6) / 0.4, ORANGE, 30);
});
// 22: سلم بدرجتين: التكميم خطوة أولى، والعملية الأكبر بعدها
function stairs(t, u, k2, cross) {
  var s = paper() + R(70, 760, 240, 160, "#f2c26a", 2.6, 8) + '<rect x="70" y="760" width="240" height="160" fill="url(#hatch)"/>' + T("التكميم", 190, 850, 30, INK, 900) + T("خطوة ١", 190, 890, 22, ORANGE, 800);
  s += op(k2, R(330, 560, 240, 360, "#d9d2c3", 2.6, 8) + T("عملية أكبر", 450, 650, 28, GREY, 900) + T("خطوة ٢", 450, 690, 22, GREY, 800));
  return s;
}
shot(22, camMove([320, 640, 1.0], [330, 620, 1.05]), function (u, d, t) {
  var s = stairs(t, u, ease((u - 2.0) / 0.5));
  s += zizo(190, 760, 0.56, t, { hand: [100, -330], fat: 1 });
  s += op(ease((u - 2.6) / 0.4), '<path d="M300 700 C340 560 400 520 440 520" stroke="' + ORANGE + '" stroke-width="5" fill="none" stroke-dasharray="12 8"/>' + arrow(430, 520, 446, 520, ORANGE, 5, 1));
  return s + tag("تقيل جدًا", 190, 380, (u - 0.6) / 0.4, ORANGE, 26);
});
// 23: خسّوا كفاية… والخطوة التانية ماحصلتش
shot(23, camMove([330, 620, 1.05], [320, 600, 1.0]), function (u, d, t) {
  var s = stairs(t, u, 1) + crossMark(450, 740, 2.2, (u - 2.8) / 0.4);
  var w = counter(u, 0.4, 2.4, 160, 105);
  s += R(110, 715, 160, 45, "#f8f2e4", 2.4, 10) + T(ar(w) + " كجم", 190, 748, 24, INK, 900);
  s += zizo(190, 715, 0.52, t, { smile: u > 1.2, hand: [96, -300], fat: 1 - 0.2 * ease((u - 0.4) / 2.0) });
  return s + tag("خسّوا كفاية", 190, 330, (u - 1.2) / 0.4, OLIVE, 26) + tag("ماحصلتش!", 450, 500, (u - 3.2) / 0.4, ORANGE, 26);
});
// 24: «ولو وصلت لحد هنا متنساش تدوس لايك وتابعنا»: لايك الأول، وبعدين الإيد بتدوس «متابعة»
shot(24, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var tap = 2.1, pr = u > tap, s = paper() + pageCard(t, pr, pop((u - 0.1) / 0.4));
  var lk = pop((u - 1.3) / 0.4); if (lk > 0) { s += G(170, 945, lk, circle(0, 0, 58, FBB, false, 3) + shape("M-26 -4 L-10 -4 L-10 30 L-26 30 Z M-6 -4 L4 -30 C8 -40 22 -36 18 -22 L14 -8 L30 -8 C40 -8 42 2 38 10 L30 28 C28 32 24 32 20 32 L-6 30 Z", "#fff", false, 2.4)); for (var i = 0; i < 4; i++) { var q = (t * 0.8 + i / 4) % 1; s += op(lk * (1 - q), heart(170 + Math.sin(i * 2 + t) * 30, 880 - q * 160, 0.7, "#e0424b")); } }
  var hp = ease((u - (tap - 0.6)) / 0.6) - ease((u - (tap + 0.4)) / 0.5), hx = lerp(600, 470, hp), hy = lerp(900, 670, hp) + (u > tap - 0.1 && u < tap + 0.1 ? 8 : 0);
  if (hp > 0.01) s += G(hx, hy, 1.1, shape("M0 0 L-8 -60 C-10 -76 8 -78 10 -62 L14 -20 L18 -30 C22 -44 38 -40 36 -26 L40 -30 C46 -42 60 -36 58 -22 L62 -24 C68 -34 82 -28 80 -14 L74 40 C70 60 54 70 34 70 L12 70 C0 60 -6 40 0 0 Z", SKINB, false, 2.4), -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap) / 0.4), 6, 170);
  return s;
});
