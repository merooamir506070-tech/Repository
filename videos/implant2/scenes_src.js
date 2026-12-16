// ══ المشاهد (0 لـ23) ══
function K(u, a, b) { return clamp((u - a) / ((b || 0.6))); }
function pulse(u, per) { return Math.max(0, Math.sin(u / per * Math.PI * 2)); }

// 0: الراجل قلقان، وزرار بيتداس بصباع
shot(0, camPush(320, 560, 1, 1.07), function (u, d, t) {
  var s = nightRoom(t), pr = pulse(u - 0.6, 1.1);
  s += person(200, 940, 1.3, t, mixo(MAN, { expr: u > 3 ? "calm" : "worry" }));
  s += qMark(200, 330, K(u, 0.3), t, 0.9);
  var bx = 470, by = 600, rp = (u * 0.9) % 1;
  s += op(K(u, 0.2), glow(bx, by, 170, "glowC", 0.5 + 0.4 * pr) + '<circle cx="' + bx + '" cy="' + by + '" r="' + f(70 + rp * 90) + '" fill="none" stroke="' + ORANGE + '" stroke-width="3" opacity="' + f(1 - rp) + '"/>' + '<circle cx="' + bx + '" cy="' + by + '" r="70" fill="#cfd6da" stroke="' + INK + '" stroke-width="3"/>' + '<circle cx="' + bx + '" cy="' + f(by + 4 * pr) + '" r="48" fill="' + mix("#c4532c", "#e88a5c", pr) + '" stroke="' + INK + '" stroke-width="3"/>');
  s += op(K(u, 0.4), finger(bx, by - 52 + 18 * pr, -90, 1.1));
  return s + tag("بضغطة صباع؟", 320, 160, K(u, 2.6, 0.5), AMB, 40);
});
// 1: فين الدعامة؟ صورة أشعة وعلامات استفهام
shot(1, camPush(320, 600, 1, 1.06), function (u, d, t) {
  var s = scanBg(t) + bodyScan(t, { art: 0.5 }) + frameHud(70, 90, 500, 920);
  s += qMark(412, 560, K(u, 0.2), t, 0.6) + qMark(320, 760, K(u, 0.7), t + 1, 0.6) + qMark(420, 860, K(u, 1.2), t + 2, 0.55);
  return s;
});
// 2: الانتصاب الطبيعي: دم بيملا الاسطوانتين، زي البلونة
shot(2, camMove([320, 640, 1.08], [330, 600, 1.15]), function (u, d, t) {
  var bl = ease(K(u, 0.8, 2.2)), e = 0.3 * ease(K(u, 1.6, 2.2));
  var s = scanBg(t) + bodyScan(t, { art: 1, blood: bl, e: e });
  s += label(310, 720, 250, 870, "اسطوانتين", AMB, K(u, 0.4, 0.8));
  s += inset(520, 300, 95, balloon(0, -10, 0.85, bl, t), K(u, 1.6));
  return s + tag("دم", 160, 360, K(u, 0.6), RED, 34);
});
// 3: الشرايين والأعصاب تعبانة
shot(3, camMove([320, 560, 1.05], [320, 590, 1.1]), function (u, d, t) {
  var s = scanBg(t) + bodyScan(t, { art: 1, artBad: u > 0.6, nerve: K(u, 1.2), nerveBad: 1, blood: 0.18 + 0.08 * Math.sin(t * 3) });
  s += label(268, 470, 200, 400, "الشرايين", RED, K(u, 0.3, 0.8)) + label(300, 560, 200, 520, "الأعصاب", YEL, K(u, 1.3, 0.8));
  s += pbub(520, 300, K(u, 2.2), sugarCube(0, 0, 1.2)) + tag("السكر", 520, 400, K(u, 2.4), AMB, 28);
  s += tag("البروستاتا", 500, 700, K(u, 3.4), AMB, 28) + op(K(u, 3.4), neon(pth("M440 690 Q380 650 340 630", AMB, 3, "none", ' stroke-dasharray="6 6"')));
  return s + xMark(160, 860, K(u, 4.6), 0.9);
});
// 4: الحبوب والحقن مانفعوش، فبييجي دور الدعامة
shot(4, camPush(320, 560, 1, 1.06), function (u, d, t) {
  var s = scanBg(t), fd = 1 - K(u, 1.8, 0.5);
  s += op(fd, pbub(190, 420, K(u, 0.1), pills(0, 0, 1.25, t)) + pbub(450, 430, K(u, 0.5), syringe(0, 0, 1.2, -30, 0.5 + 0.4 * Math.sin(t * 3))) + xMark(190, 420, K(u, 0.9), 1.3) + xMark(450, 430, K(u, 1.3), 1.3));
  var k = K(u, 1.9, 0.7);
  if (k > 0) s += op(k, glow(320, 560, 330, "glowC", 0.6) + deviceBP(330, 560, 1.15 * (0.8 + 0.2 * ease(k)), t, { fill: 0.3, flow: 1 }) + sparkle(320, 560, t, k, 7, 260));
  return s + tag("الدعامة", 320, 900, K(u, 2.3), AMB, 40);
});
// 5: تلات أجزاء متوصلين بخراطيم
shot(5, camMove([320, 560, 1.0], [320, 560, 1.06]), function (u, d, t) {
  var s = scanBg(t) + frameHud(60, 150, 520, 760);
  var P = [K(u, 0.2, 1), K(u, 0.7, 1), K(u, 1.2, 1)];
  s += deviceBP(330, 540, 1.25, t, { parts: P, tubes: K(u, 1.8), flow: u > 2.2 ? 1 : 0, fill: 0.2 });
  s += callout("١", 120, 260, K(u, 0.3)) + callout("٢", 560, 240, K(u, 0.8)) + callout("٣", 560, 800, K(u, 1.3));
  s += label(250, 790, 200, 900, "خراطيم", CY, K(u, 2.2, 0.8));
  return s;
});
// 6: الاسطوانتين السيليكون مكان الطبيعيين
shot(6, camMove([320, 700, 1.3], [320, 720, 1.5]), function (u, d, t) {
  var k = ease(K(u, 0.8, 1.6));
  var s = scanBg(t) + bodyScan(t, { cyl: k, nat: 1 - k, hl: k > 0.5 ? "cyl" : "", tubes: 0 });
  s += op(K(u, 0.5) * (1 - k), neon(pth("M220 760 L270 760", AMB, 4) + pth("M262 752 L274 760 L262 768", AMB, 4)));
  return s + label(306, 770, 250, 880, "سيليكون", SAL, K(u, 1.8, 0.8), 20);
});
// 7: الخزان جنب المثانة
shot(7, camMove([330, 650, 1.25], [350, 600, 1.4]), function (u, d, t) {
  var s = scanBg(t) + bodyScan(t, { cyl: 1, res: K(u, 0.3, 1), tubes: 0, hl: u > 2 ? "blad" : "res" });
  s += label(440, 548, 470, 450, "خزان", SAL, K(u, 0.9, 0.8), 20) + label(290, 580, 250, 470, "المثانة", AMB, K(u, 2.2, 0.8), 20);
  return s + op(K(u, 1.4), tag("محلول ملح", 440, 680, 1, SAL, 20));
});
// 8: المضخة في الكيس، قد حباية العنب
shot(8, camMove([340, 740, 1.3], [350, 780, 1.45]), function (u, d, t) {
  var s = scanBg(t) + bodyScan(t, { cyl: 1, res: 1, pump: K(u, 0.3, 1), tubes: 0, hl: "pump" });
  s += label(394, 836, 450, 920, "مضخة", AMB, K(u, 0.8, 0.8), 20);
  return s + inset(470, 660, 66, grape(0, 6, 0.9), K(u, 1.8));
});
// 9: بيضغط على المضخة بصوابعه كذا مرة
shot(9, camPush(320, 560, 1, 1.05), function (u, d, t) {
  var sq = u > 0.5 ? pulse(u - 0.5, 0.85) : 0, n = u < 0.5 ? 0 : Math.min(3, Math.floor((u - 0.5) / 0.85) + 1);
  var s = scanBg(t) + pumpClose(320, 600, 1.15, t, { sq: sq, fingers: K(u, 0.1, 0.4), flow: 1 });
  return s + tag("ضغطة " + ar(n), 320, 970, n > 0 ? 1 : 0, AMB, 34);
});
// 10: كل ضغطة بتسحب من الخزان وتدفع في الاسطوانتين
shot(10, camMove([350, 700, 1.25], [340, 690, 1.3]), function (u, d, t) {
  var fl = 0.55 * ease(u / d), pr = pulse(u, 0.8);
  var s = scanBg(t) + bodyScan(t, { dev: 1, fill: fl, flow: 1, press: pr, hl: pr > 0.6 ? "pump" : "" });
  s += label(446, 560, 470, 450, "خزان", SAL, K(u, 0.3, 0.6), 20) + label(306, 760, 270, 880, "اسطوانتين", SAL, K(u, 1.8, 0.6), 20);
  return s;
});
// 11: يتملوا ويبقوا جامدين
shot(11, camMove([330, 640, 1.15], [330, 600, 1.2]), function (u, d, t) {
  var k = ease(K(u, 0.2, 2.4));
  var s = scanBg(t) + bodyScan(t, { dev: 1, fill: lerp(0.55, 1, k), e: k, flow: k < 1 ? 1 : 0, hl: k > 0.9 ? "cyl" : "" });
  s += R(500, 340, 34, 360, "#f8f2e4", 2.4, 17) + R(504, 344 + 352 * (1 - k), 26, 352 * k, SAL, 0, 13, ' opacity=".8"');
  return s + T(ar(Math.round(100 * k)) + "٪", 517, 320, 32, SAL, 900) + tag("جامدين", 320, 200, K(u, 2.4), SAL, 36);
});
// 12: الزرار في المضخة
shot(12, camPush(320, 560, 1.02, 1.08), function (u, d, t) {
  var b = u > 1 ? pulse(u - 1, 1.2) : 0;
  var s = scanBg(t) + pumpClose(320, 640, 1.1, t, { btn: b, top: K(u, 0.3, 0.5), hlBtn: 1 });
  return s + label(340, 516, 520, 400, "زرار", AMB, K(u, 0.6, 0.8));
});
// 13: الصمام يفتح والمحلول يرجع للخزان
shot(13, camMove([330, 620, 1.15], [340, 660, 1.22]), function (u, d, t) {
  var k = ease(K(u, 0.4, 3.2));
  var s = scanBg(t) + bodyScan(t, { dev: 1, fill: 1 - k, e: 1 - k, flow: k < 1 ? -1 : 0, hl: u < 1.2 ? "pump" : "res" });
  s += label(370, 806, 450, 930, "الصمام", AMB, K(u, 0.2, 0.6), 20);
  return s + op(K(u, 1.5), neon(pth("M470 760 Q500 650 460 590", SAL, 4) + pth("M452 600 L460 588 L470 602", SAL, 4)));
});
// 14: محدش يشوفها من برّه
shot(14, camPush(320, 600, 1, 1.05), function (u, d, t) {
  var s = nightRoom(t) + person(320, 990, 1.45, t, mixo(MAN, { expr: "smile", arm: "hip" }));
  var my = lerp(640, 780, (Math.sin(u * 2.4) + 1) / 2);
  s += op(K(u, 0.2) * (1 - K(u, 2.1, 0.3)), magnifier(lerp(380, 300, (Math.sin(u * 1.7) + 1) / 2), my, 1, t));
  return s + check(500, 300, K(u, 2.2)) + tag("مش باينة", 320, 160, K(u, 2.3), GRN, 36);
});
// 15: العملية حوالي ساعة تحت البنج، جرح صغير
shot(15, camPush(320, 560, 1, 1.05), function (u, d, t) {
  var s = orRoom(t) + person(170, 960, 1.15, t, mixo(DOC, { mask: 1, arm: "press" }));
  s += clockW(470, 560, 70, 0.85 * ease(u / d), t) + tag("ساعة", 470, 680, K(u, 0.6), AMB, 30);
  var mini = G(0, 0, 1.5, G(-320, -710, 1, bodyScan(t, { dev: 1, inc: K(u, 2) })));
  return s + inset(470, 850, 100, mini, K(u, 1.6)) + op(K(u, 2.6), T("جرح صغير", 470, 980, 24, RED, 800));
});
// 16: بعد ٤–٦ أسابيع الدكتور بيعلّمه
shot(16, camPush(320, 560, 1, 1.05), function (u, d, t) {
  var s = scanBg(t), wk = Math.min(6, 1 + Math.floor(ease(u / (d * 0.75)) * 5.99));
  s += calPage(320, 360, ar(wk), "أسبوع", K(u, 0.1));
  s += person(170, 1000, 1.05, t, mixo(DOC, { arm: "wave", expr: "smile" })) + person(470, 1000, 1.05, t, mixo(MAN, { expr: "smile" }));
  return s + tag("من ٤ لـ٦ أسابيع", 320, 560, K(u, 2.8), AMB, 30);
});
// 17: الإحساس والقذف بيفضلوا، والأعصاب سليمة
shot(17, camMove([320, 600, 1.08], [320, 620, 1.14]), function (u, d, t) {
  var s = scanBg(t) + bodyScan(t, { dev: 1, nerve: K(u, 0.2, 1), art: 0.6 });
  s += label(300, 560, 210, 470, "الأعصاب", YEL, K(u, 1.2, 0.8));
  return s + check(500, 330, K(u, 2.4)) + tag("سليمة", 500, 440, K(u, 2.8), GRN, 30);
});
// 18: مش بتطوّل، وخطر الالتهاب ٢٪
shot(18, camPush(320, 600, 1, 1.05), function (u, d, t) {
  var h = d * 0.45, s = scanBg(t);
  if (u < h + 0.4) s += op(1 - K(u, h, 0.4), bodyScan(t, { dev: 1 }) + ruler(240, 672, 150, K(u, 0.4, 0.8)) + tag("نفس الطول", 320, 220, K(u, 1, 0.5), AMB, 34));
  var k2 = K(u, h, 0.5);
  if (k2 > 0) { s += op(k2, shield(320, 560, 1.6, K(u, h + 1.4)));
    for (var i = 0; i < 4; i++) { var a = i / 4 * 6.283 + t * 0.4, r = lerp(260, 170, ease(K(u, h, 1.2))); s += op(k2, bacterium(320 + Math.cos(a) * r, 560 + Math.sin(a) * r * 0.9, 1.1, t, i)); }
    s += tag("الالتهاب ~٢٪", 320, 230, K(u, h + 0.6), RED, 34); }
  return s;
});
// 19: ٨٠٪ شغالة بعد ١٠ سنين
shot(19, camPush(320, 560, 1, 1.05), function (u, d, t) {
  var s = scanBg(t), yr = counter(u, 0.2, d * 0.7, 0, 10);
  s += T("بعد " + ar(yr) + " سنين", 320, 240, 44, INK, 900);
  for (var i = 0; i < 10; i++) { var x = 140 + (i % 5) * 90, y = 470 + Math.floor(i / 5) * 170, on = i < 8 ? 1 : 0, k = K(u, 0.4 + i * 0.12, 0.4); s += pbub(x, y, k, (on ? glow(0, 0, 60, "glowC", 0.6) : "") + implantIcon(0, 0, 0.95, on)); }
  return s + tag("+٨٠٪ شغالة", 320, 860, K(u, 2.6), SAL, 40);
});
// 20: آخر حل بس من أعلى العلاجات في الرضا (سلّم)
shot(20, camPush(320, 580, 1, 1.05), function (u, d, t) {
  var s = scanBg(t), st = [[150, 840, pills, "الحبوب"], [320, 680, null, "الحقن"], [490, 520, null, "الدعامة"]];
  st.forEach(function (q, i) { var k = K(u, 0.2 + i * 0.5, 0.5); if (k <= 0) return; s += op(k, '<rect x="' + (q[0] - 80) + '" y="' + q[1] + '" width="160" height="' + (1000 - q[1]) + '" fill="' + (i == 2 ? "#f3e2b0" : "#f8f2e4") + '" stroke="' + INK + '" stroke-width="2.6"/><rect x="' + (q[0] - 80) + '" y="' + q[1] + '" width="160" height="' + (1000 - q[1]) + '" fill="url(#hatch)"/>' + T(q[3], q[0], q[1] + 50, 28, i == 2 ? AMB : INK, 800)); });
  s += pbub(150, 760, K(u, 0.3), pills(0, 0, 0.6, t)) + pbub(320, 610, K(u, 0.8), syringe(0, 0, 0.7, -30, 0.5)) + pbub(490, 440, K(u, 1.3), glow(0, 0, 90, "glowA", 0.8) + implantIcon(0, 0, 1.5, 1));
  return s + op(K(u, 1.8), sparkle(490, 440, t, 1, 6, 110)) + tag("أعلى رضا", 470, 250, K(u, 2.4), AMB, 36);
});
// 21: ٩٠٪ راضيين، أكتر من الحبوب
shot(21, camPush(320, 580, 1, 1.04), function (u, d, t) {
  var s = scanBg(t) + R(80, 880, 480, 3, INK, 0);
  s += bar(200, 880, 120, 470, SAL, K(u, 0.3, 1.4), "الدعامة", ar(counter(u, 0.3, 1.7, 0, 90)) + "٪") + bar(410, 880, 120, 300, GREY, K(u, 1.8, 1.2), "الحبوب", "أقل");
  return s + pbub(470, 330, K(u, 2.6), glow(0, 0, 90, "glowA", 0.7) + person(0, 150, 0.6, t, mixo(MAN, { expr: "happy", arm: "wave" })));
});
// 22: الزوجات كمان، حياتهم اتحسنت
shot(22, camPush(320, 600, 1, 1.06), function (u, d, t) {
  var s = nightRoom(t) + glow(320, 560, 300, "glowA", 0.35 * K(u, 0.6));
  s += person(230, 990, 1.3, t, mixo(MAN, { expr: "happy" })) + person(410, 990, 1.26, t, mixo(WIFE, { expr: "happy", arm: "heart" }));
  for (var i = 0; i < 7; i++) { var p = (t * 0.35 + hash(i)) % 1; s += op(K(u, 0.8) * Math.sin(p * Math.PI), heart(200 + hash(i + 3) * 240, 520 - p * 300, 0.9 + hash(i) * 0.6, i % 2 ? RED : "#ff8fa3")); }
  return s + tag("اتحسنت", 320, 170, K(u, 2.4), AMB, 38);
});
// 23: مشهد المتابعة: لايك + متابعة
shot(23, camPush(320, 540, 1, 1.03), function (u, d, t) {
  var tap = u > 2.35, s = paper() + pageCardN(t, u > 2.5, K(u, 0, 0.5));
  s += likeIconN(150, 230, K(u, 1.8, 0.5), t);
  var hk = K(u, 1.9, 0.4) * (1 - K(u, 2.9, 0.4));
  s += op(hk, tapHand(470, 690, 1.1, tap && u < 2.6 ? 1 : 0));
  return s + op(K(u, 2.6), sparkle(450, 655, t, 1, 6, 150));
});
