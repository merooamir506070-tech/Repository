// ══ المشاهد (0 لـ23) ══
function K(u, a, b) { return clamp((u - a) / ((b || 0.6))); }
function pulse(u, per) { return Math.max(0, Math.sin(u / per * Math.PI * 2)); }

// 0: الراجل قلقان، وزرار بيتداس بصباع
shot(0, camPush(320, 560, 1, 1.07), function (u, d, t) {
  var s = nightRoom(t), pr = pulse(u - 0.6, 1.1);
  s += person(200, 679, 2.9, POSE.THINK, { who: "zizo" });
  s += qMark(200, 330, K(u, 0.3), t, 0.9);
  var bx = 470, by = 600, rp = (u * 0.9) % 1;
  s += op(K(u, 0.2), glow(bx, by, 170, "glowC", 0.5 + 0.4 * pr) + '<circle cx="' + bx + '" cy="' + by + '" r="' + f(70 + rp * 90) + '" fill="none" stroke="' + ORANGE + '" stroke-width="3" opacity="' + f(1 - rp) + '"/>' + '<circle cx="' + bx + '" cy="' + by + '" r="70" fill="#cfd6da" stroke="' + INK + '" stroke-width="3"/>' + '<circle cx="' + bx + '" cy="' + f(by + 4 * pr) + '" r="48" fill="' + mix("#c4532c", "#e88a5c", pr) + '" stroke="' + INK + '" stroke-width="3"/>');
  s += op(K(u, 0.4), finger(bx, by - 52 + 18 * pr, -90, 1.1));
  return s + tag("بضغطة صباع؟", 320, 160, K(u, 2.6, 0.5), AMB, 40);
});
// 1: فين الدعامة؟ صورة أشعة وعلامات استفهام
shot(1, camPush(360, 560, 1.05, 1.1), function (u, d, t) {
  var s = SEC(t, { k: 0, art: 0.5 }) + frameHud(70, 110, 500, 760);
  s += qMark(500, 610, K(u, 0.2), t, 0.6) + qMark(560, 420, K(u, 0.7), t + 1, 0.55) + qMark(540, 800, K(u, 1.2), t + 2, 0.55);
  return s;
});
// 2: الانتصاب الطبيعي: دم بيملا الاسطوانتين، زي البلونة
shot(2, camMove([370, 600, 1.15], [400, 580, 1.25]), function (u, d, t) {
  var bl = ease(K(u, 0.8, 2.2)), e = ease(K(u, 1.4, 2.4));
  var s = SEC(t, { k: e, fill: bl, aflow: 1, art: 0.8, hlC: K(u, 0.4, 0.6) * (1 - bl) });
  var q = CPt(e, 0.55);
  s += label(q[0], q[1], 560, 470, "اسطوانتين", AMB, K(u, 0.4, 0.8));
  s += inset(540, 300, 80, balloon(0, -10, 0.75, bl, t), K(u, 1.6));
  return s + tag("دم", 250, 300, K(u, 0.6), RED, 34) + op(K(u, 0.6), pth("M260 330 Q262 420 272 500", RED, 3, "none", ' stroke-dasharray="6 6"'));
});
// 3: الشرايين والأعصاب تعبانة
shot(3, camMove([350, 540, 1.08], [350, 560, 1.14]), function (u, d, t) {
  var s = SEC(t, { k: 0, art: u > 0.6 ? 0.15 : 0.5, plaque: K(u, 0.6, 0.8), nerve: K(u, 1.2), nerveCut: K(u, 3.6), fill: 0.15 + 0.06 * Math.sin(t * 3), hlP: K(u, 3.4) * 0.8 });
  s += label(268, 520, 210, 640, "الشرايين", RED, K(u, 0.3, 0.8)) + label(200, 300, 300, 200, "الأعصاب", YEL, K(u, 1.3, 0.8));
  s += pbub(540, 260, K(u, 2.2), sugarCube(0, 0, 1.1)) + tag("السكر", 540, 360, K(u, 2.4), AMB, 28);
  s += tag("البروستاتا", 230, 860, K(u, 3.4), AMB, 28) + op(K(u, 3.4), pth("M250 830 Q290 700 318 590", AMB, 3, "none", ' stroke-dasharray="6 6"'));
  return s + xMark(560, 560, K(u, 4.6), 0.9);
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
shot(6, camMove([410, 640, 1.35], [420, 660, 1.45]), function (u, d, t) {
  var k = ease(K(u, 0.6, 1.8)), sp = 1 - ease(K(u, 0.3, 0.8));
  var s = SEC(t, { k: 0, sponge: sp, ghost: 1 - sp, pro: "inf", cyl: K(u, 0.6, 0.3), slide: k, infl: 0 });
  var q = CPt(0, 0.6);
  return s + label(q[0], q[1], 400, 880, "سيليكون", SAL, K(u, 2.2, 0.8), 22);
});
// 7: الخزان جنب المثانة
shot(7, camMove([360, 520, 1.3], [360, 500, 1.4]), function (u, d, t) {
  var s = SEC(t, { k: 0, sponge: 0, pro: "inf", cyl: 1, infl: 0, res: K(u, 0.3, 0.6), resV: 1, hlB: K(u, 2.2, 0.5) * (0.6 + 0.4 * Math.sin(t * 5)) });
  s += label(452, 430, 490, 330, "خزان", SAL, K(u, 0.9, 0.8), 22) + label(300, 470, 270, 330, "المثانة", AMB, K(u, 2.2, 0.8), 22);
  return s + op(K(u, 1.4), tag("محلول ملح", 490, 270, 1, SAL, 22));
});
// 8: المضخة في الكيس، قد حباية العنب
shot(8, camMove([430, 740, 1.35], [440, 770, 1.55]), function (u, d, t) {
  var s = SEC(t, { k: 0, sponge: 0, pro: "inf", cyl: 1, infl: 0, res: 1, resV: 1, pump: K(u, 0.3, 0.5), tubes: ease(K(u, 1.2, 1.2)) });
  s += op(K(u, 0.5), '<circle cx="452" cy="800" r="' + f(34 + 3 * Math.sin(t * 5)) + '" fill="none" stroke="' + ORANGE + '" stroke-width="3" stroke-dasharray="7 5"/>');
  s += label(456, 820, 420, 920, "مضخة", AMB, K(u, 0.8, 0.8), 22);
  return s + inset(560, 620, 56, grape(0, 6, 0.75), K(u, 1.8));
});
// 9: بيضغط على المضخة بصوابعه كذا مرة
shot(9, camPush(320, 560, 1, 1.05), function (u, d, t) {
  var sq = u > 0.5 ? pulse(u - 0.5, 0.85) : 0, n = u < 0.5 ? 0 : Math.min(3, Math.floor((u - 0.5) / 0.85) + 1);
  var s = scanBg(t) + pumpClose(320, 600, 1.15, t, { sq: sq, fingers: K(u, 0.1, 0.4), flow: 1 });
  return s + tag("ضغطة " + ar(n), 320, 970, n > 0 ? 1 : 0, AMB, 34);
});
// 10: كل ضغطة بتسحب من الخزان وتدفع في الاسطوانتين
shot(10, camMove([420, 640, 1.2], [420, 640, 1.28]), function (u, d, t) {
  var g = 0.5 * ease(u / d), pr = pulse(u, 0.8);
  var s = SEC(t, { k: g, sponge: 0, pro: "inf", cyl: 1, infl: g, res: 1, resV: 1 - 0.75 * g, pump: 1, tubes: 1, flow: 1, press: pr });
  s += hand(499, 800 + 4 * pr, 0.6, -90);
  s += label(452, 430, 540, 340, "خزان", SAL, K(u, 0.3, 0.6), 22);
  var q = CPt(g, 0.6); return s + label(q[0], q[1], 580, 560, "اسطوانتين", SAL, K(u, 1.8, 0.6), 22);
});
// 11: يتملوا ويبقوا جامدين
shot(11, camMove([400, 620, 1.15], [410, 600, 1.2]), function (u, d, t) {
  var k = ease(K(u, 0.2, 2.4)), g = lerp(0.5, 1, k);
  var s = SEC(t, { k: g, sponge: 0, pro: "inf", cyl: 1, infl: g, res: 1, resV: 1 - 0.75 * g, pump: 1, tubes: 1, flow: k < 1 ? 1 : 0 });
  s += R(580, 250, 34, 220, "#f8f2e4", 2.4, 17) + R(584, 254 + 212 * (1 - k), 26, 212 * k, SAL, 0, 13, ' opacity=".8"');
  return s + T(ar(Math.round(100 * k)) + "٪", 597, 232, 28, SAL, 900) + tag("جامدين", 360, 200, K(u, 2.4), SAL, 36);
});
// 12: الزرار في المضخة
shot(12, camPush(320, 560, 1.02, 1.08), function (u, d, t) {
  var b = u > 1 ? pulse(u - 1, 1.2) : 0;
  var s = scanBg(t) + pumpClose(320, 640, 1.1, t, { btn: b, top: K(u, 0.3, 0.5), hlBtn: 1 });
  return s + label(340, 516, 520, 400, "زرار", AMB, K(u, 0.6, 0.8));
});
// 13: الصمام يفتح والمحلول يرجع للخزان
shot(13, camMove([400, 640, 1.18], [370, 600, 1.24]), function (u, d, t) {
  var k = ease(K(u, 0.4, 3.2)), g = 1 - k;
  var s = SEC(t, { k: g, sponge: 0, pro: "inf", cyl: 1, infl: g, res: 1, resV: 1 - 0.75 * g, pump: 1, tubes: 1, flow: k < 1 && u > 0.4 ? -1 : 0, btn: u < 1.2 ? pulse(u, 0.9) : 0 });
  s += label(452, 772, 560, 880, "الصمام", AMB, K(u, 0.2, 0.6), 22);
  return s + op(K(u, 1.5), pth("M500 720 Q520 600 480 470", SAL, 4) + pth("M472 482 L480 468 L492 480", SAL, 4));
});
// 14: محدش يشوفها من برّه
shot(14, camPush(320, 600, 1, 1.05), function (u, d, t) {
  var s = nightRoom(t) + person(320, 729, 2.9, POSE.SMILE, { who: "zizo" });
  var my = lerp(640, 780, (Math.sin(u * 2.4) + 1) / 2);
  s += op(K(u, 0.2) * (1 - K(u, 2.1, 0.3)), magnifier(lerp(380, 300, (Math.sin(u * 1.7) + 1) / 2), my, 1, t));
  return s + check(500, 300, K(u, 2.2)) + tag("مش باينة", 320, 160, K(u, 2.3), GRN, 36);
});
// 15: العملية حوالي ساعة تحت البنج، جرح صغير
shot(15, camPush(320, 560, 1, 1.05), function (u, d, t) {
  var s = orRoom(t) + person(190, 699, 2.9, POSE.REACH, { who: "fikri", coat: true });
  s += clockW(470, 560, 70, 0.85 * ease(u / d), t) + tag("ساعة", 470, 680, K(u, 0.6), AMB, 30);
  var mini = G(0, 0, 1.3, G(-430, -700, 1, sec(t, { k: 0, sponge: 0, pro: "inf", cyl: 1, res: 1, resV: 1, pump: 1, tubes: 1 }) + op(K(u, 2), pth("M404 716 Q422 726 440 716", RED, 5))));
  return s + inset(470, 850, 100, mini, K(u, 1.6)) + op(K(u, 2.6), T("جرح صغير", 470, 980, 24, RED, 800));
});
// 16: بعد ٤–٦ أسابيع الدكتور بيعلّمه
shot(16, camPush(320, 560, 1, 1.05), function (u, d, t) {
  var s = scanBg(t), wk = Math.min(6, 1 + Math.floor(ease(u / (d * 0.75)) * 5.99));
  s += calPage(320, 360, ar(wk), "أسبوع", K(u, 0.1));
  s += person(170, 739, 2.9, POSE.REACH, { who: "fikri", coat: true }) + person(480, 739, 2.9, POSE.SMILE, { who: "zizo", flip: true });
  return s + tag("من ٤ لـ٦ أسابيع", 320, 160, K(u, 2.8), AMB, 30);
});
// 17: الإحساس والقذف بيفضلوا، والأعصاب سليمة
shot(17, camMove([340, 560, 1.08], [350, 580, 1.14]), function (u, d, t) {
  var s = SEC(t, { k: 1, sponge: 0, pro: "inf", cyl: 1, infl: 1, res: 1, resV: 0.25, pump: 1, tubes: 1, nerve: K(u, 0.2, 1), sig: ((u - 1.2) * 0.5) % 1, art: 0.6 });
  s += label(200, 300, 300, 200, "الأعصاب", YEL, K(u, 1.2, 0.8));
  return s + check(540, 330, K(u, 2.4)) + tag("سليمة", 540, 440, K(u, 2.8), GRN, 30);
});
// 18: مش بتطوّل، وخطر الالتهاب ٢٪
shot(18, camPush(380, 580, 1, 1.05), function (u, d, t) {
  var h = d * 0.45, s = scanBg(t);
  if (u < h + 0.4) s += op(1 - K(u, h, 0.4), sec(t, { k: 1, sponge: 0, pro: "inf", cyl: 1, infl: 1, res: 1, resV: 0.25, pump: 1, tubes: 1 }) + ruler(560, 480, 150, K(u, 0.4, 0.8)) + tag("نفس الطول", 320, 220, K(u, 1, 0.5), AMB, 34));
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
  return s + pbub(470, 330, K(u, 2.6), glow(0, 0, 90, "glowA", 0.7) + person(0, 110, 1.6, POSE.SMILE, { who: "zizo" }));
});
// 22: الزوجات كمان، حياتهم اتحسنت
shot(22, camPush(320, 600, 1, 1.06), function (u, d, t) {
  var s = nightRoom(t) + glow(320, 560, 300, "glowA", 0.35 * K(u, 0.6));
  s += person(230, 729, 2.9, POSE.SMILE, { who: "zizo" }) + flip(430, mom(430, 1001, 1.0, t, { smile: 1, hand: [26, -200] }));
  for (var i = 0; i < 7; i++) { var p = (t * 0.35 + hash(i)) % 1; s += op(K(u, 0.8) * Math.sin(p * Math.PI), heart(200 + hash(i + 3) * 240, 520 - p * 300, 0.9 + hash(i) * 0.6, i % 2 ? RED : "#ff8fa3")); }
  return s + tag("اتحسنت", 320, 170, K(u, 2.4), AMB, 38);
});
// 23: مشهد المتابعة: لايك + متابعة
shot(23, camPush(320, 540, 1, 1.03), function (u, d, t) {
  var tap = u > 2.35, s = paper() + pageCard(t, u > 2.5, pop(u / 0.5));
  s += likeIcon(150, 230, (u - 1.8) / 0.5, t);
  var hk = K(u, 1.9, 0.4) * (1 - K(u, 2.9, 0.4));
  s += op(hk, tapHand(470, 690, 1.1, tap && u < 2.6 ? 1 : 0));
  return s + op(K(u, 2.6), sparkle(450, 655, t, 1, 6, 150));
});
