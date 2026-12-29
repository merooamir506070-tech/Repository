// ابنك بلع بطارية: مشهد لكل سطر. العالم 640×1045، ونص الكاميرا (320, 522)
function f2(n) { return n.toFixed(2); }
// 0: الطفل قاعد جنب الكنبة، الدنيا بتضلم، والبطارية بتلمع قدامه وهو بيمد إيده
shot(0, camMove([330, 560, 1.0], [345, 600, 1.16]), function (u, d, t) {
  var k = ease(u / 1.3), r = nk(u, 0, "معدن", .9), re = ease(r), BX = 480, BY = 870, s = paper();
  // الحيطة والشباك
  s += R(-300, -300, 1240, 900, "#dcc9a2", 0) + '<rect x="-300" y="-300" width="1240" height="900" fill="url(#hatch)" opacity=".25"/>';
  s += R(34, 60, 190, 270, "#f7e3a6", 4) + line(129, 60, 129, 330, INK, 4) + line(34, 190, 224, 190, INK, 4) + shape("M14 44 H66 C70 160 56 250 22 350 H6 Z", "#c9785a", true, 3) + shape("M244 44 H192 C188 160 202 250 236 350 H252 Z", "#c9785a", true, 3) + line(-4, 44, 262, 44, INK, 7);
  s += R(-300, 575, 1240, 22, "#c2a878", 2.6);
  // الأرضية والسجادة
  s += R(-300, 597, 1240, 700, "#b98a5a", 3); [660, 745, 850, 980].forEach(function (y, i) { s += line(-300, y, 940, y, "#8d6540", 2.4) + line(60 + i * 170, y, 40 + i * 180, y + 90, "#8d6540", 2.4); });
  s += shape("M-60 720 L640 700 L800 1010 L-200 1040 Z", "#b9c4b0", true, 3) + '<path d="M-38 742 L624 722 L752 988 L-160 1016 Z" fill="none" stroke="#c4532c" stroke-width="6" stroke-dasharray="26 16"/>';
  // الكنبة
  s += shape("M330 640 L760 700 L760 790 L330 690 Z", "#2c2521", false, 2) + R(362, 640, 26, 74, "#7b5232", 3) + R(586, 690, 30, 88, "#7b5232", 3);
  s += shape("M318 330 C318 296 350 286 384 286 L760 236 V520 L320 520 Z", SOFC, true, 3.4) + shape("M300 452 C300 420 330 412 360 414 L760 420 V560 L300 536 Z", "#86a8a2", true, 3.4) + shape("M300 532 L760 556 V716 L300 654 Z", SOFD, true, 3.4) + line(520, 422, 520, 546, INK, 3) + shape("M560 420 L604 300 L716 330 L690 424 Z", "#e2b23c", true, 3);
  // نور الشباك على الأرض
  s += op(.55 * (1 - k), '<path d="M40 760 L330 740 L450 940 L90 980 Z" fill="#ffe9a0"/>');
  // الطفل قاعد على السجادة، وإيده بتتمد للبطارية
  var br = Math.sin(t * 2.2) * 2, ln = 14 * re, SF = [232 + ln, 650 + br], SN = [104 + ln, 656 + br], fl = Math.sin(t * 9) * 3 * re;
  s += '<ellipse cx="190" cy="900" rx="230" ry="36" fill="' + INK + '" opacity=".22"/>';
  s += babyLeg([210, 836], [292, 812], [352, 838], ROMPD, 16, t);
  s += batt(BX, BY, 1.05, t, k);
  s += shape("M" + f(84 + ln) + " 612 C40 680 24 800 46 868 C90 904 230 906 276 862 C300 800 290 680 " + f(252 + ln) + " 612 C210 590 130 590 " + f(84 + ln) + " 612 Z", ROMP, true, 3.2);
  [680, 740, 800].forEach(function (y, i) { s += circle(196 + ln * (1 - i * .4), y, 7, BONE, false, 2.4); });
  s += babyLeg([112, 862], [196, 874], [270, 912], ROMP, 24, t);
  // الإيد الساندة، والإيد اللي بتتمد
  s += babyPalm(58, 868, .95, 84) + sleeve(SN, [58, 832], 74, 52, ROMP);
  var HW = [lerp(326, 388, re), lerp(706, 806 + fl, re)];
  s += babyPalm(HW[0] + 14, HW[1] + 12, 1, lerp(4, 34, re)) + sleeve(SF, HW, 74, 50, ROMP);
  // الضلمة، ومركزها نور البطارية
  s += '<defs><radialGradient id="nt" gradientUnits="userSpaceOnUse" cx="' + BX + '" cy="' + (BY - 40) + '" r="760"><stop offset="0" stop-color="#ffffff"/><stop offset=".2" stop-color="#d3ecff"/><stop offset=".5" stop-color="#7d9cc6"/><stop offset="1" stop-color="#30446c"/></radialGradient></defs><rect x="-600" y="-600" width="1840" height="2400" fill="url(#nt)" opacity="' + f(k * .96) + '" style="mix-blend-mode:multiply"/>';
  s += '<g style="filter:brightness(' + f2(1 - .2 * k) + ') saturate(' + f2(1 - .15 * k) + ')">' + babyBig(196 + ln * 1.6, 490 + br + 8 * re, 1.12, t, { look: [5, 7], blink: (u > .75 && u < .9) ? 1 : 0, open: ease(r * 1.4), lift: 8 * re, rot: 3 + 4 * re + Math.sin(t * 1.7) * 1.2 }) + "</g>";
  s += op(k * .5, glowC(BX, BY - 30, 210, "gB", 1));
  return s + qMark(520, 190, nk(u, 0, "تعملي"), t, 1.2);
});

// 1: البطارية شبه الزرار، وفين بنلاقيها
shot(1, camPush(320, 522, 1.0, 1.05), function (u, d, t) {
  var b = nk(u, 1, "الزرار،"), s = xpaper("#cfe0e8"), it = [["الريموت", 120, 760], ["والميزان", 320, 800], ["ولعب", 520, 760]], w = Math.cos(t * 1.6);
  s += glowC(320, 330, 300, "gG", .0) + '<circle cx="320" cy="330" r="230" fill="url(#glowW)"/>' + G(lerp(320, 210, ease(b)), 330 + 8 * Math.sin(t * 3), 1, '<g transform="scale(' + f2(lerp(1, .74 + .26 * Math.abs(w), .7)) + ' 1)">' + coin(0, 0, lerp(3.3, 2.5, ease(b))) + '</g>');
  s += pbub(460, 330, b, G(0, 0, 1, circle(5, 7, 96, INK, false, 0) + circle(0, 0, 96, "#d8605a", true, 3.6) + circle(0, 0, 74, "#e88078", false, 2.6) + [[-20, -20], [20, -20], [-20, 20], [20, 20]].map(function (q) { return circle(q[0], q[1], 10, "#5a201c", false, 2.4); }).join("") + P_("M-20 -20 L20 20 M20 -20 L-20 20", "#f8f2e4", 5), 10 * Math.sin(t * 2))) + (b > 0 ? T("=", 338, 354, 70, INK, 900) : "");
  s += pbub(120, 750, nk(u, 1, "الريموت"), card(-88, -160, 176, 320) + remote(0, -4, .5, 6)) ;
  s += pbub(320, 750, nk(u, 1, "والميزان"), card(-92, -160, 184, 320) + R(-72, -40, 144, 130, "#dfe9ee", 3, 14) + shape("M-80 -56 H80 L66 -34 H-66 Z", "#9fb6c0", true, 3) + digital(0, 30, .84, "2.4") + circle(-18, -78, 22, "#d8605a", true, 2.6) + circle(20, -76, 20, "#d8605a", true, 2.6));
  s += pbub(520, 750, nk(u, 1, "ولعب"), card(-88, -160, 176, 320) + G(0, 14 - 6 * Math.abs(Math.sin(t * 6)), 1, R(-46, -34, 92, 92, "#6aa35a", 3, 12) + R(-38, -100, 76, 60, "#e2b23c", 3, 12) + circle(-15, -72, 9, Math.sin(t * 9) > 0 ? "#ff5a3a" : "#fff", false, 2.4) + circle(15, -72, 9, Math.sin(t * 9) > 0 ? "#fff" : "#ff5a3a", false, 2.4) + line(0, -100, 0, -122, INK, 4) + circle(0, -126, 7, RED, false, 2) + R(-40, 58, 26, 26, "#4a4f57", 2.6, 4) + R(14, 58, 26, 26, "#4a4f57", 2.6, 4) + R(-66, -22, 20, 54, "#e2b23c", 2.6, 8) + R(46, -22, 20, 54, "#e2b23c", 2.6, 8)));
  return s;
});
// 2: بريئة، وبعدين بتحرق في ساعتين
shot(2, camMove([320, 522, 1.0], [320, 510, 1.06]), function (u, d, t) {
  var b = cue(2, "تحرق"), k = ease((u - b + .1) / .4), h = nk(u, 2, "ساعتين"), s = xpaper(k > .5 ? "#f0907c" : "#cfe0b8");
  s += op(1 - k, G(320, 520 + 10 * Math.sin(t * 4), 1, coin(0, 0, 4).replace(/<text[\s\S]*?<\/text>/, "") + P_("M-70 -20 q20 -26 40 0 M30 -20 q20 -26 40 0", INK, 9) + P_("M-50 30 Q0 84 50 30", INK, 9) + '<circle cx="-86" cy="18" r="20" fill="#ee8f7a" opacity=".6"/><circle cx="86" cy="18" r="20" fill="#ee8f7a" opacity=".6"/>') + sparkle(320, 520, t, 1, 7, 230));
  if (k > 0) { var fl = busEso(.42), X = 238, Y = 660; s += op(k, babyBust(X, Y, 1.12, t, { bat: .42, red: 1, sad: 1 }) + flame(X - 34, Y + fl[1] * 1.12 - 30, .8, t) + flame(X, Y + fl[1] * 1.12 - 40, 1.05, t + 1) + flame(X + 34, Y + fl[1] * 1.12 - 30, .8, t + 2) + coin(X, Y + fl[1] * 1.12, .92)); }
  return s + pbub(510, 190, h, disc(92, "#f8f2e4", wallClock(0, 0, 80, t, 9))) + tag("ساعتين بس!", 480, 540, h - .3, RED, 38);
});
// 3: ازاي؟
shot(3, camMove([320, 540, 1.0], [330, 500, 1.1]), function (u, d, t) {
  var s = lounge(t, { nosofa: 1 }) + mama4(210, FYT + 20, 1.36, t, { stand: 1, worry: 1, hand: [112, -430] }), k = nk(u, 3, "حتة");
  s += coin(210 + 118 * 1.36, FYT + 20 - 448 * 1.36, .5) + trailDots(385, 290, 425, 270, (u - .1) / .3) + pbub(500, 250, k, disc(112, "#f8f2e4", coin(0, 0, 2) ));
  s += pbub(500, 470, nk(u, 3, "سخنة"), G(0, 0, 1, card(-108, -96, 216, 192) + thermo(-50, 34, .5, .18, t, BLUE) + T("مش", 38, -10, 40, BLUE, 900) + T("سخنة", 38, 38, 40, BLUE, 900)));
  return s + qMark(96, 130, nk(u, 3, "إزاي"), t, 1) + qMark(520, 690, nk(u, 3, "كل"), t + 1, .9);
});
// 4–5: نفس الطفل الشفاف
shot(4, camMove([320, 500, 1.0], [320, 600, 1.16]), function (u, d, t) {
  var w = nk(u, 4, "ضيق."), p = wrap(u / 1.7, 0, 1), s = xpaper("#f3dcc0") + babyBust(320, 620, 1.14, t, { food: p, open: p < .15 ? 1 : .0 });
  s += lb(330, 540, 520, 420, "المريء", RED, ease(nk(u, 4, "المريء", .7)), 38) + lb(400, 830, 520, 930, "المعدة", OLIVE, ease(nk(u, 4, "للمعدة،", .7)), 36);
  if (w > 0) s += arrow(210, 660, 288, 660, ORANGE, 9, ease(w)) + arrow(430, 660, 352, 660, ORANGE, 9, ease(w)) + tag("ضيق", 150, 730, w, ORANGE, 42);
  return s;
});
shot(5, camMove([320, 560, 1.1], [320, 570, 1.24]), function (u, d, t) {
  var a = cue(5, "تقف"), l = nk(u, 5, "وتلزق"), p = lerp(0, .42, ease(u / (a + .2))), s = xpaper("#f3c8b0") + babyBust(320, 620, 1.14, t, { bat: p, red: ease((u - a) / .4), lift: 6, open: u < .4 ? 1 : 0, sad: u > a });
  if (l > 0) { var y = 620 + busEso(.42)[1] * 1.14; s += [-1, 1].map(function (z) { return arrow(320 + z * 150, y, 320 + z * 52, y, RED, 10, ease(l)); }).join("") + tag("لزقت!", 320, y + 130, l, RED, 36); }
  return s;
});
// 6–8: نفس القطاع المكبّر
shot(6, camMove([320, 540, 1.2], [320, 540, 1.0]), function (u, d, t) {
  var c = nk(u, 6, "الكهربا"), s = tubeSec(t, { cur: ease(c), burn: .12 * ease(c) });
  return s + lb(212, 420, 150, 220, "جدار مبلول", BLUE, c > 0 ? 0 : ease(nk(u, 6, "المبلول،")), 36) + (c > 0 ? tag("كهربا!", 320, 230, c, ORANGE, 48) : "");
});
shot(7, camMove([320, 540, 1.0], [320, 540, 1.1]), function (u, d, t) {
  var c = clamp((u - cue(7, "بتكوّن")) / 1), z = nk(u, 7, "مسلّك"), s = tubeSec(t, { cur: 1 - .5 * c, cau: c, burn: .15 + .15 * c });
  s += lb(452, 480, 470, 250, "مادة كاوية", "#4f7d12", ease(nk(u, 7, "مادة")), 38);
  return s + pbub(186, 836, z, disc(128, "#f8f2e4", R(-52, -62, 104, 156, "#d8605a", 3.4, 14) + R(-26, -106, 52, 46, "#3a4148", 3.2, 6) + R(-42, -30, 84, 84, "#f8f2e4", 2.4, 6) + T("مسلّك", 0, 2, 28, INK, 900) + G(0, 32, .36, warnSign(0, 0, 1, t))));
});
shot(8, camMove([320, 540, 1.1], [320, 540, 1.0]), function (u, d, t) {
  var b = ease(u / 2.2), s = tubeSec(t, { cur: .5, cau: 1, burn: .3 + .7 * b }), y = 540;
  s += tag("بيتحرق!", 320, 150, nk(u, 8, "بيتحرق،"), RED, 50);
  s += pbub(140, 880, nk(u, 8, "سليمة،"), disc(108, "#f8f2e4", coin(0, -22, 1.3) + T("سليمة", 0, 74, 38, GRN, 900)));
  return s + pbub(500, 880, nk(u, 8, "قديمة"), disc(108, "#f8f2e4", coin(0, -22, 1.3).replace(/#e6e9ea|#cfd3d6/g, "#b09a78") + P_("M-30 -46 l14 16 l-10 12 M22 6 l-12 -12", INK, 3.4) + T("قديمة", 0, 74, 38, "#8a6a3a", 900)));
});
// 9: بيلعب عادي والبطارية جواه
function nursery(t) { return lounge(t, { nosofa: 1 }) + shape("M-60 880 L700 870 L800 1100 L-160 1110 Z", "#b9c4b0", true, 3); }
shot(9, camMove([320, 560, 1.0], [310, 600, 1.12]), function (u, d, t) {
  var k = ease(nk(u, 9, "ما")), h = 26 * Math.abs(Math.sin(t * 5)), s = nursery(t);
  s += babySit(230, 920, 1.05, t, { bat: 1, handF: [190, -90 - h], open: .4 + .6 * Math.abs(Math.sin(t * 2)), blink: Math.sin(t * 1.3) > .96 ? 1 : 0, look: [5, 6] });
  s += R(420, 900, 92, 86, "#6aa35a", 3.2, 8) + T("ب", 466, 962, 56, "#fff", 900) + R(520, 904, 86, 82, "#d8605a", 3.2, 8) + T("ا", 563, 964, 56, "#fff", 900) + G(470, 856 - h, 1, R(-42, -42, 84, 84, "#46698a", 3.2, 8) + T("ت", 0, 20, 54, "#fff", 900), 6 * Math.sin(t * 5));
  return s + tag("مش بيشتكي!", 440, 270, k, ORANGE, 42) + lb(198, 762, 480, 620, "لسه جواه", RED, ease(nk(u, 9, "يشتكيش", .8)), 36);
});
// 10: ريالة، كحة، رفض أكل، وفاكراه برد
shot(10, camMove([320, 560, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var r = nk(u, 10, "يريّل"), c = nk(u, 10, "ويكح"), e = nk(u, 10, "ويرفض"), z = nk(u, 10, "فتفتكريه"), co = c > 0 && e <= 0, pu = ease(e), s = nursery(t);
  s += R(420, 838, 260, 24, WOOD, 3.2, 5) + R(560, 862, 24, 180, WOOD, 3) + G(500 + 46 * pu, 836, 1, E(0, -6, 76, 20, "#f8f2e4", 3) + shape("M-50 -12 C-40 -54 40 -54 50 -12 Z", "#e2b23c", true, 3) + circle(-12, -36, 9, "#6aa35a", false, 2) + circle(16, -32, 8, "#d8605a", false, 2), 8 * pu);
  s += babySit(230, 920, 1.05, t, { sad: !co, open: co ? .6 + .4 * Math.sin(t * 20) : 0, shake: co ? 1 : e > 0 && z <= 0 ? .8 : 0, drool: r > 0, bat: 1, handF: [lerp(130, 206, pu), lerp(-90, -120, pu)], rf: lerp(20, -10, pu) });
  if (co) for (var i = 0; i < 4; i++) { var p = wrap(t * 1.8 + i / 4, 0, 1); s += op(1 - p, P_("M" + f(350 + p * 90) + " " + f(600 + (i - 1.5) * 26 * (1 + p)) + " l34 " + f((i - 1.5) * 8), BLUE, 7)); }
  s += tag("ريالة", 510, 130, r, BLUE, 38) + tag("كحة", 520, 215, c, BLUE, 38) + tag("رافض الأكل", 480, 302, e, ORANGE, 36);
  if (z > 0) s += pbub(180, 190, z, G(0, 0, 1, cloud(0, 0, 1.4, thermo(-38, 30, .34, .7, t, RED) + T("دور", 22, -8, 34, INK, 900) + T("برد؟", 22, 28, 34, INK, 900), 1))) + noX(180, 190, 92, (u - cue(10, "برد.") - .05) / .3);
  return s;
});
// 11: لقت الريموت فاضي
shot(11, camMove([320, 540, 1.0], [320, 540, 1.06]), function (u, d, t) {
  var g = nk(u, 11, "اتحركي"), k = ease(g), s = lounge(t, { nosofa: 1 }), sh = nk(u, 11, "شك");
  if (k < 1) s += op(1 - k, mama4(170, FYT + 20, 1.22, t, { stand: 1, worry: 1, hand: [90, -330] }) + pbub(424, 540, (u - .05) / .3, disc(176, "#f3e2b8", remote(-40, 14, .55, -8, { back: 1, open: 1, empty: 1 }))) + (sh > 0 ? G(440, 250, 1, cloud(0, 0, 1.2, coin(-24, 4, .8) + T("؟", 40, 24, 66, ORANGE, 900), sh)) : ""));
  if (k > 0) { var w = lerp(60, 250, ease((u - cue(11, "اتحركي")) / 2)); s += op(k, momHold(w, FYT + 20, 1.2, t, { worry: 1, walk: t * 10, bsad: 0 }) + [0, 1, 2, 3].map(function (i) { return line(w - 190 - 16 * i, 470 + i * 100, w - 110 - 16 * i, 470 + i * 100, BLUE, 7); }).join("")); }
  return s + pbub(480, 160, nk(u, 11, "فورًا"), G(0, 0, 1 + .04 * Math.sin(t * 12), disc(108, RED, T("فورًا!", 0, 20, 58, "#fff", 900)))) + (nk(u, 11, "تستنيش") > 0 ? tag("ما تستنيش!", 450, 322, nk(u, 11, "تستنيش"), ORANGE, 38) : "");
});
// 12: الطوارئ، أو الإسعاف
shot(12, camPush(320, 540, 1.0, 1.04), function (u, d, t) {
  var a = cue(12, "أو") - .1, k = ease((u - a) / .35), w = lerp(-60, 170, clamp(u / a)), s = floorBg(t, "#d9cdb2") + glowDefs() + R(340, 300, 420, FY - 300, "#f8f2e4", 3.4, 6) + R(320, 266, 460, 44, "#c9d6d2", 3) + R(364, 350, 256, 92, RED, 3, 10) + T("طوارئ", 492, 414, 66, "#fff", 900) + R(410, 510, 180, FY - 510, "#9fc0cc", 3) + line(500, 510, 500, FY, INK, 3) + G(560, 214, 1, R(-44, -44, 88, 88, "#fff", 3, 8) + R(-9, -30, 18, 60, RED, 0) + R(-30, -9, 60, 18, RED, 0));
  s += momHold(w, FY + 16, 1.12, t, { worry: 1, walk: t * 11 });
  if (k > 0) s += op(k, xpaper("#d6c2c2") + R(-600, 906, 1840, 400, "#8d8778", 3) + [0, 1, 2, 3, 4].map(function (i) { return R(wrap(i * 180 - t * 300, -200, 700), 990, 90, 12, "#f8f2e4", 0); }).join("") + ambulance(lerp(-260, 250, ease((u - a) / .9)), 850, 1.35, t)) + pbub(430, 350, (u - a - .15) / .35, phoneN(0, 0, 1.25, t, 1));
  return s;
});
// 13: أوعي ترجعيه
shot(13, camMove([320, 540, 1.0], [320, 520, 1.1]), function (u, d, t) {
  var k = ease(u / .5), s = xpaper("#f0b8a8") + babyBust(250, 700, 1.3, t, { sad: 1, bat: .42, red: .6, look: [8, 4] });
  s += fing(lerp(560, 330, k) + 6 * Math.sin(t * 6), 372, .95, 6);
  return s + noX(436, 380, 94, nk(u, 13, "ترجّعيه."));
});
// 14: تلات ممنوعات
shot(14, camPush(320, 522, 1.0, 1.04), function (u, d, t) {
  var s = xpaper("#f0b8a8"), w = 5 * Math.sin(t * 3), it = [["أكل", "أكل", E(0, 34, 104, 28, "#f8f2e4", 3) + shape("M-70 26 C-60 -44 60 -44 70 26 Z", "#e2b23c", true, 3) + circle(-20, -8, 14, "#6aa35a", false, 2.4) + circle(22, -4, 13, "#d8605a", false, 2.4)], ["مية", "مية", shape("M-48 -70 H48 L38 62 H-38 Z", "#f4fbff", false, 3.2) + '<path d="M-44 ' + f(-30 + w) + ' Q0 ' + f(-30 - w) + ' 44 ' + f(-30 + w) + ' L36 58 H-36 Z" fill="#8cc4e6"/>'], ["لبن.", "لبن", R(-40, -46, 80, 112, "#fffdf6", 3.2, 16) + R(-34, -72, 68, 28, "#46698a", 3, 6) + shape("M-20 -72 C-20 -98 -8 -96 -7 -112 H7 C8 -96 20 -98 20 -72 Z", "#e8b88f", false, 3) + [0, 1, 2].map(function (i) { return line(12, -20 + i * 24, 34, -20 + i * 24, INK, 3); }).join("")]];
  it.forEach(function (q, i) { var k = nk(u, 14, q[0]), y = 200 + i * 310; s += pbub(320, y, (u - .05 - i * .1) / .3, card(-260, -132, 520, 264) + G(-110, 6, 1.25, q[2]) + T(q[1], 120, 98, 48, RED, 900) + noX(120, -38, 54, k)); });
  return s;
});
// 15: العسل وشروطه
shot(15, camMove([320, 522, 1.06], [320, 522, 1.0]), function (u, d, t) {
  var k = ease((u - cue(15, "لو") + .2) / .5), s = xpaper("#f6e3a8") + '<circle cx="320" cy="' + f(lerp(500, 250, k)) + '" r="300" fill="url(#glowW)"/>' + honeyJar(320, lerp(500, 250, k), lerp(1.9, 1.1, k) + .02 * Math.sin(t * 4), t) + sparkle(320, lerp(500, 250, k), t, 1, 7, lerp(280, 190, k));
  [["كمّل", "كمّل سنة"], ["وبيبلع", "بيبلع عادي"], ["اتناشر", "أقل من ١٢ ساعة"]].forEach(function (q, i) { var c = nk(u, 15, q[0]), y = 520 + i * 170; s += pbub(320, y, c, card(-270, -66, 540, 132) + T(q[1], 60, 18, 50, INK, 900)) + check(120, y, c - .5); });
  return s + (k < .2 ? tag("الاستثناء الوحيد", 320, 170, nk(u, 15, "الوحيد"), "#b06a12", 44) : "");
});
// 16: معلقتين كل عشر دقايق في العربية
shot(16, camPush(320, 522, 1.0, 1.05), function (u, d, t) {
  var a = cue(16, "معلقتين"), q = Math.sin(clamp((u - .2) / 2.4) * Math.PI * 2 - 1.57) * .5 + .5, s = xpaper("#cfe0e8"), v = "";
  for (var i = 0; i < 4; i++) { var x = wrap(i * 260 - t * 340, -200, 840); v += R(x, 150 + (i % 2) * 50, 130, 300, ["#c9b18a", "#b9c4b0", "#d9a08a", "#a9bcc9"][i], 3) + R(x + 24, 190 + (i % 2) * 50, 32, 40, "#f8f2e4", 2) + R(x + 74, 190 + (i % 2) * 50, 32, 40, "#f8f2e4", 2); }
  s += R(-200, -100, 1100, 1300, "#6f7f8a", 0) + clipD("M40 90 H600 Q620 90 620 120 V420 H20 V120 Q20 90 40 90 Z", R(0, 60, 660, 380, "#cfe6f2", 0) + v + R(0, 390, 660, 60, "#8d8778", 0)) + '<path d="M40 90 H600 Q620 90 620 120 V420 H20 V120 Q20 90 40 90 Z" fill="none" stroke="' + INK + '" stroke-width="9"/>' + R(-200, 420, 1100, 20, "#56646e", 3);
  s += R(0, 470, 430, 640, "#46698a", 3.6, 60) + babySit(230, 920 + 4 * Math.sin(t * 13), 1.02, t, { noSh: 1, open: q > .55 ? 1 : .2, look: [7, 3], handF: [110, -80], rf: 30 }) + P_("M80 620 L300 900", "#2f3a44", 26);
  var hx = lerp(560, 322, q), hy = lerp(690, 616, q); s += G(hx + 150, hy + 40, 1, limb3([[20, 6], [130, 80], [260, 190]], SWT, 56) + circle(8, 0, 30, SKINB, false, 3)) + spoon(hx, hy, .86, 12, 1, t);
  s += tag("معلقتين صغيرين", 440, 930, u > cue(16, "وبالكتير") - .1 ? 0 : nk(u, 16, "معلقتين"), "#b06a12", 34);
  s += pbub(520, 240, nk(u, 16, "عشر"), disc(108, "#f8f2e4", clockC(0, 0, 96, clamp((u - cue(16, "عشر")) / 1.2) / 6 + .001, t, "#eda521") + T("١٠ دقايق", 0, 52, 32, RED, 900)));
  var m = nk(u, 16, "وبالكتير"); if (m > 0) s += pbub(320, 850, m, card(-270, -64, 540, 128) + [0, 1, 2, 3, 4, 5].map(function (i) { var on = u > cue(16, "وبالكتير") + i * .13; return G(215 - i * 86, 8, .62, on ? spoon(0, 0, 1, -60, 1, t) : ""); }).join("")) + tag("٦ مرات بالكتير", 320, 965, nk(u, 16, "ست"), RED, 38);
  return s;
});
// 17: بيغلف، بس مش علاج
shot(17, camMove([320, 540, 1.12], [320, 540, 1.0]), function (u, d, t) {
  var h = ease((u - .1) / 1.4), m = nk(u, 17, "مش"), l = nk(u, 17, "فما"), s = tubeSec(t, { honey: h, burn: .55 - .25 * h, cur: .5 * (1 - h) });
  if (h < 1) s += dropS(320, lerp(-40, 380, ease(u / .8)), 2, "#eda521");
  s += tag("بيغلّف البطارية", 320, 220, m > 0 ? 0 : nk(u, 17, "البطارية"), "#b06a12", 40);
  s += m > 0 ? G(320, 220, 1, tag("مش علاج!", 0, 0, m, RED, 56), -5) : "";
  return s + pbub(480, 850, l, disc(120, "#f8f2e4", wallClock(0, 0, 106, t, 9))) + tag("ما تتأخريش", 230, 930, nk(u, 17, "تتأخريش"), RED, 38);
});
// 18: العلبة في الشنطة
shot(18, camPush(320, 540, 1.0, 1.06), function (u, d, t) {
  var a = cue(18, "خديها"), k = ease((u - a + .1) / .7), z = nk(u, 18, "واحدة"), s = xpaper("#d6e2ea"), pk = R(-96, -140, 192, 270, "#f2c14e", 3.4, 12) + circle(0, -112, 13, "#d6e2ea", false, 2.8) + T("CR2032", 0, -56, 38, INK, 900) + circle(0, 38, 64, "#f8f2e4", false, 2.8) + coin(0, 38, 1.25);
  s += R(-300, 930, 1240, 300, WOOD, 3.4) + P_("M206 640 C206 470 434 470 434 640", "#6f3349", 22) + shape("M130 640 H510 L540 940 H100 Z", "#6f3349", true, 3.6);
  s += G(lerp(210, 320, k), lerp(340, 660, k) + 8 * Math.sin(t * 3) * (1 - k), lerp(1.15, .8, k), pk, -6 + 6 * k);
  if (z > 0) s += pbub(lerp(480, 360, k), lerp(360, 640, k), z, coin(0, 0, lerp(1.7, .9, k))) + op(1 - k, T("أو زيها", 480, 480, 42, INK, 900));
  s += shape("M112 720 H528 L540 940 H100 Z", "#8e4a63", true, 3.8) + R(280, 760, 80, 56, "#e2b23c", 3.2, 8);
  return s + tag("خديها معاكي", 320, 170, nk(u, 18, "خديها"), GRN, 44);
});
// 19: قولي من أول كلمة
shot(19, camMove([320, 540, 1.0], [320, 520, 1.05]), function (u, d, t) {
  var a = nk(u, 19, "ابني"), x = nk(u, 19, "أشعة"), P = lerpPose(POSE.STAND, POSE.REACH, .7 + .2 * Math.sin(t * 3)), s = clinic(t, 1);
  s += doc(520, FYT + 12 - 96 * 2.75, 2.75, t, P, { flip: 1 }) + momHold(130, FYT + 20, 1.12, t, { worry: 1, bsad: 1 });
  s += pbub(220, 190, a, shape("M-190 -92 H190 V72 H-60 L-100 126 L-104 72 H-190 Z", "#fff", false, 3.6) + T("ابني بلع", 62, -16, 46, INK, 900) + T("بطارية!", 62, 42, 50, RED, 900) + coin(-118, -8, 1.25));
  return s + pbub(352, 745, x, G(0, 0, .85, xray(0, 0, 230, 270, t, 1, 1))) + tag("أشعة حالًا!", 352, 900, x - .6, BLUE, 34);
});
// 20: عملة ولا بطارية
shot(20, camPush(320, 522, 1.0, 1.05), function (u, d, t) {
  var b = nk(u, 20, "بس"), r = nk(u, 20, "الحلقة"), s = dark("#24313a") + glowDefs();
  s += pbub(170, 330, u / .3, G(0, 0, 1.04, xray(0, 0, 260, 330, t, 0, 0))) + pbub(470, 330, u / .3, G(0, 0, 1.04, xray(0, 0, 260, 330, t, 1, ease(r))));
  s += tag("عملة", 166, 560, nk(u, 20, "العملة،"), INK, 42) + tag("بطارية", 474, 560, b, RED, 42);
  s += pbub(166, 780, nk(u, 20, "العملة،"), circle(0, 0, 118, "#f4fbff", false, 4)) + pbub(474, 780, b, circle(0, 0, 118, "#f4fbff", false, 4) + '<circle r="94" fill="none" stroke="#3f5663" stroke-width="11"/>' + op(ease(r), '<circle r="94" fill="none" stroke="#ff6a3a" stroke-width="' + f(13 + 4 * Math.sin(t * 7)) + '"/>'));
  return s + (r > 0 ? tag("حلقة جوه الحرف", 400, 955, r, ORANGE, 38) : "");
});
// 21: المنظار
shot(21, camMove([320, 540, 1.04], [320, 520, 1.0]), function (u, d, t) {
  var g = cue(21, "تطلع"), dn = ease(u / g), up = ease((u - g - .15) / (d - g - .15)), by = lerp(560, -160, up), ty = lerp(-160, 330, dn) - 720 * up, s = tubeSec(t, { by: by, nobat: 1, burn: 0 });
  s += [-1, 1].map(function (z) { return glowC(320 + z * 130, 560, 130, "gR", .7) + E(320 + z * 122, 560, 15, 74, "#6a2420", 3); }).join("") + glowC(320, ty + 120, 210, "gB", 0) + coin(320, by, 2.85);
  s += '<path d="M320 ' + f(ty + 30) + ' L170 ' + f(ty + 330) + ' H470 Z" fill="#fff6c9" opacity=".16"/>' + R(276, ty - 900, 88, 930, "#23262b", 3.6, 24) + P_("M296 " + f(ty - 860) + " V" + f(ty), "#5a626b", 7) + E(320, ty + 28, 44, 14, "#6d7780", 3) + circle(304, ty + 28, 7, "#fff6c9", false, 2);
  s += P_("M320 " + f(ty + 30) + " V" + f(ty + 78) + " M320 " + f(ty + 78) + " L" + f(320 - 40 + 14 * dn) + " " + f(ty + 134) + " L306 " + f(ty + 158) + " M320 " + f(ty + 78) + " L" + f(320 + 40 - 14 * dn) + " " + f(ty + 134) + " L334 " + f(ty + 158), INK, 13) + P_("M320 " + f(ty + 30) + " V" + f(ty + 78) + " M320 " + f(ty + 78) + " L" + f(320 - 40 + 14 * dn) + " " + f(ty + 134) + " L306 " + f(ty + 158) + " M320 " + f(ty + 78) + " L" + f(320 + 40 - 14 * dn) + " " + f(ty + 134) + " L334 " + f(ty + 158), "#cfd3d6", 7);
  return s + tag("منظار", 130, 200, (u - .5) / .3, BLUE, 42) + tag("فورًا!", 500, 900, nk(u, 21, "فورًا."), RED, 50);
});
// 22: علامات الخطر بعد ما تطلع
shot(22, camPush(320, 540, 1.0, 1.05), function (u, d, t) {
  var b = nk(u, 22, "دم"), c = nk(u, 22, "أسود،"), g = nk(u, 22, "ارجعي"), s = nursery(t) + babySit(230, 930, 1.05, t, { sad: b > 0, blink: b <= 0 && Math.sin(t * 2) > .9 ? 1 : 0, handF: [40, -90], rf: 70 });
  s += pbub(500, 300, b, disc(98, "#f8f2e4", G(0, -14, .9, warnDrop("#c8232c")) + T("دم", 0, 78, 38, RED, 900))) + pbub(506, 550, c, disc(98, "#f8f2e4", shape("M-52 26 C-60 0 -36 -6 -34 -18 C-34 -36 -14 -38 -10 -54 C10 -44 26 -34 24 -16 C46 -14 58 8 48 26 Z", "#1f1a18", false, 3.4) + P_("M-26 8 q10 6 22 4", "#6a5f58", 5) + T("أسود", 0, 72, 38, INK, 900)));
  return s + (g > 0 ? G(190, 200, 1 + .04 * Math.sin(t * 12), G(0, 0, 1, pbub(0, 0, g, card(-150, -84, 300, 168, RED) + T("ارجعي", 0, -8, 50, "#fff", 900) + T("الطوارئ!", 0, 52, 52, "#fff", 900)))) : "");
});
// 23: اقفلي الغطا بمسمار أو لزق
shot(23, camPush(320, 540, 1.0, 1.05), function (u, d, t) {
  var a = cue(23, "واتأكدي"), k = ease((u - a) / .5), m = cue(23, "بمسمار"), z = cue(23, "لزق."), sc = u > a + .5 ? (u - a) * 420 : 0, s = xpaper("#cfe0b8");
  if (k < 1) { s += op(1 - k, lounge(t, { nosofa: 1 }) + mama4(150, FYT + 20, 1.2, t, { stand: 1, hand: [96, -340] }) + [[330, 330, "الريموت"], [510, 480, "الميزان"], [380, 690, "اللعب"]].map(function (q, i) { return pbub(q[0], q[1], (u - .5 - i * .45) / .3, disc(92, "#f8f2e4", i === 0 ? remote(0, 0, .28, 14) : i === 1 ? R(-58, -8, 116, 60, "#dfe9ee", 3, 10) + shape("M-62 -24 H62 L52 -6 H-52 Z", "#9fb6c0", true, 3) + digital(0, 24, .56, "2.4") : G(0, 12, .8, R(-46, -34, 92, 80, "#6aa35a", 3, 12) + R(-38, -92, 76, 54, "#e2b23c", 3, 12) + circle(-15, -66, 8, "#ff5a3a", false, 2) + circle(15, -66, 8, "#fff", false, 2)))) + pbub(q[0] + 66, q[1] - 66, (u - .9 - i * .45) / .3, G(0, 0, .8, circle(0, 0, 34, "#d6ecf6", false, 7) + line(24, 24, 58, 58, INK, 13))); }).join("")); }
  if (k > 0) {
    var tp = clamp((u - z + .15) / .35), v = xpaper("#cfe0b8") + remote(250, 560, 1.35, 0, { back: 1, open: 1 - ease((u - a) / .7), screw: sc });
    var sy = 560 + 116 * 1.35 + (u > z - .2 ? 500 * ease((u - z + .2) / .3) : 0);
    v += G(250, sy, 1.1, '<g transform="translate(0 ' + f(2 * Math.sin(t * 30)) + ')">' + R(-8, 6, 16, 150, "#cfd3d6", 3, 3) + shape("M-10 14 L0 -4 L10 14 Z", "#cfd3d6", false, 2.6) + R(-30, 150, 60, 190, ORANGE, 3.4, 18) + line(-10, 170, -10, 320, "#8c3a1c", 5) + line(10, 170, 10, 320, "#8c3a1c", 5) + '</g>', -24);
    if (tp > 0) v += remote(250, 560, 1.35, 0, { back: 1, open: 0, screw: sc, tape: tp });
    s += op(k, v) + tag("مسمار", 500, 330, nk(u, 23, "بمسمار"), ORANGE, 44) + tag("أو لزق", 500, 450, nk(u, 23, "لزق."), "#b06a12", 44) + check(500, 200, (u - z - .1) / .3);
  }
  return s;
});
// 24: المتابعة
shot(24, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var tap = cue(24, "وتابعنا") + .25, lk = cue(24, "لايك"), pr = u > tap, s = paper() + pageCard(t, pr, pop((u + .1) / .4)), hp = ease((u - (tap - .7)) / .6) - ease((u - (tap + .3)) / .6), hx = lerp(600, 470, hp), hy = lerp(900, 728, hp) + (Math.abs(u - tap) < .1 ? 8 : 0);
  if (hp > .01) s += hand(hx, hy, 1.1, -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap) / .4), 6, 170);
  s += likeIcon(130, 890, (u - lk) / .3, t);
  for (var i = 0; i < 3; i++) { var q = wrap(t * .7 + i / 3, 0, 1); s += op(ease((u - lk) / .3) * (1 - q), heart(130 + (i - 1) * 40, 830 - q * 120, .5, "#e0424b")); }
  return s;
});
