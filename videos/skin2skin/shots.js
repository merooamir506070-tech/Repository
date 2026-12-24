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
// ══ Skin to skin sleep (EN): زوجين جداد. HIM (شعر بني مموج ودقن خفيفة) وHER (شعر أسود قصير). السرير من فوق والغطا للكتاف دايمًا ══
var SK = "#efc3a0", SKD = "#d59a74", SW = "#d9a077", SWD = "#b87a54", BR = "#7a4a2a", BRD = "#55311a", BK = "#2b2530", BKL = "#4a4152", DUV = "#6f8fae", DUVD = "#557494", SHT = "#f3ecdc", WD = "#a8754a", WDD = "#7f5432", PJ = "#7fa8a0", PJD = "#5d867e", HOT = "#d8573a", COOL = "#8fbfd6", NGT = "#34405a", TEAL = "#3f8f8a", FATC = "#f0cf86", DERM = "#eeb3a2";
function W(i, k) { return LN[i].w[k] - LN[i].start; }
function pth(d, col, w, ex) { return '<path d="' + d + '" stroke="' + (col || INK) + '" stroke-width="' + (w || 3) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"' + (ex || "") + '/>'; }
function fillP(d, col, o) { return '<path d="' + d + '" fill="' + col + '"' + (o != null ? ' opacity="' + (+o).toFixed(2) + '"' : "") + '/>'; }
function limb(P, w, col) { var d = smooth(P); return pth(d, INK, w + 6) + pth(d, col, w); }
function flipX(x, y, s, inner) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(-s) + ' ' + f(s) + ')">' + inner + '</g>'; }
function sg(x, y, s, inner, rot) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(rot || 0) + ') scale(' + (+s).toFixed(3) + ')">' + inner + '</g>'; }
function fade(o, inner) { return o <= 0.01 ? "" : '<g opacity="' + clamp(o).toFixed(2) + '">' + inner + '</g>'; }
function glow(x, y, r, o, w) { return o <= 0 ? "" : '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="url(#' + (w ? "glowW" : "glowO") + ')" opacity="' + clamp(o).toFixed(2) + '"/>'; }
function full(col, o) { return '<rect x="-600" y="-600" width="1840" height="2400" fill="' + col + '"' + (o != null ? ' opacity="' + (+o).toFixed(2) + '"' : "") + '/>'; }
function qm(x, y, k, t, s) { k = pop(k); return k <= 0 ? "" : sg(x, y, k * (s || 1), circle(0, 0, 58, BONE, false, 3) + T("?", 0, 34, 96, ORANGE, 900), Math.sin(t * 3) * 8); }
function lab(text, x, y, px, py, k, col, sz) { return k <= 0 ? "" : fade(k / 0.25, line(x, y, px, py, INK, 2.4) + circle(px, py, 6, col || ORANGE, false, 2)) + tag(text, x, y, k, col, sz || 28); }
function moon(x, y, r) { return glow(x, y, r * 2.4, .8, 1) + shape("M" + f(x + r * .3) + " " + f(y - r) + " A" + r + " " + r + " 0 1 0 " + f(x + r) + " " + f(y + r * .3) + " A" + f(r * .85) + " " + f(r * .85) + " 0 0 1 " + f(x + r * .3) + " " + f(y - r) + " Z", "#f6e3a4", false, 3); }

// ── الروس من قدام: (0,0) نص الوش. o.eyes shut/open/worry، o.m smile/flat/oh/sad، o.rem رفرفة تحت الجفن، o.hot ──
function face(t, o, sd, brow, lash) {
  var h = "", m = o.m || "smile", bl = (t * .31 + (lash ? .4 : 0)) % 1 < .03 ? .12 : 1, r = o.rem ? Math.sin(t * 13) * 4 : 0;
  [-28, 28].forEach(function (ex) {
    var q = ex < 0 ? -1 : 1;
    if (o.eyes === "shut") { h += pth("M" + (ex - 13) + " -4 q13 11 26 0", INK, 4.2); if (o.rem) h += E(ex + r, -8, 8, 5, sd, 0, ' opacity=".7"'); if (lash) h += pth("M" + (ex + q * 12) + " -3 l" + q * 6 + " 5 M" + (ex + q * 6) + " 2 l" + q * 4 + " 6", INK, 2.6); }
    else { h += E(ex, -6, 11.5, 13 * bl, "#fff", 2.8) + circle(ex + (o.look || 0) * 5, -6 + (o.lookY || 0) * 5, 6.4 * Math.max(.3, bl), "#3a2c22", false, 1.4); if (lash) h += pth("M" + (ex - 12) + " -13 q12 -11 24 0 l" + (q > 0 ? 6 : 0) + " " + (q > 0 ? -4 : 0), INK, 4); }
  });
  var w = o.eyes === "worry" ? 7 : 0;
  h += pth("M-43 " + f(-30 + w) + " Q-28 " + f(-38 - w) + " -15 " + f(-31 - w) + " M43 " + f(-30 + w) + " Q28 " + f(-38 - w) + " 15 " + f(-31 - w), brow, lash ? 4.4 : 7);
  h += pth("M0 0 q9 17 -4 22", sd, 4);
  h += m === "smile" ? pth("M-17 38 Q0 54 17 38", lash ? "#a8433f" : INK, 4.6) : m === "oh" ? E(0, 43, 8, 10, "#7a2b2b", 3) : m === "sad" ? pth("M-14 47 Q0 36 14 47", INK, 4.4) : pth("M-13 43 H13", INK, 4.4);
  if (m !== "sad" && m !== "oh") h += E(-46, 22, 11, 7, "#e88a72", 0, ' opacity=".45"') + E(46, 22, 11, 7, "#e88a72", 0, ' opacity=".45"');
  if (o.hot) h += fillP("M-60 -40 H60 V60 H-60 Z", HOT, .12) + sg(64, -30 + (t * 34) % 26, .34, dropS(0, 0, 1, "#9cc7dc")) + sg(-60, -10 + (t * 30 + 11) % 26, .3, dropS(0, 0, 1, "#9cc7dc"));
  return h;
}
function him(t, o) {
  o = o || {}; var g = E(-70, 2, 13, 19, SK, 3.4) + E(70, 2, 13, 19, SK, 3.4), F = "M-68 -34 C-70 -104 70 -104 68 -34 C72 26 48 72 0 80 C-48 72 -72 26 -68 -34 Z";
  g += shape(F, SK, false, 4) + clipD(F, fillP("M-80 14 C-56 26 -36 24 -22 28 Q0 20 22 28 C36 24 56 26 80 14 V90 H-80 Z M-24 40 Q0 62 24 40 Q0 32 -24 40 Z", BR, .5) + fillP("M-22 38 Q0 30 22 38 Q0 60 -22 38 Z", SK));
  g += face(t, o, SKD, BRD);
  g += shape("M-74 -18 C-86 -62 -74 -92 -56 -98 C-54 -120 -22 -130 -8 -116 C6 -132 40 -128 46 -108 C72 -108 86 -66 74 -18 C70 -38 66 -48 58 -56 C46 -46 34 -58 24 -60 C12 -46 -8 -50 -16 -62 C-28 -48 -46 -50 -56 -54 C-66 -46 -70 -34 -74 -18 Z", BR, true, 4);
  return g + pth("M-46 -86 C-34 -102 -20 -100 -12 -88 M4 -96 C16 -108 32 -104 38 -90 M50 -84 C58 -78 62 -68 62 -60", BRD, 4);
}
function herBack() { return shape("M-84 44 C-104 -40 -84 -122 0 -122 C84 -122 104 -40 84 44 C82 70 56 72 48 58 H-48 C-56 72 -82 70 -84 44 Z", BK, true, 4); }
function her(t, o) {
  o = o || {}; var g = herBack();
  g += shape("M-62 -34 C-64 -98 64 -98 62 -34 C66 24 42 66 0 76 C-42 66 -66 24 -62 -34 Z", SW, false, 4) + face(t, o, SWD, BK, 1);
  g += shape("M-70 14 C-92 -60 -62 -112 6 -110 C66 -108 90 -56 70 14 C64 -16 60 -36 46 -56 C22 -34 -26 -30 -54 -34 C-64 -20 -68 -4 -70 14 Z", BK, false, 4);
  return g + pth("M-52 -62 C-34 -88 0 -96 26 -88 M-30 -52 C-10 -58 14 -66 30 -78", BKL, 4) + circle(-64, 34, 5, "#f2c14e", false, 2) + circle(64, 34, 5, "#f2c14e", false, 2);
}
// نص فوقاني: o.top لون الهدوم (في السرير من غيره الكتاف بس فوق الغطا)
function bust(w, x, y, s, t, o) {
  o = o || {}; var F = w === "f", c = F ? SW : SK, cd = F ? SWD : SKD, W0 = F ? 104 : 132, b = Math.sin(t * 1.6 + (F ? 1 : 0)) * 2;
  var g = shape("M-24 60 V104 C-70 112 " + -W0 + " 118 " + (-W0 - 10) + " 168 L" + (-W0 - 14) + " 420 H" + (W0 + 14) + " L" + (W0 + 10) + " 168 C" + W0 + " 118 70 112 24 104 V60 Z", c, false, 4);
  g += fillP("M-22 66 H22 V84 Q0 104 -22 84 Z", cd, .8) + pth("M-58 128 Q-30 124 -12 138 M58 128 Q30 124 12 138", cd, 4);
  if (o.top) g += shape(o.tank ? "M-58 116 L-50 112 C-46 150 46 150 50 112 L58 116 L74 172 L78 420 H-78 L-74 172 Z" : "M-34 104 C-70 112 " + -W0 + " 118 " + (-W0 - 12) + " 168 L" + (-W0 - 16) + " 420 H" + (W0 + 16) + " L" + (W0 + 12) + " 168 C" + W0 + " 118 70 112 34 104 Q0 136 -34 104 Z", o.top, true, 4);
  if (o.pj) g += shape("M-34 104 L-8 146 L-46 150 Z", PJD, false, 3) + shape("M34 104 L8 146 L46 150 Z", PJD, false, 3) + pth("M0 146 V420", PJD, 4) + circle(0, 184, 6, BONE, false, 2) + circle(0, 240, 6, BONE, false, 2);
  return sg(x, y, s, g + sg(0, b, 1, F ? her(t, o) : him(t, o), o.tilt || 0));
}

// ── السرير من فوق. o.who "mf"|"m"|"f"، o.near 0..1 قريبين من بعض ──
function floorT() { var s = full("#c79a68"); for (var i = -3; i < 12; i++) s += line(i * 90, -600, i * 90, 1700, "#a97f52", 3); return s; }
function duvet(x, w, y, t, col, cd) {
  var b = Math.sin(t * 1.6) * 4, d = "M" + (x - w / 2) + " " + f(y + 14) + " C" + f(x - w * .3) + " " + f(y - 10 + b) + " " + f(x - w * .12) + " " + f(y + 14 - b) + " " + x + " " + f(y + 4) + " C" + f(x + w * .14) + " " + f(y - 8 - b) + " " + f(x + w * .34) + " " + f(y + 14 + b) + " " + (x + w / 2) + " " + f(y + 6);
  return shape(d + " V1500 H" + (x - w / 2) + " Z", col || DUV, true, 4) + shape(d + " v52 C" + f(x + w * .34) + " " + f(y + 66) + " " + f(x + w * .14) + " " + f(y + 48) + " " + x + " " + f(y + 58) + " C" + f(x - w * .12) + " " + f(y + 66) + " " + f(x - w * .3) + " " + f(y + 46) + " " + (x - w / 2) + " " + f(y + 66) + " Z", SHT, false, 3.4)
    + pth("M" + f(x - w * .3) + " " + f(y + 130) + " C" + f(x - w * .22) + " " + f(y + 260) + " " + f(x - w * .34) + " " + f(y + 380) + " " + f(x - w * .24) + " " + f(y + 520) + " M" + f(x + w * .12) + " " + f(y + 110) + " C" + f(x + w * .02) + " " + f(y + 250) + " " + f(x + w * .16) + " " + f(y + 330) + " " + f(x + w * .06) + " " + f(y + 520) + " M" + f(x + w * .36) + " " + f(y + 150) + " C" + f(x + w * .28) + " " + f(y + 270) + " " + f(x + w * .4) + " " + f(y + 350) + " " + f(x + w * .33) + " " + f(y + 500), cd || DUVD, 5);
}
function pillow(x, y, w) { return shape("M" + (x - w / 2) + " " + (y - 70) + " Q" + x + " " + (y - 92) + " " + (x + w / 2) + " " + (y - 70) + " Q" + (x + w / 2 + 18) + " " + y + " " + (x + w / 2) + " " + (y + 78) + " Q" + x + " " + (y + 96) + " " + (x - w / 2) + " " + (y + 78) + " Q" + (x - w / 2 - 18) + " " + y + " " + (x - w / 2) + " " + (y - 70) + " Z", "#fbf7ec", true, 3.4) + pth("M" + (x - w / 2 + 16) + " " + (y - 48) + " q14 12 10 30 M" + (x + w / 2 - 16) + " " + (y + 54) + " q-16 -10 -10 -28", "#cfc4ac", 3.4); }
function bed(t, o) {
  o = o || {}; var w = o.w || 580, L0 = 320 - w / 2, s = R(L0 - 18, 118, w + 36, 78, WD, 4, 16) + pth("M" + (L0 + 10) + " 142 H" + (L0 + w - 10), WDD, 4) + R(L0, 180, w, 1500, SHT, 4, 20), who = o.who || "mf", n = o.near == null ? 1 : o.near;
  if (w > 400) s += pillow(178, 322, 226) + pillow(462, 322, 226); else s += pillow(320, 322, 250);
  if (o.mid) s += o.mid;
  var mx = who === "mf" ? 232 - 30 * (1 - n) : o.mx || 320, fx = who === "mf" ? 424 + 26 * (1 - n) : o.fx || 320;
  if (who.indexOf("m") >= 0) s += bust("m", mx, 356, 1.06, t, Object.assign({ eyes: "shut", tilt: who === "mf" ? 9 * n : 0 }, o.him));
  if (who.indexOf("f") >= 0) s += bust("f", fx, 366, 1.0, t, Object.assign({ eyes: "shut", tilt: who === "mf" ? -10 * n : 0 }, o.her));
  s += duvet(320, w + 20, o.dy || 508, t, o.col, o.cold);
  return s;
}
function nightT(o) { return full("#23356e", (o == null ? .26 : o) * .62) + fillP("M-100 -100 L170 -100 L560 1200 L120 1200 Z", "#fff3c8", .08); }

// ── بيجامة ──
function pjShirt(x, y, s, rot) { return sg(x, y, s, shape("M-36 -80 L-76 -62 L-122 30 L-84 50 L-64 12 V92 H64 V12 L84 50 L122 30 L76 -62 L36 -80 Q0 -56 -36 -80 Z", PJ, true, 4) + [-44, -22, 22, 44].map(function (q) { return line(q, -62, q, 90, PJD, 3); }).join("") + shape("M-36 -80 L-4 -34 L-44 -36 Z", "#a8c9c2", false, 3) + shape("M36 -80 L4 -34 L44 -36 Z", "#a8c9c2", false, 3) + line(0, -36, 0, 92, INK, 3) + [-10, 24, 58].map(function (q) { return circle(8, q, 5, BONE, false, 1.8); }).join("") + shape("M24 -8 h30 v30 q-15 10 -30 0 Z", "#a8c9c2", false, 2.6), rot); }
function pjPants(x, y, s, rot) { return sg(x, y, s, shape("M-56 -84 H56 L72 104 H16 L0 -20 L-16 104 H-72 Z", PJ, true, 4) + [-44, -30, 30, 44].map(function (q) { return line(q * .9, -66, q * 1.2, 102, PJD, 3); }).join("") + R(-57, -86, 114, 20, "#a8c9c2", 3, 5) + pth("M0 -70 q-14 18 -8 28 M0 -70 q14 18 8 28", BONE, 3.4), rot); }

// ── ترمومتر: lv من 0 لـ1 ──
function thermo(x, y, h, lv, col) { var s = R(x - 21, y, 42, h, "#fbf7ec", 4, 21) + circle(x, y + h + 14, 38, col, false, 4), top = y + h - (h - 34) * lv; s += '<rect x="' + f(x - 10) + '" y="' + f(top) + '" width="20" height="' + f(y + h + 14 - top) + '" rx="9" fill="' + col + '"/>'; for (var i = 0; i < 7; i++) s += line(x + 24, y + 28 + i * (h - 56) / 6, x + (i % 2 ? 36 : 44), y + 28 + i * (h - 56) / 6, INK, 3); return s + pth("M" + (x - 14) + " " + f(y + h + 4) + " q4 -12 12 -14", "#fff", 4); }

// ── جسم راجل كامل من قدام بشورت ──
var ARMS = [[[-92, 268], [-128, 400], [-148, 540]], [[92, 268], [128, 400], [148, 540]]], LEGS = [[[-42, 530], [-48, 730], [-50, 930]], [[42, 530], [48, 730], [50, 930]]];
var TORSO = "M-22 196 V226 C-60 236 -104 236 -112 280 C-108 330 -82 360 -76 430 C-74 480 -84 510 -84 552 H84 C84 510 74 480 76 430 C82 360 108 330 112 280 C104 236 60 236 22 226 V196 Z";
function bodyF(t, o) {
  o = o || {}; var g = "", feet = [-1, 1].map(function (q) { return shape("M" + q * 34 + " 924 H" + q * 66 + " L" + q * 86 + " 962 Q" + q * 60 + " 974 " + q * 34 + " 964 Z", SK, false, 4); }).join("");
  g += feet; ARMS.concat(LEGS).forEach(function (P, i) { var d = smooth(P); g += pth(d, INK, (i < 2 ? 40 : 62) + 7); });
  g += [-1, 1].map(function (q) { return E(q * 152, 566, 20, 28, SK, 4) + limb([[q * 138, 556], [q * 128, 572], [q * 130, 588]], 9, SK) + pth("M" + q * 148 + " 576 v14 M" + q * 157 + " 576 v13", SKD, 3); }).join("");
  g += shape(TORSO, SK, false, 7); ARMS.concat(LEGS).forEach(function (P, i) { g += pth(smooth(P), SK, i < 2 ? 40 : 62); });
  g += fillP(TORSO, SK) + pth("M-54 252 Q-28 246 -10 258 M54 252 Q28 246 10 258 M-60 330 Q-34 344 -10 330 M60 330 Q34 344 10 330", SKD, 4) + pth("M0 446 v8", SKD, 5) + pth("M-62 736 q14 8 28 0 M62 736 q-14 8 -28 0", SKD, 4);
  if (o.core) { g += clipD(TORSO, glow(0, 370, 190, o.core) + glow(0, 330, 130, o.core)); }
  if (o.ves) g += vessels(t, o.ves, o.flow);
  if (o.core || o.ves) g += sg(8, 312, .95 * (1 + .07 * Math.sin(t * 7)), heart(0, 0, 1, HOT));
  g += shape("M-86 516 H86 L92 650 H10 L0 584 L-10 650 H-92 Z", "#4d5b78", true, 4) + R(-87, 508, 174, 20, "#6d7c99", 3.4, 5);
  g += sg(0, 126, .86, him(t, o));
  return sg(o.x || 250, o.y || 34, o.s || 1, g);
}
var VS = [[[8, 312], [-50, 268], [-96, 280], [-128, 400], [-148, 540], [-154, 570]], [[8, 312], [58, 268], [96, 280], [128, 400], [148, 540], [154, 570]], [[8, 312], [0, 420], [-14, 500], [-44, 560], [-48, 730], [-50, 930]], [[8, 312], [0, 420], [14, 500], [44, 560], [48, 730], [50, 930]], [[8, 312], [2, 250], [0, 196]]];
function vessels(t, k, fl) { var s = ""; VS.forEach(function (P) { s += pth(smooth(P), "#c2473a", 8, ' opacity="' + clamp(k).toFixed(2) + '"'); }); if (fl) VS.forEach(function (P, i) { s += flow(P, t, i === 4 ? 2 : 5, "#ffb27a", .3, 6.5); }); return s; }
function heatW(x, y, ang, t, i, col, len) { var p = (t * .55 + i * .37) % 1, a = Math.sin(p * Math.PI); return fade(a, sg(x + Math.cos(ang) * p * 50, y + Math.sin(ang) * p * 50, 1, pth("M0 0 q10 -12 20 0 t20 0 t20 0", INK, 11) + pth("M0 0 q10 -12 20 0 t20 0 t20 0", col || HOT, 6) + pth("M54 -10 l12 10 l-12 10", col || HOT, 6), ang * 180 / Math.PI)); }
var HS = [[-140, 330, 3.3], [-164, 470, 3.1], [-92, 660, 3.14], [-96, 830, 3.1], [140, 330, -.16], [164, 470, 0], [92, 660, 0], [96, 830, .05], [-90, 100, 3.6], [90, 100, -.46]];

shot(0, camPush(320, 500, 1.02, 1.16), function (u, d, t) {
  var k = W(0, 9);
  return floorT() + bed(t, {}) + glow(326, 486, 90 + 8 * Math.sin(t * 3), ease((u - k) / .5) * .8) + nightT(.24) + zzz(120, 250, t, 1, "#fff") + zzz(520, 250, t + 1, 1, "#fff") + sparkle(326, 450, t, ease((u - k) / .4) * .9, 5, 70) + tag("Skin to skin", 320, 690, u - k + .1, ORANGE, 44);
});
shot(1, camPush(320, 540, 1, 1.06), function (u, d, t) {
  var a = W(1, 3), p = ease((u - a) / 1.1), q = ease((u - a - .35) / 1.1), s = full("#d5dccb") + full("url(#grid)");
  s += R(60, 110, 230, 280, "#2f3c63", 5, 6) + moon(190, 220, 44) + [0, 1, 2, 3, 4].map(function (i) { return circle(90 + hash(i) * 170, 140 + hash(i + 9) * 220, 3 + Math.sin(t * 3 + i), "#fff", false, .1); }).join("") + line(175, 110, 175, 390, INK, 5) + line(60, 250, 290, 250, INK, 5);
  s += shape("M36 92 H110 Q" + f(84 + Math.sin(t * 1.4) * 12) + " 260 " + f(66 + Math.sin(t * 1.4) * 18) + " 430 H30 Z", "#c98f86", true, 4) + shape("M314 92 H244 Q" + f(272 + Math.sin(t * 1.4) * 12) + " 260 " + f(288 + Math.sin(t * 1.4) * 14) + " 430 H322 Z", "#c98f86", true, 4) + line(20, 92, 330, 92, WDD, 11);
  s += '<rect x="-600" y="830" width="1840" height="900" fill="#c79a68"/>' + line(-600, 830, 1240, 830, INK, 4) + E(400, 940, 270, 54, "#b8645a", 4) + E(400, 940, 220, 38, "#cf8176", 2.5);
  s += R(290, 520, 22, 410, WD, 4, 5) + R(488, 520, 22, 410, WD, 4, 5) + R(280, 500, 240, 40, WD, 4, 10) + R(300, 590, 200, 24, WD, 3.4, 6) + R(262, 720, 276, 38, "#e0b56c", 4, 10) + R(276, 758, 22, 190, WD, 4, 4) + R(502, 758, 22, 190, WD, 4, 4);
  s += pjPants(lerp(-160, 400, q), lerp(560, 700, q) - Math.sin(q * Math.PI) * 330, 1.02, lerp(-150, 0, q)) + pjShirt(lerp(-120, 400, p), lerp(420, 560, p) - Math.sin(p * Math.PI) * 300, 1.25, lerp(-200, 0, p));
  if (p < .02) s += pjShirt(130, 640 + Math.sin(t * 4) * 6, 1.15, Math.sin(t * 3) * 6);
  return s + (u < a + .1 ? "" : "") + tag("Pajamas", 470, 250, u - W(1, 6), TEAL, 44) + qm(530, 400, u - W(1, 8), t, .95);
});
// 2-4: نفس الجسم
shot(2, camMove([320, 470, 1.0], [320, 440, 1.1]), function (u, d, t) {
  var k = ease((u - W(2, 7)) / .9);
  return full("#cfdbe2") + full("url(#grid)") + bodyF(t, { x: 230, eyes: u > W(2, 2) ? "shut" : "open", core: lerp(1, .55, k) }) + (k < 1 ? "" : "") + fade(k, [0, 1, 2, 3, 4, 5].map(function (i) { return snow(60 + hash(i) * 540, wrap(hash(i + 4) * 900 + t * 60, 60, 1000), .6 + hash(i + 2) * .5, t); }).join("")) + thermo(530, 260, 420, lerp(.86, .5, k), k > .5 ? "#5b93b5" : HOT) + zzz(300, 90, t, u > W(2, 2) ? 1 : 0) + tag("Cool down first", 320, 850, u - W(2, 7), BLUE, 42);
});
function snow(x, y, s, t) { var g = ""; for (var i = 0; i < 3; i++) g += G(0, 0, 1, pth("M-20 0 H20 M-14 -6 L-20 0 L-14 6 M14 -6 L20 0 L14 6", BLUE, 3.6), i * 60); return sg(x, y, s, g, t * 30); }
shot(3, camMove([320, 440, 1.04], [330, 440, 1.1]), function (u, d, t) {
  var k = ease((u - W(3, 3)) / .9);
  return full("#cfdbe2") + full("url(#grid)") + bodyF(t, { x: 230, eyes: "shut", core: lerp(.95, .5, k) }) + thermo(500, 230, 420, lerp(.8, .5, k), "#5b93b5") + arrow(430, 330, 430, 330 + 130 * k + 6, BLUE, 9, clamp(k * 2)) + lab("Core", 230, 610, 226, 400, u - W(3, 1), ORANGE, 32) + tag("−1°", 480, 780, u - W(3, 6), BLUE, 80);
});
shot(4, camMove([320, 400, 1.12], [320, 510, 1]), function (u, d, t) {
  var k = ease((u - W(4, 1)) / .6), h = ease((u - W(4, 5)) / .5);
  return full("#cfdbe2") + full("url(#grid)") + sg(320, 34, 1, fade(h, HS.map(function (q, i) { return heatW(q[0], q[1], q[2], t, i); }).join(""))) + bodyF(t, { x: 320, eyes: "shut", core: .5, ves: k, flow: 1 }) + lab("Warm blood", 152, 210, 270, 306, u - W(4, 1), ORANGE, 30) + tag("Heat out", 480, 760, u - W(4, 12), ORANGE, 40);
});
// 5-6: قطاع الجلد والهدوم والغطا
function skinBase(y, hot) { var s = '<rect x="-600" y="' + y + '" width="1840" height="1200" fill="' + DERM + '"/><rect x="-600" y="' + y + '" width="1840" height="1200" fill="url(#hatch)"/>'; s += shape("M-60 " + y + " H700 V" + (y + 50) + " Q660 " + (y + 74) + " 620 " + (y + 50) + " T540 " + (y + 50) + " T460 " + (y + 50) + " T380 " + (y + 50) + " T300 " + (y + 50) + " T220 " + (y + 50) + " T140 " + (y + 50) + " T60 " + (y + 50) + " T-20 " + (y + 50) + " L-60 " + (y + 50) + " Z", SK, false, 4); return s + (hot ? fillP("M-60 " + y + " H700 V" + (y + 400) + " H-60 Z", HOT, hot) : ""); }
function layer(y, h, col, cd, puff) { var d = "M-60 " + y, n = puff ? 4 : 8, w = 760 / n, i; for (i = 0; i < n; i++) d += " q" + w / 2 + " " + -(puff ? 44 : 7) + " " + w + " 0"; d += " V" + (y + h); for (i = 0; i < n; i++) d += " q" + -w / 2 + " " + (puff ? 30 : 7) + " " + -w + " 0"; var s = shape(d + " Z", col, true, 4.4); for (i = 1; i < (puff ? 4 : 19); i++) s += puff ? line(-60 + i * w, y + 6, -60 + i * w, y + h - 6, cd, 5) : line(-60 + i * 40, y + 8, -60 + i * 40, y + h - 8, cd, 4); return s; }
function upHeat(x, y0, y1, t, i, bounce) {
  var p = (t * .5 + i * .29) % 1, up = bounce ? (p < .5 ? p * 2 : 2 - p * 2) : p, y = lerp(y0, y1, up), a = bounce ? 1 : Math.sin(p * Math.PI), dn = bounce && p >= .5;
  return fade(a * 1.4, sg(x + Math.sin(t * 2 + i) * 8 + (dn ? 26 : 0), y, 1, pth("M0 34 q-13 -11 0 -22 t0 -22 t0 -20 M-12 -20 L0 -34 L12 -20", INK, 13) + pth("M0 34 q-13 -11 0 -22 t0 -22 t0 -20 M-12 -20 L0 -34 L12 -20", HOT, 7), dn ? 180 : 0));
}
shot(5, camPush(320, 540, 1, 1.07), function (u, d, t) {
  var a = ease(u / .45), b = ease((u - W(5, 3) + .1) / .5), k = ease((u - W(5, 6)) / .5), s = full("#d9d2e0") + full("url(#grid)") + skinBase(800, .1 + .16 * k);
  s += layer(lerp(-300, 575, a), 64, PJ, PJD); s += layer(lerp(-420, 400, b), 118, DUV, DUVD, 1) + layer(lerp(-620, 250, b), 118, "#b57a72", "#8f5850", 1);
  s += fade(k, '<rect x="-60" y="640" width="760" height="160" fill="' + HOT + '" opacity=".22"/>'); for (var i = 0; i < 7; i++) s += upHeat(50 + i * 92, 768, 688, t, i, 1);
  return s + tag("Blankets", 320, 370, u - W(5, 4), BLUE, 36) + tag("Pajamas", 320, 608, u - W(5, 1), TEAL, 34) + tag("Your skin", 320, 905, u - .2, INK, 34) + tag("HEAT TRAPPED", 320, 718, u - W(5, 6), ORANGE, 42);
});
shot(6, camPush(320, 540, 1.07, 1), function (u, d, t) {
  var b = ease((u - .1) / .8), a = ease((u - W(6, 2)) / .6), k = ease((u - W(6, 4)) / .5), s = full("#cfe0e4") + full("url(#grid)") + skinBase(800, .22 * (1 - k));
  s += fade(k, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (i) { return upHeat(40 + (i % 5) * 140 + (i > 4 ? 60 : 0), 760, 120, t * .8, i * 1.3, 0); }).join(""));
  s += layer(lerp(640, 560, a), 26, "#fbf7ec", "#ddd2ba"); s += layer(lerp(575, -300, a), 64, PJ, PJD) + layer(lerp(400, -420, b), 118, DUV, DUVD, 1) + layer(lerp(250, -520, b), 118, "#b57a72", "#8f5850", 1);
  return s + tag("Just a light sheet", 320, 660, u - W(6, 3), BLUE, 34) + tag("Heat escapes", 320, 330, u - W(6, 7), OLIVE, 46);
});
shot(7, camPush(320, 500, 1, 1.1), function (u, d, t) {
  var s = full("#cfe0e4") + full("url(#grid)"), a = t * 700;
  s += sg(520, 330, 1, R(-9, 110, 18, 640, "#8a94a0", 4) + circle(0, 0, 122, "#e6ecef", false, 5) + G(0, 0, 1, [0, 120, 240].map(function (q) { return G(0, 0, 1, shape("M0 0 C-54 -40 -40 -106 6 -106 C40 -90 28 -40 0 0 Z", BLUE, false, 3), q); }).join(""), a % 360) + circle(0, 0, 20, INK, false, 2) + [40, 66, 92].map(function (r) { return '<circle r="' + r + '" fill="none" stroke="' + INK + '" stroke-width="2" opacity=".6"/>'; }).join(""));
  s += [0, 1, 2, 3, 4, 5].map(function (i) { var p = (t * .8 + i * .17) % 1, y = 210 + i * 56; return fade(Math.sin(p * Math.PI), pth("M" + f(410 - p * 380) + " " + y + " q-20 -14 -40 0 t-40 0", "#fff", 7)); }).join("");
  s += bust("m", 230, 470, 1.55, t, { top: "#e9e2cf", m: "smile", look: .6, eyes: u > W(7, 3) ? "shut" : "open" });
  return s + [0, 1, 2, 3].map(function (i) { return fade(ease((u - W(7, 3)) / .4), snow(70 + i * 105, 150 + (i % 2) * 56, .9, t + i)); }).join("") + tag("Stay cool", 320, 860, u - W(7, 2), BLUE, 54);
});
function boxers(x, y, s, col, rot) { return sg(x, y, s, shape("M-80 -60 H80 L104 70 H14 L0 10 L-14 70 H-104 Z", col, true, 4) + R(-82, -66, 164, 24, BONE, 3.4, 5) + pth("M0 -42 V10", INK, 3) + [[-56, -10], [-70, 40], [50, -6], [66, 42], [-28, 24], [26, 30]].map(function (q) { return circle(q[0], q[1], 7, BONE, false, 1.4); }).join(""), rot); }
function sperm(x, y, s, a, t, i) { var d = "M-16 0"; for (var q = 1; q <= 8; q++) d += " L" + (-16 - q * 9) + " " + f(Math.sin(t * 12 + i - q * .8) * q * 1.4); return sg(x, y, s, pth(d, INK, 7) + pth(d, "#f4efe0", 3.6) + E(0, 0, 20, 13, "#fbf7ec", 3.4) + circle(7, -3, 2.6, INK, false, .5), a); }
shot(8, camPush(320, 520, 1, 1.05), function (u, d, t) {
  var a = W(8, 10), k = ease((u - W(8, 15)) / 1.1), s = full("#dfe3d0") + full("url(#grid)"), sw = Math.sin(t * 2) * 7, c = pop(u - W(8, 19));
  s += pth("M-40 130 Q320 176 700 120", INK, 5) + tag("656 men", 150, 260, u - W(8, 4), BLUE, 40);
  s += fade((u - a + 1.2) * 3, sg(420, 160, 1, boxers(0, 78, 1.25, "#c9705a") + [-70, 70].map(function (q) { return R(q - 7, -22, 14, 44, WD, 2.6, 3); }).join(""), sw));
  s += line(60, 930, 580, 930, INK, 5) + R(110, 930 - 320, 150, 320, "#b9b4a4", 4, 6) + clipD("M370 400 H540 V930 H370 Z", R(380, 930 - 320 * lerp(.02, 1.25, k), 150, 440, "#c9705a", 4, 6)) + line(100, 610, 560, 610, INK, 3, ' stroke-dasharray="8 8"');
  s += T("Other", 185, 972, 32, INK, 800) + T("Loose boxers", 455, 972, 32, "#a8452f", 800) + tag("+25%", 455, 480, u - W(8, 16), ORANGE, 58);
  if (c > 0) s += sg(185, 480, c, inset(0, 0, 118, full("#cfe0ea") + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (i) { return sperm(wrap(i * 137 + t * (40 + i * 5), -170, 210), -92 + i * 21, .8, Math.sin(t + i) * 8, t, i); }).join(""), 1) + '<circle r="118" fill="none" stroke="' + INK + '" stroke-width="9"/>');
  return s;
});
// ── إيد من الجنب ناحية +x، المعصم عند (0,0) ──
function handS(x, y, s, rot, c, cd, o) { o = o || {}; var g = o.back || ""; g += shape("M-700 -46 C-300 -56 -120 -40 0 -34 C40 -48 90 -52 128 -40 L236 -26 C258 -22 258 4 236 6 L230 8 C250 14 246 36 226 36 L212 36 C226 44 218 62 200 60 L176 58 C150 64 90 62 60 54 C30 46 10 40 0 36 C-120 46 -300 60 -700 52 Z", c, false, 4.4); g += pth("M150 4 L230 7 M146 32 L212 35 M126 -14 q12 10 8 22", cd, 4) + shape("M34 -38 C60 -70 104 -82 130 -74 C150 -66 142 -46 124 -46 C104 -44 92 -30 78 -16", c, false, 4.4) + pth("M240 -18 q8 6 2 16", "#fff", 5); if (o.ring) g += R(172, -34, 11, 38, "#f2c14e", 2.4, 4); return sg(x, y, s, g, rot); }
shot(9, camPush(330, 520, 1.02, 1.2), function (u, d, t) {
  var k = ease((u - .1) / .75), g = ease((u - W(9, 4)) / .3), q = Math.sin(t * 2) * 3;
  return full("#e9cfb8") + full("url(#grid)") + glow(330, 540, 330, g) + sg(320, 540, 1, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (i) { return fade(g, pth("M" + (230 + 10 * Math.sin(t * 6)) + " 0 h46", ORANGE, 8, ' transform="rotate(' + (i * 36) + ')"')); }).join("")) + handS(lerp(-200, 160, k), 590 + q, 1.2, -4, SK, SKD, { ring: 0 }) + flipX(lerp(860, 500, k), 500 + q, 1.2, G(0, 0, 1, handS(0, 0, 1, 7, SW, SWD, {}), 0)) + tag("Your partner's skin", 320, 270, u - W(9, 3), ORANGE, 42);
});
// ── قطاع الجلد بالألياف: fx مكان الصباع ──
var NV = [[90, 560], [220, 540], [350, 556], [480, 540], [600, 560]];
function nerveSec(t, o) {
  o = o || {}; var s = full("#f3e6d4") + full("url(#grid)"), i;
  s += '<rect x="-600" y="480" width="1840" height="1200" fill="' + DERM + '"/><rect x="-600" y="480" width="1840" height="1200" fill="url(#hatch)"/>';
  s += '<rect x="-600" y="870" width="1840" height="700" fill="' + FATC + '"/>'; for (i = 0; i < 9; i++) s += circle(i * 84 - 20, 926 + (i % 2) * 26, 46, "#f6dd9e", false, 3); s += line(-600, 870, 1240, 870, INK, 3.4);
  s += tube([[-60, 820], [160, 838], [320, 816], [480, 838], [700, 818]], 24, "#c2473a") + flow([[-60, 820], [160, 838], [320, 816], [480, 838], [700, 818]], t, 8, "#ffb9a0", .16, 6);
  [155, 415].forEach(function (x) { var b = clamp(1 - Math.abs(o.fx - x) / 80) * 16 * (o.touch || 0); s += shape("M" + (x - 16) + " 470 C" + (x - 20) + " 600 " + (x - 34) + " 700 " + x + " 730 C" + (x + 34) + " 700 " + (x + 20) + " 600 " + (x + 16) + " 470 Z", "#e09a86", false, 3.4) + pth("M" + x + " 712 V470 Q" + (x + b) + " 420 " + f(x + 10 + b * 2.4) + " 370", "#6e4326", 8); });
  s += pth("M-60 768 C160 750 420 790 700 764", INK, 21) + pth("M-60 768 C160 750 420 790 700 764", "#f2c14e", 14);
  NV.forEach(function (n, j) {
    var a = clamp(1.15 - Math.abs((o.fx == null ? -999 : o.fx) - n[0]) / 120) * (o.touch || 0), c = a > .05 ? ORANGE : "#e0a92e", d = "M" + n[0] + " 766 C" + (n[0] + 10) + " 700 " + (n[0] - 12) + " 660 " + n[0] + " 630 M" + n[0] + " 630 Q" + (n[0] - 14) + " 590 " + (n[0] - 38) + " 546 M" + n[0] + " 630 L" + n[0] + " 540 M" + n[0] + " 630 Q" + (n[0] + 14) + " 590 " + (n[0] + 38) + " 546 M" + (n[0] - 18) + " 590 l-28 -8 M" + (n[0] + 18) + " 590 l28 -8";
    s += glow(n[0], 580, 100, a) + pth(d, INK, 12) + pth(d, c, 6.5); [-38, 0, 38].forEach(function (q) { s += circle(n[0] + q, 542, 7, a > .05 ? "#ffd27a" : c, false, 2); });
    if (a > .05) s += flow([[n[0], 560], [n[0], 766], [n[0] - 200, 758]], t, 3, "#fff", .9, 6);
  });
  return s + shape("M-60 440 " + "H700 V506 Q655 530 610 506 T520 506 T430 506 T340 506 T250 506 T160 506 T70 506 T-20 506 L-60 506 Z", o.sk || SK, false, 4.4);
}
function fingers(x, y, t, c, cd) { c = c || SW; cd = cd || SWD; var g = "";
  g += limb([[230, -330], [170, -210], [96, -120], [40, -26]], 62, c) + limb([[210, -330], [130, -230], [50, -130], [0, -26]], 62, c) + limb([[190, -340], [90, -240], [0, -140], [-44, -28]], 60, c);
  g += shape("M60 -240 C100 -330 260 -360 420 -560 L560 -420 C460 -330 360 -200 240 -170 C160 -150 80 -170 60 -240 Z", c, false, 5) + fillP("M80 -236 C120 -310 270 -344 420 -530 L530 -420 C440 -330 350 -216 236 -190 C170 -170 100 -180 80 -236 Z", c);
  [[-44, -24], [0, -22], [40, -22]].forEach(function (q) { g += sg(q[0] - 9, q[1] - 10, 1, E(0, 0, 11, 17, "#e58c84", 2.6), 32); });
  return G(x, y, 1, g); }
shot(10, camMove([320, 640, 1.2], [320, 520, 1]), function (u, d, t) {
  var k = ease((u - W(10, 8) + .3) / .7), fx = 330 + Math.sin((u - W(10, 8)) * 1.5) * 150;
  return nerveSec(t, { fx: fx, touch: k }) + fingers(fx, lerp(60, 452, k), t) + lab("Nerve fibers", 330, 690, 350, 600, u - W(10, 6), "#a87710", 36) + fade((u - W(10, 11)) * 3, pth("M150 190 C260 160 380 160 480 190 M462 170 L486 192 L456 206", ORANGE, 8)) + tag("Slow", 160, 250, u - W(10, 11), ORANGE, 42) + tag("Gentle", 190, 340, u - W(10, 12), OLIVE, 42);
});
function gauge(x, y, icon, ok, k, txt, col) { return pbub(x, y, k, card(-88, -118, 176, 236) + icon + T(txt, 0, 98, 27, col, 900)) + (k > .35 ? pbub(x + 62, y - 104, k - .35, sg(0, 0, .62, ok ? check(0, 0, 1) : circle(0, 0, 46, ORANGE, false, 3) + pth("M-16 -16 L16 16 M16 -16 L-16 16", "#fff", 10))) : ""); }
shot(11, camPush(320, 520, 1, 1.05), function (u, d, t) {
  var fx = 340 + Math.sin(t * 1.5) * 110, k = u - W(11, 6);
  var ice = shape("M-44 -56 L10 -74 L48 -50 V22 L-6 44 L-44 18 Z", "#bfe0ee", false, 4) + pth("M-44 -56 L-6 -34 L48 -50 M-6 -34 V44", "#fff", 5), palm = sg(-2, 10, .62, shape("M-46 60 V-10 C-50 -90 -30 -94 -26 -20 C-26 -120 -4 -124 -2 -24 C0 -120 24 -116 22 -20 C28 -92 48 -86 44 -4 L46 6 C74 -30 90 -14 74 10 L48 58 Q0 84 -46 60 Z", SW, false, 5)), mug = R(-44, -24, 70, 66, HOT, 4, 8) + pth("M28 -10 q26 4 0 34", INK, 8) + [-24, 6].map(function (q) { return pth("M" + q + " -34 q-10 -12 0 -22 t0 -20", ORANGE, 5); }).join("");
  return nerveSec(t, { fx: fx, touch: 1 }) + sg(0, 0, 1, fingers(fx, 452, t)) + gauge(110, 930 - 60, ice, 0, u - W(11, 2), "Too cold", BLUE) + gauge(530, 870, mug, 0, u - W(11, 5), "Too hot", ORANGE) + gauge(320, 850, palm, 1, u - W(11, 7), "Skin-warm", OLIVE);
});
// ── مخ من الجنب ──
function brain(x, y, s, t, o) { o = o || {}; var g0, d = "M-104 10 C-124 -40 -92 -92 -42 -92 C-14 -116 48 -112 68 -86 C112 -80 126 -30 108 6 C104 40 66 48 40 40 C10 56 -30 54 -46 40 C-76 48 -100 34 -104 10 Z", g = "";
  if (!o.top) g += shape("M34 34 C40 70 34 96 44 124 H74 C70 92 78 66 76 30 Z", "#e2a797", false, 4) + shape("M58 34 C104 24 124 46 108 70 C92 88 60 82 54 62 Z", "#d98f80", false, 4) + pth("M66 48 Q88 44 106 54 M64 62 Q86 58 102 68", "#a8554e", 3) + shape(d, "#f0b9ab", true, 4.6);
  g += pth("M-84 -20 C-62 -44 -50 -10 -30 -34 M-60 -66 C-40 -84 -26 -54 -4 -78 M10 -92 C22 -66 44 -90 56 -64 M-6 -44 C16 -62 30 -26 54 -46 M72 -58 C94 -56 74 -28 98 -22 M-76 18 C-54 0 -36 28 -14 8 C10 -10 26 22 50 2 C70 -8 82 16 94 8", "#b9685c", 4.4);
  if (o.alarm > .02) g += clipD(d, fillP(d, HOT, .5 * o.alarm)) + glow(-6, 0, 84, o.alarm * (.7 + .3 * Math.sin(t * 14)));
  if (o.calm > .02) g += clipD(d, fillP(d, "#9fdcb4", .5 * o.calm)) + pth(d, OLIVE, 5, ' opacity="' + (o.calm * .9).toFixed(2) + '"');
  return sg(x, y, s, g); }
function siren(x, y, s, t, k) { var a = Math.sin(t * 12); return sg(x, y, s, (k > .1 ? [-60, -30, 0, 30, 60].map(function (q) { return fade(k * (.6 + .4 * a), pth("M0 -64 V-92", HOT, 9, ' transform="rotate(' + q + ' 0 -4)"')); }).join("") : "") + shape("M-36 24 V-10 C-36 -56 36 -56 36 -10 V24 Z", k > .3 ? HOT : "#a9b8b4", false, 4) + pth("M-18 -8 q2 -18 14 -22", "#fff", 6) + R(-48, 24, 96, 22, INK, 2, 6)); }
var SG = [[178, 880], [150, 760], [160, 640], [230, 560], [312, 510], [318, 470]];
shot(12, camMove([300, 620, 1.18], [320, 480, 1]), function (u, d, t) {
  var k = clamp((u - W(12, 1)) / (W(12, 5) - W(12, 1) + .3)), c = ease((u - W(12, 5)) / .5), sf = u > W(12, 11);
  var s = full(sf ? "#d6e2cf" : "#e7dccb") + full("url(#grid)") + glow(320, 330, 420, c * .8, 1) + bust("f", 320, 340, 1.7, t, { top: TEAL, tank: 1, eyes: sf ? "shut" : "open", m: "smile" });
  s += limb([[165, 610], [128, 770], [176, 930]], 74, SW) + fillP("M128 590 h60 v60 h-60 Z", SW, 0) + handS(-10, 850, .92, 4, SK, SKD);
  s += pth(smooth(SG), INK, 15) + pth(smooth(SG), "#f2c14e", 9) + along2(SG, k, t) + fade(k >= 1 ? 1 : 0, pth("M318 470 V250", "#ffe08a", 7, ' stroke-dasharray="3 15" stroke-dashoffset="' + f(-(t * 0 + (t * 50) % 18)) + '" opacity=".75"')) + sg(0, 0, 1, glow(320, 200, 190, c, 1)) + brain(318, 204, .9, t, { calm: c, top: 1 });
  return s + (u > W(12, 11) - .1 ? bubbleE("You are safe", 320, 760, u - W(12, 11), 50) : tag("Signal", 480, 640, u - W(12, 1), ORANGE, 40));
});
function along2(P, k, t) { var s = "", i; for (i = 0; i < 5; i++) { var p = k < 1 ? k - i * .04 : (t * .5 + i / 5) % 1; if (p > 0) { var q = along(P, p); s += (i ? "" : glow(q[0], q[1], 50, 1)) + circle(q[0], q[1], 10 - i, "#fff", false, 3); } } return s; }
function bubbleE(tx, x, y, k, sz) { k = pop(k); if (k <= 0) return ""; var w = tx.length * sz * .6 + 50; return sg(x, y, k, card(-w / 2, -sz, w, sz * 2, "#fff") + T(tx, 0, sz * .36, sz, OLIVE, 900)); }
// ── 13-14: برطمانين ──
function jar(x, y, lv, col, t, face_) { var h = 250, top = y + h - 14 - (h - 34) * lv, a = ""; a += R(x - 88, y, 176, h, "#eef3f2", 5, 26) + clipD("M" + (x - 82) + " " + (y + 6) + " h164 v" + (h - 32) + " q0 20 -20 20 h-124 q-20 0 -20 -20 Z", shape("M" + (x - 90) + " " + f(top) + " q45 " + f(Math.sin(t * 3) * 14) + " 90 0 t90 0 V" + (y + h) + " H" + (x - 90) + " Z", col, true, 3) + [0, 1, 2, 3, 4, 5].map(function (i) { var yy = y + h - ((t * 40 + i * 47) % (h - 30)); return yy > top + 14 ? circle(x - 60 + hash(i) * 120, yy, 7, "#fff", false, 1.6) : ""; }).join("")) + R(x - 100, y - 24, 200, 32, WD, 4, 8); return a + pth("M" + (x - 66) + " " + (y + 40) + " v110", "#fff", 8); }
function touchCard(x, y, t, o) { var s = card(x - 135, y - 150, 270, 300, o.bg), q = Math.sin(t * 2.4) * 16; return s + clipD("M" + (x - 132) + " " + (y - 147) + " h264 v294 h-264 Z", (o.g ? glow(x, y + 20, 160, .8) : "") + pth("M" + (x - 180) + " " + (y + 84) + " H" + (x + 180), INK, 88) + pth("M" + (x - 180) + " " + (y + 84) + " H" + (x + 180), SW, 80) + G(x + q - 30, y + 6, 1, (o.slv ? "" : "") + handS(0, 0, .62, 10, o.c, o.cd) + (o.slv ? sg(0, 0, .62, R(-400, -62, 380, 122, o.slv, 5, 8) + R(-50, -66, 34, 130, BONE, 4, 6), 10) : ""))) + T(o.tx, x, y - 104, 34, o.col, 900); }
function jars(u, t, hv, kP, kS, col, nm, nc, k0) {
  return full("#e4dccf") + full("url(#grid)") + line(320, 80, 320, 1000, INK, 3, ' stroke-dasharray="10 10"') + touchCard(165, 260, t, { tx: "Partner", col: ORANGE, c: SK, cd: SKD, g: 1, bg: "#f8ead8" }) + touchCard(475, 260, t + 1, { tx: "Stranger", col: BLUE, c: "#c9a68e", cd: "#9b7a62", slv: "#5f6b7a", bg: "#e6e8ea" }) + R(-40, 800, 720, 30, WD, 4) + jar(165, 550, kP, col, t) + jar(475, 550, kS, col, t) + tag(nm, 320, 900, k0, nc, 48);
}
shot(13, camPush(320, 530, 1, 1.03), function (u, d, t) {
  var a = ease((u - W(13, 6)) / 1.4), b = ease((u - W(13, 13)) / 1.2);
  return jars(u, t, 0, .06 + .8 * a, .06 + .34 * b, "#ee9a8f", "Oxytocin", "#b8483e", u - W(13, 8)) + tag("the bonding hormone", 320, 975, u - W(13, 10), INK, 26) + (u > W(13, 8) ? heart(165, 720, 1.2 + .1 * Math.sin(t * 6), "#d8573a") : "");
});
shot(14, camPush(320, 530, 1.03, 1), function (u, d, t) {
  var a = ease((u - .1) / .9);
  return jars(u, t, 0, lerp(.8, .26, a), .76, "#9fb36a", "Cortisol", OLIVE, u - W(14, 2) + .1) + tag("the stress hormone", 320, 975, u - W(14, 4), INK, 26) + arrow(165, 610, 165, 610 + 90 * a + 5, ORANGE, 10, a);
});
// ── 15-16: جهاز الرنين من فوق، الراس جوه الجهاز (مقطوع) ──
function herHand() { return pth("M432 610 Q444 640 450 664", SW, 48) + limb([[438, 676], [420, 700], [424, 722]], 15, SW) + [[-20, 40], [-4, 48], [12, 46], [27, 36]].map(function (q) { return limb([[456 + q[0] * .8, 690], [458 + q[0], 690 + q[1]]], 13, SW); }).join("") + shape("M428 664 Q424 706 440 716 H478 Q492 700 478 660 Z", SW, false, 4) + fillP("M430 628 L467 622 L474 676 H431 Z", SW) + pth("M440 714 H476", SW, 8); }
function mri(t, o) {
  var s = full("#d7dfe0"); for (var i = -2; i < 8; i++) s += line(i * 110, -600, i * 110, 1700, "#c2cdce", 3) + line(-600, i * 170, 1240, i * 170, "#c2cdce", 3);
  s += R(130, 60, 280, 1300, "#f7f4ea", 5, 30) + R(150, 150, 240, 170, "#dbe6ea", 3.6, 24);
  s += limb([[372, 420], [430, 540], [440, 660]], 50, SW) + bust("f", 270, 270, .96, t, { top: "#a9c3cf", eyes: o.eyes, m: o.m, look: o.look });
  s += herHand() + shape("M126 560 C200 540 330 540 412 560 V1500 H126 Z", "#8fb0a8", true, 4.4) + pth("M200 620 C220 760 190 880 210 1010 M330 620 C310 760 346 880 330 1010", "#6d9088", 5);
  s += '<g opacity=".9">' + shape("M-20 110 H70 Q110 110 110 150 V430 Q110 470 70 470 H-20 Z", "#fbfaf4", true, 5) + shape("M660 110 H520 Q440 110 440 150 V430 Q440 470 520 470 H660 Z", "#fbfaf4", true, 5) + '</g>' + shape("M100 74 H450 V136 H100 Z", "#fbfaf4", true, 5) + pth("M104 440 Q270 480 444 440", "#7d98a4", 7, ' opacity=".55"') + T("MRI", 548, 205, 50, BLUE, 900) + circle(548, 240, 13, Math.sin(t * 5) > 0 ? "#6fbf6a" : "#3f7a44", false, 3);
  // سلك التحذير على الرجل
  s += pth("M128 850 C90 850 60 790 40 700", INK, 9) + pth("M128 850 C90 850 60 790 40 700", "#e0a92e", 4.4) + R(-10, 610, 96, 100, "#4b4f5a", 4, 10) + sg(38, 660, .8, bolt(o.z ? "#ffd23f" : "#8a8f98"));
  return s; }
function bolt(c) { return shape("M8 -48 L-26 8 H-4 L-12 48 L28 -12 H4 Z", c, false, 4); }
shot(15, camMove([320, 440, 1.06], [320, 520, 1]), function (u, d, t) {
  var k = u - W(15, 5), z = u > W(15, 10), a = z ? Math.sin(t * 30) * 3 : 0;
  return G(a, 0, 1, mri(t, { eyes: k > 0 ? "worry" : "open", m: k > 0 ? "sad" : "flat", look: -1, z: z })) + pbub(540, 385, k, sg(0, 0, .92 + .06 * Math.sin(t * 9), shape("M0 -84 L88 70 H-88 Z", "#ffd23f", false, 6) + sg(0, 14, 1, bolt(INK)))) + brainCall(t, ease((u - W(15, 9)) / .4), 0, 505, 880) + tag("Shock warning", 250, 740, u - W(15, 10), ORANGE, 44);
});
function brainCall(t, al, ca, x, y) { return inset(x, y, 104, full(ca > .5 ? "#d9e6d6" : "#f3dcd0") + brain(0, 8, .72, t, { alarm: al, calm: ca }), 1) + siren(x + 78, y - 92, .62, t, al); }
shot(16, camMove([320, 520, 1], [340, 600, 1.14]), function (u, d, t) {
  var k = ease((u - .1) / .7), c = ease((u - W(16, 8)) / .7), h = u > W(16, 6);
  return mri(t, { eyes: c > .5 ? "shut" : h ? "open" : "worry", m: c > .3 ? "smile" : "flat", look: 1, z: c < .5 }) + glow(480, 690, 170, ease((u - W(16, 5)) / .4)) + flipX(lerp(900, 610, k), 730, 1, handS(0, 0, .95, 2, SK, SKD)) + fade(k > .9 ? 1 : 0, herHand()) + inset(535, 480, 88, full("#d9c7ae") + sg(0, 8, .8, bust("m", 0, 0, 1, t, { top: "#8a5a6a", look: -1 })), u - W(16, 4)) + brainCall(t, 1 - c, c, 490, 905) + tag("Calmer", 235, 850, u - W(16, 9) + .2, OLIVE, 50);
});
shot(17, camPush(320, 520, 1, 1.05), function (u, d, t) {
  var k = ease((u - W(17, 2)) / 1.5), x = lerp(130, 520, k), y0 = 420, y = lerp(500, 800, k);
  var s = full("#e9e2cf") + full("url(#grid)") + pth("M80 130 V880 H600", INK, 6) + pth("M66 156 L80 128 L94 156 M574 866 L602 880 L574 894", INK, 6) + T("Happier marriage", 340, 940, 36, ORANGE, 900) + sg(48, 500, 1, T("Brain alarm", 0, 0, 34, HOT, 900), -90);
  s += pth("M130 500 L520 800", "#cfc4ac", 9, ' stroke-dasharray="4 18"') + pth("M130 500 L" + f(x) + " " + f(y), HOT, 10) + circle(x, y, 17, "#ffd23f", false, 4);
  s += sg(450, 250, .7, bust2(t, k)) + (k > .15 ? heart(450, 140 - 6 * Math.sin(t * 5), .9 + k * .5, HOT) : "") + brain(lerp(240, 500, k), y - 98, .62, t, { alarm: 1 - k, calm: k });
  return s + tag("Calmer brain", 250, 800, u - W(17, 6), OLIVE, 38);
});
function bust2(t, k) { var c = "M-190 -150 H190 V170 H-190 Z"; return clipD(c, bust("m", lerp(-104, -76, k), 0, .82, t, { top: "#8a5a6a", tilt: 8 * k, m: k > .3 ? "smile" : "flat", look: 1 }) + bust("f", lerp(100, 72, k), 12, .78, t, { top: TEAL, tilt: -8 * k, m: k > .3 ? "smile" : "flat", look: -1 })); }
shot(18, camPush(320, 560, 1, 1.12), function (u, d, t) {
  var k = ease(u / 1.0), off = u > W(18, 4), s = full("#e8b98a") + fade(k, full(NGT));
  for (var i = 0; i < 26; i++) s += fade(k * (.5 + .5 * Math.sin(t * 2 + i)), star(hash(i) * 640, 70 + hash(i + 40) * 420, 5 + hash(i + 3) * 6, "#fdf0c0"));
  s += fade(1 - k, sunS(150, lerp(420, 760, k), 50, t)) + sg(0, lerp(420, 0, k), 1, moon(470, 210, 70));
  s += shape("M-60 740 Q160 660 340 730 T700 700 V1500 H-60 Z", "#5c7055", true, 4) + R(170, 520, 300, 300, "#d9c39c", 5) + shape("M130 530 L320 370 L510 530 Z", "#a8524a", true, 5) + R(410, 390, 44, 90, "#8f6a4e", 4);
  s += R(206, 580, 110, 110, off ? "#2c3550" : "#ffe08a", 5, 4) + line(261, 580, 261, 690, INK, 4) + line(206, 635, 316, 635, INK, 4) + R(360, 640, 76, 180, WDD, 5, 4) + circle(422, 735, 6, "#f2c14e", false, 2) + (off ? zzz(240, 560, t, 1, "#fff") : glow(261, 635, 130, .7, 1));
  return s + fade(k * .2, full("#141c38")) + tag("The night", 320, 920, u - W(18, 3), BLUE, 50);
});
function eeg(x, y, t, tx, ty) { var s = ""; [[-34, -52], [0, -58], [34, -52]].forEach(function (q, i) { s += pth("M" + (x + q[0]) + " " + (y + q[1]) + " C" + (x + q[0]) + " " + (y - 150) + " " + (tx + i * 8) + " " + (ty + 90) + " " + (tx + i * 8) + " " + ty, [HOT, "#3f8f8a", "#e0a92e"][i], 5) + circle(x + q[0], y + q[1], 10, BONE, false, 3); }); return s; }
function monitor(x, y, w, h, t, o) { var P = [], Q = []; for (var i = 0; i <= 30; i++) { P.push([x - w / 2 + 14 + i * (w - 28) / 30, y - h * .16 + Math.sin(i * .9 - t * 6) * h * .1]); Q.push([x - w / 2 + 14 + i * (w - 28) / 30, y + h * .2 + Math.sin(i * .6 - t * 5 + 1) * h * .12]); } return R(x - w / 2, y - h / 2, w, h, SCREEN, 5, 10) + pth(poly(P), ECG, 4) + pth(poly(Q), "#7ecbe0", 4); }
shot(19, camPush(320, 540, 1, 1.03), function (u, d, t) {
  var b = u - W(19, 5), s = floorT(), k = ease((b + .1) / .5);
  var one = clipD("M-20 -40 H660 V" + f(lerp(1200, 540, k)) + " H-20 Z", (k < 1 ? floorT() : "") + sg(lerp(0, 60, k), lerp(70, -10, k), lerp(1, .82, k), floorT() + bed(t, {}) + eeg(232, 356, t, 90, 90) + eeg(424, 366, t, 540, 90)) + monitor(320, lerp(130, 98, k), 210, 92, t));
  var two = clipD("M-20 552 H660 V1080 H-20 Z", full("#c79a68") + [["m", 160], ["f", 480]].map(function (q) { return sg(q[1] - 320 * .8, 560, .8, bed(t, { who: q[0], w: 350, col: q[0] === "m" ? DUV : "#b57a72", cold: q[0] === "m" ? DUVD : "#8f5850" }) + eeg(320, q[0] === "m" ? 356 : 366, t, 320, 90)); }).join("") + monitor(160, 600, 150, 70, t) + monitor(480, 600, 150, 70, t + 1));
  return s + (k < 1 ? fade(k * 3, two) + one : one + two) + '<rect x="-20" y="' + f(lerp(1200, 538, k)) + '" width="680" height="14" fill="' + INK + '"/>' + tag("Together", 320, lerp(760, 480, k), u - W(19, 4), ORANGE, 44) + tag("Apart", 320, 950, u - W(19, 8), BLUE, 44);
});
function dreamC(x, y, s, inner, k) { k = pop(k); return k <= 0 ? "" : sg(x, y, s * k, shape("M-150 50 C-220 50 -220 -40 -150 -46 C-150 -120 -40 -140 0 -96 C50 -140 150 -110 146 -44 C216 -36 210 54 146 52 C120 96 40 96 10 66 C-30 100 -120 96 -150 50 Z", "#fdfaf0", false, 4.4) + inner); }
shot(20, camPush(320, 500, 1, 1.05), function (u, d, t) {
  var k = u - W(20, 11) + .9, s = sg(0, 220, 1, floorT() + bed(t, { him: { rem: 1 }, her: { rem: 1 } })) + nightT(.3), b = Math.sin(t * 2) * 8;
  s += circle(300, 470, 11, "#fdfaf0", false, 3) + circle(284, 440, 16, "#fdfaf0", false, 3);
  s += dreamC(320, 250, 1.35, sg(-122, b, .8, E(0, -26, 40, 48, HOT, 4) + pth("M-14 -72 C-24 -30 -14 6 -8 22 M14 -72 C24 -30 14 6 8 22", BONE, 5) + line(-24, 14, -13, 46, INK, 3) + line(24, 14, 13, 46, INK, 3) + R(-15, 44, 30, 22, WD, 3.4, 4)) + sg(112, -b, .8, star(0, -30, 26, "#f2c14e") + moon(-6, 34, 20)) + sg(0, 6, 1, T("REM", -4, 10, 54, BLUE, 900)), u - W(20, 1));
  return s + tag("+10% REM sleep", 320, 850, u - W(20, 4), ORANGE, 50) + tag("Dream time", 320, 945, k - .6, BLUE, 36);
});
shot(21, camPush(320, 520, 1, 1.05), function (u, d, t) {
  var k = ease((u - W(21, 4)) / 1.1), s = full(NGT) + full("url(#grid)", .12), A = [], B = [], y1 = lerp(420, 505, k), y2 = lerp(650, 535, k);
  for (var i = 0; i <= 60; i++) { var x = 30 + i * 580 / 60, p = i * .32 - t * 3; A.push([x, y1 + Math.sin(p) * 62]); B.push([x, y2 + Math.sin(p + (1 - k) * 2.8) * 62]); }
  s += glow(320, 520, 330, k * .7, 1) + pth(poly(A), INK, 17) + pth(poly(A), "#8fc4e0", 11) + pth(poly(B), INK, 17) + pth(poly(B), "#f09a86", 11);
  s += inset(170, 215, 112, full("#7f9cb8") + sg(0, 18, .95, bust("m", 0, 0, 1, t, { eyes: "shut", top: "#8a5a6a" })), 1) + inset(470, 215, 112, full("#c98f86") + sg(0, 18, .95, bust("f", 0, 0, 1, t, { eyes: "shut", top: TEAL })), 1);
  return s + zzz(270, 170, t, 1, "#fff") + zzz(570, 170, t + 1, 1, "#fff") + sparkle(320, 520, t, k, 7, 240) + tag("Sleep stages", 320, 750, u - W(21, 2), BLUE, 42) + tag("IN SYNC", 320, 870, u - W(21, 7) + .1, OLIVE, 64);
});
shot(22, camPush(320, 500, 1, 1.05), function (u, d, t) {
  var a = W(22, 6), pj = u > a + .05, s = floorT() + bed(t, { who: "m", w: 400, dy: pj ? 520 : 600, him: pj ? { top: PJ, pj: 1 } : { hot: 1, eyes: "worry", m: "sad", top: "#e9e2cf" }, col: pj ? DUV : "#b57a72", cold: pj ? DUVD : "#8f5850" });
  if (!pj) s += full(HOT, .1) + [0, 1, 2, 3, 4].map(function (i) { return upHeat(110 + i * 105, 330, 90, t, i, 0); }).join("") + tag("Too hot?", 320, 790, u - W(22, 4), ORANGE, 54);
  else s += nightT(.14) + zzz(420, 260, t, 1, "#fff") + tag("Pajamas", 320, 690, u - W(22, 12), TEAL, 46) + check(320, 800, u - W(22, 13)) + tag("That's fine!", 320, 910, u - W(22, 13), OLIVE, 54);
  return s;
});
function shirtW(x, y, s, rot) { return sg(x, y, s, shape("M-34 -80 L-84 -60 L-122 14 L-86 34 L-66 6 V100 H66 V6 L86 34 L122 14 L84 -60 L34 -80 Q0 -44 -34 -80 Z", "#8a5a6a", true, 4.4) + pth("M-34 -80 Q0 -40 34 -80", "#6b4250", 7) + pth("M-40 20 q10 30 0 60 M36 10 q-10 34 4 70", "#6b4250", 4), rot); }
shot(23, camPush(320, 500, 1, 1.08), function (u, d, t) {
  var k = ease((u - W(23, 11) + .3) / .6), a = u < W(23, 7) + .1;
  var ghost = fade((1 - k) * .9, '<g>' + E(178, 340, 70, 84, "none", 5, ' stroke-dasharray="12 12"') + T("away", 178, 352, 38, GREY, 800) + '</g>');
  var s = floorT() + bed(t, { who: "f", fx: lerp(450, 410, k), her: { tilt: lerp(0, -12, k), eyes: a ? "open" : "shut", look: -1, m: a ? "flat" : "smile" }, mid: ghost + (k > 0 ? sg(0, 0, 1, shirtW(lerp(-160, 196, k), 350 - Math.sin(k * Math.PI) * 120, 1.08, lerp(-60, -6, k))) : "") });
  return s + nightT(.24) + (a ? sg(120, 760, 1, sg(0, 0, pop(u - W(23, 5)), R(-74, -60, 148, 150, "#b57a4a", 5, 16) + pth("M-28 -60 V-96 H28 V-60", INK, 10) + line(-40, -60, -40, 90, WDD, 6) + line(40, -60, 40, 90, WDD, 6))) : "") + tag("Their shirt", 320, 690, u - W(23, 11), "#8a4a60", 48);
});
shot(24, camMove([310, 420, 1.12], [320, 510, 1]), function (u, d, t) {
  var k = ease((u - W(24, 3)) / .5), c = ease((u - W(24, 6)) / 1.6), s = floorT() + bed(t, { who: "f", fx: 410, her: { tilt: -12 }, mid: shirtW(196, 350, 1.08, -6) }) + nightT(.24);
  s += fade(k, [0, 1, 2].map(function (i) { var p = (t * .4 + i / 3) % 1; return fade(Math.sin(p * Math.PI) * 1.3, sg(lerp(262, 366, p), lerp(320, 372, p) + (i - 1) * 16, 1, pth("M-34 0 q12 -18 26 0 t26 0 t26 0", "#fff", 10) + pth("M-34 0 q12 -18 26 0 t26 0 t26 0", "#e59ab0", 6))); }).join("")) + zzz(520, 250, t, 1, "#fff");
  var a = c * 54 - 90, r = 118, x = 320, y = 742, L0 = -90 * Math.PI / 180, L1 = a * Math.PI / 180;
  s += pbub(x, y, u - W(24, 5) + .2, circle(0, 0, r, "#fdfaf0", false, 7) + (c > .02 ? shape("M0 0 L0 -100 A100 100 0 0 1 " + f(Math.cos(L1) * 100) + " " + f(Math.sin(L1) * 100) + " Z", "#f2c14e", false, 3) : "") + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(function (i) { return line(0, -r + 10, 0, -r + 24, INK, 5, ' transform="rotate(' + i * 30 + ')"'); }).join("") + line(0, 0, Math.cos(L1) * 92, Math.sin(L1) * 92, INK, 8) + circle(0, 0, 10, ORANGE, false, 3));
  return s + tag("Their scent", 200, 560, u - W(24, 3), "#8a4a60", 34) + tag("+9 min of sleep", 320, 928, u - W(24, 8), ORANGE, 52);
});
