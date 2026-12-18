// خلط المنظفات: مشهد لكل سطر (0 لـ22)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص (320, 522).
// رسومات مشتركة: الحمام من الجنب bathroom() (الباب والشباك والجردل والتواليت) وزيزو (person «zizo»)،
// وقطاع الزور والرئة lungSec()، وجزيئات atom()/mol، وخندق الحرب trench().
var FY = 930, MS = 2.4, ZX = 200, ZHY = FY - 90 * MS;
var WALLC = "#efe3c8", TILE = "#dfe9e6", TILEL = "#c3d0cc", FLOORT = "#cdbf9f", GAS = "#c8d35a", GASD = "#8f9c2e", WATER = "#8fc3dc", WATERL = "#d3eaf3";
var CLC = "#8fbf3f", OXC = "#d9584a", NAC = "#9b7fc4", HC = "#f4f1ea", NC = "#5a7fd0", CC = "#7d7a72";
var LUNG = "#e9a3a0", LUNGD = "#c97a78", TRACH = "#f0d2c0", ACIDR = "#d6453a", SEPIA2 = "#d9c39a", EARTH = "#8a6a45", EARTHD = "#6d5233", KHAKI = "#8a7f55", KHAKID = "#6f6644", KPANTS = "#6f6544";
function clipC(cx, cy, r, inner) { var id = "cc" + (++CLIPN); return '<clipPath id="' + id + '"><circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(Math.max(0.1, r)) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function clampR(v, a, b) { return Math.max(a, Math.min(b, v)); }
// الإيد (القريبة 1 أو البعيدة 2) توصل لنقطة محلية Tp
function reachA(P, Tp, w) {
  var J = joints(P), S = J.S, dx = Tp[0] - S[0], dy = Tp[1] - S[1], d = Math.min(Math.hypot(dx, dy), LEN.ua + LEN.fa - 0.6), a0 = Math.atan2(dy, dx) * 180 / Math.PI;
  var al = Math.acos(clampR((LEN.ua * LEN.ua + d * d - LEN.fa * LEN.fa) / (2 * LEN.ua * d), -1, 1)) * 180 / Math.PI, ua = a0 + al, E1 = add(S, ua, LEN.ua), fa = Math.atan2(Tp[1] - E1[1], Tp[0] - E1[0]) * 180 / Math.PI;
  var o = {}; for (var k in P) o[k] = P[k]; o["ua" + (w || 1)] = ua; o["fa" + (w || 1)] = fa; return o;
}
function zR(x, y, P, wx, wy, w, s) { s = s || MS; return reachA(P, [(wx - x) / s, (wy - y) / s], w); }
function zizoAt(x, y, P, o, s) { o = o || {}; if (!o.who) o.who = "zizo"; return person(x, y, s || MS, P, o); }

// ══════════════ إزايز المنظفات ══════════════
// kind: bleach كلور، wc منظف حمام، lime مزيل جير، vin خل، glass منظف إزاز (بخاخة)، alc كحول
var BOT = {
  bleach: { c: "#f4f4f0", l: "#3d6fa8", t: "كلور", cap: "#3d6fa8" },
  wc: { c: "#d9534a", l: "#f8f2e4", t: "منظف حمام", cap: "#2a2622", tc: "#b8433f" },
  lime: { c: "#e89a3a", l: "#f8f2e4", t: "مزيل جير", cap: "#7a4a1a", tc: "#b5631f" },
  vin: { c: "#eef0d8", l: "#c49a3a", t: "خل", cap: "#c4532c" },
  glass: { c: "#8fc3e6", l: "#f8f2e4", t: "منظف إزاز", cap: "#2f5f8f", tc: BLUE },
  alc: { c: "#e8eef2", l: "#6b7d3c", t: "كحول", cap: "#6b7d3c" }
};
function bottle(kind, x, y, s, rot) {
  var b = BOT[kind], g = "";
  if (kind === "glass") {
    g += '<path d="M-34 -150 L-34 -10 C-34 0 34 0 34 -10 L34 -150 C34 -170 -34 -170 -34 -150 Z" fill="' + b.c + '" stroke="' + INK + '" stroke-width="2.6"/>';
    g += R(-16, -196, 32, 34, "#f8f2e4", 2.4, 4) + '<path d="M-16 -196 L-16 -214 L40 -214 L46 -200 L16 -196 Z" fill="' + b.cap + '" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>' + '<path d="M-6 -180 C-30 -176 -34 -150 -26 -130" stroke="' + INK + '" stroke-width="2" fill="none"/>';
  } else if (kind === "wc") {
    g += '<path d="M-38 -150 C-44 -110 -42 -20 -36 -6 C-30 2 30 2 36 -6 C42 -20 44 -110 38 -150 Z" fill="' + b.c + '" stroke="' + INK + '" stroke-width="2.6"/>';
    g += '<path d="M-14 -150 L-14 -178 C-14 -196 30 -210 52 -206 L54 -194 C34 -194 14 -186 14 -176 L14 -150 Z" fill="' + b.cap + '" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>';
  } else if (kind === "vin" || kind === "alc") {
    g += '<path d="M-30 -120 C-30 -140 -12 -148 -12 -168 L-12 -190 L12 -190 L12 -168 C12 -148 30 -140 30 -120 L30 -8 C30 0 -30 0 -30 -8 Z" fill="' + b.c + '" stroke="' + INK + '" stroke-width="2.6"/>' + R(-14, -206, 28, 18, b.cap, 2.2, 3);
    if (kind === "vin") g += '<path d="M-28 -70 L28 -70 L28 -8 C28 -2 -28 -2 -28 -8 Z" fill="#e9d79a" opacity=".7"/>';
  } else {
    g += '<path d="M-44 -130 C-44 -150 -20 -150 -14 -160 L-14 -176 L14 -176 L14 -160 C30 -152 44 -146 44 -126 L44 -10 C44 0 -44 0 -44 -10 Z" fill="' + b.c + '" stroke="' + INK + '" stroke-width="2.6"/>' + R(-16, -194, 32, 20, b.cap, 2.2, 4);
    if (kind === "bleach") g += '<path d="M18 -138 C40 -138 40 -96 24 -96" stroke="' + INK + '" stroke-width="2.4" fill="none"/>';
  }
  g += '<path d="M-30 -104 L30 -104 L30 -40 L-30 -40 Z" fill="' + b.l + '" stroke="' + INK + '" stroke-width="2"/>' + T(b.t, 0, -64, b.t.length > 4 ? 13 : 20, b.tc || (kind === "bleach" ? "#fff" : INK), 900);
  g += '<path d="M-26 -130 L-26 -116" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/>';
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(rot || 0) + ') scale(' + f(s || 1) + ')">' + g + '</g>';
}
// صبّة سائل من (x1,y1) لـ(x2,y2)
function pourS(x1, y1, x2, y2, col, k, t) { if (k <= 0) return ""; var e = [lerp(x1, x2, k), lerp(y1, y2, k)], d = 'M' + f(x1) + ' ' + f(y1) + ' Q' + f(x1 + 6) + ' ' + f(lerp(y1, e[1], 0.4)) + ' ' + f(e[0]) + ' ' + f(e[1]); return '<path d="' + d + '" stroke="' + INK + '" stroke-width="10" fill="none" stroke-linecap="round"/><path d="' + d + '" stroke="' + col + '" stroke-width="6" fill="none" stroke-linecap="round"/>'; }

// ══════════════ سحابة الغاز ══════════════
function cloud(cx, cy, w, h, t, k, col) {
  if (k <= 0) return ""; var s = "";
  for (var i = 0; i < 11; i++) { var a = i / 11 * 6.283 + t * 0.25, rx = Math.cos(a) * w * 0.38 + Math.sin(t * 0.9 + i) * 8, ry = Math.sin(a) * h * 0.25 + Math.cos(t * 1.1 + i * 2) * 6, r = h * (0.32 + 0.1 * Math.sin(t * 1.3 + i * 1.7));
    s += '<circle cx="' + f(cx + rx) + '" cy="' + f(cy + ry) + '" r="' + f(r) + '" fill="' + (col || GAS) + '" stroke="' + GASD + '" stroke-width="1.6"/>'; }
  s += '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="' + f(w * 0.42) + '" ry="' + f(h * 0.3) + '" fill="' + (col || GAS) + '"/>';
  for (var j = 0; j < 6; j++) { var p = (t * 0.3 + j / 6) % 1; s += '<path d="M' + f(cx - w * 0.3 + j * w * 0.12) + ' ' + f(cy - 6) + ' q14 -10 28 0" stroke="' + GASD + '" stroke-width="1.6" fill="none" opacity="' + f(0.6 * Math.sin(p * Math.PI)) + '"/>'; }
  return '<g opacity="' + f(0.62 * clamp(k)) + '">' + s + '</g>';
}

// ══════════════ الحمام من الجنب ══════════════
// o: door (0 مقفول، 1 مفتوح)، win (الشباك مفتوح 0..1)، bucket (0..1 السائل في الجردل)، fizz
var BKX = 360, WINX = 470, WINY = 250;
function bucket(x, y, lvl, t, fizz) {
  var g = '<path d="M-62 -110 L62 -110 L50 0 L-50 0 Z" fill="#7fa3c4" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/><path d="M-62 -110 L62 -110 L50 0 L-50 0 Z" fill="url(#hatch)" opacity=".3"/>';
  g += '<path d="M-60 -108 C-60 -170 60 -170 60 -108" stroke="' + INK + '" stroke-width="3" fill="none"/>' + E(0, -110, 62, 10, "#5f83a4", 2.4);
  if (lvl > 0) g += E(0, -110 + 4, 56 * Math.min(1, 0.6 + lvl), 7, "#e8e6b8", 1.4);
  if (fizz > 0) for (var i = 0; i < 7; i++) { var p = (t * 1.6 + i / 7) % 1; g += op(fizz * (1 - p), circle(-40 + i * 13, -112 - p * 40, 3 + p * 5, "#f4f6d0", false, 1.2)); }
  return G(x, y, 1, g);
}
function bathroom(t, o) {
  o = o || {}; var s = paper() + R(-600, -600, 1840, 600 + FY, WALLC, 0) + '<rect x="-600" y="-600" width="1840" height="' + (600 + FY) + '" fill="url(#hatch)" opacity=".12"/>';
  s += R(-600, FY - 420, 1840, 420, TILE, 0);
  for (var x = -600; x < 1240; x += 52) s += line(x, FY - 420, x, FY, TILEL, 1.4);
  for (var y = FY - 420; y < FY; y += 52) s += line(-600, y, 1240, y, TILEL, 1.4);
  s += line(-600, FY - 420, 1240, FY - 420, INK, 2);
  // الأرض
  s += R(-600, FY, 1840, 800, FLOORT, 0) + '<rect x="-600" y="' + FY + '" width="1840" height="800" fill="url(#hatch)" opacity=".45"/>' + line(-600, FY, 1240, FY, INK, 3);
  // الباب على الشمال
  var dw = 150 * (1 - 0.8 * clamp(o.door || 0));
  s += R(-30, 300, 170, FY - 300, "#9a6a3e", 2.6, 0) + R(-20, 310, 150, FY - 310, "#2f2a26", 0);
  s += R(-20, 310, dw, FY - 310, "#c49a68", 2.4, 0) + '<rect x="-20" y="310" width="' + f(dw) + '" height="' + (FY - 310) + '" fill="url(#hatch)" opacity=".3"/>' + (dw > 60 ? circle(-20 + dw - 22, 620, 8, "#e9dcc0", false, 2) : "");
  // الشباك فوق على اليمين
  var wo = clamp(o.win || 0);
  s += R(WINX - 8, WINY - 8, 156, 156, "#f8f2e4", 2.6, 4) + R(WINX, WINY, 140, 140, "#cfe6ef", 2, 0);
  s += sunS(WINX + 100, WINY + 40, 16, t).replace(/<g[^>]*>/, function (m) { return m; });
  s += R(WINX, WINY, 140 * (1 - 0.85 * wo), 140, "#a9cbd8", 2.4, 0) + line(WINX + 70 * (1 - 0.85 * wo), WINY, WINX + 70 * (1 - 0.85 * wo), WINY + 140, INK, 2);
  // رف عليه حاجات
  s += R(240, 360, 150, 10, "#9a6a3e", 2, 2) + R(256, 320, 18, 40, "#f2c14e", 1.6, 3) + R(282, 330, 24, 30, "#9cc9bd", 1.6, 3) + circle(330, 345, 14, "#f4f4f0", false, 1.6);
  // التواليت على اليمين
  s += '<path d="M520 ' + (FY - 150) + ' L640 ' + (FY - 150) + ' L640 ' + (FY - 120) + ' C640 ' + (FY - 60) + ' 600 ' + (FY - 50) + ' 590 ' + (FY - 40) + ' L596 ' + FY + ' L548 ' + FY + ' L552 ' + (FY - 50) + ' C526 ' + (FY - 70) + ' 520 ' + (FY - 110) + ' 520 ' + (FY - 120) + ' Z" fill="#f6f4ee" stroke="' + INK + '" stroke-width="2.6"/>' + R(600, FY - 330, 50, 180, "#f6f4ee", 2.6, 8) + R(512, FY - 160, 136, 14, "#ebe8e0", 2.4, 6);
  if (o.bucket != null) s += bucket(BKX, FY, o.bucket, t, o.fizz || 0);
  return s;
}

// ══════════════ الجزيئات ══════════════
function TL(text, x, y, sz, col, w) { return T(text, x, y, sz, col, w).replace('style="', 'direction="ltr" style="direction:ltr;unicode-bidi:bidi-override;'); }
function atom(x, y, r, col, txt) { return circle(x, y, r, col, false, 2.4) + circle(x - r * 0.35, y - r * 0.35, r * 0.22, "#fff", false, 0).replace("<circle", '<circle opacity=".6"') + (txt ? TL(txt, x, y + r * 0.32, r * 0.85, col === HC ? INK : "#fff", 900) : ""); }
function bond(x1, y1, x2, y2) { return line(x1, y1, x2, y2, INK, 7) + line(x1, y1, x2, y2, "#efe8d6", 3); }
function naocl(x, y, s, rot, t) { var j = Math.sin(t * 3) * 3; return G(x, y, s, bond(-70, 0, 0, j) + bond(0, j, 72, 0) + atom(-70, 0, 30, NAC, "Na") + atom(0, j, 26, OXC, "O") + atom(72, 0, 32, CLC, "Cl"), rot || 0); }
function cl2(x, y, s, rot) { return G(x, y, s, bond(-24, 0, 24, 0) + atom(-24, 0, 24, CLC, "Cl") + atom(24, 0, 24, CLC, "Cl"), rot || 0); }
function nh3(x, y, s, rot) { return G(x, y, s, bond(0, 0, -40, 30) + bond(0, 0, 40, 30) + bond(0, 0, 0, -46) + atom(-40, 30, 16, HC, "H") + atom(40, 30, 16, HC, "H") + atom(0, -46, 16, HC, "H") + atom(0, 0, 28, NC, "N"), rot || 0); }
function nh2cl(x, y, s, rot) { return G(x, y, s, bond(0, 0, -40, 30) + bond(0, 0, 40, 30) + bond(0, 0, 0, -54) + atom(-40, 30, 16, HC, "H") + atom(40, 30, 16, HC, "H") + atom(0, -54, 26, CLC, "Cl") + atom(0, 0, 28, NC, "N"), rot || 0); }
function hplus(x, y, s, t) { return G(x, y, s * (1 + 0.06 * Math.sin(t * 6)), circle(0, 0, 30, "#f2c14e", false, 2.6) + TL("H⁺", 0, 11, 30, INK, 900)); }
function zap(x, y, s, t, k) { if (k <= 0) return ""; var b = 0.6 + 0.4 * Math.abs(Math.sin(t * 9)); return op(k * b, G(x, y, s, shape("M0 -30 L14 -6 L4 -4 L16 26 L-10 0 L0 -2 L-8 -30 Z", "#f2c14e", false, 2))); }
function skull(x, y, s) { return G(x, y, s, shape("M-26 4 C-30 -34 30 -34 26 4 C26 14 18 16 16 24 L-16 24 C-18 16 -26 14 -26 4 Z", BONE, false, 2.6) + circle(-11, 0, 7, INK, false, 0) + circle(11, 0, 7, INK, false, 0) + shape("M0 8 L-4 15 L4 15 Z", INK, false, 0) + line(-8, 24, -8, 30, INK, 2) + line(0, 24, 0, 30, INK, 2) + line(8, 24, 8, 30, INK, 2)); }

// ══════════════ قطاع الزور والرئة (من قدام) ══════════════
// o: gas (0..1 غاز داخل)، moist (رطوبة)، acid (0..1 حرقان)، fluid (0..1 مية في الحويصلات)، ins (دايرة تكبير الحويصلات 0..1)، cough
var TRP = [[320, 300], [320, 360], [320, 440], [320, 520]], BRL = [[320, 520], [280, 560], [240, 610], [215, 680]], BRR = [[320, 520], [360, 560], [400, 610], [425, 680]];
function lungShape(side) { var m = side < 0 ? 1 : -1; var P = [[300, 480], [250, 470], [190, 520], [160, 640], [150, 760], [190, 800], [270, 790], [300, 760], [302, 600]]; if (side > 0) P = P.map(function (q) { return [640 - q[0], q[1]]; }); return smooth(P.concat([P[0]])) + " Z"; }
function lungSec(o, t) {
  o = o || {}; var s = paper(), ac = clamp(o.acid || 0);
  // الجسم من قدام
  s += '<path d="M120 1045 L130 470 C130 410 200 390 270 380 L290 330 L350 330 L370 380 C440 390 510 410 510 470 L520 1045 Z" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2.6"/>';
  s += '<path d="M120 1045 L130 470 C130 410 200 390 270 380 L290 330 L350 330 L370 380 C440 390 510 410 510 470 L520 1045 Z" fill="#fff" opacity=".35"/>';
  s += circle(320, 220, 92, SKINB, false, 2.6) + circle(228, 230, 16, SKINB, false, 2.2) + circle(412, 230, 16, SKINB, false, 2.2);
  s += '<path d="M228 200 C224 110 300 100 330 112 C380 110 420 150 412 206 C396 170 360 156 320 160 C280 158 250 170 228 200 Z" fill="' + HAIRC + '" stroke="' + INK + '" stroke-width="2"/>';
  var cry = o.cry || 0;
  s += circle(288, 214, 6, INK, false, 0) + circle(352, 214, 6, INK, false, 0) + '<path d="M320 222 L312 254 L326 256" stroke="' + INK + '" stroke-width="2.2" fill="none"/>';
  if (cry > 0) for (var i = 0; i < 2; i++) { var p = (t * 0.8 + i * 0.5) % 1; s += op(cry, wdrop2(284 + i * 72, 228 + p * 50, 0.55)); }
  s += o.cough ? E(320, 282, 16, 10 + 5 * Math.abs(Math.sin(t * 9)), "#7a3a30", 2) : '<path d="M302 280 q18 8 36 0" stroke="' + INK + '" stroke-width="2.4" fill="none"/>';
  // الأنف والبق → القصبة
  s += tube(TRP, 34, ac > 0 ? mix(TRACH, ACIDR, ac * 0.7) : TRACH);
  for (var r = 0; r < 6; r++) s += line(306, 360 + r * 28, 334, 360 + r * 28, "#d9b29a", 2);
  s += tube(BRL, 22, ac > 0 ? mix(TRACH, ACIDR, ac * 0.7) : TRACH) + tube(BRR, 22, ac > 0 ? mix(TRACH, ACIDR, ac * 0.7) : TRACH);
  // الرئتين
  [-1, 1].forEach(function (sd) { var d = lungShape(sd); s += '<path d="' + d + '" fill="' + (ac > 0 ? mix(LUNG, ACIDR, ac * 0.55) : LUNG) + '" stroke="' + INK + '" stroke-width="2.6"/><path d="' + d + '" fill="url(#hatch)" opacity=".3"/>'; });
  // شعب صغيرة
  [[215, 680, -1], [425, 680, 1]].forEach(function (b) { for (var k = 0; k < 4; k++) { var a = (b[2] < 0 ? 200 : -20) + k * (b[2] < 0 ? -25 : 25), x2 = b[0] + Math.cos(a * Math.PI / 180) * 50, y2 = b[1] + Math.sin(a * Math.PI / 180) * 50 + 20; s += line(b[0], b[1], x2, y2, LUNGD, 4); s += circle(x2, y2, 6, LUNGD, false, 1.4); } });
  s += '<path d="M150 815 C220 770 300 790 320 800 C340 790 420 770 490 815" stroke="' + INK + '" stroke-width="3" fill="none"/>';
  // القلب صغير بين الرئتين
  s += heart(330, 690, 1.3, "#c4524a");
  // رطوبة على الجدران
  if (o.moist > 0) for (var m = 0; m < 10; m++) { var pt = m < 5 ? along(TRP, 0.15 + m * 0.18) : along(m < 8 ? BRL : BRR, ((m - 5) % 3) * 0.3 + 0.2); s += op(o.moist * (0.7 + 0.3 * Math.sin(t * 3 + m)), circle(pt[0] + (m % 2 ? 13 : -13), pt[1], 5, WATER, false, 1.2)); }
  // غاز داخل
  if (o.gas > 0) { s += op(o.gas, flow(TRP.concat(BRL.slice(1)), t, 7, GAS, 0.35, 6, 1, GASD) + flow(TRP.concat(BRR.slice(1)), t + 0.5, 7, GAS, 0.35, 6, 1, GASD)); s += cloud(330, 290, 160, 60, t, o.gas * 0.8); }
  // حرقان: علامات حمرا على الجدران
  if (ac > 0) for (var q = 0; q < 8; q++) { var pq = q < 4 ? along(TRP, 0.25 + q * 0.22) : along(q < 6 ? BRL : BRR, 0.4 + (q % 2) * 0.4); s += zap(pq[0] + (q % 2 ? 22 : -22), pq[1], 0.55, t + q, ac); }
  return s;
}
function mix(a, b, k) { var pa = [1, 3, 5].map(function (i) { return parseInt(a.substr(i, 2), 16); }), pb = [1, 3, 5].map(function (i) { return parseInt(b.substr(i, 2), 16); }); return "#" + pa.map(function (v, i) { var c = Math.round(lerp(v, pb[i], clamp(k))).toString(16); return c.length < 2 ? "0" + c : c; }).join(""); }
function wdrop2(x, y, s) { return G(x, y, s || 1, shape("M0 -14 C6 -5 9 0 9 5 A9 9 0 0 1 -9 5 C-9 0 -6 -5 0 -14 Z", WATER, false, 1.6) + circle(-3, 3, 2, "#fff", false, 0)); }
// الحويصلات جوه دايرة التكبير: fluid مستوى المية
function alveoli(fluid, t) {
  var g = R(-200, -200, 400, 400, "#f6dcd6", 0);
  var C = [[-60, -50], [10, -70], [70, -30], [-80, 20], [-10, 0], [60, 40], [-50, 80], [20, 80]];
  C.forEach(function (c, i) {
    var r = 36 + 3 * Math.sin(t * 2 + i), lvl = clamp(fluid * 1.3 - i * 0.04);
    g += circle(c[0], c[1], r, "#fdf3ef", false, 2.4);
    if (lvl > 0) g += clipC(c[0], c[1], r - 1.5, R(c[0] - r, c[1] + r - 2 * r * lvl + Math.sin(t * 3 + i) * 2, 2 * r, 2 * r * lvl + 4, WATER, 0));
    g += circle(c[0], c[1], r, "none", false, 2.4);
  });
  g += tube([[0, -200], [0, -120], [10, -70]], 16, LUNGD);
  return g;
}

// ══════════════ الخندق (الحرب العالمية الأولى) ══════════════
var TRY = 760;
function trench(t, o) {
  o = o || {}; var s = R(-600, -600, 1840, 1800, SEPIA2, 0) + '<rect x="-600" y="-600" width="1840" height="1800" fill="url(#hatch)" opacity=".18"/>';
  s += circle(520, 220, 40, "#efe0b8", false, 2).replace("<circle", '<circle opacity=".8"');
  // الأرض والخندق
  s += '<path d="M-600 560 L120 560 L140 ' + TRY + ' L470 ' + TRY + ' L490 560 L1240 560 L1240 1300 L-600 1300 Z" fill="' + EARTH + '" stroke="' + INK + '" stroke-width="2.6"/>';
  s += '<path d="M-600 560 L120 560 L140 ' + TRY + ' L470 ' + TRY + ' L490 560 L1240 560 L1240 1300 L-600 1300 Z" fill="url(#hatch)" opacity=".4"/>';
  s += R(140, TRY - 6, 330, 10, EARTHD, 1.6, 0);
  for (var i = 0; i < 6; i++) s += R(142 + i * 54, TRY - 30, 50, 24, "#a88d5f", 1.6, 4);
  // شكاير رمل على الحافة
  for (var j = 0; j < 4; j++) { s += E(60 + j * 30, 548, 20, 12, "#b9a273", 1.8); s += E(500 + j * 30, 548, 20, 12, "#b9a273", 1.8); }
  // سلك شايك
  for (var k = 0; k < 3; k++) { var px = 640 + k * 110; s += line(px, 560, px, 470, "#4a3a28", 5); }
  for (var w = 0; w < 14; w++) s += circle(640 + w * 17, 500 + Math.sin(w) * 6, 10, "none", false, 1.6);
  return s;
}
function soldier(x, y, P, o, s) { o = o || {}; o.shirt = KHAKI; o.shirtD = KHAKID; o.pants = KPANTS; o.pantsD = "#5a5236"; o.helmet = 1; o.who = "zizo"; return person(x, y, s || MS, P, o); }
function rollCloud(x0, y, t, k, w) { var s = ""; for (var i = 0; i < 4; i++) s += cloud(x0 + i * 150, y - (i % 2) * 30, w || 260, 140, t + i * 1.7, k); return s; }

// ══════════════ المشاهد ══════════════
// 0: «لو خلطت الكلور مع منظف الحمام عشان تنضف أحسن… تفتكر إيه اللي هيحصل؟»
shot(0, camMove([330, 600, 1.0], [360, 700, 1.25]), function (u, d, t) {
  var tilt = ease((u - 0.4) / 0.6), H1 = [BKX - 10, 640], H2 = [BKX + 30, 600];
  var P = zR(ZX, ZHY, zR(ZX, ZHY, POSE.STAND, H1[0], H1[1], 1), H2[0], H2[1], 2);
  var w1 = jw(ZX, ZHY, MS, P, "W1"), w2 = jw(ZX, ZHY, MS, P, "W2"), pk = ease((u - 0.9) / 0.6);
  var s = bathroom(t, { bucket: pk, fizz: ease((u - 1.6) / 0.5) });
  s += bottle("wc", w2[0] + 20, w2[1] - 10, 0.7, 70 * tilt) + zizoAt(ZX, ZHY, P, { mouth: 0 }) + bottle("bleach", w1[0] + 20, w1[1] + 10, 0.7, 80 * tilt);
  s += pourS(w1[0] + 70, w1[1] + 10, BKX - 10, FY - 112, "#eef0e0", pk, t) + pourS(w2[0] + 78, w2[1] - 6, BKX + 20, FY - 112, "#e57a6f", pk, t);
  s += cloud(BKX, FY - 180, 120, 50, t, ease((u - 2.0) / 0.8) * 0.8);
  s += qMark(BKX + 140, 560, (u - 2.6) / 0.4, t, 0.8);
  return s;
});
// 1: «طب ليه حاجتين كل واحدة فيهم بتنضف لوحدها… يبقوا خطر لما يتجمعوا؟»
shot(1, camMove([320, 560, 1.0], [320, 560, 1.06]), function (u, d, t) {
  var s = paper(), m = ease((u - 1.8) / 0.7), xa = lerp(170, 250, m), xb = lerp(470, 390, m);
  s += bottle("bleach", xa, 640, 1.3, 0) + bottle("wc", xb, 640, 1.3, 0);
  s += check(xa, 720, (u - 0.3) / 0.4) + check(xb, 720, (u - 0.8) / 0.4);
  s += op(1 - m, T("بينضف", xa, 800, 28, OLIVE, 900) + T("بينضف", xb, 800, 28, OLIVE, 900));
  s += pbub(320, 420, (u - 2.0) / 0.4, circle(0, 0, 34, "#f8f2e4", false, 3) + T("+", 0, 16, 50, INK, 900));
  s += pbub(320, 260, (u - 2.6) / 0.4, warnSign(0, 0, 1.6, t)) + tag("خطر!", 320, 880, (u - 2.8) / 0.4, ORANGE, 36);
  return s;
});
// 2: الكلور جواه هيبوكلوريت الصوديوم
shot(2, camMove([320, 560, 1.0], [320, 540, 1.06]), function (u, d, t) {
  var s = paper() + bottle("bleach", 170, 820, 1.5, -6);
  s += line(230, 600, 300, 540, INK, 2.4) + '<circle cx="230" cy="600" r="6" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="1.6"/>';
  s += inset(400, 420, 190, naocl(0, 0, 1.15, Math.sin(t * 0.8) * 10, t), ease((u - 0.3) / 0.5));
  s += tag("هيبوكلوريت الصوديوم", 400, 690, (u - 1.0) / 0.4, BLUE, 26) + TL("NaOCl", 400, 770, 30, GREY, 900).replace("<text", '<text opacity="' + f(ease((u - 1.4) / 0.4)) + '"');
  return s;
});
// 3: مادة نشيطة جدا، بتتفاعل فورا
shot(3, camMove([320, 540, 1.05], [320, 540, 1.15]), function (u, d, t) {
  var s = paper(), sh = Math.sin(t * 22) * 6 * ease(u / 0.5);
  s += naocl(320 + sh, 520, 1.6, sh, t);
  for (var i = 0; i < 6; i++) { var a = i / 6 * 6.283 + t * 0.7; s += zap(320 + Math.cos(a) * 200, 520 + Math.sin(a) * 160, 1.1, t + i, ease((u - 0.3) / 0.4)); }
  var gr = ease((u - 1.6) / 0.6); s += atom(lerp(600, 470, gr), lerp(780, 600, gr), 22, PUTTY, "") + (gr > 0.95 ? sparkle(470, 600, t, 1, 5, 50) : "");
  s += tag("نشيطة جدا!", 320, 280, (u - 0.6) / 0.4, ORANGE, 34);
  return s;
});
// 4: منظف الحمامات ومزيل الجير والخل فيهم حمض
shot(4, camMove([320, 600, 1.0], [320, 600, 1.05]), function (u, d, t) {
  var s = paper(), K = ["wc", "lime", "vin"], X = [140, 320, 500];
  K.forEach(function (k, i) { var a = pop((u - 0.2 - i * 0.6) / 0.4); if (a > 0) s += G(X[i], 800, a, bottle(k, 0, 0, 1.15, 0)); s += pbub(X[i], 480, (u - 1.9 - i * 0.15) / 0.4, hplus(0, 0, 1.2, t + i)); });
  s += tag("حمض", 320, 330, (u - 2.4) / 0.4, ORANGE, 40);
  return s;
});
// 5: الحمض يقابل الكلور → غاز الكلور
function bucketSec(x, y, lvl, t, gas) {
  var g = '<path d="M-150 -250 L150 -250 L120 0 L-120 0 Z" fill="#dfe9f0" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>';
  g += '<path d="M-138 -150 L138 -150 L120 0 L-120 0 Z" fill="#e9e7b5" stroke="' + INK + '" stroke-width="2"/><path d="M-138 -150 L138 -150 L120 0 L-120 0 Z" fill="url(#hatch)" opacity=".2"/>';
  for (var i = 0; i < 9; i++) { var p = (t * 0.8 + i / 9) % 1; g += op(gas * (1 - p * 0.6), circle(-100 + i * 25, -20 - p * 130, 5 + p * 6, "#f6f7d8", false, 1.4)); }
  return G(x, y, 1, g);
}
shot(5, camMove([320, 600, 1.0], [320, 560, 1.08]), function (u, d, t) {
  var s = paper(), g = ease((u - 1.0) / 0.6);
  s += bucketSec(320, 900, 1, t, g);
  s += bottle("bleach", 170, 520, 0.9, 110 * ease(u / 0.5)) + bottle("wc", 470, 520, 0.9, -110 * ease(u / 0.5));
  s += pourS(230, 560, 280, 760, "#eef0e0", ease((u - 0.3) / 0.5), t) + pourS(410, 560, 360, 760, "#e57a6f", ease((u - 0.3) / 0.5), t);
  for (var i = 0; i < 5; i++) { var p = (t * 0.35 + i / 5) % 1; s += op(g * Math.sin(p * Math.PI), cl2(250 + i * 35, 740 - p * 400, 0.85, t * 40 + i * 50)); }
  s += tag("غاز الكلور", 320, 260, (u - 1.6) / 0.4, OLIVE, 34) + TL("Cl₂", 320, 330, 30, GREY, 900).replace("<text", '<text opacity="' + f(ease((u - 1.9) / 0.4)) + '"');
  return s;
});
// 6: لونه أصفر مخضر وريحته زي حمام السباحة بس أقوى
function pool(x, y, s, t) { var g = R(-90, -40, 180, 80, "#7fc0d8", 2.6, 10); for (var i = 0; i < 3; i++) g += '<path d="M' + (-70 + i * 50) + ' ' + f(-8 + Math.sin(t * 3 + i) * 4) + ' q12 -8 24 0 q12 8 24 0" stroke="#fff" stroke-width="3" fill="none"/>'; g += line(70, -40, 70, -90, INK, 4) + line(84, -40, 84, -90, INK, 4) + line(70, -60, 84, -60, INK, 3) + line(70, -80, 84, -80, INK, 3); return G(x, y, s, g); }
shot(6, camMove([320, 560, 1.0], [320, 560, 1.06]), function (u, d, t) {
  var s = paper();
  s += cloud(320, 430, 420, 200, t, ease(u / 0.6));
  s += pbub(160, 690, (u - 0.6) / 0.4, R(-60, -40, 120, 80, GAS, 2.6, 10) + T("أصفر مخضر", 0, 80, 22, OLIVE, 900));
  s += pbub(470, 700, (u - 1.8) / 0.4, card(-120, -100, 240, 170) + pool(0, -10, 1, t));
  s += tag("أقوى بكتير!", 470, 860, (u - 2.6) / 0.4, ORANGE, 30);
  for (var i = 0; i < 3; i++) s += op(ease((u - 1.2) / 0.4), '<path d="M' + (280 + i * 40) + ' ' + f(620 - ((t * 40 + i * 20) % 60)) + ' q-12 -14 0 -28 q12 -14 0 -28" stroke="' + GASD + '" stroke-width="3" fill="none" stroke-linecap="round"/>');
  return s;
});
// 7: أتقل من الهوا، بينزل لتحت ويتجمع في الحمام المقفول
shot(7, camMove([320, 620, 0.95], [320, 640, 0.95]), function (u, d, t) {
  var sk = ease((u - 0.3) / 2.2), s = bathroom(t, { bucket: 1, fizz: 1 });
  s += zizoAt(ZX, ZHY, POSE.STAND, {});
  s += cloud(lerp(BKX, 300, sk), lerp(FY - 220, FY - 70, sk), lerp(160, 760, sk), lerp(70, 160, sk), t, 0.9);
  s += arrow(560, 420, 560, lerp(470, 720, ease((u - 0.3) / 0.8)), ORANGE, 8, 1);
  s += tag("أتقل من الهوا", 470, 360, (u - 0.5) / 0.4, ORANGE, 26) + tag("الباب مقفول", 70, 260, (u - 2.4) / 0.4, BLUE, 22);
  return s;
});
// 8: تتنفسه، بيقابل الرطوبة اللي جوه زورك ورئتك
shot(8, camMove([320, 500, 0.95], [320, 540, 1.0]), function (u, d, t) {
  var s = lungSec({ gas: ease(u / 0.6), moist: ease((u - 1.0) / 0.6) }, t);
  s += label(306, 400, 140, 340, "زورك", OLIVE, ease((u - 1.2) / 0.6), 24) + label(450, 640, 560, 560, "رئتك", OLIVE, ease((u - 1.8) / 0.6), 24);
  s += label(333, 470, 520, 440, "رطوبة", BLUE, ease((u - 1.4) / 0.6), 24);
  return s;
});
// 9: يتحول لأحماض بتحرق الأنسجة
shot(9, camMove([320, 540, 1.0], [320, 520, 1.12]), function (u, d, t) {
  var ac = ease((u - 0.4) / 1.6), s = lungSec({ gas: 1 - ac * 0.5, moist: 1 - ac, acid: ac }, t);
  s += tag("أحماض", 150, 900, (u - 0.8) / 0.4, ORANGE, 30) + tag("بتحرق!", 490, 900, (u - 1.8) / 0.4, ORANGE, 30);
  return s;
});
// 10: عينك تدمع، وزورك يحرقك، وتكح
shot(10, camMove([320, 480, 1.1], [320, 420, 1.3]), function (u, d, t) {
  var s = lungSec({ gas: 0.5, acid: 0.6, cry: ease(u / 0.5), cough: u > 2.0 }, t);
  s += tag("تدمع", 150, 160, (u - 0.3) / 0.4, BLUE, 26) + tag("يحرقك", 500, 360, (u - 1.2) / 0.4, ORANGE, 26);
  if (u > 2.0) for (var i = 0; i < 3; i++) { var p = (t * 1.6 + i / 3) % 1; s += op(1 - p, '<path d="M' + f(350 + p * 120) + ' ' + f(270 + (i - 1) * 24) + ' q12 -10 24 0" stroke="' + INK + '" stroke-width="3" fill="none"/>'); }
  s += tag("كُح كُح!", 500, 230, (u - 2.2) / 0.4, ORANGE, 26);
  return s;
});
// 11: لو النسبة عالية، الرئة تتملي مية
shot(11, camMove([320, 560, 1.0], [320, 560, 1.05]), function (u, d, t) {
  var fl = ease((u - 0.6) / 1.6), s = lungSec({ acid: 0.5 }, t);
  s += line(420, 720, 470, 640, INK, 2.4) + circle(420, 720, 6, ORANGE, false, 1.6);
  s += inset(430, 440, 170, alveoli(fl, t), ease((u - 0.2) / 0.5));
  s += tag("مية في الرئة", 420, 680, (u - 1.4) / 0.4, BLUE, 26);
  return s;
});
// 12: الكلور مع منظف الإزاز؟
shot(12, camMove([320, 600, 1.0], [320, 600, 1.06]), function (u, d, t) {
  var s = paper(), k = ease((u - 0.6) / 0.5);
  s += bottle("bleach", 200, 800, 1.3, 0) + G(lerp(760, 440, k), 800, 1, bottle("glass", 0, 0, 1.3, 0));
  s += pbub(320, 600, (u - 1.0) / 0.4, circle(0, 0, 30, "#f8f2e4", false, 3) + T("+", 0, 14, 44, INK, 900));
  s += qMark(320, 330, (u - 1.4) / 0.4, t, 1);
  return s;
});
// 13: نشادر + كلور → كلورامين
shot(13, camMove([320, 560, 1.0], [320, 560, 1.06]), function (u, d, t) {
  var s = paper(), m = ease((u - 1.5) / 0.8);
  s += bottle("glass", 140, 420, 0.85, 0) + pbub(140, 500, (u - 0.2) / 0.4, T("نشادر", 0, 0, 26, BLUE, 900));
  s += nh3(lerp(190, 270, m), 650, 1.5, Math.sin(t) * 8) + naocl(lerp(500, 420, m), 650, 1.0, 0, t);
  if (m > 0.98) { s += op(ease((u - 2.3) / 0.4), R(-600, 0, 1840, 1045, PAPER, 0)); s += pbub(320, 650, (u - 2.4) / 0.4, nh2cl(0, 0, 2.2, Math.sin(t) * 6)); s += cloud(320, 400, 300, 110, t, ease((u - 2.6) / 0.6)); }
  s += tag("كلورامين", 320, 880, (u - 3.0) / 0.4, OLIVE, 32);
  return s;
});
// 14: نفس الكحة وضيق النفس، وساعات أسوأ
shot(14, camMove([330, 620, 1.05], [330, 600, 1.12]), function (u, d, t) {
  var s = bathroom(t, { bucket: 1 }), cough = Math.abs(Math.sin(t * 7)), P = lerpPose(POSE.STAND, { tr: -78, th1: 96, sh1: 90, th2: 84, sh2: 90, ua1: 20, fa1: -150, ua2: 60, fa2: -130, hd: 22 }, ease(u / 0.5));
  P.tr += cough * 5;
  s += cloud(320, FY - 300, 600, 220, t, 0.65) + zizoAt(ZX + 60, ZHY, P, { mouth: 1 });
  var hd = jw(ZX + 60, ZHY, MS, P, "C");
  for (var i = 0; i < 3; i++) { var p = (t * 1.6 + i / 3) % 1; s += op(1 - p, '<path d="M' + f(hd[0] + 40 + p * 90) + ' ' + f(hd[1] + 10 + (i - 1) * 20) + ' q12 -10 24 0" stroke="' + INK + '" stroke-width="3" fill="none"/>'); }
  s += pbub(500, 380, (u - 1.0) / 0.4, card(-90, -80, 180, 160) + G(0, 0, 0.32, '<path d="' + lungShape(-1) + '" fill="' + LUNG + '" stroke="' + INK + '" stroke-width="6" transform="translate(-320 -640)"/><path d="' + lungShape(1) + '" fill="' + LUNG + '" stroke="' + INK + '" stroke-width="6" transform="translate(-320 -640)"/>') + ring(0, 0, 70, t, 1));
  s += tag("ضيق النفس", 500, 520, (u - 1.4) / 0.4, ORANGE, 26);
  return s;
});
// 15: الكلور مع الكحول → كلوروفورم ومواد مضرة
shot(15, camMove([320, 600, 1.0], [320, 580, 1.06]), function (u, d, t) {
  var s = paper(), m = ease((u - 0.3) / 0.6);
  s += bottle("bleach", lerp(80, 190, m), 820, 1.1, 0) + bottle("alc", lerp(560, 450, m), 820, 1.2, 0);
  var g = ease((u - 1.2) / 0.6);
  s += cloud(320, 520, 260, 110, t, g, "#c9b8dc");
  s += pbub(320, 380, (u - 1.6) / 0.4, skull(0, 0, 1.6));
  s += tag("كلوروفورم", 320, 240, (u - 1.8) / 0.4, BLUE, 32) + tag("ومواد تانية مضرة", 320, 640, (u - 2.8) / 0.4, ORANGE, 24);
  return s;
});
// 16: الخلطة بتنضف أقل، الكلور بيخلص نفسه
shot(16, camMove([320, 580, 1.0], [320, 580, 1.05]), function (u, d, t) {
  var s = paper(), dr = ease((u - 1.6) / 2.2);
  s += R(80, 260, 480, 300, TILE, 2.6, 6); for (var i = 1; i < 4; i++) s += line(80 + i * 120, 260, 80 + i * 120, 560, TILEL, 2) + line(80, 260 + i * 75, 560, 260 + i * 75, TILEL, 2);
  s += '<path d="M220 360 C260 320 330 340 360 380 C400 420 360 470 300 460 C240 470 200 420 220 360 Z" fill="#8a7a4a" stroke="' + INK + '" stroke-width="2" opacity=".8"/>';
  s += crossMark(450, 330, 0.8, (u - 0.6) / 0.4) + tag("بتنضف أقل", 320, 610, (u - 0.8) / 0.4, ORANGE, 28);
  s += hourBar(120, 760, 400, 1 - dr, CLC, "قوة الكلور", "");
  for (var j = 0; j < 6; j++) { var on = j / 6 < 1 - dr; s += op(on ? 1 : 0.2, naocl(200 + (j % 3) * 120, 880 + Math.floor(j / 3) * 80, 0.5, 0, t + j)); }
  return s;
});
// 17: لو خلطت بالغلط، اخرج فورا
shot(17, camMove([300, 620, 0.95], [220, 620, 1.0]), function (u, d, t) {
  var s = bathroom(t, { bucket: 1, fizz: 1, door: ease(u / 0.5) }), wk = ease((u - 0.3) / 1.8), x = lerp(260, -60, wk);
  s += cloud(330, FY - 90, 640, 160, t, 0.8);
  var P = lerpPose(POSE.WALK, POSE.STAND, 0.5 + 0.5 * Math.sin(t * 9));
  s += zizoAt(x, ZHY, P, { flip: 1 });
  s += arrow(250, 300, 60, 300, ORANGE, 9, ease((u - 0.2) / 0.5)) + tag("اخرج فورا!", 330, 220, (u - 0.5) / 0.4, ORANGE, 30);
  return s;
});
// 18: افتح الشبابيك، وما تنضفش وإنت جوه
shot(18, camMove([420, 520, 1.0], [400, 560, 1.0]), function (u, d, t) {
  var w = ease((u - 0.2) / 0.6), s = bathroom(t, { bucket: 1, win: w }), out = ease((u - 0.6) / 2.4);
  s += cloud(lerp(330, 560, out), lerp(FY - 120, WINY + 70, out), lerp(600, 200, out), lerp(160, 80, out), t, 0.8 * (1 - out * 0.7));
  s += wind(t, WINX - 120, WINY + 20, 260, 100, 4, BLUE);
  s += tag("افتح الشبابيك", 330, 200, (u - 0.4) / 0.4, BLUE, 28);
  var k2 = (u - 1.8) / 0.4; s += pbub(200, 700, k2, card(-80, -70, 160, 140) + R(-46, -24, 92, 48, "#f2c14e", 2.4, 10) + '<rect x="-46" y="-24" width="92" height="48" rx="10" fill="url(#hatch)" opacity=".4"/>') + crossMark(200, 700, 0.9, (u - 2.2) / 0.4);
  return s;
});
// 19: لو حد بيكح أو نفسه ضيق، اتصل بالإسعاف ١٢٣
function phone(x, y, s, t, k) { var g = R(-90, -170, 180, 340, "#2a2622", 2.6, 24) + R(-78, -150, 156, 290, "#f8f2e4", 0, 10) + T("١٢٣", 0, -40, 60, ORANGE, 900) + T("الإسعاف", 0, 20, 26, INK, 900) + circle(0, 100, 30, "#4fa36a", false, 2.4) + G(0, 100, 0.7, shape("M-14 -20 C-20 -14 -18 4 -4 16 C10 28 22 26 26 20 L18 10 L10 14 C2 10 -6 2 -10 -8 L-6 -16 Z", "#fff", false, 1.6)); return G(x, y, s * (1 + 0.03 * Math.sin(t * 12) * k), g, Math.sin(t * 20) * 3 * k); }
shot(19, camMove([320, 580, 1.0], [320, 560, 1.06]), function (u, d, t) {
  var s = paper(), P = lerpPose(POSE.STAND, { tr: -76, th1: 96, sh1: 90, th2: 84, sh2: 90, ua1: 20, fa1: -150, ua2: 60, fa2: -130, hd: 22 }, 1);
  P.tr += Math.abs(Math.sin(t * 7)) * 5;
  s += zizoAt(170, 800, P, { mouth: 1 }, 2.3);
  s += tag("كحة جامدة", 170, 300, (u - 0.3) / 0.4, ORANGE, 24);
  s += pbub(450, 600, (u - 1.4) / 0.4, phone(0, 0, 1.1, t, 1));
  for (var i = 0; i < 3; i++) { var p = (t * 1.2 + i / 3) % 1; s += op(ease((u - 1.8) / 0.3) * (1 - p), circle(450, 430, 40 + p * 90, "none", false, 3)); }
  return s;
});
// 20: الغاز ده اتستخدم سلاح في الحرب العالمية الأولى ١٩١٥
shot(20, camMove([360, 560, 0.9], [420, 580, 1.0]), function (u, d, t) {
  var s = trench(t), r = ease((u - 0.5) / 5.5);
  s += soldier(260, TRY - 90 * MS * 0.9, POSE.STAND, {}, MS * 0.9);
  s += rollCloud(lerp(1100, 560, r), 470, t, ease((u - 0.3) / 0.6), 300);
  s += numBox("١٩١٥", 220, 300, (u - 2.4) / 0.4, 40) + tag("الحرب العالمية الأولى", 300, 180, (u - 1.2) / 0.4, INK, 24);
  return s;
});
// 21: ما كانش معاهم كمامات، فبلّوا قماشة وحطوها على وشهم
shot(21, camMove([320, 560, 1.15], [300, 500, 1.35]), function (u, d, t) {
  var s = trench(t), k = ease((u - 1.0) / 0.8), sy = TRY - 90 * MS * 0.9, ss = MS * 0.9;
  var C0 = jw(260, sy, ss, POSE.STAND, "C"), P = zR(260, sy, POSE.STAND, C0[0] + 16 * ss, C0[1] + 6 * ss, 1, ss);
  P = lerpPose(POSE.STAND, P, k);
  s += soldier(260, sy, P, {}, ss);
  var w = jw(260, sy, ss, P, "W1");
  s += G(w[0] + 4, w[1] - 6, 1, R(-14, -34, 30, 60, "#e8e0c8", 2.4, 6) + '<rect x="-14" y="-34" width="30" height="60" rx="6" fill="url(#hatch)" opacity=".4"/>', -8);
  s += rollCloud(560, 470, t, 1, 300);
  s += pbub(470, 300, (u - 0.2) / 0.4, card(-80, -60, 160, 120) + G(0, 0, 1, '<path d="M-40 -10 C-30 20 30 20 40 -10 L30 -24 C10 -14 -10 -14 -30 -24 Z" fill="#dfe9e6" stroke="' + INK + '" stroke-width="2.4"/>')) + crossMark(470, 300, 0.7, (u - 0.6) / 0.4);
  for (var i = 0; i < 3; i++) { var p = (t * 1.3 + i / 3) % 1; s += op(k * (1 - p), wdrop2(w[0] + 2 + i * 6, w[1] + 30 + p * 40, 0.5)); }
  return s;
});
// 22: بيبلوها بأي حاجة… حتى البول!
shot(22, camMove([320, 520, 1.3], [300, 470, 1.5]), function (u, d, t) {
  var s = trench(t), sy = TRY - 90 * MS * 0.9, ss = MS * 0.9;
  var C0 = jw(260, sy, ss, POSE.STAND, "C"), P = zR(260, sy, POSE.STAND, C0[0] + 16 * ss, C0[1] + 6 * ss, 1, ss);
  s += soldier(260, sy, P, { eyes: u > 1.8 ? 1 : 0 }, ss);
  var w = jw(260, sy, ss, P, "W1");
  s += G(w[0] + 4, w[1] - 6, 1, R(-14, -34, 30, 60, mix("#e8e0c8", "#e6cf5a", ease((u - 1.6) / 0.6)), 2.4, 6), -8);
  s += rollCloud(600, 470, t, 0.9, 300);
  for (var i = 0; i < 3; i++) { var p = (t * 1.3 + i / 3) % 1; s += op(ease((u - 1.6) / 0.4) * (1 - p), G(w[0] + 2 + i * 6, w[1] + 30 + p * 40, 0.5, shape("M0 -14 C6 -5 9 0 9 5 A9 9 0 0 1 -9 5 C-9 0 -6 -5 0 -14 Z", "#e6cf5a", false, 1.6))); }
  s += qMark(430, 300, (u - 0.2) / 0.4, t, 0.6);
  s += tag("حتى البول!", 360, 230, (u - 2.0) / 0.35, ORANGE, 30);
  return s;
});
