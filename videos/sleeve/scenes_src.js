
// ══════════════ تكميم المعدة: مشهد لكل سطر (0 لـ24) ══════════════
// الرسمة المشتركة: جسم المريض من قدام وشفاف (abd)، فيه المريء والمعدة والكبد والطحال والأمعاء والفتحات والأدوات.
// السطور 0–2 و4–17 و20 كلها على نفس الرسمة، والكاميرا بتتنقل بين أجزائها.
var STO = "#e9a6a0", STOD = "#c97c76", STOL = "#f6c9c2", GREYP = "#c4bdb3", LIV = "#b9715a", SPL = "#9c5c78", GUT = "#efc9a8", FOOD = "#e8c27a", DYE = "#3f74c9", TIT = "#a9b0b8", BOUGC = "#bfe0ea", ESO = "#e3958e";
// شكل المعدة (من قدام): المريء داخل من فوق، والانحناء الصغير شمال، والقاع فوق يمين
var STO_P = [[305, 342], [296, 400], [290, 470], [292, 545], [296, 600], [282, 652], [244, 690], [204, 702], [198, 742], [258, 772], [340, 778], [410, 750], [458, 684], [482, 596], [490, 505], [482, 420], [462, 350], [420, 300], [372, 290], [334, 308], [318, 330]];
var STO_D = smoothClosed(STO_P);
// خط القص (من تحت لفوق)
var CUT = [[338, 778], [334, 700], [335, 620], [338, 540], [340, 460], [343, 390], [348, 300]];
var LEFT_D = "M-300 240 L350 240 L" + CUT.slice().reverse().map(function (q) { return f(q[0]) + " " + f(q[1]); }).join(" L") + " L338 860 L-300 860 Z";
var RIGHT_D = "M350 240 L900 240 L900 860 L338 860 L" + CUT.map(function (q) { return f(q[0]) + " " + f(q[1]); }).join(" L") + " L350 240 Z";
var BOUG = [[320, 212], [318, 250], [312, 300], [308, 345], [304, 395], [304, 460], [306, 530], [310, 595], [294, 648], [258, 684], [214, 708]];
var PORTS = [[320, 845], [165, 610], [228, 470], [508, 565], [512, 870]];
var FUNDUS = [430, 360];
function sub(P, p) { var out = [P[0]], n = 40; for (var i = 1; i <= n; i++) { var k = i / n * clamp(p); out.push(along(P, k)); } return out; }
function clipStr(d, inner) { var id = "cs" + (++CLIPN); return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
// الجسم من قدام: راس نايم، وصدر وبطن، وinf = النفخ من 0 لـ1
function torsoD(inf) {
  var g = 1 + 0.07 * clamp(inf), P = [[350, 236], [356, 268], [430, 284], [540, 300], [572, 340], [560, 430], [548, 520], [540 * 1, 600], [320 + 230 * g, 700], [320 + 236 * g, 800], [320 + 232 * g, 900], [560, 1000], [570, 1120], [70, 1120], [80, 1000], [320 - 232 * g, 900], [320 - 236 * g, 800], [320 - 230 * g, 700], [100, 600], [92, 520], [80, 430], [68, 340], [100, 300], [210, 284], [284, 268], [290, 236]];
  return smoothClosed(P);
}
function headSleep(t) {
  var s = R(292, 206, 56, 44, SKINB, 2.2, 10) + E(320, 160, 58, 62, SKINB, 2.4);
  s += '<path d="M262 150 C262 92 378 92 378 150 C366 124 344 114 320 114 C296 114 274 124 262 150 Z" fill="#3b2c24" stroke="' + INK + '" stroke-width="1.8"/>';
  s += '<path d="M294 164 q9 6 18 0 M328 164 q9 6 18 0" stroke="' + INK + '" stroke-width="2.4" fill="none" stroke-linecap="round"/>' + '<path d="M320 170 L316 186 L324 186" stroke="' + SKINS + '" stroke-width="2" fill="none"/>' + '<path d="M310 200 q10 4 20 0" stroke="' + INK + '" stroke-width="2" fill="none" stroke-linecap="round"/>';
  return s;
}
function brainIn(k, glow) { if (k <= 0) return ""; return op(k, (glow ? '<ellipse cx="320" cy="135" rx="80" ry="60" fill="url(#glowO)" opacity="' + f(glow) + '"/>' : "") + '<path d="M276 146 C268 104 372 104 364 146 C362 160 278 160 276 146 Z" fill="#efb6ad" stroke="' + INK + '" stroke-width="1.6"/><path d="M286 136 q8 -10 16 0 q8 -11 16 0 q8 -10 16 0 q8 -11 16 0 M320 110 V156" stroke="#b9766e" stroke-width="1.6" fill="none"/>'); }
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
// المعدة بكل حالاتها
function stomach(t, o) {
  o = o || {}; var s = "", gone = ease(o.gone || 0), cut = clamp(o.cut || 0);
  s += tube([[318, 238], [314, 290], [308, 345]], 26, ESO);   // المريء
  s += tube([[206, 722], [172, 726], [146, 746], [140, 800], [160, 842]], 26, STOL);   // الإتناشر
  var whole = stomachWhole(o);
  if (o.fill) { var lv = 780 - 480 * clamp(o.fill); whole += clipStr(STO_D, '<rect x="150" y="' + f(lv + Math.sin(t * 3) * 4) + '" width="400" height="600" fill="' + FOOD + '" opacity=".85"/>' + dots(t, 200, lv + 20, 280, 760 - lv, 14, "#c9953f", 0.3)) + shape(STO_D, "none", false, 2.6); }
  if (cut <= 0 && !o.split) return s + whole + (o.fundusGlow ? '<ellipse cx="' + FUNDUS[0] + '" cy="' + FUNDUS[1] + '" rx="80" ry="60" fill="url(#glowO)" opacity="' + f(o.fundusGlow) + '"/>' : "");
  // نصين: الكُم (شمال) والجزء اللي هيتشال (يمين)
  var left = clipStr(LEFT_D, whole), right = clipStr(RIGHT_D, whole);
  if (o.grey) right += op(o.grey, clipStr(RIGHT_D, shape(STO_D, GREYP, true, 2.6)));
  if (o.tint) right += op(o.tint, clipStr(RIGHT_D, shape(STO_D, ORANGE, false, 2.6).replace('fill="' + ORANGE + '"', 'fill="' + ORANGE + '" fill-opacity=".45"')));
  if (o.ghost != null) right = op(o.ghost, '<g opacity=".55">' + clipStr(RIGHT_D, '<path d="' + STO_D + '" fill="' + STOL + '" stroke="' + INK + '" stroke-width="2.2" stroke-dasharray="8 6"/>') + '</g>');
  if (o.dye) left += op(o.dye, clipStr(LEFT_D, clipStr(STO_D, '<rect x="150" y="' + f(780 - 500 * o.dye) + '" width="300" height="600" fill="' + DYE + '" opacity=".55"/>')));
  if (gone > 0) { var px = PORTS[4][0], py = PORTS[4][1]; right = '<g transform="translate(' + f(lerp(0, px - 420, gone)) + ' ' + f(lerp(0, py - 520, gone)) + ') translate(420 520) scale(' + f(lerp(1, 0.08, gone)) + ') translate(-420 -520)">' + right + '</g>'; }
  if (gone < 1 || o.ghost != null) s += right;
  s += left;
  if (o.sleeveLine !== false) s += clipStr(LEFT_D, shape(STO_D, "none", false, 2.6));
  s += staples(CUT, cut, t);
  if (o.fundusGlow) s += '<ellipse cx="' + FUNDUS[0] + '" cy="' + FUNDUS[1] + '" rx="80" ry="60" fill="url(#glowO)" opacity="' + f(o.fundusGlow) + '"/>';
  return s;
}
function bougie(p, t) { if (p <= 0) return ""; var Q = sub(BOUG, p), d = smooth(Q.length > 2 ? Q : BOUG.slice(0, 2)); return '<path d="' + d + '" stroke="' + INK + '" stroke-width="15" fill="none" stroke-linecap="round" opacity=".9"/><path d="' + d + '" stroke="' + BOUGC + '" stroke-width="10.5" fill="none" stroke-linecap="round"/>' + '<path d="' + d + '" stroke="#fff" stroke-width="2" fill="none" stroke-dasharray="3 10" opacity=".8"/>'; }
function port(x, y, k, closed) { k = pop(k); if (k <= 0) return ""; if (closed) return G(x, y, k, E(0, 0, 14, 6, SKINS, 1.6) + '<path d="M-10 -6 L10 6 M-10 6 L10 -6 M-4 -8 L4 8" stroke="' + INK + '" stroke-width="2.2"/>'); return G(x, y, k, E(0, 0, 18, 9, "#7b7f85", 2.2) + E(0, 0, 9, 4.5, "#2b2b2b", 1.4)); }
function rod(P, tip, col, w) { var s = line(P[0], P[1], tip[0], tip[1], INK, (w || 9) + 3.4) + line(P[0], P[1], tip[0], tip[1], col || "#9aa0a6", w || 9); return s; }
function grasper(P, tip, t) { var a = Math.atan2(tip[1] - P[1], tip[0] - P[0]), o = 0.25 + 0.2 * Math.sin(t * 4), s = rod(P, tip); for (var sgn = -1; sgn <= 1; sgn += 2) { var b = a + sgn * o; s += line(tip[0], tip[1], tip[0] + Math.cos(b) * 22, tip[1] + Math.sin(b) * 22, INK, 5); } return s; }
function scope(P, tip, t) { var a = Math.atan2(tip[1] - P[1], tip[0] - P[0]); return '<path d="M' + f(tip[0]) + ' ' + f(tip[1]) + ' L' + f(tip[0] + Math.cos(a - 0.4) * 160) + ' ' + f(tip[1] + Math.sin(a - 0.4) * 160) + ' L' + f(tip[0] + Math.cos(a + 0.4) * 160) + ' ' + f(tip[1] + Math.sin(a + 0.4) * 160) + ' Z" fill="#fff3c8" opacity="' + f(0.35 + 0.1 * Math.sin(t * 5)) + '"/>' + rod(P, tip, "#4a4f55", 10) + circle(tip[0], tip[1], 6, "#fff3c8", false, 1.6); }
// الدبّاسة: جاية من فتحة ٥، وفكّينها على خط القص عند p
function stapler(p, open, t) {
  var q = along(CUT, clamp(p)), P = PORTS[4], base = [q[0] + 4, q[1] + 40], s = rod(P, base, "#5f6670", 14);
  var o = clamp(open) * 12, top = [q[0], q[1] - 60];
  s += '<path d="M' + f(base[0] - 4 - o) + ' ' + f(base[1]) + ' L' + f(top[0] - 4 - o) + ' ' + f(top[1]) + '" stroke="' + INK + '" stroke-width="12" stroke-linecap="round"/><path d="M' + f(base[0] - 4 - o) + ' ' + f(base[1]) + ' L' + f(top[0] - 4 - o) + ' ' + f(top[1]) + '" stroke="#d7dade" stroke-width="7.5" stroke-linecap="round"/>';
  s += '<path d="M' + f(base[0] + 6 + o) + ' ' + f(base[1]) + ' L' + f(top[0] + 6 + o) + ' ' + f(top[1]) + '" stroke="' + INK + '" stroke-width="12" stroke-linecap="round"/><path d="M' + f(base[0] + 6 + o) + ' ' + f(base[1]) + ' L' + f(top[0] + 6 + o) + ' ' + f(top[1]) + '" stroke="#b9bcc0" stroke-width="7.5" stroke-linecap="round"/>';
  return s + R(P[0] - 22, P[1] + 10, 44, 60, "#4a4f55", 2.2, 8) + R(P[0] - 14, P[1] + 70, 28, 40, "#2f343a", 2, 6);
}
// الرسمة المشتركة كلها
function abd(t, o) {
  o = o || {}; var inf = o.inf == null ? 0 : o.inf, s = paper();
  s += '<path d="' + torsoD(inf) + '" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2.6"/>';
  s += '<path d="M150 330 Q320 380 490 330 M140 380 Q320 440 500 380 M136 430 Q320 500 504 430" stroke="' + SKINS + '" stroke-width="2.2" fill="none" opacity=".8"/>';   // الضلوع
  s += headSleep(t) + brainIn(o.brain || 0, o.brainGlow || 0);
  if (inf > 0) s += op(inf, dots(t, 150, 560, 340, 300, 18, "#ffffff", 0.25));
  s += '<path d="M100 330 C180 300 286 318 318 336 C312 380 262 432 186 470 C130 486 96 444 100 330 Z" fill="' + LIV + '" stroke="' + INK + '" stroke-width="2" opacity=".55"/>';   // الكبد
  s += '<ellipse cx="528" cy="420" rx="28" ry="58" fill="' + SPL + '" stroke="' + INK + '" stroke-width="2" opacity=".55" transform="rotate(14 528 420)"/>';   // الطحال
  s += '<path d="M140 820 C150 790 490 790 500 820 L505 1000 C470 1030 170 1030 135 1000 Z" fill="' + GUT + '" stroke="' + INK + '" stroke-width="2" opacity=".5"/><path d="M170 850 q20 -20 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 M170 900 q20 20 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 M170 950 q20 -20 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0" stroke="#c99a7a" stroke-width="2" fill="none" opacity=".6"/>';
  s += circle(320, 820, 5, SKINS, false, 1.4);   // السُرة
  s += stomach(t, o.st);
  s += bougie(o.boug || 0, t);
  if (o.ports) for (var i = 0; i < PORTS.length; i++) s += port(PORTS[i][0], PORTS[i][1], typeof o.ports === "number" ? o.ports : o.ports[i], o.closed);
  if (o.tools) { var k = clamp(o.tools); s += op(k, scope(PORTS[0], [lerp(320, 330, k), lerp(845, 700, k)], t) + grasper(PORTS[1], [lerp(165, 250, k), lerp(610, 560, k)], t) + grasper(PORTS[3], [lerp(508, 440, k), lerp(565, 520, k)], t + 1)); }
  if (o.stap != null) s += stapler(o.stap, o.open || 0, t);
  return s;
}
function bananaI(x, y, s) { return G(x, y, s, shape("M-60 -20 C-40 40 40 50 70 -10 C60 -4 40 30 0 22 C-30 16 -50 -4 -60 -20 Z", "#f2cf4a", true, 2.4) + line(-60, -20, -66, -30, "#6b5a2a", 5), 0); }
function glass(x, y, s, lv, col) { return G(x, y, s, clipStr("M-40 -70 L40 -70 L32 70 L-32 70 Z", '<rect x="-50" y="' + f(70 - 140 * lv) + '" width="100" height="160" fill="' + (col || FOOD) + '" opacity=".85"/>') + shape("M-40 -70 L40 -70 L32 70 L-32 70 Z", "none", false, 2.6) + '<path d="M-28 -50 L-22 50" stroke="#fff" stroke-width="4" opacity=".7"/>'); }
// أوضة العمليات بمريض راجل نايم (من غير بطن كبيرة)
function manLying(t, o) {
  o = o || {}; var br = Math.sin(t * 1.6) * 3, s = "";
  s += shape("M70 " + TY + " C80 " + (TY - 50) + " 120 " + (TY - 52) + " 150 " + (TY - 40) + " C200 " + (TY - 46 - br) + " 380 " + (TY - 56 - br) + " 410 " + (TY - 50) + " C420 " + (TY - 44) + " 430 " + (TY - 36) + " 436 " + (TY - 30) + " L436 " + TY + " Z", SHEET, true, 2.4);
  s += R(430, TY - 34, 26, 26, SKINB, 2, 6) + E(HX, HY, 36, 32, SKINB, 2.4);
  s += '<path d="M' + (HX + 2) + ' ' + (HY - 30) + ' q6 -14 14 -4 q-2 6 -6 8" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2"/>';
  s += '<path d="M' + (HX + 10) + ' ' + (HY - 26) + ' C' + (HX + 50) + ' ' + (HY - 20) + ' ' + (HX + 54) + ' ' + (HY + 30) + ' ' + (HX + 18) + ' ' + (HY + 34) + ' C' + (HX + 26) + ' ' + (HY + 10) + ' ' + (HX + 24) + ' ' + (HY - 6) + ' ' + (HX + 6) + ' ' + (HY - 14) + ' Z" fill="' + CAP + '" stroke="' + INK + '" stroke-width="2"/>';
  s += '<path d="M' + (HX - 20) + ' ' + (HY - 18) + ' q6 4 12 0" stroke="' + INK + '" stroke-width="2.2" fill="none"/>' + '<path d="M' + (HX - 22) + ' ' + (HY - 28) + ' q8 -5 15 -1" stroke="' + INK + '" stroke-width="2" fill="none" stroke-linecap="round"/>';
  if (o.mask) s += G(HX - 30, HY + 2, 1, '<path d="M-14 -14 Q-24 0 -14 16 L8 12 Q12 0 8 -12 Z" fill="#cfe3e6" fill-opacity=".9" stroke="' + INK + '" stroke-width="2.2"/>' + tube([[-16, 4], [-60, 10], [-90, -30]], 6, "#9fc1c9"));
  s += '<path d="M430 ' + (TY - 26) + ' C410 ' + (TY - 14) + ' 380 ' + (TY - 12) + ' 350 ' + (TY - 10) + '" stroke="' + INK + '" stroke-width="18" stroke-linecap="round" fill="none"/><path d="M430 ' + (TY - 26) + ' C410 ' + (TY - 14) + ' 380 ' + (TY - 12) + ' 350 ' + (TY - 10) + '" stroke="' + SKINB + '" stroke-width="14" stroke-linecap="round" fill="none"/>';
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
shot(0, camMove([320, 560, 1.0], [330, 560, 1.12]), function (u, d, t) {
  var k = ease((u - 0.8) / 1.6), s = abd(t, { st: { split: true, tint: k } });
  s += '<path d="' + poly(CUT) + '" stroke="' + ORANGE + '" stroke-width="3.4" fill="none" stroke-dasharray="10 8" opacity="' + f(ease((u - 0.4) / 0.5)) + '"/>';
  s += op(k, nb(ar(Math.round(80 * k)) + "٪", 430, 560, 1, 26));
  var inc = ease((u - 3.2) / 0.6); if (inc > 0) s += line(320, 330, 320, lerp(330, 860, inc), BLOOD, 5, ' stroke-dasharray="14 8"') + crossMark(320, 600, 2, (u - 3.9) / 0.4);
  return s + tag("تكميم المعدة", 320, 280, (u - 0.2) / 0.4, ORANGE, 30);
});
// 1: اللغز: بيقصّها إزاي؟ وليه الجوع بيختفي؟
shot(1, camMove([330, 520, 1.25], [330, 500, 1.35]), function (u, d, t) {
  var s = abd(t, { st: {}, brain: ease((u - 1.4) / 0.4) });
  s += qMark(345, 540, (u - 0.2) / 0.3, t, 0.7) + qMark(430, 200, (u - 1.5) / 0.3, t, 0.55);
  return s + tag("بتتقص إزاي؟", 330, 690, (u - 0.5) / 0.4, ORANGE, 26) + tag("الجوع؟", 200, 230, (u - 1.7) / 0.4, BLUE, 26);
});
// 2: المعدة كيس، وبتتملى لحد لتر ونص
shot(2, camMove([350, 560, 1.45], [350, 540, 1.55]), function (u, d, t) {
  var s = abd(t, { st: { fill: ease((u - 0.8) / 2.6) } });
  s += label(470, 380, 560, 300, "المعدة", OLIVE, ease((u - 0.2) / 0.5), 24);
  return s + nb("١٫٥ لتر", 390, 820, (u - 2.6) / 0.4, 24) + tag("زي الكيس", 270, 330, (u - 1.0) / 0.4, ORANGE, 24);
});
// 3: أوضة العمليات: بنج كلي، والمريض نايم
shot(3, camMove([330, 560, 1.15], [400, 600, 1.4]), function (u, d, t) {
  var s = orRoom2(t, { dx: 300, hand: ease((u - 0.3) / 0.8), hx: 120, hy: 150, mask: u > 0.9 });
  s += zzz(HX - 10, HY - 60, t, ease((u - 1.6) / 0.5));
  return s + tag("بنج كلي", 470, 330, (u - 0.5) / 0.4, BLUE, 28);
});
// 4: أربع لخمس فتحات صغيرة، كل واحدة قد عقلة الصباع
shot(4, camMove([320, 640, 1.0], [320, 660, 1.08]), function (u, d, t) {
  var P = [], i; for (i = 0; i < 5; i++) P.push((u - 0.4 - i * 0.45) / 0.3);
  var s = abd(t, { st: {}, ports: P });
  var fin = G(0, 0, 1, R(-30, -70, 60, 160, SKINB, 2.4, 28) + R(-20, -62, 40, 36, "#f6dccb", 1.8, 14) + '<path d="M-26 20 q26 10 52 0 M-26 34 q26 8 52 0" stroke="' + SKINS + '" stroke-width="2" fill="none"/>' + E(70, 10, 18, 9, "#7b7f85", 2.2) + E(70, 10, 9, 4.5, "#2b2b2b", 1.4) + '<path d="M52 40 L88 40 M52 34 v12 M88 34 v12" stroke="' + INK + '" stroke-width="2"/>' + T("≈ ١ سم", 70, 74, 22, INK, 800));
  s += inset(450, 420, 90, fin, (u - 2.8) / 0.4);
  return s + tag("٤ – ٥ فتحات", 200, 330, (u - 1.0) / 0.4, ORANGE, 26);
});
// 5: نفخ البطن بثاني أكسيد الكربون
shot(5, camMove([320, 680, 1.0], [320, 680, 1.05]), function (u, d, t) {
  var g = ease((u - 0.5) / 2.2), s = abd(t, { st: {}, ports: 1, inf: g });
  s += R(30, 760, 70, 200, "#9aa0a6", 2.4, 20) + '<rect x="30" y="760" width="70" height="200" fill="url(#hatch)"/>' + R(50, 730, 30, 36, "#5f6670", 2) + T("CO₂", 65, 880, 24, INK, 900);
  s += tube([[65, 730], [90, 690], [130, 650], [160, 612]], 7, "#d9dcd6") + flow([[65, 730], [90, 690], [130, 650], [160, 612]], t, 5, "#fff", 0.8, 3.5);
  for (var i = 0; i < 4; i++) { var a = i / 4 * 6.283 + 0.6; s += op(g, arrow(320 + Math.cos(a) * 140, 700 + Math.sin(a) * 110, 320 + Math.cos(a) * (180 + 10 * Math.sin(t * 4)), 700 + Math.sin(a) * (150 + 8 * Math.sin(t * 4)), BLUE, 4, 1)); }
  return s + tag("ثاني أكسيد الكربون", 360, 980, (u - 0.6) / 0.4, BLUE, 24) + tag("مساحة", 320, 520, (u - 2.4) / 0.4, OLIVE, 26);
});
// 6: كاميرا من فتحة، وأدوات من الباقي، والدكتور بيتابع على شاشة
shot(6, camMove([320, 640, 1.0], [330, 600, 1.08]), function (u, d, t) {
  var s = abd(t, { st: {}, ports: 1, inf: 1, tools: ease((u - 0.3) / 1.4) });
  var scr = R(-120, -80, 240, 160, SCREEN, 3, 12) + clipStr("M-110 -70 H110 V70 H-110 Z", '<ellipse cx="0" cy="10" rx="120" ry="80" fill="' + STO + '"/><path d="M-90 -10 q30 30 60 0 t60 0 t60 0" stroke="' + STOD + '" stroke-width="3" fill="none"/>' + line(-130, 70, -30, 0, "#9aa0a6", 8) + line(130, 70, 40, -10, "#9aa0a6", 8) + '<ellipse cx="0" cy="0" rx="110" ry="70" fill="url(#glowW)" opacity=".35"/>') + line(0, 80, 0, 120, "#7b7f85", 8);
  s += pbub(470, 250, (u - 2.4) / 0.4, scr);
  s += label(330, 700, 470, 760, "كاميرا", BLUE, ease((u - 0.9) / 0.5), 22) + label(250, 560, 140, 500, "أدوات", OLIVE, ease((u - 1.6) / 0.5), 22);
  return s + tag("شاشة", 470, 380, (u - 2.8) / 0.4, ORANGE, 22);
});
// 7: أنبوبة من البق لحد المعدة، على الجنب الداخلي
shot(7, camMove([320, 300, 1.35], [310, 560, 1.2]), function (u, d, t) {
  var s = abd(t, { st: {}, ports: 1, inf: 1, boug: ease((u - 0.3) / 3.2) });
  return s + label(312, 300, 170, 250, "أنبوبة", BLUE, ease((u - 0.6) / 0.5), 24) + label(296, 520, 160, 600, "الجنب الداخلي", OLIVE, ease((u - 3.0) / 0.5), 22);
});
// 8: الأنبوبة هي المسطرة: ١ سم، وخط القص بيترسم على مقاسها
shot(8, camMove([320, 540, 1.45], [325, 545, 1.55]), function (u, d, t) {
  var s = abd(t, { st: {}, ports: 1, inf: 1, boug: 1 });
  s += '<path d="' + poly(sub(CUT, ease((u - 2.2) / 1.6))) + '" stroke="' + ORANGE + '" stroke-width="3.4" fill="none" stroke-dasharray="10 7"/>';
  var ruler = R(-30, -90, 60, 180, BOUGC, 2.4, 30) + '<path d="M-30 -60 h14 M-30 -30 h22 M-30 0 h14 M-30 30 h22 M-30 60 h14" stroke="' + INK + '" stroke-width="2"/>' + '<path d="M-30 110 H30 M-30 102 v16 M30 102 v16" stroke="' + ORANGE + '" stroke-width="3"/>' + T("١ سم", 0, 146, 24, ORANGE, 900);
  s += inset(450, 400, 80, ruler, (u - 0.9) / 0.4);
  return s + tag("المسطرة", 220, 330, (u - 0.3) / 0.4, ORANGE, 26);
});
// 9: الدبّاسة: بتقص وتدبّس في نفس اللحظة
shot(9, camMove([380, 700, 1.1], [360, 680, 1.25]), function (u, d, t) {
  var k = ease((u - 0.2) / 1.2), s = abd(t, { st: {}, ports: 1, inf: 1, boug: 1 });
  s += op(k, stapler(0, 0.5 + 0.5 * Math.sin(t * 5), t));
  s += label(380, 820, 520, 960, "الدبّاسة", OLIVE, ease((u - 1.0) / 0.5), 24);
  return s + tag("تقص ✂ + تدبّس", 330, 470, (u - 2.2) / 0.4, ORANGE, 24);
});
// 10: تقفل جنب الأنبوبة، وتلات صفوف دبابيس تيتانيوم
shot(10, camMove([350, 680, 1.3], [345, 660, 1.4]), function (u, d, t) {
  var c = ease((u - 0.4) / 0.4), p = 0.2 * ease((u - 0.9) / 0.8), s = abd(t, { st: { split: true, cut: p }, ports: 1, inf: 1, boug: 1, stap: p, open: 1 - c });
  var rows = ""; for (var r = 0; r < 3; r++) { var k = ease((u - 1.8 - r * 0.5) / 0.4); for (var j = 0; j < 5; j++) rows += op(k, '<path d="M' + (-70 + j * 30) + ' ' + (-40 + r * 40) + ' v-10 h18 v10" stroke="' + TIT + '" stroke-width="5" fill="none"/><path d="M' + (-70 + j * 30) + ' ' + (-40 + r * 40) + ' v-10 h18 v10" stroke="' + INK + '" stroke-width="1.2" fill="none"/>'); }
  rows += line(-90, 60, 90, 60, WOUND, 4) + T("٣ صفوف", 0, 100, 22, INK, 800);
  s += inset(450, 400, 90, '<rect x="-110" y="-110" width="220" height="220" fill="' + STOL + '"/>' + rows + '<ellipse cx="0" cy="-20" rx="90" ry="40" fill="url(#glowW)" opacity="' + f(0.3 + 0.2 * Math.sin(t * 5)) + '"/>', (u - 1.5) / 0.4);
  return s + tag("تيتانيوم", 440, 540, (u - 3.0) / 0.4, BLUE, 24);
});
// 11: خطوة ورا خطوة من تحت لفوق، لحد ما المعدة تتقسم نصين
shot(11, camMove([350, 700, 1.15], [340, 420, 1.2]), function (u, d, t) {
  var steps = 4, x = clamp((u - 0.3) / (d - 0.8)) * steps, st = Math.floor(x), fr = x - st, p = 0.2 + 0.8 * Math.min(1, (st + ease(Math.min(1, fr / 0.6))) / steps);
  var open = fr > 0.6 && st < steps ? 0.6 : 0, s = abd(t, { st: { split: true, cut: p }, ports: 1, inf: 1, boug: 1, stap: p, open: open });
  s += arrow(230, 760, 230, lerp(760, 380, ease(u / 2)), ORANGE, 5, 1);
  return s + tag("من تحت لفوق", 190, 820, (u - 0.4) / 0.4, ORANGE, 24) + nb(ar(Math.min(steps + 1, st + 1)), 470, 760, 1, 22);
});
// 12: الجزء الكبير (٨٠٪) بيطلع بره من فتحة
shot(12, camMove([360, 600, 1.0], [380, 660, 1.05]), function (u, d, t) {
  var g = ease((u - 0.3) / 0.6), gone = ease((u - 1.8) / 2.2), s = abd(t, { st: { split: true, cut: 1, grey: g, gone: gone }, ports: 1, inf: 1, boug: 1 });
  s += op(g * (1 - gone), nb("٨٠٪", 430, 540, 1, 26));
  return s + tag("بره البطن", 470, 960, (u - 3.2) / 0.4, OLIVE, 24);
});
// 13: اللي فاضل أنبوبة زي الموزة، ١٥٠ مللي بس
shot(13, camMove([320, 560, 1.3], [310, 560, 1.4]), function (u, d, t) {
  var s = abd(t, { st: { split: true, cut: 1, gone: 1 }, ports: 1, inf: 1, boug: 1 - ease((u - 0.2) / 0.8) });
  s += pbub(450, 420, (u - 0.8) / 0.4, bananaI(0, 0, 1.0));
  s += pbub(430, 660, (u - 2.2) / 0.4, glass(-50, 0, 0.55, 0.9) + glass(60, -40, 1.1, 0.95) + T("١٥٠ مللي", -50, 80, 22, ORANGE, 900) + T("١٫٥ لتر", 60, 60, 22, GREY, 800));
  return s + label(310, 520, 160, 470, "الكُم", OLIVE, ease((u - 0.5) / 0.5), 24);
});
// 14: صبغة زرقا جوه الكُم: مفيش تسريب
shot(14, camMove([320, 560, 1.35], [320, 560, 1.45]), function (u, d, t) {
  var s = abd(t, { st: { split: true, cut: 1, gone: 1, dye: ease((u - 0.8) / 2.0) }, ports: 1, inf: 1 });
  for (var i = 0; i < 4; i++) s += check(380, 380 + i * 110, (u - 2.8 - i * 0.3) / 0.3).replace('<g transform', '<g transform') ;
  return s + tag("صبغة زرقا", 180, 330, (u - 0.6) / 0.4, BLUE, 24) + tag("مفيش تسريب", 360, 840, (u - 4.0) / 0.4, OLIVE, 24);
});
// 15: الأدوات تطلع، والفتحات تتقفل بغرز، ساعة لساعتين
shot(15, camMove([320, 660, 1.0], [320, 640, 1.06]), function (u, d, t) {
  var out = ease((u - 0.2) / 1.0), cl = u > 1.6, s = abd(t, { st: { split: true, cut: 1, gone: 1 }, ports: cl ? PORTS.map(function (q, i) { return (u - 1.6 - i * 0.25) / 0.3; }) : 1, closed: cl, tools: 1 - out, inf: 1 - out });
  s += pbub(480, 300, (u - 3.0) / 0.4, card(-110, -110, 220, 220) + clockC(0, -10, 70, (t * 0.25) % 1, t, BLUE) + T("١ – ٢ ساعة", 0, 90, 22, INK, 900));
  return s + tag("غرز صغيرة", 170, 960, (u - 2.0) / 0.4, OLIVE, 24);
});
// 16: ليه الجوع بيقل؟ القاع بيعمل هرمون الجريلين
shot(16, camMove([380, 450, 1.3], [400, 420, 1.45]), function (u, d, t) {
  var fade = 1 - ease((u - 4.6) / 1.2), gl = ease((u - 2.0) / 0.6) * fade, s = abd(t, { st: { split: true, cut: 1, ghost: fade, fundusGlow: gl * (0.6 + 0.3 * Math.sin(t * 5)) } });
  if (gl > 0) for (var i = 0; i < 10; i++) { var p = (t * 0.5 + i / 10) % 1, a = i * 2.4; s += op(gl * (1 - p), circle(FUNDUS[0] + Math.cos(a) * p * 140, FUNDUS[1] + Math.sin(a) * p * 110, 7, "#f29a3e", false, 1.4)); }
  s += qMark(250, 260, (u - 0.2) / 0.3, t, 0.5);
  return s + label(430, 340, 540, 230, "القاع", OLIVE, ease((u - 1.6) / 0.5), 24) + tag("جريلين = هرمون الجوع", 420, 640, (u - 3.0) / 0.4, ORANGE, 22);
});
// 17: معدة أصغر، وإشارة جوع أقل للمخ
shot(17, camMove([320, 520, 1.0], [320, 360, 1.2]), function (u, d, t) {
  var s = abd(t, { st: { split: true, cut: 1, gone: 1 }, brain: 1, brainGlow: 0.5 - 0.35 * ease((u - 1.5) / 1.5) });
  var P = [[310, 560], [306, 420], [312, 300], [318, 240], [320, 150]], n = Math.round(lerp(6, 2, ease((u - 1.4) / 1.4)));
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
shot(20, camMove([340, 560, 1.0], [340, 560, 1.06]), function (u, d, t) {
  var s = abd(t, { st: { split: true, cut: 1, gone: 1 }, ports: 1, closed: true });
  var jar = R(-70, -90, 140, 180, "#dfeaee", 2.6, 20) + R(-76, -104, 152, 22, "#9aa0a6", 2.4, 6) + G(10, 30, 0.42, clipStr(RIGHT_D, shape(STO_D, GREYP, true, 3)).replace(/^/, '<g transform="translate(-420 -540)">') + '</g>');
  s += pbub(520, 300, (u - 0.2) / 0.4, jar);
  s += op(ease((u - 1.2) / 0.5), '<path d="M450 330 C380 300 360 360 360 420" stroke="' + INK + '" stroke-width="6" fill="none" stroke-dasharray="12 8"/>' + arrow(362, 400, 360, 430, INK, 6, 1)) + crossMark(400, 340, 1.2, (u - 2.0) / 0.4);
  return s + tag("مش بترجع", 320, 960, (u - 2.4) / 0.4, ORANGE, 28);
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
  s += zizo(190, 760, 0.45, t, { hand: [60, -320] });
  s += op(ease((u - 2.6) / 0.4), '<path d="M300 700 C340 560 400 520 440 520" stroke="' + ORANGE + '" stroke-width="5" fill="none" stroke-dasharray="12 8"/>' + arrow(430, 520, 446, 520, ORANGE, 5, 1));
  return s + tag("تقيل جدًا", 190, 380, (u - 0.6) / 0.4, ORANGE, 26);
});
// 23: خسّوا كفاية… والخطوة التانية ماحصلتش
shot(23, camMove([330, 620, 1.05], [320, 600, 1.0]), function (u, d, t) {
  var s = stairs(t, u, 1) + crossMark(450, 740, 2.2, (u - 2.8) / 0.4);
  var w = counter(u, 0.4, 2.4, 160, 105);
  s += R(110, 715, 160, 45, "#f8f2e4", 2.4, 10) + T(ar(w) + " كجم", 190, 748, 24, INK, 900);
  s += zizo(190, 715, 0.42, t, { smile: u > 1.2, hand: [70, -260] });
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
