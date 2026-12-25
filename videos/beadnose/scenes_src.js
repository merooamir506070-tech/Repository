// حاجة دخلت في مناخير الطفل: مشهد لكل سطر (0–22). العالم 640×1045، ونص الكاميرا (320, 522)
function armIn(x1, y1, x2, y2, col) { return '<path d="' + taperPath([x1, y1], [x2, y2], 92, 62) + '" fill="' + (col || SKINB) + '" stroke="' + INK + '" stroke-width="3"/>'; }
function bowl(x, y, s) { var g = ""; [[-52, -34], [-22, -44], [10, -46], [42, -36], [-6, -30], [28, -28], [-36, -26]].forEach(function (p, i) { g += circle(p[0], p[1], 15, [BEADC, "#e2b23c", "#d8605a", "#6aa35a", BEADC, "#e08a3a", "#8a5fa8"][i], false, 2.2) + circle(p[0], p[1], 4, INK, false, 0); }); return G(x, y, s, g + shape("M-84 -30 H84 C80 14 50 30 0 30 C-50 30 -80 14 -84 -30 Z", "#f8f2e4", true, 3)); }
// 0: بيدخّل الخرزة، والأم تتخض
shot(0, camMove([320, 560, 1.0], [320, 500, 1.14]), function (u, d, t) {
  var a = cue(0, "مناخيره"), k = ease(clamp(u / a)), sh = u > a + 0.35, X = 330, Y = 560, S = 1.25, n = kf(X, Y, S, [-19, 40]), hx = lerp(120, n[0], k), hy = lerp(840, n[1] + 6, k), s = lounge(t, { nosofa: 1 });
  s += kidF(X, Y, S, t, { mood: sh ? "worry" : "smile", bead: u > a + 0.1 ? 1 : null, look: [-5 * (1 - k), 9 - 5 * k] });
  s += R(-100, 960, 840, 200, "#a8794a", 3) + bowl(500, 962, 1.1);
  var back = ease((u - a - 0.15) / 0.4), ex = lerp(hx, 90, back), ey = lerp(hy, 830, back);
  s += armIn(-60, 1080, ex - 44, ey + 62) + G(ex - 44, ey + 60, 1, handD([0, 0], -52, SKINB, 1.75)); if (u < a + 0.1) s += bead(hx, hy - 8, 17, u * 200);
  if (sh) s += P_("M210 520 l-34 -22 M206 560 l-40 0 M212 598 l-34 20", RED, 7);
  return s + qMark(520, 250, nk(u, 0, "تعمل"), t, 1.15);
});
// 1: الملقاط أول فكرة
shot(1, camMove([320, 540, 1.0], [320, 500, 1.06]), function (u, d, t) {
  var g = cue(1, "تجيب"), k = ease((u - g) / 0.4), s = lounge(t, { nosofa: 1 });
  s += mama4(190, FYT + 20, 1.18, t, { stand: 1, worry: 1, hand: [lerp(70, 92, k), lerp(-300, -372, k)] }) + kid(470, FYT + 20, 1.05, t, { scared: 1, hand: [-46, -286] });
  s += op(k, tweez(190 + 98 * 1.18, FYT + 20 - 378 * 1.18, 0.62, -58, 12));
  s += trailDots(262, 290, 310, 250, (u - 0.3) / 0.4) + cloud(420, 200, 1.5, bead(-34, 4, 20, 0) + tweez(-14 + 10 * Math.sin(t * 5), 4, 0.52, 0, 34), nk(u, 1, "بالك"));
  return s;
});
// 2: من مشكلة بسيطة لكبيرة
shot(2, camPush(320, 520, 1.0, 1.08), function (u, d, t) {
  var b = nk(u, 2, "لمشكلة"), S = 1.35, X = 280, Y = 610, n = kf(X, Y, S, [-19, 40]), w = Math.sin(t * 7) * 6, s = xpaper(b > 0 ? "#f0a090" : "#f3d9b0");
  s += kidF(X, Y, S, t, { mood: b > 0 ? "cry" : "worry", bead: 1, look: [-3, 9] });
  s += G(0, 0, 1, tweez(n[0] + 12 + w, n[1] + 14 + w, 1.5, 48, 22));
  s += tag("مشكلة بسيطة", 474, 175, nk(u, 2, "مشكلة"), OLIVE, 27) + arrow(354, 175, 322, 175, INK, 6, ease(b)) + (b > 0 ? G(182, 178, 1 + 0.04 * Math.sin(t * 11), tag("مشكلة كبيرة!", 0, 0, b, RED, 31)) : "");
  return s + pbub(546, 420, nk(u, 2, "كبيرة!"), warnSign(0, 0, 1.4, t));
});
// 3: ليه؟ وإيه الصح؟
shot(3, camPush(320, 520, 1.02, 1.1), function (u, d, t) {
  var h = nk(u, 3, "وإيه"), s = lounge(t, { nosofa: 1 }) + mama4(200, FYT + 20, 1.2, t, { stand: 1, worry: 1, hand: [48, -424] }) + kid(470, FYT + 20, 1.05, t, { hand: [-46, -286] });
  s += qMark(110, 220, (u + 0.1) / 0.3, t, 1.1) + qMark(330, 170, (u - 0.15) / 0.3, t + 1, 0.8);
  return s + pbub(490, 260, h, circle(6, 8, 92, INK, false, 0) + circle(0, 0, 92, "#f8f2e4", false, 3.4) + check(0, -18, 1) + T("الصح", 0, 66, 36, OLIVE, 900));
});
// 4–7: نفس قطاع الراس
var KX = 300, KY = 470, KS_ = 1.18;
shot(4, camMove([330, 500, 1.0], [410, 500, 1.35]), function (u, d, t) {
  var e = cue(4, "وآخره"), k2 = ease((u - e) / 0.4), s = xpaper("#cfe0e8") + kidSec(KX, KY, KS_, t, { air: "nose", bead: 0.13 });
  var hl = NP.map(function (p) { return [KX + p[0] * KS_, KY + p[1] * KS_]; }), kk = ease(nk(u, 4, "ممر"));
  s += op(kk * (0.55 + 0.3 * Math.sin(t * 6)) * (1 - k2), P_(smooth(hl.slice(0, 5)), BLUE, 52, ' opacity=".35"')) + lb(KX + 100 * KS_, KY + 24 * KS_, 410, 300, "ممر ضيق", BLUE, kk, 27);
  s += op(k2 * (0.6 + 0.3 * Math.sin(t * 6)), P_(smooth(hl.slice(5)), ORANGE, 52, ' opacity=".4"')) + lb(KX - 28 * KS_, KY + 190 * KS_, 420, 780, "الزور", ORANGE, ease(nk(u, 4, "الزور.")), 30);
  return s;
});
shot(5, camMove([470, 520, 1.6], [480, 520, 1.95]), function (u, d, t) {
  var g = cue(5, "فالملقاط"), ph = wrap((u - g) / 0.8, 0, 1), on = u > g, sl = on ? ease((ph - 0.35) / 0.3) : 0, p = 0.13 + (on ? 0.012 * sl : 0), b = secPt(KX, KY, KS_, p), s = xpaper("#f3c0a8") + kidSec(KX, KY, KS_, t, { bead: p });
  s += op(ease(nk(u, 5, "ملسا")) * (1 - ease((u - g) / 0.3)), sparkle(b[0], b[1], t, 1, 5, 34).replace(/#f2cf5a/g, "#ffe9a0"));
  s += tweez(b[0] + lerp(on ? 8 : 90, 40, sl), b[1] + lerp(on ? 6 : 46, on ? -4 : 46, sl), 0.95, 27 + 7 * sl, on ? 30 - 22 * sl : 30);
  if (on) s += op(sl, P_("M" + f(b[0] + 14) + " " + f(b[1] - 30) + " q16 -16 34 -4", RED, 5));
  return s + tag("بيتزحلق!", 480, 400, nk(u, 5, "بيتزحلق"), RED, 21);
});
shot(6, camMove([450, 510, 1.7], [390, 510, 1.5]), function (u, d, t) {
  var n = Math.min(3, Math.floor(u / 0.6)), q = ease((u - n * 0.6) / 0.25), st = [0.14, 0.23, 0.33, 0.43], p = n >= 3 ? st[3] : lerp(st[n], st[n + 1], q), b = secPt(KX, KY, KS_, p), s = xpaper("#f3c0a8") + kidSec(KX, KY, KS_, t, { bead: p });
  var bk = 14 * (1 - Math.abs(Math.sin(u * 5.2)));
  s += tweez(b[0] + 22 + bk, b[1] + 2 + bk * 0.2, 1.15, 9, 10);
  s += arrow(480, 412, lerp(450, 270, ease(u / 1.8)), 412, RED, 11);
  return s + tag("لجوه أكتر", 370, 360, nk(u, 6, "لجوه"), RED, 24);
});
shot(7, camMove([360, 520, 1.35], [320, 600, 1.2]), function (u, d, t) {
  var z = cue(7, "للزور،"), c = cue(7, "يشرق"), p = u < z + 0.3 ? lerp(0.43, 0.99, ease(u / (z + 0.3))) : 1 + 0.9 * ease((u - z - 0.3) / 0.6), k = ease((u - z) / 0.4), s = xpaper(k > 0.3 ? "#f0907c" : "#f3c0a8");
  s += kidSec(KX + (u > c ? 4 * Math.sin(t * 34) : 0), KY, KS_, t, { bead: p, throat: k, m: ease((u - c) / 0.2) });
  s += lb(KX + 14 * KS_, KY + 350 * KS_, 480, 850, "مجرى النفس", RED, ease((u - z - 0.5) / 0.4), 30);
  return s + pbub(150, 830, nk(u, 7, "يشرق"), warnSign(0, 0, 1.5, t));
});
// 8: تلات ممنوعات
shot(8, camPush(320, 522, 1.0, 1.03), function (u, d, t) {
  var s = xpaper("#f0b8a8"), it = [["صباعك،", "صباعك", fing], ["عود", "عود قطن", swab], ["الملقاط.", "ملقاط", tweez]];
  it.forEach(function (q, i) {
    var k = nk(u, 8, q[0]), y = 200 + i * 300, w = 10 * Math.sin(t * 4 + i);
    s += pbub(320, y, (u - 0.15 - i * 0.12) / 0.35, card(-270, -126, 540, 252) + clipD("M-268 -124 H268 V124 H-268 Z", G(-140, -16, 0.72, kidF(0, 0, 1, t + i, { mood: k > 0 ? "worry" : "calm", bead: 1, look: [4, 4] })) + (q[2] === tweez ? tweez(-140 + 4 + w, 24, 1.15, 14, 20) : q[2] === swab ? swab(-140 + 6 + w, 22, 0.95, 8) : fing(-140 + 4 + w, 20, 0.95, 12))) + R(-270, -126, 540, 252, "none", 3, 14)
      + op(ease(k), R(120, 62, 140, 52, "#f8f2e4", 2.4, 12) + T(q[1], 190, 99, 34, RED, 900)) + noX(190, -40, 56, k));
  });
  return s;
});
// 9: اهدى، والعياط بيشفط الخرزة
shot(9, camPush(320, 522, 1.0, 1.05), function (u, d, t) {
  var a = cue(9, "لأن"), k = ease((u - a) / 0.35), calm = u > cue(9, "اهدى،") - 0.1, s = lounge(t, { nosofa: 1 });
  s += mama4(215, FYT + 20, 1.18, t, { stand: 1, smile: 1, hand: [150, -262 + (calm ? 10 * Math.sin(t * 6) : 0)] }) + kid(430, FYT + 20, 1.05, t, { cry: !calm, smile: calm });
  s += op(1 - k, tag("اهدى", 440, 330, nk(u, 9, "اهدى،"), OLIVE, 46) + breath(260, 400, t, calm ? 1 : 0));
  if (k > 0) {
    var j = ease(nk(u, 9, "يشفط")), p = 0.13 + 0.2 * ease((u - cue(9, "يشفط")) / 0.8) + 0.006 * Math.sin(t * 20);
    s += op(k, xpaper("#f3c0a8") + G(0, lerp(80, 0, k), 1, kidSec(250, 640, 1.12, t, { bead: p, air: "suck", airK: j }) + lb(250 + 218 * 1.12, 640 + 50 * 1.12, 520, 860, "شفطة قوية", ORANGE, j, 27)) + pbub(160, 180, (u - a - 0.1) / 0.35, circle(6, 8, 130, INK, false, 0) + circle(0, 0, 130, "#f8f2e4", false, 3.6) + clipD("M-128 0 a128 128 0 1 0 256 0 a128 128 0 1 0 -256 0 Z", kidF(0, 0, 0.62, t, { mood: "cry", bead: 1 }))));
  }
  return s;
});
// 10: النفس من البق
shot(10, camMove([330, 510, 1.0], [350, 520, 1.12]), function (u, d, t) {
  var m = cue(10, "بقه،"), n = nk(u, 10, "مناخيره."), s = xpaper("#cfe0b8") + kidSec(270, KY + 40, 1.12, t, { m: 0.25 + 0.75 * ease(u / 0.6), air: "mouth", bead: 0.14 });
  s += pbub(530, 800, nk(u, 10, "بقه،"), G(0, 0, 1, check(0, 0, 1) + T("من بقه", 0, 88, 38, GRN, 900)));
  return s + pbub(545, 400, n, noX(0, 0, 44, 1) + T("مناخيره", 0, -66, 32, RED, 900)) + arrow(545, 452, 520, 528, RED, 8, ease(n));
});
// 11: طفل أكبر بينف
shot(11, camMove([320, 540, 1.0], [320, 540, 1.12]), function (u, d, t) {
  var c = cue(11, "اقفل"), b = cue(11, "ينف"), X = 320, Y = 540, S = 1.45, k = ease((u - c) / 0.4), bl = u > b - 0.1, s = xpaper("#d6e2ea"), h = kf(X, Y, S, [26, 34]), n = kf(X, Y, S, [-19, 40]);
  s += kidF(X, Y, S, t, { old: 1, mood: bl ? "blow" : "calm", bead: bl ? null : 1, block: k > 0.9 });
  s += op(k, fing(h[0] + lerp(180, 0, k), h[1] + lerp(90, 0, k), 1.15, 20)) + lb(h[0] + 6, h[1] - 4, 468, 250, "الفتحة السليمة", BLUE, bl ? 0 : ease(nk(u, 11, "الفتحة")), 27);
  if (bl) { for (var i = 0; i < 6; i++) { var p = wrap(t * 1.0 + i / 6, 0, 1); s += op(Math.sin(p * 3.14), P_("M" + f(n[0] - 8 + (i % 3 - 1) * 14 * p * 2 - p * 46) + " " + f(n[1] + 20 + p * 190) + " l-7 26", BLUE, 6)); } var q = clamp((u - b - 0.25) / 0.7); s += bead(lerp(n[0], n[0] - 90, q), n[1] + 8 + 320 * q * q, 21, q * 500) + tag("بالراحة", 170, 240, nk(u, 11, "بالراحة."), OLIVE, 38); }
  return s;
});
// 12: على الدكتور
shot(12, camMove([320, 540, 1.0], [340, 540, 1.06]), function (u, d, t) {
  var a = cue(12, "تكررش") - 0.15, g = cue(12, "واطلع") - 0.1, k = ease((u - g) / 0.35), s = xpaper("#f3d9b0") + kidF(320, 600, 1.35, t, { mood: "worry", bead: 1 });
  s += pbub(320, 230, (u - a) / 0.3, circle(6, 8, 96, INK, false, 0) + circle(0, 0, 96, "#f8f2e4", false, 3.6) + G(0, 0, 1, P_("M46 -26 A54 54 0 1 0 54 14", INK, 12) + shape("M60 -58 L60 -10 L16 -28 Z", INK, false, 0), t * 60) + noX(0, 0, 80, (u - a - 0.15) / 0.3));
  if (k > 0) {
    var w = lerp(-120, 60, ease((u - g) / 1.4)), b = Math.abs(Math.sin(t * 7)) * 6, v = clinic(t, 1) + R(400, 400, 210, FYT - 400, "#a8794a", 3.4, 4) + R(420, 424, 170, FYT - 424, "#f3e2b8", 2.4) + '<rect x="420" y="424" width="170" height="' + (FYT - 424) + '" fill="url(#glowW)"/>';
    v += G(452, 326, 1, card(-150, -44, 300, 88) + T("دكتور أنف وأذن", 0, 13, 36, BLUE, 900));
    v += mama4(w + 60, FYT + 20 - b, 1.12, t, { stand: 1, hand: [100, -262], walk: t * 6 }) + flip(w + 220, kid(w + 220, FYT + 20 - b, 0.95, t, { walk: t * 7, hand: [56, -306] }));
    s += op(k, v);
  }
  return s;
});
// 13: الدكتور وقبلة الأم
shot(13, camMove([320, 560, 1.0], [320, 520, 1.08]), function (u, d, t) {
  var h = nk(u, 13, "قبلة"), P = lerpPose(POSE.STAND, POSE.REACH, 0.75 + 0.25 * Math.sin(t * 4)), s = clinic(t);
  s += doc(490, FYT + 12 - 96 * 2.75, 2.75, t, P, { flip: 1, mouth: Math.sin(t * 14) > 0 }) + mama4(130, FYT + 20, 1.14, t, { stand: 1, smile: h > 0, worry: h <= 0, hand: [128, -236] }) + kid(288, FYT + 20, 0.9, t, {});
  s += qMark(150, 280, h > 0 ? 0 : nk(u, 13, "غريبة،"), t, 0.9);
  if (h > 0) s += pbub(300, 230, h, circle(7, 9, 128, INK, false, 0) + circle(0, 0, 128, "#f8f2e4", false, 3.6) + heart(0, 6, 3.3 + 0.15 * Math.sin(t * 6), "#e0525c") + T("قبلة", 0, -10, 42, "#fff", 900) + T("الأم", 0, 30, 38, "#fff", 900)) + sparkle(300, 230, t, ease(h), 6, 160);
  return s;
});
// 14: الأم بتنفخ
var K14 = [205, 560, 1.0];
function kissPair(t, o) { var X = K14[0], Y = K14[1], S = K14[2]; return momP(X + 226 * S, Y + 104 * S, 0.98, t, { rot: 6 + (o.push || 0) }) + (o.sec ? kidSec(X, Y, S, t, o) : kidPro(X, Y, S, t, { m: 0.8 })); }
shot(14, camMove([320, 530, 1.0], [320, 530, 1.03]), function (u, d, t) {
  var b = cue(14, "وتنفخ"), nf = cue(14, "نفخة"), q = clamp((u - nf) / 0.6), s = xpaper("#f6dcc8");
  s += kissPair(t, { push: u > nf ? -2 * Math.sin(clamp((u - nf) / 0.5) * 3.14) : 0 });
  s += pbub(178, 184, nk(u, 14, "تقفل"), circle(6, 8, 148, INK, false, 0) + circle(0, 0, 148, "#f8f2e4", false, 3.8) + clipD("M-146 0 a146 146 0 1 0 292 0 a146 146 0 1 0 -292 0 Z", G(0, -46, 1.35, kidF(0, 0, 1, t, { mood: "open", bead: 1, block: 1 })) + fing(38, 2, 0.9, 18)));
  s += tag("الفتحة السليمة", 180, 356, nk(u, 14, "الفتحة"), BLUE, 27);
  if (u > nf) for (var i = 0; i < 5; i++) { var p = wrap(q * 1.0 + i / 5, 0, 1); s += op(1 - ease((u - nf - 1.4) / 0.4), P_("M" + f(K14[0] + 200 - p * 90) + " " + f(K14[1] + 92 + (i - 2) * 9) + " h-24", BLUE, 6)); }
  return s + tag("نفخة قصيرة", 470, 900, nk(u, 14, "نفخة"), ORANGE, 34);
});
// 15: الهوا يلف ويزق الخرزة
shot(15, camMove([330, 550, 1.1], [330, 560, 1.18]), function (u, d, t) {
  var g = cue(15, "ويزق"), o = cue(15, "لبره."), p = u < g ? 0.33 : lerp(0.33, 0, ease((u - g) / (o - g))), out = clamp((u - o) / 0.7), s = xpaper("#cfe0e8");
  s += kissPair(t, { sec: 1, m: 0.9, air: "kiss", bead: out > 0 ? null : p });
  if (out > 0) s += bead(K14[0] + 218 + 130 * out, K14[1] + 50 - 40 * Math.sin(out * 2.4) + 170 * out * out, 21, out * 700) + sparkle(K14[0] + 250, K14[1] + 20, t, 1 - out * 0.5, 6, 70);
  s += tag("الهوا بيلف", 205, 215, nk(u, 15, "يلف"), BLUE, 32) + tag("طلعت!", 470, 215, (u - o - 0.15) / 0.3, GRN, 46);
  return s;
});
// 16: ستة من عشرة
shot(16, camPush(320, 522, 1.0, 1.04), function (u, d, t) {
  var a = cue(16, "ستة"), s = xpaper("#e6dcc0");
  for (var i = 0; i < 10; i++) { var c = i % 5, r = Math.floor(i / 5), x = 84 + (4 - c) * 118, y = 450 + r * 290, on = i < 6 ? ease((u - a + 0.25 - i * 0.1) / 0.25) : 0; s += pbub(x, y + 5 * Math.sin(t * 3 + i), (u - 0.05 - i * 0.07) / 0.3, R(-53, -112, 106, 224, on > 0.3 ? "#bfe0a8" : "#e4ddcb", 3, 14) + clipD("M-51 -110 H51 V110 H-51 Z", G(0, -14, 0.3, kidF(0, 0, 1, t + i, { mood: on > 0.3 ? "smile" : "calm", bead: on > 0.3 ? null : 1 })))) + (on > 0 ? G(x + 36, y - 104, 0.52, check(0, 0, on * 0.5)) : ""); }
  s += pbub(320, 210, (u - a + 0.05) / 0.35, card(-200, -70, 400, 140) + T("٦ من ١٠", 0, 32, 92, GRN, 900));
  return s;
});
// 17: بطارية الريموت
shot(17, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var r = cue(17, "زي"), w = cue(17, "تستناش") - 0.15, k = ease((u - r) / 0.4), s = xpaper("#f0a090") + glowC(320, 420, 330 + 14 * Math.sin(t * 7), "gR", 0.45);
  var cx = lerp(320, 420, k), cy = lerp(480, 330, k), cs = lerp(4.2, 2.4, k);
  s += op(k, G(200, 620, 1.15, R(-88, -250, 176, 500, "#2f3238", 3.6, 30) + [0, 1, 2].map(function (i) { return [0, 1, 2].map(function (j) { return circle(-46 + i * 46, -110 + j * 48, 15, i + j === 0 ? RED : "#7b828a", false, 2); }).join(""); }).join("") + circle(0, -190, 20, RED, false, 2.4) + R(-60, 90, 120, 120, "#4a4f57", 2.6, 10) + circle(0, 150, 42, "#1c1e22", false, 2.4), -10) + P_("M300 770 Q470 700 " + f(cx) + " " + f(cy + 110), INK, 5, ' stroke-dasharray="4 13"'));
  s += G(cx, cy + 6 * Math.sin(t * 4), 1, coin(0, 0, cs)) + sparkle(cx, cy, t, 1, 5, 44 * cs);
  s += op(1 - k, tag("بطارية زرار", 320, 760, nk(u, 17, "بطارية"), INK, 42));
  return s + pbub(470, 700, (u - w) / 0.3, G(0, 0, 1 + 0.05 * Math.sin(t * 12), circle(6, 8, 118, INK, false, 0) + circle(0, 0, 118, RED, false, 4) + T("ولا", 0, -10, 60, "#fff", 900) + T("دقيقة!", 0, 52, 56, "#fff", 900)));
});
// 18: الحرق والخرم
shot(18, camMove([440, 500, 1.5], [330, 520, 1.0]), function (u, d, t) {
  var h = cue(18, "وممكن"), kb = ease((u - 0.3) / 1.5), v = ease((u - cue(18, "تخرم")) / 0.8), s = xpaper("#f0a090") + kidSec(KX, KY - 60, KS_, t, { bat: 1, burn: kb }), q = secPt(KX, KY - 60, KS_, 0.2);
  if (u > cue(18, "بتحرق")) s += flame(q[0] - 26, q[1] - 18, 0.8, t) + flame(q[0] + 6, q[1] - 22, 1.0, t + 1) + flame(q[0] + 34, q[1] - 10, 0.7, t + 2);
  s += pbub(206, 790, (u - h) / 0.35, circle(7, 9, 184, INK, false, 0) + circle(0, 0, 184, "#f8f2e4", false, 4) + septum(t, v) + T("الحاجز", 0, 162, 32, INK, 900)) + tag("خرم!", 206, 620, nk(u, 18, "تخرم") - 0.2, RED, 40);
  return s + pbub(500, 850, nk(u, 18, "ساعات"), wallClock(0, 0, 92, t, 7));
});
// 19: من غير نقط، على الطوارئ
shot(19, camMove([320, 530, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var g = cue(19, "واجري") - 0.12, k = ease((u - g) / 0.35), s = xpaper("#f3d9b0");
  s += kidF(290, 700, 1.25, t, { mood: "worry" }) + G(300, 300, 1.3, shape("M-34 -150 C-34 -200 34 -200 34 -150 Z", "#d8605a", true, 3) + R(-40, -150, 80, 26, "#f8f2e4", 3, 5) + R(-46, -126, 92, 130, "#8fc0da", 3, 14) + R(-46, -96, 92, 60, "#f8f2e4", 2) + T("نقط", 0, -53, 36, BLUE, 900) + shape("M-18 4 H18 L7 60 H-7 Z", "#f8f2e4", false, 3), 8) + noX(300, 260, 150, nk(u, 19, "تحطش"));
  if (k > 0) {
    var w = lerp(-160, 60, clamp((u - g) / 1.7)), b = Math.abs(Math.sin(t * 11)) * 10, v = floorBg(t, "#d9cdb2") + glowDefs() + R(360, 330, 400, FY - 330, "#f8f2e4", 3.4, 6) + R(340, 296, 440, 44, "#c9d6d2", 3) + R(384, 376, 236, 84, RED, 3, 10) + T("طوارئ", 502, 436, 60, "#fff", 900) + R(420, 520, 170, FY - 520, "#9fc0cc", 3) + line(505, 520, 505, FY, INK, 3) + G(560, 246, 1, R(-42, -42, 84, 84, "#fff", 3, 8) + R(-8, -28, 16, 56, RED, 0) + R(-28, -8, 56, 16, RED, 0));
    v += mama4(w + 70, FY + 16 - b, 1.16, t, { stand: 1, worry: 1, hand: [100, -262], walk: t * 11 }) + flip(w + 236, kid(w + 236, FY + 16 - b, 0.98, t, { scared: 1, walk: t * 12, hand: [56, -306] }));
    for (var i = 0; i < 4; i++) v += line(w - 70 - 20 * i, 520 + i * 90, w - 10 - 20 * i, 520 + i * 90, BLUE, 6);
    s += op(k, v) + tag("فورًا!", 180, 130, nk(u, 19, "فورًا."), RED, 48);
  }
  return s;
});
// 20: الإسعاف
shot(20, camMove([320, 540, 1.06], [320, 540, 1.0]), function (u, d, t) {
  var c = cue(20, "اتصل"), k = ease((u - c) / 0.4), s = xpaper("#d6c2c2"), y = 520;
  s += kidF(lerp(320, 200, k), lerp(560, 440, k), lerp(1.4, 1.0, k), t, { mood: "hard", pale: 1, bead: 1 });
  var X = lerp(320, 200, k), Y = lerp(560, 440, k), S = lerp(1.4, 1, k); for (var i = 0; i < 3; i++) { var p = wrap(t * 0.8 + i / 3, 0, 1); s += op(Math.sin(p * 3.14), P_("M" + f(X - 70 * S - p * 60) + " " + f(Y + 100 * S) + " q-10 14 0 28 M" + f(X + 70 * S + p * 60) + " " + f(Y + 100 * S) + " q10 14 0 28", RED, 7)); }
  s += op(k, R(-600, 906, 1840, 400, "#8d8778", 3) + [0, 1, 2, 3, 4].map(function (i) { return R(wrap(i * 180 - t * 300, -200, 700), 990, 90, 12, "#f8f2e4", 0); }).join("")) + ambulance(lerp(-260, 250, ease((u - c - 0.1) / 1.0)), 850, 1.35, t);
  return s + pbub(500, 420, (u - c + 0.05) / 0.35, phoneN(0, 0, 1.15, t, 1));
});
// 21: ساكت ومخبي
shot(21, camMove([320, 550, 1.0], [330, 530, 1.1]), function (u, d, t) {
  var w = nk(u, 21, "وما"), s = lounge(t, { nosofa: 1 }) + mama4(104, FYT + 10, 1.05, t, { stand: 1, worry: 1, hand: [48, -424] });
  s += kidF(410, 690, 1.12, t, { mood: "shy", look: [9, -6], bead: 1 }) + qMark(190, 230, (u - 0.1) / 0.3, t, 1);
  s += pbub(440, 290, w, G(0, 0, 1, cloud(0, 0, 1.35, bead(-24, 4, 24, 0) + T("؟", 34, 26, 62, ORANGE, 900), 1))) + op(ease(w), trailDots(410, 460, 430, 390, 1));
  return s;
});
// 22: رشح من فتحة واحدة
shot(22, camMove([320, 560, 1.0], [310, 570, 1.16]), function (u, d, t) {
  var g = cue(22, "يبقى"), X = 340, Y = 540, S = 1.45, s = xpaper("#e3dfae"), n = kf(X, Y, S, [-19, 40]), st = ease(nk(u, 22, "ريحته")), f1 = ease(nk(u, 22, "فتحة"));
  s += kidF(X, Y, S, t, { mood: "worry", drip: u > g + 0.3 ? 0 : ease(nk(u, 22, "رشح")), win: (u - cue(22, "فيه")) / 0.4, look: [-3, 6] });
  if (u < g + 0.4) for (var i = 0; i < 3; i++) s += op(st * (0.6 + 0.4 * Math.sin(t * 4 + i)), waveRay(n[0] - 120 - i * 36, n[1] + 130, n[0] - 120 - i * 36, n[1] + 10, t, "#8a8f2a", 9, 56, 1, 7));
  s += lb(n[0], n[1] + 44, 150, 850, "فتحة واحدة بس", RED, u > g ? 0 : f1, 34);
  return s + tag("حاجة مستخبية!", 330, 960, nk(u, 22, "مستخبية"), RED, 42);
});
