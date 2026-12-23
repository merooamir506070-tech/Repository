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
  else if (o.who === "rf") {   // راجل جديد: شعر أسود ناعم مفروق على جنب، من غير دقن
    g += '<path d="M-11.5 2 C-14.5 -7 -11 -16 -2 -18 C5 -19.5 12 -17 14 -11.5 C15 -9 14 -7.5 12.8 -7.8 C11 -11 7 -12.5 2 -11.5 C-1 -10.5 -3 -8 -4 -5 L-5 0 L-7 -1 Z" fill="#1f1c1e" stroke="' + INK + '" stroke-width="1.2" stroke-linejoin="round"/><path d="M-3 -16 q7 -1 13 4" stroke="#56505a" stroke-width="1" fill="none" stroke-linecap="round"/>';
  }
  else if (o.who === "pia") {   // عازف بيانو من القرن التسعتاشر: شعر بني طويل لورا وسوالف
    g += '<path d="M-10 9 C-17 6 -17 -8 -11 -14 C-6 -20 7 -20 12.5 -13 C13 -11 12 -9.5 11 -10 C7 -12.5 3 -12 0 -9 C-2 -6 -3 -4 -4 0 L-4 7 C-5 10 -8 11 -10 9 Z" fill="#6a4226" stroke="' + INK + '" stroke-width="1.2" stroke-linejoin="round"/><path d="M2 1 L5 8 L1 7 Z" fill="#6a4226"/>';
  }
  else if (o.who === "sur") {   // جراح سنة 1884: شعر رمادي وشنب ودقن رمادي
    g += '<path d="M-11 3 C-14 -7 -10 -16 -1 -17.5 C6 -18 12 -15 13 -10 C9 -13 4 -12.5 1 -9 C-2 -7 -4 -5 -5 -1 Z" fill="#a9a398" stroke="' + INK + '" stroke-width="1.2" stroke-linejoin="round"/>';
    g += '<path d="M-1 5 C-1 11 3 18 9 19 C13 18 14.5 13 13.8 8 L14.6 5.4 C12.8 4 10.6 4.4 9.4 5.6 C6 6 3 5 -1 5 Z" fill="#b8b2a6" stroke="' + INK + '" stroke-width="1"/><path d="M5 10 l2 6 M9 10 l0 7" stroke="#8d877c" stroke-width=".9"/>';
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
  if (o.who === "rf") { sh = "#4e7d5b"; shD = "#3d6448"; pa = "#8a7355"; paD = "#6f5c43"; o.belt = 1; o.collar = 0; }
  if (o.who === "pia") { sh = "#3b3f55"; shD = "#2c2f42"; pa = "#8f8778"; paD = "#756e61"; o.belt = 0; }
  if (o.who === "sur") { sh = "#33302f"; shD = "#262322"; pa = "#5a554d"; paD = "#48443e"; o.belt = 0; }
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
  if (!o.coat && !nw && o.who !== "rf") for (var b = 0; b < 4; b++) g += circle(at(20 + b * 10, 11.5)[0], at(20 + b * 10, 11.5)[1], 1, INK, false, 0);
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
// ══════════════ فيديو البنصر ══════════════
function reach(x, y, s, P, flip, tx, ty, arm) {
  P = lerpPose(P, P, 0); var J = joints(P), lx = (tx - x) / s * (flip ? -1 : 1), ly = (ty - y) / s, dx = lx - J.S[0], dy = ly - J.S[1], d = Math.min(Math.hypot(dx, dy), 57.5), a = Math.atan2(dy, dx);
  var al = Math.acos(clamp((30 * 30 + d * d - 28 * 28) / (2 * 30 * d))), ua = a + al, E_ = [J.S[0] + Math.cos(ua) * 30, J.S[1] + Math.sin(ua) * 30];
  P["ua" + (arm || 1)] = ua * 180 / Math.PI; P["fa" + (arm || 1)] = Math.atan2(ly - E_[1], lx - E_[0]) * 180 / Math.PI; return P;
}
var NAILC = "#f8e2d6", MUS = "#c4564a", MUSD = "#8f3a32", TEND = "#f3ead2", TENDD = "#cdbf98", SLV = "#c79a3b", SLVD = "#a37c28", WOODC = "#c89b66", WOODD = "#a87c4c", EIC = "#5b86ad", EDMC = "#8a9c4c", JNC = "#e07a35";
function S(u, a, b) { return ease((u - a) / (b - a)); }                      // دخول ناعم بين ثانيتين
function hump(u, a, b, c, d) { return S(u, a, b) * (1 - S(u, c, d)); }

// ══ ضهر إيد يمين، الصوابع لفوق، الرسغ عند (0,0)، والكوع تحت عند y = 470. ══
// الصوابع بالترتيب: سبابة، وسطاني، بنصر، خنصر: [x المفصل, y, ميل, طول, عرض]
var DF = [[-64, -190, -8, 158, 41], [-20, -206, -2, 178, 43], [25, -200, 4, 164, 41], [66, -178, 12, 126, 35]];
var ARM = "M-56 -10 C-60 60 -78 180 -92 300 C-98 370 -96 420 -86 480 L88 480 C100 420 100 360 92 300 C82 180 66 60 62 -10 Z";
var PALM = "M-58 6 C-66 -30 -88 -70 -92 -118 C-95 -160 -92 -190 -82 -204 C-66 -216 -48 -212 -38 -220 C-20 -232 0 -226 8 -218 C24 -222 42 -214 48 -206 C64 -202 82 -190 85 -172 C90 -120 78 -50 64 6 Z";
function fingerPath(L_, w, tip) { var a = w / 2, b = tip * w / 2; return "M" + f(-a) + " 24 C" + f(-a * 1.04) + " " + f(-L_ * 0.3) + " " + f(-b * 1.06) + " " + f(-L_ * 0.6) + " " + f(-b) + " " + f(-L_ + b) + " C" + f(-b) + " " + f(-L_ - b * 0.32) + " " + f(b) + " " + f(-L_ - b * 0.32) + " " + f(b) + " " + f(-L_ + b) + " C" + f(b * 1.06) + " " + f(-L_ * 0.6) + " " + f(a * 1.04) + " " + f(-L_ * 0.3) + " " + f(a) + " 24 Z"; }
function bone(y1, y2, w) { var h = w * 0.62; return '<path d="M' + f(-h) + ' ' + f(y1) + ' C' + f(-h) + ' ' + f(y1 - 8) + ' ' + f(-w * 0.32) + ' ' + f(y1 - 12) + ' ' + f(-w * 0.32) + ' ' + f((y1 + y2) / 2) + ' C' + f(-w * 0.32) + ' ' + f(y2 + 12) + ' ' + f(-h * 0.9) + ' ' + f(y2 + 8) + ' ' + f(-h * 0.8) + ' ' + f(y2) + ' Q0 ' + f(y2 - 6) + ' ' + f(h * 0.8) + ' ' + f(y2) + ' C' + f(h * 0.9) + ' ' + f(y2 + 8) + ' ' + f(w * 0.32) + ' ' + f(y2 + 12) + ' ' + f(w * 0.32) + ' ' + f((y1 + y2) / 2) + ' C' + f(w * 0.32) + ' ' + f(y1 - 12) + ' ' + f(h) + ' ' + f(y1 - 8) + ' ' + f(h) + ' ' + f(y1) + ' Q0 ' + f(y1 + 6) + ' ' + f(-h) + ' ' + f(y1) + ' Z" fill="' + BONE + '" stroke="' + INK + '" stroke-width="1.6"/>'; }
// وتر: خط أبيض بحدود، وعليه علامات بتتحرك مع الشد (mv)
function tendon(P, w, col, mv, glow) {
  var d = smooth(P), s = glow > 0 ? '<path d="' + d + '" stroke="' + (typeof glow === "string" ? glow : ORANGE) + '" stroke-width="' + f(w + 16) + '" fill="none" stroke-linecap="round" opacity="' + f(0.35 * glow) + '"/>' : "";
  s += '<path d="' + d + '" stroke="' + INK + '" stroke-width="' + f(w + 3) + '" fill="none" stroke-linecap="round"/><path d="' + d + '" stroke="' + (col || TEND) + '" stroke-width="' + f(w) + '" fill="none" stroke-linecap="round"/>';
  if (mv != null) s += '<path d="' + d + '" stroke="' + TENDD + '" stroke-width="' + f(w * 0.7) + '" fill="none" stroke-dasharray="3 15" stroke-dashoffset="' + f(-mv) + '"/>';
  return s;
}
// عضلة مغزلية على مسار، بتتنفخ مع الشد (k)
function muscle(P, w, col, colD, k, t) {
  P = crPts(P, 8); var N = 26, A = [], B = [], i, F = []; for (i = 0; i <= N; i++) F.push(along(P, i / N));
  for (i = 0; i <= N; i++) { var a = F[Math.max(0, i - 1)], b = F[Math.min(N, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, h = (w * (1 + 0.22 * k)) / 2 * Math.pow(Math.sin(Math.PI * (0.05 + 0.9 * i / N)), 0.75); A.push([F[i][0] - dy / l * h, F[i][1] + dx / l * h]); B.push([F[i][0] + dy / l * h, F[i][1] - dx / l * h]); }
  var d = poly(A.concat(B.reverse())) + " Z", s = '<path d="' + d + '" fill="' + col + '" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>', fib = "";
  [-0.55, -0.2, 0.2, 0.55].forEach(function (q) { fib += '<path d="' + poly(A.map(function (p, j) { var o = B[N - j]; return [lerp(p[0], o[0], 0.5 + q / 2), lerp(p[1], o[1], 0.5 + q / 2)]; })) + '" stroke="' + colD + '" stroke-width="2" fill="none" opacity=".6"/>'; });
  return s + fib + (k > 0 ? '<path d="' + d + '" fill="#ffd9a0" opacity="' + f(0.28 * k * (0.6 + 0.4 * Math.sin(t * 7))) + '"/>' : "");
}
// o: t, e[4] فرد الصباع (1 مفرود، 0 متني)، lift[4] مرفوع عن الترابيزة، th الإبهام مرفوع، jit رعشة البنصر، table (ضل)، sleeve، xr (شفاف)، bones، md (العضلات والأوتار)
//    ed/ei/edm قوة كل عضلة، kEI/kEDM ظهور العضلات الزيادة، jn ظهور الوصلات، jh توهجها، pull الوسطاني بيشد لقدام، drag البنصر متشد معاه، cut، dim[4]، hot (صباع منوّر)
function dhand(x, y, s, o) {
  o = o || {}; var t = o.t || 0, g = "", xr = o.xr || 0, e = o.e || [1, 1, 1, 1], lf = o.lift || [0, 0, 0, 0], sk = xr > 0.5 ? "#f4dcc8" : SKINB, i;
  if (o.table) g += '<g transform="translate(12 14)" opacity=".2"><path d="' + ARM + '" fill="#2a2622"/><path d="' + PALM + '" fill="#2a2622"/></g>';
  g += shape(ARM, sk, false, 2.6) + '<path d="' + ARM + '" fill="url(#hatch)" opacity=".25"/>';
  if (o.sleeve) g += shape("M-72 118 C-20 130 30 130 78 118 C92 220 104 340 106 700 L-110 700 C-108 340 -88 220 -72 118 Z", SLV, true, 2.6) + shape("M-74 112 C-20 126 30 126 80 112 L84 146 C30 160 -20 160 -78 146 Z", SLVD, false, 2.4);
  // الإبهام
  var tl = o.th || 0, thb = '<path d="M26 30 C-4 6 -38 -34 -58 -78 C-68 -102 -74 -122 -66 -134 C-56 -146 -40 -140 -32 -126 C-18 -100 6 -66 34 -46 Z" fill="' + sk + '" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>' + (xr > 0.5 ? "" : '<path d="M-62 -116 C-66 -130 -54 -138 -44 -128 L-36 -112 C-42 -104 -54 -104 -62 -116 Z" fill="' + NAILC + '" stroke="' + INK + '" stroke-width="1.5"/><path d="M-46 -72 q8 -2 13 -9 M-43 -66 q8 -2 13 -9" stroke="' + INK + '" stroke-width="1.3" fill="none" opacity=".45"/>');
  if (tl > 0) g += '<g transform="translate(' + f(-60 + 16 * tl) + ' ' + f(-60 + 34 * tl) + ')" opacity="' + f(0.22 * tl) + '"><path d="M26 30 C-4 6 -38 -34 -58 -78 C-68 -102 -74 -122 -66 -134 C-56 -146 -40 -140 -32 -126 C-18 -100 6 -66 34 -46 Z" fill="#2a2622"/></g>';
  g += G(-66, -56 - 6 * tl, 1 + 0.13 * tl, thb, -6 * tl);
  // الصوابع
  var tips = [];
  DF.forEach(function (q, i) {
    var L_ = lerp(q[3] * 0.3, q[3], e[i]), w = q[4], l = lf[i], rot = q[2] + (i === 2 ? (o.jit || 0) * Math.sin(t * 38) : 0), fp = fingerPath(L_, w, e[i] > 0.7 ? 0.82 : 0.95), a = rot * Math.PI / 180, dimC = o.dim && o.dim[i] ? "#c9c2b4" : sk;
    var fg = '<path d="' + fp + '" fill="' + dimC + '" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/><path d="' + fp + '" fill="url(#hatch)" opacity=".18"/>';
    if (o.hot === i) fg += '<path d="' + fp + '" fill="' + ORANGE + '" opacity="' + f(0.16 + 0.1 * Math.sin(t * 5)) + '"/>';
    if (e[i] > 0.75 && xr <= 0.5) fg += '<path d="M' + f(-w * 0.27) + ' ' + f(-L_ + 30) + ' C' + f(-w * 0.3) + ' ' + f(-L_ + 2) + ' ' + f(w * 0.3) + ' ' + f(-L_ + 2) + ' ' + f(w * 0.27) + ' ' + f(-L_ + 30) + ' Q0 ' + f(-L_ + 37) + ' ' + f(-w * 0.27) + ' ' + f(-L_ + 30) + ' Z" fill="' + NAILC + '" stroke="' + INK + '" stroke-width="1.5"/>';
    if (xr <= 0.5) [0.42, 0.7].forEach(function (k, j) { if (e[i] < 0.75) return; for (var m = -1; m < 2; m++) fg += '<path d="M' + f(-w * 0.24) + ' ' + f(-L_ * k + m * 6) + ' q' + f(w * 0.24) + ' ' + f(m * 4) + ' ' + f(w * 0.48) + ' 0" stroke="' + INK + '" stroke-width="1.2" fill="none" opacity=".4"/>'; });
    if (o.bones && e[i] > 0.6) fg += op(o.bones, bone(-6, -L_ * 0.44, w * 0.5) + bone(-L_ * 0.48, -L_ * 0.72, w * 0.44) + bone(-L_ * 0.76, -L_ + 9, w * 0.38));
    if (l > 0) g += G(q[0] + 20 * l, q[1] + 34 * l, 1, '<path d="' + fp + '" fill="#2a2622" opacity="' + f(0.22 * l) + '"/>', rot);
    g += G(q[0], q[1] - 5 * l, 1 + 0.12 * l, fg, rot);
    tips.push([q[0] + Math.sin(a) * L_, q[1] - Math.cos(a) * L_]);
  });
  g += '<path d="' + PALM + '" fill="' + sk + '" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/><path d="' + PALM + '" fill="url(#hatch)" opacity=".18"/><path d="M-55.5 -14 H60.5 L62.5 40 H-57 Z" fill="' + sk + '"/>';
  if (o.bones) { var bb = ""; DF.forEach(function (q) { var r = Math.atan2(q[0] * 0.55, 150) * 180 / Math.PI; bb += G(q[0] * 0.42, -52, 1, bone(0, -Math.hypot(q[0] * 0.58, q[1] + 58), q[4] * 0.5), r); }); for (i = 0; i < 7; i++) bb += circle(-34 + (i % 4) * 22 + (i > 3 ? 12 : 0), -34 + (i > 3 ? 22 : 0), 11.5, BONE, false, 1.6); g += op(o.bones, bb); }
  if (xr <= 0.5) DF.forEach(function (q, i) { g += '<path d="M' + f(q[0] * 0.4) + ' -30 Q' + f(q[0] * 0.75) + ' -110 ' + f(q[0]) + ' ' + f(q[1] + 26) + '" stroke="#dba585" stroke-width="3" fill="none" opacity=".7"/><path d="M' + f(q[0] - 13) + ' ' + f(q[1] + 14) + ' q13 -11 26 0 M' + f(q[0] - 10) + ' ' + f(q[1] + 20) + ' q10 -7 20 0" stroke="' + INK + '" stroke-width="1.6" fill="none" opacity=".45"/>'; });
  // العضلات والأوتار
  if (o.md) {
    var m = "", ed = o.ed || 0, pl = o.pull || 0, dg = o.drag || 0, mv = [-ed * 16, pl * 22 - ed * 16 * (1 - pl), dg * 16 - ed * 10 * (1 - dg), -ed * 16], TP = [], root = [-6, 96];
    DF.forEach(function (q, i) {
      var tp = [lerp(q[0], tips[i][0], e[i] > 0.6 ? 0.8 : 0.7), lerp(q[1], tips[i][1], e[i] > 0.6 ? 0.8 : 0.7)], ox = (i - 1.5) * 9;
      var P = [[root[0] + ox * 0.6, root[1]], [ox - 2, 30], [ox, -6], [lerp(ox, q[0], 0.55), -92], [q[0], q[1] + 20], tp];
      if (i === 2 && dg > 0) P[3] = [P[3][0] - 7 * dg, P[3][1]]; TP.push(P);
    });
    // العضلات الزيادة: السبابة (عميقة)، والخنصر (رفيعة على الجنب)
    if (o.kEI) { var PI = [[34, 250], [18, 170], [4, 96], [-6, 10], [-26, -90], [-55, -168]]; m += op(o.kEI, tendon(PI.slice(2), 8, "#bcd3e6", -(o.ei || 0) * 16, (o.ei || 0)) + muscle([[46, 292], [34, 215], [14, 130], [6, 92]], 42, EIC, "#36597a", o.ei || 0, t)); }
    if (o.kEDM) { var PM = [[62, 180], [50, 90], [40, 10], [58, -80], [76, -160], [DF[3][0] + 14, -190]]; m += op(o.kEDM, tendon(PM, 8, "#dbe3b4", -(o.edm || 0) * 16, (o.edm || 0)) + muscle([[14, 440], [54, 360], [68, 260], [60, 160]], 34, EDMC, "#5c6b2a", o.edm || 0, t)); }
    DF.forEach(function (q, i) { m += tendon(TP[i], 10, o.dim && o.dim[i] ? "#d8d2c4" : TEND, mv[i], (o.gl && o.gl[i]) || 0); });
    m += muscle([[-52, 466], [-44, 380], [-26, 270], [-10, 160], [-6, 74]], 86, MUS, MUSD, ed, t);
    // الوصلات بين الأوتار، عند ضهر الإيد قبل المفاصل
    if (o.jn) {
      var ja = function (i, dy) { var P = TP[i], a = P[3], b = P[4], k = 0.52 + dy; return [lerp(a[0], b[0], k), lerp(a[1], b[1], k)]; };
      [[1, 2, 0.26 + 0.24 * pl, 0.02 + 0.16 * dg, 0], [3, 2, 0.28, -0.04 + 0.16 * dg, 1]].forEach(function (c) {
        var a = ja(c[0], c[2]), b = ja(c[1], c[3]), k = clamp((o.jn - c[4] * 0.5) * 2); if (k <= 0) return;
        var draw = function (p, q) { if (o.jh) m += line(p[0], p[1], q[0], q[1], ORANGE, 26, ' opacity="' + f(0.35 * o.jh * (0.7 + 0.3 * Math.sin(t * 6))) + '"'); m += line(p[0], p[1], q[0], q[1], INK, 14) + line(p[0], p[1], q[0], q[1], JNC, 10); };
        var cu = c[4] === 0 ? clamp((o.cut || 0) * 2) : clamp((o.cut || 0) * 2 - 1), en = [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
        if (cu <= 0) draw(a, en); else { draw(a, [lerp(a[0], b[0], 0.5 - 0.22 * cu), lerp(a[1], b[1], 0.5 - 0.22 * cu)]); draw(b, [lerp(a[0], b[0], 0.5 + 0.22 * cu), lerp(a[1], b[1], 0.5 + 0.22 * cu)]); }
      });
    }
    g += op(o.md, m);
  }
  return G(x, y, s, g, o.rot || 0);
}
function tipOf(x, y, s, i, L_) { var q = DF[i], a = q[2] * Math.PI / 180, l = q[3] * (L_ || 1); return [x + s * (q[0] + Math.sin(a) * l), y + s * (q[1] - Math.cos(a) * l)]; }

// اسم جزء: نقطة على الجزء وخط لكارت صغير مركزه (cx, cy)
function LB(px, py, cx, cy, text, col, k, sz) { k = clamp(k); if (k <= 0) return ""; var a = clamp(k * 1.7); return line(px, py, lerp(px, cx, a), lerp(py, cy, a), INK, 2.2) + circle(px, py, 6, col, false, 1.8) + tag(text, cx, cy, (k - 0.45) / 0.55, col, sz); }
// ══ ترابيزة خشب من فوق ══
function tableTop(t) { var g = '<rect x="-600" y="-600" width="1840" height="2400" fill="' + WOODC + '"/>'; for (var i = 0; i < 12; i++) { var y = -300 + i * 150; g += '<path d="M-600 ' + y + ' H1240" stroke="' + WOODD + '" stroke-width="3"/>'; for (var j = 0; j < 3; j++) g += '<path d="M' + f(-500 + j * 560 + hash(i * 3 + j) * 200) + ' ' + f(y + 50 + j * 24) + ' q90 -16 190 0 t170 0" stroke="' + WOODD + '" stroke-width="2" fill="none" opacity=".6"/>'; } return g + '<rect x="-600" y="-600" width="1840" height="2400" fill="url(#hatch)" opacity=".3"/>'; }
// كارت: الإيد من الجنب على الترابيزة، وصباع واحد بيترفع (k)، ولو stuck بيرتعش
function sideCard(x, y, s, k, t, o) {
  o = o || {}; var ang = -34 * k + (o.stuck ? Math.sin(t * 38) * 1.4 : 0), g = card(-250, -120, 500, 225);
  g += clipD("M-248 -118 H248 V103 H-248 Z", R(-260, 52, 520, 60, WOODC, 2.4));
  var fin = '<path d="M0 -17 C50 -20 100 -16 140 -8 C160 -4 162 14 142 16 C100 18 50 18 0 17 Z" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2.6"/><path d="M132 -8 q18 0 22 10 l-22 -2 Z" fill="' + NAILC + '" stroke="' + INK + '" stroke-width="1.4"/><path d="M54 -17 v10 M96 -15 v8" stroke="' + INK + '" stroke-width="1.3" opacity=".5"/>';
  if (k > 0.05) g += '<path d="M192 32 A170 170 0 0 0 ' + f(20 + 172 * Math.cos(34 * k * Math.PI / 180)) + ' ' + f(32 - 172 * Math.sin(34 * k * Math.PI / 180)) + '" stroke="' + OLIVE + '" stroke-width="5" stroke-dasharray="9 8" fill="none"/>';
  g += G(20, 34, 1, '<g opacity=".55">' + fin + '</g>');
  g += shape("M-246 -34 C-190 -38 -150 -36 -110 -28 C-60 -26 -10 0 24 14 L26 50 C-30 54 -90 52 -120 44 C-160 34 -200 30 -246 32 Z", SKINB, false, 2.6) + shape("M-248 -46 L-176 -44 L-176 40 L-248 42 Z", SLV, true, 2.4);
  g += G(20, 33, 1, fin, ang);
  if (o.stuck) g += [70, 120].map(function (px) { return G(px + 20, 12, 1, '<path d="M0 0 V34" stroke="#6b6f75" stroke-width="7"/>' + E(0, 0, 13, 5, "#b9bcc0", 2)); }).join("");
  return G(x, y, s, g);
}
function nail(x, y, k, t) { k = pop(k); return k <= 0 ? "" : G(x, y, k, circle(4, 6, 15, "rgba(42,38,34,.3)", false, 0) + circle(0, 0, 14, "#b9bcc0", false, 2.6) + '<path d="M-6 -5 a8 8 0 0 1 8 -3" stroke="#fff" stroke-width="2.6" fill="none"/>'); }
function okTip(x, y, k) { return check(x, y, k).replace(/scale\(([\d.]+)\)/, function (m, v) { return "scale(" + (+v * 0.62).toFixed(3) + ")"; }); }
function upA(x, y, k, t, col) { return k <= 0 ? "" : op(k, arrow(x, y + 6 * Math.sin(t * 6), x, y - 62 + 6 * Math.sin(t * 6), col || OLIVE, 9)); }
function wall(t) { return paper() + '<rect x="-600" y="850" width="1840" height="900" fill="' + FLOORC + '"/><path d="M-600 850 H1240" stroke="' + INK + '" stroke-width="3"/><path d="M-600 850 h1840 v-24 h-1840 Z" fill="#d9ccb0" stroke="' + INK + '" stroke-width="2"/>'; }
function lampH(x, t) { var a = Math.sin(t * 1.3) * 3; return '<g transform="rotate(' + f(a) + ' ' + x + ' -40)">' + line(x, -60, x, 90, INK, 4) + shape("M" + (x - 60) + " 150 L" + (x - 28) + " 90 H" + (x + 28) + " L" + (x + 60) + " 150 Z", ORANGE, true, 2.6) + circle(x, 156, 13, "#ffe9a8", false, 2) + '<circle cx="' + x + '" cy="180" r="120" fill="url(#glowW)" opacity=".8"/></g>'; }
function windowW(x, y, t) { return R(x, y, 170, 210, "#bcd3de", 4, 6) + clipD("M" + x + " " + y + " h170 v210 h-170 Z", G(wrap(x + t * 9, x - 60, x + 230), y + 60, 1, E(0, 0, 34, 16, "#fff", 0) + E(22, -8, 24, 16, "#fff", 0) + E(-20, 6, 24, 11, "#fff", 0))) + line(x + 85, y, x + 85, y + 210, INK, 4) + line(x, y + 105, x + 170, y + 105, INK, 4) + R(x - 10, y + 206, 190, 14, "#d9ccb0", 2.4, 3); }
var HOLD = { tr: -90, th1: 92, sh1: 90, th2: 86, sh2: 90, ua1: 62, fa1: -62, ua2: 96, fa2: 92, hd: 6 };
function bigInset(cx, cy, r, k, inner) { return inset(cx, cy, r, '<rect x="' + (-r) + '" y="' + (-r) + '" width="' + 2 * r + '" height="' + 2 * r + '" fill="#e6efe9"/>' + inner, k); }
function rope(a, b, y, k, t) { if (k <= 0) return ""; var x2 = lerp(a, b, k), g = ""; [0, 15, 30].forEach(function (d, i) { var yy = y + d, dd = "M" + f(a) + " " + f(yy) + " Q" + f((a + x2) / 2) + " " + f(yy + 14) + " " + f(x2) + " " + f(yy - 4); g += '<path d="' + dd + '" stroke="' + INK + '" stroke-width="15" fill="none" stroke-linecap="round"/><path d="' + dd + '" stroke="#d8b06a" stroke-width="11" fill="none" stroke-linecap="round"/><path d="' + dd + '" stroke="#a37b3c" stroke-width="11" fill="none" stroke-dasharray="2.5 7"/>'; }); return g; }

function note(x, y, s, col, two) { return G(x, y, s, two ? E(-14, 20, 11, 8, col, 1.6) + E(20, 14, 11, 8, col, 1.6) + line(-4, 20, -4, -24, col, 4) + line(30, 14, 30, -30, col, 4) + line(-4, -24, 30, -30, col, 8) : E(0, 20, 12, 9, col, 1.6) + line(11, 18, 11, -28, col, 4) + '<path d="M11 -28 q18 8 14 26" stroke="' + col + '" stroke-width="4" fill="none"/>'); }
// ══════════════ تحدي فصل الصوابع: مشهد لكل سطر (0 لـ23). العالم 640×1045، النص (320, 522)، والترجمة فوق لحد y = 125 ══════════════
var CB = "#4f86b5", CO = "#e08a4a", CG = "#7d9a45", RD = "#c9543f", NRV = "#f2c94c", NRVD = "#a87d12", BRN = "#eab7a8", BRND = "#b9776a", HOOD = "#c79a3b", HOODD = "#a37c28";
// ══ كف إيد يمين، الصوابع لفوق، الرسغ (0,0)، الإبهام على اليمين. الترتيب: خنصر، بنصر، وسطى، سبابة: [x, y, طول, عرض] ══
var TL = {}; TL[CB] = "#93bfe6"; TL[CO] = "#f3a868"; TL[CG] = "#abc46c"; TL[NRV] = "#f7d873";
var HF = [[-66, -176, 124, 43], [-24, -194, 162, 46], [20, -198, 176, 47], [62, -188, 158, 45]];
var NEUT = [-13, -5, 2, 10], VEE = [-15, -17, 11, 9.5], SPL = [-10, -10.5, -5, 24], ALLJ = [-3, -3, 0, 1];
function mixP(a, b, k) { return a.map(function (v, i) { return lerp(v, b[i], k); }); }
function wob(a, t, k) { return a.map(function (v, i) { return v + k * Math.sin(t * (9 + i * 2.3) + i * 1.7); }); }
function fgP(L_, w) { var a = w / 2; return "M" + f(-a) + " 34 C" + f(-a * 1.02) + " " + f(-L_ * 0.12) + " " + f(-a * 0.9) + " " + f(-L_ * 0.3) + " " + f(-a * 0.95) + " " + f(-L_ * 0.42) + " C" + f(-a * 0.96) + " " + f(-L_ * 0.55) + " " + f(-a * 0.84) + " " + f(-L_ * 0.62) + " " + f(-a * 0.86) + " " + f(-L_ * 0.74) + " C" + f(-a * 0.88) + " " + f(-L_ * 1.0) + " " + f(-a * 0.5) + " " + f(-L_) + " 0 " + f(-L_) + " C" + f(a * 0.5) + " " + f(-L_) + " " + f(a * 0.88) + " " + f(-L_ * 1.0) + " " + f(a * 0.86) + " " + f(-L_ * 0.74) + " C" + f(a * 0.84) + " " + f(-L_ * 0.62) + " " + f(a * 0.96) + " " + f(-L_ * 0.55) + " " + f(a * 0.95) + " " + f(-L_ * 0.42) + " C" + f(a * 0.9) + " " + f(-L_ * 0.3) + " " + f(a * 1.02) + " " + f(-L_ * 0.12) + " " + f(a) + " 34 Z"; }
var HPALM = "M-58 8 C-66 -28 -92 -66 -93 -116 C-94 -154 -94 -176 -86 -188 C-74 -200 -54 -200 -46 -206 C-34 -216 -12 -214 -3 -211 C8 -220 32 -218 41 -209 C54 -212 76 -206 85 -190 C92 -160 90 -130 86 -108 C94 -60 74 -20 56 4 L-50 4 Z";
var HTHUMB = "M60 -128 C96 -112 116 -126 132 -152 C144 -174 158 -190 174 -183 C191 -175 190 -154 181 -136 C164 -100 142 -62 114 -34 C94 -14 78 -2 64 7 L20 0 Z";
function tipP(x, y, s, i, a, r) { a = a * Math.PI / 180; var q = HF[i], l = q[2] * (r == null ? 1 : r); return [x + s * (q[0] + Math.sin(a) * l), y + s * (q[1] - Math.cos(a) * l)]; }
function mcB(i) { return [HF[i][0] * 0.42, -46]; }
// العضلات بين عظم الكف. D: بتفتح (٤)، P: بتضم (٣): [رقم الصباع, الناحية]
var DOR = [[3, 1], [2, 1], [2, -1], [1, -1]], PAL = [[3, -1], [1, 1], [0, 1]];
function interP(c, big) { var b = mcB(c[0]), h = HF[c[0]], sd = c[1], pt = function (k, off) { return [lerp(b[0], h[0], k) + sd * off, lerp(b[1], h[1], k)]; }; return big ? [[44, -52], [64, -92], [82, -134], [h[0] + 17, h[1] - 8]] : [pt(0.12, 6), pt(0.45, 13), pt(0.75, 17), pt(1.05, 15)]; }
function interMid(x, y, s, c, big) { var q = along(crPts(interP(c, big), 8), 0.5); return [x + s * q[0], y + s * q[1]]; }
var UN = [[-74, 462], [-72, 380], [-64, 250], [-48, 110], [-40, 10], [-34, -58]], UN1 = [[-34, -58], [-58, -130], [-66, -176]], UN2 = [[-34, -58], [-8, -92], [34, -98], [74, -88]];
// o: t, a (زوايا الصوابع)، e (فرد)، tint/tk لون كل صباع، skin، arm، sleeve، sleeveY، xr، bones، D[4]/P[3] ظهور، dg[4]/pg[3] قوة، flex عضلة الدراع، tend، nerve، pulse، back، rot
function ph(x, y, s, o) {
  o = o || {}; var t = o.t || 0, a = o.a || NEUT, e = o.e || [1, 1, 1, 1], xr = o.xr || 0, sk = o.skin || (xr > 0.5 ? "#f6e0cd" : SKINB), g = "", i;
  if (o.arm !== 0) g += shape(ARM, sk, false, 2.6) + '<path d="' + ARM + '" fill="url(#hatch)" opacity=".22"/>';
  if (o.sleeve) g += G(0, o.sleeveY || 0, 1, shape("M-74 118 C-20 132 30 132 82 118 C98 220 110 340 112 700 L-114 700 C-110 340 -92 220 -74 118 Z", HOOD, true, 2.6) + shape("M-76 110 C-20 126 30 126 84 110 L88 148 C30 164 -20 164 -80 148 Z", HOODD, false, 2.4));
  g += shape(HTHUMB, sk, false, 2.6) + '<path d="' + HTHUMB + '" fill="url(#hatch)" opacity=".18"/>';
  if (o.back) g += '<path d="M150 -150 C156 -170 166 -178 176 -172 C184 -164 180 -148 170 -138 C162 -134 152 -138 150 -150 Z" fill="' + NAILC + '" stroke="' + INK + '" stroke-width="1.5"/>';
  else if (xr < 0.5) g += '<path d="M132 -116 q14 4 22 16 M136 -122 q14 4 22 16" stroke="' + INK + '" stroke-width="1.4" fill="none" opacity=".4"/>';
  HF.forEach(function (q, i) {
    var L_ = q[2] * lerp(0.42, 1, e[i]), w = q[3], p = fgP(L_, w), c = '<path d="' + p + '" fill="' + sk + '" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/><path d="' + p + '" fill="url(#hatch)" opacity=".18"/>';
    if (o.tint && o.tint[i]) c += '<path d="' + p + '" fill="' + (TL[o.tint[i]] || o.tint[i]) + '" opacity="' + (clamp(o.tk == null ? 1 : o.tk[i]) * (0.82 + 0.08 * Math.sin(t * 5))).toFixed(2) + '"/>';
    if (o.tint && o.tint[i]) c += '<path d="' + p + '" fill="none" stroke="' + INK + '" stroke-width="2.6"/>';
    if (xr < 0.5 && !o.back) [0.1, 0.42, 0.72].forEach(function (k) { if (e[i] > 0.8) c += '<path d="M' + f(-w * 0.34) + ' ' + f(-L_ * k) + ' q' + f(w * 0.34) + ' 5 ' + f(w * 0.68) + ' 0" stroke="' + INK + '" stroke-width="1.5" fill="none" opacity=".45"/>'; });
    if (xr < 0.5 && o.back) c += '<path d="M' + f(-w * 0.26) + ' ' + f(-L_ + 32) + ' C' + f(-w * 0.3) + ' ' + f(-L_ + 3) + ' ' + f(w * 0.3) + ' ' + f(-L_ + 3) + ' ' + f(w * 0.26) + ' ' + f(-L_ + 32) + ' Q0 ' + f(-L_ + 40) + ' ' + f(-w * 0.26) + ' ' + f(-L_ + 32) + ' Z" fill="' + NAILC + '" stroke="' + INK + '" stroke-width="1.5"/>';
    if (o.bones && e[i] > 0.6) c += op(o.bones, bone(-6, -L_ * 0.42, w * 0.46) + bone(-L_ * 0.46, -L_ * 0.7, w * 0.4) + bone(-L_ * 0.74, -L_ + 10, w * 0.35));
    g += G(q[0], q[1], 1, c, a[i]);
  });
  g += '<path d="' + HPALM + '" fill="' + sk + '" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/><path d="' + HPALM + '" fill="url(#hatch)" opacity=".18"/>';
  g += '<path d="M70 -118 L87 -113 L104 -100 L112 -80 L102 -42 L74 -8 L62.5 5 L61 20 L-56 20 L-55 -10 L40 -14 Z" fill="' + sk + '"/>';
  if (xr < 0.5 && !o.back) g += '<path d="M-88 -142 C-44 -118 18 -130 40 -186 M80 -150 C34 -146 -26 -116 -70 -84 M66 -152 C16 -138 4 -70 18 -12" stroke="#b97f63" stroke-width="3" fill="none" stroke-linecap="round" opacity=".75"/>';
  if (xr < 0.5 && o.back) HF.forEach(function (q) { g += '<path d="M' + f(q[0] * 0.4) + ' -34 Q' + f(q[0] * 0.75) + ' -110 ' + q[0] + ' ' + (q[1] + 26) + '" stroke="#dba585" stroke-width="3" fill="none" opacity=".7"/><path d="M' + (q[0] - 13) + ' ' + (q[1] + 12) + ' q13 -11 26 0" stroke="' + INK + '" stroke-width="1.6" fill="none" opacity=".45"/>'; });
  if (o.bones) { var bb = ""; HF.forEach(function (q, i) { var b = mcB(i), dx = q[0] - b[0], dy = q[1] + 12 - b[1]; bb += G(b[0], b[1], 1, bone(0, -Math.hypot(dx, dy), 21), Math.atan2(dx, -dy) * 180 / Math.PI); }); bb += G(46, -30, 1, bone(0, -82, 24), 46) + G(108, -90, 1, bone(0, -44, 21), 38) + G(138, -126, 1, bone(0, -34, 18), 32); for (i = 0; i < 7; i++) bb += circle(-34 + (i % 4) * 22 + (i > 3 ? 12 : 0), -32 + (i > 3 ? 22 : 0), 11.5, BONE, false, 1.6); g += op(o.bones, bb); }
  if (o.tend) { var m = "", fl = o.flex || 0; HF.forEach(function (q, i) { var r = a[i] * Math.PI / 180, l = q[2] * lerp(0.42, 1, e[i]) * 0.8, ox = (i - 1.5) * 9; m += tendon([[2 + ox * 0.6, 100], [ox, 30], [ox, -10], [lerp(ox, q[0], 0.55), -96], [q[0], q[1]], [q[0] + Math.sin(r) * l, q[1] - Math.cos(r) * l]], 9, TEND, fl * 16, (o.tg || 0)); }); m += muscle([[46, 462], [38, 370], [24, 260], [8, 160], [2, 82]], 88, MUS, MUSD, fl, t) + muscle([[-46, 440], [-42, 350], [-30, 250], [-16, 150]], 46, "#d07a62", MUSD, 1 - fl, t); g += op(o.tend, m); }
  var inter = function (list, ks, gl, col, cd) { list.forEach(function (c, j) { var k = ks[j]; if (!(k > 0)) return; var big = c[0] === 3 && c[1] === 1, P = interP(c, big), pw = gl && gl[j] || 0; if (pw > 0) g += '<path d="' + smooth(P) + '" stroke="' + col + '" stroke-width="' + (big ? 54 : 34) + '" stroke-linecap="round" fill="none" opacity="' + f(0.35 * pw * (0.7 + 0.3 * Math.sin(t * 7))) + '"/>'; g += op(k, muscle(P, big ? 38 : 19, col, cd, pw, t)); }); };
  if (o.D) inter(DOR, o.D, o.dg, CG, "#4f6626"); if (o.P) inter(PAL, o.P, o.pg, RD, "#8a3123");
  if (o.nerve) { var n = "", dr = function (P) { n += '<path d="' + smooth(P) + '" stroke="' + INK + '" stroke-width="10" fill="none" stroke-linecap="round"/><path d="' + smooth(P) + '" stroke="' + NRV + '" stroke-width="7" fill="none" stroke-linecap="round"/>'; }; var pk = [HF[0][0] + Math.sin(a[0] * Math.PI / 180) * 90, HF[0][1] - Math.cos(a[0] * Math.PI / 180) * 90]; dr(UN2); dr(UN1.concat([pk])); dr(UN);
    if (o.pulse) [UN.concat(UN2.slice(1)), UN.concat(UN1.slice(1), [pk])].forEach(function (P, j) { for (var k = 0; k < 3; k++) { var q = along(P, (t * 0.55 + k / 3 + j * 0.15) % 1); n += '<circle cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" r="24" fill="url(#glowO)" opacity="' + f(o.pulse) + '"/>' + circle(q[0], q[1], 6, "#fff3c8", false, 1.4); } });
    g += op(o.nerve, n); }
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ')' + (o.rot ? ' rotate(' + f(o.rot) + ')' : "") + ' scale(' + f(s * 100) / 100 * (o.mir ? -1 : 1) + ' ' + f(s * 100) / 100 + ')">' + g + '</g>';
}
function glowBg(x, y, r) { return paper() + '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="url(#glowW)"/>'; }
function curv(x1, y1, x2, y2, b, col, k) { if (k <= 0) return ""; var mx = (x1 + x2) / 2, my = (y1 + y2) / 2 - b, ex = lerp(x1, x2, k), an = Math.atan2(y2 - my, x2 - mx); return op(k, '<path d="M' + f(x1) + ' ' + f(y1) + ' Q' + f(mx) + ' ' + f(my) + ' ' + f(x2) + ' ' + f(y2) + '" stroke="' + col + '" stroke-width="9" fill="none" stroke-linecap="round"/>' + G(x2, y2, 1, '<path d="M16 0 L-14 -17 L-14 17 Z" fill="' + col + '"/>', an * 180 / Math.PI)); }
function lock(x, y, k, t) { return pbub(x, y, k, G(0, 0, 1, '<path d="M-17 -6 V-24 A17 17 0 0 1 17 -24 V-6" stroke="' + INK + '" stroke-width="9" fill="none"/>' + R(-27, -8, 54, 42, NRV, 2.6, 8) + circle(0, 10, 6, INK, false, 0) + line(0, 12, 0, 24, INK, 5), Math.sin(t * 6) * 3)); }

// ══ راجل جديد من قدام: شعر بني مموّج ودقن خفيفة وهودي خردلي، وإيده اليمين مرفوعة ══
function guy(t, o) {
  var hx = 420, hy = 420 + 4 * Math.sin(t * 2), g = "", tl = o.tilt || 0, lk = o.look == null ? -1 : o.look, bl = (t % 3.1) < 0.12 ? 0.1 : 1, HR = "#6b4226";
  g += shape("M250 1100 C246 900 250 740 292 690 C330 650 380 640 420 640 C470 640 530 652 566 690 C606 740 612 900 614 1100 Z", HOOD, true, 3) + shape("M352 648 C370 700 470 700 490 648 C470 622 372 622 352 648 Z", HOODD, false, 2.6) + '<path d="M388 690 V770 M454 690 V760" stroke="#f3ead2" stroke-width="5" stroke-linecap="round"/><path d="M330 930 C380 910 470 910 520 930 L540 1060 H312 Z" fill="none" stroke="' + INK + '" stroke-width="2.2" opacity=".6"/>';
  g += shape("M388 520 L386 650 C400 672 440 672 456 650 L454 520 Z", "#e6b495", false, 2.6);
  var h = E(-98, 8, 15, 24, SKINB, 2.6) + E(98, 8, 15, 24, SKINB, 2.6) + shape("M-94 -30 C-98 40 -84 92 -48 118 C-20 136 20 136 48 118 C84 92 98 40 94 -30 C90 -100 -90 -100 -94 -30 Z", SKINB, false, 3);
  h += '<path d="M-91 22 C-88 84 -66 112 -44 122 C-16 138 16 138 44 122 C66 112 88 84 91 22 C82 54 66 66 46 62 C24 54 -24 54 -46 62 C-66 66 -82 54 -91 22 Z" fill="' + HR + '" opacity=".38"/>';
  h += shape("M-100 -14 C-118 -84 -92 -128 -50 -134 C-34 -156 14 -158 34 -142 C78 -146 112 -104 100 -14 C94 -40 88 -52 78 -62 C60 -54 44 -60 34 -74 C18 -56 -10 -56 -24 -72 C-40 -54 -66 -52 -80 -62 C-90 -50 -96 -36 -100 -14 Z", HR, true, 3);
  [-38, 38].forEach(function (x, j) { h += E(x, 2, 19, 15 * bl, "#fff", 2.4) + (bl > 0.5 ? circle(x + lk * 8, 5, 8, INK, false, 0) + circle(x + lk * 8 - 2, 2, 2.6, "#fff", false, 0) : ""); var br = o.conf ? (j ? -10 : 5) : -4; h += '<path d="M' + (x - 22) + ' ' + f(-26 + br) + ' Q' + x + ' ' + f(-37 + br) + ' ' + (x + 22) + ' ' + f(-26 + br + (o.conf ? (j ? 2 : -4) : 0)) + '" stroke="' + HR + '" stroke-width="8" fill="none" stroke-linecap="round"/>'; });
  h += '<path d="M-2 10 C-8 28 -14 36 -8 42 Q2 46 10 40" stroke="' + INK + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
  h += o.conf ? '<path d="M-24 80 q10 -10 20 0 t20 0 t14 -4" stroke="' + INK + '" stroke-width="4" fill="none" stroke-linecap="round"/>' : shape("M-28 70 Q0 80 28 70 Q20 " + f(96 + 4 * Math.sin(t * 8)) + " 0 " + f(98 + 4 * Math.sin(t * 8)) + " Q-20 96 -28 70 Z", "#8c3b35", false, 2.4);
  if (o.conf) h += dropS(82, -60 + ((t * 30) % 24), 0.45, "#a9d2e6");
  g += G(hx, hy, 1, h, tl);
  g += '<path d="M306 740 L156 900" stroke="' + INK + '" stroke-width="112" stroke-linecap="round"/><path d="M306 740 L156 900" stroke="' + HOOD + '" stroke-width="106" stroke-linecap="round"/><path d="M306 740 L156 900" stroke="url(#hatch)" stroke-width="106" stroke-linecap="round" opacity=".5"/>';
  return g + ph(150, 560, 0.74, Object.assign({ t: t, sleeve: 1 }, o.h));
}
function homeBg(t) { return wall(t) + windowW(440, 150, t); }

// ══ راس من الجنب (الوش ناحية الشمال) والمخ من جوه، ومنطقة الحركة قدام الشق الأوسط ══
var HEADP = "M-66 340 C-66 296 -68 266 -80 242 C-112 250 -148 246 -160 222 C-168 204 -158 194 -164 182 C-174 176 -174 166 -164 161 C-176 154 -176 143 -163 137 C-160 127 -160 121 -166 115 C-192 113 -206 104 -199 90 C-186 62 -170 40 -167 14 C-173 -4 -177 -16 -175 -34 C-177 -130 -110 -216 6 -218 C130 -218 202 -130 198 -20 C196 60 162 100 148 150 C140 200 150 280 176 340 Z";
var BRAINP = "M-138 -30 C-142 -120 -72 -186 10 -186 C112 -186 168 -116 166 -34 C164 20 132 46 92 52 C60 60 22 42 -10 52 C-50 66 -84 52 -92 28 C-120 22 -138 0 -138 -30 Z", MOTP = "M-14 -186 C-22 -140 -8 -120 -26 -84 C-40 -54 -40 -34 -62 -6 L-30 2 C-10 -28 -10 -46 4 -78 C20 -116 8 -140 18 -186 Z";
var GYR = ["M-126 -60 C-100 -80 -90 -50 -70 -72 C-60 -90 -76 -110 -54 -130", "M-128 -14 C-104 -30 -96 -6 -74 -22 C-60 -34 -72 -46 -60 -58", "M-86 22 C-50 6 -10 24 30 2 C60 -14 90 4 124 -12", "M40 -176 C34 -140 56 -128 44 -96 C34 -66 46 -50 30 -26", "M74 -160 C64 -130 92 -120 80 -92 C70 -66 96 -58 86 -34", "M112 -128 C104 -104 130 -98 122 -72 C114 -52 140 -44 134 -22", "M-60 40 C-30 26 0 42 40 24", "M-96 -120 C-84 -108 -92 -96 -104 -92"];
function headIn(x, y, s, t, o) {
  o = o || {}; var g = shape(HEADP, "#f6e0cd", false, 3) + '<path d="' + HEADP + '" fill="url(#hatch)" opacity=".2"/>';
  g += '<path d="M-170 -36 C-178 -140 -100 -232 10 -230 C140 -228 214 -130 202 -10 C198 40 176 80 160 104 C164 60 176 10 170 -40 C160 -140 100 -204 10 -204 C-80 -204 -140 -140 -150 -60 Z" fill="#4a3226" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>';
  g += '<path d="M-150 26 q16 -14 30 0 M-154 10 q18 -14 36 -2" stroke="' + INK + '" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M-162 161 L-128 164" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>';
  g += tube([[34, 40], [44, 110], [58, 200], [70, 330]], 26, "#f0c9b6") + shape("M60 44 C100 30 152 46 148 76 C142 108 84 110 64 88 C54 74 52 54 60 44 Z", "#dc9f8f", true, 2.4) + '<path d="M70 62 q36 -8 72 6 M68 76 q36 -6 72 6 M76 90 q30 -4 56 2" stroke="' + BRND + '" stroke-width="2.2" fill="none"/>';
  g += shape(BRAINP, BRN, false, 3) + clipD(BRAINP, GYR.map(function (d) { return '<path d="' + d + '" stroke="' + BRND + '" stroke-width="4" fill="none" stroke-linecap="round"/>'; }).join("") + (o.mot ? op(o.mot, '<path d="' + MOTP + '" fill="' + CO + '" stroke="' + INK + '" stroke-width="2.4"/><path d="' + MOTP + '" fill="#ffe2a8" opacity="' + f(0.25 + 0.25 * Math.sin(t * 6)) + '"/>') : ""));
  if (o.sig) { var P = [[-12, -84], [10, -20], [34, 40], [44, 110], [58, 200], [70, 330]]; g += op(o.sig, '<path d="' + smooth(P) + '" stroke="' + NRVD + '" stroke-width="9" fill="none"/><path d="' + smooth(P) + '" stroke="' + NRV + '" stroke-width="6" fill="none"/>'); for (var i = 0; i < 4; i++) { var q = along(P, (t * 0.6 + i / 4) % 1); g += op(o.sig, '<circle cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" r="24" fill="url(#glowO)"/>' + circle(q[0], q[1], 7, "#fff3c8", false, 1.6)); } }
  return G(x, y, s, g);
}
// زرار/مفتاح كهربا
function tog(x, y, on, col, name, st, k) { k = pop(k); return k <= 0 ? "" : G(x, y, k, card(-135, -78, 270, 156) + T(name, 0, -36, 32, INK, 900) + R(-52, -14, 104, 50, on > 0.5 ? col : "#d9d2c2", 2.6, 25) + circle(lerp(-27, 27, on), 11, 20, "#fff", false, 2.6) + T(st, 0, 66, 23, col, 800)); }
// إيد ماسكة حاجة: ٤ صوابع بتقفل مع بعض
function grip(x, y, s, obj, k, t) {
  var g = "", sq = 5 * Math.sin(t * 5); if (obj === 0) g += shape("M-62 -100 L62 -100 L50 104 H-50 Z", "#f8f2e4", true, 2.8) + '<path d="M-58 -30 L58 -30 L53 40 H-53 Z" fill="' + CB + '" stroke="' + INK + '" stroke-width="2.2"/>' + E(0, -100, 62, 14, "#7a4a2a", 2.6) + [0, 1].map(function (i) { return '<path d="M' + (-18 + i * 36) + ' -120 q10 -12 0 -24 t0 -22" stroke="' + GREY + '" stroke-width="4" fill="none" stroke-linecap="round" opacity="' + f(0.4 + 0.4 * Math.sin(t * 3 + i * 2)) + '"/>'; }).join("");
  if (obj === 1) g += R(-58, -112, 116, 226, "#2f343c", 2.8, 16) + R(-50, -96, 100, 194, "#bcd3de", 1.6, 6) + R(-42, -84 + (t * 30) % 40, 60, 14, "#fff", 0, 7) + R(-10, -40 + (t * 30) % 40, 50, 14, CG, 0, 7);
  if (obj === 2) g += R(-190, -120, 130, 240, WOODC, 2.8, 4) + R(-96, -40, 26, 80, "#b9bcc0", 2.4, 6) + R(-84, -14 , 170, 28, "#d9dce0", 2.6, 14);
  var ex = lerp(150, 0, k), h = shape("M40 -70 C80 -84 130 -76 240 -62 L240 66 C130 82 80 84 40 70 Z", SKINB, true, 2.8) + shape("M150 -84 L262 -70 L262 76 L150 86 C140 30 140 -30 150 -84 Z", HOOD, true, 2.8);
  if (obj !== 2) [0, 1, 2, 3].forEach(function (i) { h += '<g transform="translate(' + f(-sq * k) + ' 0)">' + R(-36 - [4, 12, 10, -4][i], -72 + i * 36, 112, 34, SKINB, 2.6, 17) + R(-32 - [4, 12, 10, -4][i], -64 + i * 36, 18, 18, NAILC, 1.4, 8) + '</g>'; });
  else [0, 1, 2, 3].forEach(function (i) { h += '<g transform="translate(0 ' + f(sq * k) + ')">' + R(-40 + i * 27, -36 - [0, 6, 6, 0][i], 26, 84, SKINB, 2.6, 13) + '</g>'; });
  return G(x, y, s, g + '<g transform="translate(' + f(ex) + ' 0)">' + h + '</g>');
}
function cmt(x, y, k, txt, col, t) { k = pop(k); return k <= 0 ? "" : G(x, y + 4 * Math.sin(t * 3 + x), k, card(-215, -52, 430, 104) + circle(165, 0, 32, col, false, 2.6) + circle(165, -8, 11, "#fff", false, 0) + '<path d="M145 20 Q165 -2 185 20" fill="#fff"/>' + T(txt, -28, 11, 30, INK, 800)); }

// ══════════════ المشاهد ══════════════
shot(0, camPush(320, 540, 0.98, 1.1), function (u, d, t) {
  var k = S(u, 0.5, 1.4) * (0.7 + 0.3 * Math.sin(u * 5)), j = S(u, 1.7, 2.2), a = wob(mixP(ALLJ, [-9, -7, -5, 17], k), t, 0.6 + 3.2 * j), X = 290, Y = 830, s = 1.55;
  return glowBg(320, 450, 430) + ph(X, Y, s, { t: t, a: a, sleeve: 1, tint: [0, 0, CB, CB] }) + curv(330, 195, 235, 215, 26, CB, hump(u, 0.6, 0.9, 1.7, 2)) + curv(395, 205, 500, 260, 26, CB, hump(u, 0.6, 0.9, 1.7, 2)) + qMark(545, 520, (u - 2.4) / 0.4, t, 1);
});
shot(1, camPush(320, 560, 1, 1.06), function (u, d, t) {
  var k = S(u, 0.1, 0.8);
  return homeBg(t) + guy(t, { tilt: -4 + 2 * Math.sin(t * 2), h: { a: wob(mixP(ALLJ, NEUT, k), t, 0.8), e: [0, 1, 2, 3].map(function (i) { return S(u, 0.1 + i * 0.12, 0.6 + i * 0.12); }) } }) + sparkle(150, 330, t, hump(u, 0.8, 1.1, 2.2, 2.6), 6, 175) + bubble("جرّب معايا", 230, 215, (u - 1.15) / 0.4, 34, 60);
});
var PX = 295, PY = 800, PS = 1.38;
function pairT(k1, k2) { return { tint: [CO, CO, CB, CB], tk: [k2, k2, k1, k1] }; }
function LT(i, a, r, cx, cy, tx, col, k, sz) { var q = tipP(PX, PY, PS, i, a, r); return LB(q[0], q[1], cx, cy, tx, col, k, sz || 27); }
shot(2, camPush(320, 530, 1, 1.06), function (u, d, t) {
  var k = S(u, 0.15, 0.95), a = mixP(NEUT, [-13, -8, 10, 9], k);
  return glowBg(320, 450, 420) + ph(PX, PY, PS, Object.assign({ t: t, a: wob(a, t, 0.5), sleeve: 1 }, pairT(S(u, 0, 0.4), 0))) + LT(3, a[3], 0.6, 525, 330, "السبابة", CB, S(u, 0.1, 0.6)) + LT(2, a[2], 0.85, 215, 190, "الوسطى", CB, S(u, 0.4, 0.9)) + sparkle(tipP(PX, PY, PS, 3, 9.5, 1)[0] - 20, 280, t, hump(u, 0.9, 1.1, 1.6, 2), 5, 90);
});
shot(3, camMove([320, 530, 1.03], [320, 510, 1.06]), function (u, d, t) {
  var k = S(u, 0.2, 1.0), a = mixP([-13, -8, 10, 9], VEE, k), v = S(u, 2.2, 3.0), b = [PX - 1 * PS, PY - 214 * PS], l = tipP(PX, PY, PS, 1, -17, 1.18), r = tipP(PX, PY, PS, 2, 11, 1.14), p = clamp(v * 2), q = clamp(v * 2 - 1);
  return glowBg(320, 450, 420) + ph(PX, PY, PS, Object.assign({ t: t, a: wob(a, t, 0.4), sleeve: 1 }, pairT(1, S(u, 0, 0.4)))) + op(1 - S(u, 1.9, 2.2), LT(0, a[0], 0.6, 95, 610, "الخنصر", CO, S(u, 0.5, 1)) + LT(1, a[1], 0.8, 110, 200, "البنصر", CO, S(u, 0.15, 0.6))) +
    (v > 0 ? '<path d="M' + f(l[0] + 34) + ' ' + f(l[1]) + ' L' + f(lerp(l[0] + 34, b[0], p)) + ' ' + f(lerp(l[1], b[1], p)) + (q > 0 ? ' L' + f(lerp(b[0], r[0] - 34, q)) + ' ' + f(lerp(b[1], r[1], q)) : "") + '" stroke="' + INK + '" stroke-width="20" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M' + f(l[0] + 34) + ' ' + f(l[1]) + ' L' + f(lerp(l[0] + 34, b[0], p)) + ' ' + f(lerp(l[1], b[1], p)) + (q > 0 ? ' L' + f(lerp(b[0], r[0] - 34, q)) + ' ' + f(lerp(b[1], r[1], q)) : "") + '" stroke="' + NRV + '" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' : "") + pbub(545, 560, (u - 2.9) / 0.4, circle(0, 0, 62, "#f8f2e4", false, 3) + T("٧", 0, 34, 96, ORANGE, 900));
});
shot(4, camPush(320, 530, 1.02, 1.08), function (u, d, t) {
  var k = S(u, 0.6, 1.7), a = mixP(VEE, SPL, k), st = S(u, 3.4, 3.8), m = tipP(PX, PY, PS, 2, a[2], 1.1), x = tipP(PX, PY, PS, 3, a[3], 1.12), lk = tipP(PX, PY, PS, 0, a[0], 0.45);
  return glowBg(320, 450, 420) + ph(PX, PY, PS, Object.assign({ t: t, a: wob(a, t, 0.5 + 0.7 * k), sleeve: 1 }, pairT(1, 0.35 + 0.65 * st))) + curv(m[0] + 40, m[1] - 8, m[0] - 62, m[1] + 4, 22, CB, S(u, 2.0, 2.4)) + curv(x[0] - 50, x[1] - 14, x[0] + 48, x[1] + 34, 22, CB, S(u, 2.2, 2.6)) + lock(lk[0] + 32, lk[1] + 10, (u - 3.5) / 0.4, t) + tag("لسه لازقين", 150, 640, (u - 4.1) / 0.4, ORANGE, 30) + tag("افصلهم", 530, 470, (u - 0.8) / 0.4, CB, 32);
});
shot(5, camPush(320, 540, 1, 1.08), function (u, d, t) {
  return homeBg(t) + guy(t, { conf: 1, tilt: 6 + 3 * Math.sin(t * 2.4), h: { a: wob([-10, -4, 0, 15], t, 5.5), tint: [CO, CO, CB, CB] } }) + shake(150, 330, 1, t) + tag("بسهولة؟", 140, 180, hump(u, 0.7, 1, 1.45, 1.6) > 0 ? (u - 0.7) / 0.4 : 0, CG, 32) + (u > 1.6 ? tag("اتلخبطت!", 140, 180, (u - 1.6) / 0.35, ORANGE, 32) : "");
});
shot(6, camPush(320, 540, 1, 1.07), function (u, d, t) {
  var g = paper() + headIn(420, 400, 0.98, t, { mot: 0 }) + ph(150, 880, 0.82, { t: t, a: wob([-9, -7, -2, 17], t, 2.5), sleeve: 1, sleeveY: -20 });
  for (var i = 0; i < 6; i++) { var p = (t * 0.6 + i / 6) % 1, q = along([[190, 560], [185, 430], [260, 290], [400, 330]], p); g += op(Math.sin(p * 3.14), circle(q[0], q[1], 9, i % 2 ? CB : CO, false, 1.8)); }
  for (i = 0; i < 3; i++) g += G(420, 330, 1, '<path d="M0 0 a14 14 0 0 1 28 0 a28 28 0 0 1 -56 0 a42 42 0 0 1 84 0 a52 52 0 0 1 -60 52" stroke="' + INK + '" stroke-width="7" fill="none" stroke-linecap="round" opacity="' + f(0.33 * S(u, 0.8, 1.4)) + '"/>', t * 200);
  return g + qMark(130, 260, (u - 0.1) / 0.4, t, 1);
});
// ══ الرسمة المشتركة: الدراع والكف من جوه ══
var QX = 312, QY = 525, QS = 1.03;
function inArm(t, o) { return paper() + ph(QX, QY, QS, Object.assign({ t: t, xr: 1 }, o)); }
shot(7, function (u, d) { var k = S(u, 2.4, 3.5); return [320, lerp(400, 760, k), lerp(1.25, 1.3, k)]; }, function (u, d, t) {
  var fl = 0.5 + 0.5 * Math.sin(t * 4), e = [0, 1, 2, 3].map(function (i) { return 1 - 0.75 * clamp(0.5 + 0.55 * Math.sin(t * 4 - i * 0.25)); });
  return inArm(t, { e: e, xr: 1, tend: S(u, 2.3, 3.0), flex: fl }) + op(1 - S(u, 2.9, 3.3), crossMark(545, 260, 0.9, (u - 2.0) / 0.4)) + LB(340, 790, 485, 690, "العضلات", ORANGE, S(u, 3.1, 3.6), 27) + LB(262, 860, 160, 965, "دراعك", CB, S(u, 3.4, 3.9), 27);
});
function doll(x, y, s, t) {   // عروسة خيوط بنت: فستان أزرق وضفاير
  var a = Math.sin(t * 4) * 16, b = Math.sin(t * 4 + 2) * 16, g = G(0, -170, 1, R(-80, -7, 160, 14, WOODD, 2.4, 6) + R(-7, -30, 14, 60, WOODD, 2.4, 6), Math.sin(t * 4) * 6);
  [[-76, -165, -66, 4 + a], [76, -165, 66, 4 + b], [-20, -165, -24, 96 + b], [20, -165, 24, 96 + a], [0, -145, 0, -88]].forEach(function (q) { g += line(q[0], q[1], q[2], q[3], INK, 1.8); });
  g += tube([[-14, 60], [-24, 96 + b], [-20, 130 + b * 0.5]], 11, "#e7c08c") + tube([[14, 60], [24, 96 + a], [20, 130 + a * 0.5]], 11, "#e7c08c") + E(-26, 136 + b * 0.5, 15, 8, RD, 2) + E(26, 136 + a * 0.5, 15, 8, RD, 2);
  g += tube([[-20, -14], [-46, 2 + a * 0.4], [-66, 6 + a]], 10, "#e7c08c") + tube([[20, -14], [46, 2 + b * 0.4], [66, 6 + b]], 10, "#e7c08c") + shape("M-20 -26 H20 L46 72 Q0 88 -46 72 Z", CB, true, 2.4) + circle(-10, 20, 5, "#fff", false, 0) + circle(14, 44, 5, "#fff", false, 0) + circle(-20, 56, 5, "#fff", false, 0);
  g += tube([[-26, -58], [-44, -36], [-40 + a * 0.3, -10]], 11, "#8a4f22") + tube([[26, -58], [44, -36], [40 + a * 0.3, -10]], 11, "#8a4f22") + circle(0, -56, 31, "#f0cfa4", false, 2.4) + shape("M-33 -56 C-34 -98 34 -98 33 -56 C20 -76 -20 -76 -33 -56 Z", "#8a4f22", false, 2.2) + circle(-11, -52, 3.6, INK, false, 0) + circle(11, -52, 3.6, INK, false, 0) + '<path d="M-9 -40 q9 8 18 0" stroke="' + INK + '" stroke-width="2.4" fill="none"/>' + circle(-19, -43, 5, "#e59a80", false, 0) + circle(19, -43, 5, "#e59a80", false, 0);
  return G(x, y, s, g);
}
shot(8, camPush(320, 530, 1, 1.03), function (u, d, t) {
  var m = S(u, 1.9, 2.5), fl = 0.5 + 0.5 * Math.sin(t * 4), e = [0, 1, 2, 3].map(function (i) { return 1 - 0.6 * clamp(0.5 + 0.55 * Math.sin(t * 4 - i * 0.7)); });
  return paper() + ph(lerp(QX, 170, m), lerp(QY, 540, m), lerp(QS, 0.92, m), { t: t, xr: 1, e: e, tend: 1, flex: fl, tg: hump(u, 0.7, 1.1, 1.8, 2.2) }) + LB(300, 430, 530, 480, "أوتار", CB, hump(u, 1.1, 1.5, 1.9, 2.1), 30) + (m > 0 ? G(lerp(780, 470, m), 560, 1, card(-145, -300, 290, 540, "#e6efe9") + doll(0, 10, 1.45, t)) : "");
});
var KX = 300, KY = 850, KS = 1.72;   // الكف مكبّر
function inPalm(t, o) { return paper() + ph(KX, KY, KS, Object.assign({ t: t, xr: 1, bones: 1 }, o)); }
shot(9, camMove([320, 540, 0.9], [325, 610, 1.18]), function (u, d, t) {
  var w = 0.5 + 0.5 * Math.sin(t * 3.4), ks = function (n, o) { return Array.apply(0, Array(n)).map(function (_, i) { return S(u, 1.7 + o + i * 0.22, 2.0 + o + i * 0.22); }); };
  return inPalm(t, { a: mixP(ALLJ, [-19, -7, 3, 17], w), D: ks(4, 0), P: ks(3, 0.5), dg: [w, w, w, w], pg: [1 - w, 1 - w, 1 - w] }) + LB(KX + 8 * KS, KY - 120 * KS, 172, 880, "عضم الكف", CB, S(u, 3.1, 3.7), 27);
});
shot(10, camPush(320, 560, 0.94, 0.99), function (u, d, t) {
  var c = S(u, 1.35, 1.75), o = clamp(u / 0.9) * (1 - c), sp = lerp(0.5 + 0.5 * Math.sin(Math.min(u, 1.2) * 3 - 1.2), 0.0, c) , g = inPalm(t, { a: mixP(ALLJ, [-21, -8, 3, 19], sp), D: [0, 1, 2, 3].map(function (i) { return S(u, 0, 0.2) * (1 - 0.7 * c); }), P: [0, 1, 2].map(function () { return 0.12 + 0.88 * c; }), dg: [o, o, o, o], pg: [c, c, c] });
  if (c < 0.5) DOR.forEach(function (q, i) { var p = interMid(KX, KY, KS, q, i === 0); g += G(p[0], p[1], 1.5, callout(["١", "٢", "٣", "٤"][i], 0, 0, (u - 0.1 - i * 0.18) / 0.3)); });
  else PAL.forEach(function (q, i) { var p = interMid(KX, KY, KS, q); g += G(p[0], p[1], 1.5, callout(["١", "٢", "٣"][i], 0, 0, (u - 1.6 - i * 0.18) / 0.3)); });
  return g + (c < 0.5 ? tag("٤ بتفتح", 320, 945, (u - 0.2) / 0.35, "#5c7a26", 38) : tag("٣ بتضم", 320, 945, (u - 1.55) / 0.35, RD, 38));
});
shot(11, camMove([320, 550, 0.92], [320, 560, 0.98]), function (u, d, t) {
  var k = S(u, 1.2, 2.1), h = S(u, 3.0, 3.5), a = mixP(VEE, SPL, k), p1 = interMid(KX, KY, KS, DOR[0], 1), p2 = interMid(KX, KY, KS, PAL[2]), x = tipP(KX, KY, KS, 3, a[3], 0.6), q = tipP(KX, KY, KS, 0, a[0], 0.55);
  return inPalm(t, { a: wob(a, t, 0.4), tint: [CO, CO, CB, CB], D: [1, 0.3, 0.3, 0.3 + 0.7 * h], P: [0.3, 0.3, 0.3 + 0.7 * h], dg: [k, 0, 0, h], pg: [0, 0, h] }) + curv(x[0] + 45, x[1] - 60, x[0] + 135, x[1] + 10, 24, "#5c7a26", S(u, 1.6, 2)) + LB(p1[0], p1[1], 498, 840, "بتشد السبابة", "#5c7a26", S(u, 1.5, 2.1), 24) + LB(p2[0], p2[1], 118, 900, "ماسكينهم", RD, S(u, 3.3, 3.9), 27) + lock(q[0] + 30, q[1], (u - 3.6) / 0.4, t);
});
shot(12, camMove([300, 700, 1.25], [320, 560, 1.0]), function (u, d, t) {
  return inArm(t, { a: wob(SPL, t, 0.8), bones: 0.5, D: [0.6, 0.6, 0.6, 0.6], P: [0.6, 0.6, 0.6], nerve: S(u, 0, 0.6), pulse: S(u, 0.4, 0.9) }) + LB(QX - 60 * QS, QY + 230 * QS, 118, 640, "العصب الزندي", NRVD, S(u, 2.3, 2.9), 25);
});
shot(13, camPush(320, 560, 1, 1.06), function (u, d, t) {
  var hit = 1.35, y = u < hit ? lerp(-60, 0, Math.pow(clamp(u / hit), 3)) : -16 * Math.abs(Math.sin((u - hit) * 9)) * Math.exp(-(u - hit) * 4), z = S(u, hit, hit + 0.1), X = 370, Y = 455, s = 0.86, eb = [X - 30, Y + 400], g = wall(t), j = z * 4 * Math.sin(t * 40);
  g += R(-60, 872, 760, 34, WOODC, 3, 4) + R(60, 906, 34, 240, WOODD, 2.6) + R(560, 906, 34, 240, WOODD, 2.6);
  var ad = "M" + (X + 6) + " " + (Y + 338) + " L-70 540", arm = '<path d="' + ad + '" stroke="' + INK + '" stroke-width="152" stroke-linecap="round"/><path d="' + ad + '" stroke="' + HOOD + '" stroke-width="146" stroke-linecap="round"/><path d="' + ad + '" stroke="url(#hatch)" stroke-width="146" stroke-linecap="round" opacity=".5"/>';
  g += '<g transform="translate(' + f(j) + ' ' + f(y) + ')">' + G(X, Y, 1, "") + clipD("M-100 -400 H900 V" + (Y + 345) + " H-100 Z", ph(X, Y, s, { t: t, xr: 0.4, a: wob(NEUT, t, 1 + 3 * z), nerve: 1, tint: [NRV, NRV, 0, 0], tk: [z, z, 0, 0] })) + arm + '<path d="M' + (X - 70) + ' ' + (Y + 262) + ' Q' + X + ' ' + (Y + 282) + ' ' + (X + 76) + ' ' + (Y + 326) + '" stroke="' + HOODD + '" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M' + (X - 55) + ' ' + (Y + 268) + ' Q' + (X - 62) + ' ' + (Y + 340) + ' ' + (X - 22) + ' ' + (Y + 396) + '" stroke="' + NRV + '" stroke-width="8" fill="none" stroke-dasharray="13 10" stroke-linecap="round"/>';
  if (z > 0) for (var i = 0; i < 3; i++) { var q = along(UN.concat(UN1.slice(1), [[-88, -270]]), clamp(((u - hit) * 1.3 + i / 3) % 1)); g += '<circle cx="' + f(X + q[0] * s) + '" cy="' + f(Y + q[1] * s) + '" r="40" fill="url(#glowO)"/>' + star(X + q[0] * s, Y + q[1] * s, 15, "#fff3c8", t * 5); }
  g += '</g>';
  if (z > 0) for (i = 0; i < 7; i++) { var a = 3.3 + i * 0.4, r = 60 + 16 * Math.sin(t * 20 + i); g += line(eb[0] + 30 + Math.cos(a) * r, eb[1] + 6 + Math.sin(a) * r * 0.8, eb[0] + 30 + Math.cos(a) * (r + 40), eb[1] + 6 + Math.sin(a) * (r + 40) * 0.8, ORANGE, 7); }
  return g + G(130, 330, pop((u - hit) / 0.3), star(0, 0, 118, NRV, 0.2) + T("آه!", 0, 18, 50, INK, 900));
});
shot(14, camMove([320, 800, 1.5], [320, 520, 1.12]), function (u, d, t) {
  var m = S(u, 1.9, 2.6);
  return paper() + '<circle cx="320" cy="430" r="380" fill="url(#glowW)"/>' + headIn(325, 500, 1.22, t, { mot: m, sig: S(u, 0, 0.4) }) + LB(312, 400, 440, 185, "منطقة الحركة", ORANGE, S(u, 2.3, 2.9), 27);
});
// 15: من ورا: النص الشمال بيحرك الإيد اليمين
shot(15, camPush(320, 540, 1, 1.05), function (u, d, t) {
  var g = paper(), l = S(u, 1.9, 2.4), hx = 250, hy = 380;
  g += shape("M30 1110 C24 880 34 730 100 690 C150 664 210 660 250 660 C300 660 350 666 396 690 C452 730 466 880 470 1110 Z", HOOD, true, 3);
  g += '<path d="M400 760 L520 900" stroke="' + INK + '" stroke-width="112" stroke-linecap="round"/><path d="M400 760 L520 900" stroke="' + HOOD + '" stroke-width="106" stroke-linecap="round"/><path d="M400 760 L520 900" stroke="url(#hatch)" stroke-width="106" stroke-linecap="round" opacity=".5"/>';
  g += ph(520, 580, 0.72, { t: t, a: wob(SPL, t, 1), sleeve: 1, back: 1, mir: 1, tint: [CO, CO, CB, CB], tk: [0.6, 0.6, 1, 1] });
  g += shape("M212 500 L208 680 C224 700 276 700 292 680 L288 500 Z", "#e6b495", false, 2.6);
  g += E(hx - 122, hy + 10, 16, 28, SKINB, 2.6) + E(hx + 122, hy + 10, 16, 28, SKINB, 2.6) + shape("M130 380 C126 270 180 216 250 216 C320 216 374 270 370 380 C368 470 316 530 250 530 C184 530 132 470 130 380 Z", "#7d5238", true, 3);
  var hemi = "M0 -122 C-60 -128 -98 -80 -98 -14 C-98 50 -56 92 -6 88 C-2 40 -2 -60 0 -122 Z", gy = '<path d="M-20 -104 C-40 -80 -16 -64 -36 -40 C-54 -20 -22 0 -34 26 C-42 48 -18 56 -20 78 M-62 -94 C-80 -66 -52 -52 -70 -24 C-84 0 -56 14 -66 44" stroke="' + BRND + '" stroke-width="4" fill="none" stroke-linecap="round"/>';
  g += G(hx, hy - 6, 1.06, tube([[0, 70], [0, 130], [0, 200], [0, 262]], 24, "#f0c9b6") + shape(hemi, l > 0.05 ? "#f0a678" : BRN, false, 3) + gy + '<path d="' + hemi + '" fill="' + CO + '" opacity="' + f(l * (0.3 + 0.2 * Math.sin(t * 6))) + '"/><g transform="scale(-1 1)">' + shape(hemi, BRN, false, 3) + gy + '</g>');
  var P = [[178, 330], [214, 420], [240, 500], [262, 560], [268, 650], [330, 730], [440, 820], [510, 880], [520, 740], [520, 580], [505, 420]], k = S(u, 2.2, 3.2);
  g += op(k, '<path d="' + smooth(P) + '" stroke="' + NRVD + '" stroke-width="12" fill="none" stroke-linecap="round"/><path d="' + smooth(P) + '" stroke="' + NRV + '" stroke-width="8" fill="none" stroke-linecap="round"/>');
  for (var i = 0; i < 5; i++) { var q = along(P, (t * 0.4 + i / 5) % 1); g += op(k, '<circle cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" r="26" fill="url(#glowO)"/>' + circle(q[0], q[1], 8, "#fff3c8", false, 1.6)); }
  return g + tag("الشمال", 105, 185, (u - 2.8) / 0.4, ORANGE, 32) + tag("اليمين", 520, 215, (u - 0.7) / 0.4, CB, 32);
});
var FN = ["الخنصر", "البنصر", "الوسطى", "السبابة"], FC = ["#d9a441", CO, CB, CG];
shot(16, camPush(320, 540, 1, 1.04), function (u, d, t) {
  var g = paper(), b = S(u, 2.2, 2.8), i;
  if (b < 1) { var p = card(60, 230, 520, 520); for (i = 0; i < 4; i++) { var x = 195 + (i % 2) * 250, y = 365 + (i > 1 ? 230 : 0), pr = Math.max(0, Math.sin(t * 5 - i * 1.5)) * 8; p += circle(x, y + 10, 66, INK, false, 0) + circle(x, y + pr, 64, FC[i], true, 3) + E(x - 18, y - 28 + pr, 20, 9, "rgba(255,255,255,.45)", 0) + T(FN[i], x, y + 110, 30, INK, 900); } g += op(1 - b, p + crossMark(320, 490, 5.2, (u - 1.0) / 0.4)); }
  if (b > 0) { var q = clipD("M40 170 H600 V930 H40 Z", '<rect x="40" y="170" width="560" height="760" fill="' + BRN + '"/>' + G(330, 640, 3.1, GYR.map(function (z) { return '<path d="' + z + '" stroke="' + BRND + '" stroke-width="3" fill="none" stroke-linecap="round" opacity=".5"/>'; }).join("") + '<path d="' + MOTP + '" fill="#f3c9a8" stroke="' + INK + '" stroke-width="1.6"/>'));
    [[330, 285], [295, 395], [275, 505], [245, 615]].forEach(function (c, i) { var r = 112 + 8 * Math.sin(t * 4 + i * 1.4), kk = pop((u - 2.6 - i * 0.18) / 0.35); q += '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + f(r * kk) + '" fill="' + FC[i] + '" opacity=".5" stroke="' + INK + '" stroke-width="2.6"/>'; });
    [[330, 285], [295, 395], [275, 505], [245, 615]].forEach(function (c, i) { q += LB(c[0] + 60, c[1], 510, c[1] + 10, FN[i], INK, S(u, 2.9 + i * 0.18, 3.3 + i * 0.18), 25); });
    g += op(b, q + '<rect x="40" y="170" width="560" height="760" fill="none" stroke="' + INK + '" stroke-width="3"/>') + tag("متداخلة", 320, 850, (u - 3.5) / 0.35, ORANGE, 38); }
  return g;
});
shot(17, camPush(320, 540, 1, 1.03), function (u, d, t) {
  var g = paper(); [["كوباية", 0.1], ["موبايل", 0.8], ["باب", 1.5]].forEach(function (q, i) { var k = pop((u - q[1]) / 0.35); if (k > 0) g += G(320, 270 + i * 268, k, card(-270, -124, 540, 248, ["#e6efe9", "#efe6d2", "#e8e3ee"][i]) + clipD("M-268 -122 H268 V122 H-268 Z", grip(20, 6, 0.86, i, S(u, q[1] + 0.2, q[1] + 0.7), t)) + (i < 2 ? T(q[0], -180, 14, 34, INK, 900) : "")); });
  var k = S(u, 2.7, 3.2); return g + op(k, [0, 1, 2].map(function (i) { return '<rect x="50" y="' + (146 + i * 268) + '" width="540" height="248" rx="14" fill="none" stroke="' + CG + '" stroke-width="' + f(8 + 4 * Math.sin(t * 6)) + '"/>'; }).join("")) + tag("كلهم مع بعض", 320, 962, (u - 3.6) / 0.35, "#5c7a26", 38);
});
shot(18, camPush(320, 545, 1, 1.03), function (u, d, t) {
  var on = S(u, 2.7, 3.0), dn = S(u, 4.0, 4.3), X = 290, Y = 1010, s = 1.2, a = mixP(ALLJ, [-3, -3, -1, 23], on), g = paper(), i3 = tipP(X, Y, s, 3, a[3], 1), i2 = tipP(X, Y, s, 2, a[2], 1);
  g += '<path d="M470 345 C470 430 ' + f(i3[0] + 60) + ' 440 ' + f(i3[0]) + ' ' + f(i3[1] + 8) + '" stroke="' + CG + '" stroke-width="8" fill="none" stroke-dasharray="16 12" stroke-dashoffset="' + f(-t * 60 * on) + '" opacity="' + f(0.3 + 0.7 * on) + '"/><path d="M170 345 C170 450 ' + f(i2[0] - 80) + ' 460 ' + f(i2[0]) + ' ' + f(i2[1] + 8) + '" stroke="' + CB + '" stroke-width="8" fill="none" stroke-dasharray="16 12" stroke-dashoffset="' + f(-t * 60 * (1 - dn)) + '" opacity="' + f(1 - 0.65 * dn) + '"/>';
  g += ph(X, Y, s, { t: t, a: wob(a, t, 2 * on * (1 - dn) + 0.4), sleeve: 1, tint: [0, 0, CB, CG], tk: [0, 0, 1 - 0.5 * dn, on] });
  g += tog(470, 265, on, "#5c7a26", "السبابة", on > 0.5 ? "شغّل" : "مقفول", (u - 0.3) / 0.4) + tog(170, 265, 1 - dn, CB, "اللي جنبها", dn > 0.5 ? "اهدى" : "شغّال", (u - 0.6) / 0.4);
  return g + (on > 0 ? curv(i3[0] - 40, i3[1] - 26, i3[0] + 58, i3[1] + 30, 22, "#5c7a26", S(u, 2.9, 3.3)) : "") + tag("في نفس اللحظة", 320, 440, (u - 5.0) / 0.35, ORANGE, 34);
});
shot(19, camMove([320, 560, 1.06], [320, 540, 0.98]), function (u, d, t) {
  var SK = ["#f2c7a6", "#c98d63", "#8a5a3c", "#e6b08a", "#f6d6bd", "#a8714b"], PO = [SPL, [-12, 2, 3, 20], VEE, [-3, -5, -2, 8], SPL, [-20, -4, 5, 17]], WB = [0.6, 5, 0.6, 5, 0.6, 5], g = paper();
  SK.forEach(function (c, i) { var x = 120 + (i % 3) * 200, y = 440 + (i > 2 ? 400 : 0), k = pop((u - i * 0.1) / 0.35); g += G(x, y, k, card(-94, -272, 188, 362, i % 2 ? "#efe6d2" : "#e6efe9") + clipD("M-92 -270 H92 V88 H-92 Z", ph(-24, 0, 0.55, { t: t + i, a: wob(PO[i], t + i, WB[i]), skin: c }))); });
  return g + (u < 2.4 ? tag("مش مشكلة", 320, 545, (u - 1.2) / 0.35, "#5c7a26", 40) : tag("الناس بتختلف", 320, 545, (u - 2.45) / 0.35, ORANGE, 38));
});
shot(20, camPush(320, 540, 1, 1.05), function (u, d, t) {
  var g = paper(), X = 320, Y = 1000, s = 1.5, act = Math.floor(t * 4) % 4, seq = [0, 2, 1, 3][act], fr = (t * 4) % 1, pr = Math.sin(fr * 3.14), i, X0 = -40;
  g += R(-600, 60, 1840, 90, "#5a2f22", 3) + R(-600, 150, 1840, 500, "#2a2622", 0);
  var tips = [0, 1, 2, 3].map(function (i) { return tipOf(X, Y, s, i); }), ki = tips.map(function (q) { return Math.floor((q[0] - X0) / 98); });
  for (i = -1; i < 9; i++) { var on = i === ki[seq] ? pr : 0; g += R(X0 + i * 98, 150, 96, 480 + 10 * on, on > 0.1 ? "#f6dfae" : "#fbf8ef", 2.6, 6); }
  for (i = -1; i < 9; i++) if ([1, 2, 4, 5, 6, 8].indexOf(i) >= 0) g += R(X0 + i * 98 - 28, 150, 56, 210, "#2a2622", 2.6, 5) + R(X0 + i * 98 - 18, 154, 12, 180, "#5a554d", 0, 5);
  g += '<circle cx="' + f(tips[seq][0]) + '" cy="' + f(tips[seq][1]) + '" r="80" fill="url(#glowO)" opacity="' + f(pr) + '"/>' + dhand(X, Y, s, { t: t, sleeve: 1, e: [0, 1, 2, 3].map(function (i) { return i === seq ? 1 - 0.08 * pr : 1; }), lift: [0, 1, 2, 3].map(function (i) { return i === seq ? 0 : 0.35; }), hot: seq });
  for (i = 0; i < 4; i++) { var p = (t * 0.6 + i / 4) % 1; g += op(Math.sin(p * 3.14), note(130 + i * 130 + 20 * Math.sin(p * 6), 330 - p * 170, 1.3, [ORANGE, CB, CG, RD][i], i % 2)); }
  return g + G(320, 880, pop((u - 0.1) / 0.35), card(-220, -52, 440, 104) + T("تمرين", 150, 12, 30, INK, 900) + R(-196, -17, 270, 34, "#e3d9c4", 2.4, 17) + R(74 - 270 * (0.1 + 0.9 * S(u, 0.2, 3.4)), -17, 270 * (0.1 + 0.9 * S(u, 0.2, 3.4)), 34, CG, 2.4, 17));
});
shot(21, camPush(320, 540, 1, 1.05), function (u, d, t) {
  var hz = lerp(1.1, 2.1, S(u, 1, 2)), w = ease(0.5 + 0.75 * Math.sin(u * hz * 3.14159)), a = mixP(VEE, SPL, w), tw = S(u, 2.6, 3.1), o = { t: t, a: a, sleeve: 1, tint: [CO, CO, CB, CB] }, g = glowBg(320, 480, 430);
  g += ph(lerp(290, 450, tw), lerp(830, 780, tw), lerp(1.35, 0.8, tw), o) + (tw > 0 ? ph(lerp(-250, 190, tw), 780, 0.8, Object.assign({}, o, { mir: 1, a: mixP(VEE, SPL, 1 - w) })) : "");
  return g + tag("الأصعب!", 320, 180, u < 1.0 ? (u - 0.1) / 0.35 : 0, ORANGE, 40) + (u >= 1.0 && u < 2.6 ? tag("بدّل بسرعة", 320, 180, (u - 1.0) / 0.35, CB, 36) : "") + (u >= 2.6 ? tag("بالإيدين سوا", 320, 260, (u - 2.8) / 0.35, ORANGE, 38) : "");
});
shot(22, camPush(320, 540, 1, 1.04), function (u, d, t) {
  var g = glowBg(320, 700, 430) + ph(300, 1010, 1.05, { t: t, a: mixP(VEE, SPL, ease(0.5 + 0.7 * Math.sin(t * 4))), sleeve: 1, tint: [CO, CO, CB, CB], rot: 5 * Math.sin(t * 3) });
  for (var i = 0; i < 4; i++) { var p = (t * 0.4 + i / 4) % 1; g += op(Math.sin(p * 3.14) * S(u, 0.4, 0.8), heart(i % 2 ? 585 : 60, 900 - p * 400, 0.9, "#e0424b")); }
  return g + tag("اكتبلي هنا", 320, 180, (u - 0.2) / 0.35, CB, 36) + cmt(320, 300, (u - 0.95) / 0.35, "عملتها من أول مرة", CG, t) + cmt(320, 430, (u - 1.95) / 0.35, "صوابعي عصلجت!", CO, t);
});
function handP(x, y, s, rot) { return G(x, y, s, shape("M0 0 L-8 -60 C-10 -76 8 -78 10 -62 L14 -20 L18 -30 C22 -44 38 -40 36 -26 L40 -30 C46 -42 60 -36 58 -22 L62 -24 C68 -34 82 -28 80 -14 L74 40 C70 60 54 70 34 70 L12 70 C0 60 -6 40 0 0 Z", SKINB, false, 2.4), rot); }
shot(23, camMove([320, 540, 1.0], [320, 530, 1.05]), function (u, d, t) {
  var tp = 2.25, pr = u > tp, s = paper() + pageCard(t, pr, pop((u - 0.05) / 0.4)), hp = ease((u - (tp - 0.7)) / 0.6) - ease((u - (tp + 0.35)) / 0.6), hx = lerp(600, 470, hp), hy = lerp(900, 670, hp) + (Math.abs(u - tp) < 0.1 ? 8 : 0);
  s += likeIcon(130, 890, (u - 1.6) / 0.35, t); for (var i = 0; i < 3; i++) { var q = (t * 0.7 + i / 3) % 1; s += op(ease((u - 1.7) / 0.3) * (1 - q), heart(130 + (i - 1) * 40, 830 - q * 120, 0.5, "#e0424b")); }
  if (pr) s += sparkle(450, 655, t, ease((u - tp) / 0.4), 6, 170); if (hp > 0.01) s += handP(hx, hy, 1.1, -20); return s;
});
