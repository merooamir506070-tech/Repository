// ══ رسومات فيديو النوم: الأوضة من الليل للصبح dayRoom()، وش الراجل faceM()، رسم الليلة hypno()، ودايرة المخ → البوابة → الإسفنجة sys() ══
var PJ = "#d9a441", PJD = "#a97a28", ART = "#c9453c", ARTL = "#e58a7c", VEIN = "#5f7fae", NADR = "#4f8fd0", SPD = "#ecd3ae", WALLM = "#d98a86";
POSE.WAKE = { tr: -112, th1: 0, sh1: 0, th2: -3, sh2: 2, ua1: 150, fa1: 118, ua2: 60, fa2: 20, hd: 4 };
POSE.PEEK = { tr: -163, th1: 0, sh1: 0, th2: -3, sh2: 2, ua1: 14, fa1: 4, ua2: 10, fa2: 2, hd: 44 };
// عين مفتوحة على الآخر وحاجب مرفوع فوق راس person (نفس مكان ولفة الراس)
function wideEye(x, y, s, P, k, look) { var c = jw(x, y, s, P, "C", 1); return '<g transform="translate(' + f(c[0]) + ' ' + f(c[1]) + ') scale(' + f(-s) + ' ' + f(s) + ') rotate(' + f(P.tr + 90 + P.hd) + ')">' + E(8.6, -3.4, 3.9 * k, 4.6 * k, "#fff", 1.1) + circle(9.8 + look, -3, 1.7 * k, "#2a1c14", false, 0.1) + P_("M4.6 -10.4 q4 -2.6 8 -0.6", HAIRC, 1.7) + E(12.2, 7.6, 1.3 * k, 1.8 * k, "#7a3a33", 0.7) + '</g>'; }
// بيجامة خردلي للراجل الكيرلي (who = nw)
function man(x, y, s, P, o) { o = o || {}; o.who = "nw"; return person(x, y, s, P, o).split("#a8434f").join(PJ).split("#86333d").join(PJD).split("#7d8590").join("#5b6f8c").split("#636a74").join("#46576f"); }
function manBed(t, P, o) { o = o || {}; o.flip = 1; var sv = shoeR, sh_ = handR, m; shoeR = function () { return ""; }; if (o.up != null) { handR = shoeR; P = Object.assign({}, P, { ua1: P.tr + 180, fa1: P.tr, ua2: P.tr + 180, fa2: P.tr }); } m = man(MX, BY - 12 * MS, MS, P, o); shoeR = sv; handR = sh_; return m + (o.duv === 0 ? "" : cover(t, o.br, o.X || (P.tr < -150 ? 392 : 338), o.up)); }
// الغطا: مفرود ناعم لحد الصدر، نازل على جنب السرير بحرف مموّج، والملاية البيضا مطوية من فوق
// up: 0 نايم مفرود .. 1 راسه وصدره مرفوعين على المخدة، والغطا ماشي على صدره وإيديه ماسكة طرفه
function cover(t, k, X, up) {
  if (up != null) {
    var br = Math.sin(t * 1.5) * 2.5, e = BY - 72 - 34 * up - br, Y2 = BY + 100, m = 6, ww = (X + 20 - 6) / m, j, D = "M" + X + " " + f(e) + " C" + (X - 34) + " " + f(e - 5) + " " + (X - 84) + " " + f(lerp(BY - 71, BY - 80, up) - br * 0.5) + " " + (X - 142) + " " + (BY - 66) + " C200 " + (BY - 61) + " 120 " + (BY - 57) + " 66 " + (BY - 56) + " C30 " + (BY - 56) + " 14 " + (BY - 36) + " 10 " + (BY - 4) + " L6 " + Y2;
    for (j = 0; j < m; j++) D += " q" + f(ww / 2) + " " + (j % 2 ? 9 : 17) + " " + f(ww) + " 0";
    var g = shape(D + " L" + (X + 20) + " " + (BY + 4) + " Z", TEAL, true, 2.8);
    for (j = 1; j < m; j++) g += P_("M" + f(6 + j * ww) + " " + Y2 + " q" + (j % 2 ? -7 : 7) + " -34 " + (j % 2 ? 2 : -3) + " " + (j % 2 ? -78 : -62), "#2c6a66", 2.4);
    g += P_("M" + (X - 40) + " " + f(e + 26) + " q-30 6 -58 24 M" + (X - 34) + " " + f(e + 52) + " q-26 4 -46 20", "#2c6a66", 2.4) + P_("M16 " + (BY + 6) + " C120 " + (BY - 4) + " 240 " + (BY + 2) + " " + (X - 22) + " " + (BY - 2), "#6fb0aa", 3, ' opacity=".6"');
    g += shape("M" + (X - 28) + " " + f(e - 3) + " Q" + (X - 6) + " " + f(e - 11) + " " + (X + 8) + " " + f(e + 4) + " Q" + (X + 22) + " " + f((e + Y2) / 2) + " " + (X + 24) + " " + (Y2 + 4) + " Q" + (X + 6) + " " + (Y2 + 14) + " " + (X - 14) + " " + (Y2 + 6) + " Q" + (X - 12) + " " + f((e + Y2) / 2) + " " + (X - 28) + " " + f(e - 3) + " Z", "#f4efe0", true, 2.6);
    var hk = clamp(up * 1.6 - 0.6); if (hk > 0) [[-12, 2], [2, 26]].forEach(function (q) { g += G(X + q[0], e + q[1], hk, R(-15, -10, 28, 21, SKINB, 2.4, 9) + P_("M-7 -9 v9 M0 -9 v10 M7 -8 v8", INK, 1.6)); });
    return g;
  }
  var b = Math.sin(t * 1.5) * (k == null ? 3 : k), top = "M" + X + " " + f(BY - 50 - b) + " C" + (X - 50) + " " + f(BY - 62 - b) + " " + (X - 110) + " " + f(BY - 65 - b * 0.6) + " 200 " + (BY - 60) + " C140 " + (BY - 55) + " 100 " + (BY - 53) + " 66 " + (BY - 54) + " C30 " + (BY - 54) + " 14 " + (BY - 34) + " 10 " + (BY - 4), Y = BY + 100, i, n = 6, w = (X + 14 - 6) / n, d = top + " L6 " + Y;
  for (i = 0; i < n; i++) d += " q" + f(w / 2) + " " + (i % 2 ? 9 : 17) + " " + f(w) + " 0";
  d += " L" + (X + 16) + " " + (BY + 4) + " Z"; var s = shape(d, TEAL, true, 2.8);
  for (i = 1; i < n; i++) s += P_("M" + f(6 + i * w) + " " + Y + " q" + (i % 2 ? -7 : 7) + " -34 " + (i % 2 ? 2 : -3) + " " + (i % 2 ? -78 : -62), "#2c6a66", 2.4);
  s += P_("M16 " + (BY + 6) + " C120 " + (BY - 4) + " 240 " + (BY + 2) + " " + (X - 22) + " " + (BY - 4), "#6fb0aa", 3, ' opacity=".7"');
  return s + shape("M" + (X - 26) + " " + f(BY - 55 - b) + " Q" + (X - 8) + " " + f(BY - 60 - b) + " " + (X + 4) + " " + f(BY - 48 - b) + " L" + (X + 22) + " " + (Y + 4) + " Q" + (X + 4) + " " + (Y + 14) + " " + (X - 16) + " " + (Y + 6) + " Z", "#f4efe0", true, 2.6);
}
// وش الراجل من قدام: وش faceE بشعر كيرلي وبيجامة، من غير دقن
function faceM(x, y, s, t, o) {
  o = o || {}; var g = faceE(0, 0, 1, t, o).split(SHIRT).join(PJ).split("#44698c").join(PJD);
  [[-186, -60, 34], [-196, -112, 40], [-176, -170, 44], [-138, -222, 46], [-86, -256, 48], [-26, -270, 50], [36, -268, 50], [94, -248, 48], [142, -212, 46], [178, -160, 44], [196, -106, 40], [186, -58, 32], [-110, -170, 40], [-50, -186, 42], [16, -190, 42], [78, -180, 42], [126, -148, 34]].forEach(function (c) { g += circle(c[0], c[1], c[2], HAIRC, false, 2.4); });
  [[-150, -190], [-90, -230], [-20, -240], [50, -232], [116, -200], [-60, -170], [30, -172]].forEach(function (c) { g += P_("M" + (c[0] - 16) + " " + (c[1] + 6) + " q14 -22 30 0", "#6a584c", 3.4); });
  return G(x, y, s, g);
}
// قطاع الراس بعين مقفولة (نايم)
function headShut(x, y, s, t) { return headPro(x, y, s, t, {}) + G(x, y, s, E(209, -2, 18, 10, "#f2c4a2", 0) + P_("M193 -2 q16 10 31 0", INK, 3) + P_("M199 4 l-3 6 M209 6 l0 7 M218 4 l3 6", INK, 2)); }
// ── شباك كبير: k = 0 ليل، 1 صبح ──
function skyWin(x, y, w, h, t, k) {
  var g = R(x, y, w, h, mix("#1d2540", "#a9d3e6", k), 0) + '<rect x="' + x + '" y="' + f(y + h * 0.5) + '" width="' + w + '" height="' + f(h * 0.5) + '" fill="' + mix("#2a3358", "#f8dfa6", k) + '" opacity=".8"/>', my = y + 74 + k * h, sy = y + h + 60 - k * h * 0.72;
  for (var i = 0; i < 14; i++) g += op((1 - k) * (0.4 + 0.6 * Math.abs(Math.sin(t * 1.3 + i * 1.7))), circle(x + 12 + hash(i) * (w - 24), y + 12 + hash(i + 9) * (h * 0.65), 2.6, "#fff8d8", false, 0));
  g += '<circle cx="' + (x + w * 0.7) + '" cy="' + f(my) + '" r="70" fill="url(#glowW)" opacity="' + f(0.4 * (1 - k)) + '"/>' + '<path d="M' + (x + w * 0.7 + 6) + ' ' + f(my - 30) + ' A32 32 0 1 0 ' + (x + w * 0.7 + 32) + ' ' + f(my + 10) + ' A26 26 0 0 1 ' + (x + w * 0.7 + 6) + ' ' + f(my - 30) + ' Z" fill="#f6e7a8" stroke="' + INK + '" stroke-width="2"/>';
  g += '<circle cx="' + (x + w * 0.36) + '" cy="' + f(sy) + '" r="110" fill="url(#glowW)"/>' + circle(x + w * 0.36, sy, 36, "#f7c64a", true, 2.4);
  var H = [[0, 60, 80], [54, 46, 120], [96, 60, 66], [150, 44, 104], [190, 70, 58]]; H.forEach(function (b) { g += R(x + b[0] * w / 250, y + h - b[2] * h / 300, b[1] * w / 250 + 2, b[2], mix("#141a30", "#b98d74", k), 1.6); });
  return R(x - 16, y - 16, w + 32, h + 32, "#e8dcc2", 3, 6) + clipD("M" + x + " " + y + " h" + w + " v" + h + " h" + (-w) + " Z", g) + R(x, y, w, h, "none", 2.6) + line(x + w / 2, y, x + w / 2, y + h, "#e8dcc2", 9) + line(x, y + h * 0.46, x + w, y + h * 0.46, "#e8dcc2", 9) + R(x - 34, y + h + 14, w + 68, 18, "#e8dcc2", 2.8, 4);
}
function alarm(x, y, s, t, ringing, hh) {   // hh الساعة بالأرقام
  var a = ringing ? Math.sin(t * 60) * 7 : 0, h = hh == null ? 7 : hh, g = "", ha = h / 12 * 6.283 - 1.571, ma = (h % 1) * 6.283 - 1.571;
  g += P_("M-24 40 L-34 58 M24 40 L34 58", INK, 8) + E(-28, -40, 19, 15, ORANGE, 2.4, ' transform="rotate(-35 -28 -40)"') + E(28, -40, 19, 15, ORANGE, 2.4, ' transform="rotate(35 28 -40)"') + circle(0, 0, 48, ORANGE, true, 2.8) + circle(0, 0, 37, "#f8f2e4", false, 2.2);
  for (var i = 0; i < 12; i++) { var b = i / 12 * 6.283; g += line(Math.cos(b) * 29, Math.sin(b) * 29, Math.cos(b) * 33, Math.sin(b) * 33, INK, 2.2); }
  g += line(0, 0, Math.cos(ha) * 17, Math.sin(ha) * 17, INK, 5) + line(0, 0, Math.cos(ma) * 26, Math.sin(ma) * 26, INK, 3.4) + circle(0, 0, 3.4, INK, false, 0);
  var o_ = G(x, y, s, g, a);
  if (ringing) for (i = 0; i < 3; i++) o_ += op(0.4 + 0.6 * Math.abs(Math.sin(t * 12 + i)), P_("M" + f(x - (62 + i * 13) * s) + " " + f(y - 34 * s) + " q" + f(-12 * s) + " " + f(26 * s) + " 0 " + f(52 * s) + " M" + f(x + (62 + i * 13) * s) + " " + f(y - 34 * s) + " q" + f(12 * s) + " " + f(26 * s) + " 0 " + f(52 * s), ORANGE, 3.6));
  return o_;
}
// ══ الأوضة: k 0 ليل → 1 صبح. o: ring, hh, noWin ══
function dayRoom(t, k, o) {
  o = o || {}; var s = nroom(t, { win: 0, wall: mix(NW, "#ecc9a6", k), floor: mix(NF, "#b08a68", k) });
  s += op(0.16 + 0.3 * k, '<path d="M60 130 H300 L560 900 H170 Z" fill="' + mix("#9fb4e6", "#fff1bd", k) + '"/>') + skyWin(70, 110, 230, 290, t, k);
  return o.noAl ? s : s + alarm(618, BY - 58, 0.95, t, o.ring, o.hh);
}
// ══ رسم الليلة: موجات النوم من 11 لـ7. p = لحد فين اترسمت (0..1)، o.last تكبير آخر مرة، o.n يبيّن الأرقام ══
var REM = [[0.1875, 0.02], [0.385, 0.042], [0.58, 0.06], [0.765, 0.076], [0.94, 0.058]], CX0 = 60, CX1 = 584, CY0 = 330, CY1 = 690;
function cx(p) { return lerp(CX0, CX1, p); }
function hypno(t, p, o) {
  o = o || {}; var s = R(26, 250, 588, 560, "#f8f2e4", 3, 16) + '<rect x="26" y="250" width="588" height="560" rx="16" fill="' + NW + '" opacity=".92"/>', P = [[0, 0], [0.03, 0.35], [0.07, 0.95], [0.13, 1]], i;
  for (i = 0; i < 5; i++) { var c = REM[i][0], w = REM[i][1]; P.push([c - w - 0.014, 0.5], [c - w + 0.004, 0.16], [c, 0.12], [c + w - 0.004, 0.16]); if (i < 4) { var n = REM[i + 1][0] - REM[i + 1][1], dp = [1, 0.8, 0.62, 0.5][i], a = c + w; P.push([a + 0.018, 0.5], [lerp(a, n, 0.4), dp], [lerp(a, n, 0.7), dp]); } }
  P.push([1, 0]);
  for (i = 0; i < 4; i++) s += line(CX0, CY0 + i * 120, CX1, CY0 + i * 120, "#fff", 1.4, ' opacity=".14"');
  for (i = 0; i < 5; i++) { var on = clamp((p - REM[i][0] + 0.01) / 0.03), x0 = cx(REM[i][0] - REM[i][1]), wd = REM[i][1] * 2 * (CX1 - CX0), hi = o.last != null ? (i === 4 ? 1 : 0.35) : 1; s += '<rect x="' + f(x0) + '" y="' + CY0 + '" width="' + f(wd) + '" height="' + (CY1 - CY0) + '" rx="6" fill="' + ORANGE + '" opacity="' + f((0.14 + 0.6 * on) * hi) + '"/>'; if (o.n !== 0) s += pbub(cx(REM[i][0]), CY0 - 30, on * 1.2, circle(0, 0, 23, "#f2c14e", false, 2.6) + T(ar(i + 1), 0, 11, 30, INK, 900)); }
  var Q = P.map(function (q) { return [cx(q[0]), CY0 + q[1] * (CY1 - CY0)]; }), d = smooth(Q);
  s += P_(d, "#ffffff", 3, ' opacity=".22"') + clipD("M0 200 H" + f(cx(p)) + " V820 H0 Z", P_(d, "#f8f2e4", 6));
  var k = 0; while (k < Q.length - 2 && Q[k + 1][0] < cx(p)) k++; var q0 = Q[k], q1 = Q[k + 1], r = clamp((cx(p) - q0[0]) / (q1[0] - q0[0])), yy = lerp(q0[1], q1[1], r);
  if (p < 0.995) s += '<circle cx="' + f(cx(p)) + '" cy="' + f(yy) + '" r="34" fill="url(#glowW)"/>' + circle(cx(p), yy, 9, "#f2c14e", false, 2.4);
  [["١١ بالليل", 0.07], ["٣ الفجر", 0.5], ["٧ الصبح", 0.93]].forEach(function (q) { s += T(q[0], cx(q[1]), 736, 24, "#e9dfc6", 700); });
  s += T("REM", 74, 312 - 26, 24, "#f2a07a", 900) + T("نوم عميق", 320, 782, 24, "#9fb4d6", 700);
  return s;
}

// ══ الدايرة كلها على رسمة واحدة: المخ فوق، سلك نازل للبوابة، شريان → إسفنجة → وريد ══
// o: na (قوة المادة)، open (البوابة 0..1)، sl (الحارس نايم)، fill (دم الإسفنجة)، vein (0 مفتوح .. 1 مقفول)، o2، day، lc (توهج الخلايا)
var GX = 236, VY = 640, SBX = 400, SBY = 520, SBW = 190, SBH = 220, LC = [212, 283];
function wire() { return [[LC[0], LC[1]], [204, 360], [170, 430], [190, 500], [GX, 536]]; }
function rcell(x, y, s, a, o2) { return G(x, y, s, E(0, 0, 15, 11, ART, 2) + E(0, 0, 7, 4.5, "#a3322b", 0) + (o2 ? circle(12, -11, 8, "#9fdcf0", false, 1.6) + circle(9, -14, 2.4, "#fff", false, 0) : ""), a); }
function guard(x, y, s, t, sl) {
  var P = lerpPose(POSE.STAND, POSE.SIT, sl); P.hd = lerp(0, 34, sl); if (!sl) { P.ua2 = -8; P.fa2 = -40; } var g = "";
  if (sl > 0.3) g += op((sl - 0.3) * 2, R(x - 30 * s, y - 8 * s, 48 * s, 9 * s, "#8c6a4a", 2.4, 3) + P_("M" + f(x - 26 * s) + " " + y + " V" + f(y + 40 * s) + " M" + f(x + 12 * s) + " " + y + " V" + f(y + 40 * s) + " M" + f(x - 28 * s) + " " + y + " V" + f(y - 56 * s), "#6d5038", 7));
  g += person(x, y - 10 * s * sl, s, P, { who: "zizo", eyes: sl > 0.5 ? 0 : 1 });
  var c = jw(x, y - 10 * s * sl, s, P, "C", 0);
  g += G(c[0], c[1], s, '<path d="M-13 -8 C-12 -20 12 -22 14 -9 Z" fill="#2f3f5e" stroke="' + INK + '" stroke-width="1.5"/><path d="M10 -9 q10 0 12 4 l-12 0 Z" fill="#1c2438" stroke="' + INK + '" stroke-width="1.2"/>' + circle(3, -14, 2.4, "#f2c14e", false, 0.8), P.tr + 90 + P.hd);
  return g;
}
function sponge(x, y, w, h, fl, t, o2) {
  var g = "", b = mix(SPD, "#d8584c", fl), hc = mix("#b98f62", "#a92f2b", fl), id = "M" + (x + 34) + " " + y + " H" + (x + w - 34) + " Q" + (x + w) + " " + y + " " + (x + w) + " " + (y + 34) + " V" + (y + h - 34) + " Q" + (x + w) + " " + (y + h) + " " + (x + w - 34) + " " + (y + h) + " H" + (x + 34) + " Q" + x + " " + (y + h) + " " + x + " " + (y + h - 34) + " V" + (y + 34) + " Q" + x + " " + y + " " + (x + 34) + " " + y + " Z", inn = "";
  for (var r = 0; r < 6; r++) for (var c = 0; c < 5; c++) { var i = r * 5 + c, px = x + (c + 0.5 + (hash(i) - 0.5) * 0.5) * w / 5, py = y + (r + 0.5 + (hash(i + 40) - 0.5) * 0.5) * h / 6, k = 1 + 0.25 * fl; inn += E(px, py, (9 + hash(i + 7) * 8) * k, (7 + hash(i + 17) * 7) * k, hc, 1.8, ' transform="rotate(' + f(hash(i) * 90) + ' ' + f(px) + ' ' + f(py) + ')"'); }
  if (fl > 0.1) for (i = 0; i < 12; i++) { var p = (t * 0.22 + hash(i)) % 1; inn += op(fl * Math.sin(p * 3.14) * 1.4, rcell(x + p * w * 0.95, y + h * (0.12 + 0.78 * hash(i + 3)) + Math.sin(t * 2 + i) * 6, 0.62, i * 40, o2)); }
  return R(x - 9, y - 9, w + 18, h + 18, "#f0c0a0", 3, 42) + shape(id, b, true, 2.8) + clipD(id, inn);
}
function sys(t, o) {
  o = o || {}; var na = o.na == null ? 1 : o.na, op_ = o.open || 0, sl = o.sl || 0, fl = o.fill || 0, vn = o.vein || 0, s = paper(), i, p, q;
  s += o.night ? headShut(220, 190, 0.62, t) : headPro(220, 190, 0.62, t, {});
  // مجموعة الخلايا في جذع المخ
  s += '<circle cx="' + LC[0] + '" cy="' + LC[1] + '" r="' + f(46 + 6 * Math.sin(t * 6)) + '" fill="url(#glowO)" opacity="' + f(na) + '"/>';
  for (i = 0; i < 7; i++) { var a = i * 0.9; s += circle(LC[0] + (i ? Math.cos(a) * 13 : 0), LC[1] + (i ? Math.sin(a) * 13 : 0), 7, mix("#8b8f99", "#f2b03a", na * (0.75 + 0.25 * Math.sin(t * 9 + i * 2))), false, 1.8); }
  // السلك والمادة
  var Wr = wire(); s += tube(Wr, 9, "#f3dca4");
  if (na > 0.02) for (i = 0; i < 9; i++) { p = (t * 0.4 + i / 9) % 1; q = along(Wr, p); s += op(na * 1.4, circle(q[0] + Math.sin(i * 3 + t * 3) * 7, q[1], 8.5, NADR, false, 2)); }
  // الوريد (طالع من تحت الإسفنجة) — بيتزنق لما تكبر
  var ex = 26 * fl, bx = SBX - ex * 0.3, by = SBY - ex, bw = SBW + ex * 0.9, bh = SBH + ex * 2;
  var vw = lerp(44, 9, vn), VP = [[SBX + 60, by + bh - 6], [SBX + 46, 826], [SBX - 60, 852], [-80, 852]];
  s += tube([[SBX - 40, 851], [-80, 852]], 44, "#9db1cf") + tube([[SBX + 60, by + bh - 6], [SBX + 52, 818], [SBX - 40, 851]], vw, "#9db1cf");
  s += flow([[SBX + 60, by + bh], [SBX + 52, 818], [SBX - 40, 851]], t, Math.round(5 * (1 - vn)), "#8a4a5c", 0.4, 7) + flow([[SBX - 40, 851], [-80, 852]], t, vn > 0.85 ? 0 : 6, "#8a4a5c", 0.3 * (1 - vn * 0.6), 9);
  // الشريان: جدار عضلي بيوسع مع الفتح
  var h1 = 30, h2 = lerp(11, 32, op_), wl = lerp(20, 11, op_);
  var top = function (m) { return "M-90 " + (VY - h1 - m) + " H" + (GX - 40) + " C" + GX + " " + (VY - h1 - m) + " " + GX + " " + f(VY - h2 - m) + " " + (GX + 44) + " " + f(VY - h2 - m) + " H" + SBX; }, bot = function (m) { return " V" + f(VY + h2 + m) + " H" + (GX + 44) + " C" + GX + " " + f(VY + h2 + m) + " " + GX + " " + (VY + h1 + m) + " " + (GX - 40) + " " + (VY + h1 + m) + " H-90 Z"; };
  s += shape(top(wl) + bot(wl), WALLM, true, 3) + shape(top(0) + bot(0), "#f7d9cf", false, 2.4);
  for (i = 0; i < 9; i++) { p = (t * 0.28 + i / 9) % 1; var xx = lerp(-80, GX - 34, op_ > 0.3 ? p : Math.min(p, 0.2 + i * 0.09)); s += rcell(xx, VY + (hash(i) - 0.5) * 32, 0.8, i * 50 + t * 20, o.o2); }
  if (op_ > 0.2) for (i = 0; i < 7; i++) { p = (t * 0.5 + i / 7) % 1; s += op(op_, rcell(lerp(GX - 34, SBX + 8, p), VY + (hash(i + 5) - 0.5) * 34 * op_, 0.8, i * 70 + t * 30, o.o2)); }
  else for (i = 0; i < 2; i++) { p = (t * 0.25 + i / 2) % 1; s += rcell(lerp(GX + 6, SBX, p), VY, 0.5, 0, 0); }
  // البوابة
  var gy = VY - 52 - op_ * 58; s += R(GX - 24, VY - 118, 10, 176, "#6b6f78", 2.6, 3) + R(GX + 14, VY - 118, 10, 176, "#6b6f78", 2.6, 3) + R(GX - 34, VY - 128, 68, 16, "#6b6f78", 2.6, 4) + R(GX - 14, gy, 28, 92, "#e2b23c", 2.6, 3);
  s += clipD("M" + (GX - 14) + " " + f(gy) + " h28 v92 h-28 Z", [0, 1, 2, 3, 4].map(function (j) { return P_("M" + (GX - 24) + " " + f(gy + j * 26) + " l48 -22", INK, 8); }).join(""));
  s += sponge(bx, by, bw, bh, fl, t, o.o2);
  // الحارس واقف جنب البوابة على رصيف تحت الشريان
  if (o.guard !== 0) s += R(GX - 176, 800, 156, 12, "#8c6a4a", 2.6, 3) + guard(GX - 96 - 28 * sl, 800 - 93 * 1.02 + 48 * sl, 1.02, t, sl) + (sl > 0.6 ? zzz(GX - 100, 690, t, 1, BLUE) : "");
  return s;
}
function dayBadge(x, y, k, day) { return pbub(x, y, k, card(-56, -44, 112, 88, day ? "#f8e7b0" : NW) + (day ? sunS(0, 0, 20, 0) : G(0, 0, 1, '<path d="M4 -26 A28 28 0 1 0 28 8 A23 23 0 0 1 4 -26 Z" fill="#f6e7a8" stroke="' + INK + '" stroke-width="2"/>'))); }
// أتوبيس من الجنب، وشه لليمين
function bus(x, y, s, t) {
  var g = shape("M-190 -20 V-150 Q-190 -176 -164 -176 H150 Q186 -176 192 -130 L200 -60 V-20 Z", "#c4532c", true, 3.2) + R(-190, -76, 390, 14, "#f4e6c4", 2);
  for (var i = 0; i < 4; i++) g += R(-172 + i * 74, -156, 60, 62, "#cfe3ea", 2.6, 6) + (i !== 2 ? circle(-142 + i * 74, -112, 14, SKINB, false, 2) + shape("M" + (-166 + i * 74) + " -94 q24 -24 48 0 Z", [BLUE, OLIVE, PJ, "#8a5a7a"][i], false, 2) : "");
  g += shape("M132 -156 H156 Q168 -156 172 -130 L178 -94 H132 Z", "#cfe3ea", false, 2.6) + circle(192, -42, 9, "#f8e7b0", false, 2);
  [-120, 120].forEach(function (w) { g += circle(w, -14, 34, "#2b2a2a", false, 3) + G(w, -14, 1, circle(0, 0, 16, "#b9bdc2", false, 2) + line(-14, 0, 14, 0, INK, 3) + line(0, -14, 0, 14, INK, 3), t * 400); });
  for (i = 0; i < 4; i++) { var p = (t * 1.3 + i / 4) % 1; g += op(1 - p, circle(-206 - p * 80, -22 - p * 24, 9 + p * 17, "#c9c4b8", false, 1.8)); }
  return G(x, y + Math.sin(t * 16) * 2, s, g);
}

function ambul(x, y, s, t) { var on = Math.sin(t * 12) > 0; return G(x, y, s, '<circle cx="-20" cy="-190" r="60" fill="' + (on ? "#e0424b" : "#4f7fd0") + '" opacity=".3"/>' + R(-34, -186, 40, 24, on ? "#e0424b" : "#4f7fd0", 2.6, 6) + shape("M-190 -160 H70 L150 -90 L196 -78 V0 H-190 Z", "#fbf8f0", true, 3.4) + shape("M80 -146 L138 -92 H80 Z", "#bfe3f2", false, 3) + R(-190, -62, 386, 18, "#d8483c", 0) + P_("M-90 -142 V-82 M-120 -112 H-60", "#d8483c", 15) + circle(-110, 4, 32, "#33373d", false, 3) + circle(-110, 4, 13, "#c3ccd2", false, 2) + circle(116, 4, 32, "#33373d", false, 3) + circle(116, 4, 13, "#c3ccd2", false, 2)); }
// ══ الجزء السادس: نتيجة الأسبوع، الدكتور، الطوارئ، طوابع البوستة ══
function calWeek(x, y, t, u, seq) {   // seq: 1 حصل، 0 لأ
  var g = card(-270, -120, 540, 240) + R(-270, -120, 540, 56, ORANGE, 2.6, 14) + T("الأسبوع", 0, -80, 34, "#fff", 900);
  ["س", "ح", "ن", "ث", "ر", "خ", "ج"].forEach(function (n, i) { var cx_ = 222 - i * 74, k = (u - 0.15 - i * 0.24) / 0.25; g += T(n, cx_, -26, 28, INK, 800) + R(cx_ - 31, -6, 62, 96, "#fff8e8", 2.2, 8) + pbub(cx_, 42, k, seq[i] ? circle(0, 0, 25, OLIVE, false, 2.4) + P_("M-11 1 L-3 9 L12 -8", "#fff", 6) : circle(0, 0, 25, "#cdc9bb", false, 2.4) + P_("M-11 0 H11", INK, 6)); });
  return G(x, y, 1, g);
}
function oldDoc(x, y, s, t, o) {   // دكتور زمان من قدام: شعر أبيض، نضارة مدورة، بالطو
  var g = faceE(0, 0, 1, t, o).split(HAIRC).join("#d8d5cc").split(SHIRT).join("#f3f0e6").split("#44698c").join("#cfcabb").split("#57493f").join("#9b978b");
  [-1, 1].forEach(function (d) { g += '<circle cx="' + 86 * d + '" cy="0" r="64" fill="#fff" fill-opacity=".14" stroke="' + INK + '" stroke-width="7"/>'; });
  g += P_("M-22 -4 Q0 -16 22 -4 M-150 -6 L-184 -16 M150 -6 L184 -16", INK, 7) + shape("M0 134 C-30 120 -70 128 -104 152 C-70 172 -30 170 0 156 C30 170 70 172 104 152 C70 128 30 120 0 134 Z", "#d8d5cc", true, 3) + shape("M0 398 L-40 380 L-40 424 L0 406 L40 424 L40 380 Z", ORANGE, false, 3);
  return G(x, y, s, g);
}
var STC = ["#d9896a", "#7fa3bd", "#a9b56b", "#dcb35a"];
function stampPic(i) {   // 60×76، الأصل في النص
  var g = [shape("M-24 20 L-4 -14 L16 20 Z", "#f4e0a8", true, 1.8) + circle(16, -18, 6, "#f7c64a", false, 1.4), P_("M0 22 C2 6 0 -4 -2 -10", "#6b4a2c", 4) + P_("M-2 -10 q-14 -8 -20 4 M-2 -10 q14 -10 22 2 M-2 -10 q-6 -14 -16 -12 M-2 -10 q8 -14 16 -10", "#3f6b3a", 4), shape("M-22 12 H22 L14 24 H-14 Z", "#8c5a3a", false, 1.8) + shape("M0 8 V-24 L20 8 Z", "#fff", false, 1.8), circle(0, 0, 17, "#f8f2e4", false, 1.8) + P_("M-8 0 q8 -14 16 0 q-8 12 -16 0", INK, 2.4)][i % 4];
  return g;
}
function stamp(x, y, s, i, rot) {   // طابع بحروف مخرّمة
  var g = R(-34, -44, 68, 88, "#fbf6e6", 2.2, 2), k; for (k = 0; k < 6; k++) g += circle(-28 + k * 11.2, -44, 3.2, PAPER, false, 1) + circle(-28 + k * 11.2, 44, 3.2, PAPER, false, 1);
  return G(x, y, s, g + R(-27, -36, 54, 72, STC[i % 4], 1.6, 1) + stampPic(i), rot);
}
// شريط الطوابع: 5 جنب بعض، بين كل اتنين تخريم
function strip(x, y, s, t, n, wave) { var g = "", i; for (i = 0; i < n; i++) g += stamp((i - (n - 1) / 2) * 68, Math.sin(t * 2 + i * 0.8) * (wave || 0), 1, i, 0); for (i = 1; i < n; i++) g += line((i - n / 2) * 68, -42, (i - n / 2) * 68, 42, INK, 2.4, ' stroke-dasharray="1 7"'); return G(x, y, s, g); }
// حلقة طوابع لوحدها: close 0 (شريط مفرود) .. 1 (حلقة)، tear 0..1 بتتقطع من قدام
function ringS(x, y, s, t, close, tear) {
  var N = 8, g = [], i, rx = 170, ry = 46, gap = tear * 0.32;
  for (i = 0; i < N; i++) {
    var a = (i + 0.5) / N * 6.283 + 1.571, dd = ((i + 0.5) / N - 0.5) * 2, a2 = a + (dd < 0 ? gap * (1 + dd * -1 - 1 + 0) : 0), sg = i < N / 2 ? 1 : -1, pull = Math.max(0, 1 - Math.abs((i < N / 2 ? i : N - 1 - i)) / 2) * tear;
    var ang = a + sg * pull * 0.42, X = Math.cos(ang) * rx * (1 + pull * 0.22), Y = Math.sin(ang) * ry + pull * 26, wx = Math.max(0.16, Math.abs(Math.sin(ang))), fr = Math.sin(ang) > 0;
    var lx = ((i + 0.5) - N / 2) * 68, px = lerp(lx * 0.95, X, close), py = lerp(0, Y, close), sx = lerp(1, wx * 1.92, close);
    g.push([lerp(0, Math.sin(ang), close), '<g transform="translate(' + f(px) + ' ' + f(py) + ') rotate(' + f(sg * -pull * 16) + ') scale(' + f(sx) + ' 1.25)">' + (fr || close < 0.5 ? stamp(0, 0, 1, i, 0) : R(-34, -44, 68, 88, "#e6dcc0", 2.2, 2) + '<rect x="-34" y="-44" width="68" height="88" fill="url(#hatch)"/>') + '</g>']);
  }
  g.sort(function (p, q) { return p[0] - q[0]; }); return G(x, y, s, g.map(function (q) { return q[1]; }).join(""));
}
function glucose(x, y, s, t) { return G(x, y, s, R(-44, -70, 88, 130, "#46698a", 3, 18) + R(-32, -56, 64, 46, "#d9ead0", 2.4, 6) + T(ar(180 + Math.round(4 * Math.sin(t * 3))), 0, -22, 30, INK, 900) + circle(0, 20, 13, "#f8f2e4", false, 2.4) + R(-9, 60, 18, 40, "#fbf6e6", 2.4, 2) + dropS(0, 118, 0.6, ART)); }
function hospital(x, y, t) { var g = R(-150, -330, 300, 330, "#f3ead6", 3, 4) + R(-150, -330, 300, 330, "url(#hatch)", 0) + R(-60, -396, 120, 80, "#fbf8f0", 3, 6) + P_("M0 -384 V-328 M-28 -356 H28", "#d8483c", 16), i; for (i = 0; i < 9; i++) if (i !== 7) g += R(-118 + (i % 3) * 88, -300 + Math.floor(i / 3) * 92, 60, 58, "#f6df9a", 2.4, 3); return G(x, y, 1, g + R(-36, -96, 72, 96, "#9fc3d2", 2.8, 3) + line(0, -96, 0, 0, INK, 2.4)); }
