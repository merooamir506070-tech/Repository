// ══ المشاهد ══
shot(0, CM([320, 500, 1.0], [350, 655, 1.2], 0.7, 2.2), function (u, d, t) { var k = bn(t) * S(u, 0.2, 0.5); return room(t) + sit({ t: t, k: k, lap: 1, look: [0, 0.8] }) + tea(596, 700, t, k * 0.8 + 0.2) + arcs(408, 760, k); });
shot(1, CM([320, 480, 1.18], [330, 560, 1.0], 1.2, 3), function (u, d, t) {
  var k = bn(t) * S(u, 1.6, 2), a = S(u, W(1, 5), W(1, 5) + 0.4);
  return room(t) + sit({ t: t, k: k, lap: 1, look: [a * 0.7, 0.8 + a * 0.4], raise: a, mouth: a > 0.5 ? "o" : "flat", tilt: a * 5 }) + tea(596, 700, t, k * 0.8 + 0.2) + (a > 0.5 ? arcs(408, 760, k) : "") + pbub(200, 270, u - W(1, 5) - 0.3, circle(0, 0, 44, "#f8f2e4", false, 4) + T("؟", 0, 26, 74, ORANGE, 900));
});
// عدسة مكبرة بتمشي على الساق وتبيّن اللي جوه
shot(2, CM([340, 640, 1.15], [408, 830, 1.75], 0, 1.4), function (u, d, t) {
  var k = bn(t), b = S(u, 0.3, 1), x = lerp(620, 408, b), y = lerp(600, 836, b) + Math.sin(t * 2.2) * 14, r = 74, o = { t: t, k: k, lap: 1, look: [0.7, 1], calf: k };
  return room(t) + sit(o) + P_("M" + f(x + 54) + " " + f(y + 54) + " l70 74", INK, 28) + P_("M" + f(x + 56) + " " + f(y + 56) + " l68 72", "#9a6a3e", 18) + clipD("M" + f(x - r) + " " + f(y) + " a" + r + " " + r + " 0 1 0 " + 2 * r + " 0 a" + r + " " + r + " 0 1 0 " + -2 * r + " 0", bg("#dfe7df") + G(x, y, 1.18, G(-x, -y, 1, sit(Object.assign({ xr: 1 }, o))))) + '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + r + '" fill="none" stroke="' + INK + '" stroke-width="15"/><circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + r + '" fill="none" stroke="#d9b45a" stroke-width="8"/>' + P_("M" + f(x - 46) + " " + f(y - 34) + " q14 -22 38 -26", "#fff", 7, ' opacity=".8"');
});
shot(3, function (u, d) { var a = S(u, 0.4, 1.6), b = S(u, W(3, 6), W(3, 6) + 1); return [320, lerp(lerp(440, 512, a), 740, b), lerp(lerp(1.15, 1.0, a), 1.34, b)]; }, function (u, d, t) {
  var b = u > W(3, 6); return secbg() + G(320, 40, 1, bodyX(t, { stuck: 1 })) + (b ? "" : lbl(335, 300, 500, 250, "القلب", ART, S(u, 0.1, 0.6)) + lbl(361, 660, 520, 620, "نازل بسهولة", ART, S(u, W(3, 4), W(3, 4) + 0.6), 26)) + (b ? lbl(372, 800, 462, 700, "طريق الرجوع", BLUE, S(u, W(3, 8), W(3, 8) + 0.6), 23) + pbub(218, 760, u - W(3, 7), circle(0, 0, 34, "#f8f2e4", false, 4) + T("؟", 0, 21, 58, ORANGE, 900)) : "");
});
function legSide(t, o) { return G(450, 96, 0.84, legB(o)); }
shot(4, camPush(320, 522, 1.0, 1.04), function (u, d, t) {
  var q = Math.abs(Math.sin(t * 1.7)), lv = 0.1 + 0.32 * q, k = S(u, W(4, 4), W(4, 4) + 0.4);
  return secbg() + P_("M-600 928 H1240", INK, 5) + bld(t, lv, false) + legSide(t, { t: t, ph: 0.05 * Math.sin(t * 3.4), pa: t * 0.1, grey: 0.7 }) + op(k, G(308, 340, 0.72, bigDown(0, 0, t))) + tag("الجاذبية", 316, 262, u - W(4, 5), ORANGE, 26);
});
function bigDown(x, y, t) { return G(x, y + 14 * Math.sin(t * 5), 1, shape("M-24 -20 H24 V120 H56 L0 190 L-56 120 H-24 Z", ORANGE, false, 5)); }
shot(5, CM([320, 522, 1.02], [452, 460, 1.42], W(5, 6), W(5, 6) + 1), function (u, d, t) {
  var on = S(u, W(5, 3), W(5, 3) + 0.4), P = pump(t, 1.1), lv = lerp(0.2, 1, S(u, W(5, 3), W(5, 3) + 1.5));
  return secbg() + P_("M-600 928 H1240", INK, 5) + bld(t, lv, on > 0.5) + legSide(t, { t: t, c: P.c * on, ph: P.ph * 0.0625 * 2 * on, pa: t * 0.12, grey: 0.7 * (1 - on) }) + lbl(388, 440, 340, 640, "عضلة السمانة", ORANGE, S(u, W(5, 7), W(5, 7) + 0.6), 25);
});
shot(6, camPush(320, 470, 1.18, 1.28), function (u, d, t) {
  var P = pump(t, 1.15); return secbg() + G(320, 60, 1, legB({ t: t, c: P.c, ph: P.ph * 0.125, pa: t * 0.12 })) + op(P.c, P_("M118 460 h62 m-20 -20 l22 20 l-22 20 M522 460 h-62 m20 -20 l-22 20 l22 20", ORANGE, 11)) + upArr(334, 300, t, "#2f5f94") + lbl(330, 640, 480, 720, "الوريد", BLUE, S(u, W(6, 5), W(6, 5) + 0.5)) + tag("عصر!", 150, 380, u - W(6, 4), ORANGE, 32);
});
// صمامات: وريدين جنب بعض
function vtube(x, open, t, ph, back) {
  var s = '<rect x="' + (x - 98) + '" y="-100" width="196" height="1300" fill="#7f9dbd"/>' + R(x - 78, -100, 156, 1300, "#d5e2ee", 4) + P_("M" + (x - 98) + " -100 V1200 M" + (x + 98) + " -100 V1200", INK, 5), i;
  for (i = 0; i < 13; i++) { var p = wrap(ph + i / 13, 0, 1), y = back ? lerp(150, 480, hash(i)) + Math.sin(t * 5 + i) * 6 : 1120 - p * 1200, xx = x + (hash(i + 3) - 0.5) * 84; if (!back) xx = x + (hash(i + 3) - 0.5) * (Math.abs(y - 520) < 90 ? 34 : 92); s += rbc(xx, y, 19, "#9c3a4c", i * 47 + t * 20); }
  if (back) for (i = 0; i < 5; i++) s += rbc(x + (hash(i) - 0.5) * 90, 760 + i * 60, 19, "#9c3a4c", i * 60);
  [-1, 1].forEach(function (e) { var tx = x + e * lerp(3, 46, open), ty = lerp(520, 420, open); s += shape("M" + (x + e * 78) + " 600 C" + (x + e * 74) + " 560 " + f(x + e * lerp(30, 58, open)) + " " + f(ty + 60) + " " + f(tx) + " " + f(ty) + " C" + f(x + e * lerp(16, 52, open)) + " " + f(ty + 10) + " " + (x + e * 74) + " " + f(lerp(500, 470, open)) + " " + (x + e * 78) + " 520 Z", "#f2dca4", false, 5); });
  return s;
}
shot(7, camPush(320, 522, 1.0, 1.05), function (u, d, t) {
  var r = u - W(7, 4), sh = Math.abs(Math.sin(t * 3.4)) * 0.07;
  return bg("#f0cdbd") + '<rect x="-900" y="-900" width="2440" height="2900" fill="url(#hatch)"/>' + vtube(172, 0.85 + 0.15 * Math.sin(t * 6), t, t * 0.22) + upArr(172, 380, t, "#2f5f94", 2) + tag("مفتوح للطالع", 172, 880, u - 0.3, OLIVE, 26) + op(S(r, -0.2, 0.2), vtube(468, 0, t, 0, 1) + G(468, 150 + sh * 300, 0.55, bigDown(0, 0, t))) + tag("مقفول للراجع", 468, 880, r - 0.2, ORANGE, 26) + pbub(468, 690, r - 0.5, '<path d="M-24 -24 L24 24 M24 -24 L-24 24" stroke="' + ORANGE + '" stroke-width="15" stroke-linecap="round"/>') + lbl(424, 540, 320, 720, "صمام", BLUE, S(u, W(7, 2), W(7, 2) + 0.5) * (r > -0.2 ? 1 : 0), 28);
});
shot(8, CM([320, 500, 1.0], [330, 640, 1.18], 0.5), function (u, d, t) {
  var p = S(u, 0.2, 2), k = S(u, W(8, 7), W(8, 7) + 0.3); return room(t, { night: p, clock: 2 + p * 6 }) + sit({ t: t, lap: 1, look: [0, 0.8], sleepy: p * 0.7, xr: S(u, 0.3, 0.9), calf: 0, grey: 0.9 * p, sp: 1 - 0.85 * p, pool: 0.6 * p }) + sw(488, 330, 1 - k, t);
});
// الكاحلين والقدمين من قدام
function footF(x, s, t, lv) {
  var a = 52 + 24 * s, b = 84 + 16 * s, out = [[x - 78, -60], [x - 76, 140], [x - 62 - 12 * s, 330], [x - a, 520], [x - a - 6 * s, 640], [x - b, 760], [x - b - 6, 850], [x - 60, 890], [x + 60, 890], [x + b + 6, 850], [x + b, 760], [x + a + 6 * s, 640], [x + a, 520], [x + 62 + 12 * s, 330], [x + 76, 140], [x + 78, -60]], q = shape(smooth(out) + " Z", mix(SK, "#d98a7a", s * 0.7), false, 6);
  var y = lerp(960, 330, lv), wv = ""; for (var i = 0; i <= 10; i++) wv += (i ? " L" : "M") + f(x - 120 + i * 24) + " " + f(y + Math.sin(i * 1.3 + t * 3) * 7); q += clipD(smooth(out) + " Z", op(0.4, blob(wv + " V1000 H" + (x - 120) + " Z", "#48699a")) + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (i) { return op(lv, rbc(x + (hash(i + x) - 0.5) * 110, lerp(y + 40, 850, hash(i + 4)) + Math.sin(t * 2 + i) * 6, 13, "#7d3350", i * 50)); }).join(""));
  [-62, -34, -6, 22, 54].forEach(function (tx, i) { var big = (x < 320 ? i === 4 : i === 0); q += E(x + (x < 320 ? tx : tx + 6), 878, big ? 23 : 15, big ? 25 : 19, mix(SK, "#d98a7a", s * 0.7), 4) + P_("M" + f(x + tx - 7 + (x < 320 ? 0 : 6)) + " 880 q7 -7 14 0", "#fff", 5); });
  return q + P_("M" + f(x - a + 6) + " 560 q14 10 4 26 M" + f(x + a - 6) + " 560 q-14 10 -4 26", SKD, 5) + (s > 0.3 ? op(s, P_("M" + f(x - 66 - 8 * s) + " 360 q66 22 " + f(132 + 16 * s) + " 0 M" + f(x - 66 - 8 * s) + " 376 q66 22 " + f(132 + 16 * s) + " 0", "#a5604c", 5)) : "");
}
shot(9, camPush(320, 540, 0.98, 1.06), function (u, d, t) {
  var lv = 0.1 + 0.9 * S(u, 0.1, 1.3), s = S(u, W(9, 4), W(9, 6) + 0.3); return room9() + footF(180, s, t, lv) + footF(460, s, t, lv) + [0, 1, 2].map(function (i) { var p = wrap(t * 0.6 + i / 3, 0, 1); return op(Math.sin(p * 3.14), P_("M296 " + f(200 + p * 260) + " l24 26 l24 -26", "#2f5f94", 11)); }).join("") + lbl(196, 700, 320, 610, "دم متجمع", BLUE, S(u, W(9, 1), W(9, 1) + 0.5), 28) + tag("ورم", 320, 150, u - W(9, 6), ORANGE, 38);
});
function room9() { return bg("#cbd6c3") + '<rect x="-900" y="720" width="2440" height="1300" fill="#b98a5e"/>' + E(320, 890, 420, 90, "#e9d9b8", 5); }
shot(10, CM([320, 500, 1.0], [320, 440, 1.1], 1.4), function (u, d, t) {
  var v = 1 - 0.85 * S(u, W(10, 5), W(10, 6) + 0.4), k = S(u, W(10, 7), W(10, 11)); return bg("#f0dccb") + '<rect x="-900" y="-900" width="2440" height="2900" fill="url(#hatch)"/>' + tunnel(320, 390, 186 - 14 * k, t, { ph: t * 0.09, pale: k }) + gauge(205, 840, 0.08 + 0.7 * v, 1.05) + lbl(490, 500, 468, 780, "جدار الشريان", ART, S(u, W(10, 7), W(10, 7) + 0.4), 27);
});
shot(11, CM([320, 760, 1.35], [320, 520, 0.97], 0.3, 1.6), function (u, d, t) {
  var P = pump(t, 1.5), on = S(u, W(11, 3), W(11, 3) + 0.3); return secbg() + P_("M-600 1008 H1240", INK, 5) + '<rect x="-600" y="1010" width="1840" height="400" fill="#d9c49c"/>' + G(320, 46, 1, legB({ t: t, c: P.c * on, h: 46 * P.c, ph: P.ph * 0.125 * on, pa: t * 0.2, grey: 0.6 * (1 - on) })) + op(1 - P.c * 0.6, P_("M226 900 q-24 26 -8 58 M200 880 q-40 44 -12 92 M414 900 q24 26 8 58 M440 880 q40 44 12 92", ORANGE, 8)) + G(538, 520, 0.82, sw(0, 0, on, t)) + op(on, upArr(334, 330, t, "#2f5f94"));
});
shot(12, camPush(320, 460, 1.02, 1.14), function (u, d, t) {
  var v = S(u, 0.1, 0.9), k = S(u, W(12, 3), W(12, 3) + 0.3); return bg("#f0dccb") + '<rect x="-900" y="-900" width="2440" height="2900" fill="url(#hatch)"/>' + tunnel(320, 390, 178, t, { ph: t * 0.75, n: 18, fast: 1, spark: k, pale: 0.6 * (1 - v) }) + gauge(205, 840, 0.2 + 0.74 * v + 0.03 * Math.sin(t * 20), 1.05) + tag("احتكاك", 474, 780, u - W(12, 3), ORANGE, 30);
});
shot(13, camPush(320, 470, 1.0, 1.0), function (u, d, t) {
  var k = S(u, W(13, 3), W(13, 3) + 0.5), w = S(u, W(13, 8), W(13, 10)), r = 150 + 46 * w; return bg("#f0dccb") + '<rect x="-900" y="-900" width="2440" height="2900" fill="url(#hatch)"/>' + tunnel(320, 440, r, t, { ph: t * 0.5, n: 16, no: k }) + op(w, '<circle cx="320" cy="440" r="150" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="14 12"/>' + [0, 1, 2, 3].map(function (i) { return G(320, 440, 1, G(204 + 60 + 10 * Math.sin(t * 6), 0, 1, P_("M0 0 H60 m-24 -24 l26 24 l-26 24", INK, 20) + P_("M0 0 H60 m-24 -24 l26 24 l-26 24", OLIVE, 12)), i * 90 + 45); }).join("")) + tag("أكسيد النيتريك NO", 320, 850, u - W(13, 6), BLUE, 34) + tag("الشريان بيوسع", 320, 950, u - W(13, 9), OLIVE, 30);
});
// ١١ شخص من فوق
function topMan(x, y, a, i, t) { var c = ["#d9a43a", "#4f8f86", "#cf6b52", "#6b7fa6", "#8a6a9c", "#7f9a4c"][i % 6], h = ["#2b2320", "#5a3a26", "#3a3430", "#7a4a2a"][i % 4], w = Math.sin(t * 13 + i) * 5; return G(x, y, 0.8, R(-50, -40, 100, 82, "#8a939c", 4, 16) + R(-38, 14, 30, 62, SHORT, 4, 13) + G(0, w * 0.6, 1, R(8, 14, 30, 62, SHORT, 4, 13) + E(23, 82, 13, 16, "#f4efe0", 3.5)) + E(-23, 82, 13, 16, "#f4efe0", 3.5) + shape("M-54 0 C-54 -26 54 -26 54 0 C54 26 30 28 0 28 C-30 28 -54 26 -54 0 Z", c, false, 4.5) + circle(0, -4, 25, h, false, 4.5) + P_("M-10 -14 q10 -10 20 0", "#fff", 3, ' opacity=".35"') + P_("M46 66 q10 10 4 24", ORANGE, 5), a); }
shot(14, camPush(320, 500, 0.95, 1.03), function (u, d, t) {
  var s = bg("#d8dfe0"), i; for (i = -3; i < 12; i++) s += P_("M" + i * 90 + " -200 V1300 M-300 " + (i * 110) + " H1000", "#c4cdcf", 3);
  s += E(320, 500, 285, 390, "#e9d9b8", 4);
  for (i = 0; i < 11; i++) { var a = i / 11 * 6.283 - 1.5708, k = pop(u - 0.1 - i * 0.13); if (k > 0) s += G(320 + Math.cos(a) * 238, 500 + Math.sin(a) * 348, k, topMan(0, 0, a * 57.3 + 90, i, t)); }
  var h = 3 * S(u, W(14, 6), d - 0.2), b = h * 6.283 - 1.5708, c = h / 12 * 6.283 - 1.5708; s += circle(320, 470, 96, "#f8f2e4", false, 6); for (i = 0; i < 12; i++) s += P_("M" + f(320 + Math.cos(i * 0.5236) * 78) + " " + f(470 + Math.sin(i * 0.5236) * 78) + " L" + f(320 + Math.cos(i * 0.5236) * 87) + " " + f(470 + Math.sin(i * 0.5236) * 87), INK, 4);
  if (h > 0.01) s += blob("M320 470 V400 A70 70 0 0 1 " + f(320 + Math.cos(c) * 70) + " " + f(470 + Math.sin(c) * 70) + " Z", "#f0b79d");
  return s + P_("M320 470 L" + f(320 + Math.cos(c) * 46) + " " + f(470 + Math.sin(c) * 46), INK, 8) + P_("M320 470 L" + f(320 + Math.cos(b) * 70) + " " + f(470 + Math.sin(b) * 70), ORANGE, 5) + circle(320, 470, 7, INK, false, 1) + tag(u < W(14, 7) ? "١١ شخص" : "٣ ساعات", 320, 620, u < W(14, 7) ? u - W(14, 4) : u - W(14, 7), INK, 34);
});
var P2 = { shirt: "#6f9c94", shirtD: "#527c75", hair: "#5a3a26", skin: "#e2b08c", short: "#7a6a56", shoe: "#f2f2ee", plain: 1 };
function lab(t) { return bg("#dfe5e4") + '<rect x="-900" y="830" width="2440" height="1200" fill="#b8c2c2"/>' + P_("M-900 830 H1540", INK, 4) + R(150, 420, 340, 300, "#8a939c", 5, 40) + R(136, 650, 368, 70, "#717a84", 5, 20) + P_("M170 720 V900 M470 720 V900", INK, 16) + P_("M170 720 V900 M470 720 V900", "#a8b0b8", 8); }
shot(15, CM([320, 560, 1.0], [320, 660, 1.0], 0.6), function (u, d, t) {
  var cyc = clamp((u - W(15, 6)) / (W(15, 10) - W(15, 6))) * 5, bz = u < W(15, 6) || cyc < 1.05 || u > W(15, 11) ? 1 : 0, k = bn(t) * bz, s = lab(t) + sit(Object.assign({ t: t, k: k, look: [0, 0.3], mouth: "flat" }, P2)) + (bz ? arcs(408, 760, k) : "");
  s += tag("بتتهز", 548, 700, u - W(15, 3), ORANGE, 30) + tag("ثابتة", 92, 700, u - W(15, 13), BLUE, 30);
  if (u > W(15, 6) - 0.2) { s += card(40, 1068, 560, 92); for (var i = 0; i < 5; i++) s += R(56 + (4 - i) * 106, 1084, 100, 60, i === 0 ? (cyc > 0.05 ? ORANGE : "#eee2cb") : (cyc > i ? "#b9c7a0" : "#eee2cb"), 3.5, 8) + T(i === 0 ? "هز" : "راحة", 106 + (4 - i) * 106, 1124, 26, i === 0 && cyc > 0.05 ? "#fff" : INK, 800); }
  return s;
});
shot(16, camPush(320, 522, 1.0, 1.03), function (u, d, t) {
  var g = S(u, W(16, 6), W(16, 9) + 0.3), H = 78, h2 = H * lerp(1, 6.6, g), y = 930; function bar(x, h, c, sp) { var s = R(x - 72, y - h, 144, h, c, 5, 8); for (var i = 0; i < 12; i++) { var yy = y - wrap(t * sp + hash(i), 0, 1) * h; if (h > 40) s += op(0.8, rbc(x + (hash(i + 2) - 0.5) * 104, clampY(yy, y - h + 14, y - 14), 12, "#f2b1a6", i * 40)); } return s; }
  return secbg() + P_("M40 930 H600", INK, 6) + bar(170, H, "#b98f84", 0.1) + bar(460, h2, ART, 0.8) + tunnel(170, 700, 58, t, { ph: t * 0.08, pale: 0.4, wall: 0.42 }) + tunnel(460, y - h2 - 118, 62, t, { ph: t * 0.8, wall: 0.42, fast: 1 }) + T("قاعد ثابت", 170, 980, 32, INK, 800) + T("وقت الهز", 460, 980, 32, ORANGE, 800) + tag("أكتر من ٦ مرات", 190, 500, u - W(16, 7), ORANGE, 32) + tag("قوة سريان الدم", 180, 60, u - 0.2, INK, 28);
});
function clampY(v, a, b) { return Math.max(a, Math.min(b, v)); }
function legCard(y, k, t, o) { return card(26, y, 588, 440) + clipD("M30 " + (y + 4) + " H610 V" + (y + 436) + " H30 Z", G(150, y - 10, 1.05, G(-88, 0, 1, shin(1, k, Object.assign({ t: t }, P2)) + thigh(1, k, P2)))) + P_("M40 " + (y + 411) + " H262", INK, 5); }
shot(17, camPush(320, 515, 0.99, 1.02), function (u, d, t) {
  var a = S(u, W(17, 5), W(17, 5) + 0.6), b = S(u, W(17, 9), W(17, 9) + 0.4), k = bn(t); return secbg() + T("بعد ٣ ساعات", 320, 48, 36, INK, 900) + legCard(76, 0, t, 0) + tunnel(436, 290, 104 - 26 * a, t, { ph: t * 0.08, pale: a, wall: 0.75 }) + tag("ثابتة", 436, 462, u - 0.5, BLUE, 28) + op(S(u, W(17, 6) - 0.3, W(17, 6)), legCard(546, k, t, 0) + arcs(150, 660, k) + tunnel(436, 752, 104 + 5 * Math.sin(t * 5), t, { ph: t * 0.5, wall: 0.75 })) + tag("اتهزت", 436, 930, u - W(17, 8), ORANGE, 28) + pbub(562, 130, u - W(17, 5), circle(0, 0, 34, ORANGE, false, 4) + P_("M0 -16 V14 m-13 -12 l13 14 l13 -14", "#fff", 7)) + G(562, 602, 0.74, check(0, 0, u - W(17, 9)));
});
shot(18, function (u, d) { var a = S(u, 0.8, 1.7), b = S(u, W(18, 5) + 0.3, d - 0.3); return [320, lerp(lerp(420, 300, a), 600, b), lerp(lerp(1.0, 1.65, a), 1.04, b)]; }, function (u, d, t) {
  var a = S(u, W(18, 5) - 0.4, W(18, 5)), n = S(u, W(18, 5) + 0.2, d - 0.9), k = bn(t); return room(t) + sit({ t: t, k: k, brain: a > 0.02 ? a : 0, nerve: a > 0.02 ? 0.02 + 0.98 * n : 0, look: [-0.7, 0], mouth: "flat", xr: a > 0.3 ? n : 0, calf: k * n }) + pbub(320, 150, u - 0.2, a > 0.5 ? "" : circle(0, 0, 50, "#f8f2e4", false, 4) + T("؟", 0, 30, 84, ORANGE, 900)) + arcs(408, 760, k) + lbl(350, 292, 440, 215, "مخك", ORANGE, S(u, W(18, 5), W(18, 5) + 0.4) * (u < W(18, 7) ? 1 : 0), 26);
});
shot(19, CM([320, 430, 1.12], [320, 545, 1.0], 1), function (u, d, t) {
  var b = u > W(19, 7) - 0.1, v = S(u, W(19, 4), W(19, 6) + 0.6), aw = S(u, W(19, 8), W(19, 10)), k = bn(t), s = room(t, { clock: 3 + u * 0.3 }) + sit({ t: t, k: k * (b ? aw : 1), look: [0, b ? 0.1 : 0.5], raise: b ? aw * 0.6 : (1 - v) * 0.8, sleepy: b ? 1.2 * (1 - aw) : 0, mouth: b ? (aw > 0.6 ? "smile" : "flat") : v > 0.7 ? "smile" : "sad", tilt: b ? 9 * (1 - aw) : 0 }) + arcs(408, 760, k);
  if (!b) { for (var i = 0; i < 7; i++) { var p = wrap(t * 0.7 + i / 7, 0, 1), e = i % 2 ? 1 : -1; s += op((1 - v * 0.8) * Math.sin(p * 3.14), circle(320 + e * (70 + p * 90), 330 - p * 90, 14 + p * 24, "#fff", false, 3.5)); } s += gauge(320, 150, 1 - 0.85 * v, 0.95, "هادي", "متوتر"); }
  else s += zzz(400, 260, t, 1 - aw, BLUE) + gauge(320, 150, 0.08 + 0.8 * aw, 0.95, "نعسان", "مركز");
  return s;
});
// ماشي من قدام في الشارع
function walkF(t) {
  var p = t * 4.6, c = Math.sin(p), bob = Math.abs(Math.cos(p)) * 10, s = ""; function lg(d, f_) { var fr = clamp(f_), up = 70 * fr, x = d * 42; var hy = 216 - up * 0.25; return limb("M" + f(x + d * 2) + " " + f(hy - 20) + " L" + f(x) + " " + f(390 - up), 48, SK, 4.5) + shape("M" + (x - 40) + " 30 H" + (x + 40) + " L" + f(x + 39) + " " + f(hy) + " Q" + x + " " + f(hy + 12) + " " + f(x - 39) + " " + f(hy) + " Z", SHORT, false, 5) + P_("M" + f(x - 36) + " " + f(hy - 12) + " q36 12 72 0", "#2f3340", 3) + P_("M" + f(x - 12) + " " + f(hy + 30) + " q12 8 24 0", SKD, 3.5) + shape("M" + f(x - 30) + " " + f(400 - up) + " C" + f(x - 20) + " " + f(372 - up) + " " + f(x + 20) + " " + f(372 - up) + " " + f(x + 30) + " " + f(400 - up) + " C" + f(x + 48) + " " + f(424 - up) + " " + f(x + 40) + " " + f(444 - up + 8 * fr) + " " + f(x) + " " + f(444 - up + 10 * fr) + " C" + f(x - 40) + " " + f(444 - up + 8 * fr) + " " + f(x - 48) + " " + f(424 - up) + " " + f(x - 30) + " " + f(400 - up) + " Z", "#e9ecee", false, 4.5) + P_("M" + f(x - 14) + " " + f(402 - up) + " h28", ORANGE, 5); }
  s += c > 0 ? lg(1, c) + lg(-1, -c) : lg(-1, -c) + lg(1, c);
  s += [-1, 1].map(function (d) { var q = d * c, y = 10 - 60 * clamp(q); return limb("M" + d * 98 + " -190 Q" + d * 142 + " -100 " + f(d * (132 - 20 * clamp(q))) + " " + f(y - 20), 38, HOOD, 4.5) + E(d * (130 - 24 * clamp(q)), y + 4, 18, 21, SK, 4); }).join("");
  s += shape("M-24 -276 L-26 -236 L26 -236 L24 -276 Z", SKD, false, 4) + shape("M-30 -244 C-70 -236 -104 -226 -112 -196 C-112 -120 -92 -40 -90 60 L90 60 C92 -40 112 -120 112 -196 C104 -226 70 -236 30 -244 C18 -226 -18 -226 -30 -244 Z", HOOD, false, 5) + shape("M-34 -246 C-54 -232 -40 -204 0 -196 C40 -204 54 -232 34 -246 C20 -224 -20 -224 -34 -246 Z", HOODD, false, 4) + P_("M-14 -198 v44 M14 -198 v40", "#f4efe0", 4) + P_("M-56 -10 h112", HOODD, 5) + face({ t: t, mouth: "smile", look: [0, 0] });
  return G(0, -bob, 1, s);
}
function street(t) {
  var s = bg("#bcd9dd") + circle(500, 130, 44, "#f0b94a", false, 4) + E(130 + 12 * Math.sin(t * 0.6), 150, 80, 24, "#fff", 0.01) + shape("M-300 470 L-300 200 L130 330 L250 470 Z", "#a9c48c", false, 4) + shape("M940 470 L940 170 L520 320 L400 470 Z", "#93b27a", false, 4) + '<rect x="-900" y="470" width="2440" height="1500" fill="#9db67c"/>' + shape("M282 470 H358 L900 1300 H-260 Z", "#d8c9ab", false, 4);
  for (var i = 0; i < 6; i++) { var p = wrap(t * 0.22 + i / 6, 0, 1), z = p * p; s += P_("M" + f(320 - 38 - 560 * z) + " " + f(470 + 800 * z) + " H" + f(320 + 38 + 560 * z), "#b9a888", 2 + 5 * z); }
  var A = []; for (i = 0; i < 6; i++) A.push(wrap(t * 0.22 + i / 6, 0, 1)); A.sort().forEach(function (p) { var z = p * p, k = 0.14 + 1.5 * z; [-1, 1].forEach(function (e) { s += op(clamp(p * 6), G(320 + e * (90 + 760 * z), 480 + 700 * z, k, R(-14, -150, 28, 150, "#8a5a38", 5) + circle(0, -200, 88, "#6f9a55", false, 6) + circle(-46, -160, 46, "#7ea862", false, 5) + circle(48, -160, 46, "#638c4b", false, 5))); }); }); return s;
}
shot(20, camPush(320, 560, 0.98, 1.05), function (u, d, t) { return street(t) + E(320, 985, 130, 20, "#00000030", 0.01) + G(320, 540, 1, walkF(t)) + tag("قوم اتحرك!", 496, 236, u - W(20, 6), OLIVE, 28); });
// بالليل من فوق السرير، وبعدين الدكتور
shot(21, CM([320, 480, 1.0], [320, 620, 1.12], 0.5, 3.5), function (u, d, t) {
  var tw = Math.sin(t * 9) * 10 * (0.4 + 0.6 * Math.max(0, Math.sin(t * 2.1))), doc = W(21, 8), nm = W(21, 14), s = bg("#39445a") + '<rect x="-900" y="-900" width="2440" height="2900" fill="url(#hatchW)" opacity=".25"/>' + R(80, 60, 480, 960, "#7b5230", 6, 20) + R(100, 100, 440, 905, "#cfd8e2", 5, 26) + R(190, 124, 260, 130, "#f4f2ea", 5, 40);
  s += limb("M288 600 C262 720 " + f(250 + tw) + " 800 " + f(262 + tw) + " 925", 50, SK, 5) + limb("M352 600 C382 720 " + f(392 - tw) + " 790 " + f(372 - tw) + " 915", 50, SK, 5) + E(258 + tw, 950, 24, 34, SK, 5) + E(376 - tw, 942, 24, 34, SK, 5);
  s += [-1, 1].map(function (e) { return limb("M" + (320 + e * 92) + " 330 Q" + (320 + e * 146) + " 430 " + (320 + e * 120) + " 540", 38, "#8fa3bd", 5) + E(320 + e * 118, 560, 19, 23, SK, 4); }).join("");
  s += shape("M250 290 C214 300 214 330 222 400 L228 640 Q275 668 318 640 L322 640 Q365 668 412 640 L418 400 C426 330 426 300 390 290 Z", "#8fa3bd", false, 5) + P_("M320 300 V600", "#6f839e", 4) + G(320, 543, 0.98, face({ t: t, look: [0, 0.6], mouth: "sad", raise: 0.6 }));
  for (var i = 0; i < 8; i++) { var e = i % 2, y = 690 + (i >> 1) * 62, x = (e ? 382 - tw * 0.6 : 258 + tw * 0.6), a = 0.5 + 0.5 * Math.sin(t * 8 + i * 1.8); s += op(a, P_("M" + f(x - 16) + " " + y + " l11 -12 l10 20 l11 -14", "#ffb347", 6)); }
  s += op(S(u, W(21, 7) - 0.1, W(21, 7) + 0.2), G(568, 90, 1, blob("M10 -40 A42 42 0 1 0 40 26 A34 34 0 1 1 10 -40 Z", "#f6e3a1"))) + op((u < doc ? 1 : 0) * S(u, 1.2, 1.6), P_("M210 720 q-40 30 -20 70 M446 720 q40 30 20 70", ORANGE, 7));
  if (u > doc - 0.2) s += op(S(u, doc - 0.2, doc + 0.15), bg("#d5e3e1") + R(60, 180, 160, 210, "#f8f2e4", 5, 6) + P_("M84 230 h112 M84 266 h112 M84 302 h80", BLUE, 6) + R(424, 200, 160, 130, "#f8f2e4", 5, 6) + P_("M440 268 h36 l12 -34 l20 64 l14 -30 h40", ORANGE, 6) + G(320, 800, 1.3, man({ t: t, plain: 1, shirt: "#f7f7f2", shirtD: "#8fb8b0", hair: "#8d8a86", skin: "#e0ae88", look: [0, 0], mouth: "smile" }) + shape("M-30 -244 L0 -150 L30 -244 C18 -226 -18 -226 -30 -244 Z", "#8fb8b0", false, 4) + P_("M0 -150 V0", INK, 3) + P_("M-34 -238 C-44 -170 -20 -150 -14 -128 M34 -238 C44 -170 20 -150 14 -128 M0 -128 V-104", "#3b4654", 7) + circle(0, -92, 14, "#b9c2ca", false, 4) + [-1, 1].map(function (e) { return P_("M" + e * 24 + " -330 m-19 0 a19 16 0 1 0 38 0 a19 16 0 1 0 -38 0", "#3b4654", 5); }).join("") + P_("M-5 -332 h10", "#3b4654", 5)) + R(-60, 735, 760, 60, "#a8784a", 6, 8) + R(-60, 795, 760, 400, "#8a5f38", 6) + G(180, 700, 1, card(-90, -26, 180, 60) + P_("M-70 -4 h110 M-70 14 h80", GREY, 5)) + tag("متلازمة تململ الساقين", 320, 890, u - nm, BLUE, 34));
  return s;
});
// أنبوبتين دم: حديد كفاية وحديد قليل
function vial(x, n, t, low) { var s = G(x, 0, 1, R(-84, 150, 168, 60, low ? ORANGE : OLIVE, 6, 14) + shape("M-70 210 V760 Q-70 840 0 840 Q70 840 70 760 V210 Z", "#f3f4ef", false, 6)); s += clipD("M" + (x - 66) + " 210 V760 Q" + (x - 66) + " 836 " + x + " 836 Q" + (x + 66) + " 836 " + (x + 66) + " 760 V210 Z", blob("M" + (x - 80) + " " + f(300 + Math.sin(t * 2) * 5) + " Q" + x + " " + f(300 - Math.sin(t * 2) * 12) + " " + (x + 80) + " " + f(300 + Math.sin(t * 2 + 1) * 5) + " V900 H" + (x - 80) + " Z", low ? "#d98d80" : "#b3362f")); for (var i = 0; i < n; i++) { var xx = x + (i % 2 ? 28 : -28) + Math.sin(t * 1.4 + i * 2) * 5, yy = (low ? 620 : 372) + i * (low ? 110 : 54) + Math.sin(t * 1.9 + i) * 8; s += circle(xx, yy, 25, "#7c8791", false, 4) + T("Fe", xx, yy + 8, 23, "#fff", 900) + P_("M" + f(xx - 14) + " " + f(yy - 12) + " q6 -8 14 -8", "#fff", 3); } return s + P_("M" + (x - 48) + " 250 V740", "#fff", 9, ' opacity=".6"'); }
shot(22, camPush(320, 500, 0.99, 1.05), function (u, d, t) { var k = S(u, 0.5, 1.1); return bg("#dbe6e4") + '<rect x="-900" y="840" width="2440" height="1200" fill="#b8a07c"/>' + P_("M-900 840 H1540", INK, 5) + E(170, 846, 90, 14, "#00000025", 0.01) + E(470, 846, 90, 14, "#00000025", 0.01) + vial(170, 8, t, false) + vial(470, 2, t, true) + tag("طبيعي", 170, 910, u - 0.2, OLIVE, 32) + tag("نقص الحديد", 470, 910, u - W(22, 5), ORANGE, 32) + op(S(u, W(22, 5), W(22, 5) + 0.3), G(470, 480 + 12 * Math.sin(t * 5), 0.62, shape("M-24 -80 H24 V30 H56 L0 96 L-56 30 H-24 Z", ORANGE, false, 6))); });
