// ══ رسومات «الشعرة البيضا»: الراجل من الجنب sideM() ومن قدام manW()، الإيد pinchH()، قطاع البصيلات fsec() وخلايا اللون mel()، تيتة granF() ══
HK = "#33231b"; HKL = "#5e4333"; TEE = "#a1474c"; TEED = "#7c3338";
var WH = "#fdfcf6", DKH = "#4a3022", SF = 480, BY = 800, GAPX = 108;
function cr(P, n) { var o = [], i, j; for (i = 0; i < P.length - 1; i++) { var a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(P.length - 1, i + 2)]; for (j = 0; j < n; j++) { var t = j / n, q = function (k) { return 0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t * t * t); }; o.push([q(0), q(1)]); } } o.push(P[P.length - 1]); return o; }
function wh(d, w, c) { return P_(d, INK, w + 5) + P_(d, c || WH, w); }
function cal(x, y, s, txt, k, top) { return pbub(x, y, k, G(0, 0, s, card(-62, -62, 124, 124) + R(-62, -62, 124, 36, ORANGE, 2.6, 12) + T(top || "يوم", 0, -36, 26, "#fff", 800) + T(txt, 0, 38, 54, INK, 900))); }
function lensW(x, y, r, inner, rot) { var id = "lw" + (++CLIPN); return G(x, y, 1, G(0, 0, 1, line(r * 0.72, r * 0.72, r * 1.6, r * 1.6, INK, 36) + line(r * 0.78, r * 0.78, r * 1.58, r * 1.58, "#b98a4e", 28), rot || 0) + '<clipPath id="' + id + '"><circle r="' + r + '"/></clipPath>' + circle(0, 0, r + 11, "#4a5360", false, 4) + circle(0, 0, r, "#f8f2e4", false, 2) + '<g clip-path="url(#' + id + ')">' + inner + '</g>' + P_("M" + f(-r * 0.75) + " " + f(-r * 0.3) + " a" + f(r * 0.8) + " " + f(r * 0.8) + " 0 0 1 " + f(r * 0.4) + " " + f(-r * 0.42), "#fff", 8, ' opacity=".85"')); }
function wall(t, c) { var s = glowDefs() + bgCol(c || "#dfe7dc"), i; for (i = -4; i < 14; i++) s += line(i * 92 + 30, -900, i * 92 + 30, 2000, "#c9d6c6", 10, ' opacity=".55"'); return s; }
function sunray(x, y, t, c) { var s = "", i; for (i = 0; i < 14; i++) { var a = i / 14 * 6.283 + t * 0.12; s += '<path d="M' + f(x) + ' ' + f(y) + ' L' + f(x + 1500 * Math.cos(a)) + ' ' + f(y + 1500 * Math.sin(a)) + ' L' + f(x + 1500 * Math.cos(a + 0.22)) + ' ' + f(y + 1500 * Math.sin(a + 0.22)) + ' Z" fill="' + (c || "#f2c98a") + '" opacity=".32"/>'; } return s; }
function noC(x, y, s, k) { return pbub(x, y, k, G(0, 0, s || 1, P_("M-44 -44 L44 44 M44 -44 L-44 44", INK, 32) + P_("M-44 -44 L44 44 M44 -44 L-44 44", "#d8392e", 21))); }

// ── إيد ماسكة بصباعين: نقطة المسك (0,0) والكم على +x ──
function pinchH(x, y, s, rot, slv) {
  var P1 = [[8, -8], [44, -62], [108, -96], [196, -84]], P2 = [[8, 8], [62, 34], [128, 40], [210, 30]], g = "", i;
  for (i = 0; i < 3; i++) g += tube([[196, -62 + i * 30], [132 + i * 8, -50 + i * 27], [116 + i * 10, -22 + i * 22]], 30, "#e4aa86");
  g += tube(P1, 34, SKINB) + tube(P2, 34, SKINB);
  g += shape("M168 -104 C230 -118 290 -96 370 -92 L370 66 C300 74 240 78 186 50 C164 30 150 -80 168 -104 Z", SKINB, false, 3.2);
  g += P_("M150 -88 L190 -84", SKINB, 30) + P_("M168 34 L200 30", SKINB, 30) + P_("M196 -50 q22 40 0 74 M236 -78 q-16 8 -24 20", "#c98a6a", 3.4) + '<path d="M190 48 C240 76 300 74 370 66 L370 40 C300 52 240 50 190 30 Z" fill="#dd9f7c" opacity=".6"/>';
  g += E(20, -24, 8, 15, "#fbe3d6", 2.2, ' transform="rotate(32 20 -24)"') + E(24, 13, 8, 13, "#fbe3d6", 2.2, ' transform="rotate(-62 24 13)"');
  g += P_("M84 -98 q8 14 4 24 M98 -102 q8 14 4 24", "#c98a6a", 3);
  g += R(352, -104, 46, 182, "#f8f6ee", 3.2, 10) + shape("M396 -98 L1100 -130 V120 L396 74 Z", slv || TEE, true, 3.2);
  return G(x, y, s, g, rot || 0);
}
// شعرة منتوفة ببصيلتها، ممسوكة من فوق
function plk(x, y, L, bend, rot, s, c) { var d = "M0 0 C" + f(bend) + " " + f(L * 0.3) + " " + f(bend * 1.2) + " " + f(L * 0.65) + " " + f(bend * 0.6) + " " + L; return G(x, y, s || 1, wh(d, 8, c) + E(bend * 0.55, L + 12, 10, 17, "#fbf3e4", 3), rot); }

// ── الراجل من الجنب، وشه لليمين. نقطة الشعرة TOPH ──
var TOPH = [-30, -284];
var FACE = "M100 -150 C132 -122 146 -84 148 -52 C149 -36 142 -24 148 -10 C160 18 186 42 198 62 C202 76 190 84 168 86 C166 94 170 100 174 108 C176 116 168 120 160 122 C170 126 176 134 170 144 C164 150 158 152 158 160 C160 178 158 196 142 208 C112 226 60 216 34 222 C20 232 16 260 18 300 L26 470 L-140 470 L-134 190 L-190 60 L-120 -200 L40 -230 Z";
function sideM(x, y, s, t, o) {
  o = o || {}; var g = "", bl = wrap(t, 0, 3.3) < 0.12, i;
  g += shape("M-150 348 C-230 370 -330 410 -400 520 L-420 1000 L330 1000 L300 540 C250 420 120 372 30 344 Z", TEE, true, 3.4);
  g += shape(FACE, SKINB, false, 3.4) + clipD(FACE, '<path d="M-150 180 C-90 250 0 240 60 214 L30 224 C16 236 14 270 18 330 C-40 300 -100 300 -140 340 Z" fill="#dd9f7c" opacity=".75"/><path d="M148 -10 C140 20 150 60 168 86 L198 62 Z" fill="#dd9f7c" opacity=".3"/>') + circle(92, 62, 26, "#f0a58e", false, 0).replace("/>", ' style="stroke:none" opacity=".7"/>');
  g += P_("M-158 350 C-90 396 -10 390 34 346", INK, 21) + P_("M-158 350 C-90 396 -10 390 34 346", TEED, 15);
  // دقن
  g += shape("M2 60 C10 110 30 146 74 152 C104 152 122 130 150 126 C158 130 150 140 158 160 C160 178 158 196 142 208 C112 226 60 216 34 222 C-10 200 -26 130 -20 70 Z", HK, false, 2.6) + P_("M150 98 C132 96 122 108 114 124", HK, 10);
  g += P_("M60 190 q10 8 22 8 M100 180 q10 6 20 4 M30 150 q6 12 14 16", HKL, 3.4);
  // البق
  g += o.mouth === "o" ? E(150, 124, 10, 13, "#6b2a26", 3) : o.mouth === "smile" ? P_("M164 116 C150 122 134 120 124 108", INK, 4.6) : o.mouth === "ow" ? shape("M160 112 L122 108 Q120 132 156 134 Z", "#fff", false, 3) + P_("M126 120 L158 122", INK, 2.4) : P_("M164 120 C152 122 142 122 132 118", INK, 4.4);
  g += P_("M160 74 C152 66 146 72 150 80", INK, 3);
  // العين والحاجب
  var ey = o.eye || "open";
  if (ey === "wince") g += P_("M92 -30 L122 -16 L92 -2", INK, 6.5) + P_("M70 -52 Q100 -44 134 -50", HK, 12);
  else if (ey === "glass") g += shape("M70 -40 H146 C146 0 130 14 108 14 C84 14 72 -4 70 -40 Z", "#24303a", false, 3.6) + P_("M72 -32 L-50 -18", INK, 9) + P_("M86 -28 L100 -28 L90 -6", "#7f97a8", 5);
  else {
    var L_ = o.look || [Math.sin(t * 1.3) * 2, 0];
    if (bl) g += P_("M88 -16 q18 12 42 0", INK, 6); else g += '<path d="M84 -16 C98 -40 122 -42 136 -26 C134 -10 130 -4 124 0 C108 4 94 0 84 -16 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + E(120 + L_[0], -20 + L_[1], 9, 14, "#5a3a22", 2) + E(123 + L_[0], -20 + L_[1], 4.4, 7, "#1a1210", 0) + P_("M84 -16 C98 -42 122 -44 140 -27", INK, 5.4);
    g += P_(o.brow === "up" ? "M74 -62 Q104 -92 140 -68" : "M72 -54 Q104 -76 142 -56", HK, 12);
  }
  // الشعر
  g += shape("M2 66 C6 30 24 0 34 -40 C44 -84 74 -112 108 -146 C146 -164 162 -206 128 -238 C84 -284 -30 -302 -112 -272 C-200 -236 -240 -140 -232 -40 C-228 40 -196 110 -160 170 C-146 186 -134 190 -130 176 C-126 120 -110 90 -92 66 L-70 -10 C-56 -44 -20 -44 -14 -10 C-14 20 -20 46 -20 70 Z", HK, false, 3.6);
  g += P_("M112 -164 C80 -200 -20 -226 -110 -206 C-160 -192 -190 -150 -200 -100 M96 -132 C60 -168 -10 -186 -90 -164 C-140 -146 -166 -104 -174 -50 M62 -104 C30 -132 -30 -140 -84 -112 C-124 -86 -140 -40 -142 20 M120 -210 C80 -246 0 -264 -80 -246 M-206 -20 C-204 40 -180 90 -156 130", HKL, 6);
  // الودن
  g += shape("M-72 0 C-80 -44 -22 -54 -14 -10 C-10 22 -28 34 -32 56 C-36 78 -66 76 -68 48 Z", SKINB, false, 3.4) + P_("M-58 4 C-54 -24 -30 -22 -30 0 C-32 18 -48 20 -46 40", INK, 3);
  // شعر أبيض متفرّق
  var W = [["M40 -100 C10 -130 -30 -140 -70 -124"], ["M88 -140 C60 -166 20 -180 -20 -180"], ["M-90 -90 C-120 -60 -136 -20 -136 20"], ["M104 -172 C80 -196 30 -216 -10 -220"], ["M20 -60 C16 -30 2 0 -4 30"], ["M-120 -190 C-160 -170 -190 -120 -194 -80"], ["M-150 -30 C-156 30 -140 90 -120 110"]];
  for (i = 0; i < W.length; i++) { var k = clamp((o.gray || 0) - i); if (k > 0) g += op(k, wh(W[i][0], 5)); }
  if (o.hole) g += E(TOPH[0], TOPH[1] + 6, 13, 6, SKINB, 2.4);
  return G(x, y, s, g + (o.over || ""));
}
function SP(x, y, s, p) { p = p || TOPH; return [x + p[0] * s, y + p[1] * s]; }
// سبع شعرات بيضا بتطلع من نقطة
function seven(x, y, s, t, u, gap) { var g = "", i; for (i = 0; i < 7; i++) { var k = ease((u - i * (gap || 0.12)) / 0.3); if (k <= 0) continue; var a = (-90 + (i - 3) * 17 + 2.5 * Math.sin(t * 5 + i)) * Math.PI / 180, L = (120 + 18 * (i % 2)) * k, ex = Math.cos(a) * L, ey = Math.sin(a) * L; g += wh("M0 6 Q" + f(ex * 0.3) + " " + f(ey * 0.62) + " " + f(ex) + " " + f(ey), 7); } return G(x, y, s, g); }

// ── الراجل من قدام (وش manF بشعر ودقن جداد) + شعر أبيض ──
var WF = ["M-20 -192 C-10 -230 20 -262 70 -276", "M-84 -170 C-90 -210 -70 -250 -30 -276", "M60 -182 C76 -210 100 -230 128 -232", "M-134 -120 C-150 -160 -140 -210 -110 -240", "M118 -160 C136 -176 148 -180 156 -170", "M20 -190 C40 -220 60 -240 96 -256", "M-52 -182 C-46 -220 -20 -250 20 -270", "M-152 -76 C-160 -100 -160 -126 -154 -150", "M150 -70 C158 -96 162 -120 160 -140", "M-108 -152 C-116 -190 -100 -226 -72 -250", "M90 -170 C104 -190 124 -204 146 -204", "M-6 -194 C10 -234 36 -258 60 -262"];
function manW(x, y, s, t, o) {
  o = o || {}; var g = "", i;
  g += '<path fill-rule="evenodd" d="M-151 0 C-148 90 -124 150 -90 174 C-50 212 50 212 90 174 C124 150 148 90 151 0 C142 50 124 92 92 98 C52 86 -52 86 -92 98 C-124 92 -142 50 -151 0 Z M0 104 C34 104 54 112 54 126 C54 144 34 158 0 158 C-34 158 -54 144 -54 126 C-54 112 -34 104 0 104 Z" fill="' + HK + '" stroke="' + INK + '" stroke-width="2.6"/>' + P_("M-60 180 q8 8 18 10 M30 184 q14 0 24 -8 M-116 124 q4 14 12 20 M112 120 q-2 14 -10 24", HKL, 3.4);
  g += shape("M-160 -40 C-186 -150 -160 -252 -84 -286 C0 -318 134 -312 164 -226 C180 -160 170 -90 158 -36 C150 -84 142 -128 118 -160 C70 -178 10 -176 -30 -194 C-74 -178 -120 -150 -134 -112 C-146 -88 -152 -64 -160 -40 Z", HK, false, 3.6) + P_("M-30 -194 C-24 -236 10 -270 70 -286 M-70 -178 C-80 -214 -60 -256 -20 -286 M20 -180 C44 -220 80 -240 130 -246 M-118 -146 C-130 -186 -116 -230 -80 -260 M80 -172 C100 -196 126 -206 156 -204", HKL, 6);
  for (i = 0; i < WF.length; i++) { var k = clamp((o.gray || 0) - i), dk = o.back ? clamp(o.back - i) : 0; if (k > 0) g += (o.gl ? P_(WF[i], "#ffe08a", 20, ' opacity="' + f(k * o.gl * (0.5 + 0.3 * Math.sin(t * 6 + i))) + '"') : "") + op(k, wh(WF[i], 6, mix(WH, "#a9714a", dk))); }
  if (o.glass) g += [-1, 1].map(function (z) { return shape("M" + z * 14 + " -46 H" + z * 118 + " C" + z * 122 + " 4 " + z * 100 + " 24 " + z * 68 + " 24 C" + z * 34 + " 24 " + z * 16 + " 2 " + z * 14 + " -46 Z", "#24303a", false, 3.8); }).join("") + P_("M-16 -36 H16 M-118 -38 L-150 -26 M118 -38 L150 -26", INK, 9) + P_("M-74 -34 L-96 -8 M-56 -34 L-80 -4 M62 -34 L40 -8 M80 -34 L56 -4", "#7f97a8", 6);
  return manF(x, y, s, t, Object.assign({}, o, { over: g + (o.over || "") }));
}
// ── تيتة بالطرحة ──
function granF(x, y, s, t, o) {
  o = o || {}; var g = "", bl = wrap(t + 1, 0, 2.9) < 0.12, nod = 3 * Math.sin(t * 5);
  g += shape("M-90 150 C-220 200 -300 280 -320 420 L-330 900 L330 900 L320 420 C300 280 220 200 90 150 Z", "#6f5a86", true, 3.4);
  var h = shape("M0 -222 C130 -222 176 -120 170 0 C166 110 190 200 214 268 C120 330 -120 330 -214 268 C-190 200 -166 110 -170 0 C-176 -120 -130 -222 0 -222 Z", "#c9b3d6", true, 3.4) + P_("M-150 210 C-60 270 80 270 160 190 M-120 170 C-60 216 60 220 120 160", "#9d84ad", 5);
  h += shape("M0 -166 C82 -166 126 -100 122 -10 C120 90 70 158 0 158 C-70 158 -120 90 -122 -10 C-126 -100 -82 -166 0 -166 Z", "#edbf9d", false, 3) + P_("M-60 -112 q60 -14 120 0 M-50 -92 q50 -12 100 0 M-104 30 q12 10 14 26 M104 30 q-12 10 -14 26 M-62 78 q-14 20 -4 40 M62 78 q14 20 4 40", "#c98a6a", 3);
  [-1, 1].forEach(function (z) { h += (bl ? P_("M" + (z * 50 - 18) + " -14 q18 10 36 0", INK, 5) : E(z * 50, -14, 19, 14, "#fff", 2.6) + circle(z * 50 + 5, -13, 8, "#3a2a20", false, 0)) + '<circle cx="' + z * 50 + '" cy="-10" r="38" fill="#dcecf2" fill-opacity=".25" stroke="' + INK + '" stroke-width="7"/><circle cx="' + z * 50 + '" cy="-10" r="38" fill="none" stroke="#c9a23a" stroke-width="3.4"/>' + P_("M" + z * 22 + " -56 L" + z * 80 + " -74", "#b9b4ad", 11) + circle(z * 76, 50, 20, "#f0a58e", false, 0).replace("/>", ' style="stroke:none" opacity=".6"/>'); });
  h += P_("M-12 -10 q12 -8 24 0", INK, 5) + P_("M-4 6 C-10 30 -22 40 -14 48 Q0 56 16 46", INK, 3.4) + E(0, 100, 26, 9 + 9 * Math.abs(Math.sin(t * 9)), "#7a2f2b", 3.4);
  return G(x, y, s, g + G(0, nod, 1, h, 2 * Math.sin(t * 4)));
}

// ── خلية اللون: زي نقطة ليها دراعات ووش. on 0..1 ──
function mel(x, y, s, a, on, t, i) {
  var c = mix("#d9d0c3", "#6b4226", on), c2 = mix("#c3b9aa", "#3f2414", on), g = "", j, w = 0.14 * Math.sin(t * 5 + i) * on;
  for (j = 0; j < 5; j++) { var b = a + (j - 2) * 0.42 + w, r = 17 + 3 * (j % 2); g += "M0 0 Q" + f(Math.cos(b - 0.2) * r * 0.6) + " " + f(Math.sin(b - 0.2) * r * 0.6) + " " + f(Math.cos(b) * r) + " " + f(Math.sin(b) * r) + " "; }
  g = P_(g, INK, 5) + P_(g, c, 3.4) + circle(0, 0, 9, c, false, 1.3) + (on > 0.3 ? circle(-4, 4, 1.8, c2, false, 0) + circle(4, 5, 1.8, c2, false, 0) : "");
  g += on > 0.5 ? circle(-3, -2, 2.2, "#fff", false, 0.8) + circle(3.4, -2, 2.2, "#fff", false, 0.8) + circle(-2.6, -2, 1, INK, false, 0) + circle(3.8, -2, 1, INK, false, 0) + P_("M-2.6 2.6 q3 2.6 6 0", "#fff", 1.2) : P_("M-5 -1.4 q2 1.6 4 0 M1.4 -1.4 q2 1.6 4 0 M-1.6 3.4 h3.6", INK, 1.1);
  return G(x, y, s, g);
}
// ── قطاع الجلد المشترك: 9 بصيلات، اللي في النص (320) هي بصيلتنا ──
// o: grow طول الشعرة، w نسبة البياض من الجدر، dy شد لفوق، none، red، shrink، cells عدد خلايا اللون الصاحية (0..7)، gran صبغة، nbCells، glow، mult سبع شعرات، ingrow، side شعر الجيران
function fhair(x, i, t, o) {   // نقط الشعرة من الجدر للطرف
  var sw = 9 * Math.sin(t * 1.5 + i); return cr([[x, BY - 2], [x, 700], [x, 600], [x, SF], [x + 5 + sw * 0.2, SF - 90], [x + 16 + sw * 0.6, SF - 180], [x + 40 + sw, SF - 262]], 7);
}
function drawH(P, grow, w, dk, sz, wt) { var n = P.length, a = Math.max(2, Math.round(n * grow)), Q = P.slice(0, a), d = poly(Q), s = P_(d, INK, sz + 5) + P_(d, dk || DKH, sz); if (w > 0) { var m = Math.max(2, Math.round(n * w)); s += P_(poly(Q.slice(0, Math.min(a, m))), wt || WH, sz); } return s + P_(d, "#fff", sz * 0.2, ' opacity=".35" transform="translate(-1.6 0)"'); }
function fsec(t, o) {
  o = o || {}; var s = glowDefs() + bgCol("#dce9ec"), i, red = o.red || 0, shr = o.shrink || 0, bump = 26 * (o.bump || 0), nc = o.cells == null ? 7 : o.cells;
  var top = "M-900 " + SF + " L190 " + SF + " C250 " + SF + " 270 " + f(SF - bump) + " 320 " + f(SF - bump) + " C370 " + f(SF - bump) + " 390 " + SF + " 450 " + SF + " L1540 " + SF;
  s += '<rect x="-900" y="-900" width="2440" height="1380" fill="url(#hatch)" opacity=".25"/>' + (o.sky || "");
  s += shape(top + " V1700 H-900 Z", "#f3bfa4", true, 3) + P_(top, INK, 36) + P_(top, "#f9dcc2", 30);
  for (i = 0; i < 40; i++) { var fx = -300 + hash(i + 11) * 1240, fy = 545 + hash(i + 31) * 320; s += P_("M" + f(fx) + " " + f(fy) + " q24 -9 48 0 t48 0", "#dd9f82", 3.6, ' opacity=".7"'); }
  s += shape("M-900 960 C-300 930 0 975 320 955 S900 930 1540 965 V1900 H-900 Z", "#f3d78e", true, 2.8); for (i = 0; i < 70; i++) s += circle(-300 + (i * 97) % 1240, 1000 + Math.floor(i / 13) * 48 + 14 * hash(i), 19 + 9 * hash(i + 3), "#f8e5ac", false, 2);
  var V = "M-900 900 C-300 870 0 930 320 900 S900 870 1540 910"; s += P_(V, INK, 23) + P_(V, "#c9483c", 17); for (i = 0; i < 18; i++) { var vx = wrap(i * 90 + t * 60, -400, 1100); s += E(vx, 900 + 8 * Math.sin((vx + 200) / 200), 6, 4.4, "#f0a08e", 0); }
  if (red) s += glowC(320, 730, 210 + 12 * Math.sin(t * 6), "gR", red * 0.85);
  for (i = 0; i < 11; i++) {
    var x = 320 + (i - 5) * GAPX, me = i === 5, sh = me ? shr : 0, wd = lerp(21, 8, sh), bw = lerp(me ? 46 : 38, 11, sh), by = lerp(BY, 700, sh), col = me && red ? mix("#fbe3cd", "#f08a74", red) : sh ? mix("#fbe3cd", "#d9c4ae", sh) : "#fbe3cd", c = me ? nc : 7, j, P = fhair(x, i, t, o), side = o.side && o.side[i];
    s += P_("M" + x + " " + f(by + 30) + " Q" + (x + 6) + " 870 " + (x - 4) + " 896", INK, 9) + P_("M" + x + " " + f(by + 30) + " Q" + (x + 6) + " 870 " + (x - 4) + " 896", "#c9483c", 5.4);
    if (me && o.glow) s += '<circle cx="' + x + '" cy="' + (o.glowY || 660) + '" r="' + f(230 + 14 * Math.sin(t * 5)) + '" fill="url(#glowO)" opacity="' + f(o.glow * 0.8) + '"/>';
    // غدة دهنية
    s += E(x + 34, 600, 15 * (1 - sh * 0.7), 21 * (1 - sh * 0.7), "#f6d97c", 2.4);
    var su = SF - 12 - (me ? bump : 0);
    s += shape("M" + f(x - wd) + " " + su + " L" + f(x - wd) + " " + f(by - 70) + " C" + f(x - wd) + " " + f(by - 40) + " " + f(x - bw) + " " + f(by - 34) + " " + f(x - bw) + " " + f(by) + " C" + f(x - bw) + " " + f(by + bw * 0.95) + " " + f(x + bw) + " " + f(by + bw * 0.95) + " " + f(x + bw) + " " + f(by) + " C" + f(x + bw) + " " + f(by - 34) + " " + f(x + wd) + " " + f(by - 40) + " " + f(x + wd) + " " + f(by - 70) + " L" + f(x + wd) + " " + su + " Z", col, false, 3) + '<rect x="' + f(x - wd + 2) + '" y="' + (su - 6) + '" width="' + f(2 * wd - 4) + '" height="9" fill="' + col + '"/>';
    if (sh < 0.6) s += op(1 - sh * 1.6, shape("M" + (x - 14) + " " + f(by + 34) + " C" + (x - 20) + " " + f(by + 8) + " " + (x + 20) + " " + f(by + 8) + " " + (x + 14) + " " + f(by + 34) + " Z", "#e0655a", false, 2.2));
    // الشعرة
    var gr = me ? (o.grow == null ? 1 : o.grow) : 1;
    if (me && o.mult) { for (j = 0; j < 7; j++) { var a = (j - 3), kk = o.mult, sq = 3 * Math.sin(t * 22 + j); s += drawH(cr([[x + a * 3.4, BY - 6], [x + a * 5 + sq * 0.5, 660], [x + a * 6 + sq, 560], [x + a * 9 + sq, SF + 40], [x + a * 16 + sq, SF + 26 - Math.abs(a) * -6]], 6), kk, 1, WH, 6); } }
    else if (me && o.ingrow) { s += drawH(cr([[x, BY - 2], [x, 680], [x, 570], [x + 10, 512], [x + 50, 498], [x + 92, 530], [x + 88, 590], [x + 50, 612]], 6), o.ingrow, 1, WH, 9); }
    else if (!(me && o.none) && gr > 0) { var H = drawH(P, gr, me ? (o.w || 0) : (side || 0), DKH, 9); if (me && o.dy) H = G(o.dx || 0, o.dy, 1, H + E(x, BY + 4, 11, 17, "#fbf3e4", 2.8)); s += H; }
    // خلايا اللون
    if ((me || o.nbCells) && sh < 0.5) for (j = 0; j < 7; j++) { var A = Math.PI * (1.12 + 0.76 * j / 6), rx = me ? 32 : 27; s += mel(x + Math.cos(A) * rx, by + 18 + Math.sin(A) * 27, me ? 0.62 : 0.5, A, clamp(c - j), t, j + i); }
    if (me && o.gran) for (j = 0; j < 26; j++) { var p = wrap(t * 0.42 + j / 26, 0, 1), jj = j % 7, AA = Math.PI * (1.12 + 0.76 * jj / 6), q = along([[x + Math.cos(AA) * 30, by + 18 + Math.sin(AA) * 26], [x + (jj - 3) * 1.6, by - 26], [x + (jj - 3) * 1.1, by - 150]], p); s += op(o.gran * Math.min(1, (1 - p) * 4), circle(q[0], q[1], 3.2, "#2b1509", false, 0.8)); }
    if (sh > 0.2) { var sc = ""; for (j = 0; j < 7; j++) sc += "M" + (x - 13) + " " + (520 + j * 28) + " q7 " + (j % 2 ? 10 : -10) + " 13 0 t13 0 "; s += op((sh - 0.2) * 1.3, P_(sc, "#a98f78", 3.4)); }
  }
  return s + (o.ex || "");
}
function lab(txt, x, y, tx, ty, k, col, sz) { k = clamp(k); return k <= 0 ? "" : op(k, line(tx, ty, x, y, INK, 3.4) + circle(tx, ty, 6, col || ORANGE, false, 2.4)) + tag(txt, x, y, k, col || ORANGE, sz || 34); }
// فرشة صبغة
function dyeB(x, y, s, rot) { return G(x, y, s, R(60, -17, 230, 34, "#3f5570", 3.2, 14) + R(26, -40, 44, 80, "#4a5360", 3.2, 6) + shape("M28 -36 L-24 -30 Q-32 0 -24 30 L28 36 Z", "#7a4a2c", true, 3) + P_("M-14 -18 H20 M-18 0 H20 M-14 18 H20", "#4a2a16", 3.4), rot); }
function palm(x, y, s, t) { var g = tube([[0, 0], [18, -140], [6, -290], [-26, -420]], 26, "#a8794a"), i; for (i = 0; i < 7; i++) { var a = (-170 + i * 27 + 4 * Math.sin(t * 1.6 + i)) * Math.PI / 180, ex = Math.cos(a) * 170, ey = Math.sin(a) * 110 + 50; g += shape("M-26 -424 Q" + f(-26 + ex * 0.5) + " " + f(-424 + ey - 110) + " " + f(-26 + ex) + " " + f(-424 + ey) + " Q" + f(-26 + ex * 0.45) + " " + f(-424 + ey - 60) + " -26 -424 Z", i % 2 ? "#6f9a48" : "#86b058", true, 3); } return G(x, y, s, g); }
function beach(t, hz, sd) { var s = glowDefs() + bgCol("#bfe0ea"), i; s += sunray(520, 270, t, "#fff1c4") + circle(520, 270, 62, "#ffd45e", false, 3.4); s += R(-900, hz, 2440, 900, "#4f9fc0", 3); for (i = 0; i < 16; i++) { var y = hz + 24 + Math.floor(i / 4) * 34, x = wrap(i * 190 + t * (22 + i % 4 * 8), -200, 840); s += P_("M" + f(x) + " " + y + " q20 -13 40 0 t40 0", "#dff1f5", 5); } var w = 14 * Math.sin(t * 1.4); s += shape("M-900 " + f(sd + w) + " C-100 " + f(sd - 24 + w) + " 200 " + f(sd + 24 + w) + " 420 " + f(sd + w) + " S900 " + f(sd - 16 + w) + " 1540 " + f(sd + w) + " V1900 H-900 Z", "#f3fafa", false, 2.6) + shape("M-900 " + f(sd + 24 + w * 0.6) + " C-100 " + f(sd + w * 0.6) + " 200 " + f(sd + 50 + w * 0.6) + " 420 " + f(sd + 24 + w * 0.6) + " S900 " + (sd + 8) + " 1540 " + (sd + 24) + " V1900 H-900 Z", "#efd9a6", true, 2.6); return s; }
