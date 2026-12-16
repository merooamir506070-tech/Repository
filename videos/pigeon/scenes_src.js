// الحمام الزاجل بيرجع لبيته إزاي: مشهد لكل سطر (0 لـ25)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص (320, 522).
// الخريطة المشتركة mapTop() (من فوق: مكان الإطلاق، العشة، الطريق السريع، النهر، البحر، الغابة، المصنع) بتحكي معظم الشرح.
// الحمامة من الجنب pigeon()، ومن فوق birdTop()، والعشة loft()، وقطاع الراس headSec().
var PG = "#a3afbc", PGD = "#7f8c9b", PGL = "#c9d1da", NECKG = "#5d9a83", NECKP = "#8d6fa3", BAR = "#3b4350", BEAK = "#3a3330", CERE = "#f1ece0", PEYE = "#e48a24", FEET = "#d0645a";
var WOOD2 = "#c08f58", WOODD = "#9a6a3e", ROOF = "#a8553a", SKY = "#d6e4ea", LAND = "#dfe2bf", LANDD = "#cdd3a4", RIVER = "#8fb6cc", ROAD = "#9a948a", SEA = "#7fa8c4", TREE = "#7d9a55", TREED = "#5f7c3e", SEPIA2 = "#d9c49a";

// ══ الحمامة من الجنب (وشها لليمين) ══
// o: fly (بتطير، الجناح بيرفرف)، flap سرعة الرفرفة، dir -1 تقلب، blind عين متغطية، oneLeg، tube أنبوبة رسالة، magnet مغناطيس على الضهر،
//    plug المناخير مقفولة، sniff خطوط شم، look لفة الراس، bob
function pigeon(x, y, s, t, o) {
  o = o || {}; var g = "", fl = o.fly, a = Math.sin(t * (o.flap || 15)), bob = fl ? a * 3 : (o.bob ? Math.abs(Math.sin(t * 3)) * -3 : 0);
  // جناح بعيد (بيطير)
  var WING = "M8 -12 C0 -46 -26 -84 -78 -104 L-66 -92 L-86 -86 L-68 -76 L-82 -68 L-62 -60 L-74 -50 L-50 -44 C-36 -30 -22 -16 -16 -2 Z";
  if (fl) g += '<g transform="translate(2 -10) scale(0.9 ' + f(lerp(0.85, -0.55, (a + 1) / 2)) + ') translate(-2 10)" opacity=".85">' + shape(WING, PGD, false, 2) + '</g>';
  // ديل
  g += shape("M-40 2 L-84 -4 C-88 2 -88 10 -84 16 L-38 16 Z", PGD, false, 2) + '<path d="M-74 -3 L-76 15" stroke="' + BAR + '" stroke-width="6"/>';
  // رجلين
  if (!fl) {
    g += line(-2, 22, -6, 40, FEET, 4) + line(-6, 40, 4, 41, FEET, 3) + line(-6, 40, -14, 42, FEET, 3);
    if (!o.oneLeg) g += line(10, 22, 10, 40, FEET, 4) + line(10, 40, 20, 41, FEET, 3) + line(10, 40, 2, 42, FEET, 3);
  } else {
    g += line(-14, 20, -28, 26, FEET, 4);
    if (!o.oneLeg) g += line(-6, 20, -22, 28, FEET, 4);
  }
  if (o.oneLeg) g += circle(fl ? -6 : 10, fl ? 22 : 26, 5, "#f4efe0", false, 1.6) + line(fl ? -11 : 5, fl ? 22 : 26, fl ? -1 : 15, fl ? 22 : 26, "#c9b9a0", 1.4);
  if (o.tube) g += R(fl ? -26 : -12, fl ? 18 : 28, 14, 9, "#d8d2c2", 1.6, 3) + line(fl ? -24 : -10, fl ? 22 : 32, fl ? -14 : 0, fl ? 22 : 32, GREY, 1);
  // الجسم
  g += shape("M-46 6 C-32 -14 -2 -24 22 -20 C36 -18 44 -6 42 6 C38 22 14 30 -10 27 C-26 25 -40 18 -46 6 Z", PG, false, 2.2);
  g += '<path d="M-6 26 C12 26 30 18 38 4" stroke="' + PGL + '" stroke-width="5" fill="none" opacity=".8"/>';
  // الرقبة (ألوان قوس قزح) والراس
  var lk = o.look || 0;
  g += shape("M18 -16 C20 -32 28 -46 42 -46 C54 -46 58 -34 54 -22 C50 -8 42 2 32 6 Z", NECKG, false, 2) + '<path d="M24 -20 C30 -32 40 -36 50 -30" stroke="' + NECKP + '" stroke-width="6" fill="none" opacity=".75"/>';
  var hd = circle(0, 0, 13, PG, false, 2) + shape("M11 -2 L26 2 L11 6 Z", BEAK, false, 1.6) + E(12, -1.5, 4, 2.6, CERE, 1.2);
  if (o.plug) hd += circle(15, -2, 3.6, "#f4efe0", false, 1.4) + line(12, -5, 18, 1, ORANGE, 1.6) + line(12, 1, 18, -5, ORANGE, 1.6);
  if (o.blind) hd += E(4, -3, 7, 6, "#f4efe0", 1.6) + line(-12, -8, 12, 2, "#d9cfb8", 3) + line(-1, -7, 8, 1, BLOOD, 1.4);
  else hd += circle(4, -3, 4, PEYE, false, 1.2) + circle(4.6, -3, 1.8, INK, false, 0);
  g += G(44, -42, 1, hd, lk);
  if (o.sniff) for (var i = 0; i < 3; i++) { var p = (t * 1.2 + i / 3) % 1; g += op(1 - p, '<path d="M' + f(100 - p * 34) + ' ' + f(-46 + (i - 1) * 10) + ' q-6 -4 -12 0 q-6 4 -12 0" stroke="' + BLUE + '" stroke-width="2.4" fill="none"/>'); }
  // جناح قريب
  if (fl) g += '<g transform="translate(2 -10) scale(1 ' + f(lerp(1, -0.7, (a + 1) / 2)) + ') translate(-2 10)">' + shape(WING, PG, true, 2.2) + '<path d="M-20 -40 L-48 -66 M-10 -28 L-40 -54" stroke="' + BAR + '" stroke-width="3.4" opacity=".7"/></g>';
  else g += shape("M-12 -14 C10 -18 28 -10 26 4 C12 14 -28 16 -62 8 C-42 0 -28 -8 -12 -14 Z", PGD, true, 2) + '<path d="M-4 -6 L-26 6 M8 -6 L-12 8" stroke="' + BAR + '" stroke-width="4"/>';
  if (o.magnet) g += R(-22, -28, 30, 12, ORANGE, 1.8, 2) + R(-7, -28, 15, 12, BLUE, 1.8, 2) + line(-26, -18, -26, 16, "#6b5a45", 2.4) + line(10, -18, 14, 18, "#6b5a45", 2.4);
  return '<g transform="translate(' + f(x) + ' ' + f(y + bob * s) + ') scale(' + f(s * (o.dir === -1 ? -1 : 1)) + ' ' + f(s) + ')' + (o.rot ? ' rotate(' + f(o.rot) + ')' : "") + '">' + g + '</g>';
}

// ══ الحمامة من فوق (للخريطة): ang زاوية الاتجاه بالدرجات (0 يمين، 90 تحت) ══
function birdTop(x, y, s, ang, t, col) {
  var k = 0.35 + 0.65 * Math.abs(Math.sin(t * 9)), c = col || PG;
  var w = '<g transform="scale(1 ' + f(k) + ')">' + shape("M-4 0 C-10 -20 -20 -44 -34 -58 L-24 -58 C-8 -40 4 -20 8 0 Z", PGD, false, 1.6) + shape("M-4 0 C-10 20 -20 44 -34 58 L-24 58 C-8 40 4 20 8 0 Z", PGD, false, 1.6) + '</g>';
  var b = w + shape("M-30 -6 L-44 -10 L-44 10 L-30 6 Z", PGD, false, 1.4) + E(-4, 0, 26, 9, c, 1.6) + circle(22, 0, 7, NECKG, false, 1.4) + shape("M28 -2 L35 0 L28 2 Z", BEAK, false, 1);
  return G(x, y, s, b, ang);
}

// ══ عشة الحمام (من الجنب) على عمود ══
function loft(x, y, s, t, o) {
  o = o || {}; var g = "";
  g += R(-8, -10, 16, 130, WOODD, 2) + R(-40, 110, 80, 12, WOODD, 2, 3);
  g += R(-90, -110, 180, 100, WOOD2, 2.4, 3) + '<rect x="-90" y="-110" width="180" height="100" fill="url(#hatch)" opacity=".5"/>';
  g += shape("M-106 -106 L0 -168 L106 -106 Z", ROOF, true, 2.4);
  for (var i = 0; i < 3; i++) { var hx = -56 + i * 56; g += '<path d="M' + (hx - 16) + ' -30 V-62 A16 16 0 0 1 ' + (hx + 16) + ' -62 V-30 Z" fill="#3a2a20" stroke="' + INK + '" stroke-width="2"/>'; }
  g += R(-100, -32, 200, 9, WOODD, 2, 2);
  if (o.glow) g = '<circle cx="0" cy="-60" r="' + f(170 + 8 * Math.sin(t * 4)) + '" fill="url(#glowW)" opacity="' + f(o.glow) + '"/>' + g;
  if (o.birds) g += pigeon(-50, -52, 0.5, t, { bob: 1 }) + pigeon(40, -52, 0.5, t + 1, { dir: -1, bob: 1 });
  return G(x, y, s, g);
}
// عشة صغيرة من فوق
function loftTop(x, y, s, col) { return G(x, y, s, R(-26, -22, 52, 44, col || ROOF, 2.2, 3) + line(-26, 0, 26, 0, INK, 2) + '<rect x="-26" y="-22" width="52" height="44" fill="url(#hatch)" opacity=".5"/>'); }

// ══ خلفيات من الجنب ══
function skyBg(t, gy, o) {
  o = o || {}; var s = paper() + '<rect x="-600" y="-600" width="1840" height="' + (gy + 600) + '" fill="' + (o.grey ? "#c9cdd0" : SKY) + '" opacity=".55"/>';
  s += '<path d="M-600 ' + gy + ' C-200 ' + (gy - 70) + ' 100 ' + (gy - 30) + ' 300 ' + (gy - 60) + ' S700 ' + (gy - 20) + ' 1240 ' + (gy - 50) + ' V' + gy + ' Z" fill="' + LANDD + '" stroke="' + INK + '" stroke-width="2"/>';
  s += R(-600, gy, 1840, 900, LAND, 0) + '<rect x="-600" y="' + gy + '" width="1840" height="900" fill="url(#hatch)" opacity=".45"/>' + line(-600, gy, 1240, gy, INK, 3);
  for (var i = 0; i < 18; i++) { var gx = -100 + i * 50 + hash(i) * 20; s += '<path d="M' + f(gx) + ' ' + f(gy + 30 + hash(i + 4) * 120) + ' l6 -12 l6 12" stroke="' + TREED + '" stroke-width="2" fill="none"/>'; }
  return s;
}
function cloudS(x, y, s, col) { return G(x, y, s, '<path d="M-70 20 C-90 20 -96 -6 -72 -12 C-74 -40 -36 -48 -22 -28 C-14 -56 34 -56 40 -26 C66 -34 86 -10 70 8 C84 22 66 32 54 26 Z" fill="' + (col || "#f6f3ea") + '" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>'); }
function basket(x, y, s) { var g = R(-60, -50, 120, 60, "#c8a46a", 2.4, 6); for (var i = 0; i < 5; i++) g += line(-50 + i * 25, -50, -50 + i * 25, 10, "#9a7a45", 2); for (var j = 0; j < 3; j++) g += line(-60, -36 + j * 16, 60, -36 + j * 16, "#9a7a45", 1.6); g += shape("M-64 -50 L-50 -66 L50 -66 L64 -50 Z", "#b38f55", false, 2.2); return G(x, y, s, g); }
function treeS(x, y, s) { return G(x, y, s, R(-5, -10, 10, 30, WOODD, 1.8) + circle(0, -30, 26, TREE, true, 2)); }

// ══ الخريطة المشتركة (من فوق) ══
var RX = 120, RY = 330, HX = 520, HY = 880;   // مكان الإطلاق والعشة
var HW = [[-60, 250], [110, 400], [230, 560], [300, 700], [400, 790], [500, 850], [560, 900], [760, 960]];   // الطريق السريع
var RB = [300, 700];   // الدوار
var RIV = [[-150, 640], [60, 700], [200, 790], [360, 930], [520, 1000], [800, 1040]];
function mapTop(t, o) {
  o = o || {}; var s = R(-600, -600, 1840, 2400, LAND, 0) + '<rect x="-600" y="-600" width="1840" height="2400" fill="url(#grid)" opacity=".6"/>';
  // حقول
  for (var i = 0; i < 10; i++) { var fx = -60 + (i % 5) * 150 + hash(i) * 30, fy = 420 + Math.floor(i / 5) * 470 + hash(i + 2) * 40; s += '<rect x="' + f(fx) + '" y="' + f(fy) + '" width="110" height="80" fill="' + LANDD + '" stroke="#b8bd8c" stroke-width="1.4"/><rect x="' + f(fx) + '" y="' + f(fy) + '" width="110" height="80" fill="url(#hatch)" opacity=".4"/>'; }
  // بحر فوق يمين
  s += '<path d="M380 -600 L1240 -600 L1240 420 C900 430 700 380 620 300 C560 230 470 200 420 90 C400 30 380 -100 380 -600 Z" fill="' + SEA + '" stroke="' + INK + '" stroke-width="2.4"/>';
  for (var w = 0; w < 6; w++) { var wx = 520 + (w % 3) * 60 + Math.sin(t + w) * 6, wy = 120 + Math.floor(w / 3) * 80 + w * 8; s += '<path d="M' + f(wx) + ' ' + f(wy) + ' q10 -8 20 0 t20 0" stroke="#e9f2f6" stroke-width="2.4" fill="none"/>'; }
  // النهر
  s += '<path d="' + smooth(RIV) + '" stroke="' + INK + '" stroke-width="' + (o.hlRiver ? 34 : 30) + '" fill="none" stroke-linecap="round"/><path d="' + smooth(RIV) + '" stroke="' + (o.hlRiver ? "#a8d0e6" : RIVER) + '" stroke-width="' + (o.hlRiver ? 29 : 25) + '" fill="none" stroke-linecap="round"/>';
  s += flow(RIV, t, 8, "#e9f2f6", 0.05, 3);
  // غابة شمال تحت
  for (var j = 0; j < 9; j++) s += circle(-40 + (j % 3) * 46 + hash(j) * 14, 860 + Math.floor(j / 3) * 46 + hash(j + 5) * 10, 24, TREE, true, 2);
  // مصنع شمال فوق
  s += R(-30, 120, 90, 60, "#b7a99a", 2.2, 3) + circle(40, 112, 14, "#8a8070", false, 2) + op(0.7, circle(50 + Math.sin(t * 2) * 6, 90 - (t * 20) % 30, 12, "#d6d0c6", false, 1.4));
  // الطريق السريع والدوار
  var rc = o.hlRoad ? "#c7a24a" : ROAD;
  s += '<path d="' + smooth(HW) + '" stroke="' + INK + '" stroke-width="30" fill="none" stroke-linecap="round"/><path d="' + smooth(HW) + '" stroke="' + rc + '" stroke-width="25" fill="none" stroke-linecap="round"/><path d="' + smooth(HW) + '" stroke="#f4efe0" stroke-width="2.4" fill="none" stroke-dasharray="12 12"/>';
  s += '<path d="M' + RB[0] + ' ' + RB[1] + ' L' + (RB[0] - 210) + ' ' + (RB[1] + 60) + '" stroke="' + INK + '" stroke-width="24" stroke-linecap="round"/><path d="M' + RB[0] + ' ' + RB[1] + ' L' + (RB[0] - 210) + ' ' + (RB[1] + 60) + '" stroke="' + rc + '" stroke-width="19" stroke-linecap="round"/>';
  s += circle(RB[0], RB[1], 40, rc, false, 2.6) + circle(RB[0], RB[1], 20, TREE, true, 2);
  // مباني حوالين العشة
  var bc = o.hlBld ? "#e6b46a" : "#d8cfbd";
  [[600, 800, 50, 40], [610, 990, 60, 46], [420, 950, 46, 40], [640, 870, 40, 50], [440, 1030, 60, 34]].forEach(function (b) { s += R(b[0] - b[2] / 2 + 4, b[1] - b[3] / 2 + 5, b[2], b[3], INK, 0, 2) + R(b[0] - b[2] / 2, b[1] - b[3] / 2, b[2], b[3], bc, 2, 2); });
  // عشش تانية
  if (o.lofts) [[200, 260], [560, 560], [100, 1000], [430, 420]].forEach(function (p) { s += loftTop(p[0], p[1], 0.8, "#b9a58e"); });
  // العشة
  s += loftTop(HX, HY, 1.2) + (o.homeRing ? ring(HX, HY, 52, t, o.homeRing) : "");
  // مكان الإطلاق
  if (o.release !== 0) s += G(RX, RY, 1, circle(0, 0, 18, "#f8f2e4", false, 2.4) + line(-9, -9, 9, 9, ORANGE, 4) + line(-9, 9, 9, -9, ORANGE, 4));
  return s;
}
// سهم متقطّع ماشي على مسار لحد p
function dashPath(P, p, col, w) { var n = 40, Q = []; for (var i = 0; i <= n * clamp(p); i++) Q.push(along(P, i / n)); if (Q.length < 2) return ""; var e = Q[Q.length - 1], b = Q[Q.length - 2], a = Math.atan2(e[1] - b[1], e[0] - b[0]); return '<path d="' + poly(Q) + '" stroke="' + (col || ORANGE) + '" stroke-width="' + (w || 6) + '" fill="none" stroke-dasharray="14 10" stroke-linecap="round"/>' + G(e[0], e[1], 1, shape("M10 0 L-10 -10 L-6 0 L-10 10 Z", col || ORANGE, false, 1.6), a * 180 / Math.PI); }
function angAt(P, p) { var a = along(P, clamp(p - 0.01)), b = along(P, clamp(p + 0.01)); return Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI; }
var ROUTE = [[RX, RY], [210, 470], [300, 640], [400, 790], [HX, HY]];

// ══ أدوات تانية ══
function phoneG(x, y, s, t) { var g = R(-80, -150, 160, 300, "#2f3338", 3, 22) + R(-68, -130, 136, 250, "#e6ecd9", 2, 6); g += clipD("M-68 -130 H68 V120 H-68 Z", '<path d="M-80 -40 C-20 -60 20 0 90 -20" stroke="' + ROAD + '" stroke-width="12" fill="none"/><path d="M-30 -140 C-10 -40 0 40 -40 140" stroke="' + RIVER + '" stroke-width="10" fill="none"/>'); g += G(0, -20 + Math.sin(t * 4) * 4, 1, shape("M0 26 C-18 0 -22 -8 -22 -16 A22 22 0 0 1 22 -16 C22 -8 18 0 0 26 Z", ORANGE, false, 2.2) + circle(0, -16, 8, "#fff", false, 1.6)); g += T("GPS", 0, 100, 30, INK, 900); return G(x, y, s, g); }
function compassS(x, y, r, ang) { var g = circle(0, 0, r + 10, "#c9b27a", false, 3) + circle(0, 0, r, "#f8f2e4", false, 2.4); ["ش", "ق", "ج", "غ"].forEach(function (c, i) { var a = i * Math.PI / 2 - Math.PI / 2; g += T(c, Math.cos(a) * r * 0.78, Math.sin(a) * r * 0.78 + r * 0.1, r * 0.22, INK, 900); }); g += G(0, 0, 1, shape("M0 " + f(-r * 0.62) + " L" + f(r * 0.12) + " 0 L" + f(-r * 0.12) + " 0 Z", ORANGE, false, 1.8) + shape("M0 " + f(r * 0.62) + " L" + f(r * 0.12) + " 0 L" + f(-r * 0.12) + " 0 Z", BLUE, false, 1.8), ang) + circle(0, 0, 6, INK, false, 0); return G(x, y, 1, g); }
function magnetBar(x, y, s, rot) { return G(x, y, s, R(-60, -18, 60, 36, ORANGE, 2.4, 4) + R(0, -18, 60, 36, BLUE, 2.4, 4) + T("N", -30, 11, 26, "#fff", 900) + T("S", 30, 11, 26, "#fff", 900), rot); }
function sunFace(x, y, r, t) { return sunS(x, y, r, t); }
// قطاع راس الحمامة من الجنب: o.eye توهج العين، o.ear توهج الودن الجوانية، o.nose توهج المناخير، o.brain
function headSec(x, y, s, t, o) {
  o = o || {}; var g = "";
  g += shape("M-150 160 C-170 60 -150 -80 -60 -130 C20 -170 120 -140 160 -60 C176 -30 182 -10 186 4 L300 30 L184 52 C170 110 120 150 60 170 Z", PGL, false, 3);
  g += shape("M186 4 L300 30 L184 52 Z", BEAK, false, 2.4) + E(196, 14, 22, 12, CERE, 2) + E(206, 14, 6, 3, INK, 0);
  // المخ
  g += shape("M-120 40 C-130 -40 -90 -100 -20 -110 C40 -114 70 -80 60 -40 C40 0 -20 40 -60 60 C-90 74 -116 70 -120 40 Z", o.brain ? "#f0b3ad" : "#e8c3bd", true, 2.4);
  // العين
  var eg = o.eye || 0, ag = o.ear || 0, ng = o.nose || 0;
  if (eg > 0) g += '<circle cx="110" cy="-20" r="' + f(90 + 6 * Math.sin(t * 5)) + '" fill="url(#glowO)" opacity="' + f(eg) + '"/>';
  g += circle(110, -20, 52, "#f8f2e4", false, 2.6) + '<path d="M66 -48 A52 52 0 0 0 66 8" stroke="' + (eg > 0 ? ORANGE : "#c7826e") + '" stroke-width="' + (eg > 0 ? 8 : 5) + '" fill="none"/>' + E(150, -20, 10, 20, "#d6e4ea", 2) + circle(124, -20, 16, PEYE, false, 2) + circle(126, -20, 8, INK, false, 0);
  // الودن الجوانية (حلزونة) ورا العين
  if (ag > 0) g += '<circle cx="-30" cy="100" r="' + f(70 + 5 * Math.sin(t * 5)) + '" fill="url(#glowO)" opacity="' + f(ag) + '"/>';
  g += '<path d="M-30 100 m-4 0 a4 4 0 1 1 8 0 a10 10 0 1 1 -20 0 a16 16 0 1 1 32 0 a22 22 0 1 1 -44 0" stroke="' + (ag > 0 ? ORANGE : "#a2876d") + '" stroke-width="6" fill="none" stroke-linecap="round"/>';
  // عصب الشم
  if (ng > 0) g += '<circle cx="196" cy="14" r="' + f(56 + 5 * Math.sin(t * 5)) + '" fill="url(#glowO)" opacity="' + f(ng) + '"/>' + '<path d="M196 14 C150 50 90 50 40 -40" stroke="' + ORANGE + '" stroke-width="5" fill="none" stroke-dasharray="10 8" stroke-dashoffset="' + f(-t * 40) + '"/>';
  return G(x, y, s, g);
}
// سحابة ريحة ملونة بتتحرك على مسار
function scentPlume(P, t, col, n) { var s = ""; for (var i = 0; i < (n || 5); i++) { var p = (t * 0.12 + i / (n || 5)) % 1, q = along(P, p); s += op(Math.sin(p * Math.PI) * 0.8, circle(q[0], q[1], 14 + p * 22, col, false, 0)); } return s; }
// جندي بسيط (سيلويت) من غير وش
function soldier(x, y, s, t, cheer) {
  var ph = t * 6 + x * 0.05, b = cheer ? Math.abs(Math.sin(ph)) * -10 : 0, UNI = "#7a7354", UNID = "#625c42", BOOT = "#3a2f24", g = "";
  // رجلين: بنطلون ولفافات وجزمة
  g += shape("M-22 -96 L-24 -40 L-26 -6 L-10 -6 L-8 -40 L-4 -96 Z", UNID, false, 2) + shape("M4 -96 L8 -40 L10 -6 L26 -6 L24 -40 L22 -96 Z", UNI, false, 2);
  g += R(-27, -40, 20, 30, "#8b8462", 1.6, 2) + R(8, -40, 20, 30, "#8b8462", 1.6, 2) + shape("M-28 -8 L-8 -8 L-6 4 L-38 4 C-38 -2 -34 -6 -28 -8 Z", BOOT, false, 1.8) + shape("M8 -8 L28 -8 C34 -6 38 -2 38 4 L6 4 Z", BOOT, false, 1.8);
  // الجسم والحزام
  g += shape("M-30 -176 C-36 -150 -34 -120 -28 -92 H28 C34 -120 36 -150 30 -176 C18 -184 -18 -184 -30 -176 Z", UNI, true, 2.2) + R(-30, -104, 60, 10, "#4a3a2a", 1.6, 2) + line(0, -176, 0, -104, UNID, 1.6);
  // دراعات
  if (cheer) { var w = Math.sin(ph) * 6; g += line(-26, -168, -48, -236 + w, UNI, 12) + line(26, -168, 48, -236 - w, UNI, 12) + circle(-48, -240 + w, 8, SKIN, false, 1.6) + circle(48, -240 - w, 8, SKIN, false, 1.6); }
  else g += line(-28, -168, -34, -108, UNI, 12) + line(28, -168, 34, -108, UNI, 12) + circle(-34, -104, 7, SKIN, false, 1.6) + circle(34, -104, 7, SKIN, false, 1.6);
  // راس وخوذة
  g += R(-6, -190, 12, 14, SKIN, 1.6) + circle(0, -204, 20, SKIN, false, 2) + shape("M-30 -208 C-28 -236 28 -236 30 -208 Z", "#6f6a4a", false, 2) + line(-34, -208, 34, -208, INK, 3);
  return G(x, y + b, s, g);
}
function wire(x0, x1, y) { var d = "M" + x0 + " " + y; for (var x = x0; x < x1; x += 30) d += " L" + (x + 15) + " " + (y - 14) + " L" + (x + 30) + " " + y; var s = '<path d="' + d + '" stroke="#5a4a3a" stroke-width="2.4" fill="none"/>'; for (var x2 = x0; x2 < x1; x2 += 120) s += R(x2 - 3, y - 40, 6, 50, WOODD, 1.6); return s; }
function sepiaBg(t, gy) { var s = paper() + '<rect x="-600" y="-600" width="1840" height="2400" fill="' + SEPIA2 + '" opacity=".55"/>'; s += R(-600, gy, 1840, 900, "#b59a6c", 0) + '<rect x="-600" y="' + gy + '" width="1840" height="900" fill="url(#hatch)" opacity=".7"/>' + line(-600, gy, 1240, gy, INK, 3); for (var i = 0; i < 4; i++) { var p = (t * 0.08 + i / 4) % 1; s += op(0.5 * Math.sin(p * Math.PI), circle(-40 + i * 200, gy - 40 - p * 200, 40 + p * 50, "#9a8b74", false, 0)); } return s; }
function distBar(x0, x1, y, k, txt, t) { var xe = lerp(x0, x1, ease(k)); return line(x0, y, xe, y, INK, 3) + line(x0, y - 14, x0, y + 14, INK, 3) + (k > 0.98 ? line(x1, y - 14, x1, y + 14, INK, 3) : "") + nb(txt, (x0 + x1) / 2, y + 50, (k - 0.6) / 0.4, 22); }
function medal(x, y, s) { return G(x, y, s, shape("M-16 -60 L-4 -10 L4 -10 L16 -60 Z", "#c4532c", false, 2) + shape("M-4 -60 L-4 -10 L4 -10 L4 -60 Z", "#46698a", false, 0) + star(0, 14, 28, "#d6a24a")); }

// ══════════════ المشاهد ══════════════
var GY = 820;
// 0: سلة في مكان بعيد، الحمامة بتطلع وبتطير، والعشة بعيد خالص، و«١٠٠٠ كم»
shot(0, camMove([320, 600, 1.0], [320, 590, 1.08]), function (u, d, t) {
  var s = skyBg(t, GY) + loft(560, GY - 40, 0.5, t) + basket(110, GY + 10, 1.1);
  var p = ease((u - 0.4) / 3.2), px = lerp(110, 470, p), py = lerp(GY - 70, 380, p) + Math.sin(p * 6) * 20;
  s += pigeon(px, py, 1.6, t, { fly: p > 0.02 && p < 0.999 });
  s += distBar(110, 560, GY + 110, (u - 1.0) / 1.4, "١٠٠٠ كم", t) + ring(560, GY - 80, 70, t, ease((u - 3.4) / 0.6));
  return s;
});
// 1: موبايل GPS عليه علامة ✗، والحمامة جنبه، وطريق مجهول
shot(1, camMove([320, 600, 1.05], [320, 600, 1.0]), function (u, d, t) {
  var s = paper() + phoneG(220, 560, 1.3, t) + crossMark(220, 560, 1.5, (u - 0.8) / 0.4);
  s += pigeon(480, 760, 1.8, t, { bob: 1, look: Math.sin(t * 2) * 10 });
  s += '<path d="M380 360 C460 300 560 380 520 460" stroke="' + GREY + '" stroke-width="4" fill="none" stroke-dasharray="10 10" opacity="' + f(ease((u - 1.4) / 0.5)) + '"/>' + qMark(520, 470, (u - 1.6) / 0.4, t, 0.6);
  return s;
});
// 2: طب إزاي؟ الحمامة كبيرة وعلامة استفهام
shot(2, camMove([320, 640, 1.0], [320, 620, 1.15]), function (u, d, t) {
  return skyBg(t, 880) + pigeon(300, 760, 3.2, t, { bob: 1, look: Math.sin(t * 3) * 14 }) + qMark(470, 400, u / 0.3, t, 1.1);
});
// 3: الخريطة: عشش كتير، واحدة بس اللي بتنوّر (عشتها)
shot(3, camMove([320, 640, 1.0], [400, 760, 1.25]), function (u, d, t) {
  var s = mapTop(t, { lofts: 1, release: 0, homeRing: ease((u - 2.6) / 0.6) });
  [[200, 260], [560, 560], [100, 1000], [430, 420]].forEach(function (p, i) { s += crossMark(p[0], p[1], 0.45, (u - 1.2 - i * 0.2) / 0.3); });
  var p = ease((u - 0.2) / (d - 0.6)), q = along(ROUTE, p);
  s += birdTop(q[0], q[1], 0.9, angAt(ROUTE, p), t) + label(HX, HY - 30, 560, 700, "العِشّة", ORANGE, ease((u - 3.0) / 0.6), 32);
  return s;
});
// 4: اتجاه واحد: سهم من المكان الغريب للبيت
shot(4, camMove([320, 620, 1.0], [320, 620, 1.04]), function (u, d, t) {
  var s = mapTop(t, {}), p = ease((u - 0.3) / 2.6), q = along(ROUTE, p);
  s += dashPath(ROUTE, p, ORANGE, 7) + birdTop(q[0], q[1], 0.9, angAt(ROUTE, p), t);
  s += tag("المكان الغريب", RX + 30, RY - 70, (u - 0.2) / 0.4, ORANGE, 26) + tag("البيت", HX - 20, HY + 80, (u - 2.6) / 0.4, OLIVE, 28) + tag("اتجاه واحد", 470, 560, (u - 1.6) / 0.4, BLUE, 30);
  return s;
});
// 5: مكان غريب: الحمامة بتبص يمين وشمال، وسؤالين
shot(5, camMove([320, 640, 1.0], [320, 630, 1.08]), function (u, d, t) {
  var s = skyBg(t, 860) + treeS(560, 860, 1.4) + treeS(80, 870, 1.0) + basket(500, 880, 0.8);
  var dir = Math.sin(u * 1.6) > 0 ? 1 : -1;
  s += pigeon(300, 820, 2.6, t, { dir: dir, bob: 1 });
  s += bubble("أنا فين؟", 200, 440, (u - 1.2) / 0.4, 34) + bubble("البيت فين؟", 430, 560, (u - 3.0) / 0.4, 34);
  return s;
});
// 6: بتبص على الشمس
shot(6, camMove([320, 600, 1.0], [360, 560, 1.06]), function (u, d, t) {
  var s = skyBg(t, 940) + sunS(490, 340, 60, t) + cloudS(140, 330, 0.8);
  var px = 240 + Math.sin(t * 0.8) * 20, py = 700 + Math.cos(t * 1.1) * 14;
  s += op(ease((u - 0.8) / 0.5), '<path d="M' + f(px + 80) + ' ' + f(py - 70) + ' L460 370" stroke="' + ORANGE + '" stroke-width="4" stroke-dasharray="10 8" stroke-dashoffset="' + f(-t * 30) + '"/>');
  s += pigeon(px, py, 1.9, t, { fly: 1 }) + label(450, 400, 470, 520, "الشمس", ORANGE, ease((u - 1.2) / 0.6), 32);
  return s;
});
// 7: الشمس ماشية في قوس، وساعة جوه الحمامة
shot(7, camMove([320, 600, 1.0], [320, 620, 1.04]), function (u, d, t) {
  var s = skyBg(t, 640) + '<path d="M60 600 Q320 140 580 600" stroke="' + ORANGE + '" stroke-width="3" fill="none" stroke-dasharray="8 10"/>';
  var k = clamp(u / d), sx = lerp(60, 580, k), sy = 600 - 4 * 230 * k * (1 - k);
  s += sunS(sx, sy, 34, t);
  ["٦ص", "١٢ض", "٦م"].forEach(function (c, i) { s += T(c, 60 + i * 260, i === 1 ? 350 : 630, 22, GREY, 800); });
  s += pigeon(200, 880, 2.2, t, { bob: 1 });
  s += inset(470, 860, 110, clockC(0, 0, 80, (t * 0.5) % 1, t, ORANGE), (u - 1.4) / 0.5) + label(250, 800, 420, 720, "ساعة داخلية", BLUE, ease((u - 2.0) / 0.6), 28);
  return s;
});
// 8: العلماء غيّروا ميعاد النور في العشة: الساعة بتجري ست ساعات
shot(8, camMove([320, 620, 1.0], [330, 620, 1.05]), function (u, d, t) {
  var on = Math.floor(u * 1.5) % 2 === 0, s = on ? paper() : dark("#2e3440");
  s += R(-600, 900, 1840, 600, on ? "#e6d6b6" : "#3f4450", 0) + line(-600, 900, 1240, 900, INK, 3);
  s += loft(380, 780, 1.6, t, { glow: on ? 0.6 : 0, birds: 1 }) + lamp(380, 380, t, on, 1.2);
  s += person(110, 840, 2.2, POSE.STAND, { who: "fikri", coat: 1, eyes: 1 });
  s += clockC(520, 300, 64, (u * 0.6) % 1, t, ORANGE) + nb("+٦ ساعات", 520, 410, (u - 2.0) / 0.4, 24);
  return s;
});
// 9: طار غلط ٩٠ درجة
shot(9, camMove([320, 620, 1.0], [320, 620, 1.06]), function (u, d, t) {
  var s = mapTop(t, { release: 0 }), C = [200, 520];
  s += G(C[0], C[1], 1, circle(0, 0, 16, "#f8f2e4", false, 2.4));
  s += op(0.7, '<path d="M200 520 L' + HX + ' ' + HY + '" stroke="' + OLIVE + '" stroke-width="7" stroke-dasharray="14 10"/>') + tag("البيت", HX - 10, HY + 70, 1, OLIVE, 26);
  var p = ease((u - 0.2) / 1.4), W = [[200, 520], [lerp(200, 560, p), lerp(520, 300, p)]];
  s += dashPath([[200, 520], [560, 300]], p, ORANGE, 7) + birdTop(W[1][0], W[1][1], 0.9, Math.atan2(-220, 360) * 180 / Math.PI, t);
  s += op(ease((u - 1.0) / 0.4), '<path d="M290 570 A100 100 0 0 0 290 470" stroke="' + INK + '" stroke-width="3" fill="none"/>') + nb("٩٠°", 340, 520, (u - 1.1) / 0.4, 24);
  return s;
});
// 10: الدنيا غيّمت والشمس استخبت
shot(10, camMove([320, 600, 1.0], [320, 590, 1.05]), function (u, d, t) {
  var k = ease((u - 0.2) / 1.4), s = skyBg(t, 920, { grey: k > 0.5 }) + sunS(330, 360, 56, t);
  s += cloudS(lerp(-120, 280, k), 370, 1.6, "#e7e5e0") + cloudS(lerp(780, 400, k), 400, 1.4, "#dcdad4") + cloudS(lerp(-200, 120, k), 470, 1.1, "#e2e0da");
  s += pigeon(320 + Math.sin(t) * 30, 720, 1.9, t, { fly: 1 }) + qMark(500, 620, (u - 1.6) / 0.4, t, 0.6);
  return s;
});
// 11: البوصلة التانية: المجال المغناطيسي للأرض
shot(11, camMove([320, 620, 1.1], [320, 620, 1.0]), function (u, d, t) {
  var s = dark("#2b3140"), C = [320, 640], R0 = 130;
  for (var i = 0; i < 4; i++) { var w = 170 + i * 50, P = []; for (var j = 0; j <= 30; j++) { var a = -Math.PI / 2 + j / 30 * Math.PI; P.push([C[0] + Math.cos(a) * w, C[1] + Math.sin(a) * (R0 + 20 + i * 40)]); } s += '<path d="' + poly(P) + '" stroke="#8fb6cc" stroke-width="2.4" fill="none" opacity=".8"/>' + '<path d="' + poly(P.map(function (q) { return [2 * C[0] - q[0], q[1]]; })) + '" stroke="#8fb6cc" stroke-width="2.4" fill="none" opacity=".8"/>'; s += flow(P, t + i, 3, "#cfe6f2", 0.25, 4); }
  s += globe(C[0], C[1], R0, t) + T("N", C[0], C[1] - R0 - 34, 30, "#f4efe0", 900) + T("S", C[0], C[1] + R0 + 56, 30, "#f4efe0", 900);
  s += birdTop(C[0] + Math.cos(t * 0.8) * 230, C[1] + Math.sin(t * 0.8) * 230, 0.7, t * 0.8 * 180 / Math.PI + 90, t, PGL);
  s += tag("المجال المغناطيسي", 320, 300, (u - 1.2) / 0.4, BLUE, 30);
  return s;
});
// 12: كيتون ربط مغناطيس على ضهر الحمامة
shot(12, camMove([320, 640, 1.0], [360, 660, 1.12]), function (u, d, t) {
  var s = paper() + R(-600, 900, 1840, 600, "#e6d6b6", 0) + line(-600, 900, 1240, 900, INK, 3) + R(200, 760, 400, 26, WOOD, 2.4, 4) + R(230, 786, 16, 114, WOOD, 2) + R(554, 786, 16, 114, WOOD, 2);
  s += person(120, 840, 2.4, POSE.STAND, { who: "fikri", coat: 1, eyes: 1 });
  s += pigeon(400, 710, 2.0, t, { bob: 1, magnet: u > 1.2 });
  s += magnetBar(lerp(560, 390, ease((u - 0.3) / 0.9)), lerp(400, 650, ease((u - 0.3) / 0.9)), 0.5 * (u < 1.2 ? 1 : 0));
  s += label(392, 660, 520, 500, "مغناطيس", ORANGE, ease((u - 1.4) / 0.6), 30) + tag("ويليام كيتون", 200, 320, (u - 0.4) / 0.4, OLIVE, 28);
  return s;
});
// 13: مشمس: رجعوا عادي ✓ / مغيّم: اتلخبطوا ✗
shot(13, camMove([320, 640, 1.0], [320, 640, 1.03]), function (u, d, t) {
  var s = paper();
  var top = clipD("M40 260 H600 V600 H40 Z", '<rect x="40" y="260" width="560" height="340" fill="' + SKY + '"/>' + sunS(110, 330, 34, t) + loftTop(530, 520, 0.9) + dashPath([[100, 520], [500, 520]], ease((u - 0.2) / 1.2), OLIVE, 6) + birdTop(lerp(100, 480, ease((u - 0.2) / 1.2)), 520, 0.7, 0, t));
  var bot = clipD("M40 650 H600 V990 H40 Z", '<rect x="40" y="650" width="560" height="340" fill="#cfd2d4"/>' + cloudS(120, 720, 0.8, "#e2e0da") + cloudS(260, 700, 0.6, "#e2e0da") + loftTop(530, 910, 0.9));
  var P = []; for (var i = 0; i <= 30; i++) { var k = i / 30; P.push([100 + k * 360, 910 + Math.sin(k * 14) * 50 * k]); }
  var p2 = ease((u - 1.6) / 1.4), q = along(P, p2);
  bot += dashPath(P, p2, ORANGE, 5) + birdTop(q[0], q[1], 0.7, angAt(P, p2), t) + G(q[0], q[1] - 34, 0.25, magnetBar(0, 0, 1));
  s += card(40, 260, 560, 340, "#f8f2e4") + top + R(40, 260, 560, 340, "none", 2.6, 14) + card(40, 650, 560, 340, "#f8f2e4") + clipD("M40 650 H600 V990 H40 Z", bot) + R(40, 650, 560, 340, "none", 2.6, 14);
  s += tag("مشمس", 140, 280, (u - 0.1) / 0.3, ORANGE, 24) + check(540, 330, (u - 1.3) / 0.4) + tag("مغيّم", 140, 670, (u - 1.5) / 0.3, BLUE, 24) + crossMark(540, 730, 0.8, (u - 2.8) / 0.4);
  return s;
});
// 14: بيحس بالمغناطيس فين؟ في عينه ولا في ودنه من جوه
shot(14, camMove([320, 620, 1.0], [320, 620, 1.05]), function (u, d, t) {
  var a = clamp((u - 1.6) / 0.4) - clamp((u - 3.4) / 0.4), b = clamp((u - 3.6) / 0.4);
  var s = paper() + headSec(260, 640, 1.2, t, { eye: a, ear: b });
  s += label(392, 616, 470, 400, "العين", ORANGE, ease((u - 1.8) / 0.6), 30) + label(224, 760, 140, 940, "الودن الجوانية", ORANGE, ease((u - 3.8) / 0.6), 30);
  s += qMark(540, 860, (u - 0.4) / 0.4, t, 0.6);
  return s;
});
// 15: البوصلة بتقول الشمال، بس مش بتقول إنت فين
shot(15, camMove([320, 620, 1.0], [320, 620, 1.05]), function (u, d, t) {
  var ang = (1 - ease(u / 1.4)) * 540 + Math.sin(t * 3) * 4, s = paper() + compassS(320, 520, 150, ang);
  s += label(320, 400, 470, 330, "الشمال", ORANGE, ease((u - 1.2) / 0.6), 30);
  s += pbub(200, 860, (u - 1.6) / 0.4, shape("M0 40 C-30 0 -36 -12 -36 -26 A36 36 0 0 1 36 -26 C36 -12 30 0 0 40 Z", "#f8f2e4", false, 2.6) + T("؟", 0, -12, 40, ORANGE, 900)) + tag("إنت فين؟", 400, 860, (u - 1.8) / 0.4, BLUE, 30);
  return s;
});
// 16: دور مناخيره
shot(16, camMove([320, 640, 1.0], [400, 560, 1.4]), function (u, d, t) {
  var s = skyBg(t, 900) + pigeon(260, 760, 4.4, t, { sniff: u > 0.3 });
  s += ring(452, 552, 30, t, ease((u - 0.4) / 0.4)) + label(452, 552, 520, 420, "المناخير", BLUE, ease((u - 0.6) / 0.5), 26);
  return s;
});
// 17: بيحفظ ريحة الهوا اللي جاي من كل ناحية
shot(17, camMove([320, 620, 1.0], [360, 660, 1.08]), function (u, d, t) {
  var s = mapTop(t, { release: 0 }), k = ease((u - 0.3) / 0.8);
  s += op(k, scentPlume([[560, 160], [560, 500], [HX, HY]], t, "#6fa3c7", 6) + scentPlume([[0, 900], [250, 900], [HX, HY]], t + 3, "#7fae5a", 6) + scentPlume([[30, 150], [250, 500], [HX, HY]], t + 6, "#b49a86", 6));
  s += tag("بحر", 510, 300, (u - 0.6) / 0.3, BLUE, 26) + tag("غابة", 140, 790, (u - 1.0) / 0.3, OLIVE, 26) + tag("مصنع", 150, 250, (u - 1.4) / 0.3, ORANGE, 26);
  s += ring(HX, HY, 52, t, ease((u - 2.0) / 0.5)) + birdTop(HX - 70, HY - 60, 0.8, -30 + Math.sin(t) * 20, t);
  return s;
});
// 18: تجارب إيطاليا: المناخير مقفولة، الحمامة تاهت
shot(18, camMove([320, 620, 1.0], [320, 620, 1.04]), function (u, d, t) {
  var s = mapTop(t, { release: 0 }), a = u * 1.3, cx = 220 + Math.sin(u * 0.7) * 40, cy = 450;
  for (var i = 0; i < 24; i++) { var b = a - i * 0.12; s += op(1 - i / 24, circle(cx + Math.cos(b) * 110, cy + Math.sin(b * 1.3) * 80, 3, ORANGE, false, 0)); }
  s += birdTop(cx + Math.cos(a) * 110, cy + Math.sin(a * 1.3) * 80, 0.9, Math.atan2(Math.cos(a * 1.3) * 1.3 * 80, -Math.sin(a) * 110) * 180 / Math.PI, t);
  s += inset(470, 330, 100, G(-30, 20, 1.3, pigeon(0, 0, 1.6, t, { plug: 1 })), (u - 0.6) / 0.5) + tag("إيطاليا", 200, 300, (u - 0.2) / 0.4, OLIVE, 28) + tag("تاه", 260, 620, (u - 2.6) / 0.4, ORANGE, 32);
  return s;
});
// 19: قرب البيت بيشغّل ذاكرته: طرق، أنهار، مباني
shot(19, camMove([320, 620, 1.0], [470, 860, 1.5]), function (u, d, t) {
  var s = mapTop(t, { release: 0, hlRoad: u > 1.4, hlRiver: u > 2.2, hlBld: u > 3.0, homeRing: 1 });
  s += tag("طرق", 380, 740, (u - 1.4) / 0.3, ORANGE, 22) + tag("نهر", 320, 960, (u - 2.2) / 0.3, BLUE, 22) + tag("مباني", 620, 760, (u - 3.0) / 0.3, OLIVE, 22);
  var p = ease(u / d), q = along([[300, 640], [400, 790], [HX, HY]], p);
  s += birdTop(q[0], q[1], 0.7, angAt([[300, 640], [400, 790], [HX, HY]], p), t);
  return s;
});
// 20: أكسفورد: ماشي فوق الطريق السريع وبيلف عند الدوار
shot(20, camMove([300, 580, 1.15], [340, 720, 1.25]), function (u, d, t) {
  var s = mapTop(t, { release: 0, hlRoad: 1 }), P = HW.slice(1, 3).concat([[RB[0] - 40, RB[1] - 10], [RB[0] - 30, RB[1] + 30], [RB[0] + 10, RB[1] + 40], [RB[0] + 40, RB[1] + 10], [400, 790], [500, 850]]);
  var p = ease((u - 0.2) / (d - 0.4)), q = along(P, p);
  s += dashPath(P, p, ORANGE, 5) + birdTop(q[0], q[1], 0.8, angAt(P, p), t);
  s += tag("أكسفورد", 200, 330, (u - 0.2) / 0.4, OLIVE, 28) + label(RB[0] + 40, RB[1], 470, 600, "دوار", BLUE, ease((u - 2.6) / 0.6), 26);
  return s;
});
// 21: تمانين كيلو في الساعة، وقرب ألف كيلو في يوم
shot(21, camMove([320, 620, 1.0], [320, 620, 1.05]), function (u, d, t) {
  var s = paper() + '<rect x="-600" y="-600" width="1840" height="1500" fill="' + SKY + '" opacity=".55"/>';
  for (var i = 0; i < 4; i++) s += cloudS(wrap(700 - t * 160 - i * 240, -150, 800), 330 + (i % 2) * 90, 0.7);
  s += R(-600, 880, 1840, 600, LAND, 0) + line(-600, 880, 1240, 880, INK, 3);
  for (var j = 0; j < 10; j++) s += treeS(wrap(800 - t * 400 - j * 110, -100, 800), 890, 0.8);
  for (var k = 0; k < 6; k++) s += line(160 - k * 10, 560 + k * 22, 60 - k * 30, 560 + k * 22, GREY, 3);
  s += pigeon(300, 600, 2.0, t, { fly: 1, flap: 22 }) + nb("٨٠ كم/س", 470, 470, (u - 0.6) / 0.4, 24);
  var k2 = ease((u - 2.4) / 2.2); s += R(80, 960, 480, 30, "#f8f2e4", 2.4, 15) + (k2 > 0.02 ? R(80, 960, 480 * k2, 30, OLIVE, 2.4, 15) : "") + nb("١٠٠٠ كم", 320, 1040, (u - 3.6) / 0.4, 22) + op(ease((u - 2.4) / 0.4), sunS(lerp(90, 550, k2), 930, 16, t));
  return s;
});
// 22: الحرب العالمية الأولى: شير آمي اتضربت بالنار وهي طايرة
shot(22, camMove([320, 620, 1.0], [320, 610, 1.06]), function (u, d, t) {
  var s = sepiaBg(t, 860) + wire(-40, 680, 900) + soldier(80, 1000, 1.0, t) + soldier(560, 990, 0.95, t + 1);
  var hit = 2.4, px = 260 + u * 18, py = 560 + (u > hit ? Math.sin(t * 20) * 4 : 0);
  s += pigeon(px, py, 1.8, t, { fly: 1, tube: 1 });
  var bp = clamp((u - (hit - 0.4)) / 0.4); if (bp > 0 && bp < 1) s += line(lerp(-60, px, bp), lerp(860, py, bp), lerp(-20, px, bp), lerp(830, py, bp), ORANGE, 4);
  if (u > hit && u < hit + 0.6) s += star(px + 10, py, 40 * (1 - (u - hit) / 0.6), "#f2c14e");
  s += tag("شير آمي ١٩١٨", 320, 320, (u - 0.5) / 0.4, ORANGE, 28);
  return s;
});
// 23: فقدت عينها ورجلها، وكمّلت لحد ما الرسالة وصلت
shot(23, camMove([320, 620, 1.0], [360, 600, 1.12]), function (u, d, t) {
  var s = sepiaBg(t, 880) + G(560, 880, 1, R(-6, -240, 8, 240, WOODD, 1.6) + shape("M2 -240 L80 -220 L2 -196 Z", "#46698a", false, 2)) + G(520, 880, 1, shape("M-80 0 L0 -100 L80 0 Z", "#9a8a5a", true, 2.4));
  var px = lerp(120, 380, ease(u / d)), py = 580 + Math.sin(t * 2) * 16;
  s += pigeon(px, py, 2.2, t, { fly: 1, flap: 10, blind: 1, oneLeg: 1, tube: 1, rot: 6 });
  s += label(px + 108, py - 98, px + 200, 360, "عينها", ORANGE, ease((u - 0.4) / 0.5), 26) + label(px - 10, py + 48, px - 40, 820, "رجلها", ORANGE, ease((u - 1.0) / 0.5), 26) + label(px - 40, py + 44, px + 140, 800, "الرسالة", BLUE, ease((u - 2.2) / 0.5), 26);
  return s;
});
// 24: الرسالة أنقذت ١٩٤ عسكري
shot(24, camMove([320, 640, 1.06], [320, 620, 1.0]), function (u, d, t) {
  var s = sepiaBg(t, 900);
  for (var i = 0; i < 6; i++) s += soldier(70 + i * 100, 960 - (i % 2) * 40, 0.8, t, u > 1.4);
  s += pigeon(320, 640, 1.6, t, { blind: 1, oneLeg: 1, tube: 1, bob: 1 }) + medal(420, 600, 1.0 * pop((u - 2.4) / 0.4));
  s += nb(ar(counter(u, 0.4, 2.0, 0, 194)) + " عسكري", 320, 360, (u - 0.3) / 0.4, 30);
  return s;
});
// 25: مشهد المتابعة: لايك وبعدين متابعة
shot(25, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var tap = 1.9, pr = u > tap, s = paper() + pageCard(t, pr, pop((u - 0.1) / 0.4));
  var hp = ease((u - (tap - 0.8)) / 0.7) - ease((u - (tap + 0.3)) / 0.6), hx = lerp(600, 470, hp), hy = lerp(900, 670, hp) + (u > tap - 0.1 && u < tap + 0.1 ? 8 : 0);
  if (hp > 0.01) s += hand(hx, hy, 1.1, -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap) / 0.4), 6, 170);
  s += likeIcon(130, 890, (u - 1.0) / 0.35, t);
  for (var i = 0; i < 3; i++) { var q = wrap(t * 0.7 + i / 3, 0, 1); s += op(ease((u - 1.1) / 0.3) * (1 - q), heart(130 + (i - 1) * 40, 830 - q * 120, 0.5, "#e0424b")); }
  s += op(pop((u - 0.5) / 0.4), pigeon(360, 1000, 1.0, t, { fly: 1 }));
  return s;
});
function hand(x, y, s, rot) { return G(x, y, s, shape("M0 0 L-8 -60 C-10 -76 8 -78 10 -62 L14 -20 L18 -30 C22 -44 38 -40 36 -26 L40 -30 C46 -42 60 -36 58 -22 L62 -24 C68 -34 82 -28 80 -14 L74 40 C70 60 54 70 34 70 L12 70 C0 60 -6 40 0 0 Z", SKINB, false, 2.4), rot); }
