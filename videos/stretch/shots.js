// مكتبة مشتركة منسوخة من فيديوهات السكتش اللي فاتت (البيبي والأم وكارت الصفحة).
var STILL = {}, RAW = {};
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
var DRESSM = "#d6a12f", DRESSD = "#b5832a", SLEEVE = "#4f7aa0", SLEEVED = "#3e6385", HAIRM = "#3a2418", LIPS = "#c4535a";
function mom(x, y, s, t, o) {
  o = o || {}; s = s || 1; var b = Math.sin(t * 2.2) * 1.5, g = "", sway = Math.sin(t * 1.8) * 3;
  var leg2 = function (P, col) { var d = poly(P); return '<path d="' + d + '" stroke="' + INK + '" stroke-width="24" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="' + d + '" stroke="' + col + '" stroke-width="18" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'; };
  var shoe = function (x0) { return shape("M" + f(x0 - 16) + " -2 C" + f(x0 - 16) + " -16 " + f(x0 + 22) + " -18 " + f(x0 + 30) + " -4 L" + f(x0 + 30) + " 2 L" + f(x0 - 16) + " 2 Z", "#b8433f", false, 2); };
  var dy0 = 0;
  if (o.kneel) {
    dy0 = 120;
    g += leg2([[-6, -110], [-40, -16], [-120, -12]], "#e0b493") + shoe(-130);
    g += leg2([[-6, -110], [70, -110], [70, -12]], SKINB) + shoe(70);
  } else g += leg2([[-12, -200], [-14, -12]], "#e0b493") + shoe(-14) + leg2([[2, -200], [6, -12]], SKINB) + shoe(6);
  var H = o.hand || [70, -300], hx = H[0], hy = H[1] + b - dy0, sx = 6, sy = -420 + b, L1 = 116, dx = hx - sx, dy = hy - sy, dd = Math.max(1, Math.hypot(dx, dy)), mx = (sx + hx) / 2, my = (sy + hy) / 2, off = Math.sqrt(Math.max(0, L1 * L1 - dd * dd / 4)), ex = mx + dy / dd * off, ey = my + dx / dd * off;
  if (ey < my) { ex = mx - dy / dd * off; ey = my - dx / dd * off; }
  var body = "";
  // الشعر اللي ورا (ديل حصان طويل)
  body += circle(-44, -536, 26, HAIRM, false, 1.8) + '<path d="M-60 -546 q14 -12 30 -4 M-62 -530 q16 -8 34 0" stroke="#5a3a28" stroke-width="2" fill="none"/>';
  // الدراع اللي ورا
  body += '<path d="M-6 -420 L-14 -268" stroke="' + INK + '" stroke-width="22" stroke-linecap="round"/><path d="M-6 -420 L-14 -268" stroke="' + SLEEVED + '" stroke-width="16" stroke-linecap="round"/>' + circle(-14, -262, 9, SKINB, false, 1.8);
  // الفستان
  body += shape("M-30 -428 Q2 -456 32 -430 L40 -300 L62 -110 Q4 -96 -58 -110 L-36 -300 Z", DRESSM, true, 2.4) + '<path d="M-36 -300 Q2 -290 40 -300" stroke="' + INK + '" stroke-width="2.4" fill="none"/>' + line(8, -290, 14, -114, INK, 1.4, ' opacity=".45"');
  // الرقبة والراس
  body += R(-8, -470, 16, 26, SKINB, 2) + circle(4, -506, 38, SKINB, false, 2.4) + '<path d="M40 -510 q11 9 0 17" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2.2"/>';
  // الشعر من فوق وقدام
  body += '<path d="M-34 -496 C-44 -556 20 -568 44 -526 C34 -532 18 -536 6 -530 C0 -518 -8 -510 -16 -504 C-20 -490 -26 -478 -34 -496 Z" fill="' + HAIRM + '" stroke="' + INK + '" stroke-width="1.8"/>' + "";
  body += circle(-10, -500, 7, SKINB, false, 1.6) + circle(-10, -488, 4, ORANGE, false, 1.2);   // الودن والحلق
  body += circle(24, -512, 4, INK, false, 0) + line(24, -516, 34, -520, INK, 2) + line(26, -518, 32, -524, INK, 1.6);   // العين والرموش
  if (o.shout) { var m = 0.75 + 0.25 * Math.abs(Math.sin(t * 9)); body += line(12, -530, 32, -522, INK, 3.2) + E(30, -484, 7, 11 * m, "#5a2a22", 1.8, ' style="stroke:' + LIPS + '"') + '<path d="M2 -470 q14 6 30 -2" stroke="' + SKINS + '" stroke-width="2" fill="none"/>'; }
  else if (o.smile) body += line(16, -528, 30, -528, INK, 2.6) + '<path d="M22 -490 q8 6 14 -2" stroke="' + LIPS + '" stroke-width="3" fill="none" stroke-linecap="round"/>' + circle(14, -494, 7, "#f0a58e", false, 0);
  else body += line(16, -526, 30, -524, INK, 2.6) + line(24, -486, 34, -487, LIPS, 3);
  // الدراع اللي قدام
  body += '<path d="M' + f(sx) + ' ' + f(sy) + ' L' + f(ex) + ' ' + f(ey) + ' L' + f(hx) + ' ' + f(hy) + '" stroke="' + INK + '" stroke-width="22" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M' + f(sx) + ' ' + f(sy) + ' L' + f(ex) + ' ' + f(ey) + ' L' + f(hx) + ' ' + f(hy) + '" stroke="' + SLEEVE + '" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" fill="none"/>' + circle(hx, hy, 10, SKINB, false, 2);
  g += '<g transform="translate(0 ' + dy0 + ')">' + body + '</g>';
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')">' + g + '</g>';
}

// مراية: بيعكس الرسمة حوالين x
function flip(x, inner) { return '<g transform="translate(' + f(2 * x) + ' 0) scale(-1 1)">' + inner + '</g>'; }

// ══════════════ البيبي (هيكل مفاصل) ══════════════
// كل وضع: hip الورك، s1 s2 الضهر، nk قاعدة الرقبة، hd نص الراس، sh الكتف، elF/haF الدراع اللي قدام، elB/haB اللي ورا، knF/ftF و knB/ftB الرجلين.
// الإحداثيات محلية: الأرض y = 0، والبيبي وشه لليمين (+x). الراس نص قطرها 44.
var SKINB = "#f2c7a6", SKINS = "#e3a98a";
var ONES = "#9cc9bd", ONESD = "#78a99c", DIAP = "#f6f1e4", HAIRB = "#7a5236", BLUSH = "#f0a08e", MUSC = "#c4524a", PILLA = "#e8cf9c", PILLB = "#c9b6d9", RUG = "#d7bf98", FLOORC = "#e6d6b6";
var SIT = { hip: [0, -34], s1: [2, -74], s2: [4, -112], nk: [6, -140], hd: [12, -188], sh: [6, -126], elF: [28, -86], haF: [52, -50], elB: [14, -86], haB: [38, -52], knF: [62, -24], ftF: [110, -14], knB: [56, -20], ftB: [102, -10] };
var SLUMP = { hip: [0, -34], s1: [16, -72], s2: [42, -98], nk: [66, -108], hd: [104, -94], sh: [56, -102], elF: [66, -62], haF: [76, -26], elB: [52, -62], haB: [62, -24], knF: [62, -24], ftF: [110, -14], knB: [56, -20], ftB: [102, -10] };
var CHIN = { hip: [0, -34], s1: [4, -74], s2: [10, -110], nk: [16, -136], hd: [50, -122], sh: [12, -124], elF: [30, -84], haF: [52, -50], elB: [18, -84], haB: [38, -52], knF: [62, -24], ftF: [110, -14], knB: [56, -20], ftB: [102, -10] };
var TRIPOD = { hip: [0, -34], s1: [8, -72], s2: [18, -108], nk: [28, -134], hd: [44, -180], sh: [24, -122], elF: [54, -76], haF: [82, -12], elB: [44, -78], haB: [70, -10], knF: [64, -24], ftF: [118, -12], knB: [52, -20], ftB: [96, -8] };
var NEWB = { hip: [-6, -60], s1: [-46, -86], s2: [-60, -128], nk: [-48, -166], hd: [-8, -190], sh: [-44, -152], elF: [-8, -132], haF: [2, -158], elB: [-18, -128], haB: [-8, -150], knF: [44, -92], ftF: [22, -46], knB: [34, -82], ftB: [14, -40] };
var PRONE = { hip: [-90, -30], s1: [-50, -32], s2: [-10, -34], nk: [24, -36], hd: [66, -40], sh: [14, -34], elF: [28, -8], haF: [60, -8], elB: [20, -8], haB: [50, -8], knF: [-140, -20], ftF: [-186, -24], knB: [-140, -16], ftB: [-188, -12] };
var LIFT = { hip: [-90, -30], s1: [-50, -32], s2: [-12, -36], nk: [22, -44], hd: [50, -98], sh: [12, -38], elF: [24, -8], haF: [58, -8], elB: [16, -8], haB: [48, -8], knF: [-140, -20], ftF: [-186, -24], knB: [-140, -16], ftB: [-188, -12] };
var PUSH = { hip: [-90, -30], s1: [-58, -40], s2: [-28, -66], nk: [-4, -96], hd: [24, -146], sh: [-8, -86], elF: [4, -46], haF: [14, -8], elB: [-4, -46], haB: [6, -8], knF: [-140, -20], ftF: [-186, -24], knB: [-140, -16], ftB: [-188, -12] };
var CRAWL = { hip: [-70, -112], s1: [-34, -100], s2: [4, -102], nk: [36, -118], hd: [74, -150], sh: [30, -112], elF: [38, -58], haF: [44, -8], elB: [26, -58], haB: [30, -8], knF: [-60, -8], ftF: [-130, -10], knB: [-74, -8], ftB: [-142, -10] };
var FALL = { hip: [0, -34], s1: [40, -44], s2: [80, -48], nk: [114, -50], hd: [158, -46], sh: [104, -54], elF: [78, -30], haF: [58, -20], elB: [72, -30], haB: [52, -18], knF: [62, -24], ftF: [110, -14], knB: [56, -20], ftB: [102, -10] };
var STAND = { hip: [0, -150], s1: [0, -180], s2: [0, -208], nk: [0, -236], hd: [4, -282], sh: [2, -224], elF: [8, -184], haF: [14, -146], elB: [-2, -184], haB: [4, -146], knF: [6, -78], ftF: [12, -6], knB: [-6, -78], ftB: [-4, -6] };
function lp(a, b, k) { return [lerp(a[0], b[0], k), lerp(a[1], b[1], k)]; }
function lerpPose(A, B, k) { k = clamp(k); var P = {}; for (var j in A) P[j] = lp(A[j], B[j], k); return P; }
// نقط ناعمة على منحنى بيعدّي على كل النقط
function crPts(P, n) {
  var out = [];
  for (var i = 0; i < P.length - 1; i++) { var p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(P.length - 1, i + 2)];
    for (var j = 0; j < n; j++) { var u = j / n, u2 = u * u, u3 = u2 * u; out.push([0, 1].map(function (c) { return 0.5 * (2 * p1[c] + (-p0[c] + p2[c]) * u + (2 * p0[c] - 5 * p1[c] + 4 * p2[c] - p3[c]) * u2 + (-p0[c] + 3 * p1[c] - 3 * p2[c] + p3[c]) * u3); })); } }
  out.push(P[P.length - 1]); return out;
}
// العمود الفقري: من الورك لقاعدة الراس
function spinePath(P) { var hb = lp(P.nk, P.hd, 0.38); return crPts([P.hip, P.s1, P.s2, P.nk, hb], 8); }
// فقرات على طول الضهر. hl: {from, to, col} جزء منوّر (0 = الورك، 1 = الرقبة)
function vertebrae(P, hl, t) {
  var S = spinePath(P), n = 16, s = "";
  var d = smooth(S); s += '<path d="' + d + '" stroke="' + INK + '" stroke-width="9" fill="none" stroke-linecap="round" opacity=".35"/>';
  (hl || []).forEach(function (h) { var a = Math.floor(h.from * (S.length - 1)), b = Math.ceil(h.to * (S.length - 1)), sub = S.slice(a, b + 1); if (sub.length > 1 && h.k > 0) s += '<path d="' + smooth(sub) + '" stroke="' + (h.col || ORANGE) + '" stroke-width="' + f(26 + 4 * Math.sin(t * 5)) + '" fill="none" stroke-linecap="round" opacity="' + f(0.45 * h.k) + '"/>'; });
  for (var i = 0; i < n; i++) { var p = i / (n - 1), q = along(S, p), q2 = along(S, Math.min(1, p + 0.02)), q1 = along(S, Math.max(0, p - 0.02)), a = Math.atan2(q2[1] - q1[1], q2[0] - q1[0]) * 57.3;
    s += G(q[0], q[1], 1, R(-5, -7, 10, 14, BONE, 1.6, 3), a + 90); }
  return s;
}
// عضلات الضهر والرقبة: شريط على ناحية الضهر. k القوة (0 ضعيفة، 1 قوية)
function muscles(P, k, col, t) {
  var S = spinePath(P), pts = [];
  for (var i = 0; i < S.length; i++) { var a = S[Math.max(0, i - 1)], b = S[Math.min(S.length - 1, i + 1)], tx = b[0] - a[0], ty = b[1] - a[1], L0 = Math.hypot(tx, ty) || 1; pts.push([S[i][0] + ty / L0 * 16, S[i][1] - tx / L0 * 16]); }
  var w = 4 + 10 * k;
  return '<path d="' + smooth(pts) + '" stroke="' + (col || MUSC) + '" stroke-width="' + f(w + Math.sin(t * 4) * 0.8) + '" fill="none" stroke-linecap="round" opacity="' + f(0.45 + 0.4 * k) + '"' + (k < 0.4 ? ' stroke-dasharray="10 7"' : "") + '/>';
}
function babyHead(o, t) {
  var g = "";
  g += circle(-10, 4, 11, SKINB, false, 2);   // الودن
  g += circle(0, 0, 44, SKINB, false, 2.4);
  g += '<path d="M-30 -30 C-20 -50 14 -52 30 -34 C14 -40 -6 -40 -30 -30 Z" fill="' + HAIRB + '" stroke="' + INK + '" stroke-width="1.6"/><path d="M2 -44 q8 -14 -4 -20 q14 0 12 14" stroke="' + HAIRB + '" stroke-width="4" fill="none" stroke-linecap="round"/>';
  g += circle(24, 14, 8, BLUSH, false, 0).replace("<circle", '<circle opacity=".7"');
  g += '<path d="M42 -2 q8 6 0 12" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2"/>';   // المناخير
  if (o.sleep) g += '<path d="M16 -8 q7 6 14 0" stroke="' + INK + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
  else { var bl = Math.abs(Math.sin(t * 0.9)) > 0.97 ? 0.2 : 1; g += E(24, -8, 4.5, 6 * bl, INK, 0) + circle(25.5, -10, 1.6, "#fff", false, 0); }
  if (o.cry) g += E(32, 22, 7, 6 + 2 * Math.abs(Math.sin(t * 8)), "#7a3a30", 1.6);
  else if (o.smile) g += '<path d="M26 18 q8 8 14 -1" stroke="' + INK + '" stroke-width="2.4" fill="' + "#c4535a" + '" stroke-linecap="round"/>';
  else g += '<path d="M28 22 q6 2 10 -1" stroke="' + INK + '" stroke-width="2.2" fill="none" stroke-linecap="round"/>';
  if (o.worry) g += line(16, -20, 30, -16, INK, 2);
  return g;
}
// o: xray (0..1 بيشفّف الجسم ويبيّن الضهر)، hl (أجزاء منوّرة في الضهر)، mus (عضلات: قوة 0..1)، musCol، sleep، cry، smile
function baby(x, y, s, P, t, o) {
  o = o || {}; var g = "", xr = clamp(o.xray || 0);
  var limb = function (a, b, c, w, col) { return tube([a, b, c], w, col); };
  var body = "";
  body += limb(P.hip, P.knB, P.ftB, 24 * (o.legW || 1), ONESD) + E(P.ftB[0] + 6, P.ftB[1] - 2, 14, 10, SKINB, 2);
  body += limb(P.sh, P.elB, P.haB, 17, ONESD) + circle(P.haB[0], P.haB[1], 9, SKINB, false, 1.8);
  var S = crPts([P.hip, P.s1, P.s2, P.nk], 6);
  body += tube(S, 58, ONES) + '<path d="' + smooth(S) + '" stroke="url(#hatch)" stroke-width="56" fill="none" stroke-linecap="round"/>';
  body += circle(P.hip[0], P.hip[1], 30, DIAP, false, 2.2);
  body += tube([P.nk, lp(P.nk, P.hd, 0.5)], 22, SKINB);
  body += limb(P.hip, P.knF, P.ftF, 25 * (o.legW || 1), ONES) + E(P.ftF[0] + 6, P.ftF[1] - 2, 15, 10, SKINB, 2);
  var a = Math.atan2(P.hd[1] - P.nk[1], P.hd[0] - P.nk[0]) * 57.3 + 90;
  body += G(P.hd[0], P.hd[1], 1, babyHead(o, t), a);
  var front = limb(P.sh, P.elF, P.haF, 18, ONES) + circle(P.haF[0], P.haF[1], 10, SKINB, false, 2);
  g += xr > 0 ? '<g opacity="' + f(1 - 0.55 * xr) + '">' + body + front + '</g>' : body;
  if (o.mus != null) g += muscles(P, o.mus, o.musCol, t);
  if (xr > 0) g += op(xr, vertebrae(P, o.hl, t));
  if (xr <= 0) g += front;
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')' + (o.rot ? ' rotate(' + f(o.rot) + ')' : "") + '">' + g + '</g>';
}
function pillow(x, y, w, h, rot, col) { return G(x, y, 1, shape("M" + f(-w / 2) + " 0 C" + f(-w / 2) + " " + f(-h * 0.7) + " " + f(-w * 0.35) + " " + f(-h / 2) + " 0 " + f(-h / 2) + " C" + f(w * 0.35) + " " + f(-h / 2) + " " + f(w / 2) + " " + f(-h * 0.7) + " " + f(w / 2) + " 0 C" + f(w / 2) + " " + f(h * 0.7) + " " + f(w * 0.35) + " " + f(h / 2) + " 0 " + f(h / 2) + " C" + f(-w * 0.35) + " " + f(h / 2) + " " + f(-w / 2) + " " + f(h * 0.7) + " " + f(-w / 2) + " 0 Z", col || PILLA, true, 2.4) + line(-w * 0.3, 0, w * 0.3, 0, INK, 1.4, ' opacity=".35"'), rot || 0); }
var FL = 780;
function room(t) { return paper() + R(-600, FL, 1840, 700, FLOORC, 0) + '<rect x="-600" y="' + FL + '" width="1840" height="700" fill="url(#hatch)" opacity=".5"/>' + line(-600, FL, 1240, FL, INK, 3) + E(300, FL + 40, 300, 46, RUG, 2.4) + E(300, FL + 40, 250, 34, "none", 1.6, ' stroke-dasharray="6 6"'); }
// صندوق "أشعة": كارت غامق بتظليل أبيض
function xcard(x, y, w, h) { return card(x, y, w, h, "#f8f2e4"); }
function warnSign(x, y, s, t) { var b = 0.75 + 0.25 * Math.sin(t * 7); return G(x, y, s * b, shape("M0 -46 L44 32 L-44 32 Z", "#f2c14e", false, 3) + T("!", 0, 24, 50, INK, 900)); }
function carSeat(x, y, s, t) {
  return G(x, y, s, shape("M-120 -10 C-130 -120 -96 -200 -40 -210 L-20 -200 C-60 -170 -70 -90 -40 -40 L80 -40 C110 -40 120 -20 110 0 L-110 0 Z", "#5b6b7a", true, 2.6) + '<path d="M-110 -110 C-60 -240 70 -240 110 -60" stroke="' + INK + '" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M-110 -110 C-60 -240 70 -240 110 -60" stroke="#8a96a2" stroke-width="10" fill="none" stroke-linecap="round"/>' + E(0, 0, 130, 14, "#3f4a55", 2));
}
function bouncer(x, y, s, t) {
  var b = Math.sin(t * 3) * 4;
  return G(x, y, s, '<path d="M-120 0 L120 0 L70 -60 Z" stroke="' + INK + '" stroke-width="6" fill="none" stroke-linejoin="round"/><path d="M-120 0 L120 0 L70 -60 Z" stroke="#b9bcc0" stroke-width="3" fill="none" stroke-linejoin="round"/>' + shape("M-110 " + f(-40 + b) + " C-100 " + f(-130 + b) + " -40 " + f(-150 + b) + " 0 " + f(-90 + b) + " L90 " + f(-70 + b) + " C100 " + f(-50 + b) + " 80 " + f(-36 + b) + " 60 " + f(-36 + b) + " Z", "#d98f7a", true, 2.6));
}
function hourBar(x, y, w, k, col, label, icon) { return R(x, y, w, 46, "#ece2cc", 2.4, 23) + (k > 0.02 ? R(x + w - w * k, y, w * k, 46, col, 2.4, 23) : "") + T(label, x + w / 2, y - 18, 28, INK, 900) + icon; }
function airway(k, t) {   // مجرى الهوا: أنبوبة بتتطبق في النص لما الراس تنزل
  var bend = k * 70, P = [[0, -150], [0, -60], [bend * 0.5, 0], [0, 60], [0, 150]], w = 34 * (1 - 0.72 * k), s = "";
  s += '<path d="' + smooth(P) + '" stroke="' + INK + '" stroke-width="' + f(70) + '" fill="none" stroke-linecap="round"/><path d="' + smooth(P) + '" stroke="#e8a59b" stroke-width="64" fill="none" stroke-linecap="round"/>';
  s += '<path d="' + smooth([[0, -150], [0, -60]]) + '" stroke="#f8f2e4" stroke-width="34" fill="none"/><path d="' + smooth([[0, 60], [0, 150]]) + '" stroke="#f8f2e4" stroke-width="34" fill="none"/>';
  s += '<path d="' + smooth(P) + '" stroke="#f8f2e4" stroke-width="' + f(w) + '" fill="none"/>';
  for (var i = 0; i < 7; i++) { var p = (t * 0.5 * (1 - 0.8 * k) + i / 7) % 1, q = along(crPts(P, 6), p); s += circle(q[0], q[1], 7 * (1 - 0.5 * k), "#7fb0d0", false, 1.4); }
  for (var j = 0; j < 8; j++) s += line(-30, -140 + j * 38, -22, -140 + j * 38, INK, 2, ' opacity=".35"') + line(22 + (j > 2 && j < 6 ? bend * 0.5 : 0), -140 + j * 38, 30 + (j > 2 && j < 6 ? bend * 0.5 : 0), -140 + j * 38, INK, 2, ' opacity=".35"');
  return s;
}


// ══ الأم الجديدة (مشاهد ٠–٢): قاعدة على ركبها من الجنب، وشها لليمين، شعر طويل مفرود، بلوزة وردي بكم طويل وبنطلون بيج واسع ══
var HAIRS = "#2b1d16", HAIRS2 = "#4a3226", BLOUSE = "#cf7f86", BLOUSED = "#ad6068", TROUS = "#cbb38c", TROUSD = "#ab9370";
function mama(x, y, s, t, o) {
  o = o || {}; var g = "", b = Math.sin(t * 2.2) * 1.5, sw = Math.sin(t * 1.6) * 3;
  var leg = function (P, col, w) { var d = poly(P); return '<path d="' + d + '" stroke="' + INK + '" stroke-width="' + (w + 6) + '" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="' + d + '" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'; };
  // الرجلين: قاعدة على كعوبها، الركبة قدام على الأرض
  var up = 0;
  if (o.stand) {   // واقفة: رجلين مفرودين ببنطلون واسع، والجسم كله بيطلع لفوق
    up = 200;
    g += shape("M-30 -284 L-38 -12 L-6 -12 L0 -200 Z", TROUSD, true, 2.4) + E(-20, -8, 22, 9, SKINB, 2);
    g += shape("M-14 -284 L32 -284 L36 -12 L0 -12 Z", TROUS, true, 2.4) + E(22, -8, 24, 9, SKINB, 2) + line(16, -270, 18, -30, INK, 1.4, ' opacity=".4"');
  } else {
  g += leg([[-6, -66], [92, -30], [-30, -16]], TROUSD, 40) + E(-44, -12, 20, 10, SKINB, 2);
  g += leg([[0, -60], [100, -26], [-20, -14]], TROUS, 40) + E(-34, -10, 20, 10, SKINB, 2) + line(30, -50, 90, -30, INK, 1.4, ' opacity=".4"');
  }
  var by = b, body = "";
  // الشعر اللي ورا (طويل ومفرود لحد نص الضهر)
  body += '<path d="M14 -418 C-30 -426 -52 -396 -54 -350 C-56 ' + f(-300) + ' ' + f(-58 + sw) + ' -250 ' + f(-52 + sw) + ' -208 L' + f(-14 + sw * 0.6) + ' -214 C-16 -260 -14 -310 -6 -350 Z" fill="' + HAIRS + '" stroke="' + INK + '" stroke-width="2"/>';
  for (var i = 0; i < 4; i++) body += '<path d="M' + f(-44 + i * 9) + ' -360 C' + f(-48 + i * 9) + ' -300 ' + f(-46 + i * 9 + sw) + ' -260 ' + f(-44 + i * 9 + sw) + ' -222" stroke="' + HAIRS2 + '" stroke-width="1.6" fill="none"/>';
  // الدراع اللي ورا (على الرجل)
  body += leg([[-4, -296], [-10, -220], [40, -180]], BLOUSED, 22) + circle(46, -178, 10, SKINB, false, 1.8);
  // البلوزة
  body += shape("M-30 -300 Q0 -322 32 -300 L42 -140 Q2 -126 -42 -136 Z", BLOUSE, true, 2.4) + '<path d="M-40 -164 Q0 -154 41 -166" stroke="' + INK + '" stroke-width="2" fill="none"/>';
  body += '<path d="M-6 -304 L4 -280 L14 -304" stroke="' + INK + '" stroke-width="1.8" fill="none"/>';
  // الرقبة والراس
  body += R(-7, -340, 16, 30, SKINB, 2) + circle(6, -378, 36, SKINB, false, 2.4) + '<path d="M40 -382 q10 9 0 17" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2.2"/>';
  // الشعر من فوق: فرق على الجنب وخصلة نازلة قدام الودن
  body += '<path d="M-32 -372 C-40 -420 20 -432 44 -394 C30 -404 12 -406 0 -398 C-8 -380 -10 -360 -12 -300 L-24 -300 C-28 -330 -30 -352 -32 -372 Z" fill="' + HAIRS + '" stroke="' + INK + '" stroke-width="1.8"/>';
  body += '<path d="M-4 -396 C-10 -370 -12 -340 -14 -306" stroke="' + HAIRS2 + '" stroke-width="1.6" fill="none"/>';
  body += circle(-4, -352, 3.5, "#f4efe0", false, 1.2);   // حلق لولي صغير
  body += circle(24, -384, 4, INK, false, 0) + line(24, -388, 34, -392, INK, 2) + line(14, -398, 32, -400, HAIRS, 2.6);
  if (o.smile) body += '<path d="M22 -360 q8 7 15 -1" stroke="#b8434f" stroke-width="3" fill="none" stroke-linecap="round"/>' + circle(18, -366, 7, "#f0a58e", false, 0).replace("<circle", '<circle opacity=".7"');
  else body += line(24, -358, 35, -359, "#b8434f", 3);
  // الدراع اللي قدام: من الكتف لـo.hand
  var H = o.hand || [70, -200], sx = 8, sy = -294, hx = H[0], hy = H[1] + by - 60 + up, L1 = 82, dx = hx - sx, dy = hy - sy, dd = Math.max(1, Math.hypot(dx, dy)), mx = (sx + hx) / 2, my = (sy + hy) / 2, off = Math.sqrt(Math.max(0, L1 * L1 - dd * dd / 4)), ex = mx - dy / dd * off, ey = my + dx / dd * off;
  if (ey < my) { ex = mx + dy / dd * off; ey = my - dx / dd * off; }
  body += leg([[sx, sy], [ex, ey], [hx, hy]], BLOUSE, 22) + circle(hx, hy, 11, SKINB, false, 2);
  g += '<g transform="translate(0 ' + f(by + 60 - up) + ')">' + body + '</g>';
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')">' + g + '</g>';
}

// ══════════════ المشاهد ══════════════
var BX = 230, BY = FL + 20, BS = 1.45, SB = 0.95, MX = 500, MS = 1.2;   // SB وMS: مقاس البيبي والأم في مشاهد ٠–٢   // مكان البيبي على السجادة
function pillowsAround(k, sc) { sc = sc || 1; var s = ""; var P = [[-90, -60, 120, 70, -70, PILLB], [170, -40, 150, 64, 8, PILLA], [-20, 10, 200, 54, 0, PILLA]]; P.forEach(function (q, i) { var kk = pop(k * 3 - i); if (kk > 0) s += G(BX + q[0] * sc, BY + q[1] * sc, kk * sc, pillow(0, 0, q[2], q[3], q[4], q[5])); }); return s; }
function clockC(x, y, r, frac, t, col) { var a = frac * 6.283 - 1.5708, s = circle(x, y, r, "#f8f2e4", false, 3); for (var i = 0; i < 12; i++) { var b = i / 12 * 6.283; s += line(x + Math.cos(b) * r * 0.82, y + Math.sin(b) * r * 0.82, x + Math.cos(b) * r * 0.92, y + Math.sin(b) * r * 0.92, INK, 3); } s += '<path d="M' + x + ' ' + y + ' L' + f(x) + ' ' + f(y - r * 0.9) + ' A' + f(r * 0.9) + ' ' + f(r * 0.9) + ' 0 ' + (frac > 0.5 ? 1 : 0) + ' 1 ' + f(x + Math.cos(a) * r * 0.9) + ' ' + f(y + Math.sin(a) * r * 0.9) + ' Z" fill="' + (col || ORANGE) + '" opacity=".35"/>'; return s + line(x, y, x + Math.cos(a) * r * 0.8, y + Math.sin(a) * r * 0.8, INK, 5) + circle(x, y, 8, INK, false, 0); }

// ══════════════ فيديو التكريع ══════════════
var FL2 = 930;
function room2(t) { return paper() + R(-600, FL2, 1840, 700, FLOORC, 0) + '<rect x="-600" y="' + FL2 + '" width="1840" height="700" fill="url(#hatch)" opacity=".5"/>' + line(-600, FL2, 1240, FL2, INK, 3) + R(430, 250, 150, 190, "#dfe9ee", 2.6, 4) + line(505, 250, 505, 440, INK, 2) + line(430, 345, 580, 345, INK, 2) + R(420, 440, 170, 14, WOOD, 2); }
// البيبي على ضهره (راسه شمال، وشه لفوق)
var BACK = { hip: [0, -34], s1: [-40, -32], s2: [-80, -32], nk: [-116, -34], hd: [-160, -42], sh: [-104, -38], elF: [-92, -86], haF: [-70, -112], elB: [-102, -82], haB: [-84, -106], knF: [40, -92], ftF: [82, -70], knB: [30, -86], ftB: [72, -62] };
var CURL = { hip: [0, -34], s1: [-40, -32], s2: [-80, -32], nk: [-116, -34], hd: [-160, -42], sh: [-104, -38], elF: [-92, -86], haF: [-70, -112], elB: [-102, -82], haB: [-84, -106], knF: [-20, -112], ftF: [24, -96], knB: [-28, -104], ftB: [14, -88] };
// ── الست استايل ٣: طرحة موف، كارديجان أخضر زرعي طويل، بلوزة كريمي، جينز واسع، باليرينا كراميل ──
var HIJ = "#9b86b8", HIJD = "#7d6a99", CARD3 = "#8fa47e", CARD3D = "#71865f", TOP3 = "#f1e6d0", JEAN = "#4a5873", JEAND = "#3a4660", SHOE3 = "#b9773f", ONES2 = "#f3dc8c", ONES2D = "#e6cd78";
function limb3(P, col, w) { var d = poly(P); return '<path d="' + d + '" stroke="' + INK + '" stroke-width="' + (w + 6) + '" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="' + d + '" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'; }
// بيبي صغير من قدام (للشيلة على الكتف)
function babyF(o, t) {
  o = o || {}; var g = "";
  g += shape("M-26 10 C-34 40 -30 78 -10 92 L22 92 C34 70 30 36 18 10 Z", ONES2, true, 2.2);
  g += limb3([[-14, 88], [-20, 118]], ONES2, 16) + circle(-20, 122, 8, SKINB, false, 1.6) + limb3([[12, 88], [8, 118]], ONES2D, 16) + circle(8, 122, 8, SKINB, false, 1.6);
  g += circle(0, -4, 30, SKINB, false, 2.2) + '<path d="M-20 -26 q8 -10 18 -4 q6 -8 14 0" stroke="' + HAIRB + '" stroke-width="2.2" fill="none"/>' + circle(-26, -2, 6, SKINB, false, 1.6);
  if (o.stain) g += E(4, 40, 12, 8, "#fbfaf2", 1.4);
  if (o.cry) g += '<path d="M-10 -8 l6 -3 M16 -8 l-6 -3" stroke="' + INK + '" stroke-width="2.2"/>' + E(3, 12, 7, 5 + 2 * Math.abs(Math.sin(t * 8)), "#7a3a30", 1.4);
  else if (o.burp) g += '<path d="M-10 -6 q4 3 8 0" stroke="' + INK + '" stroke-width="2" fill="none"/><path d="M4 -6 q4 3 8 0" stroke="' + INK + '" stroke-width="2" fill="none"/>' + E(2, 10, 6, 5, "#b8434f", 1.4);
  else if (o.sleep) g += '<path d="M-10 -6 q4 3 8 0" stroke="' + INK + '" stroke-width="2" fill="none"/><path d="M4 -6 q4 3 8 0" stroke="' + INK + '" stroke-width="2" fill="none"/>' + '<path d="M-2 8 q5 3 10 0" stroke="#b8434f" stroke-width="2.2" fill="none"/>';
  else g += circle(-4, -6, 2.6, INK, false, 0) + circle(10, -6, 2.6, INK, false, 0) + '<path d="M-2 8 q5 4 10 0" stroke="#b8434f" stroke-width="2.4" fill="none"/>';
  return g;
}
function patMarks(x, y, t, k) { if (k <= 0) return ""; var p = Math.abs(Math.sin(t * 6)); return op(k * p, '<path d="M' + f(x) + ' ' + f(y - 8) + ' q8 8 0 16 M' + f(x + 10) + ' ' + f(y - 16) + ' q14 14 0 32" stroke="' + ORANGE + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>'); }
// o: smile, hold (بيبي على كتفها)، lap (قاعدة والبيبي قاعد على رجلها)، prone (قاعدة والبيبي نايم على بطنه على رجلها)، pat (بتطبطب)، bcry/bburp/bstain (وش البيبي)
function mama3(x, y, s, t, o) {
  o = o || {}; var g = "", b = Math.sin(t * 2.2) * 1.5, pat = o.pat ? -Math.abs(Math.sin(t * 6)) * 12 : 0, sit = o.lap || o.prone, dy = sit ? 90 : 0;
  if (sit) {
    g += R(-90, -170, 130, 18, WOOD, 2.2, 3) + R(-90, -440, 18, 290, WOOD, 2.2, 3) + R(-84, -152, 12, 152, WOOD, 2) + R(22, -152, 12, 152, WOOD, 2);
    g += limb3([[-30, -186], [86, -176], [90, -14]], JEAND, 38) + shape("M70 -14 C68 -2 104 0 110 -8 L100 -14 Z", SHOE3, false, 2);
    g += limb3([[-20, -180], [96, -170], [102, -14]], JEAN, 40) + shape("M82 -14 C80 -2 118 0 122 -8 L112 -14 Z", SHOE3, false, 2);
  } else {
    g += shape("M-30 -250 L-36 -14 L-4 -14 L2 -190 Z", JEAND, true, 2.4) + shape("M-38 -14 C-40 -2 -6 -2 2 -10 L-4 -14 Z", SHOE3, false, 2);
    g += shape("M-16 -250 L30 -250 L36 -14 L2 -14 Z", JEAN, true, 2.4) + shape("M0 -14 C-2 -2 40 0 44 -8 L36 -14 Z", SHOE3, false, 2) + line(14, -236, 18, -30, "#2e3850", 1.4, ' opacity=".5"');
  }
  var u = "";
  u += shape("M-26 -400 Q2 -414 30 -400 L36 -240 Q2 -230 -34 -240 Z", TOP3, false, 2.4);
  u += shape("M-30 -404 Q-16 -410 -4 -404 L6 -330 L" + (sit ? "10 -236 Q-14 -228 -40 -236" : "14 -150 Q-14 -142 -46 -152") + " L-38 -300 Z", CARD3, true, 2.4);
  u += shape("M22 -398 Q30 -404 36 -396 L" + (sit ? "40 -240 Q34 -236 26 -238" : "46 -160 Q36 -154 26 -158") + " L22 -300 Z", CARD3D, true, 2.2);
  var back = "", front = "", bb = "";
  if (o.hold) {
    back = limb3([[-8, -392], [6, -300], [62, -276]], CARD3D, 22) + circle(66, -276, 11, SKINB, false, 1.8);
    bb = '<g transform="translate(58 -398) scale(0.92) rotate(6)">' + babyF({ burp: o.bburp, cry: o.bcry, sleep: o.bsleep, stain: o.bstain }, t) + '</g>';
    front = limb3([[14, -392], [48, -318 + pat * 0.4], [86, -346 + pat]], CARD3, 22) + '<path d="M84 ' + f(-358 + pat) + ' q16 -2 18 12 q-6 10 -18 6 Z" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2"/>' + (o.pat ? patMarks(112, -354, t, 1) : "");
  } else if (o.lap) {
    bb = baby(60, -196, 0.62, SIT, t, { smile: !o.bcry, cry: o.bcry, sleep: o.bburp });
    back = limb3([[-8, -392], [-30, -300], [34, -266 + pat]], CARD3D, 22) + circle(38, -266 + pat, 11, SKINB, false, 1.8);
    front = limb3([[14, -392], [70, -330], [88, -300]], CARD3, 22) + '<path d="M84 -306 q18 -4 22 8 q-8 10 -22 4 Z" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2"/>' + (o.pat ? patMarks(10, -270, t, 1) : "");
  } else if (o.prone) {
    bb = baby(60, -206, 0.62, PRONE, t, { smile: 1 });
    back = limb3([[-8, -392], [-20, -300], [0, -250]], CARD3D, 22) + circle(2, -246, 10, SKINB, false, 1.8);
    front = limb3([[14, -392], [40, -300], [30, -262 + pat]], CARD3, 22) + '<path d="M18 ' + f(-268 + pat) + ' q14 -8 26 0 q-4 10 -26 6 Z" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2"/>' + (o.pat ? patMarks(34, -300, t, 1) : "");
  } else {
    back = limb3([[-8, -392], [-22, -310], [-14, -236]], CARD3D, 22) + circle(-14, -230, 10, SKINB, false, 1.8);
    front = limb3([[14, -392], [22, -312], [34, -236]], CARD3, 22) + circle(36, -230, 11, SKINB, false, 2);
  }
  // الراس والطرحة
  var h = "";
  h += shape("M-44 -460 C-56 -520 -8 -556 34 -530 C58 -512 60 -470 50 -440 C60 -420 54 -394 30 -386 L-38 -380 C-52 -400 -50 -430 -44 -460 Z", HIJ, true, 2.4);
  h += shape("M8 -514 C34 -516 46 -494 44 -470 C44 -452 34 -436 16 -436 C4 -436 -2 -450 -2 -470 C-2 -494 0 -512 8 -514 Z", SKINB, false, 2.2);
  h += '<path d="M44 -480 q8 6 2 13" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2"/>';
  h += '<path d="M6 -516 C-8 -500 -10 -460 4 -436 C14 -426 34 -428 44 -440" stroke="' + HIJD + '" stroke-width="7" fill="none" stroke-linecap="round"/>';
  h += '<path d="M-30 -420 C-10 -404 20 -404 46 -420" stroke="' + HIJD + '" stroke-width="2" fill="none"/><path d="M-36 -440 C-20 -470 -14 -500 -4 -520" stroke="' + HIJD + '" stroke-width="1.6" fill="none"/>';
  h += circle(-12, -480, 3.4, "#e8c66a", false, 1.1);
  var bl = Math.abs(Math.sin(t * 0.8)) > 0.97 ? 0.25 : 1;
  h += E(28, -484, 3.6, 4.4 * bl, INK, 0) + line(20, -498, 38, -500, "#3a2418", 2.6);
  if (o.worry) h += line(20, -500, 36, -494, "#3a2418", 2.6);
  if (o.smile) h += '<path d="M26 -458 q8 7 15 -1" stroke="#b8434f" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="20" cy="-466" r="7" fill="#f0a58e" opacity=".7"/>';
  else h += line(27, -456, 37, -457, "#b8434f", 3);
  g += '<g transform="translate(0 ' + f(dy + b) + ')">' + back + u + h + '</g>' + (sit ? bb : '<g transform="translate(0 ' + f(b) + ')">' + bb + '</g>') + '<g transform="translate(0 ' + f(dy + b) + ')">' + front + '</g>';
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')">' + g + '</g>';
}
// ── قطاع المعدة: o.rot لفّة الجسم، o.milk مستوى اللبن (0..1 من تحت)، o.bub [[x,y,r]...] فقاعات (إحداثيات العالم حوالين نص المعدة)، o.door فتحة الباب (0..1) ──
var STOM = "M-20 -150 C-50 -200 -190 -200 -195 -90 C-200 40 -120 200 40 200 C150 200 220 140 240 60 L282 40 L272 2 C210 40 130 96 60 80 C0 66 22 -60 20 -150 Z";
var ESO = [[0, -150], [4, -230], [-4, -310], [0, -400]];
function stomach(x, y, s, t, o) {
  o = o || {}; var rot = o.rot || 0, id = "st" + (++CLIPN), g = "", lvl = o.milk == null ? 0.45 : o.milk;
  var inner = "";
  // اللبن: مستوى أفقي في العالم (بتموّج)
  var top = lerp(230, -210, lvl), wv = "M-320 " + f(top);
  for (var xx = -320; xx <= 320; xx += 20) wv += " L" + xx + " " + f(top + Math.sin(xx / 30 + t * 3) * 5);
  wv += " L320 400 L-320 400 Z";
  inner += '<path d="' + wv + '" fill="' + MILK + '" stroke="' + INK + '" stroke-width="1.6"/><path d="' + wv + '" fill="url(#hatch)" opacity=".5"/>';
  (o.bub || []).forEach(function (q) { var w = 1 + 0.05 * Math.sin(t * 5 + q[0]); inner += E(q[0], q[1], q[2] * w, q[2] / w, "#cfe3ee", 2) + '<path d="M' + f(q[0] - q[2] * 0.5) + ' ' + f(q[1] - q[2] * 0.3) + ' a' + f(q[2] * 0.5) + ' ' + f(q[2] * 0.5) + ' 0 0 1 ' + f(q[2] * 0.4) + ' ' + f(-q[2] * 0.3) + '" stroke="#fff" stroke-width="3" fill="none"/>'; });
  inner += o.extra || "";
  var wall = shape(STOM, "#f0b9a8", false, 2.6);
  g += '<path d="' + smooth(ESO) + '" stroke="' + INK + '" stroke-width="56" fill="none" stroke-linecap="round"/><path d="' + smooth(ESO) + '" stroke="#e79f8c" stroke-width="50" fill="none"/>';
  g += '<path d="' + smooth(ESO) + '" stroke="#f8efe0" stroke-width="30" fill="none"/>';
  g += wall + '<clipPath id="' + id + '"><path d="' + STOM + '" transform="scale(.93) translate(4 4)"/></clipPath>';
  g += '<path d="' + STOM + '" transform="scale(.93) translate(4 4)" fill="#f8efe0"/>';
  g += '<g clip-path="url(#' + id + ')"><g transform="rotate(' + f(-rot) + ')">' + inner + '</g></g>';
  // الطيات اللي جوه
  g += '<path d="M-150 -40 C-120 40 -80 100 -20 130 M-120 -80 C-90 0 -50 70 20 100" stroke="#d98f7d" stroke-width="2" fill="none" opacity=".7"/>';
  // الباب (العضلة اللي بين المريء والمعدة)
  var dk = clamp(o.door == null ? 0 : o.door);
  g += G(-14, -150, 1, '<path d="M0 0 l' + f(-26 + 12 * dk) + ' ' + f(26 - 8 * dk) + '" stroke="' + INK + '" stroke-width="10" stroke-linecap="round"/><path d="M0 0 l' + f(-26 + 12 * dk) + ' ' + f(26 - 8 * dk) + '" stroke="' + MUSC + '" stroke-width="6" stroke-linecap="round"/>', 0) + G(22, -150, 1, '<path d="M0 0 l' + f(-24 + 6 * dk) + ' ' + f(26 - 6 * dk) + '" stroke="' + INK + '" stroke-width="10" stroke-linecap="round"/><path d="M0 0 l' + f(-24 + 6 * dk) + ' ' + f(26 - 6 * dk) + '" stroke="' + MUSC + '" stroke-width="6" stroke-linecap="round"/>', 0);
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(rot) + ') scale(' + f(s) + ')">' + g + (o.top ? '<g transform="rotate(' + f(-rot) + ')">' + o.top + '</g>' : "") + '</g>';
}
// حاجات ماشية جوه المريء (لبن وهوا) نازلة لتحت: p من 0 لـ1
function esoFlow(t, n, sp, dir, mix) { var s = "", P = ESO.slice().reverse(); for (var i = 0; i < n; i++) { var p = (t * sp + i / n) % 1; if (dir < 0) p = 1 - p; var q = along(P.concat([[10, -100], [0, -40]]), p), air = mix ? (i % 2) : 0; s += circle(q[0], q[1], air ? 11 : 9, air ? "#cfe3ee" : MILK, false, 1.4); } return s; }
// ببرونة: level مستوى اللبن، o.bub فقاعات، o.marks تدريج
function bottle(x, y, s, t, level, o) {
  o = o || {}; var g = "", id = "bt" + (++CLIPN), top = lerp(150, -110, clamp(level));
  g += shape("M-14 -190 C-14 -224 14 -224 14 -190 L22 -164 L-22 -164 Z", "#e7b98a", false, 2.2);
  g += R(-48, -166, 96, 34, "#8fb3c9", 2.4, 6);
  g += '<clipPath id="' + id + '"><rect x="-50" y="-132" width="100" height="290" rx="22"/></clipPath>';
  g += R(-50, -132, 100, 290, "#f6f3ea", 2.6, 22);
  if (o.inv) { var bot = lerp(-132, 150, clamp(level)); g += '<g clip-path="url(#' + id + ')"><rect x="-60" y="-140" width="120" height="' + f(bot + 140 + Math.sin(t * 3) * 3) + '" fill="' + MILK + '"/><rect x="-60" y="-140" width="120" height="' + f(bot + 140) + '" fill="url(#hatch)" opacity=".4"/>'; top = -140; }
  else g += '<g clip-path="url(#' + id + ')"><rect x="-60" y="' + f(top + Math.sin(t * 3) * 3) + '" width="120" height="400" fill="' + MILK + '"/><rect x="-60" y="' + f(top) + '" width="120" height="400" fill="url(#hatch)" opacity=".4"/>';
  for (var i = 0; i < (o.bub || 0); i++) { var p = (t * 0.4 + hash(i)) % 1, by = lerp(150, top + 10, p); if (by > top) g += circle(-30 + hash(i + 5) * 60 + Math.sin(t * 3 + i) * 4, by, 4 + hash(i + 2) * 5, "#cfe3ee", false, 1.2); }
  g += '</g><rect x="-50" y="-132" width="100" height="290" rx="22" fill="none" stroke="' + INK + '" stroke-width="2.6"/>';
  if (o.marks) for (var j = 0; j < 8; j++) { var my = 140 - j * 32; g += line(26, my, 46, my, INK, 2); }
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(o.rot || 0) + ') scale(' + f(s) + ')">' + g + '</g>';
}
function apricot(x, y, r, t) { return G(x, y, 1, circle(0, 0, r, "#f0a04b", true, 2.6) + '<path d="M0 ' + f(-r) + ' C' + f(-r * 0.3) + ' ' + f(-r * 0.2) + ' ' + f(-r * 0.2) + ' ' + f(r * 0.6) + ' 0 ' + f(r) + '" stroke="#c0762e" stroke-width="2.2" fill="none"/>' + shape("M2 " + f(-r) + " C10 " + f(-r - 30) + " 40 " + f(-r - 30) + " 46 " + f(-r - 14) + " C30 " + f(-r - 4) + " 14 " + f(-r - 4) + " 2 " + f(-r) + " Z", OLIVE, false, 2), Math.sin(t * 2) * 4); }
function burpPuff(x, y, k, t) { k = pop(k); if (k <= 0) return ""; var s = ""; for (var i = 0; i < 4; i++) s += circle(Math.cos(i * 1.6) * 26, Math.sin(i * 1.6) * 16, 22, "#eef5f8", false, 2); return G(x, y, k, s + T("إيييق", 0, 10, 26, BLUE, 900)); }
function gauge(x, y, k, label) { return R(x - 30, y - 160, 60, 200, "#f8f2e4", 2.6, 30) + R(x - 30, y + 40 - 200 * clamp(k), 60, 200 * clamp(k), OLIVE, 2.4, 30) + T(label, x, y + 90, 28, INK, 900); }
function crib(x, y, s, t) { var g = R(-200, -40, 400, 40, WOOD, 2.4, 4) + R(-200, -170, 14, 170, WOOD, 2.2) + R(186, -170, 14, 170, WOOD, 2.2) + line(-200, -170, 200, -170, INK, 4); for (var i = 0; i < 12; i++) g += line(-170 + i * 30, -164, -170 + i * 30, -44, WOOD, 6); g += R(-186, -62, 372, 22, "#f4efe0", 2, 6); return G(x, y, s, g); }
function barC(x, y, w, h, col, k) { k = clamp(k); return k <= 0 ? "" : R(x - w / 2, y - h * k, w, h * k, col, 2.6, 4) + '<rect x="' + f(x - w / 2) + '" y="' + f(y - h * k) + '" width="' + w + '" height="' + f(h * k) + '" fill="url(#hatch)"/>'; }
function mapIndia(x, y, s, k) { k = pop(k); if (k <= 0) return ""; return G(x, y, k * s, shape("M-40 -120 L10 -126 L40 -96 L30 -70 L70 -60 L120 -70 L130 -40 L90 -20 L60 10 L40 60 L10 120 L-10 130 L-24 90 L-40 30 L-70 0 L-100 -10 L-90 -40 L-60 -50 L-70 -90 Z", "#e2cfa6", true, 2.6) + circle(0, 0, 8, ORANGE, false, 1.6)); }
function cry(x, y, k, t) { if (k <= 0) return ""; var s = ""; for (var i = 0; i < 3; i++) s += line(x + Math.cos(i * 0.6 - 0.6) * 40, y + Math.sin(i * 0.6 - 0.6) * 40, x + Math.cos(i * 0.6 - 0.6) * 60, y + Math.sin(i * 0.6 - 0.6) * 60, ORANGE, 4); return op(k * (0.5 + 0.5 * Math.abs(Math.sin(t * 8))), s); }
function shake(x, y, k, t) { if (k <= 0) return ""; var s = ""; for (var i = 0; i < 3; i++) s += '<path d="M' + f(x - 120 - i * 14) + ' ' + f(y - 30 + i * 30) + ' q-8 8 0 16" stroke="' + INK + '" stroke-width="2.4" fill="none"/><path d="M' + f(x + 120 + i * 14) + ' ' + f(y - 30 + i * 30) + ' q8 8 0 16" stroke="' + INK + '" stroke-width="2.4" fill="none"/>'; return op(k * (0.5 + 0.5 * Math.sin(t * 10)), s); }

// ── كارت الصفحة (مشهد المتابعة) من videos/baggage/lib_part.js
var FBB = "#1877f2";
function pageCard(t, followed, k) {
  if (k <= 0) return ""; var g = "", RC = "M-80 0 A80 80 0 1 0 80 0 A80 80 0 1 0 -80 0 Z";
  g += R(46, 156, 560, 780, INK, 0, 26) + R(40, 150, 560, 780, "#ffffff", 3, 26);
  g += clipD("M40 176 Q40 150 66 150 L574 150 Q600 150 600 176 L600 330 L40 330 Z", R(40, 150, 560, 180, "#eadbd0", 0) + heart(210, 250, 3.2 + 0.08 * Math.sin(t * 4), "#c8323a") + heart(360, 230, 2.6, "#f8f2e4") + T("شكراً", 120, 310, 34, "#c9a23a", 900));
  // الصورة: زيزو والست قصاد بعض
  var av = '<circle r="80" fill="#c9b79a"/>' + zizo(-34, 236, 0.46, t, { smile: 1, hand: [30, -270] }) + flip(34, mom(34, 240, 0.46, t, { smile: 1, hand: [30, -270] }));
  g += G(470, 330, 1, '<circle r="90" fill="#fff" stroke="' + GREY + '" stroke-width="8"/>' + clipD(RC, av) + '<circle r="80" fill="none" stroke="' + INK + '" stroke-width="2"/>' + circle(62, 62, 17, "#2fa84f", false, 3));
  g += T("محبة - m7ba", 250, 470, 40, INK, 900) + T("منشئ محتوى ريلز", 270, 515, 24, GREY, 700);
  g += T("المتابعون ٢٫٧ مليون", 320, 570, 24, INK, 800);
  // الزراير
  g += R(330, 620, 240, 70, followed ? "#e4e6eb" : FBB, 2.4, 16) + T(followed ? "متابَع" : "متابعة", 450, 666, 30, followed ? INK : "#fff", 900);
  g += R(70, 620, 240, 70, "#e4e6eb", 2.4, 16) + T("مراسلة", 190, 666, 30, INK, 800);
  // التبويبات
  g += R(470, 730, 100, 54, "#dbe7fb", 0, 27) + T("الكل", 520, 767, 26, FBB, 800) + T("الصور", 400, 767, 26, GREY, 700) + T("ريلز", 290, 767, 26, GREY, 700);
  g += line(70, 820, 570, 820, "#e4e6eb", 3) + R(70, 850, 300, 18, "#e4e6eb", 0, 9) + R(70, 885, 420, 18, "#e4e6eb", 0, 9);
  return G(320, 540, k, G(-320, -540, 1, g));
}

function likeIcon(x, y, k, t) { return pbub(x, y, k, circle(0, 0, 54, FBB, false, 3) + G(0, 4, 0.9 + 0.06 * Math.sin(t * 8), shape("M-22 -2 L-8 -2 L4 -30 C8 -40 20 -36 18 -24 L14 -8 L30 -8 C40 -8 42 2 38 8 L30 30 C28 36 22 38 16 38 L-8 38 L-8 -2 M-22 -2 L-22 38 L-10 38 L-10 -2 Z", "#fff", false, 2.4))); }
var PANTS = "#3d4a5c", HAIRC = "#2f2a26";
// ══ زيزو من الجنب (وشه لليمين) ══ o.shout: بيزعق، o.kneel: قاعد على ركبته، o.smile، o.hand: مكان الإيد
function zizo(x, y, s, t, o) {
  o = o || {}; s = s || 1; var b = Math.sin(t * 2.2) * 1.5, lean = o.lean || 0, g = "";
  var legs = function (a, col) { return '<path d="M-6 -250 L' + f(-8 + a * 30) + ' -10" stroke="' + INK + '" stroke-width="31" stroke-linecap="round"/><path d="M-6 -250 L' + f(-8 + a * 30) + ' -10" stroke="' + col + '" stroke-width="25" stroke-linecap="round"/>' + E(-8 + a * 30 + 10, -6, 28, 11, "#1e1e22", 2); };
  var leg2 = function (P, col) { var d = poly(P); return '<path d="' + d + '" stroke="' + INK + '" stroke-width="31" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="' + d + '" stroke="' + col + '" stroke-width="25" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'; };
  var dy0 = 0;
  if (o.kneel) {   // ركبة على الأرض ورجل قدام
    dy0 = 120;
    g += leg2([[-6, -130], [-40, -16], [-130, -14]], "#33404f") + E(-140, -10, 24, 10, "#1e1e22", 2);
    g += leg2([[-6, -130], [80, -128], [80, -14]], PANTS) + E(92, -6, 28, 11, "#1e1e22", 2);
  } else g += legs(0, "#33404f") + legs(0, PANTS);
  var H = o.hand || [70, -300], hx = H[0], hy = H[1] + b - dy0, sx = 6, sy = -425 + b, L1 = 120, dx = hx - sx, dy = hy - sy, dd = Math.max(1, Math.hypot(dx, dy)), mx = (sx + hx) / 2, my = (sy + hy) / 2, off = Math.sqrt(Math.max(0, L1 * L1 - dd * dd / 4)), ex = mx - dy / dd * off * -1, ey = my + dx / dd * off;
  if (ey < my) { ex = mx + dy / dd * off * -1; ey = my - dx / dd * off; }
  var body = "";
  body += '<path d="M-6 -425 L-16 -265" stroke="' + INK + '" stroke-width="25" stroke-linecap="round"/><path d="M-6 -425 L-16 -265" stroke="#41678a" stroke-width="19" stroke-linecap="round"/>' + circle(-16, -258, 10, SKINB, false, 1.8);
  body += shape("M-34 -258 L-38 -430 Q-2 -462 36 -432 L32 -258 Z", SHIRT, true, 2.4) + R(-35, -268, 68, 12, "#1e1e22", 1.4, 2) + line(16, -440, 12, -276, INK, 1.4, ' opacity=".5"');
  body += R(-9, -474, 18, 26, SKINB, 2) + circle(4, -508, 40, SKINB, false, 2.4) + '<path d="M42 -512 q12 10 0 18" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2.2"/>';
  body += '<path d="M-36 -500 C-44 -548 6 -566 40 -538 C46 -530 44 -522 40 -524 C22 -536 2 -534 -8 -522 C-14 -512 -22 -496 -36 -500 Z" fill="' + HAIRC + '" stroke="' + INK + '" stroke-width="1.8"/>';
  body += circle(-12, -506, 8, SKINB, false, 1.6) + circle(24, -514, 4, INK, false, 0);
  if (o.shout) { var m = 0.75 + 0.25 * Math.abs(Math.sin(t * 9)); body += line(12, -532, 32, -522, INK, 3.4) + E(30, -484, 7, 11 * m, "#5a2a22", 1.8) + '<path d="M2 -470 q14 6 30 -2" stroke="' + SKINS + '" stroke-width="2" fill="none"/>'; }
  else if (o.smile) body += line(16, -528, 30, -528, INK, 3) + '<path d="M22 -490 q8 6 14 -2" stroke="' + INK + '" stroke-width="2.4" fill="none" stroke-linecap="round"/>';
  else body += line(16, -526, 30, -524, INK, 3) + line(24, -486, 34, -487, INK, 2.4);
  body += '<path d="M' + f(sx) + ' ' + f(sy) + ' L' + f(ex) + ' ' + f(ey) + ' L' + f(hx) + ' ' + f(hy) + '" stroke="' + INK + '" stroke-width="25" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M' + f(sx) + ' ' + f(sy) + ' L' + f(ex) + ' ' + f(ey) + ' L' + f(hx) + ' ' + f(hy) + '" stroke="' + SHIRT + '" stroke-width="19" stroke-linecap="round" stroke-linejoin="round" fill="none"/>';
  body += circle(hx, hy, 11, SKINB, false, 2);
  g += '<g transform="translate(0 ' + dy0 + ') rotate(' + f(lean) + ' 0 -250)">' + body + '</g>';
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')">' + g + '</g>';
}

// ══ «الأم»: شخصية بنت جديدة من الجنب (وشها لليمين) ══ نفس اختيارات زيزو: o.shout، o.kneel، o.smile، o.hand
// علامات التمدد في الجلد: مشهد لكل سطر (0 لـ23)، بستايل السكتش. العالم 640×1045، والكاميرا في النص (320, 560).
// رسمة مشتركة: قطاع الجلد skinSec() (بشرة، أدمة فيها كولاجين وإيلاستين وأوعية، دهون) للسطور 2–13 و17،
// وسطح الجلد من فوق skinTop() بالخطوط، وجسم من قدام personF()، والست رقم ٣ mama4() للحمل.

// ── ألوان ──
var EPIC = "#f0c6a8", DERC = "#f8e3d6", FATC = "#f3d77a", FATL = "#f8e7a6", COLL = "#e39a84", COLLD = "#c97864", ELAS = "#d8b04a", FIBC = "#b58bb0";
var PURP = "#9c4a78", REDM = "#c4456a", SILV = "#f1ede4", SKINP = "#efc3a3", SKINPD = "#d9a383";
function hx(c) { return [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)]; }
function mix(a, b, k) { k = clamp(k); var A = hx(a), B = hx(b); return "#" + [0, 1, 2].map(function (i) { var v = Math.round(lerp(A[i], B[i], k)).toString(16); return v.length < 2 ? "0" + v : v; }).join(""); }
// لون الخط: أحمر/بنفسجي في الأول وبعدين أبيض فضي
function markCol(red, white) { return mix(mix("#e2a58f", REDM, red), SILV, white); }

// ══════════════ قطاع الجلد ══════════════
// الحدود: x من 40 لـ600، السطح y=300، البشرة لحد 360، الأدمة لحد 660، الدهون لحد 900.
// o: L (عدد الطبقات الظاهرة 0..3)، fib (الألياف 0..1)، st (التمطيط 0..1)، tear (القطع 0..1)، red، white،
//    fade (الكورتيزون: الخلايا بتبهت)، hl ("epi"|"derm"|"fat")، pull (أسهم شد)، cell (الخلايا 0..1)
var SX0 = 40, SX1 = 600, SY = 300, SE = 360, SD = 660, SF = 900, SCX = 320;
function fiberPath(x0, x1, y, amp, wl, ph) { var d = "M" + f(x0) + " " + f(y + amp * Math.sin(ph + x0 / wl)); for (var x = x0 + 8; x <= x1; x += 8) d += " L" + f(x) + " " + f(y + amp * Math.sin(ph + x / wl)); return d; }
function fiber(x0, x1, y, amp, wl, ph, w, col) { if (x1 - x0 < 6) return ""; var d = fiberPath(x0, x1, y, amp, wl, ph); return '<path d="' + d + '" stroke="' + INK + '" stroke-width="' + f(w + 2.4) + '" fill="none" stroke-linecap="round"/><path d="' + d + '" stroke="' + col + '" stroke-width="' + f(w) + '" fill="none" stroke-linecap="round"/>'; }
function fray(x, y, dir, w, col) { var s = ""; for (var i = -1; i <= 1; i++) s += line(x, y, x + dir * 12, y + i * 7, INK, w * 0.5 + 1.6) + line(x, y, x + dir * 11, y + i * 6.5, col, w * 0.5); return s; }
function vessel(x, top, w, col, glow) { var d = "M" + f(x - w) + " " + SD + " C" + f(x - w) + " " + f(top + 60) + " " + f(x - w - 10) + " " + f(top) + " " + f(x) + " " + f(top) + " C" + f(x + w + 10) + " " + f(top) + " " + f(x + w) + " " + f(top + 60) + " " + f(x + w) + " " + SD; return (glow ? '<path d="' + d + '" stroke="' + col + '" stroke-width="16" fill="none" opacity="' + f(glow * 0.35) + '"/>' : "") + '<path d="' + d + '" stroke="' + INK + '" stroke-width="6.4" fill="none"/><path d="' + d + '" stroke="' + col + '" stroke-width="4" fill="none"/>'; }
function skinSec(t, o) {
  o = o || {}; var L = o.L == null ? 3 : o.L, fib = o.fib == null ? 1 : o.fib, st = o.st || 0, tear = o.tear || 0, red = o.red || 0, white = o.white || 0, fade = o.fade || 0;
  var sx = 1 + 0.16 * st, gp = tear * 86, dip = tear * 9, g = "";
  var k1 = clamp(L), k2 = clamp(L - 1), k3 = clamp(L - 2);
  // الدهون
  if (k3 > 0) { var fz = R(SX0, SD, SX1 - SX0, SF - SD, FATC, 2.6); for (var j = 0; j < 14; j++) { var cx = SX0 + 40 + (j % 7) * 80 + (Math.floor(j / 7) % 2) * 40, cy = SD + 60 + Math.floor(j / 7) * 100; fz += E(cx, cy + Math.sin(t * 1.5 + j) * 2, 36, 34, FATL, 1.6); } g += op(k3, G(0, (1 - k3) * 40, 1, fz)); }
  // الأدمة
  if (k2 > 0) {
    var dz = R(SX0, SE, SX1 - SX0, SD - SE, DERC, 2.6);
    // الأوعية العادية
    [110, 220, 430, 530].forEach(function (x, i) { dz += vessel(x, SE + 40 + (i % 2) * 20, 9, BLOOD, 0); });
    // الشق في النص
    if (tear > 0) {
      var gc = mix(mix("#fbefe6", REDM, red * 0.75), SILV, white);
      dz += '<path d="M' + f(SCX - gp / 2) + ' ' + SE + ' C' + f(SCX - gp * 0.7) + ' ' + (SE + 120) + ' ' + f(SCX - gp * 0.6) + ' ' + (SD - 60) + ' ' + f(SCX - gp * 0.2) + ' ' + SD + ' L' + f(SCX + gp * 0.2) + ' ' + SD + ' C' + f(SCX + gp * 0.6) + ' ' + (SD - 60) + ' ' + f(SCX + gp * 0.7) + ' ' + (SE + 120) + ' ' + f(SCX + gp / 2) + ' ' + SE + ' Z" fill="' + gc + '" stroke="' + INK + '" stroke-width="1.6" stroke-dasharray="6 5"/>';
      // الوعا اللي باين من الشق: أحمر بينبض، وبعدين بيضمر
      var vk = clamp(red) * (1 - white), vw = lerp(9, 3, white);
      if (red > 0 || white > 0) dz += op(Math.max(vk, 0.5 * white + 0.0001), vessel(SCX, SE + 30, vw, mix(BLOOD, "#d9c2bd", white), vk * (0.7 + 0.3 * Math.sin(t * 6))));
      // كولاجين الندبة: خطوط مستقيمة باهتة
      if (white > 0) { var sc = ""; for (var q2 = 0; q2 < 9; q2++) { var yy = SE + 30 + q2 * 30, hw = gp * (0.42 - Math.abs(q2 - 4) * 0.03); sc += line(SCX - hw, yy, SCX + hw, yy, "#bdb6aa", 3); } dz += op(white, sc); }
    }
    // الألياف
    if (fib > 0) {
      var fz2 = "", amp = 11 * (1 - 0.85 * st), ampE = 7 * (1 - 0.6 * st);
      for (var r = 0; r < 6; r++) {
        var y = SE + 34 + r * 48, ph = r * 1.7 + (st > 0 ? 0 : Math.sin(t * 1.2) * 0.2), jt = (hash(r) - 0.5) * 30 * tear;
        if (tear > 0) { var a = SCX - gp / 2 - 6 * tear + jt, b = SCX + gp / 2 + 6 * tear + jt; fz2 += fiber(SX0 + 6, a, y, amp, 26, ph, 9, COLL) + fiber(b, SX1 - 6, y, amp, 26, ph, 9, COLL) + fray(a, y + amp * Math.sin(ph + a / 26), 1, 9, COLL) + fray(b, y + amp * Math.sin(ph + b / 26), -1, 9, COLL); }
        else fz2 += fiber(SX0 + 6, SX1 - 6, y, amp, 26, ph, 9, COLL);
        if (r < 5) {
          var y2 = y + 24, ph2 = r * 2.3 + t * (o.spring ? 0 : 0.6), ae = o.spring ? 7 * (0.35 + 0.65 * (0.5 + 0.5 * Math.cos(t * 3))) : ampE;
          if (tear > 0) { var a2 = SCX - gp * 0.75 - 14 * tear + jt, b2 = SCX + gp * 0.75 + 14 * tear - jt; fz2 += fiber(SX0 + 6, a2, y2, ae, 7, ph2, 3, ELAS) + fiber(b2, SX1 - 6, y2, ae, 7, ph2, 3, ELAS) + circle(a2 + 4, y2 - 5, 6, "none", false, 2.2) + circle(b2 - 4, y2 - 5, 6, "none", false, 2.2); }
          else fz2 += fiber(SX0 + 6, SX1 - 6, y2, ae, 7, ph2, 3, ELAS);
        }
      }
      dz += op(fib, fz2);
    }
    // الخلايا اللي بتصنع الكولاجين
    if ((o.cell || 0) > 0) { var cz = ""; [[90, 400], [200, 470], [280, 590], [380, 420], [470, 540], [560, 450], [140, 610], [510, 620]].forEach(function (p, i) { var cc = mix(FIBC, "#c8c2c0", fade), bob = Math.sin(t * 2 + i) * 2; cz += E(p[0], p[1] + bob, 20, 11, cc, 2) + circle(p[0] + 3, p[1] + bob, 4, mix("#6d3f6a", "#9a9490", fade), false, 0); if (fade < 0.6) { var ln = 26 * (0.6 + 0.4 * Math.sin(t * 3 + i)) * (1 - fade); cz += line(p[0] + 18, p[1] + bob, p[0] + 18 + ln, p[1] + bob - 4, COLL, 4); } }); dz += op(o.cell, cz); }
    g += op(k2, G(0, (1 - k2) * 40, 1, dz));
  }
  // البشرة (بتنزل شوية فوق الشق، بس سليمة)
  if (k1 > 0) {
    var top = function (x) { var dd = Math.abs(x - SCX); return SY + (dd < gp * 0.9 + 1 ? dip * (1 - dd / (gp * 0.9 + 1)) : 0); };
    var dS = "M" + SX0 + " " + SY; for (var x = SX0; x <= SX1; x += 10) dS += " L" + x + " " + f(top(x) + 2.5 * Math.sin(x / 18)); dS += " L" + SX1 + " " + SE + " L" + SX0 + " " + SE + " Z";
    var ez = '<path d="' + dS + '" fill="' + EPIC + '" stroke="' + INK + '" stroke-width="2.6"/><path d="' + dS + '" fill="url(#hatch)" opacity=".45"/>';
    for (var c2 = 0; c2 < 28; c2++) ez += line(SX0 + 10 + c2 * 20, SE - 4, SX0 + 18 + c2 * 20, SE - 20, "#c9937a", 1.4);
    if (tear > 0 && (red > 0 || white > 0)) ez += '<rect x="' + f(SCX - gp * 0.5) + '" y="' + f(SY + 2) + '" width="' + f(gp) + '" height="' + f(SE - SY - 4) + '" fill="' + markCol(red, white) + '" opacity=".55"/>';
    g += op(k1, G(0, (1 - k1) * -40, 1, ez));
  }
  // إبراز طبقة
  if (o.hl) { var Y = { epi: [SY - 6, SE], derm: [SE, SD], fat: [SD, SF] }[o.hl]; g += '<rect x="' + (SX0 - 8) + '" y="' + f(Y[0] - 4) + '" width="' + (SX1 - SX0 + 16) + '" height="' + f(Y[1] - Y[0] + 8) + '" rx="10" fill="none" stroke="' + ORANGE + '" stroke-width="6" opacity="' + f(0.6 + 0.4 * Math.sin(t * 6)) + '"/>'; }
  var out = '<g transform="translate(' + SCX + ' 0) scale(' + f(sx) + ' 1) translate(' + -SCX + ' 0)">' + g + '</g>';
  if ((o.pull || 0) > 0) { var w = Math.sin(t * 5) * 8; out += op(o.pull, bigArrow(SX0 - 10 - (sx - 1) * 280, 510, SX0 - 90 - (sx - 1) * 280 + w, 510, 1) + bigArrow(SX1 + 10 + (sx - 1) * 280, 510, SX1 + 90 + (sx - 1) * 280 - w, 510, 1)); }
  return out;
}

// ══════════════ سطح الجلد من فوق بالخطوط ══════════════
// o: n عدد الخطوط، k ظهورها (0..1)، red، white، fade (بتبهت بالعلاج)، navel، rot زاوية الخطوط، cut (ندبة جرح)
function stripe(x, y, len, w, rot, col, k) { if (k <= 0) return ""; var L2 = len * k, d = "M" + f(-L2 / 2) + " 0 C" + f(-L2 / 4) + " " + f(-w) + " " + f(L2 / 4) + " " + f(w) + " " + f(L2 / 2) + " 0"; return G(x, y, 1, '<path d="' + d + '" stroke="' + mix(col, INK, 0.35) + '" stroke-width="' + f(w + 3) + '" fill="none" stroke-linecap="round"/><path d="' + d + '" stroke="' + col + '" stroke-width="' + f(w) + '" fill="none" stroke-linecap="round"/>', rot); }
function skinTop(x, y, w, h, t, o) {
  o = o || {}; var g = "", id = "st" + (++CLIPN), n = o.n || 5, col = markCol(o.red == null ? 1 : o.red, o.white || 0);
  g += R(-w / 2 + 5, -h / 2 + 6, w, h, INK, 0, 28) + R(-w / 2, -h / 2, w, h, SKINP, 2.6, 28);
  var inner = "";
  for (var i = 0; i < 26; i++) inner += circle(-w / 2 + hash(i) * w, -h / 2 + hash(i + 40) * h, 1.6, SKINPD, false, 0);
  if (o.navel) inner += E(0, -h / 2 + 34, 10, 14, SKINPD, 2.2) + '<path d="M-6 ' + f(-h / 2 + 30) + ' q6 10 12 0" stroke="' + INK + '" stroke-width="1.6" fill="none"/>';
  for (var j = 0; j < n; j++) { var sx = -w * 0.36 + j * (w * 0.72 / Math.max(1, n - 1)), sy = (hash(j + 9) - 0.5) * h * 0.35 + (o.navel ? 20 : 0), kk = clamp(((o.k == null ? 1 : o.k) * n - j * 0.6)); inner += op(1 - (o.fade || 0) * 0.6, stripe(sx, sy, h * (0.55 + 0.2 * hash(j)), 9 + 4 * hash(j + 3), (o.rot == null ? 75 : o.rot) + (hash(j + 5) - 0.5) * 18, col, kk)); }
  if (o.cut) { inner += stripe(0, 0, h * 0.7, 10, 70, SILV, 1); for (var c = -2; c <= 2; c++) inner += line(-14 + c * 6, -c * 24 - 8, 14 + c * 6, -c * 24 + 8, "#d7c6b6", 3); }
  g += '<clipPath id="' + id + '"><rect x="' + f(-w / 2) + '" y="' + f(-h / 2) + '" width="' + f(w) + '" height="' + f(h) + '" rx="28"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>';
  return G(x, y, 1, g);
}

// ══════════════ جسم من قدام (إنسان عادي) ══════════════
// الرجلين عند y=0، وطوله ~560. o: marks (0..1 خطوط في البطن والجنب والفخاد والدراع)، hl [أماكن منوّرة]، shirt لون تيشيرت، girl ضفيرة، hair، smile
function personF(x, y, s, t, o) {
  o = o || {}; var g = "", b = Math.sin(t * 2) * 2, sk = SKINB, sh = o.shirt, sho = o.shorts || "#6f7f99", hair = o.hair || "#2f2a26";
  // الرجلين
  g += shape("M-50 -230 L-56 -14 L-16 -14 L-6 -200 Z", sk, false, 2.4) + shape("M50 -230 L56 -14 L16 -14 L6 -200 Z", sk, false, 2.4);
  g += E(-38, -8, 26, 10, "#f4efe0", 2) + E(38, -8, 26, 10, "#f4efe0", 2);
  // الدراعات
  var aL = "M-66 -430 C-88 -420 -92 -360 -96 -300 L-100 -238 L-78 -236 L-70 -300 L-58 -380 Z", aR = "M66 -430 C88 -420 92 -360 96 -300 L100 -238 L78 -236 L70 -300 L58 -380 Z";
  g += shape(aL, sk, false, 2.4) + shape(aR, sk, false, 2.4) + circle(-90, -228, 13, sk, false, 2) + circle(90, -228, 13, sk, false, 2);
  // الجسم
  g += shape("M-66 -440 Q0 -456 66 -440 L58 -330 Q50 -290 56 -250 L-56 -250 Q-50 -290 -58 -330 Z", sk, false, 2.4);
  g += '<path d="M-26 -400 q26 10 52 0" stroke="' + SKINS + '" stroke-width="2" fill="none"/>' + E(0, -300, 4, 6, SKINS, 1.6);
  if (sh) g += shape("M-66 -440 Q0 -456 66 -440 L84 -400 L64 -388 L58 -330 Q50 -290 56 -246 L-56 -246 Q-50 -290 -58 -330 L-64 -388 L-84 -400 Z", sh, true, 2.4);
  g += shape("M-58 -262 L58 -262 L62 -180 L8 -180 L0 -214 L-8 -180 L-62 -180 Z", sho, true, 2.4);
  // الخطوط
  var mk = o.marks || 0;
  if (mk > 0) {
    var c = markCol(o.red == null ? 1 : o.red, o.white || 0), ms = "";
    var M = { belly: [[-24, -296, 30, 70], [-10, -282, 26, 80], [18, -290, 28, 100], [30, -278, 24, 110]], side: [[-50, -330, 26, 20], [-48, -312, 24, 25], [50, -330, 26, 160], [48, -312, 24, 155]], thigh: [[-34, -150, 30, 80], [-24, -140, 26, 75], [34, -150, 30, 100], [24, -140, 26, 105]], arm: [[-78, -380, 26, 70], [-80, -362, 22, 70], [78, -380, 26, 110], [80, -362, 22, 110]] };
    for (var z in M) if (!sh || z === "thigh") M[z].forEach(function (p) { ms += stripe(p[0], p[1], p[2], 4, p[3], c, mk); });
    g += ms;
  }
  if (o.hl) o.hl.forEach(function (z) { var P = { belly: [0, -290, 44], side: [0, -320, 0], thigh: [0, -140, 0], arm: [0, -370, 0] }; if (z === "belly") g += ring(0, -290, 46, t, 1); if (z === "side") g += ring(-50, -322, 24, t, 1) + ring(50, -322, 24, t, 1); if (z === "thigh") g += ring(-30, -145, 30, t, 1) + ring(30, -145, 30, t, 1); if (z === "arm") g += ring(-80, -372, 22, t, 1) + ring(80, -372, 22, t, 1); });
  // الرقبة والراس
  var h = R(-14, -470, 28, 34, sk, 2.2) + circle(0, -510, 44, sk, false, 2.4);
  h += '<path d="M-46 -512 C-50 -562 50 -566 46 -512 C34 -536 -10 -540 -46 -512 Z" fill="' + hair + '" stroke="' + INK + '" stroke-width="2.2"/>';
  if (o.girl) h += '<path d="M40 -530 C76 -530 80 -470 64 -446 C60 -480 54 -500 40 -506 Z" fill="' + hair + '" stroke="' + INK + '" stroke-width="2"/>' + circle(44, -524, 7, ORANGE, false, 1.6);
  var bl = Math.abs(Math.sin(t * 0.9 + x)) > 0.97 ? 0.2 : 1;
  h += E(-16, -510, 4, 5 * bl, INK, 0) + E(16, -510, 4, 5 * bl, INK, 0) + line(-24, -524, -8, -526, hair, 2.4) + line(8, -526, 24, -524, hair, 2.4);
  h += o.worry ? line(-10, -486, 10, -488, "#b8434f", 3) : '<path d="M-12 -490 q12 10 24 0" stroke="#b8434f" stroke-width="3" fill="none" stroke-linecap="round"/>';
  h += circle(-24, -494, 6, "#f0a58e", false, 0) + circle(24, -494, 6, "#f0a58e", false, 0);
  g += h;
  return '<g transform="translate(' + f(x) + ' ' + f(y + b) + ') scale(' + f(s) + ')">' + g + '</g>';
}

// ══ الست رقم ٣ (من فيديو ضوافر البيبي) + o.preg بطن الحمل ══
var HR4 = "#9a4f2c", HR4D = "#6e3519", SWT = "#8e4a63", SWTD = "#6f3349", TR = "#7d8a55", TRD = "#626e40", SNK = "#f4efe0";
function mama4(x, y, s, t, o) {
  o = o || {}; var g = "", b = Math.sin(t * 2.2) * 1.5, pg = o.preg || 0;
  g += shape("M-30 -250 L-36 -14 L-4 -14 L2 -190 Z", TRD, true, 2.4) + shape("M-38 -14 C-40 -2 -6 -2 2 -10 L-4 -14 Z", SNK, false, 2);
  g += shape("M-16 -250 L30 -250 L36 -14 L2 -14 Z", TR, true, 2.4) + shape("M0 -14 C-2 -2 40 0 44 -8 L36 -14 Z", SNK, false, 2) + line(14, -236, 18, -30, "#2e3850", 1.4, ' opacity=".5"');
  var u = "";
  u += shape("M-26 -400 Q2 -414 30 -400 L36 -240 Q2 -230 -34 -240 Z", SWT, false, 2.4);
  u += shape("M-30 -404 Q-16 -410 -4 -404 L6 -330 L14 -150 Q-14 -142 -46 -152 L-38 -300 Z", SWT, true, 2.4);
  u += shape("M22 -398 Q30 -404 36 -396 L46 -160 Q36 -154 26 -158 L22 -300 Z", SWTD, true, 2.2);
  if (pg > 0) { var bx = 30 + 70 * pg; u += shape("M24 -350 C" + f(bx) + " -350 " + f(bx + 20) + " -290 " + f(bx + 10) + " -240 C" + f(bx) + " -200 60 -180 30 -176 Z", SWT, true, 2.4) + '<path d="M30 -300 C' + f(bx - 10) + ' -296 ' + f(bx) + ' -250 ' + f(bx - 20) + ' -214" stroke="' + SWTD + '" stroke-width="2" fill="none"/>'; }
  var back = limb3([[-8, -392], [-22, -310], [-14, -236]], SWTD, 22) + circle(-14, -230, 10, SKINB, false, 1.8);
  var hx2 = 34 + 60 * pg, hy = -236 - 30 * pg;
  var front = limb3([[14, -392], [22 + 20 * pg, -312], [hx2, hy]], SWT, 22) + circle(hx2 + 2, hy + 6, 11, SKINB, false, 2);
  var h = "";
  h += '<path d="M-50 -470 C-60 -540 20 -566 50 -520 C64 -498 60 -470 50 -452 L40 -410 C30 -396 10 -398 4 -412 L-34 -404 C-56 -414 -66 -440 -50 -470 Z" fill="' + HR4 + '" stroke="' + INK + '" stroke-width="2.2"/>';
  h += R(-6, -444, 18, 40, SKINB, 2);
  h += shape("M10 -514 C36 -516 48 -494 46 -470 C46 -452 36 -436 18 -436 C6 -436 0 -450 0 -470 C0 -494 2 -512 10 -514 Z", SKINB, false, 2.2);
  h += '<path d="M46 -480 q8 6 2 13" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2"/>';
  h += '<path d="M-36 -500 C-20 -540 30 -546 48 -510 C30 -520 18 -514 8 -502 C2 -486 -10 -478 -22 -474 Z" fill="' + HR4 + '" stroke="' + INK + '" stroke-width="1.8"/>';
  h += '<path d="M-44 -470 q10 14 0 28 q-8 14 4 26 M-26 -468 q8 14 0 28 q-6 12 4 22" stroke="' + HR4D + '" stroke-width="2.4" fill="none"/>';
  h += circle(-2, -466, 8, SKINB, false, 1.8) + '<circle cx="-2" cy="-452" r="7" fill="none" stroke="#d8b04a" stroke-width="2.6"/>';
  h += '<path d="M-24 -404 C0 -390 30 -392 40 -404 L40 -394 C30 -380 -6 -380 -26 -394 Z" fill="' + SWTD + '" stroke="' + INK + '" stroke-width="2"/>';
  var bl = Math.abs(Math.sin(t * 0.8)) > 0.97 ? 0.25 : 1;
  h += E(30, -484, 3.6, 4.4 * bl, INK, 0) + line(22, -498, 40, -500, HR4D, 2.6) + line(32, -489, 38, -492, INK, 1.6);
  if (o.worry) h += line(20, -500, 36, -494, "#3a2418", 2.6);
  if (o.smile) h += '<path d="M26 -458 q8 7 15 -1" stroke="#b8434f" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="20" cy="-466" r="7" fill="#f0a58e" opacity=".7"/>';
  else h += line(27, -456, 37, -457, "#b8434f", 3);
  g += '<g transform="translate(0 ' + f(b) + ')">' + back + u + h + front + '</g>';
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')">' + g + '</g>';
}
// وش من قدام في برواز (للوراثة): o.bob شعر الست رقم ٣، o.girl ضفيرتين
function portrait(x, y, s, t, o) {
  o = o || {}; var g = card(-110, -130, 220, 260, "#f8f2e4"), hr = o.bob ? HR4 : "#3a2418";
  g += '<clipPath id="pf' + (++CLIPN) + '"><rect x="-100" y="-120" width="200" height="240" rx="10"/></clipPath><g clip-path="url(#pf' + CLIPN + ')">';
  g += R(-100, -120, 200, 240, "#e4d6bf", 0) + shape("M-80 130 C-80 60 -40 40 0 40 C40 40 80 60 80 130 Z", o.bob ? SWT : "#e58e6f", true, 2.4) + R(-14, 10, 28, 40, SKINB, 2);
  if (o.bob) g += '<path d="M-62 -10 C-76 -90 76 -90 62 -10 C66 20 50 34 40 30 L-40 30 C-50 34 -66 20 -62 -10 Z" fill="' + hr + '" stroke="' + INK + '" stroke-width="2.2"/>';
  if (o.girl) g += circle(-58, -6, 20, hr, false, 2) + circle(58, -6, 20, hr, false, 2);
  g += circle(0, -14, 48, SKINB, false, 2.4) + '<path d="M-50 -22 C-56 -76 56 -76 50 -22 C36 -48 -10 -54 -50 -22 Z" fill="' + hr + '" stroke="' + INK + '" stroke-width="2"/>';
  var bl = Math.abs(Math.sin(t * 0.7 + x)) > 0.97 ? 0.2 : 1;
  g += E(-17, -12, 4, 5 * bl, INK, 0) + E(17, -12, 4, 5 * bl, INK, 0) + '<path d="M-12 10 q12 10 24 0" stroke="#b8434f" stroke-width="3" fill="none"/>' + circle(-26, 4, 6, "#f0a58e", false, 0) + circle(26, 4, 6, "#f0a58e", false, 0);
  if (o.bob) g += '<circle cx="-46" cy="6" r="6" fill="none" stroke="#d8b04a" stroke-width="2.4"/>';
  g += '</g>';
  return G(x, y, s, g);
}
// شريط DNA بيلف
function dna(x, y, h, t, k) { if (k <= 0) return ""; var s = "", n = 12; for (var i = 0; i < n; i++) { var yy = -h / 2 + i * h / (n - 1), a = t * 2.4 + i * 0.6, x1 = Math.sin(a) * 34, x2 = -x1; s += line(x1, yy, x2, yy, i % 2 ? BLUE : ORANGE, 3); s += circle(x1, yy, 6, BLUE, false, 1.6) + circle(x2, yy, 6, ORANGE, false, 1.6); } return op(k, G(x, y, 1, s)); }

// ══════════════ حاجات تانية ══════════════
// ميزان حمام من فوق: k المؤشر (0..1)
function scaleTop(x, y, s, k, t) { var g = R(-110, -110, 220, 220, "#e9e4da", 3, 34) + '<rect x="-110" y="-110" width="220" height="220" rx="34" fill="url(#hatch)" opacity=".3"/>' + R(-60, -84, 120, 70, "#f8f2e4", 2.4, 10); for (var i = 0; i <= 8; i++) { var a = -2.4 + i * 0.6; g += line(Math.sin(a) * 50, -20 - Math.cos(a) * 50, Math.sin(a) * 58, -20 - Math.cos(a) * 58, INK, 2); } var a2 = -2.4 + 4.8 * k + Math.sin(t * 9) * 0.03; g += line(0, -20, Math.sin(a2) * 52, -20 - Math.cos(a2) * 52, ORANGE, 4) + circle(0, -20, 5, INK, false, 0); g += E(-46, 40, 30, 44, "#cfc8bb", 2) + E(46, 40, 30, 44, "#cfc8bb", 2); return G(x, y, s, g); }
// دراع بيعمل عضلة (من الجنب): big حجم العضلة، marks خطوط على الكتف
function armFlex(x, y, s, t, big, marks) {
  var bb = 14 + 40 * big + 2 * Math.sin(t * 5) * big, g = "";
  // حتة من الصدر بفانلة حمالات
  g += shape("M-150 -60 C-110 -80 -60 -80 -30 -60 L-10 150 L-150 150 Z", SKINB, false, 2.4);
  g += shape("M-150 0 C-120 -6 -96 4 -84 20 L-70 -70 L-52 -68 L-40 150 L-150 150 Z", "#6f7f99", true, 2.4);
  // الدراع: فوق أفقي والساعد لفوق
  g += shape("M-40 -46 C30 " + f(-46 - bb) + " 118 " + f(-42 - bb) + " 150 -46 L164 -168 L216 -170 C224 -80 232 0 214 28 C196 54 150 50 120 44 C70 40 10 48 -40 44 Z", SKINB, false, 2.6);
  // الكتف (من غير خط على ناحية الدراع)
  g += '<path d="M-74 40 C-84 -20 -70 -78 -20 -80 C20 -82 44 -60 46 -36 C48 -10 30 20 4 40 Z" fill="' + SKINB + '"/>';
  g += '<path d="M-74 40 C-84 -20 -70 -78 -20 -80 C20 -82 44 -60 46 -36 C48 -14 36 10 20 26" stroke="' + INK + '" stroke-width="2.6" fill="none"/>' + line(-74, 40, -36, 44, INK, 2.6);
  // خطوط العضلات
  g += '<path d="M40 ' + f(-30 - bb * 0.2) + ' C70 ' + f(-20 - bb * 0.5) + ' 110 ' + f(-22 - bb * 0.5) + ' 140 -36" stroke="' + SKINS + '" stroke-width="2.4" fill="none"/>';
  g += '<path d="M176 -150 C186 -100 190 -40 184 10" stroke="' + SKINS + '" stroke-width="2.2" fill="none"/>' + '<path d="M150 30 q14 6 30 0" stroke="' + SKINS + '" stroke-width="2" fill="none"/>';
  // القبضة
  g += R(156, -236, 72, 70, SKINB, 2.6, 22);
  for (var i = 0; i < 3; i++) g += line(158, -218 + i * 16, 186, -218 + i * 16, INK, 1.8);
  g += '<path d="M200 -232 C218 -230 224 -210 214 -196" stroke="' + INK + '" stroke-width="2" fill="none"/>';
  // خطوط التمدد على الكتف وبداية العضلة
  if (marks > 0) { var c = markCol(1, 0); [[-44, -40, 34, 62], [-28, -50, 40, 66], [-10, -54, 42, 70], [8, -52, 40, 74], [24, -44, 34, 78], [-34, -10, 30, 60], [-14, -16, 32, 64]].forEach(function (q) { g += stripe(q[0], q[1], q[2], 3.4, q[3], c, marks); }); }
  return G(x, y, s, g);
}
// أنبوبة كريم كورتيزون
function tubeC(x, y, s, rot, col, txt) { return G(x, y, s, shape("M-120 -40 L90 -34 L120 -16 L120 16 L90 34 L-120 40 L-130 0 Z", "#f4f1ea", false, 2.6) + R(120, -12, 30, 24, col || BLUE, 2.2, 4) + R(-70, -22, 130, 44, col || BLUE, 2, 6) + T(txt || "", -5, 9, 22, "#fff", 900) + line(-120, -40, -130, 0, INK, 2) + line(-126, -24, -116, -26, INK, 1.4) + line(-126, 24, -116, 26, INK, 1.4), rot); }
function pillS(x, y, rot, col) { return G(x, y, 1, R(-22, -10, 44, 20, "#f4f1ea", 2, 10) + '<rect x="0" y="-10" width="22" height="20" rx="0" fill="' + (col || ORANGE) + '"/>' + R(-22, -10, 44, 20, "none", 2, 10), rot); }
// جهاز ليزر: o.on شعاع
function laserPen(x, y, s, t, on) { var g = ""; if (on > 0) g += op(on * (0.6 + 0.4 * Math.sin(t * 20)), '<path d="M-14 40 L-40 150 L40 150 L14 40 Z" fill="#e8504a" opacity=".45"/>' + line(0, 40, 0, 150, "#e8504a", 5)); g += shape("M-34 -220 L34 -220 L30 10 L16 40 L-16 40 L-30 10 Z", "#e6e8ec", true, 2.6) + R(-22, -180, 44, 60, "#4f7aa0", 2, 6) + circle(0, -90, 10, on > 0 ? "#e8504a" : GREY, false, 2) + R(-12, 30, 24, 14, INK, 0, 3); return G(x, y, s, g); }
// رولر إبر: rot زاوية
function roller(x, y, s, t) { var g = line(0, 0, 0, -190, INK, 14) + line(0, 0, 0, -190, "#c9a77a", 9) + R(-60, -10, 120, 30, "#f0f0f0", 2.4, 8) + R(-70, 18, 140, 44, "#d7dbe0", 2.6, 22); for (var i = 0; i < 9; i++) { var xx = -60 + i * 15 + ((t * 40) % 15); if (xx > 64) xx -= 135; g += line(xx, 62, xx, 72, INK, 2) + line(xx, 18, xx, 8, INK, 2); } return G(x, y, s, g); }
// برطمان زبدة كاكاو، وإزازة زيت زيتون
function jarCocoa(x, y, s) { return G(x, y, s, R(-80, -120, 160, 30, "#7a4a2b", 2.6, 8) + R(-90, -92, 180, 150, "#f3e6cf", 2.6, 18) + R(-90, -60, 180, 70, "#8b5a36", 2.4, 0) + T("زبدة كاكاو", 0, -16, 26, "#fff", 900) + E(0, 30, 50, 10, "#e3cba3", 1.6)); }
function oilBottle(x, y, s) { return G(x, y, s, R(-16, -200, 32, 30, "#3e6b2f", 2.4, 4) + shape("M-16 -172 L16 -172 L20 -130 C60 -110 66 -80 66 -40 L66 60 C66 72 56 80 44 80 L-44 80 C-56 80 -66 72 -66 60 L-66 -40 C-66 -80 -60 -110 -20 -130 Z", "#c7d36a", true, 2.6) + R(-58, -30, 116, 70, "#f8f2e4", 2.2, 6) + T("زيت", 0, 0, 24, "#3e6b2f", 900) + T("زيتون", 0, 28, 22, "#3e6b2f", 900)); }
// ورقة بحث
function paperDoc(x, y, s, k, t) { k = pop(k); if (k <= 0) return ""; var g = R(-150, -190, 300, 380, INK, 0, 10) + R(-156, -196, 300, 380, "#fffdf6", 2.6, 10); g += R(-130, -170, 140, 24, BLUE, 0, 4) + T("٢٠١٢", 80, -150, 34, ORANGE, 900); for (var i = 0; i < 9; i++) g += R(-130, -120 + i * 30, 240 - (i % 3) * 40, 10, "#ddd5c4", 0, 5); g += circle(80, 130, 34, "#f8f2e4", false, 2.4) + T("؟", 80, 144, 40, ORANGE, 900); return G(x, y, k * s, g, Math.sin(t * 1.4) * 2); }
// إيد بتشاور (صباع لفوق)، press بيدوس
function pointer(x, y, s, press) { var p = press || 0; return G(x, y + p * 14, s, shape("M-8 -90 C-8 -104 12 -104 12 -90 L12 -30 L40 -26 C56 -24 60 -10 58 4 L52 60 L-30 60 L-44 0 C-50 -12 -36 -20 -26 -10 L-8 6 Z", SKINB, false, 2.6) + line(12, -30, 14, 10, INK, 1.6) + line(34, -26, 34, 10, INK, 1.6) + R(-34, 60, 90, 40, "#4f7aa0", 2.4, 6)); }
// إيد مفتوحة فاضية
function openHand(x, y, s) { var g = shape("M-60 20 C-70 -20 -60 -60 -50 -90 C-46 -104 -30 -100 -32 -86 L-30 -40 L-24 -120 C-22 -136 -2 -134 -4 -118 L-6 -40 L4 -130 C6 -146 26 -144 24 -128 L18 -40 L30 -116 C32 -130 50 -128 48 -112 L40 -30 L60 -70 C66 -82 82 -76 78 -62 L56 10 C50 40 30 60 0 60 C-30 60 -54 46 -60 20 Z", SKINB, false, 2.6); return G(x, y, s, g); }
// عمود مقارنة
function barV(x, y, w, h, col, k, label) { return barC(x, y, w, h, col, k) + T(label, x, y + 40, 24, INK, 800); }
// ساعة صغيرة بتلف
function clockS(x, y, r, t) { var s = circle(x, y, r, "#f8f2e4", false, 3); for (var i = 0; i < 12; i++) { var a = i / 12 * 6.283; s += line(x + Math.sin(a) * r * 0.8, y - Math.cos(a) * r * 0.8, x + Math.sin(a) * r * 0.92, y - Math.cos(a) * r * 0.92, INK, 2); } var a1 = t * 4, a2 = t * 0.4; return s + line(x, y, x + Math.sin(a1) * r * 0.72, y - Math.cos(a1) * r * 0.72, ORANGE, 3) + line(x, y, x + Math.sin(a2) * r * 0.5, y - Math.cos(a2) * r * 0.5, INK, 4) + circle(x, y, 4, INK, false, 0); }
function chip(x, y, col, txt, k) { return pbub(x, y, k, R(-70, -28, 140, 56, col, 2.6, 28) + T(txt, 0, 10, 26, "#fff", 900)); }
// مسطرة طول
function ruler(x, yB, h, t) { var s = R(x - 20, yB - h, 40, h, "#f2e2b8", 2.4, 4); for (var i = 0; i < h / 20; i++) s += line(x - 20, yB - i * 20, x - 20 + (i % 5 ? 12 : 24), yB - i * 20, INK, 2); return s; }

// ════════════════ المشاهد ════════════════
var GROUND = 900;
function floorBg(t) { return paper() + R(-600, GROUND, 1840, 600, "#e3d6bb", 0) + '<rect x="-600" y="' + GROUND + '" width="1840" height="600" fill="url(#hatch)" opacity=".4"/>' + line(-600, GROUND, 1240, GROUND, INK, 2.6); }

// 0: ليه بتظهر خطوط على جلدك كأنه اتشرخ من جوه؟  (صورة المستخدم بأصلها، والحركة كلها مونتاج: زوم وتنقّل للكاميرا)
STILL[0] = 1; RAW[0] = 1;
function cam0(u, d) {
  var K = [[0, 320, 560, 1.22], [0.5, 320, 560, 1.0], [1.5, 213, 500, 1.5], [2.5, 427, 520, 1.5], [3.4, 320, 560, 1.06], [9, 320, 560, 1.03]];
  for (var i = 0; i < K.length - 1; i++) if (u < K[i + 1][0]) { var k = ease((u - K[i][0]) / (K[i + 1][0] - K[i][0])); return [lerp(K[i][1], K[i + 1][1], k), lerp(K[i][2], K[i + 1][2], k), lerp(K[i][3], K[i + 1][3], k)]; }
  return [320, 560, 1.03];
}
shot(0, cam0, function (u, d, t) {
  var h = 640 * 1672 / 1079, s = paper() + '<image href="../img/belly.jpg" x="0" y="' + f(560 - h / 2) + '" width="640" height="' + f(h) + '" preserveAspectRatio="none"/>';
  // فلاش أبيض خفيف في الأول
  s += op(clamp(1 - u / 0.35) * 0.8, '<rect x="-600" y="-600" width="1840" height="2400" fill="#fff"/>');
  // دواير بتترسم حوالين الخطوط وهي بتظهر
  s += op(u < 1.9 ? 1 : clamp(1 - (u - 1.9) / 0.3), ring(92, 515, 66, t, ease((u - 0.9) / 0.5)));
  s += op(u < 3.0 ? 1 : clamp(1 - (u - 3.0) / 0.3), ring(488, 500, 70, t, ease((u - 1.9) / 0.5)));
  s += qMark(500, 300, (u - 2.9) / 0.4, t, 0.6);
  return s;
});
// 1: علامات التمدد دي بتظهر في البطن والفخاد والجنب والدراع.
shot(1, camMove([320, 540, 1.0], [320, 520, 1.04]), function (u, d, t) {
  var hl = [], Z = [["belly", 1.2, "البطن", 470, 350], ["thigh", 1.9, "الفخاد", 470, 760], ["side", 2.6, "الجنب", 160, 420], ["arm", 3.2, "الدراع", 150, 300]];
  var s = paper() + personF(320, 960, 1.3, t, { marks: ease((u - 0.2) / 0.8) });
  Z.forEach(function (z) { if (u > z[1]) hl.push(z[0]); });
  if (hl.length) s = paper() + personF(320, 960, 1.3, t, { marks: 1, hl: hl });
  Z.forEach(function (z) { s += tag(z[2], z[3], z[4], (u - z[1]) / 0.35, z[0] === "belly" || z[0] === "thigh" ? ORANGE : BLUE, 30); });
  return s;
});
// 2: طب إيه اللي بيحصل جوه الجلد بالظبط؟
shot(2, camMove([320, 520, 1.0], [320, 560, 1.06]), function (u, d, t) {
  var s = paper() + skinTop(320, 220, 520, 220, t, { n: 4, rot: 80 });
  var k = ease((u - 0.3) / 0.8);
  s += ring(320, 220, 70, t, k) + op(k, '<path d="M250 230 L60 520 M390 230 L580 520" stroke="' + INK + '" stroke-width="2" stroke-dasharray="8 6" fill="none"/>');
  s += op(k, G(320, 520, 0.7, G(-320, -300, 1, skinSec(t, { L: 3, fib: 1 }))));
  s += qMark(320, 700, (u - 1.0) / 0.4, t, 0.8);
  return s;
});
// 3: جلدك مش طبقة واحدة، ده تلات طبقات فوق بعض.
shot(3, camMove([320, 600, 1.0], [320, 600, 1.04]), function (u, d, t) {
  var L = 3 * clamp((u - 0.7) / (d - 1.6)), s = paper() + skinSec(t, { L: Math.max(L, u < 0.9 ? 1 : 0), fib: 0.4 });
  s += callout("1", 590, 330, clamp(L)) + callout("2", 590, 510, L - 1) + callout("3", 590, 780, L - 2);
  s += tag("٣ طبقات", 320, 200, (u - 1.6) / 0.4, BLUE, 40);
  return s;
});
// 4: فوق البشرة، وتحتها الأدمة، وتحتها طبقة الدهون.
shot(4, camMove([320, 600, 1.0], [320, 620, 1.04]), function (u, d, t) {
  var hl = u < 1.3 ? "epi" : u < 2.4 ? "derm" : "fat", s = paper() + skinSec(t, { fib: 0.5, hl: hl });
  s += label(200, 330, 200, 190, "البشرة", OLIVE, ease((u - 0.2) / 0.5), 34);
  s += label(420, 520, 480, 190, "الأدمة", OLIVE, ease((u - 1.3) / 0.5), 34) + label(320, 800, 320, 990, "الدهون", OLIVE, ease((u - 2.4) / 0.5), 34);
  return s;
});
// 5: الأدمة دي فيها شبكة ألياف اسمها الكولاجين والإيلاستين.
shot(5, camMove([320, 560, 1.0], [320, 520, 1.3]), function (u, d, t) {
  var s = paper() + skinSec(t, { fib: ease((u - 0.2) / 0.9), hl: "derm" });
  s += label(150, 394, 190, 250, "الكولاجين", ORANGE, ease((u - 1.3) / 0.5), 30) + label(460, 418, 450, 250, "الإيلاستين", BLUE, ease((u - 2.0) / 0.5), 30);
  return s;
});
// 6: الكولاجين بيدي الجلد قوته، والإيلاستين بيخليه يتمط ويرجع زي الأستيك.
shot(6, camMove([320, 520, 1.3], [320, 520, 1.3]), function (u, d, t) {
  var s = paper() + skinSec(t, { spring: u > 1.8 ? 1 : 0 });
  if (u < 1.9) s += '<rect x="40" y="380" width="560" height="260" fill="none"/>' + op(0.5 + 0.5 * Math.sin(t * 6), '<path d="' + fiberPath(46, 594, 394, 11, 26, 0) + '" stroke="' + ORANGE + '" stroke-width="16" fill="none" opacity=".35"/>');
  s += tag("قوة", 200, 300, (u - 0.6) / 0.4, ORANGE, 30) + tag("أستيك", 440, 300, (u - 2.6) / 0.4, BLUE, 30);
  s += op(clamp((u - 2.6) / 0.3), G(440, 690, 1, '<ellipse cx="0" cy="0" rx="' + f(50 + 18 * Math.sin(t * 3)) + '" ry="16" fill="none" stroke="' + INK + '" stroke-width="9"/><ellipse cx="0" cy="0" rx="' + f(50 + 18 * Math.sin(t * 3)) + '" ry="16" fill="none" stroke="#d8b04a" stroke-width="5"/>'));
  return s;
});
// 7: لما الجسم يكبر أسرع من قدرة الجلد إنه يلحق يتمط.
shot(7, camMove([320, 560, 1.15], [320, 600, 1.0]), function (u, d, t) {
  var st = 0.85 * ease((u - 0.3) / (d - 0.5)), s = paper() + skinSec(t, { st: st, pull: clamp((u - 0.2) / 0.4) });
  // سباق: الجسم قدام والجلد ورا
  var gb = ease((u - 0.4) / 1.6), gs = gb * 0.55;
  s += T("الجسم", 530, 145, 26, INK, 800) + R(80, 120, 380 * gb + 4, 30, ORANGE, 2.4, 15);
  s += T("الجلد", 530, 205, 26, INK, 800) + R(80, 180, 380 * gs + 4, 30, OLIVE, 2.4, 15);
  s += tag("أسرع!", 320, 980, (u - 1.2) / 0.4, ORANGE, 36);
  return s;
});
// 8: الألياف دي بتتشد لحد ما تتقطع من جوه.
shot(8, camMove([320, 520, 1.15], [320, 520, 1.25]), function (u, d, t) {
  var tr = ease((u - 1.1) / 0.5), s = paper() + skinSec(t, { st: 0.85 + 0.1 * tr, tear: tr, pull: 1 });
  if (u > 1.1 && u < 1.9) s += sparkle(320, 500, t, 1 - (u - 1.1) / 0.8, 8, 110);
  s += tag("بتتشد", 200, 260, (u - 0.3) / 0.4, BLUE, 30) + tag("بتتقطع!", 440, 260, (u - 1.2) / 0.4, ORANGE, 32);
  return s;
});
// 9: البشرة اللي فوق بتفضل سليمة، بس اللي تحتها اتقطع.
shot(9, camMove([320, 500, 1.15], [320, 520, 1.15]), function (u, d, t) {
  var s = paper() + skinSec(t, { st: 0.95, tear: 1 });
  s += check(140, 230, (u - 0.5) / 0.4) + label(200, 320, 260, 230, "سليمة", OLIVE, ease((u - 0.5) / 0.5), 30);
  s += ring(320, 500, 90, t, ease((u - 1.8) / 0.5)) + tag("اتقطع", 320, 680, (u - 2.0) / 0.4, ORANGE, 32);
  return s;
});
// 10: فبتشوف الخط كأنه شرخ تحت سطح الجلد.
shot(10, camMove([320, 520, 1.15], [320, 560, 0.95]), function (u, d, t) {
  var s = paper() + skinSec(t, { st: 0.95, tear: 1, red: 0.15 });
  s += inset(470, 160, 110, skinTop(0, 0, 230, 230, t, { n: 1, red: 0.2, rot: 90 }), (u - 0.6) / 0.4);
  s += op(clamp((u - 0.9) / 0.3), arrow(330, 290, 400, 220, ORANGE, 4, ease((u - 0.9) / 0.5)));
  s += tag("شرخ تحت السطح", 200, 150, (u - 1.3) / 0.4, ORANGE, 28);
  return s;
});
// 11: في الأول بيكون لونه أحمر أو بنفسجي، عشان الأوعية الدموية باينة من الشق.
shot(11, camMove([320, 540, 1.0], [320, 520, 1.2]), function (u, d, t) {
  var r = ease((u - 0.3) / 1.0), s = paper() + skinSec(t, { st: 0.95, tear: 1, red: r });
  s += chip(190, 200, REDM, "أحمر", (u - 0.8) / 0.35) + chip(450, 200, PURP, "بنفسجي", (u - 1.5) / 0.35);
  s += label(320, 470, 480, 740, "الأوعية الدموية", BLUE, ease((u - 2.4) / 0.5), 28);
  return s;
});
// 12: ومع الوقت الأوعية دي بتضمر، والخط يبقى أبيض فضي.
shot(12, camMove([320, 520, 1.15], [320, 540, 1.0]), function (u, d, t) {
  var w = ease((u - 0.6) / (d - 1.2)), s = paper() + skinSec(t, { st: 0.95, tear: 1, red: 1 - w, white: w });
  s += clockS(120, 190, 56, t) + inset(480, 190, 100, skinTop(0, 0, 210, 210, t, { n: 1, red: 1 - w, white: w, rot: 90 }), (u - 0.2) / 0.4);
  s += tag("أبيض فضي", 320, 980, (u - 2.0) / 0.4, BLUE, 32);
  return s;
});
// 13: والخط الأبيض ده في الحقيقة ندبة، زي أثر الجرح بالظبط.
shot(13, camMove([320, 560, 1.0], [320, 560, 1.04]), function (u, d, t) {
  var s = paper() + G(320, 640, 0.72, G(-320, -600, 1, skinSec(t, { st: 0.95, tear: 1, red: 0, white: 1 })));
  s += inset(170, 210, 105, skinTop(0, 0, 220, 220, t, { n: 1, red: 0, white: 1, rot: 90 }), (u - 0.2) / 0.4) + inset(470, 210, 105, skinTop(0, 0, 220, 220, t, { n: 0, cut: 1 }), (u - 1.6) / 0.4);
  s += T("=", 320, 236, 80, ORANGE, 900).replace("<text", '<text opacity="' + f(clamp((u - 1.8) / 0.3)) + '"');
  s += tag("ندبة", 170, 370, (u - 0.9) / 0.4, ORANGE, 32) + tag("أثر جرح", 470, 370, (u - 2.0) / 0.4, OLIVE, 30);
  return s;
});
// 14: وفي الحمل بيظهر عند لحد تسعين في المية من الستات.
shot(14, camMove([320, 580, 1.0], [320, 580, 1.05]), function (u, d, t) {
  var pg = ease(u / 1.6), s = floorBg(t) + mama4(220, GROUND, 1.35, t, { preg: pg, smile: 1 });
  s += inset(490, 470, 110, skinTop(0, 0, 230, 230, t, { n: 4, k: ease((u - 0.8) / 1.0), rot: 70 }), (u - 0.6) / 0.4);
  s += op(clamp((u - 0.8) / 0.3), '<path d="M' + f(220 + 1.35 * (40 + 70 * pg)) + ' 560 L390 500" stroke="' + INK + '" stroke-width="2" stroke-dasharray="8 6"/>');
  s += numBox(ar(counter(u, 1.2, 2.4, 0, 90)) + "٪", 470, 220, (u - 1.1) / 0.4, 34) + nb("لحد", 470, 140, (u - 1.1) / 0.4, 22);
  return s;
});
// 15: وفي سن البلوغ لما الطول يزيد فجأة، بيجي للولاد والبنات.
shot(15, camMove([320, 600, 1.0], [320, 580, 1.04]), function (u, d, t) {
  var gr = ease((u - 0.3) / 1.4), sc = lerp(0.85, 1.12, gr), s = floorBg(t) + ruler(320, GROUND, 680, t);
  s += personF(170, GROUND, sc, t, { shirt: "#4f7aa0", marks: ease((u - 1.4) / 0.6) });
  s += personF(470, GROUND, sc * 0.97, t + 1, { shirt: "#e58e6f", girl: 1, marks: ease((u - 1.4) / 0.6) });
  s += arrow(320, GROUND - 560 * 0.85, 320, GROUND - 560 * sc - 20, ORANGE, 5, gr);
  s += tag("فجأة!", 320, 170, (u - 0.9) / 0.4, ORANGE, 34) + tag("ولاد", 170, 960, (u - 2.0) / 0.4, BLUE, 26) + tag("بنات", 470, 960, (u - 2.3) / 0.4, BLUE, 26);
  return s;
});
// 16: ولما الوزن يزيد بسرعة، أو العضلة تكبر بسرعة عند لاعيبة كمال الأجسام.
shot(16, camMove([320, 560, 1.0], [320, 560, 1.04]), function (u, d, t) {
  var s = paper() + scaleTop(320, 330, 1.15, ease((u - 0.2) / 1.0), t) + tag("الوزن", 320, 150, (u - 0.3) / 0.4, ORANGE, 30);
  var bg = ease((u - 1.8) / 1.2);
  s += op(clamp((u - 1.5) / 0.4), armFlex(250, 800, 1.15, t, bg, ease((u - 2.6) / 0.6)));
  s += tag("العضلة", 170, 650, (u - 1.9) / 0.4, OLIVE, 30);
  return s;
});
// 17: وكمان الكورتيزون بيضعّف الخلايا اللي بتصنع الكولاجين، فالجلد يتقطع أسهل.
shot(17, camMove([320, 560, 1.0], [320, 580, 1.04]), function (u, d, t) {
  var fd = ease((u - 1.0) / 1.6), s = paper() + tubeC(230, 180, 1.0, -8, BLUE, "كورتيزون") + pillS(470, 150, 20, ORANGE) + pillS(520, 210, -30, ORANGE);
  s += G(320, 660, 0.75, G(-320, -600, 1, skinSec(t, { cell: 1, fade: fd, fib: 1 - 0.5 * fd, st: 0.6 * ease((u - 2.8) / 0.8), tear: ease((u - 3.2) / 0.6) })));
  s += label(320 + (200 - 320) * 0.75, 660 + (470 - 600) * 0.75, 120, 330, "الخلايا", BLUE, ease((u - 0.8) / 0.5), 26);
  s += tag("أسهل", 470, 330, (u - 3.2) / 0.4, ORANGE, 30);
  return s;
});
// 18: والوراثة ليها دور كبير، لو مامتك كان عندها، احتمال كبير تجيلك.
shot(18, camMove([320, 560, 1.0], [320, 560, 1.04]), function (u, d, t) {
  var s = paper() + portrait(160, 360, 1.0, t, { bob: 1 }) + portrait(480, 360, 0.9, t, { girl: 1 }) + dna(320, 360, 220, t, clamp((u - 0.2) / 0.4));
  s += tag("ماما", 160, 540, (u - 1.4) / 0.4, BLUE, 28) + tag("إنتي", 480, 540, (u - 2.6) / 0.4, BLUE, 28);
  s += op(clamp((u - 1.6) / 0.4), skinTop(160, 760, 220, 200, t, { n: 3, rot: 75 })) + op(clamp((u - 2.8) / 0.4), skinTop(480, 760, 200, 200, t, { n: 3, rot: 75, k: ease((u - 2.8) / 0.8) }));
  s += op(clamp((u - 2.6) / 0.3), arrow(280, 760, 360, 760, ORANGE, 5, ease((u - 2.6) / 0.5)));
  s += tag("الوراثة", 320, 150, (u - 0.2) / 0.4, ORANGE, 34);
  return s;
});
// 19: الخط الأحمر الجديد أسهل في العلاج من الأبيض القديم.
shot(19, camMove([320, 560, 1.0], [320, 560, 1.04]), function (u, d, t) {
  var s = paper() + skinTop(170, 480, 250, 400, t, { n: 3, red: 1, rot: 80 }) + skinTop(470, 480, 250, 400, t, { n: 3, red: 0, white: 1, rot: 80 });
  s += tag("جديد", 170, 230, (u - 0.2) / 0.4, REDM, 28) + tag("قديم", 470, 230, (u - 1.6) / 0.4, GREY, 28);
  s += check(170, 780, (u - 1.0) / 0.4) + pbub(470, 780, (u - 2.0) / 0.4, circle(0, 0, 30, "#c9c2b4", false, 3) + '<path d="M-12 1 L-4 9 L13 -9" stroke="#fff" stroke-width="6" fill="none"/>');
  s += tag("أسهل", 170, 900, (u - 1.2) / 0.4, OLIVE, 30);
  return s;
});
// 20: الليزر والميكرونيدلينج بيحسّنوا شكلها، بس صعب يمسحوها خالص.
shot(20, camMove([320, 560, 1.0], [320, 560, 1.04]), function (u, d, t) {
  var fd = ease((u - 0.4) / 2.4), s = paper() + skinTop(320, 700, 520, 360, t, { n: 4, red: 0.5, white: 0.5, rot: 80, fade: fd });
  var lx = lerp(150, 490, (Math.sin(u * 1.6) + 1) / 2);
  if (u < 1.9) s += laserPen(lx, 400, 1.0, t, 1) + tag("الليزر", 160, 190, (u - 0.2) / 0.4, ORANGE, 30);
  else s += roller(lerp(160, 480, (Math.sin((u - 1.9) * 2.2) + 1) / 2), 580, 1.0, t) + tag("ميكرونيدلينج", 320, 190, (u - 1.9) / 0.4, BLUE, 28);
  s += tag("صعب تختفي خالص", 320, 960, (u - 3.0) / 0.4, ORANGE, 28);
  return s;
});
// 21: وأغرب حاجة إن مراجعة علمية كبيرة سنة ألفين واتناشر بصّت على كريمات الحمل.
shot(21, camMove([320, 560, 1.0], [320, 560, 1.05]), function (u, d, t) {
  var s = paper() + paperDoc(320, 400, 1.0, (u - 0.2) / 0.5, t);
  s += op(clamp((u - 2.6) / 0.4), jarCocoa(170, 820, 0.9) + oilBottle(470, 800, 0.95)) + tubeC(320, 900, 0.6, 0, "#c9718a", "كريم").replace("<g", '<g opacity="' + f(clamp((u - 3.0) / 0.4)) + '"');
  return s;
});
// 22: ولقت إن زبدة الكاكاو وزيت الزيتون ما فرقوش عن إنك ما تحطيش حاجة خالص.
shot(22, camMove([320, 560, 1.0], [320, 560, 1.04]), function (u, d, t) {
  var s = paper() + jarCocoa(120, 330, 0.65) + oilBottle(320, 330, 0.65) + openHand(520, 340, 0.9);
  var k = ease((u - 2.4) / 1.0);
  s += barV(120, 820, 90, 260, REDM, k, "كاكاو") + barV(320, 820, 90, 260, REDM, k, "زيتون") + barV(520, 820, 90, 260, REDM, k, "ولا حاجة");
  s += T("=", 220, 720, 70, ORANGE, 900).replace("<text", '<text opacity="' + f(clamp((u - 3.2) / 0.3)) + '"') + T("=", 420, 720, 70, ORANGE, 900).replace("<text", '<text opacity="' + f(clamp((u - 3.4) / 0.3)) + '"');
  s += tag("ما فرقوش!", 320, 980, (u - 3.6) / 0.4, ORANGE, 34);
  return s;
});
// 23: ولو وصلت لحد هنا متنساش تدوس لايك وتابعنا
shot(23, camMove([320, 560, 1.0], [320, 560, 1.04]), function (u, d, t) {
  var fol = u > 2.3, s = paper() + pageCard(t, fol, pop((u - 0.1) / 0.4));
  s += likeIcon(130, 1000, (u - 1.3) / 0.35, t);
  var tap = u > 1.9 && u < 2.8, pr = tap ? Math.max(0, Math.sin((u - 1.9) / 0.9 * Math.PI)) : 0;
  s += op(clamp((u - 1.6) / 0.3) * (u > 3.0 ? clamp(1 - (u - 3.0) / 0.4) : 1), pointer(470, 790 + (u < 1.9 ? 60 * (1 - (u - 1.6) / 0.3) : 0), 1.0, pr));
  if (fol) s += sparkle(450, 655, t, clamp((u - 2.3) / 0.3), 6, 140);
  return s;
});
