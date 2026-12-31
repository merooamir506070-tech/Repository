// ══ مكتبة فيديو قشر الشفايف: شفايف كبيرة من قدام + قطاع جلد الشفة + مقارنة الخد بالشفة ══
CURLH = "#4a2f20"; CURLL = "#7d5538"; KNIT = "#c98f2e"; KNITD = "#a06f1e";
var FLK = "#f7ecd4", FLK2 = "#dcc79c", LPH = "#dd7f7a", LPD = "#d99f95", LPL = "#b75a58", RAWC = "#d8332b", VAS = "#f6e9a0", WAT = "#8fd0ea";
function mixC(a, b, k) { var p = function (c, i) { return parseInt(c.substr(1 + i * 2, 2), 16); }, s = "#"; for (var i = 0; i < 3; i++) s += ("0" + Math.round(lerp(p(a, i), p(b, i), clamp(k))).toString(16)).slice(-2); return s; }
// قشرة: قاعدة ملزوقة في الجلد (وردي) وطرف مشرشر مرفوع
function flakeD(r, seed) { var P = [[-r * 1.05, r * 0.32], [-r * 0.5, r * 0.5], [r * 0.15, r * 0.44], [r * 0.85, r * 0.52]], n = 7, i; for (i = 0; i <= n; i++) { var k = i / n; P.push([lerp(r * 1.25, -r * 1.2, k), -r * (0.18 + 0.75 * Math.sin(k * 3.14)) * (i % 2 ? 0.62 + 0.25 * hash(seed + i) : 1 + 0.3 * hash(seed * 3 + i))]); } return poly(P) + " Z"; }
function flakeP(x, y, r, seed, rot, w) { var d = flakeD(r, seed), sh = r * 0.14; return G(x, y, 1, '<path d="' + d + '" fill="#6d2320" opacity=".4" transform="translate(' + f(sh) + ' ' + f(sh * 1.6) + ')"/>' + shape(d, FLK, false, w || 3) + clipD(d, '<path d="M' + f(-r * 1.3) + ' ' + f(r * 0.2) + ' Q0 ' + f(r * 0.36) + ' ' + f(r * 1.3) + ' ' + f(r * 0.24) + ' V' + r + ' H' + f(-r * 1.3) + ' Z" fill="#eab5a2"/>' + P_("M" + f(-r * 0.5) + " " + f(r * 0.1) + " L" + f(-r * 0.62) + " " + f(-r * 0.5) + " M" + f(r * 0.05) + " " + f(r * 0.12) + " L" + f(r * 0.02) + " " + f(-r * 0.75) + " M" + f(r * 0.6) + " " + f(r * 0.1) + " L" + f(r * 0.7) + " " + f(-r * 0.45), FLK2, Math.max(1.6, r * 0.09))), rot || 0); }
// أماكن القشور على الشفايف
var FLP = [[-196, -14, 15], [-160, -36, 20], [-118, -58, 19], [-74, -74, 22], [-30, -56, 16], [26, -58, 18], [70, -76, 21], [116, -54, 22], [160, -32, 17], [200, -12, 14], [-92, -28, 15], [92, -28, 15], [-198, 30, 18], [-166, 64, 22], [-128, 34, 20], [-116, 92, 22], [120, 30, 19], [150, 66, 23], [192, 28, 17], [108, 98, 21], [-60, 116, 19], [58, 118, 18], [0, 122, 17]];
function lipD(q) { q = q || 0; return {
  u: "M-250 0 C-170 -56 -92 -106 -46 -102 C-20 -100 -10 -80 0 -78 C10 -80 20 -100 46 -102 C92 -106 170 -56 250 0 C150 " + f(-8 - q * 0.35) + " 70 " + f(-14 - q * 0.35) + " 0 " + f(2 - q * 0.3) + " C-70 " + f(-14 - q * 0.35) + " -150 " + f(-8 - q * 0.35) + " -250 0 Z",
  l: "M-250 0 C-150 " + f(-8 + q) + " -70 " + f(-14 + q) + " 0 " + f(2 + q) + " C70 " + f(-14 + q) + " 150 " + f(-8 + q) + " 250 0 C196 " + f(92 + q) + " 92 " + f(142 + q) + " 0 " + f(142 + q) + " C-92 " + f(142 + q) + " -196 " + f(92 + q) + " -250 0 Z",
  m: "M-250 0 C-150 " + f(-8 - q * 0.35) + " -70 " + f(-14 - q * 0.35) + " 0 " + f(2 - q * 0.3) + " C70 " + f(-14 - q * 0.35) + " 150 " + f(-8 - q * 0.35) + " 250 0 C150 " + f(-8 + q) + " 70 " + f(-14 + q) + " 0 " + f(2 + q) + " C-70 " + f(-14 + q) + " -150 " + f(-8 + q) + " -250 0 Z" }; }
// o: dry 0..1، fl عدد القشور 0..1، fall وقوع القشور، open، raw [س1، س2]، blood، crack، gloss، vas، wet، main (القشرة الكبيرة على حالها)، w تخانة الخط
function lipsP(x, y, s, t, o) {
  o = o || {}; var q = o.open || 0, D = lipD(q), dry = o.dry == null ? 1 : o.dry, c = mixC(LPH, LPD, dry), w = o.w || 4, g = "", i, fl = o.fl == null ? dry : o.fl;
  if (q) g += shape(D.m, "#6e2428", false, w) + clipD(D.m, R(-150, -q * 0.4 - 20, 300, 34, "#fff", 2.4, 8) + (o.in_ || ""));
  g += '<ellipse cx="0" cy="' + f(158 + q) + '" rx="150" ry="20" fill="#b8694a" opacity=".3"/>' + shape(D.u, mixC(c, "#a8504e", 0.18), false, w) + shape(D.l, c, false, w);
  var cr = ""; for (i = -7; i <= 7; i++) cr += P_("M" + i * 30 + " " + f(12 + q) + " q" + i * 1.5 + " 34 " + i * 1.6 + " " + f(88 - Math.abs(i) * 8), LPL, 3) + (i ? P_("M" + i * 28 + " -14 q" + i + " -20 " + i * 1.2 + " " + f(-54 + Math.abs(i) * 5), LPL, 3) : ""); g += clipD(D.u + D.l, op(0.35 + 0.4 * dry, cr));
  if (o.crack) [[-88, 26, 62], [142, 24, 44], [66, 40, 54]].forEach(function (k, i) { var h = k[2] * clamp(o.crack * 1.6 - i * 0.3); if (h > 2) g += shape(poly([[-7, 0], [-2, h * 0.34], [-9, h * 0.62], [1, h], [4, h * 0.66], [9, h * 0.32], [7, 0]].map(function (z) { return [k[0] + z[0], k[1] + q + z[1]]; })) + " Z", "#a51c18", false, 2.6); });
  if (o.raw) { var a = o.raw[0], b = o.raw[1], W = b - a; if (W > 4) { var N = [], e; for (i = 0; i < 12; i++) { e = i / 12 * 6.283; N.push([(a + b) / 2 + Math.cos(e) * W / 2 * (0.9 + 0.16 * hash(i + 3)), 66 + q + Math.sin(e) * 31 * (0.85 + 0.3 * hash(i + 20))]); } g += glowC((a + b) / 2, 66 + q, W * 0.9, "gR", 0.55) + shape(closed(N), RAWC, false, 3.2) + P_("M" + f(a + W * 0.25) + " " + (56 + q) + " q" + f(W * 0.2) + " -10 " + f(W * 0.4) + " 0", "#ff9a86", 5); } }
  if (o.vas || o.gloss) g += clipD(D.u + D.l, op((o.vas || 0) * 0.24, R(-260, -120, 520, 300, VAS, 0))) + op(Math.max(o.vas || 0, o.gloss || 0), P_("M-120 " + f(88 + q) + " C-60 " + f(112 + q) + " 20 " + f(114 + q) + " 80 " + f(100 + q), "#fff", 13, ' opacity=".8"') + P_("M-86 -66 q22 -14 40 -14 M50 -80 q22 2 40 16", "#fff", 9, ' opacity=".75"'));
  if (o.wet) g += clipD(D.u + D.l, op(o.wet * 0.22, R(-260, -120, 520, 300, "#c8ecfa", 0))) + op(o.wet, P_("M-150 " + f(66 + q) + " C-90 " + f(98 + q) + " -10 " + f(104 + q) + " 50 " + f(98 + q), "#fff", 11, ' opacity=".85"'));
  FLP.forEach(function (p, i) { if (hash(i + 40) > fl) return; if (o.raw && Math.abs(p[0] - (o.raw[0] + o.raw[1]) / 2) < (o.raw[1] - o.raw[0]) / 2 && p[1] > 0) return; var k = o.fall ? clamp(o.fall * 1.7 - hash(i + 9) * 0.7) : 0; if (k >= 1) return; g += op(1 - k * k * 0.6, flakeP(p[0] + 26 * Math.sin(k * 5 + i) * k, p[1] + (p[1] > 0 ? q : -q * 0.2) + 560 * k * k, p[2], i, (hash(i) - 0.5) * 80 + (p[1] > 0 && i % 3 === 0 ? 170 : 0) + 5 * Math.sin(t * 2 + i) + 260 * k, w * 0.8)); });
  if (o.main) g += flakeP(-10, 62 + q, 46, 77, -8 + 4 * Math.sin(t * 3), w);
  if (o.blood) { var bk = o.blood, bx = o.bx == null ? 0 : o.bx, by = 78 + q; g += shape("M" + bx + " " + (by - 26) + " C" + f(bx + 10 + 6 * bk) + " " + f(by) + " " + f(bx + 26 * bk) + " " + f(by + 60 * bk - 10) + " " + f(bx) + " " + f(by + 64 * bk) + " C" + f(bx - 26 * bk) + " " + f(by + 60 * bk - 10) + " " + f(bx - 10 - 6 * bk) + " " + f(by) + " " + bx + " " + (by - 26) + " Z", "#c4211b", false, 3) + E(bx - 7 * bk, by + 34 * bk, 5 * bk, 10 * bk, "#ff9a8a", 0); }
  return G(x, y, s, g + (o.ex || ""));
}
// الوش من تحت المناخير لحد الدقن
function faceP(t, o) {
  o = o || {}; var s = defsN() + plainW(o.bg || "#cfe0e6"), g = "", i, by = o.dy || 0;
  s += shape("M-60 -300 H700 C716 100 706 480 640 740 C580 930 470 1010 320 1014 C170 1010 60 930 0 740 C-66 480 -76 100 -60 -300 Z", SK1, false, 4.4);
  s += '<path d="M700 -300 C716 100 706 480 640 740 C580 930 470 1010 320 1014 C500 960 590 800 610 560 C626 340 620 0 620 -300 Z" fill="' + SK2 + '" opacity=".5"/>';
  s += '<path d="M0 640 C60 800 160 880 320 880 C480 880 580 800 640 640 C640 860 480 1014 320 1014 C160 1014 0 860 0 640 Z" fill="' + CURLH + '" opacity=".16"/>'; for (i = 0; i < 60; i++) { var a = 0.35 + 2.45 * hash(i), r = 0.8 + 0.2 * hash(i + 90); s += P_("M" + f(320 + 330 * Math.cos(a) * r) + " " + f(620 + 380 * Math.sin(a) * r) + " l3 11", CURLH, 3, ' opacity=".4"'); }
  // مناخير
  s += shape("M250 40 C240 140 176 220 196 282 C210 322 262 320 280 300 C300 326 340 326 360 300 C378 320 430 322 444 282 C464 220 400 140 390 40", SK1, false, 0).replace('stroke-width="2"', 'stroke-width="0"') + P_("M206 236 C180 270 196 322 240 316 M434 236 C460 270 444 322 400 316 M280 304 C300 328 340 328 360 304", INK, 4.4) + E(258, 300, 24, 12, "#8a4b36", 0) + E(382, 300, 24, 12, "#8a4b36", 0) + P_("M300 350 q-6 50 -2 88 M340 350 q6 50 2 88", SK3, 4) + P_("M280 806 q40 24 80 0", SK3, 5);
  return s + lipsP(320, 590 + by, 1.02, t, o) + (o.top || "");
}
// شريط القشرة وهو بيتشد: جذر (rx,ry) لحد الصوابع (tx,ty)؛ live جزء حي لونه وردي عند الجذر
function stripP(rx, ry, tx, ty, w1, w2, live, t) {
  var A = [], B = [], C = [], n = 14, i, cx = lerp(rx, tx, 0.35), cy = Math.min(ry, ty) - 36;
  for (i = 0; i <= n; i++) { var k = i / n, x = (1 - k) * (1 - k) * rx + 2 * k * (1 - k) * cx + k * k * tx, y = (1 - k) * (1 - k) * ry + 2 * k * (1 - k) * cy + k * k * ty, dx = 2 * (1 - k) * (cx - rx) + 2 * k * (tx - cx), dy = 2 * (1 - k) * (cy - ry) + 2 * k * (ty - cy), l = Math.hypot(dx, dy) || 1, w = lerp(w1, w2, k) / 2 * (0.86 + 0.28 * hash(i + 5)); A.push([x - dy / l * w, y + dx / l * w]); B.unshift([x + dy / l * w, y - dx / l * w]); if (k <= live) C.push([A[i], [x + dy / l * w, y - dx / l * w]]); }
  var d = poly(A.concat(B)) + " Z", s = shape(d, FLK, false, 4);
  if (C.length > 1) s += clipD(d, '<path d="' + poly(C.map(function (c) { return c[0]; }).concat(C.map(function (c) { return c[1]; }).reverse())) + ' Z" fill="#ee8f80"/>');
  for (i = 3; i < n - 1; i += 3) s += P_("M" + f(lerp(A[i][0], B[n - i][0], 0.25)) + " " + f(lerp(A[i][1], B[n - i][1], 0.25)) + " L" + f(lerp(A[i + 1][0], B[n - i - 1][0], 0.7)) + " " + f(lerp(A[i + 1][1], B[n - i - 1][1], 0.7)), i / n < live ? "#c95a4e" : FLK2, 3.4);
  return s + '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/>';
}
function tearP(t, k) { var b = 86, a = lerp(50, -96, k), y = 590 + 62; return { raw: [a, b], top: stripP(320 + a, y, lerp(400, 470, k), lerp(y - 26, y - 6, k) - 40 * k, lerp(66, 74, k), 46, 0.35 * k, t) + pinch(lerp(400, 470, k) - 8, lerp(y - 26, y - 6, k) - 40 * k, 0.92, 24 + 2 * Math.sin(t * 40) * k * (1 - k) * 4, 0) }; }

// ══ قطاع جلد الشفة ══  السطح عند SYP، الطبقة الميتة DTH، الحي LTH
var SYP = 440, DTH = 46, LTH = 150, XA = 150, XB = 372;
// o: lift 0..1 رفع القشرة، tear 0..1 قلع الطبقة الحية، under 0..1 الجلد الجديد كمل تحتها، off وقوعها، flat من غير قشرة، crack 0..1، nerve، vein، blood، vas سمك الفازلين، wat اتجاه المية (evap / hold)، red، newG
function lipCut(t, o) {
  o = o || {}; var S = SYP, i, j, x, s = defsN() + bgCol(o.bg || "#d3e6ee") + '<rect x="-900" y="-900" width="2440" height="2900" fill="url(#hatch)" opacity=".2"/>' + (o.back || ""), tr = o.tear || 0, rx = XB + 118 * tr, und = o.under || 0, dD = (DTH - 8) * (1 - und), DP = 132 * clamp(tr * 4) * (1 - (o.heal || 0));
  var W = function (x) { return S + 5 * Math.sin(x / 29); }, P = [], cr = o.crack || 0;
  for (x = -200; x <= 860; x += 10) { var y = W(x);
    if (!o.flat && x >= XA && x <= rx) { y += dD * clamp((x - XA) / 16); if (x > XB - 10) y = Math.max(y, W(x) + DP * clamp((x - XB + 10) / 22) * (1 + 0.02 * Math.sin(x / 7))); if (rx - x < 9) y = tr > 0 ? W(x) + DP * 0.55 : W(x) + dD * 0.4; }
    if (cr > 0) { var h = 1 - Math.abs(x - 320) / (46 * (0.35 + 0.65 * cr)); if (h > 0) y += 205 * cr * h; }
    P.push([x, y]); }
  var full = poly(P) + " V1900 H-200 Z", g = '<rect x="-200" y="' + (S - 40) + '" width="1100" height="' + (DTH + 60) + '" fill="#f3dfb6"/>';
  for (j = 0; j < 4; j++) for (i = 0; i < 17; i++) { x = -190 + i * 66 + (j % 2) * 33; g += '<path d="M' + (x - 36) + ' ' + f(W(x) + 6 + j * 13) + ' q36 -15 72 0 q-36 15 -72 0 Z" fill="' + (j % 2 ? "#efd9ab" : "#f9ecd0") + '" stroke="' + INK + '" stroke-width="2.4"/>'; }
  g += '<rect x="-200" y="' + (S + DTH + 4) + '" width="1100" height="' + (LTH + 40) + '" fill="#f0a693"/>';
  for (j = 0; j < 5; j++) for (i = 0; i < 21; i++) { x = -190 + i * 52 + (j % 2) * 26; var yy = S + DTH + 20 + j * 31; g += R(x - 23, yy - 13, 46, 26 , o.newG && j < 2 ? mixC("#f7cdb9", "#b9d08a", o.newG * (0.7 + 0.3 * Math.sin(t * 5 + i))) : ["#f7cdb9", "#f3b9a5", "#eda18f", "#e68b7c", "#dd766a"][j], 2.6, 11) + E(x, yy, 7, 5, "#a8443c", 0); }
  // الأدمة: قريبة من السطح وفيها لفات شعيرات عالية
  var de = "M-200 " + (S + 208); for (x = -200; x < 860; x += 52) de += " q13 -26 26 0 t26 0"; g += '<path d="' + de + ' V1900 H-200 Z" fill="#e58373" stroke="' + INK + '" stroke-width="3"/>';
  for (i = 0; i < 40; i++) g += P_("M" + (-160 + (i * 197) % 980) + " " + (S + 260 + (i * 71) % 230) + " q22 " + (i % 2 ? -11 : 10) + " 48 2", i % 3 ? "#cb6556" : "#f3a897", 3.4);
  g += R(-300, S + 500, 1300, 900, "#c9564b", 3.4); for (i = 0; i < 12; i++) g += P_("M-200 " + (S + 530 + i * 34) + " q130 -16 260 0 t260 0 t260 0 t260 0", i % 2 ? "#a63f37" : "#e07c6e", 7);
  if (o.red) g += glowC((XB + rx) / 2, S + 170, 250 + 12 * Math.sin(t * 6), "gR", o.red);
  var vg = o.vein || 0, vw = 1 + 0.35 * vg * (0.5 + 0.5 * Math.sin(t * 8));
  for (i = -3; i < 13; i++) { x = -20 + i * 62; var y1 = S + 196 + (i % 2 ? 16 : 0), y0 = S + 420, d = "M" + (x - 12) + " " + y0 + " V" + (y1 + 14) + " Q" + (x - 12) + " " + y1 + " " + x + " " + y1 + " Q" + (x + 12) + " " + y1 + " " + (x + 12) + " " + (y1 + 14) + " V" + (y0 + 40); if (vg) g += glowC(x, y1 + 20, 60, "gR", 0.5 * vg); g += P_(d, INK, 13 * vw + 5) + P_(d, "#d8342b", 13 * vw) + P_("M" + (x - 12) + " " + (y0 - 6) + " V" + (y1 + 20), "#ff9080", 3.6); for (j = 0; j < 2; j++) { var u = wrap(t * 0.7 + j / 2 + i * 0.13, 0, 1); g += E(x - 12, lerp(y0, y1 + 10, u), 4.6, 7, "#8f1712", 0); } }
  var V = function (y, c, l) { var q = "M-300 " + y + " C-100 " + (y - 22) + " 60 " + (y + 20) + " 200 " + y + " S480 " + (y - 18) + " 640 " + y + " S860 " + (y + 14) + " 1000 " + y; return P_(q, INK, 36) + P_(q, c, 29) + P_(q, l, 5); }; g += V(S + 446, "#c8302a", "#f58d80");
  for (i = 0; i < 6; i++) { x = 11 + i * 124; var N = "M" + (x) + " " + (S + 408) + " C" + (x + 6) + " " + (S + 340) + " " + (x - 14) + " " + (S + 270) + " " + x + " " + (S + 150), on = (o.nerve || 0); if (on) g += glowC(x, S + 156, 50 + 10 * Math.sin(t * 12 + i), "gY", on); g += P_(N, INK, 11) + P_(N, "#f2c53f", 6.5) + circle(x, S + 148, 10, "#ffe07a", false, 3); if (on) { var e = wrap(t * 1.6 + i * 0.3, 0, 1); g += op(on, circle(x, lerp(S + 150, S + 404, e), 9, "#fff", false, 2.4)); } } g += P_("M-200 " + (S + 408) + " H860", INK, 13) + P_("M-200 " + (S + 408) + " H860", "#f2c53f", 8);
  if (o.wat) for (i = 0; i < 26; i++) { var wx = 20 + (i * 137) % 610, p = wrap(t * (o.wat === "hold" ? 0.28 : 0.42) + i / 26 * 3, 0, 1), wy = o.wat === "hold" ? S + 40 + 330 * Math.abs(1 - 2 * p) * 0.5 + (i % 5) * 26 : S + 200 - 190 * p; g += circle(wx, wy, 8, WAT, false, 2.2); }
  s += clipD(full, g) + P_(poly(P), INK, 4.4);
  if (o.wat === "evap") for (i = 0; i < 16; i++) { var p2 = wrap(t * 0.55 + i / 16, 0, 1); s += op(1 - p2, dropS(30 + (i * 173) % 590, S - 10 - 270 * p2, 0.62, WAT)); }
  if (tr > 0 && !o.heal) s += P_("M" + (XB + 14) + " " + f(S + DP) + " H" + f(rx - 14), "#c01f1a", 11);
  if (o.blood) { var bl = o.blood, yb = S + DP * (1 - 0.8 * bl), Q = "M" + (XB + 2) + " " + f(yb) + " Q" + (XB + 60) + " " + f(yb - 26 * bl) + " " + f(rx - 2) + " " + f(yb) + " V" + f(S + DP + 4) + " H" + (XB + 6) + " Z"; s += shape(Q, "#b81c16", false, 3.4) + P_("M" + (XB + 26) + " " + f(yb + 12) + " h44", "#ff8a7a", 6); }
  if (o.vas) { var top = S - 84 * o.vas, vd = "M-200 " + f(top) ; for (x = -200; x < 860; x += 80) vd += " q20 " + f(-9 + 5 * Math.sin(t * 2 + x)) + " 40 0 t40 0"; s += '<path d="' + vd + " L" + P.slice().reverse().map(function (q) { return f(q[0]) + " " + f(q[1]); }).join(" L") + ' Z" fill="' + VAS + '" fill-opacity=".82" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/>' + P_("M40 " + f(top + 22) + " h120 M190 " + f(top + 22) + " h30 M420 " + f(top + 24) + " h90", "#fff", 9); }
  s += o.mid || "";
  if (!o.flat) { // القشرة نفسها كشريط بينحني لفوق
    var L = rx - XA, k = o.lift == null ? 0.3 : o.lift, end = lerp(180, 318, k) - 26 * tr, n = 26, px = rx, py = W(rx), A = [], B = [], C = [], pl = rx - XB, st = L / n; if (tr > 0) k = Math.max(k, 0.8);
    for (i = 0; i <= n; i++) { var sL = i * st, a0 = 180 + 84 * ease(clamp(tr * 1.4)), a = (a0 + (end - a0) * ease(clamp(sL / L * (1.5 + 2.6 * tr)))) * Math.PI / 180, dx = Math.cos(a), dy = Math.sin(a), nx = -dy, ny = dx, th = DTH - 6 - 12 * clamp((i - n + 5) / 5) + (i % 2 ? 3 : 0), lv = pl > 6 && sL < pl + 14 ? 78 * clamp((pl + 14 - sL) / 40) * clamp(tr * 4) : 0; A.push([px, py]); B.push([px - nx * th, py - ny * th]); C.push([px - nx * (th + lv), py - ny * (th + lv)]); px += dx * st; py += dy * st; }
    var tip = [lerp(A[n - 1][0], B[n - 1][0], 0.5), lerp(A[n - 1][1], B[n - 1][1], 0.5)], r = "";
    if (tr > 0) { var m = 0; while (m < n && m * st < pl + 14) m++; var lp = poly(B.slice(0, m + 1).concat(C.slice(0, m + 1).reverse())) + " Z"; r += shape(lp, "#ee9683", false, 4); for (i = 1; i < m; i++) r += E(lerp(B[i][0], C[i][0], 0.5), lerp(B[i][1], C[i][1], 0.5), 6, 5, "#a8443c", 0); }
    r += shape(poly(A.concat(B.slice().reverse())) + " Z", "#f9ecd0", false, 4.4); [0.34, 0.67].forEach(function (z) { r += P_(poly(A.map(function (q, i) { return [lerp(q[0], B[i][0], z), lerp(q[1], B[i][1], z)]; })), INK, 2.6); }); for (i = 2; i < n; i += 3) r += P_("M" + f(A[i][0]) + " " + f(A[i][1]) + " L" + f(lerp(A[i][0], B[i][0], 0.34)) + " " + f(lerp(A[i][1], B[i][1], 0.34)) + " M" + f(lerp(A[i + 1 > n ? n : i + 1][0], B[i + 1 > n ? n : i + 1][0], 0.34)) + " " + f(lerp(A[i + 1 > n ? n : i + 1][1], B[i + 1 > n ? n : i + 1][1], 0.34)) + " L" + f(lerp(A[i + 1 > n ? n : i + 1][0], B[i + 1 > n ? n : i + 1][0], 0.67)) + " " + f(lerp(A[i + 1 > n ? n : i + 1][1], B[i + 1 > n ? n : i + 1][1], 0.67)), INK, 2.4);
    var of = o.off || 0; s += of ? '<g transform="translate(' + f(-150 * of + 40 * Math.sin(of * 7)) + ' ' + f(-190 * Math.sin(of * 2.2)) + ') rotate(' + f(-34 * of) + ' 260 420)">' + r + '</g>' : r;
    if (o.grip) s += pinch(tip[0] + lerp(300, 0, o.grip), tip[1] - lerp(240, 0, o.grip), 0.95, -36 + (o.jit || 0) * Math.sin(t * 44), 0);
  }
  return s + (o.top || "");
}
// ══ بلوكين مقارنة: الخد (15 طبقة، يمين) والشفة (4، شمال) ══ o: n1 n2 عدد الطبقات الظاهرة، gl الغدد، ev المية
var BLB = 860, B1 = [350, 262], B2 = [28, 262];
function blk(x, w, n, tot, t, lip, o) {
  var lh = 17, top = BLB - 330 - n * lh, d = "M" + x + " " + top + " H" + (x + w) + " V" + BLB + " H" + x + " Z", g = R(x, BLB - 330, w, 330, "#e58373", 0), i, j;
  g += R(x, BLB - 330, w, 92, "#f0a693", 0); for (j = 0; j < 3; j++) for (i = 0; i < 8; i++) g += R(x - 14 + i * 40 + (j % 2) * 20, BLB - 326 + j * 30, 36, 25, ["#f7cdb9", "#eda18f", "#dd766a"][j], 2.4, 10) + E(x + 4 + i * 40 + (j % 2) * 20, BLB - 313 + j * 30, 5, 4, "#a8443c", 0);
  if (lip) for (i = 0; i < 7; i++) { var X = x + 22 + i * 37, c = "M" + (X - 7) + " " + (BLB - 50) + " V" + (BLB - 226) + " q7 -14 14 0 V" + (BLB - 50); g += P_(c, INK, 13) + P_(c, "#d8342b", 8); }
  else { g += R(x, BLB - 70, w, 80, "#edc873", 3); for (i = 0; i < 8; i++) g += circle(x + 18 + i * 34, BLB - 34, 18, "#f8dfa0", false, 2.4); [30, 110, 226].forEach(function (q) { var X = x + q, c = "M" + (X - 7) + " " + (BLB - 72) + " V" + (BLB - 170) + " q7 -12 14 0 V" + (BLB - 72); g += P_(c, INK, 12) + P_(c, "#d8342b", 7); }); }
  for (j = 0; j < Math.ceil(n); j++) for (i = 0; i < 6; i++) { var yy = BLB - 330 - j * lh - 8, xx = x + i * 56 + (j % 2) * 28 - 10; g += '<path d="M' + (xx - 31) + ' ' + yy + ' q31 -17 62 0 q-31 17 -62 0 Z" fill="' + (j % 2 ? "#efd9ab" : "#f9ecd0") + '" stroke="' + INK + '" stroke-width="2.2"/>'; }
  g += (o.over || ""); return '<path d="' + d + '" fill="' + INK + '" opacity=".3" transform="translate(7 9)"/>' + clipD(d, R(x, top, w, 400, "#f3dfb6", 0) + g) + '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/>';
}
function blocks(t, o) {
  var n1 = o.n1 == null ? 15 : o.n1, n2 = o.n2 == null ? 4 : o.n2, gl = clamp(o.gl || 0), oi = clamp(o.oil || 0), g = "", i, x1 = B1[0], x2 = B2[0], s = defsN() + bgCol("#d8e8e2") + '<rect x="-900" y="-900" width="2440" height="2900" fill="url(#hatch)" opacity=".2"/>';
  var topC = BLB - 330 - 15 * 17; if (gl > 0) { var X = x1 + 66, c = "M" + X + " " + topC + " q14 30 0 60 t0 60 t0 60 t0 60 t0 60 V" + (BLB - 150); g += op(gl, P_(c, INK, 13) + P_(c, "#6fb7d8", 8) + '<g transform="translate(' + X + ' ' + (BLB - 110) + ')">' + [[-20, 8], [18, 10], [0, -14], [-6, 24], [24, -14], [-26, -14]].map(function (p) { return circle(p[0], p[1], 20, "#6fb7d8", false, 3); }).join("") + '</g>'); }
  if (oi > 0) { var H = x1 + 180, sb = BLB - 236; g += op(oi, P_("M" + H + " " + (topC - 90) + " V" + (BLB - 110), INK, 28) + P_("M" + H + " " + (topC) + " V" + (BLB - 110), "#e9b18b", 21) + [[-34, 0], [-52, 26], [-26, 32], [34, 0], [54, 26], [28, 32]].map(function (p) { return circle(H + p[0], sb + p[1], 21, "#f4cf4e", false, 3); }).join("") + circle(H, BLB - 104, 20, "#7d5538", false, 3)); }
  s += blk(x1, B1[1], n1, 15, t, false, { over: g }) + blk(x2, B2[1], n2, 4, t, true, {});
  if (oi > 0) s += op(oi, P_("M" + (x1 + 180) + " " + (topC + 40) + " C" + (x1 + 180) + " " + (topC - 60) + " " + (x1 + 200) + " " + (topC - 90) + " " + (x1 + 216) + " " + (topC - 116), INK, 11) + P_("M" + (x1 + 180) + " " + (topC + 40) + " C" + (x1 + 180) + " " + (topC - 60) + " " + (x1 + 200) + " " + (topC - 90) + " " + (x1 + 216) + " " + (topC - 116), "#5a3b26", 6));
  if (gl > 0) for (i = 0; i < 3; i++) { var p = wrap(t * 0.5 + i / 3, 0, 1); s += op(gl * (1 - p) * (o.ev ? 0 : 1), dropS(x1 + 66 + (i - 1) * 16 * p, topC - 10 - 60 * p, 0.55, "#6fb7d8")); }
  if (o.ev) for (i = 0; i < 26; i++) { var lip = i >= 5, sp = lip ? 0.85 : 0.28, e = wrap(t * sp + hash(i), 0, 1), tp = lip ? BLB - 330 - 68 : topC, xx = (lip ? x2 : x1) + 20 + hash(i + 30) * 222; s += op(o.ev * Math.min(1, 3 * (1 - e)), dropS(xx + 8 * Math.sin(e * 9 + i), tp + 20 - (lip ? 300 : 90) * e, lip ? 0.7 : 0.5, WAT)); }
  return s + tag("الخد", x1 + 131, BLB + 56, 1, INK, 38) + tag("الشفايف", x2 + 131, BLB + 56, 1, RED_, 38) + (o.top || "");
}
// برطمان فازلين، وحلة بغطا، وورقة نعناع
function jarP(x, y, s, t) { return G(x, y, s, E(8, 176, 190, 26, INK, 0, ' opacity=".28"') + shape("M-170 -70 L-160 140 C-150 184 150 184 160 140 L170 -70 Z", "#fbf6e6", true, 4.6) + shape("M-168 -30 L-161 116 C-100 142 100 142 161 116 L168 -30 C100 -4 -100 -4 -168 -30 Z", "#5b8fb8", false, 4) + T("فازلين", 0, 78, 74, "#fff", 900) + E(0, -74, 176, 50, "#f3ead0", 4.6) + E(0, -76, 152, 38, VAS, 4) + P_("M-90 -84 q40 -20 90 -8 q34 8 70 -4", "#fffbe0", 9)); }
function mintP(x, y, s) { return G(x, y, s, shape("M0 60 C-60 40 -70 -30 0 -70 C70 -30 60 40 0 60 Z", "#6fae52", false, 4) + P_("M0 84 V-46 M0 -10 l-28 -18 M0 -10 l28 -18 M0 24 l-30 -18 M0 24 l30 -18", "#3f7434", 4.4)); }
function potP(t, lid) {   // lid 0 مرفوع .. 1 مقفول
  var s = defsN() + bgCol("#dfe8d8") + R(-600, 800, 1900, 700, "#c79a63", 4) + P_("M-300 850 H1000 M-300 930 H1000", "#a9794a", 4), i, ly = lerp(300, 470, lid) - (lid >= 1 ? 3 * Math.abs(Math.sin(t * 16)) : 0);
  s += E(320, 812, 240, 26, INK, 0, ' opacity=".3"') + P_("M110 560 H60 Q44 560 44 580 T60 600 H110 M530 560 H580 Q596 560 596 580 T580 600 H530", INK, 24) + P_("M110 560 H60 Q44 560 44 580 T60 600 H110 M530 560 H580 Q596 560 596 580 T580 600 H530", "#6f7a82", 14);
  var B = "M110 490 V740 Q110 800 170 800 H470 Q530 800 530 740 V490 Z", w = '<path d="M110 ' + f(570 + 5 * Math.sin(t * 8)) + ' q53 -16 105 0 t105 0 t105 0 t105 0 V820 H110 Z" fill="' + WAT + '" stroke="' + INK + '" stroke-width="3.4"/>'; for (i = 0; i < 18; i++) { var p = wrap(t * 0.9 + hash(i), 0, 1); w += circle(140 + hash(i + 5) * 360, lerp(780, 590, p), 5 + 9 * hash(i + 9), "#e4f6fc", false, 2.2); }
  s += shape(B, "#eef4f4", false, 5) + clipD(B, w) + '<path d="' + B + '" fill="none" stroke="' + INK + '" stroke-width="5"/>' + P_("M142 520 V740", "#fff", 11);
  for (i = 0; i < 10; i++) { var q = wrap(t * 0.6 + i / 10, 0, 1), x = 180 + (i * 83) % 290; if (lid < 0.9) s += op((1 - q) * (1 - lid) * 0.9, circle(x + 26 * Math.sin(q * 5 + i), 480 - 300 * q, 20 + 34 * q, "#fff", false, 2.6)); else { s += dropS(x, 506 + 60 * q, 0.6, WAT); } }
  s += G(320, ly, 1, shape("M-222 22 C-210 -44 -110 -70 0 -70 C110 -70 210 -44 222 22 Z", "#aab4ba", true, 5) + R(-232, 14, 464, 20, "#8b969d", 4, 8) + P_("M-150 -20 C-110 -44 -60 -50 -20 -50", "#f0f4f6", 8) + circle(0, -88, 22, "#3a3f45", false, 4), -10 * (1 - lid));
  return s + (o_arrow(t, lid));
}
function o_arrow(t, lid) { return lid < 1 ? "" : [230, 320, 410].map(function (x, i) { return arrow(x, 700, x, 640 + 8 * Math.sin(t * 6 + i), BLUE, 9, 1); }).join(""); }

// إيد كاملة بتمسك القشرة (الأصل عند طرف الصباعين) ودراع بكم السويتر نازل يمين تحت
function handPull(x, y, s, rot) {
  var g = shape("M128 168 C190 150 226 166 250 196 L470 760 H250 Z", KNIT, true, 4) + shape("M108 176 C130 140 214 122 246 150 C262 168 262 196 244 210 C210 206 160 222 134 240 C112 232 100 200 108 176 Z", KNITD, false, 4);
  g += shape("M84 10 C130 -34 206 -14 226 50 C240 100 232 140 214 164 C186 172 150 180 128 186 C96 160 72 80 84 10 Z", SK1, false, 4);
  [[128, 142, 0.78], [116, 108, 0.9], [106, 72, 1]].forEach(function (k) { g += G(k[0], k[1], k[2], shape("M-34 -18 C-30 -34 0 -40 40 -34 C64 -28 66 14 42 20 C4 26 -26 24 -36 8 C-40 0 -38 -10 -34 -18 Z", SK1, false, 4) + P_("M22 -26 q12 18 4 38", SK3, 3.6), 14); });
  g += shape("M-6 10 C4 -4 30 2 54 26 C82 54 104 84 122 128 C116 156 92 160 76 146 C60 104 40 74 10 46 C-6 32 -14 22 -6 10 Z", "#e8b48f", false, 4) + shape("M-3 14 C6 4 24 10 36 24 C32 32 26 36 18 38 C6 32 -4 24 -3 14 Z", "#f7d3c8", false, 3);
  g += shape("M-6 -8 C-2 -32 34 -58 86 -64 C150 -68 204 -36 224 40 C206 62 176 60 160 48 C144 14 116 -10 84 -12 C52 -10 26 6 6 6 C-4 4 -8 -2 -6 -8 Z", SK1, false, 4) + shape("M0 -12 C6 -28 24 -42 46 -48 C52 -40 50 -30 42 -24 C28 -20 14 -12 4 -6 Z", "#f7d3c8", false, 3) + P_("M112 -60 q12 18 4 38 M126 -58 q12 18 4 40", SK3, 3.6);
  return G(x, y, s, g, rot || 0);
}
