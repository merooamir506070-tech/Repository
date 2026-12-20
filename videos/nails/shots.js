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
// اوعي تسيبي ضوافر ابنك الرضيع تكبر: مشهد لكل سطر (0 لـ22)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص (320, 522).
// رسمات مشتركة: إيد البيبي من قريب bigHand() (الضوافر بتطول/بتتقص/مبرد/جوانتي)، وش البيبي من قدام faceF()، قطاع الجلد skinSec()، رجل من فوق footTop()، الرحم womb()، والأوضة بالست الجديدة mama4() والبيبي الجديد.

// ── البيبي الجديد: شعر أشقر فاتح بخصلة ملفوفة فوق، وبيبي مرجاني بياقة كريمي ──
ONES = "#ec8f7a"; ONESD = "#cf705c"; ONES2 = "#ec8f7a"; ONES2D = "#cf705c"; HAIRB = "#c8914a"; DIAP = "#fbf6ea";
var FATC = "#f3d77a", NAIL = "#f7e1dc", NAILE = "#fdf8f1", SKINA = "#d9a184", SKINAD = "#c08468", GERM = "#7aa64a", GERM2 = "#b0577a", MITT = "#a9cfe0", MITTD = "#86b3c8", STEELC = "#b9bcc0";
function curl(x, y, s) { return G(x, y, s, '<path d="M0 0 C-4 -16 14 -22 18 -10 C21 -1 10 4 6 -3" stroke="' + HAIRB + '" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M0 0 C-4 -16 14 -22 18 -10 C21 -1 10 4 6 -3" stroke="' + INK + '" stroke-width="1.2" fill="none" opacity=".5"/>'); }
function babyHead(o, t) {
  var g = "";
  g += circle(-10, 4, 11, SKINB, false, 2);
  g += circle(0, 0, 44, SKINB, false, 2.4);
  g += '<path d="M-38 -16 C-36 -44 4 -54 28 -40 C14 -42 -2 -40 -14 -32 C-24 -26 -32 -20 -38 -16 Z" fill="' + HAIRB + '" stroke="' + INK + '" stroke-width="1.6"/>' + curl(-2, -46, 1.1);
  g += circle(24, 16, 8, BLUSH, false, 0).replace("<circle", '<circle opacity=".75"');
  g += '<path d="M42 -2 q8 6 0 12" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2"/>';
  if (o.sleep) g += '<path d="M16 -8 q7 6 14 0" stroke="' + INK + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
  else { var bl = Math.abs(Math.sin(t * 0.9)) > 0.97 ? 0.2 : 1; g += E(24, -8, 5.5, 7 * bl, INK, 0) + circle(25.5, -10.5, 2, "#fff", false, 0); }
  if (o.cry) g += E(32, 22, 7, 6 + 2 * Math.abs(Math.sin(t * 8)), "#7a3a30", 1.6);
  else if (o.smile) g += '<path d="M26 18 q8 8 14 -1" stroke="' + INK + '" stroke-width="2.4" fill="#c4535a" stroke-linecap="round"/>';
  else if (o.oh) g += E(32, 22, 5, 6, "#7a3a30", 1.6);
  else g += '<path d="M28 22 q6 2 10 -1" stroke="' + INK + '" stroke-width="2.2" fill="none" stroke-linecap="round"/>';
  if (o.worry) g += line(16, -22, 30, -16, INK, 2.2);
  if (o.scr) g += op(o.scr, '<path d="M8 4 l16 10 M4 12 l14 9" stroke="' + BLOOD + '" stroke-width="2.4" stroke-linecap="round"/>');
  // الياقة الكريمي
  return g;
}
babyF = (function (old) { return function (o, t) { return old(o, t) + curl(-2, -32, 0.8); }; })(babyF);

// ── وش البيبي من قدام (نص الوش 0,0، نص القطر 150) ──
// o: sleep, cry, smile, oh, scr 0..1 (خربوشة على الخد)، eye 0..1 (خربوشة جنب العين)، suck (صباع في بقه)، red 0..1 (التهاب)
function faceF(x, y, s, t, o) {
  o = o || {}; var g = "", bl = Math.abs(Math.sin(t * 0.8)) > 0.975 ? 0.15 : 1;
  g += shape("M-110 150 C-100 200 100 200 110 150 L120 260 L-120 260 Z", ONES, true, 2.6) + shape("M-60 160 C-30 200 30 200 60 160 C40 176 -40 176 -60 160 Z", "#fbf1e2", false, 2);
  g += E(-150, 10, 26, 34, SKINB, 2.4) + E(150, 10, 26, 34, SKINB, 2.4) + '<path d="M-156 0 q10 10 0 22 M156 0 q-10 10 0 22" stroke="' + SKINS + '" stroke-width="2.4" fill="none"/>';
  g += E(0, 0, 152, 160, SKINB, 3);
  g += '<path d="M-126 -76 C-110 -150 90 -170 130 -80 C96 -118 40 -130 -6 -122 C-60 -116 -100 -98 -126 -76 Z" fill="' + HAIRB + '" stroke="' + INK + '" stroke-width="2"/>' + curl(-6, -136, 2.4);
  g += E(-88, 52, 30, 20, BLUSH, 0, ' opacity=".55"') + E(88, 52, 30, 20, BLUSH, 0, ' opacity=".55"');
  if (o.sleep) g += '<path d="M-74 -6 q22 16 44 0 M30 -6 q22 16 44 0" stroke="' + INK + '" stroke-width="4" fill="none" stroke-linecap="round"/>';
  else if (o.cry) g += '<path d="M-76 -10 l40 8 M76 -10 l-40 8" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/>' + op(0.8, dropS(-60, 30 + (t * 40) % 40, 0.4, "#bfe0ec") + dropS(60, 30 + (t * 40 + 20) % 40, 0.4, "#bfe0ec"));
  else g += E(-52, -6, 15, 19 * bl, INK, 0) + circle(-47, -12, 5, "#fff", false, 0) + E(52, -6, 15, 19 * bl, INK, 0) + circle(57, -12, 5, "#fff", false, 0) + '<path d="M-72 -38 q20 -10 38 -2 M34 -40 q20 -8 38 2" stroke="' + HAIRB + '" stroke-width="4" fill="none" stroke-linecap="round"/>';
  g += '<path d="M-10 30 q10 10 20 0" stroke="' + SKINS + '" stroke-width="3.4" fill="none" stroke-linecap="round"/>';
  if (o.cry) g += E(0, 92, 30, 20 + 6 * Math.abs(Math.sin(t * 8)), "#7a3a30", 2.4);
  else if (o.suck) g += E(0, 86, 18, 16, "#c4535a", 2);
  else if (o.oh) g += E(0, 88, 14, 17, "#7a3a30", 2.2);
  else if (o.smile) g += '<path d="M-30 78 q30 30 60 0" stroke="' + INK + '" stroke-width="3" fill="#c4535a" stroke-linecap="round"/>';
  else g += '<path d="M-18 86 q18 10 36 0" stroke="#b8434f" stroke-width="4" fill="none" stroke-linecap="round"/>';
  if ((o.red || 0) > 0) g += op(o.red * (0.6 + 0.3 * Math.sin(t * 5)), E(84, 50, 54, 36, "#e8735e", 0, ' opacity=".55"'));
  if ((o.scr || 0) > 0) { var k = clamp(o.scr); g += '<path d="M60 22 l' + f(56 * k) + ' ' + f(40 * k) + ' M50 42 l' + f(52 * k) + ' ' + f(36 * k) + ' M58 64 l' + f(40 * k) + ' ' + f(26 * k) + '" stroke="' + BLOOD + '" stroke-width="4" stroke-linecap="round"/>'; }
  if ((o.eye || 0) > 0) { var e = clamp(o.eye); g += '<path d="M78 -30 l' + f(30 * e) + ' ' + f(30 * e) + '" stroke="' + BLOOD + '" stroke-width="4" stroke-linecap="round"/>'; }
  return G(x, y, s, g);
}

// ── إيد البيبي من قريب (ضهر الإيد، الرسغ عند 0,0، الصوابع لفوق) ──
// o: len 0..1 (طول الضفر الزيادة)، sharp (طرف مسنن)، round (قص مدوّر)، dirt 0..1، mitt 0..1، press (صباع الأم بيدوس طرف صباع)، glow (لمعة على الأطراف)، hl رقم الصباع المنوّر
var FING = [[-70, -150, -268, 34, -12], [-24, -168, -318, 36, -3], [22, -166, -310, 36, 4], [64, -150, -262, 32, 12]];
function fingerTip(F) { var a = F[4] * Math.PI / 180, h = F[1] - F[2]; return [F[0] + Math.sin(a) * h, F[1] - Math.cos(a) * h]; }
function bigHand(x, y, s, t, o) {
  o = o || {}; var g = "", len = clamp(o.len || 0), wig = o.still ? 0 : Math.sin(t * 2.4);
  // الكم
  g += shape("M-92 60 L-86 -30 C-40 -44 40 -44 86 -30 L92 60 Z", ONES, true, 2.6) + '<path d="M-88 -26 C-40 -40 40 -40 88 -26" stroke="#fbf1e2" stroke-width="10" fill="none"/>';
  var hand = "";
  // الإيد
  hand += shape("M-84 -40 C-110 -80 -104 -150 -84 -176 C-40 -196 50 -196 84 -176 C104 -150 100 -80 80 -40 C40 -24 -40 -24 -84 -40 Z", SKINB, false, 3);
  // الصباع الكبير ناحية الشمال
  hand += G(-80, -84, 1, shape("M0 0 C-22 -6 -60 -30 -66 -60 C-70 -80 -50 -86 -38 -74 C-24 -60 -10 -40 10 -30 Z", SKINB, false, 3) + nailAt(-52, -70, 22, 24, len, o, -40, 4, t), 0);
  for (var i = 0; i < 4; i++) {
    var F = FING[i], rot = F[4] + (o.still ? 0 : Math.sin(t * 2 + i) * 2), w = F[3], h = F[1] - F[2];
    var fg = '<path d="M' + f(-w / 2) + ' 10 L' + f(-w / 2) + ' ' + f(-h + w / 2) + ' A' + f(w / 2) + ' ' + f(w / 2) + ' 0 0 1 ' + f(w / 2) + ' ' + f(-h + w / 2) + ' L' + f(w / 2) + ' 10 Z" fill="' + (o.hl === i ? "#f6d2b8" : SKINB) + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>';
    fg += '<path d="M' + f(-w * 0.3) + ' ' + f(-h * 0.45) + ' q' + f(w * 0.3) + ' 6 ' + f(w * 0.6) + ' 0 M' + f(-w * 0.3) + ' ' + f(-h * 0.25) + ' q' + f(w * 0.3) + ' 5 ' + f(w * 0.6) + ' 0" stroke="' + SKINS + '" stroke-width="2.2" fill="none"/>';
    fg += nailAt(0, -h + 26, w * 0.72, 34, len, o, 0, i, t);
    hand += G(F[0], F[1], 1, fg, rot);
  }
  hand += '<path d="M-40 -60 q8 -6 16 0 M0 -64 q8 -6 16 0 M38 -60 q8 -6 16 0" stroke="' + SKINS + '" stroke-width="2.4" fill="none"/>';
  g += G(0, 0, 1, hand, wig * 2);
  if ((o.mitt || 0) > 0) { var m = clamp(o.mitt), dy = (1 - m) * 380; g += '<g transform="translate(0 ' + f(dy) + ')" opacity="' + f(Math.min(1, m * 3)) + '">' + shape("M-104 -20 C-140 -150 -110 -320 0 -340 C110 -330 140 -160 104 -20 Z", MITT, true, 3) + R(-108, -40, 216, 50, MITTD, 2.6, 14) + line(-90, -28, 90, -28, "#fff", 2, ' opacity=".7"') + line(-90, -14, 90, -14, "#fff", 2, ' opacity=".7"') + heart(0, -200, 1.2, "#f2c14e") + '</g>'; }
  return G(x, y, s, g);
}
// ضفر على طرف صباع: (x, yTop) فوق الضفر، len الطول الزيادة
function nailAt(x, y, w, h, len, o, rot, i, t) {
  var g = "", ext = len * 30, r = w / 2;
  if (ext > 0.5) {
    var tip = o.sharp ? ' L' + f(x + r * 0.5) + ' ' + f(y - ext * 0.8) + ' L' + f(x + r * 0.2) + ' ' + f(y - ext) + ' L' + f(x - r * 0.1) + ' ' + f(y - ext * 0.75) + ' L' + f(x - r * 0.45) + ' ' + f(y - ext * 0.95) : ' C' + f(x + r * 0.9) + ' ' + f(y - ext * 1.25) + ' ' + f(x - r * 0.9) + ' ' + f(y - ext * 1.25) + ' ' + f(x - r * 0.9) + ' ' + f(y - ext * 0.4);
    g += '<path d="M' + f(x + r) + ' ' + f(y + 4) + ' L' + f(x + r * 0.9) + ' ' + f(y - ext * 0.5) + tip + ' L' + f(x - r * 0.9) + ' ' + f(y - ext * 0.4) + ' L' + f(x - r) + ' ' + f(y + 4) + ' Z" fill="' + NAILE + '" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>';
    if ((o.dirt || 0) > 0) for (var k = 0; k < 3; k++) g += circle(x - r * 0.5 + k * r * 0.5, y - ext * 0.3, 2.6, "#6b5a45", false, 0).replace("<circle", '<circle opacity="' + f(o.dirt) + '"');
  }
  g += '<path d="M' + f(x - r) + ' ' + f(y + h) + ' L' + f(x - r) + ' ' + f(y + 6) + ' Q' + f(x) + ' ' + f(y - 4) + ' ' + f(x + r) + ' ' + f(y + 6) + ' L' + f(x + r) + ' ' + f(y + h) + ' Q' + f(x) + ' ' + f(y + h - 8) + ' ' + f(x - r) + ' ' + f(y + h) + ' Z" fill="' + NAIL + '" stroke="' + INK + '" stroke-width="2.2"/>';
  g += '<path d="M' + f(x - r * 0.5) + ' ' + f(y + h * 0.6) + ' q' + f(r * 0.5) + ' -6 ' + f(r) + ' 0" stroke="#fff" stroke-width="2.4" fill="none"/>';
  if (o.glow && ext > 4) g += '<circle cx="' + f(x) + '" cy="' + f(y - ext * 0.8) + '" r="' + f(8 + 4 * Math.sin((t || 0) * 6 + (i || 0))) + '" fill="url(#glowO)"/>';
  return g;
}
// قصافة بيبي (من الجنب، البوز ناحية -x)
function clipper(x, y, s, open, rot) {
  var a = -14 * clamp(open), g = "";
  g += G(0, 0, 1, shape("M-70 -4 L60 -10 C76 -10 80 4 64 6 L-70 6 Z", STEELC, false, 2.4) + line(-60, 0, 50, -3, "#fff", 2, ' opacity=".6"'), 0);
  g += '<g transform="rotate(' + f(a) + ' 40 -8)">' + shape("M-70 -14 L56 -26 C80 -28 84 -12 60 -12 L-70 -6 Z", STEELC, false, 2.4) + R(-20, -46, 120, 16, "#e98aa6", 2.2, 8) + '</g>';
  g += circle(40, -8, 6, "#8a8f96", false, 1.8);
  return G(x, y, s, g, rot || 0);
}
// مبرد ناعم
function nailFile(x, y, s, rot) { return G(x, y, s, R(-110, -12, 220, 24, "#e9b7c6", 2.4, 12) + '<rect x="-104" y="-8" width="208" height="16" rx="8" fill="url(#hatch)" opacity=".6"/>' + R(40, -12, 70, 24, "#f2c14e", 2, 12), rot || 0); }

// ── رجل البيبي من فوق (الكعب تحت، الصوابع فوق) ──
function footTop(x, y, s, t, o) {
  o = o || {}; var g = "";
  g += shape("M-70 120 C-90 40 -84 -60 -60 -110 C-30 -150 50 -150 74 -100 C92 -50 88 50 66 120 C30 150 -40 150 -70 120 Z", SKINB, false, 3);
  var T5 = [[-50, -128, 30], [-14, -150, 22], [16, -150, 21], [42, -140, 19], [64, -118, 17]];
  for (var i = 0; i < 5; i++) {
    var q = T5[i], r = q[2], ext = clamp(o.len || 0) * 14;
    g += circle(q[0], q[1], r, SKINB, false, 2.6);
    if (ext > 0) g += '<path d="M' + f(q[0] - r * 0.6) + ' ' + f(q[1] - r * 0.5) + ' L' + f(q[0] - r * 0.55) + ' ' + f(q[1] - r * 0.6 - ext) + ' L' + f(q[0] + r * 0.55) + ' ' + f(q[1] - r * 0.6 - ext) + ' L' + f(q[0] + r * 0.6) + ' ' + f(q[1] - r * 0.5) + ' Z" fill="' + NAILE + '" stroke="' + INK + '" stroke-width="2"/>';
    g += R(q[0] - r * 0.6, q[1] - r * 0.7, r * 1.2, r * 0.9, NAIL, 2, 4);
    if (o.straight && i === 0) g += op(o.straight, line(q[0] - r - 10, q[1] - r * 0.7, q[0] + r + 10, q[1] - r * 0.7, ORANGE, 3, ' stroke-dasharray="6 5"'));
  }
  g += '<path d="M-40 60 q30 10 60 0" stroke="' + SKINS + '" stroke-width="2.4" fill="none"/>';
  return G(x, y, s, g);
}

// ── قطاع الجلد: عمود واحد (x نص العمود، y سطح الجلد)، epi سُمك الطبقة اللي فوق ──
// o: scr 0..1 (جرح)، germ 0..1 (ميكروبات داخلة)، red 0..1 (التهاب)، title
function skinCol(x, y, w, epi, t, o) {
  o = o || {}; var g = "", H = 330, x0 = x - w / 2;
  g += R(x0, y, w, epi, "#f0c6a8", 2.6) + '<rect x="' + f(x0) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(epi) + '" fill="url(#hatch)" opacity=".5"/>';
  g += R(x0, y + epi, w, 150, "#f6ddd0", 2.6);
  for (var i = 0; i < 3; i++) g += '<path d="M' + f(x0 + 20 + i * w / 3) + ' ' + f(y + epi + 140) + ' q20 -50 ' + f(w / 6) + ' -90 q' + f(w / 10) + ' 40 ' + f(w / 6) + ' 90" stroke="' + BLOOD + '" stroke-width="3" fill="none" opacity=".7"/>';
  g += R(x0, y + epi + 150, w, H - epi - 150, FATC, 2.6);
  for (var j = 0; j < 6; j++) g += circle(x0 + 24 + (j % 3) * w / 3, y + epi + 180 + Math.floor(j / 3) * 50, 18, "#f8e7a6", false, 1.4);
  if ((o.red || 0) > 0) g += op(o.red * (0.5 + 0.3 * Math.sin(t * 5)), '<ellipse cx="' + f(x) + '" cy="' + f(y + epi + 40) + '" rx="' + f(w * 0.45) + '" ry="70" fill="#e8735e" opacity=".55"/>');
  if ((o.scr || 0) > 0) { var k = clamp(o.scr), dp = (epi + 30) * k; g += '<path d="M' + f(x - 18) + ' ' + f(y - 2) + ' L' + f(x) + ' ' + f(y + dp) + ' L' + f(x + 18) + ' ' + f(y - 2) + ' Z" fill="' + BLOOD + '" stroke="' + INK + '" stroke-width="2"/>'; }
  if ((o.germ || 0) > 0) for (var m = 0; m < 9; m++) { var p = ((t * 0.35 + m / 9) % 1), gx = x + Math.sin(m * 2.1) * (60 - 50 * p), gy = y - 80 + p * (epi + 110); g += op(o.germ * Math.min(1, (1 - p) * 4), germ(gx, gy, 0.9, t + m, m % 2 ? GERM2 : GERM)); }
  return g;
}
function germ(x, y, s, t, col) { var g = E(0, 0, 14, 9, col || GERM, 2); for (var i = 0; i < 6; i++) { var a = i / 6 * 6.283 + Math.sin(t * 3) * 0.2; g += line(Math.cos(a) * 14, Math.sin(a) * 9, Math.cos(a) * 20, Math.sin(a) * 14, INK, 1.4); } g += circle(-4, -2, 2.4, INK, false, 0) + circle(4, -2, 2.4, INK, false, 0); return G(x, y, s, g, Math.sin(t * 2) * 20); }

// ── قطاع العين من الجنب (القرنية ناحية +x) ──
function eyeSec(t, o) {
  o = o || {}; var g = "";
  g += circle(0, 0, 90, "#fbfaf2", false, 3);
  g += '<path d="M60 -66 C112 -40 112 40 60 66" fill="#dff0f6" stroke="' + INK + '" stroke-width="3"/>';
  g += R(48, -46, 12, 92, "#7a5236", 2, 4) + E(28, 0, 22, 34, "#cfe3ee", 2);
  g += '<path d="M-90 0 L-150 6" stroke="' + INK + '" stroke-width="16"/><path d="M-90 0 L-150 6" stroke="#f2c230" stroke-width="10"/>';
  if ((o.scr || 0) > 0) { var k = clamp(o.scr); g += '<path d="M' + f(100) + ' ' + f(-30) + ' l' + f(-10 * k) + ' ' + f(40 * k) + '" stroke="' + BLOOD + '" stroke-width="5" stroke-linecap="round"/>' + op(k * (0.5 + 0.5 * Math.sin(t * 6)), '<circle cx="96" cy="-10" r="30" fill="url(#glowO)"/>'); }
  return g;
}

// ── الرحم من قدام (قطاع): جدار عضلي، قنوات فالوب ومبايض، عنق الرحم، الكيس والسايل، المشيمة، الحبل السري، والجنين ──
// o: nails 0..1 (الضوافر بتلمع)، scr 0..1 (خرابيش على خده)
var MUSW = "#d98c86", MUSWD = "#b86a66", AMNI = "#dcebf0", PLAC = "#a8433f", PLACD = "#7f2e2c", CORD = "#d9b3c4";
function fetus(t, o) {
  var g = "", hm = Math.sin(t * 1.6) * 5;
  // الرجلين (اللي ورا)
  g += tube([[34, 92], [92, 58], [70, 128]], 26, SKINS) + E(84, 136, 20, 11, SKINS, 2);
  // الجسم: ضهر مقوّس
  var B = "M-16 -48 C-86 -34 -112 40 -84 98 C-58 146 16 156 54 120 C80 94 76 52 58 22 C44 -2 26 -22 18 -48 Z";
  g += shape(B, SKINB, false, 2.6) + '<path d="' + B + '" fill="url(#hatch)" opacity=".35"/>';
  g += '<path d="M-60 -10 C-88 30 -86 80 -60 112" stroke="' + SKINS + '" stroke-width="3" fill="none"/>';   // العمود الفقري
  // الرجل اللي قدام
  g += tube([[30, 100], [100, 74], [84, 140]], 30, SKINB) + E(98, 146, 22, 12, SKINB, 2.2) + '<path d="M112 140 q6 4 4 10 M106 144 q5 4 3 9" stroke="' + SKINS + '" stroke-width="1.6" fill="none"/>';
  // الراس الكبيرة (وشها لليمين)
  g += '<path d="M-56 -112 C-60 -178 0 -200 46 -184 C88 -168 104 -128 96 -96 C92 -80 86 -70 78 -62 C70 -50 54 -44 36 -46 C0 -44 -50 -60 -56 -112 Z" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2.8"/>';
  g += '<path d="M96 -104 q12 6 4 16" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2.2"/>';   // المناخير
  g += '<path d="M54 -118 q10 7 22 0" stroke="' + INK + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>';   // عين مقفولة
  g += '<path d="M80 -74 q8 3 14 -2" stroke="' + INK + '" stroke-width="2" fill="none"/>';   // البق
  g += '<path d="M-6 -118 c-12 2 -14 22 -2 26 c8 2 10 -6 4 -10" fill="' + SKINS + '" stroke="' + INK + '" stroke-width="1.8"/>';   // الودن
  g += E(60, -88, 14, 9, BLUSH, 0, ' opacity=".5"');
  if ((o.scr || 0) > 0) g += op(o.scr, '<path d="M50 -100 l22 12 M44 -88 l20 11" stroke="' + BLOOD + '" stroke-width="3" stroke-linecap="round"/>');
  // الدراع والإيد عند الوش
  var hx = 66 + hm * 0.6, hy = -40 + hm;
  g += tube([[6, -26], [50, 14], [hx, hy]], 22, SKINB) + circle(hx, hy, 14, SKINB, false, 2.2);
  for (var i = 0; i < 4; i++) g += '<path d="M' + f(hx + 4) + ' ' + f(hy - 8 + i * 4) + ' l' + f(14 - i * 2) + ' ' + f(-6 + i * 1) + '" stroke="' + INK + '" stroke-width="5.5" stroke-linecap="round"/><path d="M' + f(hx + 4) + ' ' + f(hy - 8 + i * 4) + ' l' + f(14 - i * 2) + ' ' + f(-6 + i * 1) + '" stroke="' + SKINB + '" stroke-width="3" stroke-linecap="round"/>';
  if ((o.nails || 0) > 0) g += op(o.nails, '<circle cx="' + f(hx + 18) + '" cy="' + f(hy - 10) + '" r="' + f(20 + 5 * Math.sin(t * 6)) + '" fill="url(#glowO)"/>' + E(hx + 17, hy - 11, 3.4, 2.4, NAIL, 1.2) + E(hx + 16, hy - 6, 3, 2.2, NAIL, 1.2));
  return g;
}
function womb(x, y, s, t, o) {
  o = o || {}; var g = "", b = Math.sin(t * 1.3) * 4;
  // قنوات فالوب والمبايض
  var tubeL = [[-196, -176], [-240, -196], [-272, -170], [-282, -120]], tubeR = tubeL.map(function (q) { return [-q[0], q[1]]; });
  g += tube(tubeL, 16, MUSW) + tube(tubeR, 16, MUSW);
  for (var k = 0; k < 5; k++) { g += line(-282, -120, -296 + k * 7, -96 + Math.abs(k - 2) * 3, INK, 2) + line(282, -120, 296 - k * 7, -96 + Math.abs(k - 2) * 3, INK, 2); }
  g += E(-238, -110, 30, 20, "#f1d2c8", 2.4) + E(238, -110, 30, 20, "#f1d2c8", 2.4) + '<path d="M-212 -116 L-196 -150 M212 -116 L196 -150" stroke="' + INK + '" stroke-width="2" stroke-dasharray="4 3"/>';
  // جدار الرحم + عنق الرحم + المهبل
  var OUT = "M-215 -150 C-205 -238 205 -238 215 -150 C228 -40 172 104 74 186 C58 198 52 214 50 240 L46 300 L-46 300 L-50 240 C-52 214 -58 198 -74 186 C-172 104 -228 -40 -215 -150 Z";
  g += R(-36, 296, 72, 70, "#e7b3ad", 2.4, 6) + '<rect x="-36" y="296" width="72" height="70" fill="url(#hatch)" opacity=".4"/>';
  g += shape(OUT, MUSW, true, 3);
  for (var i = 0; i < 9; i++) { var a = -2.6 + i * 0.65; g += '<path d="M' + f(Math.cos(a) * 196) + ' ' + f(-60 + Math.sin(a) * 170) + ' q12 10 4 26" stroke="' + MUSWD + '" stroke-width="2" fill="none" opacity=".6"/>'; }
  g += R(-10, 236, 20, 64, "#f6e3da", 2, 6);   // قناة عنق الرحم
  // الكيس والسايل
  var SAC = "M-180 -140 C-170 -204 170 -204 180 -140 C192 -40 140 92 40 164 C20 178 -20 178 -40 164 C-140 92 -192 -40 -180 -140 Z";
  g += '<path d="' + SAC + '" fill="' + AMNI + '" stroke="' + INK + '" stroke-width="2.4"/>';
  g += clipD(SAC, (function () { var q = ""; for (var i = 0; i < 10; i++) { var p = (t * 0.12 + i / 10) % 1; q += op(Math.sin(p * Math.PI) * 0.7, circle(-150 + hash(i) * 300, 150 - p * 330, 3 + hash(i + 3) * 4, "#fff", false, 1)); } return q; })());
  // المشيمة على الجدار فوق يمين
  g += '<path d="M60 -186 C120 -196 172 -170 182 -120 C160 -132 120 -146 70 -150 C56 -160 52 -176 60 -186 Z" fill="' + PLAC + '" stroke="' + INK + '" stroke-width="2.4"/>';
  for (var j = 0; j < 4; j++) g += '<path d="M' + (80 + j * 24) + ' ' + (-176 + j * 8) + ' q6 12 -2 22" stroke="' + PLACD + '" stroke-width="2" fill="none"/>';
  // الحبل السري (ملفوف)
  var CP = [[110, -150], [130, -100], [96, -60], [120, -10], [80, 30], [30 + 0, 30 + b]];
  g += tube(CP, 12, CORD) + '<path d="' + smooth(CP) + '" stroke="#b07a93" stroke-width="3" stroke-dasharray="3 7" fill="none"/>';
  g += G(-40, 0 + b, 0.92, fetus(t, o));
  return G(x, y, s, g);
}
// ── تقويم صغير (n خانات، marks أرقام الأيام اللي فيها قصافة) ──
function calGrid(x, y, w, cols, n, marks, k, title, t) {
  k = pop(k); if (k <= 0) return ""; var cw = w / cols, rows = Math.ceil(n / cols), g = card(-w / 2 - 16, -70, w + 32, rows * cw + 90) + R(-w / 2 - 16, -70, w + 32, 50, ORANGE, 2.6, 14) + T(title, 0, -32, 28, "#fff", 900);
  for (var i = 0; i < n; i++) { var cx = -w / 2 + (i % cols) * cw, cy = Math.floor(i / cols) * cw; g += R(cx + 3, cy + 3, cw - 6, cw - 6, "#fbf6ea", 1.6, 4); if (marks.indexOf(i) >= 0) g += G(cx + cw / 2, cy + cw / 2, pop((t || 1) - i * 0.06) * Math.min(1, cw / 70), circle(0, 0, 24, OLIVE, false, 2) + '<path d="M-10 0 L-3 8 L11 -8" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>'); }
  return G(x, y, k, g);
}


// طرف صباع من الجنب (الطرف ناحية +x): pr الصباع بيدوس الجلد لتحت، clip القصافة
function sideTip(t, pr, clip) {
  var g = "", d = 16 * pr;
  g += '<path d="M-200 -40 L-20 -40 C10 -40 30 -20 30 4 C30 ' + f(30 + d) + ' 0 ' + f(44 + d) + ' -40 ' + f(42 + d) + ' L-200 40 Z" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="3"/>';
  g += '<path d="M-100 -40 L-10 -42 C14 -44 34 -40 44 -30 C30 -34 14 -34 6 -32 L-100 -30 Z" fill="' + NAIL + '" stroke="' + INK + '" stroke-width="2.4"/>';
  g += '<path d="M-60 10 q20 6 40 0" stroke="' + SKINS + '" stroke-width="2.4" fill="none"/>';
  g += G(-16, 84 + d, 1, shape("M-40 80 C-50 10 -30 -40 0 -40 C30 -40 50 10 40 80 Z", SKINA, false, 3) + R(-20, -36, 40, 24, "#f0d3c6", 2, 10));
  g += op(pr, arrow(70, 20, 70, 80, ORANGE, 5, 1)) + op(pr, '<path d="M40 -34 L40 ' + f(10 + d) + '" stroke="' + OLIVE + '" stroke-width="3" stroke-dasharray="5 4"/>');
  g += op(clip, clipper(110, -36, 0.9, Math.abs(Math.sin(t * 4)), 180));
  return g;
}
// ── ست جديدة (بدل الست رقم ٣): شعر بوب مموّج نحاسي، حلق دايرة دهبي، بلوفر برقبة عالية لونه برقوقي، بنطلون زيتوني واسع، كوتشي أبيض ──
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
// الأوضة: ورق + أرضية + شباك
function scene(t) { return room2(t); }
// بيبي نايم على ضهره على مرتبة (rot لدراعاته)
var MAT = "#c9b6d9";
function matBaby(x, y, s, t, P, o) { return R(x - 250 * s, y - 14 * s, 480 * s, 30 * s, MAT, 2.6, 14) + '<rect x="' + f(x - 250 * s) + '" y="' + f(y - 14 * s) + '" width="' + f(480 * s) + '" height="' + f(30 * s) + '" rx="14" fill="url(#hatch)" opacity=".4"/>' + baby(x + 80 * s, y - 14 * s, s, P, t, o || {}); }
function armsPose(P, a) { var Q = {}; for (var j in P) Q[j] = P[j].slice(); for (var j2 in a) Q[j2] = a[j2]; return Q; }

// ════════════════ المشاهد ════════════════
// 0: اوعي تسيبي ضوافر ابنك الرضيع تكبر… عارفة ليه؟
shot(0, camMove([320, 600, 1.0], [320, 600, 1.08]), function (u, d, t) {
  var s = scene(t) + mama4(230, FL2, 1.3, t, { hold: 1, smile: u < 1.2, worry: u >= 1.2 });
  s += inset(470, 640, 120, bigHand(0, 150, 0.62, t, { len: 0.4 + 0.6 * ease(u / 1.4), sharp: 1, glow: 1 }), (u - 0.2) / 0.4);
  s += crossMark(470, 640, 1.2, (u - 1.5) / 0.35) + tag("اوعي!", 470, 810, (u - 1.4) / 0.4, ORANGE, 40) + qMark(150, 300, (u - 2.0) / 0.4, t, 0.55);
  return s;
});
// 1: طب إيه اللي ممكن تعمله ضوافر صغيرة كده؟
shot(1, camMove([320, 560, 1.0], [320, 540, 1.08]), function (u, d, t) {
  var s = paper() + bigHand(320, 900, 1.25, t, { len: 0.35, glow: 1 });
  s += ring(320 - 24 * 1.25, 900 - 330 * 1.25, 46, t, ease((u - 0.4) / 0.6));
  s += qMark(480, 330, (u - 0.8) / 0.4, t, 0.8) + tag("ضوافر صغيرة؟", 200, 280, (u - 0.3) / 0.4, INK, 32);
  return s;
});
// 2: ضوافر البيبي بتطول بسرعة، حوالي عُشر مليمتر كل يوم.
shot(2, camMove([320, 560, 1.0], [320, 520, 1.1]), function (u, d, t) {
  var g = ease(u / d), day = 1 + Math.floor(g * 6.99), s = paper() + bigHand(300, 960, 1.3, t, { len: g * 0.9, still: 1 });
  // مسطرة جنب الصباع النص
  var tx = 300 + (-24) * 1.3, ty = 960 - 318 * 1.3;
  s += R(tx + 50, ty - 120, 34, 180, "#f2e2b8", 2.4, 4); for (var i = 0; i < 10; i++) s += line(tx + 50, ty - 110 + i * 18, tx + 50 + (i % 5 ? 12 : 22), ty - 110 + i * 18, INK, 2);
  s += arrow(tx + 110, ty + 10, tx + 110, ty - 40 * g - 10, ORANGE, 4, 1);
  s += numBox("0.1 mm", 470, 300, (u - 1.4) / 0.4, 26) + nb("كل يوم", 470, 380, (u - 1.8) / 0.4, 22) + tag("يوم " + ar(day), 160, 300, (u - 0.2) / 0.4, BLUE, 34);
  return s;
});
// 3: يعني في أسبوع واحد بس طرفها بيبقى حاد زي موس صغير.
shot(3, camMove([320, 540, 1.0], [320, 520, 1.06]), function (u, d, t) {
  var s = paper() + calGrid(320, 260, 420, 7, 7, [], (u - 0) / 0.4, "أسبوع واحد", u) ;
  var k = ease((u - 0.6) / 1.0);
  for (var i = 0; i < 7; i++) s += op(clamp(u * 2 - i * 0.2), T(ar(i + 1), 320 - 210 + 30 + i * 60, 270, 26, INK, 800));
  s += inset(220, 640, 150, G(0, 0, 1, '<rect x="-160" y="-160" width="320" height="320" fill="' + PAPER + '"/>' + G(0, 120, 3.2, nailAt(0, -40, 26, 34, 1, { sharp: 1, glow: 1 }, 0, 0, t) + '<path d="M-13 -6 L-13 40 M13 -6 L13 40" stroke="' + INK + '" stroke-width="2.4"/>', 0)), (u - 0.6) / 0.4);
  s += G(470, 640, pop((u - 1.6) / 0.4), shape("M-90 -30 L80 -30 L100 0 L80 30 L-90 30 Z", STEELC, true, 2.6) + R(-90, -30, 60, 60, "#46698a", 2.4, 4) + line(-20, 26, 92, 4, "#fff", 2.4));
  s += T("=", 345, 655, 60, ORANGE, 900).replace("<text", '<text opacity="' + f(clamp((u - 1.6) / 0.3)) + '"') + tag("حاد!", 320, 870, (u - 2.0) / 0.4, ORANGE, 40);
  return s;
});
// 4: والبيبي لسه مش متحكم في إيديه، وإيده بتتحرك لوحدها من غير ما يقصد.
shot(4, camMove([320, 620, 1.05], [320, 620, 1.12]), function (u, d, t) {
  var P = armsPose(BACK, { haF: [-70 + Math.sin(t * 3.1) * 40, -150 + Math.cos(t * 2.3) * 40], elF: [-86 + Math.sin(t * 3.1) * 14, -100], haB: [-110 + Math.cos(t * 2.7) * 40, -140 + Math.sin(t * 3.4) * 36], elB: [-104, -96] });
  var s = scene(t) + matBaby(300, FL2 - 20, 1.3, t, P, { oh: 1 });
  for (var i = 0; i < 3; i++) s += op(0.6, '<path d="M' + f(170 + i * 40) + ' ' + f(560 - i * 20) + ' q14 -14 0 -28" stroke="' + ORANGE + '" stroke-width="3" fill="none" stroke-linecap="round"/>');
  s += tag("حركة لوحدها", 320, 330, (u - 0.8) / 0.4, ORANGE, 34) + label(230, 640, 330, 470, "مش متحكم", OLIVE, ease((u - 1.6) / 0.6), 26);
  return s;
});
// 5: وكمان عنده رد فعل اسمه Moro، أي صوت عالي يخليه يفرد دراعاته فجأة ويرجّعهم على وشه.
shot(5, camMove([320, 620, 1.05], [320, 600, 1.12]), function (u, d, t) {
  var t1 = 1.6, out = ease((u - t1) / 0.25) * (1 - ease((u - t1 - 1.2) / 0.6)), back = ease((u - t1 - 1.2) / 0.6);
  var rest = { haF: [-90, -110], elF: [-96, -80], haB: [-100, -104], elB: [-104, -80] }, OUT = { haF: [-60, -250], elF: [-74, -170], haB: [-150, -240], elB: [-120, -160] }, FACE = { haF: [-150, -70], elF: [-110, -110], haB: [-160, -60], elB: [-120, -100] };
  var Q = {}; for (var j in rest) { var a = lp(rest[j], OUT[j], out); Q[j] = lp(a, FACE[j], back); }
  var s = scene(t) + matBaby(300, FL2 - 20, 1.3, t, armsPose(BACK, Q), { oh: out > 0.3, worry: back > 0.3 });
  // صوت عالي
  var bk = pop((u - t1 + 0.3) / 0.3) * (1 - clamp((u - t1 - 1.0) / 0.4));
  if (bk > 0) s += G(500, 360, bk, shape("M0 -70 L20 -24 L70 -30 L34 4 L60 50 L10 26 L-30 60 L-24 14 L-70 0 L-26 -20 Z", "#f2c14e", false, 3) + T("بوم!", 0, 14, 34, ORANGE, 900), Math.sin(t * 20) * 6);
  s += nb("Moro", 160, 330, (u - 0.3) / 0.4, 26);
  if (back > 0.4) s += ring(300 + 80 * 1.3 - 160 * 1.3, FL2 - 34 - 50 * 1.3, 70, t, back);
  return s;
});
// 6: وجلد البيبي أرق من جلدنا بحوالي تلاتين في المية.
shot(6, camMove([320, 560, 1.0], [320, 540, 1.06]), function (u, d, t) {
  var s = paper(), k = ease((u - 0.2) / 0.6), y0 = 420;
  s += op(k, skinCol(190, y0, 220, 70, t, {}) + T("جلدنا", 190, y0 - 40, 34, INK, 900));
  s += op(ease((u - 0.8) / 0.6), skinCol(450, y0, 220, 49, t, {}) + T("جلد البيبي", 450, y0 - 40, 34, ORANGE, 900));
  s += op(ease((u - 1.4) / 0.4), '<path d="M70 ' + y0 + ' V' + (y0 + 70) + ' M60 ' + y0 + ' H80 M60 ' + (y0 + 70) + ' H80" stroke="' + INK + '" stroke-width="2.4"/><path d="M570 ' + y0 + ' V' + (y0 + 49) + ' M560 ' + y0 + ' H580 M560 ' + (y0 + 49) + ' H580" stroke="' + ORANGE + '" stroke-width="2.4"/>');
  s += numBox("−30%", 320, 870, (u - 1.6) / 0.4, 30) + label(450 - 80, y0 + 24, 450, 300, "الطبقة اللي فوق", OLIVE, ease((u - 2.0) / 0.6), 24);
  return s;
});
// 7: فخربوشة صغيرة ممكن تعمل جرح في خده أو جنب عينه.
shot(7, camMove([320, 560, 1.0], [340, 540, 1.1]), function (u, d, t) {
  var p = ease((u - 0.3) / 1.2), s = paper() + faceF(320, 540, 1.3, t, { scr: ease((u - 1.0) / 0.6), eye: ease((u - 1.8) / 0.4), cry: u > 1.3 });
  s += bigHand(lerp(640, 470, p) + Math.sin(t * 5) * 10, lerp(900, 760, p), 0.55, t, { len: 0.9, sharp: 1 });
  s += label(320 + 110 * 1.3, 540 + 40 * 1.3, 520, 330, "خده", ORANGE, ease((u - 1.2) / 0.5), 26) + label(320 + 90 * 1.3, 540 - 20 * 1.3, 150, 280, "جنب عينه", ORANGE, ease((u - 2.0) / 0.5), 26);
  return s;
});
// 8: والجرح ده باب مفتوح للميكروبات، وبيلتهب بسهولة.
shot(8, camMove([320, 560, 1.0], [320, 560, 1.08]), function (u, d, t) {
  var s = paper() + skinCol(320, 470, 400, 49, t, { scr: 1, germ: ease((u - 0.4) / 0.5), red: ease((u - 1.8) / 0.6) });
  s += label(330, 500, 520, 330, "باب مفتوح", ORANGE, ease((u - 0.3) / 0.5), 26) + tag("التهاب", 320, 900, (u - 2.0) / 0.4, ORANGE, 36);
  return s;
});
// 9: والأخطر لو الضفر جه في عينه نفسها، ممكن يخدش القرنية.
shot(9, camMove([320, 560, 1.0], [320, 540, 1.06]), function (u, d, t) {
  var s = paper() + op(1 - ease((u - 1.0) / 0.4) * 0.7, faceF(320, 520, 1.2, t, { eye: ease((u - 0.4) / 0.4), cry: u > 0.6 }));
  s += inset(330, 600, 210, G(-20, 0, 1.6, eyeSec(t, { scr: ease((u - 1.6) / 0.5) })), (u - 1.0) / 0.4);
  s += label(330 + 1.6 * 80 - 20, 600 - 30, 520, 340, "القرنية", BLUE, ease((u - 1.6) / 0.6), 28) + warnSign(130, 320, 1, t).replace("<g", '<g opacity="' + f(clamp((u - 0.4) / 0.3)) + '"');
  return s;
});
// 10: وكمان البيبي بيحط إيده في بقه طول الوقت، والوسخ اللي تحت الضفر الطويل بيدخل معاها.
shot(10, camMove([320, 560, 1.0], [320, 560, 1.06]), function (u, d, t) {
  var s = paper() + faceF(320, 470, 1.1, t, { suck: 1 });
  var hy = 600 + Math.sin(t * 3) * 10;
  s += G(320, hy, 0.5, bigHand(0, 0, 1, t, { len: 0.8, dirt: 1, still: 1 }), 180);
  s += inset(500, 830, 110, G(0, -40, 2.6, nailAt(0, 0, 26, 34, 1, { dirt: 1 }, 0, 0, t)) + germ(-40 + Math.sin(t * 2) * 10, 40, 1, t, GERM) + germ(40, 50 + Math.cos(t * 2) * 8, 1, t + 1, GERM2), (u - 1.4) / 0.4);
  s += flow([[480, 760], [400, 640], [340, 580]], t, 4, "#6b5a45", 0.5, 5).replace(/<circle/g, '<circle opacity="' + f(clamp((u - 2.2) / 0.4)) + '"');
  s += label(500, 790, 150, 830, "الوسخ", ORANGE, ease((u - 2.0) / 0.5), 26);
  return s;
});
// 11: طب الجوانتي؟ ينفع ساعات، بس مش طول الوقت.
shot(11, camMove([320, 560, 1.0], [320, 540, 1.06]), function (u, d, t) {
  var s = paper() + bigHand(320, 960, 1.15, t, { len: 0.6, mitt: ease((u - 0.2) / 0.7) });
  s += tag("ساعات ✓", 180, 290, (u - 1.2) / 0.4, OLIVE, 34) + tag("طول الوقت ✗", 460, 290, (u - 2.0) / 0.4, ORANGE, 34);
  return s;
});
// 12: لأن البيبي بيتعلم الدنيا من إيده، بيلمس ويمص صوابعه ويهدّي نفسه.
shot(12, camMove([320, 560, 1.0], [320, 540, 1.06]), function (u, d, t) {
  var s = paper();
  s += G(190, 600, 1, bigHand(0, 220, 0.6, t, { len: 0 }) + op(ease((u - 0.6) / 0.4), arrows(t, -30, -10, -30, -120, 3, BLUE, 60)), 0);
  s += op(ease((u - 0.4) / 0.4), R(60, 300, 260, 60, "#f2c14e", 2.4, 30) + T("بيلمس", 190, 342, 30, INK, 900));
  s += faceF(460, 560, 0.75, t, { suck: 1, sleep: u > 2.6 }) + op(ease((u - 1.8) / 0.4), R(340, 300, 240, 60, "#bfe0ec", 2.4, 30) + T("بيمص صوابعه", 460, 342, 28, INK, 900));
  s += sparkle(460, 560, t, ease((u - 2.6) / 0.5), 6, 150) + tag("بيهدّي نفسه", 460, 860, (u - 2.8) / 0.4, OLIVE, 30);
  return s;
});
// 13: الحل البسيط إنك تقصي ضوافر إيده مرة أو مرتين في الأسبوع.
shot(13, camMove([320, 560, 1.0], [320, 540, 1.06]), function (u, d, t) {
  var s = paper() + calGrid(320, 330, 460, 7, 7, [1, 5], u / 0.4, "الأسبوع", u - 1.0);
  s += bigHand(220, 960, 0.85, t, { len: 0.9 * (1 - ease((u - 1.4) / 0.6)), round: 1 }) + clipper(470, 720 + Math.sin(t * 8) * 6, 1.1, Math.abs(Math.sin(t * 6)), -20);
  s += nb("١ – ٢ مرة", 320, 560, (u - 2.0) / 0.4, 24);
  return s;
});
// 14: وضوافر رجليه أبطأ، تكفيها مرة أو مرتين في الشهر.
shot(14, camMove([320, 560, 1.0], [320, 540, 1.06]), function (u, d, t) {
  var s = paper() + footTop(180, 720, 1.25, t, { len: 0.5 + 0.2 * Math.sin(t) });
  s += calGrid(450, 330, 280, 7, 28, [6, 20], (u - 1.2) / 0.4, "الشهر", u - 1.8);
  s += tag("أبطأ", 180, 330, (u - 0.4) / 0.4, BLUE, 38) + G(460 + Math.sin(t) * 6, 760, pop((u - 0.6) / 0.4), shape("M-50 20 C-60 -40 40 -50 40 10 Z", "#c99b6a", true, 2.4) + circle(-5, -5, 22, "#e0b98a", false, 2) + shape("M-70 24 L60 24 C74 24 80 8 70 4 L46 10 Z", "#b9cc8c", false, 2.2));
  s += nb("١ – ٢ مرة", 450, 620, (u - 2.4) / 0.4, 22);
  return s;
});
// 15: أحسن وقت وهو نايم، أو بعد الحمام لما الضوافر تكون طرية.
shot(15, camMove([320, 560, 1.0], [320, 540, 1.04]), function (u, d, t) {
  var s = paper();
  s += G(320, 360, pop(u / 0.3), card(-260, -150, 520, 280, "#2e3440") + '<circle cx="190" cy="-90" r="30" fill="#efe6cf"/><circle cx="204" cy="-100" r="26" fill="#2e3440"/>' + matBaby(-20, 100, 0.65, t, BACK, { sleep: 1 }) + zzz(80, -40, t, 1, "#efe6cf"));
  var k = pop((u - 1.6) / 0.4);
  if (k > 0) { var bt = ""; bt += shape("M-220 -20 L220 -20 C210 90 150 120 0 120 C-150 120 -210 90 -220 -20 Z", "#dff0f6", true, 3) + R(-230, -36, 460, 20, "#fbfaf2", 2.4, 10); for (var i = 0; i < 4; i++) { var p = (t * 0.4 + i / 4) % 1; bt += op(Math.sin(p * Math.PI), '<path d="M' + (-120 + i * 80) + ' ' + f(-50 - p * 90) + ' q14 -14 0 -28 q-14 -14 0 -28" stroke="#9aa7b4" stroke-width="4" fill="none" stroke-linecap="round"/>'); } s += G(320, 760, k, card(-260, -200, 520, 340) + G(0, 40, 1, bt)) ; }
  s += tag("نايم", 120, 210, (u - 0.4) / 0.4, BLUE, 30) + tag("طرية", 500, 900, (u - 2.4) / 0.4, OLIVE, 34);
  return s;
});
// 16: استخدمي قصافة صغيرة مخصوصة للبيبي، ودوسي على طرف صباعه لتحت عشان تبعدي الجلد.
shot(16, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var s = paper() + bigHand(300, 1110, 1.0, t, { len: 0.8, still: 1, hl: 1 });
  var F = FING[1], tip = [300 + (F[0]) * 1.0, 1110 + (F[2] + 26) * 1.0], pr = ease((u - 2.4) / 0.5);
  s += clipper(lerp(560, tip[0] + 96, ease(u / 1.0)), tip[1] - 10, 1.2, Math.abs(Math.sin(t * 4)) * (u > 1.2 ? 1 : 0.3), -6);
  s += inset(320, 420, 165, G(20, -10, 1.2, sideTip(t, pr, ease((u - 3.4) / 0.4))), (u - 1.8) / 0.4);
  s += label(tip[0] + 60, tip[1] - 10, 500, 690, "قصافة بيبي", BLUE, ease((u - 0.6) / 0.5), 26) + tag("الجلد بعيد", 320, 640, (u - 3.0) / 0.4, OLIVE, 30);
  return s;
});
// 17: ضوافر الإيد قصيها مدورة على شكل الصباع، وضوافر الرجل مستقيمة عشان ماتدخلش في اللحم.
shot(17, camMove([320, 560, 1.0], [320, 540, 1.04]), function (u, d, t) {
  var s = paper();
  s += G(170, 520, pop(u / 0.3), card(-140, -220, 280, 420) + G(0, 130, 4.2, nailAt(0, -40, 26, 34, 0, {}, 0, 0, t) + '<path d="M-13 -6 L-13 22 M13 -6 L13 22" stroke="' + INK + '" stroke-width="1.6"/>') + op(ease((u - 0.5) / 0.6), '<path d="M-64 -40 Q0 -100 64 -40" stroke="' + ORANGE + '" stroke-width="4" fill="none" stroke-dasharray="8 6"/>') + T("الإيد: مدوّرة", 0, 180, 28, INK, 900));
  s += G(470, 520, pop((u - 2.4) / 0.3), card(-140, -220, 280, 420) + G(0, 20, 0.8, footTop(0, 0, 1, t, { straight: ease((u - 3.0) / 0.5) })) + T("الرجل: مستقيمة", 0, 180, 28, INK, 900));
  s += inset(470, 860, 90, G(0, 20, 2.2, R(-30, -30, 60, 40, NAIL, 2, 4) + '<path d="M-36 -20 C-50 0 -40 20 -26 30" stroke="' + BLOOD + '" stroke-width="4" fill="none"/>') + crossMark(40, 44, 0.6, 1), (u - 4.2) / 0.4);
  return s;
});
// 18: وبعد القص عدي عليها بمبرد ناعم عشان مايفضلش أي طرف حاد.
shot(18, camMove([320, 540, 1.0], [320, 520, 1.1]), function (u, d, t) {
  var s = paper() + bigHand(320, 1000, 1.3, t, { len: 0.15, sharp: u < 1.6, still: 1 });
  var F = FING[1], tip = [320 + F[0] * 1.3, 1000 + (F[2] + 22) * 1.3];
  s += nailFile(tip[0] + 40 + Math.sin(t * 9) * 40, tip[1] - 30, 1.1, -8);
  s += sparkle(tip[0], tip[1] - 20, t, ease((u - 1.8) / 0.4), 5, 70) + tag("ناعم", 160, 300, (u - 2.0) / 0.4, OLIVE, 36) + label(tip[0] + 100, tip[1] - 40, 520, 300, "مبرد", BLUE, ease((u - 0.5) / 0.5), 26);
  return s;
});
// 19: واوعي تقصيها بسنانك، لأنك ممكن تقطعي الجلد وتنقلي ميكروبات من بقك.
shot(19, camMove([320, 560, 1.0], [320, 540, 1.06]), function (u, d, t) {
  var s = paper(), bite = Math.abs(Math.sin(t * 5)) * 16;
  var m = shape("M-160 0 C-120 -90 120 -90 160 0 C120 90 -120 90 -160 0 Z", "#c4535a", false, 3) + shape("M-130 0 C-90 -50 90 -50 130 0 C90 50 -90 50 -130 0 Z", "#5a2a22", false, 2);
  for (var i = 0; i < 5; i++) m += R(-80 + i * 32, -40 + bite * 0.5, 28, 26, "#fbfaf2", 2, 4) + R(-80 + i * 32, 14 - bite * 0.5, 28, 26, "#fbfaf2", 2, 4);
  s += G(320, 500, pop(u / 0.3), m) + G(320, 620, 0.5, bigHand(0, 0, 1, t, { len: 0.7, still: 1 }), 180);
  s += crossMark(320, 520, 2.4, (u - 0.8) / 0.35) + op(ease((u - 2.4) / 0.4), germ(200, 380, 1.2, t, GERM) + germ(450, 400, 1.2, t + 1, GERM2) + germ(480, 620, 1.1, t + 2, GERM));
  s += tag("يقطع الجلد", 320, 860, (u - 1.6) / 0.4, ORANGE, 32);
  return s;
});
// 20: ولو نزلت نقطة دم، اضغطي عليها بشاش نضيف، ومن غير بلاستر عشان مايتبلعش.
shot(20, camMove([320, 540, 1.0], [320, 520, 1.06]), function (u, d, t) {
  var s = paper() + bigHand(260, 1000, 1.2, t, { len: 0, still: 1 });
  var F = FING[1], tip = [260 + F[0] * 1.2, 1000 + (F[2] + 20) * 1.2];
  s += op(1 - ease((u - 1.4) / 0.3), dropS(tip[0], tip[1] - 30, 0.5 * pop(u / 0.4), BLOOD));
  s += G(tip[0], tip[1] - 10 + 6 * Math.sin(t * 4) * (u > 1.6 ? 1 : 0), pop((u - 1.2) / 0.4), R(-50, -40, 100, 60, "#fbfaf2", 2.4, 6) + '<path d="M-50 -20 H50 M-50 0 H50 M-20 -40 V20 M10 -40 V20" stroke="#d8d2c4" stroke-width="2"/>');
  s += label(tip[0] + 40, tip[1] - 20, 520, 300, "شاش نضيف", OLIVE, ease((u - 1.4) / 0.5), 26);
  s += G(500, 740, pop((u - 2.8) / 0.4), R(-90, -30, 180, 60, "#e8c39e", 2.4, 26) + R(-30, -30, 60, 60, "#f6e3cf", 2, 6) + crossMark(0, 0, 1.2, 1));
  return s;
});
// 21: والغريب إن ضوافر البيبي بتبدأ تتكون وهو لسه في بطن أمه من الأسبوع العاشر تقريبًا.
shot(21, camMove([320, 580, 1.0], [320, 560, 1.08]), function (u, d, t) {
  var s = paper() + womb(320, 540, 1.0, t, { nails: ease((u - 2.6) / 0.6) });
  s += nb("الأسبوع " + ar(Math.min(10, 1 + Math.floor(ease((u - 1.6) / 2.0) * 9.99))), 320, 960, (u - 1.4) / 0.4, 26) + tag("في بطن أمه", 320, 250, (u - 0.6) / 0.4, ORANGE, 32);
  return s;
});
// 22: وفيه بيبيهات بيتولدوا وعلى وشهم خرابيش عملوها بضوافرهم وهما لسه جوه الرحم!
shot(22, camMove([320, 580, 1.0], [320, 560, 1.06]), function (u, d, t) {
  var k = ease((u - 2.0) / 0.6), s = paper();
  s += op(1 - k, womb(320, 540, 1.0, t, { scr: ease((u - 0.6) / 0.6), nails: 1 }));
  s += op(k, faceF(320, 560, 1.2, t, { scr: 1, smile: 1 }) + label(320 + 110 * 1.2, 560 + 40 * 1.2, 520, 330, "خرابيش", ORANGE, ease((u - 2.6) / 0.5), 28));
  s += tag("!", 120, 300, (u - 3.0) / 0.3, ORANGE, 50);
  return s;
});
