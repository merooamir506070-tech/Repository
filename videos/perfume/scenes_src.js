// ══ المشاهد (نفس ترتيب script.txt) ══
// 0: اتنين قصاد بعض في أوضة واحدة: ريحة الأول داخلة قبله وواصلة للتاني، والتاني ريحته بتطير ويشم إيده
shot(0, function (u, d) { var k = ease((u - cue(0, "while") + 0.2) / 0.8); return [lerp(320, 345, k), lerp(522, 480, k), lerp(1.0, 1.08, k)]; }, function (u, d, t) {
  var s = 3.9, FY = 930, Y = FY - 96 * s, wk = clamp((u - 0.7) / 0.2) * (1 - clamp((u - 2.5) / 0.35)), x = lerp(80, 165, ease((u - 0.7) / 2)), B = 490;
  var pA = lerpPose(POSE.STAND, gait(t), wk), sn = ease((u - cue(0, "yours") + 0.1) / 0.5), pB = lerpPose(POSE.STAND, { tr: -88, th1: 92, sh1: 90, th2: 86, sh2: 90, ua1: 62, fa1: -78, ua2: 84, fa2: 92, hd: 10 }, sn);
  var own = clamp((u - cue(0, "do,") + 0.1) / 0.3), fd = 1 - ease((u - cue(0, "disappears") + 0.1) / 0.8);
  var S = wall("#efe3c8") + R(-600, FY, 1840, 900, "#c9a274", 0) + R(-600, FY - 30, 1840, 28, "#f8f2e4", 3) + line(-600, FY, 1240, FY, INK, 4.4) + line(-600, FY + 60, 1240, FY + 60, "#a57f55", 3);
  S += R(-70, 90, 250, FY - 90, "#7a5434", 4.4, 4) + R(-50, 112, 210, FY - 112, "#39424d", 3.4, 2);
  S += haze(x + 150, 480, 260, 260, 0.75) + person(x, Y, s, pA, { who: "am", smile: 1 });
  S += person(B, Y, s, pB, { who: "bm", flip: 1, sad: sn > 0.3, up: 1 });
  S += scent(t + 5, [[x + 5, 390], [x + 90, 370], [B - 110, 350]], { n: 60, w0: 30, w1: 135, r: 11, sp: 0.24 });
  if (own > 0) S += scent(t, [[B + 20, 400], [B + 75, 300], [B + 60, 90]], { n: 24, w0: 12, w1: 50, r: 9.5, k: own * fd, sp: 0.35, seed: 90 });
  return S + lab("?", 575, 130, nk(u, 0, "fast?"), RED_, 66);
});
// 1: نفس الإزازة، والفرق في المكان
shot(1, function (u, d) { var k = ease((u - cue(1, "The") + 0.2) / 0.7); return [320, lerp(440, 560, k), lerp(1.12, 1, k)]; }, function (u, d, t) {
  var S = wall("#dfe7dc") + disc(320, 330, 300, "#eef2e8"), k = clamp((u - cue(1, "The") + 0.2) / 0.5), y = lerp(330, 170, ease(k)), s = lerp(1.25, 0.8, ease(k));
  S += botP(150, y, s, -3 + Math.sin(t * 2)) + botP(460, y, s, 3 + Math.sin(t * 2 + 1)) + pbub(320, y + 140 * s, nk(u, 1, "exact"), circle(0, 0, 44, CREAMC, false, 4) + P_("M-18 -10 H18 M-18 10 H18", ORANGE, 9));
  if (k > 0) { S += op(k, bodyP(160, 520, 0.74, t, { mood: "smile", over: spot(0, 82, 17, t, nk(u, 1, "where")) + scent(t, [[0, 70], [-20, -60], [10, -220]], { n: 40, w0: 14, w1: 150, r: 11, k: nk(u, 1, "where") }) }) + bodyP(480, 520, 0.74, t + 1, { mood: "worry", over: spot(74, 470, 17, t, nk(u, 1, "where")) + scent(t, [[74, 470], [120, 440]], { n: 6, w0: 5, w1: 20, r: 7, k: 0.8 * nk(u, 1, "where") }) })); }
  return S;
});
// 2: فين نرش؟
shot(2, camMove([320, 560, 1.0], [320, 520, 1.12]), function (u, d, t) {
  var S = wall("#e4dccb") + disc(320, 480, 330, "#f4ecd8"), N = ["neck", "chest", "elL", "elR", "wrL", "wrR"];
  return S + bodyP(320, 300, 1.05, t, { mood: "oh", look: [10 * Math.sin(t * 2.4), 8], over: N.map(function (n, i) { return spot(SPT[n][0], SPT[n][1], 20, t, (u - 0.35 - i * 0.22) / 0.3, "?"); }).join("") }) + lab("SPREAD", 150, 110, nk(u, 2, "spread"), ORANGE, 40) + lab("LAST LONGER", 440, 110, nk(u, 2, "last"), BLUE, 30);
});
// 3: رشة على الرقبة، وبعدين الجلد من جوه: الكحول يطير والزيت يفضل
shot(3, function (u, d) { var c = cue(3, "alcohol") - 0.12; if (u < c) return [340, lerp(520, 540, u / c), lerp(1.0, 1.14, u / c)]; var v = ease((u - c) / 1); return [320, lerp(430, 400, v), lerp(1.3, 1.02, v)]; }, function (u, d, t) {
  var c = cue(3, "alcohol") - 0.12;
  if (u < c) { var k = ease((u + 0.15) / 0.45), pr = clamp((u - 0.32) / 0.12), x = lerp(780, 500, k); return wall() + disc(280, 420, 360) + bustM(250, 330, 0.95, t, { mood: "calm", look: [12, 6] }) + mist(x - 8, 540, 4, x - 262, 60, t, pr) + haze(250, 535, 90, 60, pr) + handBot(x, 540, 0.8, 0, pr, "#a8434f"); }
  var v = u - c, a = 1 - ease((u - cue(3, "leaves") + 0.3) / 0.8);
  return skinP(t, { alc: a, oil: 1 }) + lab("ALCOHOL", 180, 130, nk(u, 3, "alcohol") * (a > 0.02 ? 1 : 0), "#2f6f93", 42) + lab("SCENTED OILS", 320, 200, nk(u, 3, "scented"), GOLDD, 44);
});
// 4: حرارة الجسم
shot(4, camMove([320, 500, 1.0], [320, 500, 1.1]), function (u, d, t) {
  var k = nk(u, 4, "body", 0.7), p = 0.8 + 0.2 * Math.sin(t * 4);
  return wall("#f0dfc3") + disc(320, 430, 350, "#f9ecd2") + bustM(270, 330, 0.95, t, { mood: "smile", skin: '<g opacity="' + f2(clamp(k) * p) + '">' + glowC(0, 220, 150, "gR", 0.8) + '</g>', over: '<g opacity="' + f2(clamp(k) * p) + '">' + glowC(0, 470, 250, "gR", 0.55) + glowC(0, 225, 130, "gR", 0.55) + '</g>' }) + heatW(270, 640, 380, 330, t, clamp(k), 6) + G(560, 560, 1, thermP(0, 0, 1.15, clamp(k) * 0.9 * p + 0.1)) + lab("BODY HEAT", 320, 860, nk(u, 4, "body"), RED_, 52);
});
// 5: الجلد الدافي بيبخر الزيت
shot(5, camMove([320, 420, 1.0], [320, 330, 1.1]), function (u, d, t) {
  var r = clamp(nk(u, 5, "scent", 0.8));
  return skinP(t, { warm: 1, oil: 1 - 0.3 * r, rise: r }) + heatW(320, SS + 290, 600, 330, t, 0.9, 7) + lab("WARM SKIN", 320, 640, nk(u, 5, "Warm"), RED_, 42) + lab("SCENT", 320, 50, nk(u, 5, "rise"), GOLDD, 44);
});
// 6: الهوا الدافي بيشيل الريحة لفوق للوش وللي قدامك
shot(6, camMove([320, 560, 1.0], [330, 470, 1.12]), function (u, d, t) {
  var P = lerpPose(POSE.STAND, POSE.STAND, 0), s = 5.4, k = clamp(nk(u, 6, "carries", 0.8)), k2 = clamp(nk(u, 6, "person", 0.7)), S = wall("#dbe6ea") + disc(320, 480, 340, "#ecf3f3");
  S += person2(120, 860, s, P, {}) + person(560, 860, s, P, { who: "fikri", flip: 1, mouth: 0 });
  S += heatW(170, 640, 130, 260, t, clamp(nk(u, 6, "warm")), 3) + haze(200, 420, 120, 170, 0.6 * k) + scent(t, [[160, 555], [210, 500], [220, 430], [205, 330]], { n: 34, w0: 10, w1: 50, r: 9, k: k, sp: 0.3 }) + scent(t, [[175, 540], [260, 480], [360, 455], [470, 452]], { n: 40, w0: 10, w1: 50, r: 9, k: k2, sp: 0.3, seed: 40 });
  return S + arrow(290, 640, 290, 540, "#e8622e", 12, k) + arrow(290, 330, 410, 330, GOLDD, 12, k2);
});
// 7: الرقبة من أحسن الأماكن
shot(7, camMove([320, 440, 1.0], [320, 500, 1.2]), function (u, d, t) {
  var k = nk(u, 7, "neck");
  return wall("#dfe7dc") + disc(320, 430, 350, "#eef2e8") + haze(320, 400, 380, 330, 0.6 * clamp(k)) + scent(t, [[320, 545], [150, 480], [70, 250], [130, 40]], { n: 40, w1: 130, r: 11, k: clamp(k) }) + scent(t, [[320, 545], [490, 480], [570, 250], [510, 40]], { n: 40, w1: 130, r: 11, k: clamp(k), seed: 60 }) + bustM(320, 330, 0.95, t, { mood: "smile", over: spot(0, 214, 26, t, clamp(k)) }) + ring(320, 534, 92, t, k) + lab("NECK", 320, 700, k, ORANGE, 52) + check(320, 810, nk(u, 7, "best"));
});
// 8: كل ما المكان أدفى الريحة تنتشر أكتر وتخلص أسرع
shot(8, camMove([320, 530, 0.98], [320, 530, 1.05]), function (u, d, t) {
  var S = wall("#e6dcc4"), k = clamp((u - cue(8, "more")) / 1), dr = ease((u - cue(8, "faster") + 0.7) / 1.6);
  function half(x, warm) {
    var g = card(x, 130, 270, 760, warm ? "#fbe3d0" : "#dfebf0"), l = warm ? lerp(1, 0.08, dr) : lerp(1, 0.72, dr), n = warm ? 40 : 9;
    g += clipD("M" + (x + 8) + " 138 h254 v744 h-254 Z", scent(t, [[x + 135, 520], [x + 125, 360], [x + 140, 190]], { n: n, w0: 30, w1: warm ? 110 : 40, r: 10, k: k * (warm ? clamp(l * 2.2) : 1), sp: warm ? 0.4 : 0.12, seed: x }) + R(x, 540, 270, 130, warm ? "#ee9a82" : "#e9bfa5", 4) + '<rect x="' + x + '" y="540" width="270" height="130" fill="url(#hatch)"/>' + (warm ? glowC(x + 135, 610, 150, "gR", 0.7) + heatW(x + 135, 660, 200, 150, t, 0.9, 4) : "") + shape("M" + (x + 135 - 90 * (0.3 + 0.7 * l)) + " 542 C" + (x + 100) + " " + f(542 - 60 * l) + " " + (x + 170) + " " + f(542 - 60 * l) + " " + (x + 135 + 90 * (0.3 + 0.7 * l)) + " 542 Z", GOLD, false, 4));
    return g + thermP(x + 46, 330, 0.7, warm ? 0.95 : 0.35) + R(x + 24, 740, 222, 44, "#fffaf0", 4, 14) + '<rect x="' + (x + 30) + '" y="746" width="' + f(210 * l) + '" height="32" rx="9" fill="' + GOLD + '"/>' + T(warm ? "WARMER" : "COOLER", x + 135, 720, 38, warm ? RED_ : BLUE, 900) + T(warm ? "runs out fast" : "lasts longer", x + 135, 836, 32, INK, 800);
  }
  return S + half(36, 1) + half(334, 0);
});
// 9: وزّع الرش
shot(9, camMove([320, 560, 1.0], [320, 540, 1.08]), function (u, d, t) {
  var c = cue(9, "instead"), b = clamp((u - c + 0.1) / 0.5), S = wall("#dfe7dc") + disc(320, 480, 330, "#eef2e8"), N = ["neck", "chest", "elL", "elR", "wrL", "wrR"];
  if (u < c - 0.1) return S + bodyP(320, 300, 1.05, t, { mood: "smile", over: N.map(function (n, i) { return spot(SPT[n][0], SPT[n][1], 18, t, (u - 0.3 - i * 0.16) / 0.25); }).join("") }) + check(540, 200, (u - 1.2) / 0.3);
  return S + bodyP(320, 300, 1.05, t, { mood: "bite", over: haze(0, 82, 190, 150, 1) + cloudM(t, 0, 84, 130 * b, 70 * b, 70, 13, 1) + spot(0, 84, 40, t, b) }) + crossMark(530, 220, 1.7, nk(u, 9, "one"));
});
// 10: رشة على الرقبة ورشة على الصدر تحت الهدوم
shot(10, function (u, d) { var k = ease((u - cue(10, "chest,") + 0.4) / 0.8); return [320, lerp(480, 640, k), lerp(1.08, 1.04, k)]; }, function (u, d, t) {
  var a = clamp(nk(u, 10, "neck")), w = clamp(nk(u, 10, "under", 0.5)), c = clamp(nk(u, 10, "chest,")), r = clamp(nk(u, 10, "release", 0.8));
  return wall("#efe0c6") + disc(320, 460, 360, "#f9efd9") + haze(320, 420, 330, 240, 0.6 * a) + scent(t, [[320, 545], [120, 470], [80, 200]], { n: 30, w1: 110, r: 10, k: a, sp: 0.3 }) + scent(t, [[320, 545], [520, 470], [560, 200]], { n: 30, w1: 110, r: 10, k: a, sp: 0.3, seed: 70 }) + bustM(320, 320, 0.95, t, { mood: "smile", win: w, under: spot(0, 455, 30, t, c) + scent(t, [[0, 440], [-6, 380], [0, 270]], { n: 14, w0: 20, w1: 70, r: 10, k: r, sp: 0.1 }), over: spot(0, 214, 24, t, a) }) + lab("SPREADS", 485, 620, nk(u, 10, "spread"), ORANGE, 34) + lab("SLOW RELEASE", 320, 880, nk(u, 10, "slowly."), BLUE, 42);
});
// 11: المعصم وجوه الكوع
shot(11, camMove([320, 500, 1.0], [320, 540, 1.1]), function (u, d, t) {
  var a = clamp(nk(u, 11, "wrists")), b = clamp(nk(u, 11, "inner")), m = clamp(nk(u, 11, "movement.", 0.4)), rt = 24 + 7 * m * Math.sin(t * 5);
  return wall("#dbe6ea") + disc(330, 480, 340, "#ecf3f3") + armO(420, 330, 0.66, t, rt, { over: spot(12, 314, 40, t, a) + spot(12, 620, 40, t, b) + scent(t, [[12, 300], [-120, 200], [-330, 160]], { n: 30, w0: 20, w1: 130, r: 15, k: m }) + scent(t, [[12, 610], [-160, 560], [-360, 480]], { n: 30, w0: 20, w1: 120, r: 15, k: m, seed: 20 }) }) + lab("WRIST", 480, 580, a, ORANGE, 40) + lab("INNER ELBOW", 440, 800, b, BLUE, 31);
});
// 12: الدراع بيتمرجح وهو ماشي
shot(12, camMove([300, 560, 1.0], [330, 540, 1.08]), function (u, d, t) {
  var fy = 860, s = 3.7, y = fy - 92 * s, x = 320, P = gait(t, 4.6, 40), S = roomP(t, fy), i, sw = clamp(nk(u, 12, "swing"));
  for (i = 0; i < 4; i++) { var wx = wrap(i * 420 - t * 120, -500, 1180); S += R(wx, 210, 170, 220, "#cfe2ea", 4, 6) + line(wx + 85, 210, wx + 85, 430, INK, 4) + R(wx - 10, 430, 190, 16, "#a8794a", 3.4, 3); }
  for (i = 7; i > 0; i--) { var Q = gait(t - i * 0.07, 4.6, 40), a = jw(x, y, s, Q, "W1"), b = jw(x, y, s, Q, "W2"); S += [a, b].map(function (q, j) { return cloudM(t, q[0] - i * 9, q[1], 26 + i * 7, 24 + i * 5, 7, 9, sw * (1 - i / 9), i * 11 + j * 5); }).join(""); }
  var E1 = jw(x, y, s, P, "S"); S += person2(x, y, s, P, {});
  [P.fa1, P.fa2].forEach(function (a, j) { var q = jw(x, y, s, P, j ? "W2" : "W1"); S += spot(q[0], q[1], 13, t, sw); });
  S += scent(t, [[x - 60, 620], [x - 200, 560], [x - 420, 470]], { n: 50, w0: 50, w1: 150, r: 9, k: clamp(nk(u, 12, "spread")), sp: 0.25 });
  return S + op(sw, P_("M" + f(E1[0] - 150) + " " + f(E1[1] + 200) + " Q" + f(E1[0]) + " " + f(E1[1] + 270) + " " + f(E1[0] + 160) + " " + f(E1[1] + 190), ORANGE, 7, ' stroke-dasharray="20 14"'));
});
// 13: أوعى تفرك
function rub(t, k, heat) { var m = 26 * Math.sin(t * 13) * k, g = ""; g += wristH(300 - m, 600, 1, -14, 1) + (heat ? glowC(320, 550, 210, "gR", heat) : "") + wristH(330 + m, 505, 1, 12, 0); if (k) g += op(k, P_("M150 350 q-22 -30 0 -60 M190 340 q-22 -34 0 -66 M480 690 q22 30 0 60 M440 700 q22 34 0 66", INK, 7)); return g; }
shot(13, camMove([320, 540, 1.0], [320, 540, 1.1]), function (u, d, t) {
  return wall("#f0dcc8") + disc(320, 540, 350, "#f9ecdc") + rub(t, clamp(nk(u, 13, "rub")), 0.5 * clamp(nk(u, 13, "rub", 1))) + noX(320, 545, 190, nk(u, 13, "together")) ;
});
// 14: مش بيكسر، بس بيسخن
shot(14, function (u, d) { var c = cue(14, "It") - 0.2, k = ease((u - c) / 0.8); return [320, 540, lerp(1.12, 1, k)]; }, function (u, d, t) {
  var c = cue(14, "It") - 0.2;
  if (u < c) { var sq = Math.sin(t * 6) * 8; return wall("#dfe7dc") + disc(320, 520, 330, "#eef2e8") + R(-300, 330 - sq, 1240, 110, SK1, 4.4, 40) + R(-300, 620 + sq, 1240, 110, SK1, 4.4, 40) + mol(320, 530, 66, 1) + mol(200, 530, 48, 1) + mol(440, 530, 48, 1) + P_("M248 530 H254 M386 530 H392", INK, 14) + T("“crushed”", 320, 250, 54, INK, 900) + (nk(u, 14, "crush") > 0 ? P_("M180 236 H460", RED_, 10) : "") + crossMark(320, 830, 1.6, nk(u, 14, "crush")); }
  var h = clamp((u - c) / 0.6), q = 1 - ease((u - cue(14, "first") + 0.1) / 1.3);
  return wall("#f0dcc8") + disc(320, 560, 350, "#f9ecdc") + G(20, 90, 0.94, rub(t, 1, h)) + heatW(320, 500, 330, 260, t, h, 6) + scent(t, [[320, 520], [300, 330], [330, 60]], { n: 46, w0: 60, w1: 200, r: 11, sp: 0.6, k: clamp(nk(u, 14, "first")) * (0.35 + 0.65 * q), c: "#b9d36a" }) + R(110, 880, 420, 50, "#fffaf0", 4, 16) + '<rect x="117" y="887" width="' + f(406 * q) + '" height="36" rx="10" fill="#b9d36a"/>' + lab("FIRST NOTES", 320, 830, nk(u, 14, "first"), OLIVE, 38);
});
// 15: رطب الأول
shot(15, camMove([330, 520, 1.0], [320, 520, 1.12]), function (u, d, t) {
  var k = ease((u - 0.3) / 0.6), m = clamp(nk(u, 15, "Moisturize", 0.9)), y = 610 + 0 * t, sm = Math.sin(t * 4) * 60 * m;
  var S = wall("#dbe6ea") + disc(320, 480, 340, "#ecf3f3") + armO(700, 650, 0.8, t, -90, { no: 1 }).replace("", "");
  S = wall("#dbe6ea") + disc(320, 480, 340, "#ecf3f3") + wristH(190, 690, 1.05, 0, 0) + op(m, shape("M" + f(290) + " 640 C" + f(330) + " 606 " + f(430 + sm * 0.4) + " 610 " + f(500 + sm) + " 632 C" + f(520 + sm) + " 660 " + f(420) + " 690 310 676 C286 668 280 654 290 640 Z", "#fffdf6", false, 4) + P_("M330 646 q40 -18 80 0 q30 14 70 -4", "#d9d2bf", 5));
  var tb = tubeC(0, 0, 1, 0).replace(/مرطب/g, "CREAM"), tx = lerp(700, 330, k), ty = lerp(300, 530, k);
  if (m < 1) S += shape("M" + f(tx - 12) + " " + f(ty + 24) + " q-14 50 10 " + f(70 * k) + " q26 -14 10 " + f(-70 * k) + " Z", "#fffdf6", false, 3.6);
  return S + G(tx, ty, 1, tb, -62) + lab("UNSCENTED", 220, 210, nk(u, 15, "unscented"), OLIVE, 42) + (nk(u, 15, "unscented") > 0 ? "" : "") + lab("FIRST!", 420, 880, nk(u, 15, "first,"), ORANGE, 46);
});
// 16: جلد ناشف وجلد مترطب
shot(16, function (u, d) { var k = ease((u - cue(16, "Moisturized") + 0.3) / 0.7); return [320, lerp(330, 640, k), 1.12]; }, function (u, d, t) {
  var k = clamp(nk(u, 16, "Moisturized")), S = wall("#f1e2c6"), i, x;
  var top = "M-200 340", w = "M-200 860"; for (i = 0; i < 12; i++) { x = -150 + i * 84; top += " L" + (x - 30) + " " + (336 + 8 * hash(i)) + " L" + (x - 10) + " 344 L" + x + " " + (400 + 26 * hash(i + 4)) + " L" + (x + 12) + " 342"; w += " Q" + (x + 20) + " 850 " + (x + 42) + " 858"; }
  S += shape(top + " L900 340 V520 H-200 Z", "#e3b48e", true, 4.4); for (i = 0; i < 9; i++) S += G(-60 + i * 92, 334, 0.7, shape("M-40 0 C-24 -14 26 -18 44 -10 C30 4 -20 10 -40 0 Z", "#f3e0bd", false, 3.4), -8 + 16 * hash(i));
  S += scent(t, [[320, 320], [310, 200], [330, 0]], { n: 60, w0: 260, w1: 330, r: 11, sp: 0.55 }) + T("DRY", 320, 470, 58, "#8d4029", 900);
  S += R(-300, 520, 1300, 700, "#dbe6ea", 4.4) + '<rect x="-300" y="522" width="1300" height="700" fill="url(#hatch)" opacity=".25"/>' + shape(w + " L900 858 V1200 H-200 Z", "#f0b793", true, 4.4) + P_(w + " L900 858", "#fffdf6", 26, ' opacity=".95"') + P_(w + " L900 858", INK, 3);
  for (i = 0; i < 15; i++) S += mol(-20 + i * 50, 838 + 4 * Math.sin(t * 2 + i) - (i % 2) * 16, 15, 0.3 + 0.7 * k);
  S += scent(t, [[320, 820], [320, 700], [310, 600]], { n: 9, w0: 260, w1: 240, r: 10, sp: 0.1 }) + T("MOISTURIZED", 320, 950, 54, "#2f6f93", 900);
  return S;
});
// 17: من بعد ست بوصات
shot(17, camMove([340, 540, 1.0], [340, 540, 1.08]), function (u, d, t) {
  var a = clamp(nk(u, 17, "Spray")), m = clamp(nk(u, 17, "mist")), k = clamp(nk(u, 17, "six", 0.6)), x0 = 232, x1 = 500, g = "", i;
  for (i = 0; i <= 6; i++) g += line(x0 + (x1 - x0) * i / 6, 770, x0 + (x1 - x0) * i / 6, i % 3 ? 790 : 802, INK, 4.4);
  return wall("#dfe7dc") + disc(300, 430, 360, "#eef2e8") + bustM(190, 330, 0.95, t, { mood: "calm", look: [14, 6] }) + mist(x1 - 10, 545, 0, x1 - x0, lerp(40, 118, m), t, a) + haze(190, 540, 130 * m, 130 * m, m) + handBot(x1, 545, 0.72, 0, 1) + clipD("M" + x0 + " 740 h" + f((x1 - x0 + 10) * k) + " v140 h-900 v-140 Z", R(x0 - 8, 768, x1 - x0 + 16, 62, "#f2d27a", 4.4, 6) + g) + lab("6 INCHES", 366, 900, nk(u, 17, "inches"), ORANGE, 48);
});
// 18: على الهدوم، وجرب في حتة مستخبية
shot(18, function (u, d) { var k = ease((u - cue(18, "but") + 0.1) / 0.8); return [lerp(330, 300, k), lerp(470, 640, k), lerp(1, 1.16, k)]; }, function (u, d, t) {
  var a = clamp(nk(u, 18, "spray")), b = clamp(nk(u, 18, "but")), h = clamp(nk(u, 18, "hidden")), st = clamp(nk(u, 18, "stain."));
  var S = wall("#ecdfc6") + P_("M-300 178 H1000", INK, 20) + P_("M-300 178 H1000", "#8c5a3a", 13), over = cloudM(t, 0, 40, 130, 120, 40, 10, a);
  S += teeP(290, 440, 1.0, { over: over }) + op(1 - b, mist(520, 470, 6, 170, 90, t, a) + handBot(530, 470, 0.66, 6, 1));
  S += op(h, clipD("M" + (250 - 130) + " 730 a130 130 0 1 0 260 0 a130 130 0 1 0 -260 0 Z", R(80, 560, 400, 400, "#8fb2c6", 0) + '<rect x="80" y="560" width="400" height="400" fill="url(#hatch)"/>' + P_("M90 830 H420", "#5d8298", 6, ' stroke-dasharray="20 12"') + P_("M90 850 H420", INK, 4) + shape("M205 730 C196 690 240 668 272 684 C306 690 312 740 284 762 C250 786 214 772 205 730 Z", "#c9973f", false, 3).replace('fill="#c9973f"', 'fill="#c9973f" fill-opacity="' + f2(0.45 + 0.3 * st) + '"')) + magn(250, 730, 130, t));
  return S + lab("HIDDEN SPOT", 330, 920, h, ORANGE, 42) + (st > 0 ? lab("STAIN?", 430, 575, st, RED_, 38) : "");
});
// 19: المناخير اتعودت
shot(19, function (u, d) { var k = ease((u - cue(19, "Your") + 0.2) / 0.8), q = ease((u - cue(19, "but") + 0.1) / 0.8); return [lerp(lerp(290, 430, k), 330, q), lerp(lerp(500, 540, k), 520, q), lerp(lerp(1.08, 1.4, k), 1, q)]; }, function (u, d, t) {
  var c = cue(19, "Your") - 0.2, e = cue(19, "but") - 0.1;
  if (u < c) return wall() + disc(320, 430, 350) + cloudM(t, 320, 400, 380, 330, 70, 10, 1) + bustM(270, 330, 0.95, t, { mood: "worry", look: [0, 14] }) + qMark(490, 130, nk(u, 19, "smelling"), t, 1).replace("؟", "?") + op(clamp(nk(u, 19, "don't")), handBot(430, 650, 0.6, 0, 0)) + noX(445, 735, 105, nk(u, 19, "add"));
  if (u < e) { var q = 1 - ease((u - cue(19, "got")) / 0.8), pr = prof(330, 520, 1, t, { hair: 0.3 }); return wall("#dbe6ea") + pr + op(q, "") + scent(t, [[620, 760], [560, 640], [490, 560]], { n: 34, w0: 110, w1: 14, r: 11, sp: 0.35 }) + lab("USED TO IT", 440, 850, nk(u, 19, "used"), BLUE, 44); }
  var P = POSE.STAND, s = 4.6, S = roomP(t, 940);
  S += haze(200, 480, 260, 230, 0.7) + cloudM(t, 200, 500, 200, 220, 60, 10, 1) + person2(150, 940 - 92 * s, s, P, {}) + person(540, 940 - 92 * s, s, P, { who: "fikri", flip: 1 }) + scent(t, [[200, 330], [330, 260], [470, 262]], { n: 40, w0: 40, w1: 20, r: 10, sp: 0.3 }) + G(540, 90, 0.9, heart(0, 0, 1.6 + 0.12 * Math.sin(t * 6), RED_));
  return S;
});
// 20: ماشي والريحة وراه
shot(20, camMove([360, 560, 1.0], [290, 560, 1.04]), function (u, d, t) {
  var fy = 860, s = 3.1, x = lerp(330, 500, clamp(u / d)), y = fy - 92 * s, k = clamp(nk(u, 20, "pulls", 0.8)), S = roomP(t, fy, 60), i;
  S += haze(x - 230, 560, 330, 200, 0.7 * k) + scent(t, [[x - 30, 520], [x - 170, 480], [x - 300, 560], [x - 480, 500]], { n: 110, w0: 40, w1: 130, r: 10, k: k, sp: 0.14 });
  for (i = 0; i < 4; i++) { var o = (i * 0.25 + t * 0.4) % 1, X = x - 80 - 280 * o, Y = 420 + i * 100; S += op(Math.sin(o * 3.14) * clamp(nk(u, 20, "air")), P_("M" + f(X + 80) + " " + Y + " C" + f(X + 20) + " " + (Y - 40) + " " + f(X - 40) + " " + (Y + 40) + " " + f(X - 90) + " " + Y + " q-34 -30 -4 -44 q28 -4 22 22", "#7fa3b8", 8)); }
  return S + person2(x, y, s, gait(t, 5), {}) + lab("SCENT TRAIL", 270, 250, nk(u, 20, "trail"), ORANGE, 46);
});
// 21: سياج: أثر المركب في المية
shot(21, function (u, d) { var k = ease((u - cue(21, "wake") + 0.6) / 1); return [320, lerp(430, 560, k), lerp(1.12, 1, k)]; }, function (u, d, t) {
  var S = bgCol("#7fb4c8"), i, w = clamp(nk(u, 21, "wake", 0.8)), by = 400;
  for (i = 0; i < 46; i++) { var yy = wrap(i * 47 + t * 130, -100, 1200), xx = -60 + 760 * hash(i * 3); S += P_("M" + f(xx) + " " + f(yy) + " q18 -12 36 0 t36 0", "#a9d3e2", 5); }
  S += '<path d="M320 470 L70 1300 H570 Z" fill="#cfe8ee" opacity=".55"/>';
  [-1, 1].forEach(function (z) { for (var j = 0; j < 9; j++) { var p = wrap(t * 0.35 + j / 9, 0, 1), X = 320 + z * (52 + 260 * p), Y = by + 60 + 760 * p; S += op(1 - p * 0.7, P_("M" + f(X) + " " + f(Y) + " q" + z * 24 + " 24 " + z * 14 + " 66", "#fff", 12 - 5 * p) + circle(X + z * 6, Y + 18, 9 + 9 * p, "#f4fbfc", false, 2)); } });
  for (i = 0; i < 24; i++) { var q = wrap(t * 0.4 + hash(i), 0, 1); S += circle(320 + (hash(i * 5) - 0.5) * (60 + 200 * q), by + 130 + 640 * q, 7 + 9 * hash(i + 2), "#f4fbfc", false, 2); }
  return S + boatT(320, by, 0.95, t) + pbub(320, 150, nk(u, 21, "“sillage”,".replace(/[“”]/g, '"')), card(-190, -62, 380, 124) + T("sillage", 0, 6, 62, ORANGE, 900) + T("see-YAHZH", 0, 46, 28, INK, 700)) + lab("WAKE", 320, 900, nk(u, 21, "wake"), "#1f5874", 52);
});
// 22: أثر بيمشي وراك
shot(22, function (u, d) { var k = ease((u - cue(22, "It's") + 0.3) / 1); return [lerp(400, 320, k), lerp(480, 520, k), lerp(1.3, 1, k)]; }, function (u, d, t) {
  var fy = 850, s = 2.7, x = 450, y = fy - 92 * s, k = clamp(nk(u, 22, "It's", 1)), S = defsN() + bgCol("#f3cf9f") + disc(210, 420, 150, "#f9e6b8") + circle(210, 420, 96, "#ee9a4a", false, 0), i;
  for (i = 0; i < 9; i++) { var bx = wrap(i * 130 - t * 26, -200, 960), h = 180 + 190 * hash(i * 7); S += R(bx, fy - h, 118, h, i % 2 ? "#b98a6a" : "#a67a5e", 4) + [0, 1, 2].map(function (j) { return R(bx + 18 + (j % 2) * 48, fy - h + 26 + 54 * j, 28, 32, "#f6d98a", 3); }).join(""); }
  S += R(-600, fy, 1840, 700, "#8d6a58", 0) + line(-600, fy, 1240, fy, INK, 4.4); for (i = 0; i < 8; i++) S += R(wrap(i * 160 - t * 130, -300, 980), fy + 70, 86, 12, "#e9d3a8", 0, 4);
  var P = [[x - 20, 610], [x - 120, 540], [x - 230, 640], [x - 340, 540], [x - 520, 600]];
  S += op(k, P_(smooth(P), "#ffe9a8", 90, ' opacity=".55"') + P_(smooth(P), "#fff4cf", 44, ' opacity=".7"')) + scent(t, P, { n: 100, w0: 30, w1: 90, r: 10, k: k, sp: 0.16 });
  return S + person2(x, y, s, gait(t, 5), {});
});
