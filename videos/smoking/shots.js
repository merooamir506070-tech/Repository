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
// لو بطّلت سجاير: مشهد لكل سطر (0 لـ24)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom].
// رسومات مشتركة: الصالة liv() بزيزو (person who "zizo")، جسم من قدّام بنافذة أشعة bodyF()،
// شريان بكرات دم vessel()، قطاع مجرى النفس بالأهداب airSec()، راس من الجنب ومستقبلات المخ headS() + recep().
var FY = 900, ZS = 2.7;
var WALLC = "#e9dfc6", FLOORT = "#d9c7a3", SOFA = "#8f6a4a", SOFAD = "#74543a", SMOKEC = "#9a948a", ASH = "#6d6a64";
var LUNG = "#e9a3a0", LUNGD = "#c97c7a", LUNGG = "#9b928a", HEARTC = "#c4453c", ART = "#c94b3c", VEIN = "#5d79a8", O2C = "#4f86c6", COC = "#6e6a66";
var MUCUS = "#d9d2a0", MUCUSD = "#b9ae6a", CELLC = "#f0c9b8", CELLD = "#d9a08c", NUCC = "#9a6aa0", CIL = "#c47a6a", BRAINC = "#e7b3ad", BRAIND = "#c98d88", NICC = "#c4532c";
var CIGW = "#f6f3ea", CIGF = "#d99a52";
function clipC(cx, cy, r, inner) { var id = "cc" + (++CLIPN); return '<clipPath id="' + id + '"><circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(Math.max(0.1, r)) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function clipR(x, y, w, h, inner) { var id = "cr" + (++CLIPN); return '<clipPath id="' + id + '"><rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }

// ══════════════ حاجات صغيرة ══════════════
// سيجارة: x,y طرفها اللي في البُق/الإيد، a زاوية، lit مولّعة، br مكسورة 0..1
function cig(x, y, a, s, t, o) {
  o = o || {}; var g = "", br = o.br || 0;
  if (br > 0) {
    g += G(0, 0, 1, R(0, -4, 22, 8, CIGF, 1.6, 2) + R(22, -4, 20, 8, CIGW, 1.6, 1), -br * 35);
    g += G(46, 0, 1, R(0, -4, 24, 8, CIGW, 1.6, 1) + (o.lit ? circle(26, 0, 4, ORANGE, false, 1.2) : ""), br * 35);
  } else {
    g += R(0, -4, 22, 8, CIGF, 1.6, 2) + R(22, -4, 46, 8, CIGW, 1.6, 1);
    if (o.lit) g += circle(69, 0, 4.5, "#e0602c", false, 1.2) + circle(69, 0, 2, "#ffd27a", false, 0);
  }
  var str = G(x, y, s, g, a);
  if (o.lit && !br) { var tip = [x + Math.cos(a * Math.PI / 180) * 70 * s, y + Math.sin(a * Math.PI / 180) * 70 * s]; str += smokeTrail(tip[0], tip[1], t, 1, s); }
  return str;
}
function smokeTrail(x, y, t, k, s) {
  if (k <= 0) return ""; s = s || 1; var g = "";
  for (var i = 0; i < 6; i++) { var p = (t * 0.35 + i / 6) % 1; g += op(k * (1 - p) * 0.7, circle(x + Math.sin(t * 2 + i * 1.3 + p * 4) * 14 * s * p, y - p * 160 * s, (6 + p * 22) * s, "#d8d3ca", false, 1.2)); }
  return g;
}
// سحابة دخان
function puff(x, y, r, k) { if (k <= 0) return ""; return op(k, G(x, y, r / 40, shape("M-40 10 C-50 -10 -30 -30 -12 -24 C-6 -42 22 -42 28 -24 C46 -30 58 -8 44 8 C50 26 26 34 14 24 C2 36 -24 34 -26 20 C-44 26 -54 18 -40 10 Z", "#d8d3ca", false, 2))); }
function ashtray(x, y, t, n) {
  var g = E(x, y, 46, 12, ASH, 2.4) + E(x, y - 4, 38, 8, "#55524d", 1.4);
  for (var i = 0; i < (n || 3); i++) g += G(x - 20 + i * 16, y - 8, 0.5, R(0, -4, 22, 8, CIGF, 1.6, 2) + R(22, -4, 20, 8, CIGW, 1.6, 1), -20 + i * 25);
  return g;
}
function clockW(x, y, r, t, sp) { var g = circle(x, y, r, "#f8f2e4", false, 3); for (var i = 0; i < 12; i++) { var b = i / 12 * 6.283; g += line(x + Math.cos(b) * r * 0.8, y + Math.sin(b) * r * 0.8, x + Math.cos(b) * r * 0.92, y + Math.sin(b) * r * 0.92, INK, 2.4); } var a1 = t * (sp || 1) * 6.283 / 12 - 1.57, a2 = t * (sp || 1) * 6.283 - 1.57; return g + line(x, y, x + Math.cos(a1) * r * 0.5, y + Math.sin(a1) * r * 0.5, INK, 4) + line(x, y, x + Math.cos(a2) * r * 0.78, y + Math.sin(a2) * r * 0.78, ORANGE, 3) + circle(x, y, 4, INK, false, 0); }
function bigNum(text, x, y, k, sz, col) { k = pop(k); if (k <= 0) return ""; return G(x, y, k, T(text, 0, 0, sz || 90, col || ORANGE, 900)); }
function hourglass(x, y, s, k, t) {
  k = clamp(k); var g = R(-50, -110, 100, 12, WOOD, 2.2, 4) + R(-50, 98, 100, 12, WOOD, 2.2, 4);
  g += shape("M-38 -98 L38 -98 C38 -40 8 -14 4 0 C8 14 38 40 38 98 L-38 98 C-38 40 -8 14 -4 0 C-8 -14 -38 -40 -38 -98 Z", "#eef4f4", false, 2.4);
  var top = 70 * (1 - k), bot = 70 * k;
  if (top > 1) g += shape("M" + f(-30 * top / 70) + " " + f(-8 - top) + " L" + f(30 * top / 70) + " " + f(-8 - top) + " L3 -6 L-3 -6 Z", "#e2c27a", false, 1.2);
  if (bot > 1) g += shape("M-34 94 L34 94 L" + f(30 * (1 - bot / 90)) + " " + f(94 - bot * 0.7) + " L" + f(-30 * (1 - bot / 90)) + " " + f(94 - bot * 0.7) + " Z", "#e2c27a", false, 1.2);
  if (k < 1) g += line(0, -4, 0, 94 - bot * 0.7, "#c9a24e", 2.4);
  return G(x, y, s, g);
}
function pointer(x, y, s, a) { return G(x, y, s, shape("M0 0 C-4 -6 -6 -20 -6 -46 C-6 -54 6 -54 6 -46 L6 -24 C10 -30 22 -28 22 -20 C26 -26 36 -24 36 -14 C40 -18 50 -16 50 -6 L50 20 C50 40 38 56 18 56 L4 56 C-10 56 -18 46 -24 34 L-36 12 C-40 4 -30 -4 -22 4 Z", SKINB, false, 2.4) + '<path d="M6 -24 L6 -6 M22 -20 L22 -4 M36 -14 L36 -2" stroke="' + INK + '" stroke-width="1.4"/>', a || 0); }

// ══════════════ الصالة ══════════════
function liv(t, o) {
  o = o || {}; var s = R(-600, -600, 1840, FY + 600, WALLC, 0) + '<rect x="-600" y="-600" width="1840" height="' + (FY + 600) + '" fill="url(#grid)" opacity=".35"/>';
  s += R(-600, FY - 90, 1840, 90, "#d6c9a8", 0) + line(-600, FY - 90, 1240, FY - 90, INK, 1.6);   // وزرة
  if (o.win !== 0) { var day = o.night ? "#2f3b55" : "#cfe3ea"; s += R(400, 160, 180, 200, day, 3, 4) + line(490, 160, 490, 360, INK, 2.4) + line(400, 260, 580, 260, INK, 2.4) + R(388, 360, 204, 14, "#c9b994", 2.4, 3); if (!o.night) s += E(450 + Math.sin(t * 0.3) * 10, 205, 26, 10, "#fff", 0); }
  if (o.clock) s += clockW(140, 230, 54, t, o.clock);
  s += R(-600, FY, 1840, 700, FLOORT, 0) + '<rect x="-600" y="' + FY + '" width="1840" height="700" fill="url(#hatch)" opacity=".35"/>' + line(-600, FY, 1240, FY, INK, 3);
  // كنبة
  if (o.sofa !== 0) { s += R(-200, FY - 210, 300, 120, SOFA, 2.6, 18) + R(-210, FY - 110, 330, 90, SOFAD, 2.6, 14) + R(-230, FY - 160, 40, 150, SOFA, 2.6, 12) + R(90, FY - 160, 40, 150, SOFA, 2.6, 12) + '<rect x="-200" y="' + (FY - 210) + '" width="300" height="120" rx="18" fill="url(#hatch)" opacity=".25"/>' + R(-170, FY - 20, 14, 20, INK, 0) + R(70, FY - 20, 14, 20, INK, 0); }
  // ترابيزة صغيرة بطفاية
  if (o.table !== 0) { s += R(470, FY - 120, 150, 14, WOOD, 2.4, 4) + R(484, FY - 106, 12, 106, WOOD, 2, 2) + R(594, FY - 106, 12, 106, WOOD, 2, 2); if (o.ash !== 0) s += ashtray(545, FY - 126, t, o.ashN); }
  return s;
}
// زيزو بالمقاس الأساسي: x = تحت الحوض، y = الحوض
function zz(x, P, o) { o = o || {}; o.who = o.who || "zizo"; return person(x, o.y || FY - 8 - 90 * ZS, ZS, P, o); }
var ZY = FY - 8 - 90 * ZS;   // ارتفاع الحوض وهو واقف
var PSMOKE = { tr: -88, th1: 92, sh1: 90, th2: 86, sh2: 90, ua1: 62, fa1: -118, ua2: 90, fa2: 95, hd: 0 };
var PBREAK = { tr: -88, th1: 92, sh1: 90, th2: 86, sh2: 90, ua1: 40, fa1: -10, ua2: 60, fa2: -20, hd: 6 };
var PCOUGH = { tr: -70, th1: 96, sh1: 90, th2: 84, sh2: 92, ua1: 58, fa1: -140, ua2: 95, fa2: 60, hd: 22 };
var PHEAD = { tr: -86, th1: 94, sh1: 90, th2: 84, sh2: 90, ua1: -40, fa1: -150, ua2: -60, fa2: -175, hd: 10 };
var PBREATH = { tr: -96, th1: 92, sh1: 90, th2: 86, sh2: 90, ua1: 150, fa1: 160, ua2: 30, fa2: 20, hd: -12 };
var PNO = { tr: -88, th1: 92, sh1: 90, th2: 86, sh2: 90, ua1: 20, fa1: -40, ua2: 96, fa2: 100, hd: 0 };
function zHand(x, P, name) { return jw(x, ZY, ZS, P, name || "W1"); }
function zHead(x, P) { return jw(x, ZY, ZS, P, "C"); }

// ══════════════ الجسم من قدّام بنافذة أشعة ══════════════
// o: xr (0..1 نافذة الأشعة)، hr (نبضات/ثانية)، hk (حجم النبضة)، lungK (0 رمادي..1 وردي)، o2 (0..1 أكسجين ماشي)، co (0..1 رمادي في الدم)، nose، mouth، tense
var BCX = 320;
function bodyF(t, o) {
  o = o || {}; var g = "", cx = BCX, xr = o.xr || 0;
  var hb = Math.pow(Math.max(0, Math.sin(t * Math.PI * (o.hr || 1.2))), 8) * (o.hk == null ? 1 : o.hk);
  // رجلين وبنطلون
  g += shape("M228 560 L412 560 L420 640 L404 900 L338 900 L324 650 L316 650 L302 900 L236 900 L220 640 Z", PANTS, false, 2.6) + '<path d="M228 560 L412 560 L420 640 L404 900 L338 900 L324 650 L316 650 L302 900 L236 900 L220 640 Z" fill="url(#hatch)" opacity=".3"/>';
  g += E(266, 906, 40, 13, "#2b2a2a", 2.2) + E(374, 906, 40, 13, "#2b2a2a", 2.2);
  // دراعات
  var arm = function (sx, dir) { var hx = sx + dir * 28, ex = sx + dir * 22; return '<path d="M' + sx + ' 300 C' + f(ex + dir * 10) + ' 380 ' + f(hx + dir * 4) + ' 460 ' + f(hx) + ' 540" stroke="' + INK + '" stroke-width="50" stroke-linecap="round" fill="none"/><path d="M' + sx + ' 300 C' + f(ex + dir * 10) + ' 380 ' + f(hx + dir * 4) + ' 460 ' + f(hx) + ' 540" stroke="' + SHIRT + '" stroke-width="44" stroke-linecap="round" fill="none"/>' + E(hx, 560, 18, 24, SKINB, 2.2); };
  g += arm(206, -1) + arm(434, 1);
  // جذع (قميص)
  var TOR = "M222 282 C250 268 290 266 320 266 C350 266 390 268 418 282 C440 292 444 320 440 360 L428 470 L420 566 L220 566 L212 470 L200 360 C196 320 200 292 222 282 Z";
  g += shape(TOR, SHIRT, false, 2.8) + '<path d="' + TOR + '" fill="url(#hatch)" opacity=".28"/>';
  g += R(220, 548, 200, 18, "#3a2a20", 2, 3) + R(308, 550, 24, 14, "#c9b27a", 1.4, 2);
  for (var b = 0; b < 4; b++) g += circle(320, 330 + b * 52, 3, INK, false, 0);
  // رقبة وراس
  g += R(300, 228, 40, 46, SKINB, 2.4, 10) + shape("M296 272 L320 300 L344 272 L336 266 L320 284 L304 266 Z", "#44698c", false, 2);
  g += E(320, 180, 50, 60, SKINB, 2.6) + E(268, 186, 9, 15, SKINB, 2) + E(372, 186, 9, 15, SKINB, 2);
  g += shape("M270 168 C266 120 296 104 322 106 C352 106 376 124 370 168 C362 150 350 140 330 142 C310 136 290 146 270 168 Z", HAIRC, false, 2.2);
  var eo = o.eyesClosed ? 0 : 1;
  if (eo) g += E(300, 180, 6, 7, "#fff", 1.4) + circle(301, 181, 3.2, "#3a2a20", false, 0) + E(340, 180, 6, 7, "#fff", 1.4) + circle(341, 181, 3.2, "#3a2a20", false, 0);
  else g += '<path d="M293 182 q7 5 14 0 M333 182 q7 5 14 0" stroke="' + INK + '" stroke-width="2" fill="none"/>';
  g += '<path d="M290 166 q10 -6 20 -2 M330 164 q10 -4 20 2" stroke="' + HAIRC + '" stroke-width="3" fill="none" stroke-linecap="round"/>';
  g += '<path d="M318 186 L314 206 L324 208" stroke="' + INK + '" stroke-width="1.8" fill="none"/>';
  g += o.mouth ? E(320, 222, 10, 7, "#7a3a33", 1.8) : '<path d="M306 220 q14 ' + (o.sad ? -4 : 7) + ' 28 0" stroke="#9a5a4a" stroke-width="2.4" fill="none" stroke-linecap="round"/>';
  // نافذة الأشعة
  if (xr > 0) {
    var W = "M224 300 C260 284 380 284 416 300 L424 540 L216 540 Z", inner = "";
    inner += R(150, 250, 340, 320, "#1f2b33", 0) + '<rect x="150" y="250" width="340" height="320" fill="url(#grid)" opacity=".35"/>';
    inner += xrayChest(t, o, hb);
    g += op(xr, clipD(W, inner) + '<path d="' + W + '" fill="none" stroke="' + INK + '" stroke-width="3"/><path d="' + W + '" fill="none" stroke="#9fd0e6" stroke-width="1.4" stroke-dasharray="6 5"/>');
  }
  return g;
}
// جوه الصدر: رئتين، قصبة، قلب، شرايين
var LUNGR = "M300 318 C276 300 240 312 234 360 C228 410 232 470 246 500 C262 512 290 508 304 496 C310 450 310 380 300 318 Z";
var LUNGL = "M340 318 C364 300 400 312 406 360 C412 410 408 470 394 500 C378 512 350 508 336 496 C346 470 352 450 338 430 C336 390 334 350 340 318 Z";
function xrayChest(t, o, hb) {
  var g = "", lk = o.lungK == null ? 1 : o.lungK, br = 1 + 0.03 * Math.sin(t * 2.2);
  var lc = mixC(LUNGG, LUNG, lk), ld = mixC("#6f6862", LUNGD, lk);
  // ضلوع خفيفة
  for (var i = 0; i < 5; i++) g += '<path d="M236 ' + (330 + i * 34) + ' Q320 ' + (300 + i * 34) + ' 404 ' + (330 + i * 34) + '" stroke="#cfe3ea" stroke-width="5" fill="none" opacity=".18"/>';
  g += G(320, 400, 1, G(-320, -400, 1, shape(LUNGR, lc, false, 2.2) + shape(LUNGL, lc, false, 2.2)), 0).replace('translate(320 400) scale(1)', 'translate(320 400) scale(' + f(br) + ')');
  if (o.tar) g += op(o.tar, dots(t * 0.2, 240, 330, 160, 170, 40, "#3a3430", 3));
  // قصبة وشعب
  g += tube([[320, 250], [320, 330]], 12, "#f1e9d4") + tube([[320, 328], [300, 350], [282, 380]], 9, "#f1e9d4") + tube([[320, 328], [342, 350], [358, 380]], 9, "#f1e9d4");
  // القلب
  var hs = 1 + hb * 0.12;
  g += G(344, 440, hs, shape("M0 34 C-34 14 -40 -14 -24 -26 C-12 -34 -2 -26 0 -18 C4 -28 18 -34 30 -24 C42 -12 34 16 0 34 Z", HEARTC, false, 2.4) + '<path d="M-6 -22 C-4 -36 6 -44 14 -46" stroke="' + ART + '" stroke-width="7" fill="none" stroke-linecap="round"/>');
  if (o.o2) g += op(o.o2, flow([[344, 410], [344, 360], [300, 340], [260, 400], [270, 470]], t, 6, O2C, 0.4, 4.5) + flow([[350, 460], [380, 470], [400, 420], [380, 360]], t + 0.5, 5, O2C, 0.4, 4.5));
  return g;
}
function mixC(a, b, k) { k = clamp(k); var pa = [1, 3, 5].map(function (i) { return parseInt(a.substr(i, 2), 16); }), pb = [1, 3, 5].map(function (i) { return parseInt(b.substr(i, 2), 16); }); return "#" + pa.map(function (v, i) { var c = Math.round(lerp(v, pb[i], k)).toString(16); return c.length < 2 ? "0" + c : c; }).join(""); }
// خط رسم القلب
function ecg(x, y, w, t, rate, col) {
  var P = [], n = 90, per = 1 / (rate || 1.2);
  for (var i = 0; i <= n; i++) { var xx = i / n * w, ph = ((xx / 120 - t) / per % 1 + 1) % 1, yy = 0; if (ph > 0.3 && ph < 0.34) yy = -8; else if (ph > 0.38 && ph < 0.4) yy = 10; else if (ph > 0.4 && ph < 0.43) yy = -46; else if (ph > 0.43 && ph < 0.46) yy = 16; else if (ph > 0.6 && ph < 0.68) yy = -10; P.push((i ? "L" : "M") + f(x + xx) + " " + f(y + yy)); }
  return R(x - 14, y - 70, w + 28, 110, SCREEN, 2.6, 10) + '<path d="' + P.join(" ") + '" stroke="' + (col || ECG) + '" stroke-width="3" fill="none"/>';
}

// ══════════════ شريان من جوه بكرات دم ══════════════
// o: narrow (0..1 تضييق)، co (0..1 نسبة CO على الكرات)، sp سرعة، o2out (أكسجين بيخرج للأنسجة)
function vessel(t, o) {
  o = o || {}; var g = paper(), nw = o.narrow || 0, top = 330 + nw * 90, bot = 760 - nw * 90, sp = o.sp || 60;
  g += R(-600, 230, 1840, 100 + nw * 90, "#e4b7a8", 0) + R(-600, bot, 1840, 120 + nw * 90, "#e4b7a8", 0);
  g += '<rect x="-600" y="230" width="1840" height="' + (100 + nw * 90) + '" fill="url(#hatch)" opacity=".3"/><rect x="-600" y="' + bot + '" width="1840" height="' + (120 + nw * 90) + '" fill="url(#hatch)" opacity=".3"/>';
  g += R(-600, top, 1840, bot - top, "#f6dcd2", 0) + line(-600, top, 1240, top, INK, 3) + line(-600, bot, 1240, bot, INK, 3);
  for (var i = 0; i < 9; i++) {
    var x = ((i * 150 + t * sp) % 1350) - 300, y = top + 60 + hash(i) * (bot - top - 120), a = Math.sin(t + i) * 20;
    g += rbc(x, y, a, (hash(i + 4) < (o.co || 0)) ? "co" : "o2", t, o.empty);
  }
  if (o.o2out) for (var j = 0; j < 8; j++) { var p = (t * 0.5 + j / 8) % 1, xx = 40 + j * 75; g += op(o.o2out * (1 - p), circle(xx, bot + 10 + p * 100, 7, O2C, false, 1.4)); }
  return g;
}
function rbc(x, y, a, kind, t, empty) {
  var g = E(0, 0, 46, 30, "#d24a3e", 2.4) + E(0, 0, 24, 13, "#b23a30", 0);
  if (!empty) for (var k = 0; k < 4; k++) { var ang = k * 1.5708 + 0.6, px = Math.cos(ang) * 34, py = Math.sin(ang) * 22; g += kind === "co" ? circle(px, py, 8, COC, false, 1.6) + T("CO", px, py + 3.5, 9, "#fff", 900) : circle(px, py, 8, O2C, false, 1.6) + T("O₂", px, py + 3.5, 9, "#fff", 900); }
  return G(x, y, 1, g, a);
}

// ══════════════ قطاع مجرى النفس (الأهداب) ══════════════
// o: amp (حركة الأهداب 0..1)، muc (سُمك البلغم)، mv (سرعة البلغم)، smoke (0..1)، dirt (تراب)، cough (دفعة لفوق)، clean
var CILY = 760;
function airSec(t, o) {
  o = o || {}; var g = R(-600, -600, 1840, 2200, o.smoke ? mixC("#eef1f2", "#bdb7ad", o.smoke) : "#eef4f6", 0) + '<rect x="-600" y="-600" width="1840" height="2200" fill="url(#grid)" opacity=".35"/>';
  var amp = o.amp == null ? 1 : o.amp, muc = o.muc == null ? 40 : o.muc, mv = o.mv == null ? 40 : o.mv;
  // الخلايا
  for (var i = -2; i < 12; i++) {
    var x = i * 70;
    g += R(x, CILY, 70, 180, CELLC, 2.2, 6) + '<rect x="' + x + '" y="' + CILY + '" width="70" height="180" rx="6" fill="url(#hatch)" opacity=".18"/>' + E(x + 35, CILY + 100, 14, 18, NUCC, 1.8);
  }
  g += R(-600, CILY + 180, 1840, 400, "#e6b7a6", 0) + line(-600, CILY + 180, 1240, CILY + 180, INK, 2.4) + '<rect x="-600" y="' + (CILY + 180) + '" width="1840" height="400" fill="url(#hatch)" opacity=".3"/>';
  // الأهداب
  var cil = "";
  for (var c = -20; c < 110; c++) {
    var bx = c * 7, ph = t * 7 - c * 0.35, ang = -90 + amp * (Math.sin(ph) * 38 + 10) + (1 - amp) * 18, L = 54, mid = add([bx, CILY], ang + amp * 14 * Math.cos(ph), L * 0.55), tip = add(mid, ang - amp * 10 * Math.cos(ph), L * 0.5);
    cil += '<path d="M' + f(bx) + ' ' + CILY + ' Q' + f(mid[0]) + ' ' + f(mid[1]) + ' ' + f(tip[0]) + ' ' + f(tip[1]) + '" stroke="' + (o.dead ? "#9a8a80" : CIL) + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
  }
  g += cil;
  // البلغم فوق الأهداب
  if (muc > 0) {
    var my = CILY - 48 - muc, P = [];
    for (var xx = -600; xx <= 1240; xx += 40) P.push("L" + xx + " " + f(my + Math.sin(xx * 0.02 + t * mv * 0.05) * 6));
    g += op(0.85, '<path d="M-600 ' + (CILY - 40) + ' ' + P.join(" ") + ' L1240 ' + (CILY - 40) + ' Z" fill="' + MUCUS + '" stroke="' + MUCUSD + '" stroke-width="2.4"/>');
    var nd = o.dirt == null ? 10 : o.dirt;
    for (var d = 0; d < nd; d++) { var dx = ((hash(d) * 1200 + t * mv) % 1200) - 300, dy = my + 10 + hash(d + 5) * (muc - 4); g += circle(dx, dy, 4 + hash(d + 2) * 5, d % 3 ? "#5a524a" : "#7d7366", false, 1); }
  }
  if (o.smoke) for (var s = 0; s < 7; s++) { var sx = ((s * 190 + t * 50) % 1100) - 200, sy = 300 + hash(s) * 280; g += puff(sx, sy, 40 + hash(s + 1) * 30, o.smoke * 0.8); }
  if (o.cough) g += op(o.cough, arrows(t, 320, CILY - 140, 320, 200, 5, ORANGE, 260));
  return g;
}

// ══════════════ الراس والمخ ══════════════
// راس من الجنب (الوش لليمين) بمخ، ومنطقة المكافأة
function headS(x, y, s, t, o) {
  o = o || {}; var g = "";
  g += shape("M-150 40 C-170 -60 -110 -170 10 -170 C110 -170 160 -100 160 -30 L168 0 L190 40 L166 50 L168 80 C160 110 140 130 100 132 L60 134 L50 220 L-80 220 L-90 140 C-130 120 -146 90 -150 40 Z", SKINB, false, 3);
  g += shape("M-130 10 C-140 -80 -80 -150 10 -150 C90 -150 140 -100 140 -40 C140 0 110 30 60 30 C20 40 -30 40 -60 50 C-100 56 -126 40 -130 10 Z", BRAINC, true, 2.6);
  // تلافيف
  g += '<path d="M-100 -60 q30 -20 50 0 q20 20 50 -4 q30 -20 60 6 M-110 -10 q30 -16 60 2 q30 18 60 -6 q20 -10 50 6 M-60 -110 q20 20 50 0 q20 -16 40 6" stroke="' + BRAIND + '" stroke-width="3" fill="none"/>';
  g += E(-40, 70, 46, 30, "#d9a3a0", 2.2);   // المخيخ
  if (o.glow) { var pk = 0.6 + 0.4 * Math.sin(t * 5); g += op(o.glow * pk, circle(20, -20, 34, "#f2c14e", false, 0)) + circle(20, -20, 12, ORANGE, false, 2); }
  g += E(120, -50, 8, 10, "#fff", 1.6) + circle(123, -49, 4, "#3a2a20", false, 0);
  return G(x, y, s, g);
}
// مستقبلات على سطح خلية عصبية: n عدد، nic نسبة اللي عليها نيكوتين، hungry تهزّ الفاضية
function recep(t, n, nic, o) {
  o = o || {}; var g = shape("M-260 40 L260 40 L260 230 L-260 230 Z", "#f3d9c8", true, 2.6) + '<path d="M-260 40 L260 40" stroke="' + INK + '" stroke-width="3"/>';
  for (var i = 0; i < n; i++) {
    var x = -240 + (i + 0.5) * 480 / n, sh = o.hungry && hash(i) >= nic ? Math.sin(t * 18 + i) * 4 : 0;
    g += G(x + sh, 40, 1, '<path d="M-12 20 L-12 -18 L-20 -34 M12 20 L12 -18 L20 -34" stroke="' + INK + '" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M-12 20 L-12 -18 L-20 -34 M12 20 L12 -18 L20 -34" stroke="' + BLUE + '" stroke-width="4" fill="none" stroke-linecap="round"/>');
    if (hash(i) < nic) g += circle(x, 22, 10, NICC, false, 2) + T("N", x, 26, 12, "#fff", 900);
    else if (o.hungry) g += op(0.6 + 0.4 * Math.sin(t * 8 + i), T("؟", x, -40, 22, ORANGE, 900));
  }
  return g;
}

// ══════════════ المشاهد ══════════════
// 0: «لو بطّلت السجاير دلوقتي حالًا… جسمك هيعمل حاجة غريبة جدًا.»
var ZX = 300;
shot(0, camMove([320, 560, 1.0], [320, 520, 1.12]), function (u, d, t) {
  var kb = ease((u - 1.2) / 0.5), P = lerpPose(PSMOKE, PBREAK, kb), h = zHand(ZX, P), s = liv(t, { ash: 1, ashN: 4 });
  s += zz(ZX, P, {});
  s += cig(h[0] - 6, h[1] - 4, -20 - kb * 10, 1.1, t, { lit: kb < 0.5, br: ease((u - 1.5) / 0.4) });
  s += crossMark(h[0] + 40, h[1] - 60, 1.3, (u - 1.9) / 0.4);
  s += qMark(540, 260, (u - 2.6) / 0.4, t, 0.9) + sparkle(ZX + 30, 300, t, ease((u - 2.6) / 0.5), 5, 110);
  return s;
});
// 1: «طب إيه اللي بيحصل جواك من أول دقيقة لحد سنين بعد آخر سيجارة؟»
shot(1, camMove([320, 520, 1.05], [320, 520, 1.0]), function (u, d, t) {
  var s = liv(t, { clock: 6 + u * 4, ash: 1 });
  s += zz(ZX, POSE.STAND, {});
  var xr = ease((u - 0.6) / 0.6);
  s += inset(ZX + 4, 520, 120, G(-ZX - 4, -520, 1, R(0, 300, 640, 500, "#1f2b33", 0) + G(ZX - 320, 140, 0.95, xrayChest(t, { o2: 1 }, Math.pow(Math.max(0, Math.sin(t * 4)), 8)))), xr);
  s += tag("دقيقة", 140, 380, (u - 1.4) / 0.4, BLUE, 28) + tag("سنين", 140, 470, (u - 2.4) / 0.4, ORANGE, 28);
  return s;
});
// 2: «بعد عشرين دقيقة بس، ضربات قلبك وضغطك بيبدأوا ينزلوا.»
shot(2, camMove([320, 522, 1.0], [320, 500, 1.05]), function (u, d, t) {
  var k = ease((u - 1.0) / 1.6), rate = lerp(1.9, 1.1, k), s = paper();
  s += bodyF(t, { xr: ease(u / 0.5), hr: rate, lungK: 0.4 });
  s += nb("٢٠ دقيقة", 320, 70 + 30, (u - 0.2) / 0.4, 24);
  s += ecg(60, 990, 520, t, rate, k > 0.5 ? ECG : "#f28a6a");
  s += label(352, 440, 500, 330, "القلب", ORANGE, ease((u - 0.8) / 0.6), 20);
  s += numBox(ar(Math.round(lerp(98, 74, k))) + " نبضة", 520, 470, (u - 1.2) / 0.4, 16);
  return s;
});
// 3: «لأن النيكوتين كان بيضيّق الشرايين ويخلّي القلب يجري.»
shot(3, camMove([320, 540, 1.0], [320, 540, 1.06]), function (u, d, t) {
  var k = ease((u - 0.6) / 0.8), s = vessel(t, { narrow: 0.7 * k, sp: lerp(60, 160, k) });
  for (var i = 0; i < 6; i++) { var p = (t * 0.4 + i / 6) % 1; s += op(k, circle(80 + i * 90, 300 + p * 40, 11, NICC, false, 2) + T("N", 80 + i * 90, 304 + p * 40, 12, "#fff", 900)); }
  s += label(500, 360 + 63 * k, 520, 200, "شريان بيضيق", ORANGE, ease((u - 0.9) / 0.6), 20);
  s += label(120, 300, 110, 200, "نيكوتين", NICC, ease((u - 0.3) / 0.6), 20);
  s += G(320, 960, 1, heart(0, 0, 1.6 + 0.3 * Math.pow(Math.max(0, Math.sin(t * 9)), 6), HEARTC)) + op(k, arrows(t, 260, 960, 160, 960, 3, ORANGE, 40) + arrows(t, 380, 960, 480, 960, 3, ORANGE, 40));
  return s;
});
// 4: «بعد حوالي اتناشر ساعة، أول أكسيد الكربون في دمك بيرجع طبيعي.»
shot(4, camMove([320, 560, 1.0], [320, 560, 1.06]), function (u, d, t) {
  var k = ease((u - 1.4) / 1.8), s = vessel(t, { co: 1 - k, sp: 70 });
  s += G(320, 150, 1, clockW(0, 0, 56, t, 14)) + nb("١٢ ساعة", 320, 245, (u - 0.2) / 0.4, 22);
  s += tag("CO بيقل", 320, 900, (u - 1.0) / 0.4, COC, 26);
  s += check(540, 960, (u - 3.2) / 0.4);
  return s;
});
// 5: «الغاز ده كان بيقعد مكان الأكسجين على كرات الدم الحمرا.»
shot(5, camMove([320, 540, 1.0], [320, 540, 1.12]), function (u, d, t) {
  var s = paper(), k = ease((u - 0.8) / 1.0);
  s += G(320, 540, 3, rbc(0, 0, 0, "o2", t, true));
  for (var i = 0; i < 4; i++) { var ang = i * 1.5708 + 0.6, px = 320 + Math.cos(ang) * 102, py = 540 + Math.sin(ang) * 66, fly = i < 3 ? k : 0;
    s += G(px + fly * Math.cos(ang) * 260, py + fly * Math.sin(ang) * 260, 3, circle(0, 0, 8, O2C, false, 1.2) + T("O₂", 0, 3.5, 9, "#fff", 900)) ;
    if (i < 3) s += op(k, G(px - (1 - k) * 200, py, 3, circle(0, 0, 8, COC, false, 1.2) + T("CO", 0, 3.5, 9, "#fff", 900)));
  }
  s += label(320, 470, 120, 300, "كرة دم حمرا", OLIVE, ease((u - 0.2) / 0.6), 20) + crossMark(480, 740, 1, (u - 2.2) / 0.4);
  return s;
});
// 6: «فدمك يرجع يشيل أكسجين لكل حتة في جسمك.»
shot(6, camMove([320, 520, 0.95], [320, 520, 1.02]), function (u, d, t) {
  var s = paper(), k = ease((u - 0.4) / 1.4);
  s += bodyF(t, { xr: 1, o2: k, lungK: 0.6 });
  // أكسجين ماشي لأطراف الجسم
  var paths = [[[344, 420], [320, 270], [320, 170]], [[344, 420], [230, 360], [190, 540]], [[344, 420], [420, 360], [460, 540]], [[344, 420], [290, 620], [270, 880]], [[344, 420], [350, 620], [370, 880]]];
  paths.forEach(function (P, i) { s += op(k, flow(P, t + i * 0.3, 4, O2C, 0.45, 6)); });
  s += sparkle(320, 180, t, ease((u - 1.8) / 0.5), 5, 80) + tag("أكسجين", 520, 260, (u - 0.8) / 0.4, BLUE, 28);
  return s;
});
// 7: «بعد يومين، أعصاب الشم والتذوق بتبدأ تصحى، والأكل طعمه يتغير.»
shot(7, camMove([320, 320, 1.2], [320, 330, 1.3]), function (u, d, t) {
  var s = paper() + bodyF(t, { xr: 0, mouth: u > 2.2 });
  s += nb("يومين", 320, 70, (u - 0.1) / 0.4, 20);
  var k = ease((u - 0.6) / 0.6);
  s += op(k * (0.5 + 0.5 * Math.sin(t * 6)), circle(320, 198, 16, "#f2c14e", false, 0)) + op(k * (0.5 + 0.5 * Math.sin(t * 6 + 1)), E(320, 228, 18, 8, "#f2c14e", 0));
  s += label(318, 200, 430, 150, "الشم", OLIVE, k, 16) + label(322, 226, 440, 290, "التذوق", OLIVE, ease((u - 0.9) / 0.6), 16);
  // طبق أكل وبخار
  var pk = ease((u - 1.8) / 0.5);
  s += op(pk, E(470, 300, 56, 16, "#f8f2e4", 2.2) + E(470, 292, 40, 12, "#e2a24e", 1.8));
  for (var i = 0; i < 3; i++) { var p = (t * 0.5 + i / 3) % 1; s += op(pk * (1 - p), '<path d="M' + (450 + i * 20) + ' ' + f(280 - p * 60) + ' q8 -10 0 -20 q-8 -10 0 -20" stroke="' + GREY + '" stroke-width="2.4" fill="none"/>'); }
  s += op(pk, arrows(t, 430, 270, 345, 205, 3, OLIVE, 20));
  return s;
});
// 8: «وبعد تلات أيام، النيكوتين بيخرج من جسمك خالص.»
shot(8, camMove([320, 520, 0.95], [320, 520, 1.0]), function (u, d, t) {
  var s = paper(), k = ease((u - 0.6) / 1.8);
  s += bodyF(t, { xr: 1, lungK: 0.7 });
  for (var i = 0; i < 26; i++) { var px = 220 + hash(i) * 200, py = 290 + hash(i + 9) * 560, out = clamp(k * 1.6 - hash(i + 3) * 0.6); s += op(1 - out, G(px + (px < 320 ? -1 : 1) * out * 260, py, 1, circle(0, 0, 10, NICC, false, 1.6) + T("N", 0, 4, 11, "#fff", 900))); }
  s += nb("٧٢ ساعة", 320, 80, (u - 0.1) / 0.4, 22) + check(530, 960, (u - 2.6) / 0.4);
  return s;
});
// 9: «وهنا الجزء الصعب، لأن مخك فيه مستقبلات زيادة اتعودت على النيكوتين.»
shot(9, camMove([320, 520, 1.0], [320, 520, 1.05]), function (u, d, t) {
  var s = paper() + headS(300, 360, 1.25, t, { glow: ease((u - 0.6) / 0.5) });
  var k = ease((u - 1.2) / 0.5);
  s += line(325, 335, 320, 640, INK, 1.6, ' stroke-dasharray="6 5" opacity="' + f(k) + '"');
  s += inset(320, 800, 240, G(0, -120, 1, recep(t, Math.round(lerp(6, 14, ease((u - 1.8) / 1.2))), 0.9)), k);
  s += label(260, 760, 100, 590, "مستقبلات", BLUE, ease((u - 1.8) / 0.6), 20);
  s += tag("زيادة", 520, 600, (u - 2.6) / 0.4, ORANGE, 28);
  return s;
});
// 10: «فبتحس بعصبية وصداع وجوع ورغبة جامدة في سيجارة.»
shot(10, camMove([320, 540, 1.0], [320, 520, 1.1]), function (u, d, t) {
  var sh = Math.sin(t * 22) * 3, s = liv(t, { ash: 1, ashN: 4 });
  s += zz(ZX + sh, lerpPose(POSE.STAND, PHEAD, ease(u / 0.5)), { mouth: 1 });
  var hd = zHead(ZX, PHEAD);
  for (var i = 0; i < 3; i++) s += op(ease((u - 0.3) / 0.3), G(hd[0] + Math.cos(-2 + i) * 70, hd[1] + Math.sin(-2 + i) * 60, 1, '<path d="M-10 -10 L4 -2 L-6 4 L10 12" stroke="' + ORANGE + '" stroke-width="4" fill="none" stroke-linecap="round"/>', t * 40 + i * 30));
  s += tag("صداع", 120, 300, (u - 0.6) / 0.4, ORANGE, 26) + tag("جوع", 120, 400, (u - 1.2) / 0.4, OLIVE, 26);
  s += pbub(470, 330, (u - 1.9) / 0.4, '<path d="M-110 -60 H110 Q130 -60 130 -40 V40 Q130 60 110 60 H-30 L-60 90 L-50 60 H-110 Q-130 60 -130 40 V-40 Q-130 -60 -110 -60 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + cig(-70, 0, 0, 2, t, { lit: 1 }));
  return s;
});
// 11: «بس الرغبة دي بتعدي في حوالي تلات لخمس دقايق، لو استحملتها.»
shot(11, camMove([320, 540, 1.0], [320, 540, 1.04]), function (u, d, t) {
  var k = ease((u - 0.4) / 2.4), s = liv(t, { ash: 1, ashN: 4 });
  s += zz(ZX - 60, lerpPose(PHEAD, POSE.STAND, k), { mouth: k < 0.6 ? 1 : 0 });
  s += hourglass(500, 420, 1.4, k, t) + nb("٣–٥ دقايق", 500, 230, (u - 0.6) / 0.4, 20);
  s += op(1 - k, pbub(ZX + 40, 240, 1, '<path d="M-80 -44 H80 Q96 -44 96 -28 V28 Q96 44 80 44 H-20 L-46 70 L-36 44 H-80 Q-96 44 -96 28 V-28 Q-96 -44 -80 -44 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + cig(-50, 0, 0, 1.4, t, { lit: 1 })));
  s += check(ZX + 40, 240, (u - 3.0) / 0.4);
  return s;
});
// 12: «والمستقبلات الزيادة دي بترجع لعددها الطبيعي في حوالي شهر ونص لتلات شهور.»
shot(12, camMove([320, 600, 1.0], [320, 600, 1.05]), function (u, d, t) {
  var k = ease((u - 0.8) / 2.6), n = Math.round(lerp(14, 6, k)), s = paper();
  s += G(320, 360, 1.15, recep(t, n, 0.15, { hungry: k < 0.7 }));
  s += G(320, 760, 1, R(-260, -40, 520, 80, "#ece2cc", 2.4, 40) + R(-260, -40, 520 * k, 80, OLIVE, 2.4, 40) + T("٦ أسابيع", -170, 90, 24, INK, 800) + T("٣ شهور", 180, 90, 24, INK, 800));
  s += nb("رجعت طبيعي", 320, 940, (u - 3.4) / 0.4, 22);
  return s;
});
// 13: «أما الحاجة الغريبة بقى، إنك ممكن تكح أكتر من الأول!»
shot(13, camMove([320, 520, 1.0], [320, 460, 1.18]), function (u, d, t) {
  var c = Math.max(0, Math.sin(t * 7)), P = lerpPose(POSE.STAND, PCOUGH, ease(u / 0.4) * (0.7 + 0.3 * c)), s = liv(t, { ash: 0 });
  s += zz(ZX, P, { mouth: 1 });
  var hd = zHead(ZX, P);
  for (var i = 0; i < 3; i++) s += op(c, line(hd[0] + 50, hd[1] + 10 + (i - 1) * 22, hd[0] + 90 + c * 20, hd[1] + 10 + (i - 1) * 36, INK, 3));
  s += bubble("كح كح!", hd[0] + 160, hd[1] - 90, (u - 0.5) / 0.4, 28, -60) + T("!", 540, 360, 120, ORANGE, 900).replace("<text", '<text opacity="' + f(pop((u - 1.6) / 0.4)) + '"');
  return s;
});
// 14: «جوه رئتك فيه شعيرات صغيرة اسمها الأهداب، شغلتها تكنس البلغم والتراب لبره.»
shot(14, camMove([320, 520, 0.9], [320, 640, 1.15]), function (u, d, t) {
  var s = airSec(t, { amp: 1, muc: 40, mv: 60 });
  s += label(220, CILY - 30, 250, 540, "الأهداب", OLIVE, ease((u - 1.4) / 0.6), 22);
  s += label(420, CILY - 90, 400, 440, "بلغم وتراب", MUCUSD, ease((u - 3.0) / 0.6), 20);
  s += op(ease((u - 3.6) / 0.4), bigArrowR(360, 330, 600, 330, ORANGE));
  s += inset(150, 230, 110, G(0, 0, 0.7, G(-320, -400, 1, xrayChest(t, { lungK: 1 }, 0))) + circle(-30, -10, 14, "none", false, 0).replace('fill="none"', 'fill="none" stroke="' + ORANGE + '" stroke-width="3"'), ease((u - 0.2) / 0.5));
  return s;
});
function bigArrowR(x1, y1, x2, y2, col) { return arrow(x1, y1, x2, y2, col, 7, 1); }
// 15: «الدخان كان شالّ حركتها، فالقرف كان بيتراكم جوه.»
shot(15, camMove([320, 640, 1.1], [320, 620, 1.05]), function (u, d, t) {
  var k = ease((u - 0.3) / 0.8), s = airSec(t, { amp: 1 - k, muc: lerp(40, 120, ease((u - 1.6) / 1.6)), mv: 60 * (1 - k), smoke: k, dirt: Math.round(lerp(10, 40, ease((u - 1.6) / 1.6))) });
  s += label(260, CILY - 20, 250, 960, "أهداب واقفة", ORANGE, ease((u - 1.0) / 0.6), 20) + crossMark(520, 980, 0.9, (u - 1.2) / 0.4);
  s += tag("بيتراكم", 470, 400, (u - 2.4) / 0.4, ORANGE, 28);
  return s;
});
// 16: «أول ما تبطّل، الأهداب بتصحى وتبدأ تنضّف، فتكح وتطلّع بلغم.»
shot(16, camMove([320, 620, 1.05], [320, 520, 0.95]), function (u, d, t) {
  var k = ease((u - 0.6) / 1.0), c = ease((u - 2.6) / 0.6), s = airSec(t, { amp: k, muc: lerp(120, 50, c), mv: 20 + 80 * k, smoke: 1 - ease(u / 0.6), dirt: Math.round(lerp(40, 12, c)), cough: c });
  s += label(300, CILY - 20, 250, 960, "بتصحى", OLIVE, ease((u - 1.0) / 0.6), 22);
  for (var i = 0; i < 5; i++) { var p = ((t * 0.7 + i / 5) % 1) * c; s += op(c * (1 - p), circle(260 + i * 30, CILY - 160 - p * 420, 12 + hash(i) * 8, MUCUS, false, 2)); }
  s += bubble("كح!", 470, 260, (u - 2.8) / 0.4, 30, -40);
  return s;
});
// 17: «يعني الكحة دي مش تعب… دي رئتك بتعمل تنضيف.»
shot(17, camMove([320, 540, 1.0], [320, 520, 1.06]), function (u, d, t) {
  var s = paper() + bodyF(t, { xr: 1, lungK: lerp(0.5, 1, ease((u - 1.4) / 1.4)), tar: 1 - ease((u - 1.4) / 1.4) });
  s += op(ease((u - 1.4) / 0.4), G(270 + Math.sin(t * 5) * 40, 420, 1, line(0, -60, 0, 30, WOOD, 6) + shape("M-20 30 L20 30 L30 70 L-30 70 Z", "#e2c27a", false, 2) + '<path d="M-24 70 L-28 84 M-12 70 L-14 86 M0 70 L0 86 M12 70 L14 86 M24 70 L28 84" stroke="' + INK + '" stroke-width="2"/>', Math.sin(t * 5) * 20));
  s += crossMark(120, 280, 0.9, (u - 0.3) / 0.4) + T("تعب", 120, 360, 30, GREY, 800).replace("<text", '<text opacity="' + f(clamp((u - 0.3) / 0.3)) + '"');
  s += check(520, 300, (u - 1.8) / 0.4) + sparkle(320, 420, t, ease((u - 2.4) / 0.5), 6, 120);
  return s;
});
// 18: «وبعد كام شهر، الكحة وضيق النفس بيقلّوا، والنفس بيبقى أسهل.»
shot(18, camMove([320, 540, 1.0], [320, 520, 1.08]), function (u, d, t) {
  var k = ease((u - 1.4) / 1.0), P = lerpPose(PCOUGH, PBREATH, k), s = liv(t, { ash: 0, table: 1 });
  s += zz(ZX, P, { mouth: k < 0.5 ? 1 : 0, eyes: k > 0.6 ? 0 : 1 });
  var hd = zHead(ZX, P);
  for (var i = 0; i < 3; i++) { var p = (t * 0.4 + i / 3) % 1; s += op(k * (1 - p), '<path d="M' + f(hd[0] + 40 + p * 80) + ' ' + f(hd[1] + 10 - i * 14) + ' q20 -10 40 0 q20 10 40 0" stroke="' + BLUE + '" stroke-width="3" fill="none"/>'); }
  s += nb("كام شهر", 320, 120, (u - 0.1) / 0.4, 22) + tag("أسهل", 520, 300, (u - 2.8) / 0.4, OLIVE, 30);
  return s;
});
// 19: «بعد سنة، خطر أمراض القلب بيبقى نص خطر المدخن.»
function riskChart(u, t, icon, lab1, lab2, yrTxt) {
  var k = ease((u - 1.2) / 1.2), s = paper() + card(70, 240, 500, 640, "#f8f2e4");
  s += line(130, 800, 520, 800, INK, 3) + barC(230, 800, 110, 440, ORANGE, ease((u - 0.4) / 0.6)) + barC(410, 800, 110, 440 * lerp(1, 0.5, k), OLIVE, ease((u - 0.4) / 0.6));
  s += T(lab1, 230, 850, 24, INK, 800) + T(lab2, 410, 850, 24, INK, 800);
  s += op(k, line(355, 580, 465, 580, INK, 2, ' stroke-dasharray="6 5"')) + bigNum("½", 410, 500 - 220 * (1 - k) * 0 + 10, (u - 2.2) / 0.4, 70, OLIVE);
  s += G(320, 170, 1, icon) + nb(yrTxt, 320, 960, (u - 0.1) / 0.4, 22);
  return s;
}
shot(19, camMove([320, 540, 1.0], [320, 540, 1.04]), function (u, d, t) {
  return riskChart(u, t, heart(0, 0, 2 + 0.15 * Math.pow(Math.max(0, Math.sin(t * 4)), 6), HEARTC), "مدخن", "بطّل", "بعد سنة");
});
// 20: «وبعد عشر سنين، خطر الوفاة بسرطان الرئة بيقل للنص تقريبًا.»
shot(20, camMove([320, 540, 1.0], [320, 540, 1.04]), function (u, d, t) {
  var lungs = G(0, 0, 0.55, G(-320, -400, 1, shape(LUNGR, LUNG, false, 3) + shape(LUNGL, LUNG, false, 3) + tube([[320, 260], [320, 330]], 12, "#f1e9d4")));
  return riskChart(u, t, lungs, "مدخن", "بطّل", "بعد ١٠ سنين");
});
// 21: «ودراسة تابعت أكتر من أربعة وتلاتين ألف دكتور بريطاني خمسين سنة.»
shot(21, camMove([320, 600, 1.2], [320, 560, 0.95]), function (u, d, t) {
  var s = paper(), n = Math.round(lerp(1, 60, ease((u - 0.3) / 2.0)));
  for (var i = 0; i < n; i++) { var r = Math.floor(i / 10), c = i % 10; s += G(70 + c * 55 + (r % 2) * 20, 420 + r * 80, 0.55, docMini(t + i)); }
  s += numBox("+٣٤٬٠٠٠", 320, 260, (u - 1.0) / 0.4, 26);
  s += G(320, 950, 1, R(-230, -26, 460, 52, "#ece2cc", 2.4, 26) + R(-230, -26, 460 * ease((u - 2.0) / 1.6), 52, BLUE, 2.4, 26) + T("٥٠ سنة", 0, 70, 26, INK, 900));
  return s;
});
function docMini(t) { var b = Math.sin(t * 2) * 2; return R(-22, -40 + b, 44, 66, "#f6f3ea", 2.2, 10) + line(0, -40 + b, 0, 26 + b, "#cfcabe", 2) + circle(0, -62 + b, 18, SKINB, false, 2.2) + shape("M-18 -66 C-18 -84 18 -84 18 -66 C10 -74 -10 -74 -18 -66 Z", HAIRC, false, 1.6) + R(-18, 26, 14, 30, PANTS, 2) + R(4, 26, 14, 30, PANTS, 2) + '<path d="M-10 -36 C-14 -10 -6 6 0 6 C6 6 14 -10 10 -36" stroke="' + INK + '" stroke-width="2" fill="none"/>'; }
// 22: «لقت إن اللي بطّل في سن التلاتين كسب حوالي عشر سنين من عمره.»
function lifeBar(u, t, ageQ, gain, y) {
  var x0 = 70, W = 500, a2x = function (a) { return x0 + (a - 20) / 75 * W; }, s = "";
  s += R(x0, y - 22, a2x(80) - x0, 44, "#c7c0b0", 2.4, 22);
  s += R(x0, y - 22, a2x(ageQ) - x0, 44, ORANGE, 2.4, 22) + '<rect x="' + x0 + '" y="' + (y - 22) + '" width="' + f(a2x(ageQ) - x0) + '" height="44" rx="22" fill="url(#hatch)"/>';
  var g = ease((u - 0.6) / 1.0);
  s += R(a2x(80) - 6, y - 22, (a2x(80 + gain) - a2x(80)) * g + 6, 44, OLIVE, 2.4, 22);
  s += line(a2x(ageQ), y - 40, a2x(ageQ), y + 40, INK, 3) + T(ar(ageQ), a2x(ageQ), y + 76, 26, INK, 900);
  s += T(ar(80), a2x(80), y + 66, 20, GREY, 800);
  s += tag("+" + ar(gain) + " سنين", a2x(80 + gain / 2), y - 100, (u - 1.3) / 0.4, OLIVE, 26);
  return s;
}
shot(22, camMove([320, 560, 1.0], [320, 560, 1.04]), function (u, d, t) {
  var s = liv(t, { ash: 0, table: 0, sofa: 0, win: 0 });
  s += zz(260, POSE.STAND, {}) + nb("بطّل في سن ٣٠", 320, 150, (u - 0.1) / 0.4, 20);
  s += lifeBar(u, t, 30, 10, 300);
  s += cig(420, 560, -10, 1.4, t, { br: ease((u - 0.4) / 0.4) }) + crossMark(470, 560, 0.9, (u - 0.8) / 0.4);
  return s;
});
// 23: «وحتى اللي بطّل في الستين… كسب تلات سنين.»
shot(23, camMove([320, 560, 1.0], [320, 560, 1.04]), function (u, d, t) {
  var s = liv(t, { ash: 0, table: 0, sofa: 0, win: 0 });
  var PO = { tr: -82, th1: 94, sh1: 90, th2: 86, sh2: 92, ua1: 70, fa1: 60, ua2: 96, fa2: 100, hd: 6 }, hw = zHand(260, PO);
  s += zz(260, PO, { who: "old" }) + line(hw[0], hw[1], hw[0] + 16, FY, WOOD, 7) + nb("بطّل في سن ٦٠", 320, 150, (u - 0.1) / 0.4, 20);
  s += lifeBar(u, t, 60, 3, 300);
  s += sparkle(280, 420, t, ease((u - 1.6) / 0.5), 5, 110);
  return s;
});
// 24: «ولو وصلت لحد هنا متنساش تدوس لايك وتابعنا»
shot(24, camMove([320, 540, 1.0], [320, 540, 1.03]), function (u, d, t) {
  var tap = 1.9, s = paper() + pageCard(t, u > tap + 0.15, ease(u / 0.4));
  s += likeIcon(160, 820, (u - 0.9) / 0.4, t);
  var hk = ease((u - 1.3) / 0.6) * (1 - ease((u - tap - 0.4) / 0.5)), press = u > tap - 0.1 && u < tap + 0.25 ? 0.92 : 1;
  s += op(clamp(hk * 3), pointer(470 + (1 - hk) * 160, 660 + (1 - hk) * 260, 1.6 * press, -10));
  s += sparkle(450, 655, t, ease((u - tap - 0.2) / 0.4), 6, 150);
  return s;
});
