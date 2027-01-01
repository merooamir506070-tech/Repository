// ══ المشاهد (نفس ترتيب script.txt) ══
var still_ = function (z) { return camPush(320, 530, z || 1, (z || 1) + 0.06); };
// 0: الترابيزة، الرئتين بيتملوا
shot(0, function (u, d) { return [320, 530, lerp(0.9, 0.95, ease(u / d))]; }, function (u, d, t) { var k = ease((u - 0.5) / 2.2); return bench(t, k, k, 1) + qMark(320, 300, nk(u, 0, "فعلًا؟"), t, 0.8); });
// 1: الاتنين داخلين على صدر واحد
shot(1, still_(0.98), function (u, d, t) {
  var k = ease((u - 0.5) / 1.6), S = bgK("#dfe6df", "#eef3ea"), i;
  S += zF(320, 560, 0.98, t, { mood: "calm", look: [0, 5] });
  var X = "M-176 74 Q-176 54 -156 54 H156 Q176 54 176 74 V440 Q176 464 156 464 H-156 Q-176 464 -176 440 Z";
  S += GB(320, 560, 0.98, shape(X, "#1f3446", false, 6) + clipD(X, lungs2(0, 220, 0.7, t, { k: k, c: "#6f665e", dk: 0.9 }, { k: k, c: VP, dk: 0.1 })));
  for (i = 0; i < 7; i++) { var p = wrap(t * 0.5 + i / 7, 0, 1), a = pathPt([[110, 640], [190, 420], [306, 490]], p), b = pathPt([[530, 640], [450, 420], [334, 490]], p), o = clamp(Math.min(p, 1 - p) * 8) * 0.85; S += puff(a[0], a[1], 17, o, "#77706a") + puff(b[0], b[1], 17, o, VP); }
  S += cigZ(66, 900, 0.66, t, 8) + vapeV(574, 900, 0.66, t, -8);
  return S + tag("مش واحد!", 320, 985, nk(u, 1, "مش"), "#c4532c", 52);
});
// 2: جنب بعض
shot(2, still_(1), function (u, d, t) {
  var k = ease((u - 0.1) / 0.7), S = '<rect x="-400" y="-400" width="720" height="2000" fill="#e5dccd"/><rect x="320" y="-400" width="720" height="2000" fill="#ddd5ee"/>' + P_("M320 -300 V1400", INK, 6);
  S += E(160, 925, 110, 20, INK, 0, ' opacity=".18"') + E(480, 925, 110, 20, INK, 0, ' opacity=".18"');
  S += smk(lerp(-260, 160, k), 430, 200, t, 0.9) + cigZ(lerp(-260, 160, k), 910, 1.02, t) + mist(lerp(900, 480, k), 440, 190, t, 0.9) + vapeU(lerp(900, 480, k), 430, 1.02, t);
  return S + pbub(320, 650, (u - cue(2, "جنب")) / 0.35, circle(6, 7, 74, INK, false, 0) + circle(0, 0, 74, "#fdf9ee", false, 6) + T("ضد", 0, 22, 62, "#c4532c", 900));
});
// 3: الحرارة
shot(3, still_(1), function (u, d, t) {
  var S = bgK("#f5cfb4", "#fbe5d4"), q = nk(u, 3, "الحرارة."), v = 0.3 + 0.25 * ease(q);
  S += '<circle cx="320" cy="640" r="380" fill="url(#glowO)" opacity="' + f(0.5 + 0.2 * Math.sin(t * 5)) + '"/>' + thermV(320, 830, 1, v + 0.3 * clamp(q), "#d8392e", t) + cigZ(130, 900, 0.9, t, -6) + smk(90, 470, 180, t, 0.8) + vapeU(510, 474, 0.9, t, 6) + mist(520, 470, 180, t, 0.8);
  return S + badge("١", 320, 235, (u - 0.05) / 0.35) + tag("الحرارة", 320, 965, q, "#c4532c", 56);
});
// 4: السيجارة بتحرق لحد 900
shot(4, function (u, d) { var k = ease((u - cue(4, "وطرفها")) / 1); return [320, lerp(600, 540, k), lerp(1, 1.08, k)]; }, function (u, d, t) {
  var k = ease((u - cue(4, "وطرفها")) / 2), S = bgK("#4a3c38", "#63504a") + smk(230, 380, 330, t, 1, "#b5aea6", 11) + cigSec(230, 480, 1.05, t, { h: 0.6 + 0.4 * k });
  S += thermV(520, 860, 1, lerp(0.06, 0.9, k), "#ff5a1c", t) + tag("تبغ", 230, 880, nk(u, 4, "التبغ،"), "#7a4a1c", 48);
  return S + (k > 0.02 ? tag(ar(Math.round(900 * k / 10) * 10) + "°", 500, 300, k * 3, "#d8392e", 64) : "");
});
// 5: الفيب: سلك بيسخن سائل
shot(5, function (u, d) { var a = cue(5, "سلك") - 0.2, b = cue(5, "لحد"), k = ease((u - a) / 0.8), q = ease((u - b) / 0.9); return [lerp(lerp(320, 300, k), 320, q), lerp(lerp(560, 640, k), 530, q), lerp(lerp(0.98, 1.12, k), 1, q)]; }, function (u, d, t) {
  var h = ease((u - cue(5, "سلك")) / 0.8), m = ease((u - cue(5, "بيسخن") - 0.3) / 0.9), S = bgK("#d9d2ec", "#ece7f7") + vapeSec(215, 640, 0.84, t, { h: h, m: m, top: -560 });
  S += thermV(545, 870, 0.78, lerp(0.06, 0.28, h), VP, t) + pbub(545, 360, nk(u, 5, "حرق،"), GB(0, 0, 0.9, shape("M0 -62 C34 -30 52 0 44 32 C36 62 -36 62 -44 32 C-50 8 -26 -4 -24 -28 C-10 -20 -4 -34 0 -62 Z", "#ff7a2a", false, 5) + shape("M0 -6 C16 8 22 24 16 38 C10 50 -12 50 -16 38 C-20 24 -6 16 0 -6 Z", "#ffd45a", false, 0))) + noX(545, 360, 56, (u - cue(5, "حرق،") - 0.15) / 0.3);
  S += label(277, 640, 385, 590, "سلك", "#c4532c", ease((u - cue(5, "سلك")) / 0.5), 28) + label(310, 500, 375, 470, "سائل", "#9a6510", ease((u - cue(5, "سائل")) / 0.5), 28);
  return S + tag("رذاذ", 400, 205, nk(u, 5, "رذاذ."), VPD, 50);
});
// 6: إيه اللي طالع منهم
shot(6, still_(1), function (u, d, t) {
  var q = nk(u, 6, "إيه"), S = labV(t) + desk(900) + smk(160, 640, 360, t, 1, "#8f8880", 13) + mist(480, 640, 360, t, 1, 13) + cigZ(160, 905, 0.62, t) + vapeU(480, 614, 0.62, t);
  [[160, "#77706a"], [480, VP]].forEach(function (p, i) { S += pbub(p[0], 440, (q * 0.35 - i * 0.15) / 0.35, P_("M58 74 L112 138", INK, 34) + P_("M58 74 L112 138", "#b9803f", 22) + circle(0, 0, 98, "#fdfaf1", false, 9) + puff(-6, 10, 42, 0.9, p[1]) + T("؟", 0, 34, 100, INK, 900)); });
  return S + badge("٢", 320, 235, (u - 0.05) / 0.35);
});
// 7: 7000 مادة و70 مسرطنة
shot(7, still_(1), function (u, d, t) {
  var b = cue(7, "منهم") - 0.15, S = bgK("#cfc8bd", "#e6e0d5"), i, n = Math.round(7000 * ease((u - cue(7, "أكتر")) / 1.4));
  if (u < b) { S += cigZ(320, 1120, 0.9, t) + smk(320, 720, 420, t, 1, "#9b948b", 12); for (i = 0; i < 30; i++) { var p = wrap(t * 0.2 + i / 30, 0, 1); S += op(clamp(Math.min(p, 1 - p) * 9), mol(320 + (hash(i) - 0.5) * 660 * Math.sqrt(p), 720 - p * 520, 0.45 + 0.45 * hash(i + 8), KN[i % 8], t + i)); } return S + (n ? tag("+" + ar(n), 320, 800, 1, "#c4532c", 92) + tag("مادة كيميائية", 320, 925, nk(u, 7, "مادة،"), INK, 42) : ""); }
  var v = u - b; S += card(40, 255, 560, 450, "#fdf9ee"); for (i = 0; i < 700; i++) { var X = 66 + (i % 35) * 15, Y = 282 + Math.floor(i / 35) * 21, r = i % 100 === 37 + 6 * (Math.floor(i / 100) % 5), on = r && v > 0.25 + (i / 700) * 0.6; S += '<circle cx="' + X + '" cy="' + Y + '" r="' + f(on ? 11 + 2 * Math.sin(t * 6 + i) : 4.6) + '" fill="' + (on ? "#d8392e" : "#b9ac95") + '"' + (on ? ' stroke="' + INK + '" stroke-width="3"' : "") + '/>'; }
  S += T("كل نقطة = ١٠ مواد", 320, 752, 30, "#6f6552", 800) + tag("٧٠ مادة", 320, 840, nk(u, 7, "سبعين"), "#d8392e", 72) + tag("معروف إنها مسرطنة", 320, 955, nk(u, 7, "سرطان."), INK, 42); return S;
});
// 8: القطران بيلزق، وCO بياخد مكان الأكسجين
shot(8, function (u, d) { var c = cue(8, "وأول") - 0.15; return u < c ? [320, 560, lerp(1, 1.08, u / c)] : [320, 530, lerp(1, 1.06, (u - c) / 2.8)]; }, function (u, d, t) {
  var c = cue(8, "وأول") - 0.15, S, i, v = u - c;
  if (u < c) {
    S = bgK("#f3d3cf", "#f9e6e0") + airSec(800, t, { dead: 0.5 }); var W = [[70, 760], [180, 742], [300, 764], [410, 738], [520, 760], [600, 742], [125, 700], [245, 694], [360, 700], [470, 690]];
    W.forEach(function (w, i) { var k = clamp((u - 0.35 - i * 0.12) / 0.45), y = lerp(200, w[1], k * k); S += k > 0 ? (k === 1 ? P_("M" + (w[0] - 20) + " " + (y + 18) + " q-4 34 2 " + (40 + 10 * Math.sin(t + i)), INK, 21) + P_("M" + (w[0] - 20) + " " + (y + 18) + " q-4 34 2 " + (40 + 10 * Math.sin(t + i)), TAR, 13) : "") + mol(w[0], y, 1.5, "tar", t, { rot: i * 40 }) : ""; });
    return S + smk(320, 560, 260, t, 0.7, "#8f8880") + tag("القطران", 320, 330, nk(u, 8, "القطران"), TAR, 62);
  }
  var sw = ease((u - cue(8, "بياخد")) / 0.8); S = bgK("#e9a79c", "#f2c3b8") + R(-200, 300, 1100, 50, "#c9473c", 6) + R(-200, 850, 1100, 50, "#c9473c", 6);
  for (i = 0; i < 6; i++) S += GB(wrap(i * 150 + t * 160, -60, 760), 390 + 440 * hash(i + 4), 0.5, E(0, 0, 70, 40, "#d9574a", 6) + E(0, 0, 36, 16, "#a8352a", 0), 20 * i);
  S += carZ(320, 690, 1.75, t, { name: 1, load: [sw < 0.5 ? ["o2", "smile"] : null, sw < 0.5 ? ["o2", "smile"] : null] });
  if (sw >= 0.5) S += mol(229, 552, 1.5, "co", t, { face: "bad", rot: 0 }) + mol(411, 552, 1.5, "co", t, { face: "bad", rot: 0 }); else S += mol(lerp(-60, 170, sw * 2), lerp(390, 500, sw * 2), 1.5, "co", t, { face: "bad" }) + mol(lerp(700, 470, sw * 2), lerp(390, 500, sw * 2), 1.5, "co", t, { face: "bad" });
  if (sw >= 0.5) { var z = (sw - 0.5) * 2; S += mol(lerp(229, 110, z), lerp(540, 400, z) + 5 * Math.sin(t * 4), 1.3, "o2", t, { face: "sad" }) + mol(lerp(411, 530, z), lerp(540, 400, z) + 5 * Math.cos(t * 4), 1.3, "o2", t, { face: "sad" }); }
  return S + tag("أول أكسيد الكربون", 320, 225, nk(u, 8, "أكسيد"), "#d8392e", 46) + tag("بياخد مكان الأكسجين", 320, 975, nk(u, 8, "مكان"), INK, 42);
});
// 9: بخار مية؟ لأ
shot(9, still_(1), function (u, d, t) {
  var x = cue(9, "مش"), S = bgK("#d9d2ec", "#ece7f7") + vapeU(320, 850, 0.6, t), i, k = clamp(u / 0.8);
  for (i = 0; i < 16; i++) { var a = i * 2.4; S += puff(320 + k * 190 * Math.cos(a) * hash(i + 2) + 9 * Math.sin(t + i), 560 + k * 150 * Math.sin(a) * hash(i + 5) + 9 * Math.cos(t * 1.2 + i), 78 * k, 0.5, i % 2 ? VPL : "#d6cbf2"); }
  S += mist(320, 850, 210, t, 0.9);
  var w = nk(u, 9, "بخار"); S += u < x + 0.9 ? pbub(320, 560, w, dropZ(0, 0, 0.9, t, { worry: u > x })) + tag("بخار مية", 320, 330, w, "#2f7f9c", 62) + noX(320, 545, 130, (u - x) / 0.3) : "";
  return S + tag("مش كده خالص!", 320, 1000, nk(u, 9, "خالص."), "#c4532c", 48);
});
// 10: عدسة على نقطة الرذاذ
function dropBig(t) { return circle(320, 590, 290, "#e4dbf7", false, 8) + '<circle cx="320" cy="590" r="270" fill="' + VPL + '" opacity=".35"/>' + P_("M110 500 C130 430 180 380 240 356", "#fff", 18, ' opacity=".9"'); }
shot(10, still_(0.98), function (u, d, t) {
  var S = bgK("#cabfe6", "#d9d0ef"), i; for (i = 0; i < 14; i++) S += circle(hash(i) * 700 - 30, wrap(hash(i + 20) * 1000 - t * 40, 200, 1060), 10 + 16 * hash(i + 3), "#e4dbf7", false, 3.4);
  S += dropBig(t); for (i = 0; i < 6; i++) S += op(0.5, circle(320 + 220 * Math.cos(i * 1.05 + t * 0.3), 590 + 220 * Math.sin(i * 1.05 + t * 0.3), 9, VP, false, 2.6));
  [["pg", "بروبيلين جليكول", "بروبيلين", 320, 410, "#3d4a5c"], ["vg", "جلسرين نباتي", "وجلسرين", 320, 600, "#56702a"], ["fl", "مواد نكهة", "مواد", 320, 790, "#c2334a"]].forEach(function (q, j) { var z = nk(u, 10, q[2]); S += pbub(q[3], q[4] - 42 + 5 * Math.sin(t * 2 + j), z, vmol(0, 0, 0.72, q[0], t)) + tag(q[1], q[3], q[4] + 46, z, q[5], 36); });
  return S;
});
// 11: معادن من السلك
shot(11, camMove([320, 520, 1], [320, 500, 1.08]), function (u, d, t) {
  var k = ease((u - cue(11, "آثار") + 0.2) / 0.5), i, S = bgK("#d9d2ec", "#ece7f7") + R(190, -200, 260, 880, "#f8f5ec", 6) + R(-100, 640, 840, 260, LIQ, 6);
  for (i = 0; i < 12; i++) { var p = wrap(t * 0.4 + i / 12, 0, 1); S += puff(320 + 60 * Math.sin(i * 2 + t), lerp(680, 120, p), 34 + 30 * p, 0.6 * clamp(Math.min(p, 1 - p) * 7), VPL); }
  S += GB(320, 730, 2.1, coilV(t, 1, 84));
  for (i = 0; i < 9; i++) { p = wrap(t * 0.3 + i / 9, 0, 1); S += op(k * clamp(Math.min(p, 1 - p) * 8), vmol(320 + 90 * Math.sin(i * 2.4 + t * 0.6), lerp(680, 200, p), 0.78, i % 2 ? "ni" : "cr", t + i)); }
  S += pbub(100, 420, nk(u, 11, "معادن"), vmol(0, 0, 1.1, "ni", t)) + tag("نيكل", 100, 520, nk(u, 11, "معادن"), "#7d6a1e", 40) + pbub(545, 420, nk(u, 11, "طالعة"), vmol(0, 0, 1.1, "cr", t)) + tag("كروم", 545, 520, nk(u, 11, "طالعة"), "#4f6473", 40);
  return S + tag("السلك", 320, 925, nk(u, 11, "السلك"), "#c4532c", 50);
});
// 12: بيعملوا إيه في الرئة
shot(12, still_(1), function (u, d, t) {
  var k = ease(u / 1.8), S = bgK("#f3d3cf", "#f9e6e0"), i; S += lungs2(320, 600, 1.2, t, { k: k, c: "#6f665e", dk: 0.9 }, { k: k, c: VP, dk: 0.1 });
  for (i = 0; i < 6; i++) { var p = wrap(t * 0.7 + i / 6, 0, 1); S += puff(308, lerp(190, 500, p), 13, 0.8 * (1 - p), "#77706a") + puff(334, lerp(190, 500, p), 13, 0.8 * (1 - p), VP); }
  return S + badge("٣", 320, 235, (u - 0.05) / 0.35) + qMark(320, 915, nk(u, 12, "إيه"), t, 1.1);
});
// 13: الشعيرات تقع، بلغم والتهاب
shot(13, function (u, d) { var k = ease(u / d); return [320, lerp(660, 570, k), lerp(1.14, 1, k)]; }, function (u, d, t) {
  var a = cue(13, "بتبوظ"), b = cue(13, "فالبلغم"), D = ease((u - a) / 1.3), M = ease((u - b) / 1.2), r = ease((u - cue(13, "والشعب")) / 0.7), S = bgK("#f3d3cf", "#f9e6e0"), i;
  S += smk(320, 560, 330, t, 0.5 + 0.5 * D, "#8f8880", 12) + airSec(790, t, { dead: D, mu: M, red: r });
  for (i = 0; i < 12; i++) { var x = wrap(hash(i) * 740 + t * (1 - D) * 120, -40, 690), y = lerp(560 + 90 * hash(i + 4), 690 + 50 * hash(i + 4), D); S += mol(x, y, 0.62, ["tar", "nic", "car"][i % 3], t + i); }
  S += tag("الشعيرات", 320, 330, nk(u, 13, "الشعيرات") * (u < b ? 1 : 0), "#2f6b8a", 54) + tag("بلغم متراكم", 320, 330, nk(u, 13, "يتراكم"), "#6b7420", 54) + tag("التهاب", 320, 960, nk(u, 13, "تلتهب."), "#d8392e", 56);
  return S;
});
// 14: جدران الحويصلات بتتكسر
shot(14, still_(1), function (u, d, t) {
  var k = ease((u - cue(14, "بتكسر")) / 1.3), S = bgK("#f0d4c8", "#f8e8de") + alvS(320, 590, 1.12, t, k) + op(0.9 * k, smk(320, 380, 200, t, 0.8, "#8f8880")), i;
  if (k > 0 && k < 1) for (i = 0; i < 7; i++) S += ouch(200 + 240 * hash(i), 450 + 260 * hash(i + 5), 46, t, 0.8);
  return S + tag("جدران الحويصلات", 320, 925, nk(u, 14, "جدران") * (u < cue(14, "وده") ? 1 : 0), "#a8352a", 46) + tag("انتفاخ الرئة", 320, 930, nk(u, 14, "انتفاخ"), "#d8392e", 62);
});
// 15: رذاذ الفيب لعمق الرئة
shot(15, function (u, d) { var c = cue(15, "وممكن") - 0.15; return u < c ? [320, lerp(500, 550, ease(u / c)), lerp(1, 1.04, ease(u / c))] : [320, lerp(590, 560, (u - c) / 2.4), lerp(1.06, 1, (u - c) / 2.4)]; }, function (u, d, t) {
  var c = cue(15, "وممكن") - 0.15, S, i, k = ease(u / 2);
  if (u < c) { S = bgK("#dcd3ee", "#ece7f7") + lungs2(320, 600, 1.2, t, { k: k, c: VP, dk: 0.1, base: "#f4b9ae" }, { k: k, c: VP, dk: 0.1, base: "#f4b9ae" }); [[-1, 130], [1, 130], [-1, 245], [1, 245], [-1, -60], [1, -60]].forEach(function (q, j) { for (i = 0; i < 4; i++) { var p = wrap(t * 0.45 + i / 4 + j * 0.07, 0, 1), P = pathPt([[320, 190], [320, 500], [320 + q[0] * 108, 634], [320 + q[0] * 178, 634 + q[1] * 0.85]], p); S += op(clamp(Math.min(p, 1 - p) * 8), circle(P[0], P[1], 11, "#efe8ff", false, 3.6)); } }); return S + tag("عمق الرئة", 320, 930, nk(u, 15, "لعمق"), VPD, 52); }
  var r = ease((u - cue(15, "يهيّج")) / 0.8); S = bgK("#e6dcef", "#f2ebf7") + mist(200, 560, 300, t, 0.9) + mist(460, 560, 300, t, 0.9) + airSec(790, t, { dead: 0.25 * r, red: r * 0.85, mu: 0.12 * r });
  for (i = 0; i < 18; i++) { var p2 = wrap(t * 0.5 + i / 18, 0, 1); S += op(1 - p2 * 0.6, circle(660 * hash(i), lerp(260, 740, p2), 8 + 9 * hash(i + 3), "#e4dbf7", false, 3.4)); }
  return S + tag("تهيّج والتهاب", 320, 330, nk(u, 15, "يهيّج"), "#d8392e", 54);
});
// 16: دراسات، ولسه بيتدرس
shot(16, still_(1), function (u, d, t) {
  var c = cue(16, "بس") - 0.1, S = bgK("#dfe6df", "#eef3ea"), i;
  if (u < c) { var a = nk(u, 16, "دراسات"), b1 = nk(u, 16, "بالتهاب"), b2 = nk(u, 16, "وانتفاخ");
    S += vapeU(320, 260, 0.62, t); S += (b1 > 0 ? P_("M300 560 L180 660", VPD, 9, ' stroke-dasharray="4 20"') : "") + (b2 > 0 ? P_("M340 560 L460 660", VPD, 9, ' stroke-dasharray="4 20"') : "");
    S += pbub(170, 770, a, paperK(0, 0, 1.06, t, -5)) + pbub(470, 770, a, paperK(0, 0, 1.06, t, 5)) + tag("التهاب الشعب", 180, 950, b1, "#a8352a", 31) + tag("انتفاخ الرئة", 464, 950, b2, "#a8352a", 31);
    var gx = 320 + 150 * Math.sin(t * 1.6), gy = 760 + 30 * Math.cos(t * 2); return S + GB(gx, gy, 0.8, P_("M58 62 L118 130", INK, 34) + P_("M58 62 L118 130", "#b9803f", 22) + circle(0, 0, 84, "#cfe8f2", false, 9).replace('fill="#cfe8f2"', 'fill="#cfe8f2" fill-opacity=".45"') + P_("M-46 -26 q12 -26 40 -32", "#fff", 8)); }
  var v = u - c, k = ease(v / 0.9), q = ease((v - 0.5) / 0.6); S += card(30, 300, 580, 470, "#fdf9ee") + T("بقالهم معانا قد إيه؟", 320, 366, 38, INK, 900);
  S += R(580 - 520 * k, 440, 520 * k + 1, 56, "#c4532c", 5, 10) + T("السجاير: أكتر من ١٠٠ سنة", 320, 480, 32, "#fff", 800);
  S += q > 0 ? R(60, 600, 130 * q, 56, VP, 5, 10) + P_("M200 628 H" + f(200 + 300 * q), VPD, 8, ' stroke-dasharray="2 20"') + T("الفيب: من ٢٠٠٣", 340, 585, 32, VPD, 900) + qMark(545, 640, (v - 0.9) / 0.3, t, 0.6) : "";
  S += P_("M60 715 H580 M60 700 v30 M580 700 v30", INK, 5); return S + tag("لسه بيتدرس", 320, 880, nk(u, 16, "لسه"), VPD, 60);
});
// 17: الإدمان
shot(17, still_(1), function (u, d, t) {
  var S = bgK("#d8d3c6", "#e9e5da"), k = nk(u, 17, "الإدمان."); S += zF(320, 640, 0.94, t, { mood: "worry", look: [9 * Math.sin(t * 2), 6] });
  S += cigZ(78, 860, 0.72, t, -4) + smk(58, 520, 170, t, 0.9) + vapeU(560, 520, 0.72, t, 4) + mist(560, 510, 170, t, 0.9);
  S += k > 0 ? op(k, chainV([[110, 760], [200, 800], [320, 780], [440, 800], [530, 760]], t)) + GB(320, 790, pop(k), P_("M-30 -20 V-56 C-30 -96 30 -96 30 -56 V-20", INK, 26) + P_("M-30 -20 V-56 C-30 -96 30 -96 30 -56 V-20", "#aeb7bd", 15) + R(-54, -26, 108, 92, "#d99a2b", 5.4, 10) + circle(0, 12, 12, INK, false, 0) + P_("M0 14 V38", INK, 10)) : "";
  return S + badge("٤", 320, 200, (u - 0.05) / 0.35) + tag("الإدمان", 320, 965, k, "#c4532c", 60);
});
// 18: النيكوتين من الاتنين للمخ
shot(18, still_(1), function (u, d, t) {
  var a = clamp((u - cue(18, "السيجارة")) / 0.5), b = clamp((u - cue(18, "ومعظم")) / 0.5), S = bgK("#f0dfc0", "#f9eed6"), i, q = 0.3 + 0.35 * a + 0.35 * b;
  S += '<circle cx="320" cy="430" r="300" fill="url(#glowO)" opacity="' + f(q * (0.75 + 0.25 * Math.sin(t * 7))) + '"/>' + brainK(330, 440, 1.05, t, { face: 1 });
  [[a, 130, 1], [b, 510, -1]].forEach(function (p) { for (i = 0; i < 6; i++) { var w = wrap(t * 0.55 + i / 6, 0, 1), P = pathPt([[p[1], 660], [p[1] + p[2] * 30, 560], [320 - p[2] * 90, 470]], w); S += op(p[0] * clamp(Math.min(w, 1 - w) * 8), mol(P[0], P[1], 0.85, "nic", t + i)); } });
  S += cigZ(130, 890, 0.5, t) + smk(130, 660, 90, t, 0.7, null, 5) + vapeU(510, 655, 0.5, t);
  S += tag("نيكوتين", 145, 955, nk(u, 18, "نيكوتين،"), "#9a6510", 42) + tag("نيكوتين", 495, 955, nk(u, 18, "نيكوتين."), "#9a6510", 42);
  return S + pbub(320, 800, nk(u, 18, "زي"), circle(5, 6, 62, INK, false, 0) + circle(0, 0, 62, "#fdf9ee", false, 5) + P_("M-28 -14 H28 M-28 14 H28", "#c4532c", 15));
});
// 19-20: الميزان
function balSc(t, a, k) { var l = cigZ(0, 186, 0.42, t) + smk(0, -14, 70, t, 0.8, null, 5), r = vapeV(0, -12, 0.42, t, 180), i; for (i = 0; i < 8; i++) { var z = pop((k * 8 - i) / 1.2); l += z ? mol((i % 4 - 1.5) * 46, 172 - Math.floor(i / 4) * 44, 0.62 * z, KN[i % 8 === 2 ? 3 : i], t + i) : ""; if (i < 3) r += z ? vmol((i - 1) * 56, 166, 0.46 * z, ["pg", "fl", "ni"][i], t) : ""; } return bgK("#e8dcc0", "#f5edd9") + desk(925) + balV(320, 395, 0.98, a, l, r); }
shot(19, still_(1), function (u, d, t) { return balSc(t, 5 * Math.sin(t * 4), 0) + qMark(320, 290, nk(u, 19, "أخطر؟"), t, 1); });
shot(20, still_(1), function (u, d, t) { var k = ease((u - 0.3) / 1); return balSc(t, 15 * k + Math.sin(t * 3), ease((u - cue(20, "دخانها")) / 1.1)) + tag("أخطر", 130, 300, nk(u, 20, "أخطر،"), "#d8392e", 54) + tag("مواد سامة أكتر", 320, 970, nk(u, 20, "سامة"), INK, 48); });
// 21: أقل ضرر مش معناها آمن
shot(21, still_(1), function (u, d, t) {
  var S = bgK("#d9d2ec", "#ece7f7") + mist(320, 380, 190, t, 1, 10) + vapeU(320, 380, 1.15, t, 2 * Math.sin(t * 2)), k = nk(u, 21, "آمن.");
  S += tag("أقل ضرر", 320, 300, nk(u, 21, "أقل"), OLIVE, 54);
  return S + GB(320, 650, 1, '<g transform="rotate(-9)">' + tag("آمن", 0, 0, nk(u, 21, "مش"), OLIVE, 110) + '</g>') + noX(320, 650, 150, (u - cue(21, "آمن.") + 0.05) / 0.3) + (k > 1 ? sparkle(320, 650, t, 1, 6, 240) : "");
});
// 22: رئة سليمة بيدخلها ضرر جديد
shot(22, still_(0.98), function (u, d, t) {
  var b = cue(22, "ده"), k = ease((u - b) / 1.7), v = ease((u - cue(22, "فالفيب") + 0.2) / 0.5), S = bgK("#d5e6dc", "#eaf4ec"), i, X = "M-176 74 Q-176 54 -156 54 H156 Q176 54 176 74 V440 Q176 464 156 464 H-156 Q-176 464 -176 440 Z";
  S += zF(290, 560, 0.98, t, { mood: u > b ? "worry" : "smile", look: [v * 9, 3] }) + GB(290, 560, 0.98, shape(X, "#1f3446", false, 6) + clipD(X, lungs2(0, 220, 0.7, t, { k: k, c: VP, dk: 0.1, base: "#f4a598" }, { k: k, c: VP, dk: 0.1, base: "#f4a598" })));
  S += vapeU(lerp(800, 540, v), 560, 0.72, t, 8); if (k > 0) for (i = 0; i < 8; i++) { var p = wrap(t * 0.5 + i / 8, 0, 1), q = pathPt([[540, 555], [470, 440], [300, 486]], p); S += puff(q[0], q[1], 18, 0.85 * clamp(Math.min(p, 1 - p) * 8), VP); }
  return S + tag("مش بيدخن", 190, 985, nk(u, 22, "مش") * (u < cue(22, "فالفيب") ? 1 : 0), OLIVE, 46) + tag("مش بديل", 320, 985, nk(u, 22, "بديل،") * (u < b ? 1 : 0), "#c4532c", 54) + tag("ضرر جديد", 320, 985, nk(u, 22, "ضرر"), "#d8392e", 58);
});
// 23: الهوا النضيف
shot(23, camMove([320, 560, 1.08], [320, 530, 1]), function (u, d, t) {
  var S = plainW("#bfe0ea") + sunS(540, 300, 52, t) + [[90, 270, 1], [330, 245, 0.7]].map(function (c) { return GB(c[0] + 14 * Math.sin(t * 0.6 + c[1]), c[1], c[2], puff(0, 0, 50, 1, "#fff")); }).join("") + shape("M-200 800 C0 690 200 760 340 730 C500 690 660 740 900 700 V1400 H-200 Z", "#9cc07a", true, 5), i;
  S += [[50, 790, 1], [600, 760, 0.9]].map(function (p, j) { return GB(p[0], p[1], p[2], R(-14, -90, 28, 120, "#8a5a34", 5) + circle(-34, -130, 52, "#6b9a4a", true, 5) + circle(36, -134, 54, "#7aa854", true, 5) + circle(0, -184, 58, "#86b55e", true, 5), 2 * Math.sin(t * 1.4 + j)); }).join("");
  var br = 1 + 0.05 * Math.sin(t * 2); S += GB(320, 640, 1.3 * br, lungs2(0, 0, 1, t, { base: "#f79f92" }, { base: "#f79f92" }));
  for (i = 0; i < 5; i++) { var p = wrap(t * 0.4 + i / 5, 0, 1); S += op(Math.sin(p * 3.14), GB(320, lerp(160, 470, p), 0.3, arrK(0, 0, 1, 1, "#4fa3dc"))) + op(Math.sin(p * 3.14) * 0.9, mol(70 + 125 * i, lerp(420, 230, p), 0.6, "o2", t + i)); }
  return S + tag("هوا نضيف", 320, 985, nk(u, 23, "الهوا"), "#2f7f4a", 62);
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
