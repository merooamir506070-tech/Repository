// ══ ديل الحصان: البنت من الجنب sideG() ومن قدام frontG()، قطاع البصيلات fol()، الزرعة plant()، التوك ══
PJ = "#8fae97"; PJD = "#6f917a"; MAUVE = "#c8553d";
var HR = "#5a3322", HRL = "#a56a42", HRD = "#38200f", TOP = "#8fae97", TOPD = "#6f917a", TIE = "#c8553d", SKS = "#dc9f7b", REDG = "#d8483c";
var OUTL = [[165, -130], [130, -186], [60, -226], [-50, -242], [-140, -205], [-192, -110], [-196, -10], [-165, 90], [-115, 165]];
var OP = null; function outl(q) { if (!OP) OP = crv(OUTL, 80); return OP[Math.round(clamp(q) * 80)]; }
function hairline(o) {
  var r = o.rec || 0, st = lerp(0.12, 0.34, r), a = outl(st), T0 = [-120, -200], P = [a, [116, -148], [98, -104], [58, -84], [36, -26], [10, -4], [-34, -34], [-62, 24], [-60, 84], [-115, 165]];
  return P.map(function (p, i) { return i > 0 && i < 6 ? lp(p, T0, r * [0, 0.4, 0.42, 0.38, 0.22, 0.08][i]) : p; });
}
function strandD(p, T, m) { var cx = (p[0] + T[0]) / 2 * m, cy = (p[1] + T[1]) / 2 * m - 8; return "M" + f(p[0]) + " " + f(p[1]) + " Q" + f(cx) + " " + f(cy) + " " + f(T[0]) + " " + f(T[1]) + " "; }
function scrunch(x, y, s, col, rot, glow) { var g = glow ? '<circle r="95" fill="url(#glowO)" opacity="' + f(glow) + '"/>' : ""; for (var i = 0; i < 5; i++) g += E((i - 2) * 15, (i % 2 ? 4 : -4), 13, 34, col || TIE, 2.6) ; return G(x, y, s, g + P_("M-30 -14 v26 M-15 -10 v24 M0 -14 v26 M15 -10 v24 M30 -14 v26", "#f0a08c", 2.4), rot); }
// ديل الشعر: من نقطة الربط T لنقطة النهاية
function tail(P, w0, w1, t) { var n = 26, C = crv(P, n), L_ = [], R_ = [], hl = "", dk = ""; C.forEach(function (p, i) { var q = i / n, a = C[Math.min(n, i + 1)], b = C[Math.max(0, i - 1)], dx = a[0] - b[0], dy = a[1] - b[1], l = Math.hypot(dx, dy) || 1, w = lerp(w0, w1, Math.sin(Math.min(1, q * 1.25) * 1.57)) * (q > 0.75 ? 1 - (q - 0.75) * 2.6 : 1); p.nx = -dy / l * w; p.ny = dx / l * w; L_.push([p[0] + p.nx, p[1] + p.ny]); R_.unshift([p[0] - p.nx, p[1] - p.ny]); });
  for (var j = -4; j <= 4; j++) { var d = poly(C.slice(0, j % 2 ? n - 1 : n - 3).map(function (p) { return [p[0] + p.nx * j / 5, p[1] + p.ny * j / 5]; })); if (j % 2) hl += d + " "; else dk += d + " "; }
  return shape(smooth(L_) + " L" + smooth(R_).slice(1) + " Z", HR, false, 3.4) + P_(dk, HRD, 2.6) + P_(hl, HRL, 2.2, ' opacity=".8"'); }
// راس البنت من الجنب، وشها لليمين.
// o: rec تراجع خط الشعر، red احمرار الحافة، loose ربطة واسعة، down شعر مفرود، fringe صف خفيف، bumps حبوب، tug قوة الشد، eye (0 مقفولة)، mouth smile|flat|sad، tie لون، glow، grow شعر بيرجع
function sideG(x, y, s, t, o) {
  o = o || {}; var g = "", lo = o.loose || 0, dn = o.down || 0, sw = 9 * Math.sin(t * 1.6), T0 = [lerp(-152, -196, lo), lerp(-206, 60, lo)], tg = (o.tug || 0) * (0.6 + 0.4 * Math.sin(t * 9)), H = hairline(o), i;
  T0 = [T0[0] - 7 * tg, T0[1] - 5 * tg];
  // الشعر ورا الرقبة
  if (dn > 0) g += op(dn * 3, shape("M-60 -236 C-250 -240 -250 0 -232 200 C-226 360 " + f(-262 + sw) + " 460 " + f(-236 + sw) + " 560 C-160 600 -60 590 " + f(-20 + sw * 0.6) + " 540 C-30 400 -20 260 -50 60 Z", HR, false, 3.4) + P_([0, 1, 2, 3, 4, 5, 6].map(function (i) { return "M" + (-205 + i * 26) + " " + (-60 + i * 12) + " C" + (-215 + i * 26) + " 160 " + f(-225 + i * 28 + sw * 0.5) + " 340 " + f(-222 + i * 28 + sw) + " 545"; }).join(" "), HRL, 2.4, ' opacity=".75"'));
  else if (lo < 0.5) g += tail([T0, [T0[0] - 70, T0[1] - 58], [T0[0] - 150, T0[1] + 10], [T0[0] - 172 + sw * 0.5, T0[1] + 190], [T0[0] - 150 + sw, T0[1] + 400], [T0[0] - 172 + sw * 1.8, T0[1] + 520]], 20, 62, t);
  // الهدوم والرقبة
  g += shape("M-262 640 C-262 470 -220 380 -112 344 L66 344 C150 384 190 480 194 640 L194 1200 L-262 1200 Z", TOP, true, 3.4) + P_("M-150 470 C-130 560 -140 640 -140 900", TOPD, 4);
  g += shape("M-120 90 C-112 200 -118 290 -132 356 C-70 400 30 402 76 350 C56 300 52 250 60 186 L60 110 Z", "#e7b592", true, 3.2) + shape("M-138 336 C-70 386 30 388 82 332 L92 366 C36 424 -80 424 -150 370 Z", TOPD, false, 3);
  // الوش والراس
  var face_ = "M165 -130 C182 -108 186 -86 184 -62 C180 -44 178 -40 184 -26 L222 30 C226 42 212 50 194 50 C190 58 192 62 202 72 C208 82 200 90 188 92 C200 98 206 108 196 118 C184 124 182 130 188 146 C194 178 170 206 130 206 C84 206 40 190 4 140 L-115 165 C-190 110 -214 -20 -192 -110 C-170 -190 -110 -240 -50 -242 C30 -246 130 -226 165 -130 Z";
  g += shape(face_, SKINB, false, 3.4) + '<path d="M130 206 C84 206 40 190 4 140 L-20 100 C40 170 90 186 150 176 Z" fill="' + SKS + '" opacity=".4"/><ellipse cx="118" cy="66" rx="36" ry="26" fill="#ee8f7c" opacity=".32"/>';
  if (o.red) g += clipD(face_, P_(smooth(H.slice(0, 6)), REDG, 84, ' opacity="' + f(0.2 * o.red * (0.8 + 0.2 * Math.sin(t * 6))) + '"') + P_(smooth(H.slice(0, 6)), REDG, 42, ' opacity="' + f(0.42 * o.red * (0.8 + 0.2 * Math.sin(t * 6))) + '"'));
  // العين والحاجب والبق
  var ey = o.eye == null ? ((t % 3.6) < 0.13 ? 0 : 1) : o.eye;
  if (ey > 0.4) g += shape("M112 -20 C126 -46 156 -46 168 -24 C156 -6 128 -4 112 -20 Z", "#fff", false, 2.8) + circle(150, -25, 11, "#5a3a22", false, 1.6) + circle(154, -29, 3.4, "#fff", false, 0) + P_("M108 -20 C124 -50 158 -48 172 -26 M172 -28 l12 -10 M166 -36 l9 -12", INK, 4.6);
  else g += P_("M110 -22 C126 -6 154 -6 170 -20 M150 -10 l5 10 M164 -14 l9 8 M134 -9 l1 10", INK, 4.6);
  var bd = o.mouth === "sad" ? 1 : 0; g += P_("M104 " + f(-66 + 4 * bd) + " C124 " + f(-88 + 2 * bd) + " 152 " + f(-84 - 6 * bd) + " 174 " + f(-68 - 14 * bd), HRD, 9) + P_("M200 42 q-10 -10 -18 0", INK, 2.4);
  g += shape("M196 68 C208 76 206 88 188 92 C204 96 206 112 192 118 C178 112 168 102 " + (o.mouth === "sad" ? "158 104 C166 88" : o.mouth === "smile" ? "152 82 C166 86" : "160 93 C168 84") + " 180 74 196 68 Z", LIPS, false, 2.2) + P_("M190 92 C176 92 166 " + (o.mouth === "sad" ? "98 156 106" : o.mouth === "smile" ? "90 148 78" : "92 158 93"), "#8f3a42", 2.8);
  // كتلة الشعر
  var st = lerp(0.12, 0.34, o.rec || 0), O = []; for (i = 24; i >= 0; i--) O.push(outl(lerp(st, 1, i / 24))); if (lo || dn) O = O.map(function (p, j) { var k = 1 + 0.05 * Math.max(lo, dn) * Math.sin(j / 24 * 3.14); return [p[0] * k, p[1] * k]; });
  var hd = smooth(H) + " L" + poly(O).slice(1) + " Z", HC = crv(H, 44), a = "", b = "", q;
  for (i = 0; i <= 44; i++) { q = dn ? strandD(HC[i], [-205 + 3 * i, 230], 1.35) : strandD(HC[i], T0, lerp(1.22, 1.3, lo)); if (i % 2) a += q; else b += q; }
  if (dn || lo) { a = b = ""; for (i = 1; i < 15; i++) { var N = []; for (var m = 0; m <= 16; m++) { var uu = m / 16, A = outl(lerp(st, 1, uu)), B = HC[Math.round(uu * 44)], z = lp(A, B, i / 15); if (!dn) z = lp(z, T0, Math.pow(uu, 2.2)); N.push(z); } q = smooth(N) + " "; if (i % 2) a += q; else b += q; } }
  g += shape(hd, HR, false, 3.4) + clipD(hd, P_(b, HRD, 3) + P_(a, HRL, 2.6, ' opacity=".85"') + (dn ? "" : '<ellipse cx="0" cy="-196" rx="80" ry="18" fill="#d9a06c" opacity=".28" transform="rotate(-4)"/>'));
  // شعيرات الحافة
  var ed = ""; for (i = 0; i < 26; i++) { q = HC[i]; var dx = T0[0] - q[0], dy = T0[1] - q[1], l = Math.hypot(dx, dy); if (dn) { dx = -40; dy = 50; l = 64; } ed += "M" + f(q[0] - dx / l * (4 + 7 * hash(i))) + " " + f(q[1] - dy / l * (4 + 7 * hash(i))) + " l" + f(dx / l * 20) + " " + f(dy / l * 20) + " "; } g += P_(ed, HR, 3.4);
  // المنطقة القديمة: صف خفيف / شعر بيرجع / حبوب
  var H0 = crv(hairline({ rec: 0 }), 44);
  if (o.fringe) { ed = ""; for (i = 0; i < 24; i++) { q = H0[i]; ed += "M" + f(q[0]) + " " + f(q[1]) + " q" + f(-9 + 3 * Math.sin(t * 2 + i)) + " -9 " + f(-26 - 6 * hash(i)) + " " + f(-5 + 8 * hash(i + 4)) + " "; } g += op(o.fringe, P_(ed, HR, 2.8)); }
  if (o.grow) { ed = ""; for (i = 0; i < 26; i++) for (var j = 0; j < 4; j++) { q = lp(H0[i], HC[i], j / 4 + 0.1 * hash(i + j)); ed += "M" + f(q[0]) + " " + f(q[1]) + " l" + f((T0[0] - q[0]) * 0.17 * o.grow) + " " + f(((T0[1] - q[1]) * 0.17 - 6) * o.grow) + " "; } g += P_(ed, HRL, 3.4) + P_(ed, HR, 2); }
  if (o.bumps) [2, 5, 8, 11, 14, 17].forEach(function (i, j) { q = H0[i]; g += pim(q[0] + 12, q[1] + 9, 0.5 * pop((o.bumps * 7 - j) * 0.4), t + j, { w: j % 2 }); });
  // الودن والحلق
  g += shape("M-34 -30 C-10 -52 20 -34 14 0 C10 26 -4 44 -20 42 C-36 40 -46 -14 -34 -30 Z", SKINB, false, 3) + P_("M-24 -18 C-6 -32 6 -18 0 0 C-4 10 -14 12 -14 22", INK, 2.2) + circle(-18, 54, 8, "#e2b23c", false, 2);
  if (!dn) {
    if (lo >= 0.5) g += tail([T0, [T0[0] - 40, T0[1] + 60], [T0[0] - 44 + sw * 0.4, T0[1] + 200], [T0[0] - 26 + sw, T0[1] + 340], [T0[0] - 50 + sw * 1.6, T0[1] + 440]], 26, 58, t);
    g += o.thin ? G(T0[0], T0[1], 1, E(0, 0, 9, 30, "#33373d", 3), lerp(-50, 60, lo)) : scrunch(T0[0], T0[1], lerp(0.86, 1.05, lo), o.tie, lerp(-52, 14, lo) + 90 * 0, o.glow);
  }
  if (o.tug) [3, 9, 15].forEach(function (i, j) { var p = lp(HC[i], T0, 0.22 + 0.12 * ((t * 1.6 + j / 3) % 1)), e = lp(HC[i], T0, 0.52 + 0.12 * ((t * 1.6 + j / 3) % 1)); g += op(o.tug, arrow(p[0], p[1] - 6, e[0], e[1] - 10, ORANGE, 9, 1)); });
  return G(x, y, s, g + (o.ex || ""));
}
function SP(x, y, s, px, py) { return [x + px * s, y + py * s]; }
// شعر بيقع من حافة الجبهة
function fallH(x, y, w, h, n, t, k) { var s = ""; for (var i = 0; i < n; i++) { var p = (t * (0.28 + 0.15 * hash(i)) + hash(i + 20)) % 1, a = hash(i + 7) * 60 - 30 + 24 * Math.sin(t * 2 + i); s += op(k * Math.sin(p * 3.14) * 1.6, G(x + (hash(i + 3) - 0.5) * w + 18 * Math.sin(t * 1.7 + i), y + p * h, 1, P_("M0 -44 C22 -20 -16 14 8 46", INK, 6.5) + P_("M0 -44 C22 -20 -16 14 8 46", HR, 3.8) + circle(0, -46, 5, "#f4e2b0", false, 1.6), a)); } return s; }
// البنت من قدام. o: rec, red, down, mouth, gx, gy, brow, tug, lid, fringe, tone (لون شعر تاني), top
function frontG(x, y, s, t, o) {
  o = o || {}; var g = "", r = o.rec || 0, l = o.lid || 0, br = o.brow || 0, sw = 8 * Math.sin(t * 1.6), C0 = [0, -290 - 8 * (o.tug || 0) * (0.5 + 0.5 * Math.sin(t * 9))], i;
  if (o.down) g += shape("M0 -276 C-230 -276 -236 -60 -226 120 C-222 300 " + f(-250 + sw) + " 400 " + f(-226 + sw) + " 500 C-120 540 120 540 " + f(226 + sw) + " 500 C" + f(250 + sw) + " 400 222 300 226 120 C236 -60 230 -276 0 -276 Z", HR, true, 3.4) + P_([-1, 1].map(function (d) { return [0, 1, 2].map(function (j) { return "M" + d * (196 - j * 14) + " -40 C" + d * (214 - j * 14) + " 120 " + f(d * (200 - j * 16) + sw * 0.5) + " 300 " + f(d * (214 - j * 22) + sw) + " 490"; }).join(" "); }).join(" "), HRL, 3);
  else if (!o.bun) g += tail([[10, -286], [90, -372], [206, -330], [262 + sw * 0.4, -160], [252 + sw, 60], [276 + sw * 1.6, 230]], 24, 60, t);
  g += shape("M-250 560 C-245 420 -170 366 -74 346 L74 346 C170 366 245 420 250 560 L250 1100 L-250 1100 Z", o.top || TOP, true, 3.4) + shape("M-52 215 L-56 350 C-34 402 34 402 56 350 L52 215 Z", "#e7b592", true, 3) + shape("M-72 334 C-40 392 40 392 72 334 L88 364 C46 432 -46 432 -88 364 Z", o.topD || TOPD, false, 3);
  [-1, 1].forEach(function (d) { g += '<g transform="scale(' + d + ' 1)">' + shape("M164 -14 C190 -36 206 -14 200 20 C195 54 180 72 164 62 Z", SKINB, false, 3) + P_("M176 -2 C190 -4 190 24 178 38", INK, 2.2) + circle(184, 70, 7, "#e2b23c", false, 2) + '</g>'; });
  var sk = "M-172 -40 C-178 40 -168 120 -124 188 C-86 240 -40 268 0 268 C40 268 86 240 124 188 C168 120 178 40 172 -40 C184 -180 130 -268 0 -270 C-130 -268 -184 -180 -172 -40 Z";
  g += shape(sk, SKINB, false, 3.4) + '<path d="M168 -70 C178 40 168 120 124 188 C86 240 40 268 0 268 C64 244 126 164 136 -30 Z" fill="#dc9f7b" opacity=".28"/><ellipse cx="-96" cy="100" rx="34" ry="24" fill="#ee8f7c" opacity=".32"/><ellipse cx="96" cy="100" rx="34" ry="24" fill="#ee8f7c" opacity=".32"/>';
  function HL(rr) { var P = []; for (var i = 0; i <= 36; i++) { var a = i / 18 - 1, p = [176 * a, -172 + 26 * Math.pow(Math.abs(Math.sin(a * 2.6)), 3) + 130 * Math.pow(Math.abs(a), 5)]; P.push(lp(p, [0, -272], rr * 0.56 * (1 - Math.pow(Math.abs(a), 10)) * (0.8 + 0.3 * Math.pow(Math.sin(Math.abs(a) * 2.2), 2)))); } return P; }
  var H = HL(r), H0 = HL(0), hd = smooth(H) + " C184 -190 130 -272 0 -274 C-130 -272 -184 -190 " + f(H[0][0]) + " " + f(H[0][1]) + " Z", a = "", b = "";
  if (o.red) g += clipD(sk, P_(smooth(H), REDG, 96, ' opacity="' + f(0.2 * o.red * (0.8 + 0.2 * Math.sin(t * 6))) + '"') + P_(smooth(H), REDG, 46, ' opacity="' + f(0.42 * o.red * (0.8 + 0.2 * Math.sin(t * 6))) + '"'));
  for (i = 0; i <= 36; i++) { var p = H[i], q = o.down ? "M" + f(p[0] * 0.25) + " -272 Q" + f(p[0] * 0.95) + " " + f(lerp(-268, p[1], 0.35)) + " " + f(p[0]) + " " + f(p[1]) + " " : "M" + f(p[0]) + " " + f(p[1]) + " Q" + f(p[0] * 0.82) + " " + f(lerp(p[1], -290, 0.62)) + " " + f(C0[0]) + " " + f(C0[1]) + " "; if (i % 2) a += q; else b += q; }
  g += shape(hd, HR, false, 3.4) + clipD(hd, P_(b, HRD, 3) + P_(a, HRL, 2.8, ' opacity=".85"'));
  var ed = ""; for (i = 1; i < 36; i++) { p = H[i]; ed += "M" + f(p[0]) + " " + f(p[1] + 4 + 6 * hash(i)) + " L" + f(p[0] * 0.94) + " " + f(p[1] - 14) + " "; } g += P_(ed, HR, 3.4);
  if (o.fringe) { ed = ""; for (i = 2; i < 35; i++) ed += "M" + f(H0[i][0]) + " " + f(H0[i][1]) + " q4 -12 " + f(6 * Math.sin(i * 2)) + " -24 "; g += op(o.fringe, P_(ed, HR, 2.6)); }
  [-1, 1].forEach(function (d) { g += P_("M" + d * 120 + " " + f(-48 + 2 * br) + " C" + d * 98 + " " + f(-76 + 6 * br) + " " + d * 62 + " " + f(-74 + 4 * br) + " " + d * 40 + " " + f(-60 - 14 * br), HRD, 9); });
  if (o.eyesOff) g += [-1, 1].map(function (d) { return P_("M" + d * 40 + " 2 C" + d * 58 + " 24 " + d * 100 + " 24 " + d * 118 + " 2 M" + d * 62 + " 18 l" + -d * 4 + " 12 M" + d * 80 + " 21 v13 M" + d * 98 + " 18 l" + d * 5 + " 12", INK, 5); }).join("");
  else { g += eyeF(-78, 0, o.gx || 0, o.gy || 0, l, { ghost: 0 }) + eyeF(78, 0, o.gx || 0, o.gy || 0, l, { ghost: 0 }); if (l < 0.9) [-1, 1].forEach(function (d) { var yy = 44 * l; g += P_("M" + d * 142 + " " + f(-4 + yy * 0.3) + " l" + d * 14 + " -12 M" + d * 130 + " " + f(-18 + yy * 0.7) + " l" + d * 12 + " -14 M" + d * 114 + " " + f(-28 + yy) + " l" + d * 8 + " -14", INK, 4); }); }
  g += P_("M-6 40 C-10 66 -24 84 -20 96 C-10 108 10 108 20 96 C24 86 16 78 12 70", INK, 2.8);
  g += o.mouth === "o" ? E(0, 166, 21, 18, "#7a3a33", 3) + P_("M-22 160 C-10 144 10 144 22 160", LIPS, 7) : o.mouth === "sad" ? shape("M-38 176 C-18 158 -8 162 0 164 C8 162 18 158 38 176 C18 172 -18 172 -38 176 Z", LIPS, false, 2.4) + P_("M-30 178 C-10 170 10 170 30 178", LIPS, 6) : shape("M-46 156 C-20 152 -8 156 0 159 C8 156 20 152 46 156 C24 188 -24 188 -46 156 Z", LIPS, false, 2.4) + P_("M-44 157 C-16 168 16 168 44 157", "#8f3a42", 2.6);
  if (o.bun) g += circle(0, -330, 78, HR, true, 3.4) + P_("M-56 -340 C-20 -396 40 -386 58 -336 M-44 -306 C-10 -350 34 -342 46 -304 M-20 -290 C0 -310 16 -308 26 -290", HRL, 4) + P_("M-46 -276 C-20 -262 20 -262 46 -276", "#b8483a", 16);
  else if (!o.down) g += scrunch(8, -284, 0.8, o.tie, 0, o.glow);
  if (o.tug) [6, 18, 30].forEach(function (i, j) { var k = (t * 1.6 + j / 3) % 1, a1 = lp(H[i], C0, 0.05 + 0.15 * k), e1 = lp(H[i], C0, 0.55 + 0.15 * k); g += op(o.tug, arrow(a1[0], a1[1], e1[0], e1[1], ORANGE, 9, 1)); });
  return G(x, y, s, g + (o.ex || ""));
}
// ══ قطاع البصيلات: 5 بصيلات مايلة لقدام (يمين). السطح y=430، والوعاء الدموي تحت ══
// o: pull شد لورا (شمال)، red، wob خلخلة، bumps، dead [0..1 لكل بصيلة]، fall [0..1]، grow [0..1]، shine، nat اتجاه طبيعي بس
var FX = [-50, 135, 320, 505, 690], FS = 430;
function fsurf(x, o) { var y = FS + 5 * Math.sin(x / 90), p = o.pull || 0; FX.forEach(function (bx, i) { var d = (o.dead && o.dead[i]) || 0, ox = bx + 46 - 30 * p; y -= (34 * p * (1 - d) + 26 * (o.bumps || 0) * (i % 2 ? 1 : 0.5)) * Math.exp(-Math.pow((x - ox) / 42, 2)); }); return y; }
function fband(o, y0, y1, col, h, flat) { var a = [], b = []; for (var x = -400; x <= 1040; x += 12) { a.push([x, fsurf(x, o) + y0]); b.unshift([x, flat ? y1 : fsurf(x, o) + y1]); } return shape(poly(a) + " L" + poly(b).slice(1) + " Z", col, h, 2.8); }
function folP(i, t, o) { var p = o.pull || 0, w = (o.wob || 0) * 7 * Math.sin(t * 7 + i * 1.7), bx = FX[i] - 6 * p, ox = FX[i] + 46 - 30 * p, by = 790 - 34 * p - 26 * (o.wob || 0); return [[bx + w * 0.4, by], [lerp(bx, ox, 0.34) + 6 + w, lerp(by, FS, 0.36)], [lerp(bx, ox, 0.72) + 4, lerp(by, FS, 0.72)], [ox, fsurf(ox, o) + 2]]; }
function hairOut(P, i, t, o, k, dx, dy) { var a = P[3], p = o.pull || 0, sw = 8 * Math.sin(t * 1.4 + i) * (1 - p), N = [[a[0], a[1]], [a[0] + 34, a[1] - 110], [a[0] + 96 + sw * 0.5, a[1] - 230], [a[0] + 200 + sw, a[1] - 330]], F = [[a[0], a[1]], [a[0] - 110, a[1] - 95], [a[0] - 330, a[1] - 285], [a[0] - 760, a[1] - 650]], v = p * 2.2 * Math.sin(t * 26 + i), Q = N.map(function (n, j) { return [lerp(n[0], F[j][0], ease(p)) + (dx || 0), lerp(n[1], F[j][1], ease(p)) + (j ? v : 0) + (dy || 0)]; }); var C = crv(Q, 20).slice(0, Math.max(2, Math.round(21 * (k == null ? 1 : k)))); return smooth(C); }
function hairS(d, w, c) { return P_(d, INK, w + 4.5) + P_(d, c || HR, w) + P_(d, HRL, w * 0.24, ' opacity=".8" transform="translate(-1.6 0)"'); }
function fol(t, o) {
  o = o || {}; var s = paper() + '<rect x="-600" y="-800" width="1840" height="1300" fill="#e3edee" opacity=".8"/>', i, r = o.red || 0, dead = o.dead || [0, 0, 0, 0, 0];
  s += fband(o, 0, 1500, mix("#f4cbb0", "#ee9f86", r * 0.7), false, 1) + shape("M-400 935 C0 915 300 950 1040 925 V1700 H-400 Z", "#f3d78e", true, 2.8);
  for (i = 0; i < 40; i++) s += '<circle cx="' + f(-200 + hash(i) * 1040) + '" cy="' + f(1000 + hash(i + 7) * 190) + '" r="' + f(17 + hash(i + 3) * 14) + '" fill="#f8e5ac" stroke="#dcb867" stroke-width="2"/>';
  for (i = 0; i < 26; i++) { var fx = -160 + hash(i + 11) * 960, fy = 560 + hash(i + 31) * 330; s += P_("M" + f(fx) + " " + f(fy) + " q24 -9 48 0 t48 0", "#dd9f82", 3.6, ' opacity=".75"'); }
  var V = [[-300, 890], [0, 868], [200, 884], [420, 862], [640, 882], [940, 866]], VC = crv(V, 50);
  FX.forEach(function (bx, i) { var P = folP(i, t, o), d = dead[i]; s += op(1 - d * 0.75, tube([[bx - 4, 876], [bx - 14 + 6 * Math.sin(i), 838], [P[0][0], P[0][1] + 18]], 9, "#c9483c")); });
  s += tube(VC, 26 + 9 * r, "#c9483c") + flow(VC, t, 14, "#f0a08e", 0.12, 6.5, 1, "#7c241b");
  if (r) s += '<radialGradient id="rdF"><stop offset="0" stop-color="#d8382c" stop-opacity=".62"/><stop offset=".6" stop-color="#d8483c" stop-opacity=".34"/><stop offset="1" stop-color="#d8483c" stop-opacity="0"/></radialGradient>' + FX.map(function (bx, i) { return E(bx + 24, 590, (110 + 4 * Math.sin(t * 6 + i)), 220, "url(#rdF)", 0, ' opacity="' + f(r * (1 - dead[i])) + '" stroke="none"'); }).join("");
  // البشرة
  s += fband(o, 0, 34, mix("#f8dcc3", "#f0a08c", r * 0.6), false);
  FX.forEach(function (bx, i) {
    var P = folP(i, t, o), d = dead[i], fd = smooth(P), al = 1 - d, fl = (o.fall && o.fall[i]) || 0, gr = o.grow ? o.grow[i] : 1, gl = o.gl && o.gl[i];
    if (d < 1) { var g = P_(fd, INK, 50) + P_(fd, mix("#f3bd9d", "#ec8a72", r), 44) + P_(fd, "#a9634d", 23);
      g += (gl ? '<circle cx="' + f(P[0][0]) + '" cy="' + f(P[0][1]) + '" r="105" fill="url(#glowO)" opacity="' + f(gl) + '"/>' : "") + E(P[0][0], P[0][1], 34, 40, mix("#f2b84b", "#e8693c", r), 3.2) + E(P[0][0] - 8, P[0][1] - 10, 12, 15, "#fbe3a4", 0) + E(P[0][0], P[0][1] + 20, 13, 15, "#d8483c", 2.4);
      s += op(al, g);
      if (!fl && gr > 0 && !d) { var ins = clamp(gr * 2.5), IP = crv(P, 14).slice(0, Math.max(2, Math.round(15 * ins))); s += hairS(smooth(IP), 10) + (gr > 0.4 ? hairS(hairOut(P, i, t, o, (gr - 0.4) / 0.6), i === 2 && o.thinMid ? 6 : 10) : ""); }
      if (fl) { var q = ease(fl); s += op(1.6 - 1.6 * fl, G(-190 * q, -430 * q, 1, hairS(fd, 10) + hairS(hairOut(P, i, t, o, 1), 10) + E(P[0][0], P[0][1], 13, 17, "#f4e2b0", 2.4))); }
    }
    // ندبة
    if (d > 0) { var sc = ""; P[3] = [P[3][0] - 4, P[3][1] + 46]; fd = smooth(P); for (var j = 0; j < 9; j++) { var c = lp(P[0], P[3], j / 8.6); sc += "M" + f(c[0] - 26 + 6 * hash(j)) + " " + f(c[1] + 8 * hash(j + 3)) + " q14 " + (j % 2 ? 12 : -12) + " 26 0 t26 0 "; } s += op(d, P_(fd, "#d9c4ae", 40) + P_(fd, "#efe2d2", 28) + P_(sc, "#a98f78", 3.4)); }
  });
  if (o.dead) s += fband(o, 0, 34, mix("#f8dcc3", "#f0a08c", r * 0.6), false).replace("<path", '<path opacity="' + f(Math.max.apply(null, dead)) + '"');
  if (o.bumps) FX.forEach(function (bx, i) { if (i % 2) s += pim(bx + 74 - 30 * (o.pull || 0), fsurf(bx + 60, o) + 4, 0.9 * o.bumps, t + i, {}); });
  if (o.shine) s += op(o.shine, P_("M" + f(120 + 40 * Math.sin(t * 1.2)) + " " + f(FS - 12) + " q110 -16 220 0", "#fff", 9));
  return s + (o.ex || "");
}
// الزرعة: حبل بيشد الورق والجذور بتتقطع
function plant(t, k) {
  var j = 4 * Math.sin(t * 16) * k, up = 58 * k, s = paper() + E(320, 960, 230, 24, INK, 0, ' opacity=".14"'), i;
  s += shape("M130 640 H510 L470 950 H170 Z", "#c9764a", true, 3.6) + shape("M158 664 H482 L450 926 H190 Z", "#7a5a40", true, 3);
  for (i = 0; i < 26; i++) s += circle(190 + hash(i) * 260, 690 + hash(i + 9) * 215, 4 + 5 * hash(i + 3), i % 2 ? "#5e4330" : "#9a7655", false, 0);
  for (i = 0; i < 9; i++) { var a = (i / 8 - 0.5) * 2, ex = 320 + a * 118, ey = 900 - Math.abs(a) * 90, br = k > 0.45 + 0.05 * i, m = [320 + a * 60, 760 - up * 0.6], sx = 320 + j, sy = 668 - up; s += br ? P_("M" + f(sx) + " " + f(sy) + " Q" + f(320 + a * 34) + " " + f(720 - up) + " " + f(m[0]) + " " + f(m[1]), "#f0e0b8", 7) + P_("M" + f(m[0] + a * 14) + " " + f(m[1] + 40) + " Q" + f(320 + a * 92) + " 830 " + f(ex) + " " + f(ey), "#c98a5a", 6) : P_("M" + f(sx) + " " + f(sy) + " Q" + f(320 + a * 40) + " 760 " + f(ex) + " " + f(ey), "#f0e0b8", 7); }
  s += shape("M116 610 H524 V650 H116 Z", "#d98a5c", true, 3.6) + E(320, 612, 190, 12, "#5e4330", 2.4);
  s += P_("M320 616 C" + f(314 + j) + " 560 " + f(326 + j) + " 500 " + f(320 + j) + " " + f(450 - up), INK, 19) + P_("M320 616 C" + f(314 + j) + " 560 " + f(326 + j) + " 500 " + f(320 + j) + " " + f(450 - up), "#6f8f3e", 14);
  for (i = 0; i < 9; i++) { a = (i - 4) * lerp(15, 9, k); s += G(320 + j, 456 - up, 1, shape("M0 0 C-34 -60 -28 -140 0 -190 C28 -140 34 -60 0 0 Z", i % 2 ? "#7ea04a" : "#93b45c", true, 2.8) + P_("M0 -8 V-150", "#567a2c", 2.4), a); }
  s += P_("M" + f(320 + j) + " " + f(330 - up) + " L320 -300", INK, 15) + P_("M" + f(320 + j) + " " + f(330 - up) + " L320 -300", "#d9b27a", 10) + E(320 + j, 336 - up, 62, 17, "none", 0) + P_("M" + f(262 + j) + " " + f(336 - up) + " a58 17 0 0 0 116 0", INK, 15) + P_("M" + f(262 + j) + " " + f(336 - up) + " a58 17 0 0 0 116 0", "#d9b27a", 10);
  return s + op(k * 3, arrow(430, 330, 430, 200, ORANGE, 13, 1));
}
// أستك رفيع
function elast(x, y, s, col) { return G(x, y, s, E(0, 0, 84, 60, "none", 0) + P_("M-84 0 a84 60 0 1 0 168 0 a84 60 0 1 0 -168 0", INK, 17) + P_("M-84 0 a84 60 0 1 0 168 0 a84 60 0 1 0 -168 0", col || "#4a5360", 11) + R(70, -12, 28, 24, "#c9ccd0", 2.6, 5)); }
function bigScr(x, y, s, t, st) { st = st || 0; var g = "", rx = 118 * (1 + 0.35 * st), ry = 92 * (1 - 0.2 * st), n = 18; for (var i = 0; i < n; i++) { var a = i / n * 6.283; g += E(Math.cos(a) * rx, Math.sin(a) * ry, 34 + 4 * (i % 2), 30, TIE, 3); } g += E(0, 0, rx + 10, ry + 8, "none", 0) + P_("M" + f(-rx) + " 0 a" + f(rx) + " " + f(ry) + " 0 1 0 " + f(2 * rx) + " 0 a" + f(rx) + " " + f(ry) + " 0 1 0 " + f(-2 * rx) + " 0", TIE, 44); for (i = 0; i < n; i++) { a = (i + 0.5) / n * 6.283; g += P_("M" + f(Math.cos(a) * (rx - 22)) + " " + f(Math.sin(a) * (ry - 20)) + " L" + f(Math.cos(a) * (rx + 24)) + " " + f(Math.sin(a) * (ry + 22)), "#8e3524", 3); } return G(x, y, s, g); }
// فرشة شعر
function brush(x, y, s, rot) { return G(x, y, s, P_("M0 60 L0 230", INK, 34) + P_("M0 60 L0 230", "#b98a4e", 27) + R(-42, -90, 84, 160, "#b98a4e", 3.2, 36) + R(-28, -74, 56, 128, "#f3d9c4", 2.4, 24) + [0, 1, 2, 3, 4].map(function (i) { return [-14, 0, 14].map(function (j) { return circle(j, -54 + i * 24, 4, INK, false, 0); }).join(""); }).join(""), rot); }
// عدسة
function lens(x, y, r, inner, rot) { var id = "ln" + (++CLIPN); return G(x, y, 1, G(0, 0, 1, P_("M" + f(r * 0.72) + " " + f(r * 0.72) + " L" + f(r * 1.45) + " " + f(r * 1.45), INK, 34) + P_("M" + f(r * 0.76) + " " + f(r * 0.76) + " L" + f(r * 1.43) + " " + f(r * 1.43), "#b98a4e", 26), rot || 0) + '<clipPath id="' + id + '"><circle r="' + r + '"/></clipPath>' + circle(0, 0, r + 9, "#4a5360", false, 4) + circle(0, 0, r, "#f8f2e4", false, 2) + '<g clip-path="url(#' + id + ')">' + inner + '</g>' + P_("M" + f(-r * 0.7) + " " + f(-r * 0.3) + " a" + f(r * 0.8) + " " + f(r * 0.8) + " 0 0 1 " + f(r * 0.45) + " " + f(-r * 0.45), "#fff", 7, ' opacity=".8"')); }
function clockP(x, y, s, a, k) { return pbub(x, y, k, G(0, 0, s, circle(5, 6, 70, INK, false, 0) + circle(0, 0, 70, "#f8f2e4", false, 3.4) + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(function (i) { var b = i * 0.5236; return line(Math.cos(b) * 54, Math.sin(b) * 54, Math.cos(b) * 62, Math.sin(b) * 62, INK, i % 3 ? 2.4 : 4.4); }).join("") + line(0, 0, Math.sin(a) * 48, -Math.cos(a) * 48, INK, 5) + line(0, 0, Math.sin(a / 12) * 32, -Math.cos(a / 12) * 32, ORANGE, 7) + circle(0, 0, 6, INK, false, 0))); }
function zap(x, y, s, k, t, rot) { return k <= 0 ? "" : G(x, y, s * pop(k) * (1 + 0.1 * Math.sin(t * 14)), shape("M10 -60 L-26 8 L-2 8 L-14 60 L30 -14 L6 -14 L22 -60 Z", "#f2c14e", false, 3.4), rot); }
