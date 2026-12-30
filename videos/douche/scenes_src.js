// الدش المهبلي بينضف ولا بيأذي: مشهد لكل سطر (0 لـ24). العالم 640×1045، والكاميرا [x, y, zoom] ونصها (320, 522).
function C0(z) { return camMove([320, 522, 1.0], [320, 522, z || 1.05]); }
function E0(k) { return ease(clamp(k)); }
function drF(x, y, s, t, o, k) { o.hair = ["#26211f", "#5a5350", "#26211f"]; o.top = ["#f4f3ec", "#c9d3d3"]; o.ex = '<g fill="#fff" fill-opacity=".18" stroke="#26211f" stroke-width="5"><circle cx="-70" cy="2" r="50"/><circle cx="70" cy="2" r="50"/><path d="M-20 -4 Q0 -14 20 -4"/></g>' + P_("M-70 350 C-80 500 -40 540 0 560 M70 350 C80 500 40 540 0 560 V640", "#3f5a70", 9) + circle(0, 660, 24, "#c9d3d8", false, 3.4); return BM(x, y, s, t, o, k); }
// 0: ماسكة الغسول ومحتارة
shot(0, C0(1.08), function (u, d, t) {
  var X = 300, Y = 430, S = 0.62, w = 8 * Math.sin(t * 2.2), h = [330, 520 + w], s = bathBg(t);
  s += GB(X, Y, S, lwk(bodyF(t, { gx: 0.8, gy: 0.2, worry: 0.6, r: [[410, 800], h] }), 1.6));
  var bx = X + (h[0] - 24) * S, by = Y + (h[1] - 76) * S; s += dou(bx, by - 20, 0.95, 5 + 2 * Math.sin(t * 2));
  for (var i = 0; i < 4; i++) s += R(bx - 52 + i * 2, by - 12 + i * 21, 62, 20, "#f4c8a8", 2.6, 10).replace(/stroke="[^"]*"/, 'stroke="#8a5136"');
  s += pbub(142, 255, nk(u, 0, "بينضّفك"), check(0, 0, 1)) + pill("بينضّفك؟", 142, 345, nk(u, 0, "بينضّفك"), OKM, 32);
  return s + pbub(505, 262, nk(u, 0, "بيأذيكي"), crossMark(0, 0, 1.5, 1)) + pill("بيأذيكي؟", 498, 345, nk(u, 0, "بيأذيكي"), HOTM, 32);
});
// 1: الغسول المعطر على منصة «قمة النضافة»
shot(1, C0(1.07), function (u, d, t) {
  var k = E0(u / 0.6), q = nk(u, 1, "قمة"), s = bg2("#f6dbe4", "#e3b7c6", 900), i;
  for (i = 0; i < 16; i++) { var a = i / 16 * 6.283 + t * 0.15; s += '<path d="M320 470 L' + f(320 + 900 * Math.cos(a)) + ' ' + f(470 + 900 * Math.sin(a)) + ' L' + f(320 + 900 * Math.cos(a + 0.2)) + ' ' + f(470 + 900 * Math.sin(a + 0.2)) + ' Z" fill="#fff" opacity=".35"/>'; }
  s += R(40, 800, 180, 160, "#d9a9bb", 4, 6) + R(420, 830, 180, 130, "#d9a9bb", 4, 6) + R(210, 700, 220, 260, "#e9c15a", 4, 6) + T("١", 320, 850, 110, INK, 900) + T("٢", 130, 905, 64, INK, 900) + T("٣", 510, 920, 64, INK, 900);
  s += dou(130, 726, 0.66, 3 * Math.sin(t * 3), { c: "#b9a2dc", c2: "#8568b4" }) + dou(510, 756, 0.66, -3 * Math.sin(t * 3), { c: "#8fc9dc", c2: "#4f93ab" }) + dou(320, lerp(300, 538, k), 1.45, 2 * Math.sin(t * 2.4));
  s += pbub(320, 235, q, fs("M-62 30 L-72 -34 L-32 -4 L0 -50 L32 -4 L72 -34 L62 30 Z", "#f2c14e", 4) + dot(0, 12, 8, HOTM) + dot(-34, 14, 6, BLUE) + dot(34, 14, 6, BLUE));
  for (i = 0; i < 9; i++) { var p = wrap(t * 0.25 + i / 9, 0, 1); s += op(nk(u, 1, "المعطّر") * Math.sin(p * 3.14), flw(320 + (i - 4) * 62 + 20 * Math.sin(t + i), 640 - 380 * p, 0.8 + 0.4 * hash(i), i % 2 ? "#f7a8c4" : "#fff")); }
  return s + sparkle(320, 520, t, q, 7, 210) + pill("قمة النضافة؟", 320, 955, q, "#c95f86", 44);
});
// 2: للنضافة، بس بتجيب ريحة وحرقان
shot(2, C0(1.08), function (u, d, t) {
  var r = E0(nk(u, 2, "ريحة", 0.5)), h = nk(u, 2, "وحرقان"), s = bathBg(t);
  s += BM(205, 560, 0.86, t, { worry: 0.5 + 0.5 * r, gx: 0.9, gy: 0.2 }, 1.1) + dou(490, 640, 1.25, 3 * Math.sin(t * (4 + 6 * r))) + smk(490, 440, t, r, 1.15);
  if (h > 0) for (var i = 0; i < 3; i++) s += pbub(410 + i * 80, 815, h - i * 0.2, fire(0, 0, 1.05, t + i));
  return s + qMark(490, 300, r > 0.2 ? 0 : (u - 0.2) / 0.35, t, 1.1) + pill("ريحة", 490, 250, nk(u, 2, "ريحة"), "#6f8a2c", 40) + pill("حرقان", 490, 930, h, HOTM, 42);
});
// 3–4: دخول للقطاع، والبكتيريا النافعة
shot(3, C0(1.03), function (u, d, t) {
  var a = cue(3, "عايشة") - 0.2, c = camK(u, [[a, 320, 600, 0.95], [a + 0.9, 320, CY, 2.3]]), s = camG(c, 320, 560, bgC("#efe2c8") + orgS(t, { body: 1, in: goods(t, 22, (u - a - 0.5) / 1.0) }));
  s += u < a + 0.5 ? lab(320, 740, 505, 800, "المهبل", BLUE, nk(u, 3, "المهبل") * (1 - E0((u - a) / 0.4)), 46) : "";
  return s + pill("بكتيريا نافعة", 320, 270, nk(u, 3, "نافعة"), OKM, 44) + pill("Lactobacillus", 320, 930, nk(u, 3, "Lactobacillus"), GRND, 46);
});
shot(4, C0(1.08), function (u, d, t) {
  var k = nk(u, 4, "بتطلّع", 0.5), s = bgC(LUM) + '<rect x="-600" y="-600" width="1840" height="2300" fill="' + ACID + '" opacity="' + f(0.3 * E0((u - cue(4, "حمض")) / 1.2)) + '"/>', i;
  s += fs("M-60 -80 V1200 H70 C96 1130 40 1080 66 1010 C100 940 40 880 66 800 C96 720 40 660 66 590 C96 510 40 450 66 380 C96 300 40 240 66 170 V-80 Z", "#ea9da0", 5, "#a84a4c") + flip(320, fs("M-60 -80 V1200 H70 C96 1130 40 1080 66 1010 C100 940 40 880 66 800 C96 720 40 660 66 590 C96 510 40 450 66 380 C96 300 40 240 66 170 V-80 Z", "#ea9da0", 5, "#a84a4c"));
  [[215, 340, -18, 2.1], [430, 480, 24, 2.3], [220, 640, 12, 2.4], [430, 800, -20, 2.1]].forEach(function (g, j) {
    var x = g[0] + 7 * Math.sin(t * 1.5 + j), y = g[1] + 7 * Math.cos(t * 1.8 + j);
    for (i = 0; i < 5; i++) { var q = wrap(t * 0.5 + i / 5 + j * 0.13, 0, 1), an = i * 1.26 + j; s += op(E0(k) * Math.sin(q * 3.14), dropS(x + Math.cos(an) * (50 + 95 * q), y + Math.sin(an) * (30 + 90 * q), 0.75, ACID)); }
    s += rg(x, y, g[3], g[2] + 5 * Math.sin(t * 2 + j));
  });
  return s + pill("حمض اللاكتيك", 320, 950, nk(u, 4, "اللاكتيك"), "#b98a1c", 48);
});
// 5: مقياس الحموضة وعصير الطماطم
shot(5, C0(1.05), function (u, d, t) {
  var v = lerp(7, 4, E0((u - cue(5, "بيخلّي")) / 0.9)), j = nk(u, 5, "عصير"), dy = 190 * (1 - E0((u - cue(5, "تقريبًا") + 0.35) / 0.5)), s = paper() + phBar(320, 400 + dy, v, t);
  s += pill("حامضي", 320, 560 + dy, nk(u, 5, "حامضي"), "#d98a1c", 46);
  s += pbub(390, 800, j, juice(0, 0, 1.25, t)) + pbub(210, 860, j - 0.3, tomato(0, 0, 1.25)) + pbub(110, 730, nk(u, 5, "تقريبًا"), T("≈", 0, 34, 110, INK, 900));
  for (var i = 0; i < 6; i++) { var q = wrap(t * 0.6 + i / 6, 0, 1); s += op(Math.sin(q * 3.14), dropS((i % 2 ? 530 : 120) + (i - 2.5) * 9, 235 + (110 + dy) * q, 0.6, ACID)); } return s + rg(120, 215 + 5 * Math.sin(t * 3), 1.5, -10) + rg(530, 220 + 5 * Math.cos(t * 3), 1.5, 10);
});
// 6: الضارة بترتد
shot(6, C0(1.05), function (u, d, t) {
  var g = goods(t, 22, 9), i, a = E0((u - 0.2) / 0.5);
  for (i = 0; i < 6; i++) { var q = wrap(u * 0.55 + i / 6, 0, 1), up = q < 0.5 ? q * 2 : 2 - 2 * q, x = 320 + (i - 2.5) * 13 + (q > 0.5 ? (i - 2.5) * 10 * (q - 0.5) : 0), y = 1000 - 150 * Math.sin(up * 1.57); g += op(a, bd(x, y, 0.42, t + i, { sad: q > 0.45 })) + (Math.abs(q - 0.5) < 0.07 ? op(a, star(x, y - 18, 13, "#fff3b0")) : ""); }
  var s = zoomO(t, { acid: 0.75 + 0.15 * Math.sin(t * 3), in: g });
  return s + pbub(100, 300, nk(u, 6, "بيصعّب"), shieldS(0, 0, 0.95, 1, 0)) + pill("ممنوع الدخول", 390, 270, nk(u, 6, "بيصعّب"), GRND, 42) + pill("بكتيريا ضارة", 320, 962, nk(u, 6, "الضارة"), PUR, 42);
});
// 7: بينضف نفسه
shot(7, C0(1.03), function (u, d, t) {
  var a = cue(7, "بإفرازات") - 0.2, g = goods(t, 18, 9), k = E0((u - 0.4) / 0.6), i, n = E0((u - a) / 0.5);
  for (i = 0; i < 16; i++) { var q = wrap(t * 0.24 + i / 16, 0, 1), x = 320 + 26 * Math.sin(i * 2.4 + q * 5), y = 545 + 440 * q; g += op(k * Math.min(1, 6 * q), i % 2 ? dropS(x, y, 0.36, "#fdfaf0") : GB(x, y, 0.42 * (0.5 + 0.5 * n), '<g transform="rotate(' + f(t * 40 + i * 50) + ')">' + fs("M-20 -8 L2 -20 L22 -4 L13 17 L-13 16 Z", "#c98a72", 3) + dot(0, 0, 5, "#7d3f34") + '</g>')); }
  var s = zoomO(t, { acid: 0.35, in: g }, camK(u, [[0, 320, 690, 2.2], [d + 0.3, 320, 775, 2.3]]));
  for (i = 0; i < 2; i++) s += op(k, arrow(70 + i * 500, 480 + 14 * Math.sin(t * 4), 70 + i * 500, 700 + 14 * Math.sin(t * 4), OKM, 18, k));
  return s + pill("بينضّف نفسه", 320, 260, nk(u, 7, "بينضّف"), OKM, 46) + pill("خلايا قديمة نازلة", 320, 955, nk(u, 7, "الخلايا"), "#9a5a45", 38) + sparkle(320, 560, t, nk(u, 7, "بنفسه,".slice(0, 5)), 6, 230);
});
// 8: الطبيعي
shot(8, C0(1.05), function (u, d, t) {
  var ok = nk(u, 8, "غالبًا"), s = bgC("#dfeae2") + BM(320, 800, 0.62, t, { sm: 1, gy: -0.5 }, 1.2);
  s += bub(170, 390, 118, nk(u, 8, "الشفافة"), bigDrop(0, 6, 0.95, "#cfe6f0", t)) + bub(470, 390, 118, nk(u, 8, "البيضا"), bigDrop(0, 6, 0.95, "#fffdf6", t + 1), "#e9d3c6");
  s += pill("شفافة", 170, 545, nk(u, 8, "الشفافة"), BLUE, 36) + pill("بيضا", 470, 545, nk(u, 8, "البيضا"), "#a87a2a", 36);
  s += pbub(110, 720, nk(u, 8, "ريحة"), smk(0, 46, t, 1, 0.8) + noS(0, 0, 66, 1)) + pill("من غير ريحة", 122, 830, nk(u, 8, "ريحة"), "#6d5a48", 28);
  return s + pbub(530, 720, ok, G(0, 0, 1.3, check(0, 0, 1))) + pill("طبيعية", 530, 830, ok, OKM, 38);
});
// 9: التيار بيجرف النافعة
shot(9, C0(1.05), function (u, d, t) {
  var a = cue(9, "يدخل") - 0.1, e = E0((u - 0.2) / 0.8), j = E0((u - a) / 0.5), sw = clamp((u - cue(9, "بيجرف") + 0.1) / 1.3), n = 22, g = "", i, p;
  if (j > 0) { g += op(0.75, fp("M308 1010 C300 850 " + f(262 + 8 * Math.sin(t * 7)) + " " + f(lerp(1000, 640, j)) + " 320 " + f(lerp(1000, 545, j)) + " C" + f(378 + 8 * Math.sin(t * 6)) + " " + f(lerp(1000, 640, j)) + " 340 850 332 1010 Z", WTR)); for (i = 0; i < 18; i++) { var q = wrap(t * 1.1 + i / 18, 0, 1); g += op(j, circle(320 + (i % 5 - 2) * 13 * (0.4 + q), 980 - 400 * q * j, 3 + 4 * hash(i), "#e6f6fc", false, 1)); } }
  for (i = 0; i < n; i++) { p = gp(i, n, t); var k = E0(sw * 1.8 - (1 - i / n) * 0.7), sd = i % 2 ? 1 : -1; if (i % 7 === 3) k *= 0.15; g += rg(lerp(p[0], 320 + sd * 50, k), p[1] - 40 * Math.sin(k * 3.14) + 460 * k * k, 0.34, p[2] + 400 * k, { sad: sw > 0 }); }
  var s = zoomO(t, { acid: 0.6 * (1 - sw), in: g }) + dou(320, lerp(1420, 1195, e), 1.5, 2 * Math.sin(t * 8) * j);
  return s + pill("بيجرف النافعة", 320, 265, nk(u, 9, "بيجرف"), HOTM, 46);
});
// 10: الحموضة تقل والحراسة تضعف
shot(10, C0(1.05), function (u, d, t) {
  var k = E0((u - cue(10, "فالحموضة")) / 0.9), w = nk(u, 10, "والحراسة"), g = "", i;
  [3, 10, 17].forEach(function (j) { var p = gp(j, 22, t); g += rg(p[0], p[1], 0.36, p[2], { sad: 1, col: mix(GRN, "#b9b2a4", 0.6 * k) }); });
  var s = zoomO(t, { acid: 0.6 * (1 - k), in: g }) + card(24, 245, 592, 250) + G(320, 390, 1, phBar(0, 0, lerp(4, 6, k), t));
  return s + pbub(320, 745, w, shieldS(0, 0, 1.9 + 0.05 * Math.sin(t * 9), 0.3, E0(nk(u, 10, "تضعف") + 0.4))) + pill("الحراسة ضعفت", 320, 965, nk(u, 10, "تضعف"), HOTM, 44);
});
// 11: الضارة بتزيد
shot(11, C0(1.12), function (u, d, t) {
  var a = cue(11, "البكتيريا") - 0.2, n = 34, g = "", i, k = (u - a) / 1.7;
  for (i = 0; i < n; i++) { var y = 955 - (i + 0.5) / n * 380, h = hw(y) - 16, x = 320 + (hash(i + 3) * 2 - 1) * h, q = pop((k * 1.5 - i / n) * 1.3); if (q > 0) g += bd(x + 3 * Math.sin(t * 3 + i), y + 3 * Math.cos(t * 2.6 + i), (0.4 + 0.14 * hash(i)) * q, t + i); }
  [10, 17].forEach(function (j) { var p = gp(j, 22, t); g += rg(p[0], p[1], 0.32, p[2], { sad: 1, col: "#b3bd9c" }); });
  return zoomO(t, { red: 0.7 * E0(k), in: g }) + pill("بتزيد!", 320, 265, nk(u, 11, "وتزيد"), PUR, 54);
});
// 12: الأعراض
shot(12, C0(1.05), function (u, d, t) {
  var a = nk(u, 12, "ريحة"), b = nk(u, 12, "وإفرازات"), c = nk(u, 12, "حكة"), s = bgC("#ead9d2") + BM(320, 760, 0.8, t, { worry: 1, gx: 0.4 * Math.sin(t * 2), gy: -0.4 }, 1.1);
  s += bub(115, 340, 90, a, fishS(-4, 22, 0.85, t) + smk(0, -8, t, 1, 0.55)) + bub(320, 340, 90, b, bigDrop(0, 6, 0.85, "#c3c8b0", t)) + bub(525, 340, 90, c, itchS(-26, 0, 1, t) + fire(42, 8, 0.8, t), "#fbe0d6");
  return s + pill("ريحة", 120, 480, a, "#6f8a2c", 36) + pill("إفرازات", 320, 480, b, "#7d7a5c", 32) + pill("حكة وحرقان", 512, 480, c, HOTM, 27);
});
// 13: الدايرة
shot(13, C0(1.05), function (u, d, t) {
  var b = cue(13, "وتدخلي") - 0.1, k = E0((u - b) / 0.8), s = bgC("#e9e0ea"), i, CX = 320, CYY = 590, Rr = 225, m = nk(u, 13, "غسول");
  var P = function (a) { return [CX + Rr * Math.cos(a), CYY + Rr * 1.12 * Math.sin(a)]; };
  for (i = 0; i < 3; i++) { var a0 = -1.57 + i * 2.094 + 0.5, a1 = a0 + 1.1 * clamp(k * 3 - i), pts = [], j; for (j = 0; j <= 14; j++) pts.push(P(lerp(a0, a1, j / 14))); if (k * 3 > i) { s += P_(poly(pts), INK, 26) + P_(poly(pts), HOTM, 18); var e = P(a1), an = a1 * 57.3 + 90; s += G(e[0], e[1], 1, fs("M34 0 L-14 -32 L-14 32 Z", HOTM, 4), an); } }
  if (k >= 1) for (i = 0; i < 3; i++) { var q = P(t * 1.6 + i * 2.094); s += dot(q[0], q[1], 9, "#ffe08a"); }
  s += clipD("M200 440 H440 V760 H200 Z".replace(/M.*/, "M320 455 a135 135 0 1 0 0.1 0 Z"), bgC("#f8f2e4") + BM(320, 560, 0.5, t, { worry: 1, gx: 0.6 * Math.sin(t * 2.2) }, 1.5)) + P_("M320 455 a135 135 0 1 0 0.1 0 Z", INK, 5);
  var n0 = P(-1.57), n1 = P(-1.57 + 2.094), n2 = P(-1.57 + 4.189);
  s += bub(n0[0], n0[1], 84, m, dou(0, 18, 0.56, 4 * Math.sin(t * 4))) + bub(n1[0], n1[1], 84, (u - b - 0.2) / 0.3, bd(-24, -14, 1.0, t) + bd(28, 22, 0.95, t + 2) + bd(26, -32, 0.6, t + 4), "#eadcf0") + bub(n2[0], n2[1], 84, (u - b - 0.5) / 0.3, fishS(-4, 20, 0.7, t) + smk(0, -6, t, 1, 0.45));
  return s + pill("غسول أكتر", 320, 225, m, "#c95f86", 38) + pill("دايرة مش بتخلص", 320, 958, nk(u, 13, "دايرة"), HOTM, 44);
});
// 14: خمس أضعاف
shot(14, C0(1.05), function (u, d, t) {
  var w = nk(u, 14, "أسبوع"), a = nk(u, 14, "احتمال"), k = nk(u, 14, "خمس", 0.3), s = paper(), i, n;
  s += card(60, 235, 520, 170) + R(60, 235, 520, 46, "#c95f86", 3, 12) + T("كل أسبوع", 320, 270, 34, "#fff", 900);
  for (i = 0; i < 4; i++) s += R(82 + i * 122, 295, 110, 96, "#fbf6ea", 2.6, 10) + pbub(137 + i * 122, 350, (u - 0.2 - i * 0.22) / 0.25, dou(0, 6, 0.36, 5 * Math.sin(t * 4 + i)));
  s += line(60, 930, 580, 930, INK, 6);
  if (a > 0) { s += pbub(190, 885, a, bd(0, 0, 1.35, t)); s += pill("مش بتستخدمه", 175, 985, a, OKM, 30) + pill("بتستخدمه", 450, 985, a, HOTM, 34); for (n = 0; n < 5; n++) s += pbub(450, 885 - n * 88, n ? k - (n - 1) * 0.3 : a, bd(0, 0, 1.35, t + n)); }
  return s + pbub(230, 640, k - 1.2, T("×٥", 0, 40, 150, HOTM, 900));
});
// 15: طالع للرحم والأنابيب
shot(15, camMove([320, 560, 1.0], [320, 500, 1.12]), function (u, d, t) {
  var a = cue(15, "بالتهابات"), z = cue(15, "والأنابيب") + 0.3, k = clamp((u - a) / (z - a)), g = "", i;
  for (i = 0; i < 9; i++) { var q = wrap(t * 0.35 + i / 9, 0, 1); g += op(E0((u - a) / 0.4), bd(320 + 22 * Math.sin(i * 2 + t), 960 - 400 * q, 0.42, t + i)); }
  var s = bgC("#efe2c8") + GB(0, 30, 1, orgS(t, { body: 1, red: 0.6 * E0((u - a) / 0.6), inf: k, in: g }));
  s += op(E0((u - a) / 0.4), arrow(150, 900 - 10 * Math.sin(t * 5), 150, 690 - 10 * Math.sin(t * 5), HOTM, 18, E0((u - a) / 0.8)));
  return s + lab(320, 330, 320, 215, "الرحم", HOTM, nk(u, 15, "للرحم"), 46) + lab(520, 300, 478, 520, "الأنابيب", HOTM, nk(u, 15, "والأنابيب"), 38);
});
// 16: من بره بس، مية فاترة
function tap(x, y, t, on) { var s = R(x - 160, y - 28, 170, 46, STEEL, 4, 10) + fs("M" + (x - 10) + " " + (y - 28) + " H" + (x + 40) + " Q" + (x + 76) + " " + (y - 28) + " " + (x + 76) + " " + (y + 12) + " V" + (y + 60) + " H" + (x + 28) + " V" + (y + 18) + " H" + (x - 10) + " Z", STEEL, 4) + R(x - 96, y - 74, 22, 48, STEEL, 4, 4) + R(x - 126, y - 92, 82, 22, STEEL, 4, 10); if (on > 0) { s += op(0.85, R(x + 34, y + 62, 36, 420 * on, WTR, 0, 8)); for (var i = 0; i < 6; i++) { var q = wrap(t * 1.6 + i / 6, 0, 1); s += op(on, line(x + 42 + (i % 3) * 10, y + 70 + 380 * q * on, x + 42 + (i % 3) * 10, y + 100 + 380 * q * on, "#e6f6fc", 5)); } } return s; }
shot(16, C0(1.05), function (u, d, t) {
  var a = cue(16, "من") - 0.12, b = cue(16, "بمية") - 0.12, s, i;
  if (u < a) return bathBg(t) + BM(320, 500, 1.05, t, { gx: 0.5 * Math.sin(t * 2), gy: -0.3 }, 1) + qMark(520, 280, u / 0.3, t, 1.1);
  if (u < b) { s = camG([320, 800, 1.5], 320, 560, orgS(t, { body: 1, in: goods(t, 20, 9) })); s = bgC("#efe2c8") + s; return s + crossMark(320, 480, 2.2, (u - a) / 0.25) + pill("جوه لأ", 320, 260, (u - a) / 0.25, HOTM, 46) + ring(320, 830, 92, t, 1).replace(/stroke="[^"]*"/, 'stroke="' + OKM + '"') + pill("من بره بس", 320, 960, (u - a) / 0.25, OKM, 50); }
  s = bathBg(t) + tap(225, 300, t, E0((u - b) / 0.35)) + fs("M150 850 H440 C440 940 390 990 295 990 C200 990 150 940 150 850 Z", "#f4efe4", 4.4) + E(295, 850, 145, 28, WTR, 4);
  for (i = 0; i < 3; i++) { var q = wrap(t * 0.7 + i / 3, 0, 1); s += op(1 - q, E(277, 850, 20 + 100 * q, 4 + 20 * q, "none", 3).replace(/stroke="[^"]*"/, 'stroke="#fff"')); }
  s += pbub(530, 560, (u - b) / 0.3, R(-26, -150, 52, 240, "#f8f2e4", 4, 26) + R(-10, -30, 20, 120, "#ef8a3c", 0) + circle(0, 100, 38, "#ef8a3c", false, 4) + P_("M26 -110 H40 M26 -70 H40 M26 -30 H40 M26 10 H40", INK, 5));
  return s + pill("مية فاترة", 480, 260, nk(u, 16, "فاترة"), "#3f93b8", 42) + pill("بالراحة", 510, 760, nk(u, 16, "وبالراحة"), OKM, 38);
});
// 17: نشفي، ومن قدام لورا
shot(17, C0(1.05), function (u, d, t) {
  var a = cue(17, "وامسحي") - 0.12, s = bathBg(t), i, k = E0((u - 0.2) / 0.9);
  if (u < a) { var w = 14 * Math.sin(t * 5); s += R(60, 330, 520, 24, WOOD, 4, 10); for (i = 0; i < 14; i++) s += op(1 - k * 1.3 + hash(i) * 0.4, dropS(90 + hash(i) * 460, 800 + hash(i + 3) * 160, 0.9, WTR)); return s + fs("M150 340 H490 V" + f(800 + w) + " C400 " + f(830 - w) + " 260 " + f(770 + w) + " 150 " + f(800 - w) + " Z", "#f7e2c4", 4.4) + P_("M150 720 H490 M150 745 H490", "#c95f86", 9) + P_("M220 360 V690 M320 360 V690 M420 360 V690", "#dcc09a", 4) + pill("نشّفي كويس", 320, 930, nk(u, 17, "ونشّفي"), "#3f93b8", 46); }
  var q = wrap((u - a) / 1.15, 0, 1), e = E0(q * 1.2), x = lerp(500, 150, e);
  s += R(40, 560, 560, 130, "#f8f2e4", 4, 26) + arrow(520, 625, 130, 625, OKM, 26, E0((u - a) / 0.6)) + pill("قدام", 520, 500, nk(u, 17, "قدام"), OKM, 46) + pill("ورا", 120, 500, nk(u, 17, "لورا"), "#6d5a48", 46);
  s += G(320, 330, 1, E(-50, 0, 46, 62, "#fffdf6", 4) + R(-50, -62, 110, 124, "#fffdf6", 0) + P_("M-50 -62 H60 M-50 62 H60", INK, 4) + E(60, 0, 46, 62, "#fffdf6", 4) + E(60, 0, 15, 20, "#c9a27a", 3.4));
  return s + op(q > 0.92 ? (1 - q) / 0.08 : 1, R(x - 58, 640, 116, 74, "#fffdf6", 4, 8) + P_("M" + f(x - 40) + " 658 H" + f(x + 40) + " M" + f(x - 40) + " 676 H" + f(x + 40), "#cfc6b0", 3) + pointH(x, 735, 1.25, 8, 1)) + check(150, 900, nk(u, 17, "لورا"));
});
// 18: في السلة
function perf(x, y, s, rot) { return G(x, y, s, R(-18, -92, 36, 26, "#e9c15a", 3.6, 5) + R(-10, -66, 20, 16, "#c9d3d8", 3, 2) + fs("M-52 -50 H52 L62 -30 V56 Q62 70 48 70 H-48 Q-62 70 -62 56 V-30 Z", "#c9a2dc", 4) + R(-34, -14, 68, 50, "#fbf6ec", 2.8, 6) + T("عطر", 0, 22, 32, INK, 900), rot); }
function spr(x, y, s, rot) { return G(x, y, s, R(-22, -118, 44, 32, "#f8f2e4", 3.6, 8) + fs("M-40 -70 C-40 -88 40 -88 40 -70 V84 H-40 Z", "#7cc4b4", 4) + R(-40, -30, 80, 60, "#fbf6ec", 2.8) + T("سبراي", 0, 10, 24, INK, 900) + P_("M-26 -60 V76", "#fff", 5, ' opacity=".5"'), rot); }
shot(18, C0(1.05), function (u, d, t) {
  var L = [["عطور", 150, perf, "من غير عطور"], ["بخاخات", 320, spr, "ولا بخاخات"], ["غسول", 490, null, "ولا غسول من جوه"]], s = bg2("#d5e6e4", "#c2b393", 900), fr = "";
  s += E(320, 720, 170, 34, "#3b4652", 4);
  L.forEach(function (q, i) { var c = cue(18, q[0]), k = clamp((u - c - 0.05) / 0.6), x = lerp(q[1], 320, E0(k * 1.3)), y = lerp(470, 860, k * k) - 130 * Math.sin(k * 3.14), rt = (i - 1) * 25 + 260 * k; s += u < c ? "" : ""; var it = q[2] ? q[2](x, y, 1.05, u < c ? 4 * Math.sin(t * 3 + i) : rt) : dou(x, y, 0.85, u < c ? 4 * Math.sin(t * 3) : rt); if (k < 1) s += it; });
  s += fs("M150 720 A170 34 0 0 0 490 720 L456 990 A136 24 0 0 1 184 990 Z", "#5b7fa3", 4.6) + P_("M220 765 L236 990 M320 772 V1000 M420 765 L404 990", "#3f5f80", 7);
  var j = u > cue(18, "غسول") ? 2 : u > cue(18, "بخاخات") ? 1 : 0;
  return s + pill(L[j][3], 320, 245, nk(u, 18, L[j][0]), HOTM, 42) + pbub(320, 870, (u - cue(18, "عطور")) / 0.3, crossMark(0, 0, 1.8, 1));
});
// 19: الدكتورة
shot(19, C0(1.05), function (u, d, t) {
  var c = nk(u, 19, "روحي"), s = bgC("#d5e6e4");
  s += BM(178, 690, 0.74, t, { worry: 1 - 0.7 * clamp(c), gx: 0.8, gy: -0.1, sm: c > 0 ? 1 : 0 }, 1.1) + drF(470, 600, 0.78, t, { gx: -0.7, gy: 0.2, sm: 1 }, 1.1);
  s += bub(130, 300, 76, nk(u, 19, "ريحة"), fishS(-3, 18, 0.62, t) + smk(0, -6, t, 1, 0.42)) + bub(320, 300, 76, nk(u, 19, "إفرازات"), bigDrop(0, 5, 0.66, "#c3c8b0", t)) + bub(510, 300, 76, nk(u, 19, "حكة"), itchS(-18, 0, 0.8, t) + fire(34, 6, 0.6, t), "#fbe0d6");
  return s + pill("روحي لدكتورة", 320, 960, c, OKM, 50);
});
// 20: قبل الكشف
shot(20, C0(1.05), function (u, d, t) {
  var b = cue(20, "عشان") - 0.12, s, i;
  if (u < b) { s = bgC("#dfe9ee") + pbub(175, 590, u / 0.3, G(0, 0, 1.9, card(-62, -62, 124, 136) + R(-62, -62, 124, 38, BLUE, 2.6, 12) + T("الكشف", 0, -35, 24, "#fff", 800) + G(0, 24, 0.62, check(0, 0, 1)))) + dou(465, 610, 1.4, 4 * Math.sin(t * 4)); return s + crossMark(465, 610, 3.3, nk(u, 20, "دش")) + pill("مش قبل الكشف", 320, 900, nk(u, 20, "قبل"), HOTM, 46); }
  var w = E0((u - cue(20, "يخفي") + 0.1) / 0.7), g = '<rect x="-230" y="-230" width="460" height="460" fill="#fbeadf"/>';
  for (i = 0; i < 11; i++) { var an = hash(i) * 6.283, r = 180 * Math.sqrt(hash(i + 5)); g += op(1 - w, bd(Math.cos(an) * r, Math.sin(an) * r - 90 * w, 1.3, t + i)); }
  if (w > 0 && w < 1) g += op(0.85, fp("M-240 " + f(lerp(260, -400, w)) + " q60 -40 120 0 t120 0 t120 0 t120 0 V" + f(lerp(560, 100, w)) + " H-240 Z", WTR));
  if (w > 0.5) for (i = 0; i < 8; i++) g += op((w - 0.5) * 2, dropS(-170 + i * 48, -60 + 130 * hash(i) + 8 * Math.sin(t * 2 + i), 0.8, WTR));
  s = bgC("#d5e6e4") + P_("M440 720 L560 930", INK, 52) + P_("M440 720 L560 930", WOOD, 42) + circle(320, 560, 226, STEEL, false, 5) + inset(320, 560, 206, g, 1);
  return s + qMark(320, 560, (w - 0.8) / 0.3, t, 1.7) + pill("سبب المشكلة", 320, 270, nk(u, 20, "سبب"), PUR, 42) + pill("اختفى!", 320, 910, nk(u, 20, "المشكلة"), HOTM, 44);
});
// 21–22: أمريكا زمان
function sepia(k) { return '<rect x="-600" y="-600" width="1840" height="2300" fill="#8a5a24" opacity="' + f(k) + '"/>'; }
function oldcar(x, y, s, t) { var wh = function (cx) { return circle(cx, 0, 38, "#2a2622", false, 3) + circle(cx, 0, 22, "#d9c39a", false, 3) + '<g transform="rotate(' + f(t * 260) + ' ' + cx + ' 0)">' + P_("M" + (cx - 22) + " 0 H" + (cx + 22) + " M" + cx + " -22 V22", INK, 3) + '</g>'; }; return G(x, y, s, R(-120, -170, 130, 90, "#d9c39a", 4, 8) + R(-104, -156, 46, 52, "#f1e2be", 3) + R(-46, -156, 44, 52, "#f1e2be", 3) + fs("M-140 -90 H20 L40 -80 H150 V-24 H-140 Z", "#5a4a3c", 4) + circle(158, -62, 13, "#f2dc8a", false, 3) + P_("M-150 -18 H165", INK, 10) + wh(-88) + wh(104)); }
shot(21, C0(1.05), function (u, d, t) {
  var b = cue(21, "كان") - 0.12, s, i, j;
  if (u < b) {
    s = bgC("#ead9b4") + sunS(520, 240, 36, t);
    [[-20, 330, 170, 560], [150, 240, 150, 650], [300, 390, 150, 500], [450, 300, 210, 590]].forEach(function (q, n) { s += R(q[0], q[1], q[2], q[3], n % 2 ? "#c49a68" : "#b98457", 4); for (i = 0; i < 3; i++) for (j = 0; j < 5; j++) s += R(q[0] + 18 + i * (q[2] - 30) / 3, q[1] + 24 + j * 84, 28, 46, "#f1e2be", 3); });
    s += R(-600, 880, 1840, 600, "#8d7d66", 4) + oldcar(lerp(120, 520, u / b), 950, 1.15, t) + sepia(0.12);
    return s + pill("من حوالي ١٠٠ سنة", 320, 265, nk(u, 21, "حوالي"), "#6b4a24", 44);
  }
  var l = nk(u, 21, "Lysol"), m = 40 * Math.sin(t * 4);
  s = bgC("#dcc79a") + R(-600, 800, 1840, 700, "#b99a6a", 4); for (i = 0; i < 9; i++) s += line(-200 + i * 130, 800, -340 + i * 160, 1300, "#8a6a40", 3);
  s += P_("M" + f(540 + m * 0.4) + " 330 L" + f(480 + m) + " 900", INK, 20) + P_("M" + f(540 + m * 0.4) + " 330 L" + f(480 + m) + " 900", "#a8794a", 13) + P_([0, 1, 2, 3, 4, 5].map(function (n) { return "M" + f(480 + m) + " 895 q" + (-50 + n * 20) + " 30 " + (-70 + n * 28) + " 70"; }).join(" "), INK, 17) + P_([0, 1, 2, 3, 4, 5].map(function (n) { return "M" + f(480 + m) + " 895 q" + (-50 + n * 20) + " 30 " + (-70 + n * 28) + " 70"; }).join(" "), "#f1e2be", 11);
  s += G(120, 880, 1.05, P_("M-76 -70 C-60 -170 60 -170 76 -70", INK, 6) + fs("M-84 -70 H84 L64 90 H-64 Z", "#9aa3a5", 4.4) + E(0, -70, 84, 18, WTR, 4)) + lys(300, 640, 1.5 + 0.1 * clamp(l), 0) + sepia(0.1);
  return s + pill("مطهّر أرضيات", 320, 300, nk(u, 21, "مطهّر"), "#6b4a24", 46);
});
shot(22, C0(1.12), function (u, d, t) {
  var k = E0(u / 0.5), s = bgC("#a57f52") + '<rect x="-600" y="-600" width="1840" height="2300" fill="url(#hatch)" opacity=".5"/>', i, m = nk(u, 22, "مهبلي!");
  s += '<g transform="translate(320 600) rotate(' + f(-3 + 14 * (1 - k)) + ') scale(' + f(0.6 + 0.4 * k) + ') translate(-320 -600)">' + R(58, 218, 540, 780, INK, 0) + R(46, 206, 540, 780, "#f1e2be", 4) + R(66, 226, 500, 740, "none", 3) + T("إعلان للستات", 316, 298, 56, INK, 900) + line(90, 325, 542, 325, INK, 4);
  var hat = fs("M-176 -40 C-190 -190 -110 -262 0 -262 C110 -262 190 -190 176 -40 C100 -84 -100 -84 -176 -40 Z", "#8a5a3c", 5) + P_("M-176 -62 C-100 -106 100 -106 176 -62", "#e9c98a", 16) + flw(120, -110, 2.0, "#e9c98a");
  s += clipD("M90 345 H380 V760 H90 Z", bgC("#e2cfa6") + BM(232, 540, 0.62, t, { sm: 1, gx: 0.6, ex: hat, top: ["#b98457", "#8a5a3c"] }, 1.4)) + R(90, 345, 290, 415, "none", 4) + lys(476, 570, 1.12, 3 * Math.sin(t * 2.5));
  for (i = 0; i < 5; i++) s += P_("M" + (i % 2 ? 130 : 96) + " " + (800 + i * 32) + " H" + (i % 2 ? 510 : 540), "#8a6a48", 7);
  return s + '</g>' + sepia(0.1) + pill("غسول مهبلي؟!", 320, 880, m, HOTM, 52) + (m > 0 ? warnSign(545, 275, 1.6, t) : "");
});
// 23: التسمم، وفي الآخر القطاع سليم
shot(23, C0(1.05), function (u, d, t) {
  var a = cue(23, "مع") - 0.1, s;
  if (u < a) { var p = nk(u, 23, "اتسمّمت"); s = bgC("#d3c6a6") + BM(200, 600, 0.82, t, { worry: 1, gx: 0.5, gy: 0.4, top: ["#a98a5e", "#7a5a34"]}, 1.1) + lys(490, 690, 1.25, 3 * Math.sin(t * 6)); return s + pbub(490, 390, p, circle(0, 0, 100, "#f2c14e", false, 5) + skullS(0, -4, 1.0 + 0.05 * Math.sin(t * 8))) + pill("تسمم", 490, 920, p, HOTM, 50); }
  var k = u - a, q = clamp(k / 0.5); s = camG(camK(k, [[0, 320, CY, 2.3], [d - a + 0.2, 320, 640, 1.25]]), 320, 580, bgC("#efe2c8") + orgS(t, { body: 1, acid: 0.4, in: goods(t, 22, 9) }));
  return s + sparkle(320, 640, t, q, 9, 250) + pill("بينضّف نفسه", 320, 965, nk(u, 23, "بينضّف"), OKM, 50) + pbub(530, 300, nk(u, 23, "نفسه"), G(0, 0, 1.3, check(0, 0, 1)));
});
shot(24, camMove([320, 540, 1.0], [320, 530, 1.05]), function (u, d, t) {
  var lk = cue(24, "لايك") - 0.15, tap = cue(24, "وتابعنا") + 0.15, pr = u > tap, s = paper() + pageCard(t, pr, pop((u - 0.05) / 0.35)), hp = ease((u - tap + 0.6) / 0.5) - ease((u - tap - 0.3) / 0.6), hx = lerp(620, 470, hp), hy = lerp(900, 670, hp) + (Math.abs(u - tap) < 0.1 ? 8 : 0);
  if (hp > 0.01) s += hand(hx, hy, 1.1, -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap) / 0.3), 6, 170);
  s += likeIcon(130, 890, (u - lk) / 0.3, t);
  for (var i = 0; i < 3; i++) { var q = wrap(t * 0.7 + i / 3, 0, 1); s += op(ease((u - lk) / 0.3) * (1 - q), heart(130 + (i - 1) * 40, 830 - q * 120, 0.5, "#e0424b")); }
  return s;
});
