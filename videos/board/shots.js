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
  body += limb(P.hip, P.knB, P.ftB, 24, ONESD) + E(P.ftB[0] + 6, P.ftB[1] - 2, 14, 10, SKINB, 2);
  body += limb(P.sh, P.elB, P.haB, 17, ONESD) + circle(P.haB[0], P.haB[1], 9, SKINB, false, 1.8);
  var S = crPts([P.hip, P.s1, P.s2, P.nk], 6);
  body += tube(S, 58, ONES) + '<path d="' + smooth(S) + '" stroke="url(#hatch)" stroke-width="56" fill="none" stroke-linecap="round"/>';
  body += circle(P.hip[0], P.hip[1], 30, DIAP, false, 2.2);
  body += tube([P.nk, lp(P.nk, P.hd, 0.5)], 22, SKINB);
  body += limb(P.hip, P.knF, P.ftF, 25, ONES) + E(P.ftF[0] + 6, P.ftF[1] - 2, 15, 10, SKINB, 2);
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

// ══ زيزو بشكل فيديو الإغماء (videos/faint): هيكل بمفاصل وراس حقيقية من الجنب، وشه لليمين ══
var FSHIRT = "#3f8f8a", FPANTS = "#6b5a45", COAT = "#f6f3ea";
function smoothP(P) { var d = "M" + f(P[0][0]) + " " + f(P[0][1]); for (var i = 0; i < P.length - 1; i++) { var p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(P.length - 1, i + 2)]; d += " C" + f(p1[0] + (p2[0] - p0[0]) / 6) + " " + f(p1[1] + (p2[1] - p0[1]) / 6) + " " + f(p2[0] - (p3[0] - p1[0]) / 6) + " " + f(p2[1] - (p3[1] - p1[1]) / 6) + " " + f(p2[0]) + " " + f(p2[1]); } return d; }
// ══ الشخص: هيكل بمفاصل من الجنب، وشه لليمين. (x, y) = الوسط (الحوض). P زوايا بالدرجات (0 يمين، 90 تحت، -90 فوق) ══
var LEN = { th: 46, sh: 44, to: 60, ua: 30, fa: 28, nk: 7, hr: 12 };
function dir(a) { a = a * Math.PI / 180; return [Math.cos(a), Math.sin(a)]; }
function add(p, a, l) { var d = dir(a); return [p[0] + d[0] * l, p[1] + d[1] * l]; }
var POSE = {
  STAND: { tr: -90, th1: 92, sh1: 90, th2: 86, sh2: 90, ua1: 96, fa1: 100, ua2: 84, fa2: 92, hd: 0 },
  WALK:  { tr: -88, th1: 70, sh1: 95, th2: 108, sh2: 120, ua1: 115, fa1: 95, ua2: 70, fa2: 60, hd: 0 },
  DIZZY: { tr: -98, th1: 95, sh1: 92, th2: 82, sh2: 92, ua1: -50, fa1: -170, ua2: 100, fa2: 110, hd: 12 },
  FALL1: { tr: -120, th1: 50, sh1: 125, th2: 60, sh2: 120, ua1: 150, fa1: 160, ua2: 30, fa2: 40, hd: 30 },
  LIE:   { tr: -180, th1: 0, sh1: 0, th2: -3, sh2: 2, ua1: 6, fa1: 2, ua2: 4, fa2: 0, hd: 0 },
  LEGSUP:{ tr: -180, th1: -30, sh1: -6, th2: -32, sh2: -8, ua1: 6, fa1: 2, ua2: 4, fa2: 0, hd: 0 },
  SIDE:  { tr: -180, th1: -8, sh1: 165, th2: 2, sh2: 3, ua1: 160, fa1: 20, ua2: 20, fa2: 30, hd: 150 },
  SIT:   { tr: -80, th1: -12, sh1: 72, th2: -6, sh2: 78, ua1: 40, fa1: -15, ua2: 50, fa2: 0, hd: 0 },
  KNEEL: { tr: -80, th1: 2, sh1: 90, th2: 95, sh2: 180, ua1: 70, fa1: 40, ua2: 80, fa2: 50, hd: 15 },
  CPR:   { tr: -45, th1: 92, sh1: 180, th2: 88, sh2: 180, ua1: 80, fa1: 80, ua2: 76, fa2: 76, hd: 30 },
  LIFT:  { tr: -70, th1: 2, sh1: 90, th2: 95, sh2: 180, ua1: 10, fa1: -30, ua2: 0, fa2: -40, hd: 10 },
  TENSE: { tr: -90, th1: 100, sh1: 90, th2: 80, sh2: 90, ua1: 75, fa1: -95, ua2: 105, fa2: -85, hd: 0 },
  PHONE: { tr: -88, th1: 92, sh1: 90, th2: 86, sh2: 90, ua1: 70, fa1: -110, ua2: 90, fa2: 95, hd: 0 }
};
function lerpPose(A, B, k) { var o = {}; for (var key in A) o[key] = lerp(A[key], B[key], k); return o; }
function joints(P) {
  var H = [0, 0], K1 = add(H, P.th1, LEN.th), A1 = add(K1, P.sh1, LEN.sh), K2 = add(H, P.th2, LEN.th), A2 = add(K2, P.sh2, LEN.sh);
  var S = add(H, P.tr, LEN.to), N = add(S, P.tr, LEN.nk), C = add(N, P.tr + P.hd * 0.3, LEN.hr);
  var E1 = add(S, P.ua1, LEN.ua), W1 = add(E1, P.fa1, LEN.fa), E2 = add(S, P.ua2, LEN.ua), W2 = add(E2, P.fa2, LEN.fa);
  return { H: H, K1: K1, A1: A1, K2: K2, A2: A2, S: S, N: N, C: C, E1: E1, W1: W1, E2: E2, W2: W2 };
}
function limb(a, b, c, w, col, op_) { var d = "M" + f(a[0]) + " " + f(a[1]) + " L" + f(b[0]) + " " + f(b[1]) + " L" + f(c[0]) + " " + f(c[1]); return '<g opacity="' + f(op_ == null ? 1 : op_) + '"><path d="' + d + '" stroke="' + INK + '" stroke-width="' + f(w + 3) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="' + d + '" stroke="' + col + '" stroke-width="' + f(w) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>'; }
function shoe(p, a) { var d = dir(a); return '<ellipse cx="' + f(p[0] + d[0] * 6) + '" cy="' + f(p[1] + d[1] * 6) + '" rx="10" ry="5" transform="rotate(' + f(a) + ' ' + f(p[0] + d[0] * 6) + ' ' + f(p[1] + d[1] * 6) + ')" fill="#2a2622" stroke="' + INK + '" stroke-width="1.5"/>'; }
function headG(o, rot) {
  var g = (o.xray ? '<circle r="12" fill="#e8f0f2" stroke="#2a2622" stroke-width="1.8" opacity=".6"/>' : circle(0, 0, 12, o.pale ? "#e6d3c4" : SKINB, false, 1.8)), fik = o.who === "fikri";
  if (fik) g += '<path d="M-12 1 C-15 -10 -8 -17 1 -16 C7 -16 11 -12 12 -7 L8 -10 L5 -6 L2 -12 L-2 -7 L-4 -13 L-7 -6 L-9 -2 Z" fill="' + HAIRC + '" stroke="' + INK + '" stroke-width="1.4" stroke-linejoin="round"/>';
  else g += '<path d="M-12 2 C-14 -9 -7 -15 2 -14 C8 -14 12 -10 12 -6 C6 -8 0 -8 -3 -4 C-6 -1 -8 2 -12 2 Z" fill="' + HAIRC + '" stroke="' + INK + '" stroke-width="1.4"/>';
  g += circle(-2, 2, 3, o.pale ? "#e6d3c4" : SKINB, false, 1.2);
  var eo = o.eyes == null ? 1 : o.eyes;
  if (eo > 0.5) g += circle(6.5, -2, 1.7, INK, false, 0); else g += '<path d="M4.5 -1.5 q2 1.6 4 0" stroke="' + INK + '" stroke-width="1.4" fill="none"/>';
  g += '<path d="M4 -6 l5 -0.6" stroke="' + INK + '" stroke-width="1.3"/><path d="M11.6 -1 l2 3.6 l-2.2 0.4" stroke="' + INK + '" stroke-width="1.3" fill="' + SKINB + '"/>';
  g += o.mouth ? '<ellipse cx="8" cy="6.5" rx="1.8" ry="1.4" fill="' + INK + '"/>' : '<path d="M6 6.5 h4" stroke="' + INK + '" stroke-width="1.3"/>';
  if (fik) g += '<circle cx="7" cy="-2" r="4" fill="none" stroke="' + INK + '" stroke-width="1.3"/><path d="M3 -2 h-5" stroke="' + INK + '" stroke-width="1.1"/><path d="M-7 -8 L-1 -1" stroke="' + ORANGE + '" stroke-width="2.4" stroke-linecap="round"/>';
  if (o.xray) g += '<ellipse cx="-1" cy="-3" rx="9" ry="7" fill="' + (o.brainCol || BRAINC) + '" stroke="' + INK + '" stroke-width="1.2" opacity=".95"/><path d="M-6 -4 q2 -3 4 0 q2 3 4 0 q2 -3 4 0 M-6 0 q3 -2 6 0 q3 2 6 0" stroke="' + INK + '" stroke-width=".8" fill="none" opacity=".6"/>';
  return '<g transform="rotate(' + f(rot) + ')">' + g + '</g>';
}
// o: {who: "zizo"|"fikri", flip, eyes (0 مقفولة، 1 مفتوحة), xray, brain (0..1 قد إيه المخ واخد دم), pool (0..1 الدم متجمع في الرجلين), wide (العروق واسعة)، flow (حركة الدم)، t، coat}
// ── رسم الشخص بشكل حقيقي: أطراف مخروطية، جسم بقميص وبنطلون، جزمة، إيد بصوابع، وش من الجنب ──
function perp(a) { return dir(a + 90); }
function taperPath(a, b, w1, w2) { var ang = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI, n = perp(ang); return "M" + f(a[0] + n[0] * w1 / 2) + " " + f(a[1] + n[1] * w1 / 2) + " L" + f(b[0] + n[0] * w2 / 2) + " " + f(b[1] + n[1] * w2 / 2) + " L" + f(b[0] - n[0] * w2 / 2) + " " + f(b[1] - n[1] * w2 / 2) + " L" + f(a[0] - n[0] * w1 / 2) + " " + f(a[1] - n[1] * w1 / 2) + " Z"; }
// طرف من حتتين (فخد + رجل، أو دراع + ساعد) بخط بره بس، من غير خطوط جوه عند المفصل
function limb2(a, b, c, w1, w2, w3, col) {
  var p1 = taperPath(a, b, w1, w2), p2 = taperPath(b, c, w2, w3), cA = '<circle cx="' + f(a[0]) + '" cy="' + f(a[1]) + '" r="' + f(w1 / 2) + '"', cB = '<circle cx="' + f(b[0]) + '" cy="' + f(b[1]) + '" r="' + f(w2 / 2) + '"';
  var ol = ' fill="' + INK + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>', fi = ' fill="' + col + '"/>';
  return '<path d="' + p1 + '"' + ol + '<path d="' + p2 + '"' + ol + cA + ol + cB + ol + '<path d="' + p1 + '"' + fi + '<path d="' + p2 + '"' + fi + cA + fi + cB + fi + '<path d="' + p2 + '" fill="url(#hatch)" opacity=".5"/>';
}
function shoeR(p, a, col) {   // جزمة: a اتجاه مقدمة الرجل
  var g = '<path d="M-5 -6 C2 -9 8 -7 14 -4 C22 -3 27 0 27 4 L27 6 L-6 6 C-8 2 -7 -3 -5 -6 Z" fill="' + (col || "#2b2a2a") + '" stroke="' + INK + '" stroke-width="1.6" stroke-linejoin="round"/><path d="M-6 4 H27" stroke="#777" stroke-width="1.6"/>';
  return G(p[0], p[1], 1, g, a);
}
function handR(p, a, skin) {   // إيد: a اتجاه الصوابع
  var g = '<path d="M-2 -4.5 C5 -6 11 -4 13 -1 C14 2 11 5 5 5 C1 5 -2 3 -2 0 Z" fill="' + skin + '" stroke="' + INK + '" stroke-width="1.4"/><path d="M2 -4 C5 -9 9 -9 9 -6" fill="' + skin + '" stroke="' + INK + '" stroke-width="1.3"/><path d="M6 -1 h6 M6 2 h5" stroke="' + INK + '" stroke-width=".8" opacity=".5"/>';
  return G(p[0], p[1], 1, g, a);
}
function headR(o, rot) {   // راس حقيقية من الجنب، الوش ناحية +x
  var fik = o.who === "fikri", sk = o.pale ? "#ead6c6" : SKINB, eo = o.eyes == null ? 1 : o.eyes, g = "";
  g += '<path d="M-10 -7 C-9 -14 -2 -17 4 -16 C10 -15 13 -10 13 -4 L13.5 -1 L16 3 L13.5 4 L13.5 6 C13 7 12.5 8 13 9 C12 11 10 13 6 13 C3 13 1 12 -1 10 C-4 10 -8 8 -10 4 C-12 0 -11 -4 -10 -7 Z" fill="' + sk + '" stroke="' + INK + '" stroke-width="1.5" stroke-linejoin="round"/>';
  g += '<path d="M-1 10 C2 9.5 5 10 7.5 9" stroke="' + INK + '" stroke-width=".9" fill="none" opacity=".45"/>';   // خط الفك
  g += '<path d="M-3 -2 C-1 -4 2 -3 2 0 C2 3 0 5 -2 4 C-3 3 -4 1 -3 -2 Z" fill="' + sk + '" stroke="' + INK + '" stroke-width="1.1"/><path d="M-1.5 -0.5 q1.5 0.5 1 2.5" stroke="' + INK + '" stroke-width=".8" fill="none"/>';   // ودن
  if (eo > 0.5) g += '<path d="M6.5 -3.2 q2.6 -1.6 5 0 q-2.4 1.4 -5 0 Z" fill="#fff" stroke="' + INK + '" stroke-width=".9"/>' + circle(9.6, -3.1, 1.25, "#3a2a20", false, 0);
  else g += '<path d="M6.5 -2.8 q2.6 1.4 5 -0.2" stroke="' + INK + '" stroke-width="1.1" fill="none"/>';
  g += '<path d="M6 -6.5 q3 -1.3 6.5 -0.3" stroke="' + HAIRC + '" stroke-width="1.5" fill="none" stroke-linecap="round"/>';
  g += o.mouth ? '<path d="M11 7 q1.5 1 2.6 0" stroke="' + INK + '" stroke-width="1.1" fill="#7a3a33"/>' : '<path d="M10.5 7 q1.6 0.5 3 -0.2" stroke="#9a5a4a" stroke-width="1.1" fill="none"/>';
  if (fik) g += '<path d="M-11 -2 C-13 -10 -8 -18 1 -18 C6 -19 11 -16 13 -11 L10 -12 L11 -9 L7 -11 L6 -8 L3 -12 L1 -8 L-2 -12 L-3 -7 L-6 -10 L-6 -4 L-9 -7 Z" fill="' + HAIRC + '" stroke="' + INK + '" stroke-width="1.2" stroke-linejoin="round"/>' +
    '<circle cx="9.5" cy="-3" r="3.6" fill="none" stroke="' + INK + '" stroke-width="1.2"/><path d="M6 -3.3 L-2 -2" stroke="' + INK + '" stroke-width="1"/><path d="M-7 -9 L0 -3" stroke="' + ORANGE + '" stroke-width="2.2" stroke-linecap="round"/><path d="M-7 -9 l-1.4 -1.2" stroke="' + INK + '" stroke-width="2.2" stroke-linecap="round"/>';
  else if (o.who === "nw") {   // شعر كيرلي قصير ودقن خفيفة وشنب
    [[-10, -2], [-10.5, -7.5], [-7.5, -12.5], [-3, -16], [2, -17.5], [7, -16.5], [11, -13]].forEach(function (c) { g += circle(c[0], c[1], 4.4, HAIRC, false, 0.9); });
    g += '<path d="M-1.5 8.5 C2 12.5 8 13.6 12.6 9.6 L13.4 6.2 C11 9.6 6 10.6 2.2 8.4 C1 9 -0.4 8.8 -1.5 8.5 Z" fill="' + HAIRC + '" opacity=".9"/>' + '<path d="M10.6 5.3 q1.8 -1.1 3 0.2" stroke="' + HAIRC + '" stroke-width="1.6" fill="none" stroke-linecap="round"/>';
  }
  else if (o.who === "z3") {   // شعر قصير واقف لفوق وذقن خفيفة
    g += '<path d="M-11 0 C-13 -8 -9 -15 -3 -17 L-1 -21 L2 -17.5 L5 -21.5 L7 -17 L10.5 -20 L11 -15 L14 -15.5 L12.5 -10 C9 -11.5 4 -11 1 -8.5 C-2 -6 -4 -6 -5 -3 C-6 -1 -8 1 -11 0 Z" fill="#3b2a1e" stroke="' + INK + '" stroke-width="1.2" stroke-linejoin="round"/>';
    g += '<path d="M-1 9.5 C2 12.8 8 13.4 12.8 9.8 L13.4 6.4 C11 9.8 6 10.4 2.2 8.6 Z" fill="#3b2a1e" opacity=".35"/><path d="M10.6 5.4 q1.6 -0.6 2.8 0" stroke="#3b2a1e" stroke-width="1" fill="none" opacity=".5"/>';
  }
  else if (o.who === "dr3") {   // شعر رمادي منفوش وشنب أسود تقيل
    [[-11, -1], [-11.5, -7], [-8.5, -12.5], [-4, -16.5], [1.5, -18], [6.5, -17], [10.5, -14]].forEach(function (c) { g += circle(c[0], c[1], 4.6, "#bdb7ac", false, 0.9); });
    g += '<path d="M9.6 5.1 C11 3.6 13.4 3.8 14.6 5.4 C13.6 6.4 11.4 6.6 9.6 5.1 Z" fill="#1f1a17"/><path d="M6 -6.6 q3 -1.4 6.5 -0.4" stroke="#8d877c" stroke-width="1.8" fill="none" stroke-linecap="round"/>';
  }
  else g += '<path d="M-11 0 C-13 -9 -7 -17 2 -17 C8 -17 12 -14 13 -9 C9 -11 4 -11 1 -8 C-2 -6 -4 -6 -5 -3 C-6 -1 -8 1 -11 0 Z" fill="' + HAIRC + '" stroke="' + INK + '" stroke-width="1.2"/>' + '<path d="M13.4 2 C13 6 11 9 7.5 10" stroke="' + INK + '" stroke-width=".6" fill="none" opacity=".35"/>';
  return '<g transform="rotate(' + f(rot) + ')">' + g + '</g>';
}
function person(x, y, s, P, o) {
  o = o || {}; if (!o.who) o.who = "nw"; var nw = o.who === "nw"; if (nw) { o.belt = 0; o.collar = 0; }
  var J = joints(P), fik = o.who === "fikri", sh = o.coat ? COAT : (fik ? FSHIRT : nw ? "#a8434f" : SHIRT), pa = fik ? FPANTS : nw ? "#7d8590" : PANTS, skin = o.pale ? "#ead6c6" : SKINB, g = "";
  var shD = o.coat ? "#dcd8cc" : (fik ? "#357a75" : nw ? "#86333d" : "#44698c"), paD = fik ? "#5a4b3a" : nw ? "#636a74" : "#333e4e";
  if (o.who === "z3") { if (!o.coat) { sh = "#6f8a4a"; shD = "#58703a"; } pa = "#c2a77a"; paD = "#a68c60"; }
  if (o.who === "dr3") { pa = "#4a4f5a"; paD = "#3a3e47"; }
  // دراع ورجل بعيدين (لون أغمق شوية)
  g += limb2(J.S, J.E2, J.W2, 10, 8.5, 7, shD) + handR(J.W2, P.fa2, o.pale ? "#dcc6b6" : "#e6b896");
  g += limb2(J.H, J.K2, J.A2, 18, 13, 9, paD) + shoeR(J.A2, P.sh2 - 90);
  // الجسم: من الحوض للكتف، ضهر وصدر
  var ax = dir(P.tr), fw = dir(P.tr + 90), at = function (u, v) { return [J.H[0] + ax[0] * u + fw[0] * v, J.H[1] + ax[1] * u + fw[1] * v]; };
  var BK = [[0, -12], [12, -12], [24, -10], [40, -13], [52, -13], [60, -10]], FR = [[63, 9], [56, 13], [44, 14.5], [30, 12], [16, 11.5], [4, 12], [-3, 8]];
  var tp = BK.concat(FR).map(function (q) { return at(q[0], q[1]); }), d = smoothP(tp.concat([tp[0]])) + " Z";
  g += '<path d="' + d + '" fill="' + sh + '" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/>';
  g += '<path d="' + d + '" fill="url(#hatch)" opacity=".35"/>';
  // البنطلون عند الوسط
  var pd = smoothP([at(8, -12.5), at(0, -12.5), at(-6, -9), at(-6, 9), at(0, 12.5), at(8, 12)]);
  g += '<path d="' + pd + ' Z" fill="' + pa + '" stroke="' + INK + '" stroke-width="2"/>';
  if (o.belt !== 0) g += '<path d="M' + f(at(8, -12.6)[0]) + ' ' + f(at(8, -12.6)[1]) + ' L' + f(at(8, 12.2)[0]) + ' ' + f(at(8, 12.2)[1]) + '" stroke="#3a2a20" stroke-width="3.4"/>' + R(at(8, 9)[0] - 2.5, at(8, 9)[1] - 2.5, 5, 5, "#c9b27a", 1);
  else g += '<path d="M' + f(at(9, 4)[0]) + ' ' + f(at(9, 4)[1]) + ' l' + f(fw[0] * 10 + ax[0] * 6) + ' ' + f(fw[1] * 10 + ax[1] * 6) + '" stroke="#3a2a20" stroke-width="3" stroke-linecap="round"/>';
  // زراير وياقة
  if (!o.coat && !nw) for (var b = 0; b < 4; b++) g += circle(at(20 + b * 10, 11.5)[0], at(20 + b * 10, 11.5)[1], 1, INK, false, 0);
  var c1 = at(60, 8), c2 = at(54, 13), c3 = at(62, 2);
  g += o.collar === 0 ? '<path d="M' + f(c1[0]) + ' ' + f(c1[1]) + ' L' + f(c2[0]) + ' ' + f(c2[1]) + '" stroke="' + INK + '" stroke-width="1.4" fill="none"/>' : '<path d="M' + f(c3[0]) + ' ' + f(c3[1]) + ' L' + f(c2[0]) + ' ' + f(c2[1]) + ' L' + f(c1[0]) + ' ' + f(c1[1]) + ' Z" fill="' + shD + '" stroke="' + INK + '" stroke-width="1.4"/>';
  if (o.coat) { var s1 = at(58, 4), s2 = at(40, 12), s3 = at(28, 13); g += '<path d="M' + f(s1[0]) + ' ' + f(s1[1]) + ' Q' + f(s2[0]) + ' ' + f(s2[1]) + ' ' + f(s3[0]) + ' ' + f(s3[1]) + '" stroke="#444" stroke-width="2.2" fill="none"/>' + circle(s3[0], s3[1], 3.4, "#999", false, 1.2) + R(at(42, 6)[0] - 4, at(42, 6)[1] - 2, 8, 6, "#5b7fa3", 1); }
  // رقبة وراس
  var n0 = at(60, 1), n1 = add(J.N, P.tr, 2);
  g += '<path d="' + taperPath(n0, n1, 11, 9.5) + '" fill="' + skin + '" stroke="' + INK + '" stroke-width="1.6"/>';
  g += G(J.C[0], J.C[1], 1, headR(o, P.tr + 90 + P.hd));
  // رجل قريبة ودراع قريب
  g += limb2(J.H, J.K1, J.A1, 19, 13.5, 9.5, pa) + shoeR(J.A1, P.sh1 - 90);
  g += limb2(J.S, J.E1, J.W1, 10.5, 9, 7.2, sh) + handR(J.W1, P.fa1, skin);
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s * (o.flip ? -1 : 1)) + ' ' + f(s) + ')">' + g + '</g>';
}
function jw(x, y, s, P, name, flip) { var p = joints(P)[name]; return [x + p[0] * s * (flip ? -1 : 1), y + p[1] * s]; }
// لوح تقطيع الفراخ والخضار: مشهد لكل سطر (0 لـ22)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom].
// رسومات مشتركة: المطبخ من الجنب kitchenB() مع زيزو، واللوح من فوق boardTop()، وقطاع اللوح بالخدوش boardSec().
var FY = 930, MS = 2.6, CT = FY - 240;
var WALLC = "#efe3c8", TILE = "#e2ebe8", TILEL = "#c7d2cf", CAB = "#c49a68", CABD = "#a67e50", STEELC = "#c3c7c9", OIL = "#e3a72f", OILD = "#b97f17", WATER = "#8fc3dc", WATERL = "#d3eaf3";
var BURN = "#d6564a", BURNL = "#ee9c88", EPI = "#f3cfb4", DER = "#e9b0a0", FATC = "#f4dc93", MUSC2 = "#c65a4e", NERV = "#e8c440", ARTC2 = "#c0392b", VEIN2 = "#4f6fa8", BLIS = "#f6efc6", ICE = "#d6edf5", MINT = "#dff2ea", COFFEE = "#5a3a22", BUTTER = "#f3d36b", GERM = "#7a9a3a", FILM = "#e8f3f7";
var SKH = "#f2c7a6", SKHD = "#dca482";
function clipC(cx, cy, r, inner) { var id = "cc" + (++CLIPN); return '<clipPath id="' + id + '"><circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(Math.max(0.1, r)) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function clipR(x, y, w, h, inner) { var id = "cr" + (++CLIPN); return '<clipPath id="' + id + '"><rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function partPts(P, p) { p = clamp(p); if (p <= 0) return [P[0], P[0]]; var Lq = [0], i; for (i = 1; i < P.length; i++) Lq.push(Lq[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); var tg = p * Lq[Lq.length - 1], out = [P[0]]; for (i = 1; i < P.length; i++) { if (Lq[i] < tg) out.push(P[i]); else { out.push(along(P, p)); break; } } return out; }
function hand(x, y, s, rot) { return G(x, y, s, shape("M0 0 L-8 -60 C-10 -76 8 -78 10 -62 L14 -20 L18 -30 C22 -44 38 -40 36 -26 L40 -30 C46 -42 60 -36 58 -22 L62 -24 C68 -34 82 -28 80 -14 L74 40 C70 60 54 70 34 70 L12 70 C0 60 -6 40 0 0 Z", SKINB, false, 2.4), rot); }
function germ(x, y, r, t, col, k) { k = pop(k); if (k <= 0) return ""; var g = ""; for (var i = 0; i < 8; i++) { var a = i / 8 * 6.283 + t * 0.8; g += line(Math.cos(a) * r, Math.sin(a) * r, Math.cos(a) * r * 1.45, Math.sin(a) * r * 1.45, INK, 2) + circle(Math.cos(a) * r * 1.5, Math.sin(a) * r * 1.5, r * 0.14, col, false, 1.2); } return G(x, y + Math.sin(t * 3 + x) * 4, k, g + circle(0, 0, r, col, false, 2.2) + circle(-r * 0.3, -r * 0.2, r * 0.18, "#fff", false, 0) + circle(r * 0.3, r * 0.25, r * 0.12, INK, false, 0)); }
function callT(px, py, tx, ty, text, col, k, sz) { k = clamp(k); if (k <= 0) return ""; var e = [lerp(px, tx, ease(k * 1.5)), lerp(py, ty, ease(k * 1.5))]; return circle(px, py, 5, col, false, 1.6) + line(px, py, e[0], e[1], INK, 2) + tag(text, tx, ty, (k - 0.3) / 0.5, col, sz || 24); }
function rotP(p, a) { a = a * Math.PI / 180; return [p[0] * Math.cos(a) - p[1] * Math.sin(a), p[0] * Math.sin(a) + p[1] * Math.cos(a)]; }
function clampR(v, a, b) { return Math.max(a, Math.min(b, v)); }
function reach(P, Tp) {
  var J = joints(P), S = J.S, dx = Tp[0] - S[0], dy = Tp[1] - S[1], d = Math.min(Math.hypot(dx, dy), LEN.ua + LEN.fa - 0.6), a0 = Math.atan2(dy, dx) * 180 / Math.PI;
  var al = Math.acos(clampR((LEN.ua * LEN.ua + d * d - LEN.fa * LEN.fa) / (2 * LEN.ua * d), -1, 1)) * 180 / Math.PI, ua = a0 + al, E1 = add(S, ua, LEN.ua), fa = Math.atan2(Tp[1] - E1[1], Tp[0] - E1[0]) * 180 / Math.PI;
  var o = {}; for (var k in P) o[k] = P[k]; o.ua1 = ua; o.fa1 = fa; return o;
}
// زيزو: الإيد القريبة توصل لنقطة في العالم (wx, wy)
function zReach(x, y, P, flip, wx, wy, k) { var Q = reach(P, [(wx - x) / MS * (flip ? -1 : 1), (wy - y) / MS]); return lerpPose(P, Q, k == null ? 1 : k); }
function zizoAt(x, y, P, o) { o = o || {}; o.who = "zizo"; return person(x, y, MS, P, o); }
function wallClock(x, y, r, t, sp) { var s = circle(x, y, r, "#f8f2e4", false, 3); for (var i = 0; i < 12; i++) { var b = i / 12 * 6.283; s += line(x + Math.cos(b) * r * 0.8, y + Math.sin(b) * r * 0.8, x + Math.cos(b) * r * 0.92, y + Math.sin(b) * r * 0.92, INK, 3); } var a1 = t * sp - 1.57, a2 = t * sp / 12 - 1.57; return s + line(x, y, x + Math.cos(a2) * r * 0.5, y + Math.sin(a2) * r * 0.5, INK, 6) + line(x, y, x + Math.cos(a1) * r * 0.78, y + Math.sin(a1) * r * 0.78, ORANGE, 4) + circle(x, y, 7, INK, false, 0); }
function steam(x, y, t, k, n, h, col) { if (k <= 0) return ""; var s = ""; n = n || 3; h = h || 80; for (var i = 0; i < n; i++) { var p = (t * 0.7 + i / n) % 1, xx = x + (i - (n - 1) / 2) * 18; s += op(k * Math.sin(p * 3.14) * 0.9, '<path d="M' + f(xx) + ' ' + f(y - p * h) + ' q10 -12 0 -24 t0 -24" stroke="' + (col || "#9a9384") + '" stroke-width="3.4" fill="none" stroke-linecap="round"/>'); } return s; }
function odrop(x, y, s) { return G(x, y, s || 1, shape("M0 -14 C6 -5 9 0 9 5 A9 9 0 0 1 -9 5 C-9 0 -6 -5 0 -14 Z", OIL, false, 1.6) + circle(-3, 3, 2, "#fff6d8", false, 0)); }
function wdrop(x, y, s) { return G(x, y, s || 1, shape("M0 -14 C6 -5 9 0 9 5 A9 9 0 0 1 -9 5 C-9 0 -6 -5 0 -14 Z", WATER, false, 1.6) + circle(-3, 3, 2, "#fff", false, 0)); }
function snow(x, y, s, col) { var g = ""; for (var i = 0; i < 3; i++) { var a = i * 60; g += '<path d="M0 -12 L0 12 M-4 -8 L0 -4 L4 -8 M-4 8 L0 4 L4 8" stroke="' + (col || BLUE) + '" stroke-width="2.4" fill="none" stroke-linecap="round" transform="rotate(' + a + ')"/>'; } return G(x, y, s || 1, g); }

// ══════════════ المطبخ من الجنب ══════════════
// o: tap (0..1 الحنفية مفتوحة)، fire (النار)، noPan، pan: {rot, oil}
function faucet(x, y, on, t, s) {
  s = s || 1; var g = R(32, -18, 24, 18, STEELC, 2.2, 3) + '<path d="M44 -18 L44 -120 C44 -150 0 -150 0 -124 L0 -110" stroke="' + INK + '" stroke-width="17" fill="none" stroke-linecap="round"/><path d="M44 -18 L44 -120 C44 -150 0 -150 0 -124 L0 -110" stroke="' + STEELC + '" stroke-width="11" fill="none" stroke-linecap="round"/>';
  g += R(52, -78, 24, 10, STEELC, 2, 4) + R(70, -84, 10, 22, STEELC, 2, 4);
  if (on > 0) { var w = 14 * on; g += '<path d="M' + f(-w / 2) + ' -108 L' + f(w / 2) + ' -108 L' + f(w / 2 + 2) + ' 6 L' + f(-w / 2 - 2) + ' 6 Z" fill="' + WATER + '" stroke="' + INK + '" stroke-width="1.6" opacity=".9"/>'; for (var i = 0; i < 3; i++) { var p = (t * 1.8 + i / 3) % 1; g += line(-2, -104 + p * 100, -2, -92 + p * 100, "#fff", 2.4); } }
  return G(x, y, s, g);
}
function pan(x, y, rot, oil, t, s) {
  s = s || 1; var g = '<path d="M-84 -38 L84 -38 L70 0 L-70 0 Z" fill="#3b3f42" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>';
  g += R(84, -34, 110, 12, "#2a2622", 2, 6);
  if (oil > 0) { g += '<path d="M-80 -30 L80 -30 L76 -20 L-76 -20 Z" fill="' + OIL + '" stroke="' + INK + '" stroke-width="1.4"/>'; for (var i = 0; i < 5; i++) { var p = (t * 2.2 + i * 0.37) % 1; g += op(oil * (1 - p), circle(-60 + i * 30, -30 - p * 10, 3 + p * 3, "#fff6d8", false, 1)); } }
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ') rotate(' + f(rot || 0) + ' -70 0)">' + g + '</g>';
}
function panRim(x, y, rot) { var q = rotP([-84 + 70, -34], rot); return [x + (-70 + q[0]) * 0.85, y + q[1] * 0.85]; }
function flames(x, y, t, k) { if (k <= 0) return ""; var g = ""; for (var i = 0; i < 6; i++) { var h = 16 + 8 * Math.sin(t * 13 + i * 2); g += '<path d="M' + f(x - 50 + i * 20) + ' ' + f(y) + ' q-6 ' + f(-h * 0.6) + ' 0 ' + f(-h) + ' q6 ' + f(h * 0.4) + ' 0 ' + f(h) + ' Z" fill="' + (i % 2 ? "#6f9bd1" : ORANGE) + '" stroke="' + INK + '" stroke-width="1"/>'; } return op(k, g); }
function therm(x, y, h, v, col, k) { var fill = h * clamp(v / 200) * k; return R(x - 18, y - h, 36, h, "#f8f2e4", 2.6, 18) + R(x - 9, y - fill, 18, fill, col, 0, 9) + circle(x, y + 12, 26, col, false, 2.6); }

// ══════════════ ألوان وأشكال صغيرة ══════════════
var CHK = "#f3c2ab", CHKD = "#dc9c86", JUICE = "#e7a0a0", JUICED = "#c46f72", SALMO = "#c8547a", CAMPY = "#6f9a3a", CUC = "#5f8a3a", CUCI = "#d4e6a8", TOM = "#d9473a", TOMI = "#f08a6e";
var PLAST = "#e3eaee", WOODC = "#c9965a", WOODD = "#a8763f", BRED = "#d0473c", BGRN = "#6f9a3e", BBLU = "#4f7aa0", BYEL = "#e2b33c";
function salmo(x, y, s, t, rot) {   // سالمونيلا: عصاية بديول
  var g = ""; for (var i = 0; i < 4; i++) { var a = (i % 2 ? 1 : -1), ph = t * 9 + i; g += '<path d="M' + (i < 2 ? -15 : 15) + ' ' + (a * 4) + ' q' + (i < 2 ? -6 : 6) + ' ' + f(a * 6 + Math.sin(ph) * 3) + ' ' + (i < 2 ? -12 : 12) + ' ' + f(a * 2) + ' t' + (i < 2 ? -12 : 12) + ' ' + f(a * 3) + '" stroke="' + INK + '" stroke-width="1.3" fill="none"/>'; }
  g += R(-16, -7, 32, 14, SALMO, 1.8, 7) + circle(-6, -1, 2, "#f2b8c8", false, 0) + circle(5, 2, 1.6, "#f2b8c8", false, 0);
  return G(x, y, s, g, rot || 0);
}
function campy(x, y, s, t, rot) {   // كامبيلوباكتر: حلزونية
  var d = "M-20 0", w = Math.sin(t * 8) * 1.5; for (var i = 0; i < 4; i++) d += " q5 " + f(-9 - w) + " 10 0";
  return G(x, y, s, '<path d="' + d + '" stroke="' + INK + '" stroke-width="8" fill="none" stroke-linecap="round"/><path d="' + d + '" stroke="' + CAMPY + '" stroke-width="4.5" fill="none" stroke-linecap="round"/>', rot || 0);
}
function bug(i, x, y, s, t) { return i % 2 ? campy(x, y, s, t, (i * 47) % 360 + Math.sin(t * 2 + i) * 20) : salmo(x, y, s, t, (i * 61) % 360 + Math.sin(t * 2 + i) * 20); }
function swarm(cx, cy, w, h, n, s, t, k, sp) { if (k <= 0) return ""; var g = ""; for (var i = 0; i < n; i++) { var x = cx + Math.sin(i * 12.9898) * w / 2 * 0.9 + Math.sin(t * (sp || 1.2) + i) * 8, y = cy + Math.cos(i * 7.233) * h / 2 * 0.9 + Math.cos(t * (sp || 1.2) * 1.3 + i) * 8; g += bug(i, x, y, s * pop(k * 1.4 - i / n * 0.4), t); } return g; }
function knife(x, y, s, rot) { return G(x, y, s, '<path d="M0 -6 L150 -10 C170 -10 182 0 186 10 L0 10 Z" fill="#d7dadc" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>' + line(10, 4, 170, 4, "#eef0f1", 2) + R(-92, -9, 96, 20, "#3a2a22", 2.4, 7) + circle(-70, 1, 3, "#c9b27a", false, 1) + circle(-30, 1, 3, "#c9b27a", false, 1), rot || 0); }
function cucS(x, y, r, rot) { var g = circle(0, 0, r, CUC, false, 2) + circle(0, 0, r * 0.82, CUCI, false, 1); for (var i = 0; i < 6; i++) { var a = i / 6 * 6.283; g += E(Math.cos(a) * r * 0.35, Math.sin(a) * r * 0.35, r * 0.09, r * 0.05, "#f3f6dc", 0.8, ' transform="rotate(' + f(a * 57.3) + ' ' + f(Math.cos(a) * r * 0.35) + ' ' + f(Math.sin(a) * r * 0.35) + ')"'); } return G(x, y, 1, g, rot || 0); }
function tomS(x, y, r) { var g = circle(0, 0, r, TOM, false, 2) + circle(0, 0, r * 0.84, TOMI, false, 0); for (var i = 0; i < 4; i++) { var a = i / 4 * 6.283 + 0.4; g += E(Math.cos(a) * r * 0.45, Math.sin(a) * r * 0.45, r * 0.22, r * 0.14, "#f6c2a2", 1, ' transform="rotate(' + f(a * 57.3) + ' ' + f(Math.cos(a) * r * 0.45) + ' ' + f(Math.sin(a) * r * 0.45) + ')"') + circle(Math.cos(a) * r * 0.45, Math.sin(a) * r * 0.45, 2, "#f7e6a8", false, 0); } return G(x, y, 1, g + circle(0, 0, r * 0.12, "#f6c2a2", false, 0)); }
function cucumber(x, y, s, rot) { return G(x, y, s, R(-80, -18, 160, 36, CUC, 2.4, 18) + '<rect x="-80" y="-18" width="160" height="36" rx="18" fill="url(#hatch)" opacity=".3"/>' + circle(-50, -6, 2, "#cfe0a0", false, 0) + circle(10, 6, 2, "#cfe0a0", false, 0) + circle(40, -4, 2, "#cfe0a0", false, 0), rot || 0); }
function tomato(x, y, r) { return G(x, y, 1, circle(0, 0, r, TOM, true, 2.4) + '<path d="M-10 ' + f(-r + 2) + ' L0 ' + f(-r - 8) + ' L10 ' + f(-r + 2) + ' L0 ' + f(-r + 6) + ' Z" fill="' + CUC + '" stroke="' + INK + '" stroke-width="1.6"/>' + E(-r * 0.35, -r * 0.35, r * 0.2, r * 0.12, "#f5a08e", 0)); }
function chickenTop(x, y, s, rot) {   // فرخة نيّة من فوق
  var g = "";
  [[1], [-1]].forEach(function (q) { var sg = q[0]; g += '<path d="M40 ' + (sg * 30) + ' C80 ' + (sg * 40) + ' 120 ' + (sg * 52) + ' 132 ' + (sg * 44) + ' C146 ' + (sg * 34) + ' 128 ' + (sg * 18) + ' 110 ' + (sg * 20) + ' C90 ' + (sg * 22) + ' 66 ' + (sg * 14) + ' 40 ' + (sg * 10) + ' Z" fill="' + CHK + '" stroke="' + INK + '" stroke-width="2.4"/>' + circle(140, sg * 40, 9, "#f6ead8", false, 2); });
  [[1], [-1]].forEach(function (q) { var sg = q[0]; g += '<path d="M-30 ' + (sg * 62) + ' C-60 ' + (sg * 96) + ' -10 ' + (sg * 104) + ' 10 ' + (sg * 70) + ' Z" fill="' + CHK + '" stroke="' + INK + '" stroke-width="2.2"/>'; });
  g += E(0, 0, 96, 68, CHK, 2.6) + '<ellipse cx="0" cy="0" rx="96" ry="68" fill="url(#hatch)" opacity=".18"/>' + '<path d="M-80 0 C-40 -10 30 -10 80 0" stroke="' + CHKD + '" stroke-width="2" fill="none"/>';
  for (var i = 0; i < 24; i++) g += circle(Math.sin(i * 12.98) * 70, Math.cos(i * 7.23) * 46, 1.8, CHKD, false, 0);
  return G(x, y, s, g, rot || 0);
}
function chickenSide(x, y, s) { var g = E(0, -24, 52, 26, CHK, 2.4) + '<path d="M30 -20 C60 -26 74 -16 76 -6 C70 0 52 -4 34 -6 Z" fill="' + CHK + '" stroke="' + INK + '" stroke-width="2"/>' + circle(76, -8, 6, "#f6ead8", false, 1.6); for (var i = 0; i < 10; i++) g += circle(-40 + i * 8, -30 + Math.sin(i * 3) * 10, 1.4, CHKD, false, 0); return G(x, y, s, g); }
function piece(x, y, s, cook) { var c = cook ? "#c98a4a" : CHK; return G(x, y, s, '<path d="M-26 -10 C-30 -24 10 -26 22 -14 C30 -6 26 10 10 12 C-10 14 -24 4 -26 -10 Z" fill="' + c + '" stroke="' + INK + '" stroke-width="2"/>' + circle(26, -16, 6, "#f6ead8", false, 1.6)); }
function noFire(x, y, k) { return pbub(x, y, k, circle(0, 0, 54, "#f8f2e4", false, 3) + '<path d="M0 -32 C18 -10 22 4 18 16 C14 28 -14 28 -18 16 C-22 4 -10 -6 -6 -18 C-2 -10 2 -6 4 -2 C8 -12 6 -22 0 -32 Z" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="2.2"/>' + line(-34, -34, 34, 34, BRED, 7)); }
function micro(cx, cy, r, inner, k) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; return G(cx, cy, k, circle(6, 8, r + 12, INK, false, 0) + circle(0, 0, r + 12, "#5d5a55", false, 2.6) + clipC(0, 0, r, circle(0, 0, r, "#f7f1e2", false, 0) + inner) + circle(0, 0, r, "none", false, 2.4)); }
function ruler(x1, x2, y, text, k, col) { if (k <= 0) return ""; var x = lerp(x1, x2, ease(k)); return op(k, line(x1, y, x, y, col || INK, 3) + line(x1, y - 12, x1, y + 12, col || INK, 3) + (k > 0.95 ? line(x2, y - 12, x2, y + 12, col || INK, 3) : "")) + nb(text, (x1 + x2) / 2, y - 40, (k - 0.6) / 0.4, 22); }

// ══════════════ المطبخ من الجنب ══════════════
var BCX = 395, BW = 170, ZX = 248, ZHY = FY - 90 * MS - 4, SINKX = 100, STX = 520, PANX = 640, PANY = CT - 12;
function kitchenB(t, o) {
  o = o || {}; var s = paper() + R(-600, -600, 1840, 600 + FY, WALLC, 0) + '<rect x="-600" y="-600" width="1840" height="' + (600 + FY) + '" fill="url(#hatch)" opacity=".14"/>';
  s += R(-600, CT - 250, 1840, 250, TILE, 0);
  for (var x = -600; x < 1240; x += 50) s += line(x, CT - 250, x, CT, TILEL, 1.4);
  for (var y = CT - 250; y < CT; y += 50) s += line(-600, y, 1240, y, TILEL, 1.4);
  s += R(-600, 40, 1840, 170, CAB, 2.6, 0); for (var cx = -590; cx < 1240; cx += 170) s += R(cx, 50, 156, 150, CABD, 2, 6) + '<rect x="' + cx + '" y="50" width="156" height="150" rx="6" fill="url(#hatch)" opacity=".25"/>' + circle(cx + 140, 186, 5, "#e9dcc0", false, 1.4);
  if (o.clock) s += wallClock(280, 330, 50, t, o.clock);
  s += R(-600, FY, 1840, 800, "#cdb48c", 0) + '<rect x="-600" y="' + FY + '" width="1840" height="800" fill="url(#hatch)" opacity=".45"/>' + line(-600, FY, 1240, FY, INK, 3);
  s += R(-600, CT + 18, 1840, FY - CT - 18, CAB, 2.6, 0); for (var dx = -590; dx < 1240; dx += 170) if (dx < STX - 10 || dx > STX + 250) s += R(dx, CT + 36, 156, FY - CT - 52, CABD, 2, 6) + circle(dx + 140, CT + 60, 5, "#e9dcc0", false, 1.4);
  s += R(STX, CT + 18, 240, FY - CT - 18, STEELC, 2.6, 4) + R(STX + 26, CT + 70, 188, 120, "#3a3f42", 2.4, 8) + R(STX + 40, CT + 82, 160, 18, "#566066", 0, 4);
  for (var k = 0; k < 4; k++) s += circle(STX + 36 + k * 56, CT + 42, 9, "#2a2622", false, 1.6);
  s += R(-600, CT, 1840, 20, "#ebe6dc", 2.6, 4);
  s += R(SINKX - 100, CT - 2, 220, 10, "#9aa3a6", 2, 3) + R(SINKX - 90, CT + 20, 200, 70, "#b9c0c2", 2.4, 10) + '<rect x="' + (SINKX - 90) + '" y="' + (CT + 20) + '" width="200" height="70" rx="10" fill="url(#hatch)" opacity=".3"/>';
  s += faucet(SINKX, CT, o.tap || 0, t);
  s += R(STX + 20, CT - 8, 200, 10, "#4a4f52", 2, 3) + flames(PANX, CT - 8, t, o.fire || 0);
  if (o.pan) s += pan(PANX - 50, PANY, 0, 0, t, 0.85);
  if (o.board !== 0) s += R(BCX - BW / 2, CT - 14, BW, 14, o.boardCol || PLAST, 2.4, 4) + '<rect x="' + (BCX - BW / 2) + '" y="' + (CT - 14) + '" width="' + BW + '" height="14" rx="4" fill="url(#hatch)" opacity=".25"/>';
  return s;
}
function zizoAt2(x, P, o) { o = o || {}; o.who = "z3"; return person(x, ZHY, MS, P, o); }
POSE.CUT = { tr: -82, th1: 94, sh1: 90, th2: 84, sh2: 90, ua1: 50, fa1: 10, ua2: 64, fa2: 20, hd: 22 };
POSE.SHRUG = { tr: -90, th1: 94, sh1: 90, th2: 84, sh2: 90, ua1: 120, fa1: -40, ua2: 60, fa2: -40, hd: -4 };
POSE.BELLY = { tr: -74, th1: 100, sh1: 92, th2: 80, sh2: 92, ua1: 70, fa1: -40, ua2: 80, fa2: -30, hd: 18 };
POSE.WASH = { tr: -80, th1: 94, sh1: 90, th2: 84, sh2: 90, ua1: 60, fa1: 20, ua2: 70, fa2: 30, hd: 18 };
function cutHand(u, t) { return [BCX + 10 + Math.sin(t * 10) * 14, CT - 30 - Math.abs(Math.sin(t * 10)) * 26]; }

// ══════════════ اللوح من فوق ══════════════
// o: mat ("plast"/"wood")، edge (لون الحرف)، scr (خدوش)، stain (بقع عصارة 0..1)، germs، chick (فرخة)، veg (خضار 0..1)، vegCut
function boardTop(x, y, s, o, t) {
  o = o || {}; var mat = o.mat === "wood" ? WOODC : PLAST, g = R(-210, -140, 420, 280, mat, 3, 22) + '<rect x="-210" y="-140" width="420" height="280" rx="22" fill="url(#hatch)" opacity=".18"/>';
  if (o.edge) g += R(-210, -140, 420, 280, "none", 9, 22).replace('stroke="' + INK + '"', 'stroke="' + o.edge + '"') + R(-214, -144, 428, 288, "none", 2.4, 25);
  g += circle(176, -106, 12, "#e2dccd", false, 2);
  if (o.scr !== 0) for (var i = 0; i < 9; i++) g += line(-170 + i * 38, -90 + (i % 3) * 30, -120 + i * 36, -20 + (i % 3) * 50, "#c9c2b0", 1.6);
  if (o.stain > 0) { [[-80, 40, 60, 30], [40, -30, 70, 34], [110, 60, 40, 22], [-140, -60, 34, 20]].forEach(function (q, i) { g += op(o.stain * 0.75, E(q[0], q[1], q[2], q[3], JUICE, 0, ' transform="rotate(' + (i * 30) + ' ' + q[0] + ' ' + q[1] + ')"')); }); }
  if (o.chick > 0) g += op(o.chick, chickenTop(-10, 0, 0.95));
  if (o.veg > 0) g += op(o.veg, vegItems());
  if (o.germs > 0) g += swarm(0, 0, 360, 220, 14, 0.9, t, o.germs);
  return G(x, y, s, g);
}

function vegItems() { return cucS(-110, -40, 34) + cucS(-60, -60, 34) + cucS(-10, -40, 34) + tomS(60, 50, 44) + tomS(130, 20, 40) + cucumber(-40, 60, 0.9, 0); }
// ══════════════ قطاع اللوح بالخدوش ══════════════
// o: mat ("plast"/"wood")، juice (0..1)، film، gk (البكتيريا في الخدوش)، alive، cuc (شريحة خيار فوق)، jump (0..1)، knife، water، pull (الخشب بيسحب 0..1)
var BT = 540, BB = 820, SCR = [150, 263, 377, 490], SD = 70, SHW = 24;
function topPath() { var d = "M-80 " + BT; SCR.forEach(function (x) { d += " L" + (x - SHW) + " " + BT + " L" + (x - 3) + " " + (BT + SD) + " L" + (x + 3) + " " + (BT + SD) + " L" + (x + SHW) + " " + BT; }); return d + " L720 " + BT; }
function boardSec(o, t) {
  o = o || {}; var wood = o.mat === "wood", fill = wood ? WOODC : PLAST, s = paper();
  var body = topPath() + " L720 " + BB + " L-80 " + BB + " Z";
  s += '<path d="' + body + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>';
  var inner = '<rect x="-80" y="' + BT + '" width="800" height="' + (BB - BT) + '" fill="url(#hatch)" opacity="' + (wood ? 0.25 : 0.12) + '"/>';
  if (wood) { for (var i = 0; i < 6; i++) { var yy = BT + 40 + i * 42, d = "M-80 " + yy; for (var x = -80; x <= 720; x += 40) d += " Q" + (x + 20) + " " + f(yy + Math.sin(x / 70 + i) * 8) + " " + (x + 40) + " " + yy; inner += '<path d="' + d + '" stroke="' + WOODD + '" stroke-width="2" fill="none" opacity=".7"/>'; }
    if (o.pores) for (var j = 0; j < 12; j++) { var px = -40 + j * 62; inner += op(o.pores, R(px - 5, BT + 6, 10, 200 + (j % 3) * 30, "#8a5c2e", 1.2, 5)); } }
  s += clipD(body, inner);
  if (o.juice > 0) SCR.forEach(function (x, i) { var h = SD * clamp(o.juice * 1.3 - i * 0.1), yt = BT + SD - h, w = SHW * h / SD; if (h > 1) s += '<path d="M' + f(x - w) + ' ' + f(yt) + ' L' + (x - 3) + ' ' + (BT + SD) + ' L' + (x + 3) + ' ' + (BT + SD) + ' L' + f(x + w) + ' ' + f(yt) + ' Z" fill="' + JUICE + '" stroke="' + JUICED + '" stroke-width="1.4"/>'; });
  if (o.film > 0) s += op(o.film, R(-80, BT - 8, 800, 8, JUICE, 0));
  if (o.gk > 0) SCR.forEach(function (x, i) { for (var k = 0; k < 3; k++) { var pul = o.alive ? 1 + 0.15 * Math.sin(t * 5 + k + i) : 1, pp = o.pull || 0, gy = BT + SD - 14 - k * 16 + Math.sin(t * 3 + k * 2 + i) * 3, gx = x + (k - 1) * 8 * (1 - k / 3); var sc = 0.75 * pul * pop(o.gk * 1.5 - k * 0.15 - i * 0.08); if (wood && pp > 0) { gy += pp * (140 + k * 30); sc *= 1 - ease((pp - 0.5) / 0.5); } if (sc > 0) s += bug(i * 3 + k, gx, gy, sc, t); } });
  if (o.surf > 0) for (var q = 0; q < 6; q++) { var sx = -20 + q * 120 + 40, pp2 = o.pull || 0, sy = BT - 10 + pp2 * 180, sc2 = 0.85 * pop(o.surf * 1.3 - q * 0.08) * (1 - ease((pp2 - 0.45) / 0.5)); if (sc2 > 0) s += bug(q, sx + Math.sin(t * 2 + q) * 6, sy, sc2, t); }
  if (o.water > 0) { s += op(o.water * 0.85, R(-80, BT - 64, 800, 64, WATER, 0)) + op(o.water * 0.85, clipD(body.replace(/^/, ""), "") ); SCR.forEach(function (x) { s += op(o.water * 0.6, '<path d="M' + (x - SHW) + ' ' + BT + ' L' + (x - 3) + ' ' + (BT + SD * 0.35) + ' L' + (x + 3) + ' ' + (BT + SD * 0.35) + ' L' + (x + SHW) + ' ' + BT + ' Z" fill="' + WATER + '"/>'); }); for (var a = 0; a < 5; a++) { var p = (t * 0.6 + a / 5) % 1; s += op(o.water, arrow(-60 + p * 760, BT - 34, -10 + p * 760, BT - 34, "#fff", 4, 1)); } s += line(-80, BT - 64, 720, BT - 64, BLUE, 2.4); }
  if (o.cuc > 0) { var cy = BT - 32; s += op(o.cuc, R(180, cy, 300, 32, CUCI, 2.4, 6) + R(180, cy, 300, 8, CUC, 0, 4) + line(180, cy + 8, 480, cy + 8, INK, 1.4)); }
  if (o.jump > 0) SCR.forEach(function (x, i) { for (var k = 0; k < 2; k++) { var p = clamp(o.jump * 1.4 - i * 0.12 - k * 0.15); if (p <= 0) continue; var tx = 220 + i * 70 + k * 20, ty = BT - 50, mx = (x + tx) / 2, my = BT - 170; var qx = (1 - p) * (1 - p) * x + 2 * (1 - p) * p * mx + p * p * tx, qy = (1 - p) * (1 - p) * (BT + SD - 20) + 2 * (1 - p) * p * my + p * p * ty; s += op(p < 1 ? 0.5 : 0, '<path d="M' + x + ' ' + (BT + SD - 20) + ' Q' + mx + ' ' + my + ' ' + f(qx) + ' ' + f(qy) + '" stroke="' + ORANGE + '" stroke-width="2.4" stroke-dasharray="6 6" fill="none"/>') + bug(i * 2 + k, qx, qy, 0.6, t); } });
  if (o.knife > 0) { var kx = lerp(800, 330, ease(o.knife)), ky = BT - 140; s += knife(kx, ky, 1.5, 0); for (var n = 0; n < 4; n++) s += op(o.knife, bug(n, kx + 40 + n * 50, ky + 16 + Math.sin(t * 3 + n) * 2, 0.45, t)); }
  return s;
}

// ══════════════ المشاهد ══════════════
// 0: «أوعى تقطع الفراخ النيّة على نفس اللوح اللي هتقطع عليه السلطة!»
shot(0, camMove([340, 560, 1.0], [380, 620, 1.35]), function (u, d, t) {
  var P = zReach(ZX, ZHY, POSE.CUT, 0, cutHand(u, t)[0], cutHand(u, t)[1]), h = jw(ZX, ZHY, MS, P, "W1");
  var s = kitchenB(t, {}) + chickenSide(BCX - 30, CT - 14, 0.9) + cucumber(BCX + 120, CT - 34, 0.55, -8) + tomato(BCX + 165, CT - 30, 22) + zizoAt2(ZX, P, {});
  s += knife(h[0] + 4, h[1] - 6, 0.55, 70);
  s += crossMark(BCX + 60, CT - 60, 1.4, (u - 1.6) / 0.35) + tag("نفس اللوح!", BCX + 40, 430, (u - 2.0) / 0.4, ORANGE, 30);
  return s;
});
// 1: «طب ليه؟ ما أنا هغسل اللوح بعدها… فين المشكلة؟»
shot(1, camMove([300, 560, 1.15], [280, 560, 1.25]), function (u, d, t) {
  var P = lerpPose(POSE.WASH, POSE.SHRUG, ease((u - 1.4) / 0.4)), x = 330;
  var s = kitchenB(t, { tap: 1, board: 0 }) + zizoAt2(x, P, { flip: true });
  var hb = [SINKX + 20, CT - 60]; if (u < 1.5) s += G(hb[0], hb[1], 1, R(-70, -8, 140, 16, PLAST, 2.4, 4), -20 + Math.sin(t * 6) * 6) + swarm(hb[0], hb[1], 120, 20, 5, 0.35, t, 1);
  for (var i = 0; i < 4; i++) { var p = (t * 1.5 + i / 4) % 1; s += op(1 - p, wdrop(SINKX + (i % 2 ? 1 : -1) * (14 + p * 30), CT - 40 + p * 50, 0.7)); }
  s += qMark(420, 300, (u - 1.5) / 0.4, t, 0.9) + tag("هغسله!", 200, 360, (u - 0.4) / 0.4, BLUE, 28);
  return s;
});
// 2: «الفرخة النيّة شايلة على جلدها ضيوف مش باينين للعين.»
shot(2, camMove([320, 600, 1.0], [300, 600, 1.08]), function (u, d, t) {
  var s = paper() + boardTop(300, 640, 1.25, { chick: 1, scr: 0 }, t);
  s += line(330, 600, 470, 400, INK, 2.4) + inset(470, 330, 130, R(-140, -140, 280, 280, CHK, 0) + (function () { var g = ""; for (var i = 0; i < 16; i++) g += circle(Math.sin(i * 12.98) * 110, Math.cos(i * 7.2) * 110, 4, CHKD, false, 0); return g; })() + swarm(0, 0, 220, 220, 10, 0.9, t, (u - 0.8) / 1.0), (u - 0.3) / 0.4);
  s += tag("مش باينين للعين", 260, 930, (u - 1.6) / 0.4, ORANGE, 28);
  return s;
});
// 3: «أشهرهم بكتيريا اسمها السالمونيلا، وواحدة تانية اسمها الكامبيلوباكتر.»
shot(3, camMove([320, 580, 1.0], [320, 580, 1.05]), function (u, d, t) {
  var s = paper(), k1 = (u - 0.6) / 0.4, k2 = (u - 2.6) / 0.4, inner = "";
  inner += op(pop(k1), salmo(-70, -40 + Math.sin(t * 2) * 10, 3.2 * clamp(pop(k1)), t, Math.sin(t) * 10));
  inner += op(pop(k2), campy(70, 80 + Math.cos(t * 2) * 10, 3 * clamp(pop(k2)), t, -20 + Math.sin(t) * 10));
  s += micro(320, 560, 230, inner, (u - 0.05) / 0.4);
  s += tag("السالمونيلا", 200, 260, k1 - 0.3, SALMO, 28) + tag("الكامبيلوباكتر", 420, 880, k2 - 0.3, CAMPY, 28);
  return s;
});
// 4: «ومنظمة الصحة العالمية بتقول إن الكامبيلوباكتر من أشهر أسباب الإسهال في العالم كله، وأغلبها جاي من الفراخ.»
shot(4, camMove([320, 600, 0.95], [320, 600, 1.02]), function (u, d, t) {
  var s = paper() + globe(320, 560, 210, t);
  [[-90, -60], [40, -100], [120, 30], [-40, 60], [80, 120], [-130, 20]].forEach(function (q, i) { var k = pop((u - 1.2 - i * 0.25) / 0.3), b = 1 + 0.25 * Math.sin(t * 6 + i); if (k > 0) s += circle(320 + q[0], 560 + q[1], 14 * k * b, BRED, false, 2) + op(0.4, circle(320 + q[0], 560 + q[1], 26 * k * b, BRED, false, 0)); });
  s += tag("منظمة الصحة العالمية", 320, 250, (u - 0.2) / 0.4, BLUE, 28) + tag("الإسهال", 470, 860, (u - 2.6) / 0.4, ORANGE, 30);
  var kc = pop((u - 4.4) / 0.4); if (kc > 0) s += G(140, 880, kc, card(-80, -60, 160, 120) + chickenTop(0, 0, 0.45)) + arrow(220, 860, 300, 760, ORANGE, 6, ease((u - 4.8) / 0.5));
  return s;
});
// 5: «وكفاية حوالي خمسمية بكتيرية بس منها عشان تتعب، يعني نقطة عصارة واحدة.»
shot(5, camMove([320, 560, 1.0], [320, 560, 1.06]), function (u, d, t) {
  var s = paper(), k = ease((u - 0.1) / 0.8), n = counter(u, 0.4, 2.6, 0, 500);
  s += dropS(320, 600, 7.5 * k, JUICE);
  if (k > 0.5) for (var i = 0; i < Math.min(24, Math.round(n / 20)); i++) s += bug(i, 320 + Math.sin(i * 12.9) * 90 + Math.sin(t + i) * 6, 660 + Math.cos(i * 7.2) * 70 + Math.cos(t * 1.3 + i) * 6, 0.45, t);
  s += numBox(ar(n), 320, 300, (u - 0.3) / 0.3, 40) + tag("نقطة واحدة", 320, 930, (u - 3.0) / 0.4, ORANGE, 30);
  return s;
});
// 6: «لما بتقطع الفرخة، العصارة دي بتدخل في خدوش اللوح وبتلزق في السكينة.»
shot(6, camMove([320, 600, 1.38], [320, 620, 1.45]), function (u, d, t) {
  var s = boardSec({ juice: ease((u - 0.4) / 1.6), film: 0.6 * ease(u / 0.6), gk: ease((u - 1.0) / 1.2), knife: ease((u - 2.0) / 0.8) }, t);
  for (var i = 0; i < 3; i++) { var p = (t * 0.9 + i / 3) % 1; s += op(1 - p, dropS(150 + i * 170, BT - 120 + p * 100, 0.6, JUICE)); }
  s += callT(263, BT + 40, 190, 900, "خدوش", OLIVE, (u - 1.0) / 0.6, 30) + callT(450, BT - 130, 470, 330, "السكينة", OLIVE, (u - 2.5) / 0.6, 30);
  return s;
});
// 7: «وبعدين تيجي تقطع الخيار والطماطم على نفس اللوح.»
shot(7, camMove([320, 600, 1.0], [320, 600, 1.06]), function (u, d, t) {
  var v = ease(u / 0.8), s = paper() + boardTop(320, 620, 1.25, { stain: 1, veg: v, germs: 0.6 }, t);
  var kx = 300 + Math.sin(t * 9) * 30, ky = 560 - Math.abs(Math.sin(t * 9)) * 40; s += knife(kx, ky, 1.0, -20);
  s += tag("نفس اللوح", 320, 300, (u - 1.2) / 0.4, ORANGE, 30);
  return s;
});
// 8: «البكتيريا بتنط على الخضار في ثانية.»
shot(8, camMove([320, 600, 1.42], [320, 600, 1.5]), function (u, d, t) {
  var s = boardSec({ juice: 1, film: 0.6, gk: 1, cuc: ease(u / 0.3), jump: ease((u - 0.3) / 1.0) }, t);
  s += callT(330, BT - 32, 330, 330, "الخيار", CUC, (u - 0.2) / 0.5, 30) + numBox("١ ثانية", 330, 890, (u - 0.6) / 0.3, 28);
  return s;
});
// 9: «الفرخة هتدخل النار وتوصل لخمسة وسبعين درجة، وكل البكتيريا اللي عليها تموت.»
shot(9, camMove([560, 600, 1.6], [580, 590, 1.75]), function (u, d, t) {
  var s = kitchenB(t, { fire: 1, pan: 1 }), v = counter(u, 0.6, 2.6, 20, 75), ck = ease((u - 0.6) / 2.4), dk = ease((u - 2.4) / 1.4);
  s += piece(PANX - 80, PANY - 30, 0.9, ck > 0.6) + piece(PANX - 30, PANY - 34, 0.9, ck > 0.6) + piece(PANX - 120, PANY - 34, 0.8, ck > 0.6);
  for (var i = 0; i < 4; i++) s += op(1 - dk, bug(i, PANX - 130 + i * 32, PANY - 60 - dk * 40 + Math.sin(t * 3 + i) * 3, 0.5, t));
  s += steam(PANX - 70, PANY - 50, t, 1, 4, 80);
  s += therm(PANX + 60, PANY - 120, 150, v * 2.2, ORANGE, 1) + pbub(PANX - 60, 430, (u - 0.5) / 0.4, card(-80, -36, 160, 72) + T(ar(v) + "°", 0, 16, 42, ORANGE, 900));
  return s;
});
// 10: «لكن السلطة؟ بتروح على بُقك نيّة من غير ما تشوف نار.»
shot(10, camMove([320, 540, 1.2], [300, 520, 1.3]), function (u, d, t) {
  var P0 = POSE.STAND, J = joints(P0), mouth = [J.C[0] + 13, J.C[1] + 7], bowl = [(BCX - 60 - ZX) / MS, (CT - 40 - ZHY) / MS];
  var k = 0.5 - 0.5 * Math.cos(clamp((u - 0.4) / 1.4) * Math.PI), tp = [lerp(bowl[0], mouth[0] + 4, k), lerp(bowl[1], mouth[1] + 4, k)];
  var P = reach(P0, tp), h = jw(ZX, ZHY, MS, P, "W1");
  var s = kitchenB(t, { board: 0 }) + G(BCX - 60, CT, 1, '<path d="M-70 -50 Q-60 0 0 0 Q60 0 70 -50 Z" fill="#e8e1d2" stroke="' + INK + '" stroke-width="2.6"/>' + cucS(-30, -56, 16) + tomS(10, -58, 18) + cucS(40, -54, 15));
  s += zizoAt2(ZX, P, { mouth: k > 0.8 ? 1 : 0 }) + line(h[0], h[1], h[0] + 26, h[1] - 18, "#9aa3a6", 4) + tomS(h[0] + 30, h[1] - 22, 10) + bug(0, h[0] + 32, h[1] - 38, 0.4, t);
  s += tag("نيّة", 470, 330, (u - 0.8) / 0.4, ORANGE, 30) + noFire(500, 470, (u - 1.8) / 0.4);
  return s;
});
// 11: «وعلى حرارة المطبخ، البكتيريا بتتضاعف كل عشرين دقيقة.»
function divideAt(n, u, t) { var g = "", gen = Math.min(4, Math.floor(u / 0.7)), fr = clamp((u - gen * 0.7) / 0.35), m = Math.pow(2, gen); for (var i = 0; i < m; i++) { var a = i * 2.39996, r = 24 * Math.sqrt(i), x = Math.cos(a) * r, y = Math.sin(a) * r; g += salmo(x, y, 0.9, t, i * 40); } if (gen < 4 && fr < 1) {} return g; }
shot(11, camMove([320, 580, 1.0], [320, 580, 1.05]), function (u, d, t) {
  var s = paper() + micro(320, 640, 200, divideAt(0, u - 0.3, t), (u - 0.05) / 0.4);
  s += wallClock(320, 300, 70, t, 6) + tag("كل ٢٠ دقيقة", 320, 410, (u - 1.4) / 0.4, ORANGE, 28);
  var gen = Math.min(4, Math.floor(Math.max(0, u - 0.3) / 0.7)); s += numBox("× " + ar(Math.pow(2, gen)), 520, 860, 1, 26);
  return s;
});
// 12: «يعني بكتيرية واحدة بعد سبع ساعات ممكن تبقى أكتر من مليون.»
shot(12, camMove([320, 600, 1.0], [320, 600, 1.05]), function (u, d, t) {
  var n = Math.round(lerp(1, 160, ease((u - 0.3) / 2.6))), inner = "";
  for (var i = 0; i < n; i++) { var a = i * 2.39996, r = 15 * Math.sqrt(i); inner += salmo(Math.cos(a) * r + Math.sin(t + i) * 2, Math.sin(a) * r, 0.5, t, i * 40); }
  var c = Math.round(lerp(1, 1048576, Math.pow(ease((u - 0.3) / 2.6), 3)));
  var s = paper() + micro(320, 640, 200, inner, 1) + wallClock(150, 300, 60, t, 30) + tag("٧ ساعات", 150, 400, (u - 0.6) / 0.4, BLUE, 26);
  s += numBox(ar(c), 420, 300, 1, 30) + tag("+ مليون", 320, 920, (u - 2.6) / 0.4, ORANGE, 30);
  return s;
});
// 13: «وبعدها بكام ساعة يبدأ المغص والإسهال والسخونية والترجيع.»
shot(13, camMove([300, 560, 1.15], [300, 560, 1.22]), function (u, d, t) {
  var P = reach(POSE.BELLY, [10, -26]), s = kitchenB(t, { board: 0 }) + zizoAt2(ZX, P, { pale: true, mouth: 1 });
  var b = jw(ZX, ZHY, MS, P, "W1"); s += op(0.6 + 0.3 * Math.sin(t * 6), '<circle cx="' + f(b[0] - 10) + '" cy="' + f(b[1] + 10) + '" r="60" fill="url(#glowO)"/>');
  var hd = jw(ZX, ZHY, MS, P, "C"); for (var i = 0; i < 3; i++) { var p = (t * 0.8 + i / 3) % 1; s += op(1 - p, wdrop(hd[0] + 40 + i * 10, hd[1] - 10 + p * 40, 0.6)); }
  ["المغص", "الإسهال", "السخونية", "الترجيع"].forEach(function (w, i) { s += tag(w, 460, 300 + i * 105, (u - 0.6 - i * 0.55) / 0.35, i % 2 ? BRED : ORANGE, 26); });
  return s;
});
// 14: «وغسيل اللوح بمية ساقعة بس مش بيوصل للبكتيريا اللي مستخبية في الخدوش.»
shot(14, camMove([320, 620, 1.38], [320, 630, 1.45]), function (u, d, t) {
  var s = boardSec({ juice: 0.35, gk: 1, alive: 1, water: ease((u - 0.2) / 0.5) }, t);
  s += callT(377, BT + SD - 10, 430, 900, "مستخبية", ORANGE, (u - 1.6) / 0.6, 30) + tag("مية ساقعة", 330, 330, (u - 0.4) / 0.4, BLUE, 28) + snow(170, 330, 1.4);
  s += ring(263, BT + SD - 20, 46, t, ease((u - 2.0) / 0.6));
  return s;
});
// 15: «والأوحش إنك تغسل الفرخة نفسها في الحوض، المية بتطرطش البكتيريا لحد نص متر حواليك.»
shot(15, camMove([200, 560, 1.4], [180, 580, 1.25]), function (u, d, t) {
  var s = kitchenB(t, { tap: 1, board: 0 }) + chickenSide(SINKX, CT + 14, 0.8);
  s += G(SINKX + 230, CT, 1, R(-18, -60, 36, 60, "#dfe8ec", 2.4, 4) + R(30, -48, 30, 48, "#f1e1c0", 2.4, 4));
  var sp = ease((u - 0.8) / 1.4);
  for (var i = 0; i < 14; i++) { var a = -Math.PI + (i / 13) * Math.PI, p = clamp(sp * 1.2 - (i % 4) * 0.08), rr = 40 + p * 190; var x = SINKX + Math.cos(a) * rr, y = CT - 20 + Math.sin(a) * rr * 0.75 + p * p * 60; if (p > 0) s += wdrop(x, y, 0.6) + (i % 3 === 0 ? bug(i, x + 10, y - 12, 0.35, t) : ""); }
  s += op(ease((u - 2.0) / 0.5), '<ellipse cx="' + SINKX + '" cy="' + (CT - 20) + '" rx="230" ry="170" fill="none" stroke="' + ORANGE + '" stroke-width="3" stroke-dasharray="10 8"/>');
  s += ruler(SINKX, SINKX + 230, CT - 230, "٥٠ سم", ease((u - 2.6) / 0.6), ORANGE);
  return s;
});
// 16: «الحل سهل: لوح للفراخ واللحمة، ولوح تاني للخضار.»
shot(16, camMove([320, 600, 1.0], [320, 600, 1.04]), function (u, d, t) {
  var k1 = pop((u - 0.6) / 0.4), k2 = pop((u - 1.8) / 0.4), s = paper();
  if (k1 > 0) s += boardTop(320 - (1 - k1) * 300, 410, 0.95, { edge: BRED, chick: 1, scr: 0 }, t);
  if (k2 > 0) s += boardTop(320 + (1 - k2) * 300, 790, 0.95, { edge: BGRN, veg: 1, scr: 0 }, t);
  s += check(560, 620, (u - 2.4) / 0.4);
  return s;
});
// 17: «وفي المطاعم بيستخدموا ألوان، الأحمر للحمة النيّة والأخضر للخضار.»
shot(17, camMove([320, 600, 1.0], [320, 600, 1.04]), function (u, d, t) {
  var s = paper() + R(40, 290, 560, 18, STEELC, 2.4, 9), C = [[BRED, "لحمة نيّة"], [BGRN, "خضار"], [BBLU, "سمك"], [BYEL, "مطبوخ"]];
  C.forEach(function (c, i) { var x = 110 + i * 140, sw = Math.sin(t * 2.2 + i * 1.3) * 5, k = pop((u - 0.2 - i * 0.2) / 0.4); if (k <= 0) return; s += line(x, 300, x, 340, INK, 3) + G(x, 340, 1, R(-55, 0, 110, 220, c[0], 2.6, 14) + '<rect x="-55" y="0" width="110" height="220" rx="14" fill="url(#hatch)" opacity=".25"/>' + circle(0, 26, 10, PAPER, false, 2.2), sw) + T(c[1], x, 620, 26, i < 2 ? INK : GREY, 900); });
  s += ring(110, 450, 90, t, ease((u - 1.8) / 0.6)) + ring(250, 450, 90, t, ease((u - 2.8) / 0.6));
  s += chickenTop(110, 800, 0.6) + cucumber(250, 800, 0.6, -20) + tomato(270, 760, 20);
  return s;
});
// 18: «ولو معاك لوح واحد بس، قطّع الخضار الأول وبعدين الفراخ.»
shot(18, camMove([320, 600, 1.0], [320, 600, 1.04]), function (u, d, t) {
  var vIn = ease(u / 0.5), vOut = ease((u - 1.6) / 0.5), cIn = ease((u - 2.0) / 0.5), s = paper();
  var g = boardTop(320, 640, 1.2, { scr: 0 }, t); s += g;
  if (vOut < 1) s += G(320 - vOut * 500, 640, 1.2, op(vIn, vegItems()));
  if (cIn > 0) s += G(320 + (1 - cIn) * 500, 640, 1.2, chickenTop(-10, 0, 0.95));
  s += callout("1", 120, 400, (u - 0.3) / 0.4) + callout("2", 520, 400, (u - 2.2) / 0.4);
  s += tag("الخضار الأول", 200, 900, (u - 0.6) / 0.4, BGRN, 26) + tag("بعدين الفراخ", 450, 960, (u - 2.4) / 0.4, BRED, 26);
  return s;
});
// 19: «وبعدها اغسل اللوح والسكينة وإيدك بمية سخنة وصابون.»
shot(19, camMove([160, 560, 1.55], [150, 560, 1.65]), function (u, d, t) {
  var s = kitchenB(t, { tap: 1, board: 0 }) + G(SINKX + 30, CT - 30, 1, R(-90, -8, 180, 16, PLAST, 2.4, 4), -14) + knife(SINKX - 20, CT - 70, 0.6, 10);
  s += steam(SINKX, CT - 110, t, 1, 4, 90, "#b8c2c6");
  for (var i = 0; i < 10; i++) { var p = (t * 0.5 + i / 10) % 1; s += op(Math.sin(p * 3.14), circle(SINKX - 80 + (i * 37) % 180, CT - 30 - p * 120, 8 + (i % 3) * 4, "#f4fbfd", false, 1.6)); }
  s += tag("مية سخنة", 90, 380, (u - 1.4) / 0.4, ORANGE, 26) + tag("وصابون", 230, 440, (u - 2.0) / 0.4, BLUE, 26);
  return s;
});
// 20: «وفي التسعينات، عالم أمريكي اسمه دين كليفر حب يثبت إن اللوح البلاستيك أنضف من الخشب.»
shot(20, camMove([320, 600, 1.0], [330, 600, 1.08]), function (u, d, t) {
  var s = paper() + R(-100, -100, 840, 1300, SEPIA, 0) + '<rect x="-100" y="-100" width="840" height="1300" fill="url(#hatch)" opacity=".2"/>';
  s += R(320, 640, 300, 24, WOOD, 2.4, 4) + R(340, 664, 16, 260, WOOD, 2) + R(584, 664, 16, 260, WOOD, 2) + line(-100, 924, 740, 924, INK, 3);
  s += G(560, 640, 1, R(-30, -16, 60, 16, "#6b5a45", 2) + R(-8, -110, 16, 96, "#8a7a62", 2) + R(-26, -140, 34, 40, "#6b5a45", 2, 4) + R(-40, -60, 30, 8, "#6b5a45", 1.6));
  s += G(430, 640, 1, R(-60, -170, 120, 170, PLAST, 2.6, 12) + circle(0, -150, 9, SEPIA, false, 2)) + T("بلاستيك", 430, 600, 24, INK, 900);
  var P = { tr: -90, th1: 94, sh1: 90, th2: 84, sh2: 90, ua1: 30, fa1: -40, ua2: 50, fa2: -30, hd: 0 }, X = 170, Y = 924 - 90 * 2.2 - 4;
  s += person(X, Y, 2.2, P, { who: "dr3", coat: true });
  var h1 = jw(X, Y, 2.2, P, "W1"); s += G(h1[0] + 30, h1[1] - 50, 1, R(-55, -90, 110, 160, WOODC, 2.6, 12) + '<rect x="-55" y="-90" width="110" height="160" rx="12" fill="url(#hatch)" opacity=".3"/>' + T("خشب", 0, 0, 24, INK, 900), 6);
  s += tag("التسعينات", 330, 290, (u - 0.2) / 0.4, BLUE, 28) + tag("دين كليفر", 170, 990, (u - 1.5) / 0.4, ORANGE, 28);
  s += qMark(470, 420, (u - 3.6) / 0.4, t, 0.6);
  return s;
});
// 21: «لقى العكس، البكتيريا على الخشب اختفت في دقايق، لأن الخشب سحبها جوه مسامه وماتت.»
shot(21, camMove([320, 640, 1.35], [320, 660, 1.4]), function (u, d, t) {
  var pl = ease((u - 1.6) / 3.0), s = boardSec({ mat: "wood", surf: 1, pores: ease((u - 1.0) / 0.6), pull: pl }, t);
  s += tag("الخشب", 180, 320, (u - 0.3) / 0.4, WOODD, 28) + wallClock(470, 340, 50, t, 4) + tag("دقايق", 470, 430, (u - 1.4) / 0.4, ORANGE, 26);
  s += callT(320, BT + 120, 320, 900, "مسامه", OLIVE, (u - 2.4) / 0.6, 30) + check(500, 900, (u - 4.6) / 0.4);
  return s;
});
// 22: «أما البلاستيك المخدوش، فالبكتيريا فضلت عايشة في خدوشه لحد الصبح.»
shot(22, camMove([320, 620, 1.35], [320, 610, 1.42]), function (u, d, t) {
  var s = boardSec({ gk: 1, alive: 1, juice: 0.2 }, t), day = ease((u - 1.4) / 1.6);
  var sky = day < 0.5 ? "#2c3550" : "#bfe0f0"; s += card(370, 270, 160, 130, sky) + line(450, 270, 450, 400, INK, 3) + line(370, 335, 530, 335, INK, 3);
  s += day < 0.5 ? circle(410, 305, 16, "#f3ecd0", false, 2) : sunS(490, 305, 20, t);
  s += tag("البلاستيك", 200, 330, (u - 0.2) / 0.4, GREY, 28) + tag("لحد الصبح", 400, 900, (u - 2.4) / 0.4, ORANGE, 28);
  SCR.forEach(function (x, i) { s += ring(x, BT + SD - 30, 40, t, ease((u - 0.8 - i * 0.2) / 0.5)); });
  return s;
});
