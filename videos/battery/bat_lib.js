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
// وش طفل كبير تلات تربع باصص يمين لتحت. o: look [x,y], blink, open (0..1), lift حواجب
function babyBig(x, y, s, t, o) {
  var g = "", l = o.look || [0, 0], bl = o.blink || 0, m = o.open || 0;
  var H = "M-118 -20 C-124 -104 -60 -150 14 -148 C92 -146 132 -92 126 -22 C128 4 134 22 128 48 C118 92 70 116 22 112 C-46 108 -108 66 -118 -20 Z";
  g += shape("M-122 4 C-156 -18 -168 24 -150 50 C-138 68 -116 62 -108 44 Z", SKINB, false, 3) + '<path d="M-126 18 C-144 10 -148 32 -136 42" stroke="#a96b50" stroke-width="3" fill="none" stroke-linecap="round"/>';
  g += shape(H, SKINB, false, 3.2) + '<path d="M-118 -20 C-108 66 -46 108 22 112 C50 114 76 108 96 94 C30 100 -60 70 -84 -20 Z" fill="url(#hatch)" opacity=".5"/>';
  g += '<ellipse cx="-26" cy="50" rx="27" ry="17" fill="#ea7f68" opacity=".45"/><ellipse cx="108" cy="42" rx="15" ry="15" fill="#ea7f68" opacity=".45"/>';
  [[8, 2, 23, 27], [88, 0, 19, 25]].forEach(function (e, i) {
    if (bl > .5) g += '<path d="M' + (e[0] - e[2]) + ' ' + (e[1] + 4) + ' q' + e[2] + ' 14 ' + e[2] * 2 + ' 0" stroke="' + INK + '" stroke-width="4.5" fill="none" stroke-linecap="round"/>';
    else g += E(e[0], e[1], e[2], e[3], "#fff", 3) + circle(e[0] + 5 + l[0], e[1] + 5 + l[1], 14.5, "#3b2417", false, 0) + circle(e[0] + 10 + l[0], e[1] - 1 + l[1], 4.8, "#fff", false, 0) + circle(e[0] + l[0], e[1] + 11 + l[1], 2.4, "#bfe6ff", false, 0);
    g += '<path d="M' + (e[0] - 22) + ' ' + (e[1] - 37 - (o.lift || 0)) + ' q' + (i ? 18 : 20) + ' -13 ' + (i ? 36 : 42) + ' ' + (i ? 5 : -1) + '" stroke="' + CURL + '" stroke-width="7" fill="none" stroke-linecap="round"/>';
  });
  g += '<path d="M46 34 C44 50 72 52 72 36" fill="#efb091" stroke="' + INK + '" stroke-width="2.8" stroke-linecap="round"/>';
  g += m > .1 ? '<path d="M36 72 C46 66 72 66 80 71 C80 ' + f(74 + 22 * m) + ' 40 ' + f(76 + 22 * m) + ' 36 72 Z" fill="#8a3a34" stroke="' + INK + '" stroke-width="2.8"/>' + (m > .5 ? '<path d="M48 85 q12 -6 22 -1" stroke="#ea8f88" stroke-width="6" stroke-linecap="round" fill="none"/>' : "") : '<path d="M36 70 q22 16 44 -2" stroke="' + INK + '" stroke-width="3.4" fill="none" stroke-linecap="round"/>';
  // شعر كيرلي
  var C = [[-112, -36, 25], [-122, -68, 27], [-104, -100, 30], [-76, -128, 32], [-40, -148, 34], [0, -158, 35], [42, -156, 33], [80, -138, 31], [108, -110, 27], [-78, -84, 33], [-42, -108, 34], [2, -118, 34], [46, -114, 30], [84, -98, 24], [-92, -52, 22]];
  C.forEach(function (c) { g += circle(c[0], c[1], c[2], CURL, false, 3); }); C.forEach(function (c) { g += '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + (c[2] - 2) + '" fill="' + CURL + '"/>'; });
  C.forEach(function (c, i) { var r = c[2] * .55; g += '<path d="M' + f(c[0] - r) + ' ' + f(c[1] + 3) + ' a' + f(r) + ' ' + f(r) + ' 0 1 1 ' + f(r * 1.5) + ' ' + f(r * .7) + '" stroke="' + CURLL + '" stroke-width="3.4" fill="none" stroke-linecap="round"/>'; });
  return G(x, y, s, g, o.rot);
}
