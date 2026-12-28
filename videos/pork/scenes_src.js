// ── المشاهد (u = الثواني من أول السطر) ──
var C = camPush(320, 522, 1, 1.06);
// 0: Is the ban on pork just an Islamic rule?
shot(0, camPush(320, 540, 1.0, 1.03), function (u, d, t) {
  var s = wall("#e9ddc0", 812, "#b7c98c");
  for (var i = 0; i < 7; i++) s += R(-60 + i * 120, 690, 26, 150, "#d9b27a", 3, 5); s += R(-200, 722, 1100, 24, "#d9b27a", 3) + R(-200, 778, 1100, 24, "#d9b27a", 3);
  s += pig(285, 725, 1.1, t, {}) + ban(320, 700, 226, (u - .33) / .28, .94);
  s += op(kk(u, .9, 1.1) * (1 - kk(u, 1.6, 1.8)), halo("PORK?", 320, 270, 104, RED));
  var k = pop(u - 1.8); if (k > 0) s += G(320, 230, k * .74, mushaf(0, 0, 1, t, 1, "ٱلۡقُرۡءَانُ")) + op(kk(u, 2.0, 2.2), halo("Only Islam?", 320, 432, 52, MGREEN));
  return s + qq(560, 180, 1.0, u - 2.2, t);
});
// 1: Many people think it's only about health.
shot(1, camPush(320, 540, 1.05, 1), function (u, d, t) {
  var s = wall("#dfe6dc"), k = pop(u - .35);
  s += person(320, 760, .92, t, "host", { h: .45, side: .15, look: [0, -8], mood: "calm", bpop: 1 });
  s += pbub(430, 480, u - .15, circle(0, 0, 17, "#fff", false, 3)) + pbub(400, 440, u - .22, circle(0, 0, 25, "#fff", false, 3));
  if (k > 0) { s += G(320, 252, k, shape("M-210 70 C-290 60 -280 -40 -204 -46 C-200 -130 -80 -150 -36 -104 C10 -160 130 -146 146 -76 C240 -90 290 10 218 56 C200 120 90 130 50 94 C10 134 -100 134 -130 92 C-160 104 -196 96 -210 70 Z", "#fff", false, 4));
    s += heart(214, 262, 2.3 + .16 * Math.sin(t * 7), "#d9574a") + pth("M160 262 h26 l12 -26 l18 52 l14 -38 l10 12 h26", "#fff", 7);
    s += op(kk(u, .8, 1.05), G(320, 262, 1, R(-13, -44, 26, 88, OLIVE, 3, 4) + R(-44, -13, 88, 26, OLIVE, 3, 4) + R(-12, -12, 24, 24, OLIVE, 0)));
    s += op(kk(u, 1.0, 1.2), worm(430, 256, 1.15, t, 0, 0) + worm(424, 298, .8, t, 0, 0)); }
  return s + op(kk(u, 1.1, 1.3), halo("HEALTH", 320, 452, 66, BLUE));
});
// 2: So if you cook it well, it's fine... right?
shot(2, camPush(320, 560, 1.08, 1), function (u, d, t) {
  var c = kk(u, .4, 1.25), s = wall("#efe3c6") + pan(c, t, 1) + steam(320, 560, t, 5, c, 210) + thermo(560, 480, c);
  return s + okBig(190, 330, 2.0, u - 1.23) + op(kk(u, 1.23, 1.4), halo("fine?", 190, 460, 54, OLIVE)) + qq(380, 320, 1.6, u - 1.7, t);
});
// 3: Not quite. Cooking can kill parasites, but it doesn't change the ruling.
shot(3, function (u) { var k = kk(u, .55, 1.0) * (1 - kk(u, 2.1, 2.5)); return [320, lerp(545, 560, k), 1 + .06 * k]; }, function (u, d, t) {
  var z = kk(u, .55, .95) * (1 - kk(u, 2.15, 2.45)), s = wall("#efe3c6") + pan(1, t, 1) + steam(320, 560, t, 5, 1, 210) + thermo(560, 480, 1), i;
  s += op(1 - kk(u, .5, .7), xBig(320, 330, 2.5, u + .03));
  if (z > 0) { var dead = u > 1.55, g = '<rect x="-250" y="-250" width="500" height="500" fill="#a5663a"/><rect x="-250" y="-250" width="500" height="500" fill="url(#hatchD)"/>' + pth("M-240 -90 q120 -50 240 0 t240 0 M-240 60 q120 -50 240 0 t240 0 M-240 170 q120 -50 240 0 t240 0", "#c98a55", 12); [[-90, -80], [70, -100], [-20, 20], [110, 50], [-110, 100], [30, 130]].forEach(function (q, j) { g += worm(q[0], q[1], 1.15, t, u > 1.42 + j * .07, j * 2 + 1); }); s += line(320, 640, 320, 560, INK, 4) + G(275, 350, z, circle(6, 8, 206, INK) + inset(0, 0, 202, g, 1)) + op(z, halo(dead ? "parasites ✓ dead" : "parasites", 320, 625, 48, dead ? OLIVE : BLUE)); }
  s += ban(290, 380, 180, (u - 2.87) / .28) + op(kk(u, 3.15, 3.35), tag("RULING: STILL THE SAME", 320, 640, u - 3.15, RED, 36, "#fbf7ea"));
  return s;
});
// 4: In the Quran, the flesh of swine is forbidden in four different verses.
shot(4, camPush(320, 522, 1, 1.03), function (u, d, t) {
  var s = wall("#e6ead6") + mushaf(320, 700, 1.02, t, 1, "ٱلۡقُرۡءَانُ"), n = 1 + kk(u, .75, 1.1);
  s += op(kk(u, .1, .5), verseCard(86, ["﴿ حُرِّمَتۡ عَلَيۡكُمُ ٱلۡمَيۡتَةُ", "وَٱلدَّمُ وَلَحۡمُ ٱلۡخِنزِيرِ ﴾"], 47, n, [INK, u > 1.3 ? RED : INK]));
  s += op(kk(u, .85, 1.2), T("“Forbidden to you are carrion,", 320, 350, 29, INK, 700) + '<text x="320" y="390" text-anchor="middle" style="font:700 29px Noto Sans Arabic;fill:' + INK + '">blood, and <tspan style="font-weight:900;fill:' + RED + '">the flesh of swine</tspan>”</text>' + T("Quran 5:3 (part of the verse)", 320, 430, 23, GREY, 700));
  [["2:173", 92], ["5:3", 244], ["6:145", 396], ["16:115", 548]].forEach(function (q, i) { var k = pop(u - 2.6 - i * .2); if (k > 0) s += G(q[1], 968 - 4 * Math.abs(Math.sin(t * 3 + i)), k, card(-69, -33, 138, 62, MGREEN) + T(q[0], 0, 11, 34, "#fff3cf", 900)); });
  return s;
});
// 5: One of them gives the reason in a single word: rijs, meaning impure.
shot(5, camPush(320, 500, 1, 1.05), function (u, d, t) {
  var a = kk(u, 2.05, 2.4), s = wall("#e6ead6") + mushaf(320, 770, .92, t, 1, "ٱلۡأَنۡعَامِ");
  s += verseCard(96, ["﴿ أَوۡ لَحۡمَ خِنزِيرࣲ", "فَإِنَّهُۥ رِجۡسٌ ﴾"], 56, 3, [INK, a > .3 ? RED : INK]);
  s += op(1 - a, T("“…or the flesh of swine,", 320, 398, 31, INK, 700) + T("for it is …”", 320, 440, 31, INK, 700) + T("Quran 6:145 (part of the verse)", 320, 486, 23, GREY, 700));
  if (a > 0) s += G(320, 470, pop(u - 2.05), card(-230, -98, 460, 186, "#fbf7ea") + T("RIJS", 0, u > 3.0 ? -14 : 28, 88, MGREEN, 900) + op(kk(u, 3.05, 3.3), T("= IMPURE", 0, 62, 60, RED, 900)));
  return s;
});
// 6: But this didn't begin with Islam. (الخط الزمني بيرجع لورا)
shot(6, function (u) { var k = kk(u, .35, 1.45); return [lerp(1220, 545, k), 560, lerp(1.08, .84, k)]; }, function (u, d, t) {
  var s = timeline(t, [kk(u, 1.0, 1.4), kk(u, .7, 1.0), 1]), X = lerp(1220, 545, kk(u, .35, 1.45));
  s += xBig(1220, 215, 1.1, u - .2) + halo("the beginning?", 1220, 140, 46, INK);
  for (var i = 0; i < 3; i++) s += op(kk(u, .75, .95) * (.4 + .6 * Math.abs(Math.sin(t * 6 - i))), shape("M" + f(X + 60 - i * 70) + " 180 l-54 44 l54 44 Z", ORANGE, false, 3.4));
  return s;
});
// 7: Open the Bible, to Leviticus, chapter eleven.
shot(7, camPush(320, 540, 1, 1.05), function (u, d, t) {
  var s = wall("#e3dccb", 800, "#a87850"), k = kk(u, .12, .95), i;
  s += '<circle cx="320" cy="520" r="430" fill="url(#glowW)"/>' + book(320, 590, .98, t, { k: k, L: [["~"], ["~"], ["~"], ["~"], ["~"], ["~"], ["~"], ["~"], ["~"]], R: [["LEVITICUS", BLUE, 40, 900], ["", INK], [u > 1.9 ? "11" : "", RED, 96, 900], ["~"], ["~"], ["~"], ["~"], ["~"], ["~"]].map(function (q, j) { return j === 0 && u < 1.0 ? ["~"] : q; }) });
  if (u > .5 && u < 1.3) for (i = 0; i < 4; i++) { var p = clamp((u - .5 - i * .13) / .35); if (p > 0 && p < 1) { var w = Math.cos(p * Math.PI); s += shape("M320 376 Q" + f(320 + w * 150) + " " + f(340 - 50 * Math.sin(p * 3.14)) + " " + f(320 + w * 280) + " 366 V806 Q" + f(320 + w * 150) + " " + f(790 - 40 * Math.sin(p * 3.14)) + " 320 826 Z", PAGE, false, 2.6); } }
  return s + tag("LEVITICUS 11", 320, 230, u - 1.75, BLUE, 52, "#fbf7ea");
});
// 8: It says the pig has a split hoof, but doesn't chew the cud.
function hoofBig(k, t) { var o = 12 + 16 * k; return shape("M-88 -230 L-70 -40 H70 L88 -230 Z", PK, true, 4) + [-1, 1].map(function (d) { return G(d * o, 0, 1, shape("M" + d * 72 + " -44 C" + d * 100 + " 10 " + d * 106 + " 70 " + d * 92 + " 104 C" + d * 60 + " 116 " + d * 24 + " 108 " + d * 4 + " 88 C" + d * 4 + " 40 " + d * 6 + " 0 " + d * 2 + " -44 Z", "#5d463b", true, 4) + pth("M" + d * 70 + " -16 q" + d * 14 + " 50 " + d * 8 + " 96", "#8d7061", 6)); }).join(""); }
shot(8, camPush(320, 530, 1, 1.03), function (u, d, t) {
  var b = kk(u, 1.85, 2.2), s = wall("#dfe6c8", 470, "#b7c98c");
  s += '<rect x="-700" y="' + f(lerp(1300, 560, b)) + '" width="2040" height="1000" fill="#d3deb4" stroke="' + INK + '" stroke-width="4"/>';
  s += pig(lerp(290, 250, b), lerp(640, 330, b), lerp(1.2, .92, b), t, { chew: u > 2.2 });
  if (b < 1) { var k = kk(u, 1.1, 1.4) * (1 - b); if (k > 0) s += line(369, 822, 394, 490, INK, 4, ' opacity="' + f(k) + '"') + G(400, 330, k, circle(6, 8, 172, INK) + inset(0, 0, 168, '<rect x="-200" y="-200" width="400" height="400" fill="#f4ecd8"/>' + hoofBig(kk(u, 1.3, 1.65), t), 1)) + op(k, halo("split hoof", 230, 580, .1, BLUE)) + okBig(545, 200, 1.4, (u - 1.55) * (k > .1 ? 1 : 0)) + tag("SPLIT HOOF", 390, 545, (u - 1.35) * (b > .3 ? 0 : 1), BLUE, 40, "#fbf7ea"); }
  if (b > 0) { s += op(b, G(290, lerp(1100, 815, b), .98, cow(0, 0, 1, t, { st: kk(u, 2.4, 2.7) })));
    s += tag("split hoof ✓", 172, 130, u - 2.05, OLIVE, 30, "#fbf7ea") + tag("chews cud ✗", 470, 130, u - 2.5, RED, 30, "#fbf7ea") + xBig(545, 330, 1.25, u - 2.55) + tag("chews cud ✓", 320, 612, u - 2.75, OLIVE, 34, "#fbf7ea"); }
  return s;
});
// 9: So it's unclean, and its meat must not be eaten.
shot(9, camPush(320, 540, 1, 1.05), function (u, d, t) {
  var a = kk(u, .85, 1.2), s = wall("#e3dccb", lerp(900, 760, a), "#a87850");
  s += book(320, lerp(540, 350, a), lerp(1, .92, a), t, { lh: 40, L: [["LEVITICUS", BLUE, 38, 900], ["11:7–8", RED, 44, 900], ["~"], ["~"], ["~"], ["~"], ["~"], ["~"], ["~"]], R: [["“…he is", INK, 31], ["UNCLEAN", RED, 42, 900], ["to you.", INK, 31], ["Of their flesh", INK, 30], ["shall ye", INK, 31], ["NOT EAT…”", RED, 38, 900], ["", INK], ["(KJV)", GREY, 22], ["~"]], mark: u < .95 ? [0, 2] : [0, 5], mk: u < .95 ? kk(u, .1, .5) : lerp(.5, 1, kk(u, 1.05, 1.9)) });
  if (a > 0) s += op(a, plate(320, 860, 1.5, steam(0, -60, t, 3, .8, 90) + steak(0, -22, .78, 1))) + ban(320, 828, 150, (u - 1.75) / .28);
  return s;
});
// 10: Deuteronomy repeats the same command.
shot(10, camPush(320, 540, 1.04, 1), function (u, d, t) {
  var s = wall("#e3dccb"), k = kk(u, 0, .4), F = function (h, r, a, m) { return { lh: 40, L: [[h, BLUE, h.length > 9 ? 31 : 38, 900], [r, RED, 44, 900], ["~"], ["~"], ["~"], ["~"], ["~"], ["~"], ["~"]], R: [["“…it is", INK, 31], ["UNCLEAN", RED, 42, 900], ["unto you: ye", INK, 30], ["shall NOT EAT", RED, 32, 900], ["of their", INK, 31], ["flesh…”", INK, 31], ["(KJV)", GREY, 22], ["~"], ["~"]].map(function (q, i) { return a ? [["“…he is", INK, 31], ["UNCLEAN", RED, 42, 900], ["to you.", INK, 31], ["Of their flesh", INK, 30], ["shall ye", INK, 31], ["NOT EAT…”", RED, 38, 900], ["(KJV)", GREY, 22], ["~"], ["~"]][i] : q; }), mark: [0, 5], mk: m }; };
  s += book(320, lerp(420, 285, k), .9, t, F("LEVITICUS", "11:7–8", 1, 1)) + book(320, lerp(1400, 790, k), .9, t, F("DEUTERONOMY", "14:8", 0, kk(u, .72, 1.4)));
  return s + pbub(320, 536, u - 1.05, circle(4, 6, 48, INK) + circle(0, 0, 48, ORANGE, false, 3.4) + R(-24, -16, 48, 11, "#fff", 0, 3) + R(-24, 6, 48, 11, "#fff", 0, 3));
});
// 11: That's the law of Moses, given many centuries before the Quran.
shot(11, function (u) { var k = kk(u, 1.3, 2.75); return [lerp(320, 770, k), lerp(540, 430, k), lerp(1.2, .5, k)]; }, function (u, d, t) {
  var s = timeline(t, [1, kk(u, 1.9, 2.2) * .5, kk(u, 2.5, 2.9)]), k = kk(u, 1.35, 2.75), P = [], i;
  if (u < 1.6) for (i = 0; i < 10; i++) { var a = i / 10 * 6.283 + t * .3; s += op(.7 * (1 - kk(u, 1.2, 1.6)), line(320 + Math.cos(a) * 220, 440 + Math.sin(a) * 220, 320 + Math.cos(a) * 258, 440 + Math.sin(a) * 258, GOLD, 9)); }
  for (i = 0; i <= 30; i++) { var p = i / 30 * k; P.push([lerp(340, 1200, p), 210 - Math.sin(p * Math.PI) * 330]); }
  if (k > .02) { s += thick(poly(P), ORANGE, 26); var e = P[30], b = P[27], an = Math.atan2(e[1] - b[1], e[0] - b[0]) * 57.3; s += G(e[0], e[1], 1, shape("M-50 -54 L48 0 L-50 54 Z", ORANGE, false, 6), an); }
  return s + op(kk(u, 1.95, 2.25), halo("MANY CENTURIES", 770, 60, 104, INK));
});
// 12: Observant Jews still keep it today, and Jesus himself was born under that law.
shot(12, function (u) { return u < 1.5 ? [320, 540, 1 + u * .03] : [lerp(500, 545, kk(u, 1.5, 3.6)), 540, lerp(.95, .84, kk(u, 1.6, 3.6))]; }, function (u, d, t) {
  if (u < 1.5) { var s = wall("#dfe6e6", 830, "#a87850"), sh = Math.sin(clamp((u - .2) / 1.2) * 12) * 5; s = wall("#dfe6e6") + R(410, 120, 170, 210, "#bcd3dc", 4) + line(495, 120, 495, 330, INK, 4) + line(410, 225, 580, 225, INK, 4) + R(60, 130, 210, 150, "#8a5a3c", 4) + [0, 1, 2, 3, 4].map(function (i) { return R(74 + i * 38, 150, 30, 126, [BLUE, RED, OLIVE, GOLD, "#7b5c8e"][i], 3); }).join("");
    s += person(320, 520, .86, t, "jew", { h: .12, side: .1, mood: "smile", rot: sh, over: beard("#4a3325") + kippa() }) + R(-700, 830, 2040, 900, "#a87850", 4) + '<rect x="-700" y="830" width="2040" height="900" fill="url(#hatchD)"/>';
    s += plate(lerp(320, 430, kk(u, .75, 1.1)), 900, 1.15, steak(0, -20, .76, 1)) + ban(lerp(320, 430, kk(u, .75, 1.1)), 880, 96, (u - .84) / .25) + tag("TODAY", 160, 890, u - 1.05, BLUE, 44, "#fbf7ea"); return s; }
  var g = timeline(t, [1, kk(u, 1.6, 1.9), 0]), k = kk(u, 2.6, 3.3), Q = [], i; for (i = 0; i <= 20; i++) { var p = i / 20 * k; Q.push([lerp(400, 700, p), 300 - Math.sin(p * Math.PI) * 130]); }
  if (k > .03) { var e = Q[20], b = Q[17]; g += thick(poly(Q), ORANGE, 15) + G(e[0], e[1], .62, shape("M-50 -54 L48 0 L-50 54 Z", ORANGE, false, 6), Math.atan2(e[1] - b[1], e[0] - b[0]) * 57.3); }
  return g + op(kk(u, 2.95, 3.2), halo("“made under the law”", 545, 110, 54, INK) + halo("Galatians 4:4", 545, 1000, 42, GREY));
});
// 13: Most Christians believe this rule no longer applies to them.
shot(13, camPush(320, 540, 1.05, 1), function (u, d, t) {
  var s = wall("#e8dccb"), k = pop(u - .95);
  s += person(320, 730, .92, t, "chr", { h: .3, side: .1, mood: u > 1.6 ? "smile" : "calm", look: [0, -4] }) + G(320, 1000, 1, pth("M-70 -76 Q0 26 70 -76", GOLD, 5) + R(-7, -28, 14, 66, GOLD, 3, 2) + R(-23, -10, 46, 14, GOLD, 3, 2) + R(-5, -10, 10, 14, GOLD, 0));
  if (k > 0) s += G(320, 262, k, shape("M-250 -130 H250 Q270 -130 270 -110 V110 Q270 130 250 130 H50 L4 184 L-10 130 H-250 Q-270 130 -270 110 V-110 Q-270 -130 -250 -130 Z", "#fff", false, 4) + G(-150, 0, .3, book(0, 0, 1, t, { L: [["~"], ["~"], ["~"], ["~"], ["~"], ["~"], ["~"]], R: [["RULE", BLUE, 60, 900], ["~"], ["~"], ["~"], ["~"], ["~"], ["~"]] })) + op(kk(u, 1.55, 1.75), T("No longer", 96, -22, 54, INK, 900) + T("applies", 96, 42, 54, INK, 900)) + op(kk(u, 2.0, 2.2), T("Mark 7 · Acts 10", 96, 94, 28, GREY, 800)));
  return s;
});
// 14: But the text is still there.
shot(14, camMove([320, 540, 1], [440, 500, 1.55]), function (u, d, t) {
  return wall("#e3dccb", 850, "#a87850") + '<circle cx="320" cy="500" r="460" fill="url(#glowW)"/>' + book(320, 540, 1, t, { lh: 40, L: [["LEVITICUS", BLUE, 38, 900], ["11:7–8", RED, 44, 900], ["~"], ["~"], ["~"], ["~"], ["~"], ["~"], ["~"]], R: [["“…he is", INK, 31], ["UNCLEAN", RED, 42, 900], ["to you.", INK, 31], ["Of their flesh", INK, 30], ["shall ye", INK, 31], ["NOT EAT…”", RED, 38, 900], ["", INK], ["(KJV)", GREY, 22], ["~"]], mark: [0, 5], mk: kk(u, .2, 1.1) }) + sparkle(470, 480, t, kk(u, .9, 1.2), 7, 190);
});
// 15: So the ban on pork isn't just a Muslim diet rule. It's a command far older than Islam.
shot(15, function (u) { if (u < 2.95) return [320, 530, 1 + u * .015]; var k = kk(u, 3.0, 4.6); return [lerp(1220, 770, k), lerp(540, 430, k), lerp(1, .5, k)]; }, function (u, d, t) {
  if (u < 2.95) { var s = wall("#e9ddc0", 800, "#b7c98c"); s += pig(290, 740, 1.05, t, {}) + ban(312, 690, 205, (u - .2) / .28, .94) + G(178, 262, pop(u - 1.55) * .56, mushaf(0, 0, 1, t, 1, "ٱلۡقُرۡءَانُ")) + G(468, 270, pop(u - 2.05), plate(0, 20, .86, G(0, -14, 1, shape("M-50 0 C-40 -40 40 -40 50 0 Z", "#7f9a4a", true, 3) + circle(-16, -14, 13, "#d9574a", false, 3) + circle(22, -8, 12, "#f2c26a", false, 3)))) + op(kk(u, 1.4, 1.6), halo("JUST a diet rule?", 320, 446, 52, INK)); return s + xBig(320, 262, 1.7, u - 2.5); }
  var g = timeline(t, [kk(u, 4.0, 4.5), kk(u, 3.7, 4.0) * .8, 1]), k = kk(u, 3.2, 4.5), P = [], i;
  for (i = 0; i <= 30; i++) { var p = i / 30 * k; P.push([lerp(1200, 340, p), 210 - Math.sin(p * Math.PI) * 330]); }
  if (k > .02) { var e = P[30], b = P[27]; g += thick(poly(P), ORANGE, 26) + G(e[0], e[1], 1, shape("M-50 -54 L48 0 L-50 54 Z", ORANGE, false, 6), Math.atan2(e[1] - b[1], e[0] - b[0]) * 57.3); }
  return g + op(kk(u, 3.95, 4.3), halo("FAR OLDER", 770, 70, 150, RED));
});
