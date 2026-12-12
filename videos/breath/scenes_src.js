// ليه ريحة البُق وحشة الصبح: مشهد لكل سطر (0 لـ22)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص (320, 522).
// السطور 2–16 على رسمة واحدة: قطاع جانبي للراس والبُق (mouthSec): اللسان، السنان، سقف الحلق، الزور، غدد الريق، البكتيريا.
// السطور 0 و7 في أوضة النوم (bedroom)، والسطر 1 في الحمام (bathroom)، والسطور 17–18 في المطبخ (kitchen). السطر 22 مشهد المتابعة (pageCard).

var NIGHT = "#2d3550", WALLB = "#e9dcc2", FLOORB = "#b98a5a", WOOD = "#9a6a3e", SHEET = "#e8e0cc", BLANK = "#c9a24a", TILE = "#dfe9ec",
    FLESH = "#f3d5c0", CAV = "#9a4650", TONG = "#e07f86", TONGD = "#c4636b", GUM = "#e9a3a3", NASAL = "#ecc0b8", GLAND = "#f0c56a", SALIVA = "#7fb6dc",
    GAS = "#d9c43a", STINK = "#8fae4a", SEPIA = "#e8d6ae", SEPD = "#8a6a3e", RED = "#d9483e";
var BAC = ["#7fb069", "#9b7bb8", "#e3a04a", "#6fa3c8"];

// ══ أدوات صغيرة ═════════════════════════════════════════════════════
function stinkLines(x, y, t, k, n, len, col, dir) {   // خطوط ريحة متموجة طالعة
  var s = ""; if (k <= 0) return s; n = n || 3; len = len || 120;
  for (var i = 0; i < n; i++) { var p = wrap(t * 0.55 + i / n, 0, 1), d = ""; for (var j = 0; j <= 12; j++) { var q = j / 12; d += (j ? " L" : "M") + f(x + (dir || 1) * q * len * 0.7 + Math.sin(q * 7 - t * 5 + i * 2) * 9) + " " + f(y - q * len - p * 30 + (i - 1) * 16); } s += '<path d="' + d + '" stroke="' + (col || STINK) + '" stroke-width="5" fill="none" stroke-linecap="round" opacity="' + f(k * (1 - p * 0.7)) + '"/>'; }
  return s;
}
function brushS(x, y, s, rot, foam) {   // فرشة سنان: الراس عند 0,0 والإيد لليمين
  var g = R(0, -7, 150, 14, "#4fb0c6", 2.2, 7) + R(-46, -12, 50, 16, BONE, 2, 4);
  for (var i = 0; i < 7; i++) g += R(-42 + i * 6.5, -28, 4, 16, i % 2 ? "#fff" : "#9fd3e6", 0.8, 1);
  if (foam) for (var j = 0; j < 5; j++) g += circle(-40 + j * 9, -30 - (j % 2) * 6, 6, "#fff", false, 1.2);
  return G(x, y, s, g, rot || 0);
}
function scraperS(x, y, s, rot) {   // مكشطة لسان على شكل U
  return G(x, y, s, '<path d="M0 -40 C-30 -40 -30 40 0 40" stroke="' + INK + '" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M0 -40 C-30 -40 -30 40 0 40" stroke="#3fae9a" stroke-width="8" fill="none" stroke-linecap="round"/>' + R(0, -46, 150, 12, "#3fae9a", 2, 6) + R(0, 34, 150, 12, "#3fae9a", 2, 6), rot || 0);
}
function glassW(x, y, s, lvl) { var h = 110 * clamp(lvl); return G(x, y, s, R(-34, -110 + (110 - h), 68, h, SALIVA, 0, 4) + '<path d="M-38 -116 L-32 0 L32 0 L38 -116" stroke="' + INK + '" stroke-width="2.6" fill="#fff" fill-opacity=".35"/>'); }
function moon(x, y, r, col) { return G(x, y, 1, '<path d="M' + f(r * 0.3) + ' ' + f(-r) + ' A' + f(r) + ' ' + f(r) + ' 0 1 0 ' + f(r * 0.9) + ' ' + f(r * 0.5) + ' A' + f(r * 0.8) + ' ' + f(r * 0.8) + ' 0 0 1 ' + f(r * 0.3) + ' ' + f(-r) + ' Z" fill="' + (col || "#f3e7b5") + '" stroke="' + INK + '" stroke-width="2.2"/>'); }
function bacterium(x, y, s, col, t, i) {
  var w = Math.sin(t * 5 + i * 1.7) * 12, kind = i % 3, g;
  if (kind === 0) g = '<rect x="-14" y="-6" width="28" height="12" rx="6" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + circle(-4, 0, 1.8, INK, false, 0) + circle(5, 0, 1.8, INK, false, 0);
  else if (kind === 1) g = circle(0, 0, 8, col, false, 1.6) + circle(9, 4, 6, col, false, 1.4);
  else g = '<path d="M-14 0 q7 -9 14 0 q7 9 14 0" stroke="' + INK + '" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M-14 0 q7 -9 14 0 q7 9 14 0" stroke="' + col + '" stroke-width="4" fill="none" stroke-linecap="round"/>';
  return G(x, y, s, g, w + i * 40);
}
function gasBub(x, y, r, txt, k) { return pbub(x, y, k, circle(0, 0, r, GAS, false, 2.2) + '<circle cx="' + f(-r * 0.35) + '" cy="' + f(-r * 0.35) + '" r="' + f(r * 0.22) + '" fill="#fff" opacity=".7"/>' + (txt ? T(txt, 0, r * 0.32, r * 0.9, INK, 900) : "")); }
function eggBad(x, y, s, t) { var w = Math.sin(t * 3) * 4; return G(x, y, s, shape("M-40 10 C-40 -40 -16 -70 0 -70 C16 -70 40 -40 40 10 C40 40 20 56 0 56 C-20 56 -40 40 -40 10 Z", "#e9dfc8", true, 2.6) + '<path d="M-38 -4 L-22 -16 L-8 0 L6 -18 L20 -2 L38 -12" stroke="' + INK + '" stroke-width="2.6" fill="none"/>' + E(0, 30, 22, 12, "#b9b23a", 2) + stinkLines(-10, -70, t, 1, 3, 90), w); }
function cabbage(x, y, s, t) { var g = ""; for (var i = 0; i < 6; i++) { var a = i / 6 * 6.283; g += E(Math.cos(a) * 26, Math.sin(a) * 22, 34, 28, i % 2 ? "#8fae5a" : "#a3c06a", 2.2); } g += circle(0, 0, 30, "#b9cf7e", false, 2.2) + '<path d="M0 -26 C-6 -6 -6 10 0 26 M-24 -6 C-8 0 8 0 24 -6" stroke="' + INK + '" stroke-width="1.6" fill="none"/>' + circle(18, 16, 7, "#7a6a3a", false, 1.4) + circle(-20, -18, 5, "#7a6a3a", false, 1.2); return G(x, y, s, g + stinkLines(-10, -60, t, 1, 3, 90)); }
function bookS(x, y, s, open, hi) {   // قاموس قديم بيتفتح
  var g = "", k = ease(open);
  g += shape("M0 10 L-" + f(220 * k + 10) + " 0 L-" + f(220 * k + 10) + " -300 L0 -290 Z", "#f4ecd6", false, 2.6) + shape("M0 10 L230 0 L230 -300 L0 -290 Z", "#f4ecd6", false, 2.6);
  if (k < 0.98) g += shape("M0 10 L" + f(lerp(230, -220, k)) + " 0 L" + f(lerp(230, -220, k)) + " -300 L0 -290 Z", "#7a4a2a", true, 2.6);
  if (k > 0.5) { var o2 = (k - 0.5) * 2; for (var i = 0; i < 8; i++) g += op(o2, line(-200, -260 + i * 30, -30, -258 + i * 30, GREY, 3)); for (var j = 0; j < 8; j++) if (j !== 3) g += op(o2, line(30, -258 + j * 30, 200, -260 + j * 30, GREY, 3)); if (hi) g += op(o2 * hi, R(24, -178, 186, 36, "#f6e27a", 0, 4)) + op(o2, '<text x="117" y="-151" text-anchor="middle" style="font:800 26px Noto Sans;fill:' + INK + '">halitosis</text>'); }
  return G(x, y, s, g);
}
function bottleS(x, y, s, t, label) {   // إزازة غسول
  return G(x, y, s, R(-14, -150, 28, 26, "#f4efe0", 2.4, 4) + R(-20, -128, 40, 16, "#d6c9a8", 2, 3) + shape("M-20 -112 C-50 -100 -52 -80 -52 -60 L-52 70 C-52 84 -42 90 -30 90 L30 90 C42 90 52 84 52 70 L52 -60 C52 -80 50 -100 20 -112 Z", "#c98a3a", true, 2.6) + R(-40, -30, 80, 70, "#f8f2e4", 2, 4) + T(label || "", 0, 12, 18, INK, 900) + '<path d="M-38 -70 L-38 50" stroke="#fff" stroke-width="5" opacity=".5" stroke-linecap="round"/>');
}

// ══ قطاع الراس والبُق من الجنب (الوش لليمين) ══════════════════════════
// o: {bact (0..1 كترة البكتيريا)، teethB (بكتيريا على السنان)، saliva (0..1 الريق نازل من الغدد)، wash (موجة ريق)، dry، night،
//     open (البُق مفتوح)، snore، gas (0..1)، gasTxt، crumbs، eat، brush (مكان الفرشة 0..1)، brushK، scrape (0..1)، glands (توهج)، backGlow}
var MDEFS = '<defs>' +
  '<radialGradient id="skinG" cx=".62" cy=".38" r=".75"><stop offset="0" stop-color="#fbe3d2"/><stop offset=".55" stop-color="#f1cdb6"/><stop offset="1" stop-color="#d9a68a"/></radialGradient>' +
  '<radialGradient id="brainG" cx=".45" cy=".35" r=".7"><stop offset="0" stop-color="#fbe0de"/><stop offset=".6" stop-color="#efbcbc"/><stop offset="1" stop-color="#cf8f92"/></radialGradient>' +
  '<linearGradient id="tongG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3a3a8"/><stop offset=".45" stop-color="#e07f86"/><stop offset="1" stop-color="#b8535c"/></linearGradient>' +
  '<linearGradient id="cavG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5e2129"/><stop offset=".6" stop-color="#8e3b45"/><stop offset="1" stop-color="#a84c55"/></linearGradient>' +
  '<linearGradient id="nasG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6d3cc"/><stop offset="1" stop-color="#d99b92"/></linearGradient>' +
  '<linearGradient id="toothG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e9e3cf"/><stop offset=".45" stop-color="#ffffff"/><stop offset="1" stop-color="#ddd5bd"/></linearGradient>' +
  '<radialGradient id="glandG" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#ffe9a8"/><stop offset=".6" stop-color="#f0c56a"/><stop offset="1" stop-color="#c8963a"/></radialGradient>' +
  '<radialGradient id="hairG" cx=".6" cy=".2" r=".9"><stop offset="0" stop-color="#5a4e46"/><stop offset="1" stop-color="#1e1a17"/></radialGradient>' +
  '<filter id="softSh" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="6" stdDeviation="6" flood-color="#5a2a22" flood-opacity=".35"/></filter>' +
  '<filter id="blur6"><feGaussianBlur stdDeviation="6"/></filter>' +
  '</defs>';
var TT = [[506, 534], [470, 516], [420, 506], [372, 507], [332, 516], [306, 536], [294, 566], [297, 600]];   // سطح اللسان من الطرف للآخر
var THROAT = [[300, 600], [292, 680], [286, 800], [284, 1000]];
function tTop(p, j) { var q = along(TT, p); return [q[0], q[1] + j]; }
function mouthSec(t, o) {
  o = o || {}; var s = "", j = (o.open || 0) * 34, jt = j * 0.75, dry = o.dry || 0;
  var JT = function (P) { return P.map(function (q) { return [q[0], q[1] + (q[1] > 515 ? jt * clamp((q[1] - 505) / 60) : 0)]; }); };
  var head = "M180 1000 C175 860 120 760 100 600 C80 420 120 240 280 190 C400 160 480 220 495 330 L505 380 C540 400 572 430 562 450 C555 462 535 463 522 462 L524 494 C542 500 548 512 536 522 " +
    "C" + f(550) + " " + f(540 + j) + " " + f(546) + " " + f(560 + j) + " " + f(530) + " " + f(572 + j) + " C540 " + f(600 + j) + " 530 " + f(640 + j) + " 505 " + f(660 + j) + " C470 " + f(690 + j * 0.6) + " 430 " + f(690 + j * 0.3) + " 405 700 L400 1000 Z";
  s += MDEFS + '<path d="' + head + '" fill="url(#skinG)" stroke="' + INK + '" stroke-width="2.6"/>';
  s += clipD(head, (function () {
    var g = "";
    // الجلد من بره (حافة غامقة) وودن خفيفة وعين
    g += '<path d="' + head + '" fill="none" stroke="#c98f72" stroke-width="30" opacity=".35" filter="url(#blur6)"/>';
    g += '<ellipse cx="200" cy="420" rx="34" ry="52" fill="#e8bea3" stroke="' + INK + '" stroke-width="1.6" opacity=".55"/>';
    // المخ فوق (عضمة الجمجمة)
    g += '<path d="M150 372 C134 270 220 214 320 214 C410 216 462 266 458 336 C430 362 300 376 150 372 Z" fill="url(#brainG)" stroke="' + INK + '" stroke-width="1.8" filter="url(#softSh)"/><path d="M190 300 q30 -30 60 -4 q30 -34 64 -6 q34 -26 70 4 M180 340 q40 -20 80 2 q40 -24 90 0 q30 -14 70 0" stroke="#d9a0a0" stroke-width="3" fill="none" stroke-linecap="round"/>';
    // التجويف الأنفي والممر للزور
    g += shape("M300 400 C360 380 440 384 512 400 L540 430 C520 444 470 448 330 452 C300 452 280 446 268 440 L262 470 L262 420 C268 408 282 402 300 400 Z", "url(#nasG)", false, 2);
    g += '<path d="M330 412 C380 404 440 406 500 414 M340 432 C390 428 440 428 500 434" stroke="#d49a92" stroke-width="5" fill="none" stroke-linecap="round"/>';
    // الزور (ممر الهوا)
    g += shape("M262 430 C258 520 266 600 272 700 L272 1000 L304 1000 L306 700 C306 650 300 620 302 600 C306 560 300 520 300 500 L300 456 Z", "url(#cavG)", false, 2) + '<path d="M266 440 C262 520 270 600 276 700 L276 1000" stroke="#3e141a" stroke-width="5" fill="none" opacity=".45"/>';
    // سقف الحلق: العضم واللهاة
    var uv = o.snore ? Math.sin(t * 22) * 6 * o.snore : Math.sin(t * 2) * 1;
    g += R(330, 452, 180, 12, BONE, 2, 5);
    g += shape("M332 452 C310 456 298 470 " + f(296 + uv) + " 492 C" + f(298 + uv) + " 504 " + f(310 + uv) + " 506 " + f(314 + uv) + " 494 C318 480 326 470 336 466 Z", "#e7959b", false, 2);
    // تجويف البُق (الهوا)
    g += shape(poly(JT([[512, 466], [336, 466], [316, 500], [304, 530], [330, 520], [372, 512], [420, 510], [470, 520], [520, 528]])) + " Z", "url(#cavG)", false, 0);
    // الفك التحتاني (عضم)
    g += '<path d="' + smooth(JT([[500, 600], [470, 640], [420, 668], [370, 676]])) + '" stroke="' + BONE + '" stroke-width="9" fill="none" opacity=".8" stroke-linecap="round"/>';
    // اللسان
    var tg = smooth(JT([[506, 534], [470, 514], [420, 504], [372, 505], [330, 514], [304, 536], [292, 570], [296, 610], [318, 660], [362, 652], [430, 628], [480, 600], [508, 572], [514, 548], [506, 534]]));
    g += '<path d="' + tg + ' Z" fill="url(#tongG)" stroke="' + INK + '" stroke-width="2.2" filter="url(#softSh)"/>' + '<path d="' + smooth(JT([[488, 528], [440, 512], [390, 510], [345, 520]])) + '" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".35"/>' + '<ellipse cx="430" cy="' + f(540 + jt) + '" rx="40" ry="10" fill="#fff" opacity=".12"/>';
    if (dry > 0) g += '<path d="' + tg + ' Z" fill="#d9cdb8" opacity="' + f(0.55 * dry) + '"/>';
    g += '<path d="' + smooth(JT([[480, 540], [420, 530], [360, 532], [320, 552]])) + '" stroke="' + TONGD + '" stroke-width="2" fill="none" opacity=".6"/>';
    if (o.backGlow) g += op(o.backGlow * (0.6 + 0.4 * Math.sin(t * 5)), '<ellipse cx="318" cy="' + f(548 + jt) + '" rx="54" ry="40" fill="url(#glowO)"/>');
    // اللثة والسنان
    g += shape("M508 466 L528 464 C534 482 532 500 522 508 C514 510 508 500 508 488 Z", "url(#toothG)", false, 2);
    g += shape("M502 " + f(540 + j) + " L520 " + f(538 + j) + " C522 " + f(522 + j) + " 518 " + f(510 + j) + " 510 " + f(508 + j) + " C502 " + f(512 + j) + " 500 " + f(526 + j) + " 502 " + f(540 + j) + " Z", "url(#toothG)", false, 2);
    // غدد الريق: النكفية (قدام الودن) وتحت الفك
    var gl = o.glands || 0, gc = o.night ? "#c9a85a" : GLAND;
    var gland = function (cx, cy, n, r) { var q = ""; for (var a = 0; a < n; a++) q += circle(cx + Math.cos(a * 2.4) * r * (a % 3) * 0.45, cy + Math.sin(a * 2.4) * r * (a % 3) * 0.45, r * 0.5, o.night ? gc : "url(#glandG)", false, 1.6); return q; };
    if (gl) g += op(gl * (0.6 + 0.4 * Math.sin(t * 4)), '<circle cx="240" cy="480" r="70" fill="url(#glowO)"/><circle cx="392" cy="690" r="60" fill="url(#glowO)"/>');
    g += gland(240, 480, 8, 36) + gland(392, 690, 7, 30);
    var D1 = [[262, 470], [330, 476], [400, 482], [450, 486]], D2 = [[398, 668], [430, 640], [462, 610], [478, 592]];
    g += '<path d="' + smooth(D1) + '" stroke="' + gc + '" stroke-width="3.5" fill="none" stroke-dasharray="8 5" opacity=".8"/><path d="' + smooth(JT(D2)) + '" stroke="' + gc + '" stroke-width="6" fill="none"/>';
    var sl = o.saliva || 0;
    if (sl > 0) { var n = Math.round(2 + sl * 5); g += flow(D1, t, n, SALIVA, 0.25 + sl * 0.5, 5) + flow(JT(D2), t + 0.3, n, SALIVA, 0.25 + sl * 0.5, 5);
      for (var dd = 0; dd < n; dd++) { var p = wrap(t * 0.8 + dd / n, 0, 1); g += op(sl * (1 - p), dropS(452 + (dd % 2) * 10, 490 + p * 30, 0.32, SALIVA)) + op(sl * (1 - p), dropS(480, 594 + jt - p * 30, 0.3, SALIVA)); } }
    // موجة الريق بتعدي على اللسان وتنزل للزور
    if (o.wash) { var wp = wrap(t * 0.45, 0, 1), q = tTop(wp, jt); g += op(o.wash * Math.sin(wp * Math.PI), '<ellipse cx="' + f(q[0]) + '" cy="' + f(q[1] - 4) + '" rx="46" ry="14" fill="' + SALIVA + '" stroke="' + INK + '" stroke-width="1.6" opacity=".85"/>'); g += flow(THROAT, t, 4, SALIVA, 0.4, 5); }
    // بواقي أكل وخلايا ميتة على اللسان
    if (o.crumbs) for (var c = 0; c < 12; c++) { var cp = 0.25 + hash(c + 40) * 0.72, cq = tTop(cp, jt), sz = 1.7 * (1 - (o.eat || 0) * (0.5 + 0.5 * hash(c))) * o.crumbs; if (sz > 0.05) g += c % 2 ? G(cq[0], cq[1] - 6, sz, '<path d="M-8 2 L-4 -7 L6 -6 L9 3 L1 7 Z" fill="#e6d3a2" stroke="' + INK + '" stroke-width="1.4"/>') : G(cq[0], cq[1] - 5, sz, E(0, 0, 9, 5, "#f2e9ea", 1.4) + circle(1, 0, 2, "#b9a0a4", false, 0)); }
    // البكتيريا: أغلبها على ورا اللسان
    var nb_ = Math.round((o.bact || 0) * 30), scr = o.scrape || 0;
    for (var b = 0; b < nb_; b++) {
      var bp = 1 - Math.pow(hash(b + 7), 1.8) * 0.85, bq = tTop(bp, jt), jig = Math.sin(t * 3 + b) * 2;
      if (o.eat) { var tc = tTop(0.25 + hash((b % 12) + 40) * 0.72, jt); bq = [lerp(bq[0], tc[0] + 10, o.eat * 0.6), lerp(bq[1], tc[1], o.eat * 0.6)]; }
      var gone = scr > 0 ? clamp((bp - (1 - scr * 1.05)) * 8) : 0;
      if (gone < 1) g += op(1 - gone, bacterium(bq[0] + jig, bq[1] - 8 - hash(b + 3) * 10, 1.0 + hash(b) * 0.35, BAC[b % 4], t, b));
    }
    var nt = Math.round((o.teethB || 0) * 6), br = o.brushK || 0;
    for (var e = 0; e < nt; e++) g += op(1 - br, bacterium(e > 2 ? 506 : 516, e > 2 ? 520 + j + (e - 3) * 8 : 478 + e * 9, 0.85, BAC[e % 4], t, e + 50));
    // غازات الكبريت طالعة من ورا اللسان لبره البُق
    if (o.gas) { var GP = [[320, 528 + jt], [390, 492], [470, 494], [540, 500 + j * 0.5], [640, 470]]; for (var h = 0; h < 7; h++) { var hp = wrap(t * 0.28 + h / 7, 0, 1), hq = along(GP, hp); g += gasBub(hq[0] + Math.sin(t * 3 + h) * 6, hq[1], 9 + 5 * hash(h), o.gasTxt ? "S" : "", o.gas * Math.min(1, (1 - hp) * 5)); } }
    // ليل
    if (o.night) g += '<rect x="0" y="0" width="700" height="1100" fill="#1f2a55" opacity="' + f(0.28 * o.night) + '"/>';
    return g;
  })());
  s += '<path d="' + head + '" fill="none" stroke="' + INK + '" stroke-width="3"/>';
  // عين مقفولة أو مفتوحة وحاجب على الوش
  s += o.night ? '<path d="M446 330 q14 8 28 0" stroke="' + INK + '" stroke-width="3" fill="none" stroke-linecap="round"/>' : circle(462, 330, 5, INK, false, 0);
  s += '<path d="M440 308 q20 -10 40 -2" stroke="' + HAIRC + '" stroke-width="5" fill="none" stroke-linecap="round"/>';
  s += '<path d="M150 260 C190 180 300 150 400 180 C440 194 470 220 482 250 C430 230 360 226 300 236 C230 246 180 270 150 300 Z" fill="url(#hairG)" stroke="' + INK + '" stroke-width="2"/>';
  // هوا داخل وطالع من البُق المفتوح
  if (o.open) s += op(o.open, arrows(t, 640, 520 + j * 0.5, 540, 515 + j * 0.5, 3, "#9fc3dc", 14));
  if (o.snore) s += op(o.snore, T("خخخ", 600, 440 + Math.sin(t * 9) * 4, 34, BLUE, 900));
  // الفرشة على السنان
  if (o.brushK) { var bx = 520 + Math.sin(t * 10) * 8; s += op(o.brushK, brushS(bx, 498 + j * 0.5, 0.9, 0, true)); }
  // المكشطة على اللسان من ورا لقدام
  if (o.scrapeK) { var sq = tTop(clamp(1 - (o.scrape || 0)), jt); s += op(o.scrapeK, scraperS(sq[0] + 10, sq[1] - 18, 0.55, -8)); }
  if (o.night) s += moon(560, 250, 34);
  return s;
}

// ══ أوضة النوم (السرير من الجنب: المخدة شمال، الأرض y = 790) ══════════════
function sleeper(t, o) {
  o = o || {}; var b = Math.sin(t * 1.6) * 2.5, g = "", P = lerpPose(POSE.LIE, POSE.LIE, 0); P.hd = -8;
  g += person(330, 612, 2.3, P, { eyes: 0, mouth: o.open ? 1 : 0 });
  g += shape("M300 640 C300 596 360 " + f(588 - b) + " 420 " + f(592 - b) + " C480 " + f(588 - b) + " 540 598 575 610 L585 625 L585 650 L300 650 Z", BLANK, true, 2.4);
  var hd = jw(330, 612, 2.3, P, "C"), zz = wrap(t * 0.5, 0, 1); g += op(1 - zz, T(o.snore ? "خخخ" : "z", hd[0] - 20 - zz * 30, hd[1] - 40 - zz * 70, 22 + zz * 16, o.day ? BLUE : BONE, 900));
  return g;
}
function bedroom(t, o) {
  o = o || {}; var day = o.day, s = "";
  s += '<rect x="-400" y="-300" width="1500" height="1090" fill="' + (day ? WALLB : NIGHT) + '"/>' + (day ? '<rect x="-400" y="-300" width="1500" height="1090" fill="url(#grid)" opacity=".4"/>' : '<rect x="-400" y="-300" width="1500" height="1090" fill="url(#hatchW)" opacity=".5"/>');
  s += R(380, 250, 180, 200, day ? "#cfe6f2" : "#1b2238", 3, 6) + (day ? sunS(470, 330, 30, t) : moon(500, 300, 22));
  if (!day) for (var i = 0; i < 6; i++) s += circle(400 + hash(i) * 140, 270 + hash(i + 9) * 160, 1.6 + Math.sin(t * 3 + i) * 0.8, "#fff", false, 0);
  s += line(470, 250, 470, 450, INK, 3) + line(380, 350, 560, 350, INK, 3) + R(372, 446, 196, 12, WOODL(), 2, 3);
  s += '<rect x="-400" y="790" width="1500" height="500" fill="' + FLOORB + '"/><rect x="-400" y="790" width="1500" height="500" fill="url(#hatch)"/>' + line(-400, 790, 1100, 790, INK, 3);
  s += R(20, 520, 34, 270, WOOD, 2.6, 6) + R(586, 600, 24, 190, WOOD, 2.6, 6) + R(40, 700, 560, 22, WOOD, 2.4, 4) + R(60, 722, 14, 68, WOOD, 2, 2) + R(570, 722, 14, 68, WOOD, 2, 2);
  s += R(50, 640, 540, 62, SHEET, 2.4, 10) + shape("M50 690 L590 690 L590 744 C520 752 450 740 380 750 C300 758 220 742 150 752 C110 756 70 748 50 744 Z", SHEET, true, 2);
  s += E(130, 628, 88, 22, "#f8f4ea", 2.4);
  if (o.sleep) s += sleeper(t, o);
  return s;
}
// ══ الحمام: حوض ومراية (الأرض y = 900) ══════════════════════════════
function bathroom(t, o) {
  o = o || {}; var s = '<rect x="-400" y="-300" width="1500" height="1300" fill="' + TILE + '"/>';
  for (var y = 0; y < 13; y++) s += line(-400, -300 + y * 90, 1100, -300 + y * 90, "#b9c9ce", 1.6);
  for (var x = 0; x < 18; x++) s += line(-400 + x * 90, -300, -400 + x * 90, 1000, "#b9c9ce", 1.6);
  s += '<rect x="-400" y="900" width="1500" height="400" fill="#9fb3b8"/><rect x="-400" y="900" width="1500" height="400" fill="url(#hatch)"/>' + line(-400, 900, 1100, 900, INK, 3);
  s += R(330, 250, 250, 300, "#cfe6f2", 3, 10) + '<path d="M360 290 L410 260 M370 340 L450 280" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".7"/>';
  s += R(320, 600, 280, 60, "#f8f8f4", 2.6, 14) + R(440, 660, 40, 240, "#f0f0ea", 2.4, 6) + R(450, 560, 14, 40, STEEL(), 2, 3) + R(450, 560, 50, 12, STEEL(), 2, 3);
  s += glassW(560, 598, 0.5, 0.2) + brushS(560, 548, 0.5, -80);
  if (o.night) s += '<rect x="-400" y="-300" width="1500" height="1300" fill="#1f2a55" opacity=".18"/>';
  return s;
}
function STEEL() { return "#c9c4b8"; }
// ══ المطبخ الصبح ══════════════════════════════════════════════════
function kitchen(t, o) {
  o = o || {}; var s = '<rect x="-400" y="-300" width="1500" height="1300" fill="#efe2c4"/><rect x="-400" y="-300" width="1500" height="1300" fill="url(#grid)" opacity=".4"/>';
  s += R(360, 230, 200, 200, "#cfe6f2", 3, 6) + sunS(500, 300, 28, t) + line(460, 230, 460, 430, INK, 3) + line(360, 330, 560, 330, INK, 3);
  s += '<rect x="-400" y="900" width="1500" height="400" fill="' + FLOORB + '"/><rect x="-400" y="900" width="1500" height="400" fill="url(#hatch)"/>' + line(-400, 900, 1100, 900, INK, 3);
  s += R(330, 640, 330, 22, "#c9a77a", 2.6, 4) + R(350, 662, 290, 238, "#e3d3b0", 2.4, 4) + line(495, 670, 495, 890, INK, 2) + circle(480, 760, 5, INK, false, 0) + circle(510, 760, 5, INK, false, 0);
  s += G(600, 640, 1, E(0, -10, 44, 12, BONE, 2.2) + shape("M-30 -16 C-30 -40 30 -40 30 -16 Z", "#e4b36a", true, 2));   // طبق عيش
  return s;
}

// ══ زيزو (شكل فيديو الإغماء) في المشاهد ══
var ZS2 = 2.55;
function zStandY(floor, s) { return floor - (LEN.th + LEN.sh + 4) * s; }
// وضع الإيد عند البُق: uaA و faA بالدرجات
function poseHand(ua, fa, hd, base) { var P = lerpPose(base || POSE.STAND, base || POSE.STAND, 0); P.ua1 = ua; P.fa1 = fa; P.hd = hd || 0; return P; }
// نقطة في الراس (لوكال الراس: الوش ناحية +x) لمكانها في العالم
function headPt(x, y, s, P, lx, ly) { var c = jw(x, y, s, P, "C"), a = (P.tr + 90 + P.hd) * Math.PI / 180; return [c[0] + (lx * Math.cos(a) - ly * Math.sin(a)) * s, c[1] + (lx * Math.sin(a) + ly * Math.cos(a)) * s]; }
// الدراع القريب يوصل لنقطة في العالم (الكوع لتحت)
function ik(x, y, s, P, tg) {
  var S = jw(x, y, s, P, "S"), a = LEN.ua * s, b = LEN.fa * s, dx = tg[0] - S[0], dy = tg[1] - S[1], d = Math.min(a + b - 0.5, Math.max(1, Math.hypot(dx, dy)));
  var base = Math.atan2(dy, dx), cA = Math.acos(clamp((a * a + d * d - b * b) / (2 * a * d), -1, 1)), u1 = base + cA, u2 = base - cA;
  var e1 = [S[0] + Math.cos(u1) * a, S[1] + Math.sin(u1) * a], e2 = [S[0] + Math.cos(u2) * a, S[1] + Math.sin(u2) * a], E = e1[1] > e2[1] ? e1 : e2, ua = e1[1] > e2[1] ? u1 : u2;
  var W = [S[0] + Math.cos(base) * d, S[1] + Math.sin(base) * d], fa = Math.atan2(W[1] - E[1], W[0] - E[0]);
  var Q = lerpPose(P, P, 0); Q.ua1 = ua * 180 / Math.PI; Q.fa1 = fa * 180 / Math.PI; return Q;
}
function zMouth(x, y, s, P) { return headPt(x, y, s, P, 12.5, 7); }
function zNose(x, y, s, P) { return headPt(x, y, s, P, 15.5, 2.5); }
// كف مفرود قدام البُق
function palmR(x, y, s, rot) { return G(x, y, s, '<path d="M-2 10 C-6 4 -6 -8 -2 -14 C0 -18 4 -17 4 -13 L5 -16 C6 -20 10 -19 10 -15 L10 -13 C11 -17 15 -16 15 -12 L14 -2 C16 -6 20 -4 18 0 L13 9 C10 13 3 14 -2 10 Z" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="1.6" stroke-linejoin="round"/>', rot || 0); }
// فرشة ماسكها في الإيد: من نقطة الراس (hx, hy) للإيد (wx, wy) وبتطلع بعدها
function brushLine(hx, hy, wx, wy, s, foam) {
  var a = Math.atan2(wy - hy, wx - hx) * 180 / Math.PI, L = Math.hypot(wx - hx, wy - hy) / s;
  var g = R(0, -2.6, L + 9, 5.2, "#4fb0c6", 1.4, 2.6) + R(-3, -4, 12, 6, BONE, 1.2, 2) + '<path d="M-2 -4 V-9 M1 -4 V-9 M4 -4 V-9 M7 -4 V-9" stroke="#9fd3e6" stroke-width="2"/>';
  if (foam) for (var j = 0; j < 4; j++) g += circle(-2 + j * 3, -10 - (j % 2) * 2, 2.4, "#fff", false, 0.8);
  return G(hx, hy, s, g, a);
}

// ══ المشاهد ═════════════════════════════════════════════════════════
var ZX = 250, ZY = 900, ZS = 0.95;   // مكان زيزو الواقف
function mouthAt(x, y, s) { return [x + 30 * s, y - 484 * s]; }
function noseAt(x, y, s) { return [x + 44 * s, y - 503 * s]; }

// 0: الصبح: زيزو نايم على السرير، بيصحى ويقعد ويقف، وينفخ في كفه ويشم ريحة بُقه
shot(0, camMove([300, 600, 1.05], [300, 520, 1.2]), function (u, d, t) {
  var k1 = ease((u - 0.5) / 0.6), k2 = ease((u - 1.2) / 0.7), k3 = ease((u - 2.0) / 0.4);
  var SIT2 = lerpPose(POSE.SIT, POSE.SIT, 0); SIT2.tr = -86; SIT2.th1 = 10; SIT2.th2 = 6; SIT2.sh1 = 80; SIT2.sh2 = 84; SIT2.ua1 = 100; SIT2.fa1 = 70; SIT2.ua2 = 90; SIT2.fa2 = 70;
  var P = k2 > 0 ? lerpPose(SIT2, POSE.STAND, k2) : lerpPose(POSE.LIE, SIT2, k1);
  var sc = lerp(2.3, ZS2, k2), x = lerp(k1 > 0 ? 300 : 330, 250, k2), y = lerp(lerp(612, 600, k1), zStandY(790, ZS2), k2);
  var m = zMouth(x, y, sc, P), nz = zNose(x, y, sc, P);
  if (k3 > 0) P = ik(x, y, sc, P, [lerp(jw(x, y, sc, P, "W1")[0], m[0] + 30, k3), lerp(jw(x, y, sc, P, "W1")[1], m[1] + 30, k3)]);
  var b = Math.sin(t * 1.6) * 2.5, s = bedroom(t, { day: 1 }) + person(x, y, sc, P, { eyes: u < 0.7 ? 0 : 1, mouth: (u > 2.2 && u < 2.7) ? 1 : 0 });
  // البطانية بتتشال لما يقوم
  s += op(1 - ease((u - 0.5) / 0.5), shape("M300 640 C300 596 360 " + f(588 - b) + " 420 " + f(592 - b) + " C480 " + f(588 - b) + " 530 590 560 560 C578 548 594 566 592 600 L592 650 L300 650 Z", BLANK, true, 2.4));
  if (u < 0.7) { var zz = wrap(t * 0.5, 0, 1); s += op(1 - zz, T("z", 150 - zz * 30, 560 - zz * 70, 22 + zz * 16, BLUE, 900)); }
  if (k3 > 0) {
    s += op(k3, palmR(m[0] + 26, m[1] + 6, sc * 0.9, -20));
    var k4 = ease((u - 2.4) / 0.5);
    s += op(k4, '<path d="M' + f(m[0] + 8) + ' ' + f(m[1]) + ' C' + f(m[0] + 120) + ' ' + f(m[1] + 10) + ' ' + f(nz[0] + 110) + ' ' + f(nz[1] - 110) + ' ' + f(nz[0] + 4) + ' ' + f(nz[1]) + '" stroke="' + STINK + '" stroke-width="5" fill="none" stroke-dasharray="10 8" stroke-dashoffset="' + f(-t * 40) + '"/>');
    s += stinkLines(m[0] + 60, m[1] - 30, t, k4, 3, 90);
  }
  s += tag("الصبح", 470, 230, (u - 0.2) / 0.5, ORANGE, 30);
  s += pbub(470, 640, (u - 3.0) / 0.4, card(-110, -70, 220, 140) + brushS(-30, -10, 0.7, -20) + moon(60, -10, 22) + T("غسلتها بالليل!", 0, 52, 20, OLIVE, 900));
  return s;
});
// 1: فلاش باك: ماسك الفرشة صح وبيغسل سنانه بالليل… والريحة جاية منين؟
shot(1, camMove([340, 520, 1.15], [330, 470, 1.4]), function (u, d, t) {
  var x = 250, y = zStandY(900, ZS2), w = Math.sin(t * 11) * 6, P0 = poseHand(52, -82, -4), m = headPt(x, y, ZS2, P0, 9, 7);
  var P = ik(x, y, ZS2, P0, [m[0] + 70 + w, m[1] + 14]), W = jw(x, y, ZS2, P, "W1");
  var s = bathroom(t, { night: 1 }) + person(x, y, ZS2, P, { mouth: 1 });
  s += brushLine(m[0] + w * 0.5, m[1], W[0] + 3, W[1] - 1, ZS2 * 0.75, true) + G(W[0], W[1], ZS2, '<path d="M-3 -5 C3 -7 9 -6 10 -2 C11 2 8 5 2 5 C-2 5 -4 2 -3 -5 Z" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="1.3"/><path d="M1 -5 C1 -9 5 -10 6 -6" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="1.2"/>', 8);
  for (var i = 0; i < 5; i++) { var p = wrap(t * 0.7 + i / 5, 0, 1); s += op(1 - p, circle(m[0] + 16 + p * 40, m[1] - p * 50, 4 + p * 5, "#fff", false, 1.2)); }
  s += check(470, 330, (u - 0.4) / 0.4) + qMark(470, 640, (u - 1.2) / 0.4, t);
  return s;
});
// 2: قطاع البُق: أكتر من ٧٠٠ نوع بكتيريا
shot(2, camMove([330, 560, 0.95], [360, 540, 1.05]), function (u, d, t) {
  var n = counter(u, 0.6, 2.4, 0, 700);
  return paper() + mouthSec(t, { bact: ease((u - 0.3) / 1.8), teethB: ease((u - 0.8) / 1) }) + label(320, 540, 250, 290, "بكتيريا", OLIVE, ease((u - 0.9) / 0.6)) + nb(ar(n) + " نوع", 520, 860, (u - 0.6) / 0.4, 22);
});
// 3: الريق بيغسلهم ويطردهم
shot(3, camMove([380, 540, 1.1], [360, 560, 1.15]), function (u, d, t) {
  return paper() + mouthSec(t, { bact: 0.35, teethB: 0.5, saliva: 1, wash: ease((u - 0.3) / 0.5) }) + label(420, 508, 560, 300, "الريق", BLUE, ease((u - 0.5) / 0.6)) + op(ease((u - 1.2) / 0.6), arrow(330, 700, 300, 880, SALIVA, 6, ease((u - 1.2) / 0.6)));
});
// 4: الغدد بتعمل لتر ونص في اليوم
shot(4, camMove([330, 600, 1.0], [330, 600, 1.04]), function (u, d, t) {
  var lv = ease((u - 0.4) / 1.6);
  return paper() + mouthSec(t, { bact: 0.35, saliva: 1, glands: 1 }) + label(240, 480, 120, 300, "غدد الريق", ORANGE, ease((u - 0.2) / 0.5)) + label(392, 690, 250, 900, "", ORANGE, ease((u - 0.4) / 0.5)) +
    G(540, 960, 1, R(-40, -170, 80, 170 * lv, SALIVA, 0, 6).replace('y="-170"', 'y="' + f(-170 * lv) + '"') + R(-44, -176, 88, 180, "none", 2.6, 10).replace('fill="none"', 'fill="#fff" fill-opacity=".25"') + R(-14, -196, 28, 22, BONE, 2.2, 4)) + nb("١٫٥ لتر", 540, 740, (u - 1.2) / 0.4, 18);
});
// 5: بالليل: الغدد بتهدى
shot(5, camMove([330, 580, 1.0], [320, 590, 1.06]), function (u, d, t) {
  var nk = ease((u - 0.2) / 1.0);
  return paper() + mouthSec(t, { bact: 0.35, saliva: lerp(1, 0.25, ease((u - 1.0) / 1.4)), night: nk, glands: lerp(1, 0.2, nk) }) + tag("بتهدى…", 150, 880, (u - 1.4) / 0.5, BLUE, 28);
});
// 6: الريق بيكاد يوقف: مؤشر بينزل لتحت
shot(6, camMove([330, 580, 1.0], [330, 580, 1.04]), function (u, d, t) {
  var v = lerp(0.9, 0.06, ease((u - 0.3) / 1.8));
  return paper() + mouthSec(t, { bact: 0.4, saliva: v * 0.3, night: 1 }) + G(560, 980, 1, R(-30, -260, 60, 260, "#fff", 2.6, 10) + R(-30, -260 * v, 60, 260 * v, SALIVA, 2.6, 10) + T("الريق", 0, 36, 24, BLUE, 900)) + nb("≈ صفر", 560, 660, (u - 2.0) / 0.4, 18);
});
// 7: نايم وبُقه مفتوح وبيشخر → البُق بينشف
shot(7, camMove([240, 580, 1.35], [230, 570, 1.5]), function (u, d, t) {
  var s = bedroom(t, { sleep: 1, open: ease((u - 0.2) / 0.4), snore: 1 });
  s += stinkLines(118, 600, t, 0, 1);
  s += pbub(300, 420, (u - 1.4) / 0.5, card(-140, -120, 280, 240) + T("بُق ناشف", 0, -70, 26, ORANGE, 900) + E(0, 10, 70, 40, "#d9cdb8", 2.4) + '<path d="M-40 4 l14 10 l10 -12 l12 12 l14 -8" stroke="#a8946e" stroke-width="3" fill="none"/>' + heatWaves(0, -26, 100, t, 1, 3, "#c9a15a"));
  return s;
});
// 8: البكتيريا بتكتر: ناشف ومن غير هوا
shot(8, camMove([360, 560, 1.05], [330, 560, 1.2]), function (u, d, t) {
  return paper() + mouthSec(t, { bact: lerp(0.4, 1, ease((u - 0.2) / 2.2)), dry: 0.8, night: 0.6 }) + tag("ناشف", 470, 300, (u - 1.6) / 0.4, ORANGE, 28) +
    pbub(170, 860, (u - 2.4) / 0.4, card(-80, -50, 160, 100) + T("O₂", 0, 12, 40, BLUE, 900) + line(-50, 30, 50, -30, RED, 7));
});
// 9: بتاكل الخلايا الميتة وبواقي الأكل اللي على اللسان
shot(9, camMove([380, 560, 1.5], [360, 556, 1.7]), function (u, d, t) {
  return paper() + mouthSec(t, { bact: 0.8, dry: 0.6, crumbs: 1, eat: ease((u - 0.8) / 2.0) }) + label(440, 500, 430, 745, "بواقي أكل", OLIVE, ease((u - 0.5) / 0.6), 20) + label(372, 497, 360, 820, "خلايا ميتة", GREY, ease((u - 0.2) / 0.6), 20);
});
// 10: بتطلّع غازات فيها كبريت
shot(10, camMove([400, 540, 1.1], [420, 520, 1.15]), function (u, d, t) {
  return paper() + mouthSec(t, { bact: 0.8, dry: 0.5, gas: ease((u - 0.3) / 0.6), gasTxt: 1 }) + nb("كبريت S", 470, 330, (u - 1.4) / 0.4, 22);
});
// 11: كبريتيد الهيدروجين = البيض البايظ
shot(11, camMove([400, 540, 1.1], [400, 540, 1.13]), function (u, d, t) {
  return paper() + mouthSec(t, { bact: 0.8, dry: 0.5, gas: 1 }) + gasBub(510, 330, 62, "", (u - 0.2) / 0.4) + op(pop((u - 0.2) / 0.4), '<text x="510" y="344" text-anchor="middle" style="font:900 38px Noto Sans;fill:' + INK + '">H₂S</text>') +
    pbub(170, 860, (u - 2.0) / 0.5, card(-110, -100, 220, 200) + eggBad(0, 0, 0.9, t));
});
// 12: ميثيل ميركابتان = الكرنب المعفن
shot(12, camMove([400, 540, 1.1], [400, 540, 1.13]), function (u, d, t) {
  return paper() + mouthSec(t, { bact: 0.8, dry: 0.5, gas: 1 }) + gasBub(500, 330, 72, "", (u - 0.2) / 0.4) + op(pop((u - 0.2) / 0.4), '<text x="500" y="344" text-anchor="middle" style="font:900 32px Noto Sans;fill:' + INK + '">CH₃SH</text>') +
    pbub(170, 860, (u - 2.2) / 0.5, card(-110, -100, 220, 200) + cabbage(0, 10, 1, t));
});
// 13: مش على السنان… على ورا اللسان
shot(13, camMove([480, 520, 1.6], [330, 560, 1.5]), function (u, d, t) {
  var k = ease((u - 0.4) / 2.2);
  return paper() + mouthSec(t, { bact: 0.9, backGlow: ease((u - 2.6) / 0.5) }) + check(600, 560, (u - 0.5) / 0.4, 0.6) + op(ease((u - 0.6) / 0.3), T("سنانك", 600, 630, 24, OLIVE, 900)) + op(ease((u - 2.6) / 0.5), ring(318, 548, 66, t, 1)) + label(318, 560, 200, 760, "ورا لسانك", ORANGE, ease((u - 3.0) / 0.6));
});
// 14: نتوءات زي السجادة والبكتيريا مستخبية بينها
shot(14, camMove([340, 600, 1.0], [340, 620, 1.05]), function (u, d, t) {
  var inner = '<rect x="-200" y="-200" width="400" height="400" fill="' + CAV + '"/>' + shape("M-200 40 L200 40 L200 200 L-200 200 Z", TONG, false, 2), bumps = "";
  for (var i = 0; i < 9; i++) { var x = -170 + i * 42, h = 60 + 20 * hash(i), w = Math.sin(t * 2 + i) * 4; bumps += shape("M" + f(x - 14) + " 42 C" + f(x - 16) + " " + f(40 - h * 0.6) + " " + f(x - 8 + w) + " " + f(40 - h) + " " + f(x + w) + " " + f(40 - h) + " C" + f(x + 8 + w) + " " + f(40 - h) + " " + f(x + 16) + " " + f(40 - h * 0.6) + " " + f(x + 14) + " 42 Z", TONG, false, 2); }
  for (var b = 0; b < 10; b++) bumps += bacterium(-150 + b * 37 + 4, 28 - hash(b) * 22, 0.8, BAC[b % 4], t, b);
  return paper() + mouthSec(t, { bact: 0.9 }) + line(318, 548, 330, 760, INK, 1.6, ' stroke-dasharray="6 5"') + inset(330, 820, 190, G(0, 0, 0.9, inner + bumps), (u - 0.3) / 0.5) + tag("زي السجادة", 470, 300, (u - 1.6) / 0.5, OLIVE, 26);
});
// 15: الفرشة بتعدي على السنان وتسيب اللسان
shot(15, camMove([440, 540, 1.3], [420, 540, 1.35]), function (u, d, t) {
  var bk = ease((u - 0.2) / 0.4);
  return paper() + mouthSec(t, { bact: 0.9, teethB: 1, brushK: Math.min(bk, 1 - ease((u - 2.6) / 0.4)) }) + op(ease((u - 1.5) / 0.4), ring(330, 548, 60, t, 1)) + tag("زي ما هو!", 300, 380, (u - 1.8) / 0.4, ORANGE, 26);
});
// 16: نضف لسانك بالفرشة أو بالمكشطة
shot(16, camMove([380, 540, 1.25], [380, 540, 1.3]), function (u, d, t) {
  var sc = ease((u - 0.5) / 2.0);
  return paper() + mouthSec(t, { bact: 0.9, scrape: sc, scrapeK: Math.min(ease((u - 0.2) / 0.3), 1 - ease((u - 2.7) / 0.3)) }) + label(300, 540, 330, 380, "مكشطة", OLIVE, ease((u - 0.5) / 0.6)) + check(520, 380, (u - 2.8) / 0.4, 0.7);
});
// 17: يشرب مية صح (الكوباية على شفايفه وراسه لورا شوية)، وبعدين ياكل: المضغ بيرجّع الريق
shot(17, camMove([330, 560, 1.2], [320, 520, 1.35]), function (u, d, t) {
  var x = 250, y = zStandY(900, ZS2), eat = u > d * 0.5, s = kitchen(t);
  if (!eat) {
    var k = ease(u / (d * 0.5)), P0 = poseHand(48, -60, lerp(-6, -20, k)), m = zMouth(x, y, ZS2, P0);
    // الكوباية: حافتها على الشفايف، وقعرها بيعلى لما يشرب
    var ang = lerp(35, -15, k) * Math.PI / 180, v = [Math.cos(ang), Math.sin(ang)], n = [-v[1], v[0]], Lg = 58, rim = [m[0] + 3, m[1] + 2];
    var pt = function (a, b) { return [rim[0] + v[0] * a + n[0] * b, rim[1] + v[1] * a + n[1] * b]; };
    var gp = poly([pt(0, -20), pt(Lg, -16), pt(Lg, 16), pt(0, 20)]) + " Z", lv = lerp(0.6, 0.25, k), wp = ang < 0.2 ? poly([pt(0, -19), pt(Lg * lv, -18), pt(Lg * lv, 18), pt(0, 19)]) : poly([pt(Lg * (1 - lv), -17), pt(Lg, -16), pt(Lg, 16), pt(Lg * (1 - lv), 17)]);
    var gl = '<path d="' + wp + ' Z" fill="' + SALIVA + '" opacity=".85"/><path d="' + gp + '" fill="#fff" fill-opacity=".35" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>' + '<path d="M' + f(pt(8, -12)[0]) + ' ' + f(pt(8, -12)[1]) + ' L' + f(pt(Lg - 8, -10)[0]) + ' ' + f(pt(Lg - 8, -10)[1]) + '" stroke="#fff" stroke-width="4" opacity=".7" stroke-linecap="round"/>';
    var hold = pt(Lg * 0.55, 22), P = ik(x, y, ZS2, P0, hold);
    s += person(x, y, ZS2, P, {}) + gl + G(hold[0], hold[1], ZS2, '<path d="M-6 -6 C0 -9 8 -8 9 -3 C10 2 6 6 0 6 C-5 6 -7 2 -6 -6 Z" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="1.3"/><path d="M-2 -7 l0 -6 M2 -8 l0 -6 M6 -7 l0 -5" stroke="' + INK + '" stroke-width="1" opacity=".5"/>', ang * 180 / Math.PI - 90);
  } else {
    var ch = Math.abs(Math.sin(t * 7)), P20 = poseHand(56, -70, 0), m2 = zMouth(x, y, ZS2, P20), P2 = ik(x, y, ZS2, P20, [m2[0] + 34, m2[1] + 22]), W2 = jw(x, y, ZS2, P2, "W1");
    s += person(x, y, ZS2, P2, { mouth: ch > 0.5 ? 1 : 0 }) + G(W2[0] + 4, W2[1] - 18, 1.1, shape("M-20 -12 C-20 -30 22 -30 22 -12 L22 10 L-20 10 Z", "#e4b36a", true, 2));
    for (var j = 0; j < 4; j++) { var q = wrap(t * 0.7 + j / 4, 0, 1); s += op(1 - q, dropS(m2[0] - 80 - j * 10, m2[1] - 20 - q * 70, 0.45, SALIVA)); }
    s += tag("الريق رجع", 470, 300, (u - d * 0.5 - 0.4) / 0.4, BLUE, 26);
  }
  s += tag("مية", 470, 470, (u - 0.3) / 0.4, BLUE, 26);
  return s;
});
// 18: بينفخ في كفه ويشم… مناخيره اتعودت
shot(18, camMove([330, 540, 1.2], [310, 460, 1.6]), function (u, d, t) {
  var x = 250, y = zStandY(900, ZS2), P0 = poseHand(50, -76, 0), m = zMouth(x, y, ZS2, P0), nz = zNose(x, y, ZS2, P0), P = ik(x, y, ZS2, P0, [m[0] + 30, m[1] + 30]);
  var s = kitchen(t) + person(x, y, ZS2, P, { mouth: u < 1.2 ? 1 : 0 }) + palmR(m[0] + 26, m[1] + 6, ZS2 * 0.9, -20);
  var k = ease((u - 0.3) / 0.6);
  s += op(k, '<path d="M' + f(m[0] + 8) + ' ' + f(m[1]) + ' C' + f(m[0] + 120) + ' ' + f(m[1] + 10) + ' ' + f(nz[0] + 110) + ' ' + f(nz[1] - 110) + ' ' + f(nz[0] + 4) + ' ' + f(nz[1]) + '" stroke="' + STINK + '" stroke-width="5" fill="none" stroke-dasharray="10 8" stroke-dashoffset="' + f(-t * 40) + '"/>');
  s += pbub(nz[0] + 120, nz[1] - 110, (u - 1.6) / 0.4, card(-90, -36, 180, 72) + T("اتعودت", 0, 10, 26, OLIVE, 900));
  return s;
});
// 19: القاموس: كلمة halitosis محدش يعرفها
shot(19, camMove([320, 540, 1.0], [320, 520, 1.06]), function (u, d, t) {
  var s = paper() + bookS(320, 720, 1.1, (u - 0.2) / 1.2, ease((u - 1.6) / 0.6));
  s += tag("ريحة الفم الوحشة", 320, 300, (u - 2.2) / 0.5, BLUE, 28);
  for (var i = 0; i < 3; i++) s += qMark(140 + i * 180, 900, (u - 3.0 - i * 0.2) / 0.4, t + i);
  return s;
});
// 20: إعلانات العشرينات اللي بتخوّف الناس
shot(20, camMove([320, 540, 1.0], [320, 540, 1.08]), function (u, d, t) {
  var pk = pop((u - 0.2) / 0.5), sk = Math.sin(t * 20) * 3 * ease((u - 2.4) / 0.4);
  var paperAd = R(-220, -300, 440, 560, SEPIA, 3, 4) + '<rect x="-220" y="-300" width="440" height="560" fill="url(#hatch)" opacity=".35"/>' + line(-200, -250, 200, -250, SEPD, 3) +
    '<text x="0" y="-190" text-anchor="middle" style="font:900 52px Noto Sans;fill:' + SEPD + ';letter-spacing:2px">HALITOSIS</text>' + line(-200, -170, 200, -170, SEPD, 3) +
    G(-100, 30, 0.85, figure(0, 120, 1.2, t, SEPD)) + G(-20, -80, 0.8, T("!", 0, 0, 80, RED, 900)) + G(110, 60, 0.9, bottleS(0, 0, 1, t, "")) + line(-200, 210, 200, 210, SEPD, 3) + line(-200, 232, 120, 232, SEPD, 3);
  return paper() + tag("العشرينات", 320, 230, (u - 0.1) / 0.4, SEPD, 30) + G(320 + sk, 600, pk, paperAd) + tag("ليسترين", 470, 920, (u - 1.2) / 0.4, ORANGE, 28) + op(ease((u - 2.4) / 0.4), T("😱", 150, 940, 60, INK, 900));
});
// 21: كان مطهّر للعمليات… واتباع لتنضيف الأرضيات
shot(21, camMove([320, 560, 1.0], [320, 560, 1.04]), function (u, d, t) {
  var hop = clamp((u - 2.4) / 0.8), bx = lerp(180, 460, ease(hop)), by = lerp(560, 860, ease(hop)) - Math.sin(Math.PI * hop) * 160;
  var or = card(40, 300, 280, 360, "#e6f1ee") + G(180, 330, 1, line(0, 0, 0, 40, INK, 3) + shape("M-70 40 L70 40 L50 90 L-50 90 Z", "#cfe0dc", false, 2.4) + op(0.6 + 0.4 * Math.sin(t * 3), '<ellipse cx="0" cy="110" rx="60" ry="20" fill="url(#glowW)"/>')) + R(70, 600, 220, 20, "#b9cfcc", 2.4, 4) + G(110, 590, 1, line(0, 0, 50, 0, STEEL(), 6) + shape("M50 -6 L80 0 L50 6 Z", STEEL(), false, 1.6)) + T("عمليات", 180, 560, 26, BLUE, 900);
  var fl = card(330, 620, 280, 340, "#efe6d2") + G(560, 900, 1, shape("M-50 -60 L50 -60 L40 40 L-40 40 Z", "#6fa3c8", true, 2.6) + E(0, -60, 50, 10, "#9fc3dc", 2)) + G(420, 920, 1, line(0, 0, 80, -240, WOOD, 8) + shape("M-30 0 L30 0 L36 30 L-36 30 Z", "#e8dcc0", true, 2), Math.sin(t * 3) * 6) + T("أرضيات", 470, 670, 26, OLIVE, 900);
  var bub = ""; if (u > 3.2) for (var i = 0; i < 6; i++) { var p = wrap(t * 0.6 + i / 6, 0, 1); bub += op(1 - p, circle(380 + hash(i) * 200, 950 - p * 80, 6 + 6 * p, "#fff", false, 1.2)); }
  return paper() + pbub(180, 480, (u - 0.1) / 0.4, G(-180, -480, 1, or)) + pbub(470, 790, (u - 2.0) / 0.4, G(-470, -790, 1, fl)) + bottleS(bx, by, 0.75, t, "ليسترين") + bub + tag("!", 560, 300, (u - 3.4) / 0.3, ORANGE, 40);
});
// 22: مشهد المتابعة: لايك ومتابعة
shot(22, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var tap = 2.0, pr = u > tap, s = paper() + pageCard(t, pr, pop((u - 0.1) / 0.4));
  var hp = ease((u - (tap - 0.8)) / 0.7) - ease((u - (tap + 0.3)) / 0.6), hx = lerp(600, 470, hp), hy = lerp(900, 670, hp) + (u > tap - 0.1 && u < tap + 0.1 ? 8 : 0);
  if (hp > 0.01) s += G(hx, hy, 1.1, shape("M0 0 L-8 -60 C-10 -76 8 -78 10 -62 L14 -20 L18 -30 C22 -44 38 -40 36 -26 L40 -30 C46 -42 60 -36 58 -22 L62 -24 C68 -34 82 -28 80 -14 L74 40 C70 60 54 70 34 70 L12 70 C0 60 -6 40 0 0 Z", SKINB, false, 2.4), -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap) / 0.4), 6, 170);
  s += likeIcon(130, 890, (u - 1.2) / 0.35, t);
  for (var i = 0; i < 3; i++) { var q = wrap(t * 0.7 + i / 3, 0, 1); s += op(ease((u - 1.3) / 0.3) * (1 - q), heart(130 + (i - 1) * 40, 830 - q * 120, 0.5, "#e0424b")); }
  return s;
});
