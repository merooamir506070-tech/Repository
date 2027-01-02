// ══ رسومات «أخطاء الاستحمام»: bathR() الحمام، zB() الراجل تحت الدش (راس وكتاف)، bm() الراجل بالطول بشورت، bodyV() الجسم بالأوعية، vesS() قطاع وعاء، heaterG() سخان الغاز، doorD() الباب، phoneS() الموبايل، strip4() المشترك، tubF() البانيو، co()/o2() جزيئات، rbcS() كرة الدم ══
var RD = "#d8392f", BL2 = "#2f6f9f", GN = "#4f7a2e", AM = "#9a5a1e", WT = "#7cc0e4", WT2 = "#4f9fd2", CHR = "#c3cdd3", CHRD = "#8f9ba3", FYB = 860, SWIM = "#2f7f86", SWIMD = "#25666c";
function mid(u, a, b) { return clamp((u - a) / (b - a)); }
function pl(P) { return P.map(function (p, i) { return (i ? "L" : "M") + f(p[0]) + " " + f(p[1]); }).join(" "); }
function shadow(x, y, w) { return '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f(w) + '" ry="' + f(w * 0.08) + '" fill="' + INK + '" opacity=".16"/>'; }
// مشهد + طبقة كلام ثابتة على الشاشة (hud بإحداثيات 640×1045)
function shotH(n, cm, draw, hud) { shot(n, cm, function (u, d, t) { var c = cm(u, d); return draw(u, d, t) + (hud ? '<g transform="translate(' + f(c[0]) + ' ' + f(c[1]) + ') scale(' + (1 / c[2]).toFixed(4) + ') translate(-320 -522)">' + hud(u, d, t) + '</g>' : ""); }); }
// كاميرا بتقطع بين لقطتين عند q
function camCut(q, a, b) { return function (u, d) { return u < q ? a(u, q) : b(u - q, d - q); }; }
function roundBg(c, c2, y) { return plainW(c) + '<circle cx="320" cy="' + (y || 540) + '" r="390" fill="' + (c2 || "#fff") + '" opacity=".5"/>'; }
// ══ الحمام: سيراميك وأرضية. o.hot أحمر، o.cold أزرق، o.win شباك (0 مقفول..1 مفتوح) ══
function bathR(t, o) {
  o = o || {}; var i, g = tileW(t); g += R(-300, FYB, 1300, 500, "#a9c6cb", 4.5) + R(-300, FYB - 26, 1300, 26, "#8fb2b8", 4);
  for (i = -7; i < 15; i++) g += line(320 + (i - 3) * 86, FYB, 320 + (i - 3) * 190, 1200, "#7fa4ab", 3); g += line(-300, 920, 1000, 920, "#7fa4ab", 3) + line(-300, 1010, 1000, 1010, "#7fa4ab", 3);
  if (o.wet) g += E(300, 940, 210 * o.wet, 34 * o.wet, "#9fd4ee", 3, ' opacity=".85"') + E(470, 1000, 110 * o.wet, 20 * o.wet, "#9fd4ee", 3, ' opacity=".85"') + P_("M180 930 q60 -14 120 -4 M360 950 q40 8 80 0", "#fff", 5, ' opacity=".8"');
  if (o.win != null) g += winB(o.wx || 500, o.wy || 300, o.win, t);
  if (o.hot) g += '<rect x="-300" y="-300" width="1300" height="1700" fill="#f0603a" opacity="' + f(0.16 * o.hot) + '"/>'; if (o.cold) g += '<rect x="-300" y="-300" width="1300" height="1700" fill="#3f8fd8" opacity="' + f(0.2 * o.cold) + '"/>';
  return g;
}
function winB(x, y, k, t) { var g = R(-86, -96, 172, 192, "#fff", 5, 6) + R(-70, -80, 140, 160, k > 0.5 ? "#a9dcf4" : "#c6d6dc", 4); if (k > 0.5) g += circle(34, -36, 22, "#ffd23f", false, 3) + E(-24, 20, 34, 14, "#fff", 0); g += G(-70, 0, 1, shape("M0 -80 L" + f(140 - 190 * k) + " " + f(-80 + 24 * k) + " V" + f(80 - 24 * k) + " L0 80 Z", "#dfeaee", false, 4.4) + line(f((140 - 190 * k) / 2), -74, f((140 - 190 * k) / 2), 74, INK, 3)); if (!k) g += circle(58, 0, 7, RD, false, 3); return G(x, y, 1, g); }
// راس الدش: المية بتنزل من (x, y)
function showerH(x, y, s) { return G(x, y, s, P_("M-150 -40 H-30 C0 -40 0 -30 0 -14", INK, 26) + P_("M-150 -40 H-30 C0 -40 0 -30 0 -14", CHR, 17) + shape("M-24 -18 H24 L70 16 H-70 Z", CHR, true, 5) + R(-74, 14, 148, 18, CHRD, 5, 6)); }
function waterF(x, y0, y1, w, t, c, n) { var s = "", i; n = n || 20; for (i = 0; i < n; i++) { var p = wrap(t * 1.5 + hash(i * 3) , 0, 1), X = x + (hash(i) - 0.5) * w * (0.75 + 0.5 * p), L0 = 34 + 34 * hash(i + 9), Y = lerp(y0, y1 - L0, p); s += P_("M" + f(X) + " " + f(Y) + " v" + f(L0), i % 3 ? c || WT : "#e6f6fd", 7, ' opacity=".85"'); } return s; }
function steamB(t, k, n, y0) { var s = '<defs><radialGradient id="stW"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".55" stop-color="#fff" stop-opacity=".5"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>', i; if (k <= 0) return ""; n = n || 9; for (i = 0; i < n; i++) { var p = wrap(t * 0.16 + i / n, 0, 1); s += op(k * 0.62 * Math.sin(p * 3.14), '<circle cx="' + f(40 + hash(i) * 560 + 26 * Math.sin(t + i)) + '" cy="' + f((y0 || 900) - p * 800) + '" r="' + f(90 + 90 * hash(i + 4)) + '" fill="url(#stW)"/>'); } return s; }
function iceC(x, y, s, r) { return G(x, y, s, shape("M-30 -18 L4 -34 L34 -16 L32 20 L-2 36 L-32 18 Z", "#cfeefb", false, 4) + P_("M-30 -18 L0 -2 L34 -16 M0 -2 L-2 36", "#7fbbd8", 3.4) + P_("M-20 2 v10", "#fff", 5), r); }
function dangerT(x, y, k, t) { return pbub(x, y, k, G(0, 0, 1 + 0.07 * Math.sin(t * 8), shape("M0 -44 L50 40 H-50 Z", "#ffc83a", false, 5.5) + P_("M0 -14 V14", INK, 9) + circle(0, 27, 5, INK, false, 0))); }
// ══ الراجل تحت الدش: راس manT وكتاف عريانة. o: mood, look, foam, wet, red, blue, pale, xr (شباك أشعة) ══
function zB(x, y, s, t, o) {
  o = o || {}; var g = "", i, mk = Object.assign({ notag: 1 }, o);
  g += shape("M-74 130 L-78 262 C-170 300 -290 320 -330 470 L-350 1200 H350 L330 470 C290 320 170 300 78 262 L74 130 Z", SK1, false, 4.6) + '<path d="M-69 150 C-30 214 40 214 69 150 L74 226 C40 250 -36 250 -74 226 Z" fill="' + SK2 + '" opacity=".8"/>' + P_("M-150 336 C-90 330 -50 340 -18 366 M150 336 C90 330 50 340 18 366", SK3, 5) + P_("M-246 520 C-252 640 -250 740 -250 900 M246 520 C252 640 250 740 250 900", SK3, 5);
  if (o.xr) g += op(o.xr, R(-170, 372, 340, 330, "#1f3446", 6, 26) + P_("M-140 430 Q0 380 140 430 M-146 500 Q0 450 146 500 M-146 570 Q0 520 146 570 M-140 640 Q0 590 140 640", "#8fb0c4", 10, ' opacity=".4"') + (o.inx || ""));
  g += headT(0, 0, 1, t, mk);
  if (o.foam) { var F = [[-84, -262, 40], [-44, -292, 46], [6, -302, 50], [56, -290, 44], [92, -256, 38], [-14, -256, 38], [34, -254, 34]]; F.forEach(function (q, i) { g += circle(q[0], q[1] + 217 - 190, q[2] * 1 + 2 * Math.sin(t * 3 + i), "#fff", false, 3.6); }); F.forEach(function (q) { g += circle(q[0], q[1] + 30, q[2] - 5, "#fff", false, 0); }); g += circle(-150, 320, 24, "#fff", false, 3.4) + circle(-122, 334, 18, "#fff", false, 3.4) + circle(170, 346, 22, "#fff", false, 3.4); }
  if (o.wet) for (i = 0; i < 8; i++) { var p = wrap(t * 0.6 + i / 8, 0, 1); g += op(Math.sin(p * 3.14), dropS([-120, 128, -60, 70, -210, 220, 0, 160][i], [0, 20, 300, 330, 400, 410, 420, 300][i] + p * 130, 0.52, WT)); }
  if (o.red) g = g.split(SK1).join(mix(SK1, "#f08a6c", o.red)); if (o.blue) g = g.split(SK1).join(mix(SK1, "#b9d3ea", o.blue)).split(SK2).join(mix(SK2, "#8fb3d3", o.blue)); if (o.pale) g = g.split(SK1).join(mix(SK1, "#e9e6d2", o.pale));
  return G(x, y, s, g + (o.over || ""), o.tilt);
}
// ══ الراجل بالطول (هيكل زيزو) بشورت وحافي. robe = لابس قميص وبنطلون زيزو ══
POSE.FSIT = { tr: -84, th1: -38, sh1: 62, th2: -28, sh2: 70, ua1: 50, fa1: 20, ua2: 62, fa2: 10, hd: 0 };
POSE.SLIP = { tr: -128, th1: -22, sh1: -12, th2: 70, sh2: 100, ua1: -150, fa1: -120, ua2: -30, fa2: -60, hd: 18 };
POSE.LIEF = { tr: 180, th1: 4, sh1: 0, th2: -34, sh2: 50, ua1: 20, fa1: 8, ua2: 120, fa2: 160, hd: -6 };
POSE.RUN = { tr: -76, th1: 50, sh1: 96, th2: 118, sh2: 150, ua1: 120, fa1: 50, ua2: 40, fa2: -30, hd: 0 };
POSE.CALL = { tr: -90, th1: 92, sh1: 90, th2: 86, sh2: 90, ua1: -30, fa1: -60, ua2: 90, fa2: 70, hd: -6 };
function footR(p, a, col) { return G(p[0], p[1], 1, '<path d="M-5 -6 C1 -8 5 -5 10 -3 C16 -2 23 0 24 3 C24 6 20 6 16 6 L-4 6 C-8 4 -7 -3 -5 -6 Z" fill="' + col + '" stroke="' + INK + '" stroke-width="1.5" stroke-linejoin="round"/><path d="M19 1.6 v3.4 M15.6 1.4 v3" stroke="' + INK + '" stroke-width=".8" fill="none"/>', a); }
// وضع الواقع على ضهره: k من 0 لـ1
function lieTo(P, k) { var L0 = { tr: -180, th1: -28, sh1: 40, th2: -50, sh2: 66, ua1: 24, fa1: 6, ua2: 130, fa2: 165, hd: 0 }, o = {}; for (var c in P) o[c] = lerp(P[c], L0[c], k); return o; }
function bm(x, y, s, P, t, o) {
  o = o || {}; var J = joints(P), sk = o.pale ? "#ead6c6" : SK1, skD = o.pale ? "#dcc6b6" : SK2, g = "", ax = dir(P.tr), fw = dir(P.tr + 90), at = function (u, v) { return [J.H[0] + ax[0] * u + fw[0] * v, J.H[1] + ax[1] * u + fw[1] * v]; }, lp_ = function (a, b, k) { return [lerp(a[0], b[0], k), lerp(a[1], b[1], k)]; };
  g += limb2(J.S, J.E2, J.W2, 10, 8, 6.4, skD) + handR(J.W2, P.fa2, skD) + limb2(J.H, J.K2, J.A2, 17, 12, 8, skD) + footR(J.A2, P.sh2 - 90, skD) + limb2(J.H, lp_(J.H, J.K2, 0.4), lp_(J.H, J.K2, 0.78), 19, 18.5, 18, SWIMD);
  var BK = [[0, -12], [12, -12], [24, -10], [40, -13], [52, -13], [60, -10]], FR = [[63, 9], [56, 13], [44, 14.5], [30, 12], [16, 11.5], [4, 12], [-3, 8]], tp = BK.concat(FR).map(function (q) { return at(q[0], q[1]); }), d = smoothP(tp.concat([tp[0]])) + " Z";
  g += '<path d="' + taperPath(at(58, 1), add(J.N, P.tr, 2), 11, 9.5) + '" fill="' + sk + '" stroke="' + INK + '" stroke-width="1.6"/>' + '<path d="' + d + '" fill="' + sk + '" stroke="' + INK + '" stroke-width="1.7"/>' + '<path d="' + smoothP([at(46, 13), at(43, 7), at(44, 2)]) + '" stroke="' + SK3 + '" stroke-width="1.2" fill="none"/>';
  g += limb2(J.H, J.K1, J.A1, 18, 12.5, 8.5, sk) + footR(J.A1, P.sh1 - 90, sk) + limb2(J.H, lp_(J.H, J.K1, 0.4), lp_(J.H, J.K1, 0.78), 22, 20, 19.5, SWIM);
  g += '<path d="' + smoothP([at(9, -12.5), at(0, -12.5), at(-6, -9), at(-6, 9), at(0, 12.5), at(9, 12)]) + ' Z" fill="' + SWIM + '" stroke="' + INK + '" stroke-width="1.5"/>' + '<path d="M' + at(7, -12).map(f).join(" ") + ' L' + at(7, 12).map(f).join(" ") + '" stroke="#fff" stroke-width="2"/>';
  g += G(J.C[0], J.C[1], 1.15, headR(Object.assign({ who: "zizo" }, o), P.tr + 90 + P.hd));
  g += limb2(J.S, J.E1, J.W1, 10.5, 8.6, 6.8, sk) + handR(J.W1, P.fa1, sk);
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s * (o.flip ? -1 : 1)) + ' ' + f(s) + ')">' + g + '</g>';
}
function starsR(x, y, t, k, r) { var s = ""; for (var i = 0; i < 5; i++) { var a = t * 3 + i * 1.256; s += star(x + Math.cos(a) * r, y + Math.sin(a) * r * 0.34, 15, "#ffd23f", t * 90); } return op(clamp(k), s); }
// ══ الجسم من قدام بالأوعية والقلب والمخ. o: wide توسع، pool دم في الرجلين، br إضاءة المخ، fl سرعة ══
var BVL = [[[318, 372], [312, 470], [304, 560], [290, 620], [276, 720], [270, 820], [262, 980]], [[322, 372], [328, 470], [336, 560], [350, 620], [364, 720], [370, 820], [378, 980]]], BVA = [[[316, 350], [270, 312], [210, 320], [176, 420], [152, 520], [126, 650]], [[324, 350], [370, 312], [430, 320], [464, 420], [488, 520], [514, 650]]], BVH = [[318, 350], [304, 290], [294, 226], [280, 170], [288, 112]], BVH2 = [[322, 350], [336, 290], [346, 226], [360, 170], [352, 112]];
function bodyV(t, o) {
  o = o || {}; var g = bodyT(t, null), w = 9 + 9 * (o.wide || 0), i, pool = o.pool || 0, br = o.br == null ? 1 : o.br;
  BVL.forEach(function (P) { if (pool) { var d = smooth(P.slice(3)); g += P_(d, "#e2382f", 44 * pool, ' opacity=".35"'); } });
  BVL.concat(BVA, [BVH, BVH2]).forEach(function (P, j) { var d = smooth(P), z = j > 3 ? w * lerp(0.4, 0.75, br) : j < 2 ? w * (1 + 0.5 * pool) : w; g += P_(d, INK, z + 6) + P_(d, j > 3 ? mix("#e7a59c", "#d8392f", br) : "#d8392f", z); });
  BVL.forEach(function (P) { g += flow(P, t, 12, "#ff9a86", 0.35 * (o.fl || 1), 5); }); BVA.forEach(function (P) { g += flow(P, t, 5, "#ff9a86", 0.3, 4); }); if (br > 0.25) [BVH, BVH2].forEach(function (P) { g += flow(P, t, Math.max(1, Math.round(4 * br)), "#ff9a86", 0.5 * br, 4); });
  g += G(326, 360, 0.5, hrtB(t, o.sp || 4));
  g += glowC(320, 96, 74, "gR", 0.9 * br) + G(320, 92, 1, E(0, 0, 47, 33, mix("#b9b4ae", "#f0a79c", br), 4) + P_("M-34 -8 q8 -12 17 0 q8 12 17 0 q8 -12 17 0 q8 10 15 2 M-28 12 q9 -9 18 0 q9 9 18 0 q9 -9 16 0", mix("#8d8780", "#b9635a", br), 4) + P_("M0 -32 V32", INK, 2.4));
  return g;
}
function hrtB(t, sp) { var b = 1 + 0.1 * Math.pow(Math.abs(Math.sin(t * sp / 2)), 3); return G(0, 0, b, P_("M-6 -50 C-10 -90 30 -100 46 -70 M20 -50 V-96", INK, 26) + P_("M-6 -50 C-10 -90 30 -100 46 -70", "#d8574a", 17) + P_("M20 -50 V-96", "#5f86b5", 17) + shape("M-4 -56 C-50 -66 -78 -20 -62 24 C-50 60 -10 80 24 92 C60 60 76 10 62 -28 C50 -60 20 -66 -4 -56 Z", "#c9473c", true, 5) + P_("M-10 -40 C0 -4 16 30 24 78 M6 8 C22 4 36 -4 46 -18", "#8d2a22", 5) + P_("M-46 -14 q2 -18 16 -24", "#fff", 7, ' opacity=".6"')); }
// عداد الضغط: v من 0 (واطي) لـ1 (عالي)
function gaugeP(x, y, s, v, t, k, tx) { var a = lerp(-118, 118, clamp(v)) + 2.5 * Math.sin(t * 7), i, g = circle(5, 7, 92, INK, false, 0) + circle(0, 0, 92, "#fffdf6", false, 6), A = [[-120, -50, "#5f9fd0"], [-50, 45, "#7fae4a"], [45, 120, RD]]; A.forEach(function (q) { var p = function (z) { z = (z - 90) / 57.296; return f(Math.cos(z) * 68) + " " + f(Math.sin(z) * 68); }; g += '<path d="M' + p(q[0]) + ' A68 68 0 0 1 ' + p(q[1]) + '" stroke="' + q[2] + '" stroke-width="18" fill="none"/>'; }); g += '<g transform="rotate(' + f(a) + ')">' + P_("M0 12 V-62", INK, 9) + '</g>' + circle(0, 0, 11, INK, false, 0) + T(tx || "الضغط", 0, 56, 27, INK, 900); return pbub(x, y, k == null ? 1 : k, G(0, 0, s, g)); }
function ecgL(x, y, w, t, sp, col) { var P = [], i; for (i = 0; i <= 90; i++) { var z = wrap(t * sp - (90 - i) * 0.035 * sp / 1.4, 0, 1), v = z < 0.08 ? -12 * z / 0.08 : z < 0.14 ? 20 : z < 0.2 ? -74 : z < 0.27 ? 34 : 0; P.push([x + w * i / 90, y + v]); } return P_(pl(P), INK, 14) + P_(pl(P), col || "#7fe08a", 7); }
// ══ قطاع وعاء دموي تحت الجلد: r نص القطر ══
function vesS(t, r, o) {
  o = o || {}; var y = 620, i, g = plainW("#cfe6ec"); g += R(-300, 330, 1300, 1100, "#f5cfae", 5) + R(-300, 392, 1300, 1100, "#f0a892", 4); for (i = 0; i < 40; i++) g += P_("M" + f(hash(i) * 700 - 20) + " " + f(420 + hash(i + 50) * 620) + " q14 -8 28 0", i % 2 ? "#d27f6c" : "#f8c9b8", 5);
  for (i = 0; i < 7; i++) g += P_("M" + (30 + i * 98) + " 330 q" + f(8 + 3 * Math.sin(t * 2 + i)) + " -26 -4 -56", "#4a342a", 5);
  g += R(-300, y - r - 30, 1300, 2 * r + 60, "#b3332c", 5) + R(-300, y - r - 14, 1300, 2 * r + 28, "#ef8f86", 0) + R(-300, y - r, 1300, 2 * r, "#f7c0b4", 4); for (i = 0; i < 9; i++) g += P_("M" + (i * 84 - 20) + " " + f(y - r - 22) + " h34 M" + (i * 84 - 20) + " " + f(y + r + 22) + " h34", "#7a1f1c", 5);
  for (i = 0; i < 30; i++) g += rb(wrap(i * 29 + hash(i) * 60 + t * 170 - 100, -100, 760), y + (hash(i + 30) - 0.5) * 2 * (r - 24), 27, i * 40 + t * 70, 0);
  return g;
}
// ══ سخان الغاز. o: bad 0..1 (لهب أصفر)، flue مدخنة، dark ══
function flameG(x, y, s, t, bad, j) { var h = (52 + 9 * Math.sin(t * 11 + j * 2)) * (1 + 0.5 * bad); return shape("M" + f(x - 11) + " " + y + " C" + f(x - 17) + " " + f(y - h * 0.5) + " " + f(x - 3) + " " + f(y - h * 0.6) + " " + f(x + 3 * Math.sin(t * 8 + j)) + " " + f(y - h) + " C" + f(x + 6) + " " + f(y - h * 0.6) + " " + f(x + 17) + " " + f(y - h * 0.5) + " " + f(x + 11) + " " + y + " Z", mix("#3f8fe0", "#f5a02a", bad), false, 3) + shape("M" + f(x - 5) + " " + y + " Q" + x + " " + f(y - h * 0.7) + " " + f(x + 5) + " " + y + " Z", mix("#bfe4ff", "#fff0a0", bad), false, 0); }
function heaterG(x, y, s, t, o) {
  o = o || {}; var g = "", i, b = o.bad || 0;
  if (o.flue) g += shape("M-34 -176 V-250 C-34 -300 0 -300 40 -300 H330 V-236 H52 C34 -236 34 -230 34 -214 V-176 Z", CHR, true, 5) + P_("M-34 -210 H34 M90 -300 V-236 M200 -300 V-236", CHRD, 5);
  else g += shape("M-44 -176 L-30 -206 H30 L44 -176 Z", CHRD, false, 5);
  g += P_("M-50 190 V300 M50 190 V300", INK, 24) + P_("M-50 190 V300", "#d8574a", 15) + P_("M50 190 V300", "#5f9fd0", 15) + P_("M0 190 V250", INK, 20) + P_("M0 190 V250", "#e2b23c", 12);
  g += R(-120, -180, 240, 376, "#f7f4ec", 5.5, 20) + '<rect x="-120" y="-180" width="240" height="376" rx="20" fill="url(#hatch)" opacity=".7"/>' + R(-82, -20, 164, 104, "#22262c", 5, 12); for (i = 0; i < 5; i++) g += flameG(-56 + i * 28, 76, 1, t, b, i); g += R(-82, 72, 164, 12, "#6c757c", 4);
  g += P_("M-70 -140 H70 M-70 -116 H70 M-70 -92 H70", "#b8b3a6", 7) + circle(-44, 138, 25, "#e9e4d6", false, 4.5) + P_("M-44 138 L-32 122", INK, 6) + circle(44, 138, 25, "#e9e4d6", false, 4.5) + P_("M44 138 V118", INK, 6);
  if (b) g += op(b, E(0, -46, 62, 18, "#3a3330", 0, ' opacity=".5"')) + glowC(0, 40, 170, "gY", 0.55 * b);
  return G(x, y, s, g);
}
function co(x, y, s, r) { return G(x, y, s, circle(-19, 0, 24, "#3b3f46", false, 4) + circle(21, 0, 21, RD, false, 4) + T("C", -19, 9, 26, "#fff", 900) + T("O", 21, 9, 24, "#fff", 900), r || 0); }
function o2(x, y, s, r) { return G(x, y, s, circle(-18, 0, 21, "#4f9fd2", false, 4) + circle(18, 0, 21, "#4f9fd2", false, 4) + T("O", -18, 9, 24, "#fff", 900) + T("O", 18, 9, 24, "#fff", 900), r || 0); }
function coRise(t, x, y, n, k, sp, w) { var s = ""; for (var i = 0; i < n; i++) { var p = wrap(t * (sp || 0.22) + i / n, 0, 1); s += op(k * Math.min(1, 4 * p, 4 * (1 - p)), co(x + (hash(i) - 0.5) * (w || 300) * p * 2, y - p * 380, 0.72, 20 * Math.sin(t * 2 + i))); } return s; }
function coFill(t, k, n) { var s = ""; for (var i = 0; i < n; i++) { var a = clamp(k * n - i); if (a > 0) s += op(a, co(60 + hash(i * 5) * 520 + 20 * Math.sin(t * 0.9 + i), 150 + hash(i * 5 + 2) * 800 + 18 * Math.cos(t + i * 2), 0.74, 30 * Math.sin(t + i))); } return s; }
// كرة دم كبيرة بأربع كراسي. own = مين قاعد
function rbcS(x, y, s, t, seats) { var P = [[-150, -66], [-50, -92], [50, -92], [150, -66]], g = E(0, 0, 250, 150, "#d8392f", 6) + E(0, 22, 140, 70, "#a8251f", 4) + P_("M-190 -60 Q-130 -118 -40 -130", "#ff9d8d", 9, ' opacity=".7"'); return G(x, y + 6 * Math.sin(t * 2), s, g + P.map(function (p, i) { return E(p[0], p[1] + 6, 54, 22, "#8f1f1a", 4) + (seats[i] ? seats[i](p[0], p[1] - 16) : ""); }).join("")); }
// ══ الباب: o.key زاوية المفتاح (null مفيش)، o.open ══
function keyS(x, y, s, r) { return G(x, y, s, circle(-60, 0, 36, "#e5b73a", false, 6) + circle(-60, 0, 15, "#fff3c8", false, 5) + R(-26, -9, 104, 18, "#e5b73a", 5, 4) + shape("M44 8 V32 H56 V20 H64 V32 H76 V8 Z", "#e5b73a", false, 4.6), r); }
function doorD(x, y, w, h, o) { o = o || {}; return G(x, y, 1, R(-16, -16, w + 32, h + 16, "#8a5a32", 5) + R(0, 0, w, h, "#c08a54", 5) + '<rect width="' + w + '" height="' + h + '" fill="url(#hatch)"/>' + R(w * 0.14, h * 0.07, w * 0.72, h * 0.36, "#d39c64", 4, 4) + R(w * 0.14, h * 0.56, w * 0.72, h * 0.36, "#d39c64", 4, 4) + circle(w * (o.l ? 0.1 : 0.9), h * 0.5, 13, "#e5b73a", false, 4.4)); }
// ══ الموبايل: o.charge ══
function phoneS(x, y, s, r, o) { o = o || {}; var l = o.lv == null ? 0.6 : o.lv; return G(x, y, s, R(-66, -126, 132, 252, "#2b2d33", 5, 20) + R(-55, -106, 110, 212, o.scr || "#e7f2f5", 3, 8) + (o.inn || R(-26, -52, 52, 92, "#fff", 5, 8) + R(-12, -64, 24, 12, INK, 0, 3) + R(-20, 34 - 80 * l, 40, 80 * l, "#7fae4a", 0, 4) + shape("M6 -40 L-14 0 H0 L-6 30 L16 -10 H2 Z", "#ffd23f", false, 3.4)), r || 0); }
function strip4(x, y, s, r, on) { return G(x, y, s, R(-130, -34, 260, 68, "#f7f4ec", 5, 14) + [-80, -20, 40].map(function (v) { return circle(v, 0, 22, "#e2ddd0", false, 4) + circle(v - 7, 0, 4, INK, false, 0) + circle(v + 7, 0, 4, INK, false, 0); }).join("") + R(80, -14, 34, 28, on ? RD : "#8d8780", 4, 5) + (on ? glowC(97, 0, 40, "gR", 0.8) : ""), r || 0); }
function cableC(d, c) { return P_(d, INK, 14) + P_(d, c || "#f7f4ec", 7); }
function boltE(P, t, k, w) { if (k <= 0) return ""; var sd = Math.floor(t * 16), Q = [], i, j; for (i = 0; i < P.length - 1; i++) for (j = 0; j < 4; j++) { var z = j / 4; Q.push([lerp(P[i][0], P[i + 1][0], z) + (i + j ? (hash(sd + i * 9 + j) - 0.5) * 42 : 0), lerp(P[i][1], P[i + 1][1], z) + (i + j ? (hash(sd + i * 5 + j + 40) - 0.5) * 42 : 0)]); } Q.push(P[P.length - 1]); var d = pl(Q); w = w || 9; return op(k, P_(d, "#ffe98a", w * 3.2, ' opacity=".4"') + P_(d, INK, w + 7) + P_(d, "#ffd23f", w)); }
// ══ البانيو من قدام: الحرف عند y ══
function tubF(y, t, o) { o = o || {}; return shape("M20 " + y + " C24 " + (y + 190) + " 70 " + (y + 260) + " 130 " + (y + 268) + " H510 C570 " + (y + 260) + " 616 " + (y + 190) + " 620 " + y + " Z", "#fbf9f2", true, 6) + P_("M70 " + (y + 50) + " C80 " + (y + 160) + " 110 " + (y + 210) + " 150 " + (y + 224), "#d9d5c8", 7) + R(-6, y - 18, 652, 36, "#fff", 6, 18) + shape("M110 " + (y + 262) + " l-16 46 h46 l10 -42 Z M530 " + (y + 262) + " l16 46 h-46 l-10 -42 Z", CHR, false, 5); }
function tubW(y, t, c) { var P = [], i; for (i = 0; i <= 20; i++) P.push([20 + i * 30, y + 6 * Math.sin(t * 3 + i * 0.8)]); return '<path d="' + pl(P) + ' V' + (y + 90) + ' H20 Z" fill="' + (c || WT) + '" opacity=".9"/>' + P_(pl(P), "#fff", 5, ' opacity=".8"'); }
function soapB(x, y, s, r) { return G(x, y, s, R(-62, -30, 124, 60, "#f2a7bd", 5, 26) + P_("M-34 -12 H30", "#fff", 7, ' opacity=".8"') + T("صابون", 0, 14, 24, "#a8446a", 900), r || 0); }
function bubs(x, y, t, n, w) { var s = ""; for (var i = 0; i < n; i++) s += circle(x + (hash(i) - 0.5) * w, y - wrap(t * 30 + hash(i + 7) * 120, 0, 120), 8 + 10 * hash(i + 3), "#eefaff", false, 3); return s; }
// حصيرة مانعة للانزلاق: k فردها
function matB(x, y, w, k) { if (k <= 0) return ""; var W = w * k, g = shape("M0 0 H" + f(W) + " L" + f(W + 22) + " 62 H-22 Z", "#e9873a", true, 5), i; for (i = 0; i < Math.floor(W / 46); i++) g += E(30 + i * 46, 20, 11, 5, "#fff1d8", 2.6) + E(24 + i * 46, 44, 13, 6, "#fff1d8", 2.6); if (k < 1) g += G(W + 6, 20, 1, circle(0, 0, 36 * (1.1 - k * 0.6), "#c96a24", false, 5) + circle(0, 0, 18 * (1.1 - k * 0.6), "#e9873a", false, 4)); return G(x, y, 1, g); }
// إنسان أيقونة واقف أو واقع
function ico(x, y, s, c, fall, t) { return G(x, y, s, circle(0, -74, 20, c, false, 4.4) + shape("M-22 -48 H22 L26 8 H14 L12 64 H2 V16 H-2 V64 H-12 L-14 8 H-26 Z", c, false, 4.4), 90 * fall); }
function doorWall(t) { return plainW("#f0dfc2") + R(-300, FYB, 1300, 500, "#c9a06a", 5) + R(-300, FYB - 24, 1300, 24, "#a87a48", 4); }
function bubbleT(tx, x, y, k, c, sz, dx) { k = pop(k); if (k <= 0) return ""; sz = sz || 34; var w = tx.length * sz * 0.56 + 54; return G(x, y, k, shape("M" + ((dx || 0) - 16) + " " + f(sz * 0.8) + " L" + ((dx || 0) + 22) + " " + f(sz * 0.8) + " L" + ((dx || 0) * 1.5) + " " + f(sz * 1.9) + " Z", "#fffdf6", false, 5) + R(-w / 2, -sz, w, sz * 2, "#fffdf6", 5, 24) + R((dx || 0) - 15, sz * 0.72, 36, 9, "#fffdf6", 0) + T(tx, 0, sz * 0.36, sz, c || INK, 900)); }
