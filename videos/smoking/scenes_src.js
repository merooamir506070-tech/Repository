// لو بطّلت سجاير: مشهد لكل سطر (0 لـ24)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom].
// رسومات مشتركة: الصالة liv() بزيزو (person who "zizo")، جسم من قدّام بنافذة أشعة bodyF()،
// شريان بكرات دم vessel()، قطاع مجرى النفس بالأهداب airSec()، راس من الجنب ومستقبلات المخ headS() + recep().
var FY = 900, ZS = 2.7;
var WALLC = "#e9dfc6", FLOORT = "#d9c7a3", SOFA = "#8f6a4a", SOFAD = "#74543a", SMOKEC = "#9a948a", ASH = "#6d6a64";
var LUNG = "#e9a3a0", LUNGD = "#c97c7a", LUNGG = "#9b928a", HEARTC = "#c4453c", ART = "#c94b3c", VEIN = "#5d79a8", O2C = "#4f86c6", COC = "#6e6a66";
var MUCUS = "#d9d2a0", MUCUSD = "#b9ae6a", CELLC = "#f0c9b8", CELLD = "#d9a08c", NUCC = "#9a6aa0", CIL = "#c47a6a", BRAINC = "#e7b3ad", BRAIND = "#c98d88", NICC = "#c4532c";
var CIGW = "#f6f3ea", CIGF = "#d99a52";
function clipC(cx, cy, r, inner) { var id = "cc" + (++CLIPN); return '<clipPath id="' + id + '"><circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(Math.max(0.1, r)) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function clipR(x, y, w, h, inner) { var id = "cr" + (++CLIPN); return '<clipPath id="' + id + '"><rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }

// ══════════════ حاجات صغيرة ══════════════
// سيجارة: x,y طرفها اللي في البُق/الإيد، a زاوية، lit مولّعة، br مكسورة 0..1
function cig(x, y, a, s, t, o) {
  o = o || {}; var g = "", br = o.br || 0;
  if (br > 0) {
    g += G(0, 0, 1, R(0, -4, 22, 8, CIGF, 1.6, 2) + R(22, -4, 20, 8, CIGW, 1.6, 1), -br * 35);
    g += G(46, 0, 1, R(0, -4, 24, 8, CIGW, 1.6, 1) + (o.lit ? circle(26, 0, 4, ORANGE, false, 1.2) : ""), br * 35);
  } else {
    g += R(0, -4, 22, 8, CIGF, 1.6, 2) + R(22, -4, 46, 8, CIGW, 1.6, 1);
    if (o.lit) g += circle(69, 0, 4.5, "#e0602c", false, 1.2) + circle(69, 0, 2, "#ffd27a", false, 0);
  }
  var str = G(x, y, s, g, a);
  if (o.lit && !br) { var tip = [x + Math.cos(a * Math.PI / 180) * 70 * s, y + Math.sin(a * Math.PI / 180) * 70 * s]; str += smokeTrail(tip[0], tip[1], t, 1, s); }
  return str;
}
function smokeTrail(x, y, t, k, s) {
  if (k <= 0) return ""; s = s || 1; var g = "";
  for (var i = 0; i < 6; i++) { var p = (t * 0.35 + i / 6) % 1; g += op(k * (1 - p) * 0.7, circle(x + Math.sin(t * 2 + i * 1.3 + p * 4) * 14 * s * p, y - p * 160 * s, (6 + p * 22) * s, "#d8d3ca", false, 1.2)); }
  return g;
}
// سحابة دخان
function puff(x, y, r, k) { if (k <= 0) return ""; return op(k, G(x, y, r / 40, shape("M-40 10 C-50 -10 -30 -30 -12 -24 C-6 -42 22 -42 28 -24 C46 -30 58 -8 44 8 C50 26 26 34 14 24 C2 36 -24 34 -26 20 C-44 26 -54 18 -40 10 Z", "#d8d3ca", false, 2))); }
function ashtray(x, y, t, n) {
  var g = E(x, y, 46, 12, ASH, 2.4) + E(x, y - 4, 38, 8, "#55524d", 1.4);
  for (var i = 0; i < (n || 3); i++) g += G(x - 20 + i * 16, y - 8, 0.5, R(0, -4, 22, 8, CIGF, 1.6, 2) + R(22, -4, 20, 8, CIGW, 1.6, 1), -20 + i * 25);
  return g;
}
function clockW(x, y, r, t, sp) { var g = circle(x, y, r, "#f8f2e4", false, 3); for (var i = 0; i < 12; i++) { var b = i / 12 * 6.283; g += line(x + Math.cos(b) * r * 0.8, y + Math.sin(b) * r * 0.8, x + Math.cos(b) * r * 0.92, y + Math.sin(b) * r * 0.92, INK, 2.4); } var a1 = t * (sp || 1) * 6.283 / 12 - 1.57, a2 = t * (sp || 1) * 6.283 - 1.57; return g + line(x, y, x + Math.cos(a1) * r * 0.5, y + Math.sin(a1) * r * 0.5, INK, 4) + line(x, y, x + Math.cos(a2) * r * 0.78, y + Math.sin(a2) * r * 0.78, ORANGE, 3) + circle(x, y, 4, INK, false, 0); }
function bigNum(text, x, y, k, sz, col) { k = pop(k); if (k <= 0) return ""; return G(x, y, k, T(text, 0, 0, sz || 90, col || ORANGE, 900)); }
function hourglass(x, y, s, k, t) {
  k = clamp(k); var g = R(-50, -110, 100, 12, WOOD, 2.2, 4) + R(-50, 98, 100, 12, WOOD, 2.2, 4);
  g += shape("M-38 -98 L38 -98 C38 -40 8 -14 4 0 C8 14 38 40 38 98 L-38 98 C-38 40 -8 14 -4 0 C-8 -14 -38 -40 -38 -98 Z", "#eef4f4", false, 2.4);
  var top = 70 * (1 - k), bot = 70 * k;
  if (top > 1) g += shape("M" + f(-30 * top / 70) + " " + f(-8 - top) + " L" + f(30 * top / 70) + " " + f(-8 - top) + " L3 -6 L-3 -6 Z", "#e2c27a", false, 1.2);
  if (bot > 1) g += shape("M-34 94 L34 94 L" + f(30 * (1 - bot / 90)) + " " + f(94 - bot * 0.7) + " L" + f(-30 * (1 - bot / 90)) + " " + f(94 - bot * 0.7) + " Z", "#e2c27a", false, 1.2);
  if (k < 1) g += line(0, -4, 0, 94 - bot * 0.7, "#c9a24e", 2.4);
  return G(x, y, s, g);
}
function pointer(x, y, s, a) { return G(x, y, s, shape("M0 0 C-4 -6 -6 -20 -6 -46 C-6 -54 6 -54 6 -46 L6 -24 C10 -30 22 -28 22 -20 C26 -26 36 -24 36 -14 C40 -18 50 -16 50 -6 L50 20 C50 40 38 56 18 56 L4 56 C-10 56 -18 46 -24 34 L-36 12 C-40 4 -30 -4 -22 4 Z", SKINB, false, 2.4) + '<path d="M6 -24 L6 -6 M22 -20 L22 -4 M36 -14 L36 -2" stroke="' + INK + '" stroke-width="1.4"/>', a || 0); }

// ══════════════ الصالة ══════════════
function liv(t, o) {
  o = o || {}; var s = R(-600, -600, 1840, FY + 600, WALLC, 0) + '<rect x="-600" y="-600" width="1840" height="' + (FY + 600) + '" fill="url(#grid)" opacity=".35"/>';
  s += R(-600, FY - 90, 1840, 90, "#d6c9a8", 0) + line(-600, FY - 90, 1240, FY - 90, INK, 1.6);   // وزرة
  if (o.win !== 0) { var day = o.night ? "#2f3b55" : "#cfe3ea"; s += R(400, 160, 180, 200, day, 3, 4) + line(490, 160, 490, 360, INK, 2.4) + line(400, 260, 580, 260, INK, 2.4) + R(388, 360, 204, 14, "#c9b994", 2.4, 3); if (!o.night) s += E(450 + Math.sin(t * 0.3) * 10, 205, 26, 10, "#fff", 0); }
  if (o.clock) s += clockW(140, 230, 54, t, o.clock);
  s += R(-600, FY, 1840, 700, FLOORT, 0) + '<rect x="-600" y="' + FY + '" width="1840" height="700" fill="url(#hatch)" opacity=".35"/>' + line(-600, FY, 1240, FY, INK, 3);
  // كنبة
  if (o.sofa !== 0) { s += R(-200, FY - 210, 300, 120, SOFA, 2.6, 18) + R(-210, FY - 110, 330, 90, SOFAD, 2.6, 14) + R(-230, FY - 160, 40, 150, SOFA, 2.6, 12) + R(90, FY - 160, 40, 150, SOFA, 2.6, 12) + '<rect x="-200" y="' + (FY - 210) + '" width="300" height="120" rx="18" fill="url(#hatch)" opacity=".25"/>' + R(-170, FY - 20, 14, 20, INK, 0) + R(70, FY - 20, 14, 20, INK, 0); }
  // ترابيزة صغيرة بطفاية
  if (o.table !== 0) { s += R(470, FY - 120, 150, 14, WOOD, 2.4, 4) + R(484, FY - 106, 12, 106, WOOD, 2, 2) + R(594, FY - 106, 12, 106, WOOD, 2, 2); if (o.ash !== 0) s += ashtray(545, FY - 126, t, o.ashN); }
  return s;
}
// زيزو بالمقاس الأساسي: x = تحت الحوض، y = الحوض
function zz(x, P, o) { o = o || {}; o.who = o.who || "zizo"; return person(x, o.y || FY - 8 - 90 * ZS, ZS, P, o); }
var ZY = FY - 8 - 90 * ZS;   // ارتفاع الحوض وهو واقف
var PSMOKE = { tr: -88, th1: 92, sh1: 90, th2: 86, sh2: 90, ua1: 62, fa1: -118, ua2: 90, fa2: 95, hd: 0 };
var PBREAK = { tr: -88, th1: 92, sh1: 90, th2: 86, sh2: 90, ua1: 40, fa1: -10, ua2: 60, fa2: -20, hd: 6 };
var PCOUGH = { tr: -70, th1: 96, sh1: 90, th2: 84, sh2: 92, ua1: 58, fa1: -140, ua2: 95, fa2: 60, hd: 22 };
var PHEAD = { tr: -86, th1: 94, sh1: 90, th2: 84, sh2: 90, ua1: -40, fa1: -150, ua2: -60, fa2: -175, hd: 10 };
var PBREATH = { tr: -96, th1: 92, sh1: 90, th2: 86, sh2: 90, ua1: 150, fa1: 160, ua2: 30, fa2: 20, hd: -12 };
var PNO = { tr: -88, th1: 92, sh1: 90, th2: 86, sh2: 90, ua1: 20, fa1: -40, ua2: 96, fa2: 100, hd: 0 };
function zHand(x, P, name) { return jw(x, ZY, ZS, P, name || "W1"); }
function zHead(x, P) { return jw(x, ZY, ZS, P, "C"); }

// ══════════════ الجسم من قدّام بنافذة أشعة ══════════════
// o: xr (0..1 نافذة الأشعة)، hr (نبضات/ثانية)، hk (حجم النبضة)، lungK (0 رمادي..1 وردي)، o2 (0..1 أكسجين ماشي)، co (0..1 رمادي في الدم)، nose، mouth، tense
var BCX = 320;
function bodyF(t, o) {
  o = o || {}; var g = "", cx = BCX, xr = o.xr || 0;
  var hb = Math.pow(Math.max(0, Math.sin(t * Math.PI * (o.hr || 1.2))), 8) * (o.hk == null ? 1 : o.hk);
  // رجلين وبنطلون
  g += shape("M228 560 L412 560 L420 640 L404 900 L338 900 L324 650 L316 650 L302 900 L236 900 L220 640 Z", PANTS, false, 2.6) + '<path d="M228 560 L412 560 L420 640 L404 900 L338 900 L324 650 L316 650 L302 900 L236 900 L220 640 Z" fill="url(#hatch)" opacity=".3"/>';
  g += E(266, 906, 40, 13, "#2b2a2a", 2.2) + E(374, 906, 40, 13, "#2b2a2a", 2.2);
  // دراعات
  var arm = function (sx, dir) { var hx = sx + dir * 28, ex = sx + dir * 22; return '<path d="M' + sx + ' 300 C' + f(ex + dir * 10) + ' 380 ' + f(hx + dir * 4) + ' 460 ' + f(hx) + ' 540" stroke="' + INK + '" stroke-width="50" stroke-linecap="round" fill="none"/><path d="M' + sx + ' 300 C' + f(ex + dir * 10) + ' 380 ' + f(hx + dir * 4) + ' 460 ' + f(hx) + ' 540" stroke="' + SHIRT + '" stroke-width="44" stroke-linecap="round" fill="none"/>' + E(hx, 560, 18, 24, SKINB, 2.2); };
  g += arm(206, -1) + arm(434, 1);
  // جذع (قميص)
  var TOR = "M222 282 C250 268 290 266 320 266 C350 266 390 268 418 282 C440 292 444 320 440 360 L428 470 L420 566 L220 566 L212 470 L200 360 C196 320 200 292 222 282 Z";
  g += shape(TOR, SHIRT, false, 2.8) + '<path d="' + TOR + '" fill="url(#hatch)" opacity=".28"/>';
  g += R(220, 548, 200, 18, "#3a2a20", 2, 3) + R(308, 550, 24, 14, "#c9b27a", 1.4, 2);
  for (var b = 0; b < 4; b++) g += circle(320, 330 + b * 52, 3, INK, false, 0);
  // رقبة وراس
  g += R(300, 228, 40, 46, SKINB, 2.4, 10) + shape("M296 272 L320 300 L344 272 L336 266 L320 284 L304 266 Z", "#44698c", false, 2);
  g += E(320, 180, 50, 60, SKINB, 2.6) + E(268, 186, 9, 15, SKINB, 2) + E(372, 186, 9, 15, SKINB, 2);
  g += shape("M270 168 C266 120 296 104 322 106 C352 106 376 124 370 168 C362 150 350 140 330 142 C310 136 290 146 270 168 Z", HAIRC, false, 2.2);
  var eo = o.eyesClosed ? 0 : 1;
  if (eo) g += E(300, 180, 6, 7, "#fff", 1.4) + circle(301, 181, 3.2, "#3a2a20", false, 0) + E(340, 180, 6, 7, "#fff", 1.4) + circle(341, 181, 3.2, "#3a2a20", false, 0);
  else g += '<path d="M293 182 q7 5 14 0 M333 182 q7 5 14 0" stroke="' + INK + '" stroke-width="2" fill="none"/>';
  g += '<path d="M290 166 q10 -6 20 -2 M330 164 q10 -4 20 2" stroke="' + HAIRC + '" stroke-width="3" fill="none" stroke-linecap="round"/>';
  g += '<path d="M318 186 L314 206 L324 208" stroke="' + INK + '" stroke-width="1.8" fill="none"/>';
  g += o.mouth ? E(320, 222, 10, 7, "#7a3a33", 1.8) : '<path d="M306 220 q14 ' + (o.sad ? -4 : 7) + ' 28 0" stroke="#9a5a4a" stroke-width="2.4" fill="none" stroke-linecap="round"/>';
  // نافذة الأشعة
  if (xr > 0) {
    var W = "M224 300 C260 284 380 284 416 300 L424 540 L216 540 Z", inner = "";
    inner += R(150, 250, 340, 320, "#1f2b33", 0) + '<rect x="150" y="250" width="340" height="320" fill="url(#grid)" opacity=".35"/>';
    inner += xrayChest(t, o, hb);
    g += op(xr, clipD(W, inner) + '<path d="' + W + '" fill="none" stroke="' + INK + '" stroke-width="3"/><path d="' + W + '" fill="none" stroke="#9fd0e6" stroke-width="1.4" stroke-dasharray="6 5"/>');
  }
  return g;
}
// جوه الصدر: رئتين، قصبة، قلب، شرايين
var LUNGR = "M300 318 C276 300 240 312 234 360 C228 410 232 470 246 500 C262 512 290 508 304 496 C310 450 310 380 300 318 Z";
var LUNGL = "M340 318 C364 300 400 312 406 360 C412 410 408 470 394 500 C378 512 350 508 336 496 C346 470 352 450 338 430 C336 390 334 350 340 318 Z";
function xrayChest(t, o, hb) {
  var g = "", lk = o.lungK == null ? 1 : o.lungK, br = 1 + 0.03 * Math.sin(t * 2.2);
  var lc = mixC(LUNGG, LUNG, lk), ld = mixC("#6f6862", LUNGD, lk);
  // ضلوع خفيفة
  for (var i = 0; i < 5; i++) g += '<path d="M236 ' + (330 + i * 34) + ' Q320 ' + (300 + i * 34) + ' 404 ' + (330 + i * 34) + '" stroke="#cfe3ea" stroke-width="5" fill="none" opacity=".18"/>';
  g += G(320, 400, 1, G(-320, -400, 1, shape(LUNGR, lc, false, 2.2) + shape(LUNGL, lc, false, 2.2)), 0).replace('translate(320 400) scale(1)', 'translate(320 400) scale(' + f(br) + ')');
  if (o.tar) g += op(o.tar, dots(t * 0.2, 240, 330, 160, 170, 40, "#3a3430", 3));
  // قصبة وشعب
  g += tube([[320, 250], [320, 330]], 12, "#f1e9d4") + tube([[320, 328], [300, 350], [282, 380]], 9, "#f1e9d4") + tube([[320, 328], [342, 350], [358, 380]], 9, "#f1e9d4");
  // القلب
  var hs = 1 + hb * 0.12;
  g += G(344, 440, hs, shape("M0 34 C-34 14 -40 -14 -24 -26 C-12 -34 -2 -26 0 -18 C4 -28 18 -34 30 -24 C42 -12 34 16 0 34 Z", HEARTC, false, 2.4) + '<path d="M-6 -22 C-4 -36 6 -44 14 -46" stroke="' + ART + '" stroke-width="7" fill="none" stroke-linecap="round"/>');
  if (o.o2) g += op(o.o2, flow([[344, 410], [344, 360], [300, 340], [260, 400], [270, 470]], t, 6, O2C, 0.4, 4.5) + flow([[350, 460], [380, 470], [400, 420], [380, 360]], t + 0.5, 5, O2C, 0.4, 4.5));
  return g;
}
function mixC(a, b, k) { k = clamp(k); var pa = [1, 3, 5].map(function (i) { return parseInt(a.substr(i, 2), 16); }), pb = [1, 3, 5].map(function (i) { return parseInt(b.substr(i, 2), 16); }); return "#" + pa.map(function (v, i) { var c = Math.round(lerp(v, pb[i], k)).toString(16); return c.length < 2 ? "0" + c : c; }).join(""); }
// خط رسم القلب
function ecg(x, y, w, t, rate, col) {
  var P = [], n = 90, per = 1 / (rate || 1.2);
  for (var i = 0; i <= n; i++) { var xx = i / n * w, ph = ((xx / 120 - t) / per % 1 + 1) % 1, yy = 0; if (ph > 0.3 && ph < 0.34) yy = -8; else if (ph > 0.38 && ph < 0.4) yy = 10; else if (ph > 0.4 && ph < 0.43) yy = -46; else if (ph > 0.43 && ph < 0.46) yy = 16; else if (ph > 0.6 && ph < 0.68) yy = -10; P.push((i ? "L" : "M") + f(x + xx) + " " + f(y + yy)); }
  return R(x - 14, y - 70, w + 28, 110, SCREEN, 2.6, 10) + '<path d="' + P.join(" ") + '" stroke="' + (col || ECG) + '" stroke-width="3" fill="none"/>';
}

// ══════════════ شريان من جوه بكرات دم ══════════════
// o: narrow (0..1 تضييق)، co (0..1 نسبة CO على الكرات)، sp سرعة، o2out (أكسجين بيخرج للأنسجة)
function vessel(t, o) {
  o = o || {}; var g = paper(), nw = o.narrow || 0, top = 330 + nw * 90, bot = 760 - nw * 90, sp = o.sp || 60;
  g += R(-600, 230, 1840, 100 + nw * 90, "#e4b7a8", 0) + R(-600, bot, 1840, 120 + nw * 90, "#e4b7a8", 0);
  g += '<rect x="-600" y="230" width="1840" height="' + (100 + nw * 90) + '" fill="url(#hatch)" opacity=".3"/><rect x="-600" y="' + bot + '" width="1840" height="' + (120 + nw * 90) + '" fill="url(#hatch)" opacity=".3"/>';
  g += R(-600, top, 1840, bot - top, "#f6dcd2", 0) + line(-600, top, 1240, top, INK, 3) + line(-600, bot, 1240, bot, INK, 3);
  for (var i = 0; i < 9; i++) {
    var x = ((i * 150 + t * sp) % 1350) - 300, y = top + 60 + hash(i) * (bot - top - 120), a = Math.sin(t + i) * 20;
    g += rbc(x, y, a, (hash(i + 4) < (o.co || 0)) ? "co" : "o2", t, o.empty);
  }
  if (o.o2out) for (var j = 0; j < 8; j++) { var p = (t * 0.5 + j / 8) % 1, xx = 40 + j * 75; g += op(o.o2out * (1 - p), circle(xx, bot + 10 + p * 100, 7, O2C, false, 1.4)); }
  return g;
}
function rbc(x, y, a, kind, t, empty) {
  var g = E(0, 0, 46, 30, "#d24a3e", 2.4) + E(0, 0, 24, 13, "#b23a30", 0);
  if (!empty) for (var k = 0; k < 4; k++) { var ang = k * 1.5708 + 0.6, px = Math.cos(ang) * 34, py = Math.sin(ang) * 22; g += kind === "co" ? circle(px, py, 8, COC, false, 1.6) + T("CO", px, py + 3.5, 9, "#fff", 900) : circle(px, py, 8, O2C, false, 1.6) + T("O₂", px, py + 3.5, 9, "#fff", 900); }
  return G(x, y, 1, g, a);
}

// ══════════════ قطاع مجرى النفس (الأهداب) ══════════════
// o: amp (حركة الأهداب 0..1)، muc (سُمك البلغم)، mv (سرعة البلغم)، smoke (0..1)، dirt (تراب)، cough (دفعة لفوق)، clean
var CILY = 760;
function airSec(t, o) {
  o = o || {}; var g = R(-600, -600, 1840, 2200, o.smoke ? mixC("#eef1f2", "#bdb7ad", o.smoke) : "#eef4f6", 0) + '<rect x="-600" y="-600" width="1840" height="2200" fill="url(#grid)" opacity=".35"/>';
  var amp = o.amp == null ? 1 : o.amp, muc = o.muc == null ? 40 : o.muc, mv = o.mv == null ? 40 : o.mv;
  // الخلايا
  for (var i = -2; i < 12; i++) {
    var x = i * 70;
    g += R(x, CILY, 70, 180, CELLC, 2.2, 6) + '<rect x="' + x + '" y="' + CILY + '" width="70" height="180" rx="6" fill="url(#hatch)" opacity=".18"/>' + E(x + 35, CILY + 100, 14, 18, NUCC, 1.8);
  }
  g += R(-600, CILY + 180, 1840, 400, "#e6b7a6", 0) + line(-600, CILY + 180, 1240, CILY + 180, INK, 2.4) + '<rect x="-600" y="' + (CILY + 180) + '" width="1840" height="400" fill="url(#hatch)" opacity=".3"/>';
  // الأهداب
  var cil = "";
  for (var c = -20; c < 110; c++) {
    var bx = c * 7, ph = t * 7 - c * 0.35, ang = -90 + amp * (Math.sin(ph) * 38 + 10) + (1 - amp) * 18, L = 54, mid = add([bx, CILY], ang + amp * 14 * Math.cos(ph), L * 0.55), tip = add(mid, ang - amp * 10 * Math.cos(ph), L * 0.5);
    cil += '<path d="M' + f(bx) + ' ' + CILY + ' Q' + f(mid[0]) + ' ' + f(mid[1]) + ' ' + f(tip[0]) + ' ' + f(tip[1]) + '" stroke="' + (o.dead ? "#9a8a80" : CIL) + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
  }
  g += cil;
  // البلغم فوق الأهداب
  if (muc > 0) {
    var my = CILY - 48 - muc, P = [];
    for (var xx = -600; xx <= 1240; xx += 40) P.push("L" + xx + " " + f(my + Math.sin(xx * 0.02 + t * mv * 0.05) * 6));
    g += op(0.85, '<path d="M-600 ' + (CILY - 40) + ' ' + P.join(" ") + ' L1240 ' + (CILY - 40) + ' Z" fill="' + MUCUS + '" stroke="' + MUCUSD + '" stroke-width="2.4"/>');
    var nd = o.dirt == null ? 10 : o.dirt;
    for (var d = 0; d < nd; d++) { var dx = ((hash(d) * 1200 + t * mv) % 1200) - 300, dy = my + 10 + hash(d + 5) * (muc - 4); g += circle(dx, dy, 4 + hash(d + 2) * 5, d % 3 ? "#5a524a" : "#7d7366", false, 1); }
  }
  if (o.smoke) for (var s = 0; s < 7; s++) { var sx = ((s * 190 + t * 50) % 1100) - 200, sy = 300 + hash(s) * 280; g += puff(sx, sy, 40 + hash(s + 1) * 30, o.smoke * 0.8); }
  if (o.cough) g += op(o.cough, arrows(t, 320, CILY - 140, 320, 200, 5, ORANGE, 260));
  return g;
}

// ══════════════ الراس والمخ ══════════════
// راس من الجنب (الوش لليمين) بمخ، ومنطقة المكافأة
function headS(x, y, s, t, o) {
  o = o || {}; var g = "";
  g += shape("M-150 40 C-170 -60 -110 -170 10 -170 C110 -170 160 -100 160 -30 L168 0 L190 40 L166 50 L168 80 C160 110 140 130 100 132 L60 134 L50 220 L-80 220 L-90 140 C-130 120 -146 90 -150 40 Z", SKINB, false, 3);
  g += shape("M-130 10 C-140 -80 -80 -150 10 -150 C90 -150 140 -100 140 -40 C140 0 110 30 60 30 C20 40 -30 40 -60 50 C-100 56 -126 40 -130 10 Z", BRAINC, true, 2.6);
  // تلافيف
  g += '<path d="M-100 -60 q30 -20 50 0 q20 20 50 -4 q30 -20 60 6 M-110 -10 q30 -16 60 2 q30 18 60 -6 q20 -10 50 6 M-60 -110 q20 20 50 0 q20 -16 40 6" stroke="' + BRAIND + '" stroke-width="3" fill="none"/>';
  g += E(-40, 70, 46, 30, "#d9a3a0", 2.2);   // المخيخ
  if (o.glow) { var pk = 0.6 + 0.4 * Math.sin(t * 5); g += op(o.glow * pk, circle(20, -20, 34, "#f2c14e", false, 0)) + circle(20, -20, 12, ORANGE, false, 2); }
  g += E(120, -50, 8, 10, "#fff", 1.6) + circle(123, -49, 4, "#3a2a20", false, 0);
  return G(x, y, s, g);
}
// مستقبلات على سطح خلية عصبية: n عدد، nic نسبة اللي عليها نيكوتين، hungry تهزّ الفاضية
function recep(t, n, nic, o) {
  o = o || {}; var g = shape("M-260 40 L260 40 L260 230 L-260 230 Z", "#f3d9c8", true, 2.6) + '<path d="M-260 40 L260 40" stroke="' + INK + '" stroke-width="3"/>';
  for (var i = 0; i < n; i++) {
    var x = -240 + (i + 0.5) * 480 / n, sh = o.hungry && hash(i) >= nic ? Math.sin(t * 18 + i) * 4 : 0;
    g += G(x + sh, 40, 1, '<path d="M-12 20 L-12 -18 L-20 -34 M12 20 L12 -18 L20 -34" stroke="' + INK + '" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M-12 20 L-12 -18 L-20 -34 M12 20 L12 -18 L20 -34" stroke="' + BLUE + '" stroke-width="4" fill="none" stroke-linecap="round"/>');
    if (hash(i) < nic) g += circle(x, 22, 10, NICC, false, 2) + T("N", x, 26, 12, "#fff", 900);
    else if (o.hungry) g += op(0.6 + 0.4 * Math.sin(t * 8 + i), T("؟", x, -40, 22, ORANGE, 900));
  }
  return g;
}

// ══════════════ المشاهد ══════════════
// 0: «لو بطّلت السجاير دلوقتي حالًا… جسمك هيعمل حاجة غريبة جدًا.»
var ZX = 300;
shot(0, camMove([320, 560, 1.0], [320, 520, 1.12]), function (u, d, t) {
  var kb = ease((u - 1.2) / 0.5), P = lerpPose(PSMOKE, PBREAK, kb), h = zHand(ZX, P), s = liv(t, { ash: 1, ashN: 4 });
  s += zz(ZX, P, {});
  s += cig(h[0] - 6, h[1] - 4, -20 - kb * 10, 1.1, t, { lit: kb < 0.5, br: ease((u - 1.5) / 0.4) });
  s += crossMark(h[0] + 40, h[1] - 60, 1.3, (u - 1.9) / 0.4);
  s += qMark(540, 260, (u - 2.6) / 0.4, t, 0.9) + sparkle(ZX + 30, 300, t, ease((u - 2.6) / 0.5), 5, 110);
  return s;
});
// 1: «طب إيه اللي بيحصل جواك من أول دقيقة لحد سنين بعد آخر سيجارة؟»
shot(1, camMove([320, 520, 1.05], [320, 520, 1.0]), function (u, d, t) {
  var s = liv(t, { clock: 6 + u * 4, ash: 1 });
  s += zz(ZX, POSE.STAND, {});
  var xr = ease((u - 0.6) / 0.6);
  s += inset(ZX + 4, 520, 120, G(-ZX - 4, -520, 1, R(0, 300, 640, 500, "#1f2b33", 0) + G(ZX - 320, 140, 0.95, xrayChest(t, { o2: 1 }, Math.pow(Math.max(0, Math.sin(t * 4)), 8)))), xr);
  s += tag("دقيقة", 140, 380, (u - 1.4) / 0.4, BLUE, 28) + tag("سنين", 140, 470, (u - 2.4) / 0.4, ORANGE, 28);
  return s;
});
// 2: «بعد عشرين دقيقة بس، ضربات قلبك وضغطك بيبدأوا ينزلوا.»
shot(2, camMove([320, 522, 1.0], [320, 500, 1.05]), function (u, d, t) {
  var k = ease((u - 1.0) / 1.6), rate = lerp(1.9, 1.1, k), s = paper();
  s += bodyF(t, { xr: ease(u / 0.5), hr: rate, lungK: 0.4 });
  s += nb("٢٠ دقيقة", 320, 70 + 30, (u - 0.2) / 0.4, 24);
  s += ecg(60, 990, 520, t, rate, k > 0.5 ? ECG : "#f28a6a");
  s += label(352, 440, 500, 330, "القلب", ORANGE, ease((u - 0.8) / 0.6), 20);
  s += numBox(ar(Math.round(lerp(98, 74, k))) + " نبضة", 520, 470, (u - 1.2) / 0.4, 16);
  return s;
});
// 3: «لأن النيكوتين كان بيضيّق الشرايين ويخلّي القلب يجري.»
shot(3, camMove([320, 540, 1.0], [320, 540, 1.06]), function (u, d, t) {
  var k = ease((u - 0.6) / 0.8), s = vessel(t, { narrow: 0.7 * k, sp: lerp(60, 160, k) });
  for (var i = 0; i < 6; i++) { var p = (t * 0.4 + i / 6) % 1; s += op(k, circle(80 + i * 90, 300 + p * 40, 11, NICC, false, 2) + T("N", 80 + i * 90, 304 + p * 40, 12, "#fff", 900)); }
  s += label(500, 360 + 63 * k, 520, 200, "شريان بيضيق", ORANGE, ease((u - 0.9) / 0.6), 20);
  s += label(120, 300, 110, 200, "نيكوتين", NICC, ease((u - 0.3) / 0.6), 20);
  s += G(320, 960, 1, heart(0, 0, 1.6 + 0.3 * Math.pow(Math.max(0, Math.sin(t * 9)), 6), HEARTC)) + op(k, arrows(t, 260, 960, 160, 960, 3, ORANGE, 40) + arrows(t, 380, 960, 480, 960, 3, ORANGE, 40));
  return s;
});
// 4: «بعد حوالي اتناشر ساعة، أول أكسيد الكربون في دمك بيرجع طبيعي.»
shot(4, camMove([320, 560, 1.0], [320, 560, 1.06]), function (u, d, t) {
  var k = ease((u - 1.4) / 1.8), s = vessel(t, { co: 1 - k, sp: 70 });
  s += G(320, 150, 1, clockW(0, 0, 56, t, 14)) + nb("١٢ ساعة", 320, 245, (u - 0.2) / 0.4, 22);
  s += tag("CO بيقل", 320, 900, (u - 1.0) / 0.4, COC, 26);
  s += check(540, 960, (u - 3.2) / 0.4);
  return s;
});
// 5: «الغاز ده كان بيقعد مكان الأكسجين على كرات الدم الحمرا.»
shot(5, camMove([320, 540, 1.0], [320, 540, 1.12]), function (u, d, t) {
  var s = paper(), k = ease((u - 0.8) / 1.0);
  s += G(320, 540, 3, rbc(0, 0, 0, "o2", t, true));
  for (var i = 0; i < 4; i++) { var ang = i * 1.5708 + 0.6, px = 320 + Math.cos(ang) * 102, py = 540 + Math.sin(ang) * 66, fly = i < 3 ? k : 0;
    s += G(px + fly * Math.cos(ang) * 260, py + fly * Math.sin(ang) * 260, 3, circle(0, 0, 8, O2C, false, 1.2) + T("O₂", 0, 3.5, 9, "#fff", 900)) ;
    if (i < 3) s += op(k, G(px - (1 - k) * 200, py, 3, circle(0, 0, 8, COC, false, 1.2) + T("CO", 0, 3.5, 9, "#fff", 900)));
  }
  s += label(320, 470, 120, 300, "كرة دم حمرا", OLIVE, ease((u - 0.2) / 0.6), 20) + crossMark(480, 740, 1, (u - 2.2) / 0.4);
  return s;
});
// 6: «فدمك يرجع يشيل أكسجين لكل حتة في جسمك.»
shot(6, camMove([320, 520, 0.95], [320, 520, 1.02]), function (u, d, t) {
  var s = paper(), k = ease((u - 0.4) / 1.4);
  s += bodyF(t, { xr: 1, o2: k, lungK: 0.6 });
  // أكسجين ماشي لأطراف الجسم
  var paths = [[[344, 420], [320, 270], [320, 170]], [[344, 420], [230, 360], [190, 540]], [[344, 420], [420, 360], [460, 540]], [[344, 420], [290, 620], [270, 880]], [[344, 420], [350, 620], [370, 880]]];
  paths.forEach(function (P, i) { s += op(k, flow(P, t + i * 0.3, 4, O2C, 0.45, 6)); });
  s += sparkle(320, 180, t, ease((u - 1.8) / 0.5), 5, 80) + tag("أكسجين", 520, 260, (u - 0.8) / 0.4, BLUE, 28);
  return s;
});
// 7: «بعد يومين، أعصاب الشم والتذوق بتبدأ تصحى، والأكل طعمه يتغير.»
shot(7, camMove([320, 320, 1.2], [320, 330, 1.3]), function (u, d, t) {
  var s = paper() + bodyF(t, { xr: 0, mouth: u > 2.2 });
  s += nb("يومين", 320, 70, (u - 0.1) / 0.4, 20);
  var k = ease((u - 0.6) / 0.6);
  s += op(k * (0.5 + 0.5 * Math.sin(t * 6)), circle(320, 198, 16, "#f2c14e", false, 0)) + op(k * (0.5 + 0.5 * Math.sin(t * 6 + 1)), E(320, 228, 18, 8, "#f2c14e", 0));
  s += label(318, 200, 430, 150, "الشم", OLIVE, k, 16) + label(322, 226, 440, 290, "التذوق", OLIVE, ease((u - 0.9) / 0.6), 16);
  // طبق أكل وبخار
  var pk = ease((u - 1.8) / 0.5);
  s += op(pk, E(470, 300, 56, 16, "#f8f2e4", 2.2) + E(470, 292, 40, 12, "#e2a24e", 1.8));
  for (var i = 0; i < 3; i++) { var p = (t * 0.5 + i / 3) % 1; s += op(pk * (1 - p), '<path d="M' + (450 + i * 20) + ' ' + f(280 - p * 60) + ' q8 -10 0 -20 q-8 -10 0 -20" stroke="' + GREY + '" stroke-width="2.4" fill="none"/>'); }
  s += op(pk, arrows(t, 430, 270, 345, 205, 3, OLIVE, 20));
  return s;
});
// 8: «وبعد تلات أيام، النيكوتين بيخرج من جسمك خالص.»
shot(8, camMove([320, 520, 0.95], [320, 520, 1.0]), function (u, d, t) {
  var s = paper(), k = ease((u - 0.6) / 1.8);
  s += bodyF(t, { xr: 1, lungK: 0.7 });
  for (var i = 0; i < 26; i++) { var px = 220 + hash(i) * 200, py = 290 + hash(i + 9) * 560, out = clamp(k * 1.6 - hash(i + 3) * 0.6); s += op(1 - out, G(px + (px < 320 ? -1 : 1) * out * 260, py, 1, circle(0, 0, 10, NICC, false, 1.6) + T("N", 0, 4, 11, "#fff", 900))); }
  s += nb("٧٢ ساعة", 320, 80, (u - 0.1) / 0.4, 22) + check(530, 960, (u - 2.6) / 0.4);
  return s;
});
// 9: «وهنا الجزء الصعب، لأن مخك فيه مستقبلات زيادة اتعودت على النيكوتين.»
shot(9, camMove([320, 520, 1.0], [320, 520, 1.05]), function (u, d, t) {
  var s = paper() + headS(300, 360, 1.25, t, { glow: ease((u - 0.6) / 0.5) });
  var k = ease((u - 1.2) / 0.5);
  s += line(325, 335, 320, 640, INK, 1.6, ' stroke-dasharray="6 5" opacity="' + f(k) + '"');
  s += inset(320, 800, 240, G(0, -120, 1, recep(t, Math.round(lerp(6, 14, ease((u - 1.8) / 1.2))), 0.9)), k);
  s += label(260, 760, 100, 590, "مستقبلات", BLUE, ease((u - 1.8) / 0.6), 20);
  s += tag("زيادة", 520, 600, (u - 2.6) / 0.4, ORANGE, 28);
  return s;
});
// 10: «فبتحس بعصبية وصداع وجوع ورغبة جامدة في سيجارة.»
shot(10, camMove([320, 540, 1.0], [320, 520, 1.1]), function (u, d, t) {
  var sh = Math.sin(t * 22) * 3, s = liv(t, { ash: 1, ashN: 4 });
  s += zz(ZX + sh, lerpPose(POSE.STAND, PHEAD, ease(u / 0.5)), { mouth: 1 });
  var hd = zHead(ZX, PHEAD);
  for (var i = 0; i < 3; i++) s += op(ease((u - 0.3) / 0.3), G(hd[0] + Math.cos(-2 + i) * 70, hd[1] + Math.sin(-2 + i) * 60, 1, '<path d="M-10 -10 L4 -2 L-6 4 L10 12" stroke="' + ORANGE + '" stroke-width="4" fill="none" stroke-linecap="round"/>', t * 40 + i * 30));
  s += tag("صداع", 120, 300, (u - 0.6) / 0.4, ORANGE, 26) + tag("جوع", 120, 400, (u - 1.2) / 0.4, OLIVE, 26);
  s += pbub(470, 330, (u - 1.9) / 0.4, '<path d="M-110 -60 H110 Q130 -60 130 -40 V40 Q130 60 110 60 H-30 L-60 90 L-50 60 H-110 Q-130 60 -130 40 V-40 Q-130 -60 -110 -60 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + cig(-70, 0, 0, 2, t, { lit: 1 }));
  return s;
});
// 11: «بس الرغبة دي بتعدي في حوالي تلات لخمس دقايق، لو استحملتها.»
shot(11, camMove([320, 540, 1.0], [320, 540, 1.04]), function (u, d, t) {
  var k = ease((u - 0.4) / 2.4), s = liv(t, { ash: 1, ashN: 4 });
  s += zz(ZX - 60, lerpPose(PHEAD, POSE.STAND, k), { mouth: k < 0.6 ? 1 : 0 });
  s += hourglass(500, 420, 1.4, k, t) + nb("٣–٥ دقايق", 500, 230, (u - 0.6) / 0.4, 20);
  s += op(1 - k, pbub(ZX + 40, 240, 1, '<path d="M-80 -44 H80 Q96 -44 96 -28 V28 Q96 44 80 44 H-20 L-46 70 L-36 44 H-80 Q-96 44 -96 28 V-28 Q-96 -44 -80 -44 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + cig(-50, 0, 0, 1.4, t, { lit: 1 })));
  s += check(ZX + 40, 240, (u - 3.0) / 0.4);
  return s;
});
// 12: «والمستقبلات الزيادة دي بترجع لعددها الطبيعي في حوالي شهر ونص لتلات شهور.»
shot(12, camMove([320, 600, 1.0], [320, 600, 1.05]), function (u, d, t) {
  var k = ease((u - 0.8) / 2.6), n = Math.round(lerp(14, 6, k)), s = paper();
  s += G(320, 360, 1.15, recep(t, n, 0.15, { hungry: k < 0.7 }));
  s += G(320, 760, 1, R(-260, -40, 520, 80, "#ece2cc", 2.4, 40) + R(-260, -40, 520 * k, 80, OLIVE, 2.4, 40) + T("٦ أسابيع", -170, 90, 24, INK, 800) + T("٣ شهور", 180, 90, 24, INK, 800));
  s += nb("رجعت طبيعي", 320, 940, (u - 3.4) / 0.4, 22);
  return s;
});
// 13: «أما الحاجة الغريبة بقى، إنك ممكن تكح أكتر من الأول!»
shot(13, camMove([320, 520, 1.0], [320, 460, 1.18]), function (u, d, t) {
  var c = Math.max(0, Math.sin(t * 7)), P = lerpPose(POSE.STAND, PCOUGH, ease(u / 0.4) * (0.7 + 0.3 * c)), s = liv(t, { ash: 0 });
  s += zz(ZX, P, { mouth: 1 });
  var hd = zHead(ZX, P);
  for (var i = 0; i < 3; i++) s += op(c, line(hd[0] + 50, hd[1] + 10 + (i - 1) * 22, hd[0] + 90 + c * 20, hd[1] + 10 + (i - 1) * 36, INK, 3));
  s += bubble("كح كح!", hd[0] + 160, hd[1] - 90, (u - 0.5) / 0.4, 28, -60) + T("!", 540, 360, 120, ORANGE, 900).replace("<text", '<text opacity="' + f(pop((u - 1.6) / 0.4)) + '"');
  return s;
});
// 14: «جوه رئتك فيه شعيرات صغيرة اسمها الأهداب، شغلتها تكنس البلغم والتراب لبره.»
shot(14, camMove([320, 520, 0.9], [320, 640, 1.15]), function (u, d, t) {
  var s = airSec(t, { amp: 1, muc: 40, mv: 60 });
  s += label(220, CILY - 30, 250, 540, "الأهداب", OLIVE, ease((u - 1.4) / 0.6), 22);
  s += label(420, CILY - 90, 400, 440, "بلغم وتراب", MUCUSD, ease((u - 3.0) / 0.6), 20);
  s += op(ease((u - 3.6) / 0.4), bigArrowR(360, 330, 600, 330, ORANGE));
  s += inset(150, 230, 110, G(0, 0, 0.7, G(-320, -400, 1, xrayChest(t, { lungK: 1 }, 0))) + circle(-30, -10, 14, "none", false, 0).replace('fill="none"', 'fill="none" stroke="' + ORANGE + '" stroke-width="3"'), ease((u - 0.2) / 0.5));
  return s;
});
function bigArrowR(x1, y1, x2, y2, col) { return arrow(x1, y1, x2, y2, col, 7, 1); }
// 15: «الدخان كان شالّ حركتها، فالقرف كان بيتراكم جوه.»
shot(15, camMove([320, 640, 1.1], [320, 620, 1.05]), function (u, d, t) {
  var k = ease((u - 0.3) / 0.8), s = airSec(t, { amp: 1 - k, muc: lerp(40, 120, ease((u - 1.6) / 1.6)), mv: 60 * (1 - k), smoke: k, dirt: Math.round(lerp(10, 40, ease((u - 1.6) / 1.6))) });
  s += label(260, CILY - 20, 250, 960, "أهداب واقفة", ORANGE, ease((u - 1.0) / 0.6), 20) + crossMark(520, 980, 0.9, (u - 1.2) / 0.4);
  s += tag("بيتراكم", 470, 400, (u - 2.4) / 0.4, ORANGE, 28);
  return s;
});
// 16: «أول ما تبطّل، الأهداب بتصحى وتبدأ تنضّف، فتكح وتطلّع بلغم.»
shot(16, camMove([320, 620, 1.05], [320, 520, 0.95]), function (u, d, t) {
  var k = ease((u - 0.6) / 1.0), c = ease((u - 2.6) / 0.6), s = airSec(t, { amp: k, muc: lerp(120, 50, c), mv: 20 + 80 * k, smoke: 1 - ease(u / 0.6), dirt: Math.round(lerp(40, 12, c)), cough: c });
  s += label(300, CILY - 20, 250, 960, "بتصحى", OLIVE, ease((u - 1.0) / 0.6), 22);
  for (var i = 0; i < 5; i++) { var p = ((t * 0.7 + i / 5) % 1) * c; s += op(c * (1 - p), circle(260 + i * 30, CILY - 160 - p * 420, 12 + hash(i) * 8, MUCUS, false, 2)); }
  s += bubble("كح!", 470, 260, (u - 2.8) / 0.4, 30, -40);
  return s;
});
// 17: «يعني الكحة دي مش تعب… دي رئتك بتعمل تنضيف.»
shot(17, camMove([320, 540, 1.0], [320, 520, 1.06]), function (u, d, t) {
  var s = paper() + bodyF(t, { xr: 1, lungK: lerp(0.5, 1, ease((u - 1.4) / 1.4)), tar: 1 - ease((u - 1.4) / 1.4) });
  s += op(ease((u - 1.4) / 0.4), G(270 + Math.sin(t * 5) * 40, 420, 1, line(0, -60, 0, 30, WOOD, 6) + shape("M-20 30 L20 30 L30 70 L-30 70 Z", "#e2c27a", false, 2) + '<path d="M-24 70 L-28 84 M-12 70 L-14 86 M0 70 L0 86 M12 70 L14 86 M24 70 L28 84" stroke="' + INK + '" stroke-width="2"/>', Math.sin(t * 5) * 20));
  s += crossMark(120, 280, 0.9, (u - 0.3) / 0.4) + T("تعب", 120, 360, 30, GREY, 800).replace("<text", '<text opacity="' + f(clamp((u - 0.3) / 0.3)) + '"');
  s += check(520, 300, (u - 1.8) / 0.4) + sparkle(320, 420, t, ease((u - 2.4) / 0.5), 6, 120);
  return s;
});
// 18: «وبعد كام شهر، الكحة وضيق النفس بيقلّوا، والنفس بيبقى أسهل.»
shot(18, camMove([320, 540, 1.0], [320, 520, 1.08]), function (u, d, t) {
  var k = ease((u - 1.4) / 1.0), P = lerpPose(PCOUGH, PBREATH, k), s = liv(t, { ash: 0, table: 1 });
  s += zz(ZX, P, { mouth: k < 0.5 ? 1 : 0, eyes: k > 0.6 ? 0 : 1 });
  var hd = zHead(ZX, P);
  for (var i = 0; i < 3; i++) { var p = (t * 0.4 + i / 3) % 1; s += op(k * (1 - p), '<path d="M' + f(hd[0] + 40 + p * 80) + ' ' + f(hd[1] + 10 - i * 14) + ' q20 -10 40 0 q20 10 40 0" stroke="' + BLUE + '" stroke-width="3" fill="none"/>'); }
  s += nb("كام شهر", 320, 120, (u - 0.1) / 0.4, 22) + tag("أسهل", 520, 300, (u - 2.8) / 0.4, OLIVE, 30);
  return s;
});
// 19: «بعد سنة، خطر أمراض القلب بيبقى نص خطر المدخن.»
function riskChart(u, t, icon, lab1, lab2, yrTxt) {
  var k = ease((u - 1.2) / 1.2), s = paper() + card(70, 240, 500, 640, "#f8f2e4");
  s += line(130, 800, 520, 800, INK, 3) + barC(230, 800, 110, 440, ORANGE, ease((u - 0.4) / 0.6)) + barC(410, 800, 110, 440 * lerp(1, 0.5, k), OLIVE, ease((u - 0.4) / 0.6));
  s += T(lab1, 230, 850, 24, INK, 800) + T(lab2, 410, 850, 24, INK, 800);
  s += op(k, line(355, 580, 465, 580, INK, 2, ' stroke-dasharray="6 5"')) + bigNum("½", 410, 500 - 220 * (1 - k) * 0 + 10, (u - 2.2) / 0.4, 70, OLIVE);
  s += G(320, 170, 1, icon) + nb(yrTxt, 320, 960, (u - 0.1) / 0.4, 22);
  return s;
}
shot(19, camMove([320, 540, 1.0], [320, 540, 1.04]), function (u, d, t) {
  return riskChart(u, t, heart(0, 0, 2 + 0.15 * Math.pow(Math.max(0, Math.sin(t * 4)), 6), HEARTC), "مدخن", "بطّل", "بعد سنة");
});
// 20: «وبعد عشر سنين، خطر الوفاة بسرطان الرئة بيقل للنص تقريبًا.»
shot(20, camMove([320, 540, 1.0], [320, 540, 1.04]), function (u, d, t) {
  var lungs = G(0, 0, 0.55, G(-320, -400, 1, shape(LUNGR, LUNG, false, 3) + shape(LUNGL, LUNG, false, 3) + tube([[320, 260], [320, 330]], 12, "#f1e9d4")));
  return riskChart(u, t, lungs, "مدخن", "بطّل", "بعد ١٠ سنين");
});
// 21: «ودراسة تابعت أكتر من أربعة وتلاتين ألف دكتور بريطاني خمسين سنة.»
shot(21, camMove([320, 600, 1.2], [320, 560, 0.95]), function (u, d, t) {
  var s = paper(), n = Math.round(lerp(1, 60, ease((u - 0.3) / 2.0)));
  for (var i = 0; i < n; i++) { var r = Math.floor(i / 10), c = i % 10; s += G(70 + c * 55 + (r % 2) * 20, 420 + r * 80, 0.55, docMini(t + i)); }
  s += numBox("+٣٤٬٠٠٠", 320, 260, (u - 1.0) / 0.4, 26);
  s += G(320, 950, 1, R(-230, -26, 460, 52, "#ece2cc", 2.4, 26) + R(-230, -26, 460 * ease((u - 2.0) / 1.6), 52, BLUE, 2.4, 26) + T("٥٠ سنة", 0, 70, 26, INK, 900));
  return s;
});
function docMini(t) { var b = Math.sin(t * 2) * 2; return R(-22, -40 + b, 44, 66, "#f6f3ea", 2.2, 10) + line(0, -40 + b, 0, 26 + b, "#cfcabe", 2) + circle(0, -62 + b, 18, SKINB, false, 2.2) + shape("M-18 -66 C-18 -84 18 -84 18 -66 C10 -74 -10 -74 -18 -66 Z", HAIRC, false, 1.6) + R(-18, 26, 14, 30, PANTS, 2) + R(4, 26, 14, 30, PANTS, 2) + '<path d="M-10 -36 C-14 -10 -6 6 0 6 C6 6 14 -10 10 -36" stroke="' + INK + '" stroke-width="2" fill="none"/>'; }
// 22: «لقت إن اللي بطّل في سن التلاتين كسب حوالي عشر سنين من عمره.»
function lifeBar(u, t, ageQ, gain, y) {
  var x0 = 70, W = 500, a2x = function (a) { return x0 + (a - 20) / 75 * W; }, s = "";
  s += R(x0, y - 22, a2x(80) - x0, 44, "#c7c0b0", 2.4, 22);
  s += R(x0, y - 22, a2x(ageQ) - x0, 44, ORANGE, 2.4, 22) + '<rect x="' + x0 + '" y="' + (y - 22) + '" width="' + f(a2x(ageQ) - x0) + '" height="44" rx="22" fill="url(#hatch)"/>';
  var g = ease((u - 0.6) / 1.0);
  s += R(a2x(80) - 6, y - 22, (a2x(80 + gain) - a2x(80)) * g + 6, 44, OLIVE, 2.4, 22);
  s += line(a2x(ageQ), y - 40, a2x(ageQ), y + 40, INK, 3) + T(ar(ageQ), a2x(ageQ), y + 76, 26, INK, 900);
  s += T(ar(80), a2x(80), y + 66, 20, GREY, 800);
  s += tag("+" + ar(gain) + " سنين", a2x(80 + gain / 2), y - 100, (u - 1.3) / 0.4, OLIVE, 26);
  return s;
}
shot(22, camMove([320, 560, 1.0], [320, 560, 1.04]), function (u, d, t) {
  var s = liv(t, { ash: 0, table: 0, sofa: 0, win: 0 });
  s += zz(260, POSE.STAND, {}) + nb("بطّل في سن ٣٠", 320, 150, (u - 0.1) / 0.4, 20);
  s += lifeBar(u, t, 30, 10, 300);
  s += cig(420, 560, -10, 1.4, t, { br: ease((u - 0.4) / 0.4) }) + crossMark(470, 560, 0.9, (u - 0.8) / 0.4);
  return s;
});
// 23: «وحتى اللي بطّل في الستين… كسب تلات سنين.»
shot(23, camMove([320, 560, 1.0], [320, 560, 1.04]), function (u, d, t) {
  var s = liv(t, { ash: 0, table: 0, sofa: 0, win: 0 });
  var PO = { tr: -82, th1: 94, sh1: 90, th2: 86, sh2: 92, ua1: 70, fa1: 60, ua2: 96, fa2: 100, hd: 6 }, hw = zHand(260, PO);
  s += zz(260, PO, { who: "old" }) + line(hw[0], hw[1], hw[0] + 16, FY, WOOD, 7) + nb("بطّل في سن ٦٠", 320, 150, (u - 0.1) / 0.4, 20);
  s += lifeBar(u, t, 60, 3, 300);
  s += sparkle(280, 420, t, ease((u - 1.6) / 0.5), 5, 110);
  return s;
});
// 24: «ولو وصلت لحد هنا متنساش تدوس لايك وتابعنا»
shot(24, camMove([320, 540, 1.0], [320, 540, 1.03]), function (u, d, t) {
  var tap = 1.9, s = paper() + pageCard(t, u > tap + 0.15, ease(u / 0.4));
  s += likeIcon(160, 820, (u - 0.9) / 0.4, t);
  var hk = ease((u - 1.3) / 0.6) * (1 - ease((u - tap - 0.4) / 0.5)), press = u > tap - 0.1 && u < tap + 0.25 ? 0.92 : 1;
  s += op(clamp(hk * 3), pointer(470 + (1 - hk) * 160, 660 + (1 - hk) * 260, 1.6 * press, -10));
  s += sparkle(450, 655, t, ease((u - tap - 0.2) / 0.4), 6, 150);
  return s;
});
