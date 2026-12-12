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
// 22: «لو وصلت لحد هنا، متنساش تدوس لايك وتتابعنا»: صفحة بشكل صفحة المستخدم، والإيد بتدوس «متابعة»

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
