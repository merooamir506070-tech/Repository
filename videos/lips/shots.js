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
// لحس الشفايف في الشتا: مشهد لكل سطر (0 لـ23)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص (320, 522).
// رسومات مشتركة: وش الراجل من قدام faceF()، والشفايف المقرّبة lipsF()/lipsBig()، وقطاع الجلد skinSec() (جلد عادي شمال، شفايف يمين).
var WATER = "#8fc3dc", WATERD = "#4d8fb0", LIPC = "#cf6f69", LIPDRY = "#c59a88", RED = "#d6493c", VAS = "#f3e3a4", ENZ = "#8a5fa8", OIL = "#e8b93c", SNOWC = "#f7f7f2";
function mix(a, b, k) { k = clamp(k); var h = function (c, i) { return parseInt(c.substr(1 + i * 2, 2), 16); }, s = "#"; for (var i = 0; i < 3; i++) s += ("0" + Math.round(lerp(h(a, i), h(b, i), k)).toString(16)).slice(-2); return s; }
function pth(d, col, w, ex) { return '<path d="' + d + '" stroke="' + (col || INK) + '" stroke-width="' + f(w || 2) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"' + (ex || "") + '/>'; }
// اسم جزء: نقطة وخط، والكلام في كارت عند آخر الخط (عشان مايدخلش في الخط)
function lab2(px, py, lx, ly, text, col, k, sz) { k = clamp(k); if (k <= 0) return ""; var e = clamp(k * 1.6); return line(px, py, lerp(px, lx, e), lerp(py, ly, e), INK, 3) + circle(px, py, 6, col || INK, false, 1.6) + tag(text, lx, ly, (k - 0.45) / 0.4, col || INK, sz || 28); }
function kf(u, a, dur) { return ease((u - a) / (dur || 0.6)); }

// ── بخار طالع: خطوط متموجة ونقط بتخف ──
function vapor(x, y, w, t, n, k, h, col) {
  if (k <= 0) return ""; var s = ""; h = h || 160; col = col || WATERD;
  for (var i = 0; i < n; i++) {
    var p = (t * 0.45 + hash(i * 3)) % 1, xx = x - w / 2 + (i + 0.5) / n * w, yy = y - p * h, a = Math.sin(p * Math.PI);
    s += op(k * a, pth("M" + f(xx) + " " + f(yy) + " q12 -14 0 -28 q-12 -14 0 -28", col, 4) + (i % 2 ? circle(xx + 16, yy - 10, 5, WATER, false, 1.6) : ""));
  }
  return s;
}
function snow(t, n, k) { var s = ""; for (var i = 0; i < n; i++) { var y = wrap(hash(i) * 1300 + t * (60 + 50 * hash(i + 9)), -100, 1150), x = wrap(hash(i + 40) * 900 + t * 34 + Math.sin(t + i) * 18, -120, 780); s += circle(x, y, 4 + 5 * hash(i + 5), SNOWC, false, 1.1); } return op(k == null ? 1 : k, s); }
function drop(x, y, s, col) { return dropS(x, y, s, col || WATER); }

// ── الشفايف من قدام حوالين (0,0)، عرضها 140 ──
// o: open فتحة البق، dry 0..1، wet 0..1، lick 0..1 اللسان ماشي على الشفايف، smile، ring الحلقة الحمرا، vas فازلين، sw سُمك الخط
function lipsF(x, y, s, o) {
  o = o || {}; var g = "", op_ = o.open || 0, dy = 26 * op_, dr = clamp(o.dry || 0), w = o.sw || 2.2, c = mix(LIPC, LIPDRY, dr), cl = mix("#dd8680", "#d6b2a2", dr), sm = o.smile ? -9 * o.smile : 0;
  var L_ = "-70 " + f(sm), Rr = "70 " + f(sm);
  var UP = "M" + L_ + " C-46 -16 -26 -34 -11 -31 C-5 -30 -3 -26 0 -26 C3 -26 5 -30 11 -31 C26 -34 46 -16 " + Rr + " C44 " + f(4 - dy * 0.5) + " 22 " + f(1 - dy) + " 0 " + f(4 - dy) + " C-22 " + f(1 - dy) + " -44 " + f(4 - dy * 0.5) + " " + L_ + " Z";
  var LO = "M" + L_ + " C-44 " + f(4 + dy * 0.5) + " -22 " + f(3 + dy) + " 0 " + f(5 + dy) + " C22 " + f(3 + dy) + " 44 " + f(4 + dy * 0.5) + " " + Rr + " C48 " + f(30 + dy) + " 26 " + f(42 + dy) + " 0 " + f(42 + dy) + " C-26 " + f(42 + dy) + " -48 " + f(30 + dy) + " " + L_ + " Z";
  if (o.ring) g += op(o.ring, E(0, 6, 112, 72, "#e0695c", 0).replace("<ellipse", '<ellipse opacity=".55"') + E(0, 6, 98, 60, "#e88f80", 0).replace("<ellipse", '<ellipse opacity=".6"') + (function () { var q = ""; for (var i = 0; i < 26; i++) { var a = i / 26 * 6.283, r = 0.9 + 0.12 * hash(i); q += circle(Math.cos(a) * 104 * r, 6 + Math.sin(a) * 66 * r, 2.2 + 1.6 * hash(i + 4), "#c43d34", false, 0); } return q; })());
  if (op_ > 0.02) g += '<path d="M' + L_ + " C-44 " + f(4 - dy * 0.5) + " -22 " + f(1 - dy) + " 0 " + f(4 - dy) + " C22 " + f(1 - dy) + " 44 " + f(4 - dy * 0.5) + " " + Rr + " C44 " + f(4 + dy * 0.5) + " 22 " + f(3 + dy) + " 0 " + f(5 + dy) + " C-22 " + f(3 + dy) + " -44 " + f(4 + dy * 0.5) + " " + L_ + ' Z" fill="#5a2622" stroke="' + INK + '" stroke-width="' + w + '"/>' + (op_ > 0.4 ? '<path d="M-38 ' + f(-dy * 0.72) + " Q0 " + f(4 - dy) + " 38 " + f(-dy * 0.72) + " L34 " + f(-dy * 0.72 + 11) + " Q0 " + f(14 - dy) + " -34 " + f(-dy * 0.72 + 11) + ' Z" fill="#fbf8ef" stroke="' + INK + '" stroke-width="' + w * 0.5 + '"/>' : "");
  g += '<path d="' + LO + '" fill="' + cl + '" stroke="' + INK + '" stroke-width="' + w + '" stroke-linejoin="round"/><path d="' + UP + '" fill="' + c + '" stroke="' + INK + '" stroke-width="' + w + '" stroke-linejoin="round"/>';
  // خطوط الشفايف الطبيعية
  var ln = ""; for (var i = -5; i <= 5; i++) { var q = i / 5.6, hU = 20 * (1 - q * q), hL = 26 * (1 - q * q); ln += "M" + f(i * 11.4) + " " + f(-3 - dy * (1 - q * q) + sm * q * q) + " l" + f(i * 0.5) + " " + f(-hU * 0.62) + " M" + f(i * 11.4) + " " + f(12 + dy * (1 - q * q) + sm * q * q) + " l" + f(i * 0.6) + " " + f(hL * 0.7) + " "; }
  g += pth(ln, mix("#a84f4c", "#8d6152", dr), w * 0.45, ' opacity=".65"');
  if (dr > 0.05) {   // شقوق وقشر
    var cr = [[-34, 14, 3, 17], [-12, 11, -4, 26], [14, 12, 5, 24], [38, 13, -3, 15], [-24, -8, 3, -14], [20, -8, -4, -15], [0, 12, 2, 18]], k2 = clamp(dr * 1.2);
    cr.forEach(function (c0, j) { var y0 = c0[1] + (c0[1] > 0 ? dy * 0.85 : -dy * 0.85), m = clamp(k2 * 1.6 - j * 0.1); if (m > 0) g += '<path d="M' + f(c0[0] - 2.6) + " " + f(y0) + " L" + f(c0[0] + c0[2]) + " " + f(y0 + c0[3] * 0.5 * m) + " L" + f(c0[0] + c0[2] * 0.3) + " " + f(y0 + c0[3] * m) + " L" + f(c0[0] + c0[2] + 3) + " " + f(y0 + c0[3] * 0.45 * m) + " L" + f(c0[0] + 2.6) + " " + f(y0) + ' Z" fill="#8e2f2a" stroke="#5a1f1a" stroke-width="' + w * 0.35 + '"/>'; });
    [[-46, 14], [-4, 34], [28, 30], [48, 8], [-30, -14], [32, -14], [6, -16]].forEach(function (c0, j) { var y0 = c0[1] + (c0[1] > 0 ? dy * 0.8 : -dy * 0.8); g += op(clamp(dr * 1.6 - 0.4), pth("M" + (c0[0] - 5) + " " + f(y0) + " q4 -6 9 -1 q-3 1 -4 5 Z", "#8d6152", w * 0.4).replace('fill="none"', 'fill="#f3e2d4"')); });
  }
  var wt = clamp(o.wet || 0);
  if (wt > 0) g += '<g opacity="' + f(wt) + '"><path d="' + UP + '" fill="' + WATER + '" opacity=".42"/><path d="' + LO + '" fill="' + WATER + '" opacity=".42"/>' + pth("M-34 " + f(20 + dy) + " Q-16 " + f(31 + dy) + " 6 " + f(31 + dy) + " M18 " + f(29 + dy) + " l5 -1.5", "#fff", w * 2) + pth("M-30 " + f(-16 - dy * 0.6) + " Q-22 " + f(-22 - dy) + " -13 " + f(-23 - dy) + " M22 " + f(-20 - dy) + " l7 3", "#fff", w * 1.5) + "</g>";
  if (o.vas) g += '<g opacity="' + f(clamp(o.vas)) + '"><path d="' + UP + '" fill="' + VAS + '" opacity=".6"/><path d="' + LO + '" fill="' + VAS + '" opacity=".6"/>' + pth("M-34 " + f(20 + dy) + " Q-12 " + f(32 + dy) + " 12 " + f(31 + dy), "#fffdf2", w * 2) + "</g>";
  var lk = o.lick; if (lk != null && lk > 0 && lk < 1) {   // اللسان: طالع من البق وطرفه ماشي على الشفة اللي فوق وبعدين اللي تحت
    var out_ = Math.min(1, Math.min(lk, 1 - lk) * 8), tx, ty;
    if (lk < 0.5) { tx = lerp(-42, 42, lk * 2); ty = -20 - 7 * (1 - Math.pow(tx / 42, 2)) - dy * 0.6; } else { tx = lerp(42, -42, (lk - 0.5) * 2); ty = 27 + 8 * (1 - Math.pow(tx / 42, 2)) + dy * 0.6; }
    var bx = tx * 0.35, by = 4, ex = lerp(bx, tx, out_), ey = lerp(by, ty, out_), d = "M" + f(bx) + " " + by + " Q" + f(lerp(bx, ex, 0.7)) + " " + f(lerp(by, ey, 0.3)) + " " + f(ex) + " " + f(ey);
    // اللسان طالع من خط البق: الجزء اللي جوه البق بيتقص
    var tw = 36, up_ = lk < 0.5, my = up_ ? 5 + dy * 0.5 : 3 - dy * 0.5, cl_ = up_ ? "M-90 -120 H90 V" + f(my) + " H-90 Z" : "M-90 " + f(my) + " H90 V140 H-90 Z", ang = Math.atan2(ey - by, ex - bx);
    g += clipD(cl_, pth(d, INK, tw + w * 2) + pth(d, "#e58a8f", tw) + pth("M" + f(bx) + " " + by + " L" + f(lerp(bx, ex, 0.7)) + " " + f(lerp(by, ey, 0.7)), "#c9666d", w) + pth("M" + f(ex + Math.cos(ang - 1.1) * 11) + " " + f(ey + Math.sin(ang - 1.1) * 11) + " L" + f(ex + Math.cos(ang - 0.3) * 12) + " " + f(ey + Math.sin(ang - 0.3) * 12), "#fbe3e2", w * 1.5)) + pth("M" + f(bx - tw / 2 - w) + " " + f(my) + " H" + f(bx + tw / 2 + w), INK, w);
  }
  return G(x, y, s, g);
}

// ── وش الراجل من قدام (شخصية جديدة): طاقية صوف وكوفية وجاكيت. البق عند (0, 88) ──
// o: lips اختيارات الشفايف، eyes 0..1، look، brow، noHat (بيجامة)، kid (طفل)، chez (مخترع الفازلين)
function faceF(x, y, s, t, o) {
  o = o || {}; var g = "", kid = o.kid, chez = o.chez, sk = o.pale ? "#edd0ba" : SKINB, bob = Math.sin(t * 2) * 2, sw = Math.sin(t * 2.6) * 7;
  // الكتاف والرقبة
  var coat = kid ? "#5f93ad" : chez ? "#4a4038" : o.noHat ? "#8fa7bd" : "#4d6a57";
  g += shape("M-250 460 C-246 300 -190 246 -80 222 L80 222 C190 246 246 300 250 460 L250 560 L-250 560 Z", coat, true, 3);
  g += R(-46, 128, 92, 110, mix(sk, "#d99f7c", 0.35), 2.6, 14);
  if (chez) { g += shape("M-62 214 L0 262 L62 214 L74 250 L16 300 L-16 300 L-74 250 Z", "#fbf8ef", false, 2.4) + shape("M0 276 L-46 254 L-46 302 Z M0 276 L46 254 L46 302 Z", "#7a2f2a", false, 2.2) + circle(0, 277, 9, "#7a2f2a", false, 2) + shape("M-80 226 L-20 480 L-120 480 L-150 262 Z", "#3a322c", false, 2.4) + shape("M80 226 L20 480 L120 480 L150 262 Z", "#3a322c", false, 2.4); }
  else if (o.noHat) { g += shape("M-60 216 L0 286 L60 216 L80 236 L10 330 L-10 330 L-80 236 Z", "#dfe7ec", false, 2.4) + line(0, 330, 0, 556, INK, 2) + circle(10, 380, 6, "#fff", false, 1.6) + circle(10, 460, 6, "#fff", false, 1.6); }
  else {
    var sc = kid ? "#e0a03a" : "#c98b2e", sd = kid ? "#c4532c" : "#8f3f2c";
    g += line(0, 300, 0, 556, INK, 2.4);
    g += shape("M54 268 L" + f(96 + sw) + " 452 L" + f(34 + sw) + " 462 L10 276 Z", sc, true, 2.6) + pth("M" + f(80 + sw * 0.6) + " 390 l-58 9 M" + f(88 + sw * 0.8) + " 422 l-60 9", sd, 9);
    for (var i = 0; i < 6; i++) g += line(38 + sw + i * 11, 461 - i * 1.6, 36 + sw * 1.3 + i * 11, 482, sd, 3);
    g += shape("M-118 206 C-70 250 70 250 118 206 C134 240 120 282 90 292 C40 312 -40 312 -90 292 C-120 282 -134 240 -118 206 Z", sc, true, 3) + pth("M-90 236 q6 24 -4 46 M-30 252 q4 24 -2 46 M34 252 q4 24 -2 46 M92 236 q-4 24 4 44", sd, 8);
  }
  var h = "";
  // الودان والوش
  h += shape("M-124 -34 C-156 -48 -160 14 -124 24 Z", sk, false, 2.6) + shape("M124 -34 C156 -48 160 14 124 24 Z", sk, false, 2.6);
  h += kid ? shape("M-132 -30 C-134 -180 134 -180 132 -30 C140 60 96 158 0 160 C-96 158 -140 60 -132 -30 Z", sk, false, 3) : shape("M-126 -50 C-130 -190 130 -190 126 -50 C128 30 118 92 82 134 C52 170 -52 170 -82 134 C-118 92 -128 30 -126 -50 Z", sk, false, 3);
  if (!chez) h += op(o.cold == null ? 0.55 : o.cold, E(-78, 34, 27, 17, "#ea8d78", 0) + E(78, 34, 27, 17, "#ea8d78", 0));
  if (!kid && !chez) h += '<path d="M-116 36 C-112 92 -96 118 -78 134 C-50 166 50 166 78 134 C96 118 112 92 116 36 C104 66 96 74 84 66 C76 128 52 144 0 146 C-52 144 -76 128 -84 66 C-96 74 -104 66 -116 36 Z" fill="#5a4030" opacity=".22"/>';
  // العيون
  var e = o.eyes == null ? 1 : o.eyes; if (Math.sin(t * 1.7) > 0.985) e = 0; var lx = (o.look || [0, 0])[0], ly = (o.look || [0, 0])[1], ek = kid ? 1.25 : 1;
  [-50, 50].forEach(function (ex) {
    if (e > 0.3) h += '<g transform="translate(' + ex + ' -28) scale(' + ek + ')">' + '<path d="M-24 2 Q0 ' + f(-24 * e) + ' 24 2 Q0 ' + f(17 * e) + ' -24 2 Z" fill="#fff" stroke="' + INK + '" stroke-width="2.4"/>' + circle(lx * 7, -1 + ly * 5, 8.6, "#5b3b26", false, 1.4) + circle(lx * 7, -1 + ly * 5, 4.2, "#17110d", false, 0) + circle(lx * 7 + 3, -4 + ly * 5, 2.4, "#fff", false, 0) + '</g>';
    else h += pth("M" + (ex - 22) + " -28 Q" + ex + " " + (o.lips && o.lips.smile ? -44 : -14) + " " + (ex + 22) + " -28", INK, 3.6);
  });
  var br = o.brow || 0, bc = chez ? "#8b8378" : kid ? "#8a5a2c" : "#3a271c";
  h += pth("M-78 " + f(-58 + br * 4) + " Q-52 -74 -26 " + f(-60 - br * 12), bc, kid ? 5 : 8) + pth("M78 " + f(-58 + br * 4) + " Q52 -74 26 " + f(-60 - br * 12), bc, kid ? 5 : 8);
  h += pth(kid ? "M-12 26 Q0 36 12 26" : "M-6 -20 C-10 8 -22 24 -18 32 C-12 40 12 40 18 32 C20 28 16 22 14 18", INK, 2.6) + (o.cold === 0 || chez ? "" : op(0.5, E(0, 26, 17, 11, "#e5806c", 0)));
  h += lipsF(0, 88, kid ? 0.62 : 0.72, o.lips || {});
  // الشعر أو الطاقية
  if (chez) {
    h += shape("M-126 -40 C-146 -70 -140 -130 -104 -146 C-112 -110 -108 -80 -112 -30 Z", "#b9b1a4", true, 2.4) + shape("M126 -40 C146 -70 140 -130 104 -146 C112 -110 108 -80 112 -30 Z", "#b9b1a4", true, 2.4);
    h += pth("M-108 -140 C-60 -176 60 -176 108 -140", "#b9b1a4", 10) + pth("M-50 -108 Q0 -118 50 -108 M-40 -92 Q0 -100 40 -92", INK, 1.6, ' opacity=".45"');
    h += shape("M0 48 C-22 38 -62 46 -92 74 C-70 78 -36 76 0 64 C36 76 70 78 92 74 C62 46 22 38 0 48 Z", "#cfc8bb", true, 2.4);
    h += '<g fill="none" stroke="' + INK + '" stroke-width="3"><circle cx="-50" cy="-28" r="33"/><circle cx="50" cy="-28" r="33"/><path d="M-17 -30 Q0 -40 17 -30 M-83 -32 L-124 -26 M83 -32 L124 -26"/></g>';
  } else if (kid) {
    h += shape("M-134 -30 C-146 -150 -70 -186 0 -180 C80 -188 146 -140 134 -30 C122 -72 100 -96 74 -104 C40 -84 -10 -92 -34 -110 C-60 -96 -120 -92 -134 -30 Z", "#a06a34", true, 2.8) + shape("M-8 -178 C-24 -214 14 -222 22 -204 C10 -204 8 -190 14 -178 Z", "#a06a34", false, 2.4);
  } else if (o.noHat) {
    h += shape("M-130 -34 C-146 -140 -84 -190 0 -186 C92 -190 146 -134 130 -34 C122 -66 112 -92 92 -106 C50 -96 -30 -92 -58 -120 C-78 -100 -120 -96 -130 -34 Z", "#3a271c", true, 2.8) + pth("M-70 -138 q40 -30 90 -20 M-20 -124 q60 6 100 -16", "#5d4230", 2.4);
  } else {
    h += shape("M-124 -92 C-134 -220 -66 -252 0 -252 C66 -252 134 -220 124 -92 Z", "#a8434f", true, 3) + pth("M-84 -110 C-88 -190 -56 -232 -30 -248 M-30 -110 C-32 -180 -18 -230 0 -250 M30 -110 C32 -180 18 -230 0 -250 M84 -110 C88 -190 56 -232 30 -248", "#86333d", 2.4);
    h += R(-138, -122, 276, 48, "#8f3642", 3, 20); for (var j = 0; j < 13; j++) h += line(-120 + j * 20, -116, -120 + j * 20, -80, "#6f2731", 2.4);
    h += circle(0, -262, 30, "#efe6d4", false, 3) + pth("M-20 -270 l14 10 M8 -284 l-4 16 M20 -260 l-14 2 M-6 -244 l4 -12", INK, 1.6, ' opacity=".5"');
  }
  return G(x, y, s, g + G(0, bob, 1, h));
}
// إيد بصباع واحد ممدود لفوق، طرف الصباع عند (0,0)
function fingerUp(x, y, s, sleeve, rot, blob) { return G(x, y, s, shape("M-34 150 L-44 330 L62 330 L52 150 Z", sleeve || "#4d6a57", true, 2.8) + shape("M-13 14 C-13 -6 13 -6 13 14 L14 74 C26 64 44 70 46 84 C60 84 64 98 60 112 C62 150 46 166 8 166 C-32 166 -40 140 -38 108 C-38 88 -26 74 -13 78 Z", SKINB, false, 2.6) + pth("M14 74 L14 104 M46 84 q-4 12 -2 22 M-8 6 q8 -8 16 0", INK, 1.8) + (blob ? shape("M-15 6 C-18 -14 16 -18 16 4 C10 10 -8 12 -15 6 Z", VAS, false, 2) : ""), rot || 0); }
function jar(x, y, s, o) { o = o || {}; var g = shape("M-70 -90 L70 -90 C82 -84 84 -70 84 -56 L84 40 C84 56 76 62 62 62 L-62 62 C-76 62 -84 56 -84 40 L-84 -56 C-84 -70 -82 -84 -70 -90 Z", VAS, false, 3) + pth("M-66 -70 L-66 34", "#fffdf2", 6) + R(-60, -44, 120, 66, "#f8f2e4", 2.2, 6) + T("فازلين", 0, 0, 30, INK, 900) + line(-30, 12, 30, 12, OLIVE, 3); g += o.openL ? E(0, -92, 72, 16, "#fbf2cc", 2.6) + shape("M-34 -94 C-20 -116 10 -98 30 -96 C10 -88 -20 -86 -34 -94 Z", "#fffaf0", false, 1.8) : R(-78, -122, 156, 36, OLIVE, 2.8, 7) + pth("M-60 -116 v24 M-40 -116 v24 M-20 -116 v24 M0 -116 v24 M20 -116 v24 M40 -116 v24 M60 -116 v24", "#4c5a28", 2.4); return G(x, y, s, g); }

// ── خلفيات ──
function street(t) {
  var s = '<rect x="-600" y="-600" width="1840" height="2200" fill="#cfdbe0"/><rect x="-600" y="-600" width="1840" height="2200" fill="url(#grid)" opacity=".5"/>';
  [[-90, 330, 170, "#d8c8a8"], [90, 250, 150, "#c9a88c"], [250, 360, 160, "#d9cdb2"], [420, 220, 150, "#bfae98"], [580, 320, 180, "#d8c8a8"]].forEach(function (b, i) {
    s += R(b[0], b[1], b[2], 800, b[3], 2.4) + '<rect x="' + b[0] + '" y="' + b[1] + '" width="' + b[2] + '" height="800" fill="url(#hatch)" opacity=".4"/>' + shape("M" + (b[0] - 6) + " " + b[1] + " q20 -26 " + b[2] / 2 + " -20 q" + b[2] / 2 + " -8 " + (b[2] / 2 + 6) + " 20 Z", SNOWC, false, 2);
    for (var r = 0; r < 5; r++) for (var c = 0; c < 3; c++) s += R(b[0] + 18 + c * (b[2] - 36) / 3, b[1] + 34 + r * 84, 26, 40, hash(i * 31 + r * 7 + c) > 0.55 ? "#f2cf7c" : "#8ea6b3", 1.8);
  });
  return s + R(-600, 860, 1840, 400, "#eef0ea", 2.4);
}
function skinBg() { return '<rect x="-600" y="-600" width="1840" height="2200" fill="' + SKINB + '"/><rect x="-600" y="-600" width="1840" height="2200" fill="url(#hatch)" opacity=".18"/>'; }
// وش مقرّب على البق: مناخير فوق ودقن تحت
function lipsBig(t, o, s) {
  s = s || 3.6; var g = skinBg(), Y = 560;
  g += '<ellipse cx="-40" cy="430" rx="190" ry="150" fill="#ea8d78" opacity=".22"/><ellipse cx="680" cy="430" rx="190" ry="150" fill="#ea8d78" opacity=".22"/>';
  g += '<path d="M214 -80 C206 60 170 190 146 246 C160 284 214 274 238 262 C270 290 370 290 402 262 C426 274 480 284 494 246 C470 190 434 60 426 -80 Z" fill="' + mix(SKINB, "#e9a88c", 0.35) + '"/>' + pth("M214 -80 C206 60 170 190 146 246 C160 284 214 274 238 262 C270 290 370 290 402 262 C426 274 480 284 494 246 C470 190 434 60 426 -80", INK, 3) + E(232, 252, 26, 11, "#8a4a3a", 2.2) + E(408, 252, 26, 11, "#8a4a3a", 2.2);
  g += pth("M298 300 Q290 370 284 420 M342 300 Q350 370 356 420", "#c98a6a", 3, ' opacity=".7"') + pth("M230 800 Q320 836 410 800", "#c98a6a", 4, ' opacity=".7"') + pth("M20 260 Q-30 420 10 560 M620 260 Q670 420 630 560", "#c98a6a", 3, ' opacity=".6"');
  for (var i = 0; i < 40; i++) g += circle(hash(i) * 640, 780 + hash(i + 50) * 260, 1.8, "#8a5f48", false, 0);
  var q = {}; for (var k in o) q[k] = o[k]; q.sw = 1;
  return g + lipsF(320, Y, s, q);
}

// ══ قطاع الجلد المشترك: جلد عادي (شمال الشاشة) وشفايف (يمين) ══
// o: sx الحد بينهم، nS وnL عدد الصفوف الظاهرة، gland، oil، loss (فقد المية)، sal (ريق)، enz، irr (تهيّج)، gap (الصفوف بتتفكك)، vas، bounce، noLip/noSkin
var EPI = 640, RH = 14.5;
function bricks(x0, x1, n, col, o) {
  var s = "", W = 62; o = o || {};
  for (var r = 0; r < Math.ceil(n); r++) {
    var a = clamp(n - r), y = EPI - 6 - (r + 1) * RH - (1 - a) * 60, off = (r % 2) * W / 2, m = 0;
    for (var x = x0 - off; x < x1; x += W, m++) {
      var xa = Math.max(x, x0), xb = Math.min(x + W - 3, x1); if (xb - xa < 5) continue; var gp = o.gap ? o.gap * (hash(r * 17 + m) - 0.4) * 16 : 0, up = o.gap && r > 1 ? -o.gap * hash(r * 5 + m) * 18 : 0;
      s += op(a, '<rect x="' + f(xa) + '" y="' + f(y + up) + '" width="' + f(Math.max(4, xb - xa - Math.abs(gp))) + '" height="' + f(RH - 2) + '" rx="5" fill="' + (hash(r * 13 + m) > 0.5 ? col : mix(col, "#ffffff", 0.25)) + '" stroke="' + INK + '" stroke-width="1.5"' + (o.gap ? ' transform="rotate(' + f(gp * 0.8) + ' ' + f(xa) + ' ' + f(y) + ')"' : "") + '/>');
    }
  }
  return s;
}
function living(x0, x1, col, t) {   // الخلايا الحية: مدورة وفيها نواة
  var s = R(x0, EPI - 6, x1 - x0, 90, mix(col, "#ffffff", 0.2), 0); for (var r = 0; r < 3; r++) for (var x = x0 + 18 + (r % 2) * 19; x < x1 - 8; x += 38) s += E(x, EPI + 8 + r * 27, 17, 12, col, 1.5) + circle(x, EPI + 8 + r * 27, 4, "#a5574e", false, 0);
  return s;
}
function skinSec(t, o) {
  o = o || {}; var SX = o.sx == null ? 320 : o.sx, X0 = -160, X1 = 800, s = paper(), nS = o.nS == null ? 15 : o.nS, nL = o.nL == null ? 4 : o.nL, irr = clamp(o.irr || 0);
  var LC = mix("#eeb0a4", "#e2604f", irr), topS = EPI - 6 - nS * RH, topL = EPI - 6 - Math.max(nL, 0) * RH;
  // الأدمة
  s += '<rect x="' + X0 + '" y="' + (EPI + 78) + '" width="960" height="700" fill="#f0c9b4"/>';
  if (SX < X1) s += '<rect x="' + SX + '" y="' + (EPI + 78) + '" width="' + (X1 - SX) + '" height="700" fill="' + mix("#eba79a", "#e0705f", irr) + '"/>';
  s += '<rect x="' + X0 + '" y="' + (EPI + 78) + '" width="960" height="700" fill="url(#hatch)" opacity=".35"/>';
  // عروق دم: كتير وقريبة تحت الشفايف (عشان كده لونها أحمر)
  for (var i = 0; i < 18; i++) { var lx = SX + 34 + i * 58; if (lx > X1) break; var d = "M" + lx + " 960 C" + (lx - 8) + " 860 " + (lx - 14) + " 770 " + lx + " 752 C" + (lx + 18) + " 740 " + (lx + 22) + " 800 " + (lx + 16) + " 960"; s += pth(d, INK, 10) + pth(d, "#c9463c", 6.5); }
  for (i = 0; i < 3 && SX > 100; i++) { var sx_ = 196 + i * 50; var d2 = "M" + sx_ + " 1000 C" + (sx_ - 6) + " 940 " + (sx_ - 8) + " 890 " + sx_ + " 880 C" + (sx_ + 14) + " 874 " + (sx_ + 14) + " 930 " + (sx_ + 10) + " 1000"; if (sx_ < SX - 30) s += pth(d2, INK, 8) + pth(d2, "#c9463c", 5); }
  if (SX > X0) s += living(X0, SX, "#f3cdb6", t); s += living(Math.max(SX, X0), X1, LC, t);
  var wav = "M" + X0 + " " + (EPI + 80); for (var w = X0; w < X1; w += 40) wav += " q10 " + (w >= SX ? 16 : 12) + " 20 0 q10 -8 20 0"; s += pth(wav, INK, 2.4);
  s += line(X0, EPI - 6, X1, EPI - 6, INK, 2);
  // طبقة الحماية
  if (SX > X0) s += bricks(X0, SX - 3, nS, "#dcb58f"); s += bricks(Math.max(SX, X0) + 3, X1, nL, mix("#e79a8e", "#e2604f", irr * 0.7), { gap: o.gap });
  // الغدة الدهنية
  var gl = clamp(o.gland || 0);
  if (gl > 0) {
    var gg = pth("M120 " + f(topS - 60) + " L128 900", INK, 26) + pth("M120 " + f(topS) + " L128 900", "#f6dfc4", 21) + pth("M108 " + f(topS - 130) + " Q122 " + f(topS - 30) + " 127 890", "#4a3226", 7) + E(128, 906, 22, 18, "#caa07e", 2.4);
    gg += shape("M140 800 C160 770 176 768 186 780 C206 768 226 784 216 804 C232 820 216 844 196 838 C184 856 158 848 158 832 C142 830 134 814 140 800 Z", OIL, true, 2.6) + pth("M142 806 L128 780", INK, 12) + pth("M142 806 L128 780", OIL, 8);
    s += op(gl, gg);
    if (o.oil > 0) { for (i = 0; i < 6; i++) { var p = (t * 0.4 + i / 6) % 1; s += op(o.oil, circle(lerp(140, 136, p), lerp(790, topS, p), 6, OIL, false, 1.4)); } s += op(o.oil, '<rect x="' + X0 + '" y="' + f(topS - 11) + '" width="' + f((SX - X0 - 3) * 1) + '" height="11" rx="5" fill="' + OIL + '" stroke="' + INK + '" stroke-width="1.8"/>'); }
    s += op(gl, '<path d="M460 800 C480 770 496 768 506 780 C526 768 546 784 536 804 C552 820 536 844 516 838 C504 856 478 848 478 832 C462 830 454 814 460 800 Z" fill="#fff" fill-opacity=".4" stroke="' + INK + '" stroke-width="3" stroke-dasharray="9 8"/>');
  }
  // نقط المية جوه الخلايا الحية
  for (i = 0; i < 16; i++) { var wx = -10 + i * 44 + Math.sin(t * 1.4 + i) * 6; s += circle(wx, EPI + 34 + 22 * Math.sin(i * 2.1 + t), 5.5, WATER, false, 1.4); }
  // المية وهي بتهرب
  var ls = clamp(o.loss || 0);
  if (ls > 0) {
    if (SX > 0) for (i = 0; i < 2; i++) { var p2 = (t * 0.28 + i / 2) % 1; s += op(ls * Math.sin(p2 * Math.PI), drop(210 + i * 40, lerp(EPI, topS - 150, p2), 0.42)); }
    var x9 = Math.max(SX, 0) + 44, wd = 620 - x9, nn = SX > 0 ? 7 : 11; for (i = 0; i < nn; i++) { var p3 = (t * 0.55 + hash(i * 7)) % 1; s += op(ls * Math.sin(p3 * Math.PI), drop(x9 + (i + 0.5) / nn * wd, lerp(EPI, topL - 260, p3), 0.42)); }
  }
  // الريق والإنزيمات فوق الشفايف
  var sl = clamp(o.sal || 0), xs = Math.max(SX, X0) + 3;
  if (sl > 0) { var hS = 74 * sl, dS = "M" + xs + " " + f(topL) + " L" + xs + " " + f(topL - hS); for (w = xs; w < X1; w += 60) dS += " q15 " + f(-9 + 3 * Math.sin(t * 3 + w)) + " 30 0 q15 " + f(9 + 3 * Math.sin(t * 3 + w)) + " 30 0"; s += '<path d="' + dS + " L" + X1 + " " + f(topL) + ' Z" fill="' + WATER + '" fill-opacity=".62" stroke="' + INK + '" stroke-width="2.4"/>'; }
  if (o.enz > 0) for (i = 0; i < 7; i++) s += enzyme(50 + i * 92 + Math.sin(t * 1.5 + i * 2) * 14, topL - 34 + 10 * Math.sin(t * 2.4 + i) + 14 * (o.bite || 0), 25, t + i, 90 + 20 * Math.sin(t + i), (o.enz - i * 0.06) * 1.4);
  if (irr > 0) for (i = 0; i < 6; i++) { var xx = 40 + i * 112; s += op(irr * (0.55 + 0.45 * Math.sin(t * 5 + i)), pth("M" + xx + " " + (EPI + 120) + " l-14 22 h22 l-14 24", "#fff1c9", 5)); }
  // الفازلين
  var vs = clamp(o.vas || 0);
  if (vs > 0) { var wv = (X1 - X0) * vs, yv = topL - 46; s += '<path d="M' + X0 + " " + f(topL) + " L" + X0 + " " + yv + " H" + f(X0 + wv - 30) + " Q" + f(X0 + wv) + " " + yv + " " + f(X0 + wv) + " " + f(topL) + ' Z" fill="' + VAS + '" stroke="' + INK + '" stroke-width="2.8"/>' + pth("M" + (X0 + 10) + " " + (yv + 12) + " H" + f(X0 + wv - 50), "#fffdf2", 6); }
  if (o.bounce > 0) for (i = 0; i < 7; i++) { var pb = (t * 0.5 + hash(i * 5)) % 1, hh = 1 - Math.abs(pb * 2 - 1); s += op(o.bounce, drop(60 + i * 88 + (pb > 0.5 ? (pb - 0.5) * 50 : 0), lerp(EPI + 20, topL + 16, hh), 0.42)); }
  if (SX > 0 && SX < 640) s += line(SX, 330, SX, 1200, INK, 3, ' stroke-dasharray="12 9"');
  return s;
}
// إنزيم: شكل بلقمة مفتوحة بيقفل ويفتح
function enzyme(x, y, r, t, rot, k) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; var a = 0.25 + 0.3 * Math.abs(Math.sin(t * 5)); return G(x, y, k, '<path d="M0 0 L' + f(r * Math.cos(a)) + " " + f(-r * Math.sin(a)) + " A" + r + " " + r + " 0 1 0 " + f(r * Math.cos(a)) + " " + f(r * Math.sin(a)) + ' Z" fill="' + ENZ + '" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>' + circle(-r * 0.35, -r * 0.3, r * 0.16, "#cdb2de", false, 0) + circle(-r * 0.4, r * 0.3, r * 0.11, "#cdb2de", false, 0), rot || 0); }
function heater(x, y, s, t) { var g = R(-100, -150, 200, 250, "#d8d2c4", 3, 14) + R(-82, -132, 164, 176, "#3a322c", 2.4, 8); for (var i = 0; i < 4; i++) g += R(-72, -118 + i * 40, 144, 14, mix("#e8702a", "#ffc15a", 0.5 + 0.5 * Math.sin(t * 6 + i)), 2, 7); g += circle(-50, 72, 12, "#8a8070", false, 2) + circle(-10, 72, 12, "#8a8070", false, 2) + R(-90, 100, 34, 14, INK, 0) + R(56, 100, 34, 14, INK, 0); return G(x, y, s, '<circle cy="-40" r="190" fill="url(#glowO)" opacity=".7"/>' + g); }
function stopwatch(x, y, s, k, txt) { var a = clamp(k) * 6.283 - 1.5708, bx = Math.cos(a) * 62, by = Math.sin(a) * 62; return G(x, y, s, R(-12, -102, 24, 22, "#8a8070", 2.6, 4) + circle(0, 0, 82, "#f8f2e4", false, 4) + (k > 0.01 && k < 1 ? '<path d="M0 0 L0 -62 A62 62 0 ' + (k > 0.5 ? 1 : 0) + ' 1 ' + f(bx) + " " + f(by) + ' Z" fill="' + ORANGE + '" opacity=".35"/>' : "") + line(0, 0, bx, by, ORANGE, 6) + circle(0, 0, 8, INK, false, 0) + (txt ? T(txt, 0, 46, 24, INK, 900) : "")); }

// ══════════════ المشاهد ══════════════
// 0: شارع شتوي، الراجل بيلحس شفايفه بلسانه
shot(0, camMove([320, 540, 1.0], [320, 600, 1.35]), function (u, d, t) {
  var lk = u < 1.0 ? null : ((u - 1.0) / 1.7) % 1, dr = kf(u, 2.9, 0.8);
  return street(t) + snow(t, 22, 0.9) + faceF(320, 560, 1.18, t, { look: [0, 0.4], brow: 0.5, lips: { lick: u < 2.7 ? lk : null, wet: kf(u, 1.4) * (1 - dr), dry: 0.25 + 0.7 * dr } }) + wind(t, -40, 260, 720, 560, 6, "#fff") + snow(t + 40, 10, 1);
});
// 1: بعد دقايق ناشفة ومشققة
shot(1, camMove([320, 600, 1.1], [320, 620, 1.3]), function (u, d, t) {
  var k = clamp((u - 1.6) / 1.4);
  return street(t) + snow(t, 22, 0.9) + faceF(320, 540, 1.3, t, { brow: k, look: [0.5 * k, 0.6], lips: { lick: u > 0.7 && u < 1.7 ? (u - 0.7) / 1.0 : null, wet: kf(u, 0.9) * (1 - k), dry: 0.1 + 0.9 * k } }) + snow(t + 40, 10, 1) + pbub(520, 370, (u - 1.4) / 0.4, stopwatch(0, 0, 0.85, ((u - 1.6) / 2) % 1)) ;
});
// 2: اللغز: مية بتنزل على الشفايف وبرضه ناشفة
shot(2, camPush(320, 520, 1.0, 1.08), function (u, d, t) {
  var p = clamp(u / 0.7);
  return lipsBig(t, { dry: 0.9 }) + (p < 1 ? drop(320, lerp(180, 540, p * p), 1.8) : "") + qMark(320, 330, (u - 0.55) / 0.4, t, 1.25) + tag("مية", 130, 330, (u - 0.2) / 0.3, BLUE, 34) + tag("ناشفة!", 510, 880, (u - 0.8) / 0.3, ORANGE, 34);
});
// 3: اللسان بيعدي والريق بيغطي
shot(3, camPush(320, 540, 1.0, 1.08), function (u, d, t) {
  var lk = (u - 0.2) / 1.5; return lipsBig(t, { dry: 0.5 * (1 - kf(u, 0.6, 1)), wet: kf(u, 0.5, 1), lick: lk }) + lab2(415, 640, 470, 830, "الريق", BLUE, kf(u, 1.4, 0.7), 28);
});
// 4: راحة لثواني
shot(4, camPush(320, 560, 1.0, 1.06), function (u, d, t) {
  var k = clamp((u - 0.9) / 1.5);
  return street(t) + snow(t, 20, 0.9) + faceF(320, 580, 1.2, t, { eyes: 0, lips: { smile: 1, wet: 1 - k * 0.6 } }) + sparkle(320, 690, t, 1 - k, 6, 130) + pbub(515, 285, (u - 0.8) / 0.4, stopwatch(0, 0, 0.95, 1 - k * 0.92)) + tag("ثواني بس", 170, 230, (u - 1.0) / 0.4, ORANGE, 30);
});
// 5: طبقة الريق بترق وبتتبخر
shot(5, camPush(320, 520, 1.02, 1.12), function (u, d, t) {
  var k = kf(u, 0.6, 2.2); return lipsBig(t, { wet: 1 - 0.85 * k, dry: 0.15 * k }) + vapor(320, 520, 440, t, 9, kf(u, 0.5), 270) + lab2(200, 440, 130, 320, "بخار", BLUE, kf(u, 1.2, 0.6), 27);
});
// 6: أنشف من الأول
shot(6, camPush(320, 540, 1.0, 1.14), function (u, d, t) {
  var k = kf(u, 0.4, 1.8), lvl = 1 - 0.85 * k, s = lipsBig(t, { wet: 0.15 * (1 - k), dry: 0.15 + 0.85 * k }) + vapor(320, 510, 420, t, 6, 1 - k, 220);
  s += G(320, 890, 1, R(-190, -30, 380, 56, "#f8f2e4", 3, 28) + (lvl > 0.05 ? R(190 - 380 * lvl, -30, 380 * lvl, 56, lvl < 0.4 ? ORANGE : WATER, 3, 28) : "")) + T("رطوبة الشفايف", 320, 960, 30, INK, 900);
  var bx = 510 - 380 * 0.45; return s + line(bx, 846, bx, 930, INK, 4, ' stroke-dasharray="8 6"') + T("الأول", bx, 838, 26, INK, 800) + tag("أنشف", 470, 330, (u - 1.7) / 0.4, ORANGE, 36);
});
// 7: ندخل جوه جلد الشفايف
shot(7, camMove([320, 540, 1.0], [320, 600, 1.12]), function (u, d, t) {
  var k = (u - 0.5) / 0.5, z = lipsBig(t, { dry: 0.8 });
  z += pbub(235, 640, (u - 0.2) / 0.3, circle(0, 0, 24, "rgba(255,255,255,.25)", false, 4));
  if (k > 0) z += line(240, 660, 300, 700, INK, 5) + inset(400, 760, 200, G(0, 10, 0.72, G(-320, -660, 1, skinSec(t, { sx: -200, nL: 4 }))), k) + pbub(400, 760, k, '<circle r="200" fill="none" stroke="' + INK + '" stroke-width="9"/>');
  return z + tag("السر هنا", 180, 330, (u - 1.0) / 0.4, ORANGE, 34);
});
function heads(u, a, b) { return tag("جلد عادي", 160, 190, u / 0.3 + (a || 0), OLIVE, 30) + tag("الشفايف", 490, 190, u / 0.3 + (b || 0), ORANGE, 30); }
function brk(x, y0, y1, k) { return op(k, pth("M" + (x + 14) + " " + f(y0) + " H" + x + " V" + f(y1) + " h14", INK, 5)); }
// 8: ١٥ صف بيترصوا
shot(8, camMove([290, 560, 1.12], [320, 540, 1.0]), function (u, d, t) {
  var n = 15 * clamp((u - 0.6) / 2.2);
  return skinSec(t, { nS: n, nL: 0 }) + tag("جلد عادي", 160, 190, (u - 0.1) / 0.3, OLIVE, 30) + tag("الشفايف", 490, 190, (u - 0.3) / 0.3, ORANGE, 30) + brk(14, EPI - 6 - 15 * RH, EPI - 8, kf(u, 2.6, 0.4)) + nb(" " + ar(Math.round(n)) + " صف ", 160, 330, (u - 0.7) / 0.3, 32);
});
// 9: الشفايف ٣ لـ٥ بس
shot(9, camMove([320, 540, 1.0], [345, 555, 1.06]), function (u, d, t) {
  var n = 4 * clamp((u - 0.8) / 1.0);
  return skinSec(t, { nL: n }) + tag("الشفايف", 490, 220, 1, ORANGE, 30) + nb(" ١٥ صف ", 215, 330, 1, 30) + nb("٣ – ٥ بس", 490, 450, (u - 1.5) / 0.35, 34) + brk(340, EPI - 6 - 4 * RH, EPI - 8, kf(u, 1.7, 0.4)) + (u > 2 ? ring(490, 600, 118, t, kf(u, 2, 0.6)) : "");
});
// 10: غدد دهنية في الجلد العادي، ومفيش في الشفايف
shot(10, camMove([320, 600, 1.0], [320, 620, 1.05]), function (u, d, t) {
  return skinSec(t, { gland: kf(u, 0.4), oil: kf(u, 2.0, 0.8) }) + tag("جلد عادي", 180, 210, 1, OLIVE, 28) + tag("الشفايف", 490, 210, 1, ORANGE, 28) + lab2(196, 826, 190, 960, "غدة دهنية", INK, kf(u, 0.9, 0.7), 23) + crossMark(498, 812, 1.2, (u - 1.2) / 0.4) + tag("مفيش", 498, 920, (u - 1.4) / 0.4, ORANGE, 28) + lab2(250, 412, 235, 335, "طبقة زيت", INK, kf(u, 2.5, 0.6), 23);
});
// 11: فقد المية ٣ أضعاف الخد
shot(11, camMove([320, 560, 1.05], [320, 540, 1.0]), function (u, d, t) {
  var s = skinSec(t, { gland: 0, loss: kf(u, 0.2) }) + tag("الخد", 160, 190, 1, OLIVE, 30) + tag("الشفايف", 490, 190, 1, ORANGE, 30);
  s += arrow(90, 400, 90, 310, BLUE, 8, kf(u, 0.8)); for (var i = 0; i < 3; i++) s += arrow(400 + i * 90, 520, 400 + i * 90, 330, BLUE, 12, kf(u, 1.2 + i * 0.25));
  return s + nb("×١", 160, 850, (u - 0.9) / 0.3, 32) + nb("×٣", 490, 850, (u - 2.3) / 0.35, 46);
});
// 12: نقطة ريق بتكبر وجواها حاجة تانية
function bigDrop(x, y, s, t, inner) { var d = "M0 -300 C90 -160 210 -40 210 90 A210 200 0 0 1 -210 90 C-210 -40 -90 -160 0 -300 Z"; return G(x, y, s, '<path d="' + d + '" fill="' + WATER + '" stroke="' + INK + '" stroke-width="4"/>' + clipD(d, inner) + pth("M-160 90 C-160 160 -120 210 -70 230", "#fff", 14)); }
shot(12, camPush(320, 540, 1.0, 1.12), function (u, d, t) {
  var g = ""; for (var i = 0; i < 6; i++) g += enzyme(-110 + (i % 3) * 110 + Math.sin(t + i) * 14, 10 + Math.floor(i / 3) * 120 + Math.cos(t * 1.3 + i) * 12, 34, t + i, i * 60 + t * 30, (u - 0.5 - i * 0.06) / 0.3);
  return paper() + bigDrop(320, 600, lerp(0.55, 1, kf(u, 0, 0.7)), t, g) + tag("مش مية بس!", 320, 225, (u - 0.6) / 0.3, ORANGE, 38);
});
// 13: الإنزيمات بتفكك الأكل
shot(13, camPush(320, 560, 1.0, 1.06), function (u, d, t) {
  var k = kf(u, 0.9, 1.4), g = "";
  for (var i = 0; i < 6; i++) { var a = i * 1.05, r0 = 26 + (i % 2) * 14; if (i) g += line(lerp(i * 44 - 154, (i * 44 - 154) * 1.25, k), 60 + Math.sin(a * 2) * 20, lerp(i * 44 - 110, (i * 44 - 110) * 1.25, k), 60 + Math.sin(a * 2 + 2.1) * 20, "#8a6a3a", 6).replace("<path", '<path opacity="' + f(1 - k) + '"'); }
  for (i = 0; i < 7; i++) { var bx = i * 44 - 132, by = 60 + Math.sin(i * 2.1) * 20; g += circle(lerp(bx, bx * 1.22 + Math.sin(i * 5) * 16, k), lerp(by, by + (i % 2 ? 80 : -60) + Math.sin(t * 2 + i) * 8, k), 21, "#e2b465", true, 2.6); }
  for (i = 0; i < 4; i++) g += enzyme(-120 + i * 80, lerp(-60 + (i % 2) * 210, 10 + (i % 2) * 100, kf(u, 0.4 + i * 0.1, 0.7)), 32, t + i, i % 2 ? -90 : 90);
  var bread = shape("M-70 30 C-100 -10 -80 -56 -40 -50 C-10 -74 50 -70 66 -44 C100 -40 92 10 70 30 L64 60 L-64 60 Z", "#d9a05a", true, 3) + shape("M-54 26 C-76 -4 -60 -36 -34 -32 C-10 -52 40 -48 50 -28 C74 -22 68 8 52 26 L48 46 L-48 46 Z", "#f3dcae", false, 2);
  return paper() + bigDrop(320, 610, 1, t, g) + pbub(120, 260, (u - 0.2) / 0.4, bread) + arrow(190, 300, 262, 400, INK, 5, kf(u, 0.5)) + lab2(440, 712, 510, 930, "إنزيمات", ENZ, kf(u, 0.6), 28) + tag("هضم الأكل", 460, 250, (u - 1.5) / 0.4, OLIVE, 32);
});
// 14: نفس الإنزيمات على الشفايف: تهيّج وحماية أضعف
shot(14, camMove([320, 560, 1.0], [320, 600, 1.14]), function (u, d, t) {
  var k = kf(u, 1.2, 1.6); return skinSec(t, { sx: -200, nL: 4, sal: kf(u, 0, 0.5), enz: kf(u, 0.2, 0.8), bite: k * (0.6 + 0.4 * Math.sin(t * 6)), irr: k, gap: 0.9 * k, loss: 0.7 * kf(u, 2.6) }) + tag("جلد الشفايف", 200, 330, (u - 0.3) / 0.4, INK, 29) + tag("تهيّج", 480, 330, (u - 1.6) / 0.4, ORANGE, 34) + lab2(400, 595, 440, 830, "الحماية بتضعف", INK, kf(u, 2.8, 0.7), 27);
});
// دايرة لحس ← بخار ← نشفان
function cycle(x, y, s, t, sp, k, hot) {
  var g = "", R0 = 200, a0 = t * sp;
  g += '<circle r="' + R0 + '" fill="none" stroke="' + INK + '" stroke-width="30"/><circle r="' + R0 + '" fill="none" stroke="' + (hot ? "#e8a04a" : "#e6c79a") + '" stroke-width="24"/>';
  for (var i = 0; i < 9; i++) { var a = a0 + i / 9 * 6.283; g += G(Math.cos(a) * R0, Math.sin(a) * R0, 1, '<path d="M-15 -9 L15 0 L-15 9 Z" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="1.6"/>', a * 180 / Math.PI + 90); }
  var N = [["لحس", { lick: 0.15 + 0.7 * ((t * 0.6) % 1), wet: 0.6 }], ["تبخر", { wet: 0.8 }], ["نشفان", { dry: 1 }]];
  N.forEach(function (n, j) { var a = -Math.PI / 2 + j * 2.0944, nx = Math.cos(a) * R0, ny = Math.sin(a) * R0, kk = pop(k - j * 0.8); if (kk <= 0) return; g += G(nx, ny, kk, circle(0, 0, 96, SKINB, false, 4) + lipsF(0, 0, 1.08, n[1]) + (j === 1 ? vapor(0, -4, 100, t, 4, 1, 70) : "") + card(-68, 62, 136, 52) + T(n[0], 0, 98, 32, j === 1 ? BLUE : ORANGE, 900)); });
  return G(x, y, s, g);
}
// 15: الدايرة
shot(15, camPush(320, 540, 1.0, 1.05), function (u, d, t) { return paper() + cycle(320, 580, 1.12, t, 0.9, u / 0.4) + pbub(320, 590, (u - 1.9) / 0.4, T("مبتخلصش!", 0, 10, 36, ORANGE, 900)); });
// 16: الشتا: هوا بارد ودفاية بيسرّعوا الدايرة
shot(16, camPush(320, 540, 1.0, 1.04), function (u, d, t) {
  var s = paper(), k1 = kf(u, 1.4), k2 = kf(u, 2.4);
  s += '<rect x="-200" y="740" width="1040" height="600" fill="#d8c5a2"/>' + line(-200, 740, 840, 740, INK, 3) + '<rect x="-200" y="740" width="1040" height="600" fill="url(#hatch)" opacity=".5"/>';
  s += cycle(320, 410, 0.84, t, lerp(0.9, 4.2, kf(u, 0.3, 1.2)), 5, 1);
  s += G(150, 800, 1, R(-110, -120, 220, 240, "#a9c3cf", 4, 4) + clipD("M-108 -118 H108 V118 H-108 Z", R(-110, 60, 220, 60, SNOWC, 2) + G(-320, -500, 1, snow(t, 40, 1))) + line(0, -120, 0, 120, INK, 5) + line(-110, 0, 110, 0, INK, 5) + '<rect x="-110" y="-120" width="220" height="240" fill="none" stroke="#7a5236" stroke-width="12"/>');
  s += heater(480, 815, 1, t);
  s += arrow(170, 672, 205, 610, BLUE, 9, k1) + arrow(470, 655, 440, 600, ORANGE, 9, k2) + tag("هوا بارد", 150, 965, (u - 1.4) / 0.4, BLUE, 30) + tag("دفاية", 480, 965, (u - 2.4) / 0.4, ORANGE, 30);
  return s;
});
// 17: حلقة حمرا حوالين البق عند الأطفال
shot(17, camMove([320, 520, 1.0], [320, 590, 1.2]), function (u, d, t) {
  var lk = u < 1.9 ? (u / 0.95) % 1 : null, k = kf(u, 1.5, 1.2);
  var s = paper() + '<circle cx="320" cy="520" r="330" fill="#cfdbe0" stroke="' + INK + '" stroke-width="3"/>' + faceF(320, 540, 1.35, t, { kid: 1, cold: 0.6, brow: k, look: [0, 0.3 * k], lips: { lick: lk, dry: 0.6 * k, ring: k } });
  return s + lab2(418, 700, 470, 850, "حلقة حمرا", RED, kf(u, 2.2, 0.7), 27);
});
// 18: الفازلين بيقفل على المية
shot(18, camMove([320, 580, 1.05], [320, 570, 1.0]), function (u, d, t) {
  var v = kf(u, 0.5, 1.5), X = -160 + 960 * v;
  var s = skinSec(t, { sx: -200, nL: 4, loss: 1 - kf(u, 1.2), vas: v, bounce: kf(u, 1.9) });
  if (v < 0.98) s += fingerUp(X - 40, 520, 1, "#8fa7bd", 200, 1);
  return s + jar(480, 330, 0.95, { openL: 1 }) + lab2(180, 548, 190, 450, "فازلين سادة", INK, kf(u, 1.8, 0.6), 27) + tag("المية محبوسة", 320, 850, (u - 2.8) / 0.4, BLUE, 34) + check(230, 330, (u - 3.0) / 0.4);
});
// 19: قبل ما تنزل، قبل ما تنام، وبدل اللحس
function rowCard(y, k, bg, inner, txt, col) { k = pop(k); if (k <= 0) return ""; var d = "M-285 -120 H285 V120 H-285 Z"; return G(320, y, k, R(-279, -113, 570, 240, INK, 0, 10) + clipD(d, bg + inner) + '<rect x="-285" y="-120" width="570" height="240" rx="4" fill="none" stroke="' + INK + '" stroke-width="4"/>' + tag(txt, 128, 70, 1, col, 27)); }
shot(19, camPush(320, 540, 1.0, 1.03), function (u, d, t) {
  var ap = function (o, sl) { return faceF(-150, 6, 0.52, t, o) + fingerUp(-150 + 14 * Math.sin(t * 5), 62, 0.5, sl, 6, 1); };
  var door = R(-290, -130, 600, 260, "#e3d3b2", 0) + R(20, -110, 200, 260, "#a9c3cf", 3) + G(-200, -400, 1, clipD("M222 292 H418 V640 H222 Z", snow(t, 60, 1))) + R(20, -110, 200, 260, "none", 6) + shape("M220 -110 L284 -130 L284 150 L220 150 Z", "#8a5a34", true, 3) + circle(234, 10, 6, OIL, false, 2);
  var night = R(-290, -130, 600, 260, "#4a5672", 0) + R(40, -100, 130, 110, "#232c44", 4) + circle(112, -56, 22, "#f6e6a8", false, 2) + circle(121, -62, 19, "#232c44", false, 0) + G(236, 10, 1, '<circle r="90" cy="-20" fill="url(#glowO)" opacity=".8"/>' + shape("M-26 -30 L26 -30 L38 10 L-38 10 Z", "#f2cf7c", false, 2.6) + line(0, 10, 0, 60, INK, 6));
  var day = R(-290, -130, 600, 260, "#dfe4d3", 0);
  var s = paper() + rowCard(270, u / 0.35, door, ap({ lips: { vas: 1 } }, "#4d6a57"), "قبل ما تنزل", BLUE);
  s += rowCard(550, (u - 0.8) / 0.35, night, ap({ noHat: 1, cold: 0, eyes: 0.6, lips: { vas: 1 } }, "#8fa7bd"), "قبل ما تنام", BLUE);
  s += rowCard(830, (u - 1.9) / 0.35, day, faceF(-150, 6, 0.52, t, { noHat: 1, cold: 0.2, look: [1, 0.3], lips: { lick: 0.2 + 0.1 * Math.sin(t * 3) } }) + crossMark(-150, 54, 0.8, (u - 2.4) / 0.3) + arrow(-50, -20, 30, -20, INK, 7, kf(u, 2.5, 0.4)) + jar(120, -20, 0.62, { openL: 1 }), "بدل اللحس", OLIVE);
  return s;
});
// 20: ابعد عن نعناع وكافور وطعم
function balm(x, y, s, col, cap, icon, name, k, kx) { k = pop(k); return k <= 0 ? "" : G(x, y, s * k, R(-44, -40, 88, 200, col, 3.4, 10) + R(-38, -76, 76, 40, "#cfc8bb", 3, 4) + shape("M-30 -76 L-30 -128 C-20 -150 30 -160 30 -140 L30 -76 Z", cap, false, 3) + circle(0, 50, 36, "#f8f2e4", false, 2.4) + G(0, 50, 1, icon) + T(name, 0, 212, 38, INK, 900) + crossMark(0, 40, 1.7, kx)); }
shot(20, camPush(320, 540, 1.0, 1.04), function (u, d, t) {
  var leaf = shape("M0 24 C-26 8 -20 -20 0 -28 C20 -20 26 8 0 24 Z", "#6f9f5a", false, 2) + pth("M0 22 V-18 M0 6 l-10 -8 M0 6 l10 -8", INK, 1.6), cam = G(0, 0, 1, R(-22, -16, 26, 24, "#fff", 2, 3) + R(0, -2, 24, 22, "#eef5f8", 2, 3)), st = shape("M0 24 C-30 4 -24 -18 0 -14 C24 -18 30 4 0 24 Z", "#d6493c", false, 2) + pth("M-10 -14 L0 -24 L10 -14", OLIVE, 5) + circle(-8, -2, 1.8, "#fff", false, 0) + circle(7, 0, 1.8, "#fff", false, 0) + circle(0, 10, 1.8, "#fff", false, 0);
  var w = Math.sin(t * 2.4) * 3, s = paper() + balm(120, 330 + w, 1, "#8fc3a8", "#dff0e2", leaf, "نعناع", (u - 0.8) / 0.35, (u - 1.5) / 0.3) + balm(320, 330 - w, 1, "#8fb3cc", "#eef5f8", cam, "كافور", (u - 1.2) / 0.35, (u - 1.9) / 0.3) + balm(520, 330 + w, 1, "#e59a9a", "#f3b8b4", st, "طعم", (u - 1.6) / 0.35, (u - 2.3) / 0.3);
  if (u > 2.5) s += pbub(180, 800, (u - 2.5) / 0.35, circle(0, 0, 125, SKINB, false, 4) + lipsF(0, 0, 1.45, { dry: 0.6, ring: 0.8 })) + tag("تهيّج", 180, 945, (u - 2.7) / 0.3, ORANGE, 30);
  if (u > 3.4) s += pbub(460, 800, (u - 3.4) / 0.35, circle(0, 0, 125, SKINB, false, 4) + lipsF(0, 0, 1.45, { lick: 0.1 + 0.8 * ((t * 0.6) % 1), wet: 0.5 })) + tag("لحس تاني", 460, 945, (u - 3.6) / 0.3, ORANGE, 30);
  return s;
});
// 21: مخترع الفازلين في معمله وبياكل منه
function lab(t) {
  var s = '<rect x="-600" y="-600" width="1840" height="2200" fill="#e4cfa0"/><rect x="-600" y="-600" width="1840" height="2200" fill="url(#hatch)" opacity=".3"/>';
  s += R(-40, 170, 220, 230, "#cfdcd6", 5, 4) + clipD("M-38 172 H178 V398 H-38 Z", R(-40, 340, 220, 60, "#b99b66", 2) + pth("M40 344 L80 200 L120 344 M54 300 H106 M64 256 H96 M54 300 L96 256 M106 300 L64 256", INK, 5) + circle(80, 196, 9, "#8a8070", false, 2));   // بريمة بترول
  s += R(440, 280, 300, 14, "#8a5a34", 2.6) + jar(500, 224, 0.62) + G(600, 240, 1, shape("M-14 -70 H14 V-30 L40 36 H-40 L-14 -30 Z", "#dfe9ea", false, 2.6) + shape("M-24 0 H24 L38 34 H-38 Z", OIL, false, 1.8)) + vapor(600, 170, 20, t, 2, 0.7, 70, "#8a8070");
  return s;
}
shot(21, camMove([320, 540, 1.0], [320, 580, 1.12]), function (u, d, t) {
  var c = u > 2.6 ? Math.max(0, Math.sin((u - 2.6) * 2.6)) : 0, eat = u > 2.6 ? c : 0, sx = lerp(490, 372, eat), sy = lerp(800, 668, eat);
  var s = lab(t) + faceF(320, 560, 1.12, t, { chez: 1, look: [0.5 * (1 - eat), 0.6 * (1 - eat)], lips: { open: 0.15 + 0.75 * eat, smile: 0.4 } });
  s += R(-200, 940, 1040, 300, "#8a5a34", 3) + jar(150, 890, 0.95, { openL: 1 });
  s += G(sx, sy, 1, line(0, 0, 130, 70, INK, 13) + line(0, 0, 130, 70, "#c9ccd0", 8) + E(-14, -6, 32, 18, "#c9ccd0", 2.8) + shape("M-38 -10 C-30 -34 4 -34 12 -8 C0 0 -26 0 -38 -10 Z", VAS, false, 2.2) + shape("M104 40 C130 30 160 50 164 80 L230 190 L160 230 L104 104 C90 90 92 56 104 40 Z", "#4a4038", true, 2.8) + shape("M92 36 C110 22 150 40 156 72 C150 98 112 100 100 84 C84 74 80 48 92 36 Z", SKINB, false, 2.6));
  return s + tag("روبرت تشيزبرو", 300, 130, (u - 1.3) / 0.4, INK, 32) + tag("كل يوم؟!", 520, 480, (u - 3.6) / 0.35, ORANGE, 32);
});
// 22: ٩٦ سنة، بس إنت خليه على شفايفك
shot(22, camPush(320, 540, 1.0, 1.05), function (u, d, t) {
  if (u < 1.45) return lab(t) + faceF(320, 580, 1.1, t, { chez: 1, eyes: 0, lips: { smile: 1 } }) + nb("عاش ٩٦ سنة", 320, 215, u / 0.3, 40) + sparkle(320, 215, t, 1, 6, 220);
  var v = u - 1.45, x = 320 + 48 * Math.sin(v * 4.5);
  return street(t) + snow(t, 22, 0.9) + faceF(320, 540, 1.25, t, { lips: { smile: 0.8, vas: clamp(v / 0.9) }, look: [0, 0.2] }) + fingerUp(x, 664, 0.95, "#4d6a57", -4, 1) + snow(t + 40, 10, 1) + jar(130, 860, 0.9, { openL: 1 }) + check(530, 300, (v - 0.8) / 0.35);
});
// 23: المتابعة: كارت الصفحة، لايك، والإيد بتدوس «متابعة»
shot(23, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var tap = 2.2, pr = u > tap, s = paper() + pageCard(t, pr, pop((u - 0.1) / 0.4)), hp = ease((u - (tap - 0.8)) / 0.7) - ease((u - (tap + 0.3)) / 0.6), hx = lerp(600, 470, hp), hy = lerp(900, 670, hp) + (u > tap - 0.1 && u < tap + 0.1 ? 8 : 0);
  if (hp > 0.01) s += fingerUp(hx, hy, 1.0, "#4d6a57", -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap) / 0.4), 6, 170);
  s += likeIcon(130, 890, (u - 1.3) / 0.35, t);
  for (var i = 0; i < 3; i++) { var q = wrap(t * 0.7 + i / 3, 0, 1); s += op(ease((u - 1.4) / 0.3) * (1 - q), heart(130 + (i - 1) * 40, 830 - q * 120, 0.5, "#e0424b")); }
  return s;
});
