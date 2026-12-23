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
// ══ Swallowed fingernail (EN): حتة الضفر شخصية ماشيين معاها، والمعدة "كهف" من جوه، وراجل جديد (شعر أحمر، سويت شيرت كحلي) ══
var FLESH = "#efb8aa", WALLR = "#c9746a", WALLD = "#a8554e", ACID = "#e9b44c", ACIDD = "#c98a2b", SK = "#f0c6a4", SKD = "#d9a27c", RED = "#b5512b", REDD = "#8a3a1d", NAVY = "#34506e", NAVYD = "#263d56", NAILC = "#fff6e6", NAILD = "#ecd5b4", GUT = "#e39c8e";
function W(i, k) { return LN[i].w[k] - LN[i].start; }   // وقت الكلمة جوه المشهد
function pth(d, col, w, ex) { return '<path d="' + d + '" stroke="' + (col || INK) + '" stroke-width="' + (w || 3) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"' + (ex || "") + '/>'; }
function fillP(d, col, o) { return '<path d="' + d + '" fill="' + col + '"' + (o != null ? ' opacity="' + o + '"' : "") + '/>'; }
function limb(P, w, col) { var d = poly(P); return pth(d, INK, w + 5) + pth(d, col, w); }
function flipX(x, y, s, inner) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(-s) + ' ' + f(s) + ')">' + inner + '</g>'; }
function sc(x, y, sx, sy, inner, rot) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(rot || 0) + ') scale(' + sx.toFixed(3) + ' ' + sy.toFixed(3) + ')">' + inner + '</g>'; }
function ikJ(a, b, l1, l2, side) { var dx = b[0] - a[0], dy = b[1] - a[1], d = Math.min(Math.hypot(dx, dy), l1 + l2 - 1) || 1, c = (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), an = Math.atan2(dy, dx) + (side || 1) * Math.acos(Math.max(-1, Math.min(1, c))); return [a[0] + Math.cos(an) * l1, a[1] + Math.sin(an) * l1]; }
function qm(x, y, k, t, s) { k = pop(k); return k <= 0 ? "" : G(x, y, k * (s || 1), circle(0, 0, 58, BONE, false, 3) + T("?", 0, 34, 96, ORANGE, 900), Math.sin(t * 3) * 8); }
function lab(text, x, y, px, py, k, col, sz) { return k <= 0 ? "" : op(k / 0.25, line(x, y, px, py, INK, 2.4) + circle(px, py, 6, col || ORANGE, false, 2)) + tag(text, x, y, k, col, sz || 28); }

// ── حتة الضفر: هلال بوش وإيدين ورجلين. o.m: happy/scared/shut/wow/cool/sad، o.look، o.arm (0 تحت..1 فوق)، o.walk، o.sit، o.soft ──
function nail(x, y, s, t, o) {
  o = o || {}; var m = o.m || "happy", g = "", a = o.arm || 0, sw = Math.sin(t * 9) * (o.walk ? 1 : 0), lk = o.look || 0, wv = o.wave ? Math.sin(t * 10) * 14 : 0;
  if (!o.nolegs) g += pth("M-24 18 L" + f(-26 + sw * 14) + " 58 h-14", INK, 6) + pth("M24 18 L" + f(26 - sw * 14) + " 58 h14", INK, 6);
  g += pth("M-70 14 Q-104 " + f(24 - a * 40) + " -104 " + f(46 - a * 100), INK, 6) + pth("M70 14 Q104 " + f(24 - a * 40) + " " + f(104 + wv) + " " + f(46 - a * 100), INK, 6);
  var d = "M-92 40 C-88 -92 88 -92 92 40 C60 12 -60 12 -92 40 Z";
  g += shape(d, NAILC, false, 4) + clipD(d, fillP("M-92 44 C-60 6 60 6 92 44 V-4 C60 -14 -60 -14 -92 -4 Z", NAILD, .55) + pth("M-62 -24 C-44 -50 -20 -56 0 -57", "#fff", 7));
  var ey = -18, big = m === "scared" || m === "wow";
  [-20, 20].forEach(function (ex) {
    if (m === "shut") g += pth("M" + (ex - 9) + " " + (ey - 4) + " q9 9 18 0", INK, 3.6);
    else if (m === "cool") g += "";
    else { var bl = (t * 0.37 + 0.2) % 1 < 0.035 ? 0.15 : 1; g += E(ex, ey, big ? 12 : 9.5, (big ? 14 : 11) * bl, "#fff", 2.4) + circle(ex + lk * 4, ey + (o.lookY || 0) * 4, 5 * Math.max(bl, .3), INK, false, 0); }
  });
  if (m === "cool") g += shape("M-36 -30 H36 L32 -12 Q20 -2 8 -14 L0 -22 L-8 -14 Q-20 -2 -32 -12 Z", INK, false, 2) + line(-28, -25, -18, -16, "#fff", 3);
  if (m === "scared" || m === "sad") g += pth("M-32 -36 L-14 -42 M32 -36 L14 -42", INK, 3.6);
  g += m === "happy" || m === "cool" ? pth("M-11 2 Q0 14 11 2", INK, 3.8) : m === "wow" ? E(0, 7, 6, 7, INK, 0) : m === "shut" ? pth("M-6 4 Q0 8 6 4", INK, 3.4) : pth("M-10 9 Q0 0 10 9", INK, 3.8);
  if (m !== "scared") g += E(-42, 0, 8, 5, "#ef9f86", 0, ' opacity=".6"') + E(42, 0, 8, 5, "#ef9f86", 0, ' opacity=".6"');
  if (m === "scared") g += G(70, -52 + (t * 40) % 16, 0.32, dropS(0, 0, 1, "#9cc7dc"));
  var q = o.soft ? Math.sin(t * 5) * 0.08 * o.soft : Math.sin(t * 3) * 0.02;
  return sc(x, y, s * (1 + q), s * (1 - q), g, o.rot || 0);
}

// ── الراجل من قدام. (0,0) = قاعدة الرقبة. o.R/o.L مكان الإيد، o.mouth (open/smile/flat/chew/oh)، o.eyes، o.belly هزة البطن ──
function hand(x, y, a, pt) { var g = pt ? limb([[0, 0], [2, -46]], 17, SK) + R(-5, -56, 13, 15, "#fbe6da", 2, 6) : ""; for (var i = 0; i < 4; i++) g += ""; return G(x, y, 1, g + circle(0, 8, 27, SK, false, 3) + pth("M-12 -4 q4 10 0 18 M2 -6 q4 10 0 20 M15 -2 q3 8 0 14", SKD, 3), a || 0); }
function man(x, y, s, t, o) {
  o = o || {}; var br = Math.sin(t * 2.2) * 3, hx = (o.tilt || 0), g = "", m = o.mouth || "smile", RH = o.R || [-150, 330], LH = o.L || [150, 330];
  g += shape("M-40 -8 C-120 6 -176 30 -186 90 L-176 900 H176 L186 90 C176 30 120 6 40 -8 Z", NAVY, true, 4) + pth("M-128 130 V900 M128 130 V900", NAVYD, 4);
  g += pth("M-54 -4 Q0 46 54 -4", INK, 17) + pth("M-54 -4 Q0 46 54 -4", NAVYD, 11);
  if (o.belly) g += G(0, 285, 1, op(.9, '<circle r="' + f(90 + 10 * Math.sin(t * 20)) + '" fill="url(#glowO)"/>'));
  g += shape("M-30 -50 V-6 Q0 26 30 -6 V-50 Z", SKD, false, 3.4);
  var h = "";
  h += E(-68, -118, 14, 20, SK, 3.4) + E(68, -118, 14, 20, SK, 3.4);
  h += shape("M-66 -150 C-66 -222 66 -222 66 -150 C68 -96 50 -44 0 -36 C-50 -44 -68 -96 -66 -150 Z", SK, false, 4);
  h += pth("M-58 -92 C-46 -50 -20 -44 0 -42 C20 -44 46 -50 58 -92", RED, 5, ' stroke-dasharray="2 9" opacity=".7"');
  h += shape("M-72 -132 C-88 -212 -44 -250 4 -244 C58 -252 90 -206 72 -132 C66 -152 62 -166 50 -180 C30 -168 0 -172 -14 -186 C-26 -172 -46 -172 -56 -166 C-64 -156 -68 -146 -72 -132 Z", RED, false, 4) + pth("M-40 -220 C-20 -236 10 -236 30 -226 M-54 -196 C-40 -212 -20 -216 0 -214", REDD, 4);
  var bl = (t * 0.29) % 1 < 0.03 ? 0.12 : 1, ey = -122;
  [-27, 27].forEach(function (ex) { if (o.eyes === "shut") h += pth("M" + (ex - 11) + " " + ey + " q11 9 22 0", INK, 4); else h += E(ex, ey, 11, 13 * bl, "#fff", 2.6) + circle(ex + (o.look || 0) * 5, ey + (o.lookY || 0) * 5, 6 * Math.max(.3, bl), "#3c5a3a", false, 1.5); });
  var bu = o.worry ? 6 : 0; h += pth("M-42 " + f(-146 + bu) + " Q-28 " + f(-153 - bu) + " -14 " + f(-146 - bu) + " M42 " + f(-146 + bu) + " Q28 " + f(-153 - bu) + " 14 " + f(-146 - bu), REDD, 6);
  h += pth("M0 -118 q9 18 -3 24", SKD, 4); [[-40, -98], [-31, -92], [-46, -90], [40, -98], [31, -92], [46, -90]].forEach(function (q) { h += E(q[0], q[1], 2.6, 2.6, SKD, 0); });
  if (m === "open") h += E(0, -70, 17, 14 * (o.mk == null ? 1 : o.mk) + 2, "#7a2b2b", 3.4) + E(0, -62, 10, 5, "#d97a76", 0); else if (m === "oh") h += E(0, -70, 8, 10, "#7a2b2b", 3); else if (m === "flat") h += pth("M-14 -70 H14", INK, 4); else if (m === "sad") h += pth("M-15 -64 Q0 -76 15 -64", INK, 4); else h += pth("M-19 -76 Q0 -58 19 -76", INK, 4);
  if (o.gulp) h += "";
  g += G(0, br * .4, 1, h, hx);
  if (o.desk !== undefined) g += o.desk;
  var RS = [-158, 78], LS = [158, 78], re = ikJ(RS, RH, 190, 190, 1), le = ikJ(LS, LH, 190, 190, -1);
  if (o.R !== null) g += limb([RS, re, RH], 56, NAVY) + hand(RH[0], RH[1], o.Ra, o.pt);
  if (o.L !== null) g += limb([LS, le, LH], 56, NAVY) + hand(LH[0], LH[1], o.La);
  g += E(-140, 88, 36, 34, NAVY, 0) + E(140, 88, 36, 34, NAVY, 0);
  return G(x, y + br, s, g);
}
function office(t) {   // أوضة شغل: شباك، نبتة، مكتب
  var s = '<rect x="-600" y="-600" width="1840" height="2400" fill="#dfe3d3"/><rect x="-600" y="-600" width="1840" height="2400" fill="url(#grid)" opacity=".5"/>';
  s += R(40, 60, 210, 250, "#bcd6df", 4, 6) + fillP("M44 230 Q110 190 170 226 T246 214 V306 H44 Z", "#9db58a") + G(wrap(t * 14, 60, 230), 120, .5, E(0, 0, 40, 16, "#fff", 0)) + line(145, 60, 145, 310, INK, 4) + line(40, 185, 250, 185, INK, 4);
  s += R(430, 150, 180, 14, WOOD, 3, 3) + R(446, 78, 24, 72, ORANGE, 3, 2) + R(470, 90, 20, 60, OLIVE, 3, 2) + R(490, 70, 26, 80, BLUE, 3, 2) + G(560, 150, 1, shape("M-20 0 L-24 -34 H24 L20 0 Z", "#c8623f", false, 3) + pth("M0 -34 Q-26 -60 -34 -84 M0 -34 Q4 -70 0 -96 M0 -34 Q24 -58 36 -78", OLIVE, 7));
  return s;
}
function deskF(y) { return '<rect x="-600" y="' + y + '" width="1840" height="900" fill="#b98656" stroke="' + INK + '" stroke-width="4"/><rect x="-600" y="' + y + '" width="1840" height="26" fill="#cfa06d" stroke="' + INK + '" stroke-width="3"/><path d="M-600 ' + (y + 110) + ' H1240 M-600 ' + (y + 210) + ' H1240" stroke="#9a6a3e" stroke-width="4"/>'; }
function laptop(x, y, s) { return G(x, y, s, shape("M-150 0 L-128 -170 H128 L150 0 Z", "#b9bcc0", false, 4) + circle(0, -86, 15, "#8f9398", false, 2) + R(-176, 0, 352, 18, "#8f9398", 4, 8)); }

// ── كهف المعدة: عالم 0..1300. الزور فوق عند x=200، والباب عند x=905، y=640..790 ──
var CAV = "M150 -500 L150 90 C50 130 22 280 34 500 C46 800 210 985 500 975 C720 968 800 850 905 790 L905 640 C800 668 742 560 760 400 C776 190 600 96 250 90 L250 -500 Z";
function cave(t, o, inner) {
  o = o || {}; var lv = o.lv == null ? 640 : o.lv, d = o.door || 0, s = '<rect x="-600" y="-600" width="2600" height="2400" fill="' + WALLR + '"/><rect x="-600" y="-600" width="2600" height="2400" fill="url(#hatch)"/>';
  s += shape("M905 640 C1000 610 1100 640 1500 640 V790 C1100 790 1000 820 905 790 Z", "#f3c9b6", false, 5);
  s += pth(CAV, WALLD, 44) + shape(CAV, FLESH, false, 5);
  var q = "", i;
  for (i = 0; i < 9; i++) { var x = 90 + i * 82, w = Math.sin(t * 1.4 + i) * 7; q += pth("M" + x + " " + f(150 + 40 * Math.abs(i - 3)) + " C" + f(x + 36 + w) + " 330 " + f(x - 34 + w) + " 520 " + f(x + 14) + " 1000", "#dd9688", 13, ' opacity=".65"'); }
  var wv = "M-100 1200 V" + f(lv); for (x = -100; x <= 1000; x += 20) wv += " L" + x + " " + f(lv + Math.sin(x / 46 + t * 3) * 7 + (o.spl ? o.spl * 34 * Math.sin((x - 200) / 26 - t * 14) * Math.exp(-Math.abs(x - 220) / 130) : 0)); wv += " V1200 Z";
  if (o.back) q += o.back;
  if (lv < 1000) { q += '<path d="' + wv + '" fill="' + (o.col || ACID) + '" stroke="' + (o.cold || ACIDD) + '" stroke-width="5" opacity=".88"/>'; for (i = 0; i < 16; i++) { var p = (t * (.25 + hash(i) * .3) + hash(i + 5)) % 1, by = lerp(985, lv + 14, p); q += '<circle cx="' + f(60 + hash(i + 2) * 760 + Math.sin(t * 3 + i) * 8) + '" cy="' + f(by) + '" r="' + f(5 + hash(i + 9) * 9) + '" fill="#fff" opacity=".35" stroke="' + INK + '" stroke-width="1.5"/>'; } }
  s += clipD(CAV, q + (inner || "")) + pth(CAV, INK, 5);
  // الباب: شفتين عضل
  var gap = 5 + d * 62, mid = 715, wob = Math.sin(t * 4) * 2;
  s += shape("M872 606 C880 590 940 590 948 606 L944 " + f(mid - gap - 14) + " Q910 " + f(mid - gap + 12 + wob) + " 876 " + f(mid - gap - 14) + " Z", "#b45a52", true, 5) + shape("M872 826 C880 842 940 842 948 826 L944 " + f(mid + gap + 14) + " Q910 " + f(mid + gap - 12 + wob) + " 876 " + f(mid + gap + 14) + " Z", "#b45a52", true, 5);
  return s + (o.front || "");
}
function exitSign(x, y, k, t) { k = pop(k); return k <= 0 ? "" : G(x, y, k, line(-50, -70, -50, -30, INK, 4) + line(50, -70, 50, -30, INK, 4) + R(-84, -34, 168, 66, OLIVE, 4, 10) + T("EXIT", 0, 15, 44, "#fff", 900), Math.sin(t * 2) * 3); }
function acidG(x, y, s, t, o) { o = o || {}; var g = shape("M0 -46 C18 -18 32 0 32 20 A32 32 0 0 1 -32 20 C-32 0 -18 -18 0 -46 Z", "#f3cf5e", false, 3.6); g += o.sad ? pth("M-14 14 q5 5 10 0 M4 14 q5 5 10 0 M-9 34 Q0 26 9 34", INK, 3.4) : pth("M-18 4 L-5 11 M18 4 L5 11", INK, 4) + circle(-9, 17, 4, INK, false, 0) + circle(9, 17, 4, INK, false, 0) + shape("M-12 27 H12 L8 36 L4 29 L0 37 L-4 29 L-8 36 Z", "#fff", false, 2); return G(x, y + Math.sin(t * 5 + x) * 6, s, g, Math.sin(t * 6 + x) * 6); }
function broom(x, y, s, rot) { var g = R(-7, -330, 14, 250, WOOD, 3.4, 6) + shape("M-34 -90 H34 L44 -56 H-44 Z", BLUE, false, 3.6) + shape("M-44 -56 H44 L74 40 Q0 58 -74 40 Z", "#e0b85c", false, 4); for (var i = -3; i < 4; i++) g += line(i * 12, -50, i * 20, 42, "#a97f2e", 3); return G(x, y, s, g, rot); }
function splash(x, y, u, s) { if (u <= 0 || u > .9) return ""; var g = ""; for (var i = 0; i < 11; i++) { var a = -Math.PI * (0.12 + .76 * i / 10), v = 330 + hash(i) * 170; g += op((.9 - u) * 3, G(x + Math.cos(a) * v * u, y + Math.sin(a) * v * u * 1.5 + 900 * u * u, .35 + hash(i + 4) * .45, dropS(0, 0, 1, "#f3cf5e"))); } return G(0, 0, s || 1, g); }

// ══════════════ المشاهد ══════════════
// 0: بيقرض ضفره والحتة بتنط في بقه
shot(0, camMove([320, 500, 1.02], [320, 500, 1.18]), function (u, d, t) {
  var bite = clamp((u - .1) / .3) * (1 - clamp((u - 1.35) / .35)), c0 = W(0, 8), p = clamp((u - .75) / .55), ate = u > 1.3, h = [lerp(-150, -18, ease(bite)), lerp(330, 0, ease(bite))];
  var s = office(t) + man(320, 440, 1.12, t, { R: h, pt: 1, Ra: bite > .5 ? 4 : 0, L: [140, 330], mouth: ate ? (u < 1.9 ? "oh" : "flat") : "open", mk: .7 + .3 * Math.sin(t * 16), look: u > 1.7 ? Math.sin(t * 2.4) : 0, lookY: u > 2 ? 1 : .4, worry: u > 1.7 });
  s += deskF(880) + laptop(320, 900, .9);
  if (u > .7 && !ate) { var x = lerp(320, 322, p) + Math.sin(p * 3.14) * 130, y = lerp(352, 360, p) - Math.sin(p * 3.14) * 190; s += nail(x, y, lerp(.55, .3, Math.max(0, p * 2 - 1)), t, { m: "wow", arm: 1, rot: p * 360 }); }
  if (u > .3 && u < .75) s += pth("M250 350 l-26 -16 M246 372 h-30 M392 350 l26 -16 M394 372 h30", ORANGE, 6);
  if (u > 1.5) { var g = (u - 1.5) / .7; if (g < 1.4) s += op(1, E(322, lerp(438, 560, clamp(g)), 19, 12, ORANGE, 3)); }
  return s + qm(180, 640, u - 2.3, t, 1) + qm(470, 600, u - 2.7, t, .75) + tag("Gulp!", 485, 300, u - 1.45, ORANGE, 38);
});
// 1: على اللسان من قدام
shot(1, camPush(320, 520, 1, 1.1), function (u, d, t) {
  var s = '<rect x="-600" y="-600" width="1840" height="2400" fill="' + SK + '"/><rect x="-600" y="-600" width="1840" height="2400" fill="url(#hatch)" opacity=".5"/>', op1 = "M40 470 C60 180 220 130 320 160 C420 130 580 180 600 470 C600 800 470 930 320 930 C170 930 40 800 40 470 Z", i, q = "";
  s += pth(op1, INK, 74) + pth(op1, "#c9665f", 66) + shape(op1, "#6d2430", false, 5);
  q += E(320, 420, 150, 170, "#3a1119", 0) + fillP("M60 330 Q320 90 580 330 Q500 250 420 268 Q360 280 344 330 Q336 392 320 392 Q304 392 296 330 Q280 280 220 268 Q140 250 60 330 Z", "#b9535a") + pth("M296 330 Q304 392 320 392 Q336 392 344 330", INK, 4);
  for (i = 0; i < 8; i++) { var x = 96 + i * 56, y = 236 - Math.sin((i + .5) / 8 * 3.14) * 62; q += R(x, y, 56, 84, "#fffaf0", 4, 14); }
  q += shape("M110 960 C60 640 200 520 320 548 C440 520 580 640 530 960 Z", "#e58a86", true, 5) + pth("M320 580 C316 680 324 780 320 930", "#c0625f", 6);
  for (i = 0; i < 7; i++) q += R(130 + i * 55, 862 + 0 * i, 55, 90, "#fffaf0", 4, 14);
  s += clipD(op1, q);
  var a = W(1, 2), b = W(1, 4), c = W(1, 6), sh = Math.sin(t * 24) * 2;
  s += nail(320 + sh, 640 + Math.sin(t * 2.4) * 5, 1.35, t, { m: "scared", look: u < b ? -1 : u < c ? 1 : 0, lookY: -1, arm: .5 + .3 * Math.sin(t * 8) });
  return s + tag("Melt?", 150, 330, u - a, ORANGE, 44) + tag("Get stuck?", 455, 420, u - b, BLUE, 40) + tag("Scratch?", 320, 210, u - c, "#a83b30", 46);
});
// 2: قطاع جنبي في الراس والرقبة، والمريء بيعصر
function headSide(t, yn) {
  var s = paper() + shape("M80 -200 C30 60 60 330 150 470 C160 600 110 700 60 800 V1400 H520 V820 C470 720 412 640 404 540 C450 530 492 500 494 440 C498 410 482 396 500 372 C514 354 500 340 486 332 C508 322 520 300 498 282 C492 262 500 254 530 250 C560 240 550 214 530 196 C496 150 480 110 486 60 C490 -20 470 -200 470 -200 Z", SK, true, 5);
  s += shape("M20 860 C60 800 110 770 140 760 C230 830 350 830 432 752 C500 770 560 800 620 860 V1500 H20 Z", NAVY, true, 5);
  var i; for (i = 0; i < 12; i++) s += R(150 + i * 1.5, 250 + i * 72, 66, 58, BONE, 3.6, 12) + shape("M150 " + (262 + i * 72) + " l-44 16 l44 14 Z", BONE, false, 3);
  s += shape("M480 120 C420 90 330 110 300 190 C296 226 330 240 480 238 C500 220 490 170 480 120 Z", "#eab0a4", false, 4) + pth("M460 150 Q400 134 350 170 M464 186 Q400 170 340 204", WALLR, 9);
  s += shape("M486 334 L486 316 C440 268 340 262 300 290 C286 330 274 380 272 440 L330 470 C400 450 470 430 486 350 Z", "#7a2f38", false, 4);
  s += shape("M480 246 H340 C300 250 288 290 282 326 C300 316 312 286 344 276 L482 280 Z", "#e7a99b", false, 4);
  s += shape("M466 372 C462 312 370 292 332 352 C318 398 330 440 372 448 C430 446 462 420 466 372 Z", "#df8480", true, 4) + R(466, 272, 17, 34, "#fffaf0", 3, 5) + R(466, 334, 17, 34, "#fffaf0", 3, 5);
  s += R(344, 470, 58, 900, "#cfe0e4", 4, 14); for (i = 0; i < 12; i++) s += R(340, 500 + i * 48, 66, 20, "#8fb3bd", 3, 9);
  s += shape("M340 478 C330 440 320 420 336 404 C352 420 356 450 360 478 Z", "#e7a99b", false, 3.6);
  // المريء
  var P = [], Q = [], y; for (y = 440; y <= 1300; y += 10) { var w = 15 + 34 * Math.exp(-Math.pow((y - yn) / 46, 2)) - 8 * Math.exp(-Math.pow((y - yn + 92) / 34, 2)); P.push([284 - w, y]); Q.push([284 + w, y]); }
  var body = poly(P) + " " + poly(Q.reverse()).replace("M", "L") + " Z"; s += pth(body, INK, 31) + pth(body, "#cf7a70", 23) + shape(body, "#f6d3c6", false, 3);
  return s;
}
shot(2, function (u, d) { var k = ease(clamp(u / (d * .8))); return [lerp(330, 310, k), lerp(440, 640, k), lerp(1.12, 1.04, k)]; }, function (u, d, t) {
  var yn = u < .75 ? lerp(330, 470, ease(u / .75)) : lerp(470, 860, clamp((u - .75) / (d - .75)) + .02 * Math.sin(u * 7)), xn = u < .75 ? lerp(400, 284, ease(u / .75)) : 284, s = headSide(t, yn), sq = W(2, 4);
  s += nail(xn, yn, .42, t, { m: u < .75 ? "wow" : "shut", nolegs: u > .5, arm: 1 });
  if (u > sq) { var k = 8 * Math.sin(t * 8); s += arrow(170 + k, yn - 78, 238 + k, yn - 70, ORANGE, 9) + arrow(398 - k, yn - 78, 330 - k, yn - 70, ORANGE, 9); }
  s += lab("Muscles squeeze", 185, yn - 170 < 420 ? 420 : yn - 170, 262, yn - 60, u - W(2, 3), ORANGE, 27);
  var kk = u - W(2, 9), pr = clamp((kk - .3) / 1.2), pr2 = pr * 100;
  s += inset(500, 700, 128, '<rect x="-150" y="-150" width="300" height="300" fill="#dfe9ea"/>' + G(0, -20, .82, pth("M0 78 V" + f(80 + pr2), INK, 36) + pth("M0 78 V" + f(80 + pr2), "#fff", 28) + pth("M-5 78 V" + f(80 + pr2), "#6fb2c4", 7) + R(-24, 46, 48, 34, "#e8e3d6", 4, 5) + shape("M-66 -130 H66 L" + f(56 - 26 * pr) + " -40 Q" + f(50 - 20 * pr) + " 0 26 46 H-26 Q" + f(-50 + 20 * pr) + " 0 " + f(-56 + 26 * pr) + " -40 Z", "#4f9aae", true, 4) + R(-72, -142, 144, 18, "#356f80", 4, 4) + T("MINT", 0, -50, 30, "#fff", 900)), kk);
  return s;
});
// 3: بيقع في المعدة
shot(3, camMove([320, 420, .98], [330, 560, 1.06]), function (u, d, t) {
  var h = W(3, 5) + .1, p = clamp((u - .15) / (h - .15)), y = lerp(-140, 650, p * p), a = u - h, yy = a > 0 ? 650 + 60 * Math.exp(-a * 3) * Math.sin(a * 9 + .3) : y;
  var inn = nail(210 + (a > 0 ? a * 40 : 0), yy - 10, .95, t, { m: a > .5 ? "scared" : "wow", arm: 1, rot: a > 0 ? Math.sin(t * 4) * 8 : p * 200 - 200 }) + splash(210, 640, a);
  return cave(t, { spl: a > 0 ? Math.exp(-a * 1.8) : 0, front: "" }, inn) + tag("SPLASH!", 430, 480, a - .05, BLUE, 50) + tag("Your stomach", 420, 240, u - W(3, 8), ORANGE, 38);
});
// 4: موس بيتآكل
shot(4, camPush(330, 560, 1.04, 1.16), function (u, d, t) {
  var e = clamp((u - W(4, 8)) / 1.6), i, y0 = 560, k = pop(u - .15);
  var body = "M-150 -62 H150 L158 -48 V48 L150 62 H-150 L-158 48 V-48 Z", g = shape(body, "#c5ccd1", true, 4) + fillP("M-150 -62 H150 L158 -48 H-158 Z M-150 62 H150 L158 48 H-158 Z", "#eef2f4") + shape("M-96 -9 H-60 A16 16 0 0 1 -30 -9 H30 A16 16 0 0 1 60 -9 H96 V9 H60 A16 16 0 0 1 30 9 H-30 A16 16 0 0 1 -60 9 H-96 Z", ACID, false, 3.4) + pth("M-150 -62 H150 M-150 62 H150", INK, 4);
  for (i = 0; i < 16; i++) { var top = i % 2, x = -150 + i * 20, r = e * (10 + 22 * hash(i)); if (r > 1) g += E(x, top ? -64 : 64, r, r, ACID, 0) + pth("M" + f(x - r * .9) + " " + (top ? -60 : 60) + " A" + f(r) + " " + f(r) + " 0 0 " + (top ? 0 : 1) + " " + f(x + r * .9) + " " + (top ? -60 : 60), "#9c5a2c", 5); }
  for (i = 0; i < 5; i++) if (e > .3) g += E(-110 + i * 55, (i % 2 ? 26 : -30), 9 * e, 6 * e, "#a8602f", 0);
  var fz = ""; for (i = 0; i < 18; i++) { var p = (t * .8 + hash(i)) % 1; fz += op(e * (1 - p), circle(150 + hash(i + 3) * 340, 720 - p * 150, 5 + 9 * hash(i + 1), "#fff3c8", false, 2)); }
  var inn = G(330, 740 + Math.sin(t * 3) * 8, k * 1.05, g, -8 + 3 * Math.sin(t * 2)) + fz + nail(190, 560 + Math.sin(t * 3) * 6, .7, t, { m: u > W(4, 8) ? "scared" : "wow", look: 1, lookY: 1, arm: .6 });
  return cave(t, { lv: 600 }, inn) + tag("Stomach acid", 350, 330, u - W(4, 1), ORANGE, 40) + lab("Razor blade", 400, 910, 380, 780, u - W(4, 10), BLUE, 34);
});
// 5: محاصر
shot(5, camPush(330, 600, 1, 1.16), function (u, d, t) {
  var k = ease(u / 1.4), i, inn = ""; for (i = 0; i < 8; i++) { var a = i / 8 * 6.283 + t * .35, r = lerp(420, 215, k); inn += acidG(330 + Math.cos(a) * r, 620 + Math.sin(a) * r * .95, 1.05, t); }
  inn += nail(330 + Math.sin(t * 30) * 3, 620, 1.05, t, { m: "scared", look: Math.sin(t * 4), arm: .7 });
  return cave(t, { lv: 420 }, inn) + bubble("Right…?", 330, 455, u - W(5, 8), 38);
});
// 6: لأ. بيطرى بس ما بيتكسرش
shot(6, camPush(330, 590, 1.14, 1.04), function (u, d, t) {
  var i, inn = "", b = u - W(6, 9), so = u > W(6, 3) ? 1 : 0; for (i = 0; i < 6; i++) { var side = i % 2 ? 1 : -1, hit = (t * 1.1 + i * .17) % 1, r = b < 0 ? 215 - 90 * Math.sin(hit * 3.14) : lerp(190, 270, ease(b / .8)), y = 520 + Math.floor(i / 2) * 110; inn += acidG(330 + side * r, y, .95, t, { sad: b > .3 }); }
  inn += (u > W(6, 12) - .1 ? '<circle cx="330" cy="620" r="190" fill="url(#glowW)"/>' : "") + nail(330, 630, 1.5, t, { m: u < .55 ? "scared" : b > 0 ? "happy" : "wow", soft: so, arm: b > .2 ? 1 : .2 });
  var s = cave(t, { lv: 420 }, inn), wr = u < 1.5 ? pop(u) * (1 - clamp((u - 1.2) / .25)) : 0;
  if (wr > 0) s += G(330, 330, wr, card(-150, -62, 300, 116, ORANGE) + T("WRONG!", 0, 20, 62, "#fff", 900), -5);
  return s + tag("A bit softer", 330, 330, u - W(6, 3) - .25, BLUE, 42) + tag("Still in one piece!", 330, 880, u - W(6, 13), OLIVE, 42);
});
// 7: سور سلك وأقفال
function padlock(x, y, s, sh, k) { return k <= 0 ? "" : G(x, y, s * pop(k), pth("M-18 -8 V-28 A18 18 0 0 1 18 -28 V-8", INK, 15) + pth("M-18 -8 V-28 A18 18 0 0 1 18 -28 V-8", "#aeb6bb", 8) + R(-31, -10, 62, 50, "#e2b23e", 4, 9) + circle(0, 10, 7, INK, false, 0) + line(0, 12, 0, 26, INK, 6), sh || 0); }
function fence(t, k) { var s = "", i, dx = 106; for (var r = 0; r < 2; r++) for (i = -2; i < 9; i++) { var d = "M" + (i * dx) + " -100", n; for (n = 0; n < 14; n++) d += " L" + ((i + ((n + 1) % 2 ? (r ? .5 : -.5) : 0)) * dx) + " " + (-100 + (n + 1) * 92); s += pth(d, INK, 19) + pth(d, r ? "#e3cda6" : "#f4e6c8", 12); } return s; }
var LK = [[159, 268], [371, 268], [530, 452], [265, 452], [106, 544], [424, 636], [212, 728], [530, 820]];
shot(7, function (u) { var k = ease((u - .3) / 1); return [320, 522, lerp(1.0, 1.08, k)]; }, function (u, d, t) {
  var z = ease((u - .35) / .8), s = paper() + '<rect x="-600" y="-600" width="1840" height="2400" fill="#cfdcd8"/>' + G(320, 522, lerp(.12, 1, z), G(-320, -522, 1, fence(t)));
  LK.forEach(function (q, i) { s += padlock(q[0], q[1], 1.05, Math.sin(t * 5 + i) * 5, u - W(7, 9) - i * .1); });
  if (z < 1) s += op(1 - z, '<rect x="-600" y="-600" width="1840" height="2400" fill="' + PAPER + '"/>') + (z < .95 ? op(1 - z * 1.1, nail(320, 520, lerp(2, 7, z), t, { m: "happy" })) : "");
  return s + tag("Keratin", 320, 160, u - W(7, 5), OLIVE, 56) + tag("Locked together", 320, 925, u - W(7, 9), ORANGE, 40);
});
// 8: ستيك بيتقطع، والمفتاح مش راكب
shot(8, camPush(320, 522, 1, 1.05), function (u, d, t) {
  var s = '<rect x="-600" y="-600" width="1840" height="1090" fill="#e9d9c0"/><rect x="-600" y="490" width="1840" height="1400" fill="#cfdcd8"/>', c = ease((u - W(8, 3)) / 1), i;
  s += E(320, 300, 270, 130, "#fbfaf2", 5) + E(320, 292, 212, 96, "#e8e4d6", 3);
  var stk = "M150 290 C150 210 260 190 330 210 C410 180 500 220 494 292 C490 360 400 380 330 362 C250 384 156 366 150 290 Z";
  for (i = 0; i < 4; i++) { var x0 = 140 + i * 92, off = (i - 1.5) * 26 * c; s += G(off, Math.abs(i - 1.5) * 4 * c, 1, '<g>' + clipD("M" + x0 + " 150 h92 v260 h-92 Z", shape(stk, "#a4543f", true, 5) + pth("M200 250 l60 90 M280 230 l70 110 M370 226 l60 100", "#6d3226", 8) + pth(stk, "#efc9a0", 7) + pth(stk, INK, 3)) + (c > .05 ? clipD(stk, pth("M" + x0 + " 180 v210 M" + (x0 + 92) + " 180 v210", INK, 6)) : "") + '</g>'); }
  if (u > W(8, 3) - .3 && c < 1) s += G(lerp(180, 460, c), 250 + Math.sin(t * 22) * 22, 1, shape("M-8 90 L-8 -60 Q10 -70 22 -40 L18 90 Z", "#d7dde0", false, 4) + R(-10, -170, 28, 112, "#5a4033", 4, 8), 8);
  s += check(545, 180, u - W(8, 6) - .2) + tag("Steak", 120, 130, u - W(8, 6), OLIVE, 36) + line(-600, 490, 1240, 490, INK, 5);
  var k0 = u - W(8, 9), try1 = clamp(k0 / .5), jig = k0 > .5 ? Math.sin(t * 26) * 7 * (u < W(8, 15) ? 1 : .3) : 0;
  s += padlock(420, 740, 4, k0 > .5 ? jig * .3 : 0, u - .1);
  s += G(lerp(-120, 236, ease(try1)) + jig, 790, 1, circle(-120, 0, 52, "#c4532c", true, 5) + circle(-134, 0, 20, "#cfdcd8", false, 4) + shape("M-70 -13 H92 V13 H76 V40 H54 V13 H36 V54 H12 V13 H-70 Z", "#c4532c", true, 5));
  return s + crossMark(300, 640, 1.3, u - W(8, 12)) + tag("Wrong key!", 320, 965, u - W(8, 12), ORANGE, 46);
});
// 9: يرقة العتة والبلوفر
shot(9, camMove([320, 520, 1.12], [320, 540, 1]), function (u, d, t) {
  var s = '<rect x="-600" y="-600" width="1840" height="2400" fill="#8a5d3b"/>', i, j; for (i = -3; i < 9; i++) s += line(i * 120, -600, i * 120, 1700, "#6e472a", 5);
  s += R(-600, 96, 1840, 20, "#c9ccd0", 4) + pth("M320 106 V70 a22 22 0 1 1 22 22 M320 110 L150 214 H490 Z", INK, 9);
  var sw = "M232 190 Q320 250 408 190 L520 236 C580 300 610 560 616 760 L520 780 L486 480 V880 H154 V480 L120 780 L24 760 C30 560 60 300 120 236 Z", q = "";
  for (j = 0; j < 24; j++) for (i = 0; i < 22; i++) q += pth("M" + (10 + i * 29) + " " + (190 + j * 30) + " l11 13 l11 -13", "#3f7f86", 5);
  s += shape(sw, "#5aa3a8", false, 6) + clipD(sw, q + '<rect x="0" y="420" width="640" height="64" fill="#f1e3c4" opacity=".95"/>' + pth("M0 452 l32 -20 l32 20 l32 -20 l32 20 l32 -20 l32 20 l32 -20 l32 20 l32 -20 l32 20 l32 -20 l32 20 l32 -20 l32 20 l32 -20 l32 20 l32 -20 l32 20 l32 -20 l32 20", ORANGE, 8) + R(150, 838, 340, 50, "#3f7f86", 4)) + pth(sw, INK, 6) + pth("M232 190 Q320 250 408 190", INK, 24) + pth("M232 190 Q320 250 408 190", "#3f7f86", 15);
  [[250, 560, 46], [400, 690, 56], [210, 770, 38]].forEach(function (h, i) { var k = pop(u - W(9, 8) - i * .32) * h[2]; if (k > 1) { var P = []; for (var a = 0; a < 12; a++) { var rr = k * (.82 + .3 * hash(a + i * 9)); P.push([h[0] + Math.cos(a / 12 * 6.283) * rr, h[1] + Math.sin(a / 12 * 6.283) * rr]); } s += shape(smooth(P.concat([P[0]])) + " Z", "#5b3c25", false, 4) + pth("M" + f(h[0] - k) + " " + h[1] + " q-14 16 -4 30 M" + f(h[0] + k * .7) + " " + f(h[1] + k * .6) + " q16 10 10 28", "#3f7f86", 4); } });
  var k = pop(u - .75), cx = lerp(560, 330, ease((u - .75) / 1.6)), cy = 610, g = "";   // اليرقة: حلقات وراس بني
  for (i = 6; i >= 0; i--) { var bx = 46 + i * 38, by = -14 * Math.abs(Math.sin(t * 5 - i * .7)); g += line(bx, by + 26, bx - 4, 44, INK, 7) + circle(bx, by, 31 - i * 1.6, "#f6ecd2", true, 4); }
  g += circle(0, -4, 37, "#a8693a", false, 4.4) + E(-13, -12, 9, 11, "#fff", 2.4) + E(13, -12, 9, 11, "#fff", 2.4) + circle(-15, -11, 5, INK, false, 0) + circle(11, -11, 5, INK, false, 0) + E(-4, 13, 11, 4 + 6 * Math.abs(Math.sin(t * 13)), "#5a1f1a", 3);
  if (k > 0) s += G(cx, cy, k * 1.05, g);
  if (u > 1.9) for (i = 0; i < 6; i++) { var p = (t * 1.6 + i / 6) % 1; s += op(1 - p, circle(cx - 10 - p * 50 * hash(i), cy + 20 + p * 70, 5, "#5aa3a8", false, 1.5)); }
  return s + tag("Moth larva", 320, 300, u - W(9, 6), OLIVE, 46) + G(520, 960, pop(u - 2.3), G(-60, 0, .8, circle(0, 0, 40, OLIVE, true, 5) + circle(-8, 0, 15, "#8a5d3b", false, 4) + shape("M38 -10 H150 V10 H138 V34 H118 V10 H104 V28 H86 V10 H38 Z", OLIVE, false, 4))) + tag("Has the key!", 260, 960, u - 2.3, OLIVE, 36);
});
// 10: العشا بيبقى شوربة
function food(i, x, y, s, rot) { var g = [
  shape("M-44 -18 L46 -8 Q56 0 46 8 L-44 18 Q-54 0 -44 -18 Z", "#e07b39", true, 4) + pth("M-48 0 l-24 -14 M-48 0 h-28 M-48 0 l-22 14", OLIVE, 7),
  circle(-18, -14, 22, "#7f9a4a", false, 4) + circle(16, -18, 24, "#7f9a4a", false, 4) + circle(0, -32, 22, "#8fab58", false, 4) + R(-11, -2, 22, 34, "#b7c98a", 4, 5),
  shape("M-40 -16 C-20 -36 34 -30 42 -4 C46 22 -10 34 -34 20 C-46 12 -48 -6 -40 -16 Z", "#a4543f", true, 4), 
  pth("M-46 0 q12 -26 24 0 t24 0 t24 0 t20 0", INK, 15) + pth("M-46 0 q12 -26 24 0 t24 0 t24 0 t20 0", "#f2d790", 9)][i % 4]; return G(x, y, s, g, rot); }
shot(10, camPush(380, 580, .98, 1.08), function (u, d, t) {
  var k = ease((u - 1) / (d - 1.2)), inn = "", i;
  for (i = 0; i < 10; i++) { var a = t * (.6 + k) + i * .628, r = 90 + (i % 3) * 75; inn += op(1 - k * .75, food(i, 400 + Math.cos(a) * r * 1.35, 780 + Math.sin(a) * r * .55, lerp(1, .3, k), t * 50 + i * 60)); }
  for (i = 0; i < 26; i++) { var b = t * 1.1 + i; inn += op(k, circle(400 + Math.cos(b) * (40 + i * 11), 790 + Math.sin(b) * (20 + i * 5.4), 5 + 6 * hash(i), ["#e07b39", "#7f9a4a", "#a4543f"][i % 3], false, 1.6)); }
  var nx = 350 + Math.sin(t * .8) * 60, ny = 600 + Math.sin(t * 3) * 8;
  inn += G(nx, ny + 30, 1, E(0, 0, 118, 32, ORANGE, 5) + clipD("M-115 0 A115 29 0 0 0 115 0 A115 29 0 0 0 -115 0 Z", pth("M-74 -30 L-66 30 M0 -34 V34 M74 -30 L66 30", "#fff", 20)) + E(0, -4, 70, 14, "#d99a52", 4)) + nail(nx, ny - 14, .95, t, { m: "cool", nolegs: 1, arm: .5 });
  return cave(t, { lv: 630, col: k > .5 ? "#d99a52" : "#e2a94e", cold: "#9c6428" }, inn) + tag("Dinner soup", 400, 920, u - W(10, 10), ORANGE, 42);
});
// 11: المخرج
shot(11, camMove([420, 590, 1.02], [690, 640, 1.1]), function (u, d, t) {
  var x = lerp(420, 690, ease(u / 1.6));
  return cave(t, { lv: 720, col: "#d99a52", cold: "#9c6428" }, nail(x, 670 + Math.sin(t * 3) * 7, .95, t, { m: u > W(11, 7) ? "wow" : "happy", look: 1, arm: u > W(11, 7) ? .8 : .3, walk: u < 1.6 })) + exitSign(870, 540, u - W(11, 8) + .1, t);
});
// 12: الباب بيعدي الفتافيت بس
shot(12, camMove([680, 640, 1.08], [800, 690, 1.28]), function (u, d, t) {
  var k = u - W(12, 11), i, bits = "", bump = Math.max(0, Math.sin(t * 5)), nx = 722 + bump * 34;
  if (k > -.2) for (i = 0; i < 16; i++) { var p = (t * .42 + i / 16) % 1, x = lerp(700, 1130, p), y = lerp(780 + 50 * hash(i), 715 + 24 * (hash(i + 2) - .5), clamp(p * 2.2)) + (p > .55 ? Math.sin(p * 20 + i) * 16 : 0); bits += circle(x, y, 7 + 4 * hash(i), ["#e07b39", "#7f9a4a", "#a4543f", "#f2d790"][i % 4], false, 2.4); }
  var s = cave(t, { lv: 740, col: "#d99a52", cold: "#9c6428", door: .16 + .05 * Math.sin(t * 5) }, nail(k > 0 ? nx : 680, 700, .95, t, { m: k > 0 ? "shut" : "happy", look: 1, arm: .7, rot: k > 0 ? bump * 10 : 0 })) + bits + exitSign(910, 535, 9, t);
  if (k > 0 && bump > .85) s += pth("M822 668 l14 -20 M834 700 h22 M800 650 l4 -20", ORANGE, 6);
  return s + lab("Pylorus", 720, 890, 895, 790, u - W(12, 4), BLUE, 30) + tag("Tiny bits only", 850, 440, k, OLIVE, 30);
});
// 13: مستني لحد ما تفضى
shot(13, camMove([720, 660, 1.1], [640, 640, 1]), function (u, d, t) {
  var k = ease(u / (d - .3)), a = u * 200, s = cave(t, { lv: lerp(740, 1010, k), col: "#d99a52", cold: "#9c6428" }, nail(730, 745, .95, t, { m: u > 1.5 ? "shut" : "sad", look: 1, nolegs: 0, arm: 0 })) + exitSign(870, 540, 9, t);
  s += G(530, 440, pop(u - .2) * 1.05, circle(0, 0, 86, "#fbfaf2", false, 6) + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(function (i) { return G(0, 0, 1, line(0, -72, 0, -62, INK, 5), i * 30); }).join("") + G(0, 0, 1, line(0, 0, 0, -40, INK, 9), a / 6) + G(0, 0, 1, line(0, 0, 0, -60, ORANGE, 6), a * 2) + circle(0, 0, 8, INK, false, 0));
  return s + (u > 1.5 ? zzz(745, 670, t, 1, BLUE) : "") + tag("Empty", 520, 860, u - W(13, 10), ORANGE, 44);
});
// 14: موجة الكنس
shot(14, camMove([480, 620, .95], [680, 660, 1.08]), function (u, d, t) {
  var g = clamp((u - W(14, 3) + .2) / (d - W(14, 3) - .1)), x = lerp(40, 660, ease(g)), y = 850 + 60 * Math.sin(clamp((x - 60) / 700) * 3.14), inn = "", i;
  inn += fillP("M" + f(x - 520) + " 0 H" + f(x - 60) + " C" + f(x + 30) + " 300 " + f(x + 30) + " 700 " + f(x - 40) + " 1200 H" + f(x - 520) + " Z", "#d98476", .75) + pth("M" + f(x - 60) + " 0 C" + f(x + 30) + " 300 " + f(x + 30) + " 700 " + f(x - 40) + " 1200", WALLD, 12);
  for (i = 0; i < 9; i++) { var bx = Math.max(150 + i * 68, x + 90 + hash(i) * 90), pushed = bx > 151 + i * 68; inn += food(i, Math.min(bx, 850), 900 - (bx > 600 ? (bx - 600) * .55 : 0) + (pushed ? Math.sin(t * 14 + i) * 10 : 0), .55, pushed ? t * 200 : i * 40); }
  var nx = Math.max(560, x + 150); inn += nail(Math.min(nx, 800), nx > 600 ? 790 - (Math.min(nx, 800) - 600) * .3 : 800, .9, t, { m: g > .3 ? "scared" : "wow", look: -1, arm: .9, walk: g > .3 });
  inn += broom(x + 40, y + 20, 1.35, 10 + Math.sin(t * 12) * 9);
  for (i = 0; i < 6; i++) { var p = (t * 1.7 + i / 6) % 1; inn += op((1 - p) * .8, circle(x + 90 + p * 90, y + 40 - p * 70 * hash(i), 8 + p * 12, "#f7e2d2", false, 0)); }
  return cave(t, { lv: 1100, door: .5 * ease((g - .5) * 2) }, inn) + exitSign(870, 540, 9, t) + tag("Clean-up wave", 600, 330, u - W(14, 3), ORANGE, 44);
});
// 15: زقزقة البطن
shot(15, camPush(320, 560, 1.02, 1.16), function (u, d, t) {
  var gr = u > W(15, 11), pre = u > W(15, 4), s = office(t), i;
  s += man(320, 400, 1.12, t, { R: [-70, 300], L: [96, 318], La: 90, Ra: -90, mouth: gr ? "oh" : "flat", lookY: 1, worry: 1, belly: pre });
  if (pre) for (i = 0; i < 3; i++) { var p = (t * 1.1 + i / 3) % 1; [-1, 1].forEach(function (q) { s += op(1 - p, pth("M" + f(320 + q * (150 + p * 110)) + " " + f(690 - 30 - p * 30) + " q" + f(q * 24) + " " + f(30 + p * 30) + " 0 " + f(60 + p * 60), ORANGE, 9)); }); }
  return s + (gr ? G(320 + Math.sin(t * 40) * 4, 930, pop(u - W(15, 11)), card(-190, -62, 380, 116, ORANGE) + T("GRRROWL!", 0, 20, 62, "#fff", 900), -4) : "") + tag("Hear that?", 470, 385, u - W(15, 4), BLUE, 32);
});
// 16: 20 قدم أمعاء
var COIL = (function () { var P = [[-80, 170], [120, 170]], r = 0, y = 230; for (r = 0; r < 6; r++) { var L0 = r % 2 ? 110 : 530, L1 = r % 2 ? 530 : 110; P.push([lerp(L1, L0, .3), y + r * 118 - 60], [lerp(L1, L0, .75), y + r * 118 - 62], [L0 + (r % 2 ? -34 : 34), y + r * 118]); } P.push([320, 885], [140, 890], [100, 960], [110, 1200]); return P; })();
var COILS = (function () { var o = []; for (var i = 0; i < COIL.length - 1; i++) { var a = COIL[Math.max(0, i - 1)], b = COIL[i], c = COIL[i + 1], d = COIL[Math.min(COIL.length - 1, i + 2)]; for (var k = 0; k < 12; k++) { var q = k / 12, w = 1 - q, c1 = [b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6], c2 = [c[0] - (d[0] - b[0]) / 6, c[1] - (d[1] - b[1]) / 6]; o.push([0, 1].map(function (n) { return w * w * w * b[n] + 3 * w * w * q * c1[n] + 3 * w * q * q * c2[n] + q * q * q * c[n]; })); } } return o; })();
shot(16, camPush(320, 522, 1.12, 1), function (u, d, t) {
  var s = '<rect x="-600" y="-600" width="1840" height="2400" fill="#f3d9c6"/><rect x="-600" y="-600" width="1840" height="2400" fill="url(#hatch)" opacity=".5"/>', D = smooth(COIL), p = lerp(.02, .9, Math.pow(clamp((u - .3) / (d - .3)), 1.15)), q = along(COILS, p), q2 = along(COILS, p + .015);
  s += pth(D, INK, 94) + pth(D, GUT, 86) + pth(D, "#f3c4b6", 52) + pth(D, WALLR, 86, ' stroke-dasharray="4 44" opacity=".35"');
  s += pth(D, ORANGE, 7, ' stroke-dasharray="' + "3 20" + '" opacity="' + f(clamp((u - 1.6) * 3) * .9) + '"');
  s += nail(q[0], q[1] - 6, .62, t, { m: "wow", arm: 1, nolegs: 1, rot: Math.max(-28, Math.min(28, (q2[1] - q[1]) * 2)) });
  if (u < 1.6) s += broom(lerp(-60, 70, ease(u / .7)) - 90 * clamp((u - 1) * 2), 190, .8, 14 + Math.sin(t * 14) * 8);
  return s + tag("20 feet long", 330, 935, u - W(16, 8), BLUE, 52) + tag("Small intestine", 400, 90, u - W(16, 11), ORANGE, 36);
});
// 17: زحليقة المخاط
shot(17, camPush(320, 540, 1.02, 1.1), function (u, d, t) {
  var s = '<rect x="-600" y="-600" width="1840" height="2400" fill="#f7dfd2"/>', i, sp = t * 230, sl = function (x) { return 640 + (x - 320) * .32 + Math.sin((x + sp) / 170) * 20; };
  var mk = function (dy) { var d2 = ""; for (var x = -80; x <= 720; x += 20) d2 += (d2 ? " L" : "M") + x + " " + f(sl(x) + dy); return d2; };
  var up = mk(-420); s += fillP(up + " V-600 H-80 Z", GUT) + pth(up, INK, 5);
  for (i = -1; i < 12; i++) { var vx = wrap(i * 70 - sp, -110, 730), vy = sl(vx) - 420; s += shape("M" + f(vx - 24) + " " + f(vy - 8) + " C" + f(vx - 26) + " " + f(vy + 78) + " " + f(vx + 26) + " " + f(vy + 78) + " " + f(vx + 24) + " " + f(vy + 4) + " Z", "#eeb0a2", true, 4); }
  for (i = -1; i < 12; i++) { vx = wrap(i * 70 - sp, -110, 730); vy = sl(vx) + 96; s += shape("M" + f(vx - 26) + " " + f(vy + 60) + " C" + f(vx - 26) + " " + f(vy - 64) + " " + f(vx + 26) + " " + f(vy - 64) + " " + f(vx + 26) + " " + f(vy + 60) + " Z", "#eeb0a2", true, 4); }
  var b = mk(140); s += fillP(b + " V1700 H-80 Z", GUT) + pth(b, INK, 5);
  var m1 = mk(8); s += '<path d="' + m1 + " L720 " + f(sl(720) + 112) + " " + mk(112).split(" L").reverse().map(function (q) { return "L" + q.replace("M", ""); }).join(" ") + ' Z" fill="#a9d3c4" opacity=".78"/>' + pth(m1, "#4f8f7d", 6) + pth(mk(22), "#fff", 7, ' stroke-dasharray="60 90" stroke-dashoffset="' + f(sp) + '" opacity=".8"');
  var x = 300 + Math.sin(t * 1.3) * 50, y = sl(x) - 42;
  for (i = 0; i < 4; i++) s += line(x - 150 - 26 * i, y - 60 + i * 28, x - 230 - 30 * i - 20 * Math.sin(t * 9 + i), y - 88 + i * 28, INK, 5);
  s += nail(x, y - 14, 1.25, t, { m: "cool", arm: 1, rot: 18, nolegs: 1 });
  return s + tag("Slippery mucus", 320, 900, u - W(17, 4), "#3f7f6d", 44) + tag("Wheee!", 440, 330, u - W(17, 12), ORANGE, 46);
});
// 18: يومين وبعدين يخرج زي الدرة
function corn(x, y, s, t, o) { o = o || {}; var g = pth("M-20 52 v34 h-12 M20 52 v34 h12", INK, 6) + pth("M-46 10 q-34 4 -40 34 M46 10 q34 " + (o.up ? "-10 44 -44" : "4 40 34"), INK, 6) + shape("M0 -66 C44 -62 62 -10 54 30 C46 66 -46 66 -54 30 C-62 -10 -44 -62 0 -66 Z", "#f2c53d", false, 4.4) + shape("M-34 46 Q0 24 34 46 Q20 60 0 60 Q-20 60 -34 46 Z", "#fbeebb", false, 3) + E(-18, -14, 9, 11, "#fff", 2.4) + E(18, -14, 9, 11, "#fff", 2.4) + circle(-16, -13, 5, INK, false, 0) + circle(20, -13, 5, INK, false, 0) + pth("M-11 10 Q0 22 11 10", INK, 4); return G(x, y + Math.abs(Math.sin(t * 6)) * -10, s, g); }
function suitcase(x, y, s, col) { return G(x, y, s, pth("M-16 -34 V-50 H16 V-34", INK, 7) + R(-46, -34, 92, 66, col, 4, 9) + line(-24, -34, -24, 32, INK, 3) + line(24, -34, 24, 32, INK, 3)); }
shot(18, camPush(320, 522, 1, 1.07), function (u, d, t) {
  var s = '<rect x="-600" y="-600" width="1840" height="2400" fill="#cfe0e0"/>', i, j, a = W(18, 7);
  for (i = -4; i < 14; i++) s += line(i * 80, -600, i * 80, 760, "#b3cbcc", 3); for (j = -6; j < 10; j++) s += line(-600, j * 80, 1240, j * 80, "#b3cbcc", 3);
  s += '<rect x="-600" y="760" width="1840" height="1000" fill="#a9b8b2" stroke="' + INK + '" stroke-width="5"/>';
  s += G(505, 780, 1.05, R(-60, -330, 150, 150, "#fbfaf2", 5, 12) + R(-14, -346, 40, 16, STEEL, 4, 6) + shape("M-130 -180 H86 C90 -90 40 -60 20 -50 L36 10 H-60 L-50 -44 C-110 -70 -130 -120 -130 -180 Z", "#fbfaf2", true, 5) + R(-142, -198, 236, 22, "#e8e3d6", 5, 10));
  var day = u < W(18, 3) ? 1 : u < W(18, 5) ? 2 : 3, fl = Math.min(Math.abs(u - W(18, 3)), Math.abs(u - W(18, 5))), ky = u > a + .2 ? lerp(300, 200, ease((u - a - .2) / .5)) : 300;
  s += sc(180, ky, .95, .95 * clamp(.2 + fl * 6), card(-110, -120, 220, 230, "#fff") + R(-110, -120, 220, 62, ORANGE, 4, 12) + T("DAY", 0, -76, 38, "#fff", 900) + T(day === 3 ? "3+" : String(day), 0, 72, 110, INK, 900));
  var x = lerp(-260, 0, ease((u - a + .3) / .9)), k = u > a - .3;
  if (k) s += nail(166 + x, 850, 1.15, t, { m: "happy", walk: x < -4, arm: .1, look: 1 }) + suitcase(262 + x, 900, 1, BLUE) + corn(390 + x * 1.3, 850, 1.1, t, { up: u > W(18, 13) }) + suitcase(490 + x * 1.3, 910, .9, OLIVE);
  return s + tag("Corn", 390, 720, u - W(18, 12), "#a87a12", 36) + tag("Still in one piece", 320, 960, u - W(18, 15), OLIVE, 34);
});
// 19: الجسم ولا حس
shot(19, camPush(320, 520, 1.14, 1), function (u, d, t) {
  var ty = Math.sin(t * 14) * 8, s = office(t) + man(320, 440, 1.12, t, { R: [-96, 356 + ty], L: [96, 356 - ty], mouth: "smile", lookY: 1, eyes: u > W(19, 6) && u < W(19, 6) + .5 ? "shut" : "" }) + deskF(880) + laptop(320, 900, .9);
  s += G(120, 960, 1, R(-30, -46, 60, 66, "#fbfaf2", 4, 8) + pth("M30 -30 q30 0 30 20 t-30 18", INK, 6));
  return s + G(530, 560, pop(u - .3), circle(0, 0, 88, FLESH, false, 6) + nail(0, 10, .72, t, { m: "happy", arm: .9, wave: 1, nolegs: 1 })) + tag("One tiny piece", 455, 690, u - W(19, 2), ORANGE, 28) + check(530, 330, u - W(19, 6)) + tag("Barely notices", 380, 985, u - W(19, 6), OLIVE, 44);
});
// 20: إمتى تروح للدكتور
function doctor(x, y, s, t) { var g = shape("M-40 -8 C-120 6 -170 30 -180 90 L-186 460 H186 L180 90 C170 30 120 6 40 -8 Z", "#fbfaf2", true, 4) + shape("M-46 -8 L0 130 L46 -8 Z", "#7fb0a6", false, 4) + pth("M0 130 V460", INK, 3) + shape("M-28 -50 V-6 Q0 22 28 -6 V-50 Z", "#b98258", false, 3.4) + pth("M-52 -2 C-60 90 -30 130 -30 160 M52 -2 C60 80 60 120 60 150", "#37474f", 9) + circle(60, 164, 17, STEEL, false, 4); g += shape("M-74 -140 C-104 -60 -84 -10 -52 -6 L52 -6 C84 -10 104 -60 74 -140 Z", "#2b2320", false, 4) + shape("M-62 -150 C-62 -214 62 -214 62 -150 C62 -92 46 -44 0 -36 C-46 -44 -62 -92 -62 -150 Z", "#cf9a6c", false, 4) + shape("M-72 -122 C-92 -214 -40 -244 0 -240 C40 -244 92 -214 72 -122 C64 -170 40 -188 6 -196 C-30 -186 -64 -166 -72 -122 Z", "#2b2320", false, 4); [-25, 25].forEach(function (e) { g += E(e, -120, 9, 11, "#fff", 2.4) + circle(e, -119, 5, INK, false, 0) + '<circle cx="' + e + '" cy="-120" r="20" fill="none" stroke="' + INK + '" stroke-width="4"/>'; }); g += line(-5, -120, 5, -120, INK, 4) + pth("M-16 -76 Q0 -60 16 -76 M0 -108 q8 14 -2 18", INK, 4); return G(x, y + Math.sin(t * 2.2) * 3, s, g); }
shot(20, camPush(320, 522, 1, 1.06), function (u, d, t) {
  var a = W(20, 10), b = W(20, 19), s = paper(), k = ease((u - a + .1) / .5), kb = ease((u - b + .1) / .45);
  s += '<circle cx="320" cy="' + f(lerp(520, 260, k)) + '" r="300" fill="url(#glowW)"/>';
  // ضفر صناعي كبير جنب حتة الضفر الصغيرة
  s += op(1 - kb, G(320, lerp(560, 250, k), lerp(1.25, .62, k), G(70, 0, 1, shape("M-72 190 C-84 40 -80 -120 0 -230 C80 -120 84 40 72 190 Q0 226 -72 190 Z", "#d9457c", true, 6) + pth("M-34 120 C-42 20 -36 -80 -6 -150", "#fff", 13, ' opacity=".75"') + sparkle(0, -40, t, .9, 4, 130), Math.sin(t * 2) * 4) + nail(-160, 130, .7, t, { m: "wow", look: 1, lookY: -1, arm: .8 })));
  s += op(1 - k, tag("Fake nail", 390, 905, u - W(20, 6), ORANGE, 42)) + op(1 - kb, G(530, lerp(210, 160, k), pop(u - W(20, 9)) * (1 + .05 * Math.sin(t * 9)), shape("M0 -66 L74 60 H-74 Z", "#f2c14e", false, 6) + T("!", 0, 46, 88, INK, 900)));
  var C = [["Trouble swallowing", W(20, 13)], ["Bad pain", W(20, 15)], ["Vomiting", W(20, 18)]], y0 = lerp(520, 80, kb), st = lerp(165, 92, kb), z = lerp(1, .6, kb);
  C.forEach(function (c, i) { var kk = pop(u - c[1]); if (kk > 0) s += G(320, y0 + i * st, kk * z, card(-255, -64, 510, 124, "#fff") + G(-190, 0, 1, circle(0, 0, 46, ["#f3c9b6", "#f2b8a0", "#d6dfa8"][i], false, 4) + (i === 0 ? pth("M-14 -26 V26 M14 -26 V26", WALLD, 9) + circle(0, -4, 12, ORANGE, false, 3) : i === 1 ? star(0, 0, 32, ORANGE, t * 40) : E(0, -8, 9, 9, INK, 0) + pth("M0 4 q-10 16 0 30 M-10 6 q-12 12 -8 24 M10 6 q12 12 8 24", OLIVE, 6))) + T(c[0], 55, 14, 38, ORANGE, 800)); });
  var dd = u - W(20, 19); if (dd > -.1) s += G(0, lerp(700, 0, ease((dd + .1) / .4)), 1, doctor(320, 660, 1.02, t)) + tag("See a doctor", 320, 962, dd - .12, OLIVE, 46);
  return s;
});
// 21: السنان بتتكسر وتتآكل
shot(21, camPush(320, 540, 1, 1.12), function (u, d, t) {
  var ch = W(21, 15), wr = W(21, 17), c = clamp((u - ch) / .5), w = ease((u - wr) / .7), bt = u < ch ? Math.abs(Math.sin(t * 7)) : 0, s = '<rect x="-600" y="-600" width="1840" height="2400" fill="#6d2430"/>', i;
  var up = "", lo = "";
  for (i = 0; i < 6; i++) { var x = 30 + i * 98, big = i === 2 || i === 3, h = (big ? 260 : 210) - w * 46, yb = 210 + h, D = "M" + x + " 180 H" + (x + 94) + " V" + f(yb - 22) + " Q" + (x + 92) + " " + f(yb) + " " + (x + 72) + " " + f(yb); D += i === 3 && c > 0 ? " L" + (x + 50) + " " + f(yb - 4) + " L" + (x + 36) + " " + f(yb - 34) + " L" + (x + 18) + " " + f(yb - 40) + " L" + x + " " + f(yb - 70) : " H" + (x + 20) + " Q" + (x + 2) + " " + f(yb) + " " + x + " " + f(yb - 22); up += shape(D + " Z", "#fffaf0", false, 5) + pth("M" + (x + 20) + " 230 V" + f(yb - 70), "#fff", 9) + (w > 0 ? op(w, pth("M" + (x + 22) + " " + f(yb - 12) + " H" + (x + 72), "#d8b878", 10)) : ""); }
  s += up + shape("M-100 -300 H740 V200 Q690 262 640 204 Q590 268 542 206 Q470 276 420 206 Q370 276 322 206 Q270 276 226 206 Q170 266 128 206 Q80 262 30 206 L-100 210 Z", "#dc7f7c", true, 5);
  var ly = 800 - bt * 40; for (i = 0; i < 7; i++) lo += R(-14 + i * 96, ly, 90, 300, "#fffaf0", 5, 20); s += lo + shape("M-100 1500 V" + f(ly + 170) + " Q-20 " + f(ly + 110) + " 34 " + f(ly + 165) + " T226 " + f(ly + 165) + " T418 " + f(ly + 165) + " T610 " + f(ly + 165) + " T800 " + f(ly + 165) + " V1500 Z", "#dc7f7c", true, 5);
  // الصباع داخل من تحت على اليمين
  s += G(330, 505 + (u > ch ? ease((u - ch) / .5) * 90 : 0), 1, shape("M-62 700 L-66 60 C-66 -10 66 -10 66 60 L62 700 Z", SK, true, 5) + shape("M-46 92 C-52 10 -44 -14 0 -16 C44 -14 52 10 46 92 Q0 116 -46 92 Z", "#fbe0d6", false, 4.5) + fillP("M-44 4 C-30 -20 30 -20 44 4 C20 -6 -20 -6 -44 4 Z", NAILC) + pth("M-34 210 q34 14 68 0 M-34 232 q34 14 68 0", SKD, 5));
  if (c > 0) { var p = clamp((u - ch) / .9); s += G(330 - p * 150, 440 - 120 * Math.sin(p * 3.1) + p * 260, 1.5, shape("M-16 -18 L18 -10 L10 18 L-14 12 Z", "#fffaf0", false, 4), p * 500); if (c < 1) s += pth("M300 400 l-34 -24 M290 440 h-42 M360 380 l14 -40", ORANGE, 8); }
  return s + tag("Every day…", 320, 110, u < wr ? u - W(21, 6) : 0, BLUE, 42) + tag("Chip!", 150, 610, u - ch, ORANGE, 48) + tag("Worn down", 445, 535, u - wr, ORANGE, 36);
});
// 22: فرك أطراف الصوابع
function handOpen(col) { var g = ""; [[-92, -150, -14, 150], [-34, -186, -4, 176], [26, -180, 5, 168], [82, -140, 15, 134]].forEach(function (q) { g += G(q[0], -10, 1, shape("M-27 30 V" + (-q[3]) + " C-27 " + (-q[3] - 38) + " 27 " + (-q[3] - 38) + " 27 " + (-q[3]) + " V30 Z", SK, false, 4.4) + pth("M-14 -50 h28 M-14 " + (-q[3] + 48) + " h28", SKD, 4) + E(0, -q[3] + 2, 15, 18, "#f6b8a2", 0, ' opacity=".7"'), q[2]); }); g += shape("M-122 0 C-126 110 -96 190 -66 220 L-70 400 H74 L70 220 C104 190 118 90 112 -8 C60 -40 -60 -40 -122 0 Z", SK, true, 4.6) + shape("M96 130 C150 110 178 50 196 10 C210 -22 250 -4 240 30 C226 90 180 170 84 210 Z", SK, false, 4.6) + pth("M-90 60 C-40 40 30 50 90 20 M-80 110 C-30 90 20 100 60 80 M60 60 C20 110 10 160 20 210", SKD, 5); return g + fillP("M-68 60 C-30 44 30 54 58 44 L58 76 C20 84 -30 74 -68 90 Z", SK, 0); }
shot(22, camPush(320, 540, 1, 1.12), function (u, d, t) {
  var r = u - W(22, 7), s = '<rect x="-600" y="-600" width="1840" height="2400" fill="#dbe5d3"/><rect x="-600" y="-600" width="1840" height="2400" fill="url(#grid)" opacity=".5"/>', n = Math.floor(Math.max(0, r) / .62) % 4, i;
  s += '<circle cx="300" cy="520" r="330" fill="url(#glowW)"/>' + G(290, 640, 1.12, handOpen() + R(-88, 330, 180, 400, NAVY, 5, 10) + R(-96, 316, 196, 46, NAVYD, 5, 10));
  var F = [[152, 470], [240, 436], [338, 448], [432, 494]], cyc = Math.max(0, r) / .62, q = F[n], q1 = F[(n + 1) % 4], m = ease(((cyc % 1) - .72) / .28), px = lerp(q[0], q1[0], m), py = lerp(q[1], q1[1], m), en = ease((u - W(22, 7) + .55) / .5);
  if (r > 0) for (i = 0; i < 3; i++) { var p = (t * 1.2 + i / 3) % 1; s += op(1 - p, '<circle cx="' + f(px) + '" cy="' + f(py) + '" r="' + f(24 + p * 52) + '" fill="none" stroke="' + OLIVE + '" stroke-width="6"/>'); }
  var a = t * 11, fx = lerp(820, px + Math.cos(a) * 11, en), fy = lerp(200, py + Math.sin(a) * 9, en);
  s += G(fx, fy, 1, shape("M118 -330 L-26 -34 C-44 6 6 36 30 4 L100 -90 C150 -40 260 -80 330 -190 L420 -420 L240 -520 Z", SK, true, 5) + pth("M-22 -26 C-18 -44 18 -26 16 -8", SKD, 4) + pth("M100 -90 C80 -130 110 -160 140 -170 M160 -66 C140 -110 170 -140 200 -150 M230 -84 C210 -120 230 -150 260 -160", INK, 5) + shape("M225 -540 L440 -410 L640 -700 L420 -860 Z", NAVY, true, 5));
  if (u < W(22, 3) + .5) s += op(1 - clamp((u - W(22, 3) - .2) / .3), G(320, 180, pop(u - W(22, 2) + .3), shape("M-34 -82 H34 L82 -34 V34 L34 82 H-34 L-82 34 V-34 Z", "#c4392c", false, 6) + T("STOP", 0, 18, 50, "#fff", 900)));
  return s + tag("Rub gently instead", 320, 940, u - W(22, 8), OLIVE, 42);
});
// 23: بعد 6 أسابيع: نصهم تقريبًا
shot(23, camPush(320, 522, 1, 1.05), function (u, d, t) {
  var s = paper() + '<circle cx="320" cy="560" r="420" fill="url(#glowW)"/>', i, hf = W(23, 4), wk = Math.min(6, 1 + Math.floor(clamp(u / W(23, 2)) * 5.99)), C = ["#5b3a26", "#2b2320", "#c8914a", "#7d5a3c", "#8a8070"], S = [SK, "#cf9a6c", "#e8b48c", "#a8714a", SK], B = [BLUE, "#8e4a63", "#6b7d3c", "#c8623f", "#4f8f8a"];
  s += G(320, 170, pop(u + .15), card(-150, -96, 300, 186, "#fff") + R(-150, -96, 300, 54, ORANGE, 4, 12) + T("WEEK", 0, -56, 36, "#fff", 900) + T(String(wk), 0, 64, 104, INK, 900));
  for (i = 0; i < 10; i++) { var c = i % 5, row = Math.floor(i / 5), x = 80 + c * 120, y = 480 + row * 250, good = row === 0 && u > hf + c * .11, k = pop(u - .1 - i * .05), j = good ? Math.abs(Math.sin(t * 6 + c)) * -14 : 0;
    var g = shape("M-46 110 C-50 50 -30 40 0 40 C30 40 50 50 46 110 Z", good ? OLIVE : B[(i * 3) % 5], true, 4) + circle(0, 0, 40, S[(i + row * 2) % 5], false, 4) + shape("M-42 2 C-50 -50 50 -50 42 2 C30 -18 -20 -22 -42 2 Z", C[(i * 2 + row) % 5], false, 4) + circle(-13, 5, 4.4, INK, false, 0) + circle(13, 5, 4.4, INK, false, 0) + pth(good ? "M-13 17 Q0 31 13 17" : "M-9 21 H9", INK, 4);
    s += G(x, y + j, k, g) + (good ? G(x + 34, y - 52 + j, .5, check(0, 0, u - hf - c * .11)) : ""); }
  return s + tag("About half got better", 320, 945, u - hf - .3, OLIVE, 39) + (u > W(23, 9) ? sparkle(320, 540, t, 1, 7, 270) : "");
});
