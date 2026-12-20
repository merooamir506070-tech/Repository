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
// كبسولة منع الحمل تحت الجلد: مشهد لكل سطر (0 لـ24)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom].
// رسمات مشتركة: الدراع من جوه armBig()، قطاع الجلد بالكبسولة armSec()، جسم الست من قدام bodyW() (المخ والمبيض والرحم)،
// الرحم من قدام uterusF() (البويضة، باب الرحم، البطانة)، والكبسولة نفسها rodObj(). الست = الست رقم ٢ mama()، والدكتورة docW().

var ROD = "#f6f1e2", RODD = "#d8cfb6", HORM = "#e0892f", VEIN = "#5a7fb0", ART = "#c4524a", FATY = "#f3d77a", MUSC2 = "#cf6f66", DERM = "#f6ddd0", EPI = "#f0c6a8";
var COATW = "#fbfaf4", COATD = "#dcd8cc", HIJ = "#3f5f7a", HIJD = "#2e475d", SCRB = "#5f9b92", SCRBD = "#467a72";
var MUSW2 = "#d98c86", MUSWD2 = "#b86a66", LIN = "#c9506a", GEL = "#bfe3d4";

// ── الكبسولة: عود مرن (طول len، نص القطر r)، الطرفين مدورين ──
function rodObj(x, y, len, r, rot, t, o) {
  o = o || {}; var g = "", bend = o.bend ? Math.sin(t * 2) * o.bend : 0;
  var d = "M" + f(-len / 2) + " " + f(-r) + " Q0 " + f(-r + bend) + " " + f(len / 2) + " " + f(-r) + " A" + f(r) + " " + f(r) + " 0 0 1 " + f(len / 2) + " " + f(r) + " Q0 " + f(r + bend) + " " + f(-len / 2) + " " + f(r) + " A" + f(r) + " " + f(r) + " 0 0 1 " + f(-len / 2) + " " + f(-r) + " Z";
  g += '<path d="' + d + '" fill="' + ROD + '" stroke="' + INK + '" stroke-width="' + f(Math.max(1.6, r * 0.18)) + '"/>';
  g += '<path d="M' + f(-len / 2 + r) + ' ' + f(-r * 0.45 + bend * 0.7) + ' Q0 ' + f(-r * 0.45 + bend) + ' ' + f(len / 2 - r) + ' ' + f(-r * 0.45) + '" stroke="#fff" stroke-width="' + f(r * 0.35) + '" fill="none" stroke-linecap="round" opacity=".9"/>';
  g += '<path d="M' + f(-len / 2 + r) + ' ' + f(r * 0.55 + bend * 0.7) + ' Q0 ' + f(r * 0.55 + bend) + ' ' + f(len / 2 - r) + ' ' + f(r * 0.55) + '" stroke="' + RODD + '" stroke-width="' + f(r * 0.4) + '" fill="none" stroke-linecap="round"/>';
  if (o.dots) for (var i = 0; i < 9; i++) g += circle(-len / 2 + r + (len - 2 * r) * (i + 0.5) / 9, Math.sin(i * 1.7) * r * 0.3, r * 0.22, HORM, false, 0);
  if (o.glow) g += '<ellipse cx="0" cy="0" rx="' + f(len * 0.7) + '" ry="' + f(r * 4) + '" fill="url(#glowO)" opacity="' + f(o.glow * (0.6 + 0.3 * Math.sin(t * 5))) + '"/>';
  return G(x, y, 1, g, rot || 0);
}
// عود كبريت
function match(x, y, len, rot, t, lit) {
  var g = R(-len / 2, -9, len, 18, "#e8c58f", 2.4, 3) + '<rect x="' + f(-len / 2) + '" y="-9" width="' + f(len) + '" height="18" fill="url(#hatch)" opacity=".5"/>';
  g += E(len / 2 + 6, 0, 18, 14, "#b8483e", 2.4) + E(len / 2 + 2, -4, 6, 4, "#e58a7e", 0);
  if (lit) g += G(len / 2 + 22, -6, 1, '<path d="M0 0 C-6 -24 10 -34 4 -56 C22 -36 26 -14 14 0 Z" fill="#f2c14e" stroke="' + INK + '" stroke-width="2"/>', -90 + Math.sin(t * 9) * 6);
  return G(x, y, 1, g, rot || 0);
}
// مسطرة (طول بالبكسل، n تقسيمات)
function ruler(x, y, w, n, k, lab) {
  if (k <= 0) return ""; var g = R(0, 0, w, 40, "#f2e2b8", 2.4, 4);
  for (var i = 0; i <= n; i++) g += line(i * w / n, 0, i * w / n, i % 5 ? 12 : 22, INK, 2);
  if (lab) for (var j = 0; j <= n; j += 5) g += T(ar(j / 5), j * w / n, 36, 14, INK, 800);
  return G(x, y, 1, op(k, g));
}

// ── الدراع من جوه (الكتف شمال، الكوع يمين، الساعد طالع لفوق) ──
// o: mark 0..1 (منطقة الحطة منورة)، rod 0..1 (العود باين تحت الجلد)، xray 0..1، needle 0..1 (الإبرة داخلة)، band 0..1 (لزقة)، cut 0..1 (فتحة وطلوع العود)، pen (إيد بتكتب: علامة الإيد التانية)
function armBig(x, y, s, t, o) {
  o = o || {}; var g = "", b = Math.sin(t * 1.6) * 2;
  // دراع حقيقي: الدراع اللي فوق + الكوع + الساعد في خط واحد، والكف مفتوح ناحيتنا
  var ARM = "M-330 -84 C-220 -100 -80 -108 40 -94 C120 -86 168 -78 196 -86 C204 -150 208 -230 222 -300 L288 -304 C298 -220 314 -120 312 -20 C312 40 280 80 230 86 C120 96 -40 108 -200 104 C-260 102 -300 100 -330 98 Z";
  var PALM = "M220 -302 C206 -336 204 -378 212 -410 L298 -414 C306 -384 304 -340 290 -304 Z";
  g += '<defs><linearGradient id="armG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f8d9c1"/><stop offset=".6" stop-color="#f2c7a6"/><stop offset="1" stop-color="#e2ab8b"/></linearGradient></defs>';
  // الصوابع (ورا الكف) والإبهام
  var FG = [[224, -408, 19, 66, -8], [245, -412, 20, 80, -2], [266, -412, 20, 76, 4], [286, -408, 18, 60, 10]], fing = "";
  FG.forEach(function (q, i) {
    var w = q[2], h = q[3] + Math.sin(t * 1.4 + i) * 1.5;
    var d = "M" + f(-w / 2) + " 6 L" + f(-w / 2) + " " + f(-h + w / 2) + " A" + f(w / 2) + " " + f(w / 2) + " 0 0 1 " + f(w / 2) + " " + f(-h + w / 2) + " L" + f(w / 2) + " 6 Z";
    fing += G(q[0], q[1], 1, '<path d="' + d + '" fill="url(#armG)" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>' + '<path d="M' + f(-w * 0.32) + ' ' + f(-h * 0.36) + ' q' + f(w * 0.32) + ' 4 ' + f(w * 0.64) + ' 0 M' + f(-w * 0.32) + ' ' + f(-h * 0.66) + ' q' + f(w * 0.32) + ' 3 ' + f(w * 0.64) + ' 0" stroke="' + SKINS + '" stroke-width="1.8" fill="none"/>' + '<path d="M' + f(-w * 0.3) + ' ' + f(-h + w * 0.9) + ' A' + f(w * 0.3) + ' ' + f(w * 0.3) + ' 0 0 1 ' + f(w * 0.3) + ' ' + f(-h + w * 0.9) + '" stroke="#f7e3d6" stroke-width="2" fill="none"/>', q[4]);
  });
  g += fing;
  g += '<path d="M214 -340 C196 -352 182 -376 176 -404 C174 -416 186 -420 192 -410 C200 -392 210 -378 222 -370 Z" fill="url(#armG)" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>';
  // الدراع
  g += '<path d="' + ARM + '" fill="url(#armG)" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>';
  // تظليل ناعم جوه حدود الدراع
  g += clipD(ARM, '<path d="M-330 104 C-200 112 -40 112 120 100 C220 92 300 70 318 -20" stroke="#c98b6c" stroke-width="34" fill="none" opacity=".35"/>' +
    '<path d="M318 -20 C318 -120 304 -220 292 -304" stroke="#c98b6c" stroke-width="22" fill="none" opacity=".3"/>' +
    '<path d="M-300 -76 C-200 -90 -60 -96 60 -82" stroke="#fff" stroke-width="16" fill="none" opacity=".28"/>' +
    '<path d="M228 -260 C224 -200 226 -130 236 -70" stroke="#fff" stroke-width="10" fill="none" opacity=".25"/>');
  // الكف
  g += '<path d="' + PALM + '" fill="url(#armG)" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>';
  g += '<path d="M222 -380 C246 -372 272 -376 296 -390 M226 -360 C246 -356 262 -350 276 -336 M226 -334 C238 -360 244 -384 252 -404" stroke="' + SKINS + '" stroke-width="2" fill="none"/>';
  g += '<path d="M226 -308 q30 6 60 -2 M228 -316 q28 5 56 -2" stroke="' + SKINS + '" stroke-width="1.8" fill="none"/>';   // تنيات الرسغ
  // تفاصيل: تنية الكوع، خط العضلة الداخلي، وعروق خفيفة في الساعد
  g += '<path d="M200 -72 q22 12 52 2 M206 -58 q18 8 38 2" stroke="' + SKINS + '" stroke-width="2.4" fill="none"/>';
  g += '<path d="M-220 46 C-80 58 60 54 186 34" stroke="' + SKINS + '" stroke-width="2.2" fill="none" opacity=".7"/>';
  g += '<path d="M-180 -40 C-60 -52 60 -50 160 -40" stroke="' + SKINS + '" stroke-width="1.8" fill="none" opacity=".45"/>';
  g += '<path d="M246 -110 C244 -170 250 -230 256 -290 M246 -170 C262 -200 270 -240 272 -290" stroke="#8fa7c4" stroke-width="2.2" fill="none" opacity=".55"/>';
  // الكم
  g += shape("M-360 -110 L-250 -104 C-236 -40 -236 40 -250 112 L-360 118 Z", BLOUSE, true, 2.6) + '<path d="M-252 -104 C-238 -40 -238 40 -252 112" stroke="' + BLOUSED + '" stroke-width="6" fill="none"/>';
  // منطقة الحطة: حوالي تمانية سنتي فوق الكوع من جوه
  var rx = 40, ry = 30;
  if ((o.mark || 0) > 0) g += op(o.mark, '<ellipse cx="' + rx + '" cy="' + ry + '" rx="120" ry="44" fill="url(#glowO)" opacity="' + f(0.55 + 0.25 * Math.sin(t * 4)) + '"/><ellipse cx="' + rx + '" cy="' + ry + '" rx="100" ry="34" fill="none" stroke="' + ORANGE + '" stroke-width="3" stroke-dasharray="9 7"/>');
  if ((o.rod || 0) > 0) g += op(o.rod * 0.85, '<path d="M' + (rx - 60) + ' ' + (ry + 4) + ' L' + (rx + 60) + ' ' + (ry - 2) + '" stroke="' + SKINS + '" stroke-width="12" stroke-linecap="round"/><path d="M' + (rx - 58) + ' ' + (ry + 1) + ' L' + (rx + 58) + ' ' + (ry - 5) + '" stroke="#f7d7bd" stroke-width="4" stroke-linecap="round"/>');
  if ((o.xray || 0) > 0) g += op(o.xray, clipD("M" + (rx - 110) + " " + ry + " a110 70 0 1 0 220 0 a110 70 0 1 0 -220 0 Z", R(rx - 120, ry - 80, 240, 160, "#2c3a44", 0) + '<rect x="' + (rx - 120) + '" y="' + (ry - 80) + '" width="240" height="160" fill="url(#hatchW)"/>' + rodObj(rx, ry, 120, 9, -3, t, { glow: 0.6 })) + '<ellipse cx="' + rx + '" cy="' + ry + '" rx="110" ry="70" fill="none" stroke="' + INK + '" stroke-width="3"/>');
  if ((o.needle || 0) > 0) {
    var p = ease(o.needle), nx = lerp(260, rx + 70, p);
    g += G(nx, ry - 6, 1, R(0, -3, 150, 6, STEEL, 1.6, 2) + R(150, -14, 120, 28, "#e9eef2", 2.4, 6) + R(270, -8, 40, 16, "#7aa6c8", 2, 4) + R(176, -14, 22, 28, "#7aa6c8", 2, 3), -4);
  }
  if ((o.band || 0) > 0) g += G(rx + 60, ry - 4, pop(o.band), R(-50, -20, 100, 40, "#e8c39e", 2.4, 18) + R(-18, -16, 36, 32, "#f6e3cf", 1.8, 6) + '<path d="M-44 -10 h12 M-44 0 h12 M-44 10 h12 M32 -10 h12 M32 0 h12 M32 10 h12" stroke="#c9a37e" stroke-width="2"/>', -4);
  if ((o.cut || 0) > 0) {
    var c = ease(o.cut);
    g += line(rx + 54, ry - 10, rx + 66, ry + 6, BLOOD, 3);
    g += op(c, rodObj(rx + 60 + c * 70, ry - 2 - c * 40, 120, 9, -18 * c, t, {}));
    g += G(rx + 160 + c * 70, ry - 60 - c * 40, 1, R(-70, -6, 70, 12, STEEL, 2, 4) + R(-130, -10, 60, 20, "#8a8f96", 2, 6) + '<path d="M0 -6 L18 -2 L0 6 Z" fill="' + STEEL + '" stroke="' + INK + '" stroke-width="1.6"/>', -18 * c);
  }
  return G(x, y + b, s, g);
}

// ── قطاع الجلد بالكبسولة (من الجنب): السطح عند y=0، الطبقات لتحت، العرض -300..300 ──
// o: rod 0..1، slide 0..1 (العود داخل مع الإبرة)، needle 0..1، numb 0..1 (البنج)، rel 0..1 (الهرمون بيخرج للدم)، cut 0..1 (فتحة والعود طالع)، tent (رفع الجلد)، band 0..1، lab 0..1 (أسماء الطبقات)
function armSec(x, y, s, t, o) {
  o = o || {}; var g = "", W = 300, ten = (o.tent || 0) * 10;
  var top = "M-300 0 Q0 " + f(-ten) + " 300 0";
  g += shape(top + " L300 22 Q0 " + f(22 - ten) + " -300 22 Z", EPI, true, 2.6);
  g += shape("M-300 22 Q0 " + f(22 - ten) + " 300 22 L300 96 L-300 96 Z", DERM, false, 2.6);
  for (var i = 0; i < 6; i++) g += '<path d="M' + (-270 + i * 100) + ' 92 q16 -40 30 -60 q14 24 26 60" stroke="' + ART + '" stroke-width="2.4" fill="none" opacity=".55"/>';
  g += R(-300, 96, 600, 140, FATY, 2.6);
  for (var j = 0; j < 14; j++) g += circle(-276 + (j % 7) * 92, 126 + Math.floor(j / 7) * 64 + (j % 2) * 12, 24, "#f8e7a6", false, 1.4);
  g += R(-300, 236, 600, 120, MUSC2, 2.6);
  for (var m = 0; m < 9; m++) g += line(-300, 250 + m * 12, 300, 250 + m * 12, "#b4554e", 1.4, ' opacity=".6"');
  g += shape("M-300 356 L300 356 L300 420 L-300 420 Z", BONE, true, 2.6);
  // الوريد والشريان في الدهون
  g += tube([[-300, 200], [-100, 206], [100, 198], [300, 204]], 22, VEIN) + tube([[-300, 222], [0, 226], [300, 222]], 10, ART);
  // البنج
  if ((o.numb || 0) > 0) g += op(o.numb, '<ellipse cx="0" cy="110" rx="' + f(200 * o.numb) + '" ry="' + f(50 * o.numb) + '" fill="#bfe0ec" opacity=".6"/>');
  // العود في أول طبقة الدهون
  var rp = o.slide == null ? 1 : ease(o.slide), rodL = 240, rcx = lerp(260, 0, rp);
  if ((o.rod || 0) > 0 && (o.cut || 0) <= 0) g += op(o.rod, clipD("M-300 96 L300 96 L300 236 L-300 236 Z", rodObj(rcx, 118, rodL, 12, 0, t, { glow: o.rel ? 0.5 : 0, dots: o.rel })));
  // الهرمون بيخرج للدم وبيمشي في الوريد
  if ((o.rel || 0) > 0) {
    for (var q = 0; q < 10; q++) { var pp = (t * 0.5 + q / 10) % 1, sx = -100 + (q % 5) * 50; g += op(o.rel * Math.sin(pp * Math.PI), circle(sx + Math.sin(q + t) * 6, 130 + pp * 70, 5, HORM, false, 1.2)); }
    g += op(o.rel, flow([[-300, 202], [300, 202]], t, 10, HORM, 0.25, 5));
  }
  // الإبرة
  if ((o.needle || 0) > 0) {
    var np = ease(o.needle), back = o.out ? ease(o.out) : 0, tipx = lerp(300, -110, np) + back * 380;
    g += G(tipx, 112, 1, '<path d="M0 0 L20 -6 L400 -6 L400 6 L20 6 Z" fill="' + STEEL + '" stroke="' + INK + '" stroke-width="2"/>' + line(30, -2, 390, -2, "#fff", 2, ' opacity=".7"'), -9);
  }
  // الفتحة والعود طالع منها
  if ((o.cut || 0) > 0) {
    var c = ease(o.cut);
    g += '<path d="M-130 -2 L-120 ' + f(30 + 10 * c) + ' L-110 -2 Z" fill="' + BLOOD + '" stroke="' + INK + '" stroke-width="2"/>';
    g += G(-120 - c * 40, 60 - c * 110, 1, rodObj(120, 0, rodL, 12, 0, t, {}), -c * 32);
    g += G(-190 - c * 40, -10 - c * 110, 1, R(-110, -5, 110, 10, STEEL, 2, 4) + line(0, -5, 18, 0, INK, 2) + line(0, 5, 18, 0, INK, 2), -c * 32);
  }
  if ((o.band || 0) > 0) g += G(-120, -14, pop(o.band), R(-70, -18, 140, 30, "#e8c39e", 2.4, 14) + R(-24, -16, 48, 26, "#f6e3cf", 1.8, 6));
  if ((o.lab || 0) > 0) {
    g += label(-200, 10, -200, -80, "الجلد", INK, o.lab, 22) + label(200, 160, 200, -80, "الدهون", OLIVE, o.lab - 0.3, 22) + label(-200, 296, -200, 470, "العضلة", ORANGE, o.lab - 0.6, 22);
  }
  return G(x, y, s, g);
}

// ── ست من قدام (الست رقم ٢ من قدام) بشباك أشعة: المخ والغدة، الوريد من الدراع، والحوض ──
// o: xray 0..1، dots 0..1 (الهرمون من الدراع للمخ)، msg 0..1 (رسالة من المخ للمبيض)، ovOff 0..1 (المبيض بيرتاح)، rodG (الكبسولة منورة في الدراع)
function bodyW(x, y, s, t, o) {
  o = o || {}; var g = "", b = Math.sin(t * 1.8) * 2;
  // الرجلين والبنطلون الواسع
  g += shape("M-70 300 L-96 760 L-14 760 L-4 330 Z", TROUSD, true, 2.6) + shape("M70 300 L96 760 L14 760 L4 330 Z", TROUS, true, 2.6);
  g += E(-56, 772, 36, 14, SKINB, 2.4) + E(56, 772, 36, 14, SKINB, 2.4);
  // الدراعات
  g += tube([[-104, -10], [-128, 150], [-140, 290]], 44, BLOUSED) + circle(-140, 310, 22, SKINB, false, 2.4);
  g += tube([[104, -10], [128, 150], [140, 290]], 44, BLOUSE) + circle(140, 310, 22, SKINB, false, 2.4);
  // الجسم (البلوزة)
  g += shape("M-110 -30 Q0 -60 110 -30 L100 320 Q0 340 -100 320 Z", BLOUSE, true, 2.8) + '<path d="M-14 -46 L0 -14 L14 -46" stroke="' + INK + '" stroke-width="2" fill="none"/>';
  // الراس والرقبة والشعر
  g += '<path d="M-74 -150 C-90 -250 90 -250 74 -150 L84 20 L-84 20 Z" fill="' + HAIRS + '" stroke="' + INK + '" stroke-width="2.4"/>';
  g += R(-20, -80, 40, 40, SKINB, 2.4);
  g += E(0, -150, 64, 78, SKINB, 2.8);
  g += '<path d="M-66 -170 C-60 -240 60 -246 68 -170 C40 -206 0 -214 -30 -196 C-46 -186 -56 -176 -66 -170 Z" fill="' + HAIRS + '" stroke="' + INK + '" stroke-width="2"/>';
  var bl = Math.abs(Math.sin(t * 0.8)) > 0.97 ? 0.2 : 1;
  g += E(-24, -140, 6, 8 * bl, INK, 0) + E(24, -140, 6, 8 * bl, INK, 0) + '<path d="M-36 -156 q12 -6 24 0 M12 -156 q12 -6 24 0" stroke="' + HAIRS + '" stroke-width="3" fill="none"/>';
  g += '<path d="M-4 -126 q4 10 8 0" stroke="' + SKINS + '" stroke-width="2.6" fill="none"/>' + '<path d="M-16 -104 q16 12 32 0" stroke="#b8434f" stroke-width="3.4" fill="none" stroke-linecap="round"/>';
  g += circle(-40, -124, 9, "#f0a58e", false, 0).replace("<circle", '<circle opacity=".6"') + circle(40, -124, 9, "#f0a58e", false, 0).replace("<circle", '<circle opacity=".6"');
  // الأشعة
  var xr = o.xray || 0;
  if (xr > 0) {
    var X = "";
    // المخ والغدة
    X += clipD("M0 -196 m-52 0 a52 34 0 1 0 104 0 a52 34 0 1 0 -104 0 Z", E(0, -196, 52, 34, "#2c3a44", 0) + E(0, -200, 44, 26, "#e9b8c0", 2) + '<path d="M-30 -206 q10 -12 20 0 q10 -12 20 0 q10 -12 20 0 M-34 -192 q12 -8 22 0 q12 -8 22 0 q12 -8 22 0" stroke="#b8707c" stroke-width="2" fill="none"/>' + circle(0, -176, 7, HORM, false, 2));
    X += '<ellipse cx="0" cy="-196" rx="52" ry="34" fill="none" stroke="' + INK + '" stroke-width="2.4"/>';
    // الحوض: الرحم والقنوات والمبايض
    X += E(0, 250, 96, 66, "#2c3a44", 2.4);
    X += shape("M-30 220 C-36 196 36 196 30 220 C30 250 14 270 8 290 L-8 290 C-14 270 -30 250 -30 220 Z", MUSW2, false, 2);
    X += tube([[-26, 214], [-56, 204], [-74, 222]], 6, MUSW2) + tube([[26, 214], [56, 204], [74, 222]], 6, MUSW2);
    var off = o.ovOff || 0;
    X += E(-70, 240, 14, 10, off > 0.5 ? "#c9b9b4" : "#f1d2c8", 2) + E(70, 240, 14, 10, off > 0.5 ? "#c9b9b4" : "#f1d2c8", 2);
    if (off > 0) X += zzz(80, 210, t, off, "#fff");
    // الوريد من الدراع اليمين (الشمال بتاعتها) للقلب والمخ وللحوض
    var VP = [[128, 120], [116, 30], [60, -10], [10, -40], [6, -110], [0, -176]], VP2 = [[10, -40], [18, 80], [20, 180], [60, 236]];
    X += op(0.8, '<path d="' + smooth(VP) + '" stroke="' + VEIN + '" stroke-width="7" fill="none"/><path d="' + smooth(VP2) + '" stroke="' + ART + '" stroke-width="6" fill="none"/>');
    X += G(18, 20, 1, '<path d="M0 10 C-22 -6 -16 -26 0 -16 C16 -26 22 -6 0 10 Z" fill="' + ART + '" stroke="' + INK + '" stroke-width="2"/>', 0);
    if ((o.dots || 0) > 0) X += op(o.dots, flow(VP, t, 6, HORM, 0.35, 5) + flow(VP2, t, 5, HORM, 0.3, 4.5));
    X += rodObj(130, 130, 34, 4, 80, t, { glow: o.rodG || 0.4 });
    g += op(xr, X);
  }
  if ((o.msg || 0) > 0) {
    var mp = ease(o.msg), MP = [[30, -176], [150, -60], [170, 120], [80, 236]], q = along(MP, mp);
    g += '<path d="' + smooth(MP) + '" stroke="' + ORANGE + '" stroke-width="3" stroke-dasharray="8 7" fill="none" opacity=".8"/>';
    g += G(q[0], q[1], 1, R(-22, -15, 44, 30, "#fff", 2.4, 4) + '<path d="M-22 -15 L0 4 L22 -15" stroke="' + INK + '" stroke-width="2" fill="none"/>');
  }
  return G(x, y + b, s, g);
}

// ── الرحم من قدام (قطاع): الجدار، البطانة، القنوات، المبايض، عنق الرحم ──
// o: egg 0..1 (بويضة من المبيض الشمال للقناة)، rest 0..1 (المبيض نايم)، gel 0..1 (إفرازات تقيلة على الباب)، sperm 0..1، lin 1 = سميكة → 0.3 رفيعة، rejOn (حاجة مش لاقية تتثبت)
function uterusF(x, y, s, t, o) {
  o = o || {}; var g = "";
  var tubeL = [[-120, -150], [-180, -176], [-232, -150], [-246, -96]], tubeR = tubeL.map(function (q) { return [-q[0], q[1]]; });
  g += tube(tubeL, 18, MUSW2) + tube(tubeR, 18, MUSW2);
  for (var k = 0; k < 5; k++) g += line(-246, -96, -262 + k * 8, -70 + Math.abs(k - 2) * 3, INK, 2.2) + line(246, -96, 262 - k * 8, -70 + Math.abs(k - 2) * 3, INK, 2.2);
  var rest = o.rest || 0;
  [-1, 1].forEach(function (sd) {
    var ox = sd * 190, oy = -70;
    g += E(ox, oy, 44, 30, rest > 0.4 ? "#d9cbc6" : "#f1d2c8", 2.6) + circle(ox - 12, oy - 4, 9, "#fbe6dc", false, 1.6) + circle(ox + 14, oy + 6, 7, "#fbe6dc", false, 1.6);
    g += '<path d="M' + (sd * 150) + ' -78 L' + (sd * 118) + ' -110" stroke="' + INK + '" stroke-width="2" stroke-dasharray="4 3"/>';
  });
  if (rest > 0) g += zzz(-160, -120, t, rest, BLUE) + zzz(220, -120, t + 1, rest, BLUE);
  var OUT = "M-130 -150 C-126 -214 126 -214 130 -150 C138 -60 100 40 46 96 C36 106 34 120 34 150 L34 210 L-34 210 L-34 150 C-34 120 -36 106 -46 96 C-100 40 -138 -60 -130 -150 Z";
  g += R(-30, 206, 60, 70, "#e7b3ad", 2.4, 6) + '<rect x="-30" y="206" width="60" height="70" fill="url(#hatch)" opacity=".4"/>';
  g += shape(OUT, MUSW2, true, 3);
  for (var i = 0; i < 7; i++) { var a = -2.6 + i * 0.75; g += '<path d="M' + f(Math.cos(a) * 118) + ' ' + f(-60 + Math.sin(a) * 110) + ' q10 8 4 22" stroke="' + MUSWD2 + '" stroke-width="2" fill="none" opacity=".6"/>'; }
  // التجويف والبطانة
  var lin = o.lin == null ? 1 : o.lin, th = 8 + 22 * lin;
  var CAV = "M-96 -150 C-92 -184 92 -184 96 -150 C100 -80 60 20 14 70 L14 140 L-14 140 L-14 70 C-60 20 -100 -80 -96 -150 Z";
  g += '<path d="' + CAV + '" fill="' + LIN + '" stroke="' + INK + '" stroke-width="2.4"/>';
  var IN = "M" + f(-96 + th) + " -150 C" + f(-92 + th) + " " + f(-184 + th) + " " + f(92 - th) + " " + f(-184 + th) + " " + f(96 - th) + " -150 C" + f(100 - th) + " -80 " + f(60 - th * 0.7) + " 20 8 " + f(70 - th * 0.3) + " L-8 " + f(70 - th * 0.3) + " C" + f(-60 + th * 0.7) + " 20 " + f(-100 + th) + " -80 " + f(-96 + th) + " -150 Z";
  g += '<path d="' + IN + '" fill="#fbe9ea" stroke="' + INK + '" stroke-width="1.8"/>';
  for (var v = 0; v < 8; v++) { var vy = -150 + v * 26; g += op(lin, '<path d="M' + f(-92 + v * 6) + ' ' + vy + ' q' + f(th * 0.5) + ' 6 ' + f(th * 0.8) + ' 0 M' + f(92 - v * 6) + ' ' + vy + ' q' + f(-th * 0.5) + ' 6 ' + f(-th * 0.8) + ' 0" stroke="#a23a52" stroke-width="2" fill="none"/>'); }
  // البويضة
  if ((o.egg || 0) > 0) { var EP = [[-190, -70], [-246, -96], [-232, -150], [-180, -176], [-140, -160]], q = along(EP, ease(o.egg)); g += circle(q[0], q[1], 14, "#fdf3d8", false, 2.4) + circle(q[0], q[1], 6, "#e6b85c", false, 1.4); }
  // الإفرازات التقيلة على باب الرحم + الحيوانات المنوية
  if ((o.gel || 0) > 0) g += op(o.gel, R(-30, 150, 60, 70, GEL, 2.4, 10) + '<rect x="-30" y="150" width="60" height="70" rx="10" fill="url(#hatch)" opacity=".5"/>' + '<path d="M-24 166 q12 8 24 0 q12 -8 24 0 M-24 186 q12 8 24 0 q12 -8 24 0 M-24 206 q12 8 24 0 q12 -8 24 0" stroke="#6fa891" stroke-width="2" fill="none"/>');
  if ((o.sperm || 0) > 0) for (var m = 0; m < 6; m++) {
    var ph = (t * 0.6 + m / 6) % 1, sy = 330 - ph * 110, sxx = -24 + (m % 3) * 24 + Math.sin(t * 6 + m) * 4;
    if (sy < 226) sy = 226 + (226 - sy);
    g += op(o.sperm, G(sxx, sy, 1, E(0, 0, 6, 8, "#fbfaf2", 1.6) + '<path d="M0 8 q6 8 0 16 q-6 8 0 16" stroke="' + INK + '" stroke-width="1.6" fill="none"/>'));
  }
  return G(x, y, s, g);
}

// ── الدكتورة (من الجنب، وشها لليمين): طرحة كحلي، بالطو أبيض، سماعة، بنطلون سكراب ──
function docW(x, y, s, t, o) {
  o = o || {}; var g = "", b = Math.sin(t * 2) * 1.5;
  g += shape("M-26 -270 L-34 -12 L-2 -12 L4 -200 Z", SCRBD, true, 2.4) + E(-16, -8, 24, 9, "#f4efe0", 2);
  g += shape("M-10 -270 L32 -270 L36 -12 L4 -12 Z", SCRB, true, 2.4) + E(24, -8, 26, 9, "#f4efe0", 2);
  var u = "";
  u += shape("M-36 -420 Q0 -436 36 -420 L54 -190 Q2 -176 -52 -190 Z", COATW, false, 2.6) + line(8, -420, 12, -190, COATD, 2);
  u += R(18, -330, 26, 30, COATW, 1.8, 3);
  u += '<path d="M-6 -414 C-26 -380 -20 -330 4 -318 C24 -330 30 -380 18 -414" stroke="#2f3a44" stroke-width="3" fill="none"/>' + circle(4, -316, 7, "#9aa3ab", false, 1.8);
  // الدراع
  var H = o.hand || [40, -260];
  u += tube([[2, -404], [24, -330], H], 24, COATW) + circle(H[0] + 4, H[1], 11, SKINB, false, 2);
  // الراس بالطرحة
  u += shape("M-38 -470 C-46 -530 40 -546 50 -482 C54 -456 44 -430 30 -418 L-36 -412 C-48 -430 -46 -452 -38 -470 Z", HIJ, false, 2.4);
  u += shape("M8 -506 C34 -506 46 -486 44 -462 C42 -444 32 -432 16 -432 C4 -432 -2 -446 -2 -466 C-2 -490 0 -504 8 -506 Z", SKINB, false, 2.2);
  u += '<path d="M44 -474 q8 6 2 12" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2"/>';
  u += '<path d="M-34 -414 C-10 -400 30 -404 38 -420 L46 -400 C20 -384 -20 -386 -42 -398 Z" fill="' + HIJD + '" stroke="' + INK + '" stroke-width="2"/>';
  u += circle(28, -476, 3.6, INK, false, 0) + '<rect x="18" y="-484" width="20" height="14" rx="4" fill="none" stroke="' + INK + '" stroke-width="1.8"/>';
  u += o.smile ? '<path d="M22 -452 q8 7 15 -1" stroke="#b8434f" stroke-width="3" fill="none" stroke-linecap="round"/>' : line(24, -450, 34, -451, "#b8434f", 3);
  g += '<g transform="translate(0 ' + f(b) + ')">' + u + '</g>';
  return G(x, y, s, g);
}

// ── أيقونة ست صغيرة (للألف ست) ──
function womanIcon(x, y, s, col) { return G(x, y, s, circle(0, -12, 6, col, false, 0) + '<path d="M-8 12 L-5 -4 Q0 -8 5 -4 L8 12 Z" fill="' + col + '"/>'); }
// ميزان كفتين (lean موجب = الشمال أتقل)
function balance(x, y, s, lean, t, Lin, Rin) {
  var a = lean * 12, g = R(-8, -180, 16, 200, WOOD, 2.4, 4) + R(-70, 14, 140, 20, WOOD, 2.4, 6) + circle(0, -184, 12, ORANGE, false, 2.4);
  var arm = line(-160, 0, 160, 0, INK, 6), lx = -150, rx = 150;
  var pan = function (px, inner) { return line(px - 50, 70, px, 0, INK, 2) + line(px + 50, 70, px, 0, INK, 2) + '<path d="M' + (px - 70) + ' 70 Q' + px + ' 120 ' + (px + 70) + ' 70 Z" fill="#d8c59c" stroke="' + INK + '" stroke-width="2.4"/>' + G(px, 66, 1, inner); };
  g += G(0, -184, 1, arm + '<g transform="rotate(' + f(-a) + ' ' + lx + ' 0)"></g>', a);
  var dl = Math.sin(a * Math.PI / 180) * 150;
  g += G(0, -184, 1, '<g transform="rotate(' + f(a) + ')">' + line(-160, 0, 160, 0, INK, 7) + '</g>' + G(lx, -dl, 1, pan(0, Lin)) + G(rx, dl, 1, pan(0, Rin)));
  return G(x, y, s, g);
}
// تقويم بيتقلب (ورقة) فوقه السنة
function calFlip(x, y, s, txt, t, k) { if (k <= 0) return ""; return G(x, y, s * pop(k), card(-90, -80, 180, 170) + R(-90, -80, 180, 48, ORANGE, 2.6, 14) + circle(-50, -84, 8, INK, false, 0) + circle(50, -84, 8, INK, false, 0) + T(txt, 0, 50, 54, INK, 900)); }
// درع
function shield(x, y, s, col, t) { return G(x, y, s, shape("M0 -110 L90 -76 C90 10 60 70 0 110 C-60 70 -90 10 -90 -76 Z", col, true, 3) + '<path d="M0 -84 L64 -60 C64 4 42 50 0 80" stroke="#fff" stroke-width="4" fill="none" opacity=".5"/>'); }
// خريطة فنلندا مبسطة
function mapFI(x, y, s, k, t) {
  if (k <= 0) return ""; var d = "M-30 -230 L10 -250 L40 -220 L30 -170 L70 -120 L80 -40 L110 20 L90 90 L120 150 L80 210 L-10 240 L-90 220 L-110 170 L-80 110 L-60 40 L-20 -20 L-40 -80 L-90 -140 L-70 -180 L-30 -190 Z";
  return G(x, y, s * pop(k), shape(d, "#cfe0d2", true, 3) + circle(-40, 200, 10, ORANGE, false, 2.4) + T("هلسنكي", -40, 180, 20, INK, 800) + ring(-40, 200, 22, t, 1));
}
// إيد بتشاور / بتدوس (الصباع عند 0,0)
function tapHand(x, y, s, press) { var p = press ? 6 : 0; return G(x, y + p, s, shape("M-10 0 C-14 -4 -14 -10 -10 -14 L-8 -60 C-8 -72 10 -72 10 -60 L10 -30 L40 -26 C56 -24 62 -10 58 10 L50 70 L-20 70 L-40 20 C-46 6 -34 -2 -24 6 Z", SKINB, false, 2.6) + '<path d="M10 -20 L10 0 M30 -22 L30 -2" stroke="' + SKINS + '" stroke-width="2" fill="none"/>'); }
// أم بترضّع: الست رقم ٢ قاعدة وفي حضنها بيبي
function nursing(x, y, s, t) {
  // الأم قاعدة وشايلة البيبي في حضنها بالعرض: راسه في تنية كوعها ووشه لفوق ناحية وشها، ودراعها لافف تحته
  var g = mama(0, 0, 1, t, { smile: 1, hand: [92, -170] }), br = Math.sin(t * 2) * 1.5, bb = "";
  bb += G(114, -198 + br, 1, E(0, 0, 68, 28, ONES, 2.6) + '<ellipse cx="0" cy="0" rx="68" ry="28" fill="url(#hatch)" opacity=".35"/>' + '<path d="M-38 -24 q10 24 0 48" stroke="' + ONESD + '" stroke-width="3" fill="none"/>', 6);
  bb += E(182, -188 + br, 13, 10, SKINB, 2.2);
  bb += G(42, -214 + br, 0.6, '<g transform="scale(-1 1)">' + babyHead({ smile: 1 }, t) + '</g>', 30);
  // دراع الأم اللي قدام لافف تحت البيبي، والكف على ضهره
  bb += tube([[88, -170], [130, -174], [168, -188]], 22, BLOUSE) + '<path d="M166 -202 q20 -4 24 10 q-8 12 -24 8 Z" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2.2"/>';
  g += bb;
  return G(x, y, s, g) + heart(x + 40 * s, y - 380 * s + Math.sin(t * 3) * 6, 1.3 * s, "#c8323a");
}

// ════════════════ المشاهد ════════════════
// 0: عود صغير قد عود الكبريت… يتحط تحت جلد دراعك ويمنع الحمل تلات سنين!
shot(0, camMove([320, 540, 1.0], [320, 520, 1.08]), function (u, d, t) {
  var s = paper();
  s += match(320, 300, 260, 0, t, u > 0.3) + op(ease((u - 0.6) / 0.5), rodObj(320, 380, 260, 12, 0, t, { glow: 0.4 }));
  s += op(ease((u - 0.9) / 0.4), T("=", 320, 352, 40, ORANGE, 900));
  s += armBig(330, 730, 0.78, t, { mark: ease((u - 1.8) / 0.5), rod: ease((u - 2.2) / 0.6) });
  s += calFlip(500, 890, 0.7, ar(3), t, (u - 3.4) / 0.4) + tag("سنين", 380, 900, (u - 3.6) / 0.4, ORANGE, 28);
  return s;
});
// 1: طب إزاي حتة صغيرة كده تعمل كل ده من غير ما تحسي بيها؟
shot(1, camMove([320, 560, 1.0], [320, 540, 1.1]), function (u, d, t) {
  var s = paper() + armBig(290, 640, 0.82, t, { rod: 1, mark: 0.5 });
  s += qMark(460, 600, (u - 0.4) / 0.4, t, 0.9) + qMark(170, 360, (u - 1.2) / 0.4, t, 0.6);
  s += tag("مش حاسة بيها؟", 320, 880, (u - 1.8) / 0.4, ORANGE, 32);
  return s;
});
// 2: الكبسولة دي عود بلاستيك مرن، طوله أربعة سنتي وتخنه اتنين مللي بس.
shot(2, camMove([320, 540, 1.0], [320, 520, 1.08]), function (u, d, t) {
  var s = paper(), L = 400, r = 20;
  s += rodObj(320, 470, L, r, Math.sin(t * 1.2) * 3, t, { bend: u < 2 ? 18 : 6 });
  s += tag("مرن", 320, 340, (u - 0.8) / 0.4, OLIVE, 34);
  s += ruler(120, 540, L, 20, ease((u - 1.6) / 0.4), true) + nb("٤ سم", 320, 650, (u - 2.0) / 0.4, 26);
  s += inset(320, 830, 110, '<rect x="-120" y="-120" width="240" height="240" fill="' + PAPER + '"/>' + circle(0, 0, 50, ROD, false, 3) + circle(-12, -12, 14, "#fff", false, 0) + arrow(-90, 0, -54, 0, ORANGE, 3, 1) + arrow(90, 0, 54, 0, ORANGE, 3, 1) + T("٢ مم", 0, 90, 26, ORANGE, 900), (u - 2.8) / 0.4);
  return s;
});
// 3: جواها هرمون اسمه إيتونوجستريل، شبه هرمون البروجسترون اللي جسمك بيعمله.
shot(3, camMove([320, 540, 1.0], [320, 540, 1.06]), function (u, d, t) {
  var s = paper() + rodObj(320, 320, 440, 34, 0, t, { dots: 1, glow: ease((u - 0.3) / 0.5) });
  var mol = function (x, y, col, k) { var g = ""; for (var i = 0; i < 4; i++) { var hx = x + (i % 2) * 52 + Math.floor(i / 2) * 26 - 50, hy = y + Math.floor(i / 2) * 46 - 22, d = ""; for (var j = 0; j < 6; j++) { var a = j / 6 * 6.283 + 0.52; d += (j ? "L" : "M") + f(hx + Math.cos(a) * 30) + " " + f(hy + Math.sin(a) * 30); } g += '<path d="' + d + 'Z" fill="' + col + '" stroke="' + INK + '" stroke-width="2.6"/>'; } return pbub(0, 0, k, g); };
  s += G(190, 600, 1, mol(0, 0, "#f6d7b0", (u - 0.8) / 0.4)) + T("إيتونوجستريل", 190, 720, 26, ORANGE, 900).replace("<text", '<text opacity="' + f(clamp((u - 1.0) / 0.3)) + '"');
  s += G(460, 600, 1, mol(0, 0, "#f3e2c0", (u - 2.4) / 0.4)) + T("البروجسترون", 460, 720, 26, BLUE, 900).replace("<text", '<text opacity="' + f(clamp((u - 2.6) / 0.3)) + '"');
  s += T("≈", 325, 620, 70, INK, 900).replace("<text", '<text opacity="' + f(clamp((u - 2.8) / 0.3)) + '"') + tag("شبه بعض", 320, 850, (u - 3.2) / 0.4, OLIVE, 32);
  return s;
});
// 4: الدكتورة بتحطها في الجزء الداخلي من الدراع اللي مش بتكتبي بيه.
shot(4, camMove([320, 560, 1.0], [320, 560, 1.05]), function (u, d, t) {
  var s = paper() + armBig(290, 560, 0.82, t, { mark: ease((u - 0.6) / 0.5) });
  s += label(290 + 40 * 0.82, 560 + 30 * 0.82, 180, 760, "الجزء الداخلي", ORANGE, ease((u - 0.8) / 0.5), 24);
  var k = pop((u - 1.6) / 0.4);
  if (k > 0) s += G(470, 860, k, card(-120, -80, 240, 150) + G(-20, 30, 0.9, tapHand(0, 0, 0.8, false) + R(30, -80, 10, 90, "#46698a", 2, 3), -30) + crossMark(70, -30, 0.7, (u - 2.2) / 0.3)) + T("مش بتكتبي بيه", 470, 975, 24, INK, 900).replace("<text", '<text opacity="' + f(clamp((u - 2.2) / 0.3)) + '"');
  return s;
});
// 5: بحقنة بنج موضعي وإبرة مخصوص بتزقها تحت الجلد، والموضوع كله دقيقة أو اتنين.
shot(5, camMove([320, 520, 1.0], [320, 500, 1.06]), function (u, d, t) {
  var s = paper() + armSec(320, 420, 0.95, t, { numb: ease((u - 0.2) / 0.8), rod: 1, slide: (u - 1.6) / 1.6, needle: (u - 1.2) / 1.4, out: (u - 3.2) / 0.8, lab: (u - 0.4) / 0.8 });
  s += tag("بنج موضعي", 180, 260, (u - 0.3) / 0.4, BLUE, 30);
  s += G(470, 820, 0.9, clockCirc(t, (u - 3.6) / 0.4, ease((u - 3.6) / 1.4)));
  return s;
});
function clockCirc(t, k, frac) { if (pop(k) <= 0) return ""; return G(0, 0, pop(k), clockC(0, 0, 70, frac * 0.33, t, OLIVE) + T("١–٢ دقيقة", 0, 110, 26, INK, 900)); }
// 6: من غير جراحة ولا غرز، مجرد لزقة صغيرة.
shot(6, camMove([320, 560, 1.0], [340, 560, 1.1]), function (u, d, t) {
  var s = paper() + armBig(290, 600, 0.82, t, { band: (u - 1.2) / 0.4, rod: 0.5 });
  s += G(170, 320, pop(u / 0.3), '<path d="M-40 -30 L40 30 M-40 30 L40 -30" stroke="' + INK + '" stroke-width="0"/>' + tag("جراحة", 0, 0, 1, INK, 26)) + crossMark(170, 320, 0.8, (u - 0.3) / 0.3);
  s += G(420, 330, pop((u - 0.6) / 0.3), tag("غرز", 0, 0, 1, INK, 26)) + crossMark(420, 330, 0.8, (u - 0.9) / 0.3);
  s += label(290 + 100 * 0.82, 600 + 26 * 0.82, 470, 820, "لزقة صغيرة", OLIVE, ease((u - 1.5) / 0.5), 24);
  return s;
});
// 7: ومن أول يوم، الكبسولة بتبدأ تسرّب كمية صغيرة جدًا من الهرمون في الدم.
shot(7, camMove([320, 520, 1.0], [320, 500, 1.08]), function (u, d, t) {
  var s = paper() + armSec(320, 400, 0.95, t, { rod: 1, rel: ease((u - 0.8) / 1.0) });
  s += calFlip(170, 270, 0.6, ar(1), t, u / 0.4) + tag("أول يوم", 340, 270, (u - 0.3) / 0.4, ORANGE, 28);
  s += label(320 - 60, 400 + 190 * 0.95, 200, 880, "الدم", BLUE, ease((u - 2.0) / 0.5), 24) + label(320, 400 + 118 * 0.95, 470, 880, "هرمون", ORANGE, ease((u - 1.4) / 0.5), 24);
  return s;
});
// 8: كمية بتتقاس بالميكروجرام، يعني جزء من مليون من الجرام كل يوم.
shot(8, camMove([320, 540, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var s = paper(), n = counter(u, 0.4, 2.2, 0, 1000000);
  s += G(320, 460, pop(u / 0.3), R(-170, -40, 340, 150, "#d9d4c4", 3, 16) + R(-130, -10, 260, 70, SCREEN, 2.4, 8) + T("0.000001 g", 0, 38, 34, ECG, 800).replace("direction:rtl", "direction:ltr") + R(-200, -64, 400, 26, "#b9bcc0", 2.4, 8) + circle(0, -90 + Math.sin(t * 3) * 2, 6, HORM, false, 1.6));
  s += nb("ميكروجرام", 320, 300, (u - 0.2) / 0.4, 26);
  s += G(320, 760, pop((u - 1.6) / 0.4), card(-230, -70, 460, 140) + T("١ من " + ar(n.toLocaleString("en-US")), 0, 14, 34, ORANGE, 900));
  s += tag("كل يوم", 320, 900, (u - 3.2) / 0.4, BLUE, 30);
  return s;
});
// 9: الهرمون ده بيبعت رسالة للمخ: مفيش داعي تطلع بويضة الشهر ده.
shot(9, camMove([320, 520, 1.0], [320, 420, 1.25]), function (u, d, t) {
  var s = paper() + bodyW(320, 470, 0.72, t, { xray: ease(u / 0.5), dots: ease((u - 0.3) / 0.5), msg: (u - 1.8) / 1.6, rodG: 0.8 });
  s += bubble("مفيش بويضة الشهر ده", 330, 230, (u - 1.6) / 0.4, 22, -20);
  s += label(320, 470 - 176 * 0.72, 140, 300, "المخ", ORANGE, ease((u - 0.8) / 0.5), 22);
  return s;
});
// 10: فالمبيض بيرتاح، ومن غير بويضة مفيش حمل.
shot(10, camMove([320, 540, 1.0], [320, 520, 1.06]), function (u, d, t) {
  var s = paper() + uterusF(320, 520, 1.15, t, { rest: ease((u - 0.2) / 0.6) });
  s += label(320 - 190 * 1.15, 520 - 70 * 1.15, 140, 760, "المبيض", BLUE, ease((u - 0.3) / 0.5), 24);
  s += G(470, 830, pop((u - 1.4) / 0.4), card(-140, -60, 280, 120) + circle(-80, 0, 24, "#fdf3d8", false, 2.4) + crossMark(-80, 0, 0.6, 1) + T("مفيش حمل", 30, 10, 28, INK, 900));
  return s;
});
// 11: ولو حصل وطلعت بويضة، فيه خطة تانية جاهزة.
shot(11, camMove([320, 540, 1.0], [300, 520, 1.1]), function (u, d, t) {
  var s = paper() + uterusF(320, 520, 1.15, t, { egg: (u - 0.2) / 1.6 });
  s += tag("خطة تانية", 470, 860, (u - 1.8) / 0.4, OLIVE, 32) + op(clamp((u - 2.0) / 0.4), shield(170, 860, 0.6, OLIVE, t));
  return s;
});
// 12: الهرمون بيخلي الإفرازات اللي على باب الرحم تقيلة زي الجيلي، فالحيوانات المنوية متعرفش تعدي.
shot(12, camMove([320, 540, 1.0], [320, 690, 1.3]), function (u, d, t) {
  var s = paper() + uterusF(320, 500, 1.15, t, { gel: ease((u - 0.6) / 0.8), sperm: ease((u - 2.8) / 0.6) });
  s += label(320 - 30 * 1.15, 500 + 180 * 1.15, 380, 860, "زي الجيلي", OLIVE, ease((u - 1.4) / 0.5), 22);
  s += crossMark(320, 500 + 250 * 1.15, 0.6, (u - 4.0) / 0.3);
  return s;
});
// 13: وكمان بيخلي بطانة الرحم رفيعة، فمتبقاش مناسبة إن حاجة تتثبت فيها.
shot(13, camMove([320, 520, 1.1], [320, 500, 1.2]), function (u, d, t) {
  var s = paper() + uterusF(320, 520, 1.15, t, { lin: 1 - 0.75 * ease((u - 0.4) / 1.2), gel: 1 });
  s += label(320 - 80 * 1.15, 520 - 120 * 1.15, 140, 260, "البطانة", ORANGE, ease((u - 0.3) / 0.5), 24) + tag("رفيعة", 470, 260, (u - 1.4) / 0.4, ORANGE, 30);
  s += op(clamp((u - 2.4) / 0.4), circle(320, 520 - 100 * 1.15 + Math.sin(t * 6) * 6, 12, "#fdf3d8", false, 2)) + crossMark(320, 520 - 100 * 1.15, 0.5, (u - 3.2) / 0.3);
  return s;
});
// 14: النتيجة إن أقل من واحدة من كل ألف ست في السنة ممكن تحمل.
shot(14, camMove([320, 540, 1.0], [320, 520, 1.06]), function (u, d, t) {
  var s = paper(), n = Math.floor(ease(u / 2.0) * 1000), g = "";
  for (var i = 0; i < n; i++) { var cx = 80 + (i % 40) * 12.3, cy = 330 + Math.floor(i / 40) * 22; g += i === 517 && u > 2.4 ? womanIcon(cx, cy, 1.2, ORANGE) : womanIcon(cx, cy, 0.5, GREY); }
  s += g + nb("١٠٠٠ ست", 320, 260, (u - 0.2) / 0.4, 24);
  if (u > 2.4) s += ring(80 + (517 % 40) * 12.3, 330 + Math.floor(517 / 40) * 22, 26, t, 1);
  s += tag("أقل من ١", 320, 940, (u - 2.6) / 0.4, ORANGE, 34);
  return s;
});
// 15: وده يخليها أقوى من ربط الأنابيب نفسه!
shot(15, camMove([320, 540, 1.0], [320, 520, 1.05]), function (u, d, t) {
  var lean = ease((u - 0.6) / 0.8);
  var Lin = rodObj(0, -14, 100, 8, 0, t, {}), Rin = tube([[-40, -10], [-14, -24], [14, -24], [40, -10]], 8, MUSW2) + line(-4, -32, 4, -16, INK, 3) + line(4, -32, -4, -16, INK, 3);
  var s = paper() + balance(320, 600, 1.2, lean, t, Lin, Rin);
  s += T("الكبسولة", 320 - 150 * 1.2, 690, 26, ORANGE, 900) + T("ربط الأنابيب", 320 + 150 * 1.2, 690, 26, BLUE, 900);
  s += tag("أقوى!", 320, 860, (u - 1.4) / 0.4, ORANGE, 40);
  return s;
});
// 16: وبعد تلات سنين، الدكتورة بتطلعها من فتحة صغيرة قد تلاتة مللي.
shot(16, camMove([320, 520, 1.0], [300, 500, 1.1]), function (u, d, t) {
  var yr = Math.min(3, 1 + Math.floor(ease(u / 1.0) * 2.99)), s = paper();
  s += calFlip(170, 260, 0.62, ar(yr), t, u / 0.3) + tag("سنين", 320, 260, (u - 0.3) / 0.4, ORANGE, 26);
  s += armSec(320, 470, 0.9, t, { rod: 1, numb: ease((u - 0.8) / 0.4), cut: (u - 1.6) / 1.6, band: 0 });
  s += numBox("3 mm", 470, 860, (u - 2.6) / 0.4, 24) + label(320 - 120 * 0.9, 470, 200, 860, "فتحة صغيرة", BLOOD, ease((u - 2.0) / 0.5), 22);
  return s;
});
// 17: والخصوبة بترجع بسرعة، وممكن تحملي في خلال أسابيع.
shot(17, camMove([320, 540, 1.0], [320, 520, 1.06]), function (u, d, t) {
  var s = paper() + uterusF(320, 500, 1.1, t, { rest: 1 - ease(u / 0.6), egg: (u - 0.6) / 1.4 });
  s += sparkle(320 - 190 * 1.1, 500 - 70 * 1.1, t, ease((u - 0.4) / 0.4), 6, 70) + tag("بترجع بسرعة", 320, 260, (u - 0.3) / 0.4, OLIVE, 30);
  s += tag("أسابيع", 320, 880, (u - 1.8) / 0.4, BLUE, 34);
  return s;
});
// 18: أشهر حاجة ممكن تضايق إن الدورة بتتلخبط، تنزل نقط، أو تختفي خالص.
shot(18, camMove([320, 540, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var s = paper(), k = pop(u / 0.3), g = card(-240, -70, 480, 400) + R(-240, -70, 480, 50, ORANGE, 2.6, 14) + T("تقويم الدورة", 0, -32, 26, "#fff", 900);
  for (var i = 0; i < 28; i++) {
    var cx = -210 + (i % 7) * 70, cy = Math.floor(i / 7) * 74 + 10, on = hash(i * 7 + Math.floor(t * 1.5)) > 0.72;
    g += R(cx, cy, 62, 66, "#fbf6ea", 1.6, 6);
    if (u > 1.4 && u < 3.4 && on) g += dropS(cx + 31, cy + 40, 0.28, BLOOD);
  }
  s += G(320, 400, k, g);
  s += tag("بتتلخبط", 160, 860, (u - 1.0) / 0.4, ORANGE, 28) + tag("نقط", 330, 860, (u - 2.0) / 0.4, BLOOD, 28) + tag("تختفي", 490, 860, (u - 3.4) / 0.4, BLUE, 28);
  return s;
});
// 19: ومفيهاش إستروجين، فينفع للأم المرضعة.
shot(19, camMove([320, 600, 1.0], [320, 600, 1.06]), function (u, d, t) {
  var s = room2(t) + nursing(250, FL2, 1.25, t);
  s += G(480, 320, pop(u / 0.3), card(-110, -50, 220, 100) + T("إستروجين", 0, 12, 26, INK, 900)) + crossMark(480, 320, 0.9, (u - 0.6) / 0.3);
  s += check(480, 520, (u - 1.6) / 0.4) + tag("ينفع للمرضعة", 320, 200, (u - 1.8) / 0.4, OLIVE, 28);
  return s;
});
// 20: بس مش مناسبة لكل الستات، فلازم كشف عند الدكتورة الأول.
shot(20, camMove([320, 600, 1.0], [320, 600, 1.06]), function (u, d, t) {
  var s = room2(t) + R(20, 520, 160, 260, "#f4efe0", 2.4, 6) + T("+", 100, 620, 80, "#c8323a", 900);
  s += mama(200, FL2, 1.2, t, { stand: 1, hand: [60, -230] });
  s += flip(450, docW(450, FL2, 1.2, t, { smile: 1, hand: [60, -270] }));
  s += G(450 - 90, 520, 1, op(clamp((u - 1.0) / 0.3), R(-34, -46, 68, 92, "#f4efe0", 2.4, 6) + line(-20, -24, 20, -24, INK, 2) + line(-20, -6, 20, -6, INK, 2) + line(-20, 12, 10, 12, INK, 2)));
  s += tag("مش لكل الستات", 320, 200, (u - 0.2) / 0.4, ORANGE, 30) + tag("كشف الأول", 320, 980, (u - 1.6) / 0.4, OLIVE, 30);
  return s;
});
// 21: وخدي بالك، مبتحميش من الأمراض اللي بتنتقل بالعلاقة.
shot(21, camMove([320, 540, 1.0], [320, 540, 1.06]), function (u, d, t) {
  var s = paper() + op(0.85, shield(320, 520, 1.6, "#cfe0e8", t)) + rodObj(320, 520, 200, 12, 0, t, {});
  for (var i = 0; i < 6; i++) { var a = i / 6 * 6.283 + t * 0.4, r = 230 - 40 * Math.sin(t * 2 + i); s += op(clamp((u - 0.6) / 0.4), germ(320 + Math.cos(a) * r, 520 + Math.sin(a) * r, 1.3, t + i, i % 2 ? "#b0577a" : "#7aa64a")); }
  s += crossMark(320, 520, 1.6, (u - 1.4) / 0.3) + tag("مبتحميش", 320, 860, (u - 1.6) / 0.4, ORANGE, 36);
  return s;
});
function germ(x, y, s, t, col) { var g = E(0, 0, 14, 9, col, 2); for (var i = 0; i < 6; i++) { var a = i / 6 * 6.283 + Math.sin(t * 3) * 0.2; g += line(Math.cos(a) * 14, Math.sin(a) * 9, Math.cos(a) * 20, Math.sin(a) * 14, INK, 1.4); } g += circle(-4, -2, 2.4, INK, false, 0) + circle(4, -2, 2.4, INK, false, 0); return G(x, y, s, g, Math.sin(t * 2) * 20); }
// 22: والغريب إن أول كبسولة في العالم كانت ست كبسولات مرة واحدة!
shot(22, camMove([320, 560, 1.0], [320, 540, 1.08]), function (u, d, t) {
  var s = paper() + armBig(320, 640, 0.9, t, {});
  var fan = "";
  for (var i = 0; i < 6; i++) { var k = ease((u - 0.8 - i * 0.25) / 0.3), a = -50 + i * 20; fan += op(k, G(0, 0, 1, rodObj(0, -70, 110, 7, 0, t, {}), a * k)); }
  s += G(320 + 40 * 0.9, 640 + 30 * 0.9, 1, fan);
  s += nb("٦ كبسولات", 320, 300, (u - 2.4) / 0.4, 28) + tag("!", 150, 420, (u - 2.8) / 0.3, ORANGE, 50);
  return s;
});
// 23: اسمها نوربلانت، ونزلت في فنلندا سنة ألف تسعمية تلاتة وتمانين.
shot(23, camMove([320, 540, 1.0], [320, 520, 1.08]), function (u, d, t) {
  var s = paper() + nb("Norplant", 320, 250, u / 0.4, 30).replace("direction:rtl", "direction:ltr");
  s += mapFI(320, 600, 1.1, (u - 1.0) / 0.4, t) + T("فنلندا", 440, 520, 30, INK, 900).replace("<text", '<text opacity="' + f(clamp((u - 1.2) / 0.3)) + '"');
  s += numBox("1983", 320, 920, (u - 2.4) / 0.4, 32);
  return s;
});
// 24: ولو وصلت لحد هنا متنساش تدوس لايك وتابعنا
shot(24, camMove([320, 540, 1.0], [320, 560, 1.06]), function (u, d, t) {
  var tap = u > 1.9, s = paper() + pageCard(t, tap && u > 2.0, pop(u / 0.4));
  s += likeIcon(500, 220, (u - 0.9) / 0.4, t);
  var hp = ease((u - 1.3) / 0.6) * (1 - ease((u - 2.4) / 0.5));
  if (hp > 0) s += tapHand(lerp(640, 470, hp), lerp(900, 690, hp), 1.1, tap && u < 2.2);
  s += sparkle(450, 655, t, ease((u - 2.0) / 0.4), 6, 110);
  return s;
});
