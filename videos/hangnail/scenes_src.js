// ══ المشاهد (نفس ترتيب script.txt) ══
var MX_ = 320, MY_ = 470;   // الراجل
function faceS(t, mood, o) { return wallN(null, t) + manK(MX_, MY_, 1.32, t, Object.assign({ mood: mood }, o || {})); }
function bathS(t) { return R(-300, 250, 330, 14, "#a9835a", 3, 4) + R(-70, 150, 50, 100, "#8fb0a4", 3, 10) + R(-8, 176, 36, 74, "#e6b85a", 3, 8) + R(600, 300, 330, 14, "#a9835a", 3, 4) + R(612, 214, 44, 86, "#c98a7a", 3, 10); }
// 0: بيشد الجلدة ويتوجع
shot(0, function (u, d) { var k = ease((u - 1.7) / 1.4); return [lerp(320, 330, k), lerp(560, 580, k), lerp(0.98, 1.06, k)]; }, function (u, d, t) {
  var pl = cue(0, "إنت") - 0.35, k = ease((u - pl) / 0.3), w = u > pl, o = { tear: 0.34 * k, ang: -52 - 10 * k, wound: 0.4 * k, glow: k * 0.8 }, jx = w ? Math.sin(t * 40) * 3 * clamp(1 - (u - pl) / 1.2) : 0, tp = tipA(250, 850, 1.12, o);
  var S = faceS(t, w ? "ow" : "calm", { look: [6, 13] }), pull = w ? 0 : Math.sin(t * 9) * 3, a = ease((u + 0.1) / 0.6);
  S += fingA(250 + jx, 850, 1.12, t, o) + ouch(tp[0] - 60, tp[1] + 96, 120, t, k);
  return S + pinch(tp[0] + 6 + pull + (1 - a) * 260 + 60 * k, tp[1] + 6 - pull - (1 - a) * 160 - 60 * k, 0.86, -24, w ? 9 * k : 0);
});
// 1: اتسلخت لورا وخط أحمر
shot(1, function (u, d) { var k = ease((u - cue(1, "وفجأة") + 0.2) / 1.2); return [lerp(330, 330, k), lerp(610, 560, k), lerp(1.0, 1.1, k)]; }, function (u, d, t) {
  var c = cue(1, "وفجأة"), k = ease((u - c) / 1.1), r = clamp(nk(u, 1, "خط", 0.6)), o = { tear: 0.1 + 0.9 * k, ang: -50 + 12 * k, glow: 0.9 * r }, x = 230, y = 620, s = 1.35, tp = tipA(x, y, s, o), rt = rootA(o);
  var S = wallN("#dfe6da", t) + bathS(t) + fingA(x, y, s, t, o) + (k > 0.05 ? ouch(x + rt[0] * s, y + rt[1] * s, 130, t, k * 0.9) : "") + pinch(tp[0], tp[1], 0.95, -30 + 6 * k, 0);
  if (r > 0) for (var i = 0; i < 3; i++) S += op(r * (0.5 + 0.5 * Math.sin(t * 6 + i)), P_("M" + (x - 30 + i * 56) + " " + (y - 170) + " q13 -17 0 -34 t0 -34", "#e0563c", 8));
  return S + tag("بيحرق!", 180, 330, nk(u, 1, "بيحرق."), RED_, 48);
});
// 2: أصغر من حبة الرز
shot(2, camMove([320, 560, 1.0], [320, 560, 1.1]), function (u, d, t) {
  var S = plainN("#ead9b6"), k = clamp(nk(u, 2, "الوجع", 0.5)), i, x = 230, y = 850;
  S += pbub(180, 380, nk(u, 2, "أصغر") + 0.6, card(-118, -120, 236, 240) + G(-10, -10, 1.1, strip(120, 26, 8, 0.7), -18).replace("translate(-10.0 -10.0)", "translate(-66 6)") + T("الجلدة", 0, 98, 34, RED_, 900)) + (function () { return pbub(456, 380, nk(u, 2, "حبة"), card(-118, -120, 236, 240) + G(0, -10, 1, shape("M-108 4 C-90 -40 60 -48 104 -14 C116 4 96 30 40 38 C-40 46 -98 36 -108 4 Z", "#fffdf4", true, 3.4) + P_("M-70 -8 C-20 -24 40 -24 80 -8", "#e0d8c0", 5), -8) + T("حبة رز", 0, 98, 34, INK, 900)); })();
  S += T("<", 318, 402, 84, ORANGE, 900);
  S += fingA(x, y, 1.0, t, { tear: 0.5, red: 0.4, glow: 0.4 + 0.5 * k }) + ouch(x + 26, y - 90, 130 + 14 * Math.sin(t * 9), t, k);
  return S + qMark(520, 690, nk(u, 2, "كله؟"), t, 1.1);
});
// 3: ندخل جوه الصباع
shot(3, function (u, d) { var k = ease(u / (d * 0.62)), q = clamp((u / d - 0.55) / 0.3); return u / d < 0.7 ? [lerp(320, 300, k), lerp(560, 760, k), lerp(0.98, 3.0, k)] : [330, 640, lerp(1.35, 1.05, ease((u / d - 0.7) / 0.3))]; }, function (u, d, t) {
  var p = u / d, x = clamp((p - 0.48) / 0.22);
  if (p >= 0.7) return skinH(t, { dep: 0.32, root: 330 });
  return faceS(t, "worry", { look: [0, 14] }) + fingA(250, 850, 1.12, t, { tear: 0.36, wound: 0.4 }) + op(x, '<g transform="translate(' + f(300 - 330 / 2.2) + ' ' + f(760 - 640 / 2.2) + ') scale(.4545)">' + skinH(t, { dep: 0.32, root: 330 }) + '</g>');
});
// 4: مش من الضفر، شريط ناشف
shot(4, camMove([330, 600, 1.0], [330, 580, 1.08]), function (u, d, t) {
  var S = plainN("#dbe5dc"), x = 200, y = 640, s = 1.4, a = clamp(nk(u, 4, "شريط")), pk = ease((u - cue(4, "اتشقق") + 0.2) / 0.5), o = { len: lerp(40, 92, ease(u / 0.5)) + 14 * pk, ang: -22 - 28 * Math.max(ease(u / 0.5) * 0.6, pk), crack: pk }, r = rootA(o), nx = nk(u, 4, "ضفرك،");
  S += fingA(x, y, s, t, o);
  S += pbub(x + 125 * s, y, nx, circle(0, 0, 54, "#fff", false, 4) + P_("M-22 -22 L22 22 M22 -22 L-22 22", INK, 19) + P_("M-22 -22 L22 22 M22 -22 L-22 22", RED_, 12)) + tag("مش ضفر", x + 125 * s, y + 230, nx, RED_, 40);
  return S + mark(x + (r[0] + 34) * s, y + (r[1] - 38) * s, 82, 190, 330, "جلد ناشف", ORANGE, nk(u, 4, "جلد"), 42);
});
// 5: البرد والغسيل
shot(5, camMove([320, 570, 1.02], [320, 570, 1.08]), function (u, d, t) {
  var w = clamp((u - cue(5, "كتر") + 0.2) / 0.4), cr = ease(u / 1.4), S = plainN(mix("#cfe0ea", "#d6e4e0", w)), i, x = 210, y = 780, s = 1.25;
  S += op(1 - w, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map(function (i) { var yy = wrap(hash(i) * 900 + t * 110 * (0.6 + hash(i + 3)), 150, 1100), xx = 40 + 560 * hash(i + 7) + 20 * Math.sin(t + i), q = ""; for (var j = 0; j < 3; j++) q += P_("M-24 0 H24 M12 -9 L22 0 L12 9 M-12 -9 L-22 0 L-12 9", "#6f9dbf", 4.4).replace("<path", '<path transform="rotate(' + j * 60 + ')"'); return G(xx, yy, 0.8 + 0.6 * hash(i + 9), q, t * 30 + i * 20); }).join(""));
  if (w > 0) { S += op(w, shape("M430 150 H700 V230 H470 C450 230 446 246 446 262 L446 300 H368 L368 240 C368 180 390 150 430 150 Z", "#b9c3ca", true, 3.6) + '<path d="M380 300 H434 L' + f(438 + 4 * Math.sin(t * 9)) + ' 700 H376 Z" fill="#a9d6ea" opacity=".85"/>' + P_("M394 310 V690 M418 330 V680", "#e8f6fb", 6)); }
  S += fingA(x, y, s, t, { crack: cr, len: 60 + 40 * cr, ang: -28 - 20 * cr });
  if (w > 0) for (i = 0; i < 24; i++) { var a = i * 0.7; S += op(w, foam(170 + (i * 61) % 330, 640 + 40 * Math.sin(i * 1.7) + (i % 3) * 70 + 6 * Math.sin(t * 3 + i), 18 + 24 * hash(i + 2))); }
  return S + tag("إيدك بتنشف", 320, 340, nk(u, 5, "تنشف،") * (w < 0.5 ? 1 : 0), BLUE, 44) + tag("الصابون بيشيل دهون الجلد", 320, 1000, nk(u, 5, "والصابون."), BLUE, 32);
});
// 6: الطرف ميت
shot(6, camMove([370, 520, 1.12], [350, 560, 1.0]), function (u, d, t) {
  var o = { root: 372, dep: 0.12, ang: -40, bend: 0, len: 190 }, c = cue(6, "قصّيته"), k = ease((u - c + 0.05) / 0.2), tp = tipH(o, 0.74), en = ease((u - c + 0.9) / 0.6), fl = clamp((u - c - 0.1) / 0.8);
  o.cut = u > c + 0.05 ? 0.28 : 0; var S = skinH(t, o);
  if (o.cut) S += op(1 - fl, G(tp[0] + 30 + 60 * fl, tp[1] - 26 + 90 * fl * fl, 1, strip(54, 22, 0, 0), -40 + 200 * fl));
  S += mark(tp[0], tp[1], 66, 250, 270, "جلد ميت", "#7b6a4c", nk(u, 6, "ميت،") * (u < c - 0.5 ? 1 : 0), 44);
  if (en > 0) S += clipN(tp[0] - 8 + (1 - en) * 340, tp[1] + 4 - (1 - en) * 200, 0.9, -128 + 60, k * (u < c + 0.5 ? 1 : 0.2));
  return S + tag("من غير وجع", 215, 380, nk(u, 6, "هتحس"), OLIVE, 44);
});
// 7: الجذر لسه ماسك
shot(7, camMove([340, 540, 1.0], [360, 600, 1.35]), function (u, d, t) {
  var g = clamp(nk(u, 7, "التاني،", 0.5)), v = clamp(nk(u, 7, "حي.", 0.5)), o = { root: 372, dep: 0.14, ang: -40, glow: 0.25 * v, all: 1 };
  o.top = glowC(376, 556, 100 + 12 * Math.sin(t * 6), "gR", g * 0.7);
  return skinH(t, o) + mark(378, 554, 62, 262, 420, "لسه ماسك", RED_, g ? nk(u, 7, "لسه") : 0, 38) + tag("جلد حي", 230, 830, nk(u, 7, "جلد"), OLIVE, 40);
});
// 8: متوقع يتقطع عند الميت
shot(8, camMove([350, 540, 1.0], [360, 520, 1.08]), function (u, d, t) {
  var p = ease((u - 0.1) / 0.6), str = 26 * p + 5 * Math.sin(t * 16) * p, o = { root: 372, dep: 0.14, ang: -46 - 10 * p, len: 176 + str, bend: 0 }, tp = tipH(o), m = tipH(o, 0.45), k = clamp(nk(u, 8, "متوقع", 0.4)), a = o.ang * Math.PI / 180;
  var S = skinH(t, o) + pinch(tp[0] - 6 + (1 - p) * 200, tp[1] + 4 - (1 - p) * 160, 0.8, -34, 0);
  if (k > 0) S += op(k, P_("M" + f(m[0] + Math.sin(a) * 70) + " " + f(m[1] - Math.cos(a) * 70) + " L" + f(m[0] - Math.sin(a) * 70) + " " + f(m[1] + Math.cos(a) * 70), INK, 11) + P_("M" + f(m[0] + Math.sin(a) * 70) + " " + f(m[1] - Math.cos(a) * 70) + " L" + f(m[0] - Math.sin(a) * 70) + " " + f(m[1] + Math.cos(a) * 70), ORANGE, 6, ' stroke-dasharray="14 11"')) + scis(m[0] - 128 - 6 * Math.sin(t * 6), m[1] - 34, 0.6, 196, 0.5 + 0.5 * Math.sin(t * 8));
  return S + tag("هيتقطع هنا؟", 230, 290, nk(u, 8, "يتقطع"), ORANGE, 42);
});
// 9: بيتسلخ لورا
shot(9, function (u, d) { var k = ease(u / d); return [lerp(370, 300, k), lerp(520, 560, k), lerp(1.12, 1.0, k)]; }, function (u, d, t) {
  var k = ease((u - cue(9, "بيتسلخ") + 0.15) / 2.2), o = { root: lerp(372, 150, k), dep: 0.14 + 0.24 * k, ang: -46 - 4 * k, bend: 0, glow: 0.3 * k }, tp = tipH(o), j = Math.sin(t * 26) * 3 * (k > 0 && k < 1 ? 1 : 0);
  o.root += j; var S = skinH(t, o) + pinch(tp[0] - 4, tp[1] + 4 + j, 0.8, -34, 0);
  if (k > 0) S += op(clamp(k * 4), arrow(330, 700, lerp(320, 150, k), 700, "#fff4d0", 22, 1) + arrow(330, 700, lerp(320, 150, k), 700, RED_, 12, 1));
  return S + tag("جلد سليم!", 150, 380, nk(u, 9, "السليم."), RED_, 44);
});
// 10: ورق الحائط
shot(10, camMove([300, 600, 1.06], [330, 560, 0.98]), function (u, d, t) {
  var k = ease((u - 0.2) / (d * 0.8)), S = defsN() + bgCol("#7fa39a"), i, j, y1 = 900, y0 = lerp(820, 270, k), xL = 200, xR = 330;
  for (i = -8; i < 16; i++) { S += R(i * 88 - 6, -900, 12, 2900, "#93b5ac", 0); for (j = -2; j < 12; j++) S += G(i * 88 + 44, j * 110 + (i % 2 ? 55 : 0), 1, shape("M0 26 C-24 8 -22 -22 0 -30 C22 -22 24 8 0 26 Z", "#e9d9a8", false, 2.2) + P_("M0 26 V-14 M0 26 q-20 4 -26 -8 M0 26 q20 4 26 -8", "#4f7d72", 4)); }
  S += R(-900, 930, 2440, 60, "#f2ead6", 3.4) + R(-900, 990, 2440, 500, "#b98a5a", 3.4);
  var ed = "M" + xL + " " + y1; for (i = 1; i <= 12; i++) ed += " L" + f(xL + 9 * Math.sin(i * 2.3)) + " " + f(lerp(y1, y0, i / 12)); ed += " L" + xR + " " + f(y0 + 8); for (i = 11; i >= 0; i--) ed += " L" + f(xR + 9 * Math.sin(i * 1.9 + 1)) + " " + f(lerp(y1, y0, i / 12)); ed += " Z";
  S += shape(ed, "#d9cbb0", true, 3.4) + clipD(ed, [0, 1, 2, 3, 4, 5, 6].map(function (i) { return E(230 + (i % 2) * 70, 320 + i * 86, 26, 12, "#c4b393", 0); }).join(""));
  var hx = lerp(330, 540, k), hy = lerp(860, 700, k) + 5 * Math.sin(t * 7), cv = "M" + xL + " " + f(y0) + " C" + (xL + 30) + " " + f(y0 - 70) + " " + f(hx - 60) + " " + f(y0 - 60) + " " + f(hx - 30) + " " + f(lerp(y0, hy, 0.5)) + " L" + f(hx - 24) + " " + f(hy) + " L" + f(hx + 74) + " " + f(hy - 20) + " C" + f(hx + 100) + " " + f(y0 - 40) + " " + f(xR + 60) + " " + f(y0 - 130) + " " + xR + " " + f(y0 + 8) + " Z";
  S += shape(cv, "#efe6cd", true, 3.6) + P_("M" + f(xL + 60) + " " + f(y0 - 18) + " C" + f(xL + 110) + " " + f(y0 - 70) + " " + f(hx) + " " + f(y0 - 60) + " " + f(hx + 26) + " " + f(hy - 40), "#cdbf9f", 4);
  return S + pinch(hx + 20, hy, 0.85, 24, 0) + tag("شريط طويل", 320, 966, nk(u, 10, "طويل"), ORANGE, 44);
});
// 11: بيطول وبينزل أعمق
shot(11, function (u, d) { var k = ease(u / d); return [lerp(300, 270, k), lerp(560, 610, k), lerp(1.0, 1.14, k)]; }, function (u, d, t) {
  var a = 0.5 + 0.5 * Math.sin(u * 5), k = clamp(u / (d * 0.8)), st = Math.floor(k * 4) / 4 + ease((k * 4 % 1) * 1.6) / 4; if (k >= 1) st = 1;
  var o = { root: lerp(210, 130, st), dep: 0.36 + 0.3 * st, ang: -50, bend: 0, glow: 0.3 + 0.3 * st }, tp = tipH(o), dd = lerp(16, 124, o.dep), S = skinH(t, o) + pinch(tp[0] - 4, tp[1] + 4 - 8 * a, 0.8, -34, 0);
  var gx = 46, n = clamp((u - 0.4) / 0.3); S += op(n, R(gx - 22, SYH, 44, 150, "#f8f2e4", 3.4, 10) + R(gx - 22, SYH, 44, dd * 1.1, RED_, 0, 8) + P_("M" + (gx - 22) + " " + (SYH + 38) + " h16 M" + (gx - 22) + " " + (SYH + 76) + " h16 M" + (gx - 22) + " " + (SYH + 114) + " h16", INK, 4));
  return S + tag("أعمق", 150, 440, nk(u, 11, "وبينزل"), RED_, 48);
});
// 12: الدم والأعصاب
shot(12, function (u, d) { var k = ease((u - 0.8) / 1.6); return [lerp(270, 260, k), lerp(610, 640, k), lerp(1.1, 1.42, k)]; }, function (u, d, t) {
  var k = ease((u - 0.1) / 1.5), b = clamp(nk(u, 12, "ويوصل", 0.5)), n = clamp(nk(u, 12, "الدم", 0.4)), o = { root: 130, dep: 0.66 + 0.34 * k, ang: -52, glow: 0.4 + 0.6 * n, blood: b, red: 0.6 * n, pulse: n, bend: 0 };
  return skinH(t, o) + tag("الدم", 350, 484, nk(u, 12, "الدم"), RED_, 32) + tag("الأعصاب", 250, 822, nk(u, 12, "والأعصاب."), "#a8741a", 32);
});
// 13: بس استنى: دراع وصباع
shot(13, camMove([320, 560, 1.0], [320, 570, 1.04]), function (u, d, t) {
  var S = plainN("#e6dcc0"), a = nk(u, 13, "دراعك"), b = nk(u, 13, "وميوجعكش"), z = nk(u, 13, "استنى،") * (u < cue(13, "دراعك") - 0.15 ? 1 : 0);
  if (z > 0) S += G(320, 600, 1.1, circle(0, 0, 150, "#f8f2e4", false, 5) + R(-62, -72, 42, 144, ORANGE, 4, 10) + R(20, -72, 42, 144, ORANGE, 4, 10)) + tag("استنى!", 320, 340, z, ORANGE, 58);
  var ARM = "M-262 -62 C-140 -84 0 -92 262 -86 L262 96 C40 92 -120 70 -262 62 Z", bg = function (c) { return card(-262, -150, 524, 300, c); };
  S += pbub(320, 400, a, bg("#e9efdc") + clipD("M-262 -150 H262 V150 H-262 Z", G(0, 0, 1, shape(ARM, "url(#fgA)", false, 3.6) + P_("M-250 -30 C-160 -36 -120 -30 -60 -34", SK3, 4)) + shape("M-120 14 C-40 -14 70 -20 170 2 C70 14 -40 26 -120 14 Z", RAW, false, 3) + P_("M-90 10 C-20 -4 70 -8 140 1", "#f28a78", 4)) + R(-262, 96, 524, 54, "#f8f2e4", 2.6, 12) + T("جرح كبير", 0, 134, 32, INK, 900)) + pbub(470, 262, a - 1.2, card(-104, -34, 208, 68, "#dfe9cb") + T("وجع بسيط", 0, 12, 34, OLIVE, 900));
  S += pbub(320, 790, b, bg("#fbe0d6") + clipD("M-262 -150 H262 V150 H-262 Z", fingA(-50, 0, 0.72, t, { tear: 0.4, glow: 0.9 }) + ouch(-14, -68, 84, t, 1)) + R(-262, 96, 524, 54, "#f8f2e4", 2.6, 12) + T("جرح صغير", 0, 134, 32, INK, 900)) + pbub(470, 652, b - 0.9, card(-104, -34, 208, 68, "#f6c3b4") + T("وجع شديد", 0, 12, 34, RED_, 900));
  return S;
});
// 14: الصوابع أكتر إحساس
shot(14, camMove([320, 600, 1.08], [320, 560, 1.0]), function (u, d, t) {
  var S = plainN("#d9e3dc"), sq = (u - cue(14, "صوابعك") + 0.1) / 0.16, i, P = tipsH(340, 690, 0.98);
  S += handO(340, 690, 0.98, t, { glow: 1, seq: sq });
  P.forEach(function (p, i) { if (sq > i) for (var j = 0; j < 2; j++) { var q = wrap(t * 0.8 + j / 2 + i * 0.13, 0, 1); S += op(1 - q, '<circle cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" r="' + f(26 + 62 * q) + '" fill="none" stroke="' + RED_ + '" stroke-width="5"/>'); } });
  return S + tag("إحساس عالي جدًا", 330, 860, nk(u, 14, "إحساسًا"), RED_, 44);
});
// 15: ٢٤٠ مستقبل في السنتيمتر
shot(15, function (u, d) { var k = ease((u - 0.3) / 1.6); return [320, lerp(620, 600, k), lerp(0.9, 1.06, k)]; }, function (u, d, t) {
  var S = plainN("#e9dcc0"), i, j, n = counter(u, cue(15, "حوالي") - 0.2, cue(15, "وأربعين") + 0.4, 0, 240), q = ease((u - 0.5) / 0.6), F = "M60 1500 V560 C60 330 160 210 320 210 C480 210 580 330 580 560 V1500 Z";
  S += shape(F, "#f0c09c", false, 4) + clipD(F, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(function (i) { var r = 26 + i * 32; return '<path d="M' + (320 - r) + ' ' + (640 + r * 1.1) + ' C' + (320 - r) + ' ' + f(600 - r * 1.15) + ' ' + (320 + r) + ' ' + f(600 - r * 1.15) + ' ' + (320 + r) + ' ' + (640 + r * 1.1) + '" stroke="#d79a76" stroke-width="7" fill="none" stroke-linecap="round"/>'; }).join("") + '<path d="M480 200 C600 400 580 900 560 1500 H700 V200 Z" fill="url(#hatch)" opacity=".7"/>');
  if (q > 0) { S += op(q, R(170, 470, 300, 300, "#fff6df", 0).replace("/>", ' opacity=".72"/>') + '<rect x="170" y="470" width="300" height="300" fill="none" stroke="' + INK + '" stroke-width="6" stroke-dasharray="18 10"/>' + P_("M170 808 H470 M170 796 V820 M470 796 V820", INK, 5) + tag("١ سم", 320, 846, 1, INK, 34)); }
  for (i = 0; i < n; i++) { var c = (i * 97) % 240, x = 180 + (c % 16) * 18.7, y = 482 + Math.floor(c / 16) * 19.2, p = 0.75 + 0.35 * Math.sin(t * 7 + c); S += '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(6 * p + 1) + '" fill="' + (c % 3 ? "#3f7fb8" : "#d8562a") + '" stroke="' + INK + '" stroke-width="1.4"/>'; }
  return S + tag(ar(n) + " مستقبل لمس", 320, 330, nk(u, 15, "حوالي"), BLUE, 46);
});
// 16: فروع الشجر والإشارة للمخ
shot(16, function (u, d) { var k = ease((u - cue(16, "شغلتها") + 0.4) / 1.3); return [lerp(300, 325, k), lerp(720, 580, k), lerp(1.5, 0.98, k)]; }, function (u, d, t) {
  var S = plainN("#dfe5ea"), c = cue(16, "تبعت"), hx = 340, hy = 430, hs = 0.86, P = [[250, 868], [110, 880], [30, 830], [60, 760], [200, 740], [hx - 26 * hs, 700], [hx - 26 * hs, hy + 210 * hs], [hx - 6 * hs, hy + 100 * hs], [hx - 6 * hs, hy + 14]], i, k = clamp((u - c + 0.5) / 0.4), g = clamp((u - c - 0.5) / 0.4);
  S += headPro(hx, hy, hs, t, {}) + (g > 0 ? glowC(hx + 10, hy - 50, 150 + 16 * Math.sin(t * 9), "gR", g * 0.75) : "");
  S += fingA(330, 880, 1.0, t, { tear: 0.5, glow: 0.4 });
  S += P_(smooth(P), INK, 17) + P_(smooth(P), NRV, 11) + P_(smooth(P), "#fbe39a", 3);
  [[-150, -40], [-104, -74], [-60, -58], [-190, -70], [-20, -76]].forEach(function (q, i) { var bx = 330 + q[0], by = 880 + q[1], bd = "M" + (180 + i * 14) + " 874 C" + (190 + i * 14) + " 840 " + f(bx - 10) + " " + (by + 34) + " " + bx + " " + by; S += P_(bd, INK, 10) + P_(bd, NRV, 6); [-16, 0, 16].forEach(function (z, j) { var e = "M" + bx + " " + by + " L" + f(bx + z + 2 * Math.sin(t * 5 + i)) + " " + f(by - 24 + Math.abs(z) * 0.4); S += P_(e, INK, 8) + P_(e, NRV, 4.4) + circle(bx + z, by - 26 + Math.abs(z) * 0.4, 6, "#fff0a0", false, 2); }); });
  if (k > 0) for (i = 0; i < 9; i++) { var p = wrap(t * 0.6 + i / 9, 0, 1), q = along(P, p); S += glowC(q[0], q[1], 34, "gY", k) + op(k, circle(q[0], q[1], 9, "#fff", false, 2.4)); }
  return S + tag("إشارة وجع", 160, 640, nk(u, 16, "إشارة"), RED_, 40);
});
// 17: الغطا راح
shot(17, camMove([300, 560, 1.0], [270, 600, 1.2]), function (u, d, t) {
  var g = clamp(nk(u, 17, "الفروع", 0.5)), c = ease((u - cue(17, "الغطا") + 0.2) / 0.8), k = clamp(nk(u, 17, "الغطا")), o = { root: 130, dep: 1, ang: -98, len: 70, glow: g, blood: 0.7, bend: 0 };
  o.top = k > 0 ? op(k, G(292, 500 - 100 * c, 1, '<path d="M-160 -26 H160 C150 20 60 66 -30 74 C-110 78 -160 60 -160 -26 Z" fill="#f5dfb8" fill-opacity=".85" stroke="' + INK + '" stroke-width="4" stroke-dasharray="14 9"/>' + T("الغطا", -10, 28, 40, INK, 900), 4 * Math.sin(t * 3))) : "";
  return skinH(t, o) + tag("أعصاب مكشوفة", 262, 838, nk(u, 17, "بتبقى"), "#a8741a", 36);
});
// 18: مية وصابون ولمون
shot(18, camMove([300, 540, 1.0], [290, 560, 1.06]), function (u, d, t) {
  var lm = cue(18, "لمون،"), z = clamp((u - lm - 0.35) / 0.2), i, o = { root: 130, dep: 1, ang: -100, glow: 0.4 + 0.6 * z, red: 0.7 * z, pulse: 0.5 + 0.5 * z, none: false, bend: 0 }, S, l = clamp((u - cue(18, "نقطة") + 0.1) / 0.3), jx = z > 0 ? Math.sin(t * 46) * 5 * clamp(1.4 - (u - lm)) : 0;
  o.len = 50; S = '<g transform="translate(' + f(jx) + ' 0)">' + skinH(t, o);
  for (i = 0; i < 10; i++) { var p = wrap(t * 0.8 + i / 10, 0, 1); S += op((1 - l) * clamp(u / 0.3) * Math.min(1, (1 - p) * 6), i % 2 && u > cue(18, "والصابون،") - 0.1 ? foam(190 + (i * 53) % 220, 200 + 390 * p, 20 + 8 * hash(i)) : dropS(190 + (i * 53) % 220, 200 + 390 * p * p, 0.8, "#8fcbec")); }
  if (l > 0) { S += lemonH(290, 280 - (1 - pop(l)) * 200, 1.1, t); for (i = 0; i < 3; i++) { var q = wrap((u - lm) * 1.3 + 0.55 + i / 3, 0, 1); S += op(l * Math.min(1, (1 - q) * 6), dropS(250 + i * 38, 330 + 270 * q * q, 0.8, "#f6dc55")); } }
  return S + "" + '</g>' + tag("آآآي!", 455, 420, z, RED_, 62);
});
// 19: صوابعك شغالة طول اليوم
shot(19, camMove([320, 580, 1.0], [320, 580, 1.05]), function (u, d, t) {
  var S = plainN("#e4dcc6"), i, hit = cue(19, "يتخبط"), F = function (x, y, s, r, h) { return fingA(x, y, s, t, { tear: 0.4, rot: r, glow: 0.25 + 0.75 * h, none: false }) + ouch(x + 30 * s, y - 90 * s, 150 * s, t, h); };
  var C = "M-140 -150 H140 V150 H-140 Z", W = [["بتستخدم", 170, 400, function (h, m) { return R(-20, -110, 130, 230, "#2f3a46", 4, 18) + R(-8, -92, 106, 194, "#bfe0ea", 2, 6) + R(4, -76 - m * 14, 82, 54, "#fff", 2, 6) + R(4, -10 - m * 14, 82, 54, "#f2c14e", 2, 6) + F(-40, 60 - m * 34, 0.5, -20, h); }, "الموبايل"],
    ["صوابعك", 470, 400, function (h, m) { var s = R(-128, 10, 256, 120, "#cfd5d8", 3.4, 10), a, b; for (b = 0; b < 3; b++) for (a = 0; a < 6; a++) s += R(-118 + a * 40, 20 + b * 36, 34, 30, "#fff", 2.4, 6); return s + F(-20, -30 + m * 46, 0.5, 40, h); }, "الكيبورد"],
    ["طول", 170, 760, function (h, m) { return R(20, -140, 160, 300, "#a87848", 3.6, 0) + circle(62, 20, 34, "#e2b23c", true, 3.4) + F(-60 + m * 26, 20, 0.46, 0, h); }, "الباب"],
    ["اليوم،", 470, 760, function (h, m) { return shape("M-140 -20 H140 V160 H-140 Z", "#4a5f86", true, 3.4) + F(-44, -60 + 36 * m, 0.5, 58, h) + shape("M-110 10 C-60 40 60 40 110 10 L110 160 H-110 Z", "#5f78a6", true, 3.4) + P_("M-104 24 C-60 54 60 54 104 24", "#f2c14e", 4, ' stroke-dasharray="10 8"'); }, "الجيب"]];
  W.forEach(function (w, i) { var m = 0.5 + 0.5 * Math.sin(t * 4 + i * 1.6), h = u > hit + i * 0.28 ? clamp(1.4 - (u - hit - i * 0.28) * 0.6) : 0; S += pbub(w[1], w[2], nk(u, 19, w[0]) + 0.3, card(-140, -150, 280, 322, h > 0.2 ? "#fbd8cc" : "#f8f2e4") + clipD(C, w[3](h, m)) + R(-140, 122, 280, 50, "#f8f2e4", 2.6, 10) + T(w[4], 0, 158, 32, INK, 900)); });
  return S;
});
// 20: باب للبكتيريا
shot(20, function (u, d) { var k = ease((u - 0.6) / 1.6); return [lerp(300, 260, k), lerp(560, 600, k), lerp(1.0, 1.24, k)]; }, function (u, d, t) {
  var c = cue(20, "فتحت"), k = ease((u - c) / 0.7), i, S = skinH(t, { root: 130, dep: 0.9, ang: -104, len: 50, glow: 0.2, red: 0.35 * k, bend: 0 });
  // الباب على فتحة الجرح
  var w = 200 * (1 - 0.78 * k); S += op(clamp((u - c + 0.6) / 0.3), R(168, 392, 220, 150, "#4a171b", 4, 0) + R(158, 382, 240, 16, "#8c5a3a", 3.4, 3) + R(158, 392, 14, 150, "#8c5a3a", 3.4, 2) + R(384, 392, 14, 150, "#8c5a3a", 3.4, 2));
  for (i = 0; i < 12; i++) { var p = clamp((u - c - 0.35 - i * 0.13) / 1.5), q = along([[620 - 40 * (i % 3), 260 + 40 * (i % 4)], [400, 380 + 20 * (i % 3)], [280, 480], [250 + 20 * (i % 3), 600], [130 + (i * 47) % 270, 690 + (i * 31) % 90]], p); S += germ(q[0] + 4 * Math.sin(t * 5 + i), q[1] + 4 * Math.cos(t * 4 + i), lerp(1.0, 0.62, p), i * 40 + t * 50); }
  S += op(clamp((u - c + 0.6) / 0.3), '<path d="M172 398 L' + f(172 + w) + ' ' + f(398 + 26 * k) + ' L' + f(172 + w) + ' ' + f(542 + 34 * k) + ' L172 542 Z" fill="#b98a5a" stroke="' + INK + '" stroke-width="4"/>' + (w > 60 ? circle(172 + w - 20, 474 + 20 * k, 8, "#f2c14e", false, 2.4) : ""));
  return S + tag("بكتيريا", 330, 830, nk(u, 20, "للبكتيريا."), OLIVE, 42);
});
// 21: بسنانك
shot(21, camMove([320, 520, 1.12], [320, 560, 1.3]), function (u, d, t) {
  var S = wallN(null, t) + manK(320, 480, 1.5, t, { mood: "bite", look: [0, 15] }), k = clamp(nk(u, 21, "بتزود", 0.4)), i, x = 256, y = 806, s = 0.98, j = 4 * Math.sin(t * 13);
  S += fingA(x + j * 0.4, y, s, t, { tear: 0.28, ang: -84, len: 70, glow: 0.5 + 0.3 * k });
  if (k > 0) for (i = 0; i < 12; i++) { var p = wrap(t * 0.5 + i / 12, 0, 1), q = along([[290 + (i * 37) % 66, 640], [300 + 30 * Math.sin(i), 690], [240 + (i * 41) % 130, 740 + 20 * hash(i)]], p); S += op(k * Math.min(1, (1 - p) * 5) * Math.min(1, p * 8), germ(q[0], q[1], 0.52, i * 50 + t * 90)); }
  return S + tag("بكتيريا البوق", 320, 868, nk(u, 21, "بكتيريا"), OLIVE, 36);
});
// 22: يحمر ويورم وصديد
shot(22, camMove([330, 580, 1.0], [310, 600, 1.12]), function (u, d, t) {
  var r = ease(nk(u, 22, "يحمر", 0.7)), sw = 0.35 * r + 0.65 * ease(nk(u, 22, "ويورم", 0.8)), ps = ease(nk(u, 22, "صديد.", 0.6)), pl = clamp(nk(u, 22, "وينبض،")), S = plainN(mix("#dfe6da", "#efd2c2", sw)), x = 210, y = 680, s = 1.35 * (1 + 0.025 * pl * Math.max(0, Math.sin(t * 8))), i;
  S += fingA(x, y, s, t, { tear: 0.2, len: 60, swell: sw, pus: ps });
  if (pl > 0) for (i = 0; i < 3; i++) { var q = wrap(t * 1.27 + i / 3, 0, 1); S += op(pl * (1 - q) * 0.8, '<circle cx="' + f(x + 60) + '" cy="' + f(y - 150) + '" r="' + f(70 + 150 * q) + '" fill="none" stroke="' + RED_ + '" stroke-width="7"/>'); }
  var dy = Math.min(3, 1 + Math.floor(clamp((u - 0.2) / 1.6) * 2.99)); S += pbub(130, 330, (u - 0.05) / 0.3, card(-80, -80, 160, 160) + R(-80, -80, 160, 44, RED_, 2.6, 12) + T("اليوم", 0, -48, 28, "#fff", 900) + T(ar(dy), 0, 52, 80, INK, 900));
  return S + tag("صديد", 470, 360, nk(u, 22, "صديد."), "#a8741a", 48);
});
// 23: المكان ضيق
shot(23, camMove([310, 570, 1.0], [286, 550, 1.07]), function (u, d, t) {
  var k = ease(nk(u, 23, "ورم", 0.8)), z = clamp(nk(u, 23, "بيضغط", 0.4)), S = plainN("#dbe5e8"), i, pu = 1 + 0.03 * Math.sin(t * 8) * z;
  var SKN = "M-300 " + (420) + " C-60 414 60 " + f(414 - 60 * k) + " 170 " + f(424 - 80 * k) + " C230 " + f(420 - 74 * k) + " 262 440 276 486 L520 494 C580 500 616 560 612 640 C606 760 520 830 380 836 C200 842 0 836 -300 842 Z";
  S += shape(SKN, "#f0c09c", false, 4) + clipD(SKN, '<path d="M-300 446 C-60 440 80 440 190 470 C260 500 300 560 520 560 C580 580 580 740 500 780 C380 810 0 806 -300 810 Z" fill="#e88f7a" opacity=".85"/>' + '<rect x="-300" y="300" width="1000" height="700" fill="url(#hatch)" opacity=".35"/>');
  S += shape("M-300 610 C-100 600 40 596 120 580 C200 566 240 600 330 606 C430 610 520 620 520 670 C520 716 440 716 330 706 C240 700 200 740 120 726 C40 712 -100 716 -300 720 Z", BONEC, true, 3.6) + T("عضم", 380, 676, 36, "#8a7a55", 900);
  S += shape("M130 536 C230 508 400 486 612 488 C622 500 618 512 606 516 C420 520 280 544 150 562 Z", "url(#nlA)", false, 3.6) + shape("M560 489 L640 488 C650 500 640 514 628 516 L560 517 Z", "#fffaf0", false, 3) + T("ضفر", 470, 470, 34, "#a8574a", 900);
  for (i = 0; i < 5; i++) { var bx = 10 + i * 46, w = z * Math.sin(t * 24 + i) * 3, sq = 14 * k, dN = "M-300 " + (584 - i) + " C-120 580 " + (bx - 70) + " 588 " + (bx - 20) + " 560 Q" + (bx - 4) + " " + f(546 + sq) + " " + f(bx + w) + " " + f(500 + 22 * k); S += P_(dN, INK, 10) + P_(dN, NRV, 6) + glowC(bx + w, 500 + 22 * k, 40 + 8 * Math.sin(t * 12 + i), "gY", z) + circle(bx + w, 500 + 22 * k, 8, z > 0.4 ? "#fff0a0" : "#f7d571", false, 2.4); }
  if (k > 0) S += glowC(130, 446 - 30 * k, 170, "gR", 0.7 * k) + G(130, 448 - 34 * k, k * pu, E(0, 0, 96, 36, "#e2664f", 3.4) + E(6, -4, 54, 18, "#f8edb4", 3));
  if (z > 0) for (i = 0; i < 3; i++) { var ay = 496 + 6 * Math.sin(t * 8), ax = 60 + i * 72; S += op(z, arrow(ax, ay - 38, ax, ay + 18, INK, 14, 1) + arrow(ax, ay - 36, ax, ay + 15, RED_, 8, 1)); }
  if (u < cue(23, "ورم") - 0.1) S += op(clamp(nk(u, 23, "ضيق،")), P_("M196 480 L196 578 M184 492 L196 478 L208 492 M184 566 L196 580 L208 566", INK, 11) + P_("M196 480 L196 578 M184 492 L196 478 L208 492 M184 566 L196 580 L208 566", ORANGE, 5));
  return S + tag("مكان ضيق", 200, 330, nk(u, 23, "ضيق،") * (u < cue(23, "بيضغط") - 0.1 ? 1 : 0), ORANGE, 44) + tag("ضغط على العصب", 380, 268, nk(u, 23, "بيضغط"), RED_, 42);
});
// 24: تعمل إيه؟
shot(24, camPush(320, 560, 1.0, 1.08), function (u, d, t) {
  var S = faceS(t, "worry", { look: [4 * Math.sin(t * 3), 14] }) + fingA(250, 850, 1.12, t, { len: 96 });
  return S + qMark(540, 330, nk(u, 24, "تعمل"), t, 1.15) + qMark(100, 400, nk(u, 24, "إيه؟"), t + 1, 0.8);
});
// 25: مية دافية
shot(25, camMove([320, 560, 1.0], [320, 580, 1.1]), function (u, d, t) {
  var S = plainN("#e8dcc2"), dn = ease((u - 0.8) / 0.9), sf = clamp(nk(u, 25, "الجلد", 1)), i, by = 700; S += R(-900, 940, 2440, 700, "#b98a5a", 3.4);
  for (i = 0; i < 5; i++) { var p = wrap(t * 0.35 + i / 5, 0, 1); S += op(Math.sin(p * 3.14) * 0.9, P_("M" + (130 + i * 95) + " " + f(by - 70 - 170 * p) + " q22 -24 0 -48 t0 -48", "#fff", 12)); }
  S += E(320, by, 270, 62, "#8fb0c4", 4) + E(320, by + 6, 246, 50, "#a9dcea", 2.6);
  var F = fingA(0, 0, 0.82, t, { len: 80, ang: lerp(-50, -10, sf), rot: 0 }), WB = "M-400 -400 H1100 V" + (by + 24) + " H-400 Z";
  S += '<g transform="translate(' + f(lerp(200, 290, dn)) + ' ' + f(lerp(420, 640, dn)) + ') rotate(38)">' + F + '</g>';
  S += '<path d="M74 ' + (by + 10) + ' C120 ' + (by + 60) + ' 520 ' + (by + 60) + ' 566 ' + (by + 10) + ' C560 ' + (by - 14) + ' 500 ' + f(by - 10 + 4 * Math.sin(t * 4)) + ' 420 ' + (by - 4) + ' S180 ' + (by - 18) + ' 74 ' + (by + 10) + ' Z" fill="#8fd0e6" opacity=".72"/>' + shape("M50 " + by + " C60 " + (by + 160) + " 150 " + (by + 250) + " 320 " + (by + 250) + " C490 " + (by + 250) + " 580 " + (by + 160) + " 590 " + by + " C560 " + (by + 82) + " 80 " + (by + 82) + " 50 " + by + " Z", "#f6efe0", true, 4) + P_("M96 " + (by + 110) + " C200 " + (by + 160) + " 440 " + (by + 160) + " 544 " + (by + 110), BLUE, 12);
  for (i = 0; i < 3; i++) { var q = wrap(t * 0.6 + i / 3, 0, 1); S += op((1 - q) * dn, '<ellipse cx="350" cy="' + (by + 8) + '" rx="' + f(50 + 160 * q) + '" ry="' + f(10 + 32 * q) + '" fill="none" stroke="#fff" stroke-width="4"/>'); }
  return S + pbub(540, 330, nk(u, 25, "كام"), clockC(0, 0, 70, 0, t, ORANGE).replace(/$/, "") + line(0, 0, Math.cos(t * 1.6) * 50, Math.sin(t * 1.6) * 50, ORANGE, 7)) + tag("الجلد طري", 400, 1000, nk(u, 25, "يطرى."), OLIVE, 42);
});
// 26: القصافة
shot(26, camMove([330, 580, 1.0], [340, 570, 1.12]), function (u, d, t) {
  var x = 200, y = 680, s = 1.35, c = cue(26, "بقصافة"), dn = u > c + 0.25, en = ease((u - cue(26, "قص") + 0.1) / 0.9), o = { len: 92, ang: -46, cut: dn ? 0.82 : 0 }, m = tipA(x, y, s, { len: 20, ang: -46 }), S = plainN("#dbe5dc"), fl = clamp((u - c - 0.3) / 0.9), aw = ease((u - c - 0.9) / 0.6);
  S += fingA(x, y, s, t, o); if (dn) S += op(1 - fl, G(m[0] + 20 + 160 * fl, m[1] - 30 - 90 * Math.sin(fl * 3.1) + 260 * fl * fl, s, strip(76, 24, 5, 0), -46 + 260 * fl)) + sparkle(m[0], m[1], t, clamp((u - c - 0.3) / 0.3), 6, 100);
  if (aw < 1) S += clipN(m[0] + (1 - en) * 400 + aw * 420, m[1] - 6 - (1 - en) * 160 - aw * 100, 1.05, -12, dn && u < c + 0.55 ? 1 : 0.1 + 0.15 * Math.sin(t * 6));
  var nk1 = nk(u, 26, "غير"); S += pbub(320, 940, nk1, card(-190, -64, 380, 128, "#fbe0d6") + T("من غير شد", 44, 14, 42, RED_, 900) + G(-128, 0, 0.62, circle(0, 0, 56, "#fff", false, 5) + P_("M-24 -24 L24 24 M24 -24 L-24 24", RED_, 15)));
  return S + check(130, 360, (u - c - 0.5) / 0.3);
});
// 27: كريم مرطب
shot(27, camMove([330, 580, 1.0], [320, 590, 1.1]), function (u, d, t) {
  var x = 210, y = 730, s = 1.3, sp = ease((u - 1.1) / 1.4), hl = ease((u - cue(27, "لأن") + 0.2) / 1.6), S = plainN("#e3e0ea"), aw = ease((u - 1.9) / 0.7), i, sq = clamp((u - 0.3) / 0.7);
  S += fingA(x, y, s, t, { none: true, crack: 1 - hl, over: sq > 0 ? op(1 - hl * 1.1, '<g transform="translate(' + f(lerp(60, 20, sp)) + ' -80)">' + shape("M" + f(lerp(-26, -190, sp)) + " 6 C" + f(lerp(-30, -170, sp)) + " " + f(lerp(-40, -26, sp)) + " " + f(lerp(20, 60, sp)) + " " + f(lerp(-58, -30, sp)) + " " + f(lerp(30, 190, sp)) + " 4 C" + f(lerp(16, 120, sp)) + " " + f(lerp(20, 34, sp)) + " " + f(lerp(-16, -120, sp)) + " " + f(lerp(20, 34, sp)) + " " + f(lerp(-26, -190, sp)) + " 6 Z", "#fffdf6", false, 3) + P_("M" + f(lerp(-10, -120, sp)) + " -8 q" + f(lerp(12, 80, sp)) + " -14 " + f(lerp(24, 180, sp)) + " 2", "#dfe6ea", 5) + '</g>') : "" });
  if (aw < 1) S += tubeC(x + 70 * s + aw * 420, y - 150 - aw * 200, 0.95, -48);
  if (sp > 0 && hl < 1) { var fx = x + 40 + 130 * Math.sin(t * 5); S += op(aw, G(fx, y - 118, 1, pinch(0, 0, 0.9, -40, 0))); }
  if (hl > 0.7) S += sparkle(x + 40, y - 90, t, (hl - 0.7) * 3.3, 7, 190);
  return S + tag("الشقوق بتقفل", 330, 960, hl > 0.5 ? (hl - 0.5) * 2 : 0, OLIVE, 42);
});
// 28: غسيل ولزقة
shot(28, camMove([320, 570, 1.0], [320, 590, 1.08]), function (u, d, t) {
  var x = 220, y = 720, s = 1.3, w = clamp(nk(u, 28, "اغسلها", 0.4)) * (1 - clamp(nk(u, 28, "وغطيها", 0.5))), b = ease((u - cue(28, "وغطيها") - 0.15) / 0.7), S = plainN("#dbe7ea"), i;
  if (w > 0) S += op(w, shape("M430 150 H700 V230 H470 C450 230 446 246 446 262 L446 300 H368 L368 240 C368 180 390 150 430 150 Z", "#b9c3ca", true, 3.6) + '<path d="M280 640 C300 480 380 420 380 300 H434 C436 440 420 540 350 640 Z" fill="#a9d6ea" opacity=".85"/>');
  S += fingA(x, y, s, t, { tear: 0.5, none: true, wound: 0.55, glow: 0.6 * (1 - b) });
  if (w > 0) for (i = 0; i < 18; i++) S += op(w, foam(150 + (i * 67) % 340, 590 + (i % 4) * 34 + 7 * Math.sin(t * 4 + i), 16 + 22 * hash(i)));
  if (b > 0) S += band(x + 60 * s, y - 330 * (1 - b), s * 1.02, 1);
  return S + check(530, 400, (u - cue(28, "نضيفة.") - 0.05) / 0.3);
});
// 29: الدكتور
shot(29, camMove([320, 560, 1.02], [320, 570, 1.1]), function (u, d, t) {
  var S = plainN("#d6e6e2") + R(450, 180, 260, 340, "#f8f2e4", 3.4, 10) + P_("M580 250 V370 M520 310 H640", INK, 46) + P_("M580 250 V370 M520 310 H640", OLIVE, 38), dk = nk(u, 29, "لدكتور"), W = ["صديد،", "الاحمرار", "سكر،"], N = ["صديد", "احمرار بيزيد", "عندك سكر"], n = nk(u, 29, "ومتفتحهاش");
  S += manK(290, 480, 1.3, t, { doc: 1, mood: "calm", look: [0, 15] }) + fingA(210, 880, 1.05, t, { len: 50, swell: 0.9, pus: 0.9 });
  var mx = 270 + 10 * Math.sin(t * 1.6), my = 770; S += P_("M" + f(mx + 74) + " " + (my + 74) + " L" + f(mx + 190) + " " + (my + 200), INK, 32) + P_("M" + f(mx + 74) + " " + (my + 74) + " L" + f(mx + 190) + " " + (my + 200), "#8c5a3a", 24) + '<circle cx="' + f(mx) + '" cy="' + my + '" r="104" fill="#dff0f6" fill-opacity=".35" stroke="' + INK + '" stroke-width="22"/><circle cx="' + f(mx) + '" cy="' + my + '" r="104" fill="none" stroke="#c3ccd2" stroke-width="13"/>' + P_("M" + f(mx - 66) + " " + (my - 30) + " q16 -36 48 -42", "#fff", 9);
  if (dk < 0) W.forEach(function (w, i) { S += tag(N[i], 470, 300 + i * 100, nk(u, 29, w), i === 2 ? BLUE : RED_, 38); }); else S += tag("روح لدكتور", 180, 950, dk, OLIVE, 42);
  if (n > 0) S += pbub(490, 320, n, circle(0, 0, 92, "#fff", false, 4) + G(-8, 8, 1, P_("M-54 54 L40 -40", INK, 10) + P_("M-54 54 L40 -40", "#aeb9c2", 5) + circle(46, -46, 16, RED_, false, 3)) + '<circle r="92" fill="none" stroke="' + INK + '" stroke-width="22"/><circle r="92" fill="none" stroke="' + RED_ + '" stroke-width="15"/>' + P_("M-62 -62 L62 62", RED_, 15));
  return S;
});
// 30: امسك نفسك
shot(30, function (u, d) { var c = cue(30, "امسك"), k = ease((u - c + 0.1) / 0.3); return [330, lerp(580, 560, k), lerp(1.06, 1.0, k)]; }, function (u, d, t) {
  var c = cue(30, "امسك"), h = u > c, ap = ease((u - 0.3) / (c - 0.5)), bk = ease((u - c - 0.05) / 0.35), o = { len: 96 }, tp = tipA(250, 850, 1.12, o), sh = h ? 0 : 5 * Math.sin(t * 24) * ap;
  var S = faceS(t, h ? "firm" : ap > 0.45 ? "oh" : "calm", { look: h ? [0, 10] : [10, 6 + 8 * ap] }) + fingA(250, 850, 1.12, t, o), x = lerp(660, tp[0] + 44, ap) + 170 * bk + sh, y = lerp(430, tp[1] - 22, ap) - 130 * bk;
  return S + pinch(x, y, 0.86, -24, 24) + (h ? pbub(320, 300, (u - c) / 0.3, '<path d="M-78 -170 H78 L170 -78 V78 L78 170 H-78 L-170 78 V-78 Z" fill="' + RED_ + '" stroke="' + INK + '" stroke-width="5" transform="scale(.62)"/><path d="M-68 -150 H68 L150 -68 V68 L68 150 H-68 L-150 68 V-68 Z" fill="none" stroke="#fff" stroke-width="8" transform="scale(.62)"/>' + T("استنى", 0, 18, 56, "#fff", 900)) : "");
});
// 31: قصها، ومتشدهاش
shot(31, camPush(320, 570, 1.0, 1.06), function (u, d, t) {
  var b = nk(u, 31, "ومتشدهاش."), c = 0.32, dn = u > c, o = { len: 96, cut: dn ? 0.82 : 0 }, m = tipA(250, 850, 1.12, { len: 18 }), fl = clamp((u - c) / 0.7), S = faceS(t, dn ? "smile" : "calm", { look: [0, 12] }) + fingA(250, 850, 1.12, t, o);
  if (dn) S += op(1 - fl, G(m[0] + 30 + 90 * fl, m[1] - 40 + 260 * fl * fl, 1.1, strip(76, 24, 5, 0), -46 + 200 * fl));
  S += clipN(m[0] + 4 + 60 * fl, m[1] - 8 - 20 * fl, 0.95, -14, dn && u < c + 0.25 ? 1 : 0.15);
  return S + check(120, 330, (u - c - 0.1) / 0.3) + pbub(520, 300, b, circle(0, 0, 62, "#fff", false, 4) + P_("M-26 -26 L26 26 M26 -26 L-26 26", INK, 24) + P_("M-26 -26 L26 26 M26 -26 L-26 26", RED_, 16)) + tag("متشدهاش", 495, 400, b, RED_, 34);
});
// 32: المتابعة
shot(32, camMove([320, 540, 1.0], [320, 530, 1.05]), function (u, d, t) {
  var lk = cue(32, "لايك") - 0.15, tap = cue(32, "وتابعنا") + 0.15, pr = u > tap, s = paper() + pageCard(t, pr, pop((u - 0.05) / 0.35)), hp = ease((u - tap + 0.6) / 0.5) - ease((u - tap - 0.3) / 0.6), hx = lerp(620, 470, hp), hy = lerp(900, 670, hp) + (Math.abs(u - tap) < 0.1 ? 8 : 0);
  if (hp > 0.01) s += hand(hx, hy, 1.1, -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap) / 0.3), 6, 170);
  s += likeIcon(130, 890, (u - lk) / 0.3, t);
  for (var i = 0; i < 3; i++) { var q = wrap(t * 0.7 + i / 3, 0, 1); s += op(ease((u - lk) / 0.3) * (1 - q), heart(130 + (i - 1) * 40, 830 - q * 120, 0.5, "#e0424b")); }
  return s;
});
