// ══ رسومات «الزوائد الجلدية»: stg() الزايدة، wartV() السنطة من الجنب، mole() بقعة مريبة، skE() حرف الجلد من الجنب، secT() قطاع الجلد والزايدة بأوعيتها، manT() راجل جديد، neckB() الرقبة من ورا، bodyT() جسم كامل ══
var TEE = "#d9973a", TEED = "#a96d1e", HRT = "#29211e", HRTL = "#5d4d46", WHT = "#fffdf6";
// الزايدة: الجذر عند (0,0) طالع ناحية +x وبتتدلى. o: w اهتزاز، dark لون (0..1)، cold، red، big
var TGP = "M-10 -34 C16 -22 44 -20 66 -32 C104 -66 184 -46 194 18 C202 84 146 122 92 106 C52 94 38 58 34 30 C22 20 6 22 -10 34 Z";
var TGO = "M0 -42 C14 -22 44 -20 66 -32 C104 -66 184 -46 194 18 C202 84 146 122 92 106 C52 94 38 58 34 30 C24 18 10 22 0 42";
function stg(x, y, s, t, o) {
  o = o || {}; var a = (o.w == null ? 3 : o.w) * Math.sin(t * (o.sp || 2.4)) + (o.rot || 0), c = mix(SK1, "#6b3f2a", o.dark || 0), c2 = mix(SK2, "#3f2318", o.dark || 0);
  if (o.cold) { c = mix(c, "#eef8ff", o.cold); c2 = mix(c2, "#a9cfe4", o.cold); }
  var g = '<path d="' + TGO + ' Z" fill="' + c + '"/>' + clipD(TGP, '<path d="M30 40 C60 120 180 120 206 0 L230 160 H0 Z" fill="' + c2 + '" opacity=".55"/>' + E(108, -14, 26, 13, "#fff", 0, ' opacity=".6"') + P_("M80 62 q18 12 38 6 M120 30 q16 8 30 0 M62 20 q10 8 22 6", c2, 4) + (o.in || "") + (o.red ? glowC(110, 30, 120, "gR", o.red) : ""));
  g += P_(TGO, INK, 5) + '<path d="M-7 -37 L4 -33 L4 33 L-7 37 Z" fill="' + c + '"/>';
  return G(x, y, s, g + (o.top || ""), a);
}
// السنطة من الجنب: القاعدة على x=0، بارزة لـ +x، خشنة
function wartV(x, y, s, o) {
  o = o || {}; var P = [[-6, -120]], i, n = 11; for (i = 0; i <= n; i++) { var a = -1.5 + 3 * i / n, r = i % 2 ? 1.0 : 0.84; P.push([Math.cos(a) * 88 * r + 4, Math.sin(a) * 108 * r]); } P.push([-6, 120]); P.push([-30, 60]); P.push([-30, -60]);
  var d = closed(P), g = '<path d="' + d + '" fill="' + WY + '" stroke="' + INK + '" stroke-width="5"/>', inn = ""; for (i = 0; i < 40; i++) inn += circle(hash(i) * 92 - 8, hash(i + 40) * 216 - 108, 10 + 5 * hash(i + 9), i % 3 ? "#f3e0a8" : "#dcb267", false, 1.6);
  for (i = 0; i < 9; i++) inn += circle(16 + hash(i + 70) * 50, -78 + i * 19, 5.4, CLOT, false, 0);
  return G(x, y, s, g + clipD(d, inn) + '<rect x="-46" y="-120" width="42" height="240" fill="' + SK1 + '"/>' + P_("M-4 -112 C-12 -60 -12 60 -4 112", WYD, 6));
}
// بقعة غريبة الشكل واللون
function mole(x, y, s, t, k) { k = k == null ? 1 : k; var P = [], i; for (i = 0; i < 13; i++) { var a = i / 13 * 6.283, r = 74 * (1 + k * 0.36 * (hash(i * 7 + 2) - 0.45)); P.push([Math.cos(a) * r * 1.15, Math.sin(a) * r * 0.9]); } var d = closed(P); return G(x, y, s, '<path d="' + d + '" fill="#8a5230" stroke="' + INK + '" stroke-width="4.6"/>' + clipD(d, E(-34, -18, 40, 30, "#4a2818", 0) + E(40, 20, 36, 28, "#b57a46", 0) + E(20, -36, 26, 16, "#2c1710", 0) + E(-20, 40, 30, 16, "#a33a34", 0) + [0, 1, 2, 3, 4, 5, 6].map(function (i) { return circle(-60 + i * 19, 24 * Math.sin(i * 2.3), 5, "#2c1710", false, 0); }).join(""))); }
// حرف الجلد من الجنب: الجلد شمال والهوا يمين. o: x مكان الحرف، bg، over
function skE(t, o) {
  o = o || {}; var X = o.x || 250, d = "M-700 -300 H" + X + " C" + (X + 10) + " 100 " + (X - 12) + " 300 " + X + " 500 C" + (X + 12) + " 700 " + (X - 8) + " 900 " + X + " 1500 H-700 Z", g = plainW(o.bg || "#cfe2ea") + '<circle cx="' + (X + 190) + '" cy="540" r="330" fill="#fff" opacity=".38"/>', i;
  var hr = function (x, y, k) { return P_("M" + f(x) + " " + f(y) + " q" + f(12 + 3 * Math.sin(t * 2 + k)) + " -16 6 -42", "#4a342a", 4.4); };
  g += '<path d="' + d + '" fill="' + SK1 + '" stroke="' + INK + '" stroke-width="5"/>' + clipD(d, '<rect x="' + (X - 62) + '" y="-300" width="90" height="1900" fill="' + SK2 + '" opacity=".35"/><rect x="-700" y="-300" width="1000" height="1900" fill="url(#hatch)" opacity=".5"/>');
  [[60, 230], [150, 330], [30, 440], [110, 620], [50, 760], [170, 830], [90, 960], [190, 190]].forEach(function (q, k) { if (q[0] < X - 30) g += hr(q[0], q[1], k); });
  for (i = 0; i < 14; i++) g += circle(hash(i + 5) * (X - 40), 120 + hash(i + 30) * 880, 3, SK3, false, 0);
  return g + (o.over || "");
}
// ══ قطاع: دهون، أدمة، بشرة، والزايدة وجواها شريان ووريد. o: cut 0..1، red، sp سرعة، over ══
var TART = [[96, 1300], [100, 1000], [122, 760], [190, 592], [300, 536], [392, 536], [446, 584], [500, 628], [556, 606], [576, 548]], TVEN = [[150, -300], [150, 60], [168, 280], [226, 420], [310, 474], [396, 474], [456, 456], [520, 456], [566, 492], [576, 548]];
function secT(t, o) {
  o = o || {}; var cut = o.cut || 0, O = "M-700 -300 H300 V408 C316 440 360 440 404 420 C470 372 600 380 634 490 C664 600 590 712 486 692 C420 676 388 620 380 588 C350 574 314 580 300 616 V1500 H-700 Z", I = "M-700 -300 H268 V420 C286 470 366 472 420 444 C480 406 578 412 604 498 C628 590 568 676 494 660 C436 646 418 600 404 566 C366 540 286 552 268 606 V1500 H-700 Z", g = "", i;
  g += '<path d="' + O + '" fill="#f5cfae" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/><path d="' + I + '" fill="#f0a892" stroke="' + INK + '" stroke-width="3.2"/>';
  for (i = 0; i < 44; i++) { var yy = -40 + i * 26; g += P_("M" + f(96 + hash(i) * 130) + " " + yy + " q12 -8 26 0", i % 2 ? "#d27f6c" : "#f8c9b8", 4.4); }
  for (i = 0; i < 8; i++) g += P_("M" + f(430 + hash(i) * 120) + " " + f(450 + i * 26) + " q10 -7 20 0", "#d98a78", 4);
  var ft = "M-700 -300 H66 C86 0 50 200 70 400 S54 800 72 1000 V1500 H-700 Z", fc = ""; for (i = 0; i < 60; i++) fc += circle(-20 + (i % 3) * 52 + (Math.floor(i / 3) % 2) * 26 - 30, -10 + Math.floor(i / 3) * 56, 32, i % 2 ? "#f4d88e" : "#f9e3a8", false, 2.8);
  g += '<path d="' + ft + '" fill="#f0cd78" stroke="' + INK + '" stroke-width="3.4"/>' + clipD(ft, fc);
  var da = smooth(TART), dv = smooth(TVEN); g += P_(dv, INK, 37) + P_(dv, "#7f9ccb", 29) + P_(dv, "#3f5f9a", 17) + P_(da, INK, 37) + P_(da, "#ef8f86", 29) + P_(da, "#b3232a", 17);
  if (o.glow) g += P_(smooth(TART.slice(3)), "#ffd23f", 30, ' opacity="' + f(o.glow * (0.35 + 0.25 * Math.sin(t * 6))) + '"');
  for (i = 0; i < 20; i++) { var p = wrap(t * 0.13 * (o.sp || 1) + i / 20, 0, 1), q = along(TART, p), r = along(TVEN, 1 - p); g += rb(q[0], q[1], 11, i * 50 + t * 60, 0) + rb(r[0], r[1], 11, i * 70 + t * 60, 1); }
  if (cut) { g = clipD("M-700 -300 H336 L350 440 L342 600 L330 1500 H-700 Z", g) + shape("M338 444 C352 460 356 560 342 584 C326 560 322 470 338 444 Z", "#a51f22", false, 4.4) + E(343, 536, 8, 13, "#5c0e12", 2) + E(343, 476, 8, 13, "#2c3f6b", 2); }
  if (o.red) g += glowC(300, 510, 230 + 14 * Math.sin(t * 7), "gR", o.red);
  return plainW(o.bg || "#cfe2ea") + g + (o.over || "");
}
// خيط دم نازل من نقطة
function bleed(x, y, k, t, L) { if (k <= 0) return ""; var h = (L || 300) * ease(k), g = P_("M" + x + " " + y + " C" + (x + 8) + " " + f(y + h * 0.3) + " " + (x - 6) + " " + f(y + h * 0.6) + " " + x + " " + f(y + h), INK, 21) + P_("M" + x + " " + y + " C" + (x + 8) + " " + f(y + h * 0.3) + " " + (x - 6) + " " + f(y + h * 0.6) + " " + x + " " + f(y + h), "#d1282c", 14); for (var i = 0; i < 2; i++) { var q = wrap(t * 0.8 + i / 2, 0, 1); g += op(k * (1 - q), dropS(x, y + h + 20 + q * 220, 0.9, "#d1282c")); } return g + dropS(x, y + h + 6, 1.05, "#d1282c"); }
// ══ راجل جديد: شعر أسود قصير، دقن كاملة قصيرة، تيشيرت مسطردة، رقبة باينة. الزايدة على رقبته (يمين). o: mood, look, notag, chain, tag{}, over ══
function manT(x, y, s, t, o) {
  o = o || {}; var m = o.mood || "calm", g = "", bl = wrap(t, 0, 3.1) < 0.12, L_ = o.look || [3 * Math.sin(t * 1.1), 5];
  g += shape("M-80 268 C-170 306 -290 330 -334 480 L-352 1200 H352 L334 480 C290 330 170 306 80 268 Z", TEE, true, 4) + shape("M-72 120 L-76 268 C-120 284 -126 292 -110 306 C-50 372 50 372 110 306 C126 292 120 284 76 268 L72 120 Z", SK1, false, 4) + '<path d="M-68 150 C-30 214 40 214 69 150 L72 214 C40 240 -36 240 -70 214 Z" fill="' + SK2 + '"/>' + P_("M-30 300 q14 16 26 16 M34 300 q-12 16 -22 16", SK3, 4.4);
  g += P_("M-118 296 C-60 384 60 384 118 296", INK, 27) + P_("M-118 296 C-60 384 60 384 118 296", TEED, 19) + P_("M-236 540 C-246 700 -248 860 -248 1100 M236 540 C246 700 248 860 248 1100", TEED, 6);
  [-1, 1].forEach(function (z) { g += shape("M" + z * 142 + " -30 C" + z * 180 + " -58 " + z * 188 + " -6 " + z * 168 + " 34 C" + z * 158 + " 54 " + z * 144 + " 44 " + z * 140 + " 28 Z", SK1, false, 4) + P_("M" + z * 155 + " -20 q" + z * 16 + " 12 " + z * 4 + " 38", SK3, 3.6); });
  g += shape("M0 -200 C108 -200 154 -130 150 -20 C148 76 118 150 58 184 C24 202 -24 202 -58 184 C-118 150 -148 76 -150 -20 C-154 -130 -108 -200 0 -200 Z", SK1, false, 4) + '<path d="M150 -30 C148 70 120 150 60 184 C24 202 -10 200 -30 196 C60 180 112 90 116 -30 Z" fill="' + SK2 + '" opacity=".5"/>';
  g += shape("M-150 -10 C-148 80 -118 152 -58 184 C-24 202 24 202 58 184 C118 152 148 80 150 -10 C138 30 124 60 104 72 C74 62 30 60 0 70 C-30 60 -74 62 -104 72 C-124 60 -138 30 -150 -10 Z", HRT, false, 3.6) + P_("M-96 120 q18 30 40 40 M96 120 q-18 30 -40 40 M-20 176 q20 8 40 0", HRTL, 5);
  g += shape("M-152 -24 C-176 -150 -140 -262 -20 -272 C20 -292 130 -270 156 -170 C166 -110 160 -60 152 -24 C144 -62 138 -94 122 -116 C70 -134 -60 -132 -118 -112 C-138 -90 -146 -60 -152 -24 Z", HRT, false, 4) + P_("M-100 -196 C-50 -240 30 -250 90 -216 M-70 -168 C-20 -196 60 -196 110 -168", HRTL, 7);
  [-1, 1].forEach(function (z) { var ex = z * 62, a = { oh: [-94, -88], worry: [-92, -66], calm: [-70, -72], smile: [-78, -76] }[m];
    if (bl && m !== "oh") g += P_("M" + (ex - 28) + " -14 q28 14 56 0", INK, 6); else { var R_ = m === "oh" ? 38 : 31; g += E(ex, -16, R_, R_ * 0.92, "#fff", 3.6) + circle(ex + L_[0], -16 + L_[1], 15, "#5a3d26", false, 2) + circle(ex + L_[0], -16 + L_[1], 8, "#1a1210", false, 0) + circle(ex + L_[0] + 5, -22 + L_[1], 4.4, "#fff", false, 0) + (m === "calm" || m === "smile" ? '<path d="M' + (ex - 34) + ' -22 Q' + ex + ' -62 ' + (ex + 34) + ' -22 Q' + ex + ' -36 ' + (ex - 34) + ' -22 Z" fill="' + SK2 + '" stroke="' + INK + '" stroke-width="3"/>' : ""); }
    g += P_("M" + z * 26 + " " + a[0] + " Q" + z * 64 + " " + (Math.min(a[0], a[1]) - 8) + " " + z * 104 + " " + a[1], HRT, 16); });
  g += P_("M-10 0 C-16 26 -38 42 -28 54 C-16 64 16 64 28 54 C36 44 26 34 22 26", INK, 4);
  g += m === "oh" ? E(0, 116, 24, 29 + 3 * Math.sin(t * 9), "#7a2424", 3.6) : m === "smile" ? shape("M-50 96 Q0 114 50 96 Q36 144 0 144 Q-36 144 -50 96 Z", "#7a2424", false, 3.6) + shape("M-43 99 Q0 116 43 99 L38 112 Q0 126 -38 112 Z", "#fff", false, 0) : shape(m === "worry" ? "M-34 122 Q0 98 34 122 Q0 112 -34 122 Z" : "M-34 104 Q0 112 34 104 Q0 128 -34 104 Z", "#c9786a", false, 3.4);
  if (!o.notag) g += stg(66, 232, 0.34, t, o.tag || {});
  return G(x, y, s, g + (o.over || ""));
}
// ══ الراجل من ورا: (0,0) نص الرقبة. o: notag, tag{}, chain شد السلسلة 0..1, scar, over ══
function neckB(x, y, s, t, o) {
  o = o || {}; var g = "", i, c = o.chain == null ? 0 : o.chain;
  g += shape("M-112 96 C-190 150 -350 170 -420 330 L-470 1300 H470 L420 330 C350 170 190 150 112 96 Z", TEE, true, 5);
  var N = "M-104 -120 C-98 -40 -100 30 -124 110 C-60 170 60 170 124 110 C100 30 98 -40 104 -120 Z"; g += shape(N, SK1, false, 5) + clipD(N, '<path d="M104 -130 C70 -40 60 60 90 190 H200 V-130 Z" fill="' + SK2 + '" opacity=".55"/><path d="M-120 -130 H120 V-60 C60 -24 -60 -24 -120 -60 Z" fill="' + SK2 + '" opacity=".7"/>' + P_("M-20 -20 V70 M20 -20 V70", SK2, 5)) + P_("M-122 106 C-60 172 60 172 122 106", INK, 30) + P_("M-122 106 C-60 172 60 172 122 106", TEED, 21);
  [-1, 1].forEach(function (z) { g += shape("M" + z * 150 + " -250 C" + z * 196 + " -290 " + z * 208 + " -220 " + z * 184 + " -170 C" + z * 172 + " -140 " + z * 156 + " -146 " + z * 148 + " -170 Z", SK1, false, 5) + P_("M" + z * 168 + " -236 q" + z * 14 + " 20 " + z * 0 + " 50", SK3, 4); });
  var H = "M-158 -200 C-186 -400 -110 -490 0 -490 C110 -490 186 -400 158 -200 C150 -130 132 -100 112 -84 C90 -96 76 -78 54 -84 C30 -72 -30 -72 -54 -84 C-76 -78 -90 -96 -112 -84 C-132 -100 -150 -130 -158 -200 Z"; g += shape(H, HRT, false, 5) + clipD(H, [0, 1, 2, 3, 4, 5, 6, 7, 8].map(function (i) { var x0 = (i - 4) * 34; return P_("M" + f(x0 * 0.5) + " -440 C" + f(x0 * 1.1) + " -380 " + f(x0 * 1.15) + " -220 " + f(x0) + " -110", HRTL, 5, ' opacity=".7"'); }).join(""));
  if (o.scar) g += op(o.scar, shape("M52 20 C66 10 86 14 92 26 C86 40 62 42 52 20 Z", "#b8574a", false, 3.4) + P_("M60 14 l4 20 M72 12 l2 24 M83 15 l0 20", "#8a352c", 3.4));
  if (!o.notag) g += stg(96, 18, 0.46, t, o.tag || {});
  if (o.chain != null) { var ex = 112 + 46 * c, ey = 62 - 52 * c, P = []; for (i = 0; i <= 26; i++) { var k = i / 26, xx = lerp(-112, ex, k), yy = lerp(64, ey, k) + 54 * Math.sin(k * 3.1416) * (1 - 0.6 * c); P.push([xx, yy]); } if (c > 0) { P.push([ex + 40, ey - 30 * c]); P.push([ex + 110, ey - 70 * c]); } g += P_(smooth(P), INK, 15) + P_(smooth(P), "#e5b73a", 9) + P.map(function (q) { return circle(q[0], q[1], 6.4, "#f6d774", false, 2.6); }).join(""); }
  return G(x, y, s, g + (o.over || ""));
}
// ══ جسم كامل من قدام بشورت. sp = [رقبة، باط، صدر، فخد] قوة الإضاءة ══
function bodyT(t, sp) {
  var g = "", L = function (d, w) { return P_(d, INK, w + 9) ; }, C = function (d, w) { return P_(d, SK1, w); }, br = 3 * Math.sin(t * 1.8);
  var arms = ["M226 300 C190 370 168 430 152 520 C142 570 132 610 126 650", "M414 300 C450 370 472 430 488 520 C498 570 508 610 514 650"];
  arms.forEach(function (d) { g += L(d, 46) + C(d, 46); }); [[122, 676], [518, 676]].forEach(function (q, i) { g += E(q[0], q[1], 22, 34, SK1, 4.4) + P_("M" + (q[0] + (i ? -14 : 14)) + " " + (q[1] - 16) + " q" + (i ? -14 : 14) + " 16 " + (i ? -8 : 8) + " 32", INK, 4); });
  [-1, 1].forEach(function (z) { var c = function (v) { return f(320 + z * v); }; g += shape("M" + c(4) + " 590 L" + c(96) + " 570 C" + c(104) + " 680 " + c(84) + " 760 " + c(78) + " 810 C" + c(84) + " 870 " + c(66) + " 940 " + c(60) + " 990 L" + c(24) + " 990 C" + c(24) + " 930 " + c(18) + " 870 " + c(24) + " 810 C" + c(18) + " 740 " + c(6) + " 690 " + c(4) + " 590 Z", SK1, false, 4.6) + shape("M" + c(22) + " 984 H" + c(62) + " C" + c(76) + " 1000 " + c(92) + " 1014 " + c(88) + " 1024 H" + c(20) + " Z", SK1, false, 4.6) + P_("M" + c(34) + " 806 q" + z * 14 + " 10 " + z * 28 + " 0", SK3, 4); });
  var T0 = "M286 224 C282 262 236 264 208 284 C206 330 232 360 238 400 C242 460 236 510 226 580 H414 C404 510 398 460 402 400 C408 360 434 330 432 284 C404 264 358 262 354 224 Z"; g += shape(T0, SK1, false, 4.6) + clipD(T0, '<path d="M440 260 C380 300 400 480 380 600 H460 V260 Z" fill="' + SK2 + '" opacity=".45"/>') + P_("M244 388 C262 " + f(408 + br) + " 300 " + f(408 + br) + " 318 388 C340 " + f(408 + br) + " 378 " + f(408 + br) + " 396 388 M320 300 V384 M320 430 V520", SK3, 4.4) + circle(276, 362, 5, SK3, false, 0) + circle(364, 362, 5, SK3, false, 0) + E(320, 528, 4, 6, SK3, 0) + P_("M292 274 q14 12 24 10 M348 274 q-14 12 -24 10", SK3, 4);
  g += shape("M224 556 H416 C424 610 426 650 422 690 L332 694 L320 640 L308 694 L218 690 C214 650 216 610 224 556 Z", "#3f6f8c", true, 4.6) + P_("M224 574 H416", "#2c4f66", 9);
  g += headT(320, 160, 0.33, t, {});
  return g;
}
// الراس بس من manT (من غير جسم) عشان الجسم الكامل
function headT(x, y, s, t, o) { return clipD("M" + f(x - 260 * s) + " " + f(y - 320 * s) + " h" + f(520 * s) + " v" + f(526 * s) + " h" + f(-520 * s) + " Z", manT(x, y, s, t, Object.assign({ notag: 1 }, o || {}))); }
function spotL(x, y, r, t, k, nt) { if (k <= 0) return ""; k = clamp(k); var w = wrap(t * 0.9, 0, 1); return glowC(x, y, r * 1.5, "gR", k * 0.8) + op(k, '<circle cx="' + x + '" cy="' + y + '" r="' + f(r) + '" fill="none" stroke="' + INK + '" stroke-width="9"/><circle cx="' + x + '" cy="' + y + '" r="' + f(r) + '" fill="none" stroke="#ffd23f" stroke-width="5"/><circle cx="' + x + '" cy="' + y + '" r="' + f(r + 26 * w) + '" fill="none" stroke="' + ORANGE + '" stroke-width="4" opacity="' + f(1 - w) + '"/>') + (nt ? "" : stg(x - 12, y - 8, 0.17 * pop(k), t, {})); }
// راس وكتاف صغيرة لزحمة الناس
function bustS(x, y, s, i, t) { var sk = ["#f0c09c", "#d99a70", "#f6d2b2", "#b97a50"][i % 4], hr = ["#29211e", "#6b4226", "#9a9994", "#4a2f22"][(i * 3 + 1) % 4], sh = ["#5d7d5a", "#b5583a", "#4f7aa0", "#8c4257", "#d9973a", "#6a5a8c"][i % 6], fm = i % 3 === 1, g = ""; if (fm) g += shape("M-56 -20 C-70 -100 70 -100 56 -20 L62 66 H-62 Z", hr, false, 4); g += shape("M-84 130 C-84 70 -40 60 -18 54 H18 C40 60 84 70 84 130 Z", sh, true, 4) + shape("M-18 24 V58 C-8 72 8 72 18 58 V24 Z", sk, false, 3.6) + E(0, -14, 44, 52, sk, 4) + (fm ? shape("M-46 -14 C-50 -84 50 -84 46 -14 C36 -44 10 -50 -8 -50 C-26 -46 -40 -34 -46 -14 Z", hr, false, 3.6) : shape("M-46 -18 C-54 -88 54 -88 46 -18 C38 -44 -38 -44 -46 -18 Z", hr, false, 3.6)) + circle(-16, -12, 4.4, INK, false, 0) + circle(16, -12, 4.4, INK, false, 0) + P_("M-12 14 q12 9 24 0", INK, 3.6); return G(x, y + 4 * Math.sin(t * 2 + i), s, g); }
// ══ أدوات ══
function razorS(x, y, s, rot) { return G(x, y, s, shape("M-20 60 L20 60 L26 330 C26 356 -26 356 -26 330 Z", "#3f7fa8", true, 4.6) + P_("M-8 90 V310", "#a9d0e4", 8) + shape("M-30 30 H30 L20 66 H-20 Z", "#8c98a2", false, 4.4) + R(-78, -16, 156, 50, "#dfe6ea", 4.6, 10) + P_("M-66 -2 H66 M-66 10 H66 M-66 22 H66", "#8b99a3", 4), rot); }
function gauze(x, y, s, bl) { var g = R(-96, -80, 192, 160, "#fffdf7", 4.6, 12), i; for (i = -3; i <= 3; i++) g += P_("M" + i * 25 + " -74 V74", "#d5dcdc", 3) + (Math.abs(i) < 3 ? P_("M-90 " + i * 27 + " H90", "#d5dcdc", 3) : ""); return G(x, y, s, g + (bl ? E(-10, 4, 40 * bl, 30 * bl, "#d8342f", 0, ' opacity=".75"') : "")); }
function bottle(x, y, s, t) { return G(x, y, s, shape("M-26 -128 H26 V-84 C66 -70 70 -40 70 -10 V110 C70 128 -70 128 -70 110 V-10 C-70 -40 -66 -70 -26 -84 Z", "#a8603a", true, 4.8) + R(-34, -160, 68, 42, "#3a3330", 4.6, 7) + R(-62, -20, 124, 98, "#fff3d0", 4, 5) + shape("M0 -10 L40 62 H-40 Z", "#f2b32a", false, 4) + P_("M0 14 V38", INK, 8) + circle(0, 50, 4.6, INK, false, 0) + P_("M-54 -20 V90", "#d79468", 6)); }
function spool(x, y, s) { return G(x, y, s, R(-50, -70, 100, 20, "#c99a62", 4.4, 5) + R(-36, -50, 72, 100, "#d8392e", 4.4) + [0, 1, 2, 3, 4, 5].map(function (i) { return P_("M-34 " + (-40 + i * 16) + " L34 " + (-34 + i * 16), "#8f1f18", 4); }).join("") + R(-50, 50, 100, 20, "#c99a62", 4.4, 5)); }
function cake(x, y, s, t) { var fl = function (a) { return G(a, -150, 1, shape("M0 -26 C14 -6 12 8 0 10 C-12 8 -14 -6 0 -26 Z", "#ffb52e", false, 3), 6 * Math.sin(t * 9 + a)); }; return G(x, y, s, E(0, 82, 128, 20, "#e9eef0", 4) + shape("M-104 -20 V76 C-60 94 60 94 104 76 V-20 Z", "#a8633c", true, 4.4) + shape("M-108 -26 C-60 -48 60 -48 108 -26 V6 C96 30 84 0 66 14 C50 34 34 2 14 16 C-4 36 -22 4 -40 14 C-58 32 -72 0 -88 12 C-100 20 -108 10 -108 -26 Z", "#fbe3ea", false, 4.4) + T("٥٠", 0, -52, 84, "#d94f74", 900) + R(-60, -138, 12, 34, "#8fb0cf", 3, 3) + R(48, -138, 12, 34, "#8fb0cf", 3, 3) + fl(-54) + fl(54)); }
function scaleB(x, y, s, t, k) { var a = lerp(-60, 52, ease(k)) + 3 * Math.sin(t * 5); return G(x, y, s, R(-112, -96, 224, 196, "#4c9a86", 5, 26) + '<rect x="-112" y="-96" width="224" height="196" rx="26" fill="url(#hatch)"/>' + circle(0, -6, 72, WHT, false, 4.6) + [-60, -30, 0, 30, 60].map(function (z) { return '<g transform="translate(0 -6) rotate(' + z + ')">' + P_("M0 -64 V-50", z > 30 ? RED_ : INK, 6) + '</g>'; }).join("") + '<g transform="translate(0 -6) rotate(' + f(a) + ')">' + P_("M0 14 V-50", RED_, 7) + '</g>' + circle(0, -6, 9, INK, false, 0)); }
function preg(x, y, s, t) { var b = 2 * Math.sin(t * 2); return G(x, y, s, shape("M-30 -120 C-60 -130 -62 -70 -50 -30 L-20 -40 Z", "#3a2619", false, 4) + shape("M-34 -44 C-56 -20 -52 40 -50 130 H40 C44 100 " + f(84 + b) + " 90 " + f(84 + b) + " 42 C" + f(82 + b) + " 4 40 2 28 -12 C26 -30 16 -40 4 -46 Z", "#c9657c", true, 4.6) + shape("M-20 -66 L-22 -42 C-10 -34 2 -36 6 -44 L4 -66 Z", SK1, false, 4) + E(-2, -96, 30, 35, SK1, 4.4) + shape("M26 -106 C22 -150 -46 -148 -38 -76 C-30 -80 -26 -96 -20 -110 C-4 -106 14 -106 26 -106 Z", "#3a2619", false, 4) + circle(14, -94, 4, INK, false, 0) + P_("M10 -78 q8 4 12 -1", INK, 3.4) + P_("M-22 -14 C-34 20 -8 44 46 40", INK, 27) + P_("M-22 -14 C-34 20 -8 44 46 40", SK1, 18) + heart(52, 66 + b, 0.7, "#fff")); }
function gluc(x, y, s, t) { var v = Math.sin(t * 5) > 0; return G(x, y, s, R(-64, -100, 128, 176, "#4f7aa0", 5, 24) + '<rect x="-64" y="-100" width="128" height="176" rx="24" fill="url(#hatch)"/>' + R(-46, -78, 92, 68, "#dfeee0", 4, 8) + T("سكر", 0, -50, 26, INK, 900) + T(v ? "↑↑" : "↑", 0, -20, 32, RED_, 900) + circle(0, 34, 20, WHT, false, 4) + R(-12, 76, 24, 40, WHT, 4, 3) + dropS(0, 128, 0.8, "#d1282c")); }
function tileW(t) { var g = plainW("#bfdde0"), i, j; for (i = 0; i < 8; i++) for (j = 0; j < 9; j++) g += R(-60 + i * 120, -80 + j * 120, 114, 114, (i + j) % 3 ? "#cfe7e8" : "#dcefef", 2, 6); return g; }
function clinW(t) { return labW(t) + shape("M300 200 h40 v40 h40 v40 h-40 v40 h-40 v-40 h-40 v-40 h40 Z", OLIVE, false, 4); }
// كارت دايرة بعنوان
function rnd(x, y, r, k, inner, bg, tx, col, sz) { return pbub(x, y, k, lens(0, 0, r, inner, bg) + (tx ? tag(tx, 0, r + 46, 1, col, sz || 36) : "")); }
// نقطة رسم على حرف جلد مصغّر جوه عدسة
function mskin(r) { return '<path d="M-400 -400 H-30 C-22 -100 -38 100 -30 400 H-400 Z" fill="' + SK1 + '" stroke="' + INK + '" stroke-width="5"/>' + P_("M-90 -60 q12 -14 6 -38 M-110 60 q12 -14 6 -38 M-70 90 q12 -14 6 -38", "#4a342a", 4); }
function arrY(d, col) { return P_(d, INK, 21) + P_(d, col || "#ffd23f", 13); }
// كارت كلمة أوسع شوية للحروف العريضة
function tag(text, x, y, k, col, sz, fill) { k = pop(k); if (k <= 0) return ""; sz = sz || 30; var w = text.length * sz * 0.55 + (text.match(/[شسصض]/g) || []).length * sz * 0.38 + (text.match(/[خمقط]/g) || []).length * sz * 0.16 + 46; return G(x, y, k, card(-w / 2, -sz * 0.9, w, sz * 1.8, fill) + T(text, 0, sz * 0.38, sz, col || INK, 800)); }
