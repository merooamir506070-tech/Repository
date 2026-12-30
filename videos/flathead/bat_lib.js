// ══ رسومات «ابنك بلع بطارية» ══
var ROMP = "#e0a63c", ROMPD = "#b98226", CURL = "#4b2f20", CURLL = "#6b4630", SOFC = "#6d8f8a", SOFD = "#4f706c";
// بطارية زرار نايمة على الأرض (منظور من فوق شوية)
function batt(x, y, s, t, glow) {
  var g = "";
  if (glow > 0) { g += '<defs><radialGradient id="gB"><stop offset="0" stop-color="#eaffff" stop-opacity=".95"/><stop offset=".35" stop-color="#7fd4ff" stop-opacity=".6"/><stop offset="1" stop-color="#3fa0f0" stop-opacity="0"/></radialGradient></defs>'; var p = 1 + 0.07 * Math.sin(t * 5); g += '<ellipse cx="0" cy="12" rx="' + f(200 * p) + '" ry="' + f(78 * p) + '" fill="url(#gB)" opacity="' + f(glow * .85) + '"/>'; }
  g += '<ellipse cx="4" cy="34" rx="66" ry="17" fill="' + INK + '" opacity=".35"/>';
  g += shape("M-60 0 V22 A60 24 0 0 0 60 22 V0 Z", "#9aa3a8", true, 3) + '<path d="M-40 19 V38 M-46 17 V35" stroke="#fff" stroke-width="4" opacity=".8"/>';
  g += E(0, 0, 60, 24, "#d3d9dc", 3) + E(0, 0, 47, 18, "#eef2f3", 2) + '<path d="M-34 -5 Q-20 -14 2 -14" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M-13 0 H13 M0 -7 V7" stroke="' + INK + '" stroke-width="4.5" stroke-linecap="round"/>';
  if (glow > 0) { g += '<ellipse cx="0" cy="-4" rx="78" ry="46" fill="url(#gB)" opacity="' + f(glow * (.45 + .15 * Math.sin(t * 7))) + '"/>'; for (var i = 0; i < 4; i++) { var a = (t * .5 + i / 4) % 1; g += op(glow * Math.sin(a * Math.PI), sparkle ? '<path d="M0 -11 L3 -3 L11 0 L3 3 L0 11 L-3 3 L-11 0 L-3 -3 Z" fill="#fff" stroke="#3f7fb0" stroke-width="1.4" transform="translate(' + f(-66 + i * 44) + ' ' + f(-24 - a * 60) + ')"/>' : ""); } }
  return G(x, y, s, g);
}
// كف طفل مفرود على الأرض أو ممدود
function babyPalm(x, y, s, rot, col) {
  var g = ""; [[34, -15, -16], [42, -2, -4], [42, 12, 8], [33, 24, 22]].forEach(function (q) { g += '<g transform="translate(' + q[0] + ' ' + q[1] + ') rotate(' + q[2] + ')">' + R(-20, -8, 38, 16, col || SKINB, 2.6, 8) + '</g>'; });
  g += '<path d="M8 -22 C16 -40 32 -42 34 -32 C34 -24 24 -20 20 -12 Z" fill="' + (col || SKINB) + '" stroke="' + INK + '" stroke-width="2.6"/>';
  g += '<path d="M-20 -18 C-4 -28 26 -26 32 -12 C38 6 34 28 20 32 C2 36 -18 28 -22 16 Z" fill="' + (col || SKINB) + '" stroke="' + INK + '" stroke-width="2.6"/><path d="M27 -13 V28" stroke="' + (col || SKINB) + '" stroke-width="9"/>';
  return G(x, y, s, g, rot);
}
function sleeve(S, W, w1, w2, col) { var A = Math.atan2(W[1] - S[1], W[0] - S[0]), a = A * 180 / Math.PI, nx = -Math.sin(A), ny = Math.cos(A), P = function (p, w) { return f(p[0] + nx * w) + " " + f(p[1] + ny * w); };
  var d = "M" + P(W, w2 / 2) + " L" + P(S, w1 / 2) + " A" + w1 / 2 + " " + w1 / 2 + " 0 0 1 " + P(S, -w1 / 2) + " L" + P(W, -w2 / 2) + " Z"; return shape(d, col, true, 3) + G(W[0], W[1], 1, R(-14, -w2 / 2 - 3, 18, w2 + 6, BONE, 2.6, 7), a); }
// وش طفل كبير مدوّر، شعر ناعم وخصلة فوق. o: look [x,y], blink, open (0..1), lift حواجب، rot
var HRB = "#7a4a2b", HRBL = "#9c6a44";
function babyBig(x, y, s, t, o) {
  var g = "", l = o.look || [0, 0], bl = o.blink || 0, m = o.open || 0;
  // الودن لازقة في الراس على مستوى العين
  g += E(-119, 22, 21, 29, SKINB, 3) + '<path d="M-126 10 C-138 14 -136 34 -124 36" stroke="#b5765a" stroke-width="3" fill="none" stroke-linecap="round"/>';
  var H = "M-120 -14 C-120 -92 -66 -136 6 -136 C78 -136 124 -90 124 -18 C126 6 134 26 128 50 C120 92 66 116 8 116 C-54 116 -112 92 -122 48 C-126 24 -120 6 -120 -14 Z";
  g += shape(H, SKINB, false, 3.2) + '<path d="M-122 48 C-112 92 -54 116 8 116 C40 116 72 109 96 94 C30 104 -70 90 -122 48 Z" fill="#e3a282" opacity=".45"/>';
  g += '<ellipse cx="-50" cy="50" rx="27" ry="18" fill="#ef7f6c" opacity=".42"/><ellipse cx="103" cy="48" rx="19" ry="17" fill="#ef7f6c" opacity=".42"/>';
  [[-10, 8, 22, 26], [74, 8, 19, 25]].forEach(function (e, i) {
    if (bl > .5) g += '<path d="M' + (e[0] - e[2]) + ' ' + (e[1] + 4) + ' q' + e[2] + ' 13 ' + e[2] * 2 + ' 0" stroke="' + INK + '" stroke-width="4.5" fill="none" stroke-linecap="round"/>';
    else g += E(e[0], e[1], e[2], e[3], "#fff", 2.6) + circle(e[0] + 2 + l[0], e[1] + 3 + l[1], 16, "#4a2c1a", false, 0) + circle(e[0] + 8 + l[0], e[1] - 4 + l[1], 5.6, "#fff", false, 0) + circle(e[0] - 4 + l[0], e[1] + 10 + l[1], 2.8, "#bfe6ff", false, 0) + '<path d="M' + (e[0] - e[2] - 2) + ' ' + (e[1] - 8) + ' Q' + e[0] + ' ' + (e[1] - e[3] - 12) + ' ' + (e[0] + e[2] + 2) + ' ' + (e[1] - 8) + '" stroke="' + INK + '" stroke-width="4" fill="none" stroke-linecap="round"/>';
    g += '<path d="M' + (e[0] - 15) + ' ' + (e[1] - 40 - (o.lift || 0)) + (o.sad ? (i ? ' q15 1 30 13' : ' m0 11 q15 -11 30 -13') : ' q15 -9 30 0') + '" stroke="' + HRBL + '" stroke-width="5" fill="none" stroke-linecap="round"/>';
  });
  g += '<path d="M28 42 q9 9 18 0" stroke="#a9614a" stroke-width="3.6" fill="none" stroke-linecap="round"/>';
  g += o.sad ? '<path d="M18 78 Q37 58 58 77" stroke="' + INK + '" stroke-width="4.4" fill="none" stroke-linecap="round"/>' : m > .1 ? '<path d="M18 66 Q37 60 56 66 C58 ' + f(70 + 26 * m) + ' 16 ' + f(70 + 26 * m) + ' 18 66 Z" fill="#8a3a34" stroke="' + INK + '" stroke-width="2.8"/>' + (m > .5 ? '<path d="M28 82 q9 -6 18 0" stroke="#ea8f88" stroke-width="6" stroke-linecap="round" fill="none"/>' + R(33, 63.5, 9, 7, "#fff", 1.2, 2) : "") : '<path d="M14 64 Q36 82 60 63" stroke="' + INK + '" stroke-width="3.6" fill="none" stroke-linecap="round"/>';
  if (o.drool) { var dl = 34 + 10 * Math.sin(t * 3); g += '<path d="M44 80 C44 ' + f(90 + dl * .5) + ' 40 ' + f(88 + dl) + ' 48 ' + f(92 + dl) + ' C57 ' + f(88 + dl) + ' 53 ' + f(90 + dl * .5) + ' 53 78 Z" fill="#bfe0ef" stroke="' + INK + '" stroke-width="2.4"/>'; }
  // شعر ناعم خفيف
  g += shape("M-121 2 C-136 -92 -70 -152 8 -152 C82 -152 130 -104 125 -26 C116 -50 104 -66 88 -76 C80 -62 62 -56 46 -58 C52 -66 54 -74 52 -82 C28 -58 -20 -48 -62 -56 C-84 -46 -100 -26 -104 4 C-110 8 -118 8 -121 2 Z", HRB, false, 3);
  g += '<path d="M-96 -56 C-78 -100 -36 -128 12 -132 M-62 -72 C-34 -96 0 -106 34 -108 M66 -126 C90 -114 104 -96 110 -74" stroke="' + HRBL + '" stroke-width="4" fill="none" stroke-linecap="round"/>';
  g += '<path d="M2 -148 C-16 -186 30 -196 32 -170 C32 -156 14 -158 18 -170" stroke="' + INK + '" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M2 -146 C-16 -186 30 -196 32 -170 C32 -156 14 -158 18 -170" stroke="' + HRB + '" stroke-width="8" fill="none" stroke-linecap="round"/>';
  return G(x, y, s, g, o.rot);
}
// رجل طفل: من الحوض للركبة للكاحل، والقدم بطنها باين
function babyLeg(H, K, A, col, rot, t) {
  var d = smooth([H, K, A]), g = '<path d="' + d + '" stroke="' + INK + '" stroke-width="82" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="' + d + '" stroke="' + col + '" stroke-width="76" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
  var ft = shape("M-26 34 C-34 8 -32 -26 -22 -40 C-8 -52 20 -50 28 -36 C34 -18 26 10 24 32 C18 52 -18 52 -26 34 Z", SKINB, false, 3) + '<path d="M-14 -18 q14 -9 28 0" stroke="#d98d72" stroke-width="3" fill="none" stroke-linecap="round"/>';
  [[-22, -46, 8], [-9, -52, 8], [4, -53, 8.5], [20, -49, 11]].forEach(function (c) { ft += circle(c[0], c[1], c[2], SKINB, false, 2.8); });
  return g + G(A[0], A[1], .92, ft, rot + Math.sin(t * 3 + H[0]) * 5);
}

// الطفل قاعد. الصفر عند الأرض تحت الحوض. o: handF/handN (مكان الكف)، sad/open/look/blink/drool، bat (بطارية بتنبض في صدره)
function babySit(x, y, s, t, o) {
  o = o || {}; var br = Math.sin(t * 2.2) * 2, g = "", hf = o.handF || [160, -100], hn = o.handN || [-110, -20], q = o.shake ? 6 * Math.sin(t * 38) * o.shake : 0;
  if (!o.noSh) g += '<ellipse cx="0" cy="40" rx="220" ry="34" fill="' + INK + '" opacity=".22"/>';
  g += babyLeg([20, -24], [102, -48], [162, -22], ROMPD, 16, t);
  g += shape("M-106 -248 C-150 -180 -166 -60 -144 8 C-100 44 40 46 86 2 C110 -60 100 -180 62 -248 C20 -270 -60 -270 -106 -248 Z", ROMP, true, 3.2);
  [-180, -120, -60].forEach(function (yy) { g += circle(6, yy, 7, BONE, false, 2.4); });
  if (o.bat) g += glowC(-30, -150, 90 + 10 * Math.sin(t * 6), "gR", .9) + op(.95, coin(-30, -150, .62 + .03 * Math.sin(t * 6)));
  g += babyLeg([-78, 2], [6, 14], [80, 52], ROMP, 24, t);
  g += babyPalm(hn[0], hn[1] + 36, .95, o.rn == null ? 84 : o.rn) + sleeve([-86, -204 + br], hn, 74, 52, ROMP);
  g += babyBig(6 + q, -370 + br, 1.12, t, Object.assign({ rot: 3 + Math.sin(t * 1.7) * 1.5 }, o));
  g += babyPalm(hf[0] + 14, hf[1] + 6, 1, o.rf || 4) + sleeve([42, -210 + br], hf, 74, 50, ROMP);
  return G(x, y, s, g);
}
// الأم شايلة الطفل
function momHold(x, y, s, t, o) {
  var b = o.walk != null ? -Math.abs(Math.sin(o.walk)) * 8 : 0;
  return G(x, y + b, s, mama4(0, 0, 1, t, Object.assign({ stand: 1 }, o)) + babySit(84, -262, .4, t, { noSh: 1, sad: o.bsad, handN: [-60, -120], handF: [120, -170] }) + limb3([[14, -392], [22, -300], [110, -262]], SWT, 24) + circle(116, -262, 12, SKINB, false, 2));
}
// ══ طفل من قدام جسمه شفاف: المريء والمعدة. الصفر نص الصدر. o: food/bat (مكان على المريء 0..1)، red ══
var ESX = "#e58f86", ESD = "#b85a54";
function busEso(p) { return p < .85 ? [0, lerp(-216, 118, p / .85)] : [lerp(0, 60, (p - .85) / .15), lerp(118, 176, (p - .85) / .15)]; }
function babyBust(x, y, s, t, o) {
  o = o || {}; var g = "", B = "M-52 -236 C-60 -190 -160 -186 -186 -120 C-206 -40 -214 90 -206 200 L-150 210 C-150 120 -142 40 -132 -16 C-128 90 -146 220 -132 420 L132 420 C146 220 128 90 132 -16 C142 40 150 120 150 210 L206 200 C214 90 206 -40 186 -120 C160 -186 60 -190 52 -236 Z";
  g += shape(B, "#f4cdb6", true, 3.2);
  g += '<g opacity=".8">' + shape("M-34 -150 C-90 -150 -122 -70 -118 60 C-100 84 -50 70 -34 40 Z", "#f0b3a8", true, 2.2) + shape("M34 -150 C90 -150 122 -70 118 60 C100 84 60 70 34 30 Z", "#f0b3a8", true, 2.2) + '</g>';
  for (var i = 0; i < 5; i++) g += '<path d="M-116 ' + (-96 + i * 36) + ' Q0 ' + (-140 + i * 36) + ' 116 ' + (-96 + i * 36) + '" stroke="#fff8ea" stroke-width="9" fill="none" opacity=".6" stroke-linecap="round"/>';
  var bp = o.bat != null ? busEso(o.bat) : null, bu = bp && o.bat < .85 ? bp[1] : null, W = function (yy) { var w = 21; if (bu != null) w += 15 * Math.exp(-Math.pow((yy - bu) / 34, 2)); return w; }, L_ = [], R_ = [];
  for (var yy = -240; yy <= 142; yy += 12) { L_.push([-W(yy), yy]); R_.unshift([W(yy), yy]); }
  g += '<path d="' + smooth(L_) + ' L' + smooth(R_).slice(1) + ' Z" fill="' + ESX + '" stroke="' + INK + '" stroke-width="3"/><path d="M-9 -230 V126" stroke="#f6c4bc" stroke-width="7" stroke-linecap="round"/>';
  g += shape("M-22 118 C-22 160 10 150 30 130 C70 96 128 130 124 196 C118 262 40 286 -20 262 C-44 252 -42 232 -22 236 C20 240 12 190 -4 176 C-20 160 -22 140 -22 118 Z", "#e9a39a", true, 3);
  if (o.food != null) { var q = busEso(o.food); g += circle(q[0], q[1], 17, "#c98a3a", true, 2.6) + circle(q[0] - 5, q[1] - 5, 4, "#f0c878", false, 0); }
  if (bp) g += glowC(bp[0], bp[1], 110 + 8 * Math.sin(t * 6), "gR", o.red || 0) + coin(bp[0], bp[1], .82);
  return G(x, y, s, g + babyBig(-4, -336, 1.05, t, Object.assign({ look: [2, 6] }, o)));
}
// ══ قطاع مكبّر في المريء والبطارية واقفة. o: by، cur (كهربا)، cau (كاوية)، burn (حرق)، honey، nobat ══
function tubeSec(t, o) {
  o = o || {}; var g = "", by = o.by == null ? 540 : o.by, bu = o.burn || 0, L_ = [], R_ = [], w;
  for (var y = -140; y <= 1240; y += 28) { w = 88 + 34 * Math.exp(-Math.pow((y - by) / 118, 2)) + 5 * Math.sin(y / 34 + t * 1.4); L_.push([320 - w, y]); R_.push([320 + w, y]); }
  g += '<rect x="-600" y="-600" width="1840" height="2300" fill="#7a2f33"/>';
  [[L_, -1], [R_, 1]].forEach(function (q) {
    var e = q[0], z = q[1], X = 320 + z * 900, d = smooth(e);
    g += '<path d="' + d + ' L' + X + ' 1240 L' + X + ' -140 Z" fill="#eda79c" stroke="' + INK + '" stroke-width="4"/>';
    g += '<path d="' + smooth(e.map(function (p) { return [p[0] + z * 62, p[1]]; })) + ' L' + X + ' 1240 L' + X + ' -140 Z" fill="#d67f76" stroke="#a9524c" stroke-width="3"/><path d="' + smooth(e.map(function (p) { return [p[0] + z * 142, p[1]]; })) + ' L' + X + ' 1240 L' + X + ' -140 Z" fill="#b95d58" stroke="#8c3f3c" stroke-width="3"/><path d="' + d + ' L' + X + ' 1240 L' + X + ' -140 Z" fill="url(#hatch)" opacity=".35"/>';
    g += '<path d="' + smooth(e.map(function (p) { return [p[0] + z * 9, p[1]]; })) + '" stroke="#fbd9d0" stroke-width="7" fill="none" opacity=".9"/>';
    for (var i = 0; i < 9; i++) g += E(320 + z * (180 + (i % 3) * 8), 20 + i * 126, 12, 7, "#f6c4bc", 1.4);
    if (bu > 0) { var r = bu; g += glowC(320 + z * 170, by, 210 * r + 20, "gR", .8 * r) + '<path d="M' + (320 + z * 116) + ' ' + f(by - 120 * r) + ' C' + f(320 + z * (130 + 90 * r)) + ' ' + f(by - 90 * r) + ' ' + f(320 + z * (124 + 130 * r)) + ' ' + f(by + 10) + ' ' + f(320 + z * (140 + 70 * r)) + ' ' + f(by + 84 * r) + ' L' + (320 + z * 116) + ' ' + f(by + 124 * r) + ' Z" fill="#4a1a17" stroke="#f08a2a" stroke-width="5"/>'; for (i = 0; i < 3; i++) { var p = wrap(t * .6 + i / 3, 0, 1); g += op(r * .8 * Math.sin(p * 3.14), P_("M" + f(320 + z * (150 + i * 22)) + " " + f(by - 100 - p * 120) + " q14 -18 0 -36 q-14 -18 0 -36", "#f4efe0", 6)); } }
  });
  // لعاب
  for (var j = 0; j < 7; j++) { var pp = wrap(t * .12 + j / 7, 0, 1), sd = j % 2 ? 1 : -1; g += op(.75, dropS(320 + sd * 62, -40 + pp * 420 + (j % 3) * 20, .42, "#cfe8f2")); }
  if (o.honey > 0) g += '<path d="' + "M" + (320 - 118) + " " + f(by) + " C" + 188 + " " + f(by - 170 * o.honey) + " 270 " + f(by - 176) + " 320 " + f(by - 182 * o.honey) + " C370 " + f(by - 176) + " 452 " + f(by - 170 * o.honey) + " 438 " + f(by) + " C450 " + f(by + 150 * o.honey) + " 380 " + f(by + 160 + 12 * Math.sin(t * 2)) + " 320 " + f(by + 168 * o.honey) + " C260 " + f(by + 160) + " 190 " + f(by + 150 * o.honey) + ' 202 ' + f(by) + ' Z" fill="#eda521" stroke="' + INK + '" stroke-width="3.4" opacity="' + f(o.honey) + '"/>';
  if (!o.nobat) g += coin(320, by, 2.85);
  if (o.honey > 0) g += '<circle cx="320" cy="' + f(by) + '" r="116" fill="#f2b431" opacity="' + f(.5 * o.honey) + '"/>' + op(o.honey, P_("M236 " + f(by - 86) + " q34 -46 84 -46", "#fff3c4", 11));
  if (o.cur > 0) [-1, 1].forEach(function (z) { for (var i = 0; i < 4; i++) { var a = 30 + i * 30, ph = Math.sin(t * 22 + i * 2) * 9, x0 = 320 + z * 112, d = "M" + x0 + " " + f(by - a * .7) + " l" + f(z * (26 + i * 13)) + " " + f(-14 + ph) + " l" + f(z * 8) + " " + f(a * .5) + " l" + f(z * (18 + i * 4)) + " " + f(a * .25 - ph) + " l" + f(-z * 20) + " " + f(a * .5 + ph) + " L" + x0 + " " + f(by + a * .7); g += op(o.cur, P_(d, INK, 10) + P_(d, i % 2 ? "#ffe35a" : "#fff7b0", 5.6)); } });
  if (o.cau > 0) for (j = 0; j < 18; j++) { var a = j * 2.399, z = j % 2 ? 1 : -1, rr = 6 + (j % 4) * 3; g += op(clamp(o.cau * 18 - j), circle(320 + z * (124 + (j * 37 % 46) + 5 * Math.sin(t * 4 + j)), by - 110 + (j * 53 % 220) + 6 * Math.cos(t * 3 + j), rr * 1.3, "#9ccf3a", false, 2.6) + circle(320 + z * (124 + (j * 37 % 46)) - 3, by - 113 + (j * 53 % 220), 3, "#f2ffd0", false, 0)); }
  return glowDefs() + g;
}
// ريموت: من قدام أو من ورا. o.back، open 0..1 (الغطا اتشال)، empty، screw (لفة المسمار)، tape 0..1
function remote(x, y, s, rot, o) {
  o = o || {}; var g = R(-92, -266, 192, 540, INK, 0, 34) + R(-96, -272, 192, 540, "#3a3f47", 3.6, 34);
  if (!o.back) { g += circle(0, -212, 22, RED, false, 2.6); for (var i = 0; i < 12; i++) g += circle(-50 + (i % 3) * 50, -140 + Math.floor(i / 3) * 50, 16, "#8b929a", false, 2.2); g += circle(0, 130, 52, "#23262b", false, 2.6) + circle(0, 130, 20, "#8b929a", false, 2.2); }
  else {
    for (i = 0; i < 4; i++) g += line(-50, -220 + i * 16, 50, -220 + i * 16, "#23262b", 5);
    g += R(-66, -60, 132, 210, "#1d2024", 3, 14) + circle(0, 40, 50, "#4a5058", false, 2.6) + P_("M-30 40 h60 M0 12 v56", "#c9a23a", 5); if (!o.empty) g += coin(0, 40, 1.1);
    var k = o.open == null ? 1 : o.open; g += op(1 - k * .0, G(k * 170, k * 90, 1, R(-70, -64, 140, 218, "#59616b", 3.2, 14) + P_("M-22 -24 h44 M-14 -10 h28", "#23262b", 5) + (o.screw != null ? G(0, 116, 1, circle(0, 0, 18, "#cfd3d6", false, 2.8) + line(-10, 0, 10, 0, INK, 4.4) + line(0, -10, 0, 10, INK, 4.4), o.screw) : ""), k * 34));
    if (o.tape > 0) g += '<g opacity=".93">' + R(-112, 8, 224 * clamp(o.tape), 62, "#f2dfa0", 3, 3) + '</g>';
  }
  return G(x, y, s, g, rot);
}
function spoon(x, y, s, rot, hon, t) { return G(x, y, s, R(30, -9, 190, 18, "#c9d0d4", 2.8, 9) + E(0, 0, 46, 28, "#dbe2e6", 3) + (hon ? E(0, -5, 36, 19, "#eda521", 2.2) + P_("M-18 -10 q12 -8 26 -5", "#fff3c4", 5) + '<path d="M-30 12 q-4 ' + f(24 + 8 * Math.sin(t * 3)) + ' 5 ' + f(24 + 8 * Math.sin(t * 3)) + ' q9 0 5 -20 Z" fill="#eda521" stroke="' + INK + '" stroke-width="2"/>' : ""), rot); }
function honeyJar(x, y, s, t) { return G(x, y, s, shape("M-96 -110 C-124 -80 -124 90 -92 120 H92 C124 90 124 -80 96 -110 Z", "#eda521", true, 3.6) + R(-104, -150, 208, 46, "#b9743a", 3.4, 10) + R(-78, -52, 156, 100, "#f8f2e4", 2.8, 8) + T("عسل", 0, 18, 60, "#b06a12", 900) + P_("M-92 -76 q-10 60 2 120", "#ffe9a8", 9)); }
function warnDrop(col) { return shape("M0 -64 C26 -22 42 2 42 24 A42 42 0 0 1 -42 24 C-42 2 -26 -22 0 -64 Z", col, false, 3.4) + P_("M-20 20 a20 20 0 0 0 14 22", "#fff", 5); }
function disc(r, fill, inner) { return circle(6, 8, r, INK, false, 0) + circle(0, 0, r, fill || "#f8f2e4", false, 3.8) + inner; }
// أشعة صدر: قرص فاتح، dbl = حلقة تانية جوه الحرف
function xray(x, y, w, h, t, dbl, k) {
  var g = R(-w / 2, -h / 2, w, h, "#10181f", 3.6, 10) + '<ellipse cx="' + f(-w * .22) + '" cy="10" rx="' + f(w * .17) + '" ry="' + f(h * .34) + '" fill="#050a0e" opacity=".8"/><ellipse cx="' + f(w * .22) + '" cy="10" rx="' + f(w * .17) + '" ry="' + f(h * .34) + '" fill="#050a0e" opacity=".8"/>';
  for (var i = 0; i < 6; i++) { var y0 = -h * .34 + i * h * .125; g += P_("M" + f(-w * .42) + " " + f(y0 + 26) + " Q" + f(-w * .3) + " " + f(y0 - 14) + " -12 " + f(y0) + " M" + f(w * .42) + " " + f(y0 + 26) + " Q" + f(w * .3) + " " + f(y0 - 14) + " 12 " + f(y0), "#7d95a3", 6, ' opacity=".55"') + '<rect x="-13" y="' + f(y0 - 4) + '" width="26" height="' + f(h * .1) + '" rx="5" fill="#8ea6b3" opacity=".55"/>'; }
  g += '<circle cy="-6" r="42" fill="#f4fbff"/>' + (dbl ? '<circle cy="-6" r="33" fill="none" stroke="#3f5663" stroke-width="4.5"/>' + op(k, '<circle cy="-6" r="' + f(58 + 4 * Math.sin(t * 6)) + '" fill="none" stroke="#ff6a3a" stroke-width="7"/>') : "");
  return G(x, y, 1, g);
}
