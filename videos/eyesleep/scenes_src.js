// حركة العين والنوم: مشهد لكل سطر (0 لـ23). العالم 640×1045 والكاميرا [x, y, zoom] ونصها (320, 522)
var FYC = 470;
function slowX(t) { return Math.sin(t * 1.7); }
// 0: مش عارف ينام، وبعدين حركة العين، وبعدين استرخاء
shot(0, function (u, d) { var a = cue(0, "جرّب") - 0.1, k = ease((u - a) / 0.6); return [lerp(320, 292, k), lerp(522, 520, k), lerp(1, 1.28, k)]; }, function (u, d, t) {
  var a = cue(0, "جرّب"), b = cue(0, "يسترخي") - 0.2, l = ease((u - a) / 0.3), gx = Math.sin((u - a) * 2.6), k = ease((u - a - 0.1) / 0.4), r = ease((u - b) / 0.6);
  var s = frontBed(t, { face: { lid: u < a ? 0.08 + (Math.sin(t * 5) > 0.93 ? 0.8 : 0) : l, gx: u < a ? 0.7 * Math.sin(t * 3) : gx, gy: u < a ? -0.6 : 0, mouth: u < b ? "flat" : "smile", brow: u < a ? 0.6 : 0 }, tangle: 1 - l, back: digital(582, 548, 0.72, "٣:١٥") });
  s += op(k, P_("M150 440 H430", "#ffe27a", 5, ' stroke-dasharray="3 14"') + fly(290 + 140 * gx, 440, 0.62, t));
  return s + zzz(400, 420, t, r, "#cfe0ff");
});
// 1: إيه علاقة العين بالنوم؟
shot(1, camPush(320, 522, 1.0, 1.05), function (u, d, t) {
  var g = Math.sin(t * 2.4), s = paper() + faceE(320, 640, 1.08, t, { gx: g * 0.8, gy: -0.8, lid: 0.12 + 0.25 * Math.abs(Math.sin(t * 1.3)), mouth: "flat" });
  s += pbub(150, 190, (u - 0.1) / 0.35, circle(0, 0, 78, "#f8f2e4", false, 3) + eyeF(0, 4, g, 0, 0, {})) + pbub(490, 190, nk(u, 1, "بالنوم"), circle(0, 0, 78, "#1d2540", false, 3) + circle(-6, 0, 42, "#f6e7a8", false, 2.6) + circle(12, -12, 38, "#1d2540", false, 0) + zzz(4, 30, t, 1, "#cfe0ff"));
  s += P_("M236 190 H404", INK, 5, ' stroke-dasharray="4 14" stroke-dashoffset="' + f(-t * 30) + '" opacity="' + f(ease((u - 0.6) / 0.4)) + '"');
  return s + qMark(320, 184, (u - 0.5) / 0.35, t, 0.72);
});
// 2: الست عضلات
shot(2, camPush(320, 522, 1.0, 1.06), function (u, d, t) {
  var a = cue(2, "ست") - 0.55, n = clamp((u - a) / 1.2) * 6, s = paper() + orbit(350, 500, 0.98, t, { n: n, rot: n >= 6 ? 14 * Math.sin((u - a) * 3) : 0, ten: 0.4 });
  MUSPOS.forEach(function (p, i) { s += pbub(350 + p[0] * 0.98, 500 + p[1] * 0.98, (n - i - 0.4) / 1.5, circle(0, 0, 21, "#f8f2e4", false, 2.8) + T(ar(i + 1), 0, 10, 28, INK, 900)); });
  return s + tag("٦ عضلات", 320, 850, nk(u, 2, "عضلات"), ORANGE, 48) + T("قطاع في العين من الجنب", 320, 180, 30, INK, 800);
});
// 3: العين بتنط
shot(3, camPush(320, 522, 1.0, 1.04), function (u, d, t) {
  var a = cue(3, "عينك") - 0.1, PT = [[110, 255], [530, 255], [320, 900], [540, 850], [100, 860]], n = Math.floor(Math.max(0, u - a) * 3), k = ease((Math.max(0, u - a) * 3 - n) / 0.3), A = PT[(n * 2) % 5], B = PT[((n + 1) * 2) % 5], X = lerp(A[0], B[0], k), Y = lerp(A[1], B[1], k), s = paper();
  if (u < a) { X = 320; Y = 470; }
  s += faceE(320, 520, 0.92, t, { gx: (X - 320) / 210, gy: (Y - 520) / 360, lid: 0.05, mouth: "flat" });
  s += phone(110, 255, 1.15, t, 1, -8) + G(530, 255, 1, circle(0, 0, 58, "#f8f2e4", false, 3) + line(0, 0, 0, -36, INK, 6) + line(0, 0, 30 * Math.cos(t), 30 * Math.sin(t), ORANGE, 4));
  s += G(320, 916, 1.1, shape("M-84 18 C-84 -8 -60 -12 -46 -14 C-30 -42 30 -44 46 -14 C74 -12 86 -4 84 18 Z", ORANGE, true, 3) + R(-26, -30, 24, 16, "#cfe3ea", 2, 3) + R(4, -30, 24, 16, "#cfe3ea", 2, 3) + circle(-46, 20, 15, "#2a2622", false, 2) + circle(46, 20, 15, "#2a2622", false, 2));
  s += G(540, 856, 0.62, shape("M-50 -30 H40 V40 C40 60 -50 60 -50 40 Z", "#f8f2e4", true, 4) + P_("M40 -14 C76 -14 76 34 40 30", INK, 9) + E(-5, -30, 45, 10, "#5b371d", 3)) + G(100, 856, 0.9, R(-46, -36, 92, 72, "#6b7d3c", 3, 4) + R(-38, -28, 76, 56, "#f8f2e4", 1.8, 2) + P_("M-26 -12 H26 M-26 2 H26 M-26 16 H10", GREY, 4));
  if (u > a) s += circle(X, Y, 84, "none", false, 0).replace('stroke-width="2"', 'stroke-width="7"').replace(INK, ORANGE);
  return s + tag("٣ مرات / ثانية", 320, 130, nk(u, 3, "تلات"), ORANGE, 42);
});
// 4: شغالة طول اليوم
shot(4, camPush(320, 522, 1.0, 1.05), function (u, d, t) {
  var g = saccade(t, 3), p = clamp(u / (cue(4, "غير") + 0.1)), s = paper() + effort(320, 200, p, p >= 1 ? "تعبت!" : "", ORANGE) + orbit(350, 520, 0.98, t, { rot: g[1] * 22, ten: 0.35 + 0.5 * p + 0.15 * Math.sin(t * 9) });
  s += p < 0.8 ? sunS(540 - 440 * p, 860 - 60 * Math.sin(p * 3.14), 32, t) : circle(540 - 440 * p, 860, 30, "#f6e7a8", false, 2.6) + circle(553 - 440 * p, 851, 26, PAPER, false, 0);
  s += line(80, 910, 560, 910, INK, 3) + T("الصبح", 535, 955, 30, INK, 800) + T("بالليل", 110, 955, 30, INK, 800);
  return s + tag("من غير راحة", 320, 800, nk(u, 4, "راحة."), ORANGE, 44);
});
// 5: قفلة العين، والصور بتقف
function headB(t, o) {
  var X = 306, Y = 470, S = 1.06, s = paper() + headPro(X, Y, S, t, {}), q = function (p) { return [X + p[0] * S, Y + p[1] * S]; }, PV = [[206, -2], [120, 26], [10, 40], [-90, 24], [-164, -4]].map(q);
  if (o.lid > 0) s += G(X, Y, S, '<path d="M192 -8 q18 -16 36 2 l0 ' + f(4 + 10 * o.lid) + ' q-16 8 -36 0 Z" fill="#eab592"/>' + P_("M193 " + f(lerp(-8, 5, o.lid)) + " q16 9 34 0", INK, 3.6) + (o.lid > 0.9 ? P_("M206 10 l-1 7 M216 10 l3 7", INK, 2.4) : ""));
  s += P_(smooth(PV), INK, 12, ' opacity=".8"') + P_(smooth(PV), "#f2d27a", 8);
  if (o.sig > 0) for (var i = 0; i < 7; i++) { var z = along(PV, (t * 0.9 + i / 7) % 1); s += op(o.sig, '<circle cx="' + f(z[0]) + '" cy="' + f(z[1]) + '" r="24" fill="url(#glowO)"/>' + circle(z[0], z[1], 8, "#ffd36a", false, 2)); }
  s += '<circle cx="' + f(PV[4][0]) + '" cy="' + f(PV[4][1]) + '" r="' + f(66 + 5 * Math.sin(t * 5)) + '" fill="url(#glowO)" opacity="' + f(o.sig * 0.9) + '"/>';
  return s;
}
shot(5, camPush(320, 522, 1.0, 1.05), function (u, d, t) {
  var a = cue(5, "بتقفل"), b = cue(5, "المخ"), l = ease((u - a) / 0.45), sg = 1 - ease((u - b) / 0.8), s = headB(t, { lid: l, sig: sg });
  s += pbub(530, 190, 1, op(0.3 + 0.7 * sg, card(-66, -54, 132, 108, "#bfe0f2") + sunS(26, -18, 14, t) + shape("M-62 50 L-20 -6 L10 28 L30 8 L62 50 Z", OLIVE, true, 2.4)));
  if (sg > 0.05) s += op(sg, arrow(536, 262, 536, 420, ORANGE, 8));
  return s + xM(530, 190, 1.1, nk(u, 5, "بيبطل") > 0 ? 1 : (u - b - 0.35) / 0.3) + tag("مفيش صور داخلة", 320, 930, (u - b - 0.6) / 0.35, BLUE, 42);
});
// 6: موجات ألفا
shot(6, camPush(320, 522, 1.0, 1.05), function (u, d, t) {
  var k = ease((u - 0.2) / 0.9), s = headB(t, { lid: 1, sig: 0 });
  var b = [306 - 164 * 1.06, 466]; for (var i = 0; i < 3; i++) { var p = (t * 0.45 + i / 3) % 1; s += op(k * (1 - p), circle(b[0], b[1], 20 + p * 90, "none", false, 5).replace(INK, BLUE)); }
  s += card(50, 800, 540, 150) + trace(66, 875, 508, function (q) { var z = q * 508; return lerp((hash(Math.floor((z + t * 90) / 9)) - 0.5) * 60, 40 * Math.sin((z + t * 90) / 11.5) * (0.75 + 0.25 * Math.sin((z + t * 90) / 80)), k); }, k > 0.5 ? BLUE : ORANGE, 5);
  return s + tag("موجات ألفا", 320, 130, nk(u, 6, "موجات") > 0 && u > cue(6, "اسمها") ? (u - cue(6, "اسمها") - 0.2) / 0.35 : 0, BLUE, 46);
});
// 7: العين بتتمايل لوحدها
shot(7, camPush(320, 522, 1.0, 1.04), function (u, d, t) {
  var l = ease((u - 0.4) / 0.9), a = cue(7, "عينك"), b = cue(7, "يمين") - 0.25, c = cue(7, "وشمال.") - 0.1, W = function (z) { return z < a ? 0 : Math.sin((z - a) * 2) * ease((z - a) / 0.6); }, gx = u < b ? W(u) : u < c ? lerp(W(b), 1, ease((u - b) / 0.35)) : lerp(1, -1, ease((u - c) / 0.6));
  var s = pillowFace(t, { lid: l, gx: gx, gy: 0 }, 0.98, 440) + zzz(500, 170, t, l, "#cfe0ff");
  s += card(50, 800, 540, 170) + T("حركة العين", 570, 838, 26, INK, 900, "start") + trace(66, 900, 508, function (q) { var z = u - (1 - q) * 3.4, k = ease((z - a + 0.3) / 0.8), sl = z < b ? W(z) : z < c ? lerp(W(b), 1, ease((z - b) / 0.35)) : lerp(1, -1, ease((z - c) / 0.6)); return lerp(16 * Math.sin((z + 9) * 21) + 9 * Math.sin((z + 9) * 33), -44 * sl, k); }, u > a ? TEAL : ORANGE, 5.5);
  return s + tag("يمين", 525, 300, (u - b) / 0.3, BLUE, 40) + tag("شمال", 115, 300, (u - c) / 0.3, BLUE, 40);
});
// 8: معمل النوم
shot(8, camPush(320, 522, 1.0, 1.05), function (u, d, t) {
  var s = floorBg(t, "#cfd8d6"), z = function (q) { return (q * 420 + t * 70) / 70; };
  s += R(76, 130, 488, 330, "#3a4046", 3.4, 16) + R(96, 150, 448, 290, "#14201f", 2.4, 8);
  for (var i = 1; i < 8; i++) s += line(96 + i * 56, 152, 96 + i * 56, 438, "#28403d", 1.6);
  s += trace(110, 228, 420, function (q) { return 20 * Math.sin(z(q) * 1.5); }, "#ffb36a", 5) + trace(110, 318, 420, function (q) { return -20 * Math.sin(z(q) * 1.5); }, "#ffb36a", 5) + trace(110, 402, 420, function (q) { return 9 * Math.sin(z(q) * 9) + 7 * Math.sin(z(q) * 4.3); }, "#7ee0c0", 3.6);
  s += '<g style="fill:#fff">' + T("العين اليمين", 460, 192, 22, "#ffd9b0", 700) + T("العين الشمال", 460, 284, 22, "#ffd9b0", 700) + T("المخ", 510, 376, 22, "#bff0e0", 700) + '</g>';
  s += ring(270, 273, 92, t, nk(u, 8, "العلامات", 0.8));
  s += person(120, 706, 2.05, lerpPose(POSE.STAND, { tr: -90, th1: 92, sh1: 90, th2: 86, sh2: 90, ua1: -44, fa1: -62, ua2: 90, fa2: 96, hd: -14 }, ease((u - 0.3) / 0.5)), { who: "fikri", coat: 1 });
  s += G(430, 800, 1, R(-150, 0, 300, 26, "#efe6d0", 2.6, 8) + R(-150, 26, 300, 22, "#8c9aa0", 2.6, 4) + P_("M-130 48 V96 M130 48 V96", INK, 8) + E(108, -6, 44, 16, "#f8f2e4", 2.4) + G(108, -34, 1.9, headR({ who: ZZ, eyes: 0 }, -90).replace(/^/, "")) + shape("M76 -6 C40 -52 -80 -40 -146 -36 L-154 28 L82 28 Z", TEAL, true, 2.8));
  s += P_("M530 746 C580 690 590 560 560 460 M522 742 C560 690 566 560 540 460", ORANGE, 3);
  return s + pbub(370, 612, (u - 1.2) / 0.35, toggle(0, 0, 0.86, ease((u - cue(8, "داخل")) / 0.4), "صاحي", "نايم"));
});
// 9: التجربة بتقلد الحركة
shot(9, camPush(320, 522, 1.0, 1.04), function (u, d, t) {
  var g = slowX(t * 1.3), s = paper();
  [[300, "العين وإنت بتنعس", BLUE, 0], [775, "العين في التجربة", ORANGE, 0.35]].forEach(function (c) {
    var k = pop((u - c[3]) / 0.35); if (k <= 0) return;
    s += G(320, c[0], k, card(-270, -150, 540, 300, c[2] === BLUE ? "#d5dfe8" : "#f8e6d4") + clipD("M-266 -146 H266 V146 H-266 Z", faceE(0, 20, 1.18, t, { lid: 1, gx: g, gy: 0, ghost: c[2] })) + R(-270, -150, 540, 300, "none", 3, 14)) + tag(c[1], 320, c[0] - 160, k, c[2], 32);
  });
  return s + pbub(320, 520, nk(u, 9, "نفس"), circle(0, 0, 40, OLIVE, false, 3) + T("=", 0, 20, 58, "#fff", 900));
});
// 10: نام على ضهرك واقفل عينيك
shot(10, camPush(316, 522, 1.0, 1.03), function (u, d, t) {
  var b = cue(10, "واقفل"), l = ease((u - b) / 0.6), s = frontBed(t, { face: { ghost: 0, lid: l, gx: 0, gy: 0, mouth: u < b ? "flat" : "smile" } });
  return s + stepN("١");
});
// رقم الخطوة
function stepN(n) { return circle(570, 120, 38, ORANGE, false, 3) + T(n, 570, 134, 42, "#fff", 900); }
function faceStep(t, gx, gy) { return pillowFace(t, { lid: 1, gx: gx, gy: gy }, 1.02, 540); }
// مسار اليراعة حوالين الوش
function flyPos(gx, gy) { return [320 + 250 * gx, 540 + (gy < 0 ? 330 : 240) * gy]; }
// 11: لفوق
shot(11, camPush(320, 522, 1.0, 1.03), function (u, d, t) {
  var k = ease((u - 0.2) / 1.1), b = cue(11, "من"), s = faceStep(t, 0.05 * Math.sin(t * 2), lerp(0, -1, k)), p = flyPos(0, -k);
  s += P_("M320 540 V" + f(p[1]), INK, 10, ' opacity=".5"') + P_("M320 540 V" + f(p[1]), "#ffe27a", 6) + fly(p[0], p[1], 1.05, t) + stepN("٢");
  return s + tag("لفوق", 470, 215, nk(u, 11, "لفوق،"), BLUE, 46) + tag("من غير شد", 320, 940, (u - b) / 0.35, OLIVE, 46);
});
// 12: يمين وشمال
shot(12, camPush(320, 522, 1.0, 1.03), function (u, d, t) {
  var a = cue(12, "ناحية") - 0.3, c = cue(12, "وبعدها") + 0.2, k = ease((u - a) / 1.0), m = ease((u - c) / 1.3), gx = lerp(k, -1, m), gy = lerp(-1, 0, k), s = faceStep(t, gx, gy), p = flyPos(gx, gy);
  s += P_("M" + f(m > 0 ? 570 : 320) + " 540 H" + f(p[0]), INK, 10, ' opacity="' + f(0.5 * clamp(k * 4 - 3)) + '"') + P_("M" + f(m > 0 ? 570 : 320) + " 540 H" + f(p[0]), "#ffe27a", 6, ' opacity="' + f(clamp(k * 4 - 3)) + '"') + fly(p[0], p[1], 1.05, t) + stepN("٣");
  return s + (m < 0.3 ? tag("يمين", 500, 680, nk(u, 12, "اليمين،"), BLUE, 46) : "") + tag("شمال", 130, 680, nk(u, 12, "الشمال."), BLUE, 46);
});
// 13: تكرار وتنفس وارتخاء
shot(13, camPush(320, 522, 1.0, 1.04), function (u, d, t) {
  var b = cue(13, "لحد") - 0.1, br = Math.sin(u * 2.2), s;
  if (u < b) {
    var A = 1.5 * Math.sin(u * 1.9), gx = Math.sin(A), gy = -Math.cos(A); s = frontBed(t, { face: { lid: 1, gx: gx, gy: gy, mouth: "smile" }, br: 14 });
    s += P_("M130 560 C130 330 450 330 450 560", INK, 9, ' opacity=".4"') + P_("M130 560 C130 330 450 330 450 560", "#ffe27a", 5, ' stroke-dasharray="4 14"') + fly(290 + 160 * gx, 560 + 175 * gy, 0.7, t);
    for (var i = 0; i < 2; i++) { var p = (t * 0.4 + i / 2) % 1; s += op(Math.sin(p * 3.14) * 0.9, P_("M" + (270 + i * 40) + " " + f(640 + p * 60) + " q-12 14 0 28 q12 14 0 28", "#fff", 7)); }
    return s + tag("نَفَس بطيء", 290, 900, nk(u, 13, "بتتنفس"), BLUE, 40) + stepN("٤");
  }
  var r = ease((u - b) / 1.1); s = paper() + effort(320, 180, lerp(0.95, 0.12, r), "", mix(ORANGE, OLIVE, r)) + orbit(350, 500, 0.98, t, { rot: 6 * Math.sin(t * 1.5), ten: 1 - r, lid: 1 }) + sparkle(330, 500, t, ease((u - b - 0.9) / 0.4), 7, 260);
  return s + tag("ارتخت", 320, 850, nk(u, 13, "ارتخت."), OLIVE, 54);
});
// 14: وجع أو دوخة
shot(14, camPush(320, 522, 1.0, 1.05), function (u, d, t) {
  var b = cue(14, "وقف") - 0.1, dz = cue(14, "أو"), s = paper() + faceE(320 + Math.sin(t * 5) * 5, FYC + 40, 1.14, t, { lid: u > b ? 0.05 : 0.45 + 0.12 * Math.sin(t * 11), gx: 0.2 * Math.sin(t * 9), gy: 0, brow: 1 - ease((u - b) / 0.4), mouth: u > b ? "flat" : "o" });
  if (u < b) { [[222, 1], [418, -1]].forEach(function (q) { s += '<circle cx="' + q[0] + '" cy="510" r="' + f(92 + 12 * Math.sin(t * 9)) + '" fill="url(#glowO)" opacity="' + f(nk(u, 14, "بوجع")) + '"/>'; });
    s += op(nk(u, 14, "بوجع"), bolt2(96, 400, 1.4, t) + bolt2(552, 400, 1.4, t + 1)); if (u > dz) for (var i = 0; i < 5; i++) { var a = t * 3 + i * 1.257; s += star(320 + Math.cos(a) * 210, 190 + Math.sin(a) * 44, 22, "#f2c14e", t * 60); } }
  return s + pbub(320, 850, (u - b) / 0.35, G(0, 0, 1 + 0.03 * Math.sin(t * 8), shape("M-46 -112 H46 L112 -46 V46 L46 112 H-46 L-112 46 V-46 Z", "#c8382c", false, 4) + P_("M-40 -96 H40 L96 -40 V40 L40 96 H-40 L-96 40 V-40 Z", "#fff", 5) + T("وقف", 0, 22, 66, "#fff", 900)));
});
function bolt2(x, y, s, t) { return G(x, y, s * (1 + 0.1 * Math.sin(t * 10)), shape("M6 -40 L-18 6 L0 6 L-8 40 L20 -8 L2 -8 Z", "#ffd84a", false, 2.6)); }
// 15: مش زرار، ومفيش دليل قاطع
shot(15, camPush(320, 522, 1.0, 1.05), function (u, d, t) {
  var b = cue(15, "ومفيش") - 0.1, s = paper();
  if (u < b) { var pr = Math.max(0, Math.sin((u - 0.2) * 7)) * 22;
    s += E(320, 610, 220, 76, "#8a8f94", 3.4) + '<path d="M100 610 V680 A220 76 0 0 0 540 680 V610" fill="#6f757b" stroke="' + INK + '" stroke-width="3.4"/>' + E(320, 610, 220, 76, "#a9adb3", 3.4) + '<path d="M170 ' + f(540 + pr) + ' V605 A150 52 0 0 0 470 605 V' + f(540 + pr) + ' Z" fill="#9c3a2c" stroke="' + INK + '" stroke-width="3.4"/>' + E(320, 540 + pr, 150, 52, "#d8543c", 3.4) + T("نوم", 290, 558 + pr, 56, "#fff", 900);
    s += '<g transform="translate(418 ' + f(535 + pr) + ') rotate(14) scale(1.7 -1.7)">' + hand(0, 0, 1, 0) + "</g>"; return s + xM(170, 400, 1.7, nk(u, 15, "زرار")) + tag("مش زرار", 320, 850, nk(u, 15, "بينيمك،"), ORANGE, 48); }
  s += G(300, 480, 1, R(-172, -262, 360, 520, INK, 0, 10) + R(-180, -270, 360, 520, "#fbf7ec", 3.4, 10) + T("دراسة", 0, -200, 44, INK, 900) + line(-140, -170, 140, -170, GREY, 3));
  for (var i = 0; i < 6; i++) s += line(160, 360 + i * 36, 440 - (i % 3) * 40, 360 + i * 36, "#c9c0aa", 9);
  s += op((u - b - 0.5) / 0.3, G(300, 640, 1, R(-130, -46, 260, 92, "none", 0, 10, ' stroke-dasharray="12 9" style="stroke:' + ORANGE + ';stroke-width:5"') + T("دليل قاطع؟", 0, 16, 40, ORANGE, 900)));
  var mx = 330 + 100 * Math.sin((u - b) * 2.2), my = 470 + 70 * Math.sin((u - b) * 3.1);
  s += line(mx + 56, my + 56, mx + 130, my + 130, INK, 26) + line(mx + 56, my + 56, mx + 130, my + 130, "#a07a54", 19) + '<circle cx="' + f(mx) + '" cy="' + f(my) + '" r="76" fill="#cfe3ea" opacity=".55"/>' + circle(mx, my, 76, "none", false, 12) + P_("M" + f(mx - 46) + " " + f(my - 20) + " q14 -30 44 -30", "#fff", 7);
  return s + tag("لسه مش مثبتة", 320, 880, nk(u, 15, "قاطع"), ORANGE, 44);
});
// 16: التركيز بيشغلك عن التفكير
shot(16, camPush(300, 522, 1.0, 1.08), function (u, d, t) {
  var b = cue(16, "يشغل"), k = 1 - ease((u - b - 0.2) / 1.5), gx = Math.sin(t * 1.9), s = frontBed(t, { face: { lid: 1, gx: gx, gy: 0, mouth: k < 0.3 ? "smile" : "flat", brow: k * 0.8 }, tangle: k });
  var IC = [R(-40, -24, 80, 48, "#7ea04a", 2.6, 5) + circle(0, 0, 15, "#dfe8c4", false, 2.4), R(-34, -20, 68, 46, "#8c6a4a", 2.6, 6) + P_("M-14 -20 v-14 h28 v14", INK, 5) + line(-34, 0, 34, 0, INK, 3), circle(0, 0, 32, "#fff", false, 3) + line(0, 0, 0, -22, INK, 5) + line(0, 0, 18, 6, ORANGE, 4)];
  [[120, 330], [290, 210], [480, 310]].forEach(function (c, i) { var kk = clamp(k * 1.5 - i * 0.15); if (kk > 0.02) s += op(kk * 2, G(c[0] + Math.sin(t * 2 + i * 2) * 8, c[1], 0.3 + 0.62 * kk, cloud(0, 0, 0.95, IC[i], 1))); });
  s += P_("M120 445 H460", "#ffe27a", 5, ' stroke-dasharray="3 14" opacity="' + f(1 - k) + '"') + fly(290 + 170 * gx, 445, 0.72, t) + tag("تركيزك هنا", 290, 900, nk(u, 16, "تركيزك"), BLUE, 40);
  return s + zzz(410, 420, t, k < 0.25 ? 1 - k * 4 : 0, "#cfe0ff");
});
// 17: ابعد الموبايل
shot(17, camPush(310, 522, 1.0, 1.05), function (u, d, t) {
  var b = cue(17, "ابعد") - 0.3, k = ease((u - b) / 0.65), on = 1 - ease((u - b - 0.7) / 0.2), bk = ease((u - b - 0.7) / 0.25), px = lerp(415, 588, k), py = lerp(640, 545, k) - 60 * Math.sin(k * 3.14), l = ease((u - b - 0.6) / 0.4);
  var s = frontBed(t, { face: { ghost: 0, lid: l, gx: 0.8 * (1 - l), gy: 0.5 * (1 - l), mouth: l > 0.5 ? "smile" : "flat" }, arm: bk < 1 ? [lerp(px, 440, bk), lerp(py, 860, bk), 1 - bk] : null, ph: [px, py, lerp(-12, 90, k)], on: on });
  s += dimN(0.22 * (1 - on));
  return s + (u < b ? tag("أهم خطوة", 290, 900, (u - 0.2) / 0.35, BLUE, 46) : tag("ابعد الموبايل", 290, 900, (u - b) / 0.35, ORANGE, 46) + zzz(400, 430, t, l, "#cfe0ff"));
});
// 18: شاشة قصاد كتاب
function reader(t, scr) {
  var P = lerpPose(POSE.HOLD, POSE.HOLD, 0), w = BP(P, "W1"), s = nroom(t, { win: 0, wall: scr ? "#36435c" : "#5c5148" }), px = w[0] + 8, py = w[1] - 26;
  if (!scr) s += R(606, BY - 60, 14, 58, "#c9b27a", 2.4) + '<circle cx="613" cy="' + (BY - 90) + '" r="150" fill="url(#glowW)" opacity=".7"/>' + shape("M570 " + (BY - 60) + " L588 " + (BY - 128) + " H638 L656 " + (BY - 60) + " Z", "#f2d27a", true, 2.8);
  s += inbed(t, P, { eyes: 1 });
  if (scr) s += '<circle cx="' + f(px) + '" cy="' + f(py + 20) + '" r="' + f(130 + 6 * Math.sin(t * 6)) + '" fill="url(#glowW)" opacity=".85"/>' + G(px, py, 1, R(-62, -14, 124, 20, "#23262b", 2.6, 6) + R(-52, 4, 104, 6, "#bfe9ff", 0, 2), -6);
  else s += G(px, py, 1, shape("M0 8 L-66 -20 L-66 -6 L0 24 L66 -6 L66 -20 Z", "#a5483a", false, 2.8) + shape("M0 12 L-58 -14 L-54 8 L0 28 L54 8 L58 -14 Z", "#fbf7ec", false, 2.4) + P_("M0 12 V28 M-46 2 L-8 18 M46 2 L8 18", GREY, 2.4));
  return s;
}
shot(18, camPush(320, 522, 1.0, 1.02), function (u, d, t) {
  var b = cue(18, "وناس"), k = ease((u - b + 0.25) / 0.5), s = paper();
  s += clipD("M-60 -60 H700 V514 H-60 Z", G(-20, -180, 1.03, reader(t, true)));
  s += G(lerp(760, 0, k), 0, 1, clipD("M-60 530 H700 V1110 H-60 Z", G(-20, 285, 1.03, reader(t + 1, false)))) + R(-60, 512, 760, 18, "#f8f2e4", 3);
  return s + tag("شاشة منورة", 150, 130, nk(u, 18, "شاشة"), ORANGE, 38) + tag("كتاب ورق", 140, 640, nk(u, 18, "كتاب"), OLIVE, 38);
});
// 19: عشر دقايق، والميلاتونين
shot(19, camPush(320, 522, 1.0, 1.04), function (u, d, t) {
  var b = cue(19, "وهرمون") - 0.1, s = paper();
  if (u < b) {
    var p = ease((u - 0.2) / 1.9), W = 330;
    [[300, true, 1], [640, false, 0.7]].forEach(function (c) {
      var w = W * c[2] * clamp(p / c[2] * (c[1] ? 1 : 0.95)), zz = p >= c[2] * 0.99;
      s += card(40, c[0] - 100, 560, 260) + (c[1] ? G(530, c[0] - 30, 1, R(-34, -46, 68, 92, "#23262b", 2.6, 8) + R(-27, -38, 54, 76, "#bfe9ff", 1.6, 3)) : G(530, c[0] - 30, 1.1, shape("M0 -30 L-44 -40 V26 L0 38 L44 26 V-40 Z", "#a5483a", false, 2.8) + shape("M0 -26 L-38 -36 V20 L0 32 L38 20 V-36 Z", "#fbf7ec", false, 2.2) + line(0, -26, 0, 32, INK, 2.4)));
      s += T(c[1] ? "شاشة" : "كتاب", 530, c[0] + 62, 32, c[1] ? ORANGE : OLIVE, 900) + R(80, c[0] - 24, W + 40, 44, "#e3d6bb", 2.8, 22) + '<rect x="' + f(80 + W + 37 - w) + '" y="' + (c[0] - 21) + '" width="' + f(w) + '" height="38" rx="19" fill="' + (c[1] ? ORANGE : OLIVE) + '"/>';
      s += T("وقت النعاس", 265, c[0] + 74, 28, INK, 700) + (zz ? zzz(80 + W + 20 - w, c[0] - 40, t, 1, BLUE) : "");
    });
    return s + numBox("١٠ دقايق زيادة", 320, 890, nk(u, 19, "عشر"), 38);
  }
  var k = ease((u - b - 0.1) / 0.9); s += T("هرمون النوم", 320, 190, 48, BLUE, 900) + T("الميلاتونين", 320, 244, 32, INK, 700);
  [[460, 0.4, "شاشة", ORANGE], [180, 0.85, "كتاب", OLIVE]].forEach(function (c) {
    var lv = lerp(0.85, c[1], k), h = 380 * lv, J = "M" + (c[0] - 84) + " 350 V740 Q" + (c[0] - 84) + " 780 " + (c[0] - 44) + " 780 H" + (c[0] + 44) + " Q" + (c[0] + 84) + " 780 " + (c[0] + 84) + " 740 V350 Z";
    s += '<path d="' + J + '" fill="#f8f2e4"/>' + clipD(J, '<path d="M' + (c[0] - 90) + ' ' + f(780 - h) + ' q45 ' + f(-14 * Math.sin(t * 4)) + ' 90 0 t90 0 V800 H' + (c[0] - 90) + ' Z" fill="#8fb0d8"/>' + dots(t, c[0] - 80, 790 - h, 160, h, 14, "#fff", 14)) + '<path d="' + J + '" fill="none" stroke="' + INK + '" stroke-width="4"/>' + R(c[0] - 94, 326, 188, 30, "#c9b27a", 3, 8) + T(c[2], c[0], 850, 42, c[3], 900);
  });
  return s + arrow(585, 440, 585, 680, ORANGE, 15, k);
});
// 20: المعمل سنة ١٩٥١
function lab51(t, fast, o) {
  o = o || {}; var s = paper() + R(-600, -600, 1840, 1500, SEP, 0); for (var i = 0; i < 12; i++) for (var j = 0; j < 4; j++) s += R(-120 + i * 80, 600 + j * 75, 80, 75, (i + j) % 2 ? "#cdb588" : "#d5bf95", 1);
  s += R(-600, 900, 1840, 700, "#9a8260", 0) + '<rect x="-600" y="900" width="1840" height="700" fill="url(#hatch)"/>' + line(-600, 900, 1240, 900, INK, 3);
  s += P_("M320 -100 V170", INK, 5) + shape("M240 230 C250 180 290 168 320 168 C350 168 390 180 400 230 Z", "#5f7a5a", true, 3) + E(320, 230, 34, 12, "#fff3c8", 2.4) + '<circle cx="320" cy="270" r="190" fill="url(#glowW)" opacity=".55"/>';
  s += polyg(470, 580, 0.95, t, fast);
  s += o.behind || "";
  s += boyBed(240, 726, 0.92, t, { dart: fast });
  // الأسلاك من حوالين العين للجهاز
  var ex = 240 + 0.92 * (122 - 8), ey = 726 + 0.92 * (-10 - 38), k = o.wire == null ? 1 : o.wire;
  [[-22, 8], [20, -4]].forEach(function (q, i) { var W = [[ex + q[0], ey + q[1]], [ex + q[0] + 10, ey - 70 - i * 26], [380, 590 - i * 30], [358, 586 - i * 16]], N = [], m = 20; for (var z = 0; z <= m * k; z++) N.push(along(W, z / m)); if (N.length > 1) s += P_(smooth(N), INK, 6) + P_(smooth(N), i ? BLUE : ORANGE, 3.4); s += op(k * 4, circle(ex + q[0], ey + q[1], 7, "#cfd2d6", false, 2)); });
  return s;
}
shot(20, camMove([320, 522, 1.0], [310, 580, 1.1]), function (u, d, t) {
  var a = cue(20, "باحث") - 0.2, b = cue(20, "أسلاك") - 0.2, c = cue(20, "ابنه"), s = lab51(t, false, { wire: ease((u - b) / 1.1) });
  s += op(ease((u - a) / 0.4), person(lerp(-60, 92, ease((u - a) / 0.8)), 700, 2.05, lerpPose(POSE.STAND, { tr: -78, th1: 92, sh1: 90, th2: 86, sh2: 90, ua1: 40, fa1: 14, ua2: 60, fa2: 20, hd: 18 }, ease((u - b + 0.3) / 0.5)), { who: "doc51", coat: 1 }));
  s += numBox("١٩٥١", 150, 250, nk(u, 20, "ألف"), 46) + tag("ابنه", 330, 915, (u - c) / 0.3, BLUE, 36);
  return s + zzz(300, 560, t, ease((u - cue(20, "نايم.")) / 0.3), BLUE);
});
// 21: العين بتتحرك بسرعة والجهاز "بايظ"
shot(21, camPush(320, 522, 1.0, 1.05), function (u, d, t) {
  var b = cue(21, "لدرجة") - 0.2, g = saccade(t, 7), s;
  if (u < b) { s = paper() + '<rect x="-600" y="-600" width="1840" height="2200" fill="' + SEP + '" opacity=".6"/>' + G(320, 330, 1, card(-270, -190, 540, 380, "#e9d9b4") + clipD("M-266 -186 H266 V186 H-266 Z", boyF(0, 20, 1.2, t, g)) + R(-270, -190, 540, 380, "none", 3, 14));
    s += card(50, 620, 540, 250, "#fbf6e6"); for (var i = 0; i < 12; i++) { var gx = 60 + ((i * 45 - t * 90) % 520 + 520) % 520; s += line(gx, 626, gx, 864, "#e3d6b4", 2); }
    s += trace(66, 745, 470, function (q) { var z = (q * 470 + t * 160) / 34, n = Math.floor(z), k = ease((z - n) / 0.35); return 80 * lerp(hash(n) * 2 - 1, hash(n + 1) * 2 - 1, k); }, ORANGE, 5);
    return s + tag("بسرعة!", 320, 940, nk(u, 21, "بسرعة،"), ORANGE, 46); }
  var hit = Math.max(0, Math.sin(u * 11)), sh = hit * 5; s = lab51(t, true, { behind: person(268, 700, 2.05, { tr: -84, th1: 98, sh1: 90, th2: 80, sh2: 90, ua1: lerp(-46, 10, hit), fa1: lerp(-70, 20, hit), ua2: 40, fa2: -60, hd: 6 }, { who: "doc51", coat: 1, mouth: 1 }) });
  s += hit > 0.8 ? star(392, 560, 26, "#f2c14e", t * 90) : "";
  return s + bubble("الجهاز بايظ!", 250, 330, nk(u, 21, "الجهاز"), 44, 70) + qMark(530, 330, (u - b - 0.2) / 0.35, t, 0.75);
});
// وش الولد من قدام
function boyF(x, y, s, t, g) {
  var h = R(-260, -230, 520, 460, "#f8f2e4", 0) + '<path d="M-250 -120 q40 60 10 140 M250 -100 q-40 60 -14 150" stroke="#cdbf9f" stroke-width="4" fill="none"/>';
  h += shape("M-166 -50 C-176 70 -110 176 0 178 C110 176 176 70 166 -50 C150 -170 -150 -170 -166 -50 Z", SKINB, false, 3) + shape("M-172 -20 C-194 -140 -110 -200 0 -196 C120 -200 194 -130 172 -20 C160 -60 140 -84 116 -92 C80 -70 40 -100 10 -84 C-30 -66 -70 -98 -110 -84 C-140 -72 -160 -50 -172 -20 Z", "#7a4e2c", true, 3);
  h += P_("M-112 -52 q36 -18 66 -4 M112 -52 q-36 -18 -66 -4", "#5b371d", 8) + eyeF(-78, 0, g[0], g[1] * 0.6, 1, { ghost: ORANGE }) + eyeF(78, 0, g[0], g[1] * 0.6, 1, { ghost: ORANGE }) + P_("M-8 44 q-12 22 8 24 q12 0 12 -8", INK, 3) + P_("M-24 102 q24 14 48 0", "#9a4a3e", 5);
  [[-152, 4], [152, 4], [0, -34]].forEach(function (q, i) { h += P_("M" + q[0] + " " + q[1] + " C" + (q[0] * 1.3) + " " + (q[1] - 90) + " " + (q[0] * 1.5 + 30) + " -160 " + (q[0] * 1.6 + 40) + " -260", INK, 8) + P_("M" + q[0] + " " + q[1] + " C" + (q[0] * 1.3) + " " + (q[1] - 90) + " " + (q[0] * 1.5 + 30) + " -160 " + (q[0] * 1.6 + 40) + " -260", [ORANGE, BLUE, OLIVE][i], 4.6) + circle(q[0], q[1], 15, "#cfd2d6", false, 2.8); });
  return G(x, y, s, h);
}
// 22: مرحلة الأحلام
shot(22, camMove([320, 540, 1.0], [320, 500, 1.05]), function (u, d, t) {
  var b = cue(22, "المرحلة") - 0.1, c = cue(22, "أوضح") - 0.2, s;
  if (u < b) {   // خريطة النوم
    s = paper() + T("ليلة نوم", 320, 180, 44, INK, 900) + card(40, 250, 560, 480); var k = clamp(u / (b - 0.5)) , H = [[70, 330], [100, 330], [100, 450], [130, 450], [130, 640], [220, 640], [220, 390], [250, 390], [250, 560], [330, 560], [330, 390], [385, 390], [385, 500], [440, 500], [440, 390], [530, 390], [530, 330], [570, 330]], N = [H[0]];
    for (var i = 1; i < H.length; i++) { var x = 70 + 500 * k; if (H[i][0] <= x) N.push(H[i]); else { N.push([x, H[i - 1][1]]); break; } }
    s += P_(poly(N), BLUE, 7); [[220, 250], [330, 385], [440, 530]].forEach(function (q) { if (70 + 500 * k > q[0]) { var e = Math.min(q[1], 70 + 500 * k); s += line(q[0], 390, e, 390, INK, 24) + line(q[0], 390, e, 390, ORANGE, 18); } });
    s += T("صاحي", 545, 310, 26, GREY, 800) + T("نوم عميق", 175, 690, 26, GREY, 800) + eyeF(320, 910, saccade(t, 6)[0], 0, 1, { ghost: ORANGE }).replace("scale(1.0)", "scale(1.7)");
    return s + tag("مرحلة كاملة!", 320, 800, nk(u, 22, "كاملة…"), ORANGE, 40);
  }
  var k2 = ease((u - b) / 0.8), CL = "M-250 40 C-300 -40 -260 -150 -160 -150 C-130 -230 20 -240 60 -180 C130 -230 250 -180 240 -90 C310 -40 290 80 200 90 C160 160 40 160 0 120 C-60 170 -200 150 -250 40 Z";
  s = paper() + R(-600, -600, 1840, 1500, "#2a3350", 0) + R(-600, 900, 1840, 800, "#4b4350", 0) + line(-600, 900, 1240, 900, INK, 3) + boyBed(330, 800, 1.1, t, { dart: true });
  var hx = 330 + 1.1 * 122, hy = 740; s += trailDots(hx, hy, 380, 520, clamp(k2 * 1.4));
  s += G(320, 340, 1.02 * pop((u - b - 0.1) / 0.4) || 0.001, shape(CL, "#fff", false, 4) + clipD(CL, '<rect x="-320" y="-260" width="640" height="460" fill="#cfc4ea"/>' + '<circle cx="150" cy="-90" r="120" fill="url(#glowW)"/>' + [0, 1, 2, 3, 4, 5, 6].map(function (i) { return star(-220 + hash(i + 2) * 440, -150 + hash(i + 12) * 240, 9 + 5 * Math.sin(t * 3 + i), "#f2c14e", t * 20); }).join("") + whale(-10 + 24 * Math.sin(t * 0.9), -10, 0.95, t) + E(-130, 130, 110, 34, "#fff", 0) + E(120, 136, 130, 36, "#fff", 0)) + P_(CL, INK, 4));
  return s + tag("أوضح أحلامنا", 320, 580, (u - c) / 0.35, BLUE, 42);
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
