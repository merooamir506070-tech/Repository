// أوعى تتبول وإنت واقف: مشهد لكل سطر (0 لـ26). العالم 640×1045، والكاميرا [x, y, zoom] ونصها (320, 522).
var TX = 190, SX = 372;   // القاعدة والراجل الواقف في مشاهد الجنب
function standing(t, dx, o) { o = o || {}; o.flip = 1; return man(SX + (dx || 0), HIPS, PPEE, o); }
function sitting(t, x, o) { return man(x == null ? TX : x, HIPW, PSIT, o || {}); }
// الخيط طالع من ورا إيديه ونازل جوه القاعدة (بيترسم ورا القاعدة وورا الراجل)
function sideStream(t, k) {
  var w = jw(SX, HIPS, MS, PPEE, "W1", 1), x0 = w[0] + 4, y0 = w[1] + 12, x1 = TX + 8, y1 = FY - 98, P = [];   // قوس بينزل في نص القاعدة
  for (var i = 0; i <= 16; i++) { var p = i / 16; P.push([lerp(x0, x1, p), y0 + (y1 - y0) * (0.12 * p + 0.88 * p * p)]); }
  return stream(P, t, 0.5, k, 5) + splash(x1, FY - 118, t, 8, clamp((k - 0.8) / 0.2), 60, 4);
}
// قطاع القاعدة المشترك
var QX = 270, QY = 960, QS = 1.75, HIT = [QX + 30 * QS, QY + WY * QS], ST = [[590, 220], [540, 262], [468, 360], [396, 510], [340, 640], [HIT[0], HIT[1]]];
function qsec(t) { return paper() + R(-600, QY, 1840, 700, FLOORT, 0) + line(-600, QY, 1240, QY, INK, 3) + toiletSec(QX, QY, QS, t); }
function srcDot() { return circle(590, 220, 15, INK, false, 0); }

shot(0, camMove([310, 610, 1.0], [310, 630, 1.14]), function (u, d, t) {
  var s = bath(t, { win: 0 }) + lidUp(TX, FY), k = ease(u / 0.5);
  s += sideStream(t, k) + toiletW(TX, FY) + standing(t);
  s += pbub(165, 370, nk(u, 0, "أوعى"), warn(0, 0, 1.1, t)) + pbub(490, 370, nk(u, 0, "عارف"), G(0, 0, 1.1, circle(0, 0, 54, ORANGE, false, 3) + T("؟", 0, 28, 84, "#fff", 900), Math.sin(t * 3) * 8));
  return s;
});
shot(1, camMove([320, 600, 1.0], [320, 590, 1.05]), function (u, d, t) {
  var s = bath(t, { win: 0 }) + lidUp(TX, FY) + sideStream(t, 1) + toiletW(TX, FY) + standing(t);
  var inn = clipR(-90, -80, 180, 150, toiletSec(-14, 66, 0.44, t) + stream([[74, -76], [40, -50], [10, -10], [0, 8]], t, 1, 1, 3.4));
  return s + trailDots(352, 440, 300, 372, nk(u, 1, "إن", 0.6)) + cloud(230, 280, 1.45, inn, nk(u, 1, "إن")) + check(388, 212, nk(u, 1, "وخلاص"));
});
var SPOTS = [[270, 806], [262, 822], [250, 812], [292, 900], [306, 938], [330, 954], [290, 962], [410, 962], [448, 944], [356, 880], [366, 840], [352, 860], [360, 790], [374, 760], [240, 950], [470, 968]];
shot(2, camMove([330, 640, 1.1], [320, 660, 1.25]), function (u, d, t) {
  var s = bath(t, { win: 0 }) + lidUp(TX, FY) + toiletW(TX, FY) + standing(t);
  SPOTS.forEach(function (q, i) { s += op(clamp(nk(u, 2, "حواليك", 0.8)) * (0.55 + 0.45 * Math.sin(t * 5 + i * 1.7)), '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="9" fill="' + PEE + '" fill-opacity=".35" stroke="' + ORANGE + '" stroke-width="2.6" stroke-dasharray="5 4"/>'); });
  return s + qMark(500, 600, nk(u, 2, "إيه"), t, 0.8) + qMark(120, 560, nk(u, 2, "حواليك"), t + 1, 0.65) + qMark(520, 800, nk(u, 2, "مش"), t + 2, 0.55);
});
shot(3, camMove([380, 440, 1.0], [370, 500, 1.06]), function (u, d, t) {
  var k = ease(u / 1.0); return qsec(t) + stream(ST, t, 0.42, Math.min(k, 0.42), 10) + srcDot() + lb(470, 356, 270, 262, "خيط واحد متماسك", BLUE, ease(nk(u, 3, "خيط", 0.6)), 27);
});
shot(4, camMove([370, 500, 1.06], [340, 560, 1.0]), function (u, d, t) {
  var k = 0.42 + 0.58 * clamp(nk(u, 4, "بيتقطع", 0.6)), c = along(ST, 0.42), s = qsec(t) + stream(ST, t, 0.42, k, 10) + srcDot();
  var m = ease(nk(u, 4, "بعد", 0.8)); s += op(m, P_("M" + f(612) + " 246 L" + f(lerp(612, c[0] + 34, m)) + " " + f(lerp(246, c[1] + 24, m)), BLUE, 5, ' stroke-dasharray="4 10"')) + tag("١٥ سم", 535, 500, nk(u, 4, "خمستاشر"), BLUE, 38);
  s += splash(HIT[0], HIT[1], t, 6, clamp(nk(u, 4, "لنقط")), 60, 5);
  var z = ""; for (var i = 0; i < 6; i++) { var p = (t * 0.5 + i / 6) % 1; z += E(60 - p * 120 + 10 * Math.sin(i * 3), -120 + p * 240, 15 + 6 * hash(i), 18 + 7 * hash(i + 2), PEE, 2.4) + circle(54 - p * 120 + 10 * Math.sin(i * 3), -126 + p * 240, 4, "#fff", false, 0); }
  return s + op(clamp(nk(u, 4, "لنقط")), line(400, 500, 262, 400, INK, 2)) + inset(170, 350, 112, z, nk(u, 4, "لنقط")) + tag("نقط صغيرة", 170, 505, nk(u, 4, "صغيرة"), ORANGE, 30);
});
shot(5, camMove([320, 600, 1.0], [320, 600, 1.04]), function (u, d, t) {
  var s = bath(t, { win: 0 }), y1 = FY - 128, yT = HIPS + 26, k = ease(nk(u, 5, "المسافة", 0.8)), k2 = ease(nk(u, 5, "قاعد", 0.4));
  s += clipR(320, -600, 920, 2300, toiletW(430, FY) + man(565, HIPS, PPEE, { flip: 1 })) + clipR(-600, -600, 920, 2300, toiletW(160, FY) + sitting(t, 160)) + line(320, 130, 320, 1200, INK, 5);
  s += vRuler(494, yT, FY - 70, ORANGE, k) + vRuler(168, FY - 100, FY - 69, OKG, k2);
  s += tag("واقف", 480, 260, nk(u, 5, "وإنت"), ORANGE, 34) + tag("قاعد", 160, 260, k2 > 0 ? nk(u, 5, "قاعد") : 0, OKG, 34) + pbub(490, 380, nk(u, 5, "خمس"), nb("٥ أضعاف", 0, 0, 1, 27));
  return s;
});
shot(6, camMove([330, 640, 1.05], [320, 690, 1.25]), function (u, d, t) {
  var k = clamp(nk(u, 6, "وترش", 0.4)), s = qsec(t) + stream(ST, t * 1.4, 0.42, 1, 10);
  for (var i = 0; i < 2; i++) { var p = (t * 1.6 + i / 2) % 1; s += op(1 - p, E(HIT[0], HIT[1], 14 + p * 60, 5 + p * 12, "none", 2.4)); }
  s += splash(HIT[0], HIT[1], t, 14, clamp(u / 0.4), 90, 7) + splash(HIT[0], HIT[1] - 10, t * 1.1, 34, k, 330, 8, 2.0);
  return s + op(k, arrow(270, 560, 170, 470, ORANGE, 7, k) + arrow(420, 600, 540, 560, ORANGE, 7, k) + arrow(320, 540, 320, 430, ORANGE, 7, k));
});
var SP1 = [[252, 806], [264, 812], [276, 806], [240, 812], [270, 822], [226, 806]], SP2 = [[262, 958], [292, 972], [326, 952], [236, 976], [400, 976], [440, 956], [306, 990]], SP3 = [[358, 890], [352, 850], [364, 820], [356, 790], [368, 866], [362, 752], [350, 916], [372, 720]];
shot(7, function (u, d) { var k = ease(u / d); return [310, lerp(720, 750, k), lerp(1.25, 1.45, k)]; }, function (u, d, t) {
  var s = bath(t, { win: 0 }) + lidUp(TX, FY) + toiletW(TX, FY) + standing(t), a = nk(u, 7, "حرف"), b = nk(u, 7, "الأرض،") || 0, c = nk(u, 7, "رجلك");
  b = (u - LN[7].w[4] + LN[7].start + 0.1) / 0.35;
  s += splash(240, 800, t, 12, 0.8, 110, 4) + dotsAt(SP1, a, t, 6) + dotsAt(SP2, b, t, 7) + dotsAt(SP3, c, t, 6);
  s += ring(254, 812, 46, t, ease(a)) + op(clamp(b), '<ellipse cx="340" cy="970" rx="150" ry="36" fill="none" stroke="' + ORANGE + '" stroke-width="4"/>') + op(clamp(c), '<ellipse cx="364" cy="826" rx="42" ry="120" fill="none" stroke="' + ORANGE + '" stroke-width="4"/>');
  return s + tag("الحرف", 180, 700, a, ORANGE, 24) + tag("الأرض", 170, 1010, b, ORANGE, 24) + tag("هدومك", 480, 720, c, ORANGE, 24);
});
shot(8, camMove([320, 600, 1.0], [330, 600, 1.06]), function (u, d, t) {
  var s = bath(t, { win: 0 }) + lidUp(TX, FY) + toiletW(TX, FY) + standing(t), z = R(-200, -200, 400, 400, PANTS, 0) + '<rect x="-200" y="-200" width="400" height="400" fill="url(#hatchW)"/>'; 
  for (var i = 0; i < 16; i++) z += line(-200, -190 + i * 26, 200, -170 + i * 26, "#4d5b70", 1.6);
  for (i = 0; i < 24; i++) { var r = 5 + 9 * hash(i * 3 + 1), q = [(hash(i) - 0.5) * 230, (hash(i + 77) - 0.5) * 230 + 4 * Math.sin(t * 2 + i)]; z += circle(q[0], q[1], r, PEE, false, 1.6) + circle(q[0] - r * 0.3, q[1] - r * 0.3, r * 0.25, "#fff", false, 0); }
  s += op(clamp(nk(u, 8, "الرذاذ")), line(364, 830, 250, 460, INK, 2.4)) + ring(364, 830, 26, t, ease(nk(u, 8, "الرذاذ")));
  s += magni(215, 330 + 6 * Math.sin(t * 2), 142, z, nk(u, 8, "الرذاذ"));
  return s + tag("مش باين بالعين", 420, 1000, nk(u, 8, "هتلاحظه"), ORANGE, 30);
});
shot(9, camMove([300, 620, 1.05], [300, 610, 1.0]), function (u, d, t) {
  var k = ease(nk(u, 9, "بتقصر", 0.6)), k3 = ease(nk(u, 9, "بيقل", 0.7)), pk = ease((u - 0.1) / 0.6), s = bath(t, { win: 0 }) + toiletW(TX, FY);
  s += pk < 1 ? man(lerp(SX - 60, TX, pk), lerp(HIPS, HIPW, pk), lerpPose(POSE.STAND, PSIT, pk), {}) : sitting(t);
  s += vRuler(TX + 8, FY - 100, FY - 69, OKG, k) + op(k, line(TX + 34, FY - 84, 400, 960, INK, 2)) + tag("المسافة قصيرة", 400, 990, k > 0.1 ? nk(u, 9, "بتقصر") : 0, OKG, 27);
  s += card(400, 300, 190, 330) + T("الرش", 495, 346, 36, INK, 900) + R(455, 370, 80, 230, "#efe6d0", 2.4, 8) + R(455, 370 + 200 * k3, 80, 230 - 200 * k3, lerp(0, 1, k3) > 0.6 ? OKG : ORANGE, 2.4, 8);
  return s + arrow(436, 390, 436, lerp(400, 560, k3), OKG, 7, k3) + check(560, 650, nk(u, 9, "جدًا"));
});
shot(10, function (u, d) { var k = ease((u - 0.25) / 1.1); return [320, lerp(600, 660, k), lerp(1.0, 1.55, k)]; }, function (u, d, t) {
  var s = paper() + R(-600, FY, 1840, 700, FLOORT, 0) + line(-600, FY, 1240, FY, INK, 3) + man(300, FY - 260 * 1.0, POSE.STAND, { s: 2.7 });
  return s + ring(306, 668, 78, t, ease(u / 0.5)) + inset(306, 668, 74, pelM(-6, 6, 0.31, t, { fill: 0.7 }), nk(u, 10, "نشوف"));
});
shot(11, function (u, d) { var k = ease(nk(u, 11, "وتحتها", 0.7)); return [320, lerp(560, 610, k), lerp(1.0, 1.12, k)]; }, function (u, d, t) {
  var k = 0.25 + 0.6 * ease(u / 1.5), b = 1 - ease(nk(u, 11, "وتحتها", 0.5)), s = paper() + pelM(330, 600, 1.12, t, { fill: k, lab: { bl: ease(u / 0.5), pr: ease(nk(u, 11, "البروستاتا", 0.6)), ur: ease(nk(u, 11, "مجرى", 0.6)) } });
  return s + op(b, G(110, 420, 0.95, balloon(0, 0, k, t)));
});
shot(12, camMove([320, 580, 0.95], [320, 590, 0.98]), function (u, d, t) {
  var fl = 0.9 - 0.88 * ease((u - 0.8) / 1.9), fw = fl > 0.05 ? clamp((u - 0.7) / 0.3) : 0, s = paper();
  s += card(24, 170, 286, 800) + card(330, 170, 286, 800);
  s += clipR(28, 174, 278, 420, pelM(166, 372, 0.55, t, { fill: fl, flow: fw, relax: 0.6 })) + clipR(334, 174, 278, 420, pelM(472, 372, 0.55, t, { fill: fl, flow: fw }));
  s += G(140, 865, 0.6, toiletW(0, 0) + man(0, -130, PSIT, {})) + G(440, 865, 0.6, toiletW(0, 0) + man(150, -250, PPEE, { flip: 1 }));
  s += T("قاعد", 166, 935, 40, INK, 900) + T("واقف", 472, 935, 40, INK, 900);
  return s + check(566, 520, nk(u, 12, "واقف")) + check(260, 520, nk(u, 12, "قاعد"));
});
shot(13, camMove([330, 580, 1.05], [335, 640, 1.2]), function (u, d, t) {
  var k = ease(nk(u, 13, "تكبر", 0.8)), s = paper() + pelM(330, 590, 1.12, t, { fill: 0.85, big: k, flow: 0.7, lab: { pr: ease(nk(u, 13, "البروستاتا", 0.5)) } });
  for (var i = 0; i < 4; i++) { var a = [200, 160, 340, 20][i] * Math.PI / 180, r = 60 + 14 * Math.sin(t * 5); s += op(k * (1 - clamp((u - 2.4) / 0.4)), arrow(368 + Math.cos(a) * r, 677 + Math.sin(a) * r, 368 + Math.cos(a) * (r + 34), 677 + Math.sin(a) * (r + 34), ORANGE, 6)); }
  return s + tag("المجرى ضاق", 455, 985, nk(u, 13, "وتضيّق"), ORANGE, 26);
});
shot(14, camMove([320, 580, 1.0], [320, 600, 1.06]), function (u, d, t) {
  var k = ease(nk(u, 14, "بترتاح", 0.7)), s = paper() + pelM(370, 540, 1.05, t, { fill: 0.7 - 0.3 * k, big: 1, relax: k, flow: 0.6 + 0.4 * k, lab: { mu: ease(nk(u, 14, "عضلات", 0.5)) } });
  s += pbub(135, 900, u / 0.35, G(0, 0, 1, card(-100, -150, 220, 230)) + G(-10, 66, 0.56, toiletW(0, 0) + man(0, -130, PSIT, {})));
  return s + tag("مرتاحة", 450, 960, nk(u, 14, "بترتاح"), OKG, 32);
});
shot(15, camMove([320, 590, 0.95], [320, 580, 0.98]), function (u, d, t) {
  var e = ease((u - 0.5) / 2.4), k = ease(nk(u, 15, "بيفضل", 0.8)), s = paper() + card(24, 200, 286, 760) + card(330, 200, 286, 760);
  s += T("واقف", 472, 262, 42, ORANGE, 900) + T("قاعد", 166, 262, 42, OKG, 900);
  s += bladOnly(472, 400, 1.05, t, lerp(0.85, 0.42, e)) + bladOnly(166, 400, 1.05, t, lerp(0.85, 0.16, e));
  s += G(150, 930, 0.58, toiletW(0, 0) + man(0, -130, PSIT, {})) + G(430, 930, 0.58, toiletW(0, 0) + man(150, -250, PPEE, { flip: 1 }));
  s += op(k, line(376, 414, 568, 414, ORANGE, 4, ' stroke-dasharray="9 7"') + line(70, 453, 262, 453, OKG, 4, ' stroke-dasharray="9 7"'));
  return s + tag("فاضل أكتر", 472, 580, nk(u, 15, "بيفضل"), ORANGE, 28) + tag("فاضل أقل", 166, 580, nk(u, 15, "بيقل"), OKG, 28);
});
shot(16, camMove([330, 610, 1.0], [320, 610, 1.08]), function (u, d, t) {
  var k = clamp((u - 0.2) / (d - 0.6)), s = bath(t, { night: 1 }) + lidUp(TX, FY) + toiletW(TX, FY), x = lerp(640, SX + 60, k), mv = k < 1;
  s += nightVeil(1) + man(x, HIPS + (mv ? Math.abs(Math.sin(t * 5)) * 5 : 0), mv ? walkPose(t, 5) : POSE.STAND, { flip: 1, eyes: Math.sin(t * 2.2) > 0.2 ? 1 : 0 });
  s += G(150, 330, 1, wallClock(0, 0, 74, 0, 0) + line(0, 0, 44, 0, INK, 8) + line(0, 0, 0, -56, ORANGE, 5) + circle(0, 0, 8, INK, false, 0)) + zzz(x - 60, 400, t, nk(u, 16, "النوم"), "#fff");
  return s;
});
shot(17, camMove([330, 610, 1.0], [340, 590, 1.12]), function (u, d, t) {
  var k = ease(nk(u, 17, "ينزل", 0.8)), z = ease(nk(u, 17, "فتدوخ", 0.5)), sw = z * Math.sin(t * 3.4) * 5, P = lerpPose(PPEE, POSE.DIZZY, z); P.tr += sw;
  var s = bath(t, { night: 1, win: 0 }) + lidUp(TX, FY) + toiletW(TX, FY) + nightVeil(1) + man(SX + 20, HIPS, P, { flip: 1, pale: z > 0.4, eyes: nk(u, 17, "يغمى") > 0.6 ? 0 : 1 });
  var h = jw(SX + 20, HIPS, MS, P, "C", 1);
  return s + G(0, 0, 1, gaugeP(172, 340, 0.9 - 0.75 * k, t)) + arrow(316, 270, 316, 400, "#c0392b", 9, k) + starsHead(h[0], h[1] - 62, t, z);
});
shot(18, camMove([330, 620, 1.0], [350, 660, 1.14]), function (u, d, t) {
  var k = ease((u - 0.25) / 1.2), PF = { tr: -58, th1: 122, sh1: 108, th2: 112, sh2: 118, ua1: 10, fa1: -30, ua2: -40, fa2: -60, hd: -14 }, P = lerpPose(POSE.STAND, PF, k), x = lerp(250, 262, k), J = joints(P), y = FY - 16 - Math.max(J.A1[1], J.A2[1]) * MS;
  var s = bath(t, { night: 1, win: 0 }) + sink(520, FY) + toiletW(90, FY) + nightVeil(0.8) + man(x, y, P, { eyes: 0, pale: 1 });
  s += op(k, P_("M200 440 q50 -40 110 -20 M180 520 q40 -30 80 -24", "#fff", 4)) + ring(440, FY - 226, 48, t, ease(nk(u, 18, "تخبط"))) + pbub(175, 330, nk(u, 18, "راسك"), warn(0, 0, 1, t));
  return s + tag("الحوض", 540, 590, nk(u, 18, "الحوض"), ORANGE, 28) + op(clamp(nk(u, 18, "السيراميك")), '<ellipse cx="380" cy="' + (FY + 26) + '" rx="150" ry="28" fill="none" stroke="' + ORANGE + '" stroke-width="5"/>') + tag("السيراميك", 380, FY + 92, nk(u, 18, "السيراميك"), ORANGE, 28);
});
shot(19, camMove([320, 600, 1.0], [320, 600, 1.05]), function (u, d, t) {
  var b = nk(u, 19, "ويقوم");
  if (b < 0.3) {
    var s = bath(t, { night: 1, win: 0 }) + toiletW(TX, FY) + nightVeil(1) + sitting(t);
    s += man(500, HIPS, { tr: -90, th1: 92, sh1: 90, th2: 86, sh2: 90, ua1: 40, fa1: -10 + 8 * Math.sin(t * 4), ua2: 84, fa2: 92, hd: 6 }, { who: "fikri", coat: 1, flip: 1 });
    return s + bubble("الأحسن تقعد", 440, 330, nk(u, 19, "بينصحوا"), 34, 50) + check(TX, 470, nk(u, 19, "يقعد"));
  }
  var k = ease((u - cue(19, "ويقوم") - 0.15) / 0.9), PB = legIK({ tr: -84, ua1: 84, fa1: 60, ua2: 90, fa2: 66, hd: 6 }, [42, 46]), g = paper() + R(-600, FY, 1840, 700, "#cdb793", 0) + line(-600, FY, 1240, FY, INK, 3) + R(400, 250, 150, 170, "#24345a", 2.8, 4) + circle(470, 320, 26, "#f4e9b8", false, 0) + circle(482, 313, 22, "#24345a", false, 0) + bed(270, FY) + nightVeil(0.7);
  g += man(lerp(410, 440, k), lerp(FY - 148, HIPS, k), lerpPose(PB, POSE.STAND, k), {});
  return g + arrow(570, 700, 570, 520, OKG, 9, 0.4 + 0.6 * k) + tag("بالراحة", 200, 520, nk(u, 19, "بالراحة"), OKG, 36);
});
shot(20, camMove([320, 580, 1.0], [320, 590, 1.05]), function (u, d, t) {
  var s = paper() + pbub(320, 360, (u + 0.1) / 0.35, germany(-50, 0, 0.95, t)), k = clamp(nk(u, 20, "أربعين", 0.9));
  for (var i = 0; i < 10; i++) { var on = i < 4 && k * 4 > i, x = 540 - (i % 5) * 110, y = 730 + (i > 4 ? 150 : 0); s += G(x, y + (on ? -4 * Math.abs(Math.sin(t * 4 + i)) : 0), on ? 1.12 : 1, circle(0, -62, 20, on ? OKG : "#cfc7b2", false, 2.4) + shape("M-30 14 C-32 -40 32 -40 30 14 Z", on ? OKG : "#cfc7b2", true, 2.4)); }
  return s + nb(ar(Math.round(40 * ease(k))) + "٪", 520, 330, nk(u, 20, "أربعين"), 44);
});
shot(21, camMove([320, 560, 1.0], [320, 520, 1.16]), function (u, d, t) {
  return bath(t, { win: 0 }) + toiletF(320, FY + 14, 1.1) + pbub(320, 430, nk(u, 21, "هتلاقي"), signDE(0, 0, 0.95, t));
});
shot(22, camMove([320, 610, 1.0], [310, 630, 1.1]), function (u, d, t) {
  var k = ease(nk(u, 22, "قرّب", 0.9)), x = lerp(520, 336, k), mv = k > 0 && k < 1, s = bath(t, { win: 0 }) + lidUp(TX, FY) + toiletW(TX, FY) + man(x, HIPS, mv ? walkPose(t, 9) : (k < 1 ? POSE.STAND : PPEE), { flip: 1 });
  s += qMark(250, 380, (u / 0.35) * (k > 0.2 ? 0 : 1), t, 0.9) + line(276, FY + 40, x - 26, FY + 40, k > 0.9 ? OKG : ORANGE, 7) + line(276, FY + 26, 276, FY + 54, INK, 4) + line(x - 26, FY + 26, x - 26, FY + 54, INK, 4);
  return s + tag("قرّب", 190, 520, nk(u, 22, "قرّب"), OKG, 38) + arrow(300, 520, 250, 520, OKG, 0.1, 0);
});
shot(23, camMove([330, 640, 1.05], [330, 680, 1.2]), function (u, d, t) {
  var W = [QX + 92 * QS, QY - 118 * QS], WL = [QX - 58 * QS, QY - 158 * QS], P2 = [[590, 220], [500, 300], [380, 430], [270, 560], [WL[0], WL[1]]], b = clamp(nk(u, 23, "مش", 0.3)), s = qsec(t);
  s += stream(P2, t, 0.42, ease(u / 0.7), 9) + splash(WL[0] + 4, WL[1], t, 5, clamp((u - 0.7) / 0.3), 34, 4) + srcDot();
  s += P_("M" + f(WL[0]) + " " + f(WL[1] + 8) + " q14 44 40 70", PEE, 7) + ring(WL[0], WL[1], 40, t, ease(nk(u, 23, "جدار"))) + lb(WL[0], WL[1], 235, 480, "الجدار", OKG, ease(nk(u, 23, "جدار", 0.5)), 30);
  return s + crossMark(QX + 40 * QS, QY + WY * QS + 34, 0.85, b) + lb(QX + 40 * QS + 24, QY + WY * QS + 60, 440, 1010, "مش المية", ORANGE, b, 28) + tag("رش أقل", 480, 520, nk(u, 23, "يقل"), OKG, 32);
});
shot(24, camMove([320, 600, 1.0], [320, 600, 1.05]), function (u, d, t) {
  var b = nk(u, 24, "اكشف");
  if (b < 0.3) {
    var s = paper() + pelM(340, 480, 0.92, t, { fill: 0.8, big: 1, flow: 0.45 }) + tag("ضعيف", 520, 780, nk(u, 24, "ضعيف"), ORANGE, 32), k = nk(u, 24, "بتقوم");
    for (var i = 0; i < 3; i++) s += pbub(130 + i * 190, 920, k - i * 0.9, R(-76, -76, 152, 152, "#24345a", 2.8, 20) + circle(-34, -34, 16, "#f4e9b8", false, 0) + circle(-26, -39, 14, "#24345a", false, 0) + T(["١", "٣", "٥"][2 - i] + " ص", 6, 40, 48, "#fff", 900));
    return s;
  }
  var g = paper() + R(-600, FY, 1840, 700, "#d8cbb0", 0) + line(-600, FY, 1240, FY, INK, 3) + R(60, 175, 210, 215, "#f8f2e4", 2.8, 8) + clipR(64, 179, 202, 207, pelM(165, 294, 0.37, t, { fill: 0.6, big: 0.4 }));
  g += man(180, HIPS, { tr: -90, th1: 92, sh1: 90, th2: 86, sh2: 90, ua1: 70, fa1: -20, ua2: 84, fa2: 92, hd: 4 }, {}) + man(480, HIPS, { tr: -90, th1: 92, sh1: 90, th2: 86, sh2: 90, ua1: 50, fa1: -30 + 10 * Math.sin(t * 4), ua2: 84, fa2: 92, hd: 6 }, { who: "fikri", coat: 1, flip: 1 });
  return g + tag("دكتور مسالك", 450, 330, nk(u, 24, "دكتور"), OKG, 32);
});
shot(25, camMove([300, 620, 1.05], [310, 600, 1.0]), function (u, d, t) {
  var s = bath(t, {}) + toiletW(TX + 40, FY) + sitting(t, TX + 40) + sparkle(TX + 40, FY - 60, t, clamp(u / 0.5), 6, 170) + sparkle(420, FY + 20, t + 1, clamp(u / 0.5), 4, 120);
  s += tag("أنضف", 150, 300, nk(u, 25, "أنضف"), BLUE, 40) + tag("أأمن", 150, 400, nk(u, 25, "وأأمن"), OKG, 40);
  return s + check(500, 560, nk(u, 25, "وأأمن"));
});
shot(26, camMove([320, 540, 1.0], [320, 530, 1.05]), function (u, d, t) {
  var lk = cue(26, "لايك") - 0.15, tap = cue(26, "وتابعنا") + 0.15, pr = u > tap, s = paper() + pageCard(t, pr, pop((u - 0.05) / 0.35)), hp = ease((u - tap + 0.6) / 0.5) - ease((u - tap - 0.3) / 0.6), hx = lerp(620, 470, hp), hy = lerp(900, 670, hp) + (Math.abs(u - tap) < 0.1 ? 8 : 0);
  if (hp > 0.01) s += hand(hx, hy, 1.1, -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap) / 0.3), 6, 170);
  s += likeIcon(130, 890, (u - lk) / 0.3, t);
  for (var i = 0; i < 3; i++) { var q = wrap(t * 0.7 + i / 3, 0, 1); s += op(ease((u - lk) / 0.3) * (1 - q), heart(130 + (i - 1) * 40, 830 - q * 120, 0.5, "#e0424b")); }
  return s;
});
