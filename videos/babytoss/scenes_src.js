// ليه مينفعش ترمي طفلك في الهوا: مشهد لكل سطر. العالم 640×1045، ونص الكاميرا (320, 522)
function mixP(a, b, k) { return lerpPose2(a, b, k); }
function lerpPose2(A, B, k) { k = clamp(k); var o = {}; for (var q in A) o[q] = lerp(A[q], B[q], k); return o; }
function tossScene(t, T0, h, o) { var y = tossY(t, T0, h), k = clamp(y / (h * 0.7)); return duo(t, Object.assign({ lift: y, P: mixP(BP.HAPPY, BP.FLY, k), open: 10 * k, mood: "laugh" }, o || {})); }
function kick(P, t, a) { a = a == null ? 1 : a; var w = Math.sin(t * 6) * 9 * a, o = Object.assign({}, P); o.th1 += w; o.th2 -= w; o.fa1 += w * 0.8; o.fa2 -= w; return o; }
// 0: بيرميه ويلقفه
shot(0, camMove([310, 540, 1.0], [325, 470, 1.12]), function (u, d, t) {
  var s = lounge(t) + tossScene(u + 0.12, 1.15, 178);
  return s + op(0.8, P_("M416 420 V250", BLUE, 5, ' stroke-dasharray="4 13" stroke-dashoffset="' + f(-t * 60) + '"')) + qMark(120, 220, (u - 0.15) / 0.35, t, 0.95);
});
// 1: الاتنين مبسوطين
shot(1, camPush(320, 470, 1.18, 1.3), function (u, d, t) {
  var b = nk(u, 1, "بريئة"), s = lounge(t) + duo(t, { lift: 12 * Math.sin(t * 5), P: kick(BP.HAPPY, t), mood: "laugh" });
  s += haha(480, 300, t, 1) + haha(150, 370, t + 0.6, ease(nk(u, 1, "وإنت")));
  for (var i = 0; i < 4; i++) { var p = wrap(t * 0.4 + i / 4, 0, 1); s += op(ease(b) * Math.sin(p * 3.14), heart(230 + i * 70, 620 - p * 210, 0.8, "#e0424b")); }
  return s + (b > 0 ? pbub(352, 232, b, '<ellipse rx="54" ry="13" fill="none" stroke="' + INK + '" stroke-width="13"/><ellipse rx="54" ry="13" fill="none" stroke="#f2cf5a" stroke-width="8"/>') : "");
});
// 2: وقفة في الهوا، والطفل بيبقى شفاف
shot(2, camMove([330, 480, 1.05], [366, 292, 1.72]), function (u, d, t) {
  var x = u > 0.45, fl = 1 - clamp(Math.abs(u - 0.45) / 0.18), s = lounge(t) + '<rect x="-700" y="-700" width="2040" height="2500" fill="#4a3a3a" opacity="' + f(0.42 * ease((u - 0.3) / 0.4)) + '"/>';
  s += duo(t, { lift: 150 + 5 * Math.sin(t * 2), P: kick(BP.FLY, t, 0.5), open: 10, mood: "laugh", b: { xray: x ? 1 : 0, mood: x ? "worry" : "smile", neck: "R", k: ease(nk(u, 2, "ورقبته")) } });
  s += '<circle cx="352" cy="250" r="240" fill="url(#glowW)" opacity="' + f(fl) + '"/>';
  return s + lb(385, 190, 478, 150, "راسه", BLUE, ease(nk(u, 2, "لراسه")), 26) + lb(366, 262, 474, 300, "رقبته", RED, ease(nk(u, 2, "ورقبته")), 26);
});
// 3: المولود والمسطرة
shot(3, camPush(320, 530, 1.0, 1.04), function (u, d, t) {
  var H = 720, b = 925, q = H / 4, k = nk(u, 3, "ربع"), s = xpaper(), r = ease(nk(u, 3, "راسه"));
  s += '<rect x="120" y="' + (b - H) + '" width="400" height="' + q + '" fill="#f3c08e" opacity="' + f(0.8 * r) + '"/>' + front(320, b, H, q, "baby", t);
  s += R(66, b - H, 40, H, "#f2d98a", 2.8, 4); for (var i = 0; i <= 24; i++) s += line(106, b - H + i * H / 24, i % 6 ? 92 : 76, b - H + i * H / 24, INK, i % 6 ? 2 : 3.6);
  for (i = 1; i < 4; i++) s += op(ease((u - cue(3, "حوالي") - i * 0.12) / 0.3), line(112, b - H + i * q, 530, b - H + i * q, BLUE, 4, ' stroke-dasharray="13 9"'));
  for (i = 0; i < 4; i++) s += pbub(560, b - H + (i + 0.5) * q, (u - cue(3, "حوالي") - i * 0.12) / 0.3, circle(0, 0, 33, i ? "#f8f2e4" : ORANGE, false, 3) + T(ar(i + 1), 0, 14, 40, i ? INK : "#fff", 900));
  return s + pbub(470, 292, k, card(-54, -56, 108, 112) + T("¼", 0, 24, 72, ORANGE, 900));
});
// 4: راجل بنفس النسبة
shot(4, camPush(320, 530, 1.0, 1.04), function (u, d, t) {
  var H = 690, b = 960, g = cue(4, "كانت") + 0.2, k = ease((u - g) / 0.8), s = xpaper(), hd = lerp(H / 8, H / 4, k * (1 + 0.04 * Math.sin((u - g) * 9) * (1 - clamp((u - g - 0.8) / 1))));
  s += front(330, b, H, hd, "man", t) + op(k, '<ellipse cx="330" cy="' + f(b - H * 0.875 - H / 16) + '" rx="36" ry="43" fill="none" stroke="' + BLUE + '" stroke-width="4.5" stroke-dasharray="10 8"/>');
  s += lb(296, b - H * 0.875 - 45, 140, 290, "راسك العادية", BLUE, k, 30) + pbub(530, 330, nk(u, 4, "مرتين"), circle(5, 7, 66, INK, false, 0) + circle(0, 0, 66, ORANGE, false, 3) + T("×٢", 0, 22, 62, "#fff", 900));
  return s + pbub(108, 800, (u - 0.3) / 0.35, card(-74, -128, 148, 270) + front(0, 100, 200, 50, "baby", t)) + arrow(188, 740, 236, 690, ORANGE, 6, ease((u - g + 0.2) / 0.4));
});
// 5–11: نفس رسمة الطفل الشفاف
var XB = [300, 690, 1.42];   // مكان الطفل الكبير
function big(t, P, o) { return bb(o && o.x || XB[0], o && o.y || XB[1], o && o.s || XB[2], P, t, Object.assign({ xray: 1 }, o || {})); }
shot(5, camMove([320, 540, 1.0], [325, 455, 1.28]), function (u, d, t) {
  var w = ease(nk(u, 5, "التقيلة")), n = ease(nk(u, 5, "ضعيفة.")), s = xpaper("#f3c0a8"), P = kick(BP.UP, t, 0.5); P.h = 5 * Math.sin(t * 2.6) * w; P.n = 5 * Math.sin(t * 2.6) * w;
  s += big(t, P, { neck: "R", k: 0.35 * ease(nk(u, 5, "رقبة")) + 0.65 * n, mood: "calm" });
  [230, 330, 430].forEach(function (x, i) { var y = 214 + 14 * Math.sin(t * 5 + i); s += op(w * (1 - ease(nk(u, 5, "رقبة"))), arrow(x - 10, y - 54, x - 10, y + 6, BLUE, 9)); });
  return s + lb(380, 330, 452, 226, "راس تقيلة", BLUE, w, 32) + lb(296, 512, 170, 600, "رقبة ضعيفة", RED, ease(nk(u, 5, "رقبة")), 32);
});
shot(6, camMove([325, 455, 1.2], [320, 520, 1.02]), function (u, d, t) {
  var m = cue(6, "شهور") - 0.15, k = ease((u - m) / 1.6), s = xpaper(k > 0.3 ? "#cfe0b8" : "#f3c0a8"), w = Math.sin(u * 2.7), P = kick(BP.UP, t, 0.5);
  P.n = 26 * w * (1 - k); P.h = 30 * w * (1 - k); s += big(t, P, { neck: k > 0.55 ? "G" : "R", k: k > 0.55 ? (k - 0.55) * 2.2 : 0.9 - k, mood: k > 0.7 ? "smile" : "worry" });
  s += op(1 - k, P_("M176 236 q120 -74 250 0", ORANGE, 6, ' stroke-dasharray="4 13"'));
  for (var i = 0; i < 4; i++) { var on = u > m + i * 0.42; s += pbub(110 + i * 140, 940, (u - m + 0.2) / 0.3, R(-54, -46, 112, 96, INK, 0, 10) + R(-58, -52, 112, 96, on ? "#cfe0a8" : "#f8f2e4", 3, 10) + R(-58, -52, 112, 24, on ? OLIVE : GREY, 2.6, 8) + T("شهر " + ar(i + 1), -2, 26, 32, INK, 900)); }
  return s + check(540, 300, (u - cue(6, "كويس.") + 0.1) / 0.35);
});
shot(7, camMove([320, 560, 1.0], [320, 500, 1.04]), function (u, d, t) {
  var a = cue(7, "ارميه"), l = ease((u - a) / 1.0), n = ease(nk(u, 7, "وراسه")), s = xpaper("#d6e2ea"), y = lerp(840, 560, l), hv = 4 * Math.sin(t * 3), sup = nk(u, 7, "مفيش");
  for (var i = 0; i < 7; i++) { var p = wrap(-t * 0.0 + i / 7 + t * 0.9, 0, 1); s += op(l * (1 - n * 0.6), line(60 + i * 88, 200 + p * 800, 60 + i * 88, 280 + p * 800, "#8fb0c4", 5)); }
  s += big(t, kick(mixP(BP.UP, BP.FLY, l), t, l), { y: y + hv, s: 1.2, x: 330, neck: "R", k: n, mood: l > 0.4 ? "worry" : "smile" });
  s += handD([220, 960 - 60 * (1 - l) + 20], -80, SKINB, 2.1) + handD([440, 960 - 60 * (1 - l) + 20], -96, SKINB, 2.1);
  s += arrow(566, 760, 566, 620 - 14 * Math.sin(t * 5), BLUE, 12, l);
  return s + pbub(120, 420, sup, circle(4, 6, 62, INK, false, 0) + circle(0, 0, 62, "#f8f2e4", false, 3) + G(-14, 26, 1.1, handD([0, 0], -70, SKINB, 1.1)) + crossMark(0, 0, 1.5, sup - 0.6)) + op(ease(sup), T("مفيش سند", 120, 520, 32, RED, 900));
});
shot(8, camPush(320, 530, 1.0, 1.04), function (u, d, t) {
  var a = cue(8, "بيرجعلك"), up = ease(u / 0.7), dn = clamp((u - a) / 1.5), fall = dn * dn, lift = 330 * up * (1 - fall), s = xpaper("#d6e2ea"), y0 = 800;
  s += line(60, 820, 580, 820, INK, 3.4, ' stroke-dasharray="14 10"') + T("إيدك", 540, 866, 32, INK, 900);
  s += big(t, mixP(BP.FLY, BP.UP, fall), { x: 250, y: y0 - lift, s: 0.98, mood: "worry", neck: "R", k: 0.6 });
  s += handD([170, 900], -80, SKINB, 1.8) + handD([340, 900], -96, SKINB, 1.8);
  var rk = ease(nk(u, 8, "نص")); s += op(rk, R(436, 490, 34, 330, "#f2d98a", 2.8, 4) + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(function (i) { return line(436, 490 + i * 33, i % 5 ? 448 : 460, 490 + i * 33, INK, i % 5 ? 2 : 3.6); }).join("")) + tag("نص متر", 540, 660, nk(u, 8, "نص"), BLUE, 32);
  s += op(dn > 0 && dn < 1 ? 1 : 0, [120, 250, 380].map(function (x) { return line(x, y0 - lift - 390, x, y0 - lift - 320, ORANGE, 6); }).join(""));
  return s + pbub(488, 300, (u - a + 0.2) / 0.35, speedo(0, 0, 0.98, 11 * fall * (dn < 1 ? 1 : 1 + 0.02 * Math.sin(t * 20)), t));
});
shot(9, camMove([320, 540, 1.0], [325, 480, 1.18]), function (u, d, t) {
  var a = cue(9, "فجأة،") - 0.1, drop = 1 - ease(clamp(u / (a || 0.5))), h = cue(9, "بس"), k = ease((u - h) / 0.45), s = xpaper("#f3c0a8"), P = mixP(BP.UP, BP.JERK, k), sh = u > a && u < a + 0.3 ? 7 * Math.sin(u * 90) : 0;
  s += big(t, P, { y: 700 - 200 * drop + sh, s: 1.36, x: 260, mood: "worry", neck: "R", k: 0.2 + 0.8 * k });
  var hy = 616 + sh; s += handD([110, hy], 0, SKINB, 2.3) + limbD(-300, hy + 130, 100, hy) + flip(265, handD([110, hy + 10], 0, SKINB, 2.3) + limbD(-300, hy + 140, 100, hy + 10));
  s += pbub(500, 790, (u - a) / 0.3, shape("M-26 -62 H26 L62 -26 V26 L26 62 H-26 L-62 26 V-26 Z", RED, false, 3.4) + T("وقف", 0, 17, 46, "#fff", 900));
  return s + op(k, P_("M330 196 q120 6 176 104", RED, 12) + shape("M526 336 L484 306 L522 284 Z", RED, false, 2)) + tag("راسه بتكمل", 430, 140, nk(u, 9, "بتكمل"), RED, 34);
});
function limbD(x1, y1, x2, y2) { return '<path d="' + taperPath([x1, y1], [x2, y2], 66, 42) + '" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="3"/>'; }
shot(10, camMove([320, 530, 1.0], [318, 520, 1.06]), function (u, d, t) {
  var w = cue(10, "والرقبة"), A = 1 - 0.45 * ease((u - w) / 1.5), q = Math.sin(u * 5.2) * A, s = xpaper("#f3c0a8"), P = q > 0 ? mixP(BP.UP, BP.JERK, q) : mixP(BP.UP, BP.BACK, -q);
  [-1, 1].forEach(function (z) { var G2 = z > 0 ? BP.JERK : BP.BACK; s += op(0.2, big(t, mixP(BP.UP, G2, A * 0.95), { x: 290, y: 690, s: 1.36, mood: "calm" })); });
  s += big(t, P, { x: 290, y: 690, s: 1.36, mood: "worry", neck: "R", k: 1 });
  s += T("لورا", 106, 250, 38, BLUE, 900) + T("لقدام", 530, 250, 38, BLUE, 900) + arrow(150, 292, 60, 312, BLUE, 8) + arrow(480, 292, 570, 312, BLUE, 8);
  return s + lb(286, 516, 150, 610, "رقبة ضعيفة", RED, ease((u - w + 0.1) / 0.4), 32) + pbub(490, 720, (u - cue(10, "مش")) / 0.35, card(-104, -36, 208, 72) + T("مفيش فرامل", 0, 11, 30, INK, 900));
});
shot(11, camPush(320, 522, 1.0, 1.05), function (u, d, t) {
  var m = cue(11, "فبيتحرك"), k = ease((u - m + 0.1) / 0.3), q = Math.sin(u * 7) * k, s = xpaper("#f3c0a8");
  s += G(300 + q * 16, 800, 3.0, headB(t, { xray: 1, mood: "worry", csf: 9, bs: 0.88, bx: -q * 6.5 + 0.5, by: -8 }), q * 7);
  s += op(k, arrow(260, 960, 130, 960, ORANGE, 11) + arrow(380, 960, 510, 960, ORANGE, 11));
  return s + lb(290, 480, 180, 235, "المخ طري", ORANGE, ease(nk(u, 11, "المخ")), 40) + lb(474 + q * 16, 432, 480, 235, "سائل", BLUE, ease(nk(u, 11, "سائل،")), 40);
});
// 12: الرمية الخفيفة مش زي الهز العنيف، بس مش أمان
shot(12, camPush(320, 530, 1.0, 1.03), function (u, d, t) {
  var h = cue(12, "إصابة") - 0.5, z = cue(12, "بس"), s = xpaper() + '<rect x="320" y="-700" width="1000" height="2500" fill="#e9b0a0" opacity=".55"/>' + line(320, -700, 320, 1800, INK, 4), kk = ease((u - h) / 0.4);
  var y = tossY(t, 1.2, 60); s += bb(166, 600 - Math.max(0, y), 0.78, mixP(BP.HAPPY, BP.FLY, clamp(y / 60) * 0.6), t, { xray: 1, mood: "calm" }) + handD([104, 690], -80, SKINB, 1.5) + handD([228, 690], -96, SKINB, 1.5);
  var q = Math.sin(t * 17) * kk; s += op(kk, bb(462 + q * 9, 600, 0.78, q > 0 ? mixP(BP.UP, BP.JERK, q * 0.8) : mixP(BP.UP, BP.BACK, -q * 0.8), t, { xray: 1, mood: "worry", neck: "R", k: 1 }) + P_("M366 420 q-16 40 0 80 M346 400 q-22 60 0 120 M572 420 q16 40 0 80 M588 400 q22 60 0 120", RED, 6));
  s += op(1 - kk, qMark(480, 520, (u - 0.2) / 0.35, t, 1.2)); s += T("رمية خفيفة", 162, 250, 38, INK, 900) + op(kk, T("هز عنيف", 480, 250, 38, RED, 900));
  s += hbar(46, 790, 228, 0.3, "#e2a23c", "", t) + op(kk, hbar(366, 790, 228, 0.97 * kk, RED, "", t)) + T("خطر الهزة", 160, 874, 28, INK, 800) + op(kk, T("خطر الهزة", 480, 874, 28, INK, 800));
  return s + (u > z ? pbub(166, 470, (u - z - 0.25) / 0.3, G(0, 0, 1, R(-126, -46, 252, 92, "#f8f2e4", 0, 12) + R(-126, -46, 252, 92, "none", 0, 12).replace("/>", ' stroke="' + RED + '" stroke-width="7"/>') + T("مش أمان!", 0, 18, 50, RED, 900), -9)) : "");
});
// 13: الإيد بتفلت
shot(13, camMove([320, 500, 1.05], [340, 490, 1.2]), function (u, d, t) {
  var a = cue(13, "تفلته،") - 0.25, k = clamp((u - a) / 0.5), sl = clamp((u - a) / Math.max(1, d - a)), up = u < a ? 150 * Math.sin(clamp(u / a) * Math.PI * 0.75) : lerp(106, -26, sl), s = lounge(t);
  s += duo(t, { lift: up, hx: 352 + 58 * ease(k), miss: u < a ? 0 : -10, open: 20 + 52 * ease(k), P: kick(BP.FLY, t, 1.6), tilt: -6, mood: u < a ? "laugh" : "shock", b: { mood: u < a ? "smile" : "worry", rot: 24 * ease(k) } });
  if (k > 0) s += op(k, P_("M286 392 l-16 -34 M306 384 l0 -38 M326 392 l16 -34", RED, 7));
  var c = nk(u, 13, "لثانية"), w = clamp((u - cue(13, "لثانية")) / 0.8);
  return s + pbub(186, 226, c, circle(5, 7, 74, INK, false, 0) + circle(0, 0, 74, "#f8f2e4", false, 3.6) + R(-12, -96, 24, 20, GREY, 2.6) + G(0, 0, 1, line(0, 0, 0, -50, RED, 7), w * 360) + circle(0, 0, 8, INK, false, 0) + T("ثانية", 0, 44, 30, INK, 900));
});
// 14: الراس التقيلة بتسبق (من غير خبطة)
shot(14, camMove([340, 480, 1.1], [360, 640, 1.16]), function (u, d, t) {
  var a = cue(14, "راسه"), k = ease(clamp(u / (cue(14, "تخبط") + 0.1))), x = lerp(402, 450, k), y = lerp(430, 726, k), rot = lerp(20, 146, k), s = lounge(t, { nosofa: 1 }), P = kick(BP.FLY, t, 1);
  s += duo(t, { lift: 0, miss: 20, open: -30, mood: "shock", tilt: 14, b: {}, hx: 390, bs: 0.001 });
  s += op(0.9, P_("M402 400 C450 470 470 560 456 700", INK, 5, ' stroke-dasharray="4 14"'));
  s += [0.12, 0.42].map(function (q) { return q < k - 0.1 ? op(0.22, bb(lerp(402, 450, q), lerp(430, 726, q), 0.62, P, t, { flip: 1, xray: 1, rot: lerp(20, 146, q) })) : ""; }).join("");
  s += bb(x, y + 3 * Math.sin(t * 9), 0.62, P, t, { flip: 1, xray: 1, mood: "worry", rot: rot, neck: "R", k: ease((u - a) / 0.4) });
  s += op(ease((u - cue(14, "أول")) / 0.3), E(462, FYT + 14, 84 + 8 * Math.sin(t * 8), 16, "none", 0).replace("/>", ' stroke="' + RED + '" stroke-width="6"/>') + arrow(556, 760, 556, 880, RED, 11));
  return s + lb(x - 34 + 136 * Math.sin(rot * Math.PI / 180), y - 136 * Math.cos(rot * Math.PI / 180), 330, 770, "أتقل حتة", BLUE, ease((u - a) / 0.4), 27) + (u > cue(14, "تخبط") ? G(330, 880, 1, warnSign(0, 0, 0.9, t)) : "");
});
// 15: مروحة السقف
shot(15, camMove([320, 500, 1.0], [330, 200, 1.02]), function (u, d, t) {
  var m = cue(15, "مروحة"), s = lounge(t) + fan(352, -30, 1.05, t), y = tossY(t, 1.15, 178), k = ease((u - m) / 0.4);
  s += tossScene(t, 1.15, 178, {}) + op(k, '<ellipse cx="352" cy="-20" rx="' + f(270 + 8 * Math.sin(t * 7)) + '" ry="62" fill="none" stroke="' + RED + '" stroke-width="8"/><rect x="104" y="0" width="496" height="150" fill="' + RED + '" opacity=".16"/>');
  return s + op(k, arrow(566, 150, 566, 40, RED, 9) + arrow(566, 100, 566, 156, RED, 9)) + tag("منطقة خطر", 150, 100, (u - m) / 0.35, RED, 34);
});
// 16: 2300 طفل في السنة
shot(16, camPush(320, 530, 1.0, 1.04), function (u, d, t) {
  var a = cue(16, "حوالي"), e = cue(16, "بيروحوا"), fz = cue(16, "بسبب"), s = floorBg(t, "#d9cdb2") + glowDefs(), n = Math.round(2300 * ease((u - a) / 1.3));
  s += R(90, 470, 460, 430, "#f8f2e4", 3.4, 6) + '<rect x="90" y="470" width="460" height="430" fill="url(#hatch)" opacity=".4"/>' + R(70, 440, 500, 46, "#c9d6d2", 3, 6) + R(150, 506, 340, 70, RED, 3, 8) + T("طوارئ", 320, 558, 50, "#fff", 900);
  [118, 452].forEach(function (x) { s += R(x, 610, 70, 80, "#bcd6e2", 2.6, 4) + line(x + 35, 610, x + 35, 690, INK, 2.2); });
  s += R(234, 640, 172, 260, "#9fc0cc", 3) + line(320, 640, 320, 900, INK, 3) + G(320, 400, 1, circle(0, 0, 40, "#fff", false, 3) + R(-8, -26, 16, 52, RED, 0) + R(-26, -8, 52, 16, RED, 0));
  for (var i = 0; i < 5; i++) { var p = wrap(t * 0.16 + i / 5, 0, 1); s += op(ease((u - e) / 0.4), G(lerp(-60, 320, p), 930, 0.42 * (p > 0.92 ? (1 - p) / 0.08 : 1), front(0, 0, 300, 75, "baby", t + i))); }
  s += G(lerp(860, 524, ease((u - e) / 1.0)), 928, 0.72, flip(0, ambulance(0, 0, 1, t)));
  s += pbub(320, 262, (u - a) / 0.35, card(-180, -66, 360, 132) + T(ar(n), 0, 22, 92, ORANGE, 900) + T("طفل كل سنة", 0, 56, 28, INK, 800)) + tag("في أمريكا", 320, 160, (u - 0.05) / 0.35, BLUE, 32);
  return s + pbub(100, 360, (u - fz) / 0.35, circle(4, 6, 76, INK, false, 0) + circle(0, 0, 76, "#f8f2e4", false, 3) + fan(0, 14, 0.28, t)) ;
});
// 17: أقل من 3 سنين وحد كبير رافعهم
shot(17, camMove([330, 330, 0.98], [340, 260, 1.12]), function (u, d, t) {
  var r = cue(17, "بيرفعهم"), k = ease((u - cue(17, "وحد") + 0.1) / 0.9), l = lerp(0, 88, k) + 4 * Math.sin(t * 3), s = lounge(t) + fan(352, 36, 1.05, t);
  s += duo(t, { hy: 432 - l * 0.24, lift: l * 0.76, P: kick(BP.HAPPY, t, 0.7), mood: "laugh", open: 4, tilt: -20, b: { mood: "smile" } });
  s += op(ease((u - r) / 0.3), '<rect x="104" y="60" width="496" height="116" fill="' + RED + '" opacity="' + f(0.16 + 0.08 * Math.sin(t * 9)) + '"/>' + G(556, 220, 1, warnSign(0, 0, 1.05, t)));
  return s + pbub(158, 262, nk(u, 17, "تلات"), circle(5, 7, 78, INK, false, 0) + circle(0, 0, 78, "#f8f2e4", false, 3.4) + T("أقل من", 0, -28, 28, INK, 800) + T("٣ سنين", 0, 22, 34, ORANGE, 900));
});
// 18: علامات الخطر
shot(18, camPush(320, 522, 1.0, 1.03), function (u, d, t) {
  var e = cue(18, "روح"), s = xpaper(), it = [["طفلك", "وقع أو اتخبط"], ["رجّع،", "رجّع"], ["نام", "نوم غريب"], ["اتشنج،", "اتشنج"]], X = [458, 182, 458, 182], Y = [290, 290, 578, 578], M = ["worry", "sick", "sleep", "worry"];
  it.forEach(function (q, i) {
    var sh = i === 3 ? Math.sin(t * 34) * 5 : 0, h = G(-16 + sh, 66, 0.86, headB(t, { mood: M[i] }) + (i === 0 ? circle(-6, -152, 17, "#e2705e", false, 2.4) + star(40, -178, 13, "#f2cf5a", t * 60) + star(-54, -172, 11, "#f2cf5a", -t * 60) : ""), i === 2 ? 16 : i === 3 ? sh * 1.4 : 0);
    if (i === 1) for (var j = 0; j < 5; j++) { var p = wrap(t * 1.2 + j / 5, 0, 1); h += circle(56 + p * 34, 46 + p * p * 60, 7 - 2 * p, "#cfc98a", false, 1.6); }
    if (i === 2) h += zzz(64, -40, t, 1, BLUE); if (i === 3) h += P_("M-108 -40 l12 16 l-12 16 l12 16 M100 -40 l-12 16 l12 16 l-12 16", RED, 6);
    s += pbub(X[i], Y[i], nk(u, 18, q[0]), card(-129, -132, 256, 264, i === 0 ? "#f8f2e4" : "#fbe4d8") + h + T(q[1], 0, 116, 34, i ? RED : INK, 900));
  });
  var k = ease((u - e) / 0.6); if (k > 0) s += G(0, lerp(300, 0, k), 1, R(-600, 836, 1840, 400, "#8d8778", 3) + [0, 1, 2, 3, 4].map(function (i) { return R(wrap(i * 180 - t * 300, -200, 700), 985, 90, 12, "#f8f2e4", 0); }).join("")) + ambulance(lerp(-260, 196, k), 890, 1.0, t) + tag("الطوارئ فورًا", 440, 776, nk(u, 18, "الطوارئ"), RED, 32);
  return s;
});
// 19: ارفعه وإيدك ماسكاه
shot(19, camMove([320, 500, 1.02], [330, 460, 1.14]), function (u, d, t) {
  var a = cue(19, "ارفعه"), k = ease((u - a) / 0.9), l = lerp(-34, 18, k) + 7 * Math.sin(t * 2.2) * k, n = cue(19, "ولو") - 0.1, s = lounge(t) + '<circle cx="352" cy="330" r="230" fill="url(#glowW)" opacity=".7"/>';
  s += duo(t, { hy: 432 - l, lift: 0, P: kick(BP.HAPPY, t), open: -4, mood: "laugh", b: { xray: 1, mood: "smile", neck: "G", k: ease((u - a - 0.2) / 0.5) } });
  s += lb(330, 436 - l, 490, 560, "مسكة ثابتة", GRN, u > n ? 0 : ease(nk(u, 19, "ماسكاه")), 32) + check(120, 260, nk(u, 19, "ماسكاه") - 0.4);
  if (u > n) s += pbub(330, 712, (u - n) / 0.35, circle(7, 9, 190, INK, false, 0) + circle(0, 0, 190, "#f8f2e4", false, 4) + clipD("M0 -186 A186 186 0 1 1 -0.1 -186 Z", bb(78, 34, 0.72, Object.assign({}, BP.UP, { th1: 30, sh1: 60, th2: 48, sh2: 76, ua1: 50, fa1: -20 }), t, { xray: 1, mood: "sleep", rot: -74, neck: "G", k: 1 })
    + limbD(-230, 180, -84, 104) + handD([-112, 112], -12, SKINB, 2.3) + limbD(230, 190, 92, 116) + flip(0, handD([-92, 112], -8, SKINB, 2.0)) + T("اسند راسه", 0, -118, 40, GRN, 900)));
  return s;
});
// 20: لعب على الأرض
shot(20, camMove([320, 610, 1.08], [330, 640, 1.2]), function (u, d, t) {
  var g = nk(u, 20, "غنّيله،"), m = cue(20, "وشوش"), fn = u > m - 0.1, s = lounge(t), w = Math.sin(t * 7) * 14;
  var D = dad(170, 890, 1, t, { mood: fn ? "funny" : "laugh", tilt: 6 + 5 * Math.sin(t * 5), h1: fn ? [262, 640 + w * 0.3] : [300, 742 + w], h2: fn ? [150, 640 - w * 0.3] : [304, 716 - w], a1: fn ? -110 : -50, a2: fn ? -70 : -50, legs: [[[104, -22], [96, 44], 0], [[84, 10], [-6, 40], 0]] });
  s += D.back + D.front + bb(448, 912, 0.72, Object.assign({}, kick(BP.SIT, t, 0.5), { ua1: 14 + w, fa1: -22 + w, ua2: 30 - w, fa2: -6 - w }), t, { flip: 1, mood: "smile" });
  s += circle(326, 950, 26, "#d98f76", true, 2.6) + R(560, 918, 44, 44, "#8fb0cf", 2.6, 4) + T("ب", 582, 946, 30, "#fff", 900) + haha(520, 640, t, 1);
  [[300, 560, BLUE], [370, 500, ORANGE], [430, 570, OLIVE]].forEach(function (n, i) { s += op(ease(g - i * 0.3) * (1 - 0.6 * ease((u - m) / 0.3)), note(n[0] + 8 * Math.sin(t * 3 + i), n[1] - 14 * Math.sin(t * 2.4 + i), 1, n[2])); });
  return s;
});
// 21: راسهم في راس بعض
shot(21, camMove([330, 480, 1.2], [320, 470, 1.4]), function (u, d, t) {
  var k = LN[21].w[5] - LN[21].start - 0.1, s = lounge(t) + '<circle cx="300" cy="440" r="330" fill="url(#glowO)" opacity=".45"/>', nod = 5 * Math.sin(t * 4), bx = 326, by = 590;
  var D = dad(DX - 30, DY + 40, 1, t, { mood: "laugh", tilt: 6 + nod * 0.4, h1: [bx + 6, by - 20], h2: [bx + 20, by + 26], a1: -10, a2: 10 });
  s += D.back + bb(bx + 8, by, 0.72, kick(Object.assign({}, BP.HAPPY, { n: 10, h: 6 + nod, ua1: 0, fa1: -12, ua2: 14, fa2: -8 }), t, 0.8), t, { flip: 1, mood: "smile" }) + D.front;
  for (var i = 0; i < 6; i++) { var p = wrap(t * 0.42 + i / 6, 0, 1); s += op(ease((u - k) / 0.4) * Math.sin(p * 3.14), heart(150 + i * 66, 440 - p * 230, 0.7 + 0.25 * (i % 3), i % 2 ? "#e0424b" : "#f08a7a")); }
  if (u < k + 0.3) s += op(1 - ease((u - k) / 0.3), cloud(455, 300, 0.95, bb(0, 40, 0.36, kick(BP.FLY, t), t, { flip: 1, mood: "smile" }) + crossMark(52, 34, 0.9, (u - cue(21, "طار،") + 0.15) / 0.3), (u - 0.1) / 0.35));
  return s;
});
// 22: مشهد المتابعة
shot(22, camMove([320, 540, 1.0], [320, 530, 1.05]), function (u, d, t) {
  var lk = cue(22, "لايك") - 0.15, tap = cue(22, "وتابعنا") + 0.15, pr = u > tap, s = paper() + pageCard(t, pr, pop((u - 0.05) / 0.35)), hp = ease((u - tap + 0.6) / 0.5) - ease((u - tap - 0.3) / 0.6), hx = lerp(620, 470, hp), hy = lerp(900, 670, hp) + (Math.abs(u - tap) < 0.1 ? 8 : 0);
  if (hp > 0.01) s += hand(hx, hy, 1.1, -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap) / 0.3), 6, 170);
  s += likeIcon(130, 890, (u - lk) / 0.3, t);
  for (var i = 0; i < 3; i++) { var q = wrap(t * 0.7 + i / 3, 0, 1); s += op(ease((u - lk) / 0.3) * (1 - q), heart(130 + (i - 1) * 40, 830 - q * 120, 0.5, "#e0424b")); }
  return s;
});
