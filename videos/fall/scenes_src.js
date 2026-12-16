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

// ══════════════ المشاهد ══════════════
// 0: زيزو نايم… وفجأة بيتنفض ويقوم مخضوض
shot(0, camMove([330, 560, 1.0], [300, 540, 1.12]), function (u, d, t) {
  var up = ease((u - 2.4) / 0.35), jx = u > 2.2 && u < 2.6 ? Math.sin((u - 2.2) * 30) * 10 : 0;
  var s = bedroom(t) + sleeper(t, { up: up * 0.8, jx: jx, eyes: up > 0.3 ? 1 : 0, mouth: up > 0.3 ? 1 : 0 });
  s += shake(210, 470, ease((u - 2.3) / 0.2) * (1 - ease((u - 3.4) / 0.4)), t) + cloud(470, 520, 0.55, faller(0, 0, 0.5, t, t * 120), clamp((2.2 - u) / 0.3) * ease((u - 0.3) / 0.4));
  s += trailDots(200, 560, 400, 540, clamp((2.2 - u) / 0.3) * ease((u - 0.2) / 0.4));
  s += tag("!", 150, 360, (u - 2.5) / 0.3, ORANGE, 60);
  return s;
});
// 1: الحلم: سطح عمارة بالليل، وزيزو ماشي… ورجله بتتزحلق عند الحافة
shot(1, camMove([300, 560, 1.0], [400, 560, 1.15]), function (u, d, t) {
  var ROOF = 640, ex = 430, x = lerp(140, 400, ease(u / (d - 1.0))), sl = ease((u - (d - 1.1)) / 0.6);
  var s = dreamBg(t) + roof(ex, ROOF);
  var P = sl > 0 ? lerpPose(POSE.STAND, POSE.SLIP, sl) : walkPose(t);
  s += '<g transform="rotate(' + f(sl * 30) + ' ' + f(x) + ' ' + ROOF + ')">' + person(x + sl * 20, ROOF - 93 * 1.9 / 2.3 * 1.15 + sl * 30, 1.9, P, { eyes: 1, mouth: sl > 0.3 ? 1 : 0 }) + '</g>';
  if (sl > 0.2) s += '<path d="M' + (ex - 30) + ' ' + (ROOF - 30) + ' l40 -6" stroke="#fff" stroke-width="4" stroke-linecap="round"/>';
  s += dreamEdge(t) + tag("سطح عمارة", 320, 300, (u - 0.8) / 0.4, BLUE, 30) + tag("اتزحلقت!", 470, 860, (u - (d - 0.8)) / 0.4, ORANGE, 30);
  return s;
});
// 2: بيقع بين العمارات وعلامة استفهام: بيصحّيك عشان ينقذك؟
shot(2, camMove([320, 522, 1.05], [320, 522, 1.0]), function (u, d, t) {
  var s = dreamBg(t, u * 420) + faller(320, 560, 2.0, t, Math.sin(t * 2) * 25) + dreamEdge(t);
  s += qMark(500, 270, (u - 0.6) / 0.4, t, 1.1) + tag("ينقذك من الموت؟", 320, 900, (u - 1.6) / 0.4, ORANGE, 32);
  return s;
});
// 3: الكاميرا بتدخل في راس النايم: دايرة تكبير بالمخ
shot(3, camMove([300, 540, 1.0], [200, 520, 1.25]), function (u, d, t) {
  var s = bedroom(t) + sleeper(t, {});
  s += inset(220, 330, 150, '<rect x="-200" y="-200" width="400" height="400" fill="' + PAPER + '"/>' + headPro(0, 20, 0.6, t, {}), (u - 0.3) / 0.5);
  s += op(ease((u - 0.3) / 0.5), line(130, 560, 180, 470, ORANGE, 3, ' stroke-dasharray="8 6"'));
  s += tag("جوه دماغك", 220, 150, (u - 0.8) / 0.4, BLUE, 30);
  return s;
});
// 4: الجسم بالأشعة: العضلات بتهدى واحدة واحدة
shot(4, camMove([340, 600, 1.05], [350, 600, 1.12]), function (u, d, t) {
  var xr = ease(u / 0.6), s = bedroom(t, { clock: 0 }) + dim(xr) + op(1 - xr, sleeper(t, { blank: 0 })) + bodyX(t, { xr: xr, relax: ease((u - 0.8) / (d - 1.2)) });
  s += tag("عضلاتك", 330, 420, (u - 0.6) / 0.4, OLIVE, 28) + tag("بترتخي", 330, 820, (u - 1.6) / 0.4, BLUE, 30);
  return s;
});
// 5: القلب بيهدى، والنفس بيبطّأ، والحرارة بتنزل
shot(5, camMove([250, 560, 1.5], [230, 570, 1.7]), function (u, d, t) {
  var k = ease(u / d), hr = lerp(8, 4.5, k), bpm = Math.round(lerp(72, 58, k));
  var s = bedroom(t, { clock: 0 }) + dim(1) + bodyX(t, { relax: 1, hr: hr, br: lerp(2.6, 1.4, k) });
  var hp = XW(XP.heart); s += label(hp[0], hp[1], 300, 470, "القلب", ORANGE, ease((u - 0.2) / 0.6)) + numBox(ar(bpm) + " نبضة", 220, 330, (u - 0.4) / 0.4, 18);
  var lp_ = XW(XP.lung1); s += label(lp_[0], lp_[1], 130, 490, "الرئة", BLUE, ease((u - 1.4) / 0.6));
  // ترمومتر بينزل
  var tk = ease((u - 2.6) / 1.4); s += op(ease((u - 2.4) / 0.4), R(370, 290, 20, 110, "#f8f2e4", 2.6, 10) + R(374, 304 + 36 * tk, 12, 90 - 36 * tk, "#d8504a", 0, 9) + circle(380, 410, 16, "#d8504a", false, 2.6) + arrow(408, 300, 408, 380, BLUE, 4, ease((u - 2.8) / 0.5)));
  return s;
});
// 6: قطاع الراس: جذع المخ صاحي وبيراقب التوازن
shot(6, camMove([320, 560, 1.0], [300, 600, 1.12]), function (u, d, t) {
  var b = BSp(), s = brainView(t, { bs: ease((u - 0.8) / 0.6) });
  s += label(b[0], b[1], 520, 820, "جذع المخ", OLIVE, ease((u - 1.0) / 0.6)) + watchEye(b[0] - 10, b[1] - 10, 0.55, t, (u - 2.0) / 0.4);
  s += level(470, 260, 1, t, Math.sin(t * 1.5) * 8) + tag("التوازن", 470, 190, (u - 3.4) / 0.4, BLUE, 26);
  return s;
});
// 7: الإشارات من العضلات طالعة ضعيفة… «ساحت»
shot(7, camMove([300, 600, 1.12], [300, 640, 1.05]), function (u, d, t) {
  var b = BSp(), w = ease((u - 0.8) / 1.6), s = brainView(t, { bs: 1 }) + upSignals(t, 1, w > 0.5) + watchEye(b[0] - 10, b[1] - 10, 0.55, t, 1);
  s += R(360, 960, 240, 40, "#f8f2e4", 2.6, 20) + R(360, 960, 240 * (1 - 0.9 * w), 40, w > 0.6 ? "#e8b7ad" : MUSR, 2.4, 20) + T("إشارة العضلات", 480, 940, 24, INK, 900);
  s += tag("ساحت", 480, 860, (u - 2.0) / 0.4, ORANGE, 28);
  return s;
});
// 8: جذع المخ بيفهم غلط: سهم لتحت وإشارة خطر… «بتقع!»
shot(8, camMove([300, 600, 1.05], [300, 600, 1.15]), function (u, d, t) {
  var b = BSp(), sh = u > 0.9 ? Math.sin(t * 40) * 5 * (1 - ease((u - 0.9) / 1.2)) : 0;
  var s = '<g transform="translate(' + f(sh) + ' 0)">' + brainView(t, { bs: 1 }) + watchEye(b[0] - 10, b[1] - 10, 0.6, t, 1) + '</g>';
  s += pbub(480, 300, (u - 0.3) / 0.4, circle(0, 0, 90, "#fff", false, 3) + arrow(0, -60, 0, 60, ORANGE, 10, 1)) + (u > 0.6 ? warnSign(150, 230, 1.2, t) : "");
  s += tag("غلط!", 480, 440, (u - 0.6) / 0.3, ORANGE, 30) + tag("بتقع!", 320, 930, (u - 1.3) / 0.3, ORANGE, 40);
  return s;
});
// 9: جرس إنذار بيرن، وكهربا نازلة لكل العضلات
shot(9, camMove([300, 560, 1.0], [300, 640, 1.08]), function (u, d, t) {
  var b = BSp(), s = brainView(t, { bs: 1 }) + bell(470, 860, 0.9, t, ease((u - 0.2) / 0.3)) + downZap(t, ease((u - 2.0) / 0.8));
  s += tag("جرس إنذار", 450, 730, (u - 0.5) / 0.4, ORANGE, 28) + tag("شحنة كهربا", 150, 900, (u - 2.2) / 0.4, BLUE, 28);
  return s;
});
// 10: الجسم كله بيتنفض مرة واحدة: الرعشة النومية
shot(10, camMove([330, 600, 1.0], [330, 580, 1.1]), function (u, d, t) {
  var fl = u > 0.3 && u < 1.6 ? 0.5 + 0.5 * Math.sin(t * 30) : 0, jx = u > 0.3 && u < 1.4 ? Math.abs(Math.sin(u * 22)) * 26 : 0;
  var s = bedroom(t, { clock: 0 }) + dim(1) + bodyX(t, { relax: 1, zap: ease(u / 0.3), flash: fl, jx: jx, bs: 1 });
  s += shake(SX, BEDY - 100, ease((u - 0.3) / 0.2) * (1 - ease((u - 1.6) / 0.3)), t);
  s += tag("الرعشة النومية", 320, 330, (u - 1.6) / 0.4, ORANGE, 32) + tag("hypnic jerk", 320, 840, (u - 2.8) / 0.4, BLUE, 30);
  return s;
});
// 11: المخ بيألّف صورة بسرعة: فقاعة حلم فيها الوقعة
shot(11, camMove([300, 560, 1.0], [320, 480, 1.1]), function (u, d, t) {
  var s = bedroom(t) + sleeper(t, {}) + trailDots(140, 570, 250, 450, ease((u - 0.3) / 0.5));
  s += cloud(390, 330, 1.25, '<g>' + '<circle r="70" fill="#2a3150"/>' + faller(0, 0, 0.55, t, t * 90) + '</g>', (u - 0.6) / 0.5);
  s += tag("بيألّف صورة", 390, 160, (u - 1.4) / 0.4, BLUE, 28) + tag("بتقع", 390, 520, (u - 3.4) / 0.4, ORANGE, 28);
  return s;
});
// 12: عداد ثواني ١ ٢ ٣… الفقاعة بتفرقع وبيصحى
shot(12, camMove([300, 560, 1.0], [300, 540, 1.06]), function (u, d, t) {
  var n = Math.min(3, 1 + Math.floor(u / 0.8)), pp = ease((u - 2.3) / 0.25), up = ease((u - 2.4) / 0.4);
  var s = bedroom(t) + sleeper(t, { up: up * 0.8, eyes: up > 0.3 ? 1 : 0, mouth: up > 0.3 ? 1 : 0 });
  s += op(1 - pp, cloud(390, 330, 1.1, '<circle r="70" fill="#2a3150"/>' + faller(0, 0, 0.55, t, t * 90), 1));
  if (pp > 0 && pp < 1) for (var i = 0; i < 10; i++) { var a = i / 10 * 6.283; s += op(1 - pp, circle(390 + Math.cos(a) * 160 * pp, 330 + Math.sin(a) * 120 * pp, 8, "#fff", false, 2)); }
  s += numBox(ar(n) + " ثانية", 470, 170, (u - 0.1) / 0.3, 28) + tag("ثواني وتصحى", 320, 880, (u - 2.6) / 0.4, ORANGE, 30);
  return s;
});
// 13: ١٠ سراير، ٧ منهم بيتنفضوا
shot(13, camMove([320, 560, 1.0], [320, 560, 1.06]), function (u, d, t) {
  var s = paper();
  for (var i = 0; i < 10; i++) { var x = 130 + (i % 2) * 260 + (Math.floor(i / 2) % 2) * 0, y = 210 + Math.floor(i / 2) * 140, j = [0, 1, 2, 4, 5, 7, 8].indexOf(i) >= 0 && u > 1.2 + i * 0.08; s += pbub(x, y, (u - 0.1 - i * 0.06) / 0.3, miniBed(0, 0, 1.6, t + i, j)); }
  s += numBox("٧٠٪", 320, 960, (u - 1.8) / 0.4, 36);
  return s;
});
// 14: قاعة طلبة: أكتر من ألف، والإيدين بتترفع لحد ٧٤٪
shot(14, camMove([320, 560, 1.0], [320, 580, 1.06]), function (u, d, t) {
  var s = paper() + nb("+١٠٠٠ طالب", 320, 200, (u - 0.2) / 0.4, 28), pct = counter(u, 2.2, 4.4, 0, 74);
  for (var r = 0; r < 6; r++) for (var c = 0; c < 8; c++) { var i = r * 8 + c, up = hash(i * 3) < 0.74 && u > 2.2 + hash(i) * 2; s += pbub(70 + c * 71, 330 + r * 90, (u - 0.3 - i * 0.012) / 0.3, student(0, 0, 1.6, t, up, i)); }
  s += numBox(ar(pct) + "٪", 320, 930, (u - 2.0) / 0.4, 36) + tag("حلموا إنهم بيقعوا", 320, 1010, (u - 4.0) / 0.4, ORANGE, 24);
  return s;
});
// 15: الحلم: قرّب من الأرض… الكادر بيبطّأ: هتموت؟
shot(15, camMove([320, 560, 1.0], [320, 640, 1.12]), function (u, d, t) {
  var yy = lerp(300, 640, ease(u / d) * 0.9);
  var s = dreamBg(t, 1000 + u * 120) + R(-600, 820, 1840, 400, "#4a4a52", 2.6, 0) + '<rect x="-600" y="820" width="1840" height="400" fill="url(#hatchW)" opacity=".15"/>' + line(-600, 860, 1240, 860, "#e8d77a", 4, ' stroke-dasharray="40 30"');
  s += faller(320, yy, 1.9, t * 0.3, 160 + Math.sin(t) * 6) + dreamEdge(t);
  s += qMark(500, 240, (u - 0.6) / 0.4, t, 1.0) + tag("هتموت؟", 160, 240, (u - 1.6) / 0.4, ORANGE, 34);
  return s;
});
// 16: ✗ على «خرافة»: مالوش أساس علمي
shot(16, camMove([320, 560, 1.0], [320, 540, 1.06]), function (u, d, t) {
  var s = paper() + card(110, 330, 420, 260) + T("لو وصلت الأرض", 320, 420, 34, INK, 900) + T("في الحلم… تموت", 320, 490, 34, INK, 900);
  s += crossMark(470, 360, 1.6, (u - 0.2) / 0.4) + tag("خرافة", 320, 270, (u - 0.5) / 0.4, ORANGE, 34) + tag("مالوش أساس علمي", 320, 720, (u - 1.0) / 0.4, BLUE, 30);
  return s;
});
// 17: نص فوق: بيوصل الأرض في الحلم… نص تحت: بيصحى كويس
shot(17, camMove([320, 522, 1.0], [320, 522, 1.04]), function (u, d, t) {
  var k = ease((u - 0.3) / 1.4), s = '<clipPath id="tp17"><rect x="-600" y="-600" width="1840" height="1110"/></clipPath><g clip-path="url(#tp17)"><g transform="translate(0 -170) scale(1 1)">';
  s += dreamBg(t, 1200) + R(-600, 600, 1840, 400, "#4a4a52", 2.6, 0) + (k < 1 ? faller(320, lerp(260, 440, k), 1.8, t * 0.3, 160) : person(320, 600 - 93 * 0.9, 1.8, POSE.STAND, { eyes: 1 }) + pbub(320, 600, (u - 1.7) / 0.3, E(0, 0, 120, 18, "#e8e2f0", 2) ) + sparkle(320, 380, t, 1, 5, 80));
  s += '</g></g>';
  s += '<g transform="translate(0 470) scale(1)"><clipPath id="bt17"><rect x="-600" y="40" width="1840" height="1000"/></clipPath><g clip-path="url(#bt17)" transform="translate(0 -180)">' + bedroom(t, { clock: 0 }) + sleeper(t, { up: ease((u - 1.8) / 0.5) * 0.7, eyes: u > 1.9 ? 1 : 0 }) + '</g></g>';
  s += line(-600, 510, 1240, 510, INK, 5) + check(540, 880, (u - 2.4) / 0.4) + tag("صحيوا عادي", 320, 470, (u - 2.6) / 0.4, OLIVE, 28);
  return s;
});
// 18: قهوة بالليل، وتوتر، وقلة نوم
shot(18, camMove([320, 560, 1.0], [320, 560, 1.05]), function (u, d, t) {
  var s = paper() + T("بيزوّدوا النفضة", 320, 180, 36, INK, 900);
  s += pbub(320, 360, (u - 0.8) / 0.4, coffee(0, 0, 1.3, t)) + tag("القهوة بالليل", 320, 470, (u - 1.0) / 0.4, ORANGE, 26);
  s += pbub(170, 650, (u - 2.0) / 0.4, stressCloud(0, 0, 1, t)) + tag("التوتر", 170, 780, (u - 2.2) / 0.4, OLIVE, 26);
  s += pbub(470, 650, (u - 2.9) / 0.4, wallClock(0, 0, 70, t, 2) + T("٣ الفجر", 0, 120, 26, BLUE, 900)) + tag("قلة النوم", 470, 820, (u - 3.1) / 0.4, BLUE, 26);
  return s;
});
// 19: جرس بيرن ولافتة «إنذار كاذب»… وزيزو نايم مرتاح
shot(19, camMove([320, 560, 1.0], [320, 560, 1.08]), function (u, d, t) {
  var s = bedroom(t, { clock: 0 }) + sleeper(t, {}) + bell(200, 300, 0.9, t, 1 - 0.7 * ease((u - 3.4) / 0.6));
  s += tag("موت حقيقي", 320, 160, (u - 0.4) / 0.4, BLUE, 28) + crossMark(320, 160, 1.1, (u - 1.0) / 0.4) + tag("إنذار ضرب غلط", 320, 470, (u - 2.4) / 0.4, ORANGE, 30);
  return s;
});
// 20: غابة قديمة بالليل، وقرد بدائي نايم فوق الشجر
shot(20, camMove([320, 600, 1.2], [340, 560, 1.0]), function (u, d, t) {
  var s = forest(t) + ape(380, BRY - 4, 1.5, t, {}) + zzz(300, BRY - 110, t, 1, "#cfe0ff");
  s += tag("نظرية", 160, 190, (u - 0.6) / 0.4, BLUE, 28) + tag("أجدادنا القدام", 330, 800, (u - 2.0) / 0.4, OLIVE, 28) + tag("فوق الشجر", 470, 330, (u - 4.2) / 0.4, ORANGE, 28);
  return s;
});
// 21: الفرع بيتهز، والقرد بيتنفض ويمسك في الفرع
shot(21, camMove([340, 560, 1.0], [360, 580, 1.15]), function (u, d, t) {
  var sk = u > 0.4 && u < 1.6 ? 1 : 0, gr = ease((u - 0.9) / 0.5);
  var s = forest(t, sk) + ape(380, BRY - 4 + (sk ? Math.sin(t * 22) * 5 : 0), 1.5, t, { jerk: u > 0.7 && u < 1.4 ? 1 : 0, grab: gr, awake: u > 0.8 });
  s += shake(380, BRY - 40, ease((u - 0.7) / 0.2) * (1 - ease((u - 1.5) / 0.3)), t) + tag("بيمسك في الفرع", 320, 820, (u - 1.2) / 0.4, ORANGE, 30) + check(520, 380, (u - 2.4) / 0.4);
  return s;
});
// 22: زمان وإنهارده: القرد على الفرع وزيزو في السرير، الاتنين نايمين
shot(22, camMove([320, 522, 1.06], [320, 522, 1.0]), function (u, d, t) {
  var s = '<clipPath id="tp22"><rect x="-600" y="-600" width="1840" height="1110"/></clipPath><g clip-path="url(#tp22)"><g transform="translate(0 -110)">' + forest(t) + ape(380, BRY - 4, 1.4, t, {}) + '</g></g>';
  s += '<clipPath id="bt22"><rect x="-600" y="510" width="1840" height="1000"/></clipPath><g clip-path="url(#bt22)"><g transform="translate(0 290)">' + bedroom(t, { clock: 0 }) + sleeper(t, {}) + '</g></g>';
  s += line(-600, 510, 1240, 510, INK, 5) + tag("زمان", 120, 120, (u - 0.2) / 0.4, OLIVE, 28) + tag("دلوقتي", 120, 580, (u - 0.6) / 0.4, BLUE, 28) + tag("بتنقذ من الموت", 380, 470, (u - 1.4) / 0.4, ORANGE, 28);
  return s;
});
