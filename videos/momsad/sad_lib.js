// ══ رسومات فيديو حزن الأم والجنين: قطاع الأم الحامل، المشيمة والحارس، الجنين، السونار، الكنبة ══
var FETS = "#f0bfa0", FETSD = "#dba07e", WOMB = "#cfe6ee", WOMBW = "#c9727a", PLACC = "#a8434f", CORT = "#ee8a2c", DEAD = "#a9a59b", GUARD = "#7f9a4e", GUARDD = "#5f7838";
function cort(x, y, r, col) { return circle(x, y, r, col || CORT, false, 2.2) + dotC(x - r * 0.3, y - r * 0.3, r * 0.28, "#fff6e0"); }
function tear(x, y, s) { return G(x, y, s, shape("M0 -12 C5 -3 8 1 8 5 A8 8 0 0 1 -8 5 C-8 1 -5 -3 0 -12 Z", "#8fc4e4", false, 1.8)); }
// ── الجنين: الراس عند (0,0) ووشه يمين، ملفوف. o: arm (0..1 مدى حركة الدراع)، sp سرعتها، mood sad|smile|calm، us (رمادي سونار)
function fetN(t, o) {
  o = o || {}; var g = "", b = Math.sin(t * 1.6) * 2, a = o.arm == null ? 0.25 : o.arm, sp = o.sp || 4, w1 = Math.sin(t * sp) * a, w2 = Math.sin(t * sp * 0.9 + 1.4) * a;
  var limbF = function (P, w, c) { return P_(poly(P), INK, w + 5) + P_(poly(P), c, w); };
  var arm = function (sx, sy, w, c) { var a1 = lerp(60, 0, clamp(a)) + w * 42, a2 = a1 - lerp(95, 14, clamp(a)) + w * 12, e = [sx + Math.cos(a1 / 57.3) * 48, sy + Math.sin(a1 / 57.3) * 48], h = [e[0] + Math.cos(a2 / 57.3) * 42, e[1] + Math.sin(a2 / 57.3) * 42]; return limbF([[sx, sy], e, h], 21, c) + circle(h[0], h[1], 13, c, false, 2.4); };
  g += limbF([[0, 200], [84, 142], [66, 222]], 32, FETSD) + E(76, 232, 22, 12, FETSD, 2.4);
  g += arm(16, 84, w2, FETSD);
  g += shape("M-40 40 C-104 78 -110 206 -34 234 C24 250 66 214 54 158 C48 126 44 90 34 54 Z", FETS, true, 2.8) + P_("M-60 84 C-88 130 -84 184 -46 216", FETSD, 3, ' stroke-dasharray="6 7"');
  g += limbF([[-8, 206], [92, 160], [62, 238]], 34, FETS) + E(74, 250, 24, 13, FETS, 2.4);
  g += G(0, b * 0.5, 1, circle(0, 0, 66, FETS, false, 2.8) + shape("M62 10 q14 8 1 16", FETS, false, 2.2) + E(-12, 8, 10, 14, FETSD, 2) + P_("M-6 -62 q12 -14 22 -2 M4 -64 q14 -6 20 6", "#7a5236", 3.4)
    + P_("M30 2 q9 8 19 0", INK, 3) + '<ellipse cx="34" cy="24" rx="11" ry="7" fill="#ec8f7c" opacity=".55"/>' + (o.mood === "smile" ? P_("M38 34 q9 9 18 -2", "#a8434f", 3.2) : o.mood === "sad" ? P_("M40 40 q8 -7 15 -1", "#a8434f", 3) : P_("M42 37 q7 3 13 -1", "#a8434f", 3)));
  g += arm(6, 96, w1, FETS);
  if (o.us) [[FETS, "#c3c7c6"], [FETSD, "#8f9695"], ["#ec8f7c", "#b0b5b4"], ["#7a5236", "#8f9695"], ["#a8434f", "#4a5050"]].forEach(function (q) { g = g.split(q[0]).join(q[1]); });
  return g;
}
var NAVEL = [44, 150];
// ── الجنين جوه الكيس (لقطة كبيرة) ──
function wombBig(t, o) {
  var s = R(-600, -600, 1840, 2300, "#e9a9a0", 0) + '<rect x="-600" y="-600" width="1840" height="2300" fill="url(#hatch)" opacity=".5"/>', w = Math.sin(t * 1.2) * 6;
  s += E(320, 560, 296 + w, 392 - w, WOMBW, 3.4) + E(320, 560, 268 + w, 362 - w, WOMB, 3);
  for (var i = 0; i < 12; i++) { var p = wrap(t * 0.08 + hash(i), 0, 1); s += op(Math.sin(p * Math.PI) * 0.8, circle(130 + hash(i + 9) * 380, 850 - p * 560, 5 + 7 * hash(i + 4), "#eef8fb", false, 1.6)); }
  var X = 290, Y = 430 + Math.sin(t * 1.1) * 8, S = 1.3; s += tube([[X + NAVEL[0] * S, Y + NAVEL[1] * S], [450, 640], [500, 720], [430, 800], [470, 890], [520, 930]], 20, "#c9a7c4");
  return s + G(X, Y, S, fetN(t, o), 4 * Math.sin(t * 0.9));
}
// ── قطاع جانبي للأم الحامل (وشها يمين) ── o: sig 0..1 إشارة المخ للغدة، gl توهج الغدة، cor (نقط الكورتيزول في الدم 0..1)، reach (لحد فين 0..1)، beat سرعة القلب، gb توهج المخ، gp توهج المشيمة، food، calm
var SG = { brain: [262, 128], adr: [232, 506], heart: [292, 398], plac: [300, 604] };
var SIGP = [[250, 176], [232, 260], [204, 350], [200, 430], [230, 500]];
var ART = [[292, 398], [252, 420], [238, 470], [242, 560], [262, 610], [296, 606]];
function momS(t, o) {
  o = o || {}; var s = "", br = Math.sin(t * (o.breath || 1.8)) * 3, i;
  var BODY = "M296 282 C302 312 352 336 378 396 C394 440 376 462 368 484 C480 500 556 586 546 690 C536 790 456 836 410 856 L404 990 L172 990 C164 900 124 836 142 748 C172 640 184 606 166 530 C140 440 148 356 184 318 C208 298 238 296 238 270 Z";
  // شعر ورا
  s += shape("M258 74 C186 62 156 120 160 190 C164 260 140 330 156 408 C176 416 200 410 214 398 C222 330 226 280 246 220 Z", HAIRS, false, 3) + P_("M182 150 C176 230 164 310 172 390 M200 150 C196 240 186 310 192 392", HAIRS2, 2.4);
  s += '<path d="' + BODY + '" fill="#f3cdb4" stroke="' + INK + '" stroke-width="3.4" stroke-linejoin="round"/><path d="' + BODY + '" fill="url(#hatch)" opacity=".5"/>' + line(160, 990, 420, 990, "#f3cdb4", 6) + line(160, 990, 420, 990, INK, 2.4, ' stroke-dasharray="11 9"');
  // العمود الفقري
  var SP = [[206, 306], [186, 400], [196, 520], [196, 640], [178, 740], [184, 850]]; for (i = 0; i < 12; i++) { var q = along(SP, i / 11.5); s += G(q[0], q[1], 1, R(-14, -16, 28, 28, BONE, 2, 6) + R(-30, -7, 17, 12, BONE, 1.6, 4)); }
  // رئة وحجاب حاجز ومعدة خفيفة
  s += shape("M250 " + f(330 - br) + " C300 318 346 352 350 " + f(428 + br) + " C318 446 270 446 238 " + f(436 + br) + " C228 400 232 350 250 " + f(330 - br) + " Z", "#efb9ac", true, 2.4) + P_("M222 " + f(450 + br) + " Q300 " + f(434 + br) + " 368 " + f(462 + br), "#b8605a", 5);
  // الكلى والغدتين
  s += shape("M258 520 C280 516 286 560 266 584 C250 580 252 560 256 550 C250 540 250 524 258 520 Z", "#8d3f38", false, 2.2) + shape("M224 522 C250 516 262 558 242 592 C216 596 216 566 224 556 C216 546 212 528 224 522 Z", "#b8564a", true, 2.6);
  if (o.gl) s += '<circle cx="240" cy="506" r="' + f(56 + 6 * Math.sin(t * 8)) + '" fill="url(#glowO)" opacity="' + f(o.gl) + '"/>';
  s += shape("M250 520 C254 500 268 498 276 516 Z", "#d9a43a", false, 2) + shape("M214 526 C218 498 242 494 250 520 C238 514 226 516 214 526 Z", "#e8b93c", false, 2.6);
  // الرحم والجنين
  s += G(398, 672, 1, E(0, 0, 138, 160, WOMBW, 3) + E(0, 0, 122, 144, WOMB, 2.6), -12);
  if (o.gp) s += '<circle cx="306" cy="606" r="' + f(80 + 6 * Math.sin(t * 6)) + '" fill="url(#glowO)" opacity="' + f(o.gp) + '"/>';
  s += shape("M284 690 C264 640 282 568 336 538 C344 552 334 566 326 582 C312 610 306 650 304 684 C300 696 290 698 284 690 Z", PLACC, true, 2.8);
  s += tube([[314, 612], [350, 590], [372, 620], [388, 660]], 11, "#c9a7c4");
  s += G(414, 756, 0.76, fetN(t, { arm: o.arm == null ? 0.2 : o.arm, mood: o.fmood }), 194);
  if (o.food) for (i = 0; i < 6; i++) { var fp = along([[304, 612], [350, 590], [372, 620], [388, 660]], wrap(t * 0.5 + i / 6, 0, 1)); s += op(o.food, circle(fp[0], fp[1], 6, "#a9c25a", false, 1.8)); }
  // القلب والعروق
  s += P_(smooth(ART), "#7a2a26", 14) + P_(smooth(ART), "#cf4a40", 10) + P_("M294 380 C284 340 270 310 266 250", "#7a2a26", 10) + P_("M294 380 C284 340 270 310 266 250", "#cf4a40", 6.5);
  var hb = 1 + 0.14 * Math.pow(Math.abs(Math.sin(t * (o.beat || 2.6))), 4); s += heart(298, 392, 1.35 * hb, "#d8362e");
  for (i = 0; i < 7; i++) { var bp = along(ART, wrap(t * 0.3 + i / 7, 0, 1)); s += dotC(bp[0], bp[1], 3.4, "#ffb39e"); }
  if (o.cor) for (i = 0; i < 9; i++) { var p = wrap(t * 0.24 + i / 9, 0, 1), A2 = [[238, 508], [240, 560], [262, 610], [296, 606]], z = along(o.cor2 ? ART : A2, p * (o.reach == null ? 1 : o.reach)); s += op(o.cor, cort(z[0] + Math.sin(i * 3) * 4, z[1], 7.5)); }
  // الراس
  s += '<g transform="translate(258 168) scale(.38)">';
  s += '<path d="M-40 330 L-36 205 C-150 190 -228 110 -230 -10 C-232 -150 -128 -238 6 -238 C132 -238 216 -164 222 -60 C224 -36 222 -22 226 -6 C234 14 244 34 258 58 C250 68 240 70 232 72 C236 86 234 100 228 108 C232 124 226 140 214 150 C210 174 194 196 164 202 C134 206 110 204 92 200 L98 330" fill="#f3cdb4" stroke="' + INK + '" stroke-width="8.5" stroke-linejoin="round"/>';
  s += shape("M-238 60 C-260 -120 -170 -244 -10 -246 C120 -250 200 -190 220 -110 C160 -168 90 -196 20 -192 C-90 -186 -160 -120 -170 60 C-180 120 -230 110 -238 60 Z", HAIRS, false, 7);
  if (o.gb) s += '<circle cx="20" cy="-50" r="' + f(230 + 14 * Math.sin(t * 7)) + '" fill="url(#glowO)" opacity="' + f(o.gb) + '"/>';
  s += shape("M-128 80 C-186 40 -176 -110 -104 -152 C-32 -196 90 -186 142 -120 C172 -84 172 -34 160 -8 C146 14 120 20 100 26 C60 60 0 62 -30 70 C-70 88 -106 96 -128 80 Z", BRAIN, false, 7) + P_("M-130 -50 C-100 -70 -110 -100 -80 -112 M-90 0 C-60 -30 -80 -60 -40 -76 M-40 -130 C-10 -146 20 -130 40 -150 M20 -60 C40 -90 80 -70 100 -100 M-20 30 C0 0 40 20 60 -10 M100 -40 C120 -20 140 -40 150 -60", BRAIND, 9);
  s += P_(o.calm ? "M168 8 q18 16 38 0" : "M168 4 q18 16 38 2", INK, 8) + P_(o.calm ? "M160 -30 q22 -14 46 -4" : "M158 -22 q20 -22 46 -26", HAIRS, 9) + P_(o.calm ? "M190 150 q16 2 26 -14" : "M196 162 q8 -16 24 -14", "#a8434f", 9) + '</g>';
  if (!o.calm) { var tp = wrap(t * 0.7, 0, 1); s += op(1 - tp * tp, tear(332, 186 + tp * 34, 1.1)); }
  // الإشارة
  if (o.sig > 0) { var n = 30, P = []; for (i = 0; i <= n * clamp(o.sig); i++) P.push(along(SIGP, i / n)); if (P.length > 1) s += P_(smooth(P), "#fff2b8", 15, ' opacity=".9"') + P_(smooth(P), "#e2a020", 7, ' stroke-dasharray="14 9" stroke-dashoffset="' + f(-t * 60) + '"'); var e = along(SIGP, clamp(o.sig) * 0.999); s += star(e[0], e[1], 15 + 3 * Math.sin(t * 12), "#ffd84a", t * 60); }
  return s;
}
// ── المشيمة لقطة كبيرة: فوق دم الأم، النص الجدار والباب، تحت ناحية الجنين ──
function placBig(t, o) {
  o = o || {}; var s = R(-600, -600, 1840, 1130, "#d9756a", 0) + '<rect x="-600" y="-600" width="1840" height="1130" fill="url(#hatch)" opacity=".5"/>' + R(-600, 520, 1840, 1300, "#d6e8ee", 0), i, op1 = o.open || 0;
  for (i = 0; i < 9; i++) s += G(wrap(hash(i) * 760 + t * 34, -40, 700), 130 + hash(i + 5) * 260, 1, E(0, 0, 32, 23, "#c03f38", 2.4) + E(0, 0, 15, 9, "#9c2f2a", 0.1), 24 * Math.sin(t + i));
  // الجدار بتاع المشيمة
  var W1 = "M-60 470", W2 = ""; for (i = 0; i < 6; i++) W1 += " q" + 27 + " -46 " + 54 + " 0"; W1 += " L264 640"; W1 += " Q100 662 -60 640 Z"; for (i = 0, W2 = "M376 470"; i < 6; i++) W2 += " q27 -46 54 0"; W2 += " L700 640 Q540 662 376 640 Z";
  s += shape(W1, PLACC, true, 3.4) + shape(W2, PLACC, true, 3.4); for (i = 0; i < 4; i++) s += circle(20 + i * 62, 560 + (i % 2) * 24, 15, "#c9727a", false, 2) + circle(420 + i * 60, 582 - (i % 2) * 24, 15, "#c9727a", false, 2);
  // الباب
  s += R(248, 440, 24, 212, WOOD3, 3, 4) + R(368, 440, 24, 212, WOOD3, 3, 4) + R(238, 422, 164, 26, WOOD3, 3, 6);
  s += R(272, 448, 48 * (1 - op1), 192, DOORC, 2.6, 2) + R(320 + 48 * op1, 448, 48 * (1 - op1), 192, DOORC, 2.6, 2);
  return s;
}
// الحارس (الإنزيم)
function guard(x, y, s, t, o) {
  o = o || {}; var h = o.h || [[-78, -20], [78, -20]], b = Math.sin(t * 3) * 3, g = E(-22, 72, 20, 10, GUARDD, 2.4) + E(22, 72, 20, 10, GUARDD, 2.4);
  h.forEach(function (q, i) { var d = i ? 1 : -1; g += P_("M" + d * 48 + " 4 Q" + f((d * 48 + q[0]) / 2) + " " + f((4 + q[1]) / 2 + 20) + " " + f(q[0]) + " " + f(q[1]), INK, 19) + P_("M" + d * 48 + " 4 Q" + f((d * 48 + q[0]) / 2) + " " + f((4 + q[1]) / 2 + 20) + " " + f(q[0]) + " " + f(q[1]), GUARD, 14) + circle(q[0], q[1], 13, "#b8cc84", false, 2.4); });
  g += G(0, b, 1, shape("M-58 0 C-62 -58 -30 -74 0 -74 C30 -74 62 -58 58 0 C62 48 34 72 0 72 C-34 72 -62 48 -58 0 Z", GUARD, true, 3) + shape("M-44 -58 C-40 -100 40 -100 44 -58 Z", "#3d4a5c", false, 2.8) + shape("M-54 -58 Q0 -44 54 -58 L50 -50 Q0 -36 -50 -50 Z", "#1e1e22", false, 2) + star(0, -76, 11, "#e8b93c", 0)
    + circle(-19, -18, 11, "#fff", false, 2.2) + circle(19, -18, 11, "#fff", false, 2.2) + dotC(-19 + (o.gx || 0) * 4, -18 + (o.gy == null ? -3 : o.gy), 5, INK) + dotC(19 + (o.gx || 0) * 4, -18 + (o.gy == null ? -3 : o.gy), 5, INK) + P_("M-32 -36 L-10 -30 M32 -36 L10 -30", INK, 5) + shape("M0 6 C-10 -4 -30 2 -36 14 C-22 16 -8 18 0 10 C8 18 22 16 36 14 C30 2 10 -4 0 6 Z", "#3a2a20", false, 1.6) + P_("M-9 30 q9 6 18 0", INK, 3) + R(-30, 44, 60, 9, "#e8b93c", 1.6, 3));
  return G(x, y, s, g);
}
// ── الأم الحامل قاعدة من قدام ── o: sad، tears، hands: belly|wipe|phone|hold|none، face، cols [شعر، بلوزة، بنطلون]
function armS(sh, el, ha, col) { var P = [sh, el, ha]; return P_(poly(P), INK, 28) + P_(poly(P), col, 23) + circle(ha[0], ha[1], 13, SKINB, false, 2.4); }
function sitP(x, y, s, t, o) {
  o = o || {}; var g = "", c = o.cols || [HAIRS, BLOUSE, TROUS], face = Object.assign({ mood: o.sad ? "tired" : "smile", lid: o.sad ? 0.45 : null }, o.face || {}), HP_ = { belly: [[[-76, 96], [-34, 150]], [[76, 96], [36, 118]]], wipe: [[[-76, 96], [-34, 150]], [[82, 50], [27, -40]]], phone: [[[-76, 96], [-34, 150]], [[90, 70], [52, -30]]], hold: [[[-76, 96], [-34, 150]], [[84, 96], [104, 146]]], face2: [[[-80, 56], [-26, -34]], [[80, 56], [26, -34]]], hold2: [[[-88, 96], [-128, 152]], [[76, 100], [40, 190]]], paper: [[[-80, 92], [-30, 96]], [[80, 92], [34, 96]]] }, H = HP_[o.hands || "belly"];
  g += fig(0, 0, 1, "W", t, { legs0: 1, arms: [[[10, 60], [10, 120]], [[10, 60], [10, 120]]], face: face });
  g += '<g transform="translate(0 206) scale(1.1 .74) translate(0 -206)">';
  [-1, 1].forEach(function (d) { g += shape("M" + d * 24 + " 500 C" + d * 18 + " 522 " + d * 30 + " 530 " + d * 46 + " 528 C" + d * 66 + " 528 " + d * 64 + " 512 " + d * 52 + " 496 Z", SKINB, false, 2.4) + shape("M" + d * 2 + " 206 C" + d * 30 + " 190 " + d * 76 + " 200 " + d * 80 + " 250 C" + d * 82 + " 300 " + d * 74 + " 420 " + d * 70 + " 504 L" + d * 20 + " 504 C" + d * 20 + " 420 " + d * 14 + " 320 " + d * 6 + " 268 Z", TROUS, true, 2.8) + P_("M" + d * 22 + " 256 Q" + d * 50 + " 238 " + d * 74 + " 262", TROUSD, 3); }); g += '</g>';
  var bb = Math.sin(t * 2) * 1.5; if (!o.noBelly) g += E(0, 146, 60 + bb, 66 + bb, BLOUSE, 2.8) + '<ellipse cx="0" cy="146" rx="60" ry="66" fill="url(#hatch)"/>'  + P_("M0 160 q5 6 0 11", BLOUSED, 3);
  if (o.under) g += o.under;
  g += armS([-46, 30], H[0][0], H[0][1], BLOUSE) + armS([46, 30], H[1][0], H[1][1], BLOUSE);
  if (o.tears) for (var i = 0; i < 4; i++) { var p = wrap(t * 0.6 + i * 0.27, 0, 1), d = i % 2 ? 1 : -1; g += op(o.tears * (1 - p * p), tear(d * 21, -48 + p * 42, 0.85)); }
  if (o.cols) { g = g.split(HAIRS).join(c[0]).split(HAIRS2).join(c[3] || INK).split(BLOUSED).join(INK).split(BLOUSE).join(c[1]).split(TROUSD).join(INK).split(TROUS).join(c[2]); }
  return G(x, y, s, g);
}
function sofa(x, y, w, col, col2) { return shape("M" + (x - w / 2) + " " + (y - 160) + " C" + (x - w / 2) + " " + (y - 210) + " " + (x + w / 2) + " " + (y - 210) + " " + (x + w / 2) + " " + (y - 160) + " V" + (y + 120) + " H" + (x - w / 2) + " Z", col, true, 3.4) + line(x, y - 196, x, y + 30, col2, 3) + R(x - w / 2 + 10, y + 20, w - 20, 110, col2, 3.2, 16) + R(x - w / 2 - 34, y - 50, 62, 200, col, 3.2, 26) + R(x + w / 2 - 28, y - 50, 62, 200, col, 3.2, 26) + R(x - w / 2 - 10, y + 150, 22, 34, WOOD3, 2.4) + R(x + w / 2 - 12, y + 150, 22, 34, WOOD3, 2.4); }
function rainWin(x, y, w, h, t, sun) { var r = "", d = "M" + x + " " + y + " H" + (x + w) + " V" + (y + h) + " H" + x + " Z"; if (sun) r = circle(x + w * 0.7, y + h * 0.35, 30, "#f4c542", false, 2.4) + '<circle cx="' + (x + w * 0.7) + '" cy="' + (y + h * 0.35) + '" r="60" fill="url(#glowO)" opacity=".6"/>'; else for (var i = 0; i < 26; i++) { var rx = x + hash(i) * (w + 30), ry = wrap(y + hash(i + 40) * h + t * 300, y - 20, y + h); r += line(rx, ry, rx - 6, ry + 22, "#e4eef4", 2.6); } return R(x - 12, y - 12, w + 24, h + 24, WOOD3, 3, 4) + '<path d="' + d + '" fill="' + (sun ? "#bfe0ee" : "#7f95a6") + '"/>' + clipD(d, r) + P_(d + " M" + (x + w / 2) + " " + y + " V" + (y + h) + " M" + x + " " + (y + h / 2) + " H" + (x + w), WOOD3, 8) + R(x - 26, y + h + 10, w + 52, 18, WOOD3, 2.8, 4); }
var LRY = 850;
function lroomS(t, sun) { return R(-600, -600, 1840, 2300, sun ? "#eadfc4" : "#cdd3d2", 0) + '<rect x="-600" y="-600" width="1840" height="2300" fill="url(#grid)"/>' + R(-600, LRY, 1840, 800, "#c9b48c", 0) + '<rect x="-600" y="' + LRY + '" width="1840" height="800" fill="url(#hatch)" opacity=".6"/>' + line(-600, LRY, 1240, LRY, INK, 3) + E(320, 985, 330, 44, "#b98b86", 2.6) + rainWin(60, 150, 170, 190, t, sun); }
function gcloud(x, y, s, t, col) { var g = "", C = [[-70, 6, 44], [-24, -22, 54], [38, -16, 50], [80, 10, 38], [10, 22, 48], [-44, 24, 38]]; C.forEach(function (c) { g += circle(c[0], c[1], c[2] + Math.sin(t * 1.5 + c[0]) * 2, col || "#6f7a86", false, 3.4); }); C.forEach(function (c) { g += dotC(c[0], c[1], c[2] - 2 + Math.sin(t * 1.5 + c[0]) * 2, col || "#6f7a86"); }); return G(x, y, s, g); }
// ── شاشة السونار ── o: arm، sp، mood
function usScreen(x, y, s, t, o) {
  var d = "M-60 -210 Q0 -190 60 -210 L252 190 Q0 290 -252 190 Z", g = R(-286, -246, 572, 540, "#d9d6cc", 3.6, 22) + R(-266, -228, 532, 488, "#14191c", 3, 10), n = "", i;
  for (i = 0; i < 46; i++) n += '<circle cx="' + f(-240 + hash(i) * 480) + '" cy="' + f(-190 + hash(i + 60) * 430) + '" r="' + f(4 + 9 * hash(i + 20)) + '" fill="#8d9896" opacity="' + f(0.12 + 0.12 * Math.sin(t * 5 + i * 2)) + '"/>';
  var a = Math.sin(t * 1.7) * 24; g += '<path d="' + d + '" fill="#39444a"/>' + clipD(d, n + '<ellipse cx="4" cy="60" rx="190" ry="180" fill="#1b2226"/>' + G(-30, -40, 1.0, fetN(t, Object.assign({ us: 1 }, o)), 3 * Math.sin(t)) + G(0, -300, 1, '<path d="M-16 0 L-30 620 H30 L16 0 Z" fill="#e6f2f0" opacity=".13"/>', a)) + '<path d="' + d + '" fill="none" stroke="#7f8f92" stroke-width="2.4"/>';
  return G(x, y, s, g + circle(-250, 277, 6, "#7dc06a", false, 1.6) + circle(250, 277, 6, ORANGE, false, 1.6));
}
function calP(x, y, w, k, title, inner, col) { return card(x - w / 2, y, w, w * 1.05) + R(x - w / 2, y, w, 52, col || ORANGE, 2.6, 12) + T(title, x, y + 37, 28, "#fff", 900) + [-0.28, 0.28].map(function (q) { return R(x + w * q - 5, y - 16, 10, 34, STEEL, 2, 5); }).join("") + inner; }
function flower(x, y, s, t, col) { var g = P_("M0 0 V60", "#6b8a3c", 5); for (var i = 0; i < 6; i++) { var a = i * 1.047 + Math.sin(t) * 0.1; g += circle(Math.cos(a) * 15, Math.sin(a) * 15, 10, col, false, 1.8); } return G(x, y, s, g + circle(0, 0, 9, "#f4c542", false, 1.8)); }
// الشاشة اللي عليها الفيلم: k = 0 حزين، 1 مبهج
function film(x, y, t, k) {
  var d = "M-250 -150 H250 V150 H-250 Z", a = '<rect x="-250" y="-150" width="500" height="300" fill="#5d6e80"/>', b = '<rect x="-250" y="-150" width="500" height="300" fill="#bfe3f0"/>', i;
  for (i = 0; i < 26; i++) { var ry = wrap(hash(i + 7) * 300 + t * 260, 0, 320) - 160; a += line(-250 + hash(i) * 520, ry, -256 + hash(i) * 520, ry + 20, "#c6d3dc", 2.4); }
  a += R(-250, 96, 500, 60, "#44525f", 0) + R(-50, 60, 170, 12, WOOD3, 2.4, 3) + R(-40, 72, 10, 36, WOOD3, 2) + R(100, 72, 10, 36, WOOD3, 2) + G(20, 62, 0.62, shape("M-34 0 C-38 -70 -10 -84 14 -70 C34 -54 34 -20 32 0 Z", "#7d6a99", true, 3.4) + circle(28, -84, 26, SKINB, false, 3.2) + shape("M2 -84 C0 -118 50 -120 54 -90 C40 -98 24 -98 16 -80 Z", HAIRC, false, 2.6) + P_("M30 0 L64 0 L62 60", INK, 24) + P_("M30 0 L64 0 L62 60", PANTS, 18) + P_("M10 -52 L48 -34 L42 -66", INK, 19) + P_("M10 -52 L48 -34 L42 -66", "#7d6a99", 14)) + G(-130, 104, 0.8, P_("M0 0 V-120 q0 -26 30 -26", INK, 7) + E(36, -138, 16, 10, "#f2d98a", 2.4)) + tear(52, 2 + wrap(t * 30, 0, 26), 0.7);
  b += circle(170, -90, 34, "#f4c542", false, 2.6) + '<path d="M-250 70 Q-120 10 0 60 T250 50 V150 H-250 Z" fill="#93b65a" stroke="' + INK + '" stroke-width="2.6"/>'; for (i = 0; i < 6; i++) b += flower(-220 + i * 86, 88 + (i % 2) * 14, 0.6, t + i, ["#e88aa0", "#f0a04b", "#fff"][i % 3]);
  [-70, 60].forEach(function (q, j) { var jy = -Math.abs(Math.sin(t * 5 + j)) * 24; b += G(q, 70 + jy, 0.66, P_("M-10 -30 L-18 22 M10 -30 L20 22", INK, 13) + shape("M-26 -26 L-18 -84 H18 L26 -26 Z", j ? "#e88aa0" : "#4f9ab0", true, 3) + P_("M-16 -76 L-48 -110 M16 -76 L48 -110", INK, 15) + P_("M-16 -76 L-48 -110 M16 -76 L48 -110", SKINB, 10) + circle(0, -108, 27, SKINB, false, 3) + shape("M-28 -108 C-30 -146 30 -146 28 -108 C14 -122 -14 -122 -28 -108 Z", j ? "#7a3f1e" : HAIRC, false, 2.4) + P_("M-13 -106 q5 -6 9 0 M5 -106 q5 -6 9 0 M-9 -94 q9 10 18 0", INK, 3)); });
  return G(x, y, 1, R(-272, -172, 544, 344, "#24262b", 4, 14) + clipD(d, op(1 - k, a) + op(k, b)) + P_(d, INK, 3));
}
// اسم جزء: كارت بخط إشارة
function lab_(px, py, cx, cy, text, col, k, sz) { k = clamp(k); if (k <= 0) return ""; return line(px, py, lerp(px, cx, ease(k * 1.6)), lerp(py, cy, ease(k * 1.6)), INK, 3) + circle(px, py, 6, col, false, 2) + tag(text, cx, cy, (k - 0.4) / 0.6, col, sz || 30); }
