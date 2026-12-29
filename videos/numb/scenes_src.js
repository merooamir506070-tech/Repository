// التنميل: مشهد لكل سطر. العالم 640×1045
// 0: زي أول مشهد في المرجع: إيد من فوق على الملاية بتشكشك، ننزل مع الدراع والعصب ينوّر لحد الراس اللي نايمة عليه، وبعدين نبعد ونشوف الجسم كله
// الدراع متصغّر HK عشان الإيد تبقى قد الوش
var HK = 0.62, HX = 322, HY = 1900;
function HP(x, y) { return [HX + (x - HX) * HK, HY + (y - HY) * HK]; }
shot(0, function (u, d) {
  var a = cue(0, "جوه") - 0.1, b = cue(0, "لما") - 0.1, k1 = ease((u - a) / (b - a + 0.25)), k2 = ease((u - b - 0.3) / 1.1);
  return [lerp(lerp(322, 335, k1), 395, k2), lerp(lerp(1070, 1540, k1), 1470, k2), lerp(lerp(1.4 + 0.06 * clamp(u / a), 1.25, k1), 0.73, k2)];
}, function (u, d, t) {
  var a = cue(0, "جوه") - 0.1, b = cue(0, "لما") - 0.1, x = ease((u - a) / 0.7), e = ease((u - b) / 0.6), P = HP(322, 1330); NPIN = 1330;
  var s = bedN() + '<g transform="translate(' + f(HX * (1 - HK)) + ' ' + f(HY * (1 - HK)) + ') scale(' + HK + ')">' + armN(t, { xr: x, nerve: x, weak: e, tw: 1.2 }) + pricks(t, lerp(0.95, 0.8, x), lerp(1.1, 1.7, e)) + '</g>' + sleepN(t);
  s += gl(P[0], 1500, 105 + 12 * Math.sin(t * 7), "gRd", e) + op(e, P_("M170 1470 l-44 -24 M160 1516 h-54 M500 1470 l44 -24 M510 1516 h54", "#d8392e", 12)) + zzz(560, 1600, t, 0.4 + 0.6 * e, "#f8f2e4");
  return s;
});
function FARM(x, y, s, t, z) { return '<g transform="translate(' + x + " " + f(y) + ") scale(" + s * z + " " + s + ') translate(-322 -1340)">' + clipD("M0 0 H800 V1460 H0 Z", armN(t, {})) + '</g>'; }
function crossScene(t, P, o, room) { return living(t, room) + pj(170, 740, 3.5, P, o); }
function lerpP(A, B, k) { return lerpPose(A, B, ease(k)); }
// 1: الدم وقف؟ واللون طبيعي
shot(1, camMove([320, 540, 1.0], [320, 530, 1.05]), function (u, d, t) {
  var a = cue(1, "طب") - 0.15, k = ease((u - a) / 0.45), st = u > cue(1, "وقف"), c = cue(1, "ليه"), n = ease((u - c) / 0.4), s = bgN("#ead9ba");
  if (k < 1) s += op(1 - k, footN(200, 930, 1.12, t, { xr: 0.9, blood: 1, still: st }) + G(296, 260, 1 + 0.25 * pop((u - cue(1, "وقف")) / 0.3), R(-92, -26, 184, 52, "#b9bcc0", 4, 12) + R(-12, -70, 24, 50, "#9aa0a6", 3.6) + G(0, -72, 1, R(-60, -12, 120, 24, REDN, 4, 12), 90 * ease((u - cue(1, "الدم")) / 0.6))) + tag("الدم وقف؟", 480, 470, nk(u, 1, "وقف"), REDN, 40));
  if (k > 0) s += op(k, '<rect x="-300" y="-300" width="1300" height="830" fill="#b9cad8"/><rect x="-300" y="530" width="1300" height="900" fill="#f0dfbf"/>' + line(-300, 530, 1000, 530, INK, 5) + clipD("M-300 -300 H1000 V528 H-300 Z", footN(210, 470, 0.92, t, { col: "#a9b6cc" })) + clipD("M-300 533 H1000 V1500 H-300 Z", footN(210, 990, 0.92, t, {}) + fpricks(210, 990, 0.92, t, 0.6 * n, 1)) + tag("من غير دم", 480, 140, k, BLUN, 38) + tag("رجلك المنمّلة", 440, 640, nk(u, 1, "لونها"), GRNN, 36) + qMark(540, 810, (u - cue(1, "طبيعي؟") + 0.1) / 0.35, t, 1));
  return s;
});
// 2: السر في العصب
shot(2, camMove([320, 540, 1.0], [325, 560, 1.12]), function (u, d, t) {
  var b = ease((u - cue(2, "السر") - 1.5) / 0.6), n = ease((u - cue(2, "العصب.") + 0.35) / 0.45), s = bgN(n > 0.4 ? "#5b5a78" : "#ead9ba"), x = ease(u / 0.5);
  return s + footN(140, 935, 1.16, t, { xr: x, blood: x * (1 - 0.72 * b), nerve: Math.max(0, n) }) + op(1 - n, tag("الدم", 480, 330, nk(u, 2, "الدم"), REDN, 44)) + tag("العصب", 480, 330, nk(u, 2, "العصب."), "#a8730f", 54);
});
// 3: كابل من الضهر للصباع
shot(3, function (u, d) { var a = cue(3, "ماشي"), k = ease((u - a) / 1.5); return [lerp(320, 450, k), lerp(560, 600, k), lerp(1, 1.62, k)]; }, function (u, d, t) {
  var k = ease((u - 0.1) / 0.7), c = nk(u, 3, "كابل"), out = ease((u - cue(3, "ماشي")) / 0.3), s = bgN("#cfdcd6") + bodyV(t, { nv: k, face: { ly: 4, lx: 4 } });
  s += op(1 - out, inset(520, 230, 112, c, '<rect x="-130" y="-130" width="260" height="260" fill="#f8f2e4"/>' + [[-22, "#c4532c"], [0, "#f2c14e"], [22, "#4f86c0"]].map(function (q) { return P_("M-20 " + q[0] * 0.6 + " C20 " + q[0] + " 40 " + q[0] * 1.5 + " 82 " + q[0] * 1.9, INK, 17) + P_("M-20 " + q[0] * 0.6 + " C20 " + q[0] + " 40 " + q[0] * 1.5 + " 82 " + q[0] * 1.9, q[1], 11) + circle(88, q[0] * 1.95, 7, "#e0913c", false, 2); }).join("") + shape("M-140 -40 H0 V40 H-140 Z", "#3b3f46", true, 4)) + tag("كابل كهربا", 520, 366, c, INK, 28));
  return s + op(out, ring(474, 690, 40, t, ease(nk(u, 3, "صباعك."))) + ring(320, 420, 40, t, ease(nk(u, 3, "ضهرك"))));
});
// 4: أسلاك إحساس وحركة
shot(4, camMove([330, 540, 1.12], [320, 540, 1.0]), function (u, d, t) {
  var s = bgN("#5b5a78"), i, j, ks = nk(u, 4, "إحساس"), km = nk(u, 4, "حركة."), o = ease(u / 0.9);
  for (i = 0; i < 13; i++) { var y = 400 + i * 22, m = i % 2, ye = lerp(y, 230 + i * 50, o), P = [[420, y + 4], [330, y], [200, lerp(y, ye, 0.75)], [60, ye], [-60, ye]], dd = smN(P), kk = clamp(m ? km : ks), col = m ? "#e98f4e" : "#6fb0e0"; s += P_(dd, col, 30, ' opacity="' + (0.35 * kk).toFixed(2) + '"') + P_(dd, INK, 17) + P_(dd, mix(NRVC, col, kk), 11) + P_(dd, "#fff6d8", 3); for (j = 0; j < 3; j++) { var p = wrap(t * 0.5 + j / 3 + hash(i), 0, 1), q = along(P, m ? 1 - p : p); s += pulseG(q[0], q[1], 6.5, 1); } }
  s += shape("M400 366 H900 V704 H400 C370 640 370 430 400 366 Z", "#f0d48c", true, 5) + P_("M470 366 q-28 168 0 338 M560 366 q-28 168 0 338", "#c9a04c", 5) + E(402, 535, 46, 169, "#fbeec2", 5);
  for (i = 0; i < 26; i++) { var an = i * 2.4, r = Math.sqrt(i / 26); s += circle(402 + Math.cos(an) * r * 34, 535 + Math.sin(an) * r * 146, 9.5, i % 2 ? "#e98f4e" : "#6fb0e0", false, 2.6); }
  return s + tag("آلاف الأسلاك", 415, 250, nk(u, 4, "آلاف"), INK, 38) + tag("إحساس", 440, 830, ks, "#2f6f9f", 42) + tag("حركة", 440, 930, km, ORANGE, 42);
});
// 5: السرعة
shot(5, camPush(320, 540, 1.0, 1.05), function (u, d, t) {
  var k = ease((u - cue(5, "بسرعة")) / 1.0), s = bgN("#bcd3dc"), i, an = lerp(-200, -28, k) + 2 * Math.sin(t * 20);
  s += R(-300, 846, 1300, 500, "#5b5f66", 4.6); for (i = -3; i < 9; i++) s += R(wrap(i * 150 - t * 420, -300, 1050), 930, 84, 14, "#f8f2e4", 0, 4);
  s += R(-300, 822, 1300, 24, "#8aa678", 4);
  s += circle(320, 330, 208, "#f8f2e4", false, 6) + circle(320, 330, 184, "#2f3440", false, 4);
  for (i = 0; i <= 8; i++) { var b = (-205 + i * 28.75) * Math.PI / 180, c = Math.cos(b), z = Math.sin(b); s += line(320 + c * 150, 330 + z * 150, 320 + c * 176, 330 + z * 176, i > 4 ? "#ff7a5c" : "#fff", 7) + T(ar(i * 20), 320 + c * 122, 330 + z * 122 + 10, 26, i > 4 ? "#ff9d86" : "#fff", 900); }
  s += G(320, 330, 1, shape("M-20 -8 L150 -3 L150 3 L-20 8 Z", ORANGE, false, 3), an) + circle(320, 330, 20, ORANGE, false, 4) + T("كم/ساعة", 320, 442, 26, "#fff", 700);
  var tb = "M-200 680 C0 650 200 710 400 676 S760 690 900 676"; s += P_(tb, "#ffd24a", 90, ' opacity=".35"') + P_(tb, INK, 66) + P_(tb, "#f0d48c", 56) + P_(tb, "#fbeec2", 14);
  for (i = 0; i < 4; i++) { var x = wrap(t * 900 + i * 260, -120, 920); s += P_("M" + f(x - 130) + " 680 H" + f(x), "#fff6c8", 16, ' opacity=".7"') + pulseG(x, 680, 17, 1); }
  var cx = 250 + 16 * Math.sin(t * 2); s += G(cx, 916, 1.15, shape("M-110 0 C-116 -40 -90 -46 -66 -50 C-46 -92 40 -96 66 -50 C100 -46 116 -36 112 0 Z", "#c4532c", true, 4) + shape("M-48 -52 C-34 -80 -10 -80 -4 -80 V-52 Z M8 -80 C36 -80 46 -62 50 -52 H8 Z", "#cfe6f0", false, 3) + [-62, 62].map(function (w) { return circle(w, 0, 24, "#2a2622", false, 3) + circle(w, 0, 10, "#c9cdd2", false, 2.4); }).join(""));
  return s + tag("+١٠٠ كم/س", 460, 592, nk(u, 5, "مية"), ORANGE, 40);
});
// 6: رجل على رجل، والعصب جنب الركبة
shot(6, function (u, d) { var a = cue(6, "العصب") - 0.15; return u < a ? [lerp(330, 370, u / a), lerp(600, 690, ease(u / a)), lerp(1.0, 1.5, ease(u / a))] : [340, lerp(540, 556, clamp((u - a) / 2)), lerp(1.0, 1.14, clamp((u - a) / 2))]; }, function (u, d, t) {
  var a = cue(6, "العصب") - 0.15, k = ease((u - a) / 0.3), s = "";
  if (k < 1) { var c = (u - cue(6, "حاطط") + 0.2) / 0.55; s = crossScene(t, lerpP(SITN, CROSS, c), {}); var J = jw(170, 740, 3.5, CROSS, "K1"); s += ring(J[0] + 6, J[1], 54, t, ease(nk(u, 6, "رجل،"))); }
  if (k > 0) { var pi = ease((u - cue(6, "بيتزنق") + 0.1) / 0.4) * (0.94 + 0.06 * Math.sin(t * 5)); s += op(k, kneeN(t, pi) + tag("العصب", 160, 250, nk(u, 6, "العصب"), "#a8730f", 40) + op(pi, arrow(640, 566, 520, 566, REDN, 13)) + tag("زنقة!", 160, 700, nk(u, 6, "بيتزنق"), REDN, 46)); }
  return s;
});
// 7: نفس الزنقة في الدراع
shot(7, function (u, d) { var a = cue(7, "نفس"); var k = ease((u - a) / 0.8), k2 = ease((u - cue(7, "إيدك.") + 0.25) / 0.5); return [lerp(320, 322, k), lerp(lerp(560, 640, k), 840, k2), lerp(lerp(1.02, 1.9, k), 1.8, k2)]; }, function (u, d, t) {
  var x = ease((u - cue(7, "نفس") + 0.1) / 0.5), P = AP(326, 1330), z = ease(nk(u, 7, "الزنقة"));
  return nightN(t) + sleepBed(t, { xr: x, nerve: x, weak: z, tw: 0.6 }) + zzz(70, 440, t, 1, "#f8f2e4") + gl(P[0], P[1] - 4, 70 + 8 * Math.sin(t * 7), "gRd", z) + ring(P[0], P[1] - 2, 52, t, z) + G(AX, AY, AS, pricks(t, 0.8 * ease(nk(u, 7, "إيدك.")), 1.4), 180);
});
// 8–9: قطاع العصب المشترك
shot(8, function (u, d) { var k = ease((u - cue(8, "الشعيرات") + 0.4) / 0.9); return [320, lerp(540, 520, k), lerp(1.0, 1.3, k)]; }, function (u, d, t) {
  var p = ease((u - 0.1) / 0.9), c = ease((u - cue(8, "بيقفل")) / 1.0), s = nsec(t, { pin: p, press: p, cap: lerp(1, 0.06, c), o2: lerp(1, 0.55, c), sig: lerp(1, 0.6, c) }), z = 1 - ease((u - cue(8, "الشعيرات")) / 0.3);
  s += op(z, tag("ضغط", 320, 230, nk(u, 8, "الضغط"), REDN, 48)) + op(ease(nk(u, 8, "الشعيرات")), P_("M190 270 L128 408", INK, 5) + E(128, 408, 10, 10, "#fff", 3)) + tag("شعيرات دموية", 310, 250, nk(u, 8, "الشعيرات"), REDN, 36) ;
  return s + tag("العصب", 430, 800, nk(u, 8, "العصب"), "#a8730f", 38);
});
shot(9, camMove([320, 530, 1.12], [330, 545, 1.0]), function (u, d, t) {
  var k = ease((u - cue(9, "يقل،") + 0.3) / 0.8), c = ease((u - cue(9, "تتقطع") + 0.3) / 0.5), s = nsec(t, { pin: 1, cap: 0.06, o2: lerp(0.55, 0.12, k), sig: lerp(0.7, 0.06, c) });
  s += o2bar(40, 700, lerp(0.85, 0.16, k) + 0.02 * Math.sin(t * 8), t);
  return s + pbub(470, 560, nk(u, 9, "تتقطع"), P_("M-40 -40 L40 40 M40 -40 L-40 40", INK, 26) + P_("M-40 -40 L40 40 M40 -40 L-40 40", REDN, 17)) + tag("الإشارة بتقطع", 420, 830, nk(u, 9, "تتقطع"), REDN, 36);
});
// 10: رسالة المخ
var MSG = [[300, 350], [306, 470], [380, 560], [470, 620], [430, 730], [330, 790], [205, 860]];
shot(10, camPush(320, 540, 1.0, 1.04), function (u, d, t) {
  var s = bgN("#d5dfe3"), dd = smN(MSG), a = cue(10, "والرسالة") - 0.1, p = clamp((u - a) / (cue(10, "ضعيفة") - a + 0.4)), pp = p < 1 ? lerp(0, 0.6, ease(p)) : 0.6, fd = ease((u - cue(10, "أو")) / 0.9), w = ease(nk(u, 10, "ضعيفة")), q = along(MSG, pp + 0.08 * fd);
  s += headPro(262, 210, 0.66, t, {}) + gl(250, 160, 130 + 10 * Math.sin(t * 6), "gNv", 0.55);
  s += footN(150, 1010, 0.62, t, { cuff: 1 }) + P_(dd, "#ffd24a", 40, ' opacity=".3"') + P_(dd, INK, 24) + P_(dd, NRVC, 17) + P_(dd, "#fff0b4", 5);
  s += gl(462, 640, 80 + 8 * Math.sin(t * 7), "gRd", 1) + G(462, 636, 1, shape("M-70 -34 L-16 -14 V14 L-70 34 Z M70 -34 L16 -14 V14 L70 34 Z", "#8c867b", true, 4), -10);
  var en = card(-62, -40, 124, 80, "#fbf7ec") + P_("M-60 -38 L0 10 L60 -38", INK, 4) + circle(0, 8, 12, REDN, false, 3);
  s += op(1 - fd, G(q[0], q[1], lerp(pop((u - a) / 0.3), 0.55, w), en, 6 * Math.sin(t * 9)));
  s += op(1 - ease((u - a) / 0.3), bubble("حرّكي صوابعك!", 470, 380, nk(u, 10, "حرّكي"), 34));
  return s + tag("ضعيفة…", 500, 780, nk(u, 10, "ضعيفة"), ORANGE, 38) + qMark(500, 920, nk(u, 10, "توصلش."), t, 0.9);
});
// 11: رجل تقيلة
shot(11, camMove([310, 600, 1.05], [330, 660, 1.3]), function (u, d, t) {
  var h = Math.abs(Math.sin(t * 3)) * ease((u - 0.3) / 0.5), P = Object.assign({}, SITN, { tr: -74 + 4 * h, th1: 0 - 6 * h, sh1: 88 - 4 * h, ua1: 58, fa1: 40, ua2: 50, fa2: 46, hd: 12 }), k = ease(nk(u, 11, "تقيلة،")), g = ease(nk(u, 11, "مش"));
  var s = living(t) + pj(170, 740, 3.5, P, { leg: mix("#46587a", "#9a958c", Math.max(k, g)), mouth: 1 }), A = jw(170, 740, 3.5, P, "A1");
  s += op(k, P_("M" + f(A[0]) + " " + f(A[1] - 6) + " q50 -26 88 20", INK, 9) + circle(A[0] + 120, A[1] + 26, 48, "#4a4d52", true, 4.4) + T("طن", A[0] + 120, A[1] + 38, 34, "#fff", 900));
  s += P_("M" + f(A[0] - 50) + " " + f(A[1] - 70 - 10 * h) + " l-16 -20 M" + f(A[0] + 44) + " " + f(A[1] - 84 - 10 * h) + " l14 -20", ORANGE, 7);
  return s + bubble("دي رجلي أنا؟!", 410, 350, nk(u, 11, "مش"), 34);
});
// 12: الدم بيرجع
shot(12, function (u, d) { var a = cue(12, "الدم") - 0.15; return u < a ? [lerp(330, 340, u / a), 640, 1.2] : [320, 545, lerp(1.2, 1.0, ease((u - a) / 1.6))]; }, function (u, d, t) {
  var a = cue(12, "الدم") - 0.15, k = ease((u - a) / 0.25), s = "";
  if (k < 1) s += crossScene(t, lerpP(CROSS, SITN, (u - 0.25) / 0.7), {}) + P_("M400 560 q70 20 60 100", ORANGE, 9) + G(458, 668, 1, P_("M-18 -14 L2 6 L18 -18", ORANGE, 9));
  if (k > 0) { var r = ease((u - a) / 0.9), z = ease((u - cue(12, "والأكسجين")) / 0.8); s += op(k, nsec(t, { pin: 1 - r, press: 1 - r, cap: lerp(0.06, 1, r), o2: lerp(0.15, 1, z), sig: lerp(0.06, 0.7, z) }) + o2bar(520, 710, lerp(0.16, 0.92, z), t) + tag("الدم رجع", 240, 260, nk(u, 12, "يرجع"), REDN, 46)); }
  return s;
});
// 13: صحي متلخبط
shot(13, function (u, d) { var a = cue(13, "من") - 0.1; return u < a ? [320 + 5 * Math.sin(u * 40) * (u > cue(13, "متلخبط،") ? 1 : 0), 540, lerp(1.0, 1.08, u / a)] : [320, 560, 1.02]; }, function (u, d, t) {
  var a = cue(13, "من") - 0.1, k = ease((u - a) / 0.3), r = ease((u - cue(13, "بيصحى")) / 0.6), s = "";
  if (k < 1) s += nsec(t, { press: 0, o2: 0.3, sig: 1, rand: r }) + G(320, 250, 1 + 0.06 * Math.sin(t * 22), pbub(0, 0, nk(u, 13, "متلخبط،"), P_("M-46 40 C-90 -20 -20 -70 20 -40 C60 -10 20 40 -10 20 C-40 0 0 -40 50 -30 C100 -20 80 50 40 50", INK, 20) + P_("M-46 40 C-90 -20 -20 -70 20 -40 C60 -10 20 40 -10 20 C-40 0 0 -40 50 -30 C100 -20 80 50 40 50", ORANGE, 12))) + tag("إشارات عشوائية", 320, 860, nk(u, 13, "عشوائية"), ORANGE, 40);
  if (k > 0) s += op(k, bgN("#ead9ba") + footN(150, 930, 1.12, t, { xr: 0.5, nerve: 1 }) + fpricks(150, 930, 1.12, t, 1, 1.2) + G(490, 420, 1, circle(0, 0, 92, "#f8f2e4", false, 5) + G(16, 34, 1.0, hand(0, 0, 0.8, -20)) + line(-64, 64, 64, -64, REDN, 15) + circle(0, 0, 92, "none", false, 5)) + tag("محدش لمسك", 480, 570, nk(u, 13, "حاجة"), INK, 34));
  return s;
});
// 14: ألف دبوس
shot(14, camPush(320, 540, 1.0, 1.05), function (u, d, t) {
  var a = cue(14, "كأن") - 0.1, k = ease((u - a) / 0.35), s = bgN("#ead9ba"), i;
  if (k < 1) s += op(1 - k, headPro(270, 430, 1.05, t, {}) + gl(260, 350, 220 + 16 * Math.sin(t * 8), "gNv", 0.6) + [0, 1, 2, 3, 4, 5].map(function (i) { var p = wrap(t * 0.8 + i / 6, 0, 1); return spark4(lerp(150, 232, p), lerp(1040, 560, p), 26, i * 20, "#ffd94f"); }).join("") + cloud(500, 190, 1.1, "", nk(u, 14, "اللخبطة")) + op(ease(nk(u, 14, "لشكشكة،")), T("شكشكة!", 502, 204, 38, ORANGE, 900)) + (u < cue(14, "لشكشكة،") ? pbub(500, 190, nk(u, 14, "دي"), T("؟؟", 0, 18, 60, INK, 900)) : ""));
  if (k > 0) { var g = footN(150, 930, 1.12, t, {}); for (i = 0; i < 34; i++) { var q = FPR[i * 2], kk = pop((u - a - 0.2 - i * 0.022) / 0.3), j = Math.abs(Math.sin(t * 9 + i * 1.7)) * 20, rot = hash(i + 3) * 120 - 60; if (kk > 0) { var an = rot * Math.PI / 180; g += pinN(150 + q[0] * 1.12 + Math.sin(an) * (j + 60 * (1 - kk)), 930 + q[1] * 1.12 - Math.cos(an) * (j + 60 * (1 - kk)), rot, 0.8, ["#d8392e", "#4f86c0", "#f2c14e", "#5f8f3f"][i % 4]); } } s += op(k, g + tag("ألف دبوس!", 455, 380, nk(u, 14, "ألف"), REDN, 46)); }
  return s;
});
// 15: علامة كويسة
shot(15, camMove([320, 540, 1.1], [320, 540, 1.0]), function (u, d, t) {
  var k = ease((u - cue(15, "علامة")) / 1.1), s = nsec(t, { press: 0, rand: 1 - k, sig: 1, o2: 0.8 });
  s += tag("شكشكة", 320, 240, u < cue(15, "علامة") ? nk(u, 15, "الشكشكة") : 0, ORANGE, 46);
  return s + check(320, 220, nk(u, 15, "علامة")) + tag("العصب بيرجع يشتغل", 320, 850, nk(u, 15, "بيرجع"), GRNN, 42);
});
// 16: تعمل إيه
shot(16, function (u, d) { var a = cue(16, "وحرّك") - 0.1; return u < a ? [330, 610, lerp(1.0, 1.15, u / a)] : [325, 560, lerp(1.0, 1.06, (u - a) / 3)]; }, function (u, d, t) {
  var a = cue(16, "وحرّك") - 0.1, k = ease((u - a) / 0.3), r = ease((u - cue(16, "الإحساس") + 0.2) / 0.8), s = "";
  if (k < 1) { s += crossScene(t, lerpP(CROSS, SITN, (u - cue(16, "شيل")) / 0.6), {}) + (u < cue(16, "شيل") ? qMark(440, 440, nk(u, 16, "إيه؟"), t, 1.1) : tag("شيل الضغط", 420, 440, nk(u, 16, "شيل"), GRNN, 40)); }
  if (k > 0) s += op(k, bgN("#d3dfc6") + footN(150, 930, 1.12, t, { wig: 1 }) + fpricks(150, 930, 1.12, t, 0.9 * (1 - r), 1) + P_("M556 820 q36 50 0 100 M584 800 q46 70 0 140", ORANGE, 8) + tag("بالراحة", 490, 690, nk(u, 16, "بالراحة"), ORANGE, 40) + G(490, 330, pop((u - cue(16, "الإحساس")) / 0.35) * 0.95, circle(0, 0, 138, "#f8f2e4", false, 5) + faceN(t, { open: 1, mood: "smile", up: 5 })));
  return s;
});
// 17: ما تقومش على طول
var UPN = { tr: -84, th1: 82, sh1: 94, th2: 100, sh2: 100, ua1: 110, fa1: 70, ua2: 70, fa2: 50, hd: 0 }, FALN = { tr: -38, th1: 118, sh1: 170, th2: 70, sh2: 96, ua1: 0, fa1: -20, ua2: -30, fa2: -50, hd: -10 };
shot(17, camMove([330, 600, 1.0], [370, 620, 1.12]), function (u, d, t) {
  var g = ease((u - 0.2) / 0.7), a = cue(17, "لأن"), f1 = ease((u - a - 0.2) / 0.5) * 0.3, f2 = ease((u - cue(17, "وممكن")) / 0.5), k = Math.max(f1 + 0.05 * Math.sin(t * 12) * f1 / 0.3, f2), P = lerpPose(lerpPose(SITN, UPN, g), FALN, k), J = joints(P), lo = Math.max(J.A1[1], J.A2[1]), x = lerp(lerp(170, 320, g), 270, k), y = lerp(740, 884 - lo * 3.5, g), s = living(t, { plant: 0, pic: 0 });
  var A = [x + J.A1[0] * 3.5, y + J.A1[1] * 3.5]; s += pj(x, y, 3.5, P, { mouth: k > 0.2 });
  s += op(g, [0, 1, 2, 3, 4, 5].map(function (i) { return spark4(A[0] - 30 + (i * 37) % 90, A[1] - 50 + (i * 23) % 60, 18 * Math.abs(Math.sin(t * 5 + i)), i * 20, i % 2 ? "#ff9d3c" : "#ffd94f"); }).join(""));
  return s + crossMark(520, 220, 1.3, nk(u, 17, "على")) + tag("مش حاسة بالأرض", 300, 990, nk(u, 17, "بالأرض"), REDN, 38);
});
// 18: دقايق
shot(18, camPush(320, 540, 1.0, 1.06), function (u, d, t) {
  var k = clamp(u / Math.max(0.6, cue(18, "دقايق.") + 0.3)), s = bgN("#d3dfc6") + footN(210, 990, 0.82, t, { wig: 0.4 }) + fpricks(210, 990, 0.82, t, 0.95 * (1 - k), 1.1), i, a = k * 6.283 * 0.5 - 1.5708;
  s += circle(430, 310, 172, INK, false, 0) + circle(424, 302, 170, "#f8f2e4", false, 6) + '<path d="M424 302 L424 160 A142 142 0 ' + (k > 0.99 ? 1 : 0) + " 1 " + f(424 + Math.cos(a) * 142) + " " + f(302 + Math.sin(a) * 142) + ' Z" fill="#9cc07c" opacity=".8"/>';
  for (i = 0; i < 12; i++) { var b = i / 12 * 6.283; s += line(424 + Math.cos(b) * 134, 302 + Math.sin(b) * 134, 424 + Math.cos(b) * 154, 302 + Math.sin(b) * 154, INK, 6); }
  s += line(424, 302, 424 + Math.cos(a) * 128, 302 + Math.sin(a) * 128, REDN, 9) + line(424, 302, 484, 270, INK, 11) + circle(424, 302, 12, INK);
  return s + tag("دقايق ويروح", 420, 560, nk(u, 18, "دقايق."), GRNN, 44);
});
// 19: اكشف
shot(19, function (u, d) { var a = cue(19, "ممكن") - 0.1; return u < a ? [320, lerp(560, 600, u / a), lerp(1.0, 1.1, u / a)] : [320, 540, lerp(1.0, 1.04, (u - a) / 4)]; }, function (u, d, t) {
  var a = cue(19, "ممكن") - 0.1, b = cue(19, "اكشف،") - 0.35, k = ease((u - a) / 0.35), h = ease((u - b) / 0.3), s = "", i;
  if (h < 1) { s += living(t, { pic: 0 }) + pj(170, 740, 3.5, Object.assign({}, SITN, { hd: 14, ua1: 70, fa1: 30 }), {}); var A = jw(170, 740, 3.5, SITN, "A1"); s += [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { return spark4(A[0] - 40 + (i * 41) % 110, A[1] - 110 + (i * 29) % 110, 22 * Math.abs(Math.sin(t * 5 + i)), i * 20, i % 2 ? "#ff9d3c" : "#ffd94f"); }).join(""); s += G(380, 420, 1, card(-110, -90, 330, 180) + T("تاني؟!", 55, -40, 34, REDN, 900) + ["السبت", "الحد", "الاتنين"].map(function (w, i) { return R(-92 + i * 100, -20, 92, 88, "#fff", 3, 8) + T(w, -46 + i * 100, 10, 22, INK, 700) + G(-46 + i * 100, 42, pop((u - cue(19, "بيتكرر") - i * 0.35) / 0.3), P_("M-14 -14 L14 14 M14 -14 L-14 14", REDN, 7)); }).join("")); }
  if (h > 0 && k < 1) s += op(h, bgN("#cfdedb") + R(-300, 900, 1300, 500, "#a9b8b4", 4) + G(-135, -40, 1, R(360, 200, 190, 150, "#f8f2e4", 4, 8) + '<path d="M438 228 h34 v30 h30 v34 h-30 v30 h-34 v-30 h-30 v-34 h30 Z" fill="' + REDN + '"/>') + R(60, 780, 200, 120, "#e9dcc0", 4, 8) + pj(150, 752, 3.3, Object.assign({}, SITN, { hd: 4 }), {}) + docN(470, 900 - 96 * 3.4, 3.4, Object.assign({}, POSE.STAND, { ua1: 40, fa1: 20 + 6 * Math.sin(t * 4), ua2: 60, fa2: 30 }), { flip: 1 }) + tag("اكشف", 320, 980, nk(u, 19, "اكشف،"), GRNN, 54));
  if (k > 0) {
    var c1 = nk(u, 19, "سكر"), c2 = nk(u, 19, "نقص"), c3 = nk(u, 19, "عصب"), C = function (y, k, col, ic, tx) { return pbub(320, y, k, card(-270, -128, 540, 256, "#fbf7ec") + R(-270, -128, 200, 256, col, 3, 14) + G(-170, 0, 1, ic) + T(tx, 95, 16, 46, INK, 900)); };
    s += op(k, bgN("#cfdedb") + C(215, c1, "#f3c9bd", dropS(-24, 6, 2.1, REDN) + R(18, -10, 54, 54, "#fff", 3.6, 6) + R(34, -50, 44, 44, "#fff", 3.6, 6), "السكر") + C(520, c2, "#f7dfae", pill(0, -24, 1.35, -24 + 5 * Math.sin(t * 3)) + T("ب١٢", 4, 74, 40, "#a8730f", 900), "نقص ب١٢") + C(825, c3, "#cfdcf0", P_("M-90 0 C-40 -20 -30 -4 0 0 S50 20 92 0", INK, 30) + P_("M-90 0 C-40 -20 -30 -4 0 0 S50 20 92 0", NRVC, 21) + shape("M-30 -92 H30 L12 -14 H-12 Z M-30 92 H30 L12 14 H-12 Z", "#8c867b", true, 3.8) + gl(0, 0, 50 + 6 * Math.sin(t * 8), "gRd", 1), "عصب مخنوق"));
  }
  return s;
});
// 20: علامات الجلطة
shot(20, function (u, d) { var b = cue(20, "ضعف") - 0.4, c = cue(20, "اتصل") - 0.15, e = cue(20, "دي") - 0.1; if (u < b) return [330, 580, lerp(1.0, 1.08, u / b)]; if (u < c) return [320, 540, lerp(1.0, 1.05, (u - b) / 2)]; if (u < e) return [320, 540, 1.02]; return [320, 520, lerp(1.0, 1.12, (u - e) / 1.5)]; }, function (u, d, t) {
  var b = cue(20, "ضعف") - 0.4, c = cue(20, "اتصل") - 0.15, e = cue(20, "دي") - 0.1;
  if (u < b) return bgN("#e3d3c0") + bodyV(t, { half: ease(nk(u, 20, "ناحية")), face: { mood: "worry", up: 5 } }) + tag("فجأة!", 146, 200, nk(u, 20, "فجأة"), REDN, 48) + tag("ناحية واحدة", 494, 330, nk(u, 20, "ناحية"), REDN, 32);
  if (u < c) { var m = ease(nk(u, 20, "معووج،")), dr = Math.max(m, 0.25 * ease(nk(u, 20, "بق"))), w = ease(nk(u, 20, "ضعف")), sk = "#e6ae8a", y2 = lerp(470, 850, w) + 5 * Math.sin(t * 8) * w; return bgN("#e3d3c0") + FARM(84, 850, 0.4, t, 1) + FARM(556, 850 + 250 * w + 5 * Math.sin(t * 8) * w, 0.4, t, -1) + limb3([[170, 850], [100, 900], [84, 800]], "#a9c4d8", 84) + limb3([[470, 850], [540, 900 + 250 * w], [556, 800 + 250 * w]], "#a9c4d8", 84) + shape("M276 600 H364 V740 H276 Z", sk, false, 4) + shape("M270 690 C290 730 350 730 370 690 C450 704 520 730 540 800 V1300 H100 V800 C120 730 190 704 270 690 Z", "#a9c4d8", true, 4.6) + G(320, 480, 1.7, faceN(t, { open: 1, droop: dr, mood: "worry" })) + tag("ضعف", 535, 600, nk(u, 20, "ضعف"), REDN, 42) + bubble("كـ..لا..مـ", 440, 200, nk(u, 20, "كلام"), 38) + tag("بق معووج", 300, 960, nk(u, 20, "معووج،"), REDN, 36); }
  if (u < e) { var q = lerp(-60, 300, ease((u - c) / 0.7)); return bgN("#aebfd6") + R(-300, 820, 1300, 500, "#5b5f66", 4.6) + [0, 1, 2, 3, 4].map(function (i) { return R(wrap(i * 200 - t * 500, -200, 800), 910, 90, 14, "#f8f2e4", 0, 4); }).join("") + ambul(q, 850 + 3 * Math.sin(t * 22), 1.35, t) + pbub(320, 330, (u - c) / 0.35, R(-112, -170, 224, 340, "#2a2622", 4, 30) + R(-96, -136, 192, 272, "#e9f2ea", 3, 10) + T("إسعاف", 0, -76, 34, INK, 900) + T("١٢٣", 0, 22, 84, REDN, 900) + G(0, 92, 1 + 0.12 * Math.sin(t * 12), circle(0, 0, 34, "#4f9a4a", false, 3.6) + P_("M-14 -10 q4 22 24 24", "#fff", 9))); }
  var r = ease((u - e) / 0.5); return bgN("#3a3f58") + headPro(290, 470, 1.18, t, {}) + G(332, 330, 1, P_("M-170 90 C-90 40 -60 20 0 0 S70 -50 110 -30", INK, 24) + P_("M-170 90 C-90 40 -60 20 0 0", "#e5564a", 16) + P_("M0 0 S70 -50 110 -30", "#7d6d86", 16)) + gl(332, 330, 130 + 14 * Math.sin(t * 7), "gRd", r) + G(332, 330, pop((u - cue(20, "جلطة") + 0.25) / 0.3), shape("M-34 -8 C-38 -34 0 -40 16 -28 C40 -30 44 4 28 20 C10 36 -30 30 -34 -8 Z", "#7a1713", false, 4)) + tag("جلطة", 480, 170, nk(u, 20, "جلطة"), REDN, 52);
});
// 21: دراعه على ضهر الكرسي
var CHR = { tr: -96, th1: -2, sh1: 84, th2: -5, sh2: 94, ua1: 168, fa1: 96, ua2: 60, fa2: 20, hd: 38 };
function chairN(x, y) { return R(x - 66, y - 250, 26, 430, "#8d5f3e", 4, 8) + R(x - 66, y + 36, 236, 30, "#a8794a", 4, 8) + R(x + 140, y + 60, 24, 120, "#8d5f3e", 4, 6) + P_("M" + (x - 40) + " " + (y + 120) + " H" + (x + 140), "#8d5f3e", 12); }
shot(21, function (u, d) { var a = cue(21, "وصحيت") - 0.15; return u < a ? [lerp(330, 270, ease(u / a)), lerp(560, 590, ease(u / a)), lerp(1.0, 1.45, ease(u / a))] : [330, 540, lerp(1.0, 1.06, (u - a) / 2)]; }, function (u, d, t) {
  var a = cue(21, "وصحيت") - 0.15, k = ease((u - a) / 0.25), s = "", x = 290, y = 720, P = Object.assign({}, CHR, { hd: 38 + 3 * Math.sin(t * 1.7) }), J = jw(x, y, 3.7, P, "E1"), S = jw(x, y, 3.7, P, "S");
  if (k < 1) { s += bgN("#4c5f7d") + R(-300, 900, 1300, 600, "#7d5f4b", 4) + R(420, 170, 150, 190, "#22304f", 5) + circle(500, 236, 27, "#fbeeb8", false, 3) + chairN(x, y) + pj(x, y, 3.7, P, { eyes: 0 }) + zzz(400, 400, t, 1, "#f8f2e4"); var mx = x - 53, my = S[1] + 14; s += gl(mx, my, 62 + 8 * Math.sin(t * 7), "gRd", ease(nk(u, 21, "ضهر"))) + ring(mx, my, 46, t, ease(nk(u, 21, "ضهر"))); }
  if (k > 0) s += op(k, bgN("#f0dfbf") + wristD(330, 470, 1.1, t, 0, ease((u - cue(21, "مش")) / 0.3)) + arrow(520, 560, 520, 330 - 10 * Math.sin(t * 6), REDN, 13, ease(nk(u, 21, "ترفع"))) + crossMark(520, 260, 1.1, nk(u, 21, "كف")) + G(180, 850, 0.95, circle(0, 0, 136, "#f8f2e4", false, 5) + faceN(t, { open: 1, mood: "worry", up: 9, lx: 5, ly: -5 })) + qMark(370, 800, nk(u, 21, "إيدها."), t, 0.8));
  return s;
});
// 22: شلل ليلة السبت
shot(22, camMove([320, 550, 1.06], [320, 540, 1.0]), function (u, d, t) {
  var up = ease((u - cue(22, "وغالبًا")) / 1.6), w = cue(22, "أسابيع!"), n = Math.floor(clamp((u - cue(22, "بس")) / 1.0) * 6), fl = wrap((u - cue(22, "بس")) * 6, 0, 1), s = bgN("#f0dfbf");
  s += G(300, 280, 1, card(-190, -150, 380, 300) + R(-190, -150, 380, 84, REDN, 4, 14) + T(u < cue(22, "بس") ? "ليلة" : "بعد", 0, -92, 44, "#fff", 900) + (u < cue(22, "بس") ? op(ease(nk(u, 22, "السبت،")), T("السبت", 0, 66, 92, INK, 900)) + op(1 - ease(nk(u, 22, "السبت،")), T("؟", 0, 66, 100, "#c9bda3", 900)) : T("أسبوع " + ar(Math.max(1, n)), 0, 60, 66, INK, 900) + (u < w ? '<g transform="translate(0 -66) scale(1 ' + f(1 - fl) + ')">' + R(-188, 0, 376, 212, "#fffaf0", 3) + '</g>' : "")) + [-110, 110].map(function (x) { return R(x - 8, -176, 16, 50, "#8c867b", 3.4, 6); }).join(""));
  s += wristD(290, 730, 1.0, t, up * 0.98, 0.25 * (1 - up)) + op(up, P_("M560 760 q50 -70 6 -150", GRNN, 11) + G(566, 612, 1, P_("M-22 20 L0 -8 L24 16", GRNN, 11)));
  return s + tag("بتخف", 180, 930, nk(u, 22, "بتخف،"), GRNN, 46) + tag("أسابيع!", 460, 930, nk(u, 22, "أسابيع!"), ORANGE, 46);
});
