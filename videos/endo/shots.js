// بطانة الرحم المهاجرة: مشهد لكل سطر (0 لـ21)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص هو (320, 522).
// السطور 2–16 على رسمة واحدة: قطاع في الحوض (pelvis) فيه الرحم والأنابيب والمبايض والمثانة والأمعاء والغشا. 1 و21 على الجسم التشريحي (body).
var STILL = {};
var BLOOD = "#b8483e", BLOODL = "#e8a59b", DRUG = "#fbfaf2", SHIRT = "#4f7aa0", SCRUB = "#6f9f94", SCRUBD = "#4f7d72", SHEET = "#a9c3cf", STEEL = "#b9bcc0", SCREEN = "#1f2a2a", ECG = "#7ee08a", MINUS = "#46698a", SEPIA = "#e2cfa6", WOOD = "#9a6a3e", COAT = "#3a3430";
function ar(n) { return String(n).replace(/\d/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[d]; }); }
function E(cx, cy, rx, ry, fill, sw, ex) { return '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '"' + (ex || "") + '/>'; }
function G(x, y, s, inner, rot) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ')' + (rot ? ' rotate(' + f(rot) + ')' : "") + ' scale(' + f(s) + ')">' + inner + '</g>'; }
function op(o, inner) { return o <= 0 ? "" : '<g opacity="' + f(clamp(o)) + '">' + inner + '</g>'; }
function line(x1, y1, x2, y2, col, w, ex) { return '<path d="M' + f(x1) + ' ' + f(y1) + ' L' + f(x2) + ' ' + f(y2) + '" stroke="' + (col || INK) + '" stroke-width="' + (w || 2) + '" stroke-linecap="round"' + (ex || "") + '/>'; }
function card(x, y, w, h, fill) { return R(x + 5, y + 6, w, h, INK, 0, 14) + R(x, y, w, h, fill || "#f8f2e4", 2.6, 14); }
function tag(text, x, y, k, col, sz, fill) { k = pop(k); if (k <= 0) return ""; sz = sz || 30; var w = text.length * sz * 0.66 + 40; return G(x, y, k, card(-w / 2, -sz * 0.9, w, sz * 1.8, fill) + T(text, 0, sz * 0.38, sz, col || INK, 800)); }
function bubble(text, x, y, k, sz, tx) { k = pop(k); if (k <= 0) return ""; sz = sz || 30; var w = text.length * sz * 0.6 + 40; return G(x, y, k, '<path d="M' + f(-w / 2 + 14) + ' ' + f(-sz) + ' H' + f(w / 2 - 14) + ' Q' + f(w / 2) + ' ' + f(-sz) + ' ' + f(w / 2) + ' ' + f(-sz + 14) + ' V' + f(sz - 14) + ' Q' + f(w / 2) + ' ' + f(sz) + ' ' + f(w / 2 - 14) + ' ' + f(sz) + ' H' + f((tx || 0) + 14) + ' L' + f(tx || 0) + ' ' + f(sz + 26) + ' L' + f((tx || 0) - 4) + ' ' + f(sz) + ' H' + f(-w / 2 + 14) + ' Q' + f(-w / 2) + ' ' + f(sz) + ' ' + f(-w / 2) + ' ' + f(sz - 14) + ' V' + f(-sz + 14) + ' Q' + f(-w / 2) + ' ' + f(-sz) + ' ' + f(-w / 2 + 14) + ' ' + f(-sz) + ' Z" fill="#fff" stroke="' + INK + '" stroke-width="2.6"/>' + T(text, 0, sz * 0.36, sz, INK, 800)); }
// نقطة على خط متعرج (مصفوفة نقط) عند نسبة p من 0 لـ1
function along(P, p) {
  var L = [0], i; for (i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  var tgt = clamp(p) * L[L.length - 1]; for (i = 1; i < P.length; i++) if (L[i] >= tgt) { var k = (tgt - L[i - 1]) / ((L[i] - L[i - 1]) || 1); return [lerp(P[i - 1][0], P[i][0], k), lerp(P[i - 1][1], P[i][1], k)]; }
  return P[P.length - 1];
}
function poly(P) { return P.map(function (q, i) { return (i ? "L" : "M") + f(q[0]) + " " + f(q[1]); }).join(" "); }
function vessel(P, w, col) { return '<path d="' + poly(P) + '" stroke="' + INK + '" stroke-width="' + f(w + 3) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="' + poly(P) + '" stroke="' + (col || BLOODL) + '" stroke-width="' + f(w) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'; }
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
function flow(P, t, n, col, sp, r, maxp) { var s = ""; for (var i = 0; i < n; i++) { var p = ((t * (sp || 0.35) + i / n) % 1) * (maxp == null ? 1 : maxp), q = along(P, p); s += '<circle cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" r="' + (r || 5) + '" fill="' + (col || DRUG) + '" stroke="' + INK + '" stroke-width="1.2"/>'; } return s; }

// ══ مساعدات ════════════════════════════════════════════════════════
var MUSCLE = "#e2a596", CAV = "#f7e6dc", LINING = "#c0605a", LES = "#7d2c3a", LESL = "#c9566a", HORM = "#6f93b8", EGG = "#f6e7c8", PERI = "#d99a8c", BLAD = "#efd98f", BOWEL = "#e8c2a2", CHOC = "#5a3020", DRESS = "#d8a93a", SLEEVE = "#4f7aa0", HAIR = "#3b2c24", CLINIC = "#eef3f1";
function wrap(v, a, b) { var w = b - a; return a + (((v - a) % w) + w) % w; }
function pbub(x, y, k, inner) { k = pop(k); return k <= 0 ? "" : G(x, y, k, inner); }
function clipD(d, inner) { var id = "cd" + (++CLIPN); return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
var CLIPN = 0;
function nb(text, x, y, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = (sz || 22) * 1.45; var w = text.length * sz * 0.56 + 28; return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')"><rect x="' + f(-w / 2) + '" y="' + f(-sz * 0.95) + '" width="' + f(w) + '" height="' + f(sz * 1.6) + '" rx="5" fill="' + INK + '"/><text x="0" y="' + f(sz * 0.32) + '" text-anchor="middle" style="font:800 ' + sz + 'px Noto Sans Arabic;fill:#fff;direction:rtl">' + text + '</text></g>'; }
function check(x, y, k) { return pbub(x, y, k, circle(0, 0, 46, OLIVE, false, 3) + '<path d="M-20 2 L-6 16 L22 -14" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'); }
function qMark(x, y, k, t) { return pbub(x, y, k, G(0, 0, 1, circle(0, 0, 58, BONE, false, 3) + T("؟", 0, 32, 96, ORANGE, 900), Math.sin((t || 0) * 3) * 8)); }
function dropS(x, y, s, col) { return G(x, y, s || 1, shape("M0 -34 C14 -12 22 0 22 12 A22 22 0 0 1 -22 12 C-22 0 -14 -12 0 -34 Z", col || LINING, false, 2.4) + '<path d="M-10 8 a10 10 0 0 0 8 12" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>'); }
function calPg(x, y, txt, flip, head) {
  var g = R(-80, -70, 160, 150, BONE, 3, 8) + R(-80, -70, 160, 40, head || ORANGE, 3, 8) + circle(-40, -70, 6, INK, false, 0) + circle(40, -70, 6, INK, false, 0) + T(txt, 0, 50, 54, INK, 900);
  return G(x, y, 1, '<g transform="scale(1 ' + f(1 - 0.9 * Math.sin(clamp(flip) * Math.PI)) + ')">' + g + '</g>');
}
function counter(u, d0, d1, a, b) { return Math.round(lerp(a, b, ease((u - d0) / (d1 - d0)))); }
function womanIcon(x, y, col, s) { return G(x, y, s || 1, circle(0, -14, 7, col, false, 1.4) + circle(-6, -20, 4, col, false, 1.2) + shape("M0 -6 L11 16 L-11 16 Z", col, false, 1.4)); }
// موجات وجع حمرا بتنبض
function painWaves(x, y, t, k, r0) {
  var s = ""; if (k <= 0) return s; r0 = r0 || 20;
  for (var i = 0; i < 3; i++) { var p = wrap(t * 0.9 + i / 3, 0, 1); s += op(k * (1 - p), '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r0 + p * 70) + '" fill="none" stroke="' + ORANGE + '" stroke-width="' + f(5 - p * 3) + '"/>'); }
  for (var j = 0; j < 6; j++) { var a = j / 6 * 6.283 + 0.3, l = 14 + 6 * Math.sin(t * 9 + j); s += op(k, line(x + Math.cos(a) * (r0 + 16), y + Math.sin(a) * (r0 + 16), x + Math.cos(a) * (r0 + 16 + l), y + Math.sin(a) * (r0 + 16 + l), ORANGE, 4)); }
  return s;
}
// راس الست (للجسم التشريحي): شعر ملموم في كحكة، بتتحط بدل headA
function headA(col) {
  var c = col || SKINB, d = "";
  d += circle(0, -352, 20, HAIR, false, 1.8);   // الكحكة
  d += '<path d="M-17 -240 L-19 -206 L19 -206 L17 -240 Z" fill="' + c + '" stroke="' + INK + '" stroke-width="2.2"/>';
  d += '<ellipse cx="-46" cy="-280" rx="9" ry="15" fill="' + c + '" stroke="' + INK + '" stroke-width="2"/><ellipse cx="46" cy="-280" rx="9" ry="15" fill="' + c + '" stroke="' + INK + '" stroke-width="2"/>';
  d += circle(-47, -262, 4, ORANGE, false, 1.2) + circle(47, -262, 4, ORANGE, false, 1.2);
  d += '<path d="M-44 -290 C-46 -326 -26 -342 0 -342 C26 -342 46 -326 44 -290 C44 -262 36 -240 22 -232 C12 -226 -12 -226 -22 -232 C-36 -240 -44 -262 -44 -290 Z" fill="' + c + '" stroke="' + INK + '" stroke-width="2.4"/>';
  d += '<path d="M-44 -292 C-44 -342 44 -342 44 -292 C38 -314 22 -324 0 -318 C-22 -324 -38 -314 -44 -292 Z" fill="' + HAIR + '" stroke="' + INK + '" stroke-width="1.6"/>';
  return d;
}
// رحم صغير جوه الجسم (مكانه في الحوض)
function miniUterus(x, y, s, glow, t) {
  var g = '<path d="M-30 -14 C-30 -30 30 -30 30 -14 C30 6 14 22 8 34 L-8 34 C-14 22 -30 6 -30 -14 Z" fill="' + MUSCLE + '" stroke="' + INK + '" stroke-width="1.8"/><path d="M-18 -14 Q0 -18 18 -14 Q8 8 2 26 L-2 26 Q-8 8 -18 -14 Z" fill="' + LINING + '" opacity=".8"/>';
  g += '<path d="M-28 -20 Q-46 -34 -56 -22 M28 -20 Q46 -34 56 -22" stroke="' + INK + '" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M-28 -20 Q-46 -34 -56 -22 M28 -20 Q46 -34 56 -22" stroke="' + MUSCLE + '" stroke-width="2.4" fill="none" stroke-linecap="round"/>';
  g += E(-52, -8, 9, 6, "#ecc7b4", 1.4) + E(52, -8, 9, 6, "#ecc7b4", 1.4);
  if (glow) g = '<circle r="' + f(70 + Math.sin(t * 3) * 6) + '" fill="url(#glowO)" opacity="' + f(glow) + '"/>' + g;
  return G(x, y, s, g);
}

// ══ الحوض (رسمة واحدة للسطور 2–16) ═══════════════════════════════════
var UT = "M190 330 C185 250 455 250 450 330 C455 440 395 560 372 620 L370 740 Q370 770 345 772 L295 772 Q270 770 270 740 L268 620 C245 560 185 440 190 330 Z";
var CAVD = "M238 335 Q320 318 402 335 Q372 470 331 590 L329 772 L311 772 L309 590 Q268 470 238 335 Z";
var PELV = "M40 240 Q40 120 160 120 L480 120 Q600 120 600 240 L600 690 Q600 900 430 945 L210 945 Q40 900 40 690 Z";
// مسار الأنبوبة (من الرحم للطرف) لكل ناحية
function tubeP(m) { function X(x) { return m > 0 ? 640 - x : x; } return [[X(300), 400], [X(250), 345], [X(205), 318], [X(170), 296], [X(135), 280], [X(100), 279], [X(74), 296], [X(70), 340], [X(90), 430], [X(130), 500]]; }
function tubeSide(m) {
  function X(x) { return m > 0 ? 640 - x : x; }
  var p = 'M' + X(205) + ' 318 C' + X(150) + ' 285 ' + X(110) + ' 268 ' + X(72) + ' 296';
  var s = '<path d="' + p + '" stroke="' + INK + '" stroke-width="17" fill="none" stroke-linecap="round"/><path d="' + p + '" stroke="' + MUSCLE + '" stroke-width="12" fill="none" stroke-linecap="round"/>';
  for (var i = 0; i < 5; i++) { var a = (-40 + i * 25) * Math.PI / 180, q = 'M' + X(74) + ' 298 L' + f(X(74 - Math.cos(a) * 26)) + ' ' + f(298 + Math.sin(a) * 26); s += '<path d="' + q + '" stroke="' + INK + '" stroke-width="7" stroke-linecap="round"/><path d="' + q + '" stroke="' + MUSCLE + '" stroke-width="3.6" stroke-linecap="round"/>'; }
  s += '<ellipse cx="' + X(110) + '" cy="362" rx="38" ry="24" fill="#ecc7b4" stroke="' + INK + '" stroke-width="2.4"/><ellipse cx="' + X(110) + '" cy="362" rx="38" ry="24" fill="url(#hatch)"/>' + circle(X(100), 356, 6, BONE, false, 1.4) + circle(X(122), 368, 4, BONE, false, 1.2);
  return s + line(X(148), 362, X(205), 345, INK, 3);
}
function uterus(t, o) {
  o = o || {};
  var lw = o.lw == null ? 20 : o.lw, s = "";
  s += shape("M286 770 L262 980 L378 980 L354 770 Z", "#efcdbf", false, 2.4) + shape("M302 772 L292 980 L348 980 L338 772 Z", "#f7e3d8", false, 0);
  s += tubeSide(-1) + tubeSide(1);
  s += shape(UT, MUSCLE, true, 3);
  s += '<path d="' + CAVD + '" fill="' + CAV + '" stroke="' + LINING + '" stroke-width="' + f(lw) + '" stroke-linejoin="round" opacity=".92"/>';
  if (o.lwPulse) s += '<path d="' + CAVD + '" fill="none" stroke="#e98a7e" stroke-width="' + f(lw * 0.5) + '" opacity="' + f(o.lwPulse * (0.4 + 0.3 * Math.sin(t * 4))) + '"/>';
  s += '<path d="' + CAVD + '" fill="none" stroke="' + INK + '" stroke-width="2"/>';
  if (o.inner) s += clipD(CAVD, o.inner);
  return s;
}
// البقع المهاجرة: [x, y, r, group]
var SPOTS = [
  [196, 400, 13, "ut"], [446, 420, 12, "ut"], [262, 560, 10, "ut"],
  [92, 350, 14, "ov"], [548, 374, 13, "ov"],
  [160, 292, 10, "tu"], [470, 286, 11, "tu"],
  [52, 520, 14, "pe"], [588, 600, 13, "pe"], [140, 900, 12, "pe"], [470, 140, 11, "pe"],
  [150, 742, 13, "bl"], [210, 788, 10, "bl"],
  [520, 690, 13, "bw"], [235, 182, 12, "bw"]
];
function lesion(x, y, r, t, k, grow, bleed, seed) {
  k = pop(k); if (k <= 0) return "";
  var rr = r * (1 + 0.6 * (grow || 0)) * (1 + 0.05 * Math.sin(t * 3 + seed)), d = "", n = 12;
  for (var i = 0; i <= n; i++) { var a = i / n * 6.283, q = rr * (1 + 0.22 * Math.sin(a * 3 + seed * 1.7)); d += (i ? " L" : "M") + f(Math.cos(a) * q) + " " + f(Math.sin(a) * q); }
  var g = '<circle r="' + f(rr * 1.9) + '" fill="' + LESL + '" opacity=".22"/><path d="' + d + ' Z" fill="' + LESL + '" stroke="' + INK + '" stroke-width="1.8"/>' + circle(-rr * 0.2, -rr * 0.1, rr * 0.45, LES, false, 0) + circle(rr * 0.35, rr * 0.3, rr * 0.25, LES, false, 0);
  if (bleed > 0) for (var j = 0; j < 3; j++) { var p = wrap(t * 0.7 + j / 3 + seed * 0.13, 0, 1); g += op(bleed * Math.sin(p * Math.PI) * 1.4, dropS((hash(j + seed) - 0.5) * rr * 1.4, rr * 0.8 + p * 26, 0.28, LINING)); }
  return G(x, y, k, g);
}
// بقعة دم متجمعة حوالين البقعة
function pool(x, y, r, k) { if (k <= 0) return ""; return op(k, '<ellipse cx="' + f(x) + '" cy="' + f(y + r * 0.6) + '" rx="' + f(r * 2.4 * k) + '" ry="' + f(r * 1.2 * k) + '" fill="' + LES + '" opacity=".55" stroke="' + INK + '" stroke-width="1.2"/>'); }
// التصاقات: خيوط بتشد عضوين لبعض
function adhesion(x1, y1, x2, y2, t, k) {
  if (k <= 0) return ""; var s = "", L_ = clamp(k);
  for (var i = 0; i < 3; i++) { var o = (i - 1) * 7, mx = lerp(x1, x2, 0.5) + Math.sin(t * 2 + i) * 4, my = lerp(y1, y2, 0.5) + o, ex = lerp(x1, x2, L_), ey = lerp(y1, y2, L_) + o; s += '<path d="M' + f(x1) + ' ' + f(y1 + o) + ' Q' + f(mx) + ' ' + f(my + 8) + ' ' + f(ex) + ' ' + f(ey) + '" stroke="' + INK + '" stroke-width="4.4" fill="none" stroke-linecap="round"/><path d="M' + f(x1) + ' ' + f(y1 + o) + ' Q' + f(mx) + ' ' + f(my + 8) + ' ' + f(ex) + ' ' + f(ey) + '" stroke="#f3e2c9" stroke-width="2.4" fill="none" stroke-linecap="round"/>'; }
  return s;
}
// o.les: {group: k}، o.grow، o.bleed، o.pool، o.infl، o.adh، o.cyst، o.lw، o.inner، o.dim (تخفيت الحاجات اللي حوالين الرحم)
function pelvis(t, o) {
  o = o || {};
  var s = "", around = o.around == null ? 1 : o.around, les = o.les || {};
  s += op(around, '<path d="' + PELV + '" fill="#f4e2d6" stroke="' + PERI + '" stroke-width="10"/><path d="' + PELV + '" fill="none" stroke="' + INK + '" stroke-width="2"/><path d="' + PELV + '" fill="url(#hatch)" opacity=".35"/>');
  // القولون من فوق
  var col = 'M80 190 C140 150 200 210 260 178 C320 150 380 210 440 178 C500 150 540 190 575 175';
  s += op(around, '<path d="' + col + '" stroke="' + INK + '" stroke-width="44" fill="none" stroke-linecap="round"/><path d="' + col + '" stroke="' + BOWEL + '" stroke-width="39" fill="none" stroke-linecap="round"/>');
  for (var i = 0; i < 9; i++) { var hx = 110 + i * 54; s += op(around * 0.7, line(hx, 172 + 8 * Math.sin(i), hx + 4, 202 + 8 * Math.sin(i), "#c99a7a", 2)); }
  // المستقيم (يمين تحت)
  var rec = 'M575 175 C600 300 560 480 540 620 C525 760 470 860 410 930';
  s += op(around, '<path d="' + rec + '" stroke="' + INK + '" stroke-width="44" fill="none" stroke-linecap="round"/><path d="' + rec + '" stroke="' + BOWEL + '" stroke-width="39" fill="none" stroke-linecap="round"/>');
  // المثانة (شمال تحت)
  s += op(around, '<path d="M90 730 C80 650 190 640 240 680 C280 720 270 820 200 835 C130 845 95 800 90 730 Z" fill="' + BLAD + '" stroke="' + INK + '" stroke-width="2.4"/><path d="M110 720 C120 690 170 680 200 690" stroke="#fff" stroke-width="4" fill="none" opacity=".6" stroke-linecap="round"/>');
  s += uterus(t, o);
  // البقع
  SPOTS.forEach(function (p, i) { var k = les[p[3]]; if (k == null) k = les.all || 0; s += pool(p[0], p[1], p[2], (o.pool || 0) * clamp(k)) + lesion(p[0], p[1], p[2], t, k, o.grow, o.bleed, i + 1); });
  if (o.cyst) { var cr = 10 + 30 * o.cyst; s += '<circle cx="548" cy="362" r="' + f(cr + 4) + '" fill="' + LES + '" opacity=".3"/>' + circle(548, 362, cr, CHOC, false, 2.2) + op(0.5, '<ellipse cx="' + f(548 - cr * 0.3) + '" cy="' + f(362 - cr * 0.35) + '" rx="' + f(cr * 0.3) + '" ry="' + f(cr * 0.18) + '" fill="#fff"/>'); }
  if (o.adh) s += adhesion(110, 350, 205, 400, t, o.adh) + adhesion(450, 470, 545, 560, t, o.adh) + adhesion(140, 740, 255, 640, t, o.adh) + adhesion(470, 285, 545, 360, t, o.adh);
  if (o.infl) { SPOTS.forEach(function (p, i) { s += op(o.infl * (0.55 + 0.35 * Math.sin(t * 4 + i)), '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + f(p[2] * 3.4) + '" fill="url(#glowO)"/>'); }); }
  return s;
}
// نقط دم راجعة من الرحم عن طريق الأنابيب لجوه البطن
function retro(t, k, n) {
  var s = ""; if (k <= 0) return s;
  [-1, 1].forEach(function (m) { var P = tubeP(m); for (var i = 0; i < n; i++) { var p = wrap(t * 0.28 + i / n, 0, 1), q = along(P, p); s += op(k * Math.min(1, (1 - p) * 4), dropS(q[0], q[1], 0.36, LINING)); } });
  return s;
}
// نقط هرمونات زرقا طالعة من المبايض لكل الأماكن
function hormones(t, k) {
  var s = ""; if (k <= 0) return s;
  var targets = [[320, 360], [320, 470]].concat(SPOTS.map(function (p) { return [p[0], p[1]]; }));
  targets.forEach(function (q, i) { var src = q[0] < 320 ? [110, 362] : [530, 362]; for (var j = 0; j < 2; j++) { var p = wrap(t * 0.45 + j * 0.5 + hash(i) * 0.3, 0, 1); s += op(k * Math.sin(p * Math.PI) * 1.3, circle(lerp(src[0], q[0], p), lerp(src[1], q[1], p) - Math.sin(p * Math.PI) * 30, 6.5, HORM, false, 1.2)); } });
  return s;
}

// ══ الست (السطر 0 و20) ═══════════════════════════════════════════
// نايمة على جنبها ومتكوّرة على السرير، وشها ناحية اليمين
function bedScene(t, o) {
  o = o || {}; var s = "", br = Math.sin(t * 2.2) * 1.5, tw = o.twitch || 0;
  // الأوضة
  s += R(-200, -200, 1040, 1445, "#e9dcc2", 0, 0) + '<rect x="-200" y="-200" width="1040" height="1445" fill="url(#grid)" opacity=".5"/>' + R(-200, 760, 1040, 500, "#cdb48e", 0, 0) + line(-200, 760, 840, 760, INK, 2.4);
  // شباك
  s += R(390, 170, 170, 210, "#cfe0e6", 3, 4) + line(475, 170, 475, 380, INK, 3) + line(390, 275, 560, 275, INK, 3);
  // السرير
  s += R(40, 520, 30, 270, "#9a6a3e", 2.6, 6) + R(70, 600, 520, 40, "#9a6a3e", 2.6, 6) + R(570, 580, 24, 210, "#9a6a3e", 2.6, 6) + R(70, 566, 500, 40, "#f5f1e6", 2.4, 10);
  // المخدة
  s += '<ellipse cx="160" cy="556" rx="80" ry="26" fill="#fff" stroke="' + INK + '" stroke-width="2.4"/>';
  // الجسم: فستان مسطردة متكوّر
  s += '<path d="M200 560 C230 520 300 510 340 528 C370 540 380 560 372 572 L206 576 Z" fill="' + DRESS + '" stroke="' + INK + '" stroke-width="2.4"/><path d="M200 560 C230 520 300 510 340 528 C370 540 380 560 372 572 L206 576 Z" fill="url(#hatch)" opacity=".5"/>';
  // الغطا على الرجلين المتنية
  s += '<path d="M300 575 C300 520 360 470 430 478 C500 486 520 540 560 572 Z" fill="#a9c3cf" stroke="' + INK + '" stroke-width="2.4"/><path d="M300 575 C300 520 360 470 430 478 C500 486 520 540 560 572 Z" fill="url(#hatch)" opacity=".5"/>';
  // الدراع على البطن
  s += '<path d="M232 540 C250 560 280 566 308 556" stroke="' + INK + '" stroke-width="17" fill="none" stroke-linecap="round"/><path d="M232 540 C250 560 280 566 308 556" stroke="' + SLEEVE + '" stroke-width="12" fill="none" stroke-linecap="round"/>' + circle(314, 553 + tw * Math.sin(t * 20) * 1.5, 10, SKINB, false, 2);
  // الراس
  var hx = 170, hy = 520 + br;
  s += circle(hx - 34, hy - 18, 15, HAIR, false, 1.8) + circle(hx, hy, 32, SKINB, false, 2.4) + '<path d="M' + (hx - 32) + ' ' + (hy + 4) + ' C' + (hx - 36) + ' ' + (hy - 36) + ' ' + (hx + 10) + ' ' + (hy - 44) + ' ' + (hx + 28) + ' ' + (hy - 14) + ' C' + (hx + 6) + ' ' + (hy - 24) + ' ' + (hx - 14) + ' ' + (hy - 16) + ' ' + (hx - 20) + ' ' + (hy + 10) + ' Z" fill="' + HAIR + '" stroke="' + INK + '" stroke-width="1.6"/>';
  // عين مقفولة بقوة وحاجب متكشّر وبُق زعلان
  s += '<path d="M' + (hx + 6) + ' ' + (hy - 2) + ' l8 4 l-8 4" stroke="' + INK + '" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M' + (hx + 2) + ' ' + (hy - 12) + ' l14 4" stroke="' + INK + '" stroke-width="2.4" stroke-linecap="round"/><path d="M' + (hx + 6) + ' ' + (hy + 18) + ' q8 -6 16 0" stroke="' + INK + '" stroke-width="2.2" fill="none" stroke-linecap="round"/>';
  s += circle(hx - 4, hy + 24, 4, ORANGE, false, 1.2);
  // نقطة عرق
  var sw = wrap(t * 0.5, 0, 1); s += op(Math.sin(sw * Math.PI), G(hx + 30, hy - 26 + sw * 20, 0.25, shape("M0 -34 C14 -12 22 0 22 12 A22 22 0 0 1 -22 12 C-22 0 -14 -12 0 -34 Z", "#bfe0ef", false, 3)));
  return s;
}
// المنبّه بيرن
function alarm(x, y, t, ring) {
  var sh = ring ? Math.sin(t * 40) * 6 : 0, g = circle(-26, -40, 14, ORANGE, false, 2.4) + circle(26, -40, 14, ORANGE, false, 2.4) + circle(0, 0, 44, BONE, false, 3) + line(0, 0, 0, -26, INK, 4) + line(0, 0, 18, 8, INK, 3) + line(-26, 38, -34, 52, INK, 4) + line(26, 38, 34, 52, INK, 4);
  var s = G(x, y, 1, g, sh);
  if (ring) for (var i = 0; i < 2; i++) { var p = wrap(t * 2 + i / 2, 0, 1); s += op(1 - p, '<path d="M' + f(x - 60 - p * 20) + ' ' + f(y - 30) + ' q-10 30 0 60 M' + f(x + 60 + p * 20) + ' ' + f(y - 30) + ' q10 30 0 60" stroke="' + INK + '" stroke-width="3" fill="none"/>'); }
  return s;
}
// ست واقفة/ماشية (جانبي، وشها لليمين)
function womanWalk(x, y, s, t, walk) {
  var w = walk ? Math.sin(t * 7) : 0, g = "";
  g += '<path d="M-6 60 L' + f(-6 - 16 * w) + ' 130" stroke="' + INK + '" stroke-width="11" stroke-linecap="round"/><path d="M6 60 L' + f(6 + 16 * w) + ' 130" stroke="' + INK + '" stroke-width="11" stroke-linecap="round"/>';
  g += '<path d="M-6 60 L' + f(-6 - 16 * w) + ' 130" stroke="' + SKINB + '" stroke-width="7" stroke-linecap="round"/><path d="M6 60 L' + f(6 + 16 * w) + ' 130" stroke="' + SKINB + '" stroke-width="7" stroke-linecap="round"/>';
  g += R(-22 - 16 * w, 126, 26, 10, INK, 0, 4) + R(-4 + 16 * w, 126, 26, 10, INK, 0, 4);
  g += shape("M-20 -40 C-24 0 -34 50 -36 76 L36 76 C34 50 24 0 20 -40 Z", DRESS, true, 2.4);
  g += '<path d="M8 -30 L' + f(16 + 14 * w) + ' 30" stroke="' + INK + '" stroke-width="15" stroke-linecap="round"/><path d="M8 -30 L' + f(16 + 14 * w) + ' 30" stroke="' + SLEEVE + '" stroke-width="10" stroke-linecap="round"/>' + circle(18 + 14 * w, 36, 7, SKINB, false, 1.8);
  g += R(-6, -56, 12, 18, SKINB, 2, 3) + circle(-26, -96, 13, HAIR, false, 1.8) + circle(0, -80, 28, SKINB, false, 2.4);
  g += '<path d="M-28 -76 C-34 -110 18 -118 28 -88 C10 -96 -10 -94 -14 -70 Z" fill="' + HAIR + '" stroke="' + INK + '" stroke-width="1.6"/>';
  g += circle(12, -84, 3, INK, false, 0) + '<path d="M10 -66 q6 3 12 -1" stroke="' + INK + '" stroke-width="2" fill="none" stroke-linecap="round"/>' + circle(-8, -62, 3.5, ORANGE, false, 1);
  return G(x, y, s, g);
}

// ══ المشاهد ═════════════════════════════════════════════════════════
// 0: بنت متكوّرة على السرير من وجع الدورة… والمنبّه بيرن ومش قادرة تقوم
shot(0, camMove([320, 560, 1.05], [300, 520, 1.3]), function (u, d, t) {
  var s = bedScene(t, { twitch: 1 });
  s += painWaves(290, 556, t, ease((u - 0.4) / 0.6), 18);
  s += R(70, 420, 140, 14, "#9a6a3e", 2.4, 3) + alarm(140, 370, t, u > 2.0);
  s += crossMark(250, 360, 0.6, ease((u - 3.0) / 0.5));
  return s;
});
// 1: إزاي نسيج من جوه الرحم يطلع يعيش برّه؟ (الجسم الشفاف والحوض منوّر)
shot(1, camMove([320, 560, 1.0], [320, 640, 1.5]), function (u, d, t) {
  var s = paper(), bx = 320, by = 560, bs = 1.25;
  s += body(bx, by, bs, miniUterus(0, 82, 1, 0.9, t));
  // سهم من جوه لبرّه
  var k = ease((u - 0.8) / 0.8);
  s += arrow(bx, by + 92 * bs, bx - 100, by + 140 * bs, ORANGE, 4, k) + arrow(bx, by + 92 * bs, bx + 100, by + 140 * bs, ORANGE, 4, k);
  s += lesion(bx - 104, by + 142 * bs, 10, t, (u - 1.4) / 0.4, 0, 0, 3) + lesion(bx + 104, by + 142 * bs, 10, t, (u - 1.5) / 0.4, 0, 0, 5);
  s += qMark(470, 600, (u - 0.6) / 0.5, t);
  return s;
});
// 2: جوه الرحم فيه بطانة ناعمة
shot(2, camMove([320, 560, 0.95], [320, 470, 1.35]), function (u, d, t) {
  var s = paper() + op(1 - 0.6 * ease(u / 1.2), pelvis(t, { around: 1 })) + op(ease(u / 1.2) * 0.85, uterus(t, { lwPulse: 1 }));
  s += label(270, 400, 150, 240, "بطانة الرحم", LINING, ease((u - 0.9) / 0.8));
  s += label(420, 330, 450, 215, "الرحم", OLIVE, ease((u - 0.4) / 0.8));
  return s;
});
// 3: كل شهر البطانة بتتخن
shot(3, camMove([320, 470, 1.35], [320, 460, 1.45]), function (u, d, t) {
  var k = ease((u - 0.4) / 2.2), s = paper() + op(0.4, pelvis(t, {})) + uterus(t, { lw: lerp(10, 40, k), lwPulse: 1 });
  var day = counter(u, 0.3, 2.6, 1, 28);
  s += calPg(200, 215, ar(day), wrap(u * 4, 0, 1) < 0.25 && u < 2.6 ? wrap(u * 4, 0, 1) * 4 : 0);
  s += arrow(470, 420, 405, 420, ORANGE, 3, ease((u - 0.8) / 0.5)) + arrow(170, 420, 235, 420, ORANGE, 3, ease((u - 0.8) / 0.5));
  s += pbub(440, 210, (u - 2.2) / 0.4, circle(0, 0, 46, BONE, false, 3) + circle(0, 0, 18, EGG, true, 2) + T("حمل؟", 0, 76, 22, BLUE, 900));
  return s;
});
// 4: لو مفيش حمل، البطانة بتتقشر وتنزل مع الدم = الدورة
shot(4, camMove([320, 500, 1.3], [320, 640, 1.2]), function (u, d, t) {
  var k = ease((u - 0.6) / 2.4), s = paper() + op(0.4, pelvis(t, {})), drops = "";
  for (var i = 0; i < 10; i++) { var p = wrap(t * 0.5 + i / 10, 0, 1); drops += op(k * Math.min(1, (1 - p) * 3), dropS(320 + (hash(i) - 0.5) * 30, lerp(560, 1010, p), 0.32, LINING)); }
  s += uterus(t, { lw: lerp(40, 10, k), inner: drops }) + clipD("M290 770 L270 1045 L370 1045 L350 770 Z", drops);
  s += pbub(510, 230, 1 - (u - 0.3) / 0.4 + 0.001 > 0 ? 1 : 0, "") + crossMark(510, 230, 0.7, ease((u - 0.2) / 0.5) * (u < 0.2 ? 0 : 1));
  s += nb("الدورة الشهرية", 470, 880, (u - 2.6) / 0.4, 20);
  return s;
});
// 5: عند بعض الستات، نسيج شبه البطانة بينمو برّه الرحم
shot(5, camMove([320, 470, 1.3], [320, 520, 1.12]), function (u, d, t) {
  var k = ease((u - 1.4) / 0.6), s = paper() + pelvis(t, { les: { ut: (u - 2.0) / 0.4 } });
  s += op(k, '<path d="' + UT + '" fill="none" stroke="' + ORANGE + '" stroke-width="4" stroke-dasharray="10 8"/>');
  s += label(196, 400, 120, 560, "برّه الرحم", ORANGE, ease((u - 2.6) / 0.8));
  return s;
});
// 6: على المبايض والأنابيب والغشا
shot(6, camMove([320, 520, 1.12], [320, 520, 1.1]), function (u, d, t) {
  var s = paper() + pelvis(t, { les: { ut: 1, ov: (u - 0.2) / 0.4, tu: (u - 1.3) / 0.4, pe: (u - 2.3) / 0.4 } });
  s += op(ease((u - 2.2) / 0.6), '<path d="' + PELV + '" fill="none" stroke="' + ORANGE + '" stroke-width="5" stroke-dasharray="12 10" opacity=".8"/>');
  s += label(92, 350, 120, 250, "المبيض", OLIVE, ease((u - 0.3) / 0.6)) + label(470, 286, 520, 250, "الأنبوبة", OLIVE, ease((u - 1.4) / 0.6)) + label(52, 520, 120, 620, "الغشا", OLIVE, ease((u - 2.4) / 0.6));
  return s;
});
// 7: وساعات للمثانة والأمعاء
shot(7, camMove([320, 540, 1.1], [320, 580, 1.15]), function (u, d, t) {
  var s = paper() + pelvis(t, { les: { ut: 1, ov: 1, tu: 1, pe: 1, bl: (u - 0.4) / 0.4, bw: (u - 1.0) / 0.4 } });
  s += label(170, 770, 120, 950, "المثانة", OLIVE, ease((u - 0.4) / 0.6)) + label(520, 690, 520, 950, "الأمعاء", OLIVE, ease((u - 1.0) / 0.6));
  return s;
});
// 8: ودي بطانة الرحم المهاجرة
shot(8, camMove([320, 540, 1.15], [320, 520, 1.08]), function (u, d, t) {
  var s = paper() + pelvis(t, { les: { all: 1 }, infl: 0.35 * ease(u / 0.8) });
  SPOTS.forEach(function (p, i) { s += ring(p[0], p[1], p[2] + 10, t, ease((u - 0.2 - i * 0.05) / 0.5)); });
  s += nb("بطانة الرحم المهاجرة", 320, 60, (u - 0.5) / 0.4, 22);
  return s;
});
// 9: دم الدورة بيرجع لورا عن طريق الأنابيب جوه البطن
shot(9, camMove([320, 500, 1.05], [320, 420, 1.2]), function (u, d, t) {
  var k = ease((u - 0.6) / 0.6), s = paper() + pelvis(t, { les: { all: 0.35 }, lw: 34 });
  s += retro(t, k, 7);
  s += arrow(250, 360, 140, 290, ORANGE, 4, ease((u - 1.2) / 0.6)) + arrow(390, 360, 500, 290, ORANGE, 4, ease((u - 1.2) / 0.6));
  s += arrow(72, 320, 90, 440, ORANGE, 4, ease((u - 2.4) / 0.6)) + arrow(568, 320, 550, 440, ORANGE, 4, ease((u - 2.4) / 0.6));
  s += label(110, 279, 130, 580, "الأنابيب", OLIVE, ease((u - 1.4) / 0.6));
  return s;
});
// 10: بيحصل عند ٩٠٪ من الستات، بس مش كلهم بيجيلهم المرض
shot(10, camPush(320, 520, 1.0, 1.06), function (u, d, t) {
  var s = paper(), n = counter(u, 0.5, 1.8, 0, 9);
  for (var i = 0; i < 10; i++) { var x = 120 + (i % 5) * 100, y = 380 + Math.floor(i / 5) * 170, col = i < n ? LINING : PUTTY; if (u > 3.0) col = i === 3 ? (Math.sin(t * 6) > 0 ? ORANGE : LES) : PUTTY; s += womanIcon(x, y, col, 2.6); }
  s += nb(ar(90) + "٪", 320, 230, (u - 1.4) / 0.4, 30);
  s += ring(420, 370, 60, t, ease((u - 3.2) / 0.6));
  s += op((u - 3.6) / 0.4, T("مش كلهم", 320, 790, 34, ORANGE, 900));
  return s;
});
// 11: النسيج المهاجر بيسمع كلام الهرمونات زي البطانة الأصلية
shot(11, camMove([320, 520, 1.1], [320, 500, 1.15]), function (u, d, t) {
  var s = paper() + pelvis(t, { les: { all: 1 } }) + hormones(t, ease((u - 0.6) / 0.8));
  s += label(530, 362, 540, 250, "الهرمونات", BLUE, ease((u - 1.0) / 0.8));
  return s;
});
// 12: كل شهر بيتخن وينزف هو كمان
shot(12, camMove([320, 520, 1.1], [150, 420, 1.6]), function (u, d, t) {
  var g = ease((u - 0.2) / 1.0), s = paper() + pelvis(t, { les: { all: 1 }, grow: g, bleed: ease((u - 1.0) / 0.6), lw: 36 }) + hormones(t, 0.4);
  return s;
});
// 13: الدم ملوش مخرج، فبيفضل محبوس جوه البطن
shot(13, camMove([150, 420, 1.6], [320, 520, 1.1]), function (u, d, t) {
  var s = paper() + pelvis(t, { les: { all: 1 }, grow: 1, bleed: 1, pool: ease((u - 0.4) / 1.8), lw: 36 });
  s += op((u - 1.3) / 0.4, '<path d="' + PELV + '" fill="none" stroke="' + ORANGE + '" stroke-width="6"/>');
  s += crossMark(320, 70, 0.7, ease((u - 1.0) / 0.5)) + op((u - 1.1) / 0.4, T("مفيش مخرج", 460, 82, 28, ORANGE, 900));
  return s;
});
// 14: التهاب ووجع، والتصاقات بتلزّق الأعضاء
shot(14, camMove([320, 520, 1.1], [320, 500, 1.15]), function (u, d, t) {
  var s = paper() + pelvis(t, { les: { all: 1 }, grow: 1, pool: 1, infl: ease((u - 0.2) / 0.6), adh: ease((u - 2.0) / 1.2) });
  s += label(52, 520, 100, 640, "التهاب", ORANGE, ease((u - 0.5) / 0.6));
  s += label(497, 515, 470, 720, "التصاقات", INK, ease((u - 2.4) / 0.6));
  return s;
});
// 15: كيس الشوكولاتة على المبيض
shot(15, camMove([320, 500, 1.1], [470, 380, 1.45]), function (u, d, t) {
  var c = ease((u - 0.6) / 2.0), s = paper() + pelvis(t, { les: { all: 1 }, grow: 1, pool: 0.6, adh: 1, cyst: c });
  var inn = '<rect x="-200" y="-200" width="400" height="400" fill="#ecc7b4"/><rect x="-200" y="-200" width="400" height="400" fill="url(#hatch)" opacity=".5"/>' + circle(0, 0, 30 + 60 * c, CHOC, false, 3) + op(0.5, '<ellipse cx="' + f(-20 - 18 * c) + '" cy="' + f(-20 - 18 * c) + '" rx="' + f(10 + 14 * c) + '" ry="' + f(6 + 8 * c) + '" fill="#fff"/>');
  for (var i = 0; i < 6; i++) { var a = i + t * 0.6; inn += circle(Math.cos(a) * 40 * c, Math.sin(a * 1.3) * 40 * c, 4, "#7a4430", false, 0); }
  s += inset(420, 560, 100, inn, (u - 1.4) / 0.5) + op((u - 1.5) / 0.4, line(548, 395, 470, 470, INK, 2, ' stroke-dasharray="6 6"'));
  s += nb("كيس الشوكولاتة", 420, 700, (u - 2.8) / 0.4, 18);
  return s;
});
// 16: ممكن يأخر الحمل عند تلت لنص الستات
shot(16, camMove([470, 380, 1.45], [250, 400, 1.4]), function (u, d, t) {
  var s = paper() + pelvis(t, { les: { all: 1 }, grow: 1, pool: 0.6, adh: 1, cyst: 1 });
  // البويضة مش قادرة تعدّي من الأنبوبة
  var ex = lerp(80, 120, 0.5 + 0.5 * Math.sin(t * 2)), ey = 284;
  s += '<circle cx="' + f(ex) + '" cy="' + ey + '" r="34" fill="url(#glowW)"/>' + circle(ex, ey, 16, EGG, true, 2) + label(ex, ey + 16, 150, 520, "البويضة", OLIVE, ease((u - 0.3) / 0.6));
  s += crossMark(170, 230, 0.6, ease((u - 0.8) / 0.5));
  s += nb("من ⅓ لـ ½", 260, 120, (u - 1.8) / 0.4, 24);
  return s;
});
// 17: واحدة من كل عشر ستات في العالم
shot(17, camPush(320, 520, 1.0, 1.06), function (u, d, t) {
  var s = paper() + op(0.9, globe(320, 300, 130, t));
  for (var i = 0; i < 10; i++) { var x = 95 + i * 50, on = i === 6 && u > 1.6; s += pbub(x, 620, (u - 0.2 - i * 0.08) / 0.3, womanIcon(0, 0, on ? (Math.sin(t * 6) > 0 ? ORANGE : LES) : OLIVE, 2)); }
  s += ring(395, 615, 40, t, ease((u - 1.6) / 0.5));
  s += nb(ar(1) + " من كل " + ar(10), 320, 800, (u - 1.9) / 0.4, 26);
  return s;
});
// 18: التشخيص بياخد من ٧ لـ١٠ سنين، لأن الوجع بيتقال عليه طبيعي
shot(18, camPush(320, 520, 1.0, 1.05), function (u, d, t) {
  var n = counter(u, 0.5, 2.4, 1, 10), s = paper();
  s += calPg(320, 220, ar(n), wrap(u * 5, 0, 1) < 0.3 && u < 2.4 ? wrap(u * 5, 0, 1) * 3.3 : 0);
  for (var i = 0; i < 10; i++) s += circle(158 + i * 36, 360, 13, i < n ? (i >= 6 ? ORANGE : LINING) : BONE, false, 2);
  s += op((u - 2.4) / 0.4, T("سنين", 320, 420, 28, INK, 800));
  s += womanWalk(200, 680, 1.3, t, false) + painWaves(205, 700, t, 0.6, 12);
  s += bubble("ده طبيعي!", 440, 560, (u - 2.8) / 0.4, 30, -60);
  s += crossMark(440, 560, 0.8, ease((u - 3.6) / 0.5));
  return s;
});
// 19: مش سرطان، وليه علاج: مسكنات وهرمونات وجراحة بالمنظار
shot(19, camPush(320, 520, 1.0, 1.05), function (u, d, t) {
  var s = paper();
  s += tag("مش سرطان", 320, 220, (u - 0.2) / 0.4, OLIVE, 34) + check(500, 210, (u - 0.8) / 0.4);
  // مسكن
  s += pbub(140, 520, (u - 1.4) / 0.4, G(0, 0, 1.5, R(-50, -20, 100, 40, "#fff", 2.6, 20) + '<path d="M0 -20 H30 A20 20 0 0 1 30 20 H0 Z" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="2.6"/>', -25 + Math.sin(t * 2) * 6) + T("مسكنات", 0, 100, 26, INK, 800));
  // هرمونات
  s += pbub(320, 520, (u - 2.0) / 0.4, dropS(0, 0, 2.0, HORM) + T("هرمونات", 0, 100, 26, INK, 800));
  // منظار
  var sc = '<path d="M-60 40 L40 -40" stroke="' + INK + '" stroke-width="12" stroke-linecap="round"/><path d="M-60 40 L40 -40" stroke="#b9bcc0" stroke-width="7" stroke-linecap="round"/>' + R(-90, 30, 40, 30, "#6b6f75", 2.4, 5) + circle(42, -42, 7, "#fff6c0", false, 2) + op(0.6 + 0.4 * Math.sin(t * 5), '<circle cx="48" cy="-48" r="16" fill="url(#glowW)"/>');
  s += pbub(500, 520, (u - 2.6) / 0.4, G(0, 0, 1.3, sc) + T("منظار", 0, 100, 26, INK, 800));
  return s;
});
// 20: الوجع اللي بيوقف حياتك مش طبيعي… لازم تكشفي
shot(20, camMove([320, 560, 1.05], [400, 580, 1.15]), function (u, d, t) {
  var s = paper(), wx = lerp(120, 380, ease((u - 2.0) / 2.4)), op_ = ease((u - 3.0) / 0.8);
  // باب العيادة
  s += R(430, 420, 170, 380, CLINIC, 3, 6) + op(op_, '<rect x="440" y="430" width="150" height="370" fill="url(#glowW)"/>');
  s += '<g transform="translate(430 420) scale(' + f(1 - 0.75 * op_) + ' 1)">' + R(0, 0, 170, 380, "#9fbcb4", 3, 6) + circle(150, 200, 8, BONE, false, 2) + '</g>';
  s += R(470, 330, 90, 70, "#fff", 3, 8) + R(507, 340, 16, 50, ORANGE, 0, 2) + R(490, 357, 50, 16, ORANGE, 0, 2);
  s += line(-200, 800, 840, 800, INK, 2.4);
  s += womanWalk(wx, 596, 1.5, t, u > 2.0 && u < 4.4);
  s += bubble("طبيعي", 230, 260, (u - 0.2) / 0.4, 42) + crossMark(230, 260, 1.0, ease((u - 0.9) / 0.5));
  return s;
});
// 21: والأغرب: ممكن يوصل للرئة، فالست تكح دم مع كل دورة
shot(21, camMove([320, 640, 1.2], [310, 390, 1.45]), function (u, d, t) {
  var s = paper(), bx = 320, by = 600, bs = 1.3, lk = ease((u - 1.2) / 0.5);
  var inner = miniUterus(0, 82, 1, 0.6, t) + '<path d="M0 60 C-20 0 -30 -60 -40 -130" stroke="' + ORANGE + '" stroke-width="2.4" fill="none" stroke-dasharray="5 5" opacity="' + f(ease((u - 0.4) / 0.8)) + '"/>' + lesion(-40, -140, 13, t, lk, 0, 0, 7) + ring(-40, -140, 26, t, ease((u - 1.6) / 0.5));
  s += body(bx, by, bs, inner);
  s += label(bx - 40 * bs, by - 140 * bs, 235, 600, "الرئة", OLIVE, ease((u - 1.6) / 0.6));
  // كحة بدم
  var c = u - 3.0;
  if (c > 0) for (var i = 0; i < 7; i++) { var p = wrap(c * 0.8 + i / 7, 0, 1); s += op((1 - p) * clamp(c / 0.3), circle(bx + 10 + p * 110, by - 243 * bs + (hash(i) - 0.5) * 50 * p, 4 + 3 * hash(i + 2), BLOOD, false, 1.2)); }
  s += op((u - 3.0) / 0.3, T("كُح!", bx + 120, by - 260 * bs, 30, ORANGE, 900));
  s += pbub(460, 620, (u - 3.6) / 0.4, R(-70, -50, 140, 130, BONE, 2.6, 12) + dropS(0, -8, 0.9, LINING) + T("كل دورة", 0, 62, 22, INK, 800));
  return s;
});
