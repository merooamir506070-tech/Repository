// الموبايل في الحمام: مشهد لكل سطر (0 لـ23)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom].
// الرسم المشترك: مقطع أمامي للحوض sec() (السطور 2 لـ8)، والحمام room() مع القاعدة wc() والراجل man().
var FY = 930, MS = 2.7, SEATY = FY - 112, HIPW = SEATY - 22;
var CERA = "#f7f6f1", CERAD = "#d5d6d0", WATER = "#8fc3dc", BODYC = "#f2d2bd", FATC = "#f7e2c4", RECT = "#d9897f", LUM = "#f8ddd2", VEIN = "#6d4f94", BONEC = "#f1e9d4", WOODC = "#b98552", GERM = "#7f9c3f", GOLD = "#e0ab35";
function thin(g, k) { return g.replace(/stroke-width="([\d.]+)"/g, function (_, w) { return 'stroke-width="' + f(w * k) + '"'; }); }   // خطوط أرفع للقطات القريبة
function lp(a, b, k) { return [lerp(a[0], b[0], k), lerp(a[1], b[1], k)]; }
function clipR(x, y, w, h, inner, rx) { var id = "cr" + (++CLIPN); return '<clipPath id="' + id + '"><rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '" rx="' + (rx || 0) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function warnT(x, y, k, t) { return pbub(x, y, k, G(0, 0, 1 + 0.08 * Math.sin(t * 8), shape("M0 -58 L58 44 L-58 44 Z", "#f2c14e", false, 4) + T("!", 0, 32, 74, INK, 900))); }
function sparks(x, y, t, k, n, r) { if (k <= 0) return ""; var s = ""; for (var i = 0; i < n; i++) { var a = i / n * 6.283 + 0.4, p = (t * 1.8 + i * 0.37) % 1, c = Math.cos(a), q = Math.sin(a), r0 = r * (0.55 + 0.4 * p); s += op(k * (1 - p * 0.7), P_("M" + f(x + c * r0) + " " + f(y + q * r0) + " l" + f(c * 9 - q * 6) + " " + f(q * 9 + c * 6) + " l" + f(q * 11 + c * 3) + " " + f(-c * 11 + q * 3) + " l" + f(c * 10 - q * 6) + " " + f(q * 10 + c * 6), ORANGE, 5)); } return s; }
function ptag(px, py, x, y, text, col, k, sz) { return k <= 0 ? "" : line(px, py, lerp(px, x, ease(k * 2)), lerp(py, y, ease(k * 2)), INK, 3.4) + circle(px, py, 8, col, false, 2.4) + tag(text, x, y, k - 0.3, col, sz); }   // اسم جزء في كارت بخط إشارة
function clock(x, y, r, min, t, col) {   // ساعة حيطة: min دقايق عدّت، بتتلوّن
  var a = min / 60 * 6.283 - 1.5708, s = circle(x, y, r + 9, "#7c5a3c", false, 3) + circle(x, y, r, "#fbf6ea", false, 2);
  if (min > 0.2) s += '<path d="M' + f(x) + ' ' + f(y) + ' L' + f(x) + ' ' + f(y - r * 0.8) + ' A' + f(r * 0.8) + ' ' + f(r * 0.8) + ' 0 ' + (min > 30 ? 1 : 0) + ' 1 ' + f(x + Math.cos(a) * r * 0.8) + ' ' + f(y + Math.sin(a) * r * 0.8) + ' Z" fill="' + (col || ORANGE) + '" opacity=".45"/>';
  for (var i = 0; i < 12; i++) { var b = i / 12 * 6.283; s += line(x + Math.cos(b) * r * 0.82, y + Math.sin(b) * r * 0.82, x + Math.cos(b) * r * 0.93, y + Math.sin(b) * r * 0.93, INK, r > 60 ? 4 : 2); }
  var h = -2.2 + min / 720 * 6.283, w = r > 60 ? 8 : 3.4;
  return s + line(x, y, x + Math.cos(h) * r * 0.48, y + Math.sin(h) * r * 0.48, INK, w) + line(x, y, x + Math.cos(a) * r * 0.74, y + Math.sin(a) * r * 0.74, INK, w * 0.7) + circle(x, y, w * 0.8, ORANGE, false, 1);
}
// ── الموبايل: شاشة ريلز بتتقلب ──
var REEL = ["#d9775a", "#6a9fb5", "#d9a92f", "#8a78b0", "#7da06a"];
function reel(x, y, w, h, t, sp) { var p = t * (sp || 0.8), i0 = Math.floor(p), fr = ease((p - i0 - 0.55) / 0.45), g = ""; for (var j = 0; j < 2; j++) { var yy = y + (j - fr) * h, c = REEL[(i0 + j) % 5]; g += R(x, yy, w, h, c, 0) + circle(x + w * 0.45, yy + h * 0.4, w * 0.17, SKINB, false, w / 80) + shape("M" + f(x + w * 0.16) + " " + f(yy + h * 0.8) + " C" + f(x + w * 0.16) + " " + f(yy + h * 0.5) + " " + f(x + w * 0.74) + " " + f(yy + h * 0.5) + " " + f(x + w * 0.74) + " " + f(yy + h * 0.8) + " Z", "#f8f2e4", false, w / 80) + G(x + w * 0.88, yy + h * 0.55, w / 260, heart(0, 0, 1, "#fff")) + circle(x + w * 0.88, yy + h * 0.68, w * 0.05, "#fff", false, 0) + R(x + w * 0.08, yy + h * 0.88, w * 0.55, h * 0.025, "#fff", 0, 2); } return clipR(x, y, w, h, g, w * 0.06); }
function phone(x, y, w, t, inner, rot) { var h = w * 2; return G(x, y, 1, R(-w / 2 + 5, -h / 2 + 7, w, h, INK, 0, w * 0.13) + R(-w / 2, -h / 2, w, h, "#2f3338", 3, w * 0.13) + (inner || reel(-w / 2 + w * 0.06, -h / 2 + w * 0.09, w * 0.88, h - w * 0.18, t)) + R(-w * 0.12, -h / 2 + w * 0.12, w * 0.24, w * 0.045, "#17191c", 0, w * 0.02), rot || 0); }
function handPhone(P, t, glow) {   // موبايل في إيد الراجل (وحدات الهيكل)
  var J = joints(P), W = J.W1, d = dir(P.fa1), c = [W[0] + d[0] * 9 + 2, W[1] + d[1] * 9 - 5];
  return (glow ? '<path d="M' + f(c[0] - 2) + ' ' + f(c[1]) + ' L' + f(J.C[0] + 17) + ' ' + f(J.C[1] - 4) + ' L' + f(J.C[0] + 12) + ' ' + f(J.C[1] + 14) + ' Z" fill="#bfe3f5" opacity="' + f(0.45 + 0.2 * Math.sin(t * 9)) + '"/>' : "") + G(c[0], c[1], 1, R(-2.6, -14, 5.2, 27, "#2f3338", 1.3, 2) + R(-2.9, -12, 1.8, 23, mix("#bfe3f5", "#ffd9a8", 0.5 + 0.5 * Math.sin(t * 5)), 0), 16);
}
// ── الراجل ──
function legIK(P, A, A2) { var o = {}; for (var k in P) o[k] = P[k]; function one(Ap) { var d = Math.min(Math.hypot(Ap[0], Ap[1]), LEN.th + LEN.sh - 0.5), a0 = Math.atan2(Ap[1], Ap[0]) * 180 / Math.PI, c = (LEN.th * LEN.th + d * d - LEN.sh * LEN.sh) / (2 * LEN.th * d), al = Math.acos(Math.max(-1, Math.min(1, c))) * 180 / Math.PI, th = a0 - al, K = add([0, 0], th, LEN.th); return [th, Math.atan2(Ap[1] - K[1], Ap[0] - K[0]) * 180 / Math.PI]; } var a = one(A), b = one(A2 || [A[0] - 7, A[1]]); o.th1 = a[0]; o.sh1 = a[1]; o.th2 = b[0]; o.sh2 = b[1]; return o; }
function reachP(P, X, Y, arm) { var o = {}; for (var k in P) o[k] = P[k]; var S = joints(P).S, dx = X - S[0], dy = Y - S[1], d = Math.min(Math.hypot(dx, dy), LEN.ua + LEN.fa - 0.5), a0 = Math.atan2(dy, dx) * 180 / Math.PI, c = (LEN.ua * LEN.ua + d * d - LEN.fa * LEN.fa) / (2 * LEN.ua * d), al = Math.acos(Math.max(-1, Math.min(1, c))) * 180 / Math.PI, ua = a0 + al, E_ = add(S, ua, LEN.ua), fa = Math.atan2(S[1] + Math.sin(a0 * Math.PI / 180) * d - E_[1], S[0] + Math.cos(a0 * Math.PI / 180) * d - E_[0]) * 180 / Math.PI; o["ua" + (arm || 1)] = ua; o["fa" + (arm || 1)] = fa; return o; }
var FEET = (FY - 13 - HIPW) / MS;
var PSCROLL = legIK({ tr: -70, ua1: 62, fa1: -28, ua2: 66, fa2: -20, hd: 22 }, [45, FEET]);
var PSITF = legIK({ tr: -84, ua1: 70, fa1: 8, ua2: 74, fa2: 12, hd: 4 }, [45, FEET]);
var STANDY = FY - 13 - 90 * MS;
function man(x, y, P, o) { o = o || {}; o.who = o.who || "hm"; if (o.ft1 == null && o.flat !== 0) { o.ft1 = 0; o.ft2 = 0; } return person(x, y, o.s || MS, P, o); }
// ── الحمام ──
function room(t, o) {
  o = o || {}; var s = R(-600, -600, 1840, FY + 600, "#efe5cd", 0), g = "";
  for (var y = FY - 416, r = 0; y < FY; y += 52, r++) for (var x = -620 + (r % 2) * 52; x < 1240; x += 104) g += R(x, y, 104, 52, r === 0 ? "#cf8f6d" : "#e8d9c3", 1);
  s += g + R(-600, FY - 428, 1840, 14, "#b9764f", 2);
  s += R(-600, FY, 1840, 700, "#c9bfae", 0) + '<rect x="-600" y="' + FY + '" width="1840" height="700" fill="url(#hatch)" opacity=".3"/>' + line(-600, FY, 1240, FY, INK, 3);
  if (o.shelf !== 0) s += R(410, 330, 190, 14, WOODC, 2.4, 3) + R(430, 268, 34, 62, "#8fb7a8", 2.2, 6) + R(438, 254, 18, 16, "#f8f2e4", 2, 3) + R(478, 284, 44, 46, "#e6b35a", 2.2, 5) + '<path d="M560 330 C556 300 540 290 534 276 M560 330 C560 296 562 284 566 262 M560 330 C566 300 582 296 590 280" stroke="#5f8a4a" stroke-width="7" fill="none" stroke-linecap="round"/>' + R(544, 306, 32, 24, "#b9764f", 2.2, 4);
  if (o.roll !== 0) s += R(500, 640, 12, 30, "#8a8f92", 2, 3) + circle(506, 684, 30, "#fbf8f0", false, 2.4) + circle(506, 684, 9, "#c9a680", false, 2) + R(524, 684, 12, 62 + 4 * Math.sin(t * 2), "#fbf8f0", 2);
  return s;
}
function wc(x) {   // قاعدة من الجنب، الوش لليمين
  var y = FY, s = R(x - 142, y - 318, 78, 178, CERA, 2.8, 12) + R(x - 150, y - 332, 94, 20, CERA, 2.6, 8) + E(x - 103, y - 334, 14, 5, "#a9b0b3", 2) + R(x - 142, y - 156, 70, 60, CERAD, 2.2, 6);
  s += shape("M" + f(x - 74) + " " + y + " L" + f(x + 26) + " " + y + " C" + f(x + 24) + " " + f(y - 34) + " " + f(x + 86) + " " + f(y - 50) + " " + f(x + 92) + " " + f(y - 102) + " L" + f(x - 92) + " " + f(y - 102) + " C" + f(x - 90) + " " + f(y - 60) + " " + f(x - 66) + " " + f(y - 40) + " " + f(x - 74) + " " + y + " Z", CERA, false, 2.8) + '<path d="M' + f(x - 60) + " " + f(y - 30) + " C" + f(x - 50) + " " + f(y - 76) + " " + f(x + 30) + " " + f(y - 60) + " " + f(x + 66) + " " + f(y - 90) + '" stroke="' + CERAD + '" stroke-width="5" fill="none"/>';
  return s + R(x - 96, y - 116, 196, 16, "#fbfaf5", 2.6, 8);
}
function sitScene(x, t, o) { o = o || {}; var P = o.P || PSCROLL; return wc(x) + man(x - 4, HIPW, P, { hold: o.noPhone ? "" : handPhone(P, t, 1), eyes: o.eyes, mouth: o.mouth }); }
// ══ المقطع الأمامي للحوض ══ (0,0) فتحة الشرج، فوق = سالب
// o: seat ("chair"|"wc")، sag (نزول النص)، sw (تورم 0..1)، pool (تجمع الدم)، vessels، glow، zoomed
function mir(inner) { return inner + '<g transform="scale(-1 1)">' + inner + '</g>'; }
function sec(cx, cy, sc, t, o) {
  o = o || {}; var sag = o.sag || 0, sw = clamp(o.sw || 0), flat = o.seat === "chair" ? 1 : 0, by = 70, s = "", hB = 78 - flat * 6;
  if (o.seat === "wc") {   // الحوض السيراميك تحت
    s += shape("M-290 " + (by + 22) + " C-280 300 -120 330 0 330 C120 330 280 300 290 " + (by + 22) + " L232 " + (by + 22) + " C222 240 110 280 0 280 C-110 280 -222 240 -232 " + (by + 22) + " Z", CERA, true, 3);
    s += '<path d="M-172 240 C-110 ' + f(276) + ' 110 276 172 240 Z" fill="' + WATER + '" stroke="' + INK + '" stroke-width="2"/>' + line(-90 + 10 * Math.sin(t * 2), 252, -30 + 10 * Math.sin(t * 2), 252, "#fff", 3);
  }
  var half = "M0 -430 L262 -430 C250 -330 268 -240 282 -120 C292 -20 268 " + f(hB) + " 190 " + f(hB) + " L" + f(flat ? 60 : 120) + " " + f(hB + sag * 0.35) + " C" + f(50 - flat * 20) + " " + f(hB + sag) + " 22 " + f(44 + sag + flat * 16) + " 12 " + f(4 + sag * 0.7) + " L0 " + f(4 + sag * 0.7) + " Z";
  s += mir('<path d="' + half + '" fill="' + BODYC + '"/><path d="' + half.replace(/^M0 -430 L262/, "M262").replace(/ L0 [-\d.]+ Z$/, "") + '" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>');
  s += mir(shape("M238 -400 C230 -310 250 -230 262 -120 C268 -40 250 50 190 56 C130 58 96 40 74 0 C100 -40 130 -90 150 -170 C176 -250 190 -330 196 -400 Z", FATC, false, 1.6) + '<path d="M236 -300 q-16 12 -30 0 M250 -180 q-24 14 -46 0 M246 -60 q-30 16 -60 0 M216 10 q-30 14 -56 0" stroke="#d9b888" stroke-width="2.4" fill="none"/>');
  // العضم: الحوض وعضمة القعدة
  s += mir(shape("M232 -430 C214 -350 190 -300 168 -250 C158 -210 176 -170 172 -120 C170 -70 162 -30 142 -18 C118 -14 108 -40 112 -80 C116 -120 104 -160 108 -210 C116 -280 150 -340 162 -430 Z", BONEC, true, 2.6) + circle(146, -170, 17, "#e2d6b8", false, 2));
  // عضلة قاع الحوض
  s += mir('<path d="M108 -170 C92 -110 66 -78 38 -64" stroke="' + INK + '" stroke-width="21" fill="none" stroke-linecap="round"/><path d="M108 -170 C92 -110 66 -78 38 -64" stroke="#b9564c" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M100 -140 L88 -148 M82 -108 L70 -116 M60 -84 L52 -94" stroke="#e8a59b" stroke-width="2.4"/>');
  // المستقيم
  var q = sag * 0.6, bul = 13 * sw, wl = "M84 -430 C96 -330 92 -220 60 -150 C44 -118 " + f(42 + bul) + " -96 " + f(40 + bul) + " -60 C" + f(38 + bul) + " -30 32 -10 24 " + f(4 + q) + " L0 " + f(4 + q) + " L0 -430 Z";
  s += mir('<path d="' + wl + '" fill="' + RECT + '"/>') + mir(P_("M84 -430 C96 -330 92 -220 60 -150 C44 -118 " + f(42 + bul) + " -96 " + f(40 + bul) + " -60 C" + f(38 + bul) + " -30 32 -10 24 " + f(4 + q), INK, 2.8));
  s += mir('<path d="M60 -430 C70 -330 68 -230 40 -160 C24 -124 5 -110 3 -70 L3 ' + f(4 + q) + ' L0 ' + f(4 + q) + ' L0 -430 Z" fill="' + LUM + '" stroke="none"/>') + mir(P_("M60 -430 C70 -330 68 -230 40 -160 C24 -124 5 -110 3 -70 L3 " + f(4 + q), "#a8584f", 2));
  s += mir(P_("M52 -300 C36 -296 26 -290 18 -280 M50 -210 C36 -206 26 -200 20 -192", "#c98478", 4));
  // عروق واصلة للوسايد
  var A = [[74, -430], [80, -330], [72, -230], [48, -150], [27, -104], [22, -70]], vs = o.vessels == null ? 1 : o.vessels;
  if (vs > 0) {
    s += mir(op(vs, tube(A, 6 + 5 * sw + 3 * (o.pool || 0), mix("#b8483e", VEIN, 0.35 + 0.5 * sw)) + P_("M79 -340 q12 16 8 34 M70 -226 q14 14 8 34 M52 -158 q14 6 16 24", VEIN, 3.4)));
    var pool = o.pool || 0, inner = ""; for (var i = 0; i < 9; i++) { var p = (t * (0.32 + 0.12 * pool) + i / 9) % 1, c = along(A, p); inner += circle(c[0], c[1], 3.6 + 1.2 * pool, "#e0424b", false, 1); if (pool < 0.4) { c = along(A, 1 - p); inner += circle(c[0] + 7, c[1] + 2, 2.8, "#7d5aa6", false, 1); } } s += mir(op(vs, inner));
  }
  // الوسايد
  var pu = 1 + (0.03 + 0.05 * sw) * Math.sin(t * 5), rx = (11 + 17 * sw) * pu, ry = (25 + 15 * sw) * pu, cc = mix("#d9666a", "#7b3f70", 0.15 + 0.7 * Math.max(sw, (o.pool || 0) * 0.35)), cu = "";
  if (o.glow) cu += '<ellipse cx="' + f(18 + 6 * sw) + '" cy="-58" rx="' + f(rx + 16) + '" ry="' + f(ry + 16) + '" fill="#ffb347" opacity="' + f(o.glow * (0.35 + 0.25 * Math.sin(t * 6))) + '"/>';
  cu += E(17 + 8 * sw, -58 + 8 * sw, rx, ry, cc, 2.4) + P_("M" + f(12 + 4 * sw) + " " + f(-58 - ry * 0.5) + " q" + f(rx * 0.7) + " " + f(ry * 0.25) + " 0 " + f(ry * 0.5) + " q" + f(rx * 0.7) + " " + f(ry * 0.25) + " 0 " + f(ry * 0.5), "#f0a9a4", 2.2);
  if (o.pool) for (var j = 0; j < 7; j++) cu += op(o.pool, circle(17 + 8 * sw + (hash(j) - 0.5) * rx * 1.1, -58 + 8 * sw + (hash(j + 9) - 0.5) * ry * 1.3 + Math.sin(t * 3 + j) * 1.5, 3, "#e0424b", false, 0.8));
  if (sw > 0.75) cu += E(19, 10 + q, 15 * (sw - 0.75) * 4 * pu, 17 * (sw - 0.75) * 4 * pu, cc, 2.4);
  s += mir(cu);
  // القعدة
  if (o.seat === "chair") s += R(-310, by + 6, 620, 34, WOODC, 3, 6) + '<rect x="-310" y="' + (by + 6) + '" width="620" height="34" fill="url(#hatch)" opacity=".5"/>' + R(-280, by + 40, 34, 190, WOODC, 3) + R(246, by + 40, 34, 190, WOODC, 3);
  if (o.seat === "wc") s += mir(R(112, by + 5, 196, 34, "#fdfcf8", 3, 17));
  return G(cx, cy, sc, s);
}
function supp(cx, cy, sc, t, xs, k) { var s = ""; xs.forEach(function (x, i) { var b = 8 * Math.sin(t * 5 + i); s += arrow(x, 225 + b, x, 125 + b, OLIVE, 13, ease((k - i * 0.12) / 0.4)); }); return G(cx, cy, sc, s); }
function lens(cx, cy, r, k, inner) { return inset(cx, cy, r, inner, k); }

// ══════════ المشاهد ══════════
// 0
shot(0, camMove([310, 610, 1.0], [330, 640, 1.3]), function (u, d, t) {
  var h = ease((u - cue(0, "بتأذي") + 0.2) / 0.4), s = room(t) + clock(150, 330, 58, 4 + u * 2, t) + sitScene(270, t);
  if (h > 0) s += op(h * (0.55 + 0.35 * Math.sin(t * 8)), '<circle cx="262" cy="' + f(HIPW + 4) + '" r="66" fill="url(#glowO)"/>') + op(h, ring(262, HIPW + 4, 48 + 4 * Math.sin(t * 8), t, 1));
  return s + warnT(478, 470, (u - 0.1) / 0.4, t);
});
// 1
shot(1, camMove([320, 580, 1.0], [320, 580, 1.04]), function (u, d, t) {
  var a = cue(1, "تفتح"), b = cue(1, "وفجأة"), m = u < a ? 5 * ease((u - 0.4) / 0.8) : lerp(5, 30, ease((u - a) / (b - a + 0.4)));
  var s = paper() + clock(320, 380, 165, m, t, m > 12 ? ORANGE : OLIVE) + nb(ar(Math.round(m)) + (m > 10.5 ? " دقيقة" : " دقايق"), 320, 640, 1, 32);
  s += phone(170, 880, 128, t * (u > a ? 1.7 : 0.6)) + G(450, 985, 1, person(0, -60, 2.0, PSCROLL, { who: "hm", hold: handPhone(PSCROLL, t, 1), ft1: 0, ft2: 0 }));
  if (u > b) s += sparks(320, 380, t, ease((u - b) / 0.3), 10, 250);
  return s;
});
// 2
shot(2, camMove([300, 640, 1.1], [300, 660, 1.2]), function (u, d, t) {
  var k = (u - cue(2, "جوه") + 0.15) / 0.4, s = room(t, { shelf: 0, roll: 0 }) + op(ease(k), line(196, HIPW + 6, 400, 440, INK, 4, ' stroke-dasharray="9 7"')) + sitScene(200, t);
  s += op(ease(k), '<circle cx="196" cy="' + f(HIPW + 6) + '" r="32" fill="#fff" fill-opacity=".25" stroke="' + INK + '" stroke-width="4"/>');
  s += lens(425, 445, 128, k, R(-140, -140, 280, 280, "#f8f2e4", 0) + sec(0, 50, 0.42, t, { sag: 10 }));
  return s + qMark(190, 330, k - 0.6, t, 0.9);
});
// 3
shot(3, camMove([320, 570, 1.0], [320, 570, 1.06]), function (u, d, t) {
  var s = paper() + sec(320, 635, 0.86, t, { seat: "chair", vessels: 0.5 }) + supp(320, 635, 0.86, t, [-200, -100, 0, 100, 200], (u - cue(3, "بيسند") + 0.1) / 1);
  return s + tag("كرسي عادي", 320, 180, u / 0.4 + 0.05, BLUE, 40) + tag("كله مسنود", 320, 930, (u - cue(3, "كله")) / 0.4, OLIVE, 42);
});
// 4
shot(4, camMove([320, 570, 1.0], [320, 600, 1.12]), function (u, d, t) {
  var a = cue(4, "مفتوحة"), b = cue(4, "متعلقة"), sg = 26 * ease((u - a) / 1.4) + 2 * Math.sin(t * 3), s = paper() + sec(320, 612, 0.86, t, { seat: "wc", sag: sg, vessels: 0.5 }) + supp(320, 612, 0.86, t, [-210, 210], (u - 0.3) / 0.6);
  s += op(ease((u - a) / 0.4), P_("M226 690 V734 M414 690 V734 M232 714 H408", ORANGE, 4, ' stroke-dasharray="9 7"'));
  s += tag("مفتوحة من النص", 320, 945, (u - a - 0.2) / 0.4, ORANGE, 38);
  if (u > b) for (var i = 0; i < 3; i++) s += arrow(276 + i * 44, 760 + 6 * Math.sin(t * 6), 276 + i * 44, 812 + 6 * Math.sin(t * 6), ORANGE, 7, ease((u - b - i * 0.1) / 0.3));
  return s + tag("قاعدة الحمام", 320, 190, u / 0.4 + 0.05, BLUE, 40);
});
// 5
shot(5, camMove([320, 540, 1.0], [320, 560, 1.12]), function (u, d, t) {
  var a = cue(5, "وسايد"), b = cue(5, "أوعية"), c = cue(5, "بتساعدك"), s = paper() + sec(320, 730, 1.5, t, { glow: ease((u - a) / 0.4) });
  s += ptag(320, 400, 320, 270, "المستقيم", OLIVE, (u - 0.4) / 0.6, 34) + ptag(296, 648, 150, 540, "وسايد", ORANGE, (u - a) / 0.6, 38) + ptag(408, 465, 470, 545, "أوعية دموية", VEIN, (u - b) / 0.6, 27);
  if (u > c) { var z = 10 * Math.abs(Math.sin(t * 3)); s += arrow(190, 645, 262 + z, 645, OLIVE, 11, ease((u - c) / 0.4)) + arrow(450, 645, 378 - z, 645, OLIVE, 11, ease((u - c) / 0.4)); }
  return s + tag("بتساعدك تتحكم", 320, 940, (u - c - 0.2) / 0.4, OLIVE, 40);
});
// 6
shot(6, camMove([320, 570, 1.08], [320, 600, 1.16]), function (u, d, t) {
  var a = cue(6, "الدم"), p = ease((u - 0.8) / (d - 1.2)), s = paper() + sec(320, 730, 1.5, t, { pool: p, sw: 0.18 * p });
  for (var i = 0; i < 2; i++) s += arrow(i ? 500 : 140, 420 + 10 * Math.sin(t * 5), i ? 500 : 140, 560 + 10 * Math.sin(t * 5), "#b8483e", 13, ease((u - a) / 0.5));
  return s + clock(500, 260, 72, lerp(5, 25, ease(u / d)), t) + tag("الدم بيتجمع", 320, 935, (u - a - 0.5) / 0.4, ORANGE, 42);
});
// 7
shot(7, camMove([320, 580, 1.12], [320, 600, 1.2]), function (u, d, t) {
  var c = cue(7, "وإنت"), st = 0.18; for (var i = 0; i < 4; i++) st += 0.17 * ease((u - 0.15 - i * c / 4.2) / 0.3);
  var s = paper() + sec(320, 700, 1.5, t, { pool: 1, sw: Math.min(st, 0.74) });
  if (u > c - 0.2) s += lens(452, 330, 128, (u - c + 0.2) / 0.4, R(-140, -140, 280, 280, "#dceaf0", 0) + G(-108, 212, 1, person(0, 0, 2.7, PSCROLL, { who: "hm", hold: handPhone(PSCROLL, t, 1) })));
  return s + tag("بتتنفخ…", 170, 920, (u - 0.2) / 0.4, ORANGE, 42);
});
// 8
shot(8, camMove([320, 590, 1.18], [320, 560, 1.02]), function (u, d, t) {
  var n = cue(8, "البواسير"), s = paper() + sec(320, 700, 1.5, t, { pool: 1, sw: 0.74 + 0.26 * ease(u / 0.8), glow: 1 });
  s += sparks(320, 640, t, ease((u - 0.4) / 0.4), 10, 170);
  return s + op(ease((u - n) / 0.3), line(370, 640, 440, 330, INK, 3)) + nb("البواسير", 400, 290, (u - n + 0.1) / 0.4, 46);
});
// 9
function dropD(x, y, s) { return dropS(x, y, s, "#c8323a"); }
shot(9, camMove([320, 570, 1.0], [320, 570, 1.05]), function (u, d, t) {
  var P = legIK({ tr: -78, ua1: 0, fa1: 0, ua2: 60, fa2: 20, hd: 14 }, [6, 87], [-10, 87]); P = reachP(P, -15, -6, 1);
  var w = 2 * Math.sin(t * 16), s = room(t, { shelf: 0, roll: 0 }) + man(170 + w, FY - 13 - 87 * MS, P, { eyes: 0, mouth: 1 }) + op(0.6 + 0.3 * Math.sin(t * 8), '<circle cx="' + f(140) + '" cy="' + f(FY - 13 - 85 * MS) + '" r="60" fill="url(#glowO)"/>');
  [["وجع", "بوجع"], ["هرش", "وهرش،"], ["نقط دم", "نقط"]].forEach(function (q, i) {
    var k = (u - cue(9, q[1]) + 0.1) / 0.4, ic = i === 0 ? shape("M10 -44 L-24 8 L-2 8 L-12 46 L26 -10 L2 -10 Z", GOLD, false, 3) : i === 1 ? P_("M-34 -26 q10 14 0 28 q-10 14 0 28 M-10 -30 q10 14 0 28 q-10 14 0 28 M14 -26 q10 14 0 28 q-10 14 0 28", ORANGE, 7) : dropD(-16, -4 + 8 * Math.sin(t * 4), 0.8) + dropD(20, 14 + 8 * Math.sin(t * 4 + 1), 0.6);
    s += pbub(470, 290 + i * 210, k, card(-130, -85, 260, 170) + G(-70, 0, 1, ic, i === 0 ? 5 * Math.sin(t * 9) : 0) + T(q[0], 48, 14, i === 2 ? 38 : 44, INK, 900));
  });
  return s;
});
// 10
function pIcon(x, y, s, col) { return G(x, y, s, circle(0, -44, 13, col, false, 2) + shape("M-19 0 L-16 -24 C-14 -31 14 -31 16 -24 L19 0 Z", col, false, 2)); }
shot(10, camMove([320, 560, 1.08], [320, 570, 1.0]), function (u, d, t) {
  var a = cue(10, "سألت"), n = Math.round(125 * ease((u - 1.2) / (a + 0.6 - 0.6))), s = paper();
  for (var i = 0; i < n; i++) s += pIcon(68 + (i % 14) * 38.8, 455 + Math.floor(i / 14) * 58 + 2 * Math.sin(t * 4 + i), 0.82, i % 3 ? "#8fa7c4" : "#e0a56e");
  s += nb("٢٠٢٥", 180, 220, (u - 0.4) / 0.4, 40) + tag("دراسة أمريكية", 440, 218, (u - cue(10, "دراسة")) / 0.4, BLUE, 32);
  s += tag(ar(n) + " شخص", 320, 330, (u - 1.2) / 0.3, INK, 44);
  return s + phone(320, 985, 38, t, null, 8 * Math.sin(t * 3));
});
// 11
shot(11, camMove([320, 560, 1.0], [320, 560, 1.05]), function (u, d, t) {
  var a = cue(11, "أعلى"), k1 = ease((u - 0.2) / 0.7), k2 = ease((u - 0.2) / 0.7) + 0.46 * ease((u - a) / 0.8), H = 330, by = 850, s = paper();
  s += line(80, by, 570, by, INK, 4) + R(130, by - H * k1, 150, H * k1, "#9db58a", 3, 5) + R(360, by - H * k2, 150, H * k2, "#c4532c", 3, 5) + '<rect x="360" y="' + f(by - H * k2) + '" width="150" height="' + f(H * k2) + '" fill="url(#hatch)" opacity=".4"/>';
  s += line(110, by - H, 560, by - H, INK, 3, ' stroke-dasharray="10 8"') + T("من غيره", 205, by + 50, 36, INK, 900) + T("بالموبايل", 435, by + 50, 36, INK, 900) + phone(435, by - 110, 74, t);
  s += tag("احتمال البواسير", 320, 200, u / 0.4 + 0.02, BLUE, 38) + nb("+٤٦٪", 435, 312 + 5 * Math.sin(t * 5), (u - a - 0.3) / 0.4, 46);
  return s;
});
// 12
function grid100(x, y, n, col, k) { var s = ""; for (var i = 0; i < 100; i++) { var on = i < n * k; s += circle(x + (i % 10) * 25, y - Math.floor(i / 10) * 32, 10, on ? col : "#ded3ba", false, 1.8); } return s; }
shot(12, camMove([320, 560, 1.0], [320, 560, 1.04]), function (u, d, t) {
  var b = cue(12, "مقابل"), s = paper(), k = ease((u - 0.2) / 1.2), j = ease((u - b) / 0.9);
  s += tag("أكتر من ٥ دقايق", 320, 200, u / 0.4 + 0.02, BLUE, 38) + line(320, 280, 320, 940, INK, 2, ' stroke-dasharray="8 8"');
  s += phone(478, 345, 52, t) + grid100(366, 740, 37, ORANGE, k) + nb(ar(Math.round(37 * k)) + "٪", 478, 830, u / 0.4 + 0.1, 40) + T("بالموبايل", 478, 920, 36, INK, 900);
  s += phone(165, 345, 52, t) + crossMark(165, 345, 0.8, 1) + grid100(52, 740, 7, OLIVE, j) + nb(ar(Math.round(7 * j)) + "٪", 165, 830, (u - b) / 0.4, 40) + T("من غيره", 165, 920, 36, INK, 900);
  return s;
});
// 13
shot(13, camMove([320, 560, 1.0], [320, 540, 1.1]), function (u, d, t) {
  var c = cue(13, "بينسيك"), s = paper(), k = ease((u - c + 0.7) / 0.5), scr = R(-95, -198, 190, 396, "#22303a", 0, 10);
  if (k > 0) { for (var i = 0; i < 4; i++) scr += '<circle r="' + f(((t * 60 + i * 25) % 100)) + '" fill="none" stroke="#8fc3dc" stroke-width="3" opacity=".7"/>'; } else scr = null;
  s += phone(320, 560, 216, t, scr, 2 * Math.sin(t * 2));
  if (k > 0) for (var j = 0; j < 6; j++) { var p = (t * 0.45 + j / 6) % 1, a = j * 1.047 + p * 2.4, r = 330 * (1 - p); s += op(k, clock(320 + Math.cos(a) * r, 560 + Math.sin(a) * r * 1.1, Math.max(3, 52 * (1 - p * 0.85)), 5 + p * 40, t)); }
  if (k < 1) s += op(1 - k, tag("مش الموبايل نفسه", 320, 235, (u - cue(13, "مش")) / 0.4, OLIVE, 38));
  return s + tag("بينسيك الوقت!", 320, 930, (u - c) / 0.4, ORANGE, 46);
});
// 14: مقطع الفخد على حرف القاعدة
shot(14, camMove([320, 570, 1.0], [340, 590, 1.14]), function (u, d, t) {
  var a = cue(14, "بيضغط"), n = cue(14, "أعصاب"), k = ease((u - a) / 0.6), pr = (22 + 4 * Math.sin(t * 5)) * k, X = 330, s = paper();
  s += R(-100, 330, 190, 60, "#7fae9b", 0) ;
  var th = "M-60 330 C120 300 330 330 470 360 C560 380 580 440 566 520 L560 1150 L420 1150 C436 760 430 660 410 610 C392 " + f(606 - pr * 0.3) + " 370 " + f(606 - pr) + " " + X + " " + f(606 - pr) + " C290 " + f(606 - pr) + " 270 626 220 628 C100 640 0 640 -60 640 Z";
  s = paper() + shape("M-60 640 L-60 1100 L240 1100 C300 1000 372 860 380 676 L-60 676 Z", CERA, true, 3) + shape(th, BODYC, false, 3) + '<path d="' + th + '" fill="url(#hatch)" opacity=".15"/>';
  s += shape("M-60 420 C120 410 300 420 440 430 C480 410 520 430 516 470 C512 500 500 510 500 540 L496 1150 L452 1150 L450 540 C440 500 420 486 400 476 C260 466 100 466 -60 470 Z", BONEC, true, 2.6);
  var N = [[-60, 560], [120, 562], [240, 566], [X, 568 - pr * 0.9], [410, 560], [446, 620], [440, 760], [440, 1150]];
  s += tube(N, 13, "#f0c64a");
  for (var i = 0; i < 9; i++) { var p = (t * 0.4 + i / 9) % 1, q = along(N, p); if (p < 0.5 || k < 0.4) s += circle(q[0], q[1], 7, "#fff6c9", false, 2); }
  s += R(-60, 634 - pr * 0.2, 440, 44, "#fdfcf8", 3, 21);
  s += arrow(X - 60, 830, X - 60, 712, ORANGE, 14, k) + sparks(X, 568, t, k, 8, 76);
  s += ptag(150, 563, 150, 790, "العصب", "#a87c12", (u - n + 0.3) / 0.6, 42) + ptag(190, 440, 190, 270, "عضمة الفخد", GREY, (u - 0.3) / 0.6, 30);
  return s + ptag(368, 658, 262, 925, "حرف القاعدة", BLUE, (u - cue(14, "حرف")) / 0.6, 34);
});
// 15
shot(15, camMove([320, 600, 1.0], [320, 600, 1.05]), function (u, d, t) {
  var b = cue(15, "ولو"), c = cue(15, "ممكن"), s = room(t, { roll: 0, shelf: 0 }), k = ease((u - b) / 0.5);
  if (k < 0.5) { var J = joints(PSCROLL); s += sitScene(230, t) + sparks(226 + (J.K1[0] + J.A1[0]) / 2 * MS, HIPW + (J.K1[1] + J.A1[1]) / 2 * MS, t, ease(u / 0.4), 9, 96) + tag("بتنمّل", 500, 560, (u - cue(15, "بتنمّل") + 0.1) / 0.4, ORANGE, 42); }
  else {
    var f_ = ease((u - c + 0.2) / 0.6), wob = Math.sin(t * 9) * 4 * (1 - f_), P = lerpPose({ tr: -84 + wob, th1: 84, sh1: 98, th2: 100, sh2: 104, ua1: 20, fa1: -20, ua2: 170, fa2: 200, hd: 8 }, { tr: -52, th1: 60, sh1: 128, th2: 118, sh2: 150, ua1: -38, fa1: -58, ua2: -160, fa2: -140, hd: -14 }, f_), JJ = joints(P);
    s += wc(170) + man(330 + 30 * f_, FY - 13 - JJ.A1[1] * MS, P, { mouth: 1, ft1: 10 * f_, ft2: 50 * f_ }) + sparks(330 + JJ.K1[0] * MS, FY - 90, t, 1, 8, 80);
    s += warnT(530, 330, (u - c) / 0.4, t);
  }
  return s;
});
// 16: الموبايل على رف بره
function doorBg(t) {
  var s = R(-600, -600, 1840, FY + 600, "#d9dfd0", 0) + '<rect x="-600" y="-600" width="1840" height="1530" fill="url(#grid)" opacity=".5"/>' + R(-600, FY - 26, 1840, 26, "#f8f2e4", 2.4) + R(-600, FY, 1840, 700, "#c79a68", 0) + '<rect x="-600" y="' + FY + '" width="1840" height="700" fill="url(#hatch)" opacity=".35"/>' + line(-600, FY, 1240, FY, INK, 3);
  s += R(376, 230, 260, 700, WOODC, 3) + clipR(396, 250, 220, 680, R(396, 250, 220, 680, "#efe5cd", 0) + R(396, 560, 220, 370, "#e8d9c3", 2) + G(150, 100, 0.86, wc(410)), 0) + R(396, 250, 220, 680, "none", 3);
  return s + R(616, 236, 60, 694, "#cda06c", 3) + circle(628, 610, 9, GOLD, false, 2) + tag("WC", 506, 190, 1, BLUE, 32);
}
shot(16, camMove([320, 580, 1.0], [310, 600, 1.08]), function (u, d, t) {
  var a = cue(16, "بره") - 0.1, k = ease((u - 0.5) / (a - 0.6)), X = 250, Y = STANDY, s = doorBg(t) + R(40, 640, 180, 18, WOODC, 2.6, 4) + P_("M62 658 L62 710 L100 658 M198 658 L198 710 L160 658", INK, 4);
  var hx = lerp(-36, -34, k), hy = lerp(-82, -21, k), P = reachP({ tr: -88, th1: 92, sh1: 90, th2: 86, sh2: 90, ua1: 80, fa1: 80, ua2: 92, fa2: 96, hd: 6 }, -hx, hy, 1), done = u > a;
  if (done) P = lerpPose(P, { tr: -90, th1: 92, sh1: 90, th2: 86, sh2: 90, ua1: 92, fa1: 80, ua2: 92, fa2: 96, hd: 0 }, ease((u - a) / 0.4));
  s += man(X, Y, P, { flip: 1, hold: done ? "" : handPhone(P, t, 0) });
  if (done) s += phone(130, 596, 42, t, R(-18, -36, 36, 72, "#22303a", 0, 3)) + T("z", 170 + 6 * Math.sin(t * 2), 530, 40, BLUE, 900) + T("z", 196 + 6 * Math.sin(t * 2), 490, 28, BLUE, 900) + check(130, 420, (u - a - 0.2) / 0.4);
  return s;
});
// 17
shot(17, camMove([320, 590, 1.0], [320, 600, 1.05]), function (u, d, t) {
  var b = cue(17, "ولو"), g = cue(17, "قوم"), k = ease((u - g) / 0.6), s = room(t, { shelf: 0 }) + wc(200), left = 5 * clamp((u - 0.4) / (b - 0.4));
  var JS = joints(PSITF), P = lerpPose(PSITF, { tr: -90, th1: 91, sh1: 90, th2: 86, sh2: 90, ua1: 92, fa1: 80, ua2: 92, fa2: 96, hd: 0 }, k);
  s += man(lerp(196, 318, k), FY - 13 - joints(P).A1[1] * MS, P, {}) + clock(490, 345, 96, left, t, left > 4.9 ? ORANGE : OLIVE) + nb(ar(Math.floor(left)) + " دقايق", 490, 498, u / 0.4, 28);
  if (u > g) s += arrow(110, 640, 110, 470, OLIVE, 14, ease((u - g) / 0.4));
  return s + tag("مفيش نتيجة؟ قوم", 240, 180, (u - b) / 0.4, OLIVE, 32);
});
// 18
shot(18, camMove([320, 600, 1.0], [320, 620, 1.08]), function (u, d, t) {
  var by = 860, s = paper() + R(-600, by, 1840, 600, "#c79a68", 0) + '<rect x="-600" y="' + by + '" width="1840" height="600" fill="url(#hatch)" opacity=".35"/>' + line(-600, by, 1240, by, INK, 3), lv = ease((u - 0.1) / 1.2), b = cue(18, "خضار"), wv = 5 * Math.sin(t * 5);
  if (lv < 0.98) s += R(134, 180, 16, by - 200, WATER, 1.6, 8);
  s += '<path d="M' + f(lerp(92, 72, lv)) + ' ' + f(by - 10 - 250 * lv + wv) + ' Q142 ' + f(by - 10 - 250 * lv - wv) + ' ' + f(lerp(192, 212, lv)) + ' ' + f(by - 10 - 250 * lv + wv) + ' L190 ' + (by - 8) + ' L94 ' + (by - 8) + ' Z" fill="' + WATER + '" stroke="' + INK + '" stroke-width="2"/>' + P_("M66 " + (by - 310) + " L90 " + (by - 3) + " L194 " + (by - 3) + " L218 " + (by - 310), INK, 5);
  for (var i = 0; i < 5; i++) { var p = (t * 0.6 + i / 5) % 1; s += op(lv * (1 - p), circle(104 + i * 19, by - 20 - 210 * p * lv, 5, "#e6f4fa", false, 1.4)); }
  var fd = function (i, y) { var k = clamp((u - b - i * 0.16) / 0.35), q = k * k; return k <= 0 ? -400 : lerp(150, y, q) - (k >= 1 ? Math.abs(Math.sin(t * 2.4 + i)) * 4 : 0); };
  s += G(500, fd(2, by - 172), 1, '<path d="M0 60 C-10 30 -50 34 -64 4 C-90 -10 -70 -50 -44 -46 C-40 -80 20 -86 32 -56 C66 -64 84 -24 60 -4 C54 30 14 30 0 60 Z" fill="#6f9a3e" stroke="' + INK + '" stroke-width="3"/><path d="M0 60 C0 30 0 0 -2 -40 M0 26 L-34 -8 M0 20 L32 -10" stroke="#cfe0a0" stroke-width="5" fill="none"/>');
  s += G(360, fd(3, by - 164), 1, shape("M-6 66 C-30 20 -26 -20 -22 -50 L22 -50 C28 -20 22 30 -6 66 Z", "#e07a2e", true, 3) + P_("M-6 -50 q-20 -30 -26 -56 M0 -50 q0 -36 4 -62 M6 -50 q18 -24 30 -48", "#6f9a3e", 9), 24);
  s += G(320, fd(0, by - 98), 1, circle(0, 0, 46, "#c8463a", true, 3) + P_("M0 -40 l-18 -8 M0 -40 l18 -8 M0 -40 v-16", "#5f8a4a", 7)) + G(424, fd(1, by - 104), 1, circle(0, 0, 50, "#e9983a", true, 3) + circle(0, -34, 5, "#5f8a4a", false, 1.6)) + G(530, fd(4, by - 96), 1, circle(0, 0, 44, "#8fb04f", true, 3) + P_("M0 -36 q4 -18 18 -24", "#6b4a2e", 6));
  s += shape("M262 " + (by - 74) + " H588 C580 " + (by - 10) + " 500 " + (by - 4) + " 425 " + (by - 4) + " C350 " + (by - 4) + " 270 " + (by - 10) + " 262 " + (by - 74) + " Z", "#f8f2e4", true, 3);
  return s + tag("أسهل بكتير", 400, 330, (u - cue(18, "أسهل")) / 0.4, OLIVE, 40);
});
// 19
shot(19, camMove([320, 580, 1.0], [320, 590, 1.05]), function (u, d, t) {
  var a = cue(19, "متقولش"), c = cue(19, "اكشف"), s;
  if (u < c - 0.1) {
    s = paper() + dropD(320, 420 + 10 * Math.sin(t * 5), 4.2 * pop(u / 0.4 + 0.1)) + circle(400, 330, 0.1, INK, false, 0);
    return s + tag("بواسير وخلاص", 320, 750, (u - a) / 0.4, INK, 46) + crossMark(320, 890, 2, (u - a - 0.6) / 0.35);
  }
  s = R(-600, -600, 1840, FY + 600, "#dfe6e0", 0) + R(-600, FY, 1840, 700, "#c9bfae", 0) + line(-600, FY, 1240, FY, INK, 3) + R(70, 260, 170, 200, "#fbf6ea", 3) + clipR(76, 266, 158, 188, sec(155, 385, 0.27, t, {})) ;
  s += R(400, 260, 150, 120, "#cfe3ea", 3) + line(475, 260, 475, 380, INK, 3);
  var st = function (x) { return R(x - 52, HIPW + 34, 104, 16, WOODC, 2.6, 4) + line(x - 40, HIPW + 50, x - 46, FY, INK, 7) + line(x + 40, HIPW + 50, x + 46, FY, INK, 7); };
  var DP = lerpPose(PSITF, reachP(PSITF, 46, -24, 1), 1), nod = 4 * Math.sin(t * 4); DP = reachP(DP, 44 + 3 * Math.sin(t * 11), -27, 1); DP.hd = 10 + nod;
  var MP = reachP(PSITF, 36, -36, 1); MP.hd = 4 - nod;
  s += st(120) + man(116, HIPW, MP, {}) + st(520) + person(524, HIPW, MS, DP, { who: "dr3", coat: 1, flip: 1, mouth: Math.sin(t * 10) > 0 ? 1 : 0, ft1: 0, ft2: 0 });
  s += R(238, HIPW - 66, 170, 16, WOODC, 3, 4) + R(314, HIPW - 50, 18, FY - HIPW + 50, WOODC, 3) + R(340, HIPW - 74, 58, 8, "#fbf8f0", 2);
  return s + tag("اكشف", 320, 200, (u - c) / 0.4, BLUE, 46);
});
// 20
function germ(x, y, s, t, i) { var g = ""; for (var j = 0; j < 8; j++) { var a = j * 0.785 + Math.sin(t * 3 + i) * 0.2; g += line(Math.cos(a) * 14, Math.sin(a) * 10, Math.cos(a) * 24, Math.sin(a) * 18, "#56702a", 3); } return G(x, y, s, g + E(0, 0, 18, 13, GERM, 2.4) + circle(-6, -3, 2.6, INK, false, 0) + circle(6, -3, 2.6, INK, false, 0) + P_("M-5 5 q5 4 10 0", INK, 2), 20 * Math.sin(t * 2 + i)); }
shot(20, camMove([320, 580, 1.0], [320, 580, 1.05]), function (u, d, t) {
  var a = cue(20, "ولقت"), b = cue(20, "بكتيريا"), s = paper(), pos = [[140, 440], [320, 440], [500, 440], [140, 730], [320, 730], [500, 730]], fnd = ease((u - a) / 0.5);
  pos.forEach(function (p, i) { var k = pop((u - 0.9 - i * 0.18) / 0.4), bad = i === 4; if (k <= 0) return; if (bad && fnd > 0) s += R(p[0] - 74, p[1] - 132, 148, 264, "#f3b08e", 0, 20); s += G(p[0], p[1], k, phone(0, 0, 112, t + i, bad && fnd > 0 ? R(-50, -101, 100, 202, mix("#6a9fb5", "#d7dfb0", fnd), 0, 6) : null)); });
  if (fnd > 0) for (var i = 0; i < 7; i++) s += op(fnd, germ([292, 346, 316, 290, 350, 312, 344][i] + 5 * Math.sin(t * 2 + i), 654 + i * 25, 0.9, t, i));
  var sc = clamp((u - 2) / (a - 2)), ph = sc * 5, i0 = Math.min(4, Math.floor(ph)), kk = ease(ph - i0), ord = [0, 1, 2, 5, 3, 4], q = u > a ? pos[4] : lp(pos[ord[i0]], pos[ord[i0 + 1]], kk);
  if (u > 1.9) s += G(q[0], q[1], 1, circle(0, 0, 96, "rgba(210,235,245,.22)", false, 0) + '<circle r="96" fill="none" stroke="' + INK + '" stroke-width="17"/><circle r="96" fill="none" stroke="#c9b27a" stroke-width="11"/>' + line(70, 70, 140, 146, INK, 26) + line(74, 74, 138, 144, WOODC, 19));
  s += tag("دراسة في بريطانيا", 320, 220, (u - cue(20, "دراسة")) / 0.4, BLUE, 38) + nb("١ من كل ٦", 200, 960, (u - cue(20, "واحد")) / 0.4, 40);
  return s + tag("بكتيريا", 490, 960, (u - b) / 0.4, GERM, 40);
});
// 21
shot(21, camMove([320, 620, 1.05], [330, 620, 1.14]), function (u, d, t) {
  var s = room(t, { roll: 0, shelf: 0 }), bx = 440, by = 690;
  s += R(370, 270, 170, 220, "#cfe3ea", 4, 14) + line(400, 330, 450, 290, "#fff", 6) + shape("M" + (bx - 100) + " " + by + " H" + (bx + 130) + " C" + (bx + 120) + " " + (by + 74) + " " + (bx + 60) + " " + (by + 84) + " " + (bx + 40) + " " + (by + 84) + " L" + (bx + 34) + " " + FY + " H" + (bx - 14) + " L" + (bx - 20) + " " + (by + 84) + " C" + (bx - 50) + " " + (by + 80) + " " + (bx - 94) + " " + (by + 60) + " " + (bx - 100) + " " + by + " Z", CERA, true, 3);
  s += P_("M" + (bx + 90) + " " + by + " V" + (by - 96) + " Q" + (bx + 90) + " " + (by - 124) + " " + (bx + 50) + " " + (by - 124) + " H" + (bx - 6) + " V" + (by - 104), INK, 21) + P_("M" + (bx + 90) + " " + by + " V" + (by - 96) + " Q" + (bx + 90) + " " + (by - 124) + " " + (bx + 50) + " " + (by - 124) + " H" + (bx - 6) + " V" + (by - 104), "#b9c0c4", 15);
  s += R(bx - 13, by - 102, 14, 104, WATER, 1.6, 6); for (var i = 0; i < 4; i++) s += line(bx - 6, by - 90 + ((t * 160 + i * 26) % 90), bx - 6, by - 78 + ((t * 160 + i * 26) % 90), "#fff", 3);
  var X = 285, r = 3 * Math.sin(t * 12), P = reachP(reachP({ tr: -80, th1: 92, sh1: 90, th2: 86, sh2: 90, ua1: 0, fa1: 0, ua2: 0, fa2: 0, hd: 16 }, (bx - 26 - X) / MS + r, (by - 52 - STANDY) / MS, 1), (bx - 26 - X) / MS - r, (by - 46 - STANDY) / MS, 2);
  s += man(X, STANDY, P, {}); for (var j = 0; j < 9; j++) { var p = (t * 0.5 + j / 9) % 1; s += op(1 - p, circle(bx - 26 + (hash(j) - 0.5) * 90, by - 46 - p * 150, 8 + 8 * hash(j + 3), "#f4fafc", false, 1.8)); }
  return s + sparkle(bx - 10, by - 60, t, ease((u - cue(21, "نضيف")) / 0.3), 6, 120) + tag("نضيف!", 170, 330, (u - cue(21, "نضيف")) / 0.4, OLIVE, 46);
});
// 22
shot(22, camMove([320, 560, 1.0], [320, 540, 1.2]), function (u, d, t) {
  var c = cue(22, "وتحطه"), k = ease((u - c) / 0.5), S = 7.4, X = 215, Y = 990, B = { tr: -90, th1: 90, sh1: 90, th2: 90, sh2: 90, ua1: 0, fa1: 0, ua2: 90, fa2: 90, hd: 0 };
  var hx = lerp(44, 27, k), hy = lerp(-56, -66, k), P = reachP(B, hx, hy, 1), s = paper() + '<circle cx="330" cy="430" r="330" fill="#e6b07a" opacity=".35"/>', px = X + (hx + 6) * S, py = Y + (hy - 12) * S;
  s += thin(person(X, Y, S, P, { who: "hm", eyes: 1, mouth: k > 0.8 ? 1 : 0, hold: G(hx + 6, hy - 10, 1, R(-3.6, -19, 7.2, 38, "#2f3338", 0.9, 2.4) + R(-4, -16, 2, 32, "#bfe3f5", 0), 5) }), 0.5);
  for (var i = 0; i < 8; i++) { var q = (t * 0.5 + i / 8) % 1, on = k > 0.6; s += germ(on ? lerp(px - 24, X + 18 * S, q) : px + 6 + 8 * Math.sin(t * 2 + i), py - 100 + i * 30 + (on ? 10 * Math.sin(q * 6) : 0), 0.85, t, i); }
  s += tag("نفس الموبايل!", 330, 215, (u - cue(22, "نفس")) / 0.4, ORANGE, 40);
  return s + sparks(X + 12 * S, Y - 80 * S, t, ease((u - c - 0.5) / 0.3), 12, 250);
});
// 23: مشهد المتابعة
shot(23, camMove([320, 540, 1.0], [320, 530, 1.05]), function (u, d, t) {
  var lk = cue(23, "لايك") - 0.15, tap = cue(23, "وتابعنا") + 0.15, pr = u > tap, s = paper() + pageCard(t, pr, pop((u - 0.05) / 0.35)), hp = ease((u - tap + 0.6) / 0.5) - ease((u - tap - 0.3) / 0.6), hx = lerp(620, 470, hp), hy = lerp(900, 670, hp) + (Math.abs(u - tap) < 0.1 ? 8 : 0);
  if (hp > 0.01) s += G(hx, hy, 1.1, shape("M0 0 L-8 -60 C-10 -76 8 -78 10 -62 L14 -20 L18 -30 C22 -44 38 -40 36 -26 L40 -30 C46 -42 60 -36 58 -22 L62 -24 C68 -34 82 -28 80 -14 L74 40 C70 60 54 70 34 70 L12 70 C0 60 -6 40 0 0 Z", SKINB, false, 2.4), -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap) / 0.3), 6, 170);
  s += likeIcon(130, 890, (u - lk) / 0.3, t);
  for (var i = 0; i < 3; i++) { var q = wrap(t * 0.7 + i / 3, 0, 1); s += op(ease((u - lk) / 0.3) * (1 - q), heart(130 + (i - 1) * 40, 830 - q * 120, 0.5, "#e0424b")); }
  return s;
});
