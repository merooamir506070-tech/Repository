var NIGHTW = "#3b4660", NIGHTF = "#5a5048", BEDC = "#8c6a4a", SHEETC = "#e9e4d6", BLANK = "#7e9cc4", BLANKD = "#5f7ea6", PILLOW = "#f4efe0";
var MUSR = "#c4524a", NERVE = "#f2c14e", FUR = "#7a5230", FURD = "#5c3c22", FACE = "#c9a07a", LEAF = "#6f8f4a", LEAFD = "#55733a", BARK = "#7a5a3a";
var BEDY = 640, SX = 340, SS = 2.8;   // سطح المرتبة، ومكان ومقاس النايم (الحوض)

POSE.SITUP = { tr: -130, th1: 0, sh1: 0, th2: -3, sh2: 2, ua1: 70, fa1: 40, ua2: 100, fa2: 60, hd: -20 };
POSE.FLAIL = { tr: -110, th1: 40, sh1: 120, th2: 70, sh2: 30, ua1: -60, fa1: -120, ua2: -150, fa2: -100, hd: 10 };
POSE.SLIP = { tr: -110, th1: 50, sh1: 80, th2: 140, sh2: 120, ua1: -40, fa1: -90, ua2: -140, fa2: -170, hd: 20 };

// ══ أوضة نوم بالليل: شباك بقمر، وسرير، وساعة ══
function bedroom(t, o) {
  o = o || {}; var s = paper() + R(-600, -600, 1840, 1300 + BEDY, NIGHTW, 0) + '<rect x="-600" y="-600" width="1840" height="' + (1300 + BEDY) + '" fill="url(#hatchW)" opacity=".12"/>';
  s += R(-600, FY, 1840, 700, NIGHTF, 0) + '<rect x="-600" y="' + FY + '" width="1840" height="700" fill="url(#hatch)" opacity=".5"/>' + line(-600, FY, 1240, FY, INK, 3);
  // شباك وقمر ونجوم
  s += R(380, 170, 200, 240, "#1f2740", 3, 6);
  for (var i = 0; i < 9; i++) { var tw = 0.4 + 0.6 * Math.abs(Math.sin(t * 1.3 + i * 1.7)); s += op(tw, circle(395 + hash(i) * 170, 185 + hash(i + 9) * 200, 2.4, "#fff8d8", false, 0)); }
  s += circle(520, 230, 30, "#f6e7a8", false, 2) + circle(532, 222, 26, "#1f2740", false, 0);
  s += line(480, 170, 480, 410, INK, 4) + line(380, 290, 580, 290, INK, 4);
  s += shape("M370 160 C380 260 360 360 372 430 L340 430 C330 330 346 240 340 160 Z", "#b5838a", true, 2.4) + shape("M590 160 C580 260 600 360 588 430 L620 430 C630 330 614 240 620 160 Z", "#b5838a", true, 2.4);
  // ساعة صغيرة على الحيطة
  if (o.clock !== 0) s += wallClock(200, 260, 44, t, 0.6);
  // السرير
  s += R(40, BEDY - 150, 34, 330, BEDC, 2.6, 6) + '<rect x="40" y="' + (BEDY - 150) + '" width="34" height="330" fill="url(#hatch)" opacity=".5"/>';
  s += R(60, BEDY, 560, 50, SHEETC, 2.6, 10) + R(60, BEDY + 50, 560, 70, BEDC, 2.6, 4) + '<rect x="60" y="' + (BEDY + 50) + '" width="560" height="70" fill="url(#hatch)" opacity=".5"/>';
  s += R(70, BEDY + 120, 22, 60, BEDC, 2.2, 3) + R(588, BEDY + 120, 22, 60, BEDC, 2.2, 3);
  s += E(120, BEDY - 8, 62, 22, PILLOW, 2.4);
  return s;
}
function blanket(t, k) {
  var b = Math.sin(t * 1.2) * 3, x0 = SX - 40;
  return shape("M" + x0 + " " + f(BEDY - 46 + b) + " C" + (x0 + 80) + " " + f(BEDY - 60 + b) + " " + (x0 + 200) + " " + f(BEDY - 44) + " 612 " + f(BEDY - 40) + " L630 " + (BEDY + 60) + " L" + (x0 - 20) + " " + (BEDY + 60) + " Z", BLANK, true, 2.6)
    + '<path d="M' + (x0 + 30) + ' ' + (BEDY - 40) + ' q40 30 20 90 M' + (x0 + 160) + ' ' + (BEDY - 44) + ' q30 30 10 90" stroke="' + BLANKD + '" stroke-width="2.4" fill="none"/>';
}
// النايم على السرير: o.up (0..1 بيقوم مخضوض)، o.eyes، o.jx (نطة لفوق)، o.blank
function sleeper(t, o) {
  o = o || {}; var up = o.up || 0, br = Math.sin(t * 1.6) * 1.2;
  var P = lerpPose(POSE.LIE, POSE.SITUP, up), y = BEDY - 13 * SS - (o.jx || 0) + br * (1 - up);
  var s = person(SX, y, SS, P, { eyes: o.eyes || 0, mouth: o.mouth || 0 });
  if (o.blank !== 0) s += blanket(t);
  if (!o.eyes && up < 0.2) s += zzz(150, BEDY - 110, t, 1, "#cfe0ff");
  return s;
}
// نقطة من جسم النايم (local → world)
function SP(p) { return [SX + p[0] * SS, BEDY - 13 * SS + p[1] * SS]; }

// ══ الجسم بالأشعة نايم على السرير (راسه على المخدة، وشه لفوق) — إحداثيات بالنسبة لسطح المرتبة BEDY ══
// o: xr (0..1)، relax (0..1 العضلات بتهدى واحدة واحدة)، hr (سرعة القلب)، br (سرعة النفس)، bs (جذع المخ منوّر)، zap (0..1)، flash، jx (نطة)
var XB = "#1c2833", XL = "#9fd0e6";
var XP = { brain: [104, -50], bs: [128, -30], heart: [222, -58], lung1: [200, -62], lung2: [236, -60] };
function bodyX(t, o) {
  o = o || {}; var xr = clamp(o.xr == null ? 1 : o.xr), rl = o.relax || 0, g = "";
  if (xr <= 0) return "";
  var sil = function (fill, st) {
    var q = "";
    q += tube([[392, -28], [500, -30]], 46, fill) + tube([[500, -28], [598, -22]], 32, fill);                       // رجل
    q += shape("M592 -10 C590 -40 598 -66 612 -70 C622 -70 624 -50 620 -10 Z", fill, false, 2.4);                 // رجل (القدم لفوق)
    q += shape("M158 -6 C148 -40 154 -82 186 -88 C240 -98 290 -84 322 -78 C352 -74 376 -66 398 -58 L404 -6 Z", fill, false, 2.6);   // الجسم
    q += tube([[138, -40], [166, -40]], 28, fill);                                                                // رقبة
    q += circle(108, -46, 36, fill, false, 2.6) + shape("M96 -80 C100 -96 112 -100 116 -84 Z", fill, false, 2);   // راس ومناخير
    q += tube([[182, -46], [268, -34], [346, -32]], 20, fill) + circle(352, -32, 11, fill, false, 2);            // دراع على جنبه
    return q;
  };
  g += '<g opacity="' + f(xr) + '">' + sil(XB).split('stroke="' + INK + '"').join('stroke="' + XL + '"') + '<g opacity=".25">' + sil("url(#hatchW)") + '</g>';
  // عضلات: فخد، سمانة، ضهر، بطن، دراع، كتف، رقبة
  var MS = [[[446, -30], 46, 17], [[548, -26], 40, 12], [[270, -16], 70, 9], [[300, -64], 36, 10], [[226, -40], 34, 8], [[306, -33], 30, 7], [[150, -40], 12, 9]];
  MS.forEach(function (q, i) { var rr = clamp(rl * 8 - i), col = rr > 0.5 ? "#ead2cc" : MUSR; g += op(1 - rr * 0.5, E(q[0][0], q[0][1], q[1], q[2], col, 1.6) + (rr < 0.5 ? '<path d="M' + (q[0][0] - q[1] * 0.7) + ' ' + q[0][1] + ' h' + f(q[1] * 1.4) + '" stroke="#f2a59b" stroke-width="2"/>' : "")); });
  // رئتين بتتنفس، وقلب بينبض
  var bp = 1 + 0.12 * Math.sin(t * (o.br || 2.4)), hp = 1 + 0.28 * Math.max(0, Math.sin(t * (o.hr || 7)));
  g += E(XP.lung1[0], XP.lung1[1], 26 * bp, 15 * bp, "#9fc6d6", 1.8) + E(XP.lung2[0], XP.lung2[1], 22 * bp, 14 * bp, "#9fc6d6", 1.8);
  g += heart(XP.heart[0], XP.heart[1] + 4, 0.62 * hp, "#d8504a");
  // المخ وجذع المخ والحبل الشوكي والأعصاب
  g += E(XP.brain[0], XP.brain[1], 26, 22, BRAIN, 1.8) + '<path d="M92 -58 q10 -6 20 0 M96 -44 q10 -6 18 2" stroke="' + BRAIND + '" stroke-width="2" fill="none"/>';
  if (o.bs) g += '<circle cx="' + XP.bs[0] + '" cy="' + XP.bs[1] + '" r="' + f(20 + 2 * Math.sin(t * 8)) + '" fill="url(#glowO)"/>';
  g += '<path d="M120 -36 L134 -24" stroke="' + (o.bs ? "#ffb347" : BRAIND) + '" stroke-width="7" stroke-linecap="round"/>';
  var CORD = [[134, -24], [200, -14], [300, -12], [390, -16]], LEG = [[390, -16], [500, -24], [596, -20]], ARM = [[160, -20], [230, -36], [340, -32]];
  [CORD, LEG, ARM].forEach(function (P) { g += '<path d="' + smooth(P) + '" stroke="' + NERVE + '" stroke-width="2.4" fill="none" opacity=".9"/>'; });
  if (o.zap) [CORD.concat(LEG.slice(1)), [[134, -24], [160, -20]].concat(ARM.slice(1))].forEach(function (P, w) { for (var i = 0; i < 5; i++) { var p = ((t * 1.3 + i / 5 + w * 0.1) % 1) * clamp(o.zap * 1.5), q = along(P, p); g += '<circle cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" r="14" fill="url(#glowO)"/>' + circle(q[0], q[1], 4, "#fff3b0", false, 1); } });
  if (o.flash) g += op(o.flash * 0.7, sil("#ffe27a"));
  g += '</g>';
  return G(0, BEDY - (o.jx || 0), 1, g);
}
function XW(p) { return [p[0], BEDY + p[1]]; }
// أوضة متغمّقة شوية عشان الأشعة تبان
function dim(k) { return '<rect x="-600" y="-600" width="1840" height="2300" fill="#10141c" opacity="' + f(0.45 * k) + '"/>'; }

