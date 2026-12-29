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
    g += '<path d="M' + (e[0] - 15) + ' ' + (e[1] - 40 - (o.lift || 0)) + ' q15 -9 30 0" stroke="' + HRBL + '" stroke-width="5" fill="none" stroke-linecap="round"/>';
  });
  g += '<path d="M28 42 q9 9 18 0" stroke="#a9614a" stroke-width="3.6" fill="none" stroke-linecap="round"/>';
  g += m > .1 ? '<path d="M18 66 Q37 60 56 66 C58 ' + f(70 + 26 * m) + ' 16 ' + f(70 + 26 * m) + ' 18 66 Z" fill="#8a3a34" stroke="' + INK + '" stroke-width="2.8"/>' + (m > .5 ? '<path d="M28 82 q9 -6 18 0" stroke="#ea8f88" stroke-width="6" stroke-linecap="round" fill="none"/>' + R(33, 63.5, 9, 7, "#fff", 1.2, 2) : "") : '<path d="M14 64 Q36 82 60 63" stroke="' + INK + '" stroke-width="3.6" fill="none" stroke-linecap="round"/>';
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
