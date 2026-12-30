// ══ رسومات فيديو الحجامة: قطاع الجلد والكاس skinC()، الضهر من فوق backT()، راجل من قدام manB()، جسم كامل bodyX()، أدوات ومباني ══
var HS1 = "#eab892", HS2 = "#c98d66", BRU = "#8a3350", BLD = "#c03a34", BLDD = "#7c241b", GLV = "#8fc4d6", SY = 640;
function cap(P, w, col, sw) { var d = poly(P); return P_(d, INK, w + 2 * (sw || 3)) + P_(d, col, w); }
// ── قطاع الجلد. o: h ارتفاع القبة، w وسع الشعيرات 0..1، leak كدمة، cut 0..1 خدوش، ooze نزول دم، lvl مستوى الدم، cup رسم الكاس، vac 0..1 شفط الهوا، pump، red، mus شد العضلة، sp سرعة الدم
function dsp(x, d, h) { var q = (x - 320) / 165; return Math.abs(q) >= 1 ? 0 : h * Math.pow(Math.cos(q * 1.5708), 2) * Math.exp(-d / 150); }
function SP(x, d, h) { return [x, SY + d - dsp(x, d, h)]; }
function layer(d, h, wv, col, hat) { var P = []; for (var x = -40; x <= 680; x += 8) { var q = SP(x, d + (wv ? wv * Math.sin(x / 9) : 0), h); P.push(q); } var p = poly(P) + " L680 1700 L-40 1700 Z"; return fs(p, col, 3) + (hat ? '<path d="' + p + '" fill="url(#hatch)" opacity=".35"/>' : ""); }
function rbc(x, y, r, rot) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(rot || 0) + ')"><ellipse rx="' + f(r) + '" ry="' + f(r * 0.72) + '" fill="' + BLD + '" stroke="' + BLDD + '" stroke-width="' + f(Math.max(1, r * 0.13)) + '"/><ellipse rx="' + f(r * 0.45) + '" ry="' + f(r * 0.28) + '" fill="#96281f"/></g>'; }
var CUTX = [232, 276, 320, 364, 408];
function skinC(t, o) {
  o = o || {}; var h = o.h || 0, w = o.w || 0, s = "", i, x, sp = o.sp || 0.35, m = o.mus == null ? 0 : o.mus;
  s += layer(0, h, 0, mix("#f0c6a2", "#e58a78", (o.red || 0) * 0.7)) + layer(28, h, 5, mix("#f3b9a6", "#e88f84", (o.red || 0) * 0.8), 1) + layer(158, h, 3, "#f6dc98") ;
  for (i = 0; i < 24; i++) { x = -20 + i * 30; var q = SP(x, 190 + (i % 2) * 34, h); s += circle(q[0], q[1], 19, "#f9e7b4", false, 2); }
  s += layer(262, h, 0, "#c4615a");
  for (i = 0; i < 9; i++) { var P = []; for (x = -40; x <= 680; x += 20) P.push([x, SY + 288 + i * 24 - dsp(x, 280, h) + (m ? Math.sin(x / 26 + i) * 9 * m : 0) - m * 30 * Math.exp(-Math.pow((x - 320) / 90, 2)) * (4 - i) / 4]); s += P_(poly(P), i % 2 ? "#a3443f" : "#dc8a80", 6); }
  if (m > 0.05) s += op(m, '<ellipse cx="320" cy="' + (SY + 350) + '" rx="150" ry="80" fill="url(#glowO)"/>');
  if (o.leak) s += op(o.leak, '<ellipse cx="320" cy="' + f(SY + 78 - h * 0.6) + '" rx="150" ry="62" fill="' + BRU + '" opacity=".45"/>');
  // شرايين وأوردة وشعيرات
  var A = [], V = []; for (x = -40; x <= 680; x += 16) { A.push(SP(x, 136, h)); V.push(SP(x, 112, h)); }
  s += P_(poly(V), INK, 17) + P_(poly(V), "#5f7fb0", 12) + P_(poly(A), INK, 19) + P_(poly(A), "#d0473c", 14) + flow(A, t, 14, "#ffd0c4", sp * 0.6, 4, 1, BLDD);
  for (i = 0; i < 11; i++) {
    x = 20 + i * 60; var near = Math.max(0, 1 - Math.pow((x - 320) / 190, 2)), W = 6 + 9 * w * near, L_ = [SP(x - 13, 136, h), SP(x - 14, 90, h), SP(x - 11, 58, h), SP(x, 46, h), SP(x + 11, 58, h), SP(x + 14, 85, h), SP(x + 13, 112, h)], dd = smooth(L_);
    s += P_(dd, INK, W + 5) + P_(dd, mix("#d9604f", "#e2382c", w * near), W) + flow(L_, t + i * 0.3, 3 + Math.round(3 * w * near), "#8f241c", sp, 2.6 + 2.6 * w * near, 1, "#5e1710");
  }
  if (o.leak) for (i = 0; i < 34; i++) { x = 190 + hash(i) * 260; var q2 = SP(x, 36 + hash(i + 40) * 92, h); s += op(clamp(o.leak * 2 - hash(i + 9)), rbc(q2[0] + 2 * Math.sin(t * 2 + i), q2[1], 6.5, i * 40)); }
  if (o.cut) CUTX.forEach(function (cx, j) { var k = clamp(o.cut * 5 - j); if (k <= 0) return; var a = SP(cx - 7, 0, h), b = SP(cx + 7, 0, h), c = SP(cx, 62 * k, h); s += fs("M" + f(a[0]) + " " + f(a[1] - 3) + " L" + f(c[0]) + " " + f(c[1]) + " L" + f(b[0]) + " " + f(b[1] - 3) + " Z", BLDD, 2);
    if (o.ooze) { var tp = SP(cx, 0, h); s += circle(tp[0], tp[1] - 5, 9 + 3 * Math.sin(t * 3 + j), BLD, false, 2.4); for (var g = 0; g < 2; g++) { var u = wrap(t * 0.55 + j * 0.23 + g / 2, 0, 1), sd = cx < 320 ? -1 : cx > 320 ? 1 : (g ? 1 : -1), xx = cx + sd * u * 90; xx = Math.max(176, Math.min(464, xx)); var yy = SP(xx, 0, h); s += circle(yy[0], yy[1] - 6, 7, BLD, false, 2); } } });
  if (o.lvl) { var Lv = SY - o.lvl, B = []; for (x = 160; x <= 480; x += 8) B.push([x, Math.max(SP(x, 0, h)[1], Lv)]); s += fp("M160 " + f(Lv) + " L480 " + f(Lv) + " L" + B.reverse().map(function (b) { return f(b[0]) + " " + f(b[1]); }).join(" L") + " Z", BLD, 0.92); }
  if (o.cup != null) s += '<g transform="translate(0 ' + f(-o.cup) + ')">' + cupS(t, o) + '</g>';
  return s;
}
function cupS(t, o) {
  var s = "", v = o.vac || 0, i, h = o.h || 0, D = "M152 632 V460 C152 356 232 332 292 330 V296 H348 V330 C408 332 488 356 488 460 V632 Z";
  if (o.air !== 0) for (i = 0; i < 30; i++) { var out = clamp(v * 1.5 - hash(i + 5) * 0.8), x = 175 + hash(i) * 290, y = lerp(365, 600 - h * 0.9, hash(i + 20)); if (out < 1) s += op(1 - out * out, circle(lerp(x, 320, out) + 4 * Math.sin(t * 2 + i), lerp(y, 260, out) + 4 * Math.cos(t * 2.3 + i), 7, "#fff", false, 2)); }
  s += fp(D, "#a9d3e2", 0.3) + P_(D, INK, 6) + P_("M178 600 V470 C180 400 214 372 254 362", "#fff", 9, ' opacity=".85"') + R(136, 622, 368, 20, "#9fc6d4", 4, 9) + R(288, 292, 64, 16, "#d8903c", 3.4, 4) + R(304, 262, 32, 30, "#e7a552", 3.4, 6);
  if (o.pump != null) { var p = 34 * (0.5 + 0.5 * Math.sin(o.pump * 9)); s += R(284, 176, 72, 92, "#e9e4d6", 4, 8) + R(312, 120 - p, 16, 70, STEEL, 3) + fs("M356 190 H440 C462 190 466 214 446 220 L420 224 L432 286 C434 304 404 308 400 290 L388 226 H356 Z", "#5b7f96", 4) + R(270, 104 - p, 100, 22, "#5b7f96", 4, 10); for (i = 0; i < 4; i++) { var q = wrap(t * 1.4 + i / 4, 0, 1), sd = i % 2 ? 1 : -1; s += op(1 - q, circle(320 + sd * (50 + 80 * q), 236 - 30 * q, 7 + 5 * q, "#fff", false, 2)); } }
  return s;
}
function dialP(x, y, s, v) { var g = circle(4, 6, 76, INK, false, 0) + circle(0, 0, 76, "#f8f2e4", false, 5), i; for (i = 0; i <= 8; i++) { var a = (150 + i * 30) * 0.01745; g += line(Math.cos(a) * 56, Math.sin(a) * 56, Math.cos(a) * 66, Math.sin(a) * 66, INK, 4); } var b = (150 + 240 * v) * 0.01745; g += P_("M-48 28 A56 56 0 0 1 -56 -4", HOTM, 8) + line(0, 0, Math.cos(b) * 52, Math.sin(b) * 52, HOTM, 7) + dot(0, 0, 8, INK) + T("ضغط", 0, 48, 24, INK, 800); return G(x, y, s, g); }
// مشرط، قطنة، إيد بجوانتي ماسكة
function scalpel(x, y, s, rot) { return G(x, y, s, fs("M0 0 C-4 -26 -4 -44 8 -62 L22 -58 L14 -20 Z", "#dfe5e8", 3) + R(4, -84, 22, 28, STEEL, 3, 3) + R(3, -230, 24, 150, "#7fa35c", 3.4, 7) + P_("M9 -100 H21 M9 -112 H21 M9 -124 H21 M9 -136 H21", "#4c6b34", 3), rot); }
function gauze(x, y, s, dirty) { return GB(x, y, s, fs("M-60 -34 C-40 -50 40 -50 62 -32 C74 -8 70 28 54 40 C20 52 -30 50 -56 38 C-74 20 -74 -16 -60 -34 Z", "#fffdf6", 4) + P_("M-40 -20 C-10 -30 20 -28 44 -16 M-44 4 C-10 -6 20 -4 50 6 M-36 24 C-6 16 20 18 40 24", "#cfc8b6", 3) + (dirty ? op(dirty, '<ellipse cx="4" cy="6" rx="36" ry="20" fill="' + BLD + '" opacity=".6"/>') : "")); }
// إيد بجوانتي: جاية من تحت يمين، صوابعها فوق (0,0)
function glove(x, y, s, rot, col) { col = col || GLV; var g = cap([[60, 150], [120, 330]], 92, "#f4f3ec") + cap([[34, 84], [62, 160]], 88, col) + R(20, 132, 1, 1, col, 0); g += cap([[-14, 70], [-62, 26], [-54, -8]], 25, col); [[4, 60, -22, -20], [22, 54, 8, -34], [44, 58, 38, -30], [62, 70, 66, -14]].forEach(function (a) { g += cap([[a[0], a[1]], [a[2], a[3]]], 25, col); }); g += fp("M-10 60 C0 40 60 40 76 66 L98 130 L30 150 Z", col); return G(x, y, s, g, rot); }
// ── الضهر من فوق ──
var CP = [[320, 440], [222, 500], [418, 500], [236, 650], [404, 650]];
function markT(x, y, r, k, cuts, bl) { var s = k <= 0 ? "" : op(k, circle(x, y, r, "#a8485a", false, 0).replace(/stroke="[^"]*"/, "") + '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r * 0.8) + '" fill="' + BRU + '" opacity=".7"/><circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r - 2) + '" fill="none" stroke="#7a2a40" stroke-width="4"/>'); if (cuts) for (var i = 0; i < 9; i++) { var cx = x + (i % 3 - 1) * r * 0.42, cy = y + (Math.floor(i / 3) - 1) * r * 0.42; s += P_("M" + f(cx - 3) + " " + f(cy - 6) + " L" + f(cx + 3) + " " + f(cy + 6), BLDD, 4) + (bl ? op(bl, dropS(cx, cy + 8, 0.3 * r / 46, BLD)) : ""); } return s; }
function cupT(x, y, r, k, o) { o = o || {}; k = pop(k); if (k <= 0) return ""; var g = circle(5, 8, r, INK, false, 0) + circle(0, 0, r, "#e2a48c", false, 4) + '<circle r="' + f(r * 0.74) + '" fill="#d2705f"/><circle r="' + f(r * 0.42) + '" fill="#dd8a78"/>' + (o.blood ? op(o.blood, fp("M" + f(-r * 0.86) + " " + f(r * 0.1) + " A" + f(r * 0.88) + " " + f(r * 0.88) + " 0 0 0 " + f(r * 0.86) + " " + f(r * 0.1) + " C" + f(r * 0.4) + " " + f(r * 0.4) + " " + f(-r * 0.4) + " " + f(r * 0.4) + " " + f(-r * 0.86) + " " + f(r * 0.1) + " Z", "#a5281f")) : "") + '<circle r="' + f(r - 2) + '" fill="#bfe2ee" opacity=".34"/><circle r="' + f(r - 9) + '" fill="none" stroke="#fff" stroke-width="3" opacity=".6"/>' + circle(0, 0, r * 0.24, "#e7a552", false, 3) + dot(0, 0, r * 0.09, INK) + P_("M" + f(-r * 0.66) + " " + f(-r * 0.2) + " A" + f(r * 0.7) + " " + f(r * 0.7) + " 0 0 1 " + f(-r * 0.2) + " " + f(-r * 0.66), "#fff", r * 0.13); return G(x, y, k, g); }
function backT(t, o) {
  o = o || {}; var s = bgC("#cfdedb"), i, b = 3 * Math.sin(t * 1.8); for (i = -4; i < 11; i++) s += line(i * 110, -600, i * 110, 1700, "#e6efed", 4) + line(-600, i * 110, 1240, i * 110, "#e6efed", 4);
  s += R(66, 120, 520, 1500, INK, 0, 40) + R(56, 108, 520, 1500, "#6f9aa8", 5, 40) + R(76, 128, 480, 1460, "#82aebb", 0, 30);
  s += R(196, 176, 248, 190, "#f7f3e8", 4, 40) + P_("M220 210 q20 20 0 50 M420 210 q-20 20 0 50", "#cfc8b6", 4);
  // دراعات
  [-1, 1].forEach(function (d) { s += '<g transform="translate(320 0) scale(' + d + ' 1)">' + P_("M176 470 C216 560 212 680 200 860 L196 930", INK, 84) + P_("M176 470 C216 560 212 680 200 860 L196 930", HS1, 77) + P_("M206 560 C226 640 222 720 212 820", HS2, 5, ' opacity=".6"') + '</g>'; });
  // جذع
  var TD = "M250 386 C240 400 170 408 140 440 C118 470 134 560 158 640 C176 710 170 790 160 880 V1000 H480 V880 C470 790 464 710 482 640 C506 560 522 470 500 440 C470 408 400 400 390 386 Z";
  s += fs(TD, HS1, 5) + '<path d="' + TD + '" fill="url(#hatch)" opacity=".25"/>';
  s += P_("M320 420 C316 560 324 700 320 870", HS2, 7, ' opacity=".75"') + P_("M200 470 C190 530 220 590 272 596 M440 470 C450 530 420 590 368 596", HS2, 5, ' opacity=".7"') + P_("M284 800 q-14 22 -8 46 M356 800 q14 22 8 46", HS2, 5, ' opacity=".7"');
  // رقبة وراس (من ورا)
  s += fs("M272 330 C270 380 262 392 240 404 H400 C378 392 370 380 368 330 Z", HS1, 4) + E(236, 276, 14, 24, HS1, 4) + E(404, 276, 14, 24, HS1, 4);
  s += fs("M236 280 C226 180 280 160 320 160 C360 160 414 180 404 280 C402 330 380 352 320 354 C260 352 238 330 236 280 Z", "#2f2622", 5) + P_("M320 200 q-34 10 -44 50 M330 200 q36 12 46 56 M320 230 q-10 40 -30 70 M326 236 q14 40 34 64", "#57463c", 4);
  s += fs("M112 " + f(880 + b) + " C200 862 440 862 528 " + f(880 + b) + " L548 1600 H92 Z", "#f4f0e2", 5) + P_("M104 930 H536 M102 950 H538", "#6f9aa8", 8) + P_("M200 980 q20 60 0 130 M430 980 q-20 70 0 140", "#d5cdb9", 5);
  if (o.red) s += op(o.red, CP.map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="78" fill="#e0523c" opacity=".35"/>'; }).join(""));
  return s + (o.on || "");
}
// ── راجل من قدام: راس (0,0). o: hair, hc, beard, gl نضارة, shirt, coat, sm, worry, gx, gy, pale, l/r إيد [كوع، إيد]
function manB(x, y, s, t, o) {
  o = o || {}; var sk = o.pale ? "#e9d8c4" : o.skin || HS1, sd = o.pale ? "#c5ad95" : HS2, hc = o.hc || "#2f2622", g = "", b = 3 * Math.sin(t * 2), gx = (o.gx || 0) * 7, gy = (o.gy || 0) * 6, bl = wrap(t * 0.31 + (o.ph || 0), 0, 1) > 0.965;
  var sh = o.coat ? "#f6f4ec" : o.shirt || "#c9883e", BD = "M-64 128 C-90 150 -178 156 -204 214 C-222 270 -226 420 -226 640 H226 C226 420 222 270 204 214 C178 156 90 150 64 128 Z";
  var arm = function (a, d) { return a ? cap([[d * 184, 236], a[0], a[1]], 74, sh, 4) + cap([[lerp(a[0][0], a[1][0], 0.86), lerp(a[0][1], a[1][1], 0.86)], a[1]], 44, sk, 4) + circle(a[1][0], a[1][1], 34, o.glv || sk, false, 4) : ""; };
  g += o.bare ? fs(BD, sk, 5) + P_("M-90 210 q50 24 82 8 M90 210 q-50 24 -82 8", sd, 5) : fs(BD, sh, 5) + '<path d="' + BD + '" fill="url(#hatch)" opacity=".35"/>';
  if (o.coat) g += fs("M-58 132 L0 260 L58 132 L30 118 H-30 Z", "#7fb0a8", 4) + fs("M-64 128 L-100 230 L-60 236 L-40 330 L0 262 Z", "#fffdf6", 4) + fs("M64 128 L100 230 L60 236 L40 330 L0 262 Z", "#fffdf6", 4) + P_("M0 262 V640", INK, 4);
  else if (!o.bare) g += P_("M-66 134 C-40 176 40 176 66 134", INK, 5);
  g += fs("M-44 70 V126 C-44 160 44 160 44 126 V70 Z", sk, 5) + P_("M-40 104 C-14 126 14 126 40 104", sd, 7, ' opacity=".7"');
  var H = E(-88, 4, 16, 26, sk, 5) + E(88, 4, 16, 26, sk, 5) + fs("M-86 -20 C-90 -110 90 -110 86 -20 C88 50 62 104 0 110 C-62 104 -88 50 -86 -20 Z", sk, 5);
  if (o.beard) H += fs("M-86 0 C-82 70 -58 116 0 122 C58 116 82 70 86 0 C74 26 60 34 40 34 C18 24 -18 24 -40 34 C-60 34 -74 26 -86 0 Z", o.beard === 1 ? hc : o.beard, 4);
  if (o.bald) H += P_("M-84 -20 C-80 -60 -76 -70 -66 -78 M84 -20 C80 -60 76 -70 66 -78", hc, 16); else H += fs("M-92 -8 C-108 -120 -40 -140 10 -134 C86 -138 104 -80 92 -8 C84 -30 80 -48 70 -60 C30 -46 -20 -50 -56 -72 C-72 -56 -84 -34 -92 -8 Z", hc, 5) + P_("M-60 -100 C-30 -118 20 -118 56 -102", "#6a564a", 5);
  [-1, 1].forEach(function (d) { H += bl ? P_("M" + (d * 36 - 17) + " -6 q17 9 34 0", INK, 5) : E(d * 36, -6, 18, 13, "#fff", 3.4) + dot(d * 36 + gx, -5 + gy, 8.6, "#4a2f20") + dot(d * 36 + gx + 3, -8 + gy, 2.6, "#fff"); var w = (o.worry || 0) * 10; H += P_("M" + d * 18 + " " + f(-32 - w) + " Q" + d * 38 + " -42 " + d * 58 + " " + f(-30 + w * 0.4), hc, 8); });
  if (o.gl) H += circle(-36, -5, 27, "none", false, 5) + circle(36, -5, 27, "none", false, 5) + P_("M-9 -7 Q0 -13 9 -7 M-63 -8 L-86 -12 M63 -8 L86 -12", INK, 5);
  H += P_("M4 2 C10 18 16 26 6 32 C0 34 -6 32 -8 30", sd, 5.5);
  if (o.stache) H += fs("M0 44 C-14 36 -34 42 -42 56 C-24 60 -10 58 0 54 C10 58 24 60 42 56 C34 42 14 36 0 44 Z", hc, 3);
  H += o.talk ? fs("M-20 58 Q0 " + f(64) + " 20 58 Q14 " + f(76 + 9 * Math.abs(Math.sin(t * 11))) + " 0 " + f(78 + 9 * Math.abs(Math.sin(t * 11))) + " Q-14 76 -20 58 Z", "#7d2f2a", 3.4) : P_(o.worry ? "M-18 70 Q0 58 18 68" : o.sm ? "M-26 56 Q0 82 26 56" : "M-18 64 Q0 70 18 64", "#7d2f2a", 6);
  g += '<g transform="translate(0 ' + f(b) + ') rotate(' + f((o.tilt || 0)) + ' 0 90)">' + H + '</g>';
  return GB(x, y, s, g + (o.ex || "") + arm(o.l, -1) + arm(o.r, 1));
}
var DOCH = { coat: 1, gl: 1, hc: "#4a3527", stache: 1 }, PAT = { hc: "#2a211d", beard: 1, shirt: "#5f8f6a" };
function ob(a, b) { var o = {}, k; for (k in a) o[k] = a[k]; for (k in b) o[k] = b[k]; return o; }
// ── جسم كامل من قدام بأعضاء: x 0، الراس عند y=0 بمقاس manB*0.62، الطول ~ 1000
function bodyX(t, o) {
  o = o || {}; var s = "", d, hot_ = o.org || 0, p = 1 + 0.03 * Math.sin(t * 6);
  [-1, 1].forEach(function (d) { s += cap([[d * 128, 176], [d * 176, 330], [d * 182, 480]], 46, HS1, 4) + circle(d * 184, 506, 25, HS1, false, 4) + cap([[d * 58, 560], [d * 60, 760], [d * 58, 960]], 78, HS1, 4) + E(d * 70, 1000, 42, 20, HS1, 4); });
  var TD = "M-40 108 C-60 124 -130 124 -146 160 C-150 220 -112 300 -108 380 C-106 440 -114 500 -116 560 H116 C114 500 106 440 108 380 C112 300 150 220 146 160 C130 124 60 124 40 108 Z";
  s += fs(TD, HS1, 5) + '<path d="' + TD + '" fill="#fbeee0" opacity=".55"/>' + fs("M-118 520 H118 L112 690 H12 L0 600 L-12 690 H-112 Z", "#4d6a86", 5);
  s += fs("M-14 166 C-70 160 -106 250 -98 306 C-70 320 -30 306 -16 290 Z", "#efb9b4", 3.4) + fs("M14 166 C70 160 106 250 98 306 C70 320 40 306 34 270 Z", "#efb9b4", 3.4) + fs("M-8 232 C-14 214 24 206 40 236 C48 268 24 296 12 304 C-10 290 -16 260 -8 232 Z", "#c9433c", 4);
  s += P_("M-90 446 C-94 400 90 400 90 446 V500", "#c99284", 16) + P_("M-60 440 q20 -16 40 0 t40 0 t40 0 M-60 466 q20 -16 40 0 t40 0 t40 0 M-46 492 q20 -14 36 0 t40 0", "#dd9d90", 14) + fs("M22 330 C40 316 92 320 86 360 C80 398 34 402 14 384 C30 370 30 350 22 330 Z", "#e2a07c", 3.6);
  if (hot_) s += op(hot_, '<ellipse cx="-40" cy="344" rx="' + f(110 * p) + '" ry="70" fill="url(#glowO)"/><ellipse cx="-62" cy="424" rx="54" ry="60" fill="url(#glowO)"/><ellipse cx="62" cy="424" rx="54" ry="60" fill="url(#glowO)"/>');
  s += P_("M0 304 V520", "#d0473c", 11) + P_("M-14 312 V520", "#5f7fb0", 9) + P_("M0 420 H48 M0 420 H-48", "#d0473c", 7) + flow([[0, 304], [0, 420], [-46, 420]], t, 5, "#ffd0c4", 0.6, 4, 1, BLDD) + flow([[0, 304], [0, 420], [46, 420]], t, 5, "#ffd0c4", 0.6, 4, 1, BLDD);
  s += fs("M-98 330 C-80 306 10 306 36 326 C30 352 -20 356 -50 380 C-80 396 -104 372 -98 330 Z", mix("#9a4a36", "#b5442c", hot_), 4.4);
  [-1, 1].forEach(function (d) { s += '<g transform="translate(' + d * 60 + ' 424) scale(' + f(d) + ' 1)">' + fs("M-12 -32 C14 -44 30 -20 28 4 C28 30 8 42 -8 32 C-18 20 4 8 -4 -4 C-10 -12 -22 -18 -12 -32 Z", mix("#a5524a", "#c4382c", hot_), 4) + '</g>'; });
  return s;
}
function headOnly(x, y, s, t, o) { return manB(x, y, s, t, o); }
// ── أدوات صغيرة ──
function cupG(x, y, s, o) { o = o || {}; var g = (o.blood ? fp("M-66 " + f(70 - 90 * o.blood) + " H66 L70 74 H-70 Z", BLD, 0.95) : "") + fp("M-74 76 V-14 C-74 -66 -40 -78 -18 -80 V-98 H18 V-80 C40 -78 74 -66 74 -14 V76 Z", "#a9d3e2", 0.42) + P_("M-74 76 V-14 C-74 -66 -40 -78 -18 -80 V-98 H18 V-80 C40 -78 74 -66 74 -14 V76 Z", INK, 5) + P_("M-54 56 V-8 C-54 -36 -40 -50 -26 -56", "#fff", 7, ' opacity=".85"') + R(-84, 70, 168, 14, "#9fc6d4", 4, 7) + R(-24, -108, 48, 14, "#e7a552", 4, 5); return G(x, y, s, g, o.rot || 0); }
function pillB(x, y, s) { return GB(x, y, s, R(-46, -50, 92, 120, "#d8783a", 4, 12) + R(-52, -78, 104, 34, "#f8f2e4", 4, 8) + R(-46, -14, 92, 52, "#fffdf6", 3) + P_("M-18 12 H18 M0 -6 V30", HOTM, 9)); }
function steth(x, y, s) { return GB(x, y, s, P_("M-50 -70 C-60 10 -30 40 0 40 C30 40 60 10 50 -70 M0 40 V80 C0 120 60 120 62 76", INK, 17) + P_("M-50 -70 C-60 10 -30 40 0 40 C30 40 60 10 50 -70 M0 40 V80 C0 120 60 120 62 76", "#3f5a70", 10) + circle(62, 58, 24, STEEL, false, 5) + circle(62, 58, 11, "#f8f2e4", false, 3)); }
function palm(x, y, s, t) { var a = 3 * Math.sin(t * 1.4 + x), g = fs("M-10 0 C-8 -90 -4 -160 4 -220 H20 C14 -160 14 -90 16 0 Z", "#8d6a44", 4) + P_("M-6 -40 H14 M-4 -80 H15 M-2 -120 H15 M0 -160 H16", "#5e452b", 3.4); [-160, -125, -90, -55, -20, 15, 195].forEach(function (d, i) { var r = (d + a * (i % 2 ? 1 : -1)) * 0.01745, ex = 12 + Math.cos(r) * 110, ey = -222 + Math.sin(r) * 80 + 34; g += fs("M12 -224 Q" + f(12 + Math.cos(r) * 62) + " " + f(-250 + Math.sin(r) * 70) + " " + f(ex) + " " + f(ey) + " Q" + f(12 + Math.cos(r) * 50) + " " + f(-222 + Math.sin(r) * 50) + " 12 -214 Z", i % 2 ? "#6b8a44" : "#587537", 3); }); return G(x, y, s, g + dot(0, -206, 7, "#8a4a22") + dot(12, -202, 7, "#8a4a22") + dot(24, -206, 7, "#8a4a22")); }
function mud(x, y, w, h, col) { var s = R(x, y - h, w, h, col, 4) + '<rect x="' + x + '" y="' + (y - h) + '" width="' + w + '" height="' + h + '" fill="url(#hatch)" opacity=".5"/>'; for (var i = 0; i < Math.floor(w / 34); i++) s += circle(x + 18 + i * 34, y - h + 16, 5, "#6d4a2c", false, 1.6); return s + fs("M" + (x + w / 2 - 20) + " " + y + " V" + (y - 58) + " Q" + (x + w / 2) + " " + (y - 80) + " " + (x + w / 2 + 20) + " " + (y - 58) + " V" + y + " Z", "#5e432b", 3.4) + R(x + 14, y - h + 38, 20, 24, "#5e432b", 3); }
function dates(x, y, s) { var g = "", i; for (i = 0; i < 26; i++) { var r = i < 9 ? 0 : i < 17 ? 1 : i < 23 ? 2 : 3, c = [9, 8, 6, 3][r], j = i - [0, 9, 17, 23][r]; g += '<ellipse cx="' + f((j - (c - 1) / 2) * 27) + '" cy="' + (-46 - r * 18) + '" rx="17" ry="11" transform="rotate(' + (i * 37 % 50 - 25) + ' ' + f((j - (c - 1) / 2) * 27) + ' ' + (-46 - r * 18) + ')" fill="' + (i % 3 ? "#7a3f1e" : "#9a5a2a") + '" stroke="' + INK + '" stroke-width="2.6"/>'; } return G(x, y, s, g + fs("M-140 -40 H140 C136 30 110 80 80 90 H-80 C-110 80 -136 30 -140 -40 Z", "#d3a75f", 5) + P_("M-134 -8 H134 M-124 24 H124 M-108 56 H108 M-90 -38 L-60 88 M-30 -38 L-20 88 M30 -38 L20 88 M90 -38 L60 88", "#8d6530", 4)); }
function honey(x, y, s, t) { var g = fs("M-60 -40 C-84 -10 -84 60 -56 84 H56 C84 60 84 -10 60 -40 Z", "#e79a22", 5) + P_("M-54 -10 C-62 20 -58 50 -46 66", "#ffd98a", 9) + R(-62, -62, 124, 26, "#f8f2e4", 4, 8), q = wrap(t * 0.8, 0, 1); g += cap([[70, -190], [16, -120]], 11, "#a8794a") + E(6, -106, 22, 26, "#c98a3c", 4) + P_("M-14 -112 H26 M-12 -100 H24", "#7d5326", 3.4) + R(2, -84, 8, 26, "#e79a22", 0) + dropS(6, -76 + 24 * q, 0.35, "#e79a22"); return G(x, y, s, g); }
function hcard(L_, y, sz, k, w, col) { k = pop(k); if (k <= 0) return ""; w = w || 560; var lh = sz * 1.75, h = L_.length * lh + 56, g = R(-w / 2 + 6, 8, w, h, INK, 0, 20) + R(-w / 2, 0, w, h, "#fbf5e4", 5, 20) + '<rect x="' + (-w / 2 + 11) + '" y="11" width="' + (w - 22) + '" height="' + (h - 22) + '" rx="13" fill="none" stroke="' + (col || "#b98a2c") + '" stroke-width="4"/>'; L_.forEach(function (q, i) { g += T(q, 0, 28 + lh * (i + 0.68), sz, "#2f4a34", 800); }); return G(320, y, k, g); }
function lantern(x, y, s, t) { return G(x, y, s, '<circle cy="10" r="' + f(120 + 8 * Math.sin(t * 5)) + '" fill="url(#glowO)" opacity=".8"/>' + P_("M0 -170 V-70", INK, 5) + fs("M-34 -50 Q0 -92 34 -50 Z", "#b98a2c", 4) + fs("M-38 -50 H38 L30 52 H-30 Z", "#ffdf8e", 4) + P_("M-14 -50 L-10 52 M14 -50 L10 52", "#8a6420", 4) + R(-36, 52, 72, 14, "#b98a2c", 4, 4) + dropS(0, 14, 0.7, "#f08a2a"), 3 * Math.sin(t * 1.6)); }
function horn(x, y, s, rot) { return G(x, y, s, fs("M-52 -20 C-46 10 -10 60 66 74 C80 78 84 62 70 56 C30 36 34 0 40 -26 Z", "#cdb58c", 5) + E(-6, -23, 47, 15, "#6d5434", 4.4) + P_("M-30 4 C-14 26 10 44 40 54", "#8d734a", 4), rot || 0); }
function duskSky(t, a, b) { var s = "", i; for (i = 0; i < 12; i++) s += R(-600, -600 + (i ? 500 + i * 70 : 0), 1840, i ? 1200 : 700, mix(a, b, i / 11), 0); return s; }
function lens(x, y, r, inner, k) { return pbub(x, y, k, cap([[r * 0.72, r * 0.72], [r * 1.3, r * 1.3]], 34, "#8a5a34", 5) + clipD("M" + -r + " 0 A" + r + " " + r + " 0 1 0 " + r + " 0 A" + r + " " + r + " 0 1 0 " + -r + " 0 Z", inner) + circle(0, 0, r, "none", false, 12) + P_("M" + f(-r * 0.75) + " " + f(-r * 0.3) + " A" + f(r * 0.8) + " " + f(r * 0.8) + " 0 0 1 " + f(-r * 0.3) + " " + f(-r * 0.75), "#fff", 9, ' opacity=".8"')); }
