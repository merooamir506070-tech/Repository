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
  else if (o.worry) body += '<path d="M22 -355 q7 -6 14 0" stroke="#b8434f" stroke-width="3" fill="none" stroke-linecap="round"/>' + line(16, -404, 32, -396, HAIRS, 3) + op(0.5 + 0.5 * Math.sin(t * 3), dropS(-20, -390, 0.28, "#bfe0ef"));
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

// دكتور من قدام (من فيديو الغشاء)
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
// التشنج المهبلي (النسخة التانية): مشهد لكل سطر (0 لـ33)، على الورق الكريمي برسم وطريقة شرح جديدة.
// الشرح بالتشبيه: عضلات قاع الحوض = «حارس البوابة» guard() عند بوابة gate()، والسايل = «زيت المفصلة» hinge().
// التشريح من قدام: frontPelvis() (الرحم والأنابيب في النص، والعضلات على شكل قمع تحت). مشاهد كتير متقسمة كارتين: التشبيه فوق والتشريح تحت.
// العالم 640×1045، والكاميرا [x, y, zoom] والنص (320, 522). الست رقم ٢ mama() في الأوضة.

var SKINP = "#f1d2bd", UTER = "#d98c86", UTERD = "#b86a66", CAV = "#9c4a4c", VAG = "#e7a3a6", VAGD = "#c97b80";
var MUS = "#c9584e", MUSR = "#a8262a", MUSOK = "#8fae6a", FLU = "#8cc4e0", DRY = "#d9b48f", HYM = "#f6cfcb", HOLE = "#7a3a3e";
var COATW = "#fbfaf2";
var STONE = "#d8cbb0", STONED = "#b9a988", DOOR = "#b98a54", DOORD = "#8f6638", UNIF = "#5b7fa6", UNIFD = "#46658a", HELM = "#9aa3ab", RUST = "#a8582e";

// ── كارت فيه رسمة مقصوصة جواه ──
function panel(x, y, w, h, inner, k, title, tcol) {
  k = pop(k == null ? 1 : k); if (k <= 0) return ""; var d = "M" + x + " " + y + " h" + w + " v" + h + " h" + (-w) + " Z";
  var g = R(x + 5, y + 6, w, h, INK, 0, 14) + R(x, y, w, h, "#f8f2e4", 2.6, 14) + clipD(d, '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="url(#grid)" opacity=".5"/>' + inner) + R(x, y, w, h, "none", 2.6, 14);
  if (title) g += R(x + 14, y - 18, title.length * 15 + 30, 36, tcol || INK, 2, 18) + T(title, x + 29 + title.length * 7.5, y + 8, 22, "#fff", 800);
  var cx = x + w / 2, cy = y + h / 2; return G(cx, cy, k, G(-cx, -cy, 1, g));
}

// ── الحوض من قدام ──
// o.tight (0 مرتاحة .. 1 تشنج)، o.mcol لون العضلة، o.hl: "mus" | "open" | "barth" | "hym"، o.fluid، o.dry، o.fric، o.pain، o.infl، o.breath، o.barth (ظهور الغدد 0..1)
function frontPelvis(x, y, s, t, o) {
  o = o || {}; var g = "", pulse = 0.55 + 0.45 * Math.sin(t * 4), tight = clamp(o.tight || 0), br = o.breath ? Math.sin(t * 2) * 8 : 0;
  // الجلد (وسط الجسم من قدام)
  var BODY = "M-230 -260 C-250 -120 -270 0 -250 100 C-230 190 -150 250 0 262 C150 250 230 190 250 100 C270 0 250 -120 230 -260 Z";
  g += shape(BODY, SKINP, false, 3) + clipD(BODY, '<rect x="-300" y="-300" width="600" height="600" fill="url(#hatch)" opacity=".15"/>');
  // عضم الحوض: الجناحين، والجزء اللي تحت، وقوس العانة
  var wing = "M-60 -60 C-120 -80 -200 -110 -215 -200 C-200 -150 -150 -120 -120 -100 C-150 -40 -160 40 -130 110 L-90 120 C-110 60 -100 -10 -60 -60 Z";
  g += shape(wing, BONE, true, 2.6) + '<g transform="scale(-1 1)">' + shape(wing, BONE, true, 2.6) + '</g>';
  g += shape("M-130 110 C-110 170 -60 196 -18 200 L-14 182 C-50 176 -84 156 -96 116 Z", BONE, false, 2.4) + '<g transform="scale(-1 1)">' + shape("M-130 110 C-110 170 -60 196 -18 200 L-14 182 C-50 176 -84 156 -96 116 Z", BONE, false, 2.4) + '</g>';
  // الرحم والأنابيب والمبايض
  g += '<path d="M-44 -150 C-90 -170 -120 -150 -140 -110 M44 -150 C90 -170 120 -150 140 -110" stroke="' + UTERD + '" stroke-width="9" fill="none" stroke-linecap="round"/>' + E(-150, -96, 24, 16, "#f0c9a8", 2.2) + E(150, -96, 24, 16, "#f0c9a8", 2.2);
  g += shape("M-56 -170 C-60 -200 60 -200 56 -170 C54 -120 34 -86 16 -60 L-16 -60 C-34 -86 -54 -120 -56 -170 Z", UTER, true, 2.8) + shape("M-34 -164 C-30 -176 30 -176 34 -164 C28 -130 14 -100 4 -80 L-4 -80 C-14 -100 -28 -130 -34 -164 Z", CAV, false, 1.6);
  // المهبل: قناة من عنق الرحم لتحت، وبتضيق عند العضلة مع الشد
  var dry = clamp(o.dry || 0), vc = dry > 0 ? mix(VAG, DRY, dry) : VAG, vw = 30, nw = 30 - 20 * tight;
  g += shape("M-16 -62 L16 -62 L" + f(vw / 2 + 4) + " 60 L" + f(nw / 2 + 2) + " 150 L" + f(nw / 2) + " 196 L" + f(-nw / 2) + " 196 L" + f(-nw / 2 - 2) + " 150 L" + f(-vw / 2 - 4) + " 60 Z", vc, false, 2.6);
  g += line(0, -50, 0, 190, VAGD, 2.4, ' stroke-dasharray="2 7"');
  if (dry > 0.3) for (var c = 0; c < 5; c++) g += op(dry, '<path d="M' + (c % 2 ? 4 : -14) + ' ' + (-20 + c * 40) + ' l5 -4 l5 6 l5 -5" stroke="#8a5a3a" stroke-width="2" fill="none"/>');
  // عضلات قاع الحوض: قمع من الجنبين لحد الفتحة
  var mc = o.mcol || (tight > 0.5 ? MUSR : MUS), th = 26 + 16 * tight, drop = 40 - 26 * tight + br, shk = tight > 0.6 ? Math.sin(t * 40) * 2.5 * tight : 0;
  var L = [[-196, 70], [-120, 120 + drop * 0.5], [-50, 150 + drop * 0.6], [-nw / 2 - 6, 160 + drop * 0.5 + shk]], Rr = L.map(function (q) { return [-q[0], q[1]]; });
  [L, Rr].forEach(function (P) { g += '<path d="' + smooth(P) + '" stroke="' + INK + '" stroke-width="' + f(th + 5) + '" fill="none" stroke-linecap="round"/><path d="' + smooth(P) + '" stroke="' + mc + '" stroke-width="' + f(th) + '" fill="none" stroke-linecap="round"/>'; for (var m = 0; m < 6; m++) { var a = along(P, (m + 0.5) / 6); g += line(a[0] - 7, a[1] - th * 0.35, a[0] + 7, a[1] + th * 0.35, "#fff", 1.6, ' opacity=".45"'); } });
  if (o.hl === "mus") [L, Rr].forEach(function (P) { g += op(0.4 + 0.6 * pulse, '<path d="' + smooth(P) + '" stroke="' + ORANGE + '" stroke-width="' + f(th + 20) + '" fill="none" stroke-linecap="round" opacity=".33"/>'); });
  if (tight > 0.6) for (var z = 0; z < 2; z++) g += op(tight, '<path d="M' + f(z ? 90 : -130) + ' ' + f(150 + drop) + ' l9 11 l9 -11 l9 11 l9 -11" stroke="' + MUSR + '" stroke-width="3" fill="none"/>');
  // الفتحة والغشاء
  g += E(0, 204, 22 - 10 * tight, 8, HOLE, 2.2);
  g += E(0, 198, 18, 5, HYM, 1.8) + E(0, 198, 8, 2.2, HOLE, 0);
  if (o.hl === "hym") g += circle(0, 198, 26 + 6 * pulse, "none", false, 4).replace('stroke="' + INK + '"', 'stroke="' + ORANGE + '"');
  if (o.hl === "open") g += circle(0, 200, 34 + 6 * pulse, "none", false, 4).replace('stroke="' + INK + '"', 'stroke="' + ORANGE + '"');
  // غدد بارثولين يمين وشمال الفتحة
  if (o.barth != null) { var bk = pop(o.barth); if (bk > 0) { g += G(-34, 196, bk, E(0, 0, 13, 10, "#f3d9a8", 2.2) + circle(-3, -3, 3, "#fff", false, 0)) + G(34, 196, bk, E(0, 0, 13, 10, "#f3d9a8", 2.2) + circle(-3, -3, 3, "#fff", false, 0)); if (o.hl === "barth") g += E(0, 198, 64 + 6 * pulse, 30 + 4 * pulse, "none", 4).replace('stroke="' + INK + '"', 'stroke="' + ORANGE + '"'); } }
  if (o.bfluid > 0) for (var e = 0; e < 4; e++) { var bp = wrap(t * 0.6 + e / 4, 0, 1); g += op(o.bfluid * (1 - bp), dropS(e % 2 ? 30 : -30, 196 - bp * 26, 0.24, FLU)); }
  // سايل على الجدار
  if (o.fluid > 0) { var fk = clamp(o.fluid); for (var d = 0; d < 8; d++) { var p = wrap(t * 0.35 + d / 8, 0, 1), side = d % 2 ? 1 : -1; g += op(fk * Math.min(1, (1 - p) * 4), dropS(side * (14 - 4 * p), -40 + p * 230, 0.28, FLU)); } g += op(fk * 0.5, line(-12, -40, -8, 190, FLU, 5) + line(12, -40, 8, 190, FLU, 5)); }
  if (o.fric > 0) for (var r = 0; r < 5; r++) { var fl = Math.abs(Math.sin(t * 9 + r)); g += op(o.fric * fl, star(r % 2 ? 24 : -24, 40 + r * 30, 9, "#e0424b", t * 90)); }
  if (o.pain > 0) for (var q = 0; q < 3; q++) { var pp = (t * 0.8 + q / 3) % 1; g += op(o.pain * (1 - pp), circle(0, 170, 40 + pp * 170, "none", false, 4).replace('stroke="' + INK + '"', 'stroke="' + ORANGE + '" stroke-dasharray="14 10"')); }
  if (o.infl > 0) g += op(o.infl, circle(8, 176, 30 + 8 * pulse, "url(#glowO)", false, 0) + circle(8, 176, 15, "#e0424b", false, 0).replace("<circle", '<circle opacity=".55"'));
  return G(x, y, s, g);
}

// ── البوابة: حيطة حجر وبابين خشب. open 0 مقفولة .. 1 مفتوحة، o.lock قفل، o.shake رعشة ──
function gate(x, y, s, open, t, o) {
  o = o || {}; var g = "", sh = o.shake ? Math.sin(t * 50) * 3 : 0;
  g += R(-200, -230, 400, 260, STONE, 3, 4) + '<rect x="-200" y="-230" width="400" height="260" fill="url(#hatch)" opacity=".25"/>';
  var br = ""; for (var i = 0; i < 4; i++) for (var j = -1; j < 5; j++) br += R(-200 + j * 80 + (i % 2 ? 40 : 0), -230 + i * 65, 80, 65, "none", 1.2); g += clipD("M-200 -230 h400 v260 h-400 Z", br);
  g += shape("M-110 30 L-110 -110 C-110 -190 110 -190 110 -110 L110 30 Z", "#3b302a", false, 3);
  var w = 110 * (1 - 0.85 * clamp(open));
  g += shape("M-110 30 L-110 -110 C-110 -150 -70 -176 0 -180 L0 30 Z", DOOR, true, 2.6).replace("<path", '<path transform="translate(-110 0) scale(' + f(w / 110) + ' 1) translate(110 0) translate(' + f(sh) + ' 0)"');
  g += shape("M110 30 L110 -110 C110 -150 70 -176 0 -180 L0 30 Z", DOOR, true, 2.6).replace("<path", '<path transform="translate(110 0) scale(' + f(w / 110) + ' 1) translate(-110 0) translate(' + f(-sh) + ' 0)"');
  if (open < 0.05) g += line(0, -178, 0, 30, INK, 3) + R(-60, -70, 120, 16, DOORD, 2.4, 3);
  g += circle(-104, -120, 8, "#6c6c6c", false, 2) + circle(-104, 0, 8, "#6c6c6c", false, 2) + circle(104, -120, 8, "#6c6c6c", false, 2) + circle(104, 0, 8, "#6c6c6c", false, 2);
  if (o.lock) g += lock(0, -40, 0.75, true, ORANGE);
  return G(x, y, s, g);
}

// ── الحارس (من قدام): خوذة وبدلة زرقا وحربة. o.alarm مفزوع، o.relax قاعد بيشرب شاي، o.sleepy نعسان، o.smile، o.wave بيشاور ──
function guard(x, y, s, t, o) {
  o = o || {}; var g = "", b = Math.sin(t * 2.4) * 2, al = o.alarm ? 1 : 0;
  if (o.relax) {   // قاعد على كرسي صغير
    g += R(-44, -70, 88, 14, WOOD, 2.2, 3) + line(-36, -56, -40, 0, INK, 4) + line(36, -56, 40, 0, INK, 4);
    g += '<path d="M-20 -80 L-30 -40 L-40 0 M20 -80 L30 -40 L40 0" stroke="' + INK + '" stroke-width="20" stroke-linecap="round" fill="none"/><path d="M-20 -80 L-30 -40 L-40 0 M20 -80 L30 -40 L40 0" stroke="' + UNIFD + '" stroke-width="14" stroke-linecap="round" fill="none"/>';
    b += 30;
  } else g += R(-28, -110, 22, 110, UNIFD, 2.4, 6) + R(6, -110, 22, 110, UNIFD, 2.4, 6) + E(-17, 0, 18, 7, INK, 0) + E(17, 0, 18, 7, INK, 0);
  var up = '<g transform="translate(0 ' + f(b) + ')">';
  up += R(-44, -210, 88, 110, UNIF, 2.6, 18) + '<rect x="-44" y="-210" width="88" height="110" rx="18" fill="url(#hatch)" opacity=".25"/>' + R(-44, -130, 88, 12, "#3b302a", 0) + circle(0, -124, 6, "#f2c14e", false, 1.6);
  // الحربة
  if (!o.relax && !o.sleepy) { var sx = al ? 0 : 60, rot = al ? -40 + Math.sin(t * 20) * 4 : 0; up += G(sx, -150, 1, line(0, -130, 0, 140, WOOD, 6) + shape("M-10 -130 L0 -164 L10 -130 Z", STEEL, false, 2), rot); }
  // الدراعات
  up += line(-44, -190, al ? -70 : -56, al ? -230 : -120, INK, 18) + line(-44, -190, al ? -70 : -56, al ? -230 : -120, UNIF, 12) + circle(al ? -70 : -56, al ? -234 : -116, 9, SKINB, false, 2);
  var rh = o.relax ? [40, -140] : (o.wave ? [70, -250 + Math.sin(t * 8) * 12] : (al ? [10, -170] : [60, -150]));
  up += line(44, -190, rh[0], rh[1], INK, 18) + line(44, -190, rh[0], rh[1], UNIF, 12) + circle(rh[0], rh[1], 9, SKINB, false, 2);
  if (o.relax) up += R(rh[0] - 2, rh[1] - 28, 26, 26, "#f8f2e4", 2.2, 4) + op(0.6, '<path d="M' + (rh[0] + 6) + ' ' + (rh[1] - 34) + ' q6 -10 0 -20 M' + (rh[0] + 16) + ' ' + (rh[1] - 34) + ' q6 -10 0 -20" stroke="' + GREY + '" stroke-width="2" fill="none"/>');
  // الراس والخوذة
  up += circle(0, -246, 40, SKINB, false, 2.6) + shape("M-46 -252 C-46 -310 46 -310 46 -252 Z", HELM, true, 2.6) + R(-50, -256, 100, 10, "#7d868e", 2, 4) + shape("M-6 -298 L0 -318 L6 -298 Z", ORANGE, false, 1.8);
  if (o.sleepy) up += '<path d="M-22 -240 q8 5 14 0 M8 -240 q8 5 14 0" stroke="' + INK + '" stroke-width="3" fill="none"/>' + E(0, -220, 7, 9, "#b8434f", 2) + zzz(40, -300, t, 1);
  else if (al) up += circle(-14, -244, 8, "#fff", false, 2) + circle(14, -244, 8, "#fff", false, 2) + circle(-14, -244, 3.5, INK, false, 0) + circle(14, -244, 3.5, INK, false, 0) + E(0, -218, 8, 10, "#b8434f", 2) + op(0.5 + 0.5 * Math.sin(t * 5), dropS(42, -262, 0.3, "#bfe0ef"));
  else up += circle(-14, -244, 4, INK, false, 0) + circle(14, -244, 4, INK, false, 0) + (o.smile || o.relax ? '<path d="M-14 -226 q14 12 28 0" stroke="#b8434f" stroke-width="3" fill="none" stroke-linecap="round"/>' + E(-26, -230, 7, 4, BLUSH, 0) + E(26, -230, 7, 4, BLUSH, 0) : line(-10, -224, 10, -224, "#b8434f", 3));
  up += '</g>';
  return G(x, y, s, g + up);
}

// ── مفصلة باب قريبة: o.oil زيت (نقط بتنزل)، o.rust صدا، o.creak صوت تزييق، swing لفة الباب ──
function hinge(x, y, s, t, o) {
  o = o || {}; var g = "", sw = o.swing == null ? 0 : o.swing;
  g += R(-160, -170, 60, 340, STONE, 2.6, 4) + '<rect x="-160" y="-170" width="60" height="340" fill="url(#hatch)" opacity=".3"/>';
  g += G(-90, 0, 1, R(0, -160, 230 * (1 - 0.4 * Math.abs(sw)), 320, DOOR, 2.6, 4) + '<rect x="0" y="-160" width="' + f(230 * (1 - 0.4 * Math.abs(sw))) + '" height="320" fill="url(#hatch)" opacity=".3"/>');
  var hc = o.rust ? mix(STEEL, RUST, clamp(o.rust)) : STEEL;
  for (var i = 0; i < 2; i++) { var hy = -110 + i * 200; g += R(-110, hy - 40, 40, 80, hc, 2.6, 8) + line(-90, hy - 40, -90, hy + 40, INK, 2) + R(-80, hy - 14, 110, 28, hc, 2.4, 4) + circle(-10, hy, 5, INK, false, 0) + circle(16, hy, 5, INK, false, 0);
    if (o.rust > 0.3) for (var k = 0; k < 4; k++) g += op(o.rust, circle(-104 + (k % 2) * 22, hy - 26 + k * 16, 4, RUST, false, 0));
    if (o.oil > 0) for (var d = 0; d < 3; d++) { var p = wrap(t * 0.6 + d / 3, 0, 1); g += op(o.oil * (1 - p), dropS(-92, hy - 30 + p * 80, 0.3, "#d9b44a")); }
    if (o.creak > 0) for (var c = 0; c < 3; c++) { var cp = wrap(t * 1.2 + c / 3, 0, 1); g += op(o.creak * (1 - cp), '<path d="M' + f(-140 - cp * 60) + ' ' + f(hy - 20 - c * 10) + ' l-10 6 l10 6 l-10 6" stroke="' + ORANGE + '" stroke-width="3" fill="none"/>'); }
    if (o.spark > 0) g += op(o.spark * Math.abs(Math.sin(t * 11 + i)), star(-90, hy + (i ? -46 : 46), 12, "#f2c14e", t * 120));
  }
  return G(x, y, s, g);
}
// علبة زيت
function oilCan(x, y, s, t, tilt) { return G(x, y, s, shape("M-50 -40 L50 -40 L60 60 L-60 60 Z", "#c94f3c", true, 3) + R(-20, -70, 40, 30, "#c94f3c", 2.6, 6) + '<path d="M50 -20 L130 -70" stroke="' + INK + '" stroke-width="12" stroke-linecap="round"/><path d="M50 -20 L130 -70" stroke="' + STEEL + '" stroke-width="7" stroke-linecap="round"/>' + '<path d="M-50 -10 C-100 -10 -100 50 -56 50" stroke="' + INK + '" stroke-width="8" fill="none"/>' + op(Math.abs(Math.sin(t * 2)), dropS(136, -50, 0.3, "#d9b44a")), tilt || 0); }
// شبكة متعلقة بين عمودين وشايلة ٣ أعضاء
function hammock(x, y, s, t) {
  var sg = 70 + 6 * Math.sin(t * 2), g = R(-230, -150, 20, 230, WOOD, 2.4, 4) + R(210, -150, 20, 230, WOOD, 2.4, 4);
  g += '<path d="M-210 -120 Q0 ' + f(-120 + sg * 2.4) + ' 210 -120" stroke="' + INK + '" stroke-width="30" fill="none" stroke-linecap="round"/><path d="M-210 -120 Q0 ' + f(-120 + sg * 2.4) + ' 210 -120" stroke="' + MUS + '" stroke-width="24" fill="none" stroke-linecap="round"/>';
  for (var i = -4; i <= 4; i++) g += line(i * 44, -120 + sg * 1.2 * (1 - Math.pow(i / 4.8, 2)) - 2, i * 44 + 10, -120 + sg * 1.2 * (1 - Math.pow(i / 4.8, 2)) + 12, "#fff", 1.6, ' opacity=".5"');
  var by = -120 + sg * 1.2 - 14;
  g += E(-110, by - 40, 54, 44, "#f3e2a0", 2.6) + T("المثانة", -110, by - 32, 20, INK, 800);
  g += shape("M-50 " + f(by - 10) + " C-60 " + f(by - 110) + " 60 " + f(by - 110) + " 50 " + f(by - 10) + " Z", UTER, true, 2.6) + T("الرحم", 0, by - 44, 20, "#fff", 800);
  g += R(70, by - 120, 70, 112, "#cfa184", 2.6, 30) + T("المستقيم", 105, by - 60, 18, INK, 800);
  return G(x, y, s, g);
}
// رجل قاعدة من الجنب وشاكوش بيخبط تحت الركبة: kick 0..1
function kneeLeg(x, y, s, t, kick, hit) {
  var a = 10 + 40 * kick, g = R(-220, -60, 200, 50, "#cbb38c", 2.6, 20) + R(-240, -20, 260, 20, WOOD, 2.4, 4);
  g += G(-20, -35, 1, R(-14, 0, 48, 200, "#cbb38c", 2.6, 22) + E(10, 210, 40, 16, SKINB, 2.4), -a);
  g += circle(-20, -35, 20, "#cbb38c", false, 2.6);
  g += G(60, -10 - 30 * hit, 1, R(0, -8, 120, 16, WOOD, 2.2, 4) + R(-14, -22, 30, 44, "#c94f3c", 2.6, 8), -30 + 40 * hit);
  if (kick > 0.3) g += op(kick, '<path d="M90 120 q20 10 30 30 M100 90 q24 6 40 20" stroke="' + ORANGE + '" stroke-width="4" fill="none"/>');
  return G(x, y, s, g);
}
// جسم ست من قدام (مبسّط، بطابع الست رقم ٢): قلب ودراعات ورجلين بتنوّر، والحوض بيطفي
function womanFront(x, y, s, t, o) {
  o = o || {}; var g = "", hk = o.heart || 0, mk = o.mus || 0, pk = o.pel == null ? 1 : o.pel;
  g += shape("M-40 -330 C-80 -330 -70 -280 -66 -250 L66 -250 C70 -280 80 -330 40 -330 Z", HAIRS, false, 2.4) + R(-16, -270, 32, 40, SKINB, 2.4) + E(0, -300, 44, 52, SKINB, 2.6) + shape("M-46 -310 C-50 -370 50 -370 46 -310 C30 -340 -30 -340 -46 -310 Z", HAIRS, false, 2.4);
  g += circle(-16, -300, 4, INK, false, 0) + circle(16, -300, 4, INK, false, 0) + line(-8, -276, 8, -276, "#b8434f", 3);
  g += shape("M-80 -230 L80 -230 L70 -40 L-70 -40 Z", BLOUSE, true, 2.6) + shape("M-70 -40 L70 -40 L60 230 L10 230 L0 20 L-10 230 L-60 230 Z", TROUS, true, 2.6);
  g += '<path d="M-80 -220 L-110 -60 L-104 40 M80 -220 L110 -60 L104 40" stroke="' + INK + '" stroke-width="30" stroke-linecap="round" fill="none"/><path d="M-80 -220 L-110 -60 L-104 40 M80 -220 L110 -60 L104 40" stroke="' + BLOUSE + '" stroke-width="24" stroke-linecap="round" fill="none"/>';
  if (mk > 0) g += op(mk * (0.6 + 0.4 * Math.sin(t * 5)), E(-104, -110, 30, 60, "url(#glowO)", 0) + E(104, -110, 30, 60, "url(#glowO)", 0) + E(-36, 120, 36, 80, "url(#glowO)", 0) + E(36, 120, 36, 80, "url(#glowO)", 0));
  if (hk > 0) g += op(hk, heartA(-10, -150, 0.5, t));
  g += op(0.25 + 0.75 * pk, circle(0, -10, 30, FLU, false, 2).replace("<circle", '<circle opacity=".8"')) + op(pk, dropS(0, -10, 0.4, FLU));
  return G(x, y, s, g);
}
// درج بموسّعات
function stairs(x, y, s, t, k) { var g = "", C = ["#cfe3d3", "#b8d9c0", "#a9cfe0", "#c9b8e2", "#f0c6cc"]; for (var i = 0; i < 5; i++) { var kk = pop((k - i * 0.18) / 0.2); g += R(-250 + i * 100, -i * 60, 100, 60 + i * 60, STONE, 2.4, 2); if (kk > 0) g += G(-200 + i * 100, -i * 60, kk, R(-10 - i * 3, -70 - i * 16, 20 + i * 6, 70 + i * 16, C[i], 2.4, 10 + i * 3)); } if (k > 1) g += G(260, -300, 1, line(0, 0, 0, -80, INK, 4) + shape("M0 -80 L50 -66 L0 -52 Z", OLIVE, false, 2), Math.sin(t * 3) * 4); return G(x, y, s, g); }
// شبكة ١٠٠ مربع
function waffle(x, y, s, n, k) { var g = ""; for (var i = 0; i < 100; i++) { var kk = clamp((k * 100 - i) / 6); if (kk <= 0) continue; g += R((i % 10) * 44, Math.floor(i / 10) * 44, 38, 38, i < n ? ORANGE : "#e3d8bf", 2, 6).replace("<rect", '<rect opacity="' + f(kk) + '"'); } return G(x - 220 * s, y - 220 * s, s, g); }
// ستات بيوشوشوا (فقاعات كلام)
function speech(text, x, y, k, col, flipT) { k = pop(k); if (k <= 0) return ""; var w = text.length * 26 + 50; return G(x, y, k, '<path d="M' + f(-w / 2) + ' -36 h' + w + ' v64 h' + f(-w / 2 + 30) + ' l' + (flipT ? 24 : -24) + ' 26 l4 -26 h' + f(-w / 2 - 34) + ' Z" fill="#f8f2e4" stroke="' + INK + '" stroke-width="2.6"/>' + T(text, 0, 10, 36, col || ORANGE, 900)); }
function mix(a, b, k) { var A = parseInt(a.slice(1), 16), B = parseInt(b.slice(1), 16), r = Math.round(lerp(A >> 16, B >> 16, k)), g = Math.round(lerp((A >> 8) & 255, (B >> 8) & 255, k)), bl = Math.round(lerp(A & 255, B & 255, k)); return "#" + ((1 << 24) + (r << 16) + (g << 8) + bl).toString(16).slice(1); }
function lock(x, y, s, closed, col) { var sh = closed ? 0 : -22; return G(x, y, s, '<path d="M-26 ' + f(-10 + sh) + ' L-26 -36 C-26 -70 26 -70 26 -36 L26 ' + f(-10 + (closed ? 0 : -30)) + '" stroke="' + INK + '" stroke-width="12" fill="none"/><path d="M-26 ' + f(-10 + sh) + ' L-26 -36 C-26 -70 26 -70 26 -36 L26 ' + f(-10 + (closed ? 0 : -30)) + '" stroke="' + STEEL + '" stroke-width="7" fill="none"/>' + R(-44, -14, 88, 72, col || "#f2c14e", 3, 10) + circle(0, 16, 8, INK, false, 0) + R(-3, 18, 6, 18, INK, 0)); }
function eyeS(x, y, s, k) { var g = E(0, 0, 90, 56, "#fff", 3), face = E(0, 10, 150, 120, SKINB, 3) + '<path d="M-100 -80 C-50 -120 50 -120 100 -84" stroke="' + HAIRS + '" stroke-width="14" fill="none" stroke-linecap="round"/>'; g += circle(10, 0, 30, "#6a4a32", false, 2.6) + circle(10, 0, 13, INK, false, 0) + circle(18, -8, 6, "#fff", false, 0); var top = -56 + 112 * k; g = clipD("M-90 0 C-50 -60 50 -60 90 0 C50 60 -50 60 -90 0 Z", g + R(-100, -80, 200, 24 + 112 * k, SKINB, 0)) + '<path d="M-90 0 C-50 ' + f(-60 + 120 * k) + ' 50 ' + f(-60 + 120 * k) + ' 90 0" stroke="' + INK + '" stroke-width="4" fill="none"/><path d="M-90 0 C-50 60 50 60 90 0" stroke="' + INK + '" stroke-width="3" fill="none"/>'; for (var i = 0; i < 5; i++) g += line(-50 + i * 25, -46 + 104 * k, -56 + i * 27, -64 + 104 * k, INK, 3); return G(x, y, s, face + g); }
function brainS(x, y, s, t, col, glow) { var g = shape("M-110 10 C-130 -60 -70 -120 0 -116 C70 -120 130 -70 120 0 C116 40 80 60 40 56 C20 80 -20 80 -40 60 C-90 66 -104 40 -110 10 Z", col || "#f0c3c0", true, 3); g += '<path d="M-80 -30 c20 -20 40 10 60 -10 c20 -20 40 10 60 -6 M-70 20 c20 -16 40 6 60 -8 c20 -12 40 8 70 -4 M-20 -90 c10 20 -10 40 0 60" stroke="' + INK + '" stroke-width="2.4" fill="none" opacity=".6"/>' + R(10, 50, 26, 60, "#e9b7b3", 2.4, 10); if (glow) g = E(0, -20, 160, 130, "url(#glowO)", 0).replace("<ellipse", '<ellipse opacity="' + f(glow) + '"') + g; return G(x, y, s, g); }
function heartA(x, y, s, t) { var b = 1 + 0.08 * Math.max(0, Math.sin(t * 9)); return G(x, y, s * b, shape("M0 60 C-70 20 -80 -40 -40 -60 C-16 -72 0 -56 0 -40 C0 -56 16 -72 40 -60 C80 -40 70 20 0 60 Z", "#c8323a", true, 3) + '<path d="M-10 -56 L-10 -90 M14 -54 C14 -80 40 -90 50 -80" stroke="' + INK + '" stroke-width="10" fill="none"/><path d="M-10 -56 L-10 -90 M14 -54 C14 -80 40 -90 50 -80" stroke="#d96a5a" stroke-width="6" fill="none"/>'); }
function siren(x, y, s, t, k) { k = pop(k); if (k <= 0) return ""; var on = Math.sin(t * 12) > 0, g = shape("M-40 30 L-40 -10 C-40 -50 40 -50 40 -10 L40 30 Z", on ? "#e0424b" : "#a8262a", false, 3) + R(-56, 30, 112, 22, INK, 0, 4); for (var i = 0; i < 3; i++) g += op(on ? 1 : 0.3, line(-60 - i * 6, -30 - i * 20, -90 - i * 10, -46 - i * 26, ORANGE, 5) + line(60 + i * 6, -30 - i * 20, 90 + i * 10, -46 - i * 26, ORANGE, 5)); return G(x, y, s * k, g); }
function finger(x, y, s, t) { return G(x, y, s, shape("M-26 60 L-26 -10 C-26 -24 -8 -24 -8 -10 L-8 -90 C-8 -110 14 -110 14 -90 L14 -10 C30 -16 40 -4 38 10 L40 60 Z", SKINB, false, 3), Math.sin(t * 7) * 18); }
function brokenHeart(x, y, s, t) { return G(x, y, s, heart(0, 0, 3, "#c8323a") + '<path d="M0 -40 L-12 -16 L10 4 L-6 30 L2 54" stroke="' + PAPER + '" stroke-width="7" fill="none"/>', Math.sin(t * 2) * 4); }
function lubeTube(x, y, s, t) { return G(x, y, s, shape("M-50 -140 L50 -140 L40 110 L-40 110 Z", "#e8f2f7", true, 3) + R(-60, -160, 120, 24, "#5b8fb3", 2.6, 4) + R(-18, 110, 36, 34, "#5b8fb3", 2.6, 6) + T("مرطب", 0, -40, 26, INK, 900) + T("طبي", 0, 4, 26, BLUE, 800) + dropS(0, 66, 0.6, FLU), Math.sin(t * 2) * 3); }
function syringe(x, y, s, rot, push) { push = push || 0; return G(x, y, s, R(-120, -16, 150, 32, "#eef4f7", 2.6, 4) + R(-110, -10, 90 - 60 * push, 20, "#b9a5d9", 0) + R(-150 + 40 * push, -6, 34, 12, STEEL, 2.2) + R(-160 + 40 * push, -22, 12, 44, STEEL, 2.2) + line(30, 0, 92, 0, INK, 3) + line(30, 0, 92, 0, STEEL, 1.6), rot || 0); }
function oldPaper(x, y, w, h) { return R(x + 6, y + 8, w, h, INK, 0, 6) + R(x, y, w, h, "#e7d3a8", 3, 6) + '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="url(#hatch)" opacity=".25"/>'; }
function oldDoc(x, y, s, t) {
  var g = shape("M-150 260 C-150 140 -110 90 0 90 C110 90 150 140 150 260 Z", "#5a4a3a", true, 3) + shape("M-30 92 L0 170 L30 92 Z", "#f3ead6", false, 2.4) + shape("M-14 100 L14 100 L8 120 L-8 120 Z", INK, false, 0);
  var h = R(-22, 50, 44, 50, "#e9cfae", 2.4, 8) + E(0, 0, 64, 78, "#e9cfae", 2.8) + shape("M-64 -14 C-70 -76 64 -80 64 -14 C50 -50 -50 -50 -64 -14 Z", "#6a5a4a", false, 2.4);
  h += circle(-24, 2, 4.5, INK, false, 0) + circle(24, 2, 4.5, INK, false, 0) + shape("M-40 34 C-20 20 20 20 40 34 C24 40 -24 40 -40 34 Z", "#6a5a4a", false, 2) + shape("M-60 30 C-70 60 -60 110 -30 120 L30 120 C60 110 70 60 60 30 C40 70 -40 70 -60 30 Z", "#8a7a6a", false, 2);
  g += G(0, 0, 1, h, Math.sin(t * 2) * 2);
  return G(x, y, s, g);
}
function fearCloud(x, y, s, t, k) { if (k <= 0) return ""; var g = ""; for (var i = 0; i < 6; i++) { var a = i / 6 * 6.283 + t * 0.4; g += circle(Math.cos(a) * 50, Math.sin(a) * 34, 40, "#4a4250", false, 2.4); } g += circle(0, 0, 50, "#4a4250", false, 0) + T("خوف", 0, 12, 34, "#f8f2e4", 900); return G(x, y, s * k, g); }
var FLR = 900;
function roomV(t) { return paper() + R(-600, FLR, 1840, 700, FLOORC, 0) + '<rect x="-600" y="' + FLR + '" width="1840" height="700" fill="url(#hatch)" opacity=".5"/>' + line(-600, FLR, 1240, FLR, INK, 3) + R(450, 240, 140, 180, "#dfe9ee", 2.6, 4) + line(520, 240, 520, 420, INK, 2) + line(450, 330, 590, 330, INK, 2) + R(440, 420, 160, 14, WOOD, 2); }
function lab(px, py, lx, ly, text, col, k, sz) { k = clamp(k == null ? 1 : k); if (k <= 0) return ""; var e = clamp(k * 1.6); return circle(px, py, 5, col || INK, false, 1.4) + line(px, py, lerp(px, lx, e), lerp(py, ly, e), INK, 2) + (k > 0.5 ? tag(text, lx, ly, (k - 0.5) / 0.3, col, sz || 24) : ""); }
function scalpelS(x, y) { return G(x, y, 1, R(-90, -9, 110, 18, STEEL, 2.4, 6) + shape("M20 -9 L70 -9 C84 -4 84 6 70 9 L20 9 Z", "#e9eef2", false, 2.4)); }
shot(33, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var tap = 2.0, pr = u > tap, s = paper() + pageCard(t, pr, pop((u - 0.1) / 0.4));
  var hp = ease((u - (tap - 0.8)) / 0.7) - ease((u - (tap + 0.3)) / 0.6), hx = lerp(600, 470, hp), hy = lerp(900, 670, hp) + (u > tap - 0.1 && u < tap + 0.1 ? 8 : 0);
  if (hp > 0.01) s += G(hx, hy, 1.1, shape("M0 0 L-8 -60 C-10 -76 8 -78 10 -62 L14 -20 L18 -30 C22 -44 38 -40 36 -26 L40 -30 C46 -42 60 -36 58 -22 L62 -24 C68 -34 82 -28 80 -14 L74 40 C70 60 54 70 34 70 L12 70 C0 60 -6 40 0 0 Z", SKINB, false, 2.4), -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap) / 0.4), 6, 170);
  s += likeIcon(130, 890, (u - 1.2) / 0.35, t);
  for (var i = 0; i < 3; i++) { var q = wrap(t * 0.7 + i / 3, 0, 1); s += op(ease((u - 1.3) / 0.3) * (1 - q), heart(130 + (i - 1) * 40, 830 - q * 120, 0.5, "#e0424b")); }
  return s;
});

// ══════════════ المشاهد ══════════════
var TOP = [40, 150, 560, 380], BOT = [40, 568, 560, 412];
function topP(inner, k, title, col) { return panel(TOP[0], TOP[1], TOP[2], TOP[3], inner, k, title, col); }
function botP(inner, k, title, col) { return panel(BOT[0], BOT[1], BOT[2], BOT[3], inner, k, title, col); }
var GT = [250, 500, 0.8], GD = [480, 510, 0.62];   // مكان البوابة والحارس جوه الكارت اللي فوق
var FP = [320, 770, 0.72];                          // مكان الحوض جوه الكارت اللي تحت
function fpB(t, o) { return frontPelvis(FP[0], FP[1], FP[2], t, o); }
var BIG = [320, 540, 1.3];                          // الحوض مالي الشاشة
function fpBig(t, o) { return frontPelvis(BIG[0], BIG[1], BIG[2], t, o); }
var OPEN_Y = BIG[1] + 200 * BIG[2];                 // مكان الفتحة في الحوض الكبير

// 0: التشنج المهبلي… ليه في ستات جسمهم بيقفل لوحده أول ما يحاولوا يقربوا من العلاقة الزوجية؟
shot(0, camMove([320, 540, 1.0], [320, 530, 1.05]), function (u, d, t) {
  var cl = clamp((u - 2.2) / 0.6), s = roomV(t) + mama(170, FLR, 1.2, t, { stand: 1, worry: 1, hand: [40, -250] });
  s += pbub(450, 640, (u - 1.0) / 0.4, gate(0, 0, 0.62, 1 - ease(cl), t, { lock: cl >= 1 }));
  s += tag("التشنج المهبلي", 320, 210, (u - 0.2) / 0.4, ORANGE, 40) + tag("بيقفل لوحده", 450, 760, (u - 2.8) / 0.4, BLUE, 28);
  return s;
});

// 1: طب إزاي الجسم بيقفل من غير ما صاحبته تقرر؟
shot(1, camMove([320, 540, 1.02], [320, 530, 1.08]), function (u, d, t) {
  var s = roomV(t) + mama(170, FLR, 1.2, t, { stand: 1, worry: 1, hand: [60, -300] });
  s += speech("افتح", 300, 260, (u - 0.2) / 0.3, OLIVE, true);
  s += pbub(450, 640, 1, gate(0, 0, 0.62, 0, t, { lock: 1 }));
  s += qMark(470, 400, (u - 0.8) / 0.4, t, 0.9);
  s += tag("من غير ما تقرر", 400, 790, (u - 1.2) / 0.4, ORANGE, 28);
  return s;
});

// 2: حوالين فتحة المهبل فيه عضلات اسمها عضلات قاع الحوض.
shot(2, camMove([320, 540, 1.0], [320, 640, 1.25]), function (u, d, t) {
  var s = paper() + fpBig(t, { hl: u > 1.2 ? "mus" : (u > 0.3 ? "open" : null) });
  s += lab(320, OPEN_Y + 6, 470, 950, "فتحة المهبل", BLUE, ease((u - 0.3) / 0.6), 24);
  s += lab(320 - 110 * 1.3, BIG[1] + 140 * 1.3, 180, 950, "عضلات قاع الحوض", OLIVE, ease((u - 1.2) / 0.6), 22);
  return s;
});

// 3: العضلات دي شايلة المثانة والرحم والمستقيم زي الشبكة.
shot(3, camMove([320, 560, 1.0], [320, 560, 1.03]), function (u, d, t) {
  var s = paper() + topP(hammock(320, 420, 0.95, t), u / 0.4, "زي الشبكة", BLUE);
  s += botP(fpB(t, { breath: 1, hl: "mus" }), (u - 1.4) / 0.4, "قاع الحوض", OLIVE);
  return s;
});

// 4: وفي الطبيعي بتشد وترتخي حسب ما الست عايزة.
shot(4, camMove([320, 560, 1.0], [320, 560, 1.03]), function (u, d, t) {
  var k = 0.5 + 0.5 * Math.sin(u * 2.6), s = paper();
  s += topP(gate(GT[0], GT[1], GT[2], 1 - k * 0.8, t) + guard(GD[0], GD[1], GD[2], t, { smile: 1, wave: 1 }), 1, "الحارس هادي", OLIVE);
  s += botP(fpB(t, { tight: 0.45 * k, mcol: MUSOK }) + tag(k > 0.5 ? "بتشد" : "بترتخي", 480, 640, 1, OLIVE, 24), 1);
  return s;
});

// 5: بس في التشنج المهبلي، العضلات دي بتشد لوحدها فجأة وبقوة.
shot(5, camMove([320, 560, 1.0], [320, 560, 1.03]), function (u, d, t) {
  var k = ease((u - 1.3) / 0.35), s = paper();
  s += topP(gate(GT[0], GT[1], GT[2], 1 - k, t, { shake: k > 0.9 && u < 2.4 }) + guard(GD[0], GD[1], GD[2], t, { alarm: k > 0.2 }), 1, "الحارس اتخض", ORANGE);
  s += botP(fpB(t, { tight: k }) + op(k, warnSign(510, 650, 0.6, t)), 1);
  return s;
});

// 6: وأول ما يحصل أي محاولة، الفتحة بتضيق وكأنها اتقفلت.
shot(6, camMove([320, 640, 1.2], [320, 740, 1.55]), function (u, d, t) {
  var s = paper() + fpBig(t, { tight: 1, hl: "open" });
  s += pbub(470, OPEN_Y - 120, (u - 1.4) / 0.4, lock(0, 0, 0.7, true, ORANGE));
  s += tag("اتقفلت", 200, OPEN_Y - 90, (u - 1.7) / 0.4, ORANGE, 28);
  return s;
});

// 7: بالظبط زي عينك لما حاجة تقرب منها… بتغمض من غير ما تفكر.
shot(7, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var bx = lerp(640, 470, ease((u - 0.4) / 1.4)), blink = u > 1.7 && u < 2.9 ? 1 : (u > 1.4 && u < 1.7 ? ease((u - 1.4) / 0.3) : (u >= 2.9 ? 1 - ease((u - 2.9) / 0.3) : 0));
  var s = paper() + eyeS(280, 520, 1.5, blink);
  s += circle(bx, 520, 40, "#f2c14e", true, 3) + op(ease((u - 0.4) / 0.4), line(bx + 50, 520, bx + 130, 520, INK, 3, ' stroke-dasharray="8 8"'));
  s += tag("بتغمض لوحدها", 320, 800, (u - 2.0) / 0.4, ORANGE, 32);
  return s;
});

// 8: يعني الست مش رافضة ومش بتمثل… ده رد فعل لا إرادي.
shot(8, camMove([320, 560, 1.0], [320, 560, 1.03]), function (u, d, t) {
  var hit = u > 1.9 && u < 2.2 ? 1 : 0, kick = ease((u - 2.0) / 0.25) * (1 - ease((u - 2.6) / 0.6));
  var s = paper() + topP(T("رافضة", 200, 300, 40, INK, 900) + crossMark(200, 285, 0.9, (u - 0.5) / 0.3) + T("بتمثل", 440, 300, 40, INK, 900) + crossMark(440, 285, 0.9, (u - 1.1) / 0.3) + T("مش ده ولا ده", 320, 440, 30, GREY, 800), u / 0.4);
  s += botP(kneeLeg(330, 780, 0.95, t, kick, hit) + tag("لا إرادي", 470, 640, (u - 2.3) / 0.4, BLUE, 30), (u - 1.4) / 0.4, "زي الركبة", BLUE);
  return s;
});

// 9: وهنا بييجي دور السوائل.
shot(9, camMove([320, 540, 1.0], [320, 530, 1.08]), function (u, d, t) {
  var s = paper() + pbub(300, 480, u / 0.4, oilCan(0, 0, 1.6, t, -14));
  s += tag("السوائل", 320, 760, (u - 0.5) / 0.4, BLUE, 40);
  return s;
});

// 10: في الطبيعي، لما الست تكون مرتاحة، جدار المهبل بيفرز سايل مرطّب.
shot(10, camMove([320, 600, 1.1], [320, 640, 1.2]), function (u, d, t) {
  var s = paper() + fpBig(t, { fluid: ease((u - 1.0) / 0.8), mcol: MUSOK, breath: 1 });
  s += tag("مرتاحة", 180, 250, (u - 0.1) / 0.4, OLIVE, 30) + heart(270, 230, 0.7, OLIVE).replace("<g", '<g opacity="' + f(ease(u / 0.4)) + '"');
  s += lab(320 + 14, BIG[1] + 60 * 1.3, 470, 470, "سايل مرطّب", BLUE, ease((u - 1.6) / 0.6), 24);
  return s;
});

// 11: وفيه غدتين صغيرين جنب الفتحة اسمهم غدد بارثولين بيساعدوا في الترطيب.
shot(11, camMove([320, 660, 1.3], [320, 780, 1.8]), function (u, d, t) {
  var s = paper() + fpBig(t, { fluid: 0.5, mcol: MUSOK, barth: (u - 0.4) / 0.4, hl: "barth", bfluid: ease((u - 2.0) / 0.5) });
  s += lab(320 - 34 * 1.3, OPEN_Y - 4, 250, OPEN_Y - 190, "غدد بارثولين", BLUE, ease((u - 1.0) / 0.6), 20);
  return s;
});

// 12: السايل ده بيقلل الاحتكاك وبيخلي العضلات ترتخي بسهولة.
shot(12, camMove([320, 560, 1.0], [320, 560, 1.03]), function (u, d, t) {
  var sw = Math.sin(u * 2.2), s = paper();
  s += topP(hinge(330, 340, 0.85, t, { oil: 1, swing: sw * 0.6 }) + oilCan(150, 230, 0.6, t, 30), 1, "زيت المفصلة", BLUE);
  s += botP(fpB(t, { fluid: 1, mcol: MUSOK, breath: 1 }) + tag("ترتخي", 480, 650, (u - 1.6) / 0.4, OLIVE, 26), (u - 0.6) / 0.4);
  return s;
});

// 13: لكن الخوف بيشغّل في الجسم وضع الطوارئ.
shot(13, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var s = roomV(t) + mama(170, FLR, 1.2, t, { stand: 1, worry: 1, hand: [40, -250] });
  s += fearCloud(410, 230, 0.75, t, pop((u - 0.2) / 0.4));
  s += pbub(450, 600, (u - 0.8) / 0.4, guard(0, 0, 0.7, t, { alarm: 1 })) + siren(560, 400, 0.7, t, (u - 1.0) / 0.4);
  s += tag("وضع الطوارئ", 430, 700, (u - 1.4) / 0.4, ORANGE, 28);
  return s;
});

// 14: والدم بيروح للقلب والعضلات الكبيرة، والترطيب بيقل أو يقف خالص.
shot(14, camMove([320, 560, 1.0], [320, 550, 1.05]), function (u, d, t) {
  var pel = 1 - ease((u - 2.8) / 1.6), s = paper() + womanFront(320, 720, 1.25, t, { heart: ease((u - 0.3) / 0.4), mus: ease((u - 1.2) / 0.5), pel: pel });
  s += tag("للقلب", 150, 380, (u - 0.5) / 0.4, BLUE, 28) + tag("والعضلات", 500, 520, (u - 1.3) / 0.4, BLUE, 26);
  s += tag("الترطيب بيقل", 320, 980, (u - 3.0) / 0.4, ORANGE, 28);
  return s;
});

// 15: فيحصل جفاف، والجفاف معناه احتكاك ووجع أكتر.
shot(15, camMove([320, 560, 1.0], [320, 560, 1.03]), function (u, d, t) {
  var s = paper();
  s += topP(hinge(330, 340, 0.85, t, { rust: ease(u / 0.8), creak: ease((u - 1.2) / 0.4), spark: ease((u - 1.4) / 0.4), swing: Math.sin(u * 4) * 0.15 }), 1, "مفصلة ناشفة", ORANGE);
  s += botP(fpB(t, { dry: ease(u / 0.8), fric: ease((u - 1.4) / 0.4), pain: ease((u - 2.2) / 0.4), tight: 0.4 }) + tag("جفاف", 150, 650, (u - 0.3) / 0.4, ORANGE, 24) + tag("وجع", 500, 650, (u - 2.2) / 0.4, ORANGE, 24), 1);
  return s;
});

// 16: والوجع بيخلي العضلات تشد أكتر.
shot(16, camMove([320, 560, 1.0], [320, 560, 1.03]), function (u, d, t) {
  var k = lerp(0.4, 1, ease((u - 0.6) / 1.2)), s = paper();
  s += topP(gate(GT[0], GT[1], GT[2], 0, t, { lock: k > 0.8, shake: 1 }) + guard(GD[0], GD[1], GD[2], t, { alarm: 1 }), 1, "الحارس بيشد أكتر", ORANGE);
  s += botP(fpB(t, { dry: 1, pain: 1, tight: k }), 1);
  return s;
});

// 17: وتدخل في دايرة: خوف، فجفاف وشد، فوجع، فخوف أكبر.
shot(17, camMove([320, 540, 1.0], [320, 530, 1.05]), function (u, d, t) {
  var s = paper(), cx = 320, cy = 560, r = 175, A = [-90, 0, 90, 180], at = [0.7, 1.5, 2.3, 2.9];
  s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + INK + '" stroke-width="3" stroke-dasharray="12 10" transform="rotate(' + f(t * 20) + ' ' + cx + ' ' + cy + ')"/>';
  var IC = [fearCloud(0, 0, 0.6, t, 1), G(0, 0, 1, dropS(-22, 0, 0.7, DRY) + crossMark(-22, 0, 0.5, 1) + circle(30, 0, 22, MUSR, false, 2.4)), G(0, 0, 1, star(0, 0, 40, "#e0424b", t * 60)), fearCloud(0, 0, 0.85, t, 1)];
  var NM = ["خوف", "جفاف وشد", "وجع", "خوف أكبر"];
  for (var i = 0; i < 4; i++) { var a = A[i] * Math.PI / 180, x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r; s += pbub(x, y, (u - at[i]) / 0.35, circle(0, 0, 62, "#f8f2e4", false, 3) + IC[i]); s += op(ease((u - at[i] - 0.1) / 0.3), T(NM[i], x, y + 90, 26, i === 1 ? BLUE : ORANGE, 900)); var a2 = (A[i] + 50) * Math.PI / 180, a1 = (A[i] + 26) * Math.PI / 180; s += op(ease((u - at[i] - 0.3) / 0.3), arrow(cx + Math.cos(a1) * r, cy + Math.sin(a1) * r, cx + Math.cos(a2) * r, cy + Math.sin(a2) * r, ORANGE, 6, 1)); }
  return s;
});

// 18: وأغلب الأسباب بتبدأ من الدماغ، مش من المهبل.
shot(18, camMove([320, 540, 1.0], [320, 530, 1.04]), function (u, d, t) {
  var s = paper() + brainS(320, 300, 1.1, t, null, 0.6 + 0.4 * Math.sin(t * 4)) + tag("الدماغ", 150, 220, (u - 0.4) / 0.4, BLUE, 30);
  s += op(ease((u - 0.8) / 0.5), waveRay(330, 400, 400, 640, t, ORANGE, 10, 50, 1, 4)) + op(ease((u - 0.8) / 0.5), T("أوامر", 450, 520, 26, ORANGE, 900));
  s += gate(250, 900, 0.62, 0, t, { lock: 1 }) + guard(450, 900, 0.62, t, { alarm: 1 });
  s += tag("مش من المهبل", 320, 980, (u - 2.0) / 0.4, ORANGE, 26);
  return s;
});

// 19: كلام سمعته وهي صغيرة إن الليلة الأولى وجع ودم وعذاب.
shot(19, camMove([320, 540, 1.0], [320, 530, 1.05]), function (u, d, t) {
  var s = roomV(t) + G(150, 0, 1, mama(0, FLR, 0.7, t, { stand: 1, worry: 1, hand: [40, -250] }));
  s += T("وهي صغيرة", 150, 940, 24, GREY, 800);
  s += speech("وجع", 420, 330, (u - 1.4) / 0.3, ORANGE) + speech("دم", 330, 480, (u - 2.0) / 0.3, "#a8262a", true) + speech("عذاب", 470, 620, (u - 2.6) / 0.3, ORANGE);
  return s;
});

// 20: أو تربية خلت الموضوع عيب، أو تجربة مؤلمة قبل كده.
shot(20, camMove([320, 560, 1.0], [320, 560, 1.03]), function (u, d, t) {
  var s = paper() + topP(finger(320, 380, 1.5, t) + tag("عيب", 470, 300, (u - 0.6) / 0.4, ORANGE, 34), u / 0.4);
  s += botP(brokenHeart(320, 760, 1.4, t) + tag("تجربة مؤلمة", 320, 920, (u - 2.0) / 0.4, ORANGE, 28), (u - 1.5) / 0.4);
  return s;
});

// 21: وأحيانًا السبب عضوي زي التهاب بيعمل وجع.
shot(21, camMove([320, 640, 1.2], [320, 740, 1.5]), function (u, d, t) {
  var s = paper() + fpBig(t, { infl: ease((u - 0.6) / 0.5), pain: ease((u - 1.6) / 0.4) });
  s += lab(330, OPEN_Y - 30, 470, OPEN_Y - 160, "التهاب", ORANGE, ease((u - 1.0) / 0.5), 22);
  return s;
});

// 22: ودراسات بتقول إنها بتصيب ما بين واحد وستة في المية من الستات.
shot(22, camMove([320, 560, 1.0], [320, 550, 1.04]), function (u, d, t) {
  var n = counter(u, 1.4, 2.4, 1, 6), s = paper() + waffle(320, 600, 1.05, u > 1.0 ? n : 0, ease(u / 1.0));
  s += numBox("من ١ لـ " + ar(n) + " في المية", 320, 230, (u - 1.0) / 0.4, 34);
  return s;
});

// 23: والغشاء ملوش ذنب، ده غشاء رقيق ومش هو اللي بيقفل.
shot(23, camMove([320, 660, 1.3], [320, 760, 1.65]), function (u, d, t) {
  var s = paper() + fpBig(t, { hl: "hym", tight: 0.9 });
  s += lab(320, OPEN_Y - 3, 460, OPEN_Y - 150, "الغشاء", OLIVE, ease((u - 0.3) / 0.5), 22);
  s += tag("رقيق", 190, OPEN_Y - 150, (u - 1.4) / 0.4, OLIVE, 24) + tag("مش هو اللي بيقفل", 320, OPEN_Y + 110, (u - 2.2) / 0.4, ORANGE, 24);
  return s;
});

// 24: والخبر الحلو إن أغلب الحالات بتتعالج تمامًا.
shot(24, camMove([320, 540, 1.0], [320, 530, 1.05]), function (u, d, t) {
  var s = roomV(t) + mama(170, FLR, 1.2, t, { stand: 1, smile: 1, hand: [40, -250] });
  s += pbub(450, 700, (u - 0.6) / 0.4, guard(0, 0, 0.7, t, { relax: 1 }));
  s += check(450, 330, (u - 1.0) / 0.4) + sparkle(450, 330, t, ease((u - 1.2) / 0.4), 6, 100);
  s += tag("بتتعالج", 450, 770, (u - 1.6) / 0.4, OLIVE, 32);
  return s;
});

// 25: العلاج بيبدأ بالفهم، وجلسات نفسية تفك الخوف.
shot(25, camMove([320, 540, 1.0], [320, 530, 1.05]), function (u, d, t) {
  var s = roomV(t) + mama(170, FLR, 1.15, t, { stand: 1, hand: [40, -250] }) + doctorF(470, 600, 0.95, t, { nod: 1 }), br = ease((u - 1.8) / 0.6);
  s += op(1 - br, fearCloud(200, 230, 0.9, t, pop((u - 0.2) / 0.4)));
  if (br > 0 && br < 1) for (var i = 0; i < 8; i++) { var a = i / 8 * 6.283; s += op(1 - br, circle(200 + Math.cos(a) * 90 * br, 230 + Math.sin(a) * 70 * br, 16, "#4a4250", false, 2)); }
  s += tag("فهم", 200, 230, (u - 2.2) / 0.4, OLIVE, 32) + tag("جلسات نفسية", 470, 300, (u - 1.0) / 0.4, BLUE, 26);
  return s;
});

// 26: وعلاج طبيعي لقاع الحوض يعلّم العضلة إزاي ترتاح.
shot(26, camMove([320, 560, 1.0], [320, 560, 1.03]), function (u, d, t) {
  var k = lerp(1, 0, ease((u - 0.4) / 2)), s = paper();
  s += topP(gate(GT[0], GT[1], GT[2], 1 - k * 0.9, t) + guard(GD[0], GD[1], GD[2], t, k > 0.5 ? { alarm: 1 } : { smile: 1 }), 1, "الحارس بيتعلم يهدى", OLIVE);
  s += botP(fpB(t, { tight: k, mcol: k < 0.5 ? MUSOK : null, breath: k < 0.3 }) + tag("علاج طبيعي", 470, 640, (u - 0.3) / 0.4, BLUE, 22), 1);
  return s;
});

// 27: وموسّعات بمقاسات صغيرة بتكبر خطوة خطوة مع الوقت.
shot(27, camMove([320, 560, 1.0], [320, 550, 1.05]), function (u, d, t) {
  var s = paper() + stairs(300, 860, 1.0, t, u / 2.4);
  s += tag("خطوة خطوة", 320, 260, (u - 1.6) / 0.4, OLIVE, 34) + tag("موسّعات", 200, 400, (u - 0.3) / 0.4, BLUE, 28);
  return s;
});

// 28: وكمان مرطب طبي بيعوّض نقص السوائل ويقلل الوجع.
shot(28, camMove([320, 560, 1.0], [320, 560, 1.03]), function (u, d, t) {
  var s = paper() + topP(lubeTube(200, 340, 0.95, t) + hinge(470, 340, 0.6, t, { oil: 1, swing: Math.sin(u * 2) * 0.4 }), u / 0.4, "مرطب = زيت", BLUE);
  s += botP(fpB(t, { fluid: 1, mcol: MUSOK }) + tag("وجع أقل", 480, 650, (u - 1.6) / 0.4, OLIVE, 24), (u - 0.8) / 0.4);
  return s;
});

// 29: وفي الحالات الصعبة ممكن حقن بوتوكس ترخّي العضلة.
shot(29, camMove([320, 560, 1.0], [320, 560, 1.03]), function (u, d, t) {
  var inj = ease((u - 0.8) / 0.5), k = lerp(1, 0.1, ease((u - 1.4) / 1.0)), s = paper();
  s += topP(gate(GT[0], GT[1], GT[2], 1 - k * 0.9, t) + guard(GD[0], GD[1], GD[2], t, k > 0.5 ? { alarm: 1 } : { sleepy: 1 }), 1, "الحارس نعس", BLUE);
  s += botP(fpB(t, { tight: k, mcol: k < 0.5 ? MUSOK : null }) + op(ease(u / 0.3), syringe(lerp(150, 175, inj), 900, 0.7, -35, ease((u - 1.2) / 0.5))) + tag("بوتوكس", 480, 650, (u - 0.4) / 0.4, BLUE, 24), 1);
  return s;
});

// 30: والأهم إن الزوج يكون صبور وجنبها، مش ضاغط عليها.
shot(30, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var s = roomV(t) + mama(220, FLR, 1.2, t, { stand: 1, smile: 1, hand: [70, -240] }) + flip(410, zizo(410, FLR, 1.15, t, { smile: 1, hand: [60, -170] }));
  s += op(ease((u - 0.6) / 0.4), heart(330, 330 + Math.sin(t * 3) * 6, 1.2, "#e0424b"));
  s += tag("صبور", 330, 220, (u - 0.8) / 0.4, OLIVE, 32) + pbub(470, 960, (u - 2.0) / 0.4, card(-100, -36, 200, 72) + T("ضاغط", 0, 12, 28, INK, 900)) + crossMark(470, 960, 0.6, (u - 2.4) / 0.4);
  return s;
});

// 31: أول دكتور سمّى المرض ده كان سنة ألف تمنمية واحد وستين.
shot(31, camMove([320, 540, 1.0], [320, 520, 1.08]), function (u, d, t) {
  var s = paper() + oldPaper(70, 200, 500, 700) + op(0.9, oldDoc(320, 470, 1.15, t));
  s += numBox(ar(counter(u, 0.8, 2.0, 1800, 1861)), 320, 820, (u - 0.6) / 0.4, 46);
  s += T("Vaginismus", 320, 290, 34, "#5a4a3a", 800);
  return s;
});

// 32: وكان علاجه وقتها إنه يقطع بالمشرط… مع إن العضلة كانت محتاجة بس تتطمن.
shot(32, camMove([320, 560, 1.0], [320, 560, 1.03]), function (u, d, t) {
  var s = paper() + topP(oldPaper(60, 160, 520, 360) + G(320, 340, 2.2, scalpelS(0, 0), -20 + Math.sin(t * 3) * 4) + crossMark(320, 340, 1.1, (u - 1.2) / 0.4), u / 0.4, "زمان", "#5a4a3a");
  s += botP(gate(GT[0], 900, GT[2], 0.9, t) + guard(GD[0], 910, GD[2], t, { smile: 1 }) + heart(GD[0] + 50, 640 + Math.sin(t * 3) * 5, 0.9, OLIVE), (u - 2.4) / 0.4, "تتطمن", OLIVE);
  return s;
});
