// إيه اللي بيحصل جوه الشفايف بعد الفيلر: مشهد لكل سطر (0 لـ23). العالم 640×1045، والكاميرا [x, y, zoom] ونصها (320, 522).
var OKG = "#6b8f3c";
function txtO(s, x, y, z, col) { return '<g stroke="#f8f2e4" stroke-width="12" stroke-linejoin="round" paint-order="stroke">' + T(s, x, y, z, col, 900) + '</g>'; }
function face(t, o, y, s) { return bathBg(t) + mirror(t, wF(320, y || 470, s || 1.0, t, o)); }

// الست في العيادة، والكاميرا بتزوم على شفايفها، والشفة بتشف ويبان الفيلر بيتملي جوه
shot(0, camMove([320, 522, 1.0], [320, 522, 1.0]), function (u, d, t) {
  var F = [320, 500], S = 1.08, L = [F[0], F[1] + 146 * S];
  var c = camK(u, [[0, 320, 560, 1.0], [0.9, 320, 566, 1.06], [2.0, L[0], L[1] - 4, 3.3], [3.8, L[0], L[1] - 2, 3.75]]);
  var see = ease(clamp((u - cue(0, "جوه") - 0.1) / 0.5)), inn = ease(clamp((u - cue(0, "شفايف")) / 0.4)), gel = ease(clamp((u - cue(0, "لما") + 0.05) / 1.05)), p = lerp(0.1, 1.15, gel);
  var k = Math.pow(1 / (S * c[2]), 0.6) * 1.15, SX = 320, SY = 560;
  var s = camG(c, SX, SY, clinicB() + G(F[0], F[1], S, lwk(bustB(t, { p: p, see: see, gel: gel, gy: 0.1, gx: 0.15 * Math.sin(t) }), k)));
  var tx = SX + (F[0] + 27 * S - c[0]) * c[2], ty = SY + (F[1] + (146 - (19 + 13 * p) * 0.55) * S - c[1]) * c[2], aw = 1 - inn;
  s += syG(tx + aw * 120 + 3 * Math.sin(t * 3) * aw, ty + aw * (c[2] < 2 ? 20 : lerp(20, -70, clamp((c[2] - 2) / 1.2))), 0.86, 26, 0.75 * gel, { glove: 1 });
  return s + qMark(112, 860, nk(u, 0, "إيه"), t, 1.1) + tag("الفيلر", 320, 890, nk(u, 0, "بالفيلر"), OKG, 44);
});
shot(1, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var k = ease((u - 0.1) / 1.0), pm = Math.abs(Math.sin(t * 5)), s = paper() + bgC("#f3e6d8");
  s += P_("M320 560 C330 640 250 700 270 780 C280 850 420 840 440 800", INK, 15) + P_("M320 560 C330 640 250 700 270 780 C280 850 420 840 440 800", "#5b6672", 8);
  s += R(400, 730, 80, 170, "#e39a3b", 3.4, 10) + line(440, 730, 440, 640 + 50 * pm, INK, 11) + R(376, 622 + 50 * pm, 128, 24, "#5b6672", 3.2, 10) + R(370, 896, 140, 20, "#5b6672", 3.2, 6) + '<rect x="400" y="730" width="80" height="170" fill="url(#hatch)"/>';
  s += lipsF(320, 420 + 6 * Math.sin(t * 2), lerp(0.5, 1.12, k), { p: lerp(0.1, 1.5, k), sw: 5 }) + P_("M306 548 L334 548 L320 572 Z", INK, 6);
  [-1, 1].forEach(function (m) { s += op(k, P_("M" + (320 + m * 276) + " 330 l" + m * 22 + " -26 M" + (320 + m * 286) + " 400 l" + m * 28 + " 0", ORANGE, 7)); });
  return s + crossMark(320, 420, 3.6, nk(u, 1, "مش")) + tag("مش نفخ وبس!", 210, 960, nk(u, 1, "نفخ"), ORANGE, 40);
});
shot(2, camMove([320, 540, 1.0], [320, 520, 1.05]), function (u, d, t) {
  var s = paper() + bgC("#f7dcc6") + lipsF(320, 790, 1.12, { p: 0.7, sw: 5 });
  s += magnL(320, 390, 215, G(0, 0, 1, bgC("#fbe6d6") + net(0, 0, 0.92, t, { gel: 1, wat: 0.9 })), 1 + u, 320, 750);
  s += tag("بتعمل إيه؟", 180, 640, nk(u, 2, "بتعمل"), BLUE, 40) + tag("بتروح فين؟", 460, 640, nk(u, 2, "وبتروح"), ORANGE, 40);
  return s;
});
shot(3, camMove([320, 530, 1.0], [320, 500, 1.05]), function (u, d, t) {
  var k = nk(u, 3, "حمض", 0.9), s = paper() + bgC("#e6eeea");
  s += syG(190, 900 + 5 * Math.sin(t * 2), 1.7, -7, 0.06) + dropS(190, 926 + 60 * ((t * 0.6) % 1), 0.5 * (1 - (t * 0.6) % 1), GEL);
  s += magnL(455, 470, 155, bgC("#eaf5f6") + chain(wavy(-150, 150, -60, 20, 34, t), 11, 13, k * 1.4) + chain(wavy(-150, 150, 10, 20, 34, t + 2), 11, 13, k * 1.2) + chain(wavy(-150, 150, 80, 20, 34, t + 4), 11, 13, k), nk(u, 3, "للشفايف", 0.6), 146, 560);
  s += tag("حمض", 440, 730, nk(u, 3, "حمض"), INK, 42) + tag("الهيالورونيك", 440, 822, nk(u, 3, "الهيال"), BLUE, 46);
  return s;
});
function knee(x, y, s, t) { var b = 5 * Math.sin(t * 2); return G(x, y, s, shape("M-34 -130 L-28 -50 C-54 -40 -54 -6 -26 -8 L26 -8 C54 -6 54 -40 28 -50 L34 -130 Z", BONE, true, 3.4) + shape("M-50 -4 C-60 " + f(16 + b * 0.4) + " 60 " + f(16 + b * 0.4) + " 50 -4 C40 " + f(26) + " -40 26 -50 -4 Z", GEL, false, 3) + shape("M-30 26 C-52 26 -48 58 -30 60 L-30 130 L30 130 L30 60 C48 58 52 26 30 26 Z", BONE, true, 3.4)); }
// الست من الأمام، والكاميرا بتزوم بجد على الجلد، وبعدين الركبة، وبعدين العين
shot(4, camMove([320, 522, 1.0], [320, 522, 1.0]), function (u, d, t) {
  var S = 0.285, X = 320, Y = 268, P = function (x, y) { return [X + x * S, Y + y * S]; }, sk = P(-84, 84), kn = P(-140, 1880), ey = P(70, 0), a = cue(4, "جلد"), b = cue(4, "ومفاصل"), e = cue(4, "وعيني"), SX = 320, SY = 560;
  var c = camK(u, [[0, 320, 590, 1.0], [a - 0.75, 320, 580, 1.05], [a - 0.3, sk[0], sk[1], 9], [b - 0.24, sk[0], sk[1], 10], [b - 0.09, 312, 480, 2.0], [b + 0.08, kn[0], kn[1], 5], [e + 0.1, kn[0], kn[1], 5.5], [e + 0.24, 322, 480, 2.0], [e + 0.45, ey[0], ey[1], 17], [e + 1.1, ey[0], ey[1], 18.5]]);
  var m = nk(u, 4, "جسم", 0.6), k = Math.pow(1 / (S * c[2]), 0.72) * 1.25;
  var s = camG(c, SX, SY, room2(t) + E(X, Y + 2660 * S, 110, 13, "#a08a64", 0, ' opacity=".35"') + op(m * (0.75 + 0.25 * Math.sin(t * 5)), '<ellipse cx="320" cy="600" rx="230" ry="500" fill="url(#glowW)"/>') + G(X, Y, S, lwk(bodyB(t, { p: 0.2, sm: 1, gx: 0.25 * Math.sin(t * 1.3) }), k)));
  // نقط منوّرة بتلف جوه الجسم قبل الزوم
  if (c[2] < 1.6) for (var i = 0; i < 9; i++) { var q = P(120 * Math.sin(i * 2.1 + t), 500 + i * 230 + 40 * Math.sin(t * 2 + i)); s += op(m * (1.6 - c[2]) * 2, dropS(SX + (q[0] - c[0]) * c[2], SY + (q[1] - c[1]) * c[2], 0.5, GEL)); }
  function win(k, inner) { k = ease(clamp(k)); if (k <= 0) return ""; var r = 232 * k; return circle(SX + 5, SY + 7, r, INK, false, 0) + '<g transform="translate(' + SX + ' ' + SY + ')">' + clipD("M" + f(-r) + " 0 A" + f(r) + " " + f(r) + " 0 1 0 " + f(r) + " 0 A" + f(r) + " " + f(r) + " 0 1 0 " + f(-r) + " 0 Z", inner) + '</g>' + circle(SX, SY, r, "none", false, 7 * k); }
  var k1 = Math.min((u - a + 0.42) / 0.25, (b - 0.22 - u) / 0.12), k2 = Math.min((u - b + 0.02) / 0.16, (e + 0.12 - u) / 0.12), j;
  if (k1 > 0) { var w = R(-240, -240, 480, 120, "#dfeeee", 0) + fs("M-240 -120 C-160 -136 -80 -112 0 -124 C80 -136 160 -112 240 -122 V-66 C160 -84 80 -44 0 -64 C-80 -84 -160 -44 -240 -62 Z", "#eaa58b", 4) + fs("M-240 -62 C-160 -44 -80 -84 0 -64 C80 -44 160 -84 240 -66 V150 H-240 Z", "#fbd3c0", 4) + R(-240, 150, 480, 100, "#f5d77f", 4);
    [-6, 54, 114].forEach(function (y, r) { w += chain(wavy(-230, 230, y, 13, 36, t * 1.6 + r), 13, 12); for (j = 0; j < 6; j++) w += dropS(-190 + j * 76 + r * 14, y + 26 + 4 * Math.sin(t * 5 + j), 0.55, WAT); });
    s += win(k1, w); }
  if (k2 > 0) s += win(k2, bgC("#e8c9ae") + kneeB(t) + [0, 1, 2, 3].map(function (j) { return dropS(-66 + j * 44, 28 + 5 * Math.sin(t * 6 + j), 0.42, WAT); }).join(""));
  var k3 = clamp((u - e - 0.38) / 0.25);
  if (k3 > 0) for (j = 0; j < 8; j++) { var an = j / 8 * 6.283 + t * 0.5; s += op(k3, dropS(SX + 250 * Math.cos(an) * (1.25 - 0.25 * k3), SY + 215 * Math.sin(an) * (1.25 - 0.25 * k3), 0.85, GEL)); }
  return s + tag("الجلد", 320, 880, k1 * 1.2, OKG, 48) + tag("المفاصل", 320, 880, k2 * 1.2, OKG, 48) + tag("العينين", 320, 880, k3 * 1.2, OKG, 48);
});
shot(5, camMove([320, 500, 1.0], [320, 540, 1.08]), function (u, d, t) {
  var s = paper() + bgC("#e6f0f3"), P = wavy(40, 600, 400, 40, 62, t * 0.6), n = 13, i, sp = nk(u, 5, "الإسفنجة");
  for (i = 0; i < n; i++) { var q = along(P, (i + 0.5) / n), k = clamp(u * 1.4 - i * 0.12 + 0.3), side = i % 2 ? 1 : -1, sx = q[0] + (hash(i) - 0.5) * 220, sy = q[1] + side * 330, e = ease(k); s += dropS(lerp(sx, q[0], e), lerp(sy, q[1] + side * 48, e), 1.0 + 0.05 * Math.sin(t * 4 + i), WAT); }
  s += chain(P, 19, 17) + tag("بيمسك المية", 320, 220, nk(u, 5, "يمسك"), BLUE, 42);
  var sq = 6 * Math.sin(t * 3); s += pbub(320, 740, sp, shape("M-190 -70 C-200 -100 190 -104 190 -70 L196 " + f(70 + sq) + " C190 100 -190 100 -196 " + f(70 + sq) + " Z", "#f2c14e", true, 4) + Array.from({ length: 16 }, function (_, j) { return E(-160 + hash(j) * 320, -62 + hash(j + 30) * 124, 8 + 12 * hash(j + 7), 6 + 8 * hash(j + 7), j % 3 ? "#c78f22" : WAT, 2); }).join("") + [0, 1, 2].map(function (j) { var p = (t * 0.7 + j / 3) % 1; return op(1 - p, dropS(-110 + j * 110, -190 + p * 110, 0.8, WAT)); }).join(""));
  return s;
});
shot(6, camMove([320, 540, 1.05], [320, 530, 1.0]), function (u, d, t) {
  var b = nk(u, 6, "الجسم", 1.7), s = paper() + bgC("#f7d9bf"), i, c = clamp(b), day = Math.min(5, 1 + Math.floor(5 * c));
  s += tag("الطبيعي لوحده", 320, 190, nk(u, 6, "الطبيعي"), BLUE, 42);
  [330, 450, 570, 690].forEach(function (y, r) { for (i = 0; i < 6; i++) { var q = clamp(c * 2.4 - hash(r * 6 + i) * 1.5), P = [], m; if (q >= 1) continue; for (m = 0; m <= 4; m++) { var x = 60 + (i + m / 4 * (1 - 0.16 * clamp(c * 5))) * 88; P.push([x + (hash(i + r) - 0.5) * 60 * q, y + 24 * Math.sin(x / 44 + r * 2 + t * 1.2) + 70 * q]); } s += op(1 - q, chain(P, 4, 13)); } });
  if (b > -0.4) for (i = 0; i < 4; i++) s += enz(lerp(-90 + (i % 2) * 820, 150 + i * 115, ease(b + 0.4)) + 26 * Math.sin(t * 2 + i), 390 + i * 100 + 14 * Math.cos(t * 3 + i), 1.35, t + i, i % 2 ? 180 : 0);
  return s + cal(320, 880, 1.25, ar(day), nk(u, 6, "الجسم"), "يوم");
});
shot(7, camMove([320, 500, 1.0], [320, 520, 1.1]), function (u, d, t) {
  var x = clamp(nk(u, 7, "بتربط", 1.4)), g = clamp(nk(u, 7, "فيتحول", 0.6)), s = paper() + bgC("#e9ede6"), sm;
  s += R(36, 150, 190, 130, "#b98a5a", 3.2, 4) + shape("M36 150 V96 L98 150 V96 L160 150 V96 L226 150 Z", "#a07a54", true, 3.2) + R(178, 60, 28, 72, "#8a5a36", 3, 3) + R(60, 190, 40, 40, "#bfe3f2", 2.6, 3) + R(120, 190, 40, 40, "#bfe3f2", 2.6, 3);
  for (var i = 0; i < 3; i++) { sm = (t * 0.4 + i / 3) % 1; s += op(1 - sm, circle(192 + sm * 40, 50 - sm * 60, 12 + 18 * sm, "#e8e4d8", false, 2)); }
  s += net(320, 560, 1.18, t, { x: x, gel: g, puff: 0 }) + lb(236, 560, 330, 230, "وصلات بتربط", ORANGE, nk(u, 7, "بتربط", 0.6), 40);
  return s + tag("جل متماسك", 320, 880, nk(u, 7, "لجل"), BLUE, 48);
});
// قطاع الشفة المشترك (8 لـ 12، 15)
function needle(v, k, inj) { var h = HP3(v), a = lerp(190, 0, k), tx = lerp(h[0], GC(v)[0], k), ty = lerp(h[1], GC(v)[1], k); return syG(tx + a * 0.95, ty - a * 1.1, 1.0, 41, inj, { glove: 1 }); }
shot(8, camMove([440, 480, 1.0], [460, 490, 1.2]), function (u, d, t) {
  var k = ease(nk(u, 8, "بيدخّل", 0.8)), g = clamp(nk(u, 8, "بإبرة", 1.2)), s = lipSec(t, { v: 0.05 * g, g: 0.75 * g }) + needle(0.05 * g, k, 0.5 * g);
  s += lb(330, 520, 296, 700, "السنان", INK, nk(u, 8, "الدكتور", 0.5), 32) + lb(412, 440, 262, 300, "العضلة", "#9c4438", nk(u, 8, "الدكتور", 0.5), 32);
  return s + tag("تحت السطح", 575, 820, nk(u, 8, "تحت"), BLUE, 36);
});
shot(9, camMove([460, 500, 1.2], [470, 510, 1.4]), function (u, d, t) {
  var g = clamp(nk(u, 9, "بياخد", 1.1)), p = ease(nk(u, 9, "ويزقها", 0.7)), v = 0.1 + 0.4 * p, s = lipSec(t, { v: v, g: 0.75 + 0.35 * g, both: g }), c = GC(v), w = 6 * Math.sin(t * 6);
  [[-0.2, -62], [0.1, -20], [0.2, 22]].forEach(function (q, i) { var a = q[1] * Math.PI / 180, r = 76 + w + 12 * v; if (p > 0) s += op(p * 1.4, arrow(c[0] + Math.cos(a) * r, c[1] + Math.sin(a) * r, c[0] + Math.cos(a) * (r + 62), c[1] + Math.sin(a) * (r + 62), ORANGE, 8)); });
  return s + tag("بيزق لبره", 585, 790, nk(u, 9, "ويزقها"), ORANGE, 30) + lb(c[0], c[1], 350, 330, "الجل", GELD, nk(u, 9, "الجل", 0.4), 34);
});
shot(10, camMove([470, 510, 1.35], [480, 520, 1.12]), function (u, d, t) {
  var w = clamp(nk(u, 10, "يشد", 0.6)), p = ease(nk(u, 10, "فالشفة", 1.0)), v = 0.5 + 0.3 * p, s = lipSec(t, { v: v, g: 1.1, both: 1, wat: w }), c = GC(v);
  s += magnL(345, 800, 135, bgC("#eaf5f6") + net(0, 0, 0.6, t, { gel: 1, wat: w }), nk(u, 10, "المية", 0.6), c[0], c[1]);
  return s + tag("بتتملي", 625, 720, nk(u, 10, "تتملي"), BLUE, 38) + tag("مية", 560, 850, nk(u, 10, "المية"), WAT, 36);
});
shot(11, camMove([470, 490, 1.15], [500, 470, 1.35]), function (u, d, t) {
  var v = 0.8, h = HP3(v), k = nk(u, 11, "شكة"), s = lipSec(t, { v: v, g: 1.1, both: 1, hole: k > 0 ? 1 : 0, red: 0.5 * clamp(k), ves: 0.3 * clamp(k) });
  s += lb(h[0], h[1], 610, 300, "مكان الشكة", "#b8362c", k, 36);
  s += pbub(610, 700, nk(u, 11, "جرح"), G(0, 0, 1, R(-104, -34, 208, 68, "#eab48a", 3.4, 34) + R(-38, -34, 76, 68, "#f6dcc0", 2.6, 4) + [[-74, -10], [-74, 12], [74, -10], [74, 12], [-16, -10], [16, -10], [-16, 12], [16, 12]].map(function (q) { return circle(q[0], q[1], 3.6, "#b97a58", false, 0); }).join(""), -14)) + tag("جرح صغير", 610, 795, nk(u, 11, "جرح"), ORANGE, 34);
  return s;
});
shot(12, camMove([490, 500, 1.25], [480, 530, 1.05]), function (u, d, t) {
  var k = clamp(nk(u, 12, "سوايل", 0.8)), p = ease(nk(u, 12, "والشفة", 0.8)), v = 0.8 + 0.5 * p, s = lipSec(t, { v: v, g: 1.0, both: 1, red: 0.5 + 0.5 * k, ves: 0.3 + 0.7 * k, fl: k });
  s += lb(446, 540, 300, 380, "دم زيادة", "#b8362c", nk(u, 12, "ودم"), 38) + lb(500, 640, 300, 760, "سوايل", "#b98a1c", nk(u, 12, "سوايل"), 38);
  return s + tag("ورم", 620, 830, nk(u, 12, "تورم"), ORANGE, 46);
});
shot(13, camMove([320, 540, 1.1], [320, 520, 1.0]), function (u, d, t) {
  var k = nk(u, 13, "أول"), s = face(t, { p: 1.35, red: 1, c: 6, gx: 0.12 * Math.sin(t * 2), gy: 0.35, brow: 0.8, open: 5 });
  return s + cal(125, 260, 1.15, ar(u < cue(13, "يومين") ? 1 : 2), k, "يوم") + tag("مش الشكل النهائي", 320, 905, nk(u, 13, "النهائي"), ORANGE, 44) + crossMark(520, 260, 1.5, nk(u, 13, "مش"));
});
shot(14, camMove([320, 540, 1.0], [320, 530, 1.05]), function (u, d, t) {
  var k = ease(u / (cue(14, "أسبوعين") + 0.2)), dn = Math.max(2, Math.round(lerp(2, 14, k))), s = face(t, { p: lerp(1.35, 0.75, k), red: 1 - k, c: lerp(6, -20, k), gy: 0.15 });
  s += cal(125, 260, 1.15, ar(dn), 1, "يوم") + tag("الورم بيهدى", 320, 905, nk(u, 14, "الورم") - 4 * clamp(nk(u, 14, "والنتيجة") * 2) * 2, BLUE, 42) + tag("بعد أسبوعين", 320, 905, nk(u, 14, "أسبوعين"), OKG, 46) + check(520, 260, nk(u, 14, "أسبوعين"));
  return s;
});
shot(15, camMove([440, 540, 1.0], [430, 560, 1.06]), function (u, d, t) {
  var c = clamp(nk(u, 15, "يقطّع", 2.6)) * 0.72, v = 0.55, s = lipSec(t, { v: v, g: 1.05 - 0.25 * c, both: 1 }), q = GC(v), i, inn = bgC("#fbe6d6") + net(0, 0, 0.95, t, { gel: 1 - 0.5 * c, cut: c });
  [[-150, -110, 20], [140, -40, 175], [-120, 110, -10], [90, 140, 200]].forEach(function (e, i) { var k = ease(nk(u, 15, "إنزيم", 0.6) - i * 0.2); inn += k > 0 ? enz(lerp(e[0] * 2, e[0] * (1 - 0.35 * c), k) + 14 * Math.sin(t * 2.4 + i), lerp(e[1] * 2, e[1] * (1 - 0.2 * c), k), 1.15, t + i * 0.4, e[2]) : ""; });
  s += magnL(382, 760, 225, inn, 1 + u, q[0], q[1]);
  return s + tag("إنزيم", 610, 930, nk(u, 15, "إنزيم"), OKG, 42) + tag("حتة حتة", 270, 500, nk(u, 15, "حتة"), ORANGE, 36);
});
shot(16, camMove([320, 530, 1.0], [320, 520, 1.06]), function (u, d, t) {
  var x = nk(u, 16, "الأشعة", 0.4), k = ease(u / 1.7), s;
  if (x < 0) return face(t, { p: lerp(0.75, 0.38, k), c: -16, gx: 0.1 * Math.sin(t) }) + cal(125, 260, 1.15, ar(Math.max(1, Math.round(lerp(1, 9, k)))), 1, "شهر") + tag("بيخف واحدة واحدة", 320, 905, nk(u, 16, "بيخف"), BLUE, 40);
  // أشعة الرنين: الوش من قدام بدرجات رمادي، والبقايا بتنور في الخدود
  var sc = lerp(170, 850, (t * 0.35) % 1), g = nk(u, 16, "بقايا"); s = bgC("#10141c") + R(40, 130, 560, 760, "#1a212c", 4, 20);
  s += G(320, 460, 1.18, shape("M0 -262 C-150 -262 -186 -150 -180 -30 C-176 90 -140 190 -84 244 C-40 284 40 284 84 244 C140 190 176 90 180 -30 C186 -150 150 -262 0 -262 Z", "#6d7884", false, 6) + shape("M0 -238 C-130 -238 -162 -150 -156 -60 C-150 -20 150 -20 156 -60 C162 -150 130 -238 0 -238 Z", "#a9b4be", false, 4) + P_("M0 -236 V-40 M-120 -170 q30 24 60 -4 q24 30 50 0 M-130 -110 q34 26 64 0 q26 26 56 0 M120 -170 q-30 24 -60 -4 q-24 30 -50 0 M130 -110 q-34 26 -64 0 q-26 26 -56 0", "#5d6873", 5) + [-1, 1].map(function (m) { return circle(m * 72, 4, 38, "#d5dde3", false, 5) + circle(m * 72, 4, 14, "#5d6873", false, 0) + E(m * 86, 92, 40, 30, "#3a434e", 4); }).join("") + shape("M0 20 L-24 104 H24 Z", "#3a434e", false, 4) + P_("M-60 168 C-30 158 30 158 60 168 M-56 182 C-30 198 30 198 56 182", "#d5dde3", 10));
  s += clipR16(sc, t); [[-1, 0], [1, 1]].forEach(function (q) { [[128, 78, 25], [102, 128, 17], [140, 30, 13]].forEach(function (p, i) { var kk = pop(g - i * 0.4 - q[1] * 0.2); if (kk > 0) s += G(320 + q[0] * p[0] * 1.18, 460 + p[1] * 1.18, kk, '<circle r="' + p[2] * 2.3 + '" fill="#7fe3ef" opacity="' + f(0.25 + 0.12 * Math.sin(t * 5 + i)) + '"/>' + E(0, 0, p[2] * 1.25, p[2], "#9defF6", 3)); }); });
  return s + tag("بقايا فيلر", 320, 835, g, GELD, 42) + tag("بعد سنين!", 320, 950, nk(u, 16, "سنين"), ORANGE, 48);
});
function clipR16(y, t) { return '<rect x="44" y="' + f(y - 40) + '" width="552" height="40" fill="#7fe3ef" opacity=".12"/>' + line(44, y, 596, y, "#7fe3ef", 5); }
shot(17, camMove([320, 530, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var a = clamp(nk(u, 17, "يدخل", 0.7)), b = clamp(nk(u, 17, "يضغط", 0.5)), s = tissue();
  s += ves(360, t, { plug: a, stop: ease(a) }) + ves(800, t + 3, { sq: ease(b), stop: 0 });
  s += tag("جوه الشريان", 320, 220, nk(u, 17, "يدخل"), ORANGE, 40) + tag("بيضغط عليه", 320, 960, nk(u, 17, "يضغط"), ORANGE, 40);
  return s + pbub(90, 200, nk(u, 17, "الخطر"), warnSign(0, 0, 1.3, t)) + tag("شريان", 545, 480, 1 + u, "#b8362c", 34);
});
shot(18, camMove([320, 540, 1.0], [320, 520, 1.08]), function (u, d, t) {
  var k = clamp(nk(u, 18, "مش", 0.9)), m = clamp(nk(u, 18, "والجلد", 1.2)), s = paper() + bgC("#f4cdb0"), pc = mix(mix(LIPC, "#efdcd6", k), "#6d5a78", m);
  // الناحية اليمين من الشفة: الدم مش واصل
  var patch = '<linearGradient id="pg18"><stop offset="0" stop-color="' + pc + '" stop-opacity="0"/><stop offset=".25" stop-color="' + pc + '"/></linearGradient><rect x="10" y="-200" width="260" height="420" fill="url(#pg18)" opacity="' + f(k * 0.95) + '"/>';
  s += op(k, E(500, 545, 170, 190, mix("#f3e3da", "#9a86a0", m), 0, ' opacity=".55"'));
  s += lipsF(320, 540, 1.2, { p: 0.8, sw: 5, patch: patch });
  [[[-20, 330], [90, 370], [190, 430], [320, 450], [430, 420], [540, 400], [660, 350]], [[-20, 760], [90, 730], [200, 690], [320, 690], [440, 700], [550, 730], [660, 760]]].forEach(function (P, r) {
    var L = P.slice(0, 4), Rr = P.slice(3), c2 = mix("#c4372c", "#a99aa6", k); s += P_(smooth(Rr), INK, 27) + P_(smooth(Rr), c2, 20) + P_(smooth(L), INK, 27) + P_(smooth(L), "#c4372c", 20) + flow(P, t, 16, "#f6a99c", 0.22, 6, lerp(1, 0.44, k));
    s += [0.6, 0.78].map(function (q) { var a = along(P, q); return P_("M" + f(a[0]) + " " + f(a[1]) + " q16 " + (r ? -40 : 40) + " -6 " + (r ? -76 : 76), c2, 9); }).join("") + [0.12, 0.28].map(function (q) { var a = along(P, q); return P_("M" + f(a[0]) + " " + f(a[1]) + " q-10 " + (r ? -40 : 40) + " 14 " + (r ? -76 : 76), "#c4372c", 9); }).join("");
    s += gelB(320, r ? 690 : 450, 34, t); });
  return s + tag("الدم مش واصل", 320, 240, nk(u, 18, "مش"), ORANGE, 44) + tag("الجلد في خطر", 320, 900, nk(u, 18, "ممكن"), "#6d5a78", 44);
});
shot(19, camMove([320, 530, 1.0], [320, 540, 1.04]), function (u, d, t) {
  var a = nk(u, 19, "بوجع"), w = clamp(nk(u, 19, "ابيض", 0.4)), b = clamp(nk(u, 19, "ازرق", 0.4)), e = nk(u, 19, "طوارئ"), ph = nk(u, 19, "وكلمي", 0.5), pc = mix("#f4ebe6", "#6f78b0", b);
  var s = bathBg(t) + wF(320, 420, 1.0, t, { p: 0.8, c: 22, brow: 1, gy: 0.2, lid: 0.12, red: 0.4 * clamp(a), patch: w > 0 ? '<rect x="20" y="-200" width="260" height="420" fill="' + pc + '" opacity="' + f(0.92 * w) + '"/>' : "", ex: op(w, E(56, 162, 38, 32, pc, 0, ' opacity=".55"')) });
  if (a > 0) [[196, 556, -20, 1], [178, 640, -62, 0.8], [236, 506, 12, 0.7]].forEach(function (q, i) { s += G(q[0], q[1], pop(a) * q[3] * (1 + 0.14 * Math.sin(t * 11 + i)), shape("M10 -44 L-22 6 L0 6 L-12 44 L24 -10 L2 -10 Z", "#e0352a", false, 4), q[2]); });
  s += tag("وجع شديد", 130, 800, a, "#b8362c", 30) + tag("ابيضّ", 330, 800, nk(u, 19, "ابيض"), INK, 32, "#ffffff") + tag("ازرقّ", 510, 800, nk(u, 19, "ازرق"), "#4a55a0", 32, "#dde1f4");
  if (e > 0) s += pbub(320, 920, e, R(-190, -54, 380, 108, Math.sin(t * 10) > 0 ? "#d8382c" : "#b8281e", 4, 18) + T("طوارئ!", 0, 24, 66, "#fff", 900));
  if (ph > 0) { var pk = ease(ph); s += G(lerp(760, 560, pk), 560, 1, hand(0, 60, 1.35, -14) + phone(0, 0, 1.5, t, 1, 8 + 4 * Math.sin(t * 22)) + T("☎", 0, 10, 34, "#2fa84f", 900)); }
  return s;
});
shot(20, camMove([320, 530, 1.0], [320, 530, 1.05]), function (u, d, t) {
  var c = nk(u, 20, "عشان", 0.35), m = clamp(nk(u, 20, "بيدوّب", 1.0)), s;
  if (c < 0) { s = bgC("#dfeae6") + G(0, 0, 1, docF(320, 330, 0.72, t, { gy: 0.4, mouth: "flat" })) + clipR20(ves(790, t, { plug: 1 - m, stop: 1 - ease(m) })); s += syG(345, 760, 0.95, 38, 0.3 + 0.5 * m, { liq: "#a9c77a", col: OKG }); if (m > 0) for (var i = 0; i < 5; i++) s += op(1 - clamp(m * 2 - 1.2), enz(300 + i * 30 + 10 * Math.sin(t * 5 + i), 770 + 20 * Math.sin(i * 2 + t * 3), 0.6, t + i, i * 70)); return s + tag("إنزيم بيدوّب الفيلر", 320, 930, nk(u, 20, "إنزيم"), OKG, 38); }
  s = paper() + bgC("#efe6d6"); var o = nk(u, 20, "الكوافير"), h = nk(u, 20, "البيت");
  s += pbub(320, 370, nk(u, 20, "العيادة") + 0.5, card(-230, -220, 460, 420, "#e3efe9") + clipD("M-226 -216 H226 V196 H-226 Z", docF(-20, -50, 0.5, t, { mouth: "smile" })) + G(150, -140, 1, R(-44, -44, 88, 88, "#fff", 3, 12) + P_("M0 -26 V26 M-26 0 H26", "#d8382c", 17))) + tag("العيادة", 320, 596, nk(u, 20, "العيادة") + 0.3, OKG, 44) + check(530, 180, nk(u, 20, "العيادة"));
  s += pbub(165, 770, o, card(-125, -100, 250, 200) + G(0, 4, 1, line(-50, 60, 34, -56, STEEL, 13) + line(50, 60, -34, -56, STEEL, 13) + P_("M-50 60 a22 22 0 1 0 -4 4 M50 60 a22 22 0 1 1 4 4", INK, 9) + circle(0, 2, 7, INK, false, 0))) + tag("الكوافير", 165, 915, o, ORANGE, 34) + crossMark(262, 690, 1.3, o - 0.4);
  s += pbub(475, 770, h, card(-125, -100, 250, 200) + shape("M-70 60 V-14 L0 -70 L70 -14 V60 Z", "#e39a3b", true, 4) + shape("M-90 -4 L0 -78 L90 -4 L76 8 L0 -54 L-76 8 Z", "#a8502e", false, 3.4) + R(-18, 12, 36, 48, "#8a5a36", 3, 2)) + tag("البيت", 475, 915, h, ORANGE, 34) + crossMark(572, 690, 1.3, h);
  return s;
});
function clipR20(inner) { return '<rect x="-600" y="660" width="1840" height="900" fill="#f7d3b4"/>' + line(-600, 660, 1240, 660, INK, 4) + inner; }
shot(21, camMove([320, 540, 1.0], [320, 500, 1.1]), function (u, d, t) {
  var k = nk(u, 21, "عين", 0.4), y = nk(u, 21, "سنة"), s = paper() + bgC("#dfe7cf") + R(-600, 760, 1840, 700, "#a9bd72", 0) + line(-600, 760, 1240, 760, INK, 3);
  for (var i = 0; i < 14; i++) s += P_("M" + (i * 50 - 10) + " " + f(850 + hash(i) * 150) + " q-4 -18 -12 -26 m12 26 q2 -22 10 -30", "#6f8a3c", 4);
  s += shape("M120 1200 C110 900 170 720 320 720 C470 720 530 900 520 1200 Z", "#fbf7ec", true, 3.6) + shape("M400 740 C500 760 530 900 522 1200 L420 1200 C400 1000 370 860 400 740 Z", "#4a3428", true, 3) + cow(320, 580, 1.25, t);
  s += pbub(320, 200, y, card(-130, -62, 260, 124, "#e2cfa6") + T("١٩٣٤", 0, 28, 76, INK, 900));
  if (k > 0) s += magnL(430, 800, 160, bgC("#fbf8f0") + circle(0, 0, 128, "#dbeef2", false, 5) + circle(-86, 0, 46, "#4a2c1a", false, 4) + E(-96, 0, 16, 26, "#120d0a", 0) + chain(wavy(-30, 116, -44, 10, 20, t), 7, 8.5) + chain(wavy(-26, 122, 4, 10, 20, t + 2), 7, 8.5) + chain(wavy(-30, 112, 50, 10, 20, t + 4), 7, 8.5), k, 415, 515);
  return s;
});
shot(22, camMove([320, 560, 1.0], [330, 480, 1.12]), function (u, d, t) {
  var k = nk(u, 22, "عُرف"), e = nk(u, 22, "يستخرجوها", 0.6), s = paper() + bgC("#f6e6c6") + circle(560, 200, 56, "#f2c14e", false, 3.4) + R(-600, 880, 1840, 700, "#c9a765", 0) + line(-600, 880, 1240, 880, INK, 3);
  for (var i = 0; i < 4; i++) s += R(-40 + i * 200, 760, 26, 170, WOOD, 3, 4); s += R(-100, 790, 900, 22, WOOD, 3, 4) + R(-100, 846, 900, 22, WOOD, 3, 4);
  s += rooster(350, 740, 1.08, t, clamp(k));
  if (e > 0) s += magnL(210, 300, 125, bgC("#f3b0a2") + [-60, 0, 60].map(function (y, i) { return chain(wavy(-120, 120, y, 13, 24, t + i * 2), 10, 10); }).join(""), e, 440, 405);
  return s + tag("عُرف الديك!", 330, 885, k, ORANGE, 50);
});
shot(23, camMove([320, 540, 1.0], [320, 530, 1.05]), function (u, d, t) {
  var lk = cue(23, "لايك") - 0.15, tap = cue(23, "وتابعنا") + 0.15, pr = u > tap, s = paper() + pageCard(t, pr, pop((u - 0.05) / 0.35)), hp = ease((u - tap + 0.6) / 0.5) - ease((u - tap - 0.3) / 0.6), hx = lerp(620, 470, hp), hy = lerp(900, 670, hp) + (Math.abs(u - tap) < 0.1 ? 8 : 0);
  if (hp > 0.01) s += hand(hx, hy, 1.1, -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap) / 0.3), 6, 170);
  s += likeIcon(130, 890, (u - lk) / 0.3, t);
  for (var i = 0; i < 3; i++) { var q = wrap(t * 0.7 + i / 3, 0, 1); s += op(ease((u - lk) / 0.3) * (1 - q), heart(130 + (i - 1) * 40, 830 - q * 120, 0.5, "#e0424b")); }
  return s;
});
