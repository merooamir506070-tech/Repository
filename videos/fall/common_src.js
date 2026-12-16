var BRAIN = "#e9b8ae", BRAIND = "#d99a90", CAUD = "#8fb0cf", THAL = "#c3a3d3", OFCC = "#f0a06a", GERM = "#7ea04a", FIRE = "#f08a2a", TILE = "#dfe7e6", WOOD3 = "#a8794a", DOORC = "#b98a5a", SEP = "#e2cfa6";
var FY = 900;   // الأرض
var HX = 290, HY = 640, HS = 0.92;   // مكان قطاع الراس

// ══ إيد بتشاور (من فيديو الحمام) ══
function hand(x, y, s, rot) { return G(x, y, s, shape("M0 0 L-8 -60 C-10 -76 8 -78 10 -62 L14 -20 L18 -30 C22 -44 38 -40 36 -26 L40 -30 C46 -42 60 -36 58 -22 L62 -24 C68 -34 82 -28 80 -14 L74 40 C70 60 54 70 34 70 L12 70 C0 60 -6 40 0 0 Z", SKINB, false, 2.4), rot); }

// ══ بوزات زيزو الزيادة ══
POSE.REACH = { tr: -90, th1: 92, sh1: 90, th2: 86, sh2: 90, ua1: 30, fa1: -4, ua2: 84, fa2: 92, hd: 6 };
POSE.THINK = { tr: -90, th1: 92, sh1: 90, th2: 86, sh2: 90, ua1: 60, fa1: -120, ua2: 84, fa2: 92, hd: -8 };
POSE.SCARED = { tr: -96, th1: 96, sh1: 92, th2: 84, sh2: 88, ua1: -30, fa1: -150, ua2: 70, fa2: -140, hd: 8 };
POSE.WASH = { tr: -82, th1: 92, sh1: 90, th2: 86, sh2: 90, ua1: 50, fa1: 10, ua2: 40, fa2: 0, hd: 18 };
POSE.SMILE = { tr: -90, th1: 92, sh1: 90, th2: 86, sh2: 90, ua1: 100, fa1: 96, ua2: 80, fa2: 88, hd: 0 };
function walkPose(t, sp) { var a = Math.sin(t * (sp || 7)); return lerpPose(lerpPose(POSE.STAND, POSE.WALK, (a + 1) / 2), lerpPose(POSE.WALK, POSE.STAND, (a + 1) / 2), 0.5 + 0.5 * a); }

// ══ أوضة: ورق + أرضية ══
function floorBg(t, col) { return paper() + R(-600, FY, 1840, 700, col || "#e3d6bb", 0) + '<rect x="-600" y="' + FY + '" width="1840" height="700" fill="url(#hatch)" opacity=".5"/>' + line(-600, FY, 1240, FY, INK, 3); }
// ══ ناس صغيرين (راس وكتف) ══
function mini(x, y, s, col, glow) { return G(x, y, s, (glow ? '<circle cy="-14" r="34" fill="url(#glowO)"/>' : "") + shape("M-16 14 C-16 -4 16 -4 16 14 Z", col, false, 1.6) + circle(0, -12, 10, glow ? "#f7c9a8" : SKINB, false, 1.6)); }

// ══ سحابة فكرة ══
function cloud(x, y, s, inner, k) { k = pop(k); if (k <= 0) return ""; var g = ""; [[-60, 0, 50], [0, -24, 60], [64, -4, 50], [24, 30, 46], [-34, 30, 44]].forEach(function (c) { g += circle(c[0], c[1], c[2], "#fff", false, 2.4); }); [[-60, 0, 47], [0, -24, 57], [64, -4, 47], [24, 30, 43], [-34, 30, 41]].forEach(function (c) { g += '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + c[2] + '" fill="#fff"/>'; }); return G(x, y, s * k, g + inner); }
function trailDots(x1, y1, x2, y2, k) { var s = ""; for (var i = 0; i < 3; i++) s += op(clamp(k * 3 - i), circle(lerp(x1, x2, i / 3), lerp(y1, y2, i / 3), 6 + i * 4, "#fff", false, 2)); return s; }
// ══ جرس إنذار: ring من 0 (ساكت) لـ1 (بيرن جامد) ══
function bell(x, y, s, t, ring) {
  var a = ring > 0 ? Math.sin(t * 28) * 16 * ring : 0, g = "";
  g += '<g transform="rotate(' + f(a) + ' 0 -60)">' + shape("M-50 30 C-50 -30 -36 -60 0 -62 C36 -60 50 -30 50 30 L64 46 L-64 46 Z", "#e2b23c", true, 2.6) + circle(0, -66, 9, "#e2b23c", false, 2.2) + circle(f(Math.sin(t * 28) * 10 * ring), 56, 11, "#b8862a", false, 2.2) + '</g>';
  if (ring > 0) for (var i = 0; i < 3; i++) { var p = (t * 2 + i / 3) % 1; g += op(ring * (1 - p), '<path d="M' + f(70 + p * 40) + ' -30 q' + f(18 + p * 10) + ' 30 0 60 M' + f(-70 - p * 40) + ' -30 q' + f(-18 - p * 10) + ' 30 0 60" stroke="' + ORANGE + '" stroke-width="4" fill="none" stroke-linecap="round"/>'); }
  return G(x, y, s, g);
}

// ══ قطاع الراس من الجنب (الوش ناحية اليمين) ══
// o: loop (رسم الدايرة 0..1)، dot (مكان النقطة على الدايرة 0..1 أو null)، spin (عدد النقط اللي بتلف)، sp (سرعتها)،
//    gO/gC/gT توهج مقدمة المخ/النواة/المهاد، scan (أشعة: خلفية غامقة وبقع سخنة)، hot (قوة البقع)، calm (الدايرة خضرا)
var CIRC = [[140, 8], [118, -38], [72, -58], [36, -44], [-4, -8], [30, 30], [90, 34], [140, 8]];
function headSec(x, y, s, t, o) {
  o = o || {}; var g = "", sc = o.scan;
  var HEAD = "M-40 330 L-36 205 C-150 190 -228 110 -230 -10 C-232 -150 -128 -238 6 -238 C132 -238 216 -164 222 -60 C224 -36 222 -22 226 -6 C234 14 244 34 258 58 C250 68 240 70 232 72 C236 86 234 100 228 108 C232 124 226 140 214 150 C210 174 194 196 164 202 C134 206 110 204 92 200 L98 330 Z";
  g += '<path d="' + HEAD + '" fill="' + (sc ? "#2b3136" : SKINB) + '" stroke="' + (sc ? "#7d8a92" : INK) + '" stroke-width="2.6" stroke-linejoin="round"/>';
  if (!sc) g += '<path d="' + HEAD + '" fill="url(#hatch)" opacity=".35"/>';
  // الجمجمة
  var SK = "M-150 128 C-218 76 -216 -142 -122 -204 C-40 -250 112 -240 178 -154 C214 -104 214 -40 204 -2 C196 28 176 44 154 44 C126 44 112 62 102 84 L40 116 C0 144 -80 156 -150 128 Z";
  g += '<path d="' + SK + '" fill="' + (sc ? "#3a4248" : BONE) + '" stroke="' + (sc ? "#7d8a92" : INK) + '" stroke-width="2.4"/>';
  // المخ
  var BR = "M-138 100 C-200 46 -196 -128 -112 -180 C-32 -224 100 -214 160 -140 C190 -100 192 -40 180 -10 C170 14 150 22 130 22 C106 22 92 40 80 60 C40 76 0 70 -30 80 C-70 96 -110 112 -138 100 Z";
  g += '<path d="' + BR + '" fill="' + (sc ? "#4a535a" : BRAIN) + '" stroke="' + (sc ? "#8e9aa2" : INK) + '" stroke-width="2.4"/>';
  var GY_ = ["M-150 -60 C-120 -80 -130 -110 -100 -130", "M-110 -10 C-80 -40 -100 -70 -60 -90", "M-60 -150 C-30 -170 0 -160 20 -180", "M40 -170 C60 -150 90 -160 110 -150", "M120 -110 C140 -90 150 -60 170 -60", "M-170 30 C-140 20 -130 40 -100 30", "M-60 50 C-40 30 -10 40 10 30", "M-20 -120 C0 -100 30 -110 50 -100", "M90 -100 C100 -80 130 -80 140 -60"];
  GY_.forEach(function (d) { g += '<path d="' + d + '" stroke="' + (sc ? "#6c767d" : BRAIND) + '" stroke-width="3" fill="none" stroke-linecap="round"/>'; });
  // المخيخ وجذع المخ
  g += '<path d="M-20 70 C-24 120 -30 160 -40 210 L-4 214 C4 160 10 120 18 76 Z" fill="' + (sc ? "#4a535a" : BRAIND) + '" stroke="' + (sc ? "#8e9aa2" : INK) + '" stroke-width="2"/>';
  g += E(-108, 108, 56, 34, sc ? "#4a535a" : "#e3a79c", 2.2, sc ? ' stroke="#8e9aa2"' : "");
  for (var i = 0; i < 4; i++) g += '<path d="M' + (-150 + i * 8) + ' ' + (94 + i * 9) + ' q40 -14 90 0" stroke="' + (sc ? "#6c767d" : BRAIND) + '" stroke-width="2" fill="none"/>';
  // الوش: عين وحاجب وودن
  if (!sc) {
    g += '<path d="M196 0 q14 -8 26 0 q-12 8 -26 0 Z" fill="#fff" stroke="' + INK + '" stroke-width="1.8"/>' + circle(212, 0, 4.4, "#3a2a20", false, 0);
    g += '<path d="M192 -20 q16 -8 32 -2" stroke="' + HAIRC + '" stroke-width="5" fill="none" stroke-linecap="round"/>';
    g += '<path d="M206 120 q10 4 18 -2" stroke="#9a5a4a" stroke-width="2.4" fill="none"/>';
    g += '<path d="M-238 -20 C-240 -120 -170 -230 -10 -240 C120 -244 190 -190 214 -120 C170 -160 120 -190 40 -196 C-60 -200 -150 -150 -200 -60 Z" fill="' + HAIRC + '" stroke="' + INK + '" stroke-width="2"/>';
  }
  // المناطق
  var gO = o.gO || 0, gC = o.gC || 0, gT = o.gT || 0, hot = o.hot || 0, pul = 0.85 + 0.15 * Math.sin(t * 6);
  if (sc) {
    [[140, 8, 60], [72, -56, 50], [-4, -8, 46]].forEach(function (h) { g += '<circle cx="' + h[0] + '" cy="' + h[1] + '" r="' + f(h[2] * (0.6 + 0.6 * hot) * pul) + '" fill="url(#glowO)" opacity="' + f(clamp(hot)) + '"/>'; g += op(hot, '<circle cx="' + h[0] + '" cy="' + h[1] + '" r="' + f(h[2] * 0.35 * pul) + '" fill="#ffe08a" opacity=".85"/>'); });
  } else if (!o.plain) {
    if (gO > 0) g += '<ellipse cx="140" cy="8" rx="' + f(80 * pul) + '" ry="' + f(54 * pul) + '" fill="url(#glowO)" opacity="' + f(clamp(gO)) + '"/>';
    if (gC > 0) g += '<ellipse cx="62" cy="-62" rx="' + f(70 * pul) + '" ry="' + f(50 * pul) + '" fill="url(#glowO)" opacity="' + f(clamp(gC)) + '"/>';
    if (gT > 0) g += '<ellipse cx="-4" cy="-8" rx="' + f(64 * pul) + '" ry="' + f(50 * pul) + '" fill="url(#glowO)" opacity="' + f(clamp(gT)) + '"/>';
    g += E(140, 8, 42, 20, gO > 0.3 ? "#f08a5a" : OFCC, 2.2) + '<ellipse cx="140" cy="8" rx="42" ry="20" fill="url(#hatch)"/>';
    g += '<path d="M72 -58 C66 -110 -24 -122 -68 -84 C-96 -60 -92 -20 -70 4" stroke="' + INK + '" stroke-width="24" fill="none" stroke-linecap="round"/><path d="M72 -58 C66 -110 -24 -122 -68 -84 C-96 -60 -92 -20 -70 4" stroke="' + (gC > 0.3 ? "#6f9ad0" : CAUD) + '" stroke-width="19" fill="none" stroke-linecap="round"/>' + circle(70, -58, 26, gC > 0.3 ? "#6f9ad0" : CAUD, true, 2.2);
    g += E(-4, -8, 36, 25, gT > 0.3 ? "#b080d0" : THAL, 2.2) + '<ellipse cx="-4" cy="-8" rx="36" ry="25" fill="url(#hatch)"/>';
  }
  // الدايرة
  var lp_ = o.loop || 0;
  if (lp_ > 0) {
    var P = [], n = 60; for (var k = 0; k <= n * clamp(lp_); k++) P.push(along(CIRC, k / n));
    if (P.length > 1) g += '<path d="' + smooth(P) + '" stroke="' + (o.calm ? OLIVE : ORANGE) + '" stroke-width="5" fill="none" stroke-dasharray="12 8" stroke-linecap="round" opacity=".95"/>';
    if (lp_ >= 1) for (var a = 0; a < 6; a++) { var p1 = along(CIRC, a / 6 + 0.04), p2 = along(CIRC, a / 6 + 0.07), an = Math.atan2(p2[1] - p1[1], p2[0] - p1[0]) * 57.3; g += G(p2[0], p2[1], 1, '<path d="M-7 -7 L5 0 L-7 7" stroke="' + (o.calm ? OLIVE : ORANGE) + '" stroke-width="4" fill="none" stroke-linecap="round"/>', an); }
  }
  if (o.dot != null) { var q = along(CIRC, wrap(o.dot, 0, 1)); g += '<circle cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" r="22" fill="url(#glowO)"/>' + circle(q[0], q[1], 9, "#ffd36a", false, 2); }
  if (o.spin) for (var m = 0; m < o.spin; m++) { var q2 = along(CIRC, wrap(t * (o.sp || 0.8) + m / o.spin, 0, 1)); g += '<circle cx="' + f(q2[0]) + '" cy="' + f(q2[1]) + '" r="16" fill="url(#glowO)"/>' + circle(q2[0], q2[1], 7, "#ffd36a", false, 1.6); }
  return G(x, y, s, g);
}
// نقط مهمة في قطاع الراس (بعد التحويل): HP(x, y, s, [px, py])
function HP(x, y, s, p) { return [x + p[0] * s, y + p[1] * s]; }

// ══ ساعة حيطة بعقارب بتجري ══
function wallClock(x, y, r, t, sp) { var s = circle(x, y, r, "#f8f2e4", false, 3); for (var i = 0; i < 12; i++) { var b = i / 12 * 6.283; s += line(x + Math.cos(b) * r * 0.8, y + Math.sin(b) * r * 0.8, x + Math.cos(b) * r * 0.92, y + Math.sin(b) * r * 0.92, INK, 3); } var a1 = t * sp - 1.57, a2 = t * sp / 12 - 1.57; return s + line(x, y, x + Math.cos(a2) * r * 0.5, y + Math.sin(a2) * r * 0.5, INK, 6) + line(x, y, x + Math.cos(a1) * r * 0.78, y + Math.sin(a1) * r * 0.78, ORANGE, 4) + circle(x, y, 7, INK, false, 0); }
