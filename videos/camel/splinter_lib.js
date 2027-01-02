// ══ رسومات «شظية الخشب»: splin() شظية، woodT() ترابيزة خشب، fingS() صباع من الجنب، fingP() صباع من ناحية البصمة، tweezV() ملقاط ══
var SPL = "#9a5a26", SPLD = "#5e3212", SPLL = "#c98a4c", TB = "#b98552", TBD = "#8a5a30", TBL = "#d0a06c", STEEL = "#c3cdd3", STEELD = "#8b99a3";
// السن عند (0,0) والجسم على +x بطول L وعرض w. cut=[a,b] يرسم جزء بس، والكسر مسنن
function splin(x, y, s, rot, L, w, cut) {
  var h = w / 2, d = "M0 0 L" + f(L * 0.3) + " " + f(-h * 0.62) + " L" + f(L * 0.62) + " " + f(-h * 0.9) + " L" + f(L - 14) + " " + f(-h) + " L" + f(L + 8) + " " + f(-h * 0.72) + " L" + f(L - 10) + " " + f(-h * 0.4) + " L" + f(L + 20) + " " + f(-h * 0.1) + " L" + f(L - 8) + " " + f(h * 0.2) + " L" + f(L + 10) + " " + f(h * 0.6) + " L" + f(L - 12) + " " + f(h) + " L" + f(L * 0.55) + " " + f(h * 0.86) + " L" + f(L * 0.25) + " " + f(h * 0.5) + " Z";
  var g = shape(d, SPL, false, 3.4) + P_("M" + f(L * 0.16) + " " + f(-h * 0.12) + " L" + f(L * 0.92) + " " + f(-h * 0.5), SPLL, 3.4) + P_("M" + f(L * 0.3) + " " + f(h * 0.2) + " L" + f(L * 0.9) + " " + f(h * 0.12) + " M" + f(L * 0.42) + " " + f(h * 0.5) + " L" + f(L * 0.88) + " " + f(h * 0.6), SPLD, 2.6);
  if (w > 150) for (var i = 0; i < 26; i++) { var u0 = 0.25 + 0.7 * hash(i), v0 = (hash(i + 40) - 0.5) * 1.5 * (0.35 + 0.6 * u0), l0 = L * (0.08 + 0.12 * hash(i + 80)); g += P_("M" + f(L * u0) + " " + f(h * v0) + " q" + f(l0 / 2) + " " + f(9 * (hash(i + 9) - 0.5)) + " " + f(Math.min(l0, L * 0.96 - L * u0)) + " 0", i % 3 ? SPLD : SPLL, i % 3 ? 4 : 6, ' opacity=".75"'); }
  if (cut) {
    var J = function (c, up) { var P = [[c - 3, -h - 9], [c + 9, -h * 0.55], [c - 9, -h * 0.2], [c + 13, h * 0.15], [c - 7, h * 0.55], [c + 5, h + 9]]; return (up ? P : P.reverse()).map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L"); };
    var a = cut[0], b = cut[1], lo = a > 0 ? J(a, 0) : "-20 " + f(h + 30) + " L-20 " + f(-h - 30), hi = b < L ? J(b, 1) : f(L + 40) + " " + f(-h - 30) + " L" + f(L + 40) + " " + f(h + 30);
    g = clipD("M" + lo + " L" + hi + " Z", g) + clipD(d, (a > 0 ? P_("M" + lo, INK, 7) : "") + (b < L ? P_("M" + hi, INK, 7) : ""));
  }
  return G(x, y, s, g, rot);
}
// ترابيزة خشب: y مكان الحافة البعيدة
function woodT(y) {
  var g = R(-900, y, 2440, 1400, TB, 0), i, k;
  for (i = 0; i < 26; i++) { var yy = y + 26 + i * i * 1.5 + i * 13, c = i % 3 ? TBD : TBL, a = 5 + i * 0.7; g += '<path d="M-900 ' + f(yy) + [0, 1, 2, 3, 4, 5].map(function (q) { var x0 = -900 + q * 400; return " C" + (x0 + 130) + " " + f(yy - a * (1 + hash(i * 7 + q))) + " " + (x0 + 270) + " " + f(yy + a * (1 + hash(i * 3 + q))) + " " + (x0 + 400) + " " + f(yy); }).join("") + '" fill="none" stroke="' + c + '" stroke-width="' + f(2 + i * 0.09) + '" opacity="' + (i % 3 ? 0.55 : 0.9) + '"/>'; }
  [[560, y + 95, 0.6], [90, y + 380, 1.25], [600, y + 560, 1.1]].forEach(function (q) { for (k = 3; k > 0; k--) g += '<ellipse cx="' + q[0] + '" cy="' + q[1] + '" rx="' + 26 * k * q[2] + '" ry="' + 9 * k * q[2] + '" fill="' + (k === 1 ? TBD : TB) + '" stroke="' + TBD + '" stroke-width="3"/>'; });
  return g + line(-900, y, 1540, y, INK, 4);
}
var FGS = "M-1100 -150 C-760 -140 -480 -128 -330 -124 C-210 -124 -70 -110 -22 -52 C14 -8 8 52 -40 86 C-104 126 -230 104 -330 108 C-560 118 -800 132 -1100 140 Z";
// صباع من الجنب، طرفه عند (0,0) وداخل من الشمال. red احمرار حوالين مكان الدخول (-6,34)
function fingS(x, y, s, rot, o) {
  o = o || {}; var g = shape(FGS, "url(#fgS)", false, 4.4), i, k = o.red || 0;
  var inn = '<path d="M-1100 60 C-600 70 -330 58 -200 66 C-110 70 -60 60 -10 34 L0 180 H-1100 Z" fill="#c9785a" opacity=".3"/>';
  for (i = 0; i < 6; i++) inn += P_("M" + (-250 + i * 12) + " " + (92 - i * 13) + " C" + (-150 + i * 10) + " " + (98 - i * 14) + " " + (-76 + i * 4) + " " + (84 - i * 13) + " " + (-34 + i * 5) + " " + (46 - i * 11), "#c98463", 2.6);
  inn += '<circle cx="-6" cy="34" r="' + f(96 * k + 0.1) + '" fill="url(#gR)" opacity="' + f(k) + '"/>';
  g += clipD(FGS, inn) + P_(FGS, INK, 4.4);
  // الضفر
  var N = "M-262 -121 C-280 -96 -268 -66 -230 -60 C-160 -50 -84 -34 -26 -38 C-6 -42 -12 -62 -34 -78 C-70 -104 -190 -124 -262 -121 Z";
  g += P_("M-276 -122 C-300 -92 -286 -52 -236 -46 C-190 -40 -140 -34 -100 -26", "#b9704f", 4) + shape(N, "#f3b9ab", false, 3.4) + '<path d="M-262 -121 C-280 -96 -268 -66 -230 -60 C-244 -78 -246 -100 -236 -120 Z" fill="#fbe3da"/>' + '<path d="M-26 -38 C-6 -42 -12 -62 -34 -78 L-62 -90 C-46 -74 -44 -54 -58 -39 Z" fill="#fbf5e8" stroke="' + INK + '" stroke-width="2.4"/>' + P_("M-216 -100 C-160 -100 -110 -92 -74 -78", "#fff", 7);
  g += P_("M-420 -124 C-404 -104 -404 -84 -416 -64 M-452 -126 C-436 -104 -436 -80 -450 -58 M-410 108 C-398 94 -398 82 -406 70", "#b9704f", 4);
  return G(x, y, s, g, rot);
}
// صباع قايم والبصمة ناحيتنا. القمة عند (330,498)، bump بيشد الجلد لفوق عند الجرح
function fingP(t, o) {
  o = o || {}; var b = o.bump || 0, i, d = "M70 1700 C96 1240 92 940 112 770 C126 650 176 560 " + f(250) + " " + f(520) + " C268 " + f(511) + " 276 " + f(508 - b) + " 290 " + f(505 - b) + " C304 " + f(504 - b) + " 312 499 334 498 C450 500 534 610 548 770 C562 940 558 1240 584 1700 Z";
  var g = '<path d="M440 480 C540 540 520 760 530 900 L560 1700 H760 V480 Z" fill="#c9785a" opacity=".3" filter="url(#soft)"/>';
  for (i = 1; i < 15; i++) { var w = 14 + i * 19, h = 16 + i * 23, cy = 730 + i * 3; g += '<path d="M' + f(330 - w) + ' ' + f(cy + h * 0.75) + ' C' + f(330 - w * 1.2) + ' ' + f(cy - h * 0.5) + ' ' + f(330 - w * 0.6) + ' ' + f(cy - h) + ' 330 ' + f(cy - h) + ' C' + f(330 + w * 0.6) + ' ' + f(cy - h) + ' ' + f(330 + w * 1.2) + ' ' + f(cy - h * 0.5) + ' ' + f(330 + w) + ' ' + f(cy + h * 0.75) + '" fill="none" stroke="#cf8b69" stroke-width="3.2" stroke-linecap="round" opacity=".75"/>'; }
  for (i = 0; i < 5; i++) g += P_("M60 " + (1010 + i * 26) + " C200 " + (1040 + i * 26) + " 440 " + (1040 + i * 26) + " 600 " + (1010 + i * 26), "#cf8b69", 3);
  g += P_("M150 760 C158 680 186 620 230 580", "#fbdcc4", 16) + '<circle cx="290" cy="520" r="' + f(150 * (o.red || 0) + 0.1) + '" fill="url(#gR)" opacity="' + f(clamp(o.red || 0)) + '"/>' + (o.inn || "");
  return shape(d, "url(#slG)", false, 4.6) + clipD(d, g) + P_(d, INK, 4.6);
}
// ملقاط: الطرفين عند (±gap,0) والجسم لفوق
function tweezV(x, y, s, rot, gap) {
  var g = ""; [-1, 1].forEach(function (z) { var q = z * gap, m = z * (54 + gap * 1.2), a = "M" + f(q) + " 0 L" + f(q + z * 7) + " -58 C" + f(q + z * 14) + " -130 " + f(m) + " -190 " + f(m + z * 14) + " -300 C" + f(m + z * 24) + " -480 " + f(z * 50) + " -760 " + f(z * 14) + " -1000";
    g += '<g fill="none" stroke-linejoin="round" stroke-linecap="butt"><path d="' + a + '" stroke="' + INK + '" stroke-width="33"/><path d="' + a + '" stroke="' + STEEL + '" stroke-width="25"/></g><g transform="translate(' + z * 6 + ' 0)">' + P_(a, STEELD, 6) + '</g><g transform="translate(' + -z * 6 + ' 0)">' + P_(a, "#f5f9fa", 5) + '</g>' + P_("M" + f(q - 16) + " 1 H" + f(q + 16), INK, 4) + [0, 1, 2].map(function (i) { return P_("M" + f(q - z * 11) + " " + (-10 - i * 10) + " h" + z * 12, INK, 2.4); }).join(""); });
  return G(x, y, s, g, rot);
}
function defsS() { return '<defs><linearGradient id="fgS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f8d3b6"/><stop offset=".5" stop-color="#f0b793"/><stop offset="1" stop-color="#d68e6a"/></linearGradient></defs>'; }
// الراجل في الفيديو ده: شعر أسود كيرلي وسويتر أخضر
CURLH = "#2b2422"; CURLL = "#5f5049"; KNIT = "#4c8a78"; KNITD = "#35685a";
// ══ قطاع الجلد المشترك ══ السطح عند y=SS. الشظية العميقة DEEP والسطحية SHAL
var SS = 330, DEEP = { x: 372, y: 770, a: -106, L: 400, w: 74 }, SHAL = { x: 470, y: 392, a: -169, L: 250, w: 34 };
function bulge(b, x, y) { return b ? b * Math.exp(-Math.pow((x - 330) / 190, 2)) * clamp(1 - (y - SS) / 640) : 0; }
// خلية مناعة بوش. mood: calm / alert / bite / tired
function wbcF(x, y, s, t, i, mood, dx) {
  var P = [], k, b = mood === "tired" ? 3 : 5; for (k = 0; k < 9; k++) { var a = k / 9 * 6.283, r = 44 + b * Math.sin(t * 4 + k * 2.1 + i); P.push([Math.cos(a) * r, Math.sin(a) * r * (mood === "tired" ? 0.86 : 1)]); }
  var g = '<path d="' + closed(P) + '" fill="#f1f7fd" stroke="' + INK + '" stroke-width="3.6"/>' + E(-14, 20, 13, 9, "#c3d3ee", 0) + E(12, 23, 12, 8, "#c3d3ee", 0), l = (dx == null ? 3 : dx);
  if (mood === "tired") g += P_("M-24 -8 q9 7 18 0 M6 -8 q9 7 18 0", INK, 4) + P_("M-9 14 q9 -8 18 0", INK, 3.6) + G(34, -28 + 6 * Math.sin(t * 3 + i), 0.5, dropS(0, 0, 1, "#7fc3e6"));
  else { g += circle(-15, -10, 11, "#fff", false, 2.6) + circle(15, -10, 11, "#fff", false, 2.6) + circle(-15 + l, -9, 5.4, "#28406e", false, 0) + circle(15 + l, -9, 5.4, "#28406e", false, 0);
    if (mood === "alert") g += P_("M-28 -28 L-8 -20 M28 -28 L8 -20", INK, 5) + E(0, 14, 8, 9, "#7a2424", 2.6);
    else if (mood === "bite") { var o = 4 + 13 * Math.abs(Math.sin(t * 8 + i)); g += P_("M-28 -28 L-8 -20 M28 -28 L8 -20", INK, 5) + shape("M-20 8 Q0 2 20 8 Q18 " + f(10 + o) + " 0 " + f(12 + o) + " Q-18 " + f(10 + o) + " -20 8 Z", "#7a2424", false, 2.8) + P_("M-14 9 l5 7 l5 -8 l5 8 l5 -8 l5 7", "#fff", 3.4); }
    else g += P_("M-9 12 q9 8 18 0", INK, 3.4); }
  return G(x, y, s, g);
}
function bac(x, y, s, r, t) { return G(x, y, s, P_("M-30 0 q-10 " + f(-10 * Math.sin(t * 9 + x)) + " -20 0 t-18 0", INK, 3.4) + R(-30, -17, 60, 34, "#7bab3f", 3.4, 17) + E(-6, -8, 16, 4, "#c4e08a", 0) + circle(6, -2, 6, "#fff", false, 1.8) + circle(20, -2, 6, "#fff", false, 1.8) + circle(8, -1, 2.8, INK, false, 0) + circle(22, -1, 2.8, INK, false, 0) + P_("M0 -11 L10 -7 M26 -11 L18 -7", INK, 2.8) + P_("M9 9 q5 -4 10 0", INK, 2.4), r); }
// o: bulge, red, wide (توسيع الأوعية), nerve, deep (0..1 نزول الشظية), shal ({k: زق لبره}), noDead, flake, eyes, back, over, pus, hot (توهج الخشب)
function secP(t, o) {
  o = o || {}; var b = o.bulge || 0, D = function (x, y) { return y - bulge(b, x, y); }, s = defsN() + defsS() + bgCol("#d3e6ee") + '<rect x="-900" y="-900" width="2440" height="2900" fill="url(#hatch)" opacity=".2"/>' + (o.back || ""), i, j, x, g = "", w = 1 + 0.75 * (o.wide || 0);
  var stick = "", shal_ = "", top = [], ed = [], fat = []; for (x = -200; x <= 840; x += 20) { top.push(f(x) + " " + f(D(x, SS + 4 * Math.sin(x / 31)))); ed.push(f(x) + " " + f(D(x, SS + 290 + 17 * Math.sin(x / 34)))); fat.push(f(x) + " " + f(SS + 640 + 14 * Math.sin(x / 60))); }
  // الأدمة والدهون
  g += '<path d="M' + top.join(" L") + ' V1900 H-200 Z" fill="#ef9f8a"/>' + '<path d="M' + ed.join(" L") + ' V1900 H-200 Z" fill="#e58d79"/>';
  for (i = 0; i < 46; i++) { x = -160 + (i * 197) % 980; var y = SS + 330 + (i * 71) % 290; g += P_("M" + x + " " + f(D(x, y)) + " q22 " + (i % 2 ? -11 : 10) + " 48 2", i % 3 ? "#cf6f5e" : "#f4b3a2", 3.4); }
  g += '<path d="M' + fat.join(" L") + ' V1900 H-200 Z" fill="#edc873" stroke="' + INK + '" stroke-width="3"/>';
  for (j = 0; j < 4; j++) for (i = 0; i < 14; i++) { var fx = -160 + i * 74 + (j % 2) * 37, fy = SS + 688 + j * 58; g += circle(fx, fy, 37, j % 2 ? "#f3d68a" : "#f8dfa0", false, 2.6) + E(fx - 11, fy - 14, 10, 6, "#fff4cf", 0); }
  // شعيرات طالعة لفوق، وبعدين الشريان والوريد
  [[60, 0], [150, 1], [250, 0], [470, 1], [560, 0], [650, 1], [-40, 1]].forEach(function (c, q) { var cx = c[0], y0 = SS + 590, y1 = SS + 336 + (q % 2) * 24, d = "M" + (cx - 13) + " " + f(D(cx, y0)) + " C" + (cx - 30) + " " + f(D(cx, y0 - 100)) + " " + (cx - 20) + " " + f(D(cx, y1 + 40)) + " " + (cx - 8) + " " + f(D(cx, y1)), e = "M" + (cx - 8) + " " + f(D(cx, y1)) + " C" + (cx + 4) + " " + f(D(cx, y1 - 24)) + " " + (cx + 24) + " " + f(D(cx, y1 + 10)) + " " + (cx + 20) + " " + f(D(cx, y1 + 60)) + " S" + (cx + 6) + " " + f(D(cx, y0 - 60)) + " " + (cx + 22) + " " + f(D(cx, y0 + 30)); g += P_(d + e.replace(/^M[^C]*/, " "), INK, 14 * w) + P_(e, "#4b76b0", 9 * w) + P_(d, "#cf3b30", 9 * w); });
  [[SS + 548, "#cf3b30", "#f49487", 1, 30], [SS + 600, "#44699f", "#93b6de", -1, 27]].forEach(function (v) { var W = v[4] * (1 + 0.55 * (o.wide || 0)) * (1 + 0.04 * Math.sin(t * 7)), y = v[0], d = "M-220 " + y + " C-60 " + (y - 30) + " 60 " + (y + 26) + " 220 " + y + " S480 " + (y - 26) + " 640 " + y + " S800 " + (y + 20) + " 880 " + y; g += P_(d, INK, W + 8) + P_(d, v[1], W) + P_(d, v[2], W * 0.18); for (var k = 0; k < 10; k++) { var xx = wrap(k * 104 + t * 95 * v[3], -200, 840); g += E(xx, y + 7 * Math.sin((xx + 40) / 70), 11, 6.4, v[2], 0); } });
  // العصب
  var nv = "M-220 " + (SS + 486) + " C-40 " + (SS + 470) + " 90 " + (SS + 500) + " 210 " + (SS + 484) + " S640 " + (SS + 470) + " 880 " + (SS + 488); g += P_(nv, INK, 17) + P_(nv, NRV, 11) + P_(nv, "#fdeaa8", 3);
  [[108, 316], [208, 306], [520, 312], [606, 322]].forEach(function (n, q) { var d = "M" + (n[0] - 34) + " " + (SS + 484) + " C" + n[0] + " " + f(D(n[0], SS + 450)) + " " + (n[0] - 14) + " " + f(D(n[0], SS + 390)) + " " + n[0] + " " + f(D(n[0], SS + n[1])); g += P_(d, INK, 11) + P_(d, NRV, 6.4) + circle(n[0], D(n[0], SS + n[1]), 8, NRV, false, 2.8); if (o.nerve) g += glowC(n[0], D(n[0], SS + n[1]), 62 + 16 * Math.sin(t * 14 + q), "gY", o.nerve); });
  if (o.nerve) for (i = 0; i < 9; i++) g += glowC(wrap(320 - i * 90 - t * 420, -200, 720), SS + 482, 34, "gY", o.nerve);
  // خلايا البشرة الحية
  var RC_ = ["#f7cfb4", "#f3bca2", "#efa893", "#e99585", "#e08074", "#d56c65"];
  g += '<path d="M' + ed.join(" L") + '" fill="none" stroke="' + INK + '" stroke-width="4"/>';
  for (j = 0; j < 6; j++) { var cw = 66 - j * 3, ch = 27 + j * 2.6, cy = SS + 82 + j * 34 + j * j * 0.8; for (i = -3; i < 13; i++) { x = i * cw + (j % 2) * cw / 2 + 8 * hash(i + j * 20); var yy = D(x, cy + (j > 3 ? 10 * Math.sin(x / 34) * (j - 3) / 2 : 0)) + 1.6 * Math.sin(t * 2 + i + j); if (o.rise) yy -= 9 * o.rise * Math.sin(t * 5 - j * 0.9); g += R(x - cw / 2 + 1.5, yy - ch / 2, cw - 3, ch, RC_[j], 2.6, 12) + (o.eyes && j > 0 && Math.abs(x - 312) > 40 && Math.abs(x - 312) < 40 + 200 * o.eyes ? [-9, 9].map(function (q) { return circle(x + q, yy - 1, 7.4, "#fff", false, 1.8) + circle(x + q + (x > 312 ? -3 : 3), yy - 1, 3.4, INK, false, 0); }).join("") : j > 0 ? E(x, yy, 8, 5.4, "#a9453f", 0) : ""); } }
  // الطبقة الميتة: رقايق
  for (j = 3; j >= 0; j--) for (i = -2; i < 9; i++) { x = i * 92 + (j % 2) * 46; yy = D(x, SS + 8 + j * 14); var lift = o.flake && j === 0 ? clamp(o.flake * 1.5 - hash(i + 9) * 0.6) : 0; if (lift < 1) g += G(x + 60 * lift, yy - 110 * lift * lift, 1, op(1 - lift * lift, shape("M-50 2 C-30 -9 26 -10 50 -1 C34 9 -26 11 -50 2 Z", ["#f3e0bd", "#ecd3aa", "#f0dab4", "#e8caa0"][j], false, 2.6)), 30 * lift); }
  if (o.red) g += glowC(330, D(330, SS + 190), 330 + 14 * Math.sin(t * 6), "gR", 0.85 * o.red) + glowC(330, D(330, SS + 300), 260, "gR", 0.5 * o.red);
  g += o.mid || "";
  if (o.deep != null) { var q = DEEP, a = q.a * Math.PI / 180, up = (1 - o.deep) * 330, dx = q.x + Math.cos(a) * up, dy = q.y + Math.sin(a) * up - bulge(b, 340, SS + 260); if (o.hot) g += glowC(dx + Math.cos(a) * 200, dy + Math.sin(a) * 200, 250 + 20 * Math.sin(t * 8), "gY", o.hot); g += splin(dx, dy, 1, q.a, q.L + 10, q.w + 14).replace(/fill="#[0-9a-f]{6}"/g, 'fill="#8e332a"').replace(/stroke="#(?!2a|2b)[0-9a-f]{6}"/g, 'stroke="#8e332a"') + (stick = splin(dx, dy, 1, q.a, q.L, q.w)); }
  if (o.shal) { var z = o.shal.k || 0; g += shal_ = splin(SHAL.x - 118 * z, SHAL.y - 96 * z, 1, SHAL.a - 8 * z, SHAL.L, SHAL.w); }
  s += clipD("M" + top.join(" L") + " V1900 H-200 Z", g) + (o.deep != null && o.deep < 0.95 ? stick : "") + P_("M" + top.join(" L"), INK, 4.4) + (o.shal ? shal_ : "");
  return s + (o.over || "");
}
function bigUp(x, y0, y1, w, col) { return shape("M" + x + " " + y1 + " L" + (x + w) + " " + (y1 + w * 1.1) + " H" + (x + w * 0.45) + " V" + y0 + " H" + (x - w * 0.45) + " V" + (y1 + w * 1.1) + " H" + (x - w) + " Z", col, false, 4); }
function plank(x, y, rot) { var g = R(-420, -62, 840, 124, TB, 4.4, 8), i; for (i = 0; i < 4; i++) g += P_("M-410 " + (-38 + i * 26) + " C-200 " + (-52 + i * 28) + " 40 " + (-22 + i * 24) + " 410 " + (-40 + i * 27), i % 2 ? TBL : TBD, 3.6); g += E(120, 8, 44, 17, TB, 3) + E(120, 8, 22, 8, TBD, 0); for (i = 0; i < 7; i++) g += P_("M" + (-380 + i * 118) + " -62 l26 -20", SPLD, 6); return G(x, y, 1, g, rot); }
function grip(x, y, s, t) { var g = "", i; for (i = 0; i < 4; i++) g += shape("M" + (-84 + i * 42) + " -58 C" + (-84 + i * 42) + " -84 " + (-46 + i * 42) + " -84 " + (-46 + i * 42) + " -58 V34 C" + (-46 + i * 42) + " 58 " + (-84 + i * 42) + " 58 " + (-84 + i * 42) + " 34 Z", SK1, false, 3.4) + P_("M" + (-76 + i * 42) + " -14 h22", SK3, 3); return G(x, y, s, g); }
// إيد ماسكة ملقاط أفقي: طرف الملقاط عند (x,y) والجسم ناحية اليمين
function tweezH(x, y, rot, gap, far) { return G(x, y, 1, fing((far || 210) + 10, 70, 0.9, 24, 0, 1) + tweezV(0, 0, 1, 90, gap) + fing(far || 210, -62, 0.95, -20), rot); }
function needleS(x, y, rot) { return G(x, y, 1, shape("M0 0 L120 -8 L430 -10 C450 -10 450 10 430 10 L120 8 Z", STEEL, false, 3.4) + P_("M30 -1 L400 -4", "#fff", 3) + E(412, 0, 13, 4, INK, 0), rot); }
function xrayF(t, k) {   // أشعة إيد: عضم بس
  var g = R(76, 150, 488, 760, "#8d99a1", 4, 14) + R(98, 172, 444, 716, "#12222e", 3, 8), F = [[196, 520, 150, 330], [262, 480, 246, 250], [336, 476, 344, 226], [408, 500, 436, 272]], i;
  g += '<g opacity=".28" stroke="#9fc4da" stroke-linecap="round" fill="none">' + F.map(function (q) { return '<path d="M' + q[0] + ' ' + q[1] + ' L' + q[2] + ' ' + q[3] + '" stroke-width="62"/>'; }).join("") + '<path d="M420 700 L506 520" stroke-width="66"/><path d="M300 610 V830" stroke-width="200"/></g>';
  var bone = function (x1, y1, x2, y2, w) { return P_("M" + f(x1) + " " + f(y1) + " L" + f(x2) + " " + f(y2), "#dfeef5", w) + circle(x1, y1, w * 0.72, "#dfeef5", false, 0) + circle(x2, y2, w * 0.66, "#dfeef5", false, 0); };
  F.forEach(function (q) { [[0.06, 0.4], [0.5, 0.72], [0.82, 0.97]].forEach(function (p, j) { g += bone(lerp(q[0], q[2], p[0]), lerp(q[1], q[3], p[0]), lerp(q[0], q[2], p[1]), lerp(q[1], q[3], p[1]), 17 - j * 3); }); g += bone(lerp(q[0], 300, 0.12), q[1] + 26, lerp(q[0], 300, 0.55), 690, 17); });
  g += bone(400, 700, 446, 626, 17) + bone(458, 602, 484, 556, 15) + [[250, 722], [292, 730], [334, 724], [270, 754], [316, 758]].map(function (c) { return circle(c[0], c[1], 19, "#dfeef5", false, 2); }).join("") + bone(262, 800, 258, 880, 26) + bone(328, 800, 334, 880, 30);
  g += '<rect x="98" y="' + f(172 + 700 * wrap(t * 0.4, 0, 1)) + '" width="444" height="12" fill="#8fd4f2" opacity=".35"/>';
  return g;
}
