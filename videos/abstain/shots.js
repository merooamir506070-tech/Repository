// مكتبة مشتركة منسوخة من فيديوهات السكتش اللي فاتت (البيبي والأم وكارت الصفحة).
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
// إيه اللي بيحصل للست لو بعدت عن العلاقة فترة طويلة: مشهد لكل سطر (0 لـ21)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص (320, 522).
// رسمات مشتركة: الأوضة بالست رقم ٣ mama4()، قطاع الراس headSec() (الهرمونات)، أوضة النوم بالليل bedroom() + lyingW()، قطاع الحوض الجانبي pelSec()، والإغريق greek() + wander().

var HR4 = "#9a4f2c", HR4D = "#6e3519", SWT = "#8e4a63", SWTD = "#6f3349", TR = "#7d8a55", TRD = "#626e40", SNK = "#f4efe0";
function mama4(x, y, s, t, o) {
  o = o || {}; var g = "", b = Math.sin(t * 2.2) * 1.5, pat = o.pat ? -Math.abs(Math.sin(t * 6)) * 12 : 0, sit = o.lap || o.prone, dy = sit ? 90 : 0;
  if (sit) {
    g += R(-90, -170, 130, 18, WOOD, 2.2, 3) + R(-90, -440, 18, 290, WOOD, 2.2, 3) + R(-84, -152, 12, 152, WOOD, 2) + R(22, -152, 12, 152, WOOD, 2);
    g += limb3([[-30, -186], [86, -176], [90, -14]], TRD, 38) + shape("M70 -14 C68 -2 104 0 110 -8 L100 -14 Z", SNK, false, 2);
    g += limb3([[-20, -180], [96, -170], [102, -14]], TR, 40) + shape("M82 -14 C80 -2 118 0 122 -8 L112 -14 Z", SNK, false, 2);
  } else {
    g += shape("M-30 -250 L-36 -14 L-4 -14 L2 -190 Z", TRD, true, 2.4) + shape("M-38 -14 C-40 -2 -6 -2 2 -10 L-4 -14 Z", SNK, false, 2);
    g += shape("M-16 -250 L30 -250 L36 -14 L2 -14 Z", TR, true, 2.4) + shape("M0 -14 C-2 -2 40 0 44 -8 L36 -14 Z", SNK, false, 2) + line(14, -236, 18, -30, "#2e3850", 1.4, ' opacity=".5"');
  }
  var u = "";
  u += shape("M-26 -400 Q2 -414 30 -400 L36 -240 Q2 -230 -34 -240 Z", SWT, false, 2.4);
  u += shape("M-30 -404 Q-16 -410 -4 -404 L6 -330 L" + (sit ? "10 -236 Q-14 -228 -40 -236" : "14 -150 Q-14 -142 -46 -152") + " L-38 -300 Z", SWT, true, 2.4);
  u += shape("M22 -398 Q30 -404 36 -396 L" + (sit ? "40 -240 Q34 -236 26 -238" : "46 -160 Q36 -154 26 -158") + " L22 -300 Z", SWTD, true, 2.2);
  var back = "", front = "", bb = "";
  if (o.hold) {
    back = limb3([[-8, -392], [6, -300], [62, -276]], SWTD, 22) + circle(66, -276, 11, SKINB, false, 1.8);
    bb = '<g transform="translate(58 -398) scale(0.92) rotate(6)">' + babyF({ burp: o.bburp, cry: o.bcry, sleep: o.bsleep, stain: o.bstain }, t) + '</g>';
    front = limb3([[14, -392], [48, -318 + pat * 0.4], [86, -346 + pat]], SWT, 22) + '<path d="M84 ' + f(-358 + pat) + ' q16 -2 18 12 q-6 10 -18 6 Z" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2"/>' + (o.pat ? patMarks(112, -354, t, 1) : "");
  } else if (o.lap) {
    bb = baby(60, -196, 0.62, SIT, t, { smile: !o.bcry, cry: o.bcry, sleep: o.bburp });
    back = limb3([[-8, -392], [-30, -300], [34, -266 + pat]], SWTD, 22) + circle(38, -266 + pat, 11, SKINB, false, 1.8);
    front = limb3([[14, -392], [70, -330], [88, -300]], SWT, 22) + '<path d="M84 -306 q18 -4 22 8 q-8 10 -22 4 Z" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2"/>' + (o.pat ? patMarks(10, -270, t, 1) : "");
  } else if (o.prone) {
    bb = baby(60, -206, 0.62, PRONE, t, { smile: 1 });
    back = limb3([[-8, -392], [-20, -300], [0, -250]], SWTD, 22) + circle(2, -246, 10, SKINB, false, 1.8);
    front = limb3([[14, -392], [40, -300], [30, -262 + pat]], SWT, 22) + '<path d="M18 ' + f(-268 + pat) + ' q14 -8 26 0 q-4 10 -26 6 Z" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2"/>' + (o.pat ? patMarks(34, -300, t, 1) : "");
  } else {
    back = limb3([[-8, -392], [-22, -310], [-14, -236]], SWTD, 22) + circle(-14, -230, 10, SKINB, false, 1.8);
    front = limb3([[14, -392], [22, -312], [34, -236]], SWT, 22) + circle(36, -230, 11, SKINB, false, 2);
  }
  // الراس والشعر: بوب مموّج نحاسي لحد الكتف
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
  g += '<g transform="translate(0 ' + f(dy + b) + ')">' + back + u + h + '</g>' + (sit ? bb : '<g transform="translate(0 ' + f(b) + ')">' + bb + '</g>') + '<g transform="translate(0 ' + f(dy + b) + ')">' + front + '</g>';
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')">' + g + '</g>';
}

// ── أدوات صغيرة ──
function hx(c) { return [parseInt(c.substr(1, 2), 16), parseInt(c.substr(3, 2), 16), parseInt(c.substr(5, 2), 16)]; }
function mixC(a, b, k) { var A = hx(a), B = hx(b); k = clamp(k); return "#" + [0, 1, 2].map(function (i) { var v = Math.round(lerp(A[i], B[i], k)).toString(16); return v.length < 2 ? "0" + v : v; }).join(""); }
function dotsAlong(P, t, n, col, r, sp, k) { if (k <= 0) return ""; var s = ""; for (var i = 0; i < n; i++) { var p = (t * sp + i / n) % 1, q = along(P, p); s += circle(q[0], q[1], r * (0.7 + 0.3 * Math.sin(t * 5 + i)), col, false, 1.4); } return op(k, s); }
var OXY = "#e8799a", DOPA = "#f2c14e", PROL = "#6fa3c8", ESTR = "#b27bc4", SKINP = "#f1d2bd";

// ── قطاع الراس من الجنب (الوش لليمين): المخ، تحت المهاد، الغدة النخامية، والهرمونات نازلة ──
// o.hor = [[لون, k], ...]، o.glow: توهج الغدة، o.dim: المخ باهت
function headSec(x, y, s, t, o) {
  o = o || {}; var g = "";
  g += shape("M-150 -40 C-170 -170 -60 -240 40 -222 C130 -204 172 -134 168 -64 L194 -14 L168 4 L174 30 L160 40 C164 62 150 80 128 84 C110 112 90 128 60 134 L64 260 L-74 260 L-80 122 C-128 92 -146 30 -150 -40 Z", SKINP, false, 2.6);
  g += '<path d="M-160 -40 C-192 -204 -40 -272 62 -228 C120 -204 152 -172 154 -150 C84 -192 0 -182 -60 -150 C-102 -100 -112 0 -98 70 L-84 116 C-132 124 -172 60 -160 -40 Z" fill="' + HR4 + '" stroke="' + INK + '" stroke-width="2.2"/>';
  g += '<path d="M-150 -60 q10 30 0 60 q-8 30 6 56 M-130 -80 q10 30 0 60" stroke="' + HR4D + '" stroke-width="3" fill="none"/>';
  // المخ
  var bc = o.dim ? "#e7d0cc" : "#eeb9b5";
  g += shape("M-112 -60 C-122 -150 -40 -196 40 -186 C108 -176 136 -128 126 -70 C120 -32 88 -14 60 -14 C34 14 -6 24 -36 6 C-76 16 -108 -12 -112 -60 Z", bc, true, 2.4);
  g += '<path d="M-80 -120 q20 -20 40 0 q20 20 40 0 M-90 -70 q24 -16 46 4 q22 18 50 -6 M10 -150 q16 18 0 40 M-40 -40 q20 -14 40 4 M60 -110 q20 10 30 40" stroke="#b97a76" stroke-width="2.4" fill="none" stroke-linecap="round"/>';
  g += E(-74, 26, 40, 24, "#e3a9a5", 2.2) + '<path d="M-100 22 h52 M-96 32 h44" stroke="#b97a76" stroke-width="1.6"/>';
  g += shape("M-26 4 C-14 40 -12 90 -16 150 L10 150 C8 90 8 40 4 0 Z", "#e3a9a5", false, 2);
  // تحت المهاد والنخامية
  var gl = o.glow ? 0.6 + 0.4 * Math.sin(t * 5) : 0;
  if (gl) g += circle(46, 18, 40, "url(#glowO)", false, 0);
  g += circle(40, 4, 13, "#e58f6b", false, 2) + line(42, 16, 50, 32, INK, 2.4) + circle(52, 42, 11, "#d9734d", false, 2);
  // العين والبق
  g += E(132, -60, 5, 6, INK, 0) + line(120, -76, 144, -78, HR4D, 3) + '<path d="M148 52 q8 4 14 -2" stroke="#b8434f" stroke-width="3" fill="none" stroke-linecap="round"/>';
  // الهرمونات نازلة من النخامية للرقبة والجسم + نقط حوالين المخ
  (o.hor || []).forEach(function (h, j) {
    g += dotsAlong([[52, 50], [40, 110], [20, 190], [10, 300]], t + j * 0.33, 6, h[0], 8, 0.45, h[1]);
    var sp = ""; for (var i = 0; i < 5; i++) { var a = i / 5 * 6.283 + t * 0.7 + j, p = (t * 0.5 + i / 5 + j * 0.2) % 1; sp += op(Math.sin(p * Math.PI), circle(46 + Math.cos(a) * (30 + p * 120), 20 + Math.sin(a) * (30 + p * 110), 7, h[0], false, 1.2)); }
    g += op(h[1], sp);
  });
  return G(x, y, s, g);
}

// ── أوضة النوم بالليل ──
function bedroom(t) {
  var s = paper() + R(-600, FL2, 1840, 700, FLOORC, 0) + '<rect x="-600" y="' + FL2 + '" width="1840" height="700" fill="url(#hatch)" opacity=".5"/>' + line(-600, FL2, 1240, FL2, INK, 3);
  s += R(400, 230, 190, 220, "#2c3a57", 2.6, 4) + circle(450 + 40 * ((t * 0.05) % 1), 290, 22, "#f4e6b0", false, 2);
  for (var i = 0; i < 5; i++) s += op(0.5 + 0.5 * Math.sin(t * 3 + i * 1.7), circle(420 + (i * 37) % 160, 330 + (i * 53) % 100, 2.6, "#f4efe0", false, 0));
  s += line(495, 230, 495, 450, INK, 2.4) + line(400, 340, 590, 340, INK, 2.4) + R(390, 450, 210, 14, WOOD, 2);
  return s + '<rect x="-600" y="-600" width="1840" height="2000" fill="#1f2a44" opacity=".10"/>';
}
// الست نايمة على ضهرها (راسها شمال): o.toss تتقلب، o.open عينها مفتوحة
function lyingW(x, y, s, t, o) {
  o = o || {}; var g = "", tw = o.toss ? Math.sin(t * 2.4) : 0;
  g += R(-290, -150, 580, 150, WOOD, 2.6, 8) + R(-300, -300, 26, 300, WOOD, 2.6, 6) + R(-280, -200, 560, 60, "#f4efe0", 2.4, 14);
  g += shape("M-270 -230 C-280 -270 -150 -280 -140 -236 C-136 -206 -270 -200 -270 -230 Z", "#e8dfcc", false, 2.2);
  var hy = -238 + tw * 3, hxp = -200 + tw * 4;
  g += '<path d="M' + f(hxp - 50) + ' ' + f(hy + 4) + ' C' + f(hxp - 80) + ' ' + f(hy - 50) + ' ' + f(hxp - 10) + ' ' + f(hy - 74) + ' ' + f(hxp + 26) + ' ' + f(hy - 40) + ' L' + f(hxp + 20) + ' ' + f(hy + 20) + ' Z" fill="' + HR4 + '" stroke="' + INK + '" stroke-width="2"/>';
  g += G(hxp, hy, 1, '<g transform="rotate(' + f(tw * 14) + ')">' + circle(0, 0, 38, SKINB, false, 2.4) + '<path d="M10 -36 l8 -10 l6 8" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2"/>' +
    (o.open ? E(18, -16, 4, 5, INK, 0) + line(8, -28, 28, -26, HR4D, 2.6) : '<path d="M8 -18 q10 6 20 0" stroke="' + INK + '" stroke-width="2.6" fill="none"/>') + '<path d="M-36 -10 C-30 -40 10 -50 30 -34 C10 -36 -10 -30 -22 -8 Z" fill="' + HR4 + '" stroke="' + INK + '" stroke-width="1.8"/></g>');
  var b = 4 * Math.sin(t * 1.6) + tw * 10;
  g += shape("M-170 -200 C-170 " + f(-262 - b) + " -40 " + f(-268 - b) + " 40 " + f(-250 - b * 0.6) + " C120 -236 200 " + f(-246 + tw * 8) + " 260 -214 L270 -150 L-170 -150 Z", "#9cb7c9", true, 2.6);
  g += '<path d="M-150 -196 C-60 -210 60 -206 250 -190" stroke="#7d9bb0" stroke-width="2.4" fill="none"/>';
  return G(x, y, s, g);
}

// ── قطاع الحوض الجانبي (قدام = يمين) ──
// o.estro كمية الإستروجين، o.thin ترقق الجدار، o.dry جفاف، o.blood دم، o.pain وجع، o.lift انقباض عضلات قاع الحوض، o.weak ضعفها
var CANAL = [[-2, 8], [-14, 80], [-8, 160], [12, 240]];
function pelSec(x, y, s, t, o) {
  o = o || {}; var g = "", th = clamp(o.thin || 0), bl = clamp(o.blood || 0);
  g += shape("M-200 -290 C-212 -150 -232 -40 -202 60 C-182 140 -150 210 -126 310 L190 310 C176 230 180 150 204 80 C236 0 232 -150 204 -290 Z", SKINP, true, 2.6);
  for (var i = 0; i < 3; i++) g += G(-168 + i * 2, -270 + i * 46, 1, '<g transform="rotate(' + (6 - i * 4) + ')">' + R(-34, -18, 68, 36, BONE, 2.2, 8) + '</g>');
  g += shape("M-188 -130 C-220 -50 -204 46 -134 124 L-116 110 C-170 44 -182 -50 -152 -130 Z", BONE, true, 2.4);
  g += tube([[-108, -136], [-122, -40], [-98, 60], [-54, 150], [-32, 290]], 44, "#c99c7c");
  g += '<path d="M' + smooth([[-108, -136], [-122, -40], [-98, 60], [-54, 150], [-32, 290]]).slice(1) + '" stroke="#a37a5e" stroke-width="2" fill="none" stroke-dasharray="6 8"/>';
  g += shape("M40 18 C38 -32 142 -34 142 28 C142 92 112 112 90 112 C58 112 42 72 40 18 Z", "#f3e3a0", true, 2.4);
  g += tube([[94, 112], [104, 180], [118, 246]], 8, "#f3e3a0");
  g += G(156, 128, 1, '<g transform="rotate(-20)">' + E(0, 0, 26, 44, BONE, 2.4) + '</g>');
  // الرحم
  g += shape("M-24 -36 C-46 -122 58 -176 122 -112 C152 -82 112 -40 72 -22 C50 -10 28 2 8 12 C-12 2 -18 -16 -24 -36 Z", "#d98c86", true, 2.6);
  g += '<path d="M2 -20 C10 -70 60 -110 100 -96" stroke="#a8433f" stroke-width="3" fill="none"/>';
  // القناة: جدار بيترقق وبيبهت
  var w = lerp(36, 18, th), wc = mixC("#e48f95", "#eac8c0", th), d = smooth(CANAL);
  if (bl > 0) g += op(bl * (0.6 + 0.4 * Math.sin(t * 4)), '<path d="' + d + '" stroke="#e05a5a" stroke-width="' + f(w + 30) + '" fill="none" stroke-linecap="round" opacity=".35"/>');
  g += tube(CANAL, w, wc) + '<path d="' + d + '" stroke="#8a3b42" stroke-width="2.4" fill="none"/>';
  if (bl > 0) { var V1 = CANAL.map(function (p) { return [p[0] - w / 2 - 10, p[1]]; }), V2 = CANAL.map(function (p) { return [p[0] + w / 2 + 10, p[1]]; }); g += op(bl, '<path d="' + smooth(V1) + '" stroke="' + BLOOD + '" stroke-width="4" fill="none"/><path d="' + smooth(V2) + '" stroke="' + BLOOD + '" stroke-width="4" fill="none"/>' + flow(V1, t, 5, "#e05a5a", 0.5, 4) + flow(V2, t + 0.3, 5, "#e05a5a", 0.5, 4)); }
  if (o.dry) for (var c = 0; c < 4; c++) { var q = along(CANAL, 0.2 + c * 0.2); g += op(o.dry, '<path d="M' + f(q[0] - 10) + ' ' + f(q[1] - 6) + ' l6 5 l-4 5 l7 4" stroke="#9a6a3e" stroke-width="2" fill="none"/>'); }
  if (o.moist) for (var m = 0; m < 4; m++) { var q2 = along(CANAL, (t * 0.2 + m / 4) % 1); g += op(o.moist, circle(q2[0] + 4, q2[1], 4, "#bfe0ee", false, 1.2)); }
  if (o.pain) for (var z = 0; z < 3; z++) { var q3 = along(CANAL, 0.35 + z * 0.22), a = Math.abs(Math.sin(t * 7 + z)); g += op(o.pain * a, '<path d="M' + f(q3[0] + 30) + ' ' + f(q3[1] - 10) + ' l16 -6 l-6 12 l18 -4" stroke="' + ORANGE + '" stroke-width="4" fill="none" stroke-linejoin="round"/>'); }
  // عضلات قاع الحوض: حبل من العصعص لعضمة العانة
  var lift = clamp(o.lift || 0), sag = 270 - lift * 50 + (o.weak || 0) * 30, mw = lerp(20, 12, o.weak || 0);
  var md = "M-122 120 Q20 " + f(sag) + " 150 172";
  g += '<path d="' + md + '" stroke="' + INK + '" stroke-width="' + f(mw + 4) + '" fill="none" stroke-linecap="round"/><path d="' + md + '" stroke="' + MUSC + '" stroke-width="' + f(mw) + '" fill="none" stroke-linecap="round"/><path d="' + md + '" stroke="#e8a59b" stroke-width="2" fill="none" stroke-dasharray="4 7"/>';
  // الإستروجين
  var ne = Math.round(14 * clamp(o.estro || 0));
  for (var e = 0; e < ne; e++) { var a2 = e * 2.4 + t * 0.4, rr = 60 + (e * 37) % 70; g += G(-6 + Math.cos(a2) * rr * 0.75, 100 + Math.sin(a2) * rr * 1.3, 1, circle(0, 0, 11, ESTR, false, 1.6) + T("E", 0, 5, 13, "#fff", 900)); }
  return G(x, y, s, g);
}

// ── خريطة اسكتلندا وعداد ضغط ──
function scotMap(x, y, s, k) { k = pop(k); if (k <= 0) return ""; return G(x, y, k * s, shape("M-30 -150 L10 -160 L30 -128 L22 -100 L56 -86 L44 -50 L76 -24 L60 10 L92 46 L60 92 L80 130 L20 150 L-20 120 L-40 80 L-70 70 L-56 30 L-90 0 L-64 -40 L-88 -80 L-60 -110 Z", "#b9c58f", true, 2.6) + circle(10, 40, 7, ORANGE, false, 2)); }
function bpGauge(x, y, r, v, t, lbl) {
  var s = circle(0, 0, r, "#f8f2e4", false, 3);
  for (var i = 0; i <= 10; i++) { var a = (-210 + i * 24) * Math.PI / 180; s += line(Math.cos(a) * r * 0.8, Math.sin(a) * r * 0.8, Math.cos(a) * r * 0.95, Math.sin(a) * r * 0.95, i > 7 ? ORANGE : INK, i % 5 ? 2 : 3.4); }
  var an = (-210 + 240 * clamp(v) + Math.sin(t * 9) * 2) * Math.PI / 180;
  s += line(0, 0, Math.cos(an) * r * 0.72, Math.sin(an) * r * 0.72, ORANGE, 5) + circle(0, 0, 9, INK, false, 0) + T(lbl, 0, r + 44, 26, INK, 900);
  return G(x, y, 1, s);
}
// ── ميزان ──
function balance(x, y, s, a, t) {
  var g = R(-10, -200, 20, 200, WOOD, 2.4, 4) + R(-80, -10, 160, 20, WOOD, 2.4, 6), ar_ = a * Math.PI / 180, cx = Math.cos(ar_) * 170, cy = Math.sin(ar_) * 170;
  g += line(-cx, -200 - cy, cx, -200 + cy, INK, 8) + circle(0, -200, 12, OLIVE, false, 2.4);
  [[-cx, -200 - cy], [cx, -200 + cy]].forEach(function (p) { g += line(p[0], p[1], p[0] - 50, p[1] + 90, INK, 2) + line(p[0], p[1], p[0] + 50, p[1] + 90, INK, 2) + shape("M" + f(p[0] - 70) + " " + f(p[1] + 90) + " Q" + f(p[0]) + " " + f(p[1] + 140) + " " + f(p[0] + 70) + " " + f(p[1] + 90) + " Z", BONE, false, 2.4); });
  return G(x, y, s, g);
}
// ── أيقونات: حضن، ضحك، كلمة حلوة ──
function hugIcon(t) { var b = Math.sin(t * 3) * 3; return circle(-26, -50 + b, 22, SKINB, false, 2.2) + circle(26, -50 - b, 22, SKINB, false, 2.2) + '<path d="M-48 -42 C-60 -60 -20 -84 -8 -56 Z" fill="' + HR4 + '" stroke="' + INK + '" stroke-width="1.8"/>' + shape("M-56 50 L-50 -20 Q-26 -32 0 -20 Q26 -32 50 -20 L56 50 Z", SWT, true, 2.4) + '<path d="M-44 -6 Q0 22 44 -6" stroke="' + INK + '" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M-44 -6 Q0 22 44 -6" stroke="' + SKINB + '" stroke-width="7" fill="none" stroke-linecap="round"/>' + heart(0, -96 + b, 0.8, OXY); }
function laughIcon(t) { var m = 0.7 + 0.3 * Math.abs(Math.sin(t * 8)); return circle(0, 0, 60, "#f2c14e", false, 2.6) + '<path d="M-30 -18 q10 -12 20 0 M10 -18 q10 -12 20 0" stroke="' + INK + '" stroke-width="4" fill="none" stroke-linecap="round"/>' + shape("M-34 10 Q0 " + f(10 + 44 * m) + " 34 10 Z", "#8a3b42", false, 2.6); }
function wordsIcon(t) { return '<path d="M-60 -40 Q-60 -60 -40 -60 H40 Q60 -60 60 -40 V10 Q60 30 40 30 H-10 L-34 54 L-30 30 H-40 Q-60 30 -60 10 Z" fill="#f8f2e4" stroke="' + INK + '" stroke-width="2.6"/>' + heart(0, -12, 1.1 + 0.1 * Math.sin(t * 5), OXY); }
// ── إغريقي بلحية وتوجا (وشه لليمين) ──
function greek(x, y, s, t) {
  var b = Math.sin(t * 2) * 2, g = "";
  g += shape("M-50 -330 Q-10 -350 40 -330 L64 -10 L-64 -10 Z", "#f4efe0", true, 2.6) + '<path d="M-30 -320 L30 -60 M-10 -330 L50 -120" stroke="#c9bfa8" stroke-width="3" fill="none"/>';
  g += shape("M40 -330 Q60 -330 64 -300 L90 -200 L76 -196 L48 -280 Z", "#f4efe0", false, 2.4) + circle(84 + b, -194, 11, SKINB, false, 2);
  g += R(-10, -372, 22, 30, SKINB, 2) + circle(4, -404, 38, SKINB, false, 2.4) + '<path d="M40 -410 l10 10 l-10 4" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2"/>';
  g += shape("M-20 -392 C-10 -350 30 -340 44 -376 C40 -360 20 -376 4 -380 Z", "#b9b2a4", false, 2) + shape("M-34 -420 C-30 -450 30 -456 42 -424 C20 -440 -10 -436 -34 -420 Z", "#b9b2a4", false, 2);
  g += '<path d="M-36 -420 C-50 -440 -10 -462 30 -450" stroke="' + OLIVE + '" stroke-width="6" fill="none" stroke-linecap="round"/>' + E(22, -408, 4, 5, INK, 0);
  return G(x, y + b * 0, s, g);
}
// جسم بسيط من قدام والرحم بيلف جواه (o.k ظهور الرحم)
var WAND = [[0, 130], [-50, 40], [-30, -60], [30, -40], [50, 60], [0, 130]];
function wander(x, y, s, t, k) {
  var g = circle(0, -240, 52, SKINP, true, 2.4) + shape("M-80 -170 L80 -170 L66 120 L-66 120 Z", SKINP, true, 2.4) + shape("M-80 -170 L-120 60 L-100 64 L-64 -100 Z", SKINP, false, 2.2) + shape("M80 -170 L120 60 L100 64 L64 -100 Z", SKINP, false, 2.2) + shape("M-60 120 L-50 330 L-14 330 L-6 140 Z M60 120 L50 330 L14 330 L6 140 Z", SKINP, false, 2.2);
  g += '<path d="' + smooth(WAND) + '" stroke="' + ORANGE + '" stroke-width="3" fill="none" stroke-dasharray="8 8"/>';
  var q = along(WAND, (t * 0.25) % 1);
  g += op(k, G(q[0], q[1], 0.5, shape("M-40 -20 C-50 -60 50 -60 40 -20 C34 0 14 10 0 30 C-14 10 -34 0 -40 -20 Z", "#d98c86", true, 2.6) + '<path d="M-40 -30 q-20 -10 -30 6 M40 -30 q20 -10 30 6" stroke="' + INK + '" stroke-width="3" fill="none"/>'));
  return G(x, y, s, g);
}
// لفافة بردي
function scroll(x, y, w, h, k) { k = pop(k); if (k <= 0) return ""; return G(x, y, k, R(-w / 2, -h / 2, w, h, "#e9d3a3", 2.6, 6) + '<rect x="' + f(-w / 2) + '" y="' + f(-h / 2) + '" width="' + f(w) + '" height="' + f(h) + '" fill="url(#hatch)" opacity=".3"/>' + R(-w / 2 - 18, -h / 2 - 10, 26, h + 20, "#cdb07a", 2.6, 12) + R(w / 2 - 8, -h / 2 - 10, 26, h + 20, "#cdb07a", 2.6, 12)); }
// كتاب بيتقفل: k من مفتوح (0) لمقفول (1)
function book(x, y, s, k, t) {
  var g = R(-150, -110, 300, 220, "#f4efe0", 2.6, 4) + line(0, -110, 0, 110, INK, 2);
  for (var i = 0; i < 6; i++) g += line(-130, -80 + i * 30, -20, -80 + i * 30, PUTTY, 3) + line(20, -80 + i * 30, 130, -80 + i * 30, PUTTY, 3);
  var sx = 1 - 2 * clamp(k);
  g += '<g transform="scale(' + f(sx) + ' 1)">' + R(0, -116, 156, 232, sx > 0 ? "#f4efe0" : BLUE, 2.6, 4) + (sx < 0 ? '<g transform="scale(-1 1)">' + T("DSM", -78, -10, 40, "#fff", 900) + T("الطب النفسي", -78, 40, 20, "#fff", 800) + '</g>' : "") + '</g>';
  return G(x, y, s, g);
}
// 3 كروت بأيقونات
function iconCard(x, y, k, inner, text) { k = pop(k); if (k <= 0) return ""; return G(x, y, k, card(-90, -100, 180, 200) + G(0, -14, 0.9, inner) + T(text, 0, 80, 24, INK, 900)); }
function molIcon(t) { var s = ""; for (var i = 0; i < 6; i++) { var a = i / 6 * 6.283 + t * 0.6; s += line(0, 0, Math.cos(a) * 40, Math.sin(a) * 40, INK, 2) + circle(Math.cos(a) * 40, Math.sin(a) * 40, 10, i % 2 ? OXY : DOPA, false, 2); } return s + circle(0, 0, 14, ESTR, false, 2); }
function moonIcon(t) { return shape("M10 -50 A50 50 0 1 0 50 20 A40 40 0 1 1 10 -50 Z", "#f2c14e", false, 2.6) + zzz(30, -40, t, 1, BLUE); }
function stressIcon(t) { return bpGauge(0, 0, 50, 0.5 + 0.2 * Math.sin(t * 2), t, ""); }

// ════════════════ المشاهد ════════════════
var WX = 250, WS = 1.3;
// 0: لو الست بعدت عن العلاقة الزوجية فترة طويلة… جسمها بيحصله إيه؟
shot(0, camMove([320, 600, 1.0], [320, 580, 1.08]), function (u, d, t) {
  var s = room2(t) + clockC(150, 330, 56, (t * 0.4) % 1, t * 6, "#f8f2e4");
  var days = Math.round(lerp(1, 365, ease(u / (d * 0.8))));
  s += G(150, 470, 1, card(-60, -46, 120, 92) + R(-60, -46, 120, 26, ORANGE, 2.6, 6) + T(ar(days), 0, 30, 34, INK, 900)) + T("يوم", 150, 545, 22, GREY, 800);
  s += mama4(WX + 60, FL2, WS, t, { worry: 1 }) + qMark(470, 600, (u - 2.4) / 0.4, t, 0.6);
  return s;
});
// 1: هل فعلاً بيحصلها ضرر؟ ولا دا كلام ناس؟
shot(1, camMove([320, 580, 1.08], [320, 560, 1.12]), function (u, d, t) {
  var s = room2(t) + mama4(WX + 60, FL2, WS, t, { worry: 1 });
  s += tag("ضرر؟", 470, 330, u / 0.4, ORANGE, 36) + tag("كلام ناس؟", 180, 300, (u - 1.2) / 0.4, BLUE, 32);
  s += qMark(500, 520, (u - 0.3) / 0.4, t, 0.5 + 0.05 * Math.sin(t * 5)) + qMark(130, 470, (u - 1.4) / 0.4, t + 1, 0.45);
  return s;
});
// 2: أول حاجة لازم تعرفها إن مفيش حاجة خطيرة بتحصل، والانقطاع في حد ذاته مش مرض.
shot(2, camMove([320, 600, 1.0], [320, 590, 1.05]), function (u, d, t) {
  var s = room2(t), k = ease((u - 1.0) / 0.6), pl = 1 + 0.03 * Math.sin(t * 4);
  s += op(k, '<ellipse cx="' + (WX + 70) + '' + '" cy="600" rx="' + f(190 * pl) + '" ry="' + f(390 * pl) + '" fill="#6b7d3c" opacity=".10" stroke="' + OLIVE + '" stroke-width="4" stroke-dasharray="14 10"/>');
  s += mama4(WX + 60, FL2, WS, t, { smile: u > 1.2 }) + check(500, 360, (u - 1.6) / 0.4) + tag("مش خطير", 490, 480, (u - 2.0) / 0.4, OLIVE, 30) + tag("مش مرض", 150, 330, (u - 3.6) / 0.4, OLIVE, 34);
  return s;
});
// 3: بس الجسم بيحس بالفرق في كذا حاجة.
shot(3, camMove([320, 560, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var s = paper();
  s += iconCard(320, 330, u / 0.35, molIcon(t), "هرمونات") + iconCard(170, 640, (u - 0.5) / 0.35, moonIcon(t), "نوم") + iconCard(470, 640, (u - 1.0) / 0.35, stressIcon(t), "توتر");
  s += callout("1", 230, 250, (u - 0.2) / 0.3) + callout("2", 80, 560, (u - 0.7) / 0.3) + callout("3", 380, 560, (u - 1.2) / 0.3);
  return s;
});
// 4: أولها الهرمونات، العلاقة بتطلّع أوكسيتوسين ودوبامين، هرمونات الراحة والسعادة.
shot(4, camMove([300, 560, 1.0], [320, 540, 1.1]), function (u, d, t) {
  var s = paper() + headSec(300, 560, 1.25, t, { glow: u > 1.0, hor: [[OXY, ease((u - 1.4) / 0.6)], [DOPA, ease((u - 2.4) / 0.6)]] });
  s += callout("1", 90, 260, u / 0.3) + label(352, 610, 520, 820, "أوكسيتوسين", OXY, ease((u - 1.5) / 0.5), 26) + label(330, 500, 500, 280, "دوبامين", "#c89b2a", ease((u - 2.5) / 0.5), 26);
  s += op(ease((u - 3.6) / 0.4), heart(130, 860, 1.2 + 0.1 * Math.sin(t * 5), OXY) + T("راحة وسعادة", 230, 940, 26, INK, 900));
  return s;
});
// 5: ولما العلاقة تغيب، الجسم بيخسر مصدر من مصادرهم… بس مش المصدر الوحيد.
shot(5, camMove([320, 560, 1.0], [320, 560, 1.04]), function (u, d, t) {
  var cut = ease((u - 0.6) / 0.6), s = paper() + headSec(320, 470, 0.95, t, { glow: 1, hor: [[OXY, 1 - 0.5 * cut], [DOPA, 1 - 0.5 * cut]] });
  var src = [[140, 880, "العلاقة"], [320, 900, "مصدر ٢"], [500, 880, "مصدر ٣"]];
  src.forEach(function (p, i) { var off = i === 0 ? cut : 0, k = pop((u - 0.1 * i) / 0.35); s += op(1 - 0.6 * off, G(p[0], p[1], k, card(-70, -40, 140, 80) + T(p[2], 0, 10, 22, INK, 900))) + op((1 - off) * k, line(p[0], p[1] - 46, 330, 620, i ? OLIVE : OXY, 3, ' stroke-dasharray="8 8"') + dotsAlong([[p[0], p[1] - 46], [330, 620]], t + i * 0.2, 3, i ? OLIVE : OXY, 6, 0.5, 1)); });
  s += crossMark(196, 846, 0.5, (u - 1.0) / 0.35) + tag("مش الوحيد", 400, 230, (u - 2.8) / 0.4, OLIVE, 34);
  return s;
});
// 6: الحضن والضحك والكلمة الحلوة بيطلّعوا نفس الأوكسيتوسين.
shot(6, camMove([320, 560, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var s = paper() + headSec(320, 430, 0.85, t, { glow: 1, hor: [[OXY, ease((u - 1.8) / 0.5)]] });
  s += iconCard(130, 830, u / 0.35, hugIcon(t), "حضن") + iconCard(320, 860, (u - 0.6) / 0.35, laughIcon(t), "ضحك") + iconCard(510, 830, (u - 1.2) / 0.35, wordsIcon(t), "كلمة حلوة");
  [130, 320, 510].forEach(function (x, i) { s += dotsAlong([[x, 720], [330, 560]], t + i * 0.3, 3, OXY, 7, 0.5, ease((u - 1.6) / 0.5)); });
  s += label(345, 465, 520, 250, "أوكسيتوسين", OXY, ease((u - 2.2) / 0.5), 26);
  return s;
});
// 7: تاني حاجة النوم، بعد العلاقة الجسم بيطلّع هرمون اسمه برولاكتين بيساعد على النوم العميق.
shot(7, camMove([320, 640, 1.0], [320, 620, 1.06]), function (u, d, t) {
  var s = bedroom(t) + lyingW(330, FL2 - 20, 1.0, t, {}) + zzz(150, 640, t, 1, BLUE) + callout("2", 80, 260, u / 0.3);
  s += inset(330, 390, 150, headSec(-20, 30, 0.55, t, { glow: 1, hor: [[PROL, ease((u - 2.2) / 0.5)]] }), (u - 1.4) / 0.4);
  s += label(370, 410, 540, 200, "برولاكتين", PROL, ease((u - 2.6) / 0.5), 26) + tag("نوم عميق", 470, 640, (u - 4.2) / 0.4, BLUE, 30);
  return s;
});
// 8: عشان كده ستات كتير بيلاحظوا إن نومهم بقى أخف.
shot(8, camMove([320, 660, 1.04], [300, 680, 1.12]), function (u, d, t) {
  var s = bedroom(t) + lyingW(330, FL2 - 20, 1.0, t, { toss: 1, open: Math.sin(t * 1.3) > 0 }) + op(0.4, zzz(150, 640, t, 1, BLUE));
  s += tag("نوم أخف", 420, 440, (u - 1.2) / 0.4, ORANGE, 34);
  return s;
});
// 9: تالت حاجة التوتر، دراسة في اسكتلندا سنة ألفين وستة لقت إن اللي علاقتهم منتظمة ضغطهم بيعلى أقل وهما متوترين.
shot(9, camMove([320, 560, 1.0], [320, 560, 1.04]), function (u, d, t) {
  var s = paper() + callout("3", 80, 240, u / 0.3) + scotMap(170, 430, 1.1, (u - 0.8) / 0.4) + T("اسكتلندا", 170, 640, 26, INK, 900) + numBox("2006", 450, 330, (u - 1.6) / 0.4, 28);
  var k = ease((u - 3.4) / 1.2);
  s += op(ease((u - 3.0) / 0.4), bpGauge(170, 820, 90, 0.3 + 0.25 * k, t, "علاقة منتظمة") + bpGauge(470, 820, 90, 0.3 + 0.55 * k, t, "من غيرها"));
  s += op(ease((u - 5.0) / 0.4), arrow(170, 960, 170, 930, OLIVE, 4, 1));
  return s;
});
// 10: أما الرغبة نفسها، فعند ستات بتقل مع الوقت، وعند ستات تانية بتزيد.
shot(10, camMove([320, 560, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var a = Math.sin(t * 1.4) * 14, s = paper() + balance(320, 760, 1.2, a, t) + heart(320, 470, 1.4 + 0.1 * Math.sin(t * 5), OXY);
  s += G(116, 300, pop((u - 1.0) / 0.4), arrow(0, -40, 0, 60, BLUE, 6, 1)) + tag("بتقل", 116, 420, (u - 1.2) / 0.4, BLUE, 30);
  s += G(524, 300, pop((u - 2.6) / 0.4), arrow(0, 60, 0, -40, ORANGE, 6, 1)) + tag("بتزيد", 524, 420, (u - 2.8) / 0.4, ORANGE, 30);
  return s;
});
// 11: ودا طبيعي، لأن رغبة الست بتتأثر بمشاعرها وظروفها أكتر من عدد الأيام.
shot(11, camMove([320, 600, 1.0], [320, 580, 1.06]), function (u, d, t) {
  var s = room2(t) + mama4(WX - 40, FL2, WS, t, { smile: 1 });
  s += bubble("مشاعر", 470, 280, (u - 1.4) / 0.4, 28) + op(ease((u - 1.6) / 0.4), heart(420, 220, 0.9, OXY));
  s += bubble("ظروف", 480, 460, (u - 2.2) / 0.4, 28);
  s += G(480, 680, pop((u - 3.4) / 0.4), card(-70, -60, 140, 120) + R(-70, -60, 140, 30, ORANGE, 2.6, 6) + T("أيام", 0, 34, 28, INK, 900)) + crossMark(480, 680, 0.9, (u - 4.0) / 0.35);
  return s;
});
// 12: طب والجسم من جوه؟ قبل سن اليأس، هرمون الإستروجين بيحافظ على الأنسجة سليمة حتى من غير علاقة.
var PX = 320, PY = 560, PS = 1.15;
shot(12, camMove([320, 560, 0.95], [330, 580, 1.05]), function (u, d, t) {
  var s = paper() + pelSec(PX, PY, PS, t, { estro: ease((u - 2.2) / 1.2), moist: 1 });
  s += tag("قبل سن اليأس", 320, 210, (u - 1.2) / 0.4, OLIVE, 30) + label(PX + 50 * PS, PY + 60 * PS, 540, 900, "إستروجين", ESTR, ease((u - 2.6) / 0.5), 26) + check(110, 900, (u - 4.6) / 0.4) + label(PX + 60 * PS, PY - 100 * PS, 520, 300, "الرحم", "#a8433f", ease((u - 0.4) / 0.5), 26);
  return s;
});
// 13: لكن بعد سن اليأس الإستروجين بيقل، والأنسجة بتبقى أرق وأنشف.
shot(13, camMove([330, 580, 1.05], [340, 620, 1.15]), function (u, d, t) {
  var k = ease((u - 0.6) / 1.6), s = paper() + pelSec(PX, PY, PS, t, { estro: 1 - 0.85 * k, thin: ease((u - 1.6) / 1.2), dry: ease((u - 2.2) / 0.6), moist: 1 - k });
  s += tag("بعد سن اليأس", 320, 210, u / 0.4, ORANGE, 30) + G(520, 330, pop((u - 0.8) / 0.4), arrow(0, -40, 0, 50, ESTR, 6, 1)) + label(PX + 30 * PS, PY + 150 * PS, 120, 880, "أرق وأنشف", ORANGE, ease((u - 2.0) / 0.5), 26);
  return s;
});
// 14: وهنا الانقطاع الطويل ممكن يخلّي الرجوع للعلاقة فيه جفاف أو وجع.
shot(14, camMove([340, 620, 1.15], [340, 620, 1.2]), function (u, d, t) {
  var s = paper() + pelSec(PX, PY, PS, t, { estro: 0.15, thin: 1, dry: 1, pain: ease((u - 2.6) / 0.4) });
  s += tag("جفاف", 150, 300, (u - 1.8) / 0.4, ORANGE, 32) + tag("وجع", 510, 300, (u - 2.8) / 0.4, ORANGE, 32);
  return s;
});
// 15: لأن العلاقة بتزوّد وصول الدم للمنطقة دي، ودا بيحافظ على مرونتها.
shot(15, camMove([340, 620, 1.2], [340, 620, 1.12]), function (u, d, t) {
  var b = ease((u - 0.6) / 0.8), s = paper() + pelSec(PX, PY, PS, t, { estro: 0.15, thin: 1 - 0.5 * ease((u - 2.4) / 1.0), dry: 1 - b, blood: b, moist: b * 0.6 });
  s += label(PX + 55 * PS, PY + 130 * PS, 540, 880, "دم", BLOOD, ease((u - 1.0) / 0.5), 28) + tag("مرونة", 320, 220, (u - 2.8) / 0.4, OLIVE, 32);
  return s;
});
// 16: والحل بسيط، مرطّب أو علاج موضعي يكتبه الدكتور.
shot(16, camMove([320, 560, 1.0], [320, 550, 1.05]), function (u, d, t) {
  var sq = 0.5 + 0.5 * Math.sin(t * 3), s = paper();
  s += G(190, 500, pop((u - 0.6) / 0.4), '<g transform="rotate(-20)">' + R(-50, -150, 100, 230, "#dfe9ee", 2.6, 16) + R(-50, -60, 100, 70, "#f8f2e4", 2, 4) + T("مرطّب", 0, -16, 22, BLUE, 900) + shape("M-26 80 L26 80 L18 " + f(110 + 4 * sq) + " L-18 " + f(110 + 4 * sq) + " Z", "#b9bcc0", false, 2.4) + '</g>');
  s += op(ease((u - 1.2) / 0.4), dropS(250, 640 + 20 * sq, 0.8, "#bfe0ee"));
  s += G(460, 520, pop((u - 1.6) / 0.4), card(-110, -150, 220, 300) + T("Rx", -60, -90, 40, ORANGE, 900) + line(-80, -40, 80, -40, PUTTY, 4) + line(-80, 0, 80, 0, PUTTY, 4) + line(-80, 40, 40, 40, PUTTY, 4) + '<path d="M-10 100 q20 -30 40 0 q20 30 50 -10" stroke="' + BLUE + '" stroke-width="3" fill="none"/>' + T("علاج موضعي", 0, 140, 22, INK, 900));
  s += check(320, 850, (u - 2.0) / 0.4) + tag("بسيط", 320, 260, (u - 0.2) / 0.4, OLIVE, 32);
  return s;
});
// 17: وعضلات قاع الحوض كمان بتضعف مع السن، وتمارين كيجل بتقوّيها.
shot(17, camMove([320, 620, 1.05], [320, 660, 1.15]), function (u, d, t) {
  var kg = u > 2.0 ? 0.5 + 0.5 * Math.sin((u - 2.0) * 3) : 0, w = 1 - ease((u - 2.4) / 1.2), s = paper() + pelSec(PX, PY, PS, t, { estro: 0.5, lift: kg, weak: 0.4 + 0.6 * ease(u / 0.8) * w, moist: 0.5 });
  s += label(PX + 20 * PS, PY + 260 * PS, 120, 960, "قاع الحوض", MUSC, ease((u - 0.3) / 0.5), 26) + tag("كيجل", 500, 960, (u - 2.0) / 0.4, OLIVE, 32);
  s += op(ease((u - 2.2) / 0.3), arrow(PX + 20 * PS, PY + 330 * PS, PX + 20 * PS, PY + (300 - kg * 40) * PS, OLIVE, 5, 1));
  return s;
});
// 18: وفيه إشاعة إن المكان بيقفل تاني لو اتساب… ودي مش حقيقية خالص.
shot(18, camMove([320, 560, 1.0], [320, 560, 1.06]), function (u, d, t) {
  var s = paper() + pelSec(PX, PY + 20, PS * 0.95, t, { estro: 0.6, moist: 0.6 });
  s += tag("بيقفل؟", 320, 220, u / 0.4, INK, 34) + crossMark(320, 220, 1.0, (u - 1.8) / 0.35);
  s += G(470, 360, pop((u - 2.0) / 0.3), '<g transform="rotate(-12)">' + R(-110, -40, 220, 80, "none", 0, 8) + '<rect x="-110" y="-40" width="220" height="80" rx="8" fill="none" stroke="' + ORANGE + '" stroke-width="6"/>' + T("إشاعة", 0, 16, 44, ORANGE, 900) + '</g>');
  s += tag("مش حقيقي", 320, 960, (u - 2.8) / 0.4, OLIVE, 32);
  return s;
});
// 19: والغريب إن الإغريق زمان كانوا فاكرين إن رحم الست بيلف جوه جسمها لو بعدت عن جوزها.
shot(19, camMove([320, 560, 1.0], [320, 560, 1.05]), function (u, d, t) {
  var s = paper() + '<rect x="-600" y="-600" width="1840" height="2000" fill="' + SEPIA + '" opacity=".35"/>';
  s += greek(150, 930, 1.25, t) + tag("الإغريق", 160, 270, (u - 0.4) / 0.4, ORANGE, 32);
  s += op(ease((u - 1.6) / 0.5), wander(450, 560, 0.95, t, ease((u - 2.0) / 0.5)));
  s += label(450, 600, 560, 960, "الرحم بيلف؟", ORANGE, ease((u - 2.6) / 0.5), 24);
  return s;
});
// 20: وسمّوا الحالة دي هستيريا، من كلمة هيستيرا يعني الرحم.
shot(20, camMove([320, 560, 1.0], [320, 540, 1.06]), function (u, d, t) {
  var s = paper() + '<rect x="-600" y="-600" width="1840" height="2000" fill="' + SEPIA + '" opacity=".35"/>';
  s += scroll(320, 420, 420, 200, u / 0.4) + op(ease((u - 0.4) / 0.4), T("هستيريا", 320, 444, 64, ORANGE, 900));
  s += op(ease((u - 1.8) / 0.4), T("ὑστέρα", 320, 640, 56, INK, 800) + T("هيستيرا", 320, 690, 26, GREY, 800)) + op(ease((u - 2.6) / 0.4), arrow(320, 720, 320, 790, INK, 4, 1));
  s += G(320, 880, pop((u - 2.8) / 0.4), shape("M-60 -30 C-76 -90 76 -90 60 -30 C50 0 20 16 0 46 C-20 16 -50 0 -60 -30 Z", "#d98c86", true, 2.6) + '<path d="M-60 -44 q-30 -14 -46 10 M60 -44 q30 -14 46 10" stroke="' + INK + '" stroke-width="3" fill="none"/>') + T("= الرحم", 470, 900, 30, INK, 900);
  return s;
});
// 21: والتشخيص دا فضل في كتب الطب النفسي لحد سنة ألف تسعمية وتمانين!
shot(21, camMove([320, 560, 1.0], [320, 540, 1.1]), function (u, d, t) {
  var s = paper() + book(320, 560, 1.3, ease((u - 2.0) / 0.8), t);
  s += op(1 - ease((u - 2.0) / 0.4), T("هستيريا", 320 - 100, 500, 30, ORANGE, 900));
  s += numBox("1980", 320, 300, (u - 2.6) / 0.4, 34) + sparkle(320, 300, t, ease((u - 2.8) / 0.4), 6, 130) + tag("!", 530, 820, (u - 3.2) / 0.3, ORANGE, 50);
  return s;
});
