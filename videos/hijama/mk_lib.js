function bg2(wall, flo, y) { return paper() + bgC(wall) + R(-600, y, 1840, 1200, flo, 0) + '<rect x="-600" y="' + y + '" width="1840" height="1200" fill="url(#hatch)" opacity=".35"/>' + line(-600, y, 1240, y, INK, 3); }
function pill(text, x, y, k, col, sz) { k = pop(k); if (k <= 0) return ""; var w = text.length * sz * (/[ضصشس]/.test(text) ? 0.64 : 0.57) + 44; return G(x, y, k, R(-w / 2 + 4, -sz * 0.78 + 6, w, sz * 1.5, INK, 0, sz * 0.75) + R(-w / 2, -sz * 0.78, w, sz * 1.5, col, 3, sz * 0.75) + T(text, 0, sz * 0.36, sz, "#fff", 900)); }
// ══ رسومات المكياج: مكياج على وش الست رقم ٢ mkO()، العين الكبيرة bigE()، السرير bedTop()/sideS()، طبقة المكياج على الجلد mkL() ══
PJ = "#cc7c83"; PJD = "#a85c64"; MAUVE = "#c8303c";
var HOTM = "#d8382c", OKM = "#5f8a3a", MASC = "#17120f", FOUND = "#c98a5e", NAVY = "#2b3a5c";
var MDEFS = '<defs><radialGradient id="mSm"><stop offset="0" stop-color="#15100e" stop-opacity=".85"/><stop offset=".55" stop-color="#241a18" stop-opacity=".45"/><stop offset="1" stop-color="#241a18" stop-opacity="0"/></radialGradient><radialGradient id="mBl"><stop offset="0" stop-color="#e2476a" stop-opacity=".6"/><stop offset="1" stop-color="#e2476a" stop-opacity="0"/></radialGradient>'
  + '<radialGradient id="mW" cx=".5" cy=".45" r=".62"><stop offset="0" stop-color="#ffffff"/><stop offset=".7" stop-color="#fbf4ec"/><stop offset="1" stop-color="#e2c9bd"/></radialGradient><radialGradient id="mIr"><stop offset="0" stop-color="#3a200f"/><stop offset=".45" stop-color="#8a5630"/><stop offset=".82" stop-color="#b57b45"/><stop offset="1" stop-color="#40230f"/></radialGradient>'
  + '<linearGradient id="mSk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6cfb0"/><stop offset=".5" stop-color="#f2bf9c"/><stop offset="1" stop-color="#f6cfb0"/></linearGradient><radialGradient id="mRed"><stop offset="0" stop-color="#d8382c" stop-opacity=".7"/><stop offset="1" stop-color="#d8382c" stop-opacity="0"/></radialGradient></defs>';
// مكياج فوق وش headB: mk كمية، sm سيحان المسكرة، off = 0..1 العين الشمال اتمسحت
function mkO(t, o) {
  var a = o.mk || 0, sm = o.sm2 || 0, s = MDEFS, bl = o.shut || Math.sin(t * 1.3 + 0.6) > 0.992;
  [-1, 1].forEach(function (d) {
    var A = a * (d < 0 ? 1 - (o.off || 0) : 1 - (o.offR || 0)), S = sm * (d < 0 ? 1 - (o.off || 0) : 1 - (o.offR || 0)), g = "", i;
    g += op(0.62 * A, fp(bl ? "M-42 6 C-30 -30 22 -38 50 -12 C30 12 -16 18 -42 6 Z" : "M-43 6 C-28 -20 10 -29 44 -12 L58 -26 C34 -44 -24 -40 -43 6 Z", "#84508f"));
    if (S > 0) { g += el(0, 27, 48, 19 + 6 * S, "mSm", S); [[-20, 60], [4, 96], [24, 74]].forEach(function (q, j) { var L = q[1] * S; g += op(0.75 * S, P_("M" + q[0] + " 18 q" + (3 - 4 * j) + " " + f(L * 0.5) + " " + (j - 2) * 2 + " " + f(L), "#1d1513", 5 - j)) + op(S, '<circle cx="' + (q[0] + (j - 2) * 2) + '" cy="' + f(18 + L) + '" r="' + f(4.6 - j * 0.6) + '" fill="#1d1513" opacity=".8"/>'); }); }
    if (A > 0) { var L = ""; for (i = 0; i < 8; i++) { var x = -30 + i * 10.4, yy = bl ? 8 + 5 * Math.sin((i + 0.6) / 8 * 3.1) - i * 1.4 : -4 - 13 * Math.sin((i + 0.8) / 8 * 2.8), dy = bl ? 17 : -17 - i * 0.9; L += "M" + f(x) + " " + f(yy) + " q" + f((i - 2.5) * 0.7) + " " + f(dy * 0.6) + " " + f((i - 2.5) * 2) + " " + f(dy); } g += op(A, P_(L, MASC, 3.4) + P_(bl ? "M-40 7 C-20 20 24 16 46 -7" : "M-42 8 C-30 -20 10 -30 44 -12 L58 -22", MASC, 5)); }
    s += '<g transform="translate(' + 70 * d + ' 0) scale(' + d + ' 1)">' + g + '</g>' + el(d * 88, 82, 50, 36, "mBl", 0.8 * a);
  });
  if (a) s += op(0.62 * a, fp("M-60 146 C-42 136 -24 126 -15 127 C-8 127 -5 131 0 131 C5 131 8 127 15 127 C24 126 42 136 60 146 C44 164 24 172 0 172 C-24 172 -44 164 -60 146 Z", "#b5122e")) + P_("M-58 146 C-36 147 -18 142 -14 145 C-6 147 -4 150 0 150 C4 150 6 147 14 145 C18 142 36 147 58 146", "#5e0f1c", 2);
  return s + (o.ex || "");
}
function HM(x, y, s, t, o, k) { return GB(x, y, s, lwk(BDEFS + '<g>' + headB(t, o) + mkO(t, o) + '</g>', k || 1)); }
function BM(x, y, s, t, o, k) { var h = bustB(t, o) + mkO(t, o); if (o.worry) h = h.replace(/<path d="M-38 -45 /g, '<path transform="rotate(' + f(15 * o.worry) + ' 10 -46)" d="M-38 -45 '); if (o.pj) h = h.replace(/url\(#bBl\)/g, "#a9bfe0").replace(/#a85c64/g, "#7d97c0"); if (o.hair) h = h.replace(/url\(#bHair\)/g, o.hair[0]).replace(/#8a5f42/g, o.hair[1]).replace(/#3b261b/g, o.hair[2]); if (o.top) h = h.replace(/url\(#bBl\)/g, o.top[0]).replace(/#a85c64/g, o.top[1]); return GB(x, y, s, lwk(h, k || 1)); }

// ── السرير من فوق ──
function bedTop(t, o) {
  o = o || {}; var br = Math.sin(t * 1.6) * 5, dy = o.dy || 0, s = bgC("#c9d0e4"), i;
  s += R(-600, -600, 1840, 760, "#7d5a42", 0) + '<rect x="-600" y="-600" width="1840" height="760" fill="url(#hatch)" opacity=".5"/>' + line(-600, 160, 1240, 160, INK, 4) + R(-60, 136, 760, 26, "#96704f", 3, 8);
  s += P_("M20 700 q60 40 40 120 M610 690 q-50 60 -30 130", "#a9b2cc", 4);
  s += shape("M-20 760 C-60 560 -50 300 10 230 C180 190 460 190 630 230 C690 300 700 560 660 760 C460 800 180 800 -20 760 Z", "#f7f2e6", true, 3.6) + P_("M34 300 q40 60 20 150 M606 300 q-40 60 -20 150 M60 700 q40 -40 90 -40", "#d3c9b0", 4);
  s += BM(320, 470 + dy, 0.98, t, o, 1) + (o.over || "");
  s += shape("M-80 " + f(860 + br) + " C100 " + f(815 - br) + " 540 " + f(815 - br) + " 720 " + f(860 + br) + " V1500 H-80 Z", TEAL, true, 3.6) + shape("M-80 " + f(860 + br) + " C100 " + f(815 - br) + " 540 " + f(815 - br) + " 720 " + f(860 + br) + " V" + f(912 + br) + " C540 " + f(868 - br) + " 100 " + f(868 - br) + " -80 " + f(912 + br) + " Z", "#dcebe7", false, 3);
  return s;
}
// ── نايمة على جنبها من مستوى المخدة. lift رفعت راسها 0..1، st بقعة المخدة ──
function sideS(t, o) {
  var L = o.lift || 0, s = bgC(o.day ? "#f3dfc0" : NAVY), i, br = 5 * Math.sin(t * 1.6);
  if (!o.day) for (i = 0; i < 9; i++) s += op(0.4 + 0.5 * Math.abs(Math.sin(t * 1.4 + i * 2)), dot(40 + hash(i) * 560, 170 + hash(i + 20) * 130, 3, "#fff8d8"));
  s += o.day ? sunS(530, 230, 50, t) : moon(530, 230, 42);
  s += R(-600, 830, 1840, 900, "#dfe3ee", 3.4) + R(-600, 930, 1840, 800, "#7d5a42", 3) + '<rect x="-600" y="930" width="1840" height="800" fill="url(#hatch)" opacity=".5"/>';
  var dent = 34 * (1 - L);
  s += shape("M-20 850 C-60 780 -40 690 60 " + f(672) + " C150 " + f(660 + dent) + " 360 " + f(660 + dent) + " 470 680 C560 700 580 790 540 850 Z", "#f7f2e6", true, 3.6) + P_("M10 780 q60 20 90 -10 M500 780 q-40 20 -80 0", "#d3c9b0", 4);
  if (o.st > 0) s += op(o.st, '<ellipse cx="260" cy="730" rx="150" ry="46" fill="' + FOUND + '" opacity=".6"/><ellipse cx="230" cy="726" rx="80" ry="26" fill="#d9486a" opacity=".45"/>' + el(150, 726, 62, 26, "mSm", 1) + P_("M112 708 l-10 -16 M132 702 l-6 -18 M152 700 l0 -18 M172 702 l8 -16", MASC, 5) + '<ellipse cx="350" cy="742" rx="34" ry="15" fill="#b5122e" opacity=".75"/>');
  s += '<g transform="translate(' + f(250 - 10 * L) + ' ' + f(545 - 170 * L + br * 0.3) + ') rotate(' + f(-82 + 26 * L) + ')">' + BM(0, 0, 0.95, t, o, 1) + '</g>';
  s += shape("M" + f(500) + " " + f(560 - 40 * L + br) + " C560 " + f(420 + br) + " 680 400 800 420 V1000 H480 C470 900 470 700 500 " + f(560 - 40 * L + br) + " Z", TEAL, true, 3.6) + P_("M" + f(503) + " " + f(560 - 40 * L + br) + " C478 700 474 860 488 990", "#dcebe7", 20);
  return s;
}

// ══ العين الكبيرة. o: c قفلة، gx/gy، mk مسكرة على الرموش، sm سيحان، red احمرار، scr خربشة، gl غدد، oil زيت طالع، plug سدد، cyst كيس، dry جفاف، ev قلب الجفن، lumps كام كتلة، scar ندوب ══
function bz(P, k) { var a = 1 - k, q = [0, 1].map(function (j) { return a * a * a * P[0][j] + 3 * a * a * k * P[1][j] + 3 * a * k * k * P[2][j] + k * k * k * P[3][j]; }), d = [0, 1].map(function (j) { return 3 * a * a * (P[1][j] - P[0][j]) + 6 * a * k * (P[2][j] - P[1][j]) + 3 * k * k * (P[3][j] - P[2][j]); }), n = Math.hypot(d[0], d[1]) || 1; return [q[0], q[1], d[1] / n, -d[0] / n]; }
var ELO = [[-230, 30], [-90, 128], [150, 100], [240, -30]];
function EUP(c) { return [[-230, 30], [lerp(-150, -90, c), lerp(-120, 128, c)], [lerp(60, 150, c), lerp(-165, 100, c)], [240, -30]]; }
var LMP = [[0.24, 58, 17], [0.36, 84, 23], [0.47, 50, 19], [0.55, 96, 26], [0.64, 58, 21], [0.75, 82, 18], [0.42, 118, 15], [0.83, 50, 14]];
function LP(i) { var q = bz(EUP(0), LMP[i][0]); return [q[0] + q[2] * LMP[i][1], q[1] + q[3] * LMP[i][1]]; }
function lump(x, y, r, i) { var P = []; for (var j = 0; j < 8; j++) { var a = j / 8 * 6.283, q = r * (0.8 + 0.36 * hash(i * 9 + j)); P.push([x + Math.cos(a) * q, y + Math.sin(a) * q * 0.82]); } return shape(closed(P), "#1b1512", false, 2.4) + P_("M" + f(x - r * 0.4) + " " + f(y - r * 0.35) + " q" + f(r * 0.3) + " " + f(-r * 0.2) + " " + f(r * 0.6) + " 0", "#7b6d66", 3); }
function gland(x, y, nx, ny, len, k, o, i, t) {
  var g = "", n = 7, pl = o.plug || 0, w = 1 + 0.12 * pl, q = [x + nx * len * k, y + ny * len * k];
  for (var j = 1; j <= n; j++) { var p = j / n * 0.95; if (p > k) break; [-1, 1].forEach(function (d) { g += '<circle cx="' + f(x + nx * len * p + d * -ny * 7.5) + '" cy="' + f(y + ny * len * p + d * nx * 7.5) + '" r="' + f(7.4 * w) + '" fill="' + (pl ? mix("#f6d76c", "#e9a23a", pl) : "#f6d76c") + '" stroke="#a87a1e" stroke-width="1.8"/>'; }); }
  return g + P_("M" + f(x + nx * 5) + " " + f(y + ny * 5) + " L" + f(q[0]) + " " + f(q[1]), "#a87a1e", 7) + P_("M" + f(x + nx * 5) + " " + f(y + ny * 5) + " L" + f(q[0]) + " " + f(q[1]), "#ffeeb0", 4);
}
function bigE(x, y, s, t, o) {
  o = o || {}; var c = o.c || 0, U = EUP(c), up = "M" + U[0] + " C" + U[1] + " " + U[2] + " " + U[3], D = up + " C" + ELO[2] + " " + ELO[1] + " " + ELO[0] + " Z", g = "", i, q, ev = o.ev || 0, red = o.red || 0;
  // جفن وتجاويف
  g += el(0, -110, 330, 130, "bShade", 0.55) + el(-10, 130, 300, 80, "bShade", 0.35) + (red ? el(0, 0, 340, 210, "mRed", 0.55 * red) : "");
  if (o.mk) g += op(0.5 * o.mk * (1 - ev), fp("M-236 26 C-170 -200 100 -260 262 -60 L240 -30 C60 -165 -150 -120 -230 30 Z", "#84508f"));
  g += P_("M-215 -30 C-150 -205 90 -250 258 -80", "#a7654a", 5) + P_("M-190 92 C-90 178 110 168 210 70", "#c98d6b", 4) + fp("M-250 -250 C-130 -360 110 -390 300 -240 C120 -330 -100 -310 -236 -218 C-262 -214 -266 -238 -250 -250 Z", "#3b261b");
  if (o.sm) { g += el(0, 110, 230, 60 + 30 * o.sm, "mSm", o.sm); [[-120, 150], [-30, 230], [70, 190], [140, 120]].forEach(function (p, j) { g += op(0.8 * o.sm, P_("M" + p[0] + " " + (92 - Math.abs(j - 1.5) * 12) + " q" + (j * 6 - 10) + " " + f(p[1] * 0.5 * o.sm) + " " + (j * 3 - 4) + " " + f(p[1] * o.sm), "#1d1513", 11 - j)); }); }
  // الكورة
  var ix = 10 + (o.gx || 0) * 60, iy = -34 + (o.gy || 0) * 30, ins = '<rect x="-260" y="-200" width="540" height="360" fill="url(#mW)"/>';
  if (red) for (i = 0; i < 12; i++) { var sd = i % 2 ? 1 : -1, yy = -70 + (i >> 1) * 28; ins += op(red, P_("M" + sd * 250 + " " + yy + " q" + -sd * 40 + " " + f(20 * (hash(i) - 0.5)) + " " + -sd * 70 + " " + f(26 * (hash(i + 5) - 0.5)) + " q" + -sd * 20 + " " + f(16 * (hash(i + 3) - 0.5)) + " " + -sd * 46 + " " + f(30 * (hash(i + 8) - 0.5)), "#d5382f", 3.6)); }
  ins += circle(ix, iy, 104, "url(#mIr)", false, 4) + '<circle cx="' + f(ix) + '" cy="' + f(iy) + '" r="74" fill="none" stroke="#d39a5c" stroke-width="30" stroke-dasharray="3 7" opacity=".55"/>' + circle(ix, iy, 42 + 3 * Math.sin(t * 1.2), "#0f0a08", false, 0) + dot(ix + 34, iy - 38, 20, "#fff") + dot(ix - 34, iy + 36, 9, "#fff");
  if (o.scr) { var S = ["M-52 -20 L18 -52 L58 -40", "M-40 14 L30 -8 L74 -14", "M-20 46 L34 26 L66 30"]; S.forEach(function (d, j) { ins += op(clamp(o.scr * 3 - j), '<g transform="translate(' + f(ix) + ' ' + f(iy) + ')">' + P_(d, "#fff", 11) + P_(d, HOTM, 6) + '</g>'); }); }
  if (o.scar) [[-44, -20, 26], [20, 30, 34], [44, -34, 20]].forEach(function (p, j) { ins += op(o.scar, '<ellipse cx="' + f(ix + p[0]) + '" cy="' + f(iy + p[1]) + '" rx="' + p[2] + '" ry="' + f(p[2] * 0.42) + '" fill="#f4f7f7" stroke="#9fb0b5" stroke-width="2.5" transform="rotate(' + (j * 40 - 30) + ' ' + f(ix + p[0]) + ' ' + f(iy + p[1]) + ')"/>' + P_("M" + f(ix + p[0] - p[2]) + " " + f(iy + p[1] + 6) + " l" + p[2] * 2 + " -12", "#fff", 5)); });
  if (o.tear) { ins += op(0.5 * o.tear, '<rect x="-260" y="-200" width="540" height="360" fill="#a9e0f2" opacity=".5"/>') + op(o.tear, P_("M-150 " + f(-40 + 6 * Math.sin(t * 2)) + " C-90 -90 -60 -96 -20 -106 M" + f(150 + 6 * Math.sin(t * 2)) + " 30 C170 10 184 -4 196 -24", "#fff", 10)); }
  if (o.dry) ins += op(0.75 * o.dry, P_("M-190 20 l40 -26 l18 24 l34 -30 M-150 -6 l-6 -34 M150 40 l22 -34 l28 10 M172 6 l-10 -34 M-60 82 l20 -30 l30 8", "#a8564a", 4));
  ins += fp("M-260 -220 H280 V-40 " + "C60 -122 -110 -92 -232 44 Z", "#6b3b28", 0.16) + E(-218, 30, 20, 16, "#e79a8c", 0) + (o.ins || "");
  g += c > 0.97 ? "" : clipD(D, ins) + '<path d="' + D + '" fill="none" stroke="#7d4330" stroke-width="4"/>';
  if (c > 0) g += clipD("M" + EUP(0)[0] + " C" + EUP(0)[1] + " " + EUP(0)[2] + " " + EUP(0)[3] + " L" + U[3] + " C" + U[2] + " " + U[1] + " " + U[0] + " Z", '<rect x="-260" y="-200" width="540" height="360" fill="' + (o.mk ? mix("#efbf9f", "#a8789c", 0.6 * o.mk) : "#efbf9f") + '"/>') + '<path d="' + up + '" fill="none" stroke="#7d4330" stroke-width="4"/>';
  // قلب الجفن: بطانة وردية
  var H = 150 * ev, A = [], B = []; for (i = 0; i <= 20; i++) { q = bz(U, i / 20); var h = H * Math.pow(Math.sin(Math.PI * (0.04 + 0.92 * i / 20)), 0.6); A.push([q[0], q[1]]); B.unshift([q[0] + q[2] * h, q[1] + q[3] * h]); }
  if (ev > 0.02) { var Pd = smooth(A) + " L" + smooth(B).slice(1) + " Z"; g += shape(Pd, "#e9898a", false, 4) + clipD(Pd, [0.2, 0.32, 0.44, 0.56, 0.68, 0.8].map(function (k, j) { var p = bz(U, k); return P_("M" + f(p[0]) + " " + f(p[1]) + " q" + (j % 2 ? 14 : -12) + " -50 " + (j % 2 ? -8 : 10) + " -150", "#c2494c", 4); }).join("") + P_(smooth(A.map(function (p) { return [p[0], p[1] - 14]; })), "#f7b9b4", 9));
    for (i = 0; i < Math.min(LMP.length, o.lumps == null ? 8 : o.lumps); i++) { q = LP(i); g += op((ev - 0.6) * 4, '<ellipse cx="' + f(q[0]) + '" cy="' + f(q[1] + 4) + '" rx="' + LMP[i][2] * 1.6 + '" ry="' + LMP[i][2] * 1.25 + '" fill="#b8302a" opacity=".45"/>' + lump(q[0], q[1], LMP[i][2], i)); }
    if (o.scar) g += op(o.scar, LMP.slice(0, 6).map(function (m, j) { var p = LP(j); return P_("M" + f(p[0] - 18) + " " + f(p[1] + 4) + " q18 -14 36 0 M" + f(p[0] - 4) + " " + f(p[1] - 14) + " l6 24", "#fde6e2", 6); }).join("")); }
  // الغدد
  if (o.gl) { [0, 1].forEach(function (lo) { var n = lo ? 13 : 15; for (var j = 0; j < n; j++) { var k = (j + 0.9) / (n + 0.8), p = lo ? bz(ELO, k) : bz(U, k), kk = clamp(o.gl * 2 - k), nx = p[2] * (lo ? -1 : 1), ny = p[3] * (lo ? -1 : 1), len = (lo ? 74 : 122) * (0.55 + 0.45 * Math.sin(Math.PI * k)); if (kk <= 0) continue; g += gland(p[0] + nx * 9, p[1] + ny * 9, nx, ny, len, kk, o, j, t);
      if (o.oil) { var w = wrap(t * 0.55 + hash(j + lo * 30), 0, 1); g += op(o.oil * Math.sin(w * 3.14), circle(p[0] + nx * lerp(30, -26, w), p[1] + ny * lerp(30, -26, w), 7, "#ffd23f", false, 1.8)); }
      if (o.plug > 0) g += op(clamp(o.plug * 2 - k), lump(p[0] + nx * 4, p[1] + ny * 4, 10, j)); } }); }
  // الرموش بالمسكرة
  for (i = 0; i < 19; i++) { var k = (i + 0.8) / 19.6, p = bz(U, k), h2 = H * Math.pow(Math.sin(Math.PI * (0.04 + 0.92 * k)), 0.6), bx = p[0] + p[2] * h2, by = p[1] + p[3] * h2, dn = clamp(c * 1.4 - 0.2), dx = lerp(p[2] + (k - 0.42) * 0.7, (k - 0.45) * 0.7, dn), dy = lerp(p[3], 1, dn), L = (o.gl ? 0.45 : 1) * (66 + 34 * k) * (1 + 0.1 * Math.sin(i * 2.4)) * (1 - 0.25 * ev), ex = bx + dx * L, ey = by + dy * L, m = o.mk || 0; if (o.gl) { dy = lerp(dy, -dy * 0.5, 0); }
    var pd = "M" + f(bx) + " " + f(by) + " Q" + f(bx + dx * L * 0.65 - 8 * (0.5 - k)) + " " + f(by + dy * L * 0.45) + " " + f(ex) + " " + f(ey); if (!(o.gl)) g += P_(pd, MASC, 5 + 5 * m); if (m && !o.gl) { if (i % 2) g += circle(lerp(bx, ex, 0.62), lerp(by, ey, 0.58), 6.5 * m, MASC, false, 0); if (i % 3 === 0) g += circle(ex, ey, 6 * m, MASC, false, 0); } }
  if (o.gl) g += P_(up, "#8a5136", 7);
  if (c < 0.6 && !o.gl) for (i = 0; i < 13; i++) { p = bz(ELO, (i + 1) / 14); g += P_("M" + f(p[0]) + " " + f(p[1]) + " q" + f((i - 6) * 0.6) + " 14 " + f((i - 6) * 2.4) + " 28", MASC, 3 + 3 * (o.mk || 0)); }
  if (o.cyst) { q = [70, -178]; var r = 58 * o.cyst * (1 + 0.03 * Math.sin(t * 5)); g += '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="' + f(r * 1.7) + '" fill="url(#mRed)"/>' + circle(q[0], q[1], r, "#ef9a86", false, 4) + E(q[0] - r * 0.1, q[1] - r * 0.05, r * 0.62, r * 0.55, "#f7e29a", 2.6) + E(q[0] - r * 0.35, q[1] - r * 0.45, r * 0.24, r * 0.13, "#fff", 0); }
  return G(x, y, s, g + (o.ex || ""));
}
function skinBg() { return BDEFS + MDEFS + '<rect x="-600" y="-600" width="1840" height="2300" fill="url(#mSk)"/>'; }
function crumb(x, y, r, a, i) { return G(x, y, 1, shape("M" + f(-r) + " " + f(-r * 0.3) + " L" + f(-r * 0.2) + " " + f(-r * (0.8 + 0.3 * hash(i))) + " L" + f(r) + " " + f(-r * 0.2) + " L" + f(r * 0.5) + " " + f(r * 0.8) + " L" + f(-r * 0.6) + " " + f(r * 0.6) + " Z", MASC, false, 1.4), a); }

// ══ طبقة المكياج فوق قطاع الجلد sec() ══
function sky(o, col, k) { var a = []; for (var x = -300; x <= 940; x += 20) a.push([x, SF(x, o) - 2]); return '<path d="' + poly(a) + ' V-600 H-300 Z" fill="' + col + '" opacity="' + f(k) + '"/>'; }
function mkL(t, o, k, h, dirt) { if (k <= 0) return ""; h = (h || 34) * k; var s = sfBand(o, -h, 3, FOUND, true), i; for (i = 0; i < 46; i++) { var x = -40 + hash(i + 60) * 720, y = SF(x, o) - h * (0.2 + 0.6 * hash(i + 12)) + 2 * Math.sin(t * 2 + i); if (hash(i + 5) > (dirt || 0)) continue; s += i % 3 === 0 ? circle(x, y, 7, SEB, false, 1.6) : i % 3 === 1 ? circle(x, y, 6.5, "#8fcbe6", false, 1.6) : crumb(x, y, 7, i * 50, i).replace(MASC, "#6d5a48"); } return s + P_(poly((function () { var a = []; for (var x = -300; x <= 940; x += 20) a.push([x, SF(x, o) - h + 7]); return a; })()), "#f0bd94", 4, ' opacity=".8"'); }
// ماسكرا: عصاية وعلبة. الطرف (0,0) لفوق
function wand(x, y, s, rot) { var g = line(0, 40, 0, 190, INK, 11) + line(0, 40, 0, 190, "#8d8d95", 5) + shape("M-9 0 C-14 30 -14 70 -9 104 H9 C14 70 14 30 9 0 Z", MASC, false, 2); for (var i = 0; i < 12; i++) g += P_("M-19 " + (8 + i * 8.6) + " L19 " + (3 + i * 8.6), MASC, 4); return G(x, y, s, g + R(-21, 186, 42, 190, "#d14d72", 3.4, 8) + R(-21, 196, 42, 14, "#e9c15a", 2.4) + P_("M-10 226 V350", "#f0a3b8", 6), rot); }
function tubeM(x, y, s, rot, see, n, t) { var g = R(-38, -140, 76, 300, see ? "#f6e3ea" : "#d14d72", 4, 12) + R(-24, -176, 48, 40, "#e9c15a", 3.4, 4); if (see) { g += R(-28, -110, 56, 260, MASC, 0, 9).replace("/>", ' opacity=".82"/>'); for (var i = 0; i < n; i++) g += rod(-16 + hash(i) * 32 + 3 * Math.sin(t * 4 + i), -96 + hash(i + 40) * 230 + 4 * Math.cos(t * 3 + i), 0.95, hash(i + 9) * 360 + 20 * Math.sin(t * 5 + i)); } else g += P_("M-20 -110 V130", "#f0a3b8", 8) + '<g transform="rotate(90)">' + T("MASCARA", 14, 9, 34, "#fff", 900) + '</g>'; return G(x, y, s, g, rot); }
function padH(x, y, s, rot, m, dirty) { return pointH(x, y + 6, s, rot, m) + E(x, y, 62 * s, 50 * s, "#fdfcf8", 3.6) + E(x, y, 50 * s, 39 * s, "none", 2).replace("/>", ' stroke-dasharray="5 6"/>') + (dirty ? op(dirty, el(x, y, 44 * s, 30 * s, "mSm", 1) + E(x + 14 * s, y + 10 * s, 20 * s, 10 * s, "#84508f", 0, ' opacity=".5"')) : ""); }
function stopW(x, y, s, k, txt) { var a = 6.283 * clamp(k); return G(x, y, s, R(-14, -108, 28, 26, "#aab2b8", 3, 4) + circle(0, 0, 84, "#f8f2e4", false, 5) + (a > 0.02 ? '<path d="M0 0 L0 -70 A70 70 0 ' + (a > 3.1416 ? 1 : 0) + ' 1 ' + f(70 * Math.sin(Math.min(a, 6.27))) + ' ' + f(-70 * Math.cos(Math.min(a, 6.27))) + ' Z" fill="#8fc0dd"/>' : "") + T(txt, 0, 24, 66, INK, 900)); }
function dot(x, y, r, c) { return '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="' + c + '"/>'; }
function hot(x, y, a, b, k) { return k <= 0 ? "" : '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f(a) + '" ry="' + f(b) + '" fill="url(#fHot)" opacity="' + f(clamp(k)) + '"/>'; }
