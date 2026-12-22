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
  else if (o.who === "nl") {   // راجل الفيديو ده: شعر أسود ناعم مفروق على الجنب، من غير دقن
    g += '<path d="M-11 3 C-14 -7 -10 -17 0 -19 C8 -20.5 14 -16 14.5 -8.5 C12 -10.5 10 -13 6.5 -13.8 C4 -10 -1 -8.5 -4.5 -7 C-5.5 -4 -7 1 -11 3 Z" fill="#26211f" stroke="' + INK + '" stroke-width="1.2" stroke-linejoin="round"/><path d="M-8 -11 q5 -6 12 -5" stroke="#5a504a" stroke-width="1" fill="none"/>';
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
  if (o.who === "nl") { sh = "#4f8f8a"; shD = "#3b716d"; pa = "#54505c"; paD = "#423f49"; o.collar = 1; }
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
// ══ بلع الضوافر: جسم واحد (bodyG) للرحلة كلها، والكاميرا ماشية مع حتة الضفر ══
var FY = 900, NAILC = "#f6e3d3", NAILW = "#fffaf0", NAILP = "#efb9a8", GERM = "#7d9a45", GERM2 = "#b0628a", ACID = "#d9d56a", GUTC = "#e39a8c", GUTL = "#f3c9bd", COLC = "#c98a72", STC = "#dd8d80", RED = "#c0392b";
var MS = 2.6, WHO = "nl";
function hb(u, d, a, b) { return ease((u - a * d) / ((b - a) * d)); }      // تقدّم بين نسبتين من طول المشهد
function view(cx, cy, z, inner) { return '<g transform="translate(320 522) scale(' + z.toFixed(3) + ') translate(' + f(-cx) + ' ' + f(-cy) + ')">' + inner + '</g>'; }
function proj(p, cx, cy, z) { return [320 + (p[0] - cx) * z, 522 + (p[1] - cy) * z]; }
function P1(d, fill, w, ex) { return '<path d="' + d + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (w == null ? 2.4 : w) + '" stroke-linejoin="round" stroke-linecap="round"' + (ex || "") + '/>'; }
function ln(d, col, w, ex) { return '<path d="' + d + '" fill="none" stroke="' + (col || INK) + '" stroke-width="' + (w || 2) + '" stroke-linecap="round" stroke-linejoin="round"' + (ex || "") + '/>'; }
// اسم جزء: نقطة على الجزء وخط لكارت الاسم
function lab(px, py, x, y, text, col, k, sz) { if (k <= 0) return ""; var e = clamp(k * 1.6); return ln("M" + f(px) + " " + f(py) + " L" + f(lerp(px, x, e)) + " " + f(lerp(py, y, e)), INK, 2.6) + circle(px, py, 6.5, col, false, 2) + (k > 0.5 ? tag(text, x, y, (k - 0.5) / 0.5, col, sz || 28) : ""); }
var CAMS = camMove([320, 522, 1.0], [320, 522, 1.035]);
// حتة الضفر: هلال كريمي (عرضه ~100)
function chip(x, y, s, rot) { return G(x, y, s, P1("M-50 6 C-34 -34 34 -34 50 6 C34 -10 -34 -10 -50 6 Z", NAILC, 4) + ln("M-32 -12 C-14 -22 14 -22 32 -12", "#fff", 4) + ln("M-26 -4 C-10 -11 10 -11 26 -4", "#d9b49c", 2), rot); }
function halo(x, y, r, t) { return '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r * (1 + 0.1 * Math.sin(t * 5))) + '" fill="url(#glowO)" opacity=".75"/>'; }
// ── الجسم من قدام: راجل عادي بنسب حقيقية وأحشاء في مكانها ──
var ESOP = [[320, 158], [321, 184], [322, 215], [320, 260], [322, 310], [332, 345]];
var STO = "M326 340 C330 350 332 352 338 352 C346 334 384 332 392 362 C400 398 372 432 334 428 C318 426 308 420 300 416 L303 402 C316 406 328 402 334 390 C340 376 330 362 316 342 Z";
var STOP_ = [[338, 356], [364, 372], [368, 398], [344, 414], [304, 409]];
var DUO = [[304, 409], [288, 407], [279, 418], [282, 440], [300, 446]];
var SI = [[300, 446], [345, 448], [364, 456], [352, 467], [300, 464], [279, 471], [290, 483], [345, 480], [364, 489], [350, 500], [296, 496], [282, 505], [272, 514], [262, 508]];
var COL = [[262, 512], [256, 490], [256, 450], [262, 430], [290, 434], [322, 440], [356, 434], [384, 424], [388, 450], [386, 490], [374, 516], [346, 520], [326, 526], [320, 545], [320, 566]];
var JOUR = ESOP.concat(STOP_, DUO.slice(1), SI.slice(1), COL);
function lenTo(i) { var s = 0, a = 0; for (var k = 1; k < JOUR.length; k++) { s += Math.hypot(JOUR[k][0] - JOUR[k - 1][0], JOUR[k][1] - JOUR[k - 1][1]); if (k === i) a = s; } return a / s; }
var pST = lenTo(ESOP.length + 1), pSI = lenTo(ESOP.length + STOP_.length + 3), pCO = lenTo(ESOP.length + STOP_.length + 3 + SI.length);
function gutT(P, w, col, lum) { var d = smooth(P); return ln(d, INK, w + 2) + ln(d, col, w) + ln(d, lum, w * 0.42, ' opacity=".75"'); }
function half(inner) { return inner + '<g transform="translate(640 0) scale(-1 1)">' + inner + '</g>'; }
function bodyG(t, o) {
  o = o || {}; var br = Math.sin(t * 2) * 1.2, sk = SKINB, s = "";
  // رجلين وقدمين
  s += half(P1("M322 566 C318 640 308 700 300 750 C294 800 294 860 290 930 L262 930 C254 850 250 790 254 740 C250 680 236 620 236 540 Z", sk, 2.4) + ln("M268 742 q12 10 24 2", "#c98f6d", 2) + P1("M262 926 C252 944 236 960 238 970 C250 978 286 976 292 966 C296 950 292 938 290 926 Z", sk, 2.4) + ln("M246 964 v8 M256 966 v8 M266 967 v8", INK, 1.2));
  // دراعات وإيدين
  s += half(P1("M226 236 C204 240 192 262 190 300 C186 340 180 372 174 404 C168 440 164 480 164 512 L188 514 C196 478 204 444 208 408 C214 376 224 330 234 290 Z", sk, 2.4) + ln("M182 402 q12 8 24 2", "#c98f6d", 1.8) + P1("M164 508 C158 528 156 548 160 566 C164 580 176 584 182 574 C190 560 192 536 188 510 Z", sk, 2.4) + ln("M167 578 L168 556 M175 580 L175 556", INK, 1.3) + P1("M186 520 C198 530 200 546 196 554 C190 552 186 544 184 538 Z", sk, 2));
  // الجذع والرقبة
  s += P1("M298 176 L298 208 C288 224 250 226 226 236 C216 262 228 310 238 350 C246 392 246 430 240 470 C234 500 234 530 236 560 C260 580 300 584 320 572 C340 584 380 580 404 560 C406 530 406 500 400 470 C394 430 394 392 402 350 C412 310 424 262 414 236 C390 226 352 224 342 208 L342 176 Z", sk, 2.4);
  s += ln("M320 226 C296 224 268 232 246 236 M320 226 C344 224 372 232 394 236", "#c98f6d", 2);
  // شورت
  s += P1("M237 528 C262 540 378 540 403 528 C406 560 408 620 402 660 L332 662 L320 584 L308 662 L238 660 C232 620 234 560 237 528 Z", "#5f7f9c", 2.4) + '<path d="M237 528 C262 540 378 540 403 528 C406 560 408 620 402 660 L332 662 L320 584 L308 662 L238 660 C232 620 234 560 237 528 Z" fill="url(#hatch)" opacity=".6"/>';
  // نافذة جوه الجسم
  var win = "M300 190 L298 216 C286 236 262 240 252 250 C244 290 252 330 256 360 C258 396 252 440 250 480 C248 520 262 560 296 572 L344 572 C378 560 392 520 390 480 C388 440 382 396 384 360 C388 330 396 290 388 250 C378 240 354 236 342 216 L340 190 Z";
  s += '<path d="' + win + '" fill="#f7dccb" stroke="#c98f6d" stroke-width="1.6" stroke-dasharray="5 4"/>';
  // رئتين وقلب وحجاب حاجز
  s += half(P1("M306 256 C290 244 268 268 262 300 C258 322 260 336 266 338 C284 334 300 332 308 326 Z", "#e9b3aa", 1.6, ' opacity=".75"')) + G(334, 300 + br * 0.4, 1 + 0.03 * Math.sin(t * 7), P1("M-14 -14 C-4 -24 20 -18 18 0 C16 16 4 24 -2 26 C-14 18 -22 -2 -14 -14 Z", "#b8584e", 1.6), 0);
  s += ln("M256 350 C276 330 300 330 320 338 C344 328 366 330 384 350", "#a8604f", 3);
  // كبد
  s += P1("M258 352 C276 336 312 338 326 350 C318 366 304 378 286 392 C270 400 258 396 257 384 Z", "#9c5a48", 1.8) + '<path d="M258 352 C276 336 312 338 326 350 C318 366 304 378 286 392 C270 400 258 396 257 384 Z" fill="url(#hatch)" opacity=".5"/>';
  // قولون، أمعاء، اتناشر، مريء، معدة
  s += gutT(COL, 15, COLC, "#e8bfa8"); for (var i = 0; i < 26; i++) { var q = along(COL, i / 26), q2 = along(COL, i / 26 + 0.01), a = Math.atan2(q2[1] - q[1], q2[0] - q[0]) * 180 / Math.PI; s += G(q[0], q[1], 1, ln("M0 -7 Q3 0 0 7", INK, 0.8, ' opacity=".45"'), a); }
  s += gutT(DUO, 10, GUTC, GUTL) + gutT(SI, 10, GUTC, GUTL);
  s += gutT(ESOP.slice(1), 9, STC, GUTL);
  s += P1(STO, STC, 2) + ln("M322 312 C324 330 330 344 338 360", STC, 8.4) + ln("M322 312 C324 330 330 344 342 364", GUTL, 3.8, ' opacity=".75"') + '<path d="M344 358 C358 346 382 346 385 366 C390 396 366 420 334 418 C324 416 314 413 306 411 C322 412 340 404 344 386 C346 374 340 366 344 358 Z" fill="#f6d3c6" stroke="#b86a5e" stroke-width="1"/>';
  if (o.acid) { var wv = "M306 411 "; s += clipD("M344 358 C358 346 382 346 385 366 C390 396 366 420 334 418 C324 416 314 413 306 411 C322 412 340 404 344 386 C346 374 340 366 344 358 Z", '<path d="M300 ' + f(376 + Math.sin(t * 3)) + ' q12 ' + f(3 * Math.sin(t * 4)) + ' 24 0 t24 0 t24 0 t24 0 V430 H300 Z" fill="' + ACID + '" opacity=".85"/>'); }
  s += ln("M352 351 C348 366 354 376 350 390 M366 350 C364 366 370 380 362 400 M378 356 C378 372 380 384 374 396", "#b86a5e", 0.9, ' opacity=".6"');
  if (o.glow === "gut") s += op(0.35 + 0.2 * Math.sin(t * 5), ln(smooth(SI), "#ff8a3a", 12)); if (o.glow === "col") s += op(0.35 + 0.2 * Math.sin(t * 5), ln(smooth(COL), "#ff8a3a", 17));
  // راس: ودان، وش، شعر
  s += half(P1("M272 124 C262 118 258 132 263 144 C266 152 272 152 275 148 Z", sk, 2)) + P1("M272 112 C272 72 292 58 320 58 C348 58 368 72 368 112 C368 150 350 190 320 192 C290 190 272 150 272 112 Z", sk, 2.4);
  s += P1("M269 122 C262 70 288 44 322 44 C358 42 380 72 371 122 C366 108 364 96 356 88 C338 94 312 92 296 80 C284 92 274 104 269 122 Z", "#26211f", 2.2) + ln("M298 76 C308 62 330 56 346 62", "#5a504a", 2);
  var bl = Math.sin(t * 1.3) > 0.985 ? 0.1 : 1;
  s += half(E(301, 122, 8, 5 * bl, "#fff", 1.4) + (bl > 0.5 ? circle(302, 122, 3.6, "#3a2a20", false, 0) : "") + ln("M290 109 q11 -6 22 -1", "#26211f", 3.4)) + ln("M320 122 C318 134 312 140 316 143 q5 3 9 0", INK, 1.7);
  var mo = o.open || 0; s += mo > 0.05 ? E(320, 160, 13, 3 + 7 * mo, "#7a3a33", 1.8) + R(312, 158 - 6 * mo, 16, 4, "#fff", 0.6, 1) : ln("M307 160 q13 6 26 0", "#9a4a40", 2.6);
  if (mo > 0.05) s += "";
  return s;
}
function chipJ(p, z, t, px) { var q = along(JOUR, p); return halo(q[0], q[1], (px || 46) * 0.75 / z, t) + chip(q[0], q[1], (px || 46) / 100 / z, Math.sin(t * 2.2) * 35); }
// ── صباع من فوق: الضفر باين ── o: {bite, swell, red, w}
function finger(x, y, s, t, o) {
  o = o || {}; var sw = o.swell || 0, w = 78 + sw * 14, g = "";
  g += P1("M" + (-w) + " 460 C" + (-w - 6) + " 260 " + (-w - 8 - sw * 14) + " 120 " + (-w - sw * 18) + " 20 C" + (-w - sw * 12) + " -80 -52 -138 0 -138 C52 -138 " + (w + sw * 12) + " -80 " + (w + sw * 18) + " 20 C" + (w + 8 + sw * 14) + " 120 " + (w + 6) + " 260 " + w + " 460 Z", SKINB, 4);
  g += '<path d="M40 -120 C80 -80 82 40 74 200 L74 440 L50 440 C60 260 62 60 40 -120 Z" fill="#d99a78" opacity=".35"/>';
  g += ln("M-46 222 q46 20 92 0 M-52 240 q52 24 104 0 M-44 258 q44 18 88 0", "#b97a5a", 3);
  if (sw > 0) g += '<ellipse cx="0" cy="10" rx="' + f(100 + 6 * Math.sin(t * 6)) + '" ry="130" fill="#d8402e" opacity="' + f(sw * (0.42 + 0.12 * Math.sin(t * 6))) + '"/>';
  var top = o.bite ? "L-56 -70 L-44 -62 L-34 -76 L-20 -64 L-8 -78 L6 -66 L20 -80 L32 -64 L44 -74 L56 -66 " : "C-56 -168 56 -168 56 -80 ";
  g += P1("M-56 70 C-60 20 -58 -40 -56 -80 " + top + "C58 -40 60 20 56 70 C40 100 -40 100 -56 70 Z", NAILP, 3.6);
  if (!o.bite) g += P1("M-56 -80 C-56 -168 56 -168 56 -80 C36 -112 -36 -112 -56 -80 Z", NAILW, 2.6);
  g += '<path d="M-44 74 C-30 34 30 34 44 74 C30 92 -30 92 -44 74 Z" fill="#fbe3da" stroke="#d99a8a" stroke-width="1.6"/>' + ln("M-34 -70 C-40 -30 -40 10 -36 40", "#fff", 8, ' opacity=".6"') + ln("M-64 60 C-46 114 46 114 64 60", "#b97a5a", 4);
  if (sw > 0.3) g += P1("M56 40 q14 12 8 34 q-16 4 -18 -14 Z", RED, 2) + P1("M-62 20 q-10 14 -4 30 q12 -2 12 -14 Z", RED, 2);
  return G(x, y, s, g, o.rot);
}
function germ(x, y, s, t, i, col) { var a = Math.sin(t * 3 + i * 2) * 14; return G(x + Math.sin(t * 1.7 + i) * 5, y + Math.cos(t * 2.1 + i * 1.3) * 4, s, ln("M-26 0 q-10 " + f(8 * Math.sin(t * 9 + i)) + " -20 0 t-16 0", INK, 2.4) + R(-26, -13, 52, 26, col || (i % 3 ? GERM : GERM2), 2.6, 13) + circle(-9, 0, 3.4, "#fff", false, 0) + circle(9, 2, 2.6, "#fff", false, 0) + ln("M-14 -13 v-8 M2 -13 v-9 M14 -13 v-7 M-8 13 v8 M10 13 v8", INK, 2), a + i * 47); }
function egg(x, y, s, rot) { return G(x, y, s, E(0, 0, 24, 14, "#f7f0da", 3) + ln("M-13 2 q6 -9 12 0 t12 -2", "#a98a5a", 3.4), rot); }
function worm(x, y, s, t, i) { var P = []; for (var k = 0; k < 9; k++) P.push([k * 16 - 64, Math.sin(k * 0.8 + t * 5 + i) * 12]); return G(x, y, s, ln(smooth(P), INK, 12) + ln(smooth(P), "#fbf3e2", 8), i * 40); }
// غرفة معيشة
function living(t, tv) {
  var s = R(-600, -600, 1840, FY + 600, "#e6dcc3", 0) + '<rect x="-600" y="-600" width="1840" height="' + (FY + 600) + '" fill="url(#grid)"/>' + R(-600, FY, 1840, 700, "#cfae84", 0) + '<rect x="-600" y="' + FY + '" width="1840" height="700" fill="url(#hatch)" opacity=".5"/>' + line(-600, FY, 1240, FY, INK, 3);
  s += R(-600, FY - 26, 1840, 26, "#f3ead6", 2);
  return s;
}
function sofa(x, y) { return R(x - 210, y - 300, 110, 270, "#a65f4a", 3, 26) + R(x - 190, y - 150, 330, 120, "#bb6f57", 3, 18) + R(x - 190, y - 150, 330, 46, "#cc8069", 2.6, 18) + '<rect x="' + (x - 190) + '" y="' + (y - 150) + '" width="330" height="120" fill="url(#hatch)" opacity=".5"/>' + R(x - 176, y - 30, 18, 30, WOOD, 2.4) + R(x + 104, y - 30, 18, 30, WOOD, 2.4); }
function reachL(sx, sy, P, tx, ty) {   // زاويتين الدراع القريب علشان الكف يوصل لنقطة (بوحدات الجسم)
  var S = joints(P).S, dx = tx - S[0], dy = ty - S[1], d = Math.min(Math.hypot(dx, dy), LEN.ua + LEN.fa - 0.5), a0 = Math.atan2(dy, dx) * 180 / Math.PI, al = Math.acos(Math.max(-1, Math.min(1, (LEN.ua * LEN.ua + d * d - LEN.fa * LEN.fa) / (2 * LEN.ua * d)))) * 180 / Math.PI, ua = a0 + al, E1 = add(S, ua, LEN.ua), o = {}; for (var k in P) o[k] = P[k];
  o.ua1 = ua; o.fa1 = Math.atan2(ty - E1[1], tx - E1[0]) * 180 / Math.PI; return o;
}
function toMouth(P, dx, dy) { var C = joints(P).C; return reachL(0, 0, P, C[0] + 15 + (dx || 0), C[1] + 17 + (dy || 0)); }
var PSITS = { tr: -94, th1: 0, sh1: 88, th2: 6, sh2: 84, ua1: 60, fa1: 0, ua2: 64, fa2: 10, hd: 4 };
// بق من قريب وصباع بيتقرض
function mouthZoom(u, t) {
  var c = Math.sin(t * 9) * 4 * (u < 1.5 ? 1 : 0.2), s = R(-240, -240, 480, 480, SKINB, 0);
  s += ln("M-60 -190 q60 34 120 0", "#c98f6d", 5) + P1("M-150 0 C-100 -78 -40 -84 0 -64 C40 -84 100 -78 150 0 C100 84 -100 84 -150 0 Z", "#cf7a6c", 4) + P1("M-116 0 C-70 -46 70 -46 116 0 C70 " + f(50 + c) + " -70 " + f(50 + c) + " -116 0 Z", "#5d2620", 3);
  for (var i = -3; i < 3; i++) s += R(i * 27, -32 + Math.abs(i + 0.5) * 3, 27, 30, "#fffdf4", 2, 5);
  for (i = -2; i < 2; i++) s += R(i * 26, 18 + c, 26, 20, "#fffdf4", 2, 5);
  s += G(0, 0, 1, finger(0, 118 + c, 0.62, t, { bite: u > 1.0 }));
  return s;
}
// ٠: بيقرض ضوافره قدام التلفزيون والحتة بتطير في بقه
shot(0, CAMS, function (u, d, t) {
  var hy = FY - 168, P = toMouth(PSITS, Math.sin(t * 9) * 0.8, 0), s = living(t);
  s += R(40, 90, 150, 120, "#d8e4e2", 2.6, 4) + ln("M50 200 L90 150 L120 180 L150 140 L182 200", OLIVE, 4) + circle(150, 124, 12, "#e8b64a", false, 2);
  s += R(520, FY - 120, 160, 120, WOOD, 3, 6) + R(500, FY - 330, 190, 200, "#2b2a2a", 3, 10) + R(512, FY - 318, 178, 176, ["#8fb7c9", "#c9b88f", "#a9c98f"][Math.floor(t * 1.5) % 3], 2, 6);
  s += sofa(230, FY) + person(190, hy, MS, P, { who: WHO });
  var k = pop((u - 0.25) / 0.4); s += k > 0 ? line(250, 575, 380, 420, INK, 2.4, ' stroke-dasharray="7 6"') : "";
  s += inset(420, 270, 188, mouthZoom(u, t), (u - 0.25) / 0.4);
  var p = clamp((u - 1.2) / 0.9); if (u > 1.2) { var q = [lerp(462, 420, p), lerp(300, 268, p) - Math.sin(p * 3.14) * 110]; s += halo(q[0], q[1], 50, t) + chip(q[0], q[1], 0.62 - 0.12 * p, u * 260); }
  return s;
});
// ١: بتتهضم ولا بتفضل؟
function miniStom(x, y, s, t, inner) { return G(x, y, s, ln("M-30 -190 C-28 -160 -26 -140 -14 -120", INK, 32) + ln("M-30 -190 C-28 -160 -26 -140 -14 -120", STC, 26) + P1("M-30 -120 C10 -170 120 -150 120 -50 C120 60 20 120 -70 96 C-110 86 -130 70 -140 50 L-116 20 C-90 50 -40 40 -20 0 C0 -40 -20 -80 -30 -120 Z", STC, 4) + P1("M0 -108 C40 -136 98 -110 98 -50 C98 40 10 96 -66 74 C-20 66 14 30 18 -14 C20 -50 6 -80 0 -108 Z", "#f6d3c6", 2.4) + clipD("M0 -108 C40 -136 98 -110 98 -50 C98 40 10 96 -66 74 C-20 66 14 30 18 -14 C20 -50 6 -80 0 -108 Z", '<path d="M-140 ' + f(-20 + 4 * Math.sin(t * 3)) + ' q30 -10 60 0 t60 0 t60 0 t60 0 V140 H-140 Z" fill="' + ACID + '"/>') + inner); }
shot(1, CAMS, function (u, d, t) {
  var s = paper() + halo(320, 230, 140, t) + chip(320, 240, 1.9, Math.sin(t * 2) * 10), k1 = pop((u - 0.3) / 0.4), k2 = pop((u - 1.35) / 0.4), m = clamp((u - 0.7) / 1.3);
  if (k1 > 0) { var bits = op(1 - m, chip(52, 0, 0.7, 20)); for (var i = 0; i < 9; i++) bits += op(m, circle(52 + (hash(i + 5) - 0.6) * 84 * m, 8 + (hash(i + 21) - 0.25) * 62 * m, 4.5, NAILC, false, 1.6)); s += G(475, 650, k1, card(-140, -210, 280, 400) + miniStom(10, 10, 0.92, t, bits)) + tag("بتتهضم؟", 475, 910, (u - 0.5) / 0.4, OLIVE, 30); }
  if (k2 > 0) s += G(165, 650, k2, card(-140, -210, 280, 400) + miniStom(10, 10, 0.92, t, chip(52, 2 + Math.sin(t * 3) * 6, 0.75, 20 + Math.sin(t * 2) * 12))) + tag("بتفضل جواك؟", 165, 910, (u - 1.5) / 0.4, ORANGE, 30);
  s += qMark(320, 440, (u - 0.9) / 0.4, t, 0.8);
  return s;
});
// ٢: الضفر = كيراتين
shot(2, CAMS, function (u, d, t) {
  var s = paper() + finger(215, 560, 1.35, t, {}), z = "";
  for (var r = 0; r < 7; r++) for (var c = -4; c < 4; c++) z += P1("M" + f(c * 66 + (r % 2) * 33 + Math.sin(t * 1.5 + r) * 3) + " " + f(-128 + r * 38) + " q33 -15 66 0 v26 q-33 -13 -66 0 Z", ["#f6e3d3", "#efd3bf", "#fbeedd"][(r + c + 9) % 3], 2.4);
  s += line(230, 520, 380, 380, INK, 2.4, ' stroke-dasharray="7 6"') + circle(230, 520, 22, "none", false, 3) + inset(470, 320, 140, z, (u - 0.5) / 0.4);
  s += tag("طبقات ناشفة", 470, 510, (u - 0.9) / 0.4, OLIVE, 26) + nb("كيراتين", 470, 660, (u - 1.7) / 0.4, 34);
  s += lab(195, 620, 480, 820, "الضفر", ORANGE, ease((u - 0.2) / 0.6), 24);
  return s;
});
// ٣: نفس البروتين في الشعر وحافر الحصان
function horse(x, y, s, t) {
  var h = Math.max(0, Math.sin(t * 5)) * 26, B = "#a56a3f", BD = "#84522f", H = "#3a2f28", g = "";
  function leg(lx, up, col) { return G(lx, -up, 1, P1("M-15 -150 L-11 -70 L-13 -26 L13 -26 L11 -70 L17 -150 Z", col, 3) + P1("M-14 -28 L-20 0 L22 0 L14 -28 Z", H, 3)); }
  g += leg(-78, 0, BD) + leg(76, 0, BD) + leg(-108, 0, B) + leg(106, h, B);
  g += ln("M-128 -226 C-176 -216 -170 -140 -182 -96", INK, 26) + ln("M-128 -226 C-176 -216 -170 -140 -182 -96", H, 20);
  g += P1("M-130 -226 C-110 -262 -30 -244 40 -250 C76 -262 98 -310 116 -350 L122 -376 L136 -356 C160 -350 180 -318 204 -292 C212 -280 202 -264 186 -266 C168 -268 156 -278 146 -276 C146 -240 136 -200 118 -166 C90 -136 -80 -136 -112 -150 C-134 -166 -140 -200 -130 -226 Z", B, 3.4);
  g += P1("M118 -358 C90 -344 72 -300 50 -254 C70 -250 80 -260 88 -276 C98 -300 110 -320 122 -340 Z", H, 2.6) + circle(150, -322, 5, INK, false, 0) + circle(196, -282, 3, INK, false, 0);
  return G(x, y, s, g);
}
shot(3, CAMS, function (u, d, t) {
  var s = paper(), kh = (u - 1.4) / 0.4, z = R(-160, -160, 320, 320, SKINB, 0) + ln("M-160 60 Q0 20 160 60", "#c98f6d", 4);
  z += P1("M-160 -160 H160 V40 Q0 0 -160 40 Z", "#26211f", 0); for (var i = 0; i < 16; i++) z += ln("M" + (-150 + i * 20) + " -160 C" + f(-140 + i * 20 + Math.sin(t * 2 + i) * 8) + " -80 " + (-160 + i * 20) + " -40 " + f(-150 + i * 20 + Math.sin(t * 2 + i) * 12) + " " + (50 + (i % 3) * 14), i % 2 ? "#5a504a" : "#3a322e", 7);
  s += inset(170, 280, 145, z, (u - 0.2) / 0.4) + tag("شعرك", 170, 470, (u - 0.6) / 0.4, OLIVE, 32);
  s += R(-600, 900, 1840, 600, "#dcc79c", 0) + line(-600, 900, 1240, 900, INK, 3) + pbub(340, 900, kh, horse(0, 0, 1.12, t)) + (u > 1.8 ? lab(462, 886 - Math.max(0, Math.sin(t * 5)) * 29, 530, 975, "حافر", ORANGE, ease((u - 1.8) / 0.5), 26) : "");
  s += nb("كيراتين", 470, 280, (u - 0.9) / 0.4, 34) + arrow(380, 280, 325, 280, INK, 4, ease((u - 1.1) / 0.4)) + arrow(470, 330, 470, 450, INK, 4, ease((u - 1.9) / 0.4));
  return s;
});
// ٤: من البق للمعدة
shot(4, CAMS, function (u, d, t) {
  var p = hb(u, d, 0.12, 0.85) * pST, q = along(JOUR, p), k = hb(u, d, 0.0, 0.25), z = lerp(1.0, 2.5, k), cx = lerp(320, 322, k), cy = lerp(522, Math.max(230, q[1] + 10), k);
  var s = paper() + view(cx, cy, z, bodyG(t, { open: 1 - clamp((u - 0.5) / 0.4), acid: 1 }) + chipJ(p, z, t, 58));
  var e = proj([321, 270], cx, cy, z), m = proj([385, 385], cx, cy, z);
  if (u > 0.35 * d) s += lab(e[0], e[1], 120, e[1] - 90, "المريء", BLUE, hb(u, d, 0.36, 0.5), 26);
  if (u > 0.62 * d) s += lab(m[0], m[1], 530, m[1] + 170, "المعدة", ORANGE, hb(u, d, 0.62, 0.76), 26);
  return s + nb("ثواني!", 320, 960, (u - 0.8 * d) / 0.4, 30);
});
// ٥–٦: جوه المعدة (قطاع كبير)
function bigStom(t, o) {
  var D = "M250 210 C300 120 560 130 570 390 C580 660 400 850 170 800 C110 786 70 760 40 730 L78 640 C130 690 230 660 270 560 C310 450 250 330 215 210 Z", I = "M282 240 C340 170 524 180 532 390 C540 620 380 806 180 762 C140 752 112 740 92 724 C170 742 270 700 308 580 C344 460 312 330 282 240 Z", s = paper();
  s += '<path d="M205 -80 C206 40 200 130 232 216" stroke="' + INK + '" stroke-width="82" fill="none"/><path d="M205 -80 C206 40 200 130 232 216" stroke="' + STC + '" stroke-width="75" fill="none"/><path d="M205 -80 C206 40 205 140 250 230" stroke="#f6d3c6" stroke-width="34" fill="none"/>';
  s = s + ln("M66 690 C20 660 -10 620 -40 560", INK, 106) + ln("M66 690 C20 660 -10 620 -40 560", GUTC, 97) + P1(D, STC, 5) + ln("M204 60 C206 130 212 180 256 262", STC, 75) + '<path d="' + D + '" fill="url(#hatch)" opacity=".55"/>' + P1(I, "#f6d3c6", 3.4);
  s += '<path d="M205 -80 C206 40 206 140 246 226 C262 254 290 280 330 320" stroke="#f6d3c6" stroke-width="34" fill="none"/>';
  var folds = ln("M500 260 C480 300 514 330 496 380 C486 430 516 460 494 510 M456 220 C440 250 460 270 452 300", "#cf8f80", 5, ' opacity=".7"');
  var y0 = 430, w = "M0 " + f(y0 + 5 * Math.sin(t * 2.4)); for (var i = 0; i < 9; i++) w += " q40 " + f((i % 2 ? 1 : -1) * (12 + 4 * Math.sin(t * 3))) + " 80 0";
  var liq = '<path d="' + w + ' V900 H0 Z" fill="' + ACID + '" opacity=".88"/>' + ln(w, "#a8a13e", 4);
  for (i = 0; i < 16; i++) { var p = (t * 0.4 + hash(i)) % 1; liq += op(1 - p * 0.5, circle(150 + hash(i + 7) * 370, 800 - p * 370, 5 + hash(i + 3) * 9, "#f3f0b4", false, 2)); }
  return s + clipD(I, folds + liq + (o.inner || ""));
}
function meat(x, y, k, t) { var s = "", r = 1 - k; s += r > 0.03 ? G(x, y, 0.35 + r * 0.8, P1("M-70 10 C-84 -30 -40 -62 6 -54 C52 -58 86 -22 72 16 C60 52 -48 56 -70 10 Z", "#a9503c", 4) + ln("M-44 -10 C-20 -30 20 -34 48 -16 M-40 14 C-10 0 24 0 50 12", "#e8b09a", 6) + circle(-30, 24, 9, "#f4e6d2", false, 2), Math.sin(t * 2) * 8) : ""; for (var i = 0; i < 16; i++) { var a = i * 2.4, R0 = (40 + hash(i) * 95) * k; s += op(k, circle(x + Math.cos(a) * R0, y + Math.sin(a + t * 0.4) * R0 * 0.8, 9 - 4 * hash(i + 2), "#b8604a", false, 2)); } return s; }
shot(5, CAMS, function (u, d, t) {
  var k = hb(u, d, 0.42, 0.95), s = bigStom(t, { inner: meat(425, 590, k, t) + chip(300, 690, 0.6, Math.sin(t * 2) * 20) });
  s += lab(370, 480, 100, 440, "حمض", ORANGE, hb(u, d, 0.15, 0.35), 28) + lab(425, 590, 440, 925, "اللحمة بتتفكك", BLUE, hb(u, d, 0.5, 0.7), 26);
  return s;
});
shot(6, CAMS, function (u, d, t) {
  var b = Math.sin(t * 3) * 12, i2 = halo(400, 590, 130, t) + chip(400, 600 + b, 1.75, Math.sin(t * 1.8) * 14);
  for (var i = 0; i < 6; i++) { var p = (t * 0.9 + i / 6) % 1, a = i * 1.05; i2 += op(1 - p, circle(400 + Math.cos(a) * (120 - 30 * Math.sin(p * 3.1)), 600 + Math.sin(a) * (90 - 24 * Math.sin(p * 3.1)), 9, "#f3f0b4", false, 2.4)); }
  return bigStom(t, { inner: i2 }) + check(530, 480, (u - 1.0) / 0.4) + tag("ولا كأن حاجة حصلت!", 320, 930, (u - 1.2) / 0.4, ORANGE, 32);
});
// ٧–٨: خيوط الكيراتين تحت الميكروسكوب
function keratin(t, kb, o) {
  o = o || {}; var s = "", X = [170, 320, 470];
  X.forEach(function (x, j) { var A = [], B = []; for (var y = 100; y <= 900; y += 10) { var a = y * 0.052 + j * 1.3 + t * 0.5; A.push([x + Math.sin(a) * 34, y]); B.push([x - Math.sin(a) * 34, y]); }
    [[B, "#cf9f7a"], [A, "#e7c19a"]].forEach(function (q) { s += ln(poly(q[0]), INK, 21) + ln(poly(q[0]), q[1], 15); });
    for (var i = 0; i < A.length - 1; i++) { var c = Math.cos((100 + i * 10) * 0.052 + j * 1.3 + t * 0.5); if (c < -0.25) s += ln(poly([B[i], B[i + 1]]), "#cf9f7a", 15); } });
  var n = 0; for (var g = 0; g < 2; g++) for (var r = 0; r < 5; r++) { var yy = 180 + r * 155 + g * 60, x0 = X[g] + 28, x1 = X[g + 1] - 28, kk = clamp(kb * 10 - n++); if (kk > 0) { s += line(x0, yy, x1, yy, INK, 13) + line(x0, yy, x1, yy, "#f0c419", 7) + pbub(x0 + 26, yy, kk, circle(0, 0, 17, "#f0c419", false, 3) + T("S", 0, 8, 22, INK, 900)) + pbub(x1 - 26, yy, kk, circle(0, 0, 17, "#f0c419", false, 3) + T("S", 0, 8, 22, INK, 900)); } }
  return s;
}
shot(7, CAMS, function (u, d, t) {
  var s = paper() + keratin(t, hb(u, d, 0.55, 0.85)) + tag("خيوط كيراتين", 320, 70, (u - 0.2 * d) / 0.4, OLIVE, 30) + nb("روابط كبريت", 320, 965, (u - 0.72 * d) / 0.4, 30);
  return s;
});
shot(8, CAMS, function (u, d, t) {
  var at_ = Math.abs(Math.sin(t * 4)), ex = 400 + 16 * at_, sc = "", op1 = 14 + 16 * at_;
  // إنزيم على شكل مقص بيحاول يقص
  function blade(a) { return G(0, 0, 1, P1("M-150 -10 L0 -14 L14 0 L0 14 L-130 12 Z", "#c3cdd2", 3.6) + ln("M10 0 L70 0", INK, 20) + ln("M10 0 L70 0", BLUE, 13) + '<circle cx="104" cy="0" r="34" fill="none" stroke="' + INK + '" stroke-width="20"/><circle cx="104" cy="0" r="34" fill="none" stroke="' + BLUE + '" stroke-width="13"/>', a); }
  var s = paper() + op(0.95, keratin(t * 0.4, 1)) + G(ex + 60, 490, 1.15, blade(op1) + blade(-op1) + circle(0, 0, 10, INK, false, 0));
  for (var i = 0; i < 4; i++) { var a = i * 1.57 + 0.6; s += op(1 - at_, ln("M" + f(260 + Math.cos(a) * 26) + " " + f(490 + Math.sin(a) * 26) + " L" + f(260 + Math.cos(a) * 54) + " " + f(490 + Math.sin(a) * 54), ORANGE, 6)); }
  return s + tag("الإنزيم اللي يفكها", 320, 80, (u - 0.2) / 0.4, BLUE, 30) + crossMark(470, 490, 2.2, (u - 1.0) / 0.35) + tag("مش عندك!", 320, 965, (u - 1.3) / 0.4, ORANGE, 38);
});
// ٩: على الأمعاء الدقيقة
shot(9, CAMS, function (u, d, t) {
  var p = lerp(pST, lerp(pSI, pCO, 0.72), hb(u, d, 0.05, 0.98)), z = 3.3, cx = 322, cy = 436, s = paper() + view(cx, cy, z, bodyG(t, { glow: u > d * 0.35 ? "gut" : 0 }) + chipJ(p, z, t, 62));
  var a = proj([362, 489], cx, cy, z);
  return s + lab(a[0], a[1], 480, 960, "الأمعاء الدقيقة", OLIVE, hb(u, d, 0.4, 0.6), 28);
});
// ١٠: جوه الأمعاء: الأكل بيتمتص والضفر نايم
shot(10, CAMS, function (u, d, t) {
  var s = R(-600, -600, 1840, 2200, "#d98a7c", 0) + '<rect x="-600" y="-600" width="1840" height="2200" fill="url(#hatch)" opacity=".5"/>' + R(-600, 330, 1840, 400, "#f9e3d6", 0), i;
  s += ln("M-20 150 H700 M-20 910 H700", INK, 26) + ln("M-20 150 H700 M-20 910 H700", "#b8483e", 19) + flow([[-20, 150], [700, 150]], t, 9, "#e8756a", 0.12, 7) + flow([[-20, 910], [700, 910]], t, 9, "#e8756a", 0.12, 7);
  for (i = -1; i < 10; i++) { var x = i * 76 + 10, w = Math.sin(t * 2 + i) * 8; s += P1("M" + (x - 32) + " 318 C" + (x - 30) + " 380 " + f(x - 26 + w) + " 430 " + f(x + w) + " 432 C" + f(x + 26 + w) + " 430 " + (x + 30) + " 380 " + (x + 32) + " 318 Z", GUTC, 3) + P1("M" + (x - 32) + " 742 C" + (x - 30) + " 680 " + f(x - 26 - w) + " 630 " + f(x - w) + " 628 C" + f(x + 26 - w) + " 630 " + (x + 30) + " 680 " + (x + 32) + " 742 Z", GUTC, 3); s += ln("M" + x + " 322 L" + f(x + w * 0.8) + " 412 M" + x + " 738 L" + f(x - w * 0.8) + " 648", "#b8483e", 5, ' opacity=".6"'); }
  s += R(-600, 296, 1840, 26, GUTC, 0) + R(-600, 738, 1840, 26, GUTC, 0);
  for (i = 0; i < 26; i++) { var p = (t * 0.32 + hash(i)) % 1, up = i % 2 ? 1 : -1, xx = hash(i + 40) * 640, yy = 530 + up * (20 + p * 350); s += op(p > 0.9 ? (1 - p) * 10 : 1, circle(xx, yy, 9 - p * 3, ["#e0a03a", "#8fae4a", "#c86a4a"][i % 3], false, 2.2)); }
  var cx = lerp(120, 480, clamp(u / d)); s += halo(cx, 530, 120, t) + chip(cx, 536 + Math.sin(t * 2) * 6, 1.45, -8 + Math.sin(t * 1.5) * 5) + zzz(cx + 60, 480, t, ease((u - 1.8) / 0.5));
  if (u > 0.5 * d) s += pbub(240, 850, (u - 0.62 * d) / 0.4, line(0, 0, 0, 130, INK, 9) + card(-138, -72, 276, 84, "#f8f2e4") + T("محطة الامتصاص", 0, -20, 29, BLUE, 800));
  s += tag("الأكل بيتمتص", 320, 235, (u - 0.5) / 0.4, OLIVE, 30);
  return s;
});
// ١١: القولون والخروج
shot(11, CAMS, function (u, d, t) {
  var p = lerp(pCO, 1, hb(u, d, 0.0, 0.8)), z = 3.0, cx = 322, cy = 470, s = paper() + view(cx, cy, z, bodyG(t, { glow: "col" }) + chipJ(p, z, t, 60)), n = 1 + Math.min(2, Math.floor(clamp(u / (0.45 * d)) * 2.99));
  s += G(110, 150, 1, card(-80, -90, 160, 180) + R(-80, -90, 160, 46, "#b8483e", 2.6, 14) + T("يوم", 0, -56, 30, "#fff", 800) + T(ar(n), 0, 62, 92, INK, 900));
  s += lab(proj([387, 455], cx, cy, z)[0], proj([387, 455], cx, cy, z)[1], 530, 200, "القولون", BLUE, hb(u, d, 0.15, 0.3), 28);
  s += op(hb(u, d, 0.78, 0.9), arrow(314, 830, 314, 930, ORANGE, 9, hb(u, d, 0.78, 0.95))) + tag("مع الفضلات", 480, 960, (u - 0.7 * d) / 0.4, OLIVE, 30);
  return s;
});
// ١٢: غالبًا مفيش مشكلة
shot(12, CAMS, function (u, d, t) {
  var P = lerpPose2(POSE.STAND, { tr: -90, th1: 93, sh1: 90, th2: 86, sh2: 90, ua1: 40, fa1: -62, ua2: 96, fa2: 92, hd: -3 }, ease((u - 1.0) / 0.6)), s = living(t);
  s += R(420, 150, 170, 210, "#cfe3ea", 3, 4) + line(505, 150, 505, 360, INK, 3) + line(420, 255, 590, 255, INK, 3) + R(406, 360, 198, 16, "#f3ead6", 2.4);
  s += person(220, FY - 316, 3.45, P, { who: WHO });
  s += check(480, 500, (u - 1.8) / 0.4) + tag("غالبًا مفيش مشكلة", 455, 620, (u - 2.0) / 0.4, OLIVE, 27);
  s += pbub(480, 780, (u - 0.4) / 0.4, card(-90, -62, 180, 124) + chip(0, 10, 0.85, Math.sin(t * 2) * 8));
  return s;
});
function lerpPose2(A, B, k) { var o = {}; for (var j in A) o[j] = lerp(A[j], B[j], clamp(k)); return o; }
// ١٣: المشكلة في اللي تحته
shot(13, CAMS, function (u, d, t) {
  var k = hb(u, d, 0.45, 0.75), mx = lerp(540, 330, k), my = lerp(820, 330, k), s = paper() + finger(320, 540, 1.7, t, {}), z = R(-200, -200, 400, 400, "#e9b596", 0) + P1("M-200 -200 H200 V-60 C80 -96 -80 -96 -200 -60 Z", NAILW, 5);
  for (var i = 0; i < 12; i++) z += germ(-120 + (i % 4) * 80, -30 + Math.floor(i / 4) * 62, 0.95, t, i);
  s += crossMark(320, 600, 1.8, u < 0.6 * d ? (u - 0.25 * d) / 0.35 : 0);
  s += line(mx + 100, my + 100, mx + 230, my + 260, INK, 40) + line(mx + 100, my + 100, mx + 230, my + 260, WOOD, 31) + inset(mx, my, 152, z, 1) + '<circle cx="' + f(mx) + '" cy="' + f(my) + '" r="152" fill="none" stroke="' + INK + '" stroke-width="20"/><circle cx="' + f(mx) + '" cy="' + f(my) + '" r="152" fill="none" stroke="#c9b27a" stroke-width="13"/>';
  return s + tag("تحت الضفر!", 180, 940, (u - 0.75 * d) / 0.4, ORANGE, 34);
});
// ١٤: قطاع جنبي في طرف الصباع
shot(14, CAMS, function (u, d, t) {
  var s = paper(), sk = "M-80 380 C120 372 300 380 420 420 C540 450 600 520 590 610 C580 720 440 790 260 800 L-80 806 Z";
  s += P1(sk, SKINB, 4.5) + '<path d="' + sk + '" fill="url(#hatch)" opacity=".35"/>' + P1("M-80 560 C60 540 200 560 300 590 C360 612 360 660 300 676 C200 700 60 700 -80 696 Z", "#f1e9d4", 3.4);
  s += '<path d="M-80 366 C120 352 330 356 470 420 L430 432 C320 390 120 388 -80 396 Z" fill="' + NAILP + '"/>';
  s += '<ellipse cx="500" cy="440" rx="120" ry="60" fill="url(#glowO)" opacity="' + f(0.6 + 0.2 * Math.sin(t * 4)) + '"/>' + P1("M-80 326 C140 306 420 320 620 420 L612 440 C420 352 140 344 -80 362 Z", NAILC, 4.5) + ln("M-60 340 C140 324 380 334 560 404", "#fff", 5, ' opacity=".8"');
  var Q = [[455, 402], [500, 428], [545, 442], [478, 446], [528, 474], [572, 470], [560, 508], [588, 452]]; Q.forEach(function (q, i) { var k = pop((u - 1.0 - i * 0.12) / 0.3); if (k > 0) s += germ(q[0], q[1], 0.52 * k, t, i); });
  s += lab(180, 328, 120, 190, "الضفر", BLUE, ease((u - 0.2) / 0.5), 28) + lab(505, 440, 460, 230, "المكان الضيق", ORANGE, ease((u - 0.6) / 0.5), 28) + lab(200, 640, 150, 900, "عضم الصباع", OLIVE, ease((u - 0.4) / 0.5), 24) + tag("بكتيريا مستخبية", 440, 800, (u - 1.9) / 0.4, ORANGE, 29);
  return s;
});
// ١٥–١٦: الدراسة
function crowd(x, y, w, n, k, col, sc) { var s = ""; for (var i = 0; i < 100; i++) { var on = i < n * k; s += personIcon(x + (i % 10) * w, y + Math.floor(i / 10) * w * 1.28, sc, on ? col : "#d8d1c0"); } return s; }
function personIcon(x, y, s, col) { return G(x, y, s, circle(0, -44, 14, col, false, 2.4) + P1("M-20 0 L-16 -26 C-14 -32 14 -32 16 -26 L20 0 Z", col, 2.4)); }
shot(15, CAMS, function (u, d, t) {
  var k = hb(u, d, 0.55, 0.82), s = paper() + nb("دراسة على ناس بتقرض ضوافرها", 320, 70, (u - 0.1) / 0.4, 23);
  s += crowd(110, 352, 47, 76, k, ORANGE, 0.8 * pop((u - 0.3) / 0.4));
  s += pbub(150, 215, (u - 0.32 * d) / 0.4, dropS(0, 12, 2.5, "#cfe6ee") + germ(-10, 22, 0.55, t, 1) + germ(16, 44, 0.5, t, 3) + germ(14, 4, 0.42, t, 5)) + tag("بكتيريا في اللعاب", 420, 215, (u - 0.38 * d) / 0.4, BLUE, 29);
  if (k > 0) s += T(ar(Math.round(76 * k)) + "٪", 320, 1000, 82, ORANGE, 900);
  return s;
});
shot(16, CAMS, function (u, d, t) {
  var k = hb(u, d, 0.35, 0.8), s = paper() + line(320, 180, 320, 900, INK, 3, ' stroke-dasharray="9 9"');
  s += tag("بيقرضوا", 480, 215, 1, ORANGE, 32) + tag("مش بيقرضوا", 160, 215, (u - 0.2) / 0.4, OLIVE, 32) + crowd(362, 340, 27, 76, 1, ORANGE, 0.5) + crowd(40, 340, 27, 26, k, OLIVE, 0.5 * pop((u - 0.2) / 0.4));
  s += T("٧٦٪", 484, 800, 76, ORANGE, 900) + (k > 0 ? T("~" + ar(Math.round(26 * k)) + "٪", 160, 800, 76, OLIVE, 900) : "") + tag("حوالي الربع بس", 160, 890, (u - 0.6 * d) / 0.4, OLIVE, 28);
  s += germ(420, 140, 0.8, t, 1) + germ(490, 120, 0.8, t, 2) + germ(560, 145, 0.8, t, 4) + germ(160, 130, 0.8, t, 5);
  return s;
});
// ١٧: بويضات الدبابيس
shot(17, CAMS, function (u, d, t) {
  var z = 1.42, cx = 320, cy = 355, s = paper() + view(cx, cy, z, bodyG(t, { open: u < d * 0.4 ? 0.7 : 0, glow: u > d * 0.5 ? "gut" : 0 }) + (function () { var g = ""; for (var i = 0; i < 6; i++) { var p = clamp((u - 0.3 - i * 0.16) / (d * 0.48)) * lerp(pSI, pCO, 0.6), q = along(JOUR, p); if (p > 0 && p < lerp(pSI, pCO, 0.59)) g += egg(q[0], q[1], 0.42, i * 50 + t * 60); } return g; })());
  var e = "", w = ""; for (var i = 0; i < 6; i++) e += egg(-55 + (i % 3) * 55, -26 + Math.floor(i / 3) * 56, 1.25, i * 37 + Math.sin(t * 2 + i) * 10);
  for (i = 0; i < 4; i++) w += worm(-10 + (i % 2) * 20, -70 + i * 46, 0.95, t, i);
  s += inset(112, 210, 100, R(-150, -150, 300, 300, "#e9c9b0", 0) + e, (u - 0.6) / 0.4) + tag("بويضات", 112, 350, (u - 0.9) / 0.4, OLIVE, 26);
  var gq = proj([345, 482], cx, cy, z); if (u > 0.45 * d) s += line(gq[0], gq[1], 530, 800, INK, 2.6, ' stroke-dasharray="8 7"');
  s += inset(518, 800, 104, R(-150, -150, 300, 300, "#f3c9bd", 0) + w, (u - 0.45 * d) / 0.4) + tag("ديدان الدبابيس", 478, 950, (u - 0.5 * d) / 0.4, ORANGE, 26);
  s += pbub(108, 820, (u - 0.8 * d) / 0.4, circle(0, 0, 92, "#2e3a55", false, 4) + '<path d="M22 -52 A44 44 0 1 0 46 26 A36 36 0 0 1 22 -52 Z" fill="#f3dc8c" stroke="' + INK + '" stroke-width="2.6"/>' + star(48, -24, 9, "#fff", t * 20) + star(-52, -30, 7, "#fff", 10)) + tag("هرش بالليل", 122, 950, (u - 0.84 * d) / 0.4, ORANGE, 26);
  return s;
});
// ١٨: التهاب الجلد
shot(18, CAMS, function (u, d, t) {
  var k = hb(u, d, 0.35, 0.95), j = 1 + 0.02 * k * Math.sin(t * 6), s = paper(), i;
  s += '<circle cx="320" cy="500" r="' + f(330 + 14 * Math.sin(t * 6)) + '" fill="url(#glowO)" opacity="' + f(k * 0.8) + '"/>' + finger(320, 520, 1.75 * j, t, { bite: 1, swell: k });
  for (i = 0; i < 6; i++) s += op(k * (0.5 + 0.5 * Math.sin(t * 6)), ln("M" + f(320 + Math.cos(-0.35 - i * 0.49) * 262) + " " + f(500 + Math.sin(-0.35 - i * 0.49) * 290) + " L" + f(320 + Math.cos(-0.35 - i * 0.49) * 300) + " " + f(500 + Math.sin(-0.35 - i * 0.49) * 330), RED, 9));
  return s + lab(424, 610, 530, 800, "جرح", RED, hb(u, d, 0.3, 0.5), 30) + tag("التهاب وورم", 180, 940, (u - 0.7 * d) / 0.4, ORANGE, 34);
});
// ١٩: إمتى تروح للدكتور
shot(19, CAMS, function (u, d, t) {
  var s = R(-600, -600, 1840, 1500, "#dfe8e4", 0) + '<rect x="-600" y="-600" width="1840" height="1500" fill="url(#grid)" opacity=".7"/>' + R(-600, FY, 1840, 700, "#c9cfc8", 0) + line(-600, FY, 1240, FY, INK, 3);
  var ache = { tr: -72 + Math.sin(t * 5) * 1.5, th1: 84, sh1: 98, th2: 96, sh2: 92, ua1: 92, fa1: -6, ua2: 76, fa2: 4, hd: 16 }, doc = hb(u, d, 0.6, 0.78), w0; ache = reachL(0, 0, ache, 21, -26); w0 = joints(ache); var a2 = reachL(0, 0, ache, 24, -18); ache.ua2 = a2.ua1; ache.fa2 = a2.fa1;
  s += person(200, FY - 226, 2.48, ache, { who: WHO, pale: 1 });
  s += '<ellipse cx="240" cy="628" rx="62" ry="54" fill="url(#glowO)" opacity="' + f(0.8 + 0.2 * Math.sin(t * 7)) + '"/>';
  s += person(lerp(860, 500, doc), FY - 226, 2.48, { tr: -88, th1: 90, sh1: 90, th2: 86, sh2: 90, ua1: 52, fa1: 6, ua2: 80, fa2: 60, hd: 6 }, { who: "dr3", coat: 1, flip: 1 });
  function ic(i, k, txt, inner) { return pbub(490 - i * 170, 300, k, card(-78, -84, 156, 172) + inner + T(txt, 0, 64, 25, INK, 800)); }
  s += pbub(320, 78, (u - 0.1 * d) / 0.4, card(-250, -64, 500, 156) + chip(130, 6, 1.3, 0) + T("حتة كبيرة", 130, 70, 27, INK, 800) + G(-120, 0, 1, P1("M-90 -8 C-90 -42 60 -52 96 -18 C104 -8 104 -2 96 6 C60 34 -90 26 -90 -8 Z", "#d5487a", 4) + ln("M-66 -20 C-30 -32 30 -32 62 -20", "#fff", 5, ' opacity=".7"')) + T("ضفر صناعي", -120, 70, 27, INK, 800));
  s += ic(0, (u - 0.36 * d) / 0.4, "وجع شديد", G(0, -20, 1.5, P1("M4 -34 L-20 6 L-2 6 L-8 34 L20 -8 L2 -8 Z", ORANGE, 2.4), Math.sin(t * 8) * 6));
  s += ic(1, (u - 0.47 * d) / 0.4, "ترجيع", G(0, -26, 1, circle(0, 0, 32, "#cbd68a", false, 3) + ln("M-16 -10 l10 6 l-10 5 M16 -10 l-10 6 l10 5", INK, 3.4) + E(0, 14, 10, 8, "#7a3a33", 2.4) + ln("M0 16 V" + f(42 + 4 * Math.sin(t * 8)), "#8fae4a", 12)));
  s += ic(2, (u - 0.55 * d) / 0.4, "صعوبة بلع", G(0, -26, 1, P1("M-30 -40 C-14 -20 -14 20 -26 42 L26 42 C14 20 14 -20 30 -40 Z", GUTC, 3) + chip(0, 0 + Math.sin(t * 7) * 2, 0.42, 80)));
  s += tag("للدكتور فورًا!", 330, 975, (u - 0.78 * d) / 0.4, RED, 38);
  return s;
});
// ٢٠: نيوزيلندا
function nz(s) { return G(0, 0, s, P1("M36 -150 C44 -132 50 -112 62 -98 C70 -84 92 -78 112 -80 C108 -62 94 -56 88 -40 C82 -16 66 4 52 14 C44 8 46 -8 38 -14 C26 -14 14 -22 14 -34 C30 -38 40 -56 42 -76 C46 -96 34 -124 24 -146 Z", OLIVE, 3.4) + P1("M34 22 C42 34 34 48 22 62 C8 80 -4 88 -12 108 C-24 128 -46 146 -74 142 C-92 138 -96 124 -84 112 C-58 92 -30 72 -8 46 C4 30 18 18 34 22 Z", OLIVE, 3.4) + ln("M20 38 C-4 74 -36 98 -66 124", "#f4efe0", 5, ' stroke-dasharray="5 7"')); }
shot(20, CAMS, function (u, d, t) {
  var s = R(-600, -600, 1840, 2200, "#cfdfe4", 0) + '<rect x="-600" y="-600" width="1840" height="2200" fill="url(#grid)" opacity=".5"/>', k = ease((u - 0.3) / 0.8);
  s += globe(lerp(320, 170, k), lerp(480, 230, k), lerp(230, 130, k), t * 4) + (k > 0.2 ? line(lerp(320, 230, k), lerp(480, 320, k), 300, 470, INK, 2.6, ' stroke-dasharray="8 7"') : "");
  if (k > 0.2) s += inset(370, 610, 250, R(-300, -300, 600, 600, "#8fbccb", 0) + ln("M-220 -120 q20 -12 40 0 t40 0 M120 90 q20 -12 40 0 t40 0 M-190 40 q20 -12 40 0 t40 0", "#d6e9ee", 5) + nz(1.35), (u - 0.5) / 0.4);
  var b = Math.abs(Math.sin(t * 4)) * 14; s += pbub(425, 560 - b, (u - 1.0) / 0.4, P1("M0 0 C-14 -30 -34 -44 -34 -70 A34 34 0 0 1 34 -70 C34 -44 14 -30 0 0 Z", RED, 3.4) + circle(0, -70, 13, "#fff", false, 2.4));
  return s + nb("نيوزيلندا", 370, 935, (u - 1.1) / 0.4, 36);
});
// طفل من قدام: a عمره (0 صغير، 1 كبير)، mouthHand 0..1 صباعه في بقه
function kid(x, y, h, t, o) {
  var a = o.a || 0, hr = lerp(0.135, 0.075, a), H = h, r = H * hr, neck = -H + r * 2.05, hip = -H * lerp(0.36, 0.48, a), sw = H * lerp(0.115, 0.1, a), g = "", c = o.col || "#d98a4a", hc = o.hair || "#4a3020", lw = H * lerp(0.075, 0.062, a), aw = H * 0.05, k = o.mh || 0, w = 3;
  [-1, 1].forEach(function (m) { g += ln("M" + f(m * sw * 0.5) + " " + f(hip) + " V" + f(-H * 0.03), INK, lw + 6) + ln("M" + f(m * sw * 0.5) + " " + f(hip) + " V" + f(-H * 0.03), o.pants || "#50647c", lw) + E(m * sw * 0.62, -H * 0.012, lw * 0.75, H * 0.022, "#f4efe0", 2.6); });
  var sy = neck + H * 0.05; g += ln("M" + f(-sw) + " " + f(sy) + " L" + f(-sw * 1.35) + " " + f(hip + H * 0.02), INK, aw + 6) + ln("M" + f(-sw) + " " + f(sy) + " L" + f(-sw * 1.35) + " " + f(hip + H * 0.02), SKINB, aw) + ln("M" + f(-sw) + " " + f(sy) + " L" + f(-sw * 1.16) + " " + f(lerp(sy, hip, 0.45)), c, aw + 3);
  g += R(-r * 0.25, neck - r * 0.2, r * 0.5, r * 0.5, SKINB, w) + P1("M" + f(-sw) + " " + f(neck + H * 0.05) + " C" + f(-sw * 0.95) + " " + f(neck + H * 0.01) + " " + f(-sw * 0.6) + " " + f(neck) + " " + f(-sw * 0.3) + " " + f(neck - 2) + " H" + f(sw * 0.3) + " C" + f(sw * 0.6) + " " + f(neck) + " " + f(sw * 0.95) + " " + f(neck + H * 0.01) + " " + f(sw) + " " + f(neck + H * 0.05) + " L" + f(sw * 1.02) + " " + f(hip + 6) + " H" + f(-sw * 1.02) + " Z", c, w + 0.4) + '<path d="M' + f(-sw) + ' ' + f(neck + H * 0.05) + ' H' + f(sw) + ' V' + f(hip + 4) + ' H' + f(-sw) + ' Z" fill="url(#hatch)" opacity=".5"/>';
  var hy = -H + r; g += circle(-r, hy + r * 0.1, r * 0.2, SKINB, false, 2.4) + circle(r, hy + r * 0.1, r * 0.2, SKINB, false, 2.4) + E(0, hy, r, r * 1.05, SKINB, w);
  g += P1("M" + f(-r * 1.05) + " " + f(hy) + " C" + f(-r * 1.3) + " " + f(hy - r * 1.5) + " " + f(r * 1.3) + " " + f(hy - r * 1.5) + " " + f(r * 1.05) + " " + f(hy) + " C" + f(r * 0.7) + " " + f(hy - r * 0.6) + " " + f(-r * 0.2) + " " + f(hy - r * 0.4) + " " + f(-r * 1.05) + " " + f(hy) + " Z", hc, w);
  if (o.girl) g = P1("M" + f(-r * 1.15) + " " + f(hy - r * 0.3) + " C" + f(-r * 1.6) + " " + f(hy + r) + " " + f(-r * 1.2) + " " + f(hy + r * 1.8) + " " + f(-r * 0.7) + " " + f(hy + r * 1.7) + " H" + f(r * 0.7) + " C" + f(r * 1.2) + " " + f(hy + r * 1.8) + " " + f(r * 1.6) + " " + f(hy + r) + " " + f(r * 1.15) + " " + f(hy - r * 0.3) + " Z", hc, w) + g;
  g += circle(-r * 0.38, hy + r * 0.08, r * 0.11, INK, false, 0) + circle(r * 0.38, hy + r * 0.08, r * 0.11, INK, false, 0) + ln("M" + f(-r * 0.28) + " " + f(hy + r * 0.5) + " q" + f(r * 0.28) + " " + f(r * 0.22) + " " + f(r * 0.56) + " 0", "#9a4a40", 3);
  var hx = lerp(sw * 1.35, r * 0.12, k), hyy = lerp(hip + H * 0.02, hy + r * 0.72 + Math.sin(t * 8) * 1.5 * k, k), ex = lerp(sw * 1.15, sw * 1.75, k), ey = lerp((sy + hip) / 2, sy + H * 0.12, k), dA = "M" + f(sw * 0.95) + " " + f(sy) + " L" + f(ex) + " " + f(ey) + " L" + f(hx) + " " + f(hyy);
  g += ln(dA, INK, aw + 6) + ln(dA, SKINB, aw) + circle(hx, hyy, aw * 0.62, SKINB, false, 0) + ln("M" + f(sw * 0.95) + " " + f(sy) + " L" + f(lerp(sw * 0.95, ex, 0.45)) + " " + f(lerp(sy, ey, 0.45)), c, aw + 3);
  return G(x, y, 1, g);
}
// ٢١: ألف طفل بيكبروا
shot(21, CAMS, function (u, d, t) {
  var s = paper() + R(-600, 800, 1840, 800, "#dcc79c", 0) + line(-600, 800, 1240, 800, INK, 3), A = [[545, 230, 0, "٥ سنين"], [385, 340, 0.45, "١٣ سنة"], [190, 480, 1, "٣٢ سنة"]];
  A.forEach(function (q, i) { var k = pop((u - 0.3 - i * 0.6) / 0.4); if (k > 0) s += G(q[0], 800, k, kid(0, 0, q[1] * (1 + 0.006 * Math.sin(t * 4 + i)), t, { a: q[2], mh: i < 1 ? 1 : 0, col: "#d98a4a" })) + tag(q[3], q[0], 870, (u - 0.5 - i * 0.6) / 0.4, BLUE, 26); });
  s += arrow(580, 945, 90, 945, ORANGE, 8, hb(u, d, 0.15, 0.85));
  s += nb("حوالي " + ar(Math.max(10, Math.round(100 * hb(u, d, 0.05, 0.5)) * 10)) + " طفل", 400, 130, (u - 0.1) / 0.4, 34);
  return s;
});
// ٢٢: اختبار الجلد
function forearm(x, y, n, t, k, sw) {
  var g = P1("M-78 330 C-84 180 -70 40 -52 -90 L52 -90 C70 40 84 180 78 330 Z", SKINB, 4) + '<path d="M30 -90 C52 40 58 180 54 330 L78 330 C84 180 70 40 52 -90 Z" fill="#d99a78" opacity=".35"/>';
  g += P1("M-54 -86 C-66 -120 -64 -160 -54 -190 L54 -190 C64 -160 66 -120 54 -86 Z", SKINB, 4); [-42, -14, 14, 42].forEach(function (fx, i) { var L_ = [64, 84, 78, 54][i]; g += R(fx - 13, -190 - L_, 26, L_ + 16, SKINB, 3.4, 13); }); g += R(-52, -192, 104, 26, SKINB, 0) + P1("M52 -120 C84 -136 96 -168 92 -190 C80 -198 68 -188 62 -170 Z", SKINB, 3.4) + ln("M-40 -88 q40 14 80 0", "#b97a5a", 3);
  for (var i = 0; i < 8; i++) { var px = i % 2 ? 28 : -28, py = -30 + Math.floor(i / 2) * 82, on = i < n; g += on && k > 0 ? E(px, py, (19 + 1.5 * Math.sin(t * 5 + i)) * k, 16 * k, "#e2665a", 2.6) + E(px, py, 9 * k, 7 * k, "#f6c9bb", 0) : ""; g += circle(px, py, 3.4, "#46698a", false, 0); }
  return G(x, y, 1, g);
}
shot(22, CAMS, function (u, d, t) {
  var k = hb(u, d, 0.5, 0.8), s = paper() + nb("اختبار حساسية الجلد", 320, 65, (u - 0.5 * d) / 0.4, 26);
  s += forearm(470, 560, 3, t, k) + forearm(170, 560, 4, t, k);
  s += pbub(470, 215, 1, tag("قرض أو مصّ", 0, 0, 1, OLIVE, 30)) + tag("لا ده ولا ده", 170, 215, (u - 0.4) / 0.4, ORANGE, 30);
  s += line(320, 150, 320, 900, INK, 3, ' stroke-dasharray="9 9"') + (k > 0 ? T(ar(Math.round(38 * k)) + "٪", 470, 975, 70, OLIVE, 900) + T(ar(Math.round(49 * k)) + "٪", 170, 975, 70, ORANGE, 900) : "") + pbub(585, 950, (u - 0.85 * d) / 0.4, arrow(0, -40, 0, 30, OLIVE, 10, 1));
  return s;
});
// ٢٣: مش معناه تشجع ابنك
shot(23, CAMS, function (u, d, t) {
  var s = living(t), wag = Math.sin(t * 7) * 12, mh = 1 - hb(u, d, 0.6, 0.85);
  s += R(60, 330, 210, 150, "#5c7a68", 3, 4) + ln("M84 380 h110 M84 410 h150 M84 440 h80", "#eef3ea", 4, ' opacity=".8"');
  s += person(180, FY - 316, 3.45, { tr: -88, th1: 92, sh1: 90, th2: 86, sh2: 90, ua1: 20, fa1: -70 + wag, ua2: 96, fa2: 88, hd: 10 }, { who: "dr3", coat: 1 });
  s += kid(490, FY, 330, t, { a: 0.1, mh: mh, col: "#d98a4a" }) + crossMark(575, 485, 1.3, (u - 0.5 * d) / 0.35);
  s += bubble("ده مش معناه تشجعه!", 370, 175, (u - 0.35 * d) / 0.4, 32, -90);
  return s;
});
