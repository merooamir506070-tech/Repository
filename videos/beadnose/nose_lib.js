// ══ رسومات «حاجة في مناخير الطفل»: قطاع راس الطفل، الوش من قدام، الملقاط، البطارية، وش الأم من الجنب ══
var BEADC = "#2f7fd6", MUCP = "#e39a90", AIRF = "#fdf3e2", CURL = "#4a2c1c", GRNSH = "#4f9a6a", COIN = "#cfd3d6";
function bead(x, y, r, rot) { return G(x, y, r / 15, circle(0, 0, 15, BEADC, false, 2.6) + E(0, 0, 4.4, 4.4, "#1d4f8a", 1.4) + '<path d="M-9 -4 Q-7 -10 -1 -11" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>', rot || 0); }
function tweez(x, y, s, rot, open) { var a = open == null ? 8 : open, arm = function (z) { return '<path d="M0 ' + f(z * a * 0.5) + ' C60 ' + f(z * (a + 4)) + ' 110 ' + f(z * 16) + ' 190 0"'; }; var o = arm(-1) + ' stroke="' + INK + '" stroke-width="15" fill="none" stroke-linecap="round"/>' + arm(1) + ' stroke="' + INK + '" stroke-width="15" fill="none" stroke-linecap="round"/>' + arm(-1) + ' stroke="#b9c3c9" stroke-width="10" fill="none" stroke-linecap="round"/>' + arm(1) + ' stroke="#dbe2e6" stroke-width="10" fill="none" stroke-linecap="round"/>'; return G(x, y, s, o + E(192, 0, 14, 9, "#8f9aa1", 2.4), rot); }
function swab(x, y, s, rot) { return G(x, y, s, R(14, -4, 180, 8, "#a9cfe6", 2.2, 4) + E(6, 0, 22, 11, "#fffdf6", 2.6) + E(200, 0, 20, 10, "#fffdf6", 2.4), rot); }
function fing(x, y, s, rot) { return G(x, y, s, shape("M2 -10 C-10 -8 -10 12 4 13 L120 22 L250 34 L250 -34 L120 -18 Z", SKINB, false, 2.8) + shape("M4 -8 C-4 -6 -4 6 6 8 L24 6 C28 0 28 -4 24 -8 Z", "#f9ddc9", false, 1.6) + P_("M66 -12 q6 12 0 26 M72 -12 q6 12 0 26", INK, 1.6), rot); }
function coin(x, y, s, side) { return G(x, y, s, side ? R(-9, -22, 18, 44, COIN, 2.6, 4) + line(3, -20, 3, 20, INK, 2) : circle(0, 0, 40, COIN, false, 3.4) + circle(0, 0, 31, "#e6e9ea", false, 1.8) + '<path d="M-24 -16 Q-16 -28 0 -29" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>' + T("+", 0, 14, 42, INK, 900)); }
function flame(x, y, s, t) { var w = Math.sin(t * 13 + x) * 4; return G(x, y, s, shape("M0 0 C-26 -6 -26 -34 " + f(-8 + w) + " -54 C-6 -40 4 -40 " + f(6 + w) + " -66 C30 -40 28 -4 0 0 Z", "#ef7a2a", false, 2.2) + shape("M0 -3 C-12 -8 -10 -22 0 -34 C12 -20 12 -8 0 -3 Z", "#ffd36a", false, 0)); }

// ── قطاع راس الطفل من الجنب، الوش يمين ──
// مسار الهوا في الأنف: 0 فتحة المناخير، ~0.5 آخر الأنف، 1 الزور
var NP = [[218, 48], [196, 30], [150, 22], [90, 24], [30, 26], [-14, 46], [-28, 100], [-30, 180], [-28, 262]];
var MP = [[232, 98], [170, 95], [90, 97], [30, 106], [-6, 134], [-28, 190], [-28, 262]];
var KPATH = [[236, 98], [170, 95], [90, 97], [30, 106], [-6, 130], [-30, 104], [-26, 58], [20, 27], [90, 24], [150, 22], [196, 30], [218, 48], [262, 86]];
var TRP = [[-28, 262], [-4, 300], [12, 350], [18, 430], [20, 520]], ESP = [[-40, 262], [-48, 340], [-48, 520]];
function kOut(m) { return "M-84 520 C-84 400 -104 300 -170 210 C-256 110 -264 -110 -150 -222 C-60 -302 92 -298 160 -222 C200 -176 208 -120 202 -76 C200 -54 202 -40 208 -28 C218 -8 238 12 243 28 C246 42 234 52 216 52 C207 52 204 56 205 62 C208 72 222 76 224 88 C224 94 218 98 208 99 C216 " + f(100 + m) + " 222 " + f(112 + m) + " 214 " + f(126 + m) + " C204 " + f(134 + m) + " 200 " + f(142 + m) + " 202 " + f(154 + m) + " C202 " + f(186 + m * 0.8) + " 176 " + f(214 + m * 0.6) + " 140 " + f(222 + m * 0.5) + " C112 230 88 240 80 270 C74 330 80 420 84 520 Z"; }
function hairK(sec) { var s = "", i, P = [[162, -210], [122, -248], [70, -274], [14, -284], [-42, -276], [-96, -256], [-146, -218], [-186, -170], [-212, -114], [-226, -56], [-226, 4], [-212, 60]]; for (i = P.length - 1; i >= 0; i--) s += circle(P[i][0], P[i][1], 42, CURL, false, 2.6); if (!sec) { P = [[132, -200], [80, -224], [24, -230], [-34, -222], [-86, -196], [-128, -156], [-158, -106], [-172, -52], [-172, 4], [-164, 54]]; P.forEach(function (q) { s += circle(q[0], q[1], 42, "#5a3826", false, 2.4) + '<path d="M' + (q[0] - 16) + ' ' + q[1] + ' q16 -24 30 0 q-10 16 -20 4" stroke="' + CURL + '" stroke-width="3" fill="none"/>'; }); s += [[-110, -40], [-104, -96], [-70, -140], [-20, -168], [36, -176]].map(function (q) { return circle(q[0], q[1], 44, "#5a3826", false, 0); }).join(""); } return s; }
function shirtK() { var d = "M-84 420 C-170 450 -300 480 -330 900 L330 900 C310 500 170 446 84 420 C40 470 -40 470 -84 420 Z"; return shape(d, GRNSH, true, 3) + clipD(d, [500, 570, 640, 710, 780].map(function (y) { return line(-400, y, 400, y, "#f4efe0", 20); }).join("")) + shape(d, "none", false, 3); }
// o: m (فتحة البق 0..1)، bead (مكانها على NP، null = مفيش)، air: "nose"|"mouth"|"kiss"|"suck"، airK، throat (0..1 أحمر)، bat، burn (0..1)، brain
function kidSec(x, y, s, t, o) {
  o = o || {}; var m = 22 * (o.m || 0), g = "", K = o.airK == null ? 1 : o.airK, O = kOut(m);
  g += hairK(1) + shape(O, "#f3cdb0", false, 3) + '<path d="' + O + '" fill="url(#hatch)" opacity=".25"/>';
  // الجمجمة والمخ
  var B = "M170 -96 C166 -200 70 -258 -30 -250 C-156 -240 -220 -140 -206 -14 C-198 54 -158 92 -112 80 C-74 68 -66 18 -14 -22 C46 -62 130 -52 170 -96 Z";
  g += '<path d="' + B + '" fill="none" stroke="' + INK + '" stroke-width="22"/><path d="' + B + '" fill="' + BONEX + '" stroke="' + BONEX + '" stroke-width="16"/>' + shape(B, "#efc2b8", false, 2.2);
  g += P_("M-150 -130 q16 -20 34 -4 q18 14 34 -6 M-60 -190 q20 -16 38 2 q16 14 34 -4 M40 -176 q20 -12 36 6 q12 12 28 2 M-170 -40 q20 -16 38 0 q14 14 30 -2 M-80 -100 q20 -18 40 0 q18 14 36 -4 q14 -10 30 2 M60 -110 q18 -12 34 2", "#c5877b", 3.4);
  // العين من ورا القطاع
  g += '<path d="M172 -62 q14 -12 28 -2 q-12 14 -28 2 Z" fill="#fff" stroke="' + INK + '" stroke-width="2"/>' + circle(190, -61, 5, "#3a2a20", false, 0) + P_("M164 -92 q20 -12 36 -2", CURL, 7);
  // فقرات الرقبة
  for (var v = 0; v < 9; v++) g += R(-128 + Math.min(v, 5) * 3, 96 + v * 46, 46, 36, BONEX, 2.2, 8);
  // جدار الأنف والزور
  g += shape("M234 40 C224 4 200 -26 178 -46 C120 -62 40 -56 -2 -34 C-50 -12 -66 22 -66 62 L-68 268 L8 268 L4 122 C4 100 10 84 26 74 L204 62 C226 62 240 54 234 40 Z", MUCP, true, 2.4);
  g += P_("M160 -26 C110 -40 60 -34 30 -20 M140 -8 C100 -16 70 -14 46 -4", "#c9746a", 6);
  // المريء والقصبة
  g += tube(ESP, 22, "#cf8f82") + tube(TRP, 34, o.throat ? mix("#fdf3e2", "#ff9a86", clamp(o.throat)) : AIRF);
  for (v = 0; v < 7; v++) { var q = along(TRP, 0.25 + v * 0.12); g += P_("M" + f(q[0] - 15) + " " + f(q[1]) + " q15 7 30 0", "#c9b08a", 4.4); }
  // اللسان والفك
  var T0 = m * 0.75;
  g += shape("M198 " + f(120 + m) + " C160 " + f(106 + T0) + " 70 " + f(106 + T0) + " 26 126 C6 152 2 200 10 240 L74 236 C140 " + f(222 + T0) + " 190 " + f(180 + T0) + " 198 " + f(120 + m) + " Z", "#d97f7c", true, 2.4);
  g += shape("M188 " + f(140 + m) + " C194 " + f(176 + T0) + " 176 " + f(200 + T0) + " 140 " + f(208 + T0) + " L120 " + f(196 + T0) + " C156 " + f(186 + T0) + " 168 " + f(166 + m) + " 168 " + f(142 + m) + " Z", BONEX, true, 2);
  g += tube([[o.m ? 214 : 198, 98]].concat(MP.slice(1, 5)), o.m ? 8 + 18 * o.m : 5, AIRF);
  // سقف الحنك
  g += shape("M202 60 L30 72 C8 78 0 98 -6 124 C2 130 12 106 30 90 L200 80 Z", BONEX, true, 2.4) + R(190, 78, 11, 17, "#fff", 1.8, 3) + R(188, 106 + m, 11, 18, "#fff", 1.8, 3);
  // الممر
  g += tube(NP, 31, AIRF) + shape("M4 236 C-12 226 -18 240 -8 258 L8 268 Z", "#efb9a8", false, 2);
  if (o.throat) g += glowC(-22, 210, 130 + 10 * Math.sin(t * 9), "gR", o.throat);
  // الهوا
  var an = function (P, n, sp, col, a, b) { var r = ""; for (var i = 0; i < n; i++) { var p = wrap(t * sp + i / n, 0, 1), k = lerp(a == null ? 0 : a, b == null ? 1 : b, p), A = along(P, clamp(k)), B2 = along(P, clamp(k + 0.012)), h = Math.atan2(B2[1] - A[1], B2[0] - A[0]) * 57.3; r += op(K * Math.min(1, Math.sin(p * 3.14) * 2.4), G(A[0], A[1], 1, '<path d="M-14 0 H4 M-3 -8 L7 0 L-3 8" stroke="' + col + '" stroke-width="5.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>', h)); } return r; };
  if (o.air === "nose") g += an(NP, 8, 0.28, BLUE); if (o.air === "suck") g += an([[300, 90]].concat(NP), 10, 0.75, ORANGE);
  if (o.air === "mouth") g += an([[310, 100]].concat(MP), 9, 0.3, GRN); if (o.air === "kiss") g += an(KPATH, 13, 0.5, BLUE);
  if (o.burn) { var bq = along(NP, 0.2); g += glowC(bq[0], bq[1], 40 + 70 * o.burn + 6 * Math.sin(t * 8), "gR", 1) + op(o.burn, [[-34, 22], [-12, 34], [22, 32], [38, 8], [-30, -14], [8, -18]].map(function (z, i) { return circle(bq[0] + z[0], bq[1] + z[1] - 2, 5 + 3 * hash(i), "#5a1d18", false, 0); }).join("")); }
  if (o.bat) { var b2 = along(NP, 0.2); g += G(b2[0], b2[1] + 1, 1, R(-22, -11, 44, 22, COIN, 2.8, 5) + line(-20, 3, 20, 3, INK, 2), -4); }
  if (o.bead != null) { var P = o.bead <= 1 ? along(NP, clamp(o.bead)) : along(TRP, clamp(o.bead - 1) * 0.5); if (o.bead < 0) P = [lerp(218, 330, -o.bead), lerp(48, 170, -o.bead * -o.bead)]; g += bead(P[0], P[1], 17, o.bead * 900); }
  return G(x, y, s, g + shirtK());
}
function secPt(x, y, s, p) { var q = along(NP, p); return [x + q[0] * s, y + q[1] * s]; }
// راس الطفل من بره (نفس الخطوط)
function kidPro(x, y, s, t, o) {
  o = o || {}; var m = 22 * (o.m || 0), O = kOut(m), g = shape(O, SKINB, false, 3) + hairK(0);
  g += shape("M-70 -22 C-46 -44 -14 -30 -18 4 C-22 34 -44 46 -58 32 C-72 18 -84 -6 -70 -22 Z", SKINB, false, 2.8) + P_("M-54 -12 q20 -8 20 12 q-2 14 -14 18", INK, 2.2);
  g += o.shut ? P_("M150 -56 q18 12 40 -2", INK, 5) : '<path d="M146 -56 Q168 -84 196 -60 Q172 -38 146 -56 Z" fill="#fff" stroke="' + INK + '" stroke-width="2.6"/>' + circle(180, -60, 11, "#3a2a20", false, 0) + circle(184, -64, 3.4, "#fff", false, 0);
  g += P_("M140 -102 Q168 -120 194 -104", CURL, 9) + '<ellipse cx="130" cy="28" rx="34" ry="26" fill="#f0917a" opacity=".4"/>' + P_("M196 48 q10 -10 22 0", INK, 3);
  g += m > 6 ? E(206, 100 + m / 2, 16, m * 0.6, "#8a3b3b", 2) : P_("M178 100 Q194 104 210 98", "#9a4a40", 4);
  return G(x, y, s, g + shirtK());
}
// وش الأم من الجنب (بتبص شمال)، والنقطة (0,0) عند شفايفها
function momP(x, y, s, t, o) {
  o = o || {}; var S = "M40 -330 C-60 -320 -92 -250 -84 -176 C-82 -156 -92 -138 -106 -112 C-114 -96 -128 -82 -126 -72 C-122 -60 -104 -60 -92 -58 C-88 -50 -92 -44 -98 -38 C-112 -30 -118 -18 -106 -8 C-120 2 -118 18 -102 24 C-96 34 -102 46 -98 62 C-90 90 -50 98 -10 92 C6 130 4 200 -20 260 L190 260 L190 -200 Z";
  var g = shape("M70 -372 C220 -384 316 -260 306 -110 C330 -50 300 0 316 60 C326 120 280 176 210 170 C150 190 90 160 80 110 C60 40 60 -20 40 -100 Z", HR4, false, 3);
  g += shape(S, SKINB, false, 3) + shape("M-90 460 C-80 300 -40 250 30 236 L200 236 C300 260 420 330 440 460 Z", SWT, true, 3) + shape("M-24 224 C30 254 130 256 206 226 L214 296 C140 330 30 326 -32 292 Z", SWTD, true, 3);
  g += shape("M-88 -200 C-110 -330 -10 -392 90 -372 C220 -350 270 -230 256 -110 C280 -50 246 0 262 60 C268 130 220 164 160 150 C120 140 122 90 136 50 C112 20 100 -20 96 -60 C92 -160 40 -230 -10 -262 C-40 -250 -72 -230 -88 -200 Z", HR4, false, 3);
  g += P_("M20 -330 C130 -290 170 -190 176 -110 q24 50 -4 100 q-14 50 8 100 M70 -350 C180 -300 206 -200 212 -110 q22 50 -2 100 q-10 50 6 90 M-40 -300 C-10 -330 30 -340 60 -336", HR4D, 4) + '<circle cx="84" cy="34" r="22" fill="none" stroke="' + INK + '" stroke-width="9"/><circle cx="84" cy="34" r="22" fill="none" stroke="#d8b04a" stroke-width="5"/>';
  g += '<path d="M-80 -152 Q-54 -178 -26 -152 Q-52 -134 -80 -152 Z" fill="#fff" stroke="' + INK + '" stroke-width="2.6"/>' + circle(-62, -152, 10, "#3a2a20", false, 0) + P_("M-82 -190 q24 -16 54 -4", HR4D, 7) + '<ellipse cx="-34" cy="-10" rx="42" ry="40" fill="#f0917a" opacity=".45"/>' + P_("M4 -48 Q26 -8 0 34", INK, 3.4);
  g += shape("M-90 -38 C-110 -30 -120 -18 -106 -8 C-120 4 -116 18 -98 22 C-84 12 -76 0 -70 -8 C-76 -18 -82 -32 -90 -38 Z", "#c4535a", false, 2.2);
  return G(x, y, s, G(108, 8, 1, g), o.rot || 0);
}

// ── وش الطفل من قدام ──
// o: mood (smile|worry|cry|calm|blow|hard|shy)، bead (0 ظاهرة قدام الفتحة..1 جوه، null مفيش)، drip (0..1)، look [x,y]، pale، old (طفل أكبر)، win (0..1 عدسة أشعة على الفتحة)
// الفتحتين: (-19, 34) اللي فيها الخرزة، و(19, 34) السليمة
function kidF(x, y, s, t, o) {
  o = o || {}; var md = o.mood || "calm", sk = o.pale ? "#e6d5cc" : SKINB, col = o.old ? "#c9582f" : GRNSH, h = o.old ? "#2f2a26" : CURL, h2 = o.old ? "#463d36" : "#5a3826", g = "", i, q = md === "cry" ? Math.sin(t * 26) * 2 : 0;
  var sh = "M-52 190 C-120 214 -240 226 -262 470 L262 470 C240 226 120 214 52 190 Z";
  g += shape(sh, col, true, 3) + (o.old ? T("7", 0, 380, 96, "#f8f2e4", 900) : clipD(sh, [270, 330, 390, 450].map(function (Y) { return line(-280, Y, 280, Y, "#f4efe0", 16); }).join("")) + shape(sh, "none", false, 3)) + R(-40, 140, 80, 70, sk, 2.8, 16);
  var H = "";
  if (!o.old) for (i = 0; i < 13; i++) { var a = Math.PI * (0.96 + i * 1.08 / 12); H += circle(Math.cos(a) * 158, -30 + Math.sin(a) * 158, 46, h, false, 2.6); }
  H += E(-158, 14, 26, 36, sk, 2.8) + E(158, 14, 26, 36, sk, 2.8) + P_("M-166 4 q14 8 4 24 M166 4 q-14 8 -4 24", INK, 2.2);
  H += shape("M0 -176 C104 -176 160 -108 158 -6 C156 96 92 176 0 178 C-92 176 -156 96 -158 -6 C-160 -108 -104 -176 0 -176 Z", sk, false, 3);
  if (o.old) H += shape("M-166 -10 C-190 -150 -90 -224 10 -216 C120 -214 190 -130 166 -10 C150 -50 146 -84 128 -108 C70 -88 -10 -92 -60 -122 C-96 -106 -140 -70 -166 -10 Z", h, false, 3) + P_("M-120 -140 q60 -50 130 -46 M-40 -196 q70 -6 120 40", h2, 4);
  else [[-112, -122], [-66, -150], [-18, -160], [32, -158], [78, -142], [118, -112]].forEach(function (c, j) { H += circle(c[0], c[1], 36, h2, false, 2.4) + '<path d="M' + (c[0] - 14) + ' ' + (c[1] + 2) + ' q14 -22 28 0 q-10 14 -18 4" stroke="' + h + '" stroke-width="3" fill="none"/>'; });
  H += '<ellipse cx="-92" cy="60" rx="32" ry="23" fill="#f0917a" opacity="' + (o.pale ? 0.12 : 0.45) + '"/><ellipse cx="92" cy="60" rx="32" ry="23" fill="#f0917a" opacity="' + (o.pale ? 0.12 : 0.45) + '"/>';
  var L_ = o.look || [Math.sin(t * 1.1) * 4, 0], bl = wrap(t, 0, 2.7) < 0.12, wor = md === "worry" || md === "cry" || md === "hard";
  [-1, 1].forEach(function (z) {
    if (bl || md === "cry" || md === "blow") H += P_("M" + (z * 64 - 24) + " -20 q24 " + (md === "cry" ? -20 : 16) + " 48 0", INK, 5);
    else H += E(z * 64, -22, 27, 31, "#fff", 2.8) + circle(z * 64 + L_[0] * 1.6, -20 + L_[1] * 1.6, 16, "#3a2a20", false, 0) + circle(z * 64 + L_[0] * 1.6 + 5, -26 + L_[1] * 1.6, 5, "#fff", false, 0);
    H += wor ? P_("M" + z * 36 + " -78 Q" + z * 62 + " -78 " + z * 92 + " -58", h, 8) : P_("M" + z * 38 + " -66 Q" + z * 64 + " -84 " + z * 92 + " -66", h, 8);
  });
  // الأنف
  H += P_("M-10 -14 Q-20 10 -34 20 Q-46 36 -28 44 M10 -14 Q20 10 34 20 Q46 36 28 44 M-9 46 Q0 52 9 46", INK, 3) + E(-19, 35, 12, 10, "#7a3a33", 2.2) + (o.block ? P_("M12 36 q8 5 16 0", INK, 3) : E(19, 35, 12, 10, "#7a3a33", 2.2));
  if (o.bead != null) { var b = o.bead; if (b > 0.5) H += clipD("M-31 35 A12 10 0 1 0 -7 35 A12 10 0 1 0 -31 35 Z", bead(-19, 36 - (b - 0.5) * 10, 11, 0)); else H += bead(-19, 38 - b * 6, 13, 0); }
  if (o.drip) { var dl = 18 + 46 * o.drip + 5 * Math.sin(t * 2.4); H += '<path d="M-30 34 C-32 ' + f(40 + dl * 0.6) + ' -30 ' + f(40 + dl) + ' -20 ' + f(42 + dl) + ' C-10 ' + f(40 + dl) + ' -10 ' + f(40 + dl * 0.6) + ' -8 34 Z" fill="#b9bf4a" stroke="' + INK + '" stroke-width="2.4"/>'; }
  if (md === "smile") H += shape("M-44 86 Q0 104 44 86 Q32 132 0 132 Q-32 132 -44 86 Z", "#8a3b3b", false, 2.8) + shape("M-34 90 Q0 104 34 90 L30 99 Q0 110 -30 99 Z", "#fff", false, 0);
  else if (md === "cry") H += shape("M-44 128 Q-40 84 0 82 Q40 84 44 128 Q0 112 -44 128 Z", "#8a3b3b", false, 2.8) + [0, 1, 2].map(function (j) { var p = wrap(t * 1.1 + j / 3, 0, 1); return op(1 - p, dropS(-78, -2 + p * 130, 0.5, "#bfe0ef") + dropS(78, 10 + p * 130, 0.5, "#bfe0ef")); }).join("");
  else if (md === "worry") H += P_("M-28 112 Q0 92 28 112", INK, 5);
  else if (md === "hard") H += E(0, 106, 24, 20 + 7 * Math.sin(t * 9), "#8a3b3b", 2.8);
  else if (md === "open") H += E(0, 104, 22, 16 + 5 * Math.sin(t * 3), "#8a3b3b", 2.8);
  else if (md === "blow") H += P_("M-26 102 Q0 96 26 102", INK, 5.4);
  else if (md === "shy") H += P_("M-22 104 Q4 116 26 98", INK, 5); else H += P_("M-28 98 Q0 114 28 98", INK, 5);
  if (o.win > 0) { var wr = 74 * pop(o.win); H += '<circle cx="-19" cy="24" r="' + f(wr) + '" fill="#f7d9d0" stroke="' + INK + '" stroke-width="4"/>' + clipD("M" + f(-19 - wr) + " 24 a" + f(wr) + " " + f(wr) + " 0 1 0 " + f(2 * wr) + " 0 a" + f(wr) + " " + f(wr) + " 0 1 0 " + f(-2 * wr) + " 0 Z", shape("M-62 110 C-60 40 -52 0 -36 -70 L4 -70 C8 0 14 40 18 110 Z", MUCP, true, 2.4) + shape("M-40 110 C-40 50 -36 10 -26 -70 L-8 -70 C-4 10 0 50 0 110 Z", "#b9bf4a", false, 2) + glowC(-19, 6, 60, "gR", 0.9) + bead(-19, 6, 22, 0)) + '<circle cx="-19" cy="24" r="' + f(wr) + '" fill="none" stroke="' + INK + '" stroke-width="7"/>' + line(-19 - wr * 0.72, 24 + wr * 0.72, -19 - wr * 1.6, 24 + wr * 1.6, INK, 17) + line(-19 - wr * 0.76, 24 + wr * 0.76, -19 - wr * 1.56, 24 + wr * 1.56, "#b98a54", 10); }
  return G(x + q, y, s, g + G(0, 0, 1, H, (o.tilt || 0)));
}
// مكان نقطة من وش الطفل على الشاشة
function kf(x, y, s, p) { return [x + p[0] * s, y + p[1] * s]; }
// صورة الحاجز من قدام: فتحتين وبينهم حيطة. h الخرم 0..1
function septum(t, h) {
  var g = shape("M-150 130 C-150 0 -110 -130 0 -140 C110 -130 150 0 150 130 Z", "#f3cdb0", true, 3) + shape("M-122 118 C-122 20 -86 -96 -16 -104 L-16 118 Z", "#7a3a33", false, 2.6) + shape("M122 118 C122 20 86 -96 16 -104 L16 118 Z", "#7a3a33", false, 2.6);
  g += R(-16, -106, 32, 226, MUCP, 2.6) + glowC(-6, 10, 70 + 6 * Math.sin(t * 8), "gR", 0.6 + 0.4 * h);
  if (h > 0) g += '<path d="M-17 ' + f(10 - 42 * h) + ' Q0 ' + f(10 - 26 * h) + ' 17 ' + f(10 - 36 * h) + ' L17 ' + f(10 + 34 * h) + ' Q0 ' + f(10 + 24 * h) + ' -17 ' + f(10 + 42 * h) + ' Z" fill="#7a3a33"/>' + P_("M-17 " + f(10 - 42 * h) + " Q0 " + f(10 - 26 * h) + " 17 " + f(10 - 36 * h) + " M17 " + f(10 + 34 * h) + " Q0 " + f(10 + 24 * h) + " -17 " + f(10 + 42 * h), "#3a120e", 6);
  return g + coin(-44, 10, 1.25, 1);
}
function clinic(t, plain) {
  var s = glowDefs() + '<rect x="-700" y="-700" width="2040" height="2500" fill="#dfeae6"/><rect x="-700" y="560" width="2040" height="380" fill="#c3d8d2"/>' + line(-700, 560, 1340, 560, INK, 3) + R(-700, FYT, 2040, 900, "#d9cdb2", 3) + '<rect x="-700" y="' + FYT + '" width="2040" height="900" fill="url(#hatch)" opacity=".4"/>';
  if (!plain) s += R(40, 210, 150, 200, "#f8f2e4", 3, 6) + G(118, 316, 0.27, kOutArt()) + R(450, 220, 150, 120, "#f8f2e4", 3, 6) + T("أنف", 525, 272, 38, BLUE, 900) + T("وأذن", 525, 320, 38, BLUE, 900);
  return s;
}
function kOutArt() { return clipD("M-280 -330 H270 V340 H-280 Z", shape(kOut(0), "#f3cdb0", false, 8) + P_("M218 48 C180 10 60 10 -20 46 L-28 300", ORANGE, 22)); }
function doc(x, y, s, t, P, o) { return person(x, y, s, P, Object.assign({ who: "fikri", coat: 1 }, o || {})); }
function phoneN(x, y, s, t, k) { return G(x, y, s, R(-86, -160, 172, 320, "#23262b", 3.4, 26) + R(-74, -138, 148, 276, "#f8f2e4", 2, 12) + T("إسعاف", 0, -84, 38, INK, 900) + T("١٢٣", 0, 10, 80, RED, 900) + circle(0, 84, 36, "#3aa45a", false, 3) + G(0, 84, 1, '<path d="M-16 -12 C-18 6 -4 18 14 16 L16 6 L6 2 L1 6 C-4 4 -7 0 -8 -4 L-4 -9 L-8 -18 Z" fill="#fff"/>', Math.sin(t * 30) * 10), Math.sin(t * 30) * 2 * k); }
function noX(x, y, r, k) { k = pop(k); return k <= 0 ? "" : G(x, y, k, '<circle r="' + r + '" fill="none" stroke="' + RED + '" stroke-width="13"/>' + line(-r * 0.7, -r * 0.7, r * 0.7, r * 0.7, RED, 13)); }
