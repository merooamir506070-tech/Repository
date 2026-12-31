// قشرة المهد: مشهد لكل سطر. العالم 640×1045، ونص الكاميرا (320, 522)
function rom(t) { return lounge(t, { nosofa: 1 }); }
function matC(y) { return shape("M-80 " + (y - 46) + " H720 L800 " + (y + 60) + " H-160 Z", "#e6b8a2", true, 3.4) + P_("M-90 " + (y - 26) + " H730 M-130 " + (y + 36) + " H770", "#f8f2e4", 7); }
function bg(c) { return xpaper(c) + '<circle cx="320" cy="540" r="400" fill="url(#glowW)"/>'; }
function shoulders(x, y, s) { var D = "M-150 220 C-146 90 -90 46 -40 34 H40 C90 46 146 90 150 220 Z"; return GG(x, y, s, R(-34, -10, 68, 60, SKINB, 3) + PF(D, RM, 3.6) + clipD(D, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map(function (i) { return circle(-126 + (i % 7) * 42 + (i > 6 ? 20 : 0), 104 + Math.floor(i / 7) * 52, 6, "#f4f8ee", false, 0); }).join("")) + hat(D, .25) + P_("M-46 36 Q0 74 46 36", "#f8f5ea", 12)); }
function facB(x, y, s, t, o) { return shoulders(x, y + 108 * s, s) + GG(x, y, s, faceF(t, o), (o && o.tilt) || 0); }
function winBg(c) { return R(-300, -300, 1240, 1700, c || "#dfe9e4", 0) + '<rect x="-300" y="-300" width="1240" height="1700" fill="url(#hatch)" opacity=".18"/>'; }
// 0: وش البيبي والقشرة، وصباع الأم بيرفع قشرة
shot(0, camMove([320, 470, 1.12], [320, 522, 1.0]), function (u, d, t) {
  head0(1); var b = nk(u, 0, "وإزاي"), k = ease((u - .5) / .8), l = ease((u - 1.1) / .8), s = xpaper("#cfe0e8") + '<circle cx="320" cy="500" r="430" fill="url(#glowW)"/>' + facB(320, 640, 1.85, t, { m: b > 0 ? "worry" : "calm", ly: -7 });
  var fx = lerp(640, 372, k), fy = lerp(150, 372, k) - 40 * l; s += (l > 0 ? flk(fx - 6, fy + 10, 34, 2, { rot: -20 * l }) : "") + pinchH(fx, fy, .8, -28);
  return s + qMark(120, 260, b, t, 1.25);
});
// 1: القشرة عن قرب من فوق
shot(1, camMove([320, 540, .98], [320, 560, 1.14]), function (u, d, t) {
  var a = nk(u, 1, "سميكة"), b = nk(u, 1, "صفرا"), c = nk(u, 1, "ولازقة"), pull = c > 0 ? Math.pow(Math.max(0, Math.sin((u - cue(1, "ولازقة")) * 5)), 2) : 0, s = bg("#f3dcc0");
  s += topH(320, 560, 1.5, t, { k: ease(u / .9) * 1, seq: 1 });
  if (c > 0) s += [-1, 0, 1].map(function (z) { return P_("M" + (330 + z * 15) + " 610 Q" + (330 + z * 9) + " " + f(600 - pull * 14) + " " + f(330 + z * 15) + " " + f(592 - pull * 34), OILC, 8 * pull + 1); }).join("") + flk(330, 590 - pull * 34, 42, 0) + pinchH(338, 578 - pull * 34, .72, -30);
  return s + tag("سميكة", 135, 235, c > 0 ? 0 : a, ORANGE, 46) + tag("صفرا ومتقشرة", 440, 235, c > 0 ? 0 : b, "#a8741a", 38) + tag("لازقة!", 180, 235, c, RED, 46);
});
// 2: الأم قلقانة: وساخة؟
shot(2, camMove([320, 540, 1.04], [320, 540, 1.0]), function (u, d, t) {
  head0(1); var a = nk(u, 2, "وساخة"), b = nk(u, 2, "مقصرة"), sw = 5 * Math.sin(t * 1.6), s = rom(t);
  s += mama4(185 + sw, 1030, 1.66, t, { stand: 1, worry: 1, hold: 1, pat: 1, babyG: upS(72, -392, .46, t) });
  s += trailDots(250, 215, 370, 200, u / .5) + cloud(490, 205, 1.0, a > 0 ? GG(-22, 6, 1, PF("M-60 18 C-70 -10 -40 -34 -16 -26 C4 -48 44 -34 44 -8 C70 4 58 34 30 34 C10 46 -44 44 -60 18 Z", "#9b7347", 3) + circle(-22, 0, 7, "#7a5733", false, 0) + circle(12, 12, 9, "#7a5733", false, 0) + circle(16, -14, 5, "#7a5733", false, 0)) + G(52, 6, 1, T("؟", 0, 16, 60, RED, 900)) : T("؟", 0, 22, 76, INK, 900), u / .4);
  return s + tag("وساخة؟", 475, 640, a, "#7a5733", 40) + tag("أنا مقصرة؟", 475, 745, b, RED, 38);
});
// 3: مش وساخة، مش عدوى، مش غلطتك
shot(3, camMove([320, 540, 1.0], [320, 540, 1.04]), function (u, d, t) {
  head0(1); var a = nk(u, 3, "وساخة"), b = nk(u, 3, "عدوى"), c = nk(u, 3, "وإنتي"), s = rom(t);
  s += mama4(195, 1030, 1.6, t, { stand: 1, smile: 1, hold: 1, babyG: upS(72, -392, .46, t) });
  s += pbub(475, 262, a, disc(98, "#f8f2e4", GG(0, 0, 1.05, PF("M-60 18 C-70 -10 -40 -34 -16 -26 C4 -48 44 -34 44 -8 C70 4 58 34 30 34 C10 46 -44 44 -60 18 Z", "#9b7347", 3)))) + noX(475, 262, 98, a - .6);
  s += pbub(475, 520, b, disc(98, "#f8f2e4", germ(-22, -10, 1.0, t, 0) + germ(36, 30, .62, t, 2))) + noX(475, 520, 98, b - .6);
  return s + pbub(475, 770, c, heart(0, 0, 3.4 + .2 * Math.sin(t * 5), "#e0605a")) + tag("مش غلطتك", 475, 890, c - .3, "#3c8247", 40);
});
// 4: قشرة المهد: السرير من فوق
shot(4, camMove([320, 522, 1.0], [320, 500, 1.08]), function (u, d, t) {
  head0(1); var a = nk(u, 4, "قشرة"), m = nk(u, 4, "أول"), n = 1 + Math.floor(clamp((u - cue(4, "أول")) / 1.1) * 2.99), s = cribTop(t) + topB(320, 545, 1.16, t, { m: "calm" });
  s += lb(330, 290, 330, 178, "قشرة المهد", ORANGE, a, 46);
  return s + pbub(485, 860, m, G(0, 0, 1.0, calPage(0, 0, ar(n), 1) + T("شهر", 0, -48, 28, "#fff", 900)));
});
// 5: مبسوط وبيلعب
shot(5, camMove([320, 540, 1.06], [320, 540, 1.0]), function (u, d, t) {
  head0(1); var g = cue(5, "بس"), sc = 1 - ease((u - g) / .5), a = nk(u, 5, "بتوجعوش"), b = nk(u, 5, "بتهرشه"), h = 8 * Math.abs(Math.sin(t * 5)), s = rom(t) + matC(930);
  s += sitS(250, 930 - h * (1 - sc), 1.62, t, { m: sc > .5 ? "calm" : "happy", wave: 1 }) + G(470, 700 - h, 1, rattle(0, 0, .85, t));
  if (sc > 0) s += op(sc, glowC(245, 335, 190 + 12 * Math.sin(t * 8), "gR", .75)) + op(sc, pbub(500, 260, nk(u, 5, "يخوّفك"), warnDrop("#e0a43a") + T("!", 0, 40, 64, INK, 900)));
  return s + tag("مش بتوجعه", 465, 225, a, "#3c8247", 40) + tag("مش بتهرشه", 465, 325, b, "#3c8247", 40);
});
// 6: العدسة
shot(6, camMove([320, 540, 1.0], [320, 520, 1.12]), function (u, d, t) {
  head0(1); var x = 320 + 46 * Math.sin(t * 1.8), y = 430 + 18 * Math.cos(t * 1.8), s = xpaper("#cfe0e8") + facB(320, 690, 1.6, t, { m: "calm", ly: -9 });
  s += lensC(x, y, 158, '<g transform="translate(' + f((320 - x) * 2) + " " + f((430 - y) * 2) + ')">' + R(-400, -400, 800, 800, SKINB, 0) + wisps(0, 0, 230, 230, 40, 60, 6) + crust(0, 0, 220, 190, 46, 60, 1) + "</g>");
  return s + qMark(520, 210, nk(u, 6, "منين"), t, 1.35);
});
// 7: من البيبي للأم
shot(7, camMove([310, 545, 1.04], [325, 540, 1.0]), function (u, d, t) {
  head0(1); var a = nk(u, 7, "مش"), p = ease((u - cue(7, "التفسير")) / 1.0), e = nk(u, 7, "عندك"), s = rom(t) + matC(960);
  s += op(ease(e), '<circle cx="470" cy="620" r="' + f(330 + 10 * Math.sin(t * 5)) + '" fill="url(#glowO)" opacity=".6"/>') + flip(480, mama4(480, 1000, 1.5, t, { stand: 1, smile: 1, hand: [88, -290] })) + sitS(150, 965, 1.02, t, { m: "calm" });
  if (p > 0) { var P = [], i; for (i = 0; i <= 24 * p; i++) P.push(along([[165, 560], [190, 400], [290, 290], [385, 262]], i / 24)); if (P.length > 1) s += '<path d="' + smooth(P) + '" stroke="' + HORM + '" stroke-width="10" fill="none" stroke-dasharray="4 20" stroke-linecap="round"/>'; if (p > .95) s += arrow(368, 268, 398, 258, HORM, 11, 1); }
  return s + tag("السبب لسه مش مؤكد", 290, 160, p > .2 ? 0 : a, INK, 38) + tag("بيبدأ من عندك", 300, 160, e, HORM, 44);
});
// 8: قطاع الأم الحامل
shot(8, camMove([320, 500, 1.0], [370, 640, 1.42]), function (u, d, t) {
  var h = ease(nk(u, 8, "هرموناتك")), c = ease(nk(u, 8, "بيعدّي", .8)), s = xpaper("#f3d6cc") + '<circle cx="320" cy="540" r="420" fill="url(#glowW)"/>' + momC(t, { calm: 1, fmood: "smile", gp: ease(nk(u, 8, "المشيمة")) });
  var CO = [[304, 612], [350, 590], [372, 620], [394, 662], [426, 660]], i;
  if (h > 0) for (i = 0; i < 12; i++) { var q = along(ART, wrap(t * .28 + i / 12, 0, 1)); s += op(h, hormD(q[0] + 5 * Math.sin(i * 4), q[1], 8.5)); }
  if (c > 0) for (i = 0; i < 9; i++) { var p = wrap(t * .3 + i / 9, 0, 1), z = along(CO, p); s += op(c * Math.min(1, (1 - p) * 5), hormD(z[0] + 4 * Math.sin(i * 3), z[1], 8)); }
  return s + lb(262, 470, 470, 400, "هرمونات", HORM, h, 32) + lb(300, 660, 330, 905, "المشيمة", RED, nk(u, 8, "المشيمة"), 30);
});
// 9: بعد الولادة: النقط لسه في جسمه
shot(9, camMove([320, 522, 1.0], [320, 520, 1.08]), function (u, d, t) {
  head0(0); var a = nk(u, 9, "يتولد"), h = ease(nk(u, 9, "الهرمونات", .6)), i, s = cribTop(t) + topB(320, 430, 1.22, t, { m: "sleep" }) + zzz(455, 160, t, 1, BLUE);
  if (h > 0) { s += op(h * .55, '<ellipse cx="320" cy="560" rx="150" ry="190" fill="#f4e6fa"/>'); for (i = 0; i < 26; i++) { var p = wrap(t * .16 + i / 26, 0, 1), z = along([[320 + 80 * Math.sin(i * 2.3), 670], [320 + 60 * Math.sin(i * 1.7), 540], [320 + 16 * Math.sin(i), 440], [320 + 70 * Math.sin(i * 3.1), 330], [320 + 90 * Math.sin(i * 2.1), 215]], p); s += op(h * Math.min(1, p * 6, (1 - p) * 6), hormD(z[0], z[1], 10)); } }
  return s + tag("بعد الولادة", 320, 900, h > 0 ? 0 : a, BLUE, 42) + tag("هرمونات لسه فاضلة", 320, 900, h > .5 ? (h - .5) * 2 : 0, HORM, 36);
});
// 10–13: قطاع فروة الراس
shot(10, camMove([320, 640, .98], [345, 690, 1.25]), function (u, d, t) {
  var g = ease(nk(u, 10, "الغدد", .8)), r = nk(u, 10, "جذور"), s = scalp(t, { horm: 1, gl: lerp(.66, 1.02, g), glow: g * .9, oil: 0 });
  return s + lb(420, 735, 450, 470, "الغدد الدهنية", ORANGE, nk(u, 10, "الدهنية", .5), 32) + lb(320, 890, 330, 975, "جذر الشعرة", "#a14a3e", r, 30);
});
shot(11, camMove([345, 690, 1.25], [320, 560, 1.02]), function (u, d, t) {
  var o = clamp((u - .15) / 1.0), p = ease((u - .8) / 1.0), s = scalp(t, { gl: 1.05 + .04 * Math.sin(t * 8), glow: .7, oil: o, pool: p, horm: .7 * (1 - p) });
  if (p > .1) s += SX.map(function (x, i) { return arrow(x + (i === 2 ? -52 : 52), SY + 90, x + (i === 2 ? -52 : 52), SY - 40, OILC, 11, p); }).join("");
  return s + tag("دهون زيادة!", 320, 300, nk(u, 11, "دهون"), "#a8741a", 46);
});
shot(12, camMove([320, 560, 1.02], [320, 520, 1.0]), function (u, d, t) {
  return scalp(t, { gl: .62, lay: ease(1 - u / 1.6) * .9, fly: 1, bg: "#cfe0b8" }) + tag("الجلد العادي", 200, 175, nk(u, 12, "العادي"), "#3c8247", 40) + tag("بتقع لوحدها", 420, 960, nk(u, 12, "بتقع"), BLUE, 38);
});
shot(13, camMove([320, 540, 1.04], [330, 545, 1.3]), function (u, d, t) {
  return scalp(t, { gl: 1.05, glow: .4, oil: 1, pool: 1, lay: lerp(1, 1.9, ease(u / d)), stuck: 1, bg: "#f3dcc0" }) + tag("ماسكة فيها", 330, 330, nk(u, 13, "بتمسك"), RED, 42);
});
// 14: ورق الشجر على إزاز العربية
shot(14, camMove([320, 540, 1.0], [320, 520, 1.1]), function (u, d, t) {
  var s = R(-300, -300, 1240, 1700, "#6f8796", 0), G_ = "M-60 830 C-20 420 60 250 120 210 C240 180 400 180 520 210 C580 250 660 420 700 830 C520 790 120 790 -60 830 Z", i, w = 42 * Math.sin(t * 3.2);
  s += PF("M-120 900 C-60 330 20 170 90 130 C230 96 410 96 550 130 C620 170 700 330 760 900 Z", "#c9584a", 4) + PF(G_, "#b9d6e0", 5) + clipD(G_, P_("M60 700 L330 200 M130 740 L420 210", "#d9ecf2", 26, ' opacity=".7"') + PF("M80 830 C90 690 230 690 240 830 Z", "#5c6f7a", 0) + PF("M400 830 C410 690 550 690 560 830 Z", "#5c6f7a", 0) + Array.from({ length: 46 }, function (_, j) { return '<ellipse cx="' + f(-20 + hash(j) * 680) + '" cy="' + f(200 + wrap(hash(j + 9) * 600 + t * 26 * (j % 3), 0, 620)) + '" rx="7" ry="10" fill="#e9f6fb" stroke="#5f8ea3" stroke-width="2"/>'; }).join(""));
  s += PF("M-200 1200 V880 C40 790 600 790 840 880 V1200 Z", "#d86a58", 4.4) + P_("M60 880 C220 838 420 838 580 880", "#f0a090", 7);
  var LF = [[180, 420, .95, -24, "#e0912e"], [330, 330, 1.05, 18, "#d9622f"], [455, 450, .9, 40, "#e8b73a"], [275, 560, 1.1, -50, "#c9742a"], [420, 640, 1.0, 74, "#e0912e"], [150, 640, .85, 110, "#d9a03a"], [530, 590, .8, -10, "#d9622f"], [340, 470, .9, 150, "#eec45a"]];
  LF.forEach(function (L_, j) { var k = ease((u - j * .13 + .25) / .45); s += op(clamp(k * 3), leaf(L_[0] + (1 - k) * 130, L_[1] - (1 - k) * 300, L_[2] * .92, L_[3] + (1 - k) * 160 + 3 * Math.sin(t * 9 + j), L_[4])); });
  [[190, 836], [450, 836]].forEach(function (p) { s += GG(p[0], p[1], 1, P_("M0 0 L0 -330", INK, 13) + P_("M-6 -90 V-350", INK, 20) + P_("M-6 -92 V-348", "#4a5360", 11) + circle(0, 0, 17, "#4a5360", false, 3.4), w - 6); });
  for (i = 0; i < 34; i++) { var ry = wrap(hash(i) * 1200 + t * 900, -100, 1100); s += line(hash(i + 50) * 720 - 40, ry, hash(i + 50) * 720 - 52, ry + 44, "#e2f1f7", 3.6, ' opacity=".7"'); }
  return s + tag("لازق!", 500, 270, nk(u, 14, "يلزق"), ORANGE, 46);
});
// 15: طبقة فوق طبقة
shot(15, camMove([320, 560, 1.18], [320, 520, 1.0]), function (u, d, t) {
  var n = lerp(1.4, 6.8, clamp((u - .1) / (d - .9))), dn = u * 1.6, dy = Math.floor(dn) % 2, q = dn % 1, s = scalp(t, { gl: 1.02, glow: .35, oil: 1, pool: 1, lay: n, bg: dy ? "#8fa0c8" : "#f3dcc0" }), z = nk(u, 15, "سميكة");
  s += GG(lerp(60, 580, q), 215 - 70 * Math.sin(q * Math.PI), 1, dy ? circle(0, 0, 44, "#3c4668", false, 3.4) + '<path d="M9 -26 A27 27 0 1 0 24 14 A23 23 0 0 1 9 -26 Z" fill="#ffe08a"/>' : sunS(0, 0, 44, t));
  if (z > 0) s += op(ease(z), P_("M600 " + (SY - 6) + " V380 M582 " + (SY - 6) + " H616 M582 380 H616", RED, 9)) + tag("قشرة سميكة", 330, 330, z, RED, 44);
  return s;
});
// 16: الأدوات
shot(16, camMove([320, 560, 1.06], [320, 540, 1.0]), function (u, d, t) {
  head0(1); var s = xpaper("#cfe0e8") + facB(320, 500, 1.4, t, { m: "happy", tilt: 3 * Math.sin(t * 3) }) + R(-200, 740, 1040, 600, "#d9b98a", 4) + P_("M-200 800 H840 M-200 930 H840", "#b99258", 3);
  s += [-1, 1].map(function (z) { return E(320 + z * 170, 742, 34, 24, SKINB, 3); }).join("");
  return s + pbub(120, 800, (u - .1) / .3, oilB(0, 0, 1.05)) + pbub(318, 850, (u - .3) / .3, brushB(-60, 30, .62, -6)) + pbub(520, 800, (u - .5) / .3, shamB(0, 0, 1.05)) + qMark(530, 215, nk(u, 16, "إزاي"), t, 1.1);
});
// 17: الزيت
shot(17, camMove([320, 540, 1.0], [320, 560, 1.1]), function (u, d, t) {
  var a = nk(u, 17, "زيت"), v = nk(u, 17, "فازلين"), o = ease((u - .5) / 1.6), px = 330 + 70 * Math.cos(t * 4), py = 600 + 46 * Math.sin(t * 4), s = bg("#f3dcc0") + topH(320, 590, 1.36, t, { k: 1, oil: o });
  s += op(o, P_("M230 560 q30 -40 80 -40 M350 700 q40 -10 60 -46 M250 660 q14 24 40 30", "#fff6cf", 9));
  s += oilB(170, 250, .95, 128) + [0, 1, 2].map(function (i) { var q = wrap(t * 1.1 + i / 3, 0, 1); return op(q < .9 ? 1 : 0, GG(292, lerp(345, 540, q * q), .4, warnDrop("#f7cf62"))); }).join("") + fingM(px, py, .8, -14);
  return s + pbub(510, 260, v, vasJ(0, 0, 1.15)) + tag("شوية زيت أطفال", 320, 940, a, "#a8741a", 36);
});
// 18: الزيت بيطرّي القشور
shot(18, camMove([320, 540, 1.0], [320, 530, 1.2]), function (u, d, t) {
  var k = ease((u - .5) / 2.0), s = scalp(t, { gl: .85, oil: .8, pool: 1, lay: 5, soft: k, soak: 1 - ease((u - 2.2) / .8) * .6, bg: "#cfe0b8" });
  return s + pbub(165, 285, nk(u, 18, "شوية"), disc(84, "#f8f2e4", wallClock(0, 0, 74, t, 5))) + tag("بتطرى", 420, 285, nk(u, 18, "تطرى"), "#3c8247", 46) + tag("من غير استعجال", 320, 885, nk(u, 18, "تستعجليش"), BLUE, 36);
});
// 19: الفرشة
shot(19, camMove([320, 540, 1.0], [320, 560, 1.12]), function (u, d, t) {
  var st = cue(19, "سرّحيها"), v = clamp((u - st) / (d - st - .3)), fr = lerp(-1.2, .55, v), bx = 320 + 60 * Math.sin(t * 5), by = 590 + fr * 150, s = bg("#cfe0e8");
  s += topH(320, 590, 1.36, t, { k: 1, oil: .9, fx: 150, gone: function (x, y, i) { return (fr * 110 - (y - 28)) / 60 + (hash(i) - .5) * .8; } });
  s += brushB(bx, by + 22, 1.0, -8, { bend: 9 * Math.cos(t * 5) }) + G(bx + 330, by - 60, 1, "") + fingM(bx + 235, by - 62, .8, 6);
  return s + tag("بالراحة", 180, 215, nk(u, 19, "بالراحة"), "#3c8247", 46) + tag("فرشة ناعمة", 450, 215, nk(u, 19, "بفرشة"), BLUE, 38);
});
// 20: الشامبو والشطف
shot(20, camMove([320, 560, 1.06], [320, 540, 1.0]), function (u, d, t) {
  var r = cue(20, "واشطفيه"), w = clamp((u - r) / .5), k = clamp(u / .8) * (1 - ease((u - r - .2) / 1.0)), i, s = xpaper("#bfe0ea") + R(-200, 850, 1040, 500, "#f4f8f8", 4) + '<rect x="-200" y="872" width="1040" height="500" fill="#a9d6e6" stroke="' + INK + '" stroke-width="3"/>'; head0(.18);
  s += facB(320, 640, 1.7, t, { m: w > .3 ? "sleep" : "happy" }) + P_("M-60 " + f(890 + 4 * Math.sin(t * 3)) + " q40 -18 80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0", "#e4f5fa", 9);
  s += foam(320, 420, 180, 74, 52, k, t);
  if (w > 0) { s += "<g>"; for (i = 0; i < 5; i++) s += P_("M" + (384 + i * 5) + " " + (232 - i * 6) + " C" + (350 + i * 4) + " 280 " + (330 + i * 22) + " 300 " + f(200 + i * 60 + 6 * Math.sin(t * 8 + i)) + " 410 C" + (110 + i * 104) + " 470 " + (112 + i * 104) + " 600 " + (110 + i * 104) + " 880", i % 2 ? "#e4f5fa" : "#8fcbe0", 15, ' opacity="' + f(w * .85) + '" stroke-dasharray="60 14" stroke-dashoffset="' + f(-t * 420) + '"'); s += "</g>" + GG(470, 190, 1, PF("M-70 -80 H78 L58 86 H-50 Z", "#f0a48e", 3.8) + P_("M60 -40 C130 -50 130 50 52 44", INK, 20) + P_("M60 -40 C130 -50 130 50 52 44", "#f0a48e", 12) + E(4, -80, 74, 13, "#a9d6e6", 3.4) + P_("M-46 -40 L-34 60", "#fbd3c6", 8), -72 + 3 * Math.sin(t * 4)); }
  else s += GG(500, 225, 1, shamB(0, 0, .95, -112)) + [0, 1].map(function (j) { var q = wrap(t * 1.2 + j / 2, 0, 1); return GG(342, lerp(268, 340, q), .32, warnDrop("#9fd3c4")); }).join("");
  return s + tag("شامبو أطفال", 195, 200, w > 0 ? 0 : nk(u, 20, "بشامبو"), "#3c8247", 38) + tag("اشطفيه كويس", 430, 960, w > 0 ? nk(u, 20, "كويس") : 0, BLUE, 40);
});
// 21: بلاش
shot(21, camMove([320, 540, 1.0], [320, 540, 1.05]), function (u, d, t) {
  head0(.2); var a = nk(u, 21, "الصابون"), b = nk(u, 21, "وشامبو"), sh = 5 * Math.sin(t * 24), s = bg("#f3c8b8") + facB(320, 790, 1.35, t, { m: "worry", ly: -6 });
  s += pbub(170 + (a > 1.4 && a < 2.6 ? sh : 0), 330, a, soapB(0, 0, 1.25)) + noX(170, 325, 122, a - .9) + pbub(470 + (b > 1.4 && b < 2.6 ? sh : 0), 330, b, shamB(0, 0, 1.12, 0, 1)) + noX(470, 320, 140, b - .9);
  return s;
});
// 22: شعر على الفرشة، وبيطلع تاني
shot(22, camMove([320, 540, 1.04], [320, 540, 1.0]), function (u, d, t) {
  var g = cue(22, "هيطلعوا") - .2, k = ease((u - g) / .4), hl = lerp(.7, 2.1, ease((u - g - .2) / 1.1)), s = bg(k > .5 ? "#cfe0b8" : "#f3dcc0"); 
  s += op(1 - k, brushB(250, 540, 1.6, -10, { hairs: ease(nk(u, 22, "شعر")) }) + crust(290, 730, 190, 50, 27, 16, 1) + P_("M140 720 q60 -46 130 6 q50 40 130 -10 M200 780 q80 36 180 -14", BHAIR, 5) + tag("شوية شعر", 330, 260, nk(u, 22, "شعر"), "#8a5a34", 44));
  if (k > 0) s += op(k, topH(320, 580, 1.42, t, { k: 0, hairL: hl }) + sparkle(320, 560, t, k, 7, 190) + tag("هيطلعوا تاني", 320, 215, (k - .4) * 2, "#3c8247", 46));
  return s;
});
// 23: أوعي بضوافرك
shot(23, camMove([320, 540, 1.0], [320, 570, 1.16]), function (u, d, t) {
  var a = nk(u, 23, "تقشريها"), w = nk(u, 23, "تجرحي"), g = nk(u, 23, "ويتلوث"), sc = a > 0 && w < 1 ? 16 * Math.sin(t * 13) : 0, s = bg("#f3c8b8") + topH(320, 590, 1.4, t, { k: w > 0 ? .62 : .95, red: ease(w) * .8 });
  if (w > 0) s += op(ease(w), P_("M250 560 q50 26 90 70 M285 540 q50 26 84 66 M322 530 q44 20 70 56", "#a3201a", 15) + P_("M250 560 q50 26 90 70 M285 540 q50 26 84 66 M322 530 q44 20 70 56", "#e8412f", 9));
  if (g > 0) s += [[230, 500], [410, 520], [300, 690], [420, 680]].map(function (p, i) { return pbub(p[0], p[1], g - i * .3, germ(0, 0, .8, t, i)); }).join("");
  s += pinchH(338 + sc, 556 + sc * .6 - 60 * ease(w - .5), .98, -30) + (w <= 0 ? noX(320, 590, 190, a - .8) : "");
  return s + tag("أوعي!", 160, 220, nk(u, 23, "أوعي"), RED, 52);
});
// 24: كرري الخطوات
shot(24, camMove([320, 560, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var r = cue(24, "كرري"), k = lerp(.55, .06, ease((u - r) / (d - r - .4))), i, s = bg("#cfe0e8") + topH(320, 580, lerp(1.35, .92, ease((u - r + .5) / .5)), t, { k: u < r ? .55 : k, oil: .4 }), an = u > r ? (u - r) * 70 : 0, IC = [oilB(0, 12, .52), brushB(-26, 34, .4, -10), shamB(0, 12, .52)], AN = [-90, 30, 150];
  if (u > r - .2) { for (i = 0; i < 3; i++) { var A = (AN[i] + 34) * Math.PI / 180, B = (AN[i] + 86) * Math.PI / 180, R_ = 238, M_ = (A + B) / 2, p = clamp((u - r) / .5 - i * .2); s += op(p, P_("M" + f(320 + R_ * Math.cos(A)) + " " + f(580 + R_ * Math.sin(A)) + " Q" + f(320 + R_ * 1.1 * Math.cos(M_)) + " " + f(580 + R_ * 1.1 * Math.sin(M_)) + " " + f(320 + R_ * Math.cos(B)) + " " + f(580 + R_ * Math.sin(B)), ORANGE, 13)) + (p > .9 ? GG(320 + R_ * Math.cos(B), 580 + R_ * Math.sin(B), 1, PF("M-20 -20 L18 0 L-20 20 Z", ORANGE, 2.6), (B * 57.3) + 90) : ""); }
    IC.forEach(function (c, i) { var a = AN[i] * Math.PI / 180, z = 1 + .1 * Math.max(0, Math.sin(t * 3 - i * 2.1)); s += pbub(320 + 212 * Math.cos(a), 580 + 250 * Math.sin(a), (u - r + .2 - i * .18) / .3, G(0, 0, z, disc(84, "#f8f2e4", c))); }); }
  return s + tag("طبيعي", 320, 200, u > r - .3 ? 0 : nk(u, 24, "طبيعي"), "#3c8247", 50) + tag("بالراحة", 320, 930, nk(u, 24, "بالراحة"), BLUE, 42);
});
// 25: الهرمونات بتقل والقشرة بتروح
shot(25, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var h = 1 - ease((u - .5) / 2.0), c = cue(25, "والقشرة"), k = 1 - ease((u - c) / 2.2), n = Math.floor(clamp((u - c) / (d - c - .4)) * 3.99) + 1, i; head0(k, 0, lerp(1, 2, 1 - k));
  var s = xpaper("#cfe0b8") + '<circle cx="320" cy="560" r="420" fill="url(#glowW)"/>' + facB(320, 610, 1.75, t, { m: k < .4 ? "happy" : "calm", tilt: 2.5 * Math.sin(t * 2) });
  for (i = 0; i < 16; i++) { var p = i / 16 < h; if (p) s += hormD(320 + 268 * Math.cos(i * .3927 + t * .3), 560 + 300 * Math.sin(i * .3927 + t * .3), 15); }
  return s + tag("الهرمونات بتقل", 320, 175, u > c ? 0 : nk(u, 25, "الهرمونات"), HORM, 40) + pbub(130, 240, (u - c) / .3, G(0, 0, 1, calPage(0, 0, ar(n), 1) + T("شهر", 0, -48, 28, "#fff", 900))) + tag("بتروح لوحدها", 430, 215, nk(u, 25, "بتروح"), "#3c8247", 38);
});
// 26: علامات الدكتور
shot(26, camMove([320, 540, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var a = nk(u, 26, "ورم"), b = nk(u, 26, "نزف"), c = nk(u, 26, "وصلت"), e = ease((u - cue(26, "وريه") + .1) / .4), s = bg("#f3c8b8"); head0(1);
  s += pbub(172, 320, a, disc(132, "#f8f2e4", topH(0, 6, .58, t, { k: .5, red: .95, rk: .8 }) + E(0, 6, 40, 34, "#e8604c", 3))) + tag("ورم", 172, 480, a - .4, RED, 38);
  s += pbub(470, 320, b, disc(132, "#f8f2e4", topH(0, 6, .58, t, { k: .6, red: .4 }) + [0, 1, 2].map(function (i) { return GG(-30 + i * 32, 0 + (i % 2) * 34 + 6 * wrap(t + i / 3, 0, 1), .36, warnDrop("#c9241c")); }).join(""))) + tag("نزيف", 470, 480, b - .4, RED, 38);
  s += pbub(320, 725, c, disc(170, "#f8f2e4", GG(0, 26, 1.0, faceF(t, { m: "worry", spread: 1 })))) + tag("وصلت لوشه", 320, 925, c - .4, RED, 38);
  if (e > 0) { var S2 = floorBg(t, "#c3d8d6") + R(-300, -300, 1240, 1200, "#d5e6e4", 0) + line(-300, 900, 940, 900, INK, 3) + R(420, 200, 150, 180, "#f8f2e4", 3, 6) + R(483, 230, 24, 120, RED, 0) + R(435, 278, 120, 24, RED, 0) + R(275, 800, 360, 40, "#f8f2e4", 3.4, 8) + R(295, 840, 320, 190, "#8fb3b0", 3.4, 6), D = doctor(128, 700, t, { h1: [350, 575], h2: [362, 516], mood: "calm", tilt: 6 }); s += op(e, S2 + D.back + topB(455, 622, .94, t, { m: "calm" }) + D.front + tag("وريه للدكتور", 330, 165, e, BLUE, 42)); }
  return s;
});
// 27: ذكرى
shot(27, camMove([320, 540, 1.0], [320, 530, 1.05]), function (u, d, t) {
  var m = nk(u, 27, "ذكرى"), k = 1 - ease((u - cue(27, "بكرة")) / .6), i, s = rom(t); head0(k, 0, 1.8);
  s += mama4(185 + 5 * Math.sin(t * 1.4), 1030, 1.68, t, { stand: 1, smile: 1, hold: 1, pat: 1, babyG: upS(72, -392, .46, t) });
  for (i = 0; i < 4; i++) { var q = wrap(t * .4 + i / 4, 0, 1); s += op((1 - q) * (1 - k), heart(425 + 26 * Math.sin(i * 2 + t), 300 - q * 150, .7, "#e0605a")); }
  head0(1); return s + pbub(478, 770, m, GG(0, 0, 1, R(-118, -142, 236, 284, INK, 0, 6, ' opacity=".3" transform="translate(8 9)"') + R(-118, -142, 236, 284, WOOD, 4, 6) + R(-98, -122, 196, 200, "#cfe0e8", 3) + clipD("M-98 -122 H98 V78 H-98 Z", facB(0, 0, .66, t, { m: "happy" })) + T("أول شهوري", 0, 118, 31, INK, 900), 4 + 2 * Math.sin(t * 2)));
});
// 28: المتابعة
shot(28, camMove([320, 540, 1.0], [320, 530, 1.05]), function (u, d, t) {
  var lk = cue(28, "لايك") - .15, tap = cue(28, "وتابعنا") + .15, pr = u > tap, s = paper() + pageCard(t, pr, pop((u - .05) / .35)), hp = ease((u - tap + .6) / .5) - ease((u - tap - .3) / .6), hx = lerp(620, 470, hp), hy = lerp(900, 670, hp) + (Math.abs(u - tap) < .1 ? 8 : 0);
  if (hp > .01) s += hand(hx, hy, 1.1, -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap) / .3), 6, 170);
  s += likeIcon(130, 890, (u - lk) / .3, t);
  for (var i = 0; i < 3; i++) { var q = wrap(t * .7 + i / 3, 0, 1); s += op(ease((u - lk) / .3) * (1 - q), heart(130 + (i - 1) * 40, 830 - q * 120, .5, "#e0424b")); }
  return s;
});
