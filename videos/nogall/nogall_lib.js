// ══ رسومات فيديو «لو شلت المرارة»: بطن زيزو من جوه zB()، المرارة zG()، خريطة الأمعاء والقولون zMap()، نفق الأمعاء zTun()، الحصان horse() ══
var kk = function (u, a, b) { return ease((u - a) / (b - a)); };
function mixC(a, b, k) { k = clamp(k); var o = "#"; for (var i = 1; i < 7; i += 2) o += ("0" + Math.round(lerp(parseInt(a.substr(i, 2), 16), parseInt(b.substr(i, 2), 16), k)).toString(16)).slice(-2); return o; }
function halo(txt, x, y, sz, col, anc) { return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="' + (anc || "middle") + '" style="font:900 ' + sz + 'px Noto Sans Arabic;fill:' + col + ';stroke:#fbf4e4;stroke-width:10px;paint-order:stroke;stroke-linejoin:round">' + txt + '</text>'; }
function haloP(txt, x, y, sz, col, k) { k = pop(k); return k <= 0 ? "" : G(x, y, k, halo(txt, 0, 0, sz, col)); }
var BL = "#9dbb35", BD = "#4a6a18", FATC = "#f3c64a", LIVC = "#a8503c", WATC = "#74b0dc", GRN = "#4f7020", GUTC = "#e6a795", REDC = "#cf3d2e";
function zDefs() {
  return '<defs><radialGradient id="zL" cx=".35" cy=".22" r=".95"><stop offset="0" stop-color="#cf7a60"/><stop offset=".5" stop-color="#ab523e"/><stop offset="1" stop-color="#7d3527"/></radialGradient>'
    + '<linearGradient id="zS" x1="0" y1="0" x2="1" y2=".4"><stop offset="0" stop-color="#d98f7b"/><stop offset=".55" stop-color="#efb7a3"/><stop offset="1" stop-color="#cf8370"/></linearGradient>'
    + '<radialGradient id="zC" cx=".5" cy=".42" r=".75"><stop offset="0" stop-color="#fbe3cf"/><stop offset=".7" stop-color="#eebfa4"/><stop offset="1" stop-color="#cf917a"/></radialGradient>'
    + '<linearGradient id="zP" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#c3cf62"/><stop offset=".45" stop-color="#e6ec9c"/><stop offset="1" stop-color="#97a83c"/></linearGradient>'
    + '<radialGradient id="zR"><stop offset="0" stop-color="#e8402c" stop-opacity=".85"/><stop offset="1" stop-color="#e8402c" stop-opacity="0"/></radialGradient>'
    + '<radialGradient id="zG"><stop offset="0" stop-color="#e2f36a" stop-opacity=".95"/><stop offset=".55" stop-color="#d6ea4e" stop-opacity=".55"/><stop offset="1" stop-color="#d6ea4e" stop-opacity="0"/></radialGradient>'
    + '<radialGradient id="zO"><stop offset="0" stop-color="#ffb24d" stop-opacity=".85"/><stop offset="1" stop-color="#ffb24d" stop-opacity="0"/></radialGradient></defs>';
}
function glw(x, y, rx, ry, id, k) { return k <= 0 ? "" : '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="url(#' + id + ')" opacity="' + clamp(k).toFixed(2) + '"/>'; }
function dropZ(x, y, s, col, rot) { return G(x, y, 1, '<path d="M0 ' + f(-34 * s) + ' C' + f(14 * s) + ' ' + f(-12 * s) + ' ' + f(22 * s) + ' 0 ' + f(22 * s) + ' ' + f(12 * s) + ' A' + f(22 * s) + ' ' + f(22 * s) + ' 0 0 1 ' + f(-22 * s) + ' ' + f(12 * s) + ' C' + f(-22 * s) + ' 0 ' + f(-14 * s) + ' ' + f(-12 * s) + ' 0 ' + f(-34 * s) + ' Z" fill="' + col + '" stroke="' + INK + '" stroke-width="2.2"/><path d="M' + f(-11 * s) + ' ' + f(9 * s) + ' a' + f(11 * s) + ' ' + f(11 * s) + ' 0 0 0 ' + f(8 * s) + ' ' + f(11 * s) + '" stroke="#fff" stroke-width="' + f(4 * s) + '" fill="none" stroke-linecap="round" opacity=".8"/>', rot); }
function fatZ(x, y, r) { return circle(x, y, r, FATC, false, Math.max(1.8, Math.min(3.4, r * 0.09))) + '<path d="M' + f(x - r * 0.6) + ' ' + f(y - r * 0.1) + ' a' + f(r * 0.6) + ' ' + f(r * 0.6) + ' 0 0 1 ' + f(r * 0.5) + ' ' + f(-r * 0.5) + '" stroke="#fff6cf" stroke-width="' + f(r * 0.14) + '" fill="none" stroke-linecap="round"/>'; }
function shine(d, w, o) { return '<path d="' + d + '" stroke="#fff" stroke-width="' + w + '" fill="none" stroke-linecap="round" opacity="' + (o || 0.4) + '"/>'; }

// ── المرارة: الرقبة عند (0,0)، نازلة لتحت. fill امتلاء، conc تركيز، sq عصر ──
function zGp(w, h) { var P = [[-7, -6], [-10, 14], [-20, 34], [-46, 74], [-56, 122], [-38, 168], [0, 184], [38, 168], [56, 122], [46, 74], [20, 34], [10, 14], [7, -6]]; return smooth(P.map(function (q) { return [q[0] * w, q[1] * h]; })) + " Z"; }
function zG(o, t) {
  var fl = o.fill == null ? 1 : o.fill, sq = o.sq || 0, w = lerp(0.78, 1, fl) * (1 - 0.42 * sq), h = lerp(0.9, 1, fl) * (1 - 0.08 * sq), d = zGp(w, h), id = "zw" + (++CLIPN);
  var col = mixC(BL, BD, o.conc || 0), lv = lerp(176, 6, Math.pow(fl, 0.8)) * h, g = '<path d="' + d + '" fill="url(#zP)" stroke="' + INK + '" stroke-width="3.4" stroke-linejoin="round"/>';
  g += '<g transform="translate(0 ' + f(100 * h) + ') scale(.79 .85) translate(0 ' + f(-100 * h) + ')">' + '<path d="' + d + '" fill="#f3efcf" stroke="#6f7f2c" stroke-width="2"/>' + clipD(d, '<g transform="translate(0 ' + f(lv) + ') rotate(-16)"><path d="M-160 ' + f(3 * Math.sin(t * 3)) + ' q40 -10 80 0 t80 0 t80 0 t80 0 V280 H-160 Z" fill="' + col + '"/></g>'
    + [0, 1, 2, 3, 4, 5, 6].map(function (i) { var p = wrap(t * 0.22 + hash(i), 0, 1); return op(0.6 * Math.sin(p * Math.PI), circle((hash(i + 4) - 0.5) * 66 * w, lerp(168, Math.max(30, lv + 16), p), 3 + 3 * hash(i + 9), "#dbe99a", false, 0)); }).join("")) + '</g>';
  g += shine("M" + f(-34 * w) + " " + f(88 * h) + " C" + f(-44 * w) + " " + f(120 * h) + " " + f(-34 * w) + " " + f(146 * h) + " " + f(-20 * w) + " " + f(158 * h), 7, 0.65);
  if (sq > 0.05) g += op(sq, clipD(d, [56, 88, 120, 150].map(function (y) { return P_("M" + f(-56 * w) + " " + f(y * h) + " q" + f(18 * w) + " 9 " + f(30 * w) + " 2 M" + f(56 * w) + " " + f(y * h) + " q" + f(-18 * w) + " 9 " + f(-30 * w) + " 2", INK, 2.6); }).join("")));
  return g;
}
// ── بطن زيزو من جوه (شباك في القميص الأزرق). يمين الجسم على شمال الشاشة ──
var ZN = [262, 424], ZJ = [350, 468], ZR = 20, ZS = 1.12;
var ZCY = [ZN, [284, 428], [314, 460], ZJ], ZHA = [[270, 336], [312, 378], [342, 420], ZJ], ZHB = [[440, 300], [396, 350], [362, 408], ZJ], ZCB = [ZJ, [366, 540], [368, 620], [352, 688], [300, 724]];
var ZDU = [[430, 612], [360, 596], [300, 618], [264, 690], [268, 780], [320, 838], [410, 842], [500, 812]];
var ZLIV = "M58 398 C44 292 108 208 236 190 C370 172 500 186 588 240 C574 300 490 326 412 342 C346 356 316 398 262 428 C196 464 104 478 78 446 C64 430 62 414 58 398 Z";
var ZSTO = "M424 220 C426 268 440 292 462 272 C500 232 580 244 598 322 C620 424 588 548 512 614 C476 646 440 648 424 636 L424 584 C452 574 474 530 470 466 C466 400 420 340 398 268 L394 220 Z";
function gutT(P, w, col, hi) { return tube(P, w, col) + '<path d="' + smooth(P) + '" stroke="' + (hi || "#f4c9ba") + '" stroke-width="' + f(w * 0.42) + '" fill="none" stroke-linecap="round" opacity=".75"/>'; }
function shirtBg(t) {
  var s = '<rect x="-700" y="-700" width="2040" height="2500" fill="' + SHIRT + '"/><rect x="-700" y="-700" width="2040" height="2500" fill="url(#hatch)" opacity=".5"/>';
  s += P_("M-120 -200 C-60 200 -80 700 -40 1500 M760 -200 C700 200 720 700 680 1500", "#3d6285", 10);
  return s;
}
var ZW = "M92 142 H548 Q618 142 618 206 V900 Q618 972 552 972 H88 Q22 972 22 900 V206 Q22 142 92 142 Z";
// ── زيزو من قدام بجسمه كله: الأعضاء (inner) باينة من شباك في القميص. الراس فوق (-411) والجزمة تحت (2060) ──
// o.mood: ok | happy | pain | wow | sleep | whistle
function zHead(t, o) {
  var m = o.mood || "ok", sk = SKINB, bl = Math.sin(t * 1.8) > 0.97 || m === "sleep", s = "", pn = m === "pain", hp = m === "happy";
  s += shape("M-27 -30 C-26 -8 -32 4 -44 14 L-30 26 H30 L44 14 C32 4 26 -8 27 -30 Z", "#d9a07c", false, 1.4);
  [-1, 1].forEach(function (q) { s += '<g transform="scale(' + q + ' 1)">' + shape("M49 -88 C62 -96 66 -70 58 -58 C54 -52 48 -54 47 -60 Z", sk, false, 1.3) + P_("M53 -82 C59 -82 59 -70 53 -64", INK, 0.9) + '</g>'; });
  s += shape("M-51 -100 C-53 -62 -48 -30 -27 -9 C-12 4 12 4 27 -9 C48 -30 53 -62 51 -100 C48 -146 -48 -146 -51 -100 Z", sk, false, 1.5);
  s += shape("M-53 -84 C-62 -128 -42 -158 0 -157 C42 -158 62 -128 53 -84 C50 -92 49 -104 45 -113 C30 -122 14 -114 -4 -118 C-20 -122 -34 -120 -44 -112 C-49 -104 -50 -92 -53 -84 Z", HAIRC, false, 1.4) + P_("M-34 -138 C-20 -150 8 -152 26 -144 M-22 -130 C-6 -138 14 -138 30 -132", "#5a5048", 1.6);
  [-1, 1].forEach(function (q) {
    var X = q * 21;
    s += bl || pn ? P_("M" + (X - 9) + " -76 q9 " + (pn ? -6 : 5) + " 18 0", INK, 2) : hp ? P_("M" + (X - 9) + " -74 q9 -10 18 0", INK, 2.2) : '<ellipse cx="' + X + '" cy="-76" rx="9" ry="' + (m === "wow" ? 8.4 : 6.4) + '" fill="#fff" stroke="' + INK + '" stroke-width="1.2"/>' + circle(X + (o.lx || 0), -75.5 + (o.ly || 0), 4.4, "#3a2a20", false, 0) + circle(X + 1.6 + (o.lx || 0), -77.5 + (o.ly || 0), 1.3, "#fff", false, 0);
    s += P_("M" + (X - 11) + " " + (pn ? (q < 0 ? -92 : -86) : m === "wow" ? -96 : -91) + " Q" + X + " " + (m === "wow" ? -103 : -97) + " " + (X + 11) + " " + (pn ? (q < 0 ? -86 : -92) : m === "wow" ? -96 : -91), HAIRC, 3.2);
    if (hp) s += E(q * 33, -56, 8, 5, "#e08a6c", 0, ' opacity=".4"');
  });
  s += P_("M-1 -72 C-3 -62 -8 -56 -5 -52 C-2 -49 4 -50 6 -52", INK, 1.3);
  s += m === "wow" ? E(0, -29, 8, 9 + Math.sin(t * 6), "#6d2a26", 1.4) : hp ? shape("M-17 -36 Q0 -16 17 -36 Z", "#fff", false, 1.5) : pn ? P_("M-15 -27 q5 -7 10 -2 t10 0 t10 -1", INK, 2) : m === "whistle" ? circle(2, -31, 4.4, "#6d2a26", false, 1.4) : P_("M-13 -32 q13 6 26 0", INK, 1.9);
  if (pn) s += dropZ(44, -112 + 6 * Math.sin(t * 5), 0.26, WATC);
  return s;
}
function onZ(inner, t, o) {
  o = o || {}; var g = "", br = 2.5 * Math.sin(t * 2), wd = "#44698c", T0 = "M250 34 C200 58 90 56 20 84 C-20 104 -22 170 -12 260 C0 420 -6 700 -8 1010 L648 1010 C646 700 640 420 652 260 C662 170 660 104 620 84 C550 56 440 58 390 34 C360 74 280 74 250 34 Z";
  // رجلين وجزمة
  [-1, 1].forEach(function (q) { g += '<g transform="translate(320 0) scale(' + q + ' 1)">' + shape("M30 1980 C40 1944 150 1940 172 1984 C232 2000 262 2024 254 2056 H28 Z", "#2b2a2a", false, 3.6) + P_("M28 2038 H254", "#777", 5) + shape("M-4 1000 C-2 1180 22 1560 34 1992 H176 C206 1600 338 1240 328 1000 Z", PANTS, true, 4) + P_("M60 1120 C70 1160 110 1180 160 1170", "#2c3846", 4) + '</g>'; });
  // دراعات
  [-1, 1].forEach(function (q) { g += '<g transform="translate(320 0) scale(' + q + ' 1)">' + shape("M372 780 C362 830 356 880 372 926 C384 956 404 960 412 940 C430 956 448 944 446 916 C452 880 450 830 440 780 Z", SKINB, false, 3.4) + shape("M366 826 C346 850 338 884 350 904 C364 908 372 880 380 862 Z", SKINB, false, 3) + P_("M396 900 V944 M418 896 V934", INK, 2.4)
    + shape("M262 78 C350 80 408 120 420 220 C432 330 462 440 460 560 C458 650 454 730 446 800 H364 C356 720 350 640 340 560 C330 460 312 340 300 240 Z", SHIRT, true, 4) + shape("M360 782 H450 L446 822 H364 Z", wd, false, 3) + P_("M352 560 C380 550 420 548 456 556", wd, 4) + '</g>'; });
  g += G(320, 14 + br * 0.4, 2.7, zHead(t, o));
  g += shape(T0, SHIRT, true, 4) + shape("M250 26 L206 74 L282 136 L320 84 L358 136 L434 74 L390 26 C364 72 276 72 250 26 Z", wd, false, 3.6) + P_("M320 84 V142 M320 972 V1010", "#365673", 4) + circle(320, 116, 6, "#f4efe0", false, 2) + circle(320, 992, 6, "#f4efe0", false, 2);
  g += R(-10, 1004, 660, 46, "#3a2a20", 3.6, 6) + R(286, 1000, 68, 54, "#c9b27a", 3.4, 6);
  g += op(o.xr == null ? 1 : o.xr, clipD(ZW, inner) + '<path d="' + ZW + '" fill="none" stroke="#fbf4e4" stroke-width="15"/><path d="' + ZW + '" fill="none" stroke="' + INK + '" stroke-width="3.6"/>');
  return g;
}
function zRoom(t, col, ex) { return '<g transform="translate(-576 -540) scale(2.8)">' + roomZ(t, col) + (ex || "") + '</g>'; }
// كاميرات: HB زيزو من راسه لوسطه، FB زيزو كله. SC يثبّت الرسم على الشاشة مهما الكاميرا اتحركت، وPT مكان نقطة من الجسم على الشاشة
var HB = [320, 118, 0.68], FB = [320, 640, 0.36], MB = [320, 158, 0.64];
function mixK(A, B, k) { return A.map(function (v, i) { return i === 2 ? v * Math.pow(B[2] / v, k) : lerp(v, B[i], k); }); }
function SC(K, inner) { var z = 1 / K[2]; return '<g transform="translate(' + (K[0] - 320 * z).toFixed(2) + ' ' + (K[1] - 522.5 * z).toFixed(2) + ') scale(' + z.toFixed(5) + ')">' + inner + '</g>'; }
function PT(K, x, y) { return [320 + (x - K[0]) * K[2], 522.5 + (y - K[1]) * K[2]]; }
function zB(o, t) {
  o = o || {}; var s = zDefs(), dm = o.dim || 0, g = "", br = Math.sin(t * 2) * 1.6, W = ZW;
  if (!o.bare) s += zRoom(t, o.room, o.rex);
  g += '<rect x="-100" y="0" width="840" height="1200" fill="url(#zC)"/>';
  for (var i = 0; i < 4; i++) g += '<path d="M' + (300 - i * 6) + ' ' + (120 + i * 78) + ' C200 ' + (96 + i * 78) + ' 90 ' + (130 + i * 84) + ' -10 ' + (240 + i * 90) + ' M' + (340 + i * 6) + ' ' + (120 + i * 78) + ' C440 ' + (96 + i * 78) + ' 550 ' + (130 + i * 84) + ' 650 ' + (240 + i * 90) + '" stroke="#f7e6d3" stroke-width="20" fill="none" stroke-linecap="round" opacity=".6"/>';
  var b = gutT([[500, 812], [580, 850], [560, 920], [440, 912], [320, 926], [190, 900], [90, 930], [100, 1000], [240, 1002], [400, 990], [540, 1004], [620, 1060]], 54, GUTC);
  b += shape("M296 754 C300 716 350 700 400 704 C470 708 520 660 588 646 C612 650 608 682 584 696 C520 730 470 760 400 762 C350 764 318 784 296 754 Z", "#eccd90", true, 2.6);
  b += gutT(ZDU, 66, GUTC, "#f8dccf") + shape(ZSTO, "url(#zS)", false, 3.4) + P_("M494 306 C516 380 520 470 484 556 M540 280 C574 372 566 470 514 574", "#b56b58", 2.6, ' opacity=".7"') + shine("M574 330 C586 400 574 470 548 520", 12, 0.35);
  g += op(1 - dm, b) + (o.behind || "");
  g += glw(300, 320, 380, 230, "zO", (o.liv || 0) * (0.8 + 0.2 * Math.sin(t * 5)));
  g += G(0, br, 1, '<path d="' + ZLIV + '" fill="url(#zL)" stroke="' + INK + '" stroke-width="3.6" stroke-linejoin="round"/><path d="' + ZLIV + '" fill="url(#hatch)" opacity=".5"/>' + shine("M100 320 C118 256 180 220 262 212", 15, 0.32) + P_("M412 184 C426 240 424 292 412 338", "#74301f", 3.4));
  var dc = "#b9c65c";
  g += tube(ZHA, 17, dc) + tube(ZHB, 17, dc) + (o.noG ? tube([[322, 464], ZJ], 12, dc) : tube(ZCY, 12, dc)) + tube(ZCB, 20, dc);
  [ZHA, ZHB].forEach(function (P) { g += '<path d="' + smooth(P) + '" stroke="#eef3c4" stroke-width="8" fill="none"/>'; }); g += '<path d="' + smooth(ZCB) + '" stroke="#eef3c4" stroke-width="11" fill="none"/>' + (o.noG ? "" : '<path d="' + smooth(ZCY) + '" stroke="#eef3c4" stroke-width="5.5" fill="none"/>');
  if (o.noG || o.clip > 0) { var ck = o.clip == null ? 1 : o.clip; g += [0, 1].map(function (i) { var x = 306 + i * 13, y = 453 + i * 7, z = lerp(26, 13, ck); return op(ck * 3, P_("M" + f(x + 5) + " " + f(y - z) + " L" + f(x - 7) + " " + f(y + z), INK, 9) + P_("M" + f(x + 5) + " " + f(y - z) + " L" + f(x - 7) + " " + f(y + z), "#dfe4e8", 5)); }).join(""); }
  g += circle(296, 726, 15, "#d98f6d", false, 2.6) + circle(296, 726, 3 + 7 * (o.open || 0), (o.open || 0) > 0.3 ? BL : INK, false, 0);
  if (o.dash > 0) g += op(o.dash, '<g transform="translate(' + ZN[0] + ' ' + ZN[1] + ') rotate(' + ZR + ') scale(' + ZS + ')"><path d="' + zGp(1, 1) + '" fill="#fbf4e4" fill-opacity=".5" stroke="' + ORANGE + '" stroke-width="5" stroke-dasharray="13 10" stroke-dashoffset="' + f(-t * 14) + '"/></g>');
  var gk = o.gOp == null ? 1 : o.gOp;
  if (gk > 0) g += op(gk, '<g transform="translate(' + f(ZN[0] + (o.gx || 0)) + ' ' + f(ZN[1] + (o.gy || 0)) + ') rotate(' + f(ZR + (o.gr || 0)) + ') scale(' + (ZS * (o.gs || 1)).toFixed(3) + ')">' + glw(0, 100, 150, 170, "zG", (o.hl || 0) * (0.8 + 0.2 * Math.sin(t * 5))) + zG(o, t) + '</g>');
  g += o.over || "";
  s += o.bare ? g : onZ(g, t, o);
  return s + (o.top || "");
}
function bf(P, t, n, sp, r, m) { return flow(P, t, n, BL, sp, r, m, BD); }
function dripP(P, t, n, sp, m, s) { var g = ""; for (var i = 0; i < n; i++) { var p = wrap(t * sp + i / n, 0, 1); if (p <= (m == null ? 1 : m)) { var q = along(P, p); g += dropZ(q[0], q[1], s || 0.42, BL); } } return g; }
function fatD(t, k, r, a) { var P = ZDU.slice(1), g = ""; for (var i = 0; i < 8; i++) { var q = along(P, clamp((a || 0.1) + i * 0.105)); g += fatZ(q[0] + 7 * Math.sin(t * 2 + i * 2), q[1] + 6 * Math.cos(t * 1.7 + i), r * (0.8 + 0.4 * hash(i))); } return op(k, g); }
// كمتراية
function pear(x, y, s, t) { return G(x, y, s, shape(smooth([[-4, -96], [-26, -70], [-34, -30], [-66, 18], [-62, 74], [-24, 100], [0, 96], [24, 100], [62, 74], [66, 18], [34, -30], [26, -70], [-4, -96]]) + " Z", "#c5cf4e", true, 3.6) + shine("M-40 30 C-46 52 -40 70 -26 80", 9, 0.6) + P_("M0 -92 C0 -112 6 -124 14 -132", "#6b4526", 8) + shape("M8 -116 C30 -146 60 -140 74 -122 C52 -104 26 -104 8 -116 Z", "#6f9a3a", true, 3) + [[20, 20], [34, 50], [8, 60], [-8, 20]].map(function (q) { return circle(q[0], q[1], 2.6, "#7c8a2a", false, 0); }).join(""), 4 * Math.sin(t * 2)); }
// ── خريطة الأمعاء: كبد فوق، أمعاء دقيقة في النص، قولون حواليها. red تهيّج، bile وصول العصارة ──
var CO = [[128, 850], [122, 740], [118, 620], [128, 516], [190, 486], [320, 520], [450, 486], [512, 516], [522, 620], [520, 740], [506, 850], [440, 910], [366, 900], [330, 950], [330, 1050]];
var SI = [[352, 470], [350, 560], [250, 580], [210, 630], [300, 650], [420, 620], [440, 680], [320, 712], [214, 704], [216, 770], [330, 776], [434, 760], [430, 828], [320, 836], [214, 842], [150, 850]];
function zMap(o, t) {
  var sh = (o.red || 0) * 4 * Math.sin(t * 24), g = zDefs() + zRoom(t, o.room), c = '<rect x="-100" y="0" width="840" height="1200" fill="url(#zC)"/>', d = smooth(CO), cc = mixC("#dc9a84", "#e0503c", o.red || 0);
  c += G(66, 66, 0.8, '<path d="' + ZLIV + '" fill="url(#zL)" stroke="' + INK + '" stroke-width="4"/>' + shine("M100 320 C118 256 180 220 262 212", 15, 0.32) + P_("M412 184 C426 240 424 292 412 338", "#74301f", 3.4));
  c += tube([[300, 330], [340, 372], [352, 420], [352, 470]], 15, "#b9c65c");
  c += gutT(SI, 46, GUTC, "#f6d3c6");
  if (o.bile > 0) c += '<path d="' + smooth(SI) + '" stroke="' + BL + '" stroke-width="15" fill="none" stroke-linecap="round" opacity=".8" stroke-dasharray="' + f(1750 * clamp(o.bile)) + ' 3000"/>' + bf(SI, t, 22, 0.14, 7, clamp(o.bile));
  var hs = ""; for (var i = 0; i < 34; i++) { var q = along(CO, i / 33), r = along(CO, Math.min(1, i / 33 + 0.01)), a = Math.atan2(r[1] - q[1], r[0] - q[0]) + 1.571; hs += '<circle cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" r="' + f(37 + (o.red || 0) * 3 * Math.sin(t * 9 + i)) + '" fill="' + INK + '"/>'; }
  var hf = ""; for (i = 0; i < 34; i++) { q = along(CO, i / 33); hf += '<circle cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" r="' + f(33.6 + (o.red || 0) * 3 * Math.sin(t * 9 + i)) + '" fill="' + cc + '"/>'; }
  c += G(sh, 0, 1, hs + hf + '<path d="' + d + '" stroke="#fff" stroke-width="13" fill="none" stroke-linecap="round" opacity=".28"/>' + P_(d, mixC("#a85e4c", "#8a1f14", o.red || 0), 3, ' stroke-dasharray="26 22" opacity=".7"')
    + (o.cb > 0 ? '<path d="' + d + '" stroke="' + BL + '" stroke-width="16" fill="none" stroke-linecap="round" opacity=".85" stroke-dasharray="' + f(1500 * o.cb) + ' 3000"/>' : "") + (o.wat > 0 ? op(o.wat, [0, 1, 2, 3, 4, 5, 6, 7, 8].map(function (j) { var p = wrap(t * 0.3 + j / 9, 0, 1), z = along(CO, p); return dropZ(z[0], z[1], 0.5, WATC); }).join("")) : ""));
  return g + onZ(c + (o.over || ""), t, o) + (o.top || "");
}
// ── نفق الأمعاء بالعرض ──
function zTun(t) {
  var s = zDefs() + '<rect x="-700" y="-700" width="2040" height="2500" fill="#f9e4d6"/>', i, a = "M-200 -300 L-200 330", b = "M-200 1300 L-200 790";
  for (i = 0; i < 14; i++) { var x = -170 + i * 72, y = 330 + 8 * Math.sin(t * 2 + i), z = 790 + 8 * Math.sin(t * 2 + i + 1); a += " C" + f(x) + " " + f(y + 46) + " " + f(x + 40) + " " + f(y + 46) + " " + f(x + 42) + " " + f(y); b += " C" + f(x) + " " + f(z - 46) + " " + f(x + 40) + " " + f(z - 46) + " " + f(x + 42) + " " + f(z); }
  a += " L900 -300 Z"; b += " L900 1300 Z";
  return s + shape(a, GUTC, true, 3.6) + shape(b, GUTC, true, 3.6) + '<path d="M-200 262 Q320 280 860 262 M-200 860 Q320 842 860 860" stroke="#c2705c" stroke-width="7" fill="none" opacity=".7"/>';
}
function enzZ(x, y, s, m, fl) { var r = (10 + 32 * m) * Math.PI / 180, p = f(Math.cos(r) * 46) + " ", q = f(Math.sin(r) * 46); return G(x, y, s, '<g transform="scale(' + (fl ? -1 : 1) + ' 1)">' + shape("M" + p + "-" + q + " A46 46 0 1 0 " + p + q + " L4 0 Z", "#5d86b0", true, 3.4) + shine("M-26 -22 A34 34 0 0 1 -6 -34", 6, 0.6) + '</g>'); }
// ── أكل ──
function chick(x, y, s, r) { return G(x, y, s, shape("M52 8 L96 26 C104 22 116 28 112 38 C118 46 106 56 98 48 L46 34 Z", "#f6efdc", false, 3) + shape("M-70 -8 C-72 -50 -22 -64 14 -48 C48 -34 72 -6 60 24 C50 48 6 52 -26 44 C-54 38 -70 18 -70 -8 Z", "#c8762f", true, 3.4) + P_("M-46 -20 q10 -14 24 -8 M-20 10 q14 -10 28 2 M14 -20 q14 -4 20 8 M-44 14 q8 8 18 4", "#8a4a18", 3) + shine("M-50 -24 C-38 -44 -14 -48 4 -42", 7, 0.45), r); }
function fries(x, y, s) { var g = ""; [[-40, -8], [-26, 5], [-12, -4], [2, 7], [16, -6], [30, 6], [42, -3]].forEach(function (q, i) { g += '<g transform="rotate(' + q[1] * 1.6 + ' ' + q[0] + ' 0)">' + R(q[0] - 7, -92 - (i % 3) * 14, 14, 100, "#f2c14e", 2.4, 2) + '</g>'; }); return G(x, y, s, g + shape("M-56 -20 Q0 4 56 -20 L44 74 H-44 Z", "#c8432e", true, 3.2) + shape("M-20 14 h40 v26 h-40 Z", "#fbf4e4", false, 2)); }
function plateS(x, y, w, inner) { return (inner || "") + G(x, y, 1, shape("M" + f(-w) + " -8 H" + f(w) + " C" + f(w * 0.86) + " 14 " + f(w * 0.6) + " 20 " + f(w * 0.42) + " 20 H" + f(-w * 0.42) + " C" + f(-w * 0.6) + " 20 " + f(-w * 0.86) + " 14 " + f(-w) + " -8 Z", "#fbf7ea", false, 3)); }
function steam(x, y, t, k) { var s = ""; for (var i = 0; i < 3; i++) { var p = wrap(t * 0.5 + i / 3, 0, 1); s += op(k * Math.sin(p * 3.14) * 0.7, P_("M" + f(x - 30 + i * 30) + " " + f(y - p * 60) + " q-12 -14 0 -28 t0 -28", "#fff", 6)); } return s; }
function broc(x, y, s) { return G(x, y, s, shape("M-12 10 L-16 60 H16 L12 10 Z", "#a9c56a", true, 3) + [[-32, 0, 26], [32, 0, 26], [0, -26, 32], [-16, 6, 22], [16, 6, 22]].map(function (q) { return circle(q[0], q[1], q[2], "#5f8f3a", true, 3); }).join("")); }
function carrot(x, y, s, r) { return G(x, y, s, P_("M-52 -4 q-26 -20 -34 -8 M-54 0 q-32 0 -36 10 M-52 4 q-18 18 -30 20", "#5f8f3a", 7) + shape("M-56 -20 C-40 -30 70 -10 92 0 C70 10 -40 30 -56 20 C-64 8 -64 -8 -56 -20 Z", "#e58436", true, 3.2) + P_("M-30 -20 v14 M0 18 v-12 M28 -12 v10", "#a8531a", 3), r); }
function cuc(x, y, s, r) { return G(x, y, s, circle(0, 0, 40, "#6f9a3a", false, 3.2) + circle(0, 0, 32, "#dbe9a8", false, 0) + [0, 1, 2, 3, 4, 5].map(function (i) { return '<ellipse cx="0" cy="-16" rx="4" ry="8" fill="#a9c46a" transform="rotate(' + i * 60 + ')"/>'; }).join(""), r); }
function oat(x, y, s, t) { var g = E(0, -4, 104, 26, "#f0dcb0", 3.2), i; for (i = 0; i < 22; i++) g += '<ellipse cx="' + f((hash(i) - 0.5) * 168) + '" cy="' + f(-5 + (hash(i + 30) - 0.5) * 26) + '" rx="10" ry="5" fill="' + (i % 2 ? "#dcbc7e" : "#f8ebc8") + '" stroke="#a8854a" stroke-width="1.6" transform="rotate(' + i * 40 + ' ' + f((hash(i) - 0.5) * 168) + ' ' + f(-5 + (hash(i + 30) - 0.5) * 26) + ')"/>'; return G(x, y, s, g + shape("M-106 -2 C-100 60 -60 90 0 90 C60 90 100 60 106 -2 C80 26 -80 26 -106 -2 Z", "#5d86a8", true, 3.4) + steam(0, -30, t, 1)); }
function plateTop(x, y, r, i, t) { var g = circle(4, 6, r, INK, false, 0) + circle(0, 0, r, "#fbf7ea", false, 3.4) + circle(0, 0, r * 0.72, "#f1ead6", false, 2), z = r / 100; return G(x, y, 1, '<g opacity="1">' + g + '</g>' + [chick(-6, 0, 0.62 * z, 20), broc(0, -4, 0.85 * z), E(0, 0, 50 * z, 38 * z, "#fdfaf0", 3) + circle(0, 0, 19 * z, "#f2b83c", false, 2.4), carrot(0, 0, 0.6 * z, -30), cuc(-18 * z, -8 * z, 0.62 * z, 0) + cuc(20 * z, 10 * z, 0.62 * z, 30)][i % 5]); }
// ── أوض ──
function roomZ(t, col) {
  var s = zDefs() + '<rect x="-700" y="-700" width="2040" height="1660" fill="' + (col || "#e9dcc0") + '"/>'; for (var i = -8; i < 17; i++) s += '<rect x="' + (i * 80) + '" y="-700" width="34" height="1660" fill="#fff" opacity=".16"/>';
  return s + '<rect x="-700" y="940" width="2040" height="900" fill="#b88a5e"/><rect x="-700" y="940" width="2040" height="900" fill="url(#hatch)" opacity=".6"/>' + line(-700, 940, 1340, 940, INK, 3.4) + R(-700, 916, 2040, 24, "#f4ecd8", 2.6);
}
function winZ(x, y, t) { return R(x, y, 170, 200, "#cfe4ec", 4, 6) + clipD("M" + (x + 3) + " " + (y + 3) + " h164 v194 h-164 Z", G(x + wrap(t * 14, -60, 230), y + 70, 1, '<path d="M0 20 c-20 0 -20 -26 0 -26 c4 -22 40 -22 44 0 c22 0 22 26 0 26 Z" fill="#fff"/>')) + line(x + 85, y, x + 85, y + 200, INK, 4) + line(x, y + 100, x + 170, y + 100, INK, 4); }
function plantZ(x, y, t) { return [-34, -16, 2, 18, 36].map(function (a, i) { return '<g transform="rotate(' + f(a + 2 * Math.sin(t * 1.5 + i)) + ' ' + x + ' ' + y + ')">' + shape("M" + x + " " + y + " c-22 -50 -16 -110 0 -140 c16 30 22 90 0 140 Z", i % 2 ? "#6f9a4a" : "#58823a", true, 2.6) + '</g>'; }).join("") + shape("M" + (x - 40) + " " + (y - 4) + " h80 l-12 76 h-56 Z", "#c8623f", true, 3); }
function tableZ(x0, x1, y) { return R(x0, y, x1 - x0, 24, "#9a6a3e", 3.4, 5) + R(x0 + 24, y + 24, 22, 960 - y, "#7d5430", 3) + R(x1 - 46, y + 24, 22, 960 - y, "#7d5430", 3); }
function stool(x, y) { return R(x - 52, y, 104, 20, "#c8623f", 3.2, 8) + R(x - 42, y + 20, 14, 955 - y - 20, "#7d5430", 2.8) + R(x + 28, y + 20, 14, 955 - y - 20, "#7d5430", 2.8); }
function lensP(x, y, r, k, inner, bg, px, py) { k = pop(k); if (k <= 0) return ""; return (px == null ? "" : [0.25, 0.5, 0.75].map(function (p, i) { return circle(lerp(px, x, p * 0.55), lerp(py, y, p * 0.55), 6 + i * 3, "#f3d9b4", false, 2.6); }).join("")) + G(x, y, k, lens(0, 0, r, inner, bg)); }
function mini(z, cx, cy, o, t) { return '<g transform="scale(' + z + ') translate(' + -cx + ' ' + -cy + ')">' + zB(Object.assign({ bare: 1 }, o), t) + '</g>'; }
// ── الحصان من الجنب، وشه لليمين. (x, y) نص الجسم ──
function hleg(P, c, back) { var g = "", W = back ? [40, 25, 17, 15] : [30, 22, 16, 15], i, L = [], R_ = []; for (i = 0; i < P.length; i++) { L.push([P[i][0] - W[i] / 2, P[i][1]]); R_.unshift([P[i][0] + W[i] / 2, P[i][1]]); } var e = P[P.length - 1]; return shape(smooth(L) + " L" + f(R_[0][0]) + " " + f(R_[0][1]) + smooth(R_).replace(/^M[^C]*/, " ") + " Z", c, false, 2.8) + shape("M" + f(e[0] - 9) + " " + f(e[1] - 2) + " h18 l8 20 h-32 Z", "#3a332c", false, 2.4); }
function horse(x, y, s, t, o) {
  o = o || {}; var g = "", c = "#a8683a", cd = "#8a5230", tl = 10 * Math.sin(t * 2.4), hd = 3 * Math.sin(t * 1.6);
  g += hleg([[-120, 0], [-104, 66], [-124, 118], [-120, 176]], cd, 1) + hleg([[78, 10], [84, 74], [82, 124], [84, 176]], cd);
  g += '<path d="M-176 -66 C-214 -50 ' + f(-216 + tl) + ' 20 ' + f(-206 + tl * 1.6) + ' 84 C' + f(-190 + tl) + ' 60 -176 20 -172 -30 Z" fill="#3a2a20" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>';
  var B = closed([[-20, -88], [-80, -80], [-138, -94], [-178, -64], [-182, -14], [-140, 24], [-60, 40], [20, 38], [84, 24], [122, -18], [128, -66], [70, -112], [30, -98]]);
  var N = "M44 -96 C84 -132 116 -176 148 -204 L186 -168 C172 -140 156 -96 130 -28 C104 -30 60 -50 44 -96 Z";
  g += shape(B, c, true, 3) + shape(N, c, true, 3) + '<path d="M58 -98 C92 -128 122 -170 150 -198 L176 -160 C160 -120 148 -80 124 -36 C96 -40 70 -60 58 -98 Z" fill="' + c + '"/>';
  g += shine("M-130 -76 C-100 -66 -60 -64 -20 -72", 10, 0.18) + P_("M-150 -40 C-130 -20 -124 4 -132 20 M92 -30 C84 -10 84 8 92 20", "#6e3f20", 2.6);
  g += hleg([[-146, 0], [-134, 66], [-158, 118], [-152, 178]], c, 1) + hleg([[100, 6], [104, 74], [102, 124], [104, 178]], c);
  // الراس
  var J = o.chew ? 4 * Math.abs(Math.sin(t * 6)) : 0;
  g += '<g transform="translate(166 -192) rotate(' + f(hd) + ')">' + shape("M-22 -14 C-24 -34 -14 -46 -6 -48 C2 -36 4 -24 0 -12 Z", cd, false, 2.4) + shape("M14 " + f(48 + J) + " C30 " + f(58 + J) + " 58 " + f(74 + J) + " 76 " + f(78 + J) + " C84 " + f(74 + J) + " 84 68 78 62 L20 34 Z", cd, false, 2.6)
    + shape("M-20 -10 C-4 -26 18 -20 30 -2 C44 20 72 40 92 52 C100 60 98 76 84 78 C66 78 40 66 20 58 C-4 52 -26 30 -20 -10 Z", c, true, 3) + shape("M6 -14 C2 -34 10 -48 18 -52 C26 -40 26 -24 20 -12 Z", c, false, 2.6)
    + shape("M12 -14 C22 -10 34 12 36 26 C26 20 14 4 12 -14 Z", "#f6efe0", false, 1.6) + circle(20, 14, 5.6, "#1d1712", false, 1.6) + circle(22, 12, 1.8, "#fff", false, 0) + E(86, 60, 4, 3, "#3a2016", 0) + P_("M62 70 Q74 70 86 74", INK, 2.4)
    + (o.chew ? P_("M78 78 q18 14 " + f(24 + J) + " 34 M72 80 q8 18 6 36 M80 76 q26 4 38 16", "#6f9a3a", 5) : "") + '</g>';
  g += shape("M172 -214 C150 -226 124 -196 96 -158 C72 -128 48 -112 30 -104 C50 -96 70 -96 84 -108 C88 -96 100 -100 104 -120 C112 -112 120 -120 120 -140 C132 -134 138 -146 138 -162 C150 -160 158 -174 158 -190 C168 -190 176 -202 172 -214 Z", "#3a2a20", false, 2.6);
  return G(x, y, s, g);
}
function meadow(t) {
  var s = zDefs() + '<rect x="-700" y="-700" width="2040" height="1500" fill="#cfe3e6"/>' + G(500, 250, 1, circle(0, 0, 50, "#f3cf63", false, 3)) + [[0, 230], [320, 330]].map(function (q, i) { return G(wrap(q[0] + t * 10, -160, 760), q[1], 1.5, '<path d="M0 20 c-20 0 -20 -26 0 -26 c4 -22 40 -22 44 0 c22 0 22 26 0 26 Z" fill="#fff" stroke="' + INK + '" stroke-width="1.6"/>'); }).join("");
  s += shape("M-700 640 C-300 540 0 620 240 580 C480 540 800 620 1340 560 V1700 H-700 Z", "#a9c27a", true, 3) + shape("M-700 800 C-200 760 300 820 1340 780 V1700 H-700 Z", "#8fb05c", true, 3);
  for (var i = 0; i < 34; i++) { var x = -80 + hash(i) * 800, y = 830 + hash(i + 50) * 220, w = 4 * Math.sin(t * 2 + i); s += P_("M" + f(x) + " " + f(y) + " q" + f(-6 + w) + " -14 " + f(-9 + w) + " -26 M" + f(x) + " " + f(y) + " q" + f(w) + " -18 " + f(2 + w) + " -32 M" + f(x) + " " + f(y) + " q" + f(6 + w) + " -12 " + f(12 + w) + " -22", "#55782f", 3.4); }
  return s;
}
// زيزو: وقفات
var ZP = {
  HOLD: { tr: -90, th1: 93, sh1: 90, th2: 85, sh2: 90, ua1: 124, fa1: 8, ua2: 92, fa2: 40, hd: 6 },
  SITF: { tr: -86, th1: 2, sh1: 90, th2: 6, sh2: 92, ua1: 62, fa1: -22, ua2: 70, fa2: -10, hd: 0 },
  THINK: { tr: -90, th1: 92, sh1: 90, th2: 86, sh2: 90, ua1: 62, fa1: -78, ua2: 100, fa2: 60, hd: -8 },
  HURT: { tr: -76, th1: 86, sh1: 98, th2: 74, sh2: 102, ua1: 116, fa1: 14, ua2: 96, fa2: 22, hd: 18 },
  RUN: { tr: -76, th1: 40, sh1: 110, th2: 122, sh2: 170, ua1: 150, fa1: 60, ua2: 30, fa2: -50, hd: 0 },
  RUN2: { tr: -76, th1: 122, sh1: 170, th2: 40, sh2: 110, ua1: 30, fa1: -50, ua2: 150, fa2: 60, hd: 0 },
  POINT: { tr: -90, th1: 92, sh1: 90, th2: 86, sh2: 90, ua1: 20, fa1: -20, ua2: 96, fa2: 100, hd: 0 }
};
function ZZo(o) { return Object.assign({ who: "zizo" }, o || {}); }
