// ══ رسومات فيديو التدخين التالت: الأب الجديد، البقايا، الصالة والبلكونة، الجزيئات، الرئتين، السينما ══
ONES = "#8dbfd0"; ONESD = "#6ba1b5"; ONES2 = ONES; ONES2D = ONESD; HAIRB = "#4a3020"; DIAP = "#fbf6ea";
var RES = "#7d5a9c", RESL = "#b79ad0", RED = "#c9402e", NIGHT = "#2f3b5c", SOFA = "#c8755a", SOFAD = "#a85a42", RUGC = "#e6c677", FLN = 800;
var DAD = { top: "#d9b06a", topD: "#b98f4b", pant: "#4a5f80", hair: "#5a3a24", shoe: "#8a5a3a", curly: 1, beard: 1 };
var CLEAN = { top: "#8fb08a", topD: "#6f9069", pant: "#4a5f80", hair: "#5a3a24", shoe: "#8a5a3a", curly: 1, beard: 1 };
// نقطة بقايا
function rd(x, y, r, t, i, col) { var p = 1 + 0.16 * Math.sin((t || 0) * 4 + (i || 0) * 1.9); return '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r * p) + '" fill="' + (col || RES) + '" stroke="#fbf4e6" stroke-width="2"/><circle cx="' + f(x - r * 0.3) + '" cy="' + f(y - r * 0.3) + '" r="' + f(r * 0.3) + '" fill="' + RESL + '"/>'; }
// مجموعة نقط بتظهر واحدة واحدة: k من 0 لـ1
function rds(P, k, t, r, col) { var s = "", n = P.length; for (var i = 0; i < n; i++) { var q = pop((k * (n + 4) - i) / 4); if (q > 0) s += rd(P[i][0], P[i][1], (r || 6) * q * (0.75 + 0.5 * hash(i + 5)), t, i, col); } return s; }
// نقط طايرة من A لـB، f0 نقطة من كل واحدة
function fly2(A, B, k, t, r, arc) { var s = ""; for (var i = 0; i < B.length; i++) { var a = A[i % A.length], b = B[i], q = clamp(k * 1.8 - 0.8 * i / B.length); if (q <= 0) continue; var e = ease(q); s += rd(lerp(a[0], b[0], e) + Math.sin(q * 6 + i) * 10 * (1 - q), lerp(a[1], b[1], e) - (arc || 60) * Math.sin(q * Math.PI), (r || 6) * (0.8 + 0.4 * hash(i)), t, i); } return s; }
// دخان طالع
function smoke(x, y, t, k, n, h, w) { if (k <= 0) return ""; var s = ""; n = n || 6; h = h || 150; for (var i = 0; i < n; i++) { var p = wrap(t * 0.28 + i / n, 0, 1); s += '<circle cx="' + f(x + Math.sin(p * 7 + i) * 14 + p * (w || 26)) + '" cy="' + f(y - p * h) + '" r="' + f(7 + p * 22) + '" fill="#d9d6d0" stroke="#8b8782" stroke-width="2" opacity="' + f(k * 0.85 * Math.sin(Math.min(1, p * 1.25 + 0.12) * Math.PI)) + '"/>'; } return s; }
// سيجارة: الفلتر عند 0,0 والجمرة ناحية +x
function cig(x, y, s, rot, lit, t, len) { len = len || 78; return G(x, y, s, (lit > 0 ? '<circle cx="' + len + '" r="' + f(17 + 3 * Math.sin(t * 9)) + '" fill="url(#glowO)" opacity="' + f(lit) + '"/>' : "") + R(0, -6, 24, 12, "#e39a4c", 2, 2) + R(24, -6, len - 36, 12, "#fdfaf3", 2, 1) + R(len - 12, -6, 12, 12, lit > 0.3 ? "#e8542c" : "#8b8782", 2, 3) + line(27, -6, 27, 6, "#b9742c", 2), rot || 0); }
function noSmoke(x, y, s, k, t) { return pbub(x, y, k, G(0, 0, s, circle(0, 0, 62, "#fdfaf3", false, 3) + cig(-40, 4, 1, 0, 1, t || 0) + '<circle r="56" fill="none" stroke="' + RED + '" stroke-width="13"/>' + line(-39, -39, 39, 39, RED, 13))); }

// ── راجل من قدام: الأصل عند الرقبة، القدم عند y=505 ──
// C ألوان، o: arms، armF (الدراعات قدام)، face، res 0..1 (بقايا عليه)، walk، cig (0..1 الإيد عند البق)، noLeg، hands (لون)
var DP = (function () { var P = [], i; for (i = 0; i < 20; i++) P.push([(wrap(i * 0.7549 + 0.3, 0, 1) - 0.5) * 96, 30 + 160 * wrap(i * 0.5698 + 0.1, 0, 1)]); return P; })();
var DHAIR = [[-30, -104], [-14, -116], [4, -119], [22, -112], [34, -98], [-38, -90]], DLEG = [[-22, 250], [24, 280], [-26, 330], [28, 370], [-24, 410], [20, 240]];
function manF(x, y, s, C, t, o) {
  o = o || {}; var g = "", oh = HAIRC, aw = 28, P0 = o.arms || [ARM0.M, ARM0.M], w = o.walk || 0, sw = Math.sin(t * 7) * w;
  var AL = [[-64, 26], [-P0[0][0][0], P0[0][0][1]], [-P0[0][1][0], P0[0][1][1]]], AR = [[64, 26], P0[1][0].slice(), P0[1][1].slice()];
  if (o.cig != null) { var ck = ease(o.cig); AR = [[64, 26], [lerp(96, 100, ck), lerp(104, 88, ck)], [lerp(74, 34, ck), lerp(150, -14, ck)]]; }
  HAIRC = C.hair; y -= Math.abs(sw) * 5 * s;
  var foot = function (d, up) { return shape("M" + d * 12 + " " + f(474 - up) + " C" + d * 8 + " " + f(502 - up) + " " + d * 10 + " " + f(514 - up) + " " + d * 30 + " " + f(513 - up) + " C" + d * 54 + " " + f(514 - up) + " " + d * 50 + " " + f(500 - up) + " " + d * 40 + " " + f(474 - up) + " Z", C.shoe, false, 2.6) + line(d * 12, 508 - up, d * 50, 508 - up, "#f3ead6", 4); };
  if (!o.noLeg) [-1, 1].forEach(function (d) { var up = Math.max(0, sw * d) * 26; g += foot(d, up) + shape("M" + d * 1 + " 200 L" + d * 48 + " 200 L" + d * 46 + " " + f(484 - up) + " L" + d * 8 + " " + f(484 - up) + " Z", C.pant, true, 2.8) + P_("M" + d * 30 + " 216 L" + d * 32 + " " + f(470 - up), "#33435c", 1.8, ' opacity=".6"'); });
  g += R(-14, -28, 28, 38, SKINB, 2.4);
  var arm = function (P) { return P_(smooth(P), INK, aw + 7) + P_(smooth(P), C.top, aw + 2) + P_(poly([lp(P[1], P[2], 0.8), P[2]]), C.topD, aw + 2) + circle(P[2][0] + (P[2][0] - P[1][0]) * 0.14, P[2][1] + (P[2][1] - P[1][1]) * 0.14, aw * 0.56, SKINB, false, 2.6); };
  if (!o.armF && o.cig == null) g += arm(AL) + arm(AR); else if (o.cig != null) g += arm(AL);
  var tor = "M-14 -8 C-18 6 -54 6 -68 20 C-70 50 -58 84 -56 120 C-56 160 -56 190 -54 212 C-20 222 20 222 54 212 C56 190 56 160 56 120 C58 84 70 50 68 20 C54 6 18 6 14 -8 Z";
  g += shape(tor, C.top, true, 3) + P_("M-54 200 C-20 210 20 210 54 200", C.topD, 11) + P_("M-54 212 C-20 222 20 222 54 212", INK, 2.8) + P_("M-22 0 C-14 20 14 20 22 0", C.topD, 10);
  if (C.pocket) g += R(16, 60, 28, 30, C.topD, 2, 4);
  if (o.res > 0) g += rds(DP, o.res, t, 6);
  if (o.res > 0 && !o.noLeg) g += rds(DLEG, o.res * 1.2 - 0.2, t, 5.5);
  if (o.armF) g += arm(AL) + arm(AR);
  if (C.long) g = '<path d="M-44 -84 C-58 -30 -58 20 -48 60 H48 C58 20 58 -30 44 -84 Z" fill="' + C.hair + '" stroke="' + INK + '" stroke-width="2.4"/>' + g;
  g += faceC("M", t, o.face || {});
  if (C.curly) [[-40, -78], [-41, -94], [-33, -108], [-20, -118], [-4, -123], [13, -121], [28, -113], [38, -99], [41, -83]].forEach(function (c) { g += circle(c[0], c[1], 11.5, C.hair, false, 1.8); });
  if (C.curly) g += '<path d="M-38 -84 C-34 -114 30 -118 38 -86 C24 -94 -20 -96 -38 -84 Z" fill="' + C.hair + '"/>';
  if (C.beard) { var m = (o.face || {}).mood; g += '<path d="M-39 -60 C-38 -36 -26 -7 0 -5 C26 -7 38 -36 39 -60 C35 -48 27 -42 15 -42 C6 -46 -6 -46 -15 -42 C-27 -42 -35 -48 -39 -60 Z" fill="' + C.hair + '" stroke="' + INK + '" stroke-width="1.8"/>' + (m === "smile" ? '<path d="M-11 -34 q11 12 22 0 Z" fill="#fff" stroke="' + INK + '" stroke-width="1.8"/>' : m === "annoy" || m === "tired" ? P_("M-9 -28 q9 -7 18 0", "#e8a08e", 4) : m === "blow" ? E(0, -31, 6, 5, "#6a2f28", 1.8) : P_("M-8 -32 q8 4 16 0", "#e8a08e", 4)); }
  if (o.cig != null) { g += arm(AR); var hx = AR[2][0] + (AR[2][0] - AR[1][0]) * 0.14, hy = AR[2][1] + (AR[2][1] - AR[1][1]) * 0.14; g += cig(lerp(hx - 2, 4, ck), lerp(hy - 4, -30, ck), 0.55, lerp(-20, 14, ck), 1, t); g += smoke(lerp(hx + 34, 46, ck), lerp(hy - 22, -22, ck), t, 1, 5, 110, 30); }
  if (o.res > 0) { g += rds(DHAIR, o.res * 1.3, t, 5.5); [AL, AR].forEach(function (P) { g += rds([[P[2][0] - 6, P[2][1] + 4], [P[2][0] + 7, P[2][1] + 12], [P[1][0], P[1][1] + 8], [P[1][0] - 4, P[1][1] - 34]], o.res * 1.2, t, 5.5); }); }
  HAIRC = oh; return G(x, y, s, g);
}
function smokeCyc(t) { var p = wrap(t * 0.42, 0, 1); return p < 0.4 ? clamp(p / 0.12) : 1 - clamp((p - 0.4) / 0.12); }

// ── الصالة بالليل: البلكونة يمين، الكنبة والسجادة، وسرير البيبي بعيد ناحية الشمال ──
function sky(t) {
  var s = R(300, 180, 360, 640, NIGHT, 0) + R(300, 520, 360, 120, "#5d5a86", 0, 0, ' opacity=".6"') + R(300, 600, 360, 220, "#8a6a86", 0, 0, ' opacity=".5"');
  for (var i = 0; i < 14; i++) s += dotC(350 + hash(i) * 250, 250 + hash(i + 20) * 230, 1.6 + 1.2 * Math.abs(Math.sin(t * 2 + i)), "#fdf3cf");
  s += circle(408, 312, 26, "#f7e6b0", false, 2.4) + '<circle cx="418" cy="305" r="21" fill="' + NIGHT + '"/>';
  [[340, 590, 60], [396, 540, 54], [446, 610, 50], [500, 560, 62], [560, 600, 60]].forEach(function (b, j) { s += R(b[0], b[1], b[2], 260, "#232c47", 2); for (var q = 0; q < 6; q++) if (hash(j * 7 + q) > 0.35) s += R(b[0] + 10 + (q % 2) * 22, b[1] + 16 + (q >> 1) * 34, 11, 14, Math.sin(t * 0.7 + j * 3 + q) > -0.8 ? "#f2c760" : "#4a4f63", 0); });
  s += line(330, 700, 630, 700, "#15192a", 8); for (i = 0; i < 12; i++) s += line(344 + i * 24, 700, 344 + i * 24, 800, "#15192a", 4); return s;
}
function balcony(t, o) {
  var op1 = ease(o.open || 0), X = 352, W = 252, Y = 236, H = FLN - Y, s = R(X - 14, Y - 14, W + 28, H + 14, "#f4ead4", 3.4, 4);
  s += clipD("M" + X + " " + Y + " H" + (X + W) + " V" + FLN + " H" + X + " Z", sky(t) + (o.out || ""));
  var pane = function (x) { return R(x, Y, W / 2, H, "none", 3) + '<rect x="' + f(x + 5) + '" y="' + (Y + 5) + '" width="' + (W / 2 - 10) + '" height="' + (H - 10) + '" fill="none" stroke="#f4ead4" stroke-width="10"/><rect x="' + f(x + 10) + '" y="' + (Y + 10) + '" width="' + (W / 2 - 20) + '" height="' + (H - 20) + '" fill="#cfe4f2" opacity=".13" stroke="' + INK + '" stroke-width="2"/><path d="M' + f(x + 26) + ' ' + (Y + 150) + ' L' + f(x + 84) + ' ' + (Y + 50) + ' M' + f(x + 26) + ' ' + (Y + 200) + ' L' + f(x + 100) + ' ' + (Y + 74) + '" stroke="#fff" stroke-width="5" opacity=".3" stroke-linecap="round"/>'; };
  s += pane(X) + pane(X + W / 2 - op1 * (W / 2 - 14)) + R(X + W / 2 - op1 * (W / 2 - 14) + 14, 540, 8, 60, "#8a6a4a", 2, 4);
  var b = Math.sin(t * 1.3) * 4;
  s += line(320, 206, 640, 206, "#7a5638", 10) + shape("M602 208 C612 400 " + f(596 + b) + " 620 " + f(604 + b) + " 806 H662 V208 Z", "#8aa79a", true, 3) + P_("M622 214 C628 420 " + f(616 + b) + " 640 " + f(624 + b) + " 800", "#6b897c", 3);
  return s;
}
var SOFP = [], RUGP = [], CRP = [];
(function () { for (var i = 0; i < 16; i++) SOFP.push([-40 + wrap(i * 0.618, 0, 1) * 310, i % 3 ? 690 + 14 * hash(i) : 600 + 60 * hash(i)]); for (i = 0; i < 24; i++) { var a = i * 2.4, r = Math.sqrt((i + 1) / 25); RUGP.push([250 + Math.cos(a) * r * 285, 925 + Math.sin(a) * r * 50]); } for (i = 0; i < 12; i++) CRP.push([-440 + wrap(i * 0.618 + 0.1, 0, 1) * 270, i % 2 ? 612 + 8 * hash(i) : 742 + 12 * hash(i)]); })();
function sofa(t) {
  return R(-86, 560, 400, 200, SOFA, 3.2, 40) + '<rect x="-86" y="560" width="400" height="200" rx="40" fill="url(#hatch)" opacity=".6"/>' + G(20, 650, 1, R(-46, -46, 92, 86, "#e9d3a0", 2.6, 14) + P_("M-30 -30 L30 28 M30 -30 L-30 28", "#c9a95f", 3), -8 + Math.sin(t) * 0.6) + G(214, 652, 1, R(-44, -44, 88, 84, "#7fa39a", 2.6, 14) + circle(0, -2, 20, "#a9c4bb", false, 2), 9) +
    R(-76, 684, 380, 64, "#d98a6e", 3, 18) + R(-80, 738, 388, 70, SOFAD, 3, 14) + '<rect x="-80" y="738" width="388" height="70" rx="14" fill="url(#hatch)" opacity=".6"/>' + R(268, 640, 58, 176, SOFA, 3.2, 26) + R(-60, 806, 18, 20, "#6a452c", 2) + R(270, 814, 18, 18, "#6a452c", 2);
}
function toys(t) { var s = E(500, 948, 40, 9, "#b89b63", 2.4) + line(500, 946, 500, 866, "#8a6a4a", 8); [["#c4532c", 36, 934], ["#e2a33a", 29, 914], ["#7f9a4a", 22, 896], ["#4f7aa0", 16, 880]].forEach(function (q) { s += E(500, q[2], q[1], 10, q[0], 2.6); }); return s + circle(500, 862, 9, "#e9d3a0", false, 2.4) + G(570, 930, 1, circle(0, 0, 24, "#7fb0c4", false, 2.6) + P_("M-22 -6 q22 14 44 0 M-10 -22 q-10 22 4 46", "#f8f2e4", 3.4), Math.sin(t * 0.8) * 8); }
function cribS(t, inner) {
  var x = -450, w = 290, s = R(x, 590, 16, 240, "#a8794a", 2.8, 6) + R(x + w - 16, 590, 16, 240, "#a8794a", 2.8, 6) + R(x + 12, 740, w - 24, 34, "#f8f2e4", 2.6, 8) + (inner || "");
  for (var i = 1; i < 11; i++) s += line(x + 6 + i * 26, 622, x + 6 + i * 26, 780, "#c79a68", 6); return s + R(x + 4, 604, w - 8, 18, "#b98a5a", 2.8, 9) + R(x + 4, 772, w - 8, 22, "#b98a5a", 2.8, 6);
}
// o: open، out (اللي في البلكونة)، dust {sofa, rug, crib}، baby (رسمة)، noSofa
function salon(t, o) {
  o = o || {}; var s = paper() + R(-900, -600, 2140, 1400, "#ecd6b0", 0), i;
  for (i = 0; i < 22; i++) s += line(-880 + i * 96, -600, -880 + i * 96, 660, "#dcc296", 2.4);
  s += R(-900, 660, 2140, 140, "#d6b88a", 2.8); for (i = 0; i < 16; i++) s += R(-880 + i * 130, 680, 108, 98, "none", 2, 4, ' opacity=".5"');
  s += R(-900, FLN, 2140, 700, "#b98e62", 0) + '<rect x="-900" y="800" width="2140" height="700" fill="url(#hatch)" opacity=".5"/>' + line(-900, FLN, 1240, FLN, INK, 3.4); for (i = 0; i < 4; i++) s += line(-900, 852 + i * 60, 1240, 852 + i * 60, "#8f6a44", 2);
  // لوحة ورف وأباجورة
  s += R(60, 250, 116, 146, "#8a5a3a", 3, 4) + R(72, 262, 92, 122, "#f4ead4", 2) + P_("M74 356 L102 316 L122 342 L138 324 L162 356", "#7f9a6a", 7) + circle(138, 292, 12, "#e2a33a", false, 2);
  s += R(210, 330, 96, 12, "#8a5a3a", 2.8, 3) + shape("M236 330 L232 300 H270 L266 330 Z", "#c4532c", false, 2.4) + P_("M250 300 C246 280 230 274 222 278 M251 300 C252 274 262 262 272 264 M250 300 C250 278 246 264 240 256", "#6d8a45", 6);
  s += '<circle cx="-20" cy="450" r="150" fill="url(#glowO)" opacity=".55"/>' + line(-20, 470, -20, 566, "#6a452c", 6) + shape("M-62 474 L-40 408 H0 L22 474 Z", "#f7dfa0", false, 3);
  s += balcony(t, o) + (o.noCrib ? "" : cribS(t, o.inCrib));
  if (!o.noSofa) s += sofa(t);
  s += E(250, 925, 308, 62, "#cda557", 3) + E(250, 921, 308, 60, RUGC, 3) + '<ellipse cx="250" cy="921" rx="276" ry="48" fill="none" stroke="#c4532c" stroke-width="5" stroke-dasharray="16 12"/>';
  var D = o.dust || {}; s += rds(SOFP, D.sofa || 0, t, 6.5) + rds(RUGP, D.rug || 0, t, 6.5) + rds(CRP, D.crib || 0, t, 6.5);
  return s + (o.noToys ? "" : toys(t));
}
var BBX = 190, BBY = 946;
// بوزات البيبي (الـlerp بتاع نقط، مش زوايا)
function bmix(A, B, k) { k = ease(k); var P = {}; for (var j in A) P[j] = lp(A[j], B[j], k); return P; }
var SITP = Object.assign({}, SIT, { elF: [46, -104], haF: [78, -128] }), SITM = Object.assign({}, SIT, { hd: [16, -186], elF: [66, -112], haF: [56, -164] }), SITUP = Object.assign({}, SIT, { elF: [46, -132], haF: [84, -168], elB: [40, -126], haB: [70, -176] });
function babyPlay(x, y, s, t, o) { return E(x + 40 * s, y + 2, 84 * s, 12 * s, "#a88444", 0.1) + baby(x, y, s, bmix(SIT, SITP, 0.5 + 0.5 * Math.sin(t * 3)), t, Object.assign({ smile: 1 }, o || {})); }
function crawlP(t) { var P = {}, a = Math.sin(t * 6) * 16; for (var j in CRAWL) P[j] = CRAWL[j].slice(); P.haF[0] += a; P.elF[0] += a * 0.6; P.haB[0] -= a; P.elB[0] -= a * 0.6; P.knF[0] -= a * 0.7; P.knB[0] += a * 0.7; P.hd[1] += Math.sin(t * 6) * 3; return P; }
// بيبي من قدام نايم على ضهره (الراس فوق). o: sleep, xray 0..1, red 0..1 (التهاب)، br سرعة النفس
function babyFront(x, y, s, t, o) {
  o = o || {}; var g = "", b = 1 + 0.03 * Math.sin(t * (o.br || 4)), up = o.armsUp === 0 ? 0 : 1;
  [-1, 1].forEach(function (d) { g += tube([[d * 50, 330], [d * 100, 400], [d * 66, 470]], 62, ONES) + E(d * 58, 486, 30, 22, SKINB, 3) + tube(up ? [[d * 80, 190], [d * 160, 190], [d * 176, 110]] : [[d * 80, 190], [d * 130, 250], [d * 128, 320]], 48, ONES) + circle(d * (up ? 176 : 128), up ? 84 : 338, 27, SKINB, false, 3); });
  g += '<g transform="translate(0 260) scale(' + f(b * 100) / 100 + ' 1) translate(0 -260)">' + shape("M-70 150 C-120 160 -124 250 -112 330 C-104 390 104 390 112 330 C124 250 120 160 70 150 Z", ONES, true, 3.2) + '</g>';
  if (o.xray > 0) g += op(o.xray, shape("M-86 176 C-60 160 60 160 86 176 C100 230 96 290 84 312 C40 326 -40 326 -84 312 C-96 290 -100 230 -86 176 Z", "#f8ecdf", false, 2.4) + lungs(0, 236, 0.62, 0.5 + 0.5 * Math.sin(t * (o.br || 4)), t, o.red || 0));
  return G(x, y, s, g + faceF(0, -10, 0.92, t, { sleep: o.sleep, smile: o.smile, oh: o.oh }).replace(/<path d="M-110 150 C[^>]*>(<path d="M-110 150 C[^>]*>)?<path d="M-60 160[^>]*>/, ""));
}
// رئتين: k النفس 0..1، red التهاب
function lungs(x, y, s, k, t, red) {
  var z = 0.92 + 0.12 * k, c = mix("#efb7a8", "#d9584a", (red || 0) * (0.7 + 0.3 * Math.sin(t * 6))), g = "";
  g += P_("M0 -118 V-40 M0 -44 L-34 -14 M0 -44 L34 -14", INK, 20) + P_("M0 -118 V-40 M0 -44 L-34 -14 M0 -44 L34 -14", "#e9d9c0", 14); for (var i = 0; i < 5; i++) g += line(-6, -110 + i * 14, 6, -110 + i * 14, "#b9a583", 2.4);
  var lobe = shape("M14 -56 C40 -92 92 -40 100 30 C106 80 92 100 66 92 C44 84 20 76 16 50 Z", c, true, 3.2) + P_("M34 -14 L58 18 L82 34 M58 18 L56 60 M46 2 L38 34", "#a8584a", 4);
  g += '<g transform="scale(' + f(z * 100) / 100 + ')">' + lobe + '<g transform="scale(-1 1)">' + lobe + '</g></g>';
  if (red > 0) [[52, 20], [-60, 44], [66, 66], [-40, -8]].forEach(function (q, i) { g += '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="' + f(20 + 5 * Math.sin(t * 6 + i)) + '" fill="' + RED + '" opacity="' + f(0.5 * red) + '"/>'; });
  return G(x, y, s, g);
}
// ── جزيئات: nic نيكوتين، gas غاز، bad مادة مسرطنة ──
function atom(x, y, r, c) { return circle(x, y, r, c, false, 2.6) + dotC(x - r * 0.3, y - r * 0.3, r * 0.25, "#fff"); }
function mol(x, y, s, kind, rot) {
  var g = "", i, a, H = [], Q = [], c = kind === "bad" ? "#e0604c" : "#a585c4";
  if (kind === "gas") g = line(-30, 8, 0, -10, INK, 9) + line(0, -10, 32, 8, INK, 9) + atom(-30, 8, 17, "#8cc0de") + atom(0, -10, 20, "#4f86b3") + atom(32, 8, 17, "#8cc0de");
  else {
    for (i = 0; i < 6; i++) { a = i * Math.PI / 3; H.push([-34 + Math.cos(a) * 36, Math.sin(a) * 36]); } for (i = 0; i < 5; i++) { a = i * Math.PI * 0.4 + Math.PI; Q.push([48 + Math.cos(a) * 30, Math.sin(a) * 30]); }
    g += P_(poly(H) + " Z", INK, 9) + P_(poly(Q) + " Z", INK, 9) + line(2, 0, 18, 0, INK, 9); H.concat(Q).forEach(function (q, j) { g += atom(q[0], q[1], 12, j === 4 || j === 8 ? "#4f7aa0" : c); });
    if (kind === "bad") g += line(76, 18, 104, 34, INK, 9) + atom(106, 36, 16, "#f2c14e") + line(106, 36, 128, 12, INK, 8) + atom(130, 10, 13, "#c9402e");
  }
  return G(x, y, s, g, rot || 0);
}
// بيت صغير بقطاع
function houseS(x, y, s, t, col, inner) { return G(x, y, s, R(-110, -130, 220, 190, "#f8f2e4", 3.4, 4) + shape("M-134 -126 L0 -226 L134 -126 Z", col, true, 3.4) + R(-24, -6, 48, 66, "#a8794a", 2.6, 3) + circle(14, 30, 4, "#f2c14e", false, 1.6) + R(-88, -96, 46, 44, "#f7dfa0", 2.6, 3) + R(42, -96, 46, 44, "#f7dfa0", 2.6, 3) + (inner || "")); }
// كوباية عينة
function cupU(x, y, s, t, k) { var top = lerp(80, -40, clamp(k)); return G(x, y, s, clipD("M-84 -100 L-66 110 H66 L84 -100 Z", R(-100, -110, 200, 230, "#eef5f6", 0) + '<path d="M-100 ' + f(top) + ' Q-50 ' + f(top - 8 + 5 * Math.sin(t * 3)) + ' 0 ' + f(top) + ' T100 ' + f(top) + ' V130 H-100 Z" fill="#f0cf5a"/>') + P_("M-84 -100 L-66 110 H66 L84 -100", INK, 4) + R(-96, -128, 192, 32, "#d9694a", 3.2, 8) + R(-52, 14, 104, 58, "#fdfaf3", 2.4, 4) + P_("M-38 34 H38 M-38 50 H16", "#8b8782", 3.4)); }

// رقم في بوكس غامق بمقاس مظبوط
function numB(txt, x, y, k, sz, w) { return pbub(x, y, k, R(-w / 2, -sz * 0.85, w, sz * 1.5, INK, 0, 12) + '<text x="0" y="' + f(sz * 0.24) + '" text-anchor="middle" direction="ltr" style="font:900 ' + sz + 'px Noto Sans Arabic;fill:#fff">' + txt + '</text>'); }
// راس البيبي من الجنب: خد من غير خط، وابتسامة أوضح
babyHead = function (o, t) {
  var g = circle(-10, 4, 11, SKINB, false, 2) + circle(0, 0, 44, SKINB, false, 2.4) + '<path d="M-41 -14 C-40 -46 2 -58 30 -38 C14 -40 -4 -38 -16 -30 C-26 -24 -34 -18 -41 -14 Z" fill="' + HAIRB + '" stroke="' + INK + '" stroke-width="1.6"/>' + curl(-2, -46, 1.1);
  g += '<circle cx="14" cy="14" r="9" fill="' + BLUSH + '" opacity=".7"/><path d="M42 -2 q8 6 0 12" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2"/>';
  if (o.sleep) g += P_("M16 -8 q7 6 14 0", INK, 2.6); else { var bl = Math.abs(Math.sin(t * 0.9)) > 0.97 ? 0.2 : 1; g += E(25, -7, 4.8, 6.4 * bl, INK, 0.1) + dotC(26.5, -9.5, 1.8, "#fff"); }
  return g + (o.smile ? P_("M24 19 q7 8 14 1", "#a8434f", 3.2) : P_("M28 22 q5 1 9 -1", INK, 2.4)) + P_("M19 -21 q6 -4 12 -1", HAIRB, 2.8);
};
