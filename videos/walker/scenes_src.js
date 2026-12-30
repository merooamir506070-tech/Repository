// أضرار المشاية: مشهد لكل سطر. العالم 640×1045. أفكار المشاهد من الفيديو المرجعي، والرسم رسمنا
var WF = 915, WS = 1.62, FLR = "#dcc7a0";
function big(t, o, col) { return xpaper(col || "#f3c0a8") + R(-700, WF, 2040, 800, FLR, 2.6) + babyW(310, WF, WS, t, Object.assign({ x: 1 }, o)); }
function dash(x1, y1, x2, y2, col, w) { return line(x1, y1, x2, y2, col, w || 5, ' stroke-dasharray="15 12"'); }
// وقعة خفيفة على المقعدة: k من 0 واقف لـ1 قاعد
function fallT(X, FL, s, t, k, o) {
  var y = lerp(FL - 122 * s, FL - 30 * s, k), fx = lerp(-2, 96, ease(k)), fy = (FL - 11 * s - y) / s; return E(X, FL + 3, 56 * s, 7 * s, "#a98d62", 0, ' opacity=".5"') + tod(X - 26 * k * s, y, s, t, Object.assign({ lean: -10 * Math.sin(k * 3.14), na: 6 * k, ha: 4, f1: [fx - 3, fy, -40 * k], f2: [fx + 9, fy - 6 * k, -46 * k], a1: [lerp(20, 70, k) - 60 * Math.sin(k * 3.14), lerp(-10, 40, k) - 60 * Math.sin(k * 3.14)], a2: [lerp(150, 60, k) + 40 * Math.sin(k * 3.14), lerp(170, 20, k)] }, o || {}));
}

// 0: الطفل في المشاية وبيبقى شفاف ورجليه منوّرة أحمر
shot(0, camMove([330, 600, 1.0], [325, 610, 1.1]), function (u, d, t) {
  var a = cue(0, "بتعلّم"), k = ease((u - a) / 0.35), s = lounge(t, { nosofa: 1 }), x = 270 + 24 * u;
  s += op(1 - k, babyW(x, WF, 1.5, t, {})) + op(k, glowC(x, WF - 150, 260, "gR", 0.4) + babyW(x, WF, 1.5, t, { x: 1, lg: [SPR, 1], ft: [SPR, 1] }));
  return s + qMark(545, 420, nk(u, 0, "المشي؟"), t, 1.1);
});
// 1: الأب فرحان، وبعدين العكس
shot(1, camMove([320, 580, 1.02], [330, 620, 1.12]), function (u, d, t) {
  var b = cue(1, "العكس."), k = ease((u - b + 0.1) / 0.4), h = 700 - 14 * Math.abs(Math.sin(t * 6)) * (1 - k), D = dad(120, 890, 1, t, { mood: k > 0.5 ? "calm" : "laugh", tilt: 6, h1: [220, lerp(h, 800, k)], h2: [236, lerp(h - 14, 790, k)], a1: lerp(-60, 0, k), a2: lerp(-60, 0, k), legs: KNEEL }), s = lounge(t, { nosofa: 1 });
  s += D.back + D.front + babyW(445, WF + 14, 0.92, t, { mood: k > 0.5 ? "worry" : "smile" });
  s += pbub(330, 400, nk(u, 1, "يمشي"), card(-190, -76, 380, 142) + T(k > 0.4 ? "بيتأخر؟" : "هيمشي بدري!", 0, -16, 44, k > 0.4 ? RED : GRN, 900) + hbar(-150, 2, 300, lerp(0.85, 0.22, k) + 0.02 * Math.sin(t * 6), k > 0.4 ? RED : GRN, "", t));
  return s;
});
// 2: مشاية فاضية وعلامات استفهام
shot(2, camPush(320, 600, 1.0, 1.08), function (u, d, t) {
  var s = xpaper("#d6e2ea") + R(-700, WF, 2040, 800, FLR, 2.6); s += emptyW(320 + 26 * Math.sin(t * 1.6), WF, 1.75, t);
  return s + qMark(150, 420, (u - 0.1) / 0.35, t, 0.9) + qMark(500, 400, nk(u, 2, "اسمها"), t, 1.15) + tag("تأخّر المشي؟", 320, 535, nk(u, 2, "تأخّر"), RED, 42);
});
// 3–5: الوزن والحوض
shot(3, camMove([320, 580, 1.0], [320, 620, 1.12]), function (u, d, t) {
  var c = ease(nk(u, 3, "الكرسي")), k = ease(nk(u, 3, "بيشيل")), y = 6 * Math.sin(t * 6), s = big(t, { lg: [AMB, k], seat: 0.55 + 0.35 * c, w: 6 });
  s += op(c, glowC(310, WF - 215, 120, "glowO", 0.8)); s += op(k, arrow(215, 455 + y, 215, 610 + y, BLUE, 14) + arrow(160, 455 + y, 160, 610 + y, BLUE, 14));
  return s + lb(300, 730, 520, 480, "الكرسي", ORANGE, c, 34) + tag("جزء من وزنه", 172, 318, nk(u, 3, "وزنه."), BLUE, 28);
});
shot(4, camMove([320, 610, 1.05], [312, 660, 1.2]), function (u, d, t) {
  var a = ease(nk(u, 4, "الحوض")), b = ease(nk(u, 4, "والفخدين")), z = ease(nk(u, 4, "مش")), s = big(t, { lg: [z > 0.5 ? "#8f8a80" : AMB, 1], seat: 0.3, w: 5 });
  s += lb(296, 706, 140, 570, "الحوض", ORANGE, a, 30) + lb(330, 775, 482, 560, "الفخدين", ORANGE, b, 30);
  return s + pbub(180, 860, z, card(-104, -52, 208, 92) + T("شغل قليل", 0, -14, 26, INK, 900) + hbar(-84, -4, 168, lerp(0.8, 0.18, z), RED, "", t));
});
shot(5, camMove([320, 580, 1.0], [325, 570, 1.06]), function (u, d, t) {
  var q = ease(nk(u, 5, "يقف")), e = ease(nk(u, 5, "ويتوازن.")), w = Math.sin(t * 4) * lerp(7, 1.5, e), s = xpaper("#cfe0b8") + R(-700, WF, 2040, 800, FLR, 2.6);
  s += op(0.4 + 0.6 * e, dash(300, 260, 300, WF, e > 0.5 ? GRN : INK, 5)) + stT(300, WF, WS, t, { x: 1, lean: w, na: -w * 0.4, ha: -w * 0.5, a1: [-6 + w * 2, -20 + w * 2], a2: [186 + w * 2, 200 + w * 2], mood: "smile", lg: [SPG, 1], sp: [SPG, e], mus: { leg: 0.5 + 0.5 * q } });
  return s + lb(290, 720, 120, 830, "الحوض", GRN, ease(nk(u, 5, "عضلات")), 32) + lb(312, 800, 520, 800, "الفخد", GRN, ease(nk(u, 5, "محتاجها")), 32) + tag("توازن", 500, 400, nk(u, 5, "ويتوازن."), GRN, 42);
});
// 6: طراطيف الصوابع
shot(6, function (u, d) { var k = ease((u - 0.2) / 1.0); return [lerp(320, 310, k), lerp(580, 815, k), lerp(1.0, 2.05, k)]; }, function (u, d, t) {
  var q = ease(nk(u, 6, "بطراطيف")), s = big(t, { ft: [SPR, ease((u - 0.8) / 0.4)], seat: 0.35, w: 14, ph: t / 1.1 });
  var f1 = TL.f1, f2 = TL.f2; return s + op(q, ring(f1[0] + 26, f1[1] + 24, 30, t, 1) + ring(f2[0] + 26, f2[1] + 24, 30, t, 1)) + tag("على صوابعه", 312, 985, nk(u, 6, "صوابعه."), RED, 20);
});
// 7: على الصوابع ولا القدم كلها
shot(7, camPush(320, 580, 1.0, 1.04), function (u, d, t) {
  var a = cue(7, "يثبّت"), k = ease((u - a + 0.1) / 0.35), s = xpaper() + '<rect x="-700" y="-700" width="1020" height="2500" fill="#e9b0a0" opacity=".5"/><rect x="320" y="-700" width="1020" height="2500" fill="#cfe0b8" opacity=".75"/>' + R(-700, 860, 2040, 900, FLR, 3) + line(320, -700, 320, 1800, INK, 4);
  s += footBig(110, 848, 1.25, 1, RED, t) + op(0.3 + 0.7 * k, footBig(425, 860, 1.25, 0, GRN, t));
  s += arrow(48, 830, 48, 740 - 8 * Math.sin(t * 6), RED, 9) + op(k, [380, 450, 520, 580].map(function (x) { return arrow(x, 950, x, 885 + 5 * Math.sin(t * 5), GRN, 8); }).join(""));
  return s + T("على صوابعه", 160, 300, 44, RED, 900) + op(k, T("رجله كلها", 482, 300, 44, GRN, 900)) + crossMark(160, 385, 1.3, (u - 0.2) / 0.35) + check(482, 385, nk(u, 7, "كلها"));
});
// 8: المشاية ساندة الطفل
shot(8, camMove([320, 580, 1.0], [320, 590, 1.06]), function (u, d, t) {
  var a = ease(nk(u, 8, "كل")), m = cue(8, "فمش"), k = ease((u - m) / 0.4), w = 11 * Math.sin(t * 2.6), y = 5 * Math.sin(t * 6), s = big(t, { lean: 3 + w, na: -w * 0.3, w: 4, h1: [420, 610], h2: [400, 614], mood: k > 0.5 ? "worry" : "smile", sp: [SPR, k] }, "#f3e0c0");
  s += op(a, arrow(80 + y, 655, 150 + y, 655, BLUE, 13) + arrow(545 - y, 655, 478 - y, 655, BLUE, 13)) + tag("سنداه", 540, 560, nk(u, 8, "ساندَاه"), BLUE, 34);
  return s + pbub(138, 400, (u - m) / 0.35, card(-90, -90, 180, 176) + G(0, 34, 1, line(0, 26, 0, -52, INK, 7) + line(-34, 28, 34, 28, INK, 7) + G(0, -52, 1, line(-56, 0, 56, 0, INK, 6) + P_("M-72 26 L-56 0 L-40 26 Z M40 26 L56 0 L72 26 Z", INK, 3) + E(-56, 28, 20, 7, ORANGE, 2.4) + E(56, 28, 20, 7, BLUE, 2.4), 12 * Math.sin(t * 3))) + crossMark(50, -54, 0.8, nk(u, 8, "نفسه.")));
});
// 9: الصينية مخبية رجليه
shot(9, camMove([320, 580, 1.0], [325, 600, 1.08]), function (u, d, t) {
  var a = cue(9, "تخبّي"), h = ease((u - 0.1) / 0.6), k = ease((u - a + 0.1) / 0.5), n = ease(nk(u, 9, "فمش")), s = big(t, { lean: 8, na: lerp(5, 22, h), ha: lerp(3, 36, h) + 2 * Math.sin(t * 2), mood: "calm", w: 9, seat: 0.4, ft: [SPR, n] }, "#f3e0c0");
  var e = [TL.head[0] + 40, TL.head[1] + 52], q = [e[0] + 14, WF - 166 * WS - 8]; s += op(k, dash(e[0], e[1], lerp(e[0], q[0], k), lerp(e[1], q[1], k), INK, 6)) + crossMark(q[0], q[1], 1.15, (u - a - 0.3) / 0.35);
  return s + op(n * (0.75 + 0.25 * Math.sin(t * 5)), dash(q[0], q[1] + 50, q[0] - 118, WF - 52, GREY, 5)) + tag("مش شايف رجليه", 320, 262, nk(u, 9, "بيشوف"), RED, 38);
});
// 10: دراسة أيرلندا
shot(10, camPush(320, 580, 1.0, 1.05), function (u, d, t) {
  var a = cue(10, "كل"), b = cue(10, "ساعة"), c = cue(10, "ارتبطت"), k = clamp((u - a) / (b - a + 0.5)), h = Math.round(24 * k), dn = u > cue(10, "تلات"), s = lounge(t, { nosofa: 1 });
  s += tod(300, WF - 31, 1.25, t, { x: 1, f1: [96, 19, -40], f2: [104, 12, -46], a1: [50 + 8 * Math.sin(t * 3), 20], a2: [66, 34], ha: 6 + 3 * Math.sin(t * 2), mood: "calm", lg: [SPR, ease((u - c) / 0.4)] }) + tag("دراسة من أيرلندا، ٢٠٠٢", 320, 270, nk(u, 10, "دراسة"), INK, 30);
  s += pbub(320, 440, (u - a + 0.1) / 0.35, card(-250, -92, 500, 178) + pie(-166, -4, 62, k) + T(ar(h) + " ساعة", -30, -4, 34, INK, 900) + T("استخدام", -26, 38, 26, GREY, 800) + op(ease((u - c) / 0.35), arrow(56, -14, 102, -14, INK, 7) + T(dn ? "+٣ أيام" : "؟", 174, -4, 36, RED, 900) + T("تأخير", 176, 38, 26, GREY, 800)));
  return s;
});
// 11: الخطر
shot(11, camMove([320, 580, 1.0], [320, 610, 1.16]), function (u, d, t) {
  var k = ease(nk(u, 11, "والخطر")), s = lounge(t, { nosofa: 1 }) + babyW(250 + 40 * u, WF, 1.25, t, { mood: "worry", roll: t * 7 });
  return s + '<rect x="-700" y="-700" width="2040" height="2500" fill="#d8332a" opacity="' + f(k * (0.17 + 0.07 * Math.sin(t * 8))) + '"/>' + pbub(490, 440, k, warnSign(0, 0, 2.1, t));
});
// 12: ٩٠ سنتي في ثانية
shot(12, camPush(320, 600, 1.02, 1.05), function (u, d, t) {
  var a = cue(12, "تجري") - 0.1, k = ease((u - a) / 1.0), x = lerp(120, 470, k), r = ease(nk(u, 12, "تسعين")), s = lounge(t, { nosofa: 1 }), i;
  for (i = 0; i < 5; i++) s += op(Math.sin(k * 3.14), line(x - 170 - i % 2 * 30, 640 + i * 56, x - 290 - i * 14, 640 + i * 56, INK, 6));
  s += babyW(x, WF - 6, 0.95, t, { lean: 5 - 14 * Math.sin(k * 3.14), roll: x * 0.12, mood: k > 0.1 ? "worry" : "smile", w: 17, ph: t / 0.5 });
  s += op(r, R(110, 965, 420 * r, 44, "#f2cf5a", 3, 4)); for (i = 0; i <= 18 * r; i++) s += op(r, line(110 + i * 23.3, 965, 110 + i * 23.3, 965 + (i % 6 ? 12 : 22), INK, 2.6)); s += op(r, T("+٩٠ سم", 320, 1003, 30, INK, 900));
  return s + pbub(320, 410, nk(u, 12, "ثانية"), card(-170, -80, 340, 152) + pie(-96, -4, 54, clamp((u - cue(12, "ثانية")) / 0.45)) + T("ثانية واحدة", 58, 10, 36, RED, 900));
});
// 13: خبطة قبل ما الإيد توصل
shot(13, camMove([320, 600, 1.02], [350, 640, 1.14]), function (u, d, t) {
  var a = cue(13, "يخبط"), k = clamp((u - a + 0.35) / 0.45), im = u - a - 0.1, h = ease(nk(u, 13, "إيدك", 0.6)), x = lerp(210, 402, k * k) - (im > 0 ? 14 * Math.exp(-im * 4) * Math.abs(Math.sin(im * 12)) : 0), sh = im > 0 ? 6 * Math.exp(-im * 4) * Math.sin(im * 40) : 0, s = lounge(t, { nosofa: 1 });
  s += R(520 + sh, 640, 300, 30, WOOD3, 3, 6) + R(536 + sh, 670, 30, 265, "#8c6238", 3) + G(600 + sh, 640, 1, R(-22, -60, 44, 60, "#7fb0c9", 2.6, 8) + P_("M0 -60 C-6 -100 -30 -110 -40 -120 M0 -60 C4 -100 24 -110 34 -124", OLIVE, 6), sh);
  s += babyW(x, WF, 0.98, t, { lean: im > 0 ? 15 : 4, mood: im > 0 ? "cry" : "worry", roll: x * 0.1, w: im > 0 ? 3 : 16 });
  if (im > 0) s += op(1.2 - im / 1.6, G(528, 800, 1, star(0, 0, 52, "#f2cf5a", t * 30) + star(-14, -84, 26, ORANGE, -t * 40) + star(44, -76, 20, "#f2cf5a", t * 50)));
  return s + op(h, grab(-260, 640, [lerp(-60, 150, h), 690], 1.35, 4, 0.55)) + tag("ملحقتش!", 180, 520, nk(u, 13, "توصله."), RED, 38);
});
// 14: حافة السلم
shot(14, camMove([320, 560, 0.98], [335, 640, 1.08]), function (u, d, t) {
  var a = cue(14, "السلم،"), k = ease((u + 0.1) / Math.max(0.5, a)), n = ease(nk(u, 14, "أغلب")), Y = 800, s = xpaper("#d6e2ea") + stairs(400, Y); s += babyW(lerp(130, 285, k), Y - 14, 1.02, t, { rot: k * (4 + 2.4 * Math.sin(t * 5)), roll: k * 14, mood: "worry", w: 9, x: 1, sp: [SPR, n] });
  s += pbub(530, 560, nk(u, 14, "السلم،"), warnSign(0, 0, 1.7, t)); return s + tag("أغلب الإصابات من السلم", 320, 330, nk(u, 14, "إصابات"), RED, 36) + op(ease(nk(u, 14, "الوقوع")), P_("M430 730 C520 740 570 800 600 890", RED, 8, ' stroke-dasharray="16 12"') + P_("M578 872 L602 896 L616 864", RED, 8));
});
// 15: كندا
shot(15, camPush(320, 580, 1.0, 1.05), function (u, d, t) {
  var s = xpaper("#d6e2ea") + R(-700, WF, 2040, 800, FLR, 2.6) + op(ease(nk(u, 15, "كندا", 0.4)), flagCA(330, 370, 1.0, t)) + emptyW(330, WF, 1.25, t * 0.3);
  return s + banRing(330, 800, 138, nk(u, 15, "منعت")) + tag("٢٠٠٤", 518, 590, nk(u, 15, "ألفين"), RED, 48);
});
// 16: الأرض
shot(16, camMove([320, 600, 1.02], [320, 660, 1.14]), function (u, d, t) {
  var a = cue(16, "الأرض!") - 0.15, k = ease((u - 0.2) / 0.8), e = ease((u - a) / 0.35), s = lounge(t, { nosofa: 1 }); s += emptyW(lerp(420, 900, k), WF, 1.1, t * 2, 0) + E(290, FYT + 24, 290 * (0.3 + 0.7 * k), 40, "#8fb573", 3) + E(290, FYT + 24, 240 * (0.3 + 0.7 * k), 30, "#b9d29b", 2);
  s += tod(260, FYT - 31, 1.2, t, { f1: [96, 19, -40], f2: [104, 12, -46], a1: [lerp(60, -30, e) + 10 * Math.sin(t * 8) * e, lerp(30, -60, e)], a2: [lerp(70, -50, e), lerp(40, -80, e)], ha: 4, mood: e > 0.4 ? "smile" : "calm" }) + ball(500, FYT - 22, 32, t * 20);
  return s + tag("الأرض!", 320, 440, (u - a) / 0.35, GRN, 58) + sparkle(320, 440, t, e, 6, 170);
});
// 17: الزحف والعضلات
shot(17, camMove([310, 640, 1.06], [330, 690, 1.2]), function (u, d, t) {
  var x = 190 + 22 * u, k = ease(nk(u, 17, "الزحف")), p = t / 1.1 * 6.283, A = 13 * Math.sin(p), s = lounge(t, { nosofa: 1 }), z = 1.32, y = FYT - z * 74, b = ease(nk(u, 17, "وضهره")), l = ease(nk(u, 17, "ورجليه.")), r = ease(nk(u, 17, "دراعاته")), g = '<circle cx="' + f(x + 60) + '" cy="780" r="270" fill="url(#glowW)" opacity="' + f(k) + '"/>';
  s += g + E(x + 50, FYT + 4, 170, 10, "#a98d62", 0, ' opacity=".5"') + tod(x, y, z, t, { lean: 74, na: 20, ha: -8, a1: [92 + A, 88 + A], a2: [88 - A, 84 - A], l1: [82 - A, 176, 96], l2: [82 + A, 176, 96], mood: "smile", x: k > 0.5 ? 1 : 0, sp: [SPG, b], lg: [SPG, l], mus: { belly: k * 0.6, back: b, leg: l } });
  s += op(r * (0.8 + 0.2 * Math.sin(t * 5)), line(TL.S[0], TL.S[1] + 24, TL.h1[0], TL.h1[1] - 14, SPG, 26, ' opacity=".5"')); return s + lb(TL.S[0] + 4, TL.S[1] + 70, 500, 960, "الدراعات", GRN, r, 30) + lb(x + 70, y - 44, 170, 560, "الضهر", GRN, b, 30) + lb(x + 6, y + 50, 175, 1005, "الرجلين", GRN, l, 30);
});
// 18: يشد نفسه على الكنبة
shot(18, camPush(320, 620, 1.08, 1.18), function (u, d, t) {
  var k = ease((u - cue(18, "ويشد") + 0.1) / 1.1), s = sofaF(t); s += fv(320, FYT, 1.02, t, { back: 1, sq: 0.75 * (1 - k), hl: [222, 712], hr: [418, 712], hr_: 4 * Math.sin(t * 2) });
  return s + op(1 - ease((u - cue(18, "ويشد")) / 0.3), ring(220, 712, 34, t, ease(nk(u, 18, "هيمسك"))) + ring(420, 712, 34, t, ease(nk(u, 18, "هيمسك")))) + arrow(520, 880, 520, 700 - 8 * Math.sin(t * 6), GRN, 12, k) + check(520, 610, nk(u, 18, "يقف."));
});
// 19: خطوة بالجنب ونقل الوزن
shot(19, camMove([320, 620, 1.06], [330, 640, 1.14]), function (u, d, t) {
  var c = cue(19, "خطوة"), n = cue(19, "ينقل"), m = ease((u - c) / 0.6), m2 = ease((u - n) / 0.6), X = 270 + 50 * m + 50 * m2, mv = Math.sin(m * 3.14) + Math.sin(m2 * 3.14), wt = 0.5 + 0.5 * Math.sin((u - n) * 3.2), e = ease((u - n + 0.1) / 0.3), s = sofaF(t);
  s += fv(X, FYT, 1.02, t, { back: 1, x: 1, sp: [SPG, 1], side: 15 * mv, w: mv > 0.05 ? 12 : 0, ph: m + m2, hl: [X - 98, 712], hr: [X + 98, 712], hx: 14 * (wt - 0.5) * e });
  s += op(1 - e, arrow(X + 60, 985, X + 190, 985, GRN, 13, m)); return s + op(e, [-1, 1].map(function (q) { var v = q < 0 ? 1 - wt : wt; return glowC(X + q * 30, 920, 40 + 50 * v, "glowW", v) + op(0.25 + 0.75 * v, arrow(X + q * 78, 800, X + q * 78, 830 + 70 * v, GRN, 8 + 10 * v)); }).join("")) + tag("وزنه بينقل", 320, 440, nk(u, 19, "وزنه"), GRN, 36);
});
// 20: وقعة بسيطة
shot(20, camMove([330, 680, 1.12], [330, 720, 1.26]), function (u, d, t) {
  var g = cue(20, "ويقوم،") + 0.15, k = u < g ? clamp((u - 0.2) / 0.4) : 1 - ease((u - g) / 0.6), k2 = k * k, im = u - 0.6, up = u > g + 0.6, s = lounge(t, { nosofa: 1 }), D = dad(130, 890, 1, t, { mood: up ? "laugh" : "smile", tilt: 6, h1: [214, up ? 700 + 16 * Math.sin(t * 9) : 812], h2: [238, up ? 700 - 16 * Math.sin(t * 9) : 800], legs: KNEEL, a1: up ? -60 : 0, a2: up ? -60 : 0 });
  s += D.back + D.front + (up ? stT(430, FYT, 0.95, t, { flip: 1, lean: 5 * Math.sin(t * 4), a1: [-10 + 10 * Math.sin(t * 4), -30], a2: [190, 214], mood: "smile", w: 8 }) : fallT(430, FYT, 0.95, t, k2, { flip: 1, mood: k > 0.4 ? "worry" : "smile" }));
  if (im > 0 && im < 0.8) s += op(1 - im / 0.8, [-1, 1].map(function (q) { return circle(446 + q * (80 + im * 60), 922 - im * 20, 14 + im * 10, "#f8f2e4", false, 2.2); }).join(""));
  return s + tag("بيتعلم التوازن", 330, 510, nk(u, 20, "بتعلّمه"), GRN, 34) + check(540, 610, nk(u, 20, "التوازن."));
});
// 21: الاتنين طبيعي
shot(21, camPush(320, 580, 1.02, 1.06), function (u, d, t) {
  var b = ease((u - cue(21, "وأطفال") + 0.1) / 0.35), c = nk(u, 21, "طبيعي."), s = lounge(t, { nosofa: 1 }), page = function (x, m, k) { return pbub(x, 390, k, card(-92, -88, 184, 172) + R(-92, -88, 184, 46, ORANGE, 2.6, 12) + T(ar(m), 0, 28, 76, INK, 900) + T("شهر", 0, 66, 30, INK, 800)); };
  s += stT(170, FYT, 0.98, t, { w: 17, a1: [-10, -40], a2: [190, 220], mood: "smile" }) + op(0.3 + 0.7 * b, stT(480, FYT, 0.98, t + 0.35, { kid: KID2, w: 17, a1: [-10, -40], a2: [190, 220], mood: "smile" }));
  return s + page(170, 11, nk(u, 21, "قبل")) + page(480, 18, nk(u, 21, "سنة")) + check(170, 540, c) + check(480, 540, c - 0.3);
});
// 22: دكتور أطفال
shot(22, function (u, d) { var k = ease((u - cue(22, "اسأل") + 0.2) / 0.5); return [320, lerp(560, 640, k), lerp(1.0, 1.12, k)]; }, function (u, d, t) {
  var a = cue(22, "اسأل") - 0.15, e = ease((u - a) / 0.35), s = "", nn = Math.min(18, Math.round(lerp(12, 18, clamp(u / (cue(22, "ونص") + 0.2)))));
  if (e < 1) s += lounge(t, { nosofa: 1 }) + tod(330, FYT - 31, 1.05, t, { f1: [96, 19, -40], f2: [104, 12, -46], a1: [60 + 6 * Math.sin(t * 3), 30], a2: [70, 40], ha: 6, mood: "calm" }) + ball(530, FYT - 26, 28, 0) + pbub(320, 390, (u + 0.05) / 0.35, card(-120, -120, 240, 230) + R(-120, -120, 240, 60, ORANGE, 2.6, 14) + T(ar(nn), 0, 30, 100, nn === 18 ? RED : INK, 900) + T("شهر", 0, 84, 40, INK, 800)) + pbub(540, 520, nk(u, 22, "لوحده،"), warnSign(0, 0, 1.1, t));
  if (e > 0) {
    var z = '<rect x="-700" y="-700" width="2040" height="2500" fill="#dbe7e4"/>' + R(-700, FYT, 2040, 900, "#b9ccc8", 2.6) + R(410, 300, 180, 210, "#f8f2e4", 3, 6) + fv(500, 494, 0.42, 0, {}) + line(424, 494, 576, 494, INK, 2.4); for (var i = 0; i < 6; i++) z += line(424, 330 + i * 28, i % 2 ? 436 : 446, 330 + i * 28, INK, 2.4);
    z += R(330, 800, 330, 34, "#8fb0cf", 3, 10) + R(352, 834, 22, 100, GREY, 2.6) + R(610, 834, 22, 100, GREY, 2.6); var kid = tod(478, 800 - 0.78 * 24, 0.78, t, { flip: 1, l1: [18, 84 + 8 * Math.sin(t * 4)], l2: [12, 80 - 8 * Math.sin(t * 4)], a1: [70, 40], a2: [76, 50], ha: 4, mood: "smile" }), hx = 424 + 4 * Math.sin(t * 3), D = doctor(286, 700, t, { mood: "smile", tilt: 8, h1: [hx - 34, 690], h2: [400, 620], a1: 6, a2: -20 });
    z += D.back + kid + P_("M306 590 C330 700 370 760 " + f(hx) + " 706", "#36424a", 6) + D.front + circle(hx + 6, 706, 13, "#c9d6d2", false, 3) + tag("دكتور أطفال", 200, 330, nk(u, 22, "الدكتور."), BLUE, 34); s += op(e, z);
  }
  return s;
});

// 23: كل حاجة في وقتها
shot(23, function (u, d) { var k = ease((u - cue(23, "وهيمشي") + 0.25) / 0.6); return [320, lerp(570, 610, k), lerp(1.0, 1.08, k)]; }, function (u, d, t) {
  var a = cue(23, "وهيمشي") - 0.25, e = ease((u - a) / 0.4), s = "", c1 = nk(u, 23, "يزحف"), c2 = nk(u, 23, "ويقف"), c3 = nk(u, 23, "ويقع،");
  if (e < 1) { s += xpaper("#cfe0b8") + pbub(320, 330, (u - 0.05) / 0.35, wallClock(0, 0, 84, t, 1.2)); [[c1, "يزحف"], [c2, "يقف"], [c3, "يقع"]].forEach(function (q, i) { var x = 14 + i * 206; s += op(ease(q[0]), card(x, 500, 196, 330, "#f8f2e4") + T(q[1], x + 98, 806, 40, GRN, 900)); });
    s += op(ease(c1), tod(76, 720 - 0.6 * 74, 0.6, t, { lean: 74, na: 20, ha: -8, a1: [92, 88], a2: [84, 80], l1: [82, 176, 96], l2: [90, 176, 96], mood: "smile" })) + op(ease(c2), stT(314, 740, 0.62, t, { a1: [-10, -40], a2: [190, 220], lean: 3 * Math.sin(t * 4), mood: "smile" })) + op(ease(c3), fallT(516, 740, 0.66, t, 1, { mood: "smile" })); }
  if (e > 0) { var z = sofaF(t), k = clamp((u - a) / (d - a + 0.3)); z += '<circle cx="320" cy="660" r="330" fill="url(#glowW)" opacity=".55"/>' + fv(320, lerp(930, 985, k), lerp(1.2, 1.5, k), t, { x: 1, sp: [SPG, 1], w: 17, mood: "smile" }); for (var i = 0; i < 6; i++) { var p = wrap(t * 0.4 + i / 6, 0, 1); z += op(Math.sin(p * 3.14), heart(80 + i * 96, 520 - p * 220, 0.9, i % 2 ? "#e0424b" : "#f08a7a")); } s += op(e, z); }
  return s;
});
