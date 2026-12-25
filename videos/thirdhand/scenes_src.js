// التدخين في البلكونة والرضيع: مشهد لكل سطر (0 لـ23). العالم 640×1045 ونص الكاميرا (320, 522)
var OUTX = 528, OUTY = 452, OUTS = 0.66, INX = 455, INY = 372, INS = 1.03;
function dadOut(t, o) { return manF(OUTX, OUTY, OUTS, DAD, t, Object.assign({ cig: smokeCyc(t), face: { mood: "calm", gx: -0.4 } }, o || {})) + smoke(OUTX + 16, OUTY - 30, t, 1, 6, 130, 20); }
function dadIn(t, o) { return E(INX, INY + 516 * INS, 74, 12, "#8f6a44", 0.1) + manF(INX, INY, INS, DAD, t, Object.assign({ face: { mood: "smile", gx: -1, lid: 0 } }, o || {})); }
var HOLD = [[[96, 104], [40, 128]], [[98, 104], [44, 150]]];
// 0
shot(0, camMove([330, 520, 1.0], [262, 640, 1.28]), function (u, d, t) {
  return salon(t, { out: dadOut(t) }) + babyPlay(BBX, BBY, 1.05, t) + qMark(372, 610, nk(u, 0, "أمان؟"), t, 0.9);
});
// 1: بيطفي السيجارة، يفتح الباب، ويدخل
shot(1, camMove([360, 520, 1.12], [320, 540, 1.0]), function (u, d, t) {
  var off = ease(u / 0.6), op1 = ease((u - cue(1, "والدخان") + 0.3) / 0.6), w = ease((u - cue(1, "ودخلت") + 0.1) / 1.0), s;
  var tray = R(556, 716, 60, 84, "#6a4a34", 2.6, 4) + E(586, 716, 30, 8, "#b9bcc0", 2.4) + (u > 0.5 ? cig(578, 712, 0.42, -28, 0, t, 50) + smoke(596, 700, t, 1 - ease((u - 1.1) / 1), 4, 90, 10) : "");
  var arm = { arms: [ARM0.M, [[lerp(98, 92, off), 96], [lerp(60, 74, off), lerp(-6, 190, off)]]], face: { mood: "calm" } };
  s = salon(t, { open: op1, out: tray + (w <= 0 ? manF(OUTX, OUTY, OUTS, DAD, t, off < 0.98 && u < 0.35 ? { cig: 1 - off } : arm) : "") });
  s += babyPlay(BBX, BBY, 1.05, t);
  if (w > 0) s += manF(lerp(OUTX, INX, w), lerp(OUTY, INY, w), lerp(OUTS, INS, w), DAD, t, { walk: w < 1 ? 1 : 0, arms: [[[96, 104], [lerp(102, 92, w), lerp(202, 170, w)]], ARM0.M], face: { mood: "smile", gx: -1, lid: 0 } });
  return s;
});
// 2: النقط اللي دخلت معاه
shot(2, camMove([330, 540, 1.0], [430, 470, 1.32]), function (u, d, t) {
  var k = ease((u - 0.3) / 1.4), P = []; for (var i = 0; i < 18; i++) P.push([INX + (hash(i) - 0.5) * 130, INY + 20 + hash(i + 9) * 380]);
  return salon(t, { open: 1 }) + babyPlay(BBX, BBY, 1.05, t) + dadIn(t, { res: k }) + fly2([[590, 420], [600, 520], [585, 620]], P, k * (1 - ease((u - 1.7) / 0.4)), t, 6, 30) + qMark(272, 380, nk(u, 2, "شايفه؟"), t, 0.95);
});
// 3: السيجارة من قريب
shot(3, camPush(320, 540, 1.0, 1.08), function (u, d, t) {
  var s = paper(), i, n = cue(3, "النيكوتين"), cols = ["#8cc0de", "#e2a33a", "#a9bd6a", "#d98c86", "#b9a583", "#7fa39a"];
  s += G(0, 0, 1, '<ellipse cx="410" cy="500" rx="330" ry="380" fill="#ddd8ce" opacity=".5"/>');
  s += smoke(520, 640, t, 1, 9, 480, -190) + smoke(500, 640, t + 1.6, 1, 8, 500, -330);
  for (i = 0; i < 30; i++) { var p = wrap(t * 0.16 + i / 30, 0, 1), k = clamp(u * 2.4 - i * 0.05); s += op(k * Math.sin(p * Math.PI), atom(500 - p * (60 + 380 * hash(i)) + Math.sin(t * 2 + i) * 12, 640 - p * (300 + 230 * hash(i + 7)), 9 + 9 * hash(i + 2), cols[i % 6])); }
  s += cig(60, 760, 5.4, -12, 1, t, 84);
  s += tag("آلاف المواد", 200, 196, nk(u, 3, "آلاف"), RED, 42);
  if (u > n - 0.2) s += pbub(330, 400, (u - n + 0.15) / 0.35, circle(0, 0, 138, "#f8f2e4", false, 4) + '<circle r="138" fill="none" stroke="' + RES + '" stroke-width="7"/>' + mol(-4, -16, 1.25, "nic", 6 * Math.sin(t * 2)) + T("النيكوتين", 0, 92, 38, RES, 900));
  return s;
});
// 4: الهدوم والشعر والإيدين
shot(4, camPush(320, 540, 1.0, 1.04), function (u, d, t) {
  var a = nk(u, 4, "هدومك"), b = nk(u, 4, "وشعرك"), c = nk(u, 4, "وجلد"), s = paper() + '<circle cx="180" cy="520" r="330" fill="url(#glowO)" opacity=".35"/>' + E(190, 946, 120, 18, "#d6c8a6", 0.1);
  s += manF(190, 330, 1.18, DAD, t, { res: ease(u / 1.5), face: { mood: "calm", gx: 0.6 } });
  for (var i = 0; i < 12; i++) { var p = wrap(t * 0.4 + i / 12, 0, 1), an = i * 2.4; s += op(Math.sin(p * Math.PI), rd(190 + Math.cos(an) * lerp(200, 60, p), 480 + Math.sin(an) * lerp(320, 170, p), 6, t, i)); }
  var weave = ""; for (i = -5; i < 6; i++) weave += P_("M-130 " + i * 26 + " q13 -12 26 0 t26 0 t26 0 t26 0 t26 0 t26 0 t26 0 t26 0 t26 0 t26 0", i % 2 ? "#b98f4b" : "#c99f58", 13);
  var hair = ""; for (i = 0; i < 9; i++) hair += P_("M" + (-120 + i * 30) + " 130 C" + (-150 + i * 30) + " 40 " + (-70 + i * 30) + " -20 " + (-110 + i * 32) + " -130", i % 2 ? "#5a3a24" : "#7a5236", 15);
  var skin = R(-140, -140, 280, 280, SKINB, 0) + P_("M-130 -50 Q0 -20 130 -60 M-130 10 Q0 40 130 0 M-130 70 Q0 96 130 60 M-60 -130 Q-40 0 -70 130 M50 -130 Q70 0 40 130", SKINS, 4);
  var pd = function (n) { var P = []; for (var j = 0; j < 9; j++) P.push([(wrap(j * 0.7549 + n, 0, 1) - 0.5) * 170, (wrap(j * 0.5698 + n, 0, 1) - 0.5) * 160]); return P; };
  s += inset(476, 268, 116, a, R(-140, -140, 280, 280, "#d9b06a", 0) + weave + rds(pd(0.1), a / 3, t, 13), DAD.topD) + inset(476, 536, 116, b, R(-140, -140, 280, 280, "#e3c7a2", 0) + hair + rds(pd(0.4), b / 3, t, 13), DAD.hair) + inset(476, 804, 116, c, skin + rds(pd(0.7), c / 3, t, 13), SKINS);
  return s + tag("هدومك", 476, 386, a, INK, 30) + tag("شعرك", 476, 654, b, INK, 30) + tag("إيديك", 476, 922, c, INK, 30);
});
// 5: النفس لحد دقيقة ونص
shot(5, camMove([330, 520, 1.1], [320, 530, 1.02]), function (u, d, t) {
  var c = cue(5, "دقيقة"), s = salon(t, { open: 0 }), n = Math.round(90 * ease((u - cue(5, "لحد") + 0.1) / 1.5)), i;
  s += babyPlay(120, BBY, 0.95, t) + dadIn(t, { res: 1, arms: [[[96, 104], [70, 180]], ARM0.M], face: { mood: "blow", gx: -0.8, lid: 0 } });
  for (i = 0; i < 12; i++) { var p = wrap(t * 0.3 + i / 12, 0, 1), x = INX - 14 - p * 300, y = INY - 28 + p * p * 260 + Math.sin(i * 3 + t * 2) * 16 * p; s += op(0.9 * Math.sin(Math.min(1, p + 0.12) * Math.PI), circle(x, y, 9 + p * 30, "#e2ded6", false, 1.8)) + (i % 2 ? op(Math.sin(p * Math.PI), rd(x + 4, y, 7, t, i)) : ""); }
  var k = pop(nk(u, 5, "لحد")); if (k > 0) s += G(168, 250, k, circle(5, 7, 104, INK, false, 0) + circle(0, 0, 104, "#f8f2e4", false, 4) + P_("M0 -84 A84 84 0 " + (n > 45 ? 1 : 0) + " 1 " + f(84 * Math.sin(n / 90 * 6.27)) + " " + f(-84 * Math.cos(n / 90 * 6.27)), ORANGE, 15) + T(ar(n), 0, 14, 62, INK, 900) + T("ثانية", 0, 50, 30, INK, 800));
  return s;
});
// 6: الدخان بيختفي والبقايا بتفضل
shot(6, camPush(300, 560, 1.0, 1.1), function (u, d, t) {
  var g = 1 - ease((u - cue(6, "الدخان") + 0.1) / 0.8), s = salon(t, { dust: { sofa: ease(u / 1.2), rug: ease(u / 1.4) } }), i;
  s += op(g * 0.95, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(function (i) { return circle(40 + hash(i) * 520 + Math.sin(t + i) * 22, 430 + hash(i + 4) * 330, 54 + 34 * hash(i + 8), "#d9d6d0", false, 1.8).replace("<circle", '<circle opacity=".62"'); }).join(""));
  return s + tag("التدخين التالت", 300, 480, nk(u, 6, "التدخين"), RES, 50) + (g < 0.3 ? ring(120, 700, 74, t, ease((u - cue(6, "يختفي.")) / 0.5)) : "");
});
// 7: من هدومه للكنبة للسجادة لسرير البيبي
shot(7, function (u, d) { var k = ease((u - cue(7, "والسجادة") - 0.15) / 1.1), z = ease(u / 1.4); return [lerp(lerp(350, 280, z), -230, k), lerp(540, 600, k), lerp(1.02, 1.12, k)]; }, function (u, d, t) {
  var a = ease((u - cue(7, "بتتنقل") + 0.1) / 1.2), b = ease((u - cue(7, "والسجادة") + 0.45) / 0.9), c = ease((u - cue(7, "وسرير") + 0.5) / 0.9);
  var src = DP.map(function (q) { return [INX + q[0] * INS, INY + q[1] * INS]; });
  var s = salon(t, { dust: { sofa: a > 0.98 ? 1 : 0, rug: b > 0.98 ? 1 : 0, crib: c > 0.98 ? 1 : 0 }, inCrib: G(-310, 742, 1, circle(-60, -14, 9, "#e9d3a0", false, 2) + circle(-26, -14, 9, "#e9d3a0", false, 2) + circle(-44, -26, 21, "#d9b887", false, 2.6) + dotC(-50, -28, 2.4, INK) + dotC(-38, -28, 2.4, INK)) });
  s += dadIn(t, { res: 1, face: { mood: "calm", gx: -1 } });
  if (a < 0.99) s += fly2(src, SOFP, a, t, 6.5, 70); if (b < 0.99) s += fly2(src, RUGP, b, t, 6.5, 40); if (c > 0 && c < 0.99) s += fly2(SOFP, CRP, c, t, 6.5, 110);
  return s + G(-310, 470, 1, line(0, -400, 0, 0, INK, 2.4) + line(-70, 0, 70, 0, "#8a5a3a", 6) + [-66, 0, 66].map(function (x, i) { return line(x, 0, x, 40, INK, 2) + star(x, 60 + 4 * Math.sin(t * 2 + i), 22, ["#e2a33a", "#8dbfd0", "#c8755a"][i], 10 * Math.sin(t * 2 + i)); }).join(""), 3 * Math.sin(t * 1.5));
});
// 8: التفاعل على السطح
shot(8, camPush(320, 560, 1.0, 1.06), function (u, d, t) {
  var g = cue(8, "غاز"), m = cue(8, "ويكوّن"), k = ease((u - g + 0.1) / (m - g)), b = u > m, s = paper() + R(-600, -600, 1840, 1300, "#e4eef2", 0, 0, ' opacity=".7"'), i;
  for (i = 0; i < 7; i++) s += P_("M-100 " + (790 + i * 46) + " " + Array(16).join("q30 -34 60 0 t60 0 "), i % 2 ? SOFAD : SOFA, 40);
  s += P_("M-100 768 " + Array(16).join("q30 -34 60 0 t60 0 "), INK, 3) + T("نسيج الكنبة", 320, 985, 38, "#fdf3e2", 900);
  if (!b) s += mol(300, 690 + 3 * Math.sin(t * 3), 1.7, "nic", -4) + tag("نيكوتين لازق", 250, 850, nk(u, 8, "اللازق"), RES, 34);
  for (i = 0; i < 5; i++) s += op(0.75, mol(wrap(i * 150 + t * 34, -80, 720), 220 + 120 * hash(i) + 14 * Math.sin(t * 2 + i), 0.75, "gas", 20 * Math.sin(t + i)));
  if (!b && k > 0) s += mol(lerp(540, 450, k), lerp(240, 620, k), 1.35, "gas", 40 * k);
  s += tag("غاز في الهوا", 420, 200, nk(u, 8, "غاز"), BLUE, 36);
  if (b) { var e = clamp((u - m) / 0.5); s += '<circle cx="330" cy="660" r="' + f(330 * ease(e)) + '" fill="url(#glowO)" opacity="' + f(1.2 - e * 0.6) + '"/>'; if (e < 1) for (i = 0; i < 12; i++) { var a = i * 0.5236; s += line(330 + Math.cos(a) * (90 + 120 * e), 650 + Math.sin(a) * (90 + 120 * e), 330 + Math.cos(a) * (120 + 170 * e), 650 + Math.sin(a) * (120 + 170 * e), RED, 7 * (1 - e) + 1); } s += mol(280, 660 + 5 * Math.sin(t * 4), 1.8 * pop((u - m) / 0.4), "bad", 4 * Math.sin(t * 3)) + warnSign(320, 400, 1.7, t) + tag("ممكن تبقى مسرطنة", 320, 850, (u - cue(8, "مسرطنة.") + 0.3) / 0.35, RED, 38); }
  return s;
});
// 9: البوتاجاز
shot(9, camPush(320, 560, 1.0, 1.12), function (u, d, t) {
  var s = paper() + R(-600, -600, 1840, 1300, "#dfe7e0", 0), i, j; for (i = 0; i < 9; i++) for (j = 0; j < 5; j++) s += R(-60 + i * 92, 180 + j * 92, 86, 86, (i + j) % 4 ? "#eef2ea" : "#c9d8cd", 1.8, 4);
  s += R(-600, 650, 1840, 26, "#8a6a4a", 3) + R(-600, 676, 1840, 700, "#c9b48a", 3) + line(20, 676, 20, 1200, INK, 3) + line(620, 676, 620, 1200, INK, 3) + R(90, 640, 460, 500, "#e9e6de", 3.6, 12) + R(90, 640, 460, 34, "#4a4642", 3, 8) + R(130, 790, 380, 220, "#3a3632", 3.4, 14) + R(160, 816, 320, 150, "#5a4a3c", 2.6, 8) + R(150, 770, 340, 12, "#b9bcc0", 2.6, 6);
  [160, 240, 320, 400, 480].forEach(function (x, i) { s += circle(x, 716, 20, "#4a4642", false, 2.8) + line(x, 716, x + 12 * Math.cos(i === 1 ? 0 : -1.57), 716 + 12 * Math.sin(i === 1 ? 0 : -1.57), "#fff", 4); });
  s += R(230, 616, 180, 16, "#4a4642", 2.6, 6); for (i = 0; i < 11; i++) { var h = 40 + 12 * Math.sin(t * 13 + i * 2); s += shape("M" + (230 + i * 17) + " 616 Q" + (224 + i * 17) + " " + f(616 - h * 0.6) + " " + (238 + i * 17) + " " + f(616 - h) + " Q" + (252 + i * 17) + " " + f(616 - h * 0.6) + " " + (246 + i * 17) + " 616 Z", i % 2 ? "#4f9ad0" : "#7cc0e8", false, 1.8); }
  s += R(170, 556, 300, 10, "#3a3632", 2.4, 4) + R(210, 420, 220, 136, "#c8553c", 3.4, 14) + '<rect x="210" y="420" width="220" height="136" rx="14" fill="url(#hatch)" opacity=".6"/>' + R(180, 450, 34, 16, "#3a3632", 2.4, 8) + R(426, 450, 34, 16, "#3a3632", 2.4, 8) + G(320, 412 - Math.abs(Math.sin(t * 9)) * 5, 1, R(-118, -12, 236, 18, "#d9745c", 3, 9) + circle(0, -22, 11, "#3a3632", false, 2.4)) + smoke(320, 392, t, 0.45, 4, 130, 16);
  for (i = 0; i < 9; i++) { var p = wrap(t * 0.24 + i / 9, 0, 1), sd = i % 2 ? 1 : -1; s += op(clamp(u * 2 - i * 0.12) * Math.sin(p * Math.PI), mol(320 + sd * (150 + 90 * p + 14 * Math.sin(t * 2 + i)), 580 - p * 400, 0.85, "gas", 60 * p)); }
  return s + tag("نفس الغاز", 320, 210, (u - 0.3) / 0.35, BLUE, 44);
});
// 10: البيبي في وسط البقايا
shot(10, camMove([330, 540, 1.0], [250, 740, 1.42]), function (u, d, t) {
  var s = salon(t, { dust: { sofa: 1, rug: 1 } }) + dadIn(t, { res: 0.8, face: { mood: "calm", gx: -1 } }) + '<ellipse cx="' + (BBX + 30) + '" cy="850" rx="220" ry="170" fill="url(#glowO)" opacity="' + f(0.5 + 0.2 * Math.sin(t * 4)) + '"/>';
  for (var i = 0; i < 12; i++) { var a = i * 0.5236 + t * 0.5; s += rd(BBX + 30 + Math.cos(a) * 170, 850 + Math.sin(a) * 118, 7, t, i); }
  return s + babyPlay(BBX, BBY, 1.05, t, { smile: 1 });
});
// 11: بيحبي ويلمس، وبعدين إيده في بقه
shot(11, camMove([200, 800, 1.42], [300, 800, 1.62]), function (u, d, t) {
  var m = cue(11, "وبعدها"), x = lerp(120, 262, clamp(u / m)), k = clamp((u - m + 0.05) / 0.45), h = clamp((u - cue(11, "يحط") + 0.1) / 0.45), s = salon(t, { dust: { sofa: 1, rug: 1 }, noToys: 1 });
  var P = k <= 0 ? crawlP(t) : bmix(bmix(CRAWL, SITP, k), SITM, h), bx = x + (k <= 0 ? 0 : 0);
  s += E(bx, BBY + 2, 110, 12, "#a88444", 0.1) + baby(bx, BBY, 1.05, P, t, { smile: h < 0.5 });
  var H = [bx + P.haF[0] * 1.05, BBY + P.haF[1] * 1.05]; s += rds([[H[0] - 5, H[1] - 5], [H[0] + 7, H[1] - 2], [H[0], H[1] + 8], [H[0] - 9, H[1] + 5], [H[0] + 5, H[1] + 7]], ease(u / 1.1), t, 5);
  if (h > 0.9) for (var i = 0; i < 6; i++) { var a = -1.15 + i * 0.46; s += line(H[0] + 6 + Math.cos(a) * 60, H[1] + Math.sin(a) * 60, H[0] + 6 + Math.cos(a) * 78, H[1] + Math.sin(a) * 78, RED, 5); }
  return s;
});
// 12: نفس البيبي أسرع
shot(12, camPush(320, 540, 1.0, 1.03), function (u, d, t) {
  var s = paper() + R(320, -600, 920, 2300, "#f4d6c0", 0, 0, ' opacity=".55"') + line(320, 110, 320, 1100, INK, 3.4), wa = 1.6, wb = 4.4, g = nk(u, 12, "وجسمه");
  s += clipD("M-20 110 H318 V520 H-20 Z", manF(160, 262, 0.95, DAD, t, { noLeg: 1, face: { mood: "calm", lid: 0 } })) + clipD("M322 110 H700 V520 H322 Z", babyFront(482, 296, 0.72, t, { smile: 1, br: wb }));
  s += R(14, 470, 292, 290, "#f8f2e4", 3.2, 16) + R(336, 470, 292, 290, "#f8f2e4", 3.2, 16) + lungs(160, 628, 1.12, 0.5 + 0.5 * Math.sin(t * wa), t, 0) + lungs(482, 634, 0.8, 0.5 + 0.5 * Math.sin(t * wb), t, 0);
  s += R(14, 780, 292, 100, "#26302f", 3, 12) + R(336, 780, 292, 100, "#26302f", 3, 12) + trace(28, 830, 264, function (q) { return -28 * Math.sin(q * 10 + t * wa); }, "#8fd0a0", 6) + trace(350, 830, 264, function (q) { return -28 * Math.sin(q * 27 + t * wb); }, "#ff9a6a", 6);
  s += T("إنت", 160, 936, 42, INK, 900) + T("البيبي", 482, 936, 42, INK, 900) + tag("الضعف وأكتر", 482, 764, nk(u, 12, "بمرتين"), RED, 32);
  return s + tag("جسمه لسه بيتكوّن", 320, 1000, g, ORANGE, 32);
});
// 13: باحثة بتاخد مسحة
shot(13, camMove([320, 540, 1.0], [270, 600, 1.16]), function (u, d, t) {
  var LAB = { top: "#f3efe4", topD: "#d9d2c0", pant: "#6f7f9a", hair: "#2f2a2a", shoe: "#5a4a40", long: 1, pocket: 1 }, w = Math.sin(t * 5) * 16, s = salon(t, { dust: { sofa: 1 }, noToys: 1 });
  s += manF(430, 372, 1.0, LAB, t, { armF: 1, arms: [[[112, 120], [168 - w * 0.6, 208]], [[92, 104], [60, 150]]], face: { mood: "calm", gx: -1, lid: 0 } });
  s += R(462, 498, 62, 74, "#a8794a", 2.8, 5) + R(468, 508, 50, 60, "#fdfaf3", 2, 2) + P_("M476 524 H508 M476 538 H508 M476 552 H496", "#8b8782", 3);
  s += line(262 + w * 0.6, 590, 210 + w, 676, "#e9d3a0", 7) + E(208 + w, 680, 10, 16, "#fdfaf3", 2.4) + rds([[204 + w, 676], [212 + w, 684], [207 + w, 690]], ease(u / 1.2), t, 4);
  s += baby(80, BBY + 6, 0.82, SIT, t, { smile: 1 });
  return s + inset(150, 300, 116, (u - 0.7) / 0.35, R(-130, -130, 260, 260, "#e4eef2", 0) + G(0, 10, 2.6, line(30, -60, 0, 0, "#e9d3a0", 9) + E(0, 4, 17, 26, "#fdfaf3", 2)) + rds([[-20, 4], [14, 26], [-6, 48], [18, -6], [-14, 28], [4, 8]], ease((u - 0.8) / 1), t, 11), BLUE);
});
// 14: خمس لسبع مرات
shot(14, camPush(320, 540, 1.0, 1.04), function (u, d, t) {
  var k = ease((u - cue(14, "أعلى") + 0.1) / 1.4), a = pop((u - 0.05) / 0.35), c = pop((u - cue(14, "غير") + 0.25) / 0.35), s = paper(), i;
  s += line(20, 712, 620, 712, INK, 4);
  s += op(c, G(480, 890, 0.72, houseS(0, 0, 1, t, "#8fb08a", heart(0, -58, 0.8, "#8fb08a")))) + G(170, 890, 0.72 * a, houseS(0, 0, 1, t, SOFA, rds([[-70, -20], [60, -20], [-50, 20], [78, 30], [-84, 40], [20, -70], [-10, -110]], 1, t, 8)) + G(166, -34, 0.34, manF(0, -180, 1, DAD, t, { cig: smokeCyc(t) })));
  var h1 = 70, B0 = 712, y7 = B0 - h1 * 7;
  s += barC(480, B0, 130, h1, "#8fb08a", ease((u - cue(14, "بيوت") - 0.1) / 0.5)) + barC(170, B0, 130, h1 * 5, RES, k) + (k > 0.7 ? op((k - 0.7) * 3.3, '<rect x="105" y="' + y7 + '" width="130" height="' + h1 * 2 + '" fill="' + RES + '" opacity="' + f(0.38 + 0.12 * Math.sin(t * 4)) + '" stroke="' + INK + '" stroke-width="3" stroke-dasharray="10 7"/>') : "");
  s += rds([[130, 640], [204, 590], [150, 530], [196, 470], [136, 430], [182, 680]], k, t, 9);
  s += numB("٥–٧×", 440, 370, nk(u, 14, "خمس"), 88, 270) + T("بيدخنوا بره", 170, 985, 34, INK, 900) + op(c, T("مش مدخنين", 480, 985, 34, INK, 900));
  return s + op(ease((u - cue(14, "لسبع") - 0.3) / 0.4), T("دراسة صغيرة: ٤٩ رضيع", 440, 480, 28, "#6b6258", 800));
});
// 15: العينة
shot(15, camPush(320, 560, 1.0, 1.1), function (u, d, t) {
  var s = paper() + R(-600, 860, 1840, 500, "#cfd8d6", 0) + line(-600, 860, 1240, 860, INK, 3.4), k = ease(u / 0.8), b = nk(u, 15, "بول");
  s += E(470, 860, 110, 16, "#a9b5b2", 0.1) + baby(478, 862, 1.05, SIT, t, { smile: 1 }) + E(150, 860, 90, 12, "#a9b5b2", 0.1) + cupU(150, 732, 1.12, t, k);
  s += inset(300, 370, 172, (u - 0.35) / 0.35, R(-190, -190, 380, 380, "#f5dc7c", 0) + [0, 1, 2, 3, 4, 5].map(function (i) { return op(0.5, circle(-150 + wrap(i * 60 + t * 20, 0, 320), -120 + 230 * hash(i), 10 + 8 * hash(i + 3), "#fbeeb4", false, 1.4)); }).join("") + mol(-50, -40, 1.05, "nic", 16 * Math.sin(t)) + mol(50, 66, 0.9, "nic", -20 + 14 * Math.sin(t * 1.2)), RES) + line(196, 508, 158, 640, INK, 4, ' stroke-dasharray="10 8"');
  return s + tag("أثر النيكوتين", 290, 566, (u - 0.7) / 0.35, RES, 38);
});
// 16: درع بس فيه شروخ
shot(16, camPush(320, 540, 1.0, 1.04), function (u, d, t) {
  var a = cue(16, "أحسن"), c = nk(u, 16, "حماية"), sw = ease((u - a + 0.2) / 0.6), s = paper(), i, bars = [["جوه", 300, RED, 0], ["بره", 66, "#e2a33a", a - 0.4], ["من غير", 11, "#8fb08a", a + 0.4]];
  s += R(40, 130, 560, 370, "#f8f2e4", 3.4, 18) + T("كمية البقايا", 320, 178, 32, INK, 900) + line(80, 450, 560, 450, INK, 3.4);
  bars.forEach(function (q, j) { var x = 480 - j * 160; s += barC(x, 450, 90, q[1] * 0.8, q[2], ease((u - q[3]) / 0.6)) + T(q[0], x, 487, 30, INK, 900); });
  var P = "M320 560 C400 596 466 600 500 596 C512 760 454 900 320 976 C186 900 128 760 140 596 C174 600 240 596 320 560 Z";
  s += shape(P, "#bcd5c4", true, 5) + clipD(P, '<ellipse cx="320" cy="760" rx="150" ry="170" fill="#f8f2e4" opacity=".7"/>' + babyFront(320, 716, 0.5, t, { smile: 1 }));
  if (c > 0) { var k = ease(c / 2); s += P_("M186 640 l34 26 l-14 26 l40 34", INK, 6 * k) + P_("M476 690 l-40 18 l12 28 l-44 22", INK, 6 * k) + P_("M212 850 l34 -20 l14 14 l28 -24", INK, 6 * k); }
  for (i = 0; i < 14; i++) { var p = wrap(t * 0.4 + i / 14, 0, 1), sd = i % 2 ? 1 : -1, y = 620 + 260 * hash(i), thru = c > 0 && i % 3 === 0, x = 320 + sd * (thru ? lerp(330, 110, p) : p < 0.55 ? lerp(330, 196, p / 0.55) : lerp(196, 300, (p - 0.55) / 0.45)); s += op(Math.sin(p * Math.PI), rd(x, y - (thru ? 0 : Math.max(0, p - 0.55) * 90), 8, t, i)); }
  return s;
});
// 17: الصدر، وبعدين النوم
shot(17, camPush(320, 540, 1.0, 1.06), function (u, d, t) {
  var n = cue(17, "والموت") - 0.25;
  if (u < n) { var x = ease((u - 0.8) / 0.8), r = ease((u - cue(17, "خطر") + 0.1) / 0.6), s = paper() + '<circle cx="320" cy="560" r="420" fill="url(#glowO)" opacity="' + f(0.3 + 0.3 * r) + '"/>' + babyFront(320, 370, 1.12, t, { xray: x, red: r, br: 6 }), i; s += smoke(60, 640, t, 1, 7, 420, 90) + smoke(580, 640, t + 1, 1, 7, 420, -90); for (i = 0; i < 8; i++) { var p = wrap(t * 0.35 + i / 8, 0, 1); s += op(Math.sin(p * Math.PI) * x, rd(320 + (i % 2 ? 1 : -1) * lerp(280, 30, p), lerp(300 + 200 * hash(i), 600, p), 8, t, i)); } return s + tag("التهابات الصدر", 320, 960, nk(u, 17, "التهابات"), RED, 44); }
  var g = paper() + R(-600, -600, 1840, 2300, "#2f3b5c", 0) + windowN(230, 130, 180, 150, t) + R(110, 330, 420, 660, "#a8794a", 4, 26) + R(136, 356, 368, 608, "#f3efe4", 3, 14);
  g += babyFront(320, 540, 0.72, t, { sleep: 1, br: 1.6 }); for (var j = 0; j < 9; j++) g += line(110, 390 + j * 68, 136, 390 + j * 68, "#6a4a30", 7) + line(504, 390 + j * 68, 530, 390 + j * 68, "#6a4a30", 7);
  return g + '<rect x="98" y="318" width="444" height="684" rx="34" fill="none" stroke="' + RED + '" stroke-width="' + f(8 + 5 * Math.sin(t * 5)) + '" opacity=".85"/>' + warnSign(536, 330, 1.3, t);
});
// 18: مش على نفس السرير
shot(18, camPush(320, 560, 1.0, 1.05), function (u, d, t) {
  var k = nk(u, 18, "أوعى"), e = (u - cue(18, "نفس") + 0.1) / 0.35, s = roomBed(t, {});
  s += manF(BMX, BNY, 0.98, DAD, t, { res: 1, noLeg: 1, face: { mood: "calm", lid: 1 } }) + quilt(BMX, 520, 250, "#6f86a8", "#536a8c", t, {}) + babyFront(BW, 440, 0.5, t, { sleep: 1, br: 2 });
  for (var i = 0; i < 12; i++) { var p = wrap(t * 0.33 + i / 12, 0, 1); s += op(Math.sin(p * Math.PI), (i % 2 ? "" : circle(BMX + 20 + p * 220, 372 - 60 * Math.sin(p * 3) + 30 * p, 10 + 12 * p, "#e2ded6", false, 1.6)) + rd(BMX + 30 + p * 210, 380 - 50 * Math.sin(p * 3) + 40 * hash(i), 6.5, t, i)); }
  s += bedEnd() + crossMark(330, 560, 2.5, k);
  return s + pbub(320, 812, e, R(-256, -130, 512, 270, INK, 0, 24, ' opacity=".9" transform="translate(6 8)"') + R(-256, -130, 512, 270, "#f8f2e4", 4, 24) + G(-120, 0, 1, R(-100, -96, 200, 176, "#a8794a", 3.4, 16) + R(-86, -82, 172, 148, "#fdfaf3", 2.6, 8) + babyFront(0, -34, 0.23, t, { sleep: 1, br: 2 })) + T("سرير لوحده", 132, 34, 40, OLIVE, 900) + G(132, -52, 0.8, check(0, 0, 1)));
});
// 19: يغيّر ويغسل
shot(19, camPush(320, 540, 1.0, 1.05), function (u, d, t) {
  var w = cue(19, "واغسل") - 0.15, s = paper(), i;
  if (u < w) {
    var k = ease((u - cue(19, "غيّر") + 0.1) / 0.5); s += R(-600, -600, 1840, 1480, "#e3e6d6", 0) + R(-600, 880, 1840, 500, "#b98e62", 0) + line(-600, 880, 1240, 880, INK, 3.4) + R(380, 200, 270, 690, "#a8794a", 3.6, 8) + R(396, 216, 238, 650, "#6a4a34", 2.6) + line(396, 270, 634, 270, "#d9c39a", 8);
    ["#8dbfd0", "#c8755a", "#8fb08a", "#e9d3a0"].forEach(function (c, j) { if (j === 2 && k > 0.3) return; s += G(430 + j * 56, 270, 1, P_("M0 0 v14", INK, 3) + shape("M-22 22 L0 12 L22 22 L24 150 H-24 Z", c, true, 2.6), 2 * Math.sin(t * 2 + j)); });
    s += E(210, 900, 90, 14, "#8f6a44", 0.1) + manF(210, 350, 1.06, k < 0.5 ? DAD : CLEAN, t, { res: k < 0.5 ? 1 - k * 0.6 : 0, arms: [ARM0.M, ARM0.M], face: { mood: k > 0.5 ? "smile" : "calm" } });
    s += shape("M430 800 L446 960 H590 L606 800 Z", "#d9c39a", true, 3.4) + (k > 0 ? G(lerp(210, 518, k), lerp(480, 812, k) - 160 * Math.sin(k * Math.PI), 1, shape("M-56 -30 C-20 -44 30 -44 56 -26 L50 26 C10 40 -30 36 -54 24 Z", DAD.top, true, 3) + rds([[-30, -8], [6, -18], [30, 4], [-8, 12], [40, -14]], 1, t, 7), 200 * k) : "") + shape("M424 800 H612 V826 H424 Z", "#c4a978", false, 3.2);
    if (k > 0.9) s += sparkle(210, 460, t, 1, 6, 120); return s;
  }
  var v = u - w; for (i = 0; i < 8; i++) for (var j = 0; j < 12; j++) s += R(-20 + i * 88, 90 + j * 88, 84, 84, (i * 3 + j) % 5 ? "#e4eef0" : "#cfe0e4", 1.6, 4);
  s += R(130, 130, 380, 430, "#a8794a", 4, 22) + R(148, 148, 344, 394, "#d5e7ec", 3, 12) + clipD("M148 148 H492 V542 H148 Z", manF(320, 400, 1.45, CLEAN, t, { noLeg: 1, face: { mood: "calm", lid: Math.sin(t * 3) > 0 ? 1 : 0 } }) + [0, 1, 2, 3, 4, 5].map(function (i) { return dropS(272 + i * 20, 300 + wrap(t * 90 + i * 37, 0, 90), 0.3, "#bfe0ec"); }).join("") + P_("M170 330 L270 190 M190 400 L330 200", "#fff", 7, ' opacity=".5"'));
  s += P_("M320 640 V600 Q320 576 350 576 H372", INK, 30) + P_("M320 640 V600 Q320 576 350 576 H372", "#b9bcc0", 23) + R(364, 574, 24, 22, "#b9bcc0", 2.8, 4) + '<rect x="366" y="596" width="20" height="190" fill="#9fd0e6" opacity=".85"/>' + shape("M70 760 H570 C560 900 480 960 320 960 C160 960 80 900 70 760 Z", "#fdfaf3", true, 4) + E(320, 766, 236, 34, "#d5e7ec", 3);
  var hb = Math.sin(t * 9) * 8; s += tube([[70, 900], [200, 780], [322 + hb, 700]], 50, CLEAN.top) + tube([[620, 900], [540, 790], [420 - hb, 712]], 50, CLEAN.top) + E(344 + hb, 694, 46, 30, SKINB, 3.2) + E(400 - hb, 706, 46, 30, SKINB, 3.2);
  for (i = 0; i < 9; i++) s += circle(320 + hash(i) * 110 + hb, 666 + hash(i + 4) * 60, 9 + 10 * hash(i + 2), "#fff", false, 1.8);
  for (i = 0; i < 9; i++) { var p = wrap(t * 0.8 + i / 9, 0, 1); s += op((1 - p) * (1.3 - v * 0.35), rd(330 + hash(i) * 90 + p * 20 * (i % 2 ? 1 : -1), 720 + p * 70, 7, t, i)); }
  return s;
});
// 20: العربية
shot(20, camPush(320, 560, 1.0, 1.05), function (u, d, t) {
  var s = paper() + R(-600, -600, 1840, 1420, "#d5e7ec", 0), i, b = Math.sin(t * 9) * 2; s += circle(520, 250, 46, "#f2c14e", false, 3);
  for (i = 0; i < 6; i++) { var x = wrap(i * 190 - t * 110, -200, 940); s += R(x - 10, 660, 20, 150, "#8a6a4a", 2.6) + circle(x, 610, 66, i % 2 ? "#a9bd6a" : "#8fb08a", true, 3); }
  s += R(-600, 810, 1840, 700, "#8b8782", 0) + line(-600, 810, 1240, 810, INK, 3.4); for (i = 0; i < 6; i++) s += R(wrap(i * 170 - t * 330, -200, 820), 930, 90, 14, "#f8f2e4", 0, 4);
  var g = shape("M-262 30 C-266 -30 -240 -56 -180 -64 L-126 -168 C-116 -186 -100 -192 -80 -192 H70 C96 -192 110 -184 124 -164 L176 -72 C230 -64 262 -50 266 0 V52 H-262 Z", "#c8755a", true, 4);
  var win = "M-150 -68 L-104 -154 C-100 -162 -92 -166 -80 -166 H66 C82 -166 90 -162 98 -150 L146 -68 Z"; g += shape(win, "#e9f2f4", false, 3.4);
  // العربية ماشية يمين: السواق قدام، وكرسي البيبي الفاضي ورا
  g += clipD(win, G(76, -104, 2.3, (function () { var o = HAIRC; HAIRC = DAD.hair; var q = headR({ who: "nw" }, 0); HAIRC = o; return q; })()) + shape("M36 -64 C40 -90 104 -92 116 -64 Z", CLEAN.top, false, 3) + R(-118, -132, 22, 80, "#6f86a8", 2.8, 8) + shape("M-104 -124 C-70 -140 -44 -120 -46 -90 L-50 -56 H-100 Z", "#e9d3a0", true, 3)) + line(4, -166, 4, -68, INK, 9);
  var bl = 0.55 + 0.45 * Math.abs(Math.sin(t * 3)); g += '<g opacity="' + f(bl * ease((u - cue(20, "حتى") + 0.1) / 0.4)) + '"><circle cx="-72" cy="-106" r="19" fill="none" stroke="' + BLUE + '" stroke-width="4" stroke-dasharray="7 5"/><path d="M-90 -66 Q-72 -96 -54 -66" fill="none" stroke="' + BLUE + '" stroke-width="4" stroke-dasharray="7 5"/></g>';
  g += line(4, -60, 4, 46, INK, 2.6) + R(20, -40, 30, 9, "#f8f2e4", 2, 4) + R(-140, -40, 30, 9, "#f8f2e4", 2, 4) + E(254, -14, 13, 17, "#f7e6b0", 2.6) + R(-268, -30, 16, 32, RED, 2.4, 4);
  [-160, 160].forEach(function (x) { g += circle(x, 54, 50, "#2f2c2a", false, 4) + circle(x, 54, 26, "#b9bcc0", false, 3) + [0, 1, 2, 3].map(function (q) { var a = q * 1.57 + t * 9; return line(x, 54, x + 24 * Math.cos(a), 54 + 24 * Math.sin(a), INK, 3.4); }).join(""); });
  return s + G(310, 790 + b, 1.12, g) + noSmoke(320, 340, 1.75, (u - 0.7) / 0.35, t);
});
// 21: يرمي العلبة، والدكتور يساعده
shot(21, camPush(320, 540, 1.0, 1.05), function (u, d, t) {
  var n = cue(21, "والدكتور") - 0.2, s;
  if (u < n) {
    var k = ease((u - cue(21, "تبطّل،") + 0.5) / 0.6); s = salon(t, { noCrib: 1, noSofa: 1, noToys: 1 }) + mama4(110, 960, 1.24, t, { hold: 1, smile: 1 });
    s += manF(440, 392, 1.05, CLEAN, t, { arms: [[[106, 96], [lerp(120, 134, k), lerp(110, 150, k)]], ARM0.M], face: { mood: "smile", gx: -0.8, lid: 0 } });
    s += G(300, lerp(556, 860, k), 1.15, R(-26, -36, 52, 72, "#fdfaf3", 3, 5) + shape("M-26 -36 H26 V-4 L0 14 L-26 -4 Z", RED, false, 2.6) + cig(-14, -34, 0.4, -90, 0, t, 60) + cig(4, -34, 0.4, -90, 0, t, 60), 140 * k) + shape("M236 836 L250 1000 H350 L364 836 Z", "#8b9a9a", true, 3.4) + R(228, 820, 144, 20, "#a9b5b2", 3, 8);
    return s + (k > 0.95 ? sparkle(300, 790, t, 1, 6, 90) : "");
  }
  var DOC = { top: "#f3efe4", topD: "#d9d2c0", pant: "#6f9f94", hair: "#8d8a86", shoe: "#3a3632", pocket: 1 }, v = u - n;
  s = paper() + R(-600, -600, 1840, 1440, "#dfe9e4", 0) + R(-600, 840, 1840, 500, "#c9b48a", 0) + line(-600, 840, 1240, 840, INK, 3.4) + R(230, 170, 180, 130, "#f8f2e4", 3, 6) + lungs(320, 245, 0.42, 0.5 + 0.5 * Math.sin(t * 2), t, 0);
  s += manF(170, 390, 1.0, DOC, t, { armF: 1, arms: [ARM0.M, [[108, 104], [142, 148 + 6 * Math.sin(t * 7)]]], face: { mood: "smile", gx: 1, lid: 0 } }) + G(170, 390, 1, P_("M-24 8 C-26 60 -14 84 0 90 M24 8 C26 60 14 84 0 90", "#444", 5) + circle(0, 98, 11, "#b9bcc0", false, 2.6));
  s += manF(476, 390, 1.0, CLEAN, t, { armF: 1, arms: [[[108, 104], [142, 148 + 6 * Math.sin(t * 7)]], ARM0.M], face: { mood: "smile", gx: -1, lid: 0 } });
  return s + heart(323, 440 - 6 * Math.abs(Math.sin(t * 4)), 1.7 * pop(v / 0.35), "#8fb08a");
});
// ── سينما ──
function cinema(t, o) {
  var fl = 0.8 + 0.2 * Math.sin(t * 11) * Math.sin(t * 3.7), s = paper() + R(-600, -600, 1840, 2300, "#3a2430", 0), i, j;
  for (i = 0; i < 16; i++) s += line(-60 + i * 50, 100, -60 + i * 50, 700, "#52323f", 12);
  s += '<path d="M90 470 L-120 1100 H760 L550 470 Z" fill="#fdf3cf" opacity="' + f(0.13 * fl) + '"/>' + R(70, 180, 500, 290, "#1c1418", 4, 10) + R(84, 194, 472, 262, mix("#d5e7ec", "#fdf6df", fl), 2.4, 4);
  s += clipD("M84 194 H556 V456 H84 Z", circle(440, 270, 34, "#f2b84e", false, 3) + shape("M60 470 L190 320 L270 400 L370 290 L580 470 Z", "#8fb08a", true, 3) + G(wrap(t * 60, 60, 620), 400, 1, shape("M-40 0 H40 L28 24 H-28 Z", "#c8755a", false, 2.6) + shape("M0 -4 V-60 L34 -10 Z", "#fdfaf3", false, 2.6)));
  for (j = 0; j < 3; j++) { var y = 640 + j * 140, sz = 1 + j * 0.16; for (i = 0; i < 7; i++) { var x = 320 + (i - 3) * 116 * sz + (j % 2 ? 40 : 0); if (o.ppl && hash(i + j * 9) > 0.35) s += circle(x, y - 40, 30 * sz, ["#3a2a22", "#6a452c", "#23262b", "#8a6a4a"][(i + j) % 4], false, 3) + (o.res ? rds([[x - 12, y - 52], [x + 14, y - 40], [x, y - 60]], o.res, t, 5) : ""); s += R(x - 48 * sz, y - 14, 96 * sz, 130, "#a8433f", 3.2, 20) + '<rect x="' + f(x - 48 * sz) + '" y="' + (y - 14) + '" width="' + f(96 * sz) + '" height="130" rx="20" fill="url(#hatch)" opacity=".6"/>'; } }
  return s;
}
// 22
shot(22, camPush(320, 560, 1.0, 1.06), function (u, d, t) {
  var a = cue(22, "السجاير") - 0.5, k = ease((u - cue(22, "العلماء") + 0.2) / 0.6), s = cinema(t, {}), i;
  s += op(1 - k, noSmoke(320, 330, 1.7, nk(u, 22, "ممنوع"), t) + tag("من ١٥ سنة", 320, 520, nk(u, 22, "خمستاشر"), BLUE, 46));
  for (i = 0; i < 26; i++) { var p = wrap(t * 0.12 + i / 26, 0, 1), x0 = 30 + hash(i) * 580, y0 = 500 + hash(i + 4) * 360; s += op(ease((u - a) / 0.8) * (0.5 + 0.5 * Math.sin(p * Math.PI)), rd(lerp(x0, 330, i % 3 ? 0.1 * Math.sin(t + i) : p), lerp(y0, 640, i % 3 ? 0.1 * Math.cos(t + i) : p), 8, t, i)); }
  if (k > 0) s += G(330, lerp(1250, 800, k), 1.1, line(0, 90, -90, 260, INK, 11) + line(0, 90, 90, 260, INK, 11) + line(0, 90, 0, 260, INK, 11) + R(-120, -70, 240, 170, "#d8d2c2", 4, 16) + R(-98, -50, 134, 96, "#1f2a2a", 3, 8) + trace(-90, 10, 118, function (q) { return -36 * ease((u - a) / 1.2) * Math.pow(Math.abs(Math.sin(q * 9 + t * 2)), 3) + 10; }, "#ff9a6a", 5) + circle(76, -20, 18, "#e2a33a", false, 3) + circle(76, 30, 12, Math.sin(t * 9) > 0 ? RED : "#7a3a30", false, 3) + R(-16, -128, 32, 60, "#8b8782", 3.2, 6) + E(0, -130, 34, 12, "#4a4642", 3));
  return s + tag("مواد السجاير!", 320, 560, nk(u, 22, "مواد"), RED, 44);
});
// 23
shot(23, camPush(320, 560, 1.0, 1.05), function (u, d, t) {
  var c = cue(23, "المواد") - 0.15, r = ease((u - c) / 0.9), s = paper() + R(-600, -600, 1840, 2300, "#5a3440", 0), i;
  for (i = 0; i < 12; i++) s += line(-20 + i * 62, 100, -20 + i * 62, 860, "#6b4250", 14);
  s += R(190, 210, 260, 640, "#231a20", 4, 6) + '<rect x="196" y="216" width="248" height="634" fill="#fdf3cf" opacity="' + f(0.16 + 0.06 * Math.sin(t * 9)) + '"/>' + R(180, 140, 280, 64, "#f2c14e", 3.6, 10) + T("السينما", 320, 186, 44, INK, 900);
  s += R(-600, 850, 1840, 600, "#7f3a3a", 0) + '<rect x="-600" y="850" width="1840" height="600" fill="url(#hatch)" opacity=".5"/>' + line(-600, 850, 1240, 850, INK, 3.4) + shape("M200 850 H440 L560 1300 H80 Z", "#b8483e", true, 3);
  var A = { top: "#8dbfd0", topD: "#6ba1b5", pant: "#5a5048", hair: "#2f2a2a", shoe: "#3a3632" }, B = { top: "#e2a33a", topD: "#b9802a", pant: "#6f7f9a", hair: "#6a3a22", shoe: "#5a4a40", long: 1 }, w = Math.sin(t * 1.2) * 4;
  s += manF(320 + w, 420, 0.8, { top: "#8fb08a", topD: "#6f9069", pant: "#4a4642", hair: "#8d8a86", shoe: "#3a3632" }, t + 1, { walk: 0.8, res: r, face: { mood: "calm" } }) + manF(486, 400, 1.02, B, t + 0.5, { walk: 0.8, res: r, face: { mood: "smile" } }) + manF(154, 400, 1.02, A, t, { walk: 0.8, res: r, face: { mood: "smile" } });
  if (r > 0) for (i = 0; i < 16; i++) { var p = wrap(t * 0.3 + i / 16, 0, 1); s += op(r * Math.sin(p * Math.PI), rd([154, 320, 486][i % 3] + (hash(i) - 0.5) * 170, 620 - p * 330, 7, t, i)); }
  return s + op(1 - ease((u - c + 0.3) / 0.4), noSmoke(320, 560, 1.9, (u - 0.25) / 0.35, t));
});
