// ══ رسومات فيديو الشيشة: الشيشة SHI() (قطاع)، الحجر والفحم bowlZ()، القزازة vaseZ()، الجزيئات mol()، زيزو من الجنب zP() ومن قدام zF()، الرئة lungZ()، كرة الدم العربية carZ() ══
var SHB = "#4f7aa0", SHD = "#3b6184", HRZ = "#2c211b", BRS = "#d2a24a", BRSD = "#a87a2c", WAT = "#8cc6dc", WATD = "#5ea3c0", GLS = "#dcecee", HOS = "#8d2f3c", HOSD = "#6a2029", COR = "#d8392e", COG = "#4a4f57", OXY = "#4fa3dc", NIC = "#d99a2b", TAR = "#4a3022", CAR = "#8a4f9e", MSL = "#7c2b22";
function pathPt(P, p) { var L_ = [0], i, n = P.length; for (i = 1; i < n; i++) L_[i] = L_[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); var d = clamp(p) * L_[n - 1]; for (i = 1; i < n - 1 && L_[i] < d; i++); var k = (d - L_[i - 1]) / (L_[i] - L_[i - 1] || 1); return [lerp(P[i - 1][0], P[i][0], k), lerp(P[i - 1][1], P[i][1], k)]; }
function puff(x, y, r, o, c) { return '<g opacity="' + f(o == null ? 0.7 : o) + '"><circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="' + (c || "#a7a19a") + '"/><circle cx="' + f(x + r * 0.7) + '" cy="' + f(y + r * 0.25) + '" r="' + f(r * 0.7) + '" fill="' + (c || "#a7a19a") + '"/><circle cx="' + f(x - r * 0.65) + '" cy="' + f(y + r * 0.3) + '" r="' + f(r * 0.65) + '" fill="' + (c || "#a7a19a") + '"/></g>'; }
// دخان طالع بخطوط
function smk(x, y, h, t, k, c, n) { var g = "", i; n = n || 8; for (i = 0; i < n; i++) { var p = wrap(t * 0.28 + i / n, 0, 1); g += puff(x + 34 * Math.sin(p * 7 + i) * p, y - p * h, 12 + 34 * p, k * 0.62 * Math.sin(Math.PI * Math.min(1, p * 1.05)), c); } return g; }
// جزيء: co / o2 / nic / tar / car، وo.face وش
function mol(x, y, s, kd, t, o) {
  o = o || {}; var g = "", w = 4;
  if (kd === "co") g = circle(20, 6, 30, COR, false, w) + circle(-24, 0, 34, COG, false, w) + (o.face ? "" : T("C", -24, 11, 32, "#fff", 900) + T("O", 21, 16, 28, "#fff", 900)) + P_("M-44 -14 q6 -12 18 -12", "#fff", 5, ' opacity=".6"');
  if (kd === "o2") g = circle(20, 0, 30, OXY, false, w) + circle(-22, 0, 30, OXY, false, w) + (o.face ? "" : T("O", -22, 11, 30, "#fff", 900) + T("O", 20, 11, 30, "#fff", 900)) + P_("M-40 -12 q5 -10 15 -10", "#fff", 5, ' opacity=".7"');
  if (kd === "nic") g = shape("M0 -30 L26 -15 V15 L0 30 L-26 15 V-15 Z", NIC, false, w) + circle(0, 0, 11, "#f6dc9a", false, 3);
  if (kd === "tar") g = shape("M-30 4 C-34 -22 -8 -34 8 -26 C30 -30 38 -4 28 10 C26 30 2 34 -8 26 C-22 30 -32 20 -30 4 Z", TAR, false, w) + P_("M-14 -12 q6 -8 14 -6", "#a98a70", 5);
  if (kd === "car") { var d = "", i; for (i = 0; i < 16; i++) { var a = i / 16 * 6.283, r = i % 2 ? 20 : 36; d += (i ? "L" : "M") + f(r * Math.cos(a)) + " " + f(r * Math.sin(a)) + " "; } g = shape(d + "Z", CAR, false, w) + circle(0, 0, 8, "#e9cdf2", false, 3); }
  if (o.face) { var bad = o.face === "bad"; [-1, 1].forEach(function (d) { g += circle(d * 15 - 2, -4, 9, "#fff", false, 2.6) + circle(d * 15 + (o.gx || 0), -3, 4, INK, false, 0) + P_(bad ? "M" + (d * 15 - 10 * d + 6 * d - 2) + " -12 L" + (d * 24 - 2) + " -20" : "M" + (d * 15 - 9) + " -18 q8 -6 16 0", INK, 5); }); g += o.face === "sad" ? P_("M-12 18 q10 -9 20 0", "#fff", 5) : shape("M-16 10 Q-2 18 14 10 Q8 26 -2 26 Q-12 24 -16 10 Z", "#fff", false, 3); }
  return GB(x, y, s, g, (o.rot == null ? 10 * Math.sin((t || 0) * 2 + x * 0.1) : o.rot));
}
var KN = ["co", "nic", "co", "tar", "car", "nic", "co", "tar"];
function flowZ(P, n, t, sp, s, a, b, smc) { var g = "", i; a = a || 0; b = b == null ? 1 : b; for (i = 0; i < n; i++) { var p = wrap(t * sp + i / n, 0, 1), q = pathPt(P, lerp(a, b, p)), o = clamp(Math.min(p, 1 - p) * 10); g += puff(q[0] + 4 * Math.sin(i * 3 + t * 3), q[1], 30 * s + 5, 0.55 * o, smc); } for (i = 0; i < n; i++) { p = wrap(t * sp + (i + 0.5) / n, 0, 1); q = pathPt(P, lerp(a, b, p)); g += op(clamp(Math.min(p, 1 - p) * 10), mol(q[0] + 9 * s * Math.sin(i * 5), q[1], s, KN[i % 8], t + i)); } return g; }

// ── الفحم: مكعب متوهج ──
function coal(x, y, s, t, i, h) { h = h == null ? 1 : h; var q = 0.6 + 0.4 * Math.sin(t * 3 + i * 2); return GB(x, y, s, '<circle r="120" fill="url(#glowO)" opacity="' + f(h * (0.55 + 0.35 * q)) + '"/>' + shape("M-52 -30 L-22 -58 L60 -50 L54 30 L26 56 L-54 46 Z", "#3a3330", false, 5) + shape("M-52 -30 L30 -22 L60 -50 L-22 -58 Z", "#8d857d", false, 4) + P_("M-52 -30 L30 -22 L26 56 M30 -22 L60 -50", INK, 4) + op(h, '<path d="M-44 -18 L20 -12 L18 44 L-44 36 Z" fill="#ff7a2a" opacity="' + f(0.55 + 0.35 * q) + '"/>' + P_("M-40 4 L-18 -4 L-6 16 L14 6 M-18 -4 L-22 -18 M-6 16 L-10 40", "#ffd45a", 6)), (i % 2 ? 6 : -5)); }
// ── حجر الشيشة قطاع: المركز = نص القصدير. o.sm دخان نازل، o.heat حرارة، o.co غاز طالع ──
function bowlZ(x, y, s, t, o) {
  o = o || {}; var g = "", i, h = o.hot == null ? 1 : o.hot, D = "M-220 0 C-214 90 -170 150 -96 186 C-70 200 -60 226 -60 270 H60 C60 226 70 200 96 186 C170 150 214 90 220 0 Z", N = "M-186 12 C-180 84 -140 126 -84 156 C-44 178 -30 210 -30 272 H30 C30 210 44 178 84 156 C140 126 180 84 186 12 Z";
  g += shape(D, "#c47a4e", true, 5.5) + shape(N, "#f3dfc4", false, 4);
  g += clipD(N, '<path d="M-190 40 C-120 22 -60 44 0 32 C60 22 120 44 190 34 L150 128 C90 150 40 140 0 146 C-40 140 -90 150 -150 128 Z" fill="' + MSL + '"/>' + [[-130, 62], [-84, 84], [-40, 62], [0, 92], [44, 66], [90, 88], [132, 62], [-100, 116], [-20, 122], [62, 120], [-62, 104], [20, 58]].map(function (p, j) { return GB(p[0], p[1], 1, shape("M-24 4 C-20 -14 10 -16 24 -4 C20 14 -8 18 -24 4 Z", ["#a8402f", "#93382b", "#bd5a3a"][j % 3], false, 3) + P_("M-12 -2 q8 -6 16 -4", "#f0a47e", 3), j * 37); }).join("") + P_("M-170 138 H170", "#8a5334", 9, ' stroke-dasharray="26 14"') + (o.sm ? op(o.sm, [-90, -40, 10, 60, 100].map(function (a, j) { var p = wrap(t * 0.55 + j * 0.23, 0, 1); return puff(lerp(a, 0, ease(p * 1.1)), 70 + p * 200, 20, 0.75 * Math.sin(p * 3.14)); }).join("")) : ""));
  g += P_("M-226 2 C-120 -8 120 -8 226 2", INK, 15) + P_("M-226 2 C-120 -8 120 -8 226 2", "#cfd5d8", 8) + P_("M-232 2 v22 M232 2 v22", INK, 9) + P_("M-180 0 H180", "#7f888d", 3.4, ' stroke-dasharray="6 20"');
  [-122, 2, 124].forEach(function (a, j) { g += coal(a, -62 - (j === 1 ? 4 : 0), 1, t, j, h); });
  if (o.co) g += op(o.co, [0, 1, 2, 3, 4, 5, 6].map(function (j) { var p = wrap(t * 0.24 + j / 7, 0, 1); return op(clamp(Math.min(p, 1 - p) * 7), mol(-150 + 50 * j + 46 * Math.sin(p * 5 + j), -130 - p * (o.ch || 360), 0.62 + 0.3 * p, "co", t + j, { face: o.cf })); }).join(""));
  if (o.heat) g += op(o.heat, [-130, -65, 0, 65, 130].map(function (a, j) { var q = wrap(t * 1.1 + j * 0.3, 0, 1); return G(a, 4 + q * 46, 1, P_("M0 -34 q12 12 0 24 q-12 12 0 24", "#fff3d8", 13) + P_("M0 -34 q12 12 0 24 q-12 12 0 24", "#f0702a", 7)); }).join(""));
  return GB(x, y, s, g);
}
// ── قزازة الشيشة قطاع: القاع عند y=0، الرقبة -300. o: lvl مستوى المية، pipe، bub، parts، inside ──
var VZ = "M-34 -306 L-34 -262 C-44 -226 -128 -190 -138 -104 C-144 -40 -116 -6 -84 0 H84 C116 -6 144 -40 138 -104 C128 -190 44 -226 34 -262 L34 -306 Z";
function vaseZ(x, y, s, t, o) {
  o = o || {}; var lv = o.lvl == null ? -152 : o.lvl, g = "", i, w = 4 * Math.sin(t * 3), b = o.bub == null ? 1 : o.bub, c = "";
  g += E(0, 6, 120, 16, "#cdbb97", 0) + shape(VZ, GLS, false, 6);
  c += '<path d="M-160 ' + f(lv + w) + ' Q-80 ' + f(lv - w * 1.6) + ' 0 ' + f(lv + w) + ' T160 ' + f(lv + w) + ' V20 H-160 Z" fill="' + WAT + '"/><path d="M-160 ' + f(lv + 46) + ' Q-80 ' + f(lv + 36) + ' 0 ' + f(lv + 46) + ' T160 ' + f(lv + 46) + ' V20 H-160 Z" fill="' + WATD + '" opacity=".4"/>' + P_("M-160 " + f(lv + w) + " Q-80 " + f(lv - w * 1.6) + " 0 " + f(lv + w) + " T160 " + f(lv + w), INK, 4);
  if (o.air) c += op(o.air, [0, 1, 2, 3, 4].map(function (j) { return puff(-60 + 30 * j + 12 * Math.sin(t + j), lv - 26 - 12 * Math.sin(t * 1.4 + j * 2), 24, 0.5); }).join(""));
  if (!o.nopipe) c += R(-14, -330, 28, 250, "#eef1ef", 4.4) + (o.pip || "");
  if (b) for (i = 0; i < 11; i++) { var p = wrap(t * 0.85 + i / 11, 0, 1), sd = i % 2 ? 1 : -1, bx = sd * (20 + 56 * Math.sqrt(p) * (0.5 + 0.5 * hash(i))) + 5 * Math.sin(t * 6 + i), by = lerp(-72, lv + 4, p), br = 7 + 10 * hash(i + 4) * (0.5 + p); c += op(b, circle(bx, by, br, o.sm ? "#d6d3cd" : "#eef8fa", false, 2.6) + (o.sm && br > 9 ? mol(bx, by, br / 62, KN[i % 8], t) : P_("M" + f(bx - br * 0.45) + " " + f(by - br * 0.2) + " q1 -5 5 -6", "#fff", 2.4))); }
  g += clipD(VZ, c + (o.inside || "")) + P_(VZ, INK, 6) + P_("M-112 -120 C-108 -156 -78 -178 -60 -190 M-116 -92 V-70", "#fff", 9, ' opacity=".85"') + P_("M-96 -18 H96", "#b08a3a", 5, ' opacity=".6"');
  return GB(x, y, s, g);
}
// ── الشيشة كاملة، القاع عند (x,y)، الطول 880. o.cut قطاع، o.fl كثافة الدخان، o.to أقصى نقطة للدخان على الخط (0..1)، o.H نقط الخرطوم المحلية ──
var PTH = [[0, -770], [0, -84], [44, -120], [40, -200], [14, -290], [60, -352], [170, -366]];
function hoseZ(P, t, tip) { var d = "M" + P[0][0] + " " + P[0][1] + " C" + P[1][0] + " " + P[1][1] + " " + P[2][0] + " " + P[2][1] + " " + P[3][0] + " " + P[3][1]; var a = Math.atan2(P[3][1] - P[2][1], P[3][0] - P[2][0]) * 57.3; return P_(d, INK, 31) + P_(d, HOS, 22) + '<path d="' + d + '" fill="none" stroke="' + BRS + '" stroke-width="22" stroke-dasharray="5 21"/>' + (tip ? GB(P[3][0], P[3][1], 1, shape("M-10 -17 L30 -14 L104 -8 V8 L30 14 L-10 17 Z", "#b9803f", false, 4.4) + R(22, -17, 12, 34, BRS, 3.6, 3), a) : ""); }
function bzP(P, k) { var q = 1 - k; return [0, 1].map(function (i) { return q * q * q * P[0][i] + 3 * q * q * k * P[1][i] + 3 * q * k * k * P[2][i] + k * k * k * P[3][i]; }); }
function SHI(x, y, s, t, o) {
  o = o || {}; var g = "", cut = o.cut, H = o.H || [[160, -366], [330, -400], [330, -120], [230, -60]], D = o.flip ? -1 : 1;
  g += hoseZ(H, t, 1);
  g += shape("M20 -378 H120 L168 -384 V-348 L120 -354 H20 Z", BRS, false, 4.6) + R(112, -388, 14, 40, BRSD, 4, 3);
  g += vaseZ(0, 0, 1, t, { bub: o.bub == null ? 1 : o.bub, sm: cut, air: cut || o.air ? 1 : 0, inside: o.inside });
  // الجسم المعدني
  var B = "M-44 -300 H44 C52 -318 52 -330 40 -342 L30 -400 C60 -420 60 -452 30 -470 L24 -520 C46 -536 46 -560 24 -576 L22 -672 H-22 L-24 -576 C-46 -560 -46 -536 -24 -520 L-30 -470 C-60 -452 -60 -420 -30 -400 L-40 -342 C-52 -330 -52 -318 -44 -300 Z";
  g += shape(B, BRS, true, 5) + P_("M-34 -330 H34 M-28 -400 H28 M-28 -470 H28 M-22 -520 H22 M-22 -576 H22", BRSD, 5) + P_("M-34 -436 q4 -16 12 -20 M-20 -650 v50", "#fbe7b4", 6);
  if (cut) g += R(-15, -700, 30, 400, "#f4ead2", 4) + R(-15, -330, 30, 40, "#f4ead2", 0) + P_("M-15 -340 V-282 M15 -340 V-282", INK, 4) + R(14, -376, 140, 20, "#f4ead2", 0);
  g += E(0, -676, 150, 17, BRS, 5) + E(0, -681, 132, 10, "#ecc877", 3);
  g += bowlZ(0, -800, 0.36, t, { sm: o.fl ? 1 : 0, hot: o.hot });
  if (o.fl) { g += op(o.fl, flowZ(PTH, 15, t, 0.11, 0.3, 0, o.to == null ? 1 : o.to)); if (o.hf) for (var i = 0; i < 6; i++) { var q = bzP(H, wrap(t * 0.35 + i / 6, 0, 1)); g += mol(q[0], q[1], 0.3, KN[i], t); } }
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(D * s * 100) / 100 + ' ' + s + ')">' + g + '</g>';
}
// ── سيجارة والعة: الفلتر عند 0,0 وطولها لفوق ──
function cigZ(x, y, s, t, rot) { return GB(x, y, s, R(-26, -120, 52, 120, "#d99a52", 5, 4) + P_("M-14 -100 h6 M6 -84 h6 M-10 -54 h6 M8 -34 h5 M-12 -20 h5", "#a86c2c", 5) + R(-26, -420, 52, 302, "#fdfaf1", 5) + R(-26, -128, 52, 9, BRS, 3) + shape("M-26 -420 V-468 C-16 -486 18 -486 26 -466 V-420 Z", "#8d857d", true, 5) + '<path d="M-24 -424 h48 v-14 q-24 -12 -48 0 Z" fill="#ff6a22" opacity="' + f(0.7 + 0.3 * Math.sin(t * 5)) + '"/>', rot); }

// ── الرئة والقلب ──
function lungZ(x, y, s, t, o) {
  o = o || {}; var b = 1 + (o.br == null ? 0.02 : o.br) * Math.sin(t * 2), k = clamp(o.k || 0), g = P_("M0 -170 V-60 M0 -62 L-58 -6 M0 -62 L58 -6", INK, 30) + P_("M0 -170 V-60 M0 -62 L-58 -6 M0 -62 L58 -6", "#f0cdb8", 21) + P_("M-9 -150 h18 M-9 -128 h18 M-9 -106 h18 M-9 -84 h18", SK3, 4);
  [-1, 1].forEach(function (d) { var D = d < 0 ? "M-40 -80 C-84 -150 -150 -60 -168 60 C-178 130 -168 176 -140 176 C-104 176 -60 150 -36 140 C-20 130 -28 60 -30 0 Z" : "M40 -80 C84 -150 150 -60 168 60 C178 130 168 176 140 176 C104 176 90 150 62 132 C40 116 62 60 32 20 Z"; var q = "M" + d * 52 + " -10 C" + d * 80 + " 10 " + d * 100 + " 40 " + d * 120 + " 90 M" + d * 72 + " 6 C" + d * 74 + " 50 " + d * 76 + " 80 " + d * 84 + " 110 M" + d * 84 + " 18 C" + d * 110 + " 14 " + d * 120 + " 0 " + d * 116 + " -30";
    g += '<g transform="scale(' + b.toFixed(4) + ')">' + shape(D, mixC(o.c || "#ef9f95", "#6f625c", k * 0.85), true, 5) + P_(q, "#b5574f", 6, ' opacity=".7"') + clipD(D, (k > 0 ? [0, 1, 2, 3, 4].map(function (j) { return puff(d * (70 + 40 * Math.sin(j * 2 + t * 0.7)), 130 - j * 42 + 8 * Math.sin(t + j), 32, 0.6 * k, "#8f8a84"); }).join("") : "") + (o.red ? '<rect x="-200" y="-180" width="400" height="400" fill="#e0281c" opacity="' + f(o.red * (0.4 + 0.3 * Math.sin(t * 6))) + '"/>' : "")) + '</g>'; });
  return GB(x, y, s, g);
}
function mixC(a, b, k) { k = clamp(k); var o = "#"; for (var i = 1; i < 7; i += 2) o += ("0" + Math.round(lerp(parseInt(a.substr(i, 2), 16), parseInt(b.substr(i, 2), 16), k)).toString(16)).slice(-2); return o; }
function hrtA(x, y, s, t, o) { o = o || {}; var b = 1 + 0.07 * Math.abs(Math.sin(t * (o.sp || 4))); return GB(x, y, s * b, P_("M-6 -50 C-10 -90 30 -100 46 -70 M20 -50 V-96", INK, 26) + P_("M-6 -50 C-10 -90 30 -100 46 -70", "#d8574a", 17) + P_("M20 -50 V-96", "#5f86b5", 17) + shape("M-4 -56 C-50 -66 -78 -20 -62 24 C-50 60 -10 80 24 92 C60 60 76 10 62 -28 C50 -60 20 -66 -4 -56 Z", o.c || "#c9473c", true, 5) + P_("M-10 -40 C0 -4 16 30 24 78 M6 8 C22 4 36 -4 46 -18", "#8d2a22", 5) + P_("M-46 -14 q2 -18 16 -24", "#fff", 7, ' opacity=".6"')); }

// ── زيزو من الجنب، باصص يمين. الشفايف عند (174,142). o.hose الخرطوم، o.xr الصدر شفاف، o.in نفس داخل، o.k دخان في الرئة ──
function fistZ(c) { return shape("M-52 -34 C-30 -52 30 -56 50 -40 C66 -24 62 34 44 50 C20 62 -30 58 -48 42 C-62 24 -62 -18 -52 -34 Z", c || SK1, false, 4.6) + P_("M4 -18 H52 M4 6 H54 M2 30 H48", SK3, 4.6) + shape("M-34 -26 C-10 -44 24 -30 30 -12 C26 4 6 2 -14 0", c || SK1, false, 4.4); }
function zP(x, y, s, t, o) {
  o = o || {}; var g = "", bl = o.shut || wrap(t, 0, 3.6) < 0.12, br = o.in ? 14 * o.in : 3 * Math.sin(t * 2), W = "M-118 322 C-210 352 -286 430 -300 620 L-306 1400 H" + (236 + br) + " L" + (232 + br) + " 660 C" + (222 + br) + " 480 130 394 16 346 Z";
  if (o.hand) g += armP(o.hand);
  g += shape(W, SHB, true, 4.6);
  if (o.xr) g += op(o.xr, clipD(W, '<path d="' + W + '" fill="#1f3446" opacity=".82"/>')) + op(o.xr, GB(-36 + br * 0.5, 566, 1.08 + (o.in || 0) * 0.14, '<g>' + lungZ(0, 0, 1, t, { k: o.k, br: 0.01 }) + '</g>'));
  g += shape(HDP, SK1, false, 4.6) + clipD(HDP, '<path d="M-130 200 C-60 300 60 250 120 262 L30 300 L20 430 H-130 Z" fill="' + SK2 + '" opacity=".65"/><path d="M40 250 C90 262 140 246 152 200 L170 260 L60 290 Z" fill="#b98a72" opacity=".25"/>');
  if (o.xr) g += op(o.xr, P_("M150 142 C100 150 62 166 30 220 C0 270 -26 300 -30 380", INK, 26) + P_("M150 142 C100 150 62 166 30 220 C0 270 -26 300 -30 380", "#f0cdb8", 17));
  g += shape("M-128 338 C-70 392 0 396 20 342 L62 372 C40 410 20 432 -4 452 C-60 440 -116 410 -160 362 Z", SHD, false, 4.4) + P_("M20 352 C70 380 90 420 104 480", SHD, 5);
  g += shape("M-40 12 C-62 -14 -14 -36 -2 0 C6 28 -8 62 -26 62 C-40 62 -36 36 -40 12 Z", SK1, false, 4) + P_("M-26 2 q16 4 8 34", SK3, 4);
  g += shape("M132 -128 C150 -176 110 -214 50 -222 C-50 -240 -150 -190 -168 -90 C-180 -20 -160 60 -128 110 C-104 120 -84 100 -86 70 C-74 50 -64 30 -60 4 C-44 -24 -14 -20 -2 2 L16 4 C20 -30 30 -60 54 -84 C84 -96 116 -100 132 -128 Z", HRZ, false, 4.6) + P_("M108 -176 C60 -200 -20 -198 -70 -164 M96 -150 C50 -166 0 -160 -40 -130 M-130 -100 C-146 -40 -138 20 -118 66 M-96 -104 C-112 -50 -106 0 -92 40", "#5a463a", 5);
  if (bl) g += P_("M78 -4 q24 20 50 2", INK, 7);
  else g += shape("M82 2 C92 -24 122 -26 134 -10 C134 6 130 14 122 16 C106 18 92 14 82 2 Z", "#fff", false, 3.4) + circle(122, -2, 11, "#4a3020", false, 2) + circle(124, -2, 5.4, "#120b08", false, 0) + circle(127, -6, 3, "#fff", false, 0) + P_("M78 0 C90 -30 122 -32 138 -12", INK, 6);
  g += P_(o.brow ? "M74 -62 C92 -78 122 -76 144 -58" : "M72 -48 C92 -66 122 -62 142 -48", HRZ, 13) + P_("M170 90 q-14 -2 -12 -14", SK3, 4);
  g += shape("M161 111 C168 115 179 122 176 132 C173 139 164 140 156 142 L132 " + (o.smile ? 134 : 143) + " C142 130 152 116 161 111 Z", "#c98272", false, 3) + shape("M132 " + (o.smile ? 134 : 143) + " L156 142 C168 146 175 155 169 166 C158 172 142 160 132 " + (o.smile ? 134 : 143) + " Z", "#d99582", false, 3);
  return GB(x, y, s, g + (o.over || "") + (o.hand ? GB(o.hand[0], o.hand[1] + 10, 1, fistZ()) : ""));
}
function armP(h) { var d = "M60 640 L" + (h[0] + 76) + " " + (h[1] + 420) + " L" + h[0] + " " + (h[1] + 60); return P_(d, INK, 109) + P_(d, SHB, 100) + '<path d="' + d + '" fill="none" stroke="url(#hatch)" stroke-width="100" stroke-linecap="round" stroke-linejoin="round"/>' + P_("M" + (h[0] - 46) + " " + (h[1] + 64) + " q46 20 92 0", SHD, 14); }

// ── زيزو من قدام لحد الوسط. الراس حوالين (0,-190)، الكتاف ±215. o.mood، o.xr صدر شفاف، o.brain، o.head إيد على الراس ──
function zF(x, y, s, t, o) {
  o = o || {}; var m = o.mood || "calm", g = "", bl = o.shut || wrap(t, 0, 3.3) < 0.11, lx = (o.look || [0, 0])[0], ly = (o.look || [0, 0])[1], b = 3 * Math.sin(t * 2);
  var TR = "M-60 -14 C-150 10 -214 24 -226 110 L-196 760 H196 L226 110 C214 24 150 10 60 -14 C40 30 -40 30 -60 -14 Z";
  // دراعات
  var ar_ = function (d) { var D = "M" + d * 196 + " 110 C" + d * 250 + " 260 " + d * 262 + " 400 " + d * 250 + " 520"; return P_(D, INK, 89) + P_(D, SHB, 80) + P_(D, "url(#hatch)", 80) + P_("M" + (d * 250 - 42) + " 548 h84", SHD, 16) + GB(d * 250, 606, 0.95, fistZ(), 90); };
  g += ar_(-1) + (o.head ? "" : ar_(1));
  g += shape("M-52 -70 L-58 0 C-30 40 30 40 58 0 L52 -70 Z", SK2, false, 4.6);
  g += shape(TR, SHB, true, 4.8) + shape("M-60 -14 C-92 -4 -96 20 -70 60 C-50 48 -20 40 0 34 C20 40 50 48 70 60 C96 20 92 -4 60 -14 C40 30 -40 30 -60 -14 Z", SHD, false, 4.4) + P_("M0 40 V760", SHD, 6);
  if (o.xr) { var X = "M-172 70 Q-172 50 -150 50 H150 Q172 50 172 70 V450 Q172 474 150 474 H-150 Q-172 474 -172 450 Z"; g += op(o.xr, shape(X, "#1f3446", false, 6) + clipD(X, P_("M-150 120 Q0 70 150 120 M-156 190 Q0 140 156 190 M-156 260 Q0 210 156 260 M-156 330 Q0 284 156 330 M-150 400 Q0 356 150 400", "#8fb0c4", 11, ' opacity=".4"') + lungZ(0, 262, 0.94, t, { k: o.k, red: o.lr }) + hrtA(20, 300, 0.78, t, { c: o.hc, sp: o.hs }) + (o.hr ? '<circle cx="24" cy="306" r="120" fill="url(#glowO)" opacity="' + f(o.hr * (0.7 + 0.3 * Math.sin(t * 7))) + '"/>' : ""))); }
  // الراس
  var h = ""; var FC = "M-112 -230 C-116 -130 -104 -60 -62 -30 C-30 -8 30 -8 62 -30 C104 -60 116 -130 112 -230 C108 -330 -108 -330 -112 -230 Z";
  h += shape("M-110 -196 C-142 -214 -138 -138 -106 -138 Z", SK1, false, 4.2) + shape("M110 -196 C142 -214 138 -138 106 -138 Z", SK1, false, 4.2) + shape(FC, SK1, false, 4.8);
  h += shape("M-116 -196 C-134 -300 -84 -350 0 -350 C84 -350 134 -300 116 -196 C108 -210 106 -236 96 -258 C60 -262 20 -270 -20 -288 C-40 -270 -76 -262 -96 -258 C-106 -236 -108 -210 -116 -196 Z", HRZ, false, 4.8) + P_("M-70 -316 C-30 -336 30 -336 74 -312 M-90 -288 C-60 -306 -40 -310 -20 -312 M30 -306 C60 -302 84 -290 98 -274", "#5a463a", 5);
  if (o.brain) h += op(o.brain, GB(6, -288, 0.42, '<circle r="200" fill="url(#glowW)" opacity="' + f(0.6 * (o.bl == null ? 1 : o.bl)) + '"/>' + GB(-4, 30, 1, brainK(0, 0, 1, t, {})) + (o.bl != null ? '<path d="' + BRK + '" fill="#20262c" opacity="' + f(0.65 * (1 - o.bl)) + '" transform="translate(-4 30)"/>' : "")));
  [-1, 1].forEach(function (d) {
    var X = d * 46, Y = -172;
    if (m === "dizzy") h += P_("M" + (X - 20) + " " + Y + " q20 -22 30 0 q-4 20 -20 12 q-8 -10 6 -14", INK, 6);
    else if (bl) h += P_("M" + (X - 24) + " " + Y + " q24 16 48 0", INK, 7);
    else h += E(X, Y, m === "oh" ? 29 : 25, m === "oh" ? 29 : 21, "#fff", 4) + circle(X + lx, Y + ly, 11.5, "#4a3020", false, 2) + circle(X + lx, Y + ly, 5.5, "#120b08", false, 0) + circle(X + lx + 4, Y + ly - 4, 3.2, "#fff", false, 0);
    var bi = m === "worry" || m === "dizzy" ? 12 : m === "oh" ? -6 : 0; h += P_("M" + (X - d * 26) + " " + (-212 - bi) + " Q" + X + " " + (-222 - bi * 0.3) + " " + (X + d * 28) + " " + (-208 + bi * 0.4), HRZ, 12);
  });
  h += P_("M-4 -166 C-12 -140 -18 -126 -8 -118 q10 5 18 -1", SK3, 5);
  h += m === "smile" ? P_("M-32 -84 Q0 -56 34 -86", INK, 7) : m === "oh" ? E(0, -74, 17, 21, "#7a2424", 5) : m === "worry" ? P_("M-26 -66 Q0 -88 28 -66", INK, 7) : m === "dizzy" ? P_("M-32 -74 q10 -14 20 0 q10 14 20 0 q10 -14 20 0", INK, 7) : P_("M-24 -76 Q2 -70 26 -78", INK, 7);
  if (o.mr) h += '<circle cx="0" cy="-76" r="74" fill="url(#zRed)" opacity="' + f(o.mr * (0.75 + 0.25 * Math.sin(t * 7))) + '"/>';
  g += '<g transform="translate(0 ' + f(b) + ') rotate(' + f(o.tilt || 0) + ' 0 -40)">' + h + '</g>';
  if (o.head) { var D2 = "M196 110 C330 190 320 60 236 -60 L150 -196"; g += P_(D2, INK, 87) + P_(D2, SHB, 78) + P_(D2, "url(#hatch)", 78) + GB(126, -226, 0.9, fistZ(), -128); }
  if (o.pale) g = g.split(SK1).join(mixC("#f4c8a8", "#dfe0c8", o.pale)); return GB(x, y, s, g);
}
var ZDEF = '<defs><radialGradient id="zRed"><stop offset="0" stop-color="#e8301c" stop-opacity=".95"/><stop offset="1" stop-color="#e8301c" stop-opacity="0"/></radialGradient></defs>';

// ── كرة دم حمرا على شكل عربية بتشيل أكسجين. o.load مين راكب ──
function carZ(x, y, s, t, o) {
  o = o || {}; var g = "", w = t * 320, b = 4 * Math.sin(t * 9 + x * 0.02);
  [-66, 66].forEach(function (a) { g += GB(a, 58, 1, circle(0, 0, 27, "#3a2a26", false, 5) + circle(0, 0, 12, "#cfd5d8", false, 4) + P_("M-22 0 H22 M0 -22 V22", "#8f989d", 4), w); });
  var body = (o.load || []).map(function (L_, i) { return L_ ? mol((i ? 1 : -1) * 52, -72 + 3 * Math.sin(t * 8 + i), 0.86, L_[0], t, { face: L_[1] || "smile", rot: 0 }) : ""; }).join("") + shape("M-134 -10 C-138 -52 -98 -58 -70 -40 C-30 -22 30 -22 70 -40 C98 -58 138 -52 134 -10 C130 42 80 58 0 58 C-80 58 -130 42 -134 -10 Z", "#cf3d2e", true, 5.4) + P_("M-108 -10 C-60 14 60 14 108 -10", "#8d2a22", 6) + circle(112, 12, 11, "#ffe28a", false, 4) + (o.name ? T("هيموجلوبين", 0, 42, 30, "#fff", 800) : "");
  return GB(x, y, s, g + G(0, b, 1, body));
}
// ── قهوة بلدي في الخلفية ──
function cafe(t) {
  var g = plainW("#e9cfa2") + R(-300, 760, 1300, 700, "#9c5f3c", 5), i, j; for (i = 0; i < 6; i++) g += P_("M-300 " + (800 + i * 46) + " H1000", "#7d482b", 4);
  g += R(-300, 560, 1300, 200, "#5f8a86", 4.6); for (i = -4; i < 16; i++) g += P_("M" + i * 64 + " 566 v188", "#4a716d", 4);
  for (i = 0; i < 2; i++) g += GB(70 + i * 500, 400, 1, shape("M-110 130 V-70 C-110 -190 110 -190 110 -70 V130 Z", "#8d5a38", false, 5) + shape("M-88 130 V-66 C-88 -164 88 -164 88 -66 V130 Z", "#f7e6b6", false, 4) + P_("M0 -140 V130 M-88 20 H88 M-88 -70 H88", "#8d5a38", 9));
  for (i = 0; i < 3; i++) g += GB(70 + i * 250, 60, 1, '<g transform="rotate(' + f(3 * Math.sin(t * 1.3 + i * 2)) + ')">' + P_("M0 -400 V30", INK, 4) + '<circle cy="74" r="100" fill="url(#glowW)" opacity=".8"/>' + shape("M-22 30 H22 L42 66 L24 116 H-24 L-42 66 Z", "#f0b445", false, 4.6) + P_("M-42 66 H42 M-10 30 L-14 66 L-8 116 M10 30 L14 66 L8 116", BRSD, 4) + '</g>');
  return g;
}
function dropZ(x, y, s, t, o) { o = o || {}; return GB(x, y, s, (o.arms === 0 ? "" : P_("M-96 40 C-150 20 -170 -10 -176 -54", INK, 30) + P_("M-96 40 C-150 20 -170 -10 -176 -54", WAT, 20) + P_("M96 40 C150 20 170 -10 176 -54", INK, 30) + P_("M96 40 C150 20 170 -10 176 -54", WAT, 20)) + shape("M0 -170 C40 -100 112 -40 112 40 C112 108 60 150 0 150 C-60 150 -112 108 -112 40 C-112 -40 -40 -100 0 -170 Z", WAT, false, 6) + P_("M-78 30 C-76 -6 -56 -36 -40 -56", "#fff", 11, ' opacity=".8"') + [-1, 1].map(function (d) { return E(d * 36, 24, 22, 26, "#fff", 4.4) + circle(d * 36 + (o.gx || 0), 28, 11, INK, false, 0) + P_("M" + d * 16 + " " + (o.worry ? -18 : -4) + " L" + d * 58 + " " + (o.worry ? -4 : -18), INK, 8); }).join("") + (o.worry ? P_("M-26 92 Q0 68 26 92", INK, 7) : P_("M-28 78 Q0 102 28 78", INK, 7)), 3 * Math.sin(t * 3)); }
