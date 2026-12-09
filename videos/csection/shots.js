// الولادة القيصرية: مشهد لكل سطر (0 لـ24)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص (320, 522).
// قطاع البطن (belly) للسطور 7–14 و17–19، الجسم من قدام (body) للسطور 3–4، أوضة العمليات (orRoom) للسطور 0–1 و5 و15–16.
var STILL = {};
var BLOOD = "#b8483e", BLOODL = "#e8a59b", DRUG = "#fbfaf2", SHIRT = "#4f7aa0", SCRUB = "#6f9f94", SCRUBD = "#4f7d72", SHEET = "#a9c3cf", STEEL = "#b9bcc0", SCREEN = "#1f2a2a", ECG = "#7ee08a", MINUS = "#46698a", SEPIA = "#e2cfa6", WOOD = "#9a6a3e", COAT = "#3a3430";
function ar(n) { return String(n).replace(/\d/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[d]; }); }
function E(cx, cy, rx, ry, fill, sw, ex) { return '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '"' + (ex || "") + '/>'; }
function G(x, y, s, inner, rot) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ')' + (rot ? ' rotate(' + f(rot) + ')' : "") + ' scale(' + f(s) + ')">' + inner + '</g>'; }
function op(o, inner) { return o <= 0 ? "" : '<g opacity="' + f(clamp(o)) + '">' + inner + '</g>'; }
function line(x1, y1, x2, y2, col, w, ex) { return '<path d="M' + f(x1) + ' ' + f(y1) + ' L' + f(x2) + ' ' + f(y2) + '" stroke="' + (col || INK) + '" stroke-width="' + (w || 2) + '" stroke-linecap="round"' + (ex || "") + '/>'; }
function card(x, y, w, h, fill) { return R(x + 5, y + 6, w, h, INK, 0, 14) + R(x, y, w, h, fill || "#f8f2e4", 2.6, 14); }
function tag(text, x, y, k, col, sz, fill) { k = pop(k); if (k <= 0) return ""; sz = sz || 30; var w = text.length * sz * 0.62 + 40; return G(x, y, k, card(-w / 2, -sz * 0.9, w, sz * 1.8, fill) + T(text, 0, sz * 0.38, sz, col || INK, 800)); }
function along(P, p) {
  var L = [0], i; for (i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  var tgt = clamp(p) * L[L.length - 1]; for (i = 1; i < P.length; i++) if (L[i] >= tgt) { var k = (tgt - L[i - 1]) / ((L[i] - L[i - 1]) || 1); return [lerp(P[i - 1][0], P[i][0], k), lerp(P[i - 1][1], P[i][1], k)]; }
  return P[P.length - 1];
}
function poly(P) { return P.map(function (q, i) { return (i ? "L" : "M") + f(q[0]) + " " + f(q[1]); }).join(" "); }
function smooth(P) { var d = "M" + f(P[0][0]) + " " + f(P[0][1]); for (var i = 0; i < P.length - 1; i++) { var p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(P.length - 1, i + 2)]; d += " C" + f(p1[0] + (p2[0] - p0[0]) / 6) + " " + f(p1[1] + (p2[1] - p0[1]) / 6) + " " + f(p2[0] - (p3[0] - p1[0]) / 6) + " " + f(p2[1] - (p3[1] - p1[1]) / 6) + " " + f(p2[0]) + " " + f(p2[1]); } return d; }
function tube(P, w, col) { var d = smooth(P); return '<path d="' + d + '" stroke="' + INK + '" stroke-width="' + f(w + 3.4) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="' + d + '" stroke="' + col + '" stroke-width="' + f(w) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'; }
function flow(P, t, n, col, sp, r, maxp, stroke) { var s = ""; for (var i = 0; i < n; i++) { var p = ((t * (sp || 0.35) + i / n) % 1) * (maxp == null ? 1 : maxp), q = along(P, p); s += '<circle cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" r="' + (r || 5) + '" fill="' + (col || DRUG) + '" stroke="' + (stroke || INK) + '" stroke-width="1.2"/>'; } return s; }
function wrap(v, a, b) { var w = b - a; return a + (((v - a) % w) + w) % w; }
function pbub(x, y, k, inner) { k = pop(k); return k <= 0 ? "" : G(x, y, k, inner); }
function clipD(d, inner) { var id = "cd" + (++CLIPN); return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function nb(text, x, y, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = (sz || 22) * 1.45; var w = text.length * sz * 0.56 + 28; return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')"><rect x="' + f(-w / 2) + '" y="' + f(-sz * 0.95) + '" width="' + f(w) + '" height="' + f(sz * 1.6) + '" rx="5" fill="' + INK + '"/><text x="0" y="' + f(sz * 0.32) + '" text-anchor="middle" style="font:800 ' + sz + 'px Noto Sans Arabic;fill:#fff;direction:rtl">' + text + '</text></g>'; }
function check(x, y, k) { return pbub(x, y, k, circle(0, 0, 46, OLIVE, false, 3) + '<path d="M-20 2 L-6 16 L22 -14" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'); }
function counter(u, d0, d1, a, b) { return Math.round(lerp(a, b, ease((u - d0) / (d1 - d0)))); }
function dropS(x, y, s, col) { return G(x, y, s || 1, shape("M0 -34 C14 -12 22 0 22 12 A22 22 0 0 1 -22 12 C-22 0 -14 -12 0 -34 Z", col || MILK, false, 2.4) + '<path d="M-10 8 a10 10 0 0 0 8 12" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>'); }
function heart(x, y, s, col) { return G(x, y, s, shape("M0 18 C-30 -4 -26 -26 -12 -26 C-4 -26 0 -18 0 -14 C0 -18 4 -26 12 -26 C26 -26 30 -4 0 18 Z", col || ORANGE, false, 2.4)); }
function qMark(x, y, k, t, s) { k = pop(k); return k <= 0 ? "" : G(x, y, k * (s || 1), circle(0, 0, 58, BONE, false, 3) + T("؟", 0, 32, 96, ORANGE, 900), Math.sin((t || 0) * 3) * 8); }
function bubble(text, x, y, k, sz, tx) { k = pop(k); if (k <= 0) return ""; sz = sz || 30; var w = text.length * sz * 0.6 + 40; return G(x, y, k, '<path d="M' + f(-w / 2 + 14) + ' ' + f(-sz) + ' H' + f(w / 2 - 14) + ' Q' + f(w / 2) + ' ' + f(-sz) + ' ' + f(w / 2) + ' ' + f(-sz + 14) + ' V' + f(sz - 14) + ' Q' + f(w / 2) + ' ' + f(sz) + ' ' + f(w / 2 - 14) + ' ' + f(sz) + ' H' + f((tx || 0) + 14) + ' L' + f(tx || 0) + ' ' + f(sz + 26) + ' L' + f((tx || 0) - 4) + ' ' + f(sz) + ' H' + f(-w / 2 + 14) + ' Q' + f(-w / 2) + ' ' + f(sz) + ' ' + f(-w / 2) + ' ' + f(sz - 14) + ' V' + f(-sz + 14) + ' Q' + f(-w / 2) + ' ' + f(-sz) + ' ' + f(-w / 2 + 14) + ' ' + f(-sz) + ' Z" fill="#fff" stroke="' + INK + '" stroke-width="2.6"/>' + T(text, 0, sz * 0.36, sz, INK, 800)); }
function zzz(x, y, t, k, col) { if (k <= 0) return ""; var s = ""; for (var i = 0; i < 3; i++) { var p = (t * 0.45 + i / 3) % 1; s += op(k * Math.sin(p * Math.PI), T("z", x + p * 40 + i * 4, y - p * 70, 20 + p * 22, col || BLUE, 900)); } return s; }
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
function monitor(x, y, s, t, o) {
  o = o || {}; var d = R(-100, -70, 200, 140, "#8e9298", 2.6, 10) + R(-88, -60, 176, 120, SCREEN, 2, 6), ph = (t * 0.9) % 1, ecg = "";
  for (var i = 0; i <= 44; i++) { var xx = -80 + i * 2.4, k = ((i / 44 + ph) % 1), yy = -38; if (k > 0.40 && k < 0.44) yy = -38 - (k - 0.40) * 600; else if (k >= 0.44 && k < 0.48) yy = -62 + (k - 0.44) * 900; else if (k >= 0.48 && k < 0.5) yy = -26 - (k - 0.48) * 600; ecg += (i ? "L" : "M") + f(xx) + " " + f(yy); }
  d += '<path d="' + ecg + '" stroke="' + ECG + '" stroke-width="2.4" fill="none"/>';
  var resp = ""; for (var j = 0; j <= 44; j++) resp += (j ? "L" : "M") + f(-80 + j * 2.4) + " " + f(8 + Math.sin(j * 0.25 - t * 2.2) * 8);
  d += '<path d="' + resp + '" stroke="#8fd3f0" stroke-width="2.2" fill="none"/>';
  d += T(ar(o.hr || 72), 58, -30, 26, ECG, 800) + T("♥", 58, -52, 14, "#ff6b5a", 700) + T(ar(o.rr || 12), 58, 14, 22, "#8fd3f0", 800) + T(ar(o.o2 || 99) + "٪", 52, 50, 22, "#f2e27a", 800) + T("O₂", -60, 50, 18, "#f2e27a", 700);
  return G(x, y, s, d + line(0, 70, 0, 120, "#7b7f85", 6));
}
// فكري (دكتور التخدير): واقف ورا الترابيزة، شعر منكوش ونضارة مدورة، لابس سكراب. hand من 0 لـ1 بيمد إيده لقدام
function fikri(x, y, s, t, o) {
  o = o || {}; var b = Math.sin(t * 2) * 1.5, g = "";
  var st = Math.sin(t * 1.3) * 2;   // رجلين: بنطلون سكراب وجزمة طبية بيضا
  g += shape("M-40 112 L-36 300 L-8 300 L-2 130 L2 130 L8 300 L36 300 L40 112 Z", SCRUBD, true, 2.4) + line(0, 130, 0, 300, INK, 1.6, ' opacity=".5"');
  g += shape("M" + f(-40 + st) + " 300 h34 q4 0 4 8 v8 h-46 q-2 -16 8 -16 Z", "#f4efe0", false, 2.2) + shape("M" + f(6 - st) + " 300 h34 q10 0 8 16 h-46 v-8 q0 -8 4 -8 Z", "#f4efe0", false, 2.2);
  var TOP = o.col || SCRUB;
  g += shape("M-46 120 Q-48 20 -30 0 Q0 -12 30 0 Q48 20 46 120 Z", TOP, true, 2.4);
  if (o.col) g += '<path d="M-26 4 L-6 40 M26 4 L6 40 M0 40 V118" stroke="' + INK + '" stroke-width="1.6" fill="none"/>' + R(14, 60, 18, 14, TOP, 1.4, 2);   // ياقة وزراير البالطو
  g += '<path d="M-12 0 L0 18 L12 0" stroke="' + SCRUBD + '" stroke-width="3" fill="none"/>'  + R(-8, -24, 16, 26, SKIN, 2, 4);
  g += E(0, -52, 30, 34, SKIN, 2.4);
  var hair = "M-30 -64"; for (var i = 0; i <= 8; i++) hair += " L" + f(-30 + i * 7.5) + " " + f(-84 - (i % 2 ? 12 : 0) - Math.sin(t * 3 + i) * 1.5); g += '<path d="' + hair + ' L30 -64 Q0 -80 -30 -64 Z" fill="#2f2a26" stroke="' + INK + '" stroke-width="1.6" stroke-linejoin="round"/>';
  g += '<circle cx="-12" cy="-52" r="9" fill="#fff" fill-opacity=".35" stroke="' + INK + '" stroke-width="2.2"/><circle cx="14" cy="-52" r="9" fill="#fff" fill-opacity=".35" stroke="' + INK + '" stroke-width="2.2"/>' + line(-3, -53, 5, -53, INK, 2) + '<circle cx="-12" cy="-52" r="2.4" fill="' + INK + '"/><circle cx="14" cy="-52" r="2.4" fill="' + INK + '"/>';
  g += '<path d="M-8 -34 q8 5 16 0" stroke="' + INK + '" stroke-width="2" fill="none" stroke-linecap="round"/>' + line(28, -70, 40, -88, "#e0b44a", 3.4);   // القلم ورا الودن
  var h = clamp(o.hand || 0), hx = lerp(30, o.hx || 80, h), hy = lerp(80, o.hy || 40, h);
  g += '<path d="M30 20 Q' + f(lerp(50, hx, 0.5)) + ' ' + f(lerp(70, hy + 10, 0.5)) + ' ' + f(hx) + ' ' + f(hy) + '" stroke="' + INK + '" stroke-width="18" fill="none" stroke-linecap="round"/><path d="M30 20 Q' + f(lerp(50, hx, 0.5)) + ' ' + f(lerp(70, hy + 10, 0.5)) + ' ' + f(hx) + ' ' + f(hy) + '" stroke="' + TOP + '" stroke-width="14" fill="none" stroke-linecap="round"/>' + E(hx, hy, 10, 9, SKIN, 2);
  return G(x, y + b, s || 1, g + (o.extra || ""));
}
// ماسك البنج (يتحط على الوش)
function mask(x, y, k) { return k <= 0 ? "" : G(x, y, 1, '<path d="M-22 -10 Q0 -30 22 -10 L16 10 Q0 18 -16 10 Z" fill="#cfe3e6" fill-opacity=".85" stroke="' + INK + '" stroke-width="2.2"/>' + R(-7, -32, 14, 18, "#9aa0a6", 1.6, 3), 0); }

// ══════════════ ألوان القيصرية ══════════════
var FAT = "#f2c55a", FATD = "#d9a83a", FASC = "#e9e5dc", MUS = "#c4524a", MUSD = "#9e3b35", PERI = "#f0cbbd", CAV = "#f6e2d4", WOUND = "#6b2b27",
    UTW = "#b8433f", UTWD = "#93322f", AMN = "#dfeaee", BABY = "#f3c1a8", BABYD = "#dea088", BLAD = "#e8d38a", GLOVE = "#efe8d2", PLAC = "#8e2f2c", CORD = "#d9c7d8", CAP = "#7fa8c9", GREEN = "#6f9f72", HAIRM = "#3a2418";
function hsh(i) { var x = Math.sin(i * 91.7 + 7.3) * 43758.5; return x - Math.floor(x); }
function cut(x, y, w, h, col) { return R(x, y, w, h, col || "#f8f2e4", 0, 0); }
// قفاز (إيد بجوانتي) بيشاور لتحت، rot بالدرجات
function glove(x, y, s, rot, col) {
  return G(x, y, s, shape("M-26 -120 L-30 -30 C-34 -10 -30 10 -20 24 L-14 60 C-12 72 0 72 0 60 L2 34 L8 70 C10 82 24 80 22 66 L18 32 L28 62 C32 74 44 70 40 56 L32 24 C40 30 50 22 46 12 L30 -14 L26 -120 Z", col || GLOVE, false, 2.4) + R(-30, -150, 60, 34, SCRUB, 2.2, 6), rot || 0);
}
function scalpel(x, y, s, rot) { return G(x, y, s, R(-8, -150, 16, 110, "#9aa0a6", 2.2, 4) + '<rect x="-8" y="-150" width="16" height="110" fill="url(#hatch)"/>' + shape("M-8 -40 L8 -40 L6 -6 C4 8 -2 16 -6 22 L-8 -40 Z", "#dfe3e6", false, 2), rot || 0); }
function syr(x, y, s, rot, fill, txt) { return G(x, y, s, R(-16, -110, 32, 150, "#eef3f2", 2.4, 6) + R(-14, -40, 28, 78, fill || "#cfe3c2", 0, 3) + R(-6, -150, 12, 44, "#9aa0a6", 2, 2) + R(-26, -156, 52, 10, "#9aa0a6", 2, 3) + line(0, 40, 0, 86, INK, 3) + (txt ? T(txt, 0, -60, 14, INK, 800) : ""), rot || 0); }

// ══════════════ قطاع البطن (رسمة واحدة) ══════════════
// قطاع جانبي: الست نايمة على ضهرها، العانة شمال والصدر يمين. طبقات البطن أقواس حوالين BC.
var BC = [320, 1010], CUTA = 2.05, A0 = Math.PI, A1 = 0;
var LAY = [   // [من نص قطر, لنص قطر, لون, أقصى فتحة]
  [472, 452, SKIN, 0.07], [452, 412, FAT, 0.085], [412, 402, FASC, 0.095], [402, 366, MUS, 0.13], [366, 360, PERI, 0.13]];
var UC = [360, 780], URX = 230, URY = 205, UWALL = 28;
function PA(r, a) { return [BC[0] + r * Math.cos(a), BC[1] - r * Math.sin(a)]; }
function band(r1, r2, a1, a2) {   // a1 > a2
  var n = Math.max(4, Math.ceil(Math.abs(a1 - a2) * 30)), P = [];
  for (var i = 0; i <= n; i++) P.push(PA(r1, lerp(a1, a2, i / n)));
  for (var j = n; j >= 0; j--) P.push(PA(r2, lerp(a1, a2, j / n)));
  return poly(P) + " Z";
}
// نقطة دخول الشق في الرحم (على امتداد خط الجرح)
var UCUT = (function () { for (var r = 340; r > 100; r -= 1) { var p = PA(r, CUTA); if (Math.pow((p[0] - UC[0]) / URX, 2) + Math.pow((p[1] - UC[1]) / URY, 2) <= 1) return p; } return PA(330, CUTA); })();
function layerBand(i, gap, sut) {
  var L0 = LAY[i], g = gap * L0[3], s = "";
  var parts = [[A0, CUTA + g / 2], [CUTA - g / 2, A1]];
  for (var k = 0; k < 2; k++) {
    var d = band(L0[0], L0[1], parts[k][0], parts[k][1]);
    s += '<path d="' + d + '" fill="' + L0[2] + '" stroke="' + INK + '" stroke-width="1.8" stroke-linejoin="round"/>';
    if (i == 0) s += '<path d="' + d + '" fill="url(#hatch)" opacity=".6"/>';
  }
  // تفاصيل: فصوص الدهن وألياف العضل
  if (i == 1) for (var q = 0; q < 70; q++) { var a = lerp(A0 - 0.02, A1 + 0.02, q / 70) + hsh(q) * 0.02, r = lerp(L0[1] + 9, L0[0] - 9, hsh(q + 50)); if (Math.abs(a - CUTA) < g / 2 + 0.03) continue; var p = PA(r, a); s += '<circle cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" r="' + f(7 + hsh(q + 9) * 5) + '" fill="#f7d77e" stroke="' + FATD + '" stroke-width="1.2"/>'; }
  if (i == 3) for (var m = 0; m < 90; m++) { var b = lerp(A0, A1, m / 90); if (Math.abs(b - CUTA) < g / 2 + 0.012) continue; var p1 = PA(L0[1] + 5, b), p2 = PA(L0[0] - 5, b + 0.03); s += line(p1[0], p1[1], p2[0], p2[1], MUSD, 1.3, ' opacity=".7"'); }
  if (sut > 0) {   // غرز الخياطة على الطبقة
    var r1 = L0[1] - 4, r2 = L0[0] + 4, n = 4, z = "";
    for (var w = 0; w < n; w++) { if (w / n > sut) break; var rr = lerp(r1, r2, (w + 0.5) / n); var pa = PA(rr, CUTA + 0.03), pb = PA(rr, CUTA - 0.03); z += line(pa[0], pa[1], pb[0], pb[1], "#3b5f8a", 3); }
    s += z;
  }
  return s;
}
// الطفل متكوّر جوه الرحم؛ out من 0 لـ1 بيطلعه من الفتحة
function babyIn(t, out, cry) {
  var dir = [UCUT[0] - UC[0], UCUT[1] - UC[1]], dl = Math.hypot(dir[0], dir[1]); dir = [dir[0] / dl, dir[1] / dl];
  var hx = UC[0] + dir[0] * 120, hy = UC[1] + dir[1] * 120, ang = Math.atan2(dir[1], dir[0]) * 180 / Math.PI;
  var mv = ease(out) * 330, br = Math.sin(t * 1.5) * 2;
  var g = "";
  // الجسم متكوّر ورا الراس
  g += E(-150, -10 + br, 112, 84, BABY, 2.4) + '<path d="M-150 -10 m-60 30 q40 30 100 10" stroke="' + BABYD + '" stroke-width="2" fill="none"/>';
  g += '<path d="M-200 -70 C-240 -40 -250 20 -210 50 C-190 64 -160 60 -150 40" fill="' + BABY + '" stroke="' + INK + '" stroke-width="2.4"/>' + E(-140, 44, 22, 16, BABY, 2);   // رجل
  g += '<path d="M-110 -50 C-90 -10 -60 10 -40 14" stroke="' + INK + '" stroke-width="22" stroke-linecap="round" fill="none"/><path d="M-110 -50 C-90 -10 -60 10 -40 14" stroke="' + BABY + '" stroke-width="17" stroke-linecap="round" fill="none"/>' + circle(-36, 14, 11, BABY, false, 2);   // دراع
  g += circle(0, 0, 70, BABY, false, 2.6) + '<path d="M-40 -50 q20 -16 40 -14 M-20 -60 q14 -10 30 -6" stroke="#c48a6a" stroke-width="2" fill="none"/>';   // راس
  var eyeY = 6;
  if (cry) g += E(28, 30, 10, 12 * cry, "#7a3b33", 1.6) + '<path d="M10 ' + eyeY + ' l14 6 M40 ' + (eyeY - 4) + ' l14 4" stroke="' + INK + '" stroke-width="2.6" stroke-linecap="round"/>';
  else g += '<path d="M10 ' + eyeY + ' q8 6 16 0 M38 ' + (eyeY - 6) + ' q8 6 16 0" stroke="' + INK + '" stroke-width="2.2" fill="none" stroke-linecap="round"/>';
  g += E(-30, 10, 12, 16, BABY, 1.8) + '<path d="M58 14 q8 4 4 12" stroke="' + INK + '" stroke-width="2" fill="none"/>';
  return '<g transform="translate(' + f(hx + dir[0] * mv) + ' ' + f(hy + dir[1] * mv) + ') rotate(' + f(ang - 180 + 180) + ') ">' + '<g transform="rotate(' + f(-ease(out) * 40) + ')">' + g + '</g></g>';
}
// o: open[0..4] لكل طبقة، uOpen (الرحم)، bladder، retract، fluid (0 مليان، 1 اتشفط)، baby (0 جوه، 1 بره، null مفيش)، plac، shrink، sut[0..5]، glowCut
function belly(t, o) {
  o = o || {}; var op_ = o.open || [0, 0, 0, 0, 0], s = paper();
  // الضهر والجسم تحت
  s += '<path d="M' + f(BC[0] - 474) + ' ' + BC[1] + ' A474 474 0 0 1 ' + f(BC[0] + 474) + ' ' + BC[1] + ' L' + f(BC[0] + 474) + ' 1300 L' + f(BC[0] - 474) + ' 1300 Z" fill="' + WOUND + '" stroke="' + INK + '" stroke-width="2.4"/>';
  s += '<path d="M' + f(BC[0] - 360) + ' ' + BC[1] + ' A360 360 0 0 1 ' + f(BC[0] + 360) + ' ' + BC[1] + ' L' + f(BC[0] + 360) + ' 1300 L' + f(BC[0] - 360) + ' 1300 Z" fill="' + CAV + '"/>';
  // العمود الفقري
  for (var v = 0; v < 6; v++) s += R(150 + v * 80, 996, 66, 50, BONE, 2, 12) + R(152 + v * 80 + 60, 1004, 18, 34, "#e8c9a0", 1.4, 5);
  // الأمعاء ورا الرحم
  for (var k = 0; k < 4; k++) s += '<path d="M' + (520 + k * 6) + ' ' + (900 + k * 18) + ' q20 -18 40 0 t40 0" stroke="' + INK + '" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M' + (520 + k * 6) + ' ' + (900 + k * 18) + ' q20 -18 40 0 t40 0" stroke="#f0c9a8" stroke-width="12" fill="none" stroke-linecap="round"/>';
  // عظمة العانة
  s += G(52, 905, 1, shape("M-30 -40 C-10 -54 30 -40 36 -10 C40 20 20 44 -6 40 C-30 36 -44 -20 -30 -40 Z", BONE, true, 2.2), -20);
  // المثانة
  var bp = ease(o.bladder || 0); s += E(118 - bp * 8, 790 + bp * 56, 52 - bp * 4, 36 - bp * 8, BLAD, 2.2) + '<path d="M' + f(92 - bp * 8) + ' ' + f(784 + bp * 56) + ' q24 -10 48 0" stroke="#c9b060" stroke-width="1.6" fill="none"/>';
  // الرحم
  var sh = 1 - 0.22 * ease(o.shrink || 0), rx = URX * sh, ry = URY * sh, ucx = lerp(UC[0], UCUT[0] + rx * 0.98 * ((UC[0] - UCUT[0]) / URX), 0) , ucy = UC[1] + (1 - sh) * 120;
  ucx = UC[0] + (1 - sh) * 40;
  s += E(ucx, ucy, rx, ry, UTW, 2.6) + '<ellipse cx="' + f(ucx) + '" cy="' + f(ucy) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="url(#hatch)"/>';
  var fl = o.fluid || 0;
  s += E(ucx, ucy, rx - UWALL, ry - UWALL, o.baby == null && o.plac == null ? "#c8655d" : lerp(1, 0, fl) > 0.5 ? AMN : "#e9d6d0", 2);
  if (fl > 0 && fl < 1) s += '<ellipse cx="' + f(ucx) + '" cy="' + f(ucy + (ry - UWALL) * fl * 0.6) + '" rx="' + f(rx - UWALL - 4) + '" ry="' + f((ry - UWALL) * (1 - fl)) + '" fill="' + AMN + '" opacity=".9"/>';
  // المشيمة على جدار الرحم من فوق
  if (o.plac != null) {
    var po = ease(o.plac), px = lerp(ucx + 60, UCUT[0] - 120, po), py = lerp(ucy - ry + UWALL + 30, UCUT[1] - 110, po);
    s += G(px, py, 1, E(0, 0, 90, 34, PLAC, 2.4) + '<path d="M-60 -6 q20 10 40 0 t40 0 t40 0" stroke="#5e1d1b" stroke-width="2" fill="none"/>', lerp(0, -50, po));
    s += tube([[px - 10, py + 20], [lerp(ucx - 20, px, 0.4), lerp(ucy + 40, py, 0.3)], [UCUT[0] + 20, UCUT[1]], [UCUT[0] - 40, UCUT[1] - 70], [UCUT[0] - 80, UCUT[1] - 160]], 9, CORD);
  }
  if (o.baby != null) s += babyIn(t, o.baby, o.cry);
  // الشق في الرحم
  var uo = o.uOpen || 0, ta = Math.atan2(UCUT[1] - ucy, UCUT[0] - ucx) * 180 / Math.PI;
  if (o.glowCut) s += G(UCUT[0], UCUT[1], 1, '<ellipse rx="16" ry="46" fill="url(#glowO)" opacity="' + f(o.glowCut) + '"/>' + E(0, 0, 4, 34, "#ff9a4a", 0, ' opacity="' + f(o.glowCut) + '"'), ta);
  if (uo > 0) s += G(UCUT[0], UCUT[1], 1, E(0, 0, 18, 12 + uo * 44, WOUND, 2), ta);
  if (o.usut) for (var z = 0; z < 4; z++) if (z / 4 < o.usut) s += G(UCUT[0], UCUT[1], 1, line(-14, -36 + z * 24, 14, -36 + z * 24, "#3b5f8a", 3), ta);
  // طبقات البطن
  var su = o.sut || [0, 0, 0, 0, 0];
  for (var i = LAY.length - 1; i >= 0; i--) s += layerBand(i, op_[i], su[i]);
  // المبعدات المعدن
  var rt = ease(o.retract || 0);
  if (rt > 0) for (var sd = -1; sd <= 1; sd += 2) {
    var aa = CUTA + sd * (LAY[3][3] * op_[3] / 2 + 0.035), P1 = PA(560, aa + sd * 0.02), P2 = PA(470, aa), P3 = PA(395, aa), P4 = PA(392, aa + sd * 0.07);
    var dd = poly([P1, P2, P3, P4]);
    s += op(rt, '<path d="' + dd + '" stroke="' + INK + '" stroke-width="15" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="' + dd + '" stroke="#c9ced3" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>');
  }
  return s;
}
// كاميرا قطاع البطن: الجرح
var CAMCUT = [170, 640, 1.7];

// ══════════════ أوضة العمليات ══════════════
var TY = 660, HX = 470, HY = 618;
function orLamp(t) { return line(300, -200, 300, 150, INK, 4) + '<ellipse cx="300" cy="200" rx="' + f(240 + Math.sin(t * 2) * 6) + '" ry="80" fill="url(#glowW)" opacity=".8"/>' + shape("M210 190 Q300 120 390 190 Z", "#d9dcd6", true, 2.4) + E(300, 192, 80, 12, "#fff8dc", 2); }
function momLying(t, o) {
  o = o || {}; var br = Math.sin(t * 1.6) * 3, s = "";
  // الملاية والبطن الكبيرة
  s += shape("M70 " + TY + " C80 " + (TY - 40) + " 150 " + (TY - 44) + " 190 " + (TY - 50) + " C210 " + (TY - 150 - br) + " 380 " + (TY - 150 - br) + " 400 " + (TY - 46) + " C420 " + (TY - 40) + " 430 " + (TY - 36) + " 436 " + (TY - 30) + " L436 " + TY + " Z", SHEET, true, 2.4);
  s += '<path d="M200 ' + (TY - 60) + ' C240 ' + (TY - 40) + ' 330 ' + (TY - 44) + ' 390 ' + (TY - 56) + '" stroke="#7f9ba8" stroke-width="1.6" fill="none"/>';
  // الراس بروفايل والوش لفوق، طاقية عمليات
  s += R(430, TY - 34, 26, 26, SKINB, 2, 6) + E(HX, HY, 36, 32, SKINB, 2.4);
  s += '<path d="M' + (HX + 2) + ' ' + (HY - 30) + ' q6 -14 14 -4 q-2 6 -6 8" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2"/>';
  s += '<path d="M' + (HX + 10) + ' ' + (HY - 26) + ' C' + (HX + 50) + ' ' + (HY - 20) + ' ' + (HX + 54) + ' ' + (HY + 30) + ' ' + (HX + 18) + ' ' + (HY + 34) + ' C' + (HX + 26) + ' ' + (HY + 10) + ' ' + (HX + 24) + ' ' + (HY - 6) + ' ' + (HX + 6) + ' ' + (HY - 14) + ' Z" fill="' + CAP + '" stroke="' + INK + '" stroke-width="2"/>';
  var e = o.eyes == null ? 1 : o.eyes, blink = (t % 3.2) < 0.15 ? 0.1 : 1; e *= blink;
  if (e > 0.2) s += E(HX - 14, HY - 18, 6, 4.5 * e, "#fff", 1.4) + '<circle cx="' + (HX - 15) + '" cy="' + (HY - 19) + '" r="2.4" fill="' + INK + '"/>';
  else s += '<path d="M' + (HX - 20) + ' ' + (HY - 18) + ' q6 4 12 0" stroke="' + INK + '" stroke-width="2.2" fill="none"/>';
  s += '<path d="M' + (HX - 22) + ' ' + (HY - 28) + ' q8 -5 15 -1" stroke="' + INK + '" stroke-width="2" fill="none" stroke-linecap="round"/>';
  s += '<path d="M' + (HX - 28) + ' ' + (HY + 4) + ' q4 4 10 2" stroke="' + INK + '" stroke-width="2" fill="none" stroke-linecap="round"/>';
  // الدراع ممدودة على الجنب
  s += '<path d="M430 ' + (TY - 26) + ' C410 ' + (TY - 14) + ' 380 ' + (TY - 12) + ' 350 ' + (TY - 10) + '" stroke="' + INK + '" stroke-width="18" stroke-linecap="round" fill="none"/><path d="M430 ' + (TY - 26) + ' C410 ' + (TY - 14) + ' 380 ' + (TY - 12) + ' 350 ' + (TY - 10) + '" stroke="' + SKINB + '" stroke-width="14" stroke-linecap="round" fill="none"/>';
  // الستارة قدام الوش
  var c = ease(o.curtain || 0);
  if (c > 0) { var h = c * 230; s += line(410, TY - 10, 410, TY - 10 - h - 10, "#7b7f85", 5) + shape("M404 " + (TY - 10) + " L404 " + f(TY - 10 - h) + " Q" + f(330 + Math.sin(t * 2) * 6) + " " + f(TY - 10 - h * 0.6) + " 344 " + (TY - 10) + " Z", GREEN, true, 2.4); }
  return s;
}
function orTable() { return R(60, TY, 450, 18, STEEL, 2.4, 4) + '<rect x="60" y="' + TY + '" width="450" height="18" fill="url(#hatch)"/>' + R(265, TY + 18, 40, 150, "#8e9298", 2.2) + R(195, TY + 168, 180, 16, "#7b7f85", 2.2, 4); }
// كمامة الدكتور على بقه ومناخيره (تحت النضارة)
var MASKD = '<path d="M-28 -48 L-30 -40 M30 -48 L30 -40" stroke="#9fb8bb" stroke-width="2"/>' + '<path d="M-26 -44 Q1 -50 28 -44 L25 -24 Q1 -12 -23 -24 Z" fill="#cfe3e6" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/>' + '<path d="M-22 -38 Q1 -42 24 -38 M-21 -31 Q1 -34 23 -31" stroke="#9fb8bb" stroke-width="1.6" fill="none"/>';
function orRoom(t, o) {
  o = o || {}; var s = paper() + '<rect x="-600" y="' + (TY + 184) + '" width="1840" height="600" fill="#ddd2ba"/>' + line(-600, TY + 184, 1240, TY + 184, INK, 2.4) + orLamp(t);
  s += monitor(90, 400, 1, t, { hr: 88 });
  if (o.sign !== false) { var on = Math.sin(t * 4) > 0; s += R(470, 250, 150, 56, on ? "#d23b2e" : "#8a2a22", 2.4, 8) + T("عمليات", 545, 288, 28, on ? "#fff" : "#e8b0a8", 900) + (on ? '<ellipse cx="545" cy="278" rx="110" ry="50" fill="url(#glowO)" opacity=".5"/>' : ""); }
  if (o.doc !== false) s += fikri(250, 470, 1.05, t, { col: SCRUB, hand: o.hand == null ? 0.6 : o.hand, hx: 60, hy: 100, extra: MASKD });
  s += orTable() + momLying(t, o);
  return s;
}

// ══════════════ الضهر والبنج ══════════════
function spineSec(t, o) {
  o = o || {}; var s = paper();
  s += shape("M300 -100 C340 200 380 500 360 1200 L900 1200 L900 -100 Z", SKINB, false, 2.6);   // الضهر (الجلد) من الجنب
  s += shape("M330 -100 C370 200 410 500 390 1200 L900 1200 L900 -100 Z", "#f6d7be", false, 0);
  s += '<path d="M330 -100 C370 200 410 500 390 1200" stroke="' + SKINS + '" stroke-width="2" fill="none"/>';
  // القناة (السائل الشوكي)
  s += R(214, -100, 46, 1300, "#cfe3f0", 2.4, 0);
  var dr = ease(o.drug || 0);
  if (dr > 0) s += '<rect x="216" y="' + f(560 - 300 * dr) + '" width="42" height="' + f(600 * dr) + '" fill="#7fb0d0" opacity=".8"/>' + dots(t, 218, 560 - 300 * dr, 38, 600 * dr, 10, "#46698a", 0.4);
  s += line(237, -100, 237, 1200, "#e8c46a", 4, ' opacity=".8"');   // العصب
  // الفقرات
  for (var i = 0; i < 6; i++) { var y = 40 + i * 175; s += R(60, y, 150, 140, BONE, 2.6, 22) + '<rect x="60" y="' + y + '" width="150" height="140" fill="url(#hatch)" rx="22"/>' + R(262, y + 20, 90, 100, BONE, 2.4, 18) + R(64, y + 140, 142, 35, "#9fbfd0", 2, 8); }
  // الإبرة داخلة بين فقرتين
  var nd = ease(o.needle || 0), tip = lerp(470, 240, nd);
  s += R(tip, 554, 560, 8, "#c9ced3", 1.8, 2) + shape("M" + f(tip) + " 554 L" + f(tip - 18) + " 558 L" + f(tip) + " 562 Z", "#c9ced3", false, 1.4) + R(tip + 330, 540, 70, 36, "#e9eef0", 2, 6);
  return s;
}

// ══════════════ لقطات تانية ══════════════
function bellyFront(t, o) {
  o = o || {}; var s = dark("#2a2622") + paper();
  s += shape("M80 220 C60 500 70 820 120 1000 L520 1000 C570 820 580 500 560 220 Z", SKINB, false, 2.6);
  s += '<ellipse cx="320" cy="560" rx="230" ry="300" fill="#f6d3b6" opacity=".7"/>' + E(320, 520, 10, 14, "#d99a80", 2);   // السرة
  s += '<path d="M150 900 Q320 980 490 900" stroke="' + SKINS + '" stroke-width="3" fill="none"/>';
  // عظمة العانة باينة خفيف
  s += op(0.5 * (o.bone || 0), '<path d="M190 950 Q320 1010 450 950" stroke="' + GREY + '" stroke-width="10" stroke-dasharray="4 8" fill="none" stroke-linecap="round"/>');
  var p = clamp(o.draw || 0); s += '<path d="M220 880 Q320 905 420 880" stroke="' + ORANGE + '" stroke-width="4" stroke-dasharray="10 9" fill="none" pathLength="100" style="stroke-dashoffset:0" opacity="' + f(p > 0 ? 1 : 0) + '" />';
  if (p > 0) s += '<rect x="' + f(lerp(420, 220, p)) + '" y="860" width="' + f(220 * p) + '" height="60" fill="none"/>';
  return s;
}


// ══════════════ نسخة «رسم طبي ملوّن ناعم» (تجربة للمشاهد ٠–٣) ══════════════
var SOFT = false;
function shotSk(l, c, d) { if (!SOFT) shot(l, c, d); }
function shotSo(l, c, d) { if (SOFT) shot(l, c, d); }
function softDefs() {
  var g = function (id, a, b, x2, y2) { return '<linearGradient id="' + id + '" x1="0" y1="0" x2="' + (x2 || 0) + '" y2="' + (y2 == null ? 1 : y2) + '"><stop offset="0" stop-color="' + a + '"/><stop offset="1" stop-color="' + b + '"/></linearGradient>'; };
  return '<defs>' + g("sSkin", "#f7d6bf", "#d89c80") + g("sSkinH", "#fbe3d2", "#e2ab8f", 1, 0) + g("sScrub", "#68b8aa", "#2c7268") + g("sScrubL", "#8fd0c4", "#4f9a8e") + g("sDrape", "#9cc2df", "#47759c") + g("sBone", "#fcf3e0", "#d7bf95", 1, 0) + g("sSteel", "#f2f5f7", "#7f8a94", 0, 1) + g("sDisc", "#c3dbe6", "#7ea4ba") + g("sFluid", "#a9dcf5", "#4b8fc0", 1, 0) + g("sHair", "#5a3a28", "#2a1a12") + g("sCone", "rgba(255,243,207,.42)", "rgba(255,243,207,0)") + g("sTable", "#5d6770", "#2c3238") +
    '<radialGradient id="sBg" cx=".5" cy=".35" r=".8"><stop offset="0" stop-color="#26333c"/><stop offset="1" stop-color="#0e1317"/></radialGradient>' +
    '<radialGradient id="sNumb" cx=".5" cy=".5" r=".6"><stop offset="0" stop-color="#7fc4ff" stop-opacity=".75"/><stop offset="1" stop-color="#3f7fc0" stop-opacity=".45"/></radialGradient>' +
    '<radialGradient id="sGlow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff2cc" stop-opacity=".55"/><stop offset="1" stop-color="#fff2cc" stop-opacity="0"/></radialGradient>' +
    '<radialGradient id="sVig" cx=".5" cy=".5" r=".7"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient></defs>';
}
function sp(d, fill, ex) { return '<path d="' + d + '" fill="' + fill + '"' + (ex || "") + '/>'; }
function se(cx, cy, rx, ry, fill, ex) { return '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="' + fill + '"' + (ex || "") + '/>'; }
function shade(cx, cy, rx, ry, o) { return se(cx, cy, rx, ry, "#000", ' opacity="' + (o || 0.22) + '" filter="url(#soft)"'); }
function hilite(cx, cy, rx, ry, o) { return se(cx, cy, rx, ry, "#fff", ' opacity="' + (o || 0.3) + '" filter="url(#soft2)"'); }
function softBg() { return softDefs() + '<rect x="-600" y="-600" width="1840" height="2000" fill="url(#sBg)"/>'; }
function softTag(text, x, y, k, col, sz) { k = pop(k); if (k <= 0) return ""; sz = sz || 28; var w = text.length * sz * 0.62 + 40; return G(x, y, k, '<rect x="' + f(-w / 2) + '" y="' + f(-sz * 0.95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="' + f(sz * 0.9) + '" fill="#0d1215" opacity=".78"/>' + T(text, 0, sz * 0.36, sz, col || "#fff", 800)); }
function softLabel(px, py, lx, ly, text, col, k, sz) { if (k <= 0) return ""; return op(k, '<circle cx="' + f(px) + '" cy="' + f(py) + '" r="5" fill="#fff"/><path d="M' + f(px) + ' ' + f(py) + ' L' + f(lx) + ' ' + f(ly) + '" stroke="#fff" stroke-width="2" opacity=".8"/>' + softTag(text, lx, ly - 14, 1, col, (sz || 24) * 0.85)); }
// جرّاح بالسكراب والماسك (نص فوقاني)، fl = -1 بيبص شمال
function surgeonS(x, y, s, t, fl) {
  var b = Math.sin(t * 1.8 + x) * 2, g = "";
  g += sp("M-95 260 C-100 120 -80 40 -30 20 L30 20 C80 40 100 120 95 260 Z", "url(#sScrub)") + shade(40, 140, 40, 90, 0.18) + sp("M-18 20 L0 52 L18 20 Z", "#245f57");
  g += sp("M-70 70 C-110 140 -70 230 -10 250", "none", ' stroke="url(#sScrub)" stroke-width="34" stroke-linecap="round"') + se(-6, 252, 20, 15, "#e9f2ef");
  g += sp("M-14 -8 L14 -8 L16 24 L-16 24 Z", "url(#sSkin)");
  g += se(0, -48, 38, 46, "url(#sSkinH)") + shade(14, -40, 18, 30, 0.15);
  g += sp("M-40 -56 C-42 -100 42 -100 40 -56 C30 -70 -30 -70 -40 -56 Z", "url(#sScrubL)");
  g += sp("M-34 -36 C-20 -40 20 -40 34 -36 L30 -6 C10 4 -10 4 -30 -6 Z", "#d6ecea") + '<path d="M-30 -24 q30 6 60 0 M-30 -14 q30 6 60 0" stroke="#a9cbc7" stroke-width="1.6" fill="none"/>';
  g += se(-14, -54, 4.5, 3.4, "#2a1a12") + se(14, -54, 4.5, 3.4, "#2a1a12") + '<path d="M-22 -64 q8 -4 15 0 M7 -64 q8 -4 15 0" stroke="#6b4a36" stroke-width="2.4" fill="none" stroke-linecap="round"/>';
  return '<g transform="translate(' + f(x) + ' ' + f(y + b) + ') scale(' + f(s * (fl || 1)) + ' ' + f(s) + ')">' + g + '</g>';
}
var SHX = 520, SHY = 650;
function momSoft(t, o) {
  o = o || {}; var br = Math.sin(t * 1.6) * 3, s = "";
  // الدرابية والبطن
  var d = "M40 720 C60 690 120 680 170 676 C190 560 360 552 390 668 C420 672 470 676 500 690 L500 730 L40 730 Z";
  s += sp(d, "url(#sDrape)") + hilite(280, 610 - br, 70, 30, 0.35) + shade(300, 720, 240, 18, 0.3);
  s += '<path d="M190 660 C240 690 330 690 380 668" stroke="#3d6688" stroke-width="2" fill="none" opacity=".6"/>';
  // الراس بروفايل والوش لفوق
  s += sp("M488 700 L512 690 L520 724 L496 728 Z", "url(#sSkin)");
  s += se(SHX, SHY, 40, 36, "url(#sSkinH)") + shade(SHX + 14, SHY + 12, 22, 18, 0.18);
  s += sp("M" + (SHX - 6) + " " + (SHY - 34) + " q8 -16 16 -4 q-2 6 -8 8 Z", "#e7b394");
  s += sp("M" + (SHX + 8) + " " + (SHY - 30) + " C" + (SHX + 56) + " " + (SHY - 24) + " " + (SHX + 60) + " " + (SHY + 34) + " " + (SHX + 18) + " " + (SHY + 38) + " C" + (SHX + 28) + " " + (SHY + 12) + " " + (SHX + 24) + " " + (SHY - 8) + " " + (SHX + 4) + " " + (SHY - 16) + " Z", "url(#sScrubL)");
  var e = (o.eyes == null ? 1 : o.eyes) * ((t % 3.2) < 0.15 ? 0.1 : 1);
  if (e > 0.2) s += se(SHX - 16, SHY - 20, 7, 5 * e, "#fff") + se(SHX - 17, SHY - 21, 3, 3 * e, "#3a2418");
  else s += '<path d="M' + (SHX - 23) + ' ' + (SHY - 20) + ' q7 4 14 0" stroke="#5a3a28" stroke-width="2.2" fill="none"/>';
  s += '<path d="M' + (SHX - 25) + ' ' + (SHY - 31) + ' q9 -5 17 -1" stroke="#5a3a28" stroke-width="2.6" fill="none" stroke-linecap="round"/>' + '<path d="M' + (SHX - 32) + ' ' + (SHY + 4) + ' q5 5 12 2" stroke="#b56a5a" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
  // الترابيزة
  s += sp("M30 730 L520 730 L520 750 L30 750 Z", "url(#sSteel)") + sp("M250 750 L300 750 L300 900 L250 900 Z", "url(#sTable)") + sp("M180 900 L370 900 L370 916 L180 916 Z", "url(#sTable)");
  return s;
}
function orSoft(t, o) {
  o = o || {}; var s = softBg();
  s += sp("M250 60 L390 60 L640 980 L0 980 Z", "url(#sCone)") + se(320, 70, 120, 26, "url(#sGlow)") + se(320, 66, 80, 16, "#fff6dc") + sp("M240 66 Q320 0 400 66 Z", "url(#sSteel)");
  // شاشة المراقبة بتنوّر أخضر
  var ecgP = ""; for (var i = 0; i <= 40; i++) { var k = (i / 40 + t * 0.9) % 1, yy = 0; if (k > .4 && k < .44) yy = -(k - .4) * 700; else if (k >= .44 && k < .48) yy = -28 + (k - .44) * 1000; ecgP += (i ? "L" : "M") + f(-70 + i * 3.5) + " " + f(yy); }
  s += G(80, 420, 1, '<rect x="-90" y="-60" width="180" height="120" rx="10" fill="#0b1416"/><ellipse rx="110" ry="80" fill="#7ee08a" opacity=".08" filter="url(#soft)"/><path d="' + ecgP + '" stroke="#7ee08a" stroke-width="3" fill="none"/>' + T(ar(88), 56, -28, 24, "#7ee08a", 900) + T("HR", -60, -36, 14, "#7ee08a", 900));
  var on = Math.sin(t * 4) > 0; s += G(545, 240, 1, (on ? se(0, 0, 110, 50, "#ff5a4a", ' opacity=".25" filter="url(#soft)"') : "") + '<rect x="-70" y="-26" width="140" height="52" rx="10" fill="' + (on ? "#c8322a" : "#5a1e1a") + '"/>' + T("عمليات", 0, 11, 26, on ? "#fff" : "#c99a94", 900));
  s += surgeonS(200, 520, 1, t, 1) + surgeonS(430, 500, 0.95, t, -1);
  s += momSoft(t, o);
  s += '<rect x="-600" y="-600" width="1840" height="2000" fill="url(#sVig)"/>';
  return s;
}
function spineSoft(t, o) {
  o = o || {}; var s = softBg();
  s += sp("M300 -100 C340 200 380 500 360 1200 L900 1200 L900 -100 Z", "url(#sSkinH)") + sp("M300 -100 C340 200 380 500 360 1200 L330 1200 C350 500 310 200 270 -100 Z", "#c9846a", ' opacity=".6"');
  s += sp("M214 -100 L260 -100 L260 1200 L214 1200 Z", "url(#sFluid)", ' opacity=".85"');
  var dr = ease(o.drug || 0); if (dr > 0) s += se(237, 560, 40, 300 * dr, "#7fc4ff", ' opacity=".65" filter="url(#soft2)"') + dots(t, 220, 560 - 280 * dr, 34, 560 * dr, 10, "#dff3ff", 0.4).replace(/stroke="[^"]*"/g, 'stroke="none"');
  s += '<path d="M237 -100 V1200" stroke="#f2d27a" stroke-width="5" opacity=".85"/>';
  for (var i = 0; i < 6; i++) { var y = 40 + i * 175; s += sp("M82 " + y + " h106 a22 22 0 0 1 22 22 v96 a22 22 0 0 1 -22 22 h-106 a22 22 0 0 1 -22 -22 v-96 a22 22 0 0 1 22 -22 Z", "url(#sBone)") + hilite(110, y + 40, 30, 20, 0.35) + shade(180, y + 110, 30, 20, 0.2) + se(307, y + 70, 46, 50, "url(#sBone)") + sp("M66 " + (y + 142) + " h138 a6 6 0 0 1 6 6 v24 a6 6 0 0 1 -6 6 h-138 a6 6 0 0 1 -6 -6 v-24 a6 6 0 0 1 6 -6 Z", "url(#sDisc)"); }
  var nd = ease(o.needle || 0), tip = lerp(470, 240, nd);
  s += sp("M" + f(tip) + " 556 L" + f(tip + 560) + " 554 L" + f(tip + 560) + " 562 L" + f(tip) + " 560 Z", "url(#sSteel)") + sp("M" + f(tip + 330) + " 538 h70 a6 6 0 0 1 6 6 v24 a6 6 0 0 1 -6 6 h-70 Z", "#e6eef2");
  return s + '<rect x="-600" y="-600" width="1840" height="2000" fill="url(#sVig)"/>';
}
function bodySoft(x, y, sc, t, k) {
  var id = "sb" + (++CLIPN), d = softBg() + se(x, y, 330, 460, "url(#sGlow)");
  var g = sp(BODY_D, "url(#sSkinH)") + se(0, -300, 44, 50, "url(#sSkinH)") + sp("M-17 -260 L17 -260 L19 -206 L-19 -206 Z", "url(#sSkin)");
  g += se(0, -356, 20, 16, "url(#sHair)") + sp("M-47 -292 C-54 -362 54 -362 47 -292 C42 -320 22 -334 0 -334 C-22 -334 -42 -320 -47 -292 Z", "url(#sHair)");
  g += se(-16, -296, 6, 4.5, "#fff") + se(16, -296, 6, 4.5, "#fff") + se(-16, -296, 3, 3, "#3a2418") + se(16, -296, 3, 3, "#3a2418") + '<path d="M-8 -268 q8 5 16 0" stroke="#b56a5a" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
  g += se(130, 84, 14, 22, "url(#sSkin)") + se(-130, 84, 14, 22, "url(#sSkin)") + se(52, 340, 22, 12, "url(#sSkin)") + se(-52, 340, 22, 12, "url(#sSkin)");
  g += shade(60, 0, 40, 200, 0.14) + hilite(-50, -120, 30, 80, 0.22);
  g += op(0.35, organs().replace(/stroke="#2a2622"/g, 'stroke="none"'));
  g += '<clipPath id="' + id + '"><path d="' + BODY_D + '"/></clipPath><g clip-path="url(#' + id + ')"><rect x="-200" y="-190" width="400" height="' + f(560 * k) + '" fill="url(#sNumb)"/></g>';
  return d + G(x, y, sc, g) + '<rect x="-600" y="-600" width="1840" height="2000" fill="url(#sVig)"/>';
}
shotSo(0, camMove([320, 520, 0.95], [330, 560, 1.08]), function (u, d, t) { return orSoft(t, {}) + softTag("الولادة القيصرية", 320, 200, (u - 0.6) / 0.4, "#ffb469", 30); });
shotSo(1, camMove([505, 650, 1.9], [520, 650, 2.05]), function (u, d, t) { return orSoft(t, {}) + softTag("صاحية", 590, 560, (u - 0.2) / 0.3, "#9fe0a8", 24) + softTag("؟", 455, 600, (u - 0.6) / 0.3, "#ffb469", 30); });
shotSo(2, camMove([300, 560, 1.0], [270, 560, 1.15]), function (u, d, t) {
  var s = spineSoft(t, { needle: (u - 0.4) / 1.4, drug: (u - 2.2) / 1.5 });
  s += softLabel(135, 250, 120, 150, "الفقرات", "#f3e3c0", ease((u - 0.3) / 0.6), 26) + softTag("بنج نصفي", 470, 380, (u - 1.0) / 0.4, "#ffb469", 30) + softLabel(236, 700, 470, 780, "الحبل الشوكي", "#a9dcf5", ease((u - 2.4) / 0.6), 24);
  return s;
});
shotSo(3, camMove([320, 560, 1.05], [320, 520, 1.12]), function (u, d, t) {
  var k = ease((u - 0.4) / 2.2), s = bodySoft(320, 600, 1.15, t, k);
  for (var i = 0; i < 3; i++) { var p = (t * 0.7 + i / 3) % 1; s += '<path d="M' + f(390 + p * 50) + ' 230 q14 30 0 60" stroke="#a9dcf5" stroke-width="3" fill="none" opacity="' + f((1 - p) * ease((u - 3) / 0.5)) + '"/>'; }
  return s + softTag("مخدّر", 520, 700, (u - 1.4) / 0.4, "#a9dcf5", 28) + softTag("صاحية", 140, 230, (u - 3.0) / 0.4, "#9fe0a8", 26);
});

// ══════════════ المشاهد ══════════════
// 0: أوضة العمليات: النور، والدكتور، والأم
shotSk(0, camMove([320, 500, 0.95], [340, 540, 1.1]), function (u, d, t) {
  return orRoom(t, {}) + tag("الولادة القيصرية", 320, 120, (u - 0.6) / 0.4, ORANGE, 30);
});
// 1: وش الأم: صاحية، ومش حاسة بوجع
shotSk(1, camMove([440, 600, 1.6], [450, 600, 1.75]), function (u, d, t) {
  var s = orRoom(t, { sign: false });
  s += tag("صاحية", 520, 470, (u - 0.2) / 0.3, OLIVE, 26) + qMark(360, 470, (u - 0.6) / 0.3, t, 0.6);
  return s;
});
// 2: بنج نصفي: الإبرة بين الفقرات
shotSk(2, camMove([300, 560, 1.0], [270, 560, 1.15]), function (u, d, t) {
  var s = spineSec(t, { needle: (u - 0.4) / 1.4, drug: (u - 2.2) / 1.5 });
  s += label(135, 250, 120, 150, "الفقرات", OLIVE, ease((u - 0.3) / 0.6), 26);
  s += tag("بنج نصفي", 470, 380, (u - 1.0) / 0.4, ORANGE, 30);
  s += label(236, 700, 470, 780, "الحبل الشوكي", BLUE, ease((u - 2.4) / 0.6), 24);
  return s;
});
// 3: البنج بيقفل الإحساس من الصدر لتحت، والأم صاحية وسامعة
shotSk(3, camMove([320, 560, 1.05], [320, 520, 1.12]), function (u, d, t) {
  var k = ease((u - 0.4) / 2.2), clipId = "nb" + (++CLIPN);
  var inner = '<clipPath id="' + clipId + '"><path d="' + BODY_D + '"/></clipPath><g clip-path="url(#' + clipId + ')"><rect x="-200" y="-190" width="400" height="' + f(560 * k) + '" fill="#7fb0d0" opacity=".55"/></g>';
  inner += line(-150, -190, 150, -190, BLUE, 3, ' stroke-dasharray="8 6" opacity="' + f(k > 0 ? 1 : 0) + '"');
  var s = paper() + body(320, 600, 1.15, inner);
  for (var i = 0; i < 3; i++) { var p = (t * 0.7 + i / 3) % 1; s += '<path d="M' + f(420 + p * 50) + ' ' + f(230 - 30) + ' q14 30 0 60" stroke="' + BLUE + '" stroke-width="3" fill="none" opacity="' + f((1 - p) * ease((u - 3) / 0.5)) + '"/>'; }
  s += tag("مخدّر", 520, 700, (u - 1.4) / 0.4, BLUE, 28) + tag("صاحية", 140, 230, (u - 3.0) / 0.4, OLIVE, 26);
  return s;
});
// 4: قسطرة للمثانة، والمثانة بتفضى
shot(4, camMove([360, 700, 1.4], [380, 720, 1.5]), function (u, d, t) {
  var lv = 1 - ease((u - 0.8) / 2.4), inner = E(0, 78, 26 * (0.6 + 0.4 * lv), 20 * (0.6 + 0.4 * lv), BLAD, 2);
  var P = [[0, 96], [0, 130], [20, 170], [150, 190], [190, 240]];
  inner += '<path d="' + poly(P) + '" stroke="' + INK + '" stroke-width="7" fill="none"/><path d="' + poly(P) + '" stroke="#f0e7b8" stroke-width="4" fill="none"/>' + flow(P, t, 4, BLAD, 0.5, 3.2);
  inner += R(160, 240, 70, 90, "#eef3f2", 2.2, 10) + '<rect x="162" y="' + f(328 - 80 * (1 - lv)) + '" width="66" height="' + f(80 * (1 - lv)) + '" fill="' + BLAD + '" opacity=".9"/>';
  var s = paper() + body(320, 600, 1.15, inner);
  s += label(320, 690, 290, 520, "المثانة", OLIVE, ease((u - 0.2) / 0.6), 24) + tag("قسطرة", 440, 800, (u - 0.8) / 0.4, BLUE, 26);
  return s;
});
// 5: الستارة قدام الوش
shot(5, camMove([360, 540, 1.3], [380, 540, 1.4]), function (u, d, t) {
  return orRoom(t, { sign: false, curtain: (u - 0.2) / 1.0 }) + tag("ستارة", 330, 330, (u - 0.8) / 0.4, GREEN, 28);
});
// 6: الجرح بالعرض تحت البطن، ١٥ سم، فوق العانة
shot(6, camMove([320, 640, 1.0], [320, 760, 1.25]), function (u, d, t) {
  var p = ease((u - 0.4) / 1.6), s = paper();
  s += shape("M80 220 C60 500 70 820 120 1040 L520 1040 C570 820 580 500 560 220 Z", SKINB, false, 2.6) + '<ellipse cx="320" cy="560" rx="230" ry="300" fill="#f6d3b6" opacity=".7"/>' + E(320, 520, 10, 14, "#d99a80", 2);
  s += op(ease((u - 3.0) / 0.5), '<path d="M190 960 Q320 1010 450 960" stroke="' + GREY + '" stroke-width="10" stroke-dasharray="4 9" fill="none" stroke-linecap="round"/>') + label(320, 985, 500, 1010, "العانة", GREY, ease((u - 3.0) / 0.6), 22);
  var x2 = lerp(420, 220, p); s += '<path d="M420 880 Q' + f((420 + x2) / 2) + ' ' + f(880 + 22 * p) + ' ' + f(x2) + ' 880" stroke="' + ORANGE + '" stroke-width="5" fill="none" stroke-linecap="round"/>';
  if (p > 0 && p < 1) s += scalpel(x2, 880, 1, 35);
  // المسطرة
  var rk = ease((u - 1.8) / 0.5); if (rk > 0) { var g = R(-100, -16, 200, 32, "#f4e7b8", 2, 3); for (var i = 0; i <= 15; i++) g += line(-100 + i * 13.3, -16, -100 + i * 13.3, i % 5 ? -6 : 0, INK, 1.4); s += op(rk, G(320, 830, 1, g)); }
  s += nb("١٥ سم", 320, 770, (u - 2.0) / 0.4, 20);
  return s;
});
// 7: الجلد وبعده الدهون
shot(7, camMove([300, 700, 1.0], [220, 680, 1.45]), function (u, d, t) {
  var s = belly(t, { open: [ease((u - 0.6) / 0.6), ease((u - 1.4) / 0.6), 0, 0, 0], baby: 0 });
  var a = PA(462, CUTA + 0.2), b = PA(432, CUTA + 0.22);
  s += label(a[0], a[1], 60, 480, "الجلد", ORANGE, ease((u - 0.5) / 0.5), 24) + label(b[0], b[1], 290, 500, "الدهون", "#b07a10", ease((u - 1.4) / 0.5), 24);
  var sc = PA(472 - 30 * ease((u - 0.3) / 0.3), CUTA); if (u < 2.2) s += scalpel(sc[0], sc[1], 0.9, -28);
  return s;
});
// 8: اللفافة بتتفتح
shot(8, camMove([220, 680, 1.45], [210, 680, 1.55]), function (u, d, t) {
  var s = belly(t, { open: [1, 1, ease((u - 0.8) / 0.8), 0, 0], baby: 0 });
  var a = PA(407, CUTA + 0.18); s += label(a[0], a[1], 300, 470, "اللفافة", GREY, ease((u - 0.3) / 0.5), 24);
  return s;
});
// 9: العضلات مابتتقطعش: بتتبعد يمين وشمال
shot(9, camMove([210, 680, 1.5], [210, 690, 1.4]), function (u, d, t) {
  var sp = ease((u - 0.8) / 1.4), s = belly(t, { open: [1, 1, 1, sp, 0], baby: 0, retract: (u - 2.6) / 0.5 });
  var gL = PA(390, CUTA + 0.03 + sp * 0.06), gR = PA(390, CUTA - 0.03 - sp * 0.06);
  if (u < 3.0) s += glove(gL[0] - 10, gL[1] - 110, 0.62, 20) + glove(gR[0] + 10, gR[1] - 110, 0.62, -20);
  var a = PA(384, CUTA - 0.25); s += label(a[0], a[1], 250, 470, "العضلات", MUS, ease((u - 0.2) / 0.5), 24);
  s += op(ease((u - 0.4) / 0.3) * (1 - ease((u - 1.4) / 0.3)), G(250, 430, 1, '<path d="M-20 -30 L20 30 M-20 30 L20 -30" stroke="#9aa0a6" stroke-width="8" stroke-linecap="round"/>' + circle(-26, -36, 10, "none", false, 3) + circle(-26, 36, 10, "none", false, 3)) + crossMark(250, 430, 0.5, 1));
  s += tag("مابتتقطعش", 100, 400, (u - 1.2) / 0.4, ORANGE, 24);
  return s;
});
// 10: البريتون بيتفتح
shot(10, camMove([210, 690, 1.4], [220, 700, 1.35]), function (u, d, t) {
  var s = belly(t, { open: [1, 1, 1, 1, ease((u - 0.6) / 0.8)], retract: 1, baby: 0 });
  var a = PA(363, CUTA - 0.2); s += label(a[0], a[1], 270, 500, "البريتون", BLUE, ease((u - 0.3) / 0.5), 24);
  return s;
});
// 11: المثانة بتتزق لتحت
shot(11, camMove([220, 700, 1.35], [200, 760, 1.45]), function (u, d, t) {
  var bp = ease((u - 0.5) / 1.2), s = belly(t, { open: [1, 1, 1, 1, 1], retract: 1, baby: 0, bladder: bp });
  s += label(118, 790 + bp * 56, 190, 970, "المثانة", "#b07a10", ease((u - 0.2) / 0.5), 24) + arrow(180, 780, 170, 860, ORANGE, 5, ease((u - 0.5) / 0.6));
  return s;
});
// 12: الرحم بيتفتح بالعرض في الجزء اللي تحت
shot(12, camMove([220, 740, 1.4], [260, 720, 1.3]), function (u, d, t) {
  var s = belly(t, { open: [1, 1, 1, 1, 1], retract: 1, baby: 0, bladder: 1, glowCut: clamp(u / 0.4) * (1 - ease((u - 2.0) / 0.4)), uOpen: ease((u - 2.0) / 0.8) });
  s += label(UC[0] + 150, UC[1] - 150, 400, 470, "الرحم", UTW, ease((u - 0.2) / 0.5), 26);
  return s;
});
// 13: المية بتتشفط، وإيد الدكتور تحت راس البيبي
shot(13, camMove([260, 720, 1.3], [270, 710, 1.25]), function (u, d, t) {
  var fl = ease((u - 0.2) / 1.6), s = belly(t, { open: [1, 1, 1, 1, 1], retract: 1, baby: 0, bladder: 1, uOpen: 1, fluid: fl });
  var P = [[UCUT[0] + 20, UCUT[1] + 30], [UCUT[0] - 60, UCUT[1] - 80], [UCUT[0] - 120, UCUT[1] - 260]];
  if (u < 2.2) s += tube(P, 8, "#eef3f2") + flow(P, t, 6, AMN, 0.8, 4);
  s += op(ease((u - 1.8) / 0.5), glove(UCUT[0] + 40, UCUT[1] - 40, 0.7, -40));
  s += tag("شفط", 120, 420, (u - 0.3) / 0.4, BLUE, 24);
  return s;
});
// 14: المساعد بيضغط من فوق، والبيبي بيطلع
shot(14, camMove([290, 690, 1.15], [300, 640, 1.0]), function (u, d, t) {
  var out = ease((u - 0.9) / 2.0), s = belly(t, { open: [1, 1, 1, 1, 1], retract: 1, baby: out, bladder: 1, uOpen: 1, fluid: 1 });
  var push = Math.sin(t * 5) * 6 * (u > 0.3 ? 1 : 0);
  s += glove(470, 470 + push, 0.8, 0) + arrows(t, 420, 500, 300, 640, 3, ORANGE, 30);
  s += tag("بيزق", 400, 380, (u - 0.4) / 0.4, ORANGE, 24);
  return s;
});
// 15: ساعة من ٠ لعشر دقايق، وبعدها صرخة البيبي
function clockC(x, y, r, frac, t, col) { var a = frac * 6.283 - 1.5708, s = circle(x, y, r, "#f8f2e4", false, 3); for (var i = 0; i < 12; i++) { var b = i / 12 * 6.283; s += line(x + Math.cos(b) * r * 0.82, y + Math.sin(b) * r * 0.82, x + Math.cos(b) * r * 0.92, y + Math.sin(b) * r * 0.92, INK, 3); } s += '<path d="M' + x + ' ' + y + ' L' + f(x) + ' ' + f(y - r * 0.9) + ' A' + f(r * 0.9) + ' ' + f(r * 0.9) + ' 0 ' + (frac > 0.5 ? 1 : 0) + ' 1 ' + f(x + Math.cos(a) * r * 0.9) + ' ' + f(y + Math.sin(a) * r * 0.9) + ' Z" fill="' + (col || ORANGE) + '" opacity=".35"/>'; return s + line(x, y, x + Math.cos(a) * r * 0.8, y + Math.sin(a) * r * 0.8, INK, 5) + circle(x, y, 8, INK, false, 0); }
function babyHeld(x, y, s, t, cry) {
  var g = E(0, 40, 70, 56, BABY, 2.4) + '<path d="M-50 70 q-20 40 -40 46 M50 70 q20 40 40 46" stroke="' + INK + '" stroke-width="20" stroke-linecap="round" fill="none"/><path d="M-50 70 q-20 40 -40 46 M50 70 q20 40 40 46" stroke="' + BABY + '" stroke-width="15" stroke-linecap="round" fill="none"/>';
  g += '<path d="M-56 10 q-40 -10 -50 -40 M56 10 q40 -10 50 -40" stroke="' + INK + '" stroke-width="18" stroke-linecap="round" fill="none"/><path d="M-56 10 q-40 -10 -50 -40 M56 10 q40 -10 50 -40" stroke="' + BABY + '" stroke-width="13" stroke-linecap="round" fill="none"/>' + circle(-106, -32, 10, BABY, false, 2) + circle(106, -32, 10, BABY, false, 2);
  g += circle(0, -50, 56, BABY, false, 2.6) + '<path d="M-22 -60 l14 6 M22 -60 l-14 6" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>' + E(0, -28, 12, 14 * (0.7 + 0.3 * Math.abs(Math.sin(t * 8))) * (cry || 1), "#7a3b33", 2);
  g += glove(-60, 150, 0.55, 150, GLOVE) + glove(60, 150, 0.55, -150, GLOVE);
  return G(x, y, s, g);
}
shot(15, camMove([320, 560, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var p = ease((u - 0.3) / 2.6), s = paper() + clockC(320, 420, 150, p * 10 / 60, t);
  s += nb(ar(Math.round(p * 5 + (p > 0.6 ? (p - 0.6) * 12.5 : 0))) + "–" + ar(Math.round(p * 10)) + " دقايق", 320, 640, (u - 0.3) / 0.4, 22);
  var b = ease((u - 3.0) / 0.4);
  if (b > 0) { s += op(b, R(-400, -300, 1440, 1600, "#f3ead6", 0, 0) + '<ellipse cx="320" cy="520" rx="300" ry="380" fill="url(#glowW)"/>' + babyHeld(320, 560 - 20 * (1 - b), 1.3, t, 1)); for (var i = 0; i < 3; i++) { var q = (t * 1.2 + i / 3) % 1; s += op(b * (1 - q), '<path d="M' + f(400 + q * 60) + ' ' + f(420 - q * 30) + ' q20 30 0 60 M' + f(240 - q * 60) + ' ' + f(420 - q * 30) + ' q-20 30 0 60" stroke="' + ORANGE + '" stroke-width="4" fill="none"/>'); } }
  return s;
});
// 16: مفيش وجع بس شد وضغط، زي حد بيدوّر في شنطة
shot(16, camMove([380, 520, 1.3], [400, 520, 1.4]), function (u, d, t) {
  var s = orRoom(t, { sign: false, curtain: 1, hand: 0.5 + 0.5 * Math.sin(t * 3) });
  s += tag("شد", 260, 400, (u - 1.0) / 0.3, ORANGE, 26) + tag("ضغط", 340, 320, (u - 1.5) / 0.3, ORANGE, 26);
  s += op(ease((u - 0.2) / 0.4), G(560, 410, 0.6, R(-60, -60, 120, 120, "#fff", 0, 60)) + T("وجع", 560, 425, 22, ORANGE, 900) + crossMark(560, 410, 0.4, 1));
  var bag = '<path d="M-80 -30 L80 -30 L100 90 L-100 90 Z" fill="#a0683a" stroke="' + INK + '" stroke-width="3"/><path d="M-50 -30 Q0 -90 50 -30" stroke="' + INK + '" stroke-width="5" fill="none"/>' + G(Math.sin(t * 6) * 18, -50 + Math.cos(t * 5) * 8, 0.55, glove(0, 0, 1, 180, SKINB).replace(SCRUB, "#4f7aa0"));
  s += inset(480, 760, 120, bag, ease((u - 2.6) / 0.5));
  return s;
});
// 17: قص الحبل السري، وبعدين المشيمة بتطلع
shot(17, camMove([260, 660, 1.15], [280, 670, 1.08]), function (u, d, t) {
  var s = belly(t, { open: [1, 1, 1, 1, 1], retract: 1, bladder: 1, uOpen: 1, fluid: 1, plac: ease((u - 1.4) / 1.2) });
  var cx = UCUT[0] - 80, cy = UCUT[1] - 160;
  var cl = ease(u / 0.6), cs = ease((u - 0.6) / 0.4);
  s += op(cl, G(cx, cy, 1, R(-22, -6, 44, 12, "#7aa35a", 2, 3) + R(-22, -30, 44, 12, "#7aa35a", 2, 3)));
  s += op(cs * (1 - ease((u - 1.3) / 0.3)), G(cx + 10, cy - 30, 1, '<path d="M-40 -40 L20 10 M-40 20 L20 -20" stroke="#9aa0a6" stroke-width="7" stroke-linecap="round"/>' + circle(-50, -46, 11, "none", false, 3) + circle(-50, 26, 11, "none", false, 3)));
  s += label(cx, cy - 10, 300, 420, "الحبل السري", "#8a5a8a", ease((u - 0.2) / 0.5), 22) + tag("المشيمة", 470, 560, (u - 1.6) / 0.4, PLAC, 24);
  return s;
});
// 18: أوكسيتوسين، والرحم بينكمش والنزيف يقف
shot(18, camMove([280, 700, 1.05], [300, 720, 1.1]), function (u, d, t) {
  var sh = ease((u - 1.0) / 1.6), s = belly(t, { open: [1, 1, 1, 1, 1], retract: 1, bladder: 1, uOpen: 1 - 0.3 * sh, fluid: 1, shrink: sh });
  for (var i = 0; i < 4; i++) { var q = (t * 0.9 + i / 4) % 1; s += op((1 - sh) * (1 - q), dropS(UCUT[0] + 10, UCUT[1] + 20 + q * 60, 0.5, BLOOD)); }
  s += syr(520, 440, 0.9, 30, "#cfe3c2") + tag("أوكسيتوسين", 470, 300, (u - 0.2) / 0.4, OLIVE, 24);
  s += op(sh, arrows(t, 560, 780, 490, 780, 2, ORANGE, 40) + arrows(t, 360, 600, 360, 660, 2, ORANGE, 40));
  return s;
});
// 19: القفل بالعكس: الرحم الأول وآخر حاجة الجلد
shot(19, camMove([270, 700, 1.1], [220, 680, 1.4]), function (u, d, t) {
  var k = function (i) { return ease((u - 0.3 - i * 0.75) / 0.6); };
  var uk = k(0), op5 = [1 - k(5), 1 - k(4), 1 - k(3), 1 - k(2), 1 - k(1)];
  var s = belly(t, { open: op5, retract: 1 - k(2), bladder: 1 - k(1), uOpen: 0.7 * (1 - uk), usut: uk, fluid: 1, shrink: 1, sut: [k(5), k(4), k(3), 0, k(1)] });
  s += tag("بالعكس", 330, 420, (u - 0.2) / 0.4, ORANGE, 26);
  s += nb(["الرحم", "البريتون", "العضلات", "اللفافة", "الدهون", "الجلد"][Math.min(5, Math.max(0, Math.floor((u - 0.3) / 0.75)))], 150, 900, 1, 18);
  return s;
});
// 20: شريط الوقت: البيبي بره في ١٠ دقايق، والباقي قفل
shot(20, camMove([320, 540, 1.0], [320, 540, 1.04]), function (u, d, t) {
  var p = ease((u - 0.3) / 2.4), s = paper();
  s += T("العملية كلها", 320, 330, 30, GREY, 800) + T("≈ " + ar(Math.round(p * 60)) + " دقيقة", 320, 410, 60, INK, 900);
  s += R(60, 520, 520, 34, "#ddd2ba", 2.4, 17);
  var w1 = 520 * Math.min(p, 1 / 6), w2 = 520 * Math.max(0, p - 1 / 6);
  s += R(580 - w1, 520, w1, 34, ORANGE, 0, 17) + (w2 > 0 ? R(580 - 520 / 6 - w2, 520, w2, 34, GREEN, 0, 17) : "") + R(60, 520, 520, 34, "none", 2.4, 17);
  s += op(ease((u - 0.8) / 0.4), line(580 - 520 / 6, 500, 580 - 520 / 6, 575, INK, 3) + T("البيبي بره", 580 - 520 / 6, 490, 20, ORANGE, 800));
  s += T("القفل… طبقة طبقة", 300, 620, 24, GREEN, 800, "middle").replace("<text", '<text opacity="' + f(ease((u - 1.6) / 0.4)) + '"');
  s += clockC(320, 790, 90, p, t, GREEN);
  return s;
});
// 21: مصر أكتر من ٧٠٪، ومنظمة الصحة ١٠–١٥٪
shot(21, camMove([320, 560, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var a = ease((u - 0.3) / 1.4), b = ease((u - 3.0) / 1.0), s = paper() + line(80, 860, 580, 860, INK, 3);
  s += R(130, 860 - 520 * 0.72 * a, 150, 520 * 0.72 * a, ORANGE, 2.4, 6) + T(ar(Math.round(72 * a)) + "٪", 205, 840 - 520 * 0.72 * a, 40, ORANGE, 900);
  s += T("مصر", 205, 910, 30, INK, 900);
  s += op(b, R(380, 860 - 520 * 0.15, 150, 520 * 0.15, GREEN, 2.4, 6) + '<rect x="370" y="' + f(860 - 520 * 0.15) + '" width="170" height="' + f(520 * 0.05) + '" fill="' + GREEN + '" opacity=".35"/>' + T("١٠–١٥٪", 455, 760, 34, GREEN, 900) + T("منظمة الصحة", 455, 910, 26, INK, 900));
  s += tag("قيصري", 205, 250, (u - 1.2) / 0.4, ORANGE, 26);
  return s;
});
function star(x, y, r, col, rot) { var P = []; for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; P.push([Math.cos(a) * rr, Math.sin(a) * rr]); } return G(x, y, 1, shape(poly(P) + " Z", col || "#f2c14e", false, 2.2), rot || 0); }
function sparkle(x, y, t, k, n, rad) { var s = ""; n = n || 5; for (var i = 0; i < n; i++) { var a = i / n * 6.283 + t * 0.6, p = 0.6 + 0.4 * Math.sin(t * 4 + i * 1.7); s += op(k * p, star(x + Math.cos(a) * (rad || 90), y + Math.sin(a) * (rad || 90) * 0.8, 10 + 6 * p, "#f2c14e")); } return s; }

// ══════════════ مشهد المتابعة (من فيديو «الست بتزعل»: pageCard) ══════════════
var SHIRT = "#4f7aa0", PANTS = "#3d4a5c", HAIRC = "#2f2a26", SKINB = "#f2c7a6", SKINS = "#dca383", KIDSH0 = "#4f9a6a", KIDSH = KIDSH0, SHORTS = "#c9a26a", SNEAK = "#e07a2e", BRO = "#5a9bd5", KIDPA = "#5c7590",
    WALL = "#e9dcc2", FLOOR = "#cdb48e", SOFA = "#8fa77a", BRAIN = "#f0c3c3", BRAIND = "#d99a9a", AMY = "#e0643a", PFC = "#b9cf8e", PATH = "#7fb0d0",
    CORT = "#e8902e", CALM = "#7aa35a", LION = "#d9a043", MANE = "#a8642a", MRI = "#e8ecef", MRIB = "#5a9bd5";
function zizo(x, y, s, t, o) {
  o = o || {}; s = s || 1; var b = Math.sin(t * 2.2) * 1.5, lean = o.lean || 0, g = "";
  var legs = function (a, col) { return '<path d="M-6 -250 L' + f(-8 + a * 30) + ' -10" stroke="' + INK + '" stroke-width="31" stroke-linecap="round"/><path d="M-6 -250 L' + f(-8 + a * 30) + ' -10" stroke="' + col + '" stroke-width="25" stroke-linecap="round"/>' + E(-8 + a * 30 + 10, -6, 28, 11, "#1e1e22", 2); };
  var leg2 = function (P, col) { var d = poly(P); return '<path d="' + d + '" stroke="' + INK + '" stroke-width="31" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="' + d + '" stroke="' + col + '" stroke-width="25" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'; };
  var dy0 = 0;
  if (o.kneel) {   // ركبة على الأرض ورجل قدام
    dy0 = 120;
    g += leg2([[-6, -130], [-40, -16], [-130, -14]], "#33404f") + E(-140, -10, 24, 10, "#1e1e22", 2);
    g += leg2([[-6, -130], [80, -128], [80, -14]], PANTS) + E(92, -6, 28, 11, "#1e1e22", 2);
  } else g += legs(0, "#33404f") + legs(0, PANTS);
  var H = o.hand || [70, -300], hx = H[0], hy = H[1] + b - dy0, sx = 6, sy = -425 + b, L1 = 120, dx = hx - sx, dy = hy - sy, dd = Math.max(1, Math.hypot(dx, dy)), mx = (sx + hx) / 2, my = (sy + hy) / 2, off = Math.sqrt(Math.max(0, L1 * L1 - dd * dd / 4)), ex = mx - dy / dd * off * -1, ey = my + dx / dd * off;
  if (ey < my) { ex = mx + dy / dd * off * -1; ey = my - dx / dd * off; }
  var body = "";
  body += '<path d="M-6 -425 L-16 -265" stroke="' + INK + '" stroke-width="25" stroke-linecap="round"/><path d="M-6 -425 L-16 -265" stroke="#41678a" stroke-width="19" stroke-linecap="round"/>' + circle(-16, -258, 10, SKINB, false, 1.8);
  body += shape("M-34 -258 L-38 -430 Q-2 -462 36 -432 L32 -258 Z", SHIRT, true, 2.4) + R(-35, -268, 68, 12, "#1e1e22", 1.4, 2) + line(16, -440, 12, -276, INK, 1.4, ' opacity=".5"');
  body += R(-9, -474, 18, 26, SKINB, 2) + circle(4, -508, 40, SKINB, false, 2.4) + '<path d="M42 -512 q12 10 0 18" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2.2"/>';
  body += '<path d="M-36 -500 C-44 -548 6 -566 40 -538 C46 -530 44 -522 40 -524 C22 -536 2 -534 -8 -522 C-14 -512 -22 -496 -36 -500 Z" fill="' + HAIRC + '" stroke="' + INK + '" stroke-width="1.8"/>';
  body += circle(-12, -506, 8, SKINB, false, 1.6) + circle(24, -514, 4, INK, false, 0);
  if (o.shout) { var m = 0.75 + 0.25 * Math.abs(Math.sin(t * 9)); body += line(12, -532, 32, -522, INK, 3.4) + E(30, -484, 7, 11 * m, "#5a2a22", 1.8) + '<path d="M2 -470 q14 6 30 -2" stroke="' + SKINS + '" stroke-width="2" fill="none"/>'; }
  else if (o.smile) body += line(16, -528, 30, -528, INK, 3) + '<path d="M22 -490 q8 6 14 -2" stroke="' + INK + '" stroke-width="2.4" fill="none" stroke-linecap="round"/>';
  else body += line(16, -526, 30, -524, INK, 3) + line(24, -486, 34, -487, INK, 2.4);
  body += '<path d="M' + f(sx) + ' ' + f(sy) + ' L' + f(ex) + ' ' + f(ey) + ' L' + f(hx) + ' ' + f(hy) + '" stroke="' + INK + '" stroke-width="25" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M' + f(sx) + ' ' + f(sy) + ' L' + f(ex) + ' ' + f(ey) + ' L' + f(hx) + ' ' + f(hy) + '" stroke="' + SHIRT + '" stroke-width="19" stroke-linecap="round" stroke-linejoin="round" fill="none"/>';
  body += circle(hx, hy, 11, SKINB, false, 2);
  g += '<g transform="translate(0 ' + dy0 + ') rotate(' + f(lean) + ' 0 -250)">' + body + '</g>';
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')">' + g + '</g>';
}

// ══ «الأم»: شخصية بنت جديدة من الجنب (وشها لليمين) ══ نفس اختيارات زيزو: o.shout، o.kneel، o.smile، o.hand
var DRESSM = "#d6a12f", DRESSD = "#b5832a", SLEEVE = "#4f7aa0", SLEEVED = "#3e6385", HAIRM = "#3a2418", LIPS = "#c4535a";
function mom(x, y, s, t, o) {
  o = o || {}; s = s || 1; var b = Math.sin(t * 2.2) * 1.5, g = "", sway = Math.sin(t * 1.8) * 3;
  var leg2 = function (P, col) { var d = poly(P); return '<path d="' + d + '" stroke="' + INK + '" stroke-width="24" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="' + d + '" stroke="' + col + '" stroke-width="18" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'; };
  var shoe = function (x0) { return shape("M" + f(x0 - 16) + " -2 C" + f(x0 - 16) + " -16 " + f(x0 + 22) + " -18 " + f(x0 + 30) + " -4 L" + f(x0 + 30) + " 2 L" + f(x0 - 16) + " 2 Z", "#b8433f", false, 2); };
  var dy0 = 0;
  if (o.kneel) {
    dy0 = 120;
    g += leg2([[-6, -110], [-40, -16], [-120, -12]], "#e0b493") + shoe(-130);
    g += leg2([[-6, -110], [70, -110], [70, -12]], SKINB) + shoe(70);
  } else g += leg2([[-12, -200], [-14, -12]], "#e0b493") + shoe(-14) + leg2([[2, -200], [6, -12]], SKINB) + shoe(6);
  var H = o.hand || [70, -300], hx = H[0], hy = H[1] + b - dy0, sx = 6, sy = -420 + b, L1 = 116, dx = hx - sx, dy = hy - sy, dd = Math.max(1, Math.hypot(dx, dy)), mx = (sx + hx) / 2, my = (sy + hy) / 2, off = Math.sqrt(Math.max(0, L1 * L1 - dd * dd / 4)), ex = mx + dy / dd * off, ey = my + dx / dd * off;
  if (ey < my) { ex = mx - dy / dd * off; ey = my - dx / dd * off; }
  var body = "";
  // الشعر اللي ورا (ديل حصان طويل)
  body += circle(-44, -536, 26, HAIRM, false, 1.8) + '<path d="M-60 -546 q14 -12 30 -4 M-62 -530 q16 -8 34 0" stroke="#5a3a28" stroke-width="2" fill="none"/>';
  // الدراع اللي ورا
  body += '<path d="M-6 -420 L-14 -268" stroke="' + INK + '" stroke-width="22" stroke-linecap="round"/><path d="M-6 -420 L-14 -268" stroke="' + SLEEVED + '" stroke-width="16" stroke-linecap="round"/>' + circle(-14, -262, 9, SKINB, false, 1.8);
  // الفستان
  body += shape("M-30 -428 Q2 -456 32 -430 L40 -300 L62 -110 Q4 -96 -58 -110 L-36 -300 Z", DRESSM, true, 2.4) + '<path d="M-36 -300 Q2 -290 40 -300" stroke="' + INK + '" stroke-width="2.4" fill="none"/>' + line(8, -290, 14, -114, INK, 1.4, ' opacity=".45"');
  // الرقبة والراس
  body += R(-8, -470, 16, 26, SKINB, 2) + circle(4, -506, 38, SKINB, false, 2.4) + '<path d="M40 -510 q11 9 0 17" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2.2"/>';
  // الشعر من فوق وقدام
  body += '<path d="M-34 -496 C-44 -556 20 -568 44 -526 C34 -532 18 -536 6 -530 C0 -518 -8 -510 -16 -504 C-20 -490 -26 -478 -34 -496 Z" fill="' + HAIRM + '" stroke="' + INK + '" stroke-width="1.8"/>' + "";
  body += circle(-10, -500, 7, SKINB, false, 1.6) + circle(-10, -488, 4, ORANGE, false, 1.2);   // الودن والحلق
  body += circle(24, -512, 4, INK, false, 0) + line(24, -516, 34, -520, INK, 2) + line(26, -518, 32, -524, INK, 1.6);   // العين والرموش
  if (o.shout) { var m = 0.75 + 0.25 * Math.abs(Math.sin(t * 9)); body += line(12, -530, 32, -522, INK, 3.2) + E(30, -484, 7, 11 * m, "#5a2a22", 1.8, ' style="stroke:' + LIPS + '"') + '<path d="M2 -470 q14 6 30 -2" stroke="' + SKINS + '" stroke-width="2" fill="none"/>'; }
  else if (o.smile) body += line(16, -528, 30, -528, INK, 2.6) + '<path d="M22 -490 q8 6 14 -2" stroke="' + LIPS + '" stroke-width="3" fill="none" stroke-linecap="round"/>' + circle(14, -494, 7, "#f0a58e", false, 0);
  else body += line(16, -526, 30, -524, INK, 2.6) + line(24, -486, 34, -487, LIPS, 3);
  // الدراع اللي قدام
  body += '<path d="M' + f(sx) + ' ' + f(sy) + ' L' + f(ex) + ' ' + f(ey) + ' L' + f(hx) + ' ' + f(hy) + '" stroke="' + INK + '" stroke-width="22" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M' + f(sx) + ' ' + f(sy) + ' L' + f(ex) + ' ' + f(ey) + ' L' + f(hx) + ' ' + f(hy) + '" stroke="' + SLEEVE + '" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" fill="none"/>' + circle(hx, hy, 10, SKINB, false, 2);
  g += '<g transform="translate(0 ' + dy0 + ')">' + body + '</g>';
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')">' + g + '</g>';
}

// ══ الطفل من الجنب (وشه للشمال) ══ o.scared، o.ears: إيده على ودنه، o.cry، o.smile، o.shake: بيترعش، o.closed: مغمض
function flip(x, inner) { return '<g transform="translate(' + f(2 * x) + ' 0) scale(-1 1)">' + inner + '</g>'; }
function door(x, y, s, open, t, mark) {
  var o = clamp(open), g = R(-70, -200, 140, 200, "#fbf3dc", 2.6, 4);
  if (o > 0) g += '<rect x="-70" y="-200" width="140" height="200" fill="url(#glowW)" opacity="' + f(o) + '"/>' + op(o, '<path d="M-70 0 L-160 60 L160 60 L70 0 Z" fill="#f6e6a8" opacity=".55"/>');
  var w = 140 * (1 - 0.82 * o);
  g += R(-76, -206, 152, 6, "#8a6a3e", 2, 2) + '<g transform="translate(-70 0)">' + R(0, -200, w, 200, "#b98a54", 2.6, 4) + R(w * 0.12, -180, w * 0.76, 70, "none", 1.8, 3, ' stroke="#8a6a3e"') + R(w * 0.12, -96, w * 0.76, 70, "none", 1.8, 3, ' stroke="#8a6a3e"') + circle(w * 0.84, -100, 6, "#d9a43a", false, 1.6) + '</g>';
  if (mark && o < 0.1) g += T(mark, 0, -230, 40, ORANGE, 900);
  return G(x, y, s, g);
}
// كارت الصفحة (شكل صفحة المستخدم): followed = بعد الدوسة
var FBB = "#1877f2";
function pageCard(t, followed, k) {
  if (k <= 0) return ""; var g = "", RC = "M-80 0 A80 80 0 1 0 80 0 A80 80 0 1 0 -80 0 Z";
  g += R(46, 156, 560, 780, INK, 0, 26) + R(40, 150, 560, 780, "#ffffff", 3, 26);
  g += clipD("M40 176 Q40 150 66 150 L574 150 Q600 150 600 176 L600 330 L40 330 Z", R(40, 150, 560, 180, "#eadbd0", 0) + heart(210, 250, 3.2 + 0.08 * Math.sin(t * 4), "#c8323a") + heart(360, 230, 2.6, "#f8f2e4") + T("شكراً", 120, 310, 34, "#c9a23a", 900));
  // الصورة: زيزو والست قصاد بعض
  var av = '<circle r="80" fill="#c9b79a"/>' + zizo(-34, 236, 0.46, t, { smile: 1, hand: [30, -270] }) + flip(34, mom(34, 240, 0.46, t, { smile: 1, hand: [30, -270] }));
  g += G(470, 330, 1, '<circle r="90" fill="#fff" stroke="' + GREY + '" stroke-width="8"/>' + clipD(RC, av) + '<circle r="80" fill="none" stroke="' + INK + '" stroke-width="2"/>' + circle(62, 62, 17, "#2fa84f", false, 3));
  g += T("محبة - m7ba", 250, 470, 40, INK, 900) + T("منشئ محتوى ريلز", 270, 515, 24, GREY, 700);
  g += T("المتابعون ٢٫٧ مليون", 320, 570, 24, INK, 800);
  // الزراير
  g += R(330, 620, 240, 70, followed ? "#e4e6eb" : FBB, 2.4, 16) + T(followed ? "متابَع" : "متابعة", 450, 666, 30, followed ? INK : "#fff", 900);
  g += R(70, 620, 240, 70, "#e4e6eb", 2.4, 16) + T("مراسلة", 190, 666, 30, INK, 800);
  // التبويبات
  g += R(470, 730, 100, 54, "#dbe7fb", 0, 27) + T("الكل", 520, 767, 26, FBB, 800) + T("الصور", 400, 767, 26, GREY, 700) + T("ريلز", 290, 767, 26, GREY, 700);
  g += line(70, 820, 570, 820, "#e4e6eb", 3) + R(70, 850, 300, 18, "#e4e6eb", 0, 9) + R(70, 885, 420, 18, "#e4e6eb", 0, 9);
  return G(320, 540, k, G(-320, -540, 1, g));
}
// 22: «ولو عايز تعرف أكتر عن الحمل والولادة، فده كان أول باب بس»
shot(22, camMove([320, 600, 1.0], [320, 590, 1.05]), function (u, d, t) {
  var s = paper() + line(-200, 760, 900, 760, INK, 3);
  s += door(110, 760, 0.85, ease((u - 0.6) / 0.8), t);
  for (var i = 1; i < 4; i++) s += door(110 + i * 140, 760, 0.85, 0, t, "؟");
  s += tag("أول باب", 130, 460, (u - 1.2) / 0.4, OLIVE, 28);
  s += sparkle(110, 660, t, ease((u - 1.0) / 0.5), 5, 80);
  s += tag("لسه فيه أكتر", 420, 880, (u - 2.0) / 0.4, ORANGE, 26);
  return s;
});
// 23: «تابعني…»: صفحة بشكل صفحة المستخدم، والإيد بتدوس «متابعة»
shot(23, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var pr = u > 1.2, s = paper() + pageCard(t, pr, pop((u - 0.1) / 0.4));
  var hp = ease((u - 0.4) / 0.8) - ease((u - 1.5) / 0.6), hx = lerp(600, 470, hp), hy = lerp(900, 670, hp) + (u > 1.1 && u < 1.3 ? 8 : 0);
  if (hp > 0.01) s += G(hx, hy, 1.1, shape("M0 0 L-8 -60 C-10 -76 8 -78 10 -62 L14 -20 L18 -30 C22 -44 38 -40 36 -26 L40 -30 C46 -42 60 -36 58 -22 L62 -24 C68 -34 82 -28 80 -14 L74 40 C70 60 54 70 34 70 L12 70 C0 60 -6 40 0 0 Z", SKINB, false, 2.4), -20);
  if (pr) s += sparkle(450, 655, t, ease((u - 1.2) / 0.4), 6, 170);
  s += tag("أسرار أكتر", 320, 1000, (u - 2.0) / 0.4, ORANGE, 28);
  return s;
});
