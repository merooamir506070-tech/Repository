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
// شخصية زيزو من فيديو الإغماء (هيكل بمفاصل من الجنب، وشه لليمين)
function smoothP(P) { var d = "M" + f(P[0][0]) + " " + f(P[0][1]); for (var i = 0; i < P.length - 1; i++) { var p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(P.length - 1, i + 2)]; d += " C" + f(p1[0] + (p2[0] - p0[0]) / 6) + " " + f(p1[1] + (p2[1] - p0[1]) / 6) + " " + f(p2[0] - (p3[0] - p1[0]) / 6) + " " + f(p2[1] - (p3[1] - p1[1]) / 6) + " " + f(p2[0]) + " " + f(p2[1]); } return d; }
var FSHIRT = "#3f8f8a", FPANTS = "#6b5a45", BRAINC = "#e9a3a0", VEIN = "#4a6fa8", NERVE = "#e8b923", BLOOD2 = "#c8382c";
var GROUND = 780;
// ══ الشخص: هيكل بمفاصل من الجنب، وشه لليمين. (x, y) = الوسط (الحوض). P زوايا بالدرجات (0 يمين، 90 تحت، -90 فوق) ══
var LEN = { th: 46, sh: 44, to: 60, ua: 30, fa: 28, nk: 7, hr: 12 };
function dir(a) { a = a * Math.PI / 180; return [Math.cos(a), Math.sin(a)]; }
function add(p, a, l) { var d = dir(a); return [p[0] + d[0] * l, p[1] + d[1] * l]; }
var POSE = {
  STAND: { tr: -90, th1: 92, sh1: 90, th2: 86, sh2: 90, ua1: 96, fa1: 100, ua2: 84, fa2: 92, hd: 0 },
  WALK:  { tr: -88, th1: 70, sh1: 95, th2: 108, sh2: 120, ua1: 115, fa1: 95, ua2: 70, fa2: 60, hd: 0 },
  DIZZY: { tr: -98, th1: 95, sh1: 92, th2: 82, sh2: 92, ua1: -50, fa1: -170, ua2: 100, fa2: 110, hd: 12 },
  FALL1: { tr: -120, th1: 50, sh1: 125, th2: 60, sh2: 120, ua1: 150, fa1: 160, ua2: 30, fa2: 40, hd: 30 },
  LIE:   { tr: -180, th1: 0, sh1: 0, th2: -3, sh2: 2, ua1: 6, fa1: 2, ua2: 4, fa2: 0, hd: 0 },
  LEGSUP:{ tr: -180, th1: -30, sh1: -6, th2: -32, sh2: -8, ua1: 6, fa1: 2, ua2: 4, fa2: 0, hd: 0 },
  SIDE:  { tr: -180, th1: -8, sh1: 165, th2: 2, sh2: 3, ua1: 160, fa1: 20, ua2: 20, fa2: 30, hd: 150 },
  SIT:   { tr: -80, th1: -12, sh1: 72, th2: -6, sh2: 78, ua1: 40, fa1: -15, ua2: 50, fa2: 0, hd: 0 },
  KNEEL: { tr: -80, th1: 2, sh1: 90, th2: 95, sh2: 180, ua1: 70, fa1: 40, ua2: 80, fa2: 50, hd: 15 },
  CPR:   { tr: -45, th1: 92, sh1: 180, th2: 88, sh2: 180, ua1: 80, fa1: 80, ua2: 76, fa2: 76, hd: 30 },
  LIFT:  { tr: -70, th1: 2, sh1: 90, th2: 95, sh2: 180, ua1: 10, fa1: -30, ua2: 0, fa2: -40, hd: 10 },
  TENSE: { tr: -90, th1: 100, sh1: 90, th2: 80, sh2: 90, ua1: 75, fa1: -95, ua2: 105, fa2: -85, hd: 0 },
  PHONE: { tr: -88, th1: 92, sh1: 90, th2: 86, sh2: 90, ua1: 70, fa1: -110, ua2: 90, fa2: 95, hd: 0 }
};
function lerpPose(A, B, k) { var o = {}; for (var key in A) o[key] = lerp(A[key], B[key], k); return o; }
function joints(P) {
  var H = [0, 0], K1 = add(H, P.th1, LEN.th), A1 = add(K1, P.sh1, LEN.sh), K2 = add(H, P.th2, LEN.th), A2 = add(K2, P.sh2, LEN.sh);
  var S = add(H, P.tr, LEN.to), N = add(S, P.tr, LEN.nk), C = add(N, P.tr + P.hd * 0.3, LEN.hr);
  var E1 = add(S, P.ua1, LEN.ua), W1 = add(E1, P.fa1, LEN.fa), E2 = add(S, P.ua2, LEN.ua), W2 = add(E2, P.fa2, LEN.fa);
  return { H: H, K1: K1, A1: A1, K2: K2, A2: A2, S: S, N: N, C: C, E1: E1, W1: W1, E2: E2, W2: W2 };
}
function limb(a, b, c, w, col, op_) { var d = "M" + f(a[0]) + " " + f(a[1]) + " L" + f(b[0]) + " " + f(b[1]) + " L" + f(c[0]) + " " + f(c[1]); return '<g opacity="' + f(op_ == null ? 1 : op_) + '"><path d="' + d + '" stroke="' + INK + '" stroke-width="' + f(w + 3) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="' + d + '" stroke="' + col + '" stroke-width="' + f(w) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>'; }
function shoe(p, a) { var d = dir(a); return '<ellipse cx="' + f(p[0] + d[0] * 6) + '" cy="' + f(p[1] + d[1] * 6) + '" rx="10" ry="5" transform="rotate(' + f(a) + ' ' + f(p[0] + d[0] * 6) + ' ' + f(p[1] + d[1] * 6) + ')" fill="#2a2622" stroke="' + INK + '" stroke-width="1.5"/>'; }
function headG(o, rot) {
  var g = (o.xray ? '<circle r="12" fill="#e8f0f2" stroke="#2a2622" stroke-width="1.8" opacity=".6"/>' : circle(0, 0, 12, o.pale ? "#e6d3c4" : SKINB, false, 1.8)), fik = o.who === "fikri";
  if (fik) g += '<path d="M-12 1 C-15 -10 -8 -17 1 -16 C7 -16 11 -12 12 -7 L8 -10 L5 -6 L2 -12 L-2 -7 L-4 -13 L-7 -6 L-9 -2 Z" fill="' + HAIRC + '" stroke="' + INK + '" stroke-width="1.4" stroke-linejoin="round"/>';
  else g += '<path d="M-12 2 C-14 -9 -7 -15 2 -14 C8 -14 12 -10 12 -6 C6 -8 0 -8 -3 -4 C-6 -1 -8 2 -12 2 Z" fill="' + HAIRC + '" stroke="' + INK + '" stroke-width="1.4"/>';
  g += circle(-2, 2, 3, o.pale ? "#e6d3c4" : SKINB, false, 1.2);
  var eo = o.eyes == null ? 1 : o.eyes;
  if (eo > 0.5) g += circle(6.5, -2, 1.7, INK, false, 0); else g += '<path d="M4.5 -1.5 q2 1.6 4 0" stroke="' + INK + '" stroke-width="1.4" fill="none"/>';
  g += '<path d="M4 -6 l5 -0.6" stroke="' + INK + '" stroke-width="1.3"/><path d="M11.6 -1 l2 3.6 l-2.2 0.4" stroke="' + INK + '" stroke-width="1.3" fill="' + SKINB + '"/>';
  g += o.mouth ? '<ellipse cx="8" cy="6.5" rx="1.8" ry="1.4" fill="' + INK + '"/>' : '<path d="M6 6.5 h4" stroke="' + INK + '" stroke-width="1.3"/>';
  if (fik) g += '<circle cx="7" cy="-2" r="4" fill="none" stroke="' + INK + '" stroke-width="1.3"/><path d="M3 -2 h-5" stroke="' + INK + '" stroke-width="1.1"/><path d="M-7 -8 L-1 -1" stroke="' + ORANGE + '" stroke-width="2.4" stroke-linecap="round"/>';
  if (o.xray) g += '<ellipse cx="-1" cy="-3" rx="9" ry="7" fill="' + (o.brainCol || BRAINC) + '" stroke="' + INK + '" stroke-width="1.2" opacity=".95"/><path d="M-6 -4 q2 -3 4 0 q2 3 4 0 q2 -3 4 0 M-6 0 q3 -2 6 0 q3 2 6 0" stroke="' + INK + '" stroke-width=".8" fill="none" opacity=".6"/>';
  return '<g transform="rotate(' + f(rot) + ')">' + g + '</g>';
}
// o: {who: "zizo"|"fikri", flip, eyes (0 مقفولة، 1 مفتوحة), xray, brain (0..1 قد إيه المخ واخد دم), pool (0..1 الدم متجمع في الرجلين), wide (العروق واسعة)، flow (حركة الدم)، t، coat}
// ── رسم الشخص بشكل حقيقي: أطراف مخروطية، جسم بقميص وبنطلون، جزمة، إيد بصوابع، وش من الجنب ──
function perp(a) { return dir(a + 90); }
function taperPath(a, b, w1, w2) { var ang = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI, n = perp(ang); return "M" + f(a[0] + n[0] * w1 / 2) + " " + f(a[1] + n[1] * w1 / 2) + " L" + f(b[0] + n[0] * w2 / 2) + " " + f(b[1] + n[1] * w2 / 2) + " L" + f(b[0] - n[0] * w2 / 2) + " " + f(b[1] - n[1] * w2 / 2) + " L" + f(a[0] - n[0] * w1 / 2) + " " + f(a[1] - n[1] * w1 / 2) + " Z"; }
// طرف من حتتين (فخد + رجل، أو دراع + ساعد) بخط بره بس، من غير خطوط جوه عند المفصل
function limb2(a, b, c, w1, w2, w3, col) {
  var p1 = taperPath(a, b, w1, w2), p2 = taperPath(b, c, w2, w3), cA = '<circle cx="' + f(a[0]) + '" cy="' + f(a[1]) + '" r="' + f(w1 / 2) + '"', cB = '<circle cx="' + f(b[0]) + '" cy="' + f(b[1]) + '" r="' + f(w2 / 2) + '"';
  var ol = ' fill="' + INK + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>', fi = ' fill="' + col + '"/>';
  return '<path d="' + p1 + '"' + ol + '<path d="' + p2 + '"' + ol + cA + ol + cB + ol + '<path d="' + p1 + '"' + fi + '<path d="' + p2 + '"' + fi + cA + fi + cB + fi + '<path d="' + p2 + '" fill="url(#hatch)" opacity=".5"/>';
}
function shoeR(p, a, col) {   // جزمة: a اتجاه مقدمة الرجل
  var g = '<path d="M-5 -6 C2 -9 8 -7 14 -4 C22 -3 27 0 27 4 L27 6 L-6 6 C-8 2 -7 -3 -5 -6 Z" fill="' + (col || "#2b2a2a") + '" stroke="' + INK + '" stroke-width="1.6" stroke-linejoin="round"/><path d="M-6 4 H27" stroke="#777" stroke-width="1.6"/>';
  return G(p[0], p[1], 1, g, a);
}
function handR(p, a, skin) {   // إيد: a اتجاه الصوابع
  var g = '<path d="M-2 -4.5 C5 -6 11 -4 13 -1 C14 2 11 5 5 5 C1 5 -2 3 -2 0 Z" fill="' + skin + '" stroke="' + INK + '" stroke-width="1.4"/><path d="M2 -4 C5 -9 9 -9 9 -6" fill="' + skin + '" stroke="' + INK + '" stroke-width="1.3"/><path d="M6 -1 h6 M6 2 h5" stroke="' + INK + '" stroke-width=".8" opacity=".5"/>';
  return G(p[0], p[1], 1, g, a);
}
function headR(o, rot) {   // راس حقيقية من الجنب، الوش ناحية +x
  var fik = o.who === "fikri", sk = o.pale ? "#ead6c6" : SKINB, eo = o.eyes == null ? 1 : o.eyes, g = "";
  g += '<path d="M-10 -7 C-9 -14 -2 -17 4 -16 C10 -15 13 -10 13 -4 L13.5 -1 L16 3 L13.5 4 L13.5 6 C13 7 12.5 8 13 9 C12 11 10 13 6 13 C3 13 1 12 -1 10 C-4 10 -8 8 -10 4 C-12 0 -11 -4 -10 -7 Z" fill="' + sk + '" stroke="' + INK + '" stroke-width="1.5" stroke-linejoin="round"/>';
  g += '<path d="M-1 10 C2 9.5 5 10 7.5 9" stroke="' + INK + '" stroke-width=".9" fill="none" opacity=".45"/>';   // خط الفك
  g += '<path d="M-3 -2 C-1 -4 2 -3 2 0 C2 3 0 5 -2 4 C-3 3 -4 1 -3 -2 Z" fill="' + sk + '" stroke="' + INK + '" stroke-width="1.1"/><path d="M-1.5 -0.5 q1.5 0.5 1 2.5" stroke="' + INK + '" stroke-width=".8" fill="none"/>';   // ودن
  if (eo > 0.5) g += '<path d="M6.5 -3.2 q2.6 -1.6 5 0 q-2.4 1.4 -5 0 Z" fill="#fff" stroke="' + INK + '" stroke-width=".9"/>' + circle(9.6, -3.1, 1.25, "#3a2a20", false, 0);
  else g += '<path d="M6.5 -2.8 q2.6 1.4 5 -0.2" stroke="' + INK + '" stroke-width="1.1" fill="none"/>';
  g += '<path d="M6 -6.5 q3 -1.3 6.5 -0.3" stroke="' + HAIRC + '" stroke-width="1.5" fill="none" stroke-linecap="round"/>';
  g += o.mouth ? '<path d="M11 7 q1.5 1 2.6 0" stroke="' + INK + '" stroke-width="1.1" fill="#7a3a33"/>' : '<path d="M10.5 7 q1.6 0.5 3 -0.2" stroke="#9a5a4a" stroke-width="1.1" fill="none"/>';
  if (fik) g += '<path d="M-11 -2 C-13 -10 -8 -18 1 -18 C6 -19 11 -16 13 -11 L10 -12 L11 -9 L7 -11 L6 -8 L3 -12 L1 -8 L-2 -12 L-3 -7 L-6 -10 L-6 -4 L-9 -7 Z" fill="' + HAIRC + '" stroke="' + INK + '" stroke-width="1.2" stroke-linejoin="round"/>' +
    '<circle cx="9.5" cy="-3" r="3.6" fill="none" stroke="' + INK + '" stroke-width="1.2"/><path d="M6 -3.3 L-2 -2" stroke="' + INK + '" stroke-width="1"/><path d="M-7 -9 L0 -3" stroke="' + ORANGE + '" stroke-width="2.2" stroke-linecap="round"/><path d="M-7 -9 l-1.4 -1.2" stroke="' + INK + '" stroke-width="2.2" stroke-linecap="round"/>';
  else g += '<path d="M-11 0 C-13 -9 -7 -17 2 -17 C8 -17 12 -14 13 -9 C9 -11 4 -11 1 -8 C-2 -6 -4 -6 -5 -3 C-6 -1 -8 1 -11 0 Z" fill="' + HAIRC + '" stroke="' + INK + '" stroke-width="1.2"/>' + '<path d="M13.4 2 C13 6 11 9 7.5 10" stroke="' + INK + '" stroke-width=".6" fill="none" opacity=".35"/>';
  return '<g transform="rotate(' + f(rot) + ')">' + g + '</g>';
}
function zPerson(x, y, s, P, o) {
  o = o || {}; var J = joints(P), fik = o.who === "fikri", sh = o.coat ? COAT : (fik ? FSHIRT : SHIRT), pa = fik ? FPANTS : PANTS, skin = o.pale ? "#ead6c6" : SKINB, g = "";
  var shD = o.coat ? "#dcd8cc" : (fik ? "#357a75" : "#44698c"), paD = fik ? "#5a4b3a" : "#333e4e";
  // دراع ورجل بعيدين (لون أغمق شوية)
  g += limb2(J.S, J.E2, J.W2, 10, 8.5, 7, shD) + handR(J.W2, P.fa2, o.pale ? "#dcc6b6" : "#e6b896");
  g += limb2(J.H, J.K2, J.A2, 18, 13, 9, paD) + shoeR(J.A2, P.sh2 - 90);
  // الجسم: من الحوض للكتف، ضهر وصدر
  var ax = dir(P.tr), fw = dir(P.tr + 90), at = function (u, v) { return [J.H[0] + ax[0] * u + fw[0] * v, J.H[1] + ax[1] * u + fw[1] * v]; };
  var BK = [[0, -12], [12, -12], [24, -10], [40, -13], [52, -13], [60, -10]], FR = [[63, 9], [56, 13], [44, 14.5], [30, 12], [16, 11.5], [4, 12], [-3, 8]];
  var tp = BK.concat(FR).map(function (q) { return at(q[0], q[1]); }), d = smoothP(tp.concat([tp[0]])) + " Z";
  g += '<path d="' + d + '" fill="' + sh + '" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/>';
  g += '<path d="' + d + '" fill="url(#hatch)" opacity=".35"/>';
  // البنطلون عند الوسط
  var pd = smoothP([at(8, -12.5), at(0, -12.5), at(-6, -9), at(-6, 9), at(0, 12.5), at(8, 12)]);
  g += '<path d="' + pd + ' Z" fill="' + pa + '" stroke="' + INK + '" stroke-width="2"/>';
  if (o.belt !== 0) g += '<path d="M' + f(at(8, -12.6)[0]) + ' ' + f(at(8, -12.6)[1]) + ' L' + f(at(8, 12.2)[0]) + ' ' + f(at(8, 12.2)[1]) + '" stroke="#3a2a20" stroke-width="3.4"/>' + R(at(8, 9)[0] - 2.5, at(8, 9)[1] - 2.5, 5, 5, "#c9b27a", 1);
  else g += '<path d="M' + f(at(9, 4)[0]) + ' ' + f(at(9, 4)[1]) + ' l' + f(fw[0] * 10 + ax[0] * 6) + ' ' + f(fw[1] * 10 + ax[1] * 6) + '" stroke="#3a2a20" stroke-width="3" stroke-linecap="round"/>';
  // زراير وياقة
  if (!o.coat) for (var b = 0; b < 4; b++) g += circle(at(20 + b * 10, 11.5)[0], at(20 + b * 10, 11.5)[1], 1, INK, false, 0);
  var c1 = at(60, 8), c2 = at(54, 13), c3 = at(62, 2);
  g += o.collar === 0 ? '<path d="M' + f(c1[0]) + ' ' + f(c1[1]) + ' L' + f(c2[0]) + ' ' + f(c2[1]) + '" stroke="' + INK + '" stroke-width="1.4" fill="none"/>' : '<path d="M' + f(c3[0]) + ' ' + f(c3[1]) + ' L' + f(c2[0]) + ' ' + f(c2[1]) + ' L' + f(c1[0]) + ' ' + f(c1[1]) + ' Z" fill="' + shD + '" stroke="' + INK + '" stroke-width="1.4"/>';
  if (o.coat) { var s1 = at(58, 4), s2 = at(40, 12), s3 = at(28, 13); g += '<path d="M' + f(s1[0]) + ' ' + f(s1[1]) + ' Q' + f(s2[0]) + ' ' + f(s2[1]) + ' ' + f(s3[0]) + ' ' + f(s3[1]) + '" stroke="#444" stroke-width="2.2" fill="none"/>' + circle(s3[0], s3[1], 3.4, "#999", false, 1.2) + R(at(42, 6)[0] - 4, at(42, 6)[1] - 2, 8, 6, "#5b7fa3", 1); }
  // رقبة وراس
  var n0 = at(60, 1), n1 = add(J.N, P.tr, 2);
  g += '<path d="' + taperPath(n0, n1, 11, 9.5) + '" fill="' + skin + '" stroke="' + INK + '" stroke-width="1.6"/>';
  g += G(J.C[0], J.C[1], 1, headR(o, P.tr + 90 + P.hd));
  // رجل قريبة ودراع قريب
  g += limb2(J.H, J.K1, J.A1, 19, 13.5, 9.5, pa) + shoeR(J.A1, P.sh1 - 90);
  g += limb2(J.S, J.E1, J.W1, 10.5, 9, 7.2, sh) + handR(J.W1, P.fa1, skin);
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s * (o.flip ? -1 : 1)) + ' ' + f(s) + ')">' + g + '</g>';
}
function fdots(P, t, n, col, sp, rr) { var s = ""; for (var i = 0; i < n; i++) { var q = along(P, (t * (sp || 0.4) + i / n) % 1); s += '<circle cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" r="' + (rr || 2.2) + '" fill="' + col + '" stroke="' + INK + '" stroke-width=".6"/>'; } return s; }
// مكان الحاجة دي في العالم: نقطة من joints بعد التكبير
function jw(x, y, s, P, name, flip) { var p = joints(P)[name]; return [x + p[0] * s * (flip ? -1 : 1), y + p[1] * s]; }
// ══════════════ ألوان البول: رسومات الفيديو ══════════════
// الرسمات المشتركة: uri() جسم من قدام شفاف (الكلى والحالبين والمثانة)، وshelf() رف عليه كوبايات بكل الألوان.
var KID = "#c46a58", KIDD = "#9a4a3c", AORTA = "#c9463e", IVC = "#5a7fb0", URINE = "#f0d24a", LUNG = "#f4d6cf", LIV = "#b9715a",
    GLASSL = "#eef4f4", BEET = "#8e2a4a", HONEY = "#d99a26", TEA = "#8a5a32", SEPIA = "#e2cfa6", WOOD = "#9a6a3e", GERM = "#7fae4a";
function clipStr(d, inner) { var id = "cs" + (++CLIPN); return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function sub(P, p) { var out = [P[0]], n = 40; for (var i = 1; i <= n; i++) out.push(along(P, i / n * clamp(p))); return out; }
function mir2(P) { return P.map(function (q) { return [640 - q[0], q[1]]; }); }

var BSK = "#c98b62", BSKS = "#a86c48";
// ══ الجسم من قدام (نفس نسب جسم فيديو التكميم) ══
function torsoD() {
  var H = [[344, 214], [348, 248], [420, 262], [512, 276], [552, 302], [562, 344], [548, 390], [540, 470], [528, 560], [508, 650], [512, 750], [532, 850], [540, 950], [542, 1000]];
  H = H.map(function (q) { return q[1] >= 262 ? [320 + (q[0] - 320) * 0.93, q[1]] : q; });
  return smoothClosed(H.concat(mir2(H).reverse()));
}
var HEADTF = 'translate(320 205) scale(1.45) translate(-320 -205)';
function headAwake(t, worried) {
  var s = R(288, 192, 64, 62, BSK, 2.2, 14), h = E(320, 156, 48, 56, BSK, 2.4) + E(272, 160, 8, 14, BSK, 2) + E(368, 160, 8, 14, BSK, 2);
  var cur = ""; for (var i = 0; i < 11; i++) { var a = Math.PI + i / 10 * Math.PI; cur += circle(320 + Math.cos(a) * 46, 136 + Math.sin(a) * 40, 13, "#1f1a17", false, 1.6); }
  h += '<path d="M274 146 C270 100 370 100 366 146 C352 128 288 128 274 146 Z" fill="#1f1a17" stroke="' + INK + '" stroke-width="1.6"/>' + cur;
  h += '<path d="M274 166 C276 214 300 218 320 218 C340 218 364 214 366 166 C356 192 342 200 320 200 C298 200 284 192 274 166 Z" fill="#2e2622" stroke="' + INK + '" stroke-width="1.6"/>';
  var bl = (t % 3.2) < 0.12 ? 0.15 : 1;
  h += E(304, 160, 5, 6 * bl, INK, 0) + E(336, 160, 5, 6 * bl, INK, 0);
  h += worried ? '<path d="M294 146 l16 4 M346 146 l-16 4" stroke="' + INK + '" stroke-width="2.4" stroke-linecap="round"/><path d="M310 196 q10 -6 20 0" stroke="' + INK + '" stroke-width="2.2" fill="none" stroke-linecap="round"/>'
               : '<path d="M294 148 q10 -5 18 -1 M328 147 q8 -4 18 1" stroke="' + INK + '" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M309 189 q11 7 22 0" stroke="' + INK + '" stroke-width="2.2" fill="none" stroke-linecap="round"/>';
  h += '<path d="M320 166 L316 180 L324 180" stroke="' + BSKS + '" stroke-width="2" fill="none"/>';
  return s + '<g transform="' + HEADTF + '">' + h + '</g>';
}
function armP(sx) { var P = [[524, 336], [560, 590], [574, 830]]; return P.map(function (q) { return sx > 0 ? q : [640 - q[0], q[1]]; }); }
function limbs(t) {
  var s = "", sw = Math.sin(t * 1.2) * 2;
  [1, -1].forEach(function (sx) {
    var A = armP(sx), d1 = poly(A.slice(0, 2)), d2 = poly(A.slice(1));
    s += '<path d="' + d2 + '" stroke="' + INK + '" stroke-width="66" fill="none" stroke-linecap="round"/><path d="' + d1 + '" stroke="' + INK + '" stroke-width="82" fill="none" stroke-linecap="round"/>';
    s += '<path d="' + d2 + '" stroke="' + BSK + '" stroke-width="61" fill="none" stroke-linecap="round"/><path d="' + d1 + '" stroke="' + BSK + '" stroke-width="77" fill="none" stroke-linecap="round"/>';
    s += '<path d="M' + f(A[1][0] - 14 * sx) + ' ' + f(A[1][1] - 6) + ' q' + f(10 * sx) + ' 10 ' + f(22 * sx) + ' 4" stroke="' + BSKS + '" stroke-width="2.2" fill="none"/>';
    var hx = A[2][0] + 4 * sx, hy = A[2][1] + 56 + sw;
    for (var i = 0; i < 4; i++) { var fx = hx - 19 * sx + i * 13 * sx; s += line(fx, hy + 10, fx + 2 * sx, hy + 60 - Math.abs(i - 1.5) * 8, INK, 14) + line(fx, hy + 10, fx + 2 * sx, hy + 60 - Math.abs(i - 1.5) * 8, BSK, 10); }
    s += E(hx, hy, 30, 38, BSK, 2.2) + '<path d="M' + f(hx - 28 * sx) + ' ' + f(hy - 6) + ' q' + f(-12 * sx) + ' 24 ' + f(-6 * sx) + ' 42" stroke="' + INK + '" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M' + f(hx - 22 * sx) + ' ' + f(hy - 6) + ' q' + f(-12 * sx) + ' 24 ' + f(-6 * sx) + ' 42" stroke="' + BSK + '" stroke-width="7.5" fill="none" stroke-linecap="round"/>';
    var M = function (x) { return sx > 0 ? x : 640 - x; };
    s += shape("M" + M(548) + " 960 C" + M(554) + " 1080 " + M(532) + " 1180 " + M(512) + " 1262 C" + M(500) + " 1330 " + M(482) + " 1420 " + M(472) + " 1492 L" + M(420) + " 1492 C" + M(416) + " 1420 " + M(410) + " 1340 " + M(404) + " 1270 C" + M(396) + " 1180 " + M(362) + " 1080 " + M(326) + " 1030 Z", BSK, false, 2.4);
    s += '<path d="M' + M(440) + ' 1256 q' + (22 * sx) + ' -12 ' + (44 * sx) + ' 0 q' + (-22 * sx) + ' 18 ' + (-44 * sx) + ' 0" stroke="' + BSKS + '" stroke-width="2.2" fill="none"/>';
    s += shape("M" + M(418) + " 1486 L" + M(474) + " 1486 C" + M(482) + " 1500 " + M(496) + " 1508 " + M(498) + " 1522 C" + M(498) + " 1534 " + M(482) + " 1538 " + M(450) + " 1538 L" + M(426) + " 1538 C" + M(410) + " 1538 " + M(408) + " 1520 " + M(418) + " 1486 Z", BSK, false, 2.2);
  });
  return s;
}
function shorts() { return shape("M98 940 C94 1000 92 1050 96 1100 L306 1100 L320 1056 L334 1100 L544 1100 C548 1050 546 1000 542 940 C420 958 220 958 98 940 Z", "#7a8a4a", true, 2.4) + '<path d="M97 958 C220 976 420 976 543 958" stroke="' + INK + '" stroke-width="2" fill="none"/>'; }
// كلية على شكل فولة: cx,cy المركز، sx = 1 لو السُرّة (الحوض) ناحية اليمين
function kidneyD(cx, cy, sx) {
  var P = [[0, -74], [34, -66], [50, -30], [48, 20], [30, 66], [0, 76], [-22, 60], [-26, 26], [-14, 6], [-26, -18], [-24, -54]];
  return smoothClosed(P.map(function (q) { return [cx - q[0] * sx, cy + q[1]]; }));
}
var KL = [236, 652], KR = [404, 626];   // كلية يمين الجسم (شمال الشاشة) أوطى شوية
var BLAD = [320, 968];
var URL_ = [[KL[0] + 26, KL[1] + 10], [272, 720], [276, 800], [284, 880], [296, 942]];
var URR_ = [[KR[0] - 26, KR[1] + 10], [370, 700], [366, 790], [358, 880], [344, 942]];
function bladderD(fill) { var r = 1 + 0.12 * clamp(fill); return "M" + f(BLAD[0] - 64 * r) + " " + f(BLAD[1] - 8) + " C" + f(BLAD[0] - 64 * r) + " " + f(BLAD[1] - 56 * r) + " " + f(BLAD[0] + 64 * r) + " " + f(BLAD[1] - 56 * r) + " " + f(BLAD[0] + 64 * r) + " " + f(BLAD[1] - 8) + " C" + f(BLAD[0] + 60 * r) + " " + f(BLAD[1] + 34) + " " + f(BLAD[0] + 20) + " " + f(BLAD[1] + 44) + " " + BLAD[0] + " " + f(BLAD[1] + 46) + " C" + f(BLAD[0] - 20) + " " + f(BLAD[1] + 44) + " " + f(BLAD[0] - 60 * r) + " " + f(BLAD[1] + 34) + " " + f(BLAD[0] - 64 * r) + " " + f(BLAD[1] - 8) + " Z"; }
// o: col لون البول، fill، flow (نقط ماشية)، blood (دم داخل الكلى)، stone، germs، glowK، worried
// ══ راجل عادي من قدام: تيشيرت وجينز، وشباك أشعة على البطن بيبيّن الكلى والمثانة ══
var SHIRTN = "#5f8a5a", SHIRTND = "#4a7046", JEANS = "#4a6a96", JEANSD = "#3a5578", HAIRN = "#3a2a20";
var WIN = [178, 470, 284, 590];   // x, y, عرض, طول
function personN(t, o) {
  o = o || {}; var s = "", sw = Math.sin(t * 1.4) * 2;
  // الرجلين (جينز) والجزمة
  s += shape("M196 850 L318 850 L312 1150 L304 1488 L226 1488 L214 1150 Z", JEANS, false, 2.6) + shape("M444 850 L322 850 L328 1150 L336 1488 L414 1488 L426 1150 Z", JEANS, false, 2.6);
  s += '<path d="M262 880 L264 1480 M378 880 L376 1480" stroke="' + JEANSD + '" stroke-width="2" stroke-dasharray="6 6"/><path d="M234 1160 q30 10 60 0 M346 1160 q30 10 60 0" stroke="' + JEANSD + '" stroke-width="2" fill="none"/>';
  s += shape("M218 1486 L310 1486 C318 1500 318 1520 308 1530 L200 1530 C188 1522 196 1496 218 1486 Z", "#f4f1ea", false, 2.4) + R(196, 1526, 116, 12, "#3a3430", 2, 5);
  s += shape("M422 1486 L330 1486 C322 1500 322 1520 332 1530 L440 1530 C452 1522 444 1496 422 1486 Z", "#f4f1ea", false, 2.4) + R(328, 1526, 116, 12, "#3a3430", 2, 5);
  // الدراعين (جلد) تحت الكم
  [[1, 0], [-1, 1]].forEach(function (q) { var sx = q[0], M = function (x) { return sx > 0 ? 640 - x : x; };
    var P = [[M(170), 440], [M(146 + sw * 0.5), 660], [M(136 + sw), 860]], d = poly(P);
    s += '<path d="' + d + '" stroke="' + INK + '" stroke-width="46" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="' + d + '" stroke="' + BSK + '" stroke-width="41" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
    s += '<path d="M' + M(136) + ' 664 q' + f(10 * (sx > 0 ? -1 : 1)) + ' 6 20 0" stroke="' + BSKS + '" stroke-width="2.2" fill="none"/>';
    var hx = M(136 + sw), hy = 900; s += E(hx, hy, 26, 36, BSK, 2.4) + '<path d="M' + f(hx - 12) + ' 920 v18 M' + f(hx) + ' 924 v18 M' + f(hx + 12) + ' 920 v16" stroke="' + BSKS + '" stroke-width="2" fill="none"/>';
  });
  // التيشيرت بكمّ قصير
  s += shape("M206 300 Q320 282 434 300 L486 330 L500 452 L452 466 L446 860 L194 860 L188 466 L140 452 L154 330 Z", SHIRTN, true, 2.6);
  s += '<path d="M188 466 L194 360 M452 466 L446 360" stroke="' + SHIRTND + '" stroke-width="2.4" fill="none"/>';
  s += R(192, 846, 256, 24, "#5a3e2a", 2.2, 4) + R(306, 848, 28, 20, "#c9a23a", 2, 3);
  // الرقبة والدماغ
  s += R(292, 236, 56, 74, BSK, 2.4, 10) + '<path d="M286 296 Q320 330 354 296" fill="' + BSK + '" stroke="' + INK + '" stroke-width="2.4"/>';
  var hd = "";
  hd += E(256, 186, 12, 20, BSK, 2.2) + E(384, 186, 12, 20, BSK, 2.2) + E(320, 176, 64, 80, BSK, 2.6);
  hd += '<path d="M256 170 C250 96 300 82 330 86 C372 88 392 120 386 168 C378 140 366 122 344 118 C320 130 290 132 270 128 C262 140 258 154 256 170 Z" fill="' + HAIRN + '" stroke="' + INK + '" stroke-width="2"/>';
  var bl = (t % 3.4) < 0.12 ? 0.15 : 1;
  hd += E(296, 182, 11, 8 * bl, "#fff", 1.8) + E(344, 182, 11, 8 * bl, "#fff", 1.8) + circle(297, 183, 4.5 * bl, INK, false, 0) + circle(345, 183, 4.5 * bl, INK, false, 0);
  hd += o.worried ? '<path d="M282 160 l26 6 M358 160 l-26 6" stroke="' + HAIRN + '" stroke-width="4" stroke-linecap="round"/><path d="M304 230 q16 -8 32 0" stroke="' + INK + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>'
                 : '<path d="M282 164 q14 -8 28 -2 M330 162 q14 -6 28 2" stroke="' + HAIRN + '" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M302 224 q18 10 36 0" stroke="' + INK + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
  hd += '<path d="M320 186 Q314 206 322 210" stroke="' + BSKS + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
  s += '<g transform="translate(320 300) scale(1.22) translate(-320 -300)">' + hd + '</g>';
  return s;
}
function uri(t, o) {
  o = o || {}; var s = paper() + '<rect x="-600" y="1300" width="1840" height="900" fill="' + PAPER + '"/>', col = o.col || URINE;
  s += personN(t, o);
  var x0 = WIN[0], y0 = WIN[1], w = WIN[2], h = WIN[3], WD = "M" + x0 + " " + (y0 + 24) + " Q" + x0 + " " + y0 + " " + (x0 + 24) + " " + y0 + " H" + (x0 + w - 24) + " Q" + (x0 + w) + " " + y0 + " " + (x0 + w) + " " + (y0 + 24) + " V" + (y0 + h - 24) + " Q" + (x0 + w) + " " + (y0 + h) + " " + (x0 + w - 24) + " " + (y0 + h) + " H" + (x0 + 24) + " Q" + x0 + " " + (y0 + h) + " " + x0 + " " + (y0 + h - 24) + " Z";
  var o_ = '<rect x="100" y="400" width="440" height="700" fill="#f3d2b8"/>';
  // الكبد (فوق شمال الشاشة)، والضلوع التحتانية، والعمود الفقري
  o_ += '<path d="M150 470 C220 470 300 480 360 490 C330 520 280 550 220 566 C190 572 160 560 150 540 Z" fill="' + LIV + '" stroke="' + INK + '" stroke-width="1.8" opacity=".6"/>';
  o_ += '<path d="M160 520 Q240 470 320 500 Q400 470 480 520 M170 570 Q240 520 300 540 M470 570 Q400 520 340 540" stroke="#d9b8a0" stroke-width="7" fill="none" opacity=".8"/>';
  for (var v = 0; v < 9; v++) o_ += R(308, 488 + v * 52, 24, 40, "#efe6d4", 1.6, 6).replace('stroke-width="1.6"', 'stroke-width="1.6" opacity=".55"');
  o_ += '<path d="M220 1000 C240 940 300 930 320 950 C340 930 400 940 420 1000" stroke="#e6d7c0" stroke-width="16" fill="none" opacity=".8"/>';
  var s0 = s; s = o_;
  // الأورطى (أحمر) والوريد (أزرق) وفروعهم للكلى وللرجلين
  s += tube([[334, 420], [334, 600], [334, 840], [372, 930], [400, 1040]], 13, AORTA) + tube([[334, 840], [300, 930], [272, 1040]], 11, AORTA);
  s += tube([[306, 420], [306, 600], [306, 850], [268, 930], [244, 1040]], 13, IVC) + tube([[306, 850], [342, 930], [372, 1040]], 10, IVC);
  s += tube([[334, 612], [370, 620], [KR[0] - 22, KR[1] - 6]], 8, AORTA) + tube([[334, 630], [300, 640], [KL[0] + 22, KL[1] - 6]], 8, AORTA);
  s += tube([[306, 600], [350, 604], [KR[0] - 22, KR[1] + 4]], 7, IVC) + tube([[306, 620], [280, 630], [KL[0] + 22, KL[1] + 4]], 7, IVC);
  if (o.flow) {
    s += flow([[334, 430], [334, 612], [370, 620], [KR[0] - 22, KR[1] - 6]], t, 5, "#ff9a8a", 0.5, 4.5) + flow([[334, 440], [334, 630], [300, 640], [KL[0] + 22, KL[1] - 6]], t + 0.4, 5, "#ff9a8a", 0.5, 4.5);
  }
  // الكلى
  [[KL, -1], [KR, 1]].forEach(function (k) {
    var d = kidneyD(k[0][0], k[0][1], k[1]);
    if (o.glowK) s += '<ellipse cx="' + k[0][0] + '" cy="' + k[0][1] + '" rx="90" ry="110" fill="url(#glowO)" opacity="' + f(o.glowK * (0.7 + 0.3 * Math.sin(t * 5))) + '"/>';
    s += shape(d, KID, true, 2.6) + clipStr(d, '<path d="M' + (k[0][0] - 30 * -k[1]) + ' ' + (k[0][1] - 40) + ' q' + (-20 * -k[1]) + ' 40 0 80 M' + (k[0][0] - 10 * -k[1]) + ' ' + (k[0][1] - 54) + ' q' + (-24 * -k[1]) + ' 54 0 108" stroke="' + KIDD + '" stroke-width="2.4" fill="none"/>');
    s += E(k[0][0] + 16 * k[1] * -1, k[0][1] + 6, 12, 18, col, 1.8);   // حوض الكلية
  });
  // الحالبين والمثانة
  s += tube(URL_, 7, col) + tube(URR_, 7, col);
  if (o.stone) { var q = along(URL_, 0.42); s += G(q[0], q[1], pop(o.stone), shape("M-12 -6 L-4 -14 L8 -10 L14 0 L8 12 L-6 12 L-14 4 Z", "#b9a37a", true, 2.2), t * 20); }
  var bd = bladderD(o.fill || 0.6), lv = BLAD[1] + 40 - 90 * clamp(o.fill == null ? 0.6 : o.fill);
  s += shape(bd, "#f6e6d8", false, 2.6) + clipStr(bd, '<path d="M200 ' + f(lv) + ' q30 ' + f(-6 * Math.sin(t * 3)) + ' 60 0 t60 0 t60 0 t60 0 V1100 H200 Z" fill="' + col + '" opacity=".9"/>') + shape(bd, "none", false, 2.6);
  if (o.germs) for (var g = 0; g < 5; g++) s += op(o.germs, germ(290 + (g % 3) * 28 + Math.sin(t * 2 + g) * 6, 960 + Math.floor(g / 3) * 20 + Math.cos(t * 2.4 + g) * 4, 0.55, t + g));
  if (o.flow) s += flow(URL_, t, 3, col, 0.45, 4.5) + flow(URR_, t + 0.3, 3, col, 0.45, 4.5);
  var sy = y0 + ((t * 120) % h);
  s = s0 + '<path d="' + WD + '" fill="#000" opacity=".25" transform="translate(6 7)"/>' + clipStr(WD, s + '<rect x="' + x0 + '" y="' + f(sy) + '" width="' + w + '" height="5" fill="#9fe8ff" opacity=".45"/>') + '<path d="' + WD + '" fill="none" stroke="' + INK + '" stroke-width="5"/>' + '<path d="' + WD + '" fill="none" stroke="#7fc7e0" stroke-width="2"/>';
  return s;
}
// بكتيريا صغيرة بتتلوى
function germ(x, y, s, t, col) { var w = Math.sin(t * 6) * 6; return G(x, y, s, '<path d="M-26 0 q' + f(-14) + ' ' + f(w) + ' -28 0" stroke="' + INK + '" stroke-width="2" fill="none"/>' + R(-26, -11, 52, 22, col || GERM, 2.2, 11) + circle(-8, -2, 3, "#4f7a2a", false, 0) + circle(8, 3, 3, "#4f7a2a", false, 0), Math.sin(t * 2) * 10); }

// ══ الكوباية ══ o: cloudy، foam (٠–١)، glow، lv (المستوى)
function cupG(x, y, s, col, t, o) {
  o = o || {}; var lv = o.lv == null ? 0.78 : o.lv, top = -180 + 180 * (1 - lv), wv = Math.sin(t * 2.6 + x) * 4;
  var G_ = "M-62 -190 L62 -190 L50 0 L-50 0 Z", g = "";
  if (o.glow) g += '<ellipse cx="0" cy="-90" rx="130" ry="150" fill="url(#glowW)" opacity="' + f(o.glow) + '"/><ellipse cx="0" cy="-90" rx="110" ry="130" fill="#f6ff6a" opacity="' + f(0.25 * o.glow * (0.8 + 0.2 * Math.sin(t * 6))) + '"/>';
  var liq = '<path d="M-80 ' + f(top) + ' q20 ' + f(wv) + ' 40 0 t40 0 t40 0 t40 0 V10 H-80 Z" fill="' + col + '" opacity=".92"/>';
  if (o.cloudy) for (var i = 0; i < 26; i++) { var px = -44 + hsh(i) * 88, py = top + 10 + ((hsh(i + 7) * 160 + t * 8 * (0.5 + hsh(i + 3))) % (-top - 10)); liq += circle(px, py, 2 + hsh(i + 2) * 3, "#fffaf0", false, 0).replace('stroke-width="0"', 'stroke-width="0" opacity=".7"'); }
  if (o.foam) { var fh = 50 * clamp(o.foam); liq += R(-70, top - fh, 140, fh + 6, "#fffdf4", 0); for (var b = 0; b < 14; b++) { var bx = -52 + (b % 7) * 17, by = top - 6 - Math.floor(b / 7) * 22 - (hsh(b) * 10); liq += op(clamp(o.foam * 1.6 - b / 14), circle(bx + Math.sin(t * 2 + b) * 1.5, by, 9 + hsh(b + 5) * 5, "#ffffff", false, 1.6)); } }
  g += clipStr(G_, liq) + shape(G_, "none", false, 3) + '<path d="M-44 -170 L-36 -16" stroke="#fff" stroke-width="6" opacity=".75" stroke-linecap="round"/>';
  if (o.bub !== false) for (var j = 0; j < 4; j++) { var p = (t * 0.4 + j / 4) % 1; g += op(Math.sin(p * Math.PI) * 0.8, circle(-20 + j * 14, -10 + (top + 10) * p, 3, "#ffffff", false, 1)); }
  return G(x, y, s, g);
}
var CUPS = [
  { c: "#eaf3f3", n: "شفاف" }, { c: "#f3e27a", n: "أصفر فاتح" }, { c: "#d39320", n: "عسلي غامق" }, { c: "#e3f230", n: "فسفوري", glow: 1 },
  { c: "#e8822a", n: "برتقالي" }, { c: "#7a4a26", n: "بني" }, { c: "#d0434a", n: "أحمر" }, { c: "#5fae6a", n: "أخضر" },
  { c: "#4f86c9", n: "أزرق" }, { c: "#e9dfb6", n: "عكر", cloudy: 1 }, { c: "#f0d870", n: "رغوة", foam: 1 }];
var CS = 280, CY0 = 720;
function cx_(i) { return 320 + CS * i; }
function shelf(t, o) {
  o = o || {}; var s = paper();
  s += R(-600, CY0, 4000, 26, WOOD, 2.4, 0) + '<rect x="-600" y="' + CY0 + '" width="4000" height="26" fill="url(#hatch)"/>';
  for (var b = -2; b < 14; b++) s += shape("M" + (cx_(b) - 140) + " " + (CY0 + 26) + " l14 0 l0 40 l-14 0 Z", "#7a5230", false, 2);
  CUPS.forEach(function (c, i) {
    var hi = o.focus === i || (o.focus2 === i) ? 1 : 0, sc = 1.35 + 0.12 * hi * (o.hk == null ? 1 : o.hk);
    var col = c.c; if (o.redden != null && i === o.redI) col = o.redden;
    s += cupG(cx_(i), CY0, sc, col, t, { cloudy: c.cloudy, foam: c.foam ? (o.foamK == null ? 1 : o.foamK) : 0, glow: c.glow ? (o.glowK == null ? 0.6 : o.glowK) : 0 });
    s += R(cx_(i) - 92, CY0 + 50, 184, 54, hi ? "#f8f2e4" : "#efe7d4", 2.2, 10) + T(c.n, cx_(i), CY0 + 88, 28, hi ? INK : GREY, 900);
  });
  return s;
}
function camCup(a, b, za, zb, ya, yb) { return function (u, d) { var k = ease(u / 0.9), z = lerp(za || 1.25, zb || 1.3, clamp(u / d)); return [lerp(cx_(a), cx_(b), k), lerp(ya || 560, yb || 560, k), z]; }; }

// ══ أيقونات ══
function lemon(x, y, s, t) { return G(x, y, s, E(0, 0, 60, 44, "#f2dc4a", 2.6) + '<path d="M58 -6 q14 4 14 10 q-6 4 -14 0 M-58 -6 q-14 4 -14 10 q6 4 14 0" fill="#f2dc4a" stroke="' + INK + '" stroke-width="2.2"/><ellipse cx="-16" cy="-14" rx="18" ry="7" fill="#fff" opacity=".6"/>' + shape("M0 -44 C10 -70 40 -74 52 -60 C34 -50 14 -46 0 -44 Z", "#7fae4a", false, 2.2), Math.sin(t * 2) * 6); }
function honeyJar(x, y, s) { return G(x, y, s, R(-50, -80, 100, 110, HONEY, 2.6, 18) + '<rect x="-50" y="-80" width="100" height="110" fill="url(#hatch)"/>' + R(-58, -100, 116, 26, "#c9a26a", 2.4, 6) + R(-34, -50, 68, 40, "#f8f2e4", 2, 6) + T("عسل", 0, -22, 22, INK, 900) + '<path d="M30 -100 q4 30 -4 46" stroke="' + HONEY + '" stroke-width="8" fill="none" stroke-linecap="round"/>'); }
function waterGlass(x, y, s, t) { return G(x, y, s, clipStr("M-40 -70 L40 -70 L32 70 L-32 70 Z", '<path d="M-60 ' + f(-30 + Math.sin(t * 3) * 3) + ' q15 -5 30 0 t30 0 t30 0 t30 0 V80 H-60 Z" fill="#a9d4ea" opacity=".85"/>') + shape("M-40 -70 L40 -70 L32 70 L-32 70 Z", "none", false, 2.6) + '<path d="M-28 -50 L-22 50" stroke="#fff" stroke-width="5" opacity=".75" stroke-linecap="round"/>'); }
function bottle(x, y, s, rot, t) { return G(x, y, s, R(-36, -90, 72, 170, "#cfe8f2", 2.6, 18) + '<rect x="-36" y="-30" width="72" height="110" rx="10" fill="#8ec6e3" opacity=".8"/>' + R(-18, -120, 36, 34, "#4f86c9", 2.4, 6) + R(-36, -10, 72, 36, "#f8f2e4", 2, 4) + T("مية", 0, 16, 22, BLUE, 900), rot || 0); }
function capsule(x, y, s, txt, t) { return G(x, y, s, '<path d="M-70 -30 H0 V30 H-70 A30 30 0 0 1 -70 -30 Z" fill="#e8d84a" stroke="' + INK + '" stroke-width="2.6"/><path d="M0 -30 H70 A30 30 0 0 1 70 30 H0 Z" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="2.6"/><path d="M-80 -16 H-30" stroke="#fff" stroke-width="5" opacity=".7" stroke-linecap="round"/>' + '<text x="38" y="10" text-anchor="middle" style="font:900 30px Noto Sans Arabic;fill:#fff;direction:ltr">' + txt + '</text>', -18 + Math.sin(t * 2) * 6); }
function pillI(x, y, s, col) { return G(x, y, s, E(0, 0, 44, 30, col || "#f4efe0", 2.6) + line(-30, 0, 30, 0, INK, 2.2)); }
function liverI(x, y, s, glow, t) { return G(x, y, s, (glow ? '<ellipse cx="0" cy="0" rx="120" ry="80" fill="url(#glowO)" opacity="' + f(glow * (0.7 + 0.3 * Math.sin(t * 5))) + '"/>' : "") + shape("M-90 -20 C-40 -60 30 -56 90 -40 C80 0 30 30 -10 46 C-50 60 -86 40 -90 -20 Z", LIV, true, 2.6) + '<path d="M20 -50 C14 -20 6 10 -4 40" stroke="#8e523f" stroke-width="2.4" fill="none"/>' + E(-20, 44, 12, 18, "#8fae5a", 2)); }
function teaCup(x, y, s, t) { var st = ""; for (var i = 0; i < 2; i++) st += '<path d="M' + (-14 + i * 24) + ' -60 q' + f(10 * Math.sin(t * 3 + i)) + ' -20 0 -40" stroke="' + GREY + '" stroke-width="3" fill="none" opacity=".7" stroke-linecap="round"/>'; return G(x, y, s, st + E(0, 40, 80, 14, "#f4efe0", 2.4) + shape("M-56 -40 L56 -40 C56 10 30 34 0 34 C-30 34 -56 10 -56 -40 Z", "#f4efe0", false, 2.6) + E(0, -40, 56, 10, TEA, 2.2) + '<path d="M56 -26 q30 0 26 22 q-4 18 -32 14" stroke="' + INK + '" stroke-width="7" fill="none"/>'); }
function beet(x, y, s, t) { return G(x, y, s, shape("M-8 -60 C-30 -100 -40 -110 -50 -104 C-30 -90 -20 -76 -14 -60 Z", "#6fa04a", false, 2) + shape("M6 -60 C20 -110 40 -116 48 -106 C30 -94 22 -78 14 -60 Z", "#6fa04a", false, 2) + shape("M0 -62 C50 -62 66 -20 56 14 C46 46 14 70 0 96 C-14 70 -46 46 -56 14 C-66 -20 -50 -62 0 -62 Z", BEET, true, 2.6) + '<path d="M-30 -20 q30 14 60 0 M-26 14 q26 10 52 0" stroke="#b44a6e" stroke-width="2.4" fill="none"/>', Math.sin(t * 2) * 5); }
function bloodDrop(x, y, s) { return G(x, y, s, shape("M0 -60 C24 -22 38 0 38 22 A38 38 0 0 1 -38 22 C-38 0 -24 -22 0 -60 Z", "#c0262e", false, 2.6) + '<path d="M-16 14 a18 18 0 0 0 14 22" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/>'); }
function siren(x, y, s, t) { var on = Math.sin(t * 12) > 0; return G(x, y, s, (on ? '<ellipse cx="0" cy="-30" rx="110" ry="80" fill="#ff3b30" opacity=".25"/>' : "") + R(-50, 10, 100, 24, "#5f6670", 2.4, 4) + shape("M-38 10 L-38 -30 A38 38 0 0 1 38 -30 L38 10 Z", on ? "#ff4a3a" : "#c0262e", false, 2.6) + '<path d="M-20 -30 A20 20 0 0 1 0 -50" stroke="#fff" stroke-width="5" fill="none" opacity=".7" stroke-linecap="round"/>'); }
function dumbbellArm(x, y, s, t) {
  var a = 0.5 + 0.5 * Math.sin(t * 4), ex = 60, ey = 0, hx = ex + lerp(110, 40, a), hy = ey - lerp(10, 110, a), g = "";
  g += line(-80, 10, ex, ey, INK, 52) + line(-80, 10, ex, ey, SKINB, 46) + '<path d="M-50 -14 q50 ' + f(-30 - 16 * a) + ' 100 0" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2.4"/>';
  g += line(ex, ey, hx, hy, INK, 44) + line(ex, ey, hx, hy, SKINB, 38) + circle(hx, hy, 26, SKINB, false, 2.4);
  g += line(hx - 50, hy, hx + 50, hy, INK, 12) + R(hx - 76, hy - 34, 24, 68, "#4a4f55", 2.4, 6) + R(hx + 52, hy - 34, 24, 68, "#4a4f55", 2.4, 6);
  return G(x, y, s, g);
}
function figureP(x, y, s, col, t, k) { return G(x, y + Math.sin(t * 3 + x) * 2, s, circle(0, -110, 26, SKINB, false, 2.4) + shape("M-34 -78 Q0 -92 34 -78 L40 0 L-40 0 Z", col, true, 2.4) + R(-30, 0, 24, 70, "#3d4a5c", 2.2, 6) + R(6, 0, 24, 70, "#3d4a5c", 2.2, 6)); }
function dropper(x, y, s) { return G(x, y, s, E(0, -120, 26, 34, "#c0262e", 2.6) + R(-12, -92, 24, 120, "#eef4f4", 2.4, 4) + '<rect x="-12" y="-40" width="24" height="68" fill="#c0262e" opacity=".75"/>' + shape("M-12 28 L12 28 L4 64 L-4 64 Z", "#eef4f4", false, 2.2)); }
function jug(x, y, s, col, t, k) { var D = "M-90 -180 L80 -180 L90 -150 L90 0 Q90 20 70 20 L-70 20 Q-90 20 -90 0 Z"; return G(x, y, s, clipStr(D, '<path d="M-120 ' + f(-140 + Math.sin(t * 2.4) * 4) + ' q30 -6 60 0 t60 0 t60 0 t60 0 V40 H-120 Z" fill="' + col + '" opacity=".9"/>') + shape(D, "none", false, 3) + '<path d="M90 -140 q50 10 40 70 q-6 40 -40 40" stroke="' + INK + '" stroke-width="10" fill="none"/>' + '<path d="M-90 -100 h22 M-90 -60 h14 M-90 -20 h22" stroke="' + INK + '" stroke-width="2.2"/>' + T("١ لتر", 0, -40, 34, INK, 900)); }
function dyeBottle(x, y, s, col, t) { return G(x, y, s, R(-30, -60, 60, 100, col, 2.6, 10) + '<rect x="-30" y="-60" width="60" height="100" fill="url(#hatch)"/>' + shape("M-14 -60 L-6 -96 L6 -96 L14 -60 Z", "#f4efe0", false, 2.2) + R(-24, -30, 48, 34, "#f8f2e4", 2, 4) + T("لون", 0, -6, 20, INK, 900), Math.sin(t * 2 + col.length) * 4); }
function calendar(x, y, s, txt, t) { return G(x, y, s, R(-70, -60, 140, 130, "#fff", 2.6, 10) + R(-70, -60, 140, 36, "#c0262e", 2.6, 10) + circle(-36, -62, 7, INK, false, 0) + circle(36, -62, 7, INK, false, 0) + T(txt, 0, 40, 54, INK, 900)); }
function steth(x, y, s, t) { return G(x, y, s, '<path d="M-40 -80 C-50 -10 -10 20 0 30 C10 20 50 -10 40 -80" stroke="' + INK + '" stroke-width="9" fill="none"/><path d="M0 30 C0 70 50 80 60 50" stroke="' + INK + '" stroke-width="9" fill="none"/>' + circle(70, 40, 22, "#b9bcc0", false, 3) + circle(70, 40, 10, "#7b7f85", false, 2) + circle(-40, -84, 7, INK, false, 0) + circle(40, -84, 7, INK, false, 0), Math.sin(t * 3) * 6); }
function doctor(x, y, s, t, hand) { return fikri(x, y, s, t, { col: "#f6f3ea", hand: hand || 0, hx: 90, hy: 10 }); }
function hsh(i) { var x = Math.sin(i * 91.7 + 7.3) * 43758.5; return x - Math.floor(x); }
// جزيء اليوروكروم: حلقات صفرا
function uroMol(x, y, s, t) { var g = "", hex = function (cx, cy) { var P = []; for (var i = 0; i < 6; i++) { var a = i / 6 * 6.283 + 0.52; P.push([cx + Math.cos(a) * 22, cy + Math.sin(a) * 22]); } return shape(poly(P) + " Z", "#f2d24a", false, 2.4); }; g += hex(-38, 0) + hex(0, -22) + hex(38, 0) + hex(0, 22) + line(-58, 0, -78, -12, INK, 2.4) + line(58, 0, 78, 12, INK, 2.4); return G(x, y, s, g, t * 12); }
function rbc(x, y, s, broken, t) {
  if (broken <= 0) return G(x, y, s, E(0, 0, 50, 46, "#d23a3a", 2.6) + E(0, 0, 22, 18, "#a82828", 0));
  var g = "", n = 6; for (var i = 0; i < n; i++) { var a = i / n * 6.283 + 0.3, r = 34 * broken; var c = broken > 0.5 ? "#e8b23a" : "#d23a3a"; g += G(Math.cos(a) * r, Math.sin(a) * r, 1, shape("M0 0 L" + f(Math.cos(a - 0.5) * 40) + " " + f(Math.sin(a - 0.5) * 40) + " A40 40 0 0 1 " + f(Math.cos(a + 0.5) * 40) + " " + f(Math.sin(a + 0.5) * 40) + " Z", c, false, 2)); }
  return G(x, y, s, g, t * 20 * broken);
}
// ══ زيزو في الحمام ══
function bathroom(t, o) {
  o = o || {}; var s = paper() + '<rect x="-600" y="-600" width="1840" height="1400" fill="#dfe7e4"/>';
  for (var i = 0; i < 18; i++) for (var j = 0; j < 12; j++) s += '<rect x="' + (-560 + i * 100) + '" y="' + (-560 + j * 110) + '" width="100" height="110" fill="none" stroke="#b9c7c3" stroke-width="2"/>';
  s += '<rect x="-600" y="800" width="1840" height="800" fill="#cdb48e"/>' + line(-600, 800, 1240, 800, INK, 2.6);
  // التواليت من الجنب
  s += R(40, 520, 70, 180, "#f4f6f6", 2.6, 10) + shape("M110 640 L250 640 C260 700 230 760 190 770 L170 800 L120 800 L120 760 C100 740 100 690 110 640 Z", "#f4f6f6", true, 2.6) + R(100, 626, 160, 18, "#e4e9ea", 2.4, 8) + R(56, 540, 36, 14, "#b9bcc0", 2, 4);
  // الباب
  s += door(560, 800, 1.6, o.door || 0, t);
  return s;
}

// ══════════════ المشاهد ══════════════
// 0: كوباية كبيرة لونها بيتغير بين كل الألوان، وعلامة استفهام
shot(0, camPush(320, 560, 1.0, 1.12), function (u, d, t) {
  var i = Math.floor(u / 0.42) % CUPS.length, j = (i + 1) % CUPS.length, k = ease((u / 0.42) % 1);
  var col = k < 0.5 ? CUPS[i].c : CUPS[j].c;
  var s = paper() + '<ellipse cx="320" cy="560" rx="260" ry="300" fill="url(#glowW)" opacity=".7"/>';
  s += cupG(320, 760, 2.1, col, t, { cloudy: CUPS[i].cloudy && k < 0.5 });
  for (var c = 0; c < CUPS.length; c++) { var a = c / CUPS.length * 6.283 + t * 0.5; s += circle(320 + Math.cos(a) * 250, 560 + Math.sin(a) * 300, 18, CUPS[c].c, false, 2.2); }
  s += qMark(470, 330, (u - 1.0) / 0.4, t, 0.9);
  return s + tag("لون البول = رسالة", 320, 880, (u - 0.3) / 0.4, ORANGE, 34);
});
// 1: زيزو خارج من الحمام وعينه في الموبايل… ومش بيبص
shot(1, camMove([300, 560, 1.0], [340, 560, 1.06]), function (u, d, t) {
  var w = ease(u / d), s = bathroom(t, { door: 0.7 }), ZSC = 3.1, zx = lerp(300, 400, w), zy = 800 - 94 * ZSC;
  var wk = 0.5 + 0.5 * Math.sin(t * 6), P = lerpPose(POSE.PHONE, POSE.WALK, 0); var W_ = lerpPose(POSE.WALK, POSE.STAND, wk);
  P.th1 = W_.th1; P.sh1 = W_.sh1; P.th2 = W_.th2; P.sh2 = W_.sh2; P.hd = 18;
  s += zPerson(zx, zy, ZSC, P, {});
  var wr = jw(zx, zy, ZSC, P, "W1"); s += G(wr[0] + 6, wr[1] - 10, 1, R(-13, -24, 26, 46, "#2a2622", 2, 5) + R(-9, -20, 18, 34, "#9fd0e8", 0, 3), 20);
  s += op(ease((u - 1.4) / 0.4), '<g opacity=".9">' + E(150, 470, 44, 26, "#fff", 3) + circle(150, 470, 12, INK, false, 0) + '</g>' + crossMark(150, 470, 1.4, (u - 1.7) / 0.4));
  return s + tag("كل يوم", 170, 250, (u - 0.2) / 0.4, BLUE, 32) + tag("مش بيبص!", 150, 370, (u - 1.9) / 0.4, ORANGE, 30);
});
// 2: طب ليه أصفر؟ الكوباية الصفرا وعلامة استفهام
shot(2, camCup(1, 1, 1.15, 1.3), function (u, d, t) {
  var s = shelf(t, { focus: 1 });
  return s + qMark(cx_(1) + 120, 340, (u - 0.3) / 0.4, t, 0.9) + tag("ليه أصفر؟", cx_(1) - 60, 330, (u - 0.8) / 0.4, ORANGE, 34);
});
// 3: الجسم من قدام: الدم داخل الكلى ١٨٠ لتر… وبيطلع لتر ونص بول في المثانة
shot(3, camMove([320, 640, 0.66], [320, 760, 1.0]), function (u, d, t) {
  var s = uri(t, { flow: true, fill: 0.2 + 0.6 * ease((u - 2.6) / 2.2) });
  var n = counter(u, 0.6, 2.4, 0, 180);
  s += line(KL[0] - 40, KL[1] - 30, 150, 560, INK, 2.4, ' opacity="' + f(ease((u - 0.3) / 0.5)) + '"') + tag("الكلى", 140, 560, (u - 0.3) / 0.4, OLIVE, 28);
  s += nb(ar(n) + " لتر دم", 320, 450, (u - 0.6) / 0.4, 26);
  s += line(BLAD[0] + 60, BLAD[1] - 10, 500, 880, INK, 2.4, ' opacity="' + f(ease((u - 2.6) / 0.5)) + '"') + tag("المثانة", 510, 880, (u - 2.6) / 0.4, OLIVE, 28);
  return s + nb("١٫٥ لتر بول", 320, 1150, (u - 3.2) / 0.4, 26);
});
// 4: الأصفر جاي من اليوروكروم (تكبير جوه المثانة)
shot(4, camMove([320, 900, 1.1], [320, 880, 1.25]), function (u, d, t) {
  var s = uri(t, { fill: 0.8 }), mol = "";
  for (var i = 0; i < 5; i++) mol += uroMol(-70 + (i % 3) * 70 + Math.sin(t + i) * 8, -50 + Math.floor(i / 3) * 90 + Math.cos(t * 1.3 + i) * 8, 0.55, t + i);
  s += line(BLAD[0], BLAD[1] - 10, 430, 760, INK, 2.4, ' stroke-dasharray="6 6"');
  s += inset(430, 700, 130, '<rect x="-140" y="-140" width="280" height="280" fill="#f6e48a"/>' + mol, (u - 0.3) / 0.4);
  return s + tag("اليوروكروم", 430, 890, (u - 1.0) / 0.4, ORANGE, 32);
});
// 5: من كرات الدم الحمرا القديمة: الكرة بتتكسر وتتحول أصفر… كل ١٢٠ يوم
shot(5, camMove([320, 700, 0.95], [320, 680, 1.02]), function (u, d, t) {
  var s = uri(t, { flow: true, fill: 0.8 }), br = ease((u - 1.2) / 1.6);
  var inner = '<rect x="-160" y="-160" width="320" height="320" fill="#f6d9d2"/>';
  for (var i = 0; i < 4; i++) inner += rbc(-90 + i * 60, 90 + Math.sin(t * 2 + i) * 6, 0.45, 0, t);
  inner += rbc(0, -20, 1.2, br, t) + op(ease((u - 2.6) / 0.5), uroMol(0, -20, 0.8, t));
  s += inset(320, 560, 150, inner, (u - 0.2) / 0.4);
  s += G(520, 780, pop((u - 3.0) / 0.4), clockC(0, 0, 60, (t * 0.3) % 1, t, ORANGE));
  return s + tag("كرة دم قديمة", 320, 380, (u - 0.5) / 0.4, ORANGE, 30) + tag("١٢٠ يوم", 520, 880, (u - 3.2) / 0.4, BLUE, 30);
});
// 6: الشفاف: إنت بتشرب كتير، والزيادة بتخفف الأملاح
shot(6, camCup(0, 0, 1.15, 1.25), function (u, d, t) {
  var s = shelf(t, { focus: 0 }), tilt = lerp(0, -70, ease((u - 0.4) / 0.8));
  s += bottle(cx_(0) + 140, 380, 1.0, tilt, t);
  if (u > 1.2) s += '<path d="M' + (cx_(0) + 60) + ' 360 q-20 60 -40 150" stroke="#8ec6e3" stroke-width="12" fill="none" stroke-linecap="round" opacity=".9"/>';
  var salt = G(cx_(0) - 150, 400, pop((u - 3.0) / 0.4), R(-30, -50, 60, 90, "#f4efe0", 2.6, 12) + R(-30, -66, 60, 22, "#b9bcc0", 2.4, 6) + T("ملح", 0, 6, 22, INK, 900) + arrow(50, -40, 50, 40, ORANGE, 6, 1));
  return s + salt + tag("بتشرب كتير", cx_(0), 300, (u - 0.8) / 0.4, BLUE, 30) + tag("الأملاح بتقل", cx_(0) - 100, 520, (u - 3.4) / 0.4, ORANGE, 26);
});
// 7: الأصفر الفاتح: لون الليمون، المثالي ✓
shot(7, camCup(0, 1, 1.25, 1.3), function (u, d, t) {
  var s = shelf(t, { focus: 1 });
  s += lemon(cx_(1) - 140, 380, pop((u - 0.6) / 0.4) * 0.9, t);
  return s + check(cx_(1) + 130, 380, (u - 1.8) / 0.4) + tag("المثالي", cx_(1), 290, (u - 2.0) / 0.4, OLIVE, 34);
});
// 8: الغامق / العسلي: اشرب مية دلوقتي
shot(8, camCup(1, 2, 1.3, 1.3), function (u, d, t) {
  var s = shelf(t, { focus: 2 });
  s += honeyJar(cx_(2) - 140, 420, pop((u - 0.9) / 0.4) * 0.9);
  s += waterGlass(cx_(2) + 140, 400, pop((u - 2.4) / 0.4), t);
  return s + tag("اشرب مية!", cx_(2) + 60, 290, (u - 2.6) / 0.4, BLUE, 34);
});
// 9: الفسفوري: فيتامين B2
shot(9, camCup(2, 3, 1.3, 1.35), function (u, d, t) {
  var s = shelf(t, { focus: 3, glowK: 0.4 + 0.6 * ease((u - 0.4) / 0.6) });
  s += capsule(cx_(3), 330, pop((u - 1.4) / 0.4) * 0.9, "B2", t);
  return s + tag("مكملات", cx_(3) - 120, 440, (u - 2.2) / 0.4, ORANGE, 26);
});
// 10: البرتقالي: جفاف شديد، أو دوا، أو الكبد
shot(10, camCup(3, 4, 1.3, 1.3), function (u, d, t) {
  var s = shelf(t, { focus: 4 });
  s += G(cx_(4) - 160, 340, pop((u - 1.0) / 0.4), circle(0, 0, 46, "#f6c94a", false, 2.6) + crossMark(0, 0, 0.9, 1)) + T("جفاف", cx_(4) - 160, 420, 24, INK, 900).replace("<text", "<text opacity=\"" + f(clamp((u - 1.0) / 0.3)) + "\"");
  s += G(cx_(4), 300, pop((u - 2.2) / 0.4), pillI(0, 0, 1, "#7fb0d0"));
  s += liverI(cx_(4) + 160, 340, pop((u - 3.2) / 0.4) * 0.6, 0, t);
  return s;
});
// 11: البني (لون الشاي): البيليروبين من الكبد
shot(11, camCup(4, 5, 1.3, 1.3), function (u, d, t) {
  var s = shelf(t, { focus: 5 });
  s += teaCup(cx_(5) - 150, 420, pop((u - 0.5) / 0.4) * 0.8, t);
  s += liverI(cx_(5) + 150, 380, pop((u - 1.8) / 0.4) * 0.75, 0.8, t);
  return s + tag("البيليروبين", cx_(5) + 100, 280, (u - 2.4) / 0.4, ORANGE, 28);
});
// 12: تمرين عنيف: العضلة بتتكسر وبروتينها بينزل في البول… طوارئ
shot(12, camCup(5, 5, 1.3, 1.22, 560, 560), function (u, d, t) {
  var s = shelf(t, { focus: 5 });
  var inner = '<rect x="-160" y="-160" width="320" height="320" fill="#f6efe2"/>' + dumbbellArm(-40, 40, 0.9, t);
  var bk = ease((u - 1.6) / 1.0); for (var i = 0; i < 8; i++) { var p = (t * 0.5 + i / 8) % 1; inner += op(bk, circle(20 + p * 120, -20 + Math.sin(i + p * 6) * 40 + p * 100, 6, "#9e3b35", false, 1.4)); }
  s += inset(cx_(5) - 95, 400, 125, inner, (u - 0.2) / 0.4);
  s += siren(cx_(5) + 140, 380, pop((u - 3.4) / 0.4), t);
  return s + tag("طوارئ!", cx_(5) + 130, 290, (u - 3.6) / 0.4, ORANGE, 34);
});
// 13: الأحمر: متتخضش… ممكن البنجر
shot(13, camCup(5, 6, 1.3, 1.3), function (u, d, t) {
  var s = shelf(t, { focus: 6 });
  s += beet(cx_(6) + 150, 400, pop((u - 2.0) / 0.4) * 0.95, t);
  return s + tag("متتخضش", cx_(6) - 110, 330, (u - 1.0) / 0.4, BLUE, 30) + tag("بنجر", cx_(6) + 150, 280, (u - 2.4) / 0.4, ORANGE, 28);
});
// 14: واحد من كل عشرة بيحمرّ بعد البنجر
shot(14, camPush(320, 560, 1.0, 1.06), function (u, d, t) {
  var s = paper();
  for (var i = 0; i < 10; i++) { var x = 80 + (i % 5) * 120, y = 520 + Math.floor(i / 5) * 260, hi = i === 7 && u > 1.6; s += figureP(x, y, 0.9, hi ? "#d0434a" : "#b9b2a4", t, 1); if (hi) s += cupG(x, y - 150, 0.35, "#d0434a", t) ; }
  s += beet(320, 300, pop((u - 0.2) / 0.4) * 0.7, t);
  s += ring(80 + 2 * 120, 520 + 260 - 60, 90, t, ease((u - 1.8) / 0.6));
  return s + nb("١ من ١٠", 320, 930, (u - 2.2) / 0.4, 28);
});
// 15: لو مكلتش بنجر… يبقى ممكن دم
shot(15, camCup(6, 6, 1.3, 1.36), function (u, d, t) {
  var s = shelf(t, { focus: 6 });
  s += beet(cx_(6) + 150, 400, 0.85, t) + crossMark(cx_(6) + 150, 400, 1.6, (u - 0.4) / 0.4);
  s += bloodDrop(cx_(6) - 150, 400, pop((u - 1.6) / 0.4) * 1.1);
  return s + tag("دم؟", cx_(6) - 150, 290, (u - 1.9) / 0.4, ORANGE, 34);
});
// 16: نقطة دم واحدة (١ ملّي) في لتر… بتقلب اللون أحمر
shot(16, camPush(320, 560, 1.0, 1.08), function (u, d, t) {
  var s = paper(), dr = clamp((u - 0.9) / 0.6), mix = ease((u - 1.6) / 1.4);
  var col = mix <= 0 ? "#f3e27a" : "rgb(" + Math.round(lerp(243, 208, mix)) + "," + Math.round(lerp(226, 67, mix)) + "," + Math.round(lerp(122, 74, mix)) + ")";
  s += jug(320, 820, 1.6, col, t);
  s += dropper(320, 270, 1.1);
  if (dr > 0 && dr < 1) s += bloodDrop(320, lerp(350, 560, dr), 0.35);
  if (dr >= 1) for (var i = 0; i < 3; i++) { var p = (u - 1.5) * 1.5 - i * 0.2; if (p > 0 && p < 1) s += '<circle cx="320" cy="560" r="' + f(p * 120) + '" fill="none" stroke="#c0262e" stroke-width="3" opacity="' + f(1 - p) + '"/>'; }
  return s + tag("١ ملّي", 470, 260, (u - 0.5) / 0.4, ORANGE, 30) + tag("بيقلب أحمر", 320, 940, (u - 2.6) / 0.4, ORANGE, 30);
});
// 17: الدم ممكن يكون من حصوة، أو التهاب، أو حاجة محتاجة دكتور
shot(17, camMove([320, 760, 0.9], [300, 800, 1.05]), function (u, d, t) {
  var s = uri(t, { col: "#d0434a", fill: 0.7, stone: (u - 0.6) / 0.4, germs: ease((u - 1.8) / 0.5), worried: true, glowK: 0.4 });
  s += line(along(URL_, 0.42)[0], along(URL_, 0.42)[1], 160, 760, INK, 2.4, ' opacity="' + f(ease((u - 0.8) / 0.5)) + '"') + tag("حصوة", 150, 760, (u - 0.8) / 0.4, OLIVE, 28);
  s += line(BLAD[0] - 40, BLAD[1], 170, 900, INK, 2.4, ' opacity="' + f(ease((u - 2.0) / 0.5)) + '"') + tag("التهاب", 160, 900, (u - 2.0) / 0.4, OLIVE, 28);
  s += G(490, 1010, pop((u - 3.0) / 0.4), circle(0, 0, 70, "#f8f2e4", false, 3) + steth(0, 0, 0.6, t));
  return s + tag("دكتور فوراً", 470, 880, (u - 3.3) / 0.4, ORANGE, 28);
});
// 18: الأخضر والأزرق: ألوان صناعية أو أدوية، ونادراً بكتيريا
shot(18, camCup(6, 7.5, 1.2, 1.05), function (u, d, t) {
  var s = shelf(t, { focus: 7, focus2: 8 }), xm = (cx_(7) + cx_(8)) / 2;
  s += dyeBottle(xm - 110, 360, pop((u - 1.4) / 0.4), "#5fae6a", t) + dyeBottle(xm, 330, pop((u - 1.6) / 0.4), "#4f86c9", t);
  s += pillI(xm + 120, 360, pop((u - 2.4) / 0.4) * 0.9, "#cfe0f6");
  s += op(ease((u - 3.4) / 0.4), germ(xm + 230, 300, 0.9, t, "#5fae6a"));
  return s + tag("أكل ملوّن", xm - 60, 250, (u - 1.6) / 0.4, OLIVE, 28) + tag("نادراً", xm + 230, 230, (u - 3.6) / 0.4, BLUE, 26);
});
// 19: العكر: التهاب في المسالك (بكتيريا بتلف جوه الكوباية)
shot(19, camCup(7.5, 9, 1.05, 1.3), function (u, d, t) {
  var s = shelf(t, { focus: 9 }), k = ease((u - 1.0) / 0.5);
  for (var i = 0; i < 4; i++) s += op(k, germ(cx_(9) - 34 + (i % 2) * 60 + Math.sin(t * 2 + i) * 8, CY0 - 70 - Math.floor(i / 2) * 70 + Math.cos(t * 1.6 + i) * 8, 0.6, t + i));
  return s + tag("التهاب", cx_(9), 300, (u - 1.4) / 0.4, ORANGE, 34);
});
// 20: الرغوة اللي بتفضل: بروتين نازل من الكلى
shot(20, camCup(9, 10, 1.3, 1.3), function (u, d, t) {
  var s = shelf(t, { focus: 10, foamK: ease((u - 0.2) / 1.4) });
  var inner = '<rect x="-140" y="-140" width="280" height="280" fill="#f6e2d4"/>' + shape(kidneyD(0, 0, 1), KID, true, 2.6);
  for (var i = 0; i < 6; i++) { var p = (t * 0.5 + i / 6) % 1; inner += circle(-20 + p * 120, 10 + Math.sin(p * 6 + i) * 20 + p * 60, 7, "#f6f0a0", false, 1.6); }
  s += inset(cx_(10) - 160, 420, 120, inner, (u - 1.4) / 0.4);
  return s + tag("كل مرة", cx_(10) + 110, 300, (u - 0.6) / 0.4, BLUE, 28) + tag("بروتين", cx_(10) - 160, 580, (u - 2.0) / 0.4, ORANGE, 28);
});
// 21: القاعدة: يوم واحد بعد أكل أو دوا ✓… استمر أو وجع ← دكتور
shot(21, camPush(320, 560, 1.0, 1.06), function (u, d, t) {
  var s = paper() + line(320, 260, 320, 900, INK, 3, ' stroke-dasharray="10 10"');
  s += calendar(160, 400, pop((u - 0.2) / 0.4), "١", t) + T("يوم واحد", 160, 520, 32, INK, 900) + check(160, 640, (u - 1.6) / 0.4) + T("عادي", 160, 740, 30, OLIVE, 900).replace("<text", "<text opacity=\"" + f(clamp((u - 1.8) / 0.3)) + "\"");
  var day = 1 + Math.floor(clamp((u - 2.6) / 1.2) * 4); s += op(ease((u - 2.4) / 0.4), calendar(480, 400, 1, ar(day), t) + T("استمر؟ وجع؟", 480, 520, 30, ORANGE, 900));
  s += op(ease((u - 3.8) / 0.5), doctor(480, 700, 0.8, t, 1));
  return s + tag("روح لدكتور", 480, 960, (u - 4.2) / 0.4, ORANGE, 30);
});
// 22: العصور الوسطى: دكتور رافع قارورة البول قصاد الشباك
function matula(x, y, s, col) { var D = "M-14 -90 L14 -90 L14 -50 C60 -36 64 40 30 60 C14 70 -14 70 -30 60 C-64 40 -60 -36 -14 -50 Z"; return G(x, y, s, clipStr(D, '<rect x="-80" y="-30" width="160" height="120" fill="' + col + '" opacity=".9"/>') + shape(D, "none", false, 2.6) + '<path d="M-30 -20 q-10 30 0 60" stroke="#fff" stroke-width="5" fill="none" opacity=".6" stroke-linecap="round"/>'); }
function medDoc(x, y, s, t, ra) {
  var b = Math.sin(t * 2) * 2, g = "";
  g += shape("M-70 0 L-50 -260 Q0 -290 50 -260 L74 0 Z", "#6b2f3a", true, 2.6) + '<path d="M0 -270 V0" stroke="#4a1f28" stroke-width="2"/>';
  g += E(0, -320, 40, 46, SKINB, 2.4) + shape("M-40 -330 C-44 -400 44 -400 40 -330 Q0 -350 -40 -330 Z", "#2a2622", false, 2.2) + shape("M-30 -340 L-20 -410 L20 -410 L30 -340 Z", "#2a2622", false, 2.2);
  g += '<path d="M-26 -300 C-30 -250 30 -250 26 -300" fill="#d9d2c3" stroke="' + INK + '" stroke-width="2"/>' + circle(18, -328, 4, INK, false, 0);
  var hx = 120, hy = -380 - ra * 20;
  g += '<path d="M40 -240 Q90 -260 ' + hx + ' ' + f(hy + 40) + '" stroke="' + INK + '" stroke-width="30" fill="none" stroke-linecap="round"/><path d="M40 -240 Q90 -260 ' + hx + ' ' + f(hy + 40) + '" stroke="#6b2f3a" stroke-width="24" fill="none" stroke-linecap="round"/>';
  g += matula(hx, hy - 10, 0.9, "#e3b23a");
  return G(x, y + b, s, g);
}
shot(22, camMove([320, 600, 0.95], [360, 520, 1.15]), function (u, d, t) {
  var s = dark("#2a2420") + '<rect x="-600" y="-600" width="1840" height="2000" fill="' + SEPIA + '" opacity=".25"/>';
  s += '<path d="M380 180 L560 180 L560 380 A90 90 0 0 0 380 380 Z" fill="none"/>' + shape("M370 540 L370 300 A100 100 0 0 1 570 300 L570 540 Z", "#f6e6a8", false, 3) + '<path d="M470 200 V540 M370 400 H570" stroke="' + INK + '" stroke-width="5"/>';
  s += '<ellipse cx="470" cy="380" rx="220" ry="240" fill="url(#glowW)" opacity="' + f(0.6 + 0.1 * Math.sin(t * 2)) + '"/>';
  s += R(-600, 900, 1840, 400, "#4a3b2e", 2.6, 0);
  s += medDoc(260, 900, 1.25, t, ease((u - 0.4) / 1.0));
  return s + tag("العصور الوسطى", 320, 200, (u - 0.3) / 0.4, ORANGE, 32);
});
// 23: عجلة فيها ٢٠ لون، وكل لون قصاده مرض
shot(23, camPush(320, 580, 0.95, 1.08), function (u, d, t) {
  var s = dark("#2a2420") + '<rect x="-600" y="-600" width="1840" height="2000" fill="' + SEPIA + '" opacity=".25"/>';
  var WC = ["#f4f2e6", "#f2ecc4", "#f0e29a", "#efd774", "#ecc952", "#e6b23a", "#df9a2e", "#d47e2a", "#c46a2a", "#a8562a", "#8a4428", "#6e3626", "#c8484a", "#a83a4a", "#7a2c3e", "#3e2a2a", "#6fa04a", "#4f86a9", "#d9d2c3", "#efe4c0"];
  var g = circle(0, 0, 250, SEPIA, false, 4) + circle(0, 0, 250, "url(#hatch)", false, 0) + circle(0, 0, 90, "#f2e6c8", false, 3);
  var k = clamp((u - 0.3) / 1.8);
  for (var i = 0; i < 20; i++) { var a = i / 20 * 6.283; if (i / 20 > k) continue; g += line(Math.cos(a) * 90, Math.sin(a) * 90, Math.cos(a) * 170, Math.sin(a) * 170, "#8a6a3e", 2); g += G(Math.cos(a) * 200, Math.sin(a) * 200, 1, matula(0, 0, 0.42, WC[i]), a * 57.3 + 90); }
  s += G(320, 600, 1, g, t * 8) + T(ar(counter(u, 0.3, 2.1, 0, 20)), 320, 620, 60, ORANGE, 900);
  return s + tag("كل لون = مرض", 320, 940, (u - 2.2) / 0.4, ORANGE, 32);
});
// 24: «ولو وصلت لحد هنا متنساش تدوس لايك وتابعنا»
shot(24, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var tap = 2.0, pr = u > tap, s = paper() + pageCard(t, pr, pop((u - 0.1) / 0.4));
  var lk = pop((u - 1.1) / 0.4); if (lk > 0) { s += G(170, 945, lk, circle(0, 0, 58, FBB, false, 3) + shape("M-26 -4 L-10 -4 L-10 30 L-26 30 Z M-6 -4 L4 -30 C8 -40 22 -36 18 -22 L14 -8 L30 -8 C40 -8 42 2 38 10 L30 28 C28 32 24 32 20 32 L-6 30 Z", "#fff", false, 2.4)); for (var i = 0; i < 4; i++) { var q = (t * 0.8 + i / 4) % 1; s += op(lk * (1 - q), heart(170 + Math.sin(i * 2 + t) * 30, 880 - q * 160, 0.7, "#e0424b")); } }
  var hp = ease((u - (tap - 0.6)) / 0.6) - ease((u - (tap + 0.4)) / 0.5), hx = lerp(600, 470, hp), hy = lerp(900, 670, hp) + (u > tap - 0.1 && u < tap + 0.1 ? 8 : 0);
  if (hp > 0.01) s += G(hx, hy, 1.1, shape("M0 0 L-8 -60 C-10 -76 8 -78 10 -62 L14 -20 L18 -30 C22 -44 38 -40 36 -26 L40 -30 C46 -42 60 -36 58 -22 L62 -24 C68 -34 82 -28 80 -14 L74 40 C70 60 54 70 34 70 L12 70 C0 60 -6 40 0 0 Z", SKINB, false, 2.4), -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap) / 0.4), 6, 170);
  return s;
});
