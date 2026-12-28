// ── المشاهد ──
// 0: البنت والمكواة، وبعدها الخصلة من قريب
shot(0, camPush(320, 540, 1.0, 1.05), function (u, d, t) {
  var b = nk(u, 0, "بتقدر", 1) - 0.1, s = paper();
  if (b < 0) { var y = 880 + 14 * Math.sin(u * 2); return s + girlI(300, 470, 1.0, t, { cL: 1, cR: 1, mouth: "o", gx: 0.1, gy: 0.75, brow: 0.5 }) + ironB(330, y, 0.66, 1.6, -4, 1) + ironF(330, y, 0.66, 1.6, -4, 1, t) + qMark(110, 175, nk(u, 0, "إزاي"), t, 1.1) + steamI(290, y - 40, t, nk(u, 0, "سخنة"), 3, 120); }
  var p = ease((u - cue(0, "بتقدر")) / (cue(0, "ثواني") - cue(0, "بتقدر") + 0.3)), yi = lerp(230, 800, p);
  s += ironB(240, yi, 0.8, 0.1, 0, 1) + lockI(t, { yi: yi, x: 240 }) + scalp(240, 10, 1) + ironF(240, yi, 0.8, 0.1, 0, 1, t) + steamI(240, yi - 40, t, 1, 5, 220);
  return s + tag("مجعّد", 480, 940, nk(u, 0, "مجعّد"), ORANGE, 40) + tag("مفرود", 480, 330, nk(u, 0, "لمفرود"), OLIVE, 40);
});
// 1: شوية مية وترجع تلف
shot(1, camPush(320, 540, 1.0, 1.05), function (u, d, t) {
  var a = cue(1, "شوية"), k = ease((u - cue(1, "يرجع") + 0.1) / 1.1), s = paper() + lockI(t, { yi: lerp(1100, -200, k), wet: 0.6 * ease((u - a) / 0.8) * (1 - 0.6 * k) }) + scalp(300, 10, 1), i;
  if (u > a - 0.3 && k < 1) s += sprayBottle(556, 380, 0.9, t, 1 - k);
  if (k > 0.1 && k < 1) s += P_("M150 " + f(lerp(900, 300, k)) + " q-50 30 0 60 t0 60 M452 " + f(lerp(900, 300, k)) + " q50 30 0 60 t0 60", ORANGE, 8);
  return s + tag("رجع تاني!", 465, 900, nk(u, 1, "تاني"), ORANGE, 40) + qMark(545, 640, nk(u, 1, "حصلت"), t, 0.9);
});
// 2: عدسة على شعرة واحدة
shot(2, camPush(320, 540, 1.0, 1.08), function (u, d, t) {
  var z = ease((u - 0.25) / 1.1), r = lerp(90, 270, z);
  return paper() + op(1 - 0.35 * z, girlI(320, 470, 1.0, t, { cL: 1, cR: 1, gx: -0.6, gy: 0.3 })) + lens(lerp(140, 300, z), lerp(620, 540, z), r, R(-400, -400, 800, 800, "#f8f2e4", 0) + shaft(0, 0, lerp(0.35, 0.98, z), t, { rot: 12, col: "#a8704a" }), 0) + tag("شعرة واحدة", 320, 170, nk(u, 2, "الشعرة"), OLIVE, 44);
});
// 3: شباك في الشعرة وتظهر الخيوط
shot(3, camPush(320, 540, 1.0, 1.04), function (u, d, t) {
  var o = ease((u - 0.5) / 1.2), b = nk(u, 3, "زي"), s = paper();
  s += shaft(320, 540, 1.38, t, { col: "#a8704a", lift: 0.25 * o });
  var ry = 430 * o, rx = 232 * o; if (o > 0.02) s += E(326, 548, rx + 8, ry + 8, INK, 0) + clipD("M" + f(320 - rx) + " 540 a" + f(rx) + " " + f(ry) + " 0 1 0 " + f(2 * rx) + " 0 a" + f(rx) + " " + f(ry) + " 0 1 0 " + f(-2 * rx) + " 0 Z", ker(t, { c: 0.2, mags: 0, nails: 0, draw: (u - 0.8) / 2.0 })) + '<ellipse cx="320" cy="540" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="none" stroke="#f3dcc0" stroke-width="12"/><ellipse cx="320" cy="540" rx="' + f(rx + 7) + '" ry="' + f(ry + 7) + '" fill="none" stroke="' + INK + '" stroke-width="4"/>';
  s += tag("كيراتين", 320, 180, nk(u, 3, "الكيراتين"), OLIVE, 46);
  return s + pbub(505, 860, b, circle(6, 8, 122, INK, false, 0) + circle(0, 0, 122, "#f8f2e4", false, 3.4) + clipD("M-120 0 a120 120 0 1 0 240 0 a120 120 0 1 0 -240 0 Z", rope([-170, -120, -70, -20, 30, 80, 130, 180].reduce(function (A, x) { return A.concat([[x, 12 * Math.sin(x / 50 + t * 2)], [x + 25, 12 * Math.sin((x + 25) / 50 + t * 2)]]); }, []), t, 62, 0).replace(/#d08a5f/g, "#d9b27a").replace(/#9a5a3a/g, "#8f6a3a")) + circle(0, 0, 122, "none", false, 5));
});
// 4..: القطاع المشترك
shot(4, camPush(320, 540, 1.0, 1.05), function (u, d, t) {
  var a = cue(4, "ماسكة"), k1 = nk(u, 4, "بنوعين"), s = paper() + ker(t, { c: 0.8, nails: (u - a) / 0.9, pp: (u - a - 0.5) / 0.9 });
  function leg(x, k, n, ic, col) { return pbub(x, 905, k, card(-125, -62, 250, 124) + circle(80, 0, 34, col, false, 3) + T(n, 80, 16, 44, "#fff", 900) + ic); }
  return s + leg(470, k1 - 0.2, "١", G(-90, 0, 1.15, nailS([0, 0], [82, 0], 1)), ORANGE) + leg(170, k1 - 1.1, "٢", magS(-68, 0, 1.6, 0, 1) + magS(-12, 0, 1.6, 180, 0), BLUE);
});
// 5: مسامير الكبريت
shot(5, camMove([320, 540, 1.06], [320, 520, 1.42]), function (u, d, t) {
  var a = cue(5, "قوية") - 0.2, n = (u - a) / 2.4, H = NL[1], s = paper() + ker(t, { c: 0.8, mags: 0, nails: n, gl: nk(u, 5, "المسامير", 0.5) > 0 ? 0.9 : 0.25 });
  var i = Math.floor(clamp(n) * NL.length), h = NL[Math.min(6, i)], p = kPt(h[0], h[1], 0.8, t), sw = n > 0 && n < 1 ? Math.abs(Math.sin(n * 7 * 3.14)) : 0.8;
  if (n > -0.1 && n < 1.08) s += G(p[0] - 34, p[1] + 8, 1.15, G(-34 * sw, 0, 1, R(-46, -30, 46, 60, "#6d747e", 3.4, 6) + shape("M-34 30 H-12 V170 H-34 Z", "#b98a4e", true, 3.2)), 14 * sw);
  return s + tag("كبريت", 320, 260, nk(u, 5, "الكبريت"), "#a87412", 38) + tag("زي المسامير", 320, 775, nk(u, 5, "المسامير"), ORANGE, 34);
});
// 6: نفس المسامير بشكلين
shot(6, camPush(320, 540, 1.0, 1.05), function (u, d, t) {
  var s = paper(), A = clipD("M-300 -60 H314 V1200 H-300 Z", '<g transform="translate(-58 0) scale(.66 .95)">' + ker(t, { c: 1, mags: 0, gl: 0.6 }) + "</g>"), B = clipD("M326 -60 H940 V1200 H326 Z", '<g transform="translate(270 0) scale(.66 .95)">' + ker(t, { c: 0, mags: 0, gl: 0.6 }) + "</g>");
  s += A + B + R(314, -60, 12, 1260, "#f8f2e4", 3);
  return s + tag("مجعّد", 158, 190, nk(u, 6, "مجعّد"), ORANGE, 44) + tag("مفرود", 482, 190, nk(u, 6, "مفرود"), OLIVE, 44) + tag("المسامير بتحدد الشكل", 320, 930, nk(u, 6, "شكل"), "#a87412", 36);
});
// 7: المغناطيسات
shot(7, camMove([320, 540, 1.3], [320, 540, 1.04]), function (u, d, t) {
  var s = paper() + ker(t, { c: 0.8, pp: (u - cue(7, "روابط")) / 1.4 });
  s += tag("روابط هيدروجينية", 320, 210, nk(u, 7, "الهيدروجينية"), BLUE, 38);
  return s + pbub(500, 830, nk(u, 7, "المغناطيس"), circle(6, 8, 122, INK, false, 0) + circle(0, 0, 122, "#f8f2e4", false, 3.6) + horse(0, -8 + 4 * Math.sin(t * 5), 1.05, 0)) + tag("ضعيفة", 170, 860, nk(u, 7, "ضعيفة"), ORANGE, 36);
});
// 8: واحد ضعيف، كتير قوي
var OI = MG.reduce(function (b, m, i) { return m[0] === 1 && Math.abs(m[1] - 0.52) < Math.abs(MG[b][1] - 0.52) + (MG[b][0] === 1 ? 0 : 9) ? i : b; }, 0), Z8 = lp(kPt(1, MG[OI][1], 0.8, 0), kPt(2, MG[OI][1] + 0.03, 0.8, 0), 0.5);
shot(8, function (u, d) { var k = ease((u - cue(8, "بس") + 0.1) / 0.8); return [lerp(Z8[0], 320, k), lerp(Z8[1], 540, k), lerp(1.9, 1.0, k)]; }, function (u, d, t) {
  var b = cue(8, "بس"), k = nk(u, 8, "عددها", 1.2), pull = u < b ? ease((u - 0.5) / 0.5) : 0, oi = OI, m = MG[oi], a = kPt(m[0], m[1], 0.8, t), e = kPt(m[0] + 1, m[1] + 0.038, 0.8, t), z = lp(a, e, 0.5), s = paper();
  if (u < b) { s += ker(t, { c: 0.8, only: oi, br: pull * 0.9 }); return s + ring(z[0], z[1], 62, t, ease(u / 0.4)) + tag("ضعيف", z[0], z[1] - 120, nk(u, 8, "ضعيفة"), ORANGE, 26); }
  s += ker(t, { c: 0.8, only: oi, rest: clamp(k * 1.1), nails: 9 });
  return s + tag("كتير جدًا", 320, 210, nk(u, 8, "كبير"), OLIVE, 44) + (k > 0.8 ? arrow(20, 560, 84, 560, OLIVE, 11, ease((u - cue(8, "فبتمسك")) / 0.4)) + arrow(620, 560, 556, 560, OLIVE, 11, ease((u - cue(8, "فبتمسك")) / 0.4)) : "") + tag("ماسكة الشكل", 320, 910, nk(u, 8, "فبتمسك"), OLIVE, 38);
});
// 9: المكواة على القطاع
function plates(y, g, t, h) { return [-1, 1].map(function (d) { var x = 320 + d * (222 + g); return R(d > 0 ? x : x - 210, y - 150, 210, 300, "#3a3f47", 3.6, 18) + R(d > 0 ? x : x - 26, y - 138, 26, 276, h ? "#ff8a4a" : "#c98f78", 3, 5) + (h ? '<ellipse cx="' + f(x) + '" cy="' + y + '" rx="110" ry="210" fill="url(#glowO)" opacity="' + f(h * (0.7 + 0.15 * Math.sin(t * 8))) + '"/>' : ""); }).join(""); }
shot(9, camPush(320, 540, 1.0, 1.05), function (u, d, t) {
  var a = cue(9, "تعدّي"), k = ease((u - a + 0.5) / 0.7), h = ease((u - a) / 1.6);
  return paper() + ker(t, { c: 0.8, heat: h, hy: 430 }) + plates(430, lerp(260, 0, k) + 10, t, 1) + thermI(320, 820, nk(u, 9, "حرارتها"), lerp(25, 200, ease((u - cue(9, "حرارتها")) / 1.7)), t);
});
// 10: المية تطلع والمغناطيسات تفك
shot(10, camPush(320, 540, 1.02, 1.08), function (u, d, t) {
  var a = cue(10, "بتطرد"), b = cue(10, "وبتفك"), s = paper() + ker(t, { c: 0.8, heat: 1, wat: 1, out: (u - a) / 1.6, br: ease((u - b) / 0.8) }) + steamI(320, 330, t, ease((u - a) / 0.5), 6, 500, "#8fb0c0") + steamI(320, 700, t + 0.6, ease((u - a) / 0.5), 6, 560, "#8fb0c0");
  return s + tag("المية بتطير", 320, 190, u > b ? 0 : nk(u, 10, "بتطرد"), BLUE, 42) + tag("الروابط بتفك!", 320, 190, nk(u, 10, "وبتفك"), ORANGE, 42);
});
// 11: شد وفرد
shot(11, camPush(320, 540, 1.0, 1.04), function (u, d, t) {
  var a = cue(11, "المكواة"), k = ease((u - a) / 1.5), y = lerp(200, 830, k), s = paper() + ker(t, { c: lerp(0.8, 0, k), heat: 1, hy: y, br: 1 }) + plates(y, 8, t, 1);
  return s + arrow(320, 860, 320, 1000, ORANGE, 16, u > a ? 0.5 + 0.5 * Math.abs(Math.sin(t * 3)) : 0) + tag("شد + حرارة", 320, 190, nk(u, 11, "بتشد"), ORANGE, 42);
});
// 12: بتبرد وتمسك على المفرود
shot(12, camPush(320, 540, 1.08, 1.0), function (u, d, t) {
  var a = cue(12, "تبرد"), b = cue(12, "تمسك"), h = 1 - ease((u - 0.4) / 1.2), k = ease((u - cue(12, "المغناطيسات")) / 1.0), s = paper() + ker(t, { c: 0, heat: h, br: 1 - k, nw: 1 });
  if (u < b + 0.6) s += [[110, 330], [535, 470], [120, 700]].map(function (p, i) { return op(ease((u - a + 0.2) / 0.4) * (1 - ease((u - b) / 0.5)), G(p[0], p[1] + 14 * Math.sin(t * 2 + i), 1.1, snow(0, 0, 40, 0), t * 30)); }).join("");
  return s + tag("بتبرد", 320, 190, u > b ? 0 : nk(u, 12, "تبرد"), BLUE, 44) + tag("مسكت على المفرود", 320, 190, nk(u, 12, "بس"), OLIVE, 40) + check(320, 880, nk(u, 12, "المفرود"));
});
// 13: ختم مؤقت
shot(13, camPush(320, 540, 1.0, 1.05), function (u, d, t) {
  var k = (u - cue(13, "مؤقت") + 0.25) / 0.25, z = lerp(2.2, 1, ease(k)), s = paper() + girlI(320, 460, 1.05, t, { cL: 0, cR: 0, gx: 0.4 * Math.sin(t * 1.4) }) + sparkle(320, 420, t, ease(u / 0.5) * (k > 0 ? 0 : 1), 7, 290);
  if (k > 0) s += op(k * 2, G(320, 850, z, R(-190, -70, 380, 140, "#f8f2e4", 0, 16, ' opacity=".94"') + '<rect x="-190" y="-70" width="380" height="140" rx="16" fill="none" stroke="' + ORANGE + '" stroke-width="10"/><rect x="-174" y="-54" width="348" height="108" rx="10" fill="none" stroke="' + ORANGE + '" stroke-width="3"/>' + T("مؤقت", 0, 30, 88, ORANGE, 900), -8));
  return s;
});
// 14: المسامير فاكرة الشكل الأصلي
shot(14, camMove([320, 540, 1.0], [320, 540, 1.12]), function (u, d, t) {
  var g = ease((u - cue(14, "وفاكرة")) / 0.6), s = paper() + ker(t, { c: 0.05 * Math.sin(t * 5) * g + 0.03, nw: 1, gl: 1, ghost: g * 0.95 });
  return s + tag("المسامير لسه مكانها", 320, 190, g > 0.3 ? 0 : nk(u, 14, "مسامير"), "#a87412", 38) + tag("فاكرة الشكل الأصلي", 320, 190, nk(u, 14, "الشكل"), ORANGE, 38);
});
// 15: المية جاية
shot(15, camMove([320, 500, 1.0], [320, 560, 1.06]), function (u, d, t) {
  var k = ease((u - 0.2) / 0.9), s = paper() + ker(t, { c: 0, nw: 1 });
  s += cloudBig(320, 170, 1.5, t); for (var i = 0; i < 12; i++) { var p = (t * 0.9 + hash(i)) % 1; s += op(k * Math.min(1, (1 - p) * 4), dropS(50 + hash(i + 3) * 540, 270 + p * 560, 0.9 + 0.5 * hash(i + 6), WTR)); }
  return s + tag("المية", 320, 170, nk(u, 15, "المية"), BLUE, 58);
});
// 16: القشور بتشرب من الهوا، وزي الإسفنجة
shot(16, camPush(320, 540, 1.0, 1.05), function (u, d, t) {
  var l = ease((u - 0.3) / 1.0), s = paper() + shaft(320, 540, 1.05, t, { col: "#a8704a", lift: 0.6 * l, rot: 0, swell: 0.6 * ease((u - 1.2) / 2) });
  for (var i = 0; i < 26; i++) { var p = (t * 0.5 + hash(i)) % 1, sd = i % 2 ? 1 : -1, y = 130 + hash(i + 9) * 820; s += op(l * Math.min(1, (1 - p) * 4, p * 6), dropS(lerp(320 + sd * 380, 320 + sd * 150, p), y + 12 * Math.sin(t * 2 + i), 0.75, WTR)); }
  s += pbub(478, 850, nk(u, 16, "زي") - 0.1, circle(6, 8, 128, INK, false, 0) + circle(0, 0, 128, "#f8f2e4", false, 3.6) + sponge(0, 18, 1.0 + 0.05 * Math.sin(t * 5), t, ease((u - cue(16, "الإسفنجة")) / 0.8)) + [0, 1, 2].map(function (i) { var p = (t * 0.9 + i / 3) % 1; return op(1 - p, dropS(-40 + i * 40, -100 + p * 70, 0.7, WTR)); }).join(""));
  return s + tag("رطوبة الهوا", 320, 180, nk(u, 16, "الرطوبة"), BLUE, 44);
});
// 17: المية بين الخيوط
shot(17, camMove([320, 540, 1.0], [320, 540, 1.16]), function (u, d, t) {
  var b = cue(17, "وتفك"), s = paper() + ker(t, { c: 0.02, nw: 1, wat: (u + 0.1) / 1.4, br: ease((u - b) / 0.9), lift: ease(u / 0.6) });
  return s + tag("المية دخلت", 320, 215, u > b ? 0 : nk(u, 17, "بين"), BLUE, 40) + tag("المغناطيسات فكت", 320, 215, nk(u, 17, "المغناطيسات"), ORANGE, 38);
});
// 18: المسامير ترجّع التجعيدة
shot(18, camPush(320, 540, 1.0, 1.04), function (u, d, t) {
  var a = cue(18, "تشد"), e = cue(18, "لتجعيدتها"), k = ease((u - a) / 1.3); if (u < e) { var s = paper() + ker(t, { c: k * (1 + 0.12 * Math.sin((u - a) * 9) * (1 - k)), nw: 1 - k, wat: 1, br: 1, gl: 1 });
    return s + (u > a ? arrow(70, 300, 180, 300, ORANGE, 13, k) + arrow(570, 640, 460, 640, ORANGE, 13, k) : "") + tag("المسامير بتشد", 320, 190, nk(u, 18, "تشد"), "#a87412", 42); }
  var q = ease((u - e) / 0.7); return paper() + lockI(t, { yi: lerp(1100, -200, q) }) + scalp(300, 10, 1) + tag("رجعت لطبيعتها", 440, 930, nk(u, 18, "الطبيعية"), OLIVE, 36) + sparkle(300, 540, t, q, 6, 250);
});
// 19: يوم رطب
shot(19, camPush(320, 540, 1.0, 1.04), function (u, d, t) {
  var k = ease((u - cue(19, "ينفش") + 0.1) / 0.9), b = nk(u, 19, "نقطة"), s = paper() + '<rect x="-600" y="-600" width="1840" height="2000" fill="#cfdfe4" opacity=".6"/>', i;
  s += [[40, 420, 150, 700], [170, 520, 120, 600], [400, 460, 130, 660], [530, 380, 160, 740]].map(function (r, i) { var w = ""; for (var a = 0; a < 3; a++) for (var c = 0; c < 6; c++) w += R(r[0] + 18 + a * r[2] / 3.4, r[1] + 26 + c * 62, 22, 32, "#e9eef0", 1.6); return op(0.5, R(r[0] - 30, r[1], r[2], r[3], "#a9bcc4", 2.6) + w); }).join("");
  s += girlI(320, 510, 0.92, t, { cL: 0.35 + 0.65 * k, cR: 0.35 + 0.65 * k, fz: k, mouth: k > 0.4 ? "sad" : "smile", brow: k, gy: -0.7 * k, gx: 0.3 * Math.sin(t * 2) });
  for (i = 0; i < 5; i++) { var x = wrap(i * 190 + t * 34, -260, 900), y = 300 + i * 160; s += op(0.62, P_("M" + f(x - 170) + " " + y + " q60 -26 120 0 t120 0 t120 0", "#f4f8f9", 26)); }
  for (i = 0; i < 18; i++) s += op(0.75, circle(wrap(hash(i) * 640 + 14 * Math.sin(t + i), 0, 640), wrap(hash(i + 5) * 1000 - t * 16, 40, 1020), 6 + 4 * hash(i + 2), WTRL, false, 1.8));
  return s + tag("رطوبة عالية", 170, 190, u > cue(19, "من") ? 0 : nk(u, 19, "رطب"), BLUE, 34) + pbub(520, 210, b, circle(6, 8, 84, INK, false, 0) + circle(0, 0, 84, "#f8f2e4", false, 3.4) + dropS(0, 4, 1.6, WTR) + xMark(0, 0, 0.75, (b - 1) * 1));
});
// 20: تكرار الحرارة
shot(20, camPush(320, 540, 1.0, 1.08), function (u, d, t) {
  var a = cue(20, "الحرارة"), r = cue(20, "مع"), b = cue(20, "بتكسّر"), y = u < r ? 300 : lerp(250, 830, (Math.sin((u - r) * 5 - 1.5) + 1) / 2), k = ease((u - b + 0.2) / 1.0), s = paper() + ker(t, { c: 0.3, heat: ease((u - a) / 0.6), crack: k, br: 0.6 * k }) + (u > a - 0.3 ? plates(y, lerp(200, 8, ease((u - a + 0.3) / 0.4)), t, 1) : "");
  return s + (u < a + 0.4 ? pbub(320, 520, (u - 0.1) / 0.3, warnSign(0, 0, 4.2, t)) : "") + tag("كل يوم × كل يوم", 320, 190, u > b ? 0 : nk(u, 20, "التكرار"), ORANGE, 40) + tag("الكيراتين بيتكسّر!", 320, 190, nk(u, 20, "الكيراتين"), ORANGE, 40);
});
// 21: تجعيدة مرخية وأطراف مقصفة
shot(21, function (u, d) { var k = ease((u - cue(21, "والشعرة")) / 0.9); return [lerp(320, 300, k), lerp(540, 790, k), lerp(1, 1.5, k)]; }, function (u, d, t) {
  var b = cue(21, "والشعرة"), k = ease((u - 0.8) / 1.2), dr = ease((u - b) / 0.8), s = paper() + lockI(t, { limp: k, cut: dr, dry: dr, y1: 900, w: 92 }) + scalp(300, 10, 1);
  return s + tag("مرتخية", 505, 560, u > b ? 0 : nk(u, 21, "ترجعش"), ORANGE, 40) + tag("ناشفة", 440, 700, nk(u, 21, "ناشفة"), "#a87412", 28) + tag("بتتقصف", 170, 700, nk(u, 21, "وتتقصف"), ORANGE, 28);
});
// 22: شعر مبلول والمية بتغلي
function boil(t, k, br) {
  var g = "", o = 70 * br, i, D = "M-150 -700 H150 V-20 L104 14 L60 -26 L14 18 L-40 -22 L-96 16 L-150 -14 Z", D2 = "M-150 700 H150 V-20 L104 14 L60 -26 L14 18 L-40 -22 L-96 16 L-150 -14 Z", bb = "", jg = P_("M-150 -14 L-96 16 L-40 -22 L14 18 L60 -26 L104 14 L150 -20", INK, 5);
  for (i = 0; i < 17; i++) { var p = (t * 0.25 + hash(i)) % 1, r = (12 + 34 * hash(i + 3)) * k * (0.6 + 0.4 * Math.sin(t * 5 + i)), x = (hash(i + 8) - 0.5) * 220, y = -380 + hash(i + 12) * 760; bb += circle(x + 4 * Math.sin(t * 13 + i), y, Math.max(1, r), "#e6f5fb", false, 3) + E(x - r * 0.35, y - r * 0.35, r * 0.24, r * 0.16, "#fff", 0); }
  var inr = R(-150, -700, 300, 1400, CUT, 3.6) + R(-116, -700, 232, 1400, mix("#cfe3e6", "#f6b48a", k * 0.7), 3) + bb;
  function sc(d) { var r = ""; for (var j = -6; j < 7; j++) r += shape("M" + d * 146 + " " + (j * 76) + " l" + d * 26 + " 10 l" + d * 6 + " 66 l" + -d * 32 + " 0 Z", mix(CUT, "#a8704a", hash(j + 20)), true, 3); return r; }
  inr = sc(1) + sc(-1) + inr;
  return br > 0 ? G(0, -o, 1, clipD("M-300 -900 H300 V-20 L104 14 L60 -26 L14 18 L-40 -22 L-96 16 L-300 -14 Z", inr) + jg, 5 * br) + G(0, o, 1, clipD("M-300 900 H300 V-20 L104 14 L60 -26 L14 18 L-40 -22 L-96 16 L-300 -14 Z", inr) + jg, -4 * br) : inr;
}
shot(22, camPush(320, 540, 1.0, 1.05), function (u, d, t) {
  var b = cue(22, "المية") - 0.1, c = cue(22, "تكسر"), s = paper();
  if (u < b) { var y = 470; return s + ironB(240, y, 0.8, 0.2, 0, 1) + lockI(t, { wet: 1, c: 0.7, x: 240 }) + scalp(240, 10, 1) + ironF(240, y, 0.8, 0.2, 0, 1, t) + steamI(240, y - 40, t, ease((u - 0.8) / 0.5), 7, 330) + xMark(240, 730, 1.5, nk(u, 22, "مبلول")) + tag("مبلول", 480, 880, nk(u, 22, "مبلول"), BLUE, 40); }
  var k = ease((u - cue(22, "بتغلي") + 0.3) / 1.6), br = ease((u - c - 0.1) / 0.4);
  s += G(320, 540, 1, boil(t, 0.12 + 0.88 * k, br)) + '<ellipse cx="320" cy="540" rx="420" ry="520" fill="url(#glowO)" opacity="' + f(0.35 * k) + '"/>' + steamI(320, 300, t, k, 6, 560);
  if (br > 0) s += [[110, 480], [545, 560], [120, 640]].map(function (p, i) { return zap(p[0], p[1], 1.1, br, t + i, i * 40); }).join("");
  return s + tag("المية بتغلي", 320, 180, u > cue(22, "فقاعات") ? 0 : nk(u, 22, "بتغلي"), ORANGE, 44) + tag("فقاعات", 320, 180, u > c ? 0 : nk(u, 22, "فقاعات"), BLUE, 48) + tag("الشعرة بتتكسر!", 320, 180, nk(u, 22, "الشعرة"), ORANGE, 44);
});
// 23: تلات خطوات
function dial(x, y, s, v, t) { var a = lerp(-120, 120, v), g = circle(8, 12, 150, INK, false, 0) + circle(0, 0, 150, "#f8f2e4", false, 4); for (var i = 0; i <= 10; i++) { var b = (lerp(-120, 120, i / 10) - 90) / 57.3; g += line(Math.cos(b) * 122, Math.sin(b) * 122, Math.cos(b) * 140, Math.sin(b) * 140, i > 6 ? ORANGE : OLIVE, 10); } return G(x, y, s, g + circle(0, 0, 92, "#3a3f47", false, 4) + G(0, 0, 1, R(-9, -84, 18, 52, lerp(0, 1, v) > 0.5 ? ORANGE : "#a9c27a", 2.6, 6), a) + T("أقل", -84, 196, 34, OLIVE, 900) + T("أعلى", 84, 196, 34, ORANGE, 900)); }
shot(23, camPush(320, 540, 1.0, 1.05), function (u, d, t) {
  var b = cue(23, "وحطي") - 0.1, c = cue(23, "وخلي") - 0.1, s = paper();
  function step(n, k) { return pbub(560, 180, k, circle(5, 6, 50, INK, false, 0) + circle(0, 0, 50, ORANGE, false, 3.4) + T(n, 0, 22, 62, "#fff", 900)); }
  if (u < b) { var w = 1 - ease((u - 0.3) / 1.0), sq = Math.sin(t * 6); return s + lockI(t, { wet: w, c: 0.9 }) + scalp(300, 10, 1) + G(300 + 5 * sq, 560 + 30 * sq, 1.35, towelS(0, 0, 1, 0)) + step("١", u / 0.3) + tag("نشّفيه كويس", 320, 920, nk(u, 23, "كويس"), BLUE, 44); }
  if (u < c) return s + lockI(t, { x: 215, c: 0.9 }) + scalp(215, 10, 1) + sprayI(500, 640, 1.25, t, ease((u - b - 0.2) / 0.3)) + step("٢", (u - b) / 0.3) + tag("واقي حرارة", 215, 930, nk(u, 23, "واقي"), OLIVE, 44);
  var v = lerp(0.95, 0.22, ease((u - cue(23, "على") + 0.1) / 0.9));
  s += girlI(320, 830, 0.98, t, { cL: 0, cR: 0, gy: -0.7 }) + dial(320, 290, 0.92, v, t) + step("٣", (u - c) / 0.3);
  return s + check(110, 300, nk(u, 23, "تنفع"));
});
