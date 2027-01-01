// ══ المشاهد (نفس ترتيب script.txt) ══
// 0: زيزو محتار بين الشيشة والسيجارة
shot(0, camMove([320, 530, 0.96], [320, 500, 1.06]), function (u, d, t) {
  var s = cue(0, "الشيشة"), c = cue(0, "السجائر؟"), lk = u > c - 0.1 ? -9 : u > s - 0.2 ? 9 : 0, S = ZDEF + cafe(t);
  S += zF(270, 560, 0.84, t, { mood: u > cue(0, "أقل") ? "oh" : "calm", look: [lk, 3], tilt: -lk * 0.35 });
  S += R(-200, 940, 1100, 300, "#8a5334", 5) + R(-200, 940, 1100, 24, "#a8693f", 4);
  S += SHI(500, 950, 0.74, t, { flip: 0, H: [[160, -366], [250, -400], [250, -100], [180, 0]] }) + smk(500, 290, 190, t, 0.9);
  S += E(92, 944, 96, 24, INK, 0) + E(92, 938, 92, 22, "#8fa3ad", 5) + E(92, 934, 66, 12, "#5f727c", 3) + cigZ(70, 930, 0.84, t, 10) + smk(142, 528, 260, t, 0.9);
  return S + qMark(270, 205, nk(u, 0, "فعلًا"), t, 1.05);
});
// 1: بيشد وهو مطمن، الدخان بيعدي على المية
function smokeMan(t, o) { return zP(130, 430, 0.74, t, Object.assign({ hand: [236, 196], smile: 1 }, o)); }
function manHose(t, sm) { return SHI(520, 985, 0.8, t, Object.assign({ flip: 1, H: [[160, -366], [330, -360], [150, -560], [214, -556]] }, sm || {})); }
shot(1, function (u, d) { var k = ease((u - cue(1, "الدخان")) / 1); return [lerp(320, 350, k), lerp(530, 590, k), lerp(1, 1.08, k)]; }, function (u, d, t) {
  return cafe(t) + R(-200, 975, 1100, 300, "#8a5334", 5) + smokeMan(t, { shut: u < 1.1 && u > 0.5 }) + manHose(t) + smk(520, 300, 180, t, 0.8) + pbub(390, 205, nk(u, 1, "فاكرة"), shape("M-130 -62 H130 Q154 -62 154 -38 V34 Q154 58 130 58 H-60 L-104 98 L-96 58 H-130 Q-154 58 -154 34 V-38 Q-154 -62 -130 -62 Z", "#fffdf6", false, 4.6) + T("المية بتنضّفه", 0, 18, 44, "#2f7f9c", 900)) + (u > cue(1, "المية") - 0.1 ? ouch(520, 905, 185, t, 0.8) : "");
});
// 2: علامة استفهام جوه المية
shot(2, camMove([320, 560, 1], [320, 600, 1.16]), function (u, d, t) {
  return bgK("#cfe2ea", "#e6f2f4") + R(-300, 905, 1300, 500, "#a8693f", 5) + vaseZ(320, 905, 2.15, t, { nopipe: 1, bub: 0.8, lvl: -190, inside: GB(0, -84, pop(nk(u, 2, "المية")) * (1 + 0.05 * Math.sin(t * 6)), T("؟", 0, 50, 165, "#d9512c", 900), 9 * Math.sin(t * 4)) }) + R(320 - 50, 105, 100, 145, BRS, 5.4) + P_("M270 220 H370 M270 180 H370", BRSD, 6) + tag("بتنضّفه؟", 320, 975, nk(u, 2, "بتنضّفه"), "#2f7f9c", 52);
});
// 3: الشيشة كلها قطاع والدخان بينور، والكاميرا تطلع للفحم
shot(3, function (u, d) { var k = ease((u - cue(3, "من")) / 0.9); return [320, lerp(530, 290, k), lerp(0.98, 1.7, k)]; }, function (u, d, t) {
  var k = clamp((u - 0.3) / 1.1), q = pathPt(PTH, 1 - k), S = bgK("#f2dcb8", "#faedd3") + R(-300, 975, 1300, 500, "#a8693f", 5) + SHI(320, 975, 0.95, t, { cut: 1, fl: 1 }), X = 320 + q[0] * 0.95, Y = 975 + q[1] * 0.95;
  S += GB(X, Y, 1, '<circle r="70" fill="url(#glowO)"/>' + circle(0, 0, 17, "#ffd45a", false, 5));
  return S + tag("الفحم", 425, 95, nk(u, 3, "الفحم."), "#d9512c", 32);
});
// 4: الفحم بيطلّع أول أكسيد الكربون
function noLook(x, y, k, kind, t) { return pbub(x, y, k, circle(0, 0, 66, "#fffdf6", false, 5) + (kind ? P_("M6 -38 C0 -10 -26 8 -24 22 C-18 36 0 30 8 28 C18 34 30 28 28 16", INK, 8) : shape("M-46 0 Q0 -46 46 0 Q0 46 -46 0 Z", "#fff", false, 6) + circle(0, 0, 17, "#4a3020", false, 4)) + P_("M-42 42 L42 -42", INK, 19) + P_("M-42 42 L42 -42", RED_, 12)); }
shot(4, function (u, d) { var k = ease(u / 2); return [320, lerp(640, 540, k), lerp(1.3, 1, k)]; }, function (u, d, t) {
  var k = clamp((u - cue(4, "بيطلّع")) / 0.4), S = bgK("#453a38", "#5c4b45") + bowlZ(320, 760, 1.25, t, { co: k, ch: 520, heat: 0.7 });
  S += tag("أول أكسيد الكربون", 320, 130, nk(u, 4, "أول"), RED_, 50) + GB(320, 350, pop(nk(u, 4, "اسمه")), mol(0, 0, 2.3, "co", t, { rot: 5 * Math.sin(t * 3) }));
  return S + noLook(110, 490, nk(u, 4, "لون"), 0, t) + noLook(530, 490, nk(u, 4, "ريحة."), 1, t);
});
// 5: الحرارة بتنزل على المعسل
shot(5, function (u, d) { var k = ease((u - cue(5, "فيطلع")) / 1); return [320, lerp(380, 530, k), lerp(1.2, 1, k)]; }, function (u, d, t) {
  var f0 = cue(5, "فيطلع"), k = clamp((u - f0) / 0.5), S = bgK("#f2d3b0", "#fae6cc");
  S += bowlZ(320, 300, 1.25, t, { heat: 1, sm: k }) + R(283, 636, 74, 700, "#f4ead2", 5);
  S += op(k, flowZ([[320, 560], [320, 1060]], 7, t, 0.3, 0.55)) + tag("المعسل", 560, 560, nk(u, 5, "المعسل،") * (u < f0 + 0.5 ? 1 : 0), MSL, 42);
  [["nic", "نيكوتين", "نيكوتين", 130, 690, "#9a6510"], ["tar", "قطران", "وقطران", 510, 760, TAR], ["car", "مواد مسرطنة", "ومواد", 140, 905, CAR]].forEach(function (q, i) { var z = nk(u, 5, q[2]); S += z > 0 ? P_("M320 " + (q[4] - 20) + " L" + q[3] + " " + (q[4] - 40), INK, 4) : ""; S += pbub(q[3], q[4] - 50, z, mol(0, 0, 1.25, q[0], t)) + tag(q[1], q[3], q[4] + 40, z, q[5], i === 2 ? 33 : 40); });
  return S;
});
// 6: النفس بيشد الدخان لتحت
shot(6, function (u, d) { var a = cue(6, "الدخان") - 0.1, k = ease((u - a) / 1.9); return u < a ? [320, 530, lerp(1.02, 1.08, u / a)] : [320, lerp(300, 780, k), 1.45]; }, function (u, d, t) {
  var a = cue(6, "الدخان") - 0.1; if (u < a) return cafe(t) + R(-200, 975, 1100, 300, "#8a5334", 5) + zP(130, 430, 0.74, t, { hand: [236, 196], in: clamp((u - 0.5) / 0.8), shut: u > 0.6 }) + manHose(t, { cut: 1, fl: 1, hf: 1 });
  var S = bgK("#f2dcb8", "#faedd3") + R(-300, 975, 1300, 500, "#a8693f", 5) + SHI(320, 975, 0.95, t, { cut: 1, fl: 1 }), i; for (i = 0; i < 3; i++) { var p = wrap(t * 0.8 + i / 3, 0, 1); S += op(Math.sin(p * 3.14), GB(225, 430 + p * 260, 0.42, arrK(0, 0, 1, 1, "#d9512c"))); }
  return S + tag("الماسورة", 445, 560, nk(u, 6, "الماسورة"), BRSD, 32) + tag("المية", 450, 760, nk(u, 6, "المية."), "#2f7f9c", 32);
});
// 7: المية حارس بيوقف السموم (الفكرة المنتشرة)
shot(7, camMove([320, 530, 1], [320, 540, 1.08]), function (u, d, t) {
  var S = bgK("#cfe2ea", "#e6f2f4"), i, k = nk(u, 7, "هتمسك"), P = [["co", 105], ["nic", 220], ["tar", 320], ["car", 420], ["co", 535]];
  P.forEach(function (q, i) { var y = Math.min(300 + 14 * Math.sin(t * 5 + i), -60 + u * 300 - i * 30); S += puff(q[1], y - 20, 40, 0.45) + mol(q[1], y, 1.25, q[0], t, { face: "bad", gx: 0 }); });
  S += GB(320, 390, 1, P_("M-300 0 Q0 " + f(50 + 8 * Math.sin(t * 7)) + " 300 0 M-300 44 Q0 " + f(94 + 8 * Math.sin(t * 7)) + " 300 44 M-300 88 Q0 " + f(138 + 8 * Math.sin(t * 7)) + " 300 88", INK, 9) + [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map(function (j) { var q = 1 - j * j / 30; return P_("M" + j * 56 + " " + f(25 * q) + " V" + f(88 + 25 * q), INK, 6); }).join(""));
  S += dropZ(320, 690, 1.45, t, { gx: 5 * Math.sin(t * 2) });
  return S + pbub(320, 945, k, card(-240, -46, 480, 92) + T("أنا همسك السموم!", 0, 16, 44, "#2f7f9c", 900)) + noX(545, 780, 66, (u - cue(7, "السموم.") - 0.15) / 0.3);
});
// 8: الدخان جوه فقاقيع وبيطلع من الناحية التانية
function bigBub(t, k) { var S = "", i; for (i = 0; i < 9; i++) { var p = wrap(t * 0.3 + i / 9, 0, 1), sd = i % 2 ? 1 : -1, x = 250 + sd * (40 + 150 * Math.sqrt(p) * (0.35 + 0.65 * hash(i + 2))) + 10 * Math.sin(t * 4 + i), y = lerp(880, 462, p), r = 26 + 40 * hash(i + 5) * (0.4 + p); S += op(clamp(p * 8), circle(x, y, r, "#dad6cf", false, 4.4) + puff(x, y, r * 0.42, 0.7) + mol(x, y, r / 66, KN[i % 8], t) + P_("M" + f(x - r * 0.6) + " " + f(y - r * 0.25) + " q4 -14 16 -18", "#fff", 5)); if (p > 0.95) S += ouch(x, y - 14, r * 1.5, t, 1); } return S; }
function tank(t, o) { o = o || {}; var w = 7 * Math.sin(t * 3), S = bgK("#f2dcb8", "#faedd3") + shape("M120 -200 V180 C40 250 -40 320 -40 470 V880 C-40 980 20 1020 100 1020 H420 C520 1020 560 960 560 880 V470 C560 320 470 250 400 180 V-200 Z", GLS, false, 8); S += clipD("M-36 400 H556 V880 C556 960 520 1016 420 1016 H100 C20 1016 -36 980 -36 880 Z", '<path d="M-60 ' + (450 + w) + ' Q100 ' + (450 - w * 2) + ' 260 ' + (450 + w) + ' T580 ' + (450 + w) + ' V1040 H-60 Z" fill="' + (o.wc || WAT) + '"/>' + P_("M-60 " + (450 + w) + " Q100 " + (450 - w * 2) + " 260 " + (450 + w) + " T580 " + (450 + w), INK, 5)); return S + P_("M10 560 V800", "#fff", 14, ' opacity=".7"'); }
shot(8, function (u, d) { var k = ease((u - cue(8, "وفي")) / 1.2); return [lerp(290, 300, k), lerp(680, 480, k), lerp(1.2, 1, k)]; }, function (u, d, t) {
  var o = clamp((u - cue(8, "لحظة")) / 0.4), P2 = [[250, 420], [300, 330], [420, 290], [720, 282]], S = tank(t);
  S += R(398, 236, 400, 92, "#f4ead2", 6) + R(390, 241, 24, 82, GLS, 0) + R(218, -260, 64, 1130, "#f4ead2", 6) + flowZ([[250, -60], [250, 880]], 8, t, 0.3, 0.55) + bigBub(t);
  S += op(0.5 + 0.5 * o, flowZ(P2, 9, t, 0.45, 0.55));
  return S + tag("فقاقيع", 470, 860, nk(u, 8, "فقاقيع،"), "#2f7f9c", 46) + (o > 0 ? G(0, 0, 1, '<g transform="translate(' + f(515 + 14 * Math.sin(t * 7)) + ' 180) rotate(-90)">' + arrK(0, 0, 0.7, 1, "#d9512c") + '</g>') : "");
});
// 9: جزء صغير بيفضل، ومعظم السموم بتكمّل
shot(9, function (u, d) { var k = ease((u - cue(9, "لكن")) / 1); return [lerp(290, 300, k), lerp(700, 470, k), lerp(1.15, 1, k)]; }, function (u, d, t) {
  var S = tank(t, { wc: "#9cc3c6" }), m = cue(9, "معظم"), i; S += R(398, 236, 400, 92, "#f4ead2", 6) + R(390, 241, 24, 82, GLS, 0) + R(218, -260, 64, 1130, "#f4ead2", 6) + flowZ([[250, -60], [250, 880]], 6, t, 0.3, 0.55);
  [[60, 905, "nic"], [150, 940, "tar"], [360, 945, "nic"], [460, 915, "tar"]].forEach(function (q, i) { S += pbub(q[0], q[1] + 5 * Math.sin(t * 2 + i), (u - cue(9, "تمسك") - i * 0.1) / 0.3, mol(0, 0, 0.72, q[2], t + i)); });
  S += bigBub(t) + tag("جزء صغير", 440, 820, nk(u, 9, "جزء"), OLIVE, 42) + flowZ([[200, 430], [300, 340], [420, 290], [720, 282]], 14, t, 0.4, 0.62);
  return S + tag("معظم السموم", 320, 95, nk(u, 9, "معظم"), RED_, 54);
});
// 10: أول أكسيد الكربون مبيدوبش
shot(10, camMove([320, 560, 1], [320, 500, 1.06]), function (u, d, t) {
  var w = 9 * Math.sin(t * 2.6), n = cue(10, "مش"), y = lerp(720, 560, ease(u / n)) - 16 * Math.sin(t * 3), i, S = bgK("#e3eef0", "#f1f7f7");
  S += '<path d="M-300 ' + (330 + w) + ' Q0 ' + (330 - w * 2) + ' 320 ' + (330 + w) + ' T940 ' + (330 + w) + ' V1500 H-300 Z" fill="' + WAT + '"/><rect x="-300" y="720" width="1300" height="800" fill="' + WATD + '" opacity=".35"/>' + P_("M-300 " + (330 + w) + " Q0 " + (330 - w * 2) + " 320 " + (330 + w) + " T940 " + (330 + w), INK, 6);
  for (i = 0; i < 12; i++) { var p = wrap(t * 0.25 + i / 12, 0, 1); S += op(0.8, circle(640 * hash(i + 3) + 8 * Math.sin(t * 3 + i), 1080 - p * 740, 7 + 12 * hash(i), "#e4f3f7", false, 3)); }
  S += circle(320, y, 205 + 4 * Math.sin(t * 5), "#dff0f5", false, 6) + P_("M176 " + f(y - 70) + " Q200 " + f(y - 130) + " 250 " + f(y - 158), "#fff", 15) + mol(326, y + 6, 2.9, "co", t, { face: "bad", gx: 4 * Math.sin(t * 3), rot: 5 * Math.sin(t * 2) });
  S += tag("أول أكسيد الكربون", 320, 175, nk(u, 10, "أكسيد"), RED_, 48);
  return S + tag("مش بيدوب في المية", 320, 905, nk(u, 10, "مش"), INK, 50);
});
// 11: المية بتبرّد بس
shot(11, camMove([320, 530, 0.98], [320, 530, 1.06]), function (u, d, t) {
  var k = ease((u - cue(11, "بتبرّد") + 0.1) / 0.9), c = mixC("#d8392e", "#3f93c9", k), S = bgK(mixC("#f5cfb4", "#cfe5ee", k), mixC("#fbe5d4", "#e8f4f7", k));
  S += vaseZ(245, 930, 1.62, t, { sm: 1, air: 1 }) + R(245 - 38, 300, 76, 150, BRS, 5.4) + P_("M207 420 H283 M207 380 H283", BRSD, 5) + [0, 1, 2, 3].map(function (i) { var p = wrap(t * 0.5 + i / 4, 0, 1); return op(Math.sin(p * 3.14), puff(245 + 14 * Math.sin(i * 2 + t), 170 + p * 130, 30, 0.75, "#e0805a")); }).join("");
  // ترمومتر
  S += GB(530, 590, 1, R(-38, -330, 76, 560, "#fdf9ee", 6, 38) + circle(0, 250, 74, "#fdf9ee", false, 6) + circle(0, 250, 54, c, false, 4.4) + R(-17, lerp(-260, 120, k) + 4 * Math.sin(t * 5), 34, lerp(470, 90, k), c, 0) + P_("M-17 " + f(lerp(-260, 120, k)) + " V210 M17 " + f(lerp(-260, 120, k)) + " V210", INK, 4) + [0, 1, 2, 3, 4, 5, 6].map(function (i) { return P_("M38 " + (-270 + i * 66) + " h-" + (i % 2 ? 14 : 24), INK, 4.4); }).join(""));
  S += k > 0.5 ? op((k - 0.5) * 2, [[400, 330], [120, 300], [600, 880], [400, 880]].map(function (q, i) { return GB(q[0], q[1], 0.9, P_("M0 -34 V34 M-30 -17 L30 17 M-30 17 L30 -17 M-10 -28 L0 -20 L10 -28 M-10 28 L0 20 L10 28", "#3f93c9", 8), t * 30 + i * 20); }).join("")) : "";
  return S + qMark(330, 190, nk(u, 11, "بتعمل") * (u < cue(11, "بتبرّد") ? 1 : 0), t, 1) + tag("بتبرّده… بس!", 320, 105, nk(u, 11, "بتبرّد"), "#2f7f9c", 54);
});
// 12: نفس أطول وأعمق
shot(12, function (u, d) { var k = ease((u - cue(12, "وتشد")) / 1.1); return [lerp(300, 290, k), lerp(500, 590, k), lerp(1, 1.1, k)]; }, function (u, d, t) {
  var a = cue(12, "وتشد"), k = ease((u - a) / 1.9), S = bgK("#dbe9e6", "#edf5f2"), H = [[470, 1150], [700, 900], [640, 430], [452, 528]], i;
  S += hoseZ([[640, 1180], [760, 820], [560, 540], [376, 538]].map(function (p) { return p; }), t, 0);
  S += zP(200, 400, 0.95, t, { xr: clamp((u - a + 0.5) / 0.5), in: k, k: k * 0.95, shut: u < a, smile: u < a, hand: [248, 196] }) + GB(366, 537, 0.95, shape("M110 -17 L70 -14 L0 -8 V8 L70 14 L110 17 Z", "#b9803f", false, 4.4) + R(66, -17, 12, 34, BRS, 3.6, 3));
  for (i = 0; i < 5; i++) { var q = bzP([[640, 1180], [760, 820], [560, 540], [376, 538]], wrap(t * 0.5 + i / 5, 0, 1)); S += op(0.9, mol(q[0], q[1], 0.34, KN[i], t)); }
  S += tag("ناعم وخفيف", 400, 120, nk(u, 12, "ناعم") * (u < a + 0.2 ? 1 : 0), "#2f7f9c", 46) + tag("أطول وأعمق", 400, 155, nk(u, 12, "أطول"), RED_, 46);
  return S + arrK(20, 950, 0.01, 1, INK);
});
// 13: آخر الرئة، وبعدين الحويصلة والدم
shot(13, function (u, d) { var c = cue(13, "ومنها") - 0.1; return u < c ? [320, lerp(500, 590, ease(u / c)), lerp(1, 1.3, ease(u / c))] : [320, 530, lerp(1, 1.07, (u - c) / 2.6)]; }, function (u, d, t) {
  var c = cue(13, "ومنها") - 0.1, S, i;
  if (u < c) { S = bgK("#f3d3cf", "#f9e6e0") + lungZ(320, 560, 1.75, t, { k: clamp(u / 1.2), br: 0.03 }); [[-1, 0], [1, 0], [-1, 0.5], [1, 0.5], [-1, 0.25], [1, 0.75]].forEach(function (q, i) { S += flowZ([[320, 180], [320, 450], [320 + q[0] * 100, 545], [320 + q[0] * 150, 620], [320 + q[0] * 205, 770]], 1, t + q[1] * 2.2, 0.45, 0.5); }); return S + tag("آخر الرئة", 320, 885, nk(u, 13, "لآخر"), INK, 46); }
  var v = u - c; S = bgK("#f3d3cf", "#f9e6e0") + shape("M260 -300 V140 C150 130 20 210 20 380 C20 560 150 640 320 640 C490 640 620 560 620 380 C620 210 490 130 380 140 V-300 Z", "#f3b6a8", true, 7) + shape("M284 -300 V166 C160 156 52 230 52 380 C52 530 170 604 320 604 C470 604 588 530 588 380 C588 230 480 156 356 166 V-300 Z", "#fdeee6", false, 5);
  S += [0, 1, 2, 3, 4, 5].map(function (i) { return puff(320 + 150 * Math.cos(i * 1.05 + t * 0.4), 370 + 110 * Math.sin(i * 1.05 + t * 0.4), 40, 0.5); }).join("");
  S += R(-300, 700, 1300, 250, "#f08e80", 7) + R(-300, 722, 1300, 206, "#f7c3b8", 0); for (i = 0; i < 6; i++) { var x = wrap(i * 150 + t * 110, -100, 800); S += E(x, 850 + 24 * Math.sin(i * 2), 62, 36, "#cf3d2e", 5) + E(x, 850 + 24 * Math.sin(i * 2), 32, 14, "#a82a20", 0); }
  for (i = 0; i < 7; i++) { var p = wrap(t * 0.42 + i / 7, 0, 1); S += op(clamp(Math.min(p, 1 - p) * 8), mol(120 + i * 66 + 20 * Math.sin(t + i) + p * p * 60, lerp(330, 800, ease(p)), 0.95, "co", t + i, { face: "bad" })); }
  return S + tag("الدم", 540, 670, nk(u, 13, "الدم."), RED_, 48) + tag("كيس هوا في الرئة", 320, 90, (v - 0.2) / 0.3, INK, 38);
});
// 14: الهيموجلوبين عربية الأكسجين
function vessel(t, c) { var S = plainW("#f7c3b8") + R(-400, -400, 1500, 560, "#e27a6c", 7) + R(-400, 900, 1500, 560, "#e27a6c", 7) + P_("M-400 120 H1100 M-400 940 H1100", "#c95b4e", 8), i; for (i = 0; i < 9; i++) { var x = wrap(i * 190 - t * 170, -300, 1000); S += P_("M" + f(x) + " " + (230 + (i * 173) % 600) + " h90", "#fbe0d9", 9); } return S; }
shot(14, camMove([320, 530, 1.05], [320, 530, 0.98]), function (u, d, t) {
  var k = ease((u + 0.3) / 1), o = nk(u, 14, "الأكسجين"), S = vessel(t) + P_("M-400 838 H1100", "#c95b4e", 7), L_ = function (j) { return u > cue(14, "بتوصّل") - 0.3 + j * 0.15 ? ["o2", "smile"] : null; };
  S += carZ(lerp(-260, 110, k), 360, 0.78, t, { load: [L_(1), L_(2)] }) + carZ(lerp(900, 560, k), 420, 0.66, t + 1, { load: [L_(2), L_(1)] });
  S += carZ(lerp(-300, 320, k), 740, 1.75, t, { name: u > cue(14, "هيموجلوبين،") - 0.15, load: [L_(0), L_(0.6)] });
  return S + tag("هيموجلوبين", 320, 215, nk(u, 14, "هيموجلوبين،") * (u < cue(14, "بتوصّل") ? 1 : 0), RED_, 50) + tag("أكسجين", 320, 215, o, "#2577b0", 54);
});
// 15: أول أكسيد الكربون بيزق الأكسجين وياخد مكانه
shot(15, camMove([320, 540, 1], [320, 540, 1.08]), function (u, d, t) {
  var a = cue(15, "بيمسك"), k = ease(u / a), h = u > a, f1 = clamp((u - a) / 0.9), f2 = clamp((u - cue(15, "وياخد") + 0.1) / 0.8), S = vessel(t) + P_("M-400 880 H1100", "#c95b4e", 7), j = h ? 5 * Math.sin(t * 30) * clamp(1 - (u - a) * 2) : 0;
  S += carZ(320 + j, 770, 1.9, t, { name: 1, load: [f1 > 0 ? ["co", "bad"] : ["o2", "smile"], f2 > 0 ? ["co", "bad"] : ["o2", h ? "sad" : "smile"]] });
  if (!h) S += mol(lerp(-120, 110, k), lerp(330, 470, k), 1.7, "co", t, { face: "bad", gx: 4 });
  if (f1 > 0 && f1 < 1) S += mol(lerp(220, -160, f1), 600 - 300 * Math.sin(f1 * 2.2), 1.6, "o2", t, { face: "sad", rot: -f1 * 300 }) + ouch(220, 620, 170, t, 1 - f1);
  if (f2 > 0 && f2 < 1) S += mol(lerp(420, 840, f2), 600 - 300 * Math.sin(f2 * 2.2), 1.6, "o2", t, { face: "sad", rot: f2 * 300 }) + ouch(420, 620, 170, t, 1 - f2);
  S += pbub(320, 300, nk(u, 15, "بأكتر"), card(-230, -100, 460, 190, "#fffdf6") + T("أكتر من", 0, -40, 40, INK, 800) + T("٢٠٠ مرة", 0, 52, 88, RED_, 900));
  return S + tag("أول أكسيد الكربون", 320, 205, nk(u, 15, "أول") * (u < cue(15, "بأكتر") - 0.1 ? 1 : 0), RED_, 46);
});
// 16: المخ والقلب الأكسجين بيقل، وبعدين دوخة
shot(16, function (u, d) { var c = cue(16, "وتحس"); return u < c ? [320, 520, lerp(1, 1.06, u / c)] : [320, lerp(520, 430, ease((u - c) / 1)), lerp(1.06, 1.2, ease((u - c) / 1))]; }, function (u, d, t) {
  var c = cue(16, "وتحس"), q = ease((u - cue(16, "لمخك")) / 1.3), z = u > c, S = ZDEF + (z ? bgK("#d9d3c0", "#e8e4d2") : bgK("#cfdfe4", "#e3eef0")), i;
  if (z) for (i = 0; i < 4; i++) S += op(0.5, '<circle cx="320" cy="360" r="' + (200 + i * 70 + 14 * Math.sin(t * 3 + i)) + '" fill="none" stroke="#b9b08f" stroke-width="12" stroke-dasharray="' + (90 + i * 20) + ' 60" transform="rotate(' + f(t * 60 * (i % 2 ? 1 : -1)) + ' 320 360)"/>');
  S += zF(z ? 300 : 320, 520, 1.0, t, z ? { mood: "dizzy", pale: 0.9, head: 1, tilt: 7 * Math.sin(t * 2.4) } : { mood: q > 0.4 ? "worry" : "calm", xr: 1, brain: 1, bl: 1 - q, hc: mixC("#c9473c", "#7d6a72", q), hs: lerp(5, 2, q), pale: q * 0.7, look: [0, 4] });
  if (!z) { var n = Math.round(lerp(6, 1, q)); for (i = 0; i < n; i++) { var p = wrap(t * 0.5 + i / n, 0, 1); S += op(Math.sin(p * 3.14), mol(320 + (i % 2 ? 54 : -54), 740 - p * 230, 0.5, "o2", t)); }
    S += GB(552, 300, 1, R(-36, -150, 72, 300, "#fdf9ee", 5, 12) + R(-24, lerp(-136, 60, q), 48, lerp(274, 78, q), lerp(0, 1, q) > 0.6 ? RED_ : OXY, 0, 6) + T("أكسجين", 0, 192, 32, "#2577b0", 900)); return S; }
  for (i = 0; i < 5; i++) { var a = t * 2.6 + i / 5 * 6.283; S += GB(300 + 175 * Math.cos(a), 178 + 34 * Math.sin(a), 0.5, shape("M0 -46 L13 -14 L46 -12 L20 10 L30 44 L0 24 L-30 44 L-20 10 L-46 -12 L-13 -14 Z", "#f6c33c", false, 7), t * 80); }
  return S + tag("صداع", 158, 650, nk(u, 16, "بصداع"), RED_, 40) + tag("دوخة", 320, 745, nk(u, 16, "ودوخة"), "#9a6510", 40) + tag("غثيان", 480, 650, nk(u, 16, "وغثيان."), "#5d7a3a", 40);
});
// 17: الأمراض على المدى الطويل
shot(17, function (u, d) { var k = ease((u - cue(17, "والفم.") + 0.3) / 0.5); return [320, lerp(560, 480, k), lerp(1.04, 1.1, k)]; }, function (u, d, t) {
  var h = clamp((u - cue(17, "القلب") + 0.1) / 0.3), l = clamp((u - cue(17, "والرئة،") + 0.1) / 0.3), m = clamp((u - cue(17, "والفم.") + 0.1) / 0.2);
  var S = ZDEF + bgK("#e6d3c4", "#f2e5da") + zF(320, 520, 1.02, t, { mood: "worry", xr: 1, k: lerp(0.2, 0.9, clamp(u / 2.5)), hr: h, lr: l, mr: m, look: [0, 6] });
  S += pbub(520, 150, (u - cue(17, "الاستمرار،") + 0.1) / 0.3, calK(0, 0, t)) + lb2(345, 826, 500, 900, "القلب", h) + lb2(215, 790, 125, 900, "الرئة", l) + lb2(310, 446, 115, 360, "الفم", m);
  return S;
});
function calK(x, y, t) { var n = Math.floor(t * 5) % 12 + 1; return GB(x, y, 1, card(-72, -80, 144, 160) + R(-72, -80, 144, 42, RED_, 4, 10) + P_("M-36 -94 V-66 M36 -94 V-66", INK, 8) + T("شهر", 0, -48, 26, "#fff", 900) + T(ar(n), 0, 50, 76, INK, 900)); }
function lb2(px, py, lx, ly, txt, k) { return k <= 0 ? "" : P_("M" + px + " " + py + " L" + f(lerp(px, lx, k)) + " " + f(lerp(py, ly, k)), INK, 5) + circle(px, py, 9, RED_, false, 4) + tag(txt, lx, ly, k, RED_, 46); }
// 18: الميزان
function scaleZ(a, L_, R_) { var c = Math.cos(a / 57.3) * 190, s = Math.sin(a / 57.3) * 190, pan = function (x, y, inner) { return P_("M" + f(x) + " " + f(y) + " L" + f(x - 92) + " " + f(y + 330) + " M" + f(x) + " " + f(y) + " L" + f(x + 92) + " " + f(y + 330), INK, 4.4) + inner(x, y + 328) + shape("M" + f(x - 112) + " " + f(y + 326) + " H" + f(x + 112) + " Q" + f(x) + " " + f(y + 400) + " " + f(x - 112) + " " + f(y + 326) + " Z", BRS, true, 5); }; return shape("M304 330 H336 L350 930 H290 Z", "#8a6440", true, 5) + shape("M180 980 Q180 920 320 920 Q460 920 460 980 Z", "#8a6440", true, 5) + P_("M" + f(320 - c) + " " + f(330 - s) + " L" + f(320 + c) + " " + f(330 + s), INK, 27) + P_("M" + f(320 - c) + " " + f(330 - s) + " L" + f(320 + c) + " " + f(330 + s), BRS, 18) + circle(320, 330, 24, BRSD, false, 5) + pan(320 + c, 330 + s, R_) + pan(320 - c, 330 - s, L_); }
shot(18, camMove([320, 530, 1.04], [320, 540, 1]), function (u, d, t) {
  var a = 9 * Math.sin(t * 3.2); return bgK("#dccfe0", "#ece4ee") + scaleZ(a, function (x, y) { return GB(x, y + 4, 1, cigZ(0, 0, 0.46, t, 0)) + smk(x, y - 220, 130, t, 0.8, null, 5); }, function (x, y) { return SHI(x, y + 4, 0.31, t, { H: [[160, -366], [270, -380], [270, -40], [170, -20]] }); }) + tag("السيجارة", 140, 205, (u - 0.55) / 0.3, INK, 38) + tag("الشيشة", 500, 205, (u - 0.2) / 0.3, RED_, 38);
});
// 19: عداد الأنفاس
shot(19, camMove([320, 530, 0.98], [320, 530, 1.06]), function (u, d, t) {
  var e = cue(19, "ميتين") + 0.25, k = clamp((u - 0.3) / (e - 0.3)), n = Math.round(200 * ease(k)), S = bgK("#f2dcb8", "#faedd3") + R(-300, 975, 1300, 500, "#a8693f", 5), i;
  S += SHI(470, 975, 0.86, t, { bub: 1, H: [[160, -366], [260, -400], [250, -60], [150, -20]] }) + smk(470, 200, 200, t, 1);
  for (i = 0; i < 6; i++) { var p = wrap(t * 0.9 + i / 6, 0, 1); S += puff(330 - p * 300, 600 - 90 * Math.sin(p * 2 + i) - i * 16, 18 + 42 * p, 0.7 * (1 - p)); }
  S += GB(190, 400, 1 + (k >= 1 ? 0.05 * Math.sin(t * 8) : 0), card(-160, -120, 320, 240, "#fffdf6") + T(ar(n), 0, 40, 142, RED_, 900) + T("نَفَس", 0, 96, 42, INK, 800));
  return S + pbub(170, 790, nk(u, 19, "قعدة"), circle(0, 0, 108, "#8fa3ad", false, 6) + circle(0, 0, 88, "#fdf9ee", false, 5) + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(function (j) { var a = j / 12 * 6.283; return line(74 * Math.sin(a), -74 * Math.cos(a), 82 * Math.sin(a), -82 * Math.cos(a), INK, 5); }).join("") + '<path d="M0 0 V-70 A70 70 0 ' + (k > 0.5 ? 1 : 0) + ' 1 ' + f(70 * Math.sin(k * 6.28)) + ' ' + f(-70 * Math.cos(k * 6.28)) + ' Z" fill="#d9512c" opacity=".35"/>' + line(0, 0, 68 * Math.sin(k * 6.283), -68 * Math.cos(k * 6.283), RED_, 8) + circle(0, 0, 9, INK, false, 0)) + tag("قعدة واحدة", 170, 940, nk(u, 19, "الواحدة"), INK, 38);
});
// 20: تسع أضعاف
shot(20, function (u, d) { var k = ease((u - 0.8) / 2); return [320, lerp(640, 530, k), lerp(1.16, 1, k)]; }, function (u, d, t) {
  var a = cue(20, "أكتر"), z = cue(20, "تسع"), k = clamp((u - 0.7) / (z + 0.1 - 0.7)) * 9, S = bgK("#cfdfe4", "#e3eef0") + R(-300, 900, 1300, 600, "#c9b48c", 5), i, H = 82;
  for (i = 0; i < 9; i++) if (k > i) S += GB(420, 858 - i * H, pop((k - i) * 1.2), R(-82, -37, 164, 74, "#fffdf6", 5, 12) + mol(0, 0, 0.92, "co", t + i, { face: "bad", rot: 4 * Math.sin(t * 3 + i) }));
  S += GB(150, 858, 1, R(-82, -37, 164, 74, "#fffdf6", 5, 12) + mol(0, 0, 0.92, "co", t, { rot: 4 * Math.sin(t * 3) }));
  S += tag("سيجارة واحدة", 155, 965, nk(u, 20, "سيجارة") > 0 ? nk(u, 20, "سيجارة") : 0, INK, 31) + tag("قعدة شيشة", 465, 965, (u - 0.5) / 0.3, RED_, 36) + GB(150, 820, 0.46, cigZ(0, 0, 1, t, 0)) + smk(150, 580, 130, t, 0.8, null, 5);
  return S + SHI(585, 900, 0.34, t, { H: [[160, -366], [230, -380], [230, -40], [130, -10]] }) + pbub(160, 330, (u - z + 0.1) / 0.3, circle(0, 0, 128, "#fffdf6", false, 6) + T("×٩", 0, 48, 140, RED_, 900));
});
// 21: معسل من غير نيكوتين، الفحم هو هو
shot(21, function (u, d) { var k = ease((u - cue(21, "الفحم")) / 1.1); return [lerp(300, 318, k), lerp(600, 480, k), lerp(1.06, 1, k)]; }, function (u, d, t) {
  var c = cue(21, "الفحم"), k = clamp((u - cue(21, "بيطلّع") + 0.2) / 0.5), S = bgK("#dfe3cd", "#eef0e0") + R(-300, 930, 1300, 600, "#a8693f", 5);
  S += bowlZ(410, 560, 0.92, t, { heat: 0.8, co: k, ch: 420, cf: "bad" }) + R(372, 806, 76, 124, BRS, 5) + E(410, 930, 130, 16, BRSD, 5);
  S += GB(140, 930, 1, R(-112, -290, 224, 290, "#5d8a4a", 5.4, 10) + R(-112, -290, 224, 54, "#47703a", 5, 10) + circle(0, -140, 78, "#f8f2e4", false, 5) + T("معسل", 0, -252, 36, "#fff", 900) + T("بدون", 0, -146, 42, "#47703a", 900) + T("نيكوتين", 0, -102, 31, "#47703a", 900)) + check(52, 636, nk(u, 21, "نيكوتين،"));
  S += u > c - 0.1 ? ouch(410, 500, 250, t, clamp(1.6 - (u - c))) : "";
  return S + tag("نفس الغاز!", 300, 165, nk(u, 21, "نفس"), RED_, 56);
});
// 22: مش بديل آمن، والمية بس بتسهّل دخول الدخان
shot(22, function (u, d) { var c = cue(22, "والمية") - 0.1; return u < c ? [320, 530, lerp(0.98, 1.06, u / c)] : [320, lerp(520, 580, (u - c) / 2.6), lerp(1, 1.1, (u - c) / 2.6)]; }, function (u, d, t) {
  var c = cue(22, "والمية") - 0.1, S, i;
  if (u < c) { S = bgK("#f3cfc4", "#fae4dc") + R(-300, 975, 1300, 500, "#a8693f", 5) + SHI(320, 975, 0.84, t, { H: [[160, -366], [330, -400], [330, -120], [220, -50]] }) + smk(320, 210, 180, t, 1); return S + noX(320, 590, 260, nk(u, 22, "لأ،")) + tag("مش بديل آمن", 320, 930, nk(u, 22, "بديل"), RED_, 62); }
  var v = u - c, k = clamp(v / 2), HH = [[640, 1180], [760, 820], [560, 540], [376, 538]]; S = bgK("#cfe2ea", "#e6f2f4") + hoseZ(HH, t, 0) + zP(200, 400, 0.95, t, { xr: 1, in: k, k: k, shut: v < 1.2, hand: [248, 196] }) + GB(366, 537, 0.95, shape("M110 -17 L70 -14 L0 -8 V8 L70 14 L110 17 Z", "#b9803f", false, 4.4) + R(66, -17, 12, 34, BRS, 3.6, 3));
  S += flowZ([[362, 535], [300, 540], [240, 590], [172, 690], [166, 860]], 8, t, 0.55, 0.5); for (i = 0; i < 6; i++) { var q = bzP(HH, wrap(t * 0.6 + i / 6, 0, 1)); S += mol(q[0], q[1], 0.34, KN[i], t); }
  return S + GB(505, 225, 1, dropZ(0, 0, 0.6, t, { worry: 1 })) + tag("أسهل يدخل صدرك", 330, 990, nk(u, 22, "أسهل"), RED_, 48);
});
