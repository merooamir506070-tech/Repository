// ══ المشاهد (نفس ترتيب script.txt) ══
// 0: الزوجين بيقربوا، قلب يغطي، والساعة بتعد، وبعدين المخ والجسم
shot(0, function (u, d) { var k = ease(u / 1.4); return [320, lerp(540, 520, k), lerp(0.96, 1.08, k)]; }, function (u, d, t) {
  var k = ease((u + 0.3) / 1.0), h = (u - cue(0, "البوسة") + 0.35) / 0.35, e = cue(0, "المخ"), g = cue(0, "والجسم");
  var S = bgK("#f3d3cf", "#f9e6e0") + pair(320, 620, 0.98, lerp(240, 0, k), t, { shut: u > 0.5, rot: 2 }) + hearts(320, 520, t, 7, 360, 260, clamp(h));
  S += pbub(320, 600, h, hrt(0, 0, 1.25 + 0.05 * Math.sin(t * 6)));
  S += sw(320, 265, 0.78, t, { f: u / 4, n: Math.floor(u) + 1 });
  S += pbub(118, 330, (u - e + 0.15) / 0.3, lens(0, 0, 84, brainK(0, 6, 0.36, t, {}), "#fbe9d8")) + pbub(522, 330, (u - g + 0.15) / 0.3, lens(0, 0, 84, hrt(0, 6, 0.5 + 0.05 * Math.sin(t * 9), "#b3232a") + P_("M-80 40 h40 l12 -26 l16 46 l14 -30 h78", "#2a2622", 6), "#fbe9d8"));
  return S;
});
// 1: الساعة بتوصل لستة وهرمون الحب يطلع
shot(1, camMove([320, 530, 0.98], [320, 540, 1.1]), function (u, d, t) {
  var s = cue(1, "ست"), h = cue(1, "هرمون"), n = Math.min(6, 1 + Math.floor(u / (cue(1, "بالظبط") - 0.1) * 5)), k = clamp((u - h + 0.2) / 0.4);
  var S = bgK("#f6dcc0", "#fbecd8") + hearts(320, 640, t, 12, 620, 520, k) + (u > h ? ouch(320, 560, 330, t, k) : "") + sw(320, 590, 1.35 + 0.03 * Math.sin(t * 8), t, { f: n / 6.001, n: n });
  S += (u < h - 0.1 ? bubble1(190, 215, "لازم!", (u - cue(1, "لازم") + 0.1) / 0.3) : "") + tag("٦ ثواني بالظبط", 380, 880, (u - s + 0.1) / 0.3, RED_, 46) + tag("هرمون الحب", 320, 205, (u - h + 0.1) / 0.3, PINK, 46);
  return S;
});
function bubble1(x, y, txt, k) { return pbub(x, y, k, shape("M-110 -56 H110 Q130 -56 130 -36 V36 Q130 56 110 56 H-10 L-50 96 L-44 56 H-110 Q-130 56 -130 36 V-36 Q-130 -56 -110 -56 Z", "#fffdf6", false, 4.4) + T(txt, 0, 20, 58, INK, 900)); }
// 2: الرقم جه منين
shot(2, camPush(320, 540, 1, 1.12), function (u, d, t) {
  var S = bgK("#d9d3e6", "#e9e4f1"), i; for (i = 0; i < 6; i++) { var a = i / 6 * 6.283 + t * 0.7; S += qMark(320 + 235 * Math.cos(a), 560 + 300 * Math.sin(a), (u + 0.2 - i * 0.08) / 0.3, t + i, 0.9); }
  return S + GB(320, 560, 1, circle(8, 10, 170, INK, false, 0) + circle(0, 0, 170, "#fdf9ee", false, 7) + T("٦", 0, 92, 270, RED_, 900), 7 * Math.sin(t * 5));
});
// 3: الشفايف تتلامس، وبعدين الأعصاب للمخ
shot(3, function (u, d) { var c = cue(3, "آلاف") - 0.1; if (u < c) return [320, 590, lerp(1.0, 1.25, ease(u / c))]; return [320, lerp(620, 560, ease((u - c) / 1.5)), lerp(1.15, 1.0, ease((u - c) / 1.5))]; }, function (u, d, t) {
  var c = cue(3, "آلاف") - 0.1, k = ease((u - cue(3, "الشفايف") + 0.3) / 0.9);
  if (u < c) return bgK("#f3d3cf", "#f9e6e0") + pair(320, 620, 1.3, lerp(170, 6, k), t, { shut: 1 }) + ouch(320, 620, 150, t, clamp((u - cue(3, "تتلامس")) / 0.15)) + pbub(320, 615, (u - cue(3, "تتلامس") + 0.05) / 0.3, hrt(0, 0, 0.62 + 0.04 * Math.sin(t * 8)));
  var v = u - c; return bgK("#cfe2ea", "#e4f0f3") + secK(280, 560, 1.3, t, { w: 1, shut: 1, sig: clamp(v / 0.3), lip: 1, hit: clamp((u - cue(3, "إشارة")) / 0.5) }) + tag("أعصاب", 470, 880, nk(u, 3, "الأعصاب"), "#8a6414", 48) + tag("المخ", 130, 190, nk(u, 3, "للمخ."), BLUE, 52);
});
// 4: شريط الإحساس في المخ، والشفايف واخدة أكبر حتة
shot(4, function (u, d) { var k = ease((u - cue(4, "مساحة") + 0.3) / 1); return [320, lerp(540, 530, k), lerp(1.0, 1.06, k)]; }, function (u, d, t) {
  var m = cue(4, "مساحة"), b = cue(4, "أكبر"), X = 300, Y = 560, s = 1.5, S = bgK("#cfe2ea", "#e4f0f3") + brainK(X, Y, s, t, { strip: clamp((u - 0.5) / 0.4), hi: clamp((u - m + 0.1) / 0.3) });
  var J = [["الرجل", -206, 180, 210, "#46698a"], ["الضهر", -176, 470, 190, "#5d7a3a"], ["الإيد", -126, 540, 330, "#a87414"]];
  J.forEach(function (j, i) { S += lb1(X + 36 * s, Y + j[1] * s + (i ? 0 : 20), j[2], j[3], j[0], j[4], (u - 0.9 - i * 0.18) / 0.35, 36); });
  var lk = (u - m + 0.15) / 0.3; if (lk > 0) S += P_("M" + (X + 30 * s) + " " + (Y - 40 * s) + " L440 850", INK, 5) + pbub(440, 860, lk, lens(0, 0, 92, lipsF(0, 0, 0.34, { c: -16, sw: 11 }), "#f2c7a6"));
  S += tag("الشفايف", 205, 890, lk, PINK, 50) + (u > b ? pbub(560, 745, (u - b) / 0.3, arrK(0, 0, 0.55, -1, "#e0607c")) : "");
  return S;
});
function lb1(px, py, lx, ly, txt, col, k, z) { k = clamp(k); return k <= 0 ? "" : P_("M" + f(px) + " " + f(py) + " L" + f(lerp(px, lx, k)) + " " + f(lerp(py, ly, k)), INK, 4) + circle(px, py, 7, col, false, 3) + tag(txt, lx, ly, (k - 0.5) * 2, col, z); }
// 5: المخ بيصحى من أول لحظة، والعداد لسه بيعد
shot(5, camMove([320, 540, 1], [320, 550, 1.1]), function (u, d, t) {
  var a = cue(5, "بينتبه"), w = u > a - 0.05, c = cue(5, "العداد"), j = w ? -34 * Math.abs(Math.sin((u - a) * 9)) * clamp(1 - (u - a) / 0.8) : 0;
  var S = bgK("#f6dcc0", "#fbecd8") + ouch(300, 470, 400, t, w ? clamp(1.5 - (u - a)) : 0) + brainK(300, 480 + j, 1.35, t, { face: w ? "on" : "sleep" }) + (w ? "" : zzz(430, 250, t, 1, INK));
  S += tag("أول لحظة!", 320, 205, nk(u, 5, "أول"), RED_, 52) + pbub(460, 850, (u - cue(5, "مش") + 0.15) / 0.3, sw(0, 0, 0.72, t, { n: u > cue(5, "يوصل") ? 2 : 1, f: u > cue(5, "يوصل") ? 0.33 : 0.17 })) + tag("مش مستني", 200, 880, (u - cue(5, "مش") + 0.1) / 0.3, INK, 42);
  return S;
});
// 6: خبير العلاقات
shot(6, camMove([320, 540, 1.0], [320, 520, 1.08]), function (u, d, t) {
  var p = (u - cue(6, "فدي") + 0.2) / 0.3, S = bgK("#dccfb6", "#ece2cc"), i, j, x; for (j = 0; j < 2; j++) { for (i = 0, x = -30; x < 680; i++) { var w = 26 + 22 * hash(i + j * 40), h = 110 + 50 * hash(i * 3 + j); S += R(x, 300 + j * 210 - h, w, h, ["#a3554a", "#4f7a86", "#c79a4e", "#6b7d3c", "#7d6a92"][(i + j) % 5], 3.4, 3); x += w + 2; } S += R(-60, 300 + j * 210, 760, 20, "#8a6440", 4); }
  S += expert(320, 480, 1.05, t, { mood: u > cue(6, "نصيحة") ? "smile" : "calm", look: [4 * Math.sin(t), 4] });
  S += G(0, 8 * Math.sin(t * 2.5), 1, pbub(190, 800, p, GB(0, 0, 1, card(-130, -92, 260, 184) + T("نصيحة", 0, -24, 44, BLUE, 900) + T("٦ ثواني", 0, 46, 58, RED_, 900), -4)) + (p > 0.3 ? fing(150, 902, 0.8, 52) : ""));
  return S + tag("جون جوتمان", 420, 930, nk(u, 6, "جون"), INK, 48);
});
// 7: تقف وتركز مع شريكك، مش بوسة سريعة على الباب
shot(7, function (u, d) { var c = cue(7, "بدل") - 0.1; return u < c ? [320, lerp(560, 580, u / c), lerp(1.0, 1.1, u / c)] : [320, 540, lerp(1.02, 1.06, (u - c) / 1.6)]; }, function (u, d, t) {
  var c = cue(7, "بدل") - 0.1;
  if (u < c) { var k = ease(u / 1.2); return bgK("#dfe9d6", "#eef4e8") + pair(320, 590, 0.98, lerp(150, 66, k), t, { shut: u > 1.6, smile: 1, rot: 7 }) + clasp(320, 920, 0.72, t) + hearts(320, 420, t, 5, 200, 190, clamp((u - 1.2) / 0.4)) + check(560, 210, nk(u, 7, "وتركز")); }
  var v = u - c, b = cue(7, "بوسة") - c, r = ease((v - b - 0.55) / 0.7), x = lerp(0, 430, r), S = homeW(t) + P_("M-400 952 H1100", INK, 4);
  S += '<g transform="translate(' + f(134) + ' 0)">' + profK(-40, 510, 0.8, t, { w: 1, smile: v < b + 0.4 }) + '</g>';
  S += '<g transform="translate(' + f(lerp(500, 396, ease(v / b)) + x) + ' ' + f(-10 * Math.abs(Math.sin(v * 12))) + ')">' + (r > 0 ? '<g transform="rotate(6)">' + profK(40, 490, 0.8, t, {}) + '</g>' : '<g transform="scale(-1 1)">' + profK(-40, 490, 0.8, t, { shut: v > b - 0.1 }) + '</g>') + '</g>';
  if (r > 0 && r < 1) for (var i = 0; i < 4; i++) S += P_("M" + f(x + 90) + " " + (420 + i * 90) + " h-110", "#fff", 10) + P_("M" + f(x + 90) + " " + (420 + i * 90) + " h-110", INK, 4);
  S += pbub(264, 612, (v - b + 0.05) / 0.25, hrt(0, -330 * r, 0.42)) + pbub(160, 235, (v - 0.1) / 0.3, sw(0, 0, 0.5, t, { n: 1, f: 0.15 })) + noX(540, 205, 58, (u - cue(7, "سريعة")) / 0.3);
  return S;
});
// 8: مفيش تجربة أثبتت الرقم
shot(8, function (u, d) { var k = ease((u - cue(8, "بس")) / 1.2); return [320, lerp(540, 560, k), lerp(0.98, 1.08, k)]; }, function (u, d, t) {
  var n = cue(8, "مفيش"), e = cue(8, "ستة"), S = bgK("#cfdfe4", "#e3eef0"), i;
  for (i = 0; i < 9; i++) S += paperK(110 + (i % 3) * 210, 290 + Math.floor(i / 3) * 290, 0.92, t, 4 * Math.sin(i * 2.3) + 1.2 * Math.sin(t * 1.4 + i), GB(60, 92, 0.34, T("؟", 0, 30, 110, ORANGE, 900)));
  if (u < n) S += tag("نصيحة لطيفة", 320, 520, (u - 0.1) / 0.3, OLIVE, 56) + hearts(320, 470, t, 4, 300, 160, clamp(u / 0.4));
  else { var q = (u - n), x = 320 + 170 * Math.cos(q * 1.7 + 2.4), y = 500 + 190 * Math.sin(q * 2.3 + 0.4); var fz = ease((u - e + 0.5) / 0.5); x = lerp(x, 320, fz); y = lerp(y, 500, fz);
    S += lens(x, y, 165, GB(x, y, 1, T(fz > 0.4 ? "٦" : "؟", 0, 80, 230, fz > 0.4 ? "#b8ab92" : ORANGE, 900)), "#fdf9ee") + magn(x, y, 165, t) + noX(x, y, 118, (u - e - 0.1) / 0.3) + tag("مفيش إثبات", 300, 870, (u - cue(8, "أثبتت") + 0.1) / 0.3, RED_, 54); }
  return S;
});
// 9: المعمل
shot(9, camMove([320, 560, 1.16], [320, 530, 1.0]), function (u, d, t) {
  var S = labW(t) + expert(300, 440, 0.95, t, { coat: 1, mood: "calm", look: [10 * Math.sin(t * 2), 14] }) + R(-300, 850, 1300, 500, "#f1f4f3", 4.6) + R(-300, 850, 1300, 28, "#9fb5bd", 4), i;
  S += GB(505, 850, 1.25, R(-80, -18, 160, 20, "#3d4a5c", 4.4, 6) + P_("M40 -18 C90 -80 70 -170 10 -190", INK, 32) + P_("M40 -18 C90 -80 70 -170 10 -190", "#5b6b80", 23) + GB(-4, -150, 1, R(-20, -90, 40, 130, "#8fa3ad", 4.4, 6) + R(-14, -122, 28, 36, "#3d4a5c", 4.4, 4) + R(-12, 40, 24, 26, "#c3ccd2", 4, 3), -18) + R(-60, -66, 100, 14, "#3d4a5c", 4, 3));
  [["#e0607c", 90, 1], ["#5aa9a0", 220, 0.82]].forEach(function (q, j) { S += GB(q[1], 850, q[2], shape("M-22 -190 V-110 L-76 -20 Q-84 0 -60 0 H60 Q84 0 76 -20 L22 -110 V-190 Z", "#eef6f8", false, 4.6) + clipD("M-22 -190 V-110 L-76 -20 Q-84 0 -60 0 H60 Q84 0 76 -20 L22 -110 V-190 Z", '<rect x="-90" y="' + f(-76 + 4 * Math.sin(t * 4)) + '" width="180" height="90" fill="' + q[0] + '"/>') + R(-30, -200, 60, 16, "#fdf9ee", 4, 5)); for (i = 0; i < 5; i++) { var p = wrap(t * 0.7 + i / 5, 0, 1); S += op(1 - p, circle(q[1] + 26 * Math.sin(i * 2.1 + t), 800 - p * 300, 8 + 8 * p, q[0], false, 3.4)); } });
  return S + qMark(480, 290, (u - cue(9, "قاس") + 0.2) / 0.3, t, 1.3);
});
// 10: الكورتيزول بينزل عند الاتنين
function two(t, o) { return bgK(o.c1 || "#d3e2dc", o.c2 || "#e8f1ec") + manT(170, 560, 0.72, t, o.m) + P_("M320 100 V1000", INK, 5, ' stroke-dasharray="18 14"') + GB(476, 556, 0.6, wF(0, 0, 1, t, o.w)); }
shot(10, camMove([320, 540, 1], [320, 540, 1.05]), function (u, d, t) {
  var q = cue(10, "قل"), c = cue(10, "الكورتيزول"), k = ease((u - q + 0.1) / 1.1), m = k < 0.4, v = lerp(0.9, 0.16, k) + 0.02 * Math.sin(t * 9);
  var S = two(t, { c1: "#e9dcc6", c2: "#f3ebdb", m: { mood: m ? "worry" : "smile" }, w: { brow: m ? 1 : 0, c: m ? 30 : -62 } });
  [165, 478].forEach(function (x) { S += gaugeK(x, 330, 1.05, v) + (k > 0 ? arrK(x, 885 + 10 * Math.sin(t * 6), 0.62 * k, 1, "#6b8f3c") : ""); });
  S += tag("هرمون التوتر", 320, 165, nk(u, 10, "هرمون") * (u < c ? 1 : 0), INK, 46) + tag("الكورتيزول", 320, 165, nk(u, 10, "الكورتيزول"), BLUE, 52);
  return S + pbub(320, 560, (u - cue(10, "البوس")) / 0.3, hrt(0, 0, 0.55 + 0.04 * Math.sin(t * 7)));
});
// 11: هرمون الحب طلع عند الراجل ونزل عند الست، والباحث مستغرب
shot(11, function (u, d) { var c = cue(11, "والباحثين") - 0.1; return u < c ? [320, 540, lerp(1, 1.05, u / c)] : [320, 540, lerp(1.0, 1.1, (u - c) / 1.6)]; }, function (u, d, t) {
  var c = cue(11, "والباحثين") - 0.1, z = cue(11, "زاد"), w = cue(11, "وقل"), S;
  if (u < c) {
    var a = ease((u - z + 0.1) / 0.8), b = ease((u - w + 0.1) / 0.8);
    S = two(t, { c1: "#f3d3cf", c2: "#f9e6e0", m: { mood: a > 0.3 ? "smile" : "calm" }, w: { c: b > 0.3 ? 8 : -16, brow: b > 0.3 ? 0.6 : 0 } });
    [[165, lerp(0.5, 0.95, a), a, -1, "#6b8f3c"], [478, lerp(0.5, 0.12, b), b, 1, "#d8392e"]].forEach(function (q) { var h = q[1]; S += GB(q[0], 268, 0.95, clipD(HRT_, '<rect x="-120" y="-110" width="240" height="220" fill="#fbf0ec"/><rect x="-120" y="' + f(96 - 200 * h + 3 * Math.sin(t * 5)) + '" width="240" height="260" fill="' + PINK + '"/>') + P_(HRT_, INK, 6)) + (q[2] > 0 ? arrK(q[0], 885 + 10 * Math.sin(t * 6), 0.72 * q[2], q[3], q[4]) : ""); });
    return S + tag("هرمون الحب", 320, 470, (u - cue(11, "هرمون") + 0.1) / 0.3 * (u < z + 0.3 ? 1 : 0), PINK, 48);
  }
  var v = u - c; S = labW(t) + expert(320, 560, 1.2, t, { coat: 1, mood: "oh", look: [12 * Math.sin(t * 5), 0] }) + qMark(130, 300, (v - 0.1) / 0.3, t, 1.2) + qMark(520, 260, (v - 0.3) / 0.3, t + 1, 1.4) + qMark(560, 560, (v - 0.5) / 0.3, t + 2, 0.9);
  return S + GB(232, 905, 0.86, paperK(0, 0, 1, t, -6, hrt(-40, 66, 0.3) + arrK(50, 66, 0.3, -1, "#6b8f3c")));
});
var HRT_ = "M0 92 C-40 62 -104 18 -104 -36 C-104 -82 -68 -100 -44 -100 C-20 -100 -6 -84 0 -66 C6 -84 20 -100 44 -100 C68 -100 104 -82 104 -36 C104 18 40 62 0 92 Z";
// 12: يبوسوا أكتر لمدة ست أسابيع
shot(12, camMove([320, 540, 0.98], [320, 550, 1.06]), function (u, d, t) {
  var b = cue(12, "يبوسوا"), w = cue(12, "لمدة"), q = clamp((u - b) / (cue(12, "أسابيع") + 0.1 - b)) * 5, n = 1 + Math.floor(q + 0.001), fl = q % 1, pk = Math.abs(Math.sin((u - b) * 5)), i;
  var S = bgK("#f6dcc0", "#fbecd8") + pair(320, 862, 0.72, u < b ? 150 : 150 * pk, t, { shut: u > b && pk < 0.6, smile: 1 });
  if (u > b) S += hearts(320, 780, t, 9, 560, 200, 1) + op(clamp(1 - pk * 2), hrt(320, 842, 0.62));
  S += calW(320, 310, 1.35, "أسبوع", ar(Math.min(6, n)), (u - 0.6) / 0.3, n < 6 ? clamp((fl - 0.6) / 0.4) : 0);
  for (i = 0; i < 6; i++) S += i < n && u > b ? pbub(70 + i * 100, 512, (q - i + 0.3) * 1.2, hrt(0, 0, 0.3)) : hrt(70 + i * 100, 512, 0.3, "#e9dcc6");
  return S;
});
// 13: التلات نتايج
shot(13, camMove([320, 540, 1], [320, 545, 1.05]), function (u, d, t) {
  var S = bgK("#dfe9d6", "#eef4e8"), K = [["التوتر", "قل،", 250, "#46698a"], ["الرضا", "زاد،", 530, "#6b8f3c"], ["الكوليسترول", "اتحسن.", 810, "#a2492f"]], st = [cue(13, "فالتوتر"), cue(13, "والرضا"), cue(13, "الكوليسترول") - 0.1];
  K.forEach(function (r, i) { var k = (u - st[i] + 0.1) / 0.3; if (k <= 0) return; var q = cue(13, r[1]), v = ease((u - q + 0.15) / 0.5), y = r[2], g = card(-285, -118, 570, 236), ic;
    ic = i === 0 ? brainK(0, 4, 0.42, t, { face: v > 0.5 ? "sleep" : "on" }) : i === 1 ? hrt(0, 6, 0.72 + 0.05 * Math.sin(t * 7)) : GB(0, 0, 1, R(-95, -50, 190, 100, "#e59a8c", 4.4, 30) + R(-95, -30, 190, 60, "#b3232a", 0) + [0, 1, 2, 3].map(function (j) { var a = (1 - v) * 1; return circle(-70 + j * 46, 22 - 6 * (j % 2), 16 * (0.35 + 0.65 * a), "#f2cf62", false, 3.4); }).join("") + [0, 1, 2].map(function (j) { return E(wrap(t * 90 + j * 66, -95, 95), -10, 15, 10, "#e0574f", 3); }).join(""));
    g += GB(196, 4, i === 2 ? 0.78 : 1, ic) + T(r[0], i === 2 ? -32 : 10, 16, i === 2 ? 44 : 58, r[3], 900) + (v > 0 ? arrK(-215, 0, 0.66 * v, i === 1 ? -1 : 1, "#6b8f3c") : "");
    S += pbub(320, y, k, g); });
  return S;
});
// 14: الميزان: التكرار أتقل من الثواني
shot(14, camMove([320, 540, 1], [320, 540, 1.07]), function (u, d, t) {
  var k = ease((u - cue(14, "التكرار") + 0.2) / 0.8), a = 13 * k + 1.5 * Math.sin(t * 2.4), r = a * Math.PI / 180, L_ = [320 - 176 * Math.cos(r), 360 + 176 * Math.sin(r)], Q = [320 + 176 * Math.cos(r), 360 - 176 * Math.sin(r)];
  var S = bgK("#d9d3e6", "#e9e4f1") + P_("M320 360 V930", INK, 30) + P_("M320 360 V930", "#c79a4e", 20) + shape("M200 970 Q320 890 440 970 Z", "#c79a4e", true, 5) + P_("M" + L_ + " L" + Q, INK, 26) + P_("M" + L_ + " L" + Q, "#dcb364", 16) + circle(320, 360, 24, "#dcb364", false, 5);
  [[L_, 0], [Q, 1]].forEach(function (p) { var x = p[0][0], y = p[0][1]; S += P_("M" + f(x) + " " + f(y) + " L" + f(x - 105) + " " + f(y + 270) + " M" + f(x) + " " + f(y) + " L" + f(x + 105) + " " + f(y + 270), INK, 5);
    S += p[1] ? sw(x, y + 190, 0.58, t, { mood: k > 0.5 ? "sad" : "happy" }) : GB(x, y + 200, 1, calW(-30, 0, 0.72, "كل يوم", "٧", 1, 0) + hrt(46, 26, 0.44, "#d8392e") + hrt(20, -66, 0.3, "#e0607c"));
    S += shape("M" + f(x - 125) + " " + f(y + 270) + " H" + f(x + 125) + " Q" + f(x + 90) + " " + f(y + 340) + " " + f(x) + " " + f(y + 340) + " Q" + f(x - 90) + " " + f(y + 340) + " " + f(x - 125) + " " + f(y + 270) + " Z", "#dcb364", true, 5); });
  return S + tag("التكرار", 160, 860, nk(u, 14, "التكرار"), OLIVE, 50) + tag("الثواني", 500, 790, nk(u, 14, "عدد"), RED_, 46);
});
// 15: الساعة زعلانة: طب والمدة؟
shot(15, camPush(320, 560, 1, 1.12), function (u, d, t) {
  return bgK("#cfdfe4", "#e3eef0") + E(320, 875, 190, 26, INK, 0, ' opacity=".18"') + GB(0, 0, 1, sw(320, 620 + 6 * Math.sin(t * 3), 1.6, t, { mood: "sad", gx: 7 * Math.sin(t * 1.5) })) + bubble1(430, 235, "والمدة؟", (u - cue(15, "والمدة") + 0.1) / 0.3) + qMark(120, 330, (u - cue(15, "ملهاش") + 0.1) / 0.3, t, 1.1);
});
// 16: القلب بيتفتح على حضن
shot(16, camMove([320, 560, 1.06], [320, 545, 1.0]), function (u, d, t) {
  var h = cue(16, "الحضن"), k = ease((u - h + 0.9) / 1.0), S = bgK("#f3d3cf", "#f9e6e0"), s = lerp(0.9, 9, k);
  var P = HRT_; if (k < 0.99) S += '<g transform="translate(320 580) scale(' + f(s * 10) / 10 + ')">' + P_(HRT_, INK, 14 / s).replace('stroke-width="' + 14 / s + '"', 'stroke-width="' + (14 / s).toFixed(2) + '"') + '<path d="' + P + '" fill="#d8392e"/></g>' + '<defs><clipPath id="hc16"><path d="' + P + '" transform="translate(320 580) scale(' + f(s * 10) / 10 + ')"/></clipPath></defs><g clip-path="url(#hc16)">' + op(clamp(k * 4), bgK("#f6dcc0", "#fbecd8") + hugB(320, 560, 0.98, t)) + '</g>';
  else S = bgK("#f6dcc0", "#fbecd8") + hugB(320, 560, 0.98, t);
  return S + hearts(330, 340, t, 6, 480, 110, clamp((u - h) / 0.3)) + tag("الحضن", 320, 165, nk(u, 16, "الحضن،"), OLIVE, 58);
});
// 17 و18: تلات أحضان: ثانية، خمسة، عشرة
function rows(t, F) { var S = bgK("#d3e2dc", "#e8f1ec"), i; for (i = 0; i < 3; i++) { var r = F(i), y = 128 + i * 300; if (r.k <= 0) continue; S += pbub(320, y + 135, r.k, '<g transform="translate(-320 -135)">' + card(28, 0, 584, 274, r.bg || "#fbecd8") + clipD("M32 4 H330 V270 H32 Z", hugB(176, 122, 0.345, t + i * 2, { loose: i ? 0 : 1, lid: i ? 0.95 : 0.1, c: i ? -66 : 0 })) + P_("M330 4 V270", INK, 4.4) + r.g + '</g>'); } return S; }
shot(17, camMove([320, 540, 1], [320, 540, 1.04]), function (u, d, t) {
  var C = [cue(17, "ثانية"), cue(17, "خمس"), cue(17, "وعشر")], N = [1, 5, 10];
  return rows(t, function (i) { var v = u - C[i], n = Math.max(0, Math.min(N[i], Math.ceil(clamp(v / [0.3, 0.6, 0.7][i]) * N[i]))); return { k: (u - 0.1 - i * 0.14) / 0.3, g: GB(470, 158, 0.66 * (1 + 0.14 * clamp(1 - Math.abs(v - 0.2) * 4)), sw(0, 0, 1, t, { n: n, f: N[i] * clamp(v / 0.6) / 12 })), bg: v > 0 ? "#fbe3b8" : "#fbecd8" }; });
});
shot(18, camMove([320, 540, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var a = cue(18, "ارتاحت"), l = cue(18, "الأطول"), z = cue(18, "الثانية");
  return rows(t, function (i) { var k = i ? (u - a - i * 0.15) / 0.3 : (u - z + 0.5) / 0.3; return { k: 1, bg: i ? "#dcebc4" : u > z - 0.3 ? "#f0cfc4" : "#fbecd8", g: T(ar([1, 5, 10][i]) + " ث", 470, 74, 54, INK, 900) + pbub(470, 178, k, emo(0, i ? -6 * Math.abs(Math.sin(t * 5 + i)) : 0, 1.18, i ? 1 : -0.25, i ? "#a9cf5a" : "#f0c060")) + (i && u > l ? hearts(470, 250, t + i, 4, 240, 100, 1) : "") }; });
});
// 19: لمسة مستعجلة ولمسة واخدة وقتها
shot(19, camMove([320, 540, 1], [320, 540, 1.05]), function (u, d, t) {
  var b = cue(19, "غير"), q = wrap(t * 1.5, 0, 1), far = q < 0.25 ? 1 - q / 0.25 : clamp((q - 0.4) / 0.6), S = bgK("#f0cfc4", "#f6dfd6"), i;
  var k = ease((u - b + 0.25) / 0.5); S += '<g transform="translate(0 ' + f(190 * (1 - k)) + ')">' + sleeve([[720, 440], [560, 400], [430, 370]], 110, ROS) + '<g transform="translate(390 370) scale(-1.1 1.1)">' + palmK() + '</g>' + sleeve([[-160 - 190 * far, 470], [40 - 190 * far, 400], [150 - 190 * far, 340]], 120, TEA) + GB(190 - 190 * far, 325, 1.15, palmK(SK2), 10);
  for (i = 0; i < 3; i++) S += op(0.3 + far, P_("M" + f(250 - 190 * far) + " " + (236 - i * 34) + " h-" + (130 - i * 26), INK, 8));
  S += '</g>';
  S += pbub(540, 190, (u + 0.1) / 0.3, sw(0, 0, 0.42, t, { n: 1, f: 0.1 }));
  if (k > 0) S += '<g transform="translate(0 ' + f(520 * (1 - k)) + ')">' + R(-300, 540, 1240, 900, "#dfe9d6", 0) + '<circle cx="320" cy="800" r="300" fill="#eef4e8"/>' + P_("M-300 540 H940", INK, 7) + clasp(320, 800, 1.15, t) + hearts(320, 720, t, 6, 420, 150, 1) + '</g>';
  return S + tag("مستعجلة", 180, 165, nk(u, 19, "المستعجلة"), RED_, 46) + tag("واخدة وقتها", 330, 975, nk(u, 19, "واخدة"), OLIVE, 52);
});
// 20: البكتيريا بتبص من ورا القلب
shot(20, function (u, d) { var k = ease((u - cue(20, "وهي")) / 0.8); return [320, lerp(540, 560, k), lerp(0.98, 1.12, k)]; }, function (u, d, t) {
  var b = cue(20, "ممكن"), e = cue(20, "البكتيريا"), S = bgK("#f3d3cf", "#f9e6e0"), i, P = [[-250, -60], [250, -90], [-190, -230], [200, -240], [0, -300], [-250, 130], [245, 110], [0, 255]];
  P.forEach(function (p, i) { var k = pop((u - b - i * 0.16) / 0.35) * (0.62 + 0.38 * ease((u - e + 0.2) / 0.3)); if (k > 0) S += bug(320 + p[0] * k, 580 + p[1] * k, 1.15, t, i, { flip: p[0] > 0 }); });
  return S + hrt(320, 580, 1.85 + 0.05 * Math.sin(t * 6)) + sw(320, 560, 0.62, t, { f: u / 3.4, n: 1 + Math.floor(u) }) + tag("بكتيريا!", 320, 950, (u - e + 0.1) / 0.3, RED_, 60);
});
// 21 و22: كوبري بين الشفايف والبكتيريا بتعدي
function bridge(t, n, o) {
  var S = bgK(o.c1, o.c2) + pair(320, 560, 1.25, 300, t, { shut: 1 }), i; S += shape("M186 600 Q320 556 454 600 L454 640 Q320 596 186 640 Z", "#c79a4e", true, 5) + P_("M222 590 V630 M270 580 V618 M320 576 V614 M370 580 V618 M418 590 V630", INK, 4);
  for (i = 0; i < n; i++) { var p = wrap(t * o.sp + i / n + 0.37 * hash(i) * (n > 8 ? 1 : 0), 0, 1), q = lerp(176, 464, p), row = n > 8 ? (i % 5) * 28 : 0, y = 556 - 18 * Math.sin(p * 3.14) - row; S += op(Math.sin(p * 3.14) * 5, bug(q, y, n > 8 ? 0.4 : 0.52, t, i)); }
  return S;
}
shot(21, camMove([320, 550, 1.0], [320, 560, 1.12]), function (u, d, t) {
  return bridge(t, 3, { c1: "#cfe2ea", c2: "#e4f0f3", sp: 0.28 }) + pbub(320, 235, (u - cue(21, "ألف") + 0.25) / 0.3, card(-150, -76, 300, 152) + T("١٠٠٠", 0, 34, 100, BLUE, 900)) + tag("بوسة خفيفة", 320, 950, nk(u, 21, "الخفيفة"), OLIVE, 50);
});
shot(22, function (u, d) { var k = ease((u - cue(22, "ممكن")) / 1.6); return [320, lerp(570, 540, k), lerp(1.12, 1.0, k)]; }, function (u, d, t) {
  var c = cue(22, "ممكن"), k = clamp((u - c) / (cue(22, "مليون") + 0.2 - c)), n = Math.round(80 * Math.pow(k, 1.6)), m = cue(22, "عشر");
  var S = bridge(t, Math.round(lerp(8, 42, ease((u - 0.3) / 1.4))), { c1: "#f0cfc4", c2: "#f6dfd6", sp: 0.5 }), i;
  for (i = 0; i < 28; i++) S += pbub(40 + (i * 97) % 580, 790 + Math.floor(i / 7) * 70 + 10 * Math.sin(t * 5 + i), (u - c - i * 0.05) / 0.3, bug(0, 0, 0.62, t, i, { flip: i % 2 }));
  if (u < c) S += pbub(320, 255, (u - m + 0.15) / 0.3, sw(0, 0, 0.66, t, { n: 10, f: 10 / 12 }));
  else S += pbub(320, 255, (u - c + 0.1) / 0.3, card(-240, -96, 480, 192, "#fff6dc") + T(ar(n) + " مليون", 0, 34, 92, RED_, 900));
  return S;
});
// 23: بكتيريا اللعاب بتبقى شبه بعض
shot(23, camMove([320, 540, 1], [320, 540, 1.06]), function (u, d, t) {
  var k = ease((u - cue(23, "بتبقى") + 0.2) / 0.8), S = bgK("#d9d3e6", "#e9e4f1") + pair(320, 890, 0.6, 210, t, { smile: 1 }), i;
  [[172, 0], [468, 1]].forEach(function (p) { var g = "", i; for (i = 0; i < 7; i++) { var a = i * 2.4, r = 27 * Math.sqrt(i) * 1.5, j = p[1] ? (i + 2) % 3 + 2 : i % 2, same = [0, 3, 1, 4, 0, 3, 1][i]; g += bug(p[0] + r * Math.cos(a + 0.2 * Math.sin(t)), 420 + r * Math.sin(a), 0.5, t, i, { c: mix(p[1] ? ["#a678c4", "#d8708a"][i % 2] : ["#7fb04a", "#5aa9a0"][i % 2], BGC[same], k) }); }
    S += P_("M" + p[0] + " 560 V700", INK, 20) + P_("M" + p[0] + " 560 V700", "#8c5a3a", 12) + lens(p[0], 420, 138, g, "#dff0f4"); });
  S += (k <= 0.3 ? pbub(320, 420, (u - 0.4) / 0.3, circle(0, 0, 44, RED_, false, 5) + P_("M-20 -9 H20 M-20 11 H20 M12 -24 L-12 26", "#fff", 9)) : "") + (k > 0.3 ? pbub(320, 420, (k - 0.3) * 2, circle(0, 0, 44, OLIVE, false, 5) + P_("M-20 -9 H20 M-20 11 H20", "#fff", 9)) : "");
  return S + tag("بكتيريا اللعاب", 320, 205, (u - cue(23, "بكتيريا") + 0.1) / 0.3, BLUE, 50);
});
// 24: ارمي الساعة وكن حاضر، كل يوم
shot(24, function (u, d) { var c = cue(24, "المهم") - 0.1; return u < c ? [320, 540, lerp(1.0, 1.06, u / c)] : [320, lerp(560, 535, (u - c) / 2.4), lerp(1.12, 1.0, ease((u - c) / 2.4))]; }, function (u, d, t) {
  var c = cue(24, "المهم") - 0.1, th = cue(24, "متعدش") + 0.25, S;
  if (u < c) { var k = ease((u - th) / 0.8), x = lerp(530, 780, k), y = lerp(385, 400, k) - 300 * Math.sin(k * 3.14) * 0.7;
    S = bgK("#f6dcc0", "#fbecd8") + manT(225, 560, 0.94, t, { mood: u > th ? "smile" : "calm", look: [12, 2 - 8 * k] }) + sw(x, y, 0.62, t, { mood: k > 0.02 ? "shock" : "happy" }).replace("<g ", '<g data-k="1" ') + sleeve([[420, 1060], [560, 880], [lerp(525, 560, k), lerp(690, 620, k)]], 120, TEA) + GB(lerp(520, 562, k), lerp(655, 585, k), 1.05, palmK(), -92 + 26 * k);
    return S + tag("متعدش!", 225, 190, nk(u, 24, "متعدش"), RED_, 56); }
  var v = u - c, e = cue(24, "وتكررها") - c, q = clamp((v - e + 0.2) / 1.5), sky = mix("#f6dcc0", "#55618a", 0.5 - 0.5 * Math.cos(q * 12.566)), a = q * 12.566;
  S = bgK(sky, mix("#fbecd8", "#7480a8", 0.5 - 0.5 * Math.cos(a)));
  var pp = q * 4 + 0.5, X = lerp(-120, 760, pp % 1), Y = 250 - 90 * Math.sin((pp % 1) * 3.14);
  S += Math.floor(pp) % 2 ? GB(X, Y, 1, circle(0, 0, 50, "#f6e7a8", false, 4.4) + circle(-14, -8, 8, "#dcc97c", false, 0) + circle(14, 14, 11, "#dcc97c", false, 0)) : sunS(X, Y, 54, t);
  S += pair(320, 640, 1.0, lerp(110, 66, ease(v / 0.8)), t, { shut: v > 0.5, smile: 1, rot: 7 }) + hearts(320, 470, t, 7, 320, 230, clamp(v / 0.4));
  S += pbub(320, 800, (u - cue(24, "بقلبك") + 0.15) / 0.3, hrt(0, 0, 0.8 + 0.07 * Math.sin(t * 8))) + tag("كل يوم", 320, 975, nk(u, 24, "كل"), OLIVE, 60);
  return S;
});
