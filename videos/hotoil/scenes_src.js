// زيت سخن وقع على الإيد: مشهد لكل سطر (0 لـ23)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص (320, 522).
// رسومات مشتركة: المطبخ من الجنب kitchen() (البوتجاز والطاسة والحوض والحنفية) وزيزو (person «zizo»)،
// وقطاع جلد ضهر الإيد skinSec() (البشرة، الأدمة، الدهون، الأوعية، الأعصاب)، وضهر الإيد من فوق handTop().
var FY = 930, MS = 2.6, CT = FY - 240;
var WALLC = "#efe3c8", TILE = "#e2ebe8", TILEL = "#c7d2cf", CAB = "#c49a68", CABD = "#a67e50", STEELC = "#c3c7c9", OIL = "#e3a72f", OILD = "#b97f17", WATER = "#8fc3dc", WATERL = "#d3eaf3";
var BURN = "#d6564a", BURNL = "#ee9c88", EPI = "#f3cfb4", DER = "#e9b0a0", FATC = "#f4dc93", MUSC2 = "#c65a4e", NERV = "#e8c440", ARTC2 = "#c0392b", VEIN2 = "#4f6fa8", BLIS = "#f6efc6", ICE = "#d6edf5", MINT = "#dff2ea", COFFEE = "#5a3a22", BUTTER = "#f3d36b", GERM = "#7a9a3a", FILM = "#e8f3f7";
var SKH = "#f2c7a6", SKHD = "#dca482";
function clipC(cx, cy, r, inner) { var id = "cc" + (++CLIPN); return '<clipPath id="' + id + '"><circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(Math.max(0.1, r)) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function clipR(x, y, w, h, inner) { var id = "cr" + (++CLIPN); return '<clipPath id="' + id + '"><rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function partPts(P, p) { p = clamp(p); if (p <= 0) return [P[0], P[0]]; var Lq = [0], i; for (i = 1; i < P.length; i++) Lq.push(Lq[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); var tg = p * Lq[Lq.length - 1], out = [P[0]]; for (i = 1; i < P.length; i++) { if (Lq[i] < tg) out.push(P[i]); else { out.push(along(P, p)); break; } } return out; }
function hand(x, y, s, rot) { return G(x, y, s, shape("M0 0 L-8 -60 C-10 -76 8 -78 10 -62 L14 -20 L18 -30 C22 -44 38 -40 36 -26 L40 -30 C46 -42 60 -36 58 -22 L62 -24 C68 -34 82 -28 80 -14 L74 40 C70 60 54 70 34 70 L12 70 C0 60 -6 40 0 0 Z", SKINB, false, 2.4), rot); }
function germ(x, y, r, t, col, k) { k = pop(k); if (k <= 0) return ""; var g = ""; for (var i = 0; i < 8; i++) { var a = i / 8 * 6.283 + t * 0.8; g += line(Math.cos(a) * r, Math.sin(a) * r, Math.cos(a) * r * 1.45, Math.sin(a) * r * 1.45, INK, 2) + circle(Math.cos(a) * r * 1.5, Math.sin(a) * r * 1.5, r * 0.14, col, false, 1.2); } return G(x, y + Math.sin(t * 3 + x) * 4, k, g + circle(0, 0, r, col, false, 2.2) + circle(-r * 0.3, -r * 0.2, r * 0.18, "#fff", false, 0) + circle(r * 0.3, r * 0.25, r * 0.12, INK, false, 0)); }
function callT(px, py, tx, ty, text, col, k, sz) { k = clamp(k); if (k <= 0) return ""; var e = [lerp(px, tx, ease(k * 1.5)), lerp(py, ty, ease(k * 1.5))]; return circle(px, py, 5, col, false, 1.6) + line(px, py, e[0], e[1], INK, 2) + tag(text, tx, ty, (k - 0.3) / 0.5, col, sz || 24); }
function rotP(p, a) { a = a * Math.PI / 180; return [p[0] * Math.cos(a) - p[1] * Math.sin(a), p[0] * Math.sin(a) + p[1] * Math.cos(a)]; }
function clampR(v, a, b) { return Math.max(a, Math.min(b, v)); }
function reach(P, Tp) {
  var J = joints(P), S = J.S, dx = Tp[0] - S[0], dy = Tp[1] - S[1], d = Math.min(Math.hypot(dx, dy), LEN.ua + LEN.fa - 0.6), a0 = Math.atan2(dy, dx) * 180 / Math.PI;
  var al = Math.acos(clampR((LEN.ua * LEN.ua + d * d - LEN.fa * LEN.fa) / (2 * LEN.ua * d), -1, 1)) * 180 / Math.PI, ua = a0 + al, E1 = add(S, ua, LEN.ua), fa = Math.atan2(Tp[1] - E1[1], Tp[0] - E1[0]) * 180 / Math.PI;
  var o = {}; for (var k in P) o[k] = P[k]; o.ua1 = ua; o.fa1 = fa; return o;
}
// زيزو: الإيد القريبة توصل لنقطة في العالم (wx, wy)
function zReach(x, y, P, flip, wx, wy, k) { var Q = reach(P, [(wx - x) / MS * (flip ? -1 : 1), (wy - y) / MS]); return lerpPose(P, Q, k == null ? 1 : k); }
function zizoAt(x, y, P, o) { o = o || {}; o.who = "zizo"; return person(x, y, MS, P, o); }
function wallClock(x, y, r, t, sp) { var s = circle(x, y, r, "#f8f2e4", false, 3); for (var i = 0; i < 12; i++) { var b = i / 12 * 6.283; s += line(x + Math.cos(b) * r * 0.8, y + Math.sin(b) * r * 0.8, x + Math.cos(b) * r * 0.92, y + Math.sin(b) * r * 0.92, INK, 3); } var a1 = t * sp - 1.57, a2 = t * sp / 12 - 1.57; return s + line(x, y, x + Math.cos(a2) * r * 0.5, y + Math.sin(a2) * r * 0.5, INK, 6) + line(x, y, x + Math.cos(a1) * r * 0.78, y + Math.sin(a1) * r * 0.78, ORANGE, 4) + circle(x, y, 7, INK, false, 0); }
function steam(x, y, t, k, n, h, col) { if (k <= 0) return ""; var s = ""; n = n || 3; h = h || 80; for (var i = 0; i < n; i++) { var p = (t * 0.7 + i / n) % 1, xx = x + (i - (n - 1) / 2) * 18; s += op(k * Math.sin(p * 3.14) * 0.9, '<path d="M' + f(xx) + ' ' + f(y - p * h) + ' q10 -12 0 -24 t0 -24" stroke="' + (col || "#9a9384") + '" stroke-width="3.4" fill="none" stroke-linecap="round"/>'); } return s; }
function odrop(x, y, s) { return G(x, y, s || 1, shape("M0 -14 C6 -5 9 0 9 5 A9 9 0 0 1 -9 5 C-9 0 -6 -5 0 -14 Z", OIL, false, 1.6) + circle(-3, 3, 2, "#fff6d8", false, 0)); }
function wdrop(x, y, s) { return G(x, y, s || 1, shape("M0 -14 C6 -5 9 0 9 5 A9 9 0 0 1 -9 5 C-9 0 -6 -5 0 -14 Z", WATER, false, 1.6) + circle(-3, 3, 2, "#fff", false, 0)); }
function snow(x, y, s, col) { var g = ""; for (var i = 0; i < 3; i++) { var a = i * 60; g += '<path d="M0 -12 L0 12 M-4 -8 L0 -4 L4 -8 M-4 8 L0 4 L4 8" stroke="' + (col || BLUE) + '" stroke-width="2.4" fill="none" stroke-linecap="round" transform="rotate(' + a + ')"/>'; } return G(x, y, s || 1, g); }

// ══════════════ المطبخ من الجنب ══════════════
// o: tap (0..1 الحنفية مفتوحة)، fire (النار)، noPan، pan: {rot, oil}
var PANX = 570, PANY = CT - 12, SINKX = 150;
function faucet(x, y, on, t, s) {
  s = s || 1; var g = R(32, -18, 24, 18, STEELC, 2.2, 3) + '<path d="M44 -18 L44 -120 C44 -150 0 -150 0 -124 L0 -110" stroke="' + INK + '" stroke-width="17" fill="none" stroke-linecap="round"/><path d="M44 -18 L44 -120 C44 -150 0 -150 0 -124 L0 -110" stroke="' + STEELC + '" stroke-width="11" fill="none" stroke-linecap="round"/>';
  g += R(52, -78, 24, 10, STEELC, 2, 4) + R(70, -84, 10, 22, STEELC, 2, 4);
  if (on > 0) { var w = 14 * on; g += '<path d="M' + f(-w / 2) + ' -108 L' + f(w / 2) + ' -108 L' + f(w / 2 + 2) + ' 6 L' + f(-w / 2 - 2) + ' 6 Z" fill="' + WATER + '" stroke="' + INK + '" stroke-width="1.6" opacity=".9"/>'; for (var i = 0; i < 3; i++) { var p = (t * 1.8 + i / 3) % 1; g += line(-2, -104 + p * 100, -2, -92 + p * 100, "#fff", 2.4); } }
  return G(x, y, s, g);
}
function pan(x, y, rot, oil, t, s) {
  s = s || 1; var g = '<path d="M-84 -38 L84 -38 L70 0 L-70 0 Z" fill="#3b3f42" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>';
  g += R(84, -34, 110, 12, "#2a2622", 2, 6);
  if (oil > 0) { g += '<path d="M-80 -30 L80 -30 L76 -20 L-76 -20 Z" fill="' + OIL + '" stroke="' + INK + '" stroke-width="1.4"/>'; for (var i = 0; i < 5; i++) { var p = (t * 2.2 + i * 0.37) % 1; g += op(oil * (1 - p), circle(-60 + i * 30, -30 - p * 10, 3 + p * 3, "#fff6d8", false, 1)); } }
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ') rotate(' + f(rot || 0) + ' -70 0)">' + g + '</g>';
}
function panRim(x, y, rot) { var q = rotP([-84 + 70, -34], rot); return [x + (-70 + q[0]) * 0.85, y + q[1] * 0.85]; }
function flames(x, y, t, k) { if (k <= 0) return ""; var g = ""; for (var i = 0; i < 6; i++) { var h = 16 + 8 * Math.sin(t * 13 + i * 2); g += '<path d="M' + f(x - 50 + i * 20) + ' ' + f(y) + ' q-6 ' + f(-h * 0.6) + ' 0 ' + f(-h) + ' q6 ' + f(h * 0.4) + ' 0 ' + f(h) + ' Z" fill="' + (i % 2 ? "#6f9bd1" : ORANGE) + '" stroke="' + INK + '" stroke-width="1"/>'; } return op(k, g); }
function kitchen(t, o) {
  o = o || {}; var s = paper() + R(-600, -600, 1840, 600 + FY, WALLC, 0) + '<rect x="-600" y="-600" width="1840" height="' + (600 + FY) + '" fill="url(#hatch)" opacity=".14"/>';
  s += R(-600, CT - 250, 1840, 250, TILE, 0);
  for (var x = -600; x < 1240; x += 50) s += line(x, CT - 250, x, CT, TILEL, 1.4);
  for (var y = CT - 250; y < CT; y += 50) s += line(-600, y, 1240, y, TILEL, 1.4);
  s += R(-600, 40, 1840, 170, CAB, 2.6, 0); for (var cx = -590; cx < 1240; cx += 170) s += R(cx, 50, 156, 150, CABD, 2, 6) + '<rect x="' + cx + '" y="50" width="156" height="150" rx="6" fill="url(#hatch)" opacity=".25"/>' + circle(cx + 140, 186, 5, "#e9dcc0", false, 1.4);
  s += R(-600, FY, 1840, 800, "#cdb48c", 0) + '<rect x="-600" y="' + FY + '" width="1840" height="800" fill="url(#hatch)" opacity=".45"/>' + line(-600, FY, 1240, FY, INK, 3);
  s += R(-600, CT + 18, 1840, FY - CT - 18, CAB, 2.6, 0); for (var dx = -590; dx < 1240; dx += 170) if (dx < 440 || dx > 700) s += R(dx, CT + 36, 156, FY - CT - 52, CABD, 2, 6) + circle(dx + 140, CT + 60, 5, "#e9dcc0", false, 1.4);
  // البوتجاز
  s += R(450, CT + 18, 240, FY - CT - 18, STEELC, 2.6, 4) + R(476, CT + 70, 188, 120, "#3a3f42", 2.4, 8) + R(490, CT + 82, 160, 18, "#566066", 0, 4);
  for (var k = 0; k < 4; k++) s += circle(486 + k * 56, CT + 42, 9, "#2a2622", false, 1.6);
  // الرخامة والحوض
  s += R(-600, CT, 1840, 20, "#ebe6dc", 2.6, 4);
  s += R(SINKX - 100, CT - 2, 220, 10, "#9aa3a6", 2, 3) + R(SINKX - 90, CT + 20, 200, 70, "#b9c0c2", 2.4, 10) + '<rect x="' + (SINKX - 90) + '" y="' + (CT + 20) + '" width="200" height="70" rx="10" fill="url(#hatch)" opacity=".3"/>';
  s += faucet(SINKX, CT, o.tap || 0, t);
  s += R(470, CT - 8, 200, 10, "#4a4f52", 2, 3) + flames(PANX, CT - 8, t, o.fire == null ? 1 : o.fire);
  if (!o.noPan) { var pr = o.pan || {}; s += pan(PANX - 50, PANY, pr.rot || 0, pr.oil == null ? 1 : pr.oil, t, 0.85); }
  return s;
}

// ══════════════ قطاع جلد ضهر الإيد ══════════════
// o: oil (طبقة زيت 0..1)، heat (عمق الحرارة 0..1)، hk (شدتها)، harr (أسهم نازلة)، water (مية فوق)، pull (أسهم طالعة)، ice، cold، paste (0..3 معجون/بن/زبدة)،
//    trap (أسهم بترتد)، germs، blis (فقاعة 0..1)، film، deep (حرق عميق 0..1)، pain (إشارات وجع)، dead (الأعصاب ماتت)
var SY = 430, EB = 476, DB = 680, FB = 840, MB = 990, SX0 = -300, SX1 = 940;
var BL0 = 230, BL1 = 430;
function surf(x, o) { var y = SY + 5 * Math.sin(x / 38); if (o && o.blis > 0 && x > BL0 && x < BL1) y -= 70 * o.blis * Math.sin(Math.PI * (x - BL0) / (BL1 - BL0)); return y; }
function surfPath(o, dy) { var d = ""; for (var x = SX0; x <= SX1; x += 10) d += (x === SX0 ? "M" : "L") + f(x) + " " + f(surf(x, o) + (dy || 0)); return d; }
function epiBot(x, o) { return surf(x, o) + (EB - SY); }
function skinSec(o, t) {
  o = o || {}; var s = "";
  // الطبقات من تحت لفوق
  s += R(SX0, FB, SX1 - SX0, MB - FB + 200, MUSC2, 2.4, 0); for (var y = FB + 18; y < MB + 200; y += 22) s += '<path d="M' + SX0 + ' ' + y + ' C100 ' + (y - 8) + ' 400 ' + (y + 8) + ' ' + SX1 + ' ' + y + '" stroke="#a8443a" stroke-width="2" fill="none"/>';
  s += R(SX0, DB, SX1 - SX0, FB - DB, FATC, 2.4, 0); for (var i = 0; i < 40; i++) { var fx = SX0 + 20 + (i % 20) * 62 + (Math.floor(i / 20) % 2) * 31, fy = DB + 44 + Math.floor(i / 20) * 72; s += E(fx, fy, 28, 26, "#f8e6ad", 1.4); }
  // الأدمة (من تحت البشرة لحد الدهون)
  var dTop = ""; for (var x = SX0; x <= SX1; x += 10) dTop += (x === SX0 ? "M" : "L") + f(x) + " " + f(o.blis > 0 && x > BL0 && x < BL1 ? EB + 5 * Math.sin(x / 38) : epiBot(x, o));
  s += '<path d="' + dTop + ' L' + SX1 + ' ' + DB + ' L' + SX0 + ' ' + DB + ' Z" fill="' + DER + '" stroke="' + INK + '" stroke-width="2.2"/>' + '<path d="' + dTop + ' L' + SX1 + ' ' + DB + ' L' + SX0 + ' ' + DB + ' Z" fill="url(#hatch)" opacity=".22"/>';
  // الأوعية: شرايين وأوردة تحت، وعروق صغيرة طالعة
  var cw = 1 - 0.55 * (o.cold || 0), vc = o.cold > 0 ? "#8a6aa8" : ARTC2;
  s += tube([[SX0, 642], [100, 636], [400, 646], [SX1, 640]], 10 * cw + 2, vc) + tube([[SX0, 664], [100, 660], [400, 668], [SX1, 662]], 9 * cw + 2, VEIN2);
  [40, 170, 300, 520, 640, 760].forEach(function (lx, j) { s += op(1 - 0.7 * (o.deep || 0), tube([[lx - 18, 640], [lx - 20, 560], [lx - 8, EB + 22], [lx + 8, EB + 22], [lx + 20, 560], [lx + 18, 662]], 5 * cw + 1, j % 2 ? vc : vc)); });
  if (o.flow) s += op(o.flow, flow([[SX0, 642], [100, 636], [400, 646], [SX1, 640]], t, 12, "#e86a5a", 0.12, 4, 1, ARTC2));
  // بصيلة شعر وغدة عرق
  s += '<path d="M120 ' + (SY + 4) + ' L70 640" stroke="' + INK + '" stroke-width="16" stroke-linecap="round"/><path d="M120 ' + (SY + 4) + ' L70 640" stroke="#e7c0a4" stroke-width="11" stroke-linecap="round"/>' + E(68, 648, 16, 18, "#d99a7a", 1.8) + line(70, 640, 150, SY - 90, "#3a2a20", 3);
  var gl = "M560 " + (SY + 4); for (var gy = SY + 30; gy < 700; gy += 26) gl += " L" + (560 + ((gy / 26) % 2 ? 10 : -10)) + " " + gy; s += '<path d="' + gl + '" stroke="#7aa6b8" stroke-width="4" fill="none"/>' + E(560, 716, 26, 16, "#a9cbd6", 1.6);
  // الأعصاب
  var NV = [[330, 900], [330, 760], [326, 640], [320, 560]], nc = o.dead > 0 ? "#9a948a" : NERV;
  s += tube(NV, 7, nc) + tube([[320, 560], [290, 520], [280, EB + 12]], 4, nc) + tube([[320, 560], [324, 520], [330, EB + 10]], 4, nc) + tube([[320, 560], [356, 524], [372, EB + 14]], 4, nc);
  s += tube([[-100, 900], [-100, 700], [-90, 580], [-110, EB + 14]], 5, nc);
  if (o.pain > 0) { s += op(o.pain, flow([[330, EB + 12], [324, 520], [320, 560], [326, 640], [330, 760], [330, 900]], t, 5, ORANGE, 0.9, 6, 1)); s += op(o.pain, flow([[-110, EB + 14], [-90, 580], [-100, 700], [-100, 900]], t + 0.3, 4, ORANGE, 0.9, 5, 1)); }
  // الفقاعة: سايل تحت البشرة
  if (o.blis > 0) { var bd = "M" + BL0 + " " + f(EB + 5 * Math.sin(BL0 / 38)); for (var bx = BL0; bx <= BL1; bx += 8) bd += " L" + f(bx) + " " + f(epiBot(bx, o)); bd += " L" + BL1 + " " + f(EB + 5 * Math.sin(BL1 / 38)); for (var bx2 = BL1; bx2 >= BL0; bx2 -= 8) bd += " L" + f(bx2) + " " + f(EB + 5 * Math.sin(bx2 / 38)); s += '<path d="' + bd + ' Z" fill="' + BLIS + '" stroke="' + INK + '" stroke-width="1.6"/>'; for (var q = 0; q < 4; q++) { var p = (t * 0.4 + q / 4) % 1; s += op(o.blis * Math.sin(p * 3.14), circle(BL0 + 40 + q * 40, EB - 10 - 30 * o.blis * Math.sin(p * 3.14), 4, "#fff", false, 1)); } }
  // البشرة
  var ep = surfPath(o), eb = ""; for (var x2 = SX1; x2 >= SX0; x2 -= 10) eb += " L" + f(x2) + " " + f(epiBot(x2, o));
  s += '<path d="' + ep + eb + ' Z" fill="' + EPI + '" stroke="' + INK + '" stroke-width="2.6"/>' + '<path d="' + ep + eb + ' Z" fill="url(#hatch)" opacity=".18"/>';
  for (var cx2 = SX0 + 10; cx2 < SX1; cx2 += 34) s += line(cx2, surf(cx2, o) + 10, cx2, epiBot(cx2, o) - 4, "#d9b094", 1.2);
  // حرق عميق: الجلد أبيض وبني
  if (o.deep > 0) { s += op(o.deep * 0.85, '<path d="' + ep + ' L' + SX1 + ' ' + DB + ' L' + SX0 + ' ' + DB + ' Z" fill="#efe8dc"/>'); for (var d = 0; d < 14; d++) s += op(o.deep, E(-200 + d * 80 + hash(d) * 30, SY + 30 + hash(d + 9) * 150, 14 + hash(d + 3) * 16, 8 + hash(d + 5) * 8, "#8a5a3a", 0)); s += op(o.deep, '<path d="' + ep + ' L' + SX1 + ' ' + DB + ' L' + SX0 + ' ' + DB + ' Z" fill="url(#hatch)" opacity=".3"/>'); }
  // الحرارة
  if (o.heat > 0 && o.hk !== 0) { var hk = o.hk == null ? 1 : o.hk, dep = SY - 6 + o.heat * (FB - SY + 40), g = ""; for (var b = 0; b < 8; b++) { var y0 = SY - 10 + (dep - SY + 10) * b / 8; g += R(SX0, y0, SX1 - SX0, (dep - SY + 10) / 8 + 1, ORANGE, 0, 0).replace("/>", ' opacity="' + f(hk * 0.42 * (1 - b / 9)) + '"/>'); } s += clipR(SX0, SY - 20, SX1 - SX0, MB, g + '<rect x="' + SX0 + '" y="' + f(dep - 6) + '" width="' + (SX1 - SX0) + '" height="12" fill="url(#glowO)" opacity="' + f(hk * 0.6) + '"/>'); }
  if (o.harr > 0) for (var a = 0; a < 5; a++) { var p2 = (t * 0.5 + a / 5) % 1, ax = 0 + a * 130, ay = SY - 20 + p2 * (o.heat || 0.5) * 360; s += op(o.harr * Math.sin(p2 * 3.14), '<path d="M' + ax + ' ' + f(ay) + ' q10 14 0 28 t0 28" stroke="' + ORANGE + '" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M' + (ax - 9) + ' ' + f(ay + 48) + ' L' + ax + ' ' + f(ay + 62) + ' L' + (ax + 9) + ' ' + f(ay + 48) + '" stroke="' + ORANGE + '" stroke-width="5" fill="none" stroke-linecap="round"/>'); }
  if (o.pull > 0) for (var a2 = 0; a2 < 5; a2++) { var p3 = (t * 0.6 + a2 / 5) % 1, ax2 = 30 + a2 * 130, ay2 = SY + 260 - p3 * 330; s += op(o.pull * Math.sin(p3 * 3.14), '<path d="M' + ax2 + ' ' + f(ay2) + ' q10 -14 0 -28 t0 -28" stroke="' + ORANGE + '" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M' + (ax2 - 9) + ' ' + f(ay2 - 48) + ' L' + ax2 + ' ' + f(ay2 - 62) + ' L' + (ax2 + 9) + ' ' + f(ay2 - 48) + '" stroke="' + ORANGE + '" stroke-width="5" fill="none" stroke-linecap="round"/>'); }
  // فوق الجلد
  if (o.oil > 0) { var top = ""; for (var x3 = SX0; x3 <= SX1; x3 += 10) top += (x3 === SX0 ? "M" : "L") + f(x3) + " " + f(surf(x3) - 34 * o.oil - 4 * Math.sin(x3 / 25 + t * 3)); var bot = ""; for (var x4 = SX1; x4 >= SX0; x4 -= 10) bot += " L" + f(x4) + " " + f(surf(x4) - 1); s += '<path d="' + top + bot + ' Z" fill="' + OIL + '" stroke="' + INK + '" stroke-width="2" opacity=".95"/>'; for (var bb = 0; bb < 8; bb++) { var p4 = (t * 1.6 + bb * 0.29) % 1; s += op(o.oil * (1 - p4), circle(-60 + bb * 95, SY - 10 - p4 * 40 * o.oil, 4 + p4 * 4, "#fff6d8", false, 1.2)); } s += steam(100, SY - 60, t, o.oil * 0.8, 3, 90) + steam(460, SY - 60, t + 0.5, o.oil * 0.8, 3, 90); }
  if (o.water > 0) { var wt = ""; for (var x5 = SX0; x5 <= SX1; x5 += 10) wt += (x5 === SX0 ? "M" : "L") + f(x5) + " " + f(surf(x5) - 44 * o.water - 5 * Math.sin(x5 / 30 - t * 5)); var wb = ""; for (var x6 = SX1; x6 >= SX0; x6 -= 10) wb += " L" + f(x6) + " " + f(surf(x6, o) - 1); s += op(0.92, '<path d="' + wt + wb + ' Z" fill="' + WATER + '" stroke="' + INK + '" stroke-width="2"/>'); for (var wl = 0; wl < 6; wl++) { var p5 = (t * 0.8 + wl / 6) % 1, lx2 = SX0 + p5 * (SX1 - SX0); s += line(lx2, SY - 24 * o.water, lx2 + 50, SY - 24 * o.water, "#fff", 3); } }
  if (o.ice > 0) { var ik = pop(o.ice); s += G(330, SY - 4, ik, R(-100, -140, 200, 140, ICE, 3, 16) + '<path d="M-80 -120 L-40 -120 M-84 -100 L-70 -100" stroke="#fff" stroke-width="6" stroke-linecap="round"/>' + '<rect x="-100" y="-140" width="200" height="140" rx="16" fill="url(#hatch)" opacity=".15"/>'); s += op(o.cold || 0, R(SX0, SY, SX1 - SX0, 260, "#7fb4d6", 0).replace("/>", ' opacity=".28"/>')); for (var sn = 0; sn < 6; sn++) { var p6 = (t * 0.3 + sn / 6) % 1; s += op((o.cold || 0) * Math.sin(p6 * 3.14), snow(80 + sn * 90, SY + 40 + p6 * 120, 1.1)); } }
  if (o.paste > 0) {
    var PZ = [[SX0, 130, MINT, "#fff"], [130, 420, "#7a5232", COFFEE], [420, SX1, BUTTER, "#fff2b8"]];
    PZ.forEach(function (z, j) { var k = ease((o.paste - j) / 0.7); if (k <= 0) return; var pt = ""; for (var x7 = z[0]; x7 <= z[1]; x7 += 10) pt += (x7 === z[0] ? "M" : "L") + f(x7) + " " + f(surf(x7) - 36 * k - 6 * Math.sin(x7 / 17)); var pb = ""; for (var x8 = z[1]; x8 >= z[0]; x8 -= 10) pb += " L" + f(x8) + " " + f(surf(x8) - 1); s += '<path d="' + pt + pb + ' Z" fill="' + z[2] + '" stroke="' + INK + '" stroke-width="2.2"/>'; if (j === 1) for (var c = 0; c < 18; c++) s += op(k, circle(z[0] + 10 + c * 16, SY - 10 - hash(c) * 20 * k, 3, z[3], false, 0)); else s += op(k, '<path d="M' + (z[0] + 30) + ' ' + (SY - 24) + ' q40 -10 80 0" stroke="' + z[3] + '" stroke-width="4" fill="none" stroke-linecap="round"/>'); });
  }
  if (o.trap > 0) for (var tb = 0; tb < 5; tb++) { var p7 = (t * 0.7 + tb / 5) % 1, tx = 20 + tb * 130, ty = p7 < 0.5 ? lerp(SY + 200, SY + 6, p7 * 2) : lerp(SY + 6, SY + 200, (p7 - 0.5) * 2); s += op(o.trap, circle(tx + (p7 < 0.5 ? 0 : 20), ty, 9, ORANGE, false, 1.6)); }
  if (o.germs > 0) for (var gm = 0; gm < 5; gm++) s += germ(-40 + gm * 150, SY - 70 - hash(gm) * 30, 13, t + gm, GERM, (o.germs - gm * 0.15) / 0.3);
  if (o.film > 0) { var fy = SY - 14 - 8 * (1 - o.film); s += op(o.film, '<path d="' + surfPath(null, -14) + '" stroke="' + INK + '" stroke-width="5" fill="none"/><path d="' + surfPath(null, -14) + '" stroke="' + FILM + '" stroke-width="3" fill="none"/>'); for (var sh = 0; sh < 5; sh++) s += op(o.film * 0.8, line(-100 + sh * 180, fy - 2, -60 + sh * 180, fy - 2, "#fff", 3)); }
  return s;
}
// أيقونة صغيرة: الإيد ومكان القطع
function locator(x, y, k) { k = pop(k); if (k <= 0) return ""; return G(x, y, k, card(-70, -80, 140, 160) + handTop(0, 60, 0.34, { burn: 1, sleeve: 0 }, 0) + '<path d="M-56 -28 L56 -28" stroke="' + ORANGE + '" stroke-width="4" stroke-dasharray="8 5"/>'); }

// ══════════════ ضهر الإيد الشمال من فوق (الصوابع لفوق، الرسغ عند 0,0) ══════════════
// o: burn (0..1)، big (حرق أكبر)، swell، ring (1 موجود)، ringOff (0..1)، watch، watchOff، film، blis، water (مية من فوق)، palm (كف للمقارنة)، sleeve
function handTop(x, y, s, o, t) {
  o = o || {}; var sw = 1 + 0.1 * (o.swell || 0), g = "";
  // الدراع والكم
  g += R(-58, -10, 116, 420, SKH, 2.6, 30) + '<path d="M-58 120 L58 120" stroke="' + SKHD + '" stroke-width="2" opacity=".4"/>';
  if (o.sleeve !== 0) g += R(-74, 200, 148, 260, SHIRT, 2.6, 10) + '<rect x="-74" y="200" width="148" height="260" rx="10" fill="url(#hatch)" opacity=".3"/>' + R(-74, 200, 148, 26, "#44698c", 2.4, 6);
  var F = [[-64, -186, -78, -300, 30], [-22, -204, -26, -350, 33], [22, -204, 26, -362, 33], [62, -190, 76, -330, 31]], hf = "";
  // الصوابع
  F.forEach(function (q, i) { var w = q[4] * sw; hf += tube([[q[0], q[1] + 30], [lerp(q[0], q[2], 0.5), lerp(q[1], q[3], 0.5)], [q[2], q[3]]], w, SKH) + G(q[2], q[3] + 14, 1, R(-9, -14, 18, 20, "#f6dccb", 1.4, 7), Math.atan2(q[3] - q[1], q[2] - q[0]) * 180 / Math.PI + 90) + line(lerp(q[0], q[2], 0.62) - 8, lerp(q[1], q[3], 0.62), lerp(q[0], q[2], 0.62) + 8, lerp(q[1], q[3], 0.62), SKHD, 1.6) + line(lerp(q[0], q[2], 0.3) - 9, lerp(q[1], q[3], 0.3), lerp(q[0], q[2], 0.3) + 9, lerp(q[1], q[3], 0.3), SKHD, 1.6); });
  // الإبهام (ضهر الإيد الشمال: الإبهام يمين)
  hf += tube([[76, -60], [124, -110], [150, -170]], 36 * sw, SKH) + G(150, -160, 1, R(-9, -14, 18, 20, "#f6dccb", 1.4, 7), 30);
  // الكف
  hf += '<path d="M-86 -190 C-92 -120 -80 -40 -54 0 L54 0 C78 -40 96 -90 92 -190 C60 -214 -50 -214 -86 -190 Z" fill="' + SKH + '"/><path d="M-86 -190 C-92 -120 -80 -40 -54 0 M54 0 C78 -40 96 -90 92 -190" fill="none" stroke="' + INK + '" stroke-width="2.6"/>';
  for (var k = 0; k < 4; k++) hf += '<path d="M' + (-52 + k * 36) + ' -170 q4 60 8 120" stroke="' + SKHD + '" stroke-width="2" fill="none" opacity=".5"/>';
  g += '<g transform="scale(' + f(sw) + ' 1)">' + hf + '</g>';
  // الحرق
  if (o.burn > 0) { var bs = 1 + 0.6 * (o.big || 0); g += op(o.burn, G(0, -110, bs, shape("M-58 -20 C-60 -60 -10 -72 20 -60 C56 -50 66 -14 56 20 C46 54 6 62 -24 50 C-56 38 -56 10 -58 -20 Z", BURNL, false, 2) + shape("M-40 -14 C-40 -44 -6 -52 16 -44 C40 -36 46 -10 38 14 C30 38 4 42 -18 34 C-38 26 -40 6 -40 -14 Z", BURN, false, 0) + '<path d="M-20 -30 q14 -8 28 -2" stroke="#fff" stroke-width="4" fill="none" opacity=".6" stroke-linecap="round"/>')); }
  if (o.blis > 0) [[-14, -120, 16], [20, -96, 12], [-26, -88, 9]].forEach(function (b, i) { g += G(b[0], b[1], pop(o.blis * 2 - i * 0.4), E(0, 0, b[2], b[2] * 0.8, BLIS, 1.8) + circle(-b[2] * 0.3, -b[2] * 0.3, b[2] * 0.25, "#fff", false, 0)); });
  // الخاتم والساعة
  if (o.ring) { var ry = -246 - 140 * ease(o.ringOff || 0); g += op(1 - ease(((o.ringOff || 0) - 0.7) / 0.3), E(22 + 2 * (ry + 246) / -140, ry, 22, 8, "#e6b93a", 2.4) + E(22, ry - 2, 14, 4, "none", 1.4).replace("none\"", "none\" stroke-opacity=\".5\"")); }
  if (o.watch) { var wy = 40 + 200 * ease(o.watchOff || 0); g += op(1 - ease(((o.watchOff || 0) - 0.7) / 0.3), R(-62, wy - 22, 124, 44, "#5a3a2a", 2.4, 8) + circle(0, wy, 30, "#e8e4da", false, 2.6) + line(0, wy, 0, wy - 18, INK, 2.4) + line(0, wy, 12, wy, INK, 2.4)); }
  if (o.swell > 0) [[-120, -140, -150, -140], [130, -110, 160, -110], [0, -230, 0, -260]].forEach(function (a) { g += op(o.swell, arrow(a[0], a[1], a[2], a[3], ORANGE, 5, 1)); });
  // ورق التغليف بالطول
  if (o.film > 0) { var fl = ease(o.film), fh = 420 * fl; g += '<rect x="-110" y="-300" width="220" height="' + f(fh) + '" fill="' + FILM + '" opacity=".45" stroke="' + INK + '" stroke-width="2" stroke-dasharray="10 6"/>'; for (var sh = 0; sh < 4; sh++) if (-280 + sh * 100 < -300 + fh) g += line(-80 + sh * 20, -280 + sh * 100, -30 + sh * 20, -300 + sh * 100, "#fff", 4); }
  if (o.palm > 0) { var pk = pop(o.palm); g += G(0, -110, pk * 0.7, '<path d="M-60 -60 C-62 -20 -50 40 -30 60 L30 60 C50 40 62 -20 60 -60 C40 -76 -40 -76 -60 -60 Z" fill="' + OLIVE + '" fill-opacity=".18" stroke="' + OLIVE + '" stroke-width="5" stroke-dasharray="12 8"/>'); }
  if (o.water > 0) { var ww = 70 * o.water; g += '<path d="M' + f(-ww / 2) + ' -900 L' + f(ww / 2) + ' -900 L' + f(ww / 2 + 30) + ' -100 L' + f(-ww / 2 - 30) + ' -100 Z" fill="' + WATER + '" opacity=".6" stroke="' + INK + '" stroke-width="1.6"/>'; for (var i = 0; i < 5; i++) { var p = (t * 1.5 + i / 5) % 1; g += line(-20 + i * 10, -900 + p * 800, -20 + i * 10, -860 + p * 800, "#fff", 3); } for (var j = 0; j < 8; j++) { var pp = (t * 1.2 + j / 8) % 1, sx = (j % 2 ? 1 : -1) * (60 + pp * 70), sy = -130 + pp * 260; g += op(o.water * (1 - pp), wdrop(sx, sy, 0.8)); } }
  return G(x, y, s, g);
}

// ══════════════ المشاهد ══════════════
var ZX = 372, ZHY = FY - 90 * MS - 4, HANDP = [452, CT - 8];
POSE.COOK = { tr: -80, th1: 94, sh1: 90, th2: 84, sh2: 90, ua1: 60, fa1: 20, ua2: 70, fa2: 30, hd: 14 };
POSE.OUCH = { tr: -96, th1: 96, sh1: 90, th2: 84, sh2: 90, ua1: 140, fa1: -70, ua2: 80, fa2: 60, hd: -6 };
POSE.SINK = { tr: -76, th1: 94, sh1: 90, th2: 84, sh2: 90, ua1: 60, fa1: 20, ua2: 70, fa2: 40, hd: 18 };
function skinS(o, t) { return paper() + skinSec(o, t); }
var SKC = [320, 600];   // نص القطاع

// 0: «لو زيت سخن وقع على إيدك وإنت بتقلي… أول حاجة هتعملها إيه؟»
shot(0, camMove([380, 560, 1.0], [440, 620, 1.35]), function (u, d, t) {
  var tilt = 16 * ease((u - 0.5) / 0.4), hit = u > 1.05, P = zReach(ZX, ZHY, POSE.COOK, 0, HANDP[0], HANDP[1]);
  if (hit) P = lerpPose(P, POSE.OUCH, ease((u - 1.5) / 0.4));
  var s = kitchen(t, { pan: { rot: tilt, oil: 1 } }) + zizoAt(ZX, ZHY, P, { mouth: hit ? 1 : 0 });
  var rim = panRim(PANX - 50, PANY, tilt), sp = ease((u - 0.6) / 0.45);
  if (sp > 0 && u < 2.0) { var e = [lerp(rim[0], HANDP[0], sp), lerp(rim[1], HANDP[1], sp)]; s += op(1 - ease((u - 1.6) / 0.4), '<path d="M' + f(rim[0]) + ' ' + f(rim[1]) + ' Q' + f(rim[0] - 10) + ' ' + f(rim[1] + 20) + ' ' + f(e[0]) + ' ' + f(e[1]) + '" stroke="' + INK + '" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M' + f(rim[0]) + ' ' + f(rim[1]) + ' Q' + f(rim[0] - 10) + ' ' + f(rim[1] + 20) + ' ' + f(e[0]) + ' ' + f(e[1]) + '" stroke="' + OIL + '" stroke-width="7" fill="none" stroke-linecap="round"/>'); }
  if (hit) { var hw = jw(ZX, ZHY, MS, P, "W1"); s += steam(hw[0], hw[1] - 10, t, 1, 3, 70) + tag("آآه!", hw[0] - 30, hw[1] - 110, (u - 1.2) / 0.3, ORANGE, 26); for (var i = 0; i < 3; i++) s += odrop(hw[0] - 8 + i * 8, hw[1] + 10 + ((t * 60 + i * 9) % 30), 0.7); }
  s += qMark(560, 330, (u - 2.0) / 0.4, t, 0.8);
  return s;
});
// 1: معجون السنان على الحرق؟
shot(1, camMove([320, 560, 1.0], [320, 540, 1.08]), function (u, d, t) {
  var s = paper() + handTop(300, 840, 1.1, { burn: 1 }, t), sq = ease((u - 0.4) / 1.2);
  var tx = lerp(560, 360, ease(u / 0.6)), ty = 380;
  s += G(tx, ty, 1, R(-120, -22, 170, 44, "#f2f2f2", 2.4, 10) + R(-128, -22, 22, 44, "#4f7aa0", 2.4, 4) + R(50, -12, 26, 24, "#3d6fa8", 2.2, 4) + T("معجون", -30, 10, 22, BLUE, 900), -30);
  if (sq > 0) s += '<path d="M' + f(tx - 40) + ' ' + f(ty + 60) + ' C' + f(tx - 60) + ' ' + f(ty + 120) + ' 300 ' + f(560) + ' ' + f(300) + ' ' + f(lerp(ty + 80, 700, sq)) + '" stroke="' + INK + '" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M' + f(tx - 40) + ' ' + f(ty + 60) + ' C' + f(tx - 60) + ' ' + f(ty + 120) + ' 300 ' + f(560) + ' ' + f(300) + ' ' + f(lerp(ty + 80, 700, sq)) + '" stroke="' + MINT + '" stroke-width="11" fill="none" stroke-linecap="round"/>';
  s += qMark(160, 300, (u - 1.8) / 0.4, t, 0.9) + tag("هيبوّظ الدنيا؟", 330, 200, (u - 2.4) / 0.4, ORANGE, 26);
  return s;
});
// 2: الزيت في الطاسة بيوصل لـ١٨٠ درجة
shot(2, camMove([560, 600, 1.7], [560, 590, 1.9]), function (u, d, t) {
  var s = kitchen(t, { pan: { oil: 1 } }), v = counter(u, 0.3, 2.0, 25, 180);
  var tx = PANX + 30, ty = PANY - 30; s += line(tx, ty, tx + 36, ty - 130, INK, 5) + G(tx + 46, ty - 160, 1, circle(0, 0, 36, "#f8f2e4", false, 3) + '<path d="M0 0 L' + f(Math.cos(-2.4 + v / 180 * 2.2) * 26) + ' ' + f(Math.sin(-2.4 + v / 180 * 2.2) * 26) + '" stroke="' + ORANGE + '" stroke-width="4" stroke-linecap="round"/>' + circle(0, 0, 4, INK, false, 0));
  s += pbub(PANX - 60, 480, (u - 0.2) / 0.4, card(-90, -40, 180, 80) + T(ar(v) + "°", 0, 18, 46, ORANGE, 900));
  s += steam(PANX - 20, PANY - 40, t, 1, 4, 80);
  return s;
});
// 3: يعني تقريبًا ضعف حرارة المية وهي بتغلي
function therm(x, y, h, v, col, k) { var fill = h * clamp(v / 200) * k; return R(x - 18, y - h, 36, h, "#f8f2e4", 2.6, 18) + R(x - 9, y - fill, 18, fill, col, 0, 9) + circle(x, y + 12, 26, col, false, 2.6); }
shot(3, camMove([320, 560, 1.0], [320, 560, 1.04]), function (u, d, t) {
  var s = paper(), k1 = ease((u - 0.1) / 0.6), k2 = ease((u - 0.6) / 0.8);
  s += card(60, 230, 240, 560) + card(340, 230, 240, 560);
  s += therm(180, 620, 300, 100, BLUE, k1) + T(ar(Math.round(100 * k1)) + "°", 180, 290, 40, BLUE, 900) + T("مية بتغلي", 180, 730, 28, INK, 800);
  s += therm(460, 620, 300, 180, ORANGE, k2) + T(ar(Math.round(180 * k2)) + "°", 460, 290, 40, ORANGE, 900) + T("زيت", 460, 730, 28, INK, 800);
  for (var i = 0; i < 4; i++) { var p = (t * 1.2 + i / 4) % 1; s += op(k1 * (1 - p), circle(140 + i * 26, 680 - p * 30, 5, "#fff", false, 1.4)); }
  s += tag("× ٢ تقريبًا", 320, 880, (u - 1.3) / 0.4, ORANGE, 32);
  return s;
});
// 4: الزيت تقيل ولزج، بيلزق في الجلد ويسلّمه حرارته
shot(4, camMove([320, 520, 1.0], [320, 540, 1.12]), function (u, d, t) {
  var fall = ease(u / 0.6), s = skinS({ oil: ease((u - 0.5) / 0.6), heat: 0.12 * ease((u - 1.4) / 1.2), harr: ease((u - 2.0) / 0.5) * 0.9 }, t);
  if (fall < 1) s += odrop(330, lerp(-40, SY - 30, fall), 3);
  s += locator(120, 200, (u - 0.1) / 0.4);
  s += callT(500, SY - 20, 470, 230, "زيت لزج", OILD, (u - 1.0) / 0.6, 32) + label(160, SY + 20, 160, 960, "الجلد", OLIVE, ease((u - 2.4) / 0.6), 32);
  return s;
});
// 5: الحرارة بتنزل من الطبقة اللي فوق للي تحتها
shot(5, function (u) { var k = ease(u / 3); return [320, lerp(540, 640, k), lerp(1.0, 0.92, k)]; }, function (u, d, t) {
  var s = skinS({ oil: 1, heat: lerp(0.1, 0.55, ease((u - 0.2) / 2.8)), harr: 1 }, t);
  s += callT(-80, SY + 24, 70, 260, "البشرة", OLIVE, (u - 0.4) / 0.6, 32) + callT(560, 600, 480, 980, "الأدمة", OLIVE, (u - 1.4) / 0.6, 32) + callT(200, 760, 140, 1000, "الدهون", OLIVE, (u - 2.2) / 0.6, 32);
  return s;
});
// 6: ولو سبته، الجلد بيتسوى من جوه حتى بعد ما الزيت يبعد
shot(6, camMove([320, 620, 0.95], [320, 640, 0.95]), function (u, d, t) {
  var gone = ease((u - 1.2) / 0.8), s = skinS({ oil: 1 - gone, heat: lerp(0.55, 0.85, ease((u - 0.4) / 3)), hk: 1, harr: 1, pain: ease((u - 0.6) / 0.6) }, t);
  if (gone > 0 && gone < 1) for (var i = 0; i < 4; i++) s += odrop(80 + i * 140, SY - 40 - gone * 300, 1.6);
  s += tag("بيتسوى من جوه", 320, 230, (u - 2.0) / 0.4, ORANGE, 30);
  return s;
});
// 7: أول خطوة: حط إيدك فورًا تحت مية الحنفية
shot(7, function (u) { var k = ease(u / 1.6); return [lerp(400, 230, k), lerp(580, 560, k), lerp(1.0, 1.3, k)]; }, function (u, d, t) {
  var w = ease(u / 1.2), x = lerp(ZX, 300, w), fl = u > 0.25, P = u < 1.2 ? lerpPose(POSE.STAND, POSE.WALK, 0.5 + 0.5 * Math.sin(t * 9)) : POSE.SINK;
  if (u >= 1.2) P = zReach(x, ZHY, POSE.SINK, 1, SINKX, CT - 46, ease((u - 1.2) / 0.5));
  var s = kitchen(t, { tap: ease((u - 1.6) / 0.3), pan: { oil: 1 } }) + zizoAt(x, ZHY, P, { flip: fl });
  if (u > 1.9) { for (var i = 0; i < 4; i++) { var p = (t * 1.5 + i / 4) % 1; s += op(1 - p, wdrop(SINKX + (i % 2 ? 1 : -1) * (14 + p * 30), CT - 40 + p * 50, 0.7)); } }
  s += check(120, 440, (u - 2.4) / 0.4) + tag("فورًا", 330, 300, (u - 0.6) / 0.4, ORANGE, 30);
  return s;
});
// 8: مش مية بتلج، مية عادية من الحنفية
shot(8, camMove([320, 540, 1.0], [320, 540, 1.04]), function (u, d, t) {
  var s = paper(), k1 = pop((u - 0.1) / 0.4), k2 = pop((u - 1.1) / 0.4);
  if (k1 > 0) { var g = card(-230, -150, 460, 300) + E(-40, 50, 120, 30, "#e6e8ea", 2.4) + '<path d="M-160 50 Q-150 120 -40 120 Q70 120 80 50" fill="#e6e8ea" stroke="' + INK + '" stroke-width="2.4"/>'; for (var i = 0; i < 5; i++) g += G(-120 + i * 40, 30 - (i % 2) * 18, 1, R(-18, -18, 36, 36, ICE, 2, 6), i * 13); g += T("مية بتلج", 140, 10, 32, BLUE, 900); s += G(320, 330, k1, g) + crossMark(250, 340, 1.6, (u - 0.6) / 0.3); }
  if (k2 > 0) s += G(320, 760, k2, card(-230, -150, 460, 300) + faucet(-60, 100, 1, t, 1.1) + T("مية الحنفية", 120, 10, 32, OLIVE, 900)) + check(470, 690, (u - 1.6) / 0.4);
  return s;
});
// 9: وسيبها عشرين دقيقة كاملة
shot(9, camMove([320, 600, 1.0], [320, 600, 1.05]), function (u, d, t) {
  var s = paper() + handTop(200, 980, 0.95, { burn: 1, water: 1 }, t), fr = ease((u - 0.1) / 1.8), cx = 470, cy = 380;
  s += circle(cx, cy, 104, "#f8f2e4", false, 3.4) + '<path d="M' + cx + ' ' + (cy - 104) + ' A104 104 0 ' + (fr > 0.5 ? 1 : 0) + ' 1 ' + f(cx + Math.sin(fr * 6.2) * 104) + ' ' + f(cy - Math.cos(fr * 6.2) * 104) + '" stroke="' + BLUE + '" stroke-width="16" fill="none"/>' + T(ar(Math.round(fr * 20)), cx, cy + 24, 70, INK, 900) + T("دقيقة", cx, cy + 64, 24, GREY, 800) + R(cx - 14, cy - 140, 28, 20, INK, 0, 4);
  s += pbub(470, 640, (u - 1.4) / 0.4, card(-100, -36, 200, 72) + T("مش ١ دقيقة", 0, 12, 26, ORANGE, 900)) + crossMark(470, 640, 0.8, (u - 1.7) / 0.3);
  return s;
});
// 10: المية بتسحب الحرارة من جوه الجلد وبتوقف الحرق
shot(10, camMove([320, 600, 0.95], [320, 580, 1.0]), function (u, d, t) {
  var k = ease((u - 0.2) / 3.0), s = skinS({ water: ease(u / 0.5), heat: lerp(0.8, 0.12, k), hk: lerp(1, 0.6, k), pull: ease((u - 0.4) / 0.5) * (1 - 0.6 * k) }, t);
  s += steam(150, SY - 60, t, 1 - k * 0.5, 3, 90, "#cfd8dc") + steam(460, SY - 60, t + 0.4, 1 - k * 0.5, 3, 90, "#cfd8dc");
  s += tag("بتسحب الحرارة", 320, 230, (u - 0.6) / 0.4, BLUE, 30) + tag("الحرق وقف", 320, 1000, (u - 2.6) / 0.4, OLIVE, 26);
  return s;
});
// 11: التبريد بيفيد لحد تلات ساعات
shot(11, camMove([320, 600, 1.0], [320, 600, 1.04]), function (u, d, t) {
  var s = paper() + handTop(200, 1000, 0.9, { burn: 1, water: 1 }, t), fr = 0.25 * ease((u - 0.3) / 2.0), cx = 450, cy = 360, r = 110;
  s += circle(cx, cy, r, "#f8f2e4", false, 3.4); for (var i = 0; i < 12; i++) { var b = i / 12 * 6.283; s += line(cx + Math.sin(b) * r * 0.82, cy - Math.cos(b) * r * 0.82, cx + Math.sin(b) * r * 0.94, cy - Math.cos(b) * r * 0.94, INK, 3); }
  s += '<path d="M' + cx + ' ' + cy + ' L' + cx + ' ' + (cy - r * 0.9) + ' A' + (r * 0.9) + ' ' + (r * 0.9) + ' 0 0 1 ' + f(cx + Math.sin(fr * 6.283) * r * 0.9) + ' ' + f(cy - Math.cos(fr * 6.283) * r * 0.9) + ' Z" fill="' + BLUE + '" opacity=".3"/>' + line(cx, cy, cx + Math.sin(fr * 6.283) * r * 0.8, cy - Math.cos(fr * 6.283) * r * 0.8, INK, 6) + circle(cx, cy, 8, INK, false, 0);
  s += pbub(450, 560, (u - 1.8) / 0.4, card(-120, -40, 240, 80) + T("لحد ٣ ساعات", 0, 12, 30, BLUE, 900)) + tag("اتأخرت؟", 170, 260, (u - 0.2) / 0.4, ORANGE, 26);
  return s;
});
// 12: اقلع الخاتم والساعة قبل ما إيدك تورم
shot(12, camMove([320, 560, 1.0], [320, 580, 1.05]), function (u, d, t) {
  var s = paper() + handTop(320, 820, 1.05, { burn: 1, ring: 1, ringOff: ease((u - 0.6) / 0.8), watch: 1, watchOff: ease((u - 1.3) / 0.8), swell: ease((u - 2.2) / 0.6) }, t);
  s += tag("الخاتم", 500, 240, (u - 0.6) / 0.4, OLIVE, 24) + tag("الساعة", 520, 900, (u - 1.3) / 0.4, OLIVE, 24) + tag("قبل ما تورم", 150, 600, (u - 2.3) / 0.4, ORANGE, 24);
  return s;
});
// 13: بلاش تلج: بيقفل الأوعية وممكن يعمل حرق برد
shot(13, camMove([320, 560, 0.95], [320, 580, 1.02]), function (u, d, t) {
  var s = skinS({ heat: 0.35, hk: 0.6 * (1 - ease((u - 1) / 1.2)), ice: (u - 0.2) / 0.4, cold: ease((u - 0.8) / 1.4) }, t);
  s += callT(500, 650, 470, 980, "الأوعية بتتقفل", VEIN2, (u - 1.4) / 0.6, 32) + tag("حرق برد", 320, 220, (u - 2.8) / 0.4, BLUE, 30) + crossMark(520, 300, 1.3, (u - 3.3) / 0.3);
  return s;
});
// 14: بلاش معجون ولا بن ولا زبدة: بيحبسوا الحرارة وبيجيبوا ميكروبات
shot(14, camMove([320, 540, 0.95], [320, 560, 1.0]), function (u, d, t) {
  var s = skinS({ heat: 0.5, hk: 0.9, paste: lerp(0, 3, ease((u - 0.2) / 1.9)), trap: ease((u - 2.4) / 0.5), germs: ease((u - 3.8) / 1.0) }, t);
  s += tag("معجون", 110, 250, (u - 0.3) / 0.4, OLIVE, 22) + tag("بن", 280, 250, (u - 0.9) / 0.4, COFFEE, 22) + tag("زبدة", 520, 250, (u - 1.5) / 0.4, "#b5832a", 22);
  s += tag("الحرارة محبوسة", 320, 960, (u - 2.6) / 0.4, ORANGE, 26) + crossMark(320, 160, 1.2, (u - 4.6) / 0.3);
  return s;
});
// 15: ما تفقعش الفقاقيع، دي غطا طبيعي
shot(15, camMove([330, 520, 1.15], [330, 500, 1.25]), function (u, d, t) {
  var b = ease((u - 0.1) / 1.2), s = skinS({ blis: b, heat: 0.2, hk: 0.4 }, t);
  var nk = ease((u - 1.2) / 0.5); if (nk > 0) s += G(lerp(560, 450, nk), lerp(180, 290, nk), 1, line(0, 0, 90, -90, INK, 7) + line(0, 0, 90, -90, STEELC, 4) + E(96, -96, 10, 6, STEELC, 1.6), 0) + crossMark(470, 290, 1.0, (u - 1.6) / 0.3);
  s += callT(330, SY - 50, 160, 220, "غطا طبيعي", OLIVE, (u - 2.4) / 0.6, 32);
  return s;
});
// 16: غطي الحرق بورق تغليف من غير ما تلفه حوالين إيدك
shot(16, camMove([320, 560, 1.0], [320, 560, 1.05]), function (u, d, t) {
  var s = paper() + handTop(280, 860, 1.0, { burn: 1, film: (u - 0.3) / 1.4 }, t);
  var rk = pop((u - 0.1) / 0.4); if (rk > 0) s += G(500, 240, rk, R(-60, -26, 120, 52, "#9fc6d6", 2.4, 8) + R(-70, -26, 20, 52, "#e8e2d4", 2.2, 4) + T("تغليف", 0, 10, 20, INK, 900));
  var ik = pop((u - 2.0) / 0.4); if (ik > 0) { var g = card(-90, -80, 180, 160) + R(-24, -60, 48, 120, SKH, 2, 16); for (var i = 0; i < 4; i++) g += '<path d="M-36 ' + (-46 + i * 28) + ' q36 18 72 0" stroke="' + BLUE + '" stroke-width="5" fill="none"/>'; s += G(520, 620, ik, g) + crossMark(520, 620, 1.0, (u - 2.5) / 0.3); }
  s += tag("بالطول", 120, 300, (u - 1.2) / 0.4, OLIVE, 26);
  return s;
});
// 17: ولو الوجع جامد خد مسكن
shot(17, camMove([320, 560, 1.0], [320, 560, 1.05]), function (u, d, t) {
  var s = paper(), bk = pop((u - 0.2) / 0.4);
  if (bk > 0) s += G(320, 380, bk, R(-150, -80, 300, 160, "#fff", 3, 10) + R(-150, -80, 300, 40, ORANGE, 3, 10) + T("باراسيتامول", 0, 40, 36, INK, 900) + T("مسكن", 0, -50, 22, "#fff", 900));
  for (var i = 0; i < 3; i++) s += G(220 + i * 100, 560, pop((u - 0.8 - i * 0.15) / 0.4), R(-34, -16, 68, 32, "#fff", 2.4, 16) + line(0, -16, 0, 16, INK, 1.6));
  var lv = lerp(0.9, 0.25, ease((u - 1.2) / 1.2)), bx = 120, by = 760;
  s += R(bx, by, 400, 50, "#ece2cc", 2.6, 25) + R(bx, by, 400 * lv, 50, lv > 0.5 ? ORANGE : OLIVE, 2.6, 25) + T("الوجع", 320, by - 20, 26, INK, 900);
  return s;
});
// 18: روح المستشفى لو الحرق أكبر من كف إيدك
shot(18, camMove([320, 560, 1.0], [320, 560, 1.05]), function (u, d, t) {
  var s = paper() + handTop(300, 860, 1.05, { burn: 1, big: ease((u - 0.2) / 0.6), palm: (u - 0.9) / 0.4 }, t);
  s += tag("أكبر من الكف", 160, 260, (u - 1.2) / 0.4, ORANGE, 26);
  var hk = pop((u - 2.0) / 0.4); if (hk > 0) s += G(500, 360, hk, card(-80, -80, 160, 160) + R(-40, -40, 80, 80, "#fff", 2.4, 6) + '<path d="M-8 -26 h16 v18 h18 v16 h-18 v18 h-16 v-18 h-18 v-16 h18 Z" fill="#c0392b"/>' + T("مستشفى", 0, 64, 22, INK, 900));
  return s;
});
// 19: الجلد أبيض أو بني ومفيش وجع: الأعصاب اتحرقت
shot(19, camMove([320, 600, 0.95], [320, 620, 1.0]), function (u, d, t) {
  var dp = ease((u - 0.2) / 1.2), s = skinS({ deep: dp, dead: u > 2.0 ? 1 : 0, pain: u < 2.0 ? 1 - ease((u - 1.4) / 0.5) : 0 }, t);
  s += tag("أبيض", 160, 250, (u - 0.6) / 0.4, GREY, 24) + tag("بني", 420, 250, (u - 1.0) / 0.4, "#8a5a3a", 24);
  s += callT(330, 760, 480, 980, "الأعصاب اتحرقت", GREY, (u - 2.4) / 0.6, 32) + tag("مفيش وجع", 320, 160, (u - 2.0) / 0.4, ORANGE, 26);
  return s;
});
// 20: أو الحرق في الوش أو على مفصل أو عند طفل صغير
function kidIcon() { return circle(0, -50, 26, SKH, false, 2.4) + '<path d="M-26 -56 C-26 -84 26 -84 26 -56 C14 -66 -14 -66 -26 -56 Z" fill="' + HAIRC + '"/>' + R(-24, -22, 48, 60, "#e0a24a", 2.4, 12) + line(-12, 38, -14, 70, INK, 8) + line(12, 38, 14, 70, INK, 8); }
shot(20, camMove([320, 560, 1.0], [320, 560, 1.03]), function (u, d, t) {
  var s = paper(), items = [[0.1, 260, "الوش"], [1.0, 540, "مفصل"], [1.9, 820, "طفل صغير"]];
  items.forEach(function (it, i) {
    var k = pop((u - it[0]) / 0.4); if (k <= 0) return; var g = card(-240, -110, 480, 220);
    if (i === 0) g += circle(-140, 0, 62, SKH, false, 2.6) + '<path d="M-202 -10 C-202 -80 -78 -80 -78 -10 C-100 -40 -180 -40 -202 -10 Z" fill="' + HAIRC + '"/>' + circle(-160, 0, 5, INK, false, 0) + circle(-120, 0, 5, INK, false, 0) + E(-110, 30, 18, 12, BURN, 1.6);
    if (i === 1) g += tube([[-210, -60], [-150, 20], [-70, -40]], 40, SKH) + circle(-150, 20, 26, BURN, false, 1.6).replace('fill="' + BURN + '"', 'fill="' + BURN + '" opacity=".8"');
    if (i === 2) g += G(-140, 20, 1, kidIcon());
    g += T(it[2], 70, 14, 40, INK, 900);
    s += G(320, it[1], k, g);
  });
  return s;
});
// 21: دراسة في أستراليا على أكتر من ٢٥٠٠ طفل
var AUS = [[-200, -60], [-150, -110], [-90, -120], [-60, -150], [-20, -130], [20, -150], [40, -190], [70, -150], [110, -110], [170, -40], [200, 20], [180, 80], [130, 130], [70, 120], [40, 90], [0, 60], [-60, 70], [-130, 100], [-190, 80], [-215, 20]];
shot(21, camMove([320, 560, 1.0], [320, 580, 1.05]), function (u, d, t) {
  var s = paper(), mk = ease((u - 0.1) / 0.8);
  s += op(mk, G(320, 420, 1.3, '<path d="' + smooth(AUS.concat([AUS[0]])) + ' Z" fill="#d8c48e" stroke="' + INK + '" stroke-width="2.6"/><path d="' + smooth(AUS.concat([AUS[0]])) + ' Z" fill="url(#hatch)" opacity=".3"/>' + shape("M150 160 L190 160 L180 196 L156 196 Z", "#d8c48e", false, 2)));
  s += tag("أستراليا", 320, 420, (u - 0.6) / 0.4, OLIVE, 30);
  var n = counter(u, 1.0, 3.2, 0, 2500);
  for (var i = 0; i < 30; i++) { var on = i < n / 2500 * 30; s += op(on ? 1 : 0.25, figure(90 + (i % 10) * 51, 800 + Math.floor(i / 10) * 70, 0.32, t + i, on ? "#e0a49a" : PUTTY)); }
  s += numBox("+" + ar(n) + " طفل", 320, 680, (u - 0.9) / 0.4, 28);
  return s;
});
// 22: اللي اتحطوا تحت المية ٢٠ دقيقة، احتياج الترقيع قل ٤٠٪
shot(22, camMove([320, 560, 1.0], [320, 560, 1.04]), function (u, d, t) {
  var s = paper(), base = 840, H = 460, k1 = ease((u - 0.2) / 0.6), k2 = ease((u - 1.0) / 0.6), dr = ease((u - 2.6) / 1.2), h2 = H * lerp(1, 0.6, dr);
  s += line(70, base, 570, base, INK, 4);
  s += R(110, base - H * k1, 160, H * k1, PUTTY, 2.6, 6) + '<rect x="110" y="' + f(base - H * k1) + '" width="160" height="' + f(H * k1) + '" fill="url(#hatch)" opacity=".4"/>' + T("من غير مية", 190, base + 44, 26, INK, 900);
  s += R(370, base - h2 * k2, 160, h2 * k2, WATER, 2.6, 6) + T("٢٠ دقيقة مية", 450, base + 44, 26, BLUE, 900);
  s += T("عملية ترقيع جلد", 320, 260, 30, GREY, 900);
  if (dr > 0) s += arrow(560, base - H, 560, base - h2, ORANGE, 7, dr) + numBox("−" + ar(Math.round(40 * dr)) + "٪", 450, base - h2 - 70, (u - 2.8) / 0.4, 30);
  for (var i = 0; i < 4; i++) { var p = (t * 1.4 + i / 4) % 1; s += op(k2 * (1 - p), wdrop(420 + i * 22, base - h2 * k2 - 30 + p * 40, 0.6)); }
  return s;
});
// 23: «ولو وصلت لحد هنا متنساش تدوس لايك وتابعنا»: كارت الصفحة، ولايك، والإيد بتدوس «متابعة»
shot(23, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var tap = 1.9, pr = u > tap, s = paper() + pageCard(t, pr, pop((u - 0.1) / 0.4));
  var hp = ease((u - (tap - 0.8)) / 0.7) - ease((u - (tap + 0.3)) / 0.6), hx = lerp(600, 470, hp), hy = lerp(900, 670, hp) + (u > tap - 0.1 && u < tap + 0.1 ? 8 : 0);
  if (hp > 0.01) s += G(hx, hy, 1.1, shape("M0 0 L-8 -60 C-10 -76 8 -78 10 -62 L14 -20 L18 -30 C22 -44 38 -40 36 -26 L40 -30 C46 -42 60 -36 58 -22 L62 -24 C68 -34 82 -28 80 -14 L74 40 C70 60 54 70 34 70 L12 70 C0 60 -6 40 0 0 Z", SKINB, false, 2.4), -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap) / 0.4), 6, 170);
  s += likeIcon(130, 890, (u - 1.0) / 0.35, t);
  for (var i = 0; i < 3; i++) { var q = wrap(t * 0.7 + i / 3, 0, 1); s += op(ease((u - 1.1) / 0.3) * (1 - q), heart(130 + (i - 1) * 40, 830 - q * 120, 0.5, "#e0424b")); }
  return s;
});
