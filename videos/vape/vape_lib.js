// ══ رسومات فيديو الفيب: الترابيزة bench()، الفيب من بره vapeV() وقطاع vapeSec()، قطاع السيجارة cigSec()، فص رئة lobe()، جدار الشعبة airSec()، الحويصلات alvS()، الميزان balV() ══
var VP = "#8f78c9", VPL = "#c3b3ea", VPD = "#5d479a", SMG = "#8d867e", LIQ = "#f0c77a", VBD = "#2f3a4a";
// زراير المقارنة فوق: 0 مفيش، 1 سجاير، 2 فيب، 3 الاتنين
var PSEQ = [3, 3, 3, 3, 1, 2, 3, 1, 1, 2, 2, 2, 3, 1, 1, 2, 2, 3, 3, 3, 1, 2, 2, 0, 0];
function PILLS(n, u, t) {
  var v = PSEQ[n]; if (!v) return "";
  return [[1, "سجاير", 178, "#c4532c"], [2, "فيب", 462, VPD]].map(function (q) { var on = v & q[0], bt = on ? 1 + 0.02 * Math.sin(t * 5) : 0.94; return GB(q[2], 70, bt * 0.94, R(-124, -30, 256, 66, INK, 0, 33) + R(-128, -34, 256, 66, on ? q[3] : "#efe7d4", 3.6, 33) + T(q[1], 0, 13, 36, on ? "#fff" : "#a59c89", 900)); }).join("");
}
function mist(x, y, h, t, k, n) { return smk(x, y, h, t, k, VPL, n); }
// الفيب من بره: المبسم عند (0,0) وجسمه لفوق، نفس طول السيجارة
function vapeV(x, y, s, t, rot) { return GB(x, y, s, shape("M-20 0 H20 L26 -60 H-26 Z", "#55606f", false, 5) + R(-38, -172, 76, 114, "#e6eef0", 5, 8) + '<rect x="-33" y="' + f(-150 + 2 * Math.sin(t * 3)) + '" width="66" height="88" fill="' + LIQ + '"/>' + R(-7, -172, 14, 114, "#f6f3ea", 3) + R(-38, -172, 76, 114, "none", 5, 8) + R(-42, -470, 84, 300, VBD, 5, 16) + P_("M-26 -440 V-210", "#7d8b9f", 7) + circle(6, -250, 15, "#55606f", false, 4) + '<circle cx="6" cy="-320" r="30" fill="url(#glowW)" opacity="' + f(0.5 + 0.4 * Math.sin(t * 5)) + '"/>' + circle(6, -320, 8, VPL, false, 3), rot); }
// الفيب والمبسم لفوق
function vapeU(x, y, s, t, rot) { return GB(x, y, s, vapeV(0, 0, 1, t, 180), rot); }
// فص رئة إزازي بشجرة شعب. d=-1 شمال. مدخل الشعبة عند (0,0). o.k امتلاء، o.c لون الدخان، o.base لون الرئة
var LOB = "M6 -30 C30 -150 96 -176 140 -96 C186 -10 204 110 190 204 C184 236 150 226 118 206 C84 186 40 186 14 198 C-4 200 -2 150 8 110 C16 70 10 30 6 -30 Z";
var TREE = (function () { var L_ = [], E_ = []; function br(x, y, a, l, w, n) { var X = x + l * Math.cos(a), Y = y + l * Math.sin(a); L_.push([x, y, X, Y, w]); if (!n) { E_.push([X, Y]); return; } br(X, Y, a - 0.5 - 0.12 * n * 0.3, l * 0.7, w * 0.68, n - 1); br(X, Y, a + 0.48, l * 0.72, w * 0.68, n - 1); } br(0, 10, 0.35, 56, 13, 0); E_.pop(); br(50, 28, -0.95, 52, 10, 4); br(50, 28, 1.05, 62, 10, 4); return { l: L_, e: E_ }; })();
function lobe(x, y, s, d, t, o) {
  o = o || {}; var k = clamp(o.k || 0), c = o.c || SMG, b = 1 + 0.018 * Math.sin(t * 2), g = shape(LOB, mixC(o.base || "#f4ebe0", c, k * 0.62), true, 5), q = "", i;
  q += TREE.l.map(function (l) { return P_("M" + f(l[0]) + " " + f(l[1]) + " L" + f(l[2]) + " " + f(l[3]), o.tc || mixC("#c98a7c", "#5a4a44", k * (o.dk == null ? 0.6 : o.dk)), l[4]); }).join("") + TREE.e.map(function (e, j) { return '<circle cx="' + f(e[0]) + '" cy="' + f(e[1]) + '" r="' + f(5.4 + Math.sin(t * 3 + j)) + '" fill="' + mixC("#e7a99c", o.dot || "#fbf3e2", k) + '"/>'; }).join("");
  if (k > 0) for (i = 0; i < 9; i++) q += puff(40 + 120 * hash(i + 3) + 12 * Math.sin(t * 0.9 + i), -90 + 280 * hash(i + 11) + 10 * Math.cos(t + i), 26 + 16 * hash(i), 0.42 * clamp(k * 9 - i * 0.7), c);
  g += clipD(LOB, q + (o.red ? '<rect x="-20" y="-190" width="240" height="440" fill="#e0281c" opacity="' + f(o.red * (0.3 + 0.2 * Math.sin(t * 6))) + '"/>' : "")) + P_(LOB, INK, 5) + P_("M160 -40 C176 10 184 60 182 110", "#fff", 8, ' opacity=".55"');
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(d * s * b * 100) / 100 + ' ' + (s * b).toFixed(4) + ')">' + g + '</g>';
}
// رئتين كاملين بقصبة. o.L/o.R خيارات كل فص
function lungs2(x, y, s, t, a, b) { return GB(x, y, s, P_("M0 -290 V-70 L-44 -6 M0 -70 L44 -6", INK, 40) + P_("M0 -290 V-70 L-44 -6 M0 -70 L44 -6", "#f0cdb8", 29) + [0, 1, 2, 3, 4, 5].map(function (i) { return P_("M-12 " + (-270 + i * 32) + " h24", SK3, 5); }).join("") + lobe(-38, 0, 1, -1, t, a) + lobe(38, 0, 1, 1, t, b)); }
// حامل معمل: قاعدته عند (x,y)، الجهاز فوق، أنبوبة إزاز، وفص رئة. d=-1 سيجارة شمال، 1 فيب يمين
function rig(x, y, d, t, k, o) {
  o = o || {}; var v = d > 0, g = "", P = [[0, -470], [0, -262], [d * 84, -196]], D = "M0 -470 V-262 L" + d * 84 + " -196", i;
  g += E(-d * 34, 0, 46, 12, "#8b959b", 4.4) + R(-d * 34 - 6, -640, 12, 638, "#aab4ba", 4);
  g += lobe(d * 74, -198, 0.88, d, t, { k: k, c: v ? VP : "#6f665e", dk: v ? 0.1 : 0.9, base: "#f6ede2" });
  g += P_(D, INK, 41) + P_(D, "#e6f0f0", 31);
  if (o.fl) for (i = 0; i < 9; i++) { var p = wrap(t * 0.5 + i / 9, 0, 1), q = pathPt(P, p); g += puff(q[0], q[1], 11, 0.8 * clamp(Math.min(p, 1 - p) * 9) * o.fl, v ? VP : "#77706a"); }
  g += P_("M-9 -450 V-270", "#fff", 5, ' opacity=".8"') + [-430, -330].map(function (Y) { return R(Math.min(-d * 34, 0) - 24, Y, 82, 14, "#8b959b", 4, 6); }).join("") + R(-27, -486, 54, 30, VBD, 4.4, 5);
  g += v ? vapeV(0, -484, 0.62, t) : smk(0, -766, 190, t, 0.8) + cigZ(0, -484, 0.62, t);
  return G(x, y, 1, g);
}
function labV(t) { return plainW("#e9e2d2") + '<circle cx="320" cy="480" r="430" fill="#f6f0e2"/>'; }
function desk(y) { return R(-400, y, 1500, 600, "#b88458", 5) + R(-400, y, 1500, 26, "#cf9c6c", 4); }
function bench(t, kc, kv, fl) { return labV(t) + desk(880) + rig(258, 908, -1, t, kc, { fl: fl }) + rig(382, 908, 1, t, kv, { fl: fl }); }
// شارة رقم النقطة
function badge(n, x, y, k, c) { return pbub(x, y, k, circle(5, 6, 62, INK, false, 0) + circle(0, 0, 62, c || "#c4532c", false, 5) + T(n, 0, 26, 74, "#fff", 900)); }
// ترمومتر: v 0..1، القاع عند (0,0)
function thermV(x, y, s, v, c, t) { v = clamp(v); var h = 430 * v + 4 * Math.sin(t * 6); return GB(x, y, s, R(-36, -480, 72, 480, "#fdf9ee", 6, 36) + circle(0, 20, 66, "#fdf9ee", false, 6) + circle(0, 20, 48, c, false, 4) + '<rect x="-15" y="' + f(-h) + '" width="30" height="' + f(h + 20) + '" rx="12" fill="' + c + '"/>' + [0, 1, 2, 3, 4, 5, 6, 7, 8].map(function (i) { return P_("M36 " + (-430 + i * 48) + " h-" + (i % 2 ? 12 : 20), INK, 4); }).join("") + P_("M-22 -440 V-60", "#fff", 6, ' opacity=".8"')); }
// قطاع السيجارة من فوق لتحت: الجمرة عند y=0، العرض ±130. o.h توهج
function cigSec(x, y, s, t, o) {
  o = o || {}; var h = o.h == null ? 1 : o.h, g = "", i, q = 0.7 + 0.3 * Math.sin(t * 5), B = "M-116 20 C-70 -10 70 -14 116 20 V760 H-116 Z";
  g += R(-134, 0, 268, 760, "#fdfaf1", 6);
  var c = '<rect x="-116" y="-30" width="232" height="800" fill="#7d5126"/>'; for (i = 0; i < 190; i++) { var X = -116 + 232 * hash(i), Y = 20 + 740 * hash(i + 300), a = (hash(i + 77) - 0.5) * 2.6, l = 20 + 22 * hash(i + 9); c += P_("M" + f(X - l * Math.cos(a)) + " " + f(Y - l * Math.sin(a)) + " q" + f(l * Math.cos(a) + 5) + " " + f(l * Math.sin(a) - 7) + " " + f(2 * l * Math.cos(a)) + " " + f(2 * l * Math.sin(a)), Y < 150 ? (i % 3 ? "#3a241a" : "#a33a1c") : ["#b9803f", "#94622f", "#cf9a55", "#6a4220"][i % 4], 9); }
  c += '<rect x="-120" y="-30" width="240" height="120" fill="#ff5a1c" opacity="' + f(h * (0.5 + 0.35 * q)) + '"/>'; for (i = 0; i < 26; i++) c += circle(-106 + 212 * hash(i + 50), 4 + 84 * hash(i + 90), 5 + 6 * hash(i), i % 2 ? "#ffd45a" : "#ff8a2a", false, 0);
  g += clipD(B, c) + P_(B, INK, 5);
  g += '<ellipse cx="0" cy="10" rx="250" ry="170" fill="url(#glowO)" opacity="' + f(h * (0.55 + 0.25 * q)) + '"/>';
  g += shape("M-134 14 C-146 -40 -120 -96 -70 -104 C-30 -124 40 -120 74 -100 C124 -90 146 -36 134 14 C80 -14 -70 -12 -134 14 Z", "#a39b92", true, 6) + P_("M-100 -40 q30 -20 60 -6 M-20 -76 q34 -14 66 4 M30 -34 q40 -16 74 2", "#6f6860", 6);
  return GB(x, y, s, g);
}
// قطاع الفيب: المبسم فوق. السلك عند (0,0). o.h سخونة السلك، o.m رذاذ طالع، o.metal حبيبات معدن
function coilV(t, h, w) { var i, g = '<ellipse rx="' + (w + 90) + '" ry="110" fill="url(#glowO)" opacity="' + f(h * (0.7 + 0.25 * Math.sin(t * 6))) + '"/>' + R(-w - 34, -24, 2 * w + 68, 48, "#f6f0de", 4.6, 16) + P_("M" + (-w - 20) + " -6 H" + (w + 20) + " M" + (-w - 20) + " 9 H" + (w + 20), "#cfc4a4", 4), n = 7; for (i = 0; i < n; i++) { var X = -w + 2 * w * i / (n - 1), d = "M" + f(X - 9) + " 40 C" + f(X - 20) + " 10 " + f(X - 2) + " -46 " + f(X + 9) + " -40"; g += P_(d, INK, 17) + P_(d, mixC("#aeb7bd", "#ff5a1c", h * (0.8 + 0.2 * Math.sin(t * 7 + i))), 10); } return g; }
function vapeSec(x, y, s, t, o) {
  o = o || {}; var h = clamp(o.h || 0), m = clamp(o.m || 0), g = "", i;
  g += shape("M-62 -470 H62 L82 -352 H-82 Z", "#55606f", true, 6) + R(-156, -356, 312, 470, "#e6eef0", 6, 22);
  var lv = -250 + 5 * Math.sin(t * 2.4), TK = "M-140 -340 H140 V96 H-140 Z";
  g += clipD(TK, '<path d="M-160 ' + f(lv) + ' Q-80 ' + f(lv - 10) + ' 0 ' + f(lv) + ' T160 ' + f(lv) + ' V120 H-160 Z" fill="' + LIQ + '"/>' + P_("M-160 " + f(lv) + " Q-80 " + f(lv - 10) + " 0 " + f(lv) + " T160 " + f(lv), INK, 4) + [0, 1, 2, 3, 4, 5, 6].map(function (j) { var p = wrap(t * 0.5 + j / 7, 0, 1); return circle((j % 2 ? 1 : -1) * (72 + 46 * hash(j)), lerp(80, lv + 12, p), 6 + 7 * hash(j + 5), "#fbe6b8", false, 2.6); }).join(""));
  g += R(-46, -470, 92, 580, "#f8f5ec", 5) + R(-41, -478, 82, 30, "#f8f5ec", 0);
  if (m) for (i = 0; i < 12; i++) { var p = wrap(t * 0.5 + i / 12, 0, 1); g += puff(18 * Math.sin(i * 2 + t * 2), lerp(-30, o.top || -620, p), 15 + 24 * p, 0.72 * m * clamp(Math.min(p * 8, (1 - p) * 4)), VPL); }
  g += coilV(t, h, 62);
  if (h > 0.4) for (i = 0; i < 8; i++) { p = wrap(t * 1.3 + i / 8, 0, 1); g += op((h - 0.3) * (1 - p), circle(-60 + 120 * hash(i + 2), -40 - 60 * p, 5 + 7 * hash(i), "#fff6da", false, 2.6)); }
  if (o.metal) for (i = 0; i < 9; i++) { p = wrap(t * 0.34 + i / 9, 0, 1); g += op(o.metal * clamp(Math.min(p, 1 - p) * 8), vmol(26 * Math.sin(i * 2.4 + t), lerp(-30, -440, p), 0.36, i % 2 ? "ni" : "cr", t + i)); }
  g += R(-172, 112, 344, 420, VBD, 6, 20) + R(-112, 176, 224, 330, "#6f9a6a", 5, 14) + R(-34, 158, 68, 22, "#c9d1d6", 4, 4) + P_("M0 240 v60 M-30 270 h60 M-30 430 h60", "#fff", 11) + P_("M-90 110 V60 L-96 20 M90 110 V60 L96 20", "#d9573c", 7);
  return GB(x, y, s, g);
}
// مكونات الرذاذ: pg/vg/fl/ni/cr
function vmol(x, y, s, k, t) {
  var g = "";
  if (k === "pg") g = P_("M-50 10 L0 -18 L50 10 M0 -18 V-58", INK, 11) + circle(-50, 10, 25, COG, false, 4) + circle(0, -18, 27, COG, false, 4) + circle(50, 10, 25, COG, false, 4) + circle(0, -62, 20, COR, false, 4) + circle(86, -10, 20, COR, false, 4);
  if (k === "vg") g = P_("M-54 0 L0 -12 L54 0 M-54 0 V46 M0 -12 V-58 M54 0 V46", INK, 11) + circle(-54, 0, 25, "#7d9a4a", false, 4) + circle(0, -12, 27, "#7d9a4a", false, 4) + circle(54, 0, 25, "#7d9a4a", false, 4) + circle(-54, 48, 19, COR, false, 4) + circle(0, -62, 19, COR, false, 4) + circle(54, 48, 19, COR, false, 4);
  if (k === "fl") g = shape("M0 74 C-50 46 -74 0 -58 -28 C-40 -50 -14 -46 0 -36 C14 -46 40 -50 58 -28 C74 0 50 46 0 74 Z", "#e2465a", true, 5) + [[-28, -8], [0, 4], [28, -8], [-16, 28], [16, 28]].map(function (p) { return E(p[0], p[1], 4, 6, "#ffe28a", 0); }).join("") + shape("M0 -34 L-40 -52 L-18 -60 L-22 -84 L0 -66 L22 -84 L18 -60 L40 -52 Z", "#6b9a3c", false, 4.4);
  if (k === "ni" || k === "cr") g = shape("M-44 14 L-30 -30 L10 -46 L44 -18 L38 26 L0 46 Z", k === "ni" ? "#c6b26a" : "#9fb0bd", false, 5) + P_("M-44 14 L-4 -4 L10 -46 M-4 -4 L0 46 M-4 -4 L38 26", INK, 4) + P_("M-22 -20 L2 -32", "#fff", 6);
  return GB(x, y, s, g, 8 * Math.sin((t || 0) * 2 + x * 0.1));
}
// جدار الشعبة الهوائية من جوه: السطح عند y. o.dead الشعيرات واقعة، o.mu بلغم، o.red التهاب، o.kind جزيئات، o.v رذاذ فيب
function airSec(y, t, o) {
  o = o || {}; var g = "", i, j, D = clamp(o.dead || 0), M = clamp(o.mu || 0), R_ = clamp(o.red || 0), sw = 16 * R_, c = mixC("#f3b8a6", "#e2604c", R_ * 0.8);
  g += R(-100, y - sw, 860, 700, mixC("#eaa08e", "#cf4f3e", R_ * 0.7), 0);
  for (i = -1; i < 11; i++) { var X = i * 68; g += shape("M" + X + " " + f(y - sw + 4 * Math.sin(t * 2 + i)) + " Q" + (X + 34) + " " + f(y - sw - 12) + " " + (X + 68) + " " + f(y - sw + 4 * Math.sin(t * 2 + i + 1)) + " V" + (y + 150) + " H" + X + " Z", c, true, 4.6) + E(X + 34, y + 84, 17, 25, mixC("#b5574f", "#8d2a22", R_), 3.6); }
  for (i = 0; i < 6; i++) g += P_("M" + (i * 130 - 40) + " " + (y + 210) + " q60 " + (i % 2 ? 30 : -30) + " 130 0", mixC("#c9584c", "#b01e14", R_), 14 + 12 * R_);
  // شعيرات
  for (i = -1; i < 42; i++) { var bx = i * 16.5 + 6, lean = lerp(20 * Math.sin(t * 7 - i * 0.35), 62 * (hash(i + 3) > 0.5 ? 1 : 0.8), D), hh = lerp(86, 20 + 16 * hash(i), D), cut = D > 0.5 && hash(i * 3) > 0.6 ? 0.35 : 1, d = "M" + f(bx) + " " + f(y - sw - 4) + " q" + f(lean * 0.15) + " " + f(-hh * 0.6 * cut) + " " + f(lean * cut) + " " + f(-hh * cut); g += P_(d, INK, 9) + P_(d, mixC("#f9e8cf", "#a08a74", D), 4.6); }
  if (M > 0) { var top = y - sw - lerp(70, 210, M), w = function (q) { return f(top + 12 * Math.sin(t * 1.6 + q)); }; g += '<path d="M-60 ' + w(0) + ' C60 ' + w(2) + ' 140 ' + w(3) + ' 260 ' + w(1) + ' S480 ' + w(4) + ' 720 ' + w(2) + ' V' + f(y - sw - 6) + ' H-60 Z" fill="#b9c46a" stroke="' + INK + '" stroke-width="5" opacity=".86"/>' + [0, 1, 2, 3, 4, 5, 6].map(function (q) { return circle(40 + q * 94, lerp(y - 40, top + 50, hash(q + 2)), 10 + 9 * hash(q), "#d9e09a", false, 3); }).join(""); }
  return g;
}
// الحويصلات قطاع: k تكسير الجدران
var ALV = [[-120, -150], [0, -190], [120, -150], [-190, -30], [-62, -62], [62, -62], [190, -30], [-130, 84], [0, 56], [130, 84], [-66, 180], [66, 180]];
function alvS(x, y, s, t, k) {
  k = clamp(k); var g = "", br = 1 + 0.03 * Math.sin(t * 2.2) * (1 - k * 0.8), W = ALV.map(function (a) { return [a[0] * (1 + 0.1 * k), a[1] * (1 + 0.1 * k)]; });
  g += P_("M0 -420 V-230", INK, 76) + P_("M0 -420 V-220", "#f0b3a2", 64) + P_("M0 -420 V-200", "#fbe7da", 36);
  g += W.map(function (a) { return circle(a[0], a[1], 92, INK, false, 0); }).join("") + W.map(function (a) { return circle(a[0], a[1], 86, "#ef9f8d", false, 0); }).join("");
  g += W.map(function (a) { return '<circle cx="' + f(a[0]) + '" cy="' + f(a[1]) + '" r="' + f(lerp(64, 84, k)) + '" fill="' + mixC("#fbe3d6", "#d3bfb2", k) + '"/>'; }).join("");
  if (k > 0) { g += op(k, W.slice(4, 9).concat([[0, 0], [0, -110], [0, 120], [-90, 20], [90, 20]]).map(function (a) { return '<circle cx="' + f(a[0]) + '" cy="' + f(a[1]) + '" r="82" fill="' + mixC("#fbe3d6", "#d3bfb2", k) + '"/>'; }).join("")); [[-66, -120, 30], [70, -118, -30], [-128, -28, 80], [126, -26, 100], [-96, 130, 40], [92, 128, -40], [0, 128, 0]].forEach(function (b, i) { g += GB(b[0], b[1] + 26 * k * Math.sin(i), 1, P_("M-22 0 l12 -7 l10 9 l20 -6", INK, 20) + P_("M-22 0 l12 -7 l10 9 l20 -6", "#c9584c", 12), b[2] + 8 * Math.sin(t * 2 + i)); }); }
  return GB(x, y, s * br, g);
}
// ميزان: a ميل (موجب = الكفة الشمال بتنزل). L,Rr رسمة جوه الكفة
function balV(x, y, s, a, l, r) {
  var q = a * Math.PI / 180, W = 200, lx = -W * Math.cos(q), ly = W * Math.sin(q), pan = function (X, Y, c) { return G(X, Y, 1, P_("M0 0 L-92 190 M0 0 L92 190", INK, 5) + c + shape("M-112 190 H112 C100 250 -100 250 -112 190 Z", "#d2a24a", true, 5)); };
  return GB(x, y, s, R(-13, -30, 26, 560, "#b9803f", 5) + shape("M-120 560 C-110 516 110 516 120 560 Z", "#b9803f", true, 5) + pan(lx, ly, l) + pan(-lx, -ly, r) + P_("M" + f(lx) + " " + f(ly) + " L" + f(-lx) + " " + f(-ly), INK, 27) + P_("M" + f(lx) + " " + f(ly) + " L" + f(-lx) + " " + f(-ly), "#d2a24a", 17) + circle(0, 0, 25, "#c4532c", false, 5));
}
function chainV(P, t) { var g = "", i, n = 9; for (i = 0; i < n; i++) { var q = pathPt(P, (i + 0.5) / n), e = pathPt(P, (i + 0.6) / n), a = Math.atan2(e[1] - q[1], e[0] - q[0]) * 57.3; g += GB(q[0], q[1] + 4 * Math.sin(t * 4 + i), 1, E(0, 0, i % 2 ? 20 : 20, i % 2 ? 6 : 13, "none", 14) + '<ellipse rx="20" ry="' + (i % 2 ? 6 : 13) + '" fill="none" stroke="#aeb7bd" stroke-width="7"/>', a); } return g; }
