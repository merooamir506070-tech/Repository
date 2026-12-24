SHIRT = SWT;   // كم الإيد وهدوم الوش من قدام
// كتم العطسة: مشهد لكل سطر (0 لـ18). العالم 640×1045، والكاميرا [x, y, zoom] والنص (320, 522).
// رسومات مشتركة: قطاع الراس headSec() (سطور 1–4، 10، 15)، قطاع الودن earSec() (5–7)، الوش من قدام faceF() (8–9)، العربية carIn() (11–12).
function badge(n, x, y, k) { return pbub(x, y, k, circle(0, 0, 38, "#f8f2e4", false, 3.4) + T(n, 0, 15, 44, HOT, 900)); }
function palm(x, y, s, t) { var g = "", F = [[-34, -34, -14], [-12, -46, -4], [12, -44, 5], [34, -32, 15]]; F.forEach(function (q) { g += G(q[0], q[1] + 24, 1, R(-10, -58, 20, 70, SKINB, 2.6, 10), q[2]); }); g += G(-44, 26, 1, R(-11, -48, 22, 62, SKINB, 2.6, 11), -52) + shape("M-46 -14 C-50 30 -36 60 -22 70 L-22 96 L24 96 L24 70 C44 56 50 20 46 -14 C20 -24 -20 -24 -46 -14 Z", SKINB, false, 2.6) + R(-40, -16, 80, 30, SKINB, 0.01, 10).replace('stroke="' + INK, 'stroke="none') + '<path d="M-30 20 Q0 2 34 14 M-26 30 Q-4 34 0 62" stroke="#b9785e" stroke-width="2.4" fill="none"/>'; return G(x, y, s, g); }
zizoAt = function (x, y, P, o) { o = o || {}; o.who = "sn"; return person(x, y, MS, P, o); };
var AIRB = "#5b93b8", HOT = "#d8453a", GUM = "#b9c26a", RED2 = "#e0604f";
// طريق الهوا من القصبة للمناخير
var P_OUT = [[30, 430], [14, 264], [-30, 222], [-46, 180], [-44, 90], [-30, 48], [20, 58], [90, 62], [150, 60], [206, 60]];
function onH(inner) { return '<g transform="translate(' + f(SEC.x) + ' ' + f(SEC.y) + ') scale(' + f(SEC.s) + ') rotate(' + f(SEC.rot || 0) + ' ' + PIV[0] + ' ' + PIV[1] + ')">' + inner + '</g>'; }
function strokeP(P, w, col, o, ex) { return '<path d="' + smooth(P) + '" stroke="' + col + '" stroke-width="' + f(w) + '" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="' + f(o) + '"' + (ex || "") + '/>'; }
// هوا مضغوط: المجرى بينور أحمر وبينبض، والأسهم رايحة جاية
function hotAir(t, k, wide) { if (k <= 0) return ""; var p = 0.5 + 0.5 * Math.sin(t * 9); return op(k, strokeP(P_OUT, (wide || 24) + 5 * p, HOT, 0.38 + 0.2 * p) + strokeP(P_OUT, 9, "#fff", 0.55, ' stroke-dasharray="16 22" stroke-dashoffset="' + f(26 * Math.sin(t * 7)) + '"')); }
function airOut(t, k, sp) { return k <= 0 ? "" : op(k, strokeP(P_OUT, 22, AIRB, 0.35) + strokeP(P_OUT, 7, AIRB, 0.95, ' stroke-dasharray="26 18" stroke-dashoffset="' + f(-t * (sp || 220)) + '"')); }
// رذاذ: مخروط نقط من (x, y) في اتجاه a
function spray(x, y, a, len, k, t, n) { if (k <= 0) return ""; var g = ""; n = n || 16; for (var i = 0; i < n; i++) { var p = (t * 1.5 + hash(i)) % 1, b = (a + (hash(i + 30) - 0.5) * 46) * Math.PI / 180; g += op(k * (1 - p), circle(x + Math.cos(b) * len * p, y + Math.sin(b) * len * p + 30 * p * p, 2.6 + 3.4 * hash(i + 9), "#a9cfe0", false, 1.2)); } return g; }
function pain(x, y, r, t, k) { if (k <= 0) return ""; var g = ""; for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4 + 0.2, q = 1 + 0.18 * Math.sin(t * 10 + i); g += line(x + Math.cos(a) * r * 0.75, y + Math.sin(a) * r * 0.75, x + Math.cos(a) * r * 1.25 * q, y + Math.sin(a) * r * 1.25 * q, HOT, 5); } return op(k, circle(x, y, r * 0.7, "url(#glowO)", false, 0.01) + g); }
// عداد نص دايرة. v: 0..1
function dial(x, y, r, v, big, small, t, col) {
  var g = card(-r - 26, -r - 26, 2 * r + 52, r + 126), a = function (q) { return Math.PI + q * Math.PI; }, C = [OLIVE, "#d9a43a", ORANGE, HOT];
  for (var i = 0; i < 4; i++) { var a0 = a(i / 4), a1 = a((i + 1) / 4); g += '<path d="M' + f(Math.cos(a0) * r) + ' ' + f(Math.sin(a0) * r) + ' A' + r + ' ' + r + ' 0 0 1 ' + f(Math.cos(a1) * r) + ' ' + f(Math.sin(a1) * r) + '" stroke="' + C[i] + '" stroke-width="20" fill="none"/>'; }
  for (i = 0; i <= 8; i++) { var b = a(i / 8); g += line(Math.cos(b) * (r - 14), Math.sin(b) * (r - 14), Math.cos(b) * (r - 26), Math.sin(b) * (r - 26), INK, 2.6); }
  var q = a(clamp(v) + 0.012 * Math.sin(t * 25)); g += line(0, 0, Math.cos(q) * (r - 20), Math.sin(q) * (r - 20), INK, 7) + circle(0, 0, 11, INK, false, 0);
  return G(x, y, 1, g + T(big, 0, 56, 46, col || ORANGE, 900) + T(small, 0, 86, 21, INK, 800));
}

// ══ قطاع الودن: صوان وقناة من الشمال، الطبلة، الودن الوسطى، والقناة نازلة للزور ══
// o: {air (0..1), bulge, tear, muc (0..1), red}
var EUS = [[590, 900], [520, 800], [462, 690], [420, 600], [386, 548]];
function earSec(t, o) {
  var g = R(-600, -600, 1840, 2400, "#f0cfb6", 0) + '<rect x="-600" y="-600" width="1840" height="2400" fill="url(#hatch)" opacity=".22"/>';
  g += shape("M150 210 C330 180 640 200 900 200 L900 1400 L300 1400 C260 1000 200 760 150 700 Z", "#eadfc6", true, 2.4);   // العضم
  for (var i = 0; i < 26; i++) g += circle(300 + hash(i) * 330, 230 + hash(i + 40) * 110, 5 + hash(i + 5) * 8, "#f7f0dd", false, 1.2);
  g += shape("M-600 -600 L70 -600 L70 250 C20 260 -6 330 20 400 L30 1700 L-600 1700 Z", PAPER, false, 0.01);
  g += shape("M70 250 C-10 200 -40 330 -4 430 C10 500 -30 560 10 660 C40 720 100 690 96 610 C94 560 110 548 130 540 L130 424 C96 410 110 270 70 250 Z", SKINF, true, 3);   // الصوان
  g += '<path d="M62 292 C22 290 14 360 40 410 M36 560 C30 610 50 650 70 640" stroke="' + INK + '" stroke-width="2.4" fill="none" opacity=".6"/>';
  g += shape("M96 432 C150 420 200 428 262 420 L262 548 C200 540 150 552 96 536 Z", "#f7e2d0", false, 2.6);   // القناة
  // الودن الوسطى والقناة للزور
  g += strokeP(EUS, 60, INK, 1) + strokeP(EUS, 53, o.red ? "#eb9c8c" : "#f0b5a6", 1);
  g += shape("M660 830 C590 830 530 860 520 930 L520 1500 L900 1500 L900 830 Z", "#e7a198", true, 2.6);
  var cav = "M262 404 C300 372 400 380 424 440 C440 500 430 560 396 576 C350 592 290 586 262 566 Z";
  g += shape(cav, o.red ? "#f0a090" : "#f9e7da", false, 3);
  if (o.muc) g += clipD(cav, R(240, 600 - 190 * o.muc, 220, 260, GUM, 0) + '<path d="M240 ' + f(600 - 190 * o.muc) + ' q28 ' + f(9 * Math.sin(t * 4)) + ' 56 0 t56 0 t56 0 t56 0" stroke="#8a9440" stroke-width="4" fill="none"/>');
  // القوقعة
  g += circle(520, 440, 62, "#dcc6e0", true, 2.8) + '<path d="M520 440 m0 0 c10 -10 24 4 12 16 c-16 16 -44 0 -38 -24 c8 -30 56 -34 66 2 c6 34 -30 56 -58 42" stroke="' + INK + '" stroke-width="3" fill="none"/>';
  // العضمات
  var b = 46 * (o.bulge || 0) + 2.5 * Math.sin(t * 20) * (o.bulge ? 1 : 0.3), tr = o.tear || 0;
  g += G(-b * 0.55, 0, 1, shape("M270 486 L300 430 C308 414 330 416 326 436 L284 498 Z", BONE, false, 2.4) + shape("M322 428 C342 420 356 436 348 450 L372 476 L362 484 L330 452 Z", BONE, false, 2.4)) + '<path d="M' + f(362 - b * 0.4) + ' 482 L420 452 M' + f(362 - b * 0.4) + ' 482 L424 494" stroke="' + INK + '" stroke-width="7"/><path d="M' + f(362 - b * 0.4) + ' 482 L420 452 M' + f(362 - b * 0.4) + ' 482 L424 494" stroke="' + BONE + '" stroke-width="3.4"/>' + R(420, 444, 9, 56, BONE, 2, 3);
  // الطبلة
  var dr = function (y0, y1, x0, x1) { return '<path d="M262 ' + y0 + ' Q' + f(x0) + ' ' + f((y0 + y1) / 2) + ' ' + f(x1) + ' ' + y1 + '" stroke="' + INK + '" stroke-width="15" fill="none" stroke-linecap="round"/><path d="M262 ' + y0 + ' Q' + f(x0) + ' ' + f((y0 + y1) / 2) + ' ' + f(x1) + ' ' + y1 + '" stroke="' + (o.red || o.bulge ? "#dd6a5a" : "#d9958a") + '" stroke-width="9" fill="none" stroke-linecap="round"/>'; };
  if (tr > 0) { var x = 262 - b * 0.9; g += dr(420, 474 - 14 * tr, 262 - b * 0.7, x) + dr(548, 494 + 14 * tr, 262 - b * 0.7, x) + wind(t, 110, 456, 120, 50, 5, HOT) + star(238 - b, 484, 26 * tr, "#f2c14e", t * 1.5); }
  else g += '<path d="M262 420 Q' + f(262 - b * 2) + ' 484 262 548" stroke="' + INK + '" stroke-width="15" fill="none" stroke-linecap="round"/><path d="M262 420 Q' + f(262 - b * 2) + ' 484 262 548" stroke="' + (o.red || o.bulge ? "#dd6a5a" : "#d9958a") + '" stroke-width="9" fill="none" stroke-linecap="round"/>';
  if (o.air) g += op(o.air, strokeP(EUS, 34, HOT, 0.3 + 0.1 * Math.sin(t * 8)) + strokeP(partPts(EUS, o.air), 9, HOT, 0.95, ' stroke-dasharray="22 16" stroke-dashoffset="' + f(-t * 120) + '"') + (o.air > 0.95 ? arrow(392, 552, 306, 492, HOT, 9, 1) : ""));
  if (o.push) for (i = 0; i < 6; i++) { var p = (t * 0.3 + i / 6) % 1, q = along(EUS, p); g += op(o.push, i % 2 ? E(q[0], q[1], 15, 11, GUM, 2) : germ(q[0], q[1], 11, t, VIR)); }
  return g;
}

// ══ وش الشخصية من قدام ══ o: {sin (0..1 الجيوب باينة), inf (0..1 التهاب), eye (0..1 شعيرة العين), nose (0..1), up (العدوى طالعة)}
var SINS = [["M286 330 C262 318 236 336 240 366 C246 386 284 384 300 372 C306 352 300 336 286 330 Z", 270, 354], ["M354 330 C378 318 404 336 400 366 C394 386 356 384 340 372 C334 352 340 336 354 330 Z", 370, 354], ["M282 520 C240 500 206 510 204 540 C206 580 236 604 266 596 C286 580 290 548 282 520 Z", 244, 552], ["M358 520 C400 500 434 510 436 540 C434 580 404 604 374 596 C354 580 350 548 358 520 Z", 396, 552]];
function faceF(t, o) {
  o = o || {}; var g = shape("M250 700 L250 800 C190 830 60 840 20 940 L-20 1500 L660 1500 L620 940 C580 840 450 830 390 800 L390 700 Z", SKINF, true, 3) + shape("M236 806 C160 832 56 846 16 940 L-40 1500 L680 1500 L624 940 C584 846 480 832 404 806 C380 870 260 870 236 806 Z", SHIRT, true, 3);
  g += E(150, 500, 26, 48, SKINF, 3) + E(490, 500, 26, 48, SKINF, 3);
  g += shape("M320 240 C440 240 482 330 480 470 C478 610 410 740 320 744 C230 740 162 610 160 470 C158 330 200 240 320 240 Z", SKINF, false, 3.2);
  g += shape("M170 560 C176 660 250 742 320 746 C390 742 464 660 470 560 C450 630 420 650 372 640 C340 628 300 628 268 640 C220 650 190 630 170 560 Z", HAIRN, false, 0.01).replace("<path", '<path opacity=".22"');
  g += shape("M156 470 C128 350 160 240 236 214 C290 150 440 150 476 226 C520 280 506 400 484 470 C476 420 474 390 462 356 C420 350 380 320 352 288 C320 330 240 340 186 356 C170 390 164 430 156 470 Z", HAIRN, false, 3) + '<path d="M250 230 C310 190 400 190 450 240 M210 290 C260 240 330 230 380 250 M400 300 C430 310 450 320 466 340" stroke="#4e2c17" stroke-width="4" fill="none" stroke-linecap="round"/>';
  [250, 390].forEach(function (x, i) {
    var bl = (t % 3.4) < 0.12 && !o.eye ? 0.15 : 1; g += E(x, 456, 34, 19 * bl, "#fff", 2.6) + (bl > 0.5 ? circle(x + 3 * Math.sin(t), 456, 12, "#5a3d28", false, 2) + circle(x + 3 * Math.sin(t) + 4, 452, 3.4, "#fff", false, 0.01) : "");
    g += '<path d="M' + (x - 36) + ' ' + (416 - (i ? 0 : 0)) + ' Q' + x + ' 398 ' + (x + 36) + ' 416" stroke="' + HAIRN + '" stroke-width="10" fill="none" stroke-linecap="round"/>';
  });
  if (o.sin) SINS.forEach(function (S, i) { var inf = clamp((o.inf || 0) * 1.5 - i * 0.12); g += op(o.sin, shape(S[0], inf > 0 ? RED2 : "#f7efe2", false, 3) + (inf > 0 ? op(1 - inf, shape(S[0], "#f7efe2", false, 3)) + clipD(S[0], R(S[1] - 60, S[2] + 48 - 70 * inf, 120, 90, GUM, 0)) + pain(S[1], S[2], 40, t, inf * 0.5) : "")); });
  g += '<path d="M300 470 C296 520 280 548 276 566 C274 588 298 590 306 584 Q320 596 334 584 C342 590 366 588 364 566 C360 548 344 520 340 470" stroke="' + INK + '" stroke-width="3" fill="' + SKINS + '" fill-opacity=".35"/>' + E(301, 580, 8, 5, "#7a3a33", 0.01) + E(339, 580, 8, 5, "#7a3a33", 0.01);
  g += '<path d="M276 656 Q320 ' + (o.sad ? 640 : 670) + ' 364 656" stroke="#8a4a40" stroke-width="5" fill="none" stroke-linecap="round"/>';
  if (o.up) for (var i = 0; i < 8; i++) { var S = SINS[i % 4], p = (t * 0.5 + i / 8) % 1, e = ease(p); g += op(o.up * Math.sin(p * 3.14), germ(lerp(i % 2 ? 338 : 302, S[1], e), lerp(584, S[2], e), 10, t, VIR)); }
  if (o.nose) g += op(o.nose, circle(301, 562, 34, "url(#glowO)", false, 0.01) + '<path d="M286 560 q10 -12 18 -2 t16 -4 M296 574 q8 -14 14 -26" stroke="' + BLD + '" stroke-width="3" fill="none"/>' + drips(301, 586, t, o.nose, 2, 60, 0.9));
  return g;
}
// عين مكبّرة بشعيرات
function eyeBig(t, k) {
  var d = "M-190 0 Q0 -140 190 0 Q0 130 -190 0 Z", g = R(-300, -300, 600, 600, SKINF, 0) + shape(d, "#fffaf2", false, 4), v = "";
  for (var i = 0; i < 9; i++) { var y = -50 + i * 13, x0 = i % 2 ? 180 : -180, x1 = i % 2 ? 78 : -78; v += '<path d="M' + x0 + ' ' + (y * 0.3) + ' C' + x0 * 0.8 + ' ' + (y - 8) + ' ' + x1 * 1.3 + ' ' + (y + 12) + ' ' + x1 + ' ' + y + '" stroke="' + VESS + '" stroke-width="2.6" fill="none"/>'; }
  if (k > 0) v += shape("M-150 6 C-140 -40 -96 -54 -72 -30 C-60 0 -70 40 -104 40 C-130 38 -150 30 -150 6 Z", BLD, false, 0.01).replace("<path", '<path opacity="' + f(k * 0.85) + '"') + star(-108, -4, 30 * k * (1 + 0.1 * Math.sin(t * 9)), "#f2c14e", t);
  return g + clipD(d, v) + circle(6 + 4 * Math.sin(t * 1.4), -4, 58, "#7a5236", true, 3) + circle(6 + 4 * Math.sin(t * 1.4), -4, 27, "#1f1a18", false, 0.01) + circle(24, -26, 10, "#fff", false, 0.01) + '<path d="M-200 -46 Q0 -196 200 -46" stroke="' + HAIRN + '" stroke-width="7" fill="none"/>';
}

// ══ العربية من جوه (باب مفتوح في الرسم)، والشارع بيجري ══ السواق راجل تاني (nw)
var CHX = 270, CHY = 660;
function street(t, sp, uk) {
  var s = paper() + R(-600, -600, 1840, 1400, "#dfe9ea", 0) + '<rect x="-600" y="-600" width="1840" height="1400" fill="url(#hatch)" opacity=".12"/>', C = ["#c97b5e", "#d8c09a", "#a9b89a", "#c9a58f"];
  for (var i = 0; i < 9; i++) { var w = 170, x = wrap(i * w - t * sp * 0.4, -400, -400 + 9 * w), h = 230 + hash(i) * 150; s += R(x, 760 - h, w - 6, h, C[i % 4], 2.4, 2) + '<path d="M' + f(x - 4) + ' ' + f(760 - h) + ' l' + (w / 2) + ' -60 l' + (w / 2) + ' 60 Z" fill="#8a6a58" stroke="' + INK + '" stroke-width="2.4"/>'; for (var j = 0; j < 4; j++) s += R(x + 28 + (j % 2) * 70, 784 - h + Math.floor(j / 2) * 84, 38, 50, "#f3e6c0", 2, 2); }
  if (uk) { var px = wrap(560 - t * sp * 0.7, -300, 1100); s += R(px, 560, 78, 220, "#c0392b", 3, 6) + R(px + 10, 594, 58, 150, "#dcebee", 2, 2) + line(px + 39, 594, px + 39, 744, "#c0392b", 4) + [0, 1, 2].map(function (q) { return line(px + 10, 630 + q * 38, px + 68, 630 + q * 38, "#c0392b", 4); }).join("") + R(px - 6, 548, 90, 14, "#a8302a", 2.4, 3); }
  s += R(-600, 760, 1840, 40, "#cfc6b4", 2) + R(-600, 800, 1840, 900, "#8d8b88", 0) + '<rect x="-600" y="800" width="1840" height="900" fill="url(#hatch)" opacity=".4"/>';
  for (i = 0; i < 10; i++) s += R(wrap(i * 180 - t * sp, -500, 1300), 960, 100, 12, "#f4efe0", 0, 3);
  return s;
}
function wheelC(x, y, r, t, sp) { var g = circle(0, 0, r, "#2b2a2a", false, 3) + circle(0, 0, r * 0.58, "#c9ccd0", false, 2.4); for (var i = 0; i < 5; i++) { var a = i * 1.2566; g += line(0, 0, Math.cos(a) * r * 0.52, Math.sin(a) * r * 0.52, INK, 5); } return G(x, y, 1, g, t * sp); }
function carIn(t, P, o) {
  o = o || {}; var b = Math.sin(t * 13) * 1.6, col = "#4d8a86", g = "";
  g += shape("M-40 700 C-46 610 -10 590 40 584 L130 430 C150 400 180 392 230 390 L380 392 C430 396 452 420 474 452 L548 574 C640 584 700 606 706 660 L706 800 L-40 800 Z", col, true, 3.4);
  g += shape("M84 580 L160 446 C172 428 190 424 230 422 L380 424 C410 428 426 438 440 460 L510 580 L510 770 L110 770 Z", "#efe6d2", false, 3);
  g += shape("M84 580 L160 446 C172 428 190 424 230 422 L380 424 C410 428 426 438 440 460 L510 580 Z", "#d5e8ee", false, 2.4);
  g += shape("M186 520 C164 520 164 560 172 700 L196 760 L372 760 L372 712 L236 706 C222 640 222 520 206 518 Z", "#6f6256", true, 2.6) + R(176, 470, 34, 50, "#6f6256", 2.4, 12);   // الكرسي
  g += shape("M510 588 L440 600 C426 620 430 660 450 690 L510 700 Z", "#4a4440", false, 2.4);   // التابلوه
  g += person(CHX, CHY + 30, 2.05, P, { who: "nw", eyes: o.eyes, mouth: o.mouth });
  g += '<path d="M' + (CHX - 14) + ' ' + (CHY - 100) + ' L' + (CHX + 24) + ' ' + (CHY + 20) + '" stroke="' + INK + '" stroke-width="13"/><path d="M' + (CHX - 14) + ' ' + (CHY - 100) + ' L' + (CHX + 24) + ' ' + (CHY + 20) + '" stroke="#4a4f58" stroke-width="9"/>';   // الحزام
  g += '<path d="M446 640 L404 612" stroke="' + INK + '" stroke-width="8"/>' + '<ellipse cx="398" cy="608" rx="12" ry="46" transform="rotate(-24 398 608)" fill="none" stroke="' + INK + '" stroke-width="10"/>';
  g += shape("M110 716 L510 716 L510 800 L110 800 Z", col, true, 3) + line(130, 738, 180, 738, INK, 6);
  g += E(690, 670, 14, 22, "#f7e6a0", 2.4) + R(-46, 650, 14, 40, HOT, 2, 4);
  return G(0, b, 1, g) + wheelC(70, 806, 62, t, 420) + wheelC(590, 806, 62, t, 420);
}
POSE.DRIVE = { tr: -94, th1: -4, sh1: 62, th2: -2, sh2: 66, ua1: 48, fa1: -8, ua2: 40, fa2: -4, hd: 0 };
function toNeck(P, k) { var J = joints(P), n = [J.N[0] + 4, J.N[1] + 1], Q = reach(P, n), D2 = dir(joints(Q) ? Q.fa1 : 0); Q = reach(P, [n[0] - D2[0] * 5, n[1] - D2[1] * 5]); return lerpPose(P, Q, k); }
// العربية الصغيرة من بره (تشبيه)
function carOut(x, y, s, t) { return G(x, y, s, shape("M-150 0 C-154 -40 -130 -52 -96 -56 L-50 -104 C-40 -112 -30 -114 -10 -114 L50 -112 C70 -110 80 -100 104 -58 C140 -52 156 -40 156 0 Z", "#d0674a", true, 3) + shape("M-78 -58 L-42 -96 L-6 -98 L-6 -58 Z M6 -58 L6 -98 L46 -96 C60 -94 66 -84 80 -58 Z", "#d5e8ee", false, 2.4) + E(150, -30, 6, 10, "#f7e6a0", 2) + wheelC(-84, 2, 28, t, 700) + wheelC(92, 2, 28, t, 700)); }
function tissue(x, y, s, rot) { return G(x, y, s, shape("M-22 14 C-30 -6 -18 -26 0 -24 C14 -32 30 -14 24 2 C32 16 14 28 2 20 C-8 28 -20 24 -22 14 Z", "#fdfcf6", false, 2.2) + '<path d="M-10 -10 C-4 0 -8 8 -2 14 M8 -14 C4 -4 12 2 8 10" stroke="#b9b4a6" stroke-width="1.8" fill="none"/>', rot || 0); }
function bin(x, k) { return R(x - 46, FY - 116, 92, 116, "#7f8f98", 2.8, 6) + [0, 1, 2].map(function (i) { return line(x - 24 + i * 24, FY - 98, x - 22 + i * 22, FY - 14, INK, 2.4); }).join("") + G(x - 50, FY - 118, 1, R(0, -10, 104, 14, "#66757d", 2.6, 5), -62 * k); }
function faceW(x, y, P) { return W(x, y, MS, headLocal(P, [16, 5])); }

// ══════════════ المشاهد ══════════════
// 0: أوعى تكتم العطسة تاني!
shot(0, camMove([390, 520, 1.3], [400, 500, 1.55]), function (u, d, t) {
  var k = ease((u - 0.1) / 0.35), P = toNose(POSE.STAND, k), j = Math.sin(t * 38) * 3 * k;
  var s = liv(t, { noClock: 1 }) + zizoAt(ZX + j, ZHY, P, { eyes: k > 0.5 ? 0 : 1 }), n = faceW(ZX, ZHY, P);
  s += pain(n[0] - 34, n[1] - 26, 78, t, k * 0.8) + crossMark(530, 420, 1.3, (u - 0.7) / 0.3);
  return s;
});
// 1: بتحبس قوة اندفاع هوا، سرعته لحد ٥٧ كم/ساعة
shot(1, camMove([330, 560, 1.0], [330, 580, 1.04]), function (u, d, t) {
  var s = paper() + sec({ x: 225, y: 630, pinch: { at: "soft", k: 1 } }, t) + onH(hotAir(t, ease((u - 0.3) / 0.5), 20));
  var v = ease((u - 2.0) / 1.8); s += pbub(1, 1, 1, "") + G(480, 285, pop((u - 1.7) / 0.4), dial(0, 0, 104, v * 0.95, ar(Math.round(57 * v)), "كم/ساعة", t, HOT));
  s += tag("محبوس!", 420, 960, (u - 0.8) / 0.4, HOT, 30);
  return s;
});
// 2: زي سرعة عربية في الشارع… بس جوه راسك
shot(2, function (u) { var k = ease((u - 1.7) / 0.7); return [320, lerp(700, 480, k), lerp(1.05, 1.06, k)]; }, function (u, d, t) {
  var k = ease((u - 1.6) / 0.6), s = street(t, 620, 0) + G(0, 0, 1, carOut(300 + 14 * Math.sin(t * 3), 900, 1.45, t)) + op(1 - k, wind(t, 0, 760, 160, 110, 5, "#fff"));
  s += op(1 - k, numBox("٥٧ كم/ساعة", 320, 560, (u - 0.3) / 0.4, 26));
  if (k > 0) {
    s += op(k, paper() + sec({ x: 250, y: 520, pinch: { at: "soft", k: 1 } }, t) + onH(hotAir(t, 1, 34)));
    for (var i = 0; i < 2; i++) { var p = wrap(t * 0.7 + i * 0.5, 0, 1), a = along(P_OUT, p), b = along(P_OUT, Math.min(1, p + 0.03)), q = SP(a[0], a[1]), r = SP(b[0], b[1]); s += op(k * Math.min(1, 8 * p, 8 * (1 - p)), G(q[0], q[1], 1, G(0, 12, 0.32, carOut(0, 0, 1, t)), Math.atan2(r[1] - q[1], r[0] - q[0]) * 180 / Math.PI)); }
    s += tag("جوه راسك!", 460, 250, (u - 2.1) / 0.4, HOT, 30);
  }
  return s;
});
// 3: ضغط عالي، يزيد لحد عشرين ضعف
shot(3, camMove([330, 560, 1.0], [330, 570, 1.06]), function (u, d, t) {
  var v = ease((u - 0.8) / 2.2), j = Math.sin(t * 40) * 3 * v;
  var s = paper() + sec({ x: 225 + j, y: 630, pinch: { at: "soft", k: 1 } }, t) + onH(hotAir(t, 1, 22 + 18 * v));
  s += G(480, 285, 1, dial(0, 0, 104, 0.05 + 0.92 * v, "×" + ar(Math.max(1, Math.round(20 * v))), "الضغط", t, HOT));
  if (v > 0.85) s += warnSign(420, 960, 1.1, t);
  return s;
});
// 4: والضغط ده ممكن يعمل فيك إيه؟
shot(4, camMove([320, 560, 1.0], [320, 550, 1.05]), function (u, d, t) {
  var s = paper() + sec({ x: 270, y: 520 }, t) + onH(hotAir(t, 1, 30)), H = [[-100, -40], [-100, 50], [140, -150], [160, -62], [-30, 300]];
  H.forEach(function (h, i) { var q = SP(h[0], h[1]); s += pbub(i > 1 && i < 4 ? q[0] + 70 : q[0], q[1], (u - 0.15 - i * 0.2) / 0.3, circle(0, 0, 32, "#f8f2e4", false, 3) + T(ar(i + 1), 0, 13, 36, HOT, 900)); });
  s += qMark(530, 780, (u - 0.8) / 0.35, t, 1.0);
  return s;
});
// 5: ودنك: الهوا يطلع عليها من القناة اللي بينها وبين زورك
shot(5, function (u) { var k = ease((u - 0.4) / 1.2); return [lerp(200, 320, k), lerp(480, 570, k), lerp(1.4, 1.02, k)]; }, function (u, d, t) {
  var s = earSec(t, { air: ease((u - 1.7) / 1.8), bulge: 0.35 * ease((u - 3.2) / 0.6) });
  s += badge("١", 90, 250, u / 0.3) + tag("ودنك", 160, 780, (u - 0.8) / 0.4, OLIVE, 32) + callT(258, 540, 190, 330, "الطبلة", HOT, (u - 1.4) / 0.6, 24);
  s += callT(470, 700, 250, 890, "القناة", BLUE, (u - 2.6) / 0.6, 28) + tag("الزور", 560, 960, (u - 3.5) / 0.4, ORANGE, 26);
  return s;
});
// 6: فتحس بوجع، وفي حالات نادرة طبلة الودن تتخرم
shot(6, function (u) { var k = ease((u - 1.0) / 1.6); return [lerp(320, 280, k), lerp(560, 500, k), lerp(1.05, 1.5, k)]; }, function (u, d, t) {
  var s = earSec(t, { air: 1, bulge: 0.35 + 0.65 * ease(u / 1.4), tear: ease((u - 3.4) / 0.25) });
  s += pain(200, 484, 44, t, ease(u / 0.3) * (1 - ease((u - 1.4) / 0.4))) + tag("نادرة", 380, 330, (u - 1.6) / 0.4, OLIVE, 24) + tag("اتخرمت!", 210, 640, (u - 3.5) / 0.35, HOT, 26);
  return s;
});
// 7: التهاب الودن: المخاط والميكروبات بتتزق لجوه
shot(7, camMove([380, 620, 1.1], [350, 560, 1.18]), function (u, d, t) {
  var s = earSec(t, { muc: ease((u - 1.6) / 2.0) * 0.85, red: 1, bulge: 0.5 * ease((u - 1.8) / 1.6), push: ease((u - 0.4) / 0.6) });
  s += badge("٢", 130, 330, u / 0.3) + tag("التهاب", 260, 330, (u - 0.7) / 0.4, HOT, 28) + tag("مخاط وميكروبات", 250, 800, (u - 1.8) / 0.4, OLIVE, 24) + arrow(500, 860, 400, 680, HOT, 8, ease((u - 1.8) / 0.6));
  return s;
});
// 8: الجيوب الأنفية: العدوى توصلها وتلتهب
shot(8, camMove([320, 520, 1.0], [320, 480, 1.18]), function (u, d, t) {
  var s = paper() + faceF(t, { sin: ease((u - 0.5) / 0.5), up: ease((u - 1.9) / 0.4), inf: ease((u - 2.6) / 1.1), sad: u > 2.4 });
  s += badge("٣", 90, 260, u / 0.3) + callT(380, 352, 440, 250, "الجيوب الأنفية", BLUE, (u - 0.8) / 0.6, 24);
  return s;
});
// 9: الشعيرات الدموية: شعيرة تنفجر في عينك أو مناخيرك
shot(9, camMove([320, 540, 1.0], [320, 540, 1.04]), function (u, d, t) {
  var s = paper() + faceF(t, { sad: 1, nose: ease((u - 3.9) / 0.4), eye: 1 }), b = ease((u - 3.0) / 0.25);
  s += line(390, 470, 455, 690, INK, 3) + inset(460, 810, 150, G(0, 0, 0.72, eyeBig(t, b)), (u - 0.6) / 0.4);
  s += badge("٤", 90, 260, u / 0.3) + tag("شعيرة انفجرت", 190, 900, (u - 3.1) / 0.35, HOT, 22);
  s += callT(292, 566, 130, 690, "أو مناخيرك", HOT, (u - 4.0) / 0.5, 22);
  return s;
});
// 10: ودي الأخطر والأندر: زورك نفسه ممكن يتقطع
shot(10, function (u) { var k = ease((u - 0.8) / 1.8); return [lerp(320, 300, k), lerp(560, 740, k), lerp(1.0, 1.6, k)]; }, function (u, d, t) {
  var te = ease((u - 3.0) / 0.3), s = paper() + sec({ x: 290, y: 520, pinch: { at: "soft", k: 1 } }, t) + onH(hotAir(t, 1, 26)), g = "";
  if (te > 0) { g = shape("M-52 196 L-68 206 L-58 216 L-76 226 L-62 238 L-74 250 L-52 262 L-44 246 L-52 232 L-42 220 L-50 210 Z", BLD, false, 2); for (var i = 0; i < 9; i++) { var p = (t * 0.6 + hash(i)) % 1; g += op(te * (1 - p), circle(-70 - p * 70, 234 + (hash(i + 4) - 0.4) * 130 * p, 5 + 6 * hash(i + 8), "#eef6f8", false, 1.8)); } }
  s += onH(op(te, g)) + badge("٥", 90, 260, u / 0.3) + warnSign(420, 700, 0.6 * pop((u - 0.9) / 0.4) + 0.001, t);
  var q = SP(-58, 230); s += ring(q[0], q[1], 48, t, te) + tag("الزور اتقطع", 380, 850, (u - 3.1) / 0.4, HOT, 22);
  return s;
});
// 11: في بريطانيا، راجل كتم عطسة وهو سايق
shot(11, camMove([330, 620, 0.86], [330, 580, 1.2]), function (u, d, t) {
  var k = ease((u - 0.9) / 0.4), P = toNose(POSE.DRIVE, k); return street(t, 420, 1) + carIn(t, P, { eyes: k > 0.5 ? 0 : 1 }) + tag("بريطانيا", 320, 270, (u - 0.1) / 0.35, BLUE, 32);
});
// 12: وفجأة حس بوجع شديد في رقبته
shot(12, camMove([330, 580, 1.2], [300, 520, 1.75]), function (u, d, t) {
  var k = ease((u - 0.2) / 0.4), P = toNeck(lerpPose(toNose(POSE.DRIVE, 1), POSE.DRIVE, k), k), J = joints(P), n = W(CHX, CHY + 30, 2.05, J.N);
  return street(t, 420 * (1 - 0.6 * ease(u / 2)), 1) + carIn(t, P, { eyes: 0, mouth: 1 }) + pain(n[0] + 4, n[1] + 2, 40, t, k);
});
// 13: الأشعة كشفت: القصبة الهوائية اتخرمت
shot(13, function (u) { var k = ease((u - 1.4) / 1.0); return [lerp(320, 340, k), lerp(560, 600, k), lerp(1.0, 1.35, k)]; }, function (u, d, t) {
  var s = paper() + R(60, 210, 520, 720, INK, 0, 16) + R(74, 224, 492, 692, "#1f2f3a", 2, 10), g = "", w = "#dfeaf0";
  g += '<path d="M200 200 C190 330 230 400 220 520 C214 640 110 690 60 760 L60 960 L600 960 L600 760 C530 700 440 660 436 560 C434 500 470 470 474 420 C480 330 470 260 480 200 Z" fill="#48606e" opacity=".85"/>';
  for (var i = 0; i < 10; i++) g += R(236 - Math.sin(i / 3) * 14, 250 + i * 66, 84, 52, w, 0, 10).replace("<rect", '<rect opacity=".78"');
  g += '<path d="M384 200 C376 480 378 640 384 930" stroke="#101a21" stroke-width="54" fill="none"/>' + '<path d="M384 200 C376 480 378 640 384 930" stroke="#7d97a5" stroke-width="58" fill="none" stroke-dasharray="4 20" opacity=".8"/><path d="M384 200 C376 480 378 640 384 930" stroke="#101a21" stroke-width="46" fill="none"/>';
  var k = ease((u - 1.7) / 0.4); if (k > 0) { g += op(k, '<path d="M400 590 L420 598 L412 610 L424 620 L400 630 Z" fill="#101a21" stroke="#ff8a70" stroke-width="3"/>'); for (i = 0; i < 9; i++) { var p = (t * 0.35 + hash(i)) % 1; g += op(k * (1 - p * 0.6), circle(424 + p * 80, 610 + (hash(i + 3) - 0.5) * 150 * p, 7 + 7 * hash(i + 6), "#101a21", false, 1.4)); } }
  var y = 224 + ((t * 0.55) % 1) * 692; g += R(74, y, 492, 5, "#9fe3f0", 0) + op(0.25, R(74, y - 60, 492, 60, "#9fe3f0", 0));
  s += clipD("M74 224 H566 V916 H74 Z", g) + ring(414, 610, 62, t, ease((u - 1.9) / 0.4));
  s += tag("القصبة الهوائية", 440, 440, (u - 1.9) / 0.4, BLUE, 22) + tag("خرم!", 440, 740, (u - 2.4) / 0.35, HOT, 26);
  return s;
});
// 14: الراجل خف، بس الدكاترة حذروا
shot(14, camMove([320, 600, 1.05], [320, 570, 1.12]), function (u, d, t) {
  var s = paper() + R(-600, -600, 1840, 600 + FY, "#dfe8e2", 0) + '<rect x="-600" y="-600" width="1840" height="' + (600 + FY) + '" fill="url(#hatch)" opacity=".14"/>' + R(-600, FY, 1840, 800, "#c9c4b4", 0) + line(-600, FY, 1240, FY, INK, 3);
  var w = ease((u - 0.8) / 0.4), D = lerpPose(POSE.STAND, { tr: -88, th1: 92, sh1: 90, th2: 86, sh2: 90, ua1: 20, fa1: -72 + 16 * Math.sin(t * 9), ua2: 84, fa2: 80, hd: 0 }, w);
  s += person(190, ZHY, MS, POSE.STAND, { who: "nw" }) + person(480, ZHY, MS, D, { who: "fikri", coat: 1, flip: 1, mouth: Math.sin(t * 16) > 0 && w ? 1 : 0 });
  s += check(150, 350, (u - 0.1) / 0.35);
  s += pbub(420, 330, (u - 1.9) / 0.35, card(-150, -60, 300, 110) + T("متكتمش العطسة", 0, 8, 32, HOT, 900));
  return s;
});
// 15: العطسة بتطرد التراب والميكروبات، فسيبها تخرج
shot(15, camMove([330, 560, 1.0], [360, 560, 1.06]), function (u, d, t) {
  var go = ease((u - 0.8) / 0.4), s = paper() + sec({ x: 270, y: 540 }, t) + onH(airOut(t, go, 330)), n = SP(214, 74);
  for (var i = 0; i < 7; i++) { var a = SP(70 + hash(i) * 120, 30 + hash(i + 5) * 24), p = clamp(((u - 0.9) * 0.9 + 1 - i * 0.14)), q = u < 0.9 ? 0 : wrap(t * 0.8 + i / 7, 0, 1), x = lerp(a[0], n[0] + 190, q), y = lerp(a[1], n[1] + 90 + (hash(i + 2) - 0.5) * 220, q * q); s += op(u < 0.9 ? 1 : 1 - q * 0.6, i % 2 ? germ(x, y, 11, t, VIR) : circle(x, y, 7 + 4 * hash(i), "#a58a5e", true, 1.8)); }
  s += spray(n[0], n[1], 30, 230, go, t, 18) + tag("تراب وميكروبات", 440, 860, (u - 1.3) / 0.4, ORANGE, 24) + check(530, 330, (u - 3.2) / 0.4);
  return s;
});
// 16: اعطس في منديل، وارميه على طول
shot(16, camMove([350, 540, 1.3], [390, 640, 1.08]), function (u, d, t) {
  var th = clamp((u - 1.05) / 0.55), P0 = toNose(lerpPose(POSE.STAND, POSE.STAND, 0), 1); P0.hd = 14; var P1 = {}; for (var q in POSE.STAND) P1[q] = POSE.STAND[q]; P1.ua1 = 30; P1.fa1 = 0;
  var P = lerpPose(P0, P1, ease((u - 0.85) / 0.35)), s = liv(t, { noClock: 1, noSofa: 1 }) + zizoAt(220, ZHY, P, { eyes: u < 0.85 ? 0 : 1 }), n = mouthW(220, ZHY, P), h = jw(220, ZHY, MS, P, "W1");
  s += bin(520, u > 0.8 ? 1 : 0);
  if (u < 0.95) s += tissue(n[0] + 10, n[1] - 4 + (u > 0.3 && u < 0.7 ? Math.sin(t * 40) * 3 : 0), 1.15) + pain(n[0] + 16, n[1], 44, t, (u > 0.25 && u < 0.75) ? 0.6 : 0); else s += tissue(lerp(h[0] + 26, 520, th), lerp(h[1], FY - 80, th) - Math.sin(th * 3.14) * 130, 0.95, t * 300);
  if (th >= 1) s += R(476, FY - 104, 88, 100, "#7f8f98", 0.01) + [0, 1, 2].map(function (i) { return line(496 + i * 24, FY - 98, 498 + i * 22, FY - 14, INK, 2.4); }).join("") + check(520, 640, (u - 1.6) / 0.3);
  return s;
});
// 17: مفيش منديل؟ في كوعك، مش في إيدك
POSE.ELB = { tr: -78, th1: 92, sh1: 90, th2: 86, sh2: 90, ua1: -10, fa1: -176, ua2: 84, fa2: 92, hd: 26 };
shot(17, camMove([330, 520, 1.25], [330, 500, 1.35]), function (u, d, t) {
  var k = ease((u - 0.5) / 0.35), P = lerpPose(POSE.STAND, POSE.ELB, k), j = u > 0.9 && u < 1.5 ? Math.sin(t * 40) * 3 : 0;
  var s = liv(t, { noClock: 1, noSofa: 1 }) + zizoAt(260 + j, ZHY, P, { eyes: k > 0.7 ? 0 : 1 }) + tag("كوعك", 250, 330, (u - 0.8) / 0.35, OLIVE, 28) + G(370, 340, 0.55, check(0, 0, (u - 1.0) / 0.3));
  s += pbub(480, 560, (u - 1.5) / 0.35, card(-80, -90, 160, 180) + palm(4, 0, 1.0, t) + germ(-12, -20, 9, t, VIR) + germ(26, 30, 9, t, VIR) + germ(34, -2, 7, t, VIR)) + crossMark(480, 560, 1.3, (u - 1.8) / 0.3);
  return s;
});
// 18: سيب بوقك ومناخيرك مفتوحين، والهوا يخرج براحته
shot(18, camMove([330, 500, 1.45], [350, 560, 1.1]), function (u, d, t) {
  var a = ease((u - 0.3) / 0.4), P = lerpPose(POSE.STAND, { tr: -84, th1: 92, sh1: 90, th2: 86, sh2: 90, ua1: 110, fa1: 96, ua2: 96, fa2: 90, hd: 10 }, a);
  var s = liv(t, { noClock: 1, noSofa: 1 }) + zizoAt(220, ZHY, P, { mouth: 1, eyes: 1 }), m = mouthW(220, ZHY, P);
  for (var i = 0; i < 6; i++) { var p = (t * 0.55 + i / 6) % 1, x = m[0] + 14 + p * 250, y = m[1] - 22 + (i % 3) * 20 + (i % 3 - 1) * 46 * p; s += op(a * Math.sin(p * 3.14), '<path d="M' + f(x) + ' ' + f(y) + ' q14 -12 28 0 t28 0" stroke="' + AIRB + '" stroke-width="5" fill="none" stroke-linecap="round"/>'); }
  s += spray(m[0] + 10, m[1], 8, 180, a * 0.8, t, 10) + check(500, 700, (u - 1.7) / 0.4) + sparkle(500, 700, t, ease((u - 1.8) / 0.4), 6, 80);
  return s;
});
