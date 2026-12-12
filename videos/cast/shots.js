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

var FAT = "#f2c55a", FATD = "#d9a83a", FASC = "#e9e5dc", MUS = "#c4524a", MUSD = "#9e3b35", PERI = "#f0cbbd", CAV = "#f6e2d4", WOUND = "#6b2b27",
    UTW = "#b8433f", UTWD = "#93322f", AMN = "#dfeaee", BABY = "#f3c1a8", BABYD = "#dea088", BLAD = "#e8d38a", GLOVE = "#efe8d2", PLAC = "#8e2f2c", CORD = "#d9c7d8", CAP = "#7fa8c9", GREEN = "#6f9f72", HAIRM = "#3a2418";
function hsh(i) { var x = Math.sin(i * 91.7 + 7.3) * 43758.5; return x - Math.floor(x); }
function cut(x, y, w, h, col) { return R(x, y, w, h, col || "#f8f2e4", 0, 0); }
var TY = 660, HX = 470, HY = 618;
function orLamp(t) { return line(300, -200, 300, 150, INK, 4) + '<ellipse cx="300" cy="200" rx="' + f(240 + Math.sin(t * 2) * 6) + '" ry="80" fill="url(#glowW)" opacity=".8"/>' + shape("M210 190 Q300 120 390 190 Z", "#d9dcd6", true, 2.4) + E(300, 192, 80, 12, "#fff8dc", 2); }
function orTable() { return R(60, TY, 450, 18, STEEL, 2.4, 4) + '<rect x="60" y="' + TY + '" width="450" height="18" fill="url(#hatch)"/>' + R(265, TY + 18, 40, 150, "#8e9298", 2.2) + R(195, TY + 168, 180, 16, "#7b7f85", 2.2, 4); }
var MASKD = '<path d="M-28 -48 L-30 -40 M30 -48 L30 -40" stroke="#9fb8bb" stroke-width="2"/>' + '<path d="M-26 -44 Q1 -50 28 -44 L25 -24 Q1 -12 -23 -24 Z" fill="#cfe3e6" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/>' + '<path d="M-22 -38 Q1 -42 24 -38 M-21 -31 Q1 -34 23 -31" stroke="#9fb8bb" stroke-width="1.6" fill="none"/>';
function clockC(x, y, r, frac, t, col) { var a = frac * 6.283 - 1.5708, s = circle(x, y, r, "#f8f2e4", false, 3); for (var i = 0; i < 12; i++) { var b = i / 12 * 6.283; s += line(x + Math.cos(b) * r * 0.82, y + Math.sin(b) * r * 0.82, x + Math.cos(b) * r * 0.92, y + Math.sin(b) * r * 0.92, INK, 3); } s += '<path d="M' + x + ' ' + y + ' L' + f(x) + ' ' + f(y - r * 0.9) + ' A' + f(r * 0.9) + ' ' + f(r * 0.9) + ' 0 ' + (frac > 0.5 ? 1 : 0) + ' 1 ' + f(x + Math.cos(a) * r * 0.9) + ' ' + f(y + Math.sin(a) * r * 0.9) + ' Z" fill="' + (col || ORANGE) + '" opacity=".35"/>'; return s + line(x, y, x + Math.cos(a) * r * 0.8, y + Math.sin(a) * r * 0.8, INK, 5) + circle(x, y, 8, INK, false, 0); }
function star(x, y, r, col, rot) { var P = []; for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; P.push([Math.cos(a) * rr, Math.sin(a) * rr]); } return G(x, y, 1, shape(poly(P) + " Z", col || "#f2c14e", false, 2.2), rot || 0); }
function sparkle(x, y, t, k, n, rad) { var s = ""; n = n || 5; for (var i = 0; i < n; i++) { var a = i / n * 6.283 + t * 0.6, p = 0.6 + 0.4 * Math.sin(t * 4 + i * 1.7); s += op(k * p, star(x + Math.cos(a) * (rad || 90), y + Math.sin(a) * (rad || 90) * 0.8, 10 + 6 * p, "#f2c14e")); } return s; }

// ══════════════ مشهد المتابعة (من فيديو «الست بتزعل»: pageCard) ══════════════
var SHIRT = "#4f7aa0", PANTS = "#3d4a5c", HAIRC = "#2f2a26", SKINB = "#f2c7a6", SKINS = "#dca383", KIDSH0 = "#4f9a6a", KIDSH = KIDSH0, SHORTS = "#c9a26a", SNEAK = "#e07a2e", BRO = "#5a9bd5", KIDPA = "#5c7590",
    WALL = "#e9dcc2", FLOOR = "#cdb48e", SOFA = "#8fa77a", BRAIN = "#f0c3c3", BRAIND = "#d99a9a", AMY = "#e0643a", PFC = "#b9cf8e", PATH = "#7fb0d0",
    CORT = "#e8902e", CALM = "#7aa35a", LION = "#d9a043", MANE = "#a8642a", MRI = "#e8ecef", MRIB = "#5a9bd5";
function zizo(x, y, s, t, o) {
  o = o || {}; s = s || 1; var b = Math.sin(t * 2.2) * 1.5, lean = o.lean || 0, g = "", fat = clamp(o.fat || 0), LW = 31;
  var legs = function (a, col, ox) { ox = ox || 0; return '<path d="M' + f(-6 + ox) + ' -250 L' + f(-8 + a * 30 + ox) + ' -10" stroke="' + INK + '" stroke-width="' + LW + '" stroke-linecap="round"/><path d="M' + f(-6 + ox) + ' -250 L' + f(-8 + a * 30 + ox) + ' -10" stroke="' + col + '" stroke-width="' + (LW - 6) + '" stroke-linecap="round"/>' + E(-8 + a * 30 + 10 + ox, -6, 28 + fat * 6, 11, "#1e1e22", 2); };
  var leg2 = function (P, col) { var d = poly(P); return '<path d="' + d + '" stroke="' + INK + '" stroke-width="31" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="' + d + '" stroke="' + col + '" stroke-width="25" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'; };
  var dy0 = 0;
  if (o.kneel) {   // ركبة على الأرض ورجل قدام
    dy0 = 120;
    g += leg2([[-6, -130], [-40, -16], [-130, -14]], "#33404f") + E(-140, -10, 24, 10, "#1e1e22", 2);
    g += leg2([[-6, -130], [80, -128], [80, -14]], PANTS) + E(92, -6, 28, 11, "#1e1e22", 2);
  } else if (fat > 0) {   // رجلين تخان منفصلين، ووسط عريض
    LW = 31 + fat * 46;
    g += legs(0, "#33404f", -22 * fat) + legs(0, PANTS, 26 * fat);
    g += shape("M" + f(-36 - 26 * fat) + " -262 L" + f(36 + 34 * fat) + " -262 L" + f(30 + 40 * fat) + " -190 Q4 -170 " + f(-34 - 34 * fat) + " -190 Z", PANTS, false, 2.4) + line(2, -230, 4, -175, INK, 1.4, ' opacity=".5"');
  } else g += legs(0, "#33404f") + legs(0, PANTS);
  var H = o.hand || [70, -300], hx = H[0], hy = H[1] + b - dy0, sx = 6, sy = -425 + b, L1 = 120, dx = hx - sx, dy = hy - sy, dd = Math.max(1, Math.hypot(dx, dy)), mx = (sx + hx) / 2, my = (sy + hy) / 2, off = Math.sqrt(Math.max(0, L1 * L1 - dd * dd / 4)), ex = mx - dy / dd * off * -1, ey = my + dx / dd * off;
  if (ey < my) { ex = mx + dy / dd * off * -1; ey = my - dx / dd * off; }
  var body = "";
  body += '<path d="M-6 -425 L-16 -265" stroke="' + INK + '" stroke-width="25" stroke-linecap="round"/><path d="M-6 -425 L-16 -265" stroke="#41678a" stroke-width="19" stroke-linecap="round"/>' + circle(-16, -258, 10, SKINB, false, 1.8);
  body += shape("M-34 -258 L-38 -430 Q-2 -462 36 -432 L32 -258 Z", SHIRT, true, 2.4) + R(-35, -268, 68, 12, "#1e1e22", 1.4, 2) + line(16, -440, 12, -276, INK, 1.4, ' opacity=".5"');
  if (fat > 0) {   // كرش قدام وورا شوية، وجنب عريض
    var bx = 34 + 78 * fat, bk = -38 - 26 * fat;
    body += shape('M30 -430 C' + f(bx) + ' -420 ' + f(bx + 14) + ' -320 ' + f(bx - 6) + ' -290 C' + f(bx - 20) + ' -262 60 -252 30 -252 L-34 -252 C' + f(bk - 10) + ' -270 ' + f(bk - 12) + ' -340 ' + f(bk) + ' -400 Q-30 -440 30 -430 Z', SHIRT, true, 2.4) + R(-34, -266, 66 + 30 * fat, 12, "#1e1e22", 1.4, 2) + '<path d="M' + f(bx - 30) + ' -360 q12 20 0 44" stroke="' + INK + '" stroke-width="1.6" fill="none" opacity=".5"/>';
  }
  body += R(-9 - fat * 5, -474, 18 + fat * 10, 26, SKINB, 2) + circle(4, -508, 40 + fat * 6, SKINB, false, 2.4) + (fat > 0 ? '<path d="M-4 -470 q18 ' + f(10 + 8 * fat) + ' 40 -2" stroke="' + SKINS + '" stroke-width="2.4" fill="none"/>' + E(20, -494, 8 * fat, 6 * fat, "#f0a58e", 0) : "") + '<path d="M42 -512 q12 10 0 18" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2.2"/>';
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
// 22: «لو وصلت لحد هنا، متنساش تدوس لايك وتتابعنا»: صفحة بشكل صفحة المستخدم، والإيد بتدوس «متابعة»

// ══════════════ قص الجبس بالمنشار: مشهد لكل سطر (0 لـ22) ══════════════
// الرسمة المشتركة: قطاع جانبي في الرجل (sec): جبس، قطن، شراب، جلد، دهون، عضلة، عضمة، والسلاح فوقه.
// العيادة (clinic): زيزو قاعد على السرير ورجله ممدودة في الجبس، وفكري (دكتور العظام، بالطو أبيض) ماسك المنشار.
var CAST = "#f7f5ee", CASTD = "#d8d3c4", PAD = "#f3e7c4", PADD = "#dcc896", SOCK = "#a9c3cf", FATY = "#f2d27a", MUSC = "#c4524a", MUSD2 = "#9e3b35", BLADE = "#c9ccd0", SAWB = "#5a7fa0", SAWD = "#3e5f7d", COATW = "#f4f4ef", HEAT = "#e8542f", PALE = "#efd9c4";

// ── السلاح: دايرة مسننة. rot = زاوية الهزة ──
function bladeD(r, rot, n) {
  n = n || 28; var d = "";
  for (var i = 0; i < n; i++) { var a0 = i / n * 6.283, a1 = (i + 0.5) / n * 6.283; d += (i ? " L" : "M") + f(Math.cos(a0) * r) + " " + f(Math.sin(a0) * r) + " L" + f(Math.cos(a1) * (r + 7)) + " " + f(Math.sin(a1) * (r + 7)); }
  return '<g transform="rotate(' + f(rot) + ')"><path d="' + d + ' Z" fill="' + BLADE + '" stroke="' + INK + '" stroke-width="2"/>' + '<circle r="' + f(r * 0.72) + '" fill="#dfe2e5" stroke="' + INK + '" stroke-width="1.6"/><circle r="' + f(r * 0.22) + '" fill="#8e9298" stroke="' + INK + '" stroke-width="1.6"/>' + line(-r * 0.6, 0, r * 0.6, 0, "#a7abb0", 2) + '</g>';
}
function osc(t, a) { return (a || 7) * Math.sin(t * 47); }   // هزة سريعة (يمين وشمال)
// موتور المنشار في الإيد: الجسم لليمين والسلاح على الطرف الشمال. on = شغال
function saw(x, y, s, t, on, rot) {
  var g = "", r = 30;
  g += tube([[120, -6], [170, 30], [210, 90]], 6, "#3a3a3a");   // السلك
  g += R(10, -30, 120, 52, SAWB, 2.6, 24) + '<rect x="10" y="-30" width="120" height="52" rx="24" fill="url(#hatch)" opacity=".5"/>' + R(-4, -18, 26, 28, SAWD, 2.2, 6);
  g += R(60, -36, 26, 10, "#e0b44a", 1.8, 4);   // زرار
  for (var i = 0; i < 4; i++) g += line(40 + i * 18, -20, 40 + i * 18, 12, SAWD, 3);
  g += G(-22, 6, 1, bladeD(r, on ? osc(t, 8) : 0));
  if (on) for (var j = 0; j < 3; j++) { var p = (t * 3 + j / 3) % 1; g += op(1 - p, '<path d="M' + f(-60 - p * 20) + ' ' + f(-20 + j * 14) + ' q-6 -5 0 -10" stroke="' + INK + '" stroke-width="2" fill="none"/>'); }
  return G(x, y, s, g, rot || 0);
}

// ── زيزو قاعد على السرير، ووشه لليمين، ورجله الشمال ممدودة في الجبس ──
function sitZ(t, o) {
  o = o || {}; var g = "", b = Math.sin(t * 2) * 1.2;
  // الرجل اللي ورا: مثنية ونازلة من على السرير
  g += tube([[160, 640], [250, 646], [258, 830]], 26, "#33404f") + E(272, 836, 26, 10, "#1e1e22", 2);
  // الفخد اللي قدام
  g += tube([[150, 632], [280, 622]], 34, PANTS);
  // الرجل: جلد (من غير جبس) أو جبس
  if (o.bare) g += tube([[270, 622], [440, 618]], 30, o.pale ? PALE : SKINB) + shape("M430 600 Q450 560 470 548 Q486 548 484 566 L470 640 Q450 646 436 636 Z", o.pale ? PALE : SKINB, false, 2.2);
  else g += castSide(1);
  // الجسم
  g += shape("M118 640 L184 640 L182 486 Q150 458 116 480 Z", SHIRT, true, 2.4) + R(116, 628, 70, 12, "#1e1e22", 1.4, 2);
  g += '<path d="M150 488 L112 560 L98 630" stroke="' + INK + '" stroke-width="24" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M150 488 L112 560 L98 630" stroke="' + SHIRT + '" stroke-width="18" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' + circle(98, 634, 10, SKINB, false, 2);
  // الراس
  var hy = 420 + b, hx = 158;
  g += R(150, hy + 30, 18, 26, SKINB, 2) + circle(hx, hy, 38, SKINB, false, 2.4) + '<path d="M' + (hx + 36) + ' ' + (hy - 4) + ' q12 10 0 18" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2.2"/>';
  g += '<path d="M' + (hx - 38) + ' ' + (hy + 6) + ' C' + (hx - 46) + ' ' + (hy - 44) + ' ' + (hx + 4) + ' ' + (hy - 60) + ' ' + (hx + 36) + ' ' + (hy - 32) + ' C' + (hx + 42) + ' ' + (hy - 24) + ' ' + (hx + 40) + ' ' + (hy - 16) + ' ' + (hx + 36) + ' ' + (hy - 18) + ' C' + (hx + 18) + ' ' + (hy - 30) + ' ' + (hx - 2) + ' ' + (hy - 28) + ' ' + (hx - 12) + ' ' + (hy - 16) + ' C' + (hx - 18) + ' ' + (hy - 6) + ' ' + (hx - 26) + ' ' + (hy + 10) + ' ' + (hx - 38) + ' ' + (hy + 6) + ' Z" fill="' + HAIRC + '" stroke="' + INK + '" stroke-width="1.8"/>';
  g += circle(hx - 12, hy + 2, 8, SKINB, false, 1.6);
  if (o.scared) g += circle(hx + 20, hy - 6, 5.5, "#fff", false, 1.6) + circle(hx + 21, hy - 6, 2.6, INK, false, 0) + '<path d="M' + (hx + 12) + ' ' + (hy - 22) + ' q8 -8 18 -2" stroke="' + INK + '" stroke-width="2.6" fill="none"/>' + E(hx + 26, hy + 20, 5, 7 + Math.sin(t * 8), "#5a2a22", 1.6) + dropS(hx - 30, hy - 30, 0.3, "#9fd0ee");
  else if (o.smile) g += line(hx + 14, hy - 14, hx + 28, hy - 14, INK, 3) + '<path d="M' + (hx + 18) + ' ' + (hy + 18) + ' q8 6 14 -2" stroke="' + INK + '" stroke-width="2.4" fill="none" stroke-linecap="round"/>' + circle(hx + 20, hy - 4, 4, INK, false, 0);
  else g += circle(hx + 20, hy - 4, 4, INK, false, 0) + line(hx + 14, hy - 14, hx + 28, hy - 12, INK, 3) + line(hx + 20, hy + 20, hx + 30, hy + 19, INK, 2.4);
  return g;
}
// الجبس من الجنب (الرجل ممدودة لليمين، والقدم واقفة لفوق). k = ظهور
function castSide(k, o) {
  o = o || {}; var d = "M262 596 L432 590 Q450 588 458 566 L466 532 Q474 520 494 526 Q506 534 502 556 L490 640 Q480 656 452 652 L262 650 Z";
  var g = shape(d, CAST, false, 2.4) + '<path d="' + d + '" fill="url(#hatch)" opacity=".25"/>';
  g += '<path d="M300 600 q-4 24 0 46 M340 598 q-4 26 0 50 M380 596 q-4 26 0 52 M420 594 q-4 28 0 56" stroke="' + CASTD + '" stroke-width="2" fill="none"/>';
  g += circle(494, 522, 7, SKINB, false, 1.6) + circle(484, 518, 6, SKINB, false, 1.6) + circle(503, 528, 6, SKINB, false, 1.6);   // صوابع
  return op(k, g);
}
// الأوضة: أرضية، سرير كشف، وزيزو، وفكري (مقلوب، وشه للشمال) ماسك المنشار
var FLY = 860;
function clinic(t, o) {
  o = o || {}; var s = paper() + '<rect x="-600" y="' + FLY + '" width="1840" height="700" fill="#ddd2ba"/>' + line(-600, FLY, 1240, FLY, INK, 2.4);
  s += R(470, 250, 120, 150, "#f8f2e4", 2.4, 6) + T("أشعة", 530, 290, 18, GREY, 800) + '<path d="M500 310 q30 10 60 0 M510 330 L520 380 M550 330 L540 380" stroke="' + GREY + '" stroke-width="5" fill="none"/>';   // صورة أشعة على الحيطة
  s += R(60, 640, 480, 34, "#e7ecee", 2.4, 8) + R(60, 650, 480, 10, "#cfd8dc", 0) + line(90, 674, 90, FLY, INK, 6) + line(510, 674, 510, FLY, INK, 6);
  s += sitZ(t, o);
  if (o.doc !== false) {
    var dx = o.dx || 560, hand = o.hand == null ? 1 : o.hand;
    s += flip(dx, fikri(dx, 528, 1.05, t, { col: COATW, hand: hand, hx: o.hx || 90, hy: o.hy || 70 }));
    if (o.saw !== false) { var hx = dx - lerp(30, o.hx || 90, hand) * 1.05, hy = 528 + lerp(80, o.hy || 70, hand) * 1.05; s += saw(hx + 6, hy - 4, 0.8, t, o.on !== false, o.rot || -20); }
  }
  return s;
}

// ── القطاع المشترك ──
// o.cut: عمق القص في الجبس (0 لـ1)، o.through: القص عدّى الجبس والقطن (السلاح على الجلد)، o.heat، o.burn، o.wob، o.hl ('pad')
var Y_CAST = 420, Y_PAD = 520, Y_SOCK = 572, Y_SKIN = 592, Y_FAT = 626, Y_MUS = 660, Y_BONE = 800;
function sec(t, o) {
  o = o || {}; var s = paper(), bx = o.bx == null ? 320 : o.bx, cut = clamp(o.cut || 0), wob = o.wob || 0;
  var depth = o.through ? Y_SKIN - Y_CAST : cut * (Y_PAD - Y_CAST);   // لحد فين السلاح نازل
  var yb = Y_CAST + depth;   // أوطى نقطة في السلاح
  // العضمة والعضلة والدهون
  s += R(-200, Y_MUS, 1040, 300, MUSC, 2.4, 0);
  for (var i = 0; i < 14; i++) s += '<path d="M' + (-200 + i * 80) + ' ' + (Y_MUS + 20) + ' q40 ' + f(10 + 4 * Math.sin(i)) + ' 80 0" stroke="' + MUSD2 + '" stroke-width="2" fill="none"/>' + '<path d="M' + (-180 + i * 80) + ' ' + (Y_MUS + 70) + ' q40 10 80 0" stroke="' + MUSD2 + '" stroke-width="2" fill="none"/>';
  s += R(-200, Y_BONE, 1040, 90, BONE, 2.6, 40) + '<rect x="-200" y="' + Y_BONE + '" width="1040" height="90" fill="url(#hatch)" opacity=".3"/>' + R(-200, Y_BONE + 30, 1040, 30, "#e9c9a0", 1.4, 14);
  s += R(-200, Y_FAT, 1040, Y_MUS - Y_FAT, FATY, 2.2, 0);
  for (var j = 0; j < 26; j++) s += circle(-190 + j * 40, Y_FAT + 17, 10, "#f6dc92", false, 1.2);
  // الجلد: بيتموج تحت السلاح لو wob
  var sk = "M-200 " + Y_SKIN;
  for (var x = -200; x <= 840; x += 8) { var dd = Math.abs(x - bx), bump = wob * Math.exp(-dd * dd / 1800) * (10 + 6 * Math.sin(t * 47)), sh = wob * Math.exp(-dd * dd / 1800) * 6 * Math.sin(t * 47 + 1); sk += " L" + f(x + sh) + " " + f(Y_SKIN + bump); }
  sk += " L840 " + Y_FAT + " L-200 " + Y_FAT + " Z";
  var skinCol = o.burn ? lerpCol(SKINB, "#e2735a", clamp(o.burn)) : SKINB;
  s += shape(sk, skinCol, false, 2.4);
  if (o.burn) s += op(o.burn, '<ellipse cx="' + bx + '" cy="' + (Y_SKIN + 10) + '" rx="70" ry="16" fill="' + HEAT + '" opacity=".55"/>');
  // الشراب والقطن والجبس، وفيهم شق السلاح
  var gap = o.through || cut > 0 ? 36 : 0;
  var layers = function (y0, y1, col, extra) {
    var full = R(-200, y0, 1040, y1 - y0, col, 2.2, 0) + (extra || "");
    var cutTo = o.through ? Y_SKIN : (cut > 0 ? Y_CAST + depth : y0);
    if (gap > 0 && cutTo > y0) { var bot = Math.min(y1, cutTo); full += '<path d="M' + f(bx - gap / 2) + ' ' + f(y0 - 1) + ' L' + f(bx - gap / 2) + ' ' + f(bot) + ' Q' + bx + ' ' + f(bot + 8) + ' ' + f(bx + gap / 2) + ' ' + f(bot) + ' L' + f(bx + gap / 2) + ' ' + f(y0 - 1) + ' Z" fill="' + PAPER + '" stroke="' + INK + '" stroke-width="2"/>'; }
    return full;
  };
  var sockX = ""; for (var q = 0; q < 52; q++) sockX += '<path d="M' + (-200 + q * 20) + ' ' + (Y_SOCK + 4) + ' l10 12 l10 -12" stroke="#7f9ba8" stroke-width="1.6" fill="none"/>';
  s += layers(Y_SOCK, Y_SKIN, SOCK, sockX);
  var padX = ""; for (var p2 = 0; p2 < 30; p2++) padX += '<path d="M' + (-200 + p2 * 36) + ' ' + (Y_PAD + 26) + ' q8 -16 18 -4 q8 -14 18 0" stroke="' + PADD + '" stroke-width="2" fill="none"/>';
  s += layers(Y_PAD, Y_SOCK, PAD, padX);
  s += layers(Y_CAST, Y_PAD, CAST, '<rect x="-200" y="' + Y_CAST + '" width="1040" height="' + (Y_PAD - Y_CAST) + '" fill="url(#hatch)" opacity=".35"/>');
  if (o.hl) { var hy0 = o.hl === "pad" ? Y_PAD : Y_SOCK, hy1 = o.hl === "pad" ? Y_SOCK : Y_SKIN; s += '<rect x="-200" y="' + hy0 + '" width="1040" height="' + (hy1 - hy0) + '" fill="url(#glowW)" opacity="' + f(0.5 + 0.3 * Math.sin(t * 5)) + '"/>'; }
  // الحرارة
  if (o.heat) { var hk = clamp(o.heat); s += '<ellipse cx="' + bx + '" cy="' + f(yb) + '" rx="' + f(60 + 30 * hk) + '" ry="' + f(40 + 20 * hk) + '" fill="url(#glowO)" opacity="' + f(hk) + '"/>'; for (var w = 0; w < 4; w++) { var ph = (t * 0.8 + w / 4) % 1; s += op(hk * (1 - ph), '<path d="M' + f(bx - 45 + w * 30) + ' ' + f(yb - 90 - ph * 70) + ' q-8 -12 0 -24 q8 -12 0 -24" stroke="' + HEAT + '" stroke-width="3" fill="none"/>'); } }
  // نشارة الجبس
  if (o.dust) for (var dq = 0; dq < 14; dq++) { var pp = (t * 1.6 + hash(dq)) % 1, ang = -Math.PI / 2 + (hash(dq + 5) - 0.5) * 2.2; s += op(1 - pp, circle(bx + Math.cos(ang) * pp * 160, Y_CAST - 6 + Math.sin(ang) * pp * 140 + pp * pp * 80, 3 + hash(dq + 2) * 3, CAST, false, 1)); }
  // السلاح
  if (o.blade !== false) { var r = 96; s += G(bx, yb - r, 1, bladeD(r, osc(t, o.amp || 7), 36)) + R(bx - 20, yb - r - 170, 40, 170, SAWB, 2.4, 10) + '<rect x="' + (bx - 20) + '" y="' + (yb - r - 170) + '" width="40" height="170" fill="url(#hatch)" opacity=".5"/>' + circle(bx, yb - r, 14, SAWD, false, 2); }
  return s;
}
function lerpCol(a, b, k) { var A = parseInt(a.slice(1), 16), B = parseInt(b.slice(1), 16), c = [16, 8, 0].map(function (sh) { return Math.round(lerp((A >> sh) & 255, (B >> sh) & 255, k)); }); return "rgb(" + c.join(",") + ")"; }
// سهم بوزين (يمين وشمال) فوق السلاح
function dbl(x, y, w, col, k) { return op(k, arrow(x, y, x - w, y, col || ORANGE, 4, 1) + arrow(x, y, x + w, y, col || ORANGE, 4, 1)); }

// ── الرجل من الجنب كبيرة (للقص بالطول) ──
// o.bare: من غير جبس، o.pale: باهتة وناشفة، o.line: خط القص لحد فين، o.heel: الكعب منوّر
function legBig(t, o) {
  o = o || {}; var s = paper();
  var skin = o.pale ? PALE : SKINB;
  var leg = "M-120 470 L420 476 Q456 478 470 446 L486 330 Q494 300 524 304 Q552 310 552 340 L548 470 Q546 560 520 600 Q500 636 450 632 L-120 640 Z";
  if (o.bare) {
    s += shape(leg, skin, false, 2.6);
    if (o.pale) for (var i = 0; i < 26; i++) s += '<path d="M' + f(-80 + hash(i) * 560) + ' ' + f(490 + hash(i + 9) * 130) + ' l10 -4 l8 6" stroke="#c9b199" stroke-width="2" fill="none"/>';
    for (var j = 0; j < 5; j++) s += E(500 + j * 10 - 6, 300 - Math.abs(j - 2) * 4 + (o.wig ? Math.sin(t * 8 + j) * 5 : 0), 9, 12, skin, 1.8);
    return s;
  }
  s += shape(leg, CAST, false, 2.6) + '<path d="' + leg + '" fill="url(#hatch)" opacity=".25"/>';
  for (var k = 0; k < 9; k++) s += '<path d="M' + (-80 + k * 60) + ' 478 q-8 80 0 160" stroke="' + CASTD + '" stroke-width="2.2" fill="none"/>';
  for (var m = 0; m < 5; m++) s += E(500 + m * 10 - 6, 296 - Math.abs(m - 2) * 4, 9, 12, SKINB, 1.8);
  s += R(-120, 640, 0, 0, "none", 0);
  if (o.heel) s += op(o.heel, '<circle cx="512" cy="590" r="' + f(40 + 4 * Math.sin(t * 5)) + '" fill="' + HEAT + '" opacity=".35"/><circle cx="452" cy="520" r="' + f(30 + 4 * Math.sin(t * 5 + 1)) + '" fill="' + HEAT + '" opacity=".35"/>');
  if (o.line != null) s += '<path d="M-120 555 L' + f(lerp(-120, 470, clamp(o.line))) + ' 555" stroke="' + OLIVE + '" stroke-width="5" stroke-dasharray="14 10"/>';
  return s;
}

// ── قطاع عرضي في الرجل (دايرة): عضمتين، عضلة، جلد، قطن، جبس. o.cuts = الشقين، o.open = فتح النصين ──
function legRing(t, o) {
  o = o || {}; var cx = 320, cy = 580, s = paper(), op_ = clamp(o.open || 0), cuts = clamp(o.cuts || 0);
  var half = function (top) {
    var dy = (top ? -1 : 1) * op_ * 70, g = "", a0 = top ? Math.PI : 0, a1 = top ? 2 * Math.PI : Math.PI;
    var arc = function (r0, r1, col) { var p = "M" + f(cx + Math.cos(a0) * r1) + " " + f(cy + Math.sin(a0) * r1) + " A" + r1 + " " + r1 + " 0 0 1 " + f(cx + Math.cos(a1) * r1) + " " + f(cy + Math.sin(a1) * r1) + " L" + f(cx + Math.cos(a1) * r0) + " " + f(cy + Math.sin(a1) * r0) + " A" + r0 + " " + r0 + " 0 0 0 " + f(cx + Math.cos(a0) * r0) + " " + f(cy + Math.sin(a0) * r0) + " Z"; return shape(p, col, col === CAST, 2.4); };
    g += arc(150, 196, CAST) + arc(132, 150, PAD);
    return G(0, dy, 1, g);
  };
  s += circle(cx, cy, 132, SKINB, false, 2.6) + circle(cx, cy, 122, MUSC, false, 2) + circle(cx - 22, cy + 6, 40, BONE, true, 2.6) + circle(cx - 22, cy + 6, 16, "#e9c9a0", false, 1.4) + circle(cx + 56, cy + 30, 18, BONE, true, 2.2);
  if (cuts > 0 || op_ > 0) s += half(true) + half(false);
  else s += circle(cx, cy, 196, CAST, true, 2.4) + circle(cx, cy, 150, PAD, false, 2.2) + circle(cx, cy, 132, SKINB, false, 2.6) + circle(cx, cy, 122, MUSC, false, 2) + circle(cx - 22, cy + 6, 40, BONE, true, 2.6) + circle(cx - 22, cy + 6, 16, "#e9c9a0", false, 1.4) + circle(cx + 56, cy + 30, 18, BONE, true, 2.2);
  if (cuts > 0 && op_ <= 0) s += op(cuts, R(cx - 200, cy - 3, 52, 6, PAPER, 0) + R(cx + 148, cy - 3, 52, 6, PAPER, 0));
  return s;
}
// الكماشة بالعكس (فاتحة الجبس): ايدين بيتقفلوا فبيفتحوا البوز
function spreader(x, y, s, open) {
  var a = 4 + open * 14, g = "";
  g += G(0, 0, 1, R(-6, -10, 170, 20, "#9aa0a6", 2.4, 8) + R(120, -12, 70, 24, "#e0b44a", 2.2, 10), -a);
  g += G(0, 0, 1, R(-6, -10, 170, 20, "#9aa0a6", 2.4, 8) + R(120, -12, 70, 24, "#e0b44a", 2.2, 10), a);
  g += G(0, 0, 1, '<path d="M0 -6 L-70 -6 L-74 -2 L0 2 Z" fill="#b9bcc0" stroke="' + INK + '" stroke-width="2"/>', 180 + a * 1.4) + G(0, 0, 1, '<path d="M0 -2 L-70 2 L-74 6 L0 6 Z" fill="#b9bcc0" stroke="' + INK + '" stroke-width="2"/>', 180 - a * 1.4);
  return G(x, y, s, g + circle(0, 0, 9, "#7b7f85", false, 2));
}
// مقص الجبس: طرفه السفلي مدوّر
function scissors(x, y, s, open, rot) {
  var a = 6 + open * 12, g = "";
  g += G(0, 0, 1, '<path d="M0 -4 L-150 -6 Q-162 0 -150 6 L0 4 Z" fill="#c9ccd0" stroke="' + INK + '" stroke-width="2"/>', a);
  g += G(0, 0, 1, '<path d="M0 -4 L-140 -2 Q-150 4 -140 10 L0 6 Z" fill="#b9bcc0" stroke="' + INK + '" stroke-width="2"/><circle cx="-142" cy="4" r="9" fill="#c9ccd0" stroke="' + INK + '" stroke-width="2"/>', -a);
  g += G(0, 0, 1, '<path d="M0 0 L60 -10" stroke="' + INK + '" stroke-width="12" stroke-linecap="round"/><ellipse cx="82" cy="-16" rx="26" ry="16" fill="none" stroke="' + INK + '" stroke-width="8"/><ellipse cx="82" cy="-16" rx="26" ry="16" fill="none" stroke="#d24a3a" stroke-width="5"/>', a);
  g += G(0, 0, 1, '<path d="M0 0 L60 10" stroke="' + INK + '" stroke-width="12" stroke-linecap="round"/><ellipse cx="82" cy="16" rx="26" ry="16" fill="none" stroke="' + INK + '" stroke-width="8"/><ellipse cx="82" cy="16" rx="26" ry="16" fill="none" stroke="#d24a3a" stroke-width="5"/>', -a);
  return G(x, y, s, g + circle(0, 0, 7, "#7b7f85", false, 2), rot || 0);
}
// منشار النجار المدوّر
function woodSaw(x, y, s, t) {
  var g = R(-140, 60, 280, 40, "#b98a54", 2.4, 4) + '<rect x="-140" y="60" width="280" height="40" fill="url(#hatch)" opacity=".4"/>';
  g += G(0, 40, 1, bladeD(80, t * 900 % 360, 30));
  g += '<path d="M-100 -60 A110 110 0 0 1 100 -60" stroke="' + ORANGE + '" stroke-width="5" fill="none"/>' + arrow(90, -70, 104, -54, ORANGE, 5, 1);
  return G(x, y, s, g);
}
// إيد مفرودة (الكف لفوق) من الجنب
function palm(x, y, s, t, wob) {
  var g = shape("M-170 30 L-40 20 C-10 18 10 10 40 6 L150 0 C170 0 172 18 152 20 L60 26 L150 30 C170 32 168 48 150 48 L50 46 C20 60 -20 66 -60 64 L-170 70 Z", SKINB, false, 2.4);
  g += '<path d="M-20 34 q30 6 60 0" stroke="' + SKINS + '" stroke-width="2" fill="none"/>';
  if (wob) g += '<path d="M-30 ' + f(14 + 3 * Math.sin(t * 47)) + ' q30 ' + f(8 * Math.sin(t * 47)) + ' 60 0" stroke="' + SKINS + '" stroke-width="2.4" fill="none"/>';
  return G(x, y, s, R(-260, 20, 100, 56, COATW, 2.4, 8) + g);
}
// تحذير
function warn(x, y, k) { return pbub(x, y, k, shape("M0 -50 L48 36 L-48 36 Z", "#f2c94a", false, 3) + T("!", 0, 26, 52, INK, 900)); }
function thermo(x, y, lv) { return R(x - 14, y - 120, 28, 150, "#f8f2e4", 2.4, 14) + R(x - 7, y + 20 - 120 * lv, 14, 120 * lv, HEAT, 0, 7) + circle(x, y + 36, 20, HEAT, false, 2.4); }
// شخص من زمان (سيبيا)
function oldDoc(x, y, s, t, raise) {
  raise = clamp(raise || 0); var g = "";
  var arm = function (P, hand) { var d = poly(P); return '<path d="' + d + '" stroke="' + INK + '" stroke-width="20" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="' + d + '" stroke="#efe6d0" stroke-width="15" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' + hand; };
  // الإيد الشمال نازلة جنبه
  g += arm([[-34, 12], [-52, 66], [-50, 118]], circle(-50, 124, 9, "#e2c3a0", false, 2));
  // الإيد اليمين: بتترفع لفوق وصباعها ناحية اللمبة
  var ex = lerp(52, 66, raise), ey = lerp(66, 40, raise), hx = lerp(50, 60, raise), hy = lerp(118, -30, raise);
  var fing = raise > 0.3 ? '<path d="M' + f(hx) + ' ' + f(hy - 6) + ' L' + f(hx - 2) + ' ' + f(hy - 26) + '" stroke="' + INK + '" stroke-width="8" stroke-linecap="round"/><path d="M' + f(hx) + ' ' + f(hy - 6) + ' L' + f(hx - 2) + ' ' + f(hy - 26) + '" stroke="#e2c3a0" stroke-width="5" stroke-linecap="round"/>' : "";
  var right = arm([[34, 12], [ex, ey], [hx, hy]], fing + circle(hx, hy, 10, "#e2c3a0", false, 2));
  g += shape("M-46 120 Q-48 20 -30 0 Q0 -12 30 0 Q48 20 46 120 Z", "#efe6d0", true, 2.4) + shape("M-40 120 L-36 300 L-6 300 L0 140 L6 300 L36 300 L40 120 Z", "#6b5a44", false, 2.4);
  g += R(-8, -24, 16, 26, "#e2c3a0", 2, 4) + E(0, -52, 30, 34, "#e2c3a0", 2.4) + '<path d="M-30 -60 Q-26 -92 0 -92 Q26 -92 30 -60 Q14 -76 -30 -60 Z" fill="#8a7a66" stroke="' + INK + '" stroke-width="1.8"/>' + circle(10, -52, 3, INK, false, 0) + line(4, -34, 16, -34, INK, 2.2);
  g += line(-24, 2, 0, 34, INK, 1.6) + line(24, 2, 0, 34, INK, 1.6) + right;
  return G(x, y + Math.sin(t * 2) * 1.5, s, g);
}
function bulb(x, y, k, t) { return pbub(x, y, k, '<circle r="' + f(70 + 6 * Math.sin(t * 4)) + '" fill="url(#glowO)" opacity=".8"/>' + circle(0, 0, 40, "#f6e08a", false, 3) + R(-16, 36, 32, 26, "#9aa0a6", 2.4, 4) + '<path d="M-12 10 L-6 -8 L0 10 L6 -8 L12 10" stroke="' + INK + '" stroke-width="2.4" fill="none"/>'); }
function building(x, y, h, t) { var g = R(-120, -h, 240, h, "#d9e2e8", 2.6, 4) + '<rect x="-120" y="' + f(-h) + '" width="240" height="' + f(h) + '" fill="url(#hatch)" opacity=".25"/>'; for (var r = 0; r < Math.floor(h / 60); r++) for (var c = 0; c < 4; c++) g += R(-100 + c * 54, -h + 20 + r * 60, 36, 36, (hash(r * 4 + c + Math.floor(t)) > 0.5) ? "#f6e08a" : "#9fb8c8", 1.6, 2); return G(x, y, 1, g); }

// ══════════════ المشاهد ══════════════
// 0: العيادة: فكري جاي بالمنشار الشغال، وزيزو مرعوب
shot(0, camMove([330, 560, 0.95], [400, 580, 1.25]), function (u, d, t) {
  var h = ease((u - 0.2) / 1.6);
  var s = clinic(t, { scared: true, hand: h, hx: lerp(60, 110, h), hy: lerp(40, 80, h), dx: lerp(620, 560, h) });
  return s + tag("منشار؟!", 200, 300, (u - 1.2) / 0.4, ORANGE, 30) + label(380, 600, 380, 760, "جبس", OLIVE, ease((u - 2.4) / 0.6), 22);
});
// 1: اللغز: السلاح على الجبس… والجلد تحته سليم
shot(1, camMove([420, 590, 1.6], [430, 600, 1.75]), function (u, d, t) {
  var s = clinic(t, { scared: true, hx: 110, hy: 80 });
  s += qMark(460, 460, (u - 0.3) / 0.3, t, 0.5);
  return s + tag("الجبس الناشف", 330, 700, (u - 0.6) / 0.4, BLUE, 22) + tag("الجلد سليم؟", 520, 380, (u - 1.8) / 0.4, OLIVE, 22);
});
// 2: منشار النجار بيلف (✗)، ومنشار الجبس غيره
shot(2, camMove([320, 560, 1.0], [320, 560, 1.06]), function (u, d, t) {
  var s = paper() + woodSaw(320, 400, 1.3, t) + T("منشار النجار", 320, 600, 28, GREY, 800) + crossMark(320, 440, 2.6, (u - 1.4) / 0.4);
  s += pbub(340, 820, (u - 1.8) / 0.4, saw(0, 0, 1.5, t, true, 0)) + op(ease((u - 2.0) / 0.4), T("منشار الجبس", 320, 930, 28, BLUE, 900));
  return s + tag("مش بيلف", 320, 230, (u - 1.0) / 0.4, ORANGE, 30);
});
// 3: السلاح قريب: دايرة مسننة بتتهز لقدام ولورا شوية صغيرين
shot(3, camMove([320, 540, 1.1], [320, 540, 1.2]), function (u, d, t) {
  var a = 3 + 6 * ease((u - 1.6) / 0.5);
  var s = paper() + G(320, 560, 1, bladeD(170, osc(t * 0.12, a) * 3, 44)) + R(300, 720, 40, 220, SAWB, 2.4, 10);
  s += op(ease((u - 1.8) / 0.5), '<path d="M220 340 A240 240 0 0 1 420 340" stroke="' + ORANGE + '" stroke-width="5" fill="none"/>' + arrow(260, 328, 214, 346, ORANGE, 5, 1) + arrow(380, 328, 426, 346, ORANGE, 5, 1));
  s += label(440, 450, 470, 330, "سنان", OLIVE, ease((u - 0.6) / 0.6), 22);
  return s + tag("بتتهز ↔", 320, 250, (u - 2.4) / 0.4, ORANGE, 28);
});
// 4: أكتر من ١٠٬٠٠٠ هزة في الدقيقة
shot(4, camMove([320, 560, 1.05], [320, 560, 1.12]), function (u, d, t) {
  var s = paper() + G(320, 560, 1, bladeD(150, osc(t, 9), 40)) + R(300, 700, 40, 220, SAWB, 2.4, 10);
  for (var i = 0; i < 3; i++) s += op(0.25, G(320, 560, 1, bladeD(150, osc(t + i * 0.01, 9) + (i - 1) * 4, 40)));
  var n = counter(u, 0.3, 1.8, 0, 10000);
  return s + T("أكتر من", 320, 230, 28, GREY, 800) + numBox(ar(n.toLocaleString("en")).replace(/,/g, "٬"), 320, 300, 1, 34) + T("مرة في الدقيقة", 320, 380, 28, INK, 800);
});
// 5: القطاع: السلاح بياكل الجبس الناشف حتة حتة
shot(5, camMove([320, 520, 1.0], [320, 510, 1.1]), function (u, d, t) {
  var s = sec(t, { cut: 0.15 + 0.6 * ease((u - 0.4) / 3.0), dust: true });
  s += label(120, 440, 60, 330, "جبس ناشف", BLUE, ease((u - 0.2) / 0.6), 22) + dbl(320, 210, 70, ORANGE, ease((u - 1.0) / 0.4));
  return s + tag("حتة حتة", 500, 300, (u - 2.4) / 0.4, ORANGE, 24);
});
// 6: السلاح على الجلد: الجلد بيتهز معاه ويرجع
shot(6, camMove([320, 590, 1.6], [320, 600, 1.75]), function (u, d, t) {
  var s = sec(t, { through: true, wob: ease((u - 0.8) / 0.6), amp: 7 });
  s += tag("جلد مرن", 320, 840, (u - 0.6) / 0.4, OLIVE, 22);
  return s + dbl(320, 470, 60, ORANGE, ease((u - 2.0) / 0.4)) + tag("بيتهز معاه", 320, 370, (u - 2.4) / 0.4, ORANGE, 20);
});
// 7: مفيش حاجة ثابتة يقطعها
shot(7, camMove([320, 600, 1.75], [320, 600, 1.6]), function (u, d, t) {
  var s = sec(t, { through: true, wob: 1 });
  return s + check(480, 470, (u - 1.4) / 0.4) + tag("مفيش حاجة ثابتة", 260, 720, (u - 0.4) / 0.4, ORANGE, 20);
});
// 8: الدكتور حاطط السلاح على كف إيده… ومفيش حاجة
shot(8, camMove([320, 560, 1.0], [320, 560, 1.1]), function (u, d, t) {
  var on = ease((u - 0.3) / 0.8);
  var s = paper() + palm(380, 640, 1.3, t, u > 1.2);
  s += saw(lerp(300, 300, on), lerp(420, 548, on), 1.5, t, true, -10);
  s += check(140, 380, (u - 2.6) / 0.4);
  return s + tag("على الكف!", 330, 280, (u - 1.0) / 0.4, OLIVE, 28) + T("⚠ الدكتور بس", 470, 900, 22, GREY, 800);
});
// 9: تحت الجبس: قطن وشراب قماش بيحموا الجلد
shot(9, camMove([320, 560, 1.4], [320, 560, 1.5]), function (u, d, t) {
  var s = sec(t, { cut: 0.3, hl: u < 2.4 ? "pad" : "sock" });
  s += label(120, 546, 70, 470, "قطن", OLIVE, ease((u - 0.8) / 0.6), 22) + label(480, 582, 540, 690, "شراب قماش", OLIVE, ease((u - 2.0) / 0.6), 20);
  return s + tag("حماية", 320, 760, (u - 3.2) / 0.4, BLUE, 24);
});
// 10: مش بيجرّه زي السكينة (✗)
shot(10, camMove([300, 540, 1.0], [300, 540, 1.06]), function (u, d, t) {
  var s = legBig(t, {}), p = ((u * 0.5) % 1);
  var knife = R(0, -12, 180, 24, "#c9ccd0", 2.4, 4) + '<path d="M0 -12 L-40 0 L0 12 Z" fill="#c9ccd0" stroke="' + INK + '" stroke-width="2"/>' + R(180, -14, 90, 28, "#6b4a2e", 2.4, 8);
  s += G(lerp(400, -40, p), 470, 1, knife, -12) + '<path d="M' + f(lerp(380, -60, p)) + ' 480 L420 480" stroke="' + INK + '" stroke-width="2" stroke-dasharray="6 6" opacity=".5"/>';
  return s + crossMark(200, 420, 2.4, (u - 1.2) / 0.4) + tag("مش زي السكينة", 320, 250, (u - 0.4) / 0.4, ORANGE, 26);
});
// 11: يدوس ويرفع… على خط مستقيم
shot(11, camMove([300, 540, 1.0], [300, 540, 1.06]), function (u, d, t) {
  var step = 70, k = clamp(u / (d - 0.4)) * 6, n = Math.floor(k), fr = k - n, x = -60 + (n + ease(Math.min(1, fr * 2))) * step;
  var down = fr > 0.5 ? Math.sin((fr - 0.5) / 0.5 * Math.PI) : 0;
  var s = legBig(t, { line: (x + 120) / 590 });
  for (var i = 0; i <= n; i++) s += R(-60 + i * step - 3, 548, 6, 14, INK, 0);
  s += saw(x + 22, 470 + 70 * down, 1.1, t, true, -90);
  s += op(down, arrow(x + 110, 380, x + 110, 440, ORANGE, 5, 1));
  return s + tag("يدوس ويرفع", 300, 260, (u - 0.2) / 0.4, ORANGE, 26) + label(200, 555, 240, 720, "خط مستقيم", OLIVE, ease((u - 1.2) / 0.6), 22);
});
// 12: لو فضل في مكان واحد… بيسخن من الاحتكاك
shot(12, camMove([320, 500, 1.2], [320, 520, 1.3]), function (u, d, t) {
  var h = ease((u - 0.8) / 2.6), s = sec(t, { cut: 0.6, heat: h });
  s += G(0, 0, 1, thermo(560, 330, 0.2 + 0.7 * h));
  return s + tag("مكان واحد", 160, 270, (u - 0.2) / 0.4, ORANGE, 24) + tag("احتكاك = سخونة", 300, 780, (u - 2.6) / 0.4, BLUE, 22);
});
// 13: السخونة هي الخطر: حرق خفيف لو استعجل
shot(13, camMove([320, 560, 1.3], [320, 590, 1.45]), function (u, d, t) {
  var s = sec(t, { through: true, heat: 1, burn: ease((u - 1.2) / 1.6) });
  s += warn(520, 380, (u - 0.3) / 0.4);
  return s + tag("حرق خفيف", 320, 720, (u - 2.2) / 0.4, ORANGE, 24);
});
// 14: يقص على جنب الرجل، بعيد عن العضم البارز (الكعب)
shot(14, camMove([300, 520, 1.0], [360, 520, 1.12]), function (u, d, t) {
  var s = legBig(t, { line: ease((u - 0.4) / 1.6), heel: ease((u - 2.2) / 0.5) });
  s += label(120, 555, 80, 720, "على الجنب", OLIVE, ease((u - 0.8) / 0.6), 22);
  return s + crossMark(512, 600, 1.2, (u - 2.8) / 0.4) + label(530, 610, 560, 740, "الكعب", ORANGE, ease((u - 2.4) / 0.6), 22);
});
// 15: خطين على الجنبين… والجبس يتفتح نصين
shot(15, camMove([320, 580, 1.0], [320, 580, 1.08]), function (u, d, t) {
  var c = ease((u - 0.3) / 0.8), o = ease((u - 1.8) / 0.8) * 0.4;
  var s = legRing(t, { cuts: c, open: o });
  s += op(c, G(100, 580, 1, bladeD(30, osc(t, 8), 18)) + G(540, 580, 1, bladeD(30, osc(t, 8), 18)));
  return s + tag("خطين", 320, 300, (u - 0.4) / 0.4, ORANGE, 28) + tag("نصين", 320, 880, (u - 2.0) / 0.4, OLIVE, 28);
});
// 16: الكماشة بالعكس بتفتح الشق
shot(16, camMove([360, 580, 1.0], [380, 580, 1.08]), function (u, d, t) {
  var o = ease((u - 1.4) / 1.6);
  var s = legRing(t, { cuts: 1, open: 0.1 + 0.6 * o });
  s += spreader(510, 580, 1, o);
  s += op(o, arrow(320, 440, 320, 380, ORANGE, 5, 1) + arrow(320, 720, 320, 780, ORANGE, 5, 1));
  return s + label(600, 580, 560, 820, "الكماشة", OLIVE, ease((u - 0.4) / 0.6), 22) + tag("بتفتح", 320, 240, (u - 2.4) / 0.4, ORANGE, 26);
});
// 17: المقص بطرف مدوّر بيقص القطن
shot(17, camMove([300, 560, 1.0], [300, 560, 1.06]), function (u, d, t) {
  var s = legBig(t, { bare: true }), p = ease((u - 0.3) / (d - 0.8));
  s += '<path d="M-120 470 L' + f(lerp(470, -120, p)) + ' 474 L' + f(lerp(470, -120, p)) + ' 500 Q300 520 -120 520 Z" fill="' + PAD + '" stroke="' + INK + '" stroke-width="2"/>';
  s += scissors(lerp(500, -20, p) + 150, 488, 1, 0.5 + 0.5 * Math.sin(t * 8), 0);
  s += inset(470, 300, 80, '<circle cx="0" cy="0" r="30" fill="#c9ccd0" stroke="' + INK + '" stroke-width="3"/>' + T("مدوّر", 0, 64, 20, OLIVE, 900), (u - 1.4) / 0.4);
  return s + tag("مبيجرحش", 200, 260, (u - 2.6) / 0.4, OLIVE, 26);
});
// 18: الرجل طالعة سليمة… بس باهتة وناشفة
shot(18, camMove([300, 520, 1.0], [360, 480, 1.1]), function (u, d, t) {
  var s = legBig(t, { bare: true, pale: u > 1.6, wig: true });
  return s + check(160, 360, (u - 0.4) / 0.4) + tag("سليمة", 300, 260, (u - 0.6) / 0.4, OLIVE, 26) + tag("باهتة وناشفة", 280, 740, (u - 2.0) / 0.4, GREY, 24);
});
// 19: زمان (قبل الأربعينات): مقصات تقيلة وسكاكين
shot(19, camMove([320, 560, 1.0], [320, 560, 1.08]), function (u, d, t) {
  var s = '<rect x="-600" y="-600" width="1840" height="2000" fill="' + SEPIA + '"/><rect x="-600" y="-600" width="1840" height="2000" fill="url(#grid)" opacity=".5"/>' + legBig(t, {}).replace(/<rect x="-600"[^>]*>/g, "");
  s += scissors(330 + 20 * Math.sin(t * 3), 420, 1.6, 0.5 + 0.5 * Math.sin(t * 3), -15);
  s += G(120, 760, 1, R(0, -12, 180, 24, "#c9ccd0", 2.4, 4) + R(180, -14, 90, 28, "#6b4a2e", 2.4, 8), -20 + 6 * Math.sin(t * 2));
  s += op(0.18, '<rect x="-600" y="-600" width="1840" height="2000" fill="#6b4a2e"/>');
  return s + tag("قبل الأربعينات", 320, 250, (u - 0.3) / 0.4, BLUE, 28) + tag("وساعات بيعوّر", 330, 900, (u - 3.6) / 0.4, ORANGE, 22);
});
// 20: هومر سترايكر: ليه يلف؟ خليه يتهز
shot(20, camMove([320, 560, 1.0], [320, 540, 1.08]), function (u, d, t) {
  var s = '<rect x="-600" y="-600" width="1840" height="2000" fill="' + SEPIA + '"/>' + paper().replace(/fill="#ede4cf"/, 'fill="' + SEPIA + '"') + oldDoc(170, 560, 1.4, t, ease((u - 1.4) / 0.6)) + bulb(170, 360, (u - 1.6) / 0.4, t);
  var k1 = ease((u - 2.4) / 0.5), k2 = ease((u - 3.8) / 0.5);
  s += op(k1, '<path d="M420 360 A70 70 0 1 1 419 360" stroke="' + GREY + '" stroke-width="5" fill="none"/>' + arrow(430, 362, 410, 360, GREY, 5, 1)) + crossMark(440, 430, 1.4, (u - 3.0) / 0.4);
  s += op(k2, '<path d="M360 700 L400 660 L440 700 L480 660 L520 700" stroke="' + ORANGE + '" stroke-width="6" fill="none"/>' + G(440, 620, 1, bladeD(40, osc(t, 10), 20)));
  return s + tag("هومر سترايكر", 170, 900, (u - 0.6) / 0.4, BLUE, 24) + tag("خليه يتهز", 440, 800, (u - 4.2) / 0.4, ORANGE, 24);
});
// 21: الفكرة بقت شركة كبيرة… شايلة اسمه
shot(21, camMove([320, 600, 0.9], [320, 560, 1.0]), function (u, d, t) {
  var h = lerp(60, 520, ease((u - 0.3) / 2.4));
  var s = paper() + line(-200, 860, 840, 860, INK, 3) + building(320, 860, h, t) + building(110, 860, h * 0.5, t + 3) + building(530, 860, h * 0.6, t + 7);
  s += op(ease((u - 2.6) / 0.5), R(220, 860 - h - 70, 200, 56, "#f8f2e4", 2.6, 10) + T("Stryker", 320, 860 - h - 30, 34, BLUE, 900));
  s += pbub(140, 260, (u - 1.2) / 0.4, G(0, 0, 0.9, globe(0, 0, 60, t)));
  return s + tag("لحد النهارده", 470, 250, (u - 3.6) / 0.4, ORANGE, 24);
});
// 22: «ولو وصلت لحد هنا متنساش تدوس لايك وتابعنا»: لايك الأول، وبعدين الإيد بتدوس «متابعة»
shot(22, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var tap = 2.1, pr = u > tap, s = paper() + pageCard(t, pr, pop((u - 0.1) / 0.4));
  var lk = pop((u - 1.3) / 0.4); if (lk > 0) { s += G(170, 945, lk, circle(0, 0, 58, FBB, false, 3) + shape("M-26 -4 L-10 -4 L-10 30 L-26 30 Z M-6 -4 L4 -30 C8 -40 22 -36 18 -22 L14 -8 L30 -8 C40 -8 42 2 38 10 L30 28 C28 32 24 32 20 32 L-6 30 Z", "#fff", false, 2.4)); for (var i = 0; i < 4; i++) { var q = (t * 0.8 + i / 4) % 1; s += op(lk * (1 - q), heart(170 + Math.sin(i * 2 + t) * 30, 880 - q * 160, 0.7, "#e0424b")); } }
  var hp = ease((u - (tap - 0.6)) / 0.6) - ease((u - (tap + 0.4)) / 0.5), hx = lerp(600, 470, hp), hy = lerp(900, 670, hp) + (u > tap - 0.1 && u < tap + 0.1 ? 8 : 0);
  if (hp > 0.01) s += G(hx, hy, 1.1, shape("M0 0 L-8 -60 C-10 -76 8 -78 10 -62 L14 -20 L18 -30 C22 -44 38 -40 36 -26 L40 -30 C46 -42 60 -36 58 -22 L62 -24 C68 -34 82 -28 80 -14 L74 40 C70 60 54 70 34 70 L12 70 C0 60 -6 40 0 0 Z", SKINB, false, 2.4), -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap) / 0.4), 6, 170);
  return s;
});
