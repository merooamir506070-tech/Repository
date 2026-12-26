// الهالات السودا: مشهد لكل سطر (0 لـ23). العالم 640×1045 والكاميرا [x, y, zoom] ونصها (320, 522)
// 0: قدام المراية
shot(0, camPush(320, 522, 1, 1.12), function (u, d, t) {
  var p = 0.85 + 0.15 * Math.sin(t * 4), s = bathBg(t) + mirror(t, fz(320, 530, 1.0, t, { halo: p, mouth: "flat", brow: 0.5, gy: 0.2, gx: 0.3 * Math.sin(t * 1.3), lid: 0.18 }));
  var k = (u - cue(0, "هالات")) / 0.5; s += ring(234, 566, 74, t, ease(k)) + ring(406, 566, 74, t, ease(k - 0.4));
  return s + pbub(520, 250, nk(u, 0, "حتى"), clock8(0, 0, 0.95, (u - cue(0, "حتى")) / 1.0, t)) + tag("٨ ساعات", 510, 372, nk(u, 0, "تمن"), BLUE, 32);
});
// 1: ينام بدري، يصحى فايق، يبص في المراية
shot(1, camPush(320, 522, 1.02, 1.08), function (u, d, t) {
  var a = cue(1, "وتصحى") - 0.1, b = cue(1, "وتبص") - 0.1;
  if (u < b) {
    var m = ease((u - a) / 0.35), s = frontBed(t, { face: { lid: 1 - m, ghost: 0, mouth: "smile", gx: 0.3 * Math.sin(t * 2) }, back: digital(588, 548, 0.7, u < a ? "١٠:٠٠" : "٦:٠٠") }) + G(FBX, FBYY, 0.5, halo1(-1, 0.8, VIO) + halo1(1, 0.8, VIO));
    if (m > 0) s += op(m, '<rect x="150" y="70" width="280" height="250" fill="#bfe3f7"/>' + sunS(290, 190, 50, t) + line(290, 70, 290, 320, "#e8dcc2", 8) + line(150, 207, 430, 207, "#e8dcc2", 8) + '<rect x="-600" y="-600" width="1840" height="2300" fill="#ffe9a8" opacity=".16"/>');
    return s + zzz(400, 420, t, 1 - m, "#cfe0ff");
  }
  var k = u - cue(1, "تلاقيها"); return bathBg(t) + mirror(t, fz(320, 540, 1.08, t, { halo: 0.95, mouth: k > 0 ? "o" : "flat", brow: k > 0 ? 0.2 : 0, lid: k > 0 ? 0 : 0.15, gy: 0.3 })) + bubble("لسه هنا؟!", 420, 262, nk(u, 1, "لسه"), 40, -60);
});
// 2: لو مش من النوم.. منين؟
shot(2, camPush(320, 540, 1, 1.12), function (u, d, t) {
  var a = cue(2, "جاية"), s = paper() + fz(320, 660, 1.12, t, { mouth: "flat", brow: 0.7, gx: u > a ? 0.7 * Math.sin(t * 4) : 0, gy: -0.7, lid: 0.12 });
  s += pbub(320, 230, (u - 0.05) / 0.35, circle(0, 0, 92, "#1d2540", false, 4) + moon(-10, 4, 46) + zzz(14, 0, t, 1, "#cfe0ff")) + crossMark(320, 230, 1.25, ease((u - cue(2, "النوم")) / 0.3));
  return s + qMark(110, 270, (u - a) / 0.3, t, 0.95) + qMark(530, 270, (u - a - 0.15) / 0.3, t + 1, 0.95);
});
// 3: أرفع جلد
shot(3, camPush(320, 540, 1, 1.05), function (u, d, t) {
  var a = cue(3, "أرفع") - 0.3, s = paper() + fz(320, 400, 0.82, t, { mouth: "flat", gx: 0.2 * Math.sin(t) }), k = u - a;
  s += R(-60, 690, 760, 500, "#e9dfc6", 3, 0) + ring(390, 442, 62, t, ease((u - 0.3) / 0.5));
  function bl(x, th, w, name, kk, col) { return op(ease(kk / 0.3), G(x, 850, 1, R(-120, -th, 240, th, "#f6cfae", 3.4, 4) + '<rect x="-120" y="' + (-th) + '" width="240" height="' + th + '" fill="url(#hatch)"/>' + R(-120, 0, 240, 40, "#c9685a", 3.4, 4) + ruler(142 * w, -th, th, 1)) + tag(name, x, 940, kk / 0.3, col, 32)); }
  s += bl(480, 24, -1, "تحت العين", u - 0.5, ORANGE) + bl(165, lerp(24, 116, ease((k - 0.3) / 0.6)), 1, "باقي الجسم", k, INK);
  return s + P_("M392 508 C410 600 450 680 478 800", ORANGE, 5, ' stroke-dasharray="4 14" stroke-dashoffset="' + f(-t * 30) + '"');
});
// 4: نص مللي، ستارة شفافة
shot(4, function (u, d) { var k = ease((u - cue(4, "يعني") + 0.1) / 0.6); return [320, lerp(480, 540, k), lerp(1.35, 1, k)]; }, function (u, d, t) {
  var a = cue(4, "يعني") - 0.1, k = ease((u - a) / 0.5), s = air(t) + skinU(t, { ves: 1, sp: 0.2, sk: 0.7 });
  s += ruler(486, surf(486), 34, ease((u - 0.3) / 0.4)) + lab(486, surf(486) - 4, 440, 345, "نص مللي", BLUE, nk(u, 4, "نص"), 34) + (k > 0 ? "" : lab(210, surf(210) + 16, 200, 345, "الجلد", ORANGE, (u - 0.2) / 0.35, 32));
  if (k > 0) s += op(k, paper() + R(110, 250, 420, 560, "#f6e2d2", 4, 6) + G(0, -80, 1, clipD("M112 332 H528 V888 H112 Z", G(10, 0, 1, VT.map(function (P, j) { return tube(crv(P, 24), j ? 15 : 30, "#b8402f"); }).join("") + flow(VT[0], t, 13, "#e8705c", 0.12, 8)))) + G(0, 200, 1, clipD("M112 252 H528 V608 H112 Z", G(10, -240, 1, VT.map(function (P, j) { return tube(crv(P, 24), j ? 15 : 30, "#5f69a8"); }).join("")))) + curtain(90, 230, 460, 610, t, clamp((u - a) / 0.8)) + tag("ستارة شفافة", 320, 925, nk(u, 4, "ستارة"), BLUE, 40));
  return s;
});
// 5: شبكة عروق
shot(5, camMove([320, 500, 1.05], [320, 600, 1.3]), function (u, d, t) {
  var s = air(t) + skinU(t, { ves: clamp((u - 0.35) / 1.5), sp: 0.28, vw: 1 + 0.05 * Math.sin(t * 7), sk: 0.85 });
  return s + lab(260, surf(260) + 14, 230, 366, "الجلد", ORANGE, (u - 0.2) / 0.35, 30) + lab(400, 624, 330, 815, "عروق مليانة دم", BLOOD, nk(u, 5, "عروق"), 32);
});
// 6: أحمر من جوه، أزرق من بره
shot(6, camPush(320, 560, 1, 1.06), function (u, d, t) {
  var a = cue(6, "بس") - 0.1, b = cue(6, "أزرق"), k = ease((u - b + 0.2) / 0.5), s = air(t) + skinU(t, { ves: 1, sp: 0.25, vc: "#9c2f24", tint: "#6468ae", tk: k, sk: 0.9 });
  s += G(0, 0, 1, eyeCard(320, 262, 0.95, t, (u - a) / 0.35, k));
  s += arrow(320, 432, 320, 366, k > 0.5 ? VB : INK, 6, ease((u - a - 0.2) / 0.4)) + pbub(170, 880, nk(u, 6, "أحمر"), circle(0, 0, 74, "#9c2f24", true, 4) + dropS(0, 6, 1.3, "#c9453a")) + tag("من جوه", 170, 985, nk(u, 6, "أحمر"), BLOOD, 32);
  return s + pbub(470, 880, (u - b + 0.1) / 0.35, circle(0, 0, 74, "#6468ae", true, 4) + dropS(0, 6, 1.3, "#8f94d6")) + tag("من بره", 470, 985, (u - b + 0.1) / 0.35, VIOD, 32);
});
function eyeCard(x, y, s, t, k, h) { k = pop(k); return k <= 0 ? "" : G(x, y, s * k, card(-170, -86, 340, 180, "#f3cdb0") + G(-86, -14, 1.15, eyeF(86 / 1.15, 0, 0.2 * Math.sin(t), 0.2, 0.05, {}) + G(86 / 1.15 - 86, 0, 1, halo1(1, h, "#5b5fa6")))); }
// 7: أول سبب
shot(7, camPush(320, 540, 1, 1.12), function (u, d, t) {
  var a = cue(7, "إنت") - 0.1, b = cue(7, "اللي") - 0.3, k = clamp((u - a) / 1.6), s = paper() + fz(320, 560, 1.32, t, { halo: 0.75, hcol: "#5b5fa6", mouth: "flat", vk: k, vw: 0.75, vn: k >= 1 ? 6 : 0, gx: 0.2 * Math.sin(t * 1.4) });
  return s + num(1, (u - 0.1) / 0.35) + lab(434, 646, 330, 890, "العروق اللي وراه", VIOD, (u - b) / 0.35, 36);
});
// 8: الميلانين
shot(8, camMove([320, 500, 1], [320, 500, 1.12]), function (u, d, t) {
  var a = cue(8, "الصبغة"), s = air(t) + skinU(t, { th: 170, ves: 1, sp: 0.15, vw: 0.7, cells: pop((u - 0.3) / 0.4), mel: clamp((u - 0.8) / 2.4) * 0.6, spread: 640 });
  s += num(2, (u - 0.1) / 0.35) + lab(152, surf(152) + 146, 210, 330, "الميلانين", PIG, nk(u, 8, "الميلانين"), 38);
  ["#f6d3b5", "#dba57c", "#a86a3f", "#6b4026"].forEach(function (c, i) { s += pbub(125 + i * 130, 900, (u - a - i * 0.13) / 0.3, circle(0, 0, 52, c, true, 4)); });
  return s;
});
// 9: زيادة تحت العين
shot(9, camPush(320, 560, 1, 1.14), function (u, d, t) {
  var k = ease((u - 0.5) / 1.7), s = paper() + fz(320, 640, 1.28, t, { halo: k, hcol: PIG, mouth: "flat", gx: 0.2 * Math.sin(t * 1.2), gy: 0.1 }), g = "";
  [-1, 1].forEach(function (d_) { for (var i = 0; i < 46; i++) { var an = hash(i) * 3.14, r = Math.sqrt(hash(i + 30)), tx = 86 * d_ + Math.cos(an) * 56 * r, ty = 40 + Math.sin(an) * 32 * r, q = ease((u - 0.2 - hash(i + 70) * 1.5) / 0.8), sx = tx + d_ * 130 * hash(i + 5), sy = ty + 150; g += op(q * 1.5, circle(lerp(sx, tx, q) + Math.sin(t * 3 + i) * 1.5, lerp(sy, ty, q), 4, "#5b371d", false, 0.8)); } });
  return s + G(320, 640, 1.28, g) + tag("ميلانين زيادة", 320, 225, nk(u, 9, "زيادة"), PIG, 42);
});
// 10: وراثة
shot(10, camPush(320, 540, 1, 1.06), function (u, d, t) {
  var a = cue(10, "باباك") - 0.15, b = cue(10, "مامتك") - 0.15, c = cue(10, "ممكن") - 0.1, s = paper() + R(-600, -600, 1840, 2300, "#dfe3cf", 0), i; for (i = 0; i < 12; i++) s += line(-300 + i * 110, -600, -300 + i * 110, 1700, "#fff", 10, ' opacity=".4"');
  var z = function (k) { return clamp(k / 0.4); }, pul = 0.9 + 0.1 * Math.sin(t * 5);
  s += P_("M170 520 V590 H470 V520 M320 590 V650", INK, 9) + (u > b ? P_("M170 520 V590 H320 V650 M470 520 V590 H320", ORANGE, 6, ' stroke-dasharray="6 14" stroke-dashoffset="' + f(-t * 60) + '"') : "");
  s += fcard(170, 360, 260, 310, dadF(0, 0, 0.52, t, { halo: 0.2 + 0.8 * z(u - a) * pul, hcol: PIG, gx: 0.3 * Math.sin(t) }), "#cfdde0", (u + 0.3) / 0.35) + fcard(470, 360, 260, 310, momF(0, 0, 0.52, t, { halo: 0.2 + 0.8 * z(u - b) * pul, hcol: PIG, gx: -0.3 * Math.sin(t) }), "#ecd9d4", (u + 0.15) / 0.35);
  return s + fcard(320, 820, 300, 340, fz(0, -4, 0.6, t, { halo: z(u - c) * pul, hcol: PIG, mouth: u > c ? "flat" : "smile", brow: u > c ? 0.4 : 0, gy: -0.5 }), "#f3e6c8", (u - 0.1) / 0.35) + tag("وراثة", 530, 660, nk(u, 10, "وراثة"), BLUE, 40);
});
// 11: الشمس ودعك العين
shot(11, camPush(320, 540, 1, 1.1), function (u, d, t) {
  var a = cue(11, "وكمان") - 0.1;
  if (u < a) { var k = clamp(u / 1.2), s = paper() + fz(320, 640, 1.12, t, { halo: 0.5 + 0.5 * k, hcol: PIG, lid: 0.45, brow: 0.8, mouth: "flat" }) + sunS(520, 230, 74, t); for (var i = 0; i < 4; i++) { var q = (t * 0.9 + i / 4) % 1; s += waveRay(430 + i * 34, 250 + i * 26, 210 + i * 72, 600 + i * 8, t + i, ORANGE, 8, 40, ease(u / 0.4), 5); } return s; }
  var r = Math.sin(t * 13), v = paper() + fz(320, 600, 1.24, t, { halo: 1, hcol: "#8a4038", lid: 1, ghost: 0, brow: 1, mouth: "flat" });
  v += fist(446 + 24 * r, 620 + 10 * Math.cos(t * 13), 1.25, -12 + 6 * r);
  return v + tag("بلاش دعك!", 230, 270, nk(u, 11, "دعك"), ORANGE, 42);
});
// 12: مش لون، ده ضل
shot(12, camPush(320, 540, 1, 1.1), function (u, d, t) {
  var a = cue(12, "ده") - 0.15, k = ease((u - a) / 0.35), sw = Math.sin(t * 2.2), s = paper() + (k > 0 ? op(k, '<rect x="-600" y="-600" width="1840" height="2300" fill="#3d4356" opacity=".8"/>') : "") + fz(320, 640, 1.16, t, { halo: 1 - 0.2 * k, hcol: mix(PIG, SHD, k), mouth: "flat", gy: -0.6 * k, gx: 0.5 * sw * k });
  if (u < a + 0.1) s += op(1 - k, pbub(230, 230, nk(u, 12, "لون"), circle(-60, 0, 44, VIO, true, 4) + circle(50, 0, 44, PIG, true, 4)) + crossMark(230, 230, 1.2, ease((u - cue(12, "لون") - 0.05) / 0.3)));
  if (k > 0) { var g = [-1, 1].map(function (d_) { return P_("M" + f(86 * d_ - 52 - 14 * sw) + " 40 C" + f(86 * d_ - 24) + " " + 84 + " " + f(86 * d_ + 24) + " 84 " + f(86 * d_ + 52 - 14 * sw) + " 40", SHD, 22, ' opacity=".6"'); }).join(""); s += op(k, G(320, 640, 1.16, g) + '<path d="M' + f(320 + 90 * sw) + ' 270 L-60 1200 H700 Z" fill="#ffe89a" opacity=".16"/>') + G(0, lerp(-300, 0, k), 1, bulb(320 + 90 * sw, 210, 1.05, t, 1)) + tag("ضل", 130, 340, (u - a - 0.15) / 0.3, VIOD, 52); }
  return s + num(3, (u - 0.1) / 0.35);
});
// 13: الدهون بتقل
shot(13, camMove([360, 560, 1.0], [400, 580, 1.2]), function (u, d, t) {
  var h = ease((u - cue(13, "الدهون") - 0.4) / 1.6), s = paper() + prof(t, { h: h });
  s += lab(388, 604, 330, 850, "الدهون", OLIVE, nk(u, 13, "الدهون"), 36);
  s += P_("M452 486 C464 500 478 540 474 590 C474 640 510 670 520 740", ORANGE, 5, ' stroke-dasharray="10 12" stroke-dashoffset="' + f(-t * 20) + '" opacity="' + f(h) + '"');
  return s;
});
// 14: التجويف والضل
shot(14, function (u, d) { var k = ease((u - cue(14, "فيرمي")) / 0.6); return [lerp(390, 400, k), lerp(500, 530, k), lerp(1, 1.1, k)]; }, function (u, d, t) {
  var a = cue(14, "والنور") - 0.1, b = cue(14, "فيرمي") - 0.1, on = u > a, sw = 12 * Math.sin(t * 1.6), k = ease((u - b) / 0.4), s = paper() + (on ? op(ease((u - a) / 0.3), '<rect x="-600" y="-600" width="1840" height="2300" fill="#3d4356" opacity=".5"/><path d="M' + f(600 + sw) + ' 240 L330 1100 H1100 Z" fill="#ffe89a" opacity=".5"/>') : "") + prof(t, { h: 1, sh: on ? 0.25 + 0.75 * k : 0 });
  s += bulb(600 + sw, 200, 1.0, t, on);
  if (on) for (var i = 0; i < 4; i++) { var q = (t * 0.8 + i / 4) % 1, x = 560 + i * 16; s += op(Math.sin(q * 3.14), arrow(x, 260 + q * 330, x - 6, 320 + q * 330, "#f0a92a", 5, 1)); }
  return s + (k > 0 ? lab(400, 592, 300, 860, "ضل", VIOD, k, 46) : lab(390, 594, 300, 860, "تجويف", ORANGE, nk(u, 14, "تجويف"), 38));
});
// 15: مناخيرك
shot(15, camMove([320, 540, 1], [320, 590, 1.3]), function (u, d, t) {
  var a = cue(15, "مناخيرك") - 0.1, k = ease((u - a) / 0.25), s = paper() + fz(320, 560, 1.28, t, { halo: 0.8, mouth: k > 0 ? "o" : "flat", nose: k, gy: 0.9 * k, gx: k > 0 ? 0 : 0.6 * Math.sin(t * 2), lid: 0.05 });
  if (u < a) s += qMark(320, 250, (u - 0.6) / 0.3, t, 1.05);
  return s + op(1 - k, num(4, (u - 0.1) / 0.35)) + ring(320, 676, 74 + 5 * Math.sin(t * 9), t, k);
});
// 16: حساسية والدم بيبطأ
shot(16, function (u, d) { var k = ease((u - cue(16, "الدم") + 0.2) / 0.7); return [lerp(320, 380, k), lerp(540, 600, k), lerp(1, 1.55, k)]; }, function (u, d, t) {
  var a = cue(16, "الدم") - 0.2, k = ease((u - a) / 0.5), slow = u > cue(16, "أبطأ") - 0.1, sn = Math.sin(t * 5), s = paper() + fz(320, 560, 1.24, t, { halo: 0.7, nose: 1, lid: 0.4, brow: 0.6, mouth: "o", vk: k, vw: 0.8, vn: k >= 1 ? 9 : 0, vsp: slow ? 0.05 : 0.2 });
  if (k < 1) { for (var i = 0; i < 16; i++) { var q = (t * 0.25 + hash(i)) % 1; s += op((1 - k) * Math.sin(q * 3.14), circle(60 + hash(i + 3) * 520 + 20 * Math.sin(t + i), 240 + q * 500, 7, "#e2b23c", false, 1.6)); } s += op(1 - k, dropS(336, 722 + ((t * 26) % 26), 0.5, "#bfe0ea") + tag("حساسية", 320, 270, nk(u, 16, "حساسية"), ORANGE, 42)); }
  // سدة جنب المناخير
  s += op(k, [-1, 1].map(function (d_) { return G(320 + d_ * 38, 700, 0.8 + 0.03 * sn, circle(0, 0, 21, ORANGE, false, 3) + line(-11, 0, 11, 0, "#fff", 8)); }).join(""));
  return s + lab(424, 642, 440, 800, "الدم بطيء", BLOOD, nk(u, 16, "أبطأ"), 26);
});
// 17: العروق توسع واللون يغمق
shot(17, camMove([350, 580, 1.3], [380, 600, 1.6]), function (u, d, t) {
  var w = 0.8 + 0.9 * ease((u - 0.2) / 1.2) + 0.06 * Math.sin(t * 6), k = ease((u - cue(17, "واللون") + 0.1) / 0.8);
  return paper() + fz(320, 560, 1.24, t, { halo: 0.6 + 0.7 * k, hcol: mix(VIO, "#2f2a55", k), nose: 0.8, lid: 0.4, brow: 0.6, mouth: "flat", vk: 1, vw: w, vn: 12, vsp: 0.05, vcol: mix(VB, "#4a4488", k) });
});
// 18: النوم
shot(18, camPush(320, 540, 1, 1.05), function (u, d, t) {
  var a = cue(18, "لأ") - 0.1, k = clamp((u - cue(18, "بتخلي") + 0.1) / 0.7), h = ease((u - cue(18, "فالهالات") + 0.1) / 0.6), s = paper();
  s += fcard(320, 380, 480, 390, sunS(170, -120, 40, t) + fz(-10, 20, 0.66, t, { halo: 0.45, mouth: "smile" }), "#cfe3ea", (u + 0.3) / 0.3) + tag("نام كويس", 320, 590, (u - 0.2) / 0.3, OLIVE, 32);
  return s + fcard(320, 820, 480, 390, '<rect x="-240" y="-195" width="480" height="390" fill="#36435c"/>' + moon(170, -120, 38) + fz(-10, 20, 0.66, t, { halo: 0.45 + 0.75 * h, pale: k, lid: 0.42, mouth: "flat", hcol: "#4b4778" }), "#36435c", (u - a) / 0.35) + tag("سهران", 320, 1010, (u - a - 0.1) / 0.3, VIOD, 32);
});
// 19: السهر بيزود بس
shot(19, camPush(320, 540, 1, 1.06), function (u, d, t) {
  var b = cue(19, "بس") - 0.1, k = ease((u - cue(19, "السهر")) / 1.0), s = paper() + fz(235, 640, 0.9, t, { halo: 0.5 + 0.55 * k, mouth: "flat", lid: 0.3, gx: 0.8 }), y0 = 900, hb = 300, ht = 170 * k;
  s += R(500, 340, 92, 566, "#f8f2e4", 4, 14) + R(504, y0 - hb, 84, hb, "#8a6a8c", 2.6, 6) + '<rect x="504" y="' + (y0 - hb) + '" width="84" height="' + hb + '" fill="url(#hatch)"/>' + (ht > 2 ? R(504, y0 - hb - ht, 84, ht, "#4f6fb0", 2.6, 6) : "") + G(546, 270, 0.9 + 0.05 * Math.sin(t * 4), moon(0, 0, 46));
  return s + lab(504, 520, 340, 270, "السهر", BLUE, nk(u, 19, "السهر"), 38) + lab(504, 800, 300, 960, "السبب الأصلي", VIOD, (u - b) / 0.35, 36);
});
// 20: اختبار المراية
POSE.MIRR = { tr: -92, th1: 92, sh1: 90, th2: 86, sh2: 90, ua1: 55, fa1: -62, ua2: 90, fa2: 84, hd: 0 };
POSE.MIRU = { tr: -96, th1: 92, sh1: 90, th2: 86, sh2: 90, ua1: 10, fa1: -72, ua2: 94, fa2: 88, hd: -34 };
shot(20, camPush(320, 540, 1, 1.08), function (u, d, t) {
  var k = ease((u - cue(20, "وبص")) / 0.5), P = lerpPose(POSE.MIRR, POSE.MIRU, k), X = 190, Y = 960, S = 5.4, w = jw(X, Y, S, P, "W1"), c = jw(X, Y, S, P, "C"), s = paper() + R(-600, -600, 1840, 2300, "#e6dfc8", 0);
  s += R(430, 170, 190, 270, "#e8dcc2", 4, 8) + R(448, 188, 154, 234, "#bfe3f7", 3, 4) + sunS(530, 280, 44, t) + line(525, 188, 525, 422, "#e8dcc2", 8);
  s += op(0.35 + 0.65 * k, '<path d="M450 200 L' + f(c[0] + 40) + ' ' + f(c[1] - 70) + ' L' + f(c[0] + 70) + ' ' + f(c[1] + 80) + ' L600 420 Z" fill="#ffe27a" opacity=".5"/>');
  s += person(X, Y, S, P, { who: "zizo" }) + G(c[0], c[1], S, '<g transform="rotate(' + f(P.tr + 90 + P.hd) + ')"><path d="M5.6 -1.6 q3 2 6 0 q0 3.4 -3 3.6 q-3 -0.4 -3 -3.6 Z" fill="' + VIO + '" opacity="' + f(0.7 - 0.35 * k) + '"/></g>');
  s += G(w[0] + 30, w[1] - 30, 1, P_("M0 60 V-10", INK, 22) + P_("M0 60 V-10", "#a8794a", 15) + E(0, -76, 40, 72, "#a8794a", 4) + E(-6, -76, 28, 58, "#dcebee", 3) + P_("M-18 -60 L4 -108", "#fff", 6), 10);
  return s + (u < cue(20, "امسك") ? qMark(320, 250, u / 0.3, t, 1.0) : "");
});
// 21: خف = ضل، فضل = صبغة أو عروق
shot(21, camPush(320, 540, 1, 1.03), function (u, d, t) {
  var a = cue(21, "ولو") - 0.15, k = ease((u - 0.3) / 0.8), s = paper(), rays = '<rect x="-250" y="-200" width="500" height="400" fill="#fbeebb"/><path d="M-60 -200 H60 L200 220 H-200 Z" fill="#ffe27a" opacity=".55"/>';
  s += fcard(320, 370, 490, 370, rays + fz(0, 30, 0.7, t, { halo: 0.95 - 0.85 * k, hcol: SHD, gy: -0.9, mouth: k > 0.8 ? "smile" : "flat" }), "#fbeebb", (u + 0.3) / 0.3) + tag("خف؟ ضل", 320, 570, nk(u, 21, "ضل"), VIOD, 40);
  return s + fcard(320, 800, 490, 370, rays + fz(0, 30, 0.7, t, { halo: 0.95, hcol: Math.sin(t * 2.4) > 0 ? PIG : VIO, gy: -0.9, mouth: "flat", brow: 0.4 }), "#fbeebb", (u - a) / 0.35) + tag("زي ما هو؟ صبغة أو عروق", 320, 1000, nk(u, 21, "صبغة"), PIG, 32);
});
// 22: اسأل دكتور
POSE.EXAM = { tr: -86, th1: 92, sh1: 90, th2: 86, sh2: 90, ua1: 44, fa1: -66, ua2: 90, fa2: 70, hd: 4 };
shot(22, camPush(320, 540, 1, 1.05), function (u, d, t) {
  var a = cue(22, "اسأل") - 0.35, b = cue(22, "أو") - 0.05, k = ease((u - a) / 0.3);
  if (u < a) { var p = ease((u - cue(22, "ظهرت")) / 0.25), one = u > b; return paper() + fz(320, 580, 1.26, t, { halo: p, one: one, mouth: "o", brow: 0.2, gy: 0.3 }) + (p > 0 && !one ? sparkle(320, 640, t, p, 6, 250) : "") + tag(one ? "عين واحدة بس" : "فجأة!", 320, 250, one ? (u - b) / 0.3 : nk(u, 22, "فجأة"), ORANGE, 44) + (one ? ring(428, 630, 92, t, ease((u - b) / 0.4)) : ""); }
  var s = floorBg(t, "#d5dfdc") + R(-600, -600, 1840, 1500, "#dfeae8", 0) + line(-600, 900, 1240, 900, INK, 3) + G(202, 210, 1, R(60, 250, 130, 170, "#fff", 3, 6) + T("ع", 125, 316, 50, INK, 900) + T("ه  ح", 125, 362, 34, INK, 800) + T("و  ن  ر", 125, 396, 22, INK, 800));
  var S = 4.3, Yh = 900 - 92 * S, P = POSE.EXAM, w = jw(175, Yh, S, P, "W1"), c = jw(480, Yh, S, POSE.STAND, "C", 1);
  s += person(480, Yh, S, POSE.STAND, { who: "zizo", flip: 1 }) + G(c[0], c[1], S, '<path d="M-5.6 -1.6 q-3 2 -6 0 q0 3.4 3 3.6 q3 -0.4 3 -3.6 Z" fill="' + VIO + '" opacity=".75"/>') + person(175, Yh, S, P, { who: "fikri", coat: 1 });
  s += '<path d="M' + f(w[0] + 60) + ' ' + f(w[1] - 26) + ' L' + f(c[0] - 40) + ' ' + f(c[1] - 40) + ' V' + f(c[1] + 34) + ' Z" fill="#ffe27a" opacity="' + f(0.6 + 0.2 * Math.sin(t * 7)) + '"/>' + G(w[0] + 26, w[1] - 14, 1, R(-14, -9, 54, 18, "#4a5360", 3, 6), -24);
  return s + tag("اسأل دكتور", 320, 975, (u - a - 0.2) / 0.3, OLIVE, 42);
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
