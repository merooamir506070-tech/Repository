// ══ المشاهد ══
// 0: زي أول مشهد في المرجع (برسمنا): الصرصار يمشي على الودن، يدخل الفتحة، والصورة تدوب للقطاع
shot(0, function (u, d) { var k = ease((u - 1.5) / 0.6); return u < 1.75 ? [lerp(330, 312, u / 1.75), 550, lerp(0.98, 1.3, ease(u / 1.75))] : [lerp(300, 360, clamp((u - 1.75) / (d - 1.75))), 560, 1.05]; }, function (u, d, t) {
  var a = "", b = "", f1 = ease((u - 1.55) / 0.4);
  if (f1 < 1) { var k = clamp(u / 1.45), P = along([[130, 50], [70, 34], [10, 30], [-60, 36], [-130, 38]], k); a = glowDefs() + bgCol("#d9d3c6") + R(420, 700, 700, 900, "#b9c4c2", 0, 60) + hatchAll(.2) + earOut(330, 540, 1.08, t, { over: bugIn(P[0], P[1], 184 + 5 * Math.sin(t * 9), 0.62, t) }); }
  if (f1 > 0) { var p = lerp(0.12, 0.62, clamp((u - 1.55) / (d - 1.55))); b = secBg() + earSec(t, { bug: onFloor(p, 0.95, t, { v: 20 }) }); }
  return a + (f1 > 0 ? op(f1, b) : "");
});
// 1: نايم ويصحى مفزوع
function bedTop(t, o) { o = o || {}; var S = glowDefs() + bgCol(o.sheet || "#8fa6bd") + hatchAll(.3), i; for (i = 0; i < 7; i++) S += P_("M" + (-200 + i * 170) + " 1300 q30 -300 -20 -700", "#7b93ab", 5); return S + shape("M20 270 C120 230 520 230 620 270 C690 330 690 720 620 780 C520 820 120 820 20 780 C-50 720 -50 330 20 270 Z", "#f3efe4", true, 4) + P_("M60 330 q50 20 80 60 M580 330 q-50 20 -80 60 M60 730 q50 -20 70 -60 M580 730 q-40 -10 -70 -60", "#cfc8b6", 5); }
function blk(y) { return shape("M-300 " + y + " C-100 " + (y - 34) + " 100 " + (y + 26) + " 320 " + (y - 6) + " C540 " + (y - 34) + " 740 " + (y + 20) + " 940 " + y + " V1900 H-300 Z", "#4f7a78", true, 4) + P_("M-300 " + (y + 40) + " C-100 " + (y + 6) + " 100 " + (y + 66) + " 320 " + (y + 34) + " C540 " + (y + 6) + " 740 " + (y + 60) + " 940 " + (y + 40), "#8db5b0", 9) + P_("M120 " + (y + 90) + " q40 120 -10 300 M480 " + (y + 90) + " q-30 140 20 300", "#3a5f5d", 5); }
function moon(k) { return '<rect x="-900" y="-900" width="2440" height="2900" fill="#16243f" opacity="' + f(0.5 * k) + '"/>'; }
shot(1, function (u, d) { var w = cue(1, "وفجأة"); var k = ease((u - w) / 0.35); return [320 + (u > w && u < w + 0.6 ? 10 * Math.sin(u * 60) : 0), 550, lerp(0.94, 1.12, k)]; }, function (u, d, t) {
  var w = cue(1, "وفجأة") + 0.1, a = u > w, k = ease((u - w) / 0.3), S = bedTop(t), n = nk(u, 1, "خربشة");
  S += faceF(320, 530, 1.2, t, { eyes: a ? "wide" : "shut", mouth: a ? "o" : "sleep", tilt: a ? 6 * Math.sin(t * 13) * clamp(1.6 - u + w) - 4 : -8, sweat: a }) + blk(830) + moon(1 - 0.75 * k);
  if (!a) S += zzz(470, 380, t, 1, "#f8f2e4"); else { S += waves(520, 540, t, 3, ORANGE, 46, -1.1, 1.1, k) + palmE(lerp(700, 536, k), lerp(900, 590, k), 1.0, -14); }
  return S + (n > 0 ? tag("زززز!", 510, 350, n, ORANGE, 46) + tag("خرررش", 130, 360, nk(u, 1, "وزنّة"), ORANGE, 38) : "");
});
// 2: علامات الاستفهام
shot(2, camMove([330, 570, 0.86], [330, 575, 1.06]), function (u, d, t) {
  var S = glowDefs() + bgCol("#d9d3c6") + hatchAll(.2) + earOut(330, 580, 1.35, t, {});
  S += glowC(330 + HX * 1.35, 580 + HY * 1.35, 0, "gB", 0) + bugT(330 + 250, 700 + 10 * Math.sin(t * 2), 0.8, 196 + 8 * Math.sin(t * 2.6), t, { v: 5 });
  return S + qMark(170, 440, nk(u, 2, "إزاي؟"), t, 1.2) + qMark(500, 400, nk(u, 2, "وليه"), t + 1, 1.0) + arrow(500, 640, 340, 632, ORANGE, 12, nk(u, 2, "إزاي؟", 0.6));
});
// 3: القطاع والمسطرة
shot(3, camMove([210, 560, 1.35], [352, 560, 0.98]), function (u, d, t) {
  var k = ease(nk(u, 3, "طوله", 0.9)), S = secBg() + earSec(t, {}), i, x1 = lerp(150, 498, k), m = nk(u, 3, "ضيق", 1.0);
  if (m > 0) S += P_(smooth(edge(function (p) { return cc(p)[1]; }, -0.05, -0.05 + 1.0 * clamp(m))), "#f8f2e4", 7, ' stroke-dasharray="16 14"');
  if (k > 0.02) { S += R(150, 800, x1 - 150, 62, "#f7dc8c", 3.6, 6); for (i = 0; i <= 25; i++) { var x = 150 + i * 13.92; if (x <= x1) S += line(x, 800, x, 800 + (i % 10 === 0 ? 34 : i % 5 === 0 ? 25 : 15), INK, 3); } S += line(150, 660, 150, 800, INK, 3, ' stroke-dasharray="8 8"') + (k > 0.95 ? line(498, 660, 498, 800, INK, 3, ' stroke-dasharray="8 8"') : ""); }
  return S + tag("٢٫٥ سم", 324, 915, nk(u, 3, "اتنين"), ORANGE, 48) + tag("قناة الودن", 330, 405, (u - 0.25) / 0.3, BLUE, 34);
});
// 4: ضلمة ودافي
shot(4, camMove([230, 570, 1.08], [300, 570, 1.38]), function (u, d, t) {
  var dk = ease(nk(u, 4, "ضلمة", 0.6)), hot = ease(nk(u, 4, "ودافي", 0.6)), i, id = "dkg" + (++CLIPN), p = lerp(-0.42, -0.02, ease((u - 1.6) / 2.2)), ov = "";
  ov += '<linearGradient id="' + id + '" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#1d0a12" stop-opacity="0"/><stop offset=".45" stop-color="#1d0a12" stop-opacity=".62"/><stop offset="1" stop-color="#1d0a12" stop-opacity=".86"/></linearGradient>' + op(dk, '<path d="' + canD(0, 1.05) + '" fill="url(#' + id + ')"/>' + drumS(t, {}));
  if (hot > 0) for (i = 0; i < 5; i++) { var x = 230 + i * 56, q = wrap(t * 0.5 + i / 5, 0, 1); ov += op(hot * Math.sin(q * 3.14), P_("M" + x + " " + f(630 - q * 50) + " q-12 -14 0 -28 t0 -28", "#ff9a4a", 7)); }
  return secBg() + earSec(t, { over: ov }) + bugS(cc(p)[0] - 14, 648, 0.92, t, { v: p > -0.04 ? 3 : 14 }) + tag("ضلمة", 260, 410, nk(u, 4, "ضلمة"), BLUE, 36) + tag("دافي", 420, 410, nk(u, 4, "ودافي"), ORANGE, 36) + tag("مخبأ مثالي!", 330, 780, nk(u, 4, "مخبأ"), OLIVE, 38);
});
// 5: بالليل، صراصير ناحية المخدة
shot(5, function (u, d) { var k = ease(u / d); return [320, lerp(660, 560, k), lerp(0.92, 1.1, k)]; }, function (u, d, t) {
  var S = bedTop(t), c = cue(5, "صراصير"), i; S += faceF(320, 500, 1.12, t, { eyes: "shut", mouth: "sleep", tilt: -12 }) + blk(800) + moon(1);
  var A = [[[-60, 960], [90, 860], [60, 720], [60, 640], [84, 580]], [[700, 980], [560, 880], [600, 760], [560, 680]], [[320, 1120], [380, 980], [300, 900], [330, 850]]];
  A.forEach(function (P, j) { var q = clamp((u - (j ? c - 0.9 + j * 0.2 : 0.4)) / (j ? 2.0 : d - 0.8)); if (q <= 0) return; var a = along(P, q), b = along(P, Math.min(1, q + 0.02)), a0 = q > 0.97 ? along(P, q - 0.03) : a, b0 = q > 0.97 ? a : b; S += E(a[0] + 6, a[1] + 14, 44, 16, "#0e1828", 0, ' opacity=".4"') + bugT(a[0], a[1], j ? 0.5 : 0.62, Math.atan2(b0[1] - a0[1], b0[0] - a0[0]) * 57.3, t, { v: q < 1 ? 20 : 3 }); });
  return S + zzz(440, 340, t, 1, "#f8f2e4") + circle(560, 290, 38, "#f7e7a8", false, 0) + circle(576, 280, 34, "#4c5f7a", false, 0);
});
// 6: ٢٤ حشرة
shot(6, camMove([320, 520, 1.12], [320, 570, 0.98]), function (u, d, t) {
  var S = tiles(t, "#d3e2df"), c0 = cue(6, "طلّعوا"), c1 = cue(6, "حشرة"), n = Math.floor(counter(u, c0, c1 + 0.2, 0, 24)), i;
  S += faceF(320, 480, 0.74, t, { who: "doc", eyes: "open", mouth: n >= 24 ? "o" : "calm", look: 7 * Math.sin(t * 1.5) });
  S += R(-200, 640, 1040, 700, "#a87a4c", 4) + R(-200, 640, 1040, 20, "#c99a68", 3);
  for (i = 0; i < 24; i++) { var x = 60 + (i % 8) * 74, y = 710 + Math.floor(i / 8) * 88, k = i < n ? 1 : 0; S += circle(x, y, 33, "#eef4f3", false, 3.4) + circle(x, y, 27, "#fff", false, 1.6); if (k) S += G(x, y, 1, i < 10 ? bugT(-2, 0, 0.27, -30 + i * 23, t + i, { v: 2 }) : i < 18 ? flyT(4, 0, 0.42, i * 40) : beetT(0, 0, 0.42, i * 50)); }
  return S + tag("جنوب أفريقيا", 320, 226, nk(u, 6, "جنوب"), BLUE, 34) + (n > 0 ? tag(ar(n) + " حشرة", 320, 975, 1, ORANGE, 48) : "");
});
// 7: المركز الأول
shot(7, camMove([320, 570, 0.98], [320, 560, 1.1]), function (u, d, t) {
  var S = glowDefs() + bgCol("#ecdcb8") + hatchAll(.25), i, k = pop((u - 0.2) / 0.35), h = [[320, 260, "#e0ae3c", "١"], [132, 170, "#b9c2c8", "٢"], [508, 120, "#c98d5a", "٣"]];
  for (i = 0; i < 12; i++) { var a = i / 12 * 6.283 + t * 0.15; S += '<path d="M320 480 L' + f(320 + Math.cos(a) * 1100) + ' ' + f(480 + Math.sin(a) * 1100) + ' L' + f(320 + Math.cos(a + 0.24) * 1100) + ' ' + f(480 + Math.sin(a + 0.24) * 1100) + ' Z" fill="#f7ecce" opacity=".8"/>'; }
  h.forEach(function (q) { S += R(q[0] - 94, 860 - q[1], 188, 700, q[2], 4, 6) + T(q[3], q[0], 860 - q[1] + 92, 82, "#fff", 900); });
  S += flyT(132, 640 + 6 * Math.sin(t * 5), 1.35, -60) + beetT(508, 692, 1.2, -90) + G(320, 596, k, bugS(0, 0, 1.75, t, { v: 5 })) + sparkle(320, 500, t, k, 7, 210);
  S += G(320 + 118, 482 + 4 * Math.sin(t * 5), 0.9 * k, shape("M-34 20 L-42 -26 L-16 -4 L0 -36 L16 -4 L42 -26 L34 20 Z", "#f2c14e", true, 4), 10);
  return S + tag("١٠ من ٢٤", 320, 330, nk(u, 7, "عشر"), ORANGE, 56);
});
// 8: بيدخل بسهولة، الرجوع ✗
shot(8, camMove([220, 570, 1.02], [330, 570, 1.22]), function (u, d, t) {
  var c = cue(8, "بس"), p = lerp(-0.1, 0.36, ease(u / c)), S = secBg() + earSec(t, { bug: onFloor(Math.max(p, -0.02), 0.95, t, { v: u < c ? 20 : 4 }) }), k = nk(u, 8, "الرجوع.");
  S += arrow(140, 445, 330, 445, OLIVE, 15, ease((u - 0.3) / 0.7)) + (u > c ? arrow(345, 770, 150, 770, ORANGE, 15, ease(nk(u, 8, "المشكلة", 0.6))) + crossMark(250, 770, 1.6, k) : "");
  return S + tag("دخول سهل", 240, 380, (u - 0.6) / 0.3, OLIVE, 34) + tag("رجوع؟", 250, 860, nk(u, 8, "المشكلة"), ORANGE, 38);
});
// 9: مش عارف يلف
shot(9, camPush(330, 575, 1.45, 1.6), function (u, d, t) {
  var c = cue(9, "وصعب"), S, r, q = Math.abs(Math.sin(u * 3.2)), dx = 0; if (u < c) { r = -38 * q; } else { r = 0; dx = -0.05 * Math.max(0, Math.sin((u - c) * 5)); }
  S = secBg() + earSec(t, { bug: onFloor(0.42 + dx, 0.98, t, { v: 22, rot: r, dy: r * 0.35 }) });
  if (u < c && q > 0.75) S += G(cc(0.6)[0] - 4, rf(0.56) + 6, (q - 0.75) * 4, star(0, 0, 32, "#f2c14e", t * 40) + star(0, 0, 15, "#fff", 0));
  if (u < c) S += P_("M270 480 C300 430 380 430 410 480", ORANGE, 9, ' stroke-dasharray="18 12"');
  return S + (u < c ? tag("مش عارف يلف", 330, 385, nk(u, 9, "تلف"), ORANGE, 30) : arrow(390, 735, 270, 735, ORANGE, 12, ease((u - c) / 0.5)) + crossMark(330, 735, 1.1, nk(u, 9, "لورا.")));
});
// 10: أعمق
shot(10, camMove([260, 570, 1.25], [430, 570, 1.55]), function (u, d, t) {
  var p = lerp(0.4, 0.62, ease(u / d)), k = ease(nk(u, 10, "لقدام", 0.6)), S = secBg() + earSec(t, { bug: onFloor(p, 0.95, t, { v: 22 }), over: "" });
  for (var i = 0; i < 3; i++) { var q = wrap(t * 0.9 + i / 3, 0, 1); S += op(k * Math.sin(q * 3.14), P_("M" + f(330 + i * 44 + q * 24) + " 425 l24 22 l-24 22", ORANGE, 12)); }
  return S + tag("أعمق!", 440, 370, nk(u, 10, "أعمق."), ORANGE, 44);
});
// 11: الشمع
shot(11, camMove([300, 570, 1.3], [270, 590, 1.85]), function (u, d, t) {
  var k = ease(nk(u, 11, "شمع", 0.6)), S = secBg(), i, ov = "";
  for (i = 0; i < 12; i++) { var q = clamp((u - cue(11, "بتمسك") + 0.4 - i * 0.12) / 0.9), wp = 0.14 + i * 0.024, y1 = i % 2 ? rf(wp) + 18 : flr(wp) - 18; if (q > 0) ov += (i % 3 ? dustP : pollen)(lerp(90 - i * 8, cc(wp)[0], ease(q)), lerp(560 + 40 * Math.sin(i), y1, q * q), 0.36, i * 40 + (q < 1 ? t * 160 : 0), i); }
  S += earSec(t, { wax: 0.35 + 0.7 * k, over: ov + glowC(cc(0.28)[0], flr(0.28) - 10, 100, "glowO", 0.4 * k) + sparkle(cc(0.28)[0], cc(0.28)[1], t, k, 5, 80), bug: onFloor(0.66, 0.95, t, { v: 3 }) });
  return S + tag("شمع الودن", 270, 430, nk(u, 11, "شمع"), OLIVE, 32) + tag("لزج", 200, 745, nk(u, 11, "لزجة"), OLIVE, 28);
});
// 12: رجليه لزقت
shot(12, camPush(262, 600, 1.7, 2.1), function (u, d, t) {
  var k = ease(nk(u, 12, "يلزق", 0.5)), m = cue(12, "وممكن"), dd = ease((u - m) / 0.6), S = secBg() + earSec(t, { wax: 1.0, bug: onFloor(0.34, 0.98, dd > 0.5 ? t * 0.12 : t, { v: lerp(20, 5, k), stuck: 0.2 + 0.8 * k, rot: 3 * Math.sin(t * 14) * k * (1 - dd), dy: 3 }), over: "" });
  for (var i = 0; i < 9; i++) S += lump(170 + i * 26, flr(0.06 + i * 0.075) + 2, 13 + 6 * hash(i), i + 60);
  return S + tag("لزقت!", 270, 475, nk(u, 12, "يلزق"), OLIVE, 30) + (dd > 0 ? op(0.3 * dd, '<rect x="-900" y="-900" width="2440" height="2900" fill="#1a2430"/>') : "");
});
// 13: سد القناة
shot(13, camMove([330, 570, 1.45], [300, 560, 0.98]), function (u, d, t) {
  var a = cue(13, "تزق"), pp = lerp(0.52, 0.76, ease((u - a) / 1.2)), bl = nk(u, 13, "وتسد"), S = secBg() + earSec(t, { push: pp, wax: 0.8, bug: onFloor(pp - 0.31, 0.95, t, { v: 20 }) }), i;
  for (i = 0; i < 4; i++) { var q = wrap(t * 0.55 + i / 4, 0, 1), x = lerp(-60, cc(pp)[0] - 62, q); if (bl > 0) S += op(Math.min(1, q * 4) * (1 - q * 0.7), P_("M" + f(x) + " 510 q26 64 0 128", BLUE, 9)); }
  S += bl > 0 ? pbub(150, 330, bl, card(-104, -52, 208, 104) + '<g transform="translate(-52 0)">' + shape("M-26 -12 H-8 L14 -32 V32 L-8 12 H-26 Z", BLUE, true, 3.4) + line(-30, -34, 26, 34, ORANGE, 9) + '</g>' + T("مكتوم", 42, 12, 32, INK, 900)) : "";
  return S + tag("مسدودة", 420, 760, nk(u, 13, "القناة،"), ORANGE, 38);
});
// 14: الطبلة
shot(14, camMove([400, 570, 1.2], [455, 590, 1.75]), function (u, d, t) {
  var S = secBg() + earSec(t, { drum: { vib: 0.25 } }), k = nk(u, 14, "سُمكه");
  S += '<ellipse cx="498" cy="' + f(cc(1)[1]) + '" rx="' + f(46 + 3 * Math.sin(t * 5)) + '" ry="106" fill="none" stroke="' + ORANGE + '" stroke-width="6" stroke-dasharray="16 11" opacity="' + f(clamp(nk(u, 14, "طبلة"))) + '"/>';
  S += tag("طبلة الودن", 420, 420, nk(u, 14, "طبلة"), BLUE, 28);
  return S + pbub(395, 768, k, card(-116, -54, 232, 128) + R(-96, 12, 192, 5, "#fff", 2.4) + P_("M-74 -12 V8 M-74 42 V22", ORANGE, 6) + T("٠٫١ مم", 18, -6, 36, ORANGE, 900) + T("زي سُمك ورقة", 18, 52, 23, INK, 800));
});
// 15: الرفرفة طيارة
shot(15, function (u, d) { return [400 + 4 * Math.sin(u * 47), 565 + 4 * Math.cos(u * 53), lerp(1.3, 1.12, ease(u / d))]; }, function (u, d, t) {
  var S = secBg() + earSec(t, { drum: { vib: 1.3 }, bug: onFloor(0.68, 0.92, t, { v: 16, fl: 1 }) }), k = nk(u, 15, "طيارة");
  S += waves(490, 575, t, 4, ORANGE, 44, -0.9, 0.9, 1) + waves(cc(0.66)[0], 560, t, 3, ORANGE, 40, -2.6, -0.5, 0.8);
  if (k > 0) { var q = ease((u - cue(15, "طيارة")) / 0.9), X = lerp(900, 420, q), Y = 350 + 8 * Math.sin(t * 7); S += G(X, Y, 1.05 * pop(k), G(0, 0, 1, shape("M-140 6 C-130 -26 -90 -32 -40 -32 H90 L130 -84 H156 L146 -10 C140 14 110 22 60 24 H-90 C-120 24 -140 20 -140 6 Z", "#f8f2e4", true, 4) + shape("M-20 6 L60 84 H96 L50 4 Z", "#9fb9cb", true, 4) + shape("M-124 -8 C-116 -22 -104 -24 -92 -24 V-8 Z", BLUE, false, 3) + [0, 1, 2, 3, 4].map(function (i) { return circle(-60 + i * 30, -10, 8, BLUE, false, 2.6); }).join("")), 2 * Math.sin(t * 6)) + op(0.8, P_("M" + f(X + 180) + " " + f(Y - 20) + " h90 M" + f(X + 170) + " " + f(Y + 10) + " h120", INK, 6)); }
  return S;
});
// 16: وجع والتهاب
shot(16, camMove([380, 580, 1.55], [370, 570, 1.12]), function (u, d, t) {
  var a = cue(16, "هتحس"), r = ease(nk(u, 16, "قرصتك،", 0.8)), h = ease(nk(u, 16, "تلتهب.", 0.5)), S = secBg() + earSec(t, { red: clamp(0.15 + 0.7 * r + 0.25 * h), redP: 0.7, drum: { red: 0.5 * r, vib: 0.4 }, bug: onFloor(0.64, 0.92, t, { v: 26, rot: 5 * Math.sin(t * 17), dy: 3 }) }), i;
  for (i = 0; i < 4; i++) S += P_("M" + (330 + i * 17) + " " + f(flr(0.55 + i * 0.05) - 7) + " l12 11", RED_, 5);
  if (u > a) [[300, 455, -20], [400, 440, 10], [470, 465, 30]].forEach(function (q, i) { S += bolt(q[0], q[1], 0.75 * pop((u - a - i * 0.12) / 0.3) * (1 + 0.1 * Math.sin(t * 12 + i)), q[2]); });
  return S + pbub(222, 330, (u - a) / 0.3, '<circle r="104" fill="#f8f2e4" stroke="' + INK + '" stroke-width="5"/>' + clipD("M-101 0 A101 101 0 0 1 101 0 A101 101 0 0 1 -101 0 Z", faceF(0, 14, 0.44, t, { eyes: "squint", mouth: "pain", sweat: 1 }))) + tag("التهاب", 400, 790, nk(u, 16, "تلتهب."), ORANGE, 40);
});
// 17: الطبلة من قدام: خدش وخرم
shot(17, camMove([320, 560, 1.0], [320, 560, 1.14]), function (u, d, t) {
  var S = glowDefs() + bgCol("#c9746a") + hatchAll(.4), i; for (i = 0; i < 5; i++) S += '<circle cx="320" cy="560" r="' + (290 + i * 80 + 5 * Math.sin(t * 2 + i)) + '" fill="none" stroke="#a95349" stroke-width="7" opacity=".5"/>';
  var c = nk(u, 17, "تتجرح", 0.5), h = nk(u, 17, "تتخرم.", 0.4);
  S += drumF(320, 560, 280, t, { scratch: c, hole: h > 0 ? pop(h) : 0, red: 0.3 * clamp(c) });
  if (c < 1.6) { var q = ease((u - 0.2) / 0.9); S += bugT(lerp(-120, 150, q) + 5 * Math.sin(t * 20), 620, 0.95, -8, t, { v: 22 }); } else S += op(1 - (c - 1.6), "");
  return S + tag("خدش", 170, 880, c, ORANGE, 38) + tag("خرم", 480, 880, h, ORANGE, 38);
});
// 18: عود القطن
shot(18, camMove([250, 570, 0.98], [280, 570, 1.12]), function (u, d, t) {
  var a = cue(18, "تدخّل"), q = ease((u - a + 0.2) / 1.3), k = nk(u, 18, "قطن."), x = lerp(-190, 178, q);
  var S = secBg() + earSec(t, { bug: onFloor(0.52, 0.92, t, { v: 9 }) }) + swab(x, 590 + 4 * Math.sin(t * 5), 1.05, 2);
  return S + tag("إيدك إنت!", 330, 360, nk(u, 18, "منك"), ORANGE, 38) + noX(300, 800, 74, k);
});
// 19: بيزق الحشرة
shot(19, camMove([300, 570, 1.15], [420, 575, 1.45]), function (u, d, t) {
  var q = ease((u - 0.2) / (cue(19, "الطبلة") + 0.2)), j = nk(u, 19, "تجرح", 0.5), p = lerp(0.52, 0.77, q), S = secBg() + earSec(t, { red: 0.7 * clamp(j), redP: 0.85, drum: { hole: clamp(j), red: 0.6 * clamp(j), vib: 0.5 }, bug: onFloor(p, 0.9, t, { v: 26, rot: 4 * Math.sin(t * 20) }) });
  S += swab(cc(p)[0] - 86, 600 + 3 * Math.sin(t * 11), 1.0, 1) + arrow(260, 425, 430, 425, ORANGE, 14, q);
  if (j > 0) S += bolt(550, 460, 0.8 * pop(j), 20) + bolt(480, 440, 0.65 * pop(j - 0.3), -10);
  return S + tag("ناحية الطبلة", 370, 365, nk(u, 19, "ناحية"), ORANGE, 30);
});
// 20: ميّل راسك
shot(20, camMove([320, 560, 1.04], [320, 560, 0.98]), function (u, d, t) {
  var k = ease(nk(u, 20, "وتميّل", 1.0)), S = tiles(t, "#d6e4dc"), tl = -44 * k;
  S += faceF(lerp(320, 400, k), lerp(600, 650, k), 1.04, t, { eyes: k > 0.5 ? "open" : "shut", mouth: "calm", tilt: tl, over: op(k, glowC(168, 0, 80 + 8 * Math.sin(t * 5), "gR", 0.55)) });
  if (k > 0.4) S += arrow(560, 520, 560, 350, OLIVE, 17, (k - 0.4) * 1.7) + tag("لفوق", 530, 290, nk(u, 20, "لفوق."), OLIVE, 42);
  if (k > 0) S += P_("M330 330 A330 330 0 0 0 " + f(330 - 220 * k) + " " + f(330 + 90 * k), ORANGE, 8, ' stroke-dasharray="18 13"');
  return S + tag("اهدى", 130, 900, nk(u, 20, "تهدى"), BLUE, 38);
});
// 21: الزيت: القطاع واقف والفتحة لفوق
shot(21, function (u, d) { var k = ease(u / d); return [320, lerp(540, 560, k), lerp(0.98, 1.05, k)]; }, function (u, d, t) {
  var a = cue(21, "نقّط"), lv = ease((u - a - 0.2) / 2.6) * 0.98, z = cue(21, "وممكن"), up = ease((u - a - 0.8) / (d - a - 1.2)), p = lerp(0.62, 0.0, up), i;
  var S = glowDefs() + bgCol("#dbe8e6") + '<g transform="translate(320 650) rotate(90) translate(-345 -575)">' + earSec(t, { oil: lv > 0.02 ? lv : 0, bug: G(cc(p)[0], cc(p)[1] + 14, 1, bugS(0, 8, 0.86, t, { v: lerp(16, 1.5, clamp((u - a) / 2)), rot: 180 + 6 * Math.sin(t * 2) })) }) + '</g>';
  var bk = ease((u - a + 0.5) / 0.5); if (bk > 0) { S += oilB(300, lerp(0, 330, bk), 0.62, 180 - 180); if (u > a) for (i = 0; i < 2; i++) { var q = wrap(t * 1.3 + i / 2, 0, 1); if (lv < 0.97) S += dropS(300 + 10 * q, 345 + q * 120, 0.42, OIL); } }
  S += pbub(136, 900, nk(u, 21, "سليمة"), card(-106, -40, 212, 80) + T("طبلة سليمة ✓", 0, 11, 25, OLIVE, 900)) + tag("دافي مش سخن", 490, 900, nk(u, 21, "دافي"), ORANGE, 25);
  return S;
});
// 22: علامات الخطر
shot(22, camMove([350, 560, 1.12], [330, 560, 0.98]), function (u, d, t) {
  var b = ease(nk(u, 22, "دم", 0.7)), p = ease(nk(u, 22, "إفرازات", 0.7)), w = nk(u, 22, "وجع"), n = nk(u, 22, "متحطش"), S = glowDefs() + bgCol("#d9d3c6") + hatchAll(.2);
  S += earOut(330, 530, 1.2, t, { blood: b, pus: p, red: 0.7 * clamp(w) });
  if (w > 0) [[180, 420, -30], [150, 560, -70], [480, 330, 40]].forEach(function (q, i) { S += bolt(q[0], q[1], 0.85 * pop(w - i * 0.2) * (1 + 0.1 * Math.sin(t * 11 + i)), q[2]); });
  if (n > 0) S += pbub(500, 800, n, card(-104, -120, 208, 240) + G(0, 92, 0.5, oilB(0, 0, 1, 0)) ) + noX(500, 800, 82, n - 0.6);
  return S + tag("روح للدكتور", 210, 880, nk(u, 22, "للدكتور"), ORANGE, 42);
});
// 23: المنظار ورجل صغيرة جوه
function otos(x, y, s, rot) { return G(x, y, s, shape("M0 -9 L70 -34 V34 L0 9 Z", "#3b3f45", false, 3.6) + shape("M70 -44 H150 Q168 -44 168 -20 V44 H70 Z", "#c3ccd2", true, 3.6) + shape("M104 44 H160 L176 330 Q148 346 118 330 Z", "#4b6a86", true, 3.6) + R(168, -28, 16, 56, "#8f99a6", 3) + R(116, 120, 40, 14, "#f2c14e", 2.6, 6), rot); }
shot(23, camMove([340, 560, 1.0], [320, 560, 1.06]), function (u, d, t) {
  var c = cue(23, "عشان") - 0.1, k = pop((u - c) / 0.4), S = tiles(t, "#d3e2df"), q = ease((u - 0.5) / 0.7);
  S += faceF(452, 440, 0.86, t, { who: "doc", eyes: "open", mouth: "calm", look: -9 }) + faceF(170, 640, 0.92, t, { eyes: "open", mouth: "calm", look: 8 });
  var ox = lerp(480, 326, q); S += otos(ox, 642, 0.8, 0) + G(ox + 112, 800, 1, shape("M-30 -30 C-46 -80 40 -92 60 -50 C70 -10 60 40 40 60 L-20 60 C-40 30 -40 0 -30 -30 Z", SKINB, false, 3.6) + P_("M-34 -30 q40 -14 70 0 M-34 -2 q40 -14 70 0 M-30 26 q36 -14 62 0", "#b9775a", 4) + shape("M-26 56 L-50 420 L130 420 L48 50 Z", "#f7f5ee", true, 3.6));
  if (k > 0) S += moon(0.7 * clamp((u - c) / 0.4)) + G(320, 540, k, drumF(0, 0, 232, t, { red: 0.35 * clamp(nk(u, 23, "وتلهب", 0.6)), over: glowC(-66, 96, 90 + 8 * Math.sin(t * 5), "gR", 0.7) + G(-66, 96, 1.7, leg2([-34, 14], [-6, -20], [34, 8], 7) + P_("M8 -10 l4 -11 M20 -2 l5 -10 M-20 -4 l-8 -8 M34 8 l12 6", INK, 3.4), 6 * Math.sin(t * 2)) })) + '<circle cx="' + 320 + '" cy="540" r="' + f(240 * k) + '" fill="none" stroke="#3b3f45" stroke-width="20"/>';
  return S + tag("رجل حشرة!", 320, 880, nk(u, 23, "رجل"), ORANGE, 44);
});
