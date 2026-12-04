// البنج: مشهد لكل سطر (0 لـ21)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص هو (320, 522).
// السطور 0، 13–16 على رسمة واحدة لأوضة العمليات (orRoom). السطور 6–9 على رسمة واحدة للخلية العصبية (cellScene). 10–11 على رسمة المخ.
var STILL = {};
var BLOOD = "#b8483e", BLOODL = "#e8a59b", DRUG = "#fbfaf2", SHIRT = "#4f7aa0", SCRUB = "#6f9f94", SCRUBD = "#4f7d72", SHEET = "#a9c3cf", STEEL = "#b9bcc0", SCREEN = "#1f2a2a", ECG = "#7ee08a", MINUS = "#46698a", SEPIA = "#e2cfa6", WOOD = "#9a6a3e", COAT = "#3a3430";
function ar(n) { return String(n).replace(/\d/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[d]; }); }
function E(cx, cy, rx, ry, fill, sw, ex) { return '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '"' + (ex || "") + '/>'; }
function G(x, y, s, inner, rot) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ')' + (rot ? ' rotate(' + f(rot) + ')' : "") + ' scale(' + f(s) + ')">' + inner + '</g>'; }
function op(o, inner) { return o <= 0 ? "" : '<g opacity="' + f(clamp(o)) + '">' + inner + '</g>'; }
function line(x1, y1, x2, y2, col, w, ex) { return '<path d="M' + f(x1) + ' ' + f(y1) + ' L' + f(x2) + ' ' + f(y2) + '" stroke="' + (col || INK) + '" stroke-width="' + (w || 2) + '" stroke-linecap="round"' + (ex || "") + '/>'; }
function qMark(x, y, k, t, s) { k = pop(k); return k <= 0 ? "" : G(x, y, k * (s || 1), circle(0, 0, 58, BONE, false, 3) + T("؟", 0, 32, 96, ORANGE, 900), Math.sin((t || 0) * 3) * 8); }
function card(x, y, w, h, fill) { return R(x + 5, y + 6, w, h, INK, 0, 14) + R(x, y, w, h, fill || "#f8f2e4", 2.6, 14); }
function tag(text, x, y, k, col, sz, fill) { k = pop(k); if (k <= 0) return ""; sz = sz || 30; var w = text.length * sz * 0.66 + 40; return G(x, y, k, card(-w / 2, -sz * 0.9, w, sz * 1.8, fill) + T(text, 0, sz * 0.38, sz, col || INK, 800)); }
function bubble(text, x, y, k, sz, tx) { k = pop(k); if (k <= 0) return ""; sz = sz || 30; var w = text.length * sz * 0.6 + 40; return G(x, y, k, '<path d="M' + f(-w / 2 + 14) + ' ' + f(-sz) + ' H' + f(w / 2 - 14) + ' Q' + f(w / 2) + ' ' + f(-sz) + ' ' + f(w / 2) + ' ' + f(-sz + 14) + ' V' + f(sz - 14) + ' Q' + f(w / 2) + ' ' + f(sz) + ' ' + f(w / 2 - 14) + ' ' + f(sz) + ' H' + f((tx || 0) + 14) + ' L' + f(tx || 0) + ' ' + f(sz + 26) + ' L' + f((tx || 0) - 4) + ' ' + f(sz) + ' H' + f(-w / 2 + 14) + ' Q' + f(-w / 2) + ' ' + f(sz) + ' ' + f(-w / 2) + ' ' + f(sz - 14) + ' V' + f(-sz + 14) + ' Q' + f(-w / 2) + ' ' + f(-sz) + ' ' + f(-w / 2 + 14) + ' ' + f(-sz) + ' Z" fill="#fff" stroke="' + INK + '" stroke-width="2.6"/>' + T(text, 0, sz * 0.36, sz, INK, 800)); }
function zzz(x, y, t, k, col) { if (k <= 0) return ""; var s = ""; for (var i = 0; i < 3; i++) { var p = (t * 0.45 + i / 3) % 1; s += op(k * Math.sin(p * Math.PI), T("z", x + p * 40 + i * 4, y - p * 70, 20 + p * 22, col || BLUE, 900)); } return s; }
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
function brainS(x, y, s, t, glow) {
  var d = '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')">';
  if (glow) d += '<circle cx="0" cy="0" r="' + f(190 + Math.sin(t * 3) * 10) + '" fill="url(#glowO)" opacity="' + f(0.5 * glow) + '"/>';
  d += shape("M-150 10 C-170 -60 -120 -130 -40 -140 C20 -160 110 -140 150 -80 C185 -30 170 40 120 60 C90 80 50 70 20 80 C-30 100 -90 90 -120 60 C-140 45 -148 30 -150 10 Z", "#e8b8b0", true, 2.8);
  d += '<path d="M-110 -40 C-80 -70 -60 -30 -30 -60 C0 -90 20 -50 50 -80 C80 -100 100 -60 130 -70 M-120 20 C-90 0 -60 30 -30 0 C0 -20 30 20 60 -10 C90 -30 110 10 140 0 M-60 -110 C-40 -90 -20 -120 10 -100" stroke="' + INK + '" stroke-width="2" fill="none" opacity=".55"/>';
  d += shape("M60 70 C100 70 130 90 120 110 C100 130 60 120 50 95 Z", "#d99d95", true, 2.4);   // المخيخ
  return d + '</g>';
}

// ══ أوضة العمليات (رسمة واحدة للسطور 0 و13–16) ═══════════════════════
// الترابيزة من x=70 لـ500، وسطحها y=650. راس زيزو عند HX. فكري (دكتور التخدير) واقف ورا الراس.
var HX = 440, HY = 612, TY = 650;
// زيزو نايم على ضهره (جانبي): eyes 1 مفتوحة و0 مقفولة، br نفس الصدر، armLimp العضلات مرتخية
function patient(t, o) {
  o = o || {}; var br = o.br == null ? Math.sin(t * 1.6) : o.br, e = o.eyes == null ? 0 : o.eyes, s = "";
  // الملاية فوق الجسم
  var hump = 46 + br * 5;
  s += shape("M88 " + TY + " C92 " + (TY - 34) + " 150 " + (TY - 40) + " 200 " + (TY - 34) + " C250 " + (TY - 30) + " 280 " + (TY - hump + 10) + " 330 " + (TY - hump) + " C370 " + (TY - hump - 4) + " 395 " + (TY - hump + 2) + " 410 " + (TY - 30) + " L410 " + TY + " Z", SHEET, true, 2.4);
  s += '<path d="M200 ' + (TY - 34) + ' C240 ' + (TY - 20) + ' 300 ' + (TY - 22) + ' 330 ' + (TY - 18) + '" stroke="#7f9ba8" stroke-width="1.6" fill="none"/>';
  // الرقبة والراس (بروفايل، الوش لفوق)
  s += R(400, TY - 32, 26, 24, SKIN, 2, 6);
  s += E(HX, HY, 34, 30, SKIN, 2.4);
  s += '<path d="M' + (HX + 4) + ' ' + (HY - 28) + ' q6 -14 14 -4 q-2 6 -6 8" fill="' + SKIN + '" stroke="' + INK + '" stroke-width="2"/>';   // المناخير
  s += '<path d="M' + (HX + 26) + ' ' + (HY - 16) + ' C' + (HX + 44) + ' ' + (HY - 6) + ' ' + (HX + 44) + ' ' + (HY + 26) + ' ' + (HX + 20) + ' ' + (HY + 30) + ' C' + (HX + 30) + ' ' + (HY + 10) + ' ' + (HX + 26) + ' ' + (HY - 4) + ' ' + (HX + 14) + ' ' + (HY - 10) + ' Z" fill="#2b2b2b"/>';   // الشعر
  s += E(HX + 8, HY + 2, 6, 8, SKIN, 1.6);   // الودن
  if (e > 0.15) s += E(HX - 14, HY - 16, 5 * e + 1, 4, "#fff", 1.4) + '<circle cx="' + (HX - 14) + '" cy="' + (HY - 17) + '" r="' + f(2.2 * e) + '" fill="' + INK + '"/>';
  else s += '<path d="M' + (HX - 20) + ' ' + (HY - 16) + ' q6 5 12 0" stroke="' + INK + '" stroke-width="2.2" fill="none" stroke-linecap="round"/>';
  s += '<path d="M' + (HX - 22) + ' ' + (HY - 26) + ' q8 -5 15 -1" stroke="' + INK + '" stroke-width="2" fill="none" stroke-linecap="round"/>';   // الحاجب
  if (o.mouth) s += E(HX - 26, HY + 4, 4, 5 * o.mouth, "#7a3b33", 1.4);
  // الدراع على الملاية، والإيد فيها الكانيولا
  var ay = o.armLimp ? 6 : 0;
  s += '<path d="M404 ' + (TY - 30) + ' C380 ' + (TY - 22 + ay) + ' 350 ' + (TY - 20 + ay) + ' 318 ' + (TY - 18 + ay) + '" stroke="' + INK + '" stroke-width="19" stroke-linecap="round" fill="none"/><path d="M404 ' + (TY - 30) + ' C380 ' + (TY - 22 + ay) + ' 350 ' + (TY - 20 + ay) + ' 318 ' + (TY - 18 + ay) + '" stroke="' + SKIN + '" stroke-width="15" stroke-linecap="round" fill="none"/>';
  s += E(306, TY - 18 + ay, 16, 10, SKIN, 2);
  if (o.cannula !== false) s += R(318, TY - 32 + ay, 24, 10, "#f4efe0", 1.4, 2) + R(326, TY - 36 + ay, 8, 8, "#e9a23b", 1.4, 2);
  return s;
}
function table() {
  return R(70, TY, 440, 18, STEEL, 2.4, 4) + '<rect x="70" y="' + TY + '" width="440" height="18" fill="url(#hatch)"/>' + R(270, TY + 18, 40, 150, "#8e9298", 2.2) + R(200, TY + 168, 180, 16, "#7b7f85", 2.2, 4);
}
function room(t) {
  var s = paper() + '<rect x="-600" y="' + (TY + 184) + '" width="1840" height="600" fill="#ddd2ba"/>' + line(-600, TY + 184, 1240, TY + 184, INK, 2.4);
  // لمبة العمليات فوق
  s += line(300, -200, 300, 190, INK, 4) + '<path d="M300 210 L420 470 L180 470 Z" fill="url(#cone)" opacity=".0"/>';
  s += '<ellipse cx="300" cy="230" rx="' + f(230 + Math.sin(t * 2) * 6) + '" ry="70" fill="url(#glowW)" opacity=".8"/>' + shape("M220 230 Q300 170 380 230 Z", "#d9dcd6", true, 2.4) + E(300, 232, 70, 10, "#fff8dc", 2);
  return s;
}
function ivPole(x, t, o) {
  o = o || {}; var s = line(x, 300, x, TY + 180, "#7b7f85", 5) + line(x - 22, 300, x + 22, 300, "#7b7f85", 5);
  s += shape("M" + (x - 22) + " 310 h44 v70 q0 18 -22 18 q-22 0 -22 -18 Z", "#eef3f2", false, 2) + '<rect x="' + (x - 20) + '" y="' + f(330 + (o.level == null ? 0 : (1 - o.level) * 40)) + '" width="40" height="' + f(48 - (o.level == null ? 0 : (1 - o.level) * 40)) + '" fill="' + DRUG + '" opacity=".9"/>' + T("IV", x, 360, 16, GREY, 800);
  if (o.drip !== false) { var p = (t * 1.4) % 1; s += R(x - 5, 400, 10, 22, "#eef3f2", 1.4, 2) + '<circle cx="' + x + '" cy="' + f(404 + p * 14) + '" r="2.6" fill="' + INK + '" opacity="' + f(1 - p) + '"/>'; }
  return s;
}
// خرطوم المحلول من الكيس لحد الكانيولا
function ivLine(x, t, flowOn) {
  var P = [[x, 422], [x, 500], [x - 20, 560], [340, 600], [334, TY - 32]], s = '<path d="' + poly(P) + '" stroke="' + INK + '" stroke-width="4.2" fill="none" stroke-linejoin="round"/><path d="' + poly(P) + '" stroke="#eef3f2" stroke-width="2.2" fill="none" stroke-linejoin="round"/>';
  if (flowOn) for (var i = 0; i < 5; i++) { var q = along(P, (t * 0.5 + i / 5) % 1); s += '<circle cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" r="4" fill="' + DRUG + '" stroke="' + INK + '" stroke-width="1.2"/>'; }
  return s;
}
// شاشة المراقبة: ecg نبض بيجري، وأرقام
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
// جهاز التنفس (منفاخ بيطلع وينزل) على عربية: x النص، y الأرض
function ventilator(x, y, t, o) {
  o = o || {}; var ph = (Math.sin(t * 1.6) + 1) / 2, s = R(x - 56, y - 260, 112, 250, "#d9dcd6", 2.4, 8) + '<rect x="' + (x - 56) + '" y="' + (y - 260) + '" width="112" height="250" fill="url(#hatch)"/>';
  s += R(x - 44, y - 248, 88, 56, SCREEN, 2, 4); var w = ""; for (var i = 0; i <= 30; i++) w += (i ? "L" : "M") + f(x - 38 + i * 2.5) + " " + f(y - 220 + Math.sin(i * 0.3 - t * 1.6) * 12); s += '<path d="' + w + '" stroke="#8fd3f0" stroke-width="2.2" fill="none"/>';
  // المنفاخ جوه أسطوانة إزاز
  var bh = 40 + ph * 50; s += R(x - 34, y - 180, 68, 120, "#eef3f2", 2, 6);
  for (var k = 0; k < 5; k++) { var yy = y - 64 - k * bh / 5; s += '<path d="M' + (x - 26) + ' ' + f(yy) + ' L' + (x + 26) + ' ' + f(yy) + ' L' + (x + 20) + ' ' + f(yy - bh / 10) + ' L' + (x - 20) + ' ' + f(yy - bh / 10) + ' Z" fill="#8fb7c9" stroke="' + INK + '" stroke-width="1.4"/>'; }
  s += R(x - 28, y - 70 - bh, 56, 8, "#5e7f8f", 1.6, 2);
  if (o.vap) {   // إناء الغاز (vaporizer) فوق الجهاز
    var gv = o.vapOn == null ? 1 : o.vapOn; s += R(x - 30, y - 330, 60, 70, "#e2b23a", 2.4, 6) + '<rect x="' + (x - 30) + '" y="' + (y - 330) + '" width="60" height="70" fill="url(#hatch)"/>' + circle(x, y - 296, 18, BONE, false, 2) + G(x, y - 296, 1, line(0, 0, 0, -14, INK, 3), lerp(-120, 60, gv)) + T("غاز", x, y - 340, 20, INK, 800);
  }
  s += circle(x - 36, y, 9, "#3b3f46", false, 2) + circle(x + 36, y, 9, "#3b3f46", false, 2);
  return s;
}
// خرطوم متعرج من (x1,y1) لـ(x2,y2) وجواه نقط بتمشي
function hose(P, t, on, col, w) {
  var s = '<path d="' + poly(P) + '" stroke="' + INK + '" stroke-width="' + ((w || 10) + 3) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="' + poly(P) + '" stroke="#cfdde2" stroke-width="' + (w || 10) + '" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="3 3"/>';
  if (on > 0) for (var i = 0; i < 6; i++) { var q = along(P, (t * 0.45 + i / 6) % 1); s += '<circle cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" r="3.6" fill="' + (col || "#e2b23a") + '" opacity="' + f(on) + '" stroke="' + INK + '" stroke-width="1"/>'; }
  return s;
}
// بامب حقن: شاشة برقم، وسرنجة بيضا جواه
function pump(x, y, t, on) {
  var s = R(x - 46, y - 34, 92, 68, "#d9dcd6", 2.4, 6) + R(x - 38, y - 26, 44, 24, SCREEN, 1.6, 3) + T(on > 0.5 ? ar("8") : ar("0"), x - 16, y - 7, 18, on > 0.5 ? ECG : "#ff6b5a", 800);
  s += R(x - 38, y + 6, 70, 16, DRUG, 1.6, 3) + R(x + 18 - (on > 0.5 ? (t * 3) % 10 : 0), y + 4, 8, 20, "#9aa0a6", 1.4, 2);
  s += circle(x + 26, y - 14, 8, on > 0.5 ? "#7ee08a" : "#ff6b5a", false, 1.6);
  return s;
}
// المشهد كله: o.doc (فكري)، o.mask، o.vent، o.monitor ...
function orRoom(t, o) {
  o = o || {}; var s = room(t);
  if (o.monitor !== false) s += monitor(120, 380, 1, t, o.mon);
  s += ivPole(250, t, { level: o.ivLevel, drip: o.drip });
  if (o.vent) s += ventilator(585, TY + 184, t, { vap: o.vap, vapOn: o.vapOn });
  if (o.doc !== false) s += fikri(o.docX || 470, 520, 1, t, { hand: o.hand, hx: o.hx, hy: o.hy });
  s += table() + patient(t, o.pt) + ivLine(250, t, o.ivFlow);
  if (o.tube) s += hose([[HX - 20, HY + 2], [HX + 30, HY + 40], [520, TY - 30], [560, TY - 70], [585, TY - 60]], t, o.tube, "#cfe3e6", 9);
  if (o.mask) s += mask(HX - 28, HY - 20, o.mask);
  if (o.gas) s += hose([[585, TY - 200], [620, TY - 150], [600, TY - 90], [540, TY - 40], [HX + 10, HY - 50], [HX - 20, HY - 34]], t, o.gas, "#e2b23a", 8);
  if (o.pump != null) s += pump(250, 470, t, o.pump);
  return s;
}

// ══ الإيد والكانيولا والسرنجة (السطور 2 و3) ══════════════════════════
function armClose(t, push) {
  var s = paper();
  s += '<path d="M-40 640 C120 610 260 600 400 590" stroke="' + INK + '" stroke-width="124" stroke-linecap="round" fill="none"/><path d="M-40 640 C120 610 260 600 400 590" stroke="' + SKIN + '" stroke-width="118" stroke-linecap="round" fill="none"/>';
  s += shape("M380 540 C430 520 500 530 540 560 C560 575 600 580 620 600 C600 610 570 606 540 604 C520 640 470 660 420 650 C390 646 370 630 370 600 Z", SKIN, false, 2.4);
  // الوريد
  var V = [[-40, 626], [100, 604], [230, 592], [330, 584], [440, 584]];
  s += '<path d="' + poly(V) + '" stroke="#6d8fb5" stroke-width="12" fill="none" stroke-linecap="round" opacity=".75"/>';
  s += '<path d="M-40 680 C120 660 260 650 400 640" stroke="' + SKINS + '" stroke-width="3" fill="none" opacity=".6"/>';
  if (push > 0) for (var i = 0; i < 7; i++) { var p = ((t * 0.35 + i / 7) % 1) * clamp(push * 1.4); var q = along([[330, 584], [230, 592], [100, 604], [-40, 626]], p); s += '<circle cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" r="5" fill="' + DRUG + '" stroke="' + INK + '" stroke-width="1.2"/>'; }
  // الكانيولا: لزقة + جسم + سن جوه الوريد
  s += R(320, 548, 70, 44, "#f4efe0", 1.8, 6) + '<rect x="320" y="548" width="70" height="44" fill="url(#hatch)"/>' + R(370, 556, 70, 22, "#e9a23b", 2, 6) + R(432, 550, 20, 34, "#e9a23b", 2, 4) + line(340, 584, 372, 570, "#9aa0a6", 3);
  return s;
}
// سرنجة كبيرة (أفقية): fill كمية السايل، px مكان المكبس 0..1
function syringe(x, y, s, fill, px, t) {
  var d = R(-150, -30, 260, 60, "#eef3f2", 2.6, 8);
  d += '<rect x="' + f(-150 + 4 + 252 * (1 - fill)) + '" y="-26" width="' + f(252 * fill) + '" height="52" fill="' + DRUG + '"/><rect x="-146" y="-26" width="252" height="52" fill="url(#hatch)" opacity=".4"/>';
  for (var i = 0; i < 8; i++) d += line(-120 + i * 30, -30, -120 + i * 30, -16, INK, 1.6);
  var pxp = -150 + 252 * (1 - fill);
  d += R(pxp - 8, -28, 14, 56, "#6b6f75", 2, 3) + R(pxp - 170, -8, 168, 16, "#cfd3d8", 2, 3) + R(pxp - 184, -38, 16, 76, "#cfd3d8", 2.2, 4);
  d += R(110, -8, 30, 16, "#eef3f2", 2, 3) + line(140, 0, 220, 0, "#8e9298", 3);
  return G(x, y, s, d);
}
function milkGlass(x, y, s, t) {
  var d = shape("M-50 -90 L50 -90 L40 90 L-40 90 Z", "#eef3f2", false, 2.6) + shape("M-46 -50 L46 -50 L40 86 L-40 86 Z", "#fdfcf6", false, 0);
  d += '<path d="M-46 -50 Q-23 ' + f(-56 + Math.sin(t * 3) * 3) + ' 0 -50 T46 -50" stroke="' + INK + '" stroke-width="1.4" fill="none"/><path d="M-50 -90 L50 -90 L40 90 L-40 90 Z" fill="none" stroke="' + INK + '" stroke-width="2.6"/>' + line(28, -70, 22, 70, "#fff", 4, ' opacity=".8"');
  return G(x, y, s, d);
}

// ══ الخلايا العصبية ═════════════════════════════════════════════════
// خلية عصبية: (x,y) الجسم، r حجمه، calm من 0 (شغالة بشرارات) لـ1 (هادية خالص)
function neuron(x, y, r, t, calm, seed) {
  calm = clamp(calm || 0); seed = seed || 0; var s = "", col = calm > 0 ? "#e8b07a" : "#f0b46a", dc = "";
  for (var i = 0; i < 7; i++) {
    var a = i / 7 * 6.283 + seed + 0.3, L0 = r * (1.6 + hash(i + seed * 7) * 0.9), x2 = x + Math.cos(a) * L0, y2 = y + Math.sin(a) * L0, mx = x + Math.cos(a + 0.25) * L0 * 0.55, my = y + Math.sin(a + 0.25) * L0 * 0.55;
    dc += "M" + f(x + Math.cos(a) * r * 0.8) + " " + f(y + Math.sin(a) * r * 0.8) + " Q" + f(mx) + " " + f(my) + " " + f(x2) + " " + f(y2);
    dc += " M" + f(lerp(x, x2, 0.7)) + " " + f(lerp(y, y2, 0.7)) + " l" + f(Math.cos(a - 0.7) * r * 0.5) + " " + f(Math.sin(a - 0.7) * r * 0.5) + " M" + f(lerp(x, x2, 0.8)) + " " + f(lerp(y, y2, 0.8)) + " l" + f(Math.cos(a + 0.7) * r * 0.4) + " " + f(Math.sin(a + 0.7) * r * 0.4) + " ";
  }
  s += '<path d="' + dc + '" stroke="' + INK + '" stroke-width="' + f(r * 0.22 + 2.6) + '" fill="none" stroke-linecap="round"/><path d="' + dc + '" stroke="' + col + '" stroke-width="' + f(r * 0.22) + '" fill="none" stroke-linecap="round"/>';
  var bd = ""; for (var j = 0; j < 12; j++) { var b = j / 12 * 6.283, rr = r * (1 + 0.12 * Math.sin(j * 2.3 + seed)); bd += (j ? "L" : "M") + f(x + Math.cos(b) * rr) + " " + f(y + Math.sin(b) * rr); }
  s += shape(bd + " Z", col, true, 2.4) + circle(x, y, r * 0.38, "#c98a5a", false, 2);
  if (calm < 1) { var gl = (1 - calm) * (0.5 + 0.5 * Math.abs(Math.sin(t * 6 + seed))); s += '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r * 1.8) + '" fill="url(#glowO)" opacity="' + f(gl * 0.7) + '"/>'; }
  if (calm > 0) s += '<g opacity="' + f(calm * 0.45) + '">' + circle(x, y, r * 1.05, "#8aa3b8", false, 0) + '</g>';
  return s;
}
// شرارة صغيرة (برق)
function spark(x, y, s, a) { return a <= 0 ? "" : G(x, y, s, '<path d="M4 -20 L-8 2 L0 2 L-4 20 L10 -4 L2 -4 Z" fill="#f2d24a" stroke="' + INK + '" stroke-width="1.6" stroke-linejoin="round"/>', 0).replace("<g ", '<g opacity="' + f(a) + '" '); }
// إشارة بتمشي بين خليتين
function signal(x1, y1, x2, y2, t, k, ph) { if (k <= 0) return ""; var p = ((t * 0.8 + (ph || 0)) % 1); return '<path d="M' + f(x1) + ' ' + f(y1) + ' L' + f(x2) + ' ' + f(y2) + '" stroke="' + INK + '" stroke-width="2" stroke-dasharray="4 6" opacity=".4"/>' + spark(lerp(x1, x2, p), lerp(y1, y2, p), 0.7, k); }

// ── رسمة الخلية الواحدة (6–9): جسم الخلية عند (320,700)، والبوابة على الغشا فوق عند (320,470) ──
var CX = 320, CY = 720, CR = 210, GX = 320, GY = 512;
// press من 0 لـ1 الفرامل اتداست، open من 0 لـ1 البوابة اتفتحت، ions كمية الشحنات السالبة، calm هدوء الخلية، mols جزيئات البنج
function cellScene(t, o) {
  o = o || {}; var s = paper(), calm = clamp(o.calm || 0);
  // بره الخلية (فوق) فيه شحنات سالبة سايبة
  s += '<rect x="-600" y="-600" width="1840" height="1110" fill="#e9e0ca"/>';
  // جسم الخلية الكبير (من جوه) + غشا
  s += shape("M-200 " + (GY + 8) + " C-100 " + (GY + 4) + " 0 " + (GY + 14) + " 120 " + (GY + 6) + " C220 " + (GY) + " 260 " + (GY + 4) + " 320 " + (GY + 4) + " C380 " + (GY + 4) + " 420 " + GY + " 520 " + (GY + 6) + " C640 " + (GY + 14) + " 740 " + (GY + 4) + " 840 " + (GY + 8) + " L840 1400 L-200 1400 Z", calm > 0 ? "#f0cfa6" : "#f3c890", true, 0);
  s += '<g opacity="' + f(calm * 0.4) + '"><rect x="-600" y="' + (GY + 8) + '" width="1840" height="900" fill="#9fb3c4"/></g>';
  // الغشا: طبقتين ورا بعض
  for (var i = -12; i < 22; i++) { var x = i * 30 + 5; if (Math.abs(x - GX) < 52) continue; s += circle(x, GY - 6, 9, "#e6a98c", false, 1.6) + circle(x, GY + 20, 9, "#e6a98c", false, 1.6) + line(x - 3, GY + 2, x - 3, GY + 12, INK, 1.4) + line(x + 3, GY + 2, x + 3, GY + 12, INK, 1.4); }
  // النواة وشرارات جوه الخلية
  s += E(CX, CY + 160, 90, 70, "#c98a5a", 2.4) + '<ellipse cx="' + CX + '" cy="' + (CY + 160) + '" rx="90" ry="70" fill="url(#hatch)"/>';
  for (var k = 0; k < 5; k++) { var px = CX - 220 + hash(k) * 440, py = CY - 80 + hash(k + 4) * 200 + Math.sin(t * 3 + k) * 8; s += spark(px, py, 1.3, (1 - calm) * (0.5 + 0.5 * Math.abs(Math.sin(t * 5 + k)))); }
  // البوابة (بروتين): نصين بيتفتحوا
  var op_ = clamp(o.open || 0), gap = 6 + op_ * 26;
  s += shape("M" + f(GX - gap - 40) + " " + (GY - 40) + " Q" + f(GX - gap - 48) + " " + GY + " " + f(GX - gap - 40) + " " + (GY + 40) + " L" + f(GX - gap) + " " + (GY + 34) + " Q" + f(GX - gap + 6) + " " + GY + " " + f(GX - gap) + " " + (GY - 34) + " Z", "#7c9c5a", true, 2.4);
  s += shape("M" + f(GX + gap + 40) + " " + (GY - 40) + " Q" + f(GX + gap + 48) + " " + GY + " " + f(GX + gap + 40) + " " + (GY + 40) + " L" + f(GX + gap) + " " + (GY + 34) + " Q" + f(GX + gap - 6) + " " + GY + " " + f(GX + gap) + " " + (GY - 34) + " Z", "#7c9c5a", true, 2.4);
  // دواسة الفرامل (مستقبل GABA) على جنب البوابة
  var pr = clamp(o.press || 0), ang = lerp(-28, 6, pr) + (pr > 0.9 ? Math.sin(t * 20) * 1 : 0);
  s += G(GX + gap + 48, GY - 44, 1, R(-4, -6, 10, 12, "#6b6f75", 1.6, 2) + '<g transform="rotate(' + f(ang) + ')">' + line(0, 0, 66, 0, INK, 7) + line(0, 0, 66, 0, "#9aa0a6", 4) + R(58, -14, 34, 16, "#3b3f46", 2, 4) + '</g>');
  // شحنات سالبة: بره بتلف، ولما البوابة تفتح بتنزل لجوه
  var n = 14; for (var j = 0; j < n; j++) {
    var ph = (t * 0.25 + hash(j)) % 1, bx = GX - 260 + hash(j + 3) * 520, by = GY - 120 - hash(j + 6) * 180 + Math.sin(t * 2 + j) * 8, ix, iy;
    if (op_ > 0.2 && j < n * (o.ions || 0)) { var q = (t * 0.55 + j / n) % 1; ix = q < 0.5 ? lerp(bx, GX, q * 2) : GX + Math.sin(j) * 120 * (q - 0.5) * 2; iy = q < 0.5 ? lerp(by, GY - 30, q * 2) : lerp(GY - 30, GY + 200 + hash(j + 9) * 160, (q - 0.5) * 2); }
    else { ix = bx; iy = by; }
    s += circle(ix, iy, 13, "#9fc0dc", false, 1.8) + line(ix - 6, iy, ix + 6, iy, INK, 3);
  }
  // جزيئات البنج (بيضا) بتنزل على الدواسة
  if (o.mols) for (var m = 0; m < 3; m++) { var mk = clamp((o.mols - m * 0.2) / 0.6), mx = lerp(GX + 200 + m * 50, GX + gap + 120 + m * 22, mk), my = lerp(GY - 380 - m * 40, GY - 66 - m * 30, mk); s += drugHex(mx, my, 18, t * 40 + m * 30); }
  return s;
}
function drugHex(x, y, r, a) { var d = ""; for (var i = 0; i < 6; i++) { var b = i / 6 * 6.283 + a * 0.0174; d += (i ? "L" : "M") + f(x + Math.cos(b) * r) + " " + f(y + Math.sin(b) * r); } return '<path d="' + d + ' Z" fill="' + DRUG + '" stroke="' + INK + '" stroke-width="2.2"/>' + '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r * 0.3) + '" fill="#d9dcd6" stroke="' + INK + '" stroke-width="1.2"/>'; }

// ══ المخ من الجنب بالمهاد (10–11) ═══════════════════════════════════
var THX = 300, THY = 520;
var CORTEX = [[110, 430], [150, 330], [230, 270], [330, 255], [430, 285], [500, 360], [520, 460], [470, 560], [160, 560]];
function brainSide(t, o) {
  o = o || {}; var off = clamp(o.off || 0), s = paper();
  s += '<path d="M330 600 C330 680 350 760 360 860" stroke="' + INK + '" stroke-width="44" fill="none" stroke-linecap="round"/><path d="M330 600 C330 680 350 760 360 860" stroke="#e3b4a8" stroke-width="38" fill="none" stroke-linecap="round"/>';   // جذع المخ والنخاع
  s += brainS(320, 450, 1.75, t, 0);
  // المهاد
  // خطوط المهاد للقشرة
  for (var i = 0; i < CORTEX.length; i++) {
    var c = CORTEX[i], broken = off * CORTEX.length > i, mx = lerp(THX, c[0], 0.5), my = lerp(THY, c[1], 0.5);
    if (!broken) { s += line(THX, THY, c[0], c[1], ORANGE, 4, ' opacity=".85"'); var p = (t * 0.9 + hash(i)) % 1; s += '<circle cx="' + f(lerp(THX, c[0], p)) + '" cy="' + f(lerp(THY, c[1], p)) + '" r="6" fill="#f2d24a" stroke="' + INK + '" stroke-width="1.4"/>'; }
    else { s += line(THX, THY, lerp(THX, c[0], 0.38), lerp(THY, c[1], 0.38), GREY, 3, ' stroke-dasharray="6 6"') + line(lerp(THX, c[0], 0.62), lerp(THY, c[1], 0.62), c[0], c[1], GREY, 3, ' stroke-dasharray="6 6"'); }
    s += circle(c[0], c[1], 8, broken ? PUTTY : "#f2d24a", false, 1.6);
  }
  // الإحساس طالع من النخاع للمهاد
  if (off < 1) for (var k = 0; k < 4; k++) { var q = (t * 0.6 + k / 4) % 1; s += '<circle cx="' + f(lerp(358, 330, q)) + '" cy="' + f(lerp(840, 560, q)) + '" r="6" fill="#8fd3f0" stroke="' + INK + '" stroke-width="1.4" opacity="' + f(1 - off) + '"/>'; }
  s += E(THX, THY, 34, 24, off > 0.99 ? PUTTY : "#e2803a", 2.6) + '<ellipse cx="' + THX + '" cy="' + THY + '" rx="34" ry="24" fill="url(#hatch)"/>';
  if (off > 0) s += '<g opacity="' + f(off * 0.35) + '"><path d="M-600 -600 H1240 V1400 H-600 Z" fill="#2a2622"/></g>';
  return s;
}

// ══ عمق النوم والبنج (12) ═══════════════════════════════════════════
function depthScene(t, u) {
  var s = paper(), x = 200, y0 = 240, y1 = 900;
  s += '<defs><linearGradient id="deep" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6efd9"/><stop offset=".5" stop-color="#9fb8cc"/><stop offset="1" stop-color="#2f4559"/></linearGradient></defs>';
  s += R(x - 40, y0, 80, y1 - y0, "url(#deep)", 2.6, 30);
  var L = [["صاحي", 320, INK], ["نوم", 520, INK], ["بنج", 800, "#fff"]];
  for (var i = 0; i < 3; i++) s += line(x - 40, L[i][1], x + 60, L[i][1], INK, 2, ' stroke-dasharray="6 5"') + T(L[i][0], x + 72, L[i][1] + 14, 44, INK, 800, "end");
  // زيزو (راسه) بينزل
  var k = ease((u - 0.2) / 2.0), my = lerp(300, 810, k);
  s += G(x, my, 0.9, E(0, 0, 30, 28, SKIN, 2.4) + '<path d="M-28 -6 C-30 -30 30 -34 28 -8 C20 -18 -20 -20 -28 -6 Z" fill="#2b2b2b"/><path d="M-14 4 q6 4 12 0 M6 4 q6 4 12 0" stroke="' + INK + '" stroke-width="2" fill="none"/>');
  s += zzz(x + 20, my - 30, t, k > 0.2 && k < 0.6 ? 1 : 0);
  // المشرط: في النوم هيصحيك، في البنج لأ
  var sk = ease((u - 2.2) / 0.6);
  s += G(470, 640, pop(sk), R(-10, -90, 20, 120, "#cfd3d8", 2, 4) + shape("M-10 30 L10 30 L4 110 Q0 120 -4 110 Z", "#e9edf0", false, 2), Math.sin(t * 3) * 10 - 20);
  s += tag("مش هتحس", 470, 840, (u - 2.6) / 0.5, ORANGE, 30);
  return s;
}

// ══ الجسم بيطلّع الدوا (17) ═════════════════════════════════════════
function glowAt(x, y, r, t, col) { return '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r * (1 + 0.1 * Math.sin(t * 4))) + '" fill="url(#' + (col || "glowO") + ')" opacity=".85"/>'; }

// ══ زمان (19–21): أوضة عمليات قديمة بالسيبيا ══════════════════════════
function sepia() { return '<rect x="-600" y="-600" width="1840" height="2000" fill="' + SEPIA + '"/><rect x="-600" y="-600" width="1840" height="2000" fill="url(#grid)" opacity=".5"/>'; }
// راجل من زمان (جانبي): بدلة سودا، شنب. flip يبص شمال. arm زاوية الدراع
function oldMan(x, y, s, t, o) {
  o = o || {}; var b = Math.sin(t * 2 + x) * 1.2, g = "";
  g += shape("M-30 0 L-26 -100 Q0 -112 26 -100 L30 0 Z", COAT, true, 2.2) + '<path d="M-6 -104 L0 -80 L6 -104" fill="#f4efe0" stroke="' + INK + '" stroke-width="1.6"/>';
  g += R(-24, 0, 18, 70, "#3b3530", 2) + R(6, 0, 18, 70, "#3b3530", 2) + R(-28, 66, 26, 10, INK, 0, 3) + R(4, 66, 26, 10, INK, 0, 3);
  g += R(-7, -120, 14, 16, SKIN, 2, 3) + E(2, -140, 22, 24, SKIN, 2.2) + '<path d="M-20 -146 Q-18 -168 4 -166 Q24 -164 22 -146 Q16 -158 2 -156 Q-12 -156 -20 -146 Z" fill="' + (o.hair || "#5a4636") + '" stroke="' + INK + '" stroke-width="1.4"/>';
  g += '<circle cx="12" cy="-142" r="2.6" fill="' + INK + '"/><path d="M8 -128 q8 3 14 -2" stroke="' + INK + '" stroke-width="3" fill="none"/>' + (o.beard ? '<path d="M-14 -132 Q2 -108 22 -128 Q14 -116 2 -116 Q-8 -118 -14 -132 Z" fill="#7a6a5a" stroke="' + INK + '" stroke-width="1.2"/>' : "");
  var a = (o.arm == null ? 20 : o.arm) * 0.0174, hx = 10 + Math.sin(a) * 70, hy = -96 + Math.cos(a) * 70;
  g += '<path d="M8 -96 L' + f(hx) + ' ' + f(hy) + '" stroke="' + INK + '" stroke-width="17" stroke-linecap="round"/><path d="M8 -96 L' + f(hx) + ' ' + f(hy) + '" stroke="' + COAT + '" stroke-width="13" stroke-linecap="round"/>' + circle(hx, hy, 8, SKIN, false, 1.8);
  g += o.hold ? G(hx, hy, 1, o.hold) : "";
  return '<g transform="translate(' + f(x) + ' ' + f(y + b) + ') scale(' + f(s * (o.flip ? -1 : 1)) + ' ' + f(s) + ')">' + g + '</g>';
}
// عيان على ترابيزة خشب (جانبي، راسه يمين): awake صاحي ومخضوض، 0 نايم
function oldPatient(x, y, t, awake) {
  var s = R(x - 190, y, 380, 20, WOOD, 2.4, 3) + '<rect x="' + (x - 190) + '" y="' + y + '" width="380" height="20" fill="url(#hatch)"/>' + R(x - 170, y + 20, 16, 120, WOOD, 2) + R(x + 154, y + 20, 16, 120, WOOD, 2);
  var shk = awake ? Math.sin(t * 30) * 2 * awake : 0, br = Math.sin(t * 1.6) * 3;
  s += shape("M" + (x - 180) + " " + y + " C" + (x - 170) + " " + (y - 36) + " " + (x - 60) + " " + (y - 40 - br) + " " + (x + 40) + " " + (y - 46 - br) + " C" + (x + 100) + " " + (y - 50) + " " + (x + 120) + " " + (y - 40) + " " + (x + 130) + " " + (y - 30) + " L" + (x + 130) + " " + y + " Z", "#e8dcc2", true, 2.2);
  var hx = x + 160 + shk, hy = y - 30;
  s += E(hx, hy, 30, 27, SKIN, 2.2) + '<path d="M' + (hx + 10) + ' ' + (hy - 26) + ' C' + (hx + 40) + ' ' + (hy - 20) + ' ' + (hx + 40) + ' ' + (hy + 14) + ' ' + (hx + 24) + ' ' + (hy + 22) + ' C' + (hx + 26) + ' ' + (hy) + ' ' + (hx + 20) + ' ' + (hy - 10) + ' ' + (hx + 8) + ' ' + (hy - 14) + ' Z" fill="#5a4636"/>';
  s += '<path d="M' + (hx - 6) + ' ' + (hy - 28) + ' q6 -12 12 -2" fill="' + SKIN + '" stroke="' + INK + '" stroke-width="1.8"/>';
  if (awake > 0.5) s += E(hx - 12, hy - 14, 6, 6, "#fff", 1.4) + '<circle cx="' + (hx - 12) + '" cy="' + (hy - 15) + '" r="2.6" fill="' + INK + '"/>' + E(hx - 24, hy + 6, 6, 8, "#6a2b25", 1.4);
  else s += '<path d="M' + (hx - 18) + ' ' + (hy - 14) + ' q6 5 12 0" stroke="' + INK + '" stroke-width="2.2" fill="none" stroke-linecap="round"/>';
  return s;
}
function hourglass(x, y, s, t, p) {
  var d = R(-44, -84, 88, 10, WOOD, 2, 3) + R(-44, 74, 88, 10, WOOD, 2, 3) + shape("M-34 -74 L34 -74 L4 0 L34 74 L-34 74 L-4 0 Z", "#f3ecdc", false, 2.2);
  var top = 1 - p; d += shape("M" + f(-28 * top) + " " + f(-6 - 60 * top) + " L" + f(28 * top) + " " + f(-6 - 60 * top) + " L2 -4 L-2 -4 Z", "#d9a95a", false, 1.2);
  d += shape("M-30 72 L30 72 L" + f(28 - 24 * p) + " " + f(72 - 40 * p) + " L" + f(-28 + 24 * p) + " " + f(72 - 40 * p) + " Z", "#d9a95a", false, 1.2) + line(0, 0, 0, 70 - 40 * p, "#d9a95a", 2);
  return G(x, y, s, d, Math.sin(t * 0.8) * 2);
}
function saw() { return shape("M0 -10 L120 -10 L120 10 L0 10 Z", "#cfd3d8", false, 2) + '<path d="M0 10 ' + (function () { var z = ""; for (var i = 0; i < 12; i++) z += "L" + (i * 10 + 5) + " 18 L" + (i * 10 + 10) + " 10 "; return z; })() + '" fill="#cfd3d8" stroke="' + INK + '" stroke-width="1.4"/>' + R(-34, -16, 36, 32, WOOD, 2, 6); }
// كورة إزاز الإيثر (inhaler) بخرطوم
function etherGlobe(x, y, s, t) { var d = circle(0, 0, 34, "#e9f1f2", false, 2.4) + '<path d="M-30 12 Q0 ' + f(20 + Math.sin(t * 3) * 3) + ' 30 12 A34 34 0 0 1 -30 12 Z" fill="#cfe3c2"/>' + R(-8, -50, 16, 18, WOOD, 2, 3) + R(28, -6, 34, 12, "#e9f1f2", 2, 4); for (var i = 0; i < 3; i++) { var p = (t * 0.6 + i / 3) % 1; d += '<circle cx="' + f(-10 + i * 10) + '" cy="' + f(16 - p * 30) + '" r="' + f(3 + p * 2) + '" fill="none" stroke="' + INK + '" stroke-width="1" opacity="' + f(1 - p) + '"/>'; } return G(x, y, s, d); }
// مدرج (Ether Dome): صفوف متقوسة وفيها روس
function dome(t, crowdK) {
  var s = sepia();
  s += '<path d="M-200 120 Q320 -40 840 120 L840 520 L-200 520 Z" fill="#d6c094" stroke="' + INK + '" stroke-width="2.4"/>';
  for (var r = 0; r < 4; r++) {
    var yy = 170 + r * 90; s += '<path d="M-200 ' + (yy + 40) + ' Q320 ' + (yy - 70) + ' 840 ' + (yy + 40) + '" stroke="' + INK + '" stroke-width="2.2" fill="none"/>';
    for (var i = 0; i < 9 + r; i++) { var px = -120 + i * (880 / (9 + r)) + (r % 2) * 20, q = (px - 320) / 520, py = yy + 22 - 60 * (1 - q * q) + Math.sin(t * 2 + i + r) * 2 * (crowdK || 0); s += R(px - 13, py, 26, 30, COAT, 1.6, 6) + circle(px, py - 10, 11, SKIN, false, 1.6); }
  }
  return s;
}

// ══ مونتاج السطر 18 (العلماء مش فاهمين) ══════════════════════════════
function microscope(x, y, s, t) {
  var d = R(-60, 120, 120, 18, "#3b3f46", 2.4, 4) + shape("M30 120 L30 40 Q30 -20 -10 -60 L10 -76 Q56 -30 54 40 L54 120 Z", "#5e7f8f", true, 2.4);
  d += G(-20, -50, 1, R(-14, -70, 28, 110, "#cfd3d8", 2.2, 4) + R(-10, -92, 20, 24, "#3b3f46", 2, 3), -32) + R(-50, 40, 90, 12, "#3b3f46", 2, 3) + circle(-8, 30, 6, "#fff3c8", false, 1.4) + '<circle cx="-8" cy="30" r="' + f(16 + Math.sin(t * 6) * 3) + '" fill="url(#glowW)"/>';
  return G(x, y, s, d);
}
function board(x, y, s, t, k) {
  var d = R(-220, -150, 440, 300, "#2f3b35", 3, 8) + R(-226, -156, 452, 312, "none", 3, 10);
  d += op(k, brainS(-90, 0, 0.5, t, 0).replace(/stroke="#2a2622"/g, 'stroke="#efe6cf"'));
  var eq = ["GABA → ؟", "المهاد → ؟", "الوعي = ؟"];
  for (var i = 0; i < 3; i++) d += op(clamp(k * 3 - i), T(eq[i], 110, -70 + i * 60, 30, "#efe6cf", 700));
  d += op(clamp(k * 2 - 1), '<path d="M0 -110 L200 100 M200 -110 L0 100" stroke="' + ORANGE + '" stroke-width="7" stroke-linecap="round" opacity=".85"/>');
  return G(x, y, s, d);
}
function paperStack(x, y, t, n) {
  var d = "";
  for (var i = 0; i < n; i++) { var w = hash(i) * 10 - 5, a = (hash(i + 3) - 0.5) * 8; d += G(x + w, y - i * 16, 1, R(-110, -8, 220, 16, i % 3 ? BONE : "#f3ecdc", 1.8, 2), a); }
  return d;
}

// ══════════════════ المشاهد ══════════════════

// 0: زيزو على ترابيزة العمليات، فكري حاطط الماسك، والأرقام بتطلع وبتبطّأ، وعينه بتقفل
shot(0, camMove([370, 570, 1.45], [420, 590, 1.9]), function (u, d, t) {
  var eyes = 1 - ease((u - 2.9) / 1.0), s = orRoom(t, { docX: 530, hand: ease(u / 0.8), hx: -110, hy: 70, mask: ease(u / 0.8), pt: { eyes: eyes } });
  var N = ["١٠", "٩", "٨", "٧", "…"];
  for (var i = 0; i < N.length; i++) { var a = u - 0.4 - i * 0.75; if (a > 0 && a < 1.8) s += op(1 - a / 1.8, T(N[i], HX - 60 - a * 30, HY - 80 - a * 70, 44 - i * 3, i == 4 ? GREY : ORANGE, 900)); }
  return s + zzz(HX - 20, HY - 70, t, ease((u - 3.4) / 0.6));
});
// 1: علامة استفهام فوق زيزو النايم
shot(1, camMove([420, 540, 1.9], [430, 520, 2.1]), function (u, d, t) {
  return orRoom(t, { docX: 530, hand: 1, hx: -110, hy: 70, mask: 1, pt: { eyes: 0 } }) + qMark(HX - 20, HY - 150, u / 0.4, t, 0.9);
});
// 2: الإيد والكانيولا، والدوا الأبيض داخل في الوريد
shot(2, camMove([380, 600, 1.25], [340, 600, 1.4]), function (u, d, t) {
  var s = armClose(t, clamp((u - 0.8) / 1.5));
  s += syringe(606 + 40 * (1 - ease(u / 0.6)), 567, -0.7, lerp(0.8, 0.3, clamp((u - 0.6) / 2.4)), 0, t);
  s += label(400, 580, 330, 780, "الكانيولا", OLIVE, ease((u - 0.6) / 0.7), 26);
  s += label(200, 597, 260, 420, "الوريد", BLUE, ease((u - 1.8) / 0.7), 26);
  return s;
});
// 3: سرنجة البروبوفول البيضا جنب كوباية لبن
shot(3, camMove([320, 540, 1.0], [320, 540, 1.1]), function (u, d, t) {
  var s = paper() + syringe(350, 380, 0.95, 0.85, 0, t);
  for (var i = 0; i < 3; i++) { var p = (t * 0.8 + i / 3) % 1; s += E(560, 386 + p * 120, 5, 7, DRUG, 1.4, ' opacity="' + f(1 - p) + '"'); }
  s += tag("بروبوفول", 320, 250, (u - 0.6) / 0.5, BLUE, 40);
  s += op(ease((u - 1.8) / 0.5), milkGlass(220, 700, 1.1, t) + T("≈", 340, 720, 80, INK, 900)) + op(ease((u - 1.8) / 0.5), G(460, 700, 1, R(-50, -80, 100, 160, "#eef3f2", 2.4, 10) + R(-44, -40, 88, 114, DRUG, 0, 6) + T("أبيض", 0, 20, 26, GREY, 800)));
  return s;
});
// 4: الجسم: النقطة البيضا من الإيد للقلب للمخ، وعداد أقل من دقيقة
var PATH4 = VES[1].slice().reverse().concat(VES[0].slice(1));
shot(4, camMove([320, 560, 0.92], [320, 520, 1.0]), function (u, d, t) {
  var k = clamp(u / 3.6), inner = "", q = along(PATH4, k);
  inner += '<circle cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" r="' + f(22 + Math.sin(t * 8) * 3) + '" fill="url(#glowW)"/>' + circle(q[0], q[1], 9, DRUG, false, 2);
  for (var i = 1; i < 6; i++) { var qq = along(PATH4, Math.max(0, k - i * 0.03)); inner += circle(qq[0], qq[1], 6 - i * 0.8, DRUG, false, 1.2); }
  if (k > 0.55) inner += '<circle cx="' + HEART[0] + '" cy="' + (HEART[1] - 4) + '" r="' + f(30 + Math.sin(t * 7) * 6) + '" fill="url(#glowO)" opacity=".8"/>';
  if (k >= 1) inner += '<circle cx="0" cy="-300" r="' + f(56 + Math.sin(t * 5) * 5) + '" fill="url(#glowW)"/>';
  var s = paper() + body(320, 560, 1.22, inner);
  s += label(320 + HAND_R[0] * 1.22, 560 + HAND_R[1] * 1.22, 560, 820, "إيدك", OLIVE, ease((u - 0.2) / 0.6), 26) + label(320 + HEART[0] * 1.22, 560 + HEART[1] * 1.22, 520, 300, "القلب", BLOOD, ease((u - 1.6) / 0.6), 26) + label(320, 560 - 300 * 1.22, 130, 160, "المخ", ORANGE, ease((u - 3.0) / 0.6), 26);
  s += tag("أقل من دقيقة", 170, 900, (u - 3.2) / 0.5, ORANGE, 26);
  return s;
});
// 5: من المخ لشبكة خلايا عصبية بتبرق
var NET = [[160, 360], [400, 300], [540, 520], [300, 560], [130, 700], [420, 780], [250, 920]];
var NETL = [[0, 1], [1, 2], [0, 3], [1, 3], [2, 3], [3, 4], [3, 5], [2, 5], [4, 6], [5, 6]];
shot(5, camMove([320, 580, 1.0], [320, 600, 1.1]), function (u, d, t) {
  var s = paper();
  for (var i = 0; i < NETL.length; i++) { var a = NET[NETL[i][0]], b = NET[NETL[i][1]]; s += signal(a[0], a[1], b[0], b[1], t, 1, hash(i)); }
  for (var j = 0; j < NET.length; j++) s += op(ease((u - j * 0.12) / 0.4), neuron(NET[j][0], NET[j][1], 34, t, 0, j));
  s += numBox("٨٦ مليار", 320, 160, (u - 1.6) / 0.5, 30) + label(300, 560, 470, 670, "خلية عصبية", OLIVE, ease((u - 0.8) / 0.7), 24);
  return s;
});
// 6–9: رسمة الخلية الواحدة
shot(6, camMove([320, 700, 1.0], [380, 500, 1.9]), function (u, d, t) {
  var s = cellScene(t, {});
  s += label(GX + 120, GY - 56, 420, 330, "GABA", OLIVE, ease((u - 1.4) / 0.6), 24) + tag("فرامل", 420, 640, (u - 2.2) / 0.5, ORANGE, 24);
  return s;
});
shot(7, camMove([380, 470, 1.9], [370, 450, 2.0]), function (u, d, t) {
  var m = clamp((u - 0.2) / 1.6), pr = ease((u - 1.4) / 0.6);
  return cellScene(t, { mols: m, press: pr }) + op(pr, arrows(t, GX + 190, GY - 220, GX + 160, GY - 90, 3, ORANGE, 40)) + tag("بقوة!", 280, 330, (u - 2.0) / 0.4, ORANGE, 24);
});
shot(8, camMove([330, 520, 1.9], [320, 600, 1.4]), function (u, d, t) {
  var op_ = ease((u - 0.3) / 0.8);
  return cellScene(t, { mols: 1, press: 1, open: op_, ions: clamp((u - 0.6) / 1.4) }) + label(GX - 50, GY, 230, 400, "بوابة", OLIVE, ease((u - 0.4) / 0.6), 24) + tag("− شحنات سالبة", 320, 880, (u - 1.6) / 0.5, BLUE, 22);
});
shot(9, camMove([320, 640, 1.2], [320, 680, 0.9]), function (u, d, t) {
  var c = ease((u - 0.2) / 1.6);
  return cellScene(t, { mols: 1, press: 1, open: 1, ions: 1, calm: c }) + tag("هادية", 320, 960, (u - 1.6) / 0.5, BLUE, 44);
});
// 10–11: المخ والمهاد
shot(10, camMove([320, 560, 1.0], [310, 520, 1.15]), function (u, d, t) {
  var s = brainSide(t, {});
  s += label(THX, THY, 120, 760, "المهاد", ORANGE, ease((u - 0.6) / 0.6), 28) + label(CORTEX[3][0], CORTEX[3][1], 420, 170, "قشرة المخ", OLIVE, ease((u - 3.2) / 0.6), 26) + label(352, 760, 440, 860, "الإحساس", BLUE, ease((u - 2.2) / 0.6), 24);
  return s;
});
shot(11, camMove([310, 520, 1.15], [320, 560, 1.0]), function (u, d, t) {
  var off = clamp((u - 0.2) / 2.0), on = u < 2.4;
  return brainSide(t, { off: off }) + lamp(500, 840, t, on, 2) + T(on ? "" : "طفى", 500, 960, 40, BONE, 800);
});
// 12: عمق النوم والبنج
shot(12, camMove([330, 560, 0.95], [330, 600, 1.02]), function (u, d, t) { return depthScene(t, u); });
// 13: فكري بيراقب الشاشة
shot(13, camMove([320, 560, 1.35], [175, 420, 2.2]), function (u, d, t) {
  var s = orRoom(t, { hand: 0, pt: { eyes: 0 }, mask: 1, docX: 330, mon: { hr: 72 + Math.round(Math.sin(t) * 2), rr: 12, o2: 99 } });
  s += label(120 + 58, 380 - 40, 250, 250, "قلبك", BLOOD, ease((u - 2.6) / 0.5), 20) + label(120 - 10, 380 + 8, 60, 290, "نفسك", BLUE, ease((u - 3.4) / 0.5), 20) + label(120 + 52, 380 + 46, 180, 520, "الأكسجين", OLIVE, ease((u - 4.2) / 0.5), 20);
  return s;
});
// 14: جهاز التنفس
shot(14, camMove([440, 570, 1.45], [490, 540, 1.6]), function (u, d, t) {
  var br = Math.sin(t * 1.6);
  var s = orRoom(t, { doc: false, pt: { eyes: 0, br: br, armLimp: 1 }, vent: 1, tube: 1 });
  s += label(330, TY - 20, 400, 800, "عضلات مرتخية", OLIVE, ease((u - 0.8) / 0.6), 21) + label(585, TY - 40, 470, 300, "جهاز التنفس", BLUE, ease((u - 2.4) / 0.6), 21);
  return s;
});
// 15: الغاز والنقط المستمرة
shot(15, camMove([440, 540, 1.3], [420, 510, 1.42]), function (u, d, t) {
  var s = orRoom(t, { doc: false, pt: { eyes: 0 }, vent: 1, vap: 1, gas: ease(u / 0.6), pump: 1, ivFlow: 1, monitor: false });
  s += label(250, 480, 360, 330, "بروبوفول", BLUE, ease((u - 2.6) / 0.6), 21);
  return s;
});
// 16: فكري بيقفل الغاز والبامب
shot(16, camMove([430, 500, 1.4], [430, 480, 1.5]), function (u, d, t) {
  var off = ease((u - 0.6) / 0.6), on = 1 - off;
  var s = orRoom(t, { pt: { eyes: 0 }, vent: 1, vap: 1, vapOn: on, gas: on, pump: on > 0.5 ? 1 : 0, ivFlow: on > 0.5, drip: on > 0.5, monitor: false, docX: 470, hand: ease(u / 0.6), hx: 110, hy: 10 });
  return s + tag("OFF", 300, 360, (u - 1.2) / 0.4, ORANGE, 30);
});
// 17: الكبد والرئة بيطلعوا الدوا، وزيزو بيصحى
shot(17, camMove([320, 520, 1.0], [320, 500, 1.06]), function (u, d, t) {
  var inner = glowAt(-44, -76, 60, t) + glowAt(-44, -150, 50, t, "glowW") + glowAt(44, -150, 50, t, "glowW");
  for (var i = 0; i < 6; i++) { var p = (t * 0.5 + i / 6) % 1; inner += circle(lerp(-30 + (i % 2) * 60, 0, p), lerp(-150, -250, p), 6 * (1 - p) + 2, DRUG, false, 1.2); }
  for (var j = 0; j < 4; j++) { var p2 = (t * 0.4 + j / 4) % 1; inner += '<circle cx="' + f(-20 - p2 * 70) + '" cy="' + f(-250 - p2 * 40) + '" r="' + f(6 + p2 * 10) + '" fill="#fff" stroke="' + INK + '" stroke-width="1" opacity="' + f(1 - p2) + '"/>'; }
  var s = paper() + body(320, 540, 1.1, inner);
  s += label(320 - 44 * 1.1, 540 - 76 * 1.1, 110, 640, "الكبد", BLOOD, ease((u - 0.2) / 0.6), 26) + label(320 + 50 * 1.1, 540 - 150 * 1.1, 470, 400, "الرئة", BLUE, ease((u - 0.6) / 0.6), 26);
  var e = ease((u - 2.2) / 0.5);
  s += inset(520, 860, 95, G(0, 10, 1.3, E(0, 0, 34, 30, SKIN, 2.4) + '<path d="M-30 -6 C-34 -34 34 -38 30 -8 C22 -20 -22 -22 -30 -6 Z" fill="#2b2b2b"/>' + (e > 0.5 ? '<circle cx="-12" cy="2" r="4" fill="' + INK + '"/><circle cx="12" cy="2" r="4" fill="' + INK + '"/><path d="M-8 16 q8 6 16 0" stroke="' + INK + '" stroke-width="2.2" fill="none"/>' : '<path d="M-18 2 q6 4 12 0 M6 2 q6 4 12 0" stroke="' + INK + '" stroke-width="2" fill="none"/>')), (u - 1.6) / 0.5);
  return s;
});
// 18: العلماء مش فاهمين
shot(18, camMove([320, 522, 1.0], [320, 522, 1.0]), function (u, d, t) {
  // مونتاج: ٤ لقطات سريعة، كل واحدة بكاميرا بتقرب لوحدها، وفلاش أبيض بين اللقطات
  var C = [0, 1.35, 2.7, 4.0, 99], c = 0; while (u >= C[c + 1]) c++;
  var v = u - C[c], z = 1 + v * 0.08, s;
  if (c == 0) {   // عالم (فكري بالبالطو) قدام الميكروسكوب، بيهرش في راسه
    s = paper() + R(-600, 700, 1840, 40, WOOD, 2.6) + '<rect x="-600" y="700" width="1840" height="40" fill="url(#hatch)"/>' + microscope(440, 560, 1.15, t) + fikri(210, 460, 1.25, t, { col: "#f4f1e8", hand: 0.5 + 0.5 * Math.abs(Math.sin(t * 5)), hx: 10, hy: -110 }) + qMark(240, 200, v / 0.35, t, 0.6);
  } else if (c == 1) {   // سبورة عليها أسئلة من غير إجابة
    s = paper() + board(320, 500, 1.2, t, clamp(v / 1.0)) + qMark(520, 260, (v - 0.4) / 0.35, t, 0.55);
  } else if (c == 2) {   // أبحاث كتير، والعدسة بتدور
    var n = Math.min(14, Math.floor(v * 16) + 4);
    s = paper() + paperStack(200, 880, t, n) + paperStack(450, 880, t + 1, Math.max(0, n - 3)) + tag("أبحاث", 320, 210, v / 0.3, BLUE, 34);
    var mx = 320 + Math.sin(t * 2.4) * 140, my = 560 + Math.cos(t * 2) * 60;
    s += G(mx, my, 1, '<circle r="70" fill="#dfeef2" fill-opacity=".55" stroke="' + INK + '" stroke-width="7"/><path d="M50 50 L120 120" stroke="' + INK + '" stroke-width="18" stroke-linecap="round"/>' + T("؟", 0, 24, 70, ORANGE, 900));
  } else {   // المخ وحواليه علامات استفهام بتلف
    s = paper() + brainS(320, 520, 1.5, t, 0.4);
    for (var i = 0; i < 5; i++) { var a = t * 0.9 + i / 5 * 6.283; s += qMark(320 + Math.cos(a) * 270, 520 + Math.sin(a) * 200, (v - i * 0.08) / 0.3, t + i, 0.55); }
  }
  s = '<g transform="translate(320 522) scale(' + f(z) + ') translate(-320 -522)">' + s + '</g>';
  var fl = c > 0 ? 1 - clamp(v / 0.18) : 0;
  return s + (fl > 0 ? '<rect x="-600" y="-600" width="1840" height="2200" fill="#fff" opacity="' + f(fl * 0.85) + '"/>' : "");
});
STILL[18] = 1;
// 19: زمان: عملية والعيان صاحي، وساعة رملية
shot(19, camMove([300, 600, 1.2], [290, 620, 1.3]), function (u, d, t) {
  // الجراح واقف على الأرض جنب رجلين العيان، والمنشار على رجله
  var s = sepia() + '<rect x="-600" y="840" width="1840" height="600" fill="#d6c094"/>' + line(-600, 840, 1240, 840, INK, 2.4);
  var sw = Math.sin(t * 9) * 14;
  s += oldMan(80, 745, 1.25, t, { arm: 58 });
  s += oldPatient(300, 700, t, 1);
  s += shape("M110 672 C140 664 200 664 240 668 L240 698 C200 700 140 700 110 698 Q98 685 110 672 Z", SKIN, false, 2.2) + E(104, 684, 12, 16, SKIN, 2);   // رجل العيان باينة
  s += op(1, G(80, 745, 1.25, '<g transform="translate(' + f(10 + Math.sin(58 * 0.0174) * 70) + ' ' + f(-96 + Math.cos(58 * 0.0174) * 70) + ')">' + G(sw, -12, 1, saw()) + '</g>'));
  s += hourglass(470, 330, 1.1, t, clamp(u / d));
  s += tag("أقل من ٣ دقايق", 250, 270, (u - 2.0) / 0.5, ORANGE, 26);
  return s;
});
// 20: ١٨٤٦، مدرج بوسطن، ومورتون بالإيثر
shot(20, camMove([360, 600, 1.15], [400, 650, 1.35]), function (u, d, t) {
  var s = dome(t, 1) + oldPatient(330, 760, t, 0);
  s += oldMan(560, 700, 1.25, t, { flip: 1, arm: 50, hold: G(10, 10, 1, '') }) + etherGlobe(500, 650, 1.0, t) + '<path d="M534 644 Q520 690 ' + (330 + 160 - 30) + ' 728" stroke="' + INK + '" stroke-width="4" fill="none"/>';
  s += zzz(470, 690, t, ease((u - 3.4) / 0.6));
  s += tag("١٦ أكتوبر ١٨٤٦", 320, 110, (u - 0.2) / 0.5, INK, 30) + label(500, 650, 420, 470, "الإيثر", OLIVE, ease((u - 4.4) / 0.6), 24) + tag("بوسطن", 300, 920, (u - 5.6) / 0.5, BLUE, 26);
  return s;
});
// 21: الجراح بيقول دي مش خدعة
shot(21, camMove([300, 580, 1.2], [300, 610, 1.3]), function (u, d, t) {
  var s = dome(t, 1) + oldPatient(330, 760, t, 0) + zzz(470, 690, t, 1);
  s += oldMan(160, 700, 1.3, t, { arm: lerp(20, 150, ease(u / 0.6)), beard: 1, hair: "#9a8f80" });
  s += bubble("دي مش خدعة!", 260, 430, (u - 1.4) / 0.5, 36, -60);
  return s;
});
