// ══════════ المشاهد (السكريبت الجديد 0 لـ23) بالرسم القديم ══════════
function germ(x, y, s, t, i) { var g = ""; for (var k = 0; k < 6; k++) { var a = k / 6 * 6.283; g += line(Math.cos(a) * 24, Math.sin(a) * 18, Math.cos(a) * 38, Math.sin(a) * 30, INK, 2.4); } g += E(0, 0, 28, 20, "#9fbf6a", 2.4) + '<ellipse rx="28" ry="20" fill="url(#hatch)"/>' + circle(-8, -3, 4, "#5e7d33", false, 0) + circle(9, 5, 3, "#5e7d33", false, 0); return G(x + Math.sin(t * 2 + (i || 0)) * 6, y + Math.cos(t * 1.7 + (i || 0)) * 6, s, g, t * 20 + (i || 0) * 50); }
function stepBox(x, y, w, h, txt, k, hl) { if (k <= 0) return ""; return op(k, R(x - w / 2, y, w, h, hl ? "#f3e2b0" : "#f8f2e4", 2.6, 6) + '<rect x="' + f(x - w / 2) + '" y="' + f(y) + '" width="' + w + '" height="' + h + '" fill="url(#hatch)"/>' + T(txt, x, y + 46, 28, hl ? ORANGE : INK, 900)); }

// 0: سؤال: إزاي دعامة تشتغل بضغطة صباع؟
shot(0, camPush(320, 560, 1, 1.08), function (u, d, t) {
  var b = pop((u - 0.4) / 0.9), gl = 0.6 + 0.4 * Math.sin(t * 6), s = clinic(t);
  s += person(150, MANY, 2.9, POSE.THINK, { who: "nw" }) + person(500, MANY, 2.9, POSE.REACH, { who: "fikri", coat: true, flip: true });
  if (b > 0) s += G(320, 470, b, '<circle r="110" fill="url(#glowO)" opacity="' + f(gl) + '"/>' + gearS(0, 0, 92, t, 0.5, "#cdc9bb") + rr(-62, 10, 124, 40, 10, "#7a8c9a", 2.6) + E(0, 8, 50, 22, "#9b2f26", 2.6) + E(0, -6 + 3 * Math.sin(t * 7), 50, 24, ORANGE, 2.6) + E(-14, -14, 14, 6, "#f3a487", 0));
  return s + qMark(320, 300, (u - 1.2) / 0.8, t, 0.8);
});
// 1: فين بتستخبى جوه الجسم؟ القطاع بيترسم وعليه علامات استفهام
shot(1, camMove([350, 520, 1.0], [360, 540, 1.08]), function (u, d, t) {
  var rv = ease(u / 1.2), id = "rv" + (++CLIPN);
  var s = paper() + '<clipPath id="' + id + '"><rect x="-100" y="0" width="900" height="' + f(1100 * rv) + '"/></clipPath><g clip-path="url(#' + id + ')">' + sec(t, { k: 0 }) + '</g>';
  return s + qMark(RV[0], RV[1], (u - 0.9) / 0.6, t, 0.55) + qMark(PM[0] + 60, PM[1], (u - 1.4) / 0.6, t + 1, 0.55) + qMark(SPt(0, 80, 0)[0] - 70, SPt(0, 80, 0)[1], (u - 1.9) / 0.6, t + 2, 0.55);
});
// 2: الانتصاب الطبيعي: دم بيملا اسطوانتين زي البلونة
shot(2, camMove([350, 500, 1.1], [360, 520, 1.15]), function (u, d, t) {
  var fl = ease((u - 0.4) / 2.2);
  var s = SEC(t, { k: 0.85 * fl, fill: 0.9 * fl, art: 0.35 + 0.65 * ease((u - 0.2) / 0.6), aflow: 1, hlC: clamp((u - 0.4) / 0.5) * (1 - fl) });
  s += label(270, 520, 340, 860, "دم", ART, (u - 0.5) / 0.7, 17);
  s += inset(200, 230, 80, G(0, 0, 0.5 + 0.5 * fl, E(0, -10, 44, 54, "#c8463c", 2.6) + E(-14, -30, 10, 14, "#f3a487", 0) + line(0, 44, -6, 90, INK, 2)), (u - 1.2) / 0.6);
  return s + tag("زي البلونة", 200, 360, (u - 1.8) / 0.6, ORANGE, 22);
});
// 3: الشرايين أو الأعصاب تتعب (السكر، البروستاتا)
shot(3, camMove([350, 500, 1.15], [350, 510, 1.18]), function (u, d, t) {
  var s = SEC(t, { k: 0, fill: 0.15, art: 0.12, aflow: 0.3, drip: 1, plaque: clamp((u - 0.3) / 0.6), nerve: 1, nerveCut: (u - 1.0) / 0.6, hlP: clamp((u - 3.0) / 0.6) * (0.7 + 0.3 * Math.sin(t * 6)) });
  s += G(560, 230, 0.9, card(-70, -50, 140, 130) + sugarI(0, 0, 1, (u - 1.8) / 0.6) + T("السكر", 0, 66, 24, INK, 900));
  s += label(324, 576, 300, 860, "بروستاتا", ORANGE, (u - 3.0) / 0.7, 17);
  return s + tag("مش بيتملوا", 420, 930, (u - 4.4) / 0.6, ORANGE, 22);
});
// 4: الحبوب والحقن مجابوش نتيجة… الدعامة
shot(4, camPush(320, 560, 1, 1.06), function (u, d, t) {
  var h = 1.9, s;
  if (u < h + 0.3) {
    s = clinic(t) + person(110, MANY, 2.9, POSE.STAND, { who: "nw" }) + person(540, MANY, 2.9, POSE.REACH, { who: "fikri", coat: true, flip: true });
    var p1 = pop((u - 0.1) / 0.5), p2 = pop((u - 0.6) / 0.5);
    if (p1 > 0) s += G(320, 400, p1, card(-90, -90, 180, 180) + pillBottle(0, 0, 0.9));
    if (p2 > 0) s += G(320, 650, p2, card(-130, -70, 260, 140) + syringe(0, 0, 0.9, -12, 0.5 + 0.3 * Math.sin(t * 3)));
    s += crossMark(400, 330, 0.8, (u - 0.9) / 0.4) + crossMark(430, 600, 0.8, (u - 1.3) / 0.4);
    s = op(1 - clamp((u - h) / 0.3), s);
  } else s = "";
  var k = clamp((u - h) / 0.5);
  if (k > 0) { var y = lerp(-300, 560, ease(k)); s = paper() + s + '<circle cx="320" cy="' + f(y) + '" r="' + f(300 + 10 * Math.sin(t * 4)) + '" fill="url(#glowW)"/>' + infSet(300, y, 1.05, t, { inf: 0.4 }) + sparkle(320, y, t, clamp((u - h - 0.5) / 0.5), 7, 220) + tag("الدعامة", 320, 150, (u - h - 0.4) / 0.5, OLIVE, 34); }
  return s;
});
// 5: تلات أجزاء متوصلين بخراطيم
shot(5, camPush(320, 560, 1, 1.06), function (u, d, t) {
  var ex = ease(u / 1.0), s = paper() + infSet(250, 560, 1.15, t, { ex: ex, inf: 0.5 });
  s += callout("١", 160, 230, (u - 0.6) / 0.5) + callout("٢", 470, 280, (u - 1.1) / 0.5) + callout("٣", 470, 760, (u - 1.6) / 0.5);
  return s + tag("خراطيم رفيعة", 320, 960, (u - 2.3) / 0.6, BLUE, 24);
});
// 6: اسطوانتين سيليكون مكان الطبيعيين
shot(6, camMove([400, 620, 1.2], [430, 660, 1.4]), function (u, d, t) {
  var sp = 1 - ease((u - 0.3) / 1.0), sl = ease((u - 1.0) / 1.4);
  var s = SEC(t, { k: 0, sponge: sp, ghost: 1 - sp, pro: "inf", cyl: clamp((u - 0.9) / 0.3), slide: sl, infl: 0 });
  return s + label(SPt(0, 70, -6)[0], SPt(0, 70, -6)[1], 600, 900, "سيليكون", FLUD, (u - 2.4) / 0.7, 17);
});
// 7: خزان محلول ملح جنب المثانة
shot(7, camMove([380, 520, 1.2], [400, 490, 1.35]), function (u, d, t) {
  var s = SEC(t, { k: 0, sponge: 0, pro: "inf", cyl: 1, infl: 0, res: (u - 0.3) / 0.6, resV: 1, hlB: clamp((u - 2.6) / 0.5) * (0.6 + 0.4 * Math.sin(t * 5)) });
  s += label(RV[0] + 18, RV[1] - 18, 560, 350, "خزان", FLUD, (u - 0.8) / 0.7, 17) + tag("محلول ملح", 520, 250, (u - 1.5) / 0.6, BLUE, 22);
  return s + label(340, 420, 370, 300, "المثانة", "#b8862a", (u - 2.6) / 0.7, 17);
});
// 8: المضخة في كيس الخصيتين، قد حباية العنب
shot(8, camMove([420, 740, 1.4], [420, 760, 1.55]), function (u, d, t) {
  var s = SEC(t, { k: 0, sponge: 0, pro: "inf", cyl: 1, infl: 0, res: 1, resV: 1, pump: (u - 0.2) / 0.5, tubes: ease((u - 0.6) / 1.0) });
  return s + inset(290, 900, 70, grape(0, 14, 0.8), (u - 1.4) / 0.5) + label(PM[0] + 12, PM[1], 600, 900, "مضخة", FLUD, (u - 0.4) / 0.6, 16);
});
// 9: بيضغط على المضخة بصوابعه كذا مرة
shot(9, camMove([430, 760, 1.5], [430, 770, 1.6]), function (u, d, t) {
  var pr = u > 0.4 ? Math.abs(Math.sin((u - 0.4) * 4.2)) : 0, n = u < 0.4 ? 0 : Math.min(3, Math.floor((u - 0.4) * 4.2 / Math.PI) + 1);
  var s = SEC(t, { k: 0, sponge: 0, pro: "inf", cyl: 1, infl: 0.08 * n, res: 1, resV: 1, pump: 1, tubes: 1, press: pr });
  s += hand(PM[0] + 14 + 78 * 0.55 + 14 * (1 - pr), PM[1], 0.55, -90);
  return s + tag("ضغطة " + ar(n), 560, 930, n > 0 ? 1 : 0, ORANGE, 22);
});
// 10: كل ضغطة بتسحب من الخزان وتدفع في الاسطوانتين
shot(10, camMove([380, 540, 1.15], [395, 540, 1.16]), function (u, d, t) {
  var g = 0.25 + 0.4 * ease(u / d), pr = Math.abs(Math.sin(t * 6));
  var s = SEC(t, { k: g * 0.6, sponge: 0, pro: "inf", cyl: 1, infl: g, res: 1, resV: 1 - 0.75 * g, pump: 1, tubes: 1, flow: 1, press: pr });
  s += hand(PM[0] + 14 + 78 * 0.55 + 14 * (1 - pr), PM[1], 0.55, -90);
  return s + label(RV[0] + 18, RV[1] - 18, 560, 350, "خزان", FLUD, (u - 0.3) / 0.6, 17) + tag("بتسحب ← بتدفع", 330, 960, (u - 1.4) / 0.6, BLUE, 22);
});
// 11: يتملوا ويبقوا جامدين
shot(11, camMove([380, 540, 1.16], [380, 520, 1.12]), function (u, d, t) {
  var g = lerp(0.65, 1, ease(u / 2.2));
  var s = SEC(t, { k: lerp(0.4, 1, ease(u / 2.2)), sponge: 0, pro: "inf", cyl: 1, infl: g, res: 1, resV: 1 - 0.75 * g, pump: 1, tubes: 1, flow: g < 1 ? 1 : 0 });
  return s + tag("جامدين", 540, 300, (u - 2.2) / 0.6, ORANGE, 28) + check(540, 420, (u - 2.6) / 0.5);
});
// 12: زرار صغير في نفس المضخة
shot(12, camMove([420, 740, 1.4], [430, 760, 1.5]), function (u, d, t) {
  var bt = u > 0.9 && u < 1.6 ? 1 : 0;
  var s = SEC(t, { k: 1, sponge: 0, pro: "inf", cyl: 1, infl: 1, res: 1, resV: 0.25, pump: 1, tubes: 1, btn: bt });
  s += hand(PM[0] + 30, PM[1] - 30 - 78 * 0.5 - 8 * (1 - bt), 0.5, 180);
  return s + tag("زرار", 560, 920, (u - 0.5) / 0.5, ORANGE, 22);
});
// 13: الصمام يفتح، والمحلول يرجع للخزان
shot(13, camMove([395, 540, 1.16], [380, 540, 1.15]), function (u, d, t) {
  var g = 1 - ease((u - 0.4) / (d - 0.9));
  var s = SEC(t, { k: g, sponge: 0, pro: "inf", cyl: 1, infl: g, res: 1, resV: 1 - 0.75 * g, pump: 1, tubes: 1, flow: g < 1 && g > 0 ? -1 : 0 });
  return s + tag("الصمام يفتح", 540, 920, (u - 0.2) / 0.5, ORANGE, 22) + arrow(250, 250, RV[0] - 40, RV[1] - 20, FLUD, 4, clamp((u - 1.0) / 0.6));
});
// 14: محدش يقدر يشوفها من برّه
shot(14, camPush(320, 560, 1, 1.05), function (u, d, t) {
  var s = clinic(t) + person(320, MANY + 40, 2.5, POSE.SMILE, { who: "nw" });
  return s + check(480, 460, (u - 1.4) / 0.6) + tag("مش باينة", 480, 350, (u - 1.8) / 0.6, OLIVE, 28);
});
// 15: العملية ساعة تحت البنج، من جرح صغير
shot(15, camPush(320, 540, 1, 1.05), function (u, d, t) {
  var s = clinic(t) + G(150, 390, 1, card(-110, -110, 220, 220) + wallClock(0, -10, 80, t, 3) + T("ساعة", 0, 96, 24, INK, 900));
  var cut = clamp((u - 1.6) / 0.8);
  s += inset(470, 390, 120, R(-130, -130, 260, 260, SKINB, 0) + '<rect x="-130" y="-130" width="260" height="260" fill="url(#hatch)" opacity=".3"/>' + line(-30, 0, lerp(-30, 30, cut), 0, "#a03a30", 4) + (cut >= 1 ? [-20, 0, 20].map(function (x) { return line(x, -10, x, 10, INK, 2.4); }).join("") : "") + T("جرح صغير", 0, 60, 24, INK, 900), (u - 1.2) / 0.6);
  return s + person(320, MANY + 40, 2.5, POSE.REACH, { who: "fikri", coat: true });
});
// 16: بعد ٤ لـ٦ أسابيع الدكتور بيعلّمه يشغّلها
shot(16, camPush(320, 560, 1, 1.05), function (u, d, t) {
  var wk = Math.min(6, 1 + Math.floor(ease(u / (d * 0.7)) * 5.99));
  var s = clinic(t) + person(130, MANY, 2.9, POSE.STAND, { who: "nw" }) + person(520, MANY, 2.9, POSE.REACH, { who: "fikri", coat: true, flip: true });
  return s + calPage(320, 330, ar(wk), pop(u / 0.5)) + T("أسبوع", 320, 450, 28, INK, 800) + tag("من ٤ لـ٦ أسابيع", 320, 560, (u - 2.8) / 0.6, ORANGE, 24);
});
// 17: الإحساس والقذف زي ما هما، الأعصاب سليمة
shot(17, camMove([350, 500, 1.1], [360, 520, 1.15]), function (u, d, t) {
  var s = SEC(t, { k: 0, sponge: 0, pro: "inf", cyl: 1, infl: 0, res: 1, resV: 1, pump: 1, tubes: 1, nerve: ease(u / 1.2), sig: clamp((u - 1.0) / 1.0) });
  s += label(212, 560, 270, 860, "الأعصاب", "#b8862a", (u - 0.8) / 0.7, 17);
  return s + check(540, 330, (u - 2.4) / 0.6) + tag("سليمة", 540, 440, (u - 2.8) / 0.6, OLIVE, 24);
});
// 18: مش بتطوّل العضو، والالتهاب ~٢٪
shot(18, camPush(320, 560, 1, 1.05), function (u, d, t) {
  var h = d * 0.45, s = "";
  if (u < h + 0.4) s += op(1 - clamp((u - h) / 0.4), SEC(t, { k: 1, sponge: 0, pro: "inf", cyl: 1, infl: 1, res: 1, resV: 0.25, pump: 1, tubes: 1 }) + tag("نفس الطول", 320, 180, (u - 0.6) / 0.5, ORANGE, 28));
  var k2 = clamp((u - h) / 0.5);
  if (k2 > 0) { s = paper() + s; s += op(k2, G(320, 560, 1, card(-150, -150, 300, 300) + T("٢٪", 0, 40, 110, ORANGE, 900)));
    for (var i = 0; i < 4; i++) { var a = i / 4 * 6.283 + t * 0.4; s += op(k2, germ(320 + Math.cos(a) * 240, 560 + Math.sin(a) * 230, 1.1, t, i)); }
    s += tag("الالتهاب", 320, 230, (u - h - 0.4) / 0.6, ORANGE, 30); }
  return s;
});
// 19: أكتر من ٨٠٪ شغالة بعد ١٠ سنين
shot(19, camPush(320, 560, 1, 1.05), function (u, d, t) {
  var yr = Math.min(10, 1 + Math.floor(clamp(u / 1.8) * 10)), s = paper();
  s += calPage(320, 300, ar(yr), 1) + T("سنين", 320, 430, 30, INK, 800);
  var v = 0.8 * ease((u - 1.4) / 1.2);
  return s + gauge(320, 760, 170, v, t) + T(ar(Math.round(v * 100)) + "٪", 320, 850, 56, OLIVE, 900) + T("لسه شغالة", 320, 910, 28, INK, 800);
});
// 20: آخر حل، بس من أعلى العلاجات رضا (سلّم)
shot(20, camPush(320, 580, 1, 1.05), function (u, d, t) {
  var s = paper();
  s += stepBox(150, 820, 170, 200, "الحبوب", clamp((u - 0.2) / 0.4)) + stepBox(320, 680, 170, 340, "الحقن", clamp((u - 0.6) / 0.4)) + stepBox(490, 540, 170, 480, "الدعامة", clamp((u - 1.0) / 0.4), 1);
  s += pbub(150, 740, (u - 0.3) / 0.5, pillBottle(0, 0, 0.55)) + pbub(320, 610, (u - 0.7) / 0.5, syringe(0, 0, 0.55, -20, 0.5)) + pbub(490, 440, (u - 1.1) / 0.5, '<circle r="90" fill="url(#glowW)"/>' + infSet(-20, 0, 0.4, t, { inf: 0.6 }));
  return s + sparkle(490, 440, t, clamp((u - 1.6) / 0.5), 6, 110) + tag("أعلى رضا", 470, 240, (u - 2.2) / 0.6, OLIVE, 30);
});
// 21: ٩٠٪ راضيين، أكتر من الحبوب
shot(21, camPush(320, 560, 1, 1.05), function (u, d, t) {
  var s = paper(), n = counter(u, 0.3, 2.2, 0, 90);
  for (var i = 0; i < 10; i++) { var x = 120 + (i % 5) * 100, y = 620 + Math.floor(i / 5) * 120, k = pop((u - 0.3 - i * 0.12) / 0.4); if (k > 0) s += face(x, y, 1.3 * k, i < 9, i < 9 ? "#cfe0a8" : "#e9e2d0"); }
  s += T(ar(n) + "٪", 320, 420, 120, OLIVE, 900) + T("راضيين", 320, 500, 34, INK, 800);
  return s + tag("أكتر من الحبوب", 320, 920, (u - 3.0) / 0.6, ORANGE, 24);
});
// 22: والزوجات كمان، حياتهم اتحسنت
shot(22, camPush(320, 560, 1, 1.05), function (u, d, t) {
  var s = clinic(t) + person(220, MANY, 2.9, POSE.SMILE, { who: "nw" }) + flip(430, mom(430, MANY + 272, 1.0, t, { smile: 1, hand: [26, -200] }));
  for (var i = 0; i < 6; i++) { var p = (t * 0.35 + hash(i)) % 1; s += op(clamp((u - 0.6) / 0.5) * Math.sin(p * Math.PI), heart(220 + hash(i + 3) * 220, 380 - p * 220, 0.9 + hash(i) * 0.5, i % 2 ? "#c8323a" : ORANGE)); }
  return s + tag("اتحسنت", 470, 200, (u - 2.2) / 0.6, OLIVE, 32);
});
// 23: مشهد المتابعة: لايك + متابعة
shot(23, camPush(320, 540, 1, 1.03), function (u, d, t) {
  var s = paper() + pageCard(t, u > 2.5, pop(u / 0.5));
  s += likeIcon(150, 230, (u - 1.8) / 0.5, t);
  var tp = u > 2.35 && u < 2.6 ? 1 : 0;
  return s + op(clamp((u - 1.9) / 0.4) * (1 - clamp((u - 2.9) / 0.4)), hand(450, 700 + 10 * tp, 0.9, 0)) + op(clamp((u - 2.6) / 0.4), sparkle(450, 655, t, 1, 6, 150));
});
