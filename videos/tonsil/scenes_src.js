// ══ المشاهد (نفس ترتيب script.txt) ══
var still_ = function (z) { return camPush(320, 522, z || 1, (z || 1) + 0.06); };
var heldT = function (t, o, st) { return zF(320, 570, 0.9, t, o) + tissueZ(320, 880, 1.3, t) + GB(74, 890, 1.15, fistZ(), -20) + GB(566, 890, 1.15, '<g transform="scale(-1 1)">' + fistZ() + '</g>', 20) + stoneZ(320, 875, st, t); };
function tissueZ(x, y, s, t) { return GB(x, y, s, shape("M-190 -70 L-120 -110 L-30 -84 L60 -116 L150 -84 L196 -96 L180 20 L204 100 L90 126 L10 104 L-90 130 L-196 96 L-176 10 Z", "#fdfbf3", false, 6) + P_("M-150 -60 L-90 20 L-140 84 M130 -60 L90 10 L140 80 M-20 -60 L-40 -20", "#d9d3c0", 6)); }
// 0: كحة، وبعدين الحتة في المنديل
shot(0, function (u, d) { var c = cue(0, "حتة") - 0.1; return u < c ? [320, 522, lerp(0.98, 1.04, u / c)] : [320, lerp(522, 560, (u - c) / 2.5), lerp(1, 1.1, (u - c) / 2.5)]; }, function (u, d, t) {
  var c = cue(0, "حتة") - 0.1, S, i;
  if (u < c) {
    var j = Math.abs(Math.sin(u * 6)), q = ease((u - cue(0, "وطلعت")) / 0.35), T0 = tissueZ(330, 300, 0.62, t);
    S = bgK("#d7e3dc", "#eaf1ea") + zP(190 + 14 * j, 400 + 12 * j, 1.0, t, { shut: 1, brow: 1, hand: [330, 330], over: E(160, 143, 17, 12 + 12 * j, "#5a1f26", 5) + T0 });
    for (i = 0; i < 8; i++) { var p = wrap(u * 2 + i / 8, 0, 1); S += op((1 - p) * 0.9, P_("M" + f(400 + 90 * p) + " " + f(540 + (i - 3.5) * 26 * (0.5 + p)) + " l34 " + f((i - 3.5) * 7), "#7d9a94", 7)); }
    return S + op(q, stoneZ(lerp(370, 530, q), lerp(545, 690, q * q), 0.32, t, { rot: u * 200 }));
  }
  var v = u - c; 
  return bgK("#d7e3dc", "#eaf1ea") + heldT(t, { mood: "worry", look: [0, 12] }, 0.72 * pop(v / 0.3 + 0.1)) + stinkZ(320, 790, 230, t, ease(nk(u, 0, "ريحتها")), 5);
});
// 1: مش أكل، دي حصوة لوز
shot(1, still_(1), function (u, d, t) {
  var S = bgK("#f0dcae", "#f8ecd0"), b = cue(1, "حصوة") - 0.2, k = ease((u - b) / 0.4), x = nk(u, 1, "عادية،");
  S += GB(320, 260, 1, [0, 1, 2].map(function (i) { return pbub((i - 1) * 170, 6 * Math.sin(t * 3 + i), (u - 0.1 - i * 0.15) / 0.35, circle(0, 0, 72, "#fdf9ee", false, 5) + crumbZ(0, 0, 1.6, i, i * 30)); }).join("")) + [0, 1, 2].map(function (i) { return xM ? noX(150 + i * 170, 260, 58, x - i * 0.3) : ""; }).join("");
  S += P_("M430 800 L560 960", INK, 60) + P_("M430 800 L560 960", "#b9803f", 46) + circle(320, 650, 222, "#aeb7bd", false, 7) + circle(320, 650, 194, "#fdf9ee", false, 6) + '<circle cx="320" cy="650" r="190" fill="url(#hatch)"/>' + stoneZ(320, 650, lerp(0.7, 1.7, k), t, { rot: 6 * Math.sin(t * 1.5) }) + P_("M170 590 C186 530 230 486 290 474", "#fff", 16, ' opacity=".85"');
  return S + tag("حصوة لوز", 320, 925, nk(u, 1, "حصوة"), "#c4532c", 62);
});
// 2: جوه زورك؟
shot(2, camMove([320, 560, 0.98], [320, 610, 1.3]), function (u, d, t) { return mouthT(t, { front: qMark(320, 640, nk(u, 2, "حصوة"), t, 1.25) }); });
// 3: اللوزتين
shot(3, camMove([320, 560, 1.12], [320, 590, 1.28]), function (u, d, t) {
  var k = ease((u - 0.05) / 0.4), q = nk(u, 3, "جنبين"), a = 10 * Math.sin(t * 5);
  return mouthT(t, { L: { gl: k }, Rr: { gl: k }, front: pbub(196, 612, q, GB(112 - a, 0, 0.55, arrK(0, 0, 1, 1, "#ffc93c"), 90)) + pbub(444, 612, q, GB(-112 + a, 0, 0.55, arrK(0, 0, 1, 1, "#ffc93c"), -90)) + tag("لوزة", 196, 790, nk(u, 3, "كتلتين"), "#c4532c", 42) + tag("لوزة", 444, 790, nk(u, 3, "كتلتين") - 0.3, "#c4532c", 42) });
});
// 4: المناعة بتتعرف على الميكروبات
shot(4, camMove([320, 560, 1.0], [320, 520, 1.08]), function (u, d, t) {
  var S = tonS(t, {}), i, m = ease((u - cue(4, "الميكروبات") + 0.5) / 0.8);
  for (i = 0; i < 7; i++) { var p = wrap(t * 0.22 + i / 7, 0, 1); S += op(m, bug(lerp(-60, 700, p), 325 + 45 * Math.sin(i * 2 + p * 5), 0.72, t, i, { c: ["#7fb04a", "#a678c4", "#e09a3c"][i % 3] })); }
  [[30, 520], [180, 480], [462, 482], [610, 524]].forEach(function (q, i) { var z = pop((u - cue(4, "مناعتك") + 0.2 - i * 0.12) / 0.4); S += z > 0 ? wbcF(q[0], q[1] - 30 * Math.max(0, Math.sin(t * 3 + i * 1.6)), 1.35 * z, t, i, m > 0.4 ? "alert" : "calm") : ""; });
  return S + tag("خلايا المناعة", 320, 905, nk(u, 4, "مناعتك") * (1), "#28406e", 48) + tag("ميكروبات", 320, 190, nk(u, 4, "الميكروبات"), "#56702a", 46);
});
// 5: من بره لجوه: الجيوب
shot(5, function (u, d) { var c = cue(5, "مليان") - 0.15; return u < c ? [lerp(320, 205, ease(u / c)), lerp(590, 610, ease(u / c)), lerp(1.2, 2.5, ease(u / c))] : [320, lerp(620, 580, (u - c) / 2), lerp(1.12, 1, ease((u - c) / 1.2))]; }, function (u, d, t) {
  var c = cue(5, "مليان") - 0.15; if (u < c) return mouthT(t, {});
  var a = 9 * Math.sin(t * 5), q = nk(u, 5, "حفر"); return tonS(t, {}) + [99, 320, 541].map(function (x, i) { return pbub(x, 330 + a, q - i * 0.35, arrK(0, 0, 0.62, 1, "#ffc93c")); }).join("") + tag("جيوب ضيقة", 320, 910, nk(u, 5, "وجيوب"), "#c4532c", 56);
});
// 6: بيتحشر فيها
shot(6, camMove([320, 540, 1.0], [320, 640, 1.22]), function (u, d, t) {
  var a = cue(6, "فتافيت") - 0.5; return tonS(t, { food: clamp((u - a) / 2.4) * 1, mu: ease((u - cue(6, "ومخاط.") + 0.15) / 0.6) }) + tag("أكل", 150, 330, nk(u, 6, "فتافيت"), "#9a5a1a", 44) + tag("خلايا ميتة", 425, 330, nk(u, 6, "وخلايا"), "#a8627c", 42) + tag("مخاط", 320, 925, nk(u, 6, "ومخاط."), "#6b7420", 46);
});
// 7: البكتيريا
shot(7, camMove([320, 620, 1.15], [320, 690, 1.42]), function (u, d, t) {
  var b = cue(7, "البكتيريا"), c = cue(7, "فتتجمع"), k = u < c ? 0.25 * ease((u - b + 0.2) / 0.6) + 0.1 * ease((u - b - 0.6) / 0.8) : 0.35 + 0.65 * ease((u - c) / 1.3);
  return tonS(t, { food: 1, mu: 1, bact: k }) + tag("بكتيريا", 320, 900, nk(u, 7, "البكتيريا"), "#56702a", 42);
});
// 8: كالسيوم
shot(8, camMove([320, 690, 1.4], [320, 690, 1.5]), function (u, d, t) {
  var k = ease((u - cue(8, "الكالسيوم") + 0.1) / 0.5), m = ease((u - cue(8, "بيترسبوا")) / 1.3); return tonS(t, { food: 1, mu: 1 - 0.6 * m, bact: 1 - 0.35 * m, ca: k, st: m * 0.8, h: 0 }) + tag("كالسيوم وأملاح", 320, 900, nk(u, 8, "الكالسيوم"), "#2f6b8a", 40);
});
// 9: حصوة
shot(9, camMove([320, 690, 1.5], [320, 700, 1.3]), function (u, d, t) {
  var h = ease((u - 0.1) / 1.1); return tonS(t, { st: 0.8 + 0.2 * h, h: h, over: sparkle(320, 728, t, ease((u - cue(9, "حصوة")) / 0.4), 7, 130) }) + tag("حصوة!", 320, 905, nk(u, 9, "حصوة"), "#c4532c", 54);
});
// 10: الريحة
shot(10, camMove([320, 640, 1.12], [320, 540, 1.0]), function (u, d, t) {
  var k = ease((u - cue(10, "بتطلّع") + 0.1) / 0.6), S = tonS(t, { st: 1, h: 1, bact: 0.62 }), i;
  S += stinkZ(320, 660, 420, t, k, 3);
  for (i = 0; i < 6; i++) { var p = wrap(t * 0.3 + i / 6, 0, 1); S += op(k * Math.sin(p * 3.14), GB(320 + 190 * (hash(i + 2) - 0.5) * p * 2.4, lerp(640, 170, p), 0.9, circle(0, 0, 32, GAS, false, 5) + T("S", 0, 15, 42, INK, 900))); }
  S += tag("غازات كبريت", 320, 930, nk(u, 10, "كبريت،"), "#56702a", 50);
  return S + pbub(478, 290, nk(u, 10, "ريحة") , circle(0, 0, 122, "#fdf9ee", false, 7) + eggZ(0, 20, 0.95, t) + stinkZ(0, -30, 80, t, 1, 2));
});
// 11: غسيل السنان والريحة ترجع
shot(11, still_(1), function (u, d, t) {
  var r = ease((u - cue(11, "والريحة") + 0.1) / 0.5), b = ease((u - 0.1) / 0.4) - r, S = bgK("#cfe3e6", "#e6f1f1"), i; for (i = 0; i < 7; i++) S += P_("M" + (-60 + i * 130) + " -200 V1300 M-300 " + (i * 180 - 40) + " H1000", "#b5d0d4", 4);
  S += zF(320, 650, 1.45, t, { mood: r > 0.4 ? "worry" : "smile", look: [0, r > 0.4 ? 10 : 0] });
  if (b > 0.01) { S += GB(320, 540, 1, R(-62, -26, 124, 42, "#fff", 6, 20) + P_("M-34 -24 V14 M-8 -24 V14 M18 -24 V14 M42 -24 V14", "#cfc8b4", 4)) + GB(0, 300 * (1 - b), 1, brushZ(345 + 34 * Math.sin(u * 20), 592, 1.05, 8, t)); for (i = 0; i < 7; i++) S += circle(270 + 110 * hash(i), 572 + 26 * hash(i + 4) + 4 * Math.sin(t * 5 + i), 11 + 9 * hash(i + 8), "#fff", false, 3); S += sparkle(320, 530, t, b, 6, 130); }
  S += stinkZ(320, 520, 300, t, r, 5) ;
  return S + tag("الريحة رجعت!", 320, 965, nk(u, 11, "ترجع."), "#c4532c", 56);
});
// 12: حاجة واقفة في الزور
shot(12, camMove([320, 522, 1.0], [310, 535, 1.07]), function (u, d, t) {
  var S = bgK("#f3d3cf", "#f9e6e0") + zP(240, 380, 1.15, t, { brow: 1, shut: u > cue(12, "بوجع") ? 1 : 0 }), k = ease((u - cue(12, "واقفة") + 0.2) / 0.4), p = ease((u - cue(12, "بوجع")) / 0.4);
  // الزور باين: من البق لتحت
  var D = "M412 546 C350 552 306 574 286 636 C270 690 250 720 246 800"; S += P_(D, INK, 50) + P_(D, "#e9a79c", 39) + P_(D, "#8e3f42", 20);
  S += '<circle cx="284" cy="650" r="150" fill="url(#zRed)" opacity="' + f(Math.max(0.35 * k, p) * (0.7 + 0.3 * Math.sin(t * 7))) + '"/>' + stoneZ(290, 640, 0.42 * pop(k * 0.4), t);
  if (p > 0) { var q = wrap(u * 0.9, 0, 1), P = [[412, 546], [330, 556], [292, 610]], a = pathPt(P, q); S += op(1 - q * 0.5, circle(a[0], a[1], 13, "#8cc9e6", false, 4)) + ouch(284, 650, 76, t, p); }
  return S + tag("حاجة واقفة", 400, 900, nk(u, 12, "واقفة"), "#c4532c", 46);
});
// 13: الوجع يسمّع في الودن
shot(13, camMove([290, 480, 1.05], [300, 500, 1.18]), function (u, d, t) {
  var S = bgK("#f3d3cf", "#f9e6e0") + zP(260, 430, 1.25, t, { brow: 1 }), k = ease((u - cue(13, "يسمّع")) / 0.9), e = ease((u - cue(13, "ودنك،")) / 0.4), i, P = [[318, 690], [250, 640], [200, 560], [222, 480]];
  S += '<circle cx="318" cy="690" r="120" fill="url(#zRed)" opacity="' + f(0.8 + 0.2 * Math.sin(t * 7)) + '"/>' + GB(318, 690, 0.42, tonB(0, 0, 1, t, { red: 0.6, st: 1 }));
  var d_ = P.slice(0, 1).concat([1, 2, 3, 4, 5, 6, 7, 8].map(function (j) { return pathPt(P, j / 8 * k); })), dd = poly(d_); if (k > 0.02) S += P_(dd, INK, 17) + P_(dd, "#ffd45a", 10);
  for (i = 0; i < 4; i++) { var p = wrap(t * 0.9 + i / 4, 0, 1), a = pathPt(P, p * k); S += op(k, circle(a[0], a[1], 10, "#fff", false, 3.4)); }
  S += op(e, '<circle cx="228" cy="455" r="100" fill="url(#zRed)" opacity="' + f(0.7 + 0.3 * Math.sin(t * 7)) + '"/>');
  var h = nk(u, 13, "مع"); return S + pbub(440, 800, h, circle(0, 0, 112, "#fdf9ee", false, 7) + earZ(0, 0, 0.85)) + check(524, 872, nk(u, 13, "سليمة.")) + tag("اللوزة", 190, 850, (u - 0.1) / 0.4, "#c4532c", 42);
});
// 14: دراسة الأشعة
function ctZ(x, y, s, t) { var g = R(-250, -210, 500, 400, "#eef2f2", 6, 60) + circle(0, -10, 150, "#c9d5d8", false, 6) + circle(0, -10, 112, "#2b3a46", false, 6), i; for (i = 0; i < 10; i++) { var a = i * 0.628 + t * 3; g += circle(131 * Math.cos(a), -10 + 131 * Math.sin(a), 7, i % 5 ? "#8fa3ab" : "#ffc93c", false, 2); } g += R(-330, 60, 660, 30, "#5f7f93", 5, 12) + R(-24, 90, 48, 110, "#8fa3ab", 5) + GB(0, 20, 1, circle(-62, 4, 34, SK1, false, 5) + P_("M-94 -6 C-92 -38 -50 -44 -32 -18", HRZ, 13) + R(-26, -22, 240, 58, SHB, 5, 26)); g += op(0.5 + 0.3 * Math.sin(t * 6), P_("M-62 -118 V60", "#7fe0ff", 9)); return GB(x, y, s, g); }
function headS(x, y, s, t, i, on) { var hc = ["#2c211b", "#5a3a22", "#8a8a8a", "#1f1a17", "#7a4a26"][i % 5], sc = ["#4f7aa0", "#c4803c", "#6f8a4a", "#8f6aa0", "#b85a52"][(i * 3) % 5]; return GB(x, y, s, (on ? '<circle r="96" fill="url(#glowO)" opacity="' + f(on * (0.75 + 0.25 * Math.sin(t * 5 + i))) + '"/>' : "") + shape("M-56 86 C-56 40 -30 34 0 34 C30 34 56 40 56 86 Z", sc, true, 4.6) + circle(0, 0, 38, SK1, false, 4.6) + shape("M-40 -2 C-46 -48 46 -50 40 -2 C26 -22 -20 -24 -40 -2 Z", hc, false, 4) + circle(-13, 4, 4.4, INK, false, 0) + circle(13, 4, 4.4, INK, false, 0) + P_("M-9 19 q9 6 18 0", INK, 3.6) + (on ? GB(26, 46, 1, stoneZ(0, 0, 0.27 * pop(on * 0.4), t)) : "")); }
shot(14, function (u, d) { var k = ease((u - cue(14, "حوالي") + 0.3) / 0.8); return [320, lerp(440, 530, k), lerp(1.12, 1, k)]; }, function (u, d, t) {
  var S = labW(t) ? plainW("#dfe7e6") : "", i, q = (u - cue(14, "أربعة") + 0.1); S += '<circle cx="320" cy="480" r="430" fill="#edf2f0"/>' + ctZ(320, 360, 0.98, t);
  for (i = 0; i < 10; i++) { var on = [1, 3, 5, 9].indexOf(i), z = pop((u - cue(14, "حوالي") + 0.5 - i * 0.05) / 0.35); if (z > 0) S += headS(84 + (i % 5) * 118, 660 + Math.floor(i / 5) * 150, 0.98 * z, t, i, on < 0 ? 0 : clamp((q - on * 0.16) / 0.3)); }
  return S + tag("٤ من كل ١٠", 320, 965, nk(u, 14, "عشرة"), "#c4532c", 60);
});
// 15: ما يحسوش
shot(15, still_(1), function (u, d, t) {
  var S = bgK("#f0dcae", "#f8ecd0") + zF(250, 620, 1.3, t, { mood: "smile", look: [4, 0] }), q = nk(u, 15, "ما") + 0.6, i;
  for (i = 0; i < 3; i++) { var p = wrap(t * 0.4 + i / 3, 0, 1); S += op(Math.sin(p * 3.14), T("♪", 490 + 42 * i, 400 - 110 * p + 24 * i, 74, "#c4532c", 900)); }
  S += P_("M262 540 L400 690", INK, 5) + pbub(452, 760, q, circle(0, 0, 142, "#fdf9ee", false, 7) + tonB(0, 0, 1.05, t, { st: 1 }));
  return S + tag("مش حاسس بحاجة", 320, 965, nk(u, 15, "يحسوش"), "#2f7f4a", 50);
});
// 16: تعمل إيه
shot(16, still_(1), function (u, d, t) {
  var S = bgK("#cfdde8", "#e5eef4") + zF(255, 640, 1.08, t, { look: [5, -10], head: 1 }); return S + qMark(300, 205, nk(u, 16, "إيه"), t, 1.3) + pbub(510, 260, nk(u, 16, "عندك؟"), stoneZ(0, 0, 0.8, t));
});
// 17: غرغرة والحصوة بتطلع
shot(17, function (u, d) { var c = cue(17, "وده") - 0.15; return u < c ? [320, 540, lerp(1, 1.08, u / c)] : [320, lerp(610, 530, ease((u - c) / 2.2)), lerp(1.15, 1, ease((u - c) / 2.2))]; }, function (u, d, t) {
  var c = cue(17, "وده") - 0.15, i; if (u < c) {
    var S = bgK("#cfe3e6", "#e6f1f1") + desk(880), s = nk(u, 17, "وملح،"); S += E(320, 892, 190, 24, INK, 0, ' opacity=".18"') + smk(320, 440, 190, t, 0.8, "#fff") + glassZ(320, 890, 1.75, t, 1, s > 0);
    S += GB(470, 300, pop(s + 0.3), P_("M0 0 L170 -110", INK, 27) + P_("M0 0 L170 -110", "#c3cacb", 17) + E(-30, 20, 66, 34, "#c3cacb", 5.4) + E(-34, 10, 48, 20, "#fff", 4), -14 + 4 * Math.sin(t * 8)); if (s > 0) for (i = 0; i < 12; i++) { var p = wrap(u * 1.6 + hash(i), 0, 1); S += R(390 + 40 * hash(i + 2) - 30 * p, lerp(330, 500, p), 9, 9, "#fff", 2); }
    return S + tag("مية دافية", 190, 300, nk(u, 17, "دافية"), "#2f6b8a", 46) + tag("+ ملح", 190, 400, s, "#2f6b8a", 46);
  }
  var k = ease((u - cue(17, "تتحرك") + 0.1) / 0.5), o = ease((u - cue(17, "وتطلع.") + 0.15) / 0.75); return tonS(t, { st: 1, h: 1, water: 1, sx: 14 * k * Math.sin(t * 14) * (1 - o), out: 440 * o }) + tag("بتطلع!", 320, 925, nk(u, 17, "وتطلع."), "#2f7f4a", 56);
});
// 18: سنان ولسان، خيط، مية
shot(18, still_(0.99), function (u, d, t) {
  var S = bgK("#cfe3e6", "#e6f1f1"), c = function (y, k, col, inner) { k = pop(k); return k > 0 ? GB(320, y, k, R(-270 + 8, -118 + 9, 540, 236, INK, 0, 30) + R(-270, -118, 540, 236, col, 6, 30) + inner) : ""; }, w = 26 * Math.sin(t * 11);
  S += c(285, (u + 0.1) / 0.35, "#fdf1e6", toothZ(-170, 4, 0.95) + shape("M30 -60 C80 -96 190 -92 214 -20 C232 50 190 84 120 80 C50 78 4 -20 30 -60 Z", "#e58a86", true, 5.4) + P_("M60 -40 C110 -30 150 0 170 40", "#b9575a", 6) + brushZ(-20 + w, -20, 0.62, 12, t));
  S += c(550, nk(u, 18, "ونضّف"), "#eef4e4", [-150, 0, 150].map(function (x) { return toothZ(x, 10, 1.05); }).join("") + P_("M-250 " + f(-40 + w * 0.4) + " Q-76 " + f(70 + w) + " -74 " + f(10 + w) + " Q-60 " + f(-60 + w * 0.4) + " 76 " + f(-90 + w * 0.3) + " L250 -96", INK, 10) + P_("M-250 " + f(-40 + w * 0.4) + " Q-76 " + f(70 + w) + " -74 " + f(10 + w) + " Q-60 " + f(-60 + w * 0.4) + " 76 " + f(-90 + w * 0.3) + " L250 -96", "#5fb0a8", 5));
  S += c(815, nk(u, 18, "واشرب"), "#e2eff6", glassZ(-130, 96, 0.74, t, 1) + dropZ(110, 6, 0.48, t, {}));
  return S;
});
// 19: اوعى تحفر
shot(19, camMove([320, 560, 1.06], [300, 590, 1.2]), function (u, d, t) {
  var c = cue(19, "عشان"), h = ease((u - cue(19, "تجرحها") + 0.1) / 0.4), j = 7 * Math.sin(t * 9), out = ease((u - c) / 0.4), F = "";
  var a = ease(nk(u, 19, "بدبوس") * 0.9), b = ease(nk(u, 19, "ملقاط") * 0.9), e = ease(nk(u, 19, "ضفرك،") * 0.9);
  F += GB(lerp(560, 214, a) + 420 * out, lerp(900, 640, a) + j, 1, P_("M0 0 L250 190", INK, 17) + P_("M0 0 L250 190", "#c3cacb", 9) + circle(262, 200, 30, "#d8392e", false, 6), 0);
  F += GB(lerp(330, 236, b) + 420 * out, lerp(20, 556, b) + j, 0.42, tweezV(0, 0, 1, 0, 26), 32) ;
  F += GB(lerp(-120, 120, e) - 300 * out, lerp(820, 690, e) - j, 1.5, hand(0, 0, 1, 50));
  F += noX(196, 900 - 300 + 12, 128, (u - cue(19, "ضفرك،") - 0.25) / 0.3 * (out > 0.9 ? 1 : 1)) ; if (h > 0) F = "";
  return mouthT(t, { L: { st: 1, red: h, cut: h, gl: 0 }, Rr: {}, front: (a > 0 || e > 0 ? F : "") + tag("ممكن تنزف", 360, 860, nk(u, 19, "وتنزف."), "#d8392e", 48) });
});
// 20: الدكتور
shot(20, still_(1), function (u, d, t) {
  var c = cue(20, "دكتور") - 0.15, S; if (u < c) { S = tonS(t, { st: 1.25, h: 1, bact: 0.3 }); return S + tag("كبيرة أو بترجع", 320, 930, nk(u, 20, "كبيرة"), "#c4532c", 48); }
  S = plainW("#d5e6e3") + R(-300, 860, 1300, 500, "#b9cfca", 5) + R(40, 150, 170, 210, "#fdf9ee", 6, 10) + earZ(125, 255, 0.72) + GB(0, 0, 1, fikF(270, 560, 1.18, t, { mood: "smile", look: [8, 6] }));
  var k = ease((u - cue(20, "يشيلها") + 0.1) / 0.5); S += GB(500, 640 - 60 * k, 1, P_("M-120 210 L0 0", INK, 24) + P_("M-120 210 L0 0", "#c3cacb", 15) + stoneZ(18, -42, 0.62 * (0.6 + 0.4 * k), t) + GB(-126, 226, 1.25, fistZ(), -40)) + sparkle(518, 540, t, k, 6, 110);
  return S + tag("في العيادة", 320, 965, nk(u, 20, "العيادة."), "#2f7f4a", 56);
});
// 21: آخر حل
shot(21, camMove([320, 620, 1.06], [320, 500, 1.0]), function (u, d, t) {
  var S = bgK("#f0dcae", "#f8ecd0"), q = nk(u, 21, "آخر"), B = [[0, 790, "١", "غرغرة ونضافة", "#6f9a4a"], [1, 600, "٢", "الدكتور يشيل الحصوة", "#d99a2b"], [2, 410, "٣", "شيل اللوزتين", "#c4532c"]];
  [2, 1, 0].forEach(function (i) { var b = B[i], x = 24 + i * 56, z = ease((u + 0.35 - i * 0.18) / 0.4); S += GB(0, 60 * (1 - z), 1, op(z, R(x, b[1], 900, 900, b[4], 6) + R(x + 3, b[1] + 3, 900, 20, "#fff", 0, 0, ' opacity=".3"') + circle(x + 66, b[1] + 102, 44, "#fdf9ee", false, 5) + T(b[2], x + 66, b[1] + 122, 54, INK, 900) + T(b[3], (x + 120 + 615) / 2, b[1] + 118, i === 1 ? 38 : 46, "#fff", 900))); });
  S += pbub(430, 285, (u + 0.1) / 0.4, tonB(-64, 0, 0.72, t, { red: 0.2 }) + tonB(64, 0, 0.72, t, {}));
  return S + tag("آخر حل", 190, 290, q, "#c4532c", 54);
});
// 22: علامات الكشف
shot(22, still_(0.99), function (u, d, t) {
  var S = bgK("#f3c9b9", "#f9e0d4"), c = function (y, k, txt, inner) { k = pop(k); return k > 0 ? GB(320, y, k, R(-272 + 8, -108 + 9, 544, 216, INK, 0, 30) + R(-272, -108, 544, 216, "#fdf9ee", 6, 30) + GB(-160, 0, 1, inner) + T(txt, 90, 18, 50, "#c4532c", 900)) : ""; }, p = 1 + 0.06 * Math.sin(t * 6);
  S += c(265, nk(u, 22, "نزيف،"), "نزيف", dropS(0, 10, 2.5 * p, "#d3261c") + dropS(62, 46, 1.1, "#d3261c"));
  S += c(505, nk(u, 22, "لوزة"), "لوزة أكبر", tonB(-50, 20, 0.46, t, {}) + tonB(40, 0, 0.84 * p, t, { red: 0.7 }));
  S += c(745, nk(u, 22, "وجع"), "وجع مستمر", ouch(0, 0, 62, t, 1) + calW(0, 0, 0.9, "أيام", "٧", 1));
  return S + tag("اكشف على طول", 320, 955, nk(u, 22, "اكشف"), "#d8392e", 62);
});
// 23: مش خطيرة، والريحة جاية منين
shot(23, function (u, d) { var c = cue(23, "عرفت") - 0.1; return u < c ? [320, 522, lerp(1, 1.06, u / c)] : [320, lerp(600, 560, (u - c) / 2), lerp(1.12, 1.0, ease((u - c) / 1.6))]; }, function (u, d, t) {
  var c = cue(23, "عرفت") - 0.1; if (u < c) { var S = bgK("#d7e3dc", "#eaf1ea") + heldT(t, { mood: u > cue(23, "غالبًا") ? "smile" : "calm", look: [0, 10] }, 0.72); return S + check(530, 420, nk(u, 23, "مش")) + tag("غالبًا مش خطيرة", 320, 200, nk(u, 23, "خطيرة،"), "#2f7f4a", 48); }
  return tonS(t, { st: 1, h: 1, bact: 0.62 }) + stinkZ(320, 660, 440, t, 1, 3) + tag("من هنا!", 320, 925, nk(u, 23, "منين."), "#56702a", 60);
});
