// ── المشاهد (0 لـ22) ── العالم 640×1045 ونص الكاميرا (320, 522)
var c = cue, C1 = [320, 522, 1];
function hold(u) { return C1; }
var UP = [300, 640, 1.04, 0], LY = [455, 567, 0.76, -90];   // واقف ونايم: x, y, s, rot
function bmix(k) { return [0, 1, 2, 3].map(function (i) { return lerp(UP[i], LY[i], k); }); }
function BDY(A, t, o) { return BODY(A[0], A[1], A[2], t, Object.assign({ rot: A[3], arm: A[3] > -4 ? 1 : 0 }, o)); }
function BPT(A, p) { return BP2(A[0], A[1], A[2], A[3], p); }
var BEDT = 672;   // سطح المرتبة تحت ضهره
function lieScene(t, o, bo) { return nightBed(t, BEDT, 100, { pw: 190, ph: 62 }) + BDY(LY, t, o); }
function eatScene(t, u, big) {
  var P = lerpPose(ZP.SITF, Object.assign({}, ZP.SITF, { ua1: 30, fa1: -86 }), 0.5 + 0.5 * Math.sin(t * 7)), W = jw(150, 684, 3.6, P, "W1");
  return roomZ(t) + winZ(420, 210, t).split("#cfe4ec").join("#27315a") + stool(150, 700) + person(150, 684, 3.6, P, SAM({ mouth: Math.sin(t * 7) > 0 })) + chick(W[0] + 34, W[1] - 26, 0.5, -60) + tableZ(262, 630, 640) + feast(448, 622, t, 1);
}
// 0: لو كلت ونمت على طول
shot(0, function (u) { var a = c(0, "ونمت") - 0.1; return u < a ? [lerp(320, 335, u / a), 540, lerp(1.02, 1.1, u / a)] : [330, 560, lerp(1.02, 1.12, kk(u, a, a + 1.2))]; }, function (u, d, t) {
  var a = c(0, "ونمت") - 0.1; if (u < a) return eatScene(t, u);
  var v = u - a, fall = Math.min(1, v / 0.28), P = lerpPose(POSE.SITB, POSE.LIE, ease(fall)), hop = fall < 1 ? -90 * (1 - fall) * (1 - fall) : -8 * Math.abs(Math.sin((v - 0.28) * 14)) * Math.exp(-(v - 0.28) * 7);
  var s = nroom(t) + '<g transform="translate(0 ' + f(hop) + ')">' + person(MX, BY - 12 * MS, MS, P, SAM({ flip: 1, eyes: fall < 1 ? 1 : 0 })) + '</g>';
  if (v > 0.28) s += op(1 - (v - 0.28) / 0.5, [-1, 1].map(function (q) { return P_("M" + (268 + q * 190) + " 622 q" + q * 26 + " -16 " + q * 50 + " -8 M" + (268 + q * 170) + " 600 q" + q * 16 + " -26 " + q * 36 + " -30", "#cfe0ff", 5); }).join(""));
  return s + zzz(470, 540, t, kk(v, 0.5, 0.9), "#cfe0ff") + qMark(330, 300, v - 0.55, t, 1.15);
});
// 1: عشوة تقيلة، وبعدها بخمس دقايق في السرير
shot(1, function (u, d) { var b = c(1, "وبعدها"); return u < b ? [330, 560, lerp(1.12, 1.2, u / b)] : [330, 540, lerp(1, 1.08, kk(u, b, d))]; }, function (u, d, t) {
  var b = c(1, "وبعدها"), e = c(1, "كنت");
  if (u < b) { var bl = 1.6; return roomZ(t) + winZ(250, 200, t).split("#cfe4ec").join("#27315a") + _person(150, 684, 3.6, ZP.SITF, { who: "none" }).slice(0, 0) + stool(150, 700) + person(150, 684, 3.6, Object.assign({}, ZP.SITF, { ua1: 78, fa1: 28 + 6 * Math.sin(t * 5), hd: 4 }), SAM({ belly: bl })) + tableZ(262, 630, 640) + plateS(400, 622, 84, "") + plateS(400, 606, 84, "") + plateS(400, 590, 84, chick(400, 566, 0.4, 20)) + plateS(550, 622, 70, "") + haloP("عشوة تقيلة", 380, 850, 66, "#a8740a", nk(u, 1, "عشوة")); }
  var k = kk(u, b + 0.2, e), P = lerpPose(POSE.SITB, POSE.LIE, kk(u, e - 0.1, e + 0.35));
  return nroom(t, { win: 0 }) + person(MX, BY - 12 * MS, MS, P, SAM({ flip: 1, eyes: u > e + 0.35 ? 0 : 1, belly: 1.3 })) + (u > e + 0.2 ? duvet(t, 4, 250) : "") + clk(170, 260, 108, 10 + k * 5 / 60) + '<path d="M170 260 L170 184 A76 76 0 0 1 ' + f(170 + 76 * Math.sin(k * 0.5236)) + ' ' + f(260 - 76 * Math.cos(k * 0.5236)) + ' Z" fill="' + ORANGE + '" opacity=".45"/>' + haloP("٥ دقايق بس!", 450, 276, 48, ORANGE, nk(u, 1, "بخمس")) + zzz(480, 560, t, kk(u, e + 0.5, e + 0.9), "#cfe0ff");
});
// 2: إنت نمت بس معدتك لسه شغالة
shot(2, function (u, d) { return [lerp(320, 325, u / d), lerp(530, 520, u / d), lerp(1, 1.07, u / d)]; }, function (u, d, t) {
  var a = c(2, "معدتك"), b = c(2, "جواك"), s = nroom(t) + person(MX, BY - 12 * MS, MS, POSE.LIE, SAM({ flip: 1, eyes: 0, belly: 1.1 })) + zzz(480, 560, t, 1, "#cfe0ff"), k = pop((u - a + 0.1) / 0.35);
  s += '<ellipse cx="330" cy="618" rx="60" ry="34" fill="url(#glowO)" opacity="' + f(k * (0.7 + 0.3 * Math.sin(t * 6))) + '"/>';
  if (k > 0) s += [0.2, 0.5, 0.8].map(function (p) { return circle(lerp(330, 330, p), lerp(600, 520, p), 6 + p * 9, "#fbf4e4", false, 2.6); }).join("") + G(330, 330, k, circle(6, 8, 172, INK, false, 0) + circle(0, 0, 172, "#f8dcc8", false, 5) + clipD("M-168 0 A168 168 0 1 1 168 0 A168 168 0 1 1 -168 0 Z", G(-32, -78, 1.02, tube([[-26, -300], [-28, 0]], 34, WALLS) + STOMA(STB, 35, 82, t, { lv: -46, sq: 1.6, acid: 0.35 }) + GATE(-28, -20, 0, t))) + gearS(-120, 112, 34, t, 2.2, "#b9bcc0") + gearS(-72, 146, 24, t, -3, "#d6a24a"));
  return s + haloP("لسه بادئة!", 330, 850, 62, ORANGE, nk(u, 2, "لسه")) + qMark(545, 210, u - b + 0.15, t, 1);
});
// 3: الأكل بينزل، المعدة بتعصر وتفرز حمض
shot(3, function (u, d) { var a = c(3, "فتبدأ"); return mixK([300, 420, 0.92], [330, 690, 1.75], kk(u, a - 0.5, a + 0.3)); }, function (u, d, t) {
  var a = c(3, "تعصره"), b = c(3, "حمض"), h = c(3, "عليه"), k = u / (a - 0.1), bo = wrap(u / 0.75, 0, 1), s = dayBg("#dfe4d2");
  var fill = lerp(60, -46, clamp(u / (a + 0.2))), over = "", i;
  if (u > h - 0.25) for (i = 0; i < 12; i++) { var p = wrap(t * 0.9 + hash(i), 0, 1), A = [[-40, 40], [-46, 90], [-24, 140], [20, 170], [70, 162], [104, 120], [108, 70], [96, 26], [60, -6], [30, -10], [0, 8], [88, 146]][i]; over += op(Math.sin(p * 3.14) * kk(u, h - 0.25, h + 0.1), dropZ(lerp(A[0], 35, p * 0.5), lerp(A[1], 82, p * 0.5), 0.36, ACID)); }
  s += BDY(UP, t, { lv: fill, food: clamp(u / a), acid: lerp(0.08, 0.6, kk(u, h, b + 0.6)), sq: kk(u, a - 0.1, a + 0.2) * 1.7, bolus: u < a - 0.35 ? bo : null, gate: u < a - 0.35 ? clamp(1 - Math.abs(bo - 0.94) * 7) : 0, eyes: 1, mouth: u < a - 0.4 && Math.sin(t * 9) > 0, over: over });
  if (u > a - 0.05) { var z = pop((u - a) / 0.3), q = 6 * Math.sin(t * 6); [[208, 742, 1], [462, 742, -1]].forEach(function (g) { s += arrow(g[0] - 34 * g[2] + q * g[2], g[1], g[0] + 10 * g[2] + q * g[2], g[1], ORANGE, 8, z); }); }
  return s + haloP("حمض قوي", 336, 912, 40, "#6f7a12", u - b + 0.1);
});
// 4: الوجبة التقيلة ممكن تاخد 4 ساعات
shot(4, camMove([325, 610, 1.3], [325, 600, 1.4]), function (u, d, t) {
  var a = c(4, "أربع"), k = kk(u, 0.7, d - 0.25), s = dayBg("#dfe4d2") + BDY(UP, t, { lv: lerp(-46, 82, k), food: 1 - 0.85 * k, acid: 0.5, sq: 1, eyes: 1 });
  var Q = dense([[24, 186], [-30, 196], [-64, 176], [-74, 204], [-40, 226]]); s += '<g transform="translate(300 640) scale(1.04)">'; for (var i = 0; i < 5; i++) { var q = along(Q, wrap(t * 0.35 + i / 5, 0, 1)); s += circle(q[0], q[1], 5.5, MASH, false, 1.6); } s += '</g>';
  return s + pbub(476, 420, u / 0.3, clk(0, 0, 64, 9 + 4 * k)) + haloP("≈ ٤ ساعات", 326, 895, 58, BLUE, u - a + 0.1);
});
// 5: البوابة بتفتح للأكل وتقفل وراه
shot(5, function (u, d) { return mixK([300, 560, 1.25], [272, 612, 2.75], kk(u, 0.15, 1.1)); }, function (u, d, t) {
  var a = c(5, "بتفتح"), b = c(5, "وتقفل"), bo = kk(u, a - 0.4, b + 0.1), s = dayBg("#dfe4d2"), g = kk(u, a - 0.05, a + 0.3) * (1 - kk(u, b, b + 0.3));
  s += BDY(UP, t, { lv: -20, food: 0.8, acid: 0.5, sq: 0.5, eyes: 1, gate: g, bolus: u > a - 0.4 && u < b + 0.12 ? lerp(0.62, 1, bo) : null, hotG: kk(u, c(5, "عضلة") - 0.1, c(5, "عضلة") + 0.3) * (1 - g) });
  s += haloP("البوابة", 326, 552, 26, "#a5352d", nk(u, 5, "البوابة،")) + (u > c(5, "البوابة،") ? P_("M316 562 L296 598", INK, 2.4) : "");
  s += haloP("فتحت", 206, 690, 26, GRN, u > b ? 0 : u - a) + haloP("قفلت ✓", 206, 690, 26, "#a5352d", u - b);
  return s;
});
// 6: الجاذبية بتساعد البوابة
shot(6, function (u, d) { return mixK([285, 600, 1.8], [325, 522, 1], kk(u, -0.1, 0.9)); }, function (u, d, t) {
  var a = c(6, "الجاذبية"), b = c(6, "تحت."), s = dayBg("#dfe4d2") + BDY(UP, t, { lv: -6, food: 0.9, acid: 0.55, sq: 0.6, eyes: 1 }), k = kk(u, a - 0.1, a + 0.35);
  for (var i = 0; i < 3; i++) s += arrow(588, 300 + i * 150 + 14 * Math.sin(t * 4), 588, 410 + i * 150 + 14 * Math.sin(t * 4), BLUE, 13, clamp(k * 2 - i * 0.4));
  s += haloP("الجاذبية", 526, 256, 46, BLUE, u - a + 0.1);
  return s + okB(100, 640, u - c(6, "البوابة،")) + haloP("الأكل والحمض تحت", 330, 990, 50, GRN, u - b + 0.55);
});
// 7: أول ما تنام على ضهرك المعدة بتبقى في مستوى المريء
shot(7, function (u, d) { var a = c(7, "معدتك"); return mixK([320, 522, 1], [330, 530, 1.14], kk(u, a - 0.2, a + 0.6)); }, function (u, d, t) {
  var a = c(7, "تنام") - 0.15, e = c(7, "معدتك"), k = kk(u, a, a + 0.75), A = bmix(k), s = "";
  s += op(1 - k, dayBg("#dfe4d2")); if (k > 0) s = dayBg("#dfe4d2") + op(k * 1.5, '<g transform="translate(0 ' + f(420 * (1 - k)) + ')">' + nightBed(t, BEDT, 100, { pw: 190, ph: 62 }) + '</g>');
  s += BDY(A, t, { lv: lerp(-6, -10, k), food: 0.9, acid: 0.55, sq: 0.4, eyes: k > 0.7 ? 0 : 1 });
  var m = kk(u, e, c(7, "مستوى") + 0.2); if (m > 0) { var y = 589; s += line(lerp(570, 130, m), y, 570, y, BLUE, 5, ' stroke-dasharray="14 9"') + haloP("نفس المستوى", 260, 430, 42, BLUE, u - c(7, "مستوى") + 0.1); }
  return s;
});
// 8: المعدة المليانة بتضغط والبوابة تفتح شوية
shot(8, camMove([440, 560, 1.9], [440, 565, 2.25]), function (u, d, t) {
  var a = c(8, "بتضغط"), b = c(8, "تفتح"), k = kk(u, a - 0.1, a + 0.3), o = kk(u, b - 0.05, b + 0.4), s = lieScene(t, { lv: -44, food: 1, acid: 0.55, sq: 1 + k * 1.2, eyes: 0, gate: 0.6 * o + 0.05 * Math.sin(t * 9) * o, hotG: 0.4 + 0.6 * k, reflux: 0.12 * o });
  for (var i = 0; i < 3; i++) { var q = 7 * Math.sin(t * 7 + i); s += arrow(554 + q, 520 + i * 30, 506 + q, 536 + i * 22, ORANGE, 6, k); }
  return s + haloP("ضغط", 548, 492, 30, ORANGE, u - a + 0.1) + haloP("فتحت شوية", 402, 672, 28, "#a5352d", u - b + 0.05);
});
// 9: الحمض يتسرب لفوق وحرقان
shot(9, function (u, d) { return mixK([440, 565, 2.1], [330, 530, 1.18], kk(u, 0.1, 1.2)); }, function (u, d, t) {
  var a = c(9, "يتسرب"), b = c(9, "بحرقان"), s = lieScene(t, { lv: -40, food: 0.9, acid: 0.6, sq: 1.4, eyes: 0, gate: 0.6, reflux: lerp(0.12, 0.72, kk(u, a - 0.2, b + 0.2)), burn: kk(u, b - 0.2, b + 0.3) }), F = pop((u - b + 0.1) / 0.3);
  if (F > 0) for (var i = 0; i < 4; i++) { var h = 1 + 0.16 * Math.sin(t * 11 + i * 2); s += '<g transform="translate(' + (232 + i * 48) + ' 470) scale(' + f3(F * 0.62) + ' ' + f3(F * 0.62 * h) + ')">' + shape("M0 0 C-36 -6 -40 -44 -16 -70 C-12 -54 -4 -52 0 -60 C4 -80 -6 -96 4 -114 C14 -88 42 -66 36 -30 C34 -10 18 0 0 0 Z", ORANGE, false, 3) + shape("M0 -2 C-16 -6 -16 -28 -2 -44 C4 -34 18 -28 14 -12 C12 -4 6 -2 0 -2 Z", "#f2c14e", false, 0.1) + '</g>'; }
  return s + haloP("حرقان", 300, 372, 58, ORANGE, u - b + 0.1);
});
// 10: يوصل للزور فتصحى تكح
shot(10, function (u, d) { var a = c(10, "فتصحى") - 0.1; return u < a ? mixK([330, 530, 1.18], [190, 560, 2.0], kk(u, 0, a)) : [330, 520, lerp(1.05, 1.12, (u - a) / 2)]; }, function (u, d, t) {
  var a = c(10, "فتصحى") - 0.1, b = c(10, "بكحة."), z = c(10, "زورك،");
  if (u < a) return lieScene(t, { lv: -40, food: 0.9, acid: 0.6, sq: 1, eyes: 0, gate: 0.6, reflux: lerp(0.72, 0.98, kk(u, 0.1, z + 0.2)), burn: 0.5 }) + haloP("الزور", 196, 455, 32, ORANGE, u - z + 0.1);
  var v = u - a, cg = u > b - 0.1 ? Math.max(0, Math.sin((u - b) * 13)) : 0, P = lerpPose(POSE.LIE, Object.assign({}, POSE.SITB, { tr: -100 - 7 * cg, ua1: 40, fa1: -104, hd: 14 * cg }), kk(v, 0, 0.3)), s = nroom(t) + person(MX, BY - 12 * MS, MS, P, SAM({ flip: 1, eyes: 1, mouth: cg > 0.2 || v < 0.4, belly: 0.9 })) + duvet(t, 3, 262), H = jw(MX, BY - 12 * MS, MS, P, "C", 1), i;
  s += [[-1, -1], [-1.2, 0.1], [-0.6, -1.5]].map(function (q) { return op(1 - (v - 0.2) / 0.7, line(H[0] + q[0] * 48, H[1] + q[1] * 48, H[0] + q[0] * 74, H[1] + q[1] * 74, "#f2c14e", 7)); }).join("");
  s += pbub(120, 610 - 96, 0, "") + haloP("طعم مر", 470, 450, 50, "#8a961a", nk(u, 10, "مر"));
  if (u > b - 0.1) { for (i = 0; i < 8; i++) { var p = wrap((u - b) * 2.1 + hash(i) * 0.3, 0, 1); s += op(1 - p, circle(H[0] - 40 - p * 110, H[1] + 16 + (hash(i + 4) - 0.5) * 90 * p, 4 + 4 * hash(i + 8), "#dfe7ef", false, 1.6)); } s += haloP("كح! كح!", 150, 440, 50, ORANGE, u - b + 0.05); }
  return s;
});
// 11: وإنت صاحي الريق بيغسل الحمض
shot(11, function (u, d) { return mixK([300, 420, 1.02], [290, 420, 1.35], kk(u, 0.6, 1.9)); }, function (u, d, t) {
  var a = c(11, "ريقك"), b = c(11, "يغسل"), s = dayBg("#dfe4d2") + BDY(UP, t, { lv: 0, food: 0.7, acid: 0.55, sq: 0.5, eyes: 1, reflux: 0.55 * (1 - kk(u, b - 0.1, d - 0.2)), still: 1, spit: u > a - 0.1 ? 9 : 0, sps: 0.55, gate: 0.4 * kk(u, b, b + 0.4) });
  return s + haloP("ريقك", 470, 214, 46, "#3f86b4", u - a + 0.1) + (u > a ? P_("M420 204 L396 200", INK, 3) : "") + haloP("بيغسل الحمض", 300, 702, 40, BLUE, u - b + 0.1) + okB(470, 420, u - c(11, "الحمض"));
});
// 12: وإنت نايم الريق بيقل والحمض بيفضل
shot(12, camMove([330, 520, 1.02], [325, 530, 1.14]), function (u, d, t) {
  var a = c(12, "ريقك"), b = c(12, "فالحمض"), e = c(12, "وقت"), s = lieScene(t, { lv: -30, food: 0.7, acid: 0.55, sq: 0.5, eyes: 0, reflux: 0.6, still: 1, burn: 0.35 * kk(u, b, b + 0.4), spit: 1, sps: 0.1, gate: 0.2 });
  s += pbub(176, 300, (u - a + 0.1) / 0.35, card(-92, -78, 184, 156) + T("الريق", 0, -38, 32, INK, 900) + [0, 1, 2, 3].map(function (i) { return op(i < 1 ? 1 : 1 - 0.82 * kk(u, a + 0.3 + (3 - i) * 0.22, a + 0.5 + (3 - i) * 0.22), dropZ(60 - i * 40, 22, 0.86, SALV)); }).join(""));
  s += pbub(470, 318, 0, "") + haloP("الحمض لسه مكانه", 320, 800, 50, "#dfe85a", u - b + 0.1).split("#fbf4e4").join("#2a2f3f");
  return s + pbub(320, 396, (u - e + 0.1) / 0.3, clk(0, 0, 58, 1 + (u - e) * 1.5));
});
// 13: دراسة يابانية: 7 مرات
shot(13, camPush(320, 522, 1.0, 1.05), function (u, d, t) {
  var a = c(13, "دراسة"), b = c(13, "تلات"), e = c(13, "الارتجاع"), m = c(13, "سبع"), s = paper(), i;
  s += card(60, 170, 520, 120, "#fbf6e8") + G(134, 230, pop((u - 0.1) / 0.3), R(-46, -31, 92, 62, "#fff", 2.6, 3) + circle(0, 0, 18, "#c8283c", false, 0)) + T("دراسة يابانية", 372, 248, 50, INK, 900);
  var B = 830, col = function (x, n, cl, lab, k0) {
    var g = R(x - 88, B, 176, 12, INK, 0, 4); for (var j = 0; j < n; j++) g += pbub(x, B - 38 - j * 60, (u - k0 - j * 0.09) / 0.25, R(-60, -27, 120, 54, cl, 2.8, 12) + G(0, 2, 0.6, shape("M-14 -32 C-16 0 -36 -2 -34 22 C-32 44 22 46 32 18 C38 -6 18 -20 8 -14 C2 -10 -2 -20 -2 -32 Z", WALLS, false, 3) + shape("M-30 14 q14 -8 28 0 t32 0 C28 42 -30 42 -30 14 Z", ACID, false, 2)));
    return g + pbub(x, B + 66, (u - (n > 1 ? b : b + 0.5)) / 0.3, T(lab[0], 0, 0, 34, INK, 900) + T(lab[1], 0, 42, 31, INK, 800)); };
  s += col(180, 1, "#cfdcae", ["بعد ٤ ساعات", "أو أكتر"], e) + col(462, 7, "#eda77f", ["قبل", "٣ ساعات"], m - 0.5);
  s += haloP("×٧", 190, 610, 130, ORANGE, u - m) + haloP("ارتجاع أكتر", 190, 690, 40, INK, u - m - 0.3);
  return s + pbub(180, 480, u < m - 0.15 ? (u - a) / 0.3 : 0, G(0, 0, 1, clk(0, 0, 90, 8 + 3 * kk(u, 1.2, b + 0.5))));
});
// 14: السكر في الدم
shot(14, function (u, d) { var a = c(14, "ده") - 0.15; return u < a ? mixK([320, 560, 1.05], [340, 700, 2.4], kk(u, a - 0.7, a)) : [320, 522, lerp(1, 1.08, (u - a) / 2)]; }, function (u, d, t) {
  var a = c(14, "ده") - 0.15, b = c(14, "السكر"), i, s;
  if (u < a) return dayBg("#dfe4d2") + BDY(UP, t, { lv: -20, food: 0.8, acid: 0.5, sq: 0.7, eyes: 1 });
  s = '<rect x="-700" y="-700" width="2040" height="2600" fill="#c9574c"/><rect x="-700" y="-700" width="2040" height="2600" fill="url(#hatch)"/>' + shape("M-100 230 C120 190 320 270 760 220 V850 C500 900 240 800 -100 850 Z", "#f6cfc2", false, 4) + P_("M-100 200 C120 160 320 240 760 190 M-100 884 C240 834 500 934 760 884", "#8f2f29", 8);
  for (i = 0; i < 15; i++) { var x = wrap(-80 + hash(i) * 800 + t * (120 + 60 * hash(i + 2)), -80, 720), y = 300 + hash(i + 20) * 480 + 10 * Math.sin(t * 2 + i); s += G(x, y, 1.5 + 0.5 * hash(i + 5), E(0, 0, 30, 21, "#d8453a", 2.2) + E(0, 0, 14, 9, "#a92f2b", 0) + P_("M-20 -9 q8 -8 20 -8", "#f08a7c", 3), i * 40 + t * 20); }
  for (i = 0; i < 16; i++) { var k = pop((u - b + 0.25 - i * 0.05) / 0.25); if (k > 0) s += G(wrap(hash(i + 50) * 800 + t * (150 + 50 * hash(i)), -60, 700), 290 + hash(i + 70) * 490, k, shape("M-26 -16 L0 -28 L26 -16 L0 -4 Z", "#ffffff", false, 2.8) + shape("M-26 -16 L0 -4 V28 L-26 14 Z", "#e9eef0", false, 2.8) + shape("M26 -16 L0 -4 V28 L26 14 Z", "#cfd8dc", false, 2.8), 10 * Math.sin(t * 2 + i)); }
  return s + haloP("السكر في دمك", 320, 950, 62, ORANGE, u - b + 0.1);
});
// 15: نفس العشا 6 و10، والنوم 11
shot(15, camPush(320, 522, 1.0, 1.04), function (u, d, t) {
  var a = c(15, "نفس"), b = c(15, "ستة"), e = c(15, "عشرة،"), z = c(15, "وناموا"), s = "", col = function (x, bg, h, k, sun) {
    var g = '<rect x="' + (x - 160) + '" y="-60" width="320" height="1200" fill="' + bg + '"/><rect x="' + (x - 160) + '" y="-60" width="320" height="1200" fill="url(#hatch)" opacity=".5"/>';
    g += sun ? sunS(x, 210, 34, t) : G(x, 206, 1.25, '<path d="M4 -34 A34 34 0 1 0 34 12 A28 28 0 0 1 4 -34 Z" fill="#f6e7a8" stroke="' + INK + '" stroke-width="2.6"/>');
    g += pbub(x, 382, (u - k + 0.2) / 0.3, clk(0, 0, 92, h, ORANGE)) + G(x, 690, 0.8 * pop((u - a + 0.1) / 0.3), feast(0, 0, t)) + R(x - 140, 714, 280, 20, "#9a6a3e", 3, 5);
    return g; };
  s = zDefs() + col(160, "#f0d9a8", 6, b, 1) + col(480, "#4c5a80", 10, e, 0) + R(316, -60, 8, 1200, INK, 0);
  s += haloP("٦ المغرب", 160, 532, 40, INK, u - b + 0.1) + haloP("١٠ بالليل", 480, 532, 40, "#36435c", u - e + 0.1) + pbub(320, 670, (u - a) / 0.3, circle(0, 0, 40, "#fbf6e8", false, 4) + T("=", 0, 21, 62, ORANGE, 900));
  var k = pop((u - z + 0.15) / 0.35); if (k > 0) s += G(320, 880, k, card(-270, -100, 540, 200, "#36435c") + G(-180, 0, 0.9, clk(0, 0, 72, 11, "#f2a07a")) + R(-80, 34, 310, 30, "#e9e4d6", 2.6, 8) + R(-80, 64, 310, 18, "#8c6a4a", 2.6, 3) + G(70, 10, 1, person(0, 0, 1.55, POSE.LIE, SAM({ flip: 1, eyes: 0 }))) + zzz(176, -30, t, 1, "#cfe0ff"));
  return s;
});
// 16: السكر +18% والدهون −10%
shot(16, camPush(320, 522, 1.0, 1.04), function (u, d, t) {
  var a = c(16, "السكر"), b = c(16, "تمنتاشر"), e = c(16, "وحرق"), g = c(16, "عشرة"), s = paper(), k = kk(u, a - 0.1, b + 0.3), i;
  s += card(40, 160, 560, 400, "#fbf6e8") + T("السكر في الدم", 430, 212, 36, INK, 900) + line(80, 500, 560, 500, INK, 4) + line(80, 220, 80, 500, INK, 4);
  var cv = function (h) { var P = [[80, 480], [150, 440], [220, 500 - h * 0.86], [270, 500 - h], [330, 500 - h * 0.86], [420, 500 - h * 0.42], [550, 470]]; return P; };
  s += P_(smooth(cv(168)), BLUE, 7, ' stroke-dasharray="14 11"') + clipD("M80 150 H" + f(80 + 490 * k) + " V520 H80 Z", '<path d="' + smooth(cv(206)) + '" stroke="' + INK + '" stroke-width="13" fill="none"/><path d="' + smooth(cv(206)) + '" stroke="' + ORANGE + '" stroke-width="9" fill="none"/>');
  var q = along(dense(cv(206)), wrap(t * 0.35, 0, 1)); if (k > 0.98) s += circle(q[0], q[1], 12, "#f2c14e", false, 3);
  s += T("العشا بدري", 474, 384, 27, BLUE, 900) + op(kk(u, 0, 0.4), T("العشا متأخر", 474, 336, 27, ORANGE, 900)) + haloP("+١٨٪", 190, 278, 62, ORANGE, u - b + 0.1);
  s += pbub(320, 790, (u - e + 0.2) / 0.35, card(-280, -190, 560, 380, "#fbf6e8") + T("حرق الدهون", 0, -134, 38, INK, 900));
  if (u > e - 0.1) { var w = kk(u, e + 0.4, g + 0.3), fl = function (x, sc, lab, cl) { var h = 1 + 0.1 * Math.sin(t * 10 + x); return '<g transform="translate(' + x + ' 915) scale(' + f3(sc) + ' ' + f3(sc * h) + ')">' + shape("M0 0 C-58 -8 -66 -72 -26 -116 C-20 -90 -8 -86 0 -100 C6 -130 -10 -154 6 -184 C22 -142 68 -108 58 -48 C54 -16 30 0 0 0 Z", ORANGE, true, 3.4) + shape("M0 -4 C-26 -10 -26 -46 -4 -70 C6 -54 30 -46 24 -20 C20 -8 10 -4 0 -4 Z", "#f2c14e", false, 2) + '</g>' + T(lab, x, 956, 28, cl, 900); }; s += op(kk(u, e, e + 0.3), fl(470, 1.04, "بدري", BLUE) + fl(180, lerp(1.04, 0.86, w), "متأخر", ORANGE)); }
  return s + haloP("−١٠٪", 324, 850, 58, BLUE, u - g + 0.1);
});
// 17: بتصحى أكتر بالليل
shot(17, camMove([320, 530, 1.0], [325, 520, 1.1]), function (u, d, t) {
  var a = c(17, "تصحى"), w = u > a - 0.1, r = Math.sin(t * 2.6), P = lerpPose(POSE.LIE, POSE.TOSS, 0.5 + 0.5 * r), s = nroom(t) + person(MX, BY - 12 * MS, MS, P, SAM({ flip: 1, eyes: w ? 1 : (Math.sin(t * 2.6 + 1) > 0.5 ? 1 : 0), belly: 1 })) + duvet(t, 8, 262);
  s += pbub(450, 300, u / 0.35, clk(0, 0, 84, 1 + u * 0.9, ORANGE)) + (w ? "" : zzz(480, 540, t, 1, "#cfe0ff"));
  if (w) s += haloP("!", 505, 560, 110, "#f2b03a", u - a + 0.1);
  s += haloP("أقل من ساعة", 320, 470, 44, BLUE, u < a - 0.15 ? nk(u, 17, "بأقل") : 0);
  s += pbub(320, 920, (u - a) / 0.35, card(-250, -52, 500, 104) + T("صحيت", 176, 13, 38, INK, 900) + [0, 1, 2, 3].map(function (i) { return pbub(70 - i * 82, 0, (u - a - i * 0.2) / 0.25, eyeI(t, i)); }).join(""));
  return s;
});
function eyeI(t, i) { return shape("M-32 0 Q0 -30 32 0 Q0 26 -32 0 Z", "#fff", false, 3) + circle(4 * Math.sin(t * 3 + i), 0, 11, "#5b7fa3", false, 2) + circle(4 * Math.sin(t * 3 + i), 0, 4.5, INK, false, 0); }
// 18: مرة عادي، كل يوم مشكلة
shot(18, camPush(320, 522, 1.0, 1.06), function (u, d, t) {
  var a = c(18, "مرة"), b = c(18, "المشكلة"), e = c(18, "كل", 1), s = dayBg("#dfe4d2"), i; e = LN[18].w[11] - LN[18].start;
  s += card(50, 230, 540, 620, "#fbf6e8") + R(50, 230, 540, 96, u > b ? ORANGE : OLIVE, 3, 14) + T(u > b ? "كل يوم" : "مرة كل فين وفين", 320, 296, 48, "#fff", 900) + circle(150, 230, 13, INK, false, 0) + circle(490, 230, 13, INK, false, 0);
  for (i = 0; i < 28; i++) { var x = 533 - (i % 7) * 71, y = 392 + Math.floor(i / 7) * 118, k = i === 9 ? 1 : clamp((u - b - 0.3 - i * 0.045) / 0.18); s += R(x - 31, y - 44, 62, 96, "#fffdf4", 2.2, 8) + T(ar(i + 1), x, y - 16, 23, GREY, 800); if (k > 0 && (i !== 9 || u > a)) s += G(x, y + 18, 0.24 * pop(k), chick(0, 0, 1, 0)) + (i === 9 && u < b ? circle(x, y + 6, 46 + 2 * Math.sin(t * 5), "none", false, 4).split('stroke="' + INK).join('stroke="' + OLIVE) : ""); }
  return s + (u < b ? okB(320, 930, u - c(18, "مش")) : xB(320, 930, 1, (u - e + 0.1) / 0.3));
});
// 19: من ساعتين لتلات ساعات بين العشا والسرير
shot(19, camPush(320, 522, 1.0, 1.05), function (u, d, t) {
  var a = c(19, "ساعتين"), e = c(19, "العشا"), z = c(19, "والسرير."), k = kk(u, 0.4, z + 0.1), s = dayBg("#e9dcc0"), a2 = Math.sin(t * 8), x = lerp(500, 180, k);
  s += clk(320, 300, 112, 8 + 3 * k) + '<path d="M320 300 L' + f(320 + 84 * Math.sin(4.18879)) + ' ' + f(300 - 84 * Math.cos(4.18879)) + ' A84 84 0 0 1 ' + f(320 + 84 * Math.sin(4.18879 + 1.5708 * k)) + ' ' + f(300 - 84 * Math.cos(4.18879 + 1.5708 * k)) + ' Z" fill="' + OLIVE + '" opacity=".55"/>';
  s += haloP("٢–٣ ساعات", 320, 500, 64, GRN, u - a + 0.1);
  s += R(478, 790, 160, 18, "#9a6a3e", 3, 5) + R(500, 808, 18, 132, "#7d5430", 3) + R(604, 808, 18, 132, "#7d5430", 3) + G(558, 776, 0.5, feast(0, 0, t));
  s += R(-20, 830, 190, 40, "#e9e4d6", 3, 10) + R(-20, 870, 190, 40, "#8c6a4a", 3, 4) + R(140, 910, 18, 30, "#6d5038", 2.6) + R(-24, 740, 22, 200, "#8c6a4a", 3, 6) + PILL(36, 830, 90, 40);
  s += person(x, 940 - 95 * 2.1, 2.1, lerpPose(ZP.RUN, ZP.RUN2, 0) && { tr: -88, th1: 90 - 24 * a2, sh1: 96 - 14 * a2 + 8, th2: 90 + 24 * a2, sh2: 96 + 14 * a2 + 8, ua1: 95 + 24 * a2, fa1: 80 + 20 * a2, ua2: 95 - 24 * a2, fa2: 80 - 20 * a2, hd: 0 }, SAM({ flip: 1 }));
  for (var i = 0; i < 9; i++) s += circle(480 - i * 38, 985, 5.5, i / 9 < k ? OLIVE : "#cdc9bb", false, 1.8);
  return s + okB(560, 300, u - z);
});
// 20: حاجة خفيفة، وبلاش الدسم والحراق
shot(20, camPush(320, 522, 1.0, 1.05), function (u, d, t) {
  var a = c(20, "خفيفة"), b = c(20, "الدسم"), h = c(20, "والحراق."), s = zDefs() + '<rect x="-60" y="-60" width="800" height="600" fill="#dfe8cb"/><rect x="-60" y="540" width="800" height="640" fill="#f0cdb8"/><rect x="-60" y="-60" width="800" height="1240" fill="url(#hatch)" opacity=".5"/>' + R(-60, 536, 800, 9, INK, 0);
  var g0 = pop((u - c(20, "كل") + 0.15) / 0.3);
  s += G(320, 330, g0, banana(-140, 0, 1.15, Math.sin(t * 2) * 4) + yog(70, 10, 1.1, t)) + okB(552, 250, u - a) + haloP("خفيفة", 330, 508, 52, GRN, u - a + 0.1);
  var g1 = pop((u - c(20, "وبلاش") + 0.05) / 0.3);
  s += G(210, 780, g1, plateS(0, 40, 150, chick(-50, 0, 0.8, 0) + fries(56, -22, 0.8)) + steam(0, -100, t, 1)) + G(480, 760, pop((u - h + 0.2) / 0.3), chili(0, 0, 1.25, 6 * Math.sin(t * 5), t)) + xB(552, 625, 1, (u - h) / 0.3) + haloP("دسم", 210, 940, 52, ORANGE, u - b + 0.1) + haloP("حراق", 480, 940, 52, ORANGE, u - h + 0.1);
  if (u < c(20, "كل")) { var o = pop(u / 0.3); s = nroom(t) + person(MX, BY - 12 * MS, MS, POSE.SITB, SAM({ flip: 1 })) + duvet(t, 3, 262) + bubble("جعان!", 250, 372, u - c(20, "جعت") + 0.1, 50, 0); }
  return s;
});
function banana(x, y, s, r) { return G(x, y, s, shape("M-86 -50 C-70 40 20 84 100 38 C108 32 104 20 94 20 C30 40 -30 6 -58 -62 C-62 -74 -88 -68 -86 -50 Z", "#f2cb45", true, 3.4) + P_("M-72 -52 C-50 24 20 62 92 32", "#c99a24", 3) + shape("M-86 -52 L-94 -84 L-74 -88 L-58 -62 Z", "#8a6a2a", false, 3), r); }
function yog(x, y, s, t) { return G(x, y, s, shape("M-62 -44 H62 L46 74 H-46 Z", "#fbfaf2", true, 3.4) + shape("M-53 -6 H53 L48 40 H-48 Z", "#7fa3c4", false, 2.4) + T("زبادي", 0, 28, 30, "#fff", 900) + E(0, -44, 64, 17, "#fff", 3.2) + P_("M-34 -46 q16 -10 34 0 t34 0", "#d5d2c4", 3) + G(30, -56, 1, P_("M0 0 L44 -76", INK, 12) + P_("M0 0 L44 -76", "#b9bcc0", 7), 3 * Math.sin(t * 2))); }
function chili(x, y, s, r, t) { return G(x, y, s, shape("M-26 -56 C24 -70 48 -20 26 30 C12 64 -22 80 -50 76 C-20 56 -14 20 -26 -10 C-34 -30 -40 -48 -26 -56 Z", "#d8352a", true, 3.4) + shape("M-34 -56 C-20 -76 20 -74 24 -54 C8 -46 -18 -44 -34 -56 Z", "#5f8f3a", false, 3) + P_("M-4 -70 q-2 -20 14 -28", "#5f8f3a", 8) + P_("M8 -40 C22 -16 20 10 6 34", "#f59a8c", 5), r); }
// 21: نام على جنبك الشمال (بيتقلب من ضهره لجنبه)
var SD = [232, 561, 0.68];
function sideScene(t, o) { return nightBed(t, BEDT + 10, 555, { pw: 220, ph: 40, wx: 60 }) + FRONT(SD[0], SD[1], SD[2], t, Object.assign({ rot: 90 }, o)); }
function squash(k, y, inner) { return '<g transform="translate(0 ' + y + ') scale(1 ' + f3(k) + ') translate(0 ' + -y + ')">' + inner + '</g>'; }
shot(21, camMove([320, 522, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var a = c(21, "نام") - 0.05, b = c(21, "جنبك"), k = clamp((u - a) / 0.55), s = nightBed(t, BEDT + 10, k < 0.5 ? 540 : 555, { pw: 220, ph: k < 0.5 ? 60 : 40, wx: 60 });
  if (k < 0.5) s += squash(1 - 1.5 * k, BEDT + 8, flip(320, BODY(LY[0], LY[1] + 10, LY[2], t, { rot: -90, lv: -38, food: 0.9, acid: 0.55, sq: 0.6, eyes: 0, gate: 0.3, reflux: 0.3 })));
  else s += squash(lerp(0.25, 1, ease((k - 0.5) * 2)), BEDT + 8, FRONT(SD[0], SD[1], SD[2], t, { rot: 90, lv: 8, food: 0.8, acid: 0.5 }));
  if (k > 0.05 && k < 1) s += op(Math.sin(k * 3.14), P_("M180 330 C300 230 460 250 520 350", "#cfe0ff", 9) + P_("M520 350 l-34 -14 M520 350 l6 -38", "#cfe0ff", 9));
  return s + haloP("الجنب الشمال ✓", 320, 850, 62, GRN, u - b + 0.05) + (k < 0.5 ? haloP("على ضهرك", 440, 420, 50, ORANGE, u - 0.1) : "");
});
// 22: المعدة تحت المريء، والحمض صعب يطلع
shot(22, function (u, d) { var e = c(22, "يطلعلك!"); return mixK(mixK([320, 530, 1.06], [255, 580, 1.8], kk(u, 0.2, 1.2)), [330, 540, 1.04], kk(u, e - 0.3, e + 0.4)); }, function (u, d, t) {
  var a = c(22, "تحت"), b = c(22, "فالحمض"), e = c(22, "يطلعلك!"), s = sideScene(t, { lv: 8, food: 0.8, acid: 0.55, smile: 1.4 }), k = kk(u, a - 0.1, a + 0.5);
  s += line(130, 566, lerp(130, 440, k), 566, "#7fc0f0", k > 0 ? 5 : 0, ' stroke-dasharray="14 9"');
  s += haloP("المريء", 350, 545, 28, BLUE, u < e - 0.3 ? nk(u, 22, "المريء،") : 0) + haloP("الحمض تحت", 225, 712, 28, "#6f7a12", u < e - 0.3 ? u - a + 0.1 : 0);
  if (u > b - 0.1 && u < e + 0.2) { var j = Math.abs(Math.sin(t * 5)); s += arrow(205, 612, 226, 584 - 6 * j, ACIDD, 6, kk(u, b - 0.1, b + 0.2)); }
  return s + okB(430, 290, u - e + 0.15) + zzz(560, 430, t, 1, "#cfe0ff") + haloP("نوم هادي", 320, 870, 62, GRN, u - e);
});
