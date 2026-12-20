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
// غشاء البكارة فين بالظبط؟: مشهد لكل سطر (0 لـ22)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص (320, 522).
// رسمات مشتركة: قطاع جانبي تعليمي للحوض pelvisSec() (الوش ناحية الشمال)، ومنظر الغشاء من قدام hymenF() بأشكاله.

var SKINP = "#f1d2bd", UTER = "#d98c86", UTERD = "#b86a66", CAV = "#9c4a4c", VAG = "#e7a3a6", VAGD = "#c97b80", BLAD = "#f3e2a0", RECT = "#cfa184", RECTD = "#a87a5f";
var HYM = "#f6cfcb", HYMD = "#e3a7a4", MUC = "#e8aaa8", HOLE = "#7a3a3e", GERMC = "#7aa64a", GERMC2 = "#b0577a", COATW = "#fbfaf2";

// ── قطاع الحوض من الجنب ──
// o.hl: "ut" | "vag" | "hym" توهج على جزء، o.flow: دم الدورة نازل، o.closed: غشاء مقفول، o.trap: دم محبوس (0..1)، o.pain: موجات وجع، o.germ: ميكروبات عند المدخل
var VAGP = [[372, 602], [362, 668], [348, 736], [334, 796], [322, 842]];   // من عنق الرحم للمدخل
var HYMP = [324, 830];                                                    // مكان الغشاء: على المدخل
function pelvisSec(t, o) {
  o = o || {}; var s = "", pulse = 0.55 + 0.45 * Math.sin(t * 4);
  var BODY = "M130 170 C104 360 100 560 150 700 C180 790 250 852 320 862 C400 868 470 842 520 792 C582 720 592 560 562 400 L548 170 Z";
  s += legsSide(t);
  s += shape(BODY, SKINP, false, 3);
  s += clipD(BODY, '<rect x="0" y="0" width="700" height="1000" fill="url(#hatch)" opacity=".18"/>' + line(100, 170, 600, 170, INK, 2.4, ' stroke-dasharray="10 8"'));
  // مصارين خفيفة فوق
  for (var i = 0; i < 4; i++) s += op(0.55, '<path d="M' + (200 + i * 70) + ' 230 c30 -30 60 30 30 60 c-30 30 30 60 50 30" stroke="#d9b9a0" stroke-width="16" fill="none" stroke-linecap="round"/>');
  // العضمة العجزية (ورا)
  var SAC = [[505, 240], [512, 340], [508, 450], [494, 560], [476, 660], [454, 736], [432, 782]];
  for (var j = 0; j < SAC.length; j++) { var w = 30 - j * 2.6; s += G(SAC[j][0], SAC[j][1], 1, R(-w, -24, w * 2, 44, BONE, 2.2, 8), -10 + j * 9); }
  // المستقيم
  s += tube([[446, 380], [436, 520], [420, 660], [406, 780], [398, 850]], 30, RECT);
  // عضمة العانة (قدام)
  s += G(196, 694, 1, E(0, 0, 26, 48, BONE, 2.6) + '<ellipse cx="0" cy="0" rx="14" ry="34" fill="url(#hatch)" opacity=".5"/>', -18);
  // المثانة وقناة البول
  s += tube([[262, 640], [262, 720], [258, 790], [254, 846]], 8, BLAD);
  s += E(252, 600, 64, 52, BLAD, 2.6);
  // الرحم (مايل لقدام فوق المثانة)
  var ut = G(318, 498, 1, shape("M-90 -46 C-110 -100 -10 -120 40 -82 C80 -52 92 -6 74 30 C64 52 50 66 56 104 L34 110 C26 80 6 66 -20 52 C-60 34 -80 0 -90 -46 Z", UTER, true, 2.8)
    + shape("M-62 -50 C-50 -76 4 -82 30 -62 C50 -46 52 -18 40 6 C34 20 30 34 44 92 C26 60 0 44 -24 30 C-48 16 -66 -16 -62 -50 Z", CAV, false, 1.6), 0);
  // الأنبوبة والمبيض
  s += '<path d="M380 452 C420 420 440 380 412 360" stroke="' + UTERD + '" stroke-width="7" fill="none" stroke-linecap="round"/>' + E(430, 392, 22, 15, "#f0c9a8", 2);
  s += ut;
  // المهبل: قناة من عنق الرحم للمدخل
  s += tube(VAGP, 30, VAG) + '<path d="' + smooth(VAGP) + '" stroke="' + VAGD + '" stroke-width="3" fill="none" stroke-dasharray="2 6" stroke-linecap="round"/>';
  // الدم المحبوس (غشاء مقفول): القناة بتنتفخ
  if (o.trap > 0) { var k = clamp(o.trap); s += G(345, 760, 1, E(0, 0, 26 + 22 * k, 40 + 48 * k, "#8e2f34", 2.4), -18) + op(k, G(345, 760, 1, E(-6, -8, 10 + 6 * k, 18 + 14 * k, "#b8483e", 0), -18)); }
  // الغشاء: حلقة صغيرة على المدخل
  var hc = o.closed ? "#c97b80" : HYM;
  s += G(HYMP[0], HYMP[1], 1, (o.closed ? E(0, 0, 19, 6, hc, 2.2) : E(0, 0, 19, 6, hc, 2.2) + E(0, 0, 8, 2.6, HOLE, 0)), -18);
  // توهجات
  if (o.hl === "ut") s += G(318, 498, 1, '<ellipse cx="-6" cy="-6" rx="120" ry="100" fill="url(#glowO)" opacity="' + f(0.55 * pulse) + '"/>');
  if (o.hl === "vag") s += op(0.5 + 0.5 * pulse, '<path d="' + smooth(VAGP) + '" stroke="' + ORANGE + '" stroke-width="10" fill="none" stroke-linecap="round" opacity=".55"/>');
  if (o.hl === "hym") s += '<circle cx="' + HYMP[0] + '" cy="' + HYMP[1] + '" r="' + f(26 + 8 * pulse) + '" fill="none" stroke="' + ORANGE + '" stroke-width="4"/>';
  // دم الدورة نازل من الرحم للمدخل وبيطلع من الفتحة
  if (o.flow) { var P = [[350, 520], [366, 580]].concat(VAGP).concat([[314, 880], [312, 930]]); s += flow(P, t, 7, "#b8483e", 0.32, 6, 1, INK); }
  // موجات وجع في أسفل البطن
  if (o.pain > 0) for (var q = 0; q < 3; q++) { var p = (t * 0.8 + q / 3) % 1; s += op(o.pain * (1 - p), '<circle cx="300" cy="560" r="' + f(60 + p * 180) + '" fill="none" stroke="' + ORANGE + '" stroke-width="4" stroke-dasharray="14 10"/>'); }
  // ميكروبات بتخبط في المدخل وترجع
  if (o.germ > 0) for (var g = 0; g < 3; g++) { var gp = Math.abs(Math.sin(t * 2 + g * 1.4)); s += op(o.germ, germ(260 + g * 50, 930 - gp * 50, 0.9, t + g, g % 2 ? GERMC2 : GERMC)); }
  return s;
}

// الرجلين من الجنب (واقفة، الوش ناحية الشمال): رجل بعيدة أغمق ورا، ورجل قريبة قدامها، لحد القدم عند y = 1900
var SKINL = "#e8bfa6", SKINL2 = "#d9ab90";
function legsSide(t) {
  // الرجل: من الفخد (عريض قد الحوض) للركبة للسمانة للقدم، والقدم لقدام (شمال)
  var leg = "M128 620 C118 820 160 1080 200 1300 C210 1380 214 1520 224 1680 C230 1760 236 1810 240 1850 C200 1856 150 1864 122 1878 C104 1890 112 1914 150 1914 L360 1914 C368 1890 366 1860 352 1830 C350 1760 360 1700 390 1600 C420 1500 430 1430 400 1360 C384 1330 380 1310 384 1290 C430 1100 520 960 548 760 C556 700 560 660 562 620 Z";
  var g = G(34, 6, 1, shape(leg, SKINL2, true, 2.6));
  g += shape(leg, SKINL, false, 3) + clipD(leg, '<rect x="0" y="0" width="700" height="2000" fill="url(#hatch)" opacity=".12"/>');
  g += '<path d="M206 1296 C260 1330 340 1330 400 1296" stroke="' + INK + '" stroke-width="2" fill="none" opacity=".45"/>' + E(214, 1290, 14, 22, "none", 1.8, ' opacity=".45"') + '<path d="M548 840 C520 900 470 920 430 910" stroke="' + INK + '" stroke-width="2" fill="none" opacity=".45"/>';
  g += '<path d="M236 1850 C250 1880 300 1890 360 1880" stroke="' + INK + '" stroke-width="2" fill="none" opacity=".4"/>';
  return g;
}

// ── الرحم من قدام (رسم تعليمي): الرحم والأنابيب والمبايض والمهبل، والغشاء على المدخل تحت ──
// o.hl: "ut" | "vag" | "hym"، o.flow: دم الدورة نازل، o.closed: غشاء مقفول، o.trap: دم محبوس (0..1)، o.pain: موجات وجع
var HYMY = 984;
function tubeSide(sx) {   // أنبوبة ومبيض في ناحية (sx = 1 يمين، -1 شمال)
  var P = [[320 + sx * 125, 330], [320 + sx * 175, 292], [320 + sx * 235, 290], [320 + sx * 268, 330], [320 + sx * 266, 392]];
  var g = tube(P, 20, UTER) + '<path d="' + smooth(P) + '" stroke="' + UTERD + '" stroke-width="2" fill="none" stroke-dasharray="3 6"/>';
  var e = P[4]; for (var i = -2; i <= 2; i++) g += line(e[0] + i * 6, e[1], e[0] + i * 11, e[1] + 26, INK, 2.4) + line(e[0] + i * 6, e[1], e[0] + i * 11, e[1] + 26, UTER, 1.2);
  g += line(320 + sx * 140, 420, 320 + sx * 190, 446, UTERD, 4);
  g += E(320 + sx * 212, 452, 44, 30, "#f0dca0", 2.6);
  for (var j = 0; j < 4; j++) g += circle(320 + sx * (196 + (j % 2) * 22), 444 + Math.floor(j / 2) * 14, 7, "#fbf3d4", false, 1.4);
  return g;
}
function frontUt(t, o) {
  o = o || {}; var s = "", pulse = 0.55 + 0.45 * Math.sin(t * 4), tr = clamp(o.trap || 0), vw = 1 + 0.35 * tr;
  s += tubeSide(-1) + tubeSide(1);
  var VO = "M" + f(320 - 92 * vw) + " 640 C" + f(320 - 102 * vw) + " 720 " + f(320 - 96 * vw) + " 900 230 1000 L410 1000 C" + f(320 + 96 * vw) + " 900 " + f(320 + 102 * vw) + " 720 " + f(320 + 92 * vw) + " 640 C380 612 260 612 " + f(320 - 92 * vw) + " 640 Z";
  var VI = "M" + f(320 - 64 * vw) + " 660 C" + f(320 - 74 * vw) + " 740 " + f(320 - 70 * vw) + " 900 258 990 L382 990 C" + f(320 + 70 * vw) + " 900 " + f(320 + 74 * vw) + " 740 " + f(320 + 64 * vw) + " 660 Z";
  s += shape(VO, VAG, true, 3) + shape(VI, "#f6d3d3", false, 2);
  for (var r = 0; r < 7; r++) { var yy = 700 + r * 40; s += '<path d="M' + f(320 - 82 * vw) + ' ' + yy + ' q8 6 0 14 M' + f(320 + 82 * vw) + ' ' + yy + ' q-8 6 0 14" stroke="' + VAGD + '" stroke-width="2" fill="none"/>'; }
  if (tr > 0) s += clipD(VI, '<rect x="200" y="' + f(990 - 320 * tr) + '" width="240" height="400" fill="#8e2f34"/>' + op(0.6, '<path d="M240 ' + f(990 - 320 * tr + 10) + ' q40 -10 80 0 t80 0" stroke="#b8483e" stroke-width="5" fill="none"/>'));
  var UO = "M170 330 C170 298 196 290 226 300 L414 300 C444 290 470 298 470 330 C470 440 430 520 386 578 C372 598 368 620 368 690 C368 706 272 706 272 690 C272 620 268 598 254 578 C210 520 170 440 170 330 Z";
  s += shape(UO, UTER, true, 3);
  s += shape("M206 330 L434 330 C424 420 380 500 350 540 C340 554 336 566 336 580 L304 580 C304 566 300 554 290 540 C260 500 216 420 206 330 Z", UTERD, false, 2);
  s += shape("M226 344 L414 344 L334 556 L306 556 Z", "#f7e3df", false, 2);
  s += line(320, 580, 320, 700, CAV, 3);
  var hc = o.closed ? "#d98c8c" : HYM;
  if (o.closed) s += R(232, HYMY - 7, 176, 14, hc, 2.4, 7);
  else s += shape("M230 " + (HYMY - 8) + " C260 " + (HYMY - 8) + " 296 " + (HYMY - 4) + " 304 " + HYMY + " C296 " + (HYMY + 6) + " 260 " + (HYMY + 8) + " 230 " + (HYMY + 8) + " Z", hc, false, 2.2) + shape("M410 " + (HYMY - 8) + " C380 " + (HYMY - 8) + " 344 " + (HYMY - 4) + " 336 " + HYMY + " C344 " + (HYMY + 6) + " 380 " + (HYMY + 8) + " 410 " + (HYMY + 8) + " Z", hc, false, 2.2);
  if (o.hl === "ut") s += '<ellipse cx="320" cy="420" rx="200" ry="170" fill="url(#glowO)" opacity="' + f(0.5 * pulse) + '"/>';
  if (o.hl === "vag") s += op(0.4 + 0.4 * pulse, '<path d="' + VI + '" fill="none" stroke="' + ORANGE + '" stroke-width="7"/>');
  if (o.hl === "hym") s += '<ellipse cx="320" cy="' + HYMY + '" rx="' + f(104 + 8 * pulse) + '" ry="' + f(26 + 4 * pulse) + '" fill="none" stroke="' + ORANGE + '" stroke-width="5"/>';
  if (o.flow) s += flow([[320, 470], [320, 560], [320, 700], [318, 820], [322, 940], [320, 1000], [320, 1100]], t, 7, "#b8483e", 0.3, 7, 1, INK);
  if (o.pain > 0) for (var q = 0; q < 3; q++) { var p = (t * 0.8 + q / 3) % 1; s += op(o.pain * (1 - p), '<circle cx="320" cy="560" r="' + f(80 + p * 220) + '" fill="none" stroke="' + ORANGE + '" stroke-width="4" stroke-dasharray="14 10"/>'); }
  return s;
}

function germ(x, y, s, t, col) { var g = E(0, 0, 14, 9, col || GERMC, 2); for (var i = 0; i < 6; i++) { var a = i / 6 * 6.283 + Math.sin(t * 3) * 0.2; g += line(Math.cos(a) * 14, Math.sin(a) * 9, Math.cos(a) * 20, Math.sin(a) * 14, INK, 1.4); } g += circle(-4, -2, 2.4, INK, false, 0) + circle(4, -2, 2.4, INK, false, 0); return G(x, y, s, g, Math.sin(t * 2) * 20); }

// ── الغشاء من قدام (رسم تعليمي مبسّط) ──
// type: "ring" حلقي، "cres" هلالي، "crib" مصفاة، "closed" مقفول. o.st: قد إيه بيتمط (0..1)، o.th: السُمك (0.4 رقيق .. 1.6 تخين)، o.hole: حجم الفتحة، o.drops: نقط دم نازلة من الفتحة
function hymenF(x, y, s, type, t, o) {
  o = o || {}; var st = 1 + (o.st || 0) * 0.22 * (0.5 + 0.5 * Math.sin(t * 3)), th = o.th == null ? 1 : o.th, hole = o.hole == null ? 1 : o.hole, g = "";
  g += E(0, 0, 150, 190, MUC, 3) + '<ellipse cx="0" cy="0" rx="150" ry="190" fill="url(#hatch)" opacity=".25"/>';
  g += E(0, 0, 112, 150, HYM, 2.6);
  var hx = 70 - 28 * (th - 1), hy = 100 - 34 * (th - 1);   // كل ما يتخن، الفتحة بتصغر
  hx *= st * hole; hy *= st * hole;
  if (type === "ring") g += E(0, 0, hx * 0.62, hy * 0.62, HOLE, 2.4);
  if (type === "cres") g += shape("M" + f(-hx * 0.75) + " " + f(-hy * 0.15) + " C" + f(-hx * 0.75) + " " + f(-hy * 1.0) + " " + f(hx * 0.75) + " " + f(-hy * 1.0) + " " + f(hx * 0.75) + " " + f(-hy * 0.15) + " C" + f(hx * 0.6) + " " + f(hy * 0.35) + " " + f(-hx * 0.6) + " " + f(hy * 0.35) + " " + f(-hx * 0.75) + " " + f(-hy * 0.15) + " Z", HOLE, false, 2.4);
  if (type === "crib") { var H = [[-30, -50], [22, -58], [-44, 4], [6, -6], [44, 8], [-20, 54], [28, 56]]; for (var i = 0; i < H.length; i++) g += circle(H[i][0] * st, H[i][1] * st, 11 * hole, HOLE, false, 2); }
  if (type === "closed") g += '<ellipse cx="0" cy="0" rx="60" ry="84" fill="' + HYMD + '" opacity=".5"/>';
  // خطوط سُمك خفيفة
  g += E(0, 0, 112 - 10 * th, 150 - 12 * th, "none", 1.4, ' stroke-dasharray="4 6" opacity=".5"');
  if (o.drops) for (var d = 0; d < 3; d++) { var p = (t * 0.7 + d / 3) % 1; g += op(1 - p * 0.6, dropS(0, -10 + p * 230, 0.42, "#b8483e")); }
  return G(x, y, s, g);
}

// بصمة صباع
function fprint(x, y, s, t) { var g = ""; for (var i = 1; i < 9; i++) g += '<ellipse cx="0" cy="' + f(i * 2) + '" rx="' + (i * 11) + '" ry="' + (i * 14) + '" fill="none" stroke="' + BLUE + '" stroke-width="3" stroke-dasharray="' + (30 + i * 6) + ' 8"/>'; return G(x, y, s, g, t * 20); }

// كارت فيه شكل من أشكال الغشاء واسمه
function typeCard(x, y, k, type, name, t, o) { k = pop(k); if (k <= 0) return ""; return G(x, y, k, card(-95, -150, 190, 290) + hymenF(0, -24, 0.52, type, t, o) + T(name, 0, 118, 28, INK, 900)); }

// دكتور من قدام (بالطو أبيض وسماعة ونضارة)
function doctorF(x, y, s, t, o) {
  o = o || {}; var nod = Math.sin(t * 4) * 5 * (o.nod || 0), g = "";
  g += shape("M-150 260 C-150 140 -110 90 0 90 C110 90 150 140 150 260 Z", COATW, true, 3) + shape("M-34 92 L0 160 L34 92 Z", "#6f9f94", false, 2.4);
  g += line(-30, 100, -60, 260, INK, 2) + line(30, 100, 60, 260, INK, 2);
  g += '<path d="M-44 100 C-60 170 -10 200 0 200 C10 200 60 170 44 100" stroke="#3b3f46" stroke-width="5" fill="none"/>' + circle(0, 204, 12, STEEL, false, 2.4);
  var h = R(-22, 50, 44, 50, SKINB, 2.4, 8) + E(0, 0, 66, 78, SKINB, 2.8);
  h += shape("M-66 -10 C-74 -70 -30 -98 4 -94 C46 -92 76 -64 66 -8 C56 -40 30 -52 0 -50 C-30 -50 -56 -40 -66 -10 Z", "#3a2a22", false, 2.4);
  h += circle(-26, 4, 18, "none", false, 3) + circle(26, 4, 18, "none", false, 3) + line(-8, 4, 8, 4, INK, 3) + circle(-26, 6, 4, INK, false, 0) + circle(26, 6, 4, INK, false, 0);
  h += '<path d="M-20 40 Q0 54 20 40" stroke="' + INK + '" stroke-width="3" fill="none" stroke-linecap="round"/>' + E(-44, 28, 9, 5, BLUSH, 0) + E(44, 28, 9, 5, BLUSH, 0);
  g += G(0, 0, 1, h, nod);
  return G(x, y, s, g);
}

// بيبي مولود ملفوف من قدام
function bundle(x, y, s, t) {
  var g = shape("M-90 -40 C-110 60 -80 190 0 200 C80 190 110 60 90 -40 C70 -100 -70 -100 -90 -40 Z", "#f3c9d2", true, 3);
  g += '<path d="M-80 20 C-20 60 40 40 86 0 M-70 100 C-10 130 50 110 84 80" stroke="' + INK + '" stroke-width="2" fill="none" opacity=".6"/>';
  g += E(0, -40, 56, 52, SKINB, 2.6) + '<path d="M-20 -40 q8 -6 14 0 M8 -40 q8 -6 14 0" stroke="' + INK + '" stroke-width="3" fill="none" stroke-linecap="round"/>' + E(-28, -22, 8, 5, BLUSH, 0) + E(28, -22, 8, 5, BLUSH, 0) + circle(0, -16, 4, "#c4535a", false, 0);
  g += shape("M-50 -60 C-60 -110 60 -110 50 -60 C30 -86 -30 -86 -50 -60 Z", "#f3c9d2", false, 2.4);
  return G(x, y + Math.sin(t * 2) * 3, s, g, Math.sin(t * 1.5) * 3);
}

// جزيء هرمون (سداسي)
function hexM(x, y, s, col, t) { var P = []; for (var i = 0; i < 6; i++) { var a = i / 6 * 6.283 + 0.52; P.push([Math.cos(a) * 22, Math.sin(a) * 22]); } return G(x, y, s, shape(poly(P) + " Z", col || "#f2c14e", false, 2.4) + circle(0, 0, 6, "#fff", false, 1.6), t * 40); }

// باب صغير بيتفتح ويتقفل
function door(x, y, s, open) { var w = 120 * (1 - 0.8 * open); return G(x, y, s, R(-70, -170, 140, 240, "#e6d6b6", 3, 6) + R(-60, -160, 120, 230, "#5a4636", 2, 2) + shape("M-60 -160 L" + f(-60 + w) + " " + f(-160 + 14 * open) + " L" + f(-60 + w) + " " + f(70 - 14 * open) + " L-60 70 Z", "#b98a54", true, 2.6) + circle(-60 + w - 14, -40, 6, "#f2c14e", false, 2)); }

// مشرط صغير
function scalpel(x, y, s, rot) { return G(x, y, s, R(-90, -9, 110, 18, STEEL, 2.4, 6) + shape("M20 -9 L70 -9 C84 -4 84 6 70 9 L20 9 Z", "#e9eef2", false, 2.4), rot || 0); }

var CAM = [320, 540, 1.0];

// 0: غشاء البكارة… هو فين بالظبط؟ وهل فعلًا مقفول زي الباب؟
shot(0, camMove([320, 540, 1.0], [320, 530, 1.08]), function (u, d, t) {
  var s = paper();
  s += qMark(200, 470, u / 0.4, t, 1.6);
  s += door(450, 560, 1.1, u > 2.0 ? 0.5 + 0.5 * Math.sin((u - 2.0) * 4) : 0);
  s += tag("فين بالظبط؟", 200, 690, (u - 0.6) / 0.4, ORANGE, 32) + tag("مقفول؟", 450, 740, (u - 2.2) / 0.4, BLUE, 32);
  return s;
});
// 1: طب ليه ناس فاكرينه جوه في العمق، وناس فاكرينه ورقة بتتقطع؟
shot(1, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var s = paper();
  var a = pop(u / 0.35), b = pop((u - 1.6) / 0.35);
  if (a > 0) s += G(180, 470, a, card(-140, -180, 280, 330) + R(-30, -140, 60, 220, VAG, 2.4, 30) + arrow(0, -130 + 30 * Math.sin(t * 3), 0, 60 + 20 * Math.sin(t * 3), ORANGE, 6, 1) + T("في العمق؟", 0, 130, 28, INK, 900));
  if (b > 0) { var tr = 6 + 8 * Math.abs(Math.sin(t * 3)); s += G(460, 470, b, card(-140, -180, 280, 330) + G(-tr, 0, 1, shape("M-90 -120 L0 -120 L-14 -60 L8 -10 L-10 40 L0 90 L-90 90 Z", "#fbfaf2", true, 2.4), -tr) + G(tr, 0, 1, shape("M10 -120 L90 -120 L90 90 L10 90 L-2 40 L18 -10 L-4 -60 Z", "#fbfaf2", true, 2.4), tr) + T("ورقة بتتقطع؟", 0, 130, 28, INK, 900)); }
  s += qMark(320, 820, (u - 2.6) / 0.4, t, 0.8);
  return s;
});
// 2: بص، الجهاز التناسلي للست من جوه فيه الرحم، ونازل منه لبرّه قناة اسمها المهبل.
shot(2, camMove([320, 640, 0.92], [320, 650, 1.0]), function (u, d, t) {
  var s = paper() + op(ease(u / 0.8), frontUt(t, { hl: u > 4.2 ? "vag" : u > 2.2 ? "ut" : "" }));
  s += label(230, 470, 110, 600, "الرحم", OLIVE, ease((u - 2.4) / 0.5), 30);
  s += label(400, 840, 480, 1010, "المهبل", BLUE, ease((u - 4.4) / 0.5), 30);
  s += label(540, 460, 560, 600, "المبيض", "#7d7466", ease((u - 1.0) / 0.5), 22) + label(100, 340, 210, 210, "الأنبوبة", "#7d7466", ease((u - 1.3) / 0.5), 22);
  return s;
});
// 3: غشاء البكارة مش جوه الرحم، ولا في نص المهبل.
shot(3, camMove([320, 650, 1.0], [320, 660, 1.04]), function (u, d, t) {
  var s = paper() + frontUt(t, {});
  s += crossMark(320, 440, 1.3, (u - 0.6) / 0.3) + crossMark(320, 820, 1.1, (u - 1.8) / 0.3);
  s += tag("مش في الرحم", 320, 200, (u - 0.8) / 0.4, ORANGE, 30) + tag("مش في النص", 520, 900, (u - 2.0) / 0.4, ORANGE, 26);
  return s;
});
// 4: هو موجود على مدخل المهبل بالظبط، على بعد حوالي سنتيمتر أو اتنين من برّه.
shot(4, camMove([320, 650, 1.0], [320, 900, 1.75]), function (u, d, t) {
  var s = paper() + frontUt(t, { hl: u > 0.6 ? "hym" : "" });
  var k = ease((u - 2.6) / 0.5);
  if (k > 0) s += op(k, line(210, 924, 210, 984, INK, 3) + line(202, 924, 218, 924, INK, 3) + line(202, 984, 218, 984, INK, 3) + T("١ لـ ٢ سم", 196, 912, 17, BLUE, 900));
  s += op(ease((u - 1.0) / 0.4), line(320, HYMY + 10, 320, 1062, INK, 2.4) + circle(320, HYMY, 5, ORANGE, false, 2)) + tag("غشاء البكارة", 320, 1100, (u - 1.2) / 0.4, ORANGE, 26);
  return s;
});
// 5: وهو مش غشاء مقفول، ده طبقة رقيقة ومرنة على شكل حلقة أو هلال حوالين الفتحة.
shot(5, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var s = paper(), sw = ease((u - 3.4) / 0.5);
  s += op(1 - sw, hymenF(320, 500, 1.4 * pop(u / 0.4), "ring", t, { st: ease((u - 1.4) / 0.6) }));
  s += op(sw, hymenF(320, 500, 1.4, "cres", t, { st: 1 }));
  s += crossMark(150, 260, 0.8, (u - 0.4) / 0.3) + T("مقفول", 150, 340, 32, ORANGE, 900, "middle").replace("<text", '<text opacity="' + f(clamp((u - 0.4) / 0.3)) + '"');
  s += tag("رقيقة ومرنة", 320, 850, (u - 1.6) / 0.4, OLIVE, 30) + tag(sw > 0.5 ? "هلال" : "حلقة", 520, 260, (u - 2.6) / 0.4, BLUE, 30);
  return s;
});
// 6: وفي النص فيه فتحة طبيعية، عشان دم الدورة الشهرية يعرف ينزل.
shot(6, camMove([320, 680, 1.0], [320, 700, 1.04]), function (u, d, t) {
  var s = paper() + frontUt(t, { flow: u > 1.2 });
  s += inset(530, 850, 100, hymenF(0, 0, 0.5, "ring", t, { drops: u > 0.6 }), (u - 0.3) / 0.4);
  s += tag("فتحة طبيعية", 520, 1000, (u - 0.6) / 0.4, OLIVE, 24) + tag("دم الدورة", 320, 250, (u - 1.8) / 0.4, ORANGE, 28);
  return s;
});
// 7: وشكله بيختلف من بنت للتانية، زي بصمة الصباع.
shot(7, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var s = paper();
  s += hymenF(200, 500, 0.85 * pop(u / 0.4), u % 2 < 1 ? "ring" : "cres", t, {});
  s += G(460, 500, pop((u - 1.2) / 0.4), card(-120, -150, 240, 300) + fprint(0, 0, 1, t));
  s += T("≠", 330, 520, 70, ORANGE, 900);
  s += tag("بصمة الصباع", 460, 760, (u - 1.6) / 0.4, BLUE, 28);
  return s;
});
// 8: فيه الحلقي، وفيه الهلالي، وفيه اللي فيه فتحات صغيرة كتير زي المصفاة.
shot(8, camMove([320, 540, 1.0], [320, 540, 1.04]), function (u, d, t) {
  var s = paper();
  s += typeCard(522, 500, u / 0.35, "ring", "حلقي", t, { st: 0.6 });
  s += typeCard(320, 500, (u - 1.3) / 0.35, "cres", "هلالي", t, { st: 0.6 });
  s += typeCard(118, 500, (u - 2.6) / 0.35, "crib", "مصفاة", t, { st: 0.6 });
  return s;
});
// 9: وكمان سُمكه ومرونته بيختلفوا، في بنات عندهم رقيق جدًا وبنات عندهم مطاطي.
shot(9, camMove([320, 540, 1.0], [320, 530, 1.05]), function (u, d, t) {
  var s = paper(), k = ease((u - 1.2) / 3.2);
  s += hymenF(320, 450, 1.2, "ring", t, { th: lerp(0.4, 1.6, 0.5 + 0.5 * Math.sin(u * 1.4)), st: 0.8 });
  var sx = lerp(520, 120, 0.5 + 0.5 * Math.sin(u * 1.4));
  s += R(100, 820, 440, 16, "#e4d8c0", 2.4, 8) + circle(sx, 828, 22, ORANGE, false, 3);
  s += T("رقيق", 520, 900, 28, BLUE, 900) + T("مطاطي", 120, 900, 28, OLIVE, 900);
  return s;
});
// 10: ونادرًا جدًا، حوالي بنت من كل ألفين، بيكون الغشاء مقفول خالص من غير فتحة.
shot(10, camMove([320, 540, 1.0], [320, 540, 1.04]), function (u, d, t) {
  var s = paper(), sw = ease((u - 3.0) / 0.5);
  if (sw < 1) { var g = "", n = 0, sh = clamp(u / 1.4); for (var r = 0; r < 26; r++) for (var c = 0; c < 20; c++) { n++; if (n / 520 > sh) continue; var hit = r === 13 && c === 9; g += '<circle cx="' + (130 + c * 20) + '" cy="' + (290 + r * 20) + '" r="' + (hit ? 9 : 6) + '" fill="' + (hit ? ORANGE : "#cdbfa3") + '"' + (hit ? ' stroke="' + INK + '" stroke-width="2"' : "") + '/>'; } s += op(1 - sw, g + (u > 1.4 ? ring(310, 550, 26 + 4 * Math.sin(t * 5), t, ease((u - 1.4) / 0.4)) : "")); }
  s += op(1 - sw, nb("١ من ٢٠٠٠", 320, 900, (u - 1.6) / 0.4, 26));
  s += op(sw, hymenF(320, 520, 1.3, "closed", t, {}) + tag("مقفول خالص", 320, 900, (u - 3.4) / 0.4, ORANGE, 32));
  return s;
});
// 11: وساعتها دم الدورة بيتحبس جوه، والبنت تحس بوجع وانتفاخ في أسفل البطن كل شهر.
shot(11, camMove([320, 650, 1.0], [320, 670, 1.04]), function (u, d, t) {
  var s = paper() + frontUt(t, { closed: 1, trap: ease((u - 0.4) / 2.0), pain: ease((u - 2.4) / 0.5) });
  s += tag("بيتحبس", 120, 860, (u - 0.8) / 0.4, ORANGE, 28) + tag("وجع وانتفاخ", 320, 200, (u - 2.6) / 0.4, ORANGE, 30);
  s += tag("كل شهر", 530, 760, (u - 4.0) / 0.4, BLUE, 28);
  return s;
});
// 12: والحل عملية صغيرة الدكتور بيعمل فيها فتحة، وبتخلص في وقت قصير.
shot(12, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var s = paper(), op1 = ease((u - 1.4) / 0.8);
  s += hymenF(320, 480, 1.3, op1 > 0.05 ? "ring" : "closed", t, { hole: op1, drops: u > 2.4 });
  var sp = ease(u / 1.2);
  s += op(1 - ease((u - 2.0) / 0.4), scalpel(lerp(600, 380, sp), lerp(260, 430, sp), 1.2, -38));
  s += tag("عملية صغيرة", 320, 840, (u - 0.6) / 0.4, BLUE, 30) + check(520, 260, (u - 2.8) / 0.4);
  return s;
});
// 13: طب هو الغشاء ده وظيفته إيه أصلًا؟
shot(13, camMove([320, 540, 1.0], [320, 520, 1.1]), function (u, d, t) {
  return paper() + hymenF(320, 560, 1.0, "ring", t, { st: 0.6 }) + qMark(320, 300, u / 0.3, t, 1.1);
});
// 14: العلماء لسه مش متفقين، بس أشهر رأي إنه بيحمي المدخل من الميكروبات وإحنا صغيرين.
shot(14, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var s = paper() + hymenF(320, 520, 1.1, "ring", t, {});
  var sh = ease((u - 1.6) / 0.5);
  s += op(sh, '<ellipse cx="320" cy="520" rx="' + f(190 + 6 * Math.sin(t * 4)) + '" ry="' + f(240 + 6 * Math.sin(t * 4)) + '" fill="none" stroke="' + OLIVE + '" stroke-width="6" stroke-dasharray="18 10"/>');
  var G0 = [[90, 300], [560, 330], [80, 760], [560, 760], [320, 220]];
  for (var i = 0; i < G0.length; i++) { var b = Math.abs(Math.sin(t * 2.2 + i)), dx = 320 - G0[i][0], dy = 520 - G0[i][1], L = Math.sqrt(dx * dx + dy * dy), m = 30 + b * 40; s += op(ease((u - 0.8) / 0.4), germ(G0[i][0] + dx / L * m, G0[i][1] + dy / L * m, 1.4, t + i, i % 2 ? GERMC2 : GERMC)); }
  s += tag("بيحمي", 320, 900, (u - 1.8) / 0.4, OLIVE, 32);
  return s;
});
// 15: ومع البلوغ، هرمون الإستروجين بيخليه أطرى وأمرن بكتير.
shot(15, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var s = paper(), k = ease((u - 1.0) / 1.2);
  s += hymenF(320, 540, 1.1, "ring", t, { th: lerp(1.3, 0.8, k), st: k });
  for (var i = 0; i < 5; i++) { var a = i / 5 * 6.283 + t * 0.5; s += op(ease((u - 0.4) / 0.5), hexM(320 + Math.cos(a) * 230, 540 + Math.sin(a) * 270, 1.2, "#f2c14e", t)); }
  s += label(320 + Math.cos(t * 0.5) * 230, 540 + Math.sin(t * 0.5) * 270, 480, 230, "الإستروجين", BLUE, ease((u - 0.6) / 0.5), 28);
  s += tag("أمرن", 320, 930, (u - 1.8) / 0.4, OLIVE, 32);
  return s;
});
// 16: وعشان كده، مش كل الستات بينزل منهم دم أول مرة بعد الجواز.
shot(16, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var s = paper() + hymenF(320, 500, 1.1, "ring", t, { st: 1 });
  var a = 0.5 + 0.5 * Math.sin(t * 3);
  s += arrow(320 - 120 - 20 * a, 500, 320 - 200 - 20 * a, 500, ORANGE, 5, 1) + arrow(320 + 120 + 20 * a, 500, 320 + 200 + 20 * a, 500, ORANGE, 5, 1);
  s += tag("مش كل الستات", 320, 860, (u - 0.6) / 0.4, ORANGE, 30);
  return s;
});
// 17: ودراسات كتير بتقول إن نسبة كبيرة من الستات، ممكن توصل للنص، ما بينزلش منهم دم خالص.
shot(17, camMove([320, 540, 1.0], [320, 530, 1.05]), function (u, d, t) {
  var s = paper(), k = ease((u - 1.4) / 2.0) * 0.5, a = k * 6.283 - 1.5708, r = 170;
  s += G(320, 500, pop(u / 0.35), circle(0, 0, r, "#efe4cc", true, 3) + (k > 0.01 ? '<path d="M0 0 L0 ' + (-r) + ' A' + r + ' ' + r + ' 0 ' + (k > 0.5 ? 1 : 0) + ' 1 ' + f(Math.cos(a) * r) + ' ' + f(Math.sin(a) * r) + ' Z" fill="' + BLUE + '" stroke="' + INK + '" stroke-width="3"/>' : "") + circle(0, 0, 70, PAPER, false, 3));
  s += T("٪" + ar(Math.round(k * 100)), 320, 520, 44, INK, 900);
  s += R(170, 140, 300, 90, "#fbfaf2", 3, 10) + T("دراسات", 320, 200, 36, INK, 900);
  s += tag("ممكن توصل للنص", 320, 840, (u - 2.0) / 0.4, BLUE, 30);
  return s;
});
// 18: وده مش معناه إن فيه حاجة غلط، ده معناه بس إن الغشاء مرن وبيتمدد.
shot(18, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var s = paper() + hymenF(320, 520, 1.15, "ring", t, { st: 1.2 });
  s += check(510, 260, (u - 0.4) / 0.4) + tag("مرن وبيتمدد", 320, 880, (u - 1.6) / 0.4, OLIVE, 32);
  return s;
});
// 19: وكل جسم وله طبيعته، والدكتور هو الوحيد اللي يقدر يطمّنك لو عندك أي سؤال.
shot(19, camMove([320, 540, 1.0], [320, 530, 1.05]), function (u, d, t) {
  var s = paper();
  s += op(1 - ease((u - 1.6) / 0.4), typeCard(140, 500, u / 0.3, "ring", "", t, {}) + typeCard(320, 500, (u - 0.25) / 0.3, "cres", "", t, {}) + typeCard(500, 500, (u - 0.5) / 0.3, "crib", "", t, {}));
  var k = pop((u - 1.8) / 0.4);
  if (k > 0) s += G(320, 520, k, doctorF(0, 0, 1.25, t, { nod: 1 }));
  s += op(ease((u - 2.4) / 0.4), heart(520, 300, 1.6 + 0.12 * Math.sin(t * 5), OLIVE));
  s += tag("طبيعته", 320, 260, (u - 0.6) / 0.4, BLUE, 30) + tag("الدكتور", 320, 920, (u - 2.0) / 0.4, OLIVE, 32);
  return s;
});
// 20: والمفاجأة إن البنت المولودة جديد بيكون الغشاء عندها أتخن وأوضح من أي سن تاني.
shot(20, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var s = paper() + bundle(200, 520, 1.2 * pop(u / 0.4), t);
  s += sparkle(200, 470, t, ease((u - 0.4) / 0.4), 5, 150);
  s += inset(470, 440, 130, hymenF(0, 0, 0.62, "ring", t, { th: 1.6 }), (u - 1.6) / 0.4);
  s += tag("المفاجأة!", 200, 270, (u - 0.2) / 0.4, ORANGE, 30) + tag("أتخن", 470, 650, (u - 2.4) / 0.4, ORANGE, 32);
  return s;
});
// 21: والسبب هرمونات أمها اللي وصلتلها وهي في بطنها، وبعد كام أسبوع بيرجع رقيق.
shot(21, camMove([320, 540, 1.0], [320, 530, 1.05]), function (u, d, t) {
  var s = paper(), sw = ease((u - 2.4) / 0.5);
  var A = [[120, 360], [320, 260], [520, 400]];
  s += op(1 - sw, G(120, 420, pop(u / 0.35), card(-90, -110, 180, 220) + heart(0, -6, 2.4, "#c8323a") + T("الأم", 0, 86, 26, INK, 900)) + bundle(510, 520, 0.9, t));
  if (u < 2.6) for (var i = 0; i < 4; i++) { var p = (t * 0.5 + i / 4) % 1, q = along([[170, 380], [320, 250], [470, 420]], p); s += op(ease((u - 0.4) / 0.3) * (1 - sw), hexM(q[0], q[1], 0.8, "#f2c14e", t)); }
  s += op(1 - sw, tag("هرمونات أمها", 320, 760, (u - 0.6) / 0.4, BLUE, 28));
  var w = Math.min(4, 1 + Math.floor(ease((u - 2.8) / 1.4) * 3.99));
  s += op(sw, hymenF(320, 480, 1.1, "ring", t, { th: lerp(1.6, 0.8, ease((u - 2.8) / 1.4)) }) + nb("أسبوع " + ar(w), 320, 860, 1, 26));
  s += tag("بيرجع رقيق", 320, 220, (u - 3.6) / 0.4, OLIVE, 30);
  return s;
});

// 22: «ولو وصلت لحد هنا متنساش تدوس لايك وتابعنا»: كارت الصفحة، وعلامة لايك بتنط، والإيد بتدوس «متابعة»
var FBB = "#1877f2";
function pageCard(t, followed, k) {
  if (k <= 0) return ""; var g = "", RC = "M-80 0 A80 80 0 1 0 80 0 A80 80 0 1 0 -80 0 Z";
  g += R(46, 156, 560, 780, INK, 0, 26) + R(40, 150, 560, 780, "#ffffff", 3, 26);
  g += clipD("M40 176 Q40 150 66 150 L574 150 Q600 150 600 176 L600 330 L40 330 Z", R(40, 150, 560, 180, "#eadbd0", 0) + heart(210, 250, 3.2 + 0.08 * Math.sin(t * 4), "#c8323a") + heart(360, 230, 2.6, "#f8f2e4") + T("شكراً", 120, 310, 34, "#c9a23a", 900));
  var av = '<circle r="80" fill="#c9b79a"/>' + zizo(-34, 236, 0.46, t, { smile: 1, hand: [30, -270] }) + flip(34, mom(34, 240, 0.46, t, { smile: 1, hand: [30, -270] }));
  g += G(470, 330, 1, '<circle r="90" fill="#fff" stroke="' + GREY + '" stroke-width="8"/>' + clipD(RC, av) + '<circle r="80" fill="none" stroke="' + INK + '" stroke-width="2"/>' + circle(62, 62, 17, "#2fa84f", false, 3));
  g += T("محبة - m7ba", 250, 470, 40, INK, 900) + T("منشئ محتوى ريلز", 270, 515, 24, GREY, 700);
  g += T("المتابعون ٢٫٧ مليون", 320, 570, 24, INK, 800);
  g += R(330, 620, 240, 70, followed ? "#e4e6eb" : FBB, 2.4, 16) + T(followed ? "متابَع" : "متابعة", 450, 666, 30, followed ? INK : "#fff", 900);
  g += R(70, 620, 240, 70, "#e4e6eb", 2.4, 16) + T("مراسلة", 190, 666, 30, INK, 800);
  g += R(470, 730, 100, 54, "#dbe7fb", 0, 27) + T("الكل", 520, 767, 26, FBB, 800) + T("الصور", 400, 767, 26, GREY, 700) + T("ريلز", 290, 767, 26, GREY, 700);
  g += line(70, 820, 570, 820, "#e4e6eb", 3) + R(70, 850, 300, 18, "#e4e6eb", 0, 9) + R(70, 885, 420, 18, "#e4e6eb", 0, 9);
  return G(320, 540, k, G(-320, -540, 1, g));
}
function likeIcon(x, y, k, t) { return pbub(x, y, k, circle(0, 0, 54, FBB, false, 3) + G(0, 4, 0.9 + 0.06 * Math.sin(t * 8), shape("M-22 -2 L-8 -2 L4 -30 C8 -40 20 -36 18 -24 L14 -8 L30 -8 C40 -8 42 2 38 8 L30 30 C28 36 22 38 16 38 L-8 38 L-8 -2 M-22 -2 L-22 38 L-10 38 L-10 -2 Z", "#fff", false, 2.4))); }
shot(22, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var tap = 2.0, pr = u > tap, s = paper() + pageCard(t, pr, pop((u - 0.1) / 0.4));
  var hp = ease((u - (tap - 0.8)) / 0.7) - ease((u - (tap + 0.3)) / 0.6), hx = lerp(600, 470, hp), hy = lerp(900, 670, hp) + (u > tap - 0.1 && u < tap + 0.1 ? 8 : 0);
  if (hp > 0.01) s += G(hx, hy, 1.1, shape("M0 0 L-8 -60 C-10 -76 8 -78 10 -62 L14 -20 L18 -30 C22 -44 38 -40 36 -26 L40 -30 C46 -42 60 -36 58 -22 L62 -24 C68 -34 82 -28 80 -14 L74 40 C70 60 54 70 34 70 L12 70 C0 60 -6 40 0 0 Z", SKINB, false, 2.4), -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap) / 0.4), 6, 170);
  s += likeIcon(130, 890, (u - 1.2) / 0.35, t);
  for (var i = 0; i < 3; i++) { var q = wrap(t * 0.7 + i / 3, 0, 1); s += op(ease((u - 1.3) / 0.3) * (1 - q), heart(130 + (i - 1) * 40, 830 - q * 120, 0.5, "#e0424b")); }
  return s;
});
