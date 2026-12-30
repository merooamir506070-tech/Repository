// ليه راس ابنك مسطّحة: مشهد لكل سطر. العالم 640×1045، ونص الكاميرا (320, 522)
var CX = 320, CY = 540, HT = 1.35;
function outArr(t, cx, cy, s, list, col, k) { return list.map(function (a, i) { var p = 10 * Math.sin(t * 5 + i), r = a * Math.PI / 180, c = Math.cos(r), n = Math.sin(r), rx = 178 * s, ry = 208 * s; return arrow(cx + c * rx, cy + n * ry, cx + c * (rx + 62 + p), cy + n * (ry + 62 + p), col, 10, k); }).join(""); }
function rom(t) { return lounge(t, { nosofa: 1 }); }
// 0: البيبي قاعد من الجنب، وخط بيبيّن التسطيح
shot(0, camMove([320, 522, 1.0], [300, 450, 1.1]), function (u, d, t) {
  var k = ease(nk(u, 0, "مسطّحة", .7)), s = rom(t) + sitS(265, 925, 1.86, t, { k: 1, wave: 1 });
  s += op(k * .5, glowC(135, 340, 150, "gR", 1)) + P_("M116 " + f(452) + " L" + f(lerp(116, 124, k)) + " " + f(lerp(452, 186, k)), k > 0 ? RED : "none", 13);
  return s + (k > 0 ? arrow(24, 330, 98, 330, RED, 10, k) : "") + qMark(500, 210, nk(u, 0, "ورا؟"), t, 1.15);
});
// 1–2: نفس الراس من فوق
shot(1, camMove([320, 540, .94], [320, 540, 1.02]), function (u, d, t) {
  var a = nk(u, 1, "مدوّرة"), b = nk(u, 1, "مفرودة."), e = ease(u / .6), s = xpaper("#cfe0e8") + '<circle cx="320" cy="540" r="400" fill="url(#glowW)"/>';
  s += headTop(CX, CY, HT * lerp(.75, 1, e), t, { k: 1, rot: lerp(-50, 0, e), ideal: ease(b), red: ease(b) * .8, flatLine: ease(b) });
  if (a > 0) s += '<path d="M' + f(CX - 172 * HT) + ' 470 C' + f(CX - 176 * HT) + " " + f(CY + 90 * HT) + " " + f(CX - 110 * HT) + " " + f(CY + 200 * HT) + " " + f(CX - 14 * HT) + " " + f(CY + 206 * HT) + '" pathLength="1" stroke-dasharray="' + ease(a / 1.6).toFixed(3) + ' 2" stroke="#4a9a55" stroke-width="13" fill="none" stroke-linecap="round"/>';
  return s + tag("مدوّرة", 130, 880, a, "#3c8247", 46) + tag("مفرودة", 505, 880, b, RED, 46);
});
shot(2, camMove([320, 540, 1.02], [335, 560, 1.1]), function (u, d, t) {
  return xpaper("#f3dcc0") + '<circle cx="320" cy="540" r="400" fill="url(#glowW)"/>' + headTop(CX, CY, HT, t, { k: 1, ideal: 1, flatLine: 1, red: .7 + .3 * Math.sin(t * 7) }) + qMark(510, 780, nk(u, 2, "إيه"), t, 1.3);
});
// 3: جمجمة كبير حتة واحدة، وجمجمة مولود
shot(3, camMove([320, 522, 1.0], [320, 540, 1.04]), function (u, d, t) {
  var a = nk(u, 3, "عضمة"), h = nk(u, 3, "ناشفة"), kn = h > 0 ? Math.abs(Math.sin(t * 9)) * 26 : 40, s = xpaper("#cfe0e8") + R(-100, 545, 900, 700, "#f3dcc0", 0) + line(-100, 545, 800, 545, INK, 4);
  s += headTop(205, 312, 1.0, t, { skull: 1, solid: 1 }) + fing(368 + kn, 290, .8, 4) + (h > 0 && kn < 12 ? sparkle(362, 290, t, 1, 5, 40) : "");
  s += headTop(205, 800, .92, t, { skull: 1, gap: .35 + .25 * Math.sin(t * 3) });
  s += tag("زينا إحنا", 480, 450, nk(u, 3, "زينا."), INK, 36) + tag("المولود", 480, 720, nk(u, 3, "المولود"), "#3c8247", 40) + tag("حتة واحدة", 480, 170, h, RED, 36);
  return s;
});
// 4–6: نفس الجمجمة
shot(4, camMove([320, 540, 1.0], [320, 520, 1.1]), function (u, d, t) {
  var a = nk(u, 4, "كذا"), b = nk(u, 4, "فواصل"), s = xpaper("#cfe0e8") + '<circle cx="320" cy="540" r="400" fill="url(#glowW)"/>', gp = (b > 0 ? .5 + .35 * Math.sin(t * 5) : .25);
  s += headTop(CX, CY, HT, t, { skull: 1, gap: gp, glow: ease(b) });
  [[-92, -130], [92, -130], [-94, 60], [94, 60], [0, 158]].forEach(function (p, i) { s += pbub(CX + p[0] * HT, CY + p[1] * HT, (u - cue(4, "كذا") - i * .09) / .3, circle(0, 0, 32, OLIVE, false, 3) + T(ar(i + 1), 0, 15, 42, "#fff", 900)); });
  return s + lb(CX + 4, CY - 46, 440, 170, "فواصل مرنة", ORANGE, ease(b), 42);
});
shot(5, camMove([320, 540, 1.04], [320, 540, 1.0]), function (u, d, t) {
  var o_ = cue(5, "وتكبر") - .15, k = ease((u - o_) / .6), sq = (1 - k) * (.75 + .25 * Math.sin(t * 5)), s = xpaper("#f3c8b8");
  var rr = lerp(1, 2.6, k), el_ = function (a, b) { return "M0 " + f(-b) + " C" + f(a * .56) + " " + f(-b) + " " + f(a) + " " + f(-b * .56) + " " + f(a) + " 0 C" + f(a) + " " + f(b * .56) + " " + f(a * .56) + " " + f(b) + " 0 " + f(b) + " C" + f(-a * .56) + " " + f(b) + " " + f(-a) + " " + f(b * .56) + " " + f(-a) + " 0 C" + f(-a) + " " + f(-b * .56) + " " + f(-a * .56) + " " + f(-b) + " 0 " + f(-b) + " Z"; }, HO = "M-900 -900 H900 V900 H-900 Z " + el_(142 * rr, 200 * rr);
  var HD = headTop(0, 0, 1, t, { skull: 1, mold: sq * 1.3, gap: k * .45, brain: k > .1 ? 1 : 0, br: lerp(.74, .88, ease((u - o_ - .3) / 1)), bone: lerp(1, .62, k) });
  s += GG(CX, CY, HT, GG(0, 0, 1, HD, 0, lerp(1, .84, sq)));
  s += '<g transform="translate(320 540) scale(1.35)" opacity="' + f(1 - k * .9) + '"><path fill-rule="evenodd" d="' + HO + '" fill="#d9786f" stroke="' + INK + '" stroke-width="4"/><path d="' + HO.slice(HO.indexOf("Z") + 2) + '" fill="none" stroke="#f0aca2" stroke-width="20"/></g>';
  if (k < .3) s += arrow(60, 540, 128, 540, "#fff", 13, ease(u / .5)) + arrow(580, 540, 512, 540, "#fff", 13, ease(u / .5));
  s += tag("وقت الولادة", 320, 140, k > .3 ? 0 : nk(u, 5, "الولادة،", .25) + .5 * (u > cue(5, "وقت") ? 1 : 0), RED, 44);
  return s + tag("بتكبر مع المخ", 320, 140, (u - o_ - .35) / .3, BLUE, 44);
});
shot(6, camMove([320, 540, 1.02], [320, 540, .97]), function (u, d, t) {
  var g = ease(u / 2.2), b = ease(nk(u, 6, "وبيزق", .5)), z = 1.0 + .24 * g, s = xpaper("#cfe0e8") + '<circle cx="320" cy="540" r="400" fill="url(#glowW)"/>';
  s += headTop(CX, CY, z, t, { skull: 1, brain: 1, br: lerp(.72, .93, g) + .012 * Math.sin(t * 6), bone: .5, gap: .3 + .4 * b });
  if (b > 0) s += outArr(t, CX, CY, z, [-128, -52, 0, 52, 90, 128, 180], ORANGE, b);
  return s + tag("أول سنة", 320, 140, b > 0 ? 0 : nk(u, 6, "سنة"), BLUE, 46);
});
// 7: نايم على ضهره، والضغط تحت راسه بيفردها
shot(7, camMove([330, 540, 1.0], [250, 600, 1.2]), function (u, d, t) {
  var h = nk(u, 7, "ساعات"), k = ease((u - 1) / 2.6), n = nk(u, 7, "تكبر"), s = xpaper("#c3cfe0") + R(80, 60, 1, 1, "none", 0);
  s += R(-200, 770, 1100, 500, "#e6ecec", 4, 30) + R(-200, 770, 1100, 60, LINEN, 3, 20) + [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { return circle(40 + i * 90, 880 + (i % 2) * 60, 9, "#c5dbe2", false, 0); }).join("");
  s += glowDefs() + op(k, '<ellipse cx="185" cy="776" rx="' + f(170 + 8 * Math.sin(t * 6)) + '" ry="52" fill="url(#gR)"/>') + lieS(300, 776, 1.42, t, { k: k });
  s += P_("M96 778 H" + f(lerp(96, 285, k)), RED, k > .02 ? 11 : 0);
  s += pbub(395, 300, h, disc(112, "#f8f2e4", wallClock(0, 0, 98, t, 9))) + tag("ساعات كل يوم", 350, 462, h - .4, ORANGE, 32);
  if (n > 0) s += [120, 185, 250].map(function (x) { return arrow(x, 822, x, 884, RED, 9, ease(n)); }).join("") + noX(185, 926, 40, n - .5);
  return s;
});
// 8: بتكبر من كل ناحية إلا دي
shot(8, camMove([320, 540, .96], [340, 550, 1.06]), function (u, d, t) {
  var g = ease(u / 1.7), b = nk(u, 8, "تفضل"), z = lerp(.98, 1.24, g), s = xpaper("#f3dcc0") + '<circle cx="320" cy="540" r="400" fill="url(#glowW)"/>';
  s += headTop(CX, CY, z, t, { k: lerp(.35, 1, g), red: .9, flatLine: 1, ideal: ease(b) }) + outArr(t, CX, CY, z, [-128, -90, -52, -8, 128, 180], "#4a9a55", ease(u / .5));
  return s + tag("مفرودة", 500, 880, b, RED, 48);
});
// 9: نص الأطفال
shot(9, camMove([320, 522, 1.04], [320, 540, 1.0]), function (u, d, t) {
  var c = nk(u, 9, "كندية"), n = cue(9, "نص"), s = xpaper("#cfe0b8"), P = [[130, 400], [320, 400], [510, 400], [225, 560], [415, 560], [130, 720], [320, 720], [510, 720], [225, 880], [415, 880]], F_ = { 1: 1, 3: 1, 5: 1, 7: 1, 8: 1 }, q = 0;
  P.forEach(function (p, i) { var on = F_[i] ? ease((u - n - .1 * q++) / .3) : 0; s += on > 0 ? op(on, circle(p[0], p[1], 84, "#f2a184", false, 3)) : ""; s += pbub(p[0], p[1], (u - i * .06) / .3, headTop(0, 0, .37, t, { k: F_[i] ? 1 : 0, rot: 4 * Math.sin(t * 2 + i) })); });
  s += pbub(150, 190, c, R(-110, -66, 220, 132, "#fff", 3.4, 6) + R(-110, -66, 55, 132, RED, 0) + R(55, -66, 55, 132, RED, 0) + '<path d="M0 -46 L10 -26 L24 -32 L20 -8 L42 -14 L36 0 L48 8 L22 24 L24 34 L4 30 V50 H-4 V30 L-24 34 L-22 24 L-48 8 L-36 0 L-42 -14 L-20 -8 L-24 -32 L-10 -26 Z" fill="' + RED + '"/>');
  return s + tag("حوالي النص!", 445, 190, (u - n) / .3, ORANGE, 38);
});
// 10: الشكل بس، والمخ سليم
shot(10, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var a = nk(u, 10, "الشكل"), b = ease(nk(u, 10, "ومش", .5)), s = xpaper(b > .5 ? "#cfe0b8" : "#cfe0e8") + '<circle cx="320" cy="540" r="400" fill="url(#glowW)"/>' + op(b, glowC(320, 540, 330 + 12 * Math.sin(t * 4), "gG", .8));
  s += headTop(CX, CY, HT, t, { k: 1, brain: b, br: .87 + .012 * Math.sin(t * 5), flatLine: a > 0 ? 1 - b : 0 });
  return s + tag("الشكل بس", 320, 150, b > .3 ? 0 : a, ORANGE, 46) + tag("المخ سليم", 320, 150, nk(u, 10, "المخ."), "#3c8247", 48) + okC(510, 830, 70, nk(u, 10, "المخ.") - .4);
});
// 11: عضلة الرقبة المشدودة
shot(11, camMove([320, 560, 1.0], [320, 580, 1.12]), function (u, d, t) {
  var m = ease(nk(u, 11, "الرقبة،", .5)), w = nk(u, 11, "مشدودة"), tr = w > 0 ? .5 - .5 * Math.cos((u - cue(11, "مشدودة")) * 3.2) : 0, q = lerp(.92, .3, Math.pow(tr, 2)), s = xpaper("#cfe0e8"), D = "M176 760 C100 780 60 860 40 1160 H600 C580 860 540 780 464 760 C420 744 220 744 176 760 Z";
  s += PF("M244 590 C246 680 236 740 190 768 H450 C404 740 394 680 396 590 Z", SKINB, 3.4) + PF(D, RM, 3.6) + clipD(D, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23].map(function (i) { return circle(60 + (i % 8) * 74 + (i > 7 && i < 16 ? 36 : 0), 850 + Math.floor(i / 8) * 74, 9, "#f4f8ee", false, 0); }).join("")) + P_("M196 764 Q320 826 444 764", "#f8f5ea", 17);
  var mus = function (x1, y1, x2, y2, w_, c, c2) { var p = "M" + x1 + " " + y1 + " Q" + f((x1 + x2) / 2 - (x1 < 320 ? 8 : -8)) + " " + (y1 + y2) / 2 + " " + x2 + " " + y2; return P_(p, INK, w_ + 6) + P_(p, c, w_) + P_(p, c2, 4, ' transform="translate(-7 0)"') + P_(p, c2, 4, ' transform="translate(7 0)"'); };
  s += op(m, mus(392, 600, 338, 772, 30, "#e7a59a", "#f6d0c6") + glowC(262, 690, 130 + 10 * Math.sin(t * 7), "gR", .8 * ease(w)) + mus(248, 600, 302, 772, w > 0 ? 38 + 3 * Math.sin(t * 20) : 32, w > 0 ? "#d8402f" : "#e7a59a", w > 0 ? "#ff9a86" : "#f6d0c6"));
  s += GG(320, 440, 1.62, faceF(t, { turn: q, m: w > 0 ? "worry" : "calm" }), -5 + 4 * tr);
  s += w > 0 ? lb(256, 690, 170, 880, "مشدودة", RED, ease(w), 36) : "";
  return s + (nk(u, 11, "ناحية") > 0 ? arrow(500, 180, 600, 180, ORANGE, 13, ease(nk(u, 11, "ناحية"))) + tag("ناحية واحدة", 330, 180, nk(u, 11, "ناحية"), ORANGE, 40) : "");
});
// 12–14: السرير من فوق
shot(12, camMove([320, 522, 1.0], [320, 440, 1.14]), function (u, d, t) {
  var k = nk(u, 12, "بطنه"), p = ease((u - cue(12, "تنيّميه")) / .5), x = Math.abs(1 - 2 * p), s = cribTop(t) + GG(320, 400, 1.18, topB(0, 0, 1, t, p > .5 ? { back: 1, side: 1 } : { m: "calm" }), 0, Math.max(.06, x));
  s += '<rect x="-600" y="-600" width="1840" height="2300" fill="#e0261a" opacity="' + f(k > 0 ? .2 + .1 * Math.sin(t * 8) : 0) + '"/>';
  return s + noX(320, 440, 190, k);
});
shot(13, camMove([320, 440, 1.12], [320, 500, 1.0]), function (u, d, t) {
  var a = nk(u, 13, "الضهر"), z = nk(u, 13, "بيحميه"), s = cribTop(t) + op(ease(z), glowC(320, 400, 330 + 14 * Math.sin(t * 3), "gG", .7)) + topB(320, 400, 1.18, t, { m: "sleep" });
  s += okC(478, 812, 74, a) + zzz(420, 150, t, 1, BLUE) + tag("على ضهره", 270, 880, a, "#3c8247", 42);
  if (z > 0) s += pbub(118, 640, z, PF("M0 -78 C28 -58 52 -54 72 -54 C74 14 50 62 0 88 C-50 62 -74 14 -72 -54 C-52 -54 -28 -58 0 -78 Z", "#5b9fc4", 4) + PF("M0 -60 C22 -44 42 -40 56 -40 C56 12 38 48 0 68 Z", "#7db9d8", 0) + heart(0, 2, 1.3 + .1 * Math.sin(t * 6), "#fff"));
  return s;
});
shot(14, camMove([320, 490, 1.02], [320, 470, 1.1]), function (u, d, t) {
  var x = nk(u, 14, "وبلاش"), k = ease(nk(u, 14, "تسد", .6)), s = cribTop(t), PL = "M-170 -60 C-184 -130 -120 -166 0 -162 C120 -166 184 -130 170 -60 C186 40 150 104 0 100 C-150 104 -186 40 -170 -60 Z";
  s += GG(320, 300, 1.25, GG(8, 10, 1, noStroke(PL, INK, .2)) + PF(PL, "#e9b9c6", 3.4) + hat(PL, .3) + E(0, -22, 72, 62, "#d493a6", 3) + P_("M-150 -60 q14 -70 90 -84 M150 -60 q-14 -70 -90 -84 M-146 20 q20 56 90 62 M146 20 q-20 56 -90 62", "#c9879b", 4));
  s += topB(320, 400, 1.18, t, { m: "sleep", turn: k * .98, tilt: k * 16 });
  if (k > 0) { var PF2 = "M392 300 C400 240 450 226 500 238 C540 262 548 340 528 390 C490 424 420 412 402 380 C390 360 388 330 392 300 Z"; s += PF(PF2, "#e9b9c6", 3.4).replace("<path", '<path opacity="' + f(k) + '"') + op(k, hat(PF2, .3) + glowC(400, 330, 100 + 10 * Math.sin(t * 8), "gR", .85)); }
  return s + noX(320, 720, 92, x > 0 ? nk(u, 14, "مخدة") : 0) + tag("ممكن تسد نفسه!", 320, 868, nk(u, 14, "نفسه"), RED, 40);
});
// 15–16: وقت البطن
function mat(y) { return shape("M-80 " + (y - 46) + " H720 L800 " + (y + 60) + " H-160 Z", "#7fb0c9", true, 3.4) + P_("M-90 " + (y - 26) + " H730 M-130 " + (y + 36) + " H770", "#f8f2e4", 7); }
shot(15, camMove([320, 540, 1.0], [320, 575, 1.06]), function (u, d, t) {
  var l = ease((u - cue(15, "حطّيه")) / .8), a = nk(u, 15, "صاحي،"), s = rom(t) + mat(940), r = 6 * Math.sin(t * 5);
  s += flip(510, mama4(510, 960, 1.7, t, { kneel: 1, smile: 1, hand: [100, -350 + r * .4] })) + rattle(340, 612 + r, .62, t) + tumS(158, 968, .6, t, { lift: .25 + .75 * l });
  return s + tag("وهو صاحي", 200, 165, a, "#3c8247", 44) + sunS(520, 175, 46, t) + tag("وإنتي جنبه", 200, 265, nk(u, 15, "وإنتي"), ORANGE, 40);
});
shot(16, camMove([320, 540, 1.0], [320, 540, 1.04]), function (u, d, t) {
  var c1 = cue(16, "بدقايق"), c2 = cue(16, "وزوّدي"), fr = u < c2 ? .083 * ease((u - c1 + .1) / .5) : lerp(.083, .5, ease((u - c2) / 1.3)), s = rom(t) + mat(900), kz = nk(u, 16, "كذا");
  s += tumS(330, 930, 1.12, t, { lift: .45 + .4 * ease(u / 3) + .15 * Math.sin(t * 2) });
  s += pbub(320, 350, (u - .02) / .3, disc(172, "#f8f2e4", clockC(0, 0, 156, fr + .001, t, "#e2b23c")));
  if (kz > 0 && u < c2) s += [0, 1, 2].map(function (i) { return pbub(200 + i * 120, 598, (u - cue(16, "كذا") - i * .16) / .3, circle(0, 0, 44, OLIVE, false, 3) + P_("M-18 2 L-5 15 L20 -13", "#fff", 9)); }).join("");
  return s + tag("دقايق قليلة", 320, 118, u > c2 ? 0 : nk(u, 16, "بدقايق"), BLUE, 40) + tag("لحد ٣٠ دقيقة في اليوم", 320, 598, nk(u, 16, "نص"), ORANGE, 38);
});
// 17: تبديل اتجاه النوم، والباب في نفس مكانه
shot(17, camMove([320, 522, 1.0], [320, 530, 1.04]), function (u, d, t) {
  var a = cue(17, "بدّلي"), k = ease((u - a) / 1.0), l = ease(nk(u, 17, "يلف", .6)), s = '<rect x="-600" y="-600" width="1840" height="2300" fill="#8b93b5"/>', c = cribTop(t).replace(/#d9c4a0/, "#a9a3b4").replace(/#b99c70/g, "#8f8aa3");
  var th = 180 * k, tn = k < .5 ? .95 : lerp(-.1, -.95, l), P0 = [0, -92 + 0];
  s += GG(-26, 100, .86, c + GG(320, 520, 1, topB(0, -120, 1.12, t, { m: k > 0 && l < 1 && k < 1 ? "sleep" : "calm", turn: tn }), th));
  s += '<path d="M560 420 L330 250 V800 L560 640 Z" fill="#ffe9a0" opacity="' + f(.3 + .05 * Math.sin(t * 3)) + '"/>' + doorS(572, 530, .95);
  s += pbub(565, 190, (u - .05) / .3, circle(0, 0, 58, "#3c4668", false, 3.4) + '<path d="M12 -34 A36 36 0 1 0 32 18 A30 30 0 0 1 12 -34 Z" fill="#ffe08a"/>');
  if (k > 0 && k < 1) s += P_("M60 420 C-6 520 0 640 70 720", ORANGE, 13) + arrow(50, 700, 84, 736, ORANGE, 12, 1);
  return s + tag(k > .5 ? "الليلة التانية" : "أول ليلة", 215, 130, k > .5 ? (u - a - .5) / .3 : (u - .1) / .3, k > .5 ? "#3c8247" : INK, 40);
});
// 18: شيليه أكتر، والكرسي أقل
shot(18, camMove([320, 540, 1.04], [320, 540, 1.0]), function (u, d, t) {
  var c = nk(u, 18, "وقلّلي"), k = ease(c / 1.2), sw = 8 * Math.sin(t * 1.8), s = rom(t) + mama4(lerp(270, 170, k) + sw, 1030, 1.7, t, { stand: 1, smile: 1, hold: 1, pat: 1, babyG: upS(72, -392, .44, t) });
  s += tag("أكتر", lerp(530, 470, k), 180, nk(u, 18, "أكتر،"), "#3c8247", 50);
  if (c > 0) s += pbub(490, 800, c, card(-130, -150, 260, 300) + bouncer(8, 74, .95, t) + arrow(0, -128, 0, -60, RED, 12, 1)) + tag("الكرسي أقل", 490, 985, nk(u, 18, "الكرسي"), RED, 36);
  return s;
});
// 19: بيقعد ويتحرك، والراس بتتدوّر
shot(19, camMove([320, 540, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var a = cue(19, "الضغط"), k = ease((u - a) / 2.2), h = 10 * Math.abs(Math.sin(t * 5)), s = rom(t) + mat(930);
  s += sitS(200, 940 - h * .4, 1.36, t, { k: lerp(1, .12, k), wave: 1, m: "happy", hand: [118, -120 - h * 2] }) + ball(520, 900 - h * 2.4, 46, t * 60);
  s += pbub(465, 330, (u - a + .1) / .35, disc(160, "#f8f2e4", headTop(0, 8, .66, t, { k: lerp(1, .12, k), ideal: .9, red: .8 * (1 - k) })));
  return s + tag("مع الوقت", 190, 150, nk(u, 19, "الوقت،"), BLUE, 42) + okC(590, 460, 50, nk(u, 19, "بيتحسن.") );
});
// 20: الدكتور بيلف الراس
shot(20, camMove([320, 560, 1.0], [320, 560, 1.06]), function (u, d, t) {
  var w = nk(u, 20, "مش"), q = w > 0 ? .55 + .4 * Math.sin(t * 2.6) : .8, b = nk(u, 20, "الفرق"), s = floorBg(t, "#c3d8d6") + R(-300, -300, 1240, 1200, "#d5e6e4", 0) + line(-300, 900, 940, 900, INK, 3) + R(30, 180, 120, 150, "#f8f2e4", 3, 6) + R(80, 205, 20, 100, RED, 0) + R(40, 245, 100, 20, RED, 0);
  s += R(275, 800, 360, 40, "#f8f2e4", 3.4, 8) + R(295, 840, 320, 190, "#8fb3b0", 3.4, 6);
  var hx = 362 + q * 14, D = doctor(128, 700, t, { h1: [hx, 575 + 6 * q], h2: [hx + 6, 520], mood: "calm", tilt: 6 });
  s += D.back + topB(455, 622, .94, t, { m: w > 0 ? "worry" : "calm", turn: q }) + D.front;
  if (w > 0 && b <= 0) s += arrow(480, 330, 590, 330, "#4a9a55", 12, 1) + arrow(430, 330, 320, 330, RED, 12, 1) + noX(375, 330, 44, w - .4);
  if (b > 0) s += pbub(455, 232, b, disc(148, "#f8f2e4", headTop(0, 8, .6, t, { k: lerp(.5, 1, ease((u - cue(20, "الفرق")) / .8)), red: .8, ideal: .8 }))) + tag("بيزيد!", 180, 130, nk(u, 20, "بيزيد."), RED, 44);
  return s;
});
// 21–22: راس غريبة من الولادة، وحرف بارز، وفاصل قافل
shot(21, camMove([320, 540, 1.0], [320, 520, 1.1]), function (u, d, t) {
  var b = ease(nk(u, 21, "حاسة", .4)), r = ease(nk(u, 21, "بارز", .5)), p = .5 + .5 * Math.sin(t * 2.4), fy = lerp(400, 640, p), s = xpaper("#f3c8b0") + '<circle cx="320" cy="540" r="400" fill="url(#glowW)"/>';
  s += headTop(CX, CY, 1.32, t, { long: 1 }) + op(1 - b, pbub(120, 230, nk(u, 21, "يوم"), G(0, 0, 1.3, calPage(0, 0, "يوم ١", 1).replace(/font-size="48[^"]*"/, 'font-size="38"'))));
  if (b > 0) s += op(b, P_("M320 372 V716", INK, 34) + P_("M320 372 V716", HRFL, 28) + P_("M313 380 V708", "#b98a68", 7) + op(r * (.55 + .25 * Math.sin(t * 6)), P_("M320 372 V716", "#ff5a3a", 46, ' style="filter:blur(9px)"')) + op(r, P_("M320 380 V708", "#ffb18f", 6))) + op(b, fing(336, fy, 1.0, 10));
  return s + tag("شكل غريب", 480, 190, b > 0 ? 0 : nk(u, 21, "غريب"), ORANGE, 42) + tag("حرف بارز", 175, 860, r, RED, 42);
});
shot(22, camMove([320, 520, 1.08], [320, 540, 1.0]), function (u, d, t) {
  var a = cue(22, "قفلت"), fz = ease((u - a + .5) / 1.2), g = cue(22, "ودي") - .1, k = ease((u - g) / .4), s = xpaper("#f0b8a8") + '<circle cx="320" cy="540" r="400" fill="url(#glowW)"/>';
  s += headTop(lerp(320, 200, k), lerp(540, 480, k), lerp(1.32, .95, k), t, { skull: 1, long: .85, fuse: fz, gap: 0 });
  s += lb(lerp(320, 200, k), 520, 490, 200, "قفلت بدري", RED, k > .2 ? 0 : ease(nk(u, 22, "قفلت")), 36);
  if (k > 0) { var D = doctor(0, 0, t, { h1: [172, -212], h2: [170, -250], mood: "calm" }); s += op(k, GG(lerp(800, 545, k), 800, 1.32, flip(0, D.back + D.front))) + pbub(170, 850, nk(u, 22, "تتكشف"), disc(104, "#f8f2e4", wallClock(0, 0, 90, t, 9))) + tag("كشف بسرعة!", 330, 160, nk(u, 22, "بسرعة."), RED, 48); }
  return s;
});
