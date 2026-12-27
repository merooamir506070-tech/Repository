// الكعب العالي بيعمل إيه في رجليكي: مشهد لكل سطر (0 لـ29). العالم 640×1045، والكاميرا [x, y, zoom] ونصها (320, 522).
var ROOMW = "#f1ddd0", ROOMF = "#d9b48c";
function C0(z) { return camMove([320, 522, 1.0], [320, 522, z || 1.05]); }
function E0(k) { return ease(clamp(k)); }
function rug(y) { return E(320, y, 330, 60, "#d98f95", 3) + E(320, y, 290, 46, "none", 2.4).replace("/>", ' stroke-dasharray="10 9"/>'); }

// 0: زي بداية المرجع: رجلها بتدخل في الجزمة، الكاميرا تقرّب، والجزمة تشف ويبان الصوابع مزنوقة
shot(0, function (u, d) { var c = camK(u, [[0, 320, 520, 1.0], [0.55, 312, 530, 1.03], [1.25, 232, 712, 1.52], [3.6, 230, 722, 1.62]]); return [c[0], c[1], c[2]]; }, function (u, d, t) {
  var in_ = E0((u - 0.08) / 0.5), clr = E0((u - cue(0, "إنتي") + 0.12) / 0.45), red = E0((u - cue(0, "بيعمل")) / 0.5), s = bgC("#e9b7ab");
  for (var i = 0; i < 9; i++) s += circle(330 + (i % 5) * 62 + 12 * (i % 2), 60 + Math.floor(i / 5) * 60 + 26 * Math.sin(i * 1.7), 17 + 6 * hash(i), "#ffe9bf", false, 0.1).replace("<circle", '<circle opacity="' + f(0.6 + 0.3 * Math.sin(t * 2 + i)) + '"');
  s += R(-600, 330, 1840, 1400, "#cf9156", 0) + [0, 1, 2, 3, 4, 5, 6].map(function (i) { return line(-600, 390 + i * 105 + i * i * 4, 1240, 390 + i * 105 + i * i * 4, "#a86f3c", 3) + line(60 + (i * 173) % 560, 390 + i * 105 + i * i * 4, 50 + (i * 173) % 560, 495 + i * 113 + i * i * 4, "#a86f3c", 3); }).join("") + line(-600, 330, 1240, 330, INK, 3);
  s += shape("M-40 -20 H26 L34 520 H-40 Z", "#96283c", true, 3.4);
  s += '<path d="M-60 440 L590 400 L660 960 L-80 1010 Z" fill="#e7a9a6" stroke="' + INK + '" stroke-width="3.4"/><path d="M-30 466 L566 428 L630 934 L-50 982 Z" fill="none" stroke="#c97f80" stroke-width="3" stroke-dasharray="12 10"/>';
  s += E(232, 700, 118, 230, "#a8605f", 0, ' opacity=".28"') + E(462, 700, 110, 170, "#a8605f", 0, ' opacity=".25"');
  s += '<g transform="translate(446 640) rotate(180) scale(-0.92 0.92)">' + footTop(0, 0, 1, t, { leg: 1, wig: 0.8 }) + '</g>';
  s += footIn(222, 625, 0.98, t, { in: in_, clr: clr, red: red * (0.85 + 0.15 * Math.sin(t * 8)) });
  var w = 7 * Math.sin(t * 2.2);
  s += '<path d="M96 -200 L70 ' + f(150 + w) + ' Q130 ' + f(196 - w) + ' 200 ' + f(166 + w) + ' T330 ' + f(172 - w) + ' T450 ' + f(168 + w) + ' T592 ' + f(146 - w) + ' L560 -200 Z" fill="url(#fTr)" stroke="' + INK + '" stroke-width="3.6"/>' + P_("M150 -100 Q140 60 150 " + f(168) + " M262 -100 Q268 60 256 " + f(164) + " M390 -100 Q384 60 398 " + f(160) + " M500 -100 Q510 50 512 " + f(150), "#9c855a", 3, ' opacity=".7"');
  [-1, 1].forEach(function (m) { s += op(red, arrow(222 + m * 152, 800, 222 + m * (96 - 5 * Math.sin(t * 9)), 812, HOT, 6, red)); });
  return s;
});
// 1: الست رقم ٢ من الأمام: قريب على وشها وهي بتفكر، وبعدين الكاميرا ترجع وتقلع الكعب
shot(1, function (u, d) { var q = cue(1, "بترجعي"), c = camK(u, [[0, 320, 372, 1.8], [q - 0.35, 320, 362, 1.9], [q + 0.25, 320, 522, 1.0], [d + 0.4, 320, 530, 1.03]]); return c; }, function (u, d, t) {
  var S = 0.318, X = 320, Y = 172, q = cue(1, "بترجعي"), h = cue(1, "البيت"), s = bg2(ROOMW, ROOMF, 880), think = 1 - E0((u - q + 0.3) / 0.4);
  s += R(20, 300, 170, 580, "#a8704a", 3.4, 6) + R(44, 330, 122, 230, "#b9825a", 2.4, 4) + R(44, 590, 122, 250, "#b9825a", 2.4, 4) + circle(168, 600, 10, "#e2b23c", false, 2.4) + rug(985);
  s += R(478, 250, 124, 146, "#dfe9ee", 3, 4) + G(540, 336, 1, shape("M-30 40 L-12 -10 L6 14 L18 -6 L36 40 Z", "#8fae7a", false, 2));
  var a = clamp((u - h + 0.2) / 0.45), b = clamp((u - h + 0.12) / 0.45), off = u > h - 0.2 ? 1 : 0, hop = off ? 12 * Math.abs(Math.sin(clamp((u - h + 0.2) / 0.5) * 3.14)) : 0;
  var z = lerp(1, 1.9, think), k = Math.pow(1 / (S * z), 0.72) * 1.2, jy = 14 * Math.sin(t * 6) * a;
  var r = [[lerp(318, 380, think), lerp(760, 830, think)], [lerp(296, 120, think), lerp(1090, 372, think) + 5 * Math.sin(t * 4)]];
  var o = { heel: 1 - off, gx: think * 0.55 * Math.sin(t * 1.5 + 0.6), gy: -0.5 * think, worry: think, sm: off, r: r };
  if (off) { o.l = [[lerp(-318, -400, a), lerp(760, 720, a)], [lerp(-296, -500, a), lerp(1090, 300, a) + jy]]; o.r = [[lerp(318, 400, a), lerp(760, 720, a)], [lerp(296, 500, a), lerp(1090, 300, a) - jy]]; }
  s += E(X, 1022, 120, 13, "#8c5a5c", 0, ' opacity=".35"') + GB(X, Y - hop, S, lwk(bodyF(t, o), k));
  if (off) s += pumpAlone(lerp(350, 545, a), 1000 - 260 * Math.sin(a * 3.14), 0.5, 380 * a - 14, {}) + pumpAlone(lerp(285, 100, b), 1000 - 300 * Math.sin(b * 3.14), 0.5, -90 * b, {});
  s += op(E0((u - cue(1, "بتقلعيه")) / 0.3), sparkle(320, 960, t, 1, 6, 210));
  return s + G(436, 250, 0.62 * think, qMark(0, 0, nk(u, 1, "ليه"), t, 1));
});
// 2: القدم عريضة، وبوز الجزمة مدبب
shot(2, C0(1.04), function (u, d, t) {
  var w = nk(u, 2, "عريضة", 0.5), z = E0((u - cue(2, "وبوز") + 0.1) / 0.6), p = E0((u - cue(2, "ضيق")) / 0.5), s = paper() + bgC("#efc9c0");
  s += footTop(lerp(320, 185, z), 600, lerp(1.45, 1.12, z), t, { wig: 1 });
  s += G(lerp(900, 465, z), 600, 1, shoeTop(0, 0, 1.12, {}));
  s += brackH(lerp(320 - 152, 185 - 118, z), lerp(320 + 160, 185 + 124, z), lerp(238, 316, z), BLUE, w) + pill("عريضة", lerp(320, 185, z), lerp(172, 250, z), w, BLUE, 42);
  if (p > 0) s += ring(461, 262, 62, t, p) + pill("ضيق ومدبب", 455, 925, nk(u, 2, "ضيق"), HOT, 38);
  return s + pill("رجلك", 185, 955, nk(u, 2, "رجلك"), OKG, 36);
});
// 3: الصوابع بتتزنق جوه جزمة شفافة
shot(3, camMove([320, 560, 1.0], [320, 470, 1.2]), function (u, d, t) {
  var a = E0((u - 0.1) / 0.7), q = E0((u - cue(3, "بتتزنق")) / 0.5) , s = paper() + bgC("#efc9c0"), y = lerp(760, 640, a);
  s += footTop(320, y, 1.55, t, { q: q, tip: q * (0.8 + 0.2 * Math.sin(t * 8)) }) + shoeTop(320, 640 - 20, 1.62, { clear: 1 });
  [-1, 1].forEach(function (m) { s += op(q, arrow(320 + m * 270, 380, 320 + m * (165 - 10 * Math.sin(t * 8)), 400, HOT, 9, q)); });
  return s;
});
// 4: حافية: الوزن على الكعب والمقدمة
function kg(x, y, s, txt) { return G(x, y, s, circle(0, -56, 22, "none", false, 9) + shape("M-46 -36 H46 L62 50 H-62 Z", "#5b6672", true, 3.4) + T(txt || "وزنك", 0, 22, 34, "#fff", 900)); }
shot(4, C0(1.06), function (u, d, t) {
  var a = nk(u, 4, "كعب", 0.4), b = nk(u, 4, "ومقدمتها", 0.4), w = E0((u - cue(4, "وزنك")) / 0.5), s = bg2("#e9e2cf", "#cdb489", 850), X = 410, Y = 850, S = 1.75;
  s += footSide(X, Y, S, 0, t, { ball: 0.75 * clamp(b), heel: 0.75 * clamp(a) });
  s += op(w * 0.85, arrow(X - 122 * S, 330 + 14 * Math.sin(t * 5), X - 122 * S, 610 + 14 * Math.sin(t * 5), BLUE, 16, w));
  s += op(clamp(a), arrow(X - 146 * S, 940, X - 146 * S, 872, BLUE, 12, a)) + op(clamp(b), arrow(X + 8 * S, 940, X + 8 * S, 872, BLUE, 12, b));
  return s + pill("الكعب", X - 146 * S + 10, 975, a, BLUE, 34) + pill("المقدمة", X + 20, 975, b, BLUE, 34) + G(480, 420, pop(w), kg(0, 0, 1.25));
});
// 5: الكعب بيعلى والوزن بيتزحلق
shot(5, C0(1.06), function (u, d, t) {
  var k = E0((u - cue(5, "تلبسي")) / 0.7), z = E0((u - cue(5, "الوزن")) / 1.3), h = 108 * k, X = 400, Y = 880, S = 1.6, g = footGeo(h), s = bg2("#e9e2cf", "#cdb489", 893);
  s += footSide(X, Y, S, h, t, { shoe: k > 0.02 ? "pump" : null, clear: 0.95, ball: 0.35 + 0.65 * z, heel: 0.6 * (1 - z) });
  var hp = g.r(-140, -46), a = [X + hp[0] * S, Y + hp[1] * S], b = [X + 0 * S, Y - 40 * S], p = mix(a, b, z);
  if (z > 0) { for (var i = 0; i < 5; i++) { var q = mix(a, b, clamp(z - i * 0.09)); s += op(0.4 - i * 0.07, circle(q[0], q[1], 26, "#5b6672", false, 0)); } s += G(p[0], p[1], 0.62, kg(0, 0, 1)); s += arrow(a[0] + 40, a[1] - 90, b[0] - 10, b[1] - 80, HOT, 11, z); }
  return s;
});
// 6: مسطرة ومقياس الضغط
shot(6, C0(1.05), function (u, d, t) {
  var k = 0.25 + 0.75 * E0((u - cue(6, "الكعب")) / 1.0), pr = lerp(0.25, 1, E0((u - cue(6, "الضغط")) / 1.6)), h = 125 * k, X = 330, Y = 880, S = 1.4, g = footGeo(h), s = bg2("#efd8cf", "#cf9f86", 891), hx = X + g.r(-156, 0)[0] * S - 62;
  s += footSide(X, Y, S, h, t, { shoe: "pump", clear: 0.95, ball: pr * (0.9 + 0.1 * Math.sin(t * 8)) });
  s += brack(hx, Y + 10, Y - h * S, BLUE, 1);
  s += R(520, 330, 70, 440, "#f8f2e4", 3.4, 35) + '<clipPath id="gq"><rect x="526" y="336" width="58" height="428" rx="29"/></clipPath><g clip-path="url(#gq)">' + R(520, 770 - 430 * pr, 70, 460, HOT, 0) + R(530, 770 - 430 * pr, 14, 460, "#fff", 0).replace("/>", ' opacity=".25"/>') + '</g>' + [0, 1, 2, 3, 4].map(function (i) { return line(590, 400 + i * 75, 606, 400 + i * 75, INK, 3); }).join("");
  s += arrow(X + 10, 720, X + 6, 805, HOT, 6 + 12 * pr, 1) ;
  return s + pill("الضغط", 545, 285, nk(u, 6, "الضغط"), HOT, 38);
});
// 7: آخر اليوم: حرقان تحت الصوابع
shot(7, camMove([320, 540, 1.0], [320, 480, 1.1]), function (u, d, t) {
  var k = E0((u - cue(7, "بحرقان")) / 0.5), n = E0((u - cue(7, "آخر")) / 0.4), s = paper() + bgC("#f0cdbd") + op(n * 0.55, bgC("#4b4a78"));
  s += G(320, 640, 1, footTop(0, 0, 1.5, t, { sole: 1, hot: k * (0.85 + 0.15 * Math.sin(t * 9)) }));
  [[-120, 0], [-55, 0], [15, 0], [80, 0], [140, 0]].forEach(function (p, i) { s += op(k, flame(320 + p[0], 560 - 18 * Math.abs(p[0]) / 100, 0.72 + 0.14 * Math.sin(t * 9 + i), t + i)); });
  return s + op(n, clockC(530, 190, 72, 9 / 12, t, "#f2c14e"));
});
// 8: عصب مضغوط بين الصباع التالت والرابع
shot(8, camMove([320, 560, 1.0], [345, 420, 1.3]), function (u, d, t) {
  var k = E0((u - cue(8, "تنميل")) / 0.5), z = nk(u, 8, "عصب", 0.5), q = 0.55 * E0((u - cue(8, "مضغوط")) / 0.4), s = paper() + bgC("#f0cdbd"), X = 320, Y = 680, S = 1.55;
  s += footTop(X, Y, S, t, { sole: 1, hot: 0.35, q: q });
  var N = [[10, 190], [16, 80], [30, -20], [40, -88], [42, -128]], A = [[42, -128], [30, -160], [26, -196]], B = [[42, -128], [56, -158], [62, -178]], n = [N, A, B].map(function (P) { return P_(smooth(P), INK, 13) + P_(smooth(P), "#f2c14e", 8); }).join("");
  // عضم مشط القدم
  var bones = [[-58, -118, -40, 20], [-12, -128, -12, 20], [18, -124, 8, 24], [60, -108, 30, 30], [84, -84, 46, 40]].map(function (b) { return P_("M" + b[0] * (1 - 0.1 * q) + " " + b[1] + " L" + b[2] + " " + b[3], INK, 25) + P_("M" + b[0] * (1 - 0.1 * q) + " " + b[1] + " L" + b[2] + " " + b[3], "#f3ead6", 20); }).join("");
  s += op(E0((u - 0.3) / 0.5) * 0.8, G(X, Y, S, bones)) + op(E0((u - cue(8, "معاه")) / 0.4), G(X, Y, S, n + E(41, -112, 13, 19 + 2 * Math.sin(t * 8), "#e88a2e", 3)));
  s += zig(X + 20, 330, 1.1, t, k) + zig(X + 118, 350, 1.0, t + 0.3, k);
  if (z > 0) s += ring(X + 41 * S, Y - 112 * S, 50, t, clamp(z)) + pill("عصب مضغوط", 330, 765, z, "#d17a1e", 40);
  return s;
});
// 9: طب والساق؟
shot(9, camMove([320, 640, 1.15], [320, 430, 1.1]), function (u, d, t) {
  return bg2("#e3e6dc", "#c0b193", 900) + legBack(210, 900, 1.65, 100, t, {}) + legBack(430, 900, 1.65, 100, t, {}) + qMark(320, 300, nk(u, 9, "والساق"), t, 1.6);
});
// 10: السمانة بتقصر لما الكعب يعلى
shot(10, camMove([300, 560, 1.0], [280, 470, 1.16]), function (u, d, t) {
  var k = E0((u - cue(10, "بيرفع")) / 0.7), h = 110 * k, m = E0((u - cue(10, "فعضلة") + 0.1) / 0.4), sh = E0((u - cue(10, "بتفضل")) / 0.6), X = 400, Y = 890, S = 1.5, g = footGeo(h), s = bg2("#e3e6dc", "#c0b193", 902);
  s += footSide(X, Y, S, h, t, { shoe: k > 0.02 ? "pump" : null, clear: 0.95, musc: m, short: sh });
  var bx = X + (g.A[0] - 118) * S, y0 = Y + (g.A[1] - 356) * S, yb = lerp(-150, -196, sh);
  s += brack(bx, y0, Y + (g.A[1] + yb) * S, HOT, m);
  if (k > 0 && k < 1) s += arrow(X - 330, Y - 20, X - 330, Y - 140, BLUE, 12, k);
  return s + pill("السمانة", 425, 400, nk(u, 10, "السمانة"), HOT, 36);
});
// 11: مقارنة: فلات وكعب من ورا
shot(11, camMove([320, 540, 1.0], [320, 500, 1.06]), function (u, d, t) {
  var k = E0((u - cue(11, "ألياف")) / 0.4), z = nk(u, 11, "أقصر", 0.5), s = bg2("#dfe5e6", "#b9b3a2", 880), S = 1.62;
  s += legBack(170, 880, S, 0, t, { musc: k, short: 0 }) + legBack(460, 880, S, 100, t, { musc: k, short: 0.85 });
  s += brack(290, 880 - 410 * S, 880 - 196 * S, BLUE, k) + brack(580, 880 - (410 + 106) * S, 880 - (106 + 232 - 14) * S + 6, HOT, (u - cue(11, "أقصر") + 0.3) / 0.5);
  s += pill("بتلبس فلات", 170, 965, 1 + k, BLUE, 32) + pill("كعب دايمًا", 460, 965, 1 + k, HOT, 32);
  return s + pill("-١١٪", 330, 760, nk(u, 11, "حداشر"), HOT, 64);
});
// 12: جزمة فلات والوتر مشدود بيوجع
shot(12, camMove([320, 600, 1.0], [290, 620, 1.14]), function (u, d, t) {
  var p = E0((u - cue(12, "بيتوجعوا")) / 0.4), s = bg2("#e7e0ea", "#b8a9b4", 902), X = 400, Y = 890, S = 1.55, dn = E0((u - 0.2) / 0.8);
  s += footSide(X, Y, S, 70 * (1 - dn), t, { shoe: dn > 0.95 ? "flat" : null, clear: 0.55, musc: 1, short: 0.9, ten: Math.max(0.1, p) });
  s += zig(110, 690, 1.3, t, p) + zig(90, 560, 1.0, t + 0.4, p) + zig(120, 800, 1.0, t + 0.8, p);
  if (dn > 0.9) s += arrow(X - 185 * S - 10, 640, X - 185 * S - 10, 850, HOT, 9, p);
  return s + pill("الوتر بيتشد", 385, 560, nk(u, 12, "بيتوجعوا"), HOT, 38) + pill("جزمة فلات", 420, 965, nk(u, 12, "جزمة"), "#9a6535", 36);
});
// 13: الحمل بيطلع للركبة
shot(13, camMove([310, 700, 1.15], [300, 420, 1.05]), function (u, d, t) {
  var k = E0((u - cue(13, "بيطلع")) / 1.0), kn = E0((u - cue(13, "الركبة")) / 0.4), h = 108, X = 400, Y = 940, S = 1.2, g = footGeo(h), s = bg2("#e0e6da", "#b7ad92", 950), P = [[4, -10], g.r(-60, -40), g.A, g.L(0, -180), g.L(2, -400)].map(function (p) { return [X + p[0] * S, Y + p[1] * S]; });
  s += footSide(X, Y, S, h, t, { shoe: "pump", clear: 0.9, thigh: 1, ball: 0.8 });
  s += flow(P, t, 7, HOT, 0.6, 11, k) + op(k * 0.35, P_(smooth(P), HOT, 14)) + hot(P[4][0], P[4][1] - 26, 110, 100, kn * (0.8 + 0.2 * Math.sin(t * 7)));
  if (kn > 0) s += ring(P[4][0], P[4][1] - 26, 88, t, kn);
  return s + pill("الركبة", 480, P[4][1] - 20, nk(u, 13, "الركبة"), HOT, 44);
});
// 14: الركبة من جوه + ٢٣٪
shot(14, C0(1.06), function (u, d, t) {
  var a = E0((u - cue(14, "الحمل")) / 0.6), z = E0((u - cue(14, "زاد")) / 1.6), s = paper() + bgC("#efc7ae") + '<rect x="-600" y="-600" width="1840" height="2300" fill="url(#hatch)" opacity=".3"/>';
  s += '<path d="M130 -200 C120 160 60 300 90 470 C120 620 110 760 130 1300 H510 C530 760 520 620 550 470 C580 300 520 160 510 -200 Z" fill="#f3b9a2" stroke="' + INK + '" stroke-width="4"/>';
  var gap = 1 - 0.55 * a;
  s += fs("M236 -200 L244 260 C170 300 150 390 196 440 C236 470 290 466 320 428 C350 466 404 470 444 440 C490 390 470 300 396 260 L404 -200 Z", "#f6eedd", 4) + fs("M186 430 C236 480 290 478 320 440 C350 478 404 480 454 430 C446 462 410 486 380 484 C350 482 338 466 320 458 C302 466 290 482 260 484 C230 486 194 462 186 430 Z", "#a9cfe0", 3);
  var y = lerp(530, 508, a); s += G(0, y - 530, 1, fs("M180 530 C230 516 280 516 316 536 C360 516 410 516 460 530 C470 590 420 640 402 700 L396 1300 H244 L238 700 C220 640 170 590 180 530 Z", "#f6eedd", 4) + fs("M178 530 C228 508 282 508 318 530 C358 508 412 508 462 530 C412 540 360 536 318 548 C280 536 228 540 178 530 Z", "#a9cfe0", 3));
  s += [-1, 1].map(function (m) { return P_("M" + (320 + m * 152) + " 400 C" + (320 + m * 176) + " 460 " + (320 + m * 176) + " 540 " + (320 + m * 150) + " 610", "#c9b48a", 13) }).join("");
  s += hot(245, 492, 130, 95, z * (0.9 + 0.1 * Math.sin(t * 8))) + arrow(245, 230, 245, 400, HOT, 10 + 10 * z, a) + arrow(245, 800, 245, 610, HOT, 10 + 10 * z, a);
  s += pill("من جوه", 150, 330, nk(u, 14, "جوه"), BLUE, 34);
  var n = counter(u, cue(14, "زاد"), cue(14, "وعشرين") + 0.3, 5, 23); s += pill("+" + ar(n) + "٪", 420, 770, nk(u, 14, "زاد"), HOT, 84);
  return s + op(E0((u - cue(14, "عن") + 0.1) / 0.4), card(390, 850, 220, 150, "#f8f2e4") + G(530, 975, 0.22, footSide(0, 0, 1, 0, t, { hem: 0 })) + T("حافية", 445, 940, 30, INK, 900));
});
// 15: العريض زي الرفيع
shot(15, camMove([320, 560, 1.0], [320, 520, 1.05]), function (u, d, t) {
  var a = nk(u, 15, "العريض", 0.4), b = nk(u, 15, "الرفيع", 0.4), r = E0((u - cue(15, "الركبة")) / 0.4), s = bg2("#e6dfd0", "#c3ad8c", 920), S = 0.98;
  [[205, "block"], [520, "pump"]].forEach(function (q) { var g = footGeo(104); s += footSide(q[0], 912, S, 104, t, { shoe: q[1], thigh: 1 }); s += hot(q[0] + g.A[0] * S, 912 + (g.A[1] - 415) * S, 100, 90, r * (0.8 + 0.2 * Math.sin(t * 7))); });
  s += ring(205 + footGeo(104).r(-156, 0)[0] * S, 870, 60, t, clamp(a)) + ring(520 + footGeo(104).r(-156, 0)[0] * S, 870, 48, t, clamp(b));
  return s + pill("عريض", 170, 968, a, "#a33346", 40) + pill("رفيع", 480, 968, b, INK, 40) + pill("=", 300, 340, nk(u, 15, "أكتر"), HOT, 80);
});
// 16: الكعب بينزل في الحفرة، والقدم تتلوي من تحت عند الكاحل والساق واقفة
shot(16, function (u, d) { var q = cue(16, "تلويه"); return camK(u, [[0, 320, 600, 1.05], [q - 0.4, 325, 634, 1.14], [q + 0.1, 415, 690, 1.2], [d + 0.4, 418, 694, 1.23]]); }, function (u, d, t) {
  var q = cue(16, "تلويه"), b = nk(u, 16, "قاعدة", 0.4), hol = E0((u - cue(16, "حفرة") + 0.2) / 0.3), v = clamp((u - q + 0.3) / 0.32), r = v < 1 ? v * v * (3 - 2 * v) : 1 + 0.07 * Math.exp(-(u - q - 0.02) * 7) * Math.sin((u - q) * 22), k = clamp(r), wob = 1.6 * Math.sin(t * 6) * (1 - k);
  var s = paper() + bgC("#cfe0e4") + R(-600, 520, 1840, 400, "#d8b9a0", 0) + [0, 1, 2, 3, 4].map(function (i) { return R(-40 + i * 190, 560, 110, 180, "#9c5f4c", 3, 4); }).join("") + cobble(850);
  s += op(hol, E(312, 905, 78, 34, "#2b2320", 3.4));
  var S = 1.75, L = 184 * S, bd = 40 * r, th = bd * Math.PI / 180, ln = -3 * k, X = 320 - 8 * k + L * Math.sin(th) - 14 * k, Y = 880 + 28 * k + L * (1 - Math.cos(th));
  s += legBack(X, Y, S, 100, t, { roll: wob + ln, bend: bd, swell: k * 0.7, fore: 1 });
  s += op(1 - k, brackH(296, 344, 925, BLUE, b)) + op(1 - k, pill("قاعدة صغيرة", 320, 985, b, BLUE, 36));
  if (k > 0) s += op(k, P_("M622 640 C664 700 660 800 598 852 M598 852 l6 -36 M598 852 l36 -8", HOT, 10)) + zig(236, 640, 1.2, t, k) + zig(276, 560, 0.9, t + 0.4, k);
  return s + pill("الكاحل", 495, 700, k > 0.2 ? 0 : nk(u, 16, "الكاحل"), HOT, 40);
});
// 17: طوارئ
shot(17, C0(1.05), function (u, d, t) {
  var n = counter(u, cue(17, "ودّت"), cue(17, "ألف") + 0.2, 20, 120), s = bg2("#d3e2ea", "#9aa3a8", 860), ax = lerp(-260, 250, E0((u - cue(17, "إصابات") + 0.2) / 1.1));
  s += R(330, 300, 280, 560, "#f6f1e6", 3.6, 4) + R(360, 250, 220, 60, "#e25a4b", 3.4, 6) + T("طوارئ", 470, 294, 40, "#fff", 900) + R(446, 340, 48, 110, "#e25a4b", 0, 4) + R(415, 371, 110, 48, "#e25a4b", 0, 4) + [0, 1, 2, 3].map(function (i) { return R(356 + (i % 2) * 150, 490 + Math.floor(i / 2) * 110, 78, 80, "#a9cfe0", 3, 3); }).join("") + R(420, 730, 100, 130, "#7aa0b2", 3.4, 3) + line(470, 730, 470, 860, INK, 3);
  s += line(-600, 940, 1240, 940, "#f8f2e4", 8, ' stroke-dasharray="60 44"') + ambul(ax, 920, 1.25, t);
  s += op(clamp(nk(u, 17, "ودّت")), card(40, 60, 400, 170)) + op(clamp(nk(u, 17, "ودّت")), T("+" + ar(n) + "٬٠٠٠", 240, 170, 88, HOT, 900));
  return s + pill("في ١١ سنة", 170, 285, nk(u, 17, "حداشر"), BLUE, 40);
});
// 18: التواء أو شد
shot(18, camMove([320, 620, 1.0], [320, 640, 1.06]), function (u, d, t) {
  var q = cue(18, "التواء"), v = clamp((u - q + 0.18) / 0.3), r = v < 1 ? v * v * (3 - 2 * v) : 1 + 0.08 * Math.exp(-(u - q - 0.12) * 6) * Math.sin((u - q) * 22), k = clamp(r), z = E0((u - cue(18, "نصها") + 0.2) / 0.6), s = bg2("#dfe8e6", "#b9c4bf", 860);
  // نفس التواء مشهد 16: القدم بتلف من تحت عند الكاحل والساق واقفة
  var S = 1.6, L = 184 * S, bd = 40 * r, th = bd * Math.PI / 180, X = lerp(220, 295, k), Y = 890 + L * (1 - Math.cos(th));
  s += E(X - L * Math.sin(th) * 0.55, 896, 80 + 60 * k, 13, "#8f9c96", 0, ' opacity=".5"');
  s += legBack(X, Y, S, 100, t, { roll: 1.4 * Math.sin(t * 6) * (1 - k) - 3 * k, bend: bd, swell: k * 0.8, fore: 1, lig: k > 0.3 ? 1 : 0 });
  if (k > 0) s += op(k, P_("M404 668 C440 724 436 800 384 846 M384 846 l6 -34 M384 846 l34 -8", HOT, 9)) + zig(110, 640, 1.2, t, k) + zig(150, 555, 0.9, t + 0.4, k);
  var a = -1.5708 + 6.283 * 0.55 * z, R0 = 84; s += circle(505, 330, R0, "#f8f2e4", false, 4) + '<path d="M505 330 L505 ' + (330 - R0) + ' A' + R0 + ' ' + R0 + ' 0 ' + (0.55 * z > 0.5 ? 1 : 0) + ' 1 ' + f(505 + R0 * Math.cos(a)) + ' ' + f(330 + R0 * Math.sin(a)) + ' Z" fill="' + HOT + '" stroke="' + INK + '" stroke-width="3"/>' + op(z, T("أكتر من النص", 505, 462, 28, INK, 900));
  return s + pill("التواء", 508, 640, nk(u, 18, "التواء"), HOT, 38) + pill("شد", 510, 735, nk(u, 18, "شد"), "#d17a1e", 44);
});
// 19: ماشية جوه البيت بالكعب، كاحلها يتلوي، وتقع على الأرض
shot(19, function (u, d) { var q = cue(19, "الإصابات"); return camK(u, [[0, 320, 522, 1.0], [q + 0.1, 320, 530, 1.03], [q + 0.8, 326, 610, 1.05], [d + 0.4, 326, 620, 1.08]]); }, function (u, d, t) {
  var q = cue(19, "الإصابات") - 0.12, h = E0((u - cue(19, "نص") + 0.2) / 0.4), tw = E0((u - q) / 0.25), g = clamp((u - q - 0.3) / 0.45), fl = g * g, land = u - q - 0.75, wk = 1 - clamp((u - q + 0.1) / 0.15), s = bg2(ROOMW, ROOMF, 850);
  s += R(40, 540, 250, 190, "#8fa9a0", 3.4, 26) + R(20, 636, 290, 156, "#a5bdb4", 3.4, 24) + R(40, 788, 26, 64, "#8a5a35", 3) + R(264, 788, 26, 64, "#8a5a35", 3) + R(500, 560, 104, 290, "#a8704a", 3.4, 6) + R(516, 580, 72, 110, "#b9825a", 2.4, 4) + R(516, 710, 72, 110, "#b9825a", 2.4, 4) + circle(522, 702, 6, "#e2b23c", false, 2) + R(516, 500, 40, 60, "#6f8f86", 3, 4) + P_("M536 500 q-26 -40 -40 -44 M536 500 q0 -50 6 -66 M536 500 q24 -34 44 -36", "#6d9a5c", 9);
  s += '<ellipse cx="320" cy="975" rx="330" ry="62" fill="#d98f95" stroke="' + INK + '" stroke-width="3.2"/><ellipse cx="320" cy="975" rx="296" ry="48" fill="none" stroke="#b9686f" stroke-width="2.6" stroke-dasharray="10 8"/>';
  // المشي ناحية الكاميرا
  var ph = Math.min(u, q) * Math.PI / 0.4, sL = Math.max(0, Math.sin(ph)) * wk, sR = Math.max(0, -Math.sin(ph)) * wk, ap = ease(clamp(u / q)), S = lerp(lerp(0.245, 0.3, ap), 0.315, fl), ft = lerp(925, 985, ap);
  var P2 = function (a, b, k) { return [lerp(a[0], b[0], k), lerp(a[1], b[1], k)]; }, w = Math.sin(t * 13) * (1 - fl);
  var stand = ft - 1716 * S - 8 * Math.abs(Math.sin(ph)) * wk + 14 * tw, shake = land > 0 ? 9 * Math.exp(-land * 7) * Math.sin(land * 34) : 0;
  var X = lerp(320 + 7 * Math.sin(ph) * wk - 16 * tw, 408, fl), Y = lerp(stand, 936, fl) + shake;
  var L = [P2(P2([-114, 1880 - 60 * sL], [-190, 1850], tw), [-560, 890], fl), P2(P2([-118, 2560 - 190 * sL], [-250, 2500], tw), [-955, 1060], fl), lerp(52 * tw, 150, fl), tw];
  var Rr = [P2([114, 1880 - 60 * sR], [400, 690], fl), P2([118, 2560 - 190 * sR], [400, 1150], fl), lerp(0, -14, fl), 0];
  var sw = Math.sin(ph) * wk, l = [P2(P2([-322, 760], [-430, 640], tw), [-420, 800], fl), P2(P2([-300 + 60 * Math.max(0, sw), 1090 - 90 * Math.max(0, sw)], [-620, 460 + 40 * w], tw), [-590, 1010], fl)], r = [P2(P2([322, 760], [430, 640], tw), [440, 720], fl), P2(P2([300 - 60 * Math.max(0, -sw), 1090 - 90 * Math.max(0, -sw)], [600, 380 - 40 * w], tw), [600, 1085], fl)];
  s += E(lerp(320, 300, fl), ft - 1, lerp(105, 250, fl), lerp(13, 18, fl), "#8c5a5c", 0, ' opacity=".35"');
  var H = "M-80 -10 L0 -84 L80 -10 V80 H-80 Z"; s += G(lerp(530, 190, fl), lerp(200, 330, fl), pop(h), G(0, 0, 0.9, shape(H, "#f8f2e4", false, 4) + clipD(H, R(-90, -90, 90, 180, HOT, 0)) + P_(H, INK, 4) + T("½", 0, 56, 74, INK, 900)));
  s += bodyJ(X, Y, S, t, { rot: lerp(-15 * tw + 1.5 * sw, 7, fl), L: L, R: Rr, l: l, r: r, sit: fl > 0.45, worry: tw, gy: 0.8 * tw, gx: -0.7 * tw, shut: land > -0.12 && land < 0.35 ? 1 : 0 }, 2.7);
  if (tw > 0 && fl < 0.3) s += zig(200, 850, 1.1, t, tw) + zig(165, 930, 0.8, t + 0.4, tw);
  if (land > 0) {
    var e = clamp(land / 0.5), ax = X + (-955) * S, ay = Y + 40 * S;
    s += op(1 - e, [-1, 1].map(function (m) { return [0, 1, 2].map(function (i) { return circle(400 + m * (90 + 90 * e + 34 * i), 985 - 16 * i * e, 20 - 4 * i + 10 * e, "#efe3cf", true, 2.4); }).join(""); }).join(""));
    s += op(e, zig(ax - 6, ay - 120, 1.0, t, 1) + zig(ax + 60, ay - 150, 0.8, t + 0.4, 1) + sparkle(X + 10, Y - 1330 * S, t, 1, 5, 70));
  }
  return s;
});
// 20: الجزمة دي مناسبة؟
shot(20, C0(1.06), function (u, d, t) {
  var s = paper() + bgC("#e9dcc3"), b = 5 * Math.sin(t * 2.4);
  s += G(195, 640, 1, shoeTop(0, 0, 1.15, {}), -7 + b * 0.3) + G(445, 640, 1, shoeTop(0, 0, 1.15, {}), 7 - b * 0.3);
  return s + qMark(320, 200, nk(u, 20, "منين"), t, 1.6) + op(clamp(nk(u, 20, "مناسبة")), ring(158, 335, 66, t, 1) + ring(484, 335, 66, t, 1));
});
// 21: الورقة والقلم
function sheetP() { return paper() + bgC("#d9b48c") + [0, 1, 2, 3, 4, 5].map(function (i) { return line(-600, -20 + i * 210, 1240, -20 + i * 210, "#b58d63", 3); }).join("") + G(320, 560, 1, R(-262, -452, 530, 890, INK, 0, 4).replace("/>", ' opacity=".25"/>') + R(-270, -460, 530, 890, "#fdfaf1", 3, 4), -2); }
function pencil(x, y, s) { return G(x, y, s, shape("M0 0 L12 -34 L34 -22 Z", "#f0d3a6", false, 2.6) + shape("M12 -34 L150 -262 L176 -248 L34 -22 Z", HOT, false, 3) + circle(4, -8, 5, INK, false, 0) + shape("M150 -262 L164 -286 L190 -272 L176 -248 Z", "#e9a7a7", false, 3)) + G(x + 92 * s, y - 118 * s, s * 1.15, shape("M-34 -28 C-44 -10 -40 16 -20 30 L30 74 L96 40 C80 -8 66 -40 36 -50 C10 -58 -20 -50 -34 -28 Z", SKINB, false, 3) + P_("M-32 -20 q26 8 48 -6 M-38 0 q28 10 54 -4 M-28 20 q26 6 46 -6", SKO, 2.4) + shape("M22 82 L104 34 L190 160 L110 220 Z", BLOUSE, true, 3)); }
shot(21, C0(1.03), function (u, d, t) {
  var a = cue(21, "وارسمي"), b = cue(21, "وحطي"), p = clamp((u - a) / (b - a - 0.25)), up = E0((u - b + 0.25) / 0.4), dn = E0((u - cue(21, "الجزمة")) / 0.5), X = 320, Y = 570, S = 1.42, s = sheetP(), st = E0(u / 0.5);
  s += traceL(X, Y, S, p, "#3a332e", 5);
  if (up < 1) s += op(1 - up, footTop(X, Y - 160 * up + 120 * (1 - st), S, t, {}));
  if (p > 0 && up < 0.5) { var q = tracePt(X, Y, S, p); s += pencil(q[0], q[1], 0.95); }
  if (dn > 0) s += op(dn, shoeTop(X, Y - 160 * (1 - dn), S, {}));
  return s;
});
// 22: الرجل بتكبر من الصبح لآخر اليوم
shot(22, C0(1.05), function (u, d, t) {
  var k = E0((u - cue(22, "بتكون")) / 0.9), n = E0((u - 0.2) / 1.0), s = paper() + bgC("#f3e2b8") + op(n * 0.6, bgC("#56558a")), X = 320, Y = 640, S = 1.3;
  s += op(1 - n, sunS(110, 170, 50, t)) + op(n, circle(110, 170, 50, "#f7ecc4", false, 3) + '<circle cx="132" cy="156" r="42" fill="#8d89a0"/>') + clockC(520, 180, 74, lerp(0.67, 0.75, 0) + 0.08 * n, t);
  s += G(X, Y, 1, G(0, 0, 1 + 0.13 * k, footTop(0, 0, S, t, { tip: 0, hot: 0.3 * k })));
  s += op(k, G(X, Y, S, P_(poly(footOutP().filter(function (p) { return p[1] < 90; }).map(function (p) { return [p[0] * 0.9, p[1] * 0.92]; })), "#fff", 5, ' stroke-dasharray="14 12"')));
  [-1, 1].forEach(function (m) { s += op(k, arrow(X + m * 170, 560, X + m * (235 + 8 * Math.sin(t * 6)), 560, HOT, 10, k)); });
  return s + pill("أكبر حجم", 320, 960, nk(u, 22, "أكبر"), HOT, 42);
});
// 23: الرسمة طالعة برا الجزمة
shot(23, camMove([320, 560, 1.0], [320, 470, 1.14]), function (u, d, t) {
  var k = E0((u - cue(23, "طالعة") + 0.15) / 0.5), q = E0((u - cue(23, "بتعصر")) / 0.35), X = 320, Y = 570, S = 1.42, s = sheetP(), dd = poly(footOutP()) + " Z";
  s += op(k * (0.8 + 0.2 * Math.sin(t * 7)), G(X, Y, S, '<path d="' + dd + '" fill="' + HOT + '"/><path d="' + dd + '" fill="url(#hatchW)"/>')) + traceL(X, Y, S, 1, "#3a332e", 5) + shoeTop(X, Y, S, {});
  [-1, 1].forEach(function (m) { s += op(q, arrow(X + m * 275, 395, X + m * (172 - 8 * Math.sin(t * 9)), 420, HOT, 12, q)); });
  return s + pill("طالعة برا", 470, 215, nk(u, 23, "طالعة"), HOT, 38) + op(k, line(470, 248, 462, 330, HOT, 4));
});
// 24: عضمة الصباع الكبير + العيلة
shot(24, function (u, d) { var a = E0((u - 0.6) / 1.2), b = E0((u - cue(24, "خصوص") + 0.1) / 0.5); return [lerp(lerp(320, 250, a), 320, b), lerp(lerp(560, 470, a), 522, b), lerp(lerp(1, 1.35, a), 1, b)]; }, function (u, d, t) {
  var k = E0((u - cue(24, "تزوّد")) / 1.0), fm = E0((u - cue(24, "خصوص") + 0.1) / 0.5), s = paper() + bgC("#efc9c0"), S = lerp(1.5, 1.05, fm), Y = lerp(680, 400, fm);
  s += footTop(330, Y, S, t, { bun: 0.12 + 0.88 * k, q: 0.35 });
  s += op(1 - fm, P_("M" + f(330 - 176) + " " + f(Y - 178) + " l-46 -40", HOT, 6) + ring(330 - 116 * S, Y - 104 * S, 62, t, k));
  s += op(1 - fm, pill("العضمة", 145, 390, nk(u, 24, "عضمة"), HOT, 36));
  if (fm > 0) { s += op(fm, R(-600, 730, 1840, 900, "#d98f95", 3.4)); [[130, "ماما"], [320, "خالتك"], [510, "إنتي"]].forEach(function (q, i) { var kk = pop((u - cue(24, "خصوص") - 0.12 * i) / 0.4); s += G(q[0], 850, kk, footTop(0, 0, 0.38, t + i, { bun: 0.9, q: 0.2 })) + op(fm, T(q[1], q[0], 1028, 32, "#fff", 900)); }); }
  return s;
});
// 25: فارس فارسي وزوم على الركاب
function horse(x, y, s, t) {
  var a = Math.sin(t * 7), g = "", B = "#8a5230", BD = "#6b3d22", M = "#2e1d15";
  function leg(P, c) { return P_(smooth(P), INK, 31) + P_(smooth(P), c, 25) + G(P[3][0], P[3][1], 1, shape("M-15 -10 H15 L20 14 H-18 Z", M, false, 3)); }
  g += leg([[118, -170], [130 + 26 * a, -110], [122 + 40 * a, -62], [128 + 34 * a, -14]], BD) + leg([[-120, -170], [-136 - 22 * a, -112], [-116 - 36 * a, -60], [-124 - 34 * a, -14]], BD);
  g += '<path d="M-168 -262 C-216 -250 ' + f(-236 + 8 * a) + ' -180 ' + f(-214 + 12 * a) + ' -96 C' + f(-194) + ' -130 -190 -190 -156 -214 Z" fill="' + M + '" stroke="' + INK + '" stroke-width="3"/>';
  g += shape("M-172 -240 C-160 -292 -90 -300 -30 -284 C20 -272 60 -290 96 -300 C124 -340 142 -390 168 -424 C172 -444 180 -454 190 -458 L194 -434 C222 -426 250 -384 266 -352 C276 -332 262 -314 242 -318 C222 -322 206 -340 192 -340 C178 -300 172 -250 160 -214 C146 -166 110 -152 60 -152 C0 -146 -70 -140 -110 -156 C-160 -166 -182 -200 -172 -240 Z", B, true, 3.8);
  g += '<path d="M92 -300 C120 -350 140 -410 178 -446 C160 -440 130 -420 112 -380 C96 -350 80 -320 76 -292 Z" fill="' + M + '" stroke="' + INK + '" stroke-width="2.6"/><path d="M186 -452 C200 -440 208 -420 206 -404 C196 -412 186 -424 180 -438 Z" fill="' + M + '"/>';
  g += circle(212, -394, 6, "#1c120d", false, 0) + circle(214, -396, 2, "#fff", false, 0) + E(256, -336, 4, 6, "#1c120d", 0) + P_("M236 -324 q14 2 24 -6", INK, 2.6) + P_("M214 -432 L226 -322 M184 -350 L252 -366 M226 -340 C190 -300 120 -290 70 -300", "#c9a23a", 5);
  g += leg([[86, -166], [84 - 30 * a, -108], [98 - 44 * a, -60], [90 - 40 * a, -14]], B) + leg([[-104, -176], [-112 + 26 * a, -112], [-92 + 40 * a, -60], [-100 + 36 * a, -14]], B);
  return G(x, y, s, g);
}
function rider(x, y, s, t) {
  var RB = "#3f6f8f", g = "";
  g += P_("M20 -96 C54 -90 88 -84 112 -78", INK, 25) + P_("M20 -96 C54 -90 88 -84 112 -78", "#35607c", 19) + circle(116, -78, 11, "#d9a37c", false, 2.6);
  g += shape("M-34 -110 C-30 -130 24 -134 34 -110 C42 -60 40 -20 46 24 C20 40 -30 40 -48 24 C-42 -20 -42 -70 -34 -110 Z", RB, true, 3.6) + R(-42, -24, 88, 16, "#c9a23a", 2.6, 4) + P_("M2 -126 C6 -90 4 -60 6 -26", "#c9a23a", 4);
  g += shape("M-40 10 C-6 -10 52 0 74 34 C82 60 70 90 62 118 L28 112 C34 84 26 66 -10 60 Z", "#a33346", true, 3.6);
  g += R(-10, -146, 22, 28, "#d9a37c", 2.4) + shape("M-26 -168 C-30 -206 32 -208 34 -174 L42 -162 L33 -158 C34 -140 20 -130 2 -132 C-18 -134 -26 -148 -26 -168 Z", "#d9a37c", false, 3) + shape("M-8 -146 C6 -152 22 -156 34 -154 C38 -130 26 -108 12 -110 C-4 -112 -10 -130 -8 -146 Z", "#2a1c15", false, 2.6) + circle(22, -174, 3.4, INK, false, 0) + P_("M14 -184 L30 -184", "#2a1c15", 4);
  g += shape("M-34 -176 C-36 -196 -20 -206 0 -206 C24 -208 42 -198 40 -182 C14 -192 -10 -188 -34 -176 Z", "#f1e6d0", false, 3) + shape("M-26 -194 C-20 -234 4 -254 12 -256 C22 -240 32 -216 34 -196 C12 -206 -8 -204 -26 -194 Z", "#a33346", false, 3) + P_("M-32 -180 C-10 -194 16 -196 40 -186", "#c9a23a", 3);
  return G(x, y, s, g);
}
function bootH(x, y, s, t, o) {   // بوت بكعب جوه الركاب
  o = o || {}; var g = P_("M0 -260 V-84", "#6b4a2a", 13) + P_("M0 -260 V-84", "#a8794a", 7);
  g += P_("M-58 14 C-70 -50 -40 -86 0 -86 C40 -86 70 -50 58 14", INK, 17) + P_("M-58 14 C-70 -50 -40 -86 0 -86 C40 -86 70 -50 58 14", "#c3c9cc", 10);
  g += shape("M-104 -250 L-14 -250 C-20 -150 -26 -90 -8 -66 C30 -50 96 -34 128 -12 C140 0 134 14 120 14 H-34 L-46 22 L-56 72 H-104 L-112 10 C-116 -70 -108 -150 -104 -250 Z", "#7a4526", true, 4) + shape("M-112 10 L-34 14 L-48 24 L-58 74 H-104 Z", "#3a2416", false, 3.6) + P_("M-100 -220 H-18 M-60 -250 V-130", "#d9a46a", 4) + P_("M10 -40 C50 -28 90 -14 116 0", "#fff", 5, ' opacity=".35"');
  g += R(-66, 14, 132, 18, "#c3c9cc", 4, 6) + P_("M-20 24 H50", "#fff", 4, ' opacity=".7"');
  return G(x, y, s, g);
}
function desert(t) { var s = paper() + bgC("#f5dcae") + sunS(110, 190, 50, t) + shape("M-600 700 C-200 560 100 640 320 600 C540 560 800 660 1240 600 V1700 H-600 Z", "#e3b878", false, 3) + shape("M-600 830 C-100 760 300 830 1240 780 V1700 H-600 Z", "#d3a263", true, 3); return s + G(120, 625, 0.9, shape("M-80 0 V-90 H-50 V-130 C-50 -170 50 -170 50 -130 V-90 H80 V0 Z", "#c98f5a", false, 3) + shape("M-26 0 V-60 C-26 -90 26 -90 26 -60 V0 Z", "#7a4d2c", false, 3) + shape("M-50 -130 C-50 -186 50 -186 50 -130 Z", "#4f9a9a", false, 3)); }
shot(25, C0(1.05), function (u, d, t) {
  var z = E0((u - cue(25, "رجلهم") + 0.2) / 0.5), bob = 8 * Math.sin(t * 7), s = desert(t);
  s += E(310, 965, 260, 22, "#8a6435", 0, ' opacity=".4"') + horse(290, 950 + bob, 1.12, t) + shape("M210 " + f(630 + bob) + " C260 " + f(650 + bob) + " 330 " + f(650 + bob) + " 368 " + f(624 + bob) + " L380 " + f(720 + bob) + " H204 Z", "#a33346", true, 3.4) + rider(290, 632 + bob, 1.2, t) + bootH(350, 818 + bob, 0.4, t);
  s += magnL(165, 860, 150, bgC("#e9c78c") + G(-6, 26, 1, bootH(0, 0, 0.84, t)) + op(clamp(nk(u, 25, "تثبت")), ring(-74, 58, 42, t, 1)), z, 325, 835 + bob);
  return s + pill("الكعب ماسك في الركاب", 205, 700, nk(u, 25, "تثبت"), HOT, 28) + pill("بلاد فارس", 470, 200, nk(u, 25, "بلاد"), "#a33346", 34);
});
// 26: نبيل أوروبي بكعب أحمر
function noble(x, y, s, t, h) {
  var g = "", a = 3 * Math.sin(t * 2), W = "#6b4630", CO = "#3f5f93";
  [-1, 1].forEach(function (m) { g += '<g transform="scale(' + m + ' 1)">' + shape("M10 -250 L58 -250 C64 -180 52 -130 48 -90 C46 -60 44 -40 44 " + f(-20 - h) + " H18 C18 -60 14 -100 12 -140 Z", "#f6f1e6", true, 3.4) + shape("M8 -290 H62 L60 -190 H12 Z", "#8a6a3a", true, 3.4) + R(10, -196, 52, 12, "#c9a23a", 2.4, 4) + shape("M12 " + f(-22 - h) + " C20 " + f(-40 - h) + " 44 " + f(-40 - h) + " 50 " + f(-20 - h) + " C64 " + f(-12 - h * 0.6) + " 76 -10 72 0 H50 C42 -4 40 -8 38 " + f(-h) + " L34 0 H12 Z", "#1d191a", false, 3.4) + shape("M10 " + f(-h - 4) + " H36 L33 0 H13 Z", "#d42a2a", false, 3) + E(34, -30 - h, 15, 9, "#d42a2a", 2.4) + '</g>'; });
  g += shape("M-74 -500 C-90 -420 -104 -300 -112 -226 C-60 -206 60 -206 112 -226 C104 -300 90 -420 74 -500 C40 -520 -40 -520 -74 -500 Z", CO, true, 4) + shape("M-22 -510 L22 -510 L26 -226 H-26 Z", "#d9b45a", false, 3) + [0, 1, 2, 3, 4].map(function (i) { return circle(0, -470 + i * 52, 6, "#fff8e0", false, 2); }).join("") + P_("M-74 -500 C-60 -400 -56 -300 -58 -216 M74 -500 C60 -400 56 -300 58 -216", "#d9b45a", 5);
  [-1, 1].forEach(function (m) { g += '<g transform="scale(' + m + ' 1)">' + shape("M66 -496 C104 -480 122 -400 " + f(128 + a) + " -330 L92 -316 C84 -370 74 -400 66 -420 Z", CO, true, 3.6) + shape("M88 -326 L132 -340 L140 -300 L96 -288 Z", "#fff", false, 3) + circle(120 + a, -280, 15, SKINB, false, 3) + '</g>'; });
  g += P_("M122 -290 L150 0", INK, 11) + P_("M122 -290 L150 0", "#8a5a35", 6) + circle(121, -298, 11, "#c9a23a", false, 3);
  g += shape("M-30 -520 C-34 -480 -20 -450 0 -440 C20 -450 34 -480 30 -520 Z", "#fff", false, 3) + P_("M-14 -500 L-8 -456 M14 -500 L8 -456 M0 -504 V-446", "#c9c2b4", 2.4);
  [-1, 1].forEach(function (m) { for (var i = 0; i < 6; i++) g += circle(m * (52 + 10 * Math.sin(i * 1.1)), -640 + i * 32, 27, W, false, 3); });
  g += shape("M-42 -600 C-46 -540 -24 -512 0 -510 C24 -512 46 -540 42 -600 C40 -640 -40 -640 -42 -600 Z", SKINB, false, 3.4) + shape("M-58 -600 C-70 -690 -20 -710 0 -690 C20 -710 70 -690 58 -600 C50 -630 30 -650 0 -660 C-30 -650 -50 -630 -58 -600 Z", W, false, 3.4);
  g += circle(-16, -584, 4, INK, false, 0) + circle(16, -584, 4, INK, false, 0) + P_("M-26 -598 q10 -7 18 -1 M26 -598 q-10 -7 -18 -1", INK, 3.4) + P_("M0 -580 l-5 20 h8", SKO, 2.6) + P_("M-18 -548 q10 -8 18 -1 q8 -7 18 1", W, 5) + P_("M-8 -536 q8 6 16 0", "#b8434f", 3.4);
  return G(x, y, s, g);
}
shot(26, camMove([320, 522, 1.0], [320, 560, 1.08]), function (u, d, t) {
  var k = E0((u - cue(26, "يبان")) / 0.6), h = 14 + 34 * k, s = paper() + bgC("#e9dcc8") + [0, 1, 2].map(function (i) { return R(40 + i * 210, 150, 140, 420, "#bfd6de", 3.4, 70) + line(110 + i * 210, 150, 110 + i * 210, 570, INK, 2.4) + shape("M" + (20 + i * 210) + " 130 C" + (60 + i * 210) + " 260 " + (30 + i * 210) + " 440 " + (24 + i * 210) + " 590 H" + (-4 + i * 210) + " V130 Z", "#a33346", true, 3); }).join("");
  s += R(-600, 890, 1840, 800, "#c9a06c", 3) + [0, 1, 2, 3, 4, 5].map(function (i) { return shape("M" + (-40 + i * 130) + " 890 l65 50 l-65 50 l-65 -50 Z", "#8a5f38", false, 2.4); }).join("");
  s += noble(330, 960 - h * 0.6, 1.15, t, h * 0.7);
  if (k > 0) s += arrow(560, 820, 560, 420, OKG, 14, k);
  return s + pill("أوروبا", 125, 120, nk(u, 26, "أوروبا"), BLUE, 40) + pill("مقامه عالي", 485, 175, nk(u, 26, "مقامهم"), OKG, 34) + op(E0((u - cue(26, "لبسوه")) / 0.4), ring(330, 930, 120, t, 1));
});
// 27: للركوب مش للمشي
shot(27, C0(1.04), function (u, d, t) {
  var b = E0((u - cue(27, "مش") + 0.1) / 0.4), s = paper() + bgC("#f5dcae") + R(-600, 530, 1840, 1200, "#cfd9dc", 0);
  s += bootH(290, 330 + 5 * Math.sin(t * 6), 1.0, t) + check(545, 200, nk(u, 27, "للركوب")) + pill("ركوب", 540, 330, nk(u, 27, "للركوب"), OKG, 42);
  s += R(-600, 930, 1840, 600, "#a9b0b0", 3) + [0, 1, 2, 3].map(function (i) { return line(-20 + i * 210 - (t * 50) % 210, 930, -70 + i * 210 - (t * 50) % 210, 1100, "#8b9494", 3); }).join("");
  var st = Math.sin(t * 5), S = 0.62; s += '<clipPath id="lw"><rect x="-600" y="536" width="1840" height="700"/></clipPath><g clip-path="url(#lw)">' + op(0.92, footSide(300 + 70 * st, 925 - 26 * Math.max(0, Math.cos(t * 5)), S, 105, t, { shoe: "pump", hem: 1 })) + footSide(300 - 70 * st, 925 - 26 * Math.max(0, -Math.cos(t * 5)), S, 105, t, { shoe: "pump", hem: 1, ball: 0 }) + '</g>' + line(-600, 532, 1240, 532, INK, 6);
  return s + op(b, crossMark(545, 670, 1.6, b)) + pill("مشي طول اليوم", 485, 820, nk(u, 27, "طول"), HOT, 32);
});
// 28: واطي وبوزه واسع، وبعدين ترييح الرجل
shot(28, camMove([320, 540, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var lo = nk(u, 28, "واطي", 0.4), wd = E0((u - cue(28, "وبوزه")) / 0.4), re = E0((u - cue(28, "وريّحي") + 0.2) / 0.2), X = 385, Y = 860, S = 1.45, g = footGeo(36), s = bg2("#e2ead9", "#b9b48a", 872);
  if (re < 1) {
    s += footSide(X, Y, S, 36, t, { shoe: "low" }) + brack(X + g.r(-200, 0)[0] * S, Y + 12, Y - 36 * S, OKG, lo) + pill("٣ لـ ٤ سم", 155, 960, lo, OKG, 40);
    s += magnL(480, 330, 150, bgC("#efd9cf") + G(0, 100, 1, footTop(0, 0, 0.72, t, { wig: 1 }) + shoeTop(0, -14, 0.8, { kind: "wide", clear: 0 }).replace(/^/, "").replace(/.*/s, G(0, -14, 0.8, P_(SHW, "#fff", 12) + P_(SHW, OKG, 7)))), wd, 480, 830) + pill("بوز واسع", 480, 520, nk(u, 28, "واسع"), OKG, 36);
  }
  if (re > 0) {   // رجليها على مخدة من فوق
    s += op(re, bgC("#dfe7ee") + R(40, 420, 560, 420, INK, 0, 70).replace("/>", ' opacity=".2"/>') + R(30, 405, 560, 420, "#e6b7bb", 4, 80) + R(56, 430, 508, 370, "#efc9cc", 0, 64) + P_("M90 470 q220 40 440 0 M90 760 q220 -40 440 0", "#d79aa0", 4) + G(210, 600, 1, footTop(0, 0, 0.98, t, { wig: 1.6 }), -4) + '<g transform="translate(420 600) rotate(4) scale(-1 1)">' + footTop(0, 0, 0.98, t + 1, { wig: 1.6 }) + '</g>' + sparkle(315, 330, t, 1, 7, 230) + heart(320, 240 - 8 * Math.sin(t * 4), 2, "#e0424b"));
  }
  return s;
});
shot(29, camMove([320, 540, 1.0], [320, 530, 1.05]), function (u, d, t) {
  var lk = cue(29, "لايك") - 0.15, tap = cue(29, "وتابعنا") + 0.15, pr = u > tap, s = paper() + pageCard(t, pr, pop((u - 0.05) / 0.35)), hp = ease((u - tap + 0.6) / 0.5) - ease((u - tap - 0.3) / 0.6), hx = lerp(620, 470, hp), hy = lerp(900, 670, hp) + (Math.abs(u - tap) < 0.1 ? 8 : 0);
  if (hp > 0.01) s += hand(hx, hy, 1.1, -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap) / 0.3), 6, 170);
  s += likeIcon(130, 890, (u - lk) / 0.3, t);
  for (var i = 0; i < 3; i++) { var q = wrap(t * 0.7 + i / 3, 0, 1); s += op(ease((u - lk) / 0.3) * (1 - q), heart(130 + (i - 1) * 40, 830 - q * 120, 0.5, "#e0424b")); }
  return s;
});
