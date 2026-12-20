// غشاء البكارة فين بالظبط؟: مشهد لكل سطر (0 لـ22)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص (320, 522).
// رسمات مشتركة: قطاع جانبي تعليمي للحوض pelvisSec() (الوش ناحية الشمال)، ومنظر الغشاء من قدام hymenF() بأشكاله.

var SKINP = "#f1d2bd", UTER = "#d98c86", UTERD = "#b86a66", CAV = "#9c4a4c", VAG = "#e7a3a6", VAGD = "#c97b80", BLAD = "#f3e2a0", RECT = "#cfa184", RECTD = "#a87a5f";
var HYM = "#f6cfcb", HYMD = "#e3a7a4", MUC = "#e8aaa8", HOLE = "#7a3a3e", GERMC = "#7aa64a", GERMC2 = "#b0577a", COATW = "#fbfaf2";

// ── قطاع الحوض من الجنب ──
// o.hl: "ut" | "vag" | "hym" توهج على جزء، o.flow: دم الدورة نازل، o.closed: غشاء مقفول، o.trap: دم محبوس (0..1)، o.pain: موجات وجع، o.germ: ميكروبات عند المدخل
var VAGP = [[372, 602], [362, 668], [348, 736], [334, 796], [322, 842]];   // من عنق الرحم للمدخل
var HYMP = [324, 830];                                                    // مكان الغشاء: على المدخل
function pelvisSec(t, o) {
  o = o || {}; var s = "", pulse = 0.55 + 0.45 * Math.sin(t * 4);
  var BODY = "M130 170 C104 360 100 560 150 700 C180 790 250 852 320 862 C400 868 470 842 520 792 C582 720 592 560 562 400 L548 170 Z";
  s += legsSide(t);
  s += shape(BODY, SKINP, false, 3);
  s += clipD(BODY, '<rect x="0" y="0" width="700" height="1000" fill="url(#hatch)" opacity=".18"/>' + line(100, 170, 600, 170, INK, 2.4, ' stroke-dasharray="10 8"'));
  // مصارين خفيفة فوق
  for (var i = 0; i < 4; i++) s += op(0.55, '<path d="M' + (200 + i * 70) + ' 230 c30 -30 60 30 30 60 c-30 30 30 60 50 30" stroke="#d9b9a0" stroke-width="16" fill="none" stroke-linecap="round"/>');
  // العضمة العجزية (ورا)
  var SAC = [[505, 240], [512, 340], [508, 450], [494, 560], [476, 660], [454, 736], [432, 782]];
  for (var j = 0; j < SAC.length; j++) { var w = 30 - j * 2.6; s += G(SAC[j][0], SAC[j][1], 1, R(-w, -24, w * 2, 44, BONE, 2.2, 8), -10 + j * 9); }
  // المستقيم
  s += tube([[446, 380], [436, 520], [420, 660], [406, 780], [398, 850]], 30, RECT);
  // عضمة العانة (قدام)
  s += G(196, 694, 1, E(0, 0, 26, 48, BONE, 2.6) + '<ellipse cx="0" cy="0" rx="14" ry="34" fill="url(#hatch)" opacity=".5"/>', -18);
  // المثانة وقناة البول
  s += tube([[262, 640], [262, 720], [258, 790], [254, 846]], 8, BLAD);
  s += E(252, 600, 64, 52, BLAD, 2.6);
  // الرحم (مايل لقدام فوق المثانة)
  var ut = G(318, 498, 1, shape("M-90 -46 C-110 -100 -10 -120 40 -82 C80 -52 92 -6 74 30 C64 52 50 66 56 104 L34 110 C26 80 6 66 -20 52 C-60 34 -80 0 -90 -46 Z", UTER, true, 2.8)
    + shape("M-62 -50 C-50 -76 4 -82 30 -62 C50 -46 52 -18 40 6 C34 20 30 34 44 92 C26 60 0 44 -24 30 C-48 16 -66 -16 -62 -50 Z", CAV, false, 1.6), 0);
  // الأنبوبة والمبيض
  s += '<path d="M380 452 C420 420 440 380 412 360" stroke="' + UTERD + '" stroke-width="7" fill="none" stroke-linecap="round"/>' + E(430, 392, 22, 15, "#f0c9a8", 2);
  s += ut;
  // المهبل: قناة من عنق الرحم للمدخل
  s += tube(VAGP, 30, VAG) + '<path d="' + smooth(VAGP) + '" stroke="' + VAGD + '" stroke-width="3" fill="none" stroke-dasharray="2 6" stroke-linecap="round"/>';
  // الدم المحبوس (غشاء مقفول): القناة بتنتفخ
  if (o.trap > 0) { var k = clamp(o.trap); s += G(345, 760, 1, E(0, 0, 26 + 22 * k, 40 + 48 * k, "#8e2f34", 2.4), -18) + op(k, G(345, 760, 1, E(-6, -8, 10 + 6 * k, 18 + 14 * k, "#b8483e", 0), -18)); }
  // الغشاء: حلقة صغيرة على المدخل
  var hc = o.closed ? "#c97b80" : HYM;
  s += G(HYMP[0], HYMP[1], 1, (o.closed ? E(0, 0, 19, 6, hc, 2.2) : E(0, 0, 19, 6, hc, 2.2) + E(0, 0, 8, 2.6, HOLE, 0)), -18);
  // توهجات
  if (o.hl === "ut") s += G(318, 498, 1, '<ellipse cx="-6" cy="-6" rx="120" ry="100" fill="url(#glowO)" opacity="' + f(0.55 * pulse) + '"/>');
  if (o.hl === "vag") s += op(0.5 + 0.5 * pulse, '<path d="' + smooth(VAGP) + '" stroke="' + ORANGE + '" stroke-width="10" fill="none" stroke-linecap="round" opacity=".55"/>');
  if (o.hl === "hym") s += '<circle cx="' + HYMP[0] + '" cy="' + HYMP[1] + '" r="' + f(26 + 8 * pulse) + '" fill="none" stroke="' + ORANGE + '" stroke-width="4"/>';
  // دم الدورة نازل من الرحم للمدخل وبيطلع من الفتحة
  if (o.flow) { var P = [[350, 520], [366, 580]].concat(VAGP).concat([[314, 880], [312, 930]]); s += flow(P, t, 7, "#b8483e", 0.32, 6, 1, INK); }
  // موجات وجع في أسفل البطن
  if (o.pain > 0) for (var q = 0; q < 3; q++) { var p = (t * 0.8 + q / 3) % 1; s += op(o.pain * (1 - p), '<circle cx="300" cy="560" r="' + f(60 + p * 180) + '" fill="none" stroke="' + ORANGE + '" stroke-width="4" stroke-dasharray="14 10"/>'); }
  // ميكروبات بتخبط في المدخل وترجع
  if (o.germ > 0) for (var g = 0; g < 3; g++) { var gp = Math.abs(Math.sin(t * 2 + g * 1.4)); s += op(o.germ, germ(260 + g * 50, 930 - gp * 50, 0.9, t + g, g % 2 ? GERMC2 : GERMC)); }
  return s;
}

// الرجلين من الجنب (واقفة، الوش ناحية الشمال): رجل بعيدة أغمق ورا، ورجل قريبة قدامها، لحد القدم عند y = 1900
var SKINL = "#e8bfa6", SKINL2 = "#d9ab90";
function legsSide(t) {
  // الرجل: من الفخد (عريض قد الحوض) للركبة للسمانة للقدم، والقدم لقدام (شمال)
  var leg = "M128 620 C118 820 160 1080 200 1300 C210 1380 214 1520 224 1680 C230 1760 236 1810 240 1850 C200 1856 150 1864 122 1878 C104 1890 112 1914 150 1914 L360 1914 C368 1890 366 1860 352 1830 C350 1760 360 1700 390 1600 C420 1500 430 1430 400 1360 C384 1330 380 1310 384 1290 C430 1100 520 960 548 760 C556 700 560 660 562 620 Z";
  var g = G(34, 6, 1, shape(leg, SKINL2, true, 2.6));
  g += shape(leg, SKINL, false, 3) + clipD(leg, '<rect x="0" y="0" width="700" height="2000" fill="url(#hatch)" opacity=".12"/>');
  g += '<path d="M206 1296 C260 1330 340 1330 400 1296" stroke="' + INK + '" stroke-width="2" fill="none" opacity=".45"/>' + E(214, 1290, 14, 22, "none", 1.8, ' opacity=".45"') + '<path d="M548 840 C520 900 470 920 430 910" stroke="' + INK + '" stroke-width="2" fill="none" opacity=".45"/>';
  g += '<path d="M236 1850 C250 1880 300 1890 360 1880" stroke="' + INK + '" stroke-width="2" fill="none" opacity=".4"/>';
  return g;
}

// ── الرحم من قدام (رسم تعليمي): الرحم والأنابيب والمبايض والمهبل، والغشاء على المدخل تحت ──
// o.hl: "ut" | "vag" | "hym"، o.flow: دم الدورة نازل، o.closed: غشاء مقفول، o.trap: دم محبوس (0..1)، o.pain: موجات وجع
var HYMY = 984;
function tubeSide(sx) {   // أنبوبة ومبيض في ناحية (sx = 1 يمين، -1 شمال)
  var P = [[320 + sx * 125, 330], [320 + sx * 175, 292], [320 + sx * 235, 290], [320 + sx * 268, 330], [320 + sx * 266, 392]];
  var g = tube(P, 20, UTER) + '<path d="' + smooth(P) + '" stroke="' + UTERD + '" stroke-width="2" fill="none" stroke-dasharray="3 6"/>';
  var e = P[4]; for (var i = -2; i <= 2; i++) g += line(e[0] + i * 6, e[1], e[0] + i * 11, e[1] + 26, INK, 2.4) + line(e[0] + i * 6, e[1], e[0] + i * 11, e[1] + 26, UTER, 1.2);
  g += line(320 + sx * 140, 420, 320 + sx * 190, 446, UTERD, 4);
  g += E(320 + sx * 212, 452, 44, 30, "#f0dca0", 2.6);
  for (var j = 0; j < 4; j++) g += circle(320 + sx * (196 + (j % 2) * 22), 444 + Math.floor(j / 2) * 14, 7, "#fbf3d4", false, 1.4);
  return g;
}
function frontUt(t, o) {
  o = o || {}; var s = "", pulse = 0.55 + 0.45 * Math.sin(t * 4), tr = clamp(o.trap || 0), vw = 1 + 0.35 * tr;
  s += tubeSide(-1) + tubeSide(1);
  var VO = "M" + f(320 - 92 * vw) + " 640 C" + f(320 - 102 * vw) + " 720 " + f(320 - 96 * vw) + " 900 230 1000 L410 1000 C" + f(320 + 96 * vw) + " 900 " + f(320 + 102 * vw) + " 720 " + f(320 + 92 * vw) + " 640 C380 612 260 612 " + f(320 - 92 * vw) + " 640 Z";
  var VI = "M" + f(320 - 64 * vw) + " 660 C" + f(320 - 74 * vw) + " 740 " + f(320 - 70 * vw) + " 900 258 990 L382 990 C" + f(320 + 70 * vw) + " 900 " + f(320 + 74 * vw) + " 740 " + f(320 + 64 * vw) + " 660 Z";
  s += shape(VO, VAG, true, 3) + shape(VI, "#f6d3d3", false, 2);
  for (var r = 0; r < 7; r++) { var yy = 700 + r * 40; s += '<path d="M' + f(320 - 82 * vw) + ' ' + yy + ' q8 6 0 14 M' + f(320 + 82 * vw) + ' ' + yy + ' q-8 6 0 14" stroke="' + VAGD + '" stroke-width="2" fill="none"/>'; }
  if (tr > 0) s += clipD(VI, '<rect x="200" y="' + f(990 - 320 * tr) + '" width="240" height="400" fill="#8e2f34"/>' + op(0.6, '<path d="M240 ' + f(990 - 320 * tr + 10) + ' q40 -10 80 0 t80 0" stroke="#b8483e" stroke-width="5" fill="none"/>'));
  var UO = "M170 330 C170 298 196 290 226 300 L414 300 C444 290 470 298 470 330 C470 440 430 520 386 578 C372 598 368 620 368 690 C368 706 272 706 272 690 C272 620 268 598 254 578 C210 520 170 440 170 330 Z";
  s += shape(UO, UTER, true, 3);
  s += shape("M206 330 L434 330 C424 420 380 500 350 540 C340 554 336 566 336 580 L304 580 C304 566 300 554 290 540 C260 500 216 420 206 330 Z", UTERD, false, 2);
  s += shape("M226 344 L414 344 L334 556 L306 556 Z", "#f7e3df", false, 2);
  s += line(320, 580, 320, 700, CAV, 3);
  var hc = o.closed ? "#d98c8c" : HYM;
  if (o.closed) s += R(232, HYMY - 7, 176, 14, hc, 2.4, 7);
  else s += shape("M230 " + (HYMY - 8) + " C260 " + (HYMY - 8) + " 296 " + (HYMY - 4) + " 304 " + HYMY + " C296 " + (HYMY + 6) + " 260 " + (HYMY + 8) + " 230 " + (HYMY + 8) + " Z", hc, false, 2.2) + shape("M410 " + (HYMY - 8) + " C380 " + (HYMY - 8) + " 344 " + (HYMY - 4) + " 336 " + HYMY + " C344 " + (HYMY + 6) + " 380 " + (HYMY + 8) + " 410 " + (HYMY + 8) + " Z", hc, false, 2.2);
  if (o.hl === "ut") s += '<ellipse cx="320" cy="420" rx="200" ry="170" fill="url(#glowO)" opacity="' + f(0.5 * pulse) + '"/>';
  if (o.hl === "vag") s += op(0.4 + 0.4 * pulse, '<path d="' + VI + '" fill="none" stroke="' + ORANGE + '" stroke-width="7"/>');
  if (o.hl === "hym") s += '<ellipse cx="320" cy="' + HYMY + '" rx="' + f(104 + 8 * pulse) + '" ry="' + f(26 + 4 * pulse) + '" fill="none" stroke="' + ORANGE + '" stroke-width="5"/>';
  if (o.flow) s += flow([[320, 470], [320, 560], [320, 700], [318, 820], [322, 940], [320, 1000], [320, 1100]], t, 7, "#b8483e", 0.3, 7, 1, INK);
  if (o.pain > 0) for (var q = 0; q < 3; q++) { var p = (t * 0.8 + q / 3) % 1; s += op(o.pain * (1 - p), '<circle cx="320" cy="560" r="' + f(80 + p * 220) + '" fill="none" stroke="' + ORANGE + '" stroke-width="4" stroke-dasharray="14 10"/>'); }
  return s;
}

function germ(x, y, s, t, col) { var g = E(0, 0, 14, 9, col || GERMC, 2); for (var i = 0; i < 6; i++) { var a = i / 6 * 6.283 + Math.sin(t * 3) * 0.2; g += line(Math.cos(a) * 14, Math.sin(a) * 9, Math.cos(a) * 20, Math.sin(a) * 14, INK, 1.4); } g += circle(-4, -2, 2.4, INK, false, 0) + circle(4, -2, 2.4, INK, false, 0); return G(x, y, s, g, Math.sin(t * 2) * 20); }

// ── الغشاء من قدام (رسم تعليمي مبسّط) ──
// type: "ring" حلقي، "cres" هلالي، "crib" مصفاة، "closed" مقفول. o.st: قد إيه بيتمط (0..1)، o.th: السُمك (0.4 رقيق .. 1.6 تخين)، o.hole: حجم الفتحة، o.drops: نقط دم نازلة من الفتحة
function hymenF(x, y, s, type, t, o) {
  o = o || {}; var st = 1 + (o.st || 0) * 0.22 * (0.5 + 0.5 * Math.sin(t * 3)), th = o.th == null ? 1 : o.th, hole = o.hole == null ? 1 : o.hole, g = "";
  g += E(0, 0, 150, 190, MUC, 3) + '<ellipse cx="0" cy="0" rx="150" ry="190" fill="url(#hatch)" opacity=".25"/>';
  g += E(0, 0, 112, 150, HYM, 2.6);
  var hx = 70 - 28 * (th - 1), hy = 100 - 34 * (th - 1);   // كل ما يتخن، الفتحة بتصغر
  hx *= st * hole; hy *= st * hole;
  if (type === "ring") g += E(0, 0, hx * 0.62, hy * 0.62, HOLE, 2.4);
  if (type === "cres") g += shape("M" + f(-hx * 0.75) + " " + f(-hy * 0.15) + " C" + f(-hx * 0.75) + " " + f(-hy * 1.0) + " " + f(hx * 0.75) + " " + f(-hy * 1.0) + " " + f(hx * 0.75) + " " + f(-hy * 0.15) + " C" + f(hx * 0.6) + " " + f(hy * 0.35) + " " + f(-hx * 0.6) + " " + f(hy * 0.35) + " " + f(-hx * 0.75) + " " + f(-hy * 0.15) + " Z", HOLE, false, 2.4);
  if (type === "crib") { var H = [[-30, -50], [22, -58], [-44, 4], [6, -6], [44, 8], [-20, 54], [28, 56]]; for (var i = 0; i < H.length; i++) g += circle(H[i][0] * st, H[i][1] * st, 11 * hole, HOLE, false, 2); }
  if (type === "closed") g += '<ellipse cx="0" cy="0" rx="60" ry="84" fill="' + HYMD + '" opacity=".5"/>';
  // خطوط سُمك خفيفة
  g += E(0, 0, 112 - 10 * th, 150 - 12 * th, "none", 1.4, ' stroke-dasharray="4 6" opacity=".5"');
  if (o.drops) for (var d = 0; d < 3; d++) { var p = (t * 0.7 + d / 3) % 1; g += op(1 - p * 0.6, dropS(0, -10 + p * 230, 0.42, "#b8483e")); }
  return G(x, y, s, g);
}

// بصمة صباع
function fprint(x, y, s, t) { var g = ""; for (var i = 1; i < 9; i++) g += '<ellipse cx="0" cy="' + f(i * 2) + '" rx="' + (i * 11) + '" ry="' + (i * 14) + '" fill="none" stroke="' + BLUE + '" stroke-width="3" stroke-dasharray="' + (30 + i * 6) + ' 8"/>'; return G(x, y, s, g, t * 20); }

// كارت فيه شكل من أشكال الغشاء واسمه
function typeCard(x, y, k, type, name, t, o) { k = pop(k); if (k <= 0) return ""; return G(x, y, k, card(-95, -150, 190, 290) + hymenF(0, -24, 0.52, type, t, o) + T(name, 0, 118, 28, INK, 900)); }

// دكتور من قدام (بالطو أبيض وسماعة ونضارة)
function doctorF(x, y, s, t, o) {
  o = o || {}; var nod = Math.sin(t * 4) * 5 * (o.nod || 0), g = "";
  g += shape("M-150 260 C-150 140 -110 90 0 90 C110 90 150 140 150 260 Z", COATW, true, 3) + shape("M-34 92 L0 160 L34 92 Z", "#6f9f94", false, 2.4);
  g += line(-30, 100, -60, 260, INK, 2) + line(30, 100, 60, 260, INK, 2);
  g += '<path d="M-44 100 C-60 170 -10 200 0 200 C10 200 60 170 44 100" stroke="#3b3f46" stroke-width="5" fill="none"/>' + circle(0, 204, 12, STEEL, false, 2.4);
  var h = R(-22, 50, 44, 50, SKINB, 2.4, 8) + E(0, 0, 66, 78, SKINB, 2.8);
  h += shape("M-66 -10 C-74 -70 -30 -98 4 -94 C46 -92 76 -64 66 -8 C56 -40 30 -52 0 -50 C-30 -50 -56 -40 -66 -10 Z", "#3a2a22", false, 2.4);
  h += circle(-26, 4, 18, "none", false, 3) + circle(26, 4, 18, "none", false, 3) + line(-8, 4, 8, 4, INK, 3) + circle(-26, 6, 4, INK, false, 0) + circle(26, 6, 4, INK, false, 0);
  h += '<path d="M-20 40 Q0 54 20 40" stroke="' + INK + '" stroke-width="3" fill="none" stroke-linecap="round"/>' + E(-44, 28, 9, 5, BLUSH, 0) + E(44, 28, 9, 5, BLUSH, 0);
  g += G(0, 0, 1, h, nod);
  return G(x, y, s, g);
}

// بيبي مولود ملفوف من قدام
function bundle(x, y, s, t) {
  var g = shape("M-90 -40 C-110 60 -80 190 0 200 C80 190 110 60 90 -40 C70 -100 -70 -100 -90 -40 Z", "#f3c9d2", true, 3);
  g += '<path d="M-80 20 C-20 60 40 40 86 0 M-70 100 C-10 130 50 110 84 80" stroke="' + INK + '" stroke-width="2" fill="none" opacity=".6"/>';
  g += E(0, -40, 56, 52, SKINB, 2.6) + '<path d="M-20 -40 q8 -6 14 0 M8 -40 q8 -6 14 0" stroke="' + INK + '" stroke-width="3" fill="none" stroke-linecap="round"/>' + E(-28, -22, 8, 5, BLUSH, 0) + E(28, -22, 8, 5, BLUSH, 0) + circle(0, -16, 4, "#c4535a", false, 0);
  g += shape("M-50 -60 C-60 -110 60 -110 50 -60 C30 -86 -30 -86 -50 -60 Z", "#f3c9d2", false, 2.4);
  return G(x, y + Math.sin(t * 2) * 3, s, g, Math.sin(t * 1.5) * 3);
}

// جزيء هرمون (سداسي)
function hexM(x, y, s, col, t) { var P = []; for (var i = 0; i < 6; i++) { var a = i / 6 * 6.283 + 0.52; P.push([Math.cos(a) * 22, Math.sin(a) * 22]); } return G(x, y, s, shape(poly(P) + " Z", col || "#f2c14e", false, 2.4) + circle(0, 0, 6, "#fff", false, 1.6), t * 40); }

// باب صغير بيتفتح ويتقفل
function door(x, y, s, open) { var w = 120 * (1 - 0.8 * open); return G(x, y, s, R(-70, -170, 140, 240, "#e6d6b6", 3, 6) + R(-60, -160, 120, 230, "#5a4636", 2, 2) + shape("M-60 -160 L" + f(-60 + w) + " " + f(-160 + 14 * open) + " L" + f(-60 + w) + " " + f(70 - 14 * open) + " L-60 70 Z", "#b98a54", true, 2.6) + circle(-60 + w - 14, -40, 6, "#f2c14e", false, 2)); }

// مشرط صغير
function scalpel(x, y, s, rot) { return G(x, y, s, R(-90, -9, 110, 18, STEEL, 2.4, 6) + shape("M20 -9 L70 -9 C84 -4 84 6 70 9 L20 9 Z", "#e9eef2", false, 2.4), rot || 0); }

var CAM = [320, 540, 1.0];

// 0: غشاء البكارة… هو فين بالظبط؟ وهل فعلًا مقفول زي الباب؟
shot(0, camMove([320, 540, 1.0], [320, 530, 1.08]), function (u, d, t) {
  var s = paper();
  s += qMark(200, 470, u / 0.4, t, 1.6);
  s += door(450, 560, 1.1, u > 2.0 ? 0.5 + 0.5 * Math.sin((u - 2.0) * 4) : 0);
  s += tag("فين بالظبط؟", 200, 690, (u - 0.6) / 0.4, ORANGE, 32) + tag("مقفول؟", 450, 740, (u - 2.2) / 0.4, BLUE, 32);
  return s;
});
// 1: طب ليه ناس فاكرينه جوه في العمق، وناس فاكرينه ورقة بتتقطع؟
shot(1, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var s = paper();
  var a = pop(u / 0.35), b = pop((u - 1.6) / 0.35);
  if (a > 0) s += G(180, 470, a, card(-140, -180, 280, 330) + R(-30, -140, 60, 220, VAG, 2.4, 30) + arrow(0, -130 + 30 * Math.sin(t * 3), 0, 60 + 20 * Math.sin(t * 3), ORANGE, 6, 1) + T("في العمق؟", 0, 130, 28, INK, 900));
  if (b > 0) { var tr = 6 + 8 * Math.abs(Math.sin(t * 3)); s += G(460, 470, b, card(-140, -180, 280, 330) + G(-tr, 0, 1, shape("M-90 -120 L0 -120 L-14 -60 L8 -10 L-10 40 L0 90 L-90 90 Z", "#fbfaf2", true, 2.4), -tr) + G(tr, 0, 1, shape("M10 -120 L90 -120 L90 90 L10 90 L-2 40 L18 -10 L-4 -60 Z", "#fbfaf2", true, 2.4), tr) + T("ورقة بتتقطع؟", 0, 130, 28, INK, 900)); }
  s += qMark(320, 820, (u - 2.6) / 0.4, t, 0.8);
  return s;
});
// 2: بص، الجهاز التناسلي للست من جوه فيه الرحم، ونازل منه لبرّه قناة اسمها المهبل.
shot(2, camMove([320, 640, 0.92], [320, 650, 1.0]), function (u, d, t) {
  var s = paper() + op(ease(u / 0.8), frontUt(t, { hl: u > 4.2 ? "vag" : u > 2.2 ? "ut" : "" }));
  s += label(230, 470, 110, 600, "الرحم", OLIVE, ease((u - 2.4) / 0.5), 30);
  s += label(400, 840, 480, 1010, "المهبل", BLUE, ease((u - 4.4) / 0.5), 30);
  s += label(540, 460, 560, 600, "المبيض", "#7d7466", ease((u - 1.0) / 0.5), 22) + label(100, 340, 210, 210, "الأنبوبة", "#7d7466", ease((u - 1.3) / 0.5), 22);
  return s;
});
// 3: غشاء البكارة مش جوه الرحم، ولا في نص المهبل.
shot(3, camMove([320, 650, 1.0], [320, 660, 1.04]), function (u, d, t) {
  var s = paper() + frontUt(t, {});
  s += crossMark(320, 440, 1.3, (u - 0.6) / 0.3) + crossMark(320, 820, 1.1, (u - 1.8) / 0.3);
  s += tag("مش في الرحم", 320, 200, (u - 0.8) / 0.4, ORANGE, 30) + tag("مش في النص", 520, 900, (u - 2.0) / 0.4, ORANGE, 26);
  return s;
});
// 4: هو موجود على مدخل المهبل بالظبط، على بعد حوالي سنتيمتر أو اتنين من برّه.
shot(4, camMove([320, 650, 1.0], [320, 900, 1.75]), function (u, d, t) {
  var s = paper() + frontUt(t, { hl: u > 0.6 ? "hym" : "" });
  var k = ease((u - 2.6) / 0.5);
  if (k > 0) s += op(k, line(210, 924, 210, 984, INK, 3) + line(202, 924, 218, 924, INK, 3) + line(202, 984, 218, 984, INK, 3) + T("١ لـ ٢ سم", 196, 912, 17, BLUE, 900));
  s += op(ease((u - 1.0) / 0.4), line(320, HYMY + 10, 320, 1062, INK, 2.4) + circle(320, HYMY, 5, ORANGE, false, 2)) + tag("غشاء البكارة", 320, 1100, (u - 1.2) / 0.4, ORANGE, 26);
  return s;
});
// 5: وهو مش غشاء مقفول، ده طبقة رقيقة ومرنة على شكل حلقة أو هلال حوالين الفتحة.
shot(5, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var s = paper(), sw = ease((u - 3.4) / 0.5);
  s += op(1 - sw, hymenF(320, 500, 1.4 * pop(u / 0.4), "ring", t, { st: ease((u - 1.4) / 0.6) }));
  s += op(sw, hymenF(320, 500, 1.4, "cres", t, { st: 1 }));
  s += crossMark(150, 260, 0.8, (u - 0.4) / 0.3) + T("مقفول", 150, 340, 32, ORANGE, 900, "middle").replace("<text", '<text opacity="' + f(clamp((u - 0.4) / 0.3)) + '"');
  s += tag("رقيقة ومرنة", 320, 850, (u - 1.6) / 0.4, OLIVE, 30) + tag(sw > 0.5 ? "هلال" : "حلقة", 520, 260, (u - 2.6) / 0.4, BLUE, 30);
  return s;
});
// 6: وفي النص فيه فتحة طبيعية، عشان دم الدورة الشهرية يعرف ينزل.
shot(6, camMove([320, 680, 1.0], [320, 700, 1.04]), function (u, d, t) {
  var s = paper() + frontUt(t, { flow: u > 1.2 });
  s += inset(530, 850, 100, hymenF(0, 0, 0.5, "ring", t, { drops: u > 0.6 }), (u - 0.3) / 0.4);
  s += tag("فتحة طبيعية", 520, 1000, (u - 0.6) / 0.4, OLIVE, 24) + tag("دم الدورة", 320, 250, (u - 1.8) / 0.4, ORANGE, 28);
  return s;
});
// 7: وشكله بيختلف من بنت للتانية، زي بصمة الصباع.
shot(7, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var s = paper();
  s += hymenF(200, 500, 0.85 * pop(u / 0.4), u % 2 < 1 ? "ring" : "cres", t, {});
  s += G(460, 500, pop((u - 1.2) / 0.4), card(-120, -150, 240, 300) + fprint(0, 0, 1, t));
  s += T("≠", 330, 520, 70, ORANGE, 900);
  s += tag("بصمة الصباع", 460, 760, (u - 1.6) / 0.4, BLUE, 28);
  return s;
});
// 8: فيه الحلقي، وفيه الهلالي، وفيه اللي فيه فتحات صغيرة كتير زي المصفاة.
shot(8, camMove([320, 540, 1.0], [320, 540, 1.04]), function (u, d, t) {
  var s = paper();
  s += typeCard(522, 500, u / 0.35, "ring", "حلقي", t, { st: 0.6 });
  s += typeCard(320, 500, (u - 1.3) / 0.35, "cres", "هلالي", t, { st: 0.6 });
  s += typeCard(118, 500, (u - 2.6) / 0.35, "crib", "مصفاة", t, { st: 0.6 });
  return s;
});
// 9: وكمان سُمكه ومرونته بيختلفوا، في بنات عندهم رقيق جدًا وبنات عندهم مطاطي.
shot(9, camMove([320, 540, 1.0], [320, 530, 1.05]), function (u, d, t) {
  var s = paper(), k = ease((u - 1.2) / 3.2);
  s += hymenF(320, 450, 1.2, "ring", t, { th: lerp(0.4, 1.6, 0.5 + 0.5 * Math.sin(u * 1.4)), st: 0.8 });
  var sx = lerp(520, 120, 0.5 + 0.5 * Math.sin(u * 1.4));
  s += R(100, 820, 440, 16, "#e4d8c0", 2.4, 8) + circle(sx, 828, 22, ORANGE, false, 3);
  s += T("رقيق", 520, 900, 28, BLUE, 900) + T("مطاطي", 120, 900, 28, OLIVE, 900);
  return s;
});
// 10: ونادرًا جدًا، حوالي بنت من كل ألفين، بيكون الغشاء مقفول خالص من غير فتحة.
shot(10, camMove([320, 540, 1.0], [320, 540, 1.04]), function (u, d, t) {
  var s = paper(), sw = ease((u - 3.0) / 0.5);
  if (sw < 1) { var g = "", n = 0, sh = clamp(u / 1.4); for (var r = 0; r < 26; r++) for (var c = 0; c < 20; c++) { n++; if (n / 520 > sh) continue; var hit = r === 13 && c === 9; g += '<circle cx="' + (130 + c * 20) + '" cy="' + (290 + r * 20) + '" r="' + (hit ? 9 : 6) + '" fill="' + (hit ? ORANGE : "#cdbfa3") + '"' + (hit ? ' stroke="' + INK + '" stroke-width="2"' : "") + '/>'; } s += op(1 - sw, g + (u > 1.4 ? ring(310, 550, 26 + 4 * Math.sin(t * 5), t, ease((u - 1.4) / 0.4)) : "")); }
  s += op(1 - sw, nb("١ من ٢٠٠٠", 320, 900, (u - 1.6) / 0.4, 26));
  s += op(sw, hymenF(320, 520, 1.3, "closed", t, {}) + tag("مقفول خالص", 320, 900, (u - 3.4) / 0.4, ORANGE, 32));
  return s;
});
// 11: وساعتها دم الدورة بيتحبس جوه، والبنت تحس بوجع وانتفاخ في أسفل البطن كل شهر.
shot(11, camMove([320, 650, 1.0], [320, 670, 1.04]), function (u, d, t) {
  var s = paper() + frontUt(t, { closed: 1, trap: ease((u - 0.4) / 2.0), pain: ease((u - 2.4) / 0.5) });
  s += tag("بيتحبس", 120, 860, (u - 0.8) / 0.4, ORANGE, 28) + tag("وجع وانتفاخ", 320, 200, (u - 2.6) / 0.4, ORANGE, 30);
  s += tag("كل شهر", 530, 760, (u - 4.0) / 0.4, BLUE, 28);
  return s;
});
// 12: والحل عملية صغيرة الدكتور بيعمل فيها فتحة، وبتخلص في وقت قصير.
shot(12, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var s = paper(), op1 = ease((u - 1.4) / 0.8);
  s += hymenF(320, 480, 1.3, op1 > 0.05 ? "ring" : "closed", t, { hole: op1, drops: u > 2.4 });
  var sp = ease(u / 1.2);
  s += op(1 - ease((u - 2.0) / 0.4), scalpel(lerp(600, 380, sp), lerp(260, 430, sp), 1.2, -38));
  s += tag("عملية صغيرة", 320, 840, (u - 0.6) / 0.4, BLUE, 30) + check(520, 260, (u - 2.8) / 0.4);
  return s;
});
// 13: طب هو الغشاء ده وظيفته إيه أصلًا؟
shot(13, camMove([320, 540, 1.0], [320, 520, 1.1]), function (u, d, t) {
  return paper() + hymenF(320, 560, 1.0, "ring", t, { st: 0.6 }) + qMark(320, 300, u / 0.3, t, 1.1);
});
// 14: العلماء لسه مش متفقين، بس أشهر رأي إنه بيحمي المدخل من الميكروبات وإحنا صغيرين.
shot(14, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var s = paper() + hymenF(320, 520, 1.1, "ring", t, {});
  var sh = ease((u - 1.6) / 0.5);
  s += op(sh, '<ellipse cx="320" cy="520" rx="' + f(190 + 6 * Math.sin(t * 4)) + '" ry="' + f(240 + 6 * Math.sin(t * 4)) + '" fill="none" stroke="' + OLIVE + '" stroke-width="6" stroke-dasharray="18 10"/>');
  var G0 = [[90, 300], [560, 330], [80, 760], [560, 760], [320, 220]];
  for (var i = 0; i < G0.length; i++) { var b = Math.abs(Math.sin(t * 2.2 + i)), dx = 320 - G0[i][0], dy = 520 - G0[i][1], L = Math.sqrt(dx * dx + dy * dy), m = 30 + b * 40; s += op(ease((u - 0.8) / 0.4), germ(G0[i][0] + dx / L * m, G0[i][1] + dy / L * m, 1.4, t + i, i % 2 ? GERMC2 : GERMC)); }
  s += tag("بيحمي", 320, 900, (u - 1.8) / 0.4, OLIVE, 32);
  return s;
});
// 15: ومع البلوغ، هرمون الإستروجين بيخليه أطرى وأمرن بكتير.
shot(15, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var s = paper(), k = ease((u - 1.0) / 1.2);
  s += hymenF(320, 540, 1.1, "ring", t, { th: lerp(1.3, 0.8, k), st: k });
  for (var i = 0; i < 5; i++) { var a = i / 5 * 6.283 + t * 0.5; s += op(ease((u - 0.4) / 0.5), hexM(320 + Math.cos(a) * 230, 540 + Math.sin(a) * 270, 1.2, "#f2c14e", t)); }
  s += label(320 + Math.cos(t * 0.5) * 230, 540 + Math.sin(t * 0.5) * 270, 480, 230, "الإستروجين", BLUE, ease((u - 0.6) / 0.5), 28);
  s += tag("أمرن", 320, 930, (u - 1.8) / 0.4, OLIVE, 32);
  return s;
});
// 16: وعشان كده، مش كل الستات بينزل منهم دم أول مرة بعد الجواز.
shot(16, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var s = paper() + hymenF(320, 500, 1.1, "ring", t, { st: 1 });
  var a = 0.5 + 0.5 * Math.sin(t * 3);
  s += arrow(320 - 120 - 20 * a, 500, 320 - 200 - 20 * a, 500, ORANGE, 5, 1) + arrow(320 + 120 + 20 * a, 500, 320 + 200 + 20 * a, 500, ORANGE, 5, 1);
  s += tag("مش كل الستات", 320, 860, (u - 0.6) / 0.4, ORANGE, 30);
  return s;
});
// 17: ودراسات كتير بتقول إن نسبة كبيرة من الستات، ممكن توصل للنص، ما بينزلش منهم دم خالص.
shot(17, camMove([320, 540, 1.0], [320, 530, 1.05]), function (u, d, t) {
  var s = paper(), k = ease((u - 1.4) / 2.0) * 0.5, a = k * 6.283 - 1.5708, r = 170;
  s += G(320, 500, pop(u / 0.35), circle(0, 0, r, "#efe4cc", true, 3) + (k > 0.01 ? '<path d="M0 0 L0 ' + (-r) + ' A' + r + ' ' + r + ' 0 ' + (k > 0.5 ? 1 : 0) + ' 1 ' + f(Math.cos(a) * r) + ' ' + f(Math.sin(a) * r) + ' Z" fill="' + BLUE + '" stroke="' + INK + '" stroke-width="3"/>' : "") + circle(0, 0, 70, PAPER, false, 3));
  s += T("٪" + ar(Math.round(k * 100)), 320, 520, 44, INK, 900);
  s += R(170, 140, 300, 90, "#fbfaf2", 3, 10) + T("دراسات", 320, 200, 36, INK, 900);
  s += tag("ممكن توصل للنص", 320, 840, (u - 2.0) / 0.4, BLUE, 30);
  return s;
});
// 18: وده مش معناه إن فيه حاجة غلط، ده معناه بس إن الغشاء مرن وبيتمدد.
shot(18, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var s = paper() + hymenF(320, 520, 1.15, "ring", t, { st: 1.2 });
  s += check(510, 260, (u - 0.4) / 0.4) + tag("مرن وبيتمدد", 320, 880, (u - 1.6) / 0.4, OLIVE, 32);
  return s;
});
// 19: وكل جسم وله طبيعته، والدكتور هو الوحيد اللي يقدر يطمّنك لو عندك أي سؤال.
shot(19, camMove([320, 540, 1.0], [320, 530, 1.05]), function (u, d, t) {
  var s = paper();
  s += op(1 - ease((u - 1.6) / 0.4), typeCard(140, 500, u / 0.3, "ring", "", t, {}) + typeCard(320, 500, (u - 0.25) / 0.3, "cres", "", t, {}) + typeCard(500, 500, (u - 0.5) / 0.3, "crib", "", t, {}));
  var k = pop((u - 1.8) / 0.4);
  if (k > 0) s += G(320, 520, k, doctorF(0, 0, 1.25, t, { nod: 1 }));
  s += op(ease((u - 2.4) / 0.4), heart(520, 300, 1.6 + 0.12 * Math.sin(t * 5), OLIVE));
  s += tag("طبيعته", 320, 260, (u - 0.6) / 0.4, BLUE, 30) + tag("الدكتور", 320, 920, (u - 2.0) / 0.4, OLIVE, 32);
  return s;
});
// 20: والمفاجأة إن البنت المولودة جديد بيكون الغشاء عندها أتخن وأوضح من أي سن تاني.
shot(20, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var s = paper() + bundle(200, 520, 1.2 * pop(u / 0.4), t);
  s += sparkle(200, 470, t, ease((u - 0.4) / 0.4), 5, 150);
  s += inset(470, 440, 130, hymenF(0, 0, 0.62, "ring", t, { th: 1.6 }), (u - 1.6) / 0.4);
  s += tag("المفاجأة!", 200, 270, (u - 0.2) / 0.4, ORANGE, 30) + tag("أتخن", 470, 650, (u - 2.4) / 0.4, ORANGE, 32);
  return s;
});
// 21: والسبب هرمونات أمها اللي وصلتلها وهي في بطنها، وبعد كام أسبوع بيرجع رقيق.
shot(21, camMove([320, 540, 1.0], [320, 530, 1.05]), function (u, d, t) {
  var s = paper(), sw = ease((u - 2.4) / 0.5);
  var A = [[120, 360], [320, 260], [520, 400]];
  s += op(1 - sw, G(120, 420, pop(u / 0.35), card(-90, -110, 180, 220) + heart(0, -6, 2.4, "#c8323a") + T("الأم", 0, 86, 26, INK, 900)) + bundle(510, 520, 0.9, t));
  if (u < 2.6) for (var i = 0; i < 4; i++) { var p = (t * 0.5 + i / 4) % 1, q = along([[170, 380], [320, 250], [470, 420]], p); s += op(ease((u - 0.4) / 0.3) * (1 - sw), hexM(q[0], q[1], 0.8, "#f2c14e", t)); }
  s += op(1 - sw, tag("هرمونات أمها", 320, 760, (u - 0.6) / 0.4, BLUE, 28));
  var w = Math.min(4, 1 + Math.floor(ease((u - 2.8) / 1.4) * 3.99));
  s += op(sw, hymenF(320, 480, 1.1, "ring", t, { th: lerp(1.6, 0.8, ease((u - 2.8) / 1.4)) }) + nb("أسبوع " + ar(w), 320, 860, 1, 26));
  s += tag("بيرجع رقيق", 320, 220, (u - 3.6) / 0.4, OLIVE, 30);
  return s;
});

// 22: «ولو وصلت لحد هنا متنساش تدوس لايك وتابعنا»: كارت الصفحة، وعلامة لايك بتنط، والإيد بتدوس «متابعة»
var FBB = "#1877f2";
function pageCard(t, followed, k) {
  if (k <= 0) return ""; var g = "", RC = "M-80 0 A80 80 0 1 0 80 0 A80 80 0 1 0 -80 0 Z";
  g += R(46, 156, 560, 780, INK, 0, 26) + R(40, 150, 560, 780, "#ffffff", 3, 26);
  g += clipD("M40 176 Q40 150 66 150 L574 150 Q600 150 600 176 L600 330 L40 330 Z", R(40, 150, 560, 180, "#eadbd0", 0) + heart(210, 250, 3.2 + 0.08 * Math.sin(t * 4), "#c8323a") + heart(360, 230, 2.6, "#f8f2e4") + T("شكراً", 120, 310, 34, "#c9a23a", 900));
  var av = '<circle r="80" fill="#c9b79a"/>' + zizo(-34, 236, 0.46, t, { smile: 1, hand: [30, -270] }) + flip(34, mom(34, 240, 0.46, t, { smile: 1, hand: [30, -270] }));
  g += G(470, 330, 1, '<circle r="90" fill="#fff" stroke="' + GREY + '" stroke-width="8"/>' + clipD(RC, av) + '<circle r="80" fill="none" stroke="' + INK + '" stroke-width="2"/>' + circle(62, 62, 17, "#2fa84f", false, 3));
  g += T("محبة - m7ba", 250, 470, 40, INK, 900) + T("منشئ محتوى ريلز", 270, 515, 24, GREY, 700);
  g += T("المتابعون ٢٫٧ مليون", 320, 570, 24, INK, 800);
  g += R(330, 620, 240, 70, followed ? "#e4e6eb" : FBB, 2.4, 16) + T(followed ? "متابَع" : "متابعة", 450, 666, 30, followed ? INK : "#fff", 900);
  g += R(70, 620, 240, 70, "#e4e6eb", 2.4, 16) + T("مراسلة", 190, 666, 30, INK, 800);
  g += R(470, 730, 100, 54, "#dbe7fb", 0, 27) + T("الكل", 520, 767, 26, FBB, 800) + T("الصور", 400, 767, 26, GREY, 700) + T("ريلز", 290, 767, 26, GREY, 700);
  g += line(70, 820, 570, 820, "#e4e6eb", 3) + R(70, 850, 300, 18, "#e4e6eb", 0, 9) + R(70, 885, 420, 18, "#e4e6eb", 0, 9);
  return G(320, 540, k, G(-320, -540, 1, g));
}
function likeIcon(x, y, k, t) { return pbub(x, y, k, circle(0, 0, 54, FBB, false, 3) + G(0, 4, 0.9 + 0.06 * Math.sin(t * 8), shape("M-22 -2 L-8 -2 L4 -30 C8 -40 20 -36 18 -24 L14 -8 L30 -8 C40 -8 42 2 38 8 L30 30 C28 36 22 38 16 38 L-8 38 L-8 -2 M-22 -2 L-22 38 L-10 38 L-10 -2 Z", "#fff", false, 2.4))); }
shot(22, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var tap = 2.0, pr = u > tap, s = paper() + pageCard(t, pr, pop((u - 0.1) / 0.4));
  var hp = ease((u - (tap - 0.8)) / 0.7) - ease((u - (tap + 0.3)) / 0.6), hx = lerp(600, 470, hp), hy = lerp(900, 670, hp) + (u > tap - 0.1 && u < tap + 0.1 ? 8 : 0);
  if (hp > 0.01) s += G(hx, hy, 1.1, shape("M0 0 L-8 -60 C-10 -76 8 -78 10 -62 L14 -20 L18 -30 C22 -44 38 -40 36 -26 L40 -30 C46 -42 60 -36 58 -22 L62 -24 C68 -34 82 -28 80 -14 L74 40 C70 60 54 70 34 70 L12 70 C0 60 -6 40 0 0 Z", SKINB, false, 2.4), -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap) / 0.4), 6, 170);
  s += likeIcon(130, 890, (u - 1.2) / 0.35, t);
  for (var i = 0; i < 3; i++) { var q = wrap(t * 0.7 + i / 3, 0, 1); s += op(ease((u - 1.3) / 0.3) * (1 - q), heart(130 + (i - 1) * 40, 830 - q * 120, 0.5, "#e0424b")); }
  return s;
});
