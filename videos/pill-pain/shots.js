// إزاي الحباية بتعرف مكان الوجع: مشهد لكل سطر (0 لـ18)، بنفس ستايل السكتش بتاع فيديو النحل (ورق كريمي، خط غامق، تظليل، ألوان هادية)
// العالم 640×1022، والكاميرا [x, y, zoom] والنص هو (320, 511).
var PAIN = "#d0453a", DRUG = "#e2b23a", DRUGD = "#b0841c", BLOOD = "#b8483e", BLOODL = "#e8a59b", FLESH = "#e9b9a4", FLESHD = "#d79a84",
    SHIRT = "#4f7aa0", PANTS = "#3d4a5c", MUCUS = "#9fc2b0", NERVE = "#e8d37a", CELL = "#f1d2c2", BODYC = "#e7dcc6";
function ar(n) { return String(n).replace(/\d/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[d]; }); }
function E(cx, cy, rx, ry, fill, sw, ex) { return '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '"' + (ex || "") + '/>'; }
function G(x, y, s, inner, rot) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')' + (rot ? ' rotate(' + f(rot) + ')' : "") + '">' + inner + '</g>'; }
function op(o, inner) { return o <= 0 ? "" : '<g opacity="' + f(clamp(o)) + '">' + inner + '</g>'; }
function line(x1, y1, x2, y2, col, w, ex) { return '<path d="M' + f(x1) + ' ' + f(y1) + ' L' + f(x2) + ' ' + f(y2) + '" stroke="' + (col || INK) + '" stroke-width="' + (w || 2) + '" stroke-linecap="round"' + (ex || "") + '/>'; }
// نقطة على خط متعرج (مصفوفة نقط) عند نسبة p من 0 لـ1
function along(P, p) {
  var L = [0], i; for (i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  var tgt = clamp(p) * L[L.length - 1]; for (i = 1; i < P.length; i++) if (L[i] >= tgt) { var k = (tgt - L[i - 1]) / ((L[i] - L[i - 1]) || 1); return [lerp(P[i - 1][0], P[i][0], k), lerp(P[i - 1][1], P[i][1], k)]; }
  return P[P.length - 1];
}
function poly(P) { return P.map(function (q, i) { return (i ? "L" : "M") + f(q[0]) + " " + f(q[1]); }).join(" "); }
function vessel(P, w, col) { return '<path d="' + poly(P) + '" stroke="' + INK + '" stroke-width="' + f(w + 3) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="' + poly(P) + '" stroke="' + (col || BLOODL) + '" stroke-width="' + f(w) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'; }
function flow(P, t, n, col, sp, r, maxp) { var s = ""; for (var i = 0; i < n; i++) { var p = ((t * (sp || 0.35) + i / n) % 1) * (maxp == null ? 1 : maxp), q = along(P, p); s += '<circle cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" r="' + (r || 5) + '" fill="' + (col || DRUG) + '" stroke="' + INK + '" stroke-width="1.2"/>'; } return s; }

// ── الحباية (كبسولة) ──
function capsule(x, y, s, rot, a) {
  a = a == null ? 1 : a; var d = '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(rot || 0) + ') scale(' + f(s) + ')"' + (a < 1 ? ' opacity="' + f(a) + '"' : "") + '>';
  d += shape("M0 -26 H-38 A26 26 0 0 0 -38 26 H0 Z", PAIN, true, 2.4) + shape("M0 -26 H38 A26 26 0 0 1 38 26 H0 Z", BONE, false, 2.4);
  d += '<path d="M-44 -14 Q-30 -20 -12 -18" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".6"/>';
  return d + '</g>';
}
// ── جسم إنسان تشريحي من قدام (مركزه عند x,y، طوله حوالي 690×s): جلد، أعضاء من جوه، وعروق برتقالي متفرعة ──
var SKINB = "#f2c7a6", SKINS = "#e3a98a", ART = "#d4552f", ARTL = "#e9824f";
var HALF = [[17, -226], [20, -210], [56, -201], [88, -189], [103, -167], [108, -128], [112, -80], [118, -32], [125, 18], [131, 58], [122, 60], [113, 22], [103, -24], [94, -74], [88, -116], [84, -76], [80, -30], [84, 20], [90, 64], [86, 112], [78, 168], [74, 205], [66, 252], [58, 300], [56, 328], [34, 328], [30, 300], [26, 252], [22, 205], [16, 140], [8, 92], [0, 84]];
function mir(P) { return P.map(function (q) { return [-q[0], q[1]]; }); }
// منحنى ناعم بيعدّي على كل النقط (Catmull-Rom)، مقفول
function smoothClosed(P) { var n = P.length, d = "M" + f(P[0][0]) + " " + f(P[0][1]);
  for (var i = 0; i < n; i++) { var p0 = P[(i - 1 + n) % n], p1 = P[i], p2 = P[(i + 1) % n], p3 = P[(i + 2) % n];
    d += " C" + f(p1[0] + (p2[0] - p0[0]) / 6) + " " + f(p1[1] + (p2[1] - p0[1]) / 6) + " " + f(p2[0] - (p3[0] - p1[0]) / 6) + " " + f(p2[1] - (p3[1] - p1[1]) / 6) + " " + f(p2[0]) + " " + f(p2[1]); }
  return d + " Z"; }
var BODY_D = smoothClosed(HALF.concat(mir(HALF).reverse().slice(1, -1)));
// إيد مدلدلة (صوابع لتحت)، sx = 1 يمين و-1 شمال
function handA(sx, col) {
  var c = col || SKINB, d = '<g transform="scale(' + sx + ' 1)">', F = [[121, 86, 119, 112], [127, 88, 126, 118], [133, 88, 134, 118], [139, 85, 141, 110]];
  for (var i = 0; i < F.length; i++) d += '<path d="M' + F[i][0] + ' ' + F[i][1] + ' L' + F[i][2] + ' ' + F[i][3] + '" stroke="' + INK + '" stroke-width="8.6" stroke-linecap="round"/>';
  d += '<path d="M118 74 L110 96" stroke="' + INK + '" stroke-width="9" stroke-linecap="round"/>';
  d += '<path d="M118 74 L110 96" stroke="' + c + '" stroke-width="6" stroke-linecap="round"/>';
  for (var j = 0; j < F.length; j++) d += '<path d="M' + F[j][0] + ' ' + F[j][1] + ' L' + F[j][2] + ' ' + F[j][3] + '" stroke="' + c + '" stroke-width="5.8" stroke-linecap="round"/>';
  d += '<path d="M120 56 C116 70 116 84 122 92 L140 92 C146 82 142 66 134 56 Z" fill="' + c + '" stroke="' + INK + '" stroke-width="2"/>';
  return d + '<path d="M124 91 L138 91" stroke="' + c + '" stroke-width="3"/></g>';
}
// قدم من قدام
function footA(sx, col) {
  var c = col || SKINB, d = '<g transform="scale(' + sx + ' 1)">';
  d += '<path d="M33 322 L57 322 C60 334 66 340 74 346 C80 352 76 358 68 358 L30 358 C22 358 20 350 24 342 C28 336 31 330 33 322 Z" fill="' + c + '" stroke="' + INK + '" stroke-width="2.2"/>';
  for (var i = 0; i < 4; i++) d += '<path d="M' + (38 + i * 9) + ' 358 v-7" stroke="' + INK + '" stroke-width="1.4"/>';
  return d + '<path d="M58 330 q4 4 0 8" stroke="' + SKINS + '" stroke-width="1.6" fill="none"/></g>';
}
function headA(col) {
  var c = col || SKINB, d = "";
  d += '<path d="M-17 -240 L-19 -206 L19 -206 L17 -240 Z" fill="' + c + '" stroke="' + INK + '" stroke-width="2.2"/>';   // رقبة
  d += '<ellipse cx="-46" cy="-280" rx="9" ry="15" fill="' + c + '" stroke="' + INK + '" stroke-width="2"/><ellipse cx="46" cy="-280" rx="9" ry="15" fill="' + c + '" stroke="' + INK + '" stroke-width="2"/>';   // ودان
  d += '<path d="M-44 -290 C-46 -326 -26 -342 0 -342 C26 -342 46 -326 44 -290 C44 -262 36 -240 22 -232 C12 -226 -12 -226 -22 -232 C-36 -240 -44 -262 -44 -290 Z" fill="' + c + '" stroke="' + INK + '" stroke-width="2.4"/>';   // وش
  d += '<path d="M-42 -300 C-40 -340 40 -340 42 -300 C36 -318 20 -326 0 -326 C-20 -326 -36 -318 -42 -300 Z" fill="#3b2c24" stroke="' + INK + '" stroke-width="1.6"/>';   // شعر
  return d;
}
function faceA() {   // ملامح خفيفة فوق المخ
  return '<path d="M-24 -282 q8 -5 16 0 M8 -282 q8 -5 16 0" stroke="' + INK + '" stroke-width="2" fill="none" stroke-linecap="round"/>' +
    '<circle cx="-16" cy="-272" r="2.6" fill="' + INK + '"/><circle cx="16" cy="-272" r="2.6" fill="' + INK + '"/>' +
    '<path d="M0 -268 L-4 -254 L4 -254" stroke="' + SKINS + '" stroke-width="2" fill="none" stroke-linejoin="round"/>' +
    '<path d="M-10 -243 q10 5 20 0" stroke="' + INK + '" stroke-width="1.8" fill="none" stroke-linecap="round"/>' +
    '<path d="M-10 -228 L-6 -210 M10 -228 L6 -210" stroke="' + SKINS + '" stroke-width="1.6"/>';
}
// أماكن في الجسم (إحداثيات محلية)
var HEAD = [0, -285], HEART = [10, -138], STOM = [30, -72], KNEE_L = [-46, 205], KNEE_R = [46, 205], BACK = [-48, -20], HAND_R = [130, 84], HAND_L = [-130, 84];
// العروق الكبيرة (عليها بتمشي نقط الدوا)
var VES = [
  [HEART, [6, -175], [4, -205], [-12, -228], [-14, -262], [-10, -300]],
  [HEART, [6, -175], [14, -200], [60, -194], [94, -170], [100, -110], [110, -40], [121, 20], [127, 60], [130, 84]],
  [HEART, [6, -175], [-2, -200], [-60, -194], [-94, -170], [-100, -110], [-110, -40], [-121, 20], [-127, 60], [-130, 84]],
  [HEART, [2, -100], [2, -20], [2, 50], [28, 90], [42, 150], [46, 205], [46, 260], [44, 320], [50, 340]],
  [HEART, [2, -100], [2, -20], [2, 50], [-28, 90], [-42, 150], [-46, 205], [-46, 260], [-44, 320], [-50, 340]]
];
// فروع صغيرة
var TWIGS = [
  [[-12, -228], [12, -232], [14, -262], [10, -300]], [[-14, -262], [-30, -290], [-28, -318]], [[14, -262], [30, -290], [28, -318]], [[-10, -300], [0, -326]], [[10, -300], [18, -322]],
  [[94, -170], [70, -150], [60, -120]], [[-94, -170], [-70, -150], [-60, -120]], [[110, -60], [100, -20]], [[-110, -60], [-100, -20]],
  [[127, 60], [124, 92], [121, 108]], [[127, 60], [137, 104]], [[-127, 60], [-124, 92], [-121, 108]], [[-127, 60], [-137, 104]],
  [[2, -60], [30, -40], [42, -14]], [[2, -60], [-30, -40], [-42, -14]], [[2, -100], [-34, -84]], [[2, 0], [26, 18]], [[2, 10], [-22, 30]],
  [[42, 150], [62, 130]], [[-42, 150], [-62, 130]], [[46, 230], [60, 260]], [[-46, 230], [-60, 260]], [[44, 290], [30, 320]], [[-44, 290], [-30, 320]],
  [[28, 90], [14, 120], [12, 160]], [[-28, 90], [-14, 120], [-12, 160]]
];
function artery(P, w, col) { return '<path d="' + poly(P) + '" stroke="' + (col || ART) + '" stroke-width="' + f(w) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'; }
function organs() {
  var o = "";
  // المخ
  o += '<path d="M-34 -300 C-36 -330 34 -330 34 -300 C34 -290 -34 -290 -34 -300 Z" fill="#efb6ad" stroke="' + INK + '" stroke-width="1.3" opacity=".9"/><path d="M-26 -306 q6 -8 12 0 q6 -9 12 0 q6 -8 12 0 q6 -9 12 0 M0 -326 V-294" stroke="#b9766e" stroke-width="1.3" fill="none"/>';
  // الرئتين
  o += '<path d="M-14 -196 C-50 -200 -74 -170 -76 -120 C-78 -96 -60 -86 -14 -100 Z" fill="#f4d6cf" stroke="' + INK + '" stroke-width="1.3" opacity=".85"/><path d="M14 -196 C50 -200 74 -170 76 -120 C78 -96 60 -86 26 -100 C20 -120 14 -150 14 -196 Z" fill="#f4d6cf" stroke="' + INK + '" stroke-width="1.3" opacity=".85"/>';
  o += '<path d="M-40 -170 l-14 20 M-40 -150 l-18 16 M44 -170 l14 20 M44 -150 l18 16" stroke="#c99a90" stroke-width="1.2"/>';
  // الكبد والمعدة
  o += '<path d="M-74 -92 C-60 -100 10 -98 24 -86 C20 -60 -20 -50 -70 -56 C-80 -64 -80 -84 -74 -92 Z" fill="#c98b6e" stroke="' + INK + '" stroke-width="1.3" opacity=".8"/>';
  o += '<path d="M14 -94 C40 -100 62 -86 60 -64 C58 -44 30 -40 14 -54 C24 -64 22 -80 14 -94 Z" fill="#ead2b6" stroke="' + INK + '" stroke-width="1.3" opacity=".9"/>';
  // الكلى
  o += '<path d="M-52 -40 c-16 4 -16 34 0 38 c8 2 10 -8 6 -14 c-4 -6 -2 -12 2 -14 c4 -6 0 -12 -8 -10 Z" fill="#b8645a" stroke="' + INK + '" stroke-width="1.2" opacity=".85"/><path d="M52 -40 c16 4 16 34 0 38 c-8 2 -10 -8 -6 -14 c4 -6 2 -12 -2 -14 c-4 -6 0 -12 8 -10 Z" fill="#b8645a" stroke="' + INK + '" stroke-width="1.2" opacity=".85"/>';
  // الأمعاء
  o += '<path d="M-56 -6 C-62 30 -50 60 0 62 C50 60 62 30 56 -6 C40 -16 -40 -16 -56 -6 Z" fill="#f0cdb0" stroke="' + INK + '" stroke-width="1.3" opacity=".8"/>';
  o += '<path d="M-40 6 q10 -10 20 0 t20 0 t20 0 t20 0 M-44 24 q10 10 20 0 t20 0 t20 0 t20 0 M-36 42 q10 -10 20 0 t20 0 t20 0" stroke="#c99a7a" stroke-width="1.6" fill="none"/>';
  return o;
}
function body(x, y, s, inner, col, glow) {
  var d = '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')">', c = col || SKINB;
  if (glow !== false) d += '<ellipse cx="0" cy="0" rx="300" ry="400" fill="url(#glowW)" opacity=".75"/>';
  d += '<ellipse cx="0" cy="360" rx="120" ry="12" fill="' + INK + '" opacity=".12"/>';
  d += headA(c) + footA(1, c) + footA(-1, c) + shape(BODY_D, c, false, 2.4) + handA(1, c) + handA(-1, c);
  d += '<path d="M-60 -198 Q-30 -190 -6 -196 M60 -198 Q30 -190 6 -196" stroke="' + SKINS + '" stroke-width="2.2" fill="none"/>';   // الترقوة
  d += '<path d="M-110 -52 q6 6 14 2 M110 -52 q-6 6 -14 2" stroke="' + SKINS + '" stroke-width="2" fill="none"/>';   // الكوع
  d += '<path d="M-56 196 q12 -12 22 0 q-10 16 -22 0 M56 196 q-12 -12 -22 0 q10 16 22 0" stroke="' + SKINS + '" stroke-width="2" fill="none"/>';   // الركبة
  d += '<path d="M-78 120 q14 30 20 60 M78 120 q-14 30 -20 60 M-40 260 q-6 20 -4 40 M40 260 q6 20 4 40" stroke="' + SKINS + '" stroke-width="1.6" fill="none"/>';   // عضلات الرجل
  d += organs();
  for (var i = 0; i < TWIGS.length; i++) d += artery(TWIGS[i], 2.2, ARTL);
  for (var j = 0; j < VES.length; j++) d += artery(VES[j], 4.2, ART);
  d += '<path d="M6 -175 C10 -200 30 -196 26 -176" stroke="' + ART + '" stroke-width="6" fill="none"/>';   // قوس الأورطي
  d += '<path d="M10 -112 C-14 -126 -12 -150 0 -156 C8 -162 16 -158 18 -152 C26 -160 38 -152 34 -138 C30 -124 20 -114 10 -112 Z" fill="' + BLOOD + '" stroke="' + INK + '" stroke-width="1.6"/>';   // القلب
  d += faceA();
  return d + (inner || "") + '</g>';
}
function vessels() { return ""; }   // العروق بقت جزء من الجسم نفسه
function vesFlow(t, n, sp, r, maxp) { var s = ""; for (var i = 0; i < VES.length; i++) s += flow(VES[i], t + i * 0.37, n || 4, DRUG, sp, r || 6, maxp); return s; }
// بقعة وجع بتنبض
function painSpot(x, y, t, k, big) {
  k = clamp(k == null ? 1 : k); if (k <= 0) return ""; var s = "", R0 = big || 26;
  for (var i = 0; i < 3; i++) { var p = (t * 0.9 + i / 3) % 1; s += '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(R0 * (0.6 + p * 1.6)) + '" fill="none" stroke="' + PAIN + '" stroke-width="' + f(4 * (1 - p)) + '" opacity="' + f((1 - p) * k) + '"/>'; }
  return s + '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(R0 * 0.55 * (1 + 0.12 * Math.sin(t * 7))) + '" fill="' + PAIN + '" opacity="' + f(0.85 * k) + '" stroke="' + INK + '" stroke-width="1.6"/>';
}
// موجات وجع حوالين الراس (خطوط متعرجة)
function painZig(x, y, t, k, r) {
  if (k <= 0) return ""; var s = ""; r = r || 70;
  for (var i = 0; i < 6; i++) { var a = -2.6 + i * 0.42, j = 6 * Math.sin(t * 9 + i), r1 = r + j, r2 = r + 40 + j, mx = (r1 + r2) / 2;
    s += '<path d="M' + f(x + Math.cos(a) * r1) + ' ' + f(y + Math.sin(a) * r1) + ' L' + f(x + Math.cos(a + 0.1) * mx) + ' ' + f(y + Math.sin(a + 0.1) * mx) + ' L' + f(x + Math.cos(a - 0.06) * mx) + ' ' + f(y + Math.sin(a - 0.06) * mx) + ' L' + f(x + Math.cos(a) * r2) + ' ' + f(y + Math.sin(a) * r2) + '" stroke="' + PAIN + '" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="' + f(k) + '"/>'; }
  return s;
}
// ── زيزو (بروفايل، قميص أزرق) نص علوي، hand = إيده على راسه من 0 لـ1 ──
function zizoBust(x, y, s, t, hand, sad) {
  var br = Math.sin(t * 1.8) * 2, d = '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')">';
  d += shape("M-110 " + f(150) + " Q-100 " + f(-10 + br) + " -20 " + f(-20 + br) + " Q70 " + f(-26 + br) + " 100 " + f(20 + br) + " Q120 80 116 150 Z", SHIRT, true, 2.6);   // كتاف وصدر
  d += '<path d="M-14 ' + f(-20 + br) + ' L4 ' + f(14 + br) + ' L22 ' + f(-22 + br) + '" fill="none" stroke="' + INK + '" stroke-width="2"/>';
  d += R(-14, -62 + br, 30, 50, SKIN, 2, 6);   // رقبة
  var tilt = sad ? 10 + Math.sin(t * 3) * 2 : 0;
  d += '<g transform="translate(0 ' + f(-70 + br) + ') rotate(' + f(tilt) + ') scale(1.5)">';
  d += shape("M-26 -6 C-30 -40 -14 -66 12 -66 C40 -66 52 -44 50 -18 C48 8 34 24 10 26 C-2 27 -10 24 -14 18 L-22 18 C-26 14 -24 10 -22 8 L-30 2 C-34 0 -32 -4 -28 -6 Z", SKIN, false);
  d += shape("M-18 -42 C-14 -70 30 -78 48 -52 C56 -38 54 -20 46 -8 C42 -22 34 -30 26 -30 C10 -30 0 -40 -18 -42 Z", "#2b2b2b", false);
  d += '<path d="M22 -22 C28 -20 28 -6 22 -4" fill="none" stroke="' + INK + '" stroke-width="1.8"/>';
  d += sad ? '<path d="M-12 -20 q4 -3 8 0" stroke="' + INK + '" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M-18 -34 Q-8 -30 0 -36" fill="none" stroke="' + INK + '" stroke-width="2.4" stroke-linecap="round"/><path d="M-18 13 q5 -4 10 0" stroke="' + INK + '" stroke-width="1.8" fill="none" stroke-linecap="round"/>'
           : '<circle cx="-8" cy="-20" r="3.6" fill="' + INK + '"/><path d="M-16 -32 Q-8 -36 0 -31" fill="none" stroke="' + INK + '" stroke-width="2.4" stroke-linecap="round"/><path d="M-18 9 q5 4 10 0" stroke="' + INK + '" stroke-width="1.8" fill="none" stroke-linecap="round"/>';
  d += '</g>';
  // الإيد: من الكتف لجبينه
  var hx = lerp(-70, -36, hand), hy = lerp(110, -150 + br, hand), path = "M-70 " + f(10 + br) + " Q-120 " + f(lerp(90, -40, hand)) + " " + f(hx - 10) + " " + f(hy + 20);
  d += '<path d="' + path + '" fill="none" stroke="' + INK + '" stroke-width="40" stroke-linecap="round"/><path d="' + path + '" fill="none" stroke="' + SHIRT + '" stroke-width="35" stroke-linecap="round"/>';
  d += E(hx, hy, 24, 19, SKIN, 2);
  return d + '</g>';
}
// ساعة صغيرة عقربها بيلف
function clock(x, y, r, a, txt) {
  var s = circle(x, y, r, BONE, false, 3); for (var i = 0; i < 12; i++) { var b = i / 12 * 6.283; s += line(x + Math.cos(b) * r * 0.8, y + Math.sin(b) * r * 0.8, x + Math.cos(b) * r * 0.92, y + Math.sin(b) * r * 0.92, INK, 2); }
  s += '<path d="M' + f(x) + ' ' + f(y) + ' L' + f(x) + ' ' + f(y - r) + ' A' + f(r) + ' ' + f(r) + ' 0 ' + (a > Math.PI ? 1 : 0) + ' 1 ' + f(x + Math.sin(a) * r) + ' ' + f(y - Math.cos(a) * r) + ' Z" fill="' + DRUG + '" opacity=".5"/>';
  s += line(x, y, x + Math.sin(a) * r * 0.78, y - Math.cos(a) * r * 0.78, INK, 4) + circle(x, y, 5, INK, false, 1);
  return s + (txt ? T(txt, x, y + r + 40, 30, INK, 800) : "");
}
// ── المعدة (قطاع) ──
var STOM_D = "M-50 -170 L-50 -125 C-120 -130 -165 -40 -135 50 C-100 150 70 160 135 60 L175 45 L165 0 L125 12 C60 40 5 5 -10 -70 L-10 -170 Z";
function stomach(x, y, s, t, o) {
  o = o || {}; var id = "st" + (++CLIPN), lvl = o.level == null ? 40 : o.level, w = "";
  for (var xx = -200; xx <= 220; xx += 10) w += (xx === -200 ? "M" : "L") + f(xx) + " " + f(lvl + Math.sin(xx / 30 + t * 3) * 6);
  w += " L220 300 L-200 300 Z";
  var d = '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')">';
  d += R(-50, -330, 40, 170, o.wall || FLESH, 2.6) + '<rect x="-50" y="-330" width="40" height="170" fill="url(#hatch)"/>';   // المريء
  d += '<path d="' + STOM_D + '" fill="' + (o.wall || FLESH) + '" stroke="' + INK + '" stroke-width="16" stroke-linejoin="round"/><path d="' + STOM_D + '" fill="none" stroke="' + (o.wall || FLESH) + '" stroke-width="12" stroke-linejoin="round"/>';
  d += '<clipPath id="' + id + '"><path d="' + STOM_D + '"/></clipPath><path d="' + STOM_D + '" fill="#f8ece2"/><g clip-path="url(#' + id + ')"><path d="' + w + '" fill="' + (o.juice || "#e9d9a6") + '" opacity=".8"/>' + (o.inner || "") + '</g>';
  if (o.mucus != null) d += '<path d="' + STOM_D + '" fill="none" stroke="' + MUCUS + '" stroke-width="' + f(1 + 9 * o.mucus) + '" stroke-linejoin="round" opacity=".95" transform="scale(.94) translate(2 0)"/>';
  d += '<path d="' + STOM_D + '" fill="none" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>';
  d += '<path d="M-50 -170 L-50 -330 M-10 -170 L-10 -330" stroke="' + INK + '" stroke-width="2.4"/>';
  return d + (o.over || "") + '</g>';
}
// ── القلب ──
function heartS(x, y, s, t, bpm) {
  var b = 1 + 0.08 * Math.pow(Math.max(0, Math.sin(t * (bpm || 1.2) * 6.283)), 4), d = '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s * b) + ')">';
  d += vessel([[-20, -70], [-24, -130]], 22, BLOOD) + vessel([[10, -70], [14, -110], [60, -130], [80, -110]], 24, BLOOD) + vessel([[30, -60], [70, -90]], 16, "#6f8fb4");
  d += shape("M0 90 C-90 30 -110 -40 -70 -70 C-40 -92 -10 -80 0 -55 C10 -80 50 -95 80 -70 C120 -35 90 30 0 90 Z", BLOOD, true, 2.8);
  d += '<path d="M-6 -40 C-10 0 0 40 6 70" stroke="' + INK + '" stroke-width="1.8" fill="none" opacity=".6"/>';
  return d + '</g>';
}
// ── خلايا الأنسجة ──
function cells(x, y, cols, rows, sz, t, hot, hotK) {
  var s = "";
  for (var r = 0; r < rows; r++) for (var c = 0; c < cols; c++) {
    var cx = x + c * sz + (r % 2) * sz / 2, cy = y + r * sz * 0.86, wob = Math.sin(t * 2 + r + c) * 2, isHot = hot && Math.hypot(cx - hot[0], cy - hot[1]) < hot[2];
    var fill = isHot ? (hotK > 0.01 ? "#e98a78" : CELL) : CELL;
    s += '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="' + f(sz * 0.47 + wob) + '" ry="' + f(sz * 0.42 - wob) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="1.8"/>' + (isHot && hotK > 0.01 ? '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="' + f(sz * 0.47) + '" ry="' + f(sz * 0.42) + '" fill="' + PAIN + '" opacity="' + f(0.45 * hotK) + '"/>' : "") + '<circle cx="' + f(cx + 4) + '" cy="' + f(cy - 2) + '" r="' + f(sz * 0.12) + '" fill="#b77a6a" stroke="' + INK + '" stroke-width="1.2"/>';
  }
  return s;
}
// جزيء بروستاجلاندين (مثلث صغير برتقالي بديل مسنن)
function pg(x, y, r, a, op_) { r = r || 10; return '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(a || 0) + ')" opacity="' + f(op_ == null ? 1 : op_) + '"><path d="M0 ' + f(-r) + ' L' + f(r * 0.9) + ' ' + f(r * 0.6) + ' L' + f(-r * 0.9) + ' ' + f(r * 0.6) + ' Z" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="1.4" stroke-linejoin="round"/><path d="M' + f(r * 0.9) + ' ' + f(r * 0.6) + ' l' + f(r * 0.6) + ' ' + f(r * 0.3) + ' l' + f(r * 0.3) + ' ' + f(-r * 0.5) + '" stroke="' + INK + '" stroke-width="1.6" fill="none"/></g>'; }
// سحابة بروستاجلاندين طالعة من نقطة
function pgCloud(x, y, t, n, spread, k) { var s = ""; for (var i = 0; i < n; i++) { var p = (t * 0.45 + hash(i)) % 1, a = hash(i + 5) * 6.283; s += pg(x + Math.cos(a) * spread * p, y + Math.sin(a) * spread * p, 8 + hash(i + 2) * 4, t * 60 + i * 40, (1 - p * 0.7) * clamp(k == null ? 1 : k)); } return s; }
// جزيء الدوا: شكل سداسي أصفر
function drugMol(x, y, r, a, txt) { r = r || 14; var d = ""; for (var i = 0; i < 6; i++) { var b = i / 6 * 6.283 + (a || 0) * 0.0174; d += (i ? "L" : "M") + f(x + Math.cos(b) * r) + " " + f(y + Math.sin(b) * r); } return '<path d="' + d + ' Z" fill="' + DRUG + '" stroke="' + INK + '" stroke-width="1.8" stroke-linejoin="round"/>' + (txt ? T(txt, x, y + r + 26, 20, DRUGD, 800) : ""); }
// ── ماكينة إنزيم COX: speed سرعة الشغل، jam = الدوا قافلها (0..1) ──
function coxMachine(x, y, s, t, speed, jam, o) {
  o = o || {}; jam = clamp(jam || 0); var sp = speed * (1 - jam), ph = o.phase == null ? t * sp : o.phase, d = '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')">';
  d += shape("M-150 -100 L150 -100 L150 110 L-150 110 Z", "#d8cdb6", true, 3);
  d += shape("M-200 -170 L-110 -170 L-130 -100 L-150 -100 Z", PUTTY, false, 2.4);   // قمع الدخول
  d += shape("M150 40 L230 70 L230 100 L150 90 Z", PUTTY, false, 2.4);   // مخرج
  d += R(-120, -76, 240, 156, "#efe7d4", 2.2, 10);
  d += gearS(-45, 4, 52, ph, 1, CR, 10) + gearS(48, 4, 40, -ph * 1.3 + 0.2, 1, OLIVE, 8);
  d += R(-70, 124, 140, 40, INK, 0, 6) + T("COX", 0, 155, 32, "#f6f0e2", 900);
  if (jam > 0.02) d += drugMol(0, -20, 22 * pop(jam), 0) + op(jam, '<path d="M-20 -20 h40 M0 -40 v40" stroke="' + INK + '" stroke-width="3"/>');
  // اللمبة: خضرا لو شغالة، حمرا لو واقفة
  var on = sp > 0.15; d += circle(120, -130, 14, on ? "#8fbf6a" : PAIN, false, 2) + (on ? '<circle cx="120" cy="-130" r="' + f(24 + Math.sin(t * 8) * 3) + '" fill="url(#glowW)"/>' : "");
  // دخان/اهتزاز لو شغالة جامد
  if (speed > 3 && jam < 0.5) for (var i = 0; i < 3; i++) { var p = (t * 0.8 + i / 3) % 1; d += '<circle cx="' + f(-60 + i * 50) + '" cy="' + f(-110 - p * 80) + '" r="' + f(8 + p * 14) + '" fill="' + SMOKE + '" opacity="' + f(0.4 * (1 - p)) + '"/>'; }
  return d + '</g>';
}
// مخرج الماكينة: بروستاجلاندين طالع بمعدل rate
function coxOut(x, y, s, t, rate, cut) { var s_ = "", n = Math.round(rate); for (var i = 0; i < n; i++) { var p = (t * 0.5 * Math.max(1, rate / 3) + i / n) % 1; if (cut != null && (t - p * 2) > cut) continue; s_ += pg(x + 240 * s + p * 150 * s, y + 85 * s + Math.sin(p * 6 + i) * 20 * s + p * 40 * s, 11 * s, t * 80 + i * 60, 1 - p * 0.5); } return s_; }
// عداد الوجع (ترمومتر)
function painMeter(x, y, lvl, lab) {
  var h = 300, s = R(x - 24, y - h, 48, h, BONE, 2.6, 24) + circle(x, y + 16, 34, PAIN, false, 2.6);
  s += '<rect x="' + f(x - 12) + '" y="' + f(y - (h - 24) * clamp(lvl)) + '" width="24" height="' + f((h - 24) * clamp(lvl) + 10) + '" fill="' + PAIN + '"/>';
  for (var i = 1; i < 5; i++) s += line(x + 24, y - h * i / 5, x + 38, y - h * i / 5, INK, 2);
  return s + (lab ? T(lab, x, y + 90, 26, INK, 800) : "");
}
// ── المخ والنخاع (من الجنب) ──
function brainS(x, y, s, t, glow) {
  var d = '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')">';
  if (glow) d += '<circle cx="0" cy="0" r="' + f(190 + Math.sin(t * 3) * 10) + '" fill="url(#glowO)" opacity="' + f(0.5 * glow) + '"/>';
  d += shape("M-150 10 C-170 -60 -120 -130 -40 -140 C20 -160 110 -140 150 -80 C185 -30 170 40 120 60 C90 80 50 70 20 80 C-30 100 -90 90 -120 60 C-140 45 -148 30 -150 10 Z", "#e8b8b0", true, 2.8);
  d += '<path d="M-110 -40 C-80 -70 -60 -30 -30 -60 C0 -90 20 -50 50 -80 C80 -100 100 -60 130 -70 M-120 20 C-90 0 -60 30 -30 0 C0 -20 30 20 60 -10 C90 -30 110 10 140 0 M-60 -110 C-40 -90 -20 -120 10 -100" stroke="' + INK + '" stroke-width="2" fill="none" opacity=".55"/>';
  d += shape("M60 70 C100 70 130 90 120 110 C100 130 60 120 50 95 Z", "#d99d95", true, 2.4);   // المخيخ
  return d + '</g>';
}
function spineCord(x, y0, y1, t, glow) {
  var s = '<path d="M' + f(x) + ' ' + f(y0) + ' C' + f(x + 10) + ' ' + f(y0 + 120) + ' ' + f(x - 14) + ' ' + f(y0 + 260) + ' ' + f(x) + ' ' + f(y1) + '" stroke="' + INK + '" stroke-width="34" fill="none" stroke-linecap="round"/><path d="M' + f(x) + ' ' + f(y0) + ' C' + f(x + 10) + ' ' + f(y0 + 120) + ' ' + f(x - 14) + ' ' + f(y0 + 260) + ' ' + f(x) + ' ' + f(y1) + '" stroke="' + NERVE + '" stroke-width="28" fill="none" stroke-linecap="round"/>';
  for (var i = 0; i < 7; i++) { var yy = y0 + 40 + i * (y1 - y0 - 60) / 6; s += line(x - 14, yy, x - 70, yy + 24, INK, 4) + line(x + 14, yy, x + 70, yy + 24, INK, 4) + line(x - 14, yy, x - 70, yy + 24, NERVE, 2) + line(x + 14, yy, x + 70, yy + 24, NERVE, 2); }
  if (glow) s = '<path d="M' + f(x) + ' ' + f(y0) + ' L' + f(x) + ' ' + f(y1) + '" stroke="#ff9a4a" stroke-width="80" opacity="' + f(0.25 * glow * (0.8 + 0.2 * Math.sin(t * 3))) + '" stroke-linecap="round" filter="url(#soft)"/>' + s;
  return s;
}
// عصب: فرع شجري. sig = مكان إشارة الوجع على الطريق (0..1)
var NERVE_P = [[120, 860], [200, 760], [260, 640], [300, 520], [320, 380], [320, 240]];
function nerve(t, hot, sigs, amp) {
  var s = vessel(NERVE_P, 12, hot ? "#f0b36a" : NERVE);
  var br = [[[120, 860], [60, 900]], [[120, 860], [110, 940]], [[120, 860], [190, 920]], [[200, 760], [130, 740]], [[200, 760], [260, 800]]];
  for (var i = 0; i < br.length; i++) s += vessel(br[i], 7, hot ? "#f0b36a" : NERVE);
  (sigs || []).forEach(function (p) { if (p < 0 || p > 1) return; var q = along(NERVE_P, p), A = amp == null ? 1 : amp; s += '<circle cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" r="' + f(30 * A) + '" fill="url(#glowO)"/>' + circle(q[0], q[1], 9 * Math.max(0.35, A), "#ffd25a", false, 1.6) + T("⚡", q[0] + 30, q[1] + 10, 30 * Math.max(0.4, A), ORANGE, 900); });
  return s;
}
// زرار الصوت (سلايدر)
function volume(x, y, k, t) { var s = R(x - 160, y - 14, 320, 28, BONE, 2.4, 14) + '<rect x="' + f(x - 150) + '" y="' + f(y - 6) + '" width="' + f(300 * k) + '" height="12" rx="6" fill="' + ORANGE + '"/>'; s += circle(x - 150 + 300 * k, y, 24, BONE, true, 2.6); s += '<g transform="translate(' + f(x - 220) + ' ' + f(y) + ')"><path d="M-22 -12 h12 l16 -16 v56 l-16 -16 h-12 Z" fill="' + INK + '"/>'; for (var i = 0; i < 3; i++) if (k > i / 3) s += '<path d="M' + (12 + i * 10) + ' ' + (-14 - i * 6) + ' q' + (10 + i * 4) + ' ' + (14 + i * 6) + ' 0 ' + (28 + i * 12) + '" stroke="' + INK + '" stroke-width="3" fill="none"/>'; return s + '</g>'; }

// ─────────────────────────── المشاهد ───────────────────────────
// 0: راسك بتوجعك وبتاخد حباية، وبعد نص ساعة الصداع بيروح
shot(0, camPush(320, 520, 1.0, 1.08), function (u, d, t) {
  var gone = ease((u - d * 0.68) / 0.8), sw = ease((u - 1.4) / 0.6), pillK = clamp((u - 1.6) / 0.9);
  var s = paper() + zizoBust(330, 780, 1.45, t, 1 - gone, gone < 0.5);
  s += painZig(350, 630, t, 1 - gone, 150);
  // الحباية بتتحرك من تحت لبقه
  if (pillK < 1) s += capsule(lerp(560, 270, ease(pillK)), lerp(900, 560, ease(pillK)), 1.3, lerp(-40, 10, pillK), 1 - clamp((pillK - 0.85) / 0.15));
  s += op(sw, clock(510, 210, 70, clamp((u - 1.6) / (d * 0.65 - 1.4)) * Math.PI, "٣٠ دقيقة"));
  s += op(gone, T("✓", 140, 330, 90, OLIVE, 900));
  return s + label(250, 470, 130, 300, "صداع", PAIN, ease((u - 0.3) / 0.8) * (1 - gone), 26);
});
// 1: عرفت منين إن الوجع في راسك مش رجلك؟
shot(1, camPush(320, 520, 1.0, 1.06), function (u, d, t) {
  var s = paper() + body(270, 540, 1.15, painSpot(HEAD[0], HEAD[1], t, 1, 30));
  var p = (Math.sin(t * 2.4) + 1) / 2, hx = lerp(270 + KNEE_L[0] * 1.15, 270, p), hy = lerp(540 + KNEE_L[1] * 1.15, 540 + HEAD[1] * 1.15, p);
  s += '<path d="M' + f(270 - 51) + ' ' + f(540 + 241) + ' Q' + f(90) + ' ' + f(560) + ' ' + f(270) + ' ' + f(540 - 328) + '" stroke="' + INK + '" stroke-width="2.4" stroke-dasharray="10 10" fill="none"/>';
  s += capsule(hx - 80, hy, 1.0, Math.sin(t * 5) * 20);
  s += G(510, 300, pop(u * 1.4), circle(0, 0, 62, "#f6f0e2", false, 3) + T("؟", 0, 34, 96, TERRA, 900));
  return s + label(270 - 51, 540 + 241, 470, 860, "رجلك", INK, ease((u - 1.4) / 0.6), 24) + label(270 + 30, 540 - 330, 470, 150, "راسك", PAIN, ease((u - 0.6) / 0.6), 24);
});
// 2: الحباية ما بتعرفش أي حاجة
shot(2, camPush(320, 500, 1.0, 1.1), function (u, d, t) {
  var s = paper();
  // خريطة جسم صغيرة ودبوس GPS عليها علامة غلط
  s += body(450, 520, 0.6) + G(450, 330, 1, '<path d="M0 30 C-30 -10 -30 -40 0 -46 C30 -40 30 -10 0 30 Z" fill="' + TERRA + '" stroke="' + INK + '" stroke-width="2.4"/>' + circle(0, -22, 9, BONE, false, 1.6)) + crossMark(450, 520, 1.6, (u - 1.0) / 0.8);
  s += capsule(190, 520 + Math.sin(t * 2) * 12, 2.4, -20 + Math.sin(t * 1.5) * 6);
  s += G(190, 330, 1, '<path d="M-70 -40 Q-70 -80 -20 -80 L60 -80 Q90 -80 90 -40 Q90 0 50 0 L0 0 L-20 24 L-16 0 Q-70 0 -70 -40 Z" fill="#f6f0e2" stroke="' + INK + '" stroke-width="2.4"/>' + T("؟؟", 10, -22, 46, INK, 900));
  return s;
});
// 3: بتنزل المعدة وتدوب
shot(3, camPush(320, 520, 1.0, 1.12), function (u, d, t) {
  var fall = ease(u / 1.2), dis = clamp((u - 1.2) / (d - 1.0)), py = lerp(-260, 60, fall), inner = "";
  inner += '<g transform="translate(0 ' + f(py) + ') rotate(' + f(t * 30) + ') scale(' + f(1.2 * (1 - 0.8 * dis)) + ')">' + capsule(0, 0, 1, 0) + '</g>';
  for (var i = 0; i < 26; i++) { var a = hash(i) * 6.283, r = 140 * dis * (0.3 + hash(i + 4) * 0.7); inner += '<circle cx="' + f(Math.cos(a) * r + Math.sin(t * 2 + i) * 6) + '" cy="' + f(60 + Math.sin(a) * r * 0.5) + '" r="' + f(4 + hash(i + 8) * 3) + '" fill="' + DRUG + '" opacity="' + f(clamp(dis * 2)) + '" stroke="' + INK + '" stroke-width="1"/>'; }
  for (var b = 0; b < 8; b++) { var p = (t * 0.6 + hash(b)) % 1; inner += '<circle cx="' + f(-90 + hash(b + 3) * 180) + '" cy="' + f(120 - p * 90) + '" r="' + f(4 + 4 * hash(b + 1)) + '" fill="none" stroke="#8a7a4a" stroke-width="1.6" opacity="' + f(1 - p) + '"/>'; }
  var s = paper() + stomach(330, 560, 1.6, t, { level: 30, inner: inner });
  return s + label(330 - 70 * 1.6, 560 + 40 * 1.6, 70, 820, "المعدة", OLIVE, ease((u - 0.6) / 0.7), 26) + numBox("دقايق", 470, 230, (u - 1.6) / 0.5, 24);
});
// 4: بتتمص من جدار الأمعاء وتدخل الدم
shot(4, camMove([320, 560, 1.0], [320, 500, 1.08]), function (u, d, t) {
  var s = paper();
  // وعاء دموي فوق
  s += R(-100, 260, 840, 150, BLOODL, 3) + '<rect x="-100" y="260" width="840" height="150" fill="url(#hatch)"/>';
  for (var i = 0; i < 9; i++) { var x = ((t * 90 + i * 100) % 900) - 120; s += E(x, 335 + Math.sin(i) * 30, 26, 14, BLOOD, 1.8); }
  // جدار الأمعاء: خملات (أصابع)
  s += R(-100, 560, 840, 500, "#e8c0a8", 3) + '<rect x="-100" y="560" width="840" height="500" fill="url(#hatch)"/>';
  for (var v = 0; v < 8; v++) { var vx = 20 + v * 85, sw = Math.sin(t * 1.5 + v) * 6; s += shape("M" + f(vx - 28) + " 562 C" + f(vx - 30) + " 500 " + f(vx - 22 + sw) + " 440 " + f(vx + sw) + " 440 C" + f(vx + 22 + sw) + " 440 " + f(vx + 30) + " 500 " + f(vx + 28) + " 562 Z", FLESH, true, 2.4) + vessel([[vx, 556], [vx + sw * 0.5, 470]], 5, BLOODL); }
  // جزيئات الدوا طالعة من تحت للدم
  for (var k = 0; k < 14; k++) { var p = (t * 0.32 + hash(k)) % 1, x0 = 30 + hash(k + 3) * 580, yy = lerp(760, 300, p) ; if (p > 0.85) x0 += (p - 0.85) * 900; s += drugMol(x0 + Math.sin(t * 3 + k) * 6, yy, 9, t * 50); }
  return s + label(560, 470, 470, 650, "جدار الأمعاء", OLIVE, ease((u - 0.5) / 0.7), 24) + label(120, 300, 220, 200, "الدم", BLOOD, ease((u - 2.0) / 0.6), 26);
});
// 5: القلب بيضخ خمسة لتر في الدقيقة
shot(5, camPush(320, 500, 1.0, 1.08), function (u, d, t) {
  var s = paper();
  s += vessel([[320, 640], [320, 740]], 26, BLOOD) + flow([[320, 660], [320, 740]], t, 3, BLOOD, 0.9, 10);
  s += vessel([[200, 380], [60, 300], [-40, 300]], 22, BLOOD) + flow([[200, 380], [60, 300], [-40, 300]], t, 4, BLOOD, 0.9, 9);
  s += heartS(320, 500, 2.0, t, 1.3);
  s += numBox("٥ لتر / دقيقة", 320, 170, (u - 0.6) / 0.5, 26);
  // جراكن صغيرة بتتملي
  for (var j = 0; j < 5; j++) { var k = clamp((u - 1.0 - j * 0.3) / 0.3); s += G(110 + j * 105, 830, 0.8, R(-28, -60, 56, 80, "#f6f0e2", 2.4, 6) + '<rect x="-26" y="' + f(18 - 76 * k) + '" width="52" height="' + f(76 * k) + '" fill="' + BLOOD + '" opacity=".85"/>' + R(-10, -72, 20, 12, PUTTY, 2) + T(ar(1), 0, 50, 22, INK, 800)); }
  return s;
});
// 6: الدوا بيلف الجسم كله في دقيقة
shot(6, camPush(300, 520, 1.0, 1.05), function (u, d, t) {
  var s = paper() + body(270, 540, 1.15, vessels(5) + vesFlow(t * 1.5, 5, 0.45, 6, clamp(u / 1.6)));
  s += clock(520, 230, 66, ((u / Math.max(1, d)) * 2 * Math.PI) % (2 * Math.PI), "دقيقة واحدة");
  return s;
});
// 7: بيوصل لراسك ورجلك وضهرك، حتى الأماكن اللي مش بتوجعك
shot(7, camPush(300, 520, 1.05, 1.0), function (u, d, t) {
  var inner = vessels(4) + vesFlow(t * 1.5, 4, 0.45, 5);
  var pts = [[HEAD, 0.3], [KNEE_R, 0.9], [BACK, 1.5], [HAND_L, 2.0], [KNEE_L, 2.3], [STOM, 2.5]];
  pts.forEach(function (q) { var k = ease((u - q[1]) / 0.4); inner += op(k, '<circle cx="' + q[0][0] + '" cy="' + q[0][1] + '" r="' + f(34 + Math.sin(t * 4) * 3) + '" fill="' + DRUG + '" opacity=".45"/>'); });
  var s = paper() + body(270, 540, 1.15, inner);
  return s + label(270, 540 - 330, 470, 150, "راسك", INK, ease((u - 0.3) / 0.5), 24) + label(270 + 51, 540 + 241, 480, 860, "رجلك", INK, ease((u - 0.9) / 0.5), 24) + label(270 - 55, 540 - 23, 480, 600, "ضهرك", INK, ease((u - 1.5) / 0.5), 24);
});
// 8: لو هو في كل حتة، ليه بيشتغل بس في مكان الوجع؟
shot(8, camPush(270, 420, 1.0, 1.12), function (u, d, t) {
  var s = paper() + body(270, 540, 1.15, vessels(4) + vesFlow(t * 1.5, 4, 0.45, 5) + painSpot(HEAD[0] + 18, HEAD[1] - 10, t, 1, 34));
  s += G(510, 330, pop((u - 1.2) * 1.4), circle(0, 0, 66, "#f6f0e2", false, 3) + T("؟", 0, 36, 100, TERRA, 900));
  return s + ring(270 + 20, 540 - 340, 80, t, ease((u - 1.6) / 0.8));
});
// 9: التهاب أو إصابة، الخلايا بتطلع بروستاجلاندين
shot(9, camPush(320, 520, 1.0, 1.1), function (u, d, t) {
  var hotK = ease((u - 0.6) / 0.6), s = paper() + cells(-10, 260, 9, 10, 80, t, [330, 560, 130], hotK);
  // جرح
  s += op(hotK, '<path d="M240 520 L300 560 L280 580 L360 600 L340 620 L420 640" stroke="' + BLOOD + '" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>');
  s += pgCloud(330, 570, t, 22, 260, clamp((u - 1.6) / 0.6));
  return s + label(300, 560, 90, 200, "التهاب", PAIN, ease((u - 0.8) / 0.6), 26) + label(450, 650, 400, 900, "بروستاجلاندين", ORANGE, ease((u - 2.4) / 0.6), 26);
});
// 10: بتخلي أطراف الأعصاب حساسة وتبعت إشارة وجع للمخ
shot(10, camMove([300, 600, 1.0], [320, 470, 1.0]), function (u, d, t) {
  var hot = u > 1.0, s = paper() + cells(-10, 700, 9, 5, 80, t, [130, 880, 160], 1);
  s += pgCloud(130, 880, t, 14, 160, 1);
  s += brainS(330, 160, 0.9, t, clamp((u - 2.4) / 0.6));
  var sigs = []; if (u > 1.2) for (var i = 0; i < 3; i++) { var p = ((u - 1.2) * 0.55 - i * 0.33); if (p > 0) sigs.push(p % 1); }
  s += nerve(t, hot, sigs);
  return s + label(200, 760, 440, 640, "طرف العصب", OLIVE, ease((u - 0.4) / 0.6), 24) + label(330, 90, 520, 40, "المخ", INK, ease((u - 2.4) / 0.6), 24);
});
// 11: محتاجة إنزيم اسمه COX شغال زي الماكينة
shot(11, camPush(320, 520, 1.0, 1.06), function (u, d, t) {
  var s = paper() + coxMachine(280, 520, 1.3, t, 3, 0);
  for (var i = 0; i < 6; i++) { var p = (t * 0.5 + i / 6) % 1; s += circle(lerp(-20, 120, p), lerp(220, 350, p) + Math.sin(i + t) * 6, 9, "#e9d9a6", false, 1.4); }
  s += coxOut(280, 520, 1.3, t, 5);
  return s + label(280, 410, 470, 220, "إنزيم COX", OLIVE, ease((u - 0.8) / 0.6), 26);
});
// 12: الأسبرين أو الإيبوبروفين بيدخل الماكينة ويقفلها
shot(12, camPush(320, 540, 1.0, 1.1), function (u, d, t) {
  var tin = clamp((u - 2.2) / 1.3), jam = ease((u - 3.4) / 0.6);
  var s = paper() + coxMachine(320, 600, 1.3, t, 3, jam, { phase: u < 3.5 ? t * 3 : (L(12) + 3.5) * 3 + (1 - Math.exp(-(u - 3.5) * 4)) * 0.3 });
  s += coxOut(320, 600, 1.3, t, 5 * (1 - jam), u > 3.6 ? t - 0.1 : null);
  // حبايتين فوق باسمهم
  s += capsule(190, 210, 1.3, -15 + Math.sin(t * 2) * 6) + T("أسبرين", 190, 290, 26, INK, 800);
  s += capsule(450, 210, 1.3, 15 - Math.sin(t * 2) * 6) + T("إيبوبروفين", 450, 290, 26, INK, 800);
  if (u > 2.2 && jam < 1) s += drugMol(lerp(320, 320, tin), lerp(300, 574, ease(tin)), 22, t * 90);
  return s + crossMark(560, 470, 0.9, (u - 4.2) / 0.5);
});
// 13: في الأماكن السليمة الماكينة مش شغالة بالقوة دي، فمش هتحس بفرق
shot(13, camPush(320, 520, 1.0, 1.04), function (u, d, t) {
  var jam = ease((u - 2.4) / 0.6), s = paper() + cells(-10, 640, 9, 6, 80, t);
  s += coxMachine(250, 400, 0.95, t, 0.8, jam) + coxOut(250, 400, 0.95, t, 1.4 * (1 - jam));
  s += painMeter(540, 470, 0.08 + 0.02 * Math.sin(t * 2), "الوجع");
  return s + T("سليم ✓", 250, 200, 40, OLIVE, 900) + op(ease((u - 3.4) / 0.6), T("= نفس الإحساس", 400, 900, 34, INK, 800));
});
// 14: في مكان الوجع الماكينة شغالة على الآخر، فلما تقف الوجع يهدى
shot(14, camPush(320, 520, 1.0, 1.06), function (u, d, t) {
  var jam = ease((u - d * 0.5) / 0.8), s = paper() + cells(-10, 640, 9, 6, 80, t, [250, 760, 220], 1 - jam);
  s += coxMachine(250, 400, 0.95, t, 6, jam) + coxOut(250, 400, 0.95, t, 9 * (1 - jam));
  if (u > d * 0.3 && jam < 1) s += drugMol(250, lerp(220, 380, ease((u - d * 0.3) / (d * 0.2))), 18, t * 90);
  s += painMeter(540, 470, lerp(0.9 + 0.05 * Math.sin(t * 8), 0.12, jam), "الوجع");
  s += painSpot(250, 780, t, 1 - jam, 40);
  return s + T("مكان الوجع", 250, 200, 40, PAIN, 900);
});
// 15: الدوا مش بيدور على الوجع، الوجع هو اللي بيكشف نفسه
shot(15, camPush(290, 420, 1.0, 1.15), function (u, d, t) {
  var reveal = ease((u - 1.6) / 0.6), inner = vessels(4) + vesFlow(t * 1.5, 4, 0.45, 5);
  inner += painSpot(HEAD[0] + 18, HEAD[1] - 10, t, 1, 34 + 20 * reveal);
  if (reveal > 0) for (var i = 0; i < 6; i++) { var a = t * 0.8 + i; inner += op(reveal, '<path d="M' + f(HEAD[0] + 18) + ' ' + f(HEAD[1] - 10) + ' L' + f(HEAD[0] + 18 + Math.cos(a) * 160) + ' ' + f(HEAD[1] - 10 + Math.sin(a) * 160) + '" stroke="#ffcc55" stroke-width="5" opacity=".6"/>'); }
  var s = paper() + body(270, 540, 1.15, inner);
  // عدسة مكبرة بتلف ومتشطب عليها (الدوا مش بيدور)
  s += G(500, 640, 1, circle(0, 0, 46, "#e6ecef", false, 5) + line(32, 32, 80, 80, INK, 12)) + crossMark(510, 650, 1.2, (u - 0.6) / 0.5);
  return s;
});
// 16: الباراسيتامول شغله في المخ والنخاع الشوكي
shot(16, camMove([320, 420, 1.05], [320, 520, 1.0]), function (u, d, t) {
  var g = ease((u - 0.8) / 0.8), s = paper() + spineCord(330, 300, 960, t, g) + brainS(320, 250, 1.1, t, g);
  for (var i = 0; i < 10; i++) { var a = hash(i) * 6.283, r = 60 + hash(i + 3) * 70; s += op(g, drugMol(320 + Math.cos(a + t * 0.4) * r * 1.2, 230 + Math.sin(a + t * 0.4) * r * 0.6, 9, t * 40)); }
  s += capsule(120, 820, 1.4, -25 + Math.sin(t * 2) * 6) + T("باراسيتامول", 140, 900, 26, INK, 800);
  return s + label(250, 200, 80, 90, "المخ", INK, ease((u - 1.2) / 0.6), 26) + label(336, 640, 480, 700, "النخاع الشوكي", OLIVE, ease((u - 2.0) / 0.6), 24);
});
// 17: بيوطّي صوت إشارة الوجع قبل ما المخ يحس بيها
shot(17, camPush(320, 500, 1.0, 1.05), function (u, d, t) {
  var k = lerp(1, 0.15, ease((u - 0.6) / 1.6)), s = paper() + brainS(330, 160, 0.9, t, 0) + cells(-10, 760, 9, 4, 80, t, [130, 880, 140], 1);
  var sigs = []; for (var i = 0; i < 3; i++) sigs.push(((u * 0.55) + i / 3) % 1);
  s += nerve(t, true, sigs, k);
  s += volume(330, 560, k, t);
  return s + label(320, 380, 500, 430, "إشارة الوجع", ORANGE, ease((u - 0.3) / 0.6), 24);
});
// 18: نفس الماكينة بتحمي المعدة، فالأسبرين والإيبوبروفين ممكن يتعبوها
shot(18, camPush(320, 520, 1.0, 1.08), function (u, d, t) {
  var jam = ease((u - d * 0.45) / 0.8), mu = 1 - 0.85 * jam;
  var inner = ""; for (var i = 0; i < 8; i++) { var a = hash(i) * 6.283; inner += drugMol(Math.cos(a + t * 0.3) * 80, 40 + Math.sin(a + t * 0.3) * 50, 8, t * 40); }
  var s = paper() + stomach(320, 600, 1.5, t, { level: 50, mucus: mu, inner: inner, wall: jam > 0.5 ? "#e9a08e" : FLESH });
  s += op(jam, painSpot(320 + 90 * 1.5, 600 + 60 * 1.5, t, 1, 22) + painSpot(320 - 60 * 1.5, 600 + 90 * 1.5, t + 0.4, 1, 18));
  s += G(520, 210, 0.42, coxMachine(0, 0, 1, t, 1.5, jam));
  // درع
  s += G(110, 230, 1.1 + 0.03 * Math.sin(t * 3), shape("M0 -60 L50 -40 Q50 30 0 60 Q-50 30 -50 -40 Z", MUCUS, true, 2.6)) + crossMark(110, 230, 1.0, (u - d * 0.5) / 0.5);
  return s + label(320 + 120 * 1.5, 600 - 20 * 1.5, 470, 900, "بطانة المعدة", OLIVE, ease((u - 0.6) / 0.6), 24);
});
