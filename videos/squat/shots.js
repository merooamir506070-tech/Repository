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
// القعدة الإفرنجي ولا البلدي: مشهد لكل سطر (0 لـ23)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom].
// رسومات مشتركة: الحمام من الجنب bath() بالإفرنجي toiletW() والبلدي toiletB()، وقطاع الحوض pelSec() (المستقيم والعضلة والزاوية).
// الشخصية: راجل جديد (who "sq"): شعر بني مموّج، دقن قصيرة، قميص موف، بنطلون رمادي غامق.
var FY = 930, MS = 2.6;
var WALLC = "#e9e1cc", TILE = "#dfe8e6", TILEL = "#c5d1ce", FLOORT = "#d9cdb3", CERA = "#f7f6f1", CERAD = "#d9d9d2", WATER = "#8fc3dc", WATERL = "#d3eaf3";
var WALLR = "#d9897f", LUMEN = "#f6d9cf", SLING = "#c4532c", SLINGR = "#e0a08f", BONEC = "#f1e9d4", BLADD = "#f3e3a2", STOOL = "#8a5a36", VEINC = "#7a5a9c", BODYC = "#f2d6c2";
var GOLD = "#d9a92f", SEP = "#e8d5aa", SEPD = "#b99a66", OKG = "#6b8f3c";
function clipC(cx, cy, r, inner) { var id = "cc" + (++CLIPN); return '<clipPath id="' + id + '"><circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(Math.max(0.1, r)) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function clipR(x, y, w, h, inner) { var id = "cr" + (++CLIPN); return '<clipPath id="' + id + '"><rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function clampR(v, a, b) { return Math.max(a, Math.min(b, v)); }
function arcPath(cx, cy, r, a0, a1) { var p0 = [cx + Math.cos(a0 * Math.PI / 180) * r, cy + Math.sin(a0 * Math.PI / 180) * r], p1 = [cx + Math.cos(a1 * Math.PI / 180) * r, cy + Math.sin(a1 * Math.PI / 180) * r]; return "M" + f(p0[0]) + " " + f(p0[1]) + " A" + f(r) + " " + f(r) + " 0 " + (Math.abs(a1 - a0) > 180 ? 1 : 0) + " " + (a1 > a0 ? 1 : 0) + " " + f(p1[0]) + " " + f(p1[1]); }
function sweat(x, y, t, k) { if (k <= 0) return ""; var s = ""; for (var i = 0; i < 3; i++) { var p = (t * 0.9 + i / 3) % 1; s += op(k * (1 - p), G(x + i * 10 - 8, y + p * 30, 0.5, shape("M0 -14 C6 -5 9 0 9 5 A9 9 0 0 1 -9 5 C-9 0 -6 -5 0 -14 Z", WATER, false, 1.6))); } return s; }
function strainLines(x, y, t, k) { if (k <= 0) return ""; var s = ""; for (var i = 0; i < 3; i++) { var a = -150 + i * 30 + Math.sin(t * 9) * 4, r1 = 28 + Math.sin(t * 12 + i) * 3; s += line(x + Math.cos(a * Math.PI / 180) * r1, y + Math.sin(a * Math.PI / 180) * r1, x + Math.cos(a * Math.PI / 180) * (r1 + 14), y + Math.sin(a * Math.PI / 180) * (r1 + 14), ORANGE, 3); } return op(k, s); }
function starsAround(x, y, t, k, n) { if (k <= 0) return ""; var s = ""; n = n || 4; for (var i = 0; i < n; i++) { var a = t * 3 + i / n * 6.283; s += star(x + Math.cos(a) * 34, y + Math.sin(a) * 12, 8, "#f2c14e", t * 90); } return op(k, s); }

// ══════════════ الراجل: وضعيات ══════════════
// legIK: يحط الكعب عند نقطة A (نسبة للحوض، بوحدات الهيكل) والركبة لقدام
function legIK(P, A, A2) {
  var o = {}; for (var k in P) o[k] = P[k];
  function one(Ap) { var d = Math.min(Math.hypot(Ap[0], Ap[1]), LEN.th + LEN.sh - 0.5), a0 = Math.atan2(Ap[1], Ap[0]) * 180 / Math.PI, al = Math.acos(clampR((LEN.th * LEN.th + d * d - LEN.sh * LEN.sh) / (2 * LEN.th * d), -1, 1)) * 180 / Math.PI, th = a0 - al, K = add([0, 0], th, LEN.th); return [th, Math.atan2(Ap[1] - K[1], Ap[0] - K[0]) * 180 / Math.PI]; }
  var a = one(A), b = one(A2 || [A[0] - 4, A[1]]); o.th1 = a[0]; o.sh1 = a[1]; o.th2 = b[0]; o.sh2 = b[1]; return o;
}
var SEATY = FY - 112, HIPW = SEATY - 18, HIPB = FY - 96;   // ارتفاع الحوض على الإفرنجي وعلى البلدي
var PSIT = legIK({ tr: -86, ua1: 72, fa1: 4, ua2: 78, fa2: 8, hd: 4 }, [44, (FY - 8 - HIPW) / MS]);
var PSTRAIN = legIK({ tr: -80, ua1: 58, fa1: -24, ua2: 62, fa2: -20, hd: 14 }, [44, (FY - 8 - HIPW) / MS]);
var PRELAX = legIK({ tr: -94, ua1: 88, fa1: 40, ua2: 92, fa2: 44, hd: -4 }, [52, (FY - 8 - HIPW) / MS]);
var STOOLH = 30;   // الكرسي الصغير بوحدات العالم÷MS
var PLEAN = legIK({ tr: -60, ua1: 52, fa1: 20, ua2: 58, fa2: 24, hd: 22 }, [40, (FY - 8 - 80 - HIPW) / MS]);
var PSQUAT = legIK({ tr: -56, ua1: 62, fa1: -8, ua2: 68, fa2: -4, hd: 22 }, [12, (FY - 30 - HIPB) / MS], [8, (FY - 30 - HIPB) / MS]);
var PSTAND = POSE.STAND;
function man(x, y, P, o) { o = o || {}; o.who = o.who || "sq"; return person(x, y, MS, P, o); }

// ══════════════ الحمام من الجنب ══════════════
// o: wet (أرض مبلولة 0..1)، win (شباك)، dark
function bath(t, o) {
  o = o || {}; var s = R(-600, -600, 1840, FY + 600, WALLC, 0);
  var tl = ""; for (var y = FY - 520; y < FY; y += 52) for (var x = -600; x < 1240; x += 52) tl += R(x, y, 52, 52, TILE, 0.8);
  s += tl + line(-600, FY - 520, 1240, FY - 520, INK, 2.4);
  if (o.win !== 0) s += R(430, 110, 150, 120, "#cfe3ea", 2.6, 3) + line(505, 110, 505, 230, INK, 2) + line(430, 170, 580, 170, INK, 2) + R(420, 230, 170, 12, CERAD, 2);
  s += R(40, 210, 18, 60, "#b9bcc0", 2, 6) + R(20, 260, 60, 120, "#e8b9a0", 2.2, 8) + '<rect x="20" y="260" width="60" height="120" rx="8" fill="url(#hatch)" opacity=".3"/>' + line(20, 300, 80, 300, "#fff", 4, ' opacity=".7"');   // فوطة
  s += R(-600, FY, 1840, 700, FLOORT, 0) + '<rect x="-600" y="' + FY + '" width="1840" height="700" fill="url(#hatch)" opacity=".35"/>' + line(-600, FY, 1240, FY, INK, 3);
  for (var i = -10; i < 26; i++) s += line(i * 60, FY, i * 60 - 40, FY + 120, INK, 1, ' opacity=".25"');
  if (o.wet) for (var j = 0; j < 4; j++) s += op(o.wet, E(120 + j * 130, FY + 26 + (j % 2) * 18, 60, 10, WATERL, 1.6) + E(110 + j * 130, FY + 24 + (j % 2) * 18, 20, 3, "#fff", 0));
  return s;
}
// إفرنجي من الجنب، الوش لليمين. x = نص القاعدة، y = الأرض
function toiletW(x, y) {
  var s = R(x - 120, y - 300, 70, 150, CERA, 2.6, 8) + R(x - 128, y - 312, 86, 16, CERA, 2.4, 6) + R(x - 108, y - 322, 26, 10, "#b9bcc0", 2, 3);   // السيفون
  s += shape("M" + f(x - 60) + " " + f(y) + " L" + f(x + 34) + " " + f(y) + " C" + f(x + 36) + " " + f(y - 40) + " " + f(x + 80) + " " + f(y - 60) + " " + f(x + 82) + " " + f(y - 104) + " L" + f(x - 70) + " " + f(y - 104) + " C" + f(x - 70) + " " + f(y - 70) + " " + f(x - 52) + " " + f(y - 40) + " " + f(x - 60) + " " + f(y) + " Z", CERA, false, 2.6);
  s += '<path d="M' + f(x - 40) + ' ' + f(y - 20) + ' C' + f(x - 30) + ' ' + f(y - 60) + ' ' + f(x + 40) + ' ' + f(y - 70) + ' ' + f(x + 60) + ' ' + f(y - 96) + '" stroke="' + CERAD + '" stroke-width="3" fill="none"/>';
  s += R(x - 78, y - 118, 168, 14, "#f3f1ea", 2.4, 7) + R(x - 84, y - 124, 20, 8, "#b9bcc0", 1.6, 3);   // الكرسي
  return s;
}
// بلدي من الجنب: قاعدة سيراميك في الأرض ومساند للرجلين بخطوط
function toiletB(x, y, wet) {
  var s = R(x - 150, y - 24, 300, 24, CERA, 2.6, 6) + '<rect x="' + f(x - 150) + '" y="' + f(y - 24) + '" width="300" height="24" rx="6" fill="url(#hatch)" opacity=".15"/>';
  s += R(x - 40, y - 26, 80, 10, "#cfd3d0", 2, 5);   // الفتحة
  for (var i = 0; i < 4; i++) { s += line(x - 130 + i * 18, y - 24, x - 136 + i * 18, y - 30, INK, 2); s += line(x + 70 + i * 18, y - 24, x + 64 + i * 18, y - 30, INK, 2); }
  s += R(x + 180, y - 70, 46, 70, "#5b8fb8", 2.4, 8) + R(x + 222, y - 60, 16, 30, "#5b8fb8", 2, 6);   // كوز مية
  return s;
}
function toiletBTop(x, y, s) {   // من فوق (للمقارنة)
  return G(x, y, s || 1, E(0, 0, 70, 110, CERA, 2.6) + E(0, 10, 26, 50, "#cfd3d0", 2) + R(-62, -60, 32, 70, CERAD, 2, 8) + R(30, -60, 32, 70, CERAD, 2, 8));
}
function stoolBox(x, y, k) { k = k == null ? 1 : k; if (k <= 0) return ""; return R(x - 60, y - 80, 120, 80, "#8fb07a", 2.6, 8) + '<rect x="' + f(x - 60) + '" y="' + f(y - 80) + '" width="120" height="80" rx="8" fill="url(#hatch)" opacity=".3"/>' + R(x - 50, y - 92, 100, 16, "#a7c690", 2.2, 6); }

// ══════════════ قطاع الحوض من الجنب (القدام ناحية اليمين) ══════════════
// o: ang (زاوية المستقيم مع القناة بالدرجات)، relax (0 مشدودة، 1 مرتخية)، glow (تلوين العضلة)، stool (مكان الفضلات على المسار 0..1)، veins (انتفاخ العروق 0..1)، push (ضغط من فوق 0..1)، lab (ظهور الأسامي)، straight (خط مستقيم غلط)، arc (رقم الزاوية)
function pelGeo(ang) {
  var J = [-6, 96], R0 = [[-70, -300], [-104, -200], [-108, -90], [-82, 10], [-46, 62], J], dA = 225 - ang, C1 = [J[0] + Math.cos(dA * Math.PI / 180) * 135, J[1] + Math.sin(dA * Math.PI / 180) * 135];
  return { J: J, R: R0, dA: dA, C: C1, path: R0.concat([C1]) };
}
function pelSec(cx, cy, sc, t, o) {
  o = o || {}; var ang = o.ang == null ? 85 : o.ang, g = pelGeo(ang), J = g.J, relax = o.relax || 0, s = "";
  // الجسم
  s += shape("M-230 -340 L-150 -340 C-160 -220 -170 -60 -130 60 C-110 120 -60 170 -20 220 L40 220 C70 180 110 160 150 150 L230 150 L230 -340 Z", BODYC, false, 2.6);
  s += '<path d="M-230 -340 L-150 -340 C-160 -220 -170 -60 -130 60 C-110 120 -60 170 -20 220 L40 220 C70 180 110 160 150 150 L230 150 L230 -340 Z" fill="url(#hatch)" opacity=".12"/>';
  // العضم: العجز والعصعص
  var SAC = [[-140, -320], [-158, -220], [-160, -110], [-140, -10], [-110, 60], [-76, 112]];
  s += tube(SAC, 30, BONEC); for (var i = 0; i < SAC.length - 1; i++) { var m = lp(SAC[i], SAC[i + 1], 0.5); s += circle(m[0], m[1], 2.4, INK, false, 0); }
  // المثانة وعضمة العانة
  s += shape("M40 -40 C40 -110 160 -120 170 -40 C176 20 140 50 100 50 C60 50 40 20 40 -40 Z", BLADD, true, 2.4);
  s += G(150, 112, 1, E(0, 0, 34, 52, BONEC, 2.6) + '<ellipse cx="0" cy="0" rx="34" ry="52" fill="url(#hatch)" opacity=".3"/>', -24);
  // العضلة (الحزام) ملفوفة ورا الوصلة ورايحة لعضمة العانة
  var back = [J[0] - 46 - relax * 26, J[1] + 22 + relax * 26], slCol = relax > 0.5 ? SLINGR : SLING, gl = o.glow || 0;
  var dS = "M132 92 C80 " + f(150 + relax * 20) + " " + f(back[0] + 20) + " " + f(back[1] + 40) + " " + f(back[0]) + " " + f(back[1]) + " C" + f(back[0] - 18) + " " + f(back[1] - 20) + " " + f(J[0] - 34) + " " + f(J[1] - 14) + " " + f(J[0] - 22) + " " + f(J[1] - 20);
  if (gl > 0) s += op(gl * (0.5 + 0.3 * Math.sin(t * 6)), '<path d="' + dS + '" stroke="#ffb27a" stroke-width="34" fill="none" stroke-linecap="round" opacity=".6"/>');
  // المستقيم والقناة: جدار ولُب
  var pinch = clamp((128 - ang) / 42) * (1 - relax * 0.6), P = g.path;
  s += tube(P, 64, WALLR) + '<path d="' + smooth(P) + '" stroke="url(#hatch)" stroke-width="60" fill="none" opacity=".15"/>';
  var RL = g.R.slice(0, -1).concat([lp(g.R[g.R.length - 2], J, 0.55)]), CL = [lp(J, g.C, 0.28), lp(J, g.C, 0.92)];
  s += '<path d="' + smooth(RL) + '" stroke="' + LUMEN + '" stroke-width="30" fill="none" stroke-linecap="round"/>';
  s += '<path d="M' + f(CL[0][0]) + ' ' + f(CL[0][1]) + ' L' + f(CL[1][0]) + ' ' + f(CL[1][1]) + '" stroke="' + LUMEN + '" stroke-width="22" fill="none" stroke-linecap="round"/>';
  var cw = Math.max(1.5, 26 * (1 - pinch)), q0 = RL[RL.length - 1];
  s += '<path d="M' + f(q0[0]) + ' ' + f(q0[1]) + ' L' + f(J[0]) + ' ' + f(J[1]) + ' L' + f(CL[0][0]) + ' ' + f(CL[0][1]) + '" stroke="' + LUMEN + '" stroke-width="' + f(cw) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
  // العروق (الوسائد) حوالين القناة
  var vk = o.veins || 0; if (vk > 0) { var nx = -Math.sin(g.dA * Math.PI / 180), ny = Math.cos(g.dA * Math.PI / 180); [0.62, 0.85].forEach(function (pp, i) { var c = lp(J, g.C, pp), r = 6 + 10 * vk + Math.sin(t * 7 + i) * 1.5 * vk; s += circle(c[0] + nx * 26, c[1] + ny * 26, r, VEINC, false, 1.8) + circle(c[0] - nx * 26, c[1] - ny * 26, r, VEINC, false, 1.8); }); }
  // الحزام نفسه فوق
  s += '<path d="' + dS + '" stroke="' + INK + '" stroke-width="' + f(17 - relax * 3) + '" fill="none" stroke-linecap="round"/><path d="' + dS + '" stroke="' + slCol + '" stroke-width="' + f(13 - relax * 3) + '" fill="none" stroke-linecap="round"/>';
  if (relax < 0.5) for (var k = 0; k < 4; k++) { var pp = along([[132, 92], [70, 150], back, [J[0] - 22, J[1] - 20]], 0.2 + k * 0.2); s += line(pp[0] - 4, pp[1] - 4, pp[0] + 4, pp[1] + 4, "#fff", 1.4, ' opacity=".6"'); }
  // الفضلات
  if (o.stool != null) { var sp = o.stool, q = along(P, sp); s += G(q[0], q[1], 1, E(0, 0, 13, 20, STOOL, 2) + E(-4, -6, 4, 6, "#a87650", 0)); }
  // ضغط من فوق
  if (o.push) s += op(o.push, arrows(t, -40, -330, -60, -200, 3, ORANGE, 70));
  // خط مستقيم غلط
  if (o.straight) s += op(o.straight, '<path d="M-80 -300 L-80 220" stroke="' + ORANGE + '" stroke-width="5" stroke-dasharray="14 10" fill="none"/>');
  // الزاوية
  if (o.arc) { var aU = 225, a1 = g.dA, r = 58; s += op(o.arc, '<path d="' + arcPath(J[0], J[1], r, a1, aU) + '" stroke="' + BLUE + '" stroke-width="5" fill="none"/>' + line(J[0], J[1], J[0] + Math.cos(aU * Math.PI / 180) * 90, J[1] + Math.sin(aU * Math.PI / 180) * 90, BLUE, 2, ' stroke-dasharray="6 5"') + line(J[0], J[1], J[0] + Math.cos(a1 * Math.PI / 180) * 90, J[1] + Math.sin(a1 * Math.PI / 180) * 90, BLUE, 2, ' stroke-dasharray="6 5"')); }
  var L_ = o.lab || {};
  var lb = (L_.rect ? label(-104, -170, 40, -230, "المستقيم", OLIVE, L_.rect, 24) : "") + (L_.sling ? label(back[0], back[1], 40, 270, "العضلة (الحزام)", ORANGE, L_.sling, 24) : "") + (L_.pub ? label(160, 120, 60, 270, "عضمة العانة", GREY, L_.pub, 19) : "") + (L_.sac ? label(-158, -100, -210, -160, "العصعص", GREY, L_.sac, 19) : "") + (L_.bend ? label(J[0], J[1], 120, 300, "الثنية", OLIVE, L_.bend, 24) : "") + (L_.anus ? label(g.C[0], g.C[1], -200, 270, "فتحة الشرج", OLIVE, L_.anus, 21) : "") + (L_.vein ? label(lp(J, g.C, 0.7)[0] + 30, lp(J, g.C, 0.7)[1], 150, 300, "العروق", VEINC, L_.vein, 24) : "");
  return G(cx, cy, sc, s + lb);
}
function angBox(text, x, y, k, col) { return nb(text, x, y, k, 26); }
function miniPose(x, y, P, k, o) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; return G(x, y, k, card(-80, -120, 160, 150, "#f8f2e4") + person(0, 6, 0.75, P, { who: "sq" })); }

// ══════════════ حاجات صغيرة ══════════════
function hose(x, y, w, kink, t) {   // خرطوم مية، kink 0 مفرود 1 مطبوق
  var k = clamp(kink), tip = [0, -150 * k], P = [[-w / 2, 0], [-w * 0.25, -10 * k], lp([-10, -60], [-1, -6], 0), tip, [10, -60 * k], [w * 0.25, -10 * k], [w / 2, 0]];
  if (k < 0.02) P = [[-w / 2, 0], [0, 0], [w / 2, 0]];
  else P = [[-w / 2, 0], [-w * 0.22, -6 * k], [-16 * k, -110 * k], tip, [16 * k, -110 * k], [w * 0.22, -6 * k], [w / 2, 0]];
  var s = R(-w / 2 - 70, -30, 50, 60, "#b9bcc0", 2.4, 6) + R(-w / 2 - 30, -14, 24, 28, "#9fa3a6", 2, 4);   // حنفية
  s += tube(P, 26, "#6f9a3e") + '<path d="' + smooth(P) + '" stroke="#9cc46a" stroke-width="6" fill="none" stroke-linecap="round" opacity=".7"/>';
  if (k > 0.4) s += E(tip[0], tip[1] + 6, 14, 6, "#4f7a2e", 2);
  var flowK = clamp(1 - k * 1.3);
  if (flowK > 0) { for (var i = 0; i < 8; i++) { var p = (t * 1.6 + i / 8) % 1; s += op(flowK * (1 - p), circle(w / 2 + 20 + p * 120, -4 + p * p * 90 + Math.sin(i) * 6, 5, WATER, false, 1.2)); } s += op(flowK, '<path d="M' + f(w / 2 + 8) + ' -4 Q' + f(w / 2 + 80) + ' -14 ' + f(w / 2 + 130) + ' 70" stroke="' + WATER + '" stroke-width="' + f(10 * flowK) + '" fill="none" stroke-linecap="round"/>'); }
  else { var pd = (t * 0.8) % 1; s += op(1 - pd, circle(w / 2 + 12, 10 + pd * 60, 4, WATER, false, 1.2)); }
  return G(x, y, 1, s);
}
function stopwatch(x, y, r, sec, col, k, done) {
  k = pop(k == null ? 1 : k); if (k <= 0) return ""; var a = (sec % 60) / 60 * 6.283 - 1.5708, mm = Math.floor(sec / 60), ss = Math.floor(sec % 60);
  var g = R(-14, -r - 26, 28, 18, INK, 0, 4) + circle(0, 0, r + 8, col, false, 3) + circle(0, 0, r, "#f8f2e4", false, 2.4);
  for (var i = 0; i < 12; i++) { var b = i / 12 * 6.283; g += line(Math.cos(b) * r * 0.84, Math.sin(b) * r * 0.84, Math.cos(b) * r * 0.95, Math.sin(b) * r * 0.95, INK, 2.4); }
  g += '<path d="M0 0 L0 ' + f(-r * 0.8) + ' A' + f(r * 0.8) + ' ' + f(r * 0.8) + ' 0 ' + ((sec % 60) > 30 ? 1 : 0) + ' 1 ' + f(Math.cos(a) * r * 0.8) + ' ' + f(Math.sin(a) * r * 0.8) + ' Z" fill="' + col + '" opacity=".3"/>';
  g += line(0, 0, Math.cos(a) * r * 0.78, Math.sin(a) * r * 0.78, INK, 4) + circle(0, 0, 6, INK, false, 0);
  g += nb(ar(mm) + ":" + ar(ss < 10 ? "0" + ss : ss), 0, r + 56, 1, 24);
  if (done) g += check(r * 0.8, -r * 0.8, done);
  return G(x, y, k, g);
}
function scale2(x, y, lean, t, lt, rt) {   // ميزان بكفتين
  var a = lean * 14, s = shape("M" + f(x - 40) + " " + f(y + 230) + " L" + f(x + 40) + " " + f(y + 230) + " L" + f(x + 12) + " " + f(y + 200) + " L" + f(x + 8) + " " + f(y) + " L" + f(x - 8) + " " + f(y) + " L" + f(x - 12) + " " + f(y + 200) + " Z", GOLD, true, 2.4);
  var c = Math.cos(a * Math.PI / 180), sn = Math.sin(a * Math.PI / 180), L0 = [x - 190 * c, y - 190 * sn], R0 = [x + 190 * c, y + 190 * sn];
  s += line(L0[0], L0[1], R0[0], R0[1], INK, 12) + line(L0[0], L0[1], R0[0], R0[1], GOLD, 7) + circle(x, y, 12, GOLD, false, 2.4);
  [[L0, lt], [R0, rt]].forEach(function (q) { var p = q[0]; s += line(p[0], p[1], p[0] - 60, p[1] + 110, INK, 2) + line(p[0], p[1], p[0] + 60, p[1] + 110, INK, 2) + shape("M" + f(p[0] - 80) + " " + f(p[1] + 110) + " L" + f(p[0] + 80) + " " + f(p[1] + 110) + " C" + f(p[0] + 70) + " " + f(p[1] + 150) + " " + f(p[0] - 70) + " " + f(p[1] + 150) + " " + f(p[0] - 80) + " " + f(p[1] + 110) + " Z", GOLD, false, 2.4) + q[1](p[0], p[1] + 108); });
  return s;
}
function preg(x, y, s, t) {   // ست حامل بطرحة من الجنب
  var g = shape("M-30 -150 C-34 -110 -40 -60 -46 0 L46 0 C48 -30 64 -60 66 -90 C68 -116 40 -130 30 -150 Z", "#8fa7c4", true, 2.4);   // فستان وبطن
  g += E(4, -168, 28, 34, "#c98a8a", 2.4) + E(14, -166, 17, 21, SKINB, 1.8) + circle(22, -170, 1.6, INK, false, 0) + '<path d="M20 -158 q4 2 7 0" stroke="#9a5a4a" stroke-width="1.4" fill="none"/>';   // طرحة ووش
  g += '<path d="M10 -130 C30 -110 46 -94 52 -80" stroke="' + INK + '" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M10 -130 C30 -110 46 -94 52 -80" stroke="#8fa7c4" stroke-width="8" fill="none" stroke-linecap="round"/>' + circle(54, -78, 6, SKINB, false, 1.6);
  g += R(-34, -4, 28, 8, "#5a4a3e", 1.6, 3) + R(4, -4, 28, 8, "#5a4a3e", 1.6, 3);
  return G(x, y, s, g, Math.sin(t * 2) * 1);
}
function bandage(x, y, s) { return G(x, y, s || 1, R(-16, -10, 32, 20, "#f8f2e4", 1.6, 3) + line(-10, 0, 10, 0, "#c0392b", 2) + line(0, -6, 0, 6, "#c0392b", 2)); }
function cane(x, y, s) { return G(x, y, s || 1, '<path d="M0 0 L0 -150 C0 -172 -24 -172 -24 -152" stroke="' + INK + '" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M0 0 L0 -150 C0 -172 -24 -172 -24 -152" stroke="#8a5a36" stroke-width="5" fill="none" stroke-linecap="round"/>'); }
function personIcon(x, y, s, col) { return G(x, y, s, circle(0, -44, 14, col, false, 2) + shape("M-20 0 L-16 -26 C-14 -32 14 -32 16 -26 L20 0 Z", col, false, 2)); }
function castle(x, y, s) {
  var g = R(-160, -160, 320, 160, SEP, 2.6) + '<rect x="-160" y="-160" width="320" height="160" fill="url(#hatch)" opacity=".25"/>';
  [-160, 100].forEach(function (tx) { g += R(tx, -260, 60, 260, SEP, 2.6); for (var i = 0; i < 3; i++) g += R(tx + i * 22, -280, 16, 22, SEP, 2.2); });
  for (var j = 0; j < 7; j++) g += R(-150 + j * 44, -182, 24, 22, SEP, 2.2);
  g += shape("M-34 0 L-34 -70 C-34 -110 34 -110 34 -70 L34 0 Z", SEPD, false, 2.4) + R(-130, -270 + 60, 20, 30, SEPD, 2) + R(120, -210, 20, 30, SEPD, 2);
  g += line(130, -260, 130, -340, INK, 3) + shape("M130 -340 L190 -322 L130 -304 Z", "#b8483e", false, 2);
  return G(x, y, s, g);
}
function crown(x, y, s, t) { return G(x, y, s, shape("M-40 0 L-46 -40 L-22 -18 L0 -50 L22 -18 L46 -40 L40 0 Z", GOLD, true, 2.6) + circle(0, -50, 6, "#b8483e", false, 1.6) + circle(-46, -40, 5, "#5b8fb8", false, 1.4) + circle(46, -40, 5, "#5b8fb8", false, 1.4) + R(-42, -2, 84, 12, GOLD, 2.2, 3), Math.sin(t * 2) * 4); }
function oldToilet(x, y, t, flush) {   // حمام خشب بسيفون عالي (١٥٩٦)
  var s = R(x - 90, y - 120, 180, 120, "#a8763f", 2.6, 6) + '<rect x="' + f(x - 90) + '" y="' + f(y - 120) + '" width="180" height="120" rx="6" fill="url(#hatch)" opacity=".35"/>' + R(x - 100, y - 134, 200, 18, "#c9965a", 2.4, 6) + E(x, y - 128, 50, 6, "#5a3a22", 1.6);
  s += R(x - 70, y - 470, 140, 90, "#9fa6a8", 2.6, 6) + line(x + 40, y - 380, x + 40, y - 134, INK, 9) + line(x + 40, y - 380, x + 40, y - 134, "#9fa6a8", 5) + line(x - 50, y - 420, x - 90, y - 380, INK, 3) + circle(x - 92, y - 376, 8, GOLD, false, 2);
  if (flush > 0) for (var i = 0; i < 5; i++) { var p = (t * 1.6 + i / 5) % 1; s += op(flush * (1 - p), circle(x + 40, y - 380 + p * 240, 5, WATER, false, 1.2)); }
  return s;
}
function laughFig(x, y, s, t, col, ph) { var b = Math.abs(Math.sin(t * 8 + ph)) * 6; return G(x, y - b, s, shape("M-26 0 L-20 -70 C-18 -84 18 -84 20 -70 L26 0 Z", col, true, 2.4) + circle(0, -104, 24, SKINB, false, 2.2) + '<path d="M-10 -100 q10 12 20 0 Z" fill="#7a3a33" stroke="' + INK + '" stroke-width="1.6"/>' + '<path d="M-12 -112 q4 -4 8 0 M4 -112 q4 -4 8 0" stroke="' + INK + '" stroke-width="2" fill="none"/>' + line(-20, -64, -44, -90 - b, INK, 6) + line(20, -64, 44, -90 - b, INK, 6)); }
function uniBuilding(x, y, s) { var g = R(-150, -120, 300, 120, "#e6d8bd", 2.6) + shape("M-170 -120 L0 -190 L170 -120 Z", "#b8483e", true, 2.6); for (var i = 0; i < 5; i++) g += R(-130 + i * 56, -100, 28, 100, "#f8f2e4", 2); return G(x, y, s, g + R(-180, -6, 360, 14, "#c9b998", 2.2)); }

// ══════════════ المشاهد ══════════════
var WX = 230, BXq = 430;   // مكان الإفرنجي والبلدي
// 0: «الإفرنجي ولا البلدي… مين الأحسن؟» شاشة مقسومة
shot(0, camMove([320, 600, 1.0], [320, 620, 1.06]), function (u, d, t) {
  var s = bath(t, { win: 0 });
  var R1 = toiletW(450, FY) + man(450 + 2, HIPW, lerpPose(PSIT, PRELAX, 0.3 + 0.2 * Math.sin(t * 1.4)), {});
  var L1 = toiletB(90, FY) + man(70, HIPB, PSQUAT, {});
  s += clipR(-600, -600, 920, 2000, L1) + clipR(320, -600, 920, 2000, R1);
  s += line(320, 80, 320, 1100, INK, 5) + tag("إفرنجي", 480, 210, (u - 0.2) / 0.4, BLUE, 30) + tag("بلدي", 160, 210, (u - 0.8) / 0.4, OLIVE, 30);
  s += pbub(320, 420, (u - 1.4) / 0.4, circle(0, 0, 48, ORANGE, false, 3) + T("؟", 0, 26, 70, "#fff", 900));
  return s;
});
// 1: «ليه في ناس بتقول إن البلدي هو الطبيعي؟»
shot(1, camMove([400, 640, 1.2], [420, 660, 1.3]), function (u, d, t) {
  var s = bath(t, {}) + toiletB(BXq, FY) + man(BXq - 6, HIPB, PSQUAT, {});
  s += bubble("البلدي هو الطبيعي!", 300, 330, (u - 0.3) / 0.4, 28, 60) + qMark(560, 450, (u - 1.2) / 0.4, t, 0.8);
  return s;
});
// 2: «آخر جزء في المصران مش ماشي على خط مستقيم»
shot(2, camMove([320, 560, 0.95], [300, 600, 1.05]), function (u, d, t) {
  var s = paper() + pelSec(320, 560, 0.95, t, { ang: 88, straight: clamp((u - 0.3) / 0.4) * (u < 2.6 ? 1 : 1 - clamp((u - 2.6) / 0.4)), lab: { rect: ease((u - 2.4) / 0.8), sac: ease((u - 3) / 0.8) } });
  s += crossMark(240, 300, 1.2, (u - 1.4) / 0.35) + tag("مش مستقيم!", 330, 160, (u - 1.8) / 0.4, ORANGE, 30);
  return s;
});
// 3: «فيه عضلة ملفوفة حوالين المستقيم زي الحزام»
shot(3, camMove([320, 600, 1.0], [320, 620, 1.08]), function (u, d, t) {
  return paper() + pelSec(320, 560, 0.95, t, { ang: 88, glow: ease((u - 0.3) / 0.6), lab: { rect: 1, sling: ease((u - 0.6) / 0.8), pub: ease((u - 1.2) / 0.8) } });
});
// 4: «بتشد المستقيم لقدام وبتعمل ثنية، زي خرطوم المية»
shot(4, camMove([320, 600, 1.0], [320, 600, 1.05]), function (u, d, t) {
  var k = ease((u - 0.3) / 1.2), s = paper() + pelSec(330, 420, 0.85, t, { ang: lerp(140, 85, k), glow: 0.6, lab: { bend: ease((u - 1.4) / 0.6) } });
  s += arrow(400, 560, 470, 540, ORANGE, 5, k) + card(40, 690, 560, 300, "#f8f2e4") + hose(300, 900, 320, ease((u - 2.4) / 0.8), t);
  return s;
});
// 5: «الثنية هي اللي بتمسكك طول اليوم وإنت واقف أو قاعد»
shot(5, camMove([320, 600, 1.0], [320, 600, 1.04]), function (u, d, t) {
  var ph = (Math.sin(t * 1.6) + 1) / 2, P = lerpPose(PSTAND, legIK({ tr: -86, ua1: 72, fa1: 4, ua2: 78, fa2: 8, hd: 4 }, [44, 44]), ph);
  var s = paper() + pelSec(380, 520, 0.9, t, { ang: 86, glow: 0.4, stool: 0.36 + 0.02 * Math.sin(t * 3), lab: { bend: ease((u - 0.3) / 0.6) } });
  s += G(110, 880 - ph * 40, 1, card(-90, -440, 180, 470, "#f8f2e4") + person(0, -170 + ph * 70, 1.5, P, { who: "sq" }));
  s += pbub(410, 660, (u - 1.0) / 0.4, R(-26, -10, 52, 40, GOLD, 2.4, 6) + '<path d="M-16 -10 L-16 -24 C-16 -44 16 -44 16 -24 L16 -10" stroke="' + INK + '" stroke-width="5" fill="none"/>' + circle(0, 8, 5, INK, false, 0));
  return s;
});
// 6: «على الإفرنجي الزاوية حوالي تمانين لتسعين درجة»
shot(6, camMove([300, 600, 1.0], [300, 600, 1.04]), function (u, d, t) {
  var s = bath(t, {}) + toiletW(170, FY) + man(172, HIPW, PSIT, {});
  s += G(0, 0, 1, card(320, 170, 300, 400, "#f8f2e4")) + clipR(324, 174, 292, 392, pelSec(470, 330, 0.52, t, { ang: 86, arc: ease((u - 0.6) / 0.6) }));
  s += angBox("٨٠–٩٠°", 470, 520, (u - 1.2) / 0.4) + line(240, HIPW, 330, 420, INK, 2, ' stroke-dasharray="6 6"');
  return s;
});
// 7: «الخرطوم لسه مطبوق شوية، فبتضطر تزق»
shot(7, camMove([320, 600, 1.0], [320, 610, 1.05]), function (u, d, t) {
  var stuck = 0.62 + 0.03 * Math.sin(t * 8);
  var s = paper() + pelSec(320, 520, 0.95, t, { ang: 86, push: ease((u - 0.6) / 0.4), stool: stuck, lab: { bend: 1 } });
  s += G(520, 860, 1, card(-100, -170, 200, 200, "#f8f2e4") + person(0, -30, 0.9, PSTRAIN, { who: "sq" }) + sweat(30, -150, t, 1) + strainLines(18, -138, t, 1));
  s += tag("بتزق!", 150, 860, (u - 0.9) / 0.4, ORANGE, 32);
  return s;
});
// 8: «لما بتقعد بلدي وركبك قريبة من صدرك، العضلة بترتخي»
shot(8, camMove([300, 600, 1.0], [300, 600, 1.04]), function (u, d, t) {
  var k = ease((u - 0.8) / 1.2), s = bath(t, {}) + toiletB(200, FY) + man(194, HIPB, PSQUAT, {});
  s += label(240, 640, 140, 470, "الركب قريبة من الصدر", BLUE, ease((u - 0.3) / 0.6), 20);
  s += card(330, 150, 290, 420, "#f8f2e4") + clipR(334, 154, 282, 412, pelSec(470, 330, 0.5, t, { ang: lerp(86, 105, k), relax: k }));
  s += tag("بترتخي", 475, 610, (u - 1.6) / 0.4, OLIVE, 28);
  return s;
});
// 9: «الزاوية بتفتح لحد مية وعشرين درجة، والطريق بيبقى شبه مستقيم»
shot(9, camMove([320, 580, 1.0], [320, 600, 1.05]), function (u, d, t) {
  var k = ease((u - 0.3) / 1.6), a = Math.round(lerp(86, 120, k)), s = paper() + pelSec(320, 520, 1.0, t, { ang: lerp(86, 120, k), relax: 1, arc: 1, stool: clamp((u - 2.2) / 2) * 0.7 + 0.25 });
  s += angBox(ar(a) + "°", 430, 760, 1) + miniPose(520, 230, PSQUAT, (u - 0.2) / 0.4);
  return s;
});
// 10: «دراسة ٢٠٠٣: بلدي في حوالي خمسين ثانية»
shot(10, camMove([320, 560, 1.0], [320, 560, 1.04]), function (u, d, t) {
  var s = paper() + nb("دراسة سنة ٢٠٠٣", 320, 170, (u - 0.1) / 0.4, 24);
  s += miniPose(470, 440, PSQUAT, (u - 0.4) / 0.4) + miniPose(170, 440, PSIT, (u - 0.6) / 0.4);
  var sec = clamp((u - 1.0) / 2.6) * 51; s += stopwatch(470, 690, 100, sec, OKG, (u - 0.8) / 0.4, sec >= 50.9 ? (u - 3.7) / 0.4 : 0) + stopwatch(170, 690, 100, sec * 1.0, ORANGE, (u - 0.9) / 0.4);
  return s;
});
// 11: «وعلى الإفرنجي أخدوا أكتر من دقيقتين، وزقوا أكتر»
shot(11, camMove([320, 600, 1.0], [300, 610, 1.06]), function (u, d, t) {
  var sec = 51 + clamp(u / 2.4) * 80, s = paper() + miniPose(470, 440, PSQUAT, 1) + G(170, 440, 1, card(-80, -120, 160, 150, "#f8f2e4") + person(0, 6, 0.75, PSTRAIN, { who: "sq" }) + sweat(24, -100, t, 1));
  s += stopwatch(470, 690, 100, 51, OKG, 1, 1) + stopwatch(170, 690, 100, sec, ORANGE, 1);
  s += tag("+٢ دقيقة", 170, 960, (u - 1.4) / 0.4, ORANGE, 28);
  return s;
});
// 12: «الزق الكتير بيضغط على عروق فتحة الشرج، وده مرتبط بالبواسير»
shot(12, camMove([320, 700, 1.25], [330, 740, 1.45]), function (u, d, t) {
  var v = ease((u - 0.8) / 1.2);
  return paper() + pelSec(320, 520, 1.0, t, { ang: 86, push: 1, veins: v, lab: { anus: ease((u - 0.3) / 0.6), vein: ease((u - 1.6) / 0.6) } }) + nb("البواسير", 330, 900, (u - 2.4) / 0.4, 24);
});
// 13: «يبقى البلدي كسب؟ مش بالظبط»
shot(13, camMove([320, 580, 1.0], [320, 580, 1.04]), function (u, d, t) {
  var lean = u < 1.0 ? ease(u / 0.8) : 1 - ease((u - 1.0) / 0.6) + Math.sin(t * 6) * 0.15 * clamp(u - 1.0);
  var s = paper() + scale2(320, 380, lean, t, function (x, y) { return G(x, y - 50, 0.38, toiletW(0, 120)); }, function (x, y) { return toiletBTop(x, y - 40, 0.45); });
  s += tag("مش بالظبط!", 320, 820, (u - 1.1) / 0.4, ORANGE, 32);
  return s;
});
// 14: «صعب على كبار السن واللي عندهم خشونة في الركبة»
shot(14, camMove([320, 600, 1.0], [300, 620, 1.1]), function (u, d, t) {
  var k = ease((u - 0.4) / 1.4) * 0.55, P = lerpPose(PSTAND, legIK({ tr: -70, ua1: 30, fa1: 10, ua2: 40, fa2: 20, hd: 10 }, [10, 60]), k + 0.05 * Math.sin(t * 5));
  var s = bath(t, {}) + toiletB(300, FY) + man(300, lerp(FY - 236, FY - 170, k), P, { who: "old" });
  var kn = jw(300, lerp(FY - 236, FY - 170, k), MS, P, "K1"); s += cane(420, FY, 1.2);
  s += op(ease((u - 1.0) / 0.4), circle(kn[0], kn[1], 34 + 4 * Math.sin(t * 8), "url(#glowO)", false, 0)) + starsAround(kn[0], kn[1] - 10, t, ease((u - 1.2) / 0.4), 3);
  s += label(kn[0], kn[1], 500, 480, "خشونة", ORANGE, ease((u - 1.6) / 0.6), 26);
  return s;
});
// 15: «الحامل، واللي عامل عملية، واللي بيدوخ لما يقوم فجأة»
shot(15, camMove([320, 580, 1.0], [320, 580, 1.04]), function (u, d, t) {
  var s = paper(), cards = [[530, "الحامل"], [320, "بعد عملية"], [110, "بيدوخ"]];
  cards.forEach(function (c, i) {
    var k = pop((u - 0.2 - i * 0.8) / 0.4); if (k <= 0) return;
    var inner = card(-95, -300, 190, 420, "#f8f2e4");
    if (i === 0) inner += preg(0, 80, 1.2, t);
    if (i === 1) inner += person(0, -40, 1.25, lerpPose(PSTAND, { tr: -80, th1: 92, sh1: 90, th2: 86, sh2: 90, ua1: 60, fa1: 150, ua2: 70, fa2: 160, hd: 14 }, 1), { who: "nw" }) + bandage(10, -80, 1.2);
    if (i === 2) inner += person(0, -40, 1.25, lerpPose(PSTAND, POSE.DIZZY, 0.6 + 0.2 * Math.sin(t * 3)), { who: "sq", eyes: 0 }) + starsAround(4, -170, t, 1, 4);
    s += G(c[0], 520, k, inner + T(c[1], 0, 160, 30, ORANGE, 900));
  });
  return s;
});
// 16: «وأرضيته المبلولة ممكن تتزحلق عليها»
shot(16, camMove([320, 640, 1.05], [320, 680, 1.15]), function (u, d, t) {
  var sl = ease((u - 0.6) / 0.8), P = lerpPose(PSTAND, { tr: -110, th1: 40, sh1: 20, th2: 100, sh2: 110, ua1: -120, fa1: -150, ua2: -60, fa2: -30, hd: -10 }, sl);
  var s = bath(t, { wet: 1 }) + toiletB(330, FY) + man(260 + sl * 30, FY - 236 + sl * 70, P, {});
  s += warnSign(520, 400, 1.3, t) + tag("أرض مبلولة", 520, 520, (u - 1.0) / 0.4, BLUE, 26);
  for (var i = 0; i < 3; i++) { var p = (t * 1.2 + i / 3) % 1; s += op(sl * (1 - p), circle(300 + i * 40, FY - 20 - p * 40, 6, WATER, false, 1.4)); }
  return s;
});
// 17: «والإفرنجي أريح بكتير»
shot(17, camMove([260, 600, 1.05], [260, 610, 1.12]), function (u, d, t) {
  var s = bath(t, {}) + toiletW(220, FY) + man(222, HIPW, lerpPose(PSIT, PRELAX, ease((u - 0.3) / 0.8)), {});
  s += check(430, 420, (u - 1.0) / 0.4) + tag("أريح", 430, 540, (u - 1.3) / 0.4, OKG, 32) + zzz(330, 360, t, 0);
  return s;
});
// 18: «الحل: كرسي صغير تحت رجليك وإنت على الإفرنجي»
shot(18, camMove([300, 620, 1.0], [320, 660, 1.12]), function (u, d, t) {
  var k = ease((u - 0.6) / 0.8), sx = lerp(620, 350, k), P = lerpPose(PSIT, legIK({ tr: -86, ua1: 72, fa1: 4, ua2: 78, fa2: 8, hd: 4 }, [44, (FY - 8 - 80 - HIPW) / MS]), ease((u - 1.4) / 0.6));
  var s = bath(t, {}) + toiletW(220, FY) + stoolBox(sx, FY, 1) + man(222, HIPW, P, {});
  s += label(sx + 40, FY - 60, 500, 600, "كرسي صغير", OLIVE, ease((u - 1.8) / 0.6), 26);
  return s;
});
// 19: «ارفع رجليك لحد ما ركبك تبقى أعلى من وسطك، وميّل لقدام»
shot(19, camMove([300, 620, 1.1], [300, 640, 1.2]), function (u, d, t) {
  var k = ease((u - 1.6) / 0.8), P0 = legIK({ tr: -86, ua1: 72, fa1: 4, ua2: 78, fa2: 8, hd: 4 }, [44, (FY - 8 - 80 - HIPW) / MS]), P = lerpPose(P0, PLEAN, k);
  var s = bath(t, {}) + toiletW(220, FY) + stoolBox(350, FY, 1) + man(222, HIPW, P, {});
  var kn = jw(222, HIPW, MS, P, "K1"); s += line(150, HIPW, 470, HIPW, BLUE, 2.4, ' stroke-dasharray="8 6"') + op(ease((u - 0.4) / 0.4), arrow(kn[0] + 40, HIPW, kn[0] + 40, kn[1], ORANGE, 5, ease((u - 0.4) / 0.6)));
  s += label(kn[0], kn[1], 500, 560, "الركبة أعلى", ORANGE, ease((u - 0.8) / 0.6), 22) + label(222, HIPW, 80, 560, "الوسط", BLUE, ease((u - 0.6) / 0.6), 22);
  s += op(k, arrow(200, 520, 270, 560, OLIVE, 5, k)) + tag("ميّل لقدام", 260, 420, (u - 2.4) / 0.4, OLIVE, 26);
  return s;
});
// 20: «إنت قاعد مرتاح، وعضلتك فاكرة إنك قاعد بلدي»
shot(20, camMove([320, 600, 1.0], [320, 600, 1.04]), function (u, d, t) {
  var s = bath(t, {}) + toiletW(170, FY) + stoolBox(300, FY, 1) + man(172, HIPW, PLEAN, {});

  s += card(340, 160, 280, 400, "#f8f2e4") + clipR(344, 164, 272, 392, pelSec(480, 330, 0.5, t, { ang: 116, relax: 1, arc: 1 }));
  s += angBox("مفتوحة", 480, 530, (u - 0.8) / 0.4) + miniPose(540, 760, PSQUAT, (u - 1.4) / 0.4) + tag("زي البلدي", 540, 830, (u - 1.8) / 0.4, OLIVE, 24);
  return s;
});
// 21: «جامعة أوهايو: ٩٠٪ قالوا إنهم زقوا أقل»
shot(21, camMove([320, 580, 1.0], [320, 580, 1.04]), function (u, d, t) {
  var s = paper() + uniBuilding(320, 330, (pop((u - 0.1) / 0.4)) * 1) + nb("جامعة أوهايو", 320, 390, (u - 0.4) / 0.4, 22);
  for (var i = 0; i < 10; i++) { var on = i < 9 && u > 1.2 + i * 0.12; s += personIcon(95 + (i % 5) * 112, 560 + Math.floor(i / 5) * 140, pop((u - 0.6 - i * 0.05) / 0.3), on ? OKG : PUTTY); }
  var k = ease((u - 1.2) / 1.6); s += R(80, 820, 480, 50, "#ece2cc", 2.4, 25) + (k > 0.02 ? R(80, 820, 480 * 0.9 * k, 50, OKG, 2.4, 25) : "") + T(ar(Math.round(90 * k)) + "٪", 320, 932, 52, OKG, 900);
  return s;
});
// 22: «أول حمام إفرنجي بسيفون سنة ١٥٩٦ لملكة إنجلترا»
shot(22, camMove([320, 600, 1.0], [320, 620, 1.08]), function (u, d, t) {
  var s = R(-600, -600, 1840, 2200, "#efe0bd", 0) + '<rect x="-600" y="-600" width="1840" height="2200" fill="url(#grid)" opacity=".5"/>' + R(-600, FY, 1840, 700, "#cdb98d", 0) + line(-600, FY, 1240, FY, INK, 3);
  s += castle(160, FY, 0.9) + oldToilet(450, FY, t, ease((u - 1.4) / 0.4)) + crown(450, 300, pop((u - 2.2) / 0.4) * 1.3, t) + sparkle(450, 280, t, ease((u - 2.4) / 0.4), 5, 80);
  s += nb("سنة ١٥٩٦", 320, 170, (u - 0.6) / 0.4, 26);
  return s;
});
// 23: «الناس ضحكت عليه، والفكرة ما انتشرتش غير بعد قرنين»
shot(23, camMove([320, 600, 1.0], [320, 600, 1.04]), function (u, d, t) {
  var s = paper(), k = ease((u - 1.6) / 1.6), yr = Math.round(lerp(1596, 1775, k));
  s += laughFig(120, 600, 1.4, t, "#8fa7c4", 0) + laughFig(260, 620, 1.3, t, "#c9965a", 1.3) + bubble("هههه", 190, 280, (u - 0.2) / 0.4, 30, -20);
  s += G(470, 460, 1, card(-110, -140, 220, 260, "#f8f2e4") + R(-110, -140, 220, 56, "#b8483e", 2.6, 14) + T(ar(yr), 0, 50, 64, INK, 900));
  s += tag("قرنين تقريبًا", 470, 820, (u - 2.8) / 0.4, ORANGE, 30);
  return s;
});
