// لوح تقطيع الفراخ والخضار: مشهد لكل سطر (0 لـ22)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom].
// رسومات مشتركة: المطبخ من الجنب kitchenB() مع زيزو، واللوح من فوق boardTop()، وقطاع اللوح بالخدوش boardSec().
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
function therm(x, y, h, v, col, k) { var fill = h * clamp(v / 200) * k; return R(x - 18, y - h, 36, h, "#f8f2e4", 2.6, 18) + R(x - 9, y - fill, 18, fill, col, 0, 9) + circle(x, y + 12, 26, col, false, 2.6); }

// ══════════════ ألوان وأشكال صغيرة ══════════════
var CHK = "#f3c2ab", CHKD = "#dc9c86", JUICE = "#e7a0a0", JUICED = "#c46f72", SALMO = "#c8547a", CAMPY = "#6f9a3a", CUC = "#5f8a3a", CUCI = "#d4e6a8", TOM = "#d9473a", TOMI = "#f08a6e";
var PLAST = "#e3eaee", WOODC = "#c9965a", WOODD = "#a8763f", BRED = "#d0473c", BGRN = "#6f9a3e", BBLU = "#4f7aa0", BYEL = "#e2b33c";
function salmo(x, y, s, t, rot) {   // سالمونيلا: عصاية بديول
  var g = ""; for (var i = 0; i < 4; i++) { var a = (i % 2 ? 1 : -1), ph = t * 9 + i; g += '<path d="M' + (i < 2 ? -15 : 15) + ' ' + (a * 4) + ' q' + (i < 2 ? -6 : 6) + ' ' + f(a * 6 + Math.sin(ph) * 3) + ' ' + (i < 2 ? -12 : 12) + ' ' + f(a * 2) + ' t' + (i < 2 ? -12 : 12) + ' ' + f(a * 3) + '" stroke="' + INK + '" stroke-width="1.3" fill="none"/>'; }
  g += R(-16, -7, 32, 14, SALMO, 1.8, 7) + circle(-6, -1, 2, "#f2b8c8", false, 0) + circle(5, 2, 1.6, "#f2b8c8", false, 0);
  return G(x, y, s, g, rot || 0);
}
function campy(x, y, s, t, rot) {   // كامبيلوباكتر: حلزونية
  var d = "M-20 0", w = Math.sin(t * 8) * 1.5; for (var i = 0; i < 4; i++) d += " q5 " + f(-9 - w) + " 10 0";
  return G(x, y, s, '<path d="' + d + '" stroke="' + INK + '" stroke-width="8" fill="none" stroke-linecap="round"/><path d="' + d + '" stroke="' + CAMPY + '" stroke-width="4.5" fill="none" stroke-linecap="round"/>', rot || 0);
}
function bug(i, x, y, s, t) { return i % 2 ? campy(x, y, s, t, (i * 47) % 360 + Math.sin(t * 2 + i) * 20) : salmo(x, y, s, t, (i * 61) % 360 + Math.sin(t * 2 + i) * 20); }
function swarm(cx, cy, w, h, n, s, t, k, sp) { if (k <= 0) return ""; var g = ""; for (var i = 0; i < n; i++) { var x = cx + Math.sin(i * 12.9898) * w / 2 * 0.9 + Math.sin(t * (sp || 1.2) + i) * 8, y = cy + Math.cos(i * 7.233) * h / 2 * 0.9 + Math.cos(t * (sp || 1.2) * 1.3 + i) * 8; g += bug(i, x, y, s * pop(k * 1.4 - i / n * 0.4), t); } return g; }
function knife(x, y, s, rot) { return G(x, y, s, '<path d="M0 -6 L150 -10 C170 -10 182 0 186 10 L0 10 Z" fill="#d7dadc" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>' + line(10, 4, 170, 4, "#eef0f1", 2) + R(-92, -9, 96, 20, "#3a2a22", 2.4, 7) + circle(-70, 1, 3, "#c9b27a", false, 1) + circle(-30, 1, 3, "#c9b27a", false, 1), rot || 0); }
function cucS(x, y, r, rot) { var g = circle(0, 0, r, CUC, false, 2) + circle(0, 0, r * 0.82, CUCI, false, 1); for (var i = 0; i < 6; i++) { var a = i / 6 * 6.283; g += E(Math.cos(a) * r * 0.35, Math.sin(a) * r * 0.35, r * 0.09, r * 0.05, "#f3f6dc", 0.8, ' transform="rotate(' + f(a * 57.3) + ' ' + f(Math.cos(a) * r * 0.35) + ' ' + f(Math.sin(a) * r * 0.35) + ')"'); } return G(x, y, 1, g, rot || 0); }
function tomS(x, y, r) { var g = circle(0, 0, r, TOM, false, 2) + circle(0, 0, r * 0.84, TOMI, false, 0); for (var i = 0; i < 4; i++) { var a = i / 4 * 6.283 + 0.4; g += E(Math.cos(a) * r * 0.45, Math.sin(a) * r * 0.45, r * 0.22, r * 0.14, "#f6c2a2", 1, ' transform="rotate(' + f(a * 57.3) + ' ' + f(Math.cos(a) * r * 0.45) + ' ' + f(Math.sin(a) * r * 0.45) + ')"') + circle(Math.cos(a) * r * 0.45, Math.sin(a) * r * 0.45, 2, "#f7e6a8", false, 0); } return G(x, y, 1, g + circle(0, 0, r * 0.12, "#f6c2a2", false, 0)); }
function cucumber(x, y, s, rot) { return G(x, y, s, R(-80, -18, 160, 36, CUC, 2.4, 18) + '<rect x="-80" y="-18" width="160" height="36" rx="18" fill="url(#hatch)" opacity=".3"/>' + circle(-50, -6, 2, "#cfe0a0", false, 0) + circle(10, 6, 2, "#cfe0a0", false, 0) + circle(40, -4, 2, "#cfe0a0", false, 0), rot || 0); }
function tomato(x, y, r) { return G(x, y, 1, circle(0, 0, r, TOM, true, 2.4) + '<path d="M-10 ' + f(-r + 2) + ' L0 ' + f(-r - 8) + ' L10 ' + f(-r + 2) + ' L0 ' + f(-r + 6) + ' Z" fill="' + CUC + '" stroke="' + INK + '" stroke-width="1.6"/>' + E(-r * 0.35, -r * 0.35, r * 0.2, r * 0.12, "#f5a08e", 0)); }
function chickenTop(x, y, s, rot) {   // فرخة نيّة من فوق
  var g = "";
  [[1], [-1]].forEach(function (q) { var sg = q[0]; g += '<path d="M40 ' + (sg * 30) + ' C80 ' + (sg * 40) + ' 120 ' + (sg * 52) + ' 132 ' + (sg * 44) + ' C146 ' + (sg * 34) + ' 128 ' + (sg * 18) + ' 110 ' + (sg * 20) + ' C90 ' + (sg * 22) + ' 66 ' + (sg * 14) + ' 40 ' + (sg * 10) + ' Z" fill="' + CHK + '" stroke="' + INK + '" stroke-width="2.4"/>' + circle(140, sg * 40, 9, "#f6ead8", false, 2); });
  [[1], [-1]].forEach(function (q) { var sg = q[0]; g += '<path d="M-30 ' + (sg * 62) + ' C-60 ' + (sg * 96) + ' -10 ' + (sg * 104) + ' 10 ' + (sg * 70) + ' Z" fill="' + CHK + '" stroke="' + INK + '" stroke-width="2.2"/>'; });
  g += E(0, 0, 96, 68, CHK, 2.6) + '<ellipse cx="0" cy="0" rx="96" ry="68" fill="url(#hatch)" opacity=".18"/>' + '<path d="M-80 0 C-40 -10 30 -10 80 0" stroke="' + CHKD + '" stroke-width="2" fill="none"/>';
  for (var i = 0; i < 24; i++) g += circle(Math.sin(i * 12.98) * 70, Math.cos(i * 7.23) * 46, 1.8, CHKD, false, 0);
  return G(x, y, s, g, rot || 0);
}
function chickenSide(x, y, s) { var g = E(0, -24, 52, 26, CHK, 2.4) + '<path d="M30 -20 C60 -26 74 -16 76 -6 C70 0 52 -4 34 -6 Z" fill="' + CHK + '" stroke="' + INK + '" stroke-width="2"/>' + circle(76, -8, 6, "#f6ead8", false, 1.6); for (var i = 0; i < 10; i++) g += circle(-40 + i * 8, -30 + Math.sin(i * 3) * 10, 1.4, CHKD, false, 0); return G(x, y, s, g); }
function piece(x, y, s, cook) { var c = cook ? "#c98a4a" : CHK; return G(x, y, s, '<path d="M-26 -10 C-30 -24 10 -26 22 -14 C30 -6 26 10 10 12 C-10 14 -24 4 -26 -10 Z" fill="' + c + '" stroke="' + INK + '" stroke-width="2"/>' + circle(26, -16, 6, "#f6ead8", false, 1.6)); }
function noFire(x, y, k) { return pbub(x, y, k, circle(0, 0, 54, "#f8f2e4", false, 3) + '<path d="M0 -32 C18 -10 22 4 18 16 C14 28 -14 28 -18 16 C-22 4 -10 -6 -6 -18 C-2 -10 2 -6 4 -2 C8 -12 6 -22 0 -32 Z" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="2.2"/>' + line(-34, -34, 34, 34, BRED, 7)); }
function micro(cx, cy, r, inner, k) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; return G(cx, cy, k, circle(6, 8, r + 12, INK, false, 0) + circle(0, 0, r + 12, "#5d5a55", false, 2.6) + clipC(0, 0, r, circle(0, 0, r, "#f7f1e2", false, 0) + inner) + circle(0, 0, r, "none", false, 2.4)); }
function ruler(x1, x2, y, text, k, col) { if (k <= 0) return ""; var x = lerp(x1, x2, ease(k)); return op(k, line(x1, y, x, y, col || INK, 3) + line(x1, y - 12, x1, y + 12, col || INK, 3) + (k > 0.95 ? line(x2, y - 12, x2, y + 12, col || INK, 3) : "")) + nb(text, (x1 + x2) / 2, y - 40, (k - 0.6) / 0.4, 22); }

// ══════════════ المطبخ من الجنب ══════════════
var BCX = 395, BW = 170, ZX = 248, ZHY = FY - 90 * MS - 4, SINKX = 100, STX = 520, PANX = 640, PANY = CT - 12;
function kitchenB(t, o) {
  o = o || {}; var s = paper() + R(-600, -600, 1840, 600 + FY, WALLC, 0) + '<rect x="-600" y="-600" width="1840" height="' + (600 + FY) + '" fill="url(#hatch)" opacity=".14"/>';
  s += R(-600, CT - 250, 1840, 250, TILE, 0);
  for (var x = -600; x < 1240; x += 50) s += line(x, CT - 250, x, CT, TILEL, 1.4);
  for (var y = CT - 250; y < CT; y += 50) s += line(-600, y, 1240, y, TILEL, 1.4);
  s += R(-600, 40, 1840, 170, CAB, 2.6, 0); for (var cx = -590; cx < 1240; cx += 170) s += R(cx, 50, 156, 150, CABD, 2, 6) + '<rect x="' + cx + '" y="50" width="156" height="150" rx="6" fill="url(#hatch)" opacity=".25"/>' + circle(cx + 140, 186, 5, "#e9dcc0", false, 1.4);
  if (o.clock) s += wallClock(280, 330, 50, t, o.clock);
  s += R(-600, FY, 1840, 800, "#cdb48c", 0) + '<rect x="-600" y="' + FY + '" width="1840" height="800" fill="url(#hatch)" opacity=".45"/>' + line(-600, FY, 1240, FY, INK, 3);
  s += R(-600, CT + 18, 1840, FY - CT - 18, CAB, 2.6, 0); for (var dx = -590; dx < 1240; dx += 170) if (dx < STX - 10 || dx > STX + 250) s += R(dx, CT + 36, 156, FY - CT - 52, CABD, 2, 6) + circle(dx + 140, CT + 60, 5, "#e9dcc0", false, 1.4);
  s += R(STX, CT + 18, 240, FY - CT - 18, STEELC, 2.6, 4) + R(STX + 26, CT + 70, 188, 120, "#3a3f42", 2.4, 8) + R(STX + 40, CT + 82, 160, 18, "#566066", 0, 4);
  for (var k = 0; k < 4; k++) s += circle(STX + 36 + k * 56, CT + 42, 9, "#2a2622", false, 1.6);
  s += R(-600, CT, 1840, 20, "#ebe6dc", 2.6, 4);
  s += R(SINKX - 100, CT - 2, 220, 10, "#9aa3a6", 2, 3) + R(SINKX - 90, CT + 20, 200, 70, "#b9c0c2", 2.4, 10) + '<rect x="' + (SINKX - 90) + '" y="' + (CT + 20) + '" width="200" height="70" rx="10" fill="url(#hatch)" opacity=".3"/>';
  s += faucet(SINKX, CT, o.tap || 0, t);
  s += R(STX + 20, CT - 8, 200, 10, "#4a4f52", 2, 3) + flames(PANX, CT - 8, t, o.fire || 0);
  if (o.pan) s += pan(PANX - 50, PANY, 0, 0, t, 0.85);
  if (o.board !== 0) s += R(BCX - BW / 2, CT - 14, BW, 14, o.boardCol || PLAST, 2.4, 4) + '<rect x="' + (BCX - BW / 2) + '" y="' + (CT - 14) + '" width="' + BW + '" height="14" rx="4" fill="url(#hatch)" opacity=".25"/>';
  return s;
}
function zizoAt2(x, P, o) { o = o || {}; o.who = "zizo"; return person(x, ZHY, MS, P, o); }
POSE.CUT = { tr: -82, th1: 94, sh1: 90, th2: 84, sh2: 90, ua1: 50, fa1: 10, ua2: 64, fa2: 20, hd: 22 };
POSE.SHRUG = { tr: -90, th1: 94, sh1: 90, th2: 84, sh2: 90, ua1: 120, fa1: -40, ua2: 60, fa2: -40, hd: -4 };
POSE.BELLY = { tr: -74, th1: 100, sh1: 92, th2: 80, sh2: 92, ua1: 70, fa1: -40, ua2: 80, fa2: -30, hd: 18 };
POSE.WASH = { tr: -80, th1: 94, sh1: 90, th2: 84, sh2: 90, ua1: 60, fa1: 20, ua2: 70, fa2: 30, hd: 18 };
function cutHand(u, t) { return [BCX + 10 + Math.sin(t * 10) * 14, CT - 30 - Math.abs(Math.sin(t * 10)) * 26]; }

// ══════════════ اللوح من فوق ══════════════
// o: mat ("plast"/"wood")، edge (لون الحرف)، scr (خدوش)، stain (بقع عصارة 0..1)، germs، chick (فرخة)، veg (خضار 0..1)، vegCut
function boardTop(x, y, s, o, t) {
  o = o || {}; var mat = o.mat === "wood" ? WOODC : PLAST, g = R(-210, -140, 420, 280, mat, 3, 22) + '<rect x="-210" y="-140" width="420" height="280" rx="22" fill="url(#hatch)" opacity=".18"/>';
  if (o.edge) g += R(-210, -140, 420, 280, "none", 9, 22).replace('stroke="' + INK + '"', 'stroke="' + o.edge + '"') + R(-214, -144, 428, 288, "none", 2.4, 25);
  g += circle(176, -106, 12, "#e2dccd", false, 2);
  if (o.scr !== 0) for (var i = 0; i < 9; i++) g += line(-170 + i * 38, -90 + (i % 3) * 30, -120 + i * 36, -20 + (i % 3) * 50, "#c9c2b0", 1.6);
  if (o.stain > 0) { [[-80, 40, 60, 30], [40, -30, 70, 34], [110, 60, 40, 22], [-140, -60, 34, 20]].forEach(function (q, i) { g += op(o.stain * 0.75, E(q[0], q[1], q[2], q[3], JUICE, 0, ' transform="rotate(' + (i * 30) + ' ' + q[0] + ' ' + q[1] + ')"')); }); }
  if (o.chick > 0) g += op(o.chick, chickenTop(-10, 0, 0.95));
  if (o.veg > 0) g += op(o.veg, vegItems());
  if (o.germs > 0) g += swarm(0, 0, 360, 220, 14, 0.9, t, o.germs);
  return G(x, y, s, g);
}

function vegItems() { return cucS(-110, -40, 34) + cucS(-60, -60, 34) + cucS(-10, -40, 34) + tomS(60, 50, 44) + tomS(130, 20, 40) + cucumber(-40, 60, 0.9, 0); }
// ══════════════ قطاع اللوح بالخدوش ══════════════
// o: mat ("plast"/"wood")، juice (0..1)، film، gk (البكتيريا في الخدوش)، alive، cuc (شريحة خيار فوق)، jump (0..1)، knife، water، pull (الخشب بيسحب 0..1)
var BT = 540, BB = 820, SCR = [150, 263, 377, 490], SD = 70, SHW = 24;
function topPath() { var d = "M-80 " + BT; SCR.forEach(function (x) { d += " L" + (x - SHW) + " " + BT + " L" + (x - 3) + " " + (BT + SD) + " L" + (x + 3) + " " + (BT + SD) + " L" + (x + SHW) + " " + BT; }); return d + " L720 " + BT; }
function boardSec(o, t) {
  o = o || {}; var wood = o.mat === "wood", fill = wood ? WOODC : PLAST, s = paper();
  var body = topPath() + " L720 " + BB + " L-80 " + BB + " Z";
  s += '<path d="' + body + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>';
  var inner = '<rect x="-80" y="' + BT + '" width="800" height="' + (BB - BT) + '" fill="url(#hatch)" opacity="' + (wood ? 0.25 : 0.12) + '"/>';
  if (wood) { for (var i = 0; i < 6; i++) { var yy = BT + 40 + i * 42, d = "M-80 " + yy; for (var x = -80; x <= 720; x += 40) d += " Q" + (x + 20) + " " + f(yy + Math.sin(x / 70 + i) * 8) + " " + (x + 40) + " " + yy; inner += '<path d="' + d + '" stroke="' + WOODD + '" stroke-width="2" fill="none" opacity=".7"/>'; }
    if (o.pores) for (var j = 0; j < 12; j++) { var px = -40 + j * 62; inner += op(o.pores, R(px - 5, BT + 6, 10, 200 + (j % 3) * 30, "#8a5c2e", 1.2, 5)); } }
  s += clipD(body, inner);
  if (o.juice > 0) SCR.forEach(function (x, i) { var h = SD * clamp(o.juice * 1.3 - i * 0.1), yt = BT + SD - h, w = SHW * h / SD; if (h > 1) s += '<path d="M' + f(x - w) + ' ' + f(yt) + ' L' + (x - 3) + ' ' + (BT + SD) + ' L' + (x + 3) + ' ' + (BT + SD) + ' L' + f(x + w) + ' ' + f(yt) + ' Z" fill="' + JUICE + '" stroke="' + JUICED + '" stroke-width="1.4"/>'; });
  if (o.film > 0) s += op(o.film, R(-80, BT - 8, 800, 8, JUICE, 0));
  if (o.gk > 0) SCR.forEach(function (x, i) { for (var k = 0; k < 3; k++) { var pul = o.alive ? 1 + 0.15 * Math.sin(t * 5 + k + i) : 1, pp = o.pull || 0, gy = BT + SD - 14 - k * 16 + Math.sin(t * 3 + k * 2 + i) * 3, gx = x + (k - 1) * 8 * (1 - k / 3); var sc = 0.75 * pul * pop(o.gk * 1.5 - k * 0.15 - i * 0.08); if (wood && pp > 0) { gy += pp * (140 + k * 30); sc *= 1 - ease((pp - 0.5) / 0.5); } if (sc > 0) s += bug(i * 3 + k, gx, gy, sc, t); } });
  if (o.surf > 0) for (var q = 0; q < 6; q++) { var sx = -20 + q * 120 + 40, pp2 = o.pull || 0, sy = BT - 10 + pp2 * 180, sc2 = 0.85 * pop(o.surf * 1.3 - q * 0.08) * (1 - ease((pp2 - 0.45) / 0.5)); if (sc2 > 0) s += bug(q, sx + Math.sin(t * 2 + q) * 6, sy, sc2, t); }
  if (o.water > 0) { s += op(o.water * 0.85, R(-80, BT - 64, 800, 64, WATER, 0)) + op(o.water * 0.85, clipD(body.replace(/^/, ""), "") ); SCR.forEach(function (x) { s += op(o.water * 0.6, '<path d="M' + (x - SHW) + ' ' + BT + ' L' + (x - 3) + ' ' + (BT + SD * 0.35) + ' L' + (x + 3) + ' ' + (BT + SD * 0.35) + ' L' + (x + SHW) + ' ' + BT + ' Z" fill="' + WATER + '"/>'); }); for (var a = 0; a < 5; a++) { var p = (t * 0.6 + a / 5) % 1; s += op(o.water, arrow(-60 + p * 760, BT - 34, -10 + p * 760, BT - 34, "#fff", 4, 1)); } s += line(-80, BT - 64, 720, BT - 64, BLUE, 2.4); }
  if (o.cuc > 0) { var cy = BT - 32; s += op(o.cuc, R(180, cy, 300, 32, CUCI, 2.4, 6) + R(180, cy, 300, 8, CUC, 0, 4) + line(180, cy + 8, 480, cy + 8, INK, 1.4)); }
  if (o.jump > 0) SCR.forEach(function (x, i) { for (var k = 0; k < 2; k++) { var p = clamp(o.jump * 1.4 - i * 0.12 - k * 0.15); if (p <= 0) continue; var tx = 220 + i * 70 + k * 20, ty = BT - 50, mx = (x + tx) / 2, my = BT - 170; var qx = (1 - p) * (1 - p) * x + 2 * (1 - p) * p * mx + p * p * tx, qy = (1 - p) * (1 - p) * (BT + SD - 20) + 2 * (1 - p) * p * my + p * p * ty; s += op(p < 1 ? 0.5 : 0, '<path d="M' + x + ' ' + (BT + SD - 20) + ' Q' + mx + ' ' + my + ' ' + f(qx) + ' ' + f(qy) + '" stroke="' + ORANGE + '" stroke-width="2.4" stroke-dasharray="6 6" fill="none"/>') + bug(i * 2 + k, qx, qy, 0.6, t); } });
  if (o.knife > 0) { var kx = lerp(800, 330, ease(o.knife)), ky = BT - 140; s += knife(kx, ky, 1.5, 0); for (var n = 0; n < 4; n++) s += op(o.knife, bug(n, kx + 40 + n * 50, ky + 16 + Math.sin(t * 3 + n) * 2, 0.45, t)); }
  return s;
}

// ══════════════ المشاهد ══════════════
// 0: «أوعى تقطع الفراخ النيّة على نفس اللوح اللي هتقطع عليه السلطة!»
shot(0, camMove([340, 560, 1.0], [380, 620, 1.35]), function (u, d, t) {
  var P = zReach(ZX, ZHY, POSE.CUT, 0, cutHand(u, t)[0], cutHand(u, t)[1]), h = jw(ZX, ZHY, MS, P, "W1");
  var s = kitchenB(t, {}) + chickenSide(BCX - 30, CT - 14, 0.9) + cucumber(BCX + 120, CT - 34, 0.55, -8) + tomato(BCX + 165, CT - 30, 22) + zizoAt2(ZX, P, {});
  s += knife(h[0] + 4, h[1] - 6, 0.55, 70);
  s += crossMark(BCX + 60, CT - 60, 1.4, (u - 1.6) / 0.35) + tag("نفس اللوح!", BCX + 40, 430, (u - 2.0) / 0.4, ORANGE, 30);
  return s;
});
// 1: «طب ليه؟ ما أنا هغسل اللوح بعدها… فين المشكلة؟»
shot(1, camMove([300, 560, 1.15], [280, 560, 1.25]), function (u, d, t) {
  var P = lerpPose(POSE.WASH, POSE.SHRUG, ease((u - 1.4) / 0.4)), x = 330;
  var s = kitchenB(t, { tap: 1, board: 0 }) + zizoAt2(x, P, { flip: true });
  var hb = [SINKX + 20, CT - 60]; if (u < 1.5) s += G(hb[0], hb[1], 1, R(-70, -8, 140, 16, PLAST, 2.4, 4), -20 + Math.sin(t * 6) * 6) + swarm(hb[0], hb[1], 120, 20, 5, 0.35, t, 1);
  for (var i = 0; i < 4; i++) { var p = (t * 1.5 + i / 4) % 1; s += op(1 - p, wdrop(SINKX + (i % 2 ? 1 : -1) * (14 + p * 30), CT - 40 + p * 50, 0.7)); }
  s += qMark(420, 300, (u - 1.5) / 0.4, t, 0.9) + tag("هغسله!", 200, 360, (u - 0.4) / 0.4, BLUE, 28);
  return s;
});
// 2: «الفرخة النيّة شايلة على جلدها ضيوف مش باينين للعين.»
shot(2, camMove([320, 600, 1.0], [300, 600, 1.08]), function (u, d, t) {
  var s = paper() + boardTop(300, 640, 1.25, { chick: 1, scr: 0 }, t);
  s += line(330, 600, 470, 400, INK, 2.4) + inset(470, 330, 130, R(-140, -140, 280, 280, CHK, 0) + (function () { var g = ""; for (var i = 0; i < 16; i++) g += circle(Math.sin(i * 12.98) * 110, Math.cos(i * 7.2) * 110, 4, CHKD, false, 0); return g; })() + swarm(0, 0, 220, 220, 10, 0.9, t, (u - 0.8) / 1.0), (u - 0.3) / 0.4);
  s += tag("مش باينين للعين", 260, 930, (u - 1.6) / 0.4, ORANGE, 28);
  return s;
});
// 3: «أشهرهم بكتيريا اسمها السالمونيلا، وواحدة تانية اسمها الكامبيلوباكتر.»
shot(3, camMove([320, 580, 1.0], [320, 580, 1.05]), function (u, d, t) {
  var s = paper(), k1 = (u - 0.6) / 0.4, k2 = (u - 2.6) / 0.4, inner = "";
  inner += op(pop(k1), salmo(-70, -40 + Math.sin(t * 2) * 10, 3.2 * clamp(pop(k1)), t, Math.sin(t) * 10));
  inner += op(pop(k2), campy(70, 80 + Math.cos(t * 2) * 10, 3 * clamp(pop(k2)), t, -20 + Math.sin(t) * 10));
  s += micro(320, 560, 230, inner, (u - 0.05) / 0.4);
  s += tag("السالمونيلا", 200, 260, k1 - 0.3, SALMO, 28) + tag("الكامبيلوباكتر", 420, 880, k2 - 0.3, CAMPY, 28);
  return s;
});
// 4: «ومنظمة الصحة العالمية بتقول إن الكامبيلوباكتر من أشهر أسباب الإسهال في العالم كله، وأغلبها جاي من الفراخ.»
shot(4, camMove([320, 600, 0.95], [320, 600, 1.02]), function (u, d, t) {
  var s = paper() + globe(320, 560, 210, t);
  [[-90, -60], [40, -100], [120, 30], [-40, 60], [80, 120], [-130, 20]].forEach(function (q, i) { var k = pop((u - 1.2 - i * 0.25) / 0.3), b = 1 + 0.25 * Math.sin(t * 6 + i); if (k > 0) s += circle(320 + q[0], 560 + q[1], 14 * k * b, BRED, false, 2) + op(0.4, circle(320 + q[0], 560 + q[1], 26 * k * b, BRED, false, 0)); });
  s += tag("منظمة الصحة العالمية", 320, 250, (u - 0.2) / 0.4, BLUE, 28) + tag("الإسهال", 470, 860, (u - 2.6) / 0.4, ORANGE, 30);
  var kc = pop((u - 4.4) / 0.4); if (kc > 0) s += G(140, 880, kc, card(-80, -60, 160, 120) + chickenTop(0, 0, 0.45)) + arrow(220, 860, 300, 760, ORANGE, 6, ease((u - 4.8) / 0.5));
  return s;
});
// 5: «وكفاية حوالي خمسمية بكتيرية بس منها عشان تتعب، يعني نقطة عصارة واحدة.»
shot(5, camMove([320, 560, 1.0], [320, 560, 1.06]), function (u, d, t) {
  var s = paper(), k = ease((u - 0.1) / 0.8), n = counter(u, 0.4, 2.6, 0, 500);
  s += dropS(320, 600, 7.5 * k, JUICE);
  if (k > 0.5) for (var i = 0; i < Math.min(24, Math.round(n / 20)); i++) s += bug(i, 320 + Math.sin(i * 12.9) * 90 + Math.sin(t + i) * 6, 660 + Math.cos(i * 7.2) * 70 + Math.cos(t * 1.3 + i) * 6, 0.45, t);
  s += numBox(ar(n), 320, 300, (u - 0.3) / 0.3, 40) + tag("نقطة واحدة", 320, 930, (u - 3.0) / 0.4, ORANGE, 30);
  return s;
});
// 6: «لما بتقطع الفرخة، العصارة دي بتدخل في خدوش اللوح وبتلزق في السكينة.»
shot(6, camMove([320, 600, 1.38], [320, 620, 1.45]), function (u, d, t) {
  var s = boardSec({ juice: ease((u - 0.4) / 1.6), film: 0.6 * ease(u / 0.6), gk: ease((u - 1.0) / 1.2), knife: ease((u - 2.0) / 0.8) }, t);
  for (var i = 0; i < 3; i++) { var p = (t * 0.9 + i / 3) % 1; s += op(1 - p, dropS(150 + i * 170, BT - 120 + p * 100, 0.6, JUICE)); }
  s += callT(263, BT + 40, 190, 900, "خدوش", OLIVE, (u - 1.0) / 0.6, 30) + callT(450, BT - 130, 470, 330, "السكينة", OLIVE, (u - 2.5) / 0.6, 30);
  return s;
});
// 7: «وبعدين تيجي تقطع الخيار والطماطم على نفس اللوح.»
shot(7, camMove([320, 600, 1.0], [320, 600, 1.06]), function (u, d, t) {
  var v = ease(u / 0.8), s = paper() + boardTop(320, 620, 1.25, { stain: 1, veg: v, germs: 0.6 }, t);
  var kx = 300 + Math.sin(t * 9) * 30, ky = 560 - Math.abs(Math.sin(t * 9)) * 40; s += knife(kx, ky, 1.0, -20);
  s += tag("نفس اللوح", 320, 300, (u - 1.2) / 0.4, ORANGE, 30);
  return s;
});
// 8: «البكتيريا بتنط على الخضار في ثانية.»
shot(8, camMove([320, 600, 1.42], [320, 600, 1.5]), function (u, d, t) {
  var s = boardSec({ juice: 1, film: 0.6, gk: 1, cuc: ease(u / 0.3), jump: ease((u - 0.3) / 1.0) }, t);
  s += callT(330, BT - 32, 330, 330, "الخيار", CUC, (u - 0.2) / 0.5, 30) + numBox("١ ثانية", 330, 890, (u - 0.6) / 0.3, 28);
  return s;
});
// 9: «الفرخة هتدخل النار وتوصل لخمسة وسبعين درجة، وكل البكتيريا اللي عليها تموت.»
shot(9, camMove([560, 600, 1.6], [580, 590, 1.75]), function (u, d, t) {
  var s = kitchenB(t, { fire: 1, pan: 1 }), v = counter(u, 0.6, 2.6, 20, 75), ck = ease((u - 0.6) / 2.4), dk = ease((u - 2.4) / 1.4);
  s += piece(PANX - 80, PANY - 30, 0.9, ck > 0.6) + piece(PANX - 30, PANY - 34, 0.9, ck > 0.6) + piece(PANX - 120, PANY - 34, 0.8, ck > 0.6);
  for (var i = 0; i < 4; i++) s += op(1 - dk, bug(i, PANX - 130 + i * 32, PANY - 60 - dk * 40 + Math.sin(t * 3 + i) * 3, 0.5, t));
  s += steam(PANX - 70, PANY - 50, t, 1, 4, 80);
  s += therm(PANX + 60, PANY - 120, 150, v * 2.2, ORANGE, 1) + pbub(PANX - 60, 430, (u - 0.5) / 0.4, card(-80, -36, 160, 72) + T(ar(v) + "°", 0, 16, 42, ORANGE, 900));
  return s;
});
// 10: «لكن السلطة؟ بتروح على بُقك نيّة من غير ما تشوف نار.»
shot(10, camMove([320, 540, 1.2], [300, 520, 1.3]), function (u, d, t) {
  var P0 = POSE.STAND, J = joints(P0), mouth = [J.C[0] + 13, J.C[1] + 7], bowl = [(BCX - 60 - ZX) / MS, (CT - 40 - ZHY) / MS];
  var k = 0.5 - 0.5 * Math.cos(clamp((u - 0.4) / 1.4) * Math.PI), tp = [lerp(bowl[0], mouth[0] + 4, k), lerp(bowl[1], mouth[1] + 4, k)];
  var P = reach(P0, tp), h = jw(ZX, ZHY, MS, P, "W1");
  var s = kitchenB(t, { board: 0 }) + G(BCX - 60, CT, 1, '<path d="M-70 -50 Q-60 0 0 0 Q60 0 70 -50 Z" fill="#e8e1d2" stroke="' + INK + '" stroke-width="2.6"/>' + cucS(-30, -56, 16) + tomS(10, -58, 18) + cucS(40, -54, 15));
  s += zizoAt2(ZX, P, { mouth: k > 0.8 ? 1 : 0 }) + line(h[0], h[1], h[0] + 26, h[1] - 18, "#9aa3a6", 4) + tomS(h[0] + 30, h[1] - 22, 10) + bug(0, h[0] + 32, h[1] - 38, 0.4, t);
  s += tag("نيّة", 470, 330, (u - 0.8) / 0.4, ORANGE, 30) + noFire(500, 470, (u - 1.8) / 0.4);
  return s;
});
// 11: «وعلى حرارة المطبخ، البكتيريا بتتضاعف كل عشرين دقيقة.»
function divideAt(n, u, t) { var g = "", gen = Math.min(4, Math.floor(u / 0.7)), fr = clamp((u - gen * 0.7) / 0.35), m = Math.pow(2, gen); for (var i = 0; i < m; i++) { var a = i * 2.39996, r = 24 * Math.sqrt(i), x = Math.cos(a) * r, y = Math.sin(a) * r; g += salmo(x, y, 0.9, t, i * 40); } if (gen < 4 && fr < 1) {} return g; }
shot(11, camMove([320, 580, 1.0], [320, 580, 1.05]), function (u, d, t) {
  var s = paper() + micro(320, 640, 200, divideAt(0, u - 0.3, t), (u - 0.05) / 0.4);
  s += wallClock(320, 300, 70, t, 6) + tag("كل ٢٠ دقيقة", 320, 410, (u - 1.4) / 0.4, ORANGE, 28);
  var gen = Math.min(4, Math.floor(Math.max(0, u - 0.3) / 0.7)); s += numBox("× " + ar(Math.pow(2, gen)), 520, 860, 1, 26);
  return s;
});
// 12: «يعني بكتيرية واحدة بعد سبع ساعات ممكن تبقى أكتر من مليون.»
shot(12, camMove([320, 600, 1.0], [320, 600, 1.05]), function (u, d, t) {
  var n = Math.round(lerp(1, 160, ease((u - 0.3) / 2.6))), inner = "";
  for (var i = 0; i < n; i++) { var a = i * 2.39996, r = 15 * Math.sqrt(i); inner += salmo(Math.cos(a) * r + Math.sin(t + i) * 2, Math.sin(a) * r, 0.5, t, i * 40); }
  var c = Math.round(lerp(1, 1048576, Math.pow(ease((u - 0.3) / 2.6), 3)));
  var s = paper() + micro(320, 640, 200, inner, 1) + wallClock(150, 300, 60, t, 30) + tag("٧ ساعات", 150, 400, (u - 0.6) / 0.4, BLUE, 26);
  s += numBox(ar(c), 420, 300, 1, 30) + tag("+ مليون", 320, 920, (u - 2.6) / 0.4, ORANGE, 30);
  return s;
});
// 13: «وبعدها بكام ساعة يبدأ المغص والإسهال والسخونية والترجيع.»
shot(13, camMove([300, 560, 1.15], [300, 560, 1.22]), function (u, d, t) {
  var P = reach(POSE.BELLY, [10, -26]), s = kitchenB(t, { board: 0 }) + zizoAt2(ZX, P, { pale: true, mouth: 1 });
  var b = jw(ZX, ZHY, MS, P, "W1"); s += op(0.6 + 0.3 * Math.sin(t * 6), '<circle cx="' + f(b[0] - 10) + '" cy="' + f(b[1] + 10) + '" r="60" fill="url(#glowO)"/>');
  var hd = jw(ZX, ZHY, MS, P, "C"); for (var i = 0; i < 3; i++) { var p = (t * 0.8 + i / 3) % 1; s += op(1 - p, wdrop(hd[0] + 40 + i * 10, hd[1] - 10 + p * 40, 0.6)); }
  ["المغص", "الإسهال", "السخونية", "الترجيع"].forEach(function (w, i) { s += tag(w, 460, 300 + i * 105, (u - 0.6 - i * 0.55) / 0.35, i % 2 ? BRED : ORANGE, 26); });
  return s;
});
// 14: «وغسيل اللوح بمية ساقعة بس مش بيوصل للبكتيريا اللي مستخبية في الخدوش.»
shot(14, camMove([320, 620, 1.38], [320, 630, 1.45]), function (u, d, t) {
  var s = boardSec({ juice: 0.35, gk: 1, alive: 1, water: ease((u - 0.2) / 0.5) }, t);
  s += callT(377, BT + SD - 10, 430, 900, "مستخبية", ORANGE, (u - 1.6) / 0.6, 30) + tag("مية ساقعة", 330, 330, (u - 0.4) / 0.4, BLUE, 28) + snow(170, 330, 1.4);
  s += ring(263, BT + SD - 20, 46, t, ease((u - 2.0) / 0.6));
  return s;
});
// 15: «والأوحش إنك تغسل الفرخة نفسها في الحوض، المية بتطرطش البكتيريا لحد نص متر حواليك.»
shot(15, camMove([200, 560, 1.4], [180, 580, 1.25]), function (u, d, t) {
  var s = kitchenB(t, { tap: 1, board: 0 }) + chickenSide(SINKX, CT + 14, 0.8);
  s += G(SINKX + 230, CT, 1, R(-18, -60, 36, 60, "#dfe8ec", 2.4, 4) + R(30, -48, 30, 48, "#f1e1c0", 2.4, 4));
  var sp = ease((u - 0.8) / 1.4);
  for (var i = 0; i < 14; i++) { var a = -Math.PI + (i / 13) * Math.PI, p = clamp(sp * 1.2 - (i % 4) * 0.08), rr = 40 + p * 190; var x = SINKX + Math.cos(a) * rr, y = CT - 20 + Math.sin(a) * rr * 0.75 + p * p * 60; if (p > 0) s += wdrop(x, y, 0.6) + (i % 3 === 0 ? bug(i, x + 10, y - 12, 0.35, t) : ""); }
  s += op(ease((u - 2.0) / 0.5), '<ellipse cx="' + SINKX + '" cy="' + (CT - 20) + '" rx="230" ry="170" fill="none" stroke="' + ORANGE + '" stroke-width="3" stroke-dasharray="10 8"/>');
  s += ruler(SINKX, SINKX + 230, CT - 230, "٥٠ سم", ease((u - 2.6) / 0.6), ORANGE);
  return s;
});
// 16: «الحل سهل: لوح للفراخ واللحمة، ولوح تاني للخضار.»
shot(16, camMove([320, 600, 1.0], [320, 600, 1.04]), function (u, d, t) {
  var k1 = pop((u - 0.6) / 0.4), k2 = pop((u - 1.8) / 0.4), s = paper();
  if (k1 > 0) s += boardTop(320 - (1 - k1) * 300, 410, 0.95, { edge: BRED, chick: 1, scr: 0 }, t);
  if (k2 > 0) s += boardTop(320 + (1 - k2) * 300, 790, 0.95, { edge: BGRN, veg: 1, scr: 0 }, t);
  s += check(560, 620, (u - 2.4) / 0.4);
  return s;
});
// 17: «وفي المطاعم بيستخدموا ألوان، الأحمر للحمة النيّة والأخضر للخضار.»
shot(17, camMove([320, 600, 1.0], [320, 600, 1.04]), function (u, d, t) {
  var s = paper() + R(40, 290, 560, 18, STEELC, 2.4, 9), C = [[BRED, "لحمة نيّة"], [BGRN, "خضار"], [BBLU, "سمك"], [BYEL, "مطبوخ"]];
  C.forEach(function (c, i) { var x = 110 + i * 140, sw = Math.sin(t * 2.2 + i * 1.3) * 5, k = pop((u - 0.2 - i * 0.2) / 0.4); if (k <= 0) return; s += line(x, 300, x, 340, INK, 3) + G(x, 340, 1, R(-55, 0, 110, 220, c[0], 2.6, 14) + '<rect x="-55" y="0" width="110" height="220" rx="14" fill="url(#hatch)" opacity=".25"/>' + circle(0, 26, 10, PAPER, false, 2.2), sw) + T(c[1], x, 620, 26, i < 2 ? INK : GREY, 900); });
  s += ring(110, 450, 90, t, ease((u - 1.8) / 0.6)) + ring(250, 450, 90, t, ease((u - 2.8) / 0.6));
  s += chickenTop(110, 800, 0.6) + cucumber(250, 800, 0.6, -20) + tomato(270, 760, 20);
  return s;
});
// 18: «ولو معاك لوح واحد بس، قطّع الخضار الأول وبعدين الفراخ.»
shot(18, camMove([320, 600, 1.0], [320, 600, 1.04]), function (u, d, t) {
  var vIn = ease(u / 0.5), vOut = ease((u - 1.6) / 0.5), cIn = ease((u - 2.0) / 0.5), s = paper();
  var g = boardTop(320, 640, 1.2, { scr: 0 }, t); s += g;
  if (vOut < 1) s += G(320 - vOut * 500, 640, 1.2, op(vIn, vegItems()));
  if (cIn > 0) s += G(320 + (1 - cIn) * 500, 640, 1.2, chickenTop(-10, 0, 0.95));
  s += callout("1", 120, 400, (u - 0.3) / 0.4) + callout("2", 520, 400, (u - 2.2) / 0.4);
  s += tag("الخضار الأول", 200, 900, (u - 0.6) / 0.4, BGRN, 26) + tag("بعدين الفراخ", 450, 960, (u - 2.4) / 0.4, BRED, 26);
  return s;
});
// 19: «وبعدها اغسل اللوح والسكينة وإيدك بمية سخنة وصابون.»
shot(19, camMove([160, 560, 1.55], [150, 560, 1.65]), function (u, d, t) {
  var s = kitchenB(t, { tap: 1, board: 0 }) + G(SINKX + 30, CT - 30, 1, R(-90, -8, 180, 16, PLAST, 2.4, 4), -14) + knife(SINKX - 20, CT - 70, 0.6, 10);
  s += steam(SINKX, CT - 110, t, 1, 4, 90, "#b8c2c6");
  for (var i = 0; i < 10; i++) { var p = (t * 0.5 + i / 10) % 1; s += op(Math.sin(p * 3.14), circle(SINKX - 80 + (i * 37) % 180, CT - 30 - p * 120, 8 + (i % 3) * 4, "#f4fbfd", false, 1.6)); }
  s += tag("مية سخنة", 90, 380, (u - 1.4) / 0.4, ORANGE, 26) + tag("وصابون", 230, 440, (u - 2.0) / 0.4, BLUE, 26);
  return s;
});
// 20: «وفي التسعينات، عالم أمريكي اسمه دين كليفر حب يثبت إن اللوح البلاستيك أنضف من الخشب.»
shot(20, camMove([320, 600, 1.0], [330, 600, 1.08]), function (u, d, t) {
  var s = paper() + R(-100, -100, 840, 1300, SEPIA, 0) + '<rect x="-100" y="-100" width="840" height="1300" fill="url(#hatch)" opacity=".2"/>';
  s += R(320, 640, 300, 24, WOOD, 2.4, 4) + R(340, 664, 16, 260, WOOD, 2) + R(584, 664, 16, 260, WOOD, 2) + line(-100, 924, 740, 924, INK, 3);
  s += G(560, 640, 1, R(-30, -16, 60, 16, "#6b5a45", 2) + R(-8, -110, 16, 96, "#8a7a62", 2) + R(-26, -140, 34, 40, "#6b5a45", 2, 4) + R(-40, -60, 30, 8, "#6b5a45", 1.6));
  s += G(430, 640, 1, R(-60, -170, 120, 170, PLAST, 2.6, 12) + circle(0, -150, 9, SEPIA, false, 2)) + T("بلاستيك", 430, 600, 24, INK, 900);
  var P = { tr: -90, th1: 94, sh1: 90, th2: 84, sh2: 90, ua1: 30, fa1: -40, ua2: 50, fa2: -30, hd: 0 }, X = 170, Y = 924 - 90 * 2.2 - 4;
  s += person(X, Y, 2.2, P, { who: "fikri", coat: true });
  var h1 = jw(X, Y, 2.2, P, "W1"); s += G(h1[0] + 30, h1[1] - 50, 1, R(-55, -90, 110, 160, WOODC, 2.6, 12) + '<rect x="-55" y="-90" width="110" height="160" rx="12" fill="url(#hatch)" opacity=".3"/>' + T("خشب", 0, 0, 24, INK, 900), 6);
  s += tag("التسعينات", 330, 290, (u - 0.2) / 0.4, BLUE, 28) + tag("دين كليفر", 170, 990, (u - 1.5) / 0.4, ORANGE, 28);
  s += qMark(470, 420, (u - 3.6) / 0.4, t, 0.6);
  return s;
});
// 21: «لقى العكس، البكتيريا على الخشب اختفت في دقايق، لأن الخشب سحبها جوه مسامه وماتت.»
shot(21, camMove([320, 640, 1.35], [320, 660, 1.4]), function (u, d, t) {
  var pl = ease((u - 1.6) / 3.0), s = boardSec({ mat: "wood", surf: 1, pores: ease((u - 1.0) / 0.6), pull: pl }, t);
  s += tag("الخشب", 180, 320, (u - 0.3) / 0.4, WOODD, 28) + wallClock(470, 340, 50, t, 4) + tag("دقايق", 470, 430, (u - 1.4) / 0.4, ORANGE, 26);
  s += callT(320, BT + 120, 320, 900, "مسامه", OLIVE, (u - 2.4) / 0.6, 30) + check(500, 900, (u - 4.6) / 0.4);
  return s;
});
// 22: «أما البلاستيك المخدوش، فالبكتيريا فضلت عايشة في خدوشه لحد الصبح.»
shot(22, camMove([320, 620, 1.35], [320, 610, 1.42]), function (u, d, t) {
  var s = boardSec({ gk: 1, alive: 1, juice: 0.2 }, t), day = ease((u - 1.4) / 1.6);
  var sky = day < 0.5 ? "#2c3550" : "#bfe0f0"; s += card(370, 270, 160, 130, sky) + line(450, 270, 450, 400, INK, 3) + line(370, 335, 530, 335, INK, 3);
  s += day < 0.5 ? circle(410, 305, 16, "#f3ecd0", false, 2) : sunS(490, 305, 20, t);
  s += tag("البلاستيك", 200, 330, (u - 0.2) / 0.4, GREY, 28) + tag("لحد الصبح", 400, 900, (u - 2.4) / 0.4, ORANGE, 28);
  SCR.forEach(function (x, i) { s += ring(x, BT + SD - 30, 40, t, ease((u - 0.8 - i * 0.2) / 0.5)); });
  return s;
});
