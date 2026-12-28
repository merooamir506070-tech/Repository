// ══ رسومات الحباية: البنت من قدام gF()، الحباية pim()، قطاع المسام sec()، الإيد pointH()، صوابع العصر bigF() ══
var GH = "#3b241a", GHL = "#6a4630", PJ = "#b7a3d6", PJD = "#9581ba", MAUVE = "#a8559a", PUS = "#fbf1c4", PUSD = "#e8d28a", SEB = "#f0c64a", REDP = "#d8483c", FLK = "#cfc8ba", WALL = "#e8ab8c", BACT = "#7ea04a", CX = 92, CY_ = 112;
// حباية: r الاحمرار، s الحجم، w الراس البيضا
function pim(x, y, s, t, o) { o = o || {}; var r = o.r == null ? 1 : o.r, w = o.w == null ? 1 : o.w, p = 1 + 0.05 * Math.sin(t * 6); return G(x, y, s, '<circle r="' + f(40 * p) + '" fill="' + REDP + '" opacity="' + f(0.2 * r) + '"/><circle r="' + f(27 * p) + '" fill="' + REDP + '" opacity="' + f(0.38 * r) + '"/>' + circle(0, 0, 15, mix("#e9a58c", "#dd6a58", clamp(r)), false, 2.4) + (w > 0 ? circle(-1, -2, 8 * w, PUS, false, 1.8) + circle(-3.5, -5, 2.2 * w, "#fff", false, 0) : P_("M-7 -6 q4 -5 9 -4", "#f7cdbb", 2.6))); }
// البنت: o: gx gy lid brow mouth(smile|o|flat|sad) , ex (رسم زيادة على الوش), swell عين وارمة, hot
function gF(x, y, s, t, o) {
  o = o || {}; var g = "", l = o.lid || 0, br = o.brow || 0, sw = 4 * Math.sin(t * 1.7);
  g += circle(0, -286, 74, GH, true, 3.4) + P_("M-50 -300 C-20 -350 40 -340 52 -290 M-40 -270 C-10 -310 30 -300 40 -262", GHL, 4) + E(0, -232, 48, 13, MAUVE, 2.6);
  g += shape("M-250 560 C-245 420 -170 366 -74 346 L74 346 C170 366 245 420 250 560 L250 1100 L-250 1100 Z", PJ, true, 3.4);
  g += shape("M-52 215 L-56 350 C-34 402 34 402 56 350 L52 215 Z", "#e7b592", true, 3);
  g += shape("M-62 340 L-104 372 L-52 446 L0 398 L52 446 L104 372 L62 340 C36 402 -36 402 -62 340 Z", PJD, false, 3) + line(0, 400, 0, 1000, INK, 2.6) + circle(14, 480, 7, "#fff", false, 2) + circle(14, 580, 7, "#fff", false, 2);
  [-1, 1].forEach(function (d) { g += '<g transform="scale(' + d + ' 1)">' + shape("M164 -14 C190 -36 206 -14 200 20 C195 54 180 72 164 62 Z", SKINB, false, 3) + P_("M176 -2 C190 -4 190 24 178 38", INK, 2.2) + circle(184, 70, 7, "#e2b23c", false, 2) + '</g>'; });
  g += shape("M-168 -70 C-178 40 -168 120 -124 188 C-86 240 -40 268 0 268 C40 268 86 240 124 188 C168 120 178 40 168 -70 C160 -204 -160 -204 -168 -70 Z", SKINB, false, 3.4);
  g += '<path d="M168 -70 C178 40 168 120 124 188 C86 240 40 268 0 268 C64 244 126 164 136 -30 Z" fill="#dc9f7b" opacity=".28"/>';
  g += '<ellipse cx="-96" cy="100" rx="34" ry="24" fill="#ee8f7c" opacity=".3"/><ellipse cx="96" cy="100" rx="34" ry="24" fill="#ee8f7c" opacity=".3"/>';
  if (o.hot) g += op(o.hot, '<ellipse cx="0" cy="-90" rx="140" ry="60" fill="#e0523c" opacity=".28"/><ellipse cx="-90" cy="96" rx="58" ry="46" fill="#e0523c" opacity=".3"/><ellipse cx="90" cy="96" rx="58" ry="46" fill="#e0523c" opacity=".3"/>');
  g += shape("M-172 -20 C-196 -150 -150 -250 0 -254 C150 -250 196 -150 172 -20 C164 -80 140 -130 60 -176 C30 -150 -60 -110 -120 -104 C-146 -84 -162 -60 -172 -20 Z", GH, true, 3.2) + P_("M56 -178 C70 -210 60 -236 30 -250 M-110 -190 C-60 -226 0 -224 30 -204 M100 -190 C130 -160 148 -130 156 -90 M-140 -130 C-90 -140 -30 -160 20 -190", GHL, 3.4);
  g += P_("M-150 -70 C" + f(-196 + sw) + " 0 " + f(-160 + sw) + " 70 " + f(-184 + sw * 1.6) + " 150", INK, 12) + P_("M-150 -70 C" + f(-196 + sw) + " 0 " + f(-160 + sw) + " 70 " + f(-184 + sw * 1.6) + " 150", GH, 8);
  [-1, 1].forEach(function (d) { g += P_("M" + d * 120 + " " + f(-48 + 2 * br) + " C" + d * 98 + " " + f(-76 + 6 * br) + " " + d * 62 + " " + f(-74 + 4 * br) + " " + d * 40 + " " + f(-60 - 14 * br), GH, 9); });
  g += eyeF(-78, 0, o.gx || 0, o.gy || 0, l, { ghost: 0 }) + eyeF(78, 0, o.gx || 0, o.gy || 0, l, { ghost: 0 });
  if (l < 0.9) [-1, 1].forEach(function (d) { var yy = 44 * l; g += P_("M" + d * 142 + " " + f(-4 + yy * 0.3) + " l" + d * 14 + " -12 M" + d * 130 + " " + f(-18 + yy * 0.7) + " l" + d * 12 + " -14 M" + d * 114 + " " + f(-28 + yy) + " l" + d * 8 + " -14", INK, 4); });
  g += P_("M-6 40 C-10 66 -24 84 -20 96 C-10 108 10 108 20 96 C24 86 16 78 12 70", INK, 2.8) + P_("M-11 98 q5 -5 8 2 M11 98 q-5 -5 -8 2", INK, 2);
  g += o.mouth === "o" ? E(0, 166, 21, 18, "#7a3a33", 3) + P_("M-22 160 C-10 144 10 144 22 160", LIPS, 7) : o.mouth === "sad" ? shape("M-38 176 C-18 158 -8 162 0 164 C8 162 18 158 38 176 C18 172 -18 172 -38 176 Z", LIPS, false, 2.4) + P_("M-30 178 C-10 170 10 170 30 178", LIPS, 6) : o.mouth === "flat" ? shape("M-38 166 C-18 154 -8 158 0 161 C8 158 18 154 38 166 C18 182 -18 182 -38 166 Z", LIPS, false, 2.4) + P_("M-36 167 C-12 164 12 164 36 167", "#8f3a42", 2.6) : shape("M-46 156 C-20 152 -8 156 0 159 C8 156 20 152 46 156 C24 188 -24 188 -46 156 Z", LIPS, false, 2.4) + P_("M-44 157 C-16 168 16 168 44 157", "#8f3a42", 2.6);
  if (o.swell) g += op(o.swell, '<ellipse cx="78" cy="2" rx="' + f(82 + 3 * Math.sin(t * 5)) + '" ry="56" fill="#d8483c" opacity=".35"/>' + shape("M6 -4 C22 -56 134 -56 148 -2 C140 18 20 18 6 -4 Z", "#e58f7c", true, 3) + shape("M10 2 C30 50 130 50 146 2 C120 20 40 20 10 2 Z", "#ea9f8a", false, 3) + P_("M8 2 C40 16 112 16 148 0", INK, 6));
  return G(x, y, s, g + (o.ex || ""));
}
// إيد بتشاور: الطرف عند (0,0)، الصباع لفوق. m=-1 معكوسة
function pointH(x, y, s, rot, m) {
  var g = shape("M-34 236 L-46 900 H112 L100 236 Z", PJ, true, 3.2) + R(-44, 224, 154, 36, PJD, 3, 12) + shape("M-22 100 C-46 118 -46 190 -28 232 H94 C108 196 110 130 98 104 Z", SKINB, false, 3.2);
  g += shape("M-19 130 L-18 14 C-17 -8 17 -8 18 14 L20 130 Z", SKINB, false, 3.2) + '<path d="M-15 126 H17 V136 H-15 Z" fill="' + SKINB + '"/>';
  [[22, 88, 27], [48, 94, 26], [73, 104, 24]].forEach(function (q) { g += R(q[0], q[1], q[2], 74, SKINB, 2.8, 13); });
  g += P_("M-26 176 C-6 158 30 162 44 180", INK, 3) + shape("M-30 186 C-10 160 34 160 46 178 C46 196 26 200 4 200 C-8 206 -24 206 -30 186 Z", SKINB, false, 2.8) + P_("M-10 52 q10 5 20 0 M-10 58 q10 5 20 0", "#c08a68", 2.2);
  g += shape("M-10 14 C-11 -12 -6 -22 0 -22 C6 -22 11 -12 10 14 C6 20 -6 20 -10 14 Z", MAUVE, false, 2.4) + P_("M-4 8 L-3 -10", "#e4b4dc", 3);
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(rot || 0) + ') scale(' + f(s * (m || 1)) + ' ' + f(s) + ')">' + g + '</g>';
}
// صباع كبير جاي من فوق وضفره عند (0,0)
function bigF(x, y, s, rot) { return G(x, y, s, shape("M-78 -560 L-74 -76 C-72 -12 -40 6 0 6 C40 6 72 -12 74 -76 L78 -560 Z", SKINB, false, 3.6) + '<path d="M40 -560 L44 -70 C42 -30 30 -8 10 4 C50 4 72 -14 74 -76 L78 -560 Z" fill="#dc9f7b" opacity=".35"/>' + P_("M-40 -210 q40 16 80 0 M-44 -226 q44 16 88 0", "#c08a68", 3) + shape("M-46 -104 C-48 -40 -36 22 0 24 C36 22 48 -40 46 -104 C30 -130 -30 -130 -46 -104 Z", MAUVE, false, 3.2) + P_("M-26 -96 C-30 -60 -26 -30 -16 -10", "#e4b4dc", 7) + P_("M-40 -106 C-20 -124 20 -124 40 -106", "#f3d3c4", 6), rot); }
function rod(x, y, s, a, col) { return G(x, y, s, R(-13, -6, 26, 12, col || BACT, 2, 6) + P_("M-7 -2 h8", "#cfe09a", 2.2), a); }
function wcell(x, y, s, t) { return G(x, y, s, circle(0, 0, 15, "#f7fbff", false, 2.4) + '<path d="M-6 -3 C-4 -9 6 -8 7 -2 C8 4 0 7 -5 4 C-8 2 -8 -1 -6 -3 Z" fill="#8d9fd0"/>'); }
function flake(x, y, s, a) { return G(x, y, s, shape("M-12 -5 L-2 -10 L11 -4 L8 7 L-7 9 Z", FLK, false, 1.8), a); }

// ══ قطاع المسام (السطح عند y=400). o: seb دهون 0..1، flk جلد ميت، plug سدة، bact عدد، cells (0..1 وصول)، sw ورم، h قبة، pus، red، burst، leak، brk كسر الكولاجين، dent ══
function SF(x, o) { return 400 + 5 * Math.sin(x / 90) - (o.h || 0) * Math.exp(-Math.pow((x - 320) / 125, 2)) + (o.dent || 0) * Math.exp(-Math.pow((x - 320) / 62, 2)); }
function sfBand(o, y0, y1, col, h, y1flat) { var a = [], b = []; for (var x = -300; x <= 940; x += 20) { a.push([x, SF(x, o) + y0]); b.unshift([x, y1flat ? y1 : SF(x, o) + y1]); } return shape(poly(a) + " L" + poly(b).slice(1) + " Z", col, h, 2.8); }
function folW(o) { var w = o.sw || 0, op_ = o.open == null ? 17 : o.open; return [[0, op_], [46, 20 + 40 * w], [110, 30 + 66 * w], [190, 34 + 56 * w], [270, 32 + 18 * w], [340, 36], [400, 46], [444, 34], [462, 0]]; }
function folD(o, inc) { var y0 = SF(320, o), W = folW(o), l = W.map(function (p) { return [320 - p[1] - (p[1] ? inc || 0 : 0), y0 + p[0] * (862 - y0) / 462]; }), r = W.slice(0, -1).reverse().map(function (p) { return [320 + p[1] + (inc || 0), y0 + p[0] * (862 - y0) / 462]; }); return smooth(l.concat(r)); }
function folIn(o, i, sp) { var W = folW(o), q = hash(i * 3 + 1), y = 14 + q * 430, k = 1; for (var j = 0; j < W.length - 1; j++) if (y >= W[j][0] && y <= W[j + 1][0]) { k = lerp(W[j][1], W[j + 1][1], (y - W[j][0]) / (W[j + 1][0] - W[j][0])); break; } var y0 = SF(320, o); return [320 + (hash(i * 7 + 2) * 2 - 1) * Math.max(0, k - 8), y0 + y * (862 - y0) / 462]; }
var VSL = [[[-120, 930], [60, 900], [150, 820], [130, 700], [170, 600], [140, 510]], [[760, 940], [600, 905], [540, 830], [560, 720], [610, 600], [590, 510]]];
var VBL = [[[-120, 990], [100, 965], [320, 985], [540, 960], [760, 990]]];
function burstPts(o) { var a = [], n = 7; for (var i = 0; i < 40; i++) { var an = 0.35 + hash(i + 9) * 2.45, r = 60 + hash(i + 40) * 190; a.push([Math.cos(an) * r * 1.15, Math.sin(an) * r, i]); } return a; }
function sec(t, o) {
  o = o || {}; var s = paper() + '<rect x="-600" y="-600" width="1840" height="1100" fill="#e3edee" opacity=".8"/>', i, x;
  s += sfBand(o, 0, 1500, "#f4cbb0", false, 1) + shape("M-300 900 C0 880 300 915 940 890 V1500 H-300 Z", "#f3d78e", true, 2.8);
  for (i = 0; i < 26; i++) s += '<circle cx="' + f(-100 + hash(i) * 840) + '" cy="' + f(1010 + hash(i + 7) * 130) + '" r="' + f(16 + hash(i + 3) * 14) + '" fill="#f8e5ac" stroke="#dcb867" stroke-width="2"/>';
  if (o.red) s += '<radialGradient id="rdG"><stop offset="0" stop-color="#d8382c" stop-opacity=".75"/><stop offset=".6" stop-color="#d8483c" stop-opacity=".4"/><stop offset="1" stop-color="#d8483c" stop-opacity="0"/></radialGradient>' + clipD((function () { var a = []; for (x = -300; x <= 940; x += 20) a.push([x, SF(x, o)]); return poly(a) + " V1500 H-300 Z"; })(), '<ellipse cx="320" cy="' + f(560 + 110 * (o.leak || 0)) + '" rx="' + f((250 + 90 * (o.leak || 0)) * (1 + 0.03 * Math.sin(t * 6))) + '" ry="' + f(240 + 150 * (o.leak || 0)) + '" fill="url(#rdG)" opacity="' + f(o.red) + '"/>');
  // ألياف الكولاجين
  for (i = 0; i < 9; i++) [0, 1].forEach(function (d) {
    var y = 500 + i * 46, P = [], x0 = d ? 420 : -60, bk = o.brk || 0; for (var j = 0; j <= 8; j++) P.push([x0 + j * 36, y + 9 * Math.sin(j * 1.1 + i) + (d ? 0 : 4)]);
    if (bk > 0) { var near = d ? P.slice(0, 5) : P.slice(4), far = d ? P.slice(4) : P.slice(0, 5); s += P_(smooth(far), "#e0a486", 5); if (i % 2) s += '<g transform="rotate(' + f((d ? 1 : -1) * 30 * bk) + ' ' + f(far[d ? 0 : 4][0]) + ' ' + f(far[0][1]) + ')">' + P_(smooth(near.slice(d ? 2 : 0, d ? 5 : 3)), "#c4604c", 5) + '</g>'; } else s += P_(smooth(P), "#e0a486", 5);
  });
  VBL.forEach(function (P) { s += tube(crv(P, 24), 22, "#6f7fb5"); });
  VSL.forEach(function (P, j) { s += tube(crv(P, 24), 20 + 8 * (o.red || 0), "#c9483c") + flow(crv(P, 24), t + j * 0.4, 8, "#f0a08e", 0.25, 5, 1, "#7c241b"); });
  // الغدة الدهنية
  s += tube([[350, 610], [400, 625], [452, 648]], 30, WALL) + tube([[350, 610], [400, 625], [452, 648]], 14, SEB);
  [[462, 620], [498, 646], [494, 690], [456, 700], [440, 662]].forEach(function (c, k) { s += circle(c[0], c[1], 30 + 1.2 * Math.sin(t * 4 + k), "#f6dc8c", true, 2.6); }); s += circle(468, 660, 24, SEB, false, 0);
  s += o.seb !== 0 ? flow([[466, 660], [430, 636], [380, 618], [334, 608]], t, 4, SEB, 0.3, 7, 1, "#9a7420") : "";
  // المسام
  s += '<path d="' + folD(o, 9) + '" fill="' + WALL + '" stroke="' + INK + '" stroke-width="22" stroke-linejoin="round"/><path d="' + folD(o, 9) + '" fill="' + WALL + '" stroke="' + WALL + '" stroke-width="16" stroke-linejoin="round"/>';
  s += '<path d="' + folD(o) + '" fill="#a9634d" stroke="' + INK + '" stroke-width="2.4"/>';
  if (!o.nohair) s += E(320, 850, 26, 20, "#4a3020", 2.4);
  var hx = o.sw ? 22 * o.sw : 0, hair = "M320 846 C" + f(318 + hx) + " 700 " + f(322 - hx) + " 560 320 " + f(SF(320, o) + 6) + (o.nohair ? "" : " C320 " + f(SF(320, o) - 60) + " 338 " + f(SF(320, o) - 130) + " 372 " + f(SF(320, o) - 190));
  var ins = "", m = Math.round(70 * (o.seb || 0)); for (i = 0; i < m; i++) { var p = folIn(o, i); ins += circle(p[0] + 2 * Math.sin(t * 2 + i), p[1], 9 + hash(i) * 7, i % 3 ? SEB : "#f7d978", false, 1.6); }
  if (o.pus) { var top = SF(320, o), lv = lerp(862, top - 10, o.pus); ins += '<rect x="100" y="' + f(lv) + '" width="440" height="700" fill="' + PUS + '" opacity=".95"/>'; for (i = 0; i < 46; i++) { p = folIn(o, i + 90); if (p[1] > lv) ins += circle(p[0] + 2 * Math.sin(t * 2 + i), p[1] + 2 * Math.cos(t * 1.7 + i), 8 + hash(i) * 6, i % 2 ? "#fffbe6" : PUSD, false, 1.6); } }
  if (!o.nohair) ins += P_(hair, INK, 13) + P_(hair, "#4a3020", 9);
  m = Math.round(34 * (o.flk || 0)); for (i = 0; i < m; i++) { p = folIn(o, i + 200); ins += flake(p[0], p[1], 1, hash(i) * 180 + 10 * Math.sin(t + i)); }
  m = Math.round(o.bact || 0); for (i = 0; i < m; i++) { p = folIn(o, i + 300); ins += rod(p[0] + 4 * Math.sin(t * 3 + i), p[1] + 4 * Math.cos(t * 2.4 + i), 1, hash(i) * 360 + 14 * Math.sin(t * 4 + i)); }
  if (o.cells) for (i = 0; i < 16; i++) { p = folIn(o, i + 420); if (o.cells > 0.55 + 0.4 * hash(i)) ins += wcell(p[0] + 3 * Math.sin(t * 3 + i), p[1] + 3 * Math.cos(t * 2 + i), 0.95, t); }
  s += clipD(folD(o), ins);
  // خلايا المناعة وهي جاية من الدم
  if (o.cells) for (i = 0; i < 26; i++) { var V = VSL[i % 2], q = wrap(t * 0.32 + hash(i), 0, 1), a_ = along(crv(V, 24), 0.25 + 0.7 * hash(i + 5)), e = folIn(o, i + 420); s += op(clamp(o.cells * 2) * Math.sin(q * 3.14), wcell(lerp(a_[0], e[0] + (i % 2 ? 34 : -34), q), lerp(a_[1], e[1], q) + 8 * Math.sin(t * 5 + i), 1.05, t)); }
  // البشرة
  s += (function () { var a = [], b = [], c = [], e = [], op1 = o.dome ? 0 : (folW(o)[0][1] + 8); for (x = -300; x <= 320 - op1; x += 10) { a.push([x, SF(x, o)]); b.unshift([x, SF(x, o) + 36]); } for (x = 320 + op1; x <= 940; x += 10) { c.push([x, SF(x, o)]); e.unshift([x, SF(x, o) + 36]); } var D = function (A, B) { return poly(A) + " L" + poly(B).slice(1) + " Z"; }, col = mix("#f8dcc3", "#ef9a86", clamp((o.red || 0) * 0.6)); return o.dome ? shape(D(a.concat(c), e.concat(b)), col, false, 2.8) + op(o.dome, E(320, SF(320, o) + 16, 60, 26, PUS, 2.4) + E(306, SF(320, o) + 9, 16, 6, "#fff", 0)) : shape(D(a, b), col, false, 2.8) + shape(D(c, e), col, false, 2.8); })();
  if (!o.nohair) { var hy = SF(320, o), hd = "M320 " + f(hy + 10) + " C320 " + f(hy - 60) + " 338 " + f(hy - 130) + " 372 " + f(hy - 190); s += P_(hd, INK, 13) + P_(hd, "#4a3020", 9); }
  if (o.dome) s += P_("M326 " + f(SF(320, o) + 2) + " C332 " + f(SF(320, o) - 40) + " 346 " + f(SF(320, o) - 70) + " 372 " + f(SF(320, o) - 96), INK, 11) + P_("M326 " + f(SF(320, o) + 2) + " C332 " + f(SF(320, o) - 40) + " 346 " + f(SF(320, o) - 70) + " 372 " + f(SF(320, o) - 96), "#4a3020", 7);
  if (o.plug) s += op(o.plug, E(320, SF(320, o) + 6, 26, 17, "#d9b14a", 2.6) + flake(308, SF(320, o) + 2, 1, 20) + flake(330, SF(320, o) + 8, 0.9, 80));
  // انفجار الجدار لجوه
  if (o.burst) { var bk_ = ease(o.burst), lk = o.leak || 0, y0 = 640;
    [[-1, 238], [1, 402]].forEach(function (d) { s += G(d[1], y0, bk_, shape("M0 -52 L" + 26 * d[0] + " -30 L" + 72 * d[0] + " -58 L" + 60 * d[0] + " -14 L" + 112 * d[0] + " 4 L" + 66 * d[0] + " 26 L" + 84 * d[0] + " 72 L" + 34 * d[0] + " 42 L" + 6 * d[0] + " 62 L" + -20 * d[0] + " 6 Z", PUS, false, 3.2)); });
    burstPts().forEach(function (q) { var kk = clamp(bk_ * 0.45 + lk * 0.75 - hash(q[2]) * 0.2), px = 320 + q[0] * kk * 1.35 + 3 * Math.sin(t * 3 + q[2]), py = y0 + q[1] * kk * 1.25; if (kk > 0.12 && Math.abs(px - 320) > 40) s += q[2] % 3 === 0 ? rod(px, py, 1.05, hash(q[2]) * 360) : q[2] % 3 === 1 ? circle(px, py, 12, SEB, false, 2) : circle(px, py, 10, PUS, false, 2); });
  }
  return s;
}
// جوه المسام: نفق
function tunnel(t, n, z) { var s = '<rect x="-600" y="-600" width="1840" height="2300" fill="#d98d74"/>', i, j; for (i = 7; i >= 1; i--) { var r = i * 92 * (z || 1), c = mix("#7d3c30", "#eab79c", i / 7); s += E(320, 540, r * 1.0, r * 1.18, c, 3); for (j = 0; j < 10; j++) { var a = j / 10 * 6.283 + i * 0.4; s += P_("M" + f(320 + Math.cos(a) * r) + " " + f(540 + Math.sin(a) * r * 1.18) + " L" + f(320 + Math.cos(a) * r * 0.86) + " " + f(540 + Math.sin(a) * r * 1.0), INK, 2, ' opacity=".5"'); } }
  var g = ""; for (i = 0; i < 90; i++) { var a1 = hash(i) * 6.283, rr = Math.sqrt(hash(i + 50)) * 290; g += circle(320 + Math.cos(a1) * rr, 560 + Math.sin(a1) * rr * 1.1 + 3 * Math.sin(t * 2 + i), 26 + hash(i + 9) * 18, i % 3 ? SEB : "#f7d978", false, 2.4); if (i % 6 === 0) g += flake(320 + Math.cos(a1) * rr, 560 + Math.sin(a1) * rr, 2.2, i * 40); }
  s += g + P_("M330 560 C350 300 420 60 520 -200", INK, 66) + P_("M330 560 C350 300 420 60 520 -200", "#4a3020", 58) + P_("M316 540 C336 300 400 60 500 -200", "#7a5638", 8);
  for (i = 0; i < n; i++) { a1 = hash(i + 700) * 6.283; rr = Math.sqrt(hash(i + 750)) * 300; var age = clamp(n - i); s += rod(320 + Math.cos(a1) * rr + 8 * Math.sin(t * 3 + i), 560 + Math.sin(a1) * rr * 1.15 + 8 * Math.cos(t * 2.6 + i), 2.5 * age, hash(i) * 360 + 16 * Math.sin(t * 4 + i)); }
  return s; }
function cheek(t, o, inner) { return '<rect x="-400" y="-400" width="800" height="800" fill="' + SKINB + '"/><ellipse cx="0" cy="20" rx="230" ry="190" fill="#ee9f86" opacity=".22"/>' + P_("M-190 -150 q14 -8 26 0 M150 -120 q12 -8 24 0 M-150 120 q14 -8 26 0 M170 110 q12 -8 22 0", "#d99a7a", 3) + inner; }
function cal(x, y, s, txt, k, top) { return pbub(x, y, k, G(0, 0, s, card(-62, -62, 124, 124) + R(-62, -62, 124, 36, ORANGE, 2.6, 12) + T(top || "يوم", 0, -36, 26, "#fff", 800) + T(txt, 0, 38, 54, INK, 900))); }
function iceB(x, y, s, t) { return G(x, y, s, shape("M-92 -40 C-110 30 -70 84 0 86 C74 84 108 30 92 -40 C70 -84 40 -70 26 -96 L-26 -96 C-40 -70 -72 -84 -92 -40 Z", "#f4f7f7", true, 3.4) + E(0, -94, 30, 11, "#7fb0c8", 2.6) + [[-44, 10, 8], [4, -14, -10], [40, 22, 14], [-8, 44, 4]].map(function (q) { return G(q[0], q[1], 1, R(-20, -20, 40, 40, "#bfe3f2", 2.6, 6) + P_("M-11 -9 L4 -12", "#fff", 4), q[2]); }).join("") + P_("M-80 -30 C-50 -44 50 -44 80 -30", "#7fb0c8", 3)); }
function snow(x, y, r, a) { var g = ""; for (var i = 0; i < 6; i++) g += '<g transform="rotate(' + i * 60 + ')">' + P_("M0 0 V-" + r + " M0 -" + f(r * 0.6) + " l-" + f(r * 0.25) + " -" + f(r * 0.25) + " M0 -" + f(r * 0.6) + " l" + f(r * 0.25) + " -" + f(r * 0.25), "#4f9fc4", 4) + '</g>'; return G(x, y, 1, g, a); }
function ambul(x, y, s, t) { var on = Math.sin(t * 12) > 0; return G(x, y, s, '<circle cx="-20" cy="-190" r="60" fill="' + (on ? "#e0424b" : "#4f7fd0") + '" opacity=".3"/>' + R(-34, -186, 40, 24, on ? "#e0424b" : "#4f7fd0", 2.6, 6) + shape("M-190 -160 H70 L150 -90 L196 -78 V0 H-190 Z", "#fbf8f0", true, 3.4) + shape("M80 -146 L138 -92 H80 Z", "#bfe3f2", false, 3) + R(-190, -62, 386, 18, "#d8483c", 0) + P_("M-90 -142 V-82 M-120 -112 H-60", "#d8483c", 15) + circle(-110, 4, 32, "#33373d", false, 3) + circle(-110, 4, 13, STEEL, false, 2) + circle(116, 4, 32, "#33373d", false, 3) + circle(116, 4, 13, STEEL, false, 2)); }
function therm(x, y, s, k) { return G(x, y, s, R(-20, -190, 40, 200, "#f8f2e4", 3.2, 20) + R(-9, -20 - 150 * k, 18, 60 + 150 * k, "#d8382c", 0, 8) + circle(0, 30, 34, "#d8382c", false, 3.2) + [0, 1, 2, 3, 4].map(function (i) { return line(22, -30 - i * 34, 38, -30 - i * 34, INK, 3); }).join("")); }
function syr(x, y, s, rot, k) { return G(x, y, s, line(0, 0, 0, -70, INK, 5) + R(-11, -92, 22, 24, "#8a9aa5", 2.6, 4) + R(-22, -240, 44, 150, "#eef5f8", 3.2, 6) + R(-19, f(-94 - 130 * (1 - k)), 38, f(130 * (1 - k)), "#7fc0d8", 0) + R(-19, -104 - 130 * (1 - k), 38, 10, INK, 0) + line(0, -104 - 130 * (1 - k), 0, -290 - 80 * (1 - k), "#8a9aa5", 9) + R(-28, -300 - 80 * (1 - k), 56, 13, "#8a9aa5", 2.6, 5) + R(-34, -246, 68, 12, "#8a9aa5", 2.6, 5) + [0, 1, 2, 3].map(function (i) { return line(6, -120 - i * 28, 20, -120 - i * 28, INK, 2.4); }).join(""), rot); }
// دكتور الجلدية: فكري بالبالطو من قدام
function docF(x, y, s, t, o) { var g = withV("#3a2a20", "#f3f0e6", function () { return faceE(0, 0, 1, t, o || {}); }); g += shape("M-190 -110 C-216 -210 -170 -290 -130 -270 C-110 -320 -60 -300 -40 -310 C0 -340 40 -300 70 -308 C110 -310 130 -270 160 -262 C206 -220 200 -150 188 -100 C170 -140 150 -170 120 -176 C80 -150 -60 -140 -110 -178 C-150 -160 -170 -140 -190 -110 Z", "#3a2a20", true, 3); [-1, 1].forEach(function (d) { g += '<circle cx="' + 86 * d + '" cy="0" r="66" fill="#fff" fill-opacity=".12" stroke="' + INK + '" stroke-width="7"/>'; }); g += line(-20, -4, 20, -4, INK, 7) + P_("M-90 360 C-96 480 -40 520 -10 520 M90 360 C96 440 80 480 60 500", "#4a5360", 11) + circle(60, 516, 22, STEEL, false, 3); return G(x, y, s, g); }
// الموسيقار سكريابين: شنب طويل ودقن صغيرة
function scri(x, y, s, t, o) { var H = "#6a4c33", g = withV(H, "#2f2f38", function () { return faceE(0, 0, 1, t, { mouth: "flat", gx: 0.25 * Math.sin(t * 1.2), lid: 0.2 }); }); g += shape("M-190 -40 C-216 -170 -160 -292 0 -292 C160 -292 216 -170 190 -40 C176 -90 170 -140 130 -176 C60 -200 -60 -200 -130 -176 C-170 -140 -176 -90 -190 -40 Z", H, true, 3) + P_("M-110 -190 C-90 -240 -50 -262 -20 -270 M-40 -196 C-30 -240 0 -262 20 -272 M50 -194 C56 -230 70 -250 90 -258 M116 -180 C124 -204 134 -214 144 -220", "#93704f", 4); g += shape("M0 334 L-60 322 L-60 384 L0 356 L60 384 L60 322 Z", "#f6f1e4", false, 3) + shape("M-150 380 L-40 372 L0 560 L40 372 L150 380 L60 800 H-60 Z", "#f6f1e4", false, 3); g += shape("M0 136 C-30 126 -84 134 -140 104 C-120 160 -50 172 0 152 C50 172 120 160 140 104 C84 134 30 126 0 136 Z", H, true, 3) + shape("M-34 208 C-20 200 20 200 34 208 C36 260 16 306 0 312 C-16 306 -36 260 -34 208 Z", H, true, 3); return G(x, y, s, g + (o && o.ex || "")); }
