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
  else if (o.who === "sq") {   // الراجل الجديد: شعر بني مموّج مرجوع لورا بقُصّة لفوق، ودقن كاملة قصيرة
    g += '<path d="M-11.5 1 C-14 -8 -10 -16 -2 -18.5 C3 -20.5 9 -20 12.5 -16.5 C15 -14 15 -11 13.5 -9.5 C11 -12 7 -12.5 3 -11.5 C0 -10.5 -2.5 -9 -4.5 -6 C-6 -3 -8 0 -11.5 1 Z" fill="#5a3a24" stroke="' + INK + '" stroke-width="1.2" stroke-linejoin="round"/>';
    g += '<path d="M-8 -12 q5 -5 12 -5 M-9 -7 q5 -5 13 -6" stroke="#7a5236" stroke-width="1" fill="none" stroke-linecap="round"/>';
    g += '<path d="M-1.5 6 C-1 10 2 13.6 6.5 13.8 C10 13.9 12.8 11.5 13.6 8.6 L13.6 5.6 C12.2 7.6 10 8.4 8 8.2 C5.6 8 4 6.5 2.5 5.6 C1 6.4 0 6.4 -1.5 6 Z" fill="#3b2618" stroke="' + INK + '" stroke-width=".8"/>';
    g += '<path d="M9.8 5.2 C11 4.1 13 4.2 14.2 5.4 C13.2 6.3 11.4 6.4 9.8 5.2 Z" fill="#3b2618"/>';
  }
  else if (o.who === "old") {   // راجل كبير: شعر أبيض خفيف وشنب أبيض
    g += '<path d="M-11 2 C-13 -4 -12 -9 -9 -12 C-6 -9 -4 -7 -1 -7 L-3 -11 C1 -9 3 -10 4 -12 C1 -15 -6 -15 -9 -12" fill="#e9e4da" stroke="' + INK + '" stroke-width="1.1"/>';
    g += '<path d="M9.4 5 C11 3.4 13.6 3.6 14.8 5.6 C13.6 6.8 11.2 6.8 9.4 5 Z" fill="#f2efe8" stroke="' + INK + '" stroke-width=".7"/><path d="M6 -6.6 q3 -1.4 6.5 -0.4" stroke="#d8d2c6" stroke-width="1.8" fill="none" stroke-linecap="round"/>';
    g += '<path d="M2 -8 q3 1 6 0 M3 2 q2 2 4 1" stroke="' + INK + '" stroke-width=".6" fill="none" opacity=".5"/>';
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
  if (o.who === "sq") { if (!o.coat) { sh = "#7b5c8e"; shD = "#634a74"; } pa = "#3f4b5e"; paD = "#323c4c"; o.belt = 0; o.collar = 1; }
  if (o.who === "old") { sh = "#9a7a52"; shD = "#7f6342"; pa = "#6d6a62"; paD = "#57544d"; o.belt = 0; }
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
// ══════════════ فيديو «ليه الخصيتين بتنكمش في الميه الساقعة؟» ══════════════
// العالم 640×1045 والنص (320, 522). الرسمة المشتركة: قطاع أمامي قريب للكيس من جوه، sac(t, o).
// o.c: من -1 (حر، نازل ومفرود) لـ0 (عادي) لـ1 (ساقعة، مشدود لفوق ومكرمش). حجم الخصية ثابت في كل الحالات.
var FY = 930, MS = 2.7;
var RED = "#d9483e", COLD = "#4f8fc4", COLDL = "#bfe0f2", SKX = "#f0cdb4", SKXD = "#d9a184", CAV = "#fbe9dc", DART = "#c9574a", CREM = "#a8623a", TESC = "#f7e3c8", TESL = "#d9b48c", EPIC = "#e0a06a",
    VEINB = "#4f7fbf", ARTR = "#d9483e", NERV = "#e0a92c", TILEA = "#dcebee", TILEB = "#bcd3d8", SHORTC = "#e08a3c", SHORTD = "#c06f28", SKM = "#e6b08a", SKMD = "#d0946c", GRN = "#5f8f3f";

// ══ الراجل الجديد بشورت بحر: وشه لليمين، (x, y) = الحوض ══ o: shake, eyes, mouth, wet, flip, towel
function dude(x, y, s, P, t, o) {
  o = o || {}; var J = joints(P), g = "", ax = dir(P.tr), fw = dir(P.tr + 90), A = function (u, v) { return [ax[0] * u + fw[0] * v, ax[1] * u + fw[1] * v]; };
  var foot = function (p, a) { return G(p[0], p[1], 1, '<path d="M-6 -5 C0 -8 6 -5 13 -1 C20 0 23 2 22 5 L-6 5 C-9 2 -8 -3 -6 -5 Z" fill="' + SKM + '" stroke="' + INK + '" stroke-width="1.5"/><path d="M17 1 v3 M20 2 v2" stroke="' + INK + '" stroke-width=".7"/>', a - 90); };
  var shortL = function (K, col) { var e = lp([0, 0], K, 0.86); return '<path d="' + taperPath([0, 0], e, 25, 23) + '" fill="' + col + '" stroke="' + INK + '" stroke-width="1.8" stroke-linejoin="round"/><path d="' + taperPath(lp([0, 0], K, 0.7), lp([0, 0], K, 0.76), 23, 23) + '" fill="#fff" opacity=".85"/>'; };
  g += limb2(J.S, J.E2, J.W2, 10, 8, 6.5, SKMD) + handR(J.W2, P.fa2, SKMD);
  g += limb2(J.H, J.K2, J.A2, 18, 12.5, 8.5, SKMD) + foot(J.A2, P.sh2) + shortL(J.K2, SHORTD);
  var tp = [[0, -12], [12, -11.5], [24, -9.5], [40, -13], [52, -13.5], [60, -10], [63, 9], [55, 14], [44, 15], [30, 11.5], [16, 11], [4, 12], [-3, 8]].map(function (q) { return A(q[0], q[1]); }), d = smoothP(tp.concat([tp[0]])) + " Z";
  g += '<path d="' + d + '" fill="' + SKM + '" stroke="' + INK + '" stroke-width="2"/><path d="' + d + '" fill="url(#hatch)" opacity=".25"/>';
  var q1 = A(44, 13), q2 = A(40, 5), q3 = A(30, 10), q4 = A(29, 6), q5 = A(21, 10), q6 = A(20, 6);
  g += '<path d="M' + f(q1[0]) + ' ' + f(q1[1]) + ' Q' + f(A(38, 10)[0]) + ' ' + f(A(38, 10)[1]) + ' ' + f(q2[0]) + ' ' + f(q2[1]) + ' M' + f(q3[0]) + ' ' + f(q3[1]) + ' L' + f(q4[0]) + ' ' + f(q4[1]) + ' M' + f(q5[0]) + ' ' + f(q5[1]) + ' L' + f(q6[0]) + ' ' + f(q6[1]) + '" stroke="' + INK + '" stroke-width="1" fill="none" opacity=".5"/>';
  g += '<path d="' + taperPath(A(60, 1), add(J.N, P.tr, 2), 11, 9.5) + '" fill="' + SKM + '" stroke="' + INK + '" stroke-width="1.5"/>';
  g += G(J.C[0], J.C[1], 1, dudeHead(o), P.tr + 90 + P.hd);
  g += limb2(J.H, J.K1, J.A1, 19, 13, 9, SKM) + foot(J.A1, P.sh1) + shortL(J.K1, SHORTC);
  g += '<path d="' + smoothP([A(9, -12.5), A(0, -13), A(-6, -10), A(-7, 9), A(0, 13), A(9, 12)]) + ' Z" fill="' + SHORTC + '" stroke="' + INK + '" stroke-width="1.8"/>' + line(A(8, 9)[0], A(8, 9)[1], A(1, 11)[0], A(1, 11)[1], "#fff", 1.6);
  if (o.towel) g += '<path d="' + smoothP([A(66, -8), A(62, 12), A(36, 16), A(34, 7), A(54, 4), A(56, -4), A(30, -10), A(32, -18), A(60, -15)]) + ' Z" fill="#7fb0a8" stroke="' + INK + '" stroke-width="1.7"/>';
  g += limb2(J.S, J.E1, J.W1, 10.5, 8.5, 7, SKM) + handR(J.W1, P.fa1, SKM);
  if (o.wet) for (var i = 0; i < 6; i++) { var p = wrap(t * 0.7 + i / 6, 0, 1); g += op(1 - p, dropS(-9 + hash(i) * 20, -52 + hash(i + 4) * 22 + p * 14, 0.1, COLDL)); }
  var sx = o.shake ? Math.sin(t * 55) * 1.1 * o.shake : 0;
  return '<g transform="translate(' + f(x + sx * s) + ' ' + f(y) + ') scale(' + f(s * (o.flip ? -1 : 1)) + ' ' + f(s) + ')">' + g + '</g>';
}
function dudeHead(o) {   // شعر أسود مموّج مفروق على جنب، سوالف وذقن خفيفة
  var g = '<path d="M-10 -7 C-9 -14 -2 -17 4 -16 C10 -15 13 -10 13 -4 L13.5 -1 L16.4 3 L13.5 4 L13.5 6 C13 7 12.5 8 13 9 C12 11 10 13 6 13 C3 13 1 12 -1 10 C-4 10 -8 8 -10 4 C-12 0 -11 -4 -10 -7 Z" fill="' + SKM + '" stroke="' + INK + '" stroke-width="1.5" stroke-linejoin="round"/>';
  g += '<path d="M-1 7 C1 11 5 12.6 8 12.4 C11 12 12.6 10.6 12.8 9 C10 10 5 9.6 1.6 5 Z" fill="#241c18" opacity=".32"/>';
  g += '<path d="M-3 -2 C-1 -4 2 -3 2 0 C2 3 0 5 -2 4 C-3 3 -4 1 -3 -2 Z" fill="' + SKM + '" stroke="' + INK + '" stroke-width="1.1"/>';
  g += '<path d="M-11 3 C-14 -4 -13 -13 -7 -17 C-3 -21 2 -19 4 -19.5 C10 -21 15 -17 15 -12 C15 -9 13 -8 12 -9 C9 -8 6 -9 3 -11 C2 -8 1 -7 0.6 -3.6 C-1 -4.6 -3 -4 -4 -2 C-5 1 -8 4 -11 3 Z" fill="#241c18" stroke="' + INK + '" stroke-width="1.2" stroke-linejoin="round"/><path d="M-9 -9 q5 -6 11 -6 M4 -13 q4 -3 8 -1" stroke="#54433a" stroke-width="1.1" fill="none"/>';
  g += o.eyes === 0 ? '<path d="M6.4 -3.4 l4.6 1 l-4.6 1.2" stroke="' + INK + '" stroke-width="1.1" fill="none"/>' : '<path d="M6.3 -3.2 q2.6 -2 5.2 0 q-2.4 1.8 -5.2 0 Z" fill="#fff" stroke="' + INK + '" stroke-width=".9"/>' + circle(9.6, -3.1, 1.3, "#2a1c14", false, 0);
  g += '<path d="M5.6 -6.8 q3.4 ' + (o.sad ? "-2.4 7 1" : "-1.6 7 -.2") + '" stroke="#241c18" stroke-width="1.6" fill="none" stroke-linecap="round"/>';
  g += o.mouth === "o" ? E(11, 7.4, 1.8, 2.1, "#6a2a26", 0.9) : o.mouth === "smile" ? '<path d="M8 6 q3 3.4 5.4 0.2 Z" fill="#fff" stroke="' + INK + '" stroke-width="1"/>' : o.mouth === "teeth" ? R(8.6, 5.6, 4.8, 2.6, "#fff", 0.9, 0.6) + line(11, 5.6, 11, 8.2, INK, 0.6) : '<path d="M9.8 7 q2 0.4 3.6 -0.2" stroke="' + INK + '" stroke-width="1.1" fill="none"/>';
  return g;
}
var HIPY = FY - 95 * MS + 0;
var P_STAND = POSE.STAND, P_FLINCH = { tr: -84, th1: 74, sh1: 104, th2: 88, sh2: 100, ua1: 40, fa1: -100, ua2: 50, fa2: -115, hd: 8 },
    P_THINK = { tr: -90, th1: 92, sh1: 90, th2: 86, sh2: 90, ua1: 72, fa1: -72, ua2: 80, fa2: 10, hd: 6 }, P_PROUD = { tr: -93, th1: 80, sh1: 88, th2: 100, sh2: 94, ua1: 130, fa1: 25, ua2: -10, fa2: -100, hd: -3 },
    P_PAIN = { tr: -48, th1: 70, sh1: 104, th2: 82, sh2: 106, ua1: 100, fa1: 128, ua2: 92, fa2: 122, hd: 16 }, P_HOT = { tr: -92, th1: 88, sh1: 90, th2: 94, sh2: 92, ua1: -40, fa1: -128, ua2: 95, fa2: 88, hd: -4 };

// ══ أدوات صغيرة ══
function flake(x, y, s, rot) { var g = ""; for (var i = 0; i < 6; i++) g += '<g transform="rotate(' + i * 60 + ')">' + line(0, 0, 0, -30, COLD, 4) + line(0, -20, -8, -28, COLD, 3) + line(0, -20, 8, -28, COLD, 3) + '</g>'; return G(x, y, s, g, rot); }
function therm(x, y, h, v, col) { var g = R(-15, -h, 30, h + 10, "#fff", 2.6, 15) + circle(0, 20, 27, col, false, 2.6) + R(-7, -h * v, 14, h * v + 10, col, 0, 6); for (var i = 1; i < 7; i++) g += line(15, -h * i / 7, i % 2 ? 23 : 29, -h * i / 7, INK, 2); return G(x, y, 1, g); }
function heatW(x, y, t, k, col, n, sp) { var s = ""; n = n || 3; for (var i = 0; i < n; i++) { var p = wrap(t * 0.55 + i / n, 0, 1); s += op(k * Math.sin(p * Math.PI), '<path d="M' + f(x + (i - (n - 1) / 2) * (sp || 40)) + ' ' + f(y + p * 90) + ' q12 14 0 28 q-12 14 0 28" stroke="' + (col || ORANGE) + '" stroke-width="6" fill="none" stroke-linecap="round"/>'); } return s; }
function sperm(x, y, s, a, t, i) { var w = 7 * Math.sin(t * 13 + i); return G(x, y, s, '<path d="M-8 0 q-9 ' + f(w) + ' -18 0 q-9 ' + f(-w) + ' -18 0" stroke="' + INK + '" stroke-width="2.4" fill="none" stroke-linecap="round"/>' + E(0, 0, 11, 7.5, "#fffdf6", 2) , a); }
function watch(x, y, s, p, t) { return G(x, y, s, R(-9, -74, 18, 16, "#8f949b", 2.2, 3) + circle(0, 0, 60, "#fbf8ee", false, 4) + (p > 0.002 ? '<path d="M0 0 L0 -50 A50 50 0 ' + (p > 0.5 ? 1 : 0) + ' 1 ' + f(50 * Math.sin(p * 6.283)) + ' ' + f(-50 * Math.cos(p * 6.283)) + ' Z" fill="' + ORANGE + '" opacity=".35"/>' : "") + line(0, 0, 44 * Math.sin(p * 6.283), -44 * Math.cos(p * 6.283), INK, 4) + circle(0, 0, 5, INK, false, 0)); }
function winC(x, y, r, k, inner) { k = pop(k); if (k <= 0) return ""; var id = "wc" + (++CLIPN); return G(x, y, k, circle(6, 7, r, INK, false, 0) + '<clipPath id="' + id + '"><circle r="' + r + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g><circle r="' + r + '" fill="none" stroke="' + INK + '" stroke-width="4"/>'); }

// ══ خصية: مقطع بفصوص، والبربخ على الجنب (side = -1 شمال الشاشة) ══
function tst(x, y, s, side, o) {
  o = o || {}; var g = "";
  if (o.glow) g += op(o.glow, '<ellipse rx="66" ry="80" fill="url(#glowO)"/>');
  g += shape("M" + side * 8 + " -52 C" + side * 44 + " -56 " + side * 54 + " -14 " + side * 43 + " 28 C" + side * 38 + " 50 " + side * 20 + " 54 " + side * 10 + " 46 Z", EPIC, true, 2.4);
  g += E(0, 0, 35, 47, o.fill || TESC, 2.8);
  for (var i = -2; i <= 2; i++) g += '<path d="M' + side * 26 + ' ' + i * 4 + ' Q' + -side * 4 + ' ' + i * 15 + ' ' + -side * (30 - Math.abs(i) * 6) + ' ' + i * 17 + '" stroke="' + TESL + '" stroke-width="2" fill="none"/>';
  g += '<ellipse rx="35" ry="47" fill="url(#hatch)" opacity=".28"/>';
  return G(x, y, s, g);
}

// ══ الرسمة المشتركة ══ مقاسات الكيس حسب c
function sacG(c) { var cold = Math.max(0, c), hot = Math.max(0, -c); return { w: 142 - 14 * cold + 2 * hot, H: 372 - 136 * cold + 84 * hot, ty: 706 - 128 * cold + 88 * hot, dx: 60 - 2 * cold, wr: 5 * cold + 1.6 * (1 - cold) * (1 - hot), dw: 9 + 11 * cold - 3 * hot, sk: 9 + 5 * cold - 2 * hot }; }
var YT = 470;
function sacPath(w, H, wr) { var P = [], N = 130; for (var i = 0; i <= N; i++) { var a = Math.PI * i / N, ca = Math.cos(a), sa = Math.sin(a), y = H * Math.pow(sa, 0.8), x = -w * (ca < 0 ? -1 : 1) * Math.pow(Math.abs(ca), 0.6) * (0.8 + 0.27 * Math.sin(Math.min(1, y / H * 1.5) * 1.57)), r = 1 + wr / 110 * Math.sin(a * 36) * Math.min(1, sa * 3); P.push([320 + x * r, YT + y * (1 + (r - 1) * 0.5)]); } return poly(P); }
// o: c, dart (إضاءة العضلة الرفيعة), crem (إضاءة العضلة الرافعة), warm (دفا الجسم), nerve 0..1, drops, bone, heat (حرارة خارجة)
function sac(t, o) {
  o = o || {}; var c = o.c || 0, g = sacG(c), s = o.bg || paper(), i;
  // الجسم: بطن من تحت وفخدين
  var body = "M70 -120 C64 120 30 260 26 420 C20 640 40 860 60 1300 L196 1300 C188 1000 182 800 172 640 C168 550 190 480 236 464 L404 464 C450 480 472 550 468 640 C458 800 452 1000 444 1300 L580 1300 C600 860 620 640 614 420 C610 260 576 120 570 -120 Z";
  s += shape(body, SKX, false, 3) + '<path d="' + body + '" fill="url(#hatch)" opacity=".16"/>';
  s += op(o.warm == null ? 0.35 : o.warm, clipD(body, '<ellipse cx="320" cy="' + f(270) + '" rx="' + f(300 + 10 * Math.sin(t * 3)) + '" ry="290" fill="url(#glowO)"/>'));
  // عضم الحوض والعانة
  var hip = "M96 190 C70 250 92 330 170 372 L292 420 C308 424 312 404 304 392 L236 350 C196 330 176 290 172 240 C166 196 116 160 96 190 Z";
  s += op(o.bone == null ? 0.85 : o.bone, shape(hip, BONE, true, 2.2) + '<g transform="translate(640 0) scale(-1 1)">' + shape(hip, BONE, true, 2.2) + '</g>' + R(306, 388, 28, 40, "#cfe0e6", 2, 8));
  if (o.nerve != null) {   // حبل شوكي وأعصاب
    for (i = 0; i < 5; i++) s += R(294, 96 + i * 48, 52, 38, BONE, 2.2, 9);
    s += '<path d="M320 60 V340" stroke="' + NERV + '" stroke-width="9" opacity=".9"/>';
  }
  // الكيس: جلد ثم عضلة رفيعة ثم الفراغ
  var dO = sacPath(g.w, g.H, g.wr), dD = sacPath(g.w - g.sk, g.H - g.sk, g.wr * 0.9), dI = sacPath(g.w - g.sk - g.dw, g.H - g.sk - g.dw, g.wr * 0.5);
  s += '<path d="' + dO + '" fill="' + SKXD + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>';
  if (o.dart) s += op(o.dart * (0.6 + 0.35 * Math.sin(t * 6)), '<path d="' + dD + '" fill="none" stroke="#ffb27a" stroke-width="15"/>');
  s += '<path d="' + dD + '" fill="' + DART + '" stroke="' + INK + '" stroke-width="1.6"/><path d="' + dI + '" fill="' + CAV + '" stroke="' + INK + '" stroke-width="1.6"/>';
  s += line(320, YT + 6, 320, YT + g.H - g.sk - g.dw, DART, 4);
  s += '<path d="M' + (320 - g.w * 0.8 + 2) + ' ' + YT + ' H' + (320 + g.w * 0.8 - 2) + '" stroke="' + SKX + '" stroke-width="9"/>';
  // الحبل المنوي: العضلة الرافعة حواليه شريان ووريد
  [-1, 1].forEach(function (sd) {
    var tx = 320 + sd * g.dx, top = g.ty - 58, C = [[320 + sd * 186, 262], [320 + sd * 150, 350], [320 + sd * 92, 432], [320 + sd * 66, lerp(446, top, 0.45)], [tx, top + 6]];
    var cw = 26 + 9 * Math.max(0, c);
    if (o.crem) s += op(o.crem * (0.6 + 0.35 * Math.sin(t * 6)), '<path d="' + smooth(C) + '" stroke="#ffb27a" stroke-width="' + f(cw + 24) + '" fill="none" stroke-linecap="round"/>');
    s += tube(C, cw, CREM);
    for (i = 1; i < 12; i++) { var q = along(C, i / 12); s += '<path d="M' + f(q[0] - cw * 0.42) + ' ' + f(q[1] - 3) + ' q' + f(cw * 0.42) + ' 9 ' + f(cw * 0.84) + ' 0" stroke="#7d4526" stroke-width="2" fill="none"/>'; }
    s += tube(C.map(function (q) { return [q[0] - 5, q[1]]; }), 4, ARTR) + tube(C.map(function (q) { return [q[0] + 5, q[1]]; }), 5, VEINB);
    // حمالة من العضلة نازلة حوالين الخصية
    s += '<path d="M' + f(tx - 14) + ' ' + f(top) + ' C' + f(tx - 66) + ' ' + f(top + 24) + ' ' + f(tx - 58) + ' ' + f(g.ty + 58) + ' ' + f(tx) + ' ' + f(g.ty + 62) + ' C' + f(tx + 58) + ' ' + f(g.ty + 58) + ' ' + f(tx + 66) + ' ' + f(top + 24) + ' ' + f(tx + 14) + ' ' + f(top) + '" stroke="' + CREM + '" stroke-width="' + f(4 + 2 * Math.max(0, c)) + '" fill="none" opacity=".75"/>';
    s += tst(tx, g.ty, 1.04, sd, { glow: o.tglow });
  });
  if (o.nerve != null) {
    var NP = [[320, 336], [262, 372], [212, 440], [320 - g.w + 6, YT + 70], [320 - g.w + 14, YT + g.H * 0.6]], UP = [[112, 760], [104, 600], [120, 430], [210, 330], [320, 300]];
    s += '<path d="' + smooth(UP) + '" stroke="' + INK + '" stroke-width="8" fill="none"/><path d="' + smooth(UP) + '" stroke="' + NERV + '" stroke-width="5" fill="none"/><path d="' + smooth(NP) + '" stroke="' + INK + '" stroke-width="8" fill="none"/><path d="' + smooth(NP) + '" stroke="' + NERV + '" stroke-width="5" fill="none"/>';
    s += op(clamp(o.nerve * 2), flow(UP, t, 5, "#fff27a", 0.7, 8)) + op(clamp(o.nerve * 2 - 1), flow(NP, t, 5, "#fff27a", 0.7, 8));
  }
  if (o.drops) for (i = 0; i < 16; i++) { var p = wrap(t * 0.8 + hash(i), 0, 1), dx = 40 + hash(i + 7) * 560; s += op(o.drops * (1 - p * p), dropS(dx, 480 + p * 520, 0.42, COLDL)); }
  if (o.heat) { [-1, 1].forEach(function (sd) { for (i = 0; i < 3; i++) { var p2 = wrap(t * 0.6 + i / 3, 0, 1), y2 = YT + g.H * (0.35 + i * 0.22), x0 = 320 + sd * (g.w + 6 + p2 * 46); s += op(o.heat * Math.sin(p2 * Math.PI), arrow(x0, y2, x0 + sd * 26, y2 + 4, ORANGE, 6 * Math.max(0.6, o.heat), 1)); } }); }
  return s;
}

// ══ الحمام ══
function bathC(t, o) {
  o = o || {}; var s = R(-600, -600, 1840, FY + 600, TILEA, 0), i;
  for (i = -10; i < 22; i++) s += line(i * 58, -600, i * 58, FY, TILEB, 1.6); for (i = -10; i < 17; i++) s += line(-600, FY - i * 58, 1240, FY - i * 58, TILEB, 1.6);
  s += R(-600, 560, 1840, 26, "#7fb0c4", 1.6) + R(-600, FY, 1840, 700, "#cdd8d8", 0) + line(-600, FY, 1240, FY, INK, 3) + E(300, FY + 26, 220, 24, COLDL, 2) + R(270, FY + 18, 60, 12, "#8f949b", 2, 6);
  s += '<path d="M520 700 V230 Q520 196 480 196 H330" stroke="' + INK + '" stroke-width="17" fill="none"/><path d="M520 700 V230 Q520 196 480 196 H330" stroke="#b9bec4" stroke-width="12" fill="none"/>' + shape("M256 236 L372 236 L346 200 L282 200 Z", "#b9bec4", true, 2.6);
  s += R(484, 640, 72, 42, "#b9bec4", 2.6, 10) + circle(492, 661, 17, RED, false, 2.4) + circle(548, 661, 21 + 2 * Math.sin(t * 5), COLD, false, 2.6);
  s += R(566, 440, 70, 10, "#a98a5e", 2) + R(576, 390, 24, 50, "#e8b04a", 2.2, 5) + R(606, 400, 22, 40, "#7fa36a", 2.2, 5);
  return s;
}
function rain(t, n) { var s = ""; for (var i = 0; i < (n || 26); i++) { var p = wrap(t * 1.5 + hash(i), 0, 1), x = 262 + hash(i + 40) * 104; s += line(x + (x - 314) * p * 0.6, 242 + p * 680, x + (x - 314) * p * 0.66, 242 + p * 680 + 26, COLD, 4, ' stroke-linecap="round" opacity=".8"'); } return s; }
// ══ البحر ══
function sea(t, o) {
  o = o || {}; var s = R(-600, -600, 1840, 1100, o.hot ? "#f6e2b4" : "#d5e8ec", 0) + sunS(530, 250, o.hot ? 62 : 36, t);
  if (!o.hot) for (var i = 0; i < 2; i++) { var x = wrap(120 + i * 320 + t * 8, -80, 720); s += shape("M" + f(x - 60) + " 300 q0 -34 34 -30 q14 -34 48 -14 q44 -8 42 44 Z", "#fff", false, 2.2); }
  s += R(-600, 500, 1840, 900, "#8fc3dc", 0) + line(-600, 500, 1240, 500, INK, 2.4); return s;
}
function wave(y, t, col, a, ph) { var d = "M-600 " + f(y); for (var x = -600; x < 1240; x += 60) d += " q15 " + f(-a) + " 30 0 q15 " + f(a) + " 30 0"; return '<g transform="translate(' + f(Math.sin(t * 1.3 + ph) * 24) + ' ' + f(Math.sin(t * 1.9 + ph) * 5) + ')">' + '<path d="' + d + ' V1700 H-600 Z" fill="' + col + '" stroke="' + INK + '" stroke-width="2.4"/></g>'; }

// ════════════════ المشاهد ════════════════
// 0 (الهوك): ممدودين ونازلين، الميه الساقعة تنزل، ينكمشوا فجأة، وتحتهم الراجل بيتنفض
var HIT = 1.8;   // لحظة الانكماش (مع كلمة «بتنكمش»)
function tilesBg(col) { var s = R(-600, -600, 1840, 2200, col, 0), i; for (i = -10; i < 22; i++) s += line(i * 58, -600, i * 58, 1600, TILEB, 1.6) + line(-600, i * 58, 1240, i * 58, TILEB, 1.6); return s; }
shot(0, camMove([320, 668, 1.26], [320, 690, 1.18]), function (u, d, t) {
  var v = u - HIT, k = ease(v / 0.32), spring = v > 0.2 ? Math.sin((v - 0.2) * 22) * Math.exp(-(v - 0.2) * 5) * 0.14 : 0, wet = clamp((u - 0.55) / 0.25), i;
  var c = v < 0 ? -1 + 0.07 * Math.sin(u * 5) : lerp(-1, 1, k) - spring, g = sacG(c), sh = v > 0 ? Math.exp(-v * 5) * 11 : 0;
  var s = sac(t, { c: c, bone: 0, warm: 0.25 * (1 - k), bg: tilesBg("#cfe6ef") });
  // خط منقّط مكان ما كانوا
  var g0 = sacG(-1), gh = clamp((v - 0.2) / 0.25) * (1 - clamp((u - 2.95) / 0.25));
  s += op(gh, '<path d="' + sacPath(g0.w, g0.H, 0) + '" fill="none" stroke="' + INK + '" stroke-width="4" stroke-dasharray="13 10"/>');
  s += op(gh, arrow(320, 905, 320, YT + g.H + 22, ORANGE, 12, clamp((v - 0.2) / 0.3)));
  // الميه الساقعة
  for (i = 0; i < 34; i++) { var p = wrap(t * 1.7 + hash(i), 0, 1), x = 50 + hash(i + 60) * 540, y = 230 + p * 900; s += op(wet * 0.85, line(x, y, x, y + 38, i % 3 ? COLD : "#fff", 5, ' stroke-linecap="round"')); }
  s += op(k * 0.06, R(-600, -600, 1840, 2200, "#5aa6dc", 0));
  // خبطة الانكماش
  if (v > 0 && v < 0.6) for (i = 0; i < 14; i++) { var a = i / 14 * 6.283, r0 = 235 + v * 170; s += op(1 - v / 0.6, line(320 + Math.cos(a) * r0, 590 + Math.sin(a) * r0, 320 + Math.cos(a) * (r0 + 52), 590 + Math.sin(a) * (r0 + 52), ORANGE, 9, ' stroke-linecap="round"')); }
  s += op(k, flake(112, 420, 1.3, t * 24) + flake(530, 450, 1.1, -t * 24) + flake(98, 760, 0.9, -t * 20) + flake(545, 780, 1.0, t * 20));
  // الراجل بيتنفض تحت الدش
  s += winC(320, 890, 142, (u - 3.0) / 0.35, R(-150, -150, 300, 300, TILEA, 0) + dude(0, 168, 2.35, P_FLINCH, t, { shake: 1, wet: 1, mouth: "teeth", eyes: 0 }) + [-90, -50, -14, 24, 62, 100].map(function (x, j) { var q = wrap(t * 1.6 + hash(j), 0, 1); return line(x, -150 + q * 290, x, -122 + q * 290, COLD, 4); }).join(""));
  s += pbub(505, 905, (u - 3.35) / 0.35, G(0, 0, 0.85, qMark(0, 0, 1, t)));
  return '<g transform="translate(' + f(Math.sin(t * 70) * sh) + ' ' + f(Math.cos(t * 83) * sh) + ')">' + s + '</g>';
});
// 1: ثواني في البحر… اتشدت لفوق
shot(1, camMove([320, 522, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var s = sea(t) + wave(560, t, "#9fd0e4", 14, 0) + dude(210, 700, MS, P_FLINCH, t, { shake: 0.8, mouth: "teeth" }) + op(0.86, wave(690, t, "#6fb0d0", 18, 1.4)) + wave(850, t, "#4f94ba", 20, 3);
  s += watch(520, 420, 1.0, clamp(u / d), t);
  var c = ease((u - 1.5) / 0.7);
  s += winC(460, 730, 150, (u - 1.0) / 0.4, G(0, 0, 0.62, G(-320, -640, 1, sac(t, { c: c })))) + arrow(265, 830, 265, 690, ORANGE, 9, c) + tag("لفوق", 460, 935, (u - 1.9) / 0.4, ORANGE, 26);
  return s;
});
// 2: طب هما فعلًا بيصغروا؟
shot(2, camMove([320, 522, 1.0], [320, 500, 1.06]), function (u, d, t) {
  var k = 0.5 + 0.5 * Math.sin(t * 5), s = bathC(t) + dude(200, HIPY + 6, MS, P_THINK, t, {});
  s += circle(292, 440, 9, "#fff", false, 2.4) + circle(318, 400, 14, "#fff", false, 2.4) + pbub(420, 300, (u + 0.2) / 0.35, card(-170, -100, 340, 210, "#fffdf6") + tst(-88, 4, 1.2, -1, {}) + arrow(-28, 4, 34, 4, INK, 5, 1) + tst(98, 10, 0.5 + 0.12 * k, 1, {}));
  s += qMark(470, 530, (u + 0.05) / 0.3, t); return s;
});
// 3: الحجم زي ما هو
shot(3, camMove([320, 540, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var s = paper(), kk = [["في الدفا", 175, ORANGE], ["في الساقع", 465, COLD]], h = 47 * 2.1;
  kk.forEach(function (q, i) { s += pbub(q[1], 520, (u - 0.1 - i * 0.35) / 0.4, card(-135, -240, 270, 470, i ? "#e3f0f6" : "#fbeedd") + tst(0, 10, 2.1, i ? 1 : -1, {}) + T(q[0], 0, -180, 32, q[2], 900)); });
  s += sunS(175, 230, 24, t) + flake(465, 230, 1.0, t * 20);
  var k = ease((u - 0.9) / 0.7);
  s += op(k, '<path d="M50 ' + f(530 - h) + ' H' + f(lerp(50, 590, k)) + ' M50 ' + f(530 + h) + ' H' + f(lerp(50, 590, k)) + '" stroke="' + GRN + '" stroke-width="4" stroke-dasharray="12 9"/>');
  s += pbub(320, 530, (u - 1.2) / 0.4, R(-20, -h, 40, h * 2, "#f2d77e", 2.6, 4) + [-4, -3, -2, -1, 0, 1, 2, 3, 4].map(function (i) { return line(-20, i * h / 5, i % 2 ? -8 : 2, i * h / 5, INK, 2.2); }).join(""));
  s += tag("نفس الحجم", 320, 860, (u - 1.7) / 0.4, GRN, 36); return s;
});
// 4: الكيس الجلدي هو اللي بينكمش
shot(4, camMove([320, 660, 1.1], [320, 640, 1.2]), function (u, d, t) {
  var c = ease((u - 0.3) / 1.0), g = sacG(c), s = sac(t, { c: c });
  s += label(320 + g.w * 0.86, YT + g.H * 0.78, 418, 860, "الكيس الجلدي", ORANGE, ease((u - 0.7) / 0.6), 26);
  s += arrow(118, 840, 118, 700, ORANGE, 9, ease((u - 0.5) / 0.5)) + arrow(522, 840, 522, 700, ORANGE, 9, ease((u - 0.5) / 0.5)); return s;
});
// 5: زي التكييف
shot(5, camMove([320, 540, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var a = Math.sin(t * 1.6), s = paper();
  s += R(70, 200, 500, 150, "#f7f6f1", 3, 20) + R(70, 200, 500, 40, "#e3e6e4", 2, 18) + R(100, 306, 440, 26, "#4a5058", 2.4, 8) + T(a > 0 ? "٣٤°" : "٣٥°", 480, 280, 34, COLD, 900) + circle(120, 270, 8, GRN, false, 1.6);
  for (var i = 0; i < 7; i++) { var p = wrap(t * 0.6 + hash(i), 0, 1); s += op(Math.sin(p * Math.PI), '<path d="M' + (130 + i * 62) + ' ' + f(350 + p * 90) + ' q14 16 0 32 q-14 16 0 32" stroke="' + COLD + '" stroke-width="6" fill="none" stroke-linecap="round"/>'); }
  s += winC(320, 690, 210, (u - 0.1) / 0.4, G(0, 0, 0.82, G(-320, -650, 1, sac(t, { c: a * 0.8 }))));
  s += tag("بيظبط الحرارة", 320, 965, (u - 1.0) / 0.4, ORANGE, 30); return s;
});
// 6: حرارة الجسم ٣٧
shot(6, camMove([320, 540, 1.0], [320, 520, 1.08]), function (u, d, t) {
  var k = ease((u - 0.3) / 1.2), s = paper() + ground(FY, t);
  s += op(0.5 + 0.2 * Math.sin(t * 3), E(210, 560, 190, 330, "url(#glowO)", 0)) + dude(210, HIPY + 6, MS, P_STAND, t, {}) + op(k, '<g>' + heart(222, 560, 0.9 + 0.12 * Math.sin(t * 7), RED) + '</g>');
  s += therm(470, 790, 460, lerp(0.2, 0.78 + 0.01 * Math.sin(t * 4), k), RED) + nb("٣٧°", 470, 265, (u - 1.2) / 0.4, 38);
  s += arrow(420, 560, 290, 560, INK, 4, ease((u - 0.6) / 0.5)); return s;
});
// 7: الخصية أبرد ٢–٤ درجات
shot(7, camMove([320, 560, 1.0], [320, 600, 1.06]), function (u, d, t) {
  var k = ease((u - 0.8) / 1.0), s = sac(t, { c: 0, warm: 0.7 });
  s += R(36, 180, 92, 330, "#f8f2e4", 2.4, 14) + therm(76, 440, 220, 0.8, RED) + T("٣٧°", 82, 215, 28, RED, 900);
  s += op(k, R(512, 560, 96, 330, "#f8f2e4", 2.4, 14) + therm(554, 820, 220, lerp(0.8, 0.6, k), COLD) + T("٣٣–٣٥°", 560, 596, 23, COLD, 900)) + arrow(510, 720, 424, 712, COLD, 5, k);
  s += tag("أبرد ٢–٤ درجات", 320, 950, (u - 1.9) / 0.4, COLD, 30); return s;
});
// 8: مصنع: أكتر من ألف في الثانية
function factory(t, sp, hot) {
  var s = paper(), i, tt = t * sp;
  s += shape("M70 800 V400 L190 320 V400 L310 320 V400 L430 320 V400 H570 V800 Z", hot ? "#f1c9b4" : "#eadfc6", true, 3) + R(480, 230, 50, 172, "#b98a6a", 2.6) + R(472, 222, 66, 18, "#9a6f52", 2.4);
  for (i = 0; i < 3; i++) { var p = wrap(tt * 0.35 + i / 3, 0, 1); s += op((1 - p) * 0.8, circle(505 + p * 34, 210 - p * 70, 14 + p * 22, "#fff", false, 2)); }
  s += G(320, 480, 1, tst(0, 0, 1.25, 1, {})) + gearS(170, 510, 54, tt, 1.2) + gearS(470, 510, 54, tt, -1.2) + gearS(228, 590, 30, tt, -2);
  s += R(20, 700, 600, 36, "#4a5058", 2.6, 18); for (i = 0; i < 9; i++) s += circle(52 + i * 67, 718, 11, "#b9bec4", false, 2) + line(52 + i * 67, 718, 52 + i * 67 + 9 * Math.cos(tt * 5), 718 + 9 * Math.sin(tt * 5), INK, 2);
  for (i = 0; i < 7; i++) { var x = wrap(i * 100 + tt * 110, -40, 660); s += sperm(x, 682, 1.15, 0, t * Math.max(0.25, sp), i); }
  return s;
}
shot(8, camMove([320, 540, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var s = factory(t, 1, 0), n = Math.round(lerp(0, 1000, ease((u - 0.8) / 1.4)));
  s += pbub(320, 880, (u - 0.5) / 0.4, card(-190, -64, 380, 128, "#2a2622") + T("+" + ar(n), 80, 22, 62, "#ffc46b", 900) + T("في الثانية", -92, 14, 32, "#fff", 800)); return s;
});
// 9: الحرارة بتعطله… فمكانه بره الجسم
shot(9, camMove([320, 540, 1.0], [320, 560, 1.03]), function (u, d, t) {
  var sw = 1.95;
  if (u < sw) { var k = ease((u - 0.3) / 0.8); return factory(t, 0.12, 1) + op(k * 0.4, R(-600, -600, 1840, 2200, "#e8703a", 0)) + G(110, 600, 1, therm(0, 0, 260, 0.4 + 0.5 * k, RED)) + heatW(380, 200, t, k, RED, 4, 60) + pbub(320, 880, (u - 0.8) / 0.4, card(-150, -50, 300, 100, "#fbe0d6") + T("بيتعطل!", 0, 16, 46, RED, 900)); }
  var v = u - sw, s = sac(t, { c: 0, warm: 0.8, heat: 0.7 });
  s += tag("جوه الجسم: حر", 320, 250, v / 0.35, RED, 26) + '<path d="M150 462 H490" stroke="' + ORANGE + '" stroke-width="5" stroke-dasharray="14 9"/>' + tag("بره الجسم: أبرد", 320, 945, (v - 0.5) / 0.4, COLD, 30); return s;
});
// 10: الميه بتلمس الجلد والعصب يبعت إشارة
shot(10, camMove([320, 560, 1.0], [320, 540, 1.04]), function (u, d, t) {
  var s = sac(t, { c: 0.75 * ease((u - 2.9) / 0.7), drops: 1, nerve: clamp((u - 0.9) / 1.6), warm: 0.2, bone: 0.5 });
  s += label(112, 700, 190, 900, "الجلد حس بالبرد", COLD, ease((u - 0.5) / 0.6), 22) + label(346, 250, 420, 190, "الأعصاب", "#9a6d10", ease((u - 1.7) / 0.6), 26); return s;
});
// 11: عضلة رفيعة جوه جلد الكيس
shot(11, camMove([320, 640, 1.08], [320, 690, 1.22]), function (u, d, t) {
  var g = sacG(0.1), s = sac(t, { c: 0.1, dart: ease((u - 0.2) / 0.5) });
  s += label(320 + g.w * 0.9, YT + g.H * 0.55, 440, 925, "عضلة رفيعة", RED, ease((u - 0.4) / 0.5), 26) + label(320 - g.w * 0.93, YT + g.H * 0.72, 165, 950, "الجلد", INK, ease((u - 0.9) / 0.5), 24); return s;
});
// 12: الجلد يكرمش ويتخن والحرارة تقل
shot(12, camMove([320, 660, 1.3], [320, 610, 1.35]), function (u, d, t) {
  var c = ease((u - 0.2) / 1.3), s = sac(t, { c: c, dart: 0.8, heat: lerp(1, 0.22, ease((u - 1.6) / 1.2)) });
  s += tag("بيكرمش ويتخن", 320, 800, (u - 1.0) / 0.4, ORANGE, 24) + tag("الحرارة الخارجة أقل", 320, 862, (u - 2.4) / 0.4, COLD, 22); return s;
});
// 13: عضلة تانية بتشد لفوق
shot(13, camMove([320, 580, 1.05], [320, 540, 1.15]), function (u, d, t) {
  var c = lerp(0.15, 1, ease((u - 0.8) / 1.1)), s = sac(t, { c: c, crem: ease((u - 0.4) / 0.5) });
  s += label(320 + 150, 350, 405, 225, "عضلة الرفع", CREM, ease((u - 0.6) / 0.6), 24);
  s += arrow(130, 760, 130, 580, GRN, 9, ease((u - 1.0) / 0.6)) + arrow(510, 860, 510, 700, GRN, 9, ease((u - 1.0) / 0.6)) + tag("لفوق", 320, 860, (u - 1.6) / 0.4, GRN, 30); return s;
});
// 14: يقربوا من الجسم ويتدفوا
shot(14, camMove([320, 540, 1.1], [320, 520, 1.25]), function (u, d, t) {
  var s = sac(t, { c: 1, warm: 0.7 + 0.25 * Math.sin(t * 3), tglow: 0.75, bone: 0.6 });
  s += heatW(320, 250, t, 1, ORANGE, 5, 62) + tag("دفا الجسم", 320, 790, (u - 0.6) / 0.4, ORANGE, 30); return s;
});
// 15: ولما الجو يحر
shot(15, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var s = sea(t, { hot: 1 }) + wave(610, t, "#9fd0e4", 10, 0) + R(-600, 760, 1840, 900, "#ecd198", 0) + '<path d="M-600 760 q300 -20 600 0 t600 0 t640 0" stroke="' + INK + '" stroke-width="2.4" fill="#ecd198"/>';
  s += dude(230, HIPY + 6, MS, P_HOT, t, { mouth: "o", wet: 1 }) + therm(520, 800, 300, lerp(0.3, 0.92, ease((u - 0.1) / 0.8)), RED) + heatW(400, 420, t, 0.9, ORANGE, 3, 44);
  s += tag("العكس!", 440, 920, (u - 1.0) / 0.35, COLD, 34); return s;
});
// 16: ترتخي وينزل ويتفرد
shot(16, camMove([320, 620, 1.05], [320, 680, 1.05]), function (u, d, t) {
  var c = lerp(0.9, -1, ease((u - 0.2) / 1.4)), s = sac(t, { c: c, heat: ease((u - 1.6) / 0.6), warm: 0.6 });
  s += arrow(100, 620, 100, 820, COLD, 9, ease((u - 0.7) / 0.6)) + arrow(540, 620, 540, 820, COLD, 9, ease((u - 0.7) / 0.6)) + tag("بيرتخي", 320, 300, (u - 0.3) / 0.4, GRN, 28) + tag("بيبرد", 320, 1010, (u - 1.9) / 0.4, COLD, 28); return s;
});
// 17: رد فعل طبيعي
shot(17, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var s = bathC(t) + dude(250, HIPY + 6, MS, P_PROUD, t, { mouth: "smile", wet: 1 });
  s += sparkle(490, 380, t, ease((u - 2.6) / 0.4), 5, 105) + check(490, 350, (u - 1.9) / 0.4) + tag("طبيعي", 490, 460, (u - 2.0) / 0.4, GRN, 34); return s;
});
// 18: بترجع زي الأول في دقايق
shot(18, camMove([320, 540, 1.0], [320, 540, 1.04]), function (u, d, t) {
  var k = ease((u - 0.9) / 1.4), s = paper() + ground(FY, t) + op(0.6, E(180, 560, 180, 300, "url(#glowO)", 0)) + dude(170, HIPY + 6, MS, P_STAND, t, { towel: 1, mouth: "smile" });
  s += watch(460, 300, 1.05, clamp((u - 0.4) / (d - 0.6)), t) + winC(460, 610, 158, (u - 0.2) / 0.4, G(0, 0, 0.64, G(-320, -650, 1, sac(t, { c: 1 - k, warm: 0.6 }))));
  s += tag("دقايق", 460, 840, (u - 1.7) / 0.4, COLD, 34); return s;
});
// 19: وجع شديد ومفاجئ = طوارئ
function ambulance(x, y, s, t) {
  var fl = Math.sin(t * 14) > 0, g = '<ellipse cx="0" cy="4" rx="190" ry="12" fill="#2b2118" opacity=".15"/>';
  g += shape("M-180 -20 V-170 Q-180 -184 -166 -184 H70 Q84 -184 92 -172 L132 -104 L172 -92 Q184 -88 184 -72 V-20 Z", "#fbf8ee", false, 3) + R(-180, -92, 362, 22, RED, 0) + shape("M76 -164 L92 -164 L120 -108 L76 -108 Z", "#bfe0ea", false, 2.4);
  g += R(-60, -204, 54, 20, fl ? RED : COLD, 2.4, 6) + circle(-33, -196, 34, fl ? "rgba(217,72,62,.25)" : "rgba(79,143,196,.25)", false, 0) + T("إسعاف", -70, -118, 40, RED, 900);
  [-105, 110].forEach(function (w) { g += circle(w, -16, 27, "#2b2d33", false, 3) + circle(w, -16, 11, "#b9bec4", false, 2) + line(w, -16, w + 10 * Math.cos(t * 9), -16 + 10 * Math.sin(t * 9), INK, 2.4); });
  return G(x, y, s, g);
}
shot(19, camMove([320, 540, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var s = paper() + ground(FY, t), k = ease((u - 1.7) / 0.9), H = [130, HIPY + 14];
  s += dude(H[0], H[1], MS, P_PAIN, t, { eyes: 0, sad: 1, mouth: "teeth", shake: 0.5 });
  var pl = 0.5 + 0.5 * Math.sin(t * 9); s += '<circle cx="' + (H[0] + 14) + '" cy="' + (H[1] + 10) + '" r="' + f(34 + 14 * pl) + '" fill="none" stroke="' + RED + '" stroke-width="5" opacity="' + f(1 - pl * 0.7) + '"/>';
  for (var i = 0; i < 5; i++) { var a = -2.6 + i * 0.5; s += line(H[0] + 14 + Math.cos(a + 1) * 62, H[1] + 10 + Math.sin(a + 1.6) * 62, H[0] + 14 + Math.cos(a + 1) * (84 + 8 * pl), H[1] + 10 + Math.sin(a + 1.6) * (84 + 8 * pl), RED, 5); }
  s += ambulance(lerp(900, 432, k), FY, 0.98, t) + tag("وجع شديد ومفاجئ", 320, 250, (u - 0.6) / 0.4, RED, 28) + pbub(430, 400, (u - 2.4) / 0.4, card(-160, -60, 320, 120, "#d9483e") + T("الطوارئ فورًا", 0, 16, 40, "#fff", 900)); return s;
});
// 20: الفيل
function elephant(x, y, s, t, k) {
  var C1 = "#aaa7a0", C2 = "#8f8c86", b = Math.sin(t * 1.8) * 3, sw = Math.sin(t * 2) * 12, ef = Math.sin(t * 2.4) * 5, g = E(-10, 196, 250, 14, "rgba(43,33,24,.15)", 0);
  var leg = function (lx, col, dx) { return shape("M" + (lx - 32) + " 20 L" + (lx - 28 + dx) + " 186 Q" + (lx + dx) + " 198 " + (lx + 30 + dx) + " 186 L" + (lx + 34) + " 20 Z", col, true, 3) + '<path d="M' + (lx + 4 + dx) + ' 188 q6 -10 12 0 M' + (lx + 16 + dx) + ' 187 q6 -9 11 0" stroke="' + INK + '" stroke-width="1.8" fill="#f4efe0"/>'; };
  g += leg(-120, C2, 6) + leg(76, C2, 8);
  g += '<path d="M-206 -70 Q-236 -10 ' + f(-222 + sw) + ' 60" stroke="' + INK + '" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M-206 -70 Q-236 -10 ' + f(-222 + sw) + ' 60" stroke="' + C1 + '" stroke-width="5" fill="none"/>' + E(-222 + sw, 68, 6, 13, INK, 0);
  var bd = "M-206 -40 C-214 -130 -130 -172 -20 -168 C70 -166 130 -150 150 -90 C160 -30 140 50 90 66 C10 90 -110 88 -160 62 C-196 44 -204 0 -206 -40 Z";
  var bodyS = shape(bd, C1, true, 3);
  var X = clipD("M-190 -60 a108 88 0 1 0 216 0 a108 88 0 1 0 -216 0 Z", R(-200, -160, 240, 200, "#f6ddcf", 0) + [-150, -110, -70, -30, 10].map(function (q) { return '<path d="M' + q + ' -146 q-14 40 0 80" stroke="' + BONE + '" stroke-width="9" fill="none" opacity=".9"/>'; }).join("") + G(-118, -86, 0.62, shape("M0 -46 C36 -46 44 30 6 46 C-14 50 -16 26 -6 14 C2 4 0 -8 -10 -16 C-24 -28 -20 -46 0 -46 Z", "#b8503f", true, 3)) + G(-46, -86, 0.62, shape("M0 -46 C36 -46 44 30 6 46 C-14 50 -16 26 -6 14 C2 4 0 -8 -10 -16 C-24 -28 -20 -46 0 -46 Z", "#b8503f", true, 3)) + tst(-118, -22, 0.5, 1, { glow: 0.6 + 0.3 * Math.sin(t * 5) }) + tst(-46, -22, 0.5, 1, { glow: 0.6 + 0.3 * Math.sin(t * 5) })) + '<ellipse cx="-82" cy="-60" rx="108" ry="88" fill="none" stroke="' + INK + '" stroke-width="3.4"/>';
  g += bodyS + op(k, X) + leg(-150, C1, 0) + leg(108, C1, 0);
  // الراس والخرطوم
  var tr = [[214, -60], [250, 0], [252, 70], [240 + sw * 0.6, 130], [262 + sw, 158]];
  for (var i = 0; i < 2; i++) for (var j = 0; j <= 26; j++) { var q = along(tr, j / 26), r = lerp(33, 12, j / 26); g += circle(q[0], q[1], r + (i ? 0 : 3), i ? C1 : INK, false, 0); }
  for (j = 5; j < 24; j += 3) { q = along(tr, j / 26); r = lerp(33, 12, j / 26); g += '<path d="M' + f(q[0] - r * 0.7) + ' ' + f(q[1]) + ' q' + f(r * 0.7) + ' 6 ' + f(r * 1.4) + ' 0" stroke="' + C2 + '" stroke-width="2" fill="none"/>'; }
  g += '<path d="M128 -130 C150 -180 214 -176 236 -130 C252 -96 246 -56 224 -34 C200 -10 150 -14 134 -44 Z" fill="' + C1 + '" stroke="' + INK + '" stroke-width="3"/><path d="M210 -70 L236 -40 L226 -20 L190 -36 Z" fill="' + C1 + '"/>';
  g += shape("M192 -34 C206 -4 236 16 270 12 C246 0 226 -18 216 -42 Z", "#fbf6e6", false, 2.4) + circle(206, -98, 6, INK, false, 0) + '<path d="M194 -110 q12 -8 24 0" stroke="' + INK + '" stroke-width="2.4" fill="none"/>';
  g += '<g transform="rotate(' + f(ef) + ' 150 -110)">' + shape("M156 -140 C110 -176 56 -150 58 -90 C60 -40 92 0 122 6 C140 -6 138 -30 156 -44 C170 -70 170 -120 156 -140 Z", C2, true, 3) + '<path d="M142 -122 C108 -146 76 -124 78 -84 C80 -50 100 -24 118 -18" stroke="#c9a79c" stroke-width="5" fill="none"/></g>';
  return G(x, y + b, s, g);
}
shot(20, camMove([320, 560, 1.0], [320, 580, 1.05]), function (u, d, t) {
  var s = R(-600, -600, 1840, 1500, "#f3e2b8", 0) + sunS(520, 250, 40, t) + R(-600, 790, 1840, 900, "#d9bf82", 0) + line(-600, 790, 1240, 790, INK, 2.4);
  s += R(66, 520, 16, 270, "#8a6a3e", 2.4) + E(74, 500, 130, 40, "#7f9a4c", 2.6) + E(120, 470, 90, 30, "#8fa95a", 2.4);
  for (var i = 0; i < 9; i++) s += '<path d="M' + (20 + i * 76) + ' ' + (880 + (i % 3) * 36) + ' q-4 -18 -10 -24 M' + (20 + i * 76) + ' ' + (880 + (i % 3) * 36) + ' q2 -20 8 -28" stroke="#8a7a3a" stroke-width="3" fill="none"/>';
  s += elephant(286, 690, 0.98, t, ease((u - 0.6) / 0.5));
  s += label(170, 594, 170, 390, "الكلية", "#b8503f", ease((u - 1.7) / 0.5), 26) + label(241, 668, 340, 940, "الخصية", RED, ease((u - 1.0) / 0.5), 26); return s;
});
// 21: الدولفين: دم ساقع راجع من الديل والزعنفة
shot(21, camMove([320, 540, 1.0], [320, 540, 1.03]), function (u, d, t) {
  var s = R(-600, -600, 1840, 1000, "#d5e8ec", 0) + R(-600, 280, 1840, 1400, "#8cc4de", 0) + wave(290, t, "#8cc4de", 14, 0) + R(-600, 700, 1840, 900, "#5fa0c4", 0, 0, ' opacity=".35"'), i;
  for (i = 0; i < 12; i++) { var p = wrap(t * 0.25 + hash(i), 0, 1); s += op(0.7 * (1 - p), circle(40 + hash(i + 5) * 560, 1000 - p * 660, 5 + hash(i + 2) * 8, "rgba(255,255,255,.5)", false, 1.8)); }
  var tl = Math.sin(t * 3) * 10, G1 = "#7d8fa0", bd = "M286 8 C262 -8 240 -14 214 -22 C190 -78 100 -100 24 -92 C-50 -88 -140 -50 -226 " + f(tl - 12) + " L-226 " + f(tl + 14) + " C-150 44 -60 80 40 74 C140 68 230 50 286 26 Q296 16 286 8 Z", g = "";
  g += shape("M-216 " + f(tl) + " C-250 " + f(tl - 14) + " -270 " + f(tl - 56) + " -306 " + f(tl - 70) + " C-302 " + f(tl - 30) + " -288 " + f(tl - 10) + " -278 " + f(tl + 2) + " C-290 " + f(tl + 16) + " -300 " + f(tl + 34) + " -304 " + f(tl + 66) + " C-266 " + f(tl + 56) + " -246 " + f(tl + 20) + " -216 " + f(tl + 8) + " Z", G1, true, 3);
  g += shape("M44 -88 C20 -120 -6 -150 -40 -160 C-32 -126 -36 -104 -50 -78 Z", G1, true, 3) + shape(bd, G1, true, 3);
  g += clipD(bd, '<path d="M300 24 C200 26 80 30 -20 44 C-90 50 -160 34 -230 14 L-230 120 L300 120 Z" fill="#dfe6e8"/>') + '<path d="' + bd + '" fill="none" stroke="' + INK + '" stroke-width="3"/>';
  g += shape("M110 46 C104 90 74 126 44 138 C46 104 54 76 66 50 Z", G1, true, 2.8) + circle(196, -18, 6, INK, false, 0) + '<path d="M286 14 C256 22 234 18 214 6" stroke="' + INK + '" stroke-width="2.6" fill="none"/>';
  var k = ease((u - 0.4) / 0.5), W = '<ellipse cx="-62" cy="-8" rx="66" ry="46" fill="#f6ddcf" stroke="' + INK + '" stroke-width="3"/>' + G(-62, -8, 1, tst(-8, -14, 0.46, 1, {}).replace("<g ", '<g ') + tst(18, 14, 0.46, 1, {}));
  var V1 = [[-288, tl - 40], [-262, tl - 6], [-216, tl], [-150, -4], [-112, -6], [-84, -8]], V2 = [[-32, -140], [-18, -110], [-22, -70], [-42, -40], [-52, -22]], kv = ease((u - 1.7) / 0.6);
  g += op(k, W) + op(kv, tube(V1, 7, COLD) + tube(V2, 7, COLD) + flow(V1, t, 7, "#e2f5ff", 0.5, 5) + flow(V2, t, 4, "#e2f5ff", 0.6, 5));
  s += G(326, 590 + Math.sin(t * 1.6) * 10, 0.94, g, Math.sin(t * 1.6 + 0.6) * 2);
  s += label(262, 606, 200, 800, "الخصيتين", ORANGE, ease((u - 0.7) / 0.5), 26) + tag("دم ساقع", 150, 430, (u - 2.0) / 0.4, COLD, 28); return s;
});
// 22: مشهد المتابعة: لايك ثم متابعة (الجملة بتقول «لايك» قبل «تابعنا»)
shot(22, camMove([320, 540, 1.0], [320, 530, 1.05]), function (u, d, t) {
  var tap = 2.35, pr = u > tap, s = paper() + pageCard(t, pr, pop((u + 0.05) / 0.35));
  var hp = ease((u - (tap - 0.6)) / 0.5) - ease((u - (tap + 0.3)) / 0.6), hx = lerp(600, 470, hp), hy = lerp(900, 670, hp) + (u > tap - 0.1 && u < tap + 0.1 ? 8 : 0);
  if (hp > 0.01) s += G(hx, hy, 1.1, shape("M0 0 L-8 -60 C-10 -76 8 -78 10 -62 L14 -20 L18 -30 C22 -44 38 -40 36 -26 L40 -30 C46 -42 60 -36 58 -22 L62 -24 C68 -34 82 -28 80 -14 L74 40 C70 60 54 70 34 70 L12 70 C0 60 -6 40 0 0 Z", SKINB, false, 2.4), -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap) / 0.3), 6, 170);
  s += likeIcon(130, 890, (u - 1.75) / 0.3, t);
  for (var i = 0; i < 3; i++) { var q = wrap(t * 0.7 + i / 3, 0, 1); s += op(ease((u - 1.8) / 0.3) * (1 - q), heart(130 + (i - 1) * 40, 830 - q * 120, 0.5, "#e0424b")); }
  return s;
});
