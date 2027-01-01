// ══ المشاهد (نفس ترتيب script.txt) ══
// 0: الدراع والكدمة بتكبر، وبعدين عدسة تشوف تحت الجلد
shot(0, function (u, d) { var c = cue(0, "وإيه") - 0.1, z = ease((u - c) / 0.8); return [lerp(320, 320, z), lerp(560, 600, z), lerp(lerp(0.95, 1.08, clamp(u / c)), 1.16, z)]; }, function (u, d, t) {
  var b = cue(0, "بيزرق"), c = cue(0, "وإيه") - 0.1, k = ease((u - b + 0.5) / 1.3), z = ease((u - c) / 0.6), S = plainW("#cfe2ea") + '<circle cx="320" cy="560" r="400" fill="#e4f0f3"/>';
  S += armB(320, 650, 1.02, 4, t, { k: 0.35 + 0.75 * k, c: 1, dot: 1 });
  if (u < c) S += qMark(520, 300, (u - b) / 0.3, t, 1.1);
  if (z > 0) { var x = lerp(760, 330, z) + 6 * Math.sin(t * 1.6), y = lerp(900, 640, z) + 5 * Math.cos(t * 1.9); S += clipD("M" + f(x - 190) + " " + f(y) + " a190 190 0 1 0 380 0 a190 190 0 1 0 -380 0 Z", '<g transform="translate(' + f(x - 330 * 0.66) + ' ' + f(y - 655 * 0.66) + ') scale(.66)">' + secB(t, { leak: 0.9, c: 0.35, hole: 1, jet: 1 }) + '</g>') + magn(x, y, 190, t); }
  return S;
});
// 1: في المعمل والأنبوبة بتتملي، وبعدين راجع البيت
shot(1, function (u, d) { var c = cue(1, "ورجعت") - 0.1; return u < c ? [320, lerp(540, 570, u / c), lerp(1, 1.1, u / c)] : [320, 540, lerp(1, 1.05, (u - c) / 1)]; }, function (u, d, t) {
  var c = cue(1, "ورجعت") - 0.1, v = cue(1, "سحبت"), S;
  if (u < c) { var k = ease((u - v + 0.7) / 0.5), q = clamp((u - v + 0.1) / 1.1);
    S = labW(t) + manN(290, 400, 0.92, t, { mood: u > v - 0.1 && u < v + 0.35 ? "worry" : "calm", look: [6, 14] });
    S += R(-200, 830, 1100, 500, "#e9eef0", 4.4, 10) + R(-200, 830, 1100, 26, "#9fb5bd", 0) + armB(330, 800, 0.84, 90, t, { sleeve: 190, in: E(0, 0, 60, 46, "#d8392e", 0, ' opacity="' + f(0.25 * k) + '"') });
    if (k > 0) S += G(lerp(200, 0, k), lerp(-160, 0, k), 1, clipD("M0 300 H512 V1100 H0 Z", ndl(334, 800, -42, q, t, 0.42))) + tubB(lerp(700, 520, k), lerp(430, 560, k), 0.95, 0.1 + 0.7 * q, 8, t);
    return S; }
  var w = u - c; S = homeW(t) + G(0, 9 * Math.abs(Math.sin(w * 6)), 1, manN(lerp(470, 250, ease(w / 0.8)), 470, 1.0, t, { mood: "smile", look: [-4, 2] }));
  return S;
});
// 2: تاني يوم: بيبص على دراعه ويتخض
shot(2, function (u, d) { var a = cue(2, "لقيت"), k = ease((u - a) / 0.4); return [320, lerp(540, 590, k), lerp(1.0, 1.14, k)]; }, function (u, d, t) {
  var a = cue(2, "لقيت") + 0.05, oh = u > a, k = ease(u / 0.6), j = oh ? Math.sin(t * 40) * 6 * clamp(1 - (u - a) / 0.5) : 0;
  var S = plainW("#f3dfb4") + sunS(540, 250, 54, t) + '<circle cx="300" cy="520" r="360" fill="#f9ecd0"/>' + manN(290 + j, 400, 0.98, t, { mood: oh ? "oh" : "calm", look: [10, 16] });
  S += G(j, lerp(260, 0, k), 1, armB(330, 800, 1.0, 84, t, { sleeve: 200, k: ease((u - a + 0.1) / 0.4) * 0.95, c: 1, dot: 1 }));
  if (oh) S += ouch(330, 800, 200, t, clamp((u - a) / 0.1) * clamp((1.1 - (u - a)) / 0.3));
  return S;
});
// 3: الدم جه منين والإبرة خرجت؟
shot(3, camMove([320, 560, 1.0], [320, 570, 1.1]), function (u, d, t) {
  var n = cue(3, "والإبرة"), k = ease((u - n + 0.2) / 0.5), S = plainW("#d9d3e6") + '<circle cx="320" cy="600" r="400" fill="#e9e4f1"/>' + armB(270, 690, 1.1, -5, t, { k: 1 + 0.05 * Math.sin(t * 6), c: 1, dot: 1 });
  S += qMark(150, 330, (u - cue(3, "جه") + 0.1) / 0.3, t, 1.15);
  if (k > 0) S += G(lerp(-190, 80 + 14 * Math.sin(t * 3), k), lerp(150, -10, k), 1, ndl(330, 560, -48, 0, t, 0.62)) + P_("M330 640 q40 -30 46 -74 M300 610 q34 -26 42 -66", "#7f6f9a", 7, ' opacity="' + f(k) + '"');
  return S;
});
// 4: الإبرة على الكوع، وبعدين من الجلد للوريد
shot(4, function (u, d) { var c = cue(4, "بتعدي") - 0.1; if (u < c) return [320, 590, lerp(1, 1.2, u / c)]; var k = ease((u - c) / 3.2); return [lerp(380, 325, k), lerp(480, 590, k), lerp(1.16, 1.0, k)]; }, function (u, d, t) {
  var c = cue(4, "بتعدي") - 0.1, S;
  if (u < c) { var q = ease(u / c); S = plainW("#cfe2ea") + '<circle cx="320" cy="560" r="400" fill="#e4f0f3"/>' + armB(300, 650, 1.1, 0, t, {}) + ndl(lerp(430, 306, q), lerp(500, 646, q), -50, 0, t, 0.6); return S; }
  var v = cue(4, "وتدخل"), e = ease((u - c) / (v - c)) * 0.42 + 0.58 * ease((u - v) / 0.7), a = -72 * Math.PI / 180, out = 470 * (1 - e);
  S = secB(t, { hole: clamp((e - 0.72) * 9) * 0.7, ch: clamp(e * 2 - 0.2) * 0.6, over: "" });
  S += ndl(NTX + Math.cos(a) * -0 + Math.cos(-a) * out * 1, NTY + Math.sin(a) * out, -72, 0, t, 1);
  S += tag("الجلد", 190, 462, nk(u, 4, "الجلد"), "#a2492f", 38) + tag("الوريد", 510, 880, nk(u, 4, "وريد"), RED_, 42);
  return S;
});
// 5: الدم بيطلع في الإبرة للأنبوبة وبعدين تخرج
shot(5, function (u, d) { var k = ease(u / 1.6), z = ease((u - cue(5, "والإبرة")) / 0.8); return [325, 590, lerp(1.0, 1.06, k) - 0.03 * z]; }, function (u, d, t) {
  var x = cue(5, "تخرج") - 0.15, e = ease((u - x) / 0.8), fl = clamp(u / 1.1), a = -72 * Math.PI / 180, out = 560 * e;
  var S = secB(t, { hole: 0.7, ch: 0.6, sp: 150 }), i;
  if (e < 0.1) for (i = 0; i < 7; i++) { var q = wrap(t * 1.3 + i / 7, 0, 1); S += rb(lerp(120 + (i % 3) * 30, NTX + 14, q), lerp(780 + (i * 47) % 130, NTY - 12, q), 21 * (1 - 0.5 * q), t * 200 + i * 50, 0); }
  S += ndl(NTX + Math.cos(a) * out, NTY + Math.sin(a) * out, -72, fl, t, 1);
  return S + pbub(140, 290, (u - 0.1) / 0.3, lens(0, 0, 112, tubB(0, 14, 0.92, 0.1 + 0.8 * clamp((u - 0.5) / (x - 0.5)), 8, t), "#d9e8ec"));
});
// 6: الخرم الصغير في جدار الوريد
shot(6, function (u, d) { var k = ease((u - 0.3) / 1.4); return [lerp(325, HOX, k), lerp(590, 680, k), lerp(1.0, 1.45, k)]; }, function (u, d, t) {
  var h = cue(6, "خرم"), p = (u - h + 0.1) / 0.3, r = 62 + 6 * Math.sin(t * 7), S = secB(t, { hole: 0.75, ch: 0.65, sp: 90 });
  if (p > 0) S += op(clamp(p), '<circle cx="' + HOX + '" cy="' + (VT + 17) + '" r="' + f(r) + '" fill="none" stroke="' + INK + '" stroke-width="12"/><circle cx="' + HOX + '" cy="' + (VT + 17) + '" r="' + f(r) + '" fill="none" stroke="#ffd23f" stroke-width="7"/>');
  return S + tag("خرم صغير", HOX, 560, p, RED_, 40);
});
// 7: القطنة والضغط
shot(7, function (u, d) { var k = ease((u - cue(7, "اضغط") + 0.4) / 0.7); return [320, lerp(570, 590, k), lerp(1.0, 1.12, k)]; }, function (u, d, t) {
  var c = cue(7, "قطنة،"), p = cue(7, "اضغط"), k = ease((u - c + 0.5) / 0.5), q = ease((u - p + 0.45) / 0.5), pr = q * (0.55 + 0.12 * Math.sin(t * 5));
  var S = plainW("#cfe2ea") + '<circle cx="320" cy="560" r="400" fill="#e4f0f3"/>' + armB(300, 680, 1.15, 0, t, { dot: 1 });
  if (k > 0) S += E(308, 700, 104 * k, 74 * k, "#a8664a", 0, ' opacity=".35"') + cot(302, lerp(330, 680, k), 1.05, pr, 0.5 * clamp((u - c) / 0.8));
  if (q > 0) S += fing(lerp(560, 300, q), lerp(560, 668 + 6 * pr, q), 1.0, -24);
  if (u > p) S += [0, 1].map(function (i) { var w = wrap(t * 0.9 + i / 2, 0, 1); return '<ellipse cx="302" cy="682" rx="' + f(110 + 90 * w) + '" ry="' + f(76 + 62 * w) + '" fill="none" stroke="' + ORANGE + '" stroke-width="6" opacity="' + f(0.8 * (1 - w)) + '"/>'; }).join("");
  return S;
});
// 8: الضغط بيقفل الخرم والصفايح تسده
shot(8, function (u, d) { var k = ease((u - cue(8, "لحد") + 0.2) / 1.2); return [lerp(330, HOX, k), lerp(560, 660, k), lerp(1.0, 1.28, k)]; }, function (u, d, t) {
  var c = cue(8, "الخرم،"), pl = cue(8, "الصفايح"), pr = ease(u / 0.5), h = lerp(0.75, 0.28, ease((u - c + 0.7) / 0.8)), k = clamp((u - pl + 0.5) / 2.0);
  var S = secB(t, { press: pr, px: 375, hole: h, ch: 0.5 * (1 - ease(u / 1.2)), plug: k > 0 ? k : 0, net: clamp((u - cue(8, "وتسده.") + 0.1) / 0.3), sp: 90 });
  S += fing(385, 340 + 24 * pr, 1.15, -76) + cot(378, 376 + 24 * pr, 1.25, 0.75 * pr, 0.3);
  return S + tag("صفايح دموية", 420, 850, nk(u, 8, "الصفايح"), "#8a6414", 36) + check(470, 715, nk(u, 8, "وتسده.") - 0.5);
});
// 9: شلت إيدك بدري: الدم بيتسرب
shot(9, function (u, d) { var c = cue(9, "الدم") - 0.1; if (u < c) return [320, 590, lerp(1.0, 1.06, u / c)]; var k = ease((u - c) / 2); return [330, lerp(660, 620, k), lerp(1.3, 1.02, k)]; }, function (u, d, t) {
  var c = cue(9, "الدم") - 0.1, w = cue(9, "وشلت"), S;
  if (u < c) { var q = ease((u - w + 0.05) / 0.5); S = plainW("#cfe2ea") + '<circle cx="320" cy="560" r="400" fill="#e4f0f3"/>' + armB(300, 690, 1.15, 0, t, { dot: 1, k: 0.28 * q, c: 0.4 }) + cot(lerp(302, 420, q), lerp(690, 560, q), 1.05, 0.55 * (1 - q), 0.6) + fing(lerp(300, 440, q), lerp(676, 548, q), 1.0, -24); return S + pbub(112, 330, u / 0.3, clockC(0, 0, 78, 0.1 * clamp(u / w), t) + T("ثواني!", 0, 122, 36, RED_, 900)); }
  var v = u - c; S = secB(t, { hole: 0.85, ch: 0.35, leak: clamp(v / 2.1), jet: clamp(v / 0.2), c: 0 });
  return S;
});
// 10: الدم المحبوس هو الكدمة
shot(10, function (u, d) { var c = cue(10, "هو") - 0.15; if (u < c) return [330, 610, lerp(1.02, 1.1, u / c)]; return [320, 590, lerp(1.2, 1.0, ease((u - c) / 0.9))]; }, function (u, d, t) {
  var c = cue(10, "هو") - 0.15; if (u < c) return secB(t, { hole: 0.3, leak: 1, c: clamp((u - 0.2) / (c - 0.3)), eyes: 1 });
  var v = u - c, S = plainW("#d9d3e6") + '<circle cx="320" cy="600" r="400" fill="#e9e4f1"/>' + armB(250, 720, 1.05, -4, t, { k: 1.05 + 0.04 * Math.sin(t * 6), c: 1, dot: 1 });
  S += op(clamp((v - 0.2) / 0.3), P_("M300 660 L410 470", INK, 9) + P_("M300 660 L410 470", "#f3d9b4", 4)) + pbub(455, 385, (v - 0.15) / 0.3, lens(0, 0, 142, '<g transform="translate(-165 -322) scale(.5)">' + secB(t, { leak: 1, c: 1, hole: 0.2 }) + '</g>', "#d3e6ee"));
  return S;
});
// 11: الغلطة: يتني دراعه على القطنة
shot(11, function (u, d) { var k = ease((u - cue(11, "تتني") + 0.2) / 0.9); return [lerp(320, 340, k), lerp(540, 580, k), lerp(1.0, 1.12, k)]; }, function (u, d, t) {
  var a = cue(11, "تتني") - 0.1, k = ease((u - a) / 0.7), x = cue(11, "القطنة") + 0.1;
  var S = labW(t) + manN(250, 390, 0.94, t, { mood: u > x ? "worry" : "calm", look: [10, 16] });
  S += bendA(330, 830, 0.92, -138 * k + 3 * Math.sin(t * 3) * k, t, cot(30, lerp(-74, -84, k), 0.72, 0.5 * k, 0.5)) + (u > x ? glowC(350, 780, 150 + 10 * Math.sin(t * 7), "gR", 0.55) : "");
  return S + noX(350, 740, 150, (u - x - 0.05) / 0.3);
});
// 12: التنية: الضغط مش على الخرم والدم يتسرب أكتر
shot(12, function (u, d) { var k = ease((u - cue(12, "فالدم") + 0.3) / 1.0); return [330, lerp(560, 620, k), lerp(1.0, 1.12, k)]; }, function (u, d, t) {
  var m = cue(12, "مش"), fl = cue(12, "فالدم") - 0.3, sh = ease((u - cue(12, "تخلي")) / 0.7), px = lerp(372, 560, sh), lk = 0.2 + 0.22 * clamp(u / fl) + 0.6 * ease((u - fl) / 1.3);
  var S = secB(t, { press: 0.8, px: px, hole: 0.5 + 0.5 * sh, ch: 0.5 * sh, leak: lk, jet: clamp(sh), c: 0.15 });
  S += G(px + 4, 396, 1, cot(0, 0, 1.15, 0.5, 0.5), lerp(0, 14, sh));
  S += pbub(180, 295, u / 0.3, lens(0, 0, 112, labW(t).replace(/<defs>.*?<\/defs>/g, "") + bendA(44, 52, 0.36, -138 + 4 * Math.sin(t * 3), t, cot(30, -84, 0.72, 0.5)), "#cfdfe4"));
  if (u > m && u < fl + 0.6) S += op(clamp((u - m) / 0.2), P_("M" + (HOX + 6) + " 560 V650", INK, 18) + P_("M" + (HOX + 6) + " 560 V650", "#ffd23f", 11) + P_("M" + (HOX - 22) + " 622 L" + (HOX + 6) + " 656 L" + (HOX + 34) + " 622", INK, 18) + P_("M" + (HOX - 22) + " 622 L" + (HOX + 6) + " 656 L" + (HOX + 34) + " 622", "#ffd23f", 11)) + tag("مفيش ضغط هنا", 300, 520, (u - m) / 0.3, RED_, 36);
  return S;
});
// 13: الصح: دراع مفرود وضغط من غير دعك
shot(13, camMove([320, 560, 1.0], [320, 560, 1.06]), function (u, d, t) {
  var p = cue(13, "وتضغط"), r = cue(13, "غير"), m = cue(13, "دقيقتين"), st = ease(u / 0.9), q = ease((u - p + 0.3) / 0.5);
  var S = plainW("#dfe9d6") + '<circle cx="320" cy="560" r="400" fill="#eef4e8"/>' + bendA(300, 690, 1.0, lerp(-120, 0, st), t, cot(20, -76, 0.86, 0.5 * q, 0.3));
  if (q > 0) S += fing(324, lerp(330, 604, q) + 4 * Math.sin(t * 4), 1.0, -78);
  S += check(110, 330, (u - 0.8) / 0.3);
  if (u > r - 0.15 && u < m) S += op(clamp((u - r + 0.15) / 0.2), P_("M160 860 C220 820 420 820 480 860 M160 860 l10 -36 M160 860 l38 2 M480 860 l-10 -36 M480 860 l-38 2", INK, 13) + P_("M160 860 C220 820 420 820 480 860 M160 860 l10 -36 M160 860 l38 2 M480 860 l-10 -36 M480 860 l-38 2", "#d98c3a", 7)) + noX(320, 850, 66, (u - r - 0.05) / 0.3);
  if (u > m - 0.15) S += pbub(150, 560, (u - m + 0.15) / 0.3, "") + pbub(190, 880, (u - m + 0.15) / 0.3, clockC(-40, 0, 84, wrap((u - m) * 0.35, 0, 1), t)) + tag("٢ – ٥ دقايق", 420, 880, (u - m) / 0.3, OLIVE, 44);
  return S;
});
// 14: دوا السيولة: اضغط أطول
shot(14, camMove([320, 550, 1.0], [320, 550, 1.06]), function (u, d, t) {
  var b = ease((u + 0.25) / 0.45), w = cue(14, "اضغط"), q = clamp((u - w) / 1.1), S = plainW("#f0e3cf") + '<circle cx="320" cy="480" r="330" fill="#f8efdf"/>', i;
  S += G(lerp(-240, 200, b), 440, 1.25, shape("M-90 -60 L60 -60 L60 120 L-90 120 Z", "#fffdf6", true, 4.4) + shape("M60 -60 L96 -88 L96 92 L60 120 Z", "#d9d2c0", false, 4.4) + shape("M-90 -60 L-54 -88 L96 -88 L60 -60 Z", "#efe8d6", false, 4.4) + R(-90, 20, 150, 44, RED_, 3) + T("سيولة", -15, 6, 46, INK, 900) + G(-15, 92, 0.5, dropS(0, -10, 1, "#d8342f")), -4);
  for (i = 0; i < 4; i++) S += G(lerp(-290, 150, b) + i * 64, 640 + 10 * Math.sin(i * 2), 1, circle(0, 0, 25, i % 2 ? "#f4b8a8" : "#fffdf6", false, 4) + P_("M-15 0 H15", INK, 3), i * 30);
  S += pbub(455, 430, (u - w + 0.25) / 0.3, clockC(0, 0, 118, wrap(0.1 + 0.85 * q, 0, 1), t));
  S += op(clamp((u - w + 0.25) / 0.2), R(90, 800, 460, 54, "#fffdf6", 4.4, 27) + R(96, 806, lerp(44, 448, ease(q)), 42, mix("#d98c3a", OLIVE, q), 0, 21)) + tag("أطول", 320, 920, nk(u, 14, "أطول."), OLIVE, 46);
  return S;
});
// 15: والدم اللي اتسرب؟
shot(15, camMove([330, 600, 1.02], [330, 615, 1.22]), function (u, d, t) { return secB(t, { leak: 1, c: 1, eyes: 1, sp: 90, over: qMark(330, 300, nk(u, 15, "بيروح"), t, 1.2) }); });
// 16: خلايا التنضيف بتبلع وتكسر
shot(16, function (u, d) { var k = ease((u - cue(16, "تبلع") + 0.3) / 1.2); return [330, lerp(600, 622, k), lerp(1.0, 1.24, k)]; }, function (u, d, t) {
  var a = cue(16, "خلايا") - 0.95, e = cue(16, "تبلع") - 0.1, br = cue(16, "وتكسره"), S = "", i, M = [[110, 596, -260], [225, 652, -300], [335, 590, 900], [445, 650, 860], [560, 600, 940]];
  M.forEach(function (m, k) { var q = ease((u - a - k * 0.16) / 0.9); if (q <= 0) return; var x = lerp(m[2], m[0], q) + 16 * Math.sin(t * 1.4 + k), y = m[1] + 9 * Math.cos(t * 1.7 + k); S += wbcF(x, y, 1.22, t, k, u > e ? "bite" : "calm", 3); if (u > br) for (i = 0; i < 4; i++) { var w = wrap(t * 0.9 + i / 4 + k * 0.17, 0, 1), an = i * 1.7 + k; S += op(1 - w, rb(x + Math.cos(an) * (40 + 70 * w), y + Math.sin(an) * (36 + 50 * w), 8, i * 80, 1)); } });
  return secB(t, { leak: 1, c: 1, sp: 90, eat: 0.5 * clamp((u - e) / 2.4), mid: S, over: tag("خلايا تنضيف", 330, 300, nk(u, 16, "خلايا"), BLUE, 42) });
});
// 17: اللون بيتغير: بنفسجي، أخضر، أصفر
function colAt(u) { var g = cue(17, "لأخضر،") - 0.2, y = cue(17, "لأصفر.") - 0.15; return 1 + 0.999 * ease((u - g) / 0.45) + ease((u - y) / 0.4); }
shot(17, camMove([330, 590, 1.0], [330, 580, 1.06]), function (u, d, t) {
  var c = colAt(u), S = "", M = [[120, 610], [330, 650], [545, 605]];
  M.forEach(function (m, k) { S += wbcF(m[0] + 18 * Math.sin(t * 1.3 + k * 2), m[1] + 10 * Math.cos(t * 1.6 + k), 1.1, t, k, "bite", 3); });
  var ph = u > cue(17, "لأصفر.") - 0.1 ? 2 : u > cue(17, "لأخضر،") - 0.1 ? 1 : 0, tk = u > cue(17, "بنفسجي،") - 0.1;
  return secB(t, { leak: 1, c: Math.min(2.999, c), sp: 90, eat: 0.3, mid: S }) + pbub(450, 290, (u - 0.2) / 0.3, lens(0, 0, 128, armB(0, 0, 0.92, 0, t, { k: 1, c: Math.min(2.999, c) }), "#e4f0f3")) + (tk ? tag(["بنفسجي", "أخضر", "أصفر"][ph], 170, 290, (u - cue(17, ["بنفسجي،", "لأخضر،", "لأصفر."][ph]) + 0.1) / 0.25, ["#6d2a63", "#4b7a24", "#a17f18"][ph], 46) : "");
});
// 18: الكدمة اصفرت = بتخف
shot(18, camMove([320, 600, 1.12], [320, 540, 1.0]), function (u, d, t) {
  var S = plainW("#e3ead4") + '<circle cx="300" cy="500" r="370" fill="#f0f4e4"/>' + manN(290, 400, 0.98, t, { mood: u > cue(18, "ده") ? "smile" : "calm", look: [10, 16] }) + armB(330, 800, 1.0, 84, t, { sleeve: 200, k: 0.95, c: 2.99 });
  return S + check(540, 300, nk(u, 18, "بتخف.")) + sparkle(330, 800, t, nk(u, 18, "بتخف."), 7, 200);
});
// 19: أسبوعين وتختفي
shot(19, camMove([320, 560, 1.0], [320, 570, 1.08]), function (u, d, t) {
  var g = cue(19, "بتختفي"), n = Math.round(lerp(1, 14, ease((u - 0.2) / (g - 0.1)))), a = 1 - ease((u - g + 0.5) / 1.0), c = lerp(1, 2.99, clamp(u / (g - 0.4)));
  return plainW("#cfe2ea") + '<circle cx="320" cy="560" r="400" fill="#e4f0f3"/>' + armB(250, 690, 1.1, -4, t, { k: 0.95, c: c, ba: a }) + calW(490, 360, 1.15, "يوم", ar(n), (u - 0.05) / 0.3, n < 14 ? wrap(u * 7, 0, 1) : 0) + sparkle(255, 690, t, (u - g - 0.3) / 0.3, 8, 190);
});
// 20: علامات الخطر ثم الدكتور
shot(20, function (u, d) { var c = cue(20, "روح") - 0.1; return u < c ? [320, 550, lerp(1, 1.04, u / c)] : [320, 530, lerp(1.0, 1.08, (u - c) / 1)]; }, function (u, d, t) {
  var c = cue(20, "روح") - 0.1, S; if (u >= c) return labW(t) + shape("M520 176 h40 v40 h40 v40 h-40 v40 h-40 v-40 h-40 v-40 h40 Z", RED_, false, 4) + manK(300, 460, 1.14, t, { doc: 1, mood: "calm", look: [6, 10] }) + armB(560, 860, 0.8, -72, t, { k: 1, c: 1, sleeve: 260 });
  var a = nk(u, 20, "الورم"), b = nk(u, 20, "الوجع"), e = nk(u, 20, "إيدك"), gr = ease((u - cue(20, "الورم")) / 1.0); S = plainW("#f1d5c8") + '<circle cx="320" cy="560" r="420" fill="#f8e6dc"/>';
  S += pbub(180, 350, a, lens(0, 0, 140, armB(0, 0, 0.9, 0, t, { k: 0.8 + 0.5 * gr, c: 1, top: '<ellipse cx="0" cy="0" rx="' + f(40 + 66 * gr) + '" ry="' + f(46 + 74 * gr) + '" fill="#d98a72" stroke="' + INK + '" stroke-width="4"/>' + bru(0, 0, 0.5 + 0.4 * gr, 1, 1, 1) + P_("M-34 -40 q16 -22 44 -20", "#f9d9c8", 9) }), "#e4f0f3")) + tag("ورم بيكبر", 180, 530, a - 0.4, RED_, 36);
  S += pbub(465, 480, b, lens(0, 0, 140, manN(0, 30, 0.58, t, { mood: "ow" }), "#f3dfb4")) + tag("وجع شديد", 465, 660, b - 0.4, RED_, 36);
  if (e > 0) S += pbub(200, 750, e, lens(0, 0, 150, handO(10, 70, 0.52, t, { glow: 0.5 }) + [[-126, 20], [-52, -72], [0, -98], [52, -70], [96, -24]].map(function (p, i) { return G(p[0], p[1], 0.7 + 0.3 * Math.sin(t * 9 + i), star(0, 0, 21, "#ffd23f", 0)); }).join(""), "#dbe8ea")) + tag("تنميل", 200, 940, e - 0.4, RED_, 38);
  return S;
});
// 21: مش بيرمي كل الدم
shot(21, function (u, d) { var k = ease((u - cue(21, "مش") + 0.2) / 0.8); return [320, 560, lerp(1.0, 1.1, k)]; }, function (u, d, t) {
  var m = cue(21, "مش"), S = defsN() + bgCol("#e58d79") + '<rect x="-900" y="-900" width="2440" height="2900" fill="url(#hatch)" opacity=".3"/>', i; for (i = 0; i < 34; i++) S += P_("M" + f(hash(i) * 760 - 60) + " " + f(hash(i + 50) * 1000 + 60) + " q26 -14 52 2", i % 2 ? "#cf6f5e" : "#f4b3a2", 5);
  var q = ease((u - 0.1) / 0.6); S += wbcF(250, lerp(1150, 520, q) + 8 * Math.sin(t * 2), 3.5, t, 1, "calm", 5);
  for (i = 0; i < 6; i++) { var an = i * 1.05 + t * 0.5; S += rb(250 + Math.cos(an) * 220, 520 + Math.sin(an) * 205, 24 * q, t * 60 + i * 50, 1.2); }
  S += G(500, 850, lerp(0, 1.25, pop((u - m + 0.5) / 0.3)), shape("M-76 -60 L-58 110 H58 L76 -60 Z", "#8fa3ab", true, 4.6) + R(-90, -88, 180, 30, "#a9bbc2", 4.4, 8) + R(-26, -108, 52, 22, "#a9bbc2", 4, 6) + P_("M-34 -36 L-26 88 M0 -36 V88 M34 -36 L26 88", "#5f727a", 6)) + noX(500, 860, 130, (u - m - 0.05) / 0.3);
  return S;
});
// 22: الحديد بيروح نخاع العضم ويطلع دم جديد
function feB(x, y, s, t) { return glowC(x, y, 110 * s + 8 * Math.sin(t * 6), "gY", 0.95) + G(x, y, s, circle(0, 0, 42, "#aab4ba", false, 4.4) + E(-14, -16, 14, 9, "#f4f8fa", 0) + T("حديد", 0, 11, 29, INK, 900)); }
shot(22, function (u, d) { var c = cue(22, "ويصنع") - 0.2; if (u < c) return [320, 560, lerp(1.0, 1.12, u / c)]; return [320, lerp(560, 540, ease((u - c) / 1.6)), lerp(1.0, 1.08, ease((u - c) / 1.6))]; }, function (u, d, t) {
  var c = cue(22, "ويصنع") - 0.2, S = defsN() + bgCol("#e58d79") + '<rect x="-900" y="-900" width="2440" height="2900" fill="url(#hatch)" opacity=".3"/>', i;
  if (u < c) { for (i = 0; i < 34; i++) S += P_("M" + f(hash(i) * 760 - 60) + " " + f(hash(i + 50) * 1000 + 60) + " q26 -14 52 2", i % 2 ? "#cf6f5e" : "#f4b3a2", 5); var k = ease((u - cue(22, "بياخد")) / 0.9); return S + wbcF(210, 700, 3.0, t, 1, "calm", 7) + (k > 0 ? feB(lerp(230, 430, k), lerp(720, 420, k) - 60 * Math.sin(k * 3.14), 0.4 + 1.5 * k, t) + sparkle(430, 420, t, clamp((k - 0.8) * 5), 7, 150) : ""); }
  var v = u - c, q = ease(v / 0.6), BN = "M40 1200 L70 760 C60 640 -40 600 -20 480 C0 380 130 360 200 420 C250 462 390 462 440 420 C510 360 640 380 660 480 C680 600 580 640 570 760 L600 1200 Z", IN = "M130 1200 L150 760 C146 690 110 620 130 560 C160 510 480 510 510 560 C530 620 494 690 490 760 L510 1200 Z";
  S += shape(BN, "#f6ecd2", true, 5) + shape(IN, "#b9473f", false, 4.4); for (i = 0; i < 44; i++) S += circle(178 + ((i * 0.618) % 1) * 284, 592 + i * 9.6, 13 + 11 * hash(i + 9), i % 3 ? "#d9736a" : "#f0cd78", false, 2.6);
  if (q < 1) S += feB(lerp(430, 320, q), lerp(260, 700, q), 1.2 * (1 - 0.5 * q), t); else S += glowC(320, 720, 190 + 14 * Math.sin(t * 6), "gY", 0.8);
  for (i = 0; i < 9; i++) { var w = (v - 0.5 - i * 0.13) / 0.9; if (w <= 0) continue; w = ease(w); var tx = [130, 320, 510, 90, 250, 410, 560, 190, 450][i], ty = [300, 250, 300, 430, 390, 400, 440, 540, 540][i]; S += rb(lerp(320, tx, w) + 7 * Math.sin(t * 2 + i), lerp(740, ty, w) + 9 * Math.cos(t * 2.3 + i), 50 * w, 0, 0, 2.5); }
  return S + tag("نخاع العضم", 320, 950, (v - 0.15) / 0.3, "#8a6414", 34) + tag("دم جديد!", 320, 850, nk(u, 22, "دم"), RED_, 54);
});
// 23: المتابعة
shot(23, camMove([320, 540, 1.0], [320, 530, 1.05]), function (u, d, t) {
  var lk = cue(23, "لايك") - 0.15, tap = cue(23, "وتابعنا") + 0.15, pr = u > tap, s = paper() + pageCard(t, pr, pop((u - 0.05) / 0.35)), hp = ease((u - tap + 0.6) / 0.5) - ease((u - tap - 0.3) / 0.6), hx = lerp(620, 470, hp), hy = lerp(900, 670, hp) + (Math.abs(u - tap) < 0.1 ? 8 : 0);
  if (hp > 0.01) s += hand(hx, hy, 1.1, -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap) / 0.3), 6, 170);
  s += likeIcon(130, 890, (u - lk) / 0.3, t);
  for (var i = 0; i < 3; i++) { var q = wrap(t * 0.7 + i / 3, 0, 1); s += op(ease((u - lk) / 0.3) * (1 - q), heart(130 + (i - 1) * 40, 830 - q * 120, 0.5, "#e0424b")); }
  return s;
});
