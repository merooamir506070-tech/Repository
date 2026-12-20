
// ══════════════════════════════════════════════════════════════════
// Snake bite first aid — one scene per line (0..23), sketch style, English.
// World 640×1045, camera [x, y, zoom], centre (320, 522).
// Shared drawings: the trail trail() + snake() for lines 0, 2–3, 6, 11; the see-through front body bodyX() for 7, 9;
// the lying lower leg legC() for 14–16, 18.
// New characters: the hiker "hk", the ER doctor "dr", Tim "tim".
// ══════════════════════════════════════════════════════════════════
var SKINB = "#f2c7a6", HAIRC = "#2f2a26", PANTS = "#3d4a5c";
var SAND = "#e6d29f", SANDD = "#cdb47c", ROCK = "#b9ae98", GRASS = "#8fa65a", SNK = "#b58a52", SNKD = "#5e4128", SNKB = "#e3c99a",
    VEN = "#7b3f8f", LYM = "#5aa05a", BLOOD2 = "#c23b35", STICK = "#a87a45", GAUZE = "#fbf8ee", GOLD = "#e0b23c";
var CH = {
  hk:  { sh: "#d98a3a", shD: "#b56f2a", pa: "#6d7a45", paD: "#566134", skin: "#f0c4a0", hair: "#8a5a2b", shoe: "#6b4a2e" },
  dr:  { sh: "#f6f3ea", shD: "#dcd8cc", pa: "#3f5d6e", paD: "#2f4856", skin: "#8d5a3b", hair: "#cfcfcf", shoe: "#222", coat: 1 },
  tim: { sh: "#5d6a78", shD: "#48525e", pa: "#2f3540", paD: "#232831", skin: "#efc8a8", hair: "#b9b9b9", shoe: "#2b2a2a" }
};
function mixC(a, b, k) { k = clamp(k); var pa = [1, 3, 5].map(function (i) { return parseInt(a.substr(i, 2), 16); }), pb = [1, 3, 5].map(function (i) { return parseInt(b.substr(i, 2), 16); });
  return "#" + pa.map(function (v, i) { var c = Math.round(lerp(v, pb[i], k)).toString(16); return c.length < 2 ? "0" + c : c; }).join(""); }

// ══ new heads (side view, face to +x) — overrides the old headR ══
function headR(o, rot) {
  var c = CH[o.who] || CH.hk, sk = c.skin, eo = o.eyes == null ? 1 : o.eyes, g = "";
  g += '<path d="M-10 -7 C-9 -14 -2 -17 4 -16 C10 -15 13 -10 13 -4 L13.5 -1 L16 3 L13.5 4 L13.5 6 C13 7 12.5 8 13 9 C12 11 10 13 6 13 C3 13 1 12 -1 10 C-4 10 -8 8 -10 4 C-12 0 -11 -4 -10 -7 Z" fill="' + sk + '" stroke="' + INK + '" stroke-width="1.5" stroke-linejoin="round"/>';
  g += '<path d="M-3 -2 C-1 -4 2 -3 2 0 C2 3 0 5 -2 4 C-3 3 -4 1 -3 -2 Z" fill="' + sk + '" stroke="' + INK + '" stroke-width="1.1"/>';
  if (eo > 0.5) g += '<path d="M6.5 -3.2 q2.6 -1.6 5 0 q-2.4 1.4 -5 0 Z" fill="#fff" stroke="' + INK + '" stroke-width=".9"/>' + circle(9.6, -3.1, 1.25, "#3a2a20", false, 0);
  else g += '<path d="M6.5 -2.8 q2.6 1.4 5 -0.2" stroke="' + INK + '" stroke-width="1.1" fill="none"/>';
  var browY = o.worry ? -7.5 : -6.5;
  g += '<path d="M6 ' + browY + ' q3 ' + (o.worry ? -2.2 : -1.3) + ' 6.5 ' + (o.worry ? 0.6 : -0.3) + '" stroke="' + (o.who === "dr" ? "#3a3a3a" : c.hair) + '" stroke-width="1.6" fill="none" stroke-linecap="round"/>';
  g += o.mouth ? '<ellipse cx="11.6" cy="7.4" rx="1.6" ry="1.5" fill="#7a3a33" stroke="' + INK + '" stroke-width=".8"/>' : '<path d="M10.5 7 q1.6 0.5 3 -0.2" stroke="#9a5a4a" stroke-width="1.1" fill="none"/>';
  if (o.who === "hk") {   // messy light-brown hair + short full beard
    g += '<path d="M-11 1 C-14 -8 -9 -17 0 -18 C4 -20 9 -18 11 -15 C14 -14 15 -10 13 -8 C10 -10 8 -9 6 -11 C4 -8 1 -9 -1 -7 C-3 -4 -5 -5 -6 -2 C-7 0 -9 1 -11 1 Z" fill="' + c.hair + '" stroke="' + INK + '" stroke-width="1.2" stroke-linejoin="round"/>';
    g += '<path d="M-1 4 C0 9 3 13 7 13.4 C10 13.6 12.6 11.4 13.2 8.6 L13.3 6.4 C11 8.6 8 8.6 6 6.6 C4 6 2 5 -1 4 Z" fill="' + c.hair + '" stroke="' + INK + '" stroke-width=".9" opacity=".95"/>';
  } else if (o.who === "dr") {   // bald, grey goatee
    g += '<path d="M-6 -12 q6 -5 12 -2" stroke="#fff" stroke-width="2" fill="none" opacity=".5" stroke-linecap="round"/>';
    g += '<path d="M8.5 9 C9 12.5 11 13.6 12.8 12 L13 8.6 C11.6 9.4 10 9.4 8.5 9 Z" fill="' + c.hair + '" stroke="' + INK + '" stroke-width=".8"/><path d="M10 5.6 q2 -1 3.4 0" stroke="' + c.hair + '" stroke-width="1.6" fill="none"/>';
  } else {   // tim: short grey hair, glasses
    g += '<path d="M-11 0 C-13 -9 -7 -17 2 -17 C8 -17 12 -14 13 -10 C9 -11 4 -11 1 -9 C-3 -8 -6 -5 -8 -2 Z" fill="' + c.hair + '" stroke="' + INK + '" stroke-width="1.2"/>';
    g += '<circle cx="9.5" cy="-3" r="3.6" fill="none" stroke="' + INK + '" stroke-width="1.2"/><path d="M6 -3.3 L-1 -2" stroke="' + INK + '" stroke-width="1"/>';
  }
  return '<g transform="rotate(' + f(rot) + ')">' + g + '</g>';
}
// ── person with the new colour table (overrides the old person) ──
function person(x, y, s, P, o) {
  o = o || {}; if (!o.who) o.who = "hk"; var c = CH[o.who], J = joints(P), sh = c.sh, pa = c.pa, skin = c.skin, g = "";
  g += limb2(J.S, J.E2, J.W2, 10, 8.5, 7, c.shD) + handR(J.W2, P.fa2, mixC(skin, "#000000", 0.08));
  g += limb2(J.H, J.K2, J.A2, 18, 13, 9, c.paD) + shoeR(J.A2, P.sh2 - 90, c.shoe);
  var ax = dir(P.tr), fw = dir(P.tr + 90), at = function (u, v) { return [J.H[0] + ax[0] * u + fw[0] * v, J.H[1] + ax[1] * u + fw[1] * v]; };
  var BK = [[0, -12], [12, -12], [24, -10], [40, -13], [52, -13], [60, -10]], FR = [[63, 9], [56, 13], [44, 14.5], [30, 12], [16, 11.5], [4, 12], [-3, 8]];
  var tp = BK.concat(FR).map(function (q) { return at(q[0], q[1]); }), d = smoothP(tp.concat([tp[0]])) + " Z";
  g += '<path d="' + d + '" fill="' + sh + '" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/><path d="' + d + '" fill="url(#hatch)" opacity=".35"/>';
  var pd = smoothP([at(8, -12.5), at(0, -12.5), at(-6, -9), at(-6, 9), at(0, 12.5), at(8, 12)]);
  g += '<path d="' + pd + ' Z" fill="' + pa + '" stroke="' + INK + '" stroke-width="2"/>';
  if (o.who === "hk") { var b1 = at(56, -12), b2 = at(20, -16), b3 = at(16, -6), b4 = at(54, -6);   // backpack strap + pack
    g += '<path d="M' + f(b1[0]) + ' ' + f(b1[1]) + ' L' + f(b2[0]) + ' ' + f(b2[1]) + ' L' + f(b3[0]) + ' ' + f(b3[1]) + ' L' + f(b4[0]) + ' ' + f(b4[1]) + ' Z" fill="#3f6f86" stroke="' + INK + '" stroke-width="1.8"/>'; }
  if (c.coat) { var s1 = at(58, 4), s2 = at(40, 12), s3 = at(28, 13); g += '<path d="M' + f(s1[0]) + ' ' + f(s1[1]) + ' Q' + f(s2[0]) + ' ' + f(s2[1]) + ' ' + f(s3[0]) + ' ' + f(s3[1]) + '" stroke="#444" stroke-width="2.2" fill="none"/>' + circle(s3[0], s3[1], 3.4, "#999", false, 1.2) + R(at(42, 6)[0] - 4, at(42, 6)[1] - 2, 8, 6, "#5b7fa3", 1); }
  var n0 = at(60, 1), n1 = add(J.N, P.tr, 2);
  g += '<path d="' + taperPath(n0, n1, 11, 9.5) + '" fill="' + skin + '" stroke="' + INK + '" stroke-width="1.6"/>';
  g += G(J.C[0], J.C[1], 1, headR(o, P.tr + 90 + P.hd));
  g += limb2(J.H, J.K1, J.A1, 19, 13.5, 9.5, pa) + (o.bare ? E(J.A1[0] + 6, J.A1[1], 10, 5, skin, 1.5) : shoeR(J.A1, P.sh1 - 90, c.shoe));
  if (o.splint) { var k1 = J.K1, a1 = J.A1; g += line(k1[0] + 2, k1[1] - 9, a1[0] + 2, a1[1] - 8, STICK, 4) + line(k1[0] + 2, k1[1] + 9, a1[0] + 2, a1[1] + 8, STICK, 4);
    for (var w = 0; w < 3; w++) { var q = [lerp(k1[0], a1[0], 0.15 + w * 0.33), lerp(k1[1], a1[1], 0.15 + w * 0.33)]; g += R(q[0] - 4, q[1] - 12, 8, 24, GAUZE, 1.3, 2); } }
  g += limb2(J.S, J.E1, J.W1, 10.5, 9, 7.2, sh) + handR(J.W1, P.fa1, skin);
  if (o.phone) g += G(J.W1[0] + 4, J.W1[1] - 4, 1, R(-4, -8, 8, 15, "#222", 1.2, 2), P.fa1 + 90);
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s * (o.flip ? -1 : 1)) + ' ' + f(s) + ')">' + g + '</g>';
}
POSE.BACK = { tr: -82, th1: 110, sh1: 92, th2: 70, sh2: 95, ua1: 60, fa1: 20, ua2: 110, fa2: 80, hd: -6 };
POSE.SITR = { tr: -84, th1: -4, sh1: 30, th2: 2, sh2: 70, ua1: 70, fa1: 20, ua2: 100, fa2: 60, hd: 6 };   // sitting on a rock, bitten leg out
POSE.POKE = { tr: -84, th1: 80, sh1: 92, th2: 100, sh2: 90, ua1: 10, fa1: 20, ua2: 90, fa2: 95, hd: 10 };
POSE.SNAP = { tr: -88, th1: 92, sh1: 90, th2: 86, sh2: 90, ua1: -10, fa1: -20, ua2: 90, fa2: 95, hd: 0 };

// ══ the trail: hills, sand, rocks, grass ══
function trail(t, o) {
  o = o || {}; var s = paper(), gy = o.gy || 820;
  s += circle(520, 260, 46, "#f2c14e", false, 2.4);
  for (var i = 0; i < 8; i++) { var a = i / 8 * 6.283 + t * 0.3; s += line(520 + Math.cos(a) * 58, 260 + Math.sin(a) * 58, 520 + Math.cos(a) * 74, 260 + Math.sin(a) * 74, "#e0a43a", 3); }
  for (var c = 0; c < 2; c++) { var cx = wrap(80 + c * 380 + t * 12, -200, 840); s += shape("M" + f(cx) + " 300 c10 -26 44 -26 54 -6 c18 -10 40 4 34 22 h-96 c-12 0 -12 -16 8 -16 Z", "#fbfaf2", false, 1.8); }
  s += shape("M-600 " + f(gy - 60) + " C-200 " + f(gy - 220) + " 40 " + f(gy - 120) + " 200 " + f(gy - 190) + " C380 " + f(gy - 260) + " 560 " + f(gy - 120) + " 1240 " + f(gy - 160) + " L1240 " + f(gy) + " L-600 " + f(gy) + " Z", "#d6c9a8", true, 2);
  s += R(-600, gy, 1840, 700, SAND, 2.4, 0) + '<rect x="-600" y="' + gy + '" width="1840" height="700" fill="url(#soilDots)"/>';
  s += shape("M-40 " + f(gy + 4) + " c20 -40 70 -48 96 -10 Z", ROCK, true, 2) + shape("M560 " + f(gy + 4) + " c14 -60 90 -70 120 -6 Z", ROCK, true, 2);
  for (var j = 0; j < 7; j++) { var x = -60 + j * 120 + hash(j) * 40, sw = Math.sin(t * 2 + j) * 4; s += '<path d="M' + f(x) + ' ' + f(gy + 2) + ' q' + f(-6 + sw) + ' -22 ' + f(-10 + sw) + ' -30 M' + f(x) + ' ' + f(gy + 2) + ' q' + f(sw) + ' -26 ' + f(2 + sw) + ' -36 M' + f(x) + ' ' + f(gy + 2) + ' q' + f(6 + sw) + ' -20 ' + f(12 + sw) + ' -26" stroke="' + OLIVE + '" stroke-width="3" fill="none" stroke-linecap="round"/>'; }
  return s;
}
// ══ the viper: side view, tail on the left, head to the right. (x, y) = ground under the coil. o: {strike 0..1, tongue, open}
function snake(x, y, s, t, o) {
  o = o || {}; var k = ease(o.strike || 0), bob = Math.sin(t * 2.2) * 2;
  var hx = lerp(96, o.endX || 200, k), hy = lerp(-78 + bob, o.endY == null ? -18 : o.endY, k);
  var P = [[-150, -6], [-110, -12], [-70, -4], [-30, -10], [10, -4], [44, -14], [58, -36], [46, -56], [lerp(62, 120, k), lerp(-74, -40, k) + bob], [hx - 18, hy + 2]];
  var g = "", N = 26;
  for (var i = 0; i < N; i++) { var a = along(P, i / N), b = along(P, (i + 1) / N), w = lerp(6, 22, Math.min(1, i / (N * 0.55))) * (i > N - 4 ? 0.85 : 1);
    g += '<path d="M' + f(a[0]) + ' ' + f(a[1]) + ' L' + f(b[0]) + ' ' + f(b[1]) + '" stroke="' + INK + '" stroke-width="' + f(w + 3.4) + '" stroke-linecap="round"/>'; }
  for (var i2 = 0; i2 < N; i2++) { var a2 = along(P, i2 / N), b2 = along(P, (i2 + 1) / N), w2 = lerp(6, 22, Math.min(1, i2 / (N * 0.55))) * (i2 > N - 4 ? 0.85 : 1);
    g += '<path d="M' + f(a2[0]) + ' ' + f(a2[1]) + ' L' + f(b2[0]) + ' ' + f(b2[1]) + '" stroke="' + SNK + '" stroke-width="' + f(w2) + '" stroke-linecap="round"/>'; }
  for (var j = 1; j < 12; j++) { var q = along(P, j / 12.5), r = lerp(3, 7, Math.min(1, j / 7)); g += '<path d="M' + f(q[0]) + ' ' + f(q[1] - r * 1.3) + ' l' + f(r) + ' ' + f(r * 1.3) + ' l' + f(-r) + ' ' + f(r * 1.3) + ' l' + f(-r) + ' ' + f(-r * 1.3) + ' Z" fill="' + SNKD + '" opacity=".85"/>'; }
  // head: wide triangular viper head
  var ang = k > 0.5 ? 20 : -8, op_ = o.open == null ? (k > 0.3 ? 1 : 0) : o.open;
  var hd = shape("M-20 -6 C-12 -16 6 -16 22 -9 C30 -6 32 -1 30 2 C" + f(24 + 4 * op_) + " " + f(5 + 9 * op_) + " 6 " + f(10 + 6 * op_) + " -16 10 C-24 8 -26 -2 -20 -6 Z", SNK, false, 2.2) +
    '<path d="M-14 -10 C0 -14 14 -12 24 -7" stroke="' + SNKD + '" stroke-width="3" fill="none"/>' + circle(12, -5, 3.2, "#f2c14e", false, 1.2) + '<path d="M12 -8 v6" stroke="' + INK + '" stroke-width="1.6"/>' + circle(27, -3, 1, INK, false, 0);
  if (op_ > 0.2) hd += '<path d="M20 ' + f(1 + 2 * op_) + ' l3 ' + f(8 * op_) + ' l2 ' + f(-8 * op_) + ' M10 ' + f(3 + 3 * op_) + ' l2 ' + f(7 * op_) + ' l2 ' + f(-7 * op_) + '" stroke="#fff" stroke-width="1.6" fill="#fff" stroke-linejoin="round"/>';
  if (o.tongue && op_ < 0.2 && Math.sin(t * 7) > 0.2) hd += '<path d="M31 1 l10 1 l5 -4 M41 2 l5 4" stroke="' + BLOOD2 + '" stroke-width="1.8" fill="none" stroke-linecap="round"/>';
  g += G(hx, hy, 1.15, hd, ang);
  return G(x, y, s, g);
}
// snake head (local) in world coordinates
function snakeHead(x, y, s, k) { k = ease(k || 0); return [x + lerp(96, 200, k) * s, y + lerp(-78, -18, k) * s]; }
function stopwatch(x, y, s, t, k, txtv) {
  k = pop(k); if (k <= 0) return ""; var a = t * 360 / 3;
  var g = R(-14, -96, 28, 22, "#9aa3ab", 2, 4) + circle(0, 0, 80, "#fbfaf2", false, 4) + circle(0, 0, 66, "none", false, 1.4);
  for (var i = 0; i < 12; i++) { var aa = i / 12 * 6.283; g += line(Math.cos(aa) * 56, Math.sin(aa) * 56, Math.cos(aa) * 64, Math.sin(aa) * 64, INK, 2.4); }
  g += '<path d="M0 0 L' + f(Math.sin(a * Math.PI / 180) * 54) + ' ' + f(-Math.cos(a * Math.PI / 180) * 54) + '" stroke="' + ORANGE + '" stroke-width="5" stroke-linecap="round"/>' + circle(0, 0, 6, INK, false, 0);
  g += T(txtv || "60s", 0, 40, 28, ORANGE, 900);
  return G(x, y, k * s, g);
}
function ptr(px, py, lx, ly, text, col, k, sz) {
  k = clamp(k); if (k <= 0) return ""; var e = clamp(k * 1.8), ex = lerp(px, lx, e), ey = lerp(py, ly, e);
  return circle(px, py, 5, col || INK, false, 1.4) + line(px, py, ex, ey, INK, 2.2) + (k > 0.45 ? tag(text, lx, ly, (k - 0.45) / 0.4, col || INK, sz || 24) : "");
}
function qMark(x, y, k, t, s) { k = pop(k); return k <= 0 ? "" : G(x, y, k * (s || 1), circle(0, 0, 58, BONE, false, 3) + T("?", 0, 32, 90, ORANGE, 900), Math.sin((t || 0) * 3) * 8); }
function iconCard(x, y, k, inner, crossed, r) { k = pop(k); if (k <= 0) return ""; r = r || 90; var g = circle(0, 0, r, "#fbfaf2", false, 3.4) + inner; if (crossed) g += crossMark(0, 0, r / 45, crossed); return G(x, y, k, g); }
// small icons (centred, ~70 units)
function mouthI() { return shape("M-50 0 C-30 -26 -10 -18 0 -12 C10 -18 30 -26 50 0 C30 28 -30 28 -50 0 Z", "#d0635a", false, 3) + '<path d="M-46 0 C-20 8 20 8 46 0" stroke="' + INK + '" stroke-width="2.4" fill="none"/>' + '<path d="M58 -10 c10 -4 14 4 22 0 M58 10 c10 4 14 -4 22 0" stroke="' + VEN + '" stroke-width="3.4" fill="none" stroke-linecap="round"/>'; }
function ropeI() { return R(-26, -60, 52, 120, "#f0c4a0", 3, 18) + R(-34, -14, 68, 22, "#c9a46a", 2.6, 6) + '<path d="M-34 -8 l68 12 M-34 2 l68 -10" stroke="' + INK + '" stroke-width="1.6"/>' + '<path d="M30 -4 q24 6 18 28 M30 4 q20 16 2 32" stroke="#c9a46a" stroke-width="7" fill="none" stroke-linecap="round"/>'; }
function knifeI() { return shape("M-60 14 L30 -16 C46 -20 58 -16 62 -8 L-50 26 Z", "#cfd5da", false, 2.6) + '<path d="M-40 16 L40 -10" stroke="#fff" stroke-width="3" opacity=".6"/>' + R(-96, 14, 46, 20, "#6b4a2e", 2.4, 6); }
function iceI() { return G(0, 0, 1, shape("M-34 -20 L4 -36 L38 -18 L38 22 L0 38 L-34 22 Z", "#cfe8f3", false, 2.8) + '<path d="M-34 -20 L0 -4 L38 -18 M0 -4 V38" stroke="' + INK + '" stroke-width="2.2" fill="none"/><path d="M-22 -14 l14 6" stroke="#fff" stroke-width="5" stroke-linecap="round"/>', -6); }
function bottleI() { return shape("M-10 -62 H10 V-36 C26 -26 28 -14 28 0 V56 C28 62 22 66 16 66 H-16 C-22 66 -28 62 -28 56 V0 C-28 -14 -26 -26 -10 -36 Z", "#8a6a2e", false, 2.8) + R(-28, 0, 56, 30, "#f3e2b0", 2, 0) + R(-12, -70, 24, 10, "#c4532c", 2, 2); }
function canI() { return R(-26, -50, 52, 100, "#46698a", 2.8, 8) + E(0, -50, 26, 7, "#cfd5da", 2.2) + '<path d="M-6 -24 L8 -24 L-2 0 L10 0 L-10 30 L-4 6 L-14 6 Z" fill="#f2c14e" stroke="' + INK + '" stroke-width="1.6"/>'; }
function phone(x, y, s, inner, rot) { return G(x, y, s, R(-70, -130, 140, 260, "#2b2a2a", 3, 20) + R(-60, -112, 120, 222, "#fbfaf2", 2, 8) + (inner || "") + R(-16, 116, 32, 6, "#666", 0, 3), rot || 0); }
function germ(x, y, r, t, col) { var g = circle(x, y, r, col || "#7aa64a", false, 1.8); for (var i = 0; i < 6; i++) { var a = i / 6 * 6.283 + t; g += line(x + Math.cos(a) * r, y + Math.sin(a) * r, x + Math.cos(a) * (r + 6), y + Math.sin(a) * (r + 6), INK, 1.6); } return g + circle(x - r * 0.3, y - r * 0.2, r * 0.18, INK, false, 0) + circle(x + r * 0.3, y - r * 0.2, r * 0.18, INK, false, 0); }
function antiY(x, y, s, col, rot) { return G(x, y, s, '<path d="M0 18 V0 L-12 -14 M0 0 L12 -14" stroke="' + INK + '" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M0 18 V0 L-12 -14 M0 0 L12 -14" stroke="' + (col || BLUE) + '" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>', rot || 0); }
function venomDot(x, y, r) { return circle(x, y, r || 6, VEN, false, 1.4); }

// ══ see-through front body (origin = pelvis). Bitten ankle = screen-left leg.
// o: {lym (show lymph), blood (fast red lane), v (0..1 venom progress up the lymph), walk (step phase), node glow}
var VP = [[-46, 262], [-46, 200], [-44, 140], [-41, 70], [-38, 12], [-20, -10], [-8, -60], [-8, -120], [-16, -184]];
function bodyX(x, y, s, t, o) {
  o = o || {}; var g = "", sk = "#f3d6bd", lift = o.walk == null ? 0 : Math.max(0, Math.sin(o.walk * Math.PI * 2)) * 14, lift2 = o.walk == null ? 0 : Math.max(0, -Math.sin(o.walk * Math.PI * 2)) * 14;
  var legL = limb2([-38, 6], [-44, 140 - lift], [-46, 262 - lift], 54, 36, 24, sk), legR = limb2([38, 6], [44, 140 - lift2], [46, 262 - lift2], 54, 36, 24, sk);
  g += legL + legR + E(-56, 276 - lift, 24, 11, sk, 2.4) + E(56, 276 - lift2, 24, 11, sk, 2.4);
  g += limb2([-84, -168], [-104, -70], [-112, 30], 30, 24, 18, sk) + limb2([84, -168], [104, -70], [112, 30], 30, 24, 18, sk) + E(-114, 50, 13, 20, sk, 2.2) + E(114, 50, 13, 20, sk, 2.2);
  g += shape("M-16 -206 H16 V-176 H-16 Z", sk, false, 2.2);
  g += shape("M-84 -182 C-40 -192 40 -192 84 -182 C92 -150 80 -90 62 -40 C70 -20 74 0 72 16 C40 26 -40 26 -72 16 C-74 0 -70 -20 -62 -40 C-80 -90 -92 -150 -84 -182 Z", sk, false, 2.6);
  g += shape("M-72 0 C-40 12 40 12 72 0 L74 28 C40 40 -40 40 -74 28 Z", "#6d7a45", true, 2.2);   // shorts band
  g += E(0, -252, 40, 50, sk, 2.6) + '<path d="M-40 -260 C-44 -300 -10 -312 8 -306 C30 -304 46 -290 40 -258 C32 -272 18 -282 -2 -278 C-20 -276 -32 -272 -40 -260 Z" fill="' + CH.hk.hair + '" stroke="' + INK + '" stroke-width="2"/>';
  g += circle(-14, -252, 3.4, INK, false, 0) + circle(14, -252, 3.4, INK, false, 0) + '<path d="M-10 -228 q10 6 20 0" stroke="' + INK + '" stroke-width="2.2" fill="none"/>';
  // ribs + heart (the heart is on the body's left = screen right)
  g += '<path d="M-50 -150 q50 -14 100 0 M-54 -128 q54 -14 108 0 M-54 -106 q54 -14 108 0" stroke="' + INK + '" stroke-width="1.4" fill="none" opacity=".25"/>';
  g += heart(18, -128, 0.9 + 0.08 * Math.max(0, Math.sin(t * 7)), BLOOD2);
  if (o.blood) {   // red lane: aorta down to the leg (fast)
    var BP = [[14, -116], [6, -60], [4, 0], [-30, 20], [-40, 120], [-42, 250]];
    g += '<path d="' + smooth(BP) + '" stroke="' + BLOOD2 + '" stroke-width="6" fill="none" opacity=".75"/>' + flow(BP, t, 6, BLOOD2, 1.1, 4.4);
  }
  if (o.lym) {
    var LV = [VP, [[46, 262], [44, 140], [41, 70], [38, 12], [20, -10], [-8, -60]], [[-112, 40], [-104, -70], [-72, -150]], [[112, 40], [104, -70], [72, -150]]];
    LV.forEach(function (P) { g += '<path d="' + smooth(P) + '" stroke="' + LYM + '" stroke-width="4" fill="none" stroke-dasharray="1 0" opacity=".85"/>'; });
    [[-38, 12], [38, 12], [-72, -150], [72, -150], [-16, -184], [-44, 140], [44, 140]].forEach(function (q, i) { g += E(q[0], q[1], 7, 5, mixC(LYM, "#ffffff", 0.3), 1.6); });
  }
  if (o.v > 0) { var n = 9; for (var i = 0; i < n; i++) { var p = o.v * (1 - i / n * 0.6); if (p > 0) { var q2 = along(VP, clamp(p)); g += venomDot(q2[0] + Math.sin(i * 3) * 3, q2[1], 5.5 - i * 0.25); } } }
  g += circle(-50, 252, 4, BLOOD2, false, 1) + circle(-40, 254, 4, BLOOD2, false, 1);   // bite marks
  return G(x, y, s, g);
}
// ══ the lower leg lying flat, knee on the left, toes up on the right. o: {swell, splint, cut, rope, dark, venom, bite}
var LEGP = "M20 470 C160 452 300 474 410 490 C440 470 446 404 470 384 C490 368 520 370 526 392 C532 430 524 472 514 520 C508 570 484 602 444 604 C404 608 380 598 360 594 C260 608 140 622 20 610 Z";
function legC(t, o) {
  o = o || {}; var g = "", sw = 1 + 0.16 * (o.swell || 0), dk = o.dark || 0;
  var body = shape(LEGP, mixC("#f0c4a0", "#7b4a6a", dk * 0.6), false, 3) + '<path d="' + LEGP + '" fill="url(#hatch)" opacity=".35"/>' +
    '<path d="M60 600 C160 612 260 602 350 590" stroke="#d9a184" stroke-width="10" fill="none" opacity=".4"/>';
  g += '<g transform="translate(400 540) scale(1 ' + f(sw) + ') translate(-400 -540)">' + body;
  if (o.venom > 0) g += '<ellipse cx="404" cy="540" rx="' + f(20 + 80 * o.venom) + '" ry="' + f(14 + 34 * o.venom) + '" fill="' + VEN + '" opacity=".45" filter="url(#soft2)"/>';
  if (o.bite !== 0) g += circle(390, 536, 6, "#7a1e1e", false, 1.4) + circle(418, 536, 6, "#7a1e1e", false, 1.4) + '<path d="M390 542 q2 10 -1 16 M418 542 q1 8 -1 12" stroke="' + BLOOD2 + '" stroke-width="3" fill="none" stroke-linecap="round"/>';
  if (o.cut > 0) g += '<path d="M380 520 L' + f(380 + 50 * o.cut) + ' ' + f(520 + 34 * o.cut) + '" stroke="#7a1e1e" stroke-width="5" stroke-linecap="round"/>' + op(o.cut, '<path d="M400 560 q4 30 -2 50 M416 566 q2 20 -1 34" stroke="' + BLOOD2 + '" stroke-width="6" fill="none" stroke-linecap="round"/>');
  g += '</g>';
  if (o.rope > 0) { var rx = 200; g += op(o.rope, R(rx - 16, 448, 32, 176, "#c9a46a", 2.6, 8) + '<path d="M' + (rx - 16) + ' 470 l32 18 M' + (rx - 16) + ' 510 l32 18 M' + (rx - 16) + ' 550 l32 18 M' + (rx - 16) + ' 590 l32 18" stroke="' + INK + '" stroke-width="1.6"/>' + '<path d="M' + (rx + 10) + ' 448 q30 -40 10 -70 M' + (rx - 4) + ' 448 q-20 -40 6 -64" stroke="#c9a46a" stroke-width="9" fill="none" stroke-linecap="round"/>'); }
  if (o.splint > 0) { var k = ease(o.splint); g += op(k, R(30, 430, 470, 18, STICK, 2.4, 6) + R(30, 618, 470, 18, STICK, 2.4, 6)); for (var w = 0; w < 4; w++) g += op(clamp(o.splint * 4 - w), R(70 + w * 110, 424, 36, 218, GAUZE, 2.2, 6) + '<path d="M' + (74 + w * 110) + ' 440 l28 14 M' + (74 + w * 110) + ' 600 l28 14" stroke="' + INK + '" stroke-width="1.2" opacity=".4"/>'); }
  return g;
}
// ══ hand from the top with a ring and a watch (line 10). off 0..1 = taken off; sw = swelling
function handTop(x, y, s, t, o) {
  o = o || {}; var sk = "#f0c4a0", sw = 1 + 0.12 * (o.sw || 0), g = "";
  g += shape("M-70 260 L-50 40 L50 40 L70 260 Z", sk, false, 3);
  var hand = shape("M-62 40 C-70 -10 -66 -50 -56 -70 L56 -70 C66 -50 70 -10 62 40 Z", sk, false, 3);
  [[-46, -70, 24, 90], [-16, -70, 26, 110], [16, -70, 26, 104], [44, -60, 22, 80]].forEach(function (q) { hand += R(q[0] - q[2] / 2, q[1] - q[3], q[2], q[3] + 20, sk, 2.6, 12) + E(q[0], q[1] - q[3] + 10, q[2] * 0.32, q[2] * 0.38, "#f6d9cb", 1.4); });
  hand += shape("M-58 0 C-90 -10 -110 -40 -104 -60 C-98 -70 -86 -66 -80 -54 C-74 -40 -66 -30 -56 -26 Z", sk, false, 2.6);
  g += G(0, 0, 1, '<g transform="scale(' + f(sw) + ' ' + f(sw) + ')">' + hand + '</g>');
  var off = ease(o.off || 0);
  g += G(16 + 60 * off, -130 - 120 * off, 1, R(-17, -8, 34, 16, GOLD, 2.4, 6) + '<path d="M-10 -4 h12" stroke="#fff" stroke-width="2.4"/>', 30 * off);   // ring on the middle finger
  g += G(140 * off, 100 + 30 * off, 1, R(-60, -18, 120, 36, "#3b3f46", 2.4, 8) + circle(0, 0, 30, "#fbfaf2", false, 3) + line(0, 0, 0, -18, INK, 2.4) + line(0, 0, 12, 4, INK, 2.4), 40 * off);
  return G(x, y, s, g);
}
function ambulance(x, y, s, t) {
  var g = R(-160, -110, 220, 120, "#fbfaf2", 3, 10) + R(60, -80, 90, 90, "#fbfaf2", 3, 10) + R(84, -68, 52, 40, "#cfe3e8", 2.2, 4) + R(-160, -40, 310, 18, BLOOD2, 2, 0);
  g += R(-80, -96, 22, 60, BLOOD2, 0, 2) + R(-99, -77, 60, 22, BLOOD2, 0, 2);
  var on = Math.sin(t * 12) > 0; g += R(-40, -130, 40, 20, on ? BLOOD2 : "#8aa", 2, 6) + R(0, -130, 40, 20, on ? "#8aa" : "#3d7bd0", 2, 6);
  if (on) g += op(0.4, circle(-20, -120, 50, BLOOD2, false, 0)); else g += op(0.4, circle(20, -120, 50, "#3d7bd0", false, 0));
  [-100, 100].forEach(function (wx) { g += circle(wx, 14, 30, "#2b2a2a", false, 3) + circle(wx, 14, 12, "#aaa", false, 2) + G(wx, 14, 1, line(-10, 0, 10, 0, INK, 3), t * 600); });
  return G(x, y, s, g);
}
function horse(x, y, s, t) {
  var c = "#9b6a40", g = "", tl = Math.sin(t * 3) * 10;
  g += '<path d="M-120 -60 C-150 -40 -160 0 -150 ' + f(30 + tl) + '" stroke="#4a3220" stroke-width="16" fill="none" stroke-linecap="round"/>';
  [[-100, 0], [-70, 0], [70, 0], [100, 0]].forEach(function (q, i) { g += R(q[0] - 10, -20, 20, 130, i % 2 ? c : "#87592f", 2.4, 6) + R(q[0] - 12, 100, 24, 14, "#3a2a20", 2, 3); });
  g += shape("M-130 -60 C-130 -110 -80 -120 0 -116 C60 -116 110 -110 120 -80 C132 -40 120 0 90 6 C30 14 -60 14 -110 6 C-130 0 -134 -30 -130 -60 Z", c, true, 3);
  g += shape("M90 -100 C110 -150 130 -190 150 -210 L200 -170 C206 -160 204 -150 196 -146 L160 -140 C150 -110 136 -80 120 -70 Z", c, false, 3);
  g += '<path d="M100 -110 C112 -150 132 -186 150 -206" stroke="#4a3220" stroke-width="10" fill="none" stroke-linecap="round"/>' + circle(170, -184, 3.6, INK, false, 0) + shape("M150 -210 l4 -22 l12 18 Z", c, false, 2);
  return G(x, y, s, g);
}
function syringe(x, y, s, k, rot) { var g = R(-60, -12, 100, 24, "#e9f2f5", 2.4, 4) + R(-60, -12, 30 + 60 * (1 - k), 24, VEN, 0, 3) + R(-80, -20, 20, 40, "#9aa3ab", 2, 4) + R(-110, -4, 30, 8, "#9aa3ab", 2, 2) + line(40, 0, 80, 0, INK, 3); return G(x, y, s, g, rot || 0); }
function vial(x, y, s, label, fill) { return G(x, y, s, R(-40, -90, 80, 160, "#e9f2f5", 3, 10) + R(-40, -20, 80, 90, fill || "#f2e3a0", 0, 0) + R(-40, -90, 80, 160, "none", 3, 10) + R(-46, -110, 92, 28, BLUE, 2.6, 6) + R(-36, 0, 72, 40, "#fbfaf2", 2, 4) + T(label || "", 0, 26, label && label.length > 6 ? 12 : 15, INK, 900)); }
function mouse(x, y, s, t, ok) { var g = '<path d="M-40 6 C-70 10 -80 -10 -96 -4" stroke="#c99" stroke-width="3" fill="none"/>' + E(0, 0, 44, 26, "#b8b8b8", 2.6) + circle(30, -22, 12, "#d9b0b0", false, 2) + E(42, 4, 16, 14, "#b8b8b8", 2.2) + circle(46, 0, 2.6, INK, false, 0) + circle(58, 6, 3, "#e08a8a", false, 1); return G(x, y + Math.sin(t * 6) * 2, s, g); }
function worldMap(t, k) {
  var g = R(40, 360, 560, 320, "#cfe3e8", 2.6, 16), L_ = "#d8c48f";
  g += shape("M90 420 C120 390 200 392 220 420 C240 450 210 480 196 500 C190 540 170 560 150 520 C130 490 90 470 90 420 Z", L_, true, 2);   // N. America
  g += shape("M190 540 C220 530 240 560 236 600 C230 640 210 660 200 640 C192 610 180 570 190 540 Z", L_, true, 2);   // S. America
  g += shape("M300 420 C320 404 360 404 372 420 C376 436 352 446 330 444 C310 444 296 434 300 420 Z", L_, true, 2);   // Europe
  g += shape("M310 460 C340 450 380 456 392 490 C400 530 380 580 356 600 C340 580 330 540 316 520 C300 500 296 476 310 460 Z", L_, true, 2);   // Africa
  g += shape("M380 410 C430 390 520 396 560 420 C576 450 540 470 510 476 C490 500 470 520 450 500 C430 480 400 470 384 450 Z", L_, true, 2);   // Asia
  g += shape("M500 580 C530 568 566 576 566 600 C560 620 520 624 504 610 C496 600 496 590 500 580 Z", L_, true, 2);   // Australia
  [[440, 492, 1], [460, 480, 0.9], [350, 520, 1], [340, 550, 0.8], [370, 500, 0.8], [210, 580, 0.6], [180, 470, 0.4], [520, 600, 0.4], [480, 470, 0.7]].forEach(function (q, i) {
    var p = 0.6 + 0.4 * Math.sin(t * 4 + i); g += op(clamp(k * 2 - i * 0.12), circle(q[0], q[1], 8 * q[2] * (1 + 0.4 * p), BLOOD2, false, 1.4) + '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="' + f(16 * q[2] * (1 + p)) + '" fill="none" stroke="' + BLOOD2 + '" stroke-width="2" opacity="' + f(1 - p) + '"/>');
  });
  return g;
}
function fmtN(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ","); }

// ══════════════ scenes ══════════════
var HX = 180, GY = 820;   // hiker on the trail
// 0: the hiker walks, the viper strikes his ankle, a 60-second stopwatch
shot(0, camMove([300, 600, 1.05], [330, 620, 1.2]), function (u, d, t) {
  var hit = 1.5, walk = u < hit ? u : hit, PH0 = lerpPose(POSE.STAND, POSE.WALK, 0.5 + 0.5 * Math.sin(hit * 6)), P = u < hit ? lerpPose(POSE.STAND, POSE.WALK, 0.5 + 0.5 * Math.sin(u * 6)) : lerpPose(PH0, POSE.BACK, ease((u - hit - 0.6) / 0.4));
  var px = HX + 40 * walk, s = trail(t) + person(px, GY - 252, 2.6, P, { who: "hk", worry: u > hit, mouth: u > hit });
  var PH = lerpPose(POSE.STAND, POSE.WALK, 0.5 + 0.5 * Math.sin(hit * 6)), akH = jw(HX + 40 * hit, GY - 252, 2.6, PH, "A1"), SX = akH[0] + 268;
  var sk0 = u < hit - 0.3 ? 0 : u < hit ? (u - (hit - 0.3)) / 0.3 : u < hit + 0.6 ? 1 : Math.max(0, 1 - (u - hit - 0.6) / 0.5);
  s += flipX(SX, GY, snake(0, 0, 1.3, t, { strike: sk0, tongue: 1, endY: -66 }));
  var ak = jw(px, GY - 252, 2.6, P, "A1");
  s += op(u > hit ? 1 : 0, impactS(akH[0] + 4, akH[1] - 70, clamp((u - hit) / 0.4)));
  s += stopwatch(470, 360, 1, t, (u - 2.0) / 0.4, "60s");
  return s;
});
function impactS(x, y, k) { if (k <= 0) return ""; var s = ""; for (var i = 0; i < 9; i++) { var a = i / 9 * 6.283, r0 = 16 + 26 * k, r1 = r0 + 26; s += line(x + Math.cos(a) * r0, y + Math.sin(a) * r0, x + Math.cos(a) * r1, y + Math.sin(a) * r1, ORANGE, 4); } return op(1 - k * 0.6, s); }
// 1: three choices: suck? tie? none?
shot(1, camPush(320, 560, 1, 1.06), function (u, d, t) {
  var s = paper();
  s += iconCard(170, 400, (u - 0.1) / 0.4, G(-14, 0, 0.9, mouthI())) + tag("SUCK?", 170, 530, (u - 0.3) / 0.4, ORANGE, 30);
  s += iconCard(470, 400, (u - 1.2) / 0.4, ropeI()) + tag("TIE IT?", 470, 530, (u - 1.4) / 0.4, ORANGE, 30);
  s += qMark(320, 720, (u - 2.2) / 0.4, t, 1.3) + tag("or NONE?", 320, 860, (u - 2.4) / 0.4, BLUE, 32);
  return s;
});
// 2: step back, the strike range = half its body length
shot(2, camMove([290, 640, 1.0], [300, 650, 1.06]), function (u, d, t) {
  var k = ease(u / 1.4), px = 240 - 120 * k, P = lerpPose(POSE.BACK, POSE.STAND, k);
  var s = trail(t) + person(px, GY - 252, 2.6, P, { who: "hk", worry: 1 }) + flipX(470, GY, snake(0, 0, 1.3, t, { tongue: 1 }));
  var r = ease((u - 1.2) / 0.8);
  s += op(r, '<path d="M' + f(345 - 127) + ' ' + (GY + 50) + ' H 345" stroke="' + ORANGE + '" stroke-width="4" stroke-dasharray="12 8"/>' + line(218, GY + 30, 218, GY + 70, ORANGE, 4));
  s += op(r, '<path d="M218 ' + (GY + 50) + ' A127 127 0 0 1 472 ' + (GY + 50) + '" stroke="' + ORANGE + '" stroke-width="2" fill="' + ORANGE + '" fill-opacity=".08" transform="translate(0 0)"/>');
  s += tag("½ BODY LENGTH", 400, GY + 120, (u - 1.8) / 0.4, ORANGE, 28) + tag("SAFE", 110, 420, (u - 2.6) / 0.4, OLIVE, 30);
  return s;
});
// 3: trying to kill it with a stick → bitten twice
shot(3, camMove([350, 640, 1.1], [380, 640, 1.2]), function (u, d, t) {
  var poke = ease(u / 0.9), P = lerpPose(POSE.STAND, POSE.POKE, poke), px = 230;
  var s = trail(t) + person(px, GY - 252, 2.6, P, { who: "hk", worry: u > 1.3, mouth: u > 1.3 });
  var w = jw(px, GY - 252, 2.6, P, "W1"); s += line(w[0], w[1], w[0] + 150 * poke, w[1] + 80 * poke, STICK, 8);
  var sk = u > 1.0 && u < 1.6 ? (u - 1.0) / 0.3 : u >= 1.6 ? Math.max(0, 1 - (u - 1.6) / 0.4) : 0;
  s += flipX(520, GY, snake(0, 0, 1.3, t, { strike: Math.min(1, sk), tongue: 1, endY: -40 }));
  s += crossMark(480, 330, 1.2, (u - 1.6) / 0.4) + tag("BITTEN TWICE", 470, 440, (u - 1.9) / 0.4, ORANGE, 32);
  return s;
});
// 4: a photo from a safe distance → doctors choose the antivenom
shot(4, camPush(320, 560, 1, 1.06), function (u, d, t) {
  var s = trail(t, { gy: 900 }) + snake(330, 900, 1.6, t, { tongue: 1 });
  var flash = u > 1.2 && u < 1.5 ? 1 - (u - 1.2) / 0.3 : 0;
  var scr = clipD("M-60 -112 H60 V110 H-60 Z", R(-60, -112, 120, 222, SAND, 0, 0) + G(-20, 50, 0.45, snake(0, 0, 1, t, {})) + (u > 1.3 ? '<path d="M-50 -100 h20 M-50 -100 v20 M50 -100 h-20 M50 -100 v20 M-50 100 h20 M-50 100 v-20 M50 100 h-20 M50 100 v-20" stroke="#fff" stroke-width="3"/>' : ""));
  s += phone(470, 520, 1.1, scr, -6) + op(flash, '<rect x="-600" y="-600" width="1840" height="2000" fill="#fff"/>');
  s += op(ease((u - 2.2) / 0.5), arrow(450, 700, 450, 770, BLUE, 4)) + tag("→ RIGHT ANTIVENOM", 250, 390, (u - 2.6) / 0.4, BLUE, 26);
  return s;
});
// 5: call emergency services
shot(5, camPush(320, 560, 1, 1.08), function (u, d, t) {
  var ring_ = Math.sin(t * 30) * 3 * (u > 0.4 ? 1 : 0);
  var scr = T("CALLING", 0, -50, 20, GREY, 800) + T("911 / 112", 0, 0, 26, INK, 900) + circle(0, 70, 26, "#5aa05a", false, 2) + '<path d="M-10 64 q10 18 20 0" stroke="#fff" stroke-width="5" fill="none"/>';
  var s = paper() + phone(320 + ring_, 560, 1.6, scr);
  for (var i = 0; i < 3; i++) { var p = (t * 0.8 + i / 3) % 1; s += op(1 - p, '<path d="M' + f(470 + p * 60) + ' ' + f(420 - p * 30) + ' a' + f(60 + p * 60) + ' ' + f(60 + p * 60) + ' 0 0 1 0 ' + f(120 + p * 120) + '" stroke="' + ORANGE + '" stroke-width="4" fill="none"/>'); }
  s += tag("EVEN IF IT BARELY HURTS", 320, 900, (u - 1.6) / 0.4, ORANGE, 26);
  return s;
});
// 6: sit down, stay still and calm
shot(6, camMove([320, 620, 1.1], [300, 640, 1.25]), function (u, d, t) {
  var s = trail(t) + shape("M60 " + GY + " C60 760 120 730 200 730 C280 730 320 770 320 " + GY + " Z", ROCK, true, 2.6);
  s += person(200, 726, 2.6, POSE.SITR, { who: "hk", eyes: Math.sin(t * 1.3) > 0.9 ? 0 : 1 });
  for (var i = 0; i < 3; i++) { var p = (t * 0.35 + i / 3) % 1; s += '<circle cx="230" cy="600" r="' + f(80 + p * 220) + '" fill="none" stroke="' + BLUE + '" stroke-width="3" opacity="' + f((1 - p) * 0.6) + '"/>'; }
  s += tag("STAY STILL", 450, 360, (u - 1.0) / 0.4, ORANGE, 32) + tag("STAY CALM", 450, 450, (u - 2.0) / 0.4, BLUE, 32);
  return s;
});
// 7: lymph vs blood — venom creeps in the lymph
shot(7, camMove([320, 560, 0.95], [300, 600, 1.05]), function (u, d, t) {
  var s = paper() + bodyX(320, 560, 1.15, t, { blood: u < 2.2, lym: u > 1.6, v: 0.04 + 0.1 * ease((u - 2) / 2.4) });
  s += op(u < 2.2 ? 1 : 0.25, tag("blood = FAST", 520, 300, (u - 0.6) / 0.4, BLOOD2, 22));
  s += ptr(325, 810, 430, 900, "lymphatic system", OLIVE, ease((u - 2.4) / 0.8), 24);
  s += tag("SLOW", 130, 760, (u - 3.2) / 0.4, VEN, 26);
  return s;
});
// 8: the calf muscle squeezes the lymph vessel — lymph only moves with the muscle
shot(8, camPush(320, 560, 1, 1.05), function (u, d, t) {
  var sp = 1.1, ph = (u * sp) % 1, n = Math.floor(u * sp), sq = ph < 0.5 ? Math.sin(ph / 0.5 * Math.PI) : 0, disp = n * 70 + (ph < 0.5 ? ease(ph / 0.5) * 70 : 70);
  var s = paper() + R(30, 380, 580, 360, "#f3d6bd", 3, 20) + '<rect x="30" y="380" width="580" height="360" rx="20" fill="url(#hatch)" opacity=".4"/>';
  s += E(320, 610, 240, 70 * (1 + 0.3 * sq), "#c46a5a", 3) + '<path d="M100 600 C220 ' + f(590 - 20 * sq) + ' 420 ' + f(590 - 20 * sq) + ' 540 600 M110 630 C220 ' + f(640 + 20 * sq) + ' 420 ' + f(640 + 20 * sq) + ' 530 630" stroke="' + INK + '" stroke-width="1.4" fill="none" opacity=".4"/>';
  var ty = 500 - 26 * sq, w = 34 - 12 * sq;
  s += '<path d="M30 500 C200 500 200 ' + f(ty) + ' 320 ' + f(ty) + ' C440 ' + f(ty) + ' 440 500 610 500" stroke="' + INK + '" stroke-width="' + f(w + 4) + '" fill="none"/><path d="M30 500 C200 500 200 ' + f(ty) + ' 320 ' + f(ty) + ' C440 ' + f(ty) + ' 440 500 610 500" stroke="' + mixC(LYM, "#ffffff", 0.45) + '" stroke-width="' + f(w) + '" fill="none"/>';
  for (var v = 0; v < 4; v++) { var vx = 110 + v * 140; s += '<path d="M' + vx + ' ' + (490) + ' l14 10 l-14 10" stroke="' + INK + '" stroke-width="2.4" fill="none"/>'; }
  for (var i = 0; i < 8; i++) { var x = wrap(40 + i * 80 + disp, 40, 600); s += venomDot(x, 500 - (x > 200 && x < 440 ? 26 * sq * Math.sin((x - 200) / 240 * Math.PI) : 0), 6); }
  s += ptr(560, 500, 480, 330, "lymph vessel", OLIVE, ease((u - 0.5) / 0.6), 22) + tag("MUSCLE", 200, 820, (u - 0.4) / 0.4, ORANGE, 28) + tag(sq > 0.1 ? "SQUEEZE → MOVES" : "RELAX → STOPS", 320, 240, (u - 0.8) / 0.4, sq > 0.1 ? ORANGE : BLUE, 26);
  return s;
});
// 9: every step pumps the venom deeper
shot(9, camMove([320, 560, 0.95], [300, 520, 1.05]), function (u, d, t) {
  var sp = 1.4, steps = u * sp, v = 0.08 + 0.85 * clamp((Math.floor(steps) + ease(steps % 1)) / (sp * d));
  var s = paper() + bodyX(320, 540, 1.1, t, { lym: 1, v: v, walk: steps / 2 });
  s += tag("STEP " + Math.min(9, Math.floor(steps) + 1), 520, 860, 1, ORANGE, 26);
  var q = along(VP, clamp(v)); s += ring(320 + q[0] * 1.1, 540 + q[1] * 1.1, 34, t, 1);
  s += tag("DEEPER", 120, 300, (u - 1.6) / 0.4, VEN, 28);
  return s;
});
// 10: take off rings, watch, tight shoes — it swells fast
shot(10, camPush(320, 560, 1, 1.05), function (u, d, t) {
  var off = ease((u - 0.3) / 1.0), sw = ease((u - 1.8) / 1.4);
  var s = paper() + handTop(250, 600, 1.15, t, { off: off, sw: sw });
  s += op(off, G(520 + 40 * off, 820 - 120 * off, 1, shapeBoot(), 30 * off));
  s += op(ease((u - 1.8) / 0.6), arrows(t, 120, 520, 40, 520, 3, ORANGE, 80) + arrows(t, 380, 520, 460, 520, 3, ORANGE, 80));
  s += tag("SWELLS FAST", 320, 280, (u - 2.4) / 0.4, ORANGE, 30);
  return s;
});
function shapeBoot() { return shape("M-40 -60 L10 -60 L14 10 C40 14 66 24 70 40 L70 56 L-44 56 Z", "#6b4a2e", true, 2.6) + R(-46, 50, 120, 12, "#3a2a20", 2, 3) + '<path d="M-20 -40 l26 0 M-20 -24 l26 0 M-20 -8 l26 0" stroke="#e8d9b0" stroke-width="3"/>'; }
// 11: lying down, leg splinted, at about heart level
shot(11, camMove([370, 660, 0.98], [370, 660, 1.02]), function (u, d, t) {
  var s = trail(t), P = POSE.LIE, px = 380, py = GY - 40;
  s += person(px, py, 2.6, P, { who: "hk", splint: ease((u - 0.6) / 0.8) > 0.5, bare: 1 });
  var hrt = jw(px, py, 2.6, P, "S"), k = ease((u - 2.0) / 0.8);
  s += op(k, '<path d="M60 ' + f(hrt[1] + 10) + ' H600" stroke="' + ORANGE + '" stroke-width="3.4" stroke-dasharray="12 8"/>') + op(k, heart(hrt[0] - 30, hrt[1] - 20, 1, BLOOD2));
  s += tag("SPLINT", 160, 560, (u - 1.0) / 0.4, OLIVE, 28) + tag("HEART LEVEL", 440, 560, (u - 2.6) / 0.4, ORANGE, 28);
  return s;
});
// 12: note the time of the bite
shot(12, camPush(320, 560, 1, 1.06), function (u, d, t) {
  var s = paper() + G(200, 460, 1, circle(0, 0, 120, "#fbfaf2", false, 4) + T("3", 90, 10, 28, INK, 800) + T("12", 0, -84, 28, INK, 800) + T("6", 0, 104, 28, INK, 800) + T("9", -90, 10, 28, INK, 800) +
    line(0, 0, Math.cos(t * 0.6) * 60, Math.sin(t * 0.6) * 60, INK, 6) + line(0, 0, Math.cos(t * 4) * 92, Math.sin(t * 4) * 92, ORANGE, 3) + circle(0, 0, 6, INK, false, 0));
  var w = clamp((u - 0.6) / 1.4);
  s += G(430, 640, 1, R(-120, -160, 240, 320, "#fbfaf2", 3, 10) + '<path d="M-90 -100 H90 M-90 -40 H90 M-90 20 H90 M-90 80 H90" stroke="#cfd5da" stroke-width="2"/>' + clipD("M-100 -150 H" + f(-100 + 200 * w) + " V150 H-100 Z", T("BITE:", -90, -50, 30, INK, 900, "start") + T("3:42 PM", -90, 10, 36, ORANGE, 900, "start")), -4);
  s += tag("DOCTORS WILL ASK", 320, 900, (u - 1.8) / 0.4, BLUE, 26);
  return s;
});
// 13: what NOT to do
shot(13, camPush(320, 540, 1, 1.05), function (u, d, t) {
  var k = clamp(u / 0.5), y = lerp(-200, 520, k < 1 ? k * k : 1) + (k >= 1 ? Math.sin((u - 0.5) * 10) * 8 * Math.exp(-(u - 0.5) * 3) : 0);
  var s = paper() + line(200, -100, 200, y - 90, INK, 4) + line(440, -100, 440, y - 90, INK, 4);
  s += G(320, y, 1, R(-200, -90, 400, 180, BLOOD2, 4, 18) + R(-186, -76, 372, 152, "none", 0, 12, ' stroke="#fff" stroke-width="3"') + T("DON'T", 0, 32, 92, "#fff", 900));
  return s;
});
// 14: don't cut the wound
shot(14, camMove([320, 540, 1.0], [360, 540, 1.1]), function (u, d, t) {
  var c = ease((u - 0.3) / 0.8), s = paper() + legC(t, { cut: c });
  s += G(lerp(560, 450, c), lerp(330, 470, c), 1, knifeI(), -30);
  s += crossMark(320, 320, 1.5, (u - 1.2) / 0.4) + tag("BLEEDING", 170, 760, (u - 1.8) / 0.4, BLOOD2, 26) + tag("INFECTION", 470, 760, (u - 2.4) / 0.4, OLIVE, 26);
  return s;
});
// 15: don't suck the venom
shot(15, camMove([320, 560, 1.0], [340, 560, 1.06]), function (u, d, t) {
  var s = paper() + legC(t, { venom: 0.5 });
  s += G(404, 420 + Math.sin(t * 8) * 4, 1.1, mouthI().replace(/<path d="M58[^>]*>/, ""));
  var g = ease((u - 1.6) / 0.6); for (var i = 0; i < 5; i++) s += op(g, germ(330 + i * 36, 470 + (i % 2) * 20 + Math.sin(t * 3 + i) * 6, 11, t + i));
  s += crossMark(320, 290, 1.4, (u - 2.0) / 0.4) + tag("CAN'T PULL IT OUT", 320, 760, (u - 0.8) / 0.4, ORANGE, 26) + tag("+ GERMS", 320, 850, (u - 2.4) / 0.4, OLIVE, 26);
  return s;
});
// 16: no tight tourniquet — the venom is trapped, the limb is at risk
shot(16, camMove([320, 560, 1.0], [320, 560, 1.08]), function (u, d, t) {
  var r = ease((u - 0.3) / 0.7), dk = ease((u - 2.0) / 2.0);
  var s = paper() + legC(t, { rope: r, venom: 0.6 + 0.3 * dk, dark: dk });
  s += op(ease((u - 1.4) / 0.5), arrow(330, 540, 230, 540, VEN, 4) + crossMark(222, 540, 0.6, 1));
  s += tag("TRAPPED", 400, 340, (u - 1.6) / 0.4, VEN, 28) + crossMark(320, 260, 1.2, (u - 3.0) / 0.4) + tag("CAN COST THE LIMB", 320, 780, (u - 3.6) / 0.4, ORANGE, 26);
  return s;
});
// 17: no ice, no alcohol, no energy drinks
shot(17, camPush(320, 560, 1, 1.05), function (u, d, t) {
  var s = paper();
  s += iconCard(160, 420, (u - 0.0) / 0.4, iceI(), (u - 0.4) / 0.3, 95) + tag("ICE", 160, 560, (u - 0.2) / 0.4, BLUE, 26);
  s += iconCard(480, 420, (u - 0.6) / 0.4, G(0, -4, 0.85, bottleI()), (u - 1.0) / 0.3, 95) + tag("ALCOHOL", 480, 560, (u - 0.8) / 0.4, ORANGE, 26);
  s += iconCard(320, 720, (u - 1.1) / 0.4, canI(), (u - 1.5) / 0.3, 95) + tag("ENERGY DRINKS", 320, 860, (u - 1.3) / 0.4, OLIVE, 26);
  return s;
});
// 18: one in four bites is a dry bite
shot(18, camPush(320, 560, 1, 1.06), function (u, d, t) {
  var s = paper();
  for (var i = 0; i < 4; i++) {
    var cx = i % 2 ? 470 : 170, cy = i < 2 ? 420 : 720, dry = i === 3, k = (u - 0.8 - i * 0.4) / 0.4;
    var inner = circle(-20, 0, 9, "#7a1e1e", false, 1.6) + circle(20, 0, 9, "#7a1e1e", false, 1.6);
    if (!dry) inner = '<ellipse cx="0" cy="0" rx="' + f(50 + 6 * Math.sin(t * 3 + i)) + '" ry="40" fill="' + VEN + '" opacity=".5" filter="url(#soft2)"/>' + inner;
    s += iconCard(cx, cy, k, '<circle r="88" fill="#f0c4a0"/>' + inner, 0, 100);
    if (dry) s += ring(cx, cy, 112, t, ease((u - 3.4) / 0.6));
  }
  s += tag("1 in 4", 320, 270, (u - 0.2) / 0.4, ORANGE, 36) + tag("DRY BITE = NO VENOM", 320, 900, (u - 3.6) / 0.4, OLIVE, 26);
  return s;
});
// 19: you can't tell — go to hospital
shot(19, camMove([300, 600, 1.0], [360, 600, 1.05]), function (u, d, t) {
  var s = paper() + R(-600, 760, 1840, 400, "#bdb7a8", 2.4, 0) + '<path d="M-600 860 H1240" stroke="#fbfaf2" stroke-width="8" stroke-dasharray="40 30"/>';
  s += G(520, 520, 1, R(-90, -180, 200, 420, "#e9e1cf", 3, 4) + R(-66, -150, 40, 40, "#cfe3e8", 2) + R(-6, -150, 40, 40, "#cfe3e8", 2) + R(54, -150, 40, 40, "#cfe3e8", 2) + R(-66, -80, 40, 40, "#cfe3e8", 2) + R(54, -80, 40, 40, "#cfe3e8", 2) + R(-6, 160, 50, 80, "#9aa3ab", 2) + R(-24, -60, 18, 54, BLOOD2, 0, 2) + R(-42, -42, 54, 18, BLOOD2, 0, 2) + T("HOSPITAL", 10, -200, 26, INK, 900));
  s += ambulance(lerp(-60, 300, ease(u / d)), 790, 1, t);
  s += qMark(150, 360, (u - 0.2) / 0.4, t, 0.9) + tag("ALWAYS GO", 200, 940, (u - 1.4) / 0.4, ORANGE, 30);
  return s;
});
// 20: antivenom: tiny venom doses → horse → antibodies → vial
shot(20, camMove([320, 560, 1.0], [320, 580, 1.05]), function (u, d, t) {
  var s = paper() + horse(250, 520, 1.2, t);
  s += syringe(lerp(560, 430, ease((u - 1.2) / 0.8)), 440, 0.9, ease((u - 2.0) / 0.8), 180) + tag("tiny dose", 470, 330, (u - 1.4) / 0.4, VEN, 22);
  var k = ease((u - 3.4) / 1.4);
  for (var i = 0; i < 6; i++) { var q = along([[250, 560], [320, 700], [460, 790]], clamp(k * 1.2 - i * 0.08)); s += op(k, antiY(q[0] + (i % 2) * 20, q[1], 1.2, BLUE, t * 60 + i * 40)); }
  s += op(ease((u - 4.6) / 0.5), vial(500, 840, 1, "ANTIVENOM"));
  s += tag("ANTIBODIES", 220, 860, (u - 4.0) / 0.4, BLUE, 26);
  return s;
});
// 21: five million bitten, up to 138,000 die
shot(21, camPush(320, 540, 1, 1.05), function (u, d, t) {
  var s = paper() + worldMap(t, ease(u / 1.4));
  s += tag(fmtN(counter(u, 0.4, 2.4, 0, 5000000)) + " bitten", 320, 300, (u - 0.2) / 0.4, ORANGE, 32);
  s += tag(fmtN(counter(u, 2.6, 4.4, 0, 138000)) + " die", 320, 800, (u - 2.4) / 0.4, BLOOD2, 32) + tag("every year", 320, 900, (u - 3.0) / 0.4, BLUE, 24);
  return s;
});
// 22: Tim Friede let snakes bite him 200+ times
shot(22, camMove([320, 600, 1.05], [340, 600, 1.15]), function (u, d, t) {
  var P = { tr: -90, th1: 92, sh1: 90, th2: 86, sh2: 90, ua1: 20, fa1: -10, ua2: 90, fa2: 95, hd: 10 };
  var s = paper() + R(-600, 860, 1840, 300, "#d6c9a8", 2.4, 0) + person(220, 610, 2.8, P, { who: "tim" });
  var w = jw(220, 610, 2.8, P, "W1"), bite = (u * 1.2) % 1;
  s += R(w[0] - 40, w[1] + 40, 320, 22, "#a87a45", 2.6, 4) + R(w[0] + 240, w[1] + 62, 20, 200, "#8a6236", 2.4, 2) + flipX(w[0] + 240, w[1] + 40, snake(0, 0, 0.9, t, { strike: bite < 0.3 ? bite / 0.3 : Math.max(0, 1 - (bite - 0.3) / 0.4), tongue: 1 }));
  s += tag("TIM FRIEDE", 320, 290, (u - 0.6) / 0.4, BLUE, 32);
  s += tag(counter(u, 2.0, 4.6, 0, 200) + (u > 4.6 ? "+" : "") + " bites", 450, 820, (u - 2.0) / 0.4, ORANGE, 32) + tag("on purpose", 450, 920, (u - 4.6) / 0.4, OLIVE, 24);
  return s;
});
// 23: 2025: antibodies from his blood → new antivenom → mice protected from most of 19 snakes
shot(23, camPush(320, 560, 1, 1.05), function (u, d, t) {
  var s = paper() + tag("2025", 120, 270, (u - 0.2) / 0.4, ORANGE, 34);
  s += G(150, 470, 1, R(-30, -110, 60, 220, "#fbfaf2", 3, 28) + R(-30, -40, 60, 150, BLOOD2, 0, 26) + R(-30, -110, 60, 220, "none", 3, 28));
  for (var i = 0; i < 4; i++) s += antiY(150 + (i % 2 ? 12 : -12), 450 + i * 34, 1, "#fbfaf2", t * 40 + i * 50);
  s += op(ease((u - 1.4) / 0.6), arrow(210, 470, 360, 470, BLUE, 4)) + op(ease((u - 1.8) / 0.5), vial(450, 470, 0.9, "NEW"));
  for (var j = 0; j < 19; j++) {
    var cx = 70 + (j % 5) * 125, cy = 700 + Math.floor(j / 5) * 80, k = pop((u - 3.4 - j * 0.12) / 0.3), ok = j < 13;
    if (k <= 0) continue;
    s += G(cx, cy, k * 0.42, snake(0, 30, 0.8, t + j, {}) + (u > 5.4 + j * 0.05 ? (ok ? check(80, -10, 1) : G(80, -10, 1, circle(0, 0, 46, "#e0b23c", false, 3) + T("~", 0, 22, 70, "#fff", 900))) : ""));
  }
  s += mouse(500, 300, 1, t) + tag("MOST OF 19", 450, 1010, (u - 6.0) / 0.4, OLIVE, 26);
  return s;
});

function flipX(x, y, inner) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(-1 1)">' + inner + '</g>'; }
