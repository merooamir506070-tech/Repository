// ══ المكواة والشعر المجعّد: البنت girlI()، الخصلة lockI()، المكواة ironI()، قطاع جوه الشعرة ker()، المغناطيس magS()، المسمار nailS() ══
var HB = "#6b3f28", HBL = "#b57b4e", HBD = "#3d2215", TEAL = "#3f8a8c", TEALD = "#2c6668", SULF = "#efbf3a", KER = "#d08a5f", KERD = "#9a5a3a", KERL = "#f0bf94", CUT = "#7a4a30", MRED = "#d8483c", MBLU = "#3f78b5", WTR = "#5f9cc4", WTRL = "#b5d9ec", SKB = "#f1c3a1", SKD = "#cf8f6c";
// خصلة شعر تخينة على مسار، c تجعيدة من 0 لـ1
function lockP(P, w, c, wl, ph, t, col, amp) {
  var n = 44, C = crv(P, n), A = [], B = [], len = 0, S = [0], i, H = "", D = ""; for (i = 1; i <= n; i++) { len += Math.hypot(C[i][0] - C[i - 1][0], C[i][1] - C[i - 1][1]); S.push(len); }
  var M = C.map(function (p, i) { var a = C[Math.min(n, i + 1)], b = C[Math.max(0, i - 1)], dx = a[0] - b[0], dy = a[1] - b[1], l = Math.hypot(dx, dy) || 1, q = i / n, o = Math.sin(S[i] / wl * 6.283 + ph) * (amp || 20) * c * Math.min(1, q * 3.2), sw = 5 * Math.sin(t * 1.5 + ph) * q * q; return [p[0] - dy / l * o + sw, p[1] + dx / l * o]; });
  function off(k, i) { var a = M[Math.min(n, i + 1)], b = M[Math.max(0, i - 1)], dx = a[0] - b[0], dy = a[1] - b[1], l = Math.hypot(dx, dy) || 1, q = i / n, W = w / 2 * Math.min(1, 0.5 + q * 2) * (q > 0.82 ? 1 - (q - 0.82) * 4.6 : 1) * (1 + 0.16 * c * Math.sin(S[i] / wl * 12.566 + ph)); return [M[i][0] - dy / l * W * k, M[i][1] + dx / l * W * k]; }
  for (i = 0; i <= n; i++) { A.push(off(1, i)); B.unshift(off(-1, i)); }
  function ln(k, a, b) { var Q = []; for (var i = a; i <= b; i++) Q.push(off(k, i)); return smooth(Q) + " "; }
  D = ln(-0.45, 2, n - 3) + ln(0.5, 5, n - 5); H = ln(-0.12, 3, n - 8) + ln(0.22, 8, n - 4);
  return shape(smooth(A) + " L" + smooth(B).slice(1) + " Z", col || HB, false, 3) + P_(D, HBD, 2.2, ' opacity=".75"') + P_(H, HBL, 2.6, ' opacity=".85"');
}
// البنت من قدام. (x,y) = نص الوش. o: cL,cR تجعيد كل جنب، fz هيشان، mouth smile|sad|o، brow، gx، gy، lid، wet، top
function girlI(x, y, s, t, o) {
  o = o || {}; var g = "", cl = o.cL == null ? 1 : o.cL, cr = o.cR == null ? 1 : o.cR, fz = o.fz || 0, l = o.lid || 0, br = o.brow || 0, col = mix(HB, "#3a2620", o.wet || 0), i, tp = o.top || TEAL, W;
  if ((t % 3.7) < 0.13) l = 1;
  function side(d, c, back) { var r = "", q; W = 1 + 0.42 * c + 0.3 * fz; var L = back ? [[60, 232, 420], [104, 262, 470], [150, 276, 430]] : [[126, 206, 400], [150, 236, 350]];
    L.forEach(function (z, j) { var x1 = d * z[0], x2 = d * lerp(z[1] * 0.86, z[1] * W * 0.86, 0.6); r += lockP([[d * 10, -272], [x1 * 0.95, -246 + j * 14], [d * ((back ? 176 : 158) + j * 12) * lerp(1, W, 0.3), -110], [x2, 90], [d * (z[1] * 0.8) * W, 260], [d * (z[1] * 0.74 + j * 6) * W, lerp(z[2], z[2] - 60, c)]], back ? 92 : 64, c, 122, j * 1.7 + (d > 0 ? 0.8 : 0), t, back ? mix(col, HBD, 0.35) : col, 24); }); return r; }
  if (fz > 0) g += op(fz * 2, fuzz(0, -20, 300, 330, t, fz));
  g += side(-1, cl, 1) + side(1, cr, 1);
  g += shape("M-270 620 C-262 430 -180 372 -74 350 L74 350 C180 372 262 430 270 620 L270 1100 L-270 1100 Z", tp, true, 3.4) + shape("M-54 200 L-58 352 C-36 410 36 410 58 352 L54 200 Z", "#e2ab88", true, 3) + '<path d="M-54 214 C-30 270 30 270 54 214 L56 262 C24 306 -24 306 -56 262 Z" fill="' + SKD + '" opacity=".55"/>' + shape("M-78 338 C-44 404 44 404 78 338 L96 366 C48 442 -48 442 -96 366 Z", o.topD || TEALD, false, 3) + P_("M-176 470 C-160 560 -168 640 -168 900 M176 470 C160 560 168 640 168 900", TEALD, 4);
  var sk = "M-166 -40 C-172 40 -160 116 -118 182 C-82 234 -38 262 0 262 C38 262 82 234 118 182 C160 116 172 40 166 -40 C178 -180 126 -262 0 -264 C-126 -262 -178 -180 -166 -40 Z";
  g += shape(sk, SKB, false, 3.4) + '<path d="M162 -70 C172 40 162 116 118 182 C82 234 38 262 0 262 C62 238 122 160 132 -30 Z" fill="' + SKD + '" opacity=".34"/><ellipse cx="-94" cy="92" rx="36" ry="25" fill="#ee8f7c" opacity=".34"/><ellipse cx="94" cy="92" rx="36" ry="25" fill="#ee8f7c" opacity=".34"/>';
  [-1, 1].forEach(function (d) { g += P_("M" + d * 120 + " " + f(-46 + 2 * br) + " C" + d * 98 + " " + f(-74 + 6 * br) + " " + d * 62 + " " + f(-72 + 4 * br) + " " + d * 40 + " " + f(-58 - 14 * br), HBD, 9); });
  g += eyeF(-76, 0, o.gx || 0, o.gy || 0, l, { ghost: 0 }) + eyeF(76, 0, o.gx || 0, o.gy || 0, l, { ghost: 0 });
  [-1, 1].forEach(function (d) { var yy = 44 * l; g += P_("M" + d * 138 + " " + f(-4 + yy * 0.3) + " l" + d * 14 + " -12 M" + d * 127 + " " + f(-18 + yy * 0.7) + " l" + d * 12 + " -14", INK, 4); });
  g += P_("M-6 40 C-10 66 -24 84 -20 96 C-10 108 10 108 20 96 C24 86 16 78 12 70", INK, 2.8);
  g += o.mouth === "o" ? E(0, 166, 21, 18, "#7a3a33", 3) + P_("M-22 160 C-10 144 10 144 22 160", "#c8564f", 7) : o.mouth === "sad" ? shape("M-38 176 C-18 158 -8 162 0 164 C8 162 18 158 38 176 C18 172 -18 172 -38 176 Z", "#c8564f", false, 2.4) + P_("M-30 178 C-10 170 10 170 30 178", "#c8564f", 6) : shape("M-48 154 C-20 160 20 160 48 154 C32 194 -32 194 -48 154 Z", "#fff", false, 3) + P_("M-48 154 C-20 162 20 162 48 154", "#c8564f", 6) + P_("M-36 176 C-14 190 14 190 36 176", "#c8564f", 6);
  // غطا الراس والخصل القدامية
  var cap = "M0 -226 C-70 -220 -138 -150 -160 -40 C-176 -50 -196 -60 -198 -40 C-206 -190 -130 -300 0 -304 C130 -300 206 -190 198 -40 C196 -60 176 -50 160 -40 C138 -150 70 -220 0 -226 Z", hs = "";
  g += side(-1, cl, 0) + side(1, cr, 0) + shape(cap, col, false, 3.2);
  for (i = 1; i < 6; i++) hs += [-1, 1].map(function (d) { return "M" + d * 4 + " " + (-230 - i * 12) + " C" + d * (62 + i * 6) + " " + (-226 - i * 11) + " " + d * (134 + i * 6) + " " + (-150 - i * 8) + " " + d * (160 + i * 6) + " -46 "; }).join("");
  g += clipD(cap, P_(hs, HBL, 2.6, ' opacity=".8"')) + P_("M0 -227 V-302", "#e2ab88", 4);
  if (fz > 0) g += op(fz * 2, wisps(0, -40, 230, 280, t, 46, fz));
  if (o.wet) for (i = 0; i < 8; i++) { var p = (t * 0.6 + hash(i)) % 1; g += op(1 - p, dropS((i % 2 ? 1 : -1) * (180 + 60 * hash(i + 4)), 200 + p * 260, 0.6, WTR)); }
  return G(x, y, s, g + (o.ex || ""));
}
function wisps(x, y, rx, ry, t, n, k) { var d = "", h = ""; for (var i = 0; i < n; i++) { var a = -3.6 + i / (n - 1) * 4.06, ux = Math.cos(a), uy = Math.sin(a), l = (46 + 70 * hash(i + 3)) * k, c = (hash(i + 8) - 0.5) * 90 + 8 * Math.sin(t * 2 + i), q = "M" + f(x + ux * rx * 0.92) + " " + f(y + uy * ry * 0.92) + " q" + f(ux * l * 0.6 - uy * c) + " " + f(uy * l * 0.6 + ux * c) + " " + f(ux * l) + " " + f(uy * l) + " "; if (i % 3) d += q; else h += q; } return P_(d, HBD, 3) + P_(h, HBL, 2.6); }
function fuzz(x, y, rx, ry, t, k) { return wisps(x, y, rx * 0.92, ry * 0.92, t, 70, k) + wisps(x, y + 30, rx * 0.8, ry * 0.9, t + 3, 50, k); }
// ── خصلة نازلة من الفروة. yi مكان المكواة: فوقه مفرود وتحته مجعّد. o: c تجعيد عام، wet، fz، cut (تقصف)، limp ──
function lockI(t, o) {
  o = o || {}; var dry = o.dry || 0, yi = o.yi == null ? -999 : o.yi, c0 = o.c == null ? 1 : o.c, N = 25, Y0 = o.y0 == null ? 60 : o.y0, Y1 = o.y1 || 960, X = o.x || 300, W = o.w || 92, s = "", i, Ls = [], col = mix(mix(HB, "#38251d", o.wet || 0), "#a07d5c", dry * 0.7), hc = mix(HBL, "#a9b6bf", o.wet || 0), fz = o.fz || 0;
  function cx(k, y) { var q = clamp((y - Y0) / 260), cc = c0 * ease((y - yi) / 90) * q, lp_ = o.limp ? 1 - 0.75 * ease((y - 330) / 220) * o.limp : 1, bul = (1 - 0.12 * (1 - cc)), fr = fz * (hash(k * 40 + 60) - 0.5) * 130 * Math.pow(q, 1.4) + fz * Math.sin(y / (40 + 20 * hash(k * 9 + 3)) + k * 9) * 13; return X + k * W * lerp(0.7, 1, q) * bul + Math.sin((y - Y0) / 205 * 6.283 * 0.92 + t * 0.7 * 0 + k * 0.35) * 46 * cc * lp_ + 7 * Math.sin(t * 1.3 + k) * Math.pow((y - Y0) / 900, 2) + fr; }
  for (i = 0; i < N; i++) { var k = i / (N - 1) * 2 - 1, P = [], ye = Y1 - 40 * Math.abs(k) + 26 * hash(i + 2); for (var y = Y0; y <= ye; y += 30) P.push([cx(k, y), y]); Ls.push(P); }
  if (fz < 0.5) { var A = Ls[0], B = Ls[N - 1].slice().reverse(), d = smooth(A) + " L" + Ls.map(function (p) { return p[p.length - 1]; }).map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L") + " L" + smooth(B).slice(1) + " Z"; s += (o.wet ? '<path d="' + d + '" fill="' + WTR + '" stroke="' + INK + '" stroke-width="22" stroke-linejoin="round"/><path d="' + d + '" fill="' + WTR + '" stroke="' + WTRL + '" stroke-width="16" stroke-linejoin="round"/>' : "") + shape(d, col, false, 3.6); }
  var a = "", b = "", h = ""; Ls.forEach(function (p, i) { var q = smooth(p) + " "; if (i % 4 === 1) h += q; else if (i % 2) a += q; else b += q; });
  if (fz >= 0.5) s += P_(a + b + h, INK, 9) ;
  s += P_(b, mix(col, "#1d120c", 0.45), fz >= 0.5 ? 5 : 2.6) + P_(a, mix(col, HBL, 0.35), fz >= 0.5 ? 5 : 3) + P_(h, hc, fz >= 0.5 ? 4 : 3.6);
  if (o.cut) { var e = ""; Ls.forEach(function (p, i) { var z = p[p.length - 1]; e += "M" + f(z[0]) + " " + f(z[1] - 8) + " q" + f(-10 - 8 * hash(i)) + " 20 " + f(-20 - 10 * hash(i)) + " " + f(44 + 20 * hash(i + 1)) + " M" + f(z[0]) + " " + f(z[1] - 8) + " q" + f(10 + 8 * hash(i)) + " 20 " + f(14 + 14 * hash(i + 5)) + " " + f(48 + 14 * hash(i + 2)) + " "; }); s += op(o.cut, P_(e, INK, 6.4) + P_(e, "#c9986c", 3.4)); }
  if (o.wet) for (i = 0; i < 7; i++) { var p = (t * 0.55 + i / 7) % 1; s += op(o.wet * (1 - p * p), dropS(X + (hash(i) - 0.5) * 2 * W, 400 + p * 560, 0.62, WTRL)); }
  return s;
}
function scalp(x, y, s) { var D = "M-360 -260 L360 -260 L360 -20 C300 60 190 96 90 80 C30 70 -40 70 -100 84 C-200 100 -300 60 -360 -10 Z", a = "", b = ""; for (var i = 0; i < 34; i++) { var u = i / 33 * 2 - 1, q = "M" + f(u * 60) + " -150 C" + f(u * 140) + " -90 " + f(u * 260) + " -20 " + f(u * 330) + " " + f(70 - 60 * u * u) + " "; if (i % 2) a += q; else b += q; } return G(x, y, s, shape(D, HB, false, 4) + clipD(D, P_(a, HBL, 3, ' opacity=".7"') + P_(b, HBD, 3))); }
// ── المكواة: دراع ورا الشعر ودراع قدامه. (x,y)=وسط اللوحين، gap الفتحة ──
function ironB(x, y, s, gap, rot, hot) { return G(x, y, s, G(210, 0, 1, G(-210, 0, 1, armI(-1, hot)), -(gap || 0) * 9 - 2), rot); }
function ironF(x, y, s, gap, rot, hot, t) {
  var g = G(210, 0, 1, G(-210, 0, 1, armI(1, hot)), (gap || 0) * 5 + 1);
  g += circle(232, 6, 17, "#c9ccd0", false, 3) + circle(232, 6, 6, INK, false, 0) + circle(284, 14, 8, hot ? "#ff6a3a" : "#8a8f94", false, 2.4);
  if (hot) g += '<circle cx="284" cy="14" r="26" fill="url(#glowO)" opacity="' + f(0.5 + 0.4 * Math.sin((t || 0) * 7)) + '"/>';
  // إيد
  g += shape("M420 -58 C470 -76 560 -80 900 -88 L900 96 C560 92 480 88 430 66 Z", SKB, true, 3.4) + [0, 1, 2, 3].map(function (i) { return tube([[352 + i * 33, 60], [342 + i * 33, 30], [344 + i * 33, -8], [360 + i * 33, -34]], 31, SKB) + P_("M" + (337 + i * 33) + " 14 q10 -5 20 0", SKD, 2.6); }).join("") + tube([[452, -56], [404, -70], [352, -64]], 32, SKB) + shape("M340 -76 C352 -84 370 -82 374 -72 C370 -60 352 -56 340 -62 Z", "#d86a5c", false, 2.2);
  return G(x, y, s, g, rot);
}
function armI(k, hot) {
  var g = k > 0 ? shape("M-196 -20 C-206 0 -200 30 -176 34 L180 38 C250 44 300 34 520 40 L520 0 C300 -4 240 -14 190 -20 Z", "#3a3f47", false, 3.4) + P_("M-176 6 L176 8", "#6d747e", 6, ' opacity=".8"') + R(-186, -28, 366, 12, hot ? "#ff8a4a" : "#c98f78", 2.6, 4)
    : shape("M-190 -46 C-200 -20 -196 -8 -176 -4 L190 -4 C300 0 400 -10 520 -6 L520 -40 C400 -44 260 -44 190 -52 Z", "#2b2f36", false, 3.4) + R(-184, -10, 364, 12, hot ? "#ff8a4a" : "#c98f78", 2.6, 4);
  return g + (hot ? '<ellipse cx="0" cy="-20" rx="230" ry="46" fill="url(#glowO)" opacity=".5"/>' : "");
}
// ── مغناطيس صغير ومسمار ──
function magS(x, y, s, rot, pole) { return G(x, y, s, shape("M-17 -13 H5 V13 H-17 Q-22 13 -22 8 V-8 Q-22 -13 -17 -13 Z", pole ? MRED : MBLU, false, 2.6) + R(5, -13, 11, 26, "#eef0f1", 2.6, 2) + P_("M-15 -6 H1", "#fff", 3, ' opacity=".55"'), rot); }
function horse(x, y, s, rot) { return G(x, y, s, shape("M-60 60 V-10 A60 60 0 0 1 60 -10 V60 H24 V-10 A24 24 0 0 0 -24 -10 V60 Z", MRED, true, 3.4) + shape("M0 -70 A60 60 0 0 1 60 -10 V60 H24 V-10 A24 24 0 0 0 0 -34 Z", MBLU, true, 3.4) + R(-60, 36, 36, 26, "#eef0f1", 3) + R(24, 36, 36, 26, "#eef0f1", 3) + P_("M-34 82 V98 M-50 78 L-60 92 M34 82 V98 M50 78 L60 92", ORANGE, 5), rot); }
function nailS(a, b, k, gl) { var L = Math.hypot(b[0] - a[0], b[1] - a[1]), r = Math.atan2(b[1] - a[1], b[0] - a[0]) * 57.3, o = (1 - k) * 90; return G(a[0], a[1], 1, (gl ? '<ellipse cx="' + f(L / 2) + '" cy="0" rx="' + f(L * 0.72) + '" ry="36" fill="url(#glowO)" opacity="' + f(gl) + '"/>' : "") + G(-o, 0, 1, shape("M-14 -6 H" + f(L + 4) + " L" + f(L + 20) + " 0 L" + f(L + 4) + " 6 H-14 Z", SULF, false, 2.8) + R(-24, -17, 12, 34, "#d99a1e", 2.8, 4) + P_("M-8 -2 H" + f(L), "#fff2b8", 2.6)), r); }
// ══ قطاع جوه الشعرة ══ محور الشعرة cx(q)، 4 حبال كيراتين، مسامير ثابتة NL ومغناطيسات MG
// o: c تجعيد 0..1، nails 0..1، nk دخول المسمار، mags 0..1، br فك 0..1، nw مكان جديد 0..1، heat، gl وهج المسامير، crack، wat، in (بلاش غلاف)
var KY0 = -190, KY1 = 1240;
function kAx(q, c, t) { var a = q * 6.283 * 1.36 - 0.2; return [320 + Math.sin(a) * 118 * c, lerp(KY0, KY1, q)]; }
function kPt(i, q, c, t) { var p = kAx(q, c), e = kAx(q + 0.004, c), dx = e[0] - p[0], dy = e[1] - p[1], l = Math.hypot(dx, dy), o = (i - 1.5) * 96; return [p[0] + dy / l * o + 1.6 * Math.sin(t * 1.8 + i * 2 + q * 9), p[1] - dx / l * o]; }
var NL = [[0, 0.26], [1, 0.35], [2, 0.44], [0, 0.52], [1, 0.6], [2, 0.69], [0, 0.77]];
var MG = (function () { var A = [], s = 1; for (var r = 0; r < 17; r++) for (var i = 0; i < 3; i++) { var q = 0.07 + r * 0.053 + i * 0.018; if (NL.some(function (n) { return n[0] === i && Math.abs(n[1] - q) < 0.023; })) continue; A.push([i, q, hash(s++)]); } return A; })();
function rope(P, t, w, heat, cr) {
  var d = smooth(P), g = P_(d, INK, w + 6) + P_(d, mix(KER, "#e8603a", (heat || 0) * 0.65), w), a = "", b = "";
  for (var i = 1; i < P.length - 1; i++) { var p = P[i], e = P[i + 1], dx = e[0] - p[0], dy = e[1] - p[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l * w * 0.46, ny = dx / l * w * 0.46; a += "M" + f(p[0] - nx) + " " + f(p[1] - ny) + " Q" + f(p[0] + dx * 0.55) + " " + f(p[1] + dy * 0.2) + " " + f(p[0] + nx + dx * 1.1) + " " + f(p[1] + ny + dy * 1.1) + " "; b += "M" + f(p[0] - nx * 0.5 + dx * 0.55) + " " + f(p[1] - ny * 0.5 + dy * 0.55) + " L" + f(p[0] + nx * 0.2 + dx * 0.8) + " " + f(p[1] + ny * 0.2 + dy * 0.8) + " "; }
  g += P_(a, mix(KERD, "#a63a20", heat || 0), 4) + P_(b, KERL, 4);
  return g;
}
function kEdge(sd, c, w) { var P = []; for (var j = 0; j <= 36; j++) { var q = j / 36, p = kAx(q, c), e = kAx(q + 0.004, c), dx = e[0] - p[0], dy = e[1] - p[1], l = Math.hypot(dx, dy); P.push([p[0] + dy / l * w * sd, p[1] - dx / l * w * sd]); } return P; }
function ker(t, o) {
  o = o || {}; var c = o.c == null ? 1 : o.c, g = "", h = o.heat || 0, i, j, W = 214, Lf = kEdge(-1, c, W), Rt = kEdge(1, c, W), body = smooth(Lf) + " L" + smooth(Rt.slice().reverse()).slice(1) + " Z";
  if (!o.bare) {
    g += [-1, 1].map(function (sd) { var E_ = kEdge(sd, c, W + 4), r = ""; for (j = 34; j >= 0; j -= 2) { var p = E_[j], e = E_[j + 2], dx = e[0] - p[0], dy = e[1] - p[1], a = Math.atan2(dy, dx) * 57.3 - 90, lf = (o.lift || 0) * (0.7 + 0.5 * hash(j + sd)) * 20; r += G(p[0], p[1], 1, shape("M" + (-sd * 14) + " -10 L" + sd * 16 + " -4 C" + sd * 34 + " 26 " + sd * 34 + " 58 " + sd * 26 + " 84 L" + (-sd * 12) + " 78 Z", mix(CUT, "#a8704a", hash(j) * 0.7), true, 3), a - sd * lf); } return r; }).join("");
    g += shape(body, mix("#f6dfc0", "#ffc08a", h * 0.7), false, 3.6) + clipD(body, '<rect x="-200" y="-100" width="1040" height="1300" fill="url(#hatch)" opacity=".5"/>' + (h ? '<ellipse cx="320" cy="' + f(o.hy || 520) + '" rx="360" ry="' + (o.hy ? 260 : 620) + '" fill="url(#glowO)" opacity="' + f(h * 0.75) + '"/>' : ""));
  }
  if (o.ghost) { var gd = [0, 1, 2, 3].map(function (i) { var P = []; for (j = 0; j <= 30; j++) P.push(kPt(i, j / 30, 1, t)); return smooth(P); }).join(" "); g += op(o.ghost, P_(gd, ORANGE, 8, ' stroke-dasharray="20 16" stroke-dashoffset="' + f(-t * 30) + '"')); }
  // المية جوه
  if (o.wat) for (i = 0; i < 26; i++) { var q = 0.08 + hash(i + 50) * 0.86, k = Math.floor(hash(i + 9) * 3), a = kPt(k, q, c, t), b = kPt(k + 1, q, c, t), z = lp(a, b, 0.5), en = clamp(o.wat * 2.2 - hash(i + 4) * 1.2), out = o.out ? clamp(o.out * 2 - hash(i + 14)) : 0, sd = i % 2 ? 1 : -1, ex = out ? 0 : 1 - ease(en); g += op(Math.min(1, en * 4) * (1 - out), dropS(z[0] + sd * 330 * ex + 7 * Math.sin(t * 2.4 + i) + sd * 200 * out, z[1] - 120 * out + 7 * Math.cos(t * 2 + i), 0.72, WTR)); }
  // المغناطيسات (ورا الحبال)
  var ms = "", rp = "", nl = "", br = o.br || 0, nm = Math.round((o.mags == null ? 1 : o.mags) * MG.length);
  MG.forEach(function (m, i) { var ord = o.ord ? m[2] * 0.99 : i / MG.length; if (ord * MG.length >= nm) return; if (o.only != null && i !== o.only && !(o.rest > m[2])) return;
    var b_ = clamp(br * 1.8 - m[2] * 0.8), nw = o.nw || 0, a = kPt(m[0], m[1], c, t), b = kPt(m[0] + 1, m[1] + 0.004 + 0.034 * (nw ? -1 : 1) * (nw || 1), c, t), dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, r = Math.atan2(dy, dx) * 57.3, ux = dx / l, uy = dy / l, md = lp(a, b, 0.5), gp = 13 + b_ * 2, dv = b_ * 17, sp = b_ * 55 * (hash(i) - 0.5), jig = (b_ ? 3 * Math.sin(t * 9 + i) : 0), kk = o.pp == null ? 1 : pop((o.pp - m[2]) / 0.35);
    if (kk <= 0) return;
    ms += G(md[0], md[1], kk, magS(-ux * gp + jig, -uy * gp - dv, 0.78, r - 50 * b_ + sp, 1) + magS(ux * gp, uy * gp + jig + dv, 0.78, r + 180 - 50 * b_ - sp, 0) + (b_ > 0.1 && b_ < 0.75 ? P_("M0 -20 l-6 -14 M6 18 l6 14", ORANGE, 4) : "")); });
  for (i = 0; i < 4; i++) { var P = []; for (j = 0; j <= 46; j++) P.push(kPt(i, j / 46, c, t)); if (o.draw != null) P = P.slice(0, Math.max(3, Math.round(47 * clamp(o.draw * 1.6 - i * 0.2)))); var R0 = rope(P, t, 36, h); if (o.crack) { [0.24, 0.42, 0.6, 0.78].forEach(function (q, z) { var qq = q + 0.05 * hash(i * 4 + z), k_ = clamp(o.crack * 2 - hash(i * 7 + z)); if (k_ <= 0) return; var p = kPt(i, qq, c, t); R0 += G(p[0], p[1], k_, shape("M-24 -12 L-8 -4 L-14 6 L4 0 L24 12 L22 -6 L8 -10 L12 -18 L-6 -12 Z", mix("#f6dfc0", "#ffc08a", h * 0.7), false, 2.8) + P_("M-26 -14 l-12 -10 M26 14 l12 10 M-18 12 l-10 12", INK, 3)); }); } rp += R0; }
  NL.forEach(function (n, i) { var k = clamp((o.nails == null ? 9 : o.nails * NL.length) - i); if (k <= 0) return; var a = kPt(n[0], n[1], c, t), b = kPt(n[0] + 1, n[1], c, t); nl += op(k * 3, nailS(a, b, ease(k), (o.gl || 0) * (0.65 + 0.35 * Math.sin(t * 5 + i)))); });
  return g + ms + rp + nl + (o.ex || "");
}
function thermI(x, y, k, v, t) { k = pop(k); if (k <= 0) return ""; var H = 250, h = H * clamp(v / 230); return G(x, y, k, R(-26 + 5, -H - 14 + 7, 52, H + 40, INK, 0, 26) + R(-26, -H - 14, 52, H + 40, "#f8f2e4", 3.4, 26) + circle(0, 40, 42, "#f8f2e4", false, 3.4) + circle(0, 40, 30, ORANGE, false, 0) + R(-11, 20 - h, 22, h + 10, ORANGE, 0, 9) + [0, 1, 2, 3, 4].map(function (i) { return line(26, 6 - i * 56, 38, 6 - i * 56, INK, 3); }).join("") + G(0, 126, 1, card(-88, -40, 176, 80) + T(ar(Math.round(v)) + "°", 0, 20, 58, ORANGE, 900))); }
function steamI(x, y, t, k, n, w, col) { var s = ""; for (var i = 0; i < n; i++) { var p = (t * 0.6 + hash(i + 2)) % 1, xx = x + (n > 1 ? i / (n - 1) - 0.5 : 0) * w; s += op(k * Math.sin(p * 3.14), P_("M" + f(xx) + " " + f(y - p * 190) + " q24 -22 0 -46 t0 -46", col || "#9db8c6", 9)); } return s; }
function sponge(x, y, s, t, k) { var g = shape("M-90 -46 Q-96 -60 -78 -62 L78 -62 Q96 -60 92 -44 L96 48 Q94 64 78 62 L-80 62 Q-98 62 -94 44 Z", mix("#f0c64a", "#9fc6cf", k * 0.75), true, 3.4); for (var i = 0; i < 13; i++) g += E(-70 + hash(i) * 140, -44 + hash(i + 5) * 88, 6 + 7 * hash(i + 2), 5 + 5 * hash(i + 3), "#c9962a", 1.8); return G(x, y, s, g); }
function sprayI(x, y, s, t, on) { var g = R(-58, -90, 116, 260, "#f8f2e4", 3.4, 22) + R(-58, -10, 116, 120, OLIVE, 3, 4) + T("واقي", 0, 40, 36, "#fff", 900) + T("حرارة", 0, 86, 36, "#fff", 900) + R(-24, -122, 48, 34, "#4a5360", 3, 5) + shape("M-60 -176 H30 V-122 H-26 L-44 -100 L-56 -106 L-44 -140 L-60 -146 Z", "#4a5360", false, 3.4); if (on > 0) for (var i = 0; i < 26; i++) { var p = (t * 1.3 + hash(i)) % 1; g += op(on * (1 - p), circle(-66 - p * 220, -160 + (hash(i + 5) - 0.5) * 230 * p, 5 + 5 * hash(i + 2), WTRL, false, 1.8)); } return G(x, y, s, g); }
function sprayBottle(x, y, s, t, k) { var g = shape("M-56 -20 C-60 -60 -30 -70 -26 -96 H26 C30 -70 60 -60 56 -20 L60 170 Q60 186 44 186 H-44 Q-60 186 -60 170 Z", WTRL, true, 3.4) + shape("M-57 50 H57 L60 170 Q60 186 44 186 H-44 Q-60 186 -60 170 Z", WTR, false, 2.6) + R(-28, -122, 56, 30, "#4a5360", 3, 5) + shape("M-70 -176 H36 V-122 H-26 L-46 -96 L-58 -104 L-46 -140 L-70 -146 Z", "#4a5360", false, 3.4); for (var i = 0; i < 20; i++) { var p = (t * 1.2 + hash(i)) % 1; g += op(k * Math.min(1, (1 - p) * 3), dropS(-80 - p * 210, -160 + (hash(i + 5) - 0.5) * 300 * p + 120 * p * p, 0.5 + 0.3 * hash(i), WTR)); } return G(x, y, s, g); }
function cloudBig(x, y, s, t) { return G(x + 8 * Math.sin(t), y, s, shape("M-190 60 C-260 60 -256 -30 -186 -30 C-180 -110 -70 -120 -40 -70 C10 -140 130 -110 126 -36 C200 -50 230 60 160 60 Z", "#dfe8ec", true, 3)); }
function lens(x, y, r, inner, rot) { var id = "ln" + (++CLIPN); return G(x, y, 1, G(0, 0, 1, P_("M" + f(r * 0.72) + " " + f(r * 0.72) + " L" + f(r * 1.45) + " " + f(r * 1.45), INK, 34) + P_("M" + f(r * 0.76) + " " + f(r * 0.76) + " L" + f(r * 1.43) + " " + f(r * 1.43), "#b98a4e", 26), rot || 0) + '<clipPath id="' + id + '"><circle r="' + r + '"/></clipPath>' + circle(0, 0, r + 9, "#4a5360", false, 4) + circle(0, 0, r, "#f8f2e4", false, 2) + '<g clip-path="url(#' + id + ')">' + inner + '</g>' + P_("M" + f(-r * 0.7) + " " + f(-r * 0.3) + " a" + f(r * 0.8) + " " + f(r * 0.8) + " 0 0 1 " + f(r * 0.45) + " " + f(-r * 0.45), "#fff", 7, ' opacity=".8"')); }
function zap(x, y, s, k, t, rot) { return k <= 0 ? "" : G(x, y, s * pop(k) * (1 + 0.1 * Math.sin(t * 14)), shape("M10 -60 L-26 8 L-2 8 L-14 60 L30 -14 L6 -14 L22 -60 Z", "#f2c14e", false, 3.4), rot); }
