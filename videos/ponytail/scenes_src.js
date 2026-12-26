// ديل الحصان: مشهد لكل سطر (0–22). العالم 640×1045 ونص الكاميرا (320, 522)
function wallP(t) { return paper() + '<rect x="-600" y="-600" width="1840" height="2300" fill="#dfe9e2" opacity=".75"/>'; }
// 0: الشد وخط الشعر بيرجع
shot(0, camMove([330, 560, 1.12], [350, 530, 1]), function (u, d, t) {
  var a = cue(0, "يوقّع") - 0.1, k = ease((u - 0.2) / 1.6), X = 350, Y = 540, S = 1.22, p = SP(X, Y, S, 90, -120);
  return wallP(t) + sideG(X, Y, S, t, { rec: 0.1 + 0.75 * k, red: 0.5 + 0.5 * k, tug: 1, glow: 0.8, mouth: "sad" }) + fallH(p[0] + 60, p[1] - 40, 190, 520, 12, t, clamp(0.5 + (u - a) * 2)) + ring(p[0], p[1], 104, t, ease((u - cue(0, "الجبهة؟") + 0.3) / 0.5));
});
// 1: قدام المراية
shot(1, camMove([320, 500, 1], [320, 520, 1.1]), function (u, d, t) {
  var k = ease((u - cue(1, "وتشدّيه") + 0.2) / 0.5), q = (u * 0.8) % 1, X = 300, Y = 610, S = 0.8, bx = lerp(118, 40, ease(q)), by = lerp(-150, -262, ease(q));
  var s = bathBg(t) + mirror(t, frontG(X, Y, S, t, { tug: k, mouth: k > 0.5 ? "smile" : "flat", gy: -0.4 }));
  s += op(1 - k, brush(X + bx * S, Y + by * S, 0.95, -38 + 12 * Math.sin(t * 5)) );
  return s + tag("كل يوم", 320, 235, nk(u, 1, "كل"), BLUE, 42) + tag("مشدود!", 320, 905, nk(u, 1, "وتشدّيه"), ORANGE, 42);
});
// 2: فروة الراس بتدفع التمن
shot(2, camMove([320, 560, 1], [320, 500, 1.1]), function (u, d, t) {
  var k = ease((u - cue(2, "فروة") + 0.15) / 0.5), X = 310, Y = 600, S = 1.18, s = wallP(t) + frontG(X, Y, S, t, { red: k, tug: k, mouth: k > 0.5 ? "flat" : "smile", gy: k > 0.5 ? -0.8 : 0, brow: k });
  if (k < 0.5) s += sparkle(320, 330, t, 1 - k * 2, 7, 260);
  return s + zap(130, 330, 1.0, (u - cue(2, "بتدفع") + 0.1) / 0.3, t, -24) + zap(492, 372, 1.0, (u - cue(2, "بتدفع") - 0.05) / 0.3, t, 24);
});
// 3: التوكة
shot(3, camPush(320, 540, 1, 1.12), function (u, d, t) {
  var st = 0.5 + 0.5 * Math.sin(t * 5); return paper() + '<circle cx="320" cy="560" r="330" fill="url(#glowO)" opacity=".35"/>' + E(320, 760, 180, 20, INK, 0, ' opacity=".14"') + bigScr(320, 570, 1.25, t, st) + arrow(150 - 24 * st, 570, 74 - 24 * st, 570, ORANGE, 13, 1) + arrow(490 + 24 * st, 570, 566 + 24 * st, 570, ORANGE, 13, 1) + qMark(320, 290, (u - 0.25) / 0.3, t, 1.35);
});
// 4: من الراس لجوه الجلد
shot(4, function (u, d) { var a = cue(4, "جوه"); return [320, 540, lerp(1, 1.12, clamp((u - a) / (d - a)))]; }, function (u, d, t) {
  var a = cue(4, "جوه") - 0.2, k = ease((u - a) / 0.7), z = lerp(1.15, 1.9, ease(u / a)), px = 100, py = -120, X = 320 - px * z * ease(u / a), Y = 540 - py * z * ease(u / a), s = wallP(t) + sideG(X, Y, z, t, {}) + ring(X + px * z, Y + py * z, 64, t, ease((u - 0.3) / 0.5) * (1 - k));
  if (k > 0) { var r = 780 * k + 30; s += '<clipPath id="zc"><circle cx="320" cy="540" r="' + f(r) + '"/></clipPath><g clip-path="url(#zc)">' + fol(t, { gl: [0, 0, nk(u, 4, "البصيلة"), 0, 0] }) + '</g><circle cx="320" cy="540" r="' + f(r) + '" fill="none" stroke="' + INK + '" stroke-width="8"/>'; }
  return s + (k > 0.9 ? lab(356, 560, 470, 610, "جيب", INK, nk(u, 4, "جيب"), 36) + lab(322, 800, 440, 960, "البصيلة", "#9a5a1a", nk(u, 4, "البصيلة"), 44) : "");
});
// 5: ماسكة وبتغذي
shot(5, camMove([320, 600, 1.12], [320, 700, 1.4]), function (u, d, t) {
  var k = nk(u, 5, "وبتغذّيها"), P = folP(2, t, {}), s = fol(t, { gl: [0, 0, 1, 0, 0] }); if (k > 0) s += op(k, flow([[316, 876], [306, 838], [320, 800], P[1], P[2]], t, 7, "#f2b84b", 0.55, 8, 1, "#9a4a1a"));
  return s + lab(338, 780, 415, 690, "ماسكة الشعرة", "#9a5a1a", nk(u, 5, "ماسكة"), 26) + lab(380, 872, 450, 985, "الدم", "#b8302a", nk(u, 5, "الدم"), 38);
});
// 6: الشد ساعات
shot(6, camMove([330, 520, 1], [320, 570, 1.12]), function (u, d, t) {
  var k = ease((u - 0.3) / 1.0), s = fol(t, { pull: k, red: 0.25 * k, wob: 0.15 * k }); s += op(k, arrow(250, 560, 226, 470, ORANGE, 0.1, 0)) + [0, 1].map(function (j) { var q = (t * 0.8 + j / 2) % 1; return op(k * Math.sin(q * 3.14), arrow(lerp(250, 170, q), lerp(300, 230, q), lerp(170, 90, q), lerp(230, 160, q), ORANGE, 14, 1)); }).join("");
  return s + clockP(500, 250, 1.15, u * 4, nk(u, 6, "ساعات")) + lab(316, 756, 430, 965, "البصيلة بتتشد", ORANGE, nk(u, 6, "البصيلة"), 34);
});
// 7: الجبهة والجناب
shot(7, camMove([340, 540, 1], [390, 480, 1.2]), function (u, d, t) {
  var X = 300, Y = 570, S = 1.18, a = SP(X, Y, S, 128, -150), b = SP(X, Y, S, 52, -58), k1 = nk(u, 7, "الجبهة"), k2 = nk(u, 7, "والجناب");
  return wallP(t) + sideG(X, Y, S, t, { tug: 1, red: ease(u / 1), mouth: "flat" }) + (k1 > 0 ? ring(a[0], a[1], 50, t, ease(k1)) : "") + (k2 > 0 ? ring(b[0], b[1], 50, t, ease(k2)) : "") + tag("الجبهة", 535, 275, k1, ORANGE, 38) + tag("الجناب", 545, 745, k2, ORANGE, 38) + (k2 > 0 ? line(b[0] + 40, b[1] + 34, 500, 715, INK, 3) : "");
});
// 8: أرفع وعكس الاتجاه
shot(8, function (u, d) { var a = cue(8, "وبيتسحب") - 0.1; return u < a ? [320, 530, lerp(1, 1.06, u / a)] : [320, lerp(480, 500, (u - a) / (d - a)), 1.1]; }, function (u, d, t) {
  var a = cue(8, "وبيتسحب") - 0.1, sw = 14 * Math.sin(t * 1.8);
  if (u < a) { var h = function (x, w) { var D = "M" + x + " 900 C" + (x + 30) + " 740 " + f(x - 40 + sw) + " 560 " + f(x + 20 + sw) + " 330"; return P_(D, INK, w + 8) + P_(D, HR, w) + P_(D, HRL, w * 0.22, ' transform="translate(' + f(-w * 0.2) + ' 0)"'); };
    return paper() + shape("M-100 880 H740 V1400 H-100 Z", "#f4cbb0", true, 3.4) + h(460, 58) + h(180, 20) + ring(188, 610, 88, t, nk(u, 8, "أرفع")) + tag("شعر الجبهة", 180, 975, 1, ORANGE, 34) + tag("باقي الراس", 460, 975, 1, INK, 34) + tag("أرفع", 180, 270, nk(u, 8, "أرفع"), ORANGE, 42); }
  var k = ease((u - cue(8, "لورا") + 0.1) / 0.6), v = u - a; return fol(t, { pull: k, red: 0.3 * k }) + op(ease(v / 0.3), arrow(330, 230, 470, 150 + 40, OLIVE, 13, ease(v / 0.4)) + tag("اتجاهه", 505, 262, v / 0.3, "#567a2c", 36)) + op(k, arrow(290, 262, 120, 150 + 25, ORANGE, 17, k)) + tag("الشد", 130, 300, (k - 0.3) * 1.5, ORANGE, 40);
});
// 9: الزرعة، وبعدين الالتهاب
shot(9, function (u, d) { var a = cue(9, "والجلد") - 0.15; return u < a ? [320, 600, lerp(1.02, 1.12, u / a)] : [320, 590, lerp(1.05, 1.3, (u - a) / (d - a))]; }, function (u, d, t) {
  var a = cue(9, "والجلد") - 0.15; if (u < a) return plant(t, ease((u - 0.2) / (a - 0.5))) + inset(500, 850, 92, G(-320 * 0.32, -640 * 0.32, 0.32, fol(t, { pull: 1, wob: 1, red: 0.4 })), nk(u, 9, "الشعرة")) ;
  return fol(t, { pull: 1, wob: 0.8, red: ease((u - a) / 0.8) }) + tag("التهاب", 470, 300, nk(u, 9, "بيلتهب"), ORANGE, 44);
});
// 10: احمرار وحبوب ووجع
shot(10, camMove([340, 540, 1.05], [360, 500, 1.2]), function (u, d, t) {
  var a = cue(10, "ووجع") - 0.1, X = 300, Y = 570, S = 1.2, b = SP(X, Y, S, 100, -130), o = { red: 1, rec: 0.12, bumps: clamp((u - cue(10, "وحبوب") + 0.1) / 0.8), mouth: u > a ? "sad" : "flat" }; if (u > a) { o.down = ease((u - a) / 0.5); o.eye = 0; }
  var s = wallP(t) + sideG(X, Y, S, t, o); if (u > a) s += zap(500, 330, 0.9, (u - a - 0.1) / 0.3, t, 40) + zap(330, 215, 0.9, (u - a - 0.2) / 0.3, t, 0) + zap(150, 280, 0.9, (u - a - 0.3) / 0.3, t, -36) + G(lerp(130, 100, ease((u - a) / 0.6)), lerp(400, 930, ease((u - a) / 0.7)), 1, scrunch(0, 0, 1.1, TIE, 20)) + tag("وجع", 500, 865, (u - a) / 0.3, ORANGE, 42);
  else s += tag("احمرار", 520, 250, nk(u, 10, "احمرار"), ORANGE, 40) + tag("حبوب", 540, 760, nk(u, 10, "وحبوب"), ORANGE, 40);
  return s;
});
// 11: ٥٠ من ٩٣
shot(11, camMove([320, 540, 1.08], [320, 540, 1]), function (u, d, t) {
  var a = cue(11, "خمسين"), s = paper(), n = clamp((u - a) / 1.2) * 50, k0 = clamp(u / 1.6) * 93; for (var i = 0; i < 93; i++) { if (i >= k0) break; var c = i % 10, r = Math.floor(i / 10), x = 68 + c * 56, y = 340 + r * 60, hot = i < n; if (r === 9) x = 68 + 56 * 3.5 + c * 56;
    s += G(x, y, 0.92 * pop((k0 - i) / 6) * (hot ? 1 + 0.04 * Math.sin(t * 8 + i) : 1), (hot ? circle(0, -2, 29, "#f3a58e", false, 0) : "") + shape("M-8 -14 C-36 -34 -30 6 -26 18 C-18 8 -16 0 -10 -8 Z", hot ? "#8e2f20" : HR, false, 1.8) + circle(0, 0, 15, hot ? "#f0a58e" : SKINB, false, 2) + shape("M-15 2 C-18 -20 18 -20 15 0 C8 -8 -6 -8 -15 2 Z", hot ? "#8e2f20" : HR, false, 1.8) + circle(-5, -1, 1.8, INK, false, 0) + circle(5, -1, 1.8, INK, false, 0) + (hot ? P_("M-5 8 q5 -5 10 0", INK, 2) : P_("M-5 6 q5 4 10 0", INK, 2))); }
  return s + tag(u > a ? "صداع: " + ar(Math.round(n)) + " من ٩٣" : ar(Math.round(k0)) + " ست", 320, 245, u / 0.3, u > a ? ORANGE : BLUE, 46);
});
// 12: الجبهة بتوسع
shot(12, camMove([320, 560, 1], [320, 470, 1.18]), function (u, d, t) {
  var a = cue(12, "والجبهة"), k = ease((u - a + 0.6) / (d - a)), X = 310, Y = 620, S = 1.2, yb = Y - 80 * S, yt = Y + lerp(-172, -232, k) * S;
  var s = wallP(t) + frontG(X, Y, S, t, { rec: 0.1 + 0.9 * k, red: 0.6, mouth: "sad", gy: -0.7, brow: 0.8 }) + fallH(310, 380, 400, 560, 14, t, 1), q = ease((u - a) / 0.4);
  return s + op(q, line(X - 60, yb, X + 60, yb, BLUE, 6) + line(X - 60, yt, X + 60, yt, BLUE, 6) + arrow(X, (yb + yt) / 2 + 4, X, yt + 8, BLUE, 9, 1) + arrow(X, (yb + yt) / 2 - 4, X, yb - 6, BLUE, 9, 1));
});
// 13: صف خفيف ووراه فراغ
shot(13, camMove([420, 440, 1.25], [430, 420, 1.45]), function (u, d, t) {
  var X = 300, Y = 580, S = 1.25, a = SP(X, Y, S, 100, -118), b = SP(X, Y, S, 62, -165), k = nk(u, 13, "ووراه");
  return wallP(t) + sideG(X, Y, S, t, { rec: 1, red: 0.25, fringe: 1, mouth: "sad" }) + lab(a[0], a[1], 545, 325, "صف خفيف", BLUE, nk(u, 13, "صف"), 27) + lab(b[0] - 24, b[1] + 12, 345, 232, "منطقة فاضية", ORANGE, nk(u, 13, "منطقة"), 30);
});
// 14: ثعلبة الشد
shot(14, camPush(320, 540, 1, 1.08), function (u, d, t) {
  var s = wallP(t) + docF(320, 520, 0.98, t, { gx: 0.5, gy: 0.5, mouth: "flat" }); s += lens(480, 800, 118, G(-70, 90, 0.95, sideG(0, 0, 1, t, { rec: 1, red: 0.7, fringe: 1 })), 0);
  return s + tag("ثعلبة الشد", 270, 955, nk(u, 14, "ثعلبة"), ORANGE, 52);
});
// 15: جرينلاند
function green(t, k) {
  var s = '<rect x="-600" y="-600" width="1840" height="2300" fill="#cfdfe6"/>', i; s += shape("M-300 560 L-60 330 L40 420 L190 240 L330 420 L420 340 L620 520 L960 420 V900 H-300 Z", "#a9bcc8", true, 3.2) + shape("M190 240 L120 325 L160 340 L196 318 L230 346 L262 330 Z M-60 330 L-126 394 L-80 400 L-44 384 L-6 384 Z M420 340 L380 380 L424 392 L470 384 Z", "#fbf8f0", false, 2.6);
  s += shape("M-300 640 C0 600 300 650 960 610 V1700 H-300 Z", "#f4f7f7", false, 3.2);
  [[60, 600, "#b8483a", 1], [565, 606, "#e0ac3c", 0.95]].forEach(function (h) { s += G(h[0], h[1], h[3], R(-70, -70, 140, 90, h[2], 3.2) + shape("M-84 -66 L0 -140 L84 -66 Z", "#4a5360", true, 3.2) + shape("M-84 -66 L0 -140 L84 -66 L70 -84 L0 -152 L-70 -84 Z", "#fbf8f0", false, 2.4) + R(-46, -44, 32, 34, "#fbe3a4", 2.6) + R(16, -46, 30, 66, "#7a5a40", 2.6)); });
  return s;
}
function snowF(t) { var s = ""; for (var i = 0; i < 46; i++) { var p = (t * (0.1 + 0.08 * hash(i)) + hash(i + 5)) % 1; s += circle(-20 + hash(i + 9) * 680 + 24 * Math.sin(t + i), 100 + p * 1000, 3.5 + 4 * hash(i + 2), "#fff", false, 1); } return s; }
shot(15, camMove([320, 540, 1], [320, 560, 1.16]), function (u, d, t) {
  var k = nk(u, 15, "مشدود"), s = green(t) + frontG(320, 690, 0.94, t, { bun: 1, tug: clamp(k), red: 0.7 * clamp(k), rec: 0.35, mouth: "flat", top: "#a8573f", topD: "#f4efe0", gx: 0.3 * Math.sin(t) }) + snowF(t);
  return s + tag("من أكتر من ١٠٠ سنة", 320, 945, nk(u, 15, "أكتر"), INK, 38) + tag("جرينلاند", 320, 235, nk(u, 15, "جرينلاند"), BLUE, 46);
});
// 16: بيرجع
shot(16, function (u, d) { var a = cue(16, "الشعر") - 0.1; return u < a ? [320, 560, 1.06] : [350, lerp(540, 500, (u - a) / (d - a)), lerp(1.02, 1.16, (u - a) / (d - a))]; }, function (u, d, t) {
  var a = cue(16, "الشعر") - 0.1, k = 1 - ease((u - cue(16, "لو") + 0.1) / 0.8); if (u < a) { var gr = clamp((u - cue(16, "لو")) / 1.1); return fol(t, { pull: k, red: 0.8 * k, grow: [1, 1, 0.15 + 0.85 * gr, 1, 0.1 + 0.9 * gr], gl: [0, 0, 1 - k, 0, 0] }) + tag("في الأول", 320, 235, nk(u, 16, "الأول"), "#567a2c", 42); }
  var v = u - a, q = ease(v / 1.5), X = 300, Y = 570, S = 1.2, b = SP(X, Y, S, 80, -140); return wallP(t) + sideG(X, Y, S, t, { rec: 1 - 0.95 * ease((v - 0.8) / 1.0), grow: clamp(0.3 + q * 1.2) * (v < 1.7 ? 1 : 0), loose: 1, mouth: "smile" }) + sparkle(b[0], b[1], t, 1, 6, 120) + cal(530, 300, 1.0, ar(1 + Math.min(5, Math.floor(v * 2.6))), v / 0.3, "شهر") + check(545, 860, nk(u, 16, "شهور"));
});
// 17: ندبة
shot(17, camMove([320, 540, 1], [320, 600, 1.2]), function (u, d, t) {
  var a = cue(17, "بتتقفل") - 0.4, D = [0, 1, 2, 3, 4].map(function (i) { return ease((u - a - [0.7, 0.35, 0, 0.5, 0.9][i]) / 0.8); }), F = [0, 1, 2, 3, 4].map(function (i) { return clamp((u - 0.5 - [0.7, 0.35, 0, 0.5, 0.9][i]) / 0.7); });
  return fol(t, { pull: 1 - ease((u - 0.9) / 1), red: 0.8 * (1 - ease((u - a) / 1.2)), fall: F, dead: D }) + cal(500, 280, 1.05, ar(1 + Math.min(4, Math.floor(u * 2.6))), nk(u, 17, "كمّلتي"), "سنة") + lab(330, 700, 455, 965, "ندبة", ORANGE, nk(u, 17, "ندبة"), 44);
});
// 18: مش هيطلع
shot(18, camMove([320, 560, 1.15], [320, 540, 1.05]), function (u, d, t) {
  return fol(t, { dead: [1, 1, 1, 1, 1], shine: 1 }) + op(0.45 + 0.2 * Math.sin(t * 4), '<path d="M366 424 C396 310 440 220 540 130" stroke="' + HR + '" stroke-width="8" stroke-dasharray="16 16" fill="none" stroke-linecap="round"/>') + crossMark(420, 290, 1.9, nk(u, 18, "مش")) + tag("جلد أملس", 320, 960, 0.5 + u / 0.3, INK, 40);
});
// 19: واسع وفكّيه
shot(19, camMove([320, 550, 1], [330, 530, 1.1]), function (u, d, t) {
  var X = 320, Y = 560, S = 1.12, a = cue(19, "ولو"), b = cue(19, "فكّيه") - 0.1, o; if (u < a) o = { loose: ease(u / 0.8), mouth: "smile" }; else if (u < b) o = { tug: 1, red: 1, mouth: "sad", glow: 0.9 }; else o = { down: ease((u - b) / 0.5), mouth: "smile", eye: 0 };
  var s = wallP(t) + sideG(X, Y, S, t, o); if (u < a) s += tag("واسع", 510, 270, nk(u, 19, "واسع"), "#567a2c", 44) + check(530, 860, nk(u, 19, "واسع"));
  else if (u < b) s += zap(500, 330, 0.9, nk(u, 19, "بشد"), t, 40) + zap(330, 230, 0.9, nk(u, 19, "وجع"), t, 0); else s += sparkle(330, 420, t, 1, 7, 250) + tag("فكّيه فورًا", 440, 960, (u - b) / 0.3, "#567a2c", 44);
  return s;
});
// 20: غيّري التسريحة وتوكة قماش
shot(20, camPush(320, 545, 1, 1.05), function (u, d, t) {
  var a = cue(20, "واستخدمي") - 0.1, s = wallP(t);
  if (u < a) { [[0, {}, "فوق"], [1, { loose: 1 }, "تحت"], [2, { down: 1 }, "مفرود"]].forEach(function (c, i) { var k = pop((u - [0.05, cue(20, "التسريحة"), cue(20, "ومكان") + 0.2][i] + 0.15) / 0.3), x = [320, 170, 470][i], y = [370, 760, 760][i], h = [300, 400, 400][i], w = [380, 270, 270][i]; if (k > 0) s += G(x, y, k, card(-w / 2, -h / 2, w, h) + clipD("M" + (-w / 2 + 4) + " " + (-h / 2 + 4) + " h" + (w - 8) + " v" + (h - 8) + " h" + (-w + 8) + " Z", sideG([36, 22, 22][i], [14, -40, -40][i], [0.5, 0.5, 0.5][i], t + i, Object.assign({ mouth: "smile" }, c[1]))) + tag(c[2], 0, h / 2 - 8, 1, BLUE, 32)); }); return s; }
  var k1 = (u - a) / 0.3, k2 = nk(u, 20, "بدل"); return s + pbub(320, 395, k1, card(-240, -180, 480, 340) + bigScr(40, -14, 0.88, t, 0.3 * Math.sin(t * 3)) ) + check(140, 300, nk(u, 20, "قماش")) + pbub(320, 790, k2, card(-240, -160, 480, 320) + elast(40, -10, 1.35 + 0.05 * Math.sin(t * 6))) + crossMark(145, 720, 1.4, nk(u, 20, "الأستك")) + tag("قماش", 320, 570, nk(u, 20, "قماش"), "#567a2c", 38) + tag("أستك رفيع", 320, 960, nk(u, 20, "الأستك"), ORANGE, 38);
});
// 21: النوم
shot(21, camMove([320, 540, 1.1], [320, 540, 1]), function (u, d, t) {
  var a = cue(21, "مربوط") + 0.55, k = ease((u - a) / 0.4), br = 1 + 0.008 * Math.sin(t * 2), s = '<rect x="-600" y="-600" width="1840" height="2300" fill="#3f4c66"/>', i; for (i = 0; i < 18; i++) s += circle(20 + hash(i) * 600, 170 + hash(i + 4) * 150, 2.5 + 2 * Math.abs(Math.sin(t * 2 + i)), "#fff3c8", false, 0);
  s += moon(100, 250, 40) + shape("M-20 420 C100 340 540 340 660 420 C700 600 690 760 640 830 C500 880 140 880 0 830 C-50 760 -60 600 -20 420 Z", "#f8f2e4", true, 3.4) + G(330, 610, br, frontG(0, 0, 0.92, t, { down: k > 0.5 ? 1 : 0, tug: k > 0.5 ? 0 : 1, red: 0.9 * (1 - k), eyesOff: 1, mouth: k > 0.5 ? "smile" : "sad" }), 0);
  s += shape("M-200 880 C60 830 220 900 330 870 C460 840 620 890 860 860 V1500 H-200 Z", "#7fa3bd", true, 3.4) + P_("M-60 950 C160 910 400 980 700 930", "#5f86a3", 5) + zzz(520, 400, t, 1, "#fff3c8");
  return s + (k > 0.5 ? check(545, 760, (u - a - 0.2) / 0.3) : crossMark(130, 760, 1.7, nk(u, 21, "وشعرك")));
});
// 22: دكتور بدري
shot(22, camMove([320, 540, 1], [330, 520, 1.1]), function (u, d, t) {
  var a = cue(22, "روحي") - 0.1, b = cue(22, "قبل") - 0.1; if (u < a) { var k = ease(u / 1.4); return wallP(t) + sideG(300, 570, 1.2, t, { rec: 0.55 * k, red: 0.6, mouth: "sad" }) + op(1, arrow(470, 330, 350, 300, ORANGE, 13, k)); }
  if (u < b) return wallP(t) + docF(430, 470, 0.72, t, { gx: -0.5, gy: 0.4, mouth: "smile" }) + sideG(190, 760, 0.86, t, { rec: 0.5, red: 0.4, loose: 1, mouth: "flat" }) + lens(300, 640, 74, G(-150, 226, 1.5, sideG(0, 0, 1, t, { rec: 0.5, red: 0.7, fringe: 1 })), 20) + tag("بدري!", 470, 960, nk(u, 22, "بدري"), "#567a2c", 48);
  var v = u - b; return fol(t, { gl: [0.5, 0.5, 1, 0.5, 0.5].map(function (x) { return x * (0.75 + 0.25 * Math.sin(t * 5)); }), red: 0.3 * (1 - ease(v / 1)) }) + heart(330, 960, 1.5 + 0.12 * Math.sin(t * 7), REDG) + tag("البصيلة لسه عايشة", 320, 235, v / 0.3, "#567a2c", 40);
});
