// الطريقة الصح لتعليم الطفل المشي: مشهد لكل سطر. العالم 640×1045
var BX = 250, BF = 935, BS = 1.62;
function bigWrong(t, k, o) {   // الطفل الكبير الشفاف والإيد من فوق. k = قوة الشد والميل
  o = o || {}; var hx = BX + 60 + 150 * k, s = stT(BX, BF, BS, t, Object.assign({ x: 1, lean: 25 * k, na: 14 * k, ha: 10 * k, tip: k, up: k, h1: [lerp(BX + 70, hx + 30, k), lerp(760, 330, k)], h2: [lerp(BX + 100, hx + 60, k), lerp(740, 336, k)], be: k > 0.5 ? -1 : 1, mood: k > 0.5 ? "worry" : "calm", sp: [SPR, k] }, o.k || {}));
  if (o.hand === 0) return s; var p = [(TL.h1[0] + TL.h2[0]) / 2, (TL.h1[1] + TL.h2[1]) / 2 + 4]; return s + grab(p[0] + 60, -420, p, 1.75, 84, 0.62);
}
function dash(x1, y1, x2, y2, col, w) { return line(x1, y1, x2, y2, col, w || 5, ' stroke-dasharray="15 12"'); }
// 0: الأب ماشي بالطفل غلط
shot(0, camMove([300, 540, 1.0], [370, 620, 1.18]), function (u, d, t) {
  var b = cue(0, "بتأخر"), k = ease((u - b) / 0.6), s = lounge(t, { nosofa: 1 }) + wrongWalk(190 + 38 * u, t);
  s += pbub(476, 300, (u - cue(0, "إنت") + 0.1) / 0.35, card(-140, -74, 290, 138) + T("تعلّم المشي", 0, -26, 36, INK, 900) + hbar(-114, -4, 228, lerp(0.72, 0.24, k) + 0.02 * Math.sin(t * 6), k > 0.4 ? RED : "#e2a23c", "", t));
  return s + op(1 - ease((u - b) / 0.4), crossMark(96, 480, 1.3, nk(u, 0, "دي؟")));
});
// 1: الإيدين مرفوعة لفوق
shot(1, camMove([360, 690, 1.4], [425, 680, 1.5]), function (u, d, t) {
  var s = lounge(t, { nosofa: 1 }) + wrongWalk(330 + 38 * u, t), l = ease(nk(u, 1, "لفوق،")); s += ring(TL.h1[0] + 6, TL.h1[1] - 2, 44, t, ease(nk(u, 1, "إيديه")));
  return s + arrow(TL.h1[0] + 76, TL.h1[1] + 96, TL.h1[0] + 76, TL.h1[1] - 40 - 8 * Math.sin(t * 6), RED, 11, l) + tag("لفوق", TL.h1[0] + 70, TL.h1[1] - 74, l, RED, 28);
});
// 2: غلط ولا صح
shot(2, camPush(320, 540, 1.0, 1.03), function (u, d, t) {
  var a = cue(2, "وإيه"), k = ease((u - a + 0.1) / 0.4), s = xpaper() + '<rect x="-700" y="-700" width="1020" height="2500" fill="#e9b0a0" opacity=".5"/><rect x="320" y="-700" width="1020" height="2500" fill="#cfe0b8" opacity="' + f(0.7 * k) + '"/>' + line(320, -700, 320, 1800, INK, 4);
  s += stT(120, 900, 0.98, t, { x: 1, lean: 20, tip: 1, up: 1, w: 9, h1: [210, 505], h2: [226, 505], be: -1, mood: "worry", sp: [SPR, 1] }); s += grab(250, -300, [(TL.h1[0] + TL.h2[0]) / 2, TL.h1[1] + 2], 1.1, 84, 0.7);
  s += op(0.25 + 0.75 * k, stT(545, 900, 0.98, t, { x: 1, flip: 1, w: 9, h1: [430, 706], h2: [426, 696], mood: "smile", sp: [SPG, k] })) + op(k, grab(330, 830, [TL.h1[0], TL.h1[1] + 8], 1.0, -20, 0.3));
  return s + T("كده؟", 88, 300, 56, RED, 900) + crossMark(88, 385, 1.3, nk(u, 2, "الغلط")) + (k > 0 ? T("ولا كده؟", 490, 300, 50, GRN, 900) : "") + qMark(490, 395, (u - a) / 0.35, t, 0.85);
});
// 3–6: نفس الرسمة الكبيرة
shot(3, camMove([320, 560, 0.98], [325, 540, 1.04]), function (u, d, t) {
  var k = ease((u - cue(3, "بتترفع")) / 0.8), k2 = lerp(0.12, 1, k), s = xpaper("#f3c0a8") + R(-700, BF, 2040, 800, "#dcc7a0", 2.6), l = ease(nk(u, 3, "بيميل")), a = lerp(0, 25, k2);
  s += bigWrong(t, k2, { k: { lean: lerp(4, 25, ease((u - cue(3, "بيميل") + 0.35) / 0.8)) } });
  var A = [BX, BF], e = 25 * Math.PI / 180; s += op(l, dash(A[0], A[1], A[0], 300, INK) + dash(A[0], A[1], A[0] + Math.sin(e) * 700, A[1] - Math.cos(e) * 700, RED, 6) + P_("M" + A[0] + " 640 A295 295 0 0 1 " + f(A[0] + Math.sin(e) * 295) + " " + f(A[1] - Math.cos(e) * 295), RED, 6) + circle(A[0], A[1], 9, "#fff", false, 3));
  return s + tag("مايل لقدام", 150, 250, nk(u, 3, "لقدام."), RED, 34);
});
shot(4, function (u, d) { var a = cue(4, "ووزنه"), k = ease((u - a + 0.2) / 0.8), z = ease(u / 0.9); return [lerp(lerp(320, 270, z), 330, k), lerp(lerp(540, 800, z), 520, k), lerp(lerp(1.04, 2.0, z), 1.02, k)]; }, function (u, d, t) {
  var a = cue(4, "ووزنه"), h = ease(nk(u, 4, "متعلق")), s = xpaper("#f3c0a8") + R(-700, BF, 2040, 800, "#dcc7a0", 2.6) + bigWrong(t, 1, { k: { w: 7, ph: t / 1.1 } }), q = ease(nk(u, 4, "طراطيف"));
  if (u < a) s += op(q * (1 - ease((u - a + 0.3) / 0.3)), glowC(BX + 24, BF - 4, 74, "gR", 0.7) + arrow(BX - 74, BF - 26, BX - 74, BF - 96, ORANGE, 7) + T("الكعب مرفوع", BX - 58, BF - 116, 22, ORANGE, 900));
  s += op(h, arrow(565, 800, 565, 400 - 12 * Math.sin(t * 5), BLUE, 15)) + glowC(TL.h1[0], TL.h1[1] - 30, 120 + 8 * Math.sin(t * 6), "gR", h * 0.6) + tag("وزنه", 550, 852, h, BLUE, 38); return s;
});
shot(5, camPush(320, 540, 1.0, 1.05), function (u, d, t) {
  var a = cue(5, "مش") - 0.1, k = ease((u - a) / 0.3), s = xpaper("#f3c0a8") + R(-700, BF, 2040, 800, "#dcc7a0", 2.6), wb = Math.sin((u - a) * 11);
  if (u < a) { s += bigWrong(t, 1); return s + tag("إنت الميزان", 160, 250, nk(u, 5, "إنت"), BLUE, 36); }
  var q = clamp((u - a) / Math.max(0.3, d - a + 0.3)); s += stT(BX, BF, BS, t, { x: 1, lean: lerp(25, 12, q) + 9 * wb * (1 - q * 0.3), na: 10, ha: -6, tip: 1 - k, a1: [-10 + 30 * wb, -40 + 30 * wb], a2: [170 - 30 * wb, 200 - 30 * wb], mood: "worry", sp: [SPR, 1] });
  s += grab(500, -420 - 140 * k, [430, 330 - 150 * k], 1.75, 84, 0.62);
  return s + P_("M" + (TL.head[0] - 130) + " 330 q-30 50 0 100 M" + (TL.head[0] + 130) + " 330 q30 50 0 100", ORANGE, 8) + tag("مش هو!", 150, 250, nk(u, 5, "هو."), RED, 38);
});
shot(6, camMove([320, 540, 1.0], [325, 550, 1.05]), function (u, d, t) {
  var l = ease(nk(u, 6, "رجلين")), b = cue(6, "توازن.") - 0.5, k = ease((u - b) / 0.5), s = xpaper(k > 0.4 ? "#cfe0b8" : "#d6e2ea") + R(-700, BF, 2040, 800, "#dcc7a0", 2.6), w = Math.sin(u * 4.2) * lerp(9, 2, k);
  s += op(0.4 + 0.6 * k, dash(300, 270, 300, BF, k > 0.4 ? GRN : INK, 5)) + stT(300, BF, BS, t, { x: 1, lean: w, na: -w * 0.4, ha: -w * 0.6, a1: [-6 + w * 2, -20 + w * 2], a2: [186 + w * 2, 200 + w * 2], mood: k > 0.4 ? "smile" : "calm", mus: { leg: l * (1 - k) }, sp: [k > 0.3 ? SPG : SPR, k > 0.3 ? k : 0.35] });
  s += op(l * (1 - k), T("مش رجلين بس", 490, 850, 32, BLUE, 900)); s += op(1 - k * 0.5, P_("M150 268 Q300 206 450 268", ORANGE, 7, ' stroke-dasharray="4 14"')) + G(300 + w * 13, 238 + Math.abs(w) * 1.5, 1, circle(0, 0, 17, k > 0.4 ? GRN : ORANGE, false, 3));
  return s + tag("التوازن", 510, 420, nk(u, 6, "توازن."), GRN, 40);
});
// 7: الشدة والكوع
shot(7, camMove([320, 540, 1.0], [325, 545, 1.05]), function (u, d, t) {
  var a = cue(7, "لأن") - 0.15, e = ease((u - a) / 0.4), y0 = cue(7, "تشدّه"), pull = ease((u - y0) / 0.25) * (0.85 + 0.15 * Math.sin(t * 16)), s = "";
  if (e < 1) { s += lounge(t); var kid = stT(330, FYT, 1.0, t, { lean: 16 * pull, tip: pull * 0.7, up: pull, ha: -10, h1: [lerp(400, 470, pull), lerp(760, 590, pull)], a2: [130, 110], mood: pull > 0.3 ? "cry" : "calm" }); s += kid + grab(800, 180, TL.h1, 1.25, 150, 0.6) + op(pull, arrow(500, 470, 580, 390, RED, 12) + P_("M" + (TL.h1[0] - 60) + " " + (TL.h1[1] - 40) + " l-22 -20 M" + (TL.h1[0] - 26) + " " + (TL.h1[1] - 66) + " l-8 -30", RED, 7)) + tag("فجأة!", 180, 330, nk(u, 7, "فجأة،"), RED, 42); }
  if (e > 0) {
    var o = ease((u - cue(7, "تخلع")) / 0.35), pl = ease((u - cue(7, "الشدة")) / 0.4) * 10 * Math.sin(t * 13) * (1 - o * 0.7), z = xpaper("#f3c0a8") + G(290, 620 - pl * 0.4, 1.12, G(0, 340, 1.02, R(-94, -20, 190, 160, ROMP, 4, 20) + line(-92, 30, 94, 30, "#f8f2e4", 12) + line(-92, 76, 94, 76, "#f8f2e4", 12)) + elbowB(t, o, o) + G(-6, -318 - o * 12, 1, grabTop()), 16);
    z += op(ease((u - cue(7, "الشدة")) / 0.3), arrow(520, 420, 566, 260 - 10 * Math.sin(t * 8), RED, 14)) + lb(334, 606, 470, 740, "مفصل الكوع", RED, ease(nk(u, 7, "مفصل")), 36); s += op(e, z);
  }
  return s;
});
function grabTop() { return R(-52, -300, 104, 290, SKINB, 3.4, 30) + R(-66, -400, 132, 190, TEE, 3.4, 10) + shape("M-62 -40 C-66 -62 62 -62 64 -40 L62 50 C58 66 -56 66 -60 50 Z", SKINB, true, 3.4) + [-14, 10, 33].map(function (y) { return P_("M-60 " + y + " C-20 " + (y + 9) + " 20 " + (y + 9) + " 50 " + (y - 1), INK, 2.6); }).join("") + '<path d="M64 -30 C92 -14 84 30 52 34 C36 34 34 18 46 12" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="3.2"/>'; }
// 8: الأب بينزل لمستوى الطفل
shot(8, camMove([310, 560, 1.02], [330, 730, 1.3]), function (u, d, t) {
  var k = ease((u - cue(8, "تنزل") + 0.1) / 0.8), h = ease((u - cue(8, "وتمسك")) / 0.6), g = ease(nk(u, 8, "كتفه")), X = 440, sh = FYT - 0.7 * 214, s = lounge(t, { nosofa: 1 }), y = lerp(712, 890, k), hy = lerp(lerp(636, 690, k), sh + 12, h);
  var kid = stT(X, FYT, 0.7, t, { flip: 1, lean: 3, up: 1 - h, h1: [lerp(X - 40, X - 76, h), hy], h2: [lerp(X - 46, X - 80, h), hy - 8], be: h > 0.4 ? 1 : -1, mood: h > 0.5 ? "smile" : "calm" }), D = dad(lerp(250, 184, k), y, 1, t, { mood: "smile", tilt: lerp(18, 6, k), h1: add(TL.h1, 0, -20), h2: add(TL.h2, 0, -20), a1: 4, a2: 4, legs: lerpL(dLegs(y, [14, 0], [-30, 0]), KNEEL, k) });
  s += D.back + kid + D.front + op(1 - k, arrow(120, 560, 120, 720 + 10 * Math.sin(t * 6), GRN, 12, ease(nk(u, 8, "تنزل"))));
  return s + op(g, dash(330, sh, 560, sh, GRN, 5)) + tag("مستوى الكتف", 446, sh - 200, g, GRN, 25) + op(g, line(530, sh - 174, 530, sh - 6, GRN, 3)) + check(350, 850, nk(u, 8, "أقل."));
});
// 9: الجسم مفرود والعضلات شغالة
shot(9, camMove([320, 550, 1.0], [325, 545, 1.05]), function (u, d, t) {
  var X = 390, k = ease(nk(u, 9, "مفرود،", 0.6)), m = { belly: ease(nk(u, 9, "بطنه")), back: ease(nk(u, 9, "وضهره")), leg: ease(nk(u, 9, "ورجليه")) }, pu = 0.8 + 0.2 * Math.sin(t * 7), s = xpaper("#cfe0b8") + R(-700, BF, 2040, 800, "#dcc7a0", 2.6), sh = BF - BS * 214; for (var q in m) m[q] *= pu;
  s += op(k * (1 - m.leg * 0.6), dash(X, 270, X, BF, GRN, 5)) + stT(X, BF, BS, t, { x: 1, flip: 1, lean: lerp(9, 1, k), w: 11, ph: t / 1.3, h1: [X - 165, sh + 26], h2: [X - 170, sh + 14], mood: "smile", mus: m, sp: [SPG, 0.35 + 0.65 * k] });
  s += grab(-220, 860, [TL.h1[0] - 10, TL.h1[1] + 22], 1.8, -8, 0.45);
  return s + lb(X - 52, 706, 150, 806, "البطن", GRN, ease(nk(u, 9, "بطنه")), 32) + lb(X + 56, 650, 552, 560, "الضهر", GRN, ease(nk(u, 9, "وضهره")), 32) + lb(X + 14, 820, 536, 850, "الرجلين", GRN, ease(nk(u, 9, "ورجليه")), 32);
});
// 10: خفف مسكتك
shot(10, camMove([325, 760, 1.32], [335, 750, 1.38]), function (u, d, t) {
  var a = cue(10, "واحدة"), r2 = ease((u - a) / 0.5), r1 = ease((u - a - 0.55) / 0.6), s = lounge(t, { nosofa: 1 }) + rightWalk(430, t, { r1: r1, r2: r2, k: { w: r1 > 0.5 ? 0 : 6, ph: t / 1.2, lean: 3 - 3 * r1 + 2 * Math.sin(t * 5) * r1, a2: null } });
  s += pbub(440, 540, nk(u, 10, "خفف"), card(-104, -52, 208, 104) + [0, 1].map(function (i) { var on = i ? 1 - r2 : 1 - r1; return G(-48 + i * 96, 6, 1, op(0.25 + 0.75 * on, handD([-12, 6], -90, on > 0.5 ? "#f2c7a6" : "#cfc6b4", 1.2)) + crossMark(0, -10, 0.55, 1 - on)); }).join(""));
  return s + check(330, 660, (u - a - 1.0) / 0.3);
});
// 11: الزحف
shot(11, camMove([300, 700, 1.2], [360, 720, 1.3]), function (u, d, t) {
  var x = 160 + 44 * u, z = cue(11, "لأن") - 0.1, k = ease((u - z) / 0.4), p = t / 1.1 * 6.283, A = 13 * Math.sin(p), s = lounge(t, { nosofa: 1 }), y = FYT - 0.95 * 74, o = { lean: 74, na: 20, ha: -8, a1: [92 + A, 88 + A], a2: [88 - A, 84 - A], l1: [82 - A, 176, 96], l2: [82 + A, 176, 96], mood: "smile", x: k > 0.5 ? 1 : 0, sp: [SPG, k], mus: { belly: k, back: k, leg: k } };
  s += E(x + 40, FYT + 4, 130, 9, "#a98d62", 0, ' opacity=".5"') + tod(x, y, 0.95, t, o) + ball(x + 214 + 8 * Math.sin(t * 2), FYT - 30, 32, x * 3) + op(Math.sin(k * 3.14), '<circle cx="' + f(x + 40) + '" cy="800" r="190" fill="url(#glowW)"/>');
  return s + pbub(400, 540, (u - z) / 0.35, card(-140, -66, 280, 126) + T("قوة الجسم", 0, -22, 32, INK, 900) + hbar(-112, -2, 224, 0.2 + 0.75 * ease((u - z - 0.1) / 1.3), GRN, "", t));
});
// 12: يقف ويسند على الكنبة
shot(12, camPush(320, 640, 1.12, 1.22), function (u, d, t) {
  var k = ease((u - cue(12, "يقف") + 0.15) / 0.7), X = 320, s = sofaF(t); s += fv(X, FYT, 1.02, t, { back: 1, sq: 0.75 * (1 - k), hl: [X - 98, 712], hr: [X + 98, 712], hr_: 4 * Math.sin(t * 2) });
  return s + op(1 - ease((u - cue(12, "ويسند")) / 0.3), arrow(500, 860, 500, 690 - 8 * Math.sin(t * 6), GRN, 11, k)) + ring(X - 100, 712, 32, t, ease(nk(u, 12, "ويسند"))) + ring(X + 100, 712, 32, t, ease(nk(u, 12, "ويسند"))) + check(530, 610, nk(u, 12, "الكنبة."));
});
// 13: خطوة على الجنب والأب عينه عليه
shot(13, camMove([320, 620, 1.1], [300, 660, 1.16]), function (u, d, t) {
  var a = cue(13, "وإنت"), st = function (c) { return ease((u - c) / 0.5); }, c1 = cue(13, "خطوة"), c2 = cue(13, "وراها") + 0.1, m1 = st(c1), m2 = st(c2), X = 330 + 58 * m1 + 58 * m2, mv = Math.sin(m1 * 3.14) + Math.sin(m2 * 3.14), s = sofaF(t);
  s += fv(X, FYT, 1.02, t, { back: 1, x: 1, sp: [SPG, 1], side: 15 * mv, w: mv > 0.05 ? 12 : 0, ph: m1 + m2, hl: [X - 98, 712], hr: [X + 98, 712], hx: 3 * Math.sin(t * 2) });
  s += op(1 - ease((u - a) / 0.3), arrow(X - 70, 976, X - 170, 976, BLUE, 9) + arrow(X + 70, 976, X + 170, 976, ORANGE, 9 + 3 * mv));
  var k = ease((u - a + 0.1) / 0.5); if (k > 0) { var D = dad(lerp(-190, 88, k), 890, 1, t, { mood: "calm", tilt: 2, h1: [lerp(-60, 214, k), 800], h2: [lerp(-60, 226, k), 780], a1: 0, a2: 0, legs: KNEEL }); s += D.back + D.front; var e = ease(nk(u, 13, "وعينك")); s += op(e, dash(146, 632, lerp(146, X - 60, e), 640, BLUE, 6)) + pbub(180, 480, nk(u, 13, "وعينك"), circle(4, 5, 46, INK, false, 0) + circle(0, 0, 46, "#f8f2e4", false, 3) + '<path d="M-32 0 Q0 -32 32 0 Q0 32 -32 0 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + circle(6 * Math.sin(t * 2), 0, 12, BLUE, false, 2) + circle(6 * Math.sin(t * 2), 0, 5, INK, false, 0)); }
  return s;
});
// وقعة خفيفة على المقعدة: k من 0 واقف لـ1 قاعد
function fallT(X, FL, s, t, k, o) {
  var y = lerp(FL - 122 * s, FL - 30 * s, k), fx = lerp(-2, 96, ease(k)), fy = (FL - 11 * s - y) / s; return E(X, FL + 3, 56 * s, 7 * s, "#a98d62", 0, ' opacity=".5"') + tod(X - 26 * k * s, y, s, t, Object.assign({ lean: -10 * Math.sin(k * 3.14), na: 6 * k, ha: 4, f1: [fx - 3, fy, -40 * k], f2: [fx + 9, fy - 6 * k, -46 * k], a1: [lerp(20, 70, k) - 60 * Math.sin(k * 3.14), lerp(-10, 40, k) - 60 * Math.sin(k * 3.14)], a2: [lerp(150, 60, k) + 40 * Math.sin(k * 3.14), lerp(170, 20, k)] }, o || {}));
}
shot(14, camMove([330, 680, 1.15], [330, 730, 1.32]), function (u, d, t) {
  var a = cue(14, "وقع"), k = clamp((u - a) / 0.45), k2 = k * k, c = cue(14, "الوقوع"), h = u > c, s = lounge(t, { nosofa: 1 }), im = u - a - 0.45, D = dad(146, 890, 1, t, { mood: h ? "laugh" : "smile", tilt: 6, h1: [228, h ? 700 + 16 * Math.sin(t * 9) : 812], h2: [252, h ? 700 - 16 * Math.sin(t * 9) : 800], legs: KNEEL, a1: h ? -60 : 0, a2: h ? -60 : 0 });
  s += D.back + D.front + fallT(420, FYT, 0.8, t, k2 + (im > 0 && im < 0.25 ? -0.08 * Math.sin(im / 0.25 * 3.14) : 0), { flip: 1, mood: h ? "smile" : k > 0.1 ? "worry" : "smile" });
  if (im > 0) s += op(1 - im / 0.8, [-1, 1].map(function (q) { return circle(436 + q * (70 + im * 60), 922 - im * 20, 13 + im * 10, "#f8f2e4", false, 2.2) + circle(436 + q * (96 + im * 80), 930, 8 + im * 6, "#f8f2e4", false, 2); }).join(""));
  return s + bubble("ولا يهمك!", 360, 590, nk(u, 14, "تتخضش،"), 32, -60) + (h ? haha(500, 745, t, ease((u - c) / 0.3)) + check(520, 575, nk(u, 14, "جزء")) : "");
});
// 15: ألفين خطوة في الساعة
var PTH = [[70, 330], [230, 270], [420, 320], [560, 430], [470, 560], [270, 560], [110, 640], [120, 800], [300, 870], [470, 820]];
shot(15, camPush(320, 540, 1.0, 1.03), function (u, d, t) {
  var a = cue(15, "الطفل"), n = cue(15, "ألفين"), p = clamp((u - 0.3) / (d - 0.5)), s = xpaper() + R(-700, 190, 2040, 1600, "#d9b98c", 0), i; for (i = 0; i < 12; i++) s += line(-700, 190 + i * 76, 1340, 190 + i * 76, "#b8935f", 2.4) + line(100 + (i % 3) * 210, 190 + i * 76, 100 + (i % 3) * 210, 266 + i * 76, "#b8935f", 2.4);
  s += '<rect x="-700" y="190" width="2040" height="1600" fill="url(#hatch)" opacity=".25"/>' + ball(560, 660, 34, t * 20) + R(56, 440, 62, 62, "#8fb0cf", 3, 6) + T("ب", 87, 484, 40, "#fff", 900) + G(400, 700, 1, star(0, 0, 34, "#f2cf5a", 12));
  for (i = 0; i < 46; i++) { var q = i / 45 * p; if (i / 45 > p) break; q = i / 45; var c = along(PTH, q), c2 = along(PTH, Math.min(1, q + 0.015)), an = Math.atan2(c2[1] - c[1], c2[0] - c[0]), z = i % 2 ? 13 : -13; s += footPr(c[0] - Math.sin(an) * z, c[1] + Math.cos(an) * z, an * 57.3 + 90, 0.95, i % 2, i % 2 ? ORANGE : "#a8452a"); }
  var h = along(PTH, p); s += fv(h[0], h[1] + 30, 0.56, t, { w: 12, mood: "smile" });
  var cnt = Math.round(2300 * ease((u - a) / (n - a + 0.5)));
  return s + pbub(320, 160, (u - a + 0.1) / 0.35, card(-220, -66, 440, 128) + T(u > n + 0.1 ? "+٢٠٠٠" : ar(cnt), 60, 12, 76, ORANGE, 900) + T("خطوة في الساعة", 60, 48, 28, INK, 800) + wallClock(-154, -2, 46, t, 5));
});
// 16: سبعتاشر وقعة
shot(16, camPush(320, 600, 1.05, 1.1), function (u, d, t) {
  var r = cue(16, "ويقوم") - 0.1, n = cue(16, "سبعتاشر"), s = lounge(t), cyc = wrap(u / 0.85, 0, 1), k = u < r ? (cyc < 0.35 ? cyc / 0.35 : cyc < 0.6 ? 1 : 1 - (cyc - 0.6) / 0.4) : 1 - ease((u - r) / 0.4), X = 300;
  if (u > r + 0.4) s += stT(X + 60 * (u - r - 0.4), FYT, 1.05, t, { w: 18, ph: t / 0.8, a1: [-10, -40], a2: [190, 220], mood: "smile" }); else s += fallT(X, FYT, 1.05, t, k * k, { mood: k > 0.4 ? "worry" : "smile" });
  var c = Math.min(17, Math.max(1, Math.ceil(17 * clamp(u / (n + 0.35))))), tl = ""; for (var i = 0; i < c; i++) { var g = Math.floor(i / 5), j = i % 5; tl += j < 4 ? line(-166 + g * 92 + j * 16, 14, -168 + g * 92 + j * 16, 60, INK, 6) : line(-178 + g * 92, 54, -108 + g * 92, 20, ORANGE, 6); }
  s += pbub(320, 270, (u + 0.1) / 0.35, card(-200, -100, 400, 186) + T(ar(c) + " مرة", 0, -20, 76, ORANGE, 900) + tl); return s + check(560, 560, nk(u, 16, "يكمّل!"));
});
// 17: ما تقارنش
shot(17, camPush(320, 580, 1.02, 1.08), function (u, d, t) {
  var x = nk(u, 17, "تقارنش"), b = ease(nk(u, 17, "بابن")), s = floorBg(t, "#d9cdb2") + '<rect x="-700" y="-700" width="1020" height="1600" fill="#d6e2ea" opacity=".6"/><rect x="320" y="-700" width="1020" height="1600" fill="#f3e0c0" opacity=".7"/>' + line(320, -700, 320, 900, INK, 3);
  s += tod(150, 900 - 0.98 * 30, 0.98, t, { f1: [96, 19, -40], f2: [104, 12, -46], a1: [40 + 8 * Math.sin(t * 4), 0], a2: [60, 20], ha: 4, mood: "smile" }) + ball(300, 872, 26, 0); s += op(0.35 + 0.65 * b, stT(480, 900, 0.98, t, { kid: KID2, w: 17, a1: [-10, -40], a2: [190, 220], mood: "smile" }));
  s += T("ابنك", 160, 340, 44, INK, 900) + T("ابن الجيران", 484, 340, 44, INK, 900) + G(320, 470, 1, arrow(10, 0, -90, 0, GREY, 14) + arrow(-10, 0, 90, 0, GREY, 14)); return s + pbub(320, 470, x, circle(5, 6, 66, INK, false, 0) + circle(0, 0, 66, "#f8f2e4", false, 4) + crossMark(0, 0, 1.25, 1));
});
// 18: من 9 لـ 18 شهر
shot(18, camPush(320, 540, 1.0, 1.03), function (u, d, t) {
  var a = cue(18, "تسع"), b = cue(18, "وتمنتاشر"), s = xpaper("#d6e2ea"), Y = 800, mx = function (m) { return 70 + (m - 6) / 15 * 500; }, k = ease((u - a) / 0.3), w = ease((u - a - 0.1) / Math.max(0.3, b - a));
  s += op(k, '<rect x="' + f(mx(9)) + '" y="' + (Y - 330) + '" width="' + f((mx(18) - mx(9)) * w) + '" height="' + 330 + '" fill="' + SPG + '" opacity=".28"/>') + line(40, Y, 610, Y, INK, 7);
  for (var m = 6; m <= 21; m++) { var g = m >= 9 && m <= 9 + 9 * w && k > 0; s += line(mx(m), Y - (m % 3 ? 9 : 17), mx(m), Y + (m % 3 ? 9 : 17), g ? GRN : INK, m % 3 ? 3 : 6); if (m % 3 === 0) s += T(ar(m), mx(m), Y + 62, m === 9 || m === 18 ? 46 : 30, m === 9 || m === 18 ? GRN : GREY, 900); }
  s += T("العمر بالشهور", 320, Y + 124, 34, INK, 800); [0, 1, 2].forEach(function (i) { var p = clamp(u / d * 1.1 - i * 0.1), X = lerp(20, [440, 322, 206][i], ease(p)); s += stT(X, Y - 4, 0.72, t + i * 0.3, { kid: i === 1 ? KID2 : i === 2 ? { c: "#d98fa0", cd: "#b96f82", hair: "#5a3a28" } : KID, w: p < 0.97 ? 17 : 8, a1: [-10, -40], a2: [190, 220], mood: "smile" }); });
  return s + pbub(320, 310, (u - a + 0.05) / 0.35, card(-230, -62, 460, 116) + T(u > b ? "٩ لـ ١٨ شهر" : "٩ شهور", 0, 22, 66, GRN, 900));
});
// 19: الاتنين طبيعيين
shot(19, camPush(320, 580, 1.02, 1.07), function (u, d, t) {
  var a = ease(nk(u, 19, "بدري")), b = ease(nk(u, 19, "واللي")), c = nk(u, 19, "طبيعيين."), s = lounge(t, { nosofa: 1 });
  var page = function (x, m, k) { return pbub(x, 400, k, card(-84, -84, 168, 164) + R(-84, -84, 168, 44, ORANGE, 2.6, 12) + T(ar(m), 0, 26, 74, INK, 900) + T("شهر", 0, 62, 30, INK, 800)); };
  s += stT(170, FYT, 0.95, t, { w: 17, a1: [-10, -40], a2: [190, 220], mood: "smile" }) + op(0.3 + 0.7 * b, stT(480, FYT, 0.95, t + 0.35, { kid: KID2, w: 17, a1: [-10, -40], a2: [190, 220], mood: "smile" })) + page(170, 10, nk(u, 19, "بدري")) + page(480, 16, nk(u, 19, "اتأخر"));
  return s + check(170, 545, c) + check(480, 545, c - 0.3);
});
// 20: دكتور أطفال
shot(20, function (u, d) { var k = ease((u - cue(20, "اكشف") + 0.2) / 0.5); return [320, lerp(560, 640, k), lerp(1.0, 1.12, k)]; }, function (u, d, t) {
  var a = cue(20, "اكشف") - 0.15, e = ease((u - a) / 0.35), s = "", nn = Math.min(18, Math.round(lerp(12, 18, clamp(u / (cue(20, "تمنتاشر") + 0.2)))));
  if (e < 1) s += lounge(t, { nosofa: 1 }) + tod(330, FYT - 31, 1.05, t, { f1: [96, 19, -40], f2: [104, 12, -46], a1: [60 + 6 * Math.sin(t * 3), 30], a2: [70, 40], ha: 6, mood: "calm" }) + ball(530, FYT - 26, 28, 0) + pbub(320, 390, (u + 0.05) / 0.35, card(-120, -120, 240, 230) + R(-120, -120, 240, 60, ORANGE, 2.6, 14) + T(ar(nn), 0, 30, 100, nn === 18 ? RED : INK, 900) + T("شهر", 0, 84, 40, INK, 800)) + pbub(540, 520, nk(u, 20, "لوحده،"), warnSign(0, 0, 1.1, t));
  if (e > 0) {
    var z = '<rect x="-700" y="-700" width="2040" height="2500" fill="#dbe7e4"/>' + R(-700, FYT, 2040, 900, "#b9ccc8", 2.6) + R(410, 300, 180, 210, "#f8f2e4", 3, 6) + fv(500, 494, 0.42, 0, {}) + line(424, 494, 576, 494, INK, 2.4); for (var i = 0; i < 6; i++) z += line(424, 330 + i * 28, i % 2 ? 436 : 446, 330 + i * 28, INK, 2.4);
    z += R(330, 800, 330, 34, "#8fb0cf", 3, 10) + R(352, 834, 22, 100, GREY, 2.6) + R(610, 834, 22, 100, GREY, 2.6); var kid = tod(478, 800 - 0.78 * 24, 0.78, t, { flip: 1, l1: [18, 84 + 8 * Math.sin(t * 4)], l2: [12, 80 - 8 * Math.sin(t * 4)], a1: [70, 40], a2: [76, 50], ha: 4, mood: "smile" }), hx = 424 + 4 * Math.sin(t * 3), D = doctor(286, 700, t, { mood: "smile", tilt: 8, h1: [hx - 34, 690], h2: [400, 620], a1: 6, a2: -20 });
    z += D.back + kid + P_("M306 590 C330 700 370 760 " + f(hx) + " 706", "#36424a", 6) + D.front + circle(hx + 6, 706, 13, "#c9d6d2", false, 3) + tag("دكتور أطفال", 200, 330, nk(u, 20, "دكتور"), BLUE, 34); s += op(e, z);
  }
  return s;
});
// 21: ما تستعجلش
shot(21, camMove([310, 700, 1.24], [310, 700, 1.32]), function (u, d, t) {
  var s = lounge(t, { nosofa: 1 }) + rightWalk(430, t, { k: { w: 7, ph: t / 1.8 } });
  return s + pbub(430, 500, nk(u, 21, "تستعجلش"), circle(5, 6, 78, INK, false, 0) + wallClock(0, 0, 78, t, 1.2)) + tag("واحدة واحدة", 200, 480, nk(u, 21, "طفلك"), GRN, 30);
});
// 22: بالتدريج لحد ما يمشي لوحده
shot(22, function (u, d) { var k = ease((u - cue(22, "وهيمشي") + 0.25) / 0.6); return [320, lerp(560, 600, k), lerp(1.0, 1.08, k)]; }, function (u, d, t) {
  var a = cue(22, "وهيمشي") - 0.25, e = ease((u - a) / 0.4), s = "", g = function (i) { return (u - 0.05 - i * 0.32) / 0.35; };
  if (e < 1) { s += xpaper("#cfe0b8"); [0, 1, 2].forEach(function (i) { var x = 20 + i * 200, y = 880 - i * 120; s += op(ease(g(i)), R(x, y, 200, 700, i % 2 ? "#c2d3a4" : "#d3dfba", 3) + T(["يزحف", "يقف", "يمشي"][i], x + 100, y + 60, 40, INK, 900)); });
    s += op(ease(g(0)), tod(96, 880 - 0.62 * 74, 0.62, t, { lean: 74, na: 20, ha: -8, a1: [92, 88], a2: [84, 80], l1: [82, 176, 96], l2: [90, 176, 96], mood: "smile" })) + op(ease(g(1)), stT(310, 760, 0.72, t, { h1: [352, 640], h2: [356, 636], mood: "smile" }) + R(350, 660, 60, 100, "#9bb0a4", 3, 12)) + op(ease(g(2)), stT(510, 640, 0.72, t, { w: 14, a1: [-10, -40], a2: [190, 220], mood: "smile" })); }
  if (e > 0) { var z = sofaF(t), k = clamp((u - a) / (d - a + 0.3)); z += '<circle cx="320" cy="660" r="330" fill="url(#glowW)" opacity=".55"/>' + fv(320, lerp(930, 985, k), lerp(1.2, 1.5, k), t, { x: 1, sp: [SPG, 1], w: 17, mood: "smile" }); for (var i = 0; i < 6; i++) { var p = wrap(t * 0.4 + i / 6, 0, 1); z += op(Math.sin(p * 3.14), heart(80 + i * 96, 520 - p * 220, 0.9, i % 2 ? "#e0424b" : "#f08a7a")); } s += op(e, z); }
  return s;
});
// 23: مشهد المتابعة
shot(23, camMove([320, 540, 1.0], [320, 530, 1.05]), function (u, d, t) {
  var lk = cue(23, "لايك") - 0.15, tap = cue(23, "وتابعنا") + 0.15, pr = u > tap, s = paper() + pageCard(t, pr, pop((u - 0.05) / 0.35)), hp = ease((u - tap + 0.6) / 0.5) - ease((u - tap - 0.3) / 0.6), hx = lerp(620, 470, hp), hy = lerp(900, 670, hp) + (Math.abs(u - tap) < 0.1 ? 8 : 0);
  if (hp > 0.01) s += hand(hx, hy, 1.1, -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap) / 0.3), 6, 170);
  s += likeIcon(130, 890, (u - lk) / 0.3, t);
  for (var i = 0; i < 3; i++) { var q = wrap(t * 0.7 + i / 3, 0, 1); s += op(ease((u - lk) / 0.3) * (1 - q), heart(130 + (i - 1) * 40, 830 - q * 120, 0.5, "#e0424b")); }
  return s;
});
