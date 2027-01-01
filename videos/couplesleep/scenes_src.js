// ══ المشاهد (نفس ترتيب script.txt، من 0) ══
// 0: من فوق، بيتقلبوا بين الوضعيات
shot(0, function (u, d) { return [320, lerp(500, 540, ease(u / d)), lerp(0.86, 1.02, ease(u / 1.6))]; }, function (u, d, t) {
  var S = [LAY.face, LAY.apart, LAY.back, LAY.back], T_ = [cue(0, "sleep") - .5, cue(0, "because") - .1], Y = u < T_[1] ? mixL(S[0], S[1], (u - T_[0]) / .9) : mixL(S[1], S[2], (u - T_[1]) / .9), k = nk(u, 0, "saying");
  return topV(Y, t, { over: spB(150, 76, 150, 110, k, T("?", 0, 34, 92, TEAL, 900), 1) + spB(480, 76, 150, 110, k - .5, T("!", 0, 34, 92, ROSE, 900), -1) });
});
// 1: التلات أشكال على كروت
shot(1, camMove([320, 515, 1.03], [320, 515, 1]), function (u, d, t) {
  var S = plain("#2f3b6b"), i; for (i = 0; i < 26; i++) S += '<circle cx="' + f(hash(i) * 640) + '" cy="' + f(hash(i + 40) * 1180 - 120) + '" r="' + f(1.5 + 2.5 * hash(i + 7)) + '" fill="#fff6d8" opacity="' + f2(.3 + .6 * Math.abs(Math.sin(t * 1.3 + i))) + '"/>';
  S += miniB(22, 24, 288, 440, LAY.back, t, {}, (u + .1) / .35) + miniB(330, 24, 288, 440, LAY.apart, t, {}, nk(u, 1, "far")) + miniB(150, 510, 340, 470, LAY.tang, t, {}, nk(u, 1, "wrapped"));
  return S + lab("BACK TO BACK", 166, 466, (u - .15) / .35, INK, 28) + lab("FAR APART", 474, 466, nk(u, 1, "apart"), INK, 28) + lab("WRAPPED", 320, 972, nk(u, 1, "around"), ROSE, 30) + GG(560, 760, 1 + .06 * Math.sin(t * 5), lab("?", 0, 0, nk(u, 1, "does"), RED_, 90)) + GG(80, 760, 1 + .06 * Math.cos(t * 5), lab("?", 0, 0, nk(u, 1, "matter"), RED_, 90));
});
// 2: ظهر لظهر
shot(2, function (u, d) { var k = ease(u / d); return [320, lerp(540, 450, k), lerp(0.95, 1.16, k)]; }, function (u, d, t) {
  var k = ease((u - cue(2, "back") + .5) / 1.1), sc = nk(u, 2, "scares");
  return topV(mixL(LAY.face, LAY.back, k), t, { over: lab("BACK TO BACK", 320, 740, nk(u, 2, "back"), RED_, 50) + (k < .3 ? spB(150, 80, 110, 90, sc, T("!", 0, 28, 74, RED_, 900), 1) + spB(480, 80, 110, 90, sc - .4, T("!", 0, 28, 74, RED_, 900), -1) : "") });
});
// 3: كأنهم متخانقين
shot(3, camMove([320, 440, 1.12], [320, 410, 1.2]), function (u, d, t) {
  var sh = 3 * Math.sin(t * 24) * clamp(nk(u, 3, "fight")), Y = { m: wP(LAY.back.m, { P: PS.hugs, x: 238 + sh }), w: wP(LAY.back.w, { P: PS.hugs, x: 408 - sh }), top: "w" };
  return topV(Y, t, { m: { mood: "mad", open: 1, look: 2 }, w: { mood: "mad", open: 1, look: 2 }, nt: 1.3, over: stormC(320, 90, 1.05, t, (u + .1) / .35) + [[120, 130], [90, 170], [540, 130], [570, 170]].map(function (q, i) { return GG(q[0], q[1], 1 + .15 * Math.sin(t * 9 + i), P_("M-14 -14 q10 4 8 14 M14 14 q-10 -4 -8 -14 M14 -14 q-4 10 -14 8 M-14 14 q4 -10 14 -8", RED_, 6)); }).join("") });
});
// 4: استطلاع على ألف شخص
function crowd(n, N, x, y, W, cols, c1, c2) { var a = "", b = "", i, st = W / cols; for (i = 0; i < N; i++) { var px = f(x + (i % cols + .5) * st), py = f(y + (Math.floor(i / cols) + .5) * st * 1.5), d = "M" + px + " " + py + "m-5 14v-9a5 5 0 0 1 10 0v9zM" + px + " " + py + "m-4 -5a4 4 0 1 0 8 0a4 4 0 1 0 -8 0z"; if (i < n) a += d; else b += d; } return '<path d="' + b + '" fill="' + c2 + '"/><path d="' + a + '" fill="' + c1 + '"/>'; }
shot(4, camMove([320, 500, 1], [320, 515, 1.04]), function (u, d, t) {
  var n = counter(u, .2, cue(4, "people") + .2, 0, 1000), c = cue(4, "most") - .15, k = (u - c) / .35, S = plain("#dfe7dc", "#eef2e8");
  S += R(38, 36, 576, 1000, INK, 0, 26) + R(30, 28, 576, 1000, "#a8744c", 4.4, 26) + R(52, 74, 532, 934, "#fdfaf1", 3, 8) + R(220, 4, 196, 64, "#9aa4ab", 4, 16) + circle(318, 24, 12, "#dfe7dc", false, 3);
  S += T("SURVEY", 318, 142, 50, INK, 900) + line(80, 166, 556, 166, INK, 4) + crowd(n, 1000, 72, 190, 492, 40, TEAL, "#d5cfc0");
  S += lab(n.toLocaleString("en-US") + " PEOPLE", 318, 700, (u - .3) / .35, TEAL, 46);
  if (k > 0) S += op(clamp(k) * .55, R(52, 74, 532, 934, "#fdfaf1", 0, 8)) + miniB(138, 240, 360, 560, LAY.back, t, {}, k) + lab("MOST COMMON", 318, 830, nk(u, 4, "common"), RED_, 50) + pbub(498, 250, nk(u, 4, "position"), star(0, 0, 84 + 4 * Math.sin(t * 5), "#ffc93c", 10 * Math.sin(t * 2)) + T("#1", 0, 20, 56, INK, 900));
  return S;
});
// 5: ٤٢٪
shot(5, camMove([320, 515, 1], [300, 505, 1.05]), function (u, d, t) {
  var S = plain("#f0dfc3", "#f9ecd2"), D = [[42, "BACK TO BACK", LAY.back, RED_, 0], [31, "SAME WAY", LAY.spoon, TEAL, .35], [4, "FACE TO FACE", LAY.face, "#4f6bb0", .6]];
  S += line(30, 900, 612, 900, INK, 6);
  D.forEach(function (q, i) { var x = 40 + i * 196, h = Math.max(1, 560 * q[0] / 42 * ease((u - q[4]) / .7)); S += R(x + 7, 907 - h, 170, h - 8, INK, 0) + R(x, 900 - h, 170, h, q[3], 4.4) + '<rect x="' + x + '" y="' + f(900 - h) + '" width="170" height="' + f(h) + '" fill="url(#hatch)"/>' + miniB(x + 5, 900 - h - 214, 160, 200, q[2], t, { vy: 120 }, (u - q[4]) / .3) + T(q[1], x + 85, 944, 22, INK, 900) + (i ? T(Math.round(q[0] * ease((u - q[4]) / .7)) + "%", x + 85, 900 - h + (i == 2 ? -224 : 70), 50, i == 2 ? INK : "#fff", 900) : ""); });
  return S + GG(125, 640, 1 + .03 * Math.sin(t * 5), '<text text-anchor="middle" style="font:900 ' + 68 + 'px Noto Sans Arabic;fill:#fff;stroke:#2a2622;stroke-width:10px;paint-order:stroke">' + Math.round(42 * ease(u / .7)) + '%</text>');
});
// 6: ضهرهم لامس: قرب ومساحة
shot(6, function (u, d) { var k = ease((u - .6) / 1.1), b = ease((u - cue(6, "own") + .5) / .8); return [320, lerp(lerp(500, 440, k), 510, b), lerp(lerp(1, 1.4, k), .98, b)]; }, function (u, d, t) {
  var k = ease((u - .1) / .9), g = clamp(nk(u, 6, "touching")), p = .8 + .2 * Math.sin(t * 4), ow = nk(u, 6, "own"), a = ease(ow / 1.4);
  return topV(mixL(LAY.back, LAY.backT, k), t, { m: { mood: "smile" }, w: { mood: "smile" }, over: glo(318, 450, 110 * p, 230 * p, "cY", g) + [0, 1, 2].map(function (i) { var q = wrap(t * .45 + i / 3, 0, 1); return g > .5 ? op(Math.sin(q * 3.14), ht(318 + 24 * Math.sin(q * 6 + i * 2), 420 - q * 260, .42 + .2 * q, ROSE)) : ""; }).join("") + lab("CLOSENESS", 320, 640, nk(u, 6, "closeness"), ROSE, 38) + (ow > 0 ? arrow(150, 800, 34, 800, TEAL, 12, a) + arrow(490, 800, 606, 800, TEAL, 12, a) + lab("+ OWN SPACE", 320, 800, ow, TEAL, 38) : "") });
});
// 7: فراغ كبير في نص السرير
shot(7, camMove([320, 530, 1.06], [320, 510, .96]), function (u, d, t) {
  var k = (u + .1) / 1.1, g = nk(u, 7, "gap"), a = ease(g / 1.6);
  return topV(mixL(LAY.backT, LAY.apart, k), t, { under: g > 0 ? op(clamp(g) * (.5 + .2 * Math.sin(t * 5)), R(222, 360, 200, 500, "#ffd86a", 0, 30)) : "", over: (g > 0 ? arrow(310, 420, 226, 420, RED_, 11, a) + arrow(334, 420, 418, 420, RED_, 11, a) : "") + lab("GAP?", 322, 330, g, RED_, 46) + GG(0, 0, 1, pbub(322, 640, nk(u, 7, "middle"), catT(0, 0, 1.05, t))) });
});
// 8: أقل من بوصة: ٨٦٪
shot(8, camMove([320, 520, 1], [320, 500, 1.06]), function (u, d, t) {
  var k = nk(u, 8, "less"), h = nk(u, 8, "happy"), p = .86 * ease((u - cue(8, "happy")) / 1);
  return topV(LAY.face, t, { m: { mood: "smile" }, w: { mood: "smile" }, over: glo(320, 280, 160, 170, "cY", clamp(k) * .7) + (k > 0 ? line(304, 392, 304, 470, RED_, 7) + line(336, 392, 336, 470, RED_, 7) : "") + lab("LESS THAN 1 INCH", 320, 512, nk(u, 8, "inch"), RED_, 38) + heartM(320, 775, 1.2, p, t, ROSE, h) + lab("HAPPY", 320, 932, h - .3, ROSE, 40) });
});
// 9: أكتر من ٣٠ بوصة: ٦٦٪
shot(9, camMove([320, 500, 1.04], [320, 520, .98]), function (u, d, t) {
  var k = ease((u - .2) / 1.3), dr = ease((u - cue(9, "dropped")) / .9), n = Math.round(lerp(1, 30, k)), L_ = mixL(LAY.face, LAY.apart, (u + .1) / 1.2);
  return topV(L_, t, { m: { mood: dr > .4 ? "sad" : "calm" }, w: { mood: dr > .4 ? "sad" : "calm" }, over: tapeM(210, 430, 520, k, t) + lab(n + (n >= 30 ? "+" : "") + " INCHES", 320, 430, (u - .25) / .35, INK, 40) + heartM(320, 775, 1.2, lerp(.86, .66, dr), t, dr > .5 ? "#7d8fc0" : ROSE, (u + .2) / .3) + (dr > 0 ? arrow(560, 700, 560, 840, RED_, 16, dr) : "") + lab("HAPPY", 320, 932, 1, INK, 40) });
});
// 10: مش المسافة، اللمس
shot(10, function (u, d) { var c = cue(10, "it") - .1, k = ease((u - c) / 1.2); return [320, lerp(515, 500, k), u < c ? lerp(1, 1.06, u / c) : lerp(1, 1.12, k)]; }, function (u, d, t) {
  var c = cue(10, "it") - .1;
  if (u < c) return plain("#f0dfc3", "#f9ecd2") + miniB(120, 120, 400, 420, LAY.apart, t, {}, 1) + GG(0, 0, 1, tapeM(110, 560, 680, ease((u + .2) / .8), t)) + lab("DISTANCE", 320, 850, nk(u, 10, "biggest"), INK, 52) + crossMark(320, 680, 3.4, nk(u, 10, "wasn't"));
  var v = ease((u - c) / .55), g = clamp((u - c - .4) / .2), p = .85 + .15 * Math.sin(t * 5);
  return plain("#35406b") + glo(320, 500, 420 * p, 380 * p, "cY", g) + GG(lerp(60, 176, v), lerp(620, 545, v), 1.15, bigH("m", .55), -14) + '<g transform="translate(' + f(lerp(600, 482, v)) + ' ' + f(lerp(380, 445, v)) + ') rotate(-14) scale(-1.15 1.15)">' + bigH("w", .5) + '</g>' + lab("TOUCH", 320, 780, nk(u, 10, "touch"), ROSE, 76) + [0, 1, 2, 3].map(function (i) { var q = wrap(t * .4 + i / 4, 0, 1); return op(g * Math.sin(q * 3.14), ht(200 + i * 80, 340 - q * 240, .4 + .3 * hash(i), ROSE)); }).join("");
});
// 11: ٩٤ قصاد ٦٨
shot(11, function (u, d) { return [320, 515, lerp(1.02, .99, ease(u / d))]; }, function (u, d, t) {
  var b = nk(u, 11, "compared"), S = R(-900, -900, 1220, 2900, "#f6d9cf", 0) + R(320, -900, 1220, 2900, "#cfd8ea", 0) + '<rect x="-900" y="-900" width="2440" height="2900" fill="url(#hatch)" opacity=".4"/>' + line(320, -200, 320, 1200, INK, 5);
  S = defsC() + S + miniB(18, 40, 284, 430, LAY.tang, t, { vw: 560, m: { mood: "smile" }, w: { mood: "smile" } }, (u + .1) / .3) + heartM(160, 690, 1.02, .94 * ease(u / .8), t, ROSE, (u + .1) / .3) + lab("TOUCHED", 160, 490, nk(u, 11, "touched"), ROSE, 34);
  S += miniB(338, 40, 284, 430, LAY.apart, t, {}, b) + heartM(480, 690, 1.02, .68 * ease((u - cue(11, "sixty")) / .8), t, "#7d8fc0", b) + lab("DIDN'T", 480, 490, nk(u, 11, "didn't"), "#46598f", 34);
  return S + lab("HAPPY COUPLES", 320, 890, nk(u, 11, "happy"), INK, 46);
});
// 12: إيد أو رجل كفاية
function footB(who, x, y, s, rot, fl) { var c = WHO[who]; return GG(x, y, s, limb([[-10, -330], [0, -60]], [70, 46], c.pant, c.pantL, 3.6) + R(-52, -84, 104, 30, c.pantL, 3.6, 10) + fs("M-40 -58 C-44 -20 -56 10 -52 40 C-48 70 -10 74 40 72 C110 74 190 78 206 58 C214 44 196 34 176 30 C130 20 70 -8 44 -58 Z", c.skin, 3.8) + P_("M182 34 q-8 8 -4 18 M164 30 q-8 10 -4 20 M146 24 q-8 10 -4 20 M-20 -10 q-14 8 -10 24", c.skd, 4) + (who === "w" ? E(196, 50, 9, 6, "#d9485c", 2) : ""), rot, fl ? -1 : 1); }
shot(12, function (u, d) { var a = cue(12, "hand") - .15, b = cue(12, "foot") - .15; if (u < a) return [320, 510, lerp(1, 1.05, u / a)]; return [320, 515, 1 + .02 * clamp((u - a) / 2)]; }, function (u, d, t) {
  var a = cue(12, "hand") - .15, b = cue(12, "foot"), p = .85 + .15 * Math.sin(t * 4);
  if (u < a) return topV(LAY.tang, t, { over: lab("ALL NIGHT", 270, 770, nk(u, 12, "hugging"), INK, 50) + crossMark(540, 770, 1.7, nk(u, 12, "all")) });
  var k = ease((u - a) / .5), kf = ease((u - b + .15) / .5), S = plain("#aebbdc") + P_("M0 200 q160 50 300 10 M360 420 q140 40 300 -10", "#8fa0ca", 7);
  S += glo(330, 250, 330 * p, 260 * p, "cY", clamp(k * 1.2)) + GG(lerp(90, 210, k), 270, 1.02, bigH("m", .5), 4) + '<g transform="translate(' + f(lerp(640, 450, k)) + ' 225) rotate(-6) scale(-1.02 1.02)">' + bigH("w", .45) + '</g>' + lab("A HAND", 320, 440, nk(u, 12, "hand"), ROSE, 46);
  S += R(-900, 512, 2440, 1400, "#8fa3d1", 0) + '<rect x="-900" y="512" width="2440" height="1400" fill="url(#hatch)" opacity=".5"/>' + line(-900, 512, 1540, 512, INK, 6) + clipD("M-300 515 H940 V1300 H-300 Z", P_("M0 900 q160 40 320 0 t320 0", "#6f84b8", 7) + op(clamp((u - b + .3) / .2), glo(320, 800, 320 * p, 220 * p, "cY", kf) + footB("m", lerp(40, 128, kf), 800, 1.05, 0) + footB("w", lerp(640, 500, kf), 806, .92, 0, 1)));
  return S + lab("A FOOT", 320, 965, nk(u, 12, "foot"), ROSE, 46) + (u > cue(12, "still") ? check(566, 440, nk(u, 12, "still")) + check(566, 965, nk(u, 12, "touch.")) : "");
});
// 13: حضن من ورا، وش لوش، متشابكين
shot(13, function (u, d) { var z = [cue(13, "face") - .45, cue(13, "or") - .05], i = u < z[0] ? 0 : u < z[1] ? 1 : 2, a = i ? z[i - 1] : 0; return [320, 520, 1 + .07 * clamp((u - a) / 1.2)]; }, function (u, d, t) {
  var a = cue(13, "face") - .45, b = cue(13, "or") - .05, Y = u < a ? mixL(LAY.apart, LAY.spoon, (u + .1) / .8) : u < b ? mixL(LAY.spoon, LAY.face, (u - a) / .6) : mixL(LAY.face, LAY.tang, (u - b) / .6);
  return topV(Y, t, { m: { mood: "smile" }, w: { mood: "smile" }, over: (u < a ? lab("SPOONING", 320, 800, nk(u, 13, "spooning"), ROSE, 58) : u < b ? lab("FACE TO FACE", 320, 800, nk(u, 13, "face"), TEAL, 54) : lab("TANGLED UP", 320, 800, nk(u, 13, "all"), "#4f5fa8", 56)) + ht(560, 150 + 8 * Math.sin(t * 3), .8 + .06 * Math.sin(t * 5), ROSE, (u - .5) / .3) });
});
// 14: ١٤٣ زوج، القريبين توترهم أقل
function gaugeS(x, y, s, v, k) { k = pop(k); if (k <= 0) return ""; var i, g = "", C = ["#6b9b4a", "#a9b948", "#f0c04a", "#ea8a3c", "#d23c2c"]; g += '<path d="M-172 12 A172 172 0 0 1 172 12 Z" fill="' + INK + '" transform="translate(6 8)"/>' + fs("M-172 10 A172 172 0 0 1 172 10 Z", CREAMC, 5); for (i = 0; i < 5; i++) { var a = Math.PI + i * Math.PI / 5 + .03, b = Math.PI + (i + 1) * Math.PI / 5 - .03; g += '<path d="M' + f(135 * Math.cos(a)) + ' ' + f(135 * Math.sin(a)) + ' A135 135 0 0 1 ' + f(135 * Math.cos(b)) + ' ' + f(135 * Math.sin(b)) + '" stroke="' + C[i] + '" stroke-width="40" fill="none"/>'; } var q = Math.PI * (1 + v); return GG(x, y, s * k, g + line(0, -8, 118 * Math.cos(q), -8 + 118 * Math.sin(q), INK, 11) + circle(0, -8, 17, INK, false, 0)); }
shot(14, function (u, d) { var c = cue(14, "those") - .15; return u < c ? [320, 515, lerp(1, 1.04, u / c)] : [320, 515, lerp(1, 1.05, (u - c) / (d - c))]; }, function (u, d, t) {
  var c = cue(14, "those") - .15, i;
  if (u < c) { var n = counter(u, .3, cue(14, "couples"), 0, 143), S = plain("#e4dccb", "#f4ecd8"); for (i = 0; i < 143; i++) { var x = 54 + (i % 13) * 44.5, y = 90 + Math.floor(i / 13) * 56, on = i < n; S += GG(x, y, 1, '<path d="M-17 20v-16a8 8 0 0 1 16 0v16zM-16 -12a7 7 0 1 0 14 0a7 7 0 1 0 -14 0z" fill="' + (on ? WHO.m.top : "#cfc7b4") + '"/><path d="M1 20v-16a8 8 0 0 1 16 0v16zM2 -12a7 7 0 1 0 14 0a7 7 0 1 0 -14 0z" fill="' + (on ? WHO.w.top : "#cfc7b4") + '"/>'); } return S + lab(n + " COUPLES", 320, 830, (u - .2) / .3, INK, 62); }
  var k = ease((u - cue(14, "closer") + .3) / 1.1), v = lerp(.88, .16, ease((u - cue(14, "feel") + .2) / 1.1)) + .015 * Math.sin(t * 7);
  return topV(mixL(LAY.apart, LAY.spoon, k), t, { m: { mood: k > .6 ? "smile" : "calm" }, w: { mood: k > .6 ? "smile" : "calm" }, qy: 760, over: zz(470, 150, t, 3, "#fff", .8) + gaugeS(320, 920, 1.05, v, (u - c) / .35) + lab("STRESS", 320, 962, (u - c - .1) / .35, v < .4 ? "#4f7a35" : RED_, 40) + (v < .5 ? arrow(560, 800, 560, 900, "#4f7a35", 15, clamp((.5 - v) * 4)) : "") });
});
// 15: النوم جنب حد
shot(15, camMove([320, 500, .98], [320, 540, 1.1]), function (u, d, t) {
  var k = ease((u + .2) / 1.3);
  return bedFr(t, { dx: lerp(150, 104, k), m: { mood: "smile", rot: lerp(0, 5, k) }, w: { mood: "smile", rot: lerp(0, -6, k) }, over: zz(150, 440, t, 3, "#cfe6ff", .8) + zz(430, 440, t + .6, 3, "#ffd6d9", .8) });
});
// 16: معمل النوم
function wire(x, y, x2, y2, c) { return P_("M" + x + " " + y + " C" + x + " " + (y - 90) + " " + x2 + " " + (y2 + 90) + " " + x2 + " " + y2, INK, 7) + P_("M" + x + " " + y + " C" + x + " " + (y - 90) + " " + x2 + " " + (y2 + 90) + " " + x2 + " " + y2, c, 4) + circle(x, y, 9, "#fff", false, 3); }
shot(16, function (u, d) { var b = ease((u - cue(16, "their") + .3) / .9); return [320, lerp(515, 400, b), lerp(1, 1.14, b)]; }, function (u, d, t) {
  var al = ease((u - cue(16, "stages") + .1) / .9), re = nk(u, 16, "ten"), W = ease((u - .2) / 1), i, off;
  function hyp(ph, y, col) { var LV = [0, 1, 2, 3, 2, 3, 1, 0, 2, 3, 2, 0, 1, 2, 3, 2], p = "", n = 11, st = 49, sc = wrap(t * 30, 0, 16 * st), j, x0; for (j = -1; j < 30; j++) { x0 = 50 + j * st - sc + ph * st; p += (j < 0 ? "M" : "L") + f(x0) + " " + f(y + LV[wrap(j, 0, 16) | 0] * 23) + " H" + f(x0 + st) + " "; } return P_(p, INK, 11) + P_(p, col, 6.5); }
  var mon = R(38, 18, 576, 340, INK, 0, 24) + R(30, 10, 576, 340, "#d9dee2", 4.4, 24) + R(48, 28, 540, 304, "#16233a", 4, 12); for (i = 1; i < 11; i++) mon += line(48 + i * 49, 30, 48 + i * 49, 330, "#2c4263", 2); for (i = 1; i < 6; i++) mon += line(50, 28 + i * 50, 586, 28 + i * 50, "#2c4263", 2);
  mon += clipD("M50 30 H586 V330 H50 Z", clipD("M50 30 H" + f(50 + 536 * W) + " V330 H50 Z", hyp(lerp(2.4, 0, al), 62, "#5fd0c0") + hyp(0, 212, "#ff9aa2")) + (al > .5 ? [0, 1, 2, 3].map(function (q) { var x = wrap(100 + q * 150 - t * 30, 50, 586); return op(al, line(x, 50, x, 300, "#ffd24a", 4, ' stroke-dasharray="10 9"')); }).join("") : ""));
  return bedFr(t, { sync: al > .5, wall: "#7fa3a6", back: R(280, 350, 80, 80, "#9aa4ab", 4) + mon, nt: .35, over: [-36, 0, 36].map(function (q) { return wire(200 + q, 530 + Math.abs(q) * .3, 150 + q * 1.4, 350, "#5fd0c0") + wire(438 + q, 536 + Math.abs(q) * .3, 480 + q * 1.4, 350, "#ff9aa2"); }).join("") + op(1 - (u - cue(16, "their") + .3) / .4, lab("+10% REM SLEEP", 320, 850, re, "#4f5fa8", 50)) + lab("IN SYNC", 320, 392, nk(u, 16, "lined"), TEAL, 40) });
});
// 17: الوضعية مش دليل
shot(17, camMove([320, 515, 1], [320, 515, 1.05]), function (u, d, t) {
  var a = nk(u, 17, "love"), b = nk(u, 17, "trouble"), w = nk(u, 17, "careful", .4), S = plain("#f0dfc3", "#f9ecd2");
  function stamp(x, y, k, txt, inner, col) { return GG(x, y, 1, R(-136, -150, 280, 320, INK, 0, 20) + R(-142, -158, 280, 320, CREAMC, 4.4, 20) + inner + T(txt, 0, 128, 36, col, 900)) + (k > 0 ? crossMark(x, y - 36, 2.5, k) : ""); }
  S += miniB(140, 20, 360, 500, mixL(LAY.spoon, LAY.back, (u - cue(17, "or") + .2) / .7), t, {}, 1);
  if (w > 0 && u < cue(17, "position") + .5) S += pbub(520, 90, w, fs("M0 -84 L88 70 H-88 Z", "#ffc93c", 6, INK) + T("!", 0, 52, 104, INK, 900));
  S += pbub(0, 0, 1, GG(0, 0, 1, (u > cue(17, "prove") ? "" : "")));
  var ka = pop((u - .5) / .3), kb = pop((u - .75) / .3);
  if (ka > 0) S += GG(172, 735, ka, stamp(0, 0, a, "IN LOVE", ht(0, -40, 1.5 + .08 * Math.sin(t * 5), ROSE), ROSE));
  if (kb > 0) S += GG(474, 735, kb, stamp(0, 0, b, "IN TROUBLE", GG(-6, -40, 1.5, clipD("M-80 -80 H6 L-10 -30 L12 -8 L-8 16 L2 60 H-80 Z", ht(0, 0, 1, "#7d8fc0")), -6) + GG(10, -40, 1.5, clipD("M80 -80 H6 L-10 -30 L12 -8 L-8 16 L2 60 H80 Z", ht(0, 0, 1, "#7d8fc0")), 8), "#46598f"));
  return S + lab("NOT PROOF", 320, 950, b - 1.2, RED_, 46);
});
// 18: حر، شخير، ضهر بيوجع
function fanF(x, y, s, t) { var i, g = line(0, 90, 0, 190, INK, 20) + line(0, 90, 0, 190, "#9aa4ab", 13) + E(0, 196, 70, 18, "#9aa4ab", 4); g += circle(0, 0, 104, "#eaf3f6", false, 5); for (i = 0; i < 4; i++) g += GG(0, 0, 1, fs("M0 0 C16 -40 62 -76 44 -86 C14 -94 -14 -50 0 0 Z", "#5f9fb8", 3), t * 620 + i * 90); return GG(x, y, s, g + circle(0, 0, 17, "#d8452f", false, 4) + '<circle r="62" fill="none" stroke="#2a2622" stroke-width="2"/><circle r="86" fill="none" stroke="#2a2622" stroke-width="2"/>'); }
shot(18, function (u, d) { var z = [cue(18, "someone") - .1, cue(18, "or") - .05], i = u < z[0] ? 0 : u < z[1] ? 1 : 2, a = i ? z[i - 1] : 0, v = clamp((u - a) / 1.4); return i == 2 ? [lerp(300, 290, v), lerp(520, 480, v), lerp(1.05, 1.22, v)] : i ? [320, 560, lerp(1.04, 1.12, v)] : [320, 515, lerp(1, 1.05, v)]; }, function (u, d, t) {
  var a = cue(18, "someone") - .1, b = cue(18, "or") - .05, i;
  if (u < a) { var h = nk(u, 18, "means", .4), hh = clamp((u - .8) / .5), dr = [[106, 200], [96, 270], [150, 160], [530, 196], [560, 262], [500, 160]].map(function (q, i) { var p = wrap(t * .8 + i / 6, 0, 1); return op(hh * Math.sin(p * 3.14), dropS(q[0], q[1] + 50 * p, .62, "#8fd0ee")); }).join("");
    return topV(LAY.apart, t, { m: { mood: "sad" }, w: { mood: "sad" }, sheet: "#f3ddd0", over: glo(320, 500, 520, 560, "cR", hh * .32) + dr + fanF(320, 560, 1, t) + [0, 1, 2].map(function (i) { var p = wrap(t * 1.2 + i / 3, 0, 1); return op(Math.sin(p * 3.14), P_("M" + f(200 - p * 70) + " " + (520 + i * 40) + " q-24 -14 -48 0 M" + f(440 + p * 70) + " " + (520 + i * 40) + " q24 -14 48 0", "#5f9fb8", 7)); }).join("") + lab("TOO HOT", 320, 350, h, RED_, 50) }); }
  if (u < b) return bedFr(t, { dx: 140, m: { mood: "snore", rot: -4 }, w: { mood: "mad", open: 1, look: -7, rot: 4 + 2 * Math.sin(t * 20) * .4 }, over: [0, 1, 2].map(function (i) { var p = wrap(t * 1.1 + i / 3, 0, 1); return op(1 - p, P_("M" + f(240 + 60 * p) + " " + f(600 - 50 * p) + " q" + f(20 + 20 * p) + " " + f(50 + 30 * p) + " 0 " + f(90 + 100 * p), "#ffd24a", 9)); }).join("") + zz(200, 490, t * 1.6, 4, "#fff", 1.25) + lab("SNORING", 320, 850, nk(u, 18, "snores"), "#4f5fa8", 54) });
  var k = clamp(nk(u, 18, "back")), p = .75 + .25 * Math.sin(t * 7), Y = { m: wP(LAY.apart.m, { x: 260, sx: 1, P: PS.side }), w: wP(LAY.apart.w, { x: 530 }), top: "m" }, sp = ""; for (i = 0; i < 7; i++) sp += R(212 + 5 * Math.sin(i * .6) - 4, 380 + i * 24, 26, 18, "#fff4dc", 3, 5);
  return topV(Y, t, { m: { mood: "sad" }, over: glo(224, 500, 150 * p, 170 * p, "cR", k) + op(k, sp) + [0, 1, 2, 3].map(function (i) { var an = [2.5, 2.9, 3.4, 3.8][i], r = 100 + 14 * Math.sin(t * 9); return op(k, line(224 + r * Math.cos(an), 490 + r * Math.sin(an), 224 + (r + 34) * Math.cos(an), 490 + (r + 34) * Math.sin(an), RED_, 9)); }).join("") + lab("BACK PAIN", 300, 800, nk(u, 18, "back"), RED_, 50) });
});
// 19: لاحظ اللي اتغيّر واتكلموا
PS.sit = { tr: -88, hd: 4, th1: 12, sh1: 150, th2: 4, sh2: 160, h1: [110, -60], h2: [100, -100], e1: 1, e2: 1, a1: 0, a2: -20 };
shot(19, function (u, d) { var c = cue(19, "and") - .1, a = cue(19, "notice") - .1, v = u < a ? u / a : u < c ? (u - a) / (c - a) : (u - c) / (d - c); return [320, 515, lerp(1, 1.05, clamp(v))]; }, function (u, d, t) {
  var a = cue(19, "notice") - .1, c = cue(19, "and") - .1;
  if (u < a) return topV(LAY.apart, t, { over: tapeM(210, 430, 520, 1, t) + lab("INCHES", 320, 700, nk(u, 19, "count"), INK, 50) + crossMark(330, 520, 2.9, nk(u, 19, "inches")) });
  if (u < c) return plain("#dfe7dc", "#eef2e8") + miniB(24, 170, 282, 480, LAY.tang, t, { vw: 560 }, 1) + miniB(336, 170, 282, 480, LAY.apart, t, {}, (u - a) / .3) + lab("BEFORE", 165, 130, 1, TEAL, 40) + lab("NOW", 477, 130, (u - a) / .3, RED_, 40) + arrow(262, 760, 390, 760, ORANGE, 18, ease((u - a) / .6)) + lab("WHAT CHANGED?", 320, 870, nk(u, 19, "changed"), ORANGE, 52);
  var tk = Math.sin(t * 3), m = slp("m", wP(PS.sit, { h1: [118 + 8 * tk, -96 - 14 * tk] }), t, { open: 1, mood: "smile" }), w = slp("w", wP(PS.sit, { h1: [104 - 6 * tk, -86 + 12 * tk] }), t, { open: 1, mood: "smile" }), v = u - c;
  var S = defsC() + '<rect x="-900" y="-900" width="2440" height="2900" fill="#e9cdb0"/><rect x="-900" y="-900" width="2440" height="2900" fill="url(#hatch)" opacity=".4"/>' + glo(560, 330, 330, 330, "cY", .7) + R(-900, 960, 2440, 900, "#a87b58", 0) + line(-900, 960, 1540, 960, INK, 4) + R(-40, 800, 720, 130, "#eef1fa", 4.4, 26) + R(-40, 860, 720, 90, "#7a4f36", 4.4, 10) + P_("M0 838 q160 18 320 0 t320 0", "#a9b4d2", 5);
  S += GG(150, 778, .98, m.b + m.a) + GG(494, 780, .98, w.b + w.a, 0, -1);
  S += fs("M-60 800 C0 720 90 690 190 704 C270 712 300 740 324 742 C350 740 380 712 460 704 C560 690 640 724 720 800 V1000 H-60 Z", "url(#cQ)", 4.4) + P_("M-50 836 C10 756 90 728 190 742 C270 750 300 778 324 780 C350 778 380 750 460 742 C560 728 640 760 710 836", "#dfe6f7", 10) + P_("M130 790 q16 60 -6 140 M330 800 q-10 60 6 130 M520 790 q-16 60 6 140", "#48598a", 4.4);
  return S + spB(178, 190, 220, 150, (v - .05) / .3, [0, 1, 2].map(function (i) { return circle(-46 + i * 46, -6 * Math.max(0, Math.sin(t * 7 - i)), 13, TEAL, false, 3); }).join(""), 1) + spB(462, 236, 200, 150, (v - .5) / .3, ht(0, 4, .95 + .08 * Math.sin(t * 5), ROSE), -1);
});
// 20: مد إيدك وامسك إيده
shot(20, function (u, d) { var k = ease((u - cue(20, "reach") + .2) / 1.5); return [320, lerp(520, 470, k), lerp(.98, 1.4, k)]; }, function (u, d, t) {
  var r = ease((u - cue(20, "reach") + .15) / .9), g = clamp(nk(u, 20, "hold", .5)), p = .85 + .15 * Math.sin(t * 4), A = LAY.apart, tu = ease((u - cue(20, "before") + .1) / .7), bk = ease((u - cue(20, "just") + .15) / .6);
  var F = { m: wP(LAY.face.m, { x: 158, P: wP(PS.strt, { h1: [lerp(88, 168, r), lerp(-250, -100, r)], a1: lerp(-60, 2, r) }) }), w: wP(LAY.face.w, { x: 482, P: wP(PS.strt, { h1: [lerp(88, 166, r), lerp(-250, -106, r)], a1: lerp(-60, 0, r) }) }), top: "m" };
  var H = { m: wP(F.m, { sx: .78 }), w: wP(F.w, { sx: -.78 }), top: "m" }, Y = u < cue(20, "just") - .15 ? mixL(F, H, tu) : mixL(H, F, bk);
  if (r > 0) Y = F;
  return topV(Y, t, { m: { mood: r > .6 ? "smile" : "calm", open: r < .5 }, w: { mood: r > .6 ? "smile" : "calm", open: r < .5 }, under: glo(320, 460, 230 * p, 200 * p, "cY", g), over: [0, 1, 2, 3].map(function (i) { var q = wrap(t * .4 + i / 4, 0, 1); return op(g * Math.sin(q * 3.14), ht(320 + 40 * Math.sin(i * 2 + q * 4), 420 - q * 230, .3 + .25 * q, ROSE)); }).join("") });
});
