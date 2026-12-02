// إزاي بيبنوا كوبري فوق المية؟ مشهد لكل سطر (0 لـ21)، بستايل السكتش (ورق كريمي، خط غامق، تظليل، ألوان هادية)
// العالم 640×1045، والكاميرا [x, y, zoom] والنص هو (320, 522).
// المراحل من 3 لـ10 مرسومة على رسمة واحدة: قطاع في النهر عند رجل الكوبري (sect)، والكاميرا ماشية معاها.
// ومن 13 لـ17 على رسمة واحدة: الكوبري من الجنب (elev).
var STILL = {};
var WATER = "#a9c6d3", WATERD = "#86aabd", MUD = "#b9a47e", ROCKC = "#8f877a", STEEL = "#8b8f96", WOOD = "#a9773f", SEPIA = "#e6d3ad", COAT = "#3d4a5c", HAT = "#26221f", ASPH = "#4a4744", GRASS = "#9aa86a";
function ar(n) { return String(n).replace(/\d/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[d]; }); }
function G(x, y, s, inner, rot) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ')' + (rot ? ' rotate(' + f(rot) + ')' : "") + ' scale(' + f(s) + ')">' + inner + '</g>'; }
function op(o, inner) { return o <= 0 ? "" : '<g opacity="' + f(clamp(o)) + '">' + inner + '</g>'; }
function line(x1, y1, x2, y2, col, w, ex) { return '<path d="M' + f(x1) + ' ' + f(y1) + ' L' + f(x2) + ' ' + f(y2) + '" stroke="' + (col || INK) + '" stroke-width="' + (w || 2) + '" stroke-linecap="round"' + (ex || "") + '/>'; }
function wrap(v, a, b) { var w = b - a; return a + (((v - a) % w) + w) % w; }
function outQ(x) { x = clamp(x); return 1 - (1 - x) * (1 - x); }
function hatchR(x, y, w, h, p) { return '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '" fill="url(#' + (p || "hatch") + ')"/>'; }
function bubble(x, y, k, inner) { k = pop(k); return k <= 0 ? "" : G(x, y, k, inner); }
function qMark(x, y, k) { return bubble(x, y, k, circle(0, 0, 56, BONE, false, 3) + T("؟", 0, 30, 90, ORANGE, 900)); }
function sky() { return paper(); }
function cloud(x, y, s) { return G(x, y, s, '<path d="M-60 0 C-62 -26 -30 -34 -18 -20 C-10 -46 30 -44 34 -18 C52 -28 72 -8 60 0 Z" fill="' + BONE + '" stroke="' + INK + '" stroke-width="1.6"/>'); }
function clouds(t, y) { return cloud(wrap(80 + t * 8, -100, 760), (y || 120), 1) + cloud(wrap(430 + t * 6, -100, 760), (y || 120) + 50, 0.8); }

// ── مية: (x0..x1) من y لـyB، بموجة فوق ماشية وخطوط تيار ──
function water(x0, x1, y, yB, t, o) {
  o = o || {}; var s = '<rect x="' + f(x0) + '" y="' + f(y) + '" width="' + f(x1 - x0) + '" height="' + f(yB - y) + '" fill="' + WATER + '"/>';
  var d = "M" + f(x0) + " " + f(y);
  for (var x = x0; x <= x1; x += 10) d += " L" + f(x) + " " + f(y + Math.sin(x / 26 - t * 3) * 3);
  s += '<path d="' + d + '" stroke="' + INK + '" stroke-width="2" fill="none"/>';
  if (!o.still) for (var i = 0; i < 14; i++) { var yy = y + 24 + hash(i) * (yB - y - 40), xx = wrap(x0 + hash(i + 9) * (x1 - x0) + t * (o.flow == null ? 40 : o.flow), x0, x1 - 30); if (yy < yB - 10) s += line(xx, yy, Math.min(x1, xx + 26), yy, "#fff", 2, ' opacity=".55"'); }
  return s;
}
// قاع النهر: طين (BED لـROCK) وصخر تحته
function ground(x0, x1, bed, rock) {
  return '<rect x="' + f(x0) + '" y="' + f(bed) + '" width="' + f(x1 - x0) + '" height="' + f(rock - bed) + '" fill="' + MUD + '"/><rect x="' + f(x0) + '" y="' + f(bed) + '" width="' + f(x1 - x0) + '" height="' + f(rock - bed) + '" fill="url(#soilDots)"/>'
    + '<rect x="' + f(x0) + '" y="' + f(rock) + '" width="' + f(x1 - x0) + '" height="900" fill="' + ROCKC + '"/>' + hatchR(x0, rock, x1 - x0, 900, "hatchD")
    + line(x0, bed, x1, bed, INK, 2.4) + '<path d="M' + f(x0) + ' ' + f(rock) + ' Q' + f((x0 + x1) / 2) + ' ' + f(rock - 14) + ' ' + f(x1) + ' ' + f(rock) + '" stroke="' + INK + '" stroke-width="2.4" fill="none"/>';
}

// ══ القطاع عند رجل الكوبري ══════════════════════════════
var WS = 400, BED = 700, ROCK = 880, DL = 212, DR = 428;   // سطح المية، القاع، الصخر، جدارين السد
// لوح حديد (ستارة ألواح) من فوق top بطول len
function sheetWall(x, top, len) { var s = R(x - 8, top, 16, len, STEEL, 1.8); for (var y = top + 8; y < top + len; y += 16) s += line(x - 8, y, x + 8, y + 6, INK, 1, ' opacity=".4"'); return s + R(x - 10, top - 6, 20, 8, "#6c7076", 1.4); }
// o: lvl (مستوى المية جوه السد)، walls (0..1 دق الألواح)، lift (0..1 شيل الألواح)، piles، cap، pier (0..1)، men
function sect(t, o) {
  o = o || {}; var lvl = o.lvl == null ? WS : o.lvl, inDam = o.walls > 0 && (o.lift || 0) < 0.5;
  var s = sky() + clouds(t, 110) + ground(-700, 1340, BED, ROCK);
  if (!inDam) s += water(-700, 1340, WS, BED, t);
  else { s += water(-700, DL, WS, BED, t) + water(DR, 1340, WS, BED, t); if (lvl < BED - 2) s += water(DL, DR, lvl, BED, t, { still: true, flow: 0 }); }
  // الخوازيق: ٤ بطول ٢٣٠ من القاع للصخر
  if (o.piles != null) { [250, 292, 348, 390].forEach(function (x, i) { var k = clamp(o.piles * 1.25 - i * 0.08), top = 672 - (1 - ease(k)) * 240; if (k > 0) s += R(x - 8, top, 16, 230, "#b8b1a2", 1.8) + hatchR(x - 8, top, 16, 230) + '<path d="M' + f(x - 8) + ' ' + f(top + 230) + ' L' + f(x) + ' ' + f(top + 246) + ' L' + f(x + 8) + ' ' + f(top + 230) + ' Z" fill="#b8b1a2" stroke="' + INK + '" stroke-width="1.6"/>'; }); }
  // القاعدة
  if (o.cap) { var h = 42 * ease(o.cap); s += R(232, BED - h, 176, h, CONC, 2) + hatchR(232, BED - h, 176, h); }
  // الرجل
  if (o.pier) { var H = 440 * ease(o.pier), top = BED - 42 - H; s += R(286, top, 68, H, "#d2ccbf", 2) + hatchR(286, top, 68, H); if (o.pier >= 1) s += R(262, top - 22, 116, 24, "#d2ccbf", 2, 2) + hatchR(262, top - 22, 116, 24); }
  // جدارين السد
  if (o.walls > 0) {
    var up = ease(o.lift || 0) * 520, dn = function (k) { return 330 - (1 - ease(clamp(k))) * 330 - up; };
    var wl = sheetWall(DL, dn(o.walls * 1.3), 450) + sheetWall(DR, dn(o.walls * 1.3 - 0.3), 450);
    s += op(1 - ease((o.lift || 0) * 1.4 - 0.4), wl);
  }
  if (o.men) for (var m = 0; m < o.men; m++) s += worker(255 + m * 65, BED - (o.cap ? 42 : 0), 0.34, t + m * 1.3, CREW[m % CREW.length]);
  return s;
}
// ── عمال ومهندسين بشكل حقيقي (من قدام): خوذة، صديري عاكس، بنطلون شغل، بوت، وفي إيده أداة ──
// o: {helmet, vest, shirt, pants, skin, tool: "shovel"|"plans"|"drill"|"tablet", eng: مهندس (قميص وخوذة بيضا)، look: لفة الراس}
var CREW = [
  { helmet: "#f2c94c", vest: "#e8772e", shirt: "#4f6d8a", pants: "#3d4a5c", skin: "#c98d6c", tool: "shovel" },
  { helmet: "#ffffff", vest: "#d7e04a", shirt: "#e9e4d6", pants: "#5a5650", skin: "#d9a184", tool: "plans", eng: true },
  { helmet: "#f2c94c", vest: "#e8772e", shirt: "#7b5a44", pants: "#2f343c", skin: "#a8714f", tool: "drill" },
  { helmet: "#2f6fb0", vest: "#d7e04a", shirt: "#e9e4d6", pants: "#3d4a5c", skin: "#c98d6c", tool: "tablet", eng: true }
];
function worker(x, y, s, t, o) {
  o = o || CREW[0]; var g = "", sk = o.skin || SKIN, br = Math.sin(t * 1.8 + x) * 1.2, act = o.tool === "shovel" ? Math.sin(t * 3 + x) : 0;
  // رجلين وبوت
  g += shape("M-17 -96 L-3 -96 L-4 -14 L-18 -14 Z", o.pants, false, 1.8) + shape("M3 -96 L17 -96 L18 -14 L4 -14 Z", o.pants, false, 1.8);
  g += line(-11, -60, -11, -50, INK, 1, ' opacity=".35"') + line(11, -60, 11, -50, INK, 1, ' opacity=".35"');
  g += '<path d="M-20 -16 H-2 V-2 H-24 Q-24 -12 -20 -16 Z M2 -16 H20 Q24 -12 24 -2 H2 Z" fill="#5a3d2b" stroke="' + INK + '" stroke-width="1.6"/>' + R(-25, -3, 23, 4, "#2a2622", 0) + R(2, -3, 23, 4, "#2a2622", 0);
  // حزام وجسم بالقميص
  g += R(-19, -102, 38, 7, "#2a2622", 1.2, 2) + R(-3, -101, 6, 5, "#c9a24a", 0.8);
  g += shape("M-22 -160 C-25 -135 -22 -112 -19 -100 L19 -100 C22 -112 25 -135 22 -160 C10 -168 -10 -168 -22 -160 Z", o.shirt, true, 1.8);
  // الصديري العاكس بشريطين
  g += '<path d="M-21 -158 L-8 -160 L-6 -104 L-19 -102 C-22 -120 -24 -140 -21 -158 Z M21 -158 L8 -160 L6 -104 L19 -102 C22 -120 24 -140 21 -158 Z" fill="' + o.vest + '" stroke="' + INK + '" stroke-width="1.6"/>';
  g += R(-21, -132, 15, 5, "#eef0ee", 0.8) + R(6, -132, 15, 5, "#eef0ee", 0.8) + R(-20, -118, 14, 5, "#eef0ee", 0.8) + R(6, -118, 14, 5, "#eef0ee", 0.8);
  if (o.eng) g += '<path d="M-5 -162 L0 -150 L5 -162" stroke="' + INK + '" stroke-width="1.4" fill="#fff"/>' + line(0, -150, 0, -104, INK, 1, ' opacity=".4"') + R(10, -150, 6, 8, "#46698a", 0.8);
  // الدراعين حسب الأداة
  var arm = function (sx, sy, ex, ey, col) { return '<path d="M' + f(sx) + ' ' + f(sy) + ' Q' + f((sx + ex) / 2 + (sx > 0 ? 6 : -6)) + ' ' + f((sy + ey) / 2) + ' ' + f(ex) + ' ' + f(ey) + '" stroke="' + INK + '" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M' + f(sx) + ' ' + f(sy) + ' Q' + f((sx + ex) / 2 + (sx > 0 ? 6 : -6)) + ' ' + f((sy + ey) / 2) + ' ' + f(ex) + ' ' + f(ey) + '" stroke="' + col + '" stroke-width="10" fill="none" stroke-linecap="round"/>' + circle(ex, ey, 5.5, sk, false, 1.4); };
  var tool = "", aL, aR;
  if (o.tool === "shovel") { var py = -118 + act * 10; aL = [-24, py]; aR = [24, py + 20]; tool = line(-40, py - 40, 34, py + 60, WOOD, 4) + '<path d="M28 ' + f(py + 54) + ' L46 ' + f(py + 50) + ' L50 ' + f(py + 82) + ' L34 ' + f(py + 86) + ' Z" fill="' + STEEL + '" stroke="' + INK + '" stroke-width="1.6"/>'; }
  else if (o.tool === "plans") { aL = [-18, -128]; aR = [18, -128 + br]; tool = G(0, -136 + br, 1, '<path d="M-34 -14 L34 -18 L36 16 L-32 18 Z" fill="#d9e6ef" stroke="' + INK + '" stroke-width="1.6"/>' + line(-26, -6, 24, -9, BLUE, 1.6) + line(-24, 4, 10, 2, BLUE, 1.6) + R(14, -2, 12, 10, "none", 1.2) + circle(-36, 0, 4, BONE, false, 1) + circle(38, -1, 4, BONE, false, 1)); }
  else if (o.tool === "drill") { var vib = Math.sin(t * 40) * 1.5; aL = [-14, -112 + vib]; aR = [14, -112 + vib]; tool = R(-24 + vib, -124 + vib, 48, 14, "#c9a24a", 1.6, 3) + R(-7 + vib, -114 + vib, 14, 70, "#c9a24a", 1.6, 3) + line(vib, -44, vib, -6, STEEL, 5) + (Math.sin(t * 20) > 0.3 ? '<path d="M-10 -4 l-8 -6 M10 -4 l8 -6 M0 -2 v-8" stroke="' + MUD + '" stroke-width="3" stroke-linecap="round"/>' : ""); }
  else { aL = [-12, -130]; aR = [22, -112 + br]; tool = R(-26, -150, 26, 34, "#2a2622", 1.4, 3) + R(-23, -147, 20, 26, "#9fc3d6", 0.6, 2) + line(-20, -140, -8, -140, "#fff", 1.4, ' opacity=".8"'); }
  g += arm(-20, -154, aL[0], aL[1], o.shirt) + arm(20, -154, aR[0], aR[1], o.shirt) + tool;
  // الرقبة والراس
  var lk = o.look || Math.sin(t * 0.7 + x) * 1.5;
  g += R(-6, -172, 12, 12, sk, 1.4);
  g += '<g transform="translate(' + f(lk) + ' 0)">';
  g += '<ellipse cx="0" cy="-186" rx="14" ry="16" fill="' + sk + '" stroke="' + INK + '" stroke-width="1.6"/><ellipse cx="-14" cy="-185" rx="3" ry="5" fill="' + sk + '" stroke="' + INK + '" stroke-width="1.2"/><ellipse cx="14" cy="-185" rx="3" ry="5" fill="' + sk + '" stroke="' + INK + '" stroke-width="1.2"/>';
  var blink = (t * 0.6 + hash(x)) % 3 < 0.08;
  g += line(-9, -192, -3, -193, INK, 1.6) + line(3, -193, 9, -192, INK, 1.6);
  g += blink ? line(-8, -187, -4, -187, INK, 1.4) + line(4, -187, 8, -187, INK, 1.4) : circle(-6, -187, 1.8, INK, false, 0) + circle(6, -187, 1.8, INK, false, 0);
  g += '<path d="M0 -185 L-2 -178 L1.5 -178" stroke="' + INK + '" stroke-width="1.1" fill="none"/>';
  if (o.eng) g += '<path d="M-5 -174 Q0 -171 5 -174" stroke="' + INK + '" stroke-width="1.3" fill="none"/>';
  else g += '<path d="M-10 -180 Q-8 -168 0 -167 Q8 -168 10 -180 Q6 -173 0 -173 Q-6 -173 -10 -180 Z" fill="#3a2a22" opacity=".75"/>' + line(-4, -175, 4, -175, INK, 1.3);
  // الخوذة
  g += '<path d="M-17 -194 C-17 -214 17 -214 17 -194 Z" fill="' + o.helmet + '" stroke="' + INK + '" stroke-width="1.8"/>' + R(-21, -196, 42, 5, o.helmet, 1.6, 2) + line(0, -212, 0, -196, INK, 1, ' opacity=".35"');
  g += '</g>';
  return G(x, y, s, g);
}

// دقاق خوازيق فوق (x, top) بيخبط
function hammer(x, top, t, on) { var b = on ? Math.abs(Math.sin(t * 7)) * 36 : 10, s = line(x - 26, top - 210, x - 26, 330, "#6c7076", 5) + line(x + 26, top - 210, x + 26, 330, "#6c7076", 5) + R(x - 36, top - 220, 72, 14, CR, 1.8); s += R(x - 20, top - 20 - b - 50, 40, 50, ORANGE, 2, 4) + hatchR(x - 20, top - 70 - b, 40, 50); if (on && b < 8) s += '<path d="M' + f(x - 34) + ' ' + f(top - 6) + ' l-14 -8 M' + f(x + 34) + ' ' + f(top - 6) + ' l14 -8 M' + f(x - 30) + ' ' + f(top + 4) + ' l-16 2 M' + f(x + 30) + ' ' + f(top + 4) + ' l16 2" stroke="' + ORANGE + '" stroke-width="3" stroke-linecap="round"/>'; return s; }
// طلمبة على حرف السد والخرطوم بيرمي المية بره
function pump(t, k) {
  var s = R(150, WS - 112, 74, 50, "#c9a24a", 2, 6) + hatchR(150, WS - 112, 74, 50) + circle(187, WS - 87, 13, STEEL, false, 1.6) + line(187 + Math.cos(t * 12) * 9, WS - 87 + Math.sin(t * 12) * 9, 187, WS - 87, INK, 2);
  s += '<path d="M224 ' + f(WS - 90) + ' Q300 ' + f(WS - 120) + ' 300 ' + f(WS - 40) + ' V' + f(BED - 20) + '" stroke="' + INK + '" stroke-width="9" fill="none"/><path d="M224 ' + f(WS - 90) + ' Q300 ' + f(WS - 120) + ' 300 ' + f(WS - 40) + ' V' + f(BED - 20) + '" stroke="#5e6268" stroke-width="6" fill="none"/>';
  s += '<path d="M150 ' + f(WS - 90) + ' Q110 ' + f(WS - 90) + ' 100 ' + f(WS - 60) + '" stroke="' + INK + '" stroke-width="9" fill="none"/><path d="M150 ' + f(WS - 90) + ' Q110 ' + f(WS - 90) + ' 100 ' + f(WS - 60) + '" stroke="#5e6268" stroke-width="6" fill="none"/>';
  if (k > 0) for (var i = 0; i < 10; i++) { var q = wrap(t * 1.6 + i / 10, 0, 1); s += circle(100 - q * 50, WS - 60 + q * q * 70, 4, WATERD, false, 1); }
  return s;
}

// ══ الكوبري من الجنب ══════════════════════════════════════
var EW = 640, EB = 900, ER = 990, DY = 380, P1 = 170, P2 = 470;   // سطح المية، القاع، الصخر، مستوى الكوبري، الرجلين
function bank(side) { var x = side < 0 ? -600 : 600, d = side < 0 ? "M-600 " + DY + " H40 L110 " + EB + " H-600 Z" : "M1240 " + DY + " H600 L530 " + EB + " H1240 Z"; return shape(d, "#c9b48a", true, 2) + R(side < 0 ? -600 : 600, DY - 10, 640, 12, GRASS, 1.6); }
function epier(x, k) { if (k <= 0) return ""; var h = (EB - DY - 20) * ease(k), s = R(x - 16, EB - h, 32, h, "#d2ccbf", 2) + hatchR(x - 16, EB - h, 32, h) + R(x - 34, EB - 12, 68, 22, CONC, 1.8); for (var i = 0; i < 3; i++) s += R(x - 26 + i * 22, EB + 10, 8, ER - EB, "#b8b1a2", 1.4); return s; }
// حتت الكوبري: n = عدد الحتت لكل ناحية (0..6)، close = قفلة النص، mid = الفرق
function segsOf(x, n, col) { var s = ""; for (var i = 0; i < n; i++) { var w = 25, hh = 30 - i * 2.5; s += R(x + i * w, DY, w, hh, col || "#d8d2c4", 1.6) + R(x - (i + 1) * w, DY, w, hh, col || "#d8d2c4", 1.6); } return s; }
function elev(t, o) {
  o = o || {}; var s = sky() + clouds(t, 110) + ground(-700, 1340, EB, ER) + water(-700, 1340, EW, EB, t) + bank(-1) + bank(1);
  s += epier(P1, o.piers == null ? 1 : o.piers) + epier(P2, o.piers == null ? 1 : o.piers);
  var n = o.n == null ? 6 : o.n;
  if (n > 0) s += segsOf(P1 + 0, Math.min(n, 6)) + segsOf(P2, Math.min(n, 6));
  if (o.full) s += R(40, DY, 560, 18, "#d8d2c4", 1.8) + hatchR(40, DY, 560, 18);
  if (o.asph) { var a = ease(o.asph); s += R(40, DY - 8, 560 * a, 8, ASPH, 1.4); }
  if (o.rail) { var r = ease(o.rail); for (var x = 44; x < 40 + 560 * r; x += 14) s += line(x, DY - 8, x, DY - 26, INK, 1.4); s += line(40, DY - 26, 40 + 560 * r, DY - 26, INK, 2.4); }
  if (o.lamps) for (var j = 0; j < 4; j++) { var lx = 90 + j * 150, on = o.lamps > (j + 1) / 5; s += line(lx, DY - 8, lx, DY - 76, INK, 3) + line(lx, DY - 76, lx + 16, DY - 76, INK, 3) + (on ? '<circle cx="' + f(lx + 16) + '" cy="' + f(DY - 70) + '" r="' + f(20 + Math.sin(t * 5 + j) * 2) + '" fill="url(#glowW)"/>' : "") + circle(lx + 16, DY - 72, 5, on ? "#fff3c8" : BONE, false, 1.4); }
  if (o.cars) for (var c = 0; c < 3; c++) { var cx = wrap(-100 + t * 90 + c * 260, -120, 760); s += car(cx, DY - 8, ["#c4532c", "#4f7aa0", "#d4a23a"][c], t); }
  return s;
}
function car(x, y, col, t) { return R(x - 24, y - 18, 48, 12, col, 1.6, 4) + '<path d="M' + f(x - 14) + ' ' + f(y - 18) + ' L' + f(x - 8) + ' ' + f(y - 28) + ' H' + f(x + 10) + ' L' + f(x + 16) + ' ' + f(y - 18) + ' Z" fill="#cfe0e8" stroke="' + INK + '" stroke-width="1.6"/>' + circle(x - 13, y - 5, 5, INK, false, 1) + circle(x + 13, y - 5, 5, INK, false, 1); }
function scale2(t, k) { var a = Math.sin(t * 2.4) * 8 * (1 - k * 0.7); return G(0, 0, 1, line(0, 0, 0, -60, INK, 3) + R(-26, -4, 52, 8, WOOD, 1.4) + G(0, -60, 1, line(-60, 0, 60, 0, INK, 3) + line(-60, 0, -60, 20, INK, 1.4) + line(60, 0, 60, 20, INK, 1.4) + '<path d="M-78 20 Q-60 34 -42 20 Z M42 20 Q60 34 78 20 Z" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="1.4"/>', a)); }

// ══ القيسون (مية عميقة) ═══════════════════════════════════
var CWS = 260, CBED = 820, CROCK = 960;
function caisson(cy, t, o) {   // cy = حرف القطع تحت
  o = o || {}; var s = "", x0 = 190, x1 = 450, ch = 110;
  s += R(x0, cy - ch - 300, x1 - x0, 300, "#c9c2b3", 2.2) + hatchR(x0, cy - ch - 300, x1 - x0, 300);   // الحمل الخرساني فوق
  s += '<path d="M' + x0 + ' ' + f(cy - ch) + ' H' + x1 + ' V' + f(cy) + ' L' + (x1 - 20) + ' ' + f(cy) + ' V' + f(cy - ch + 18) + ' H' + (x0 + 20) + ' V' + f(cy) + ' L' + x0 + ' ' + f(cy) + ' Z" fill="' + WOOD + '" stroke="' + INK + '" stroke-width="2.2"/>' + '<path d="M' + x0 + ' ' + f(cy - ch) + ' H' + x1 + ' V' + f(cy) + ' L' + (x1 - 20) + ' ' + f(cy) + ' V' + f(cy - ch + 18) + ' H' + (x0 + 20) + ' V' + f(cy) + ' L' + x0 + ' ' + f(cy) + ' Z" fill="url(#hatch)"/>';
  s += R(300, cy - ch - 420, 40, 420, STEEL, 1.8);   // أنبوبة الدخول
  if (o.air) { s += '<rect x="' + (x0 + 20) + '" y="' + f(cy - ch + 18) + '" width="' + (x1 - x0 - 40) + '" height="' + f(ch - 18) + '" fill="#f3ecd8"/>'; s += '<rect x="' + (x0 + 20) + '" y="' + f(cy - ch + 18 + (ch - 18) * (1 - ease(o.air)) ) + '" width="' + (x1 - x0 - 40) + '" height="0" fill="none"/>'; }
  return s;
}
function bubbles(t, x, y, h, n) { var s = ""; for (var i = 0; i < n; i++) { var q = wrap(t * 0.5 + hash(i), 0, 1); s += circle(x + (hash(i + 4) - 0.5) * 40 + Math.sin(t * 3 + i) * 4, y - q * h, 3 + hash(i) * 4, "#e8f1f4", false, 1.2); } return s; }
function gauge(x, y, r, v, t) { var a = -2.3 + 4.6 * v + Math.sin(t * 9) * 0.03; return circle(x, y, r, BONE, false, 2.6) + '<path d="M' + f(x + Math.cos(-2.3 - 1.57) * r * 0.8) + ' ' + f(y + Math.sin(-2.3 - 1.57) * r * 0.8) + ' A' + f(r * 0.8) + ' ' + f(r * 0.8) + ' 0 1 1 ' + f(x + Math.cos(2.3 - 1.57) * r * 0.8) + ' ' + f(y + Math.sin(2.3 - 1.57) * r * 0.8) + '" stroke="' + ORANGE + '" stroke-width="6" fill="none" opacity=".5"/>' + line(x, y, x + Math.sin(a) * r * 0.75, y - Math.cos(a) * r * 0.75, INK, 4) + circle(x, y, 6, INK, false, 1); }

// ══ زمان: كوبري بروكلين (برجين بقبوات، كابلات) ═════════════
function bTower(x, yB, h) { var s = R(x - 40, yB - h, 80, h, "#cdb48a", 2.2) + hatchR(x - 40, yB - h, 80, h); [-1, 1].forEach(function (k) { var ax = x + k * 18; s += '<path d="M' + f(ax - 12) + ' ' + f(yB - h * 0.35) + ' V' + f(yB - h * 0.75) + ' Q' + f(ax) + ' ' + f(yB - h * 0.88) + ' ' + f(ax + 12) + ' ' + f(yB - h * 0.75) + ' V' + f(yB - h * 0.35) + ' Z" fill="' + SEPIA + '" stroke="' + INK + '" stroke-width="1.6"/>'; }); return s + R(x - 46, yB - h - 10, 92, 12, "#b89c6e", 1.6); }
function brooklyn(t, yB, s0) {
  var h = 340, s = bTower(170, yB, h) + bTower(470, yB, h), top = yB - h + 6, dk = yB - 120;
  s += '<path d="M170 ' + top + ' Q320 ' + f(dk + 10) + ' 470 ' + top + ' M170 ' + top + ' Q60 ' + f(dk - 40) + ' -120 ' + dk + ' M470 ' + top + ' Q580 ' + f(dk - 40) + ' 760 ' + dk + '" stroke="' + INK + '" stroke-width="3" fill="none"/>';
  for (var i = 0; i < 14; i++) { var x = 190 + i * 20, u = (x - 170) / 300, cy = top + (dk + 10 - top) * 4 * u * (1 - u) * 0.5 + (u * u + (1 - u) * (1 - u) - 1) * 0 ; s += line(x, top + (dk + 10 - top) * 2 * u * (1 - u), x, dk, INK, 1, ' opacity=".6"'); }
  return s + R(-120, dk, 880, 16, "#b89c6e", 2);
}
// شخص من الجنب (ناس زمان): o.hat، o.coat، o.arm، o.beard، o.sit، o.dress (ست)
function person(x, y, s, t, o) {
  o = o || {}; var b = o.still ? 0 : Math.sin(t * 2.2 + x) * 0.8, c = o.coat || COAT, g = "";
  if (o.sit) g += R(-20, -40, 40, 8, WOOD, 1.4) + line(-16, -32, -16, 0, WOOD, 4) + line(16, -32, 16, 0, WOOD, 4) + R(-22, -100, 8, 64, WOOD, 1.4) + '<path d="M-6 -40 H22 V0" stroke="' + INK + '" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M-6 -40 H22 V0" stroke="#2f343c" stroke-width="7" fill="none" stroke-linecap="round"/>';
  else if (o.dress) g += shape("M-14 -88 L-24 0 H24 L14 -88 Z", o.dress, true, 2);
  else g += '<path d="M-6 0 V-40 M6 0 V-40" stroke="' + INK + '" stroke-width="10" stroke-linecap="round"/><path d="M-6 0 V-40 M6 0 V-40" stroke="#2f343c" stroke-width="7" stroke-linecap="round"/>';
  var oy = o.sit ? 0 : 0;
  g += shape("M-15 -36 L-13 -88 C-12 -96 12 -96 13 -88 L16 -36 Z", o.dress || c, true, 2);
  var arms = o.arms == null ? [o.arm || 0.15] : o.arms;
  arms.forEach(function (ang, i) { var sx = i ? -8 : 8, hx = sx + Math.sin(ang) * 34 * (i ? -1 : 1), hy = -84 + Math.cos(ang) * 34; g += line(sx, -84, hx, hy, INK, 9) + line(sx, -84, hx, hy, o.dress || c, 6) + circle(hx, hy, 4.5, SKIN, false, 1.4); });
  g += circle(0, -106, 12, SKIN, false, 1.8);
  if (o.beard) g += shape("M-11 -104 C-10 -88 10 -88 11 -104 C6 -98 -6 -98 -11 -104 Z", "#5a3d2b", false, 1.4);
  if (o.hat === "top") g += R(-11, -140, 22, 26, HAT, 1.4, 2) + R(-17, -116, 34, 5, HAT, 1.2, 2);
  else if (o.hat === "cap") g += '<path d="M-12 -110 a12 11 0 0 1 24 0 h7 v3 h-31 z" fill="' + (o.capCol || "#6d5d4e") + '" stroke="' + INK + '" stroke-width="1.4"/>';
  else if (o.bun) g += circle(-10, -116, 7, "#2b211c", false, 1.2) + '<path d="M-12 -106 a12 12 0 0 1 24 0 z" fill="#2b211c"/>';
  else g += '<path d="M-12 -108 a12 12 0 0 1 24 0 z" fill="' + HAIR + '"/>';
  if (o.hurt) g += '<path d="M-6 -60 l-6 -6 M6 -50 l6 -6" stroke="' + ORANGE + '" stroke-width="3" stroke-linecap="round"/>';
  return G(x, y + b, s, o.flip ? '<g transform="scale(-1 1)">' + g + '</g>' : g);
}
function quay() { var s = R(-600, 900, 1840, 400, "#b89c6e", 2.4) + hatchR(-600, 900, 1840, 400); for (var x = -40; x < 700; x += 60) s += line(x, 900, x, 1300, INK, 1, ' opacity=".35"'); return s; }
function oldPaper() { return '<rect x="-600" y="-700" width="1840" height="2600" fill="' + SEPIA + '"/><rect x="-600" y="-700" width="1840" height="2600" fill="url(#grid)" opacity=".35"/>'; }
function firework(x, y, t, ph) { var q = wrap(t * 0.8 + ph, 0, 1), r = 70 * outQ(q), s = ""; for (var i = 0; i < 12; i++) { var a = i / 12 * 6.283; s += line(x + Math.cos(a) * r * 0.5, y + Math.sin(a) * r * 0.5, x + Math.cos(a) * r, y + Math.sin(a) * r, [ORANGE, "#d4a23a", BLUE][i % 3], 3); } return op(1 - q, s); }

// ════════════════ المشاهد ════════════════
// 0: كوبري فوق نهر عميق والمية جارية تحتيه
shot(0, camMove([320, 560, 0.9], [320, 520, 1.05]), function (u, d, t) {
  var s = elev(t, { full: true, asph: 1, rail: 1, lamps: 1, cars: true });
  s += arrows(t, 120, 780, 520, 780, 4, BLUE, 140);
  return s + qMark(320, 200, (u - 2.6) / 0.5);
});
// 1: طب إزاي يصبّوا خرسانة في مكان كله مية؟ بمب خرسانة بخرطوم بيصب والخرسانة بتسيح في المية
shot(1, camMove([320, 520, 1.15], [320, 560, 1.05]), function (u, d, t) {
  var s = sky() + clouds(t, 120) + ground(-700, 1340, BED, ROCK) + water(-700, 1340, WS, BED, t);
  // البر على الشمال وعليه عربية البمب، والدراع ممدود فوق المية وخرطوم بيصب خرسانة
  s += shape("M-600 330 H120 L180 " + BED + " H-600 Z", "#c9b48a", true, 2) + R(-600, 320, 720, 12, GRASS, 1.6);
  s += R(-70, 262, 200, 40, ORANGE, 2, 4) + hatchR(-70, 262, 200, 40) + R(90, 226, 50, 40, ORANGE, 2, 6) + R(104, 234, 26, 18, "#cfe0e8", 1.4, 3) + R(-60, 240, 60, 24, "#7b6f5f", 1.6, 3);
  [-40, 20, 100].forEach(function (x) { s += circle(x, 306, 15, INK, false, 1) + circle(x, 306, 6, STEEL, false, 1); });
  var sw = Math.sin(t * 1.3) * 4, J0 = [20, 250], J1 = [170, 120 + sw * 0.5], J2 = [330, 150 + sw], J3 = [372, 205 + sw];
  s += members(seg(J0[0], J0[1], J1[0], J1[1]) + seg(J1[0], J1[1], J2[0], J2[1]) + seg(J2[0], J2[1], J3[0], J3[1]), 9, "#e0a23a");
  [J0, J1, J2].forEach(function (j) { s += circle(j[0], j[1], 8, STEEL, false, 1.6); });
  s += R(4, 236, 34, 26, "#7b6f5f", 1.6, 3);
  var hx = 380 + Math.sin(t * 2.2) * 6, hy = 330;
  s += '<path d="M' + f(J3[0]) + ' ' + f(J3[1]) + ' Q' + f(J3[0] + 14) + ' ' + f((J3[1] + hy) / 2) + ' ' + f(hx) + ' ' + f(hy) + '" stroke="' + INK + '" stroke-width="14" fill="none" stroke-linecap="round"/><path d="M' + f(J3[0]) + ' ' + f(J3[1]) + ' Q' + f(J3[0] + 14) + ' ' + f((J3[1] + hy) / 2) + ' ' + f(hx) + ' ' + f(hy) + '" stroke="#3a3a3a" stroke-width="10" fill="none" stroke-linecap="round"/>';
  var p = clamp((u - 0.5) / 0.6);
  if (p > 0) {
    var sy = hy + (WS - hy) * p;
    s += '<path d="M' + f(hx - 6) + ' ' + f(hy) + ' Q' + f(hx - 8) + ' ' + f((hy + sy) / 2) + ' ' + f(hx - 4) + ' ' + f(sy) + ' L' + f(hx + 6) + ' ' + f(sy) + ' Q' + f(hx + 8) + ' ' + f((hy + sy) / 2) + ' ' + f(hx + 6) + ' ' + f(hy) + ' Z" fill="#a9a294" stroke="' + INK + '" stroke-width="1.4"/>';
    s += line(hx, hy + 6, hx, sy, "#d8d2c4", 2, ' stroke-dasharray="6 8" stroke-dashoffset="' + f(-t * 120) + '"');
  }
  var pp = clamp((u - 1.0) / 1.2);
  for (var i = 0; i < 18; i++) { var q = wrap(t * 0.9 + hash(i), 0, 1) * pp, x = hx + (hash(i + 2) - 0.5) * 20 + q * q * 220 * hash(i + 5), y = WS + 10 + q * 270; s += op(1 - q * 0.85, circle(x, y, 8 + q * 24, "#bdb6a8", false, 1.2)); }
  s += label(120, 262, 190, 352, "بمب خرسانة", OLIVE, ease((u - 0.3) / 0.5), 18) + label(hx + 8, 290, 520, 260, "خرطوم", OLIVE, ease((u - 0.8) / 0.5), 18);
  return s + crossMark(500, 560, 1.1, (u - 1.6) / 0.4);
});
// 2: بيحفروا في القاع ياخدوا عينات عشان يعرفوا الأرض الصلبة فين
shot(2, camMove([320, 480, 1.05], [320, 620, 0.98]), function (u, d, t) {
  var s = sky() + clouds(t, 110) + ground(-700, 1340, BED, ROCK) + water(-700, 1340, WS, BED, t), bob = Math.sin(t * 2) * 3;
  s += G(320, WS + bob, 1, shape("M-120 -10 L120 -10 L96 22 L-96 22 Z", "#b86a3c", true, 2) + R(-30, -150, 14, 140, STEEL, 1.6) + R(16, -150, 14, 140, STEEL, 1.6) + R(-40, -160, 80, 14, CR, 1.6) + R(-70, -50, 50, 40, BONE, 1.6, 4));
  var dep = ease((u - 0.3) / 2.2) * (ROCK + 60 - WS);
  s += R(316, WS - 140, 8, dep + 140, "#6c7076", 1.4) + '<path d="M314 ' + f(WS + dep) + ' l6 12 l6 -12" fill="' + STEEL + '" stroke="' + INK + '" stroke-width="1.2"/>';
  s += line(320, WS - 150, 320, WS - 150, INK, 1) + G(320, WS - 160 + bob, 1, '<g transform="rotate(' + f(t * 400) + ')">' + line(-10, 0, 10, 0, INK, 3) + '</g>');
  var core = '<rect x="-30" y="-90" width="60" height="70" fill="' + MUD + '"/><rect x="-30" y="-90" width="60" height="70" fill="url(#soilDots)"/><rect x="-30" y="-20" width="60" height="110" fill="' + ROCKC + '"/>' + hatchR(-30, -20, 60, 110, "hatchD") + line(-30, -20, 30, -20, INK, 2) + '<rect x="-30" y="-90" width="60" height="180" fill="none" stroke="' + INK + '" stroke-width="2.4" rx="8"/>';
  var k = (u - 2.4) / 0.5;
  s += inset(510, 560, 100, core, k);
  return s + label(530, 620, 420, 840, "الأرض الصلبة", ORANGE, ease((u - 2.9) / 0.5), 18) + label(340, ROCK + 30, 150, 980, "عينات", OLIVE, ease((u - 1.6) / 0.5), 20);
});
// 3: في مكان كل رجل بيعملوا السد المؤقت (مكان الرجل بينبض)
shot(3, camMove([320, 600, 0.85], [320, 560, 1.0]), function (u, d, t) {
  var s = sect(t, {}), k = ease((u - 0.4) / 0.6), pl = 1 + 0.08 * Math.sin(t * 6);
  s += op(k, '<rect x="' + f(320 - 108 * pl) + '" y="' + f(WS - 70) + '" width="' + f(216 * pl) + '" height="' + f(BED - WS + 90) + '" fill="none" stroke="' + ORANGE + '" stroke-width="4" stroke-dasharray="14 10" rx="10"/>');
  s += op(k, '<rect x="286" y="' + f(WS - 40) + '" width="68" height="' + f(BED - WS + 40) + '" fill="' + ORANGE + '" opacity="' + f(0.15 + 0.1 * Math.sin(t * 6)) + '"/>');
  return s + label(DR, WS - 70, 520, 240, "السد المؤقت", OLIVE, ease((u - 1.8) / 0.6), 20);
});
// 4: ألواح حديد بتتدق في القاع لحد ما تعمل سور
shot(4, camMove([320, 560, 1.0], [320, 520, 0.95]), function (u, d, t) {
  var w = clamp((u - 0.3) / 3.4), s = sect(t, { walls: w }), dn = 330 - (1 - ease(clamp(w * 1.3))) * 330, dn2 = 330 - (1 - ease(clamp(w * 1.3 - 0.3))) * 330;
  s += hammer(w * 1.3 < 1 ? DL : DR, w * 1.3 < 1 ? dn : dn2, t, w < 1);
  var plan = ""; for (var i = 0; i < 16; i++) { var a = i / 16 * 6.283, on = i < w * 16; if (on) plan += R(Math.cos(a) * 48 - 6, Math.sin(a) * 30 - 4, 12, 8, STEEL, 1); } plan = '<rect x="-90" y="-90" width="180" height="180" fill="' + WATER + '"/>' + plan + T("من فوق", 0, 74, 18, GREY, 800);
  s += inset(520, 230, 80, plan, (u - 1.0) / 0.4);
  return s + label(DL, 600, 90, 520, "ألواح حديد", OLIVE, ease((u - 0.6) / 0.5), 20);
});
// 5: طلمبات بتسحب المية من جوه السور لحد ما القاع يبان
shot(5, camMove([280, 520, 1.08], [320, 580, 0.98]), function (u, d, t) {
  var k = ease((u - 0.3) / (d - 0.8)), lvl = lerp(WS, BED, k), s = sect(t, { walls: 1, lvl: lvl }) + pump(t, 1 - (k >= 1 ? 1 : 0));
  s += arrow(320, lerp(WS, BED, k) - 10, 320, lerp(WS, BED, k) + 40, BLUE, 4, k < 1 ? 1 : 0);
  return s + label(187, WS - 112, 80, 220, "طلمبة", OLIVE, ease((u - 0.4) / 0.5), 20);
});
// 6: أوضة ناشفة في نص النهر يشتغلوا فيها
shot(6, camMove([320, 600, 1.1], [320, 640, 1.65]), function (u, d, t) {
  var s = sect(t, { walls: 1, lvl: BED });
  s += worker(244, BED, 0.5, t, CREW[0]) + worker(296, BED, 0.5, t + 1, CREW[2]) + worker(350, BED, 0.52, t + 2, CREW[1]) + worker(398, BED, 0.5, t + 3, CREW[3]);
  s += op(ease((u - 0.6) / 0.5), T("عمال", 270, BED - 122, 22, OLIVE, 800) + line(232, BED - 116, 308, BED - 116, OLIVE, 2)) + op(ease((u - 1.2) / 0.5), T("مهندسين", 372, BED - 122, 18, OLIVE, 800) + line(336, BED - 116, 412, BED - 116, OLIVE, 2));
  for (var i = 0; i < 4; i++) { var q = wrap(t * 0.8 + i * 0.25, 0, 1); s += circle(DL + 10, WS + 40 + q * 250, 3, WATERD, false, 0.8) + circle(DR - 10, WS + 80 + q * 210, 3, WATERD, false, 0.8); }
  return s + numBox("ناشفة", 320, 470, (u - 0.8) / 0.4, 26);
});
// 7: طين القاع ضعيف: بلوك تقيل بيغطس فيه
shot(7, camMove([320, 640, 1.5], [320, 660, 1.7]), function (u, d, t) {
  var s = sect(t, { walls: 1, lvl: BED }), sink = 60 * ease((u - 0.6) / 1.8);
  // كتلة وزن حديد (شكل الوزن المعروف بشبه منحرف ومقبض فوق) بتغطس في الطين
  var wy = BED + sink, wob = Math.sin(t * 14) * 1.2 * (sink < 59 ? 1 : 0);
  s += G(320 + wob, wy, 1, '<path d="M-30 -112 C-30 -150 30 -150 30 -112" stroke="' + INK + '" stroke-width="20" fill="none"/><path d="M-30 -112 C-30 -150 30 -150 30 -112" stroke="#4a4744" stroke-width="15" fill="none"/>'
    + shape("M-50 -112 H50 L72 0 H-72 Z", "#4a4744", false, 2.6) + '<path d="M-50 -112 H50 L72 0 H-72 Z" fill="url(#hatchW)"/>' + line(-44, -104, 44, -104, "#8b8f96", 3) + T("طن", 0, -30, 40, "#fff", 900));
  s += '<path d="M248 ' + f(BED) + ' q-12 ' + f(-sink * 0.3) + ' -26 0 M392 ' + f(BED) + ' q12 ' + f(-sink * 0.3) + ' 26 0" stroke="' + INK + '" stroke-width="2" fill="' + MUD + '"/>' + numBox("آلاف الأطنان", 320, 410, (u - 0.3) / 0.4, 16);
  s += arrows(t, 320, 450, 320, 525, 3, ORANGE, 90);
  return s + op(ease((u - 1.2) / 0.5), T("طين ضعيف", 320, 845, 30, ORANGE, 900));
});
// 8: بيدقوا خوازيق لحد ما توصل للصخر
shot(8, camMove([320, 620, 1.0], [320, 720, 1.0]), function (u, d, t) {
  var k = clamp((u - 0.3) / 4.0), s = sect(t, { walls: 1, lvl: BED, piles: k });
  var top = 672 - (1 - ease(clamp(k * 1.25 - 0.24))) * 240;
  if (k < 1) s += hammer(348, top, t, true);
  s += label(250, 760, 100, 820, "خوازيق", OLIVE, ease((u - 0.6) / 0.5), 22);
  s += '<path d="M470 ' + BED + ' V' + ROCK + '" stroke="' + BLUE + '" stroke-width="3"/>' + line(458, BED, 482, BED, BLUE, 3) + line(458, ROCK, 482, ROCK, BLUE, 3);
  s += numBox("+٤٠ متر", 540, 790, (u - 2.0) / 0.4, 20);
  return s + label(320, ROCK + 40, 520, 960, "الصخر", ORANGE, ease((u - 4.2) / 0.5), 22);
});
// 9: قاعدة خرسانة تخينة فوق الخوازيق بتوزع الحمل
shot(9, camMove([320, 700, 1.1], [320, 660, 1.05]), function (u, d, t) {
  var c = clamp((u - 0.3) / 2.0), s = sect(t, { walls: 1, lvl: BED, piles: 1, cap: c, men: c < 1 ? 2 : 0 });
  if (c < 1) s += G(320, 520, 1, R(-14, -120, 28, 120, "#6c7076", 1.6) + '<path d="M-6 0 Q0 ' + f(30 + Math.sin(t * 8) * 6) + ' 6 0" fill="' + CONC + '" stroke="' + INK + '"/>');
  var a = ease((u - 2.6) / 0.6);
  if (a > 0) { s += arrow(320, 560, 320, 650, ORANGE, 5, a); [250, 292, 348, 390].forEach(function (x) { s += arrow(320, 690, x, 860, ORANGE, 3, a * (0.7 + 0.3 * Math.sin(t * 4 + x))); }); }
  return s + label(400, 680, 520, 560, "قاعدة خرسانة", OLIVE, ease((u - 1.0) / 0.5), 20);
});
// 10: الرجل بتطلع لفوق، وبعدين يشيلوا السد والمية ترجع
shot(10, camMove([320, 640, 1.0], [320, 520, 0.82]), function (u, d, t) {
  var p = clamp((u - 0.2) / 2.2), lift = clamp((u - 2.8) / 1.4), s = sect(t, { walls: 1, lift: lift, lvl: lift > 0.5 ? WS : BED, piles: 1, cap: 1, pier: p });
  s += label(354, 500, 520, 380, "الرجل", OLIVE, ease((u - 0.8) / 0.5), 22);
  return s + (lift > 0 ? arrow(DL, 300, DL, 180, ORANGE, 4, ease(lift * 2)) + arrow(DR, 300, DR, 180, ORANGE, 4, ease(lift * 2)) : "");
});
// 11: مية عميقة أوي: صندوق ضخم مفتوح من تحت (القيسون) بينزل
shot(11, camMove([320, 440, 0.9], [320, 600, 0.85]), function (u, d, t) {
  var s = sky() + clouds(t, 90) + ground(-700, 1340, CBED, CROCK) + water(-700, 1340, CWS, CBED, t), cy = lerp(CWS + 60, CBED - 4, ease((u - 0.2) / 3.2));
  s += caisson(cy, t);
  s += '<path d="M600 ' + CWS + ' V' + CBED + '" stroke="' + BLUE + '" stroke-width="3"/>' + line(588, CWS, 612, CWS, BLUE, 3) + line(588, CBED, 612, CBED, BLUE, 3) + op(ease((u - 0.4) / 0.4), T("عميق", 570, (CWS + CBED) / 2, 22, BLUE, 800, "end"));
  return s + label(450, cy - 50, 560, cy + 120 > 980 ? 960 : cy + 120, "القيسون", OLIVE, ease((u - 1.6) / 0.5), 22) + op(ease((u - 2.6) / 0.4), arrow(320, cy + 20, 320, cy - 60, ORANGE, 3, 1) + T("مفتوح من تحت", 320, cy + 50, 18, ORANGE, 800));
});
// 12: بيضخوا هوا مضغوط يزق المية لبره، والعمال بيحفروا جوه
shot(12, camMove([320, 780, 1.0], [320, 760, 1.55]), function (u, d, t) {
  var s = sky() + ground(-700, 1340, CBED, CROCK) + water(-700, 1340, CWS, CBED, t), cy = CBED - 4 + 30 * ease((u - 2.0) / 3.5), air = ease((u - 0.3) / 1.4);
  s += caisson(cy, t);
  var top = cy - 110 + 18, wl = lerp(top, cy, air);
  s += '<rect x="210" y="' + f(top) + '" width="220" height="' + f(cy - top) + '" fill="#f3ecd8"/><rect x="210" y="' + f(wl) + '" width="220" height="' + f(Math.max(0, cy - wl)) + '" fill="' + WATER + '"/>';
  s += bubbles(t, 200, cy + 10, 400, 10 * air) + bubbles(t + 3, 440, cy + 10, 400, 10 * air);
  s += arrows(t, 320, cy - 290, 320, cy - 120, 3, BLUE, 30);
  if (air > 0.8) for (var m = 0; m < 3; m++) { var mx = 250 + m * 70, sw = Math.sin(t * 5 + m) * 0.6; s += person(mx, cy - 4, 0.6, t + m, { hat: "cap", coat: ["#6d5d4e", COAT, "#7b6f5f"][m], arm: 1.4 + sw }) + line(mx + 18, cy - 50 + sw * 10, mx + 26, cy - 4, WOOD, 3); }
  s += label(320, cy - 200, 480, cy - 330, "هوا مضغوط", BLUE, ease((u - 0.6) / 0.5), 20);
  return s;
});
// 13: الرجول خلصت، ودور الجزء اللي بنمشي عليه
shot(13, camMove([320, 600, 0.9], [320, 460, 1.0]), function (u, d, t) {
  var s = elev(t, { n: 0, piers: 1 }), k = ease((u - 0.8) / 0.6);
  s += op(k, '<rect x="40" y="' + DY + '" width="560" height="22" fill="none" stroke="' + ORANGE + '" stroke-width="3" stroke-dasharray="12 8" stroke-dashoffset="' + f(-t * 30) + '"/>');
  return s + bubble(320, 250, (u - 1.6) / 0.4, R(-140, -32, 280, 58, BONE, 2.4, 12) + T("الجزء اللي بنمشي عليه", 0, 10, 22, INK, 900));
});
// 14: حتة حتة من عند كل رجل للناحيتين، متوازن زي الميزان
shot(14, camMove([170, 420, 1.6], [320, 440, 1.05]), function (u, d, t) {
  var g = clamp((u - 0.2) / 3.6), n = Math.floor(g * 6 + 0.001), s = elev(t, { n: n });
  if (n < 6) { var fr = (g * 6) % 1; [P1, P2].forEach(function (x) { s += R(x + n * 25, DY - 40 * (1 - ease(fr)), 25, 30 - n * 2.5, ORANGE, 1.6) + R(x - (n + 1) * 25, DY - 40 * (1 - ease(clamp(fr - 0.3) / 0.7)), 25, 30 - n * 2.5, ORANGE, 1.6); }); }
  s += G(170, 230, 0.9, scale2(t, g));
  return s + label(P1 - 25, DY + 10, 70, 540, "حتة", OLIVE, ease((u - 0.6) / 0.5), 22);
});
// 15: الحتتين بيتقابلوا في النص بفرق سنتيمترات
shot(15, camMove([320, 420, 1.0], [320, 395, 2.6]), function (u, d, t) {
  var gap = 18 * (1 - ease((u - 0.3) / 2.2)), s = elev(t, { n: 6 });
  s += R(P1 + 150, DY, 0, 0, INK, 0);
  s += R(320 - gap / 2 - 10, DY, 10, 16, "#d8d2c4", 1.4) + R(320 + gap / 2, DY, 10, 16, "#d8d2c4", 1.4);
  if (gap < 1) s += ring(320, DY + 8, 26, t, ease((u - 2.5) / 0.5));
  return s + numBox("سنتيمترات", 320, DY - 40, (u - 1.2) / 0.4, 8);
});
// 16: حتت جاهزة على البر، وونش عايم يرفعها ويركبها
shot(16, camMove([420, 460, 1.0], [400, 460, 1.0]), function (u, d, t) {
  var s = elev(t, { n: 6, full: false }), lift = ease((u - 0.4) / 2.2), bob = Math.sin(t * 2) * 3, bx = 560;
  s += G(bx, EW + bob, 1, shape("M-90 -6 L90 -6 L72 26 L-72 26 Z", "#b86a3c", true, 2) + R(-30, -60, 60, 54, CR, 1.8) + members(seg(0, -60, -120, -300) + seg(20, -60, -120, -300), 4));
  var hx = bx - 120, hy = lerp(EW - 30, DY + 40, lift) + bob;
  s += line(hx, EW - 300 + bob, hx, hy - 30, INK, 1.6) + R(hx - 60, hy - 30, 120, 26, ORANGE, 1.8) + hatchR(hx - 60, hy - 30, 120, 26);
  return s + label(bx + 40, EW - 30, 600, 300, "ونش عايم", OLIVE, ease((u - 0.6) / 0.5), 20) + label(hx, hy - 17, 140, 260, "حتة جاهزة", OLIVE, ease((u - 1.4) / 0.5), 18);
});
// 17: الأسفلت والسور والإنارة، والكوبري جاهز
shot(17, camMove([320, 420, 1.3], [320, 540, 0.95]), function (u, d, t) {
  var s = elev(t, { full: true, asph: clamp((u - 0.2) / 1.0), rail: clamp((u - 1.0) / 1.0), lamps: clamp((u - 1.8) / 1.2), cars: u > 3.0 });
  return s + bubble(320, 200, (u - 3.0) / 0.4, R(-80, -30, 160, 54, OLIVE, 2.4, 12) + T("جاهز ✓", 0, 10, 26, "#fff", 900));
});
