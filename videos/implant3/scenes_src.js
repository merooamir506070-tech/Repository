// كبسولة منع الحمل تحت الجلد: مشهد لكل سطر (0 لـ24)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom].
// رسمات مشتركة: الدراع من جوه armBig()، قطاع الجلد بالكبسولة armSec()، جسم الست من قدام bodyW() (المخ والمبيض والرحم)،
// الرحم من قدام uterusF() (البويضة، باب الرحم، البطانة)، والكبسولة نفسها rodObj(). الست = الست رقم ٢ mama()، والدكتورة docW().

var ROD = "#f6f1e2", RODD = "#d8cfb6", HORM = "#e0892f", VEIN = "#5a7fb0", ART = "#c4524a", FATY = "#f3d77a", MUSC2 = "#cf6f66", DERM = "#f6ddd0", EPI = "#f0c6a8";
var COATW = "#fbfaf4", COATD = "#dcd8cc", HIJ = "#3f5f7a", HIJD = "#2e475d", SCRB = "#5f9b92", SCRBD = "#467a72";
var MUSW2 = "#d98c86", MUSWD2 = "#b86a66", LIN = "#c9506a", GEL = "#bfe3d4";

// ── الكبسولة: عود مرن (طول len، نص القطر r)، الطرفين مدورين ──
function rodObj(x, y, len, r, rot, t, o) {
  o = o || {}; var g = "", bend = o.bend ? Math.sin(t * 2) * o.bend : 0;
  var d = "M" + f(-len / 2) + " " + f(-r) + " Q0 " + f(-r + bend) + " " + f(len / 2) + " " + f(-r) + " A" + f(r) + " " + f(r) + " 0 0 1 " + f(len / 2) + " " + f(r) + " Q0 " + f(r + bend) + " " + f(-len / 2) + " " + f(r) + " A" + f(r) + " " + f(r) + " 0 0 1 " + f(-len / 2) + " " + f(-r) + " Z";
  g += '<path d="' + d + '" fill="' + ROD + '" stroke="' + INK + '" stroke-width="' + f(Math.max(1.6, r * 0.18)) + '"/>';
  g += '<path d="M' + f(-len / 2 + r) + ' ' + f(-r * 0.45 + bend * 0.7) + ' Q0 ' + f(-r * 0.45 + bend) + ' ' + f(len / 2 - r) + ' ' + f(-r * 0.45) + '" stroke="#fff" stroke-width="' + f(r * 0.35) + '" fill="none" stroke-linecap="round" opacity=".9"/>';
  g += '<path d="M' + f(-len / 2 + r) + ' ' + f(r * 0.55 + bend * 0.7) + ' Q0 ' + f(r * 0.55 + bend) + ' ' + f(len / 2 - r) + ' ' + f(r * 0.55) + '" stroke="' + RODD + '" stroke-width="' + f(r * 0.4) + '" fill="none" stroke-linecap="round"/>';
  if (o.dots) for (var i = 0; i < 9; i++) g += circle(-len / 2 + r + (len - 2 * r) * (i + 0.5) / 9, Math.sin(i * 1.7) * r * 0.3, r * 0.22, HORM, false, 0);
  if (o.glow) g += '<ellipse cx="0" cy="0" rx="' + f(len * 0.7) + '" ry="' + f(r * 4) + '" fill="url(#glowO)" opacity="' + f(o.glow * (0.6 + 0.3 * Math.sin(t * 5))) + '"/>';
  return G(x, y, 1, g, rot || 0);
}
// عود كبريت
function match(x, y, len, rot, t, lit) {
  var g = R(-len / 2, -9, len, 18, "#e8c58f", 2.4, 3) + '<rect x="' + f(-len / 2) + '" y="-9" width="' + f(len) + '" height="18" fill="url(#hatch)" opacity=".5"/>';
  g += E(len / 2 + 6, 0, 18, 14, "#b8483e", 2.4) + E(len / 2 + 2, -4, 6, 4, "#e58a7e", 0);
  if (lit) g += G(len / 2 + 22, -6, 1, '<path d="M0 0 C-6 -24 10 -34 4 -56 C22 -36 26 -14 14 0 Z" fill="#f2c14e" stroke="' + INK + '" stroke-width="2"/>', -90 + Math.sin(t * 9) * 6);
  return G(x, y, 1, g, rot || 0);
}
// مسطرة (طول بالبكسل، n تقسيمات)
function ruler(x, y, w, n, k, lab) {
  if (k <= 0) return ""; var g = R(0, 0, w, 40, "#f2e2b8", 2.4, 4);
  for (var i = 0; i <= n; i++) g += line(i * w / n, 0, i * w / n, i % 5 ? 12 : 22, INK, 2);
  if (lab) for (var j = 0; j <= n; j += 5) g += T(ar(j / 5), j * w / n, 36, 14, INK, 800);
  return G(x, y, 1, op(k, g));
}

// ── الدراع من جوه (الكتف شمال، الكوع يمين، الساعد طالع لفوق) ──
// o: mark 0..1 (منطقة الحطة منورة)، rod 0..1 (العود باين تحت الجلد)، xray 0..1، needle 0..1 (الإبرة داخلة)، band 0..1 (لزقة)، cut 0..1 (فتحة وطلوع العود)، pen (إيد بتكتب: علامة الإيد التانية)
function armBig(x, y, s, t, o) {
  o = o || {}; var g = "", b = Math.sin(t * 1.6) * 2;
  // دراع حقيقي: الدراع اللي فوق + الكوع + الساعد في خط واحد، والكف مفتوح ناحيتنا
  var ARM = "M-330 -84 C-220 -100 -80 -108 40 -94 C120 -86 168 -78 196 -86 C204 -150 208 -230 222 -300 L288 -304 C298 -220 314 -120 312 -20 C312 40 280 80 230 86 C120 96 -40 108 -200 104 C-260 102 -300 100 -330 98 Z";
  var PALM = "M220 -302 C206 -336 204 -378 212 -410 L298 -414 C306 -384 304 -340 290 -304 Z";
  g += '<defs><linearGradient id="armG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f8d9c1"/><stop offset=".6" stop-color="#f2c7a6"/><stop offset="1" stop-color="#e2ab8b"/></linearGradient></defs>';
  // الصوابع (ورا الكف) والإبهام
  var FG = [[224, -408, 19, 66, -8], [245, -412, 20, 80, -2], [266, -412, 20, 76, 4], [286, -408, 18, 60, 10]], fing = "";
  FG.forEach(function (q, i) {
    var w = q[2], h = q[3] + Math.sin(t * 1.4 + i) * 1.5;
    var d = "M" + f(-w / 2) + " 6 L" + f(-w / 2) + " " + f(-h + w / 2) + " A" + f(w / 2) + " " + f(w / 2) + " 0 0 1 " + f(w / 2) + " " + f(-h + w / 2) + " L" + f(w / 2) + " 6 Z";
    fing += G(q[0], q[1], 1, '<path d="' + d + '" fill="url(#armG)" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>' + '<path d="M' + f(-w * 0.32) + ' ' + f(-h * 0.36) + ' q' + f(w * 0.32) + ' 4 ' + f(w * 0.64) + ' 0 M' + f(-w * 0.32) + ' ' + f(-h * 0.66) + ' q' + f(w * 0.32) + ' 3 ' + f(w * 0.64) + ' 0" stroke="' + SKINS + '" stroke-width="1.8" fill="none"/>' + '<path d="M' + f(-w * 0.3) + ' ' + f(-h + w * 0.9) + ' A' + f(w * 0.3) + ' ' + f(w * 0.3) + ' 0 0 1 ' + f(w * 0.3) + ' ' + f(-h + w * 0.9) + '" stroke="#f7e3d6" stroke-width="2" fill="none"/>', q[4]);
  });
  g += fing;
  g += '<path d="M214 -340 C196 -352 182 -376 176 -404 C174 -416 186 -420 192 -410 C200 -392 210 -378 222 -370 Z" fill="url(#armG)" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>';
  // الدراع
  g += '<path d="' + ARM + '" fill="url(#armG)" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>';
  // تظليل ناعم جوه حدود الدراع
  g += clipD(ARM, '<path d="M-330 104 C-200 112 -40 112 120 100 C220 92 300 70 318 -20" stroke="#c98b6c" stroke-width="34" fill="none" opacity=".35"/>' +
    '<path d="M318 -20 C318 -120 304 -220 292 -304" stroke="#c98b6c" stroke-width="22" fill="none" opacity=".3"/>' +
    '<path d="M-300 -76 C-200 -90 -60 -96 60 -82" stroke="#fff" stroke-width="16" fill="none" opacity=".28"/>' +
    '<path d="M228 -260 C224 -200 226 -130 236 -70" stroke="#fff" stroke-width="10" fill="none" opacity=".25"/>');
  // الكف
  g += '<path d="' + PALM + '" fill="url(#armG)" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>';
  g += '<path d="M222 -380 C246 -372 272 -376 296 -390 M226 -360 C246 -356 262 -350 276 -336 M226 -334 C238 -360 244 -384 252 -404" stroke="' + SKINS + '" stroke-width="2" fill="none"/>';
  g += '<path d="M226 -308 q30 6 60 -2 M228 -316 q28 5 56 -2" stroke="' + SKINS + '" stroke-width="1.8" fill="none"/>';   // تنيات الرسغ
  // تفاصيل: تنية الكوع، خط العضلة الداخلي، وعروق خفيفة في الساعد
  g += '<path d="M200 -72 q22 12 52 2 M206 -58 q18 8 38 2" stroke="' + SKINS + '" stroke-width="2.4" fill="none"/>';
  g += '<path d="M-220 46 C-80 58 60 54 186 34" stroke="' + SKINS + '" stroke-width="2.2" fill="none" opacity=".7"/>';
  g += '<path d="M-180 -40 C-60 -52 60 -50 160 -40" stroke="' + SKINS + '" stroke-width="1.8" fill="none" opacity=".45"/>';
  g += '<path d="M246 -110 C244 -170 250 -230 256 -290 M246 -170 C262 -200 270 -240 272 -290" stroke="#8fa7c4" stroke-width="2.2" fill="none" opacity=".55"/>';
  // الكم
  g += shape("M-360 -110 L-250 -104 C-236 -40 -236 40 -250 112 L-360 118 Z", BLOUSE, true, 2.6) + '<path d="M-252 -104 C-238 -40 -238 40 -252 112" stroke="' + BLOUSED + '" stroke-width="6" fill="none"/>';
  // منطقة الحطة: حوالي تمانية سنتي فوق الكوع من جوه
  var rx = 40, ry = 30;
  if ((o.mark || 0) > 0) g += op(o.mark, '<ellipse cx="' + rx + '" cy="' + ry + '" rx="120" ry="44" fill="url(#glowO)" opacity="' + f(0.55 + 0.25 * Math.sin(t * 4)) + '"/><ellipse cx="' + rx + '" cy="' + ry + '" rx="100" ry="34" fill="none" stroke="' + ORANGE + '" stroke-width="3" stroke-dasharray="9 7"/>');
  if ((o.rod || 0) > 0) g += op(o.rod * 0.85, '<path d="M' + (rx - 60) + ' ' + (ry + 4) + ' L' + (rx + 60) + ' ' + (ry - 2) + '" stroke="' + SKINS + '" stroke-width="12" stroke-linecap="round"/><path d="M' + (rx - 58) + ' ' + (ry + 1) + ' L' + (rx + 58) + ' ' + (ry - 5) + '" stroke="#f7d7bd" stroke-width="4" stroke-linecap="round"/>');
  if ((o.xray || 0) > 0) g += op(o.xray, clipD("M" + (rx - 110) + " " + ry + " a110 70 0 1 0 220 0 a110 70 0 1 0 -220 0 Z", R(rx - 120, ry - 80, 240, 160, "#2c3a44", 0) + '<rect x="' + (rx - 120) + '" y="' + (ry - 80) + '" width="240" height="160" fill="url(#hatchW)"/>' + rodObj(rx, ry, 120, 9, -3, t, { glow: 0.6 })) + '<ellipse cx="' + rx + '" cy="' + ry + '" rx="110" ry="70" fill="none" stroke="' + INK + '" stroke-width="3"/>');
  if ((o.needle || 0) > 0) {
    var p = ease(o.needle), nx = lerp(260, rx + 70, p);
    g += G(nx, ry - 6, 1, R(0, -3, 150, 6, STEEL, 1.6, 2) + R(150, -14, 120, 28, "#e9eef2", 2.4, 6) + R(270, -8, 40, 16, "#7aa6c8", 2, 4) + R(176, -14, 22, 28, "#7aa6c8", 2, 3), -4);
  }
  if ((o.band || 0) > 0) g += G(rx + 60, ry - 4, pop(o.band), R(-50, -20, 100, 40, "#e8c39e", 2.4, 18) + R(-18, -16, 36, 32, "#f6e3cf", 1.8, 6) + '<path d="M-44 -10 h12 M-44 0 h12 M-44 10 h12 M32 -10 h12 M32 0 h12 M32 10 h12" stroke="#c9a37e" stroke-width="2"/>', -4);
  if ((o.cut || 0) > 0) {
    var c = ease(o.cut);
    g += line(rx + 54, ry - 10, rx + 66, ry + 6, BLOOD, 3);
    g += op(c, rodObj(rx + 60 + c * 70, ry - 2 - c * 40, 120, 9, -18 * c, t, {}));
    g += G(rx + 160 + c * 70, ry - 60 - c * 40, 1, R(-70, -6, 70, 12, STEEL, 2, 4) + R(-130, -10, 60, 20, "#8a8f96", 2, 6) + '<path d="M0 -6 L18 -2 L0 6 Z" fill="' + STEEL + '" stroke="' + INK + '" stroke-width="1.6"/>', -18 * c);
  }
  return G(x, y + b, s, g);
}

// ── قطاع الجلد بالكبسولة (من الجنب): السطح عند y=0، الطبقات لتحت، العرض -300..300 ──
// o: rod 0..1، slide 0..1 (العود داخل مع الإبرة)، needle 0..1، numb 0..1 (البنج)، rel 0..1 (الهرمون بيخرج للدم)، cut 0..1 (فتحة والعود طالع)، tent (رفع الجلد)، band 0..1، lab 0..1 (أسماء الطبقات)
function armSec(x, y, s, t, o) {
  o = o || {}; var g = "", W = 300, ten = (o.tent || 0) * 10;
  var top = "M-300 0 Q0 " + f(-ten) + " 300 0";
  g += shape(top + " L300 22 Q0 " + f(22 - ten) + " -300 22 Z", EPI, true, 2.6);
  g += shape("M-300 22 Q0 " + f(22 - ten) + " 300 22 L300 96 L-300 96 Z", DERM, false, 2.6);
  for (var i = 0; i < 6; i++) g += '<path d="M' + (-270 + i * 100) + ' 92 q16 -40 30 -60 q14 24 26 60" stroke="' + ART + '" stroke-width="2.4" fill="none" opacity=".55"/>';
  g += R(-300, 96, 600, 140, FATY, 2.6);
  for (var j = 0; j < 14; j++) g += circle(-276 + (j % 7) * 92, 126 + Math.floor(j / 7) * 64 + (j % 2) * 12, 24, "#f8e7a6", false, 1.4);
  g += R(-300, 236, 600, 120, MUSC2, 2.6);
  for (var m = 0; m < 9; m++) g += line(-300, 250 + m * 12, 300, 250 + m * 12, "#b4554e", 1.4, ' opacity=".6"');
  g += shape("M-300 356 L300 356 L300 420 L-300 420 Z", BONE, true, 2.6);
  // الوريد والشريان في الدهون
  g += tube([[-300, 200], [-100, 206], [100, 198], [300, 204]], 22, VEIN) + tube([[-300, 222], [0, 226], [300, 222]], 10, ART);
  // البنج
  if ((o.numb || 0) > 0) g += op(o.numb, '<ellipse cx="0" cy="110" rx="' + f(200 * o.numb) + '" ry="' + f(50 * o.numb) + '" fill="#bfe0ec" opacity=".6"/>');
  // العود في أول طبقة الدهون
  var rp = o.slide == null ? 1 : ease(o.slide), rodL = 240, rcx = lerp(260, 0, rp);
  if ((o.rod || 0) > 0 && (o.cut || 0) <= 0) g += op(o.rod, clipD("M-300 96 L300 96 L300 236 L-300 236 Z", rodObj(rcx, 118, rodL, 12, 0, t, { glow: o.rel ? 0.5 : 0, dots: o.rel })));
  // الهرمون بيخرج للدم وبيمشي في الوريد
  if ((o.rel || 0) > 0) {
    for (var q = 0; q < 10; q++) { var pp = (t * 0.5 + q / 10) % 1, sx = -100 + (q % 5) * 50; g += op(o.rel * Math.sin(pp * Math.PI), circle(sx + Math.sin(q + t) * 6, 130 + pp * 70, 5, HORM, false, 1.2)); }
    g += op(o.rel, flow([[-300, 202], [300, 202]], t, 10, HORM, 0.25, 5));
  }
  // الإبرة
  if ((o.needle || 0) > 0) {
    var np = ease(o.needle), back = o.out ? ease(o.out) : 0, tipx = lerp(300, -110, np) + back * 380;
    g += G(tipx, 112, 1, '<path d="M0 0 L20 -6 L400 -6 L400 6 L20 6 Z" fill="' + STEEL + '" stroke="' + INK + '" stroke-width="2"/>' + line(30, -2, 390, -2, "#fff", 2, ' opacity=".7"'), -9);
  }
  // الفتحة والعود طالع منها
  if ((o.cut || 0) > 0) {
    var c = ease(o.cut);
    g += '<path d="M-130 -2 L-120 ' + f(30 + 10 * c) + ' L-110 -2 Z" fill="' + BLOOD + '" stroke="' + INK + '" stroke-width="2"/>';
    g += G(-120 - c * 40, 60 - c * 110, 1, rodObj(120, 0, rodL, 12, 0, t, {}), -c * 32);
    g += G(-190 - c * 40, -10 - c * 110, 1, R(-110, -5, 110, 10, STEEL, 2, 4) + line(0, -5, 18, 0, INK, 2) + line(0, 5, 18, 0, INK, 2), -c * 32);
  }
  if ((o.band || 0) > 0) g += G(-120, -14, pop(o.band), R(-70, -18, 140, 30, "#e8c39e", 2.4, 14) + R(-24, -16, 48, 26, "#f6e3cf", 1.8, 6));
  if ((o.lab || 0) > 0) {
    g += label(-200, 10, -200, -80, "الجلد", INK, o.lab, 22) + label(200, 160, 200, -80, "الدهون", OLIVE, o.lab - 0.3, 22) + label(-200, 296, -200, 470, "العضلة", ORANGE, o.lab - 0.6, 22);
  }
  return G(x, y, s, g);
}

// ── ست من قدام (الست رقم ٢ من قدام) بشباك أشعة: المخ والغدة، الوريد من الدراع، والحوض ──
// o: xray 0..1، dots 0..1 (الهرمون من الدراع للمخ)، msg 0..1 (رسالة من المخ للمبيض)، ovOff 0..1 (المبيض بيرتاح)، rodG (الكبسولة منورة في الدراع)
function bodyW(x, y, s, t, o) {
  o = o || {}; var g = "", b = Math.sin(t * 1.8) * 2;
  // الرجلين والبنطلون الواسع
  g += shape("M-70 300 L-96 760 L-14 760 L-4 330 Z", TROUSD, true, 2.6) + shape("M70 300 L96 760 L14 760 L4 330 Z", TROUS, true, 2.6);
  g += E(-56, 772, 36, 14, SKINB, 2.4) + E(56, 772, 36, 14, SKINB, 2.4);
  // الدراعات
  g += tube([[-104, -10], [-128, 150], [-140, 290]], 44, BLOUSED) + circle(-140, 310, 22, SKINB, false, 2.4);
  g += tube([[104, -10], [128, 150], [140, 290]], 44, BLOUSE) + circle(140, 310, 22, SKINB, false, 2.4);
  // الجسم (البلوزة)
  g += shape("M-110 -30 Q0 -60 110 -30 L100 320 Q0 340 -100 320 Z", BLOUSE, true, 2.8) + '<path d="M-14 -46 L0 -14 L14 -46" stroke="' + INK + '" stroke-width="2" fill="none"/>';
  // الراس والرقبة والشعر
  g += '<path d="M-74 -150 C-90 -250 90 -250 74 -150 L84 20 L-84 20 Z" fill="' + HAIRS + '" stroke="' + INK + '" stroke-width="2.4"/>';
  g += R(-20, -80, 40, 40, SKINB, 2.4);
  g += E(0, -150, 64, 78, SKINB, 2.8);
  g += '<path d="M-66 -170 C-60 -240 60 -246 68 -170 C40 -206 0 -214 -30 -196 C-46 -186 -56 -176 -66 -170 Z" fill="' + HAIRS + '" stroke="' + INK + '" stroke-width="2"/>';
  var bl = Math.abs(Math.sin(t * 0.8)) > 0.97 ? 0.2 : 1;
  g += E(-24, -140, 6, 8 * bl, INK, 0) + E(24, -140, 6, 8 * bl, INK, 0) + '<path d="M-36 -156 q12 -6 24 0 M12 -156 q12 -6 24 0" stroke="' + HAIRS + '" stroke-width="3" fill="none"/>';
  g += '<path d="M-4 -126 q4 10 8 0" stroke="' + SKINS + '" stroke-width="2.6" fill="none"/>' + '<path d="M-16 -104 q16 12 32 0" stroke="#b8434f" stroke-width="3.4" fill="none" stroke-linecap="round"/>';
  g += circle(-40, -124, 9, "#f0a58e", false, 0).replace("<circle", '<circle opacity=".6"') + circle(40, -124, 9, "#f0a58e", false, 0).replace("<circle", '<circle opacity=".6"');
  // الأشعة
  var xr = o.xray || 0;
  if (xr > 0) {
    var X = "";
    // المخ والغدة
    X += clipD("M0 -196 m-52 0 a52 34 0 1 0 104 0 a52 34 0 1 0 -104 0 Z", E(0, -196, 52, 34, "#2c3a44", 0) + E(0, -200, 44, 26, "#e9b8c0", 2) + '<path d="M-30 -206 q10 -12 20 0 q10 -12 20 0 q10 -12 20 0 M-34 -192 q12 -8 22 0 q12 -8 22 0 q12 -8 22 0" stroke="#b8707c" stroke-width="2" fill="none"/>' + circle(0, -176, 7, HORM, false, 2));
    X += '<ellipse cx="0" cy="-196" rx="52" ry="34" fill="none" stroke="' + INK + '" stroke-width="2.4"/>';
    // الحوض: الرحم والقنوات والمبايض
    X += E(0, 250, 96, 66, "#2c3a44", 2.4);
    X += shape("M-30 220 C-36 196 36 196 30 220 C30 250 14 270 8 290 L-8 290 C-14 270 -30 250 -30 220 Z", MUSW2, false, 2);
    X += tube([[-26, 214], [-56, 204], [-74, 222]], 6, MUSW2) + tube([[26, 214], [56, 204], [74, 222]], 6, MUSW2);
    var off = o.ovOff || 0;
    X += E(-70, 240, 14, 10, off > 0.5 ? "#c9b9b4" : "#f1d2c8", 2) + E(70, 240, 14, 10, off > 0.5 ? "#c9b9b4" : "#f1d2c8", 2);
    if (off > 0) X += zzz(80, 210, t, off, "#fff");
    // الوريد من الدراع اليمين (الشمال بتاعتها) للقلب والمخ وللحوض
    var VP = [[128, 120], [116, 30], [60, -10], [10, -40], [6, -110], [0, -176]], VP2 = [[10, -40], [18, 80], [20, 180], [60, 236]];
    X += op(0.8, '<path d="' + smooth(VP) + '" stroke="' + VEIN + '" stroke-width="7" fill="none"/><path d="' + smooth(VP2) + '" stroke="' + ART + '" stroke-width="6" fill="none"/>');
    X += G(18, 20, 1, '<path d="M0 10 C-22 -6 -16 -26 0 -16 C16 -26 22 -6 0 10 Z" fill="' + ART + '" stroke="' + INK + '" stroke-width="2"/>', 0);
    if ((o.dots || 0) > 0) X += op(o.dots, flow(VP, t, 6, HORM, 0.35, 5) + flow(VP2, t, 5, HORM, 0.3, 4.5));
    X += rodObj(130, 130, 34, 4, 80, t, { glow: o.rodG || 0.4 });
    g += op(xr, X);
  }
  if ((o.msg || 0) > 0) {
    var mp = ease(o.msg), MP = [[30, -176], [150, -60], [170, 120], [80, 236]], q = along(MP, mp);
    g += '<path d="' + smooth(MP) + '" stroke="' + ORANGE + '" stroke-width="3" stroke-dasharray="8 7" fill="none" opacity=".8"/>';
    g += G(q[0], q[1], 1, R(-22, -15, 44, 30, "#fff", 2.4, 4) + '<path d="M-22 -15 L0 4 L22 -15" stroke="' + INK + '" stroke-width="2" fill="none"/>');
  }
  return G(x, y + b, s, g);
}

// ── الرحم من قدام (قطاع): الجدار، البطانة، القنوات، المبايض، عنق الرحم ──
// o: egg 0..1 (بويضة من المبيض الشمال للقناة)، rest 0..1 (المبيض نايم)، gel 0..1 (إفرازات تقيلة على الباب)، sperm 0..1، lin 1 = سميكة → 0.3 رفيعة، rejOn (حاجة مش لاقية تتثبت)
function uterusF(x, y, s, t, o) {
  o = o || {}; var g = "";
  var tubeL = [[-120, -150], [-180, -176], [-232, -150], [-246, -96]], tubeR = tubeL.map(function (q) { return [-q[0], q[1]]; });
  g += tube(tubeL, 18, MUSW2) + tube(tubeR, 18, MUSW2);
  for (var k = 0; k < 5; k++) g += line(-246, -96, -262 + k * 8, -70 + Math.abs(k - 2) * 3, INK, 2.2) + line(246, -96, 262 - k * 8, -70 + Math.abs(k - 2) * 3, INK, 2.2);
  var rest = o.rest || 0;
  [-1, 1].forEach(function (sd) {
    var ox = sd * 190, oy = -70;
    g += E(ox, oy, 44, 30, rest > 0.4 ? "#d9cbc6" : "#f1d2c8", 2.6) + circle(ox - 12, oy - 4, 9, "#fbe6dc", false, 1.6) + circle(ox + 14, oy + 6, 7, "#fbe6dc", false, 1.6);
    g += '<path d="M' + (sd * 150) + ' -78 L' + (sd * 118) + ' -110" stroke="' + INK + '" stroke-width="2" stroke-dasharray="4 3"/>';
  });
  if (rest > 0) g += zzz(-160, -120, t, rest, BLUE) + zzz(220, -120, t + 1, rest, BLUE);
  var OUT = "M-130 -150 C-126 -214 126 -214 130 -150 C138 -60 100 40 46 96 C36 106 34 120 34 150 L34 210 L-34 210 L-34 150 C-34 120 -36 106 -46 96 C-100 40 -138 -60 -130 -150 Z";
  g += R(-30, 206, 60, 70, "#e7b3ad", 2.4, 6) + '<rect x="-30" y="206" width="60" height="70" fill="url(#hatch)" opacity=".4"/>';
  g += shape(OUT, MUSW2, true, 3);
  for (var i = 0; i < 7; i++) { var a = -2.6 + i * 0.75; g += '<path d="M' + f(Math.cos(a) * 118) + ' ' + f(-60 + Math.sin(a) * 110) + ' q10 8 4 22" stroke="' + MUSWD2 + '" stroke-width="2" fill="none" opacity=".6"/>'; }
  // التجويف والبطانة
  var lin = o.lin == null ? 1 : o.lin, th = 8 + 22 * lin;
  var CAV = "M-96 -150 C-92 -184 92 -184 96 -150 C100 -80 60 20 14 70 L14 140 L-14 140 L-14 70 C-60 20 -100 -80 -96 -150 Z";
  g += '<path d="' + CAV + '" fill="' + LIN + '" stroke="' + INK + '" stroke-width="2.4"/>';
  var IN = "M" + f(-96 + th) + " -150 C" + f(-92 + th) + " " + f(-184 + th) + " " + f(92 - th) + " " + f(-184 + th) + " " + f(96 - th) + " -150 C" + f(100 - th) + " -80 " + f(60 - th * 0.7) + " 20 8 " + f(70 - th * 0.3) + " L-8 " + f(70 - th * 0.3) + " C" + f(-60 + th * 0.7) + " 20 " + f(-100 + th) + " -80 " + f(-96 + th) + " -150 Z";
  g += '<path d="' + IN + '" fill="#fbe9ea" stroke="' + INK + '" stroke-width="1.8"/>';
  for (var v = 0; v < 8; v++) { var vy = -150 + v * 26; g += op(lin, '<path d="M' + f(-92 + v * 6) + ' ' + vy + ' q' + f(th * 0.5) + ' 6 ' + f(th * 0.8) + ' 0 M' + f(92 - v * 6) + ' ' + vy + ' q' + f(-th * 0.5) + ' 6 ' + f(-th * 0.8) + ' 0" stroke="#a23a52" stroke-width="2" fill="none"/>'); }
  // البويضة
  if ((o.egg || 0) > 0) { var EP = [[-190, -70], [-246, -96], [-232, -150], [-180, -176], [-140, -160]], q = along(EP, ease(o.egg)); g += circle(q[0], q[1], 14, "#fdf3d8", false, 2.4) + circle(q[0], q[1], 6, "#e6b85c", false, 1.4); }
  // الإفرازات التقيلة على باب الرحم + الحيوانات المنوية
  if ((o.gel || 0) > 0) g += op(o.gel, R(-30, 150, 60, 70, GEL, 2.4, 10) + '<rect x="-30" y="150" width="60" height="70" rx="10" fill="url(#hatch)" opacity=".5"/>' + '<path d="M-24 166 q12 8 24 0 q12 -8 24 0 M-24 186 q12 8 24 0 q12 -8 24 0 M-24 206 q12 8 24 0 q12 -8 24 0" stroke="#6fa891" stroke-width="2" fill="none"/>');
  if ((o.sperm || 0) > 0) for (var m = 0; m < 6; m++) {
    var ph = (t * 0.6 + m / 6) % 1, sy = 330 - ph * 110, sxx = -24 + (m % 3) * 24 + Math.sin(t * 6 + m) * 4;
    if (sy < 226) sy = 226 + (226 - sy);
    g += op(o.sperm, G(sxx, sy, 1, E(0, 0, 6, 8, "#fbfaf2", 1.6) + '<path d="M0 8 q6 8 0 16 q-6 8 0 16" stroke="' + INK + '" stroke-width="1.6" fill="none"/>'));
  }
  return G(x, y, s, g);
}

// ── الدكتورة (من الجنب، وشها لليمين): طرحة كحلي، بالطو أبيض، سماعة، بنطلون سكراب ──
function docW(x, y, s, t, o) {
  o = o || {}; var g = "", b = Math.sin(t * 2) * 1.5;
  g += shape("M-26 -270 L-34 -12 L-2 -12 L4 -200 Z", SCRBD, true, 2.4) + E(-16, -8, 24, 9, "#f4efe0", 2);
  g += shape("M-10 -270 L32 -270 L36 -12 L4 -12 Z", SCRB, true, 2.4) + E(24, -8, 26, 9, "#f4efe0", 2);
  var u = "";
  u += shape("M-36 -420 Q0 -436 36 -420 L54 -190 Q2 -176 -52 -190 Z", COATW, false, 2.6) + line(8, -420, 12, -190, COATD, 2);
  u += R(18, -330, 26, 30, COATW, 1.8, 3);
  u += '<path d="M-6 -414 C-26 -380 -20 -330 4 -318 C24 -330 30 -380 18 -414" stroke="#2f3a44" stroke-width="3" fill="none"/>' + circle(4, -316, 7, "#9aa3ab", false, 1.8);
  // الدراع
  var H = o.hand || [40, -260];
  u += tube([[2, -404], [24, -330], H], 24, COATW) + circle(H[0] + 4, H[1], 11, SKINB, false, 2);
  // الراس بالطرحة
  u += shape("M-38 -470 C-46 -530 40 -546 50 -482 C54 -456 44 -430 30 -418 L-36 -412 C-48 -430 -46 -452 -38 -470 Z", HIJ, false, 2.4);
  u += shape("M8 -506 C34 -506 46 -486 44 -462 C42 -444 32 -432 16 -432 C4 -432 -2 -446 -2 -466 C-2 -490 0 -504 8 -506 Z", SKINB, false, 2.2);
  u += '<path d="M44 -474 q8 6 2 12" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2"/>';
  u += '<path d="M-34 -414 C-10 -400 30 -404 38 -420 L46 -400 C20 -384 -20 -386 -42 -398 Z" fill="' + HIJD + '" stroke="' + INK + '" stroke-width="2"/>';
  u += circle(28, -476, 3.6, INK, false, 0) + '<rect x="18" y="-484" width="20" height="14" rx="4" fill="none" stroke="' + INK + '" stroke-width="1.8"/>';
  u += o.smile ? '<path d="M22 -452 q8 7 15 -1" stroke="#b8434f" stroke-width="3" fill="none" stroke-linecap="round"/>' : line(24, -450, 34, -451, "#b8434f", 3);
  g += '<g transform="translate(0 ' + f(b) + ')">' + u + '</g>';
  return G(x, y, s, g);
}

// ── أيقونة ست صغيرة (للألف ست) ──
function womanIcon(x, y, s, col) { return G(x, y, s, circle(0, -12, 6, col, false, 0) + '<path d="M-8 12 L-5 -4 Q0 -8 5 -4 L8 12 Z" fill="' + col + '"/>'); }
// ميزان كفتين (lean موجب = الشمال أتقل)
function balance(x, y, s, lean, t, Lin, Rin) {
  var a = lean * 12, g = R(-8, -180, 16, 200, WOOD, 2.4, 4) + R(-70, 14, 140, 20, WOOD, 2.4, 6) + circle(0, -184, 12, ORANGE, false, 2.4);
  var arm = line(-160, 0, 160, 0, INK, 6), lx = -150, rx = 150;
  var pan = function (px, inner) { return line(px - 50, 70, px, 0, INK, 2) + line(px + 50, 70, px, 0, INK, 2) + '<path d="M' + (px - 70) + ' 70 Q' + px + ' 120 ' + (px + 70) + ' 70 Z" fill="#d8c59c" stroke="' + INK + '" stroke-width="2.4"/>' + G(px, 66, 1, inner); };
  g += G(0, -184, 1, arm + '<g transform="rotate(' + f(-a) + ' ' + lx + ' 0)"></g>', a);
  var dl = Math.sin(a * Math.PI / 180) * 150;
  g += G(0, -184, 1, '<g transform="rotate(' + f(a) + ')">' + line(-160, 0, 160, 0, INK, 7) + '</g>' + G(lx, -dl, 1, pan(0, Lin)) + G(rx, dl, 1, pan(0, Rin)));
  return G(x, y, s, g);
}
// تقويم بيتقلب (ورقة) فوقه السنة
function calFlip(x, y, s, txt, t, k) { if (k <= 0) return ""; return G(x, y, s * pop(k), card(-90, -80, 180, 170) + R(-90, -80, 180, 48, ORANGE, 2.6, 14) + circle(-50, -84, 8, INK, false, 0) + circle(50, -84, 8, INK, false, 0) + T(txt, 0, 50, 54, INK, 900)); }
// درع
function shield(x, y, s, col, t) { return G(x, y, s, shape("M0 -110 L90 -76 C90 10 60 70 0 110 C-60 70 -90 10 -90 -76 Z", col, true, 3) + '<path d="M0 -84 L64 -60 C64 4 42 50 0 80" stroke="#fff" stroke-width="4" fill="none" opacity=".5"/>'); }
// خريطة فنلندا مبسطة
function mapFI(x, y, s, k, t) {
  if (k <= 0) return ""; var d = "M-30 -230 L10 -250 L40 -220 L30 -170 L70 -120 L80 -40 L110 20 L90 90 L120 150 L80 210 L-10 240 L-90 220 L-110 170 L-80 110 L-60 40 L-20 -20 L-40 -80 L-90 -140 L-70 -180 L-30 -190 Z";
  return G(x, y, s * pop(k), shape(d, "#cfe0d2", true, 3) + circle(-40, 200, 10, ORANGE, false, 2.4) + T("هلسنكي", -40, 180, 20, INK, 800) + ring(-40, 200, 22, t, 1));
}
// إيد بتشاور / بتدوس (الصباع عند 0,0)
function tapHand(x, y, s, press) { var p = press ? 6 : 0; return G(x, y + p, s, shape("M-10 0 C-14 -4 -14 -10 -10 -14 L-8 -60 C-8 -72 10 -72 10 -60 L10 -30 L40 -26 C56 -24 62 -10 58 10 L50 70 L-20 70 L-40 20 C-46 6 -34 -2 -24 6 Z", SKINB, false, 2.6) + '<path d="M10 -20 L10 0 M30 -22 L30 -2" stroke="' + SKINS + '" stroke-width="2" fill="none"/>'); }
// أم بترضّع: الست رقم ٢ قاعدة وفي حضنها بيبي
function nursing(x, y, s, t) {
  // الأم قاعدة وشايلة البيبي في حضنها بالعرض: راسه في تنية كوعها ووشه لفوق ناحية وشها، ودراعها لافف تحته
  var g = mama(0, 0, 1, t, { smile: 1, hand: [92, -170] }), br = Math.sin(t * 2) * 1.5, bb = "";
  bb += G(114, -198 + br, 1, E(0, 0, 68, 28, ONES, 2.6) + '<ellipse cx="0" cy="0" rx="68" ry="28" fill="url(#hatch)" opacity=".35"/>' + '<path d="M-38 -24 q10 24 0 48" stroke="' + ONESD + '" stroke-width="3" fill="none"/>', 6);
  bb += E(182, -188 + br, 13, 10, SKINB, 2.2);
  bb += G(42, -214 + br, 0.6, '<g transform="scale(-1 1)">' + babyHead({ smile: 1 }, t) + '</g>', 30);
  // دراع الأم اللي قدام لافف تحت البيبي، والكف على ضهره
  bb += tube([[88, -170], [130, -174], [168, -188]], 22, BLOUSE) + '<path d="M166 -202 q20 -4 24 10 q-8 12 -24 8 Z" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2.2"/>';
  g += bb;
  return G(x, y, s, g) + heart(x + 40 * s, y - 380 * s + Math.sin(t * 3) * 6, 1.3 * s, "#c8323a");
}

// ════════════════ المشاهد ════════════════
// 0: عود صغير قد عود الكبريت… يتحط تحت جلد دراعك ويمنع الحمل تلات سنين!
shot(0, camMove([320, 540, 1.0], [320, 520, 1.08]), function (u, d, t) {
  var s = paper();
  s += match(320, 300, 260, 0, t, u > 0.3) + op(ease((u - 0.6) / 0.5), rodObj(320, 380, 260, 12, 0, t, { glow: 0.4 }));
  s += op(ease((u - 0.9) / 0.4), T("=", 320, 352, 40, ORANGE, 900));
  s += armBig(330, 730, 0.78, t, { mark: ease((u - 1.8) / 0.5), rod: ease((u - 2.2) / 0.6) });
  s += calFlip(500, 890, 0.7, ar(3), t, (u - 3.4) / 0.4) + tag("سنين", 380, 900, (u - 3.6) / 0.4, ORANGE, 28);
  return s;
});
// 1: طب إزاي حتة صغيرة كده تعمل كل ده من غير ما تحسي بيها؟
shot(1, camMove([320, 560, 1.0], [320, 540, 1.1]), function (u, d, t) {
  var s = paper() + armBig(290, 640, 0.82, t, { rod: 1, mark: 0.5 });
  s += qMark(460, 600, (u - 0.4) / 0.4, t, 0.9) + qMark(170, 360, (u - 1.2) / 0.4, t, 0.6);
  s += tag("مش حاسة بيها؟", 320, 880, (u - 1.8) / 0.4, ORANGE, 32);
  return s;
});
// 2: الكبسولة دي عود بلاستيك مرن، طوله أربعة سنتي وتخنه اتنين مللي بس.
shot(2, camMove([320, 540, 1.0], [320, 520, 1.08]), function (u, d, t) {
  var s = paper(), L = 400, r = 20;
  s += rodObj(320, 470, L, r, Math.sin(t * 1.2) * 3, t, { bend: u < 2 ? 18 : 6 });
  s += tag("مرن", 320, 340, (u - 0.8) / 0.4, OLIVE, 34);
  s += ruler(120, 540, L, 20, ease((u - 1.6) / 0.4), true) + nb("٤ سم", 320, 650, (u - 2.0) / 0.4, 26);
  s += inset(320, 830, 110, '<rect x="-120" y="-120" width="240" height="240" fill="' + PAPER + '"/>' + circle(0, 0, 50, ROD, false, 3) + circle(-12, -12, 14, "#fff", false, 0) + arrow(-90, 0, -54, 0, ORANGE, 3, 1) + arrow(90, 0, 54, 0, ORANGE, 3, 1) + T("٢ مم", 0, 90, 26, ORANGE, 900), (u - 2.8) / 0.4);
  return s;
});
// 3: جواها هرمون اسمه إيتونوجستريل، شبه هرمون البروجسترون اللي جسمك بيعمله.
shot(3, camMove([320, 540, 1.0], [320, 540, 1.06]), function (u, d, t) {
  var s = paper() + rodObj(320, 320, 440, 34, 0, t, { dots: 1, glow: ease((u - 0.3) / 0.5) });
  var mol = function (x, y, col, k) { var g = ""; for (var i = 0; i < 4; i++) { var hx = x + (i % 2) * 52 + Math.floor(i / 2) * 26 - 50, hy = y + Math.floor(i / 2) * 46 - 22, d = ""; for (var j = 0; j < 6; j++) { var a = j / 6 * 6.283 + 0.52; d += (j ? "L" : "M") + f(hx + Math.cos(a) * 30) + " " + f(hy + Math.sin(a) * 30); } g += '<path d="' + d + 'Z" fill="' + col + '" stroke="' + INK + '" stroke-width="2.6"/>'; } return pbub(0, 0, k, g); };
  s += G(190, 600, 1, mol(0, 0, "#f6d7b0", (u - 0.8) / 0.4)) + T("إيتونوجستريل", 190, 720, 26, ORANGE, 900).replace("<text", '<text opacity="' + f(clamp((u - 1.0) / 0.3)) + '"');
  s += G(460, 600, 1, mol(0, 0, "#f3e2c0", (u - 2.4) / 0.4)) + T("البروجسترون", 460, 720, 26, BLUE, 900).replace("<text", '<text opacity="' + f(clamp((u - 2.6) / 0.3)) + '"');
  s += T("≈", 325, 620, 70, INK, 900).replace("<text", '<text opacity="' + f(clamp((u - 2.8) / 0.3)) + '"') + tag("شبه بعض", 320, 850, (u - 3.2) / 0.4, OLIVE, 32);
  return s;
});
// 4: الدكتورة بتحطها في الجزء الداخلي من الدراع اللي مش بتكتبي بيه.
shot(4, camMove([320, 560, 1.0], [320, 560, 1.05]), function (u, d, t) {
  var s = paper() + armBig(290, 560, 0.82, t, { mark: ease((u - 0.6) / 0.5) });
  s += label(290 + 40 * 0.82, 560 + 30 * 0.82, 180, 760, "الجزء الداخلي", ORANGE, ease((u - 0.8) / 0.5), 24);
  var k = pop((u - 1.6) / 0.4);
  if (k > 0) s += G(470, 860, k, card(-120, -80, 240, 150) + G(-20, 30, 0.9, tapHand(0, 0, 0.8, false) + R(30, -80, 10, 90, "#46698a", 2, 3), -30) + crossMark(70, -30, 0.7, (u - 2.2) / 0.3)) + T("مش بتكتبي بيه", 470, 975, 24, INK, 900).replace("<text", '<text opacity="' + f(clamp((u - 2.2) / 0.3)) + '"');
  return s;
});
// 5: بحقنة بنج موضعي وإبرة مخصوص بتزقها تحت الجلد، والموضوع كله دقيقة أو اتنين.
shot(5, camMove([320, 520, 1.0], [320, 500, 1.06]), function (u, d, t) {
  var s = paper() + armSec(320, 420, 0.95, t, { numb: ease((u - 0.2) / 0.8), rod: 1, slide: (u - 1.6) / 1.6, needle: (u - 1.2) / 1.4, out: (u - 3.2) / 0.8, lab: (u - 0.4) / 0.8 });
  s += tag("بنج موضعي", 180, 260, (u - 0.3) / 0.4, BLUE, 30);
  s += G(470, 820, 0.9, clockCirc(t, (u - 3.6) / 0.4, ease((u - 3.6) / 1.4)));
  return s;
});
function clockCirc(t, k, frac) { if (pop(k) <= 0) return ""; return G(0, 0, pop(k), clockC(0, 0, 70, frac * 0.33, t, OLIVE) + T("١–٢ دقيقة", 0, 110, 26, INK, 900)); }
// 6: من غير جراحة ولا غرز، مجرد لزقة صغيرة.
shot(6, camMove([320, 560, 1.0], [340, 560, 1.1]), function (u, d, t) {
  var s = paper() + armBig(290, 600, 0.82, t, { band: (u - 1.2) / 0.4, rod: 0.5 });
  s += G(170, 320, pop(u / 0.3), '<path d="M-40 -30 L40 30 M-40 30 L40 -30" stroke="' + INK + '" stroke-width="0"/>' + tag("جراحة", 0, 0, 1, INK, 26)) + crossMark(170, 320, 0.8, (u - 0.3) / 0.3);
  s += G(420, 330, pop((u - 0.6) / 0.3), tag("غرز", 0, 0, 1, INK, 26)) + crossMark(420, 330, 0.8, (u - 0.9) / 0.3);
  s += label(290 + 100 * 0.82, 600 + 26 * 0.82, 470, 820, "لزقة صغيرة", OLIVE, ease((u - 1.5) / 0.5), 24);
  return s;
});
// 7: ومن أول يوم، الكبسولة بتبدأ تسرّب كمية صغيرة جدًا من الهرمون في الدم.
shot(7, camMove([320, 520, 1.0], [320, 500, 1.08]), function (u, d, t) {
  var s = paper() + armSec(320, 400, 0.95, t, { rod: 1, rel: ease((u - 0.8) / 1.0) });
  s += calFlip(170, 270, 0.6, ar(1), t, u / 0.4) + tag("أول يوم", 340, 270, (u - 0.3) / 0.4, ORANGE, 28);
  s += label(320 - 60, 400 + 190 * 0.95, 200, 880, "الدم", BLUE, ease((u - 2.0) / 0.5), 24) + label(320, 400 + 118 * 0.95, 470, 880, "هرمون", ORANGE, ease((u - 1.4) / 0.5), 24);
  return s;
});
// 8: كمية بتتقاس بالميكروجرام، يعني جزء من مليون من الجرام كل يوم.
shot(8, camMove([320, 540, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var s = paper(), n = counter(u, 0.4, 2.2, 0, 1000000);
  s += G(320, 460, pop(u / 0.3), R(-170, -40, 340, 150, "#d9d4c4", 3, 16) + R(-130, -10, 260, 70, SCREEN, 2.4, 8) + T("0.000001 g", 0, 38, 34, ECG, 800).replace("direction:rtl", "direction:ltr") + R(-200, -64, 400, 26, "#b9bcc0", 2.4, 8) + circle(0, -90 + Math.sin(t * 3) * 2, 6, HORM, false, 1.6));
  s += nb("ميكروجرام", 320, 300, (u - 0.2) / 0.4, 26);
  s += G(320, 760, pop((u - 1.6) / 0.4), card(-230, -70, 460, 140) + T("١ من " + ar(n.toLocaleString("en-US")), 0, 14, 34, ORANGE, 900));
  s += tag("كل يوم", 320, 900, (u - 3.2) / 0.4, BLUE, 30);
  return s;
});
// 9: الهرمون ده بيبعت رسالة للمخ: مفيش داعي تطلع بويضة الشهر ده.
shot(9, camMove([320, 520, 1.0], [320, 420, 1.25]), function (u, d, t) {
  var s = paper() + bodyW(320, 470, 0.72, t, { xray: ease(u / 0.5), dots: ease((u - 0.3) / 0.5), msg: (u - 1.8) / 1.6, rodG: 0.8 });
  s += bubble("مفيش بويضة الشهر ده", 330, 230, (u - 1.6) / 0.4, 22, -20);
  s += label(320, 470 - 176 * 0.72, 140, 300, "المخ", ORANGE, ease((u - 0.8) / 0.5), 22);
  return s;
});
// 10: فالمبيض بيرتاح، ومن غير بويضة مفيش حمل.
shot(10, camMove([320, 540, 1.0], [320, 520, 1.06]), function (u, d, t) {
  var s = paper() + uterusF(320, 520, 1.15, t, { rest: ease((u - 0.2) / 0.6) });
  s += label(320 - 190 * 1.15, 520 - 70 * 1.15, 140, 760, "المبيض", BLUE, ease((u - 0.3) / 0.5), 24);
  s += G(470, 830, pop((u - 1.4) / 0.4), card(-140, -60, 280, 120) + circle(-80, 0, 24, "#fdf3d8", false, 2.4) + crossMark(-80, 0, 0.6, 1) + T("مفيش حمل", 30, 10, 28, INK, 900));
  return s;
});
// 11: ولو حصل وطلعت بويضة، فيه خطة تانية جاهزة.
shot(11, camMove([320, 540, 1.0], [300, 520, 1.1]), function (u, d, t) {
  var s = paper() + uterusF(320, 520, 1.15, t, { egg: (u - 0.2) / 1.6 });
  s += tag("خطة تانية", 470, 860, (u - 1.8) / 0.4, OLIVE, 32) + op(clamp((u - 2.0) / 0.4), shield(170, 860, 0.6, OLIVE, t));
  return s;
});
// 12: الهرمون بيخلي الإفرازات اللي على باب الرحم تقيلة زي الجيلي، فالحيوانات المنوية متعرفش تعدي.
shot(12, camMove([320, 540, 1.0], [320, 690, 1.3]), function (u, d, t) {
  var s = paper() + uterusF(320, 500, 1.15, t, { gel: ease((u - 0.6) / 0.8), sperm: ease((u - 2.8) / 0.6) });
  s += label(320 - 30 * 1.15, 500 + 180 * 1.15, 380, 860, "زي الجيلي", OLIVE, ease((u - 1.4) / 0.5), 22);
  s += crossMark(320, 500 + 250 * 1.15, 0.6, (u - 4.0) / 0.3);
  return s;
});
// 13: وكمان بيخلي بطانة الرحم رفيعة، فمتبقاش مناسبة إن حاجة تتثبت فيها.
shot(13, camMove([320, 520, 1.1], [320, 500, 1.2]), function (u, d, t) {
  var s = paper() + uterusF(320, 520, 1.15, t, { lin: 1 - 0.75 * ease((u - 0.4) / 1.2), gel: 1 });
  s += label(320 - 80 * 1.15, 520 - 120 * 1.15, 140, 260, "البطانة", ORANGE, ease((u - 0.3) / 0.5), 24) + tag("رفيعة", 470, 260, (u - 1.4) / 0.4, ORANGE, 30);
  s += op(clamp((u - 2.4) / 0.4), circle(320, 520 - 100 * 1.15 + Math.sin(t * 6) * 6, 12, "#fdf3d8", false, 2)) + crossMark(320, 520 - 100 * 1.15, 0.5, (u - 3.2) / 0.3);
  return s;
});
// 14: النتيجة إن أقل من واحدة من كل ألف ست في السنة ممكن تحمل.
shot(14, camMove([320, 540, 1.0], [320, 520, 1.06]), function (u, d, t) {
  var s = paper(), n = Math.floor(ease(u / 2.0) * 1000), g = "";
  for (var i = 0; i < n; i++) { var cx = 80 + (i % 40) * 12.3, cy = 330 + Math.floor(i / 40) * 22; g += i === 517 && u > 2.4 ? womanIcon(cx, cy, 1.2, ORANGE) : womanIcon(cx, cy, 0.5, GREY); }
  s += g + nb("١٠٠٠ ست", 320, 260, (u - 0.2) / 0.4, 24);
  if (u > 2.4) s += ring(80 + (517 % 40) * 12.3, 330 + Math.floor(517 / 40) * 22, 26, t, 1);
  s += tag("أقل من ١", 320, 940, (u - 2.6) / 0.4, ORANGE, 34);
  return s;
});
// 15: وده يخليها أقوى من ربط الأنابيب نفسه!
shot(15, camMove([320, 540, 1.0], [320, 520, 1.05]), function (u, d, t) {
  var lean = ease((u - 0.6) / 0.8);
  var Lin = rodObj(0, -14, 100, 8, 0, t, {}), Rin = tube([[-40, -10], [-14, -24], [14, -24], [40, -10]], 8, MUSW2) + line(-4, -32, 4, -16, INK, 3) + line(4, -32, -4, -16, INK, 3);
  var s = paper() + balance(320, 600, 1.2, lean, t, Lin, Rin);
  s += T("الكبسولة", 320 - 150 * 1.2, 690, 26, ORANGE, 900) + T("ربط الأنابيب", 320 + 150 * 1.2, 690, 26, BLUE, 900);
  s += tag("أقوى!", 320, 860, (u - 1.4) / 0.4, ORANGE, 40);
  return s;
});
// 16: وبعد تلات سنين، الدكتورة بتطلعها من فتحة صغيرة قد تلاتة مللي.
shot(16, camMove([320, 520, 1.0], [300, 500, 1.1]), function (u, d, t) {
  var yr = Math.min(3, 1 + Math.floor(ease(u / 1.0) * 2.99)), s = paper();
  s += calFlip(170, 260, 0.62, ar(yr), t, u / 0.3) + tag("سنين", 320, 260, (u - 0.3) / 0.4, ORANGE, 26);
  s += armSec(320, 470, 0.9, t, { rod: 1, numb: ease((u - 0.8) / 0.4), cut: (u - 1.6) / 1.6, band: 0 });
  s += numBox("3 mm", 470, 860, (u - 2.6) / 0.4, 24) + label(320 - 120 * 0.9, 470, 200, 860, "فتحة صغيرة", BLOOD, ease((u - 2.0) / 0.5), 22);
  return s;
});
// 17: والخصوبة بترجع بسرعة، وممكن تحملي في خلال أسابيع.
shot(17, camMove([320, 540, 1.0], [320, 520, 1.06]), function (u, d, t) {
  var s = paper() + uterusF(320, 500, 1.1, t, { rest: 1 - ease(u / 0.6), egg: (u - 0.6) / 1.4 });
  s += sparkle(320 - 190 * 1.1, 500 - 70 * 1.1, t, ease((u - 0.4) / 0.4), 6, 70) + tag("بترجع بسرعة", 320, 260, (u - 0.3) / 0.4, OLIVE, 30);
  s += tag("أسابيع", 320, 880, (u - 1.8) / 0.4, BLUE, 34);
  return s;
});
// 18: أشهر حاجة ممكن تضايق إن الدورة بتتلخبط، تنزل نقط، أو تختفي خالص.
shot(18, camMove([320, 540, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var s = paper(), k = pop(u / 0.3), g = card(-240, -70, 480, 400) + R(-240, -70, 480, 50, ORANGE, 2.6, 14) + T("تقويم الدورة", 0, -32, 26, "#fff", 900);
  for (var i = 0; i < 28; i++) {
    var cx = -210 + (i % 7) * 70, cy = Math.floor(i / 7) * 74 + 10, on = hash(i * 7 + Math.floor(t * 1.5)) > 0.72;
    g += R(cx, cy, 62, 66, "#fbf6ea", 1.6, 6);
    if (u > 1.4 && u < 3.4 && on) g += dropS(cx + 31, cy + 40, 0.28, BLOOD);
  }
  s += G(320, 400, k, g);
  s += tag("بتتلخبط", 160, 860, (u - 1.0) / 0.4, ORANGE, 28) + tag("نقط", 330, 860, (u - 2.0) / 0.4, BLOOD, 28) + tag("تختفي", 490, 860, (u - 3.4) / 0.4, BLUE, 28);
  return s;
});
// 19: ومفيهاش إستروجين، فينفع للأم المرضعة.
shot(19, camMove([320, 600, 1.0], [320, 600, 1.06]), function (u, d, t) {
  var s = room2(t) + nursing(250, FL2, 1.25, t);
  s += G(480, 320, pop(u / 0.3), card(-110, -50, 220, 100) + T("إستروجين", 0, 12, 26, INK, 900)) + crossMark(480, 320, 0.9, (u - 0.6) / 0.3);
  s += check(480, 520, (u - 1.6) / 0.4) + tag("ينفع للمرضعة", 320, 200, (u - 1.8) / 0.4, OLIVE, 28);
  return s;
});
// 20: بس مش مناسبة لكل الستات، فلازم كشف عند الدكتورة الأول.
shot(20, camMove([320, 600, 1.0], [320, 600, 1.06]), function (u, d, t) {
  var s = room2(t) + R(20, 520, 160, 260, "#f4efe0", 2.4, 6) + T("+", 100, 620, 80, "#c8323a", 900);
  s += mama(200, FL2, 1.2, t, { stand: 1, hand: [60, -230] });
  s += flip(450, docW(450, FL2, 1.2, t, { smile: 1, hand: [60, -270] }));
  s += G(450 - 90, 520, 1, op(clamp((u - 1.0) / 0.3), R(-34, -46, 68, 92, "#f4efe0", 2.4, 6) + line(-20, -24, 20, -24, INK, 2) + line(-20, -6, 20, -6, INK, 2) + line(-20, 12, 10, 12, INK, 2)));
  s += tag("مش لكل الستات", 320, 200, (u - 0.2) / 0.4, ORANGE, 30) + tag("كشف الأول", 320, 980, (u - 1.6) / 0.4, OLIVE, 30);
  return s;
});
// 21: وخدي بالك، مبتحميش من الأمراض اللي بتنتقل بالعلاقة.
shot(21, camMove([320, 540, 1.0], [320, 540, 1.06]), function (u, d, t) {
  var s = paper() + op(0.85, shield(320, 520, 1.6, "#cfe0e8", t)) + rodObj(320, 520, 200, 12, 0, t, {});
  for (var i = 0; i < 6; i++) { var a = i / 6 * 6.283 + t * 0.4, r = 230 - 40 * Math.sin(t * 2 + i); s += op(clamp((u - 0.6) / 0.4), germ(320 + Math.cos(a) * r, 520 + Math.sin(a) * r, 1.3, t + i, i % 2 ? "#b0577a" : "#7aa64a")); }
  s += crossMark(320, 520, 1.6, (u - 1.4) / 0.3) + tag("مبتحميش", 320, 860, (u - 1.6) / 0.4, ORANGE, 36);
  return s;
});
function germ(x, y, s, t, col) { var g = E(0, 0, 14, 9, col, 2); for (var i = 0; i < 6; i++) { var a = i / 6 * 6.283 + Math.sin(t * 3) * 0.2; g += line(Math.cos(a) * 14, Math.sin(a) * 9, Math.cos(a) * 20, Math.sin(a) * 14, INK, 1.4); } g += circle(-4, -2, 2.4, INK, false, 0) + circle(4, -2, 2.4, INK, false, 0); return G(x, y, s, g, Math.sin(t * 2) * 20); }
// 22: والغريب إن أول كبسولة في العالم كانت ست كبسولات مرة واحدة!
shot(22, camMove([320, 560, 1.0], [320, 540, 1.08]), function (u, d, t) {
  var s = paper() + armBig(320, 640, 0.9, t, {});
  var fan = "";
  for (var i = 0; i < 6; i++) { var k = ease((u - 0.8 - i * 0.25) / 0.3), a = -50 + i * 20; fan += op(k, G(0, 0, 1, rodObj(0, -70, 110, 7, 0, t, {}), a * k)); }
  s += G(320 + 40 * 0.9, 640 + 30 * 0.9, 1, fan);
  s += nb("٦ كبسولات", 320, 300, (u - 2.4) / 0.4, 28) + tag("!", 150, 420, (u - 2.8) / 0.3, ORANGE, 50);
  return s;
});
// 23: اسمها نوربلانت، ونزلت في فنلندا سنة ألف تسعمية تلاتة وتمانين.
shot(23, camMove([320, 540, 1.0], [320, 520, 1.08]), function (u, d, t) {
  var s = paper() + nb("Norplant", 320, 250, u / 0.4, 30).replace("direction:rtl", "direction:ltr");
  s += mapFI(320, 600, 1.1, (u - 1.0) / 0.4, t) + T("فنلندا", 440, 520, 30, INK, 900).replace("<text", '<text opacity="' + f(clamp((u - 1.2) / 0.3)) + '"');
  s += numBox("1983", 320, 920, (u - 2.4) / 0.4, 32);
  return s;
});
// 24: ولو وصلت لحد هنا متنساش تدوس لايك وتابعنا
shot(24, camMove([320, 540, 1.0], [320, 560, 1.06]), function (u, d, t) {
  var tap = u > 1.9, s = paper() + pageCard(t, tap && u > 2.0, pop(u / 0.4));
  s += likeIcon(500, 220, (u - 0.9) / 0.4, t);
  var hp = ease((u - 1.3) / 0.6) * (1 - ease((u - 2.4) / 0.5));
  if (hp > 0) s += tapHand(lerp(640, 470, hp), lerp(900, 690, hp), 1.1, tap && u < 2.2);
  s += sparkle(450, 655, t, ease((u - 2.0) / 0.4), 6, 110);
  return s;
});
