// أوعى تشد السيفون والغطا مفتوح: مشهد لكل سطر (0 لـ23)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص (320, 522).
// رسومات مشتركة: الحمام من الجنب bath() (الحوض والمراية والفوطة والفرشة والتواليت بغطا بيتفتح ويتقفل) وزيزو (person «zizo»)،
// وقطاع التواليت الكبير wcSec() (القاعدة، والمية، والسيفون، والفقاعات، والرذاذ، والجراثيم)، والعمارة في هونج كونج tower().
var FY = 930, MS = 2.4, PXM = 247;   // PXM: بكسل لكل متر (زيزو طوله متر وخمسة وسبعين)
var WALLC = "#efe3c8", TILE = "#dfe9e6", TILEL = "#c3d0cc", FLOORT = "#cdbf9f", WATER = "#8fc3dc", WATERL = "#d3eaf3", CER = "#f6f4ee", CERD = "#dedbd2";
var GERM = "#7bab3c", GERMD = "#557a26", VIR = "#d9584a", VIRD = "#a93f34", LASER = "#5cff7a", DROP = "#bfe3f2", SEW = "#9c8a52";
function clipC(cx, cy, r, inner) { var id = "cc" + (++CLIPN); return '<clipPath id="' + id + '"><circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(Math.max(0.1, r)) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function clampR(v, a, b) { return Math.max(a, Math.min(b, v)); }
function hs(i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
function mix(a, b, k) { var pa = [1, 3, 5].map(function (i) { return parseInt(a.substr(i, 2), 16); }), pb = [1, 3, 5].map(function (i) { return parseInt(b.substr(i, 2), 16); }); return "#" + pa.map(function (v, i) { var c = Math.round(lerp(v, pb[i], clamp(k))).toString(16); return c.length < 2 ? "0" + c : c; }).join(""); }
function TL(text, x, y, sz, col, w) { return T(text, x, y, sz, col, w).replace('style="', 'direction="ltr" style="direction:ltr;unicode-bidi:bidi-override;'); }
// الإيد (القريبة 1 أو البعيدة 2) توصل لنقطة محلية Tp
function reachA(P, Tp, w) {
  var J = joints(P), S = J.S, dx = Tp[0] - S[0], dy = Tp[1] - S[1], d = Math.min(Math.hypot(dx, dy), LEN.ua + LEN.fa - 0.6), a0 = Math.atan2(dy, dx) * 180 / Math.PI;
  var al = Math.acos(clampR((LEN.ua * LEN.ua + d * d - LEN.fa * LEN.fa) / (2 * LEN.ua * d), -1, 1)) * 180 / Math.PI, ua = a0 + al, E1 = add(S, ua, LEN.ua), fa = Math.atan2(Tp[1] - E1[1], Tp[0] - E1[0]) * 180 / Math.PI;
  var o = {}; for (var k in P) o[k] = P[k]; o["ua" + (w || 1)] = ua; o["fa" + (w || 1)] = fa; return o;
}
function zR(x, y, P, wx, wy, w, s) { s = s || MS; return reachA(P, [(wx - x) / s, (wy - y) / s], w); }
function zizoAt(x, y, P, o, s) { o = o || {}; if (!o.who) o.who = "zizo"; return person(x, y, s || MS, P, o); }
var ZHY = FY - 90 * MS;

// ══════════════ الجراثيم ══════════════
function virus(x, y, r, t, col) { var g = "", c = col || VIR; for (var i = 0; i < 8; i++) { var a = i / 8 * 6.283 + t * 0.8; g += line(Math.cos(a) * r, Math.sin(a) * r, Math.cos(a) * r * 1.5, Math.sin(a) * r * 1.5, INK, 1.6) + circle(Math.cos(a) * r * 1.55, Math.sin(a) * r * 1.55, r * 0.22, c, false, 1.2); } return G(x, y, 1, g + circle(0, 0, r, c, false, 1.8) + circle(-r * 0.3, -r * 0.3, r * 0.25, "#fff", false, 0).replace("<circle", '<circle opacity=".5"')); }
function bact(x, y, s, rot, col) { return G(x, y, s, '<rect x="-16" y="-7" width="32" height="14" rx="7" fill="' + (col || GERM) + '" stroke="' + INK + '" stroke-width="1.8"/>' + line(-8, -2, 8, -2, GERMD, 1.4) + '<path d="M16 0 q8 -6 14 2" stroke="' + INK + '" stroke-width="1.4" fill="none"/>', rot || 0); }
function germs(x, y, w, h, t, n, k, sc) { if (k <= 0) return ""; var s = ""; for (var i = 0; i < n; i++) { var px = x + hs(i) * w + Math.sin(t * 1.3 + i) * 6, py = y + hs(i + 9) * h + Math.cos(t * 1.1 + i * 2) * 5; s += pbub(px, py, k * 3 - i * 0.15, i % 2 ? virus(0, 0, 7 * (sc || 1), t + i) : bact(0, 0, 0.7 * (sc || 1), hs(i + 4) * 180 + t * 20)); } return s; }

// ══════════════ نقط الرذاذ ══════════════
// سحابة نقط طالعة من (cx, y0) لحد ارتفاع h وبتفرش عرض w. k: قد إيه ظاهرة، col لون النقط، glow في الضلمة
function plume(cx, y0, h, w, t, n, k, col, glow, sp) {
  if (k <= 0) return ""; var s = "";
  for (var i = 0; i < n; i++) {
    var p = wrap(t * (sp || 0.32) + hs(i), 0, 1), up = Math.pow(p, 0.7), x = cx + (hs(i + 2) - 0.5) * w * (0.25 + up) + Math.sin(t * 1.7 + i) * 8, y = y0 - up * h * (0.4 + 0.6 * hs(i + 5));
    var r = 1.8 + hs(i + 7) * 3.2, a = k * Math.sin(Math.min(1, p * 1.2) * Math.PI * 0.9 + 0.2);
    s += glow ? '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r + 1) + '" fill="' + col + '" opacity="' + f(clamp(a)) + '"/>' : '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="' + (col || DROP) + '" stroke="' + INK + '" stroke-width=".8" opacity="' + f(clamp(a)) + '"/>';
  }
  return s;
}
// نقط عايمة في مساحة (x,y,w,h) بتتمرجح، وfall من 0 لـ1 بتنزل على الأرض/الأسطح
function floaters(x, y, w, h, t, n, k, fall, col) { if (k <= 0) return ""; var s = ""; for (var i = 0; i < n; i++) { var px = x + hs(i) * w + Math.sin(t * 0.7 + i) * 14, py0 = y + hs(i + 3) * h + Math.cos(t * 0.9 + i * 1.3) * 10, py = lerp(py0, py0 + (FY - py0) * hs(i + 8), clamp(fall || 0)); s += '<circle cx="' + f(px) + '" cy="' + f(py) + '" r="' + f(2 + hs(i + 6) * 3) + '" fill="' + (col || DROP) + '" stroke="' + INK + '" stroke-width=".8" opacity="' + f(k * (0.6 + 0.4 * Math.sin(t * 2 + i))) + '"/>'; } return s; }

// ══════════════ الحمام من الجنب ══════════════
// التواليت: القاعدة من TX0 لـTX1، الحافة على ارتفاع RIM، الصندوق فوق على اليمين
var TX0 = 418, TX1 = 584, RIM = FY - 104, TKX = 584, TKY = FY - 214, HX = 582, HY = FY - 200;
var SKX = 100, SKY = FY - 210, TWX = 250, TWY = FY - 270, BRX = 156, BRY = SKY - 6;
// غطا التواليت: lid من 0 (مفتوح واقف) لـ1 (مقفول نايم)
function lidG(lid, fill) { return G(TX1 - 2, RIM - 8, 1, R(-170, -7, 170, 12, fill || CER, 2.4, 6) + '<rect x="-170" y="-7" width="170" height="12" rx="6" fill="url(#hatch)" opacity=".25"/>', 90 * (1 - clamp(lid))); }
function brushCup(x, y, s, o) {
  o = o || {}; var g = '<path d="M-16 0 L-19 -44 L19 -44 L16 0 Z" fill="#9cc9bd" stroke="' + INK + '" stroke-width="2"/>';
  [[-8, "#d9584a", -8], [5, "#4f7aa0", 6]].forEach(function (b) { g += G(b[0], -40, 1, R(-3, -62, 6, 64, b[1], 1.6, 3) + R(-4, -76, 8, 16, "#f8f2e4", 1.4, 2) + (o.dirty ? circle(0, -68, 9, "#c9d46a", false, 0).replace("<circle", '<circle opacity="' + f(0.6 * o.dirty) + '"') : ""), b[2]); });
  return G(x, y, s || 1, g);
}
function bath(t, o) {
  o = o || {}; var dk = clamp(o.dark || 0), s = paper() + R(-600, -600, 1840, 600 + FY, WALLC, 0) + '<rect x="-600" y="-600" width="1840" height="' + (600 + FY) + '" fill="url(#hatch)" opacity=".12"/>';
  s += R(-600, FY - 420, 1840, 420, TILE, 0);
  for (var x = -600; x < 1240; x += 52) s += line(x, FY - 420, x, FY, TILEL, 1.4);
  for (var y = FY - 420; y < FY; y += 52) s += line(-600, y, 1240, y, TILEL, 1.4);
  s += line(-600, FY - 420, 1240, FY - 420, INK, 2);
  s += R(-600, FY, 1840, 800, FLOORT, 0) + '<rect x="-600" y="' + FY + '" width="1840" height="800" fill="url(#hatch)" opacity=".45"/>' + line(-600, FY, 1240, FY, INK, 3);
  // المراية والحوض على الشمال
  s += R(SKX - 70, SKY - 300, 140, 190, "#cfe6ef", 2.6, 10) + line(SKX - 40, SKY - 270, SKX - 10, SKY - 240, "#fff", 4) + line(SKX - 30, SKY - 220, SKX + 10, SKY - 260, "#fff", 3);
  s += '<path d="M' + (SKX - 90) + ' ' + SKY + ' L' + (SKX + 90) + ' ' + SKY + ' L' + (SKX + 84) + ' ' + (SKY + 20) + ' C' + (SKX + 70) + ' ' + (SKY + 60) + ' ' + (SKX + 30) + ' ' + (SKY + 66) + ' ' + (SKX + 18) + ' ' + (SKY + 70) + ' L' + (SKX + 22) + ' ' + FY + ' L' + (SKX - 22) + ' ' + FY + ' L' + (SKX - 18) + ' ' + (SKY + 70) + ' C' + (SKX - 30) + ' ' + (SKY + 66) + ' ' + (SKX - 70) + ' ' + (SKY + 60) + ' ' + (SKX - 84) + ' ' + (SKY + 20) + ' Z" fill="' + CER + '" stroke="' + INK + '" stroke-width="2.6"/>';
  s += R(SKX - 94, SKY - 10, 188, 14, CERD, 2.4, 6) + '<path d="M' + (SKX - 30) + ' ' + (SKY - 10) + ' L' + (SKX - 30) + ' ' + (SKY - 44) + ' L' + (SKX + 10) + ' ' + (SKY - 44) + ' L' + (SKX + 10) + ' ' + (SKY - 34) + '" stroke="' + INK + '" stroke-width="9" fill="none" stroke-linejoin="round"/><path d="M' + (SKX - 30) + ' ' + (SKY - 10) + ' L' + (SKX - 30) + ' ' + (SKY - 44) + ' L' + (SKX + 10) + ' ' + (SKY - 44) + ' L' + (SKX + 10) + ' ' + (SKY - 34) + '" stroke="' + STEEL + '" stroke-width="5" fill="none" stroke-linejoin="round"/>';
  // دولاب صغير فوق (بيتفتح في مشهد ١٩)
  if (o.cab != null) { s += R(SKX + 100, SKY - 300, 110, 120, "#c49a68", 2.6, 6) + '<rect x="' + (SKX + 100) + '" y="' + (SKY - 300) + '" width="110" height="120" fill="url(#hatch)" opacity=".3"/>' + R(SKX + 104, SKY - 296, 102 * (1 - 0.8 * clamp(o.cab)), 112, "#d8b483", 2, 4) + circle(SKX + 104 + 102 * (1 - 0.8 * clamp(o.cab)) - 14, SKY - 240, 5, "#e9dcc0", false, 1.6); }
  if (!o.noCup) s += brushCup(BRX, BRY, 1, { dirty: o.dirty || 0 });
  // الفوطة على الشماعة
  s += line(TWX - 60, TWY, TWX + 60, TWY, INK, 7) + line(TWX - 60, TWY, TWX + 60, TWY, STEEL, 3) + circle(TWX - 62, TWY, 6, STEEL, false, 2) + circle(TWX + 62, TWY, 6, STEEL, false, 2);
  var sw = Math.sin(t * 1.4) * 3; s += '<path d="M' + (TWX - 50) + ' ' + TWY + ' L' + (TWX + 50) + ' ' + TWY + ' L' + f(TWX + 54 + sw) + ' ' + (TWY + 130) + ' L' + f(TWX - 46 + sw) + ' ' + (TWY + 130) + ' Z" fill="' + (o.towel || "#e8a35a") + '" stroke="' + INK + '" stroke-width="2.4"/>' + line(TWX - 48 + sw, TWY + 110, TWX + 52 + sw, TWY + 110, "#fff", 4) + '<path d="M' + (TWX - 50) + ' ' + TWY + ' L' + (TWX + 50) + ' ' + TWY + ' L' + f(TWX + 54 + sw) + ' ' + (TWY + 130) + ' L' + f(TWX - 46 + sw) + ' ' + (TWY + 130) + ' Z" fill="url(#hatch)" opacity=".3"/>';
  // التواليت: الصندوق
  s += R(TKX, TKY, 50, 116, CER, 2.6, 8) + R(TKX - 4, TKY - 8, 58, 12, CERD, 2.2, 5) + '<rect x="' + TKX + '" y="' + TKY + '" width="50" height="116" rx="8" fill="url(#hatch)" opacity=".18"/>';
  var hp = clamp(o.press || 0); s += G(HX, HY, 1, line(0, 0, -22, 0, INK, 7) + line(0, 0, -22, 0, STEEL, 3) + circle(0, 0, 5, STEEL, false, 1.8), 30 * hp);
  // القاعدة
  s += '<path d="M' + TX0 + ' ' + RIM + ' L' + TX1 + ' ' + RIM + ' L' + TX1 + ' ' + (RIM + 18) + ' C' + TX1 + ' ' + (RIM + 50) + ' ' + (TX1 - 26) + ' ' + (RIM + 58) + ' ' + (TX1 - 30) + ' ' + (RIM + 66) + ' L' + (TX1 - 24) + ' ' + FY + ' L' + (TX0 + 56) + ' ' + FY + ' L' + (TX0 + 62) + ' ' + (RIM + 66) + ' C' + (TX0 + 20) + ' ' + (RIM + 56) + ' ' + TX0 + ' ' + (RIM + 40) + ' ' + TX0 + ' ' + (RIM + 18) + ' Z" fill="' + CER + '" stroke="' + INK + '" stroke-width="2.6"/>';
  s += '<path d="M' + (TX0 + 30) + ' ' + (RIM + 30) + ' C' + (TX0 + 60) + ' ' + (RIM + 46) + ' ' + (TX1 - 60) + ' ' + (RIM + 46) + ' ' + (TX1 - 30) + ' ' + (RIM + 30) + '" stroke="' + CERD + '" stroke-width="3" fill="none"/>';
  s += R(TX0 - 4, RIM - 8, TX1 - TX0 + 4, 9, "#ebe8e0", 2.2, 4);   // المقعدة
  s += lidG(o.lid == null ? 0 : o.lid);
  if (dk > 0) s += '<rect x="-600" y="-600" width="1840" height="2400" fill="#0d1418" opacity="' + f(0.82 * dk) + '"/>';
  return s;
}
// المسطرة اللي بتقيس الارتفاع من الحافة
function ruler(x, y0, m, k, col) { if (k <= 0) return ""; var h = m * PXM * clamp(k), s = line(x, y0, x, y0 - h, col || "#f2c14e", 4); for (var i = 0; i <= m * 10 * clamp(k); i++) { var yy = y0 - i * PXM / 10; s += line(x - (i % 5 ? 6 : 12), yy, x + (i % 5 ? 6 : 12), yy, col || "#f2c14e", 2); } return s; }

// ══════════════ قطاع التواليت الكبير ══════════════
// القاعدة من x 70 لـ590، الحافة على y 430، المية تحت. o: lvl (مستوى المية 0..1)، swirl (لف المية)، rush (مية نازلة من الحافة)،
// bub (فقاعات)، drops (رذاذ طالع)، germ (جراثيم في المية)، lid (0 مفتوح، 1 مقفول)، trap (سحابة محبوسة تحت الغطا)، tank (مية الصندوق 0..1)، clean (فرشة ومطهر)
var CR = 430, CAV = "M112 440 L548 440 C548 520 520 590 470 640 C430 680 380 708 330 724 C250 712 150 640 120 560 C112 530 112 480 112 440 Z";
var SWP = [[530, 450], [520, 540], [470, 620], [380, 690], [300, 700], [210, 650], [160, 560], [200, 520], [300, 560], [330, 640], [320, 715]];
var TRAP = [[322, 724], [390, 760], [452, 742], [474, 700], [500, 690], [520, 730], [522, 820], [522, 940]];
function wcSec(t, o) {
  o = o || {}; var s = paper(), lvl = o.lvl == null ? 1 : o.lvl, wy = lerp(720, 620, lvl);
  // الأرض والماسورة
  s += R(-600, 940, 1840, 400, FLOORT, 0) + '<rect x="-600" y="940" width="1840" height="400" fill="url(#hatch)" opacity=".45"/>' + line(-600, 940, 1240, 940, INK, 3);
  s += R(492, 940, 60, 300, "#9aa3a8", 2.6, 0) + '<rect x="492" y="940" width="60" height="300" fill="url(#hatch)" opacity=".3"/>' + T("المجاري", 600, 1010, 22, GREY, 900, "start");
  // الصندوق
  var tk = o.tank == null ? 1 : o.tank;
  s += R(440, 150, 170, 270, CER, 3, 12) + R(452, 162, 146, 246, "#eef6f8", 2, 8) + R(452, lerp(400, 200, tk), 146, lerp(8, 208, tk), WATER, 0) + R(452, 162, 146, 246, "none", 2, 8);
  s += R(432, 138, 186, 16, CERD, 2.4, 6);
  // الجسم من برة
  s += '<path d="M70 420 L590 420 L590 470 C590 560 570 640 540 700 L550 940 L300 940 L310 770 C200 750 70 640 70 480 Z" fill="' + CER + '" stroke="' + INK + '" stroke-width="3"/><path d="M70 420 L590 420 L590 470 C590 560 570 640 540 700 L550 940 L300 940 L310 770 C200 750 70 640 70 480 Z" fill="url(#hatch)" opacity=".22"/>';
  // ممر المية (السيفون الداخلي)
  s += tube(TRAP, 40, "#eef6f8") + '<path d="' + smooth(TRAP) + '" stroke="' + WATER + '" stroke-width="30" fill="none" stroke-linecap="round" opacity="' + f(0.35 + 0.65 * Math.max(clamp(o.swirl || 0), lvl > 0.95 ? 0.3 : 0)) + '"/>';
  // التجويف والمية
  s += '<path d="' + CAV + '" fill="#eef6f8" stroke="' + INK + '" stroke-width="2.6"/>';
  var wav = (o.swirl || 0) * 10, wd = "M100 " + f(wy) + " Q" + f(220) + " " + f(wy - wav * Math.sin(t * 6)) + " 330 " + f(wy) + " T 560 " + f(wy) + " L560 760 L100 760 Z";
  s += clipD(CAV, '<path d="' + wd + '" fill="' + WATER + '"/><path d="' + wd + '" fill="url(#hatch)" opacity=".15"/>' + line(100, wy, 560, wy, "#fff", 2.4).replace("/>", ' opacity=".6"/>'));
  s += '<path d="' + CAV + '" fill="none" stroke="' + INK + '" stroke-width="2.6"/>';
  // الحافة والمقعدة
  s += R(62, 412, 536, 20, "#ebe8e0", 2.6, 8) + R(100, 432, 30, 14, CERD, 1.8, 4) + R(528, 432, 30, 14, CERD, 1.8, 4);
  // مية نازلة من الحافة بقوة
  var rush = clamp(o.rush || 0);
  if (rush > 0) { s += op(rush, tube([[548, 300], [548, 380], [540, 450], [520, 540]], 16, WATER) + tube([[120, 446], [118, 520], [140, 600]], 12, WATER)); for (var j = 0; j < 8; j++) { var pj = wrap(t * 1.4 + j / 8, 0, 1), q = along([[548, 440], [520, 540], [470, 620], [400, 680]], pj); s += op(rush, '<path d="M' + f(q[0]) + ' ' + f(q[1]) + ' l-14 10" stroke="#fff" stroke-width="3" stroke-linecap="round"/>'); } }
  // اللف
  var sw = clamp(o.swirl || 0);
  if (sw > 0) { s += clipD(CAV, op(sw, flow(SWP, t, 14, "#fff", 0.55, 4.5, 1, WATER))); s += op(sw, arrows(t, 250, lerp(700, 640, lvl), 420, lerp(700, 640, lvl), 3, "#fff", 10)); }
  // فقاعات على سطح المية
  var bb = clamp(o.bub || 0);
  if (bb > 0) for (var b = 0; b < 12; b++) { var pb = wrap(t * 1.1 + hs(b), 0, 1), bx = 170 + hs(b + 1) * 320, by = wy + 30 - pb * 34, br = 5 + hs(b + 2) * 9; s += op(bb * (pb < 0.85 ? 1 : (1 - pb) / 0.15), circle(bx, by, br * (0.6 + 0.5 * pb), "#e6f4fa", false, 1.6) + circle(bx - br * 0.3, by - br * 0.3, br * 0.2, "#fff", false, 0)); if (pb > 0.85) s += op(bb, '<path d="M' + f(bx - 8) + ' ' + f(by - 8) + ' l-6 -6 M' + f(bx + 8) + ' ' + f(by - 8) + ' l6 -6 M' + f(bx) + ' ' + f(by - 10) + ' l0 -8" stroke="' + INK + '" stroke-width="1.6"/>'); }
  // جراثيم في المية
  if (o.germ > 0) s += clipD(CAV, germs(150, wy + 6, 340, 60, t, 9, o.germ));
  // غطا
  var lid = clamp(o.lid || 0);
  if (o.lid != null) s += G(560, 404, 1, R(-500, -26, 500, 24, "#e6e1d4", 3, 10) + '<rect x="-500" y="-26" width="500" height="24" rx="10" fill="url(#hatch)" opacity=".35"/>', 90 * (1 - lid));
  // الرذاذ طالع
  var dr = clamp(o.drops || 0);
  if (dr > 0) { var top = lid > 0.9 ? 30 : lerp(30, 420, dr); s += lid > 0.9 ? clipD(CAV + " M60 380 L600 380 L600 440 L60 440 Z", plume(330, wy, 280, 380, t, 60, dr, DROP)) : plume(330, wy, wy - 430 + top, 380, t, 70, dr, DROP); if (o.dgerm) s += plume(330, wy, wy - 430 + top, 340, t + 3, 10, dr * o.dgerm, "#c9d46a"); }
  if (o.trap > 0) s += op(o.trap, floaters(130, 470, 400, 150, t, 30, 1, 0));
  return s;
}

// ══════════════ هونج كونج: الخريطة والعمارة ══════════════
function hkMap(t, k) {
  var s = R(-600, -600, 1840, 2400, "#cfe2ea", 0) + '<rect x="-600" y="-600" width="1840" height="2400" fill="url(#hatch)" opacity=".1"/>';
  s += '<path d="M-600 180 L80 220 C160 260 220 240 300 300 C360 340 420 320 520 360 L1240 300 L1240 -600 L-600 -600 Z" fill="#e5d8b8" stroke="' + INK + '" stroke-width="2.6"/>';
  s += '<path d="M60 520 C120 470 220 470 300 500 C380 530 430 600 400 660 C360 720 250 720 170 690 C90 660 20 580 60 520 Z" fill="#e5d8b8" stroke="' + INK + '" stroke-width="2.6"/>';
  s += '<path d="M330 380 C380 360 470 380 520 420 C560 450 540 500 490 500 C430 500 380 470 340 440 C320 420 316 392 330 380 Z" fill="#e5d8b8" stroke="' + INK + '" stroke-width="2.6"/>';
  s += '<path d="M440 760 C500 740 580 760 600 800 C610 840 560 860 510 850 C460 840 420 800 440 760 Z" fill="#e5d8b8" stroke="' + INK + '" stroke-width="2.6"/>';
  for (var i = 0; i < 4; i++) s += '<path d="M' + (120 + i * 120) + ' ' + f(820 + Math.sin(t * 2 + i) * 4) + ' q15 -8 30 0 q15 8 30 0" stroke="#fff" stroke-width="3" fill="none"/>';
  s += T("الصين", 300, 120, 34, GREY, 900) + T("هونج كونج", 230, 620, 30, INK, 900);
  var pin = pop(k); if (pin > 0) s += G(420, 430, pin, '<path d="M0 0 C-8 -14 -26 -30 -26 -50 A26 26 0 0 1 26 -50 C26 -30 8 -14 0 0 Z" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="2.6"/>' + circle(0, -50, 9, "#fff", false, 2));
  for (var r = 0; r < 2; r++) { var p = wrap(t * 0.8 + r / 2, 0, 1); s += op(pop(k) * (1 - p), circle(420, 430, 20 + p * 70, "none", false, 3)); }
  return s;
}
// عمارة من الجنب مقطوعة: دورات، حمام في كل دور فيه صفاية أرضية بماسورة على شكل U، وماسورة صرف نازلة. o: dry (الصفايات ناشفة 0..1)، gas (رذاذ طالع)، lit (عدد الشبابيك اللي نورت)
var TWB = 960, FLH = 86, NFL = 9, PIPEX = 470;
function tower(t, o) {
  o = o || {}; var s = R(-600, -600, 1840, 2400, "#d9e4ea", 0) + R(-600, TWB, 1840, 600, FLOORT, 0) + line(-600, TWB, 1240, TWB, INK, 3);
  // عمارات ورا
  [[-60, 260], [560, 200], [640, 320]].forEach(function (b) { s += R(b[0], b[1], 120, TWB - b[1], "#c3cfd6", 2, 0); });
  s += R(120, TWB - NFL * FLH - 20, 400, NFL * FLH + 20, "#efe6d2", 3, 0) + '<rect x="120" y="' + (TWB - NFL * FLH - 20) + '" width="400" height="' + (NFL * FLH + 20) + '" fill="url(#hatch)" opacity=".15"/>';
  var lit = o.lit || 0;
  for (var fl = 0; fl < NFL; fl++) {
    var y = TWB - (fl + 1) * FLH; s += line(120, y + FLH, 520, y + FLH, INK, 2.4);
    // شباكين
    for (var w = 0; w < 2; w++) { var on = clamp(lit - (fl * 2 + w) * 0.08), wx = 150 + w * 110; s += R(wx, y + 18, 80, 46, on > 0 ? mix("#cfe6ef", "#f08a6a", on) : "#cfe6ef", 2, 3) + line(wx + 40, y + 18, wx + 40, y + 64, INK, 1.4); }
    // الحمام: صفاية وماسورة U
    var dx = 400, dy = y + FLH; s += R(dx - 12, dy - 4, 24, 6, STEEL, 1.6, 2);
    var U = "M" + (dx) + " " + (dy + 2) + " L" + dx + " " + (dy + 16) + " C" + dx + " " + (dy + 32) + " " + (dx + 30) + " " + (dy + 32) + " " + (dx + 30) + " " + (dy + 16) + " L" + (dx + 30) + " " + (dy + 8) + " L" + PIPEX + " " + (dy + 8);
    s += '<path d="' + U + '" stroke="' + INK + '" stroke-width="11" fill="none" stroke-linejoin="round"/><path d="' + U + '" stroke="#dfe3e5" stroke-width="6" fill="none" stroke-linejoin="round"/>';
    var wet = 1 - clamp(o.dry || 0); if (wet > 0.02) s += '<path d="M' + (dx) + ' ' + (dy + 18) + ' C' + dx + ' ' + (dy + 30) + ' ' + (dx + 30) + ' ' + (dy + 30) + ' ' + (dx + 30) + ' ' + (dy + 18) + '" stroke="' + WATER + '" stroke-width="' + f(5 * wet) + '" fill="none"/>';
    if (o.gas > 0) s += plume(dx, dy - 4, 60, 60, t + fl * 0.7, 9, o.gas, SEW);
  }
  // ماسورة الصرف الرئيسية
  s += R(PIPEX - 2, TWB - NFL * FLH - 20, 26, NFL * FLH + 20 + 200, "#9aa3a8", 2.4, 0) + '<rect x="' + (PIPEX - 2) + '" y="' + (TWB - NFL * FLH - 20) + '" width="26" height="' + (NFL * FLH + 220) + '" fill="url(#hatch)" opacity=".3"/>';
  if (o.flowP) s += op(o.flowP, flow([[PIPEX + 11, TWB - NFL * FLH], [PIPEX + 11, TWB + 150]], t, 10, SEW, 0.4, 5, 1));
  return s;
}

// ══════════════ المشاهد ══════════════
var ZX = 300;
function flushPose(k) { var P = lerpPose(POSE.STAND, { tr: -62, th1: 96, sh1: 90, th2: 82, sh2: 90, ua1: 40, fa1: 20, ua2: 70, fa2: 90, hd: 20 }, k); return P; }
// 0: «أوعى تشد السيفون والغطا مفتوح… عارف ليه؟»
shot(0, camMove([400, 700, 1.25], [430, 740, 1.45]), function (u, d, t) {
  var k = ease(u / 0.6), P = zR(ZX + 70, ZHY, flushPose(k), HX - 20, HY, 1), pr = u > 0.9 && u < 1.6 ? 1 : 0;
  var s = bath(t, { lid: 0, press: pr });
  s += zizoAt(ZX + 70, ZHY, P, {});
  s += plume((TX0 + TX1) / 2, RIM, 160, 160, t, 30, ease((u - 1.2) / 0.6) * 0.8);
  s += pbub(540, 470, (u - 0.4) / 0.4, G(0, 0, 0.8, circle(0, 0, 46, "#f8f2e4", false, 3) + line(-28, 28, 28, -28, ORANGE, 8))) + warnSign(615, 450, 0.7 * pop((u - 0.6) / 0.4), t);
  s += tag("الغطا مفتوح!", 520, 380, (u - 1.0) / 0.4, ORANGE, 24);
  s += qMark(300, 430, (u - 1.9) / 0.4, t, 0.6);
  return s;
});
// 1: «إنت فاكر إن كل اللي في التواليت بينزل المجاري وخلاص.»
shot(1, camMove([330, 640, 0.95], [340, 720, 1.0]), function (u, d, t) {
  var s = wcSec(t, { swirl: 1, lvl: 0.7, rush: 0.6, tank: lerp(0.6, 0.2, ease(u / d)) });
  s += op(ease(u / 0.5), flow(TRAP, t, 10, SEW, 0.5, 6, 1));
  s += arrow(600, 880, 600, 1040, ORANGE, 8, ease((u - 0.6) / 0.5));
  s += tag("كله بينزل؟", 330, 300, (u - 1.0) / 0.4, BLUE, 30);
  return s;
});
// 2: «طب لو كله بينزل… إيه اللي بيطلع؟»
shot(2, camMove([330, 560, 1.0], [330, 500, 1.05]), function (u, d, t) {
  var s = wcSec(t, { swirl: 0.5, lvl: 0.85, drops: ease((u - 0.8) / 0.8) * 0.7, bub: 0.6 });
  s += arrow(330, 400, 330, lerp(400, 230, ease((u - 0.9) / 0.6)), ORANGE, 8, 1);
  s += qMark(330, 170, (u - 1.2) / 0.4, t, 0.9);
  return s;
});
// 3: «لما بتشد السيفون، المية بتنزل بقوة كبيرة جوه القاعدة.»
shot(3, camMove([420, 380, 1.15], [360, 560, 1.0]), function (u, d, t) {
  var r = ease((u - 0.3) / 0.6), s = wcSec(t, { rush: r, swirl: r * 0.6, tank: lerp(1, 0.4, ease((u - 0.3) / 2.4)), lvl: 1 });
  s += op(r, flow([[525, 300], [525, 405]], t, 5, WATER, 1.2, 6, 1));
  s += label(525, 280, 560, 110, "الصندوق", OLIVE, ease((u - 0.2) / 0.5), 24) + tag("بقوة!", 300, 300, (u - 1.2) / 0.4, ORANGE, 34);
  if (r > 0.1) s += arrows(t, 548, 330, 540, 470, 3, ORANGE, 16);
  return s;
});
// 4: «المية دي بتلف وبتخبط في الجناب وفي المية اللي تحت.»
shot(4, camMove([330, 600, 1.15], [330, 620, 1.25]), function (u, d, t) {
  var s = wcSec(t, { rush: 0.8, swirl: 1, lvl: 0.95 });
  for (var i = 0; i < 4; i++) { var ph = (u * 1.6 + i * 0.25) % 1, q = [[140, 540], [500, 560], [250, 680], [420, 660]][i]; s += op(Math.sin(ph * Math.PI), G(q[0], q[1], 0.6 + ph * 0.6, '<path d="M-20 0 L-8 -6 L0 -20 L8 -6 L20 0 L8 6 L0 20 L-8 6 Z" fill="#f2c14e" stroke="' + INK + '" stroke-width="2"/>')); }
  s += tag("بتلف", 220, 470, (u - 0.2) / 0.4, BLUE, 26) + tag("وبتخبط", 440, 480, (u - 1.2) / 0.4, ORANGE, 26);
  return s;
});
// 5: «ومع الخبط ده بتتكوّن فقاعات صغيرة بتفرقع.»
shot(5, camMove([330, 640, 1.3], [330, 650, 1.5]), function (u, d, t) {
  var s = wcSec(t, { swirl: 0.7, lvl: 0.95, bub: ease(u / 0.5) });
  s += tag("فقاعات", 330, 520, (u - 0.4) / 0.4, BLUE, 26) + tag("بتفرقع!", 330, 790, (u - 1.6) / 0.4, ORANGE, 26);
  return s;
});
// 6: «وكل فقاعة بتفرقع بترمي في الهوا نقط مية صغيرة جدًا مش شايفها.»
function bubInset(t, k) {
  var g = R(-200, -200, 400, 400, "#f4f9fb", 0) + R(-200, 40, 400, 200, WATER, 0) + line(-200, 40, 200, 40, INK, 2.4);
  var cyc = (t * 0.6) % 1, burst = cyc > 0.45;
  if (!burst) { var r = lerp(30, 70, cyc / 0.45); g += '<path d="M' + f(-r) + ' 40 A' + f(r) + ' ' + f(r) + ' 0 0 1 ' + f(r) + ' 40" fill="#e6f4fa" stroke="' + INK + '" stroke-width="2.4"/>' + circle(-r * 0.4, 40 - r * 0.6, r * 0.12, "#fff", false, 0); }
  else { var p = (cyc - 0.45) / 0.55; for (var i = 0; i < 14; i++) { var a = -Math.PI * (0.1 + 0.8 * hs(i)), sp = 60 + hs(i + 3) * 140; g += op(1 - p * 0.6, circle(Math.cos(a) * sp * p, 40 + Math.sin(a) * sp * p + 120 * p * p, 3 + hs(i + 1) * 4, DROP, false, 1.2)); } g += op(1 - p, '<path d="M-60 40 L-40 20 M60 40 L40 20 M0 30 L0 0" stroke="' + INK + '" stroke-width="2.4"/>'); var jet = Math.sin(Math.min(1, p * 2) * Math.PI); g += '<path d="M-8 40 L0 ' + f(40 - 120 * jet) + ' L8 40 Z" fill="' + WATER + '" stroke="' + INK + '" stroke-width="1.6"/>'; }
  return g;
}
shot(6, camMove([330, 520, 1.0], [330, 480, 1.05]), function (u, d, t) {
  var s = wcSec(t, { swirl: 0.5, lvl: 0.95, bub: 0.8, drops: ease((u - 1.4) / 1.4) });
  s += inset(330, 250, 170, bubInset(t, 1), ease((u - 0.2) / 0.5));
  s += tag("نقط صغيرة جدًا", 330, 470, (u - 2.2) / 0.4, BLUE, 24);
  return s;
});
// 7: «النقط دي اسمها رذاذ التواليت.»
shot(7, camMove([330, 420, 0.95], [330, 400, 1.0]), function (u, d, t) {
  var s = wcSec(t, { swirl: 0.4, lvl: 0.95, bub: 0.6, drops: 1 });
  s += tag("رذاذ التواليت", 330, 200, (u - 0.3) / 0.4, OLIVE, 38);
  return s;
});
// 8: «وهي مش مية نضيفة… فيها بكتيريا وفيروسات من اللي كان في القاعدة.»
shot(8, camMove([330, 420, 1.0], [330, 380, 1.08]), function (u, d, t) {
  var s = wcSec(t, { swirl: 0.3, lvl: 0.95, bub: 0.5, drops: 1, dgerm: 1, germ: ease((u - 1.2) / 0.5) });
  s += crossMark(150, 200, 0.8, (u - 0.4) / 0.4) + T("مية نضيفة", 150, 290, 24, GREY, 900);
  s += inset(440, 220, 130, R(-150, -150, 300, 300, "#f4f9fb", 0) + circle(0, 0, 110, DROP, false, 2.6) + germs(-80, -70, 160, 140, t, 8, 1, 1.6), ease((u - 1.4) / 0.5));
  s += label(380, 330, 470, 370, "بكتيريا وفيروسات", ORANGE, ease((u - 1.8) / 0.6), 22);
  return s;
});
// 9: «في سنة ٢٠٢٢، علماء في جامعة كولورادو صوّروا الرذاذ ده بليزر أخضر.»
shot(9, camMove([380, 700, 1.1], [420, 700, 1.25]), function (u, d, t) {
  var dk = ease((u - 0.8) / 0.6), lz = ease((u - 2.4) / 0.8), s = bath(t, { lid: 0, dark: dk });
  s += numBox("٢٠٢٢", 330, 420, (u - 0.2) / 0.4, 40);
  s += op(dk, G(200, 600, 1, R(-30, -30, 70, 50, "#3a3a3a", 2, 6) + R(40, -16, 16, 22, "#555", 1.6, 2)) + T("ليزر", 200, 650, 20, LASER, 900));
  if (lz > 0) s += '<path d="M256 600 L' + f(lerp(256, 620, lz)) + ' ' + f(lerp(600, 480, lz)) + ' L' + f(lerp(256, 620, lz)) + ' ' + f(lerp(600, 880, lz)) + ' Z" fill="' + LASER + '" opacity=".14"/>' + line(256, 600, lerp(256, 620, lz), lerp(600, 860, lz), LASER, 1.6);
  s += plume((TX0 + TX1) / 2, RIM, 120, 140, t, 30, lz, LASER, true);
  s += tag("جامعة كولورادو", 330, 300, (u - 1.0) / 0.4, BLUE, 26);
  return s;
});
// 10: «لقوا سحابة بتطلع من التواليت بسرعة حوالي مترين في الثانية.»
shot(10, camMove([420, 680, 1.1], [420, 600, 1.05]), function (u, d, t) {
  var g = ease((u - 0.2) / 1.6), s = bath(t, { lid: 0, dark: 1 });
  s += '<path d="M256 600 L620 400 L620 900 Z" fill="' + LASER + '" opacity=".12"/>';
  s += plume((TX0 + TX1) / 2, RIM, lerp(60, 330, g), lerp(120, 320, g), t, 90, 1, LASER, true, 0.5);
  s += arrow(640, RIM - 30, 640, RIM - lerp(40, 300, g), "#f2c14e", 7, 1);
  s += numBox("٢ متر/ث", 330, 340, (u - 1.4) / 0.4, 32);
  return s;
});
// 11: «وفي تمن ثواني بس، كانت وصلت لارتفاع متر ونص.»
shot(11, camMove([420, 600, 0.95], [420, 560, 0.95]), function (u, d, t) {
  var g = ease(u / 1.8), s = bath(t, { lid: 0, dark: 1 }), h = 1.5 * PXM * g;
  s += plume((TX0 + TX1) / 2, RIM, h, lerp(300, 420, g), t, 110, 1, LASER, true, 0.5);
  s += ruler(624, RIM, 1.5, g, "#f2c14e") + (g > 0.98 ? tag("متر ونص", 560, RIM - 1.5 * PXM - 40, (u - 1.8) / 0.4, ORANGE, 24) : "");
  s += G(180, 360, 1, circle(0, 0, 54, "#f8f2e4", false, 3) + T(ar(Math.min(8, Math.floor(u / 1.8 * 8))), 0, 18, 50, INK, 900)) + T("ثواني", 180, 440, 22, "#f8f2e4", 900);
  return s;
});
// 12: «يعني أعلى من وشك وإنت واقف جنبه.»
shot(12, camMove([400, 600, 0.95], [380, 560, 1.0]), function (u, d, t) {
  var s = bath(t, { lid: 0, dark: 0.55 }), zx = TX0 - 60;
  s += zizoAt(zx, ZHY, POSE.STAND, {});
  s += plume((TX0 + TX1) / 2, RIM, 1.5 * PXM, 420, t, 110, 1, LASER, true, 0.5);
  s += ruler(624, RIM, 1.5, 1, "#f2c14e");
  var face = jw(zx, ZHY, MS, POSE.STAND, "C");
  s += op(ease((u - 0.5) / 0.4), line(zx - 30, RIM - 1.5 * PXM, 640, RIM - 1.5 * PXM, "#f2c14e", 3, ' stroke-dasharray="10 8"')) + ring(face[0] + 8, face[1], 50, t, ease((u - 0.8) / 0.5));
  s += tag("أعلى من وشك", 260, 360, (u - 1.0) / 0.4, ORANGE, 26);
  return s;
});
// 13: «والنقط الصغيرة أوي مش بتقع على طول… بتفضل عايمة في الهوا دقايق.»
shot(13, camMove([340, 640, 0.95], [320, 620, 0.95]), function (u, d, t) {
  var s = bath(t, { lid: 0 });
  s += floaters(-20, 420, 660, 360, t, 70, 1, 0);
  s += clockC(150, 360, 58, (u / d) * 0.9, t, BLUE) + T("دقايق", 150, 455, 24, BLUE, 900);
  s += crossMark(480, 870, 0.6, (u - 0.6) / 0.4) + arrow(480, 760, 480, 830, INK, 5, ease((u - 0.4) / 0.4));
  s += tag("عايمة في الهوا", 400, 360, (u - 2.4) / 0.4, BLUE, 24);
  return s;
});
// 14: «وبعدين تنزل بالراحة على كل حاجة حواليها.»
shot(14, camMove([320, 640, 0.95], [320, 660, 0.95]), function (u, d, t) {
  var fl = ease(u / d), s = bath(t, { lid: 0 });
  s += floaters(-20, 420, 660, 360, t, 70, 1, fl);
  for (var i = 0; i < 3; i++) s += arrow(80 + i * 220, 440, 80 + i * 220, 440 + 70 * ease((u - 0.2) / 0.6), BLUE, 5, 1);
  return s;
});
// 15: «على الحوض، وعلى الفوطة… وعلى فرشة سنانك.»
shot(15, camMove([260, 700, 1.1], [180, 680, 1.35]), function (u, d, t) {
  var s = bath(t, { lid: 0, dirty: ease((u - 1.4) / 0.5) });
  var tgts = [[SKX - 40, SKY - 8, 0.1], [TWX, TWY + 60, 0.7], [BRX, BRY - 90, 1.4]];
  tgts.forEach(function (q, i) { var k = ease((u - q[2]) / 0.4); s += op(k, circle(q[0], q[1], 30 + 6 * Math.sin(t * 5), "none", false, 4).replace('stroke="' + INK + '"', 'stroke="' + ORANGE + '"')); for (var j = 0; j < 6; j++) s += op(k, circle(q[0] + (hs(j + i * 7) - 0.5) * 50, q[1] + (hs(j + i * 7 + 3) - 0.5) * 30, 3, "#c9d46a", false, 1)); });
  s += floaters(-20, 380, 660, 200, t, 30, 0.7, 0.4);
  s += tag("الحوض", SKX - 40, SKY - 380, (u - 0.1) / 0.4, OLIVE, 20) + tag("الفوطة", TWX, TWY - 50, (u - 0.7) / 0.4, OLIVE, 20) + tag("فرشة سنانك", BRX + 40, BRY - 160, (u - 1.4) / 0.4, ORANGE, 20);
  return s;
});
// 16: «دراسة في أمريكا لقت إن حوالي ٦٠٪ من فرش السنان في الحمامات المشتركة عليها بكتيريا من البراز.»
shot(16, camMove([320, 560, 1.0], [320, 560, 1.06]), function (u, d, t) {
  var s = paper() + card(70, 300, 500, 420, "#f8f2e4");
  s += T("حمام مشترك", 320, 350, 28, INK, 900);
  var C = ["#d9584a", "#4f7aa0", "#f2c14e", "#8fbf3f", "#9b7fc4"];
  for (var i = 0; i < 5; i++) { var x = 130 + i * 95, bad = i !== 1 && i !== 3, k = bad ? ease((u - 1.6 - i * 0.25) / 0.4) : 0; s += G(x, 640, 1, '<path d="M-26 0 L-30 -80 L30 -80 L26 0 Z" fill="#dfe9e6" stroke="' + INK + '" stroke-width="2.4"/>' + R(-5, -190, 10, 120, C[i], 2, 4) + R(-7, -214, 14, 28, "#f8f2e4", 2, 3) + (k > 0 ? op(k, circle(0, -200, 22, "#c9d46a", false, 0).replace("<circle", '<circle opacity=".55"') + bact(-6, -205, 0.5, 30 + t * 30) + virus(8, -192, 5, t)) : "")); }
  s += G(320, 830, 1, circle(0, 0, 70, "#f8f2e4", false, 3) + T(ar(counter(u, 1.6, 3.2, 0, 60)) + "٪", 0, 16, 44, ORANGE, 900));
  s += tag("دراسة في أمريكا", 320, 230, (u - 0.2) / 0.4, BLUE, 26);
  return s;
});
// 17: «عشان كده قفل الغطا قبل ما تشد بيحبس جزء كبير من السحابة دي جوه.»
shot(17, camMove([330, 520, 0.95], [330, 540, 1.0]), function (u, d, t) {
  var lid = ease((u - 0.3) / 0.7), s = wcSec(t, { lid: lid, swirl: u > 1.2 ? 1 : 0, rush: u > 1.2 ? 0.7 : 0, bub: u > 1.4 ? 1 : 0, drops: u > 1.4 ? 1 : 0, lvl: 0.9, tank: u > 1.2 ? 0.5 : 1 });
  s += check(560, 300, (u - 2.2) / 0.4) + tag("قفل الغطا", 320, 260, (u - 0.6) / 0.4, OLIVE, 30) + tag("الرذاذ محبوس", 320, 820, (u - 2.4) / 0.4, BLUE, 24);
  return s;
});
// 18: «بس الغطا لوحده مش كفاية… لازم تنضف التواليت وتطهّره كويس.»
function spray(x, y, s, rot) { return G(x, y, s, '<path d="M-26 -110 L-26 -6 C-26 2 26 2 26 -6 L26 -110 C26 -126 -26 -126 -26 -110 Z" fill="#8fc3e6" stroke="' + INK + '" stroke-width="2.4"/>' + R(-12, -146, 24, 26, "#f8f2e4", 2.2, 3) + '<path d="M-12 -146 L-12 -160 L30 -160 L34 -150 L12 -146 Z" fill="#2f5f8f" stroke="' + INK + '" stroke-width="2.2"/>' + R(-20, -84, 40, 44, "#f8f2e4", 1.8, 2) + T("مطهر", 0, -56, 12, BLUE, 900), rot || 0); }
function scrub(x, y, s, rot) { return G(x, y, s, R(-6, -160, 12, 150, "#4f7aa0", 2.2, 5) + '<path d="M-24 -10 C-24 30 24 30 24 -10 Z" fill="#f2c14e" stroke="' + INK + '" stroke-width="2.2"/>' + line(-18, 8, 18, 8, INK, 1.4) + line(-14, 18, 14, 18, INK, 1.4), rot || 0); }
shot(18, camMove([330, 560, 1.0], [330, 580, 1.05]), function (u, d, t) {
  var lid0 = 1 - ease((u - 0.1) / 0.5), s = wcSec(t, { lid: lid0, lvl: 0.95, germ: 1 - ease((u - 1.6) / 1.4) });
  s += crossMark(500, 240, 0.7, (u - 0.6) / 0.4) + T("الغطا لوحده", 500, 330, 22, GREY, 900);
  var sc = ease((u - 1.2) / 0.4); if (sc > 0) s += scrub(250 + Math.sin(t * 9) * 40, 600 + Math.cos(t * 9) * 16, 1.2 * sc, -20);
  var sp = pop((u - 1.6) / 0.4); if (sp > 0) { s += spray(560, 330, 1.0 * sp, -20); for (var i = 0; i < 10; i++) { var p = wrap(t * 1.5 + i / 10, 0, 1); s += op(sp * (1 - p), circle(lerp(520, 330, p) + (hs(i) - 0.5) * 60 * p, lerp(180, 520, p), 3, "#cfe6ef", false, 1)); } }
  s += sparkle(320, 620, t, ease((u - 2.8) / 0.4), 5, 110);
  return s;
});
// 19: «وخلّي فرشة السنان بعيد عن التواليت، وفي مكان مقفول لو تقدر.»
shot(19, camMove([300, 700, 1.0], [240, 640, 1.15]), function (u, d, t) {
  var mv = ease((u - 0.4) / 1.2), cb = ease((u - 0.2) / 0.5) - ease((u - 2.4) / 0.5), s = bath(t, { lid: 1, cab: clamp(cb), noCup: true });
  var x = lerp(BRX, SKX + 155, mv), y = lerp(BRY, SKY - 200, mv) - Math.sin(mv * Math.PI) * 60;
  if (!(u > 2.6)) s += brushCup(x, y, 0.9, {});
  if (u > 2.6) s += R(SKX + 104, SKY - 296, 102, 112, "#d8b483", 2, 4) + circle(SKX + 190, SKY - 240, 5, "#e9dcc0", false, 1.6);
  s += op(ease((u - 0.6) / 0.4), line(BRX + 30, BRY + 30, TX0, RIM, ORANGE, 3, ' stroke-dasharray="10 8"')) + tag("بعيد عن التواليت", 380, 560, (u - 0.6) / 0.4, ORANGE, 22);
  s += check(SKX + 155, SKY - 360, (u - 2.8) / 0.4) + tag("مكان مقفول", SKX + 155, SKY - 140, (u - 2.0) / 0.4, OLIVE, 20);
  return s;
});
// 20: «والموضوع ده مش هزار… في سنة ٢٠٠٣ في هونج كونج، فيروس سارس انتشر في مجمع سكني اسمه أموي جاردنز.»
shot(20, camMove([300, 500, 1.0], [400, 480, 1.25]), function (u, d, t) {
  var s = hkMap(t, (u - 1.2) / 0.4);
  s += numBox("٢٠٠٣", 160, 300, (u - 0.8) / 0.4, 40);
  s += pbub(420, 300, (u - 3.0) / 0.4, virus(0, 0, 26, t, VIR)) + tag("سارس", 520, 260, (u - 3.2) / 0.4, ORANGE, 24);
  s += tag("أموي جاردنز", 420, 520, (u - 4.6) / 0.4, OLIVE, 26);
  return s;
});
// 21: «وكان من أهم الأسباب مواسير صرف ناشفة في الحمامات، خلّت رذاذ المجاري يطلع جوه الشقق.»
shot(21, camMove([340, 620, 1.05], [330, 560, 1.0]), function (u, d, t) {
  var dry = ease((u - 0.6) / 1.0), s = tower(t, { dry: dry, gas: ease((u - 2.4) / 1.0), flowP: 1 });
  s += inset(220, 300, 150, G(-400 * 1.6, -(TWB - 4 * FLH) * 1.6 + 30, 1.6, tower(t, { dry: dry, gas: ease((u - 2.4) / 1.0), flowP: 1 })), ease((u - 1.2) / 0.5));
  s += tag("ناشفة", 220, 480, (u - 1.6) / 0.4, ORANGE, 24) + tag("رذاذ المجاري", 470, 200, (u - 3.0) / 0.4, OLIVE, 24);
  return s;
});
// 22: «وأكتر من تلتمية شخص اتعدوا في المجمع ده لوحده.»
shot(22, camMove([320, 560, 0.9], [320, 540, 0.95]), function (u, d, t) {
  var s = tower(t, { dry: 1, gas: 0.6, lit: ease((u - 0.2) / 2.0) * 1.6 });
  s += G(320, 250, 1, card(-150, -60, 300, 120, "#f8f2e4") + T("+" + ar(counter(u, 0.2, 2.2, 0, 300)), 0, 22, 56, ORANGE, 900));
  s += T("مصاب", 320, 350, 28, INK, 900);
  return s;
});
// 23: «ولو وصلت لحد هنا متنساش تدوس لايك وتابعنا»: كارت الصفحة، ولايك، والإيد بتدوس «متابعة»
shot(23, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var tap = 2.0, pr = u > tap, s = paper() + pageCard(t, pr, pop((u - 0.1) / 0.4));
  var hp = ease((u - (tap - 0.8)) / 0.7) - ease((u - (tap + 0.3)) / 0.6), hx = lerp(600, 470, hp), hy = lerp(900, 670, hp) + (u > tap - 0.1 && u < tap + 0.1 ? 8 : 0);
  if (hp > 0.01) s += G(hx, hy, 1.1, shape("M0 0 L-8 -60 C-10 -76 8 -78 10 -62 L14 -20 L18 -30 C22 -44 38 -40 36 -26 L40 -30 C46 -42 60 -36 58 -22 L62 -24 C68 -34 82 -28 80 -14 L74 40 C70 60 54 70 34 70 L12 70 C0 60 -6 40 0 0 Z", SKINB, false, 2.4), -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap) / 0.4), 6, 170);
  s += likeIcon(130, 890, (u - 1.0) / 0.35, t);
  for (var i = 0; i < 3; i++) { var q = wrap(t * 0.7 + i / 3, 0, 1); s += op(ease((u - 1.1) / 0.3) * (1 - q), heart(130 + (i - 1) * 40, 830 - q * 120, 0.5, "#e0424b")); }
  return s;
});
