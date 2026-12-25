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
// ══════════════ How to find your bra size (English) ══════════════ القياس كله على مانيكان خياطة واحد
function S(u, a, b) { return ease((u - a) / (b - a)); }
function W(i, n) { if (LN[i].w[n] == null && LN[i].w.length < 90 && LN[i].w.length) throw new Error("word " + i + "/" + n); return LN[i].w[n] - LN[i].start; }
var SKB = "#eebf9f", SKBD = "#d99b78", HAIRS = "#2b1d16", HAIRS2 = "#55392b", TOP = "#7f9a78", TROUS = "#cbb38c", LINEN = "#e9d9ba", LIND = "#c9b48c", ROSE = "#cf7f86", ROSED = "#ad6068", TEAL = "#5f9490", TEALD = "#457470", TAPE = "#f2c14e", TAPED = "#c98f1f", WOODT = "#b98654", WOODD = "#8f6238", CREAM = "#f8f2e4";
function P_(d, col, w, ex) { return '<path d="' + d + '" stroke="' + (col || INK) + '" stroke-width="' + (w || 2) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"' + (ex || "") + '/>'; }
function bg(col) { return '<rect x="-600" y="-600" width="1840" height="2400" fill="' + col + '"/>'; }
function papr() { return bg("#ece1c8") + '<rect x="-600" y="-600" width="1840" height="2400" fill="url(#grid)"/>'; }
function lbl(px, py, cx, cy, text, col, k, sz) { k = clamp(k); if (k <= 0) return ""; var a = clamp(k * 1.7); return P_("M" + f(px) + " " + f(py) + " L" + f(lerp(px, cx, a)) + " " + f(lerp(py, cy, a)), INK, 2.4) + circle(px, py, 6, col || INK, false, 1.8) + (k > 0.45 ? tag(text, cx, cy, (k - 0.45) * 0.7, col, sz || 28) : ""); }
function qm(x, y, k, t, s) { k = pop(k); return k <= 0 ? "" : G(x, y, k * (s || 1), circle(0, 0, 50, CREAM, false, 3) + T("?", 0, 30, 84, ORANGE, 900), Math.sin(t * 3) * 8); }
function okk(x, y, k, s) { k = pop(k); return k <= 0 ? "" : G(x, y, k * (s || 0.6), check(0, 0, 1)); }
function lens(x, y, r, k, inner, fill, col) { k = pop(k); return k <= 0 ? "" : G(x, y, k, circle(6, 8, r + 3, INK, false, 0) + circle(0, 0, r, fill || PAPER, false, 0) + clipD("M" + (-r) + " 0 A" + r + " " + r + " 0 0 1 " + r + " 0 A" + r + " " + r + " 0 0 1 " + (-r) + " 0 Z", inner) + '<circle r="' + r + '" fill="none" stroke="' + INK + '" stroke-width="8"/><circle r="' + (r - 4) + '" fill="none" stroke="' + (col || CREAM) + '" stroke-width="4"/>'); }
function both(s) { return s + '<g transform="scale(-1 1)">' + s + '</g>'; }
function step(n, text, u) { var k = pop(u); if (k <= 0) return ""; var w = text.length * 19 + 110; return G(320, 105, k, card(-w / 2, -36, w, 72, CREAM) + circle(-w / 2 + 42, 0, 26, ORANGE, false, 2.4) + T(n, -w / 2 + 42, 12, 34, "#fff", 900) + T(text, 32, 12, 34, INK, 900)); }

// ══ 1) المانيكان: الأصل (0,0) = خط تحت الصدر. الصدر عند -95، الوسط 95 ══
var FORM = "M-34 -292 C-60 -268 -104 -262 -126 -244 C-116 -214 -106 -190 -106 -166 C-112 -140 -124 -118 -122 -92 C-120 -52 -102 -30 -98 0 C-92 40 -80 66 -80 96 C-82 140 -122 180 -124 262 C-60 280 60 280 124 262 C122 180 82 140 80 96 C80 66 92 40 98 0 C102 -30 120 -52 122 -92 C124 -118 112 -140 106 -166 C106 -190 116 -214 126 -244 C104 -262 60 -268 34 -292 Z";
function form(x, y, s, o) {
  o = o || {}; var g = "";
  if (!o.noStand) g += R(-9, 262, 18, 190, WOODT, 2.6, 4) + shape("M-6 440 L-110 486 L-104 496 L0 462 L104 496 L110 486 L6 440 Z", WOODT, true, 2.6);
  g += (o.behind || "") + shape(FORM, o.col || LINEN, true, 3.4) + R(-34, -330, 68, 42, WOODT, 2.6, 8) + E(0, -330, 34, 9, WOODD, 2.6) + circle(0, -346, 13, WOODT, false, 2.6);
  if (o.back) g += P_("M0 -288 V268", LIND, 2.4, ' stroke-dasharray="9 7"') + both(P_("M-70 -150 C-60 -110 -58 -60 -70 -20", LIND, 2.2));
  else g += P_("M0 -288 V268", LIND, 2, ' stroke-dasharray="9 7"') + both(P_("M-86 -250 C-62 -190 -52 -130 -56 -90 C-58 -40 -44 40 -42 100 C-44 170 -60 220 -62 266", LIND, 2.4) + (o.plain ? "" : P_("M-14 -46 C-34 -18 -84 -18 -108 -52", "#b59d72", 3)));
  return G(x, y, s, g + (o.on || ""));
}
// شريط القياس: قوس قدام الجسم. hw نص العرض، y المكان، sag النزلة، k بيتلف من الشمال لليمين، num الرقم عند التقابل
function bez(hw, y, sag, p) { return [lerp(-hw, hw, p), y + 4 * sag * p * (1 - p)]; }
function tapeArc(hw, y, sag, k, w, col) {
  if (k <= 0) return ""; w = w || 25; var P = [], tk = "", i; for (i = 0; i <= 40; i++) if (i / 40 <= k + 0.001) P.push(bez(hw, y, sag, i / 40)); if (P.length < 2) return "";
  for (i = 1; i < 28 * k; i++) { var q = bez(hw, y, sag, i / 28); tk += line(q[0], q[1] - w / 2 + 2, q[0], q[1] - w / 2 + (i % 4 ? w * 0.36 : w * 0.66), INK, i % 4 ? 1.5 : 2.4); }
  return P_(poly(P), INK, w + 5, ' style="stroke-linecap:butt"') + P_(poly(P), col || TAPE, w, ' style="stroke-linecap:butt"') + tk;
}
function tapeBack(hw, y, k) { return k <= 0 ? "" : op(k, P_("M" + (-hw) + " " + y + " Q0 " + (y - 44) + " " + hw + " " + y, TAPED, 20, ' opacity=".6"')); }
// الطرف النازل بعد التقابل
function tapeTail(x, y, t, k) { if (k <= 0) return ""; var w = Math.sin(t * 2) * 6, L = 110 * k, d = "M" + x + " " + y + " C" + (x + 6) + " " + (y + L * 0.4) + " " + f(x - 10 + w) + " " + (y + L * 0.7) + " " + f(x + w) + " " + (y + L); return P_(d, INK, 28, ' style="stroke-linecap:butt"') + P_(d, TAPE, 23, ' style="stroke-linecap:butt"') + (k > 0.9 ? R(x + w - 14, y + L - 4, 28, 13, "#b9bcc0", 2.2, 2) : ""); }

// ══ 2) الحمالة (رسمة منتج): نفس إحداثيات المانيكان ══
var CUP = "M7 -44 C6 -16 34 0 64 -3 C104 -8 124 -46 120 -96 C96 -100 74 -126 62 -158 C48 -118 12 -82 7 -44 Z";
function cupG(col, colD, dx) { return shape(CUP, col, true, 3) + P_("M18 -60 C44 -52 84 -58 119 -88", colD, 2.4) + P_("M13 -30 C36 0 96 2 116 -56", colD, 3, ' stroke-dasharray="6 5"') + P_("M62 -158 C74 -126 96 -100 120 -96", CREAM, 4); }
function bra(x, y, s, col, colD, o) {
  o = o || {}; var c = o.cup || 1, g = "";
  g += both(P_("M62 -156 C64 -200 " + (o.worn ? "72 -240 80 -262" : "90 -250 112 -262 C150 -270 168 -190 172 -26"), INK, 15) + P_("M62 -156 C64 -200 " + (o.worn ? "72 -240 80 -262" : "90 -250 112 -262 C150 -270 168 -190 172 -26"), col, 10));
  if (o.worn) g += shape("M-101 -34 L-98 14 C-50 34 50 34 98 14 L101 -34 C60 -2 -60 -2 -101 -34 Z", col, true, 3) + P_("M-98 5 C-50 24 50 24 98 5", colD, 2.2);
  else g += both(shape("M0 -30 C40 0 90 -10 118 -50 L196 -30 V8 L100 14 C60 22 20 20 0 16 Z", col, true, 3) + R(192, -28, 16, 34, "#b9bcc0", 2.2, 2) + P_("M4 8 C50 14 100 6 190 1", colD, 2.2));
  g += '<g transform="translate(0 -10) scale(' + f(c * 100) / 100 + ') translate(0 10)">' + both(cupG(col, colD)) + '</g>' + shape("M-9 -46 H9 L12 6 H-12 Z", col, false, 2.4) + shape("M0 -44 C-16 -58 -16 -40 0 -40 C16 -40 16 -58 0 -44 Z", colD, false, 1.8);
  return G(x, y, s, g, o.rot);
}
function sizeTag(x, y, s, a, b, o) { o = o || {}; return G(x, y, s, P_("M0 -78 C-6 -110 14 -120 10 -150", INK, 3) + G(6, 8, 1, shape("M-60 -64 H60 L86 -36 V74 Q86 86 74 86 H-74 Q-86 86 -86 74 V-36 Z", INK, false, 3.4)) + shape("M-60 -64 H60 L86 -36 V74 Q86 86 74 86 H-74 Q-86 86 -86 74 V-36 Z", o.fill || CREAM, false, 3.4) + circle(0, -44, 9, "#c9b48c", false, 2.4) + '<text x="0" y="52" text-anchor="middle" style="font:900 74px Noto Sans Arabic"><tspan fill="' + (o.ca || BLUE) + '">' + a + '</tspan><tspan fill="' + (o.cb || ORANGE) + '">' + b + '</tspan></text>', o.rot || 0); }
function eq(x, y, k, v, unit, name, col) { return pbub(x, y, k, k <= 0 ? "" : G(0, 0, 0.88, card(-118, -70, 236, 140, CREAM) + T(name, 0, -28, 25, GREY, 800) + T(v, unit ? -26 : 0, 44, 70, col, 900) + (unit ? T(unit, 56, 44, 32, INK, 800) : ""))); }

// ══ 3) الست رقم ٢ من قدام بتوب رياضي ══
function womanT(x, y, s, t, o) {
  o = o || {}; var b = Math.sin(t * 2.2) * 1.5, tilt = Math.sin(t * 1.1) * 3, sw = Math.sin(t * 1.6) * 3, lx = Math.sin(t * 1.3) * 3.5, bl = (t % 3.1) < 0.12 ? 0.12 : 1, g = "", h = "", u = "";
  var limb = function (P) { var d = smooth(P); return P_(d, INK, 28) + P_(d, SKB, 22); };
  g += E(-30, -7, 21, 10, SKB, 2.2) + E(30, -7, 21, 10, SKB, 2.2) + shape("M-46 -312 L46 -312 C54 -220 58 -110 60 -12 L6 -12 L0 -232 L-6 -12 L-60 -12 C-58 -110 -54 -220 -46 -312 Z", TROUS, true, 2.6);
  u += '<path d="M-46 -556 C-62 -500 ' + f(-66 + sw) + ' -420 ' + f(-58 + sw) + ' -352 L' + f(58 + sw) + ' -352 C' + f(66 + sw) + ' -420 62 -500 46 -556 Z" fill="' + HAIRS + '" stroke="' + INK + '" stroke-width="2.2"/>';
  u += shape("M-14 -505 V-474 C-30 -462 -58 -460 -64 -438 L-48 -400 H48 L64 -438 C58 -460 30 -462 14 -474 V-505 Z", SKB, false, 2.4);
  u += shape("M-42 -466 L-28 -468 C-24 -440 24 -440 28 -468 L42 -466 C42 -440 48 -424 53 -414 C52 -384 46 -360 48 -300 Q0 -288 -48 -300 C-46 -360 -52 -384 -53 -414 C-48 -424 -42 -440 -42 -466 Z", TOP, true, 2.6) + P_("M-48 -312 Q0 -300 48 -312", INK, 1.6);
  h += circle(-41, 2, 8, SKB, false, 2) + circle(41, 2, 8, SKB, false, 2) + circle(-42, 13, 3.6, "#f4efe0", false, 1.2) + circle(42, 13, 3.6, "#f4efe0", false, 1.2) + shape("M-41 -14 C-42 28 -22 54 0 55 C22 54 42 28 41 -14 C38 -52 -38 -52 -41 -14 Z", SKB, false, 2.6);
  h += '<ellipse cx="-25" cy="20" rx="8" ry="5" fill="#f0a58e" opacity=".7"/><ellipse cx="25" cy="20" rx="8" ry="5" fill="#f0a58e" opacity=".7"/>';
  [-17, 17].forEach(function (e) { h += E(e, 2, 9, 7.5 * bl, "#fff", 1.8); if (bl === 1) h += circle(e + lx, 1, 4.4, "#3a2418", false, 0) + circle(e + lx + 1.4, -0.6, 1.4, "#fff", false, 0); h += line(e - 9, -2, e + 9, -2, INK, 2.4); });
  h += o.smile ? P_("M-27 -15 q9 -8 18 -2 M27 -15 q-9 -8 -18 -2", HAIRS, 3.2) : line(-27, -14, -10, -20, HAIRS, 3.4) + line(27, -14, 10, -20, HAIRS, 3.4);
  h += P_("M-1 6 q-5 12 3 13", SKBD, 2.4) + P_(o.smile ? "M-13 31 q13 13 26 0" : "M-9 35 q9 -6 18 0", "#b8434f", 3.6);
  h += '<path d="M0 -62 C-46 -66 -54 -18 -48 40 C-47 62 -50 84 -52 100 L-36 100 C-34 60 -40 20 -34 -8 C-28 -26 -16 -34 -8 -46 C8 -28 30 -26 35 -6 C40 20 34 60 36 100 L52 100 C50 84 47 62 48 40 C54 -18 46 -66 0 -62 Z" fill="' + HAIRS + '" stroke="' + INK + '" stroke-width="2"/>' + P_("M-8 -46 C10 -40 34 -34 41 -4 M-44 -10 C-46 20 -42 60 -44 94 M44 -4 C46 20 42 60 44 94", HAIRS2, 1.8);
  var LA = o.l || [[-84, -372], [-70, -300]], RA = o.r || [[84, -372], [70, -300]];
  u += G(0, -548, 1, h, tilt) + limb([[-57, -434], LA[0], LA[1]]) + circle(LA[1][0], LA[1][1], 13, SKB, false, 2.2) + limb([[57, -434], RA[0], RA[1]]) + circle(RA[1][0], RA[1][1], 13, SKB, false, 2.2);
  return G(x, y, s, g + '<g transform="translate(0 ' + f(b) + ')">' + u + '</g>');
}
function room(t) {
  var g = bg("#ead9c4"); for (var i = -6; i < 14; i++) g += line(i * 74, -200, i * 74, 860, "#dfcab0", 9);
  g += '<rect x="-600" y="860" width="1840" height="700" fill="#c9a77c"/>' + line(-600, 860, 1240, 860, INK, 4) + line(-600, 838, 1240, 838, "#b99a70", 4) + E(320, 965, 280, 46, "#b9727a", 3) + E(320, 965, 236, 34, "#d9a3a6", 2);
  return g;
}

// 0: قدام المراية ومتضايقة
shot(0, camMove([320, 520, 1.0], [320, 505, 1.05]), function (u, d, t) {
  var tug = Math.sin(t * 5) * 4, g = room(t);
  g += E(328, 508, 218, 400, INK, 0) + E(320, 500, 216, 398, WOODT, 4) + E(320, 500, 192, 372, "#dbe6e6", 3) + P_("M190 330 L260 220 M196 400 L300 236", "#fff", 9, ' opacity=".7"');
  g += womanT(320, 965, 1.28, t, { l: [[-96, -392], [-46, -452 + tug]], r: [[96, -372], [58, -318]] });
  [["34B", 92, 330, 0.7, -8], ["36C", 548, 300, 1.15, 8], ["32D", 100, 640, 1.5, 7], ["38A", 548, 620, 1.8, -7]].forEach(function (q, i) { g += pbub(q[1], q[2] + Math.sin(t * 2 + i) * 7, u - q[3], sizeTag(0, 0, 0.64, q[0].slice(0, 2), q[0].slice(2), { rot: q[4] + Math.sin(t * 1.7 + i) * 4 })); });
  return g + crossMark(92, 342, 1, u - W(0, 4) - 0.2) + crossMark(548, 312, 1, u - W(0, 4) - 0.45) + qm(320, 108, u - W(0, 8), t, 1.05);
});
// 1: 8 من 10
function lady(x, y, s, hair, top, on) { return G(x, y, s, shape("M-34 -60 C-46 -20 -44 20 -36 44 H36 C44 20 46 -20 34 -60 Z", hair, false, 2.6) + shape("M-62 92 C-62 44 -34 34 -12 28 V8 H12 V28 C34 34 62 44 62 92 Z", top, true, 3) + shape("M-28 -44 C-30 -8 -14 14 0 14 C14 14 30 -8 28 -44 C20 -64 -20 -64 -28 -44 Z", SKB, false, 2.6) + shape("M0 -82 C-34 -84 -42 -48 -34 -20 C-28 -40 -14 -46 -4 -56 C10 -44 28 -42 34 -20 C42 -48 34 -84 0 -82 Z", hair, false, 2.6) + circle(-10, -20, 3, INK, false, 0) + circle(10, -20, 3, INK, false, 0) + P_(on ? "M-7 0 q7 -6 14 0" : "M-7 -3 q7 7 14 0", "#b8434f", 3)); }
shot(1, camPush(320, 520, 1.0, 1.06), function (u, d, t) {
  var g = papr(), HC = ["#2b1d16", "#9a4f2c", "#c89a4a", "#3a2a22", "#6b3d22"], n = 0;
  for (var i = 0; i < 10; i++) { var a = W(1, 4) + i * 0.13, bad = i < 8, on = bad && u > a, x = 92 + (i % 5) * 114, y = 400 + Math.floor(i / 5) * 230 + Math.sin(t * 2 + i) * 4; if (on) n++; g += pbub(x, y, u - i * 0.04, (on ? '<circle r="60" cy="8" fill="' + ORANGE + '" opacity=".28"/>' : "") + lady(0, 0, 0.84, HC[i % 5], on ? ORANGE : "#a9b89a", on)) + (on ? crossMark(x + 34, y - 62, 0.42, u - a) : "") + (bad ? "" : okk(x + 34, y - 62, u - W(1, 7), 0.42)); }
  g += pbub(320, 200, u - W(1, 4) + 0.1, card(-150, -72, 300, 144, CREAM) + '<text y="36" text-anchor="middle" style="font:900 98px Noto Sans Arabic"><tspan fill="' + ORANGE + '">' + n + '</tspan><tspan fill="' + INK + '"> / 10</tspan></text>');
  return g + tag("wore the wrong size", 320, 800, u - W(1, 8), ORANGE, 34) + pbub(320, 900, u - 0.5, T("One study of 30 young women (Wood et al., 2008)", 0, 0, 23, GREY, 700));
});
// 2: شماعة حمالات
shot(2, camPush(320, 500, 1.0, 1.08), function (u, d, t) {
  var g = room(t), C = [[ROSE, ROSED], [TEAL, TEALD], ["#e3cfa9", "#b89d6c"], ["#8f86ab", "#6d648a"]], k = S(u, W(2, 8), W(2, 9) + 0.2);
  g += R(-300, 262, 1240, 16, "#8f8a80", 3, 8);
  var sh = u * 62 * (1 - 0.6 * k);
  for (var i = -2; i < 7; i++) { var x = 60 + i * 200 - sh, c = C[(i + 8) % 4], r = Math.sin(t * 2.2 + i) * 2.5; g += op(1 - 0.72 * k, G(x, 268, 1, P_("M0 0 C22 -22 -2 -40 -14 -22 M0 0 V44", INK, 5) + shape("M0 40 L-72 76 H72 Z", "none", false, 5) + bra(0, 268, 0.62, c[0], c[1], {}), r)); }
  if (k > 0) g += G(320, lerp(700, 640, k), pop((u - W(2, 8)) * 0.9), circle(0, 0, 236, "#fff3c8", false, 0) + circle(0, 0, 236, "none", false, 4) + bra(0, 70, 1.0, ROSE, ROSED) + sizeTag(0, 190, 0.6, "??", "", { ca: ORANGE }));
  return g + qm(320, 720, k > 0.3 ? 0 : u - 0.35, t, 1.9) + (k > 0 ? sparkle(320, 600, t, k, 7, 260) : "");
});
// 3: شريط قياس ودقيقة
shot(3, camPush(320, 510, 1.0, 1.06), function (u, d, t) {
  var g = papr(), k = S(u, W(3, 4) - 0.2, W(3, 7) + 0.4), xe = lerp(210, 700, k), tk = "";
  g += E(230, 520, 190, 24, INK, 0, ' opacity=".15"');
  g += R(200, 432, xe - 200, 62, TAPE, 3.4);
  for (var i = 0; 226 + i * 17 < xe - 6; i++) tk += line(226 + i * 17, 434, 226 + i * 17, i % 4 ? 448 : 462, INK, i % 4 ? 2 : 3.2) + (i % 4 === 0 && i ? T(String(i / 4), 226 + i * 17, 486, 21, INK, 800) : "");
  g += tk + G(200, 392, 1, circle(6, 8, 106, INK, false, 0) + circle(0, 0, 104, TAPE, true, 4) + circle(0, 0, 82, "none", false, 2.4) + circle(0, 0, 60, "none", false, 2.4) + circle(0, 0, 36, CREAM, false, 3) + line(0, -36, 0, -104, INK, 2.4) + line(36, 0, 104, 0, INK, 2.4), k * 420);
  g += tag("Soft measuring tape", 320, 210, u - W(3, 5), OLIVE, 36);
  var c = u - W(3, 7), a = clamp(c / 0.75) * 360, rd = a * Math.PI / 180;
  g += pbub(320, 745, c + 0.15, R(-14, -158, 28, 30, "#b9bcc0", 3, 4) + circle(6, 8, 134, INK, false, 0) + circle(0, 0, 132, CREAM, false, 5) + (a >= 359 ? circle(0, 0, 104, ORANGE, false, 0) : '<path d="M0 0 V-104 A104 104 0 ' + (a > 180 ? 1 : 0) + ' 1 ' + f(Math.sin(rd) * 104) + ' ' + f(-Math.cos(rd) * 104) + ' Z" fill="' + ORANGE + '"/>') + (function () { var q = ""; for (var j = 0; j < 12; j++) q += G(0, 0, 1, line(0, -122, 0, -108, INK, 4), j * 30); return q; })() + G(0, 0, 1, line(0, 8, 0, -96, INK, 7), a) + circle(0, 0, 11, INK, false, 0));
  return g + tag("1 minute", 320, 935, u - W(3, 9), ORANGE, 40);
});
// 4–6: مقاس الحزام على المانيكان
function wall() { return bg("#e6dcc4") + '<rect x="-600" y="-600" width="1840" height="2400" fill="url(#grid)"/><rect x="-600" y="905" width="1840" height="700" fill="#cdb48c"/>' + line(-600, 905, 1240, 905, INK, 4); }
var FX = 320, FY = 500, FS = 1.02;
function onForm(o) { return form(FX, FY, FS, o); }
shot(4, camMove([320, 520, 1.0], [320, 500, 1.2]), function (u, d, t) {
  var k = S(u, W(4, 2), W(4, 7)), g = wall();
  g += onForm({ behind: tapeBack(98, 0, k), on: tapeArc(98, 0, 13, k) + tapeTail(66, 8, t, S(u, W(4, 7), W(4, 8))) + (u > W(4, 7) ? op(S(u, W(4, 7), W(4, 7) + 0.3) * (0.5 + 0.3 * Math.sin(t * 5)), both(P_("M-10 34 C-34 40 -62 44 -86 40 M-10 62 C-30 68 -56 72 -80 66", ORANGE, 5))) : "") });
  g += u < W(4, 8) ? lbl(382, 556, 512, 660, "Ribs", ORANGE, (u - W(4, 7)) / 0.5, 34) : "";
  return g + step("1", "Band", u + 0.05) + lbl(262, 512, 206, 690, "Under the bust", BLUE, (u - W(4, 8)) / 0.5, 25);
});
shot(5, camPush(320, 510, 1.16, 1.24), function (u, d, t) {
  var lv = S(u, 0, W(5, 2) + 0.2), til = (1 - lv) * 9, sn = S(u, W(5, 4) - 0.1, W(5, 4) + 0.4), ex = S(u, W(5, 6), W(5, 7) + 0.4), g = wall();
  g += onForm({ behind: tapeBack(98, 0, 1), on: G(0, 0, 1, tapeArc(98, 0, 13, 1), til) + tapeTail(66, 8, t, 1) });
  g += op(lv, line(100, 506, 540, 506, BLUE, 4, ' stroke-dasharray="14 10"')) + pbub(320, 312, u - 0.05, R(-105, -30, 210, 60, OLIVE, 3.4, 10) + R(-52, -18, 104, 36, "#dfeab5", 2.6, 18) + E(lerp(-34, Math.sin(t * 2) * 2, lv), 0, 15, 12, "#fff", 2.4) + line(-19, -18, -19, 18, INK, 2.4) + line(19, -18, 19, 18, INK, 2.4));
  if (sn > 0 && ex < 0.5) { var j = Math.sin(t * 6) * 5; g += arrow(118 + j, 560, 198 + j, 530, ORANGE, 10, sn) + arrow(522 - j, 560, 442 - j, 530, ORANGE, 10, sn); }
  if (ex > 0) for (var i = 0; i < 4; i++) { var p = (t * 0.8 + i / 4) % 1; g += op(ex * (1 - p), P_("M" + f(420 + p * 110) + " " + (178 + i * 22) + " q18 -14 36 0 t36 0", BLUE, 6)); }
  return g + tag("Level", 150, 420, u - W(5, 2), BLUE, 30) + tag("Snug", 492, 640, u - W(5, 4), ORANGE, 32) + tag("Breathe out", 320, 780, u - W(5, 6), OLIVE, 34);
});
shot(6, camPush(320, 510, 1.0, 1.06), function (u, d, t) {
  var g = wall() + form(200, 500, 0.92, { behind: tapeBack(98, 0, 1), on: tapeArc(98, 0, 13, 1) + tapeTail(66, 8, t, 1) });
  g += pbub(468, 380, u - W(6, 4) + 0.05, P_("M-190 108 L-110 60", INK, 3) + card(-128, -92, 256, 170, CREAM) + T(String(counter(u, W(6, 4) - 0.1, W(6, 4) + 0.6, 26, 34)), 0, 32, 116, BLUE, 900) + T("inches", 0, 66, 28, INK, 800));
  return g + pbub(468, 740, u - W(6, 8), sizeTag(0, 0, 1.25, "34", "_", { cb: "#b8ab92", rot: Math.sin(t * 2) * 3 })) + tag("Band size", 468, 895, u - W(6, 8) - 0.15, BLUE, 34);
});
// 7: رقم فردي → الزوجي اللي بعده
shot(7, camPush(320, 520, 1.0, 1.05), function (u, d, t) {
  var g = papr(), h = S(u, W(7, 6), W(7, 11)), X = function (n) { return 320 + (n - 33.5) * 176; }, i;
  g += R(-60 + 6, 548, 760, 160, INK, 0) + R(-60, 540, 760, 160, TAPE, 4);
  for (i = 31; i < 37; i++) { var ev = i % 2 === 0; g += line(X(i), 542, X(i), 588, INK, 5); for (var j = 1; j < 4; j++) g += line(X(i) + j * 44, 542, X(i) + j * 44, 564, INK, 3); g += T(String(i), X(i), 658, 62, ev ? INK : "#9b7420", 900); }
  g += ring(X(33), 636, 58, t, S(u, W(7, 4) - 0.1, W(7, 4) + 0.4) * (1 - h));
  if (h > 0) g += P_("M" + X(33) + " 520 Q" + 320 + " 330 " + f(lerp(X(33), X(34), h)) + " " + f(520 - Math.sin(h * Math.PI) * 95), OLIVE, 11, ' stroke-dasharray="4 20"');
  var bx = lerp(X(33), X(34), h), by = 505 - Math.sin(h * Math.PI) * 130 + Math.sin(t * 3) * 4;
  g += G(bx, by, 1, shape("M0 34 L-22 0 A34 34 0 1 1 22 0 Z", h > 0.9 ? OLIVE : ORANGE, false, 3.4) + circle(0, -28, 13, CREAM, false, 2.6));
  g += tag("Odd number?", 232, 290, h > 0 ? 0 : u - W(7, 4), ORANGE, 38) + tag("Round up", 320, 290, u - W(7, 6), OLIVE, 42) + okk(X(34), 790, u - W(7, 11), 0.95);
  return g + pbub(320, 900, u - W(7, 11), T("33 → 34", 0, 0, 54, INK, 900));
});
// 8: أعرض مكان
shot(8, camMove([320, 520, 1.0], [320, 470, 1.18]), function (u, d, t) {
  var k = S(u, W(8, 2), W(8, 6)), g = wall();
  g += onForm({ behind: tapeBack(122, -94, k), on: tapeArc(122, -94, 15, k, 25, "#e79a6d") + (k > 0.98 ? "" : "") + op(0.5, tapeArc(98, 0, 13, 1)) });
  if (k > 0.95) { var j = Math.sin(t * 5) * 5; g += arrow(330, 404, 186 - j, 404, ORANGE, 0.1, 0) + arrow(112 + j, 404, 180 + j, 404, ORANGE, 9, 1) + arrow(528 - j, 404, 460 - j, 404, ORANGE, 9, 1); }
  return g + step("2", "Bust", u + 0.05) + lbl(270, 414, 320, 650, "Fullest part", ORANGE, (u - W(8, 5)) / 0.5, 36);
});
// 9: مقطع من فوق: مرخي ✓ / غارز ✗
function topRing(x, y, k, tight, t) {
  var b = tight ? "M-150 0 C-156 -62 -80 -92 0 -92 C80 -92 156 -62 150 0 C156 40 128 60 112 84 C92 112 30 112 0 84 C-30 112 -92 112 -112 84 C-128 60 -156 40 -150 0 Z" : "M-150 0 C-150 -62 -80 -92 0 -92 C80 -92 150 -62 150 0 C150 60 128 100 78 106 C44 108 18 98 0 90 C-18 98 -44 108 -78 106 C-128 100 -150 60 -150 0 Z", a = Math.sin(t * 2.4) * 3;
  var r = tight ? "M-140 0 C-140 -54 -78 -84 0 -84 C78 -84 140 -54 140 0 C140 56 104 88 0 88 C-104 88 -140 56 -140 0 Z" : "M" + f(-166 - a) + " 0 C-164 -74 -84 -104 0 -104 C84 -104 164 -74 " + f(166 + a) + " 0 C162 74 104 122 0 122 C-104 122 -162 74 " + f(-166 - a) + " 0 Z";
  return pbub(x, y, k, card(-260, -150, 520, 300, CREAM) + shape(b, LINEN, true, 3.4) + E(0, -8, 26, 18, WOODT, 2.6) + P_(r, INK, 17) + P_(r, tight ? "#d9694a" : TAPE, 11) + P_(r, INK, 9, ' stroke-dasharray="2 14" style="stroke-linecap:butt" opacity=".6"') + (tight ? both(arrow(-226, 40 + a, -160, 40, ORANGE, 8, 1)) : ""));
}
shot(9, camPush(320, 520, 1.0, 1.04), function (u, d, t) {
  var g = papr() + topRing(320, 335, u + 0.05, false, t) + topRing(320, 745, u - W(9, 6), true, t);
  return g + pbub(320, 140, u - 0.15, T("View from above", 0, 0, 30, GREY, 800)) + tag("Loose", 160, 515, u - W(9, 5), OLIVE, 38) + okk(548, 215, u - W(9, 5), 0.85) + tag("Digging in", 190, 925, u - W(9, 9) + 0.1, ORANGE, 36) + crossMark(548, 625, 1, u - W(9, 7));
});
// 10: الرقمين
shot(10, camPush(320, 510, 1.0, 1.06), function (u, d, t) {
  var g = wall() + form(200, 500, 0.92, { behind: tapeBack(122, -94, 1) + tapeBack(98, 0, 1), on: tapeArc(98, 0, 13, 1) + tapeArc(122, -94, 15, 1, 25, "#e79a6d") });
  g += P_("M312 414 L372 360", INK, 3) + P_("M290 504 L372 640", INK, 3);
  return g + pbub(480, 340, u - W(10, 4) + 0.05, card(-122, -92, 244, 180, CREAM) + T("Bust", 0, -52, 30, GREY, 800) + T(String(counter(u, W(10, 4) - 0.1, W(10, 4) + 0.7, 28, 37)), 0, 42, 100, ORANGE, 900) + T("inches", 0, 74, 25, INK, 800)) + G(480, 660, 1, card(-122, -92, 244, 180, CREAM) + T("Band", 0, -52, 30, GREY, 800) + T("34", 0, 42, 100, BLUE, 900) + T("inches", 0, 74, 25, INK, 800));
});
// 11: الطرح بشريطين
function strip(x, y, w, col, n) { var s = R(x + 5, y + 7, w, 76, INK, 0) + R(x, y, w, 76, col, 3.4); for (var i = 0; i * 14 < w - 4; i++) s += line(x + i * 14, y + 2, x + i * 14, y + (i % 4 ? 14 : 24), INK, i % 4 ? 1.6 : 2.6); return s + T(n, x + 78, y + 62, 46, INK, 900); }
shot(11, camPush(320, 520, 1.0, 1.05), function (u, d, t) {
  var g = papr(), a = S(u, W(11, 1), W(11, 2) + 0.2), k = S(u, W(11, 6), W(11, 8) + 0.1);
  g += step("3", "Subtract", u + 0.05) + strip(60, 270, 520 * a, "#e79a6d", "37 in") + strip(60, 400, 412 * a, TAPE, "34 in");
  g += T("Bust", 545, 252, 28, ORANGE, 900) + T("Band", 436, 516, 28, BLUE, 900);
  g += op(k, '<rect x="472" y="270" width="108" height="76" fill="' + ORANGE + '" opacity="' + f(0.45 + 0.25 * Math.sin(t * 5)) + '"/>' + line(472, 250, 472, 560, INK, 3, ' stroke-dasharray="9 8"') + line(580, 350, 580, 560, INK, 3, ' stroke-dasharray="9 8"') + P_("M476 548 H576", INK, 4));
  g += eq(142, 720, u - W(11, 7) + 0.1, "37", "in", "Bust", ORANGE) + pbub(320, 725, u - W(11, 2), line(-28, 0, 28, 0, INK, 14)) + eq(498, 720, u - W(11, 4), "34", "in", "Band", BLUE);
  return g + pbub(320, 890, u - W(11, 8), T("= ?", 0, 24, 82, ORANGE, 900));
});
// 12: كل بوصة = حرف
function bowl(x, y, s, col, fillK) { return G(x, y, s, shape("M-70 -20 C-66 46 -34 66 0 66 C34 66 66 46 70 -20 Z", col, true, 3.4) + E(0, -20, 70, 15, fillK ? "#9fc4d6" : CREAM, 3)); }
shot(12, camPush(320, 520, 1.0, 1.06), function (u, d, t) {
  var g = papr(), i, q = "";
  for (i = 0; i < 5; i++) q += line(-110 + i * 55, -60, -110 + i * 55, i % 4 ? -30 : -6, INK, i % 4 ? 3 : 5);
  g += pbub(320, 300, u - 0.05, R(-124, -54, 260, 130, INK, 0) + R(-130, -62, 260, 130, TAPE, 4) + q + T("1 inch", 0, 48, 52, INK, 900));
  g += arrow(320, 400, 320, 520, ORANGE, 14, S(u, W(12, 4), W(12, 5) + 0.2));
  ["A", "B", "C", "D"].forEach(function (c, j) { var k = u - W(12, 5) - j * 0.12; g += pbub(98 + j * 148, 690 + Math.sin(t * 2.4 + j) * 7, k, card(-62, -92, 124, 184, CREAM) + T(c, 0, 34, 104, [OLIVE, BLUE, ORANGE, ROSED][j], 900)); });
  return g + tag("1 cup letter", 320, 875, u - W(12, 6), ORANGE, 42);
});
// 13: سلم الحروف
shot(13, camPush(320, 520, 1.0, 1.04), function (u, d, t) {
  var g = papr(), N = [0, 5, 9, 13], N2 = [4, 8, 12, 16], C = [OLIVE, BLUE, ORANGE, ROSED];
  g += line(30, 880, 610, 880, INK, 5);
  for (var i = 0; i < 4; i++) {
    var x = 100 + i * 147, k = S(u, W(13, N[i]), W(13, N[i]) + 0.4), now = u >= W(13, N[i]) && (i === 3 || u < W(13, N[i + 1]));
    for (var j = 0; j <= i; j++) g += op(k, R(x - 54, 880 - (j + 1) * 98 * k, 108, 98 * k, TAPE, 3.4) + line(x - 54, 880 - (j + 0.5) * 98 * k, x - 22, 880 - (j + 0.5) * 98 * k, INK, 3) + T('1″', x + 14, 880 - (j + 0.5) * 98 * k + 14, 36, INK, 800));
    g += pbub(x, 880 - (i + 1) * 98 - 88 + (now ? Math.sin(t * 6) * 6 : 0), u - W(13, N2[i]) + 0.05, circle(5, 7, 64, INK, false, 0) + circle(0, 0, 62, C[i], false, 4) + T("ABCD"[i], 0, 32, 86, "#fff", 900));
  }
  return g + pbub(230, 190, u, T("Difference", 0, 0, 40, INK, 900) + T("→ cup letter", 0, 46, 36, ORANGE, 900));
});
// 14: النتيجة
shot(14, camPush(320, 510, 1.0, 1.07), function (u, d, t) {
  var g = papr(), k = u - W(14, 8);
  g += eq(142, 250, u + 0.05, "37", "in", "Bust", ORANGE) + pbub(320, 255, u - W(14, 1), line(-28, 0, 28, 0, INK, 14)) + eq(498, 250, u - W(14, 2), "34", "in", "Band", BLUE);
  g += pbub(320, 440, u - W(14, 4), T("= 3 inches → C", 0, -8, 58, ORANGE, 900));
  if (k > 0) g += '<circle cx="320" cy="720" r="' + f(250 + Math.sin(t * 4) * 8) + '" fill="url(#glowO)" opacity=".6"/>' + G(320, 755, lerp(2.7, 1.75, ease(k / 0.28)), sizeTag(0, 0, 1, "34", "C"), Math.sin(t * 2) * 3) + sparkle(320, 710, t, clamp(k * 3), 8, 250);
  return g;
});
// 15: D مش دايمًا كبير
shot(15, camPush(320, 520, 1.0, 1.05), function (u, d, t) {
  var g = papr(), k = S(u, W(15, 11), W(15, 12) + 0.2), b = u - W(15, 8);
  if (b < 0) return g + qm(320, 470, u, t, 2.7) + G(320, 760, 1, tag("Most people don't know this", 0, 0, u - W(15, 3), INK, 32)) + sparkle(320, 470, t, clamp(u), 8, 240);
  g += pbub(320, 200, b + 0.1, circle(6, 8, 104, INK, false, 0) + circle(0, 0, 102, ROSED, false, 5) + T("D", 0, 54, 148, "#fff", 900));
  g += bra(320, 512, 0.62, TEAL, TEALD) + pbub(530, 440, b - 0.1, sizeTag(0, 0, 0.62, "28", "D", { rot: 5 }));
  g += pbub(320, 870, u - W(15, 10), bra(0, 0, 1.28, ROSE, ROSED)) + pbub(320, 660, u - W(15, 10), sizeTag(0, 0, 0.7, "40", "D", { rot: 6 }));
  return g + tag("Same letter, different size", 320, 962, k > 0 ? u - W(15, 11) : 0, ORANGE, 30);
});
// 16: نفس السعة
function jar(x, y, k, t) { var h = 150 * k, wv = Math.sin(t * 4) * 3; return G(x, y, 1, R(-74, -190, 148, 200, "#eef3f2", 3.6, 12) + (k > 0.01 ? '<path d="M-71 ' + f(-h + wv) + ' Q0 ' + f(-h - wv * 2) + ' 71 ' + f(-h + wv) + ' V-2 Q71 7 60 7 H-60 Q-71 7 -71 -2 Z" fill="#7fb0c8"/>' : "") + [30, 60, 90, 120, 150].map(function (q) { return line(38, -q, 72, -q, INK, 2.6); }).join("") + R(-74, -190, 148, 200, "none", 3.6, 12)); }
shot(16, camPush(320, 520, 1.0, 1.05), function (u, d, t) {
  var g = papr(), k1 = S(u, W(16, 3), W(16, 6) + 0.2), k2 = S(u, W(16, 10), W(16, 14) + 0.2), a = u - W(16, 8);
  [[165, "32", "D", ROSE, ROSED, 0, k1], [475, "34", "C", TEAL, TEALD, W(16, 10) - 0.9, k2]].forEach(function (q) {
    g += pbub(q[0], 0, u - q[5] + 0.05, sizeTag(0, 225, 0.95, q[1], q[2]) + bra(0, 490, 0.61, q[3], q[4]) + jar(0, 850, q[6], t) + (q[6] > 0.02 && q[6] < 0.98 ? P_("M" + f(Math.sin(t * 9) * 2) + " 516 V" + f(845 - 150 * q[6]), "#7fb0c8", 14) : ""));
  });
  return g + (k2 > 0.95 ? line(60, 700, 580, 700, ORANGE, 6, ' stroke-dasharray="16 11"') : "") + tag("≈ same cup volume", 320, 935, k2 > 0.8 ? u - W(16, 14) + 0.05 : 0, ORANGE, 38);
});
// 17: مقاسات أخوات
shot(17, camPush(320, 510, 1.0, 1.08), function (u, d, t) {
  var g = papr(); [["32", "D", 330, 170], ["34", "C", 520, 320], ["36", "B", 710, 470]].forEach(function (q, i) { if (i) g += op(S(u, 0.1 + i * 0.15, 0.3 + i * 0.15), P_("M" + (q[3] - 48) + " " + (q[2] - 190) + " Q" + (q[3] + 2) + " " + (q[2] - 200) + " " + (q[3] + 6) + " " + (q[2] - 150), ORANGE, 8, ' stroke-dasharray="4 16"')); g += pbub(q[3], q[2] + Math.sin(t * 2.5 + i) * 6, u - i * 0.15 + 0.1, sizeTag(0, 0, 1.05, q[0], q[1], { rot: Math.sin(t * 2 + i) * 4 })); });
  return g + heart(470, 300, 1.8 + Math.sin(t * 6) * 0.15, ROSE) + heart(170, 640, 1.5 + Math.cos(t * 6) * 0.15, ROSE) + tag("Sister sizes", 320, 900, u - W(17, 2), ORANGE, 48);
});
// 18: الحزام ضيق؟
shot(18, camPush(320, 520, 1.0, 1.05), function (u, d, t) {
  var g = papr(), a = u - W(18, 7), j = Math.sin(t * 14) * 2, s = S(u, W(18, 3) - 0.3, W(18, 3) + 0.2);
  if (a < 0) { g = wall() + form(320 + j * s, 540, 1.12, { on: bra(0, 0, 1, TEAL, TEALD, { worn: 1 }) + both(P_("M-108 2 q-12 10 -8 24 M-118 -20 q-16 4 -20 18", ORANGE, 5)) }); return g + arrow(70, 560, 176, 548, ORANGE, 12, s) + arrow(570, 560, 464, 548, ORANGE, 12, s) + tag("Too tight", 320, 720, u - W(18, 5), ORANGE, 46); }
  var b = S(u, W(18, 8), W(18, 10) + 0.2), c = S(u, W(18, 12), W(18, 14) + 0.2);
  g += pbub(320, 260, a + 0.1, sizeTag(0, 0, 1.3, "34", "C", { fill: "#e4dac2" }));
  g += arrow(200, 560, 200, 440, BLUE, 16, b) + arrow(440, 440, 440, 560, ORANGE, 16, c) + tag("Band: up 1", 134, 625, u - W(18, 9), BLUE, 30) + tag("Cup: down 1", 502, 625, u - W(18, 13) + 0.1, ORANGE, 30);
  return g + pbub(320, 820, u - W(18, 9), sizeTag(0, 0, 1.6, "36", c > 0.5 ? "B" : "_", { rot: Math.sin(t * 2) * 3 })) + okk(500, 720, u - W(18, 14), 0.8);
});
// 19–22: قايمة الـ3 حاجات
function list(n, u, t) { var g = ""; ["Band", "Cups", "Straps"].forEach(function (q, i) { var x = 128 + i * 192; g += G(x, 118, 0.94, card(-94, -36, 188, 72, i === n ? "#fbe3b4" : CREAM) + R(-80, -18, 36, 36, "#fff", 3, 6) + T(q, 22, 11, 30, INK, 900) + (i < n ? P_("M-73 0 L-64 10 L-46 -16", OLIVE, 8) : i === n && u > 0 ? P_("M-73 0 L-64 10 L-46 -16", OLIVE, 8, ' stroke-dasharray="50" stroke-dashoffset="' + f(50 * (1 - ease(u / 0.3))) + '"') : "")); }); return g; }
shot(19, camPush(320, 520, 1.0, 1.06), function (u, d, t) {
  var g = wall(), k = S(u, 0.1, 0.8);
  g += form(320, 590, 1.1, { on: G(0, lerp(-260, 0, k), 1, op(k * 2, bra(0, 0, 1, ROSE, ROSED, { worn: 1 }))) });
  if (u > W(19, 7)) g += pbub(320, 0, 1, "") + op(S(u, W(19, 6), W(19, 7)), G(0, 0, 1, list(-1, 0, t)));
  [[1, 214, 606], [2, 262, 490], [3, 408, 318]].forEach(function (q, i) { g += pbub(q[1], q[2], u - W(19, 6) - i * 0.18, circle(0, 0, 30, ORANGE, false, 3.4) + T(String(q[0]), 0, 14, 38, "#fff", 900)); });
  return g;
});
function backBra(rise, t) { var r = -62 * rise, q = "M-101 -34 C-60 " + f(-14 + r * 1.5) + " 60 " + f(-14 + r * 1.5) + " 101 -34 L98 14 C60 " + f(24 + r * 1.5) + " -60 " + f(24 + r * 1.5) + " -98 14 Z"; return both(P_("M-76 -256 C-66 -190 -60 -110 -62 " + f(-26 + r), INK, 15) + P_("M-76 -256 C-66 -190 -60 -110 -62 " + f(-26 + r), ROSE, 10)) + shape(q, ROSE, true, 3) + R(-13, -19 + r * 1.12, 26, 42, ROSED, 2.4, 3) + line(-6, -8 + r * 1.12, 6, -8 + r * 1.12, "#d7dadd", 4) + line(-6, 10 + r * 1.12, 6, 10 + r * 1.12, "#d7dadd", 4); }
shot(20, camPush(320, 520, 1.0, 1.03), function (u, d, t) {
  var r = S(u, W(20, 4), W(20, 6)) * (1 - S(u, W(20, 8) - 0.05, W(20, 8) + 0.2)), bad = r > 0.4, g = wall();
  g += form(320, 600, 1.18, { back: 1, on: backBra(r, t) }) + line(110, 596, 530, 596, bad ? ORANGE : BLUE, 4, ' stroke-dasharray="14 10"');
  if (bad) g += arrow(320, 460, 320, 370, ORANGE, 13, 1);
  return g + list(0, u - W(20, 8) - 0.15, t) + tag("Level", 118, 680, bad ? 0 : u - W(20, 3), BLUE, 34) + tag("Riding up", 500, 370, bad ? u - W(20, 6) + 0.1 : 0, ORANGE, 32) + (bad ? crossMark(530, 470, 0.8, u - W(20, 6)) : "") + tag("Back view", 515, 940, u, GREY, 26);
});
// 21: قطاع في الكوب: ملس ✓، فراغ ✗، طالع بره ✗
function cupSec(m) {
  var body = m === 2 ? "M-200 -170 C-120 -150 -70 -120 -40 -96 C-6 -112 34 -84 30 -46 C60 -10 62 40 20 74 C-20 100 -90 100 -140 108 V220 H-260 V-170 Z" : m === 1 ? "M-200 -170 C-120 -150 -60 -110 -24 -60 C6 -20 10 30 -20 64 C-50 92 -100 100 -140 108 V220 H-260 V-170 Z" : "M-200 -170 C-120 -150 -40 -110 10 -62 C52 -20 58 36 20 72 C-20 100 -90 100 -140 108 V220 H-260 V-170 Z";
  var c = m === 1 ? "M34 -84 C76 -30 72 50 24 88 C-20 114 -90 112 -138 116" : m === 2 ? "M36 -44 C66 -10 70 46 26 82 C-20 108 -90 108 -138 116" : "M12 -64 C62 -20 66 44 26 82 C-20 108 -90 108 -138 116";
  return shape(body, LINEN, true, 4) + P_(c, INK, 17) + P_(c, ROSE, 11) + P_("M-138 116 H-200", INK, 24) + P_("M-138 116 H-200", ROSED, 18);
}
shot(21, camPush(320, 520, 1.0, 1.04), function (u, d, t) {
  var g = wall(), a = u - W(21, 4), z = S(a, -0.2, 0.3), y = 600;
  g += form(320, y, 1.18, { on: bra(0, 0, 1, ROSE, ROSED, { worn: 1 }) });
  if (z > 0) g += op(z * 0.55, bg("#e6dcc4"));
  g += tag("Smooth", 320, 750, a > -0.1 ? 0 : u - W(21, 3), OLIVE, 42);
  g += lens(320, 330, 130, a + 0.1, G(30, 0, 0.8, cupSec(0))) + okk(440, 240, a, 0.7);
  g += lens(165, 660, 132, u - W(21, 5), G(30, 0, 0.8, cupSec(1) + op(0.6 + 0.4 * Math.sin(t * 6), P_("M-14 -66 L24 -82", ORANGE, 9)))) + crossMark(268, 560, 0.7, u - W(21, 6)) + tag("Gap", 165, 835, u - W(21, 6), ORANGE, 36);
  g += lens(475, 660, 132, u - W(21, 8), G(30, 0, 0.8, cupSec(2) + op(0.6 + 0.4 * Math.sin(t * 6), P_("M-30 -122 C10 -132 58 -98 54 -60", ORANGE, 8)))) + crossMark(578, 560, 0.7, u - W(21, 9)) + tag("Spilling over", 475, 835, u - W(21, 9), ORANGE, 30);
  return g + list(1, u - W(21, 10) - 0.2, t);
});
shot(22, camMove([320, 520, 1.0], [320, 500, 1.06]), function (u, d, t) {
  var g = wall(), a = u - W(22, 5);
  g += form(320, 775, 1.7, { noStand: 0, on: bra(0, 0, 1, ROSE, ROSED, { worn: 1 }) });
  g += tag("Stay put", 320, 925, u - W(22, 3), OLIVE, 42) + okk(204, 420, u - W(22, 3), 0.6);
  g += lens(458, 420, 146, a + 0.05, shape("M-260 20 C-160 -30 -70 -34 -44 -20 C-30 24 30 24 44 -20 C70 -34 160 -10 260 40 V260 H-260 Z", LINEN, true, 4) + R(-34, -8, 68, 20, ROSE, 4, 5) + arrow(0, -110 + Math.sin(t * 6) * 6, 0, -26, ORANGE, 12, 1) + both(P_("M-58 -44 q-10 -12 -24 -10", ORANGE, 5))) + crossMark(566, 312, 0.75, u - W(22, 6)) + tag("Digging in", 458, 610, u - W(22, 6), ORANGE, 34);
  return g + list(2, u - W(22, 9) - 0.1, t);
});
// 23: آخر خطاف
shot(23, camPush(320, 520, 1.0, 1.05), function (u, d, t) {
  var g = papr(), st = S(u, W(23, 11), W(23, 11) + 0.5), hk = S(u, W(23, 5), W(23, 7) + 0.15), wob = st * Math.sin(t * 5) * 12, X = [250, 340, 430], i, j;
  var cur = 0;
  // شريط العيون يمين، والخطاطيف جاية من الشمال
  g += shape("M210 300 H" + f(480) + " L760 " + f(280 - wob) + " V" + f(640 + wob) + " L480 600 H210 Z", ROSE, true, 4) + R(212, 304, 264, 292, "#e2a5aa", 3, 6) + P_("M520 330 L760 " + f(320 - wob) + " M520 570 L760 " + f(600 + wob), ROSED, 3);
  for (i = 0; i < 3; i++) for (j = 0; j < 3; j++) g += P_("M" + (X[i] + 12) + " " + (352 + j * 98 - 12) + " a14 14 0 1 0 0 24", "#6f7378", 7);
  var tx = X[2], hx = lerp(-60, 0, hk);
  g += G(hx, 0, 1, shape("M-300 " + f(290 + wob) + " L150 306 H" + 206 + " V594 H150 L-300 " + f(610 - wob) + " Z", ROSED, true, 4) + [0, 1, 2].map(function (q) { return P_("M196 " + (352 + q * 98) + " H" + (X[0] + 6) + " q12 0 12 -12", "#4b5057", 8); }).join(""));
  g += '<rect x="224" y="312" width="58" height="276" rx="16" fill="none" stroke="' + ORANGE + '" stroke-width="' + f(7 + Math.sin(t * 5) * 1.5) + '" opacity="' + f(S(u, W(23, 6), W(23, 6) + 0.3)) + '"/>';
  g += st > 0 ? arrow(330, 680, 460, 680, BLUE, 13, st) + tag("Later: move tighter", 380, 760, u - W(23, 12), BLUE, 32) : "";
  g += tag("Start here: loosest hook", 320, 215, u - W(23, 6), ORANGE, 34);
  return g + tag("The band stretches over time", 320, 885, u - W(23, 11), INK, 31);
});
