// ══ المشاهد ══
// 0: الملقاط بينتف شعرة من الجنب، والكاميرا بترجع لورا
shot(0, function (u, d) { var k = ease(u / 2.6); return [lerp(430, 372, k), lerp(610, 520, k), lerp(1.5, 0.98, k)]; }, function (u, d, t) {
  var px = 120, py = 520, s = 2.05, out = ease((u - 0.45) / 0.35), h = NH(px, py, s, 12, 40), far = ease((u - 0.9) / 1.4), hx = h[0] + 70 * out + 62 * far, hy = h[1] + 22 + 120 * out + 60 * far, S = tiles(t);
  S += prof(px, py, s, t, { gap: out > 0.1 ? 1 : 0, glow: out > 0.2 ? 0.35 + 0.2 * Math.sin(t * 6) : 0 });
  if (out < 0.1) { var j = Math.sin(t * 40) * 2 * clamp(u / 0.4); S += P_("M" + f(h[0] + 2) + " " + f(h[1] - 78) + " L" + f(hx + j) + " " + f(hy), INK, 11) + P_("M" + f(h[0] + 2) + " " + f(h[1] - 78) + " L" + f(hx + j) + " " + f(hy), NOSEH, 6); }
  else S += hairB(hx, hy, 118, -50 + 14 * Math.sin(t * 3), 10 + 6 * Math.sin(t * 2.4), 1);
  S += tweezB(hx, hy, 1.25, 52, 0);
  var g = nk(u, 0, "بالكامل؟");
  if (g > 0) S += tag("كله؟!", 510, 300, g, ORANGE, 54);
  for (var i = 0; i < 5; i++) { var p = clamp((u - 2.2 - i * 0.4) / 2.6); if (p > 0 && p < 1) { var a = along([[720, 460 + i * 50], [560, 610 - i * 20], [h[0] + 4, h[1] - 80]], p); S += germ(a[0], a[1], 0.95 * (1 - 0.4 * p), i * 60 + t * 80); } }
  return S;
});
// 1: قدام المراية، شعر باين، وبينتفه
shot(1, camMove([320, 560, 0.98], [320, 560, 1.16]), function (u, d, t) {
  var pl = cue(1, "فبتنتفه") + 0.15, w = u > pl, S = tiles(t), k = ease((u - pl) / 0.25);
  S += R(24, 236, 592, 760, "#8c6a4a", 3.4, 30) + R(48, 260, 544, 712, "#dfeaea", 3, 20) + clipD("M50 262 H590 V970 H50 Z", P_("M80 420 L220 280 M80 500 L300 280", "#f6fbfa", 16) + manF(320, 570, 1.45, t, { hair: 1.5, gone: w, mood: w ? "wince" : "worry", look: [0, 6] }) + (w ? [0, 1].map(function (i) { var p = wrap(t * 0.9 + i / 2, 0, 1); return op(1 - p, dropS(470, 560 + p * 150, 0.6, "#bfe0ef")); }).join("") : ""));
  var x = 350 + 60 * k, y = 690 + 46 * k; if (u > 0.6) { var ap = ease((u - 0.6) / 0.8); x += (1 - ap) * 240; y += (1 - ap) * 200; S += (w ? hairB(x, y, 40, -14, 14, 1.1) : "") + tweezB(x, y, 1.0, 40, w ? 0 : 8 * (1 - ap)); }
  if (w) S += P_("M300 640 l-22 -20 M352 640 l22 -20 M326 632 v-28", RED_, 6);
  return S;
});
// 2: الشعرة على الملقاط: ليه؟
shot(2, camMove([320, 540, 1.0], [320, 540, 1.12]), function (u, d, t) {
  var S = tiles(t) + '<circle cx="250" cy="600" r="250" fill="#f8f2e4" stroke="' + INK + '" stroke-width="3"/>';
  S += hairB(330, 440, 230, -70 + 16 * Math.sin(t * 2.6), 14 + 7 * Math.sin(t * 2), 1.5) + tweezB(330, 440, 1.7, -38, 0);
  return S + qMark(500, 760, nk(u, 2, "ليه؟"), t, 1.5) + qMark(110, 370, nk(u, 2, "أصلًا"), t + 1, 0.7) + sparkle(250, 640, t, 0.8, 5, 200);
});
// 3: ٥٠ بانيو هوا
shot(3, function (u, d) { var k = ease(u / (d * 0.75)); return [320, lerp(520, 570, k), lerp(1.9, 0.98, k)]; }, function (u, d, t) {
  var S = glowDefs() + bgCol("#a9c9cf") + R(-900, 330, 2440, 1700, "#ecd9b0", 3), i, j, n = 0, tot = Math.min(50, Math.floor(4 + 50 * clamp((u - 0.3) / (d * 0.55))));
  for (i = -14; i < 26; i++) S += line(i * 90 - 700, 1500, i * 90 + 800, 330, "#d9c190", 3) + line(i * 90 + 900, 1500, i * 90 - 700, 330, "#d9c190", 3);
  S += R(-900, 316, 2440, 16, "#8fb0b6", 3);
  var A = []; for (j = 0; j < 10; j++) for (i = 0; i < 5; i++) A.push([320 + (i - 2) * 118 + (j % 2 ? 26 : -26), 420 + j * 50, Math.abs(i - 2) + Math.abs(j - 4) * 0.8]);
  var B = A.slice().sort(function (p, q) { return p[2] - q[2]; }); A.forEach(function (q, z) { var r = B.indexOf(q); if (r < tot) S += G(q[0], q[1], pop((u - 0.3 - (r - 4) * d * 0.011) / 0.3 + (r < 4 ? 1 : 0)), tub(0, 0, 0.6, t, z)); });
  for (i = 0; i < 7; i++) { var p = wrap(t * 0.3 + i / 7, 0, 1); S += op(Math.sin(p * 3.14) * 0.8, P_("M" + f(60 + i * 90) + " " + f(460 + i * 60 - p * 120) + " q20 -16 40 0 t40 0", "#7fb3cf", 6)); }
  var k = nk(u, 3, "عشرة"), c = counter(u, cue(3, "عشرة") - 0.4, cue(3, "هوا.") + 0.1, 0, 10000);
  if (k > 0) S += tag(ar(c) + " لتر", 320, 960, k, BLUE, 56) + tag("= ٥٠ بانيو في اليوم", 320, 290, nk(u, 3, "لتر"), ORANGE, 34);
  return S;
});
// 4: اللي شايله الهوا
shot(4, camMove([320, 530, 1.0], [330, 540, 1.05]), function (u, d, t) {
  var S = tiles(t, "#d6e4e6") + prof(60, 560, 1.15, t, {}), i, W = ["تراب", "ودخان", "وحبوب", "وميكروبات."], N = ["تراب", "دخان", "لقاح", "ميكروبات"], F = [dustP, smokeP, pollen, germ], Y = [330, 500, 690, 870];
  for (i = 0; i < 9; i++) { var q = wrap(t * 0.35 + i / 9, 0, 1); S += op(Math.sin(q * 3.14) * 0.9, P_("M" + f(720 - q * 420) + " " + (300 + (i * 83) % 640) + " q-30 -18 -60 0 t-60 0", "#8fb6cf", 6)); }
  for (i = 0; i < 26; i++) { var ty = i % 4, k0 = nk(u, 4, W[ty]); if (k0 <= 0) continue; var p = wrap(t * 0.24 + hash(i + 3), 0, 1), A = along([[720, 260 + 700 * hash(i)], [480, 420 + 330 * hash(i + 20)], [NH(60, 560, 1.15)[0] + 10, NH(60, 560, 1.15)[1] + 26]], p); S += op(Math.min(1, k0) * Math.min(1, (1 - p) * 7), F[ty](A[0], A[1], (0.95 - 0.5 * p), t * 60 + i * 50, 0)); }
  for (i = 0; i < 4; i++) { var k = nk(u, 4, W[i]); S += pbub(496, Y[i], k, card(-108, -58, 216, 116) + F[i](58, 0, 1.45, t * 30, 0) + T(N[i], -34, 11, i === 3 ? 27 : 34, INK, 900)); }
  return S;
});
// 5: الباب
shot(5, function (u, d) { var k = ease(u / d); return [lerp(330, 400, k), lerp(540, 600, k), lerp(1, 1.42, k)]; }, function (u, d, t) {
  var S = tiles(t, "#d6e4e6") + prof(150, 540, 2.0, t, {}), h = NH(150, 540, 2.0), i, k = nk(u, 5, "شعر");
  for (i = 0; i < 16; i++) { var p = wrap(t * 0.32 + i / 16, 0, 1), q = Math.min(p * 1.25, 1), tx = h[0] - 60 + 130 * hash(i + 9), A = along([[720, 640 + 380 * hash(i)], [560, 800 + 60 * hash(i + 2)], [tx, h[1] + 110 + 26 * hash(i + 5)]], q), b = p > 0.8 ? (p - 0.8) * 5 : 0; S += op(1 - b, part(i, A[0] + b * 20, A[1] + b * 50, 0.85, t * 70 + i * 40)); }
  if (k > 0) S += '<g opacity="' + f(clamp(k)) + '">' + '<ellipse cx="' + f(h[0] + 6) + '" cy="' + f(h[1] + 46) + '" rx="' + f(142 + 5 * Math.sin(t * 6)) + '" ry="' + f(92 + 4 * Math.sin(t * 6)) + '" fill="none" stroke="' + ORANGE + '" stroke-width="8" stroke-dasharray="20 12"/></g>';
  return S + tag("خط الدفاع الأول", 420, 420, nk(u, 5, "شعر"), ORANGE, 34);
});
// 6: النفق والعداد
shot(6, camPush(320, 550, 1.0, 1.16), function (u, d, t) {
  var S = tunnelBg(t) + tHairs(t, 1), c = counter(u, 0.5, cue(6, "وعشرين") + 0.3, 0, 120), n = nk(u, 6, "الشبكة."), i;
  if (n > 0) { var g = ""; for (i = 0; i < 9; i++) g += P_("M" + f(TX + Math.cos(i / 9 * 6.283) * 60) + " " + f(TY + Math.sin(i / 9 * 6.283) * 60) + " L" + f(TX + Math.cos(i / 9 * 6.283) * 300) + " " + f(TY + Math.sin(i / 9 * 6.283) * 300), "#f8f2e4", 4); for (i = 1; i < 5; i++) g += '<circle cx="' + TX + '" cy="' + TY + '" r="' + (i * 68) + '" fill="none" stroke="#f8f2e4" stroke-width="4"/>'; S += op(0.6 * clamp(n) * (0.7 + 0.3 * Math.sin(t * 6)), g); }
  return S + tag(ar(c) + " شعرة", 320, 880, (u - 0.4) / 0.3, ORANGE, 54);
});
// 7: الكبير بيتمسك
var BIGP = [[0.5, 250], [1.5, 290], [2.6, 270], [3.7, 250], [4.6, 300], [5.5, 240], [0.05, 330], [2.05, 370], [3.2, 340], [5.05, 390], [1.05, 400], [4.15, 380]];
function bigs(u, t, a, b) { var S = ""; BIGP.forEach(function (q, i) { var k = clamp((u - i * a) / b), r = lerp(720, q[1], ease(k)), hit = k >= 1 ? Math.max(0, 1 - (u - i * a - b) / 0.4) : 0, P = TP(q[0], r + 16 * Math.sin(hit * 12) * hit); if (k > 0) S += (i % 3 === 2 ? pollen : dustP)(P[0], P[1], lerp(2.6, 1.75, k), k < 1 ? u * 160 + i * 50 : i * 50 + 4 * Math.sin(t * 2 + i), i) + (hit > 0 ? op(hit, sparkle(P[0], P[1], t, 1, 6, 70)) : ""); }); return S; }
shot(7, camMove([320, 550, 1.05], [320, 550, 1.12]), function (u, d, t) {
  var S = tunnelBg(t), H = tHairs(t, 1), sh = Math.sin(t * 46) * 2.4 * clamp(1 - Math.abs(u - 1.8) / 1.8);
  return S + H + '<g transform="translate(' + f(sh) + ' 0)">' + bigs(u, t, 0.17, 0.75) + tHairs(t, 0.24) + '</g>' + tag("اتمسكت!", 320, 900, nk(u, 7, "وبتقف"), OLIVE, 48);
});
// 8: الصغير بيعدّي
shot(8, function (u, d) { var k = ease(u / d); return [320, lerp(550, 560, k), lerp(1.05, 1.75, k * k)]; }, function (u, d, t) {
  var S = tunnelBg(t), i, m = ""; for (i = 0; i < 34; i++) { var p = wrap(t * 0.42 + hash(i + 2), 0, 1), a = i * 2.4 + p * 1.1, P = TP(a, lerp(560, 12, ease(p) * 0.5 + p * 0.5)); m += op(Math.min(1, p * 5) * Math.min(1, (1 - p) * 5), (i % 3 ? germ : smokeP)(P[0], P[1], lerp(1.05, 0.28, p), i * 50 + t * 80)); }
  return S + tHairs(t, 1) + bigs(9, t, 0.1, 0.5) + m;
});
// 9: قطاع الأنف ثم المخاط من قريب
shot(9, function (u, d) { var c = cue(9, "طبقة") - 0.15; return u < c ? [lerp(330, 350, u / c), lerp(560, 520, u / c), lerp(1.0, 1.4, ease(u / c))] : [320, 590, lerp(1.0, 1.1, (u - c) / (d - c))]; }, function (u, d, t) {
  var c = cue(9, "طبقة") - 0.15, i, S;
  if (u < c) { var m = ""; for (i = 0; i < 9; i++) { var p = wrap(t * 0.5 + i / 9, 0, 1), q = along(NPT, p * 0.75); m += op(Math.sin(p * 3.14) * 2, (i % 2 ? germ : smokeP)(q[0], q[1] + 8 * Math.sin(i * 3), 0.42, i * 40 + t * 90)); } return glowDefs() + bgCol("#d6e4e6") + sec(310, 590, 1.35, t, { muc: 1, over: m }); }
  S = epi(t, { sp: 0.25 }); var v = u - c;
  for (i = 0; i < 9; i++) { var k = clamp((v - i * 0.16) / 0.6), x = 50 + i * 70 + 20 * hash(i), y = lerp(180, 640 + 26 * hash(i + 4), k * k); if (k > 0) S += (i % 3 === 1 ? smokeP : germ)(x - (1 - k) * -60, y, 1.0, k < 1 ? v * 200 : 20 * (hash(i) - 0.5) * 4) + (k >= 1 ? P_("M" + (x - 34) + " " + (y - 16) + " q34 -22 68 0", "#f3f3c4", 6) : ""); }
  return S + tag("مخاط لزج", 320, 400, nk(u, 9, "مخاط"), OLIVE, 46);
});
// 10: الأهداب
shot(10, camMove([330, 640, 1.28], [310, 600, 1.0]), function (u, d, t) {
  var S = epi(t, { sp: 1 }), i; for (i = 0; i < 9; i++) { var x = wrap(i * 92 - t * 60, -80, 740); S += (i % 3 === 1 ? smokeP : germ)(x, 650 + 22 * Math.sin(i * 2.3), 0.95, 14 * Math.sin(t * 2 + i)); }
  S += tag("أهداب", 480, 850, nk(u, 10, "أهداب"), BLUE, 40);
  var k = nk(u, 10, "وتزق"); if (k > 0) S += arrow(520, 470, 130, 470, ORANGE, 16, clamp(k)) + tag("على الزور", 320, 400, nk(u, 10, "ناحية"), ORANGE, 40);
  return S;
});
// 11: البلع والمعدة
shot(11, function (u, d) { var k = ease((u - cue(11, "ومعدتك") + 0.8) / 1.3); return [lerp(320, 290, k), lerp(400, 700, k), lerp(1.12, 1.3, k)]; }, function (u, d, t) {
  var S = paper() + glowDefs(), sx = 330, sy = 380, s = 0.62, i, ek = cue(11, "ومعدتك");
  S += sec(sx, sy, s, t, { muc: 1 }) + '<linearGradient id="chF" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3cdb0" stop-opacity="0"/><stop offset="1" stop-color="#f3cdb0"/></linearGradient><rect x="-400" y="620" width="693" height="80" fill="url(#chF)"/><path d="M-400 699 H294 L293 640 C300 700 420 720 520 790 C600 850 620 960 620 1400 H-400 Z" fill="#f3cdb0"/><path d="M-400 699 H294 C360 730 440 730 520 790 C600 850 620 960 620 1400 H-400 Z" fill="url(#hatch)" opacity=".4"/>' + P_("M293 640 C300 700 420 720 520 790 C600 850 620 960 620 1400", INK, 3);
  var EP = [[sx - 112 * s, sy + 150 * s], [sx - 118 * s, sy + 260 * s], [252, 610], [262, 700], [296, 815]];
  S += tube(EP.slice(1), 22, "#e2a497") + stomach(300, 880, 0.52, t, { milk: 0.5, door: 0.5, bub: [[-60, 60, 16], [40, 90, 22], [100, 20, 14]] }).split(MILK).join("#cfd86a").replace(/<path d="[^"]*" stroke="[^"]*" stroke-width="(56|50|30)"[^>]*>/g, "");
  var bl = 1 + 0; for (i = 0; i < 7; i++) { var p = wrap(t * 0.36 + i / 7, 0, 1), q = along([along(NPT, 0.55), [-112, 50], [-112, 150]].map(function (z) { return [sx + z[0] * s, sy + z[1] * s]; }).concat(EP.slice(1)), p); S += G(q[0], q[1], 1, E(0, 0, 13, 9, MUC, 2.4) + (i % 2 ? germ(0, 0, 0.3, 30) : "")); }
  for (i = 0; i < 7; i++) { var a = clamp((u - ek - 0.5 - i * 0.22) / 0.7), gx = 236 + (i * 41) % 170, gy = 880 + 20 * hash(i) + (i * 23) % 60; if (u > ek - 0.7) S += op(1 - a * 0.92, germ(gx, gy + 5 * Math.sin(t * 3 + i), 0.62 * (1 - 0.35 * a), i * 50, a > 0.25)) + (a > 0.1 && a < 1 ? op(1 - a, circle(gx, gy - 24 * a, 9, "#f3f3c4", false, 2) + circle(gx + 16, gy - 40 * a, 6, "#f3f3c4", false, 2)) : ""); }
  return S + tag("حمض المعدة", 300, 1010, nk(u, 11, "بتقضي"), ORANGE, 32);
});
// 12: دفا ورطوبة
shot(12, camMove([330, 540, 1.0], [318, 580, 1.12]), function (u, d, t) {
  var w = ease(nk(u, 12, "بتدفّي", 0.8)), h = nk(u, 12, "وترطّبه"), i, m = chev([[230, 110], [160, 90]].concat(NPT.slice(1)).concat(TRC.slice(1, 4)), t, 13, 0.16, function (p) { return mix("#2f7fc4", "#d8562a", clamp((p - 0.1) * 2.4 * w)); }, 1, 9);
  if (h > 0) for (i = 0; i < 12; i++) { var p = wrap(t * 0.4 + i / 12, 0, 1), x = 70 - 150 * hash(i), y = [-88, -40, 26][i % 3] + 20 * p; m += op(Math.sin(p * 3.14) * clamp(h) * 1.6, dropS(x, y, 0.32, "#8fcbec")); }
  var S = glowDefs() + bgCol("#d6e4e6") + sec(310, 560, 1.3, t, { warm: 0.3 + 0.7 * w, over: m });
  S += pbub(496, 300, (u - 0.5) / 0.3, card(-74, -44, 148, 88, "#dcebf6") + T("هوا ساقع", 0, 12, 30, "#2f6fae", 900)) + pbub(410, 880, nk(u, 12, "قبل"), card(-128, -44, 256, 88, "#fbe3cd") + T("دافي ورطب", 0, 14, 38, ORANGE, 900));
  return S;
});
// 13: الجيوب من قدام
function sinuses(t, u, a) {
  var g = '<path d="M0 -188 C86 -188 134 -120 132 -30 C130 40 112 96 78 128 L-78 128 C-112 96 -130 40 -132 -30 C-134 -120 -86 -188 0 -188 Z" fill="' + BONEC + '" fill-opacity=".93" stroke="' + INK + '" stroke-width="3" stroke-dasharray="12 8"/>', S_ = [["M-10 -84 C-20 -120 -70 -124 -84 -96 C-86 -76 -30 -72 -10 -84 Z", -46, -96], ["M10 -84 C20 -120 70 -124 84 -96 C86 -76 30 -72 10 -84 Z", 46, -96], ["M-12 -34 C-24 -40 -30 -20 -28 4 C-26 16 -14 12 -12 0 Z M12 -34 C24 -40 30 -20 28 4 C26 16 14 12 12 0 Z", 0, -14], ["M-42 26 C-70 12 -106 20 -108 40 C-108 74 -76 100 -56 92 C-42 80 -40 50 -42 26 Z", -74, 54], ["M42 26 C70 12 106 20 108 40 C108 74 76 100 56 92 C42 80 40 50 42 26 Z", 74, 54]];
  [-1, 1].forEach(function (z) { g += circle(z * 70, -20, 34, "#c9b08a", false, 3) + circle(z * 70, -20, 25, "#fff", false, 2.4) + circle(z * 70, -20, 11, "#5a3a22", false, 2); });
  g += shape("M0 -30 C-10 0 -30 50 -28 78 Q0 92 28 78 C30 50 10 0 0 -30 Z", MUCO, true, 2.8) + line(0, -20, 0, 82, INK, 3);
  for (var i = 0; i < 6; i++) g += R(-54 + i * 18, 100, 17, 24, "#fff", 2.2, 4);
  S_.forEach(function (q, i) { var k = clamp((u - a - i * 0.22) / 0.3); g += shape(q[0], mix("#d9b98a", "#9fd4f0", k), false, 3) + glowC(q[1], q[2], 52 + 8 * Math.sin(t * 5 + i), "gB", k * 0.75); if (k > 0) for (var j = 0; j < 3; j++) { var p = wrap(t * 0.5 + j / 3 + i * 0.2, 0, 1); g += op(Math.sin(p * 3.14) * k, P_("M" + f(q[1] - 16 + j * 4) + " " + f(q[2] + 14 - p * 26) + " q8 -7 16 0 t16 0", "#fff", 3.4)); } });
  return g;
}
shot(13, camMove([320, 540, 0.98], [320, 520, 1.12]), function (u, d, t) {
  var k = ease((u - 0.1) / 0.5); return tiles(t, "#dbe5dc") + manF(320, 560, 1.75, t, { over: op(k, sinuses(t, u, cue(13, "الجيوب") - 0.1)) }) + tag("فراغات مليانة هوا", 320, 912, nk(u, 13, "فراغات"), BLUE, 38);
});
// 14: جوه جيب واحد
function noM(x, y, s, r) { return G(x, y, s, circle(-12, 0, 17, "#4f8fd0", false, 2.8) + circle(15, 0, 15, "#d8563c", false, 2.8) + T("N", -12, 8, 22, "#fff", 900) + T("O", 15, 7, 20, "#fff", 900), r); }
shot(14, camMove([330, 560, 1.0], [325, 560, 0.93]), function (u, d, t) {
  var S = glowDefs() + bgCol(BONEC), i; for (i = 0; i < 60; i++) S += E(-60 + (i * 131) % 780, 170 + (i * 89) % 900, 9 + 9 * hash(i), 7 + 6 * hash(i + 2), "#dcc795", 1.8);
  S += shape("M-100 -100 H150 C176 260 176 420 168 470 L240 480 L240 540 L166 548 C176 700 176 900 150 1200 H-100 Z", MUCO, true, 3.4) + shape("M-100 -100 H118 C144 260 144 420 136 486 L244 496 L244 526 L136 534 C144 700 144 900 118 1200 H-100 Z", "#f7e6d6", false, 2.6);
  var C = "M240 500 C230 330 330 250 440 260 C590 270 640 400 624 560 C610 740 500 830 400 806 C290 780 240 660 240 526 Z"; S += '<path d="' + C + '" stroke="' + INK + '" stroke-width="40" fill="none"/><path d="' + C + '" stroke="' + MUCO + '" stroke-width="33" fill="none"/>' + '<path d="' + C + '" fill="#d8ecf5"/>' + R(196, 497, 60, 29, "#eef1ea", 0) + glowC(430, 530, 230 + 12 * Math.sin(t * 4), "gB", 0.45);
  var g = clamp(nk(u, 14, "غاز", 0.6) + 0.3), W = [[330, 290], [450, 270], [590, 380], [610, 560], [560, 730], [420, 795], [290, 690]];
  for (i = 0; i < 21; i++) { var p = wrap(t * 0.2 + i / 21, 0, 1), w = W[i % 7], q = along([w, [420 + 40 * Math.sin(i), 540 + 60 * Math.cos(i * 2)], [250, 512], [130, 512], [60 - 30 * hash(i), 300 + 500 * hash(i + 8)]], p); S += op(g * Math.min(1, p * 6) * Math.min(1, (1 - p) * 6), noM(q[0], q[1], p > 0.45 ? 0.72 : 0.9, 20 * Math.sin(t * 2 + i))); }
  var h = cue(14, "تقاوم"); for (i = 0; i < 7; i++) { var y = 230 + i * 108, dd = u > h + i * 0.1; S += germ(48 + (i % 2) * 46, y + (dd ? 0 : 12 * Math.sin(t * 5 + i)), 0.95, dd ? 40 + i * 30 : 90 + 30 * Math.sin(t * 4 + i), dd); }
  return S + tag("أكسيد النيتريك", 410, 900, nk(u, 14, "أكسيد"), BLUE, 42) + tag("جيب أنفي", 470, 215, (u - 0.2) / 0.3, INK, 32);
});
// 15: الشعر بيقع
shot(15, camPush(320, 560, 1.12, 1.0), function (u, d, t) { return tunnelBg(t) + tHairs(t, 1, clamp((u - 0.35) / Math.max(0.9, d - 0.6))); });
// 16: مفيش فلتر
shot(16, function (u, d) { var k = u / d; return [320, 555, lerp(1.0, 1.35, k * k)]; }, function (u, d, t) {
  var S = tunnelBg(t), i, b = cue(16, "بس"), k = clamp((u - b) / 0.8), P_l = [];
  for (i = 0; i < 6; i++) { var q = wrap(t * 0.4 + i / 6, 0, 1), A = TP(i * 1.05 + 0.4, lerp(560, 90, q)); S += op(Math.sin(q * 3.14) * 0.9, G(A[0], A[1], 1.6 - q, P_("M30 0 H-24 M-10 -13 L-26 0 L-10 13", "#fff", 7), (i * 1.05 + 0.4) * 57.3)); }
  for (i = 0; i < 44; i++) { var p = wrap(t * 0.45 + hash(i + 2), 0, 1), z = TP(i * 2.4 + p * 0.8, lerp(700, 10, p)); P_l.push([p, op(k * Math.min(1, p * 5) * Math.min(1, (1 - p) * 6), part(i, z[0], z[1], lerp(2.3, 0.35, p), i * 50 + t * 90))]); }
  P_l.sort(function (a, c) { return c[0] - a[0]; }); S += P_l.map(function (a) { return a[1]; }).join("");
  return S + tag("مفيش فلتر!", 320, 800, nk(u, 16, "مبقاش"), RED_, 44);
});
// 17: الدراسة
shot(17, camMove([320, 540, 0.94], [320, 545, 0.96]), function (u, d, t) {
  var S = paper() + glowDefs(), Q = [[482, "قليل", 0.12, "قليل", 44.7, 1, 9, "شعر قليل", "ربو"], [158, "كتير.", 1, "كتير.", 16.7, 0, 2, "شعر كتير", "كتير."]];
  S += tag("٢٣٣ مريض بحساسية موسمية", 320, 215, nk(u, 17, "مرضى"), BLUE, 30);
  // المرضى: صفوف وشوش بتعطس، بتختفي لما الكروت تظهر
  var gone = clamp(nk(u, 17, "اللي", 0.3));
  if (gone < 1) { var pg = "", i, tee = [TEE, "#c98a4a", "#5f86a9", "#a8636f"]; for (i = 0; i < 9; i++) { var X = 130 + (i % 3) * 190, Y = 360 + Math.floor(i / 3) * 220, sn = Math.max(0, Math.sin(t * 4 + i * 1.7)), c = "M-85 -92 h170 v184 h-170 Z"; pg += pbub(X, Y, (u - 0.1 - i * 0.07) / 0.3, card(-85, -92, 170, 184, "#e6eef2") + clipD(c, manF(0, 14 + sn * 6, 0.46, t + i, { mood: sn > 0.5 ? "wince" : "worry" }).split(TEE).join(tee[i % 4]) + glowC(0, 44, 26, "gR", 0.7) + (sn > 0.5 ? dropS(-8, 58 + 26 * sn, 0.3, "#bfe0ef") + dropS(10, 54 + 34 * sn, 0.24, "#bfe0ef") : "")) + pollen(58, -64, 0.6, t * 60 + i * 30)); } S += op(1 - gone, pg); }
  Q.forEach(function (q) {
    var k = q[5] ? nk(u, 17, "اللي") : nk(u, 17, "أكتر"), kk = q[5] ? nk(u, 17, "ربو", 0.7) : nk(u, 17, "شعرهم", 0.4), g = card(-146, -92, 292, 690, q[5] ? "#fbe6dc" : "#e9efdc");
    g += G(0, 40, 0.27, clipD("M-380 0 A380 380 0 1 0 380 0 A380 380 0 1 0 -380 0 Z", G(-TX, -TY, 1, tunnelBg(t) + tHairs(t, q[2]))) + '<circle r="380" fill="none" stroke="' + INK + '" stroke-width="13"/>') + T(q[7], 0, 194, 38, q[5] ? ORANGE : OLIVE, 900);
    g += lungs(0, 370, 0.78, t, { sick: q[5], n: q[6] }) + (kk > 0 ? T("ربو " + ar((q[4] * clamp(kk)).toFixed(1)).replace(".", "٫") + "٪", 0, 566, 44, q[5] ? RED_ : OLIVE, 900) : "");
    S += pbub(q[0], 360, k, g);
  });
  return S;
});
// 18: مش دليل قاطع
shot(18, camMove([330, 550, 0.98], [335, 550, 1.0]), function (u, d, t) {
  var S = glowDefs() + bgCol("#dfe7dc") + R(-900, 930, 2440, 900, "#c9b48c", 3), k = nk(u, 18, "العلماء"), P = Object.assign({}, POSE.STAND, { ua1: 40, fa1: -28 + 5 * Math.sin(t * 2), ua2: 78, fa2: 10, hd: 6 + 3 * Math.sin(t * 1.6) });
  S += R(300, 250, 310, 400, "#8c6a4a", 3.4, 10) + R(316, 266, 278, 368, "#fbf8f0", 3, 4) + P_("M348 590 V330 M348 590 H566", INK, 5) + R(380, 400, 62, 190, "#e08a6a", 3) + R(480, 516, 62, 74, "#9fb56b", 3) + T("قليل", 411, 620, 24, INK, 800) + T("كتير", 511, 620, 24, INK, 800) + P_("M560 660 L600 930 M350 660 L310 930", "#6d5038", 12);
  S += person(170, 930 - 90 * 3.5, 3.5, P, { who: "fikri", coat: 1, eyes: 1 }); var w = jw(170, 930 - 90 * 3.5, 3.5, P, "W1");
  S += G(w[0] + 10, w[1] - 10, 1, line(0, 0, 46, -46, INK, 20) + line(0, 0, 46, -46, "#8c5a3a", 13) + '<circle cx="86" cy="-86" r="54" fill="#cfe6f0" fill-opacity=".45" stroke="' + INK + '" stroke-width="16"/><circle cx="86" cy="-86" r="54" fill="none" stroke="#c3ccd2" stroke-width="9"/>');
  S += tag("مش دليل قاطع", 440, 196, nk(u, 18, "دليل"), BLUE, 36);
  return S + pbub(470, 790, k, card(-140, -116, 280, 214, "#e9efdc") + G(0, -30, 0.17, clipD("M-380 0 A380 380 0 1 0 380 0 A380 380 0 1 0 -380 0 Z", G(-TX, -TY, 1, tunnelBg(t) + tHairs(t, 1))) + '<circle r="380" fill="none" stroke="' + INK + '" stroke-width="20"/>') + T("ممكن يفرق", 0, 78, 36, OLIVE, 900));
});
// 19: الجرح والبكتيريا والالتهاب
shot(19, function (u, d) { var k = ease((u - cue(19, "والبكتيريا") + 0.3) / 0.8); return [lerp(330, 318, k), lerp(520, 560, k), lerp(1.0, 1.28, k)]; }, function (u, d, t) {
  var pl = clamp((u - 0.35) / 0.8), b = cue(19, "والبكتيريا"), sw = ease(nk(u, 19, "التهاب.", 0.7)), S = skinS(t, { pull: pl * pl, tw: 1, swell: sw }), i;
  if (u > b - 0.2) for (i = 0; i < 10; i++) { var k = clamp((u - b - i * 0.13 + 0.2) / 1.0), q = along([[140 + i * 46, 240 + 30 * hash(i)], [330, 440], [314, 530 - 100 * sw], [272 + 14 * hash(i) + (hash(i + 7) - 0.5) * 60 * k * sw, 600 + 150 * hash(i + 3)]], k); if (k > 0) S += germ(q[0], q[1] + 3 * Math.sin(t * 6 + i), lerp(0.95, 0.5, k), i * 40 + t * 40 * (1 - k)); }
  S += u < b ? tag("جرح صغير", 470, 610, nk(u, 19, "جرح"), RED_, 38) : "";
  if (sw > 0) for (i = 0; i < 3; i++) S += op(sw * (0.5 + 0.5 * Math.sin(t * 5 + i)), P_("M" + (230 + i * 74) + " " + (344 - i % 2 * 20) + " q14 -18 0 -36 t0 -36", "#e0563c", 7));
  return S + tag("التهاب", 440, 300, sw, RED_, 44);
});
// 20: المثلث والأوردة
shot(20, camMove([320, 580, 1.05], [320, 520, 1.0]), function (u, d, t) {
  var a = clamp(nk(u, 20, "المنطقة", 0.5)), v = clamp(nk(u, 20, "توصل", 0.9)), br = clamp(nk(u, 20, "ممكن", 0.6)), g = "", i;
  if (br > 0) { g += op(br, '<path d="M0 -236 C96 -236 138 -160 136 -90 C134 -20 90 6 0 6 C-90 6 -134 -20 -136 -90 C-138 -160 -96 -236 0 -236 Z" fill="#4a3a52" stroke="#f8f2e4" stroke-width="4" stroke-dasharray="14 9"/>' + shape("M0 -222 C84 -224 122 -168 118 -116 C114 -84 60 -76 0 -84 C-60 -76 -114 -84 -118 -116 C-122 -168 -84 -224 0 -222 Z", "#e9b8ae", true, 3) + P_("M0 -220 V-86 M-24 -190 q-24 -14 -40 8 q-14 18 -34 2 M-20 -140 q-26 -16 -44 6 q-14 14 -36 0 M24 -190 q24 -14 40 8 q14 18 34 2 M20 -140 q26 -16 44 6 q14 14 36 0 M-30 -108 q-20 -8 -36 4 M30 -108 q20 -8 36 4", "#c5877b", 4.4) + [-1, 1].map(function (z) { return circle(z * 66, -22, 24, "#fff", false, 3) + circle(z * 66, -22, 10, "#5a3a22", false, 2); }).join("") + shape("M-34 -58 C-20 -72 20 -72 34 -58 C38 -40 20 -34 0 -34 C-20 -34 -38 -40 -34 -58 Z", "#6a7fc0", true, 3)); }
  if (a > 0) g += op(a * (0.75 + 0.25 * Math.sin(t * 5)), '<path d="M0 -34 L-62 128 L62 128 Z" fill="#e0483a" fill-opacity=".28" stroke="' + INK + '" stroke-width="11" stroke-linejoin="round"/><path d="M0 -34 L-62 128 L62 128 Z" fill="none" stroke="' + RED_ + '" stroke-width="6" stroke-linejoin="round"/>');
  if (v > 0 || br > 0) [-1, 1].forEach(function (z) { var P = [[z * 40, 92], [z * 42, 52], [z * 36, 16], [z * 30, -20], [z * 20, -50]]; g += op(br, tube(P, 9, "#5f86c9")); if (z > 0) for (i = 0; i < 5; i++) { var p = wrap(t * 0.3 + i / 5, 0, 1); if (p < v) { var q = along(P, p); g += germ(q[0], q[1], 0.3, i * 60 + t * 60); } } });
  g += glowC(18, 66, 30 + 4 * Math.sin(t * 7), "gR", 0.8);
  return tiles(t, "#dbe5dc") + manF(320, 600, 1.75, t, { mood: "worry", over: g }) + tag("نادرة جدًا", 320, 930, nk(u, 20, "نادرة"), BLUE, 46);
});
// 21: قص الطرف
shot(21, camMove([350, 540, 1.0], [390, 590, 1.2]), function (u, d, t) {
  var px = 120, py = 520, s = 2.05, c = cue(21, "قص"), m = cue(21, "أو") - 0.1, cut = ease((u - c - 0.1) / 1.6), S = tiles(t) + prof(px, py, s, t, { hair: 1 - 0.72 * cut }), h = NH(px, py, s, 6, 34), i, out = ease((u - m) / 0.4), inn = ease((u - c + 0.6) / 0.5);
  for (i = 0; i < 8; i++) { var p = clamp((u - c - 0.2 - i * 0.18) / 0.8); if (p > 0 && p < 1) S += op(1 - p * 0.7, G(h[0] - 60 + i * 18, h[1] + 30 + 300 * p * p, 1, P_("M0 0 q5 12 0 26", INK, 7) + P_("M0 0 q5 12 0 26", NOSEH, 4), p * 200 * (i % 2 ? 1 : -1))); }
  if (inn > 0 && out < 1) S += scis(h[0] + 126 + (1 - inn) * 340 + out * 420, h[1] + 78 + 5 * Math.sin(t * 3) + out * 200, 1.1, 10, u > c && u < m ? 0.5 + 0.5 * Math.sin(t * 13) : 0.6);
  if (out > 0) S += trimmer(h[0] + 14 + (1 - out) * 380, h[1] + 44 + (1 - out) * 220, 1.0, 34, t) + sparkle(h[0], h[1] - 10, t, out, 5, 120);
  return S + (out > 0 ? check(520, 380, (u - m - 0.5) / 0.3) : tag("الطرف بس", 520, 380, nk(u, 21, "الطرف"), OLIVE, 36));
});
// 22: متنتفوش
shot(22, camMove([360, 540, 1.05], [390, 570, 1.16]), function (u, d, t) {
  var px = 120, py = 520, s = 2.05, h = NH(px, py, s, 12, 40), k = nk(u, 22, "ومتنتفوش"), a = Math.sin(t * 24) * 5 * clamp(1 - (u - 0.5));
  return tiles(t) + prof(px, py, s, t, { hair: 0.3 }) + tweezB(h[0] + 60 + a, h[1] + 60, 1.25, 52, 6) + noX(h[0] + 130, h[1] + 150, 104, k - 0.4);
});
// 23: الحراس على الباب
function guardH(x, y, s, t, i, hit) {
  var w = Math.sin(t * 2.2 + i) * 6, g = P_("M0 0 C-10 -60 " + f(12 + w) + " -120 " + f(w) + " -176", INK, 40) + P_("M0 0 C-10 -60 " + f(12 + w) + " -120 " + f(w) + " -176", NOSEH, 33) + P_("M-7 -10 C-16 -60 " + f(4 + w) + " -120 " + f(w - 7) + " -166", "#8a6248", 6);
  g += E(w - 8, -146, 9, 11, "#fff", 2.4) + E(w + 10, -146, 9, 11, "#fff", 2.4) + circle(w - 7, -148, 4.4, "#1a1210", false, 0) + circle(w + 11, -148, 4.4, "#1a1210", false, 0) + P_("M" + f(w - 19) + " -163 l16 6 M" + f(w + 21) + " -163 l-16 6", INK, 4.4) + P_("M" + f(w - 6) + " -124 q8 7 15 0", INK, 3.6);
  g += shape("M" + f(w - 27) + " -168 C" + f(w - 26) + " -208 " + f(w + 26) + " -208 " + f(w + 27) + " -168 Z", "#c3ccd2", true, 3) + P_("M" + f(w) + " -200 q-4 -24 14 -28", ORANGE, 9);
  g += G(w * 0.5 + 4, -78, 1 + 0.12 * hit, shape("M-30 -34 Q0 -46 30 -34 C32 6 20 30 0 44 C-20 30 -32 6 -30 -34 Z", BLUE, true, 3.2) + circle(0, -2, 12, "#f2c14e", false, 2.6) + P_("M-20 -20 Q0 -30 20 -20 M-14 18 Q0 30 14 18", "#f8f2e4", 5)); return G(x, y, s, g);
}
shot(23, camMove([320, 560, 1.12], [320, 550, 1.0]), function (u, d, t) {
  var S = tiles(t, "#d6e4e6"), i, k;
  S += shape("M120 -200 C120 120 40 330 -30 470 C-90 640 40 800 200 780 C260 830 380 830 440 780 C600 800 730 640 670 470 C600 330 520 120 520 -200 Z", SKINB, false, 4) + '<path d="M430 -200 C440 160 520 330 570 470 C620 620 560 740 440 780 C600 800 730 640 670 470 C600 330 520 120 520 -200 Z" fill="#dd9f7c" opacity=".6"/>' + P_("M10 480 C40 430 80 420 110 430 M630 480 C600 430 560 420 530 430", INK, 5);
  S += shape("M50 742 C30 560 110 480 180 490 C256 500 290 610 286 772 C220 790 110 790 50 742 Z", "#4a171b", false, 4) + shape("M590 742 C610 560 530 480 460 490 C384 500 350 610 354 772 C420 790 530 790 590 742 Z", "#4a171b", false, 4) + R(306, 560, 28, 244, "#e3a98a", 0, 14);
  for (i = 0; i < 6; i++) S += guardH([92, 168, 244, 396, 472, 548][i], 772 + (i % 3 === 1 ? 14 : 0), 1.0, t, i, Math.max(0, Math.sin(t * 5 + i)));
  for (i = 0; i < 12; i++) { var p = wrap(t * 0.42 + i / 12, 0, 1), gx = [92, 168, 244, 396, 472, 548][i % 6], sx = gx + (hash(i) - 0.5) * 240, y0 = 1120, hy = 806, x, y; if (p < 0.5) { x = lerp(sx, gx, p * 2); y = lerp(y0, hy, p * 2); } else { x = lerp(gx, gx + (i % 2 ? 1 : -1) * 170, (p - 0.5) * 2); y = lerp(hy, y0, Math.pow((p - 0.5) * 2, 1.4)); } S += part(i, x, y, 1.05, t * 140 + i * 40) + (p > 0.48 && p < 0.6 ? op(1 - (p - 0.48) * 8, sparkle(gx, hy - 20, t, 1, 6, 50)) : ""); }
  return S + tag("حراس الباب", 320, 330, nk(u, 23, "حارس"), OLIVE, 48);
});
// 24: المتابعة
shot(24, camMove([320, 540, 1.0], [320, 530, 1.05]), function (u, d, t) {
  var lk = cue(24, "لايك") - 0.15, tap = cue(24, "وتابعنا") + 0.15, pr = u > tap, s = paper() + pageCard(t, pr, pop((u - 0.05) / 0.35)), hp = ease((u - tap + 0.6) / 0.5) - ease((u - tap - 0.3) / 0.6), hx = lerp(620, 470, hp), hy = lerp(900, 670, hp) + (Math.abs(u - tap) < 0.1 ? 8 : 0);
  if (hp > 0.01) s += hand(hx, hy, 1.1, -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap) / 0.3), 6, 170);
  s += likeIcon(130, 890, (u - lk) / 0.3, t);
  for (var i = 0; i < 3; i++) { var q = wrap(t * 0.7 + i / 3, 0, 1); s += op(ease((u - lk) / 0.3) * (1 - q), heart(130 + (i - 1) * 40, 830 - q * 120, 0.5, "#e0424b")); }
  return s;
});
