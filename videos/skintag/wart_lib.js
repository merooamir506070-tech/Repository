// ══ رسومات «الثآليل الأخمصية»: soleF() باطن القدم، wartT/cornT/callT النتوءات من فوق، secW() قطاع الجلد، vir() الفيروس، wbcW() خلية مناعة، footSide() القدم من الجنب (من فيديو الكعب) ══
function closed(P) { var n = P.length, d = "M" + f(P[0][0]) + " " + f(P[0][1]), i; for (i = 0; i < n; i++) { var a = P[(i + n - 1) % n], b = P[i], c = P[(i + 1) % n], e = P[(i + 2) % n]; d += " C" + f(b[0] + (c[0] - a[0]) / 6) + " " + f(b[1] + (c[1] - a[1]) / 6) + " " + f(c[0] - (e[0] - b[0]) / 6) + " " + f(c[1] - (e[1] - b[1]) / 6) + " " + f(c[0]) + " " + f(c[1]); } return d + " Z"; }
var MUS = "#c9404a", MUSD = "#8f2530", TEN = "#f3ead6", NAIL = "#f4d3c4", OKG = "#6b8f3c", SKO = "#7d4a33", HOT = "#e0322e";
function hot(x, y, a, b, k) { return k <= 0 ? "" : '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f(a) + '" ry="' + f(b) + '" fill="url(#fHot)" opacity="' + f(clamp(k)) + '"/>'; }
function pd(P) { return P.map(function (q) { return f(q[0]) + " " + f(q[1]); }); }
function footGeo(h) {
  var a = Math.asin(clamp(h / 150)), c = Math.cos(a), n = Math.sin(a), r = function (x, y) { return [x * c - y * n, x * n + y * c]; }, A = r(-118, -70);
  return { r: r, A: A, a: a, L: function (x, y) { return [A[0] + x, A[1] + y]; } };
}
function footSide(x, y, s, h, t, o) {
  o = o || {}; var g = footGeo(h), r = g.r, L = g.L, H = 370, q = "", hk = clamp(h / 110), sh = o.shoe;
  var P = [L(38, -H), L(42, -290), L(40, -200), L(32, -96), L(29, -42), r(-58, -70), r(-14, -46), [22, -34], [48, -29], [66, -17], [64, -4], [34, 0], [0, 1], r(-40, -6), r(-74, -19), r(-112, -5), r(-146, 0), r(-170, -11), r(-175, -36), L(-39, -44), L(-44, -112), L(-72 - 8 * hk, -205 - 14 * hk), L(-78 - 8 * hk, -280), L(-52, -H)];
  var d = closed(P), cl = o.clear || 0, bk = "", fr = "", gy = 8;
  // الجزمة
  if (sh) {
    var fill = { pump: "url(#fBlk)", block: "url(#fRed)", low: "url(#fRed)", flat: "url(#fTan)" }[sh], tip = sh === "pump" || sh === "block" ? [116, 0] : [88, -8], tt = sh === "pump" || sh === "block" ? [70, -30] : [84, -34];
    var hb = r(-182, 2), hf = r(-128, 5), gx = r(-156, 0)[0], w = sh === "pump" ? 7 : sh === "flat" ? 26 : 25;
    if (h > 6) bk += '<path d="M' + pd([hb])[0] + ' C' + f(gx - w - 6) + ' ' + f(hb[1] + 30) + ' ' + f(gx - w) + ' ' + f(gy - 40) + ' ' + f(gx - w) + ' ' + gy + ' L' + f(gx + w) + ' ' + gy + ' C' + f(gx + w) + ' ' + f(gy - 40) + ' ' + f(gx + w + 8) + ' ' + f(hf[1] + 16) + ' ' + pd([hf])[0] + ' Z" fill="' + fill + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' + R(gx - w - 1, gy - 6, 2 * w + 2, 7, INK, 0, 2);
    var U = pd([r(-182, 4), r(-190, -30), r(-180, -66), r(-150, -34), r(-90, -24), r(-40, -30), [6, -48], [34, -46], tt, [tip[0], tip[1] - 6], tip, [60, gy], [0, gy], r(-60, -8), r(-110, 6)]);
    var ud = "M" + U[0] + " C" + U[1] + " " + U[1] + " " + U[2] + " C" + U[3] + " " + U[4] + " " + U[5] + " Q" + pd([r(-10, -44)])[0] + " " + U[6] + " C" + U[7] + " " + U[8] + " " + U[9] + " Q" + pd([[tip[0] + 6, tip[1] + 2]])[0] + " " + U[10] + " L" + U[11] + " L" + U[12] + " C" + U[13] + " " + U[14] + " " + U[0] + " Z";
    fr += op(1 - cl * 0.86, '<path d="' + ud + '" fill="' + fill + '"/>') + op(cl * 0.5, '<path d="' + ud + '" fill="#dceaf2"/>') + '<path d="' + ud + '" fill="none" stroke="' + INK + '" stroke-width="3.2" stroke-linejoin="round"/>';
    fr += op(1 - cl * 0.4, P_("M" + pd([[22, -38]])[0] + " Q" + pd([[60, -30]])[0] + " " + pd([[tip[0] - 22, tip[1] - 9]])[0], "#fff", 4, ' opacity=".55"') + P_("M" + pd([r(-178, -14)])[0] + " Q" + pd([r(-182, -36)])[0] + " " + pd([r(-174, -52)])[0], "#fff", 4, ' opacity=".45"'));
  }
  // الساق والقدم
  if (o.thigh) q += '<path d="' + closed([L(40, -H + 40), L(46, -H - 20), L(52, -H - 50), L(46, -H - 90), L(66, -H - 260), L(74, -H - 420), L(-86, -H - 420), L(-80, -H - 220), L(-54, -H - 70), L(-54, -H + 40)]) + '" fill="url(#fSk)" stroke="' + INK + '" stroke-width="3.4"/>';
  q += '<path d="' + d + '" fill="url(#fSk)" stroke="' + INK + '" stroke-width="3.4" stroke-linejoin="round"/>';
  if (o.thigh) q += '<path d="' + closed([L(37, -H + 60), L(43, -H - 20), L(49, -H - 50), L(43, -H - 80), L(-50, -H - 80), L(-51, -H + 60)]) + '" fill="url(#fSk)"/>' + P_("M" + pd([L(20, -H - 66)])[0] + " Q" + pd([L(4, -H - 42)])[0] + " " + pd([L(22, -H - 16)])[0], SKO, 2.4, ' opacity=".6"');
  var inn = "";
  inn += '<path d="' + smooth([L(24, -350), L(26, -200), L(18, -90)]) + '" stroke="#fff" stroke-width="10" fill="none" opacity=".28" stroke-linecap="round"/>';
  if (o.musc) {   // السمانة والوتر
    var mb = o.short == null ? hk : o.short, yb = lerp(-150, -196, mb), bl = lerp(0, 9, mb), hp = r(-168, -34);
    var tn = [L(-52, yb - 26), L(-46, yb + 30), L(-36, -52), hp];
    inn += op(o.musc, P_(smooth(tn), INK, 21) + P_(smooth(tn), TEN, 16) + P_(smooth(tn), "#cdbd9b", 2) + P_(smooth(tn.map(function (p) { return [p[0] + 5, p[1]]; })), "#cdbd9b", 1.6)
      + (o.ten ? P_(smooth(tn), HOT, 16, ' opacity="' + f(o.ten * (0.45 + 0.3 * Math.sin(t * 9))) + '"') : "")
      + '<path d="' + closed([L(-46, -H + 14), L(-26, -H + 34), L(-16 + bl, lerp(-H, yb, 0.36)), L(-18 + bl, lerp(-H, yb, 0.62)), L(-36, yb - 14), L(-50, yb + 6), L(-60, yb - 12), L(-80 - bl, lerp(-H, yb, 0.66)), L(-84 - bl, lerp(-H, yb, 0.4)), L(-70, -H + 36)]) + '" fill="url(#fMus)" stroke="' + INK + '" stroke-width="2.8"/>'
      + [-16, 0, 16].map(function (z) { return P_("M" + pd([L(-46 + z * 0.4, -H + 30)])[0] + " Q" + pd([L(-46 + z * 1.7, lerp(-H, yb, 0.5))])[0] + " " + pd([L(-48 + z * 0.4, yb - 12)])[0], MUSD, 2, ' opacity=".7"'); }).join(""));
  }
  if (o.ball) inn += hot(6, -8, 62, 34, o.ball) + hot(6, -6, 40, 20, o.ball);
  if (o.heel) inn += hot(r(-146, -6)[0], r(-146, -6)[1], 46, 30, o.heel);
  q += clipD(d, inn);
  // صوابع: ضفر وخط الصباع الكبير
  q += '<path d="M50 -28 Q66 -26 66 -15 Q54 -15 48 -22 Z" fill="' + NAIL + '" stroke="' + INK + '" stroke-width="1.8"/>' + P_("M28 -10 Q20 -18 26 -28", SKO, 2, ' opacity=".7"') + P_("M" + pd([r(-92, -72)])[0] + " q8 -10 16 -2", SKO, 2.2, ' opacity=".7"');
  if (o.hem !== 0 && !o.thigh) { var hx = L(-8, -H + 26), sw = 2 * Math.sin(t * 1.6); q += '<path d="M' + f(hx[0] - 74 + sw) + ' ' + f(hx[1]) + ' Q' + f(hx[0]) + ' ' + f(hx[1] + 18) + ' ' + f(hx[0] + 74 + sw) + ' ' + f(hx[1]) + ' L' + f(hx[0] + 82) + ' ' + f(hx[1] - 700) + ' H' + f(hx[0] - 82) + ' Z" fill="url(#fTr)" stroke="' + INK + '" stroke-width="3.2"/>' + P_("M" + f(hx[0] - 72 + sw) + " " + f(hx[1] - 16) + " q74 18 145 0", "#8a7650", 2.2) + P_("M" + f(hx[0] - 20) + " " + f(hx[1] - 10) + " V" + f(hx[1] - 600), "#a18a60", 2.4); }
  return G(x, y, s, bk + q + fr);
}
KNIT = "#5d7d5a"; KNITD = "#43603f"; CURLH = "#2b2523"; CURLL = "#5a4d48";   // راجل جديد: شعر أسود وسويتر زيتوني
var WY = "#e9cf8c", WYD = "#c79a4e", VIO = "#8a4fae", VIOD = "#5b2d7a", GLV = "#5b9ccf", GLVD = "#3b76a8", CLOT = "#24100e", TILW = "#7f98a3";
// ── فيروس HPV ──
function vir(x, y, s, r) { var g = "", i; for (i = 0; i < 10; i++) { var a = i / 10 * 6.283; g += circle(Math.cos(a) * 21, Math.sin(a) * 21, 6.4, "#b583d3", false, 2.2); } g += circle(0, 0, 20, VIO, false, 2.6); [[0, 0], [-10, -5], [9, -7], [-5, 10], [8, 8], [0, -13]].forEach(function (q) { g += circle(q[0], q[1], 4.6, "#b583d3", false, 1.2); }); return G(x, y, s, g, r || 0); }
function wbcW(x, y, s, t, i) { var P = [], k; for (k = 0; k < 9; k++) { var a = k / 9 * 6.283, r = 36 + 5 * Math.sin(t * 4 + k * 2.1 + (i || 0)); P.push([Math.cos(a) * r, Math.sin(a) * r]); } return G(x, y, s, '<path d="' + closed(P) + '" fill="#f4faff" stroke="' + INK + '" stroke-width="3"/>' + shape("M-20 -4 C-20 -22 4 -22 4 -8 C14 -20 28 -4 16 8 C8 20 -4 14 -4 6 C-14 14 -24 6 -20 -4 Z", "#8fa9dc", false, 2.2)); }
// ── النتوءات من فوق (نص قطرها حوالي 60) ──
function lobe(r, n, am, sd) { var P = [], i; for (i = 0; i < n; i++) { var a = i / n * 6.283; P.push([Math.cos(a) * (r + am * Math.sin(i * 2.4 + sd)), Math.sin(a) * (r + am * Math.cos(i * 1.7 + sd))]); } return closed(P); }
var WDOT = [[-20, -14], [8, -24], [26, -2], [-4, 4], [-28, 14], [14, 20], [-8, 28], [34, -22], [-12, -34]];
function wartT(x, y, s, t, o) {
  o = o || {}; var g = "", i, d = lobe(60, 14, 4, 1), n = o.dots == null ? 9 : o.dots;
  g += '<path d="' + lobe(74, 14, 4, 1) + '" fill="#d98f6c" opacity=".75"/>' + shape(d, WY, false, 3.6);
  for (i = 0; i < 46; i++) { var a = i * 2.4, r = 8.2 * Math.sqrt(i); g += circle(Math.cos(a) * r * 0.98, Math.sin(a) * r * 0.98, 7.6 + 2 * hash(i), i % 3 ? "#f3e0a8" : "#e2bd72", false, 1.3).replace('stroke="' + INK + '"', 'stroke="' + WYD + '"'); }
  for (i = 0; i < WDOT.length; i++) { var k = pop((n - i) * 1); if (k > 0) g += circle(WDOT[i][0], WDOT[i][1], 5.4 * k, CLOT, false, 0) + circle(WDOT[i][0] - 1.6, WDOT[i][1] - 1.8, 1.3 * k, "#b0645a", false, 0); }
  if (o.cold) g += '<path d="' + d + '" fill="#eef8ff" opacity="' + f(0.85 * o.cold) + '"/>';
  return G(x, y, s, g + (o.over || ""));
}
function cornT(x, y, s) { return G(x, y, s, circle(0, 0, 50, "#e3a57e", false, 0).replace("/>", ' opacity=".8"/>') + shape(lobe(38, 10, 1.6, 2), "#f0d9a0", false, 3.4) + circle(0, 0, 25, "#e4c27a", false, 2) + circle(0, 0, 13, "#fbf0cc", false, 2.4) + P_("M-26 -14 q8 -14 22 -16", "#fff", 5)); }
function callT(x, y, s) { var g = '<path d="' + lobe(104, 12, 9, 3) + '" fill="#f0d49a" stroke="' + WYD + '" stroke-width="3" stroke-dasharray="10 8"/><path d="' + lobe(74, 12, 8, 5) + '" fill="#f6e3b4"/>', i; g += clipD(lobe(100, 12, 9, 3), [-4, -3, -2, -1, 0, 1, 2, 3, 4].map(function (i) { return P_("M-120 " + (i * 22) + " q60 -14 120 0 t120 0", "#d8a866", 3.4); }).join("")); return G(x, y, s, g); }
// ── باطن القدم: النقطة (0,0) = مكان النتوء على كورة القدم، الصباع الكبير يمين ──
var SOL = [[-172, -92], [-104, -140], [10, -160], [120, -164], [184, -112], [194, -20], [170, 90], [134, 210], [126, 330], [146, 440], [112, 540], [18, 578], [-78, 544], [-112, 446], [-122, 310], [-152, 170], [-190, 30]];
var TOS = [[116, -242, 74, 98, 4], [14, -250, 42, 80, -2], [-60, -222, 38, 70, -7], [-124, -178, 35, 60, -13], [-178, -122, 33, 50, -20]];
function toeP(T0) { var a = T0[2], b = T0[3]; return "M" + f(-a * 0.66) + " " + f(b * 1.2) + " C" + f(-a * 0.7) + " " + f(b * 0.5) + " " + f(-a * 1.08) + " " + f(b * 0.3) + " " + -a + " " + f(-b * 0.2) + " C" + f(-a * 0.94) + " " + f(-b * 1.08) + " " + f(a * 0.94) + " " + f(-b * 1.08) + " " + a + " " + f(-b * 0.2) + " C" + f(a * 1.08) + " " + f(b * 0.3) + " " + f(a * 0.7) + " " + f(b * 0.5) + " " + f(a * 0.66) + " " + f(b * 1.2) + " Z"; }
function soleF(x, y, s, t, o) {
  o = o || {}; var g = "", bd = closed(SOL), i, w = 1.6 * Math.sin(t * 2.2);
  if (o.leg !== 0) g += shape("M-90 300 C-220 330 -420 470 -900 640 L-900 1000 C-420 820 -200 640 -30 560 Z", "#dc9c78", true, 3.6);
  g += TOS.map(function (T0, i) { return '<g transform="translate(' + T0[0] + ' ' + T0[1] + ') rotate(' + f(T0[4] + w * (i % 2 ? 1 : -1) * 0.6) + ')"><path d="' + toeP(T0) + '" fill="#f0b793" stroke="' + INK + '" stroke-width="3.6"/>' + E(2, -T0[3] * 0.26, T0[2] * 0.68, T0[3] * 0.5, "#fad3b8", 0) + E(-T0[2] * 0.2, -T0[3] * 0.5, T0[2] * 0.24, T0[3] * 0.16, "#fff", 0, ' opacity=".5"') + '</g>'; }).join("");
  g += '<path d="' + bd + '" fill="url(#slG)" stroke="' + INK + '" stroke-width="3.6"/>' + clipD(bd, E(4, -60, 168, 104, "#fad3b8", 0) + E(14, 470, 100, 92, "#fad3b8", 0) + '<path d="M-190 40 C-60 130 -70 300 -112 420 L-300 420 V40 Z" fill="#d98f6c" opacity=".45"/><path d="M210 -160 C150 60 100 200 126 340 C140 420 150 480 60 590 H300 V-160 Z" fill="url(#hatch)" opacity=".8"/>'
    + P_("M-150 96 C-80 124 40 120 150 76 M-136 150 C-70 176 30 168 128 138 M-118 206 C-60 226 30 220 112 196 M-108 262 C-50 278 30 274 108 254 M-104 318 C-50 332 30 330 108 312 M-96 372 C-50 384 30 384 104 372", "#c97f5e", 3.4, ' opacity=".75"') + P_("M-168 -70 C-90 -112 20 -128 170 -128", "#c97f5e", 4, ' opacity=".7"'));
  if (o.red) g += glowC(0, 0, 120 + 12 * Math.sin(t * 8), "gR", o.red);
  g += (o.les == null ? wartT(0, 0, 0.72, t, o.w || {}) : o.les) + (o.over || "");
  return G(x, y, s, g, o.rot || 0);
}
function plainW(c) { return plainN(c) + '<defs><linearGradient id="slG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e2a07a"/><stop offset=".35" stop-color="#f3bf9d"/><stop offset=".8" stop-color="#f0b793"/><stop offset="1" stop-color="#d68e6a"/></linearGradient></defs>'; }
// ── سطح جلد القدم من قريب بخطوطه: dv 1 الخطوط بتلف حوالين (cx,cy) ──
function ridges(cx, cy, r, dv, col) { var g = "", i, x; for (i = -16; i <= 16; i++) { var y0 = i * 24 + 12, d = "", up = false; for (x = -420; x <= 420; x += 14) { var e = Math.exp(-x * x / (r * r * 1.5)), sg = y0 < 0 ? -1 : 1, ps = dv * sg * r * 0.92 * e * Math.exp(-Math.abs(y0) / (r * 1.5)), y = y0 + ps + 7 * Math.sin(x / 70 + i * 0.25); d += (up ? " L" : "M") + f(cx + x) + " " + f(cy + y); up = true; } g += P_(d, col || "#cf8b66", 5.4); } return g; }
// ── صباع: طرفه (0,0) وجسمه على +x. gl جوانتي ──
function fing(x, y, s, rot, gl, fl) { return G(x, y, s, '<g transform="scale(1 ' + (fl ? -1 : 1) + ')">' + shape("M0 6 C-10 -36 30 -66 110 -68 C250 -74 420 -84 1200 -96 L1200 92 C420 78 250 66 110 60 C40 56 6 40 0 6 Z", gl ? GLV : "url(#fgA)", false, 3.8) + (gl ? P_("M60 -40 C130 -52 220 -54 300 -56", "#b9dcf2", 8) + P_("M250 -60 q14 50 2 110 M276 -62 q14 52 2 112", GLVD, 4) : shape("M8 -20 C22 -48 56 -62 108 -62 C116 -48 114 -34 106 -26 C70 -26 36 -18 14 -4 C8 -8 6 -14 8 -20 Z", "url(#nlA)", false, 2.8) + P_("M250 -56 q14 48 2 100 M276 -58 q14 50 2 102", SK3, 4)) + '</g>', rot); }
function blade(x, y, s, rot) { return G(x, y, s, shape("M-96 -46 H96 L88 -28 V28 L96 46 H-96 L-88 28 V-28 Z", "#cfd9df", true, 3.6) + P_("M-94 -38 H94 M-94 38 H94", "#fff", 6) + shape("M-60 -7 H-20 A20 20 0 0 1 20 -7 H60 V7 H20 A20 20 0 0 1 -20 7 H-60 Z", "#5b656c", false, 3), rot); }
function magn(x, y, r, t) { return P_("M" + f(x + r * 0.72) + " " + f(y + r * 0.72) + " L" + f(x + r * 1.7) + " " + f(y + r * 1.7), INK, 34) + P_("M" + f(x + r * 0.74) + " " + f(y + r * 0.74) + " L" + f(x + r * 1.68) + " " + f(y + r * 1.68), "#8c5a3a", 25) + '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + r + '" fill="none" stroke="' + INK + '" stroke-width="22"/><circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + r + '" fill="none" stroke="#c3ccd2" stroke-width="13"/>' + P_("M" + f(x - r * 0.68) + " " + f(y - r * 0.3) + " q" + f(r * 0.14) + " " + f(-r * 0.36) + " " + f(r * 0.46) + " " + f(-r * 0.42), "#fff", 8, ' opacity=".8"'); }
function lens(x, y, r, inner, bg) { return '<circle cx="' + f(x + 5) + '" cy="' + f(y + 7) + '" r="' + f(r + 5) + '" fill="' + INK + '" opacity=".35"/>' + clipD("M" + f(x - r) + " " + f(y) + " a" + f(r) + " " + f(r) + " 0 1 0 " + f(2 * r) + " 0 a" + f(r) + " " + f(r) + " 0 1 0 " + f(-2 * r) + " 0 Z", (bg ? '<rect x="' + f(x - r) + '" y="' + f(y - r) + '" width="' + f(2 * r) + '" height="' + f(2 * r) + '" fill="' + bg + '"/>' : "") + inner) + '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="none" stroke="' + INK + '" stroke-width="15"/><circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="none" stroke="#f3d9b4" stroke-width="8"/>'; }
function patch(cx, cy, w, h) { return R(cx - w, cy - h, 2 * w, 2 * h, "#f3bf9d", 0); }
// ══ قطاع الجلد. السطح WS. o: type wart|corn|call|none، U بروز لبره، D نزول لجوه، w العرض، inf خلايا مصابة، ves أوعية طالعة، clot تجلط، crack شق، dead، cold، red، nerve ══
var WS = 480, WVX = [212, 250, 288, 326, 364, 402, 434];
function secG(o) {
  var ty = o.type || "wart", U = o.U || 0, D = o.D || 0, W = o.w || 160, core = o.core || 0;
  var bl = function (x) { return Math.exp(-Math.pow(Math.abs((x - 320) / W), ty === "call" ? 4 : 3.4)); };
  return { bl: bl, top: function (x) { return WS - U * bl(x) + (ty === "wart" ? (U + D > 10 ? 1 : 0) * 5 * Math.sin(x / 7.3) * bl(x) : 0); }, cor: function (x) { return WS + 46 + (ty === "wart" ? Math.min(30, D * 0.3) * bl(x) : ty === "call" ? D * 0.8 * bl(x) : 0) + core * 150 * Math.exp(-Math.pow((x - 320) / 40, 2)); }, bot: function (x) { return WS + 150 + D * bl(x) + 10 * Math.sin(x / 17) + core * 74 * Math.exp(-Math.pow((x - 320) / 74, 2)); } };
}
function ln(fn, a, b, st) { var d = "", x; for (x = a; x <= b; x += st || 8) d += (d ? " L" : "") + f(x) + " " + f(fn(x)); return d; }
function rl(fn, a, b) { var d = "", x; for (x = b; x >= a; x -= 8) d += " L" + f(x) + " " + f(fn(x)); return d; }
function secW(t, o) {
  o = o || {}; var q = secG(o), A = -260, B = 900, s = plainN(o.bg || "#dbe7ee"), g = "", i, j, x, inf = o.inf || 0, cl = o.clot || 0, wart = (o.type || "wart") === "wart" && (o.U || 0) + (o.D || 0) > 6;
  s += o.back || "";
  // الأدمة والدهون
  g += '<path d="M' + ln(q.bot, A, B) + ' V1700 H' + A + ' Z" fill="#df8570" stroke="' + INK + '" stroke-width="3"/>';
  for (i = 0; i < 40; i++) { x = -200 + (i * 137) % 1040; g += P_("M" + f(x) + " " + f(q.bot(x) + 46 + (i * 53) % 210) + " q14 -8 28 2", "#c4604e", 3.6); }
  g += '<path d="M' + A + ' 900 C0 886 200 914 420 900 S800 890 ' + B + ' 902 V1800 H' + A + ' Z" fill="#efcf86" stroke="' + INK + '" stroke-width="3"/>'; for (i = 0; i < 70; i++) g += circle(-170 + (i % 14) * 70 + (Math.floor(i / 14) % 2) * 35, 940 + Math.floor(i / 14) * 54, 33, "#f7e0a4", false, 2.2);
  var V = function (y, c, l, ph) { var p = "M" + A + " " + y + " C-60 " + (y - 22) + " 60 " + (y + 20) + " 200 " + y + " S480 " + (y - 18) + " 640 " + y + " S860 " + (y + 14) + " " + B + " " + y, r = P_(p, INK, 30) + P_(p, c, 24) + P_(p, l, 4.6), k; for (k = 0; k < 10; k++) { var xx = wrap(k * 110 + t * 70 * ph, -180, 860); r += E(xx, y + 4 * Math.sin(xx / 60), 9, 5, l, 0); } return r; };
  g += V(826, "#c8372e", "#f0897c", 1) + V(872, "#3f6fa8", "#8fb4dc", -1);
  if (o.nerve) { var nb0 = q.bot(320), dN = "M" + A + " 780 C0 770 180 790 300 770 C316 760 320 740 320 " + f(nb0 + 44); g += P_(dN, INK, 14) + P_(dN, NRV, 9); [-34, -12, 12, 34].forEach(function (z, k) { var e = "M320 " + f(nb0 + 50) + " Q" + f(320 + z * 0.6) + " " + f(nb0 + 34) + " " + f(320 + z) + " " + f(nb0 + 14); g += P_(e, INK, 9) + P_(e, NRV, 5) + glowC(320 + z, nb0 + 14, 34, "gY", o.nerve - 0.2) + circle(320 + z, nb0 + 14, 7, "#fff0a0", false, 2.2); }); }
  // شعيرات قصيرة عادية
  for (x = -180; x < 860; x += 54) if (!wart || q.bl(x) < 0.25) { var yb = q.bot(x), dl = "M" + (x - 7) + " " + f(yb + 90) + " V" + f(yb + 28) + " a7 9 0 0 1 14 0 V" + f(yb + 90); g += P_(dl, INK, 9) + P_(dl, "#d2342c", 5); }
  // البشرة
  var ep = "M" + ln(q.top, A, B) + rl(q.bot, A, B) + " Z";
  g += '<path d="' + ep + '" fill="#f2b8a2" stroke="' + INK + '" stroke-width="3"/>';
  var ce = ""; for (i = 0; i < 34; i++) { x = -250 + i * 34; var a = q.cor(x), b = q.bot(x), n = Math.max(3, Math.round((b - a) / 27)), h = (b - a) / n; for (j = 0; j < n; j++) { var y = a + (j + 0.5) * h, xx = x + (j % 2) * 17, hi = hash(i * 13 + j * 7), sick = inf > 0 && q.bl(xx) > 0.22 && hi < inf, dp = (j + 0.5) / n, dd = sick && o.dead > hi, c = dd ? "#b9c4cc" : sick ? mix("#d9b3e2", "#b57fcb", hi) : mix("#fadcc9", "#e79a88", dp), yy = y + (sick ? 1.6 * Math.sin(t * 5 + i + j) : 0); ce += E(xx, yy, 16, Math.min(h * 0.48, 14), c, 1.8) + E(xx, yy, sick ? 7 : 5, sick ? 6 : 4, dd ? "#7f8d96" : sick ? VIOD : "#a8483f", 0); if (dd) ce += P_("M" + f(xx - 11) + " " + f(yy - 7) + " l8 6 l-3 5 l10 5", INK, 2.2); } }
  g += clipD(ep, ce);
  // الطبقة السطحية
  var co = "M" + ln(q.top, A, B) + rl(q.cor, A, B) + " Z", lx = "", k;
  for (k = 1; k < 5; k++) { var fk = (function (k) { return function (x) { return lerp(q.top(x), q.cor(x), k / 5); }; })(k); lx += P_("M" + ln(fk, A, B), "#c9a05c", 2.6, ' stroke-dasharray="' + (26 + k * 3) + ' 7"'); }
  g += '<path d="' + co + '" fill="' + (wart ? "url(#wkG)" : "#f5dfae") + '" stroke="' + INK + '" stroke-width="2.6"/>' + clipD(co, lx);
  if (o.core) { var cn = "M286 " + f(q.top(286)) + " L354 " + f(q.top(354)) + " C350 " + f(WS + 90) + " 334 " + f(WS + 40 + 150 * o.core) + " 320 " + f(WS + 46 + 148 * o.core) + " C306 " + f(WS + 40 + 150 * o.core) + " 290 " + f(WS + 90) + " 286 " + f(q.top(286)) + " Z"; g += shape(cn, "#e0b45c", true, 3.4) + P_("M302 " + (WS + 6) + " L316 " + f(WS + 120 * o.core + 20) + " M338 " + (WS + 6) + " L326 " + f(WS + 120 * o.core + 20), "#f8e6b0", 4); }
  // الأوعية الطالعة جوه الثؤلول
  if (o.ves) WVX.forEach(function (vx, i) { var kv = clamp(o.ves * 1.6 - i * 0.09), y0 = Math.min(q.bot(vx) + 24, 744), y1 = lerp(q.bot(vx) + 20, q.top(vx) + 26 + (i % 3) * 9, ease(kv)), c = clamp(cl * 1.7 - (i * 3 % 7) * 0.1), col = "#d8342b", ym = lerp(y1, y0 + 60, 0.4), dk = "M" + (vx - 6) + " " + f(ym) + " V" + f(y1 + 8) + " a6 8 0 0 1 12 0 V" + f(ym + 10), d = "M" + (vx - 6) + " " + f(y0 + 60) + " V" + f(y1 + 8) + " a6 8 0 0 1 12 0 V" + f(y0 + 60), z;
    if (kv <= 0) return; g += P_("M" + vx + " " + f(y0 + 48) + " V" + f(y1 + 14), "#e58e7a", 25) + P_(d, INK, 9.4) + P_(d, col, 5.6) + op(c, P_(dk, CLOT, 7));
    if (c < 0.95) for (z = 0; z < 3; z++) { var p = wrap(t * 0.5 * (1 - c) + z / 3 + i * 0.13, 0, 1); g += op(1 - c, circle(p < 0.5 ? vx - 6 : vx + 6, lerp(y0 + 50, y1 + 6, p < 0.5 ? p * 2 : 2 - p * 2), 4.4, "#ffb3a6", false, 0)); }
    if (c > 0) g += E(vx, y1 + 6, 10 * c, 11 * c, CLOT, 1.5) + E(vx, q.top(vx) + 5, 6 * c, 3.6 * c, CLOT, 0); });
  if (o.cold) g += '<path d="M' + ln(q.top, 60, 580) + rl(function (x) { return q.top(x) + (q.bot(x) - q.top(x)) * 0.94 * Math.pow(q.bl(x), 0.6); }, 60, 580) + ' Z" fill="#dff1fc" opacity="' + f(0.62 * o.cold) + '"/>';
  if (o.crack) { var cr = o.crack, dC = "M304 " + (WS - 1) + " L" + 313 + " " + f(WS + 40 * cr) + " L306 " + f(WS + 76 * cr) + " L318 " + f(WS + 122 * cr) + " L326 " + f(WS + 74 * cr) + " L322 " + f(WS + 38 * cr) + " L336 " + (WS - 1) + " Z"; g += shape(dC, "#8c3a30", false, 3.4) + '<path d="M307 ' + (WS - 4) + ' H333 V' + (WS + 3) + ' H307 Z" fill="' + (o.bg || "#dbe7ee") + '"/>'; }
  if (o.red) g += glowC(320, q.bot(320), 220 + 14 * Math.sin(t * 7), "gR", o.red);
  return '<defs><linearGradient id="wkG" gradientUnits="userSpaceOnUse" x1="60" y1="0" x2="580" y2="0"><stop offset="0" stop-color="#f5dfae"/><stop offset=".25" stop-color="#e6bd66"/><stop offset=".5" stop-color="#edcf86"/><stop offset=".75" stop-color="#e6bd66"/><stop offset="1" stop-color="#f5dfae"/></linearGradient></defs>' + s + g + P_("M" + ln(q.top, A, B), INK, 4) + (o.over || "");
}
// ── أدوات ──
function wetFloor(y, t, pool) { var s = R(-900, y, 2440, 900, TILW, 0), i; for (i = -8; i < 14; i++) s += P_("M" + f(320 + (i * 130 - 330) * 0.7) + " " + y + " L" + f(320 + (i * 130 - 330) * 2.6) + " " + (y + 700), "#5f7681", 4); [0, 60, 150, 270, 420].forEach(function (z) { s += line(-900, y + z, 1540, y + z, "#5f7681", 4); }); [[140, 40, 120], [500, 90, 150], [260, 190, 190], [600, 260, 130], [60, 290, 110]].forEach(function (q, k) { s += E(q[0], y + q[1], q[2] + 5 * Math.sin(t * 2 + k), q[2] * 0.17, "#bfe3f0", 2.4, ' opacity=".8"') + P_("M" + (q[0] - q[2] * 0.5) + " " + (y + q[1] - 4) + " q" + q[2] * 0.3 + " -8 " + q[2] * 0.6 + " 0", "#fff", 5); }); return s + line(-900, y, 1540, y, INK, 4); }
function poolB(y, t) { var s = plainW("#cfe6ea"), i, j; for (i = 0; i < 9; i++) for (j = 0; j < 3; j++) s += R(-60 + i * 92, 190 + j * 92, 88, 88, (i + j) % 2 ? "#e4f1f2" : "#d5e9ec", 1.6, 4); s += R(-900, y - 170, 2440, 172, "#4fb0d0", 3.4); for (j = 0; j < 4; j++) { var d = "M-100 " + (y - 140 + j * 38); for (i = 0; i < 16; i++) d += " q15 " + (i % 2 ? 12 : -12) + " 30 0 t30 0"; s += '<g transform="translate(' + f(24 * Math.sin(t * 1.3 + j)) + ' 0)">' + P_(d, "#bfe9f4", 5) + '</g>'; } return s + P_("M470 " + (y - 210) + " V" + (y - 60) + " M540 " + (y - 210) + " V" + (y - 60) + " M470 " + (y - 210) + " q0 -40 -34 -40 M540 " + (y - 210) + " q0 -40 -34 -40 M470 " + (y - 150) + " H540 M470 " + (y - 105) + " H540", INK, 15) + P_("M470 " + (y - 210) + " V" + (y - 60) + " M540 " + (y - 210) + " V" + (y - 60) + " M470 " + (y - 210) + " q0 -40 -34 -40 M540 " + (y - 210) + " q0 -40 -34 -40 M470 " + (y - 150) + " H540 M470 " + (y - 105) + " H540", "#d5dde2", 9); }
function flopS(x, y, s, h, t, front) { var g = footGeo(h), r = g.r, a = [r(-186, 2), r(-100, 0), [0, 5], [84, 2]], b = [[88, 20], [0, 26], r(-100, 24), r(-190, 26)]; return G(x, y, s, front ? P_("M44 -28 C20 -66 -40 -78 " + pd([r(-92, -8)])[0], INK, 25) + P_("M44 -28 C20 -66 -40 -78 " + pd([r(-92, -8)])[0], "#e07a3a", 18) + P_("M36 -36 C14 -62 -30 -72 " + pd([r(-74, -30)])[0], "#ffb27a", 5) : '<path d="M' + pd(a).join(" L") + " Q" + "98 10 88 20 L" + pd(b.slice(1)).join(" L") + ' Z" fill="#2f7f8a" stroke="' + INK + '" stroke-width="3.6" stroke-linejoin="round"/>'); }
function cryo(x, y, s, t, k) { var g = shape("M0 -12 L70 -20 L70 20 L0 12 Z", "#dfe6ea", false, 3.4) + shape("M70 -34 H250 C262 -34 262 34 250 34 H70 Z", "#aeb9c2", true, 3.6) + R(110, -36, 44, 72, "#3f86b8", 3, 4) + P_("M84 -20 H240", "#fff", 7) + shape("M250 -30 H700 V30 H250 Z", "#8c98a2", false, 3.6), i; if (k > 0) for (i = 0; i < 12; i++) { var p = wrap(t * 1.6 + i / 12, 0, 1); g += op(k * (1 - p) * 0.85, E(-10 - 90 * p, (hash(i) - 0.5) * 90 * p, 10 + 34 * p, 10 + 34 * p, "#f3fbff", 0)); } return G(x, y, s, g, -28); }
function frost(x, y, r, k) { if (k <= 0) return ""; var g = "", i, j; for (i = 0; i < 12; i++) { var d = "M0 0 V" + f(-r * k * (i % 2 ? 0.72 : 1)); for (j = 1; j < 5; j++) { var yy = -r * k * (i % 2 ? 0.72 : 1) * (0.35 + j * 0.14), w = 20 * k * (1.2 - j * 0.18); d += " M" + f(-w) + " " + f(yy - w) + " L0 " + f(yy) + " L" + f(w) + " " + f(yy - w); } g += '<g transform="rotate(' + i * 30 + ')">' + P_(d, "#7fb2d3", 9) + P_(d, "#fbfeff", 5) + '</g>'; } return G(x, y, 1, g); }
function thermo(x, y, k) { var h = 330 * k; return G(x, y, 1, R(-26, -210, 52, 400, "#f8f2e4", 4, 26) + circle(0, 204, 44, "#4f94c8", false, 4) + R(-12, 190 - h, 24, h + 20, "#4f94c8", 0, 10) + [0, 1, 2, 3, 4, 5, 6].map(function (i) { return line(30, -180 + i * 52, 48, -180 + i * 52, INK, 4); }).join("")); }
function calW(x, y, s, top, big, k, fl) { return pbub(x, y, k, G(0, 0, s, card(-90, -96, 180, 196) + R(-90, -96, 180, 54, RED_, 3, 12) + T(top, 0, -57, 32, "#fff", 900) + T(big, 0, 54, String(big).length > 3 ? 46 : 84, INK, 900) + line(-46, -110, -46, -82, INK, 8) + line(46, -110, 46, -82, INK, 8) + (fl > 0 && fl < 1 ? '<g transform="translate(0 -42) scale(1 ' + f(Math.cos(fl * 3.14)) + ')">' + R(-88, 0, 176, 138, "#fffaf0", 3, 8) + '</g>' : ""))); }
// ── ولد صغير (راس وكتاف) ──
function kidW(x, y, s, t) { var bl = wrap(t, 0, 3) < 0.12, g = shape("M-60 110 C-150 130 -190 190 -200 340 H200 C190 190 150 130 60 110 Z", "#e2a13c", true, 3.6) + P_("M-60 126 C-30 160 30 160 60 126", "#fff6df", 13) + [230, 280, 330].map(function (y) { return P_("M-190 " + y + " H190", "#fff6df", 11); }).join("") + shape("M-34 90 V126 C-20 150 20 150 34 126 V90 Z", SK1, false, 3.2);
  g += [-1, 1].map(function (z) { return E(z * 128, 6, 24, 30, SK1, 3.4) + P_("M" + z * 126 + " -6 q" + z * 12 + " 10 " + z * 2 + " 24", SK3, 3.4); }).join("") + shape("M0 -136 C96 -136 130 -70 126 8 C122 80 70 122 0 122 C-70 122 -122 80 -126 8 C-130 -70 -96 -136 0 -136 Z", "#f6cba8", false, 3.8);
  g += shape("M-130 -12 C-146 -120 -80 -176 0 -174 C92 -176 146 -110 130 -10 C118 -48 100 -70 84 -78 C60 -56 20 -60 6 -82 C-20 -56 -70 -54 -92 -70 C-112 -54 -122 -34 -130 -12 Z", "#8a5230", true, 3.6) + P_("M-70 -130 q30 -24 66 -20 M20 -146 q40 2 64 30", "#b87a4c", 6) + shape("M-10 -170 C-20 -206 14 -214 26 -196 C14 -196 12 -182 16 -170 Z", "#8a5230", false, 3.2);
  g += [-1, 1].map(function (z) { return (bl ? P_("M" + (z * 48 - 20) + " 10 q20 12 40 0", INK, 6) : E(z * 48, 8, 21, 25, "#fff", 3) + circle(z * 48, 12, 13, "#4a3020", false, 0) + circle(z * 48 + 5, 6, 4.6, "#fff", false, 0)) + P_("M" + (z * 48 - 22) + " -34 q22 -14 44 0", "#8a5230", 7) + E(z * 82, 54, 20, 12, "#ee9a86", 0, ' opacity=".7"'); }).join("") + P_("M-8 34 q8 10 16 0", INK, 4.4) + shape("M-42 62 Q0 78 42 62 Q30 104 0 104 Q-30 104 -42 62 Z", "#7a2424", false, 3.4) + shape("M-36 65 Q0 79 36 65 L31 77 Q0 90 -31 77 Z", "#fff", false, 0);
  return G(x, y, s, g); }
function tag(text, x, y, k, col, sz, fill) { k = pop(k); if (k <= 0) return ""; sz = sz || 30; var w = text.length * sz * 0.56 + (text.match(/[شسصض]/g) || []).length * sz * 0.38 + 48; return G(x, y, k, card(-w / 2, -sz * 0.9, w, sz * 1.8, fill) + T(text, 0, sz * 0.38, sz, col || INK, 800)); }
