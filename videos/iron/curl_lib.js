// ── رسومات الشعر الكيرلي: راس من ورا، خصلة، قطاع، قشور، إيد، جهاز الرطوبة ──
var hsh = hash, GOLD = "#e2b23c", METALD = "#8b939b";
var CORAL = "#cf5f47", CORALD = "#a8452f", WETH = "#4d3a38", WETL = "#a08f98", DRYH = "#7d523a", DRYL = "#b98660", DRYD = "#4a2e20", WATER = "#5f9cc4", WATERL = "#a9d0e6", GEL = "#e0ac3c", BRSK = "#c98d68", BRSD = "#a66d4b";
// خصلة ملولوة رفيعة (خط متموّج بإطار ولمعة)
function curlLock(x0, y0, x1, y1, amp, wl, w, col, hi, t, ph) {
  var len = Math.hypot(x1 - x0, y1 - y0), n = Math.max(6, Math.round(len / (wl / 5))), P = [], H = "";
  for (var i = 0; i <= n; i++) { var q = i / n, a = q * len / wl * 6.283 + ph, sw = Math.sin(t * 1.3 + ph) * 5 * q * q; P.push([lerp(x0, x1, q * q * 0.6 + q * 0.4) + Math.sin(a) * amp * Math.min(1, q * 4) + sw, lerp(y0, y1, q)]); }
  var d = smooth(P);
  if (amp > 1) for (i = 1; i < n; i++) { if (Math.cos((i / n) * len / wl * 6.283 + ph) > 0.55) H += "M" + f(P[i][0] - w * 0.22) + " " + f(P[i][1] - w * 0.3) + " l" + f(w * 0.44) + " " + f(w * 0.45) + " "; } else H = d;
  return P_(d, INK, w + 4) + P_(d, col, w) + (H ? P_(H, hi, amp > 1 ? w * 0.26 : 1.6, ' opacity=".8"') : "");
}
// سحابة شعر هايش: بتترسم مرة واحدة وتتكبر
var CLOUD = (function () {
  var B = "", n = 46; for (var i = 0; i <= n; i++) { var a = i / n * 6.283, r = 178 + 16 * Math.sin(i * 2.7) + 10 * hsh(i % n); B += (i ? "L" : "M") + f(Math.cos(a) * r) + " " + f(Math.sin(a) * r * 0.98) + " "; }
  function st(n0, n1, rmin, rmax, len) { var d = ""; for (var i = n0; i < n1; i++) { var a = hsh(i) * 6.283, r = lerp(rmin, rmax, Math.sqrt(hsh(i + 999))), x = Math.cos(a) * r, y = Math.sin(a) * r, b = a + 1.57 + (hsh(i + 55) - 0.5) * 2.2, l = len * (0.6 + hsh(i + 77) * 0.8), c = (hsh(i + 31) - 0.5) * l * 1.2, ux = Math.cos(b), uy = Math.sin(b); d += "M" + f(x) + " " + f(y) + " q" + f(ux * l * 0.3 - uy * c) + " " + f(uy * l * 0.3 + ux * c) + " " + f(ux * l * 0.6) + " " + f(uy * l * 0.6) + " t" + f(ux * l * 0.4 + uy * c * 0.3) + " " + f(uy * l * 0.4 - ux * c * 0.3) + " "; } return d; }
  function out(n0, n1) { var d = ""; for (var i = n0; i < n1; i++) { var a = i / (n1 - n0) * 6.283 + hsh(i), r = 165, l = 30 + 38 * hsh(i + 5), ux = Math.cos(a), uy = Math.sin(a), c = (hsh(i + 8) - 0.5) * 60; d += "M" + f(ux * r) + " " + f(uy * r) + " q" + f(ux * l * 0.6 - uy * c) + " " + f(uy * l * 0.6 + ux * c) + " " + f(ux * l) + " " + f(uy * l) + " "; } return d; }
  return P_(out(0, 120), INK, 1.8) + '<path d="' + B + 'Z" fill="' + DRYH + '" stroke="none"/>' + P_(st(0, 150, 10, 170, 62), DRYD, 3.2) + P_(st(200, 380, 10, 178, 56), DRYL, 2.6) + P_(st(400, 500, 10, 180, 50), INK, 1.5) + P_(out(500, 590), DRYL, 1.6);
})();
function cloud(x, y, s, t) { return G(x, y, s * (1 + 0.012 * Math.sin(t * 2.2)), CLOUD, Math.sin(t * 0.9) * 1.6); }
// الراس من ورا. o.wet شعر مبلول، o.frizz من 0 لـ1، o.dry كيرلي محدد ناشف، o.straight شعر ناعم
function backHead(x, y, s, t, o) {
  o = o || {}; var fz = clamp(o.frizz || 0), g = "", col = o.dry ? DRYH : o.straight ? "#4b3328" : mix(WETH, DRYH, fz), hi = o.dry ? DRYL : o.straight ? "#94694c" : mix(WETL, DRYL, fz);
  g += shape("M-34 -70 L-36 -8 C-70 14 -150 26 -186 62 C-214 92 -218 200 -222 900 L222 900 C218 200 214 92 186 62 C150 26 70 14 36 -8 L34 -70 Z", BRSK, false, 3);
  g += shape("M-48 -4 C-80 18 -150 28 -186 62 C-214 92 -218 200 -222 900 L222 900 C218 200 214 92 186 62 C150 26 80 18 48 -4 C24 16 -24 16 -48 -4 Z", CORAL, true, 3) + P_("M-48 4 C-24 26 24 26 48 4", CORALD, 3) + P_("M-150 170 C-140 250 -146 330 -150 440 M150 170 C140 250 146 330 150 440", CORALD, 3) + P_("M-90 110 C-60 130 -44 170 -40 210 M90 110 C60 130 44 170 40 210", CORALD, 2.4);
  if (fz > 0.02) g += op(fz * 3, cloud(0, -190, lerp(0.62, o.big || 1.1, ease(fz)), t));
  if (fz < 0.98) {
    var h = shape("M-98 -190 C-104 -330 104 -330 98 -190 C100 -110 60 -70 0 -66 C-60 -70 -100 -110 -98 -190 Z", col, false, 3), st = o.straight, ly = st ? 3 : 4, nn = st ? 13 : 10;
    for (var L0 = 0; L0 < ly; L0++) for (var i = 0; i < nn; i++) {
      var a = ((i + (L0 % 2) * 0.5) / (nn - 0.5) - 0.5) * 2, j = L0 * 20 + i, w0 = 96 * Math.sqrt(1 - Math.pow(0.78 - L0 * 0.26, 2)), sx = a * w0, sy = -190 - 112 * (0.8 - L0 * 0.25) * (1 - a * a * 0.5), spread = st ? 1.02 : 1.42 + fz * 0.5, ex = a * 100 * spread, ey = (st ? 84 : 36) - a * a * (st ? 18 : 62) + hsh(j) * (st ? 6 : 34) + (o.down || 0) * 34 - fz * 60;
      h += curlLock(sx, sy, ex, ey, st ? 0.4 : 9 + fz * 8, 44 + hsh(j + 3) * 12, st ? 15 : 14, col, hi, t, hsh(j + 9) * 6.28);
    }
    g += op(1 - Math.max(0, fz - 0.45) * 2, h);
  }
  if (o.wet && fz < 0.5) for (var q = 0; q < 9; q++) { var p = (t * 0.45 + hsh(q + 3)) % 1, dx = (hsh(q + 40) - 0.5) * 230; g += op(1 - p, dropS(dx, lerp(20, 270, p * p), 0.34, WATER)); }
  return G(x, y, s, g);
}
// خصلة كبيرة ملفوفة شريط. o.wet/o.gel غلاف، o.frizz انفكاك
function bigLock(x, y0, len, w, t, o) {
  o = o || {}; var n = o.n || 6, p = len / n, h = p * 0.74, sl = p * 0.42, back = "", front = "", lines = "", hl = "", fz = clamp(o.frizz || 0), col = mix(DRYH, "#4a3230", o.wet || 0), hiC = mix(DRYL, "#9fb9c9", o.wet || 0), g = "";
  function X(yy) { return x + Math.sin(t * 1.2 + yy * 0.004) * 7 * (yy - y0) / len; }
  for (var i = 0; i < n; i++) {
    var y = y0 + i * p, W = w * (i === n - 1 ? 0.8 : 1), X0 = X(y), l = X0 - W, r = X0 + W, by = y + p, c = 16;
    if (i < n - 1) back += "M" + f(r) + " " + f(y + sl) + " L" + f(r) + " " + f(y + sl + h) + " L" + f(l) + " " + f(by + h * (i === n - 2 ? 0.25 : 0.9)) + " L" + f(l) + " " + f(by) + " Z ";
    if (i === n - 1) front += "M" + f(l) + " " + f(y) + " C" + f(X0 - W * 0.4) + " " + f(y + c) + " " + f(X0 + W * 0.4) + " " + f(y + sl + c) + " " + f(r) + " " + f(y + sl) + " C" + f(r) + " " + f(y + h) + " " + f(X0 + W * 0.2) + " " + f(y + p) + " " + f(X0 + W * 0.7) + " " + f(y + p * 1.25) + " C" + f(X0 - W * 0.3) + " " + f(y + p * 1.2) + " " + f(l) + " " + f(y + h) + " " + f(l) + " " + f(y) + " Z ";
    else front += "M" + f(l) + " " + f(y) + " C" + f(X0 - W * 0.4) + " " + f(y + c) + " " + f(X0 + W * 0.4) + " " + f(y + sl + c) + " " + f(r) + " " + f(y + sl) + " Q" + f(r + 9) + " " + f(y + sl + h / 2) + " " + f(r) + " " + f(y + sl + h) + " C" + f(X0 + W * 0.4) + " " + f(y + sl + h + c) + " " + f(X0 - W * 0.4) + " " + f(y + h + c) + " " + f(l) + " " + f(y + h) + " Q" + f(l - 9) + " " + f(y + h / 2) + " " + f(l) + " " + f(y) + " Z ";
    if (i < n - 1) for (var k = 1; k < 7; k++) { var yy = y + h * k / 7, d = "M" + f(l + 3) + " " + f(yy) + " C" + f(X0 - W * 0.4) + " " + f(yy + c) + " " + f(X0 + W * 0.4) + " " + f(yy + sl + c) + " " + f(r - 3) + " " + f(yy + sl) + " "; if (k === 3 || k === 4) hl += "M" + f(X0 - W * 0.45) + " " + f(yy + c * 0.75 + sl * 0.12) + " Q" + f(X0) + " " + f(yy + sl * 0.5 + c * 0.9) + " " + f(X0 + W * 0.4) + " " + f(yy + sl * 0.82 + c * 0.62) + " "; else lines += d; }
  }
  if (fz < 0.95) {
    var all = back + front, b = "";
    if (o.wet || o.gel) { var cc = o.gel ? GEL : WATER, ka = o.gel || o.wet; b += op(ka, '<path d="' + all + '" fill="none" stroke="' + INK + '" stroke-width="30" stroke-linejoin="round"/><path d="' + all + '" fill="' + cc + '" stroke="' + (o.gel ? "#f0cd7a" : WATERL) + '" stroke-width="25" stroke-linejoin="round"/>'); }
    b += shape(back, mix(col, "#1d1512", 0.55), false, 2.6) + shape(front, col, false, 2.8) + P_(lines, mix(col, "#1d1512", 0.5), 1.5) + P_(hl, hiC, 3.4);
    if (o.wet) b += op(o.wet * 0.38, '<path d="' + front + '" fill="' + WATER + '"/>');
    g += op(1 - Math.max(0, fz - 0.3) * 1.5, b);
  }
  if (fz > 0.02) {
    var D = ["", "", ""]; for (var j = 0; j < 72; j++) { var P = [], ph = hsh(j) * 6.28, fr = 9 + hsh(j + 20) * 12, a0 = (hsh(j + 50) - 0.5) * 2; for (i = 0; i <= 14; i++) { var q = i / 14, sp = w * (0.55 + fz * (0.35 + 1.15 * q)); P.push([x + a0 * sp + Math.sin(q * fr + ph + t * (0.5 + hsh(j) * 0.6)) * (8 + 26 * fz) * Math.min(1, q * 5 + 0.2), y0 + q * len * (0.86 + hsh(j + 70) * 0.18)]); } D[j % 3] += smooth(P) + " "; }
    g += op(fz * 5, P_(D[0], INK, 2.2) + P_(D[1], DRYH, 3.4) + P_(D[2], DRYL, 2.6));
  }
  return g;
}
// قطاع الشعرات: k من 0 (بعيد) لـ1 (حزمة)، wet سمك المية، gel
var XS = [[0, 0], [-190, -170], [30, -215], [205, -120], [-215, 60], [195, 110], [-20, 215]];
function strands7(x, y, s, t, o) {
  var k = o.k || 0, P = XS.map(function (p, i) { var a = i ? (i - 1) / 6 * 6.283 + 0.3 : 0, r = i ? 96 : 0, wob = 5 * (1 - k * 0.6); return [lerp(p[0], Math.cos([0, 3.7, 4.75, 5.8, 2.65, 0.5, 1.57][i]) * r, k) + Math.sin(t * 1.7 + i * 2) * wob, lerp(p[1], Math.sin([0, 3.7, 4.75, 5.8, 2.65, 0.5, 1.57][i]) * r, k) + Math.cos(t * 1.5 + i * 3) * wob]; }), g = "";
  function goo(pad, col, th) { var d = ""; for (var i = 0; i < 7; i++) { d += '<circle cx="' + f(P[i][0]) + '" cy="' + f(P[i][1]) + '" r="' + f(42 + pad) + '" fill="' + col + '"/>'; for (var j = 0; j < i; j++) { var D = Math.hypot(P[i][0] - P[j][0], P[i][1] - P[j][1]), w = th * clamp((190 - D) / 70); if (w > 4) d += '<path d="M' + f(P[i][0]) + ' ' + f(P[i][1]) + ' L' + f(P[j][0]) + ' ' + f(P[j][1]) + '" stroke="' + col + '" stroke-width="' + f(w + (col === INK ? 7 : 0)) + '"/>'; } } return d; }
  if (o.wet > 0.02) g += goo(26 * o.wet + 3.5, INK, 84 * o.wet) + goo(26 * o.wet, WATER, 84 * o.wet);
  if (o.gel > 0.02) g += goo(30 * o.gel + 3.5, INK, 100) + goo(30 * o.gel, GEL, 100);
  P.forEach(function (p, i) { g += circle(p[0], p[1], 42, DRYH, true, 3) + circle(p[0], p[1], 9, DRYD, false, 1.6) + P_("M" + f(p[0] - 26) + " " + f(p[1] - 14) + " Q" + f(p[0] - 16) + " " + f(p[1] - 30) + " " + f(p[0] + 2) + " " + f(p[1] - 31), DRYL, 4); });
  return G(x, y, s, g);
}
// بخار
function steam(x, y, t, k, n, w) { var s = ""; for (var i = 0; i < (n || 5); i++) { var p = (t * 0.5 + hsh(i + 2)) % 1, xx = x + (i / Math.max(1, (n || 5) - 1) - 0.5) * (w || 200), yy = y - p * 170; s += op(k * Math.sin(p * 3.14), P_("M" + f(xx) + " " + f(yy) + " q18 -18 0 -38 t0 -38", "#8fb6cc", 5)); } return s; }
function gauge(x, y, v, txt) { var H = 300; return R(x - 24, y, 48, H, "#f8f2e4", 3, 24) + clipD("M" + (x - 20) + " " + (y + 4) + " h40 v" + (H - 8) + " h-40 Z", R(x - 20, y + 4 + (H - 8) * (1 - v), 40, (H - 8) * v + 2, WATER, 0)) + [0.25, 0.5, 0.75].map(function (q) { return line(x + 24, y + H * q, x + 38, y + H * q, INK, 2.4); }).join("") + T(txt || "مية", x, y + H + 44, 32, BLUE, 900); }
function clockS(x, y, r, a, k) { return pbub(x, y, k == null ? 1 : k, circle(5, 6, r, INK, false, 0) + circle(0, 0, r, "#f8f2e4", false, 3.4) + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(function (i) { var b = i * 0.5236; return line(Math.cos(b) * r * 0.8, Math.sin(b) * r * 0.8, Math.cos(b) * r * 0.9, Math.sin(b) * r * 0.9, INK, 2.6); }).join("") + line(0, 0, Math.sin(a) * r * 0.7, -Math.cos(a) * r * 0.7, ORANGE, 4.5) + line(0, 0, Math.sin(a / 12 + 1) * r * 0.45, -Math.cos(a / 12 + 1) * r * 0.45, INK, 5.5) + circle(0, 0, 5, INK, false, 0)); }
function xMark(x, y, s, k) { k = pop(k); return k <= 0 ? "" : G(x, y, s * k, P_("M-60 -60 L60 60 M60 -60 L-60 60", INK, 27) + P_("M-60 -60 L60 60 M60 -60 L-60 60", ORANGE, 19)); }
// إيد جاية من اليمين. pose: point / flat
function handR(x, y, s, rot, pose) {
  var g = shape("M70 -36 C140 -42 300 -56 620 -62 L620 74 C300 62 140 46 70 40 Z", BRSK, true, 3), pt = pose === "point";
  if (pt) g += tube([[60, 34], [22, 38], [30, 50]], 24, BRSD) + shape("M20 -34 C50 -52 110 -46 120 0 C116 46 60 58 26 44 C6 30 4 -20 20 -34 Z", BRSK, false, 3) + tube([[56, -26], [0, -30], [-74, -26]], 23, BRSK) + tube([[52, 0], [14, -4], [16, 8], [40, 10]], 21, BRSK) + tube([[52, 20], [18, 17], [20, 29], [42, 30]], 20, BRSK) + P_("M-72 -31 L-60 -31", "#f3d9c4", 7) + tube([[84, -28], [52, -44], [26, -46]], 20, BRSK);
  else g += shape("M20 -40 C50 -58 110 -48 120 0 C116 48 60 62 22 46 C4 30 4 -24 20 -40 Z", BRSK, false, 3) + [[-32, -66], [-11, -84], [11, -82], [32, -62]].map(function (q) { return tube([[46, q[0]], [0, q[0] * 1.1], [q[1], q[0] * 1.15 + 6]], 21, BRSK) + P_("M" + q[1] + " " + f(q[0] * 1.15 + 2) + " l9 -2", "#f3d9c4", 7); }).join("") + tube([[88, -34], [50, -62], [10, -68]], 22, BRSK);
  return G(x, y, s, g, rot);
}
// شعرة متكبرة بقشورها. o.lift رفع القشور، o.swell انتفاخ
function shaft(x, y, s, t, o) {
  o = o || {}; var lf = clamp(o.lift || 0), W = 150 * (1 + 0.28 * (o.swell || 0)), g = "", pit = 84, col = o.col || "#b57a55";
  g += R(-W, -720, W * 2, 1440, DRYD, 3, 0);
  for (var r = 8; r >= -8; r--) for (var q = 0; q < 7; q++) { var c = [-3, 3, -2, 2, -1, 1, 0][q] + (r & 1 ? 0.5 : 0); if (c > 3) c = -3.5; var a = c * 0.42, cx = W * Math.sin(a), hw = W * 0.27 * Math.cos(a) + 13, j = (r + 9) * 9 + q, hh = 122 + hsh(j) * 14, up = lf * (0.55 + 0.9 * hsh(j + 5)), rot = -Math.sin(a) * 34 * up + (hsh(j + 2) - 0.5) * 22 * up + Math.sin(t * 3 + j) * 2.4 * lf;
    var y0 = r * pit - 40, hx = hsh(j + 7) * 10, d = "M" + f(-hw) + " 0 L" + f(hw) + " 0 L" + f(hw * 1.03) + " " + f(hh - 16 - hx) + " Q" + f(hw * 0.4) + " " + f(hh + 10) + " 0 " + f(hh) + " Q" + f(-hw * 0.5) + " " + f(hh + 12) + " " + f(-hw * 1.03) + " " + f(hh - 18) + " Z";
    g += G(cx, y0, 1, (up > 0.05 ? '<path d="' + d + '" transform="translate(' + f(-9 * up) + ' ' + f(14 * up) + ')" fill="#2a1a12" opacity=".6"/>' : "") + shape(d, mix(mix(col, "#e0b48e", hsh(j + 11) * 0.45), "#6b452f", Math.abs(c) * 0.12 + lf * 0.12), true, 2.4) + P_("M" + f(-hw * 0.4) + " " + f(hh * 0.62) + " l0 " + f(hh * 0.25) + " M" + f(hw * 0.25) + " " + f(hh * 0.55) + " l0 " + f(hh * 0.3), "#6b452f", 1.6), rot); }
  return G(x, y, s, g, o.rot || 0);
}
// البنت الكيرلي من قدام
function girlF(x, y, s, t, o) {
  o = o || {}; var fz = o.frizz || 0, col = o.wet ? WETH : DRYH, hi = o.wet ? WETL : DRYL, g = "", bl = (t % 3.4) < 0.13 ? 0.1 : 1, i, a;
  if (fz > 0.02) g += op(fz * 2, cloud(0, -20, 0.7 + 0.35 * fz, t));
  else { g += E(0, -40, 122, 116, col, 3); for (i = 0; i < 14; i++) { a = (i / 13 - 0.5) * 2; g += curlLock(a * 104, -60 - 40 * (1 - a * a), a * 168, 140 + 26 * hsh(i) - Math.abs(a) * 26, 10, 46, 16, col, hi, t, hsh(i + 4) * 6); } }
  g += shape("M-30 60 L-30 140 C-90 152 -168 166 -186 236 L-196 420 L196 420 L186 236 C168 166 90 152 30 140 L30 60 Z", BRSK, false, 3) + shape("M-52 142 C-104 156 -168 168 -186 236 L-196 420 L196 420 L186 236 C168 168 104 156 52 142 C30 180 -30 180 -52 142 Z", CORAL, true, 3) + P_("M-28 92 C-12 108 12 108 28 92", BRSD, 6);
  g += shape("M-82 -30 C-84 -110 84 -110 82 -30 C82 40 44 96 0 98 C-44 96 -82 40 -82 -30 Z", BRSK, false, 3);
  g += G(-34, -8, 1, E(0, 0, 16, 13 * bl, "#fff", 2.4) + (bl > 0.5 ? circle((o.look || 0) * 5, 1, 7.5, "#4a2c1c", false, 1.2) + circle((o.look || 0) * 5 + 2, -2, 2.2, "#fff", false, 0) : "") + P_("M-18 -8 Q0 -20 18 -7", INK, 3.4)) + G(34, -8, 1, E(0, 0, 16, 13 * bl, "#fff", 2.4) + (bl > 0.5 ? circle((o.look || 0) * 5, 1, 7.5, "#4a2c1c", false, 1.2) + circle((o.look || 0) * 5 + 2, -2, 2.2, "#fff", false, 0) : "") + P_("M-18 -7 Q0 -20 18 -8", INK, 3.4));
  g += P_("M-54 -34 Q-34 -46 -16 -36 M54 -34 Q34 -46 16 -36", DRYD, 5) + P_("M2 -4 C6 14 14 24 2 28 Q-4 30 -8 26", BRSD, 3) + E(-50, 30, 14, 8, "#e08a74", 0, ' opacity=".55"') + E(50, 30, 14, 8, "#e08a74", 0, ' opacity=".55"');
  g += o.sad ? P_("M-20 64 Q0 48 20 64", "#8c3a30", 4.5) : shape("M-26 46 Q0 58 26 46 Q18 76 0 76 Q-18 76 -26 46 Z", "#fff", false, 2.6) + P_("M-26 46 Q0 58 26 46", "#8c3a30", 4);
  if (fz > 0.02) g += clipD("M-120 -160 L120 -160 L120 -40 Q0 -100 -120 -40 Z", cloud(0, -46, 0.52, t));
  else { for (i = 0; i < 7; i++) { a = (i / 6 - 0.5) * 2; g += curlLock(a * 30, -122, a * 114, -72 + a * a * 190, 8, 40, 15, col, hi, t, i * 1.3); } }
  return G(x, y, s, g);
}
function mirrorG(x, y, inner) { var d = "M" + (x - 210) + " " + y + " a210 270 0 1 0 420 0 a210 270 0 1 0 -420 0 Z"; return E(x + 7, y + 9, 232, 292, INK, 0) + E(x, y, 232, 292, "#b98a4e", 3.4) + E(x, y, 212, 272, "#dfe9ea", 3) + clipD(d, inner) + P_("M" + (x - 160) + " " + (y - 60) + " q10 -90 70 -140 M" + (x - 176) + " " + (y + 10) + " l2 -30", "#fff", 9, ' opacity=".7"'); }
// أنبوبة كريم، فوطة، تيشيرت، مشط
function cream(x, y, s, rot) { return G(x, y, s, shape("M-52 -170 L52 -170 L44 70 L-44 70 Z", "#f8f2e4", true, 3) + R(-54, -186, 108, 20, OLIVE, 2.6, 4) + R(-24, 70, 48, 36, OLIVE, 2.6, 6) + T("كريم", 0, -50, 34, OLIVE, 900) + G(0, 10, 0.9, P_("M-16 -20 q16 12 0 24 t0 24 M8 -20 q16 12 0 24 t0 24", DRYH, 4)), rot); }
function towelS(x, y, s, rot) { return G(x, y, s, shape("M-100 -140 Q0 -164 100 -140 L112 130 Q84 152 56 134 Q28 156 0 136 Q-28 158 -56 136 Q-84 152 -110 130 Z", "#f8f2e4", true, 3.2) + P_("M-101 -84 Q0 -106 102 -84 M-103 -54 Q0 -76 105 -54", CORAL, 11) + P_("M-50 -20 q8 60 -4 120 M10 -26 q-8 60 4 120 M62 -20 q6 60 -4 110", GREY, 2.4), rot); }
function teeS(x, y, s, rot) { return G(x, y, s, shape("M-60 -130 C-40 -104 40 -104 60 -130 L150 -86 L122 -10 L88 -26 L92 140 L-92 140 L-88 -26 L-122 -10 L-150 -86 Z", "#e6edf0", true, 3.2) + P_("M-60 -130 C-40 -94 40 -94 60 -130", BLUE, 4) + P_("M-40 0 q20 50 0 120 M46 -4 q-16 50 0 120", GREY, 2.4) + T("قطن", 0, 50, 44, BLUE, 900), rot); }
function comb(x, y, s, rot) { var d = R(-110, -26, 220, 34, OLIVE, 3, 10); for (var i = 0; i < 13; i++) d += R(-104 + i * 16.4, 8, 9, 62, OLIVE, 2, 4); return G(x, y, s, d, rot); }
// العالم السويسري
function sci(x, y, s, t) {
  var g = shape("M-34 60 L-40 130 C-120 140 -178 170 -190 240 L-200 800 L200 800 L190 240 C178 170 120 140 40 130 L34 60 Z", "#56697c", true, 3) + R(-33, 60, 66, 80, SKINS, 2.8), i, bl = (t % 3) < 0.13 ? 0.1 : 1;
  g += shape("M-40 124 L0 300 L40 124 Q0 150 -40 124 Z", "#f8f2e4", false, 2.6) + shape("M-26 120 Q0 134 26 120 L34 170 Q14 160 8 196 Q0 168 -8 196 Q-14 160 -34 170 Z", "#fff", false, 2.6) + P_("M-44 126 L-70 250 L0 330 L70 250 L44 126", INK, 3) + [360, 410, 460].map(function (yy) { return circle(26, yy, 8, GOLD, false, 2); }).join("") + line(0, 330, 0, 800, INK, 2.6);
  g += E(0, -50, 104, 92, "#efeadd", 3) + shape("M-72 -24 C-74 -104 74 -104 72 -24 C72 46 40 92 0 94 C-40 92 -72 46 -72 -24 Z", SKINB, false, 3);
  for (i = 0; i < 3; i++) g += E(-90, 0 + i * 36, 32, 20, "#efeadd", 2.8) + P_("M-108 " + (i * 36) + " q18 -12 34 0", GREY, 2.2) + E(90, i * 36, 32, 20, "#efeadd", 2.8) + P_("M74 " + (i * 36) + " q18 -12 34 0", GREY, 2.2);
  g += shape("M-84 -40 C-80 -124 80 -124 84 -40 C50 -84 -50 -84 -84 -40 Z", "#efeadd", true, 2.8);
  g += [-28, 28].map(function (ex) { return E(ex, -8, 13, 11 * bl, "#fff", 2.2) + (bl > 0.5 ? circle(ex + 4, -6, 6, "#3a4a58", false, 1) : "") + P_("M" + (ex - 18) + " -30 q18 -10 36 0", GREY, 5); }).join("") + P_("M2 -4 C10 18 18 28 2 32", SKINS, 3.4) + P_("M-20 56 Q2 70 24 54", "#8c3a30", 4);
  return G(x, y, s, g);
}
// جهاز قياس الرطوبة بشعرة: h من 0 (جفاف) لـ1 (رطوبة)
function hygro(x, y, s, t, h) {
  var a = lerp(-0.95, 0.95, h), W = "#a9773f", g = E(0, 372, 190, 18, INK, 0, ' opacity=".18"') + R(-170, 330, 340, 38, W, 3, 6) + R(-150, -360, 26, 692, W, 3, 4) + R(124, -360, 26, 692, W, 3, 4) + R(-170, -384, 340, 32, W, 3, 6);
  g += shape("M-112 252 A150 150 0 0 1 112 252 L84 270 A114 114 0 0 0 -84 270 Z", "#f8f2e4", false, 2.6);
  for (var i = 0; i <= 8; i++) { var b = lerp(-0.8, 0.8, i / 8); g += line(Math.sin(b) * 128, 352 - Math.cos(b) * 128 - 0, Math.sin(b) * 146, 352 - Math.cos(b) * 146, INK, i % 4 ? 2 : 4); }
  g += R(-26, -356, 34, 26, GOLD, 2.6, 4);
  var wy = lerp(10, 92, h); g += P_("M-10 -330 C" + f(-10 + 3 * Math.sin(t * 2)) + " -200 -10 -60 -10 60", INK, 7) + P_("M-10 -330 C" + f(-10 + 3 * Math.sin(t * 2)) + " -200 -10 -60 -10 60", DRYL, 3.6);
  g += line(26, 60, 26, wy + 40, INK, 2.6) + shape("M12 " + f(wy + 40) + " h28 l8 44 h-44 Z", METALD, true, 2.6);
  g += circle(8, 60, 19, GOLD, false, 3) + circle(8, 60, 5, INK, false, 0);
  g += G(0, 330, 1, P_("M0 0 L0 -130", INK, 9) + P_("M0 0 L0 -130", ORANGE, 5) + shape("M-9 -122 L0 -146 L9 -122 Z", ORANGE, false, 1.6), a * 48) + circle(0, 330, 12, GOLD, false, 3);
  return G(x, y, s, g);
}
function cloudW(x, y, s, t) { var g = shape("M-90 30 C-130 30 -130 -26 -88 -26 C-84 -74 -14 -84 4 -46 C40 -72 88 -46 80 -8 C118 -4 114 32 84 32 Z", "#dfe8ec", true, 3); for (var i = 0; i < 6; i++) { var p = (t * 0.8 + hsh(i)) % 1; g += op(1 - p, dropS(-70 + i * 28, 56 + p * 90, 0.36, WATER)); } return G(x, y, s, g); }
