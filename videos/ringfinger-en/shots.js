var STILL = {};
var BLOOD = "#b8483e", BLOODL = "#e8a59b", DRUG = "#fbfaf2", SHIRT = "#4f7aa0", SCRUB = "#6f9f94", SCRUBD = "#4f7d72", SHEET = "#a9c3cf", STEEL = "#b9bcc0", SCREEN = "#1f2a2a", ECG = "#7ee08a", MINUS = "#46698a", SEPIA = "#e2cfa6", WOOD = "#9a6a3e", COAT = "#3a3430";
function ar(n) { return String(n).replace(/\d/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[d]; }); }
function E(cx, cy, rx, ry, fill, sw, ex) { return '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '"' + (ex || "") + '/>'; }
function G(x, y, s, inner, rot) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ')' + (rot ? ' rotate(' + f(rot) + ')' : "") + ' scale(' + f(s) + ')">' + inner + '</g>'; }
function op(o, inner) { return o <= 0 ? "" : '<g opacity="' + f(clamp(o)) + '">' + inner + '</g>'; }
function line(x1, y1, x2, y2, col, w, ex) { return '<path d="M' + f(x1) + ' ' + f(y1) + ' L' + f(x2) + ' ' + f(y2) + '" stroke="' + (col || INK) + '" stroke-width="' + (w || 2) + '" stroke-linecap="round"' + (ex || "") + '/>'; }
function card(x, y, w, h, fill) { return R(x + 5, y + 6, w, h, INK, 0, 14) + R(x, y, w, h, fill || "#f8f2e4", 2.6, 14); }
function tag(text, x, y, k, col, sz, fill) { k = pop(k); if (k <= 0) return ""; sz = sz || 30; var w = text.length * sz * 0.62 + 40; return G(x, y, k, card(-w / 2, -sz * 0.9, w, sz * 1.8, fill) + T(text, 0, sz * 0.38, sz, col || INK, 800)); }
function along(P, p) {
  var L = [0], i; for (i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  var tgt = clamp(p) * L[L.length - 1]; for (i = 1; i < P.length; i++) if (L[i] >= tgt) { var k = (tgt - L[i - 1]) / ((L[i] - L[i - 1]) || 1); return [lerp(P[i - 1][0], P[i][0], k), lerp(P[i - 1][1], P[i][1], k)]; }
  return P[P.length - 1];
}
function poly(P) { return P.map(function (q, i) { return (i ? "L" : "M") + f(q[0]) + " " + f(q[1]); }).join(" "); }
function smooth(P) { var d = "M" + f(P[0][0]) + " " + f(P[0][1]); for (var i = 0; i < P.length - 1; i++) { var p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(P.length - 1, i + 2)]; d += " C" + f(p1[0] + (p2[0] - p0[0]) / 6) + " " + f(p1[1] + (p2[1] - p0[1]) / 6) + " " + f(p2[0] - (p3[0] - p1[0]) / 6) + " " + f(p2[1] - (p3[1] - p1[1]) / 6) + " " + f(p2[0]) + " " + f(p2[1]); } return d; }
function tube(P, w, col) { var d = smooth(P); return '<path d="' + d + '" stroke="' + INK + '" stroke-width="' + f(w + 3.4) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="' + d + '" stroke="' + col + '" stroke-width="' + f(w) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'; }
function flow(P, t, n, col, sp, r, maxp, stroke) { var s = ""; for (var i = 0; i < n; i++) { var p = ((t * (sp || 0.35) + i / n) % 1) * (maxp == null ? 1 : maxp), q = along(P, p); s += '<circle cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" r="' + (r || 5) + '" fill="' + (col || DRUG) + '" stroke="' + (stroke || INK) + '" stroke-width="1.2"/>'; } return s; }
function wrap(v, a, b) { var w = b - a; return a + (((v - a) % w) + w) % w; }
function pbub(x, y, k, inner) { k = pop(k); return k <= 0 ? "" : G(x, y, k, inner); }
function clipD(d, inner) { var id = "cd" + (++CLIPN); return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function nb(text, x, y, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = (sz || 22) * 1.45; var w = text.length * sz * 0.56 + 28; return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')"><rect x="' + f(-w / 2) + '" y="' + f(-sz * 0.95) + '" width="' + f(w) + '" height="' + f(sz * 1.6) + '" rx="5" fill="' + INK + '"/><text x="0" y="' + f(sz * 0.32) + '" text-anchor="middle" style="font:800 ' + sz + 'px Noto Sans Arabic;fill:#fff;direction:rtl">' + text + '</text></g>'; }
function check(x, y, k) { return pbub(x, y, k, circle(0, 0, 46, OLIVE, false, 3) + '<path d="M-20 2 L-6 16 L22 -14" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'); }
function counter(u, d0, d1, a, b) { return Math.round(lerp(a, b, ease((u - d0) / (d1 - d0)))); }
function dropS(x, y, s, col) { return G(x, y, s || 1, shape("M0 -34 C14 -12 22 0 22 12 A22 22 0 0 1 -22 12 C-22 0 -14 -12 0 -34 Z", col || MILK, false, 2.4) + '<path d="M-10 8 a10 10 0 0 0 8 12" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>'); }
function heart(x, y, s, col) { return G(x, y, s, shape("M0 18 C-30 -4 -26 -26 -12 -26 C-4 -26 0 -18 0 -14 C0 -18 4 -26 12 -26 C26 -26 30 -4 0 18 Z", col || ORANGE, false, 2.4)); }
function qMark(x, y, k, t, s) { k = pop(k); return k <= 0 ? "" : G(x, y, k * (s || 1), circle(0, 0, 58, BONE, false, 3) + T("؟", 0, 32, 96, ORANGE, 900), Math.sin((t || 0) * 3) * 8); }
function bubble(text, x, y, k, sz, tx) { k = pop(k); if (k <= 0) return ""; sz = sz || 30; var w = text.length * sz * 0.6 + 40; return G(x, y, k, '<path d="M' + f(-w / 2 + 14) + ' ' + f(-sz) + ' H' + f(w / 2 - 14) + ' Q' + f(w / 2) + ' ' + f(-sz) + ' ' + f(w / 2) + ' ' + f(-sz + 14) + ' V' + f(sz - 14) + ' Q' + f(w / 2) + ' ' + f(sz) + ' ' + f(w / 2 - 14) + ' ' + f(sz) + ' H' + f((tx || 0) + 14) + ' L' + f(tx || 0) + ' ' + f(sz + 26) + ' L' + f((tx || 0) - 4) + ' ' + f(sz) + ' H' + f(-w / 2 + 14) + ' Q' + f(-w / 2) + ' ' + f(sz) + ' ' + f(-w / 2) + ' ' + f(sz - 14) + ' V' + f(-sz + 14) + ' Q' + f(-w / 2) + ' ' + f(-sz) + ' ' + f(-w / 2 + 14) + ' ' + f(-sz) + ' Z" fill="#fff" stroke="' + INK + '" stroke-width="2.6"/>' + T(text, 0, sz * 0.36, sz, INK, 800)); }
function zzz(x, y, t, k, col) { if (k <= 0) return ""; var s = ""; for (var i = 0; i < 3; i++) { var p = (t * 0.45 + i / 3) % 1; s += op(k * Math.sin(p * Math.PI), T("z", x + p * 40 + i * 4, y - p * 70, 20 + p * 22, col || BLUE, 900)); } return s; }
var MILK = "#fbfaf2";
function star(x, y, r, col, rot) { var P = []; for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; P.push([Math.cos(a) * rr, Math.sin(a) * rr]); } return G(x, y, 1, shape(poly(P) + " Z", col || "#f2c14e", false, 2.2), rot || 0); }
function sparkle(x, y, t, k, n, rad) { var s = ""; n = n || 5; for (var i = 0; i < n; i++) { var a = i / n * 6.283 + t * 0.6, p = 0.6 + 0.4 * Math.sin(t * 4 + i * 1.7); s += op(k * p, star(x + Math.cos(a) * (rad || 90), y + Math.sin(a) * (rad || 90) * 0.8, 10 + 6 * p, "#f2c14e")); } return s; }
// ══════════════ Ring finger (English) ══════════════ رسومات جديدة، مفيش حاجة من فيديو البنصر العربي
function S(u, a, b) { return ease((u - a) / (b - a)); }
function W(i, n) { return LN[i].w[n] - LN[i].start; }      // وقت الكلمة رقم n من أول السطر
var SK = "#f0c6a4", SKD = "#dda37c", SKH = "#ee9468", MUS = "#c4574c", MUSD = "#9c3d35", ROPE = "#f4ead0", BAND = "#e0752f", WOODT = "#c08f5c", WOODD = "#8f6238";
function P_(d, col, w, ex) { return '<path d="' + d + '" stroke="' + (col || INK) + '" stroke-width="' + (w || 2) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"' + (ex || "") + '/>'; }
function blob(d, col) { return '<path d="' + d + '" fill="' + col + '"/>'; }
function lbl(px, py, cx, cy, text, col, k, sz) { k = clamp(k); if (k <= 0) return ""; var a = clamp(k * 1.7); return P_("M" + f(px) + " " + f(py) + " L" + f(lerp(px, cx, a)) + " " + f(lerp(py, cy, a)), INK, 2.2) + circle(px, py, 6, col || INK, false, 1.8) + (k > 0.45 ? tag(text, cx, cy, (k - 0.45) * 0.7, col, sz || 28) : ""); }
function qm(x, y, k, t, s) { k = pop(k); return k <= 0 ? "" : G(x, y, k * (s || 1), circle(0, 0, 50, "#f8f2e4", false, 3) + T("?", 0, 30, 84, ORANGE, 900), Math.sin(t * 3) * 8); }
function okk(x, y, k, s) { k = pop(k); return k <= 0 ? "" : G(x, y, k * (s || 0.6), check(0, 0, 1)); }

// ── صباع: القاعدة عند (0,0) وماشي ناحية +x ──
function fpath(L_, w) { var h = w / 2; return "M-26 " + f(-h) + " C" + f(L_ * 0.2) + " " + f(-h * 0.9) + " " + f(L_ * 0.35) + " " + f(-h * 1.06) + " " + f(L_ * 0.48) + " " + f(-h * 1.02) + " C" + f(L_ * 0.65) + " " + f(-h * 0.9) + " " + f(L_ * 0.8) + " " + f(-h * 0.92) + " " + f(L_ - h * 0.8) + " " + f(-h * 0.84) + " C" + f(L_ + h * 0.12) + " " + f(-h * 0.8) + " " + f(L_ + h * 0.12) + " " + f(h * 0.8) + " " + f(L_ - h * 0.8) + " " + f(h * 0.84) + " C" + f(L_ * 0.8) + " " + f(h * 0.92) + " " + f(L_ * 0.65) + " " + f(h * 0.9) + " " + f(L_ * 0.48) + " " + f(h * 1.02) + " C" + f(L_ * 0.35) + " " + f(h * 1.06) + " " + f(L_ * 0.2) + " " + f(h * 0.9) + " -26 " + f(h) + " Z"; }
function fing(x, y, L_, w, a, col, o) {
  o = o || {}; var g = shape(fpath(L_, w), col, false, 2.6), ny = o.ny || 0;
  if (!o.x) {
    g += '<path d="' + fpath(L_, w) + '" fill="url(#hatch)" opacity=".28"/>';
    [0.46, 0.73].forEach(function (q) { g += P_("M" + f(L_ * q - 4) + " " + f(-w * 0.22 + ny) + " q5 " + f(w * 0.18) + " 0 " + f(w * 0.36) + " M" + f(L_ * q + 4) + " " + f(-w * 0.2 + ny) + " q5 " + f(w * 0.16) + " 0 " + f(w * 0.32), INK, 1.4, ' opacity=".5"'); });
    g += '<rect x="' + f(L_ - w * 0.72) + '" y="' + f(-w * 0.27 + ny) + '" width="' + f(w * 0.62) + '" height="' + f(w * 0.54) + '" rx="' + f(w * 0.24) + '" fill="#fbe6da" stroke="' + INK + '" stroke-width="1.7"/>';
  }
  return G(x, y, 1, g, a);
}

// ══ 1) إيد يمين على الترابيزة، من الجنب ومن فوق شوية: الخنصر قريب مننا والإبهام بعيد ══
// o: lift [إبهام، سبابة، وسطاني، بنصر، خنصر] 0..1، tuck، hot (تلوين البنصر)، jit، t
var OF = [[-62, -88, 138, 42, -26], [44, -66, 196, 41, -7], [64, -26, 212, 42, -2], [60, 16, 194, 41, 3], [30, 56, 152, 35, 9]];
function ohand(x, y, s, o) {
  o = o || {}; var l = o.lift || [0, 0, 0, 0, 0], sh = "", g = "", front = "", sk = o.skin || SK;
  OF.forEach(function (q, i) {
    var L_ = q[2], tk = i === 2 ? (o.tuck || 0) : 0, w = q[3], a = q[4] - l[i] * (i === 0 ? 30 : i === 4 ? 15 : 27), jx = 0;
    if (i === 3 && o.jit) a += Math.sin(o.t * 38) * 0.9 * o.jit - 1.6 * o.jit;
    L_ = lerp(L_, 62, tk);
    sh += '<g transform="translate(' + f(q[0] + 6) + ' ' + f(q[1] + 14 + l[i] * 16) + ') rotate(' + f(q[4]) + ')"><path d="' + fpath(L_ * (1 - l[i] * 0.06), w) + '" fill="#3a2414" opacity=".28"/></g>';
    var col = i === 3 && o.hot ? (o.hot >= 1 ? SKH : SK) : sk;
    if (tk > 0.55) { g += G(q[0], q[1], 1, shape("M-20 -21 C20 -24 52 -24 62 -10 C70 4 62 26 44 30 C30 32 0 24 -20 21 Z", "#e0ab85", true, 2.6) + P_("M34 -16 q14 14 6 34", INK, 1.5, ' opacity=".6"'), q[4]); }
    else { var r = fing(q[0], q[1], L_, w, a, col, { ny: -w * 0.1 }); if (i === 0 || i === 1 || i === 2) g += r; else front += r; }
  });
  var bk = "M-440 -54 L-215 -56 C-170 -64 -128 -108 -76 -112 C-30 -114 34 -106 56 -90 C74 -78 66 -58 70 -52 C90 -46 92 -18 80 -8 C96 0 92 30 76 36 C74 58 56 80 34 82 C-20 96 -120 84 -215 56 L-440 56 Z";
  sh = '<path d="M-440 60 L-200 66 C-110 96 -10 110 40 92 L40 40 L-440 20 Z" fill="#3a2414" opacity=".25"/>' + sh;
  g += front + shape(bk, sk, false, 2.8) + '<path d="' + bk + '" fill="url(#hatch)" opacity=".22"/>';
  // مفاصل وأوتار خفيفة تحت الجلد
  [[52, -72], [66, -30], [64, 14], [36, 54]].forEach(function (q) { g += P_("M" + (q[0] - 12) + " " + (q[1] - 10) + " q13 9 0 20", INK, 1.6, ' opacity=".5"') + P_("M" + (q[0] - 30) + " " + q[1] + " L-120 " + f(q[1] * 0.35), SKD, 3.2, ' opacity=".55"'); });
  var cf = o.cuff || "#8fae7e", cd = o.cuffD || "#6f8e60";
  g += shape("M-460 -78 L-262 -70 C-252 -30 -252 30 -262 72 L-460 82 Z", cf, true, 2.8) + shape("M-282 -76 L-246 -72 C-236 -30 -236 32 -246 74 L-282 80 C-272 30 -272 -30 -282 -76 Z", cd, true, 2.6);
  return G(x, y, s, sh + g);
}
function oTip(x, y, s, i, l) { var q = OF[i], a = (q[4] - (l || 0) * 27) * Math.PI / 180; return [x + (q[0] + Math.cos(a) * q[2]) * s, y + (q[1] + Math.sin(a) * q[2]) * s]; }

// ══ الكافيه ══
function cafe(t, tableY, o) {
  o = o || {}; var g = '<rect x="-600" y="-600" width="1840" height="2400" fill="#e9dcc0"/><rect x="-600" y="-600" width="1840" height="2400" fill="url(#grid)" opacity=".7"/>';
  // شباك والشارع
  g += R(40, 70, 230, 270, "#c3d8de", 4, 6) + clipD("M42 72 h226 v266 h-226 Z", R(60, 180, 70, 170, "#c9a98a", 2) + R(140, 130, 60, 220, "#b98f79", 2) + R(208, 200, 70, 150, "#d3bd93", 2) + [70, 98, 150, 175, 222].map(function (x, i) { return R(x, 210 + (i % 2) * 40, 14, 22, "#f2e3b0", 1.4); }).join("") + G(wrap(t * 34, -40, 330), 318, 1, R(-34, -16, 68, 18, ORANGE, 2, 6) + R(-18, -30, 36, 16, "#dfe9ec", 2, 5) + circle(-18, 4, 8, INK) + circle(18, 4, 8, INK)));
  g += P_("M155 72 V338 M42 205 H268", INK, 4) + R(28, 338, 254, 14, WOODT, 2.6, 3);
  // لوح المنيو
  g += R(410, 90, 170, 200, "#3c4340", 4, 6) + T("MENU", 495, 135, 30, "#f4ead0", 800) + P_("M435 165 h70 M530 165 h25 M435 195 h84 M530 195 h25 M435 225 h60 M530 225 h25 M435 255 h78 M530 255 h25", "#d8cfb6", 4, ' opacity=".8"');
  // لمبة
  var a = Math.sin(t * 1.4) * 2.5; g += '<g transform="rotate(' + f(a) + ' 340 -300)">' + P_("M340 -300 V80", INK, 3) + '<ellipse cx="340" cy="150" rx="120" ry="90" fill="url(#glowW)" opacity=".7"/>' + shape("M340 74 C300 78 286 104 280 126 H400 C394 104 380 78 340 74 Z", "#46698a", true, 2.6) + circle(340, 130, 12, "#fff3c8") + '</g>';
  return g;
}
function table(y, t) { var g = '<rect x="-600" y="' + y + '" width="1840" height="2600" fill="' + WOODT + '"/>'; for (var i = 0; i < 26; i++) g += P_("M-600 " + (y + 40 + i * 74) + " C-200 " + (y + 30 + i * 74) + " 200 " + (y + 58 + i * 74) + " 1240 " + (y + 38 + i * 74), WOODD, 1.8, ' opacity=".45"'); return g + P_("M-600 " + y + " H1240", INK, 3.4); }
function cup(x, y, s, t) { var st = ""; for (var i = 0; i < 3; i++) { var p = (t * 0.4 + i / 3) % 1; st += P_("M" + (-14 + i * 14) + " " + f(-34 - p * 40) + " q8 -10 0 -20 q-8 -10 0 -18", "#fff", 4, ' opacity="' + f(0.7 * Math.sin(p * 3.14)) + '"'); } return G(x, y, s, E(0, 28, 58, 12, "#f4efe0", 2.4) + P_("M34 -8 c26 -6 26 26 -2 22", INK, 9) + P_("M34 -8 c26 -6 26 26 -2 22", "#f4efe0", 5) + shape("M-38 -24 H38 C38 6 26 26 0 26 C-26 26 -38 6 -38 -24 Z", "#f4efe0", true, 2.6) + E(0, -24, 38, 9, "#7a4a2c", 2.4) + st); }

// ══ 2) شخص من قدام (نص علوي). (0,0) نص الوش ══ o: gx, gy النظرة، mouth، brow، t، L/R مكان الإيدين، shut
var WHO = {
  mia: { skin: "#f3cdb0", hair: "#c0602c", top: "#8fae7e", topD: "#6f8e60" },
  leo: { skin: "#a8734d", hair: "#2a2220", top: "#e0a03c", topD: "#b67c25" },
  doc: { skin: "#ecc3a2", hair: "#9b958c", top: "#3a3f4a", topD: "#262a33" },
  pia: { skin: "#f0c6a4", hair: "#6a4526", top: "#7a5a48", topD: "#5b4133" }
};
function mitt(x, y, a, sk) { return G(x, y, 1, shape("M-22 14 C-28 -8 -20 -26 0 -28 C20 -26 28 -8 22 14 C16 26 -16 26 -22 14 Z", sk, false, 2.6) + P_("M-9 -24 V-4 M3 -26 V-4 M14 -21 V-3", INK, 1.7, ' opacity=".55"'), a); }
function arm2(ax, ay, bx, by, col, side) { var mx = (ax + bx) / 2 + side * 46, my = Math.max(ay, by) - Math.abs(ay - by) * 0.25 + 26, d = "M" + f(ax) + " " + f(ay) + " Q" + f(mx) + " " + f(my) + " " + f(bx) + " " + f(by); return P_(d, INK, 55) + P_(d, col, 49) + P_(d, "url(#hatch)", 49); }
function bust(x, y, s, who, o) {
  o = o || {}; var c = WHO[who], t = o.t || 0, g = "", b = Math.sin(t * 2 + x) * 2.2, gx = o.gx || 0, gy = o.gy || 0, i;
  if (who === "mia") g += shape("M-58 -44 C-92 10 -70 60 -92 118 C-66 134 -50 122 -40 128 L40 128 C52 122 70 134 92 116 C70 60 92 8 58 -44 Z", c.hair, true, 2.8);
  // الجسم
  g += shape("M-32 92 C-90 100 -130 116 -140 168 L-150 420 H150 L140 168 C130 116 90 100 32 92 Z", c.top, true, 3);
  if (who === "leo") g += shape("M-62 98 C-50 150 50 150 62 98 C34 84 -34 84 -62 98 Z", c.topD, true, 2.6) + P_("M-20 132 V190 M20 132 V190", "#f4efe0", 5) ;
  if (who === "mia") g += P_("M-140 230 H140 M-142 262 H142", "#f4efe0", 7, ' opacity=".8"');
  if (who === "doc") g += shape("M-34 92 L0 210 L34 92 Z", "#f6f3ea", false, 2.4) + shape("M-38 90 L-70 130 L-14 230 L0 205 Z", c.topD, false, 2.4) + shape("M38 90 L70 130 L14 230 L0 205 Z", c.topD, false, 2.4) + shape("M0 112 L-30 98 V128 Z M0 112 L30 98 V128 Z", "#8c3a33", false, 2.2) + circle(0, 113, 7, "#8c3a33");
  if (who === "pia") g += shape("M-40 90 L0 230 L40 90 Z", "#f6f3ea", false, 2.4) + shape("M-8 112 L8 112 L13 190 L0 206 L-13 190 Z", "#46698a", true, 2.2) + [240, 270].map(function (yy) { return circle(0, yy, 5, "#d6b25a", false, 1.6); }).join("");
  // رقبة ووش
  g += shape("M-25 44 V94 C-18 116 18 116 25 94 V44 Z", c.skin, false, 2.6) + blob("M-24 58 C-8 78 12 78 24 58 V74 C10 88 -12 88 -24 74 Z", "rgba(80,40,20,.22)");
  var h = E(-56, 6, 11, 17, c.skin, 2.4) + E(56, 6, 11, 17, c.skin, 2.4);
  h += shape("M-54 -14 C-56 -66 56 -66 54 -14 C56 26 40 56 14 67 C4 71 -4 71 -14 67 C-40 56 -56 26 -54 -14 Z", c.skin, false, 2.8);
  var bl = (t * 0.31 + x * 0.013) % 1 > 0.96 || o.shut;
  [-1, 1].forEach(function (q) {
    var ex = q * 22;
    if (bl) h += P_("M" + (ex - 11) + " 0 q11 " + (o.shut === 2 ? -10 : 8) + " 22 0", INK, 3);
    else h += E(ex, 0, 12, 10, "#fff", 2) + circle(ex + gx * 6, gy * 5, 6, who === "mia" ? "#4c7a58" : "#4a2f1e", false, 1) + circle(ex + gx * 6 - 1.6, gy * 5 - 2, 1.8, "#fff", false, 0);
    var br = o.brow || 0, one = o.one && q === 1 ? -9 : 0;
    h += P_("M" + f(ex - 13) + " " + f(-19 - (q < 0 ? -br * 5 : br * 5) + one) + " Q" + ex + " " + f(-27 + one) + " " + f(ex + 13) + " " + f(-19 - (q < 0 ? br * 5 : -br * 5) + one), who === "doc" ? "#7c766c" : (who === "mia" ? "#93461d" : c.hair), who === "doc" ? 6 : 4.4);
    h += E(q * 34, 24, 10, 6, "#d9694a", 0, ' opacity=".25"');
  });
  h += P_("M" + f(gx * 3 - 2) + " 6 q-7 14 0 17 q5 2 9 -1", INK, 2.2);
  if (who === "mia") [[-30, 14], [-22, 19], [-38, 18], [28, 14], [36, 19], [22, 20]].forEach(function (q) { h += circle(q[0], q[1], 1.6, "#b5663c", false, 0); });
  var m = o.mouth || "smile";
  if (m === "smile") h += P_("M-17 38 Q0 54 17 38", INK, 3);
  if (m === "smirk") h += P_("M-14 42 Q6 48 18 34", INK, 3);
  if (m === "open") h += shape("M-17 36 H17 C16 58 -16 58 -17 36 Z", "#7a2f2a", false, 2.6) + blob("M-13 38 H13 L11 43 H-11 Z", "#fff");
  if (m === "o") h += E(1, 44, 8, 10, "#7a2f2a", 2.6);
  if (m === "flat") h += P_("M-13 43 H14", INK, 3);
  if (m === "worry") h += P_("M-15 48 Q0 36 15 48", INK, 3);
  // شعر
  if (who === "mia") h += shape("M-60 14 C-72 -50 -34 -84 4 -80 C46 -78 70 -46 60 16 C54 -8 48 -24 30 -36 C4 -26 -30 -28 -42 -40 C-52 -24 -56 -6 -60 14 Z", c.hair, true, 2.8) + P_("M-24 -66 C-6 -74 20 -70 36 -52 M-46 -44 C-40 -56 -30 -62 -20 -66", "#8e4119", 2.2);
  if (who === "leo") { [[-54, -18], [-56, -42], [-42, -64], [-20, -78], [6, -82], [30, -74], [48, -56], [57, -34], [54, -14], [-24, -52], [2, -56], [28, -50]].forEach(function (q, k) { h += circle(q[0], q[1], 19 + (k % 3) * 2, c.hair, false, 2); }); h += blob("M-46 -34 C-20 -48 20 -48 46 -34 L40 -64 H-40 Z", c.hair) + [[-30, -66], [0, -72], [30, -62], [-14, -58], [16, -58]].map(function (q) { return P_("M" + (q[0] - 7) + " " + q[1] + " a7 7 0 0 1 14 0", "#5a4a44", 2.2); }).join(""); }
  if (who === "doc") h += shape("M-56 4 C-68 -52 -34 -78 0 -76 C36 -78 68 -52 56 4 C52 -16 50 -28 40 -40 C10 -50 -18 -50 -40 -40 C-50 -28 -52 -16 -56 4 Z", c.hair, true, 2.8) + shape("M-55 10 C-52 40 -40 74 0 100 C40 74 52 40 55 10 C48 30 34 34 20 33 C8 25 -8 25 -20 33 C-34 34 -48 30 -55 10 Z", c.hair, true, 2.8) + P_("M-10 47 Q0 51 10 47", INK, 3.4) + P_("M-26 62 q4 14 14 20 M26 62 q-4 14 -14 20 M0 66 v22", "#6f6a62", 2);
  if (who === "pia") h += shape("M-57 6 C-66 -50 -36 -80 6 -78 C46 -76 66 -46 57 6 C52 -14 48 -26 40 -34 C16 -30 -10 -38 -24 -54 C-30 -38 -48 -28 -57 6 Z", c.hair, true, 2.8);
  g += G(0, b * 0.6, 1, h, (o.tilt || 0) + Math.sin(t * 1.3 + x) * 1.2);
  if (o.L) g += arm2(-124, 172, o.L[0], o.L[1] + b, c.top, -1) + mitt(o.L[0], o.L[1] + b, o.La || 0, c.skin);
  if (o.R) g += arm2(124, 172, o.R[0], o.R[1] + b, c.top, 1) + mitt(o.R[0], o.R[1] + b, o.Ra || 0, c.skin);
  return G(x, y, s, g);
}

// ══ 3) الدراع كله بالورب (من الكوع تحت شمال لحد الصوابع فوق يمين) ══ الرسم المحلي أفقي والرسغ عند (0,0)
var AR = { x: 392, y: 452, r: -58, s: 1.12 };
function AP(px, py) { var a = AR.r * Math.PI / 180; px *= AR.s; py *= AR.s; return [AR.x + px * Math.cos(a) - py * Math.sin(a), AR.y + px * Math.sin(a) + py * Math.cos(a)]; }
var AF = [[150, -54, 146, 36, -8], [162, -17, 166, 37, -2], [154, 20, 150, 35, 5], [132, 52, 116, 30, 13]];
function tendP(i) { var q = AF[i], a = q[4] * Math.PI / 180; return [[-190, 4 + (i - 1.5) * 5], [-90, 2 + (i - 1.5) * 8], [0, (i - 1.5) * 13], [80, (i - 1.5) * 24], [q[0], q[1]], [q[0] + Math.cos(a) * q[2] * 0.8, q[1] + Math.sin(a) * q[2] * 0.8]]; }
// o: x (شفاف)، ext[4] الصباع مرفوع، c انقباض العضلة، glow[4]، bones، mus
function armD(o) {
  o = o || {}; var X = o.x || 0, sk = X ? "#f6ddcb" : SK, g = "", e = o.ext || [0, 0, 0, 0], t = o.t || 0;
  g += shape("M-470 -40 C-560 -120 -640 -300 -700 -520 L-520 -560 C-480 -380 -440 -220 -400 -76 Z", "#8fae7e", true, 3);   // الكم والعضد
  g += G(64, -48, 1, shape("M-34 26 C-10 -10 30 -52 66 -84 C82 -98 108 -84 98 -62 C82 -34 60 0 44 34 Z", sk, false, 2.6) + (X ? "" : G(80, -74, 1, '<rect x="-14" y="-10" width="30" height="20" rx="9" fill="#fbe6da" stroke="' + INK + '" stroke-width="1.7"/>', -42)));
  AF.forEach(function (q, i) { g += '<g transform="translate(' + q[0] + ' ' + q[1] + ') rotate(' + f(q[4] + (o.wig ? Math.sin(t * 7 + i * 1.3) * 3 : 0)) + ') scale(' + f(1 - 0.14 * e[i]) + ' ' + f(1 + 0.1 * e[i]) + ')">' + fing(0, 0, q[2], q[3], 0, sk, { x: X }) + '</g>'; });
  var bk = "M-480 62 C-540 40 -540 -40 -482 -72 C-400 -92 -260 -84 -150 -56 C-90 -44 -30 -40 0 -42 C40 -48 80 -72 128 -76 C160 -78 172 -66 166 -50 C182 -40 182 -8 172 0 C178 14 172 36 160 40 C156 58 144 72 126 70 C84 70 40 52 0 42 C-40 40 -90 48 -150 62 C-260 92 -400 94 -480 62 Z";
  g += shape(bk, sk, false, 2.8) + '<path d="' + bk + '" fill="url(#hatch)" opacity=".2"/>';
  if (!X) { [[140, -54], [152, -17], [146, 20], [122, 50]].forEach(function (q) { g += P_("M" + (q[0] - 4) + " " + (q[1] - 9) + " q10 9 0 18", INK, 1.6, ' opacity=".5"') + P_("M" + (q[0] - 24) + " " + q[1] + " L10 " + f(q[1] * 0.3), SKD, 3, ' opacity=".55"'); }); g += P_("M-6 -30 q8 30 0 60", INK, 1.4, ' opacity=".35"') + P_("M-490 -20 q-14 20 0 44", INK, 1.8, ' opacity=".45"'); }
  if (X) {
    if (o.bones) { AF.forEach(function (q) { [[0.04, 0.4], [0.47, 0.7], [0.76, 0.95]].forEach(function (z) { g += G(q[0], q[1], 1, boneX(q[2] * z[0], q[2] * z[1], q[3] * 0.4), q[4]); }); }); [[-44], [-14], [16], [42]].forEach(function (q, i) { var a = [30, q[0] * 0.55], b = [AF[i][0] - 6, AF[i][1]], an = Math.atan2(b[1] - a[1], b[0] - a[0]) * 57.3; g += G(a[0], a[1], 1, boneX(0, Math.hypot(b[0] - a[0], b[1] - a[1]) - 8, 14), an); }); g += G(64, -48, 1, G(-6, 4, 1, boneX(0, 46, 14), -42) + G(33, -33, 1, boneX(0, 46, 13), -42)); g += [[4, -24], [6, -4], [4, 16], [-12, -14], [-12, 6]].map(function (q) { return circle(q[0], q[1], 11, BONE, true, 1.8); }).join(""); }
    if (o.mus !== 0) {
      var c = o.c || 0;
      AF.forEach(function (q, i) { var d = smooth(tendP(i)), gl = o.glow ? o.glow[i] : 0; if (gl > 0) g += P_(d, "#f0a23c", 20 * gl, ' opacity=".5"'); g += P_(d, INK, 10) + P_(d, ROPE, 7) + P_(d, "#b7a57c", 7, ' stroke-dasharray="2 12" stroke-dashoffset="' + f(e[i] * 16 + c * 14) + '" stroke-linecap="butt"').replace('stroke-linecap="round" stroke-linejoin', 'stroke-linejoin'); });
      var h = 38 + c * 12, md = "M-470 6 C-430 " + f(-h) + " -290 " + f(-h - 8) + " -172 0 C-290 " + f(h + 8) + " -430 " + f(h + 4) + " -470 6 Z";
      if (o.mg) g += P_(md, "#f0a23c", 26 * o.mg, ' opacity=".45"');
      g += shape(md, MUS, true, 3); for (var k = -2; k <= 2; k++) g += P_("M-450 6 C-400 " + f(k * h * 0.42) + " -290 " + f(k * h * 0.45) + " -190 2", MUSD, 2, ' opacity=".7"');
    }
  }
  return '<g transform="translate(' + AR.x + ' ' + AR.y + ') rotate(' + AR.r + ') scale(' + AR.s + ')">' + g + '</g>';
}
function boneX(a, b, w) { var h = w * 0.5; return shape("M" + f(a) + " " + f(-h * 1.3) + " C" + f(a + 8) + " " + f(-h * 1.4) + " " + f(a + 12) + " " + f(-h * 0.7) + " " + f((a + b) / 2) + " " + f(-h * 0.65) + " C" + f(b - 12) + " " + f(-h * 0.7) + " " + f(b - 8) + " " + f(-h * 1.3) + " " + f(b) + " " + f(-h * 1.1) + " V" + f(h * 1.1) + " C" + f(b - 8) + " " + f(h * 1.3) + " " + f(b - 12) + " " + f(h * 0.7) + " " + f((a + b) / 2) + " " + f(h * 0.65) + " C" + f(a + 12) + " " + f(h * 0.7) + " " + f(a + 8) + " " + f(h * 1.4) + " " + f(a) + " " + f(h * 1.3) + " Z", BONE, false, 1.8); }

// ══ 4) مقرّب على ضهر الإيد: الأوتار حبال ══ o: mid/ring تزحلق لقدام (px)، band ظهور، cut، glow، pull، t
var RX = [118, 252, 392, 520];
function rx(i, y) { return lerp(RX[i], 320 + (RX[i] - 320) * 0.42, clamp((y - 330) / 760)); }
function ropeV(i, sh, hot, t) { var P = [], y; for (y = -80; y <= 1180; y += 60) P.push([y < 330 ? RX[i] : rx(i, y), y]); var d = smooth(P), w = 25; return (hot ? P_(d, "#f0a23c", 46, ' opacity="' + f(0.5 * hot) + '"') : "") + P_(d, INK, w + 6) + P_(d, i === 2 ? "#f2c9a4" : ROPE, w) + '<path d="' + d + '" stroke="#a98f5f" stroke-width="' + w + '" fill="none" stroke-dasharray="3 15" stroke-dashoffset="' + f(sh) + '"/>'; }
function ropes(o) {
  o = o || {}; var t = o.t, g = paper(), m = o.mid || 0, r = o.ring || 0;
  // ضهر الإيد وأول الصوابع
  g += shape("M48 1200 C70 900 10 600 40 340 L52 -100 H178 L186 270 Q190 300 196 270 L190 -100 H316 L324 262 Q328 292 332 262 L328 -100 H456 L452 270 Q458 306 466 276 L468 -60 H586 L596 380 C606 640 570 900 580 1200 Z", "#f3d5c0", true, 3.2);
  RX.forEach(function (x, i) { g += E(x, 300, 50, 34, "#ecc3a8", 0, ' opacity=".9"') + P_("M" + (x - 36) + " 322 Q" + x + " 346 " + (x + 36) + " 322", INK, 2, ' opacity=".35"'); });
  [0, 1, 3, 2].forEach(function (i) { g += ropeV(i, i === 1 ? m : i === 2 ? r : 0, o.glow ? o.glow[i] : 0, t); });
  var b = clamp(o.band == null ? 1 : o.band);
  if (b > 0) [[1, 2, 560 - m, 500 - r], [2, 3, 500 - r, 575]].forEach(function (q, k) {
    var kk = clamp(b * 2 - k); if (kk <= 0) return; var x1 = rx(q[0], q[2]), x2 = rx(q[1], q[3]), jy = (o.shake || 0) * Math.sin(t * 40 + k) * 3, c = o.cut ? clamp(o.cut * 2 - k) : 0;
    var seg_ = function (p, z) { return "M" + f(lerp(x1, x2, p)) + " " + f(lerp(q[2], q[3], p) + jy * Math.sin(p * 3.14)) + " L" + f(lerp(x1, x2, z)) + " " + f(lerp(q[2], q[3], z) + jy * Math.sin(z * 3.14)); };
    var ds = c > 0 ? [seg_(0, 0.5 - 0.22 * c), seg_(0.5 + 0.22 * c, 1)] : [seg_(0, kk)];
    ds.forEach(function (d) { g += (o.bg ? P_(d, "#ffb35c", 58 * o.bg, ' opacity=".55"') : "") + P_(d, INK, 32) + P_(d, BAND, 26) + P_(d, "#f3a468", 4, ' opacity=".8"'); });
    [[x1, q[2]], [x2, q[3]]].forEach(function (z, n) { if (n === 0 || kk > 0.9) g += R(z[0] - 22, z[1] - 20, 44, 40, BAND, 3, 10) + P_("M" + f(z[0] - 14) + " " + f(z[1] - 7) + " h28 M" + f(z[0] - 14) + " " + f(z[1] + 7) + " h28", "#a34d18", 2.4); });
  });
  return g;
}

// ══ 5) الصوابع شخصيات ══ o: face (happy, sad, proud, strain, smug)، t، hat، arms، col
function fguy(x, y, h, w, o) {
  o = o || {}; var t = o.t, b = Math.sin(t * 3 + x * 0.05) * (o.still ? 0 : 3), H = h - b, r = w / 2, g = "", fy = -H + w * 1.35, q;
  if (o.arms) { var A = o.arms; [-1, 1].forEach(function (z, k) { var p = A[k]; if (!p) return; var d = "M" + f(z * r * 0.9) + " " + f(fy + 62) + " Q" + f(p[2] == null ? (z * r + p[0]) / 2 + z * 22 : p[2]) + " " + f(p[3] == null ? (fy + 62 + p[1]) / 2 + 22 : p[3]) + " " + f(p[0]) + " " + f(p[1]); g += P_(d, INK, 15) + P_(d, o.col || SK, 10) + circle(p[0], p[1], 11, o.col || SK, false, 2.4); }); }
  var d = "M" + f(-r) + " 20 C" + f(-r * 0.94) + " " + f(-H * 0.3) + " " + f(-r * 1.08) + " " + f(-H * 0.45) + " " + f(-r) + " " + f(-H * 0.6) + " L" + f(-r * 0.92) + " " + f(-H + r) + " C" + f(-r * 0.9) + " " + f(-H - r * 0.25) + " " + f(r * 0.9) + " " + f(-H - r * 0.25) + " " + f(r * 0.92) + " " + f(-H + r) + " L" + f(r) + " " + f(-H * 0.6) + " C" + f(r * 1.08) + " " + f(-H * 0.45) + " " + f(r * 0.94) + " " + f(-H * 0.3) + " " + f(r) + " 20 Z";
  g += shape(d, o.col || SK, false, 3) + '<path d="' + d + '" fill="url(#hatch)" opacity=".25"/>';
  g += '<rect x="' + f(-r * 0.56) + '" y="' + f(-H + r * 0.14) + '" width="' + f(r * 1.12) + '" height="' + f(r * 1.15) + '" rx="' + f(r * 0.5) + '" fill="#fbe6da" stroke="' + INK + '" stroke-width="2"/>';
  if (h < 700) g += P_("M" + f(-r * 0.6) + " " + f(-H * 0.36) + " q" + f(r * 0.6) + " 10 " + f(r * 1.2) + " 0 M" + f(-r * 0.5) + " " + f(-H * 0.36 + 12) + " q" + f(r * 0.5) + " 8 " + f(r) + " 0", INK, 1.8, ' opacity=".45"');
  var F = o.face || "happy", e = r * 0.36;
  [-1, 1].forEach(function (z) {
    if (F === "proud") g += P_("M" + f(z * e - 7) + " " + f(fy + 12) + " q7 -9 14 0", INK, 3); else if (F === "strain") g += P_(z < 0 ? "M" + f(-e - 7) + " " + f(fy + 4) + " l13 7 l-13 7" : "M" + f(e + 7) + " " + f(fy + 4) + " l-13 7 l13 7", INK, 3);
    else g += E(z * e, fy + 10, 7.5, 9, "#fff", 1.8) + circle(z * e + (o.gx || 0) * 3, fy + 12 + (o.gy || 0) * 3, 4, INK, false, 0);
    if (F === "sad") g += P_("M" + f(z * e - z * 8) + " " + f(fy - 7) + " l" + f(z * 15) + " 6", INK, 3); if (F === "strain") g += P_("M" + f(z * e - z * 7) + " " + f(fy - 3) + " l" + f(z * 14) + " -6", INK, 3);
    g += E(z * r * 0.62, fy + 26, 6, 4, "#d9694a", 0, ' opacity=".4"');
  });
  g += F === "sad" ? P_("M-9 " + f(fy + 38) + " q9 -9 18 0", INK, 3) : F === "strain" ? R(-11, fy + 28, 22, 10, "#fff", 2.2, 4) + P_("M-4 " + f(fy + 28) + " v10 M4 " + f(fy + 28) + " v10", INK, 1.4) : P_("M-10 " + f(fy + 30) + " q10 12 20 0", INK, 3);
  return G(x, y, 1, g);
}
// مساعد: عضلة حمرا صغيرة بدراعين
function mguy(x, y, s, t, o) {
  o = o || {}; var p = 1 + Math.sin(t * 5) * 0.04, g = "";
  var ar_ = o.reach ? "M34 -8 Q54 -34 " + f(o.reach[0]) + " " + f(o.reach[1]) : "M34 0 Q72 6 66 -34"; g += P_(ar_, INK, 19) + P_(ar_, MUS, 14); g += P_("M-34 0 Q-72 6 -66 -34", INK, 19) + P_("M-34 0 Q-72 6 -66 -34", MUS, 14) + circle(-66, -38, 12, MUS, false, 2.4) + (o.reach ? circle(o.reach[0], o.reach[1], 12, MUS, false, 2.4) : circle(66, -38, 12, MUS, false, 2.4));
  g += P_("M-14 60 V88 h-8 M14 60 V88 h8", INK, 7);
  g += '<g transform="scale(' + f(p) + ' ' + f(2 - p) + ')">' + shape("M0 -78 C34 -60 48 -20 44 10 C40 44 20 62 0 72 C-20 62 -40 44 -44 10 C-48 -20 -34 -60 0 -78 Z", MUS, true, 3) + P_("M-22 -44 C-32 -10 -30 20 -18 50 M22 -44 C32 -10 30 20 18 50 M0 -68 V-34", MUSD, 2.2, ' opacity=".7"') + '</g>';
  g += E(-13, -8, 8, 10, "#fff", 2) + E(13, -8, 8, 10, "#fff", 2) + circle(-12 + (o.gx || 0) * 3, -6, 4, INK, false, 0) + circle(14 + (o.gx || 0) * 3, -6, 4, INK, false, 0) + P_("M-12 16 q12 13 24 0", INK, 3);
  return G(x, y, s, g);
}
var GX = [122, 255, 388, 512], GH = [330, 372, 338, 268], GW = [88, 92, 88, 76], GY = 720;
// المسرح: 4 صوابع، والعضلة الكبيرة المشتركة تحت ماسكة 4 حبال
function stage(t, o) {
  o = o || {}; var g = paper() + '<ellipse cx="320" cy="560" rx="420" ry="380" fill="#f6ead0" opacity=".8"/>';
  var my = 935; g += GX.map(function (x, i) { var d = "M" + x + " " + (GY + 10) + " Q" + f(lerp(x, 320, 0.35)) + " 830 " + f(320 + (x - 320) * 0.22) + " " + (my - 40); return P_(d, INK, 14) + P_(d, ROPE, 9) + '<path d="' + d + '" stroke="#a98f5f" stroke-width="9" fill="none" stroke-dasharray="2.5 11" stroke-dashoffset="' + f(Math.sin(t * 3) * 5) + '"/>'; }).join("");
  g += shape("M320 " + (my - 66) + " C420 " + (my - 60) + " 480 " + (my - 10) + " 480 " + (my + 40) + " C480 " + (my + 130) + " 160 " + (my + 130) + " 160 " + (my + 40) + " C160 " + (my - 10) + " 220 " + (my - 60) + " 320 " + (my - 66) + " Z", MUS, true, 3.2) + E(296, my + 4, 10, 12, "#fff", 2.2) + E(344, my + 4, 10, 12, "#fff", 2.2) + circle(297, my + 2, 5, INK, false, 0) + circle(345, my + 2, 5, INK, false, 0) + P_("M302 " + (my + 30) + " q18 14 36 0", INK, 3.4);
  g += GX.map(function (x, i) { var q = (o.g || [])[i] || {}; return fguy(x, GY + (q.dy || 0), GH[i], GW[i], Object.assign({ t: t }, q)); }).join("");
  // حافة ضهر الإيد
  g += shape("M40 " + (GY + 40) + " C48 " + (GY - 20) + " 150 " + (GY - 34) + " 188 " + (GY - 8) + " C210 " + (GY - 34) + " 300 " + (GY - 34) + " 322 " + (GY - 8) + " C344 " + (GY - 32) + " 430 " + (GY - 32) + " 452 " + (GY - 4) + " C480 " + (GY - 26) + " 570 " + (GY - 22) + " 584 " + (GY + 40) + " C540 " + (GY + 66) + " 100 " + (GY + 66) + " 40 " + (GY + 40) + " Z", SK, true, 3);
  return g;
}

// ══════════════ المشاهد ══════════════
// 0: تحدّي في الكافيه
shot(0, camMove([320, 500, 1.02], [330, 560, 1.12]), function (u, d, t) {
  var k = S(u, 0.7, 1.4), tr = Math.max(0, Math.sin(t * 5)) * 0.12, L_ = [0, 0, 0.25 * tr * 4, 0.1 + tr, 0.22 * tr * 4], tp = oTip(250, 800, 1.08, 3);
  return cafe(t, 600) + bust(165, 370, 0.98, "mia", { t: t, gx: 0.5, gy: 0.9, mouth: "smirk", one: 1 }) + bust(478, 366, 0.98, "leo", { t: t, gx: -0.6, gy: 0.9, mouth: "o" }) + table(610, t) + cup(560, 660, 0.9, t) +
    ohand(250, 800, 1.08, { t: t, lift: L_, hot: k, jit: k, cuff: "#46698a", cuffD: "#34506b" }) + P_("M" + f(tp[0] + 20) + " " + f(tp[1] - 20) + " q26 -50 0 -100", ORANGE, 6, ' stroke-dasharray="12 12" stroke-dashoffset="' + f(-t * 40) + '" opacity="' + f(k) + '"') + lbl(tp[0] - 14, tp[1] + 10, 455, 950, "Ring finger", ORANGE, (u - W(0, 5)) / 0.7, 32);
});
// 1: سهلة؟ نصعّبها
shot(1, camMove([320, 440, 1.12], [320, 450, 1.24]), function (u, d, t) {
  return cafe(t, 700) + bust(170, 470, 1.12, "mia", { t: t, gx: 0.7, mouth: u > W(1, 2) ? "open" : "smirk", one: 1 }) + bust(480, 474, 1.12, "leo", { t: t, shut: u < W(1, 2) ? 2 : 0, gx: -0.8, mouth: u < W(1, 2) ? "smile" : "flat", tilt: u < W(1, 2) ? 6 : 0 }) + table(800, t) + cup(330, 850, 1.05, t) +
    pbub(476, 318, u - 0.05, bubble("Easy!", 0, 0, 1, 38, 0)) + tag("Harder!", 180, 318, u - W(1, 5), ORANGE, 40);
});
// 2: الكف على الترابيزة والوسطاني يتني
function tbl(t) { return table(-700, t) + R(-600, 1000, 1840, 600, WOODD, 3) + cup(540, 215, 1.15, t); }
shot(2, camMove([320, 520, 1], [340, 520, 1.12]), function (u, d, t) {
  var a = S(u, 0, 0.8), k = S(u, W(2, 8), W(2, 13)), y = lerp(440, 560, a);
  return tbl(t) + ohand(250, y, 1.28, { t: t, tuck: k, lift: [0, 0, k * 0, 0, 0] }) + (u < W(2, 8) ? pbub(320, 790, u - W(2, 3), tag("Hand flat", 0, 0, 1, OLIVE, 34)) : "") +
    (u > W(2, 8) ? arrow(590, 524, 425, 530, ORANGE, 8, k) : "") + lbl(385, 520, 440, 320, "Middle finger", ORANGE, (u - W(2, 9)) / 0.7, 32);
});
// 3: الإبهام والسبابة والخنصر
shot(3, camMove([330, 520, 1.02], [330, 520, 1.08]), function (u, d, t) {
  var up = function (a) { return S(u, a, a + 0.4) * (0.92 + 0.08 * Math.sin(t * 5 + a)); }, a = up(W(3, 3)), b = up(W(3, 6)), c = up(W(3, 11)), L_ = [a, b, 0, 0, c], q;
  var g = tbl(t) + ohand(250, 560, 1.28, { t: t, tuck: 1, lift: L_ });
  q = [330, 280]; g += okk(q[0], q[1], u - W(3, 4), 0.75) + tag("Thumb", 160, 300, u - W(3, 3), OLIVE, 28);
  g += okk(560, 330, u - W(3, 8), 0.75) + tag("Index", 520, 410, u - W(3, 6), OLIVE, 28);
  g += okk(530, 690, u - W(3, 11) - 0.15, 0.75) + tag("Pinky", 400, 760, u - W(3, 11), OLIVE, 28); return g;
});
// 4: دلوقتي البنصر
shot(4, camMove([340, 540, 1.06], [410, 570, 1.4]), function (u, d, t) {
  var tp = oTip(250, 560, 1.28, 3); return tbl(t) + ohand(250, 560, 1.28, { t: t, tuck: 1, hot: 1, jit: S(u, 0.3, 0.6) }) + arrow(tp[0] - 40, tp[1] - 40 + 6 * Math.sin(t * 7), tp[0] - 40, tp[1] - 112 + 6 * Math.sin(t * 7), ORANGE, 11, S(u, 0.25, 0.7)) + tag("Ring finger", 400, 720, u - W(4, 3), ORANGE, 32);
});
// 5: لازق بصمغ
shot(5, camMove([420, 560, 1.32], [400, 570, 1.2]), function (u, d, t) {
  var k = S(u, W(5, 2), W(5, 5)), g = tbl(t), y0 = 598;
  var goo = "M300 " + (y0 + 14) + " C290 " + (y0 + 44) + " 340 " + (y0 + 40) + " 360 " + (y0 + 50) + " C390 " + (y0 + 74) + " 430 " + (y0 + 44) + " 470 " + (y0 + 54) + " C520 " + (y0 + 74) + " 600 " + (y0 + 40) + " 588 " + (y0 + 4) + " C580 " + (y0 - 24) + " 540 " + (y0 - 30) + " 500 " + (y0 - 26) + " L330 " + (y0 - 28) + " Z";
  g += op(k, shape(goo, "#f2e7a8", false, 3) + P_("M420 " + (y0 + 40) + " q30 8 60 4", "#fff", 6)) + ohand(250, 560, 1.28, { t: t, tuck: 1, hot: 1, jit: 1.6 });
  g += op(k, [[512, 642], [548, 636]].map(function (q, i) { return P_("M" + q[0] + " " + (q[1] - 26) + " q" + f(4 * Math.sin(t * 9 + i)) + " 14 0 30", "#fbf4c4", 9); }).join(""));
  g += op(S(u, W(5, 2), W(5, 3)), G(500, 765 + Math.sin(t * 3) * 3, 1, shape("M-34 -150 H34 V-34 C34 -14 14 -10 12 6 L6 52 H-6 L-12 6 C-14 -10 -34 -14 -34 -34 Z", "#f4efe0", true, 3) + R(-34, -126, 68, 62, ORANGE, 2.6) + G(0, -95, 1, T("GLUE", 0, 9, 24, "#fff", 900), 180), 166));
  return g + crossMark(300, 770, 1.3, u - 0.05);
});
// 6: إيه اللي ماسكه؟ عدسة مكبرة
shot(6, camMove([320, 500, 1.02], [320, 500, 1.12]), function (u, d, t) {
  var m = [lerp(250, 392, S(u, 0, 0.9)), 700 + Math.sin(t * 2) * 6], g = cafe(t) + bust(320, 380, 1.2, "leo", { t: t, gy: 1, mouth: "o", brow: 0.6 }) + table(620, t) + ohand(190, 800, 1.05, { t: t, tuck: 1, hot: 1, jit: 0.7 });
  var hx = m[0] + 142, hy = m[1] - 2, hd = "M" + f(m[0] + 80) + " " + f(m[1] + 34) + " L" + f(hx + 14) + " " + f(hy - 10); g += arm2(452, 574, hx, hy, WHO.leo.top, 1) + P_(hd, INK, 26) + P_(hd, WOODD, 20) + mitt(hx, hy, -50, WHO.leo.skin);
  g += inset(m[0], m[1] + 84, 108, G(-m[0], 0, 1, "") + '<rect x="-120" y="-120" width="240" height="240" fill="' + WOODT + '"/>' + G(-250, -40, 1.9, ohand(0, 0, 1, { t: t, tuck: 1, hot: 1, jit: 0.7 })), 1) + '<circle cx="' + f(m[0]) + '" cy="' + f(m[1] + 84) + '" r="108" fill="none" stroke="#46698a" stroke-width="12"/><circle cx="' + f(m[0]) + '" cy="' + f(m[1] + 84) + '" r="115" fill="none" stroke="' + INK + '" stroke-width="3"/>';
  return g + qm(110, 300, u - 0.2, t, 1.1) + qm(560, 250, u - 0.5, t + 1, 0.8);
});
// 7: مفيش عضلات رفع جوه الصوابع
shot(7, camMove([400, 420, 1.15], [450, 300, 1.45]), function (u, d, t) {
  var c = AP(235, 0), k = S(u, 0.7, 1.4); return paper() + armD({ t: t, x: 1, bones: 1, mus: 0 }) + ring(c[0], c[1], 150, t, k) + tag("No lifting muscles!", 440, 545, u - W(7, 11), ORANGE, 25) + op(S(u, W(7, 5), W(7, 6)) * (1 - S(u, W(7, 11), W(7, 12))), qm(250, 200, 1, t, 0.8));
});
// 8: في الدراع جنب الكوع
shot(8, camMove([450, 330, 1.35], [270, 660, 1.12]), function (u, d, t) {
  var m = AP(-330, 0), e = AP(-500, 10), k = S(u, 0.4, 0.9); return paper() + armD({ t: t, x: 1, bones: 0, c: 0.5 + 0.5 * Math.sin(t * 5), mg: k * (0.7 + 0.3 * Math.sin(t * 6)), ext: [0, 0, 0, 0] }) + lbl(m[0], m[1], 460, 760, "Muscles", MUS, (u - W(8, 4)) / 0.6, 32) + lbl(e[0], e[1], 330, 960, "Elbow", BLUE, (u - W(8, 8) + 0.2) / 0.5, 32);
});
// 9: زي سلك فرامل العجلة
shot(9, camPush(320, 522, 1.0, 1.05), function (u, d, t) {
  var sq = 0.5 - 0.5 * Math.cos(Math.max(0, u - 0.3) * 3.4), g = paper(), k2 = S(u, W(9, 5) - 0.2, W(9, 7));
  // تحت: دراع وصباع من الجنب
  g += R(-40, 560, 720, 520, "#f6ead0", 0) + P_("M-40 560 H680", INK, 2.6, ' stroke-dasharray="10 9"');
  g += '<g transform="translate(366 762) rotate(' + f(-sq * 30) + ')">' + shape("M-24 -34 C60 -38 150 -34 214 -26 C246 -20 246 20 214 24 C150 30 60 34 -24 34 Z", "#f6ddcb", true, 3) + P_("M92 24 q-8 -10 0 -18 M156 20 q-8 -8 0 -16", INK, 2, ' opacity=".5"') + shape("M196 -24 C226 -24 240 -14 240 -6 C226 -4 206 -8 196 -24 Z", "#fbe6da", false, 2) + P_("M-6 -26 C60 -32 110 -30 168 -24", INK, 11) + P_("M-6 -26 C60 -32 110 -30 168 -24", ROPE, 7) + '</g>';
  g += shape("M-40 700 L180 722 C260 728 330 716 372 730 C392 740 392 790 360 800 C300 812 200 806 120 824 L-40 860 Z", "#f6ddcb", true, 3);
  var td = "M" + f(160 - sq * 20) + " 748 C230 738 310 726 362 736"; g += P_(td, INK, 13) + P_(td, ROPE, 9) + '<path d="' + td + '" stroke="#a98f5f" stroke-width="9" fill="none" stroke-dasharray="2.5 12" stroke-dashoffset="' + f(sq * 24) + '"/>';
  g += shape("M-30 748 C20 " + f(712 - sq * 10) + " 110 " + f(716 - sq * 12) + " " + f(170 - sq * 22) + " 748 C110 " + f(782 + sq * 10) + " 20 " + f(790 + sq * 8) + " -30 772 Z", MUS, true, 3);
  g += arrow(250, 690, 160, 690, BLUE, 7, sq) + lbl(270, 734, 300, 625, "Tendon", BLUE, (u - W(9, 4)) / 0.6, 32) + tag("Muscle pulls", 150, 905, u - 0.3, MUS, 27) + tag("Finger lifts", 480, 905, u - 0.6, OLIVE, 27);
  // فوق: دركسيون العجلة والسلك والفرامل
  var b = P_("M-60 170 H150", INK, 32) + P_("M-60 170 H150", "#4a4d52", 25) + P_("M20 170 H142", INK, 40) + P_("M20 170 H142", "#6b4a33", 33) + P_("M40 158 V182 M62 158 V182 M84 158 V182 M106 158 V182", INK, 2, ' opacity=".5"');
  b += '<g transform="translate(172 176) rotate(' + f(-sq * 14) + ')">' + P_("M0 0 C-30 60 -90 74 -170 70", INK, 17) + P_("M0 0 C-30 60 -90 74 -170 70", STEEL, 11) + '</g>' + circle(172, 174, 17, "#4a4d52", false, 3) + R(150, 156, 26, 32, "#4a4d52", 3, 5);
  var cb = "M188 170 C300 110 400 130 452 268"; b += P_(cb, INK, 12) + P_(cb, "#2f3a44", 7) + flow([[188, 170], [250, 143], [310, 134], [370, 155], [420, 205], [452, 268]], t * sq, 1, "#ffb35c", 0.9, 0.1);
  b += '<g transform="translate(456 470)">' + '<g transform="rotate(' + f(t * 60 - 20 * Math.sin(t * 3)) + ')">' + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (i) { var a = i * 0.6283; return line(0, 0, Math.cos(a) * 128, Math.sin(a) * 128, GREY, 1.8); }).join("") + '</g><circle r="136" fill="none" stroke="' + INK + '" stroke-width="22"/><circle r="124" fill="none" stroke="' + STEEL + '" stroke-width="7"/>' + circle(0, 0, 13, STEEL, false, 2.6) + '</g>';
  b = clipD("M-600 -600 H1240 V558 H-600 Z", b);
  var gp = 10 * (1 - sq); [-1, 1].forEach(function (z) { b += G(456, 330, 1, P_("M0 -62 C" + f(z * 40) + " -52 " + f(z * (46 + gp)) + " -20 " + f(z * (32 + gp)) + " 8", INK, 17) + P_("M0 -62 C" + f(z * 40) + " -52 " + f(z * (46 + gp)) + " -20 " + f(z * (32 + gp)) + " 8", "#7b8087", 11) + R(z * (26 + gp) - 10, 0, 20, 34, BAND, 2.6, 4)); });
  g += b + circle(456, 268, 10, "#4a4d52", false, 2.6) + lbl(330, 136, 210, 330, "Brake cable", ORANGE, (u - W(9, 7)) / 0.6, 32); return g;
});
// 10: امسك دراعك وحرّك صوابعك
shot(10, camMove([320, 560, 1.0], [290, 620, 1.12]), function (u, d, t) {
  var g = paper() + armD({ t: t, wig: 1 }), k = S(u, 0, 0.6), c = AP(-300, 0), off = lerp(260, 0, k);
  // الإيد التانية: لافة على الدراع من تحت يمين
  g += '<g transform="translate(' + f(c[0] + off) + ' ' + f(c[1] + off * 0.6) + ') rotate(32)">' + "";
  [[-48, -3], [-14, 0], [22, 3], [62, 6]].forEach(function (q, i) { g += '<g transform="translate(92 ' + q[0] + ') rotate(' + (180 + q[1] * -1) + ')">' + fing(0, 0, 158 - (i === 3 ? 26 : i === 0 ? 10 : 0), 39 - (i === 3 ? 5 : 0), 0, "#f3cdb0") + '</g>'; }); g += shape("M70 -66 C110 -84 150 -70 190 -56 L430 -40 V96 L190 74 C140 96 92 90 66 62 Z", "#f3cdb0", true, 3) + shape("M250 -66 L460 -66 V120 L250 96 C262 50 262 -20 250 -66 Z", "#46698a", true, 3) + P_("M84 -40 q18 4 30 0 M84 2 q18 4 30 0 M82 44 q18 4 30 0", INK, 2, ' opacity=".5"') + '</g>';
  if (k > 0.9) for (var i = 0; i < 3; i++) { var p = (t * 0.9 + i / 3) % 1; g += '<ellipse cx="' + f(c[0]) + '" cy="' + f(c[1]) + '" rx="' + f(110 + p * 90) + '" ry="' + f(110 + p * 90) + '" fill="none" stroke="' + ORANGE + '" stroke-width="5" opacity="' + f((1 - p) * 0.7) + '"/>'; }
  return g + tag("Wiggle!", 300, 190, u - W(10, 3), OLIVE, 36) + tag("Feel that?", 440, 960, u - W(10, 8), ORANGE, 34);
});
// 11: عضلة واحدة وأربع أوتار
shot(11, camMove([270, 640, 1.18], [350, 470, 0.98]), function (u, d, t) {
  var gl = [0, 1, 2, 3].map(function (i) { return S(u, W(11, 7) - 0.35 + i * 0.22, W(11, 7) + i * 0.22); }), m = AP(-330, 0), c = 0.5 + 0.5 * Math.sin(t * 4), g = paper() + armD({ t: t, x: 1, c: c, glow: gl, mg: S(u, 0.1, 0.5) * 0.8, ext: gl.map(function (q) { return q * c; }) });
  AF.forEach(function (q, i) { var a = q[4] * Math.PI / 180, p = AP(q[0] + Math.cos(a) * (q[2] + 34), q[1] + Math.sin(a) * (q[2] + 34)); if (gl[i] > 0.05) g += G(p[0], p[1], pop(gl[i] * 0.4), circle(0, 0, 21, i === 2 ? ORANGE : BLUE, false, 2.6) + T(String(i + 1), 0, 11, 30, "#fff", 900)); });
  return g + lbl(m[0], m[1], 460, 790, "One big muscle", MUS, (u - 0.2) / 0.6, 32) + op(gl[3], lbl(AP(-20, 10)[0], AP(-20, 10)[1], 500, 560, "4 tendons", BLUE, gl[3], 30));
});
// 12: السبابة ليها عضلة زيادة
shot(12, camMove([300, 560, 1.0], [262, 530, 1.08]), function (u, d, t) {
  var k = pop(u - W(12, 5)), p = u > W(12, 12); return stage(t, { g: [{ face: "proud", dy: -10 * Math.abs(Math.sin(t * 5)) * clamp(k) }, { gx: -1 }, { face: "sad", gx: -1, col: "#eeb48f" }, { gx: -1 }] }) +
    (k > 0 ? G(16, 500, k * 0.8, mguy(0, 0, 1, t, { gx: 1 })) + tag("+1 muscle", 118, 310, u - W(12, 6), OLIVE, 32) : "") + (p ? arrow(122, 262, 122, 170, ORANGE, 11, S(u, W(12, 12), W(12, 12) + 0.4)) : "");
});
// 13: والخنصر كمان
shot(13, camMove([330, 560, 1.02], [400, 540, 1.12]), function (u, d, t) {
  var k = pop(u - W(13, 4) + 0.1); return stage(t, { g: [{ gx: 1 }, { gx: 1 }, { face: "sad", gx: 1, col: "#eeb48f" }, { face: "proud", dy: -12 * Math.abs(Math.sin(t * 5)) * clamp(k) }] }) + G(16, 500, 0.8, mguy(0, 0, 1, t, { gx: 1 })) + (k > 0 ? G(610, 530, k * 0.8, mguy(0, 0, 1, t + 1, { gx: -1 })) + tag("Bonus!", 510, 372, u - W(13, 4), OLIVE, 34) : "");
});
// 14: البنصر لوحده
shot(14, camMove([330, 560, 1.02], [388, 540, 1.28]), function (u, d, t) {
  var k = S(u, 0, 0.5), g = stage(t, { g: [{ face: "proud" }, { gx: 1 }, { face: "sad", gy: 1, col: SKH }, { face: "proud" }] }) + G(16, 500, 0.8, mguy(0, 0, 1, t)) + G(610, 530, 0.8, mguy(0, 0, 1, t + 1));
  g += '<path fill-rule="evenodd" d="M-600 -600 H1240 V1800 H-600 Z M388 -600 L330 330 A110 320 0 1 0 446 330 Z" fill="#1c1712" opacity="' + f(0.62 * k) + '"/>';
  return g + tag("No extra help", 388, 300, u - W(14, 5), ORANGE, 32) + (u > 1 ? dropS(424, 480 + ((u * 60) % 60), 0.28, "#9cc4d6") : "");
});
// 15: الوصلات اللي بتربط وتره بجيرانه
shot(15, camMove([320, 522, 0.98], [350, 520, 1.16]), function (u, d, t) {
  var k = S(u, W(15, 10), W(15, 13)), sm = 1 - S(u, W(15, 9), W(15, 10)), h = S(u, 0.2, 0.7) * sm;
  var g = ropes({ t: t, band: S(u, W(15, 10), W(15, 14)), glow: [0, 0, 0.7 * k, 0], bg: 0.5 + 0.5 * Math.sin(t * 5), mid: Math.sin(t * 2) * 3, ring: Math.sin(t * 2) * 3 });
  if (h > 0) g += op(h, tag("Back of your hand", 320, 820, 1, BLUE, 34));
  return g + op(S(u, W(15, 11), W(15, 12)), ["Middle", "Ring", "Pinky"].map(function (q, i) { return tag(q, RX[i + 1] + (i === 2 ? 8 : 0), 215, 1, i === 1 ? ORANGE : INK, 25); }).join("")) + lbl(330, 535, 200, 760, "Bands", BAND, (u - W(15, 11)) / 0.6, 36);
});
// 16: الوسطاني يتزحلق لقدام ويجر وتر البنصر
shot(16, camMove([340, 540, 1.04], [330, 500, 1.1]), function (u, d, t) {
  var m = 95 * S(u, W(16, 10), W(16, 11) + 0.5), r = 80 * S(u, W(16, 13), W(16, 13) + 0.9), k0 = S(u, W(16, 3), W(16, 6)), g = ropes({ t: t, mid: m, ring: r, glow: [0, m / 110, r / 90, 0], bg: r / 90 });
  if (m > 4) g += arrow(216, 640, 216, 640 - m * 1.8, BLUE, 12, 1) + tag("Slides forward", 200, 720, u - W(16, 10), BLUE, 27);
  if (r > 4) g += arrow(458, 420, 458, 420 - r * 1.6, ORANGE, 12, 1) + tag("Dragged!", 476, 690, u - W(16, 13), ORANGE, 32);
  return g + inset(478, 890, 118, '<rect x="-140" y="-140" width="280" height="280" fill="' + WOODT + '"/>' + ohand(-22, 4, 0.56, { t: t, tuck: k0, hot: 1 }), u - 0.1);
});
// 17: العضلة تشد والوتر مش راضي
shot(17, camMove([330, 560, 1.04], [350, 540, 1.16]), function (u, d, t) {
  var p = 0.5 + 0.5 * Math.sin(t * 8), k = S(u, W(17, 2) - 0.2, W(17, 2) + 0.2), g = ropes({ t: t, mid: 95, ring: 80 - 5 * p * k, glow: [0, 0, 1, 0], bg: 0.6 + 0.4 * p, shake: k });
  var x = rx(2, 900); g += shape("M" + f(x) + " 800 C" + f(x + 60 + 10 * p) + " 850 " + f(x + 60 + 10 * p) + " 960 " + f(x) + " 1120 C" + f(x - 60 - 10 * p) + " 960 " + f(x - 60 - 10 * p) + " 850 " + f(x) + " 800 Z", MUS, true, 3.2);
  g += arrow(470, 800, 470, 930 + 10 * p, MUS, 14, k) + tag("Pull!", 540, 760, u - W(17, 2), MUS, 32);
  return g + G(rx(2, 420), 420, 1, ring(0, 0, 120, t, S(u, W(17, 7), W(17, 9)))) + tag("No room to move", 320, 200, u - W(17, 8), ORANGE, 34);
});
// 18: مش ضعيف، مربوط
shot(18, camPush(330, 530, 1.02, 1.14), function (u, d, t) {
  var k = S(u, W(18, 6) - 0.3, W(18, 7)), st = u > W(18, 6), j = st ? Math.sin(t * 36) * 2 : 0, y = 1130, sd = [[-125, -330, -118, -220], [125, -330, 118, -220]];
  var g = paper() + '<ellipse cx="330" cy="560" rx="380" ry="400" fill="url(#glowO)" opacity=".35"/>' + fguy(165, y, 870, 138, { t: t, gx: 1, face: st ? "strain" : "happy" }) + fguy(500, y, 750, 122, { t: t + 1, gx: -1, face: st ? "strain" : "happy" }) + fguy(334 + j, y, 820, 136, { t: t, face: st ? "strain" : "proud", col: SKH });
  for (var i = 0; i < 4; i++) { var yy = 640 + i * 27, xe = lerp(90, 566, clamp(k * 4 - i)); if (k * 4 > i) { var dd = "M90 " + yy + " Q" + f((90 + xe) / 2) + " " + (yy + 20) + " " + f(xe) + " " + yy; g += P_(dd, INK, 27) + P_(dd, BAND, 21) + '<path d="' + dd + '" stroke="#a34d18" stroke-width="21" fill="none" stroke-dasharray="3 13"/>'; } }
  if (k > 0.95) g += G(334, 694, 1, E(-32, -14, 32, 17, BAND, 3, ' transform="rotate(20 -32 -14)"') + E(32, -14, 32, 17, BAND, 3, ' transform="rotate(-20 32 -14)"') + P_("M-6 6 L-26 58 M6 6 L26 58", INK, 16) + P_("M-6 6 L-26 58 M6 6 L26 58", BAND, 10) + circle(0, 0, 15, BAND, false, 3));
  return g + (st ? tag("Tied up!", 330, 215, u - W(18, 6), ORANGE, 46) : tag("Not weak", 330, 215, u - 0.4, OLIVE, 42));
});
// 19: بيانو كبير من فوق
function gpiano(t) {
  var g = '<rect x="-600" y="-600" width="1840" height="2400" fill="#b98a5a"/>'; for (var i = -8; i < 20; i++) g += P_("M" + (i * 78) + " -600 V1800", WOODD, 2, ' opacity=".5"') + P_("M" + (i * 78) + " " + (((i * 137) % 500) + 100) + " h78", WOODD, 2, ' opacity=".5"');
  g += '<ellipse cx="320" cy="800" rx="330" ry="210" fill="#8c3a33" stroke="' + INK + '" stroke-width="3"/><ellipse cx="320" cy="800" rx="296" ry="180" fill="none" stroke="#e2c58a" stroke-width="5"/>';
  g += '<path d="M70 640 V160 C70 40 210 10 290 70 C380 140 380 250 470 290 C560 326 590 380 590 470 V640 Z" fill="#000" opacity=".25"/>' + shape("M56 620 V140 C56 20 196 -10 276 50 C366 120 366 230 456 270 C546 306 576 360 576 450 V620 Z", "#2b2624", false, 4);
  g += shape("M84 560 V150 C84 56 190 26 258 78 C340 140 344 254 444 298 C520 330 548 372 548 450 V560 Z", "#c99a4e", true, 2.6); for (i = 0; i < 15; i++) { var x = 104 + i * 30, top = i < 6 ? 110 + Math.abs(i - 3) * 14 : 130 + (i - 5) * 32; g += P_("M" + x + " 548 L" + (x - 4) + " " + top, "#7a5a22", 1.8, ' opacity=".8"'); }
  g += R(52, 548, 528, 34, "#2b2624", 3);
  for (i = 0; i < 21; i++) { var pr = Math.sin(t * 6 + i * 2.1) > 0.86 && i > 5 && i < 16; g += R(56 + i * 24.8, 582, 24.8, 78, pr ? "#e2d9c0" : "#fbf8ee", 1.6); } for (i = 0; i < 20; i++) if ([2, 6].indexOf(i % 7) < 0) g += R(73 + i * 24.8, 582, 15, 48, "#1d1a18", 1.4, 2);
  return g;
}
function pianistTop(t) {
  var g = R(230, 850, 180, 90, "#7a2f2a", 3, 14), b = Math.sin(t * 6) * 4, c = Math.sin(t * 6 + 2) * 4;
  [[-1, b], [1, c]].forEach(function (q) { var z = q[0], d = "M" + (320 + z * 92) + " 850 Q" + (320 + z * 160) + " 780 " + (320 + z * 104 + q[1]) + " 700"; g += P_(d, INK, 47) + P_(d, "#46698a", 41) + P_(d, "url(#hatch)", 41); var hx = 320 + z * 104 + q[1], h = ""; [-24, -9, 7, 22].forEach(function (o, i) { var hot = z > 0 ? i === 2 : i === 1; h += R(o - 6, -58 - (i === 1 || i === 2 ? 9 : 0) - (hot ? 0 : Math.max(0, Math.sin(t * 9 + i * 2)) * 6), 13, 42, hot ? ORANGE : SK, 2, 6); }); h += P_("M" + (-z * 26) + " 0 l" + (-z * 18) + " -26", INK, 15) + P_("M" + (-z * 26) + " 0 l" + (-z * 18) + " -26", SK, 10) + shape("M-31 14 C-34 -20 -26 -26 0 -26 C26 -26 34 -20 31 14 C18 24 -18 24 -31 14 Z", SK, true, 2.6); g += G(hx, 680, 1, h); });
  g += shape("M196 872 C210 818 270 800 320 800 C370 800 430 818 444 872 C450 916 400 928 320 928 C240 928 190 916 196 872 Z", "#46698a", true, 3);
  return g + G(320, 838, 1, circle(0, 0, 54, "#6a4526", true, 3) + P_("M-30 -30 C-10 -10 -10 20 -34 34 M0 -44 C6 -10 6 20 0 46 M30 -30 C14 -8 16 18 32 32", "#4a2f18", 2.6), Math.sin(t * 2) * 5);
}
function note(x, y, s, col) { return G(x, y, s, E(-10, 18, 11, 8, col || INK, 0) + P_("M0 16 V-28 q20 4 20 24", col || INK, 4)); }
shot(19, camMove([320, 500, 0.98], [330, 540, 1.1]), function (u, d, t) {
  var g = gpiano(t) + pianistTop(t); for (var i = 0; i < 5; i++) { var p = (t * 0.35 + i / 5) % 1; g += op(Math.sin(p * 3.14), note(150 + i * 88 + Math.sin(t * 2 + i) * 14, 520 - p * 380, 1.3, "#fbf4dc")); }
  var hx = 424 + Math.sin(t * 6 + 2) * 4 + 7; return g + ring(hx, 648, 40, t, S(u, W(19, 4), W(19, 5))) + lbl(hx + 10, 612, 440, 470, "Real problem", ORANGE, (u - W(19, 5)) / 0.5, 34);
});
// 20: عيادة 1884
function clinic(t) {
  var g = '<rect x="-600" y="-600" width="1840" height="2400" fill="#d8c08f"/>'; for (var i = -8; i < 18; i++) g += '<rect x="' + i * 74 + '" y="-600" width="24" height="2400" fill="#cbb07b"/>';
  g += R(40, 90, 190, 230, "#f1e6c8", 4, 3) + T("ANATOMY", 135, 128, 22, INK, 800) + G(135, 226, 0.5, [-54, -18, 18, 54].map(function (x, i) { return boneX(0, 0, 0) && G(x, 10, 1, boneX(0, [100, 116, 104, 80][i], 20), -90 + (i - 1.5) * 8); }).join("") + shape("M-66 6 C-60 80 -34 140 -30 160 H30 C34 140 60 80 66 6 C30 -6 -30 -6 -66 6 Z", BONE, true, 3));
  g += R(420, 230, 190, 14, WOODD, 3) + [0, 1, 2, 3].map(function (i) { return R(436 + i * 42, 176 - (i % 2) * 16, 30, 54 + (i % 2) * 16, ["#7fa08c", "#c98a4e", "#8fb0c0", "#b06a5a"][i], 2.4, 5) + R(443 + i * 42, 166 - (i % 2) * 16, 16, 11, "#6b4a2a", 2); }).join("");
  return g + G(330, 120, 1, circle(0, 0, 50, "#f8f2e4", false, 4) + line(0, 0, Math.cos(t) * 34, Math.sin(t) * 34, INK, 4) + line(0, 0, 0, -24, INK, 5));
}
shot(20, camMove([320, 500, 1.0], [320, 540, 1.08]), function (u, d, t) {
  var c0 = W(20, 9), k = S(u, c0 - 0.3, c0 + 0.1), ct = S(u, c0 + 0.3, c0 + 1.2), g = clinic(t);
  g += bust(190, 420, 1.06, "pia", { t: t, gx: 0.6, gy: 0.9, mouth: "worry", brow: 1 }) + bust(462, 400, 1.12, "doc", { t: t, gx: -0.5, gy: 0.9, brow: -0.3 }) + table(690, t) + shape("M60 730 L590 730 L620 960 L30 960 Z", "#f4efe0", true, 3);
  g += ohand(250, 840, 0.98, { t: t, cuff: "#f6f3ea", cuffD: "#7a5a48", hot: 1 });
  g += G(500, 742 + Math.sin(t * 4) * 5, 1, P_("M0 0 L64 -64", INK, 15) + P_("M0 0 L64 -64", STEEL, 9) + shape("M4 -4 L-38 30 L-8 8 Z", "#dfe4e6", false, 2.4) + mitt(78, -76, 40, WHO.doc.skin));
  g += numBox("1884", 330, 232, u - W(20, 1), 30) + (k < 0.5 ? tag("Philadelphia", 330, 300, u - W(20, 6), INK, 28) : "") + (u > W(20, 7) && k < 0.5 ? tag("William Forbes", 450, 640, u - W(20, 7), BLUE, 30) : "");
  if (k > 0) { var zc = ct > 0 && ct < 1 ? [lerp(-60, 110, ct), 6 + Math.sin(t * 20) * 5] : [120, 60];
    g += '<rect x="-600" y="-600" width="1840" height="2400" fill="#1c1712" opacity="' + f(0.35 * k) + '"/>' + G(320, 560, k, circle(0, 0, 262, PAPER, false, 0) + (function () { var id = "cz" + (++CLIPN); return '<clipPath id="' + id + '"><circle r="256"/></clipPath><g clip-path="url(#' + id + ')"><g transform="scale(1.12) translate(-385 -530)">' + ropes({ t: t, cut: ct, glow: [0, 0, 0.8, 0] }) + '</g>'; })() + G(zc[0], zc[1], 1.5, P_("M0 0 L84 96", INK, 17) + P_("M0 0 L84 96", STEEL, 11) + shape("M10 -6 L-34 -46 C-30 -14 -20 6 -6 12 Z", "#e6eaec", false, 2.6)) + '</g><circle r="258" fill="none" stroke="' + INK + '" stroke-width="7"/><circle r="250" fill="none" stroke="#f8f2e4" stroke-width="5"/>') + tag("Bands cut", 320, 880, u - c0 - 0.9, ORANGE, 38); }
  return g;
});
// 21: جرنال قديم
shot(21, camMove([320, 500, 1.0], [320, 530, 1.1]), function (u, d, t) {
  var a = S(u, 0, 0.6), wk = S(u, W(21, 5), W(21, 8)), fr = S(u, W(21, 11), W(21, 12)), g = table(-700, t) + cup(560, 960, 1, t), n = "";
  n += R(-250, -385, 500, 770, "#efe3c2", 3) + '<rect x="-250" y="-385" width="500" height="770" fill="url(#hatch)" opacity=".15"/>' + '<text x="0" y="-318" text-anchor="middle" style="font:900 50px Georgia,serif;fill:' + INK + '">THE NEWS</text>' + P_("M-225 -298 H225 M-225 -290 H225", INK, 2.6);
  n += T("PIANIST'S HAND", 0, -240, 39, INK, 900) + '<rect x="' + f(-172) + '" y="-222" width="' + f(344 * wk) + '" height="48" fill="#f2c14e" opacity=".75"/>' + T("HEALED IN A WEEK", 0, -184, 37, INK, 900);
  n += R(-226, -150, 452, 300, "#e3d3a8", 2.6) + clipD("M-225 -149 h450 v298 h-450 Z", R(-226, 70, 452, 90, "#fbf8ee", 2) + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (i) { return P_("M" + (-180 + i * 45) + " 70 V150", INK, 2) + (i % 4 === 3 ? "" : R(-192 + i * 45, 70, 24, 44, "#1d1a18", 1.4)); }).join("") + ohand(10, 20, 0.86, { t: t, cuff: "#5b4133", cuffD: "#f6f3ea", lift: [0, 1, 2, 3, 4].map(function (i) { return fr * Math.max(0, Math.sin(t * 6 - i * 0.9)) * 0.8; }) }));
  for (var i = 0; i < 8; i++) n += P_("M-222 " + (182 + i * 24) + " h" + (i === 7 ? 130 : 205) + " M18 " + (182 + i * 24) + " h" + (i === 7 ? 90 : 205), "#8a7a55", 5, ' opacity=".6"');
  g += '<g transform="translate(326 ' + f(lerp(1500, 540, a)) + ') rotate(' + f(lerp(-24, -3, a)) + ')"><rect x="-240" y="-372" width="500" height="770" fill="#000" opacity=".25"/>' + n + '</g>';
  return g + okk(546, 240, u - W(21, 8), 0.95) + tag("All fingers free", 330, 800, u - W(21, 14), OLIVE, 34);
});
// 22: ماتجربش ده في البيت
shot(22, camPush(320, 510, 1.02, 1.12), function (u, d, t) {
  var sh = Math.sin(t * 9) * 7 * clamp(u * 2), sn = 10 + 9 * Math.abs(Math.sin(t * 5)), sc = function (a) { return '<g transform="rotate(' + f(a) + ')">' + shape("M-7 8 L-3 -104 C6 -100 9 -50 9 8 Z", "#dfe4e6", false, 2.6) + '<ellipse cx="' + (a > 0 ? -8 : 8) + '" cy="42" rx="17" ry="26" fill="none" stroke="' + INK + '" stroke-width="13"/><ellipse cx="' + (a > 0 ? -8 : 8) + '" cy="42" rx="17" ry="26" fill="none" stroke="' + ORANGE + '" stroke-width="8"/></g>'; };
  var g = cafe(t) + bust(178, 450, 1.1, "mia", { t: t, gx: 0.8, mouth: "o", brow: 1, tilt: sh, L: [-10, 270], R: [36, 250], La: 40, Ra: -40 }) + bust(478, 446, 1.1, "leo", { t: t, gx: -0.8, gy: 0, mouth: "smirk", one: 1, L: [-22, 238] }) + table(800, t) + cup(84, 872, 0.9, t);
  g += G(430, 662, 1, sc(sn) + sc(-sn) + circle(0, 6, 6, STEEL), -30) + mitt(454, 710, -30, WHO.leo.skin);
  return g + G(412, 645, 1, crossMark(0, 0, 1.9, u - W(22, 1))) + tag("Don't try this!", 385, 925, u - W(22, 1), ORANGE, 42);
});
