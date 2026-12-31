// ── المشاهد ──  (c = وقت الكلمة من أول السطر)
var c = cue, C1 = [320, 522, 1];
function split2(l, r) { return clipD("M-20 -20 H314 V1100 H-20 Z", l) + clipD("M326 -20 H700 V1100 H326 Z", r) + '<rect x="314" y="-20" width="12" height="1120" fill="' + INK + '"/>'; }
// 0: لو شلت المرارة… إيه اللي هيحصل لجسمك؟
var K0 = function (u) { return mixK(FB, HB, kk(u, 0.15, 1.15)); };
shot(0, K0, function (u, d, t) {
  var a = c(0, "المرارة…"), z = kk(u, a + 0.5, a + 1.0), e = c(0, "لجسمك؟"), K = K0(u);
  return zB({ mood: u > a + 0.6 ? "wow" : "ok", ly: u > a ? 2 : 0, xr: kk(u, -0.1, 0.25), rex: winZ(60, 260, t) + plantZ(560, 850, t), conc: 0.4, hl: 1 - z, dash: z, noG: z > 0.2, gOp: 1 - kk(u, a + 0.8, a + 1.15), gx: -190 * z, gy: 60 * z, gr: -20 * z }, t) + SC(K, qMark(530, 300, u - e + 0.35, t, 1.15));
});
// 1: كيس صغير شبه الكمتراية، تحت الكبد
var K1 = function (u, d) { return mixK(HB, [318, 124, 0.69], kk(u, 0.2, d)); };
shot(1, K1, function (u, d, t) {
  var p = c(1, "الكمتراية،"), l = c(1, "الكبد"), K = K1(u, d), q = PT(K, 236, 600), g = "";
  if (u > p) for (var i = 0; i < 6; i++) { var w = i / 5; g += circle(lerp(486, q[0] + 40, w), lerp(388, q[1] - 60, w) + 30 * Math.sin(w * 3.14), 4.5, ORANGE, false, 1.6); }
  return zB({ hl: 0.7 + 0.3 * (1 - kk(u, l, l + 0.3)), conc: 0.4, dim: 0.3, liv: kk(u, l - 0.1, l + 0.3), ly: 2 }, t)
    + SC(K, op(kk(u, p, p + 0.3), g) + haloP("المرارة", 146, q[1] + 70, 50, GRN, u - 0.1) + pbub(540, 290, u - p + 0.1, circle(5, 7, 92, INK, false, 0) + circle(0, 0, 92, "#fbf4e4", false, 4) + pear(0, 10, 0.62, t)) + haloP("الكبد", 262, PT(K, 0, 300)[1], 54, LIVC, u - l + 0.05));
});
// 2: ناس كتير فاكرة إنها هي اللي بتعمل العصارة
shot(2, camPush(320, 522, 1.0, 1.05), function (u, d, t) {
  var a = c(2, "فاكرة"), b = c(2, "بتعمل"), e = c(2, "الصفرا."), s = roomZ(t, "#dfe4d2");
  s += E(320, 1026, 250, 14, "#2a2622", 0, ' opacity=".22"') + person(505, 775, 2.65, ZP.THINK, { who: "fikri", flip: 1 }) + person(140, 775, 2.65, ZP.THINK, ZZo());
  var k = pop(u - a + 0.15), cl = [[-170, 20, 74], [-110, -80, 80], [0, -120, 96], [110, -84, 82], [172, 16, 74], [110, 100, 78], [0, 120, 84], [-110, 104, 76]];
  s += [[182, 512, 11], [206, 478, 17], [458, 512, 11], [434, 478, 17]].map(function (q) { return k > 0 ? circle(q[0], q[1], q[2], "#fffdf6", false, 3) : ""; }).join("");
  var g = cl.map(function (q) { return circle(q[0], q[1], q[2], "#fffdf6", false, 4); }).join("") + E(0, 0, 176, 128, "#fffdf6", 0);
  g += G(-10, -98, 1.0, zG({ fill: 0.8, conc: 0.4 }, t), 8) + gearS(-114, 6, 40, t, 1.6, "#b9bcc0") + gearS(106, -34, 32, t, -2, "#b9bcc0");
  if (u > b - 0.1) for (var i = 0; i < 3; i++) { var q = wrap(t * 0.9 + i / 3, 0, 1); g += op(Math.sin(q * 3.14), dropZ(110, 10 + q * 80, 0.62, BL)); }
  s += G(320, 318, k * 0.86, g);
  return s + haloP("؟", 540, 200, 90, ORANGE, u - b) + noX(320, 318, 138, u - e - 0.1);
});
// 3: اللي بيعملها هو الكبد، أكتر من نص لتر كل يوم
var K3 = function (u, d) { return mixK(HB, [320, 126, 0.7], kk(u, 0, d)); };
shot(3, K3, function (u, d, t) {
  var a = c(3, "الكبد،"), b = c(3, "أكتر"), e = c(3, "كل"), s, L0 = [[130, 330], [190, 250], [270, 220], [330, 240], [210, 370], [290, 300], [440, 230], [120, 410], [500, 250], [370, 290]];
  var dr = clipD(ZLIV, L0.map(function (q, i) { var p = wrap(t * 0.55 + i * 0.37, 0, 1), to = q[0] > 360 ? [430, 306] : [274, 340]; return op(kk(u, 0.4, 0.9) * Math.min(1, p * 5) * (1 - Math.pow(p, 6)), dropZ(lerp(q[0], to[0], p * p), lerp(q[1], to[1], p * p), 0.6, BL)); }).join(""));
  s = zB({ mood: u > b ? "wow" : "ok", dim: 0.6, conc: 0.4, fill: 0.6, liv: kk(u, 0.3, a), over: dr + op(kk(u, 0.6, 1), bf(ZHA, t, 5, 0.6, 6) + bf(ZHB, t, 5, 0.6, 6) + bf(ZCB, t, 7, 0.5, 6)) }, t);
  var K = K3(u, d), o = haloP("الكبد", 262, PT(K, 0, 296)[1], 54, LIVC, u - a + 0.1);
  var F = kk(u, b, b + 1.2), B = "M-34 -190 V-146 C-36 -112 -78 -104 -80 -62 V150 Q-80 172 -58 172 H58 Q80 172 80 150 V-62 C78 -104 36 -112 34 -146 V-190 Z", lv = lerp(170, 26, F);
  o += pbub(536, 318, u - b + 0.35, G(0, 0, 0.7, '<path d="' + B + '" fill="#eef4f2" stroke="' + INK + '" stroke-width="5"/>' + clipD(B, '<path d="M-90 ' + f(lv) + ' q22 ' + f(-8 * Math.sin(t * 6)) + ' 45 0 t45 0 t45 0 t45 0 V190 H-90 Z" fill="' + BL + '"/>') + '<path d="' + B + '" fill="none" stroke="' + INK + '" stroke-width="5"/>' + R(-42, -210, 84, 26, GRN, 4, 5) + shine("M-60 -46 V130", 9, 0.7) + op(kk(u, b + 0.6, b + 0.9), halo("+½", 0, 116, 66, INK) + halo("لتر", 0, 14, 54, INK))));
  o += pbub(108, 280, u - e + 0.1, clockC(0, 0, 72, Math.min(0.999, kk(u, e, e + 0.9)), t, ORANGE)) + haloP("كل يوم", 108, 408, 42, INK, u - e);
  return s + SC(K, o);
});
// 4: مجرد مخزن، بتشيل العصارة وتسحب منها المية
shot(4, function (u) { return mixK(HB, [232, 545, 1.45], kk(u, 1.1, 2.2)); }, function (u, d, t) {
  var a = c(4, "بتشيل"), b = c(4, "وتسحب"), m = c(4, "المية"), e = c(4, "مركزة."), over = op(1 - kk(u, b, b + 0.5), bf(ZHA, t, 5, 0.6, 6) + bf(ZHB, t, 5, 0.6, 6) + bf(ZCY.slice().reverse(), t, 5, 0.8, 5));
  if (u > b) for (var i = 0; i < 14; i++) { var q = wrap(t * 0.7 + i / 14, 0, 1), sd = i % 2 ? 1 : -1, y = 60 + hash(i + 2) * 100, lx = sd * (34 + q * 80), r = ZR * Math.PI / 180, X = ZN[0] + ZS * (lx * Math.cos(r) - y * Math.sin(r)), Y = ZN[1] + ZS * (lx * Math.sin(r) + y * Math.cos(r)); over += op(kk(u, b, m) * Math.sin(q * 3.14), dropZ(X, Y, 0.42, WATC, sd > 0 ? -68 : 112)); }
  var s = zB({ fill: lerp(0.15, 1, kk(u, a - 0.6, b)) - 0.22 * kk(u, m, e), conc: kk(u, m, e + 0.2), dim: 0.35, hl: 0.35, over: over }, t);
  s += op(1 - kk(u, b - 0.2, b), haloP("مخزن", 200, 720, 46, GRN, u - c(4, "مخزن،") + 0.1)) + op(1 - kk(u, e - 0.35, e - 0.15), haloP("مية", 104, 690, 36, "#2f6fa0", u - m + 0.05)) + haloP("مركزة", 226, 726, 42, BD, u - e + 0.1);
  return s;
});
// 5: أكلة دسمة → بتتعصر
shot(5, function (u) { var a = c(5, "بتتعصر") - 0.08; if (u < a) return [lerp(320, 330, u / a), 540, lerp(1, 1.06, u / a)]; return mixK(mixK(HB, [262, 560, 1.3], kk(u, a + 0.25, a + 0.85)), [310, 122, 0.69], kk(u, c(5, "على") - 0.3, d5())); }, function (u, d, t) {
  var a = c(5, "بتتعصر") - 0.08;
  if (u < a) {
    var s = roomZ(t) + winZ(420, 230, t) + stool(150, 700), P = lerpPose(ZP.SITF, Object.assign({}, ZP.SITF, { ua1: 30, fa1: -86 }), 0.5 + 0.5 * Math.sin(t * 7)), W = jw(150, 684, 3.6, P, "W1");
    return s + person(150, 684, 3.6, P, ZZo({ mouth: Math.sin(t * 7) > 0 })) + chick(W[0] + 34, W[1] - 26, 0.5, -60) + tableZ(270, 620, 640) + plateS(440, 622, 130, chick(390, 592, 0.72, 0) + chick(490, 590, 0.72, 170) + fries(440, 560, 0.62)) + steam(440, 500, t, 1) + haloP("دسمة", 470, 800, 62, "#a8740a", u - c(5, "دسمة،") + 0.12);
  }
  var v = u - a, k = Math.min(1, v / 0.22), sq = ease(k) * (0.93 + 0.07 * Math.cos(v * 12)), m = kk(u, a + 0.1, c(5, "واحدة") + 0.3), top = "";
  for (var i = 0; i < 4; i++) { var y = [70, 70, 128, 128][i], sd = i % 2 ? 1 : -1, r = ZR * Math.PI / 180, F = function (x) { return [ZN[0] + ZS * (x * Math.cos(r) - y * Math.sin(r)), ZN[1] + ZS * (x * Math.sin(r) + y * Math.cos(r))]; }, A = F(sd * 112), B = F(sd * (52 + 8 * Math.sin(t * 14))); top += arrow(A[0], A[1], B[0], B[1], ORANGE, 9, k); }
  var DP = ZDU.slice(3), e = kk(u, c(5, "على") - 0.2, d);
  return zB({ mood: "happy", sq: sq, conc: 0.9, fill: lerp(1, 0.45, m), hl: 0.7, open: m, over: fatD(t, 1, 13) + '<path d="' + smooth(DP) + '" stroke="' + BL + '" stroke-width="30" stroke-linecap="round" fill="none" opacity=".75" stroke-dasharray="' + f(330 * e) + ' 900"/>' + op(e, fatD(t, 1, 11)) + bf(ZCY.concat(ZCB.slice(1)), t, 15, 0.85, 7.5, m), top: top }, t);
});
function d5() { return LN[5].end - LN[5].start; }
// 6: بتفتت الدهون لنقط صغيرة
shot(6, camPush(320, 540, 1.0, 1.05), function (u, d, t) {
  var s = zTun(t), a = c(6, "بتفتت"), b = c(6, "لنقط"), h = c(6, "يهضمها."), k1 = kk(u, a + 0.2, a + 0.75), k2 = kk(u, b - 0.1, b + 0.5), i, j, x0 = lerp(-160, 300, kk(u, -0.2, 0.7)), y0 = 560;
  function coatZ(x, y, r, n, k) { var g = ""; for (var i = 0; i < n; i++) { var w = i / n * 6.283 + t * 0.4, q = r + lerp(160, 4, k); g += dropZ(x + Math.cos(w) * q, y + Math.sin(w) * q, Math.max(0.14, Math.min(0.34, r / 260)), BL, w * 57.3 - 90); } return g; }
  var ap = kk(u, 0, 0.75);
  s += op(1 - kk(u, a, a + 0.4), [0, 1, 2, 3, 4].map(function (i) { var p = wrap(t * 0.9 + i / 5, 0, 1); return dropZ(300 + 40 * Math.sin(i * 2), 300 + p * 130, 0.5, BL); }).join(""));
  if (k1 < 1) { var w = 1 + 0.05 * Math.sin(t * 14) * kk(u, a - 0.2, a); s += op(1 - k1 * 1.4, '<g transform="translate(' + f(x0) + ' ' + y0 + ') scale(' + w.toFixed(3) + ' ' + (2 - w).toFixed(3) + ')">' + fatZ(0, 0, 128) + '</g>' + coatZ(x0, y0, 128, 22, ap)); }
  if (k1 > 0) for (i = 0; i < 4; i++) { var an = i * 1.571 + 0.785, px = 300 + Math.cos(an) * lerp(56, 150, k1), py = y0 + Math.sin(an) * lerp(56, 112, k1) + 5 * Math.sin(t * 2 + i);
    if (k2 < 1) s += op(k1 * 2 * (1 - k2 * 1.4), fatZ(px, py, 62) + coatZ(px, py, 62, 12, 1));
    if (k2 > 0) for (j = 0; j < 5; j++) { var B = j * 1.257 + i, e = clamp((u - h + 0.15 - ((i * 5 + j) % 7) * 0.07) / 0.35), r = [27, 22, 29, 20, 24][j] * (1 - e), qx = 320 + (px - 300) * lerp(1, 1.35, k2) + Math.cos(B) * lerp(20, 58, k2), qy = py + Math.sin(B) * lerp(20, 52, k2) + 6 * Math.sin(t * 2.4 + i * 3 + j); if (r > 3) s += op(k2 * 2, fatZ(qx, qy, r) + coatZ(qx, qy, r, 7, 1)); } }
  var en = kk(u, h - 0.45, h); if (en > 0) [[120, 470, 0], [520, 470, 1], [120, 650, 0], [520, 650, 1], [320, 560, 0]].forEach(function (q, i) { s += op(en * 2, enzZ(q[0] + (q[2] ? 1 : -1) * 260 * (1 - en) + 14 * Math.sin(t * 5 + i), q[1], 1.05, Math.abs(Math.sin(t * 10 + i)), q[2])); });
  s += op(1 - kk(u, a - 0.3, a), haloP("العصارة", 320, 250, 58, GRN, u)) + op(1 - kk(u, b - 0.2, b), haloP("الدهون", 400, 930, 62, "#a8740a", u - c(6, "الدهون") + 0.1)) + op(1 - kk(u, h - 0.5, h - 0.3), haloP("نقط صغيرة", 400, 930, 62, "#a8740a", u - b)) + haloP("هضم", 400, 930, 66, "#2f5f8f", u - h + 0.2);
  return s + lensP(112, 912, 92, 1, G(0, 0, 0.19, G(-320, -290, 1, zB({ noG: 0, conc: 0.6, mood: "happy", room: "#dfe4d2" }, t) + ring(290, 740, 130, t, 1).replace(/stroke-width="[^"]*"/g, 'stroke-width="26"'))), "#dfe4d2");
});
// 7: لو المخزن اتشال، مين هيهضم الدهون؟
var K7 = function (u, d) { return mixK(HB, [320, 150, 0.72], kk(u, 0.3, d)); };
shot(7, K7, function (u, d, t) {
  var a = c(7, "اتشال،"), b = c(7, "مين"), k = kk(u, a, a + 0.5), K = K7(u, d);
  return zB({ mood: u > a ? "wow" : "ok", ly: 2, conc: 0.7, gOp: 1 - kk(u, a + 0.2, a + 0.55), gx: -180 * k, gy: 40 * k, dash: kk(u, a, a + 0.3), noG: u > a + 0.1, dim: 0.1, over: fatD(t, kk(u, 0.2, 0.6), lerp(13, 23, kk(u, b - 0.2, d))) }, t) + SC(K, qMark(530, 300, u - a - 0.3, t, 1.15) + haloP("الدهون", 470, 962, 54, "#a8740a", u - c(7, "الدهون؟") + 0.15));
});
// 8: العملية
shot(8, function (u) { var a = c(8, "القناة") - 0.12; if (u < a) return [320, 522, 1 + 0.05 * u]; return mixK(mixK(HB, [300, 470, 1.6], kk(u, a + 0.1, a + 0.6)), [320, 140, 0.69], kk(u, c(8, "ويطلعها") - 0.15, c(8, "فتحة"))); }, function (u, d, t) {
  var a = c(8, "القناة"), b = c(8, "ويطلعها"), e = c(8, "فتحة"), k = kk(u, b, e + 0.35), cl = kk(u, a + 0.1, a + 0.5), top = "", HX = 330, HY = 852;
  var tx = lerp(ZN[0], HX, k), ty = lerp(ZN[1], HY - 30, k * k);
  top += op(kk(u, b - 0.3, b), E(HX, HY, 48, 24, "#5d2a22", 5) + E(HX, HY, 58, 32, "none", 5));
  // ماسك الجراحة
  var gx = lerp(520, 330, kk(u, a - 0.5, a)) + 190 * kk(u, a + 0.8, a + 1.1), gy = lerp(640, 470, kk(u, a - 0.5, a)) + 170 * kk(u, a + 0.8, a + 1.1);
  top += u < a + 1.2 ? P_("M" + f(gx + 16) + " " + f(gy + 16) + " L" + f(gx + 460) + " " + f(gy + 440), INK, 21) + P_("M" + f(gx + 16) + " " + f(gy + 16) + " L" + f(gx + 460) + " " + f(gy + 440), "#c9ced3", 15) + P_("M" + f(gx + 20) + " " + f(gy + 14) + " L" + f(gx - 16 + 5 * cl) + " " + f(gy - 26 + 4 * (1 - cl)) + " M" + f(gx + 14) + " " + f(gy + 20) + " L" + f(gx - 30 + 9 * cl) + " " + f(gy - 6 - 6 * cl), INK, 9) + P_("M" + f(gx + 20) + " " + f(gy + 14) + " L" + f(gx - 16 + 5 * cl) + " " + f(gy - 26 + 4 * (1 - cl)) + " M" + f(gx + 14) + " " + f(gy + 20) + " L" + f(gx - 30 + 9 * cl) + " " + f(gy - 6 - 6 * cl), "#e6e9ec", 5) : "";
  var s = zB({ mood: "sleep", room: "#d5e6e3", conc: 0.7, fill: lerp(1, 0.3, k), clip: cl, dim: 0.2, noG: u > b, dash: kk(u, b, b + 0.3), gx: tx - ZN[0], gy: ty - ZN[1], gs: lerp(1, 0.42, k), gOp: 1 - kk(u, e + 0.3, e + 0.55), hl: 0, top: top }, t);
  s += op(1 - kk(u, b - 0.4, b - 0.15), haloP("قفل القناة", 300, 350, 34, ORANGE, u - a - 0.2));
  s += u > b ? SC([320, 140, 0.69], arrow(520, 880, 400, 1026, ORANGE, 10, kk(u, e, e + 0.3)) + haloP("فتحة صغيرة", 480, 862, 46, ORANGE, u - e + 0.05)) : "";
  // الدكتور
  var ds = roomZ(t, "#d5e6e3");
  if (u < a - 0.12) return ds + P_("M150 -60 V150 L230 190", INK, 13) + P_("M150 -60 V150 L230 190", "#c9ced3", 8) + shape("M150 236 C160 180 300 180 310 236 Z", "#c9ced3", true, 3.6) + shape("M166 238 H294 L400 640 H60 Z", "#fff6cf", false, 0).replace(/stroke-width="0"/, 'stroke-width="0" opacity=".45"')
    + person(400, 640, 3.4, Object.assign({}, POSE.STAND, { tr: -96, ua1: 40 + 5 * Math.sin(t * 5), fa1: 60, ua2: 52, fa2: 44, hd: 16 }), { who: "fikri", flip: 1 }) + R(50, 730, 540, 34, "#a9c3cf", 3.6, 12) + R(100, 764, 24, 190, STEEL, 3) + R(516, 764, 24, 190, STEEL, 3) + person(300, 696, 2.6, POSE.LIE, ZZo({ eyes: 0 }));
  return s;
});
// 9: الطريق الأساسي مفتوح
var K9 = function (u, d) { return mixK(HB, [320, 160, 0.73], kk(u, 0.4, d)); };
shot(9, K9, function (u, d, t) {
  var a = c(9, "الكبد"), b = c(9, "للأمعاء"), e = c(9, "مفتوح"), m = kk(u, 0.2, b + 0.4), P = ZHA.concat(ZCB.slice(1)), K = K9(u, d);
  return zB({ mood: u > e ? "happy" : "ok", ly: 2, noG: 1, gOp: 0, dash: 0.7, dim: 0.35, liv: kk(u, a - 0.2, a + 0.2) * (1 - kk(u, b, b + 0.3)), open: m, over: '<path d="' + smooth(P) + '" stroke="' + mixC(BL, "#c6e23c", 0.5 + 0.5 * Math.sin(t * 6)) + '" stroke-width="14" fill="none" stroke-dasharray="' + f(470 * m) + ' 900"/>' + bf(P, t, 12, 0.5, 8, m) + '<path d="' + smooth(ZDU.slice(3)) + '" stroke="' + BL + '" stroke-width="28" stroke-linecap="round" fill="none" opacity=".7" stroke-dasharray="' + f(300 * kk(u, b, d)) + ' 900"/>' + arrow(470, 430, 470, lerp(430, 680, kk(u, 0.6, b)), GRN, 18, kk(u, 0.5, 0.8)) }, t)
    + SC(K, haloP("الكبد", 250, PT(K, 0, 300)[1], 50, LIVC, u - a + 0.05) + haloP("الأمعاء", 176, 990, 48, LIVC, u - b + 0.05) + G(530, 280, 1.2, check(0, 0, u - e + 0.05)) + haloP("مفتوح", 530, 400, 50, GRN, u - e + 0.05));
});
// 10: الكبد يكمل شغله
var K10 = function (u, d) { return mixK([320, 130, 0.7], HB, kk(u, 0, d)); };
shot(10, K10, function (u, d, t) {
  var b = c(10, "ولا"), K = K10(u, d), L0 = [[130, 330], [190, 250], [270, 220], [330, 240], [210, 370], [290, 300], [440, 230], [120, 410], [500, 250]], n = kk(u, b - 0.1, b + 0.2);
  var s = zB({ mood: u > b - 0.1 ? "whistle" : "ok", noG: 1, gOp: 0, dash: 0.5, dim: 0.45, liv: 1, open: 1, over: gearS(120, 300, 50, t, 1.4, "#f3c64a") + gearS(196, 258, 36, t, -1.9, "#f4efe0") + clipD(ZLIV, L0.map(function (q, i) { var p = wrap(t * 0.6 + i * 0.37, 0, 1), to = q[0] > 360 ? [430, 306] : [274, 340]; return op(Math.min(1, p * 5) * (1 - Math.pow(p, 6)), dropZ(lerp(q[0], to[0], p * p), lerp(q[1], to[1], p * p), 0.7, BL)); }).join("")) + dripP(ZHA.concat(ZCB.slice(1)), t, 8, 0.4, 1, 0.5) }, t);
  return s + SC(K, op(n, [0, 1, 2, 3].map(function (i) { var p = wrap(t * 0.45 + i / 4, 0, 1), sd = i % 2 ? 1 : -1; return op(Math.sin(p * 3.14), T(i % 2 ? "♪" : "♫", 320 + sd * (150 + p * 50), 400 - p * 190, 62, i % 2 ? ORANGE : GRN, 900)); }).join("")));
});
// 11: نقطة نقطة طول اليوم
var K11 = function (u, d) { var a = c(11, "بتنزل"), e = c(11, "طول"); return mixK(mixK(HB, [330, 640, 1.25], kk(u, a - 0.4, a + 0.5)), HB, kk(u, e - 0.35, e + 0.35)); };
shot(11, K11, function (u, d, t) {
  var a = c(11, "تتخزن،"), b = c(11, "نقطة"), e = c(11, "طول"), P = ZHA.concat(ZCB.slice(1)), K = K11(u, d);
  var s = zB({ mood: u > e ? "happy" : "ok", ly: 2, noG: 1, gOp: 0, dash: 1, dim: 0.1, open: 0.5 + 0.5 * Math.sin(t * 5), over: dripP(P, t, 7, 0.32, 1, 0.5) + [0, 1, 2].map(function (i) { var p = wrap(t * 0.8 + i / 3, 0, 1), q = along([[296, 726], [270, 756], [270, 790], [320, 838], [400, 842]], p); return op(1 - p * p, dropZ(q[0], q[1], 0.55 * (1 - p * 0.3), BL)); }).join("") + op(1 - kk(u, a + 0.5, a + 0.8), G(212, 540, 1, noX(0, 0, 66, u - a + 0.05))) }, t);
  s += op(1 - kk(u, e - 0.3, e - 0.1), haloP("نقطة", 470, 600, 42, GRN, u - b) + haloP("نقطة", 470, 660, 42, GRN, u - b - 0.35));
  return s + SC(K, pbub(530, 300, u - e + 0.1, circle(4, 6, 92, INK, false, 0) + circle(0, 0, 92, mixC("#bfe0ee", "#2e3a5c", 0.5 + 0.5 * Math.sin((u - e) * 5 - 1.2)), false, 4) + [0, 1].map(function (i) { var w = (u - e) * 5 - 1.6 + i * Math.PI, X = Math.cos(w) * 54, Y = Math.sin(w) * 54; return i ? shape("M" + f(X - 4) + " " + f(Y - 20) + " a20 20 0 1 0 16 32 a18 18 0 0 1 -16 -32 Z", "#f4efe0", false, 2) : circle(X, Y, 19, "#f3c64a", false, 2.6); }).join("") + clipD("M-92 0 a92 92 0 0 0 184 0 Z", '<rect x="-92" y="22" width="184" height="80" fill="#8fb05c" stroke="' + INK + '" stroke-width="3"/>') + circle(0, 0, 92, "none", false, 4)) + haloP("نقطة نقطة", 480, 985, 50, GRN, u - e + 0.05));
});
// 12: قبل / بعد
shot(12, camPush(320, 522, 1.0, 1.03), function (u, d, t) {
  var b = c(12, "بس"), e = c(12, "الدفعة"), p = wrap(t * 0.62, 0, 1), sq = p < 0.5 ? ease(Math.min(1, p / 0.16)) : 1 - ease((p - 0.5) / 0.3), P = ZCY.concat(ZCB.slice(1));
  var L = '<g transform="translate(483 522) scale(.5) translate(-320 -290)">' + zB({ conc: 0.9, sq: sq, fill: lerp(1, 0.5, sq), open: sq, over: fatD(t, 1, 12) + op(sq, bf(P, t, 18, 1.2, 8) + '<path d="' + smooth(ZDU.slice(3)) + '" stroke="' + BL + '" stroke-width="34" stroke-linecap="round" fill="none" opacity=".8" stroke-dasharray="' + f(330 * sq) + ' 900"/>') }, t) + '</g>';
  var Rr = '<g transform="translate(157 522) scale(.5) translate(-320 -290)">' + zB({ mood: u > c(12, "بتهضم") && u < b ? "happy" : "ok", room: "#dfe4d2", noG: 1, gOp: 0, dash: 0.8, open: 0.4, over: fatD(t, 1, lerp(12, 9, kk(u, 0.4, b))) + dripP(ZHA.concat(ZCB.slice(1)), t, 6, 0.28, 1, 0.62) }, t) + '</g>';
  var s = '<rect x="-700" y="-700" width="2040" height="2500" fill="#eebfa4"/>' + split2(Rr, L);
  s += tag("بعد", 157, 905, u + 0.05, GRN, 44) + tag("قبل", 483, 905, u + 0.05, ORANGE, 44) + check(262, 210, u - c(12, "بتهضم") - 0.1);
  return s + haloP("دفعة قوية", 483, 1002, 46, ORANGE, u - e + 0.05);
});
// 13: طبق محمر مرة واحدة
shot(13, function (u) { var k = kk(u, c(13, "ممكن") - 0.2, c(13, "ممكن") + 0.5); return [lerp(330, 250, k), lerp(540, 560, k), lerp(1, 1.35, k)]; }, function (u, d, t) {
  var b = c(13, "ممكن"), g = c(13, "بانتفاخ"), w = c(13, "وتقل."), bl = kk(u, g - 0.25, g + 0.4), P = u < b - 0.1 ? lerpPose(ZP.SITF, Object.assign({}, ZP.SITF, { ua1: 30, fa1: -86 }), 0.5 + 0.5 * Math.sin(t * 7)) : lerpPose(ZP.SITF, Object.assign({}, ZP.SITF, { tr: -100, ua1: 100, fa1: 14, ua2: 95, fa2: 10, hd: 14 }), kk(u, b - 0.1, b + 0.3)), W = jw(160, 684, 3.6, P, "W1");
  var s = roomZ(t) + winZ(430, 220, t) + stool(160, 700) + person(160, 684, 3.6, P, ZZo({ belly: bl * (1 + 0.06 * Math.sin(t * 5)), mouth: u < b ? Math.sin(t * 7) > 0 : 1, eyes: u > w ? 0 : 1 })) + (u < b - 0.1 ? chick(W[0] + 34, W[1] - 26, 0.5, -60) : "");
  s += tableZ(296, 640, 640) + plateS(460, 622, 140, op(1 - 0.0, chick(400, 594, 0.72, 0) + (u < b ? chick(510, 592, 0.72, 170) + fries(456, 556, 0.66) + chick(452, 540, 0.62, 20) : ""))) + steam(460, 480, t, 1 - kk(u, b - 0.4, b));
  if (bl > 0) s += glw(210, 610, 110, 110, "zR", bl * (0.6 + 0.3 * Math.sin(t * 6))) + haloP("انتفاخ", 170, 850, 50, ORANGE, u - g + 0.05);
  if (u > g) for (var i = 0; i < 4; i++) { var q = wrap(t * 0.6 + i / 4, 0, 1); s += op(Math.sin(q * 3.14), circle(206 + 26 * Math.sin(i * 2.3), 640 - q * 80, 6 + 3 * (i % 2), "#fbf4e4", false, 2.4)); }
  return s;
});
// 14: إسهال، والعصارة بتوصل للقولون
var K14 = function (u, d) { return u < c(14, "العصارة") - 0.1 ? [320, 522, 1] : mixK(MB, [320, 190, 0.7], kk(u, c(14, "للقولون"), d)); };
shot(14, K14, function (u, d, t) {
  var a = c(14, "إسهال،"), b = c(14, "العصارة"), e = c(14, "للقولون"), h = c(14, "وتهيجه."), r = kk(u, h - 0.2, h + 0.3);
  if (u < b - 0.1) { var s = roomZ(t, "#cfe0de") + R(450, 330, 170, 620, "#8a6238", 4, 6) + R(474, 366, 122, 220, "#9c7244", 2.6, 4) + circle(474, 660, 11, "#e2c26a", false, 2.6) + tag("WC", 535, 270, u + 0.2, INK, 44), x = lerp(60, 330, clamp(u / (b - 0.1))), p = 0.5 + 0.5 * Math.sin(t * 13);
    return s + person(x, 660 + 8 * Math.sin(t * 26), 3.4, lerpPose(ZP.RUN, ZP.RUN2, p), ZZo({ mouth: 1 })) + dropZ(x + 10, 400, 0.6, WATC, -30) + P_("M" + f(x - 120) + " 560 h-60 M" + f(x - 130) + " 640 h-80 M" + f(x - 120) + " 720 h-60", INK, 5); }
  return zMap({ mood: r > 0.2 ? "pain" : "ok", ly: 2, bile: kk(u, b - 0.2, e + 0.1), cb: kk(u, e, h + 0.4), red: r, wat: r, over: r > 0 ? glw(320, 700, 340, 300, "zR", r * 0.35 * (0.7 + 0.3 * Math.sin(t * 9))) : "" }, t) + SC(K14(u, d), haloP("القولون", 424, PT(K14(u, d), 0, 424)[1], 48, LIVC, u - e));
});
// 15: بيتحسن في كام أسبوع أو شهر
var K15 = function (u, d) { return mixK([320, 190, 0.7], MB, kk(u, 0, d)); };
shot(15, K15, function (u, d, t) {
  var a = c(15, "بيتحسن"), b = c(15, "أسبوع"), e = c(15, "شهر."), k = kk(u, a - 0.1, b + 0.3), s = zMap({ mood: k > 0.75 ? "happy" : k > 0.3 ? "ok" : "pain", bile: 1, cb: 1 - 0.85 * k, red: 1 - k, wat: 1 - k }, t);
  s += SC(K15(u, d), G(528, 300, 0.64, pbub(0, 0, u - a - 0.35, circle(6, 8, 152, INK, false, 0) + circle(0, 0, 152, "#fbf4e4", false, 4) + (function () { var n = u < e - 0.1 ? Math.min(3, Math.floor(clamp((u - a - 0.3) / (e - a - 0.4)) * 4)) : 4, fr = u < e - 0.1 ? wrap(clamp((u - a - 0.3) / (e - a - 0.4)) * 4, 0, 1) : 1; return R(-92, -84, 192, 184, "#e8dfc8", 3, 8) + R(-98, -90, 192, 184, "#fffdf6", 3.4, 8) + R(-98, -90, 192, 50, n < 4 ? ORANGE : GRN, 3.4, 8) + circle(-50, -92, 8, INK, false, 0) + circle(46, -92, 8, INK, false, 0) + T(n < 4 ? "أسبوع" : "شهر", -2, -52, 34, "#fff", 900) + T(n < 4 ? ar(n + 1) : "✓", -2, 62, 92, n < 4 ? INK : GRN, 900) + (fr < 0.35 && n > 0 && n < 4 ? '<g transform="translate(-98 -40) rotate(' + f(-80 * fr / 0.35) + ')">' + op(1 - fr / 0.35, R(0, 0, 192, 134, "#fffdf6", 3)) + '</g>' : ""); })())));
  return s + SC(K15(u, d), tag("بيتحسن", 112, 300, u - a + 0.05, GRN, 40));
});
// 16: وجبات صغيرة
shot(16, camPush(320, 540, 1.0, 1.04), function (u, d, t) {
  var a = c(16, "قسم"), b = c(16, "وجبات"), s = zDefs() + '<rect x="-700" y="-700" width="2040" height="2500" fill="#a97a4c"/>', i; for (i = -4; i < 9; i++) s += '<rect x="-700" y="' + (i * 150 - 40) + '" width="2040" height="150" fill="' + (i % 2 ? "#b58656" : "#a97a4c") + '" stroke="#7d5430" stroke-width="3"/>';
  s += '<rect x="-700" y="-700" width="2040" height="2500" fill="url(#hatch)" opacity=".4"/>';
  var k = kk(u, a - 0.05, a + 0.45), S0 = 1 - k;
  if (S0 > 0) s += op(S0 * 1.6, circle(328, 580, 262 * lerp(1, 0.7, k), INK, false, 0) + circle(320, 570, 262 * lerp(1, 0.7, k), "#fbf7ea", false, 4) + circle(320, 570, 200 * lerp(1, 0.7, k), "#f1ead6", false, 2.4) + G(320, 570, lerp(1, 0.6, k), chick(-90, -60, 1.0, 10) + chick(80, -90, 0.95, 160) + broc(-90, 70, 1.0) + carrot(60, 100, 0.9, -20) + broc(100, 20, 0.9) + E(0, 6, 70, 52, "#fdfaf0", 3.4) + circle(0, 6, 26, "#f2b83c", false, 2.6)));
  for (i = 0; i < 5; i++) { var w = -1.571 + i * 1.2566, q = pop(u - a - 0.12 - i * 0.12), z = kk(u, a, a + 0.5 + i * 0.1); if (q > 0) s += G(320 + Math.cos(w) * 205 * z, 600 + Math.sin(w) * 215 * z, q, plateTop(0, 0, 96, i, t)); }
  s += pbub(320, 600, u - b + 0.1, clockC(0, 0, 80, wrap(t * 0.35, 0, 0.999), t, ORANGE));
  return s + op(1 - kk(u, a - 0.2, a), haloP("طبق كبير", 320, 920, 56, "#fff", -1)) + haloP("وجبات صغيرة", 320, 970, 54, GRN, u - b);
});
// 17: قلل المقلي، وزود الشوفان
shot(17, camPush(320, 540, 1.0, 1.03), function (u, d, t) {
  var a = c(17, "المقلي"), b = c(17, "وزود"), o = c(17, "الشوفان"), h = c(17, "والخضار"), e = c(17, "واحدة"), k = kk(u, b - 0.15, b + 0.35), s = roomZ(t, "#e2e6cf") + R(-100, 780, 840, 34, "#9a6a3e", 3.6) + R(-100, 814, 840, 400, "#b98a5c", 0);
  var L = lerp(0, -800, k);
  s += G(L, 0, 1, plateS(320, 764, 230, chick(200, 712, 1.05, 0) + chick(430, 712, 1.05, 172) + chick(320, 640, 1.0, 20) + fries(320, 590, 1.0)) + steam(320, 440, t, 1) + noX(320, 640, 165, u - a - 0.15) + arrow(560, 420, 560, 560, ORANGE, 16, kk(u, 0.1, 0.5)));
  s += G(lerp(560, 0, k), 0, 1, pbub(320, 662, u - o + 0.2, oat(0, 0, 1.3, t)));
  [[96, 690, 0], [548, 690, 1], [170, 440, 2], [470, 440, 1], [320, 330, 0]].forEach(function (q, i) { var v = u - (i < 2 ? h - 0.1 + i * 0.18 : e - 0.05 + (i - 2) * 0.32), y = q[1] + 7 * Math.sin(t * 3 + i); s += pbub(q[0], y, v, [broc(0, 0, 1.45), carrot(0, 0, 1.05, -60), cuc(-38, 0, 1.4) + cuc(42, 22, 1.25)][q[2]]); });
  s += op(1 - kk(u, b - 0.2, b), haloP("قلل", 320, 930, 74, ORANGE, u + 0.05)) + haloP("زود", 320, 930, 74, GRN, u - b);
  return s + (u > e ? arrow(590, 560, 590, lerp(560, 320, kk(u, e, d)), GRN, 16, 1) : "");
});
// 18: بترجع تاكل عادي
shot(18, camPush(320, 540, 1.0, 1.06), function (u, d, t) {
  var a = c(18, "بترجع"), s = roomZ(t, "#f0e1bf") + winZ(236, 210, t) + stool(110, 700) + stool(530, 700), m = 0.5 + 0.5 * Math.sin(t * 6), n = 0.5 + 0.5 * Math.sin(t * 6 + 2), Q = Object.assign({}, ZP.SITF, { ua1: 30, fa1: -86 }), P = lerpPose(ZP.SITF, Q, m), N = lerpPose(ZP.SITF, Q, n), W = jw(110, 684, 3.4, P, "W1"), V = jw(530, 684, 3.4, N, "W1", 1);
  s += person(110, 684, 3.4, P, ZZo({ mouth: m > 0.5 })) + person(530, 684, 3.4, N, { who: "fikri", flip: 1, mouth: n > 0.5 }) + chick(W[0] + 32, W[1] - 24, 0.42, -60) + carrot(V[0] - 28, V[1] - 18, 0.4, 230);
  s += tableZ(210, 430, 640) + plateS(320, 622, 92, chick(290, 598, 0.55, 0) + broc(350, 580, 0.6)) + steam(320, 530, t, 1) + G(320, 0, 1, "");
  return s + haloP("أكل عادي", 320, 1002, 56, GRN, u - c(18, "أكلها")) + check(320, 460, u - a) + sparkle(320, 460, t, kk(u, a + 0.2, a + 0.5), 5, 100);
});
// 19: علامات الخطر
shot(19, camPush(320, 540, 1.0, 1.03), function (u, d, t) {
  var a = c(19, "عينك") - 0.1, y = c(19, "اصفرت،"), b = c(19, "سخونية"), e = c(19, "وجع"), r = c(19, "روح"), s = zDefs() + '<rect x="-700" y="-700" width="2040" height="2500" fill="#f0d9c4"/><rect x="-700" y="-700" width="2040" height="2500" fill="url(#grid)"/>';
  var yl = kk(u, y, y + 0.5), eye = "M-104 6 C-66 -62 62 -70 104 0 C62 56 -62 60 -104 6 Z", ix = 14 * Math.sin(t * 1.6);
  s += pbub(168, 330, u - a, lens(0, 0, 136, '<rect x="-150" y="-150" width="300" height="300" fill="' + mixC("#f0c7a6", "#ecc873", yl) + '"/>' + clipD(eye, '<rect x="-120" y="-90" width="240" height="180" fill="' + mixC("#fdfbf4", "#f2d13c", yl) + '"/>' + P_("M-90 6 q20 -10 34 0 M88 -4 q-16 12 -30 6", "#c8553e", 2) + circle(ix, -4, 40, "#7a4e2c", false, 3) + circle(ix, -4, 18, "#15110e", false, 0) + circle(ix + 12, -16, 8, "#fff", false, 0)) + '<path d="' + eye + '" fill="none" stroke="' + INK + '" stroke-width="5"/>' + P_("M-108 -40 C-60 -92 60 -96 110 -44", HAIRC, 9) + P_("M-90 -26 l-14 -16 M-46 -48 l-8 -20 M0 -56 v-20 M46 -52 l8 -20 M86 -26 l14 -14", INK, 4))) + tag("عين صفرا", 168, 500, u - y, "#a8740a", 34);
  s += pbub(474, 330, u - b + 0.1, lens(0, 0, 136, G(-66, 10, 0.5, thermo(0, 0, kk(u, b, b + 0.9)).replace(/#4f94c8/g, REDC)) + G(52, 40, 1, person(0, 58, 2.1, ZP.HOLD, ZZo({ eyes: 0, mouth: 1 }))) + glw(60, -84, 60, 50, "zR", 0.7 + 0.3 * Math.sin(t * 6)) + dropZ(22, -110, 0.4, WATC), "#dbe8ea")) + tag("سخونية", 474, 500, u - b, REDC, 34);
  s += pbub(168, 720, u - e + 0.1, lens(0, 0, 136, person(-10, 50, 2.1, ZP.HURT, ZZo({ eyes: 0, mouth: 1 })) + glw(4, 14, 62, 58, "zR", 0.75 + 0.25 * Math.sin(t * 9)) + ouchZ(6, 12, t), "#ecdcc0")) + tag("وجع جامد", 168, 890, u - e, REDC, 34);
  s += pbub(474, 720, u - r + 0.05, lens(0, 0, 136, person(6, 60, 2.2, ZP.POINT, { who: "fikri", coat: 1, flip: 1 }) + R(-116, -76, 62, 62, "#fff", 3, 8) + R(-92, -70, 14, 50, REDC, 0) + R(-110, -52, 50, 14, REDC, 0), "#cfe6df")) + tag("للدكتور فورا", 468, 890, u - c(19, "للدكتور"), GRN, 34);
  return s;
});
function ouchZ(x, y, t) { var g = ""; for (var i = 0; i < 7; i++) { var a = i * 0.9 + 0.2, r = 46 + 8 * Math.sin(t * 14 + i); g += line(x + Math.cos(a) * r, y + Math.sin(a) * r, x + Math.cos(a) * (r + 20), y + Math.sin(a) * (r + 20), REDC, 6); } return g; }
// 20: الإسهال ليه علاج
shot(20, camPush(320, 540, 1.0, 1.05), function (u, d, t) {
  var a = c(20, "الإسهال"), b = c(20, "قول"), e = c(20, "علاج."), s = roomZ(t, "#d5e6e3") + G(150, 0, 1, R(236, 200, 168, 110, "#fff", 3.4, 8) + R(308, 216, 24, 78, REDC, 0) + R(281, 243, 78, 24, REDC, 0)) + stool(120, 700) + stool(520, 700);
  var tk = Object.assign({}, ZP.SITF, { ua1: 50, fa1: -30 + 14 * Math.sin(t * 6) * (u > b ? 1 : 0.3) }), D = lerpPose(ZP.SITF, Object.assign({}, ZP.SITF, { ua1: 24, fa1: -16 }), kk(u, e - 0.4, e));
  var W = jw(520, 684, 3.4, D, "W1", 1);
  s += person(120, 684, 3.4, tk, ZZo({ mouth: Math.sin(t * 11) > 0 && u < e })) + person(520, 684, 3.4, D, { who: "fikri", coat: 1, flip: 1 }) + tableZ(196, 444, 660) + R(270, 646, 96, 12, "#fffdf6", 2.4) + (u > e - 0.4 ? "" : P_("M360 644 l24 -30", ORANGE, 7));
  s += bubZ(190, 246, 1, u - 0.05, G(-40, 6, 0.95, circle(0, 0, 46, "#fffdf6", false, 3.4) + circle(0, 0, 16, "#c9a877", false, 3) + shape("M-46 0 V66 q12 -8 24 0 t22 0 V44 Z", "#fffdf6", false, 3.4) + circle(0, 0, 46, "#fffdf6", false, 3.4) + circle(0, 0, 16, "#c9a877", false, 3)) + G(54, 4, 1, clockC(0, 0, 40, wrap(t * 0.6, 0, 0.999), t, ORANGE)));
  if (u > e - 0.4) { var X = lerp(W[0] - 10, 322, kk(u, e - 0.3, e + 0.1)), Y = lerp(W[1] - 20, 560, kk(u, e - 0.3, e + 0.1)); s += G(X, Y, 1.05, R(-52, -40, 104, 84, "#fffdf6", 3.4, 6) + R(-52, -40, 104, 28, GRN, 3.4, 6) + T("علاج", 0, 26, 34, INK, 900)) + sparkle(322, 556, t, kk(u, e, e + 0.3), 6, 104); }
  return s;
});
function bubZ(x, y, dr, k, inner) { k = pop(k); return k <= 0 ? "" : G(x, y, k, '<path d="M-96 -84 H96 Q124 -84 124 -56 V56 Q124 84 96 84 H-10 L-44 120 L-50 84 H-96 Q-124 84 -124 56 V-56 Q-124 -84 -96 -84 Z" fill="#fffdf6" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/>' + inner); }
// 21: الحصان من غير مرارة
shot(21, camMove([330, 560, 1.08], [320, 540, 1.0]), function (u, d, t) {
  var a = c(21, "مولود"), m = c(21, "مرارة"), s = meadow(t) + E(300, 906, 230, 18, "#2a2622", 0, ' opacity=".25"') + horse(292, 690, 1.24, t, { chew: 1 });
  return s + lensP(180, 400, 142, u - a, mini(0.6, 270, 470, { noG: 1, gOp: 0, dash: 1, dim: 0.2 }, t) + noX(-26, 46, 62, u - m), null, 262, 660) + haloP("من غير مرارة!", 330, 970, 56, ORANGE, u - m);
});
// 22: نقطة نقطة زي زيزو
shot(22, camMove([320, 540, 1.0], [320, 530, 1.03]), function (u, d, t) {
  var z = c(22, "زيك"), k = kk(u, z - 0.35, z + 0.25), s = meadow(t), P = ZHA.concat(ZCB.slice(1)), I = function () { return mini(0.52, 320, 560, { noG: 1, gOp: 0, dash: 0.8, dim: 0.1, open: 0.5, over: dripP(P, t, 6, 0.35, 1, 0.55) }, t); };
  s += G(lerp(300, 178, k), lerp(700, 770, k), 1, E(0, 206 - 36 * k, 230 * lerp(1, 0.72, k), 16, "#2a2622", 0, ' opacity=".25"') + horse(0, 0, lerp(1.24, 0.84, k), t, { chew: 1 }));
  s += lensP(lerp(230, 164, k), lerp(385, 285, k), lerp(170, 126, k), u + 0.1, G(0, 0, lerp(1.1, 0.95, k), I()), null, lerp(262, 164, k), lerp(660, 745, k));
  if (u > z - 0.4) s += G(lerp(800, 505, k), 545, 0.225, G(-320, 0, 1, onZ(zB({ bare: 1, noG: 1, gOp: 0, dash: 0.8, dim: 0.1, over: dripP(P, t, 6, 0.35, 1, 0.7) }, t), t, { mood: "happy" }))) + lensP(486, 285, 126, u - z - 0.1, G(0, 0, 0.95, I()), ) + haloP("=", 325, 312, 80, ORANGE, u - z - 0.35);
  return s + op(1 - kk(u, z - 0.5, z - 0.2), haloP("نقطة نقطة", 320, 985, 58, GRN, u - c(22, "نقطة")));
});
// 23: المتابعة
shot(23, camMove([320, 540, 1.0], [320, 530, 1.05]), function (u, d, t) {
  var lk = cue(23, "لايك") - 0.15, tap = cue(23, "وتابعنا") + 0.15, pr = u > tap, s = paper() + pageCard(t, pr, pop((u - 0.05) / 0.35)), hp = ease((u - tap + 0.6) / 0.5) - ease((u - tap - 0.3) / 0.6), hx = lerp(620, 470, hp), hy = lerp(900, 670, hp) + (Math.abs(u - tap) < 0.1 ? 8 : 0);
  if (hp > 0.01) s += hand(hx, hy, 1.1, -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap) / 0.3), 6, 170);
  s += likeIcon(130, 890, (u - lk) / 0.3, t);
  for (var i = 0; i < 3; i++) { var q = wrap(t * 0.7 + i / 3, 0, 1); s += op(ease((u - lk) / 0.3) * (1 - q), heart(130 + (i - 1) * 40, 830 - q * 120, 0.5, "#e0424b")); }
  return s;
});
