// حزن الأم والجنين: مشهد لكل سطر. العالم 640×1045، ونص الكاميرا (320, 522)
function couch(t, o) { return lroomS(t, o.sun) + (o.back || "") + sofa(340, 660, 520, o.sun ? "#6f9f94" : "#66858a", o.sun ? "#8fb8ac" : "#7d9a9e") + (o.mid || "") + (o.no ? "" : sitP(o.x || 340, 440, o.s || 1.08, t, o)); }
function wombIn(x, y, r, k, t, o, col) { return inset(x, y, r, k, R(-r, -r, 2 * r, 2 * r, WOMB, 0) + G(-r * 0.1, -r * 0.36, r / 200, fetN(t, o || {})), col); }
// 0: بتعيط على الكنبة، والجنين؟
shot(0, camMove([320, 540, 1.0], [335, 520, 1.1]), function (u, d, t) {
  var c = nk(u, 0, "الجنين"), s = couch(t, { sad: 1, tears: 1, hands: "wipe" });
  return s + wombIn(486, 278, 100, c, t, { arm: 0.3 }, ORANGE) + (c > 0 ? P_("M438 520 L470 372", ORANGE, 5, ' stroke-dasharray="4 13" stroke-dashoffset="' + f(t * 40) + '"') : "") + qMark(556, 176, nk(u, 0, "بيتأثر؟"), t, 0.72);
});
// 1: الجنين مش شايف ولا فاهم
shot(1, camPush(320, 540, 1.0, 1.06), function (u, d, t) {
  var k = nk(u, 1, "شايف"), k2 = nk(u, 1, "ولا"), s = wombBig(t, { arm: 0.25 });
  s += inset(150, 240, 92, k, R(-100, -100, 200, 200, "#cdd3d2", 0) + G(0, 78, 1.15, faceC("W", t, { mood: "tired", lid: 0.5 }) + tear(-21, -36 + wrap(t * 26, 0, 26), 0.9) + tear(21, -40 + wrap(t * 26 + 13, 0, 26), 0.9))) + crossMark(150, 240, 1.7, (u - cue(1, "دموعها،") + 0.05) / 0.35);
  return s + trailDots(400, 400, 478, 300, ease(k2)) + cloud(500, 230, 1, T("ليه؟", 0, 18, 46, BLUE, 900), k2);
});
// 2: إزاي بيوصله؟
shot(2, camPush(330, 540, 0.98, 1.05), function (u, d, t) {
  var k = ease((u - 0.3) / 1.1), P = [[330, 190], [440, 300], [470, 430], [420, 560]], Q = []; for (var i = 0; i <= 24 * k; i++) Q.push(along(P, i / 24));
  var s = paper() + G(0, 30, 1, momS(t, {})); if (Q.length > 1) s += P_(smooth(Q), ORANGE, 7, ' stroke-dasharray="4 15" stroke-dashoffset="' + f(-t * 50) + '"');
  return s + qMark(520, 330, nk(u, 2, "إزاي"), t, 1.25) + tag("الزعل", 480, 175, nk(u, 2, "الزعل"), ORANGE, 34);
});
// 3: المخ بيبعت إشارة للغدتين
shot(3, function (u, d) { var a = cue(3, "بيبعت"), k = ease((u - a) / 1.4); return [lerp(330, 335, k), lerp(350, 470, k), 1.2]; }, function (u, d, t) {
  var a = cue(3, "بيبعت") - 0.1, b = cue(3, "لغدتين"), k = ease((u - a) / 1.3);
  var s = paper() + G(0, 30, 1, momS(t, { gb: ease((u - cue(3, "مخها") + 0.2) / 0.4), sig: u > a ? k : 0, gl: ease((u - b) / 0.5) }));
  return s + lab_(300, 150, 470, 200, "المخ", ORANGE, ease((u - cue(3, "مخها") + 0.1) / 0.5), 34) + lab_(250, 532, 490, 420, "الغدتين", "#a87614", ease((u - b + 0.1) / 0.5), 34) + lab_(236, 600, 140, 690, "الكلى", "#8d3f38", ease((u - cue(3, "الكلى.") + 0.2) / 0.4), 34);
});
// 4: الغدتين من قدام بيطلعوا كورتيزول
shot(4, camPush(320, 540, 1.0, 1.07), function (u, d, t) {
  var a = cue(4, "بيطلعوا"), k = ease((u - a + 0.1) / 0.6), s = paper(), i;
  s += R(298, 100, 44, 1100, "#cf4a40", 3) + R(348, 100, 34, 1100, "#6d86ad", 3) + tube([[320, 690], [250, 690], [222, 680]], 20, "#cf4a40") + tube([[360, 690], [410, 690], [420, 680]], 20, "#6d86ad");
  [[-1, 160], [1, 482]].forEach(function (q) {
    s += '<g transform="translate(' + q[1] + ' 660) scale(' + q[0] + ' 1)">' + shape("M20 -140 C-60 -150 -96 -60 -88 20 C-84 110 -30 160 30 136 C70 116 66 60 44 30 C26 6 30 -20 52 -50 C76 -90 62 -134 20 -140 Z".replace(/-88 20/, "-88 20"), "#b8564a", true, 3.6) + '</g>';
    s += '<circle cx="' + q[1] + '" cy="500" r="' + f(110 + 8 * Math.sin(t * 7)) + '" fill="url(#glowO)" opacity="' + f(k) + '"/>' + G(q[1], 520, 1 + 0.03 * Math.sin(t * 7) * k, shape("M-86 24 C-78 -40 -30 -76 6 -70 C46 -64 78 -20 82 30 C50 0 -40 -8 -86 24 Z", "#e8b93c", true, 3.4) + P_("M-54 0 C-30 -40 20 -48 54 -4", "#b98a1e", 4));
  });
  if (k > 0) for (i = 0; i < 26; i++) { var p = wrap(t * 0.36 + hash(i), 0, 1), L_ = i % 2, x0 = L_ ? 482 : 160, z = along([[x0, 478], [x0 + (L_ ? -50 : 50) + (hash(i + 8) - 0.5) * 120, 330 + hash(i + 3) * 60], [365, 470], [365, 60]], p); s += op(k * Math.min(1, (1 - p) * 5), cort(z[0], z[1], 10 + 3 * hash(i + 1))); }
  return s + lab_(500, 490, 520, 300, "الغدة", "#a87614", ease((u - 0.2) / 0.5), 34) + lab_(140, 720, 130, 890, "الكلية", "#8d3f38", ease((u - 0.5) / 0.5), 34) + tag("الكورتيزول", 400, 930, nk(u, 4, "الكورتيزول."), ORANGE, 46);
});
// 5: القلب والنفس والدم
shot(5, function (u, d) { var k = ease((u - cue(5, "والكورتيزول") + 0.3) / 0.9); return [lerp(350, 335, k), lerp(400, 510, k), 1.22]; }, function (u, d, t) {
  var c = ease((u - cue(5, "والكورتيزول") + 0.2) / 0.5), n = ease(nk(u, 5, "ونفسها")), h = 1 - c, s = paper() + G(0, 30, 1, momS(t, { beat: 6.5, breath: 5.5, cor: c, cor2: 1, gl: c * 0.8 }));
  s += op(h, card(410, 330, 170, 84) + trace(420, 376, 150, function (i) { i = i <= 1 ? i * 150 : i; var q = wrap((i + t * 170) / 50, 0, 1); return q < 0.24 ? -28 * Math.sin(q * 13.1) : q < 0.4 ? 13 * Math.sin((q - 0.24) * 19.6) : 0; }, "#d8362e", 4));
  for (var i = 0; i < 3; i++) { var p = wrap(t * 0.9 + i / 3, 0, 1); s += op(n * h * (1 - p), P_("M" + f(372 + p * 60) + " " + f(236 + i * 9) + " q14 -9 28 0 q14 9 28 0", BLUE, 5)); }
  return s + op(c, lab_(244, 560, 480, 420, "الكورتيزول", ORANGE, c, 30));
});
// 6: المشيمة
shot(6, function (u, d) { var k = ease((u - 0.2) / 1.4); return [lerp(310, 360, k), lerp(500, 660, k), lerp(1.25, 1.62, k)]; }, function (u, d, t) {
  var a = cue(6, "المشيمة،"), fd = ease(nk(u, 6, "بتغذي", 0.5)), s = paper() + G(0, 30, 1, momS(t, { beat: 5, cor: 1, cor2: 1, gp: ease((u - a + 0.1) / 0.4) * (1 - fd * 0.6), food: fd }));
  return s + lab_(300, 660, 264, 852, "المشيمة", "#8d3340", ease((u - a + 0.15) / 0.5), 30) + lab_(352, 620, 430, 478, "غذا وأكسجين", OLIVE, fd, 24);
});
// دم الأم/ناحية الجنين
function placTags(k) { return op(k, tag("دم الأم", 165, 190, 1, "#a8332c", 30) + tag("ناحية الجنين", 196, 735, 1, BLUE, 26)); }
var CORD = [[320, 650], [334, 720], [410, 750], [470, 810], [478, 900], [440, 970], [372, 980]];
function cordDown(t, arm, mood) { return tube(CORD, 20, "#c9a7c4") + G(330, 850, 0.86, fetN(t, { arm: arm, mood: mood })); }
// 7: الحارس على الباب
shot(7, function (u, d) { var k = ease((u - cue(7, "حارس") + 0.5) / 0.7); return [320, lerp(480, 520, k), lerp(1.0, 1.28, k)]; }, function (u, d, t) {
  var k = (u - cue(7, "حارس") + 0.25) / 0.4, s = placBig(t, {}) + cordDown(t, 0.2) + placTags(1);
  for (var i = 0; i < 9; i++) s += cort(110 + hash(i) * 420, 240 + hash(i + 2) * 120 + Math.sin(t * 2 + i) * 14, 13);
  return s + pbub(320, 520, k, guard(0, 0, 1.18, t, { h: [[-84, -34], [84, -34]] })) + tag("ممنوع!", 474, 396, nk(u, 7, "واقف"), ORANGE, 32);
});
// 8: بيبطّل مفعول معظم الكورتيزول
function stream(t, k, pass) {
  var s = "", i; for (i = 0; i < 16; i++) {
    var p = wrap(t * 0.3 + i / 16, 0, 1), sd = i % 2 ? 1 : -1, ok = i % 8 === 3;
    if (p < 0.45) { var q = p / 0.45; s += cort(lerp(60 + hash(i) * 520, 320 + sd * 96, q * q), lerp(150, 480, q), 13); }
    else if (ok && pass) { var q2 = (p - 0.45) / 0.55, z = along([[320, 500]].concat(CORD), q2); s += cort(z[0], z[1], 11); }
    else { var q3 = (p - 0.45) / 0.55; s += op(1 - q3 * q3 * q3, cort(320 + sd * (96 + q3 * 170), 480 - Math.sin(q3 * 3.14) * 120 - q3 * 30, 13, DEAD) + crossMark(320 + sd * (96 + q3 * 170), 480 - Math.sin(q3 * 3.14) * 120 - q3 * 30, 0.26, 1).replace(new RegExp(ORANGE, "g"), "#5c584f")); }
  } return s;
}
shot(8, camPush(320, 510, 1.18, 1.1), function (u, d, t) {
  var a = Math.sin(t * 9) * 10, s = placBig(t, {}) + cordDown(t, 0.2) + placTags(1) + guard(320, 520, 1.18, t, { h: [[-82, -40 + a], [82, -40 - a]], gx: Math.sin(t * 4) }) + stream(t, 1, 0);
  return s + tag("إنزيم", 500, 700, nk(u, 8, "إنزيم"), OLIVE, 38) + tag("بطل مفعوله", 480, 300, nk(u, 8, "ويبطّل"), "#5c584f", 30);
});
// 9: جزء صغير بيعدي
shot(9, camMove([320, 540, 1.08], [340, 720, 1.0]), function (u, d, t) {
  var s = placBig(t, { open: 0.5 }); s += cordDown(t, 0.25) + stream(t, 1, 1) + guard(320, 500, 0.92, t, { h: [[-100, -30], [100, -30]], gy: 3 });
  return s + tag("جزء صغير", 160, 800, nk(u, 9, "جزء"), OLIVE, 36);
});
// 10: مش معناها إنك أذيتيه
shot(10, camMove([335, 520, 1.1], [320, 540, 1.0]), function (u, d, t) {
  var c = cue(10, "مش") - 0.1, k = ease((u - c) / 0.6), s = op(1, couch(t, { sad: k < 0.5, tears: 1 - k, hands: k < 0.5 ? "wipe" : "belly", sun: k >= 0.5 }));
  return s + wombIn(500, 270, 104, (u - c - 0.1) / 0.35, t, { arm: 0.3, mood: "smile" }, OLIVE) + check(585, 185, (u - cue(10, "أذيتي") + 0.1) / 0.35);
});
// 11: تجربة اليابان
var HW = [["#2b1d16", "#8fa47e", "#a9b4c4", "#4a3226"], ["#5a3018", "#d9a43a", "#7d8a99", "#7d4a28"]];
function lab(t, k, u, mk) {
  var s = R(-600, -600, 1840, 2300, k > 0.5 ? "#e6dcc2" : "#8b96a0", 0) + '<rect x="-600" y="-600" width="1840" height="2300" fill="url(#hatch)" opacity=".35"/>' + R(-600, 930, 1840, 700, k > 0.5 ? "#c9b48c" : "#6b6458", 0) + line(-600, 930, 1240, 930, INK, 3);
  s += film(320, 300, t, k);
  [160, 480].forEach(function (x, i) { s += R(x - 98, 560, 196, 270, "#54718a", 3.2, 24) + R(x - 108, 756, 216, 66, "#6d8ba4", 3, 14) + sitP(x, 640, 0.66, t + i, { sad: k < 0.5, tears: k < 0.5 ? 1 : 0, cols: HW[i], hands: "belly" }); });
  return s;
}
shot(11, camPush(320, 530, 0.98, 1.04), function (u, d, t) {
  var a = nk(u, 11, "اليابان،"), b = cue(11, "وراقبوا"), s = lab(t, 0);
  s += pbub(92, 200, a, R(-62, -42, 124, 84, "#fff", 3.4, 6) + circle(0, 0, 25, "#c8323a", false, 0.1));
  return s + pbub(320, 690, (u - b) / 0.4, usScreen(0, 0, 0.46, t, { arm: 0.6, sp: 5 })) + tag("السونار", 320, 900, nk(u, 11, "بالسونار."), BLUE, 38);
});
// 12 و22: حركة الدراعات على السونار
function armMeter(x, y, k, col) { var s = card(x - 250, y, 500, 128) + T("حركة الدراعات", x, y + 44, 32, INK, 900) + R(x - 220, y + 66, 440, 40, "#ece2cc", 2.8, 20), w = 432 * clamp(k); return s + '<rect x="' + f(x + 216 - w) + '" y="' + (y + 70) + '" width="' + f(w) + '" height="32" rx="16" fill="' + col + '"/>'; }
shot(12, camPush(320, 530, 1.0, 1.05), function (u, d, t) {
  var a = cue(12, "أقل") - 0.35, k = ease((u - a) / 0.8), q = 0.8 - 0.55 * k, s = paper() + usScreen(320, 420, 1.0, t, { arm: 0.75 - 0.6 * k, sp: 5 });
  s += armMeter(320, 760, q, k > 0.5 ? BLUE : OLIVE) + (k > 0 ? arrow(590, 700, 590, 745 + 40 * k, ORANGE, 9, k) : "");
  return s + inset(538, 250, 82, nk(u, 12, "والأم"), R(-100, -100, 200, 200, "#cdd3d2", 0) + G(0, 72, 1.05, faceC("W", t, { mood: "tired", lid: 0.5 }) + tear(-21, -38 + wrap(t * 26, 0, 26), 0.8)));
});
// 13: الحزن بيطوّل
shot(13, camMove([320, 540, 1.0], [335, 510, 1.08]), function (u, d, t) {
  var k = ease((u - 0.5) / 2), pg = Math.max(0, u) * 7, fr = wrap(pg, 0, 1), day = Math.min(30, 1 + Math.floor(pg * 1.6)), s = couch(t, { sad: 1, hands: "belly", face: { lid: 0.6 } });
  s += '<rect x="-600" y="-600" width="1840" height="2300" fill="#2c3440" opacity="' + f(0.3 * k) + '"/>' + gcloud(340, 215, 0.6 + 0.95 * k, t, mix("#8d97a1", "#4d5763", k));
  for (var i = 0; i < 10; i++) s += op(k, line(240 + i * 22, 290 + wrap(t * 90 + i * 37, 0, 90), 237 + i * 22, 306 + wrap(t * 90 + i * 37, 0, 90), "#aebcc8", 3));
  s += calP(112, 420, 150, 1, "يوم", T(ar(day), 112, 545, 62, INK, 900)); if (fr < 0.6 && u < 2.6) s += G(112 - fr * 120, 480 - fr * 90, 1, R(-60, 0, 120, 90, "#fbf7ec", 2.4, 4), -fr * 50);
  return s + tag("اكتئاب", 340, 225, nk(u, 13, "لاكتئاب."), "#3d4a5c", 40);
});
// 14: الأكل والنوم والمتابعة
shot(14, function (u, d) { return [320, 540, 1.0 + 0.03 * u / d]; }, function (u, d, t) {
  var s = paper(), row = function (y, w, inner) { return pbub(320, y, nk(u, 14, w), card(-270, -128, 540, 256) + inner); };
  s += row(260, "أكلها", G(-74, 10, 0.96, E(0, 26, 140, 54, "#fff", 3.2) + E(0, 20, 96, 34, "#ece7da", 2.2) + E(-20, 6, 46, 24, "#d8b26a", 2.4) + E(34, 10, 34, 17, "#8fae5a", 2.2) + P_("M-166 -30 V70 M-176 -30 V0 q10 12 20 0 V-30", STEEL, 7) + P_("M-20 -26 q-8 -10 0 -20", "#b9b4a6", 4)) + T("أكلها", 175, 0, 42, ORANGE, 900) + T("بيقل", 175, 48, 34, INK, 800));
  s += row(545, "ونومها", clipD("M-262 -120 H76 V120 H-262 Z", R(-262, -120, 338, 240, NW, 0) + shape("M22 -96 a30 30 0 1 0 22 48 a24 24 0 1 1 -22 -48 Z", "#f4e3a0", false, 2.4) + R(-250, 40, 320, 90, "#f7f2e6", 3, 20) + G(-110, 92, 1.1, faceC("W", t, { mood: "tired", lid: 0.12, gx: Math.sin(t * 1.3) }))) + digital(20, 10, 0.8, "3:00") + T("نومها", 175, 0, 42, BLUE, 900) + T("بيتلخبط", 175, 48, 34, INK, 800));
  s += row(830, "وتهمل", G(-90, -105, 1, calP(0, 10, 190, 1, "ميعاد", G(0, 118, 0.9, circle(0, 0, 40, "#dfe9d0", false, 3) + P_("M-14 -18 V2 a14 14 0 0 0 28 0 V-18 M0 16 V26", INK, 4)), OLIVE)) + crossMark(-90, 18, 1.5, (u - cue(14, "متابعة")) / 0.35) + T("المتابعة", 175, 0, 42, OLIVE, 900) + T("بتتنسي", 175, 48, 34, INK, 800));
  return s;
});
// 15: ولادة بدري ووزن أقل
function bundleB(x, y, s, t) { return G(x, y, s, shape("M-90 20 C-96 -30 -30 -50 40 -40 C100 -36 116 0 104 30 C60 50 -50 52 -90 20 Z", "#f1d9a8", true, 3.2) + P_("M-50 -26 C-20 0 0 20 10 44 M20 -40 C10 -10 40 20 60 40", "#c9a55e", 3) + circle(-92, -8, 40, FETS, false, 3) + P_("M-114 -8 q7 6 14 0 M-92 -8 q7 6 14 0 M-102 8 q6 4 12 0", INK, 3) + P_("M-104 -46 q10 -12 20 0", "#7a5236", 4)); }
shot(15, camPush(320, 540, 1.0, 1.03), function (u, d, t) {
  var a = nk(u, 15, "للولادة"), mv = ease((u - cue(15, "بدري،") + 0.3) / 0.7), b = nk(u, 15, "ولوزن"), s = paper(), i, h = "";
  if (u < cue(15, "باحتمال") + 0.3) s += op(1 - ease((u - cue(15, "باحتمال")) / 0.3), gcloud(320, 330, 1.3, t, "#5d6874") + T("اكتئاب", 320, 335, 46, "#fff", 900) + T("من غير علاج", 320, 385, 32, "#fff", 800) + G(320, 640, 1, card(-120, -70, 240, 190) + R(-56, -10, 112, 90, "#f0a04b", 3, 10) + R(-48, -36, 96, 28, "#fff", 3, 6) + R(-56, 14, 112, 36, "#fff", 2) + crossMark(0, 30, 1.7, nk(u, 15, "غير"))));
  h = card(-270, -190, 540, 370) + T("ولادة بدري", 0, -132, 42, ORANGE, 900); for (i = 0; i < 9; i++) h += R(236 - (i + 1) * 52, -80, 46, 66, i === 8 ? "#f2d3b0" : "#ece2cc", 2.4, 6) + T(ar(i + 1), 236 - i * 52 - 29, -36, 28, INK, 900);
  var mx = lerp(-209, -157, mv); h += T("شهور الحمل", 0, 20, 26, GREY, 800) + P_("M-209 60 H" + f(mx + 14), ORANGE, 6, ' stroke-dasharray="10 9"') + G(mx, 106, 0.55, bundleB(30, 0, 1, t)) + P_("M" + f(mx) + " 66 V-6 M" + f(mx - 12) + " 10 L" + f(mx) + " -8 L" + f(mx + 12) + " 10", ORANGE, 6);
  s += pbub(320, 330, a, h);
  var wob = Math.sin(t * 6) * 0.06 * Math.exp(-Math.max(0, u - cue(15, "ولوزن")) * 1.2), nd = lerp(0.6, -0.62, ease((u - cue(15, "ولوزن") - 0.1) / 0.7)) + wob * 3;
  s += pbub(320, 740, b, card(-270, -190, 540, 390) + T("وزن أقل", 0, -132, 42, BLUE, 900) + bundleB(0, -36, 0.95, t) + shape("M-150 8 H150 L126 36 H-126 Z", STEEL, true, 3) + R(-100, 36, 200, 140, "#6d8ba4", 3.2, 14) + circle(0, 104, 58, "#fbf7ec", false, 3) + [-1, -0.5, 0, 0.5, 1].map(function (q) { var n = q * 1.2; return line(Math.sin(n) * 44, 104 - Math.cos(n) * 44, Math.sin(n) * 53, 104 - Math.cos(n) * 53, INK, 3); }).join("") + line(0, 104, Math.sin(nd) * 42, 104 - Math.cos(nd) * 42, ORANGE, 6) + circle(0, 104, 7, INK, false, 0));
  return s;
});
// 16: احتمال مش أكيد، والعلاج موجود
shot(16, camPush(320, 540, 1.0, 1.05), function (u, d, t) {
  var a = lerp(-1.1, -0.1, ease((u - 0.1) / 0.8)) + Math.sin(t * 5) * 0.05, c = cue(16, "والعلاج") - 0.1, k = ease((u - c) / 0.5), s = paper(), arc = function (a0, a1, col) { return P_("M" + f(Math.sin(a0) * 170) + " " + f(-Math.cos(a0) * 170) + " A170 170 0 0 1 " + f(Math.sin(a1) * 170) + " " + f(-Math.cos(a1) * 170), col, 48); };
  s += G(320, 410, 1, card(-260, -250, 520, 330) + P_("M" + f(-Math.sin(1.42) * 170) + " " + f(-Math.cos(1.42) * 170) + " A170 170 0 0 1 " + f(Math.sin(1.42) * 170) + " " + f(-Math.cos(1.42) * 170), INK, 55) + arc(-1.4, -0.46, "#9db866") + arc(-0.46, 0.46, "#eebf4a") + arc(0.46, 1.4, "#d8573a") + line(0, 0, Math.sin(a) * 150, -Math.cos(a) * 150, INK, 9) + circle(0, 0, 17, INK, false, 0) + T("أكيد", 190, 45, 32, "#a8332c", 900) + T("قليل", -190, 45, 32, OLIVE, 900) + T("احتمال", 0, 52, 34, INK, 900)) + crossMark(510, 455, 1.1, nk(u, 16, "أكيدة،"));
  if (k > 0) s += '<circle cx="320" cy="760" r="' + f(230 * k + 8 * Math.sin(t * 4)) + '" fill="#ffe9a8" opacity=".7"/>' + pbub(320, 730, (u - c) / 0.4, fig(-90, -46, 0.72, "D", t, { legs0: 1, face: { mood: "smile", gx: 0.8 } }) + fig(80, -40, 0.72, "W", t, { legs0: 1, face: { mood: "smile", gx: -0.8 } }) + E(80, 62, 42, 45, BLOUSE, 2.4)) + R(120, 868, 400, 60, WOOD3, 3, 8) + check(320, 640, (u - c - 0.3) / 0.35);
  return s + tag("العلاج موجود", 320, 960, (u - c) / 0.35, OLIVE, 40);
});
// 17: أكتر من أسبوعين → الدكتور
shot(17, function (u, d) { return [320, 540, 1.0 + 0.04 * u / d]; }, function (u, d, t) {
  var a = cue(17, "كلمي") - 0.15, k = ease((u - a) / 0.5), n = clamp((u - 0.3) / (cue(17, "أسبوعين،") - 0.1)) * 14, s = lroomS(t, 0), h = "", i;
  for (i = 0; i < 14; i++) { var x = 180 - (i % 7) * 60, y = 108 + Math.floor(i / 7) * 92; h += R(x - 26, y - 34, 52, 78, "#fbf7ec", 2, 6) + T(ar(i + 1), x, y - 2, 26, INK, 800); if (n > i) h += op(clamp((n - i) * 2), P_("M" + (x - 16) + " " + (y + 12) + " l32 24 m0 -24 l-32 24", ORANGE, 6)); }
  h = card(-230, 0, 460, 300) + R(-230, 0, 460, 54, ORANGE, 2.6, 12) + T("أسبوعين", 0, 40, 34, "#fff", 900) + h;
  s += sofa(340, 660, 520, "#66858a", "#7d9a9e") + sitP(lerp(340, 220, k), 440, 1.08, t, { sad: k < 0.6, hands: k > 0.5 ? "phone" : "belly", face: k > 0.6 ? { mood: "calm" } : null, under: "" });
  if (k > 0.5) s += G(276, 402, 1, R(-13, -36, 26, 56, "#24262b", 2.4, 6), 12);
  s += op(1 - k, G(340, 96, 0.68, h));
  if (k > 0) { s += pbub(480, 300, (u - a) / 0.4, circle(6, 7, 128, INK, false, 0) + clipD("M-128 0 A128 128 0 1 0 128 0 A128 128 0 1 0 -128 0 Z", R(-140, -140, 280, 280, "#dcebe4", 0) + fig(0, 30, 1.05, "D", t, { legs0: 1, face: { mood: "smile" } })) + '<circle r="128" fill="none" stroke="' + OLIVE + '" stroke-width="8"/>'); for (i = 0; i < 3; i++) { var p = wrap(t * 1.1 + i / 3, 0, 1); s += op(k * (1 - p), P_("M" + f(306 + p * 30) + " " + f(350 - p * 16) + " q14 14 10 34", ORANGE, 6)); } }
  return s + tag("كلمي دكتورك", 440, 480, nk(u, 17, "دكتورك."), OLIVE, 32);
});
// 18: اطلبي مساعدة فورا
shot(18, camMove([320, 550, 1.0], [320, 520, 1.1]), function (u, d, t) {
  var a = cue(18, "اطلبي") - 0.35, k = ease((u - a) / 0.8), sc = k > 0.7;
  var s = lroomS(t, sc) + sofa(340, 660, 560, "#6f9f94", "#8fb8ac");
  s += gcloud(230, 200, 1.0 * (1 - k * 0.55), t, "#77828d");
  s += G(lerp(760, 470, k), 446, 1, sitP(0, 0, 1.02, t + 1, { cols: ["#8a4a2a", "#3f8f8a", "#5b6474", "#a86a44"], hands: "hold2", noBelly: 1, face: { mood: "calm", gx: -1 }, sad: 0 }));
  s += sitP(lerp(330, 210, k), 440, 1.08, t, { sad: 1, hands: sc ? "hold" : "belly", face: { gx: sc ? 1 : 0, lid: 0.35, mood: sc ? "calm" : "tired" } });
  if (sc) s += circle(336, 602, 17, SKINB, false, 2.6) + heart(336, 545 + Math.sin(t * 3) * 5, 1.1, "#d8362e");
  return s + tag("فورًا", 440, 200, nk(u, 18, "فورًا"), ORANGE, 48) + tag("إنتي مش لوحدك", 320, 900, nk(u, 18, "وماتستنيش."), OLIVE, 36);
});
// 19: ماتوقفيش العلاج
shot(19, camPush(320, 530, 1.0, 1.06), function (u, d, t) {
  var b = nk(u, 19, "ماتوقفيهوش"), s = paper() + R(-600, 890, 1840, 700, "#d9c6a0", 0) + line(-600, 890, 1240, 890, INK, 3);
  s += fig(140, 460, 1.0, "D", t, { face: { mood: "calm", gx: 1 }, arms: [[[90, 100], [84, 180]], [[96, 80], [120, 40]]] }) + fig(500, 460, 1.0, "W", t, { face: { mood: "calm", gx: -1 }, arms: [[[78, 104], [84, 196]], [[10, 60], [10, 120]]] }) + E(500, 604, 60, 66, BLOUSE, 2.8) + '<ellipse cx="500" cy="604" rx="60" ry="66" fill="url(#hatch)"/>' + armS([546, 490], [574, 556], [530, 584], BLOUSE);
  s += pbub(310, 330, (u - 0.15) / 0.4, G(0, 0, 1.15 + 0.02 * Math.sin(t * 4), R(-54, -40, 108, 130, "#f0a04b", 3, 14) + R(-46, -72, 92, 36, "#fff", 3, 8) + R(-54, -4, 108, 58, "#fff", 2.4) + T("العلاج", 0, 34, 28, INK, 900)));
  s += pbub(520, 230, b, card(-86, -92, 172, 184) + G(0, -46 + Math.sin(t * 3) * 8, 0.42, R(-54, -40, 108, 130, "#f0a04b", 5, 14) + R(-46, -72, 92, 36, "#fff", 5, 8) + R(-54, -4, 108, 58, "#fff", 4), 24) + shape("M-44 6 H44 L34 78 H-34 Z", "#8d9aa4", true, 3) + R(-50, -2, 100, 13, "#6d7a84", 3, 4) + line(-16, 22, -12, 66, INK, 3) + line(16, 22, 12, 66, INK, 3)) + crossMark(520, 234, 1.9, b - 1);
  return s + tag("اسألي الدكتور الأول", 320, 960, nk(u, 19, "دماغك."), OLIVE, 34);
});
// 20: الزوج بيساعد
shot(20, camMove([335, 510, 1.08], [320, 540, 1.0]), function (u, d, t) {
  var a = cue(20, "كلمة") - 0.2, k = ease((u - a) / 0.8), b = ease((u - cue(20, "وإيد") + 0.2) / 0.6), s = lroomS(t, k > 0.5) + sofa(340, 660, 560, "#6f9f94", "#8fb8ac");
  s += gcloud(230, 205, 0.95 * (1 - k * 0.95), t, "#77828d");
  s += sitP(220, 440, 1.08, t, { sad: k < 0.5, hands: "belly", face: { gx: 1 } });
  s += fig(lerp(720, 490, ease((u + 0.3) / 0.9)), 430, 1.1, "M", t, { arms: [[[86, 96], [66, 128]], [[86, 96], [-8, 128]]], armF: 1, face: { mood: "smile", gx: -1 } });
  if (b > 0) s += op(b, G(456, 556, 1, E(0, 10, 82, 17, "#fff", 3) + shape("M-46 4 C-44 -34 44 -34 46 4 Z", "#d8b26a", true, 2.6) + heatW(0, -30, t, 1, 3, "#c9a48a", 26)) + circle(410, 574, 14, SKINB, false, 2.4) + circle(508, 574, 14, SKINB, false, 2.4));
  s += bubble("أنا جنبك", 400, 200, (u - a) / 0.35, 38); for (var i = 0; i < 5; i++) { var p = wrap(t * 0.35 + i / 5, 0, 1); s += op(k * Math.sin(p * 3.14), heart(270 + i * 26, 370 - p * 170, 0.7, "#d8362e")); }
  return s;
});
// 21: الفيلم المبهج
shot(21, camPush(320, 530, 1.04, 0.98), function (u, d, t) {
  var k = ease((u - cue(21, "كان") + 0.1) / 0.6), s = lab(t, k);
  return s + pbub(92, 200, 1, R(-62, -42, 124, 84, "#fff", 3.4, 6) + circle(0, 0, 25, "#c8323a", false, 0.1)) + tag("فيلم مبهج", 320, 545, nk(u, 21, "مبهج."), ORANGE, 38);
});
// 22: الأجنة حركت دراعاتها أكتر
shot(22, camPush(320, 530, 1.0, 1.05), function (u, d, t) {
  var a = cue(22, "الأجنة") - 0.1, k = ease((u - a) / 0.9), s = paper() + usScreen(320, 420, 1.0, t, { arm: 0.15 + 0.85 * k, sp: 5 + 0 * k, mood: "smile" });
  s += armMeter(320, 760, 0.25 + 0.7 * k, ORANGE);
  s += inset(538, 250, 82, (u - 0.1) / 0.35, R(-100, -100, 200, 200, "#f6e3b8", 0) + G(0, 72, 1.05, faceC("W", t, { mood: "smile" })), ORANGE);
  for (var i = 0; i < 6; i++) { var p = wrap(t * 0.4 + i / 6, 0, 1); s += op(k * Math.sin(p * 3.14), heart(90 + i * 92, 720 - p * 480, 0.95, "#d8362e")); }
  return s + sparkle(320, 400, t, k, 6, 280);
});
