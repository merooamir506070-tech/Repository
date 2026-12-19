// ليه الراجل بينام بعد العلاقة: مشهد لكل سطر (0 لـ22)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom].
// رسومات مشتركة: أوضة النوم بالليل bedroom() + الزوجين في السرير couple()، وقطاع الراس headNew() للهرمونات (السطور 3–9) مع كاس الكوكتيل cocktail().
var NIGHTW = "#3b4660", NIGHTF = "#5a5048", BEDC = "#8c6a4a", SHEETC = "#e9e4d6", BLANK = "#7e9cc4", BLANKD = "#5f7ea6", PILLOW = "#f4efe0";
var BEDY = 640, SX = 340, SS = 2.8, WX = 232, WS = 2.6;   // سطح المرتبة، وحوض زيزو، وحوض الست
var PRL = "#8a6bbf", OXT = "#e0708a", AVP = "#4f86c6", SER = "#e2b23c", END = "#7ea04a";
POSE.SITUP = { tr: -130, th1: 0, sh1: 0, th2: -3, sh2: 2, ua1: 70, fa1: 40, ua2: 100, fa2: 60, hd: -20 };
POSE.PROP = { tr: -128, th1: 2, sh1: 0, th2: -2, sh2: 2, ua1: 100, fa1: 30, ua2: 106, fa2: 40, hd: 38 };
POSE.LEAN = { tr: -114, th1: 2, sh1: 0, th2: -2, sh2: 2, ua1: 96, fa1: 26, ua2: 104, fa2: 36, hd: 34 };
POSE.CUDDLE = { tr: -172, th1: 4, sh1: 0, th2: 0, sh2: 2, ua1: 40, fa1: 0, ua2: 60, fa2: 10, hd: -4 };
POSE.HOLD = { tr: -180, th1: 0, sh1: 0, th2: -3, sh2: 2, ua1: -40, fa1: 12, ua2: 4, fa2: 0, hd: -18 };
POSE.HUG = { tr: -118, th1: 0, sh1: 0, th2: -3, sh2: 2, ua1: 172, fa1: 150, ua2: 120, fa2: 80, hd: -28 };

// ══ أوضة نوم بالليل: شباك بقمر، ولمبة حيطة، وسرير ══
function bedroom(t, o) {
  o = o || {}; var on = o.lamp == null ? 1 : o.lamp;
  var s = paper() + R(-600, -600, 1840, 1300 + BEDY, NIGHTW, 0) + '<rect x="-600" y="-600" width="1840" height="' + (1300 + BEDY) + '" fill="url(#hatchW)" opacity=".12"/>';
  s += R(-600, FY, 1840, 700, NIGHTF, 0) + '<rect x="-600" y="' + FY + '" width="1840" height="700" fill="url(#hatch)" opacity=".5"/>' + line(-600, FY, 1240, FY, INK, 3);
  s += R(380, 170, 200, 240, "#1f2740", 3, 6);
  for (var i = 0; i < 9; i++) { var tw = 0.4 + 0.6 * Math.abs(Math.sin(t * 1.3 + i * 1.7)); s += op(tw, circle(395 + hash(i) * 170, 185 + hash(i + 9) * 200, 2.4, "#fff8d8", false, 0)); }
  s += '<circle cx="520" cy="230" r="70" fill="url(#glowW)" opacity=".35"/>' + circle(520, 230, 30, "#f6e7a8", false, 2) + circle(532, 222, 26, "#1f2740", false, 0);
  s += line(480, 170, 480, 410, INK, 4) + line(380, 290, 580, 290, INK, 4);
  s += shape("M370 160 C380 260 360 360 372 430 L340 430 C330 330 346 240 340 160 Z", "#b5838a", true, 2.4) + shape("M590 160 C580 260 600 360 588 430 L620 430 C630 330 614 240 620 160 Z", "#b5838a", true, 2.4);
  // لمبة حيطة بنور دافي
  if (on > 0) s += '<circle cx="230" cy="330" r="' + f(190 + 6 * Math.sin(t * 2)) + '" fill="url(#glowW)" opacity="' + f(0.55 * on) + '"/>';
  s += R(222, 300, 16, 30, "#6b5a45", 2, 3) + shape("M200 300 L260 300 L248 266 L212 266 Z", on > 0.5 ? "#f6d98a" : "#cfc6b0", false, 2.4);
  // السرير
  s += R(40, BEDY - 170, 34, 350, BEDC, 2.6, 6) + '<rect x="40" y="' + (BEDY - 170) + '" width="34" height="350" fill="url(#hatch)" opacity=".5"/>';
  s += R(60, BEDY, 560, 50, SHEETC, 2.6, 10) + R(60, BEDY + 50, 560, 70, BEDC, 2.6, 4) + '<rect x="60" y="' + (BEDY + 50) + '" width="560" height="70" fill="url(#hatch)" opacity=".5"/>';
  s += R(70, BEDY + 120, 22, 60, BEDC, 2.2, 3) + R(588, BEDY + 120, 22, 60, BEDC, 2.2, 3);
  s += G(112, BEDY - 70, 1, E(0, 0, 40, 64, PILLOW, 2.4), -18) + E(122, BEDY - 8, 62, 22, PILLOW, 2.4);
  return s;
}
function blanket(t) {
  var b = Math.sin(t * 1.2) * 3, x0 = 205;
  return shape("M" + x0 + " " + f(BEDY - 52 + b) + " C" + (x0 + 120) + " " + f(BEDY - 70 + b) + " " + (x0 + 260) + " " + f(BEDY - 50) + " 640 " + f(BEDY - 96) + " L640 " + (BEDY + 60) + " L" + (x0 - 20) + " " + (BEDY + 60) + " Z", BLANK, true, 2.6)
    + '<path d="M' + (x0 + 60) + ' ' + (BEDY - 52) + ' q40 30 20 100 M' + (x0 + 220) + ' ' + (BEDY - 50) + ' q30 30 10 100" stroke="' + BLANKD + '" stroke-width="2.4" fill="none"/>';
}
// الزوجين: o.zs (زيزو: 0 صاحي، 1 نايم)، o.ws (الست صاحية دايماً، eyes)، o.wl (ميلانها ناحيته 0..1)، o.hug (0..1)، o.yawn
function couple(t, o) {
  o = o || {}; var br = Math.sin(t * 1.6) * 1.2, hug = clamp(o.hug || 0), wl = clamp(o.wl || 0), s = "";
  var WP = lerpPose(lerpPose(POSE.PROP, POSE.LEAN, wl), POSE.CUDDLE, hug);
  s += person(lerp(WX + 18 * wl, 415, hug), lerp(BEDY - 42, BEDY - 60, hug), WS, WP, { who: "wife", eyes: o.weyes == null ? 1 : o.weyes, mouth: 0 });
  var ZP = lerpPose(POSE.LIE, POSE.HOLD, hug);
  s += person(SX, BEDY - 13 * SS + br, SS, ZP, { who: "zizo", eyes: (o.zs || 0) > 0.5 ? 0 : 1, mouth: o.yawn ? 1 : 0 });
  s += blanket(t);
  if ((o.zs || 0) > 0.5 && !o.noZ) s += zzz(150, BEDY - 120, t, 1, "#cfe0ff");
  return s;
}
function ZH() { return [SX - 79 * SS, BEDY - 40]; }            // راس زيزو نايم
function WH(wl) { return [WX - 100 + 30 * (wl || 0), 438]; }    // راس الست
function dim(k) { return '<rect x="-600" y="-600" width="1840" height="2300" fill="#10141c" opacity="' + f(0.5 * k) + '"/>'; }


// ══ راس شرح جديدة (قطاع سهمي بشكل زيزو): كتاف بقميص أزرق وياقة، شعر قصير، ودن، والمخ متلوّن بفصوصه، وتحت المهاد والغدة النخامية واضحين ══
var HNN = 0;
function headNew(x, y, s, t, o) {
  o = o || {}; var id = "hn" + (++HNN), g = "";
  var HEAD = "M-46 300 L-40 200 C-150 186 -224 108 -226 -8 C-228 -150 -126 -236 8 -236 C134 -236 214 -160 220 -58 C222 -34 220 -20 226 -4 C234 16 246 36 258 60 C250 70 240 72 232 74 C236 88 234 100 228 110 C232 126 226 142 212 150 C206 176 190 196 160 200 C128 204 108 214 100 240 L96 300 Z";
  var SK = "M-150 128 C-218 76 -216 -142 -122 -204 C-40 -250 112 -240 178 -154 C214 -104 214 -40 204 -2 C196 28 176 44 154 44 C126 44 112 62 102 84 L40 116 C0 144 -80 156 -150 128 Z";
  var BR = "M-138 100 C-200 46 -196 -128 -112 -180 C-32 -224 100 -214 160 -140 C190 -100 192 -40 180 -10 C170 14 150 22 130 22 C106 22 92 40 80 60 C40 76 0 70 -30 80 C-70 96 -110 112 -138 100 Z";
  g += '<defs><clipPath id="' + id + 'b"><path d="' + BR + '"/></clipPath></defs>';
  // كتاف وقميص بياقة
  g += shape("M-250 420 C-250 330 -170 290 -60 280 L120 280 C220 290 290 330 290 420 Z", SHIRT, true, 2.8);
  g += shape("M-50 276 L20 330 L-20 360 L-70 290 Z", "#44698c", false, 2.2) + shape("M100 276 L40 330 L80 358 L118 290 Z", "#44698c", false, 2.2);
  for (var b = 0; b < 2; b++) g += circle(30, 370 + b * 30, 4, INK, false, 0);
  // الراس والرقبة
  g += '<path d="' + HEAD + '" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2.8" stroke-linejoin="round"/><path d="' + HEAD + '" fill="url(#hatch)" opacity=".3"/>';
  // شعر قصير بخصلات
  g += '<path d="M-232 -10 C-238 -130 -160 -238 0 -246 C130 -250 204 -186 222 -110 C200 -120 190 -150 160 -166 C150 -150 130 -156 120 -176 C100 -160 70 -170 60 -190 C40 -172 0 -180 -14 -196 C-40 -176 -90 -180 -110 -196 C-130 -170 -170 -160 -190 -120 C-200 -80 -210 -40 -232 -10 Z" fill="' + HAIRC + '" stroke="' + INK + '" stroke-width="2.2"/>';
  // الجمجمة رفيعة
  g += '<path d="' + SK + '" fill="#f6f0e2" stroke="' + INK + '" stroke-width="2.6"/>';
  // المخ بفصوصه
  g += '<g clip-path="url(#' + id + 'b)">';
  g += '<path d="M30 -260 L300 -260 L300 100 L70 100 L50 20 Z" fill="#f2c48d"/>';
  g += '<path d="M30 -260 L50 20 L-60 -20 L-130 -260 Z" fill="#d9c6e8"/>';
  g += '<path d="M-130 -260 L-60 -20 L-90 120 L-260 120 L-260 -260 Z" fill="#bcd6ea"/>';
  g += '<path d="M-60 -20 L50 20 L70 100 L-90 120 Z" fill="#cfe2b8"/>';
  ["M-170 -60 C-150 -90 -160 -120 -130 -140", "M-140 0 C-110 -30 -130 -60 -96 -84", "M-80 -160 C-50 -176 -20 -168 0 -192", "M70 -176 C96 -150 120 -166 140 -146", "M120 -100 C150 -80 156 -50 178 -48", "M90 -40 C110 -30 120 -10 150 -14", "M-40 -110 C-20 -90 0 -110 20 -94", "M-10 30 C10 20 30 34 50 30", "M-60 60 C-40 46 -20 60 0 52"].forEach(function (d) { g += '<path d="' + d + '" stroke="' + INK + '" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".45"/>'; });
  g += '<path d="M40 -214 C30 -140 60 -60 50 20" stroke="' + INK + '" stroke-width="3" fill="none" stroke-dasharray="2 6" stroke-linecap="round" opacity=".7"/>';
  g += '</g><path d="' + BR + '" fill="none" stroke="' + INK + '" stroke-width="2.8"/>';
  // الجسم الجاسئ
  g += '<path d="M-90 -14 C-70 -70 60 -84 104 -26 C76 -50 -46 -50 -70 -4 Z" fill="#fbf4ea" stroke="' + INK + '" stroke-width="2"/>';
  // المخيخ بخطوط
  g += E(-108, 108, 56, 34, "#e3a79c", 2.4);
  for (var i = 0; i < 5; i++) g += '<path d="M' + (-156 + i * 6) + ' ' + (92 + i * 8) + ' q44 -14 94 0" stroke="#b96f66" stroke-width="2" fill="none"/>';
  // جذع المخ والحبل الشوكي
  g += '<path d="M-20 46 C-24 90 -16 112 -26 140 C-34 168 -38 200 -42 300 L-8 300 C-4 200 4 168 12 140 C22 110 20 86 18 50 Z" fill="#f0c49a" stroke="' + INK + '" stroke-width="2.4"/>';
  // تحت المهاد والغدة النخامية
  g += '<path d="M40 56 L54 76" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/>' + E(56, 84, 14, 10, "#e58fa8", 2.2) + E(38, 50, 22, 14, "#f6b5c8", 2.2) + '<ellipse cx="38" cy="50" rx="22" ry="14" fill="url(#hatch)" opacity=".4"/>';
  // الوش: عين مقفولة مرتاحة وحاجب ودن
  g += '<path d="M194 -4 q16 8 30 0" stroke="' + INK + '" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M196 2 l-3 6 M206 6 l-1 6 M216 5 l1 6" stroke="' + INK + '" stroke-width="1.4"/>';
  g += '<path d="M190 -26 q18 -10 36 -2" stroke="' + HAIRC + '" stroke-width="6" fill="none" stroke-linecap="round"/>';
  g += '<path d="M220 150 q8 5 14 -2" stroke="#9a5a4a" stroke-width="2.6" fill="none"/>';
  return G(x, y, s, g);
}

// ══ قطاع الراس ══
var HX = 300, HY = 450, HSC = 1.05;
function hp(p) { return [HX + p[0] * HSC, HY + p[1] * HSC]; }
var HYPO = [40, 52], FRONT = [140, -60];
function brainView(t, o) {
  o = o || {}; var s = paper() + headNew(HX, HY, HSC, t, {});
  // الغدة النخامية وتحت المهاد
  var src = hp(HYPO);
  if (o.glow) s += '<circle cx="' + f(src[0]) + '" cy="' + f(src[1]) + '" r="' + f(50 + 6 * Math.sin(t * 6)) + '" fill="url(#glowO)" opacity="' + f(o.glow) + '"/>';
  if (o.front != null) {   // مقدمة المخ: 1 منوّرة، 0 مطفية
    var fp = hp(FRONT), fk = o.front;
    s += '<ellipse cx="' + f(fp[0]) + '" cy="' + f(fp[1]) + '" rx="' + f(70 + 5 * Math.sin(t * 5)) + '" ry="70" fill="url(#glowO)" opacity="' + f(0.9 * fk) + '"/>';
    s += G(HX, HY, HSC, '<path d="M110 -150 C160 -130 190 -90 186 -20 C170 0 140 10 120 -10 C100 -50 90 -110 110 -150 Z" fill="' + (fk > 0.5 ? "#f2a46a" : "#a9a6a0") + '" opacity="' + f(0.35 + 0.25 * (1 - fk)) + '"/>');
  }
  if (o.calm) s += '<ellipse cx="' + f(HX - 10) + '" cy="' + f(HY - 90) + '" rx="210" ry="150" fill="#9fd0c0" opacity="' + f(0.25 * o.calm * (0.8 + 0.2 * Math.sin(t * 2))) + '"/>';
  return s;
}
// شكل كل هرمون
function hShape(i, x, y, s) {
  if (i === 0) return circle(x, y, 7 * s, PRL, false, 1.6);
  if (i === 1) return heart(x, y + 2 * s, 0.32 * s, OXT);
  if (i === 2) return G(x, y, s, shape("M0 -9 C5 -2 7 2 7 5 C7 9 3 11 0 11 C-3 11 -7 9 -7 5 C-7 2 -5 -2 0 -9 Z", AVP, false, 1.6));
  if (i === 3) return star(x, y, 8 * s, SER);
  return G(x, y, s, shape("M0 -8 L8 0 L0 8 L-8 0 Z", END, false, 1.6));
}
// نقط هرمونات طالعة من تحت المهاد وبتنتشر في المخ ولتحت الرقبة. which: قايمة الهرمونات، k قوة
function hormones(t, which, k, n) {
  if (k <= 0) return ""; var s = "", src = hp(HYPO); n = n || 9;
  which.forEach(function (h) {
    for (var i = 0; i < n; i++) {
      var sd = h * 31 + i, a = hash(sd) * 6.283, p = (t * 0.35 + hash(sd + 7)) % 1, r = 40 + p * (150 + 70 * hash(sd + 3));
      var x = src[0] + Math.cos(a) * r * 1.1, y = src[1] + Math.sin(a) * r * 0.8;
      if (hash(sd + 11) < 0.3) { x = src[0] - 60 + 40 * hash(sd + 2); y = src[1] + p * 380; }   // نازلة مع الدم
      s += op(k * Math.sin(p * 3.14), hShape(h, x, y, 1.15));
    }
  });
  return s;
}
// كاس كوكتيل: n طبقات مليانة (0..5 كسر)
var HCOL = [PRL, OXT, AVP, SER, END];
function cocktail(x, y, s, t, n, k) {
  k = pop(k); if (k <= 0) return ""; var g = "", H = 150, W0 = 50, W1 = 70;
  g += '<defs><clipPath id="ck' + (++CLIPN) + '"><path d="M' + (-W1) + ' ' + (-H) + ' L' + W1 + ' ' + (-H) + ' L' + W0 + ' 0 L' + (-W0) + ' 0 Z"/></clipPath></defs>';
  var cid = "ck" + CLIPN, L = '<g clip-path="url(#' + cid + ')">';
  for (var i = 0; i < 5; i++) { var fill = clamp(n - i); if (fill <= 0) break; var h = 28, yy = -h * (i + fill); var wv = Math.sin(t * 3 + i) * 3; L += '<path d="M-80 ' + f(-h * i) + ' L80 ' + f(-h * i) + ' L80 ' + f(yy + wv) + ' Q0 ' + f(yy - wv) + ' -80 ' + f(yy + wv) + ' Z" fill="' + HCOL[i] + '" opacity=".85"/>'; }
  for (var b = 0; b < 5; b++) { var p = (t * 0.5 + b / 5) % 1; if (n > 0.5) L += op(1 - p, circle(-30 + b * 15, -p * Math.min(n, 5) * 28, 4, "#fff", false, 1)); }
  L += '</g>';
  g += L + '<path d="M' + (-W1) + ' ' + (-H) + ' L' + (-W0) + ' 0 L' + W0 + ' 0 L' + W1 + ' ' + (-H) + '" fill="none" stroke="' + INK + '" stroke-width="3.4" stroke-linejoin="round"/>';
  g += '<path d="M' + (-W1 + 14) + ' ' + (-H + 12) + ' L' + (-W0 + 10) + ' -14" stroke="#fff" stroke-width="5" opacity=".5" stroke-linecap="round"/>';
  g += R(-48, 0, 96, 14, "#f8f2e4", 2.6, 6) + line(70, -H, 92, -H - 40, ORANGE, 5) + circle(94, -H - 44, 8, "#d8504a", false, 2);
  return G(x, y, s * k, g);
}

// ══ حاجات صغيرة ══
function battery(x, y, s, lvl, t, charging) {
  var c = lvl > 0.5 ? OLIVE : lvl > 0.2 ? SER : "#d8504a", g = R(-60, -30, 120, 60, "#f8f2e4", 3, 10) + R(60, -12, 12, 24, INK, 0, 3) + R(-52, -22, 104 * clamp(lvl), 44, c, 0, 6);
  if (charging) g += G(0, 0, 0.8, shape("M6 -28 L-14 4 L0 4 L-6 28 L16 -6 L2 -6 Z", "#ffd84a", false, 2.2));
  return G(x, y, s, g);
}
function flame(x, y, s, t) { var w = Math.sin(t * 9) * 4; return G(x, y, s, shape("M0 40 C-34 40 -40 10 -26 -10 C-20 -2 -16 0 -14 -4 C-18 -26 -2 -44 6 -56 C8 -36 30 -24 30 6 C30 30 18 40 0 40 Z", ORANGE, false, 2.6) + shape("M0 36 C-14 36 -18 20 -10 8 C-6 14 -2 14 0 " + f(4 + w) + " C6 14 14 20 12 26 C10 32 6 36 0 36 Z", "#ffd36a", false, 1.8)); }
function hourglass(x, y, s, t, rot) {
  var p = (t * 0.25) % 1, g = R(-40, -64, 80, 10, BEDC, 2.4, 3) + R(-40, 54, 80, 10, BEDC, 2.4, 3);
  g += shape("M-30 -54 L30 -54 C30 -20 6 -10 4 0 C6 10 30 20 30 54 L-30 54 C-30 20 -6 10 -4 0 C-6 -10 -30 -20 -30 -54 Z", "#eef4f6", false, 2.6);
  g += shape("M" + f(-22 + 14 * p) + " " + f(-46 + 34 * p) + " L" + f(22 - 14 * p) + " " + f(-46 + 34 * p) + " L0 -4 Z", SER, false, 1.4) + shape("M-22 50 L22 50 L" + f(10 - 8 * p) + " " + f(50 - 30 * p) + " L" + f(-10 + 8 * p) + " " + f(50 - 30 * p) + " Z", SER, false, 1.4) + line(0, -4, 0, 48, SER, 2);
  return G(x, y, s, g, rot || 0);
}
function calmWave(x, y, w, t, amp, col) { var P = []; for (var i = 0; i <= 40; i++) P.push([x - w / 2 + w * i / 40, y + Math.sin(i / 40 * 18 - t * 4) * amp]); return '<path d="' + smooth(P) + '" stroke="' + (col || BLUE) + '" stroke-width="5" fill="none" stroke-linecap="round"/>'; }
function hearts(x, y, t, k, n, col) { var s = ""; for (var i = 0; i < (n || 6); i++) { var p = (t * 0.4 + i / (n || 6)) % 1; s += op(k * Math.sin(p * 3.14), heart(x + Math.sin(p * 6 + i) * 30 + (hash(i) - 0.5) * 80, y - p * 200, 0.5 + 0.3 * hash(i + 4), col || OXT)); } return s; }
function road(t, y) { var s = R(-600, y, 1840, 600, "#b9b2a4", 0) + '<rect x="-600" y="' + y + '" width="1840" height="600" fill="url(#hatch)" opacity=".5"/>' + line(-600, y, 1240, y, INK, 3); for (var i = 0; i < 12; i++) { var x = ((i * 120 - t * 160) % 1440 + 1440) % 1440 - 300; s += R(x, y + 60, 60, 10, "#f8f2e4", 1.6, 4); } return s; }
function walk2(t) { var a = Math.sin(t * 6), P = lerpPose(POSE.STAND, POSE.STAND, 0); P.th1 = 90 - 24 * a; P.th2 = 90 + 24 * a; P.sh1 = P.th1 + (a > 0 ? 6 : 26); P.sh2 = P.th2 + (a < 0 ? 6 : 26); P.ua1 = 90 + 26 * a; P.ua2 = 90 - 26 * a; P.fa1 = P.ua1 - 20; P.fa2 = P.ua2 - 20; P.tr = -88; return P; }
function cloudsBg(t) { var s = ""; for (var i = 0; i < 4; i++) { var x = ((i * 260 - t * 40) % 1040 + 1040) % 1040 - 200, y = 180 + hash(i) * 260; s += G(x, y, 1, circle(-30, 0, 30, "#fff", false, 2) + circle(10, -14, 38, "#fff", false, 2) + circle(50, 0, 28, "#fff", false, 2) + R(-30, 0, 80, 28, "#fff", 0)); } return s; }
function tree(x, y, s) { return G(x, y, s, R(-8, -60, 16, 60, BEDC, 2.2, 3) + circle(0, -84, 40, OLIVE, true, 2.4)); }
function studyCard(t, k) {
  k = pop(k); if (k <= 0) return "";
  var g = card(-220, -170, 440, 340) + R(-220, -170, 440, 70, BLUE, 2.6, 14) + R(-220, -120, 440, 20, BLUE, 0) + T("University of Michigan", 0, -125, 28, "#fff", 800) + T("٢٠١١", 0, -40, 44, ORANGE, 900);
  g += G(-110, 60, 1, R(-70, 0, 140, 22, SHEETC, 2, 6) + R(-70, 22, 140, 16, BEDC, 2, 3) + E(-50, -4, 18, 8, PILLOW, 1.6) + circle(-46, -16, 13, SKINB, false, 1.8) + shape("M-30 -6 L66 -6 L66 6 L-30 6 Z", BLANK, false, 1.8) + zzz(-30, -40, t, 1, BLUE));
  g += G(110, 60, 1, circle(0, -20, 18, SKINB, false, 2) + '<path d="M-18 -26 C-20 -44 18 -46 18 -26 L20 6 L-20 6 Z" fill="#2b1d16" stroke="' + INK + '" stroke-width="1.6"/>' + circle(0, -18, 15, SKINB, false, 1.6) + shape("M-26 30 C-26 6 26 6 26 30 Z", "#cf7f86", false, 2) + heart(34, -56 + Math.sin(t * 4) * 3, 0.6, OXT));
  return G(320, 520, k, g);
}

// ══════════════ المشاهد ══════════════
// 0: الزوجين في السرير بالليل: الراجل عينه بتقفل وبينام، والست صاحية بتبصله
shot(0, camMove([320, 560, 1.0], [260, 560, 1.12]), function (u, d, t) {
  var zs = ease((u - 1.2) / 0.6), s = bedroom(t) + couple(t, { zs: zs });
  s += qMark(70, 330, (u - 2.2) / 0.4, t, 0.9) + tag("بينام على طول", 330, 860, (u - 2.0) / 0.4, ORANGE, 30);
  return s;
});
// 1: قرب على الست: كسلان؟ ولا مش مهتم؟
shot(1, camMove([220, 520, 1.25], [200, 500, 1.4]), function (u, d, t) {
  var s = bedroom(t) + couple(t, { zs: 1 });
  s += tag("كسلان؟", 180, 260, (u - 0.2) / 0.4, BLUE, 28) + tag("مش مهتم؟", 260, 340, (u - 1.0) / 0.4, ORANGE, 28);
  return s;
});
// 2: ✗ على الاتنين… ودايرة تكبير على دماغه فيها كيمياء
shot(2, camMove([220, 520, 1.25], [200, 540, 1.15]), function (u, d, t) {
  var s = bedroom(t) + couple(t, { zs: 1 }), z = ZH();
  s += op(1 - ease((u - 1.0) / 0.3), tag("كسلان؟", 180, 260, 1, BLUE, 28) + tag("مش مهتم؟", 260, 340, 1, ORANGE, 28) + crossMark(180, 260, 0.8, (u - 0.1) / 0.3) + crossMark(260, 340, 0.8, (u - 0.4) / 0.3));
  var ik = (u - 1.1) / 0.4;
  s += op(ease(ik), line(z[0], z[1] - 10, 220, 400, ORANGE, 3, ' stroke-dasharray="8 6"'));
  s += inset(260, 330, 140, '<rect x="-200" y="-200" width="400" height="400" fill="' + PAPER + '"/>' + headNew(0, 20, 0.55, t, {}) + hormones(t * 1.2, [0, 1, 2, 3, 4], 1, 3), ik);
  s += tag("كيمياء", 260, 520, (u - 1.5) / 0.4, OLIVE, 30) + sparkle(260, 330, t, ease(ik), 6, 120);
  return s;
});
// 3: قطاع الراس: تحت المهاد بينور ويطلق كوكتيل هرمونات
shot(3, camMove([300, 560, 1.0], [310, 580, 1.06]), function (u, d, t) {
  var src = hp(HYPO), s = brainView(t, { glow: ease((u - 0.3) / 0.5) }) + hormones(t, [0, 1, 2, 3, 4], ease((u - 1.2) / 0.6), 5);
  s += label(src[0], src[1], 520, 760, "مركز الهرمونات", ORANGE, ease((u - 0.5) / 0.5), 22) + cocktail(150, 1000, 0.85, t, 0, (u - 2.0) / 0.4) + tag("كوكتيل هرمونات", 420, 960, (u - 2.4) / 0.4, ORANGE, 26);
  return s;
});
// 4: البرولاكتين (بنفسجي): الكاس بيتملى أول طبقة… إحساس بالاكتفاء
shot(4, camMove([310, 580, 1.06], [300, 600, 1.1]), function (u, d, t) {
  var s = brainView(t, { glow: 1 }) + hormones(t, [0], ease(u / 0.5), 12) + cocktail(150, 1000, 0.85, t, ease((u - 0.6) / 1.0), 1);
  s += tag("البرولاكتين", 420, 900, (u - 0.3) / 0.4, PRL, 28) + tag("الاكتفاء ✓", 450, 990, (u - 2.2) / 0.4, OLIVE, 24);
  return s;
});
// 5: الأوكسيتوسين (قلوب وردي): هرمون الحضن
shot(5, camMove([300, 600, 1.1], [300, 590, 1.06]), function (u, d, t) {
  var s = brainView(t, { glow: 1 }) + hormones(t, [0], 0.4, 6) + hormones(t, [1], ease(u / 0.5), 12) + cocktail(150, 1000, 0.85, t, 1 + ease((u - 0.4) / 1.0), 1);
  s += tag("الأوكسيتوسين", 420, 900, (u - 0.3) / 0.4, OXT, 28) + tag("هرمون الحضن", 450, 990, (u - 1.4) / 0.4, OXT, 24);
  return s;
});
// 6: الفازوبريسين (نقط زرقا): الجسم بيرتخي
shot(6, camMove([300, 590, 1.06], [300, 600, 1.1]), function (u, d, t) {
  var s = brainView(t, { glow: 1 }) + hormones(t, [0, 1], 0.4, 5) + hormones(t, [2], ease(u / 0.5), 12) + cocktail(150, 1000, 0.85, t, 2 + ease((u - 0.4) / 1.0), 1);
  s += tag("الفازوبريسين", 420, 900, (u - 0.3) / 0.4, AVP, 28) + tag("يرتخي", 450, 990, (u - 1.6) / 0.4, BLUE, 24);
  return s;
});
// 7: السيروتونين والإندورفين: مهدئات طبيعية
shot(7, camMove([300, 600, 1.1], [300, 590, 1.05]), function (u, d, t) {
  var s = brainView(t, { glow: 1 }) + hormones(t, [0, 1, 2], 0.35, 4) + hormones(t, [3], ease(u / 0.5), 9) + hormones(t, [4], ease((u - 1.0) / 0.5), 9) + cocktail(150, 1000, 0.85, t, 3 + ease((u - 0.3) / 0.9) + ease((u - 1.2) / 0.9), 1);
  s += tag("السيروتونين", 430, 870, (u - 0.2) / 0.4, SER, 24) + tag("الإندورفين", 430, 940, (u - 1.1) / 0.4, END, 24) + tag("مهدئات طبيعية", 320, 1010, (u - 2.4) / 0.4, OLIVE, 24);
  return s;
});
// 8: الكاس مليان، والمخ كله بيهدى: «ارتاح»
shot(8, camMove([300, 590, 1.05], [300, 560, 1.0]), function (u, d, t) {
  var s = brainView(t, { glow: 1 - 0.5 * ease(u / d), calm: ease((u - 1.4) / 1.0) }) + hormones(t, [0, 1, 2, 3, 4], 0.7, 4) + cocktail(150, 1000, 0.85, t, 5, 1);
  s += sparkle(150, 920, t, 1, 5, 90) + check(480, 260, (u - 1.6) / 0.4) + tag("كل حاجة تمام", 430, 900, (u - 1.0) / 0.4, OLIVE, 26) + tag("ارتاح", 430, 990, (u - 2.8) / 0.4, BLUE, 32);
  return s;
});
// 9: مقدمة المخ (التفكير والتركيز) بتطفي، وعداد النشاط بينزل
shot(9, camMove([320, 560, 1.0], [380, 470, 1.2]), function (u, d, t) {
  var fk = 1 - ease((u - 2.4) / 2.0), fp = hp(FRONT), s = brainView(t, { front: fk, calm: 0.6 });
  s += label(fp[0], fp[1], 470, 190, "الجزء الأمامي", ORANGE, ease((u - 0.6) / 0.5), 22);
  s += tag("التفكير", 470, 720, (u - 1.6) / 0.4, BLUE, 22) + tag("التركيز", 470, 790, (u - 2.0) / 0.4, BLUE, 22);
  s += op(ease((u - 2.2) / 0.4), R(190, 860, 260, 34, "#f8f2e4", 2.6, 16) + R(194, 864, 252 * (0.15 + 0.85 * fk), 26, fk > 0.5 ? ORANGE : PUTTY, 0, 12) + T("النشاط", 320, 930, 24, INK, 900) + arrow(480, 860, 480, 920, BLUE, 5, ease((u - 2.6) / 0.5)));
  return s;
});
// 10: أشعة على المخ من هولندا: البقع السخنة (القلق والتحكم) بتبرد
shot(10, camMove([300, 540, 1.0], [300, 520, 1.06]), function (u, d, t) {
  var hot = 1 - 0.85 * ease((u - 1.6) / 1.8), s = '<rect x="-600" y="-600" width="1840" height="2300" fill="#1d2228"/>' + headSec(HX, HY + 20, HSC, t, { scan: 1, hot: hot });
  var sy = 200 + ((u * 260) % 700); s += op(clamp(u / 0.4) * (1 - ease((u - 3.4) / 0.4)), line(-100, sy, 740, sy, "#9fe6ff", 4) + '<rect x="-100" y="' + f(sy - 40) + '" width="840" height="40" fill="#9fe6ff" opacity=".12"/>');
  s += tag("هولندا", 140, 210, (u - 0.2) / 0.4, BLUE, 28) + tag("القلق والتحكم", 330, 900, (u - 1.4) / 0.4, ORANGE, 26) + tag("بتهدى", 480, 990, (u - 3.0) / 0.4, OLIVE, 28);
  return s;
});
// 11: المجهود: زيزو واقف وبطارية بتفضى ونقط عرق
shot(11, camMove([320, 600, 1.0], [300, 600, 1.08]), function (u, d, t) {
  var lv = 1 - 0.75 * ease((u - 0.3) / 2.2), s = floorBg(t) + person(240, FY - 93 * 2.6, 2.6, lerpPose(POSE.STAND, POSE.TENSE, 0.15 + 0.1 * Math.sin(t * 2)), { who: "zizo" });
  for (var i = 0; i < 3; i++) { var p = (t * 0.7 + i / 3) % 1; s += op(Math.sin(p * 3.14) * ease((u - 0.8) / 0.4), dropS(180 + i * 70, 300 + p * 80, 0.9, "#8fc4e0")); }
  s += battery(470, 420, 1.3, lv, t) + tag("المجهود", 460, 280, (u - 0.4) / 0.4, ORANGE, 28) + tag("مش قليل", 460, 560, (u - 1.8) / 0.4, OLIVE, 26);
  return s;
});
// 12: دراسة كندا: عداد سعرات بيعدّ لـ١٠٠
shot(12, camMove([320, 560, 1.0], [320, 560, 1.06]), function (u, d, t) {
  var n = counter(u, 1.6, 4.2, 0, 100), s = paper() + card(130, 230, 380, 120) + T("كندا ٢٠١٣", 320, 305, 40, BLUE, 900);
  s += pbub(320, 600, (u - 0.8) / 0.4, flame(0, 0, 2.6, t)) + numBox(ar(n) + " سعر حراري", 320, 840, (u - 1.4) / 0.4, 30) + tag("في المرة", 320, 950, (u - 4.0) / 0.4, ORANGE, 26);
  return s;
});
// 13: زيزو ماشي على طريق، وساعة بتتملى لنص ساعة
shot(13, camMove([320, 580, 1.0], [320, 580, 1.05]), function (u, d, t) {
  var s = paper() + R(-600, -600, 1840, 1400, "#dfe8ea", 0) + cloudsBg(t) + road(t, 760);
  s += person(260, 760 - 93 * 2.4, 2.4, walk2(t), { who: "zizo" });
  s += clockC(470, 300, 80, 0.5 * ease((u - 0.3) / 1.6), t, OLIVE) + tag("نص ساعة مشي", 320, 950, (u - 0.8) / 0.4, OLIVE, 30);
  return s;
});
// 14: الشباك بالليل: قمر ونجوم
shot(14, camMove([440, 340, 1.5], [400, 420, 1.15]), function (u, d, t) {
  var s = bedroom(t) + couple(t, { zs: 0, weyes: 1 }) + sparkle(520, 230, t, 1, 5, 70);
  s += tag("بالليل", 480, 480, (u - 0.8) / 0.4, BLUE, 30);
  return s;
});
// 15: تعبان + الأوضة بتضلم + ميلاتونين نازل
shot(15, camMove([300, 540, 1.05], [260, 560, 1.12]), function (u, d, t) {
  var off = ease((u - 2.0) / 0.5), z = ZH(), s = bedroom(t, { lamp: 1 - off }) + couple(t, { zs: 0, yawn: u > 0.4 && u < 1.6 }) + dim(off * 0.8);
  s += battery(300, 430, 0.8, 0.2, t) + tag("تعبان", 300, 360, (u - 0.6) / 0.4, ORANGE, 24);
  s += tag("ضلمة", 230, 200, (u - 2.2) / 0.4, BLUE, 26);
  var mk = ease((u - 3.2) / 0.5); for (var i = 0; i < 6; i++) { var p = (t * 0.5 + i / 6) % 1; s += op(mk * Math.sin(p * 3.14), circle(lerp(500, z[0] + 20, p) + Math.sin(p * 9 + i) * 14, lerp(260, z[1] - 30, p), 7, "#c9b8f0", false, 1.6)); }
  s += tag("الميلاتونين", 470, 500, (u - 3.6) / 0.4, PRL, 24);
  return s;
});
// 16: كل الإشارات بتتجمع: «نام»
shot(16, camMove([280, 540, 1.05], [220, 560, 1.2]), function (u, d, t) {
  var z = ZH(), zs = ease((u - 1.8) / 0.4), s = bedroom(t, { lamp: 0 }) + couple(t, { zs: zs }) + dim(0.8);
  [[520, 230], [300, 430], [460, 820]].forEach(function (p, i) { s += arrow(p[0], p[1], lerp(p[0], z[0] + 30, 0.8), lerp(p[1], z[1] - 30, 0.8), ORANGE, 5, ease((u - 0.2 - i * 0.25) / 0.5)); });
  s += pbub(460, 820, (u - 0.6) / 0.3, cocktail(0, 30, 0.4, t, 5, 1));
  s += tag("نام", 200, 400, (u - 1.9) / 0.3, BLUE, 44);
  return s;
});
// 17: هو نايم… وهي صاحية: ليه هو أسرع؟
shot(17, camMove([260, 540, 1.1], [240, 540, 1.15]), function (u, d, t) {
  var z = ZH(), w = WH(), s = bedroom(t, { lamp: 0.4 }) + couple(t, { zs: 1 }) + dim(0.4);
  s += tag("هو", z[0] + 40, z[1] + 120, (u - 0.2) / 0.3, BLUE, 24) + tag("هي", w[0] - 20, w[1] - 90, (u - 0.5) / 0.3, OXT, 24) + qMark(330, 300, (u - 0.8) / 0.4, t, 0.9) + tag("أسرع من الست؟", 380, 880, (u - 1.0) / 0.4, ORANGE, 28);
  return s;
});
// 18: فترة راحة إجبارية: ساعة رملية وبطارية بتشحن فوقه
shot(18, camMove([240, 560, 1.15], [260, 540, 1.25]), function (u, d, t) {
  var s = bedroom(t, { lamp: 0.4 }) + couple(t, { zs: 1 }) + dim(0.4);
  s += pbub(260, 380, (u - 0.6) / 0.4, hourglass(0, 0, 0.9, t)) + pbub(380, 380, (u - 1.8) / 0.4, battery(0, 0, 0.7, 0.2 + 0.6 * ((t * 0.3) % 1), t, 1));
  s += tag("فترة راحة إجبارية", 330, 860, (u - 1.2) / 0.4, ORANGE, 26);
  return s;
});
// 19: هي: موجة بتهدى ببطء، محتاجة وقت أطول
shot(19, camMove([220, 500, 1.3], [200, 490, 1.4]), function (u, d, t) {
  var w = WH(), amp = lerp(26, 8, ease(u / d)), s = bedroom(t, { lamp: 0.4 }) + couple(t, { zs: 1 }) + dim(0.4);
  s += calmWave(w[0] + 60, 280, 200, t * 0.7, amp, OXT) + tag("بتسترخي", 170, 200, (u - 0.4) / 0.4, OLIVE, 24) + tag("وقت أطول", 260, 720, (u - 1.8) / 0.4, BLUE, 26);
  return s;
});
// 20: بتقرب منه شوية: مش زعلانة، عايزة تفضل قريبة
shot(20, camMove([230, 520, 1.25], [230, 530, 1.3]), function (u, d, t) {
  var wl = ease((u - 2.2) / 1.0), w = WH(wl), s = bedroom(t, { lamp: 0.5 }) + couple(t, { zs: 1, wl: wl }) + dim(0.35);
  s += op(1 - ease((u - 2.0) / 0.3), tag("زعلانة", 200, 260, (u - 0.6) / 0.4, GREY, 24) + crossMark(200, 260, 0.7, (u - 1.0) / 0.3));
  s += pbub(w[0] + 70, w[1] - 70, (u - 2.6) / 0.4, heart(0, 0, 0.9 + 0.1 * Math.sin(t * 7), OXT)) + tag("قريبة", 280, 720, (u - 2.8) / 0.4, OXT, 28);
  return s;
});
// 21: كارت دراسة ميشيجان ٢٠١١: هو نايم الأول… هي عايزة حضن وكلام
shot(21, camMove([320, 540, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var s = paper() + studyCard(t, (u - 0.2) / 0.5);
  s += tag("ينام الأول", 210, 790, (u - 2.0) / 0.4, BLUE, 24) + tag("حضن وكلام", 430, 790, (u - 4.0) / 0.4, OXT, 26) + pbub(430, 300, (u - 4.4) / 0.4, '<path d="M-60 -36 h120 a14 14 0 0 1 14 14 v40 a14 14 0 0 1 -14 14 h-80 l-24 20 v-20 h-16 a14 14 0 0 1 -14 -14 v-40 a14 14 0 0 1 14 -14 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + T("…", 0, 6, 40, INK, 900));
  return s;
});
// 22: الحل: حضن خمس دقايق، والأوكسيتوسين بيطلع قلوب
shot(22, camMove([260, 560, 1.15], [250, 560, 1.25]), function (u, d, t) {
  var hg = ease((u - 0.4) / 1.0), s = bedroom(t, { lamp: 0.8 }) + couple(t, { zs: hg < 0.3 ? 1 : 0, hug: hg, weyes: hg > 0.6 ? 0 : 1 });
  s += clockC(380, 300, 54, 1 * ease((u - 1.2) / 2.4), t, OXT) + numBox("٥ دقايق", 380, 400, (u - 1.2) / 0.4, 20) + hearts(230, 520, t, ease((u - 2.6) / 0.5), 7, OXT);
  s += tag("حضن", 200, 220, (u - 1.0) / 0.4, OXT, 30) + tag("الأوكسيتوسين", 320, 860, (u - 2.8) / 0.4, OXT, 28);
  return s;
});
