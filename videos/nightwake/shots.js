// التكريع بعد الرضعة: مشهد لكل سطر (0 لـ25)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص (320, 522).
// قطاع المعدة المشترك stomach() بيحكي الهوا واللبن والباب، والست استايل ٣ هي mama3().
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
var ONES = "#f2c96b", ONESD = "#d6a94a", DIAP = "#f6f1e4", HAIRB = "#2b1d16", BLUSH = "#f0a08e", MUSC = "#c4524a", PILLA = "#e8cf9c", PILLB = "#c9b6d9", RUG = "#d7bf98", FLOORC = "#e6d6b6";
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
  [[-30, -28, 11], [-18, -38, 12], [-4, -43, 12], [11, -42, 11], [24, -35, 10], [-36, -14, 9]].forEach(function (c) { g += circle(c[0], c[1], c[2], HAIRB, false, 1.6) + '<path d="M' + f(c[0] - 4) + ' ' + f(c[1] - 2) + ' q4 -5 8 0" stroke="#5a3a28" stroke-width="1.6" fill="none"/>'; });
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
  body += tube(S, 58, ONES) + '<path d="' + smooth(S) + '" stroke="#6f94c4" stroke-width="56" fill="none" stroke-dasharray="5 13" opacity=".75"/>';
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
  body += (o.sleep ? '<path d="M18 -384 q6 5 12 0" stroke="' + INK + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>' : circle(24, -384, 4, INK, false, 0) + line(24, -388, 34, -392, INK, 2)) + (o.worry ? line(14, -396, 32, -405, HAIRS, 2.6) : line(14, -398, 32, -400, HAIRS, 2.6));
  if (o.smile) body += '<path d="M22 -360 q8 7 15 -1" stroke="#b8434f" stroke-width="3" fill="none" stroke-linecap="round"/>' + circle(18, -366, 7, "#f0a58e", false, 0).replace("<circle", '<circle opacity=".7"');
  else body += line(24, -358, 35, -359, "#b8434f", 3);
  // الدراع اللي قدام: من الكتف لـo.hand
  var H = o.hand || [70, -200], sx = 8, sy = -294, hx = H[0], hy = H[1] + by - 60 + up, L1 = 82, dx = hx - sx, dy = hy - sy, dd = Math.max(1, Math.hypot(dx, dy)), mx = (sx + hx) / 2, my = (sy + hy) / 2, off = Math.sqrt(Math.max(0, L1 * L1 - dd * dd / 4)), ex = mx - dy / dd * off, ey = my + dx / dd * off;
  if (ey < my) { ex = mx + dy / dd * off; ey = my - dx / dd * off; }
  if (o.hold) body += '<g transform="translate(52 -322) scale(0.95) rotate(6)">' + babyF({ sleep: o.bsleep, cry: o.bcry }, t) + '</g>';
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
  o = o || {}; var g = "", ONES2 = ONES, ONES2D = ONESD;
  g += shape("M-26 10 C-34 40 -30 78 -10 92 L22 92 C34 70 30 36 18 10 Z", ONES2, false, 2.2) + [30, 50, 70].map(function (yy) { return line(-28, yy, 26, yy, "#6f94c4", 4, ' opacity=".75"'); }).join("");
  g += limb3([[-14, 88], [-20, 118]], ONES2, 16) + circle(-20, 122, 8, SKINB, false, 1.6) + limb3([[12, 88], [8, 118]], ONES2D, 16) + circle(8, 122, 8, SKINB, false, 1.6);
  g += circle(0, -4, 30, SKINB, false, 2.2) + circle(-26, -2, 6, SKINB, false, 1.6); [[-18, -28, 9], [-6, -33, 9], [7, -33, 9], [18, -27, 8]].forEach(function (c) { g += circle(c[0], c[1], c[2], HAIRB, false, 1.4); });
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
  h += (o.sleep ? '<path d="M22 -484 q6 5 12 0" stroke="' + INK + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>' : E(28, -484, 3.6, 4.4 * bl, INK, 0)) + line(20, -498, 38, -500, "#3a2418", 2.6);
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


// ══════════════ فيديو «ليه الطفل بيصحى كتير بالليل؟» ══════════════
// رسومات مشتركة: nightRoom() أوضة النوم بالليل، stomach() قطاع المعدة، headSec() قطاع الدماغ بالساعة، hypno() رسم دورات النوم.
var NAVY = "#2f3d5c", NIGHT = "#3b4a6b", MOONC = "#f4e3a1", MELA = "#7fa7d6", BLANK = "#c9b6d9", BLANKD = "#a996bf", BEDW = "#8a5a34";
function moon(x, y, r, t) { return G(x, y, 1, circle(0, 0, r, MOONC, false, 2.4) + circle(r * 0.45, -r * 0.25, r * 0.85, NIGHT, false, 0), Math.sin(t * 0.8) * 4); }
function starsN(x, y, w, h, t, n) { var s = ""; for (var i = 0; i < (n || 6); i++) { var p = 0.5 + 0.5 * Math.sin(t * 3 + i * 2.1); s += op(0.4 + 0.6 * p, star(x + hash(i) * w, y + hash(i + 9) * h, 5 + 4 * p, "#f6e7a8")); } return s; }
// أوضة بالليل: شباك فيه قمر، ساعة حيطة، ضلمة خفيفة. dayK > 0 بيخليها نهار
function nightRoom(t, o) {
  o = o || {}; var day = o.day, s = paper() + R(-600, FL2, 1840, 700, FLOORC, 0) + '<rect x="-600" y="' + FL2 + '" width="1840" height="700" fill="url(#hatch)" opacity=".5"/>' + line(-600, FL2, 1240, FL2, INK, 3);
  var wx = o.wx == null ? 430 : o.wx;
  s += R(wx, 230, 160, 200, day ? "#dfeef5" : NIGHT, 2.6, 4) + (day ? sunS(wx + 110, 290, 26, t) : moon(wx + 50, 290, 26, t) + starsN(wx + 20, 240, 130, 170, t, 5)) + line(wx + 80, 230, wx + 80, 430, INK, 2) + line(wx, 330, wx + 160, 330, INK, 2) + R(wx - 10, 430, 180, 14, WOOD, 2);
  if (o.clock !== false) s += clockC(o.cx || 120, o.cy || 300, 56, o.frac == null ? 0.25 : o.frac, t, BLUE);
  return s;
}
function shade(k) { return k <= 0 ? "" : '<rect x="-600" y="-600" width="1840" height="2300" fill="#1e2a48" opacity="' + f(0.16 * clamp(k)) + '"/>'; }
// بيبي نايم على ضهره جوه السرير
function cribBaby(x, y, s, t, o) { o = o || {}; return crib(x, y, s, t) + baby(x + 40 * s, y - 52 * s, 0.85 * s, o.P || BACK, t, o); }
// كريزة
function cherry(x, y, r, t) { return G(x, y, 1, '<path d="M0 ' + f(-r) + ' C' + f(r * 0.2) + ' ' + f(-r * 2.2) + ' ' + f(r * 1.2) + ' ' + f(-r * 2.6) + ' ' + f(r * 1.6) + ' ' + f(-r * 2.8) + '" stroke="#5e7a3a" stroke-width="5" fill="none" stroke-linecap="round"/>' + shape("M" + f(r * 1.5) + " " + f(-r * 2.8) + " C" + f(r * 2.6) + " " + f(-r * 3.4) + " " + f(r * 3.2) + " " + f(-r * 2.6) + " " + f(r * 2.4) + " " + f(-r * 2.2) + " Z", OLIVE, false, 2) + circle(0, 0, r, "#b8323a", true, 2.6) + '<path d="M' + f(-r * 0.5) + ' ' + f(-r * 0.3) + ' a' + f(r * 0.5) + ' ' + f(r * 0.5) + ' 0 0 1 ' + f(r * 0.35) + ' ' + f(-r * 0.35) + '" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/>', Math.sin(t * 2) * 4); }
// معلقة شاي صغيرة (حوالي ٥ مل)
function spoon(x, y, s, t, fill) { return G(x, y, s, R(-150, -8, 150, 16, "#c9ccd0", 2.4, 8) + E(40, 0, 50, 30, "#dfe2e5", 2.6) + (fill ? E(40, 0, 40 * fill, 22 * fill, MILK, 1.6) : ""), -8 + Math.sin(t * 2) * 2); }
// ساعة صغيرة فيها قوس بيتملى (من a لـb جزء من 12 ساعة)
function arcClock(x, y, r, a, b, t, col) {
  var s = circle(x, y, r, "#f8f2e4", false, 3), i;
  for (i = 0; i < 12; i++) { var q = i / 12 * 6.283; s += line(x + Math.cos(q) * r * 0.8, y + Math.sin(q) * r * 0.8, x + Math.cos(q) * r * 0.92, y + Math.sin(q) * r * 0.92, INK, 3); }
  if (b > a + 0.001) { var a0 = a * 6.283 - 1.5708, a1 = b * 6.283 - 1.5708; s += '<path d="M' + x + ' ' + y + ' L' + f(x + Math.cos(a0) * r * 0.9) + ' ' + f(y + Math.sin(a0) * r * 0.9) + ' A' + f(r * 0.9) + ' ' + f(r * 0.9) + ' 0 ' + (b - a > 0.5 ? 1 : 0) + ' 1 ' + f(x + Math.cos(a1) * r * 0.9) + ' ' + f(y + Math.sin(a1) * r * 0.9) + ' Z" fill="' + (col || ORANGE) + '" opacity=".45"/>'; }
  var h = b * 6.283 - 1.5708;
  return s + line(x, y, x + Math.cos(h) * r * 0.75, y + Math.sin(h) * r * 0.75, INK, 6) + line(x, y, x + Math.cos(t * 2) * r * 0.85, y + Math.sin(t * 2) * r * 0.85, ORANGE, 2.4) + circle(x, y, 8, INK, false, 0);
}
// ── قطاع الدماغ من الجنب، الوش لليمين. o.baby: راس بيبي، o.clock: سرعة لف الساعة (0 واقفة)، o.mela: نقط ميلاتونين، o.stop: الساعة بتترعش ──
function headSec(x, y, s, t, o) {
  o = o || {}; var g = "", bb = o.baby;
  var skull = bb ? "M-150 -30 C-170 -200 -40 -270 70 -230 C170 -190 190 -80 160 0 L176 40 C186 54 176 64 164 66 L170 100 C160 112 140 112 130 118 L128 150 C110 176 60 176 30 160 L0 210 L-70 210 L-60 120 C-120 90 -150 40 -150 -30 Z" : "M-140 -40 C-150 -210 -30 -260 70 -230 C160 -200 180 -110 164 -30 L196 30 C204 44 192 52 178 52 L182 92 C176 102 166 106 160 110 L164 136 C150 160 100 168 60 158 L40 230 L-60 230 L-50 110 C-110 80 -140 30 -140 -40 Z";
  g += shape(skull, SKINB, false, 3);
  if (!bb) g += '<path d="M-150 -60 C-160 -200 -40 -280 80 -240 C150 -220 180 -150 170 -100 C150 -140 100 -170 40 -160 C-20 -150 -60 -100 -90 -20 C-110 40 -100 120 -90 200 L-130 200 C-170 120 -160 40 -150 -60 Z" fill="' + HAIRS + '" stroke="' + INK + '" stroke-width="2"/>';
  else g += '<path d="M-110 -170 C-60 -240 40 -250 100 -210 C40 -220 -20 -210 -70 -170 Z" fill="' + HAIRB + '" stroke="' + INK + '" stroke-width="1.8"/>';
  // المخ
  var br = bb ? "M-120 -40 C-130 -170 -20 -220 70 -190 C140 -165 150 -90 130 -40 C110 0 60 10 20 0 C-20 30 -90 30 -120 -40 Z" : "M-110 -50 C-120 -180 -20 -220 70 -195 C140 -172 150 -100 130 -50 C110 -10 60 0 20 -10 C-20 20 -90 20 -110 -50 Z";
  g += shape(br, "#f2c9c2", false, 2.4);
  for (var i = 0; i < 5; i++) g += '<path d="M' + f(-90 + i * 40) + ' ' + f(-150 + (i % 2) * 20) + ' q20 30 0 60 q-20 30 0 60" stroke="#d99a92" stroke-width="2.4" fill="none"/>';
  // المخيخ وجذع المخ
  g += E(-70, 30, 42, 26, "#e8b3ab", 2.2) + shape("M-10 0 C0 40 -10 90 -20 140 L10 140 C20 90 30 40 30 0 Z", "#e8b3ab", false, 2.2);
  // العين والبوق
  g += bb ? '<path d="M110 -40 q14 10 28 0" stroke="' + INK + '" stroke-width="3" fill="none" stroke-linecap="round"/>' : E(130, -60, 5, 6, INK, 0) + line(120, -76, 144, -78, HAIRS, 3);
  // الساعة جوه الدماغ (مكان الساعة البيولوجية)
  var ck = o.clock || 0, jit = o.stop ? Math.sin(t * 30) * 2 : 0, cx = 20 + jit, cy = -40;
  g += circle(cx, cy, 34, "#f8f2e4", false, 2.6) + line(cx, cy, cx, cy - 24, INK, 4) + line(cx, cy, cx + Math.cos(t * ck * 3 - 1.57) * 26, cy + Math.sin(t * ck * 3 - 1.57) * 26, ck ? ORANGE : GREY, 3) + circle(cx, cy, 5, INK, false, 0);
  if (o.glow) g += '<circle cx="' + cx + '" cy="' + cy + '" r="' + f(56 + 6 * Math.sin(t * 4)) + '" fill="url(#glowO)" opacity="' + f(o.glow) + '"/>';
  // الغدة الصنوبرية بتفرز الميلاتونين
  var px = -30, py = -10;
  g += circle(px, py, 11, "#c79ad1", false, 2);
  var m = o.mela || 0;
  for (var j = 0; j < 10 && m > 0; j++) { var p = (t * 0.45 + j / 10) % 1, a = j * 2.4; g += op(m * (1 - p), circle(px + Math.cos(a) * p * 140, py + Math.sin(a) * p * 110 + p * 40, 7, MELA, false, 1.4)); }
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')">' + g + '</g>';
}
// ── جنين متكوّر جوه الرحم. rock هزة، kick رفسة ──
function womb(x, y, r, t, o) {
  o = o || {}; var rock = o.rock || 0, kick = o.kick || 0, g = "";
  g += circle(0, 0, r, "#f0b9a8", false, 3) + circle(0, 0, r * 0.88, "#f8e3d6", false, 1.6);
  var a = Math.sin(t * 2.2) * 14 * rock;
  var fe = E(-10, 18, 46, 54, SKINB, 2.4) + circle(30, -44, 36, SKINB, false, 2.4) + '<path d="M44 -50 q8 6 16 0" stroke="' + INK + '" stroke-width="2.4" fill="none"/>' + (o.awake ? circle(52, -52, 4, INK, false, 0) : "");
  var kk = kick ? Math.max(0, Math.sin(t * 7)) * kick : 0;
  fe += tube([[-30, 50], [-60, 40 + kk * 10], [-40 - kk * 40, 0 - kk * 30]], 18, SKINB) + tube([[10, 30], [40, 20], [36, -6]], 14, SKINB);
  g += G(0, 0, r / 110, fe, a);
  if (kick) g += op(kk, '<path d="M' + f(-r * 0.85) + ' ' + f(-r * 0.3) + ' l-20 -12 M' + f(-r * 0.9) + ' ' + f(-r * 0.1) + ' l-24 0 M' + f(-r * 0.85) + ' ' + f(r * 0.1) + ' l-20 12" stroke="' + ORANGE + '" stroke-width="4" stroke-linecap="round"/>');
  return G(x, y, 1, g);
}
// ── رسم دورات النوم: موجة عمق النوم على 6 ساعات. per طول الدورة بالدقايق. k بيرسمها من الشمال لليمين ──
function hypno(x, y, w, h, per, k, t, col, o) {
  o = o || {}; var s = "", P = [], N = 160, mins = 360;
  for (var i = 0; i <= N; i++) { var m = i / N * mins, ph = (m % per) / per, dep = Math.sin(ph * Math.PI); dep = Math.pow(dep, 0.7); P.push([x + w - i / N * w, y + dep * h]); }   // الوقت ماشي من اليمين للشمال
  s += line(x - 6, y, x + w + 6, y, INK, 1.6, ' stroke-dasharray="5 6" opacity=".5"');
  var n = Math.max(2, Math.round(clamp(k) * N)), sub = P.slice(0, n + 1);
  s += '<path d="' + poly(sub) + '" stroke="' + INK + '" stroke-width="7" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="' + poly(sub) + '" stroke="' + col + '" stroke-width="4" fill="none" stroke-linejoin="round" stroke-linecap="round"/>';
  // نقط الصحيان في آخر كل دورة
  if (o.wake) for (var c = per; c < mins; c += per) { if (c / mins > k) break; var wx = x + w - c / mins * w, p = 0.6 + 0.4 * Math.sin(t * 6 + c); s += circle(wx, y, 9 + 4 * p * o.wake, o.wakeCol || ORANGE, false, 2) + (o.wake > 0.5 ? op(o.wake * p, circle(wx, y, 20, "none", false, 1.6)) : ""); }
  return s;
}
function hypnoCard(y, title, col, t) { return card(50, y - 60, 540, 220) + T(title, 320, y - 80, 32, col, 900); }
// خريطة كندا تقريبية
function mapCanada(x, y, s, k) { k = pop(k); if (k <= 0) return ""; return G(x, y, k * s, shape("M-210 -40 L-190 -90 L-150 -100 L-120 -130 L-70 -110 L-40 -140 L0 -120 L30 -150 L60 -120 L100 -130 L120 -100 L160 -110 L200 -70 L210 -30 L180 0 L150 10 L120 40 L80 30 L40 40 L10 60 L-20 40 L-200 40 Z", "#e2cfa6", true, 2.6) + R(-200, 40, 220, 10, "none", 0) + line(-200, 40, 20, 40, INK, 3, ' stroke-dasharray="8 6"') + '<path d="M-10 -40 l8 -14 l8 14 l14 -6 l-6 14 l10 8 l-30 0 l10 -8 l-6 -14 Z" fill="#c4323a" stroke="' + INK + '" stroke-width="1.6"/>'); }
function pie(x, y, r, frac, col, t) { var a1 = frac * 6.283 - 1.5708, s = circle(x, y, r, "#f8f2e4", false, 3); if (frac > 0.005) s += '<path d="M' + x + ' ' + y + ' L' + x + ' ' + f(y - r) + ' A' + r + ' ' + r + ' 0 ' + (frac > 0.5 ? 1 : 0) + ' 1 ' + f(x + Math.cos(a1) * r) + ' ' + f(y + Math.sin(a1) * r) + ' Z" fill="' + (col || ORANGE) + '" stroke="' + INK + '" stroke-width="2.6"/><path d="M' + x + ' ' + y + ' L' + x + ' ' + f(y - r) + ' A' + r + ' ' + r + ' 0 ' + (frac > 0.5 ? 1 : 0) + ' 1 ' + f(x + Math.cos(a1) * r) + ' ' + f(y + Math.sin(a1) * r) + ' Z" fill="url(#hatch)"/>'; return s; }
// سنة طالعة في اللثة (قطاع)
function toothSec(k, t) { var up = lerp(60, 0, clamp(k)); return R(-110, -10, 220, 120, "#e79f8c", 2.6, 30) + '<path d="M-110 -10 Q0 -40 110 -10" stroke="' + INK + '" stroke-width="2.6" fill="#f0b9a8"/>' + G(0, up, 1, shape("M-34 -40 C-34 -70 34 -70 34 -40 L30 40 L16 70 L8 40 L-8 40 L-16 70 L-30 40 Z", BONE, false, 2.6)) + op(clamp(k) * (0.5 + 0.5 * Math.sin(t * 6)), '<path d="M-60 -50 l-16 -16 M60 -50 l16 -16 M0 -80 l0 -20" stroke="' + ORANGE + '" stroke-width="4" stroke-linecap="round"/>'); }
// باب أوضة (o: فتحة 0..1)
function door(x, y, k) { return R(x, y - 300, 140, 300, "#5a4632", 2.6, 2) + shape("M" + x + " " + (y - 300) + " L" + f(x + 140 - 100 * k) + " " + f(y - 300 - 20 * k) + " L" + f(x + 140 - 100 * k) + " " + f(y + 20 * k) + " L" + x + " " + y + " Z", WOOD, true, 2.6) + circle(x + 120 - 86 * k, y - 150, 6, "#e8c66a", false, 1.6); }
// الست نايمة في السرير (mama3 متلففة، والبطانية فوقها)
function momBed(x, y, s, t, o) {
  o = o || {}; var turn = o.turn || 0, g = "";
  g += R(-300, -40, 600, 60, BEDW, 2.6, 6) + R(-310, -140, 26, 180, BEDW, 2.6, 4) + R(-284, -70, 568, 34, "#f4efe0", 2.2, 10) + pillow(-220, -96, 140, 50, 0, "#f4efe0");
  g += G(150, -100, 1, '<g transform="rotate(' + f(-90 + turn * 4) + ')">' + mama(0, 0, 0.7, t, { stand: 1, sleep: 1, hand: [40, -250] }) + '</g>');
  g += shape("M-160 -130 C-60 " + f(-170 + turn * 6) + " 160 -160 290 -110 L290 -50 L-170 -50 Z", BLANK, true, 2.6) + '<path d="M-120 -110 C-20 -140 140 -130 260 -100" stroke="' + BLANKD + '" stroke-width="2.4" fill="none"/>';
  if (o.belly) g += o.belly;
  return G(x, y, s, g);
}

// ══════════════ المشاهد ══════════════
var SX = 290, SY = 600;
// 0: الساعة ٣ الفجر، البيبي بيعيّط في السرير، والأم واقفة تعبانة
shot(0, camMove([320, 620, 1.12], [320, 610, 1.0]), function (u, d, t) {
  var s = nightRoom(t, { frac: 0.25 }) + cribBaby(225, FL2, 1.0, t, { cry: 1 }) + cry(140, FL2 - 120, 1, t);
  s += mama(500, FL2, 1.25, t, { stand: 1, worry: 1, hand: [40, -250] }) + tag("٣ الفجر", 120, 400, (u - 0.4) / 0.4, BLUE, 28) + shade(1);
  return s;
});
// 1: بيعاند ولا فيه حاجة جوّاه؟
shot(1, camMove([320, 660, 1.1], [320, 640, 1.2]), function (u, d, t) {
  var s = nightRoom(t, { frac: 0.27 }) + cribBaby(320, FL2, 1.3, t, { cry: 1, xray: ease((u - 1.4) / 0.6) * 0.8 }) + cry(210, FL2 - 140, 1 - ease((u - 1.4) / 0.6), t);
  s += tag("بيعاند؟", 200, 420, (u - 0.3) / 0.4, ORANGE, 32) + crossMark(200, 420, 0.7, ease((u - 1.2) / 0.4));
  s += op(ease((u - 1.6) / 0.5), gearS(270, FL2 - 112, 22, t, 1.5, ORANGE) + gearS(304, FL2 - 96, 16, t, -2, BLUE));
  s += qMark(450, 380, (u - 1.8) / 0.4, t, 0.8) + shade(1);
  return s;
});
// 2: أول سبب… معدته
shot(2, camMove([320, 580, 1.05], [320, 560, 1.12]), function (u, d, t) {
  var s = paper() + baby(400, 900, 1.6, BACK, t, { cry: 1, xray: 0.6 });
  s += op(ease((u - 0.2) / 0.4), '<circle cx="330" cy="840" r="' + f(60 + 8 * Math.sin(t * 5)) + '" fill="url(#glowO)"/>' + line(330, 820, 330, 640, INK, 2, ' stroke-dasharray="6 6"'));
  s += inset(330, 470, 170, stomach(-10, 40, 0.48, t, { milk: 0.3 }), (u - 0.2) / 0.4);
  s += tag("السبب الأول", 320, 220, u / 0.4, ORANGE, 34) + label(300, 520, 520, 700, "المعدة", OLIVE, ease((u - 0.5) / 0.5), 30);
  return s;
});
// 3: معدة المولود قد حباية الكريز
shot(3, camMove([320, 580, 1.0], [320, 580, 1.06]), function (u, d, t) {
  var s = paper() + card(40, 320, 560, 470) + stomach(190, 600, 0.45, t, { milk: 0.4 });
  s += op(ease((u - 1.2) / 0.4), T("=", 340, 620, 90, ORANGE, 900)) + (u > 1.5 ? cherry(470, 640, pop((u - 1.5) / 0.4) * 70, t) : "");
  s += tag("أول يوم", 320, 270, (u - 0.5) / 0.4, BLUE, 30) + nb("قد حباية الكريز", 320, 880, (u - 2.0) / 0.4, 26);
  return s;
});
// 4: بتشيل ٥–٧ مل بس: المعدة بتتملى من المعلقة
shot(4, camMove([320, 580, 1.0], [320, 600, 1.05]), function (u, d, t) {
  var k = ease((u - 0.3) / 2.0), s = paper() + stomach(SX, SY + 60, 0.8, t, { milk: lerp(0.05, 0.75, k), top: esoFlow(t, 5, 0.7, 1, 0) });
  s += spoon(470, 330, 0.9, t, 1 - k * 0.8) + nb("٥ – ٧ مل", 330, 900, (u - 0.8) / 0.4, 30) + tag("معلقة صغيرة", 470, 230, (u - 1.6) / 0.4, OLIVE, 26);
  return s;
});
// 5: لبن الأم بيتهضم في ساعة ونص لساعتين
shot(5, camMove([320, 600, 1.0], [320, 600, 1.06]), function (u, d, t) {
  var k = ease((u - 0.3) / (d - 0.6)), s = paper() + stomach(240, SY + 80, 0.72, t, { milk: lerp(0.7, 0.08, k) });
  s += arrows(t, 380, 780, 470, 880, 3, OLIVE, 30) + arcClock(470, 330, 100, 0, lerp(0, 2 / 12, k), t, ORANGE);
  s += nb("١:٣٠ – ٢ ساعة", 470, 490, (u - 1.6) / 0.4, 24) + tag("بيتهضم بسرعة", 230, 250, (u - 0.6) / 0.4, OLIVE, 26);
  return s;
});
// 6: المعدة فضيت، والبيبي جعان بيعيّط، ٨–١٢ رضعة في اليوم
shot(6, camMove([320, 600, 1.0], [320, 620, 1.04]), function (u, d, t) {
  var s = paper() + stomach(170, 420, 0.45, t, { milk: 0.03 }) + op(0.5 + 0.5 * Math.sin(t * 8), T("قرررر", 170, 260, 28, ORANGE, 900));
  s += baby(450, 560, 0.95, BACK, t, { cry: 1 }) + cry(330, 470, 1, t);
  var n = counter(u, 1.2, d - 0.4, 8, 12);
  for (var i = 0; i < 12; i++) { var k = pop((u - 1.0 - i * 0.12) / 0.3); if (k > 0) s += bottle(90 + (i % 6) * 92, 760 + Math.floor(i / 6) * 150, 0.3 * k, t, i < n ? 0.7 : 0.05, {}); }
  s += nb(ar(n) + " رضعة في اليوم", 320, 1000, (u - 1.2) / 0.4, 24);
  return s;
});
// 7: تاني سبب… الساعة اللي جوّه دماغه لسه ما اشتغلتش
shot(7, camMove([320, 560, 1.0], [320, 540, 1.1]), function (u, d, t) {
  var s = paper() + headSec(300, 580, 1.35, t, { baby: 1, clock: 0, stop: u > 1.0, glow: ease((u - 1.0) / 0.5) * 0.7 });
  s += tag("السبب التاني", 200, 220, u / 0.4, ORANGE, 30) + label(327, 526, 180, 930, "الساعة البيولوجية", BLUE, ease((u - 0.8) / 0.5), 28);
  s += crossMark(520, 300, 0.6, ease((u - 1.8) / 0.4)) + op(ease((u - 1.8) / 0.4), T("واقفة", 520, 410, 34, ORANGE, 900));
  return s;
});
// 8: جسمك إنتي بيفرز الميلاتونين بالليل
shot(8, camMove([320, 560, 1.0], [300, 560, 1.08]), function (u, d, t) {
  var s = paper() + R(440, 200, 160, 180, NIGHT, 2.6, 6) + moon(500, 270, 30, t) + starsN(450, 210, 140, 150, t, 4);
  s += headSec(270, 600, 1.3, t, { clock: 1, mela: ease((u - 0.6) / 0.6) });
  s += label(231, 587, 230, 960, "الميلاتونين", BLUE, ease((u - 1.0) / 0.5), 30) + zzz(470, 470, t, ease((u - 1.8) / 0.4), BLUE);
  return s;
});
// 9: الطفل بيبدأ يظبط الهرمون ده على ٣ شهور
shot(9, camMove([320, 560, 1.0], [320, 560, 1.05]), function (u, d, t) {
  var k = ease((u - 0.4) / 2.2), on = clamp((k - 0.95) / 0.05);
  var s = paper() + headSec(300, 520, 1.05, t, { baby: 1, clock: on, mela: on, stop: on < 1 && k > 0.2, glow: on * 0.6 });
  s += R(80, 860, 480, 16, "#ece2cc", 2.2, 8) + R(560 - 480 * k, 860, 480 * k, 16, OLIVE, 2.2, 8);
  for (var m = 0; m <= 3; m++) s += circle(560 - m * 160, 868, 12, m <= k * 3 + 0.01 ? OLIVE : "#f8f2e4", false, 2.2) + T(ar(m), 560 - m * 160, 920, 26, INK, 800);
  s += T("شهور", 320, 980, 26, GREY, 800) + tag("٣ شهور", 80, 790, (u - 2.4) / 0.4, ORANGE, 28) + check(500, 260, (u - 2.8) / 0.4);
  return s;
});
// 10: وهو في بطنك، حركتك طول النهار بتهزّه وتنيّمه
shot(10, camMove([320, 600, 1.0], [360, 560, 1.12]), function (u, d, t) {
  var walk = Math.sin(t * 4) * 6;
  var s = nightRoom(t, { day: 1, clock: false }) + G(0, walk * 0.3, 1, mama(300, FL2, 1.45, t, { stand: 1, smile: 1, hand: [40, -250] }));
  s += op(ease((u - 0.3) / 0.4), line(330, 560, 470, 520, INK, 2, ' stroke-dasharray="6 6"')) + inset(470, 470, 120, womb(0, 0, 100, t, { rock: 1 }) + zzz(40, -50, t, 1, BLUE), (u - 0.3) / 0.4);
  s += tag("النهار", 140, 240, (u - 0.8) / 0.4, ORANGE, 30) + arrows(t, 180, 900, 420, 900, 3, OLIVE, 10);
  return s;
});
// 11: بالليل لما تريّحي هو يصحى ويلعب… وبيتولد بنفس العادة
shot(11, camMove([320, 620, 1.0], [320, 620, 1.04]), function (u, d, t) {
  var sw = 3.2, s;
  if (u < sw) {
    s = nightRoom(t, { clock: false, wx: 60 }) + momBed(330, FL2 - 10, 0.95, t, {}) + zzz(150, 640, t, 1, BLUE);
    s += op(ease((u - 0.4) / 0.4), line(330, 790, 440, 430, INK, 2, ' stroke-dasharray="6 6"')) + inset(440, 380, 120, womb(0, 0, 100, t, { kick: 1, awake: 1 }), (u - 0.4) / 0.4) + tag("الليل", 470, 220, (u - 0.6) / 0.4, BLUE, 30);
  } else {
    s = nightRoom(t, { frac: 0.2 }) + cribBaby(300, FL2, 1.3, t, { smile: 1 }) + op(0.6 + 0.4 * Math.sin(t * 5), star(330, 640, 14) + star(420, 610, 10)) + tag("نفس العادة!", 320, 480, (u - sw - 0.2) / 0.4, ORANGE, 30);
  }
  return s + shade(1);
});
// 12: تالت سبب… نومه مختلف عن نومك
shot(12, camMove([320, 560, 1.0], [320, 560, 1.05]), function (u, d, t) {
  var s = paper() + tag("السبب التالت", 420, 230, u / 0.4, ORANGE, 30);
  s += hypnoCard(420, "نومك", ORANGE, t) + hypno(80, 400, 480, 110, 90, ease((u - 0.4) / 1.6), t, ORANGE);
  s += hypnoCard(740, "نوم البيبي", BLUE, t) + hypno(80, 720, 480, 110, 50, ease((u - 0.8) / 1.6), t, BLUE);
  s += moon(110, 230, 30, t);
  return s;
});
// 13: دورة نومك ٩٠ دقيقة
shot(13, camMove([320, 520, 1.0], [320, 470, 1.25]), function (u, d, t) {
  var s = paper() + hypnoCard(420, "نومك", ORANGE, t) + hypno(80, 400, 480, 110, 90, 1, t, ORANGE);
  s += op(0.35, hypnoCard(740, "نوم البيبي", BLUE, t) + hypno(80, 720, 480, 110, 50, 1, t, BLUE));
  var x1 = 560, x0 = 560 - 480 * 90 / 360, k = ease((u - 0.4) / 0.8);
  s += op(k, '<path d="M' + x1 + ' 560 L' + f(lerp(x1, x0, k)) + ' 560" stroke="' + ORANGE + '" stroke-width="4"/>' + line(x1, 545, x1, 575, ORANGE, 4) + line(lerp(x1, x0, k), 545, lerp(x1, x0, k), 575, ORANGE, 4));
  s += nb("٩٠ دقيقة", 440, 600, (u - 1.0) / 0.4, 22);
  return s;
});
// 14: دورة البيبي ٥٠ دقيقة بس
shot(14, camMove([320, 780, 1.25], [320, 720, 1.1]), function (u, d, t) {
  var s = paper() + op(0.35, hypnoCard(420, "نومك", ORANGE, t) + hypno(80, 400, 480, 110, 90, 1, t, ORANGE));
  s += hypnoCard(740, "نوم البيبي", BLUE, t) + hypno(80, 720, 480, 110, 50, 1, t, BLUE);
  var x1 = 560, x0 = 560 - 480 * 50 / 360, k = ease((u - 0.3) / 0.8);
  s += op(k, '<path d="M' + x1 + ' 880 L' + f(lerp(x1, x0, k)) + ' 880" stroke="' + BLUE + '" stroke-width="4"/>' + line(x1, 865, x1, 895, BLUE, 4) + line(lerp(x1, x0, k), 865, lerp(x1, x0, k), 895, BLUE, 4));
  s += nb("٥٠ دقيقة بس", 400, 940, (u - 0.9) / 0.4, 22);
  return s;
});
// 15: نص نومه نوم خفيف نشيط: عينه بتتحرك وبيبتسم وبيتنفض
shot(15, camMove([320, 600, 1.0], [320, 580, 1.08]), function (u, d, t) {
  var tw = u > 3.4 ? Math.max(0, Math.sin(t * 9)) : 0;
  var P = Object.assign({}, BACK, { haF: [BACK.haF[0] + tw * 14, BACK.haF[1] - tw * 26], ftF: [BACK.ftF[0] + tw * 10, BACK.ftF[1] - tw * 18] });
  var s = paper() + E(330, 790, 290, 50, "#f4efe0", 2.4) + pillow(130, 760, 170, 60, 0, "#f4efe0") + baby(420, 800, 1.7, P, t, { sleep: 1, smile: u > 2.2 });
  var hx = 420 - 160 * 1.7, hy = 800 - 42 * 1.7;
  s += op(ease((u - 0.8) / 0.4), '<path d="M' + f(hx - 30) + ' ' + f(hy - 90) + ' l-14 -16 M' + f(hx) + ' ' + f(hy - 100) + ' l0 -20 M' + f(hx + 30) + ' ' + f(hy - 90) + ' l14 -16" stroke="' + ORANGE + '" stroke-width="4" stroke-linecap="round"/>') + op(ease((u - 0.8) / 0.4), inset(170, 400, 100, G(0, 0, 1.9, babyHead({ sleep: 1, smile: u > 2.2 }, t)) + E(36 + Math.sin(t * 7) * 8, -16, 12, 6, SKINS, 1.2), 1));
  s += op(tw, '<path d="M' + f(420 + BACK.haF[0] * 1.7) + ' ' + f(800 + BACK.haF[1] * 1.7 - 60) + ' l-12 -14 M' + f(420 + BACK.haF[0] * 1.7 + 30) + ' ' + f(800 + BACK.haF[1] * 1.7 - 60) + ' l12 -14" stroke="' + ORANGE + '" stroke-width="4" stroke-linecap="round"/>');
  s += pie(470, 380, 80, ease((u - 0.2) / 0.8) * 0.5, BLUE, t) + nb("٥٠٪ نوم نشط", 330, 950, (u - 0.6) / 0.4, 22) + label(170, 400, 170, 560, "عينه بتتحرك", OLIVE, ease((u - 1.2) / 0.5), 22);
  return s;
});
// 16: في آخر كل دورة صحوة صغيرة… ولو ما لقاش الحضن يعيّط
shot(16, camMove([320, 560, 1.0], [320, 600, 1.03]), function (u, d, t) {
  var sw = 2.4, s;
  if (u < sw) {
    s = paper() + hypnoCard(560, "نوم البيبي", BLUE, t) + hypno(80, 540, 480, 110, 50, 1, t, BLUE, { wake: ease((u - 0.3) / 0.5) });
    s += tag("صحوة صغيرة", 320, 340, (u - 0.8) / 0.4, ORANGE, 28);
  } else {
    var v = u - sw, gone = ease(v / 0.8);
    s = nightRoom(t, { frac: 0.3 }) + cribBaby(300, FL2, 1.3, t, { cry: v > 0.9, sleep: v <= 0.9 }) + cry(190, FL2 - 140, ease((v - 0.9) / 0.3), t);
    s += op(1 - gone, '<path d="M180 760 C200 700 420 700 440 760" stroke="' + BLOUSE + '" stroke-width="30" fill="none" stroke-linecap="round" opacity=".8"/>') + op(gone, '<path d="M180 760 C200 700 420 700 440 760" stroke="' + INK + '" stroke-width="3" fill="none" stroke-dasharray="8 8"/>') + tag("فين الحضن؟", 320, 470, (v - 0.6) / 0.4, ORANGE, 28) + shade(1);
  }
  return s;
});
// 17: وإنتي كمان بتصحي كذا مرة بس مش بتفتكري
shot(17, camMove([320, 600, 1.0], [320, 600, 1.05]), function (u, d, t) {
  var turn = Math.sin(t * 1.6);
  var s = nightRoom(t, { clock: false, wx: 60 }) + momBed(330, FL2 - 10, 0.95, t, { turn: turn }) + zzz(150, 640, t, 1, BLUE);
  s += card(60, 190, 520, 220) + hypno(90, 250, 460, 100, 90, 1, t, ORANGE, { wake: ease((u - 0.8) / 0.5) });
  s += tag("مش بتفتكري", 320, 480, (u - 2.8) / 0.4, OLIVE, 26) + shade(1);
  return s;
});
// 18: الصحيان الكتير ممكن يكون حماية: مخه صاحي لنَفَسه
shot(18, camMove([320, 640, 1.1], [320, 620, 1.2]), function (u, d, t) {
  var br = 0.5 + 0.5 * Math.sin(t * 2.6);
  var s = nightRoom(t, { frac: 0.35 }) + cribBaby(320, FL2, 1.3, t, { sleep: 1 });
  s += op(ease((u - 0.6) / 0.5), '<circle cx="330" cy="' + (FL2 - 110) + '" r="' + f(70 + 20 * br) + '" fill="none" stroke="' + BLUE + '" stroke-width="4" opacity="' + f(1 - br * 0.6) + '"/>' + '<circle cx="190" cy="' + (FL2 - 130) + '" r="' + f(40 + 6 * br) + '" fill="url(#glowO)"/>');
  s += G(450, 380, pop((u - 1.4) / 0.5), shape("M0 -90 L70 -60 C70 10 40 60 0 90 C-40 60 -70 10 -70 -60 Z", OLIVE, true, 3) + '<path d="M-26 0 L-6 22 L28 -20" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>');
  s += tag("ممكن", 200, 300, (u - 1.8) / 0.4, GREY, 26) + label(330, FL2 - 110, 520, 620, "نَفَسه", BLUE, ease((u - 2.6) / 0.5), 26) + shade(0.8);
  return s;
});
// 19: السنان على ٦ شهور، والخوف من بُعدك على ٨ شهور
shot(19, camMove([320, 600, 1.0], [320, 600, 1.04]), function (u, d, t) {
  var sw = 2.6, s;
  if (u < sw) {
    s = paper() + G(320, 520, 1.6, toothSec(ease((u - 0.3) / 1.4), t)) + tag("السنان", 320, 260, (u - 0.6) / 0.4, ORANGE, 30) + nb("٦ شهور", 320, 820, (u - 1.0) / 0.4, 26);
  } else {
    var v = u - sw, k = ease(v / 1.2);
    s = nightRoom(t, { clock: false }) + door(60, FL2, 0.9) + G(lerp(330, 130, k), 0, 1, mama(0, FL2, 1.2, t, { stand: 1, hand: [40, -250] })) ;
    s += baby(430, FL2, 1.1, SIT, t, { cry: v > 0.8 }) + tube([[440, FL2 - 150], [400, FL2 - 180], [360, FL2 - 200]], 18, ONES) + cry(500, FL2 - 210, ease((v - 0.8) / 0.3), t);
    s += tag("الخوف من بُعدك", 320, 260, (v - 0.2) / 0.4, ORANGE, 28) + nb("٨ شهور", 320, 1000, (v - 0.6) / 0.4, 24);
  }
  return s;
});
// 20: دراسة كندا: ٣٨٪ من أطفال ٦ شهور مش بيناموا ٦ ساعات ورا بعض
shot(20, camMove([320, 580, 1.0], [320, 580, 1.05]), function (u, d, t) {
  var s = paper() + mapCanada(320, 330, 1.2, (u - 0.2) / 0.5) + tag("دراسة", 120, 190, (u - 0.6) / 0.4, BLUE, 26);
  var k = ease((u - 2.0) / 1.4);
  s += pie(200, 720, 130, k * 0.38, ORANGE, t) + op(ease((u - 2.0) / 0.4), T(ar(Math.round(k * 38)) + "٪", 200, 900, 50, ORANGE, 900));
  s += G(460, 700, pop((u - 3.6) / 0.4), card(-120, -120, 240, 240) + arcClock(0, -10, 80, 0, 0.5, t, BLUE) + T("< ٦ ساعات", 0, 104, 26, INK, 900));
  s += nb("أطفال ٦ شهور", 320, 1000, (u - 1.4) / 0.4, 22);
  return s;
});
// 21: «نام الليل كله» في الأبحاث = ٥ ساعات بس!
shot(21, camMove([320, 600, 1.0], [320, 600, 1.06]), function (u, d, t) {
  var k = ease((u - 1.2) / 1.6);
  var s = nightRoom(t, { clock: false, frac: 0 }) + mama(470, FL2, 1.2, t, { stand: 1, hold: 1, bsleep: 1, smile: u > 3.2, hand: [90, -380] });
  s += G(220, 420, 1, card(-170, -170, 340, 340) + arcClock(0, 0, 130, 0, k * 5 / 12, t, OLIVE)) + bubble("نام الليل كله", 220, 180, (u - 0.2) / 0.4, 26);
  s += nb("٥ ساعات بس!", 220, 700, (u - 2.8) / 0.4, 28) + shade(0.6);
  return s;
});
