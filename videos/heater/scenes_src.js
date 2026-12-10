// ══════════════ فيديو «أوعى تستحمى والسخان شعال» ══════════════
// العالم 640×1045 والنص (320, 522). رسمتين مشتركتين: الحمام من الجنب (bath) وقطاع السخان من جوه (heaterSec).
var TILE = "#e2ecec", TILEL = "#c7d7d8", FLOORC = "#b9c6c8", WATER = "#bcdcec", WATERD = "#8fc0dc", ELEC = "#f2c14e", STEEL = "#b9bec4", RUST = "#a8582e", GRN = "#3f9a4f";
var MANX = 200, BFY = 900;

// ══ الراجل بالفوطة (نفس رسمة فيديو الدش الساقع)، وشه لليمين. (x, y) = مكان رجليه ══ o.shake: بيترعش، o.xray: جسمه بيتكهرب
var MAN_HEAD = '<g stroke="#2b2118" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"><rect x="288" y="455" width="40" height="50" fill="#e3b58e"/><path d="M248,400 Q248,330 312,330 Q372,330 376,388 L388,410 L376,416 Q380,450 360,468 Q330,482 296,472 Q250,455 248,400 Z" fill="#e3b58e"/><path d="M244,398 Q236,318 312,318 Q378,318 380,372 Q372,356 350,352 Q318,348 300,360 Q284,372 284,398 Q276,414 262,422 Q248,416 244,398 Z" fill="#3b3a38"/><path d="M262,350 Q280,336 300,334 M320,330 Q345,330 362,342 M252,380 Q256,362 270,352" stroke="#b8b4ac" stroke-width="3" fill="none"/><ellipse cx="292" cy="408" rx="11" ry="15" fill="#d9a47c"/><circle cx="352" cy="393" r="5" fill="#2b2118"/><path d="M338,376 L366,372" stroke-width="7"/><path d="M338,436 Q360,426 384,438 Q364,450 338,442 Z" fill="#3b3a38"/><path d="M348,456 L366,455" fill="none"/><path d="M300,462 Q330,476 360,466" stroke="#8a7a6a" stroke-width="2" stroke-dasharray="2 6" fill="none"/></g>';
var MAN_BODY = '<g stroke="#2b2118" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"><rect x="258" y="980" width="46" height="130" fill="#d9a47c"/><rect x="304" y="980" width="50" height="130" fill="#e3b58e"/><path d="M245,1105 L312,1105 Q322,1128 306,1135 L245,1135 Z" fill="#d9a47c"/><path d="M298,1105 L376,1105 Q394,1128 376,1136 L298,1136 Z" fill="#e3b58e"/><path d="M232,505 Q300,484 368,505 L378,760 L228,760 Z" fill="#e3b58e"/><path d="M300,560 Q320,575 345,562 M300,600 Q330,610 350,598" stroke="#8a6a50" stroke-width="2" fill="none"/><path d="M215,745 L392,745 L404,1000 L206,1000 Z" fill="#fbfaf6"/><rect x="210" y="775" width="188" height="14" fill="#3f8f8a" stroke="none"/><rect x="208" y="960" width="194" height="14" fill="#3f8f8a" stroke="none"/><path d="M360,748 L372,860 L392,850" fill="none" stroke-width="3"/><path d="M304,515 Q348,508 352,548 L348,700 Q346,735 325,740 Q304,735 305,700 Z" fill="#d9a47c"/></g>';
function manTowel(x, y, s, t, o) {
  o = o || {}; var jx = 0, jy = 0;
  if (o.shake) { jx = Math.sin(t * 61) * 5 * o.shake; jy = Math.cos(t * 47) * 3 * o.shake; }
  var g = '<ellipse cx="310" cy="1140" rx="120" ry="14" fill="#2b2118" opacity=".12"/>' + MAN_BODY + MAN_HEAD;
  if (o.xray) g += op(o.xray * (0.55 + 0.45 * Math.abs(Math.sin(t * 13))), '<path d="M300 330 L300 1130" stroke="' + ELEC + '" stroke-width="26" opacity=".35" stroke-linecap="round"/><path d="M300 330 L318 480 L290 620 L322 760 L292 900 L316 1130" stroke="' + ELEC + '" stroke-width="7" fill="none" stroke-linejoin="round"/>');
  if (o.wet) for (var i = 0; i < 6; i++) { var p = wrap(t * 0.6 + i / 6, 0, 1); g += op(o.wet * (1 - p), dropS(240 + hash(i) * 130, 520 + hash(i + 9) * 260 + p * 120, 0.32, WATERD)); }
  return '<g transform="translate(' + f(x + jx) + ' ' + f(y + jy) + ') scale(' + f(s) + ') translate(-310 -1138)">' + g + '</g>';
}

// شرارة متعرجة من نقطة لنقطة
function bolt(x1, y1, x2, y2, t, k, col, w) {
  if (k <= 0) return ""; var n = 6, d = "M" + f(x1) + " " + f(y1), dx = x2 - x1, dy = y2 - y1, L0 = Math.hypot(dx, dy) || 1, nx = -dy / L0, ny = dx / L0, seed = Math.floor(t * 14);
  for (var i = 1; i < n; i++) { var a = (hash(i + seed * 7) - 0.5) * L0 * 0.28; d += " L" + f(x1 + dx * i / n + nx * a) + " " + f(y1 + dy * i / n + ny * a); }
  d += " L" + f(x2) + " " + f(y2);
  return op(k, '<path d="' + d + '" stroke="' + (col || ELEC) + '" stroke-width="' + ((w || 4) + 5) + '" opacity=".35" fill="none" stroke-linejoin="round"/><path d="' + d + '" stroke="' + (col || ELEC) + '" stroke-width="' + (w || 4) + '" fill="none" stroke-linejoin="round" stroke-linecap="round"/>');
}
// تيار ماشي على مسار لحد p
function current(P, t, p, n, col) {
  if (p <= 0) return ""; var s = "", m = n || 10;
  for (var i = 0; i < m; i++) { var q = ((t * 0.5 + i / m) % 1) * p, a = along(P, q); s += '<circle cx="' + f(a[0]) + '" cy="' + f(a[1]) + '" r="9" fill="' + (col || ELEC) + '" opacity=".35"/><circle cx="' + f(a[0]) + '" cy="' + f(a[1]) + '" r="4.5" fill="' + (col || ELEC) + '" stroke="' + INK + '" stroke-width="1.2"/>'; }
  var hd = along(P, p); s += bolt(hd[0] - 14, hd[1] - 14, hd[0] + 14, hd[1] + 14, t, 1, col, 3) + bolt(hd[0] + 14, hd[1] - 14, hd[0] - 14, hd[1] + 14, t + 0.3, 1, col, 3);
  return s;
}
function steam(x, y, t, k, n, w) { var s = ""; n = n || 4; for (var i = 0; i < n; i++) { var p = wrap(t * 0.35 + i / n, 0, 1); s += op(k * Math.sin(p * Math.PI) * 0.7, '<path d="M' + f(x + (i - n / 2) * (w || 30)) + ' ' + f(y - p * 120) + ' q12 -20 0 -40 q-12 -20 0 -40" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round"/>'); } return s; }

// ══ الحمام من الجنب ══ السخان فوق يمين، الدش فوق راس الراجل، والأرض y = 900
var PIPE_P = [[400, 300], [400, 330], [218, 330], [218, 356]];          // من السخان للدش
var BODY_P = [[400, 300], [400, 330], [218, 330], [218, 356], [210, 410], [205, 540], [200, 720], [200, 895], [200, 960]];   // من السخان للأرض عن طريق الجسم
var GND_P = [[560, 258], [600, 258], [600, 960], [600, 1010]];          // سلك الأرضي من السخان لحد الأرض
function bath(t, o) {
  o = o || {}; var s = '<rect x="-600" y="-600" width="1840" height="1500" fill="' + TILE + '"/>';
  for (var i = -10; i < 20; i++) s += line(i * 64, -600, i * 64, BFY, TILEL, 1.6);
  for (var j = -10; j < 15; j++) s += line(-600, j * 64, 1240, j * 64, TILEL, 1.6);
  s += '<rect x="-600" y="' + BFY + '" width="1840" height="800" fill="' + FLOORC + '"/>' + line(-600, BFY, 1240, BFY, INK, 3);
  for (var k = -8; k < 16; k++) s += line(k * 80, BFY, k * 80 - 40, BFY + 200, "#a3b1b4", 1.6);
  // سلك الكهربا والمفتاح
  s += '<path d="M575 250 C610 250 612 290 612 380 L612 420" stroke="' + INK + '" stroke-width="5" fill="none"/>' + R(588, 420, 48, 66, "#fbf8ee", 2.4, 6) + R(600, 432 + (o.off ? 22 : 0), 24, 20, o.off ? GREY : RED, 2, 4);
  // سلك الأرضي
  if (o.gnd) s += op(o.gnd, '<path d="' + poly(GND_P) + '" stroke="' + INK + '" stroke-width="9" fill="none"/><path d="' + poly(GND_P) + '" stroke="' + GRN + '" stroke-width="5" fill="none"/>' + G(600, 1010, 1, line(-30, 0, 30, 0, INK, 4) + line(-20, 10, 20, 10, INK, 4) + line(-10, 20, 10, 20, INK, 4)));
  // المواسير
  s += tube([[480, 300], [480, BFY]], 12, "#7fb0d0") + tube(PIPE_P, 12, "#d98a5a");
  // الدش
  s += G(218, 362, 1, shape("M-34 0 L34 0 L22 -16 L-22 -16 Z", STEEL, false, 2.4) + line(-30, 4, 30, 4, INK, 2), 8);
  // السخان: علبة اسطوانية على الحيطة
  s += R(320, 288, 12, 30, GREY, 2) + R(540, 288, 12, 30, GREY, 2);
  s += R(300, 150, 280, 150, "#f6f3ec", 3, 70) + '<rect x="300" y="150" width="280" height="150" rx="70" fill="url(#hatch)"/>' + R(300, 214, 280, 14, "#d8d2c4", 2);
  var on = o.off ? 0 : 1, bl = 0.5 + 0.5 * Math.sin(t * 6);
  s += circle(350, 182, 12, on ? RED : "#7a6e66", false, 2) + (on ? '<circle cx="350" cy="182" r="' + f(22 + 6 * bl) + '" fill="' + RED + '" opacity="' + f(0.15 + 0.2 * bl) + '"/>' : "") + circle(530, 182, 16, "#fbf8ee", false, 2.2) + line(530, 182, 530 + 10 * Math.cos(t), 182 - 10 * Math.abs(Math.sin(t)), INK, 2.4);
  // المية النازلة
  if (o.water !== 0) for (var w = 0; w < 14; w++) { var p = wrap(t * 1.1 + hash(w) , 0, 1), xx = 194 + hash(w + 3) * 48 + p * (hash(w + 5) - 0.5) * 50, yy = 372 + p * (BFY - 372); s += line(xx, yy, xx, yy + 18, WATERD, 3.2); }
  if (o.water !== 0) s += steam(218, 366, t, 0.8, 3, 26);
  // البركة على الأرض
  s += '<ellipse cx="220" cy="' + (BFY + 14) + '" rx="' + f(150 + 6 * Math.sin(t * 2)) + '" ry="20" fill="' + WATERD + '" opacity=".55" stroke="' + INK + '" stroke-width="1.5"/>';
  return s;
}
function bathMan(t, o) { o = o || {}; return manTowel(o.mx == null ? MANX : o.mx, BFY, 0.6, t, o); }

// ══ قطاع السخان من جوه ══ o.glow: المقاومة سخنة، o.scale: جير 0..1، o.crack، o.leak: تسريب الكهربا في المية، o.anode: طول الأنود 0..1، o.rust: صدا التانك
var ROD_P = [[540, 545], [180, 545], [160, 552], [150, 575], [160, 598], [180, 605], [540, 605]];
function heaterSec(t, o) {
  o = o || {}; var s = paper();
  s += R(36, 316, 568, 408, "#f6f3ec", 3, 150) + R(52, 332, 536, 376, "#f3d98a", 2, 136) + '<rect x="52" y="332" width="536" height="376" rx="136" fill="url(#hatch)"/>';
  s += R(72, 352, 496, 336, STEEL, 2.6, 118) + R(80, 360, 480, 320, WATER, 2, 112);
  // تيارات الحمل في المية
  for (var i = 0; i < 6; i++) { var p = wrap(t * 0.18 + i / 6, 0, 1), a = p * 6.283; s += op(0.45, circle(320 + Math.cos(a + i) * 180, 520 + Math.sin(a + i) * 110, 5, "#fff", false, 1)); }
  if (o.rust) for (var r = 0; r < 9; r++) s += op(o.rust * clamp(o.rust * 9 - r), E(110 + hash(r) * 420, r % 2 ? 366 + hash(r + 1) * 6 : 674 - hash(r + 1) * 6, 18 + hash(r + 2) * 22, 7, RUST, 1));
  // مواسير الدخول والخروج
  s += tube([[200, 708], [200, 820]], 18, "#7fb0d0") + tube([[440, 708], [440, 820]], 18, "#d98a5a");
  s += T("مية ساقعة", 200, 860, 22, BLUE, 800) + T("مية سخنة", 440, 860, 22, ORANGE, 800);
  // الأنود (عمود الماغنسيوم) نازل من فوق
  var an = o.anode == null ? 1 : o.anode;
  s += R(300, 340, 20, 18, GREY, 2, 3) + (an > 0.02 ? R(302, 356, 16, 170 * an, "#c9ccd0", 2, 6) : "") + (o.anodeHi ? op(o.anodeHi * (0.5 + 0.5 * Math.sin(t * 5)), R(296, 350, 28, 170 * an + 12, "none", 4, 10, ' stroke="' + ORANGE + '"')) : "");
  if (o.flakes) for (var q = 0; q < 6; q++) { var pp = wrap(t * 0.3 + q / 6, 0, 1); s += op(o.flakes * (1 - pp), R(296 + hash(q) * 28, 380 + pp * 280, 8, 5, RUST, 1, 1)); }
  // المقاومة (U) والفلانشة
  var g = clamp(o.glow || 0), col = g > 0 ? "rgb(" + Math.round(lerp(150, 226, g)) + "," + Math.round(lerp(150, 80, g)) + "," + Math.round(lerp(155, 50, g)) + ")" : "#96969b";
  if (g > 0) s += '<path d="' + smooth(ROD_P) + '" stroke="' + ORANGE + '" stroke-width="' + f(34 + 6 * Math.sin(t * 5)) + '" opacity="' + f(0.22 * g) + '" fill="none" stroke-linecap="round"/>';
  s += tube(ROD_P, 18, col);
  if (o.scale) for (var c = 0; c < 26; c++) { var pa = along(ROD_P, c / 25), sz = (3 + hash(c) * 5) * o.scale; s += circle(pa[0] + (hash(c + 2) - 0.5) * 8, pa[1] + (hash(c + 4) - 0.5) * 14, sz, "#f1ece0", false, 1); }
  s += R(540, 520, 30, 110, GREY, 2.6, 4) + R(570, 540, 34, 70, "#3b3f46", 2.4, 6) + line(604, 556, 630, 556, RED, 4) + line(604, 594, 630, 594, INK, 4);
  // الشرخ والتسريب
  var CX = 300, CY = 545;
  if (o.crack) s += op(o.crack, '<path d="M' + (CX - 14) + ' ' + (CY - 9) + ' l8 7 l-4 5 l10 6 l-3 4 l9 5" stroke="' + INK + '" stroke-width="3.2" fill="none" stroke-linejoin="round"/>') + op(o.crack * 0.8, E(CX + 20, CY - 2, 12, 6, RUST, 1));
  if (o.leak) {
    for (var b = 0; b < 7; b++) { var ang = b / 7 * 6.283 + Math.sin(t * 3 + b) * 0.3, len = 60 + 180 * o.leak * (0.6 + 0.4 * hash(b)); s += bolt(CX, CY, CX + Math.cos(ang) * len * 1.3, CY + Math.sin(ang) * len * 0.7, t + b, clamp(o.leak * 1.5), ELEC, 3); }
    for (var e = 0; e < 26; e++) { var ex = 100 + hash(e) * 440, ey = 380 + hash(e + 50) * 290, dd = Math.hypot(ex - CX, (ey - CY) * 1.6) / 400; s += op(clamp((o.leak - dd) * 3) * (0.5 + 0.5 * Math.sin(t * 9 + e)), circle(ex, ey, 6, ELEC, false, 1.2)); }
  }
  return s;
}
// قطاع المقاومة من جوه (مرسوم حوالين 0,0)
function rodSection(t, o) {
  o = o || {}; var s = '<rect x="-200" y="-200" width="400" height="400" fill="' + WATER + '"/>';
  s += circle(0, 0, 96, STEEL, true, 3) + circle(0, 0, 80, "#fbf8ee", false, 2);
  for (var i = 0; i < 40; i++) { var a = hash(i) * 6.283, r = 30 + hash(i + 40) * 44; s += circle(Math.cos(a) * r, Math.sin(a) * r, 2.2, "#cfc6b0", false, 0); }
  var g = 0.6 + 0.4 * Math.sin(t * 5); s += '<circle r="40" fill="' + ORANGE + '" opacity="' + f(0.25 * g) + '"/>';
  for (var j = 0; j < 8; j++) { var aa = j / 8 * 6.283 + t * 0.3; s += circle(Math.cos(aa) * 18, Math.sin(aa) * 18, 7, "#d9683a", false, 1.6); }
  if (o.crack) s += op(o.crack, '<path d="M60 -70 L76 -54 L68 -44 L86 -30 L80 -18 L96 -8" stroke="' + INK + '" stroke-width="5" fill="none"/>');
  if (o.water) for (var w = 0; w < 6; w++) { var p = wrap(t * 0.5 + w / 6, 0, 1); s += op(o.water, circle(lerp(110, 50, p), lerp(-60, -20, p) + w * 4, 6, WATERD, false, 1.2)); }
  return s;
}

// كوباية مية وجهاز اختبار: لمبة بتنور لو المية بتوصّل
function tester(x, y, t, ions, k, name) {
  var s = shape("M-80 -110 L80 -110 L66 110 L-66 110 Z", "#eef6f8", false, 3) + shape("M-76 -60 L76 -60 L66 106 L-66 106 Z", WATER, false, 1.6);
  if (ions) for (var i = 0; i < 10; i++) { var a = t * 0.8 + i, px = Math.sin(a * 1.3 + i) * 52, py = 20 + Math.cos(a + i * 2) * 60, pl = i % 2; s += circle(px, py, 13, pl ? "#f2c3a0" : "#a9d3a0", false, 1.6) + T(pl ? "+" : "−", px, py + 7, 20, INK, 900); }
  s += R(-40, -170, 10, 230, GREY, 2) + R(30, -170, 10, 230, GREY, 2);
  s += '<path d="M-35 -170 L-35 -230 L-20 -230 M35 -170 L35 -230 L20 -230" stroke="' + INK + '" stroke-width="4" fill="none"/>';
  s += lamp(0, -236, t, ions && k > 0.5, 1.2);
  s += T(name, 0, 170, 28, INK, 900);
  return G(x, y, 1, s);
}
// إيد مفتوحة (الكف) وشه لفوق
function palm(x, y, s, t, wet) {
  var g = shape("M-70 120 L-80 -10 C-84 -40 -56 -44 -52 -14 L-48 -80 C-46 -110 -16 -110 -16 -80 L-14 -110 C-12 -140 18 -140 18 -110 L20 -84 C22 -110 52 -108 50 -80 L48 -10 C64 -40 96 -30 84 0 L52 70 C40 104 20 120 -10 124 Z", "#e3b58e", false, 3);
  g += '<path d="M-40 40 q30 20 70 -6 M-30 70 q24 14 56 -4" stroke="#b98a68" stroke-width="2.4" fill="none"/>';
  if (wet) for (var i = 0; i < 7; i++) { var p = wrap(t * 0.4 + i / 7, 0, 1); g += op(wet * (1 - p * 0.6), dropS(-50 + hash(i) * 110, -60 + hash(i + 7) * 140 + p * 40, 0.35, WATERD)); }
  return G(x, y, s, g);
}
// جهاز قياس (أوميتر) بشاشة
function meter(x, y, txt, col, t) {
  return G(x, y, 1, R(-110, -150, 220, 300, "#f2c14e", 3, 22) + R(-90, -128, 180, 90, "#cfe0c8", 2.4, 8) + T(txt, 0, -68, 34, col || INK, 900) + T("Ω", 70, -48, 18, INK, 800) + circle(0, 50, 54, "#3b3f46", false, 2.6) + line(0, 50, 30 * Math.cos(-1.2 + Math.sin(t) * 0.1), 50 + 30 * Math.sin(-1.2), "#fff", 5) + circle(-50, 124, 10, RED, false, 2) + circle(50, 124, 10, INK, false, 2));
}
function fmt(n) { return ar(String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "٬")); }
// حنفية من الجنب
function tap(x, y, s) { return G(x, y, s, R(-140, -30, 120, 60, STEEL, 2.6, 10) + '<path d="M-20 -24 L60 -24 C90 -24 100 0 100 30 L100 60 L70 60 L70 34 C70 16 62 14 50 14 L-20 14 Z" fill="' + STEEL + '" stroke="' + INK + '" stroke-width="2.6"/>' + R(-100, -80, 30, 50, GREY, 2.4, 4) + R(-130, -96, 90, 20, "#d9483e", 2.4, 8)); }
// إيد ماسكة (قبضة) من الجنب
function fist(x, y, s, rot) { return G(x, y, s, shape("M-50 -40 C-20 -56 30 -54 46 -36 C60 -20 58 20 44 34 C20 52 -30 50 -50 36 Z", "#e3b58e", false, 3) + '<path d="M-10 -40 q8 30 0 74 M14 -42 q8 30 0 76 M34 -34 q6 24 0 60" stroke="#b98a68" stroke-width="2.4" fill="none"/>' + R(-130, -32, 84, 64, "#e3b58e", 3, 20), rot || 0); }
// قلب تشريحي بسيط
function heartA(x, y, s, t, mode) {
  var beat = mode === 2 ? 1 : (mode === 1 ? 1 + 0.04 * Math.sin(t * 40) : 1 + 0.08 * Math.max(0, Math.sin(t * 7))), g = "";
  g += shape("M0 120 C-90 60 -130 -10 -100 -70 C-74 -116 -20 -110 0 -66 C20 -110 74 -116 100 -70 C130 -10 90 60 0 120 Z", mode === 2 ? "#a98a86" : "#d9605a", true, 3);
  g += '<path d="M-30 -86 C-34 -130 -10 -150 10 -150 M24 -92 C28 -126 50 -138 70 -130" stroke="' + INK + '" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M-30 -86 C-34 -130 -10 -150 10 -150 M24 -92 C28 -126 50 -138 70 -130" stroke="#6f8fc4" stroke-width="10" fill="none" stroke-linecap="round"/>';
  g += '<path d="M-20 -40 Q0 20 30 60" stroke="#a8403a" stroke-width="3" fill="none"/>';
  return G(x, y, s * beat, g);
}
// شريط رسم القلب: mode 0 طبيعي، 1 رعشة، 2 خط مستقيم
function ecgBox(x, y, w, t, mode) {
  var s = card(x - w / 2, y - 70, w, 140, "#1f2a33"), d = "";
  for (var i = 0; i <= 140; i++) { var xx = x - w / 2 + 14 + (w - 28) * i / 140, tt = t - (140 - i) * 0.02, v = 0;
    if (mode === 0) { var ph = ((tt % 0.9) + 0.9) % 0.9 / 0.9; v = ph < 0.06 ? -44 * Math.sin(ph / 0.06 * Math.PI) : (ph < 0.1 ? 16 * Math.sin((ph - 0.06) / 0.04 * Math.PI) : 0); }
    else if (mode === 1) v = Math.sin(tt * 37) * 16 + Math.sin(tt * 23 + 1) * 12;
    d += (i ? "L" : "M") + f(xx) + " " + f(y + v); }
  return s + '<path d="' + d + '" stroke="' + (mode === 2 ? "#e06a5a" : "#7ee08a") + '" stroke-width="3" fill="none"/>';
}
// لوحة الكهربا وفيها قاطع التسريب. trip = 0..1 الدراع نازل
function panelBox(x, y, t, trip) {
  var s = R(-220, -260, 440, 520, "#e8e4da", 3, 14) + '<rect x="-220" y="-260" width="440" height="520" rx="14" fill="url(#hatch)"/>' + R(-190, -120, 380, 200, "#d6d0c2", 2.4, 6);
  for (var i = 0; i < 3; i++) s += R(-170 + i * 70, -100, 56, 160, "#fbf8ee", 2.4, 6) + R(-154 + i * 70, -60, 24, 40, "#3b3f46", 2, 4);
  s += R(50, -110, 130, 180, "#fbf8ee", 3, 8) + R(70, -96, 90, 26, "#dbe7fb", 1.6, 4) + T("RCD", 115, -77, 18, BLUE, 900);
  var ly = lerp(-50, 10, ease(trip)); s += R(98, -60, 34, 90, "#cfc9bc", 2, 6) + R(94, ly - 16, 42, 34, trip > 0.5 ? GREY : OLIVE, 2.4, 6);
  s += circle(150, 50, 10, "#f2c14e", false, 2) + T("T", 150, 56, 14, INK, 900);
  s += '<path d="M115 260 L115 400" stroke="' + INK + '" stroke-width="6"/>';
  return G(x, y, 1, s);
}
// السكينة (المفتاح العمومي)
function knife(x, y, s, off) { var a = lerp(-20, 160, ease(off)); return G(x, y, s, R(-90, -130, 180, 260, "#e8e4da", 3, 10) + R(-30, -90, 60, 18, GREY, 2) + R(-30, 70, 60, 18, GREY, 2) + '<g transform="rotate(' + f(a) + ' 0 80)">' + R(-12, -100, 24, 180, "#c9ccd0", 2.4, 6) + R(-40, -128, 80, 30, RED, 2.6, 10) + '</g>'); }
// موبايل بيرن
function phoneR(x, y, s, t, k, txt) { return pbub(x, y, k, G(0, 0, s, R(-70, -130, 140, 260, "#2b2d33", 3, 18) + R(-58, -108, 116, 200, "#f8f2e4", 2, 8) + circle(0, -50, 30, OLIVE, false, 2.4) + T("📞", 0, -40, 26, "#fff", 900).replace("📞", "☎") + T(txt, 0, 30, 24, INK, 900), Math.sin(t * 20) * 4)); }
// سخان غاز من قدام (لهب أزرق)
function gasHeater(x, y, s, t) {
  var g = R(-80, -150, 160, 260, "#f6f3ec", 3, 12) + '<rect x="-80" y="-150" width="160" height="260" rx="12" fill="url(#hatch)"/>' + R(-50, 0, 100, 60, "#2b2d33", 2.4, 6);
  for (var i = 0; i < 5; i++) { var h = 30 + 8 * Math.sin(t * 9 + i * 1.7); g += shape("M" + f(-36 + i * 18) + " 54 q-8 -" + f(h * 0.6) + " 0 -" + f(h) + " q8 " + f(h * 0.4) + " 0 " + f(h), "#5aa0e8", false, 1.2); }
  g += R(-30, -220, 60, 74, GREY, 2.4, 4) + circle(50, -110, 12, "#fbf8ee", false, 2) + line(-40, 110, -40, 170, INK, 6) + line(40, 110, 40, 170, INK, 6);
  return G(x, y, s, g);
}
// جزيء CO أو O2
function mol(x, y, s, kind, rot) { return G(x, y, s, kind === "CO" ? circle(-14, 0, 18, "#3b3f46", false, 2.2) + circle(16, 0, 16, "#d9483e", false, 2.2) + T("C", -14, 7, 18, "#fff", 900) + T("O", 16, 6, 16, "#fff", 900) : circle(-15, 0, 16, "#d9483e", false, 2.2) + circle(15, 0, 16, "#d9483e", false, 2.2) + T("O", -15, 6, 16, "#fff", 900) + T("O", 15, 6, 16, "#fff", 900), rot || 0); }
// كرة دم حمرا
function rbc(x, y, s, t) { return G(x, y, s, E(0, 0, 200, 130, "#d9483e", 3) + E(0, 0, 110, 66, "#b8352d", 2) + '<ellipse cx="-60" cy="-60" rx="60" ry="18" fill="#fff" opacity=".2"/>', Math.sin(t * 0.8) * 4); }

// ════════════════ المشاهد ════════════════
// 0: الراجل داخل الحمام والسخان شعال
shot(0, camMove([320, 560, 1.0], [360, 470, 1.15]), function (u, d, t) {
  var s = bath(t, { water: 0 }), k = ease(u / 1.6);
  s += bathMan(t, { mx: lerp(-160, MANX, k) });
  s += tag("شعال", 350, 96, (u - 0.6) / 0.4, RED, 26) + line(350, 122, 350, 164, RED, 3);
  s += tag("أوعى!", 470, 470, (u - 1.6) / 0.4, ORANGE, 40);
  return s;
});
// 1: السخان بعيد… الكهربا هتوصلك إزاي؟
shot(1, camMove([360, 500, 1.1], [320, 540, 1.0]), function (u, d, t) {
  var s = bath(t) + bathMan(t, { wet: 1 }), k = ease((u - 0.3) / 0.8);
  s += op(k, '<path d="M330 300 Q290 360 250 430" stroke="' + INK + '" stroke-width="4" stroke-dasharray="12 10" stroke-dashoffset="' + f(-t * 30) + '" fill="none"/>');
  s += tag("بعيد؟", 390, 420, (u - 0.6) / 0.4, BLUE, 26) + qMark(470, 640, (u - 1.6) / 0.4, t);
  return s;
});
// 2: جوه السخان: المقاومة بتسخن المية ٢٢٠ فولت
shot(2, camMove([320, 520, 1.25], [320, 540, 1.0]), function (u, d, t) {
  var g = ease((u - 0.8) / 1.0), s = heaterSec(t, { glow: g });
  s += label(360, 545, 440, 230, "المقاومة", OLIVE, ease((u - 0.7) / 0.6), 26);
  s += arrows(t, 200, 520, 200, 400, 4, ORANGE, 260) ;
  s += numBox("220 V", 320, 960, (u - 2.4) / 0.4, 28) + bolt(250, 930, 200, 980, t, ease((u - 2.6) / 0.2)) ;
  return s;
});
// 3: غلاف معدن وجواه بودرة عازلة: دايرة تكبير على قطاع المقاومة
shot(3, camMove([320, 540, 1.0], [320, 520, 1.04]), function (u, d, t) {
  var s = heaterSec(t, { glow: 0.8 }) + ring(380, 545, 34, t, ease((u - 0.2) / 0.5));
  s += inset(320, 300, 170, rodSection(t), (u - 0.6) / 0.4);
  var k1 = ease((u - 1.3) / 0.5), k2 = ease((u - 2.6) / 0.5);
  s += label(390, 230, 540, 120, "غلاف معدن", BLUE, k1, 24) + label(300, 320, 120, 120, "بودرة عازلة", OLIVE, k2, 24) + label(320, 300, 360, 520, "سلك التسخين", ORANGE, ease((u - 3.4) / 0.5), 22);
  return s;
});
// 4: مع السنين: جير بيتراكم، والغلاف بيصدّي ويشرخ
shot(4, camMove([320, 560, 1.0], [300, 560, 1.25]), function (u, d, t) {
  var sc = ease((u - 0.4) / 1.6), cr = ease((u - 2.6) / 0.5), s = heaterSec(t, { glow: 0.5, scale: sc, crack: cr });
  s += cal(150, 220, ar(2020 + Math.floor(sc * 6)), (u - 0.1) / 0.4, 0.8);
  s += label(240, 540, 160, 420, "جير", GREY, ease((u - 1.2) / 0.5), 26) + label(312, 552, 420, 430, "شرخ", RED, ease((u - 2.8) / 0.5), 26);
  return s;
});
// 5: المية بتدخل جوه، والكهربا بتتسرب في السخان كله
shot(5, camMove([300, 540, 1.3], [320, 530, 1.0]), function (u, d, t) {
  var s = heaterSec(t, { glow: 0.5, scale: 1, crack: 1, leak: ease((u - 1.6) / 2.2) });
  s += inset(150, 240, 110, G(0, 0, 0.9, rodSection(t, { crack: 1, water: ease((u - 0.2) / 0.6) })), (u - 0.1) / 0.4);
  s += tag("تسريب!", 470, 230, (u - 2.2) / 0.4, RED, 30);
  return s;
});
// 6: المية مش نقية، فيها أملاح بتوصّل
shot(6, camMove([320, 560, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var s = paper(), k = ease((u - 1.6) / 0.4);
  s += tester(170, 600, t, false, 1, "مية نقية") + crossMark(170, 380, 0.4, (u - 0.8) / 0.3);
  s += op(ease((u - 1.0) / 0.4), tester(470, 600, t, true, k, "مية البيت"));
  s += label(470, 640, 470, 860, "أملاح", OLIVE, ease((u - 2.0) / 0.5), 26);
  return s;
});
// 7: الكهربا ماشية مع المية في المواسير لحد الدش… لحد راسك
shot(7, camMove([380, 380, 1.4], [240, 500, 1.15]), function (u, d, t) {
  var p = ease((u - 0.3) / 3.2), s = bath(t) + bathMan(t, { wet: 1, shake: clamp((p - 0.62) * 4) * 0.4 });
  s += current(BODY_P.slice(0, 6), t, p, 12);
  s += tag("لحد راسك", 400, 450, (u - 3.0) / 0.4, RED, 26);
  return s;
});
// 8: حافي على أرضية مبلولة: جسمك بقى الطريق للأرض
shot(8, camMove([240, 560, 1.15], [220, 760, 1.5]), function (u, d, t) {
  var p = ease((u - 0.2) / 2.4), s = bath(t) + bathMan(t, { wet: 1, xray: clamp(p * 2), shake: 0.6 });
  s += current(BODY_P, t, 0.55 + 0.45 * p, 14);
  for (var i = 0; i < 5; i++) s += bolt(200, 900, 200 + (i - 2) * 60, 940 + hash(i) * 20, t + i, ease((u - 2.2) / 0.4), ELEC, 3);
  s += label(230, 905, 380, 990, "أرضية مبلولة", BLUE, ease((u - 0.8) / 0.5), 22) + tag("طريق للأرض", 380, 640, (u - 3.0) / 0.4, ORANGE, 26);
  return s;
});
// 9: الجلد وهو ناشف: مية ألف أوم
shot(9, camMove([320, 540, 1.0], [320, 520, 1.06]), function (u, d, t) {
  var v = counter(u, 0.6, 2.6, 0, 100000), s = paper() + palm(190, 640, 1.3, t, 0) + meter(470, 470, fmt(v), INK, t);
  s += '<path d="M420 590 C380 700 260 720 230 640" stroke="' + RED + '" stroke-width="4" fill="none"/><path d="M520 590 C500 760 200 800 160 690" stroke="' + INK + '" stroke-width="4" fill="none"/>';
  s += tag("ناشف", 190, 360, (u - 0.2) / 0.4, OLIVE, 30) + check(190, 880, (u - 2.8) / 0.4);
  return s;
});
// 10: وهو مبلول: حوالي ألف أوم بس
shot(10, camMove([320, 520, 1.06], [320, 540, 1.0]), function (u, d, t) {
  var v = counter(u, 0.5, 2.2, 100000, 1000), s = paper() + palm(190, 640, 1.3, t, 1) + meter(470, 470, fmt(v), u > 2.2 ? RED : INK, t);
  s += '<path d="M420 590 C380 700 260 720 230 640" stroke="' + RED + '" stroke-width="4" fill="none"/><path d="M520 590 C500 760 200 800 160 690" stroke="' + INK + '" stroke-width="4" fill="none"/>';
  s += tag("مبلول", 190, 360, (u - 0.1) / 0.4, BLUE, 30) + arrow(470, 700, 470, 820, RED, 6, ease((u - 0.6) / 1.4));
  return s;
});
// 11: التيار ممكن يبقى أكبر بمية مرة: ماسورة ضيقة وماسورة واسعة
shot(11, camMove([320, 560, 1.0], [320, 540, 1.06]), function (u, d, t) {
  var s = paper();
  s += R(60, 360, 520, 40, "#fbf8ee", 2.6, 20) + flow([[70, 380], [570, 380]], t, 3, ELEC, 0.3, 6) + T("ناشف", 320, 330, 26, OLIVE, 900);
  var k = ease((u - 0.8) / 0.6), H = 200 * k;
  s += op(k, R(60, 600 - H / 2, 520, H, "#fbf8ee", 2.6, 24));
  if (k > 0.2) for (var i = 0; i < 40; i++) { var px = 70 + wrap(t * 160 + hash(i) * 500, 0, 500), py = 600 + (hash(i + 3) - 0.5) * (H - 30); s += circle(px, py, 6, ELEC, false, 1.2); }
  s += T("مبلول", 320, 470, 26, BLUE, 900) + numBox("×100", 320, 860, (u - 2.0) / 0.4, 34);
  return s;
});
// 12: عشرة ميلي أمبير: العضلات تتشنج ومتعرفش تسيب
shot(12, camMove([320, 560, 1.0], [340, 540, 1.15]), function (u, d, t) {
  var k = ease((u - 0.8) / 0.4), s = '<rect x="-600" y="-600" width="1840" height="2000" fill="' + TILE + '"/>' + tap(380, 520, 1.6) + fist(250 + Math.sin(t * 50) * 4 * k, 530 + Math.cos(t * 43) * 3 * k, 1.4);
  for (var i = 0; i < 4; i++) s += bolt(310, 470 + i * 20, 200 + i * 10, 380 + i * 50, t + i, k, ELEC, 3);
  s += numBox("10 mA", 320, 820, (u - 0.3) / 0.4, 30) + tag("مش قادر يسيب", 320, 300, (u - 2.2) / 0.4, ORANGE, 28);
  return s;
});
// 13: خمسين لمية ميلي أمبير في القلب: يرتعش ويقف
shot(13, camMove([320, 520, 1.0], [320, 500, 1.08]), function (u, d, t) {
  var mode = u < 1.4 ? 0 : (u < d - 1.0 ? 1 : 2), s = paper() + heartA(320, 430, 1.4, t, mode);
  if (mode === 1) for (var i = 0; i < 3; i++) s += bolt(140 + i * 160, 260, 260 + i * 40, 400, t + i, 1, ELEC, 3);
  s += ecgBox(320, 760, 480, t, mode) + numBox("50–100 mA", 320, 920, (u - 0.6) / 0.4, 28);
  return s;
});
// 14: سلك الأرضي بيسحب الكهربا المتسربة للأرض بعيد عنك
shot(14, camMove([400, 520, 1.0], [440, 600, 1.1]), function (u, d, t) {
  var k = ease((u - 0.2) / 0.8), s = bath(t, { gnd: k }) + bathMan(t, { wet: 1 });
  s += current(GND_P, t, ease((u - 1.2) / 1.6), 10);
  s += label(600, 650, 470, 760, "الأرضي", GRN, ease((u - 0.6) / 0.5), 28) + check(90, 560, (u - 3.0) / 0.4);
  return s;
});
// 15: بيوت كتير الأرضي فيها مش متركب أو متركب غلط
shot(15, camMove([440, 600, 1.1], [400, 560, 1.0]), function (u, d, t) {
  var s = bath(t) + bathMan(t, { wet: 1 });
  s += op(1, '<path d="M560 258 L600 258 L600 560" stroke="' + INK + '" stroke-width="9" fill="none"/><path d="M560 258 L600 258 L600 560" stroke="' + GRN + '" stroke-width="5" fill="none"/>') + G(600, 560, 1, line(0, 0, 20 + 6 * Math.sin(t * 3), 30, GRN, 5));
  s += crossMark(600, 760, 0.7, (u - 0.6) / 0.3) + tag("مش متركب", 450, 680, (u - 1.2) / 0.4, RED, 24) + tag("أو غلط", 470, 860, (u - 2.0) / 0.4, ORANGE, 24);
  return s;
});
// 16: اقفل السخان قبل ما تدخل، والمية هتفضل سخنة ساعات
shot(16, camMove([560, 400, 1.6], [400, 500, 1.0]), function (u, d, t) {
  var off = u > 1.0, s = bath(t, { off: off, water: 0 });
  var hp = ease((u - 0.2) / 0.6) - ease((u - 1.3) / 0.5); if (hp > 0.01) s += G(lerp(700, 640, hp), 456, 0.8, shape("M0 0 L-60 -8 C-76 -10 -76 8 -60 8 L-14 12 Z", "#e3b58e", false, 2.4) + R(0, -20, 80, 44, "#e3b58e", 2.4, 14));
  s += op(ease((u - 1.6) / 0.4), gauge(130, 420, 0.82 + 0.02 * Math.sin(t * 2), RED, "حرارة المية")) + steam(440, 150, t, 0.8, 3, 40);
  s += tag("ساعات", 440, 80, (u - 2.6) / 0.4, ORANGE, 30);
  return s;
});
// 17: قاطع التسريب بيفصل على ٣٠ ميلي أمبير في جزء من الثانية
shot(17, camMove([320, 520, 1.0], [360, 480, 1.12]), function (u, d, t) {
  var trip = ease((u - 2.6) / 0.15), s = paper() + panelBox(320, 470, t, trip);
  if (trip < 0.5) s += current([[435, 1100], [435, 730], [435, 560]], t, ease((u - 0.8) / 1.6), 8);
  s += label(435, 420, 560, 240, "قاطع التسريب", OLIVE, ease((u - 0.4) / 0.5), 24) + numBox("30 mA", 200, 860, (u - 1.6) / 0.4, 28);
  if (u > 2.6) s += tag("جزء من الثانية", 400, 960, (u - 2.75) / 0.4, ORANGE, 26) + sparkle(435, 460, t, ease((u - 2.7) / 0.3), 5, 70);
  return s;
});
// 18: تنميل أو لسعة: اقفل السكينة واطلب كهربائي
shot(18, camMove([320, 540, 1.0], [320, 520, 1.03]), function (u, d, t) {
  var s = '<rect x="-600" y="-600" width="1840" height="2000" fill="' + TILE + '"/>', k1 = ease(u / 0.3), back = ease((u - 1.0) / 0.3);
  s += tap(260, 320, 1.1) + G(lerp(200, 140, back), lerp(400, 430, back), 0.9, shape("M0 0 L-60 -8 C-76 -10 -76 8 -60 8 L-14 12 Z", "#e3b58e", false, 2.4) + R(0, -20, 100, 44, "#e3b58e", 2.4, 14), 180);
  for (var i = 0; i < 3; i++) s += bolt(190, 380 + i * 14, 140, 340 + i * 30, t + i, k1 * (1 - back * 0.7), ELEC, 3);
  s += tag("تنميل!", 470, 250, (u - 0.4) / 0.4, RED, 26);
  s += op(ease((u - 1.6) / 0.4), knife(180, 750, 0.9, ease((u - 2.2) / 0.4)));
  s += phoneR(460, 740, 0.9, t, (u - 3.2) / 0.4, "كهربائي");
  return s;
});
// 19: سخان الغاز: أوعى يكون جوه الحمام
shot(19, camMove([320, 540, 1.0], [320, 520, 1.08]), function (u, d, t) {
  var s = '<rect x="-600" y="-600" width="1840" height="1500" fill="' + TILE + '"/>'; for (var i = -10; i < 20; i++) s += line(i * 64, -600, i * 64, BFY, TILEL, 1.6); for (var j = -10; j < 15; j++) s += line(-600, j * 64, 1240, j * 64, TILEL, 1.6);
  s += '<rect x="-600" y="' + BFY + '" width="1840" height="800" fill="' + FLOORC + '"/>' + line(-600, BFY, 1240, BFY, INK, 3);
  s += gasHeater(420, 420, 1.2, t) + G(160, 330, 1, R(-70, -90, 140, 180, "#cfe3f0", 3, 6) + line(0, -90, 0, 90, INK, 3) + line(-70, 0, 70, 0, INK, 3));
  s += label(420, 400, 470, 150, "سخان غاز", BLUE, ease((u - 0.3) / 0.5), 24) + crossMark(420, 420, 0.9, (u - 1.6) / 0.3) + tag("جوه الحمام", 320, 840, (u - 1.9) / 0.4, RED, 28);
  return s;
});
// 20: التهوية وحشة: أول أكسيد الكربون من غير لون ولا ريحة
shot(20, camMove([320, 540, 1.0], [300, 560, 1.06]), function (u, d, t) {
  var s = '<rect x="-600" y="-600" width="1840" height="1500" fill="' + TILE + '"/>'; for (var i = -10; i < 20; i++) s += line(i * 64, -600, i * 64, BFY, TILEL, 1.6); for (var j = -10; j < 15; j++) s += line(-600, j * 64, 1240, j * 64, TILEL, 1.6);
  s += '<rect x="-600" y="' + BFY + '" width="1840" height="800" fill="' + FLOORC + '"/>' + line(-600, BFY, 1240, BFY, INK, 3);
  s += gasHeater(470, 420, 1.0, t) + G(140, 330, 1, R(-70, -90, 140, 180, "#cfe3f0", 3, 6) + line(0, -90, 0, 90, INK, 3) + line(-70, 0, 70, 0, INK, 3)) + crossMark(140, 330, 0.5, (u - 0.4) / 0.3);
  var fill = ease((u - 0.8) / 3.0);
  for (var m = 0; m < 22; m++) { var r = hash(m) * fill, a = hash(m + 5) * 6.283 + t * 0.2; s += op(clamp(fill * 3 - hash(m)), mol(470 + Math.cos(a) * 320 * r, 240 + Math.sin(a) * 300 * r + Math.sin(t + m) * 10, 0.7, "CO", t * 20 + m * 30)); }
  s += bathMan(t, { mx: 190, water: 0 }) ;
  s += tag("من غير لون ولا ريحة", 320, 980, (u - 2.4) / 0.4, ORANGE, 24);
  return s;
});
// 21: CO بيمسك في الدم أقوى من الأكسجين بمتين مرة
shot(21, camMove([320, 540, 1.0], [320, 520, 1.08]), function (u, d, t) {
  var s = '<rect x="-600" y="-600" width="1840" height="2000" fill="#f3e2dc"/>' + rbc(320, 520, 1.3, t);
  var spots = [[200, 450], [440, 450], [200, 600], [440, 600]];
  spots.forEach(function (q, i) {
    var co = ease((u - 0.8 - i * 0.35) / 0.5); s += circle(q[0], q[1], 14, "#f2c14e", false, 2);
    var bx = lerp(q[0] < 320 ? -40 : 680, q[0], co), by = lerp(q[1] + (i < 2 ? -260 : 260), q[1], co);
    s += mol(bx, by, 0.9, "CO", 0);
    var op2 = wrap(t * 0.4 + i / 4, 0, 1), ox = q[0] + (q[0] < 320 ? -1 : 1) * (40 + 120 * Math.abs(Math.sin(op2 * Math.PI))), oy = q[1] + (i < 2 ? -1 : 1) * 80;
    s += op(clamp((u - 1.2) / 0.4), mol(ox, oy, 0.8, "O2", op2 * 90));
  });
  s += label(220, 340, 130, 220, "CO", INK, ease((u - 0.6) / 0.5), 26) + numBox("×200", 320, 880, (u - 2.4) / 0.4, 34);
  return s;
});
// 22: الأنود الضحية: عمود ماغنسيوم جوه السخان
shot(22, camMove([320, 540, 1.0], [310, 470, 1.25]), function (u, d, t) {
  var s = heaterSec(t, { anodeHi: ease((u - 1.4) / 0.4) });
  s += label(318, 440, 470, 230, "ماغنسيوم", BLUE, ease((u - 1.0) / 0.5), 24) + tag("الأنود الضحية", 230, 230, (u - 2.4) / 0.4, ORANGE, 26) + sparkle(310, 440, t, ease((u - 2.4) / 0.4), 5, 90);
  return s;
});
// 23: بيصدّي هو بدل السخان… ولو خلص، الدور على السخان
shot(23, camMove([310, 470, 1.25], [320, 540, 1.0]), function (u, d, t) {
  var an = 1 - ease((u - 0.2) / 2.4), s = heaterSec(t, { anode: an, flakes: 1 - ease((u - 2.6) / 0.4), rust: ease((u - 3.0) / 1.4) });
  s += tag("بيضحّي بنفسه", 460, 230, (u - 0.6) / 0.4, OLIVE, 24) + tag("الدور على السخان", 320, 960, (u - 3.4) / 0.4, RED, 26) + tag("غيّره", 160, 230, (u - 4.0) / 0.4, ORANGE, 28);
  return s;
});
// 24: «ولو وصلت لحد هنا متنساش تدوس لايك وتابعنا»: كارت الصفحة، وعلامة لايك بتنط، والإيد بتدوس «متابعة»
function likeIcon(x, y, k, t) { return pbub(x, y, k, circle(0, 0, 54, FBB, false, 3) + G(0, 4, 0.9 + 0.06 * Math.sin(t * 8), shape("M-22 -2 L-8 -2 L4 -30 C8 -40 20 -36 18 -24 L14 -8 L30 -8 C40 -8 42 2 38 8 L30 30 C28 36 22 38 16 38 L-8 38 L-8 -2 M-22 -2 L-22 38 L-10 38 L-10 -2 Z", "#fff", false, 2.4))); }
shot(24, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var tap0 = 2.3, pr = u > tap0, s = paper() + pageCard(t, pr, pop((u - 0.1) / 0.4));
  var hp = ease((u - (tap0 - 0.8)) / 0.7) - ease((u - (tap0 + 0.3)) / 0.6), hx = lerp(600, 470, hp), hy = lerp(900, 670, hp) + (u > tap0 - 0.1 && u < tap0 + 0.1 ? 8 : 0);
  if (hp > 0.01) s += G(hx, hy, 1.1, shape("M0 0 L-8 -60 C-10 -76 8 -78 10 -62 L14 -20 L18 -30 C22 -44 38 -40 36 -26 L40 -30 C46 -42 60 -36 58 -22 L62 -24 C68 -34 82 -28 80 -14 L74 40 C70 60 54 70 34 70 L12 70 C0 60 -6 40 0 0 Z", SKINB, false, 2.4), -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap0) / 0.4), 6, 170);
  s += likeIcon(130, 890, (u - 1.5) / 0.35, t);
  for (var i = 0; i < 3; i++) { var q = wrap(t * 0.7 + i / 3, 0, 1); s += op(ease((u - 1.6) / 0.3) * (1 - q), heart(130 + (i - 1) * 40, 830 - q * 120, 0.5, "#e0424b")); }
  return s;
});
