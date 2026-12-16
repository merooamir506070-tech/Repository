// الوسواس القهري: مشهد لكل سطر (0 لـ24)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص (320, 522).
// قطاع الراس المشترك headSec() (المخ من الجنب: مقدمة المخ فوق العين، النواة المذنّبة، المهاد، ودايرة الإنذار) بيحكي السطور 7 لـ13.
// زيزو هو person() من lib_zizo.js، والدكتور فكري person(..., {who: "fikri", coat: 1}).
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

// ══ باب شقة من قدام: o.shake (الأوكرة بتتهز)، o.open ══
function door(x, y, s, t, o) {
  o = o || {}; var g = R(-14, -540, 188, 540, "#d8c4a2", 2.6) + R(0, -526, 160, 526, DOORC, 2.4) + '<rect x="0" y="-526" width="160" height="526" fill="url(#hatch)" opacity=".6"/>';
  g += R(20, -500, 120, 200, "none", 1.8, 4) + R(20, -270, 120, 230, "none", 1.8, 4) + circle(80, -160, 3, INK, false, 0);
  var sh = o.shake ? Math.sin(t * 30) * 4 * o.shake : 0;
  g += G(24, -300 + sh * 0.3, 1, R(-6, -26, 14, 52, "#c9b27a", 1.8, 4) + '<g transform="rotate(' + f(sh * 3) + ')">' + R(-4, -6, 46, 12, "#d9c07a", 2, 6) + '</g>' + circle(1, 14, 3.2, INK, false, 0));
  return G(x, y, s, g);
}

// ══ ميزان: o.tilt من -1 لـ1 ══
function scaleBal(x, y, s, tilt) {
  var a = tilt * 14, g = R(-8, -10, 16, 230, WOOD3, 2.2) + R(-70, 214, 140, 24, WOOD3, 2.4, 6) + circle(0, -14, 14, "#c9b27a", false, 2.2);
  var arm = '<g transform="rotate(' + f(a) + ')">' + R(-190, -24, 380, 14, "#c9b27a", 2.2, 6) + '</g>';
  var ex = Math.cos(a * Math.PI / 180) * 180, ey = Math.sin(a * Math.PI / 180) * 180;
  var pan = function (px, py) { return line(px, py - 18, px - 60, py + 70, INK, 1.8) + line(px, py - 18, px + 60, py + 70, INK, 1.8) + shape("M" + f(px - 74) + " " + f(py + 70) + " Q" + f(px) + " " + f(py + 120) + " " + f(px + 74) + " " + f(py + 70) + " Z", "#d9c07a", true, 2.2); };
  return G(x, y, s, g + arm + pan(-ex, -ey) + pan(ex, ey));
}

// ══ رف مترتب وصابونة ══
function shelf(x, y, s, t) {
  var g = R(-220, 0, 440, 18, WOOD3, 2.4, 3), cols = [BLUE, ORANGE, OLIVE, "#c9a23a", BLUE, "#8d6fa3"];
  for (var i = 0; i < 6; i++) g += R(-200 + i * 34, -110 - (i % 2) * 10, 28, 110 + (i % 2) * 10, cols[i], 2, 3) + line(-196 + i * 34, -90, -176 + i * 34, -90, "#fff", 2);
  g += R(40, -70, 70, 70, "#9fc6d6", 2.2, 12) + R(62, -96, 26, 26, "#e4e6eb", 2, 4) + R(66, -110, 30, 12, GREY, 1.6, 3);   // صابون سايل
  g += E(160, -18, 34, 18, "#f2e6f0", 2.2);   // صابونة
  for (var b = 0; b < 4; b++) { var p = (t * 0.5 + b / 4) % 1; g += op(1 - p, circle(150 + b * 10 + Math.sin(t * 2 + b) * 8, -40 - p * 90, 6 + b * 2, "#fff", false, 1.2)); }
  return G(x, y, s, g);
}

// ══ ناس صغيرين (راس وكتف) ══
function mini(x, y, s, col, glow) { return G(x, y, s, (glow ? '<circle cy="-14" r="34" fill="url(#glowO)"/>' : "") + shape("M-16 14 C-16 -4 16 -4 16 14 Z", col, false, 1.6) + circle(0, -12, 10, glow ? "#f7c9a8" : SKINB, false, 1.6)); }

// ══ سحابة فكرة ══
function cloud(x, y, s, inner, k) { k = pop(k); if (k <= 0) return ""; var g = ""; [[-60, 0, 50], [0, -24, 60], [64, -4, 50], [24, 30, 46], [-34, 30, 44]].forEach(function (c) { g += circle(c[0], c[1], c[2], "#fff", false, 2.4); }); [[-60, 0, 47], [0, -24, 57], [64, -4, 47], [24, 30, 43], [-34, 30, 41]].forEach(function (c) { g += '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + c[2] + '" fill="#fff"/>'; }); return G(x, y, s * k, g + inner); }
function trailDots(x1, y1, x2, y2, k) { var s = ""; for (var i = 0; i < 3; i++) s += op(clamp(k * 3 - i), circle(lerp(x1, x2, i / 3), lerp(y1, y2, i / 3), 6 + i * 4, "#fff", false, 2)); return s; }

// ══ جرثومة ══
function germ(x, y, r, t, i) { var g = "", n = 8; for (var j = 0; j < n; j++) { var a = j / n * 6.283 + t * 1.5 + i; g += line(Math.cos(a) * r, Math.sin(a) * r, Math.cos(a) * r * 1.45, Math.sin(a) * r * 1.45, INK, 1.8) + circle(Math.cos(a) * r * 1.5, Math.sin(a) * r * 1.5, 2.6, GERM, false, 1); } return G(x + Math.sin(t * 3 + i) * 3, y + Math.cos(t * 2.6 + i) * 3, 1, g + circle(0, 0, r, GERM, true, 2) + circle(-r * 0.3, -r * 0.2, r * 0.18, INK, false, 0) + circle(r * 0.3, -r * 0.2, r * 0.18, INK, false, 0)); }
// ══ كف مفتوح عليه جراثيم ══
function palm(x, y, s, t, germs) {
  var g = shape("M-40 60 L-46 -10 C-48 -26 -30 -28 -28 -12 L-26 -40 C-26 -58 -6 -58 -6 -40 L-4 -50 C-4 -68 16 -68 16 -50 L18 -42 C18 -60 38 -60 38 -42 L38 0 L50 -18 C58 -30 74 -22 66 -8 L44 46 C36 62 20 70 0 70 L-30 70 Z", SKINB, false, 2.4);
  g += '<path d="M-20 30 q20 10 40 0" stroke="' + SKINS + '" stroke-width="2" fill="none"/>';
  if (germs) for (var i = 0; i < 4; i++) g += germ([-24, 10, 26, -6][i], [-6, -24, 10, 40][i], 9, t, i);
  return G(x, y, s, g);
}
// ══ بوتاجاز صغير بنار ══
function stove(x, y, s, t, fire) {
  var g = R(-90, -40, 180, 110, "#e4e6eb", 2.6, 8) + R(-90, -54, 180, 18, "#cfd3d6", 2.2, 4) + R(-60, 0, 120, 52, "#2f3438", 2, 4) + '<rect x="-56" y="4" width="112" height="44" fill="url(#hatchW)"/>';
  for (var i = 0; i < 4; i++) g += circle(-60 + i * 40, -18, 7, "#8a8070", false, 1.6);
  g += E(-40, -58, 30, 7, "#555", 1.6) + E(40, -58, 30, 7, "#555", 1.6);
  if (fire) for (var j = 0; j < 5; j++) { var h = 16 + 8 * Math.sin(t * 12 + j * 1.7); g += shape("M" + (j * 10 - 60) + " -62 Q" + (j * 10 - 56) + " " + f(-62 - h) + " " + (j * 10 - 52) + " -62 Z", FIRE, false, 1.2); }
  return G(x, y, s, g);
}

// ══ حوض وحنفية ومية ══
function sink(x, y, s, t, on) {
  var g = R(-170, 0, 340, 40, "#f4efe0", 2.6, 6) + shape("M-130 0 L130 0 L110 70 C90 100 -90 100 -110 70 Z", "#e9eef0", true, 2.6) + R(-180, 40, 360, 260, "#c8b48f", 2.4, 4) + R(-160, 60, 150, 220, "none", 1.8, 4) + R(10, 60, 150, 220, "none", 1.8, 4);
  g += R(-16, -120, 22, 120, "#b9bcc0", 2.2, 4) + R(-16, -126, 96, 22, "#b9bcc0", 2.2, 8) + R(70, -110, 14, 24, "#b9bcc0", 2, 3) + R(-36, -140, 60, 16, "#cfd3d6", 2, 6);
  if (on) { g += R(71, -86, 12, 110, "#bfe0ee", 0, 4); for (var i = 0; i < 5; i++) { var p = (t * 2.4 + i / 5) % 1; g += circle(77 + Math.sin(i * 3) * 4, -86 + p * 110, 3, "#8fc3da", false, 0); } }
  return G(x, y, s, g);
}
// ══ إيدين بيتغسلوا من قدام ══
function washHands(x, y, s, t) {
  var a = Math.sin(t * 9) * 14, g = "";
  g += G(-a, 0, 1, shape("M-120 40 C-80 30 -40 20 -6 8 C6 4 10 -8 0 -12 L-60 -10 C-90 -10 -110 0 -130 10 Z", SKINB, false, 2.4));
  g += G(a, 6, 1, shape("M120 40 C80 30 40 20 6 8 C-6 4 -10 -8 0 -12 L60 -10 C90 -10 110 0 130 10 Z", SKINS, false, 2.4));
  for (var i = 0; i < 6; i++) { var p = (t * 1.3 + i / 6) % 1; g += op(1 - p, circle(Math.sin(i * 2.1) * 50, -10 - p * 60, 7 + (i % 3) * 3, "#fff", false, 1.4)); }
  return G(x, y, s, g);
}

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
  } else {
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

// ══ عداد القلق (ترمومتر أفقي) k من 0 لـ1 ══
function anxBar(x, y, w, k, label) { k = clamp(k); var col = k > 0.6 ? ORANGE : k > 0.3 ? "#d6a24a" : OLIVE; return R(x, y, w, 50, "#f8f2e4", 2.6, 25) + (k > 0.02 ? R(x, y, w * k, 50, col, 2.4, 25) + '<rect x="' + f(x) + '" y="' + y + '" width="' + f(w * k) + '" height="50" fill="url(#hatch)"/>' : "") + T(label, x + w / 2, y - 18, 30, INK, 900); }

// ══ دايرة: فكرة ← قلق ← فعل ← راحة ══
function cycle(x, y, r, t, k, sp, big) {
  var N = [["فكرة", ORANGE], ["قلق", "#d6a24a"], ["فعل", BLUE], ["راحة", OLIVE]], s = "";
  s += '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="' + INK + '" stroke-width="3" stroke-dasharray="10 8"/>';
  var a = t * (sp || 1.2) - 1.57; s += G(x + Math.cos(a) * r, y + Math.sin(a) * r, 1, '<path d="M-12 -12 L10 0 L-12 12 Z" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="2"/>', a * 57.3 + 90);
  N.forEach(function (n, i) { var b = -1.57 + i * 1.5708, kk = pop(k * 4 - i), sz = i === 0 && big ? 1 + big * 0.5 : 1; if (kk > 0) s += G(x + Math.cos(b) * r, y + Math.sin(b) * r, kk * sz, circle(0, 0, 58, n[1], true, 3) + circle(0, 0, 58, "none", false, 3) + T(n[0], 0, 11, 30, "#fff", 900)); });
  return s;
}

// ══ كتاب مخطوط مفتوح ══
function oldBook(x, y, s, t, k) {
  var o = lerp(0.05, 1, ease(k)), g = "";
  g += shape("M0 0 L-" + f(230 * o) + " -20 L-" + f(230 * o) + " 260 L0 280 Z", "#efe0bb", false, 2.6) + shape("M0 0 L230 -20 L230 260 L0 280 Z", "#efe0bb", false, 2.6);
  g += shape("M-6 0 L-6 284 L6 284 L6 0 Z", "#8a5a34", false, 2);
  if (k > 0.6) { for (var i = 0; i < 7; i++) { g += op(ease((k - 0.6) / 0.4), '<path d="M' + (30) + ' ' + (60 + i * 28) + ' q50 -6 170 -10" stroke="#6b5030" stroke-width="2.4" fill="none" opacity=".55"/>' + '<path d="M-' + (30) + ' ' + (60 + i * 28) + ' q-50 -6 -170 -10" stroke="#6b5030" stroke-width="2.4" fill="none" opacity=".55"/>'); } }
  return G(x, y, s, g);
}
// ══ إبريق بيصب مية في طشت ══
function ewer(x, y, s, t, pour) {
  var g = '<g transform="rotate(' + f(30 * pour) + ' 0 0)">' + shape("M-40 -60 C-70 -40 -70 40 -40 60 L40 60 C70 40 70 -40 40 -60 Z", "#c9a24a", true, 2.6) + shape("M40 -10 C80 -20 96 -50 110 -70 L118 -64 C104 -40 90 -6 46 14 Z", "#c9a24a", false, 2.2) + R(-26, -80, 52, 22, "#b8862a", 2.2, 6) + '<path d="M-50 -30 C-90 -30 -90 30 -50 30" stroke="' + INK + '" stroke-width="7" fill="none"/>' + '</g>';
  return G(x, y, s, g);
}
function basin(x, y, s, t, lvl) { return G(x, y, s, shape("M-140 0 L140 0 L110 70 L-110 70 Z", "#b9bcc0", true, 2.6) + (lvl > 0 ? E(0, 6, 130, 10, "#8fc3da", 1.6) : "") + E(0, 0, 140, 14, "none", 2.6)); }

// ══ مخ صغير (أيقونة) ══
function brainIcon(x, y, s, t) { return G(x, y, s * (1 + 0.03 * Math.sin(t * 4)), '<path d="M-60 20 C-80 -20 -50 -60 -10 -60 C30 -70 70 -40 66 0 C70 30 40 50 10 46 C-20 56 -50 46 -60 20 Z" fill="' + BRAIN + '" stroke="' + INK + '" stroke-width="2.6"/><path d="M-40 -20 q20 -16 40 0 q20 16 40 0 M-36 16 q20 -12 36 0 q16 12 36 0 M0 -56 L0 44" stroke="' + BRAIND + '" stroke-width="3" fill="none"/>'); }

// ══ كبسولة دوا ══
function capsule(x, y, s, t) { return G(x, y, s, '<g transform="rotate(' + f(-30 + Math.sin(t * 2) * 6) + ')">' + R(-60, -24, 60, 48, "#e4e6eb", 2.6, 24) + R(0, -24, 60, 48, BLUE, 2.6, 24) + line(-40, -10, -10, -10, "#fff", 4) + '</g>'); }

// ══ جراف القلق: بيطلع وبعدين ينزل ══
function anxGraph(x, y, w, h, p, t) {
  var s = line(x, y, x + w, y, INK, 3) + line(x, y, x, y - h, INK, 3) + T("القلق", x - 6, y - h - 16, 26, INK, 900, "start") + T("الوقت", x + w, y + 40, 26, INK, 900, "end");
  var P = []; for (var i = 0; i <= 50; i++) { var u = i / 50, v = Math.exp(-Math.pow((u - 0.3) / 0.2, 2)) * 0.9 + 0.08; P.push([x + u * w, y - v * h]); }
  var Q = P.slice(0, Math.max(2, Math.round(50 * clamp(p)) + 1));
  s += '<path d="' + smooth(Q) + '" stroke="' + ORANGE + '" stroke-width="6" fill="none" stroke-linecap="round"/>';
  var e = Q[Q.length - 1]; s += '<circle cx="' + f(e[0]) + '" cy="' + f(e[1]) + '" r="26" fill="url(#glowO)"/>' + circle(e[0], e[1], 10, "#ffd36a", false, 2);
  return s;
}

// ══════════════ المشاهد ══════════════
// 0: زيزو بيقفل الباب، يمشي خطوتين، ويرجع يشد الأوكرة
shot(0, camMove([300, 640, 1.0], [360, 600, 1.1]), function (u, d, t) {
  var s = floorBg(t, "#d9cdb2") + R(-600, 200, 1840, 700, "#e9dfc8", 0) + line(-600, 200, 1240, 200, INK, 0) + door(470, FY, 1, t, { shake: u > 2.6 ? 1 : 0 });
  var x, P, fl = false;
  if (u < 0.9) { x = 340; P = POSE.REACH; }
  else if (u < 1.9) { x = lerp(340, 180, ease((u - 0.9) / 1.0)); P = walkPose(t); fl = true; }
  else if (u < 2.1) { x = 180; P = POSE.STAND; fl = true; }
  else { x = lerp(180, 340, ease((u - 2.1) / 0.6)); P = u < 2.7 ? walkPose(t) : POSE.REACH; }
  s += person(x, 693, 2.3, P, { flip: fl });
  for (var i = 0; i < 2; i++) s += op(ease((u - 1.2 - i * 0.4) / 0.3), E(300 - i * 70, FY + 30, 22, 8, "#b9a98a", 0));
  s += qMark(250, 330, (u - 2.9) / 0.4, t, 0.8);
  return s;
});
// 1: ميزان: «حرص عادي» قصاد «وسواس قهري»، وزيزو بيفكر
shot(1, camMove([320, 620, 1.05], [320, 620, 1.0]), function (u, d, t) {
  var s = floorBg(t) + scaleBal(420, 560, 0.9, Math.sin(t * 1.6) * 0.8);
  s += person(90, 693, 2.3, POSE.THINK, {}) + qMark(110, 290, (u - 0.2) / 0.4, t, 0.6);
  s += tag("حرص عادي", 270, 720, (u - 0.4) / 0.4, OLIVE, 26) + tag("وسواس قهري", 540, 720, (u - 1.6) / 0.4, ORANGE, 26);
  return s;
});
// 2: رف مترتب وصابون… وعليه ✗: مش ده الوسواس
shot(2, camMove([320, 620, 1.0], [320, 600, 1.1]), function (u, d, t) {
  var s = floorBg(t) + R(-600, 200, 1840, 700, "#e9dfc8", 0) + shelf(320, 560, 1.2, t);
  s += crossMark(320, 470, 2.6, (u - 1.0) / 0.4) + tag("مش حب النظافة", 320, 820, (u - 1.3) / 0.4, ORANGE, 30);
  return s;
});
// 3: ١٠٠ شخص، اتنين بينوّروا
shot(3, camMove([320, 600, 1.0], [320, 580, 1.08]), function (u, d, t) {
  var s = paper();
  for (var r = 0; r < 10; r++) for (var c = 0; c < 10; c++) { var i = r * 10 + c, k = pop((u - 0.1 - i * 0.008) / 0.3), gl = (i === 34 || i === 77) && u > 1.4; if (k > 0) s += mini(62 + c * 57, 310 + r * 62, 1.1 * k * (gl ? 1.25 : 1), gl ? ORANGE : PUTTY, gl); }
  s += nb("٢ من كل ١٠٠", 320, 980, (u - 1.8) / 0.4, 30);
  return s;
});
// 4: نصين: وسواس (فكرة) وفعل قهري (إيد بتعيد)
shot(4, camMove([320, 600, 1.0], [320, 600, 1.05]), function (u, d, t) {
  var s = paper() + card(30, 260, 280, 560) + card(330, 260, 280, 560);
  s += op(ease((u - 0.3) / 0.4), brainIcon(170, 520, 1.3, t) + cloud(170, 390, 0.7, T("؟!", 0, 16, 48, ORANGE, 900), 1));
  var rp = Math.abs(Math.sin(t * 5)) * 30;
  s += op(ease((u - 1.4) / 0.4), hand(470, 470 + rp, 1.4, 0) + '<path d="M550 380 a40 40 0 1 1 -20 -30" stroke="' + BLUE + '" stroke-width="5" fill="none"/>' + G(530, 352, 1, '<path d="M-12 -10 L6 0 L-12 10" stroke="' + BLUE + '" stroke-width="5" fill="none"/>', -40));
  s += tag("وسواس", 170, 760, (u - 0.6) / 0.4, ORANGE, 32) + tag("فعل قهري", 470, 760, (u - 1.8) / 0.4, BLUE, 32);
  return s;
});
// 5: أفكار بتقتحم راس زيزو: جراثيم على الإيد، والبوتاجاز مفتوح
shot(5, camMove([320, 640, 1.0], [320, 620, 1.06]), function (u, d, t) {
  var s = floorBg(t) + person(320, 693, 2.3, POSE.SCARED, { eyes: 1, mouth: 1 }) + shake(330, 420, ease((u - 0.5) / 0.4), t);
  var k1 = (u - 1.2) / 0.4, k2 = (u - 3.0) / 0.4;
  s += trailDots(300, 420, 200, 360, clamp(k1)) + cloud(160, 260, 1.5, palm(0, 0, 0.75, t, 1), k1);
  s += trailDots(360, 420, 420, 400, clamp(k2)) + cloud(480, 300, 1.5, stove(0, 14, 0.62, t, 1), k2);
  s += tag("غصب عنك", 320, 860, (u - 0.6) / 0.4, ORANGE, 28);
  return s;
});
// 6: إيدين بتتغسل وعداد لحد ٢٠
shot(6, camMove([320, 600, 1.0], [320, 560, 1.12]), function (u, d, t) {
  var s = paper() + R(-600, 200, 1840, 520, TILE, 0) + '<rect x="-600" y="200" width="1840" height="520" fill="url(#grid)"/>' + sink(320, 620, 1.2, t, 1) + washHands(320, 600, 1.1, t);
  var n = counter(u, 1.0, d - 0.4, 1, 20); s += numBox(ar(n) + " مرة", 320, 360, (u - 0.8) / 0.4, 30);
  return s;
});
// 7: نقرّب على الراس: دايرة بتترسم، وجرس إنذار فوق
shot(7, camMove([320, 600, 0.95], [320, 560, 1.05]), function (u, d, t) {
  var s = paper() + headSec(HX, HY, HS, t, { loop: ease((u - 0.6) / 1.4) }) + bell(320, 235, 0.75, t, u > 1.6 ? 0.5 : 0);
  s += label(HX + 30 * HS, HY + 32 * HS, 530, 375, "الدايرة", ORANGE, ease((u - 1.4) / 0.5), 28);
  return s;
});
// 8: مقدمة المخ فوق العين بتنوّر: «فيه حاجة غلط»
shot(8, camMove([320, 600, 1.0], [360, 620, 1.12]), function (u, d, t) {
  var s = paper() + headSec(HX, HY, HS, t, { loop: 1, gO: ease((u - 0.3) / 0.5) }) + bell(320, 235, 0.75, t, 0.4);
  var p = HP(HX, HY, HS, [140, 8]);
  s += label(p[0], p[1], 520, 375, "مقدمة المخ", ORANGE, ease((u - 0.4) / 0.5), 26) + bubble("فيه حاجة غلط!", 470, 940, (u - 1.8) / 0.4, 26, -60);
  return s;
});
// 9: الإشارة بتروح للنواة المذنّبة: زرار قفل الإنذار
shot(9, camMove([360, 620, 1.12], [300, 600, 1.1]), function (u, d, t) {
  var p = ease((u - 0.2) / 1.6) * 0.3, s = paper() + headSec(HX, HY, HS, t, { loop: 1, gO: 0.6, gC: ease((u - 1.4) / 0.5), dot: p }) + bell(320, 235, 0.75, t, 0.4);
  var c = HP(HX, HY, HS, [70, -58]);
  s += label(c[0], c[1], 120, 375, "النواة المذنّبة", BLUE, ease((u - 1.5) / 0.5), 26);
  s += pbub(500, 940, (u - 3.0) / 0.4, R(-80, -36, 160, 72, "#f8f2e4", 2.6, 36) + R(0, -30, 74, 60, OLIVE, 2.4, 30) + T("إيقاف", -40, 10, 22, INK, 900));
  return s;
});
// 10: وبعدين المهاد… وترجع للمقدمة
shot(10, camMove([300, 600, 1.1], [300, 620, 1.0]), function (u, d, t) {
  var p = 0.3 + ease((u - 0.1) / (d - 0.4)) * 0.7, s = paper() + headSec(HX, HY, HS, t, { loop: 1, gO: u > d - 0.8 ? 0.8 : 0.3, gC: 0.4, gT: p > 0.45 && p < 0.75 ? 1 : 0.3, dot: p }) + bell(320, 235, 0.75, t, 0.3);
  var c = HP(HX, HY, HS, [-4, -8]);
  s += label(c[0], c[1], 120, 375, "المهاد", "#8d6fa3", ease((u - 0.6) / 0.5), 28);
  return s;
});
// 11: عند الشخص العادي: لفة واحدة، والجرس يسكت، وعلامة ✓
shot(11, camMove([320, 600, 1.1], [320, 580, 1.0]), function (u, d, t) {
  var p = ease((u - 0.2) / 1.4), calm = u > 1.7, s = paper() + headSec(HX, HY, HS, t, { loop: 1, calm: calm, gO: calm ? 0 : 0.5, dot: p < 1 ? p : null }) + bell(320, 235, 0.75, t, calm ? 0 : 0.7);
  s += check(480, 300, (u - 1.9) / 0.4) + tag("مرة واحدة", 320, 980, (u - 0.6) / 0.4, OLIVE, 30);
  return s;
});
// 12: في الوسواس: الدايرة بتلف ومش بتقف، والجرس بيرن
shot(12, camMove([320, 600, 1.0], [320, 560, 1.12]), function (u, d, t) {
  var k = ease(u / 1.4), s = paper() + headSec(HX, HY, HS, t, { loop: 1, gO: 0.6 + 0.4 * k, gC: 0.4 * k, gT: 0.4 * k, spin: 1 + Math.round(3 * k), sp: 0.6 + 1.2 * k }) + bell(320, 235, 0.75 + 0.1 * k, t, 0.7 + 0.3 * k);
  s += tag("تاني… وتاني", 320, 980, (u - 1.4) / 0.4, ORANGE, 30);
  return s;
});
// 13: صور الأشعة: الدايرة سخنة أكتر من الطبيعي
shot(13, camMove([320, 600, 1.0], [320, 600, 1.05]), function (u, d, t) {
  var s = dark("#151a1e");
  s += headSec(175, 580, 0.56, t, { scan: 1, hot: 0.15 }) + headSec(465, 580, 0.56, t, { scan: 1, hot: ease((u - 0.6) / 1.0) });
  s += tag("طبيعي", 170, 820, (u - 0.3) / 0.4, OLIVE, 26) + tag("وسواس قهري", 480, 820, (u - 0.9) / 0.4, ORANGE, 26);
  s += op(0.5 + 0.5 * Math.sin(t * 3), line(-600, 300 + ((t * 160) % 500), 1240, 300 + ((t * 160) % 500), "#7ee0ff", 2));
  return s;
});
// 14: بعد الفعل القلق بينزل… بس الساعة بتلف دقايق ويرجع
shot(14, camMove([320, 600, 1.0], [320, 600, 1.06]), function (u, d, t) {
  var k = u < 0.8 ? 0.95 : u < 2.0 ? lerp(0.95, 0.15, ease((u - 0.8) / 1.0)) : 0.15;
  var s = paper() + anxBar(100, 360, 440, k, "القلق") + sink(250, 720, 0.75, t, 1) + washHands(250, 680, 0.75, t) + check(540, 440, (u - 1.6) / 0.4);
  s += wallClock(510, 640, 62, t, 6) + tag("دقايق", 510, 760, (u - 2.2) / 0.4, ORANGE, 28);
  return s;
});
// 15: المخ بيتعلم الدايرة: فكرة ← قلق ← فعل ← راحة
shot(15, camMove([320, 600, 1.0], [320, 600, 1.06]), function (u, d, t) {
  return paper() + cycle(320, 600, 210, t, ease(u / 1.6), 1.4) + brainIcon(320, 600, 0.9, t) + tag("كرر!", 320, 930, (u - 2.0) / 0.4, ORANGE, 32);
});
// 16: الدايرة بتسرع، والساعة بتجري، وساعات من اليوم
shot(16, camMove([320, 580, 1.0], [320, 600, 1.06]), function (u, d, t) {
  var k = ease(u / d), s = paper() + cycle(320, 520, 160 + 30 * k, t, 1, 1.4 + 3 * k, k) + wallClock(320, 520, 50, t, 10 + 30 * k);
  s += R(80, 860, 480, 46, "#f8f2e4", 2.6, 23) + R(80, 860, 480 * (0.1 + 0.5 * k), 46, ORANGE, 2.4, 23) + T("ساعات من يومك", 320, 840, 28, INK, 900);
  return s;
});
// 17: ١٠ ناس كلهم عندهم فقاعة فكرة، ٩ منهم بينوّروا
shot(17, camMove([320, 620, 1.0], [320, 620, 1.05]), function (u, d, t) {
  var s = paper() + nb("دراسة ١٩٧٨", 320, 300, (u - 0.2) / 0.4, 28);
  for (var i = 0; i < 10; i++) { var x = 75 + (i % 5) * 118, y = 560 + Math.floor(i / 5) * 230, gl = i !== 7 && u > 2.4 + i * 0.12; s += mini(x, y, 2.0, gl ? ORANGE : PUTTY, gl); s += cloud(x + 8, y - 110, 0.32, T("!", 0, 14, 60, ORANGE, 900), (u - 0.8 - i * 0.1) / 0.4); }
  s += numBox("٩٠٪", 320, 960, (u - 3.6) / 0.4, 32);
  return s;
});
// 18: نفس الفكرة: واحد بيسيبها تعدّي، والتاني بيصدقها وبيخاف
shot(18, camMove([320, 620, 1.0], [320, 610, 1.05]), function (u, d, t) {
  var s = floorBg(t) + line(320, 260, 320, FY, GREY, 2, ' stroke-dasharray="10 10"');
  var fl = ease((u - 0.8) / 1.6);
  s += person(160, 693, 2.0, POSE.STAND, { who: "fikri" }) + op(1 - fl, cloud(200 - fl * 40, 330 - fl * 200, 0.8, T("!", 0, 14, 60, ORANGE, 900), 1));
  var gr = 0.5 + 0.4 * ease((u - 1.6) / 1.4);
  s += person(470, 693, 2.0, POSE.SCARED, { eyes: 1, mouth: 1 }) + shake(470, 470, ease((u - 2.0) / 0.4), t) + cloud(470, 300, gr, T("!", 0, 14, 60, ORANGE, 900), 1);
  s += tag("بيسيبها", 160, 960, (u - 1.0) / 0.4, OLIVE, 26) + tag("بيصدقها", 470, 960, (u - 2.0) / 0.4, ORANGE, 26);
  return s;
});
// 19: العلاج: زيزو قدام الباب، إيده قربت… ووقفت
shot(19, camMove([320, 620, 1.0], [380, 600, 1.12]), function (u, d, t) {
  var s = floorBg(t, "#d9cdb2") + R(-600, 200, 1840, 700, "#e9dfc8", 0) + door(470, FY, 1, t, {});
  var r = ease((u - 0.6) / 1.2) - ease((u - 3.2) / 0.8) * 0.6, P = lerpPose(POSE.STAND, POSE.REACH, r * 0.85);
  s += person(330, 693, 2.3, P, {}) + tag("التعرض", 220, 330, (u - 0.8) / 0.4, BLUE, 28) + tag("منع الاستجابة", 440, 260, (u - 3.0) / 0.4, ORANGE, 26);
  s += pbub(480, 580, (u - 3.6) / 0.4, '<circle r="44" fill="none" stroke="' + ORANGE + '" stroke-width="8"/><path d="M-30 30 L30 -30" stroke="' + ORANGE + '" stroke-width="8"/>');
  return s;
});
// 20: جراف القلق بيطلع وبعدين بينزل لوحده
shot(20, camMove([320, 620, 1.0], [320, 620, 1.05]), function (u, d, t) {
  var s = paper() + anxGraph(110, 820, 450, 420, ease((u - 0.2) / (d - 0.8)), t);
  s += tag("بيعلى", 210, 330, (u - 0.6) / 0.4, ORANGE, 26) + tag("بينزل لوحده", 440, 560, (u - 1.8) / 0.4, OLIVE, 26) + check(520, 900, (u - 3.4) / 0.4);
  return s;
});
// 21: فكري الدكتور وكبسولة، وزيزو مبسوط، وسيروتونين
shot(21, camMove([320, 620, 1.0], [320, 610, 1.05]), function (u, d, t) {
  var s = floorBg(t) + person(130, 693, 2.3, POSE.SMILE, { who: "fikri", coat: 1 }) + person(510, 693, 2.3, POSE.SMILE, { flip: 1, mouth: u > 2.6 ? 1 : 0 });
  s += capsule(320, 420, 1.1 * pop((u - 0.6) / 0.4), t);
  if (u > 1.2) for (var i = 0; i < 10; i++) { var p = (t * 0.4 + i / 10) % 1; s += op(ease((u - 1.2) / 0.4) * Math.sin(p * 3.14), circle(320 + Math.cos(i * 2.4) * (40 + p * 140), 420 + Math.sin(i * 2.4) * (40 + p * 140), 9, "#e2b23c", false, 1.4)); }
  s += tag("سيروتونين", 320, 280, (u - 1.4) / 0.4, BLUE, 28) + sparkle(510, 350, t, ease((u - 2.8) / 0.4), 5, 70);
  return s;
});
// 22: كتاب قديم بيتفتح: «ذم الموسوسين» من +٨٠٠ سنة
shot(22, camMove([320, 620, 1.0], [320, 600, 1.1]), function (u, d, t) {
  var s = paper() + '<rect x="-600" y="-600" width="1840" height="2400" fill="' + SEP + '" opacity=".6"/>' + oldBook(320, 520, 1.1, t, ease((u - 0.3) / 1.2));
  s += nb("+٨٠٠ سنة", 320, 330, (u - 0.5) / 0.4, 30) + tag("ابن قدامة", 320, 900, (u - 2.2) / 0.4, OLIVE, 28) + tag("«ذم الموسوسين»", 320, 470, (u - 4.2) / 0.4, ORANGE, 32);
  return s;
});
// 23: إبريق بيصب وعداد بيعيد، و«الوسواس الديني»
shot(23, camMove([320, 620, 1.0], [320, 620, 1.06]), function (u, d, t) {
  var cyc = (u * 0.7) % 1, pr = Math.sin(cyc * 3.14), s = paper() + '<rect x="-600" y="-600" width="1840" height="2400" fill="' + SEP + '" opacity=".45"/>';
  s += R(80, 840, 480, 40, "#4f7d72", 2.4, 6) + '<rect x="80" y="840" width="480" height="40" fill="url(#hatch)"/>';
  s += basin(320, 760, 1, t, 1) + ewer(240, 520, 1.1, t, pr);
  if (pr > 0.5) for (var i = 0; i < 6; i++) { var p = (t * 2 + i / 6) % 1; s += circle(lerp(387, 340, p), lerp(524, 760, p), 5, "#8fc3da", false, 1); }
  s += numBox(ar(1 + Math.floor(u * 0.7)) + " مرة", 470, 340, (u - 0.4) / 0.4, 28) + tag("الوسواس الديني", 320, 960, (u - 3.6) / 0.4, ORANGE, 30);
  return s;
});
// 24: مشهد المتابعة: لايك وبعدين متابعة
shot(24, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var tap = 1.9, pr = u > tap, s = paper() + pageCard(t, pr, pop((u - 0.1) / 0.4));
  var hp = ease((u - (tap - 0.8)) / 0.7) - ease((u - (tap + 0.3)) / 0.6), hx = lerp(600, 470, hp), hy = lerp(900, 670, hp) + (u > tap - 0.1 && u < tap + 0.1 ? 8 : 0);
  if (hp > 0.01) s += hand(hx, hy, 1.1, -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap) / 0.4), 6, 170);
  s += likeIcon(130, 890, (u - 1.0) / 0.35, t);
  for (var i = 0; i < 3; i++) { var q = wrap(t * 0.7 + i / 3, 0, 1); s += op(ease((u - 1.1) / 0.3) * (1 - q), heart(130 + (i - 1) * 40, 830 - q * 120, 0.5, "#e0424b")); }
  return s;
});
