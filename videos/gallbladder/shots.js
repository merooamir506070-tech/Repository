var STILL = {};
var BLOOD = "#b8483e", BLOODL = "#e8a59b", DRUG = "#fbfaf2", SHIRT = "#4f7aa0", SCRUB = "#6f9f94", SCRUBD = "#4f7d72", SHEET = "#a9c3cf", STEEL = "#b9bcc0", SCREEN = "#1f2a2a", ECG = "#7ee08a", MINUS = "#46698a", SEPIA = "#e2cfa6", WOOD = "#9a6a3e", COAT = "#3a3430";
function ar(n) { return String(n).replace(/\d/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[d]; }); }
function E(cx, cy, rx, ry, fill, sw, ex) { return '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '"' + (ex || "") + '/>'; }
function G(x, y, s, inner, rot) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ')' + (rot ? ' rotate(' + f(rot) + ')' : "") + ' scale(' + f(s) + ')">' + inner + '</g>'; }
function op(o, inner) { return o <= 0 ? "" : '<g opacity="' + f(clamp(o)) + '">' + inner + '</g>'; }
function line(x1, y1, x2, y2, col, w, ex) { return '<path d="M' + f(x1) + ' ' + f(y1) + ' L' + f(x2) + ' ' + f(y2) + '" stroke="' + (col || INK) + '" stroke-width="' + (w || 2) + '" stroke-linecap="round"' + (ex || "") + '/>'; }
function card(x, y, w, h, fill) { return R(x + 5, y + 6, w, h, INK, 0, 14) + R(x, y, w, h, fill || "#f8f2e4", 2.6, 14); }
function tag(text, x, y, k, col, sz, fill) { k = pop(k); if (k <= 0) return ""; sz = sz || 30; var w = text.length * sz * 0.62 + 40; return G(x, y, k, card(-w / 2, -sz * 0.9, w, sz * 1.8, fill) + T(text, 0, sz * 0.38, sz, col || INK, 800)); }
function along(P, p) {
  var L = [0], i; for (i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  var tgt = clamp(p) * L[L.length - 1]; for (i = 1; i < P.length; i++) if (L[i] >= tgt) { var k = (tgt - L[i - 1]) / ((L[i] - L[i - 1]) || 1); return [lerp(P[i - 1][0], P[i][0], k), lerp(P[i - 1][1], P[i][1], k)]; }
  return P[P.length - 1];
}
function poly(P) { return P.map(function (q, i) { return (i ? "L" : "M") + f(q[0]) + " " + f(q[1]); }).join(" "); }
function smooth(P) { var d = "M" + f(P[0][0]) + " " + f(P[0][1]); for (var i = 0; i < P.length - 1; i++) { var p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(P.length - 1, i + 2)]; d += " C" + f(p1[0] + (p2[0] - p0[0]) / 6) + " " + f(p1[1] + (p2[1] - p0[1]) / 6) + " " + f(p2[0] - (p3[0] - p1[0]) / 6) + " " + f(p2[1] - (p3[1] - p1[1]) / 6) + " " + f(p2[0]) + " " + f(p2[1]); } return d; }
function tube(P, w, col) { var d = smooth(P); return '<path d="' + d + '" stroke="' + INK + '" stroke-width="' + f(w + 3.4) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="' + d + '" stroke="' + col + '" stroke-width="' + f(w) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'; }
function flow(P, t, n, col, sp, r, maxp, stroke) { var s = ""; for (var i = 0; i < n; i++) { var p = ((t * (sp || 0.35) + i / n) % 1) * (maxp == null ? 1 : maxp), q = along(P, p); s += '<circle cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" r="' + (r || 5) + '" fill="' + (col || DRUG) + '" stroke="' + (stroke || INK) + '" stroke-width="1.2"/>'; } return s; }
function wrap(v, a, b) { var w = b - a; return a + (((v - a) % w) + w) % w; }
function pbub(x, y, k, inner) { k = pop(k); return k <= 0 ? "" : G(x, y, k, inner); }
function clipD(d, inner) { var id = "cd" + (++CLIPN); return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function nb(text, x, y, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = (sz || 22) * 1.45; var w = text.length * sz * 0.56 + 28; return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')"><rect x="' + f(-w / 2) + '" y="' + f(-sz * 0.95) + '" width="' + f(w) + '" height="' + f(sz * 1.6) + '" rx="5" fill="' + INK + '"/><text x="0" y="' + f(sz * 0.32) + '" text-anchor="middle" style="font:800 ' + sz + 'px Noto Sans Arabic;fill:#fff;direction:rtl">' + text + '</text></g>'; }
function check(x, y, k) { return pbub(x, y, k, circle(0, 0, 46, OLIVE, false, 3) + '<path d="M-20 2 L-6 16 L22 -14" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'); }
function counter(u, d0, d1, a, b) { return Math.round(lerp(a, b, ease((u - d0) / (d1 - d0)))); }
function dropS(x, y, s, col) { return G(x, y, s || 1, shape("M0 -34 C14 -12 22 0 22 12 A22 22 0 0 1 -22 12 C-22 0 -14 -12 0 -34 Z", col || MILK, false, 2.4) + '<path d="M-10 8 a10 10 0 0 0 8 12" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>'); }
function heart(x, y, s, col) { return G(x, y, s, shape("M0 18 C-30 -4 -26 -26 -12 -26 C-4 -26 0 -18 0 -14 C0 -18 4 -26 12 -26 C26 -26 30 -4 0 18 Z", col || ORANGE, false, 2.4)); }
function qMark(x, y, k, t, s) { k = pop(k); return k <= 0 ? "" : G(x, y, k * (s || 1), circle(0, 0, 58, BONE, false, 3) + T("؟", 0, 32, 96, ORANGE, 900), Math.sin((t || 0) * 3) * 8); }
function bubble(text, x, y, k, sz, tx) { k = pop(k); if (k <= 0) return ""; sz = sz || 30; var w = text.length * sz * 0.6 + 40; return G(x, y, k, '<path d="M' + f(-w / 2 + 14) + ' ' + f(-sz) + ' H' + f(w / 2 - 14) + ' Q' + f(w / 2) + ' ' + f(-sz) + ' ' + f(w / 2) + ' ' + f(-sz + 14) + ' V' + f(sz - 14) + ' Q' + f(w / 2) + ' ' + f(sz) + ' ' + f(w / 2 - 14) + ' ' + f(sz) + ' H' + f((tx || 0) + 14) + ' L' + f(tx || 0) + ' ' + f(sz + 26) + ' L' + f((tx || 0) - 4) + ' ' + f(sz) + ' H' + f(-w / 2 + 14) + ' Q' + f(-w / 2) + ' ' + f(sz) + ' ' + f(-w / 2) + ' ' + f(sz - 14) + ' V' + f(-sz + 14) + ' Q' + f(-w / 2) + ' ' + f(-sz) + ' ' + f(-w / 2 + 14) + ' ' + f(-sz) + ' Z" fill="#fff" stroke="' + INK + '" stroke-width="2.6"/>' + T(text, 0, sz * 0.36, sz, INK, 800)); }
function zzz(x, y, t, k, col) { if (k <= 0) return ""; var s = ""; for (var i = 0; i < 3; i++) { var p = (t * 0.45 + i / 3) % 1; s += op(k * Math.sin(p * Math.PI), T("z", x + p * 40 + i * 4, y - p * 70, 20 + p * 22, col || BLUE, 900)); } return s; }
var MILK = "#fbfaf2";
function star(x, y, r, col, rot) { var P = []; for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; P.push([Math.cos(a) * rr, Math.sin(a) * rr]); } return G(x, y, 1, shape(poly(P) + " Z", col || "#f2c14e", false, 2.2), rot || 0); }
function sparkle(x, y, t, k, n, rad) { var s = ""; n = n || 5; for (var i = 0; i < n; i++) { var a = i / n * 6.283 + t * 0.6, p = 0.6 + 0.4 * Math.sin(t * 4 + i * 1.7); s += op(k * p, star(x + Math.cos(a) * (rad || 90), y + Math.sin(a) * (rad || 90) * 0.8, 10 + 6 * p, "#f2c14e")); } return s; }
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
// ── المشاهد ──
var C0 = [320, 522];
// 0: Which organ in your body stores a green liquid, and squeezes it out when you eat?
shot(0, function (u) { var a = kk(u, 0.75, 1.5), b = kk(u, 3.1, 3.6), k = a - b * 0.62; return [320, lerp(540, 455, k), lerp(1, 1.95, k)]; }, function (u, d, t) {
  var sq = Math.max(kk(u, 2.55, 2.85) - kk(u, 3.6, 4.0), 0), e = kk(u, 3.2, 3.6), ch = u > 3.75, hy = lerp(232, 34, e) + (ch ? 185 * kk(u, 3.8, 4.15) : 0), hx = lerp(146, 48, e) + (ch ? 92 * kk(u, 3.8, 4.1) : 0);
  var fork = '<g transform="translate(' + f(hx) + ' ' + f(hy) + ') rotate(' + f(-38) + ')">' + '<path d="M0 26 V-40" stroke="' + INK + '" stroke-width="7" stroke-linecap="round"/><path d="M0 26 V-40" stroke="#c7ccd2" stroke-width="4" stroke-linecap="round"/><path d="M-8 -62 V-46 Q0 -34 8 -46 V-62 M0 -62 V-40" stroke="' + INK + '" stroke-width="4" fill="none" stroke-linecap="round"/>' + (ch ? "" : G(0, -68, 0.5, circle(-14, 0, 17, "#c5713e", true, 4) + circle(12, 4, 18, "#d98a4d", true, 4))) + '</g>';
  var s = room(t) + '<ellipse cx="320" cy="1022" rx="120" ry="13" fill="#2a2622" opacity=".25"/>';
  s += manF(320, 238, 1, { xr: kk(u, 0.5, 0.95), bil: { hl: 0.3 + 0.7 * kk(u, 1.3, 1.7), sq: sq, conc: 0.35, open: sq, dim: 0.15 }, over: u > 2.6 ? op(sq, bflow(CYS.concat(CBD.slice(1)), t, 9, 0.8, 9)) : "", m: u > 3.35 && !ch ? 1 : 0, chew: ch, up: 1 - e, ly: 1, L: [-128, 268], bL: 1, R: [hx, hy], bR: -1, nhR: 1, front: fork + fist(hx, hy + 6, -38) }, t);
  s += qM(452, 262, u - 0.95, t, 0.5 * (1 - kk(u, 3.1, 3.4)));
  return s;
});
// 1: It's your gallbladder, a small pouch tucked under your liver.
shot(1, camMove([250, 520, 1.5], [312, 500, 1.02]), function (u, d, t) {
  var s = bil({ hl: 1, conc: 0.35, dim: 0.25, livGlow: kk(u, 2.1, 2.5) }, t);
  s += labL(200, 600, 200, 704, "gallbladder", "#55752a", kk(u, 0.3, 0.9), 38) + op(kk(u, 2.25, 2.6), T("LIVER", 230, 306, 52, "#fff", 900));
  s += op(kk(u, 1.1, 1.5) * (1 - kk(u, 2.2, 2.6)), ring(206, 536, 142, t, kk(u, 1.1, 1.8)));
  return s;
});
// 2: Your liver makes that liquid, called bile, up to a liter a day.
shot(2, camMove([300, 360, 1.3], [320, 545, 1.0]), function (u, d, t) {
  var s = bil({ conc: 0.35, dim: 0.72, fill: 0.7, livGlow: 0.7 }, t), k = kk(u, 0.2, 0.7);
  var L0 = [[130, 330], [180, 260], [250, 230], [320, 220], [200, 360], [290, 300], [430, 230], [120, 400], [480, 250], [360, 280]];
  s += clipD(LIVD, L0.map(function (q, i) { var p = wrap(t * 0.55 + i * 0.37, 0, 1), to = i % 3 === 2 || q[0] > 400 ? [424, 294] : [272, 332]; return op(k * Math.min(1, p * 5) * (1 - Math.pow(p, 6)), drop(lerp(q[0], to[0], p * p), lerp(q[1], to[1], p * p), 0.62 * Math.min(1, p * 3), BILE)); }).join(""));
  s += op(k, bflow(HEPA, t, 5, 0.6, 5.5) + bflow(HEPB, t, 5, 0.6, 5.5));
  s += op(1 - kk(u, 1.3, 1.6), T("LIVER", 215, 250, 0.1, "#fff", 900)) + op(kk(u, 1.4, 1.7), halo("bile", 480, 440, 64, "#55752a"));
  // زجاجة لتر
  var f0 = kk(u, 1.95, 3.1), B = "M-34 -190 V-140 C-36 -110 -76 -104 -78 -64 V150 Q-78 172 -56 172 H56 Q78 172 78 150 V-64 C76 -104 36 -110 34 -140 V-190 Z", lv = lerp(170, -60, f0);
  s += pbub(470, 760, u - 1.75, '<path d="' + B + '" fill="#eef4f2" stroke="' + INK + '" stroke-width="4"/>' + clipD(B, '<path d="M-90 ' + f(lv) + ' q22 ' + f(-8 * Math.sin(t * 6)) + ' 45 0 t45 0 t45 0 t45 0 V190 H-90 Z" fill="' + BILE + '"/>') + '<path d="' + B + '" fill="none" stroke="' + INK + '" stroke-width="4"/>' + R(-40, -208, 80, 24, "#55752a", 3, 5) + [-60, 0, 60, 120].map(function (y) { return line(50, y, 76, y, INK, 3); }).join("") + '<path d="M-58 -50 V130" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".7"/>' + op(kk(u, 2.35, 2.6), halo("1 L", -4, 60, 66, INK)));
  // قرص 24 ساعة
  s += pbub(190, 800, u - 2.7, circle(0, 0, 88, "#fbf7ea", false, 5) + (function () { var a = Math.min(0.999, kk(u, 2.75, 3.5)) * 2 * Math.PI, x = Math.sin(a) * 74, y = -Math.cos(a) * 74; return '<path d="M0 0 V-74 A74 74 0 ' + (a > Math.PI ? 1 : 0) + ' 1 ' + f(x) + ' ' + f(y) + ' Z" fill="' + ORANGE + '" opacity=".3"/>' + line(0, 0, x * 0.85, y * 0.85, INK, 5); })() + halo("24 h", 0, 20, 46, INK));
  return s;
});
// 3: Between meals, your gallbladder stores it and makes it more concentrated.
shot(3, camMove([300, 500, 1.15], [215, 535, 1.75]), function (u, d, t) {
  var fl = lerp(0.25, 1, kk(u, 0.8, 2.2)), c = kk(u, 2.05, 3.0), s = bil({ fill: fl, conc: c, dim: 0.35, hl: 0 }, t);
  s += op(1 - kk(u, 2.1, 2.5), bflow(HEPA, t, 5, 0.6, 5.5) + bflow(HEPB, t, 5, 0.6, 5.5) + bflow(CYS.slice().reverse(), t, 5, 0.8, 4.2));
  if (u < 2) s += op(1 - kk(u, 0.75, 1.05), G(420, 770, 0.72, circle(0, 0, 205, '#c9dbe0', true, 4) + E(0, 0, 118, 118, "#fbf7ea", 4) + E(0, 0, 78, 78, "#f3ecd8", 2.4) + line(-150, -70, -150, 80, INK, 8) + '<path d="M-166 -96 V-60 Q-150 -44 -134 -60 V-96 M-150 -96 V-50" stroke="' + INK + '" stroke-width="5" fill="none"/>' + line(150, -90, 150, 80, INK, 10)));
  if (u > 1.95) for (var i = 0; i < 12; i++) { var q = wrap(t * 0.8 + i / 12, 0, 1), sd = i % 2 ? 1 : -1, y = 60 + hash(i + 2) * 110, a = kk(u, 1.95, 2.3); var lx = sd * (28 + q * 86), r = GBR * Math.PI / 180, X = NECK[0] + GBS * (lx * Math.cos(r) - y * Math.sin(r)), Y = NECK[1] + GBS * (lx * Math.sin(r) + y * Math.cos(r)); s += op(a * Math.sin(q * Math.PI), drop(X, Y, 0.42, WAT, sd > 0 ? -66 : 114)); }
  s += op(kk(u, 2.2, 2.5), halo("water out", 150, 722, 30, BLUE)) + op(kk(u, 1.4, 1.7) * (1 - kk(u, 1.95, 2.15)), halo("stored", 150, 722, 34, "#55752a"));
  return s;
});
// 4: Then you bite into a juicy burger.
shot(4, camPush(320, 522, 1, 1.07), function (u, d, t) {
  var up = kk(u, 0.02, 0.36), dn = kk(u, 0.62, 0.95), by = lerp(lerp(150, 2, up), 118, dn), bit = u > 0.6, s = room(t);
  var bg = burger(0, by, 0.74, bit, t), fing = "";
  [-1, 1].forEach(function (q) { for (var i = 0; i < 4; i++) fing += '<path d="M' + f(q * 88) + ' ' + f(by - 22 + i * 17) + ' L' + f(q * (50 + (i === 0 || i === 3 ? 6 : 0))) + ' ' + f(by - 20 + i * 16) + '" stroke="' + INK + '" stroke-width="19" stroke-linecap="round"/><path d="M' + f(q * 88) + ' ' + f(by - 22 + i * 17) + ' L' + f(q * (50 + (i === 0 || i === 3 ? 6 : 0))) + ' ' + f(by - 20 + i * 16) + '" stroke="' + SKM + '" stroke-width="14.5" stroke-linecap="round"/>'; });
  var dr = ""; if (bit) for (var j = 0; j < 5; j++) { var p = wrap(t * 0.95 + j / 5, 0, 1); dr += op((1 - p) * 1.6, drop(-52 + j * 26, by + 50 + p * p * 190, 0.36 + 0.1 * (j % 2), FAT)); }
  s += manF(320, 470, 2, { bust: 1, m: !bit && u > 0.18 ? 1 : 0, chew: bit && u > 0.72, up: 0.6, ly: 2, closed: bit && u > 1.0, L: [-88, by + 8], bL: 1, R: [88, by + 8], bR: -1, nh: 1, front: bg + fing + dr }, t);
  if (bit && u < 0.95) for (var c = 0; c < 9; c++) { var a = c * 0.7, r = (u - 0.6) * 520; s += op(1 - (u - 0.6) / 0.35, circle(320 + Math.cos(a) * r, 420 + Math.sin(a) * r * 0.7, 6, "#e3a457", false, 2)); }
  s += R(-600, 1010, 1840, 400, "#9a6a3e", 3.4) + '<rect x="-600" y="1010" width="1840" height="400" fill="url(#hatch)"/>';
  return s;
});
// 5: When that fat reaches your small intestine, a hormone called CCK sends the signal.
var FP = [[500, 330], [520, 440], [480, 560], [404, 604], [350, 596], [300, 622], [284, 690], [282, 790]], SIG = [[262, 720], [180, 760], [106, 716], [92, 640], [140, 612]];
function fatIn(t, k, o) { var s = ""; for (var i = 0; i < 7; i++) { var q = along(FP.slice(5).concat([[306, 850], [380, 884], [470, 872]]), clamp(0.06 + i * 0.12)); s += op(k, fatB(q[0] + 7 * Math.sin(t * 2 + i * 2), q[1] + 6 * Math.cos(t * 1.7 + i), (o || 1) * (11 + (i % 3) * 3))); } return s; }
shot(5, camMove([430, 540, 1.3], [250, 660, 1.42]), function (u, d, t) {
  var s = bil({ conc: 0.9, hl: kk(u, 3.75, 4.2) }, t);
  for (var i = 0; i < 8; i++) { var p = clamp(u / 1.55 - i * 0.055), q = along(FP, p * (1 - i * 0.075)); s += fatB(q[0] + 9 * Math.sin(t * 2 + i * 2.1), q[1] + 7 * Math.cos(t * 1.8 + i), 12 + (i % 3) * 3.4); }
  s += op(1 - kk(u, 0.95, 1.2), halo("fat", 570, 700, 56, "#b8860b"));
  s += op(kk(u, 1.1, 1.4) * (1 - kk(u, 2.7, 3.0)), halo("small intestine", 300, 922, 30, "#a4523f")) + op(kk(u, 1.6, 1.9) * (1 - kk(u, 2.6, 2.9)), ring(284, 740, 74, t, kk(u, 1.6, 2.1)));
  var v = kk(u, 2.1, 2.5); s += op(v, tube(SIG, 17, "#d0685c"));
  if (u > 2.4) { var m = kk(u, 2.5, 3.9); for (var j = 0; j < 9; j++) { var z = wrap(t * 0.6 + j / 9, 0, 1) * m, g = along(SIG, z); s += G(g[0], g[1], 1, '<path d="M0 -10 L9 0 L0 10 L-9 0 Z" fill="' + "#4f8fd0" + '" stroke="' + INK + '" stroke-width="2"/>'); } }
  s += nbL("CCK", 128, 834, u - 2.9, 34);
  if (u > 3.75) for (var w = 0; w < 3; w++) { var h = wrap(t * 1.1 + w / 3, 0, 1); s += op((1 - h) * 0.9, '<circle cx="196" cy="548" r="' + f(90 + h * 70) + '" fill="none" stroke="#4f8fd0" stroke-width="5"/>'); }
  return s;
});
// 6: Squeeze!
shot(6, function (u) { var k = Math.min(1, u / 0.14); return [225 + 6 * Math.sin(u * 60) * Math.exp(-u * 6), 545, lerp(1.45, 2.05, ease(k))]; }, function (u, d, t) {
  var k = Math.min(1, Math.max(0, (u - 0.06) / 0.2)), sq = k < 1 ? ease(k) : 0.94 + 0.06 * Math.cos(u * 26), s = bil({ conc: 0.9, sq: sq, open: k, hl: 0.8 }, t), X = 204, Y = 552;
  for (var i = 0; i < 16; i++) { var a = i / 16 * 6.283 + 0.2, r = 128 + 10 * Math.sin(t * 20 + i); if (a > 4.6 && a < 6.2) continue; s += op(k, line(X + Math.cos(a) * r, Y + Math.sin(a) * r * 1.12, X + Math.cos(a) * (r + 26 + (i % 2) * 16), Y + Math.sin(a) * (r + 26 + (i % 2) * 16) * 1.12, ORANGE, 6)); }
  var r0 = GBR * 3.1416 / 180; [70, 125].forEach(function (y) { [-1, 1].forEach(function (q) { var P = function (x) { return [NECK[0] + GBS * (x * Math.cos(r0) - y * Math.sin(r0)), NECK[1] + GBS * (x * Math.sin(r0) + y * Math.cos(r0))]; }, A = P(q * 104), B = P(q * (46 + 8 * Math.sin(t * 16))); s += arrow(A[0], A[1], B[0], B[1], ORANGE, 9, k); }); });
  s += bflow(CYS.concat(CBD.slice(1)), t, 10, 0.9, 5.5, kk(u, 0.1, 0.8));
  return s;
});
// 7: Your gallbladder contracts, and bile flows through a small tube into your intestine.
shot(7, function (u, d) { var a = kk(u, 0.9, 2.2), b = kk(u, 2.6, 3.8); return [lerp(lerp(235, 320, a), 318, b), lerp(lerp(530, 590, a), 660, b), lerp(lerp(1.7, 1.5, a), 1.28, b)]; }, function (u, d, t) {
  var P = CYS.concat(CBD.slice(1)), sq = 0.75 + 0.25 * Math.sin(u * 5 - 1), v = lerp(1, 0.35, kk(u, 1, 4)), m = kk(u, 1.0, 2.7), D2 = [[300, 756], [284, 800], [306, 852], [380, 884], [470, 872], [540, 846]], e = kk(u, 2.9, 4.0);
  var s = bil({ conc: 0.9, sq: sq, fill: v, open: kk(u, 2.3, 2.7), hl: 0.35 * (1 - m) }, t) + fatIn(t, 1);
  s += '<path d="' + smooth(P) + '" stroke="' + BILE + '" stroke-width="8" fill="none" stroke-dasharray="' + f(480 * m) + ' 900"/>' + bflow(P, t, 14, 0.55, 6.5, m);
  if (e > 0) s += op(0.75, '<path d="' + smooth(D2) + '" stroke="' + BILE + '" stroke-width="30" stroke-linecap="round" fill="none" stroke-dasharray="' + f(340 * e) + ' 900"/>') + fatIn(t, 1) + bflow(D2, t, 9, 0.4, 7, e);
  s += labL(356, 590, 392, 505, "bile duct", "#55752a", kk(u, 2.1, 2.7), 32, "start") + op(kk(u, 3.35, 3.7), halo("intestine", 190, 850, 38, "#a4523f"));
  return s;
});
// 8: But why do you need it? Because fat and water don't mix.
shot(8, camPush(320, 522, 1.0, 1.05), function (u, d, t) {
  var s = '<rect x="-600" y="-600" width="1840" height="2200" fill="#dfe6dc"/><rect x="-600" y="-600" width="1840" height="2200" fill="url(#grid)" opacity=".6"/>' + R(-600, 900, 1840, 700, "#c69a6b", 3.4) + '<rect x="-600" y="900" width="1840" height="700" fill="url(#hatch)"/>';
  var GL = "M140 380 L176 896 Q178 916 200 916 H440 Q462 916 464 896 L500 380 Z", pour = kk(u, 0.15, 1.35), st = kk(u, 1.6, 1.9) - kk(u, 2.5, 2.75), sep = kk(u, 2.5, 3.2), oil = 86 * pour, wl = 500, inn = '<rect x="100" y="' + wl + '" width="440" height="440" fill="' + WAT + '"/>';
  var ly = op(1 - st, '<path d="M100 ' + f(wl - oil) + ' q55 ' + f(7 * Math.sin(t * 4)) + ' 110 0 t110 0 t110 0 t110 0 V' + (wl + 4) + ' q-55 8 -110 0 t-110 0 t-110 0 t-110 0 Z" fill="' + FAT + '" stroke="' + INK + '" stroke-width="2.6"/>');
  var bl = ""; if (u > 1.55) for (var i = 0; i < 22; i++) { var a = t * 5 + i * 1.9, r = 30 + hash(i) * 104, tx = 320 + Math.cos(a) * r, ty = 640 + hash(i + 5) * 210 + Math.sin(a) * 26, q = kk(u, 2.45 + hash(i) * 0.25, 2.95 + hash(i + 1) * 0.3), hx = 190 + hash(i + 8) * 260; bl += op(kk(u, 1.55, 1.85) * (1 - kk(u, 2.8, 3.1)), fatB(lerp(tx, hx, q), lerp(ty, wl - 30, q), 11 + hash(i + 3) * 15)); }
  for (var b = 0; b < 8; b++) { var p = wrap(t * 0.4 + b / 8, 0, 1); inn += op(0.6 * Math.sin(p * 3.14), circle(190 + hash(b) * 260, 900 - p * 370, 5, "#d6ebf7", false, 1)); }
  s += '<path d="' + GL + '" fill="#f4f8f6" stroke="none"/>' + clipD(GL, inn + ly + bl);
  if (u > 1.4 && u < 2.9) { var an = Math.sin(t * 9) * 14, sp = kk(u, 1.4, 1.65) - kk(u, 2.55, 2.85); s += clipD("M-600 -600 H1240 V896 H-600 Z", '<g transform="translate(' + f(320 + Math.sin(t * 9) * 46) + ' ' + f(lerp(-200, 460, sp)) + ') rotate(' + f(an * 0.5 + 8) + ')">' + R(-7, -340, 14, 620, "#c7ccd2", 3, 7) + E(0, 300, 30, 46, "#c7ccd2", 3) + '</g>'); }
  s += '<path d="' + GL + '" fill="none" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/><path d="M172 420 L198 850" stroke="#fff" stroke-width="11" stroke-linecap="round" opacity=".75"/>';
  if (u < 1.6) { var by = lerp(0, -400, kk(u, 1.25, 1.55)); s += op(pour < 1 ? 1 : 0, '<path d="M342 ' + 250 + ' C326 262 320 280 320 ' + f(wl - oil) + '" stroke="' + INK + '" stroke-width="19" fill="none"/><path d="M342 250 C326 262 320 280 320 ' + f(wl - oil) + '" stroke="' + FAT + '" stroke-width="14" fill="none"/>') + '<g transform="translate(342 ' + (246 + by) + ') rotate(-118)">' + shape("M-13 0 V-44 C-14 -62 -48 -70 -48 -104 V-250 H48 V-104 C48 -70 14 -62 13 -44 V0 Z", "#f6dc8c", true, 3.4) + R(-34, -210, 68, 84, "#fbf4e4", 2.6, 4) + '<g transform="rotate(180 0 -168)">' + T("OIL", 0, -157, 30, INK, 900) + '</g></g>'; }
  s += op(1 - kk(u, 1.25, 1.5), qM(505, 230, u - 0.1, t, 1.1));
  s += op(kk(u, 2.75, 3.0), halo("fat", 320, 476, 46, "#a8760a") + halo("water", 320, 740, 58, "#2f6390")) + G(320, 604, 1, crossMark(0, 0, 0, 0)) + G(556, 560, 1.4, crossMark(0, 0, 1, u - 2.85));
  return s;
});
// 9: Bile works like dish soap, breaking big fat drops into tiny ones.
function coat(x, y, r, t, k, n) { var s = ""; for (var i = 0; i < n; i++) { var a = i / n * 6.283 + t * 0.4, z = Math.max(3, Math.min(9, r * 0.13)), q = r + lerp(150, z * 0.7, k); s += '<g transform="translate(' + f(x + Math.cos(a) * q) + ' ' + f(y + Math.sin(a) * q) + ')"><circle r="' + f(z) + '" fill="' + BILE + '" stroke="' + BILD + '" stroke-width="1.8"/></g>'; } return s; }
shot(9, camPush(320, 522, 1.0, 1.05), function (u, d, t) {
  var s = lumen(t, 110, 0), cx = 320, cy = 560, k1 = kk(u, 1.5, 2.1), k2 = kk(u, 2.35, 3.0), ap = kk(u, 0.05, 0.95), R0 = 175, w = 5 * Math.sin(t * 6) * ap;
  if (k1 < 1) s += op(1 - k1 * 1.3, '<g transform="translate(' + cx + ' ' + cy + ') scale(' + f((1 + w * 0.006) * 100) / 100 + ' ' + f((1 - w * 0.006) * 100) / 100 + ')">' + fatB(0, 0, R0) + '</g>' + op(clamp(ap * 3), coat(cx, cy, R0, t, ap, 26)));
  if (k1 > 0) for (var i = 0; i < 4; i++) {
    var a = i * 1.571 + 0.785, px = cx + Math.cos(a) * lerp(70, 172, k1), py = cy + Math.sin(a) * lerp(70, 168, k1) + 6 * Math.sin(t * 2 + i);
    if (k2 < 1) s += op(k1 * 2 * (1 - k2 * 1.3), fatB(px, py, 90) + coat(px, py, 90, t, 1, 15));
    if (k2 > 0) for (var j = 0; j < 5; j++) { var b = j * 1.257 + i, r = [38, 32, 42, 28, 35][j], qx = px + Math.cos(b) * lerp(35, 92, k2) + (px - cx) * 0.14 * k2, qy = py + Math.sin(b) * lerp(35, 92, k2) + (py - cy) * 0.3 * k2 + 7 * Math.sin(t * 2.4 + i * 3 + j); s += op(k2 * 2, fatB(qx, qy, r * 0.82) + coat(qx, qy, r * 0.82, t, 1, 9)); }
  }
  s += op(1 - kk(u, 0.6, 0.85), halo("bile", 320, 300, 60, "#55752a"));
  // صابون المواعين
  var ds = pop(u - 0.68) * (1 - kk(u, 1.95, 2.25)); if (ds > 0) {
    var bub = ""; for (var m = 0; m < 9; m++) { var p = wrap(t * 0.5 + m / 9, 0, 1); bub += op(1 - p, circle(-30 + m * 16 + 8 * Math.sin(t * 3 + m), 70 - p * 110, 8 + (m % 3) * 5, "#eaf5fb", false, 2)); }
    s += G(320, 206, ds * 0.93, '<circle r="172" fill="#dcebe6" stroke="' + INK + '" stroke-width="4"/>' + clipD("M-172 0 A172 172 0 0 1 172 0 A172 172 0 0 1 -172 0 Z", E(30, 92, 150, 50, "#fbf7ea", 4) + E(30, 88, 104, 30, "#efe6cf", 2.4) + E(10, 90, 60 * (1 - kk(u, 1.1, 1.9) * 0.6), 17, FAT, 2.4) + bub) + '<g transform="translate(-58 -20) rotate(24)">' + shape("M-34 -56 C-46 -20 -46 40 -36 62 H36 C46 40 46 -20 34 -56 Z", "#5fae7a", true, 3.4) + R(-14, -78, 28, 22, "#f4efe0", 3, 3) + shape("M-9 -78 L-5 -98 H5 L9 -78 Z", ORANGE, false, 3) + R(-32, -26, 64, 58, "#fbf4e4", 2.6, 6) + T("SOAP", 0, 11, 21, INK, 900) + '</g><circle r="172" fill="none" stroke="' + INK + '" stroke-width="4"/>');
  }
  s += op(kk(u, 3.0, 3.3), halo("tiny drops", 320, 190, 52, "#a8760a"));
  return s;
});
// 10: Now your enzymes can digest the fat, and your body can absorb it.
function enz(x, y, s, rot, m) { var a = 10 + 32 * m, r = a * Math.PI / 180; return G(x, y, s, shape("M" + f(Math.cos(r) * 46) + " " + f(-Math.sin(r) * 46) + " A46 46 0 1 0 " + f(Math.cos(r) * 46) + " " + f(Math.sin(r) * 46) + " L6 0 Z", "#5d86b0", true, 3.2) + '<path d="M-26 -24 A36 36 0 0 1 -4 -36" stroke="#b9d2e8" stroke-width="6" fill="none" stroke-linecap="round"/>', rot); }
shot(10, function (u) { var k = kk(u, 1.6, 2.4); return [320, lerp(490, 678, k), lerp(1.05, 1.24, k)]; }, function (u, d, t) {
  var ab = kk(u, 1.75, 2.5), s = lumen(t, 330, ab), VX = [32, 128, 224, 320, 416, 512, 608];
  var D = [[110, 420], [300, 275], [530, 420], [215, 570], [430, 570]], SD = [1, 1, -1, -1, 1];
  // دهون مهضومة نازلة للخمل
  for (var i = 0; i < 30; i++) { var o = D[i % 5], v = VX[1 + (i * 3) % 5], h = 1070 - 330 - ((((v - 32) / 96) % 2) ? 26 : 0), p = clamp((u - 0.95 - hash(i) * 0.9) / 1.5), P = [[o[0] + (hash(i + 2) - 0.5) * 90, o[1] + (hash(i + 7) - 0.5) * 70], [lerp(o[0], v, 0.6), 650], [v, h + 34], [v, 1090]], q = along(P, p * p * (3 - 2 * p)); s += op(clamp((u - 0.8 - hash(i) * 0.3) * 4), G(q[0] + 3 * Math.sin(t * 3 + i), q[1], 1, circle(0, 0, 8.5, FAT, false, 2))); }
  D.forEach(function (q, i) { var c = kk(u, 0.45 + i * 0.09, 1.5 + i * 0.07), m = Math.abs(Math.sin(t * 9 + i)), sd = SD[i], x = q[0] + 6 * Math.sin(t * 2 + i), y = q[1] + 6 * Math.cos(t * 1.7 + i), r = 44 * (1 - c); if (r > 5) s += fatB(x, y, r) + coat(x, y, r, t, 1, 10); var en = kk(u, 0.05 + i * 0.05, 0.5 + i * 0.05), dx = sd * lerp(300, 34 + r * 0.8, en); s += op(1 - kk(u, 1.95, 2.25), enz(x + dx, y, 1, sd > 0 ? 180 : 0, m)); });
  s += op(kk(u, 0.35, 0.65) * (1 - kk(u, 1.7, 1.95)), halo("enzymes", 320, 180, 54, "#2f6390"));
  s += op(ab, [128, 320, 512].map(function (x) { return arrow(x - 48, 640 + 12 * Math.sin(t * 5), x - 48, 720 + 12 * Math.sin(t * 5), ORANGE, 10, 1); }).join("") + halo("absorbed", 320, 420, 0.1, ORANGE)) + op(kk(u, 2.2, 2.45), halo("absorbed", 320, 630, 56, ORANGE));
  return s;
});
// 11: And if your gallbladder is removed?
shot(11, camMove([300, 520, 1.25], [290, 520, 1.12]), function (u, d, t) {
  var k = kk(u, 0.75, 1.35); return bil({ conc: 0.6, fill: 0.6, gbOp: 1 - kk(u, 0.95, 1.4), gx: -150 * k, gy: 60 * k, dash: kk(u, 0.75, 1.05), noGb: u > 0.85, dim: 0.3 }, t) + qM(196, 530, u - 1.05, t, 0.9);
});
// 12: You can still digest fat, because bile drips straight from your liver into your intestine.
shot(12, camMove([300, 700, 1.3], [320, 540, 1.0]), function (u, d, t) {
  var m = kk(u, 1.3, 3.2), s = bil({ noGb: 1, gbOp: 0, dash: 0.75, open: 0.5 + 0.5 * m, livGlow: kk(u, 2.7, 3.1) }, t), e = kk(u, 2.6, 3.8), D2 = [[300, 756], [284, 800], [306, 852], [380, 884], [470, 872]];
  if (e > 0) s += op(0.55, '<path d="' + smooth(D2) + '" stroke="' + BILE + '" stroke-width="26" stroke-linecap="round" fill="none" stroke-dasharray="' + f(280 * e) + ' 900"/>');
  s += fatIn(t, 1, lerp(1, 0.62, e));
  [HEPA, HEPB].forEach(function (H, j) { for (var i = 0; i < 6; i++) { var P = H.concat(CBD.slice(1)), p = wrap(t * 0.3 + i / 6 + j * 0.08, 0, 1); if (p < m) { var q = along(P, p); s += drop(q[0], q[1], 0.34, BILE); } } });
  s += op(kk(u, 2.9, 3.2), T("LIVER", 215, 306, 52, "#fff", 900)) + op(kk(u, 0.3, 0.6) * (1 - kk(u, 1.4, 1.7)), halo("fat", 190, 780, 56, "#a8760a"));
  s += arrow(420, 470, 420, 700, "#55752a", 13, kk(u, 1.9, 2.7)) + op(kk(u, 3.7, 4.0), halo("intestine", 450, 948, 42, "#a4523f"));
  s += pbub(140, 820, u - 3.2, '<circle r="112" fill="#dfe6dc"/>' + clipD("M-112 0 A112 112 0 0 1 112 0 A112 112 0 0 1 -112 0 Z", manF(0, 52, 0.98, { bust: 1, happy: 1 }, t)) + '<circle r="112" fill="none" stroke="' + INK + '" stroke-width="4"/>') + G(232, 902, 0.62, check(0, 0, u - 3.6));
  return s;
});
