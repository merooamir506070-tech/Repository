// ── المشاهد ──
// 0: مبلول مرتب → ناشف هايش
shot(0, camMove([320, 560, 1.06], [320, 540, 1.0]), function (u, d, t) {
  var c = cue(0, "ينشف") - 0.35, k = ease((u - c) / 1.0), s = paper() + backHead(320, 720, 1.18, t, { wet: 1, frizz: k });
  if (k < 0.3) s += sparkle(320, 500, t, ease(u / 0.6), 6, 210);
  return s + clockS(530, 190, 70, ease((u - c + 0.2) / 1.2) * 6.283, (u - c + 0.4) / 0.3) + tag("مبلول", 130, 180, k > 0.4 ? 0 : (u - cue(0, "وهو")) / 0.3, BLUE, 40) + tag("ناشف", 130, 180, (u - c - 0.5) / 0.3, ORANGE, 40);
});
// 1: نفس الراس نصين
shot(1, camPush(320, 540, 1.0, 1.05), function (u, d, t) {
  var c = cue(1, "إيه") - 0.1;
  var s = paper() + clipD("M320 -200 L1200 -200 L1200 1400 L320 1400 Z", backHead(320, 720, 1.18, t, { wet: 1 })) + clipD("M320 -200 L-600 -200 L-600 1400 L320 1400 Z", backHead(320, 720, 1.18, t, { frizz: 1 })) + line(320, 100, 320, 1100, INK, 9) + line(320, 100, 320, 1100, "#f8f2e4", 4.5);
  return s + tag("قبل", 510, 940, (u - 0.2) / 0.3, BLUE, 40) + tag("بعد", 130, 940, (u - 0.5) / 0.3, ORANGE, 40) + qMark(320, 330, (u - c) / 0.35, t, 1.2) + clockS(320, 160, 74, u * 2.3, (u - 0.6) / 0.3);
});
// 2: جوه خصلة مبلولة
shot(2, camMove([320, 440, 1.0], [320, 540, 1.14]), function (u, d, t) {
  var s = paper() + bigLock(320, 40, 880, 92, t, { wet: 1, col: "#4a3230", hi: "#9fb9c9" });
  for (var i = 0; i < 5; i++) { var p = (t * 0.35 + i / 5) % 1; s += dropS(320 + Math.sin(i * 2.4) * 96, 160 + p * 700, 0.4, WATERL); }
  return s + tag("المية", 505, 470, (u - cue(2, "المية")) / 0.3, BLUE, 34);
});
// 3: المية بتشد الشعرات على بعض
shot(3, camPush(320, 540, 0.98, 1.08), function (u, d, t) {
  var a = cue(3, "فبتشد") - 0.3, k = ease((u - a) / 1.5), s = paper() + strands7(320, 550, 1.1, t, { k: 0.12 * ease(u / 1.4) + 0.88 * k, wet: 1 });
  if (u > a && k < 0.98) for (var i = 0; i < 6; i++) { var b = i * 1.047 + 0.5; s += arrow(320 + Math.cos(b) * 345, 550 + Math.sin(b) * 345, 320 + Math.cos(b) * 270, 550 + Math.sin(b) * 270, ORANGE, 7); }
  return s + tag("مية", 130, 200, (u - 0.3) / 0.3, BLUE, 38) + tag("شعرة", 510, 200, (u - cue(3, "شعرة") + 0.3) / 0.3, "#7d523a", 38) + tag("بتشدّهم لبعض", 320, 930, (u - a - 0.8) / 0.3, ORANGE, 38);
});
// 4: شعرات متفرقة تتلم خصلة
shot(4, camPush(320, 540, 1.0, 1.05), function (u, d, t) {
  var a = cue(4, "بيتجمع") - 0.1, k = ease((u - a) / 1.3), s = paper() + bigLock(320, 60, 820, 88, t, { frizz: 1 - k, wet: k });
  if (k < 0.95) [300, 480, 660].forEach(function (y) { s += arrow(40, y, 120, y, ORANGE, 7, ease(u / 0.4)) + arrow(600, y, 520, y, ORANGE, 7, ease(u / 0.4)); });
  var b = cue(4, "تلف"); if (u > b) { var p = ease((u - b) / 0.8); s += P_("M470 620 C580 600 580 500 470 480", ORANGE, 8, ' stroke-dasharray="' + f(260 * p) + ' 400"') + (p > 0.9 ? arrow(500, 487, 462, 478, ORANGE, 8) : ""); }
  return s + tag("خصلة واحدة", 320, 960, (u - cue(4, "خصل،")) / 0.3, OLIVE, 40);
});
// 5: المية تقيلة بتنزّل الشعر
shot(5, camMove([320, 520, 1.0], [320, 580, 1.05]), function (u, d, t) {
  var k = ease((u - 0.8) / 1.2), n = cue(5, "وتمنعه"), s = paper();
  if (u > n - 0.1) s += op(ease((u - n + 0.1) / 0.4), '<ellipse cx="320" cy="490" rx="262" ry="258" fill="none" stroke="' + ORANGE + '" stroke-width="5" stroke-dasharray="16 13"/>');
  s += backHead(320, 720, 1.18, t, { wet: 1, down: k });
  s += arrow(84, 420, 84, 420 + 230 * k, BLUE, 11, k > 0.02 ? 1 : 0) + arrow(556, 420, 556, 420 + 230 * k, BLUE, 11, k > 0.02 ? 1 : 0);
  return s + tag("المية بتتقّله", 320, 170, (u - 0.4) / 0.3, u > n ? BLUE : BLUE, 38) + xMark(520, 270, 0.6, (u - cue(5, "ينفش") + 0.1) / 0.3);
});
// 6: قدام المراية
shot(6, camPush(320, 540, 1.0, 1.07), function (u, d, t) {
  var c = cue(6, "هو") - 0.1, s = paper() + R(-600, 900, 1840, 300, "#dcc9a6", 3) + mirrorG(320, 520, girlF(320, 510, 1.14, t, { wet: 1, look: Math.sin(t * 1.4) * 0.6 }));
  s += R(120, 872, 400, 34, "#f8f2e4", 3, 8) + R(150, 800, 44, 74, WATERL, 2.6, 8) + R(156, 780, 32, 22, BLUE, 2.4, 4) + R(446, 816, 56, 58, CORAL, 2.6, 8);
  s += steam(120, 420, t, 0.8, 3, 130) + steam(540, 420, t + 0.4, 0.8, 3, 130);
  if (u > c) s += sparkle(320, 440, t, ease((u - c) / 0.4), 8, 220);
  return s + bubble("هو ده شعري!", 320, 172, (u - c) / 0.3, 42, 0);
});
// 7: المية بتتبخر
shot(7, camPush(320, 540, 1.0, 1.05), function (u, d, t) {
  var a = cue(7, "تتبخر"), v = 1 - ease((u - a + 0.5) / 2.2), s = paper() + bigLock(260, 60, 820, 86, t, { wet: v, frizz: 0.28 * (1 - v) });
  s += steam(260, 380, t, u > 0.3 ? 1 : 0, 6, 320) + steam(260, 700, t + 0.5, u > 0.3 ? 1 : 0, 5, 340) + gauge(530, 180, Math.max(0.02, v), "المية");
  return s + inset(505, 740, 118, strands7(0, 0, 0.44, t, { k: 1 - 0.45 * (1 - v), wet: v }), (u - cue(7, "والغرا")) / 0.3) + tag("الغرا بيختفي", 320, 960, (u - cue(7, "بيختفي") + 0.2) / 0.3, ORANGE, 38);
});
// 8: كل شعرة لوحدها
shot(8, camPush(320, 540, 1.04, 1.0), function (u, d, t) {
  var k = 0.28 + 0.72 * ease(u / 1.3), s = paper() + bigLock(320, 60, 820, 86, t, { frizz: k });
  [[190, 330, 70, 270], [450, 420, 575, 360], [180, 620, 55, 660], [460, 720, 590, 790]].forEach(function (q, i) { s += arrow(q[0], q[1], q[2], q[3], ORANGE, 8, ease((u - 0.3 - i * 0.18) / 0.4)); });
  return s + tag("كل واحدة على مزاجها", 320, 970, (u - cue(8, "وتلف")) / 0.3, ORANGE, 36);
});
// 9: ناعم ولا كيرلي
shot(9, camPush(320, 540, 1.0, 1.05), function (u, d, t) {
  var s = paper() + clipD("M322 -200 L1200 -200 L1200 1400 L322 1400 Z", backHead(484, 700, 0.74, t, { straight: 1 })) + clipD("M318 -200 L-600 -200 L-600 1400 L318 1400 Z", backHead(156, 700, 0.74, t, { frizz: 1, big: 0.98 })) + line(320, 100, 320, 1100, INK, 4, ' stroke-dasharray="12 10"');
  return s + tag("ناعم", 484, 270, (u - 0.2) / 0.3, OLIVE, 38) + tag("كيرلي", 156, 270, (u - 0.5) / 0.3, ORANGE, 38) + qMark(320, 420, (u - 0.7) / 0.35, t, 1.1);
});
// 10: شعرات مفرودة بترص
shot(10, camPush(320, 540, 1.0, 1.05), function (u, d, t) {
  var a = cue(10, "فالشعرات") - 0.2, k = ease((u - a) / 1.3), s = paper();
  for (var i = 0; i < 9; i++) { var o = i - 4, x = 320 + o * lerp(58, 30, k), y = lerp(-120 + 160 * hsh(i), 0, k) * 0.6, sw = Math.sin(t * 1.4 + i * 0.4 * (1 - k)) * 8; s += tube([[x + (1 - k) * (hsh(i + 3) - 0.5) * 60, 160 + y], [x + sw * 0.4, 440], [x + sw * 0.8, 660], [x + sw, 880 + y * 0.4]], 22, i % 2 ? DRYH : "#97694a") + P_("M" + f(x - 5 + sw * 0.5) + " 420 L" + f(x - 5 + sw * 0.8) + " 640", DRYL, 3.4); }
  if (k < 0.9 && u > a) s += arrow(70, 540, 140, 540, ORANGE, 8) + arrow(570, 540, 500, 540, ORANGE, 8);
  return s + tag("مفرود", 520, 100, (u - cue(10, "مفرود،")) / 0.3, OLIVE, 38) + check(530, 860, (u - cue(10, "بسهولة.")) / 0.3) + tag("جنب بعض", 320, 970, (u - cue(10, "جنب")) / 0.3, OLIVE, 38);
});
// 11: لفات مختلفة مش راكبة
shot(11, camPush(320, 540, 1.0, 1.05), function (u, d, t) {
  var a = cue(11, "فصعب") - 0.2, s = paper(), C = [[DRYH, 38, 170, 0], ["#a87755", 24, 96, 1.6], ["#5c3a2a", 50, 250, 3.0], ["#c08a5c", 18, 62, 0.6]], b = u > a ? Math.abs(Math.sin((u - a) * 4.2)) : 1, near = u > a ? lerp(92, 132, b) : 142;
  C.forEach(function (c, i) { var P = [], x = 320 + (i - 1.5) * near; for (var q = 0; q <= 60; q++) { var y = 150 + q * 12; P.push([x + Math.sin((y - 150) / c[2] * 6.283 + c[3]) * c[1] * ease(q / 5) + Math.sin(t * 1.5 + i) * 5 * q / 60, y]); } P = P.slice(0, 2 + Math.round(59 * ease((u - i * 0.15) / 0.8))); s += tube(P, 20, c[0]) + P_(smooth(P.map(function (p) { return [p[0] - 4, p[1]]; })), "#dcae84", 3, ' opacity=".6"'); });
  if (u > a && b < 0.45) s += [[250, 380], [330, 560], [410, 720]].map(function (q) { return star(q[0], q[1], 34, "#f2c14e", t * 40); }).join("");
  return s + tag("كل واحدة لفّتها غير", 320, 970, (u - cue(11, "ليها")) / 0.3, ORANGE, 36) + xMark(320, 520, 1.5, (u - cue(11, "يركبوا")) / 0.3);
});
// 12 و13: زيت الفروة على رسمة واحدة
function STR() { return [[180, 190], [180, 900]]; }
var COILP = (function () { var P = [[450, 190], [450, 260]]; for (var i = 1; i <= 84; i++) P.push([450 + Math.sin(i / 84 * 6.283 * 5) * 82, 260 + i / 84 * 640]); return P; })();
function oilS(t, o) {
  var s = paper() + tube(STR(), 24, DRYH) + tube(COILP, 24, o.dry ? mix(DRYH, "#c9a988", 0.75 * o.dry) : DRYH);
  s += shape("M20 60 L620 60 L620 236 Q560 252 500 238 Q400 254 320 240 Q200 256 120 238 Q60 250 20 236 Z", BRSK, true, 3) + shape("M20 60 L620 60 L620 110 L20 110 Z", BRSD, false, 2.4) + R(166, 70, 28, 176, DRYD, 2.6, 8) + R(436, 70, 28, 176, DRYD, 2.6, 8);
  s += shape("M194 170 C236 130 268 160 256 190 C244 218 210 206 194 196 Z", "#efc75e", true, 2.6) + shape("M436 170 C394 130 362 160 374 190 C386 218 420 206 436 196 Z", "#efc75e", true, 2.6);
  if (o.k > 0) for (var i = 0; i < 7; i++) { var p = (t * 0.42 + i / 7) % 1; s += G(180 + (i % 2 ? 9 : -9), 230 + p * 660, 1, circle(0, 0, 11, "#f3cf5f", false, 2.2)); var q = ((t * 0.13 + i / 7) % 1) * 0.3; var z = along(COILP, 0.09 + q); s += circle(z[0], z[1], 11, "#f3cf5f", false, 2.2); }
  return s;
}
shot(12, camPush(320, 540, 1.0, 1.04), function (u, d, t) {
  var b = cue(12, "لكن");
  var s = oilS(t, { k: 1 }) + op(ease((u - 0.2) / 0.3), line(238, 184, 285, 310, INK, 2.6)) + tag("زيت", 288, 330, (u - 0.3) / 0.3, "#a87412", 32);
  s += arrow(90, 380, 90, 380 + 330 * ease((u - cue(12, "المفرودة")) / 0.7), OLIVE, 9, u > cue(12, "المفرودة") ? 1 : 0);
  return s + check(100, 830, (u - cue(12, "بسهولة،")) / 0.3) + (u > b ? ring(450, 440, 118, t, ease((u - b) / 0.6)) : "") + tag("بيتوه في اللفات", 400, 965, (u - cue(12, "بيتوه")) / 0.3, ORANGE, 36);
});
shot(13, camMove([320, 540, 1.04], [430, 740, 1.65]), function (u, d, t) {
  var k = ease((u - 0.2) / 0.9), s = oilS(t, { k: 1, dry: k }), e = COILP[COILP.length - 1];
  s += op(k, P_("M" + f(e[0]) + " " + f(e[1]) + " l-16 34 M" + f(e[0]) + " " + f(e[1]) + " l4 40 M" + f(e[0]) + " " + f(e[1]) + " l24 30", INK, 9) + P_("M" + f(e[0]) + " " + f(e[1]) + " l-16 34 M" + f(e[0]) + " " + f(e[1]) + " l4 40 M" + f(e[0]) + " " + f(e[1]) + " l24 30", "#c9a988", 5));
  for (var i = 0; i < 7; i++) { var z = along(COILP, 0.62 + i * 0.05); s += op(k, P_("M" + f(z[0] - 9) + " " + f(z[1] - 4) + " l8 5 l-3 6 l12 3", INK, 2.4)); }
  return s + pbub(300, 700, (u - cue(13, "وعطشانة.") + 0.2) / 0.3, dropS(0, 0, 1.5, "#f8f2e4") + xMark(0, 0, 0.42, 1)) + tag("ناشفة", 440, 1000, (u - cue(13, "ناشفة")) / 0.3, ORANGE, 30);
});
// 14: قشور مقفولة
function fish(x, y, s, t) { var g = shape("M70 0 L120 -44 L110 0 L120 44 Z", BLUE, true, 2.8) + shape("M-100 0 C-60 -66 40 -62 80 0 C40 62 -60 66 -100 0 Z", "#8db3c9", false, 3), d = ""; for (var r = -2; r <= 2; r++) for (var c = 0; c < 5; c++) d += "M" + (-32 + c * 21 + (r & 1 ? 10 : 0)) + " " + (r * 17 - 9) + " q-15 9 0 18 "; return G(x, y, s, g + clipD("M-100 0 C-60 -66 40 -62 80 0 C40 62 -60 66 -100 0 Z", P_(d, INK, 2.2)) + circle(-68, -9, 7, "#fff", false, 2.2) + circle(-69, -9, 3, INK, false, 0), Math.sin(t * 3) * 5); }
shot(14, camMove([320, 540, 0.96], [320, 540, 1.1]), function (u, d, t) {
  var z = ease((u - cue(14, "قربنا") + 0.2) / 1.4), s = paper() + shaft(320, 540, lerp(0.09, 1, z), t, { rot: 16 });
  if (z < 0.6) s += op(1 - z * 1.7, circle(320, 540, lerp(100, 420, z), "none", false, 9) + line(390, 612, 500, 730, INK, 20));
  if (z > 0.9) { var sx = wrap(t * 260, -300, 900); s += '<rect x="' + f(sx) + '" y="-100" width="60" height="1300" fill="#fff" opacity=".16" transform="rotate(16 320 540)"/>'; }
  return s + tag("قشور", 130, 190, (u - cue(14, "بقشور")) / 0.3, OLIVE, 42) + pbub(462, 850, (u - cue(14, "زي") - 0.1) / 0.3, circle(5, 6, 130, INK, false, 0) + circle(0, 0, 130, "#f8f2e4", false, 3) + fish(-6, 0, 0.95, t));
});
// 15: القشور بتترفع
shot(15, camMove([320, 540, 1.1], [350, 540, 1.22]), function (u, d, t) {
  var a = cue(15, "بتترفع"), s = paper() + shaft(320, 540, 1, t, { rot: 16, lift: 0.15 * ease(u / 1.2) + 0.85 * ease((u - a + 0.5) / 1.2) });
  return s + tag("القشور اترفعت", 320, 230, (u - a) / 0.3, ORANGE, 36) + tag("سطح خشن", 330, 880, (u - cue(15, "خشن.") + 0.2) / 0.3, ORANGE, 38);
});
// 16: الرطوبة تدخل والشعرة تتنفخ، وبعدها الهيشان
shot(16, camPush(320, 540, 1.0, 1.06), function (u, d, t) {
  var b = cue(16, "وتتلوي") - 0.1, c = cue(16, "وده") - 0.1, s = paper();
  if (u < b) { var sw = ease((u - cue(16, "فتتنفخ") + 0.2) / 0.9); s += shaft(320, 540, 0.92, t, { rot: 16, lift: 0.9, swell: sw });
    for (var i = 0; i < 22; i++) { var p = (t * 0.55 + hsh(i)) % 1, sd = i % 2 ? 1 : -1, y = 130 + hsh(i + 9) * 800, xe = 320 - (y - 540) * 0.28 + sd * 90; s += op(Math.min(1, (1 - p) * 3), dropS(lerp(320 + sd * 400, xe, p), y, 0.48, WATER)); }
    if (sw > 0.05) s += arrow(210, 560, 80, 590, ORANGE, 11, sw) + arrow(430, 520, 560, 490, ORANGE, 11, sw);
    return s + tag("رطوبة الهوا", 320, 180, (u - cue(16, "الرطوبة")) / 0.3, BLUE, 40); }
  s += backHead(320, 760, 1.12, t, { frizz: 0.6 + 0.4 * ease((u - b) / 0.6), big: 1.32 });
  return s + tag("الهيشان", 320, 170, (u - c - 0.15) / 0.3, ORANGE, 56);
});
// 17: الفوطة والمشط
shot(17, camPush(320, 540, 1.0, 1.05), function (u, d, t) {
  var b = cue(17, "أو") - 0.05, c = cue(17, "إنت") - 0.1, s = paper();
  if (u < b) { s += backHead(320, 740, 1.15, t, { frizz: 0.42 * ease((u - 0.4) / 1.0) }); s += handR(500 + Math.sin(t * 13) * 14, 480, 0.9, 8, "flat"); return s + towelS(410 + Math.sin(t * 13) * 26, 500 + Math.cos(t * 13) * 12, 1.05, 8 + Math.sin(t * 13) * 5) + xMark(410, 500, 1.1, (u - cue(17, "بالفوطة") - 0.15) / 0.25); }
  if (u < c) { var y = lerp(270, 700, ((u - b) * 0.75) % 1); return s + bigLock(290, 60, 820, 86, t, { frizz: 0.3 + 0.5 * ease((u - b) / 1.1) }) + comb(300, y, 1.25, 0) + handR(430, y - 10, 0.85, 4, "flat") + tag("وهو ناشف", 320, 180, (u - b - 0.2) / 0.3, ORANGE, 38) + xMark(520, 820, 0.8, (u - cue(17, "ناشف،") + 0.1) / 0.25); }
  return s + bigLock(290, 60, 820, 86, t, { frizz: 0.7 + 0.3 * ease((u - c) / 0.6) }) + handR(400 + Math.sin(t * 6) * 12, 520, 1, 6, "flat") + tag("بتفك الخصلة بإيدك", 320, 970, (u - c - 0.3) / 0.3, ORANGE, 36);
});
// 18: كريم على خصلة مبلولة
shot(18, camPush(320, 540, 1.0, 1.05), function (u, d, t) {
  var a = cue(18, "الكريم") - 0.2, b = cue(18, "والشعر"), k = ease((u - a - 0.2) / 1.4), y = lerp(260, 720, 0.5 + 0.5 * Math.sin((u - a) * 1.9 - 1.5)), s = paper() + bigLock(250, 60, 800, 86, t, { wet: 1, col: "#4a3230", hi: "#9fb9c9" });
  var D = ""; for (var i = 0; i < 24; i++) { var yy = 120 + hsh(i) * 680; if ((yy - 100) / 700 < k) D += "M" + f(190 + hsh(i + 7) * 110) + " " + f(yy) + " q14 24 4 " + f(40 + hsh(i + 2) * 30) + " "; } if (D) s += P_(D, INK, 11) + P_(D, "#fffaf0", 7.5);
  for (i = 0; i < 3; i++) { var p = (t * 0.8 + i / 3) % 1; s += op(1 - p * 0.6, dropS(276, 880 + p * 130, 0.5, WATER)); }
  if (u > a) s += handR(lerp(700, 350, ease((u - a) / 0.5)), y, 0.95, 5, "flat");
  return s + pbub(520, 230, (u - a) / 0.3, cream(0, 0, 0.8, 8)) + tag("لسه مبلول", 440, 900, (u - b) / 0.3, BLUE, 40) + check(565, 790, (u - cue(18, "مبلول.")) / 0.3);
});
// 19: الجل قالب
shot(19, camPush(320, 540, 1.0, 1.06), function (u, d, t) {
  var b = cue(19, "زي") - 0.1, e = cue(19, "تمشي.") - 0.6, s = paper();
  if (u < b) return s + strands7(320, 560, 1.25, t, { k: 1, gel: ease(u / 0.8) }) + label(470, 420, 520, 250, "الجل", "#b98414", ease((u - 0.3) / 0.5), 32) + steam(320, 400, t, ease((u - 0.6) / 0.4), 5, 300);
  s += bigLock(280, 60, 820, 86, t, { gel: 1 });
  if (u > e - 0.6) s += steam(280, 420, t, 1, 5, 340) + steam(280, 760, t + 0.4, 1, 5, 340);
  s += P_("M112 90 L92 90 L92 890 L112 890 M448 90 L468 90 L468 890 L448 890", ORANGE, 7, ' opacity="' + f(ease((u - cue(19, "يمسكها")) / 0.4)) + '"');
  return s + tag("قالب خفيف", 320, 975, (u - b) / 0.3, "#a87412", 42) + inset(530, 240, 82, strands7(0, 0, 0.42, t, { k: 1, gel: 1 }), (u - b - 0.2) / 0.3);
});
// 20: تيشيرت قطن، وماتلمسوش
shot(20, camPush(320, 540, 1.0, 1.05), function (u, d, t) {
  var b = cue(20, "وسيبه") - 0.1, s = paper();
  if (u < b) { var pr = Math.sin(t * 3.4); s += backHead(320, 740, 1.15, t, { wet: 1 }); return s + handR(470, 640 + pr * 12, 0.9, -6, "flat") + G(390, 640 + pr * 14, 1, teeS(0, 0, 1, 0)) + arrow(170, 860 + pr * 10, 170, 740 + pr * 10, OLIVE, 11) + tag("اضغط بس", 320, 180, (u - cue(20, "بالضغط")) / 0.3, OLIVE, 42) + check(540, 210, (u - cue(20, "قطن،")) / 0.3); }
  var c = cue(20, "تلمسه"), p = ease((u - b) / (LN[20].end - LN[20].start - b)), A = p * 6.28, hx = 520 + 14 * Math.sin(t * 3);
  s += bigLock(250, 60, 820, 86, t, { gel: 0.9 }) + handR(hx, 600, 0.95, 3, "point");
  s += circle(520, 220, 70, "none", false, 0) + '<circle cx="520" cy="220" r="66" fill="#f8f2e4" stroke="' + INK + '" stroke-width="24"/><circle cx="520" cy="220" r="66" fill="none" stroke="' + PUTTY + '" stroke-width="17"/><circle cx="520" cy="220" r="66" fill="none" stroke="' + OLIVE + '" stroke-width="17" stroke-dasharray="' + f(A * 66) + ' 600" transform="rotate(-90 520 220)"/>' + T("بينشف", 520, 345, 34, INK, 900);
  return s + xMark(545, 610, 0.85, (u - c + 0.1) / 0.3) + tag("ماتلمسوش", 320, 975, (u - c) / 0.3, ORANGE, 42);
});
// 21: جهاز العالم السويسري
shot(21, camMove([320, 540, 1.0], [330, 540, 1.05]), function (u, d, t) {
  var a = cue(21, "عالم") - 0.2, b = cue(21, "جهاز") - 0.2, e = cue(21, "بشعرة") - 0.1, s = floorR(t);
  if (u < a) { var w = ease(u / (a * 0.9)); return paper() + R(90, 300, 460, 480, INK, 0, 18) + R(82, 290, 460, 480, "#f8f2e4", 3.4, 18) + R(82, 290, 460, 110, CORAL, 3.4, 18) + T("السنة", 312, 364, 52, "#fff", 900) + T(ar(Math.round(lerp(2026, 1783, w))), 312, 640, 170, INK, 900) + P_("M150 860 C260 920 400 920 500 860", ORANGE, 9) + arrow(170, 872, 146, 854, ORANGE, 9) + [180, 440].map(function (x) { return circle(x, 292, 14, METALD, false, 3); }).join(""); }
  s += sci(u > b ? lerp(320, 180, ease((u - b) / 0.6)) : 320, 560, u > b ? lerp(1.2, 0.94, ease((u - b) / 0.6)) : 1.2, t);
  if (u > b) s += op(ease((u - b) / 0.3), hygro(lerp(800, 470, ease((u - b) / 0.6)), 620, 0.92, t, 0.5 + 0.35 * Math.sin(t * 1.6)));
  return s + tag("سنة ١٧٨٣", 320, 170, u > e ? 0 : (u - a - 0.2) / 0.3, BLUE, 40) + (u > e ? ring(461, 480, 70, t, ease((u - e) / 0.5)) + tag("شعرة بني آدم!", 320, 170, (u - e) / 0.3, ORANGE, 44) : "");
});
// 22: تطول وتقصر
shot(22, camPush(320, 540, 1.0, 1.04), function (u, d, t) {
  var a = cue(22, "وتقصر") - 0.2, b = cue(22, "يعني") - 0.1, h = ease((u - 0.3) / 1.0) * (1 - ease((u - a) / 0.9)), s;
  if (u < b) { s = floorR(t) + hygro(320, 610, 1.0, t, h) + tag("رطوبة", 550, 860, 1, BLUE, 28) + tag("جفاف", 92, 860, 1, ORANGE, 28);
    return s + (u < a ? cloudW(150, 220, 1, t) : sunS(520, 210, 58, t)) + (u < a ? tag("تطول", 500, 440, (u - 0.5) / 0.3, BLUE, 44) + arrow(400, 340, 400, 600, BLUE, 11, ease((u - 0.4) / 0.6)) : tag("تقصر", 140, 440, (u - a - 0.2) / 0.3, ORANGE, 44) + arrow(400, 600, 400, 340, ORANGE, 11, ease((u - a) / 0.6))); }
  var p = 0.5 + 0.5 * Math.sin((u - b) * 2.6 - 1.5); s = paper() + girlF(320, 560, 1.5, t, { look: lerp(-1, 1, p) }) + cloudW(120, 200, 0.85, t) + sunS(530, 200, 50, t);
  return s + tag("بيحس بالجو", 320, 980, (u - cue(22, "بيحس")) / 0.3, OLIVE, 46);
});
// 23: مشهد المتابعة
shot(23, camMove([320, 540, 1.0], [320, 530, 1.05]), function (u, d, t) {
  var lk = cue(23, "لايك") - 0.15, tap = cue(23, "وتابعنا") + 0.15, pr = u > tap, s = paper() + pageCard(t, pr, pop((u - 0.05) / 0.35)), hp = ease((u - tap + 0.6) / 0.5) - ease((u - tap - 0.3) / 0.6), hx = lerp(620, 470, hp), hy = lerp(900, 670, hp) + (Math.abs(u - tap) < 0.1 ? 8 : 0);
  if (hp > 0.01) s += G(hx, hy, 1.1, shape("M0 0 L-8 -60 C-10 -76 8 -78 10 -62 L14 -20 L18 -30 C22 -44 38 -40 36 -26 L40 -30 C46 -42 60 -36 58 -22 L62 -24 C68 -34 82 -28 80 -14 L74 40 C70 60 54 70 34 70 L12 70 C0 60 -6 40 0 0 Z", SKINB, false, 2.4), -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap) / 0.3), 6, 170);
  s += likeIcon(130, 890, (u - lk) / 0.3, t);
  for (var i = 0; i < 3; i++) { var q = wrap(t * 0.7 + i / 3, 0, 1); s += op(ease((u - lk) / 0.3) * (1 - q), heart(130 + (i - 1) * 40, 830 - q * 120, 0.5, "#e0424b")); }
  return s;
});
