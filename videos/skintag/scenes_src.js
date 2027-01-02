// ══ المشاهد (نفس ترتيب script.txt) ══
// 0: من ورا: المقص بيقرب من الزايدة، وبعدين قُرب عليها وعلامة استفهام
shot(0, function (u, d) { var c = cue(0, "قبل") - 0.1, k = ease(u / c), z = ease((u - c) / 0.5); return [lerp(lerp(320, 350, k), 420, z), lerp(lerp(540, 560, k), 610, z), lerp(lerp(1.0, 1.16, k), 1.75, z)]; }, function (u, d, t) {
  var c = cue(0, "قبل") - 0.1, q = ease(u / 0.9), b = ease((u - c) / 0.4), sn = 0.55 + 0.45 * Math.sin(t * 9), S = tileW(t) + neckB(270, 600, 1.25, t, { chain: 0, tag: { w: 5 } });
  S += scis(lerp(lerp(900, 556, q), 820, b), lerp(lerp(380, 548, q), 420, b), 1.15, -28, sn);
  if (u < c) S += noX(470, 850, 70, (u - 0.25) / 0.3); else S += qMark(500, 500, (u - c - 0.1) / 0.3, t, 0.72);
  return S;
});
// 1: زايدة؟ سنطة؟ ولا حاجة تانية؟
shot(1, camMove([320, 540, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var S = plainW("#d9d3e6") + '<circle cx="320" cy="540" r="420" fill="#e9e4f1"/>';
  S += rnd(172, 232, 124, (u - cue(1, "زايدة") + 0.35) / 0.3, mskin() + stg(-32, -10, 0.45, t, { w: 5 }), "#cfe2ea", "زايدة جلدية", OLIVE);
  S += rnd(474, 510, 128, nk(u, 1, "سنطة"), mskin() + wartV(-32, 0, 0.85, {}), "#cfe2ea", "سنطة", ORANGE);
  S += rnd(190, 750, 128, nk(u, 1, "حاجة"), '<rect x="-200" y="-200" width="400" height="400" fill="' + SK1 + '"/>' + P_("M-90 -60 q12 -14 6 -38 M84 70 q12 -14 6 -38", "#4a342a", 4) + mole(0, 0, 0.95, t), SK1, "لازم تكشف", RED_);
  return S + qMark(470, 810, nk(u, 1, "تكشف"), t, 1.1);
});
// 2: الزايدة وساقها
shot(2, function (u, d) { var k = ease((u - cue(2, "متعلقة") + 0.2) / 0.9); return [lerp(330, 340, k), lerp(540, 530, k), lerp(1.0, 1.16, k)]; }, function (u, d, t) {
  var b = cue(2, "بساق"), gl = clamp((u - b + 0.2) / 0.3), S = skE(t, {}) + E(262, 572, 50, 9, SK3, 0, ' opacity=".25"');
  S += stg(250, 480, 0.85 * (0.4 + 0.6 * pop((u - 0.05) / 0.35)), t, { w: 5, in: gl > 0 ? '<ellipse cx="24" cy="2" rx="40" ry="42" fill="#ffd23f" opacity="' + f(gl * (0.5 + 0.25 * Math.sin(t * 7))) + '"/>' : "" });
  S += tag("صغيرة وطرية", 450, 300, nk(u, 2, "صغيرة") * (u < cue(2, "متعلقة") ? 1 : 0), OLIVE, 40);
  if (gl > 0) S += arrY("M338 326 C306 356 284 392 276 440 M252 412 L276 444 L302 420") + tag("ساق رفيعة", 400, 285, (u - b + 0.2) / 0.3, "#8a6414", 44);
  return S;
});
// 3: صباع بيحركها
shot(3, camMove([340, 540, 1.06], [350, 540, 1.16]), function (u, d, t) {
  var a = cue(3, "لمستها") - 0.1, k = ease((u - a) / 0.5), ps = k * (0.5 + 0.5 * Math.sin((u - a) * 6)), S = skE(t, { bg: "#dfe9d6", x: 170 });
  S += stg(170, 480, 0.85, t, { w: 1.5 * (1 - k), rot: -15 * ps + 5 * k }) + fing(lerp(760, 334 - 14 * ps, k), lerp(600, 508 - 34 * ps, k), 1.0, 6);
  if (k > 0.9) S += P_("M376 430 C400 390 392 356 366 332 M366 332 l-2 32 M366 332 l32 8", "#7f9a6a", 9);
  return S + tag("ناعمة", 400, 220, nk(u, 3, "ناعمة"), OLIVE, 50) + tag("بتتحرك", 440, 860, nk(u, 3, "وبتتحرك"), BLUE, 46);
});
// 4: جلدتين بيحكوا في بعض وبتطلع زايدة
shot(4, camMove([320, 560, 1.0], [320, 540, 1.12]), function (u, d, t) {
  var r = cue(4, "بيحك"), mv = 34 * Math.sin(t * 7), ap = ease((u - r - 0.15) / 0.6), gp = 20 + 92 * ap, S = plainW("#f1dcc8") + '<circle cx="320" cy="540" r="420" fill="#f9ebdc"/>', i;
  var bk = function (z, x, dy) { var c = function (v) { return f(x + z * v); }, F = "M" + c(0) + " 250 C" + c(-4) + " 420 " + c(-4) + " 660 " + c(0) + " 850 H" + c(230) + " V250 Z", g = shape(F, "#f5cfae", false, 5) + clipD(F, '<rect x="' + f(z > 0 ? x + 34 : x - 164) + '" y="200" width="130" height="700" fill="#f0a892"/><rect x="' + f(z > 0 ? x + 164 : x - 364) + '" y="200" width="200" height="700" fill="#f4d88e"/>' + P_("M" + c(34) + " 200 V900 M" + c(164) + " 200 V900", INK, 3.4) + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(function (k) { return P_("M" + c(70 + (k % 2) * 40) + " " + (275 + k * 56) + " q" + z * 12 + " -9 " + z * 26 + " 0", "#d27f6c", 4.6) + circle(x + z * 200, 270 + k * 60, 30, "#f9e3a8", false, 2.6); }).join("")); return '<g transform="translate(0 ' + f(dy) + ')">' + g + '</g>'; };
  S += bk(-1, 320 - gp / 2, mv * (1 - ap)) + bk(1, 320 + gp / 2, -mv * (1 - ap));
  if (ap < 0.9) S += glowC(320, 545, 150 + 20 * Math.sin(t * 9), "gR", (0.35 + 0.4 * clamp((u - r + 0.4) / 0.4)) * (1 - ap)) + [0, 1, 2, 3].map(function (i) { return op((1 - ap) * (0.5 + 0.5 * Math.sin(t * 13 + i * 2)), P_("M" + (306 + (i % 2) * 28) + " " + (330 + i * 130) + " l" + (i % 2 ? 26 : -26) + " -18 M" + (306 + (i % 2) * 28) + " " + (352 + i * 130) + " l" + (i % 2 ? 30 : -30) + " 2", ORANGE, 7)); }).join("");
  if (ap > 0) S += stg(320 - gp / 2, 530, 0.4 * pop(ap), t, { w: 5 });
  S += op(1 - ap, arrY("M90 340 V760 M64 380 L90 340 L116 380 M64 720 L90 760 L116 720") + arrY("M550 340 V760 M524 380 L550 340 L576 380 M524 720 L550 760 L576 720"));
  return S + tag("احتكاك", 320, 925, nk(u, 4, "بيحك"), RED_, 48);
});
// 5: الأماكن على الجسم
shot(5, camMove([320, 555, 0.99], [320, 560, 1.02]), function (u, d, t) {
  var S = plainW("#cfe2ea") + '<circle cx="320" cy="560" r="420" fill="#e4f0f3"/>' + E(320, 1020, 170, 18, INK, 0, ' opacity=".15"') + bodyT(t), a = nk(u, 5, "الرقبة"), b = nk(u, 5, "الباط"), c = nk(u, 5, "الصدر"), e = nk(u, 5, "الفخدين");
  S += spotL(346, 246, 24, t, a) + spotL(232, 338, 24, t, b) + spotL(408, 338, 24, t, b) + spotL(284, 406, 22, t, c) + spotL(360, 406, 22, t, c) + spotL(320, 742, 24, t, e);
  return S + tag("الرقبة", 510, 200, a, RED_, 38) + tag("تحت الباط", 122, 250, b, RED_, 30) + tag("تحت الصدر", 524, 440, c, RED_, 30) + tag("بين الفخدين", 134, 800, e, RED_, 30);
});
// 6: نص الكبار
shot(6, camMove([320, 540, 1.1], [320, 560, 1.0]), function (u, d, t) {
  var n = cue(6, "نص") - 0.1, S = plainW("#f3dfb4") + '<circle cx="320" cy="540" r="430" fill="#f9ecd0"/>', i, H = [0, 2, 5, 7, 8, 10];
  for (i = 0; i < 12; i++) { var x = 120 + (i % 3) * 200, y = 250 + Math.floor(i / 3) * 190, h = H.indexOf(i), k = pop((u - 0.05 - i * 0.05) / 0.3), lit = h >= 0 ? (u - n - h * 0.09) / 0.3 : 0; if (lit > 0) S += '<circle cx="' + x + '" cy="' + (y + 20) + '" r="' + f(98 * pop(lit)) + '" fill="#ffd23f" opacity=".75"/>'; S += op(h < 0 && u > n ? 1 - 0.5 * clamp((u - n) / 0.5) : 1, bustS(x, y, 0.84 * k, i, t)) + (lit > 0 ? stg(x + 14, y + 38, 0.11 * pop(lit), t, {}) : ""); }
  return S + tag("نص الكبار!", 320, 975, (u - n) / 0.3, RED_, 50);
});
// 7: السن والوزن والحمل والإنسولين
shot(7, camMove([320, 550, 1.0], [320, 550, 1.05]), function (u, d, t) {
  var S = plainW("#e3ead4") + '<circle cx="320" cy="550" r="430" fill="#f0f4e4"/>';
  S += rnd(175, 290, 132, nk(u, 7, "السن"), cake(0, 30, 0.84, t), "#fbeed2", "السن", "#a8633c", 38) + rnd(465, 290, 132, nk(u, 7, "والوزن"), scaleB(0, 2, 0.95, t, (u - cue(7, "والوزن")) / 0.8), "#fbeed2", "الوزن الزايد", "#a8633c", 36);
  S += rnd(175, 720, 132, nk(u, 7, "والحمل"), preg(-8, 10, 0.98, t), "#fbeed2", "الحمل", "#a8633c", 38) + rnd(465, 720, 132, nk(u, 7, "ومقاومة"), gluc(0, 0, 0.84, t), "#fbeed2", "مقاومة الإنسولين", "#a8633c", 26);
  return S;
});
// 8: حميدة ومش بتعدي
shot(8, camMove([320, 540, 1.0], [320, 550, 1.07]), function (u, d, t) {
  var h = cue(8, "حميدة"), m = cue(8, "ومش"), S = plainW("#dfe9d6") + '<circle cx="320" cy="520" r="430" fill="#eef4e8"/>';
  S += manK(510, 560, 0.72, t, { mood: u > m ? "smile" : "calm", look: [-10, 4] }) + manT(170, 520, 0.78, t, { mood: u > h ? "smile" : "calm", look: [8, 4], tag: { w: 6 } });
  S += spotL(237, 706, 34, t, clamp(u / 0.3)).replace(/url\(#gR\)/g, "url(#gY)") + check(238, 850, nk(u, 8, "حميدة")) + tag("حميدة", 170, 940, nk(u, 8, "حميدة"), OLIVE, 46);
  if (u > m - 0.1) S += op(clamp((u - m + 0.1) / 0.2), vir(350, 190, 2.1, t * 40)) + noX(350, 190, 70, (u - m - 0.1) / 0.3) + tag("مش بتعدي", 480, 940, (u - m) / 0.3, OLIVE, 40);
  return S;
});
// 9: السنطة على الإيد
shot(9, function (u, d) { var k = ease((u - cue(9, "فموضوعها") + 0.5) / 0.9); return [320, lerp(540, 520, k), lerp(1.0, 1.1, k)]; }, function (u, d, t) {
  var S = plainW("#f0d9c4") + '<circle cx="320" cy="540" r="420" fill="#f8eadb"/>', k = ease(u / 0.5), b = nk(u, 9, "الثؤلول،");
  S += G(0, lerp(300, 0, k), 1, handO(300, 660, 0.98, t, {}) + wartT(294, 690, 0.62, t, {}) + wartT(226, 470, 0.34, t, { dots: 4 }) + wartT(372, 500, 0.3, t, { dots: 3 }));
  if (b > 0) S += op(clamp(b * 2), P_("M330 660 L440 420", INK, 10) + P_("M330 660 L440 420", "#f3d9b4", 5)) + pbub(470, 300, b, lens(0, 0, 138, wartT(0, 0, 1.7, t, {}), "#eeb996"));
  return S + tag("سنطة = ثؤلول", 320, 950, nk(u, 9, "السنطة،"), ORANGE, 46);
});
// 10: الفيروس داخل من جرح
shot(10, function (u, d) { var k = ease((u - cue(10, "بيدخل") + 0.3) / 1.2); return [320, lerp(430, 540, k), lerp(1.0, 1.2, k)]; }, function (u, d, t) {
  var b = cue(10, "بيدخل"), g = cue(10, "جرح"), S = "", i; for (i = 0; i < 12; i++) { var q = ease((u - b - i * 0.13) / 0.8), x0 = 90 + (i * 167) % 480, y0 = 210 + (i * 71) % 170; x0 += 12 * Math.sin(t * 2 + i); y0 += 10 * Math.cos(t * 2.3 + i); S += vir(lerp(x0, i % 3 ? 320 + (i - 6) * 11 : 320, q), lerp(y0, 530 + (i % 5) * 26, q), lerp(1.15, 0.62, q), t * 40 + i * 30); }
  return secW(t, { U: 0, D: 0, crack: ease((u + 0.2) / 0.4), inf: 0.35 * clamp((u - b - 0.8) / 0.8), over: S + tag("فيروس HPV", 320, 150 + 20, nk(u, 10, "فيروس"), VIOD, 46) + (u > g - 0.1 ? tag("جرح صغير", 470, 436, (u - g + 0.1) / 0.3, RED_, 32) : "") });
});
// 11: بتطلع خشنة وقاعدتها عريضة
shot(11, function (u, d) { var k = ease((u - cue(11, "وقاعدتها") + 0.2) / 0.8); return [320, lerp(480, 510, k), lerp(1.12, 1.0, k)]; }, function (u, d, t) {
  var w = cue(11, "عريضة"), gr = ease((u + 0.1) / 1.0), S = "", k = (u - w + 0.25) / 0.3;
  S += tag("خشنة وناشفة", 320, 230, nk(u, 11, "خشنة"), ORANGE, 46); if (k > 0) S += op(clamp(k), arrY("M130 560 H510 M168 532 L130 560 L168 588 M472 532 L510 560 L472 588")) + tag("قاعدة عريضة", 320, 680, k, "#8a6414", 42);
  return secW(t, { U: 130 * gr, D: 60 * gr, w: 175, inf: 0.35 + 0.35 * gr, over: S });
});
// 12: النقط السودا = أوعية مسدودة
shot(12, function (u, d) { var c = cue(12, "ودي") - 0.1; return u < c ? [320, 540, lerp(1.0, 1.12, u / c)] : [320, lerp(520, 480, ease((u - c) / 1.2)), lerp(1.25, 1.08, ease((u - c) / 1.2))]; }, function (u, d, t) {
  var c = cue(12, "ودي") - 0.1, n = cue(12, "نقط"); if (u >= c) return secW(t, { U: 130, D: 60, w: 175, inf: 0.5, ves: 1, clot: clamp((u - c + 0.3) / 1.1), over: tag("أوعية دموية مسدودة", 320, 220, nk(u, 12, "أوعية"), RED_, 38) });
  var S = plainW("#f0d9c4") + '<rect x="-900" y="-900" width="2440" height="2900" fill="' + SK1 + '" opacity=".75"/>' + handO(330, 900, 1.5, t, {}).replace(/<g /, '<g opacity=".0" '), i; for (i = -9; i < 10; i++) S += P_("M-100 " + (540 + i * 62) + " q210 " + (i < 0 ? -40 : 40) + " 420 0 t420 0", SK3, 4, ' opacity=".55"');
  return S + wartT(320, 540, 3.0, t, { dots: 9 * clamp((u - n + 0.5) / 0.7) }) + magn(320, 540, 236, t) + tag("نقط سودا", 320, 190, nk(u, 12, "نقط"), INK, 46);
});
// 13: بتعدي: في جسمك ولحد تاني
shot(13, function (u, d) { var c = cue(13, "ومن") - 0.1; return u < c ? [320, 550, lerp(1.0, 1.06, u / c)] : [320, 540, lerp(1.08, 1.0, ease((u - c) / 1))]; }, function (u, d, t) {
  var c = cue(13, "ومن") - 0.1, S, i;
  if (u < c) { var a = cue(13, "مكان"), W = [[294, 690, 0.56], [204, 400, 0.34], [372, 420, 0.36], [424, 600, 0.3], [214, 690, 0.34], [300, 520, 0.28]]; S = plainW("#ecd6e6") + '<circle cx="320" cy="560" r="420" fill="#f6eaf3"/>' + handO(310, 670, 1.0, t, {});
    W.forEach(function (w, k) { var q = k ? (u - a - 0.0 - k * 0.16) / 0.3 : 1; if (k) { var p = ease((u - a + 0.25 - k * 0.16) / 0.45); if (p > 0 && p < 1) S += vir(lerp(W[0][0], w[0], p), lerp(W[0][1], w[1], p) - 60 * Math.sin(p * 3.14), 1.0, t * 90); } S += wartT(w[0], w[1], w[2] * pop(q), t, { dots: 5 }); });
    return S + tag("بتعدي!", 320, 960, nk(u, 13, "بتعدي،"), RED_, 54); }
  var v = u - c; S = plainW("#ecd6e6") + '<circle cx="320" cy="540" r="430" fill="#f6eaf3"/>' + manT(160, 520, 0.76, t, { mood: "worry", look: [9, 4], notag: 1, over: wartT(18, 242, 0.4, t, { dots: 4 }) }) + manK(500, 560, 0.72, t, { mood: v > 0.7 ? "oh" : "calm", look: [-9, 4], over: wartT(-8, 200, 0.4 * pop((v - 0.75) / 0.3), t, { dots: 4 }) });
  for (i = 0; i < 9; i++) { var q = wrap(t * 0.6 + i / 9, 0, 1); S += op(Math.min(1, 6 * q, 6 * (1 - q)), vir(lerp(180, 490, q), 704 - 50 * Math.sin(q * 3.14) + 26 * Math.sin(i * 2.1) * Math.sin(q * 3.14), 1.0, t * 60 + i * 40)); }
  return S + tag("من شخص لشخص", 320, 950, (v - 0.05) / 0.3, RED_, 46);
});
// 14: المقارنة
shot(14, camMove([320, 550, 1.0], [320, 550, 1.05]), function (u, d, t) {
  var b = cue(14, "وخشنة") - 0.1, S = plainW("#f0e3cf"), pn = function (y, bg, inner) { var D = "M36 " + y + " H604 V" + (y + 390) + " H36 Z"; return R(44, y + 8, 568, 390, INK, 0, 10) + clipD(D, '<rect x="36" y="' + y + '" width="568" height="390" fill="' + bg + '"/>' + inner) + R(36, y, 568, 390, "none", 5, 6); }, sk = function (y) { return '<path d="M0 ' + (y - 20) + ' H196 C206 ' + (y + 130) + ' 186 ' + (y + 260) + ' 196 ' + (y + 420) + ' H0 Z" fill="' + SK1 + '" stroke="' + INK + '" stroke-width="5"/>' + P_("M90 " + (y + 90) + " q12 -16 6 -40 M130 " + (y + 320) + " q12 -16 6 -40 M70 " + (y + 250) + " q12 -16 6 -40", "#4a342a", 4.4); };
  S += pn(140, "#cfe2ea", sk(140) + stg(196, 345, 0.6, t, { w: 8 })) + tag("ناعمة وبساق", 470, 205, nk(u, 14, "ناعمة"), BLUE, 36) + tag("زايدة", 486, 470, nk(u, 14, "زايدة…"), OLIVE, 50);
  S += pn(560, "#f1dcc8", sk(560) + (u > b ? wartV(196, 750, 1.25 * pop((u - b) / 0.3), {}) : "")) + tag("خشنة ولازقة", 470, 625, (u - b - 0.05) / 0.3, "#8a6414", 36) + tag("سنطة", 486, 890, nk(u, 14, "سنطة."), ORANGE, 50);
  return S;
});
// 15: لو نزفت؟
shot(15, camMove([330, 560, 1.0], [360, 620, 1.2]), function (u, d, t) {
  var n = cue(15, "نزفت؟") - 0.2, k = (u - n) / 0.5, j = k > 0 ? 5 * Math.sin(t * 40) * clamp(1 - k) : 0;
  return tileW(t) + manT(300 + j, 400, 1.18, t, { mood: k > 0 ? "oh" : "worry", look: [14, 16], tag: { w: 2, red: clamp(k) * 0.6 }, over: G(85, 250, 0.55, bleed(0, 0, k, t, 110)) });
});
// 16: السلسلة، الموس، وبعدين الأوعية جواها
shot(16, function (u, d) { var a = cue(16, "أو") - 0.1, b = cue(16, "لأن") - 0.1; return u < a ? [lerp(330, 400, ease(u / a)), lerp(560, 600, ease(u / a)), lerp(1.1, 1.45, ease(u / a))] : u < b ? [350, 540, lerp(1.05, 1.15, (u - a) / (b - a))] : [lerp(400, 340, ease((u - b) / 1.2)), 540, lerp(1.2, 1.02, ease((u - b) / 1.2))]; }, function (u, d, t) {
  var a = cue(16, "أو") - 0.1, b = cue(16, "لأن") - 0.1, S;
  if (u < a) { var p = ease((u - cue(16, "سلسلة") + 0.1) / 0.5), pl = p * (0.8 + 0.2 * Math.sin(t * 8)); return tileW(t) + neckB(280, 600, 1.4, t, { chain: pl, tag: { w: 2, rot: -20 * pl, red: 0.8 * p } }) + ouch(432, 630, 84, t, p * 0.9); }
  if (u < b) { var v = u - a, q = ease(v / (b - a) * 1.25), hit = q > 0.55; S = skE(t, { bg: "#dfe9f2" }) + [0, 1, 2, 3, 4, 5].map(function (i) { return circle(240 + 14 * Math.sin(i * 3), 180 + i * 40 - (q > 0.3 ? 900 : 0), 26, WHT, false, 2.6); }).join("") + stg(250, 500, 0.75, t, { w: hit ? 7 : 2, sp: hit ? 14 : 2, red: hit ? 0.6 : 0 }); if (hit) S += bleed(268, 526, (v - (b - a) * 0.5) / 0.5, t, 240); return S + razorS(lerp(300, 318, q), lerp(120, 640, q), 1.0, 76) + tag("الموس", 480, 230, v / 0.3, BLUE, 44); }
  return secT(t, { glow: clamp((u - b) / 0.4), sp: 1.6, over: tag("أوعية دموية", 440, 860, nk(u, 16, "أوعية"), RED_, 46) });
});
// 17: اغسلها واضغط بشاش
shot(17, function (u, d) { var c = cue(17, "واضغط") - 0.15; return u < c ? [340, 540, lerp(1.0, 1.06, u / c)] : [340, lerp(530, 540, (u - c) / 2), lerp(1.04, 1.14, ease((u - c) / 1.4))]; }, function (u, d, t) {
  var c = cue(17, "واضغط") - 0.15, e = cue(17, "الدم"), S = skE(t, { bg: "#cfe7e8" }), i;
  if (u < c) { S += stg(250, 500, 0.72, t, { w: 6, sp: 9 }) + bleed(272, 528, 0.6 * (1 - u / c), t, 160) + shape("M330 20 H470 V110 C470 150 440 160 420 160 H360 V190 H300 V130 C300 100 330 100 330 60 Z", "#aeb9c2", true, 5); for (i = 0; i < 54; i++) { var q = wrap(t * 1.7 + hash(i), 0, 1); S += P_("M" + f(306 + hash(i + 9) * 48 + 50 * q * q * (hash(i + 3) - 0.3)) + " " + f(200 + 780 * q) + " v" + f(40 + 30 * q), i % 3 ? "#6fb6dc" : "#c9e9f7", 9); } return S + tag("مية", 480, 300, u / 0.3, BLUE, 50); }
  var v = u - c, k = ease(v / 0.5), pr = k * (0.5 + 0.5 * Math.sin(t * 4));
  S += stg(250, 490, 0.72, t, { w: 0, rot: 6 }) + G(lerp(620, 334 - 5 * pr, k), 514, 1.0, gauze(0, 0, 1, 0.5 + 0.5 * clamp(v / 1)), 4) + fing(lerp(820, 346 - 8 * pr, k), 520, 1.05, 8);
  return S + tag("شاش نضيف", 440, 300, nk(u, 17, "بشاش"), OLIVE, 46) + check(450, 800, nk(u, 17, "يقف."));
});
// 18: ممنوع: مقص، خيط، مادة كاوية
shot(18, camMove([320, 550, 1.0], [320, 550, 1.05]), function (u, d, t) {
  var S = plainW("#f1d5c8") + '<circle cx="320" cy="550" r="430" fill="#f8e6dc"/>', a = (u + 0.1) / 0.3, b = nk(u, 18, "تربطها"), c = nk(u, 18, "تحط"), x = function (X, Y, w) { return noX(X, Y, 122, (u - cue(18, w) - 0.05) / 0.3); };
  S += rnd(190, 260, 142, a, mskin() + stg(-32, 0, 0.42, t, { w: 3 }) + scis(30, 56, 0.52, 0 + 62, 0.5 + 0.5 * Math.sin(t * 9)), "#cfe2ea") + x(190, 260, "بمقص،");
  S += rnd(450, 520, 142, b, mskin() + stg(-32, -6, 0.5, t, { w: 3, red: 0.5, top: P_("M26 -26 C34 -10 34 14 24 30", INK, 17) + P_("M26 -26 C34 -10 34 14 24 30", RED_, 10) + P_("M26 -26 C10 -70 40 -96 70 -130 M26 -26 C0 -60 0 -90 -4 -130", INK, 10) + P_("M26 -26 C10 -70 40 -96 70 -130 M26 -26 C0 -60 0 -90 -4 -130", RED_, 5) }), "#cfe2ea") + x(450, 520, "بخيط،");
  S += rnd(190, 790, 142, c, mskin() + stg(-32, 20, 0.42, t, { w: 3, red: 0.7 }) + bottle(66, -40, 0.62, t).replace(/^<g transform="translate\(66 -40\)/, '<g transform="translate(74 -52) rotate(-118)') + [0, 1, 2].map(function (i) { var q = wrap(t * 1.2 + i / 3, 0, 1); return dropS(14 - 4 * i, -56 + 74 * q, 0.5, "#e2a52a"); }).join(""), "#cfe2ea") + x(190, 790, "كاوية.");
  return S + tag("مقص", 420, 250, nk(u, 18, "بمقص،"), RED_, 44) + tag("خيط", 205, 530, b - 0.3, RED_, 44) + tag("مادة كاوية", 455, 800, c - 0.3, RED_, 40);
});
// 19: نزيف، التهاب، علامة
shot(19, function (u, d) { var c = cue(19, "تسيب") - 0.25; return u < c ? [lerp(340, 330, u / c), 560, lerp(1.0, 1.1, u / c)] : [lerp(360, 400, ease((u - c) / 1)), 590, lerp(1.15, 1.4, ease((u - c) / 1))]; }, function (u, d, t) {
  var g = cue(19, "الجرح") - 0.2, c = cue(19, "تسيب") - 0.25, S = "", i;
  if (u >= c) return tileW(t) + neckB(270, 600, 1.4, t, { notag: 1, chain: 0, scar: 1, over: spotL(72, 27, 48, t, (u - c) / 0.3, 1).replace(/url\(#gR\)/g, "none") }) + tag("علامة", 470, 480, (u - c - 0.1) / 0.3, RED_, 42);
  S += bleed(338, 548, u / 0.6, t, 330); var inf = ease((u - g) / 0.6);
  if (inf > 0) for (i = 0; i < 9; i++) S += bac(lerp(760, 300 + (i * 97) % 250, ease((u - g - i * 0.05) / 0.7)) + 8 * Math.sin(t * 3 + i), 330 + (i * 83) % 400 + 8 * Math.cos(t * 2.6 + i), 0.95, 180 + 14 * Math.sin(t * 3 + i), t);
  return secT(t, { cut: 1, red: 0.9 * inf, sp: 1.5, over: S + tag("نزيف", 470, 240, nk(u, 19, "تنزف،") * (u < g ? 1 : 0), RED_, 52) + tag("التهاب", 470, 240, (u - g) / 0.3, "#4b7a24", 52) });
});
// 20: ممكن ماتكونش زايدة
shot(20, camMove([320, 540, 1.0], [330, 550, 1.1]), function (u, d, t) {
  var m = cue(20, "ماتكونش") - 0.1, k = ease((u - m) / 0.5), S = plainW("#f0d9c4") + '<rect x="-900" y="-900" width="2440" height="2900" fill="' + SK1 + '"/><rect x="-900" y="-900" width="2440" height="2900" fill="url(#hatch)" opacity=".6"/>', i;
  for (i = 0; i < 16; i++) S += P_("M" + f(hash(i) * 660) + " " + f(120 + hash(i + 20) * 900) + " q14 -18 6 -46", "#4a342a", 4.4); for (i = 0; i < 12; i++) S += circle(hash(i + 50) * 640, 100 + hash(i + 70) * 900, 4, SK3, false, 0);
  var x = lerp(190, 430, k), y = lerp(430, 620, k); S += stg(160, 420, 0.38, t, { w: 3 }) + mole(430, 620, 1.0, t);
  S += clipD("M" + f(x - 165) + " " + f(y) + " a165 165 0 1 0 330 0 a165 165 0 1 0 -330 0 Z", '<rect x="0" y="0" width="700" height="1100" fill="' + SK1 + '"/>' + (k < 0.5 ? stg(x - 74, y - 16, 0.78, t, { w: 3 }) : mole(x, y, 1.65, t))) + magn(x, y, 165, t);
  return S + tag("شبه الزايدة…", 440, 250, (u - 0.2) * (u < m ? 1 : 0) / 0.3, OLIVE, 42) + tag("حاجة تانية!", 250, 890, (u - m - 0.3) / 0.3, RED_, 50) + qMark(520, 330, (u - cue(20, "وإنت") + 0.1) / 0.3, t, 1.0);
});
// 21: اللون والحجم والشكل والنزيف، وبعدين الدكتور
shot(21, function (u, d) { var c = cue(21, "اكشف") - 0.12; return u < c ? [320, 550, lerp(1.0, 1.04, u / c)] : [320, 530, lerp(1.0, 1.08, (u - c) / 1.2)]; }, function (u, d, t) {
  var c = cue(21, "اكشف") - 0.12, S, W = ["لونها", "حجمها", "شكلها", "نزفت"]; if (u >= c) { var q = ease((u - c) / 0.5); return clinW(t) + manK(330, 430, 1.1, t, { doc: 1, mood: "calm", look: [-10, 12] }) + G(lerp(-300, 0, q), 0, 1, R(-60, 900, 420, 300, "none", 0) + magn(190, 800, 120, t) + clipD("M70 800 a120 120 0 1 0 240 0 a120 120 0 1 0 -240 0 Z", '<rect x="60" y="670" width="260" height="260" fill="' + SK1 + '"/>' + stg(142, 786, 0.54, t, { w: 3, dark: 0.6 })) + '<circle cx="190" cy="800" r="120" fill="none" stroke="#c3ccd2" stroke-width="13"/>') + tag("دكتور جلدية", 440, 940, (u - c - 0.1) / 0.3, OLIVE, 42); }
  var k = W.map(function (w) { return nk(u, 21, w); }), a = function (w, l) { return ease((u - cue(21, w) - 0.05) / (l || 0.5)); }; S = plainW("#f3dfb4") + '<circle cx="320" cy="550" r="430" fill="#f9ecd0"/>';
  S += rnd(170, 285, 130, k[0], mskin() + stg(-32, -10, 0.46, t, { w: 3, dark: a("لونها") }), "#cfe2ea", "لونها", "#6b3f2a", 42) + rnd(470, 285, 130, k[1], mskin() + stg(-32, -10 - 20 * a("حجمها"), 0.26 + 0.44 * a("حجمها"), t, { w: 3 }), "#cfe2ea", "حجمها", BLUE, 42);
  S += rnd(170, 715, 130, k[2], '<rect x="-200" y="-200" width="400" height="400" fill="' + SK1 + '"/>' + mole(0, 0, 0.5 + 0.55 * a("شكلها"), t, 0.2 + 1.6 * a("شكلها")), SK1, "شكلها", "#8a5230", 42) + rnd(470, 715, 130, k[3], mskin() + stg(-32, -34, 0.46, t, { w: 3, red: 0.4 }) + G(12, 14, 0.7, bleed(0, 0, a("نزفت"), t, 50)), "#cfe2ea", "نزفت", RED_, 42);
  return S;
});
// 22: التجميد، الكي، القص المعقم
shot(22, function (u, d) { var a = cue(22, "بالتجميد") - 0.15; return u < a ? [320, 540, lerp(1.0, 1.06, u / a)] : [340, 540, 1.03 + 0.05 * ease((u - a) / 2)]; }, function (u, d, t) {
  var a = cue(22, "بالتجميد") - 0.15, b = cue(22, "الكي") - 0.15, c = cue(22, "القص") - 0.15, S;
  if (u < a) return clinW(t) + manK(470, 430, 0.86, t, { doc: 1, mood: "smile", look: [-12, 10] }) + manT(165, 520, 0.84, t, { mood: u > 0.8 ? "smile" : "worry", look: [9, 2] });
  S = skE(t, { bg: "#dfeaec" });
  if (u < b) { var q = ease((u - a) / 0.5); return S + stg(250, 500, 0.75, t, { w: 1, cold: q }) + cryo(lerp(700, 398, q), lerp(440, 506, q), 1.1, t, q) + frost(329, 519, 46, q * 0.9) + tag("تجميد", 420, 270, q, BLUE, 52); }
  if (u < c) { var k = ease((u - b) / 0.35); return S + stg(250, 500, 0.75, t, { w: 1, dark: 0.25 * k }) + G(lerp(600, 276, k), lerp(380, 480, k), 1, shape("M0 0 L70 -14 L70 14 Z", "#dfe6ea", false, 4) + shape("M70 -24 H240 C256 -24 256 24 240 24 H70 Z", "#3f7fa8", true, 5) + P_("M248 0 C330 10 380 -60 460 -40", INK, 12), -30) + glowC(276, 480, 46 + 12 * Math.sin(t * 20), "gY", k) + sparkle(276, 480, t * 3, k, 6, 56) + [0, 1, 2].map(function (i) { var w = wrap(t * 0.9 + i / 3, 0, 1); return op(k * (1 - w) * 0.7, circle(300 + 16 * Math.sin(t * 3 + i), 440 - 160 * w, 14 + 20 * w, "#d5d9da", false, 0)); }).join("") + tag("كي", 440, 270, k, ORANGE, 56); }
  var v = ease((u - c) / 0.4), ct = ease((u - c - 0.55) / 0.3); S += ct > 0 ? E(250, 502, 9, 30, "#e88f80", 3) : "";
  return S + stg(250 + 150 * ct, 500 + 400 * ct * ct, 0.7, t, { w: 1, rot: 40 * ct }) + scis(lerp(560, 350, v), lerp(330, 436, v) + 0, 1.15, -38, 1 - ct) + tag("قص معقم", 450, 680, v, OLIVE, 48) + check(520, 800, (u - c - 0.5) / 0.3);
});
// 23: تسيبها ولا تكشف
shot(23, camMove([320, 540, 1.08], [320, 550, 1.0]), function (u, d, t) {
  var a = nk(u, 23, "تسيبها،"), b = nk(u, 23, "تكشف."), S = plainW("#cfe2ea") + '<circle cx="320" cy="480" r="430" fill="#e4f0f3"/>' + manT(320, 400 - 40 * ease(a), 1.0 - 0.06 * ease(a), t, { mood: u > cue(23, "بس") ? "smile" : "calm" });
  S += rnd(160, 800, 128, a, mskin() + stg(-32, -10, 0.45, t, { w: 5 }), "#dfe9d6") + check(70, 690, a - 0.4) + (a > 0.5 ? tag("سيبها", 160, 960, a - 0.4, OLIVE, 42) : "");
  S += rnd(480, 800, 128, b, '<rect x="-200" y="-200" width="400" height="400" fill="' + SK1 + '"/>' + mole(0, 0, 0.95, t), SK1) + (b > 0.5 ? tag("اكشف", 480, 960, b - 0.4, RED_, 42) + pbub(570, 690, b - 0.4, circle(0, 0, 46, RED_, false, 4) + P_("M0 -22 V6", "#fff", 11) + circle(0, 24, 6, "#fff", false, 0).replace('stroke="' + INK + '"', 'stroke="#fff"')) : "");
  return S;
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
