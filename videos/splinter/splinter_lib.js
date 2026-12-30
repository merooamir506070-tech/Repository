// ══ رسومات «شظية الخشب»: splin() شظية، woodT() ترابيزة خشب، fingS() صباع من الجنب، fingP() صباع من ناحية البصمة، tweezV() ملقاط ══
var SPL = "#9a5a26", SPLD = "#5e3212", SPLL = "#c98a4c", TB = "#b98552", TBD = "#8a5a30", TBL = "#d0a06c", STEEL = "#c3cdd3", STEELD = "#8b99a3";
// السن عند (0,0) والجسم على +x بطول L وعرض w. cut=[a,b] يرسم جزء بس، والكسر مسنن
function splin(x, y, s, rot, L, w, cut) {
  var h = w / 2, d = "M0 0 L" + f(L * 0.3) + " " + f(-h * 0.62) + " L" + f(L * 0.62) + " " + f(-h * 0.9) + " L" + f(L - 14) + " " + f(-h) + " L" + f(L + 8) + " " + f(-h * 0.72) + " L" + f(L - 10) + " " + f(-h * 0.4) + " L" + f(L + 20) + " " + f(-h * 0.1) + " L" + f(L - 8) + " " + f(h * 0.2) + " L" + f(L + 10) + " " + f(h * 0.6) + " L" + f(L - 12) + " " + f(h) + " L" + f(L * 0.55) + " " + f(h * 0.86) + " L" + f(L * 0.25) + " " + f(h * 0.5) + " Z";
  var g = shape(d, SPL, false, 3.4) + P_("M" + f(L * 0.16) + " " + f(-h * 0.12) + " L" + f(L * 0.92) + " " + f(-h * 0.5), SPLL, 3.4) + P_("M" + f(L * 0.3) + " " + f(h * 0.2) + " L" + f(L * 0.9) + " " + f(h * 0.12) + " M" + f(L * 0.42) + " " + f(h * 0.5) + " L" + f(L * 0.88) + " " + f(h * 0.6), SPLD, 2.6);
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
