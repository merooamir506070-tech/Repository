// ══ المشاهد ══
// 0: الإيد بتنتف الشعرة، ومكانها سبعة؟
shot(0, camMove([330, 560, 1.06], [320, 540, 1.0]), function (u, d, t) {
  var x = 268, y = 700, s = 1.12, H = SP(x, y, s), pl = cue(0, "من"), k = ease((u - pl) / 0.35), sv = cue(0, "هيطلع") - 0.1, out = u > pl, j = out ? 0 : Math.sin(t * 38) * 2 * clamp(u / 0.5);
  var hx = H[0] + 44 + 130 * k, hy = H[1] - 104 - 52 * k + 6 * Math.sin(t * 2.4), S = wall(t, "#dfe7dc") + sunray(H[0], H[1], t);
  S += sideM(x, y, s, t, { eye: u < pl + 0.7 ? "wince" : "open", brow: "up", mouth: u < pl + 0.7 ? "ow" : u > sv ? "o" : "", look: [2, -6], hole: out && u < sv });
  if (!out) S += wh("M" + f(H[0]) + " " + f(H[1] + 8) + " Q" + f(H[0] + 4 + j) + " " + f(H[1] - 60) + " " + f(hx + j) + " " + f(hy), 8);
  else S += plk(hx, hy, 92, -16 + 14 * Math.sin(t * 3), 8 * Math.sin(t * 2.6), 1.05);
  S += pinchH(hx + j, hy, 0.82, -10);
  if (out && u < pl + 0.6) S += op(1 - (u - pl) / 0.6, G(H[0], H[1], 1, P_("M-40 -20 L-76 -44 M0 -36 L0 -80 M40 -20 L70 -40", "#d8392e", 9)));
  if (u > sv) S += seven(H[0], H[1] + 8, 1.05, t, u - sv, 0.13) + tag("×٧ ؟", 104, 206, nk(u, 0, "سبعة؟"), ORANGE, 42);
  return S;
});
// 1: تيتة بتحذّر
shot(1, camMove([320, 560, 1.0], [320, 570, 1.06]), function (u, d, t) {
  var S = wall(t, "#ead9c4"), k = ease((u - 0.2) / 0.5), fr = nk(u, 1, "بتخاف");
  S += manW(470, 700, 0.86, t, { gray: 1, mood: "worry", look: [-9, 2], over: fr > 0 ? [0, 1].map(function (i) { var p = wrap(t * 0.8 + i / 2, 0, 1); return op(1 - p, dropS(150 - i * 296, -60 + p * 130, 0.6, "#bfe0ef")); }).join("") : "" });
  S += G(lerp(-300, 0, k), 0, 1, granF(160, 720, 0.98, t, {}) + hand(296, 905 + 6 * Math.sin(t * 9), 1.35, -14 + 12 * Math.sin(t * 9)));
  S += pbub(268, 330, (u - 0.5) / 0.35, shape("M-190 -84 H190 Q214 -84 214 -60 V44 Q214 68 190 68 H-20 L-60 118 L-76 68 H-190 Q-214 68 -214 44 V-60 Q-214 -84 -190 -84 Z", "#f8f2e4", false, 3.4) + T("اوعى! هيطلع", 0, -20, 44, INK, 800) + T("مكانها سبعة", 0, 40, 48, ORANGE, 900));
  return S;
});
// 2: المراية: واحدة، وبعدين كتير
function mirror(t, inner) { return tiles(t) + R(24, 216, 592, 720, "#8c6a4a", 3.4, 40) + R(50, 242, 540, 668, "#dfeaea", 3, 28) + clipD("M52 272 Q52 244 80 244 H560 Q588 244 588 272 V908 H52 Z", P_("M80 420 L220 280 M80 500 L300 280", "#f6fbfa", 16) + inner) + R(-60, 960, 760, 200, "#f4efe4", 3, 10); }
shot(2, camMove([320, 560, 1.0], [320, 520, 1.12]), function (u, d, t) {
  var a = cue(2, "ونلاقي"), n = 1 + 11 * clamp((u - a) / 1.4), b = u < a ? 1 : n;
  return mirror(t, manW(320, 650, 1.14, t, { gray: b, gl: 1, mood: "worry", look: [0, -8] })) + cal(110, 880, 1.1, ar(1 + Math.floor(clamp((u - a) / 1.4) * 7)), (u - 0.4) / 0.3, "شهر") + qMark(520, 850, nk(u, 2, "كتير؟"), t, 1.25);
});
// 3: ندخل تحت جلد الراس
shot(3, function (u, d) { var k = ease((u - d * 0.38) / (d * 0.5)); return [320, 560, lerp(1.0, 1.04, k)]; }, function (u, d, t) {
  var x = 268, y = 700, s = 1.12, H = SP(x, y, s), k = ease((u - 0.25) / 0.5), z = ease((u - d * 0.42) / (d * 0.5)), r = lerp(130, 900, z * z), cx = lerp(lerp(560, H[0] + 10, k), 320, z), cy = lerp(lerp(200, H[1] + 24, k), 560, z), sc = lerp(0.42, 1, z);
  return wall(t, "#dfe7dc") + sideM(x, y, s, t, { look: [2, -8], brow: "up", gray: 1 }) + lensW(cx, cy, r, G(-320 * sc, -560 * sc, sc, fsec(t, { w: 1 })), 0);
});
// 4: البصيلة
shot(4, camMove([320, 560, 1.0], [320, 620, 1.12]), function (u, d, t) { var k = nk(u, 4, "كيس"); return fsec(t, { glow: clamp(k), glowY: 800 }) + lab("البصيلة", 480, 940, 340, 822, nk(u, 4, "البصيلة.") + 0.3, ORANGE, 44); });
// 5: بصيلة = شعرة
shot(5, camMove([320, 600, 1.1], [320, 540, 1.0]), function (u, d, t) {
  var a = cue(5, "بتطلّع"), g = clamp((u - a) / 1.5);
  return fsec(t, { grow: u < a ? 0 : 0.06 + 0.94 * ease(g), glow: 0.7 }) + tag("١ بصيلة = ١ شعرة", 320, 1000 - 30, nk(u, 5, "واحدة"), OLIVE, 46);
});
// 6: سبعة مش هيعدّوا
shot(6, camMove([320, 560, 1.0], [320, 560, 1.55]), function (u, d, t) {
  var k = nk(u, 6, "سبعة.");
  return fsec(t, { mult: 0.25 + 0.75 * ease(u / 0.8) }) + G(320, SF - 34, 1, [-1, 1].map(function (z) { return P_("M" + z * 60 + " " + f(-20 + 6 * Math.sin(t * 16)) + " l" + z * 26 + " -16 M" + z * 50 + " -44 l" + z * 14 + " -26", "#d8392e", 8); }).join("")) + noC(320, 380, 1.0, k) + tag("زحمة!", 430, 760, nk(u, 6, "مكان"), RED_, 32);
});
// 7: خلايا اللون
shot(7, function (u, d) { var k = ease(u / 1.5); return [320, lerp(560, 795, k), lerp(1.0, 4.3, k * k)]; }, function (u, d, t) { return fsec(t, { cells: 7, grow: 1 }) + G(320, 868, 1 / 4.3, tag("خلايا اللون", 0, 0, nk(u, 7, "تلوّن"), ORANGE, 52)); });
// 8: الميلانين
shot(8, function (u, d) { var k = ease((u - cue(8, "وهي") + 0.2) / 1.1); return [320, lerp(785, 560, k), lerp(4.3, 1.05, k)]; }, function (u, d, t) {
  var a = cue(8, "بتحط"), b = cue(8, "وهي"), g = clamp((u - a) / 0.5);
  return fsec(t, { gran: g, grow: 1, nbCells: 1 }) + (u < b ? G(320, 862, 1 / 4.3, tag("الميلانين", 0, 0, nk(u, 8, "الميلانين،"), INK, 54)) : "") + (u > b ? tag("لون شعرك", 320, 1000 - 30, nk(u, 8, "شعرك"), ORANGE, 46) : "");
});
// 9: الخلايا بتبطّل
shot(9, camMove([320, 792, 4.1], [320, 790, 4.5]), function (u, d, t) {
  var a = cue(9, "بتقل") - 0.2, n = 7 - 7 * clamp((u - a) / Math.max(0.8, d - a - 0.5));
  return fsec(t, { cells: n, gran: clamp(n / 7) * 0.8, w: 0.3 * (1 - n / 7) }) + G(372, 725, 1 / 4.3, cal(0, 0, 1.25, ar(Math.round(25 + (7 - n) * 4)), (u - 0.3) / 0.3, "السن")) + (n < 5 ? G(286, 752, 1 / 4.3, zzz(0, 0, t, 1, INK)) : "");
});
// 10: تطلع بيضا
shot(10, function (u, d) { var k = ease((u - 0.3) / (d * 0.6)); return [320, lerp(780, 470, k), lerp(3.4, 1.35, k)]; }, function (u, d, t) {
  var w = clamp((u - 0.1) / (cue(10, "بيضا.") - 0.1));
  return fsec(t, { cells: 0, w: 0.2 + 0.8 * w }) + tag("من غير صبغة", 410, 640, nk(u, 10, "غير"), BLUE, 30) + op(nk(u, 10, "بيضا."), sparkle(345, 300, t, 1, 6, 80));
});
// 11: النتف، والبصيلة مكانها
shot(11, function (u, d) { var a = cue(11, "بتشيل") - 0.1, p = ease((u - 0.1) / 0.6), k = ease((u - cue(11, "لكن") + 0.1) / 0.8); return [320, lerp(lerp(500, 385, p), 640, k), lerp(lerp(1.0, 0.7, p), 1.2, k)]; }, function (u, d, t) {
  var a = cue(11, "بتشيل") - 0.1, k = ease((u - a) / 0.8), P = fhair(320, 5, t), q = P[P.length - 1], ap = ease(u / 0.6), j = u < a ? 2.4 * Math.sin(t * 36) * clamp(u / 0.8) : 0, dx = 60 * k + j, dy = -350 * k, bk = nk(u, 11, "البصيلة");
  return fsec(t, { cells: 0, w: 1, dy: dy || 0.01, dx: dx, glow: clamp(bk) }) + pinchH(q[0] + dx + (1 - ap) * 340, q[1] + dy + 14, 0.8, -8) + lab("لسه مكانها!", 400, 935, 338, 822, bk, OLIVE, 40);
});
// 12: شعرة جديدة بيضا
shot(12, camMove([320, 640, 1.16], [320, 545, 1.0]), function (u, d, t) {
  var a = cue(12, "بتطلّع") - 0.1, g = clamp((u - a) / 1.6);
  return fsec(t, { cells: 0, w: 1, grow: u < a ? 0 : 0.05 + 0.95 * ease(g) }) + cal(120, 300, 1.15, ar(1 + Math.floor(clamp((u - 0.2) / 2.2) * 3)), (u - 0.1) / 0.3, "شهر") + tag("بيضا تاني", 320, 970, nk(u, 12, "بيضا"), BLUE, 40) + op(nk(u, 12, "بيضا"), sparkle(345, 270, t, 1, 5, 70));
});
// 13: الجيران زي ما هم
shot(13, function (u, d) { var c = cue(13, "لأن"), k = ease((u - c + 0.3) / 1.1); return [320, lerp(540, 780, k), lerp(1.0, 1.85, k)]; }, function (u, d, t) {
  var c = cue(13, "لأن"), S = fsec(t, { cells: 0, w: 1, nbCells: 1 });
  if (u < c) S += [-2, -1, 1, 2].map(function (i, j) { return check(320 + i * GAPX + 30, 220 + (j % 2) * 30, (u - cue(13, "جنبها") - j * 0.13) / 0.3); }).join("") + tag("ولا حسّوا", 320, 970, nk(u, 13, "بيحس"), OLIVE, 44);
  else S += G(320, 925, 0.55, tag("كل بصيلة لوحدها", 0, 0, nk(u, 13, "بصيلة"), ORANGE, 52));
  return S;
});
// 14: السبعة منين
shot(14, camPush(320, 560, 1.0, 1.12), function (u, d, t) {
  var S = paper() + sunray(320, 600, t), i; S += manW(320, 690, 1.2, t, { gray: 7, mood: "worry", look: [9 * Math.sin(t * 2), -8] });
  for (i = 0; i < 7; i++) { var a = Math.PI * (1.02 + 0.96 * i / 6), k = (u - i * 0.07) / 0.3; S += pbub(320 + Math.cos(a) * 238, 560 + Math.sin(a) * 270 + 7 * Math.sin(t * 4 + i), k, circle(0, 0, 36, "#4a5360", false, 3) + wh("M-6 20 Q-14 -4 8 -20", 6) ); }
  return S + qMark(320, 940, nk(u, 14, "منين؟"), t, 1.25);
});
// 15: نتف ومن غير نتف
shot(15, camMove([320, 550, 1.0], [320, 560, 1.04]), function (u, d, t) {
  var S = paper(), n = clamp((u - 0.4) / (d - 1.0)), C = "M-138 -200 H138 V210 H-138 Z";
  [[166, "من غير نتف", "#e9efdc", OLIVE, 0.3, "منتفتش."], [474, "بينتف", "#fbe6dc", ORANGE, 0.5, "نتفت"]].forEach(function (q, i) { var kk = clamp(nk(u, 15, q[5])); S += pbub(q[0], 590, (u + 0.2 - i * 0.12) / 0.3, card(-146, -210, 292, 520, q[2]) + clipD(C, manW(0, 44, 0.62, t + i, { gray: 1 + 11 * n, mood: i ? "worry" : "calm" }) + (i ? tweezB(40 + 8 * Math.sin(t * 5), -140 + 6 * Math.sin(t * 5), 0.45, -40, 6) : "")) + line(-146, 210, 146, 210, INK, 2.6) + G(0, 0, 1 + 0.07 * Math.sin(kk * 3.14), T(q[1], 0, 275, 40, q[3], 900))); });
  return S + cal(320, 290, 1.25, ar(Math.round(1 + 9 * n)), (u - 0.1) / 0.3, "سنة") + tag("نفس الشيب", 320, 970, nk(u, 15, "سواء"), BLUE, 44);
});
// 16: بيدوّر في المراية
shot(16, camMove([320, 560, 1.0], [330, 500, 1.2]), function (u, d, t) {
  var a = cue(16, "بتدوّر"), k = ease((u - a + 0.3) / 0.6), sx = 330 + 100 * Math.sin((u - a) * 1.7), sy = 335 + 26 * Math.cos((u - a) * 2.3), M = function (z) { return manW(320, 640, 1.3, t, { gray: z ? 12 : 1 + 6 * clamp((u - cue(16, "فبتشوف")) / 1.2), gl: z ? 1 : 0.6, look: [0, -10], mood: "worry" }); };
  var S = mirror(t, M(0)), m = 1.7; if (k > 0) S += lensW(lerp(760, sx, k), lerp(900, sy, k), 116, G(-sx * m, -sy * m, m, R(0, 0, 640, 1045, "#dfeaea", 0) + M(1)), 0);
  return S + tag("كانت موجودة!", 325, 850, nk(u, 16, "مكنتش"), ORANGE, 44);
});
// 17: النتف مش كويس
shot(17, camMove([330, 540, 1.0], [320, 520, 1.1]), function (u, d, t) {
  var x = 268, y = 720, s = 1.12, H = SP(x, y, s), hx = H[0] + 70 + 5 * Math.sin(t * 20), hy = H[1] - 100;
  return wall(t, "#f0d9cb") + sideM(x, y, s, t, { eye: "wince", mouth: "ow" }) + wh("M" + f(H[0]) + " " + f(H[1] + 8) + " Q" + f(H[0] + 10) + " " + f(H[1] - 60) + " " + f(hx) + " " + f(hy), 8) + pinchH(hx, hy, 0.82, -10) + noX(H[0] + 110, H[1] - 66, 124, nk(u, 17, "النتف"));
});
// 18: التهاب وشعرة لجوه
shot(18, function (u, d) { var c = cue(18, "أو"), k = ease((u - c + 0.2) / 0.9); return [lerp(320, 345, k), lerp(640, 590, k), lerp(1.12, 1.75, k)]; }, function (u, d, t) {
  var c = cue(18, "أو"), r = ease(nk(u, 18, "يلهب", 0.7)), n = Math.min(3, Math.floor(u / 0.45)), up = u < 1.35 ? Math.abs(Math.sin(u / 0.45 * 3.14)) : 0;
  if (u < c) return fsec(t, { cells: 0, w: 1, red: 0.25 * clamp(u / 1.3) + 0.75 * r, bump: r, dy: -70 * up || 0.01 }) + (r > 0 ? [0, 1, 2].map(function (i) { return op(0.5 + 0.5 * Math.sin(t * 6 + i), P_("M" + (400 + i * 44) + " 440 q14 -18 0 -36 t0 -36", "#e0563c", 7)); }).join("") : "") + tag("التهاب", 470, 940, r, RED_, 44);
  return fsec(t, { cells: 0, red: 0.9, bump: 1, ingrow: 0.35 + 0.65 * ease((u - c) / 1.6) }) + G(345, 852, 0.5, tag("نامية لجوه الجلد", 0, 0, nk(u, 18, "لجوه"), RED_, 48));
});
// 19: البصيلة بتتلف
shot(19, camMove([320, 600, 1.25], [320, 540, 1.0]), function (u, d, t) {
  var a = cue(19, "تتلف،") - 0.5, k = ease((u - a) / 1.0), n = nk(u, 19, "متطلعش");
  return fsec(t, { cells: 0, none: 1, red: 0.6 * (1 - k), shrink: k }) + (n > 0 ? op(n, P_("M320 " + (SF - 30) + " C324 400 340 330 366 230", "#8a8f94", 7, ' stroke-dasharray="4 18"')) + noC(345, 320, 0.8, n) : "") + tag("خلاص.. مفيش شعرة", 320, 970, nk(u, 19, "خالص."), RED_, 42);
});
// 20: قصها أو اصبغها
shot(20, camMove([310, 520, 1.0], [300, 470, 1.2]), function (u, d, t) {
  var x = 268, y = 720, s = 1.12, H = SP(x, y, s), c = cue(20, "قصها"), e = cue(20, "أو") - 0.1, cut = u > c + 0.6, fl = clamp((u - c - 0.6) / 1.0), dy = ease((u - e) / 0.4), S = wall(t, "#dfe7dc");
  S += sideM(x, y, s, t, { mouth: u > c ? "smile" : "", look: [0, -9], brow: "up", over: dy > 0 ? wh("M40 -240 C0 -262 -60 -262 -120 -236", 7, mix(WH, HKL, clamp((u - e - 0.4) / 0.7))) : "" });
  var hr = function (r) { return wh("M0 8 Q-6 -60 20 -130", 8); };
  if (!cut) S += G(H[0], H[1], 1, hr(), 3 * Math.sin(t * 3)); else { S += wh("M" + f(H[0]) + " " + f(H[1] + 8) + " v-12", 8); if (fl < 1) S += op(1.4 - fl * 1.4, G(H[0] + 70 * fl, H[1] - 10 + 250 * fl * fl - 60 * fl, 1, hr(), 160 * fl)); }
  var inn = ease((u - c + 0.5) / 0.5); if (inn > 0 && dy < 1) S += scis(H[0] + 128 + (1 - inn) * 400 + dy * 460, H[1] - 14, 0.85, 0, u < c + 0.4 ? 0.9 : Math.max(0.05, 0.9 * (1 - clamp((u - c - 0.4) / 0.2)))); 
  if (u > c && u < e) S += tag("من عند الجلد", 200, 250, nk(u, 20, "عند"), OLIVE, 36);
  if (dy > 0) { var bx = lerp(700, H[0] + 60 - 70 * Math.sin((u - e) * 3), dy); S += dyeB(bx, H[1] + 30, 0.95, -28) + tag("أو صبغة", 190, 250, nk(u, 20, "اصبغها."), ORANGE, 42); }
  return S;
});
// 21: الدراسة: شعرة بيضا رجعت للونها
shot(21, camMove([320, 550, 1.0], [320, 550, 1.05]), function (u, d, t) {
  var b = cue(21, "رجع") - 0.2, k = clamp((u - b) / 1.3), S = glowDefs() + bgCol("#dbe5ea"), i; for (i = 0; i < 6; i++) S += R(-60 + i * 130, 180, 96, 120, i % 2 ? "#c3d3da" : "#cfdde3", 2, 6);
  S += R(-900, 900, 2440, 900, "#c9b48c", 3);
  S += person(112, 900 - 90 * 3.4, 3.4, Object.assign({}, POSE.STAND, { ua1: 44, fa1: -26 + 4 * Math.sin(t * 2), ua2: 70, fa2: 6, hd: 8 + 3 * Math.sin(t * 1.7) }), { who: "fikri", coat: 1, eyes: 1 });
  var hd = "M-60 250 C-20 120 50 20 -10 -80 C-40 -140 0 -210 40 -260", g = R(-260, -260, 520, 520, "#eef6f4", 0) + G(0, 0, 1, P_(hd, INK, 66) + P_(hd, WH, 58));
  // اللون بيرجع من الجدر
  g += '<path d="' + hd + '" pathLength="100" stroke="#6b4226" stroke-width="58" fill="none" stroke-dasharray="' + f(100 * k) + ' 200"/>' + P_("M-70 200 q30 10 50 24 M-46 130 q30 8 56 24 M-20 70 q28 6 54 26 M0 10 q26 0 54 16 M-20 -40 q24 -4 52 4 M-40 -90 q24 -8 54 -8 M-44 -140 q28 -4 54 2 M-24 -190 q26 0 52 12", INK, 2.6, ' opacity=".45"');
  for (i = 0; i < 12; i++) { var p = wrap(t * 0.3 + i / 12, 0, 1); g += op(k * Math.sin(p * 3.14), circle(-60 + 60 * p + 14 * Math.sin(i * 3), 220 - 420 * p, 6, "#2b1509", false, 0)); }
  S += lensW(398, 590, 186, g, 0) + tag("دراسة ٢٠٢١", 420, 300, nk(u, 21, "ألفين"), BLUE, 44) + tag(k > 0.6 ? "رجعت للونها!" : "شعرة بيضا", 400, 870, (u - 0.6) / 0.3, k > 0.6 ? ORANGE : INK, 42);
  return S + op(clamp(k * 2 - 1), sparkle(410, 590, t, 1, 7, 230));
});
// 22: في الإجازة خمس شعرات رجعوا
shot(22, camMove([320, 560, 1.0], [320, 540, 1.04]), function (u, d, t) {
  var S = beach(t, 520, 690), a = cue(22, "خمس"), b = cue(22, "رجعوا"), i, k = ease((u - a + 0.3) / 0.5), P = { tr: -128, th1: -8, sh1: 24, th2: -14, sh2: 30, ua1: 100, fa1: 14, ua2: 60, fa2: -20, hd: 4 };
  S += palm(600, 930, 0.95, t);
  S += P_("M96 730 L210 880 L520 892", INK, 25) + P_("M96 730 L210 880 L520 892", "#f2ede0", 18) + P_("M96 730 L210 880 L520 892", ORANGE, 6) + P_("M150 805 L120 980 M480 890 L500 980 M230 884 L210 980", INK, 13) + P_("M150 805 L120 980 M480 890 L500 980 M230 884 L210 980", "#a8794a", 8);
  S += person(218, 846, 2.9, P, { who: "nw", eyes: 0, beard: 1 });
  S += tag("٣٥ سنة", 130, 220, nk(u, 22, "خمسة"), BLUE, 42);
  if (k > 0) { var g = R(-220, -220, 440, 440, HK, 0) + P_("M-200 60 C-80 0 80 0 200 60 M-200 120 C-80 60 80 60 200 120 M-200 0 C-80 -60 80 -60 200 0", HKL, 6); for (i = 0; i < 5; i++) { var q = clamp((u - b - i * 0.24) / 0.4), xx = (i - 2) * 54, dd = "M" + xx + " 150 C" + (xx - 18) + " 60 " + (xx + 22) + " -30 " + (xx + 4) + " -96"; g += wh(dd, 11, mix(WH, "#8a5a38", q)) + G(xx + 4, -104, 1, circle(0, 0, 21, q > 0.5 ? OLIVE : "#f8f2e4", false, 3) + T(ar(i + 1), 0, 10, 28, q > 0.5 ? "#fff" : INK, 900)); } S += line(150, 640, 260, 540, INK, 4 * k, ' stroke-dasharray="10 9"') + G(400, 440, k, lensW(0, 0, 178, g, 0)); }
  return S + cal(535, 962, 1.1, ar(Math.max(1, Math.round(14 * clamp((u - cue(22, "إجازة") + 0.6) / 1.0)))), nk(u, 22, "إجازة"), "يوم");
});
// 23: إنت اللي محتاج إجازة
shot(23, camMove([320, 580, 1.12], [320, 560, 1.0]), function (u, d, t) {
  var a = cue(23, "يمكن"), th = clamp((u - cue(23, "مش")) / 1.3), S = beach(t, 600, 760) + palm(80, 1010, 1.25, t), i;
  var vac = u > a - 0.1;
  if (th > 0 && th < 1) S += tweezB(lerp(430, 600, th), lerp(700, 650, th) - 420 * Math.sin(th * 3.14), 0.42 * (1 - 0.4 * th), th * 700, 5);
  if (th >= 1 && u < cue(23, "مش") + 2) { var q = (u - cue(23, "مش") - 1.3) / 0.7; S += op(1 - q, P_("M570 640 l-24 " + f(-50 * q - 10) + " M600 636 v" + f(-70 * q - 10) + " M630 640 l24 " + f(-50 * q - 10), "#fff", 9)); }
  S += manW(320, 640, 1.18, t, { gray: 2, mood: "smile", glass: vac, look: [6, -4] });
  // عصير
  var gx = 520, gy = 885 + 5 * Math.sin(t * 2); S += pbub(gx, gy, (u - a) / 0.35, P_("M26 -70 L58 -170", INK, 13) + P_("M26 -70 L58 -170", "#fff", 8) + shape("M-58 -80 H58 L40 90 H-40 Z", "#f6a53c", true, 3.4) + R(-34, -58, 26, 26, "#fff5dc", 2, 5, ' opacity=".8"') + R(4, -30, 26, 26, "#fff5dc", 2, 5, ' opacity=".8"') + circle(-58, -84, 32, "#ffd45e", false, 3.2) + P_("M-58 -112 V-56 M-86 -84 H-30 M-78 -104 L-38 -64 M-38 -104 L-78 -64", "#f0a53c", 3.4) + tube([[96, 60], [62, 34], [30, 26], [-34, 26]], 24, SKINB) + tube([[96, 84], [62, 62], [30, 54], [-28, 54]], 24, SKINB));
  if (vac) S += sparkle(320, 600, t, ease((u - a) / 0.3) * (1 - clamp((u - a - 1.4) / 0.5)), 6, 210);
  return S + tag("محتاج إجازة!", 320, 990 - 20, nk(u, 23, "إجازة!"), ORANGE, 48);
});
// 24: المتابعة
shot(24, camMove([320, 540, 1.0], [320, 530, 1.05]), function (u, d, t) {
  var lk = cue(24, "لايك") - 0.15, tap = cue(24, "وتابعنا") + 0.15, pr = u > tap, s = paper() + pageCard(t, pr, pop((u - 0.05) / 0.35)), hp = ease((u - tap + 0.6) / 0.5) - ease((u - tap - 0.3) / 0.6), hx = lerp(620, 470, hp), hy = lerp(900, 670, hp) + (Math.abs(u - tap) < 0.1 ? 8 : 0);
  if (hp > 0.01) s += hand(hx, hy, 1.1, -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap) / 0.3), 6, 170);
  s += likeIcon(130, 890, (u - lk) / 0.3, t);
  for (var i = 0; i < 3; i++) { var q = wrap(t * 0.7 + i / 3, 0, 1); s += op(ease((u - lk) / 0.3) * (1 - q), heart(130 + (i - 1) * 40, 830 - q * 120, 0.5, "#e0424b")); }
  return s;
});
