// ليه الانتصاب بيحصل أثناء النوم: مشهد لكل سطر (0 لـ23). العالم 640×1045، والكاميرا [x, y, zoom] والنص (320, 522)
// 0: على ترتيب لقطة المرجع: قريبة على الشباك بالليل، الكاميرا تبعد والدنيا تصبّح، المنبه يرن، والراجل يفتح عينيه وهو على ضهره و«!»
//    الأوضة معكوسة هنا (الراس والمنبه شمال، والشباك يمين)
shot(0, function (u, d) { var a = ease((u - 0.3) / 2.1), b = ease((u - 3.3) / 1.7); return [lerp(lerp(455, 292, a), 262, b), lerp(lerp(330, 540, a), 545, b), lerp(lerp(1.75, 1.0, a), 1.24, b)]; }, function (u, d, t) {
  var k = ease((u - 1.3) / 1.5), w = ease((u - 3.5) / 0.35), P = lerpPose(POSE.LIE, POSE.PEEK, w), by = BY - 12 * MS, ring_ = u > 2.7 && u < 4.2;
  var s = flip(320, dayRoom(t, k, { noAl: 1 }) + (w > 0.2 ? shape("M420 " + (BY + 2) + " C408 " + (BY - 44) + " 440 " + (BY - 66) + " 474 " + (BY - 62) + " C506 " + (BY - 62) + " 512 " + (BY - 30) + " 506 " + (BY + 2) + " Z", "#f4efe0", true, 2.6) : "") + manBed(t, P, { eyes: w > 0.4 ? 1 : 0, br: 3 }) + (w > 0.4 ? wideEye(MX, by, MS, P, pop((u - 3.6) / 0.3), Math.sin(t * 5) * 0.7) : ""));
  s += alarm(22, BY - 58, 0.95, t, ring_, lerp(3, 7, ease((u - 0.5) / 2.2))) + zzz(190, BY - 125, t, 1 - ease((u - 2.7) / 0.4), "#cfe0ff");
  var q = pop((u - 3.75) / 0.3); if (q > 0) s += G(205, 455 - 5 * Math.abs(Math.sin(t * 7)), q, '<circle r="84" cy="-10" fill="url(#glowW)"/>' + T("!", 0, 34, 128, INK, 900) + T("!", -4, 30, 128, "#f2b03a", 900), Math.sin(t * 9) * 5);
  return s;
});
// 1: صاحي قاعد على السرير، وفوقه حلم مش واضح
shot(1, camMove([340, 540, 1.0], [370, 500, 1.1]), function (u, d, t) {
  var P = lerpPose(POSE.SITB, POSE.SITB, 1); P.ua1 = -20; P.fa1 = -118 + Math.sin(t * 9) * 8;
  var s = dayRoom(t, 1, { hh: 7 }) + manBed(t, P, { eyes: 1 });
  s += cloud(440, 250, 1.45, T("؟", 0, 30, 90, nk(u, 1, "مش") > 0 ? ORANGE : BLUE, 900) + '<g opacity=".5">' + P_("M-70 -20 q20 -16 40 0 t40 0 M20 30 q18 -14 36 0 t30 0", GREY, 4) + '</g>', nk(u, 1, "وتفتكر")) + trailDots(420, 440, 440, 350, nk(u, 1, "وتفتكر"));
  return s + tag("حلم مش فاكره", 440, 130, nk(u, 1, "حلم"), BLUE, 28);
});
// 2: وشه من قدام قلقان
shot(2, camMove([320, 530, 1.0], [320, 520, 1.1]), function (u, d, t) {
  var s = paper() + R(-600, -600, 1840, 2300, "#ecc9a6", 0) + '<rect x="-600" y="-600" width="1840" height="2300" fill="url(#hatch)" opacity=".5"/>' + skyWin(-60, 60, 200, 270, t, 1), a = ease((u - 0.6) / 0.6);
  s += faceM(320, 560, 0.95, t, { brow: a, gx: Math.sin(t * 2.2) * 0.7, gy: -0.1, lid: (t % 2.3) < 0.12 ? 0.9 : 0.1, mouth: a > 0.4 ? "flat" : "smile" });
  s += dropS(478, 420 + ((u * 46) % 70), 0.85 * a, "#bfe0f2");
  return s + G(500, 210, pop(nk(u, 2, "مشكلة")) * (1 + 0.04 * Math.sin(t * 7)), shape("M0 -78 L84 66 H-84 Z", "#f2c14e", true, 4) + T("!", 0, 50, 100, INK, 900));
});
// 3: حلم عادي: بيجري ورا الأتوبيس
shot(3, camMove([300, 540, 1.0], [350, 540, 1.06]), function (u, d, t) {
  var s = '<rect x="-600" y="-600" width="1840" height="2300" fill="#d5e3ea"/>' + sunS(130, 210, 44, t), i, go = nk(u, 3, "بتجري", 0.6), sc = t * 190;
  for (i = -1; i < 7; i++) { var bx = i * 170 - (sc * 0.4 % 170), h = 240 + 120 * hash(i + 3 + Math.floor(sc * 0.4 / 170)); s += R(bx, 690 - h, 140, h + 10, ["#e3cfa6", "#d9b48c", "#cdc9bb"][((i + Math.floor(sc * 0.4 / 170)) % 3 + 3) % 3], 2.4); for (var r = 0; r < 4; r++) for (var c = 0; c < 2; c++) s += R(bx + 26 + c * 54, 710 - h + r * 58, 32, 34, "#9fb8c6", 1.8); }
  s += R(-600, 700, 1840, 60, "#c9c2b3", 2.6) + R(-600, 760, 1840, 700, "#77746e", 2.6) + '<rect x="-600" y="760" width="1840" height="700" fill="url(#hatch)"/>';
  for (i = -1; i < 7; i++) s += R(i * 170 - (sc % 170), 880, 90, 14, "#f4e6c4", 0, 4);
  s += bus(lerp(420, 470, ease(go)), 838, 0.98, t);
  var a = Math.sin(t * 11), P = { tr: -76, th1: 80 - 48 * a, sh1: 105 - 20 * a + 26, th2: 80 + 48 * a, sh2: 105 + 20 * a + 26, ua1: 90 + 55 * a, fa1: 20 + 45 * a, ua2: -10, fa2: -30, hd: 0 };
  s += man(112, 838 - 82 * 1.75 - Math.abs(a) * 10, 1.75, P, { eyes: 1, mouth: 1 }) + bubble("استنى!", 150, 470, nk(u, 3, "ورا"), 34, 0);
  for (i = 0; i < 12; i++) { var an = i / 12 * 6.283 + t * 0.12; s += '<circle cx="' + f(320 + Math.cos(an) * 440) + '" cy="' + f(530 + Math.sin(an) * 640) + '" r="' + f(150 + 14 * Math.sin(t + i)) + '" fill="#fbf8f0" opacity=".85"/>'; }
  return s + tag("حلم عادي جدًا", 320, 250, nk(u, 3, "عادية"), BLUE, 34);
});
// 4: نايم، وحد مجهول في أوضة تحكم بيدوس الزرار
shot(4, camMove([345, 540, 1.0], [345, 525, 1.05]), function (u, d, t) {
  var pr = ease((u - 0.9) / 0.3) * (0.6 + 0.4 * Math.sin(t * 6)), s = dayRoom(t, 0, { hh: 3 }) + dimN(0.3) + manBed(t, POSE.LIE, { eyes: 0 }) + zzz(440, BY - 120, t, 1, "#cfe0ff");
  var g = R(-190, -170, 380, 340, "#4a5674", 0) + R(-190, 60, 380, 120, "#7d8087", 3, 6);
  g += shape("M-96 74 C-96 -8 -58 -34 -30 -36 L30 -36 C58 -34 96 -8 96 74 Z", "#2a3042", true, 3) + circle(0, -78, 50, "#2a3042", false, 3) + T("؟", 0, -52, 74, "#f2c14e", 900);
  g += R(-46, 92, 92, 22, "#4b4e56", 2.6, 4) + shape("M-32 " + f(92 + pr * 9) + " C-32 " + f(66 + pr * 9) + " 32 " + f(66 + pr * 9) + " 32 " + f(92 + pr * 9) + " Z", "#d8433a", false, 2.8) + '<g transform="translate(0 ' + f(pr * 9 - 4) + ')">' + tube([[88, 30], [70, 62], [20, 66]], 26, "#2a3042") + '</g>';
  for (var i = 0; i < 6; i++) g += circle(-150 + (i % 3) * 32, 92 + Math.floor(i / 3) * 34, 8, Math.sin(t * 5 + i * 2) > 0 ? "#f2c14e" : "#8a6a3a", false, 2);
  s += trailDots(470, 545, 400, 470, (u - 0.3) / 0.4) + inset(340, 280, 175, g, (u - 0.3) / 0.4);
  return s + tag("مين اللي بيدي الأمر؟", 340, 505, nk(u, 4, "الأمر"), ORANGE, 30);
});
// 5: السر في المخ: مرحلة REM
shot(5, camMove([310, 520, 1.12], [310, 520, 1.0]), function (u, d, t) {
  var a = nk(u, 5, "المخ،", 0.5), r = nk(u, 5, "REM."), s = paper() + '<circle cx="290" cy="410" r="' + f(290 + 10 * Math.sin(t * 5)) + '" fill="url(#glowO)" opacity="' + f(0.55 * ease(a)) + '"/>' + headShut(300, 470, 1.08, t);
  s += op(ease((u - 1.1) / 0.5), R(40, 830, 560, 130, NW, 3, 12) + clipD("M40 830 H600 V960 H40 Z", trace(40, 895, 560, function (p) { var q = p * 14 + t * 2.2; return r > 0 ? Math.sin(q * 5) * 13 + Math.sin(q * 11.3) * 14 : Math.sin(q * 1.3) * 30 + Math.sin(q * 3) * 7; }, r > 0 ? "#f2a07a" : "#9fd0e6", 4.6)));
  return s + pbub(320, 140, r, R(-130, -58, 260, 116, ORANGE, 4, 18) + T("REM", 0, 30, 86, "#fff", 900));
});
// 6: أول مرة بعد ساعة ونص
shot(6, function (u, d) { var k = ease((u - 0.8) / 2); return [320, lerp(545, 535, k), lerp(1, 1.06, k)]; }, function (u, d, t) {
  var p = 0.19 * ease(u / Math.max(1.5, cue(6, "ونص"))), s = paper() + hypno(t, p, { n: 0 });
  s += clockC(440, 520, 84, p / 0.1875 * 0.125, t, ORANGE);
  return s + tag("ساعة ونص", 440, 652, nk(u, 6, "ونص"), ORANGE, 34) + ring(cx(0.1875), CY0 + 44, 48, t, nk(u, 6, "ونص"));
});
// 7: العين بتتحرك بسرعة تحت الجفن، وفوقه حلم
shot(7, camMove([320, 500, 1.18], [320, 530, 1.0]), function (u, d, t) {
  var g = saccade(t, 5.5), s = pillowFace(t, { lid: 1, gx: g[0], gy: g[1] * 0.4, mouth: "smile" }, 0.9, 590), face = faceM(320, 590, 0.9, t, { lid: 1, gx: g[0] * 1.1, gy: g[1] * 0.4, mouth: "smile" });
  s = paper() + R(-600, -600, 1840, 2300, NW, 0) + shape("M-60 960 C-90 560 -60 330 40 300 C200 260 440 260 600 300 C700 330 730 560 700 960 Z", "#f4efe0", true, 3.4) + face + shape("M-60 1000 C120 940 520 940 700 1000 V1400 H-60 Z", TEAL, true, 3.4) + P_("M-60 1015 C120 955 520 955 700 1015", "#cfe5e0", 20);
  var k = nk(u, 7, "أحلامك"), e = 1 - ease(k);
  s += op(e, arrow(230, 490, 150, 490, ORANGE, 6, nk(u, 7, "بتتحرك")) + arrow(410, 490, 490, 490, ORANGE, 6, nk(u, 7, "بتتحرك")));
  return s + trailDots(420, 330, 460, 250, k) + cloud(440, 170, 1.25, G(-6, 44, 0.42, bus(50, 0, 0.8, t)), k);
});
// 8: العضلات بترتخي بالأشعة، والحلم فوق
shot(8, camMove([330, 550, 1.0], [320, 540, 1.1]), function (u, d, t) {
  var s = dayRoom(t, 0, { hh: 3.5 }) + dimN(0.25) + '<g transform="translate(552 ' + f(BY - 640 * 0.86) + ') scale(-.86 .86)">' + bodyX(t, { xr: 1, relax: ease((u - 0.9) / 1.4) }) + '</g>';
  s += tag("العضلات مرتخية", 250, 830, nk(u, 8, "بترتخي،"), BLUE, 32);
  var k = nk(u, 8, "ماتقومش"), a = Math.sin(t * 10), P = { tr: -76, th1: 80 - 48 * a, sh1: 130 - 20 * a, th2: 80 + 48 * a, sh2: 130 + 20 * a, ua1: 90 + 55 * a, fa1: 20 + 45 * a, ua2: 90 - 55 * a, fa2: 20 - 45 * a, hd: 0 };
  return s + trailDots(450, 540, 430, 430, k) + cloud(420, 320, 1.5, man(0, -4, 0.62, P, { eyes: 1 }) + crossMark(46, -26, 0.8, nk(u, 8, "تنفّذ")), k);
});
// 9: إيه العلاقة؟ المخ، خط متقطع، علامة استفهام
shot(9, camMove([345, 530, 1.0], [340, 540, 1.05]), function (u, d, t) {
  var s = dayRoom(t, 0, { hh: 3.5 }) + dimN(0.3) + manBed(t, POSE.LIE, { eyes: 0 }), k = ease((u - 0.5) / 0.8);
  s += inset(440, 290, 135, '<rect x="-200" y="-200" width="400" height="400" fill="' + PAPER + '"/>' + headShut(0, 24, 0.5, t), (u - 0.05) / 0.35);
  s += P_("M310 330 C230 350 190 400 186 " + f(lerp(350, 470, k)), ORANGE, 6, ' stroke-dasharray="4 14" stroke-dashoffset="' + f(-t * 50) + '" opacity="' + f(k) + '"');
  return s + qMark(186, 520, nk(u, 9, "علاقة"), t, 1.05) + tag("REM", 440, 460, (u - 0.3) / 0.3, ORANGE, 30);
});
// 10–16: كله على رسمة واحدة sys()
shot(10, camMove([250, 330, 1.12], [250, 350, 1.28]), function (u, d, t) {
  return sys(t, { na: ease((nk(u, 10, "بيطلّع") * 0.6)) }) + dayBadge(418, 85, (u - 0.1) / 0.3, 1) + tag("نورأدرينالين", 340, 455, nk(u, 10, "نورأدرينالين"), NADR, 27);
});
shot(11, function (u, d) { var k = ease((u - 0.2) / 1.6), m = ease((u - 3.4) / 1); return [lerp(230, lerp(300, 240, m), k), lerp(350, lerp(610, 680, m), k), lerp(1.3, lerp(1.1, 1.36, m), k)]; }, function (u, d, t) {
  return sys(t, { na: 1 }) + dayBadge(395, 465, (u - 0.9) / 0.3, 1) + tag("مقفولة شوية", 330, 740, nk(u, 11, "مقفولة") * (1 - ease(nk(u, 11, "بوابة"))), ORANGE, 25) + tag("الحارس", 290, 775, nk(u, 11, "حارس"), OLIVE, 28);
});
shot(12, camMove([250, 330, 1.12], [250, 330, 1.3]), function (u, d, t) {
  var q = 1 - ease(nk(u, 12, "بتسكت", 0.8)); return sys(t, { night: 1, na: q, sl: 0 }) + dayBadge(418, 85, (u - 0.1) / 0.3, 0) + tag("REM", 418, 170, nk(u, 12, "REM"), ORANGE, 34) + tag("بتسكت", 350, 400, nk(u, 12, "بتسكت"), ORANGE, 30);
});
shot(13, camMove([210, 690, 1.42], [260, 670, 1.22]), function (u, d, t) {
  var sl = ease(nk(u, 13, "نام…", 0.6)), o_ = ease(nk(u, 13, "والبوابة", 0.9)); return sys(t, { night: 1, na: 0, sl: sl, open: o_, fill: 0.1 * o_ }) + dayBadge(365, 440, 1, 0);
});
shot(14, camMove([270, 640, 1.3], [320, 630, 1.12]), function (u, d, t) {
  var k = ease((u - 0.4) / 1.6); return sys(t, { night: 1, na: 0, sl: 1, open: 0.55 + 0.45 * k, fill: 0.1 + 0.35 * ease(nk(u, 14, "والدم", 1.4)) }) + label(330, VY - 40, 340, 480, "العضلات ارتخت", BLUE, nk(u, 14, "بترتخي،", 0.5), 20) + arrow(40, VY - 72, 170, VY - 72, ART, 7, nk(u, 14, "والدم", 0.5));
});
shot(15, camMove([430, 640, 1.2], [450, 630, 1.55]), function (u, d, t) {
  var k = ease(nk(u, 15, "بتتملي", 1.5)); return sys(t, { night: 1, na: 0, sl: 1, open: 1, fill: 0.2 + 0.8 * k }) + tag("شبه الإسفنجة", 480, 440, nk(u, 15, "شبه"), BLUE, 24);
});
shot(16, camMove([440, 700, 1.35], [400, 760, 1.42]), function (u, d, t) {
  var v = ease(nk(u, 16, "بتتقفل،", 0.7)), s = sys(t, { night: 1, na: 0, sl: 1, open: 1, fill: 1, vein: v });
  s += arrow(400, 790, 434, 806, ORANGE, 6, nk(u, 16, "الضغط،")) + arrow(520, 790, 482, 806, ORANGE, 6, nk(u, 16, "الضغط،")) + label(300, 852, 330, 915, "الوريد", BLUE, nk(u, 16, "الأوردة", 0.5), 21);
  return s + G(456, 822, 1, xM(0, 0, 0.7, nk(u, 16, "بتتقفل،")));
});
// 17: من تلات لخمس مرات
shot(17, camMove([320, 530, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var p = lerp(0.02, 1, ease(u / 2.6)); return paper() + hypno(t, p, {}) + tag("٣ لـ٥ مرات", 320, 180, nk(u, 17, "لخمس"), ORANGE, 40) + tag("لحد نص ساعة", 320, 890, nk(u, 17, "لنص"), BLUE, 34);
});
// 18: الليل بيعدّي وهو مش حاسس، والعداد بيزيد
shot(18, camMove([345, 540, 1.0], [350, 540, 1.05]), function (u, d, t) {
  var n = Math.min(5, 1 + Math.floor(u / 0.5)), s = dayRoom(t, 0, { hh: 12.5 + u * 1.6 }) + manBed(t, POSE.LIE, { eyes: 0 }) + zzz(440, BY - 120, t, 1, "#cfe0ff");
  for (var i = 0; i < n; i++) s += pbub(392 + (i % 3) * 82, 190 + Math.floor(i / 3) * 84, (u - i * 0.5) / 0.25, circle(0, 0, 33, "#f2c14e", true, 3) + T(ar(i + 1), 0, 14, 40, INK, 900));
  return s + tag("مش واخد باله", 300, 880, nk(u, 18, "واخد"), BLUE, 32);
});
// 19: ليه الصبح بالذات؟
shot(19, camMove([400, 540, 1.1], [420, 530, 1.2]), function (u, d, t) {
  var P = POSE.WAKE; return dayRoom(t, 1, { ring: 1, hh: 7 }) + manBed(t, P, { eyes: 1 }) + qMark(420, 340, nk(u, 19, "ليه"), t, 1.05) + tag("الصبح", 560, 480, nk(u, 19, "الصبح"), ORANGE, 30);
});
// 20: آخر REM أطول وقريبة من الفجر
shot(20, function (u, d) { var k = ease((u - 1) / 1.6); return [lerp(320, 420, k), 530, lerp(1, 1.24, k)]; }, function (u, d, t) {
  var p = lerp(0.6, 0.95, ease(u / 2.6)), w = ease(nk(u, 20, "بتصحى")), s = paper() + hypno(t, p, { last: 1, n: 0 });
  s += G(530, 830 - 40 * ease(nk(u, 20, "الفجر،", 0.8)), 1, op(nk(u, 20, "الفجر،"), sunS(0, 60, 34, t))) + ring(cx(0.94), CY0 + 44, 52, t, nk(u, 20, "آخر"));
  return s + alarm(480, 205, 0.95 * pop(nk(u, 20, "بتصحى")), t, w > 0.5, 7) + tag("أطول", 400, 560, nk(u, 20, "بتطول"), ORANGE, 30);
});
// 21: المثانة مش السبب الأساسي
shot(21, camMove([320, 530, 1.0], [320, 540, 1.08]), function (u, d, t) {
  var s = paper(), B = "M320 340 C440 330 520 430 510 550 C500 660 410 720 352 742 L350 800 H290 L288 742 C230 720 140 660 130 550 C120 430 200 330 320 340 Z", w = "";
  s += tube([[60, 200], [120, 300], [190, 420]], 17, "#e8b7a0") + tube([[580, 200], [520, 300], [450, 420]], 17, "#e8b7a0");
  for (var i = 0; i <= 420; i += 12) w += (i ? " L" : "M") + (110 + i) + " " + f(430 + 9 * Math.sin(i / 34 + t * 3));
  s += shape(B, "#eab8a4", true, 4) + G(320, 548, 0.9, clipD("M0 -206 C133 -218 222 -106 211 13 C200 122 100 190 36 214 H-36 C-100 190 -200 122 -211 13 C-222 -106 -133 -218 0 -206 Z", '<rect x="-240" y="-240" width="480" height="480" fill="#f7dccd"/><g transform="translate(-355.6 -608.9) scale(1.111)"><path d="' + w + ' L560 800 H90 Z" fill="#efcf5a"/><path d="' + w + '" stroke="#b9942c" stroke-width="3" fill="none"/></g>'));
  for (i = 0; i < 7; i++) { var p = (t * 0.4 + i / 7) % 1; s += op(Math.sin(p * 3.14), circle(230 + hash(i) * 180, 690 - p * 220, 5 + hash(i + 2) * 5, "#fbeeb0", false, 1.6)); }
  return s + tag("المثانة المليانة", 320, 215, nk(u, 21, "المثانة"), BLUE, 32) + crossMark(320, 560, 3.6, nk(u, 21, "مش")) + tag("مش السبب الأساسي", 320, 900, nk(u, 21, "السبب"), ORANGE, 32);
});
// 22: دم جديد بأكسجين للأنسجة
shot(22, camMove([300, 640, 1.15], [420, 630, 1.4]), function (u, d, t) {
  return sys(t, { night: 1, na: 0, sl: 1, open: 1, fill: 0.85, o2: nk(u, 22, "دم") > 0 ? 1 : 0 }) + pbub(330, 480, nk(u, 22, "أكسجين"), circle(0, 0, 44, "#9fdcf0", true, 3) + T("O₂", 0, 13, 36, INK, 900)) + heart(500, 455, 1.5 * pop(nk(u, 22, "ويحافظ")) * (1 + 0.1 * Math.sin(t * 8)), ART);
});
// 23: صيانة ليلية: عمال على الإسفنجة وهو نايم
shot(23, camMove([350, 530, 1.05], [345, 530, 1.0]), function (u, d, t) {
  var s = dayRoom(t, 0, { hh: 4 }) + dimN(0.2) + manBed(t, POSE.LIE, { eyes: 0 }) + zzz(450, BY - 120, t, 1, "#cfe0ff");
  var g = '<rect x="-220" y="-220" width="440" height="440" fill="#f0c0a0"/>' + sponge(-190, -10, 380, 260, 0.7, t, 1) + worker(-86, -12, 1.35, t, { arm: 1.2 + 0.7 * Math.sin(t * 7), hat: "#f2c14e" }) + worker(84, -12, 1.35, t, { flip: 1, arm: 1.2 + 0.7 * Math.sin(t * 7 + 2), hat: "#f2c14e", shirt: OLIVE }) + gearS(0, -62, 34, t, 1.2, "#b9bdc2", 9);
  s += trailDots(300, 560, 340, 500, (u - 0.1) / 0.4) + inset(360, 295, 195, g, (u - 0.2) / 0.4);
  return s + tag("صيانة ليلية", 320, 890, nk(u, 23, "صيانة"), ORANGE, 38);
});
