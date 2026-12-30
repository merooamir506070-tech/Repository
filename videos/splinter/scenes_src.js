// ══ المشاهد (نفس ترتيب script.txt) ══
// 0: فكرة أول مشهدين من الفيديو المرجعي: الصباع على الخشب والشظية بتغرز، وبعدين الملقاط بيشدها فتتكسر
var S0 = { rot: 21, s: 1.12, tip: [418, 742], ang: 40 };   // سن الشظية على الترابيزة واتجاهها
function s0cut() { return cue(0, "واتكسرت") - 0.4; }
shot(0, function (u, d) { var c = s0cut(); if (u < c) { var k = ease(u / 0.8), q = ease((u - 0.95) / 0.6); return [lerp(lerp(330, 350, k), 380, q), lerp(lerp(560, 640, k), 520, q), lerp(lerp(1.0, 1.2, k), 1.3, q)]; } var v = u - c, z = ease((v - 0.75) / 1.2); return [lerp(320, 312, z), lerp(500, 540, z), lerp(1.0, 1.32, z)]; }, function (u, d, t) {
  var c = s0cut(), S;
  if (u < c) {
    // الحركة: يزحلق ناحية الشظية، يغرز، وبعدين يترفع وهي فيه
    var r0 = S0.rot * Math.PI / 180, a = S0.ang * Math.PI / 180, ex = -6, ey = 34, ox = S0.s * (ex * Math.cos(r0) - ey * Math.sin(r0)), oy = S0.s * (ex * Math.sin(r0) + ey * Math.cos(r0));
    var kx = ease(u / 0.72), dep = 52 * ease((u - 0.6) / 0.2), up = ease((u - 0.95) / 0.5), hx = S0.tip[0] - ox, hy = S0.tip[1] - oy;
    var fx = lerp(hx - 250, hx, kx) + dep * Math.cos(a), fy = lerp(hy - 50, hy, kx) + dep * Math.sin(a), rot = S0.rot;
    var jolt = u > 0.78 && u < 1.3 ? Math.sin(u * 60) * 6 * (1.3 - u) : 0; fx += 6 * up + jolt; fy -= 215 * up; rot = lerp(S0.rot, 2, up);
    S = plainW("#cfe2ea") + defsS() + woodT(430);
    S += '<ellipse cx="' + f(fx - 250) + '" cy="' + f(lerp(fy + 118, 812, up)) + '" rx="' + f(lerp(330, 280, up)) + '" ry="' + f(lerp(46, 34, up)) + '" fill="#3a2413" opacity="' + f(lerp(0.42, 0.24, up)) + '"/>';
    var red = clamp((u - 0.68) / 0.3), inS = u > 0.8;
    // بعد الغرز الشظية بتمشي مع الصباع
    if (!inS) S += '<ellipse cx="' + (S0.tip[0] + 62) + '" cy="' + (S0.tip[1] + 62) + '" rx="66" ry="9" fill="#3a2413" opacity=".35" transform="rotate(40 ' + (S0.tip[0] + 62) + ' ' + (S0.tip[1] + 62) + ')"/>' + splin(S0.tip[0], S0.tip[1], 1.12, S0.ang, 142, 30);
    else { var la = (S0.ang - S0.rot) * Math.PI / 180, dl = 52 / S0.s; S += G(fx, fy, S0.s, splin(ex - dl * Math.cos(la), ey - dl * Math.sin(la), 1, S0.ang - S0.rot, 142, 30), rot); }
    S += fingS(fx, fy, S0.s, rot, { red: red });
    if (inS) { var r1 = rot * Math.PI / 180, wx = fx + S0.s * (ex * Math.cos(r1) - ey * Math.sin(r1)), wy = fy + S0.s * (ex * Math.sin(r1) + ey * Math.cos(r1)); S += E(wx - 2, wy, 8, 12, "#c2382c", 2.6) + ouch(wx + 6, wy, 130, t, clamp((u - 0.78) / 0.1) * clamp((1.5 - u) / 0.3)); }
    return S;
  }
  var v = u - c, br = 0.85, gk = ease(v / 0.32), pull = clamp((v - 0.4) / (br - 0.4)), out = v - br, bx = 288, by = 512, A = -98, L = 262, W = 44, C = 158;
  var bump = out < 0 ? 16 * pull : 0, sh = out < 0 && pull > 0 ? Math.sin(t * 50) * 2.4 * pull : 0, fly = out > 0 ? 150 * ease(out / 0.6) : 0, ar = A * Math.PI / 180, tr = f(sh) + " " + f(-bump);
  var px = bx - 122 * Math.cos(ar), py = by - 122 * Math.sin(ar), gx = px + 226 * Math.cos(ar), gy = py + 226 * Math.sin(ar), S2;
  var see = clamp((out - 0.25) / 0.5);   // الجزء المدفون بيبان شفاف بعد الكسر
  var inn = see > 0 ? '<g opacity="' + f(0.9 * see) + '">' + glowC(px + 60 * Math.cos(ar), py + 60 * Math.sin(ar), 130 + 10 * Math.sin(t * 6), "gR", 0.9) + splin(px, py, 1, A, L, W, [0, C]) + '</g>' : "";
  S2 = plainW("#cfe2ea") + defsS() + '<circle cx="300" cy="380" r="430" fill="#e4f0f3"/>';
  S2 += '<g transform="translate(' + tr + ')">' + splin(px, py, 1, A, L, W, out > 0 ? [0, C] : null) + '</g>';
  if (out > 0) S2 += splin(px + 0.14 * fly, py - fly, 1, A, L, W, [C, L]);
  S2 += fingP(t, { bump: bump, red: 0.55 + 0.25 * Math.sin(t * 6), inn: inn });
  S2 += G(bx - 1, by - 3 - bump, 1, E(0, 0, 27, 9, "#a92c22", 3), -10) + '<g transform="translate(' + tr + ')">' + clipD("M200 " + (by - 2) + " H400 V200 H200 Z", splin(px, py, 1, A, L, W, out > 0 ? [0, C] : null)) + '</g>';
  S2 += tweezV(gx + sh + 0.14 * fly + 1 - 46 * (1 - gk), lerp(gy - 330, gy, gk) - bump - fly + 14, 1, -8, lerp(62, 27, ease((v - 0.16) / 0.2)));
  if (out > 0) { for (var i = 0; i < 7; i++) { var q = clamp(out / 0.55), an = -2.7 + i * 0.36; if (q < 1) S2 += splin(bx + Math.cos(an) * 170 * q, by - 40 + Math.sin(an) * 130 * q + 90 * q * q, 0.2, i * 70 + out * 400, 90, 34); } S2 += ouch(bx, by - 40, 150, t, clamp(out / 0.08) * clamp((0.7 - out) / 0.25)); }
  return S2;
});
// 1: راجل شايل لوح خشب، وفجأة شكّة
shot(1, function (u, d) { var a = cue(1, "وفجأة"), k = ease((u - a) / 0.5); return [lerp(320, 350, k), lerp(520, 560, k), lerp(0.98, 1.14, k)]; }, function (u, d, t) {
  var a = cue(1, "وفجأة") + 0.15, ow = u > a, j = ow ? Math.sin(t * 45) * 7 * clamp(1 - (u - a) / 0.6) : 0, k = clamp((u - a) / 0.25);
  var S = plainW("#e6dcc4") + [0, 1, 2, 3, 4].map(function (i) { return R(-60 + i * 160, -300, 118, 1500, i % 2 ? "#c99b67" : "#bd8c58", 3.4, 4) + P_("M" + (-30 + i * 160) + " -200 C" + (-10 + i * 160) + " 200 " + (-44 + i * 160) + " 600 " + (-20 + i * 160) + " 1100", TBD, 3); }).join("") + '<rect x="-900" y="-900" width="2440" height="2900" fill="#f3ead6" opacity=".45"/>';
  S += manK(320, 400, 1.02, t, { mood: ow ? "ow" : "calm", look: ow ? null : [6, 12] });
  S += G(j, 0, 1, plank(320, 800, -4) + grip(140, 806, 1.05) + grip(500, 786, 1.05));
  if (ow) S += glowC(455 + j, 742, 120, "gR", k) + splin(476 + j, 748, 0.95, -62, 130, 26) + E(476 + j, 746, 7, 5, "#a92c22", 2.4) + ouch(482, 716, 165, t, k);
  return S;
});
// 2: عدسة على الصباع: خط غامق رفيع تحت الجلد
shot(2, camMove([320, 640, 1.0], [320, 650, 1.12]), function (u, d, t) {
  var thin = function (z) { return '<g opacity=".8">' + splin(352, 742, z || 1, -118, 150, 13) + '</g>'; }, k = ease((u - 0.25) / 0.8), x = lerp(640, 318, k) + 8 * Math.sin(t * 1.6), y = lerp(960, 676, k) + 6 * Math.cos(t * 1.9);
  var F = fingP(t, { red: 0.3, inn: glowC(318, 676, 120, "gR", 0.5) + thin() }), S = plainW("#cfe2ea") + defsS() + '<circle cx="300" cy="420" r="430" fill="#e4f0f3"/>' + F;
  S += clipD("M" + f(x - 168) + " " + f(y) + " a168 168 0 1 0 336 0 a168 168 0 1 0 -336 0 Z", '<g transform="translate(' + f(x - 318 * 2.1) + ' ' + f(y - 676 * 2.1) + ') scale(2.1)">' + plainW("#cfe2ea") + F + '</g><circle cx="' + f(x) + '" cy="' + f(y) + '" r="168" fill="#fff" opacity=".12"/>') + magn(x, y, 168, t);
  return S;
});
// 3: الملقاط من الجنب بيشد وتتكسر
shot(3, function (u, d) { var b = cue(3, "تتكسر"), k = ease(u / 1.4), z = ease((u - b + 0.1) / 0.3); return [lerp(300, 330, k), 540, lerp(1.0, 1.16, k) + 0.06 * z]; }, function (u, d, t) {
  var gr = cue(3, "تمسك"), pl = cue(3, "وتشد،"), b = cue(3, "تتكسر") + 0.05, k = ease((u - 0.1) / (gr)), cl = ease((u - gr) / 0.3), p = clamp((u - pl) / (b - pl)), out = u - b, fly = out > 0 ? 90 * ease(out / 0.35) : 0;
  var fx = 250, fy = 520, px = out < 0 ? 18 * p : 0, sh = out < 0 && p > 0 ? Math.sin(t * 48) * 2.6 * p : 0, ex = fx - 6, ey = fy + 36, L = 270, C = 172, sx = ex - 110 + px + sh, A = 4;
  var S = plainW("#dfe9e0") + defsS() + '<circle cx="330" cy="520" r="360" fill="#eef4ec"/>';
  S += splin(sx, ey - 8, 1, A, L, 44, out > 0 ? [0, C] : null) + fingS(fx, fy, 1.15, 3, { red: 0.4 + 0.5 * p });
  S += E(ex + 4, ey, 9, 21, "#a92c22", 3) + clipD("M" + (ex + 4) + " 0 H1200 V1200 H" + (ex + 4) + " Z", splin(sx, ey - 8, 1, A, L, 44, out > 0 ? [0, C] : null));
  if (out > 0) S += splin(sx + fly, ey - 8 - fly * 0.35, 1, A - 12 * ease(out / 0.4), L, 44, [C, L]);
  var tx = lerp(640, sx + 236, k) + fly, ty = lerp(ey - 120, ey + 9, k) - fly * 0.72;
  S += tweezH(tx, ty, out > 0 ? -12 * ease(out / 0.4) : lerp(-14, A, k), lerp(56, 26, cl), 190);
  if (out > 0) { S += ouch(sx + C + 6, ey, 140, t, clamp(out / 0.07) * clamp((0.75 - out) / 0.25)) + tag("طَق!", 330, 300, out / 0.25, RED_, 72); }
  return S;
});
// 4: الطرف في الإيد، والباقي مدفون
shot(4, function (u, d) { var c = cue(4, "والباقي") - 0.1; if (u < c) return [320, 560, lerp(1.0, 1.08, u / c)]; var k = ease((u - c) / 0.9); return [320, lerp(560, 610, k), lerp(1.0, 1.35, k)]; }, function (u, d, t) {
  var c = cue(4, "والباقي") - 0.1; if (u < c) { var q = ease(u / 0.35), y = lerp(120, 664, q) - 40 * Math.abs(Math.sin(clamp((u - 0.35) / 0.4) * 3.14)) * (u > 0.35 ? 1 : 0); return plainW("#dfe9e0") + handO(330, 660, 1.25, t, {}) + E(340, 706, 96, 16, "#7a4a30", 0, ' opacity=".35"') + splin(200, y + 30, 1.5, -10, 262, 44, [158, 262]).replace("translate(200", "translate(20"); }
  var v = u - c, g = clamp(v / 0.4);
  return plainW("#cfe2ea") + defsS() + '<circle cx="300" cy="380" r="430" fill="#e4f0f3"/>' + fingP(t, { red: 0.7, inn: '<g opacity="' + f(g) + '">' + glowC(302, 580, 170 + 14 * Math.sin(t * 7), "gR", 0.9) + splin(318, 690, 1, -98, 190, 46) + '</g>' }) + E(290, 505, 24, 8, "#a92c22", 3) + tag("لسه جوه!", 330, 400, (u - cue(4, "مدفون")) / 0.3, RED_, 46);
});
// 5: الخلايا مستغربة
shot(5, function (u, d) { var k = ease(u / 0.9); return [320, lerp(470, 600, k), lerp(1.55, 1.04, k)]; }, function (u, d, t) {
  return secP(t, { deep: 1, eyes: ease((u - 0.2) / 0.8), red: 0.15 }) + qMark(160, 270, nk(u, 5, "إيه"), t, 1.15) + qMark(480, 270, nk(u, 5, "مش"), t + 1, 1.15);
});
// 6: شظية قريبة من السطح
shot(6, camMove([320, 560, 1.0], [320, 470, 1.18]), function (u, d, t) {
  var p = clamp((u - cue(6, "الطبقة")) / 0.3) * (0.6 + 0.4 * Math.sin(t * 5));
  return secP(t, { shal: { k: 0 } }) + op(p, '<rect x="-200" y="' + (SS - 14) + '" width="1040" height="84" fill="#ffd24a" opacity=".32"/>' + P_("M-200 " + (SS - 14) + " H840 M-200 " + (SS + 70) + " H840", ORANGE, 5, ' stroke-dasharray="18 12"')) + tag("أول طبقة", 320, 250, nk(u, 6, "فوق"), ORANGE, 42) + check(320, 640, nk(u, 6, "بسيط.")) ;
});
// 7: جلد ميت بيقشر ويتجدد
shot(7, camMove([320, 400, 1.3], [320, 400, 1.42]), function (u, d, t) {
  var S = secP(t, { shal: { k: 0 }, flake: wrap(u / 2.6 + 0.05, 0, 1), rise: ease((u - cue(7, "بيتجدد")) / 0.3) }), i;
  for (i = 0; i < 9; i++) { var q = wrap(t * 0.32 + i / 9, 0, 1); S += op(Math.sin(q * 3.14), G(60 + ((i * 137) % 520) + 40 * Math.sin(q * 5 + i), 318 - 210 * q, 0.62, shape("M-50 2 C-30 -14 26 -12 50 -1 C34 12 -26 15 -50 2 Z", "#f3e0bd", false, 3.4), 60 * Math.sin(q * 6 + i))); }
  return S + tag("جلد ميت", 200, 200, nk(u, 7, "جلد"), "#a8741a", 38) + calW(445, 190, 0.78, "أسبوع", String(1 + Math.min(3, Math.floor(Math.max(0, u - cue(7, "كل")) / 0.28))).replace(/\d/, function (c) { return "٠١٢٣٤"[+c]; }), nk(u, 7, "كل"), 0);
});
// 8: الجلد الجديد بيزق الشظية لبره
shot(8, camMove([320, 560, 1.02], [320, 440, 1.2]), function (u, d, t) {
  var k = ease((u - cue(8, "يزق")) / 1.5), n = ease((u - cue(8, "الجديد")) / 0.4), S = secP(t, { shal: { k: k }, rise: n }), i;
  [120, 320, 520].forEach(function (x, i) { var q = 14 * Math.sin(t * 5 - i); S += op(0.95 * n, bigUp(x, 600 - q, 476 - q - 20 * k, 34, OLIVE)); });
  return S + tag("جلد جديد", 320, 690, nk(u, 8, "الجديد"), OLIVE, 40) + sparkle(270, 280, t, ease((u - cue(8, "السطح.")) / 0.3), 7, 170);
});
// 9: لو غرزت أعمق
shot(9, function (u, d) { var a = cue(9, "غرزت"), s = u > a + 0.3 && u < a + 0.8 ? Math.sin(u * 70) * 9 * (a + 0.8 - u) : 0, k = ease((u - a) / 0.6); return [320 + s, lerp(440, 590, k), lerp(1.12, 1.04, k)]; }, function (u, d, t) {
  var a = cue(9, "غرزت"), k = Math.pow(clamp((u - a) / 0.35), 2), z = nk(u, 9, "مفيش"), q = 10 * Math.sin(t * 5);
  return secP(t, { deep: lerp(0, 1, k), red: 0.35 * k }) + (z > 0 ? op(clamp(z), bigUp(484, 620 - q, 262 - q, 44, "#fff")) + noX(484, 452, 84, (u - cue(9, "ضمان")) / 0.3) : "");
});
// 10: أوعية وأعصاب ومناعة
shot(10, camMove([320, 640, 1.04], [320, 700, 1.16]), function (u, d, t) {
  var a = cue(10, "أوعية"), b = cue(10, "وأعصاب،"), c = cue(10, "مناعة"), S = secP(t, { deep: 1, red: 0.2, nerve: clamp((u - b) / 0.25) * (u < c ? 1 : 0.4), wide: 0.35 * clamp((u - a) / 0.3) * (0.5 + 0.5 * Math.sin(t * 8)) });
  [[120, 880], [540, 900], [230, 960]].forEach(function (p, i) { var k = pop((u - c + 0.15 - i * 0.12) / 0.35); if (k > 0) S += wbcF(p[0], p[1] - 14 * Math.abs(Math.sin(t * 5 + i)), 1.05 * k, t, i, "calm", i === 1 ? -4 : 4); });
  return S + tag("أوعية", 470, 985, (u - a) / 0.3 * (u < c - 0.1 ? 1 : 0), RED_, 40) + tag("أعصاب", 170, 760, (u - b) / 0.3 * (u < c + 0.1 ? 1 : 0), "#a8741a", 40);
});
// 11: المناعة لقت الخشب
shot(11, function (u, d) { var k = ease((u - 0.2) / 1.4); return [lerp(300, 330, k), lerp(680, 640, k), lerp(1.1, 1.32, k)]; }, function (u, d, t) {
  var a = cue(11, "الخشب،") - 0.1, al = u > a, k = ease(u / a), x = lerp(-60, 236, k), S = secP(t, { deep: 1, red: al ? 0.45 + 0.25 * Math.sin(t * 10) : 0.15, hot: al ? 0.6 : 0 });
  S += wbcF(x, 690 + 16 * Math.sin(t * 6) * (al ? 0.3 : 1), 1.75, t, 1, al ? "alert" : "calm", 6);
  if (al) S += pbub(236, 556, (u - a) / 0.25, circle(0, 0, 40, "#fff", false, 4) + T("!", 0, 24, 66, RED_, 900));
  return S + tag("جسم غريب!", 340, 330, nk(u, 11, "جسم"), RED_, 48) + (u > cue(11, "بتعتبره") ? bell(520, 600, 0.72, t, 1) : "");
});
// 12: توسيع، احمرار، ورم، وجع
shot(12, camMove([320, 640, 1.08], [320, 560, 1.0]), function (u, d, t) {
  var w = ease((u - cue(12, "بتوسع،") + 0.1) / 0.5), r = ease((u - cue(12, "بيحمر") + 0.1) / 0.4), b = ease((u - cue(12, "ويورم") + 0.1) / 0.5), p = clamp((u - cue(12, "ويوجعك.") + 0.1) / 0.2);
  var S = secP(t, { deep: 1, wide: w, red: 0.2 + 0.8 * r, bulge: 105 * b, nerve: p });
  if (w > 0 && b < 0.5) S += op(w * (1 - 2 * b), arrow(120, 850, 120, 800, "#fff", 9, 1) + arrow(120, 910, 120, 960, "#fff", 9, 1) + arrow(540, 850, 540, 800, "#fff", 9, 1) + arrow(540, 910, 540, 960, "#fff", 9, 1));
  return S + faceL(486, 180, 104, (u - cue(12, "ويوجعك.") + 0.15) / 0.3, t, "ow") ;
});
function faceL(x, y, r, k, t, mood) { return pbub(x, y, k, lens(0, 0, r, manK(0, r * 0.12, r / 235, t, { mood: mood }), "#e6dcc4")); }
var RINGP = [[190, 470], [176, 560], [204, 650], [246, 738], [330, 812], [452, 770], [452, 680], [432, 590], [404, 500], [388, 420]];
// 13: الخلايا بتتجمع وتاكل
shot(13, camMove([320, 640, 1.0], [320, 620, 1.2]), function (u, d, t) {
  var S = secP(t, { deep: 1, wide: 0.8, red: 0.7, bulge: 90 }), e = cue(13, "وتحاول") + 0.1;
  RINGP.forEach(function (p, i) { var k = ease((u - 0.2 - i * 0.11) / 0.8), L_ = p[0] < 320, x = lerp(L_ ? -140 : 780, p[0] + (L_ ? 14 : -14), k), y = lerp(870 + (i % 3) * 30, p[1] - 62, k); S += wbcF(x, y + 5 * Math.sin(t * 6 + i), 1.12, t, i, u > e && k > 0.9 ? "bite" : "alert", L_ ? 5 : -5); });
  if (u > e) for (var i = 0; i < 8; i++) { var q = wrap(t * 1.4 + i / 8, 0, 1); S += op(1 - q, circle(320 + (i % 2 ? 1 : -1) * (70 + 60 * q), 440 + i * 36 - 30 * q, 6, SPL, false, 2)); }
  return S;
});
// 14: الخشب أكبر بكتير
shot(14, function (u, d) { var k = ease(u / 1.6); return [320, lerp(760, 540, k), lerp(1.5, 0.98, k)]; }, function (u, d, t) {
  var e = cue(14, "فمش") - 0.1, S = plainW("#e58d79"), i; for (i = 0; i < 40; i++) S += P_("M" + (-100 + (i * 197) % 860) + " " + (-20 + (i * 131) % 1140) + " q26 " + (i % 2 ? -12 : 12) + " 54 2", i % 3 ? "#cf6f5e" : "#f4b3a2", 4);
  S += glowC(330, 520, 480, "gR", 0.45) + splin(410, 1010, 1, -99, 900, 250);
  [[150, 900], [215, 790], [120, 780], [545, 900], [560, 780], [140, 660], [540, 660], [330, 985], [230, 960], [470, 980]].forEach(function (p, i) { var h = u > e ? 0 : 16 * Math.abs(Math.sin(t * 7 + i)); S += wbcF(p[0], p[1] - h, 0.74, t, i, u > e ? "tired" : "bite", p[0] < 330 ? 5 : -5); });
  return S;
});
// 15: سور من الخلايا، وبعدين كتلة ناشفة
shot(15, function (u, d) { var c = cue(15, "وتحس") - 0.1; if (u < c) return [320, 620, lerp(1.06, 1.18, u / c)]; return [320, 560, lerp(1.02, 1.12, clamp((u - c) / 1.6))]; }, function (u, d, t) {
  var c = cue(15, "وتحس") - 0.1, i;
  if (u < c) { var S = secP(t, { deep: 1, red: 0.35, bulge: 60 }), b = cue(15, "تبني") - 0.4, N = 20, M = function (r1, r2, n, ph, t0, col) { var g = ""; for (i = 0; i < n; i++) { var a = i / n * 6.283 - 1.3 + ph, k = pop((u - t0 - i * 0.055) / 0.3), rx = Math.cos(a) * r1, ry = Math.sin(a) * r2, co = Math.cos(-0.27), si = Math.sin(-0.27); if (k > 0) g += G(326 + rx * co - ry * si, 582 + rx * si + ry * co, k, R(-31, -22, 62, 44, col, 3.4, 13) + E(0, 0, 11, 8, "#7f94c4", 1.6), Math.atan2(ry * r1 / r2, rx * r2 / r1) * 57.3 + 90 - 15); } return g; };
    return S + M(108, 232, N, 0, b, "#dfe8f7") + M(154, 276, N + 5, 0.1, b + 0.8, "#c9d6ee"); }
  var v = u - c, pr = ease((u - cue(15, "بكتلة") + 0.2) / 0.35), tp = 9 * Math.sin(t * 7) * pr, S2 = plainW("#dfe9e0") + defsS() + '<circle cx="330" cy="520" r="370" fill="#eef4ec"/>';
  var F = fingP(t, { inn: '<ellipse cx="300" cy="665" rx="92" ry="84" fill="#7a3a24" opacity=".35"/>' + circle(294, 652, 84, "#f2b08e", false, 4) + E(272, 626, 30, 18, "#fde0cb", 0) + glowC(294, 652, 120, "gR", 0.45) });
  return S2 + F + fing(lerp(700, 368, pr) + tp, 690, 0.95, 12) + tag("كتلة ناشفة", 320, 390, nk(u, 15, "ناشفة."), "#a8741a", 44);
});
// 16: مسام الخشب والبكتيريا
shot(16, camMove([320, 540, 1.0], [320, 540, 1.14]), function (u, d, t) {
  var S = plainW("#e58d79"), i, e = cue(16, "بكتيريا.") - 0.5; for (i = 0; i < 40; i++) S += P_("M" + (-100 + (i * 197) % 860) + " " + (-20 + (i * 131) % 1140) + " q26 " + (i % 2 ? -12 : 12) + " 54 2", i % 3 ? "#cf6f5e" : "#f4b3a2", 4);
  S += splin(420, 1240, 1, -97, 1230, 390);
  var H = [[250, 330], [360, 270], [310, 470], [430, 420], [250, 610], [390, 590], [330, 740], [450, 730], [270, 860], [400, 880]];
  H.forEach(function (h, i) { var k = pop((u - cue(16, "مسام،") + 0.5 - i * 0.05) / 0.3); if (k > 0) S += G(h[0], h[1], k, E(0, 0, 34, 44, "#3a1d0b", 4) + P_("M-26 -20 q10 -20 28 -18", SPLL, 5)); });
  H.forEach(function (h, i) { var k = ease((u - e - i * 0.07) / 0.5); if (k > 0) S += bac(h[0] + (i % 2 ? 1 : -1) * 34 * k + 8 * Math.sin(t * 4 + i), h[1] - 6 * k + 6 * Math.cos(t * 5 + i), 1.12 * k, (i % 2 ? 20 : 160) * 0 + 14 * Math.sin(t * 3 + i), t); });
  return S;
});
// 17: صديد وخراج
shot(17, camMove([320, 640, 1.12], [320, 540, 1.0]), function (u, d, t) {
  var k = ease((u - cue(17, "يتجمع") + 0.1) / 1.3), n = 5 + Math.floor(17 * clamp(u / cue(17, "يتجمع"))), i, b = 60 + 90 * k, P = [], y0 = 560 - bulge(b, 330, 560);
  for (i = 0; i < 12; i++) { var a = i / 12 * 6.283, r = 1 + 0.05 * Math.sin(t * 3 + i * 2); P.push([322 + Math.cos(a) * 165 * k * r - Math.sin(a) * 40 * k, y0 + Math.sin(a) * 235 * k * r]); }
  var mid = k > 0.02 ? '<path d="' + closed(P) + '" fill="#e9c94a" stroke="' + INK + '" stroke-width="5"/><g opacity=".9">' + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map(function (i) { var a = i * 2.4, r = 0.45 + 0.4 * hash(i); return circle(322 + Math.cos(a) * 150 * k * r + 4 * Math.sin(t * 2 + i), y0 + Math.sin(a) * 215 * k * r, (13 + 12 * hash(i + 5)) * k, i % 3 ? "#f6e28a" : "#fbf2c4", false, 2.4); }).join("") + '</g>' : "";
  var over = ""; for (i = 0; i < n; i++) { var a2 = i * 2.4, r2 = 60 + 22 * Math.sqrt(i) + 10 * i * 0.5; if (Math.sin(a2) * r2 * 1.25 < -190) continue; var q = pop((u * 9 - i + 4) / 1.4); over += bac(322 + Math.cos(a2) * r2 * 0.9 + 5 * Math.sin(t * 4 + i), y0 + Math.sin(a2) * r2 * 1.25, 0.72 * q, i * 50, t); }
  return secP(t, { deep: 1, red: 0.8, wide: 0.8, bulge: b, mid: mid, over: over }) + tag("خراج", 470, 170, nk(u, 17, "خراج."), RED_, 58);
});
// 18: غسيل وتعقيم
shot(18, function (u, d) { var c = cue(18, "وعقّم") - 0.1; return u < c ? [320, 560, lerp(1.0, 1.08, u / c)] : [320, 540, lerp(1.0, 1.08, (u - c) / 1.2)]; }, function (u, d, t) {
  var c = cue(18, "وعقّم") - 0.1, S, i;
  if (u < c) { S = tiles(t) + defsN(); var fo = ease((u - cue(18, "وصابون،") + 0.9) / 0.6);
    S += handO(320, 640, 1.15, t, {}); S += '<path d="M268 270 C272 420 250 520 262 640 L380 640 C392 520 366 420 372 270 Z" fill="#8fd0ea" opacity=".75" stroke="' + INK + '" stroke-width="3"/>' + [0, 1, 2, 3].map(function (i) { return P_("M" + (288 + i * 22) + " " + f(290 + wrap(t * 420 + i * 90, 0, 300)) + " v46", "#fff", 6); }).join("");
    for (i = 0; i < 12; i++) { var q = wrap(t * 1.3 + i / 12, 0, 1), a = -2.9 + i * 0.24; S += op(1 - q, dropS(320 + Math.cos(a) * 230 * q, 640 + Math.sin(a) * 90 * q + 160 * q * q, 0.6, "#8fd0ea")); }
    S += shape("M200 150 H410 C440 150 440 180 440 200 V282 H200 Z", "#c3cdd3", true, 4.4) + shape("M190 60 H330 V150 H190 Z", "#d9e1e5", false, 4) + R(232, 268, 176, 26, "#8b99a3", 4, 8) ;
    if (fo > 0) for (i = 0; i < 24; i++) S += op(fo, foam(210 + (i * 83) % 250, 600 + (i * 47) % 210 + 8 * Math.sin(t * 3 + i), (24 + (i * 7) % 26) * fo));
    return S; }
  var v = u - c, w = Math.sin(t * 5) * 90; S = plainW("#dfe9e0");
  S += tweezV(270, 800, 1.05, 6, 40);
  S += G(505, 760, 1, shape("M-84 -200 H84 V170 C84 200 -84 200 -84 170 Z", "#dff0f6", true, 4.4) + shape("M-80 -60 H80 V168 C80 192 -80 192 -80 168 Z", "#a9d8ec", false, 0) + R(-46, -270, 92, 72, "#4f7aa0", 4, 8) + R(-84, -30, 168, 120, "#fff", 3, 6) + T("كحول", 0, 48, 52, RED_, 900));
  S += G(268, 690 + w, 1, shape("M-96 -46 C-60 -76 60 -76 96 -46 C116 0 96 50 60 56 C0 70 -60 66 -92 50 C-116 10 -112 -20 -96 -46 Z", "#fff", false, 4) + P_("M-60 -20 q30 -20 60 0 M-20 20 q30 -20 60 0", "#cfd8dc", 5)) + fing(150, 700 + w, 0.9, 180, 0, 1);
  return S + sparkle(300, 640, t, clamp((v - 0.4) / 0.3), 6, 190);
});
// 19: من أقرب نقطة وفي نفس الاتجاه
shot(19, function (u, d) { var k = ease(u / 1.6), z = ease((u - cue(19, "وشدها")) / 0.7); return [lerp(300, 290, k) + 40 * z, 540, lerp(1.02, 1.2, k) - 0.14 * z]; }, function (u, d, t) {
  var n = cue(19, "أقرب"), p = cue(19, "وشدها") + 0.1, k = ease((u - 0.1) / 1.1), cl = ease((u - 1.2) / 0.3), q = ease((u - p) / 1.7), fx = 230, fy = 500, ex = fx - 4, ey = fy + 34, A = 16, ar = A * Math.PI / 180, L = 250, pull = 150 * q, sx = ex - 112 * Math.cos(ar) + pull * Math.cos(ar), sy = ey - 112 * Math.sin(ar) + pull * Math.sin(ar);
  var S = plainW("#dfe9e0") + defsS() + '<circle cx="330" cy="520" r="370" fill="#eef4ec"/>', SPQ = splin(sx, sy, 1, A, L, 38);
  S += SPQ + fingS(fx, fy, 1.12, 3, { red: 0.7 - 0.4 * q }) + E(ex + 4, ey, 9, 17 - 8 * q, "#a92c22", 3) + clipD("M" + (ex + 2) + " 0 H1300 V1300 H" + (ex + 2) + " Z", SPQ);
  var g0 = 162, tx = lerp(660, sx + g0 * Math.cos(ar), k), ty = lerp(560, sy + g0 * Math.sin(ar), k);
  S += tweezH(tx, ty, lerp(-10, A, k), lerp(54, 24, cl), 210);
  if (u > n - 0.1 && u < p) S += op(clamp((u - n + 0.1) / 0.2), '<circle cx="' + f(ex + 26) + '" cy="' + f(ey + 6) + '" r="' + f(64 + 6 * Math.sin(t * 7)) + '" fill="none" stroke="' + INK + '" stroke-width="13"/><circle cx="' + f(ex + 26) + '" cy="' + f(ey + 6) + '" r="' + f(64 + 6 * Math.sin(t * 7)) + '" fill="none" stroke="' + OLIVE + '" stroke-width="8"/>');
  if (u > p) S += G(ex + 70 + 10 * Math.sin(t * 6), ey + 190, 1, bigUp(0, 0, -230, 36, OLIVE), 90 + A) + tag("بالراحة", 300, 300, (u - p) / 0.3, OLIVE, 46);
  return S;
});
// 20: بلاش تحفر، روح للدكتور
shot(20, function (u, d) { var c = cue(20, "وروح") - 0.1; return u < c ? [320, 560, lerp(1.0, 1.06, ease(u / c))] : [320, 520, lerp(1.04, 1.12, (u - c) / 1)]; }, function (u, d, t) {
  var c = cue(20, "وروح") - 0.1, x = cue(20, "بلاش");
  if (u < c) { var S = plainW("#f1d5c8") + defsS() + '<circle cx="300" cy="420" r="430" fill="#f8e6dc"/>' + fingP(t, { red: 0.7, inn: glowC(302, 590, 160 + 12 * Math.sin(t * 7), "gR", 0.85) + splin(318, 720, 1, -98, 170, 44) }) + E(290, 512, 24, 8, "#a92c22", 3);
    var k = ease((u - x + 0.7) / 0.6), nx = lerp(760, 312, k) + 12 * Math.sin(t * 16) * (k > 0.9 ? 1 : 0), ny = lerp(250, 528, k) + 7 * Math.cos(t * 16); S += needleS(nx, ny, -46) + fing(nx + 160, ny - 206, 0.9, -34) + fing(nx + 176, ny - 128, 0.86, -14, 0, 1);
    return S + noX(330, 560, 165, (u - x) / 0.3); }
  var v = u - c; return plainW("#d5e5e6") + [0, 1, 2].map(function (i) { return R(40 + i * 190, 110, 160, 190, "#eef5f4", 3.4, 8); }).join("") + shape("M520 96 h40 v40 h40 v40 h-40 v40 h-40 v-40 h-40 v-40 h40 Z", RED_, false, 4) + manK(300, 420, 1.12, t, { doc: 1, mood: "calm", look: [6, 14] }) + G(0, 0, 1, magn(430, 800, 92, t)) + clipD("M345 800 a85 85 0 1 0 170 0 a85 85 0 1 0 -170 0 Z", R(300, 700, 300, 260, "#eef4ec", 0) + '<g transform="translate(262 510) scale(.5)">' + defsS() + fingP(t, { red: 0.8, inn: splin(318, 690, 1, -98, 170, 40) }) + '</g>') + check(150, 760, (v - 0.35) / 0.3);
});
// 21: قوله إنها خشب، والأشعة مش بتبينها
shot(21, function (u, d) { var c = cue(21, "لأن") - 0.1; return u < c ? [320, 520, 1.02] : [320, lerp(540, 500, ease((u - c) / 2)), lerp(1.0, 1.16, ease((u - c) / 2))]; }, function (u, d, t) {
  var c = cue(21, "لأن") - 0.1;
  if (u < c) return plainW("#e6dcc4") + manK(320, 640, 1.08, t, { mood: "smile", look: [3, 2] }) + pbub(320, 210, (u - 0.15) / 0.3, shape("M-230 -110 H230 C260 -110 260 110 230 110 H60 L20 168 L0 110 H-230 C-260 110 -260 -110 -230 -110 Z", "#fffdf6", false, 4.4) + splin(-205, 20, 0.84, -8, 200, 48) + T("خشب!", 112, 26, 72, SPLD, 900));
  var q = clamp((u - cue(21, "مش") + 0.1) / 0.25), S = plainW("#c9d6dc") + xrayF(t);
  return S + op(q, '<circle cx="344" cy="250" r="' + f(66 + 5 * Math.sin(t * 6)) + '" fill="none" stroke="' + ORANGE + '" stroke-width="9" stroke-dasharray="22 13"/>') + qMark(470, 200, (u - cue(21, "مش") + 0.1) / 0.3, t, 0.95) + tag("مفيش أثر للشظية!", 320, 860, nk(u, 21, "الأشعة"), RED_, 38);
});
// 22: علامات الخطر
shot(22, camMove([320, 550, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var S = plainW("#f1d5c8") + defsS(), a = nk(u, 22, "احمرار"), b = nk(u, 22, "صديد"), c = nk(u, 22, "سخونية،"), e = nk(u, 22, "متستناش"), mini_ = function (o) { return '<g transform="translate(-175 -300) scale(.55)">' + fingP(t, o) + '</g>'; };
  var gr = clamp((u - cue(22, "احمرار")) / 1.6);
  S += pbub(168, 330, a, lens(0, 0, 126, mini_({ red: 1, inn: glowC(320, 620, 90 + 260 * gr, "gR", 1) }), "#dbe8ea")) + tag("احمرار بيزيد", 172, 492, a - 0.4, RED_, 31);
  S += pbub(468, 380, b, lens(0, 0, 126, mini_({ red: 0.9, inn: glowC(320, 620, 220, "gR", 0.9) + circle(310, 600, 84 + 4 * Math.sin(t * 6), "#f3dc6a", false, 6) + circle(284, 570, 20, "#fdf6cf", false, 0) }), "#dbe8ea")) + tag("صديد", 468, 545, b - 0.4, "#a8741a", 38);
  if (c > 0) S += pbub(168, 735, c, lens(0, 0, 126, G(-52, 14, 0.5, thermo(0, 0, clamp((u - cue(22, "سخونية،")) / 0.8)).replace(/#4f94c8/g, RED_)) + manK(48, 26, 0.36, t, { mood: "worry" }), "#e6dcc4")) + tag("سخونية", 168, 900, c - 0.4, RED_, 38);
  if (e > 0) S += pbub(468, 765, e, clockC(0, 0, 102, wrap(t * 0.4, 0, 1), t)) + noX(468, 765, 122, e - 0.6);
  return S;
});
// 23: المتابعة
shot(23, camMove([320, 540, 1.0], [320, 530, 1.05]), function (u, d, t) {
  var lk = cue(23, "لايك") - 0.15, tap = cue(23, "وتابعنا") + 0.15, pr = u > tap, s = paper() + pageCard(t, pr, pop((u - 0.05) / 0.35)), hp = ease((u - tap + 0.6) / 0.5) - ease((u - tap - 0.3) / 0.6), hx = lerp(620, 470, hp), hy = lerp(900, 670, hp) + (Math.abs(u - tap) < 0.1 ? 8 : 0);
  if (hp > 0.01) s += hand(hx, hy, 1.1, -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap) / 0.3), 6, 170);
  s += likeIcon(130, 890, (u - lk) / 0.3, t);
  for (var i = 0; i < 3; i++) { var q = wrap(t * 0.7 + i / 3, 0, 1); s += op(ease((u - lk) / 0.3) * (1 - q), heart(130 + (i - 1) * 40, 830 - q * 120, 0.5, "#e0424b")); }
  return s;
});
