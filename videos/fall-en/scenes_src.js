// حلم الوقعة: مشهد لكل سطر (0 لـ22)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص (320, 522).
// رسومات مشتركة: أوضة النوم bedroom() + sleeper()، وجسم النايم بالأشعة على نفس السرير (xray)، وقطاع الراس headSec() لجذع المخ، وسطح العمارة في الحلم dream().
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

// ══ الحلم: سما بالليل وعمارات وسحاب على الأطراف. dy بيحرك الشبابيك لفوق (وقعة) ══
function dreamBg(t, dy) {
  dy = dy || 0; var s = '<rect x="-600" y="-600" width="1840" height="2300" fill="#2a3150"/>';
  for (var i = 0; i < 40; i++) { var tw = 0.3 + 0.7 * Math.abs(Math.sin(t * 1.1 + i * 2.3)); s += op(tw, circle(-100 + hash(i) * 840, -100 + hash(i + 40) * 700, 1.6 + hash(i + 3) * 1.6, "#fff8d8", false, 0)); }
  s += circle(470, 170, 46, "#f6e7a8", false, 2.4) + '<circle cx="470" cy="170" r="90" fill="url(#glowW)" opacity=".35"/>';
  // عمارات بعيدة
  var B = [[-40, 140, 420], [110, 120, 300], [250, 150, 520], [420, 130, 360], [560, 140, 460], [680, 120, 300]];
  B.forEach(function (b, j) {
    var top = 1045 - b[2] - 200, h = 2000;
    s += R(b[0], top, b[1], h, j % 2 ? "#3c4566" : "#353d5c", 2, 0);
    for (var r = 0; r < 30; r++) for (var c = 0; c < 3; c++) {
      var wy = top + 30 + r * 56 - ((dy * 1) % 56) - Math.floor(dy / 56) * 0, on = hash(j * 97 + r * 7 + c + Math.floor((dy + r * 56) / 56) * 13) > 0.55;
      var yy = wy; if (yy < top + 10) continue; if (yy > 1100) break;
      s += R(b[0] + 18 + c * (b[1] - 36) / 2.6, yy, 22, 30, on ? "#f2d27a" : "#2a3150", 1.4, 2);
    }
  });
  return s;
}
function dreamEdge(t) {   // سحاب حلم على الأطراف
  var s = "";
  for (var i = 0; i < 14; i++) { var a = i / 14 * 6.283 + t * 0.15; s += '<circle cx="' + f(320 + Math.cos(a) * 470) + '" cy="' + f(522 + Math.sin(a) * 640) + '" r="' + f(170 + 20 * Math.sin(t + i)) + '" fill="#d9d2ec" opacity=".55"/>'; }
  return s;
}
// سطح العمارة القريبة: من x=-200 لـ ex، والسطح على y
function roof(ex, y) {
  var s = R(-300, y, ex + 300, 1400, "#4b4560", 2.6, 0) + '<rect x="-300" y="' + y + '" width="' + (ex + 300) + '" height="1400" fill="url(#hatchW)" opacity=".12"/>';
  s += R(-300, y - 26, ex + 310, 26, "#6c6480", 2.6, 2);
  for (var r = 0; r < 6; r++) for (var c = 0; c < 4; c++) s += R(-60 + c * 110, y + 50 + r * 110, 50, 66, (r + c) % 3 ? "#2a3150" : "#f2d27a", 1.8, 3);
  s += R(40, y - 120, 70, 94, "#6c6480", 2.4, 2) + line(75, y - 120, 75, y - 170, INK, 3) + line(55, y - 160, 95, y - 160, INK, 3);   // دش
  return s;
}
// شخص بيقع: بيلف وهدومه بتترفرف وخطوط ريح لفوق
function faller(x, y, s, t, spin) {
  var P = lerpPose(POSE.FLAIL, POSE.SLIP, 0.5 + 0.5 * Math.sin(t * 6));
  var g = '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(spin) + ')">' + person(0, 0, s, P, { eyes: 1, mouth: 1 }) + '</g>';
  for (var i = 0; i < 7; i++) { var p = (t * 2.2 + hash(i)) % 1, xx = x - 120 + hash(i + 5) * 240, yy = y + 200 - p * 420; g += op(Math.sin(p * 3.14) * 0.8, line(xx, yy, xx, yy + 70, "#cfd8f0", 3)); }
  return g;
}

// ══ قطاع الراس بجذع المخ ══
var HX = 300, HY = 470, HSC = 1.05;
function BSp() { return HP(HX, HY, HSC, [-24, 150]); }
function brainView(t, o) {
  o = o || {}; var s = paper() + headPro(HX, HY, HSC, t, {}), b = BSp(), gk = o.bs || 0;
  if (gk > 0) s += '<circle cx="' + f(b[0]) + '" cy="' + f(b[1]) + '" r="' + f(70 + 8 * Math.sin(t * 5)) + '" fill="url(#glowO)" opacity="' + f(gk) + '"/>' + G(HX, HY, HSC, '<path d="M-20 46 C-26 90 -14 110 -26 140 C-34 166 -36 190 -40 214 L-6 216 C-2 190 6 168 14 140 C24 110 22 86 20 50 Z" fill="#ff9a4a" stroke="' + INK + '" stroke-width="2.4" opacity="' + f(gk * 0.75) + '"/>');
  return s;
}
// عين صغيرة بتراقب (رادار)
function watchEye(x, y, s, t, k) {
  k = pop(k); if (k <= 0) return ""; var lx = Math.sin(t * 2.4) * 8;
  return G(x, y, s * k, '<path d="M-40 0 Q0 -36 40 0 Q0 36 -40 0 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + circle(lx, 0, 15, BLUE, false, 2) + circle(lx, 0, 7, INK, false, 0) + circle(lx + 4, -4, 3, "#fff", false, 0));
}
// ميزان مية (توازن)
function level(x, y, s, t, tilt) {
  var a = tilt || 0, bx = Math.sin(t * 2) * 6 + a * 3;
  return G(x, y, s, R(-90, -20, 180, 40, "#9fc6d6", 3, 20) + line(-14, -20, -14, 20, INK, 2) + line(14, -20, 14, 20, INK, 2) + E(bx, 0, 13, 11, "#f8f2e4", 2), a);
}
// إشارات من الجسم طالعة للمخ (من تحت الرقبة لجذع المخ)
function upSignals(t, k, weak) {
  var b = BSp(), s = "", P = [[b[0] - 20, 1100], [b[0] - 14, 900], [b[0] - 4, b[1] + 40]];
  s += '<path d="' + smooth(P) + '" stroke="' + NERVE + '" stroke-width="10" fill="none" opacity=".5" stroke-linecap="round"/>';
  for (var i = 0; i < 5; i++) { var p = (t * 0.6 + i / 5) % 1, q = along(P, p); s += op(k * (weak ? 0.35 + 0.3 * (1 - p) : 1), circle(q[0], q[1], weak ? 6 : 10, weak ? "#e6e0d0" : MUSR, false, 1.6)); }
  return s;
}
// كهربا نازلة من جذع المخ لتحت
function downZap(t, k) {
  var b = BSp(), s = "", P = [[b[0] - 4, b[1] + 20], [b[0] - 14, 900], [b[0] - 20, 1100]];
  if (k <= 0) return "";
  s += '<path d="' + smooth(P) + '" stroke="' + NERVE + '" stroke-width="12" fill="none" stroke-linecap="round"/>';
  for (var i = 0; i < 7; i++) { var p = ((t * 2 + i / 7) % 1) * clamp(k * 1.5), q = along(P, p); s += '<circle cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" r="20" fill="url(#glowO)"/>' + bolt(q[0], q[1], 0.5); }
  return s;
}
function bolt(x, y, s) { return G(x, y, s, shape("M6 -40 L-18 6 L0 6 L-8 40 L20 -8 L2 -8 Z", "#ffd84a", false, 2.4)); }

// ══ نايمين صغيرين (سرير صغير من فوق الجنب) ══
function miniBed(x, y, s, t, jerk) {
  var j = jerk ? Math.max(0, Math.sin(t * 9)) * 8 : 0;
  return G(x, y, s, R(-50, 0, 100, 20, SHEETC, 2, 4) + R(-50, 20, 100, 14, BEDC, 2, 2) + E(-34, -4, 14, 7, PILLOW, 1.6) + circle(-32, -14 - j, 11, SKINB, false, 1.8) + shape("M-20 " + f(-6 - j * 0.6) + " L46 -6 L46 4 L-20 4 Z", BLANK, false, 1.8) + (jerk ? T("!", 20, -30 - j, 30, ORANGE, 900) : zzz(10, -20, t, 0.8, BLUE)));
}
// قاعة طلبة: راس وكتف وإيد مرفوعة
function student(x, y, s, t, up, i) {
  var a = up ? -150 + Math.sin(t * 3 + i) * 6 : 100;
  return G(x, y, s, (up ? '<path d="M8 -2 L' + f(8 + Math.cos(a * Math.PI / 180) * -6) + ' -44" stroke="' + INK + '" stroke-width="8" stroke-linecap="round"/><path d="M8 -2 L' + f(8 + Math.cos(a * Math.PI / 180) * -6) + ' -44" stroke="' + SKINB + '" stroke-width="5" stroke-linecap="round"/>' : "") + shape("M-16 14 C-16 -4 16 -4 16 14 Z", up ? ORANGE : PUTTY, false, 1.6) + circle(0, -12, 10, SKINB, false, 1.6));
}
// فنجان قهوة ببخار
function coffee(x, y, s, t) {
  var g = shape("M-40 -40 L40 -40 L32 30 C30 40 -30 40 -32 30 Z", "#f4efe0", true, 2.6) + '<path d="M40 -26 C66 -26 66 14 36 12" stroke="' + INK + '" stroke-width="5" fill="none"/>' + E(0, -40, 40, 8, "#6b4426", 2) + E(0, 44, 60, 10, "#f4efe0", 2.4);
  for (var i = 0; i < 3; i++) { var p = (t * 0.6 + i / 3) % 1; g += op(Math.sin(p * 3.14), '<path d="M' + (-16 + i * 16) + ' ' + f(-54 - p * 60) + ' q10 -14 0 -28 q-10 -14 0 -28" stroke="' + GREY + '" stroke-width="3.4" fill="none" stroke-linecap="round"/>'); }
  return G(x, y, s, g);
}
function stressCloud(x, y, s, t) {
  var g = ""; [[-50, 0, 40], [0, -18, 50], [52, 0, 40], [0, 20, 40]].forEach(function (c) { g += circle(c[0], c[1], c[2], "#6c6f7c", false, 2.4); });
  [[-50, 0, 37], [0, -18, 47], [52, 0, 37], [0, 20, 37]].forEach(function (c) { g += '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + c[2] + '" fill="#6c6f7c"/>'; });
  g += G(-10 + Math.sin(t * 9) * 2, 70, 0.9, shape("M6 -30 L-14 4 L0 4 L-8 34 L18 -6 L2 -6 Z", "#ffd84a", false, 2.2));
  g += '<path d="M-30 -6 l10 8 l10 -8 l10 8 l10 -8 l10 8" stroke="#fff" stroke-width="3" fill="none"/>';
  return G(x, y + Math.sin(t * 2) * 4, s, g);
}
// ══ شجرة قديمة بفرع طويل، وقرد بدائي نايم عليه ══
var BRY = 560;   // الفرع
function forest(t, shakeK) {
  var s = '<rect x="-600" y="-600" width="1840" height="2300" fill="#2f3a33"/>' + '<rect x="-600" y="-600" width="1840" height="2300" fill="url(#hatchW)" opacity=".06"/>';
  s += circle(500, 150, 40, "#f6e7a8", false, 2.2) + '<circle cx="500" cy="150" r="90" fill="url(#glowW)" opacity=".3"/>';
  for (var i = 0; i < 6; i++) s += R(-60 + i * 140 + hash(i) * 40, 200, 34, 1200, "#26302a", 0, 0);
  s += R(-600, 980, 1840, 400, "#26302a", 0);
  // جذع الشجرة الكبيرة والفرع
  var sh = (shakeK || 0) * Math.sin(t * 22) * 5;
  s += shape("M20 1100 C40 800 30 600 50 300 L150 300 C140 600 150 800 170 1100 Z", BARK, true, 2.8);
  s += '<g transform="translate(0 ' + f(sh) + ')">' + shape("M140 " + (BRY - 20) + " C300 " + (BRY - 30) + " 460 " + (BRY - 10) + " 620 " + (BRY - 2) + " L620 " + (BRY + 14) + " C460 " + (BRY + 10) + " 300 " + (BRY + 24) + " 140 " + (BRY + 30) + " Z", BARK, true, 2.6);
  for (var j = 0; j < 4; j++) { var lx = 260 + j * 110, sw = Math.sin(t * 1.5 + j) * 4; s += G(lx + sw, BRY - 4, 1, E(0, -16, 30, 14, LEAF, 2) + E(24, -8, 22, 10, LEAFD, 2)); }
  s += '</g>';
  // ورق فوق
  [[60, 260], [160, 220], [300, 180], [-20, 330], [240, 290]].forEach(function (c, k) { s += circle(c[0] + Math.sin(t + k) * 4, c[1], 80, k % 2 ? LEAF : LEAFD, true, 2.4); });
  return s;
}
// قرد بدائي: o.grab (0..1 بيمسك في الفرع)، o.jerk، o.awake
function ape(x, y, s, t, o) {
  o = o || {}; var br = Math.sin(t * 1.6) * 1.5, j = o.jerk ? Math.max(0, Math.sin(t * 14)) * 10 * o.jerk : 0, gr = clamp(o.grab || 0), g = "";
  // رجل ودراع بعيدين متدليين
  var hangA = [[-30, 6], [-36, 50 - gr * 30], [-30, 90 - gr * 70]];
  g += tube([[34, 8], [44, 46], [56, 74]], 14, FURD) + E(58, 78, 10, 7, FACE, 1.8);
  // الجسم مستلقي على بطنه على الفرع
  g += E(0, -12 - br - j, 64, 28, FUR, 2.6) + '<ellipse cx="0" cy="' + f(-12 - br - j) + '" rx="64" ry="28" fill="url(#hatch)" opacity=".4"/>';
  // دراع قريب: متدلي، أو بيلف حوالين الفرع
  var A = gr > 0 ? [[-34, -6 - j], [-46, 16 - j * 0.5], [lerp(-30, -54, gr), lerp(90, 22, gr)]] : hangA;
  g += tube(A, 14, FUR) + E(A[2][0], A[2][1], 10, 8, FACE, 1.8);
  // راس
  var hy = -22 - br - j;
  g += G(-72, hy, 1, circle(0, 0, 26, FUR, true, 2.6) + E(-14, 6, 16, 13, FACE, 2) + circle(-20, 2, 2, INK, false, 0) + circle(-12, 2, 2, INK, false, 0) + (o.awake ? E(-8, -6, 6, 6, "#fff", 1.6) + circle(-8, -6, 2.6, INK, false, 0) + E(-22, -6, 6, 6, "#fff", 1.6) + circle(-22, -6, 2.6, INK, false, 0) : '<path d="M-26 -6 q5 4 10 0 M-14 -6 q5 4 10 0" stroke="' + INK + '" stroke-width="2.2" fill="none"/>') + circle(14, -4, 8, FACE, false, 1.8) + '<path d="M-18 14 q6 3 10 0" stroke="' + INK + '" stroke-width="1.8" fill="none"/>');
  // رجل قريبة
  g += tube([[44, 0 - j], [66, 30], [62, 62]], 16, FUR) + E(60, 66, 12, 8, FACE, 1.8);
  return G(x, y, s, g);
}


// ══════════ رسومات جديدة لنسخة الإنجليزي ══════════
var EARB = "#ecdcbc", EARF = "#8fc3dd", OTO = "#f4f0e6", NURS = "#e9dfe8";
function arcPts(cx, cy, rx, ry, a0, a1, n) { var P = []; for (var i = 0; i <= n; i++) { var a = (a0 + (a1 - a0) * i / n) * Math.PI / 180; P.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]); } return P; }
// ══ الأذن الداخلية: ٣ أنابيب نص دايرة بسايل، والدهليز، والقوقعة، والعصب ══
// o: turn (السايل بيلف)، hl ("canals"|"crystals"|"cochlea")، sig (إشارات على العصب)، glow
var EC = [arcPts(-5, -98, 62, 66, 112, 428, 40), arcPts(-98, -12, 58, 60, 24, 336, 40), arcPts(-36, -70, 70, 30, 48, 392, 40)];
EC[2] = arcPts(-30, -66, 74, 34, 40, 330, 40);
function innerEar(x, y, s, t, o) {
  o = o || {}; var g = "", hl = o.hl || "";
  // العصب لليمين لفوق
  var NV = [[30, -10], [110, -40], [200, -110], [260, -200]];
  g += '<path d="' + smooth(NV) + '" stroke="' + INK + '" stroke-width="16" fill="none" stroke-linecap="round"/><path d="' + smooth(NV) + '" stroke="' + NERVE + '" stroke-width="11" fill="none" stroke-linecap="round"/>';
  if (o.sig) for (var i = 0; i < 4; i++) { var p = (t * 0.9 + i / 4) % 1, q = along(NV, p); g += op(o.sig, '<circle cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" r="16" fill="url(#glowO)"/>' + circle(q[0], q[1], 5, "#fff3b0", false, 1.4)); }
  // القوقعة: حلزونة تحت يمين
  var SP = [[20, 22]]; for (var j = 0; j <= 40; j++) { var p2 = j / 40, a = -2.2 + p2 * 2.4 * 6.283, r = 50 * (1 - 0.82 * p2); SP.push([100 + Math.cos(a) * r, 58 + Math.sin(a) * r * 0.9]); }
  for (var k = 0; k < 4; k++) { var sub = SP.slice(Math.floor(k * 10), Math.floor(k * 10) + 12); g += tube(sub, 30 - k * 5, hl === "cochlea" ? "#f2c9a0" : EARB); }
  // الأنابيب
  EC.forEach(function (P, ci) {
    var pts = [[0, 0]].concat(P).concat([[0, 0]]), hc = hl === "canals";
    g += tube(pts, 26, hc ? "#f0d9b0" : EARB);
    g += '<path d="' + smooth(P) + '" stroke="' + EARF + '" stroke-width="12" fill="none" stroke-linecap="round" opacity=".9"/>';
    var amp = P[3]; g += E(amp[0], amp[1], 17, 14, hc ? "#f0d9b0" : EARB, 2.2) + E(amp[0], amp[1], 9, 7, EARF, 0);
    if (o.turn) for (var i2 = 0; i2 < 5; i2++) { var pp = ((t * o.turn * 0.35 + i2 / 5 + ci * 0.13) % 1 + 1) % 1, qq = along(P, pp); g += circle(qq[0], qq[1], 4.5, "#fff", false, 1.4); }
  });
  // الدهليز وفيه البلورات
  g += E(0, 0, 46, 34, hl === "crystals" ? "#f0d9b0" : EARB, 2.6) + '<ellipse cx="0" cy="0" rx="46" ry="34" fill="url(#hatch)" opacity=".4"/>';
  g += E(-4, 6, 26, 14, EARF, 1.6);
  for (var c = 0; c < 9; c++) g += R(-22 + c * 5.2, -2 + (c % 2) * 3, 4.6, 4.6, OTO, 1, 1);
  if (o.glow) g += '<circle cx="0" cy="0" r="' + f(80 + 6 * Math.sin(t * 6)) + '" fill="url(#glowO)" opacity="' + f(o.glow * 0.6) + '"/>';
  return G(x, y, s, g, o.rot || 0);
}
// نقطة من الأذن (local → world)
function EP(x, y, s, p) { return [x + p[0] * s, y + p[1] * s]; }
// ══ تكبير البلورات: طبقة جيلي فوقها بلورات، وتحتها خلايا بشعيرات. tilt بيميل الراس والبلورات بتتزحلق ══
function crystals(t, tilt) {
  var dx = tilt * 26, g = '<rect x="-200" y="-200" width="400" height="400" fill="#f6efe0"/>';
  g += R(-160, 50, 320, 70, "#e9c2b3", 2.2, 0);   // خلايا
  for (var i = 0; i < 8; i++) { var x0 = -140 + i * 40; g += E(x0, 80, 15, 24, "#f2d2c4", 1.6) + circle(x0, 86, 5, "#c4524a", false, 0);
    for (var h = 0; h < 4; h++) { var hx = x0 - 6 + h * 4; g += '<path d="M' + hx + ' 56 Q' + f(hx + dx * 0.3) + ' 30 ' + f(hx + dx * 0.8) + ' 6" stroke="' + INK + '" stroke-width="1.6" fill="none"/>'; } }
  g += shape("M" + f(-170 + dx) + " -4 L" + f(170 + dx) + " -4 L" + f(170 + dx) + " 24 Q0 34 " + f(-170 + dx) + " 24 Z", "#cfe5ee", false, 2);   // الجيلي
  for (var c = 0; c < 22; c++) { var cx = -160 + c * 15 + dx * 1.25 + Math.sin(t * 2 + c) * 0.8, cy = -14 - (c % 3) * 9; g += G(cx, cy, 1, shape("M0 -7 L6 0 L0 7 L-6 0 Z", OTO, false, 1.4), 20 + c * 17); }
  return G(0, 0, 1, g, -tilt * 14);
}
// مخ بسيط (أيقونة)
function brainIcon(x, y, s, t, glow) {
  var g = (glow ? '<circle r="90" fill="url(#glowO)" opacity="' + f(glow * 0.7) + '"/>' : "") + shape("M-60 10 C-74 -30 -40 -62 -6 -58 C20 -74 66 -56 66 -18 C80 6 60 40 30 38 C10 52 -30 50 -40 34 C-62 34 -66 22 -60 10 Z", BRAIN, true, 2.6);
  g += '<path d="M-40 -20 q14 -16 28 0 q14 16 28 0 q10 -10 22 -2 M-46 10 q18 -12 34 4 q16 14 34 0 q10 -8 20 0" stroke="' + BRAIND + '" stroke-width="3" fill="none"/>';
  return G(x, y, s, g);
}
// ══ أسانسير نازل: بير، وكابينة فيها شخص، والإحساس في البطن ══
function elevator(x, y, s, t, k) {
  var cy = lerp(-170, 150, ((t * 0.32) % 1)), g = R(-90, -300, 180, 600, "#d9d0bd", 3, 4) + '<rect x="-90" y="-300" width="180" height="600" fill="url(#hatch)" opacity=".5"/>' + line(0, -300, 0, cy - 120, INK, 3);
  g += R(-74, cy - 120, 148, 220, "#f4efe0", 3, 6) + line(0, cy - 120, 0, cy + 100, INK, 1.6);
  g += person(0, cy + 100 - 93 * 0.95, 0.95, POSE.STAND, { eyes: 1, mouth: 1 });
  g += G(4, cy + 6, 1, circle(0, 0, 15, "#fff", false, 2) + arrow(0, 8, 0, -10, ORANGE, 3, 1));
  g += arrow(120, -120, 120, 120, BLUE, 6, 1) + arrow(120, -40, 120, 160, BLUE, 6, 1);
  return G(x, y, s, g);
}
// ══ قطر الملاهي: قضيب منحني وعربية نازلة ══
function coaster(x, y, s, t) {
  var TR = [[-150, -200], [-90, -210], [-30, -150], [20, 60], [80, 140], [160, 150]], g = "";
  for (var i = 0; i < 8; i++) { var q = along(TR, i / 7); g += line(q[0], q[1], q[0], 260, "#a88e6e", 4); }
  g += '<path d="' + smooth(TR) + '" stroke="' + INK + '" stroke-width="12" fill="none"/><path d="' + smooth(TR) + '" stroke="' + ORANGE + '" stroke-width="6" fill="none"/>';
  var p = 0.15 + 0.7 * ((t * 0.35) % 1), c = along(TR, p), c2 = along(TR, Math.min(1, p + 0.02)), a = Math.atan2(c2[1] - c[1], c2[0] - c[0]) * 57.3;
  g += G(c[0], c[1], 1, R(-34, -34, 68, 30, BLUE, 2.4, 6) + circle(-18, -4, 7, INK, false, 0) + circle(18, -4, 7, INK, false, 0) + circle(-8, -48, 12, SKINB, false, 2) + '<path d="M-16 -56 l-10 -30 M0 -56 l8 -30" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>', a);
  return G(x, y, s, g);
}
// قفل
function lockI(x, y, s, k) { k = pop(k); if (k <= 0) return ""; return G(x, y, s * k, '<path d="M-14 -4 V-18 C-14 -34 14 -34 14 -18 V-4" stroke="' + INK + '" stroke-width="5" fill="none"/>' + R(-20, -6, 40, 32, "#c9ced6", 2.6, 4) + circle(0, 8, 4, INK, false, 0)); }
// عين مقفولة والعين بتتحرك تحت الجفن
function remEye(x, y, s, t) {
  var lx = Math.sin(t * 7) * 16 + Math.sin(t * 13) * 6;
  return G(x, y, s, '<rect x="-100" y="-100" width="200" height="200" fill="' + SKINB + '"/>' + shape("M-70 0 Q0 -46 70 0 Q0 30 -70 0 Z", "#e2b493", false, 2.6) + E(lx, -6, 26, 16, "#d9a884", 0) + '<path d="M-70 0 Q0 30 70 0" stroke="' + INK + '" stroke-width="4" fill="none"/>' + '<path d="M-50 12 l-6 12 M-25 19 l-3 13 M0 21 v13 M25 19 l3 13 M50 12 l6 12" stroke="' + INK + '" stroke-width="2.4"/>' + arrow(lx - 30, -50, lx + 30, -50, ORANGE, 3, 1));
}
// شخص بيطير
POSE.FLY = { tr: -10, th1: 175, sh1: 180, th2: 168, sh2: 175, ua1: -20, fa1: -15, ua2: -5, fa2: -5, hd: 20 };
function flier(x, y, s, t) {
  var g = person(x, y + Math.sin(t * 2) * 8, s, POSE.FLY, { eyes: 1 });
  for (var i = 0; i < 6; i++) { var p = (t * 1.6 + hash(i)) % 1, xx = x + 200 - p * 420, yy = y - 60 + hash(i + 3) * 120; g += op(Math.sin(p * 3.14) * 0.8, line(xx, yy, xx + 60, yy, "#e6ecf8", 3)); }
  return g;
}
function cloudPuff(x, y, s, t) { return G(x + Math.sin(t * 0.5 + x) * 10, y, s, circle(-40, 0, 36, "#e9e6f2", false, 2.2) + circle(0, -16, 44, "#e9e6f2", false, 2.2) + circle(44, 0, 34, "#e9e6f2", false, 2.2) + '<rect x="-76" y="0" width="154" height="34" fill="#e9e6f2"/>' + line(-76, 34, 78, 34, INK, 2.2)); }
// أعلام
function flagUS(x, y, s) { var g = R(-60, -40, 120, 80, "#fff", 2.4, 2); for (var i = 0; i < 7; i++) g += R(-60, -40 + i * 80 / 6.5, 120, 80 / 13, "#c4524a", 0, 0); g += R(-60, -40, 54, 43, "#3d5a8a", 0, 0); for (var j = 0; j < 9; j++) g += circle(-52 + (j % 3) * 18, -32 + Math.floor(j / 3) * 13, 2.6, "#fff", false, 0); g += R(-60, -40, 120, 80, "none", 2.4, 2); return G(x, y, s, g); }
function flagJP(x, y, s) { return G(x, y, s, R(-60, -40, 120, 80, "#fff", 2.4, 2) + circle(0, 0, 24, "#c4324a", false, 0)); }
// بيبي نايم على ضهره (راسه شمال)
var BACK = { hip: [64, -30], s1: [26, -30], s2: [-12, -30], nk: [-44, -32], hd: [-86, -38], sh: [-34, -40], elF: [-8, -18], haF: [16, -24], elB: [-16, -20], haB: [8, -26], knF: [104, -72], ftF: [140, -38], knB: [96, -66], ftB: [132, -32] };
var MORO = { hip: [64, -30], s1: [26, -30], s2: [-12, -32], nk: [-44, -36], hd: [-88, -46], sh: [-34, -44], elF: [-22, -104], haF: [12, -150], elB: [-58, -98], haB: [-60, -148], knF: [112, -86], ftF: [158, -70], knB: [100, -80], ftB: [150, -62] };
var CLUTCH = { hip: [64, -30], s1: [26, -30], s2: [-12, -30], nk: [-44, -34], hd: [-86, -40], sh: [-34, -42], elF: [-6, -86], haF: [-30, -82], elB: [-14, -84], haB: [-40, -78], knF: [104, -76], ftF: [140, -40], knB: [96, -70], ftB: [132, -34] };
function nursery(t) {
  var s = paper() + R(-600, -600, 1840, 1420, NURS, 0) + '<rect x="-600" y="-600" width="1840" height="1420" fill="url(#hatch)" opacity=".25"/>' + R(-600, 820, 1840, 600, "#cdb79a", 0) + line(-600, 820, 1240, 820, INK, 3);
  for (var i = 0; i < 7; i++) s += star(60 + i * 90, 160 + (i % 2) * 70 + Math.sin(t + i) * 6, 14, "#f2c14e", t * 20 + i * 30);
  s += circle(520, 300, 36, "#f6e7a8", false, 2.4) + circle(534, 290, 30, NURS, false, 0);
  // موبايل لعب فوق السرير
  s += line(320, -200, 320, 380, INK, 3) + G(320, 380, 1, line(-110, 0, 110, 0, INK, 3) + [-100, -40, 40, 100].map(function (dx, j) { var sw = Math.sin(t * 1.4 + j) * 6; return line(dx, 0, dx + sw, 60, INK, 1.6) + star(dx + sw, 70, 14, [ORANGE, BLUE, OLIVE, "#f2c14e"][j], t * 30); }).join(""), Math.sin(t * 0.8) * 4);
  return s;
}
var CRY = 800;
function lpB(A, B, k) { k = clamp(k); var P = {}; for (var j in A) P[j] = lp(A[j], B[j], k); return P; }
function babyCrib(t, P, o, sc) { sc = sc || 1.7; return crib(320, CRY, sc, t) + baby(300, CRY - 62 * sc, sc * 0.75, P, t, o || {}) + G(320, CRY, sc, line(-200, -170, 200, -170, INK, 4)); }

// ══════════════ المشاهد (نسخة الإنجليزي) ══════════════
// 0: نايم… وفجأة بيتنفض ويقوم مخضوض وقلبه بيدق
shot(0, camMove([330, 560, 1.0], [300, 540, 1.12]), function (u, d, t) {
  var T0 = 2.6, up = ease((u - T0) / 0.35), jx = u > T0 - 0.2 && u < T0 + 0.2 ? Math.sin((u - T0) * 30) * 10 : 0;
  var s = bedroom(t) + sleeper(t, { up: up * 0.8, jx: jx, eyes: up > 0.3 ? 1 : 0, mouth: up > 0.3 ? 1 : 0 });
  s += shake(210, 470, ease((u - T0) / 0.2) * (1 - ease((u - T0 - 1.2) / 0.4)), t) + cloud(470, 520, 0.55, faller(0, 0, 0.5, t, t * 120), clamp((T0 - u) / 0.3) * ease((u - 0.3) / 0.4));
  s += trailDots(200, 560, 400, 540, clamp((T0 - u) / 0.3) * ease((u - 0.2) / 0.4));
  var hp = 1 + 0.25 * Math.max(0, Math.sin(t * 14));
  s += op(ease((u - T0 - 0.6) / 0.3), G(470, 300, 1, '<circle r="80" fill="url(#glowO)" opacity=".5"/>' + heart(0, 0, 1.6 * hp, "#d8504a")));
  s += tag("falling", 470, 700, (u - 0.8) / 0.4, ORANGE, 28) + tag("heart pounding!", 300, 170, (u - T0 - 0.8) / 0.4, ORANGE, 28);
  return s;
});
// 1: السرير ثابت… ومحدش زقّه
shot(1, camMove([320, 560, 1.05], [320, 560, 1.0]), function (u, d, t) {
  var s = bedroom(t) + sleeper(t, {});
  s += tag("bed not moving", 330, 860, (u - 0.6) / 0.4, BLUE, 26) + check(560, 860, (u - 1.2) / 0.3);
  s += pbub(470, 330, (u - 2.0) / 0.4, circle(0, 0, 80, "#fff", false, 3) + hand(-10, 30, 0.7, 70)) + crossMark(470, 330, 1.2, (u - 2.6) / 0.3) + tag("nobody pushed", 470, 460, (u - 2.6) / 0.4, ORANGE, 24);
  return s;
});
// 2: وقعة في الحلم جوه سحابة، وعلامة استفهام
shot(2, camMove([320, 522, 1.0], [320, 500, 1.08]), function (u, d, t) {
  var s = bedroom(t) + sleeper(t, {}) + trailDots(150, 560, 260, 440, ease(u / 0.4));
  s += cloud(380, 300, 1.3, '<g><circle r="72" fill="#2a3150"/>' + faller(0, 0, 0.55, t, t * 90) + '</g>', (u - 0.2) / 0.4);
  s += qMark(560, 160, (u - 1.0) / 0.4, t, 0.9) + tag("never happened?", 330, 860, (u - 1.6) / 0.4, ORANGE, 28);
  return s;
});
// 3: الكاميرا بتدخل في الودن: دايرة تكبير بالأذن الداخلية
shot(3, camMove([300, 540, 1.0], [260, 480, 1.15]), function (u, d, t) {
  var s = bedroom(t) + sleeper(t, {}), ear = SP([-2, -40]);
  s += ring(ear[0], ear[1], 26, t, ease((u - 0.3) / 0.5));
  s += inset(300, 280, 170, '<rect x="-200" y="-200" width="400" height="400" fill="' + PAPER + '"/>' + innerEar(10, 40, 0.75, t, { turn: 0.6 }), (u - 0.9) / 0.5);
  s += op(ease((u - 0.9) / 0.5), line(ear[0], ear[1], 240, 440, ORANGE, 3, ' stroke-dasharray="8 6"'));
  s += tag("inner ear", 300, 500, (u - 2.2) / 0.4, OLIVE, 30) + tag("tiny", 470, 120, (u - 1.4) / 0.4, BLUE, 26);
  return s;
});
// 4: ٣ أنابيب بسايل بيتحرك مع لفة الراس
shot(4, camMove([320, 540, 1.0], [300, 560, 1.12]), function (u, d, t) {
  var s = paper(), tn = Math.sin(t * 2.2), ex = 330, ey = 600, sc = 1.45;
  s += innerEar(ex, ey, sc, t, { turn: 1.4 * tn, hl: "canals" });
  [0, 1, 2].forEach(function (i) { var q = EP(ex, ey, sc, EC[i][20]); s += callout(String(i + 1), q[0], q[1], (u - 0.4 - i * 0.3) / 0.3); });
  s += tag("3 curled tubes", 320, 160, (u - 0.6) / 0.4, OLIVE, 30) + label(EP(ex, ey, sc, EC[1][30])[0], EP(ex, ey, sc, EC[1][30])[1], 150, 900, "fluid", BLUE, ease((u - 1.8) / 0.6));
  // راس صغيرة بتلف
  s += pbub(520, 900, (u - 2.6) / 0.4, G(0, 0, 1, circle(0, 0, 50, SKINB, false, 2.6) + circle(20, -6, 5, INK, false, 0) + '<path d="M-60 -50 A80 80 0 0 1 60 -50" stroke="' + ORANGE + '" stroke-width="5" fill="none"/>', tn * 25));
  return s;
});
// 5: البلورات: أصغر من حبة الرمل، بتحس بالجاذبية
shot(5, camMove([320, 560, 1.0], [320, 540, 1.06]), function (u, d, t) {
  var s = paper() + innerEar(200, 820, 0.8, t, { hl: "crystals" }), tl = Math.sin(t * 1.6);
  s += op(ease((u - 0.3) / 0.4), line(200, 820, 320, 560, ORANGE, 3, ' stroke-dasharray="8 6"'));
  s += inset(320, 390, 200, crystals(t, tl), (u - 0.3) / 0.5);
  s += tag("calcium crystals", 320, 140, (u - 0.8) / 0.4, OLIVE, 28);
  s += pbub(500, 820, (u - 2.0) / 0.4, '<circle r="60" fill="#fff" stroke="' + INK + '" stroke-width="2.6"/>' + circle(0, 0, 18, "#d9c08a", true, 2) + T("sand", 0, 46, 18, INK, 800)) + tag("smaller!", 500, 720, (u - 2.4) / 0.4, ORANGE, 22);
  s += arrow(470, 250, 470, 350, BLUE, 6, ease((u - 3.6) / 0.5)) + tag("gravity", 470, 225, (u - 3.6) / 0.4, BLUE, 22);
  return s;
});
// 6: الجهاز بيبلّغ المخ: واقف… مايل… بتقع
shot(6, camMove([320, 540, 1.0], [320, 540, 1.04]), function (u, d, t) {
  var s = paper() + innerEar(150, 380, 0.7, t, { sig: 1, turn: 0.5 }) + brainIcon(460, 200, 1.1, t, 0.6 + 0.4 * Math.sin(t * 5));
  s += op(ease(u / 0.5), '<path d="M300 300 Q380 280 420 250" stroke="' + NERVE + '" stroke-width="8" fill="none" stroke-dasharray="10 8"/>');
  var tm = [2.4, 3.4, 4.6], X = [130, 320, 510];
  s += pbub(X[0], 820, (u - tm[0]) / 0.3, person(0, -20, 1.4, POSE.STAND, { eyes: 1 })) + tag("standing", X[0], 960, (u - tm[0]) / 0.3, OLIVE, 22);
  s += pbub(X[1], 820, (u - tm[1]) / 0.3, '<g transform="rotate(' + f(18 + Math.sin(t * 3) * 4) + ' 0 90)">' + person(0, -20, 1.4, POSE.STAND, { eyes: 1 }) + '</g>') + tag("tilting", X[1], 960, (u - tm[1]) / 0.3, BLUE, 22);
  s += pbub(X[2], 780, (u - tm[2]) / 0.3, faller(0, 0, 1.2, t, Math.sin(t * 3) * 20)) + tag("falling", X[2], 960, (u - tm[2]) / 0.3, ORANGE, 22);
  s += tag("every moment", 320, 520, (u - 1.0) / 0.4, BLUE, 24);
  return s;
});
// 7: نفس الإحساس: أسانسير نازل وقطر ملاهي
shot(7, camMove([320, 540, 1.0], [320, 560, 1.06]), function (u, d, t) {
  var s = paper() + pbub(170, 560, (u - 0.2) / 0.4, elevator(0, 0, 1, t)) + pbub(440, 520, (u - 1.8) / 0.4, coaster(0, 0, 0.95, t));
  s += tag("stomach drop", 320, 150, (u - 0.6) / 0.4, ORANGE, 28) + tag("elevator", 170, 930, (u - 1.0) / 0.4, BLUE, 24) + tag("roller coaster", 470, 930, (u - 2.6) / 0.4, OLIVE, 24);
  return s;
});
// 8: وإنت داخل في النوم: العضلات كلها بترتخي مرة واحدة
shot(8, camMove([340, 600, 1.05], [350, 600, 1.12]), function (u, d, t) {
  var xr = ease(u / 0.6), s = bedroom(t, { clock: 0 }) + dim(xr) + op(1 - xr, sleeper(t, { blank: 0 })) + bodyX(t, { xr: xr, relax: ease((u - 1.6) / 0.9) });
  s += tag("drifting off", 330, 330, (u - 0.4) / 0.4, BLUE, 28) + tag("relax at once", 330, 840, (u - 2.0) / 0.4, ORANGE, 30);
  return s;
});
// 9: المخ وهو نص نايم بيفهم غلط: بتقع!
shot(9, camMove([300, 600, 1.05], [300, 600, 1.15]), function (u, d, t) {
  var b = BSp(), sh = u > 1.6 ? Math.sin(t * 40) * 5 * (1 - ease((u - 1.6) / 1.2)) : 0;
  var s = '<g transform="translate(' + f(sh) + ' 0)">' + brainView(t, { bs: ease((u - 0.3) / 0.5) }) + watchEye(b[0] - 10, b[1] - 10, 0.6, t, (u - 0.5) / 0.4) + '</g>';
  s += tag("half-asleep", 170, 860, (u - 0.6) / 0.4, BLUE, 26);
  s += pbub(480, 320, (u - 1.6) / 0.4, circle(0, 0, 90, "#fff", false, 3) + arrow(0, -60, 0, 60, ORANGE, 10, 1)) + (u > 1.8 ? warnSign(150, 260, 1.2, t) : "");
  s += tag("misreads", 480, 460, (u - 2.0) / 0.3, ORANGE, 26) + tag("falling?!", 320, 940, (u - 3.6) / 0.3, ORANGE, 36);
  return s;
});
// 10: شحنة كهربا… الجسم بيتنفض: hypnic jerk
shot(10, camMove([330, 600, 1.0], [330, 580, 1.1]), function (u, d, t) {
  var Z = 2.0, fl = u > Z && u < Z + 1.3 ? 0.5 + 0.5 * Math.sin(t * 30) : 0, jx = u > Z && u < Z + 1.1 ? Math.abs(Math.sin((u - Z) * 22)) * 26 : 0;
  var s = bedroom(t, { clock: 0 }) + dim(1) + bodyX(t, { relax: 1, zap: ease((u - 0.2) / 0.6), flash: fl, jx: jx, bs: 1 });
  s += shake(SX, BEDY - 100, ease((u - Z) / 0.2) * (1 - ease((u - Z - 1.3) / 0.3)), t);
  s += tag("electric signal", 320, 330, (u - 0.5) / 0.4, BLUE, 28) + tag("jerk!", 520, 470, (u - Z) / 0.3, ORANGE, 30) + tag("hypnic jerk", 320, 860, (u - 3.8) / 0.4, ORANGE, 32);
  return s;
});
// 11: في ثانية بيألّف صورة: سلّمة بتتزحلق… أو حافة سطح
function stepsScene(t, sl) {
  var g = '<circle r="72" fill="#d9cdb3"/>';
  for (var i = 0; i < 4; i++) g += R(-80 + i * 34, 10 + i * 18 - 40, 200, 18, "#a88e6e", 1.6, 0);
  g += '<g transform="rotate(' + f(-sl * 50) + ')">' + person(-20, -40, 0.45, lerpPose(POSE.STAND, POSE.SLIP, sl), { eyes: 1, mouth: 1 }) + '</g>';
  return g;
}
shot(11, camMove([300, 560, 1.0], [320, 480, 1.1]), function (u, d, t) {
  var s = bedroom(t) + sleeper(t, {}) + trailDots(140, 570, 250, 450, ease((u - 0.3) / 0.5)), sw = u > 3.8;
  s += cloud(390, 330, 1.25, sw ? '<g><circle r="72" fill="#2a3150"/>' + '<rect x="-80" y="10" width="70" height="80" fill="#4b4560" stroke="' + INK + '" stroke-width="2"/>' + faller(20, -10, 0.45, t, t * 90) + '</g>' : stepsScene(t, 0.5 + 0.5 * Math.sin(t * 3)), (u - 0.6) / 0.5);
  s += numBox("1 sec", 140, 170, (u - 0.4) / 0.3, 22) + tag("slipping step", 390, 540, sw ? 0 : (u - 2.6) / 0.4, BLUE, 24) + tag("edge of a roof", 390, 540, (u - 4.6) / 0.4, ORANGE, 24);
  return s;
});
// 12: نص الليل: الساعة ٣ الفجر، ومرحلة REM: العين بتتحرك تحت الجفن
shot(12, camMove([300, 560, 1.0], [260, 520, 1.12]), function (u, d, t) {
  var s = bedroom(t, { clock: 0 }) + wallClock(200, 260, 44, t * 6, 0.6) + sleeper(t, {});
  s += tag("middle of the night", 320, 140, (u - 0.6) / 0.4, BLUE, 26);
  s += inset(400, 360, 120, remEye(0, 0, 1.3, t), (u - 2.4) / 0.5) + op(ease((u - 2.4) / 0.5), line(SP([10, -46])[0], SP([10, -46])[1], 340, 440, ORANGE, 3, ' stroke-dasharray="8 6"'));
  s += tag("REM", 400, 530, (u - 3.6) / 0.4, ORANGE, 36);
  return s;
});
// 13: جسمك متشلّ تقريبًا: أقفال على العضلات
shot(13, camMove([340, 600, 1.05], [340, 600, 1.12]), function (u, d, t) {
  var s = bedroom(t, { clock: 0 }) + dim(1) + bodyX(t, { relax: 1 });
  [[446, -30], [548, -26], [270, -16], [226, -40]].forEach(function (p, i) { var w = XW(p); s += lockI(w[0], w[1] - 40, 1.2, (u - 0.6 - i * 0.25) / 0.3); });
  s += tag("almost paralyzed", 330, 360, (u - 0.8) / 0.4, BLUE, 30) + tag("no acting out", 330, 860, (u - 2.8) / 0.4, ORANGE, 26);
  return s;
});
// 14: مراكز التوازن في جذع المخ شغالة لوحدها وبتطلق إشارات حركة
shot(14, camMove([320, 560, 1.0], [300, 590, 1.1]), function (u, d, t) {
  var b = BSp(), s = brainView(t, { bs: ease((u - 0.6) / 0.5) });
  for (var i = 0; i < 4; i++) { var p = (t * 0.7 + i / 4) % 1; s += op(ease((u - 2.6) / 0.5) * (1 - p), '<circle cx="' + f(b[0]) + '" cy="' + f(b[1]) + '" r="' + f(30 + p * 220) + '" fill="none" stroke="' + ORANGE + '" stroke-width="4"/>'); }
  s += label(b[0], b[1], 200, 880, "brainstem", OLIVE, ease((u - 1.2) / 0.6));
  s += inset(490, 250, 110, '<rect x="-200" y="-200" width="400" height="400" fill="' + PAPER + '"/>' + innerEar(-10, 20, 0.55, t, { turn: 1, glow: 1 }), (u - 0.4) / 0.5);
  s += tag("balance centers", 300, 150, (u - 0.8) / 0.4, BLUE, 26) + tag("movement signals", 300, 960, (u - 3.4) / 0.4, ORANGE, 26);
  return s;
});
// 15: المخ بيبني حلم: طيران… أو وقعة من فوق عمارة
shot(15, camMove([320, 522, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var sw = u > 3.4, s;
  if (!sw) { s = dreamBg(t) + cloudPuff(140, 760, 1.2, t) + cloudPuff(500, 860, 1, t) + flier(320, 520, 2.0, t) + dreamEdge(t) + tag("flying", 320, 300, (u - 1.8) / 0.4, BLUE, 32); }
  else { s = dreamBg(t, (u - 3.4) * 420) + faller(320, 540, 2.0, t, Math.sin(t * 2) * 25) + dreamEdge(t) + tag("falling", 320, 300, (u - 3.6) / 0.4, ORANGE, 32); }
  s += tag("whole dream", 320, 940, (u - 0.6) / 0.4, OLIVE, 26);
  return s;
});
// 16: من أشهر الأحلام في العالم: كرة أرضية وفقاعات أحلام
shot(16, camMove([320, 540, 1.05], [320, 540, 1.0]), function (u, d, t) {
  var s = paper() + globe(320, 560, 170, t);
  for (var i = 0; i < 6; i++) { var a = i / 6 * 6.283 + 0.4, x = 320 + Math.cos(a) * 250, y = 560 + Math.sin(a) * 270, fly = i % 2;
    s += pbub(x, y, (u - 0.5 - i * 0.3) / 0.3, cloud(0, 0, 0.55, '<g><circle r="72" fill="#2a3150"/>' + (fly ? flier(0, 0, 0.5, t) : faller(0, 0, 0.5, t, t * 90)) + '</g>', 1)); }
  s += tag("most common dreams", 320, 140, (u - 1.6) / 0.4, ORANGE, 28);
  return s;
});
// 17: دراسة ١٩٥٨: ٨٣٪ من طلاب أمريكا
shot(17, camMove([320, 560, 1.0], [320, 570, 1.05]), function (u, d, t) {
  var s = paper() + numBox("1958", 200, 170, (u - 0.3) / 0.4, 28) + pbub(460, 170, (u - 1.6) / 0.4, flagUS(0, 0, 0.9)), pct = counter(u, 2.6, 4.6, 0, 83);
  for (var r = 0; r < 5; r++) for (var c = 0; c < 8; c++) { var i = r * 8 + c, up = hash(i * 3 + 1) < 0.83 && u > 2.6 + hash(i) * 1.8; s += pbub(70 + c * 71, 330 + r * 90, (u - 1.8 - i * 0.012) / 0.3, student(0, 0, 1.6, t, up, i)); }
  s += numBox(pct + "%", 320, 860, (u - 2.4) / 0.4, 36) + tag("dreamed of falling", 320, 960, (u - 4.6) / 0.4, ORANGE, 24);
  return s;
});
// 18: اليابان ٧٤٪: عمودين جنب بعض
shot(18, camMove([320, 560, 1.0], [320, 560, 1.05]), function (u, d, t) {
  var s = paper() + line(80, 820, 560, 820, INK, 4);
  s += barC(200, 820, 120, 500, "#3d5a8a", 1) + T("83%", 200, 290, 40, INK, 900) + flagUS(200, 880, 0.8);
  var k = ease((u - 0.3) / 1.2); s += barC(440, 820, 120, 500 * 74 / 83, "#c4324a", k) + op(k, T(counter(u, 0.3, 1.5, 0, 74) + "%", 440, 820 - 446 * k - 20, 40, INK, 900)) + pbub(440, 880, (u - 0.2) / 0.3, flagJP(0, 0, 0.8));
  s += tag("any country", 320, 150, (u - 2.4) / 0.4, ORANGE, 30) + sparkle(320, 500, t, ease((u - 2.6) / 0.4), 5, 220);
  return s;
});
// 19: لو وصلت الأرض في الحلم… مش هتموت: خرافة
shot(19, camMove([320, 560, 1.0], [320, 540, 1.06]), function (u, d, t) {
  var s = paper() + card(90, 330, 460, 260) + T("Hit the ground", 320, 425, 38, INK, 900) + T("in a dream = die", 320, 495, 38, INK, 900);
  s += crossMark(470, 360, 1.6, (u - 1.8) / 0.4) + tag("you won't die", 320, 250, (u - 2.0) / 0.4, OLIVE, 30) + tag("MYTH", 320, 700, (u - 3.0) / 0.4, ORANGE, 40) + tag("no basis", 320, 800, (u - 4.2) / 0.4, BLUE, 26);
  return s;
});
// 20: بيبي في سريره: الإحساس ده بيتولد معاك
shot(20, camMove([320, 600, 1.1], [320, 580, 1.0]), function (u, d, t) {
  var s = nursery(t) + babyCrib(t, BACK, { sleep: 1 }) + zzz(250, 560, t, 1, BLUE);
  s += tag("born with it", 320, 140, (u - 1.4) / 0.4, ORANGE, 30) + tag("day one", 320, 960, (u - 2.8) / 0.4, BLUE, 28);
  return s;
});
// 21: منعكس مورو: بيفرد إيديه مرة واحدة… وبعدين يضمهم
shot(21, camMove([320, 640, 1.15], [320, 620, 1.25]), function (u, d, t) {
  var A = 1.4, B = 3.8, P = u < A ? BACK : u < B ? lpB(BACK, MORO, ease((u - A) / 0.25)) : lpB(MORO, CLUTCH, ease((u - B) / 0.6));
  var dr = u > A - 0.4 && u < A ? (u - A + 0.4) * 30 : 0;
  var s = nursery(t) + G(0, dr, 1, babyCrib(t, P, { sleep: u < A, worry: u > A }));
  if (u > A - 0.4 && u < A + 0.3) s += arrow(560, 420, 560, 560, ORANGE, 6, 1);
  s += tag("feels falling", 320, 330, (u - 0.2) / 0.4, BLUE, 26) + tag("arms out wide", 320, 1000, u > B + 0.5 ? 0 : (u - A - 0.3) / 0.4, ORANGE, 28) + tag("holding on", 320, 1000 - 0, (u - B - 0.6) / 0.3, OLIVE, 28);
  return s;
});
// 22: Moro reflex… وبيختفي حوالي الشهر الرابع أو الخامس
shot(22, camMove([320, 560, 1.0], [320, 560, 1.04]), function (u, d, t) {
  var s = paper() + tag("Moro reflex", 320, 150, (u - 0.2) / 0.4, ORANGE, 36);
  var mk = ease((u - 2.2) / 1.6), mo = Math.sin(t * 2.4) > 0.6 && mk < 0.6;
  s += pbub(320, 470, (u - 0.4) / 0.4, G(0, 0, 1, crib(0, 120, 0.9, t) + baby(-10, 64, 0.62, mo ? MORO : BACK, t, { sleep: !mo, smile: mk > 0.8 })));
  s += line(80, 800, 560, 800, INK, 5);
  for (var m = 0; m <= 6; m++) { var x = 80 + m * 80; s += line(x, 788, x, 812, INK, 3) + T(String(m), x, 850, 24, INK, 800); }
  s += T("months", 320, 900, 22, GREY, 700) + op(ease((u - 2.0) / 0.4), R(400, 770, 80, 60, "#f2c14e", 2, 10).replace("<rect", '<rect opacity=".6"'));
  var mx = lerp(80, 440, mk); s += G(mx, 760, 1, shape("M0 0 L-14 -24 L14 -24 Z", ORANGE, false, 2.4));
  s += tag("goes away", 440, 680, (u - 3.0) / 0.4, OLIVE, 26) + check(560, 470, (u - 3.6) / 0.3);
  return s;
});
