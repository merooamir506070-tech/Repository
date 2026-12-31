// ══ المشاهد (نفس ترتيب script.txt، العد من 0) ══
function manL(x, y, s, t, o, l) { l = l || {}; l.w = 7; return manK(x, y, s, t, Object.assign({ over: lipsP(0, 112, 0.2, t, l) + (o.ov || "") }, o)); }
var ROOM = "#e8dcc6";
// 0: لقطة من بعيد: الراجل ماسك القشرة وبيشدها من شفته
shot(0, camMove([320, 560, 1.0], [320, 565, 1.05]), function (u, d, t) {
  var a = cue(0, "تشد"), k = ease((u - a) / 2.1), b = u - cue(0, "تجرحها"), X = 285, Y = 500, S_ = 1.28, L = 0.31, r0 = lerp(50, -96, k), tx = lerp(120, 215, k), ty = lerp(40, 14, k) + (k > 0 && k < 1 ? 4 * Math.sin(t * 40) : 0);
  var lp = lipsP(0, 112, L, t, { fl: 1, w: 9, raw: k > 0.03 ? [r0, 86] : null, blood: b > 0 ? clamp(b / 1.2) : 0, bx: 34, ex: stripP(r0, 62, tx, ty, 74, 54, 0.35 * k, t).replace(/stroke-width="4"/g, 'stroke-width="9"') });
  var S = plainW(ROOM) + R(60, -120, 520, 460, "#cfe6ee", 5, 12) + P_("M320 -120 V340 M60 120 H580", INK, 5) + manK(X, Y, S_, t, { mood: b > 0.35 ? "oh" : "calm", look: [6, 14], over: lp });
  return S + handPull(X + S_ * L * tx, Y + S_ * (112 + L * ty), 0.92, 4 - 5 * k) + clipD("M-200 " + (Y + S_ * 112) + " H900 V1400 H-200 Z", ouch(X + 6, Y + S_ * 130, 130, t, clamp(b / 0.12) * clamp((1.0 - b) / 0.3)));
});
// 1: القشرة واقفة، وبعدين الصوابع بتمسكها
shot(1, function (u, d) { var c = cue(1, "فتمسكها") - 0.15; return u < c ? [320, 540, lerp(1.0, 1.12, ease(u / c))] : [320, 600, lerp(1.12, 1.32, ease((u - c) / 1.1))]; }, function (u, d, t) {
  var c = cue(1, "فتمسكها") - 0.15;
  if (u < c) { var S = plainW(ROOM) + R(90, -80, 460, 420, "#cfe6ee", 5, 12) + P_("M320 -80 V340 M90 130 H550", INK, 5); return S + manL(320, 500, 1.12, t, { look: [3, 13] }, { fl: 0.75, main: 1 }) + G(490, 850, 1, lens(0, 0, 118, lipsP(0, -12, 0.42, t, { fl: 1, main: 1, w: 6 }), SK1)) + P_("M" + 366 + " 650 L418 776", INK, 4, ' stroke-dasharray="10 9"'); }
  var v = u - c, g = ease(v / 0.5), k = 0.55 * ease((u - cue(1, "وتشدها.")) / 0.6), z = tearP(t, k);
  return faceP(t, g < 1 ? { fl: 1, main: 1, top: pinch(lerp(760, 350, g), lerp(900, 640, g), 0.92, 24, lerp(34, 6, g)) } : { fl: 1, raw: z.raw, top: z.top });
});
// 2: نقطة دم وعلامة استفهام
shot(2, camMove([320, 580, 1.12], [320, 590, 1.24]), function (u, d, t) {
  var b = clamp((u - cue(2, "تنزّل") + 0.3) / 0.7), x = 128, y = 330;
  return faceP(t, { fl: 0.9, raw: [-80, 86], blood: b, bx: 4, top: pbub(172, 850, nk(u, 2, "حتة"), circle(0, 0, 82, "#fbf6e8", false, 4) + flakeP(0, 0, 54, 77, 10 * Math.sin(t * 2), 4)) + tag("ميتة", 172, 950, nk(u, 2, "ميتة"), "#a8741a", 36) + qMark(476, 800, nk(u, 2, "دم؟", 0.3), t, 1.25) });
});
// 3: دخول جوه الشفة
shot(3, function (u, d) { var c = 0.75; if (u < c) return [320, lerp(590, 640, u / c), lerp(1.2, 3.0, ease(u / c))]; var k = ease((u - c) / 1.2); return [lerp(330, 320, k), lerp(460, 560, k), lerp(1.5, 1.04, k)]; }, function (u, d, t) {
  if (u < 0.75) return faceP(t, { fl: 1, main: 1 });
  return lipCut(t, { lift: 0.36 + 0.05 * Math.sin(t * 3) }) + tag("ميتة", 150, 250, nk(u, 3, "ميتة"), "#a8741a", 44) + tag("الناحية التانية؟", 440, 330, nk(u, 3, "ناحية"), RED_, 34);
});
// 4: طرف سايب وطرف ماسك
shot(4, function (u, d) { var c = cue(4, "لكن"), k = ease((u - c) / 0.8); return [lerp(250, 390, k), lerp(480, 520, k), lerp(1.22, 1.4, k)]; }, function (u, d, t) {
  var c = cue(4, "لكن"), m = clamp((u - cue(4, "ماسك") + 0.2) / 0.3);
  return lipCut(t, { lift: 0.4 + 0.12 * Math.sin(t * 7) * (u < c ? 1 : 0.4), mid: glowC(XB, SYP + 40, 110 + 10 * Math.sin(t * 7), "gR", m) }) + tag("سايب", 180, 230, u > c + 0.3 ? 0 : nk(u, 4, "ناشف"), "#a8741a", 42) + (m > 0 ? op(m, '<circle cx="' + XB + '" cy="' + (SYP + 28) + '" r="' + f(62 + 5 * Math.sin(t * 7)) + '" fill="none" stroke="' + ORANGE + '" stroke-width="8" stroke-dasharray="18 11"/>') : "") + tag("ماسك في جلد حي", 420, 345, nk(u, 4, "ماسك"), RED_, 32);
});
// 5: الشد بياخد طبقة حية
shot(5, function (u, d) { var c = cue(5, "بتاخد") - 0.2, k = ease((u - c) / 1.2); return [lerp(320, 380, k), lerp(500, 440, k), lerp(1.06, 1.2, k)]; }, function (u, d, t) {
  var g = ease((u - 0.05) / 0.5), c = cue(5, "بتاخد") - 0.25, k = ease((u - c) / 1.2), l = lerp(0.36, 0.86, ease((u - 0.45) / 1.4));
  return lipCut(t, { lift: lerp(l, 0.97, k), grip: g, jit: u > 0.6 && k < 1 ? 1.6 : 0, tear: k, red: 0.5 * k }) + tag("طبقة لسه حية!", 330, 720, nk(u, 5, "لسه"), RED_, 38);
});
// 6: شعيرات وأعصاب
shot(6, camMove([420, 560, 1.12], [350, 680, 1.24]), function (u, d, t) {
  var a = clamp((u - cue(6, "شعيرات") + 0.2) / 0.3), b = clamp((u - cue(6, "وأعصاب") + 0.2) / 0.3);
  return lipCut(t, { lift: 0.97, tear: 1, red: 0.35, vein: a, nerve: b }) + tag("شعيرات دموية", 280, 760, a, RED_, 34) + tag("أعصاب", 480, 850, b, "#a8741a", 38);
});
// 7: لسعة ونقطة دم
shot(7, function (u, d) { var c = cue(7, "وتلاقي") - 0.1; return u < c ? [430, 560, lerp(1.25, 1.42, u / c)] : [320, 610, lerp(1.2, 1.42, ease((u - c) / 0.9))]; }, function (u, d, t) {
  var c = cue(7, "وتلاقي") - 0.1, z = clamp((u - cue(7, "بلسعة،") + 0.15) / 0.2);
  if (u < c) return lipCut(t, { lift: 0.97, tear: 1, red: 0.4 + 0.5 * z, nerve: z }) + ouch(438, 566, 150, t, z) + pbub(352, 770, z, lens(0, 0, 104, manK(0, 10, 0.44, t, { mood: "ow" }), ROOM));
  return faceP(t, { fl: 0.9, raw: [-90, 86], blood: ease((u - c) / 0.8), bx: 0 });
});
// 8: جرح مفتوح وبكتيريا
shot(8, camMove([400, 560, 1.12], [400, 500, 1.28]), function (u, d, t) {
  var S = lipCut(t, { lift: 0.97, tear: 1, red: 0.6, blood: 0.28 }), a = cue(8, "والبكتيريا") - 0.3, i;
  for (i = 0; i < 9; i++) { var k = ease((u - a - i * 0.09) / 0.9), x0 = i % 2 ? 60 - i * 30 : 180 - i * 40, x = lerp(x0, 404 + (i % 3) * 32, k), y = lerp(250 + (i % 4) * 46, 540 - Math.floor(i / 3) * 40, k) - 90 * Math.sin(k * 3.14) * 0.6; if (u > a) S += bac(x, y + 6 * Math.sin(t * 6 + i), 0.66, 20 * Math.sin(t * 3 + i) + 30 * hash(i), t); }
  return S + tag("جرح مفتوح", 440, 690, nk(u, 8, "جرح"), RED_, 44);
});
// 9: ليه الشفايف؟
shot(9, camMove([320, 540, 1.0], [320, 570, 1.2]), function (u, d, t) {
  var k = ease((u - cue(9, "الشفايف") + 0.2) / 0.3);
  return plainW(ROOM) + manL(320, 490, 1.2, t, { mood: "worry" }, { fl: 0.8, raw: [-60, 60] }) + op(k, '<circle cx="320" cy="' + 624 + '" r="' + f(86 + 5 * Math.sin(t * 7)) + '" fill="none" stroke="' + INK + '" stroke-width="15"/><circle cx="320" cy="624" r="' + f(86 + 5 * Math.sin(t * 7)) + '" fill="none" stroke="' + ORANGE + '" stroke-width="9"/>') + qMark(500, 780, nk(u, 9, "بالذات؟"), t, 1.1);
});
// 10: عدد الطبقات
shot(10, camMove([320, 560, 1.0], [320, 560, 1.04]), function (u, d, t) {
  var a = cue(10, "حوالي") - 0.2, n = Math.floor(15 * clamp((u - a) / 1.1)), b = cue(10, "تلاتة") - 0.25, m = Math.floor(4.01 * clamp((u - b) / 0.8)), Y = BLB - 330;
  return blocks(t, { n1: n, n2: m, top: (n ? tag("حوالي ١٥", B1[0] + 131, Y - n * 17 - 58, 1, INK, 42).replace("حوالي ١٥", n < 15 ? String(n).replace(/\d/g, function (c) { return "٠١٢٣٤٥٦٧٨٩"[+c]; }) : "حوالي ١٥") : "") + (m ? tag(m < 4 ? "٠١٢٣"[m] : "من ٣ لـ ٥", B2[0] + 131, Y - m * 17 - 58, 1, RED_, 42) : "") });
});
// 11: الغدد
shot(11, function (u, d) { var k = ease((u - cue(11, "والزيوت")) / 0.8); return [320, 560 - 6 * k, 0.98]; }, function (u, d, t) {
  var a = cue(11, "غدد") - 0.2, b = cue(11, "والزيوت"), g = clamp((u - a) / 0.35), o = clamp((u - b) / 0.35), Y = BLB - 330;
  return blocks(t, { gl: g, oil: o, top: tag("غدة عرق", 430, 215, o > 0 ? 0 : (u - a) / 0.35, "#2f7ca3", 36) + tag("زيوت", 500, 160, (u - b) / 0.35, "#a8741a", 38) + (g > 0 && o <= 0 ? pbub(159, 330, (u - a) / 0.35, dropS(0, 0, 2.1, "#6fb7d8")) + noX(159, 330, 74, (u - a - 0.3) / 0.3) : "") + (o > 0 ? pbub(159, 330, (u - b) / 0.35, dropS(0, 0, 1.3, "#f4cf4e")) + tag("قليلة جدًا", 159, 230, nk(u, 11, "قليلة"), "#a8741a", 34) : "") });
});
// 12: المية بتهرب
shot(12, camMove([320, 560, 0.96], [320, 545, 1.0]), function (u, d, t) {
  var k = clamp((u - cue(12, "بتهرب") + 0.6) / 0.4); return blocks(t, { gl: 0.9, oil: 0.9, ev: Math.max(0.35, k), top: tag("أسرع بكتير!", 172, 150, nk(u, 12, "أسرع"), "#2f7ca3", 38) });
});
// 13: بتنشف فبتلحسها
shot(13, function (u, d) { var c = cue(13, "بتلحسها") - 0.25; return u < c ? [320, 540, lerp(1.0, 1.1, u / c)] : [320, 590, lerp(1.04, 1.2, ease((u - c) / 1.5))]; }, function (u, d, t) {
  var c = cue(13, "بتلحسها") - 0.25, i, S;
  if (u < c) { S = plainW("#c3d3dc") + manL(320, 520, 1.12, t, { mood: "firm" }, { fl: 1, crack: 1 }); for (i = 0; i < 9; i++) { var p = wrap(t * 0.9 + i / 9, 0, 1), y = 190 + (i * 113) % 760; S += op(Math.sin(p * 3.14), P_("M" + f(-160 + 840 * p) + " " + y + " q50 -24 100 0 t100 0", "#fff", 8)); } return S; }
  var v = u - c, q = 74 * ease(v / 0.35) * (1 - 0.0 * v), w = clamp((v - 0.5) / 1.4), ph = -1 + 2 * ease(w), tx = 150 * ph, D = lipD(q);
  var tg = '<g transform="translate(' + f(tx) + ' ' + f(16 + 20 * (1 - ph * ph)) + ') rotate(' + f(-13 * ph) + ')">' + shape("M-84 -30 C-92 40 -76 128 0 132 C76 128 92 40 84 -30 C40 -46 -40 -46 -84 -30 Z", "#e8737c", false, 4.4) + P_("M0 -24 V84", "#b9464f", 5) + P_("M-46 60 q10 34 34 40", "#ffc0c0", 8) + '</g>';
  return faceP(t, { fl: 1, open: q, dy: -20, crack: 1, wet: w, ex: '<g opacity="' + f(clamp(v / 0.3)) + '">' + tg + '</g>' });
});
// 14: الريق بيتبخر
shot(14, camMove([320, 580, 1.06], [320, 600, 1.26]), function (u, d, t) {
  var a = cue(14, "بيتبخر") - 0.2, b = cue(14, "ويسيبها"), w = 1 - ease((u - a) / 1.3), k = ease((u - b) / 0.9), S = "", i;
  if (w < 1) for (i = 0; i < 14; i++) { var p = wrap((u - a) * 0.75 + i / 14, 0, 1); if ((u - a) * 0.75 + i / 14 < 1 + 0.75) S += op((1 - p) * (1 - k), G(130 + (i * 89) % 390, 560 - 280 * p, 1, P_("M0 0 q-16 -20 0 -40 t0 -40", INK, 11) + P_("M0 0 q-16 -20 0 -40 t0 -40", "#e6f6fc", 7))); }
  return faceP(t, { fl: lerp(0.45, 1, k), dry: lerp(0.5, 1, k), crack: 0.35 + 0.65 * k, wet: w, top: S + pbub(480, 830, nk(u, 14, "ثواني،"), wallClock(0, 0, 66, t, 5)) + tag("أنشف من الأول!", 320, 945, nk(u, 14, "أنشف"), RED_, 38) });
});
// 15: الدايرة
var CYC = [[320, 316, "بتنشف", 0], [498, 560, "تلحس", 1], [320, 800, "تقشر", 2], [142, 560, "تشد", 3]];
shot(15, camMove([320, 575, 0.96], [320, 575, 1.0]), function (u, d, t) {
  var S = defsN() + plainW("#efe3cb"), a = [0, 0.15, 0, cue(15, "وتشد")], act = Math.floor(t * 2.2) % 4, i, L;
  var ring = "M320 320 a206 240 0 1 1 -0.1 0"; S += '<ellipse cx="320" cy="560" rx="200" ry="244" fill="none" stroke="' + INK + '" stroke-width="20"/><ellipse cx="320" cy="560" rx="200" ry="244" fill="none" stroke="' + ORANGE + '" stroke-width="13" stroke-dasharray="40 22" stroke-dashoffset="' + f(-t * 110) + '"/>';
  [45, 135, 225, 315].forEach(function (g) { var r = g * Math.PI / 180; S += G(320 + 200 * Math.sin(r), 560 - 244 * Math.cos(r), 1, shape("M-28 -30 L30 0 L-28 30 Z", ORANGE, false, 4), g); });
  CYC.forEach(function (c, i) { L = [{ fl: 0.3, crack: 1 }, { fl: 0.6, wet: 0.9, open: 40, ex: G(0, 44, 0.9, shape("M-84 -30 C-92 40 -76 128 0 132 C76 128 92 40 84 -30 C40 -46 -40 -46 -84 -30 Z", "#e8737c", false, 5)) }, { fl: 1, main: 1 }, { fl: 0.9, raw: [-80, 80], blood: 0.9 }][i]; L.w = 6; var on = act === i ? 1.1 : 1, k = pop((u + 0.15 - i * 0.12) / 0.3); S += G(c[0], c[1], on * k, lens(0, 0, 100, lipsP(0, i === 1 ? -20 : -8, 0.36, t, L) + (i === 3 ? stripP(-26, 14, 58, -34, 26, 18, 0.3, t) + pinch(56, -36, 0.36, -24, 0) : ""), SK1)) + G(c[0], c[1] + 116, k, tag(c[2], 0, 0, 1, i === 3 ? RED_ : INK, 30)); });
  return S + pbub(320, 560, nk(u, 15, "ميلحقش"), T("الجرح", 0, -10, 29, RED_, 900) + T("مش بيلم", 0, 28, 29, RED_, 900));
});
// 16: فازلين سادة
shot(16, function (u, d) { var c = cue(16, "سادة") - 0.1; return u < c ? [320, 560, lerp(1.0, 1.1, u / c)] : [320, 590, lerp(1.08, 1.18, ease((u - c) / 1.6))]; }, function (u, d, t) {
  var c = cue(16, "سادة") - 0.1, x = cue(16, "حط");
  if (u < c) { var k = ease((u - 0.4) / 0.7), up = ease((u - x) / 0.7), S = defsN() + plainW("#e4ead9") + R(-600, 860, 1900, 700, "#c79a63", 4) + P_("M-300 920 H1000", "#a9794a", 4) + jarP(300, 720, 1.15, t), fx = lerp(640, 300, k) + 60 * up, fy = lerp(420, 632, k) - 230 * up; return S + G(fx, fy, 1, fing(0, 0, 1.0, -34)) + (up > 0 ? shape("M" + f(fx - 40) + " " + f(fy + 6) + " q-16 -46 34 -56 q50 -10 62 20 q4 40 -40 48 q-40 6 -56 -12 Z", VAS, false, 4) : ""); }
  var v = u - c, w = ease(v / 1.2), n = nk(u, 16, "ريحة"), m = nk(u, 16, "نعناع.");
  return faceP(t, { fl: 0.8, vas: w, crack: 0.8, top: fing(lerp(150, 470, w) + 14 * Math.sin(t * 5) * (w >= 1 ? 1 : 0), 672 + 10 * Math.sin(t * 7), 0.9, 38) + pbub(170, 860, n, circle(0, 0, 74, "#fbf6e8", false, 4) + G(0, 6, 0.8, R(-34, -20, 68, 70, "#e7a7c4", 4, 8) + R(-14, -44, 28, 24, "#c9a24a", 4) + P_("M-30 -50 q-20 -8 -34 4 M-26 -62 q-16 -12 -30 -8", "#c56b97", 5))) + noX(170, 860, 74, n - 0.6) + pbub(170, 1030 - 170 + 0, 0, "") + pbub(360, 900, m, circle(0, 0, 74, "#fbf6e8", false, 4) + mintP(0, 0, 0.72)) + noX(360, 900, 74, m - 0.6) });
});
// 17: غطا الحلة
shot(17, function (u, d) { var c = cue(17, "بيحبس") - 0.15; return u < c ? [320, 540, lerp(1.0, 1.08, u / c)] : [320, lerp(520, 500, (u - c) / 2), lerp(1.04, 1.14, ease((u - c) / 1.8))]; }, function (u, d, t) {
  var c = cue(17, "بيحبس") - 0.15; if (u < c) return potP(t, Math.pow(clamp((u - cue(17, "زي")) / 0.6), 2));
  var v = u - c, S = lipCut(t, { flat: 1, vas: 1, crack: 0.8, wat: "hold" }), i; for (i = 0; i < 8; i++) { var p = Math.abs(Math.sin(t * 2.2 + i * 0.8)); S += circle(50 + i * 78, SYP + 24 - 0 * p, 0.01, WAT, false, 0) + (i % 2 || i === 4 ? "" : P_("M" + (60 + i * 78) + " " + f(SYP + 130) + " V" + f(SYP + 40 + 14 * p) + " m-16 18 l16 -18 l16 18", "#2f7ca3", 9)); }
  return S + tag("فازلين", 470, 290, v / 0.35, "#a8741a", 40) + tag("المية جوه", 180, 700, nk(u, 17, "المية"), "#2f7ca3", 38);
});
// 18: الشقوق بتلم
shot(18, camMove([320, 560, 1.1], [320, 540, 1.32]), function (u, d, t) {
  var k = ease((u - cue(18, "بتبدأ") + 0.1) / 1.6), n = clamp((u - cue(18, "وجلد") + 0.1) / 0.4);
  return lipCut(t, { flat: 1, vas: 1, crack: 0.9 * (1 - k), wat: "hold", newG: n }) + (n > 0 ? [170, 320, 470].map(function (x, i) { var q = 12 * Math.sin(t * 5 - i); return op(0.95 * n, bigUp(x, 640 - q, 550 - q, 26, OLIVE)); }).join("") : "") + tag("جلد جديد", 320, 705, n / 1, OLIVE, 42) + sparkle(320, 470, t, k * 0.9, 6, 150);
});
// 19: متشدهاش، رطبها وسيبها
shot(19, function (u, d) { var c = cue(19, "رطبها") - 0.12; return u < c ? [320, 600, lerp(1.08, 1.2, u / c)] : [320, 580, lerp(1.1, 1.0, ease((u - c) / 1))]; }, function (u, d, t) {
  var c = cue(19, "رطبها") - 0.12, x = cue(19, "متشدهاش،"); if (u < c) { var g = ease((u - 0.3) / 0.7), bk = ease((u - x) / 0.4), q = g * (1 - bk); return faceP(t, { fl: 0.45, main: 1, top: pinch(lerp(780, 372, q), lerp(920, 636, q), 0.92, 24, 26) + noX(330, 640, 132, nk(u, 19, "متشدهاش،", 0.3)) }); }
  var w = ease((u - c) / 0.55), s = clamp((u - cue(19, "وسيبها.")) / 0.25); return faceP(t, { fl: 0.45, main: 1, vas: w, gloss: w, top: fing(lerp(200, 480, w) + 420 * s, 676 + 200 * s, 0.9, 38) + check(500, 860, s) });
});
// 20: هتقع لوحدها
shot(20, function (u, d) { var c = cue(20, "من") - 0.15; return u < c ? [300, 520, lerp(1.06, 1.18, u / c)] : [320, 580, lerp(1.2, 1.04, ease((u - c) / 1.2))]; }, function (u, d, t) {
  var c = cue(20, "من") - 0.15, k = ease((u - 0.3) / 1.2), o = ease((u - cue(20, "هتقع") + 0.05) / 0.9);
  if (u < c) return lipCut(t, { lift: 0.34 + 0.03 * Math.sin(t * 3), under: k, newG: k * (1 - 0.4 * o), off: o }) + tag("جاهز", 320, 690, nk(u, 20, "يجهز،"), OLIVE, 42) + tag("لوحدها!", 460, 240, nk(u, 20, "لوحدها"), OLIVE, 42);
  var v = u - c, e = ease(v / 0.9); return faceP(t, { fl: 0.7, fall: 0.15 + 0.95 * clamp(v / 1.0), dry: 1 - e, gloss: e, top: sparkle(320, 590, t, e, 8, 270) + check(500, 850, nk(u, 20, "دم.")) });
});
// 21: دكتور جلدية
shot(21, function (u, d) { var c = cue(21, "روح") - 0.15; return u < c ? [320, 560, lerp(1.0, 1.05, u / c)] : [320, 560, lerp(1.0, 1.05, clamp((u - c) / 2.2))]; }, function (u, d, t) {
  var c = cue(21, "روح") - 0.15, i, n = Math.floor(clamp((u - cue(21, "تلات") + 0.4) / 0.9) * 3.01);
  if (u < c) { var S = defsN() + plainW("#ead6cc"); for (i = 0; i < 3; i++) S += calW(520 - i * 200, 290, 0.86, "أسبوع", "١٢٣"[i], (u + 0.1 - i * 0.2) / 0.3, 0);
    var a = cue(21, "بتقشر"), b = cue(21, "بتنزف،"); return S + pbub(320, 690, (u + 0.25) / 0.35, lens(0, 0, 210, lipsP(0, -14, 0.72, t, { fl: 1, crack: 1, raw: u > b - 0.2 ? [-70, 70] : null, blood: clamp((u - b + 0.2) / 0.6) }), SK1)) + tag("لسه بتقشر", 180, 930, (u - a + 0.1) / 0.3, "#a8741a", 34) + tag("أو بتنزف", 460, 930, (u - b + 0.1) / 0.3, RED_, 34); }
  return plainW("#d5e6e4") + R(500, 190, 100, 100, "#fbf6ea", 4, 8) + R(538, 204, 24, 72, RED_, 0, 3) + R(514, 228, 72, 24, RED_, 0, 3) + manK(320, 450, 1.05, t, { doc: 1, mood: "calm", look: [6, 12] }) + magn(430, 800, 92, t) + clipD("M345 800 a85 85 0 1 0 170 0 a85 85 0 1 0 -170 0 Z", R(300, 700, 300, 260, SK1, 0) + lipsP(430, 794, 0.3, t, { fl: 1, crack: 1, w: 6 })) + check(150, 770, (u - c - 0.2) / 0.3) + tag("دكتور جلدية", 320, 965, nk(u, 21, "لدكتور"), OLIVE, 36);
});
