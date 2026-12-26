// ── المرارة: رسومات الفيديو ده ──
function G(x, y, s, inner, rot) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ')' + (rot ? ' rotate(' + (+rot).toFixed(2) + ')' : "") + ' scale(' + (+s).toFixed(4) + ')">' + inner + '</g>'; }
function op(o, inner) { return o <= 0 ? "" : '<g opacity="' + clamp(o).toFixed(3) + '">' + inner + '</g>'; }
function mixC(a, b, k) { k = clamp(k); var o = "#"; for (var i = 1; i < 7; i += 2) o += ("0" + Math.round(lerp(parseInt(a.substr(i, 2), 16), parseInt(b.substr(i, 2), 16), k)).toString(16)).slice(-2); return o; }
var kk = function (u, a, b) { return ease((u - a) / (b - a)); };
function nbL(txt, x, y, k, sz) { k = pop(k); if (k <= 0) return ""; sz *= 1.45; var w = txt.length * sz * 0.56 + 28; return G(x, y, k, '<rect x="' + f(-w / 2) + '" y="' + f(-sz * 0.95) + '" width="' + f(w) + '" height="' + f(sz * 1.6) + '" rx="5" fill="' + INK + '"/>' + T(txt, 0, sz * 0.2, sz, "#fff", 800)); }
function halo(txt, x, y, sz, col, anc) { return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="' + (anc || "middle") + '" style="font:900 ' + sz + 'px Noto Sans Arabic;fill:' + col + ';stroke:#fbf4e4;stroke-width:9px;paint-order:stroke;stroke-linejoin:round">' + txt + '</text>'; }
function labL(px, py, lx, ly, txt, col, k, sz, anc) { if (k <= 0) return ""; var a = clamp(k * 1.6); return line(px, py, lerp(px, lx, a), lerp(py, ly, a), INK, 2.4) + circle(px, py, 6.5, col) + op((k - 0.5) * 3, halo(txt, lx, ly + (ly > py ? sz * 0.95 : -10), sz, col, anc)); }
function qM(x, y, k, t, s) { k = pop(k); return k <= 0 ? "" : G(x, y, k * (s == null ? 1 : s), circle(0, 0, 58, BONE, false, 3) + T("?", 0, 34, 96, ORANGE, 900), Math.sin((t || 0) * 3) * 8); }
var BILE = "#8db33a", BILD = "#4c6b1a", FAT = "#f2c64f", LIV = "#a4523f", STO = "#e2a08c", GUT = "#e3a394", GUTL = "#f6d9cb", SKB = "#f1d5ba", WAT = "#7db4dc", SKM = "#e6b493", HRM = "#8a5a30";
function drop(x, y, s, col, rot) { return G(x, y, s, '<path d="M0 -34 C14 -12 22 0 22 12 A22 22 0 0 1 -22 12 C-22 0 -14 -12 0 -34 Z" fill="' + col + '" stroke="' + INK + '" stroke-width="' + f(2 / Math.max(0.25, s)) + '"/>' + '<path d="M-11 8 a11 11 0 0 0 8 12" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"/>', rot); }
function fatB(x, y, r) { return circle(x, y, r, FAT, false, Math.max(1.6, Math.min(3.4, r * 0.09))) + '<path d="M' + f(x - r * 0.62) + ' ' + f(y - r * 0.1) + ' a' + f(r * 0.62) + ' ' + f(r * 0.62) + ' 0 0 1 ' + f(r * 0.5) + ' ' + f(-r * 0.5) + '" stroke="#fff6cf" stroke-width="' + f(r * 0.14) + '" fill="none" stroke-linecap="round"/>'; }

// ── المرارة نفسها: الرقبة عند (0,0) والجسم نازل لتحت. fill امتلاء، conc تركيز، sq انقباض ──
function gbPath(w, h) { var p = function (x, y) { return f(x * w) + " " + f(y * h); }; return "M-9 -4 C" + p(-12, 26) + " " + p(-42, 44) + " " + p(-50, 96) + " C" + p(-57, 154) + " " + p(-30, 190) + " " + p(0, 190) + " C" + p(30, 190) + " " + p(57, 154) + " " + p(50, 96) + " C" + p(42, 44) + " " + p(12, 26) + " 9 -4 Z"; }
var GBR = 24;
function gb(o, t) {
  var fl = o.fill == null ? 1 : o.fill, sq = o.sq || 0, w = lerp(0.74, 1, fl) * (1 - 0.46 * sq), h = lerp(0.88, 1, fl) * (1 - 0.1 * sq), d = gbPath(w, h), col = mixC(BILE, BILD, o.conc || 0);
  var lv = lerp(178, 14, Math.pow(fl, 0.8)) * h, wv = 3 * Math.sin(t * 3);
  var inn = '<g transform="translate(0 ' + f(96 * h) + ') scale(.8 .86) translate(0 ' + f(-96 * h) + ')"><path d="' + d + '" fill="#e8dcb0" stroke="#55652a" stroke-width="2"/>' + clipD(d, '<g transform="translate(0 ' + f(lv) + ') rotate(' + -GBR + ')"><path d="M-150 ' + f(wv) + ' q37 -10 75 0 t75 0 t75 0 t75 0 V260 H-150 Z" fill="' + col + '"/></g>'
    + [0, 1, 2, 3, 4, 5].map(function (i) { var p = wrap(t * 0.25 + hash(i), 0, 1); return op(0.55 * Math.sin(p * Math.PI), '<circle cx="' + f((hash(i + 4) - 0.5) * 60 * w) + '" cy="' + f(lerp(170, lv + 14, p)) + '" r="5" fill="#d5e59a"/>'); }).join("")) + '</g>';
  var s = '<path d="' + d + '" fill="' + mixC("#a9b75c", "#d98f6d", sq) + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/><path d="' + d + '" fill="url(#hatch)"/>' + inn;
  s += '<path d="M' + f(-33 * w) + ' ' + f(82 * h) + ' C' + f(-40 * w) + ' ' + f(112 * h) + ' ' + f(-36 * w) + ' ' + f(136 * h) + ' ' + f(-26 * w) + ' ' + f(152 * h) + '" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".55"/>';
  if (sq > 0.05) s += op(sq, clipD(d, [58, 92, 126, 156].map(function (y) { return '<path d="M' + f(-52 * w) + ' ' + f(y * h) + ' q' + f(16 * w) + ' 7 ' + f(26 * w) + ' 1 M' + f(52 * w) + ' ' + f(y * h) + ' q' + f(-16 * w) + ' 7 ' + f(-26 * w) + ' 1" stroke="' + INK + '" stroke-width="2.4" fill="none" stroke-linecap="round"/>'; }).join("")));
  return s;
}
// ── الرسمة الأساسية: الكبد والمرارة والقنوات والمعدة والإتناشر، من قدام (يمين الجسم على شمال الشاشة) ──
var NECK = [258, 432], JN = [346, 462], GBS = 1.12;
var CYS = [NECK, [280, 436], [308, 458], JN], HEPA = [[270, 330], [318, 372], [342, 412], JN], HEPB = [[430, 288], [378, 350], [350, 408], JN], CBD = [JN, [356, 540], [356, 640], [348, 706], [306, 752]];
var DUO = [[404, 604], [350, 596], [300, 622], [284, 690], [282, 780], [306, 852], [380, 884], [470, 872], [540, 846]];
var LIVD = "M58 402 C40 290 92 196 214 172 C340 150 470 176 560 226 C528 290 440 322 366 352 C292 384 224 446 142 460 C92 466 66 444 58 402 Z";
var STOD = "M416 214 C418 262 430 280 446 262 C478 214 566 220 590 306 C616 408 586 540 504 612 C462 648 414 650 396 636 L396 570 C432 566 456 520 452 452 C448 392 412 330 394 262 L388 214 Z";
function body(t) {
  var s = paper() + '<path d="M-14 -600 C-6 100 34 420 44 600 C50 760 14 900 -6 1100 V1600 H646 V1100 C626 900 590 760 596 600 C606 420 646 100 654 -600 Z" fill="' + SKB + '" stroke="' + INK + '" stroke-width="3.4"/>';
  for (var i = 0; i < 4; i++) { var y = 60 + i * 86, o = i * 12; s += '<path d="M300 ' + (y - 40 + i * 14) + ' C200 ' + (y - 40) + ' 60 ' + (y - 10) + ' ' + (18 + o) + ' ' + (y + 110) + ' M340 ' + (y - 40 + i * 14) + ' C440 ' + (y - 40) + ' 580 ' + (y - 10) + ' ' + (622 - o) + ' ' + (y + 110) + '" stroke="#d9b592" stroke-width="20" fill="none" stroke-linecap="round" opacity=".55"/>'; }
  return s + R(306, -300, 28, 520, "#ead0b0", 0, 10, ' opacity=".7"');
}
function bil(o, t) {
  o = o || {}; var s = o.nobody ? "" : body(t), dm = o.dim || 0, sw = Math.sin(t * 2.2) * 2;
  // لفايف الأمعاء
  var g = tube([[540, 846], [580, 900], [520, 946], [420, 930], [300, 944], [180, 930], [110, 980], [180, 1030], [320, 1020], [460, 1024], [560, 1010], [570, 1070], [440, 1092], [280, 1084], [150, 1096], [90, 1160], [260, 1180], [560, 1170]], 50, GUT);
  g += shape("M330 744 C312 700 340 660 390 660 C450 662 500 610 580 590 C606 590 606 624 580 640 C520 666 470 712 410 728 C380 740 350 770 330 744 Z", "#ecc987", true, 2.6);   // البنكرياس
  g += tube(DUO, 62, GUT) + '<path d="' + smooth(DUO) + '" stroke="' + GUTL + '" stroke-width="40" fill="none" stroke-linecap="round"/>';
  g += shape(STOD, STO, true, 3) + '<path d="M560 300 C582 380 566 490 510 560" stroke="#f3c6b6" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M470 300 C496 380 506 470 470 560 M520 270 C552 370 548 460 500 580" stroke="#b9705c" stroke-width="2.4" fill="none" opacity=".7"/>';
  s += op(1 - dm, g) + (o.behind || "");
  // الكبد
  var lg = shape(LIVD, LIV, true, 3.2) + '<path d="M104 300 C122 232 190 204 270 196" stroke="#cf8570" stroke-width="13" fill="none" stroke-linecap="round" opacity=".8"/><path d="M372 164 C384 226 380 290 366 350" stroke="#7d3a2c" stroke-width="3" fill="none"/>';
  s += o.livGlow > 0 ? op(o.livGlow, '<path d="' + LIVD + '" fill="none" stroke="#ffb35c" stroke-width="26" filter="url(#soft)"/>') + lg : lg;
  // القنوات
  s += tube(HEPA, 15, "#a9b75c") + tube(HEPB, 15, "#a9b75c") + (o.noGb ? tube(CYS.slice(2), 11, "#a9b75c") : tube(CYS, 11, "#a9b75c")) + tube(CBD, 17, "#a9b75c");
  [HEPA, HEPB].forEach(function (P) { s += '<path d="' + smooth(P) + '" stroke="#e4ecc0" stroke-width="7" fill="none"/>'; }); s += '<path d="' + smooth(CBD) + '" stroke="#e4ecc0" stroke-width="9" fill="none"/>' + (o.noGb ? "" : '<path d="' + smooth(CYS) + '" stroke="#e4ecc0" stroke-width="5" fill="none"/>');
  if (o.noGb) s += line(300, 440, 318, 468, INK, 8) + line(300, 440, 318, 468, "#c7ccd2", 4.5);
  s += G(311, 750, 1, circle(0, 0, 15, "#d98f6d", false, 2.4) + circle(0, 0, 2 + 7 * (o.open || 0), (o.open || 0) > 0.3 ? BILE : INK, false, 0));   // الصمام
  if (o.dash > 0) s += op(o.dash, '<g transform="translate(' + NECK[0] + ' ' + NECK[1] + ') rotate(' + GBR + ') scale(' + GBS + ')"><path d="' + gbPath(1, 1) + '" fill="#fbf4e4" fill-opacity=".55" stroke="' + ORANGE + '" stroke-width="4.5" stroke-dasharray="13 9" stroke-dashoffset="' + f(-t * 14) + '"/></g>');
  var gk = o.gbOp == null ? 1 : o.gbOp;
  if (gk > 0) { s += op(gk, '<g transform="translate(' + f(NECK[0] + (o.gx || 0)) + ' ' + f(NECK[1] + (o.gy || 0)) + ') rotate(' + GBR + ') scale(' + f(GBS * 100) / 100 + ')">' + (o.hl > 0 ? op(o.hl * (0.75 + 0.25 * Math.sin(t * 5)), '<path d="' + gbPath(1, 1) + '" fill="#d6ef6a" stroke="#d6ef6a" stroke-width="44" filter="url(#soft)"/>') : "") + gb(o, t) + '</g>'); }
  return s;
}
function bflow(P, t, n, sp, r, maxp) { return flow(P, t, n, BILE, sp, r, maxp, BILD); }

// ── راجل عادي جديد من قدام: أصل الرسم عند قاعدة الرقبة، الطول الكلي حوالي 930 ──
function hand(x, y, rot, flip) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(rot) + ') scale(' + (flip ? -1 : 1) + ' 1)">' + shape("M-13 -8 C-17 8 -16 24 -10 36 C-6 46 8 46 12 36 C17 24 16 8 13 -8 Z", SKM, false, 2.2) + '<path d="M-4 22 V38 M4 22 V39" stroke="' + INK + '" stroke-width="1.6" stroke-linecap="round"/>' + shape("M-12 2 C-22 8 -25 20 -20 27 C-14 28 -12 20 -9 14 Z", SKM, false, 2.2) + '</g>'; }
function armP(sx, sy, hx, hy, bend) {   // كوع بالـIK
  var A = 122, B = 116, dx = hx - sx, dy = hy - sy, D = Math.min(A + B - 1, Math.hypot(dx, dy)), a = Math.acos((A * A + D * D - B * B) / (2 * A * D)), th = Math.atan2(dy, dx) + bend * a, ex = sx + Math.cos(th) * A, ey = sy + Math.sin(th) * A;
  return { e: [ex, ey], rot: Math.atan2(hy - ey, hx - ex) * 57.3 - 90 };
}
function limb(a, b, w1, w2, col, sw) { var th = Math.atan2(b[1] - a[1], b[0] - a[0]) + Math.PI / 2, c = Math.cos(th), n = Math.sin(th); return '<path d="M' + f(a[0] + c * w1) + ' ' + f(a[1] + n * w1) + ' L' + f(b[0] + c * w2) + ' ' + f(b[1] + n * w2) + ' A' + f(w2) + ' ' + f(w2) + ' 0 0 0 ' + f(b[0] - c * w2) + ' ' + f(b[1] - n * w2) + ' L' + f(a[0] - c * w1) + ' ' + f(a[1] - n * w1) + ' A' + f(w1) + ' ' + f(w1) + ' 0 0 0 ' + f(a[0] + c * w1) + ' ' + f(a[1] + n * w1) + ' Z" fill="' + col + '" stroke="' + INK + '" stroke-width="' + (sw || 2.4) + '" stroke-linejoin="round"/>'; }
function sleeve(a, b) { var th = Math.atan2(b[1] - a[1], b[0] - a[0]) * 57.3 - 90, L = Math.hypot(b[0] - a[0], b[1] - a[1]), d = "M-30 0 C-30 -34 30 -34 30 0 L29 " + f(L) + " Q0 " + f(L + 9) + " -29 " + f(L) + " Z"; return '<g transform="translate(' + f(a[0]) + ' ' + f(a[1]) + ') rotate(' + f(th) + ')">' + shape(d, "#f3ecdb", true, 2.4) + clipD(d, [0, 1, 2].map(function (i) { return '<path d="M-40 ' + f(L - 8 - i * 34) + ' Q0 ' + f(L + 1 - i * 34) + ' 40 ' + f(L - 8 - i * 34) + '" stroke="#33496b" stroke-width="10" fill="none"/>'; }).join("")) + '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="2.4"/></g>'; }
function fist(x, y, rot) { var s = shape("M-17 -14 C-20 6 -16 20 0 21 C16 20 20 6 17 -14 C10 -22 -10 -22 -17 -14 Z", SKM, false, 2.4); for (var i = 0; i < 4; i++) s += R(-19, -17 + i * 9, 25, 9.5, SKM, 1.8, 5); return G(x, y, 1, s, rot); }
function armM(sd, hx, hy, bend, noHand) { var S = [sd * 90, 44], q = armP(S[0], S[1], hx, hy, bend), m = [lerp(S[0], q.e[0], 0.66), lerp(S[1], q.e[1], 0.66)]; return limb(q.e, [hx, hy], 18, 13, SKM) + limb(S, q.e, 24, 19, SKM) + sleeve(S, m) + (noHand ? "" : hand(hx, hy, q.rot, sd > 0)); }
function headM(o, t) {   // فتحة البق o.m من 0 لـ1، o.chew مضغ، o.happy
  var j = (o.chew ? 3 * Math.abs(Math.sin(t * 9)) : 0) + 9 * (o.m || 0), bl = Math.sin(t * 1.8) > 0.97, s = "";
  s += shape("M-25 -26 C-24 -6 -30 6 -46 14 L46 14 C30 6 24 -6 25 -26 Z", "#d59f7d", false, 2.4);
  s += shape("M-50 -84 c-13 -6 -16 24 -3 28 Z", SKM, false, 2.2) + shape("M50 -84 c13 -6 16 24 3 28 Z", SKM, false, 2.2);
  s += shape("M-51 -96 C-53 -56 -47 -24 -24 " + f(-6 + j) + " C-9 " + f(3 + j) + " 9 " + f(3 + j) + " 24 " + f(-6 + j) + " C47 -24 53 -56 51 -96 C48 -140 -48 -140 -51 -96 Z", SKM, false, 2.6);
  s += shape("M-54 -82 C-66 -130 -40 -158 -6 -156 C36 -164 66 -136 54 -82 C50 -92 48 -104 42 -112 C22 -104 -8 -106 -26 -120 C-32 -106 -48 -104 -54 -82 Z", HRM, true, 2.6) + '<path d="M-22 -122 C-14 -138 6 -144 24 -140 M-6 -112 C10 -126 26 -126 38 -120" stroke="#5d3a1c" stroke-width="2" fill="none" stroke-linecap="round"/>';
  s += [-1, 1].map(function (q) { return (bl || o.closed ? '<path d="M' + (q * 21 - 8) + ' -74 q8 ' + (o.closed ? -7 : 5) + ' 16 0" stroke="' + INK + '" stroke-width="2.8" fill="none" stroke-linecap="round"/>' : '<ellipse cx="' + q * 21 + '" cy="-75" rx="8.5" ry="7" fill="#fff" stroke="' + INK + '" stroke-width="1.6"/><circle cx="' + f(q * 21 + (o.lx || 0)) + '" cy="' + f(-75 + (o.ly || 0)) + '" r="4.6" fill="#3a5a4a"/><circle cx="' + f(q * 21 + (o.lx || 0)) + '" cy="' + f(-75 + (o.ly || 0)) + '" r="2.3" fill="' + INK + '"/>') + '<path d="M' + (q * 21 - 11) + ' ' + f(-93 - (o.up || 0) * 5 + (q > 0 ? -1 : 1)) + ' q11 -6 22 0" stroke="#6d4522" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse cx="' + q * 32 + '" cy="-52" rx="9" ry="6" fill="#d9705a" opacity=".32"/>'; }).join("");
  s += '<path d="M-2 -70 C-4 -60 -10 -54 -6 -50 C-2 -47 4 -48 7 -51" stroke="' + INK + '" stroke-width="2" fill="none" stroke-linecap="round"/>';
  if (o.m > 0.05) s += '<ellipse cx="0" cy="' + f(-29 + j * 0.3) + '" rx="' + f(15 + 3 * o.m) + '" ry="' + f(3 + 14 * o.m) + '" fill="#6d2a26" stroke="' + INK + '" stroke-width="2.2"/><path d="M-11 ' + f(-37 + 0 * j) + ' h22" stroke="#fff" stroke-width="5"/>';
  else if (o.chew) s += '<path d="M-13 ' + f(-29 + j * 0.6) + ' q13 ' + f(6 - 8 * Math.abs(Math.sin(t * 9))) + ' 26 0" stroke="' + INK + '" stroke-width="2.6" fill="none" stroke-linecap="round"/><ellipse cx="' + f(26) + '" cy="-36" rx="11" ry="' + f(8 + j) + '" fill="#e2a988"/>';
  else s += o.happy ? '<path d="M-19 -36 Q0 -12 19 -36 Z" fill="#fff" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>' : '<path d="M-14 -31 q14 7 28 0" stroke="' + INK + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
  return s;
}
var TOR = "M-34 8 C-60 14 -100 14 -112 40 C-112 90 -92 130 -88 190 C-84 240 -88 290 -92 338 L92 338 C88 290 84 240 88 190 C92 130 112 90 112 40 C100 14 60 14 34 8 C16 26 -16 26 -34 8 Z";
function manF(x, y, s, o, t) {
  var g = "", br = Math.sin(t * 2) * 1.2;
  if (!o.bust) {
    [-1, 1].forEach(function (q) { g += '<g transform="scale(' + q + ' 1)">' + shape("M14 742 C14 726 50 722 58 744 C74 752 84 760 82 776 H12 Z", "#f4efe0", false, 2.6) + '<path d="M12 768 H82" stroke="' + INK + '" stroke-width="2"/>' + shape("M2 330 C0 420 8 560 14 744 H60 C72 600 94 440 92 326 Z", "#7d6f55", true, 2.6) + '</g>'; });
    g += R(-92, 326, 184, 16, "#4a3527", 2.4, 3) + R(-11, 324, 22, 20, "#d6b25a", 2, 3);
  }
  if (o.back) g += o.back;
  g += shape(TOR, "#f3ecdb", false, 2.8) + clipD(TOR, [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { return '<path d="M-130 ' + (58 + i * 36) + ' Q0 ' + (72 + i * 36) + ' 130 ' + (58 + i * 36) + '" stroke="#33496b" stroke-width="10" fill="none"/>'; }).join("")) + '<path d="' + TOR + '" fill="url(#hatch)"/><path d="' + TOR + '" fill="none" stroke="' + INK + '" stroke-width="2.8"/>';
  if (o.xr > 0) { var W = "M-62 66 H62 Q84 66 84 92 L78 300 Q76 322 54 322 H-54 Q-76 322 -78 300 L-84 92 Q-84 66 -62 66 Z"; g += op(o.xr, '<path d="' + W + '" fill="' + SKB + '" stroke="' + INK + '" stroke-width="4"/>' + clipD(W, '<g transform="translate(0 196) scale(.292) translate(-320 -560)">' + bil(Object.assign({ nobody: 1 }, o.bil), t) + (o.over || "") + '</g>') + '<path d="' + W + '" fill="none" stroke="' + INK + '" stroke-width="3.4"/>'); }
  g += G(0, br, 1, headM(o, t)) + '<path d="M-40 10 C-20 32 20 32 40 10" stroke="#33496b" stroke-width="7" fill="none"/>';
  if (o.mid) g += o.mid;
  if (o.L) g += armM(-1, o.L[0], o.L[1], o.bL || 1, o.nh); if (o.R) g += armM(1, o.R[0], o.R[1], o.bR || -1, o.nh || o.nhR);
  if (o.front) g += o.front;
  return G(x, y, s, g);
}
function room(t) {
  var s = '<rect x="-600" y="-600" width="1840" height="1500" fill="#ecdcbd"/>'; for (var i = -8; i < 16; i++) s += '<path d="M' + i * 80 + ' -600 V900" stroke="#dfcaa3" stroke-width="16" opacity=".5"/>';
  s += R(36, 170, 150, 200, "#cfe2ea", 3.4, 4) + clipD("M38 172 H184 V368 H38 Z", G(wrap(t * 12, -60, 260), 230, 1, '<path d="M0 20 c-20 0 -20 -26 0 -26 c4 -22 40 -22 44 0 c22 0 22 26 0 26 Z" fill="#fff"/>')) + '<path d="M111 170 V370 M36 270 H186" stroke="' + INK + '" stroke-width="3"/>';
  s += line(540, -600, 540, 180, INK, 3) + shape("M496 236 C500 200 520 182 540 180 C560 182 580 200 584 236 Z", ORANGE, true, 3) + '<circle cx="540" cy="244" r="' + f(74 + 3 * Math.sin(t * 3)) + '" fill="url(#glowW)" opacity=".8"/>';
  return s + '<rect x="-600" y="900" width="1840" height="700" fill="#b98a5c"/><path d="M-600 900 H1240 M-600 960 H1240 M-600 1030 H1240" stroke="' + INK + '" stroke-width="2.6"/>';
}
function burger(x, y, s, bite, t) {   // العرض 200 تقريبًا
  var g = shape("M-92 40 H92 C96 66 78 74 60 74 H-60 C-78 74 -96 66 -92 40 Z", "#dc9a4e", true, 3);
  g += shape("M-98 18 Q-102 44 -84 44 H84 Q102 44 98 18 Z", "#74402a", true, 3) + '<path d="M-60 32 h10 M-20 28 h12 M30 34 h10 M62 28 h8" stroke="#4d2718" stroke-width="4" stroke-linecap="round"/>';
  g += shape("M-100 8 H100 L74 24 L60 38 L44 22 L-10 22 L-30 40 L-48 22 L-84 22 Z", "#f3b83c", false, 2.6) + R(-90, -8, 180, 16, "#cf4a35", 2.6, 8);
  g += shape("M-106 -8 C-96 -28 -84 -4 -70 -18 C-56 -30 -44 -4 -28 -18 C-14 -30 0 -4 14 -18 C28 -30 42 -4 58 -18 C74 -30 92 -6 106 -8 C100 4 -100 4 -106 -8 Z", "#8fb14a", false, 2.6);
  g += shape("M-98 -18 C-100 -76 -50 -102 0 -102 C50 -102 100 -76 98 -18 C60 -10 -60 -10 -98 -18 Z", "#e3a457", true, 3) + '<path d="M-74 -44 C-66 -72 -36 -86 -4 -88" stroke="#f4cd8f" stroke-width="9" fill="none" stroke-linecap="round"/>';
  [[-50, -52], [-20, -74], [14, -56], [44, -70], [66, -44], [-72, -32], [-8, -40]].forEach(function (q, i) { g += '<ellipse cx="' + q[0] + '" cy="' + q[1] + '" rx="6" ry="3.6" fill="#fbf0d2" stroke="' + INK + '" stroke-width="1.4" transform="rotate(' + i * 37 + ' ' + q[0] + ' ' + q[1] + ')"/>'; });
  if (bite) { var id = "bt" + (++CLIPN), B = "M-52 -110 A24 24 0 0 0 -30 -66 A24 24 0 0 0 4 -46 A24 24 0 0 0 36 -66 A24 24 0 0 0 54 -110 Z"; g = '<clipPath id="' + id + '"><path clip-rule="evenodd" d="M-200 -200 H200 V200 H-200 Z ' + B + '"/></clipPath><g clip-path="url(#' + id + ')">' + g + '</g>' + clipD("M-98 -18 C-100 -76 -50 -102 0 -102 C50 -102 100 -76 98 -18 Z", '<path d="M-52 -110 A24 24 0 0 0 -30 -66 A24 24 0 0 0 4 -46 A24 24 0 0 0 36 -66 A24 24 0 0 0 54 -110" fill="none" stroke="' + INK + '" stroke-width="3"/>') + '<path d="M-26 -60 A22 20 0 0 0 4 -40 A22 20 0 0 0 32 -60" stroke="#f6dfb0" stroke-width="6" fill="none"/>'; }
  return G(x, y, s, g);
}
// ── قطاع جوه الأمعاء: خمل ──
function villus(x, y, w, h, i, t, a) { var sw = Math.sin(t * 1.6 + i) * 5, d = "M" + f(x - w) + " " + f(y + 40) + " L" + f(x - w) + " " + f(y - h + w) + " C" + f(x - w + sw) + " " + f(y - h - w * 0.4) + " " + f(x + w + sw) + " " + f(y - h - w * 0.4) + " " + f(x + w) + " " + f(y - h + w) + " L" + f(x + w) + " " + f(y + 40) + " Z";
  return shape(d, GUT, true, 3) + '<path d="M' + f(x) + ' ' + f(y + 40) + ' V' + f(y - h + w * 1.3) + '" stroke="' + INK + '" stroke-width="' + f(w * 0.62 + 4) + '" stroke-linecap="round"/><path d="M' + f(x) + ' ' + f(y + 40) + ' V' + f(y - h + w * 1.3) + '" stroke="' + mixC("#f7ecd2", "#f7dc8a", a || 0) + '" stroke-width="' + f(w * 0.62) + '" stroke-linecap="round"/><path d="M' + f(x - w * 0.66) + ' ' + f(y + 40) + ' V' + f(y - h + w * 1.2) + ' M' + f(x + w * 0.66) + ' ' + f(y + 40) + ' V' + f(y - h + w * 1.2) + '" stroke="#b8483e" stroke-width="4" stroke-linecap="round"/>'; }
function lumen(t, h, a, top) { var s = '<rect x="-600" y="-600" width="1840" height="2200" fill="#fbefdd"/><rect x="-600" y="-600" width="1840" height="2200" fill="url(#grid)" opacity=".6"/>'; if (top) { s += '<g transform="translate(0 0) scale(1 -1)">'; for (var j = -2; j < 9; j++) s += villus(j * 96 + 20, 60, 36, top + (j % 2) * 24, j + 20, t, 0); s += '</g>'; } for (var i = -2; i < 9; i++) s += villus(i * 96 + 32, 1070, 38, h + (i % 2 ? 26 : 0), i, t, a); return s; }
