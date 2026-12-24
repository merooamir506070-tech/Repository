// ══════════════ فيديو «ليه الخصيتين بتنكمش في الميه الساقعة؟» ══════════════
// العالم 640×1045 والنص (320, 522). الرسمة المشتركة: قطاع أمامي قريب للكيس من جوه، sac(t, o).
// o.c: من -1 (حر، نازل ومفرود) لـ0 (عادي) لـ1 (ساقعة، مشدود لفوق ومكرمش). حجم الخصية ثابت في كل الحالات.
var FY = 930, MS = 2.7;
var RED = "#d9483e", COLD = "#4f8fc4", COLDL = "#bfe0f2", SKX = "#f0cdb4", SKXD = "#d9a184", CAV = "#fbe9dc", DART = "#c9574a", CREM = "#a8623a", TESC = "#f7e3c8", TESL = "#d9b48c", EPIC = "#e0a06a",
    VEINB = "#4f7fbf", ARTR = "#d9483e", NERV = "#e0a92c", TILEA = "#dcebee", TILEB = "#bcd3d8", SHORTC = "#e08a3c", SHORTD = "#c06f28", SKM = "#e6b08a", SKMD = "#d0946c", GRN = "#5f8f3f";

// ══ الراجل الجديد بشورت بحر: وشه لليمين، (x, y) = الحوض ══ o: shake, eyes, mouth, wet, flip, towel
function dude(x, y, s, P, t, o) {
  o = o || {}; var J = joints(P), g = "", ax = dir(P.tr), fw = dir(P.tr + 90), A = function (u, v) { return [ax[0] * u + fw[0] * v, ax[1] * u + fw[1] * v]; };
  var foot = function (p, a) { return G(p[0], p[1], 1, '<path d="M-6 -5 C0 -8 6 -5 13 -1 C20 0 23 2 22 5 L-6 5 C-9 2 -8 -3 -6 -5 Z" fill="' + SKM + '" stroke="' + INK + '" stroke-width="1.5"/><path d="M17 1 v3 M20 2 v2" stroke="' + INK + '" stroke-width=".7"/>', a - 90); };
  var shortL = function (K, col) { var e = lp([0, 0], K, 0.86); return '<path d="' + taperPath([0, 0], e, 25, 23) + '" fill="' + col + '" stroke="' + INK + '" stroke-width="1.8" stroke-linejoin="round"/><path d="' + taperPath(lp([0, 0], K, 0.7), lp([0, 0], K, 0.76), 23, 23) + '" fill="#fff" opacity=".85"/>'; };
  g += limb2(J.S, J.E2, J.W2, 10, 8, 6.5, SKMD) + handR(J.W2, P.fa2, SKMD);
  g += limb2(J.H, J.K2, J.A2, 18, 12.5, 8.5, SKMD) + foot(J.A2, P.sh2) + shortL(J.K2, SHORTD);
  var tp = [[0, -12], [12, -11.5], [24, -9.5], [40, -13], [52, -13.5], [60, -10], [63, 9], [55, 14], [44, 15], [30, 11.5], [16, 11], [4, 12], [-3, 8]].map(function (q) { return A(q[0], q[1]); }), d = smoothP(tp.concat([tp[0]])) + " Z";
  g += '<path d="' + d + '" fill="' + SKM + '" stroke="' + INK + '" stroke-width="2"/><path d="' + d + '" fill="url(#hatch)" opacity=".25"/>';
  var q1 = A(44, 13), q2 = A(40, 5), q3 = A(30, 10), q4 = A(29, 6), q5 = A(21, 10), q6 = A(20, 6);
  g += '<path d="M' + f(q1[0]) + ' ' + f(q1[1]) + ' Q' + f(A(38, 10)[0]) + ' ' + f(A(38, 10)[1]) + ' ' + f(q2[0]) + ' ' + f(q2[1]) + ' M' + f(q3[0]) + ' ' + f(q3[1]) + ' L' + f(q4[0]) + ' ' + f(q4[1]) + ' M' + f(q5[0]) + ' ' + f(q5[1]) + ' L' + f(q6[0]) + ' ' + f(q6[1]) + '" stroke="' + INK + '" stroke-width="1" fill="none" opacity=".5"/>';
  g += '<path d="' + taperPath(A(60, 1), add(J.N, P.tr, 2), 11, 9.5) + '" fill="' + SKM + '" stroke="' + INK + '" stroke-width="1.5"/>';
  g += G(J.C[0], J.C[1], 1, dudeHead(o), P.tr + 90 + P.hd);
  g += limb2(J.H, J.K1, J.A1, 19, 13, 9, SKM) + foot(J.A1, P.sh1) + shortL(J.K1, SHORTC);
  g += '<path d="' + smoothP([A(9, -12.5), A(0, -13), A(-6, -10), A(-7, 9), A(0, 13), A(9, 12)]) + ' Z" fill="' + SHORTC + '" stroke="' + INK + '" stroke-width="1.8"/>' + line(A(8, 9)[0], A(8, 9)[1], A(1, 11)[0], A(1, 11)[1], "#fff", 1.6);
  if (o.towel) g += '<path d="' + smoothP([A(66, -8), A(62, 12), A(36, 16), A(34, 7), A(54, 4), A(56, -4), A(30, -10), A(32, -18), A(60, -15)]) + ' Z" fill="#7fb0a8" stroke="' + INK + '" stroke-width="1.7"/>';
  g += limb2(J.S, J.E1, J.W1, 10.5, 8.5, 7, SKM) + handR(J.W1, P.fa1, SKM);
  if (o.wet) for (var i = 0; i < 6; i++) { var p = wrap(t * 0.7 + i / 6, 0, 1); g += op(1 - p, dropS(-9 + hash(i) * 20, -52 + hash(i + 4) * 22 + p * 14, 0.1, COLDL)); }
  var sx = o.shake ? Math.sin(t * 55) * 1.1 * o.shake : 0;
  return '<g transform="translate(' + f(x + sx * s) + ' ' + f(y) + ') scale(' + f(s * (o.flip ? -1 : 1)) + ' ' + f(s) + ')">' + g + '</g>';
}
function dudeHead(o) {   // شعر أسود مموّج مفروق على جنب، سوالف وذقن خفيفة
  var g = '<path d="M-10 -7 C-9 -14 -2 -17 4 -16 C10 -15 13 -10 13 -4 L13.5 -1 L16.4 3 L13.5 4 L13.5 6 C13 7 12.5 8 13 9 C12 11 10 13 6 13 C3 13 1 12 -1 10 C-4 10 -8 8 -10 4 C-12 0 -11 -4 -10 -7 Z" fill="' + SKM + '" stroke="' + INK + '" stroke-width="1.5" stroke-linejoin="round"/>';
  g += '<path d="M-1 7 C1 11 5 12.6 8 12.4 C11 12 12.6 10.6 12.8 9 C10 10 5 9.6 1.6 5 Z" fill="#241c18" opacity=".32"/>';
  g += '<path d="M-3 -2 C-1 -4 2 -3 2 0 C2 3 0 5 -2 4 C-3 3 -4 1 -3 -2 Z" fill="' + SKM + '" stroke="' + INK + '" stroke-width="1.1"/>';
  g += '<path d="M-11 3 C-14 -4 -13 -13 -7 -17 C-3 -21 2 -19 4 -19.5 C10 -21 15 -17 15 -12 C15 -9 13 -8 12 -9 C9 -8 6 -9 3 -11 C2 -8 1 -7 0.6 -3.6 C-1 -4.6 -3 -4 -4 -2 C-5 1 -8 4 -11 3 Z" fill="#241c18" stroke="' + INK + '" stroke-width="1.2" stroke-linejoin="round"/><path d="M-9 -9 q5 -6 11 -6 M4 -13 q4 -3 8 -1" stroke="#54433a" stroke-width="1.1" fill="none"/>';
  g += o.eyes === 0 ? '<path d="M6.4 -3.4 l4.6 1 l-4.6 1.2" stroke="' + INK + '" stroke-width="1.1" fill="none"/>' : '<path d="M6.3 -3.2 q2.6 -2 5.2 0 q-2.4 1.8 -5.2 0 Z" fill="#fff" stroke="' + INK + '" stroke-width=".9"/>' + circle(9.6, -3.1, 1.3, "#2a1c14", false, 0);
  g += '<path d="M5.6 -6.8 q3.4 ' + (o.sad ? "-2.4 7 1" : "-1.6 7 -.2") + '" stroke="#241c18" stroke-width="1.6" fill="none" stroke-linecap="round"/>';
  g += o.mouth === "o" ? E(11, 7.4, 1.8, 2.1, "#6a2a26", 0.9) : o.mouth === "smile" ? '<path d="M8 6 q3 3.4 5.4 0.2 Z" fill="#fff" stroke="' + INK + '" stroke-width="1"/>' : o.mouth === "teeth" ? R(8.6, 5.6, 4.8, 2.6, "#fff", 0.9, 0.6) + line(11, 5.6, 11, 8.2, INK, 0.6) : '<path d="M9.8 7 q2 0.4 3.6 -0.2" stroke="' + INK + '" stroke-width="1.1" fill="none"/>';
  return g;
}
var HIPY = FY - 95 * MS + 0;
var P_STAND = POSE.STAND, P_FLINCH = { tr: -84, th1: 74, sh1: 104, th2: 88, sh2: 100, ua1: 40, fa1: -100, ua2: 50, fa2: -115, hd: 8 },
    P_THINK = { tr: -90, th1: 92, sh1: 90, th2: 86, sh2: 90, ua1: 72, fa1: -72, ua2: 80, fa2: 10, hd: 6 }, P_PROUD = { tr: -93, th1: 80, sh1: 88, th2: 100, sh2: 94, ua1: 130, fa1: 25, ua2: -10, fa2: -100, hd: -3 },
    P_PAIN = { tr: -48, th1: 70, sh1: 104, th2: 82, sh2: 106, ua1: 100, fa1: 128, ua2: 92, fa2: 122, hd: 16 }, P_HOT = { tr: -92, th1: 88, sh1: 90, th2: 94, sh2: 92, ua1: -40, fa1: -128, ua2: 95, fa2: 88, hd: -4 };

// ══ أدوات صغيرة ══
function flake(x, y, s, rot) { var g = ""; for (var i = 0; i < 6; i++) g += '<g transform="rotate(' + i * 60 + ')">' + line(0, 0, 0, -30, COLD, 4) + line(0, -20, -8, -28, COLD, 3) + line(0, -20, 8, -28, COLD, 3) + '</g>'; return G(x, y, s, g, rot); }
function therm(x, y, h, v, col) { var g = R(-15, -h, 30, h + 10, "#fff", 2.6, 15) + circle(0, 20, 27, col, false, 2.6) + R(-7, -h * v, 14, h * v + 10, col, 0, 6); for (var i = 1; i < 7; i++) g += line(15, -h * i / 7, i % 2 ? 23 : 29, -h * i / 7, INK, 2); return G(x, y, 1, g); }
function heatW(x, y, t, k, col, n, sp) { var s = ""; n = n || 3; for (var i = 0; i < n; i++) { var p = wrap(t * 0.55 + i / n, 0, 1); s += op(k * Math.sin(p * Math.PI), '<path d="M' + f(x + (i - (n - 1) / 2) * (sp || 40)) + ' ' + f(y + p * 90) + ' q12 14 0 28 q-12 14 0 28" stroke="' + (col || ORANGE) + '" stroke-width="6" fill="none" stroke-linecap="round"/>'); } return s; }
function sperm(x, y, s, a, t, i) { var w = 7 * Math.sin(t * 13 + i); return G(x, y, s, '<path d="M-8 0 q-9 ' + f(w) + ' -18 0 q-9 ' + f(-w) + ' -18 0" stroke="' + INK + '" stroke-width="2.4" fill="none" stroke-linecap="round"/>' + E(0, 0, 11, 7.5, "#fffdf6", 2) , a); }
function watch(x, y, s, p, t) { return G(x, y, s, R(-9, -74, 18, 16, "#8f949b", 2.2, 3) + circle(0, 0, 60, "#fbf8ee", false, 4) + (p > 0.002 ? '<path d="M0 0 L0 -50 A50 50 0 ' + (p > 0.5 ? 1 : 0) + ' 1 ' + f(50 * Math.sin(p * 6.283)) + ' ' + f(-50 * Math.cos(p * 6.283)) + ' Z" fill="' + ORANGE + '" opacity=".35"/>' : "") + line(0, 0, 44 * Math.sin(p * 6.283), -44 * Math.cos(p * 6.283), INK, 4) + circle(0, 0, 5, INK, false, 0)); }
function winC(x, y, r, k, inner) { k = pop(k); if (k <= 0) return ""; var id = "wc" + (++CLIPN); return G(x, y, k, circle(6, 7, r, INK, false, 0) + '<clipPath id="' + id + '"><circle r="' + r + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g><circle r="' + r + '" fill="none" stroke="' + INK + '" stroke-width="4"/>'); }

// ══ خصية: مقطع بفصوص، والبربخ على الجنب (side = -1 شمال الشاشة) ══
function tst(x, y, s, side, o) {
  o = o || {}; var g = "";
  if (o.glow) g += op(o.glow, '<ellipse rx="66" ry="80" fill="url(#glowO)"/>');
  g += shape("M" + side * 8 + " -52 C" + side * 44 + " -56 " + side * 54 + " -14 " + side * 43 + " 28 C" + side * 38 + " 50 " + side * 20 + " 54 " + side * 10 + " 46 Z", EPIC, true, 2.4);
  g += E(0, 0, 35, 47, o.fill || TESC, 2.8);
  for (var i = -2; i <= 2; i++) g += '<path d="M' + side * 26 + ' ' + i * 4 + ' Q' + -side * 4 + ' ' + i * 15 + ' ' + -side * (30 - Math.abs(i) * 6) + ' ' + i * 17 + '" stroke="' + TESL + '" stroke-width="2" fill="none"/>';
  g += '<ellipse rx="35" ry="47" fill="url(#hatch)" opacity=".28"/>';
  return G(x, y, s, g);
}

// ══ الرسمة المشتركة ══ مقاسات الكيس حسب c
function sacG(c) { var cold = Math.max(0, c), hot = Math.max(0, -c); return { w: 142 - 14 * cold + 2 * hot, H: 372 - 136 * cold + 84 * hot, ty: 706 - 128 * cold + 88 * hot, dx: 60 - 2 * cold, wr: 5 * cold + 1.6 * (1 - cold) * (1 - hot), dw: 9 + 11 * cold - 3 * hot, sk: 9 + 5 * cold - 2 * hot }; }
var YT = 470;
function sacPath(w, H, wr) { var P = [], N = 130; for (var i = 0; i <= N; i++) { var a = Math.PI * i / N, ca = Math.cos(a), sa = Math.sin(a), y = H * Math.pow(sa, 0.8), x = -w * (ca < 0 ? -1 : 1) * Math.pow(Math.abs(ca), 0.6) * (0.8 + 0.27 * Math.sin(Math.min(1, y / H * 1.5) * 1.57)), r = 1 + wr / 110 * Math.sin(a * 36) * Math.min(1, sa * 3); P.push([320 + x * r, YT + y * (1 + (r - 1) * 0.5)]); } return poly(P); }
// o: c, dart (إضاءة العضلة الرفيعة), crem (إضاءة العضلة الرافعة), warm (دفا الجسم), nerve 0..1, drops, bone, heat (حرارة خارجة)
function sac(t, o) {
  o = o || {}; var c = o.c || 0, g = sacG(c), s = o.bg || paper(), i;
  // الجسم: بطن من تحت وفخدين
  var body = "M70 -120 C64 120 30 260 26 420 C20 640 40 860 60 1300 L196 1300 C188 1000 182 800 172 640 C168 550 190 480 236 464 L404 464 C450 480 472 550 468 640 C458 800 452 1000 444 1300 L580 1300 C600 860 620 640 614 420 C610 260 576 120 570 -120 Z";
  s += shape(body, SKX, false, 3) + '<path d="' + body + '" fill="url(#hatch)" opacity=".16"/>';
  s += op(o.warm == null ? 0.35 : o.warm, clipD(body, '<ellipse cx="320" cy="' + f(270) + '" rx="' + f(300 + 10 * Math.sin(t * 3)) + '" ry="290" fill="url(#glowO)"/>'));
  // عضم الحوض والعانة
  var hip = "M96 190 C70 250 92 330 170 372 L292 420 C308 424 312 404 304 392 L236 350 C196 330 176 290 172 240 C166 196 116 160 96 190 Z";
  s += op(o.bone == null ? 0.85 : o.bone, shape(hip, BONE, true, 2.2) + '<g transform="translate(640 0) scale(-1 1)">' + shape(hip, BONE, true, 2.2) + '</g>' + R(306, 388, 28, 40, "#cfe0e6", 2, 8));
  if (o.nerve != null) {   // حبل شوكي وأعصاب
    for (i = 0; i < 5; i++) s += R(294, 96 + i * 48, 52, 38, BONE, 2.2, 9);
    s += '<path d="M320 60 V340" stroke="' + NERV + '" stroke-width="9" opacity=".9"/>';
  }
  // الكيس: جلد ثم عضلة رفيعة ثم الفراغ
  var dO = sacPath(g.w, g.H, g.wr), dD = sacPath(g.w - g.sk, g.H - g.sk, g.wr * 0.9), dI = sacPath(g.w - g.sk - g.dw, g.H - g.sk - g.dw, g.wr * 0.5);
  s += '<path d="' + dO + '" fill="' + SKXD + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>';
  if (o.dart) s += op(o.dart * (0.6 + 0.35 * Math.sin(t * 6)), '<path d="' + dD + '" fill="none" stroke="#ffb27a" stroke-width="15"/>');
  s += '<path d="' + dD + '" fill="' + DART + '" stroke="' + INK + '" stroke-width="1.6"/><path d="' + dI + '" fill="' + CAV + '" stroke="' + INK + '" stroke-width="1.6"/>';
  s += line(320, YT + 6, 320, YT + g.H - g.sk - g.dw, DART, 4);
  s += '<path d="M' + (320 - g.w * 0.8 + 2) + ' ' + YT + ' H' + (320 + g.w * 0.8 - 2) + '" stroke="' + SKX + '" stroke-width="9"/>';
  // الحبل المنوي: العضلة الرافعة حواليه شريان ووريد
  [-1, 1].forEach(function (sd) {
    var tx = 320 + sd * g.dx, top = g.ty - 58, C = [[320 + sd * 186, 262], [320 + sd * 150, 350], [320 + sd * 92, 432], [320 + sd * 66, lerp(446, top, 0.45)], [tx, top + 6]];
    var cw = 26 + 9 * Math.max(0, c);
    if (o.crem) s += op(o.crem * (0.6 + 0.35 * Math.sin(t * 6)), '<path d="' + smooth(C) + '" stroke="#ffb27a" stroke-width="' + f(cw + 24) + '" fill="none" stroke-linecap="round"/>');
    s += tube(C, cw, CREM);
    for (i = 1; i < 12; i++) { var q = along(C, i / 12); s += '<path d="M' + f(q[0] - cw * 0.42) + ' ' + f(q[1] - 3) + ' q' + f(cw * 0.42) + ' 9 ' + f(cw * 0.84) + ' 0" stroke="#7d4526" stroke-width="2" fill="none"/>'; }
    s += tube(C.map(function (q) { return [q[0] - 5, q[1]]; }), 4, ARTR) + tube(C.map(function (q) { return [q[0] + 5, q[1]]; }), 5, VEINB);
    // حمالة من العضلة نازلة حوالين الخصية
    s += '<path d="M' + f(tx - 14) + ' ' + f(top) + ' C' + f(tx - 66) + ' ' + f(top + 24) + ' ' + f(tx - 58) + ' ' + f(g.ty + 58) + ' ' + f(tx) + ' ' + f(g.ty + 62) + ' C' + f(tx + 58) + ' ' + f(g.ty + 58) + ' ' + f(tx + 66) + ' ' + f(top + 24) + ' ' + f(tx + 14) + ' ' + f(top) + '" stroke="' + CREM + '" stroke-width="' + f(4 + 2 * Math.max(0, c)) + '" fill="none" opacity=".75"/>';
    s += tst(tx, g.ty, 1.04, sd, { glow: o.tglow });
  });
  if (o.nerve != null) {
    var NP = [[320, 336], [262, 372], [212, 440], [320 - g.w + 6, YT + 70], [320 - g.w + 14, YT + g.H * 0.6]], UP = [[112, 760], [104, 600], [120, 430], [210, 330], [320, 300]];
    s += '<path d="' + smooth(UP) + '" stroke="' + INK + '" stroke-width="8" fill="none"/><path d="' + smooth(UP) + '" stroke="' + NERV + '" stroke-width="5" fill="none"/><path d="' + smooth(NP) + '" stroke="' + INK + '" stroke-width="8" fill="none"/><path d="' + smooth(NP) + '" stroke="' + NERV + '" stroke-width="5" fill="none"/>';
    s += op(clamp(o.nerve * 2), flow(UP, t, 5, "#fff27a", 0.7, 8)) + op(clamp(o.nerve * 2 - 1), flow(NP, t, 5, "#fff27a", 0.7, 8));
  }
  if (o.drops) for (i = 0; i < 16; i++) { var p = wrap(t * 0.8 + hash(i), 0, 1), dx = 40 + hash(i + 7) * 560; s += op(o.drops * (1 - p * p), dropS(dx, 480 + p * 520, 0.42, COLDL)); }
  if (o.heat) { [-1, 1].forEach(function (sd) { for (i = 0; i < 3; i++) { var p2 = wrap(t * 0.6 + i / 3, 0, 1), y2 = YT + g.H * (0.35 + i * 0.22), x0 = 320 + sd * (g.w + 6 + p2 * 46); s += op(o.heat * Math.sin(p2 * Math.PI), arrow(x0, y2, x0 + sd * 26, y2 + 4, ORANGE, 6 * Math.max(0.6, o.heat), 1)); } }); }
  return s;
}

// ══ الحمام ══
function bathC(t, o) {
  o = o || {}; var s = R(-600, -600, 1840, FY + 600, TILEA, 0), i;
  for (i = -10; i < 22; i++) s += line(i * 58, -600, i * 58, FY, TILEB, 1.6); for (i = -10; i < 17; i++) s += line(-600, FY - i * 58, 1240, FY - i * 58, TILEB, 1.6);
  s += R(-600, 560, 1840, 26, "#7fb0c4", 1.6) + R(-600, FY, 1840, 700, "#cdd8d8", 0) + line(-600, FY, 1240, FY, INK, 3) + E(300, FY + 26, 220, 24, COLDL, 2) + R(270, FY + 18, 60, 12, "#8f949b", 2, 6);
  s += '<path d="M520 700 V230 Q520 196 480 196 H330" stroke="' + INK + '" stroke-width="17" fill="none"/><path d="M520 700 V230 Q520 196 480 196 H330" stroke="#b9bec4" stroke-width="12" fill="none"/>' + shape("M256 236 L372 236 L346 200 L282 200 Z", "#b9bec4", true, 2.6);
  s += R(484, 640, 72, 42, "#b9bec4", 2.6, 10) + circle(492, 661, 17, RED, false, 2.4) + circle(548, 661, 21 + 2 * Math.sin(t * 5), COLD, false, 2.6);
  s += R(566, 440, 70, 10, "#a98a5e", 2) + R(576, 390, 24, 50, "#e8b04a", 2.2, 5) + R(606, 400, 22, 40, "#7fa36a", 2.2, 5);
  return s;
}
function rain(t, n) { var s = ""; for (var i = 0; i < (n || 26); i++) { var p = wrap(t * 1.5 + hash(i), 0, 1), x = 262 + hash(i + 40) * 104; s += line(x + (x - 314) * p * 0.6, 242 + p * 680, x + (x - 314) * p * 0.66, 242 + p * 680 + 26, COLD, 4, ' stroke-linecap="round" opacity=".8"'); } return s; }
// ══ البحر ══
function sea(t, o) {
  o = o || {}; var s = R(-600, -600, 1840, 1100, o.hot ? "#f6e2b4" : "#d5e8ec", 0) + sunS(530, 250, o.hot ? 62 : 36, t);
  if (!o.hot) for (var i = 0; i < 2; i++) { var x = wrap(120 + i * 320 + t * 8, -80, 720); s += shape("M" + f(x - 60) + " 300 q0 -34 34 -30 q14 -34 48 -14 q44 -8 42 44 Z", "#fff", false, 2.2); }
  s += R(-600, 500, 1840, 900, "#8fc3dc", 0) + line(-600, 500, 1240, 500, INK, 2.4); return s;
}
function wave(y, t, col, a, ph) { var d = "M-600 " + f(y); for (var x = -600; x < 1240; x += 60) d += " q15 " + f(-a) + " 30 0 q15 " + f(a) + " 30 0"; return '<g transform="translate(' + f(Math.sin(t * 1.3 + ph) * 24) + ' ' + f(Math.sin(t * 1.9 + ph) * 5) + ')">' + '<path d="' + d + ' V1700 H-600 Z" fill="' + col + '" stroke="' + INK + '" stroke-width="2.4"/></g>'; }

// ════════════════ المشاهد ════════════════
// 0 (الهوك): ممدودين ونازلين، الميه الساقعة تنزل، ينكمشوا فجأة، وتحتهم الراجل بيتنفض
var HIT = 1.8;   // لحظة الانكماش (مع كلمة «بتنكمش»)
function tilesBg(col) { var s = R(-600, -600, 1840, 2200, col, 0), i; for (i = -10; i < 22; i++) s += line(i * 58, -600, i * 58, 1600, TILEB, 1.6) + line(-600, i * 58, 1240, i * 58, TILEB, 1.6); return s; }
shot(0, camMove([320, 668, 1.26], [320, 690, 1.18]), function (u, d, t) {
  var v = u - HIT, k = ease(v / 0.32), spring = v > 0.2 ? Math.sin((v - 0.2) * 22) * Math.exp(-(v - 0.2) * 5) * 0.14 : 0, wet = clamp((u - 0.55) / 0.25), i;
  var c = v < 0 ? -1 + 0.07 * Math.sin(u * 5) : lerp(-1, 1, k) - spring, g = sacG(c), sh = v > 0 ? Math.exp(-v * 5) * 11 : 0;
  var s = sac(t, { c: c, bone: 0, warm: 0.25 * (1 - k), bg: tilesBg("#cfe6ef") });
  // خط منقّط مكان ما كانوا
  var g0 = sacG(-1), gh = clamp((v - 0.2) / 0.25) * (1 - clamp((u - 2.95) / 0.25));
  s += op(gh, '<path d="' + sacPath(g0.w, g0.H, 0) + '" fill="none" stroke="' + INK + '" stroke-width="4" stroke-dasharray="13 10"/>');
  s += op(gh, arrow(320, 905, 320, YT + g.H + 22, ORANGE, 12, clamp((v - 0.2) / 0.3)));
  // الميه الساقعة
  for (i = 0; i < 34; i++) { var p = wrap(t * 1.7 + hash(i), 0, 1), x = 50 + hash(i + 60) * 540, y = 230 + p * 900; s += op(wet * 0.85, line(x, y, x, y + 38, i % 3 ? COLD : "#fff", 5, ' stroke-linecap="round"')); }
  s += op(k * 0.06, R(-600, -600, 1840, 2200, "#5aa6dc", 0));
  // خبطة الانكماش
  if (v > 0 && v < 0.6) for (i = 0; i < 14; i++) { var a = i / 14 * 6.283, r0 = 235 + v * 170; s += op(1 - v / 0.6, line(320 + Math.cos(a) * r0, 590 + Math.sin(a) * r0, 320 + Math.cos(a) * (r0 + 52), 590 + Math.sin(a) * (r0 + 52), ORANGE, 9, ' stroke-linecap="round"')); }
  s += op(k, flake(112, 420, 1.3, t * 24) + flake(530, 450, 1.1, -t * 24) + flake(98, 760, 0.9, -t * 20) + flake(545, 780, 1.0, t * 20));
  // الراجل بيتنفض تحت الدش
  s += winC(320, 890, 142, (u - 3.0) / 0.35, R(-150, -150, 300, 300, TILEA, 0) + dude(0, 168, 2.35, P_FLINCH, t, { shake: 1, wet: 1, mouth: "teeth", eyes: 0 }) + [-90, -50, -14, 24, 62, 100].map(function (x, j) { var q = wrap(t * 1.6 + hash(j), 0, 1); return line(x, -150 + q * 290, x, -122 + q * 290, COLD, 4); }).join(""));
  s += pbub(505, 905, (u - 3.35) / 0.35, G(0, 0, 0.85, qMark(0, 0, 1, t)));
  return '<g transform="translate(' + f(Math.sin(t * 70) * sh) + ' ' + f(Math.cos(t * 83) * sh) + ')">' + s + '</g>';
});
// 1: ثواني في البحر… اتشدت لفوق
shot(1, camMove([320, 522, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var s = sea(t) + wave(560, t, "#9fd0e4", 14, 0) + dude(210, 700, MS, P_FLINCH, t, { shake: 0.8, mouth: "teeth" }) + op(0.86, wave(690, t, "#6fb0d0", 18, 1.4)) + wave(850, t, "#4f94ba", 20, 3);
  s += watch(520, 420, 1.0, clamp(u / d), t);
  var c = ease((u - 1.5) / 0.7);
  s += winC(460, 730, 150, (u - 1.0) / 0.4, G(0, 0, 0.62, G(-320, -640, 1, sac(t, { c: c })))) + arrow(265, 830, 265, 690, ORANGE, 9, c) + tag("لفوق", 460, 935, (u - 1.9) / 0.4, ORANGE, 26);
  return s;
});
// 2: طب هما فعلًا بيصغروا؟
shot(2, camMove([320, 522, 1.0], [320, 500, 1.06]), function (u, d, t) {
  var k = 0.5 + 0.5 * Math.sin(t * 5), s = bathC(t) + dude(200, HIPY + 6, MS, P_THINK, t, {});
  s += circle(292, 440, 9, "#fff", false, 2.4) + circle(318, 400, 14, "#fff", false, 2.4) + pbub(420, 300, (u + 0.2) / 0.35, card(-170, -100, 340, 210, "#fffdf6") + tst(-88, 4, 1.2, -1, {}) + arrow(-28, 4, 34, 4, INK, 5, 1) + tst(98, 10, 0.5 + 0.12 * k, 1, {}));
  s += qMark(470, 530, (u + 0.05) / 0.3, t); return s;
});
// 3: الحجم زي ما هو
shot(3, camMove([320, 540, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var s = paper(), kk = [["في الدفا", 175, ORANGE], ["في الساقع", 465, COLD]], h = 47 * 2.1;
  kk.forEach(function (q, i) { s += pbub(q[1], 520, (u - 0.1 - i * 0.35) / 0.4, card(-135, -240, 270, 470, i ? "#e3f0f6" : "#fbeedd") + tst(0, 10, 2.1, i ? 1 : -1, {}) + T(q[0], 0, -180, 32, q[2], 900)); });
  s += sunS(175, 230, 24, t) + flake(465, 230, 1.0, t * 20);
  var k = ease((u - 0.9) / 0.7);
  s += op(k, '<path d="M50 ' + f(530 - h) + ' H' + f(lerp(50, 590, k)) + ' M50 ' + f(530 + h) + ' H' + f(lerp(50, 590, k)) + '" stroke="' + GRN + '" stroke-width="4" stroke-dasharray="12 9"/>');
  s += pbub(320, 530, (u - 1.2) / 0.4, R(-20, -h, 40, h * 2, "#f2d77e", 2.6, 4) + [-4, -3, -2, -1, 0, 1, 2, 3, 4].map(function (i) { return line(-20, i * h / 5, i % 2 ? -8 : 2, i * h / 5, INK, 2.2); }).join(""));
  s += tag("نفس الحجم", 320, 860, (u - 1.7) / 0.4, GRN, 36); return s;
});
// 4: الكيس الجلدي هو اللي بينكمش
shot(4, camMove([320, 660, 1.1], [320, 640, 1.2]), function (u, d, t) {
  var c = ease((u - 0.3) / 1.0), g = sacG(c), s = sac(t, { c: c });
  s += label(320 + g.w * 0.86, YT + g.H * 0.78, 418, 860, "الكيس الجلدي", ORANGE, ease((u - 0.7) / 0.6), 26);
  s += arrow(118, 840, 118, 700, ORANGE, 9, ease((u - 0.5) / 0.5)) + arrow(522, 840, 522, 700, ORANGE, 9, ease((u - 0.5) / 0.5)); return s;
});
// 5: زي التكييف
shot(5, camMove([320, 540, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var a = Math.sin(t * 1.6), s = paper();
  s += R(70, 200, 500, 150, "#f7f6f1", 3, 20) + R(70, 200, 500, 40, "#e3e6e4", 2, 18) + R(100, 306, 440, 26, "#4a5058", 2.4, 8) + T(a > 0 ? "٣٤°" : "٣٥°", 480, 280, 34, COLD, 900) + circle(120, 270, 8, GRN, false, 1.6);
  for (var i = 0; i < 7; i++) { var p = wrap(t * 0.6 + hash(i), 0, 1); s += op(Math.sin(p * Math.PI), '<path d="M' + (130 + i * 62) + ' ' + f(350 + p * 90) + ' q14 16 0 32 q-14 16 0 32" stroke="' + COLD + '" stroke-width="6" fill="none" stroke-linecap="round"/>'); }
  s += winC(320, 690, 210, (u - 0.1) / 0.4, G(0, 0, 0.82, G(-320, -650, 1, sac(t, { c: a * 0.8 }))));
  s += tag("بيظبط الحرارة", 320, 965, (u - 1.0) / 0.4, ORANGE, 30); return s;
});
// 6: حرارة الجسم ٣٧
shot(6, camMove([320, 540, 1.0], [320, 520, 1.08]), function (u, d, t) {
  var k = ease((u - 0.3) / 1.2), s = paper() + ground(FY, t);
  s += op(0.5 + 0.2 * Math.sin(t * 3), E(210, 560, 190, 330, "url(#glowO)", 0)) + dude(210, HIPY + 6, MS, P_STAND, t, {}) + op(k, '<g>' + heart(222, 560, 0.9 + 0.12 * Math.sin(t * 7), RED) + '</g>');
  s += therm(470, 790, 460, lerp(0.2, 0.78 + 0.01 * Math.sin(t * 4), k), RED) + nb("٣٧°", 470, 265, (u - 1.2) / 0.4, 38);
  s += arrow(420, 560, 290, 560, INK, 4, ease((u - 0.6) / 0.5)); return s;
});
// 7: الخصية أبرد ٢–٤ درجات
shot(7, camMove([320, 560, 1.0], [320, 600, 1.06]), function (u, d, t) {
  var k = ease((u - 0.8) / 1.0), s = sac(t, { c: 0, warm: 0.7 });
  s += R(36, 180, 92, 330, "#f8f2e4", 2.4, 14) + therm(76, 440, 220, 0.8, RED) + T("٣٧°", 82, 215, 28, RED, 900);
  s += op(k, R(512, 560, 96, 330, "#f8f2e4", 2.4, 14) + therm(554, 820, 220, lerp(0.8, 0.6, k), COLD) + T("٣٣–٣٥°", 560, 596, 23, COLD, 900)) + arrow(510, 720, 424, 712, COLD, 5, k);
  s += tag("أبرد ٢–٤ درجات", 320, 950, (u - 1.9) / 0.4, COLD, 30); return s;
});
// 8: مصنع: أكتر من ألف في الثانية
function factory(t, sp, hot) {
  var s = paper(), i, tt = t * sp;
  s += shape("M70 800 V400 L190 320 V400 L310 320 V400 L430 320 V400 H570 V800 Z", hot ? "#f1c9b4" : "#eadfc6", true, 3) + R(480, 230, 50, 172, "#b98a6a", 2.6) + R(472, 222, 66, 18, "#9a6f52", 2.4);
  for (i = 0; i < 3; i++) { var p = wrap(tt * 0.35 + i / 3, 0, 1); s += op((1 - p) * 0.8, circle(505 + p * 34, 210 - p * 70, 14 + p * 22, "#fff", false, 2)); }
  s += G(320, 480, 1, tst(0, 0, 1.25, 1, {})) + gearS(170, 510, 54, tt, 1.2) + gearS(470, 510, 54, tt, -1.2) + gearS(228, 590, 30, tt, -2);
  s += R(20, 700, 600, 36, "#4a5058", 2.6, 18); for (i = 0; i < 9; i++) s += circle(52 + i * 67, 718, 11, "#b9bec4", false, 2) + line(52 + i * 67, 718, 52 + i * 67 + 9 * Math.cos(tt * 5), 718 + 9 * Math.sin(tt * 5), INK, 2);
  for (i = 0; i < 7; i++) { var x = wrap(i * 100 + tt * 110, -40, 660); s += sperm(x, 682, 1.15, 0, t * Math.max(0.25, sp), i); }
  return s;
}
shot(8, camMove([320, 540, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var s = factory(t, 1, 0), n = Math.round(lerp(0, 1000, ease((u - 0.8) / 1.4)));
  s += pbub(320, 880, (u - 0.5) / 0.4, card(-190, -64, 380, 128, "#2a2622") + T("+" + ar(n), 80, 22, 62, "#ffc46b", 900) + T("في الثانية", -92, 14, 32, "#fff", 800)); return s;
});
// 9: الحرارة بتعطله… فمكانه بره الجسم
shot(9, camMove([320, 540, 1.0], [320, 560, 1.03]), function (u, d, t) {
  var sw = 1.95;
  if (u < sw) { var k = ease((u - 0.3) / 0.8); return factory(t, 0.12, 1) + op(k * 0.4, R(-600, -600, 1840, 2200, "#e8703a", 0)) + G(110, 600, 1, therm(0, 0, 260, 0.4 + 0.5 * k, RED)) + heatW(380, 200, t, k, RED, 4, 60) + pbub(320, 880, (u - 0.8) / 0.4, card(-150, -50, 300, 100, "#fbe0d6") + T("بيتعطل!", 0, 16, 46, RED, 900)); }
  var v = u - sw, s = sac(t, { c: 0, warm: 0.8, heat: 0.7 });
  s += tag("جوه الجسم: حر", 320, 250, v / 0.35, RED, 26) + '<path d="M150 462 H490" stroke="' + ORANGE + '" stroke-width="5" stroke-dasharray="14 9"/>' + tag("بره الجسم: أبرد", 320, 945, (v - 0.5) / 0.4, COLD, 30); return s;
});
// 10: الميه بتلمس الجلد والعصب يبعت إشارة
shot(10, camMove([320, 560, 1.0], [320, 540, 1.04]), function (u, d, t) {
  var s = sac(t, { c: 0.75 * ease((u - 2.9) / 0.7), drops: 1, nerve: clamp((u - 0.9) / 1.6), warm: 0.2, bone: 0.5 });
  s += label(112, 700, 190, 900, "الجلد حس بالبرد", COLD, ease((u - 0.5) / 0.6), 22) + label(346, 250, 420, 190, "الأعصاب", "#9a6d10", ease((u - 1.7) / 0.6), 26); return s;
});
// 11: عضلة رفيعة جوه جلد الكيس
shot(11, camMove([320, 640, 1.08], [320, 690, 1.22]), function (u, d, t) {
  var g = sacG(0.1), s = sac(t, { c: 0.1, dart: ease((u - 0.2) / 0.5) });
  s += label(320 + g.w * 0.9, YT + g.H * 0.55, 440, 925, "عضلة رفيعة", RED, ease((u - 0.4) / 0.5), 26) + label(320 - g.w * 0.93, YT + g.H * 0.72, 165, 950, "الجلد", INK, ease((u - 0.9) / 0.5), 24); return s;
});
// 12: الجلد يكرمش ويتخن والحرارة تقل
shot(12, camMove([320, 660, 1.3], [320, 610, 1.35]), function (u, d, t) {
  var c = ease((u - 0.2) / 1.3), s = sac(t, { c: c, dart: 0.8, heat: lerp(1, 0.22, ease((u - 1.6) / 1.2)) });
  s += tag("بيكرمش ويتخن", 320, 800, (u - 1.0) / 0.4, ORANGE, 24) + tag("الحرارة الخارجة أقل", 320, 862, (u - 2.4) / 0.4, COLD, 22); return s;
});
// 13: عضلة تانية بتشد لفوق
shot(13, camMove([320, 580, 1.05], [320, 540, 1.15]), function (u, d, t) {
  var c = lerp(0.15, 1, ease((u - 0.8) / 1.1)), s = sac(t, { c: c, crem: ease((u - 0.4) / 0.5) });
  s += label(320 + 150, 350, 405, 225, "عضلة الرفع", CREM, ease((u - 0.6) / 0.6), 24);
  s += arrow(130, 760, 130, 580, GRN, 9, ease((u - 1.0) / 0.6)) + arrow(510, 860, 510, 700, GRN, 9, ease((u - 1.0) / 0.6)) + tag("لفوق", 320, 860, (u - 1.6) / 0.4, GRN, 30); return s;
});
// 14: يقربوا من الجسم ويتدفوا
shot(14, camMove([320, 540, 1.1], [320, 520, 1.25]), function (u, d, t) {
  var s = sac(t, { c: 1, warm: 0.7 + 0.25 * Math.sin(t * 3), tglow: 0.75, bone: 0.6 });
  s += heatW(320, 250, t, 1, ORANGE, 5, 62) + tag("دفا الجسم", 320, 790, (u - 0.6) / 0.4, ORANGE, 30); return s;
});
// 15: ولما الجو يحر
shot(15, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var s = sea(t, { hot: 1 }) + wave(610, t, "#9fd0e4", 10, 0) + R(-600, 760, 1840, 900, "#ecd198", 0) + '<path d="M-600 760 q300 -20 600 0 t600 0 t640 0" stroke="' + INK + '" stroke-width="2.4" fill="#ecd198"/>';
  s += dude(230, HIPY + 6, MS, P_HOT, t, { mouth: "o", wet: 1 }) + therm(520, 800, 300, lerp(0.3, 0.92, ease((u - 0.1) / 0.8)), RED) + heatW(400, 420, t, 0.9, ORANGE, 3, 44);
  s += tag("العكس!", 440, 920, (u - 1.0) / 0.35, COLD, 34); return s;
});
// 16: ترتخي وينزل ويتفرد
shot(16, camMove([320, 620, 1.05], [320, 680, 1.05]), function (u, d, t) {
  var c = lerp(0.9, -1, ease((u - 0.2) / 1.4)), s = sac(t, { c: c, heat: ease((u - 1.6) / 0.6), warm: 0.6 });
  s += arrow(100, 620, 100, 820, COLD, 9, ease((u - 0.7) / 0.6)) + arrow(540, 620, 540, 820, COLD, 9, ease((u - 0.7) / 0.6)) + tag("بيرتخي", 320, 300, (u - 0.3) / 0.4, GRN, 28) + tag("بيبرد", 320, 1010, (u - 1.9) / 0.4, COLD, 28); return s;
});
// 17: رد فعل طبيعي
shot(17, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var s = bathC(t) + dude(250, HIPY + 6, MS, P_PROUD, t, { mouth: "smile", wet: 1 });
  s += sparkle(490, 380, t, ease((u - 2.6) / 0.4), 5, 105) + check(490, 350, (u - 1.9) / 0.4) + tag("طبيعي", 490, 460, (u - 2.0) / 0.4, GRN, 34); return s;
});
// 18: بترجع زي الأول في دقايق
shot(18, camMove([320, 540, 1.0], [320, 540, 1.04]), function (u, d, t) {
  var k = ease((u - 0.9) / 1.4), s = paper() + ground(FY, t) + op(0.6, E(180, 560, 180, 300, "url(#glowO)", 0)) + dude(170, HIPY + 6, MS, P_STAND, t, { towel: 1, mouth: "smile" });
  s += watch(460, 300, 1.05, clamp((u - 0.4) / (d - 0.6)), t) + winC(460, 610, 158, (u - 0.2) / 0.4, G(0, 0, 0.64, G(-320, -650, 1, sac(t, { c: 1 - k, warm: 0.6 }))));
  s += tag("دقايق", 460, 840, (u - 1.7) / 0.4, COLD, 34); return s;
});
// 19: وجع شديد ومفاجئ = طوارئ
function ambulance(x, y, s, t) {
  var fl = Math.sin(t * 14) > 0, g = '<ellipse cx="0" cy="4" rx="190" ry="12" fill="#2b2118" opacity=".15"/>';
  g += shape("M-180 -20 V-170 Q-180 -184 -166 -184 H70 Q84 -184 92 -172 L132 -104 L172 -92 Q184 -88 184 -72 V-20 Z", "#fbf8ee", false, 3) + R(-180, -92, 362, 22, RED, 0) + shape("M76 -164 L92 -164 L120 -108 L76 -108 Z", "#bfe0ea", false, 2.4);
  g += R(-60, -204, 54, 20, fl ? RED : COLD, 2.4, 6) + circle(-33, -196, 34, fl ? "rgba(217,72,62,.25)" : "rgba(79,143,196,.25)", false, 0) + T("إسعاف", -70, -118, 40, RED, 900);
  [-105, 110].forEach(function (w) { g += circle(w, -16, 27, "#2b2d33", false, 3) + circle(w, -16, 11, "#b9bec4", false, 2) + line(w, -16, w + 10 * Math.cos(t * 9), -16 + 10 * Math.sin(t * 9), INK, 2.4); });
  return G(x, y, s, g);
}
shot(19, camMove([320, 540, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var s = paper() + ground(FY, t), k = ease((u - 1.7) / 0.9), H = [130, HIPY + 14];
  s += dude(H[0], H[1], MS, P_PAIN, t, { eyes: 0, sad: 1, mouth: "teeth", shake: 0.5 });
  var pl = 0.5 + 0.5 * Math.sin(t * 9); s += '<circle cx="' + (H[0] + 14) + '" cy="' + (H[1] + 10) + '" r="' + f(34 + 14 * pl) + '" fill="none" stroke="' + RED + '" stroke-width="5" opacity="' + f(1 - pl * 0.7) + '"/>';
  for (var i = 0; i < 5; i++) { var a = -2.6 + i * 0.5; s += line(H[0] + 14 + Math.cos(a + 1) * 62, H[1] + 10 + Math.sin(a + 1.6) * 62, H[0] + 14 + Math.cos(a + 1) * (84 + 8 * pl), H[1] + 10 + Math.sin(a + 1.6) * (84 + 8 * pl), RED, 5); }
  s += ambulance(lerp(900, 432, k), FY, 0.98, t) + tag("وجع شديد ومفاجئ", 320, 250, (u - 0.6) / 0.4, RED, 28) + pbub(430, 400, (u - 2.4) / 0.4, card(-160, -60, 320, 120, "#d9483e") + T("الطوارئ فورًا", 0, 16, 40, "#fff", 900)); return s;
});
// 20: الفيل
function elephant(x, y, s, t, k) {
  var C1 = "#aaa7a0", C2 = "#8f8c86", b = Math.sin(t * 1.8) * 3, sw = Math.sin(t * 2) * 12, ef = Math.sin(t * 2.4) * 5, g = E(-10, 196, 250, 14, "rgba(43,33,24,.15)", 0);
  var leg = function (lx, col, dx) { return shape("M" + (lx - 32) + " 20 L" + (lx - 28 + dx) + " 186 Q" + (lx + dx) + " 198 " + (lx + 30 + dx) + " 186 L" + (lx + 34) + " 20 Z", col, true, 3) + '<path d="M' + (lx + 4 + dx) + ' 188 q6 -10 12 0 M' + (lx + 16 + dx) + ' 187 q6 -9 11 0" stroke="' + INK + '" stroke-width="1.8" fill="#f4efe0"/>'; };
  g += leg(-120, C2, 6) + leg(76, C2, 8);
  g += '<path d="M-206 -70 Q-236 -10 ' + f(-222 + sw) + ' 60" stroke="' + INK + '" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M-206 -70 Q-236 -10 ' + f(-222 + sw) + ' 60" stroke="' + C1 + '" stroke-width="5" fill="none"/>' + E(-222 + sw, 68, 6, 13, INK, 0);
  var bd = "M-206 -40 C-214 -130 -130 -172 -20 -168 C70 -166 130 -150 150 -90 C160 -30 140 50 90 66 C10 90 -110 88 -160 62 C-196 44 -204 0 -206 -40 Z";
  var bodyS = shape(bd, C1, true, 3);
  var X = clipD("M-190 -60 a108 88 0 1 0 216 0 a108 88 0 1 0 -216 0 Z", R(-200, -160, 240, 200, "#f6ddcf", 0) + [-150, -110, -70, -30, 10].map(function (q) { return '<path d="M' + q + ' -146 q-14 40 0 80" stroke="' + BONE + '" stroke-width="9" fill="none" opacity=".9"/>'; }).join("") + G(-118, -86, 0.62, shape("M0 -46 C36 -46 44 30 6 46 C-14 50 -16 26 -6 14 C2 4 0 -8 -10 -16 C-24 -28 -20 -46 0 -46 Z", "#b8503f", true, 3)) + G(-46, -86, 0.62, shape("M0 -46 C36 -46 44 30 6 46 C-14 50 -16 26 -6 14 C2 4 0 -8 -10 -16 C-24 -28 -20 -46 0 -46 Z", "#b8503f", true, 3)) + tst(-118, -22, 0.5, 1, { glow: 0.6 + 0.3 * Math.sin(t * 5) }) + tst(-46, -22, 0.5, 1, { glow: 0.6 + 0.3 * Math.sin(t * 5) })) + '<ellipse cx="-82" cy="-60" rx="108" ry="88" fill="none" stroke="' + INK + '" stroke-width="3.4"/>';
  g += bodyS + op(k, X) + leg(-150, C1, 0) + leg(108, C1, 0);
  // الراس والخرطوم
  var tr = [[214, -60], [250, 0], [252, 70], [240 + sw * 0.6, 130], [262 + sw, 158]];
  for (var i = 0; i < 2; i++) for (var j = 0; j <= 26; j++) { var q = along(tr, j / 26), r = lerp(33, 12, j / 26); g += circle(q[0], q[1], r + (i ? 0 : 3), i ? C1 : INK, false, 0); }
  for (j = 5; j < 24; j += 3) { q = along(tr, j / 26); r = lerp(33, 12, j / 26); g += '<path d="M' + f(q[0] - r * 0.7) + ' ' + f(q[1]) + ' q' + f(r * 0.7) + ' 6 ' + f(r * 1.4) + ' 0" stroke="' + C2 + '" stroke-width="2" fill="none"/>'; }
  g += '<path d="M128 -130 C150 -180 214 -176 236 -130 C252 -96 246 -56 224 -34 C200 -10 150 -14 134 -44 Z" fill="' + C1 + '" stroke="' + INK + '" stroke-width="3"/><path d="M210 -70 L236 -40 L226 -20 L190 -36 Z" fill="' + C1 + '"/>';
  g += shape("M192 -34 C206 -4 236 16 270 12 C246 0 226 -18 216 -42 Z", "#fbf6e6", false, 2.4) + circle(206, -98, 6, INK, false, 0) + '<path d="M194 -110 q12 -8 24 0" stroke="' + INK + '" stroke-width="2.4" fill="none"/>';
  g += '<g transform="rotate(' + f(ef) + ' 150 -110)">' + shape("M156 -140 C110 -176 56 -150 58 -90 C60 -40 92 0 122 6 C140 -6 138 -30 156 -44 C170 -70 170 -120 156 -140 Z", C2, true, 3) + '<path d="M142 -122 C108 -146 76 -124 78 -84 C80 -50 100 -24 118 -18" stroke="#c9a79c" stroke-width="5" fill="none"/></g>';
  return G(x, y + b, s, g);
}
shot(20, camMove([320, 560, 1.0], [320, 580, 1.05]), function (u, d, t) {
  var s = R(-600, -600, 1840, 1500, "#f3e2b8", 0) + sunS(520, 250, 40, t) + R(-600, 790, 1840, 900, "#d9bf82", 0) + line(-600, 790, 1240, 790, INK, 2.4);
  s += R(66, 520, 16, 270, "#8a6a3e", 2.4) + E(74, 500, 130, 40, "#7f9a4c", 2.6) + E(120, 470, 90, 30, "#8fa95a", 2.4);
  for (var i = 0; i < 9; i++) s += '<path d="M' + (20 + i * 76) + ' ' + (880 + (i % 3) * 36) + ' q-4 -18 -10 -24 M' + (20 + i * 76) + ' ' + (880 + (i % 3) * 36) + ' q2 -20 8 -28" stroke="#8a7a3a" stroke-width="3" fill="none"/>';
  s += elephant(286, 690, 0.98, t, ease((u - 0.6) / 0.5));
  s += label(170, 594, 170, 390, "الكلية", "#b8503f", ease((u - 1.7) / 0.5), 26) + label(241, 668, 340, 940, "الخصية", RED, ease((u - 1.0) / 0.5), 26); return s;
});
// 21: الدولفين: دم ساقع راجع من الديل والزعنفة
shot(21, camMove([320, 540, 1.0], [320, 540, 1.03]), function (u, d, t) {
  var s = R(-600, -600, 1840, 1000, "#d5e8ec", 0) + R(-600, 280, 1840, 1400, "#8cc4de", 0) + wave(290, t, "#8cc4de", 14, 0) + R(-600, 700, 1840, 900, "#5fa0c4", 0, 0, ' opacity=".35"'), i;
  for (i = 0; i < 12; i++) { var p = wrap(t * 0.25 + hash(i), 0, 1); s += op(0.7 * (1 - p), circle(40 + hash(i + 5) * 560, 1000 - p * 660, 5 + hash(i + 2) * 8, "rgba(255,255,255,.5)", false, 1.8)); }
  var tl = Math.sin(t * 3) * 10, G1 = "#7d8fa0", bd = "M286 8 C262 -8 240 -14 214 -22 C190 -78 100 -100 24 -92 C-50 -88 -140 -50 -226 " + f(tl - 12) + " L-226 " + f(tl + 14) + " C-150 44 -60 80 40 74 C140 68 230 50 286 26 Q296 16 286 8 Z", g = "";
  g += shape("M-216 " + f(tl) + " C-250 " + f(tl - 14) + " -270 " + f(tl - 56) + " -306 " + f(tl - 70) + " C-302 " + f(tl - 30) + " -288 " + f(tl - 10) + " -278 " + f(tl + 2) + " C-290 " + f(tl + 16) + " -300 " + f(tl + 34) + " -304 " + f(tl + 66) + " C-266 " + f(tl + 56) + " -246 " + f(tl + 20) + " -216 " + f(tl + 8) + " Z", G1, true, 3);
  g += shape("M44 -88 C20 -120 -6 -150 -40 -160 C-32 -126 -36 -104 -50 -78 Z", G1, true, 3) + shape(bd, G1, true, 3);
  g += clipD(bd, '<path d="M300 24 C200 26 80 30 -20 44 C-90 50 -160 34 -230 14 L-230 120 L300 120 Z" fill="#dfe6e8"/>') + '<path d="' + bd + '" fill="none" stroke="' + INK + '" stroke-width="3"/>';
  g += shape("M110 46 C104 90 74 126 44 138 C46 104 54 76 66 50 Z", G1, true, 2.8) + circle(196, -18, 6, INK, false, 0) + '<path d="M286 14 C256 22 234 18 214 6" stroke="' + INK + '" stroke-width="2.6" fill="none"/>';
  var k = ease((u - 0.4) / 0.5), W = '<ellipse cx="-62" cy="-8" rx="66" ry="46" fill="#f6ddcf" stroke="' + INK + '" stroke-width="3"/>' + G(-62, -8, 1, tst(-8, -14, 0.46, 1, {}).replace("<g ", '<g ') + tst(18, 14, 0.46, 1, {}));
  var V1 = [[-288, tl - 40], [-262, tl - 6], [-216, tl], [-150, -4], [-112, -6], [-84, -8]], V2 = [[-32, -140], [-18, -110], [-22, -70], [-42, -40], [-52, -22]], kv = ease((u - 1.7) / 0.6);
  g += op(k, W) + op(kv, tube(V1, 7, COLD) + tube(V2, 7, COLD) + flow(V1, t, 7, "#e2f5ff", 0.5, 5) + flow(V2, t, 4, "#e2f5ff", 0.6, 5));
  s += G(326, 590 + Math.sin(t * 1.6) * 10, 0.94, g, Math.sin(t * 1.6 + 0.6) * 2);
  s += label(262, 606, 200, 800, "الخصيتين", ORANGE, ease((u - 0.7) / 0.5), 26) + tag("دم ساقع", 150, 430, (u - 2.0) / 0.4, COLD, 28); return s;
});
// 22: مشهد المتابعة: لايك ثم متابعة (الجملة بتقول «لايك» قبل «تابعنا»)
shot(22, camMove([320, 540, 1.0], [320, 530, 1.05]), function (u, d, t) {
  var tap = 2.35, pr = u > tap, s = paper() + pageCard(t, pr, pop((u + 0.05) / 0.35));
  var hp = ease((u - (tap - 0.6)) / 0.5) - ease((u - (tap + 0.3)) / 0.6), hx = lerp(600, 470, hp), hy = lerp(900, 670, hp) + (u > tap - 0.1 && u < tap + 0.1 ? 8 : 0);
  if (hp > 0.01) s += G(hx, hy, 1.1, shape("M0 0 L-8 -60 C-10 -76 8 -78 10 -62 L14 -20 L18 -30 C22 -44 38 -40 36 -26 L40 -30 C46 -42 60 -36 58 -22 L62 -24 C68 -34 82 -28 80 -14 L74 40 C70 60 54 70 34 70 L12 70 C0 60 -6 40 0 0 Z", SKINB, false, 2.4), -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap) / 0.3), 6, 170);
  s += likeIcon(130, 890, (u - 1.75) / 0.3, t);
  for (var i = 0; i < 3; i++) { var q = wrap(t * 0.7 + i / 3, 0, 1); s += op(ease((u - 1.8) / 0.3) * (1 - q), heart(130 + (i - 1) * 40, 830 - q * 120, 0.5, "#e0424b")); }
  return s;
});
