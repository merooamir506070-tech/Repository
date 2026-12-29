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
  else g += '<path d="M-11 0 C-13 -9 -7 -17 2 -17 C8 -17 12 -14 13 -9 C9 -11 4 -11 1 -8 C-2 -6 -4 -6 -5 -3 C-6 -1 -8 1 -11 0 Z" fill="' + HAIRC + '" stroke="' + INK + '" stroke-width="1.2"/>' + '<path d="M13.4 2 C13 6 11 9 7.5 10" stroke="' + INK + '" stroke-width=".6" fill="none" opacity=".35"/>';
  return '<g transform="rotate(' + f(rot) + ')">' + g + '</g>';
}
function person(x, y, s, P, o) {
  o = o || {}; if (!o.who) o.who = "nw"; var nw = o.who === "nw"; if (nw) { o.belt = 0; o.collar = 0; }
  var J = joints(P), fik = o.who === "fikri", sh = o.coat ? COAT : (fik ? FSHIRT : nw ? "#a8434f" : SHIRT), pa = fik ? FPANTS : nw ? "#7d8590" : PANTS, skin = o.pale ? "#ead6c6" : SKINB, g = "";
  var shD = o.coat ? "#dcd8cc" : (fik ? "#357a75" : nw ? "#86333d" : "#44698c"), paD = fik ? "#5a4b3a" : nw ? "#636a74" : "#333e4e";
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
var BRAIN = "#e9b8ae", BRAIND = "#d99a90", CAUD = "#8fb0cf", THAL = "#c3a3d3", OFCC = "#f0a06a", GERM = "#7ea04a", FIRE = "#f08a2a", TILE = "#dfe7e6", WOOD3 = "#a8794a", DOORC = "#b98a5a", SEP = "#e2cfa6";
var FY = 900;   // الأرض
var HX = 290, HY = 640, HS = 0.92;   // مكان قطاع الراس

// ══ إيد بتشاور (من فيديو الحمام) ══
function hand(x, y, s, rot) { return G(x, y, s, shape("M0 0 L-8 -60 C-10 -76 8 -78 10 -62 L14 -20 L18 -30 C22 -44 38 -40 36 -26 L40 -30 C46 -42 60 -36 58 -22 L62 -24 C68 -34 82 -28 80 -14 L74 40 C70 60 54 70 34 70 L12 70 C0 60 -6 40 0 0 Z", SKINB, false, 2.4), rot); }

// ══ بوزات زيزو الزيادة ══
POSE.REACH = { tr: -90, th1: 92, sh1: 90, th2: 86, sh2: 90, ua1: 30, fa1: -4, ua2: 84, fa2: 92, hd: 6 };
POSE.THINK = { tr: -90, th1: 92, sh1: 90, th2: 86, sh2: 90, ua1: 60, fa1: -120, ua2: 84, fa2: 92, hd: -8 };
POSE.SCARED = { tr: -96, th1: 96, sh1: 92, th2: 84, sh2: 88, ua1: -30, fa1: -150, ua2: 70, fa2: -140, hd: 8 };
POSE.WASH = { tr: -82, th1: 92, sh1: 90, th2: 86, sh2: 90, ua1: 50, fa1: 10, ua2: 40, fa2: 0, hd: 18 };
POSE.SMILE = { tr: -90, th1: 92, sh1: 90, th2: 86, sh2: 90, ua1: 100, fa1: 96, ua2: 80, fa2: 88, hd: 0 };
function walkPose(t, sp) { var a = Math.sin(t * (sp || 7)); return lerpPose(lerpPose(POSE.STAND, POSE.WALK, (a + 1) / 2), lerpPose(POSE.WALK, POSE.STAND, (a + 1) / 2), 0.5 + 0.5 * a); }

// ══ أوضة: ورق + أرضية ══
function floorBg(t, col) { return paper() + R(-600, FY, 1840, 700, col || "#e3d6bb", 0) + '<rect x="-600" y="' + FY + '" width="1840" height="700" fill="url(#hatch)" opacity=".5"/>' + line(-600, FY, 1240, FY, INK, 3); }
// ══ ناس صغيرين (راس وكتف) ══
function mini(x, y, s, col, glow) { return G(x, y, s, (glow ? '<circle cy="-14" r="34" fill="url(#glowO)"/>' : "") + shape("M-16 14 C-16 -4 16 -4 16 14 Z", col, false, 1.6) + circle(0, -12, 10, glow ? "#f7c9a8" : SKINB, false, 1.6)); }

// ══ سحابة فكرة ══
function cloud(x, y, s, inner, k) { k = pop(k); if (k <= 0) return ""; var g = ""; [[-60, 0, 50], [0, -24, 60], [64, -4, 50], [24, 30, 46], [-34, 30, 44]].forEach(function (c) { g += circle(c[0], c[1], c[2], "#fff", false, 2.4); }); [[-60, 0, 47], [0, -24, 57], [64, -4, 47], [24, 30, 43], [-34, 30, 41]].forEach(function (c) { g += '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + c[2] + '" fill="#fff"/>'; }); return G(x, y, s * k, g + inner); }
function trailDots(x1, y1, x2, y2, k) { var s = ""; for (var i = 0; i < 3; i++) s += op(clamp(k * 3 - i), circle(lerp(x1, x2, i / 3), lerp(y1, y2, i / 3), 6 + i * 4, "#fff", false, 2)); return s; }
// ══ جرس إنذار: ring من 0 (ساكت) لـ1 (بيرن جامد) ══
function bell(x, y, s, t, ring) {
  var a = ring > 0 ? Math.sin(t * 28) * 16 * ring : 0, g = "";
  g += '<g transform="rotate(' + f(a) + ' 0 -60)">' + shape("M-50 30 C-50 -30 -36 -60 0 -62 C36 -60 50 -30 50 30 L64 46 L-64 46 Z", "#e2b23c", true, 2.6) + circle(0, -66, 9, "#e2b23c", false, 2.2) + circle(f(Math.sin(t * 28) * 10 * ring), 56, 11, "#b8862a", false, 2.2) + '</g>';
  if (ring > 0) for (var i = 0; i < 3; i++) { var p = (t * 2 + i / 3) % 1; g += op(ring * (1 - p), '<path d="M' + f(70 + p * 40) + ' -30 q' + f(18 + p * 10) + ' 30 0 60 M' + f(-70 - p * 40) + ' -30 q' + f(-18 - p * 10) + ' 30 0 60" stroke="' + ORANGE + '" stroke-width="4" fill="none" stroke-linecap="round"/>'); }
  return G(x, y, s, g);
}

// ══ قطاع الراس من الجنب (الوش ناحية اليمين) ══
// o: loop (رسم الدايرة 0..1)، dot (مكان النقطة على الدايرة 0..1 أو null)، spin (عدد النقط اللي بتلف)، sp (سرعتها)،
//    gO/gC/gT توهج مقدمة المخ/النواة/المهاد، scan (أشعة: خلفية غامقة وبقع سخنة)، hot (قوة البقع)، calm (الدايرة خضرا)
var CIRC = [[140, 8], [118, -38], [72, -58], [36, -44], [-4, -8], [30, 30], [90, 34], [140, 8]];
function headSec(x, y, s, t, o) {
  o = o || {}; var g = "", sc = o.scan;
  var HEAD = "M-40 330 L-36 205 C-150 190 -228 110 -230 -10 C-232 -150 -128 -238 6 -238 C132 -238 216 -164 222 -60 C224 -36 222 -22 226 -6 C234 14 244 34 258 58 C250 68 240 70 232 72 C236 86 234 100 228 108 C232 124 226 140 214 150 C210 174 194 196 164 202 C134 206 110 204 92 200 L98 330 Z";
  g += '<path d="' + HEAD + '" fill="' + (sc ? "#2b3136" : SKINB) + '" stroke="' + (sc ? "#7d8a92" : INK) + '" stroke-width="2.6" stroke-linejoin="round"/>';
  if (!sc) g += '<path d="' + HEAD + '" fill="url(#hatch)" opacity=".35"/>';
  // الجمجمة
  var SK = "M-150 128 C-218 76 -216 -142 -122 -204 C-40 -250 112 -240 178 -154 C214 -104 214 -40 204 -2 C196 28 176 44 154 44 C126 44 112 62 102 84 L40 116 C0 144 -80 156 -150 128 Z";
  g += '<path d="' + SK + '" fill="' + (sc ? "#3a4248" : BONE) + '" stroke="' + (sc ? "#7d8a92" : INK) + '" stroke-width="2.4"/>';
  // المخ
  var BR = "M-138 100 C-200 46 -196 -128 -112 -180 C-32 -224 100 -214 160 -140 C190 -100 192 -40 180 -10 C170 14 150 22 130 22 C106 22 92 40 80 60 C40 76 0 70 -30 80 C-70 96 -110 112 -138 100 Z";
  g += '<path d="' + BR + '" fill="' + (sc ? "#4a535a" : BRAIN) + '" stroke="' + (sc ? "#8e9aa2" : INK) + '" stroke-width="2.4"/>';
  var GY_ = ["M-150 -60 C-120 -80 -130 -110 -100 -130", "M-110 -10 C-80 -40 -100 -70 -60 -90", "M-60 -150 C-30 -170 0 -160 20 -180", "M40 -170 C60 -150 90 -160 110 -150", "M120 -110 C140 -90 150 -60 170 -60", "M-170 30 C-140 20 -130 40 -100 30", "M-60 50 C-40 30 -10 40 10 30", "M-20 -120 C0 -100 30 -110 50 -100", "M90 -100 C100 -80 130 -80 140 -60"];
  GY_.forEach(function (d) { g += '<path d="' + d + '" stroke="' + (sc ? "#6c767d" : BRAIND) + '" stroke-width="3" fill="none" stroke-linecap="round"/>'; });
  // المخيخ وجذع المخ
  g += '<path d="M-20 70 C-24 120 -30 160 -40 210 L-4 214 C4 160 10 120 18 76 Z" fill="' + (sc ? "#4a535a" : BRAIND) + '" stroke="' + (sc ? "#8e9aa2" : INK) + '" stroke-width="2"/>';
  g += E(-108, 108, 56, 34, sc ? "#4a535a" : "#e3a79c", 2.2, sc ? ' stroke="#8e9aa2"' : "");
  for (var i = 0; i < 4; i++) g += '<path d="M' + (-150 + i * 8) + ' ' + (94 + i * 9) + ' q40 -14 90 0" stroke="' + (sc ? "#6c767d" : BRAIND) + '" stroke-width="2" fill="none"/>';
  // الوش: عين وحاجب وودن
  if (!sc) {
    g += '<path d="M196 0 q14 -8 26 0 q-12 8 -26 0 Z" fill="#fff" stroke="' + INK + '" stroke-width="1.8"/>' + circle(212, 0, 4.4, "#3a2a20", false, 0);
    g += '<path d="M192 -20 q16 -8 32 -2" stroke="' + HAIRC + '" stroke-width="5" fill="none" stroke-linecap="round"/>';
    g += '<path d="M206 120 q10 4 18 -2" stroke="#9a5a4a" stroke-width="2.4" fill="none"/>';
    g += '<path d="M-238 -20 C-240 -120 -170 -230 -10 -240 C120 -244 190 -190 214 -120 C170 -160 120 -190 40 -196 C-60 -200 -150 -150 -200 -60 Z" fill="' + HAIRC + '" stroke="' + INK + '" stroke-width="2"/>';
  }
  // المناطق
  var gO = o.gO || 0, gC = o.gC || 0, gT = o.gT || 0, hot = o.hot || 0, pul = 0.85 + 0.15 * Math.sin(t * 6);
  if (sc) {
    [[140, 8, 60], [72, -56, 50], [-4, -8, 46]].forEach(function (h) { g += '<circle cx="' + h[0] + '" cy="' + h[1] + '" r="' + f(h[2] * (0.6 + 0.6 * hot) * pul) + '" fill="url(#glowO)" opacity="' + f(clamp(hot)) + '"/>'; g += op(hot, '<circle cx="' + h[0] + '" cy="' + h[1] + '" r="' + f(h[2] * 0.35 * pul) + '" fill="#ffe08a" opacity=".85"/>'); });
  } else if (!o.plain) {
    if (gO > 0) g += '<ellipse cx="140" cy="8" rx="' + f(80 * pul) + '" ry="' + f(54 * pul) + '" fill="url(#glowO)" opacity="' + f(clamp(gO)) + '"/>';
    if (gC > 0) g += '<ellipse cx="62" cy="-62" rx="' + f(70 * pul) + '" ry="' + f(50 * pul) + '" fill="url(#glowO)" opacity="' + f(clamp(gC)) + '"/>';
    if (gT > 0) g += '<ellipse cx="-4" cy="-8" rx="' + f(64 * pul) + '" ry="' + f(50 * pul) + '" fill="url(#glowO)" opacity="' + f(clamp(gT)) + '"/>';
    g += E(140, 8, 42, 20, gO > 0.3 ? "#f08a5a" : OFCC, 2.2) + '<ellipse cx="140" cy="8" rx="42" ry="20" fill="url(#hatch)"/>';
    g += '<path d="M72 -58 C66 -110 -24 -122 -68 -84 C-96 -60 -92 -20 -70 4" stroke="' + INK + '" stroke-width="24" fill="none" stroke-linecap="round"/><path d="M72 -58 C66 -110 -24 -122 -68 -84 C-96 -60 -92 -20 -70 4" stroke="' + (gC > 0.3 ? "#6f9ad0" : CAUD) + '" stroke-width="19" fill="none" stroke-linecap="round"/>' + circle(70, -58, 26, gC > 0.3 ? "#6f9ad0" : CAUD, true, 2.2);
    g += E(-4, -8, 36, 25, gT > 0.3 ? "#b080d0" : THAL, 2.2) + '<ellipse cx="-4" cy="-8" rx="36" ry="25" fill="url(#hatch)"/>';
  }
  // الدايرة
  var lp_ = o.loop || 0;
  if (lp_ > 0) {
    var P = [], n = 60; for (var k = 0; k <= n * clamp(lp_); k++) P.push(along(CIRC, k / n));
    if (P.length > 1) g += '<path d="' + smooth(P) + '" stroke="' + (o.calm ? OLIVE : ORANGE) + '" stroke-width="5" fill="none" stroke-dasharray="12 8" stroke-linecap="round" opacity=".95"/>';
    if (lp_ >= 1) for (var a = 0; a < 6; a++) { var p1 = along(CIRC, a / 6 + 0.04), p2 = along(CIRC, a / 6 + 0.07), an = Math.atan2(p2[1] - p1[1], p2[0] - p1[0]) * 57.3; g += G(p2[0], p2[1], 1, '<path d="M-7 -7 L5 0 L-7 7" stroke="' + (o.calm ? OLIVE : ORANGE) + '" stroke-width="4" fill="none" stroke-linecap="round"/>', an); }
  }
  if (o.dot != null) { var q = along(CIRC, wrap(o.dot, 0, 1)); g += '<circle cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" r="22" fill="url(#glowO)"/>' + circle(q[0], q[1], 9, "#ffd36a", false, 2); }
  if (o.spin) for (var m = 0; m < o.spin; m++) { var q2 = along(CIRC, wrap(t * (o.sp || 0.8) + m / o.spin, 0, 1)); g += '<circle cx="' + f(q2[0]) + '" cy="' + f(q2[1]) + '" r="16" fill="url(#glowO)"/>' + circle(q2[0], q2[1], 7, "#ffd36a", false, 1.6); }
  return G(x, y, s, g);
}
// نقط مهمة في قطاع الراس (بعد التحويل): HP(x, y, s, [px, py])
function HP(x, y, s, p) { return [x + p[0] * s, y + p[1] * s]; }

// ══ ساعة حيطة بعقارب بتجري ══
function wallClock(x, y, r, t, sp) { var s = circle(x, y, r, "#f8f2e4", false, 3); for (var i = 0; i < 12; i++) { var b = i / 12 * 6.283; s += line(x + Math.cos(b) * r * 0.8, y + Math.sin(b) * r * 0.8, x + Math.cos(b) * r * 0.92, y + Math.sin(b) * r * 0.92, INK, 3); } var a1 = t * sp - 1.57, a2 = t * sp / 12 - 1.57; return s + line(x, y, x + Math.cos(a2) * r * 0.5, y + Math.sin(a2) * r * 0.5, INK, 6) + line(x, y, x + Math.cos(a1) * r * 0.78, y + Math.sin(a1) * r * 0.78, ORANGE, 4) + circle(x, y, 7, INK, false, 0); }

// ══ قطاع راس احترافي (سهمي): تدرجات، جمجمة وأغشية، مخ بتلافيف، جسم جاسئ، مهاد، مخيخ بشجرة الحياة، جذع مخ بأجزائه، حبل شوكي وفقرات، لسان وتجويف أنف ══
var HPRO = 0;
function headPro(x, y, s, t, o) {
  o = o || {}; var id = "hp" + (++HPRO), g = "";
  var HEAD = "M-40 330 L-36 205 C-150 190 -228 110 -230 -10 C-232 -150 -128 -238 6 -238 C132 -238 216 -164 222 -60 C224 -36 222 -22 226 -6 C234 14 244 34 258 58 C250 68 240 70 232 72 C236 86 234 100 228 108 C232 124 226 140 214 150 C210 174 194 196 164 202 C130 206 110 214 100 240 L96 330 Z";
  var SK = "M-150 128 C-218 76 -216 -142 -122 -204 C-40 -250 112 -240 178 -154 C214 -104 214 -40 204 -2 C196 28 176 44 154 44 C126 44 112 62 102 84 L40 116 C0 144 -80 156 -150 128 Z";
  var BR = "M-138 100 C-200 46 -196 -128 -112 -180 C-32 -224 100 -214 160 -140 C190 -100 192 -40 180 -10 C170 14 150 22 130 22 C106 22 92 40 80 60 C40 76 0 70 -30 80 C-70 96 -110 112 -138 100 Z";
  g += '<defs><radialGradient id="' + id + 's" cx=".62" cy=".38" r=".75"><stop offset="0" stop-color="#f8d6bb"/><stop offset=".7" stop-color="#eab592"/><stop offset="1" stop-color="#cf8f6c"/></radialGradient>'
    + '<linearGradient id="' + id + 'b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fdf9ef"/><stop offset="1" stop-color="#dccfb2"/></linearGradient>'
    + '<radialGradient id="' + id + 'r" cx=".55" cy=".35" r=".8"><stop offset="0" stop-color="#f7d3cb"/><stop offset=".65" stop-color="#e7a99f"/><stop offset="1" stop-color="#c98278"/></radialGradient>'
    + '<radialGradient id="' + id + 'c" cx=".5" cy=".4" r=".7"><stop offset="0" stop-color="#efbdb3"/><stop offset="1" stop-color="#b9736a"/></radialGradient>'
    + '<linearGradient id="' + id + 't" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d88f62"/><stop offset=".5" stop-color="#f4c39a"/><stop offset="1" stop-color="#d88f62"/></linearGradient>'
    + '<linearGradient id="' + id + 'h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a302a"/><stop offset="1" stop-color="#1f1a17"/></linearGradient></defs>';
  // ظل ناعم ورا الراس
  g += '<path d="' + HEAD + '" fill="#000" opacity=".12" transform="translate(10 12)"/>';
  g += '<path d="' + HEAD + '" fill="url(#' + id + 's)" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>';
  // فقرات الرقبة والحبل الشوكي
  for (var v = 0; v < 4; v++) { var vy = 232 + v * 26; g += R(-8, vy, 52, 20, "url(#" + id + "b)", 1.8, 5) + R(-8 + 52, vy + 4, 18, 12, "#e9dfc6", 1.4, 3) + R(-2, vy + 20, 40, 6, "#c9d6c0", 1, 3); }
  g += '<path d="M-36 214 C-40 250 -44 290 -46 330 L-16 330 C-14 290 -10 250 -6 216 Z" fill="#f3dca4" stroke="' + INK + '" stroke-width="1.8"/>';
  // تجويف الأنف واللسان والحنك
  g += '<path d="M150 70 C180 62 214 70 232 84 C212 92 180 92 150 86 Z" fill="#c96f6a" opacity=".55" stroke="' + INK + '" stroke-width="1.4"/>';
  g += '<path d="M96 120 C120 104 170 108 200 128 C204 140 190 150 160 150 C130 150 104 144 96 120 Z" fill="#d97a7e" stroke="' + INK + '" stroke-width="1.8"/><path d="M110 124 C140 116 170 118 192 130" stroke="#ef9ea0" stroke-width="3" fill="none"/>';
  g += '<path d="M98 100 C130 94 180 96 226 104" stroke="#e9dfc6" stroke-width="6" fill="none" stroke-linecap="round"/>';
  // شعر
  g += '<path d="M-238 -20 C-240 -120 -170 -230 -10 -240 C120 -244 190 -190 214 -120 C170 -160 120 -190 40 -196 C-60 -200 -150 -150 -200 -60 Z" fill="url(#' + id + 'h)" stroke="' + INK + '" stroke-width="2"/>';
  for (var hh = 0; hh < 7; hh++) g += '<path d="M' + (-190 + hh * 45) + ' ' + (-150 - Math.sin(hh) * 50 + (hh > 3 ? 30 : 0)) + ' q20 -10 36 -4" stroke="#5a4a40" stroke-width="2" fill="none" opacity=".7"/>';
  // الجمجمة (عضم بطبقتين) والأغشية
  g += '<path d="' + SK + '" fill="url(#' + id + 'b)" stroke="' + INK + '" stroke-width="2.4"/>';
  g += '<path d="' + SK + '" fill="none" stroke="#cdbf9f" stroke-width="2" stroke-dasharray="3 5" transform="translate(4 6) scale(.97)"/>';
  g += '<path d="' + BR + '" fill="none" stroke="#a9bccf" stroke-width="9" opacity=".8"/>';
  // المخ
  g += '<path d="' + BR + '" fill="url(#' + id + 'r)" stroke="' + INK + '" stroke-width="2.4"/>';
  var GY = ["M-160 -40 C-140 -70 -150 -100 -118 -122", "M-120 -10 C-96 -40 -112 -74 -76 -96", "M-74 -150 C-44 -170 -14 -160 6 -186", "M30 -176 C56 -152 90 -168 112 -152", "M122 -116 C146 -94 150 -64 172 -62", "M-176 40 C-150 26 -136 50 -106 38", "M-80 -60 C-60 -80 -30 -70 -10 -100", "M40 -120 C70 -110 80 -80 110 -90", "M130 -40 C150 -30 150 -10 172 -20", "M-30 -130 C-10 -110 20 -130 40 -110", "M-150 -140 C-130 -150 -110 -150 -90 -170", "M70 -60 C90 -50 110 -60 130 -70"];
  GY.forEach(function (d) { g += '<path d="' + d + '" stroke="#b9726a" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="' + d + '" stroke="#fbe1da" stroke-width="1.4" fill="none" stroke-linecap="round" transform="translate(-2 -3)"/>'; });
  // الجسم الجاسئ والبطين والمهاد
  g += '<path d="M-96 -6 C-80 -66 56 -84 110 -22 C80 -50 -50 -48 -76 4 Z" fill="#f6ebe2" stroke="' + INK + '" stroke-width="1.8"/>';
  g += '<path d="M-60 -10 C-40 -40 50 -50 84 -18 C50 -30 -30 -26 -50 0 Z" fill="#b9cfe0" stroke="' + INK + '" stroke-width="1.2" opacity=".85"/>';
  g += E(-6, 14, 34, 20, "#e2a7b8", 1.8) + '<ellipse cx="-6" cy="14" rx="34" ry="20" fill="url(#hatch)" opacity=".3"/>';
  // المخيخ بشجرة الحياة
  g += '<ellipse cx="-108" cy="110" rx="58" ry="36" fill="url(#' + id + 'c)" stroke="' + INK + '" stroke-width="2.2"/>';
  for (var i = 0; i < 6; i++) g += '<path d="M' + (-158 + i * 6) + ' ' + (96 + i * 6) + ' q46 -16 96 0" stroke="#9e5e56" stroke-width="1.6" fill="none"/>';
  g += '<path d="M-70 112 L-110 104 M-92 108 L-126 90 M-92 108 L-128 120 M-110 104 L-140 98 M-110 104 L-144 112" stroke="#fbe9e2" stroke-width="3" stroke-linecap="round" fill="none"/>';
  // جذع المخ: المخ الأوسط، القنطرة، النخاع المستطيل
  var BS = "M-20 46 C-26 90 -14 110 -26 140 C-34 166 -36 190 -40 214 L-6 216 C-2 190 6 168 14 140 C24 110 22 86 20 50 Z";
  g += '<path d="' + BS + '" fill="url(#' + id + 't)" stroke="' + INK + '" stroke-width="2.2"/>';
  g += '<path d="M-2 98 C20 96 30 118 16 140 C8 146 -4 142 -10 136" fill="#f0b48a" stroke="' + INK + '" stroke-width="1.8"/>';
  g += line(-23, 92, 19, 90, "#a8623e", 1.4) + line(-30, 150, 12, 148, "#a8623e", 1.4);
  // العين والحاجب والشفايف
  g += '<path d="M194 -2 q16 -10 30 0 q-14 10 -30 0 Z" fill="#fff" stroke="' + INK + '" stroke-width="1.8"/>' + circle(212, -2, 5.6, "#5b7fa3", false, 1) + circle(212, -2, 2.6, INK, false, 0) + circle(214, -4, 1.2, "#fff", false, 0);
  g += '<path d="M190 -24 q18 -10 36 -2" stroke="#2f2a26" stroke-width="5" fill="none" stroke-linecap="round"/>';
  g += '<path d="M222 150 q8 4 12 -2" stroke="#9a5a4a" stroke-width="2.4" fill="none"/>';
  if (o.labels) {
    var k = o.labels;
    g += label(-6, 14, 60, 60, "المهاد", BLUE, k) + label(-108, 110, -190, 200, "المخيخ", OLIVE, k);
  }
  return G(x, y, s, g);
}
// ══ رسومات حركة العين والنوم: وش من قدام faceE()، قطاع محجر العين بالست عضلات orbit()، أوضة النوم nroom()، معمل سنة ١٩٥١ lab51() ══
var NW = "#36435c", NF = "#5a5048", ZZ = "zizo", BY = 660, MUS = "#c9584c", MUSC = "#e2a79c", LIDC = "#ecb997", TEAL = "#3f8f8a";
function cue(i, word) { var l = LN[i], w = l.text.split(" "); for (var k = 0; k < w.length; k++) if (w[k].indexOf(word) === 0) return l.w[k] - l.start; throw new Error("cue " + i + " " + word); }
function P_(d, col, w, ex) { return '<path d="' + d + '" stroke="' + (col || INK) + '" stroke-width="' + (w || 2.4) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"' + (ex || "") + '/>'; }
function mix(a, b, k) { var p = function (c) { return [1, 3, 5].map(function (i) { return parseInt(c.substr(i, 2), 16); }); }, A = p(a), B = p(b); return "#" + A.map(function (v, i) { return ("0" + Math.round(lerp(v, B[i], clamp(k))).toString(16)).slice(-2); }).join(""); }
function nk(u, i, w, d) { return (u - cue(i, w) + 0.1) / (d || 0.35); }   // ظهور مع كلمة
function trace(x, y, w, fn, col, sw) { var d = ""; for (var i = 0; i <= w; i += 4) d += (i ? " L" : "M") + f(x + i) + " " + f(y + fn(i / w)); return P_(d, col, sw || 4); }
function saccade(t, r) { var n = Math.floor(t * r), k = ease((t * r - n) / 0.25), a = [hash(n) * 2 - 1, hash(n + 50) * 2 - 1], b = [hash(n + 1) * 2 - 1, hash(n + 51) * 2 - 1]; return [lerp(a[0], b[0], k), lerp(a[1], b[1], k)]; }

// ── عين من قدام: gx,gy اتجاه البصة (-1..1)، lid 0 مفتوحة و1 مقفولة. وهي مقفولة بيبان بروز القرنية تحت الجفن ──
function eyeF(x, y, gx, gy, lid, o) {
  o = o || {}; var L_ = "M-64 6 C-42 -38 38 -44 64 0 C38 32 -38 36 -64 6 Z", ix = gx * 27, iy = gy * 15 - 3, g = "";
  var iris = circle(ix, iy, 23, "#7a4e2c", false, 2.2) + '<circle cx="' + f(ix) + '" cy="' + f(iy) + '" r="17" fill="none" stroke="#a8743f" stroke-width="4" stroke-dasharray="3 4"/>' + circle(ix, iy, 10, "#15110e", false, 0) + circle(ix + 7, iy - 8, 4.6, "#fff", false, 0);
  g += clipD(L_, '<rect x="-70" y="-50" width="140" height="100" fill="#fbf8f0"/>' + iris + '<rect x="-70" y="-50" width="140" height="' + f(16 + 70 * lid) + '" fill="' + LIDC + '" stroke="' + INK + '" stroke-width="2"/>');
  if (lid > 0.96) {
    var bx = gx * 21, by = gy * 21, gc = o.ghost || TEAL;   // العين باينة من تحت الجفن
    g += '<path d="' + L_ + '" fill="' + LIDC + '"/>';
    if (o.ghost !== 0) g += '<circle r="50" fill="#bff0e6" opacity=".3"/><circle r="42" fill="#e3f4ec" opacity=".5" stroke="' + gc + '" stroke-width="4"/><g opacity=".62">' + circle(bx, by, 18, gc, false, 2) + circle(bx, by, 8, "#15110e", false, 0) + circle(bx + 5, by - 6, 3.6, "#fff", false, 0) + '</g>';
    g += P_("M-64 0 C-38 20 38 18 64 -5", INK, 7) + P_("M-48 9 l-9 12 M-25 15 l-5 14 M0 17 l0 15 M25 15 l6 13 M48 6 l10 11", INK, 3.4);
    g += P_("M-58 -14 C-36 -44 36 -48 58 -20", "#c08a68", 2.6);
  } else g += '<path d="' + L_ + '" fill="none" stroke="' + INK + '" stroke-width="3"/>' + P_("M-66 4 C-42 " + f(-40 + 60 * lid) + " 38 " + f(-46 + 62 * lid) + " 66 -2", INK, 6) + P_("M-60 -20 C-38 -54 36 -58 60 -26", "#c08a68", 2.6);
  return G(x, y, 1, g);
}
// ── وش الراجل من قدام (أصل الإحداثيات بين العينين) o: gx, gy, lid, brow (تكشير 0..1), mouth: "smile"|"o"|"flat" , ghost ──
function faceE(x, y, s, t, o) {
  o = o || {}; var g = "", br = o.brow || 0, l = o.lid || 0;
  g += shape("M-300 520 C-290 400 -200 350 -80 330 L80 330 C200 350 290 400 300 520 L300 1000 L-300 1000 Z", SHIRT, true, 3.4);
  g += shape("M-66 230 L-70 338 C-40 392 40 392 70 338 L66 230 Z", "#e3b08e", true, 3);
  g += shape("M-74 332 L-126 372 L-60 440 L0 392 L60 440 L126 372 L74 332 C40 390 -40 390 -74 332 Z", "#44698c", false, 3);
  [-1, 1].forEach(function (d) { g += '<g transform="scale(' + d + ' 1)">' + shape("M178 -20 C206 -46 226 -20 218 20 C212 60 196 84 176 74 Z", SKINB, false, 3) + P_("M192 -6 C206 -10 206 26 192 44", INK, 2.2) + '</g>'; });
  g += shape("M-184 -70 C-196 40 -184 140 -132 204 C-90 254 -46 278 0 278 C46 278 90 254 132 204 C184 140 196 40 184 -70 C176 -210 -176 -210 -184 -70 Z", SKINB, false, 3.4);
  g += '<path d="M184 -70 C196 40 184 140 132 204 C90 254 46 278 0 278 C70 250 140 170 150 -40 Z" fill="#dc9f7b" opacity=".35"/>';
  g += shape("M-190 -30 C-214 -150 -170 -262 -20 -270 C130 -282 214 -180 190 -30 C178 -70 172 -96 150 -128 C90 -100 -20 -96 -96 -150 C-130 -120 -170 -90 -190 -30 Z", HAIRC, false, 3);
  g += P_("M-120 -190 C-60 -230 20 -236 90 -210 M-60 -160 C0 -140 70 -140 120 -160", "#57493f", 3);
  [-1, 1].forEach(function (d) { g += P_("M" + (d * 132) + " " + f(-52 + 4 * br) + " C" + (d * 104) + " " + f(-82 + 10 * br) + " " + (d * 62) + " " + f(-78 + 18 * br) + " " + (d * 40) + " " + f(-60 + 22 * br), HAIRC, 13); });
  if (br > 0.4) g += P_("M-10 -56 l3 24 M10 -56 l-3 24", "#b97a58", 3);
  g += eyeF(-86, 0, o.gx || 0, o.gy || 0, l, o) + eyeF(86, 0, o.gx || 0, o.gy || 0, l, o);
  g += P_("M-10 30 C-14 66 -34 92 -26 108 C-14 122 14 122 26 108 C32 96 20 84 16 74", INK, 3) + P_("M-14 110 q6 -6 10 2 M14 110 q-6 -6 -10 2", INK, 2);
  g += o.mouth === "o" ? E(0, 178, 20, 15, "#7a3a33", 3) : o.mouth === "flat" ? P_("M-38 178 C-10 170 12 172 40 182", "#9a4a3e", 6) : P_("M-46 168 C-24 192 24 192 46 168", "#9a4a3e", 6);
  g += '<circle cx="-122" cy="104" r="30" fill="#e98d72" opacity=".22"/><circle cx="122" cy="104" r="30" fill="#e98d72" opacity=".22"/>';
  return G(x, y, s, g);
}

// ── قطاع محجر العين من الجنب: كورة العين والعصب والست عضلات. o: n (كام عضلة ظهرت 0..6)، rot (لفة العين بالدرجات)، ten (شد 0..1)، lid ──
function orbit(x, y, s, t, o) {
  o = o || {}; var g = "", n = o.n == null ? 6 : o.n, ten = o.ten || 0, r = o.rot || 0, col = mix(MUSC, "#cf3f33", ten), pw = 1 + 0.12 * ten * Math.sin(t * 13), lid = o.lid || 0;
  // عضم المحجر والدهن
  g += shape("M-300 -60 C-180 -150 -40 -236 130 -238 C190 -238 222 -214 226 -176 C190 -186 150 -176 130 -150 L130 150 C150 178 186 190 214 184 C212 226 176 246 120 240 C-40 230 -190 140 -300 60 Z", BONE, true, 3.2);
  g += shape("M-278 -22 C-160 -110 -40 -186 120 -190 L150 -150 L150 150 L120 192 C-40 186 -160 112 -278 26 Z", "#f1d58f", false, 2.4);
  for (var i = 0; i < 34; i++) g += '<circle cx="' + f(-200 + hash(i) * 300) + '" cy="' + f((hash(i + 9) - 0.5) * (120 + (hash(i) * 200))) + '" r="' + f(6 + hash(i + 4) * 7) + '" fill="none" stroke="#dcb867" stroke-width="1.6"/>';
  // عضلة على هيئة مغزل بخطوط
  function mus(P, w, i, back) {
    var k = clamp(n - i); if (k <= 0) return ""; var A = [], B = [], m = 24, c = back ? mix(col, "#8d4038", 0.25) : col;
    for (var q = 0; q <= m; q++) { var p = q / m, a = along(P, p), b = along(P, Math.min(1, p + 0.02)), a0 = along(P, Math.max(0, p - 0.02)), L_ = Math.hypot(b[0] - a0[0], b[1] - a0[1]) || 1, ww = (5 + (w - 5) * Math.pow(Math.sin(Math.PI * Math.min(1, p * 1.02)), 0.8)) * pw, nx = -(b[1] - a0[1]) / L_, ny = (b[0] - a0[0]) / L_; A.push([a[0] + nx * ww, a[1] + ny * ww]); B.unshift([a[0] - nx * ww, a[1] - ny * ww]); }
    var d = poly(A.concat(B)) + " Z", s_ = shape(d, c, false, 2.6);
    s_ += clipD(d, [-0.6, -0.2, 0.2, 0.6].map(function (e) { var Q = P.map(function (v) { return [v[0], v[1] + e * w]; }); return P_(smooth(Q), "#8f342c", 1.6, ' opacity=".6"'); }).join(""));
    return op(k * 1.6, s_);
  }
  var ap = [-262, 2], e = r * 0.5;
  g += tube([[-290, 6], [-200, 26], [-120, 10], [-40, 6]], 26, "#f3dca4");                       // العصب
  g += mus([ap, [-150, -28], [-40, -40], [30 + e, -52]], 15, 3, true);                             // الداخلية (ورا)
  g += mus([ap, [-150, -122], [20, -186], [112, -166], [70, -122], [34, -90]], 12, 4, true);       // المايلة الفوقانية بالبكرة
  if (n > 4) g += op(n - 4, circle(116, -166, 13, "#cfd6cf", false, 3));
  // الكورة
  var lids = "";
  g += circle(60, 0, 104, "#fbf6ea", false, 3.2) + '<circle cx="60" cy="0" r="104" fill="url(#hatch)" opacity=".5"/>' + '<path d="M-20 -50 q30 -10 50 12 M-30 34 q34 -4 48 -26" stroke="#d98a80" stroke-width="2" fill="none" opacity=".7"/>';
  g += '<g transform="rotate(' + f(r) + ' 60 0)">' + shape("M146 -58 C186 -40 186 40 146 58 C156 20 156 -20 146 -58 Z", "#cfe3ea", false, 2.8) + shape("M146 -56 C158 -20 158 20 146 56 C134 30 134 -30 146 -56 Z", "#7a4e2c", false, 2.4) + E(148, 0, 7, 20, "#15110e", 0) + '</g>';
  g += mus([ap, [-160, -78], [-30, -142], [62 + e, -106], [96 + e, -92]], 17, 0) + mus([ap, [-160, 80], [-30, 142], [62 - e, 106], [96 - e, 92]], 17, 1);
  g += mus([ap, [-150, 22], [-30, 8], [82, r * 0.6]], 19, 2) + mus([[142, 142], [90, 138], [30, 112], [-10, 62]], 12, 5);
  // الجفون
  if (lid > 0) { var yy = lerp(-104, 62, lid); lids = P_("M150 -128 C" + f(196 + lid * 6) + " -100 " + f(206) + " " + f(yy - 60) + " " + f(196) + " " + f(yy), INK, 24) + P_("M150 -128 C" + f(196 + lid * 6) + " -100 206 " + f(yy - 60) + " 196 " + f(yy), LIDC, 18) + P_("M200 " + f(yy) + " l26 10", INK, 4); }
  else lids = P_("M150 -128 C182 -118 188 -100 180 -78", INK, 24) + P_("M150 -128 C182 -118 188 -100 180 -78", LIDC, 18) + P_("M186 -76 q20 -4 28 -22", INK, 4);
  g += lids + P_("M150 128 C180 116 190 100 184 78", INK, 22) + P_("M150 128 C180 116 190 100 184 78", LIDC, 16);
  return G(x, y, s, g);
}
var MUSPOS = [[-60, -128], [-60, 130], [-90, 16], [-130, -36], [70, -190], [96, 164]];

// ══ أوضة نوم بالليل: السرير والراس يمين، والكومودينو جنب المخدة، وشباك شمال ══
POSE.HOLD = { tr: -180, th1: 0, sh1: 0, th2: -3, sh2: 2, ua1: -74, fa1: -128, ua2: -66, fa2: -118, hd: 0 };
POSE.SITB = { tr: -112, th1: 0, sh1: 0, th2: -3, sh2: 2, ua1: 80, fa1: 30, ua2: 90, fa2: 40, hd: 0 };
POSE.TOSS = { tr: -172, th1: -24, sh1: 40, th2: -6, sh2: 8, ua1: -30, fa1: -150, ua2: 30, fa2: 10, hd: 8 };
var MX = 268, MS = 2.35;
function nroom(t, o) {
  o = o || {}; var s = paper() + R(-600, -600, 1840, 1600, o.wall || NW, 0);
  for (var i = 0; i < 14; i++) s += line(-560 + i * 130, -600, -560 + i * 130, 900, "#fff", 2, ' opacity=".05"');
  s += R(-600, 900, 1840, 800, o.floor || NF, 0) + '<rect x="-600" y="900" width="1840" height="800" fill="url(#hatch)" opacity=".5"/>' + line(-600, 900, 1240, 900, INK, 3) + E(300, 960, 270, 34, "#7a5f6b", 2.4);
  if (o.win !== 0) {
    s += R(64, 120, 210, 250, "#e8dcc2", 3, 6) + R(78, 134, 182, 222, "#1d2540", 2.4, 3);
    for (i = 0; i < 9; i++) s += op(0.4 + 0.6 * Math.abs(Math.sin(t * 1.3 + i * 1.7)), circle(90 + hash(i) * 156, 146 + hash(i + 9) * 190, 2.4, "#fff8d8", false, 0));
    s += circle(130, 196, 28, "#f6e7a8", false, 2) + circle(142, 188, 25, "#1d2540", false, 0) + line(169, 134, 169, 356, "#e8dcc2", 7) + line(78, 245, 260, 245, "#e8dcc2", 7) + R(50, 366, 238, 16, "#e8dcc2", 2.6, 4);
  }
  // السرير (شباك الضهر يمين)
  s += R(508, BY - 130, 30, 330, "#8c6a4a", 2.8, 8) + R(10, BY - 20, 24, 210, "#8c6a4a", 2.8, 6) + R(24, BY, 492, 52, "#e9e4d6", 2.8, 12) + R(24, BY + 52, 492, 74, "#8c6a4a", 2.8, 4) + '<rect x="24" y="' + (BY + 52) + '" width="492" height="74" fill="url(#hatch)"/>' + R(44, BY + 126, 22, 70, "#6d5038", 2.4, 3) + R(474, BY + 126, 22, 70, "#6d5038", 2.4, 3);
  s += shape("M400 " + (BY + 2) + " C392 " + (BY - 30) + " 420 " + (BY - 40) + " 456 " + (BY - 36) + " C500 " + (BY - 40) + " 516 " + (BY - 20) + " 508 " + (BY + 2) + " Z", "#f4efe0", true, 2.6);
  // الكومودينو
  s += R(552, BY + 10, 130, 186, "#a07a54", 2.8, 6) + R(566, BY + 40, 104, 56, "#8c6a4a", 2.2, 4) + circle(618, BY + 68, 6, "#e2b23c", false, 1.6) + R(544, BY - 2, 146, 16, "#b98a5a", 2.6, 4);
  return s;
}
function duvet(t, k, x1) {
  var b = Math.sin(t * 1.5) * (k == null ? 4 : k), X = x1 || 330;
  return shape("M" + X + " " + f(BY - 46 - b) + " C" + (X - 60) + " " + f(BY - 62 - b) + " 180 " + (BY - 40) + " 66 " + (BY - 62) + " C34 " + (BY - 60) + " 22 " + (BY - 20) + " 14 " + (BY + 72) + " L" + (X + 18) + " " + (BY + 72) + " Z", TEAL, true, 2.8) + P_("M" + (X - 4) + " " + f(BY - 44 - b) + " L" + (X + 14) + " " + (BY + 70), "#cfe5e0", 12) + P_("M240 " + (BY - 40) + " q-26 50 -6 104 M130 " + (BY - 42) + " q-24 40 -10 100", "#2c6a66", 2.6);
}
function inbed(t, P, o) { o = o || {}; o.who = o.who || ZZ; o.flip = 1; return person(MX, BY - 12 * MS, MS, P, o) + (o.duv === 0 ? "" : duvet(t, o.br, o.X)); }
function BP(P, j) { return jw(MX, BY - 12 * MS, MS, P, j, 1); }
function phone(x, y, s, t, on, rot) { return G(x, y, s, (on > 0 ? '<circle r="90" fill="url(#glowW)" opacity="' + f(on * 0.8) + '"/>' : "") + R(-24, -44, 48, 88, "#23262b", 2.4, 9) + R(-19, -36, 38, 70, on > 0.2 ? "#bfe3f7" : "#3b4148", 1.4, 4) + (on > 0.2 ? R(-13, -28 + (t * 20 % 12), 26, 12, "#fff", 0, 3) + R(-13, -6, 26, 6, "#7fb0cf", 0, 3) + R(-13, 6, 18, 6, "#7fb0cf", 0, 3) : ""), rot); }
function digital(x, y, s, txt) { return G(x, y, s, R(-66, -34, 132, 68, "#2a2c33", 2.6, 10) + '<text x="0" y="15" text-anchor="middle" style="font:800 42px Noto Sans Arabic;fill:#ff8a5a">' + txt + '</text>'); }
function xM(x, y, s, k) { return crossMark(x, y, s, k); }
function dimN(k) { return '<rect x="-600" y="-600" width="1840" height="2300" fill="#10141c" opacity="' + f(k) + '"/>'; }

// ══ جهاز الرسم القديم والولد النايم (١٩٥١) ══
var SEP = "#d9c39a";
function boyHead(x, y, s, t, o) {   // راس الولد نايم على ضهره من الجنب، الوش لفوق، قمة الراس يمين
  o = o || {}; var j = o.dart ? saccade(t, 6)[0] * 5 : 0, g = "";
  g += shape("M46 -30 C58 -8 50 34 20 44 C-14 52 -46 44 -58 26 L-66 8 C-62 -4 -60 -10 -54 -14 L-46 -20 L-44 -26 L-34 -30 L-30 -44 L-18 -36 C-8 -44 4 -46 14 -46 C30 -46 40 -40 46 -30 Z", SKINB, false, 3);
  g += shape("M14 -46 C40 -54 66 -36 66 -4 C66 30 44 54 14 50 C-2 48 2 34 12 22 C22 8 22 -10 14 -20 C8 -30 10 -40 14 -46 Z", "#7a4e2c", true, 3) + P_("M30 -36 q18 14 14 40 M48 -26 q10 20 2 44", "#5b371d", 2.4);
  g += circle(0, 14, 10, SKINB, false, 2.4) + '<circle cx="' + f(-8 + j) + '" cy="-34" r="10" fill="#f8d9bf" stroke="' + INK + '" stroke-width="2"/>' + P_("M-18 -29 q10 6 20 -2", INK, 3.4) + P_("M-48 -10 q4 4 9 3", "#9a4a3e", 3);
  return G(x, y, s, g);
}
function boyBed(x, y, s, t, o) {
  o = o || {}; var g = R(-250, 40, 440, 34, "#efe6d0", 2.8, 8) + R(-250, 74, 440, 20, "#7d8087", 2.6, 3) + P_("M-236 94 V170 M176 94 V170 M-250 -20 V94 M190 -70 V94", INK, 9) + P_("M-236 94 V170 M176 94 V170 M-250 -20 V94 M190 -70 V94", "#a9adb3", 5);
  g += shape("M70 42 C66 10 100 4 130 8 C170 4 186 16 182 42 Z", "#f8f2e4", true, 2.6) + boyHead(122, -10, 0.95, t, o);
  g += shape("M66 " + f(6 - 3 * Math.sin(t * 1.6)) + " C20 " + f(-34 - 4 * Math.sin(t * 1.6)) + " -120 -20 -200 -26 C-240 -26 -250 10 -254 66 L74 66 Z", "#b9745a", true, 2.8) + P_("M-20 -18 q-20 40 -4 82 M-130 -20 q-16 40 -4 84", "#8e5240", 2.6);
  return G(x, y, s, g);
}
function polyg(x, y, s, t, fast) {   // جهاز الرسم: ورق ماشي وأقلام
  var g = R(-120, -10, 250, 230, "#8a7355", 3, 8) + '<rect x="-120" y="-10" width="250" height="230" fill="url(#hatch)"/>';
  g += R(-104, -110, 218, 120, "#fbf6e6", 2.8, 3);
  for (var i = 0; i < 8; i++) { var gx = -104 + ((i * 28 - t * 40) % 218 + 218) % 218; g += line(gx, -108, gx, 8, "#d9cba6", 1.4); }
  [-80, -46, -14].forEach(function (yy, k) { var fn = function (p) { var q = (p * 218 + t * 40) / 40; return k < 2 && fast ? (hash(Math.floor(q * 9) + k) - 0.5) * 34 * Math.abs(Math.sin(q * 2.1)) + 5 * Math.sin(q * 30) : 5 * Math.sin(q * 3 + k); }; g += trace(-104, yy, 180, fn, k < 2 && fast ? ORANGE : INK, 2.4) + line(76, yy + fn(180 / 218), 116, yy - 8, INK, 4); });
  for (i = 0; i < 3; i++) g += circle(-70 + i * 72, 50, 22, "#e9dfc6", false, 2.6) + line(-70 + i * 72, 50, -70 + i * 72 + 15 * Math.cos(t * (fast ? 9 : 1.4) + i), 50 - 15 * Math.abs(Math.sin(t * (fast ? 9 : 1.4) + i)), ORANGE, 3.4);
  for (i = 0; i < 5; i++) g += circle(-84 + i * 42, 110, 9, "#3a3430", false, 2);
  g += R(-90, 146, 190, 50, "#6f5b42", 2, 4);
  return G(x, y, s, g);
}
function whale(x, y, s, t) {
  var a = Math.sin(t * 2) * 8, g = shape("M-150 0 C-150 -70 -60 -96 30 -76 C90 -62 120 -30 160 " + f(-20 + a) + " C168 " + f(-60 + a) + " 200 " + f(-80 + a) + " 226 " + f(-76 + a) + " C216 " + f(-44 + a) + " 206 " + f(-20 + a) + " 188 " + f(-4 + a) + " C130 50 40 74 -50 62 C-116 54 -150 36 -150 0 Z", "#6f9ad0", true, 3.4);
  g += shape("M-146 14 C-110 26 -50 30 10 24 C-10 58 -60 66 -96 54 C-126 44 -142 32 -146 14 Z", "#eef3f6", false, 2.6) + P_("M-120 28 q10 14 24 22 M-90 32 q8 14 20 24 M-58 34 q6 12 12 22", "#9fb0bd", 2.4) + circle(-98, -10, 8, INK, false, 0) + circle(-96, -13, 3, "#fff", false, 0);
  g += shape("M-20 34 C-10 70 20 " + f(96 + a) + " 48 " + f(94 + a) + " C40 70 30 50 24 28 Z", "#5784ba", true, 3) + P_("M-40 -88 C-44 -120 -70 -126 -80 -112 M-40 -88 C-36 -122 -10 -128 -2 -112", "#bfe0f2", 7);
  return G(x, y + a, s, g);
}

// كارت بيكبّر على العينين بس
function eyesCard(x, y, s, t, o, k) { k = pop(k); if (k <= 0) return ""; return G(x, y, s * k, card(-190, -92, 380, 184, "#d5dfe8") + clipD("M-176 -92 H176 Q190 -92 190 -78 V78 Q190 92 176 92 H-176 Q-190 92 -190 78 V-78 Q-190 -92 -176 -92 Z", faceE(0, 22, 0.92, t, o)) + R(-190, -92, 380, 184, "none", 4, 14)); }

// يراعة منوّرة: الحاجة اللي العين بتمشي وراها
function fly(x, y, s, t) {
  var w = 0.6 + 0.4 * Math.abs(Math.sin(t * 16)), g = '<circle r="' + f(74 + 7 * Math.sin(t * 4)) + '" fill="url(#glowW)"/><circle cy="14" r="30" fill="#ffe27a" opacity=".55"/>';
  [-1, 1].forEach(function (d) { g += '<g transform="scale(' + f(d * w) + ' 1)">' + shape("M4 -8 C20 -44 54 -40 50 -16 C46 2 20 4 4 -2 Z", "#dfeef2", false, 2.4) + shape("M4 0 C22 -2 38 12 30 22 C20 28 8 14 4 6 Z", "#c5dde4", false, 2) + '</g>'; });
  g += E(0, 12, 10, 22, "#4a3a34", 2.4) + E(0, 24, 10, 12, "#e9ff6a", 2.2) + circle(0, -11, 10, "#c4532c", false, 2) + P_("M-3 -19 q-6 -12 -13 -12 M3 -19 q6 -12 13 -12", INK, 2.4);
  return G(x, y, s, g, Math.sin(t * 3) * 8);
}
function windowN(x, y, w, h, t) {
  var s = R(x - 14, y - 14, w + 28, h + 28, "#e8dcc2", 3, 6) + R(x, y, w, h, "#1d2540", 2.4, 3);
  for (var i = 0; i < 16; i++) s += op(0.4 + 0.6 * Math.abs(Math.sin(t * 1.3 + i * 1.7)), circle(x + 12 + hash(i) * (w - 24), y + 12 + hash(i + 9) * (h - 24), 2.6, "#fff8d8", false, 0));
  s += circle(x + w * 0.74, y + 70, 34, "#f6e7a8", false, 2.4) + circle(x + w * 0.74 - 15, y + 60, 30, "#1d2540", false, 0) + line(x + w / 2, y, x + w / 2, y + h, "#e8dcc2", 8) + line(x, y + h * 0.55, x + w, y + h * 0.55, "#e8dcc2", 8);
  [0, 1].forEach(function (d) { s += '<g transform="translate(' + (d ? 2 * x + w : 0) + ' 0) scale(' + (d ? -1 : 1) + ' 1)">' + shape("M" + (x - 66) + " " + (y - 34) + " H" + (x + 46) + " C" + (x + 40) + " " + (y + 90) + " " + (x + 6) + " " + (y + h * 0.7) + " " + (x + 2) + " " + (y + h + 36) + " H" + (x - 66) + " Z", "#a8626c", true, 3) + P_("M" + (x - 36) + " " + (y - 30) + " V" + (y + h + 30) + " M" + (x - 6) + " " + (y - 30) + " C" + (x - 8) + " " + (y + 100) + " " + (x - 20) + " " + (y + 160) + " " + (x - 18) + " " + (y + h + 30), "#82464f", 3) + '</g>'; });
  return s + R(x - 90, y - 48, w + 180, 16, "#8c6a4a", 2.8, 8);
}
// ── السرير من قدام: شباك فوق، والراس على المخدة. o: eyes زي faceE، arm:[x,y] مكان الموبايل، on نوره، tangle خربشة الأفكار 0..1، back رسمة على الكومودينو ──
var FBX = 290, FBYY = 560;
function frontBed(t, o) {
  o = o || {}; var br = Math.sin(t * 1.5) * (o.br || 4), s = paper() + R(-600, -600, 1840, 2300, NW, 0); for (var i = 0; i < 14; i++) s += line(-560 + i * 130, -600, -560 + i * 130, 1400, "#fff", 2, ' opacity=".05"');
  s += windowN(150, 70, 280, 250, t);
  s += R(538, 600, 170, 600, "#a07a54", 3, 6) + R(552, 640, 140, 90, "#8c6a4a", 2.6, 5) + circle(600, 685, 8, "#e2b23c", false, 2) + R(528, 584, 190, 20, "#b98a5a", 2.8, 5) + (o.back || "");
  s += shape("M56 700 V440 C56 396 120 380 290 380 C460 380 524 396 524 440 V700 Z", "#8c6a4a", true, 3.2) + shape("M84 700 V456 C84 424 140 410 290 410 C440 410 496 424 496 456 V700 Z", "#a07a54", false, 2.4);
  s += R(44, 640, 492, 600, "#e9e4d6", 3, 24) + shape("M120 690 C96 600 104 500 136 488 C200 470 380 470 444 488 C476 500 484 600 460 690 C380 712 200 712 120 690 Z", "#f4efe0", true, 3) + P_("M150 520 q18 30 8 60 M432 520 q-18 30 -8 60", "#d3c9b0", 3);
  s += faceE(FBX, FBYY, 0.5, t, o.face || {});
  s += shape("M30 " + f(790 + br) + " C120 " + f(752 - br) + " 460 " + f(752 - br) + " 550 " + f(790 + br) + " L566 1300 H14 Z", TEAL, true, 3.2) + shape("M30 " + f(790 + br) + " C120 " + f(752 - br) + " 460 " + f(752 - br) + " 550 " + f(790 + br) + " L552 " + f(838 + br) + " C460 " + f(800 - br) + " 120 " + f(800 - br) + " 28 " + f(838 + br) + " Z", "#cfe5e0", false, 2.8) + P_("M140 860 q-20 90 0 190 M300 850 q16 90 -6 190 M450 860 q20 90 0 190", "#2c6a66", 3);
  if (o.tangle > 0) { var N = []; for (i = 0; i < 46; i++) { var a = i * 2.05 + t * 0.7, rr = 26 + 26 * hash(i); N.push([FBX + Math.cos(a) * rr * 1.35, 366 + Math.sin(a) * rr]); } s += op(o.tangle, P_(smooth(N), "#f0805c", 4.4)); }
  if (o.arm) { var A = o.arm, P = [[440, 850], [lerp(440, A[0], 0.4) + 34, lerp(850, A[1], 0.45)], [A[0], A[1] + 44]]; s += op(A[2] == null ? 1 : A[2], tube(P, 34, SHIRT) + circle(A[0], A[1] + 40, 20, SKINB, false, 3)); }
  if (o.ph) s += phone(o.ph[0], o.ph[1], 1.2, t, o.on || 0, o.ph[2] || 0);
  return s;
}
// ── الراس قريبة على المخدة بالليل ──
function pillowFace(t, o, s_, y) {
  var s = paper() + R(-600, -600, 1840, 2300, NW, 0) + shape("M-60 900 C-90 500 -60 250 40 220 C200 180 440 180 600 220 C700 250 730 500 700 900 Z", "#f4efe0", true, 3.4) + P_("M30 330 q30 70 10 150 M610 330 q-30 70 -10 150", "#d3c9b0", 4);
  s += faceE(320, y || 510, s_ || 1.05, t, o); return s + shape("M-60 960 C120 900 520 900 700 960 V1400 H-60 Z", TEAL, true, 3.4) + P_("M-60 975 C120 915 520 915 700 975", "#cfe5e0", 20);
}
function toggle(x, y, s, k, a, b) { var c = mix(ORANGE, BLUE, k); return G(x, y, s, card(-178, -44, 356, 88) + R(-54, -24, 108, 48, c, 3, 24) + circle(lerp(30, -30, k), 0, 19, "#fbf7ec", false, 2.8) + T(a, 116, 11, 32, mix(ORANGE, "#b9b09c", k), 900) + T(b, -116, 11, 32, mix("#b9b09c", BLUE, k), 900)); }
function effort(x, y, k, txt, col) { return T("مجهود العضلات", x + 170, y - 24, 30, INK, 900, "start") + R(x - 200, y, 400, 30, "#f8f2e4", 3, 15) + '<rect x="' + f(x + 197 - 394 * k) + '" y="' + (y + 3) + '" width="' + f(394 * k) + '" height="24" rx="12" fill="' + col + '"/>' + (txt ? T(txt, x - 190, y - 24, 30, col, 900, "end") : ""); }
// ══ رسومات فيديو البرد: جسم من قدام (الست رقم ٢ وزيزو) بلبس أو شفاف، سرير من فوق، رجلين، كفوف ══
var COLD = "#7fb4d8", COLDD = "#4f86b3", HOT = "#e8743c", WARM = "#f0a868", ICE = "#dcecf5";
function dotC(x, y, r, c) { return '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="' + c + '"/>'; }
function flake(x, y, r, col, rot) { var s = ""; for (var i = 0; i < 3; i++) { var a = i * Math.PI / 3 + (rot || 0), c = Math.cos(a), q = Math.sin(a); s += "M" + f(x - c * r) + " " + f(y - q * r) + " L" + f(x + c * r) + " " + f(y + q * r) + " "; [-1, 1].forEach(function (d) { var bx = x + d * c * r * 0.6, by = y + d * q * r * 0.6; s += "M" + f(bx) + " " + f(by) + " L" + f(bx + Math.cos(a + 0.9) * r * 0.36 * d) + " " + f(by + Math.sin(a + 0.9) * r * 0.36 * d) + " M" + f(bx) + " " + f(by) + " L" + f(bx + Math.cos(a - 0.9) * r * 0.36 * d) + " " + f(by + Math.sin(a - 0.9) * r * 0.36 * d) + " "; }); } return P_(s, col || "#fff", Math.max(1.8, r * 0.16)); }
function snow(t, x, y, w, h, n, col, k) { var s = ""; for (var i = 0; i < n; i++) s += flake(x + wrap(i * 0.618 + 0.13, 0, 1) * w + Math.sin(t + i) * 12, wrap(y + (i / n) * h + t * (24 + 20 * hash(i + 2)), y, y + h), 7 + 7 * hash(i + 3), col, t * 0.5 + i); return op(k == null ? 1 : k, s); }
// موجات حرارة طالعة
function heatW(x, y, t, k, n, col, sp) { if (k <= 0) return ""; var s = ""; n = n || 3; for (var i = 0; i < n; i++) { var p = wrap(t * 0.55 + i * 0.37, 0, 1), X = x + (i - (n - 1) / 2) * (sp || 26), Y = y - p * 46; s += op(k * Math.sin(p * Math.PI), P_("M" + f(X) + " " + f(Y) + " q-9 -10 0 -20 q9 -10 0 -20", col || HOT, 5)); } return s; }
function thermo(x, y, s, k, t, col, txt) { k = clamp(k); var h = 190 * k; return G(x, y, s, R(-19, -220, 38, 230, "#fbf7ec", 3.4, 19) + circle(0, 24, 34, col, true, 3.4) + '<rect x="-9" y="' + f(-4 - h) + '" width="18" height="' + f(h + 14) + '" rx="9" fill="' + col + '"/>' + [0, 1, 2, 3, 4].map(function (i) { return line(8, -190 + i * 40, 18, -190 + i * 40, INK, 2.6); }).join("") + circle(-10, 14, 7, "#fff", false, 0).replace("<circle", '<circle opacity=".6"') + (txt ? T(txt, 0, 98, 36, INK, 900) : "")); }

// ── وش من قدام ── o: mood calm|cold|smile|annoy|tired، lid 0..1، gx
function faceC(w, t, o) {
  var W = w === "W", D = w === "D", s = "", lid = o.lid == null ? (Math.sin(t * 1.7 + (W ? 0 : 2)) > 0.97 ? 1 : 0) : o.lid, m = o.mood || "calm", gx = (o.gx || 0) * 3, sk = o.skin || SKINB, hc = W ? HAIRS : D ? "#8d8a86" : HAIRC;
  s += E(-39, -58, 7, 11, sk, 2.2) + E(39, -58, 7, 11, sk, 2.2);
  s += shape("M-39 -74 C-40 -116 40 -116 39 -74 C40 -46 28 -16 0 -13 C-28 -16 -40 -46 -39 -74 Z", sk, false, 2.6);
  if (m === "cold") s += '<ellipse cx="-22" cy="-42" rx="9" ry="6" fill="#8fbcd8" opacity=".6"/><ellipse cx="22" cy="-42" rx="9" ry="6" fill="#8fbcd8" opacity=".6"/>' + E(0, -46, 5, 4, "#e58d80", 0.1);
  else s += '<ellipse cx="-23" cy="-43" rx="9" ry="6" fill="#ec9a86" opacity=".5"/><ellipse cx="23" cy="-43" rx="9" ry="6" fill="#ec9a86" opacity=".5"/>';
  [-1, 1].forEach(function (d) {
    var x = d * 17, y = -62;
    if (lid > 0.6) s += P_("M" + (x - 9) + " " + y + " q9 8 18 0", INK, 2.8) + (W ? P_("M" + (x + d * 8) + " " + (y + 1) + " l" + d * 4 + " 4", INK, 2) : "");
    else s += '<path d="M' + (x - 10) + ' ' + y + ' q10 ' + f(-12 + lid * 9) + ' 20 0 q-10 9 -20 0 Z" fill="#fff" stroke="' + INK + '" stroke-width="2"/>' + circle(x + gx, y - 0.5, 4.6, "#3d2a20", false, 0) + circle(x + gx + 1.5, y - 2.5, 1.5, "#fff", false, 0) + (W ? P_("M" + (x + d * 9) + " " + (y - 1) + " l" + d * 5 + " -4", INK, 2.2) : "");
    var bi = m === "cold" || m === "tired" ? -5 : m === "annoy" ? 5 : 0;   // طرف الحاجب اللي جوه
    s += P_("M" + (x - d * 10) + " " + (y - 15 + bi) + " Q" + x + " " + (y - 20) + " " + (x + d * 11) + " " + (y - 14 - bi * 0.4), hc, W ? 3 : 4.6);
  });
  s += P_("M1 -58 q6 10 -2 13", INK, 2);
  if (m === "cold") { var j = Math.sin(t * 38) * 1.2; s += '<path d="M-10 ' + f(-31 + j) + ' h20 v7 h-20 Z" fill="#fff" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>' + P_("M-4 " + f(-31 + j) + " v7 M3 " + f(-31 + j) + " v7", INK, 1.3); }
  else if (m === "smile") s += P_("M-11 -33 q11 11 22 0", "#a8434f", 3.2);
  else if (m === "annoy" || m === "tired") s += P_("M-9 -28 q9 -7 18 0", "#a8434f", 3);
  else s += P_("M-7 -31 q7 4 14 0", "#a8434f", 3);
  // الشعر
  if (W) s += shape("M-43 -66 C-50 -124 -14 -128 6 -120 C40 -122 48 -96 43 -62 C38 -78 28 -92 12 -98 C-2 -86 -26 -82 -36 -72 C-40 -66 -41 -58 -43 -66 Z", HAIRS, false, 2.2) + P_("M8 -112 C-6 -98 -24 -92 -36 -80 M16 -108 C30 -100 36 -90 39 -78", HAIRS2, 1.8) + circle(-40, -44, 4, "#f4efe0", false, 1.4) + circle(40, -44, 4, "#f4efe0", false, 1.4);
  else if (D) s += shape("M-42 -64 C-48 -92 -40 -108 -28 -112 C-24 -122 -10 -118 -4 -122 C4 -118 18 -124 26 -114 C40 -108 46 -90 42 -64 C38 -72 38 -82 32 -88 C16 -94 -16 -94 -32 -88 C-38 -82 -38 -72 -42 -64 Z", hc, true, 2.2) + '<circle cx="-17" cy="-62" r="14" fill="none" stroke="' + INK + '" stroke-width="2.6"/><circle cx="17" cy="-62" r="14" fill="none" stroke="' + INK + '" stroke-width="2.6"/>' + line(-3, -62, 3, -62, INK, 2.6);
  else s += shape("M-42 -64 C-48 -104 -30 -122 -4 -121 C28 -126 48 -106 42 -64 C38 -72 37 -80 34 -86 C22 -84 4 -88 -8 -97 C-16 -88 -28 -86 -35 -82 C-37 -76 -38 -72 -42 -64 Z", hc, false, 2.2) + P_("M-6 -112 C6 -102 20 -98 32 -98", "#54483f", 2);
  return s;
}
// ── جسم كامل. الأصل عند الرقبة، القدم عند y=505 ── o: xray، arms:[[كوع,إيد]شمال,[..]يمين]، heat{core,hand,foot} (0 بارد..1 دافي)، ves (تخن العروق للأطراف)، reach (الدم واصل لحد فين 0..1)، mus، glow، shield، shiver، legs0
var ARM0 = { W: [[78, 104], [84, 196]], M: [[96, 104], [102, 202]] };
function heatC(k) { k = clamp(k); return k < 0.5 ? mix("#74aed6", "#ecd3b4", k * 2) : mix("#ecd3b4", "#ee8a4a", k * 2 - 1); }
function pts(P, n) { var o = []; for (var i = 0; i <= n; i++) o.push(along(P, i / n)); return o; }
function fig(x, y, s, w, t, o) {
  o = o || {}; var W = w === "W", D = w === "D", g = "", K = W ? "W" : "M", sh = W ? 52 : 68, wa = W ? 38 : 50, hp = W ? 54 : 50, hq = o.xray ? (W ? 45 : 46) : hp - 4, aw = W ? 21 : 28, lw = W ? 38 : 40, br = Math.sin(t * 2) * 1.2;
  if (o.shiver) x += Math.sin(t * 42) * 1.8 * o.shiver;
  var A = o.arms || [ARM0[K], ARM0[K]], AL = [[-sh + 4, 26], [-A[0][0][0], A[0][0][1]], [-A[0][1][0], A[0][1][1]]], AR = [[sh - 4, 26], A[1][0], A[1][1]];
  var LGL = [[-26, 205], [-27, 345], [-26, 478]], LGR = [[26, 205], [27, 345], [26, 478]];
  var tor = "M-13 -8 C-16 6 " + (-sh + 14) + " 6 " + (-sh) + " 20 C" + (-sh - 2) + " 50 " + (-wa - 4) + " 80 " + (-wa) + " 116 C" + (-wa - 2) + " 150 " + (-hp) + " 170 " + (-hq) + " 216 L" + hq + " 216 C" + hp + " 170 " + (wa + 2) + " 150 " + wa + " 116 C" + (wa + 4) + " 80 " + (sh + 2) + " 50 " + sh + " 20 C" + (sh - 14) + " 6 16 6 13 -8 Z";
  var hairB = W ? '<path d="M-42 -86 C-56 -30 -58 30 -50 82 C-30 92 30 92 50 82 C58 30 56 -30 42 -86 Z" fill="' + HAIRS + '" stroke="' + INK + '" stroke-width="2.4"/>' + P_("M-46 -10 C-48 30 -46 56 -42 78 M46 -10 C48 30 46 56 42 78", HAIRS2, 2) : "";
  var foot = function (d, col) { return shape("M" + d * 14 + " 470 C" + d * 10 + " 500 " + d * 12 + " 514 " + d * 30 + " 513 C" + d * 52 + " 514 " + d * 48 + " 500 " + d * 38 + " 470 Z", col, false, 2.4) + P_("M" + d * 22 + " 506 v6 M" + d * 29 + " 506 v7 M" + d * 36 + " 505 v7", INK, 1.4); };
  var stroke = function (P, c, wd) { return P_(poly(P), c, wd); };
  if (o.xray) {
    var H = o.heat || { core: 0.8, hand: 0.6, foot: 0.6 }, cC = heatC(H.core);
    g += op(0.45, hairB);
    // حدود الجسم مرة واحدة وبعدين الألوان
    [AL, AR].forEach(function (P) { g += stroke(P, INK, aw + 5) + dotC(P[2][0], P[2][1] + 8, aw * 0.62 + 2.5, INK); });
    [LGL, LGR].forEach(function (P) { g += stroke(P, INK, lw + 5); });
    g += foot(-1, heatC(H.foot)) + foot(1, heatC(H.foot)) + '<path d="' + tor + '" fill="' + cC + '" stroke="' + INK + '" stroke-width="5"/>';
    [[AL, H.hand, aw], [AR, H.hand, aw], [LGL, H.foot, lw], [LGR, H.foot, lw]].forEach(function (q) { var P = pts(q[0], 14); for (var i = 0; i < 14; i++) g += stroke([P[i], P[i + 1]], heatC(lerp(H.core, q[1], clamp((i - 1) / 10))), q[2]); });
    g += [AL, AR].map(function (P, i) { var d = i ? 1 : -1; return dotC(P[2][0], P[2][1] + 8, aw * 0.62, heatC(H.hand)) + P_("M" + f(P[2][0] - 5) + " " + f(P[2][1] + 12) + " v9 M" + f(P[2][0] + 1) + " " + f(P[2][1] + 12) + " v11 M" + f(P[2][0] + 6) + " " + f(P[2][1] + 12) + " v8", INK, 1.3); }).join("");
    g += '<path d="' + tor + '" fill="' + cC + '"/>';
    if (o.glow) g += '<ellipse cx="0" cy="90" rx="' + f(100 + 6 * Math.sin(t * 4)) + '" ry="' + f(130 + 6 * Math.sin(t * 4)) + '" fill="url(#glowO)" opacity="' + f(o.glow) + '"/>';
    // عضلات
    if (o.mus) {
      var mc = mix("#d98a78", "#e8542c", 0.5 + 0.5 * Math.sin(t * 4)), mk = o.mus, M_ = function (d) { return shape(d, mc, true, 1.8); }, q = "";
      [-1, 1].forEach(function (d) {
        q += '<g transform="scale(' + d + ' 1)">' + M_("M3 34 C20 26 " + (sh - 10) + " 26 " + (sh - 8) + " 44 C" + (sh - 12) + " 68 16 74 3 66 Z") + M_("M3 76 h16 v18 h-16 Z M3 98 h16 v18 h-16 Z M3 120 h15 v18 h-15 Z") + M_("M" + (sh - 14) + " 16 C" + (sh + 6) + " 14 " + (sh + 14) + " 34 " + (sh + 6) + " 52 C" + (sh - 4) + " 44 " + (sh - 10) + " 30 " + (sh - 14) + " 16 Z") + M_("M14 214 C10 260 14 310 24 336 C36 330 44 270 42 212 Z") + M_("M16 356 C10 390 18 430 26 446 C36 430 42 390 36 356 Z") + '</g>';
      });
      [AL, AR].forEach(function (P) { [0, 1].forEach(function (i) { var a = P[i], b = P[i + 1], an = Math.atan2(b[1] - a[1], b[0] - a[0]) * 57.3, L_ = Math.hypot(b[0] - a[0], b[1] - a[1]); q += '<g transform="translate(' + f((a[0] + b[0]) / 2) + ' ' + f((a[1] + b[1]) / 2 + (i ? -4 : 6)) + ') rotate(' + f(an) + ')">' + E(0, 0, L_ * 0.33, aw * 0.34, mc, 1.8) + '</g>'; }); });
      g += op(mk, q);
    }
    // رئتين وقلب وكبد خفاف
    if (!o.mus) g += op(0.85, shape("M-8 28 C-30 26 -36 60 -32 90 C-24 96 -10 92 -8 82 Z", "#efc3b6", false, 1.8) + shape("M10 28 C32 26 38 60 34 90 C26 96 14 92 12 82 Z", "#efc3b6", false, 1.8) + shape("M-34 104 C-20 96 18 98 20 108 C10 122 -28 128 -34 104 Z", "#a85a4a", false, 1.8) + P_("M-18 146 q9 -10 18 0 q9 10 18 0 M-20 164 q10 -10 20 0 q10 10 20 0 M-16 182 q8 -10 16 0 q8 10 16 0", "#d48f86", 7));
    // العروق
    if (o.ves !== 0) {
      var v = o.ves == null ? 6 : o.ves, rc = o.reach == null ? 1 : o.reach, vk = o.vk == null ? 1 : o.vk, q2 = "";
      var VP = [[[6, 60], [-20, 24]].concat(AL), [[6, 60], [30, 24]].concat(AR), [[6, 60], [0, 120], [0, 180]].concat(LGL.map(function (p) { return [p[0], p[1] + 8]; })), [[6, 60], [0, 120], [0, 180]].concat(LGR.map(function (p) { return [p[0], p[1] + 8]; }))];
      VP.forEach(function (P) { q2 += P_(smooth(P), "#7a2a26", v + 3) + P_(smooth(P), "#cf4a40", v); });
      VP.forEach(function (P, j) { for (var i = 0; i < 8; i++) { var p = wrap(t * 0.32 * (o.fs || 1) + i / 8, 0, 1), lim = 0.34 + 0.66 * rc, z; if (rc < 1) p = p * lim; z = along(P, p); q2 += circle(z[0], z[1], Math.max(3.2, v * 0.75), "#ffb39e", false, 1.6); } });
      q2 += P_("M4 50 C2 20 0 0 0 -40", "#7a2a26", 9) + P_("M4 50 C2 20 0 0 0 -40", "#cf4a40", 6);
      g += op(vk, q2);
    }
    var hb = 1 + 0.12 * Math.pow(Math.abs(Math.sin(t * 3.4)), 4); if (!o.mus) g += heart(6, 62, 0.72 * hb, "#d8362e");
    // الراس
    g += R(-13, -26, 26, 30, cC, 0) + line(-13, -20, -13, 0, INK, 2.4) + line(13, -20, 13, 0, INK, 2.4) + faceC(w, t, Object.assign({ skin: mix(cC, SKINB, 0.6) }, o.face || {}));
    if (o.brain) g += G(0, -92, 1, op(0.96, shape("M-32 6 C-40 -10 -28 -26 -14 -24 C-6 -32 8 -32 14 -24 C30 -26 40 -8 31 6 C22 16 -22 16 -32 6 Z", BRAIN, false, 2.4) + P_("M0 -26 V12 M-22 -12 q8 -6 12 2 q4 8 -6 8 M22 -12 q-8 -6 -12 2 q-4 8 6 8", BRAIND, 2.4)));
    if (o.shield) { var sk_ = o.shield, r1 = 1 + 0.04 * Math.sin(t * 5); g += op(sk_, '<ellipse cx="0" cy="66" rx="' + f(62 * r1) + '" ry="' + f(66 * r1) + '" fill="#ffd98a" opacity=".28"/><ellipse cx="0" cy="66" rx="' + f(62 * r1) + '" ry="' + f(66 * r1) + '" fill="none" stroke="#e2a32c" stroke-width="6"/><ellipse cx="0" cy="-92" rx="' + f(52 * r1) + '" ry="' + f(38 * r1) + '" fill="none" stroke="#e2a32c" stroke-width="6"/>'); }
  } else {
    var top = W ? BLOUSE : D ? COAT : SHIRT, tr = W ? TROUS : D ? SCRUBD : PANTS, sl = W ? BLOUSED : D ? "#dcd8cc" : "#41678a";
    g += hairB;
    if (o.legs0 !== 1) { g += foot(-1, o.footC || (W || o.bare ? SKINB : "#1e1e22")) + foot(1, o.footC || (W || o.bare ? SKINB : "#1e1e22")); [LGL, LGR].forEach(function (P, i) { var e = i ? 1 : -1, fl = W ? 32 : 24; g += shape("M" + e * 2 + " 200 L" + e * (hp - 2) + " 200 L" + e * (28 + fl) + " 482 L" + e * 4 + " 482 Z", tr, true, 2.6); }); }
    g += R(-13, -26, 26, 36, o.skin || SKINB, 2.2);
    if (!o.armF) [AL, AR].forEach(function (P) { g += stroke(P, INK, aw + 7) + stroke(P, top, aw + 2) + circle(P[2][0], P[2][1] + 10, aw * 0.56, o.hand || SKINB, false, 2.4); });
    g += '<g transform="translate(0 ' + f(br * 0.4) + ')">' + shape(tor, top, true, 2.8);
    if (W) g += P_("M-14 2 L0 26 L14 2", INK, 2.2) + P_("M-46 196 Q0 208 46 196", INK, 2);
    else if (D) g += shape("M-14 2 L0 60 L14 2 Z", SCRUB, false, 2) + P_("M0 60 V214", INK, 2.2) + P_("M-22 10 C-26 50 -20 70 -8 78 M22 10 C26 44 24 60 20 74", "#444", 4) + circle(-6, 82, 8, "#999", false, 2) + R(24, 108, 24, 26, "none", 2, 3);
    else g += shape("M-18 -2 L-4 18 L-20 26 Z M18 -2 L4 18 L20 26 Z", "#41678a", false, 2) + P_("M0 20 V198", INK, 1.8) + [44, 78, 112, 146].map(function (q) { return circle(5, q, 2, INK, false, 0); }).join("") + R(-47, 200, 94, 14, "#1e1e22", 1.6, 2) + R(-9, 199, 18, 16, "#c9b27a", 1.6, 2);
    g += '</g>';
    if (o.armF) [AL, AR].forEach(function (P) { g += stroke(P, INK, aw + 7) + stroke(P, top, aw + 2) + circle(P[2][0], P[2][1], aw * 0.6, o.hand || SKINB, false, 2.4); });
    g += faceC(w, t, Object.assign({ skin: o.skin }, o.face || {}));
  }
  return G(x, y, s, g);
}
var HUG = [[[74, 104], [-22, 92]], [[74, 112], [-22, 124]]];

// ── عرق دم من جوه (قطاع بالطول): k تخن المجرى 0.25..1 ──
function vessel(x, y, w, h, k, t, o) {
  o = o || {}; var H = h * k, wl = o.wall || 26, s = R(x - w / 2, y - H / 2 - wl, w, H + 2 * wl, "#e0897c", 0, 0) + '<rect x="' + f(x - w / 2) + '" y="' + f(y - H / 2 - wl) + '" width="' + w + '" height="' + f(H + 2 * wl) + '" fill="url(#hatch)"/>' + R(x - w / 2, y - H / 2, w, H, "#a8332c", 0) + line(x - w / 2, y - H / 2 - wl, x + w / 2, y - H / 2 - wl, INK, 3.4) + line(x - w / 2, y + H / 2 + wl, x + w / 2, y + H / 2 + wl, INK, 3.4) + line(x - w / 2, y - H / 2, x + w / 2, y - H / 2, INK, 2.6) + line(x - w / 2, y + H / 2, x + w / 2, y + H / 2, INK, 2.6);
  var n = o.n || 12, r = Math.min(h * 0.13, H * 0.42);
  for (var i = 0; i < n; i++) { var px = x - w / 2 - 40 + wrap(i / n * (w + 80) + t * (o.sp || 120) * 1, 0, w + 80), py = y + (wrap(i * 0.618, 0, 1) - 0.5) * Math.max(0, H - 2 * r) + Math.sin(t * 2 + i) * 3; if (o.horm && i % 3 === 0) s += circle(px, py, r * 0.62, OLIVE, false, 2.4) + circle(px + r * 0.6, py - r * 0.5, r * 0.36, "#a9bd6a", false, 2) + circle(px - r * 0.6, py - r * 0.4, r * 0.3, "#a9bd6a", false, 2); else s += G(px, py, 1, E(0, 0, r, r * 0.74, "#e0503f", 2.4) + E(0, 0, r * 0.5, r * 0.32, "#b83a2e", 0.1), 20 * Math.sin(t + i)); }
  return s;
}
function inset(x, y, r, k, inner, col) { k = pop(k); if (k <= 0) return ""; var d = "M" + (-r) + " 0 A" + r + " " + r + " 0 1 0 " + r + " 0 A" + r + " " + r + " 0 1 0 " + (-r) + " 0 Z"; return G(x, y, k, circle(6, 7, r, INK, false, 0) + circle(0, 0, r, "#f8f2e4", false, 3) + clipD(d, inner) + '<circle r="' + r + '" fill="none" stroke="' + (col || INK) + '" stroke-width="6"/>'); }

// ── أوضة وسرير من فوق. الست يمين (BW) والراجل شمال (BM) ──
var BW = 452, BMX = 188, BNY = 400, BSC = 0.98;
function roomBed(t, o) {
  o = o || {}; var s = paper() + R(-600, -600, 1840, 2300, NW, 0); for (var i = 0; i < 14; i++) s += line(-560 + i * 130, -600, -560 + i * 130, 1400, "#fff", 2, ' opacity=".05"');
  s += windowN(210, 28, 220, 150, t) + (o.clock ? wallClock(80, 110, 52, t, 0.6) : "");
  s += R(-600, 960, 1840, 700, NF, 0) + '<rect x="-600" y="960" width="1840" height="700" fill="url(#hatch)" opacity=".5"/>';
  s += shape("M28 420 V292 C28 246 120 232 320 232 C520 232 612 246 612 292 V420 Z", "#8c6a4a", true, 3.4) + shape("M52 420 V306 C52 270 130 256 320 256 C510 256 588 270 588 306 V420 Z", "#a07a54", false, 2.4);
  s += R(34, 372, 572, 640, "#e9e4d6", 3.2, 24) + P_("M320 470 V990", "#d3cbb6", 3);
  [BMX, BW].forEach(function (x) { s += shape("M" + (x - 112) + " 424 C" + (x - 126) + " 380 " + (x - 122) + " 306 " + (x - 104) + " 292 C" + (x - 60) + " 278 " + (x + 60) + " 278 " + (x + 104) + " 292 C" + (x + 122) + " 306 " + (x + 126) + " 380 " + (x + 112) + " 424 C" + (x + 50) + " 438 " + (x - 50) + " 438 " + (x - 112) + " 424 Z", "#f7f2e6", true, 3) + P_("M" + (x - 96) + " 316 q14 26 6 56 M" + (x + 96) + " 316 q-14 26 -6 56", "#d3c9b0", 3); });
  return s;
}
function bedEnd() { return R(20, 984, 600, 200, "#8c6a4a", 3.4, 14) + '<rect x="20" y="984" width="600" height="200" fill="url(#hatch)"/>' + R(38, 1000, 564, 120, "#a07a54", 2.4, 8); }
// بطانية على جسم: x الوسط، top فين طرفها، w العرض، col، frost 0..1 (التلج زاحف من تحت لفوق)
function quilt(x, top, w, col, col2, t, o) {
  o = o || {}; var b = Math.sin(t * 1.6) * 3, bt = o.bot || 992, d = "M" + f(x - w / 2) + " " + f(top + 14 + b) + " C" + f(x - w / 4) + " " + f(top - 12 - b) + " " + f(x + w / 4) + " " + f(top - 12 - b) + " " + f(x + w / 2) + " " + f(top + 14 + b) + " C" + f(x + w / 2 + 14) + " " + f(top + 200) + " " + f(x + w / 2 - 4) + " " + f(bt - 160) + " " + f(x + w / 2 + 8) + " " + bt + " H" + f(x - w / 2 - 8) + " C" + f(x - w / 2 + 6) + " " + f(bt - 160) + " " + f(x - w / 2 - 12) + " " + f(top + 200) + " " + f(x - w / 2) + " " + f(top + 14 + b) + " Z", q = "";
  for (var yy = top + 110; yy < bt; yy += 92) q += P_("M" + f(x - w / 2 - 10) + " " + yy + " Q" + x + " " + f(yy + 16) + " " + f(x + w / 2 + 10) + " " + yy, col2, 2.6); for (var i = 1; i < 3; i++) q += P_("M" + f(x - w / 2 + w * i / 3) + " " + f(top + 60) + " Q" + f(x - w / 2 + w * i / 3 + 8) + " " + f((top + bt) / 2) + " " + f(x - w / 2 + w * i / 3) + " " + bt, col2, 2.6);
  if (o.frost > 0) { var fy = lerp(bt, top + 40, o.frost), e = "M" + f(x - w) + " 1100 V" + f(fy); for (i = 0; i <= 10; i++) e += " L" + f(x - w / 2 - 20 + i * (w + 40) / 10) + " " + f(fy + (i % 2 ? 26 : -22) + 5 * Math.sin(t * 2 + i)); e += " L" + f(x + w) + " 1100 Z"; q += '<path d="' + e + '" fill="#d5e8f3" opacity=".88"/>'; for (i = 0; i < 12; i++) { var py = fy + 46 + i * 40; if (py < bt - 14) q += flake(x - w / 2 + 20 + wrap(i * 0.618 + 0.2, 0, 1) * (w - 40), py, 12 + 8 * hash(i + 6), "#6f9fc2", i); } }
  return shape(d, col, true, 3.2) + clipD(d, q) + P_("M" + f(x - w / 2) + " " + f(top + 14 + b) + " C" + f(x - w / 4) + " " + f(top - 12 - b) + " " + f(x + w / 4) + " " + f(top - 12 - b) + " " + f(x + w / 2) + " " + f(top + 14 + b), o.edge || "#f2dfc6", 15) + P_(d, INK, 3);
}
function breath(x, y, t, k) { var s = ""; for (var i = 0; i < 3; i++) { var p = wrap(t * 0.5 + i / 3, 0, 1); s += op(k * 0.7 * Math.sin(p * Math.PI), circle(x + 10 + p * 44, y - p * 30, 9 + p * 12, "#eaf3f8", false, 1.6)); } return s; }

// ── رجلين طالعة من تحت البطانية (باطن القدم) ── k دفا 0..1، sock 0..1
function sole(x, y, s, d, t, o) {
  var c = mix("#8dbbd9", "#f2bf9c", o.k), g = "", toes = [[-34, -118, 22], [-6, -130, 15], [17, -124, 13.5], [36, -110, 12], [51, -92, 10.5]];
  toes.forEach(function (q) { g += E(q[0], q[1], q[2], q[2] * 1.2, c, 3); });
  g += shape("M-52 -84 C-50 -112 40 -116 56 -78 C62 -40 40 -10 40 40 C42 92 20 108 -4 108 C-34 108 -46 84 -42 44 C-40 6 -56 -40 -52 -84 Z", c, true, 3.2) + E(-14, -62, 30, 22, mix("#a6cce3", "#f7d2b6", o.k), 0.1) + E(-2, 70, 27, 25, mix("#a6cce3", "#f7d2b6", o.k), 0.1);
  if (o.ves != null) g += P_("M0 100 C-4 40 0 0 -10 -50 M-4 10 C14 -10 24 -40 26 -70 M-8 -20 C-24 -40 -30 -60 -32 -84", "#8f2f2a", o.ves + 3) + P_("M0 100 C-4 40 0 0 -10 -50 M-4 10 C14 -10 24 -40 26 -70 M-8 -20 C-24 -40 -30 -60 -32 -84", "#d0463c", o.ves);
  if (o.sock > 0) { var top = lerp(-170, 150, o.sock), sd = "M-64 -96 C-76 -182 34 -176 72 -96 C78 -40 54 -8 54 44 V150 H-56 V44 C-54 6 -68 -40 -64 -96 Z", st = ""; for (var i = 0; i < 6; i++) st += R(-90, -146 + i * 56, 200, 22, "#f4e3c4", 0); g += clipD("M-120 -200 H120 V" + f(top) + " H-120 Z", shape(sd, "#c4532c", false, 3.4) + clipD(sd, st + '<rect x="-90" y="-180" width="200" height="340" fill="url(#hatch)"/>') + P_(sd, INK, 3.4)) + (o.sock < 1 ? R(-64, top - 12, 128, 26, "#a8431f", 3, 12) : ""); }
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s * d) + ' ' + f(s) + ')">' + g + '</g>';
}
// ── كف مفتوح ──
function palm(x, y, s, d, col, cuff) {
  var P = [[[-30, -60], [-46, -150], 27], [[-6, -70], [-10, -178], 28], [[20, -68], [26, -166], 27], [[42, -54], [58, -130], 23]], g = "";
  g += R(-38, 60, 76, 90, cuff, 3.4, 8) + '<rect x="-38" y="60" width="76" height="90" fill="url(#hatch)"/>';
  P.concat([[[-34, 10], [-88, -48], 28]]).forEach(function (q) { g += P_(poly([q[0], q[1]]), INK, q[2] + 6); }); g += '<path d="M-48 -64 C-30 -84 40 -80 54 -56 C60 -10 46 40 34 74 H-34 C-46 40 -52 -10 -48 -64 Z" fill="' + col + '" stroke="' + INK + '" stroke-width="6"/>';
  P.concat([[[-34, 10], [-88, -48], 28]]).forEach(function (q) { g += P_(poly([q[0], q[1]]), col, q[2]); }); g += '<path d="M-48 -64 C-30 -84 40 -80 54 -56 C60 -10 46 40 34 74 H-34 C-46 40 -52 -10 -48 -64 Z" fill="' + col + '"/><path d="M-48 -64 C-30 -84 40 -80 54 -56 C60 -10 46 40 34 74 H-34 C-46 40 -52 -10 -48 -64 Z" fill="url(#hatch)" opacity=".6"/>' + P_("M-42 -22 C-10 -34 20 -30 48 -36 M-40 -4 C-10 -8 20 6 32 30 M-22 -10 C-4 14 -8 44 -14 64", INK, 2.4, ' opacity=".6"');
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s * d) + ' ' + f(s) + ')">' + g + '</g>';
}
// ── دفاية كهربا ── on 0..1
function heater(x, y, s, t, on) { var g = on > 0 ? '<circle cy="-10" r="' + f(150 + 8 * Math.sin(t * 5)) + '" fill="url(#glowO)" opacity="' + f(on) + '"/>' : ""; g += R(-92, -88, 184, 160, "#d8d2c2", 3.4, 14) + R(-78, -74, 156, 118, "#4a423c", 2.6, 6); for (var i = 0; i < 3; i++) g += R(-70, -62 + i * 36, 140, 16, mix("#8a7a70", "#ff7a2c", on * (0.8 + 0.2 * Math.sin(t * 7 + i))), 2.2, 8); for (i = 0; i < 9; i++) g += line(-70 + i * 17.5, -74, -70 + i * 17.5, 44, "#cfc8b6", 2); g += circle(66, 58, 7, on > 0.3 ? "#ff7a2c" : GREY, false, 2) + R(-76, 72, 30, 14, INK, 1, 3) + R(46, 72, 30, 14, INK, 1, 3); return G(x, y, s, g); }
function hbar(x, y, w, k, col, txt, t) { return T(txt, x + w / 2, y - 14, 30, INK, 900) + R(x, y, w, 40, "#f8f2e4", 3, 20) + '<rect x="' + f(x + w - 4 - (w - 8) * clamp(k)) + '" y="' + (y + 4) + '" width="' + f((w - 8) * clamp(k)) + '" height="32" rx="16" fill="' + col + '"/>'; }
// ══ رسومات فيديو «متراميش الطفل في الهوا»: طفل شفاف بمفاصل، وأب جديد، ومروحة سقف ══
var ONE = "#f0c04f", ONED = "#c9962c", TEE = "#3f8f8a", TEED = "#2f6f6b", CHINO = "#c9b185", CHINOD = "#a68f64", HAIRP = "#4a3020", RED = "#d8362a", GRN = "#4f9a4a", BONEX = "#fdf6e4", XS = "#f4c3ab", XSE = "#c9705a";
function glowDefs() { return '<defs><radialGradient id="gR"><stop offset="0" stop-color="#ff2a1a" stop-opacity=".95"/><stop offset=".5" stop-color="#ff3b28" stop-opacity=".5"/><stop offset="1" stop-color="#ff3b28" stop-opacity="0"/></radialGradient><radialGradient id="gG"><stop offset="0" stop-color="#38b54a" stop-opacity=".9"/><stop offset=".5" stop-color="#4fc45a" stop-opacity=".45"/><stop offset="1" stop-color="#4fc45a" stop-opacity="0"/></radialGradient></defs>'; }
function glowC(x, y, r, id, k) { return k <= 0 ? "" : '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="url(#' + id + ')" opacity="' + f(clamp(k)) + '"/>'; }
function rotP(p, a) { a = a * Math.PI / 180; return [p[0] * Math.cos(a) - p[1] * Math.sin(a), p[0] * Math.sin(a) + p[1] * Math.cos(a)]; }
function bpath(P, col, w) { var d = smooth(P); return '<path d="' + d + '" stroke="' + INK + '" stroke-width="' + f(w + 2.6) + '" fill="none" stroke-linecap="round"/><path d="' + d + '" stroke="' + col + '" stroke-width="' + f(w) + '" fill="none" stroke-linecap="round"/>'; }
// أوضاع الطفل: زوايا (0 يمين، 90 تحت). n ميل الرقبة، h ميل الراس (+ لقدام)
var BP = {
  UP:   { n: 0, h: 0, ua1: 70, fa1: 30, ua2: 100, fa2: 50, th1: 72, sh1: 96, th2: 88, sh2: 104 },
  FLY:  { n: -16, h: -26, ua1: -38, fa1: -70, ua2: -140, fa2: -100, th1: 60, sh1: 100, th2: 98, sh2: 120 },
  JERK: { n: 30, h: 34, ua1: 24, fa1: 10, ua2: 40, fa2: 14, th1: 48, sh1: 76, th2: 66, sh2: 92 },
  BACK: { n: -28, h: -30, ua1: 20, fa1: -20, ua2: 60, fa2: 20, th1: 60, sh1: 84, th2: 80, sh2: 100 },
  HAPPY:{ n: 5, h: 4, ua1: 10, fa1: -24, ua2: 40, fa2: 0, th1: 58, sh1: 100, th2: 84, sh2: 112 },
  SIT:  { n: 0, h: 0, ua1: 40, fa1: -10, ua2: 60, fa2: 10, th1: 4, sh1: 20, th2: 12, sh2: 26 }
};
var HEADB = "M-20 6 C-58 0 -84 -36 -80 -78 C-76 -130 -22 -154 22 -148 C62 -142 84 -110 80 -74 C80 -66 78 -62 80 -57 C87 -53 92 -46 88 -41 C86 -37 80 -37 78 -36 C84 -33 84 -27 79 -25 C84 -21 82 -15 76 -13 C80 -3 72 7 56 7 C40 9 26 6 14 8 Z";
var BRB = "M-60 -42 C-80 -92 -36 -138 18 -134 C60 -130 74 -98 66 -76 C58 -58 32 -60 14 -48 C-6 -34 -42 -24 -60 -42 Z";
function brainB(o, t) {
  var g = '<path d="' + BRB + '" fill="' + BRAIN + '" stroke="' + INK + '" stroke-width="2"/>';
  ["M-58 -70 C-44 -78 -50 -94 -36 -100", "M-34 -52 C-22 -66 -34 -80 -16 -86", "M-30 -118 C-14 -128 -4 -112 8 -122", "M-8 -100 C6 -108 14 -92 28 -100", "M-10 -62 C2 -74 10 -66 18 -76", "M34 -118 C46 -112 44 -100 58 -98", "M30 -80 C40 -88 48 -76 60 -82", "M-52 -48 C-44 -56 -36 -48 -28 -56"].forEach(function (d) { g += '<path d="' + d + '" stroke="#b9726a" stroke-width="3" fill="none" stroke-linecap="round"/><path d="' + d + '" stroke="#fbe1da" stroke-width="1.2" fill="none" stroke-linecap="round" transform="translate(-1.5 -2)"/>'; });
  return g + E(-34, -30, 24, 14, "#dd9d92", 1.8) + '<path d="M-54 -32 q20 -8 40 0 M-52 -26 q18 -7 38 0" stroke="#a9665e" stroke-width="1.4" fill="none"/>';
}
// راس الطفل، الصفر عند مفصل الرقبة. o: xray، mood (smile/calm/worry/sleep/cry/sick)، bx,by إزاحة المخ، csf
function headB(t, o) {
  var x = o.xray || 0, m = o.mood || "calm", g = "", sk = x ? XS : SKINB;
  g += '<path d="' + HEADB + '" fill="' + sk + '" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/><path d="' + HEADB + '" fill="url(#hatch)" opacity=".28"/>';
  if (x) {
    g += '<path d="M-24 0 C-58 -6 -78 -38 -74 -78 C-70 -124 -20 -148 22 -142 C58 -136 78 -106 74 -74 C74 -62 66 -56 62 -52 L40 -44 L8 -30 Z" fill="' + BONEX + '" stroke="' + XSE + '" stroke-width="2"/>';
    g += '<path d="' + BRB + '" fill="#a9cfe6" stroke="#6fa3c4" stroke-width="' + (o.csf || 5) + '"/>' + G(o.bx || 0, o.by || 0, o.bs || 0.96, G(0, -4, 1, brainB(o, t)));
    g += '<path d="M10 2 C30 0 52 -2 62 -10" stroke="' + BONEX + '" stroke-width="8" fill="none" stroke-linecap="round" opacity=".8"/>';
  } else g += '<path d="M-78 -92 C-70 -134 -22 -154 22 -148 C48 -144 66 -130 74 -112 C52 -128 30 -122 14 -110 C-8 -120 -20 -100 -34 -104 C-36 -84 -52 -84 -56 -66 C-66 -62 -74 -72 -78 -92 Z" fill="' + HAIRP + '" stroke="' + INK + '" stroke-width="2"/><path d="M8 -146 C0 -168 22 -174 26 -160 C28 -152 18 -150 18 -156" stroke="' + HAIRP + '" stroke-width="6" fill="none" stroke-linecap="round"/>';
  // ودن
  g += '<path d="M-14 -44 C-22 -62 4 -70 8 -50 C10 -38 0 -26 -8 -28 C-12 -30 -10 -38 -14 -44 Z" fill="' + sk + '" stroke="' + INK + '" stroke-width="2"/><path d="M-6 -50 q8 -2 6 10" stroke="' + INK + '" stroke-width="1.5" fill="none"/>';
  // عين وحاجب
  if (m === "smile" || m === "sleep") g += '<path d="M44 -50 q9 ' + (m === "smile" ? -11 : 8) + ' 19 0" stroke="' + INK + '" stroke-width="3" fill="none" stroke-linecap="round"/>';
  else g += E(55, -51, 9, m === "worry" ? 11 : 9.5, "#fff", 1.8) + circle(58, -50, 5.4, "#4a3020", false, 0) + circle(60, -52, 1.8, "#fff", false, 0);
  g += m === "worry" || m === "cry" || m === "sick" ? '<path d="M42 -68 q10 -10 22 -10" stroke="' + HAIRP + '" stroke-width="3.4" fill="none" stroke-linecap="round"/>' : '<path d="M42 -72 q12 -8 24 -2" stroke="' + HAIRP + '" stroke-width="3.4" fill="none" stroke-linecap="round"/>';
  g += '<ellipse cx="44" cy="-28" rx="12" ry="8" fill="#ee8f7a" opacity=".5"/>';
  if (m === "smile") g += '<path d="M54 -27 C62 -22 72 -24 79 -27 C80 -14 72 -7 64 -9 C58 -11 54 -18 54 -27 Z" fill="#8a3a34" stroke="' + INK + '" stroke-width="1.8"/><path d="M61 -13 q7 -5 13 0" stroke="#e98a86" stroke-width="4" fill="none"/>';
  else if (m === "worry") g += E(72, -21, 6, 7, "#8a3a34", 1.8); else if (m === "sick") g += '<path d="M62 -18 q8 -8 17 -5" stroke="' + INK + '" stroke-width="2.4" fill="none"/>';
  else g += '<path d="M64 -23 q8 3 15 -1" stroke="' + INK + '" stroke-width="2.2" fill="none"/>';
  return g;
}
// الطفل كامل، الصفر عند الحوض، وشه يمين (flip = شمال). o.neck: "R" / "G" توهج الرقبة وk قوته
function bb(x, y, s, P, t, o) {
  o = o || {}; var X = o.xray || 0, g = "", sk = X ? XS : SKINB, c1 = X ? XS : ONE, S = [2, -98], H = [2, 10], BA = 118;
  var arm = function (a, b, far) { var e = add(S, a, 42), w = add(e, b, 36), r = limb2(S, e, w, 26, 22, 17, X ? (far ? "#e6ae96" : XS) : (far ? ONED : ONE)); if (X) r += bpath([S, e], BONEX, 5) + bpath([e, w], BONEX, 4.4); return r + G(w[0], w[1], 1, E(8, 0, 13, 10, far ? "#e3b08f" : sk, 2) + '<path d="M13 -4 h7 M13 1 h8" stroke="' + INK + '" stroke-width="1.4"/>', b); };
  var leg = function (a, b, far) { var kn = add(H, a, 48), an = add(kn, b, 44), r = limb2(H, kn, an, 38, 30, 20, X ? (far ? "#e6ae96" : XS) : (far ? ONED : ONE)); if (X) r += bpath([H, kn], BONEX, 7) + bpath([kn, an], BONEX, 5.4); return r + G(an[0], an[1], 1, '<path d="M-9 -8 C4 -12 22 -8 28 0 C30 8 20 12 -4 11 C-12 8 -12 -2 -9 -8 Z" fill="' + (far ? "#e3b08f" : sk) + '" stroke="' + INK + '" stroke-width="2"/>', b - 90 + 8); };
  var J = add([0, -BA], -90 + P.n, 32), hr = P.n + P.h, nk = [[-2, -BA + 20], [0, -BA + 4], lp([0, -BA], add([0, -BA], -90 + P.n * 0.6, 18), 1), J];
  g += arm(P.ua2, P.fa2, 1) + leg(P.th2, P.sh2, 1);
  // الرقبة
  var hb = add(J, hr - 90, -4); g += '<path d="M' + f(-22) + ' ' + f(-BA + 14) + ' Q-14 ' + f(-BA - 4) + ' ' + f(hb[0] - 17) + ' ' + f(hb[1]) + ' L' + f(hb[0] + 17) + ' ' + f(hb[1]) + ' Q14 ' + f(-BA - 4) + ' 20 ' + f(-BA + 14) + ' Z" fill="' + sk + '" stroke="' + INK + '" stroke-width="2.4"/>';
  var TB = "M-20 -120 C-40 -114 -46 -86 -42 -52 C-40 -22 -46 8 -34 26 L34 26 C50 6 54 -28 48 -56 C44 -90 36 -114 18 -122 Z";
  g += '<path d="' + TB + '" fill="' + c1 + '" stroke="' + INK + '" stroke-width="2.6"/><path d="' + TB + '" fill="url(#hatch)" opacity=".3"/>';
  if (X) {
    for (var i = 0; i < 7; i++) { var yy = -104 + i * 11; g += '<path d="M-22 ' + yy + ' C-10 ' + (yy + 12) + ' 18 ' + (yy + 17) + ' ' + f(32 - Math.abs(i - 3) * 2) + ' ' + (yy + 9) + '" stroke="' + XSE + '" stroke-width="6.4" fill="none" stroke-linecap="round"/><path d="M-22 ' + yy + ' C-10 ' + (yy + 12) + ' 18 ' + (yy + 17) + ' ' + f(32 - Math.abs(i - 3) * 2) + ' ' + (yy + 9) + '" stroke="' + BONEX + '" stroke-width="4" fill="none" stroke-linecap="round"/>'; }
    for (i = 0; i < 9; i++) g += R(-28 - 3 * Math.sin(i / 3), -106 + i * 13, 14, 10, BONEX, 1.5, 3);
    g += E(-6, 12, 24, 14, BONEX, 1.8) + '<path d="M-38 2 C-14 14 20 14 46 0 L38 30 C14 42 -16 42 -36 30 Z" fill="#f8f5ea" stroke="' + INK + '" stroke-width="2.2"/><path d="M-36 8 l14 4 M44 8 l-14 4" stroke="' + BLUE + '" stroke-width="3"/>';
  } else { g += '<path d="M-16 -118 Q2 -104 16 -119" stroke="#fff" stroke-width="5" fill="none"/>' + star(14, -58, 15, "#fff6dc", 0); }
  g += leg(P.th1, P.sh1, 0);
  if (o.neck) g += glowC(nk[2][0], nk[2][1] - 8, 62 + 5 * Math.sin(t * 7), "g" + o.neck, o.k == null ? 1 : o.k);
  // الراس، وبعدها فقرات الرقبة فوقها عشان تبان
  g += G(J[0], J[1], 1, headB(t, o), hr);
  if (X) { for (i = 0; i <= 5; i++) { var p = along(nk, i / 5), q = along(nk, Math.min(1, i / 5 + 0.05)), r = along(nk, Math.max(0, i / 5 - 0.05)), an = Math.atan2(q[1] - r[1], q[0] - r[0]) * 57.3 + 90; g += G(p[0] - 8, p[1], 1, R(-9, -4.4, 18, 8.8, o.neck === "R" ? mix(BONEX, "#ff7a66", 0.55 * (o.k == null ? 1 : o.k)) : o.neck === "G" ? "#d9f3cf" : BONEX, 1.5, 3) + '<path d="M-9 0 l-7 3" stroke="' + INK + '" stroke-width="2.4"/>', an); } }
  g += arm(P.ua1, P.fa1, 0);
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(o.rot || 0) + ') scale(' + f3(s * (o.flip ? -1 : 1)) + ' ' + f3(s) + ')">' + g + '</g>';
}
function f3(n) { return (+n).toFixed(3); }
// ══ الأب: شعر بني وفرق على جنب، دقن قصيرة، تيشيرت بترولي وبنطلون بيج. الصفر عند الحوض، وشه يمين ══
function ik(a, b, l1, l2, bend) { var dx = b[0] - a[0], dy = b[1] - a[1], d = Math.min(Math.hypot(dx, dy), l1 + l2 - 0.5), A = Math.atan2(dy, dx), c = Math.acos(clampR((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d))); var e = A + bend * c, E_ = [a[0] + Math.cos(e) * l1, a[1] + Math.sin(e) * l1], W = [a[0] + Math.cos(A) * d, a[1] + Math.sin(A) * d]; return [E_, W, Math.atan2(W[1] - E_[1], W[0] - E_[0]) * 57.3]; }
function clampR(x) { return Math.max(-1, Math.min(1, x)); }
function headD(t, m) {
  var g = '<path d="M-24 14 C-28 -10 -52 -26 -50 -62 C-48 -100 -16 -116 14 -112 C40 -108 52 -88 50 -66 L51 -58 C56 -50 63 -43 60 -38 C58 -34 53 -35 52 -34 C55 -28 54 -25 51 -22 C54 -18 52 -13 48 -12 C50 0 42 9 27 9 C15 9 8 4 4 4 L6 16 Z" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>';
  g += '<path d="M-8 -40 C-4 -26 6 -24 16 -30 C28 -34 40 -36 52 -34 L51 -24 L49 -12 C51 1 42 10 27 10 C12 9 -4 -6 -8 -40 Z" fill="' + HAIRP + '" stroke="' + INK + '" stroke-width="1.6"/>';
  g += '<path d="M-42 -20 C-58 -40 -62 -96 -26 -116 C6 -134 50 -124 54 -84 C38 -94 24 -94 12 -88 C8 -76 2 -72 -2 -58 L-8 -42 L-20 -40 C-26 -30 -34 -22 -42 -20 Z" fill="' + HAIRP + '" stroke="' + INK + '" stroke-width="2.2"/><path d="M-30 -104 C-6 -120 22 -118 40 -104 M-44 -78 C-36 -96 -20 -102 -4 -100" stroke="#6d4a34" stroke-width="2.4" fill="none"/>';
  g += '<path d="M-20 -46 C-26 -66 2 -68 2 -50 C2 -38 -6 -28 -12 -32 C-16 -34 -16 -40 -20 -46 Z" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2"/>';
  if (m === "smile" || m === "laugh") g += '<path d="M27 -61 q8 -8 16 0" stroke="' + INK + '" stroke-width="3" fill="none" stroke-linecap="round"/>'; else g += E(36, -61, 7.5, m === "shock" ? 9 : 6, "#fff", 1.6) + circle(39, -61, 3.8, "#3a2a20", false, 0);
  g += '<path d="M24 ' + (m === "shock" ? -80 : -75) + ' q11 -7 24 -1" stroke="' + HAIRP + '" stroke-width="4.4" fill="none" stroke-linecap="round"/>';
  g += m === "shock" ? E(43, -16, 6, 9, "#7a2f2a", 1.8) : m === "funny" ? '<path d="M34 -24 C40 -20 48 -21 53 -24 L51 -14 C44 -10 36 -14 34 -24 Z" fill="#7a2f2a" stroke="' + INK + '" stroke-width="1.8"/><path d="M44 -16 C54 -18 68 -14 66 -5 C62 3 46 -2 42 -12 Z" fill="#e8737a" stroke="' + INK + '" stroke-width="1.8"/>' : m === "calm" ? '<path d="M38 -22 h13" stroke="#e9b8a8" stroke-width="3.6" stroke-linecap="round"/>' : '<path d="M31 -26 C38 -21 46 -22 53 -25 C53 -14 47 -9 41 -11 C35 -13 31 -19 31 -26 Z" fill="#fff" stroke="' + INK + '" stroke-width="2"/>';
  return g;
}
function handD(w, a, skin, k) { return G(w[0], w[1], k || 1, '<path d="M-10 -12 C4 -16 20 -14 30 -9 C42 -7 46 -1 42 3 C46 7 40 13 30 12 C16 16 -2 15 -10 11 Z" fill="' + skin + '" stroke="' + INK + '" stroke-width="2.2"/><path d="M4 -13 C8 -27 22 -29 22 -18 C20 -12 16 -10 13 -9" fill="' + skin + '" stroke="' + INK + '" stroke-width="2.2"/><path d="M26 -3 h16 M26 4 h15" stroke="' + INK + '" stroke-width="1.5"/>', a); }
// بيرجع {back, front}: back = الدراع البعيد والجسم، front = الدراع القريب (قدام الطفل). h1/h2 مكان الإيدين في العالم
function dad(x, y, s, t, o) {
  o = o || {}; var S = [4, -164], loc = function (p) { return [(p[0] - x) / s, (p[1] - y) / s]; }, wr = '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f3(s) + ')">';
  var B = ik(S, loc(o.h2), 90, 88, 1), F = ik(S, loc(o.h1), 90, 88, 1), g = "", fr = "";
  g += limb2(S, B[0], B[1], 34, 25, 19, "#dba683") + '<path d="' + taperPath(S, lp(S, B[0], 0.72), 42, 36) + '" fill="' + TEED + '" stroke="' + INK + '" stroke-width="2.4"/>' + handD(B[1], o.a2 == null ? B[2] : o.a2, "#dba683");
  var L = o.legs || [[[26, 116], [10, 232]], [[-14, 118], [-34, 230]]], sho = function (p, c, r) { return G(p[0], p[1], 1, '<path d="M-20 -10 C-4 -16 12 -14 24 -4 C40 0 50 6 50 16 L-22 16 C-26 6 -24 -4 -20 -10 Z" fill="' + c + '" stroke="' + INK + '" stroke-width="2.4"/><path d="M-22 14 H50" stroke="#fff" stroke-width="4"/>', r || 0); };
  g += limb2([0, 4], L[1][0], L[1][1], 58, 44, 30, CHINOD) + sho(L[1][1], "#7a4a32", L[1][2]) + limb2([2, 4], L[0][0], L[0][1], 60, 46, 32, CHINO) + sho(L[0][1], "#94593b", L[0][2]);
  g += '<path d="M-18 -178 L-20 -200 L20 -202 L24 -174 Z" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2.4"/>';
  var tb = "M-32 18 C-42 -30 -50 -90 -44 -140 C-40 -170 -26 -184 -6 -186 C14 -186 34 -176 40 -150 C48 -110 42 -50 36 18 Z";
  g += '<path d="' + tb + '" fill="' + TEE + '" stroke="' + INK + '" stroke-width="2.8"/><path d="' + tb + '" fill="url(#hatch)" opacity=".4"/><path d="M-20 -182 C-6 -170 14 -170 26 -178" stroke="' + TEED + '" stroke-width="5" fill="none"/>';
  g += G(4, -200, 1, headD(t, o.mood || "smile"), o.tilt || 0);
  fr += limb2(S, F[0], F[1], 36, 27, 20, SKINB) + '<path d="' + taperPath(add(S, 180, 0), lp(S, F[0], 0.74), 46, 39) + '" fill="' + TEE + '" stroke="' + INK + '" stroke-width="2.4"/>' + '<circle cx="' + S[0] + '" cy="' + S[1] + '" r="22" fill="' + TEE + '"/>' + handD(F[1], o.a1 == null ? F[2] : o.a1, SKINB);
  return { back: wr + g + "</g>", front: wr + fr + "</g>" };
}
// الأب والطفل مع بعض. o.lift: ارتفاع الطفل عن إيده، o.P وضع الطفل، o.hx/hy مكان الصدر وهو في إيده
var FYT = 935, DX = 205, DY = 688;
function duo(t, o) {
  var sc = o.bs || 0.62, cx = o.hx || 352, cy = (o.hy || 432) - (o.lift || 0), hy = o.miss != null ? (o.hy || 432) + o.miss : (o.hy || 432) - Math.min(o.lift || 0, 14), hh = [cx - 34 - (o.open || 0), hy + 10];
  var D = dad(DX, DY, 1, t, { mood: o.mood, tilt: o.tilt == null ? -14 : o.tilt, h1: hh, h2: [hh[0] + 8, hh[1] - 12], a1: o.a1, a2: o.a2 });
  var B = bb(cx, cy + 62 * sc, sc, o.P || BP.HAPPY, t, Object.assign({ flip: 1, mood: "smile" }, o.b || {}));
  return D.back + B + D.front;
}
function tossY(t, T0, h) { var p = wrap(t / T0, 0, 1); return p < 0.62 ? h * 4 * (p / 0.62) * (1 - p / 0.62) : -16 * Math.sin((p - 0.62) / 0.38 * Math.PI); }
// ══ الصالة ومروحة السقف ══
function fan(x, y, s, t, k) {
  var g = R(-7, -150, 14, 130, "#8d8778", 2.4) + E(0, -150, 34, 12, "#b9b2a4", 2.4), a0 = t * 9;
  if (k !== 0) g += '<ellipse cx="0" cy="8" rx="236" ry="34" fill="#a8794a" opacity=".16"/><ellipse cx="0" cy="8" rx="236" ry="34" fill="none" stroke="' + INK + '" stroke-width="2" stroke-dasharray="26 18" stroke-dashoffset="' + f(-t * 400) + '" opacity=".5"/>';
  for (var i = 0; i < 4; i++) { var a = a0 + i * Math.PI / 2, c = Math.cos(a), sn = Math.sin(a), px = -sn * 26, py = c * 5; g += '<path d="M' + f(c * 30 + px * 0.5) + ' ' + f(sn * 5 + 8 + py * 0.5) + ' L' + f(c * 230 + px) + ' ' + f(sn * 32 + 8 + py) + ' L' + f(c * 230 - px) + ' ' + f(sn * 32 + 8 - py + 6) + ' L' + f(c * 30 - px * 0.5) + ' ' + f(sn * 5 + 14 - py * 0.5) + ' Z" fill="' + WOOD3 + '" stroke="' + INK + '" stroke-width="2.2"/>'; }
  return G(x, y, s, g + shape("M-36 -24 H36 L42 10 C30 26 -30 26 -42 10 Z", "#d9d2c0", true, 2.6) + '<circle cy="28" r="17" fill="#fff3c4" stroke="' + INK + '" stroke-width="2.2"/>');
}
function lounge(t, o) {
  o = o || {}; var s = glowDefs() + '<rect x="-700" y="-700" width="2040" height="2500" fill="#efe3c8"/>';
  for (var i = -7; i < 14; i++) s += '<rect x="' + i * 100 + '" y="-300" width="46" height="1210" fill="#e7d8b6" opacity=".7"/>';
  s += R(-700, -720, 2040, 420, "#f8f2e4", 0) + line(-700, -300, 1340, -300, INK, 3) + R(-700, FYT - 24, 2040, 24, "#f8f2e4", 2) + R(-700, FYT, 2040, 900, "#cfa97a", 2.6);
  for (i = 0; i < 6; i++) s += line(-700, FYT + 26 + i * 34, 1340, FYT + 26 + i * 34, "#b08856", 2);
  s += R(452, 250, 150, 190, "#f8f2e4", 3, 4) + R(464, 262, 126, 166, "#bcd6e2", 2) + line(527, 262, 527, 428, INK, 2.4) + line(464, 345, 590, 345, INK, 2.4) + shape("M440 236 H470 C474 320 462 400 446 452 H436 Z M614 236 H584 C580 320 592 400 608 452 H618 Z", "#d98f76", true, 2.4);
  s += R(20, 270, 96, 120, "#a8794a", 2.6) + R(30, 280, 76, 100, "#f8f2e4", 1.6) + heart(68, 332, 0.9, "#d98f76");
  if (!o.nosofa) s += R(430, 690, 330, 150, "#9bb0a4", 3, 26) + R(450, 770, 330, 120, "#87a094", 3, 18) + R(420, 740, 60, 160, "#9bb0a4", 3, 20) + '<rect x="430" y="690" width="330" height="200" fill="url(#hatch)" opacity=".6"/>' + pillow(560, 750, 90, 74, 14, "#e2b23c") + R(440, 896, 20, 40, WOOD3, 2.4) + R(620, 896, 20, 40, WOOD3, 2.4);
  s += E(250, FYT + 60, 330, 44, "#c9705a", 2.4) + E(250, FYT + 60, 280, 34, "#e3b98c", 1.6);
  return s;
}
function xpaper(col) { return glowDefs() + paper() + (col ? '<rect x="-700" y="-700" width="2040" height="2500" fill="' + col + '" opacity=".35"/>' : ""); }
function haha(x, y, t, k) { var s = ""; for (var i = 0; i < 3; i++) { var p = wrap(t * 0.8 + i / 3, 0, 1); s += op(k * Math.sin(p * 3.14), T("هه", x + i * 34 - 20, y - p * 50 - i * 8, 34 + i * 4, ORANGE, 900)); } return s; }
// ══ جسم من قدام بنسبة راس متغيرة: fr = نسبة الراس، H الطول، base = القدم ══
function front(x, base, H, hd, kind, t) {
  var b = kind === "baby", sh = b ? 0.105 * H : 0.115 * H, nY = base - H * (b ? 0.75 : 0.875), cr = base - H * (b ? 0.26 : 0.47), w1 = b ? 0.085 * H : 0.062 * H, g = "", nk = b ? 0.012 * H : 0.03 * H;
  var A = function (d) { var S = [x + d * sh, nY + nk + w1 * 0.7], e = [x + d * (sh + 0.05 * H), nY + H * (b ? 0.19 : 0.21)], w = [x + d * (sh + (b ? 0.07 : 0.05) * H), nY + H * (b ? 0.32 : 0.38)]; return limb2(S, e, w, w1, w1 * 0.86, w1 * 0.66, b ? SKINB : (kind === "man" ? "#7d6a99" : SKINB)) + circle(w[0], w[1] + w1 * 0.3, w1 * 0.5, SKINB, false, 2.2); };
  var Lg = function (d) { var S = [x + d * sh * 0.5, cr], k = [x + d * sh * (b ? 0.95 : 0.55), cr + (base - cr) * 0.5], an = [x + d * sh * (b ? 0.7 : 0.55), base - H * 0.03]; return limb2(S, k, an, w1 * 1.35, w1 * 1.1, w1 * 0.8, b ? SKINB : PANTS) + E(an[0] + d * w1 * 0.3, base - H * 0.018, w1 * 0.75, H * 0.02, b ? SKINB : "#2b2a2a", 2.2); };
  g += E(x, base + 4, sh * 2.2, H * 0.018, "#cdbf9e", 0.1) + A(-1) + A(1) + Lg(-1) + Lg(1);
  var yT = nY + nk, yy = cr + H * 0.03;
  g += R(x - sh * 0.3, nY - H * 0.02, sh * 0.6, nk + H * 0.04, SKINB, 2.2) + shape("M" + f(x - sh * 0.5) + " " + f(yT) + " C" + f(x - sh * 1.3) + " " + f(yT + 4) + " " + f(x - sh * 1.15) + " " + f(yT + H * 0.1) + " " + f(x - sh * (b ? 1.12 : 0.86)) + " " + f(yy) + " H" + f(x + sh * (b ? 1.12 : 0.86)) + " C" + f(x + sh * 1.15) + " " + f(yT + H * 0.1) + " " + f(x + sh * 1.3) + " " + f(yT + 4) + " " + f(x + sh * 0.5) + " " + f(yT) + " Z", b ? SKINB : "#7d6a99", true, 2.6);
  if (b) g += shape("M" + f(x - sh * 1.16) + " " + f(cr - H * 0.06) + " H" + f(x + sh * 1.16) + " C" + f(x + sh) + " " + f(cr + H * 0.05) + " " + f(x + sh * 0.3) + " " + f(cr + H * 0.06) + " " + f(x) + " " + f(cr + H * 0.06) + " C" + f(x - sh * 0.3) + " " + f(cr + H * 0.06) + " " + f(x - sh) + " " + f(cr + H * 0.05) + " " + f(x - sh * 1.16) + " " + f(cr - H * 0.06) + " Z", "#f8f5ea", true, 2.4) + circle(x, cr - H * 0.1, 3, "#c98f70", false, 0);
  var r = hd / 2, c = nY - r + 2, q = hd / 100, F = E(-40, 8, 8, 12, SKINB, 2.4) + E(40, 8, 8, 12, SKINB, 2.4) + '<path d="M0 -50 C30 -50 42 -26 40 4 C38 34 20 50 0 50 C-20 50 -38 34 -40 4 C-42 -26 -30 -50 0 -50 Z" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2.6"/>';
  F += b ? '<path d="M-39 -10 C-40 -64 40 -64 39 -10 C32 -30 16 -34 6 -28 C-8 -36 -30 -30 -39 -10 Z" fill="' + HAIRP + '" stroke="' + INK + '" stroke-width="1.8"/>' : '<path d="M-42 0 C-48 -66 48 -66 42 0 C36 -18 26 -28 14 -28 C-4 -24 -26 -24 -34 -20 C-38 -14 -40 -8 -42 0 Z" fill="#2f2a26" stroke="' + INK + '" stroke-width="1.8"/>';
  var bl = wrap(t, 0, 3.1) < 0.12; F += [-15, 15].map(function (e) { return (bl ? line(e - 6, 6, e + 6, 6, INK, 2.6) : circle(e, 6, 4.6, INK, false, 0)) + '<path d="M' + (e - 8) + ' -8 q8 -5 16 0" stroke="' + HAIRP + '" stroke-width="2.8" fill="none"/>'; }).join("") + '<path d="M-3 18 q3 4 6 0 M-10 29 q10 8 20 0" stroke="' + INK + '" stroke-width="2.4" fill="none" stroke-linecap="round"/><ellipse cx="-25" cy="20" rx="7" ry="5" fill="#ee8f7a" opacity=".5"/><ellipse cx="25" cy="20" rx="7" ry="5" fill="#ee8f7a" opacity=".5"/>';
  return g + G(x, c, q, F);
}
function speedo(x, y, s, v, t) {
  var g = circle(5, 7, 112, INK, false, 0) + circle(0, 0, 112, "#f8f2e4", false, 3.4), P = [], i; for (i = 0; i <= 20; i++) { var a = (-210 + i * 12) * Math.PI / 180; g += line(Math.cos(a) * 92, Math.sin(a) * 92, Math.cos(a) * (i % 5 ? 82 : 74), Math.sin(a) * (i % 5 ? 82 : 74), i > 13 ? RED : INK, i % 5 ? 2.4 : 4.4); }
  g += G(0, 0, 1, shape("M-6 10 L0 -78 L6 10 Z", ORANGE, false, 2), -120 + v / 20 * 240) + circle(0, 0, 11, INK, false, 0);
  return G(x, y, s, g + T(ar(Math.round(v)), 0, 64, 46, INK, 900) + T("كم/ساعة", 0, 92, 22, INK, 800));
}
function ambulance(x, y, s, t) {
  var g = E(0, 62, 150, 12, "#bda77f", 0.1) + shape("M-140 50 V-60 C-140 -72 -132 -78 -122 -78 H50 C76 -78 92 -40 104 -14 L132 -4 C140 0 142 8 142 16 V50 Z", "#fdfaf0", true, 3) + R(-140, 4, 282, 14, RED, 0) + shape("M56 -62 C74 -60 82 -34 90 -14 H50 V-62 Z", "#bcd6e2", false, 2.4) + R(-80, -58, 14, 50, RED, 0) + R(-98, -40, 50, 14, RED, 0);
  [-86, 86].forEach(function (w) { g += circle(w, 50, 27, "#2b2a2a", false, 2.6) + G(w, 50, 1, circle(0, 0, 12, "#cfc8b8", false, 2) + line(-12, 0, 12, 0, INK, 2) + line(0, -12, 0, 12, INK, 2), t * 500 % 360); });
  var on = Math.sin(t * 14) > 0; g += R(-16, -96, 40, 18, on ? RED : "#4f8fd0", 2.4, 5) + '<circle cx="4" cy="-90" r="60" fill="url(#' + (on ? "gR" : "glowW") + ')" opacity=".5"/>';
  return G(x, y + Math.sin(t * 22) * 1.5, s, g);
}
function note(x, y, s, col) { return G(x, y, s, '<path d="M0 0 V-46 L30 -54 V-8" stroke="' + INK + '" stroke-width="5" fill="none"/>' + E(-8, 2, 11, 8, col, 2.2) + E(22, -6, 11, 8, col, 2.2)); }
function toDuo(x) { return x; }
// اسم جزء في كارت صغير، والخط بيوصله بالجزء
function lb(px, py, cx, cy, text, col, k, sz) { k = clamp(k); if (k <= 0) return ""; sz = sz || 32; var w = text.length * sz * 0.52 + 34, q = clamp(k * 1.6); return line(px, py, lerp(px, cx, q), lerp(py, cy, q), col, 3.4) + circle(px, py, 6, col, false, 2) + pbub(cx, cy, (k - 0.5) * 0.8, R(-w / 2 + 4, -sz * 0.8 + 5, w, sz * 1.6, INK, 0, sz * 0.5) + R(-w / 2, -sz * 0.8, w, sz * 1.6, "#f8f2e4", 2.8, sz * 0.5) + T(text, 0, sz * 0.34, sz, col, 900)); }
// الطفل (كيرلي، تيشيرت أخضر مقلّم) والأم استايل ٢ من فيديو «الطفل بيقول لأ»
var KIDSH0 = "#4f9a6a", KIDSH = KIDSH0, SHORTS = "#c9a26a", SNEAK = "#e07a2e", KIDPA = "#5c7590", SKINS = "#dca383";
function kid(x, y, s, t, o) {
  o = o || {}; var KIDSH = o.shirt || KIDSH0, g = "", sh = (o.shake || 0) * Math.sin(t * 38) * 2.2, br = Math.sin(t * 2.4) * 1.2;
  var lg = function (a, col) { return '<path d="M0 -130 L' + f(a) + ' -10" stroke="' + INK + '" stroke-width="25" stroke-linecap="round"/><path d="M0 -130 L' + f(a) + ' -10" stroke="' + col + '" stroke-width="19" stroke-linecap="round"/>' + E(a - 10, -6, 22, 9, "#c84a3a", 2); };
  var main = !o.shirt;
  if (main) {   // الطفل الأساسي: شورت وشراب أبيض وكوتشي برتقالي
    var lg2 = function (a, col) { return '<path d="M0 -110 L' + f(a) + ' -16" stroke="' + INK + '" stroke-width="21" stroke-linecap="round"/><path d="M0 -110 L' + f(a) + ' -16" stroke="' + col + '" stroke-width="15" stroke-linecap="round"/>' + '<path d="M' + f(a * 0.82) + ' -34 L' + f(a) + ' -14" stroke="' + INK + '" stroke-width="20" stroke-linecap="round"/><path d="M' + f(a * 0.82) + ' -34 L' + f(a) + ' -14" stroke="#fff" stroke-width="14" stroke-linecap="round"/>' + shape("M" + f(a - 30) + " -2 C" + f(a - 30) + " -18 " + f(a + 6) + " -22 " + f(a + 14) + " -8 L" + f(a + 14) + " 0 Z", SNEAK, false, 2) + R(a - 32, -3, 48, 6, "#fff", 1.6, 2); };
    var ws = o.walk != null ? Math.sin(o.walk) * 34 : 0;   // مشي: الرجلين بيتمرجحوا قدام وورا
    g += lg2(8 + ws, SKINS) + lg2(-6 - ws, SKINB);
    g += shape("M-30 -96 L-32 -146 L32 -146 L30 -96 L4 -96 L0 -112 L-4 -96 Z", SHORTS, true, 2.2);
  } else {
    g += lg(8, "#4c6480") + lg(-6, KIDPA);
    g += shape("M-26 -120 L-30 -142 L30 -142 L26 -120 Z", KIDPA, false, 2.2);
  }
  var bd = "";
  // دراع ورا
  bd += '<path d="M4 -236 L10 -160" stroke="' + INK + '" stroke-width="19" stroke-linecap="round"/><path d="M4 -236 L10 -160" stroke="' + (main ? SKINS : "#c88f2c") + '" stroke-width="14" stroke-linecap="round"/>' + (main ? '<path d="M4 -236 L6 -208" stroke="' + INK + '" stroke-width="21" stroke-linecap="round"/><path d="M4 -236 L6 -208" stroke="#3f7f57" stroke-width="15" stroke-linecap="round"/>' : "") + circle(10, -154, 8, SKINB, false, 1.6);
  bd += shape("M-30 -140 L-32 -236 Q0 -258 32 -236 L30 -140 Z", KIDSH, !main, 2.4);
  if (main) bd += clipD("M-30 -140 L-32 -236 Q0 -258 32 -236 L30 -140 Z", line(-40, -218, 40, -218, "#f4efe0", 7) + line(-40, -192, 40, -192, "#f4efe0", 7) + line(-40, -166, 40, -166, "#f4efe0", 7)) + shape("M-30 -140 L-32 -236 Q0 -258 32 -236 L30 -140 Z", "none", false, 2.4);
  var hd0 = bd.length, hr = o.no ? Math.sin(t * 9) * 16 * o.no : 0;
  bd += R(-8, -262, 16, 16, SKINB, 2) + circle(0, -300, 46, SKINB, false, 2.4);
  if (main) { var cu = ""; for (var ci = 0; ci < 9; ci++) { var ca = -2.55 + ci * 0.36; cu += circle(Math.cos(ca) * 40, -300 + Math.sin(ca) * 40, 15, "#4a2c1c", false, 1.8); } bd += cu + circle(26, -316, 16, "#4a2c1c", false, 1.8) + circle(36, -290, 13, "#4a2c1c", false, 1.8); }
  else bd += '<path d="M44 -304 C52 -350 0 -366 -34 -340 C-44 -332 -46 -322 -40 -322 C-20 -334 0 -334 12 -320 C20 -312 30 -298 44 -304 Z" fill="' + HAIRC + '" stroke="' + INK + '" stroke-width="1.8"/>';
  bd += circle(14, -300, 9, SKINB, false, 1.6) + '<path d="M-45 -296 q-10 6 0 12" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2"/>';
  if (o.closed || o.ears) bd += '<path d="M-30 -306 q-7 5 -14 0" stroke="' + INK + '" stroke-width="2.8" fill="none" stroke-linecap="round"/>';
  else if (o.scared) bd += circle(-24, -306, 6.5, "#fff", false, 1.8) + circle(-27, -306, 3.2, INK, false, 0);
  else bd += circle(-26, -306, 4, INK, false, 0);
  bd += o.scared || o.ears ? line(-18, -324, -34, -318, INK, 2.6) : line(-18, -322, -34, -322, INK, 2.4);
  bd += circle(-12, -284, 8, "#f0a58e", false, 0);
  if (o.smile) bd += '<path d="M-36 -276 q8 8 16 0" stroke="' + INK + '" stroke-width="2.4" fill="none" stroke-linecap="round"/>';
  else if (o.scared || o.cry) bd += E(-30, -272, 5, 6.5, "#8a3b3b", 1.6);
  else if (!o.no) bd += line(-36, -276, -24, -276, INK, 2.2);
  if (o.cry) { var p = wrap(t * 1.3, 0, 1); bd += op(1 - p, dropS(-26, -290 + p * 40, 0.22, "#bfe0ef")); }
  if (o.no) bd += E(-30, -273, 6, 5 + 2 * Math.abs(Math.sin(t * 9)), "#8a3b3b", 1.6) + line(-18, -326, -34, -318, INK, 2.8);
  // هزة «لا»: الراس بتلف يمين وشمال (الوش بيروح ويرجع والراس بتضيق شوية وهي بتلف)
  if (hr) { var sw = Math.sin(t * 9) * o.no, kx = 1 - 0.22 * Math.abs(sw); bd = bd.slice(0, hd0) + '<g transform="translate(' + f(sw * 12) + ' -300) scale(' + f(kx) + ' 1) translate(0 300)">' + bd.slice(hd0) + '</g>'; }
  // الدراع اللي قدام
  var hand = o.hand ? o.hand : o.ears ? [10, -300] : (o.hug ? [-50, -200] : [-6, -156]);
  bd += '<path d="M-4 -236 Q' + f(o.ears ? -26 : -8) + ' ' + f(o.ears ? -250 : -200) + ' ' + f(hand[0]) + ' ' + f(hand[1]) + '" stroke="' + INK + '" stroke-width="19" stroke-linecap="round" fill="none"/><path d="M-4 -236 Q' + f(o.ears ? -26 : -8) + ' ' + f(o.ears ? -250 : -200) + ' ' + f(hand[0]) + ' ' + f(hand[1]) + '" stroke="' + (main ? SKINB : KIDSH) + '" stroke-width="14" stroke-linecap="round" fill="none"/>' + (main ? '<path d="M-4 -236 L-6 -206" stroke="' + INK + '" stroke-width="21" stroke-linecap="round"/><path d="M-4 -236 L-6 -206" stroke="' + KIDSH + '" stroke-width="15" stroke-linecap="round"/>' : "") + circle(hand[0], hand[1], 11, SKINB, false, 1.8);
  g += '<g transform="translate(0 ' + f(br) + ')">' + bd + '</g>';
  return '<g transform="translate(' + f(x + sh) + ' ' + f(y) + ') scale(' + f(o.flip ? -s : s) + ' ' + f(s) + ')">' + g + '</g>';
}

function kidSit(x, fy, s, t, o) {
  var ky = fy + 100 * s, top = kid(x, ky, s, t, o), cut = fy + 4 * s;
  var g = clipD("M-2000 -2000 H3000 V" + f(cut) + " H-2000 Z", top);
  var leg = function (dx, col) { return tube([[dx - 14, -112], [dx - 62, -156], [dx - 96, -108]], 15, col) + shape("M" + f(dx - 128) + " -98 C" + f(dx - 128) + " -114 " + f(dx - 92) + " -118 " + f(dx - 84) + " -104 L" + f(dx - 84) + " -98 Z", SNEAK, false, 2); };
  return G(x, ky, s, leg(10, SKINS)) + g + G(x, ky, s, leg(0, SKINB) + R(-30, -116, 46, 20, SHORTS, 2.2, 6));
}
var HAIRS = "#2b1d16", HAIRS2 = "#4a3226", BLOUSE = "#cf7f86", BLOUSED = "#ad6068", TROUS = "#cbb38c", TROUSD = "#ab9370";
function mama(x, y, s, t, o) {
  o = o || {}; var g = "", b = Math.sin(t * 2.2) * 1.5, sw = Math.sin(t * 1.6) * 3;
  var leg = function (P, col, w) { var d = poly(P); return '<path d="' + d + '" stroke="' + INK + '" stroke-width="' + (w + 6) + '" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="' + d + '" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'; };
  // الرجلين: قاعدة على كعوبها، الركبة قدام على الأرض
  var up = 0;
  if (o.stand) {   // واقفة: رجلين مفرودين ببنطلون واسع، والجسم كله بيطلع لفوق
    up = 200;
    var w = o.walk != null ? Math.sin(o.walk) * 44 : 0, lf = function (q) { return o.walk != null ? Math.max(0, Math.sin(o.walk * q)) * 10 : 0; };   // مشي: رجل قدام ورجل ورا، والرجل اللي بتتنقل بتترفع
    g += shape("M-30 -284 L" + f(-38 - w) + " " + f(-12 - lf(-1)) + " L" + f(-6 - w) + " " + f(-12 - lf(-1)) + " L0 -200 Z", TROUSD, true, 2.4) + E(-20 - w, -8 - lf(-1), 22, 9, SKINB, 2);
    g += shape("M-14 -284 L32 -284 L" + f(36 + w) + " " + f(-12 - lf(1)) + " L" + f(w) + " " + f(-12 - lf(1)) + " Z", TROUS, true, 2.4) + E(22 + w, -8 - lf(1), 24, 9, SKINB, 2) + line(16, -270, 18 + w * 0.8, -30, INK, 1.4, ' opacity=".4"');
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
// الست رقم ٣ (من فيديو ضوافر البيبي)، ومعاها o.hand و o.walk
var HR4 = "#9a4f2c", HR4D = "#6e3519", SWT = "#8e4a63", SWTD = "#6f3349", TR = "#7d8a55", TRD = "#626e40", SNK = "#f4efe0";
function mama4(x, y, s, t, o) {
  o = o || {}; var g = "", b = Math.sin(t * 2.2) * 1.5, pat = o.pat ? -Math.abs(Math.sin(t * 6)) * 12 : 0, sit = o.lap || o.prone, dy = sit ? 90 : 0;
  if (sit) {
    g += R(-90, -170, 130, 18, WOOD, 2.2, 3) + R(-90, -440, 18, 290, WOOD, 2.2, 3) + R(-84, -152, 12, 152, WOOD, 2) + R(22, -152, 12, 152, WOOD, 2);
    g += limb3([[-30, -186], [86, -176], [90, -14]], TRD, 38) + shape("M70 -14 C68 -2 104 0 110 -8 L100 -14 Z", SNK, false, 2);
    g += limb3([[-20, -180], [96, -170], [102, -14]], TR, 40) + shape("M82 -14 C80 -2 118 0 122 -8 L112 -14 Z", SNK, false, 2);
  } else if (o.walk != null) {
    [[-Math.sin(o.walk) * 46, TRD, -10], [Math.sin(o.walk) * 46, TR, 8]].forEach(function (q) { var a = q[0], z = q[2]; g += shape("M" + (z - 22) + " -250 L" + (z + 22) + " -250 L" + f(z + a + 17) + " -14 L" + f(z + a - 17) + " -14 Z", q[1], true, 2.4) + shape("M" + f(z + a - 19) + " -14 C" + f(z + a - 21) + " -2 " + f(z + a + 20) + " 0 " + f(z + a + 25) + " -8 L" + f(z + a + 17) + " -14 Z", SNK, false, 2); });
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
    if (o.hand) {
      var hx = o.hand[0], hy = o.hand[1], ax = hx - 14, ay = hy + 392, dd = Math.max(1, Math.hypot(ax, ay)), L1 = Math.max(82, dd / 2 + 1), of = Math.sqrt(L1 * L1 - dd * dd / 4), e1 = [14 + ax / 2 - ay / dd * of, -392 + ay / 2 + ax / dd * of], e2 = [14 + ax / 2 + ay / dd * of, -392 + ay / 2 - ax / dd * of];
      front = limb3([[14, -392], e1[1] > e2[1] ? e1 : e2, [hx, hy]], SWT, 22) + circle(hx, hy, 11, SKINB, false, 2);
    } else front = limb3([[14, -392], [22, -312], [34, -236]], SWT, 22) + circle(36, -230, 11, SKINB, false, 2);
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
// ══ رسومات «حاجة في مناخير الطفل»: قطاع راس الطفل، الوش من قدام، الملقاط، البطارية، وش الأم من الجنب ══
var BEADC = "#2f7fd6", MUCP = "#e39a90", AIRF = "#fdf3e2", CURL = "#4a2c1c", GRNSH = "#4f9a6a", COIN = "#cfd3d6";
function bead(x, y, r, rot) { return G(x, y, r / 15, circle(0, 0, 15, BEADC, false, 2.6) + E(0, 0, 4.4, 4.4, "#1d4f8a", 1.4) + '<path d="M-9 -4 Q-7 -10 -1 -11" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>', rot || 0); }
function tweez(x, y, s, rot, open) { var a = open == null ? 8 : open, arm = function (z) { return '<path d="M0 ' + f(z * a * 0.5) + ' C60 ' + f(z * (a + 4)) + ' 110 ' + f(z * 16) + ' 190 0"'; }; var o = arm(-1) + ' stroke="' + INK + '" stroke-width="15" fill="none" stroke-linecap="round"/>' + arm(1) + ' stroke="' + INK + '" stroke-width="15" fill="none" stroke-linecap="round"/>' + arm(-1) + ' stroke="#b9c3c9" stroke-width="10" fill="none" stroke-linecap="round"/>' + arm(1) + ' stroke="#dbe2e6" stroke-width="10" fill="none" stroke-linecap="round"/>'; return G(x, y, s, o + E(192, 0, 14, 9, "#8f9aa1", 2.4), rot); }
function swab(x, y, s, rot) { return G(x, y, s, R(14, -4, 180, 8, "#a9cfe6", 2.2, 4) + E(6, 0, 22, 11, "#fffdf6", 2.6) + E(200, 0, 20, 10, "#fffdf6", 2.4), rot); }
function fing(x, y, s, rot) { return G(x, y, s, shape("M2 -10 C-10 -8 -10 12 4 13 L120 22 L250 34 L250 -34 L120 -18 Z", SKINB, false, 2.8) + shape("M4 -8 C-4 -6 -4 6 6 8 L24 6 C28 0 28 -4 24 -8 Z", "#f9ddc9", false, 1.6) + P_("M66 -12 q6 12 0 26 M72 -12 q6 12 0 26", INK, 1.6), rot); }
function coin(x, y, s, side) { return G(x, y, s, side ? R(-9, -22, 18, 44, COIN, 2.6, 4) + line(3, -20, 3, 20, INK, 2) : circle(0, 0, 40, COIN, false, 3.4) + circle(0, 0, 31, "#e6e9ea", false, 1.8) + '<path d="M-24 -16 Q-16 -28 0 -29" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>' + T("+", 0, 14, 42, INK, 900)); }
function flame(x, y, s, t) { var w = Math.sin(t * 13 + x) * 4; return G(x, y, s, shape("M0 0 C-26 -6 -26 -34 " + f(-8 + w) + " -54 C-6 -40 4 -40 " + f(6 + w) + " -66 C30 -40 28 -4 0 0 Z", "#ef7a2a", false, 2.2) + shape("M0 -3 C-12 -8 -10 -22 0 -34 C12 -20 12 -8 0 -3 Z", "#ffd36a", false, 0)); }

// ── قطاع راس الطفل من الجنب، الوش يمين ──
// مسار الهوا في الأنف: 0 فتحة المناخير، ~0.5 آخر الأنف، 1 الزور
var NP = [[218, 48], [196, 30], [150, 22], [90, 24], [30, 26], [-14, 46], [-28, 100], [-30, 180], [-28, 262]];
var MP = [[232, 98], [170, 95], [90, 97], [30, 106], [-6, 134], [-28, 190], [-28, 262]];
var KPATH = [[236, 98], [170, 95], [90, 97], [30, 106], [-6, 130], [-30, 104], [-26, 58], [20, 27], [90, 24], [150, 22], [196, 30], [218, 48], [262, 86]];
var TRP = [[-28, 262], [-4, 300], [12, 350], [18, 430], [20, 520]], ESP = [[-40, 262], [-48, 340], [-48, 520]];
function kOut(m) { return "M-84 520 C-84 400 -104 300 -170 210 C-256 110 -264 -110 -150 -222 C-60 -302 92 -298 160 -222 C200 -176 208 -120 202 -76 C200 -54 202 -40 208 -28 C218 -8 238 12 243 28 C246 42 234 52 216 52 C207 52 204 56 205 62 C208 72 222 76 224 88 C224 94 218 98 208 99 C216 " + f(100 + m) + " 222 " + f(112 + m) + " 214 " + f(126 + m) + " C204 " + f(134 + m) + " 200 " + f(142 + m) + " 202 " + f(154 + m) + " C202 " + f(186 + m * 0.8) + " 176 " + f(214 + m * 0.6) + " 140 " + f(222 + m * 0.5) + " C112 230 88 240 80 270 C74 330 80 420 84 520 Z"; }
function hairK(sec) { var s = "", i, P = [[162, -210], [122, -248], [70, -274], [14, -284], [-42, -276], [-96, -256], [-146, -218], [-186, -170], [-212, -114], [-226, -56], [-226, 4], [-212, 60]]; for (i = P.length - 1; i >= 0; i--) s += circle(P[i][0], P[i][1], 42, CURL, false, 2.6); if (!sec) { P = [[132, -200], [80, -224], [24, -230], [-34, -222], [-86, -196], [-128, -156], [-158, -106], [-172, -52], [-172, 4], [-164, 54]]; P.forEach(function (q) { s += circle(q[0], q[1], 42, "#5a3826", false, 2.4) + '<path d="M' + (q[0] - 16) + ' ' + q[1] + ' q16 -24 30 0 q-10 16 -20 4" stroke="' + CURL + '" stroke-width="3" fill="none"/>'; }); s += [[-110, -40], [-104, -96], [-70, -140], [-20, -168], [36, -176]].map(function (q) { return circle(q[0], q[1], 44, "#5a3826", false, 0); }).join(""); } return s; }
function shirtK() { var d = "M-84 420 C-170 450 -300 480 -330 900 L330 900 C310 500 170 446 84 420 C40 470 -40 470 -84 420 Z"; return shape(d, GRNSH, true, 3) + clipD(d, [500, 570, 640, 710, 780].map(function (y) { return line(-400, y, 400, y, "#f4efe0", 20); }).join("")) + shape(d, "none", false, 3); }
// o: m (فتحة البق 0..1)، bead (مكانها على NP، null = مفيش)، air: "nose"|"mouth"|"kiss"|"suck"، airK، throat (0..1 أحمر)، bat، burn (0..1)، brain
function kidSec(x, y, s, t, o) {
  o = o || {}; var m = 22 * (o.m || 0), g = "", K = o.airK == null ? 1 : o.airK, O = kOut(m);
  g += hairK(1) + shape(O, "#f3cdb0", false, 3) + '<path d="' + O + '" fill="url(#hatch)" opacity=".25"/>';
  // الجمجمة والمخ
  var B = "M170 -96 C166 -200 70 -258 -30 -250 C-156 -240 -220 -140 -206 -14 C-198 54 -158 92 -112 80 C-74 68 -66 18 -14 -22 C46 -62 130 -52 170 -96 Z";
  g += '<path d="' + B + '" fill="none" stroke="' + INK + '" stroke-width="22"/><path d="' + B + '" fill="' + BONEX + '" stroke="' + BONEX + '" stroke-width="16"/>' + shape(B, "#efc2b8", false, 2.2);
  g += P_("M-150 -130 q16 -20 34 -4 q18 14 34 -6 M-60 -190 q20 -16 38 2 q16 14 34 -4 M40 -176 q20 -12 36 6 q12 12 28 2 M-170 -40 q20 -16 38 0 q14 14 30 -2 M-80 -100 q20 -18 40 0 q18 14 36 -4 q14 -10 30 2 M60 -110 q18 -12 34 2", "#c5877b", 3.4);
  // العين من ورا القطاع
  g += '<path d="M172 -62 q14 -12 28 -2 q-12 14 -28 2 Z" fill="#fff" stroke="' + INK + '" stroke-width="2"/>' + circle(190, -61, 5, "#3a2a20", false, 0) + P_("M164 -92 q20 -12 36 -2", CURL, 7);
  // فقرات الرقبة
  for (var v = 0; v < 9; v++) g += R(-128 + Math.min(v, 5) * 3, 96 + v * 46, 46, 36, BONEX, 2.2, 8);
  // جدار الأنف والزور
  g += shape("M234 40 C224 4 200 -26 178 -46 C120 -62 40 -56 -2 -34 C-50 -12 -66 22 -66 62 L-68 268 L8 268 L4 122 C4 100 10 84 26 74 L204 62 C226 62 240 54 234 40 Z", MUCP, true, 2.4);
  g += P_("M160 -26 C110 -40 60 -34 30 -20 M140 -8 C100 -16 70 -14 46 -4", "#c9746a", 6);
  // المريء والقصبة
  g += tube(ESP, 22, "#cf8f82") + tube(TRP, 34, o.throat ? mix("#fdf3e2", "#ff9a86", clamp(o.throat)) : AIRF);
  for (v = 0; v < 7; v++) { var q = along(TRP, 0.25 + v * 0.12); g += P_("M" + f(q[0] - 15) + " " + f(q[1]) + " q15 7 30 0", "#c9b08a", 4.4); }
  // اللسان والفك
  var T0 = m * 0.75;
  g += shape("M198 " + f(120 + m) + " C160 " + f(106 + T0) + " 70 " + f(106 + T0) + " 26 126 C6 152 2 200 10 240 L74 236 C140 " + f(222 + T0) + " 190 " + f(180 + T0) + " 198 " + f(120 + m) + " Z", "#d97f7c", true, 2.4);
  g += shape("M188 " + f(140 + m) + " C194 " + f(176 + T0) + " 176 " + f(200 + T0) + " 140 " + f(208 + T0) + " L120 " + f(196 + T0) + " C156 " + f(186 + T0) + " 168 " + f(166 + m) + " 168 " + f(142 + m) + " Z", BONEX, true, 2);
  g += tube([[o.m ? 214 : 198, 98]].concat(MP.slice(1, 5)), o.m ? 8 + 18 * o.m : 5, AIRF);
  // سقف الحنك
  g += shape("M202 60 L30 72 C8 78 0 98 -6 124 C2 130 12 106 30 90 L200 80 Z", BONEX, true, 2.4) + R(190, 78, 11, 17, "#fff", 1.8, 3) + R(188, 106 + m, 11, 18, "#fff", 1.8, 3);
  // الممر
  g += tube(NP, 31, AIRF) + shape("M4 236 C-12 226 -18 240 -8 258 L8 268 Z", "#efb9a8", false, 2);
  if (o.throat) g += glowC(-22, 210, 130 + 10 * Math.sin(t * 9), "gR", o.throat);
  // الهوا
  var an = function (P, n, sp, col, a, b) { var r = ""; for (var i = 0; i < n; i++) { var p = wrap(t * sp + i / n, 0, 1), k = lerp(a == null ? 0 : a, b == null ? 1 : b, p), A = along(P, clamp(k)), B2 = along(P, clamp(k + 0.012)), h = Math.atan2(B2[1] - A[1], B2[0] - A[0]) * 57.3; r += op(K * Math.min(1, Math.sin(p * 3.14) * 2.4), G(A[0], A[1], 1, '<path d="M-14 0 H4 M-3 -8 L7 0 L-3 8" stroke="' + col + '" stroke-width="5.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>', h)); } return r; };
  if (o.air === "nose") g += an(NP, 8, 0.28, BLUE); if (o.air === "suck") g += an([[300, 90]].concat(NP), 10, 0.75, ORANGE);
  if (o.air === "mouth") g += an([[310, 100]].concat(MP), 9, 0.3, GRN); if (o.air === "kiss") g += an(KPATH, 13, 0.5, BLUE);
  if (o.burn) { var bq = along(NP, 0.2); g += glowC(bq[0], bq[1], 40 + 70 * o.burn + 6 * Math.sin(t * 8), "gR", 1) + op(o.burn, [[-34, 22], [-12, 34], [22, 32], [38, 8], [-30, -14], [8, -18]].map(function (z, i) { return circle(bq[0] + z[0], bq[1] + z[1] - 2, 5 + 3 * hash(i), "#5a1d18", false, 0); }).join("")); }
  if (o.bat) { var b2 = along(NP, 0.2); g += G(b2[0], b2[1] + 1, 1, R(-22, -11, 44, 22, COIN, 2.8, 5) + line(-20, 3, 20, 3, INK, 2), -4); }
  if (o.bead != null) { var P = o.bead <= 1 ? along(NP, clamp(o.bead)) : along(TRP, clamp(o.bead - 1) * 0.5); if (o.bead < 0) P = [lerp(218, 330, -o.bead), lerp(48, 170, -o.bead * -o.bead)]; g += bead(P[0], P[1], 17, o.bead * 900); }
  return G(x, y, s, g + shirtK());
}
function secPt(x, y, s, p) { var q = along(NP, p); return [x + q[0] * s, y + q[1] * s]; }
// راس الطفل من بره (نفس الخطوط)
function kidPro(x, y, s, t, o) {
  o = o || {}; var m = 22 * (o.m || 0), O = kOut(m), g = shape(O, SKINB, false, 3) + hairK(0);
  g += shape("M-70 -22 C-46 -44 -14 -30 -18 4 C-22 34 -44 46 -58 32 C-72 18 -84 -6 -70 -22 Z", SKINB, false, 2.8) + P_("M-54 -12 q20 -8 20 12 q-2 14 -14 18", INK, 2.2);
  g += o.shut ? P_("M150 -56 q18 12 40 -2", INK, 5) : '<path d="M146 -56 Q168 -84 196 -60 Q172 -38 146 -56 Z" fill="#fff" stroke="' + INK + '" stroke-width="2.6"/>' + circle(180, -60, 11, "#3a2a20", false, 0) + circle(184, -64, 3.4, "#fff", false, 0);
  g += P_("M140 -102 Q168 -120 194 -104", CURL, 9) + '<ellipse cx="130" cy="28" rx="34" ry="26" fill="#f0917a" opacity=".4"/>' + P_("M196 48 q10 -10 22 0", INK, 3);
  g += m > 6 ? E(206, 100 + m / 2, 16, m * 0.6, "#8a3b3b", 2) : P_("M178 100 Q194 104 210 98", "#9a4a40", 4);
  return G(x, y, s, g + shirtK());
}
// وش الأم من الجنب (بتبص شمال)، والنقطة (0,0) عند شفايفها
function momP(x, y, s, t, o) {
  o = o || {}; var S = "M40 -330 C-60 -320 -92 -250 -84 -176 C-82 -156 -92 -138 -106 -112 C-114 -96 -128 -82 -126 -72 C-122 -60 -104 -60 -92 -58 C-88 -50 -92 -44 -98 -38 C-112 -30 -118 -18 -106 -8 C-120 2 -118 18 -102 24 C-96 34 -102 46 -98 62 C-90 90 -50 98 -10 92 C6 130 4 200 -20 260 L190 260 L190 -200 Z";
  var g = shape("M70 -372 C220 -384 316 -260 306 -110 C330 -50 300 0 316 60 C326 120 280 176 210 170 C150 190 90 160 80 110 C60 40 60 -20 40 -100 Z", HR4, false, 3);
  g += shape(S, SKINB, false, 3) + shape("M-90 460 C-80 300 -40 250 30 236 L200 236 C300 260 420 330 440 460 Z", SWT, true, 3) + shape("M-24 224 C30 254 130 256 206 226 L214 296 C140 330 30 326 -32 292 Z", SWTD, true, 3);
  g += shape("M-88 -200 C-110 -330 -10 -392 90 -372 C220 -350 270 -230 256 -110 C280 -50 246 0 262 60 C268 130 220 164 160 150 C120 140 122 90 136 50 C112 20 100 -20 96 -60 C92 -160 40 -230 -10 -262 C-40 -250 -72 -230 -88 -200 Z", HR4, false, 3);
  g += P_("M20 -330 C130 -290 170 -190 176 -110 q24 50 -4 100 q-14 50 8 100 M70 -350 C180 -300 206 -200 212 -110 q22 50 -2 100 q-10 50 6 90 M-40 -300 C-10 -330 30 -340 60 -336", HR4D, 4) + '<circle cx="84" cy="34" r="22" fill="none" stroke="' + INK + '" stroke-width="9"/><circle cx="84" cy="34" r="22" fill="none" stroke="#d8b04a" stroke-width="5"/>';
  g += '<path d="M-80 -152 Q-54 -178 -26 -152 Q-52 -134 -80 -152 Z" fill="#fff" stroke="' + INK + '" stroke-width="2.6"/>' + circle(-62, -152, 10, "#3a2a20", false, 0) + P_("M-82 -190 q24 -16 54 -4", HR4D, 7) + '<ellipse cx="-34" cy="-10" rx="42" ry="40" fill="#f0917a" opacity=".45"/>' + P_("M4 -48 Q26 -8 0 34", INK, 3.4);
  g += shape("M-90 -38 C-110 -30 -120 -18 -106 -8 C-120 4 -116 18 -98 22 C-84 12 -76 0 -70 -8 C-76 -18 -82 -32 -90 -38 Z", "#c4535a", false, 2.2);
  return G(x, y, s, G(108, 8, 1, g), o.rot || 0);
}

// ── وش الطفل من قدام ──
// o: mood (smile|worry|cry|calm|blow|hard|shy)، bead (0 ظاهرة قدام الفتحة..1 جوه، null مفيش)، drip (0..1)، look [x,y]، pale، old (طفل أكبر)، win (0..1 عدسة أشعة على الفتحة)
// الفتحتين: (-19, 34) اللي فيها الخرزة، و(19, 34) السليمة
function kidF(x, y, s, t, o) {
  o = o || {}; var md = o.mood || "calm", sk = o.pale ? "#e6d5cc" : SKINB, col = o.old ? "#c9582f" : GRNSH, h = o.old ? "#2f2a26" : CURL, h2 = o.old ? "#463d36" : "#5a3826", g = "", i, q = md === "cry" ? Math.sin(t * 26) * 2 : 0;
  var sh = "M-52 190 C-120 214 -240 226 -262 470 L262 470 C240 226 120 214 52 190 Z";
  g += shape(sh, col, true, 3) + (o.old ? T("7", 0, 380, 96, "#f8f2e4", 900) : clipD(sh, [270, 330, 390, 450].map(function (Y) { return line(-280, Y, 280, Y, "#f4efe0", 16); }).join("")) + shape(sh, "none", false, 3)) + R(-40, 140, 80, 70, sk, 2.8, 16);
  var H = "";
  if (!o.old) for (i = 0; i < 13; i++) { var a = Math.PI * (0.96 + i * 1.08 / 12); H += circle(Math.cos(a) * 158, -30 + Math.sin(a) * 158, 46, h, false, 2.6); }
  H += E(-158, 14, 26, 36, sk, 2.8) + E(158, 14, 26, 36, sk, 2.8) + P_("M-166 4 q14 8 4 24 M166 4 q-14 8 -4 24", INK, 2.2);
  H += shape("M0 -176 C104 -176 160 -108 158 -6 C156 96 92 176 0 178 C-92 176 -156 96 -158 -6 C-160 -108 -104 -176 0 -176 Z", sk, false, 3);
  if (o.old) H += shape("M-166 -10 C-190 -150 -90 -224 10 -216 C120 -214 190 -130 166 -10 C150 -50 146 -84 128 -108 C70 -88 -10 -92 -60 -122 C-96 -106 -140 -70 -166 -10 Z", h, false, 3) + P_("M-120 -140 q60 -50 130 -46 M-40 -196 q70 -6 120 40", h2, 4);
  else [[-112, -122], [-66, -150], [-18, -160], [32, -158], [78, -142], [118, -112]].forEach(function (c, j) { H += circle(c[0], c[1], 36, h2, false, 2.4) + '<path d="M' + (c[0] - 14) + ' ' + (c[1] + 2) + ' q14 -22 28 0 q-10 14 -18 4" stroke="' + h + '" stroke-width="3" fill="none"/>'; });
  H += '<ellipse cx="-92" cy="60" rx="32" ry="23" fill="#f0917a" opacity="' + (o.pale ? 0.12 : 0.45) + '"/><ellipse cx="92" cy="60" rx="32" ry="23" fill="#f0917a" opacity="' + (o.pale ? 0.12 : 0.45) + '"/>';
  var L_ = o.look || [Math.sin(t * 1.1) * 4, 0], bl = wrap(t, 0, 2.7) < 0.12, wor = md === "worry" || md === "cry" || md === "hard";
  [-1, 1].forEach(function (z) {
    if (bl || md === "cry" || md === "blow") H += P_("M" + (z * 64 - 24) + " -20 q24 " + (md === "cry" ? -20 : 16) + " 48 0", INK, 5);
    else H += E(z * 64, -22, 27, 31, "#fff", 2.8) + circle(z * 64 + L_[0] * 1.6, -20 + L_[1] * 1.6, 16, "#3a2a20", false, 0) + circle(z * 64 + L_[0] * 1.6 + 5, -26 + L_[1] * 1.6, 5, "#fff", false, 0);
    H += wor ? P_("M" + z * 36 + " -78 Q" + z * 62 + " -78 " + z * 92 + " -58", h, 8) : P_("M" + z * 38 + " -66 Q" + z * 64 + " -84 " + z * 92 + " -66", h, 8);
  });
  // الأنف
  H += P_("M-10 -14 Q-20 10 -34 20 Q-46 36 -28 44 M10 -14 Q20 10 34 20 Q46 36 28 44 M-9 46 Q0 52 9 46", INK, 3) + E(-19, 35, 12, 10, "#7a3a33", 2.2) + (o.block ? P_("M12 36 q8 5 16 0", INK, 3) : E(19, 35, 12, 10, "#7a3a33", 2.2));
  if (o.bead != null) { var b = o.bead; if (b > 0.5) H += clipD("M-31 35 A12 10 0 1 0 -7 35 A12 10 0 1 0 -31 35 Z", bead(-19, 36 - (b - 0.5) * 10, 11, 0)); else H += bead(-19, 38 - b * 6, 13, 0); }
  if (o.drip) { var dl = 18 + 46 * o.drip + 5 * Math.sin(t * 2.4); H += '<path d="M-30 34 C-32 ' + f(40 + dl * 0.6) + ' -30 ' + f(40 + dl) + ' -20 ' + f(42 + dl) + ' C-10 ' + f(40 + dl) + ' -10 ' + f(40 + dl * 0.6) + ' -8 34 Z" fill="#b9bf4a" stroke="' + INK + '" stroke-width="2.4"/>'; }
  if (md === "smile") H += shape("M-44 86 Q0 104 44 86 Q32 132 0 132 Q-32 132 -44 86 Z", "#8a3b3b", false, 2.8) + shape("M-34 90 Q0 104 34 90 L30 99 Q0 110 -30 99 Z", "#fff", false, 0);
  else if (md === "cry") H += shape("M-44 128 Q-40 84 0 82 Q40 84 44 128 Q0 112 -44 128 Z", "#8a3b3b", false, 2.8) + [0, 1, 2].map(function (j) { var p = wrap(t * 1.1 + j / 3, 0, 1); return op(1 - p, dropS(-78, -2 + p * 130, 0.5, "#bfe0ef") + dropS(78, 10 + p * 130, 0.5, "#bfe0ef")); }).join("");
  else if (md === "worry") H += P_("M-28 112 Q0 92 28 112", INK, 5);
  else if (md === "hard") H += E(0, 106, 24, 20 + 7 * Math.sin(t * 9), "#8a3b3b", 2.8);
  else if (md === "open") H += E(0, 104, 22, 16 + 5 * Math.sin(t * 3), "#8a3b3b", 2.8);
  else if (md === "blow") H += P_("M-26 102 Q0 96 26 102", INK, 5.4);
  else if (md === "shy") H += P_("M-22 104 Q4 116 26 98", INK, 5); else H += P_("M-28 98 Q0 114 28 98", INK, 5);
  if (o.win > 0) { var wr = 74 * pop(o.win); H += '<circle cx="-19" cy="24" r="' + f(wr) + '" fill="#f7d9d0" stroke="' + INK + '" stroke-width="4"/>' + clipD("M" + f(-19 - wr) + " 24 a" + f(wr) + " " + f(wr) + " 0 1 0 " + f(2 * wr) + " 0 a" + f(wr) + " " + f(wr) + " 0 1 0 " + f(-2 * wr) + " 0 Z", shape("M-62 110 C-60 40 -52 0 -36 -70 L4 -70 C8 0 14 40 18 110 Z", MUCP, true, 2.4) + shape("M-40 110 C-40 50 -36 10 -26 -70 L-8 -70 C-4 10 0 50 0 110 Z", "#b9bf4a", false, 2) + glowC(-19, 6, 60, "gR", 0.9) + bead(-19, 6, 22, 0)) + '<circle cx="-19" cy="24" r="' + f(wr) + '" fill="none" stroke="' + INK + '" stroke-width="7"/>' + line(-19 - wr * 0.72, 24 + wr * 0.72, -19 - wr * 1.6, 24 + wr * 1.6, INK, 17) + line(-19 - wr * 0.76, 24 + wr * 0.76, -19 - wr * 1.56, 24 + wr * 1.56, "#b98a54", 10); }
  return G(x + q, y, s, g + G(0, 0, 1, H, (o.tilt || 0)));
}
// مكان نقطة من وش الطفل على الشاشة
function kf(x, y, s, p) { return [x + p[0] * s, y + p[1] * s]; }
// صورة الحاجز من قدام: فتحتين وبينهم حيطة. h الخرم 0..1
function septum(t, h) {
  var g = shape("M-150 130 C-150 0 -110 -130 0 -140 C110 -130 150 0 150 130 Z", "#f3cdb0", true, 3) + shape("M-122 118 C-122 20 -86 -96 -16 -104 L-16 118 Z", "#7a3a33", false, 2.6) + shape("M122 118 C122 20 86 -96 16 -104 L16 118 Z", "#7a3a33", false, 2.6);
  g += R(-16, -106, 32, 226, MUCP, 2.6) + glowC(-6, 10, 70 + 6 * Math.sin(t * 8), "gR", 0.6 + 0.4 * h);
  if (h > 0) g += '<path d="M-17 ' + f(10 - 42 * h) + ' Q0 ' + f(10 - 26 * h) + ' 17 ' + f(10 - 36 * h) + ' L17 ' + f(10 + 34 * h) + ' Q0 ' + f(10 + 24 * h) + ' -17 ' + f(10 + 42 * h) + ' Z" fill="#7a3a33"/>' + P_("M-17 " + f(10 - 42 * h) + " Q0 " + f(10 - 26 * h) + " 17 " + f(10 - 36 * h) + " M17 " + f(10 + 34 * h) + " Q0 " + f(10 + 24 * h) + " -17 " + f(10 + 42 * h), "#3a120e", 6);
  return g + coin(-44, 10, 1.25, 1);
}
function clinic(t, plain) {
  var s = glowDefs() + '<rect x="-700" y="-700" width="2040" height="2500" fill="#dfeae6"/><rect x="-700" y="560" width="2040" height="380" fill="#c3d8d2"/>' + line(-700, 560, 1340, 560, INK, 3) + R(-700, FYT, 2040, 900, "#d9cdb2", 3) + '<rect x="-700" y="' + FYT + '" width="2040" height="900" fill="url(#hatch)" opacity=".4"/>';
  if (!plain) s += R(40, 210, 150, 200, "#f8f2e4", 3, 6) + G(118, 316, 0.27, kOutArt()) + R(450, 220, 150, 120, "#f8f2e4", 3, 6) + T("أنف", 525, 272, 38, BLUE, 900) + T("وأذن", 525, 320, 38, BLUE, 900);
  return s;
}
function kOutArt() { return clipD("M-280 -330 H270 V340 H-280 Z", shape(kOut(0), "#f3cdb0", false, 8) + P_("M218 48 C180 10 60 10 -20 46 L-28 300", ORANGE, 22)); }
function doc(x, y, s, t, P, o) { return person(x, y, s, P, Object.assign({ who: "fikri", coat: 1 }, o || {})); }
function phoneN(x, y, s, t, k) { return G(x, y, s, R(-86, -160, 172, 320, "#23262b", 3.4, 26) + R(-74, -138, 148, 276, "#f8f2e4", 2, 12) + T("إسعاف", 0, -84, 38, INK, 900) + T("١٢٣", 0, 10, 80, RED, 900) + circle(0, 84, 36, "#3aa45a", false, 3) + G(0, 84, 1, '<path d="M-16 -12 C-18 6 -4 18 14 16 L16 6 L6 2 L1 6 C-4 4 -7 0 -8 -4 L-4 -9 L-8 -18 Z" fill="#fff"/>', Math.sin(t * 30) * 10), Math.sin(t * 30) * 2 * k); }
function noX(x, y, r, k) { k = pop(k); return k <= 0 ? "" : G(x, y, k, '<circle r="' + r + '" fill="none" stroke="' + RED + '" stroke-width="13"/>' + line(-r * 0.7, -r * 0.7, r * 0.7, r * 0.7, RED, 13)); }
// ══ رسومات «ابنك بلع بطارية» ══
var ROMP = "#e0a63c", ROMPD = "#b98226", CURL = "#4b2f20", CURLL = "#6b4630", SOFC = "#6d8f8a", SOFD = "#4f706c";
// بطارية زرار نايمة على الأرض (منظور من فوق شوية)
function batt(x, y, s, t, glow) {
  var g = "";
  if (glow > 0) { g += '<defs><radialGradient id="gB"><stop offset="0" stop-color="#eaffff" stop-opacity=".95"/><stop offset=".35" stop-color="#7fd4ff" stop-opacity=".6"/><stop offset="1" stop-color="#3fa0f0" stop-opacity="0"/></radialGradient></defs>'; var p = 1 + 0.07 * Math.sin(t * 5); g += '<ellipse cx="0" cy="12" rx="' + f(200 * p) + '" ry="' + f(78 * p) + '" fill="url(#gB)" opacity="' + f(glow * .85) + '"/>'; }
  g += '<ellipse cx="4" cy="34" rx="66" ry="17" fill="' + INK + '" opacity=".35"/>';
  g += shape("M-60 0 V22 A60 24 0 0 0 60 22 V0 Z", "#9aa3a8", true, 3) + '<path d="M-40 19 V38 M-46 17 V35" stroke="#fff" stroke-width="4" opacity=".8"/>';
  g += E(0, 0, 60, 24, "#d3d9dc", 3) + E(0, 0, 47, 18, "#eef2f3", 2) + '<path d="M-34 -5 Q-20 -14 2 -14" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M-13 0 H13 M0 -7 V7" stroke="' + INK + '" stroke-width="4.5" stroke-linecap="round"/>';
  if (glow > 0) { g += '<ellipse cx="0" cy="-4" rx="78" ry="46" fill="url(#gB)" opacity="' + f(glow * (.45 + .15 * Math.sin(t * 7))) + '"/>'; for (var i = 0; i < 4; i++) { var a = (t * .5 + i / 4) % 1; g += op(glow * Math.sin(a * Math.PI), sparkle ? '<path d="M0 -11 L3 -3 L11 0 L3 3 L0 11 L-3 3 L-11 0 L-3 -3 Z" fill="#fff" stroke="#3f7fb0" stroke-width="1.4" transform="translate(' + f(-66 + i * 44) + ' ' + f(-24 - a * 60) + ')"/>' : ""); } }
  return G(x, y, s, g);
}
// كف طفل مفرود على الأرض أو ممدود
function babyPalm(x, y, s, rot, col) {
  var g = ""; [[34, -15, -16], [42, -2, -4], [42, 12, 8], [33, 24, 22]].forEach(function (q) { g += '<g transform="translate(' + q[0] + ' ' + q[1] + ') rotate(' + q[2] + ')">' + R(-20, -8, 38, 16, col || SKINB, 2.6, 8) + '</g>'; });
  g += '<path d="M8 -22 C16 -40 32 -42 34 -32 C34 -24 24 -20 20 -12 Z" fill="' + (col || SKINB) + '" stroke="' + INK + '" stroke-width="2.6"/>';
  g += '<path d="M-20 -18 C-4 -28 26 -26 32 -12 C38 6 34 28 20 32 C2 36 -18 28 -22 16 Z" fill="' + (col || SKINB) + '" stroke="' + INK + '" stroke-width="2.6"/><path d="M27 -13 V28" stroke="' + (col || SKINB) + '" stroke-width="9"/>';
  return G(x, y, s, g, rot);
}
function sleeve(S, W, w1, w2, col) { var A = Math.atan2(W[1] - S[1], W[0] - S[0]), a = A * 180 / Math.PI, nx = -Math.sin(A), ny = Math.cos(A), P = function (p, w) { return f(p[0] + nx * w) + " " + f(p[1] + ny * w); };
  var d = "M" + P(W, w2 / 2) + " L" + P(S, w1 / 2) + " A" + w1 / 2 + " " + w1 / 2 + " 0 0 1 " + P(S, -w1 / 2) + " L" + P(W, -w2 / 2) + " Z"; return shape(d, col, true, 3) + G(W[0], W[1], 1, R(-14, -w2 / 2 - 3, 18, w2 + 6, BONE, 2.6, 7), a); }
// وش طفل كبير مدوّر، شعر ناعم وخصلة فوق. o: look [x,y], blink, open (0..1), lift حواجب، rot
var HRB = "#7a4a2b", HRBL = "#9c6a44";
function babyBig(x, y, s, t, o) {
  var g = "", l = o.look || [0, 0], bl = o.blink || 0, m = o.open || 0;
  // الودن لازقة في الراس على مستوى العين
  g += E(-119, 22, 21, 29, SKINB, 3) + '<path d="M-126 10 C-138 14 -136 34 -124 36" stroke="#b5765a" stroke-width="3" fill="none" stroke-linecap="round"/>';
  var H = "M-120 -14 C-120 -92 -66 -136 6 -136 C78 -136 124 -90 124 -18 C126 6 134 26 128 50 C120 92 66 116 8 116 C-54 116 -112 92 -122 48 C-126 24 -120 6 -120 -14 Z";
  g += shape(H, SKINB, false, 3.2) + '<path d="M-122 48 C-112 92 -54 116 8 116 C40 116 72 109 96 94 C30 104 -70 90 -122 48 Z" fill="#e3a282" opacity=".45"/>';
  g += '<ellipse cx="-50" cy="50" rx="27" ry="18" fill="#ef7f6c" opacity=".42"/><ellipse cx="103" cy="48" rx="19" ry="17" fill="#ef7f6c" opacity=".42"/>';
  [[-10, 8, 22, 26], [74, 8, 19, 25]].forEach(function (e, i) {
    if (bl > .5) g += '<path d="M' + (e[0] - e[2]) + ' ' + (e[1] + 4) + ' q' + e[2] + ' 13 ' + e[2] * 2 + ' 0" stroke="' + INK + '" stroke-width="4.5" fill="none" stroke-linecap="round"/>';
    else g += E(e[0], e[1], e[2], e[3], "#fff", 2.6) + circle(e[0] + 2 + l[0], e[1] + 3 + l[1], 16, "#4a2c1a", false, 0) + circle(e[0] + 8 + l[0], e[1] - 4 + l[1], 5.6, "#fff", false, 0) + circle(e[0] - 4 + l[0], e[1] + 10 + l[1], 2.8, "#bfe6ff", false, 0) + '<path d="M' + (e[0] - e[2] - 2) + ' ' + (e[1] - 8) + ' Q' + e[0] + ' ' + (e[1] - e[3] - 12) + ' ' + (e[0] + e[2] + 2) + ' ' + (e[1] - 8) + '" stroke="' + INK + '" stroke-width="4" fill="none" stroke-linecap="round"/>';
    g += '<path d="M' + (e[0] - 15) + ' ' + (e[1] - 40 - (o.lift || 0)) + (o.sad ? (i ? ' q15 1 30 13' : ' m0 11 q15 -11 30 -13') : ' q15 -9 30 0') + '" stroke="' + HRBL + '" stroke-width="5" fill="none" stroke-linecap="round"/>';
  });
  g += '<path d="M28 42 q9 9 18 0" stroke="#a9614a" stroke-width="3.6" fill="none" stroke-linecap="round"/>';
  g += o.sad ? '<path d="M18 78 Q37 58 58 77" stroke="' + INK + '" stroke-width="4.4" fill="none" stroke-linecap="round"/>' : m > .1 ? '<path d="M18 66 Q37 60 56 66 C58 ' + f(70 + 26 * m) + ' 16 ' + f(70 + 26 * m) + ' 18 66 Z" fill="#8a3a34" stroke="' + INK + '" stroke-width="2.8"/>' + (m > .5 ? '<path d="M28 82 q9 -6 18 0" stroke="#ea8f88" stroke-width="6" stroke-linecap="round" fill="none"/>' + R(33, 63.5, 9, 7, "#fff", 1.2, 2) : "") : '<path d="M14 64 Q36 82 60 63" stroke="' + INK + '" stroke-width="3.6" fill="none" stroke-linecap="round"/>';
  if (o.drool) { var dl = 34 + 10 * Math.sin(t * 3); g += '<path d="M44 80 C44 ' + f(90 + dl * .5) + ' 40 ' + f(88 + dl) + ' 48 ' + f(92 + dl) + ' C57 ' + f(88 + dl) + ' 53 ' + f(90 + dl * .5) + ' 53 78 Z" fill="#bfe0ef" stroke="' + INK + '" stroke-width="2.4"/>'; }
  // شعر ناعم خفيف
  g += shape("M-121 2 C-136 -92 -70 -152 8 -152 C82 -152 130 -104 125 -26 C116 -50 104 -66 88 -76 C80 -62 62 -56 46 -58 C52 -66 54 -74 52 -82 C28 -58 -20 -48 -62 -56 C-84 -46 -100 -26 -104 4 C-110 8 -118 8 -121 2 Z", HRB, false, 3);
  g += '<path d="M-96 -56 C-78 -100 -36 -128 12 -132 M-62 -72 C-34 -96 0 -106 34 -108 M66 -126 C90 -114 104 -96 110 -74" stroke="' + HRBL + '" stroke-width="4" fill="none" stroke-linecap="round"/>';
  g += '<path d="M2 -148 C-16 -186 30 -196 32 -170 C32 -156 14 -158 18 -170" stroke="' + INK + '" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M2 -146 C-16 -186 30 -196 32 -170 C32 -156 14 -158 18 -170" stroke="' + HRB + '" stroke-width="8" fill="none" stroke-linecap="round"/>';
  return G(x, y, s, g, o.rot);
}
// رجل طفل: من الحوض للركبة للكاحل، والقدم بطنها باين
function babyLeg(H, K, A, col, rot, t) {
  var d = smooth([H, K, A]), g = '<path d="' + d + '" stroke="' + INK + '" stroke-width="82" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="' + d + '" stroke="' + col + '" stroke-width="76" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
  var ft = shape("M-26 34 C-34 8 -32 -26 -22 -40 C-8 -52 20 -50 28 -36 C34 -18 26 10 24 32 C18 52 -18 52 -26 34 Z", SKINB, false, 3) + '<path d="M-14 -18 q14 -9 28 0" stroke="#d98d72" stroke-width="3" fill="none" stroke-linecap="round"/>';
  [[-22, -46, 8], [-9, -52, 8], [4, -53, 8.5], [20, -49, 11]].forEach(function (c) { ft += circle(c[0], c[1], c[2], SKINB, false, 2.8); });
  return g + G(A[0], A[1], .92, ft, rot + Math.sin(t * 3 + H[0]) * 5);
}

// الطفل قاعد. الصفر عند الأرض تحت الحوض. o: handF/handN (مكان الكف)، sad/open/look/blink/drool، bat (بطارية بتنبض في صدره)
function babySit(x, y, s, t, o) {
  o = o || {}; var br = Math.sin(t * 2.2) * 2, g = "", hf = o.handF || [160, -100], hn = o.handN || [-110, -20], q = o.shake ? 6 * Math.sin(t * 38) * o.shake : 0;
  if (!o.noSh) g += '<ellipse cx="0" cy="40" rx="220" ry="34" fill="' + INK + '" opacity=".22"/>';
  g += babyLeg([20, -24], [102, -48], [162, -22], ROMPD, 16, t);
  g += shape("M-106 -248 C-150 -180 -166 -60 -144 8 C-100 44 40 46 86 2 C110 -60 100 -180 62 -248 C20 -270 -60 -270 -106 -248 Z", ROMP, true, 3.2);
  [-180, -120, -60].forEach(function (yy) { g += circle(6, yy, 7, BONE, false, 2.4); });
  if (o.bat) g += glowC(-30, -150, 90 + 10 * Math.sin(t * 6), "gR", .9) + op(.95, coin(-30, -150, .62 + .03 * Math.sin(t * 6)));
  g += babyLeg([-78, 2], [6, 14], [80, 52], ROMP, 24, t);
  g += babyPalm(hn[0], hn[1] + 36, .95, o.rn == null ? 84 : o.rn) + sleeve([-86, -204 + br], hn, 74, 52, ROMP);
  g += babyBig(6 + q, -370 + br, 1.12, t, Object.assign({ rot: 3 + Math.sin(t * 1.7) * 1.5 }, o));
  g += babyPalm(hf[0] + 14, hf[1] + 6, 1, o.rf || 4) + sleeve([42, -210 + br], hf, 74, 50, ROMP);
  return G(x, y, s, g);
}
// الأم شايلة الطفل
function momHold(x, y, s, t, o) {
  var b = o.walk != null ? -Math.abs(Math.sin(o.walk)) * 8 : 0;
  return G(x, y + b, s, mama4(0, 0, 1, t, Object.assign({ stand: 1 }, o)) + babySit(84, -262, .4, t, { noSh: 1, sad: o.bsad, handN: [-60, -120], handF: [120, -170] }) + limb3([[14, -392], [22, -300], [110, -262]], SWT, 24) + circle(116, -262, 12, SKINB, false, 2));
}
// ══ طفل من قدام جسمه شفاف: المريء والمعدة. الصفر نص الصدر. o: food/bat (مكان على المريء 0..1)، red ══
var ESX = "#e58f86", ESD = "#b85a54";
function busEso(p) { return p < .85 ? [0, lerp(-216, 118, p / .85)] : [lerp(0, 60, (p - .85) / .15), lerp(118, 176, (p - .85) / .15)]; }
function babyBust(x, y, s, t, o) {
  o = o || {}; var g = "", B = "M-52 -236 C-60 -190 -160 -186 -186 -120 C-206 -40 -214 90 -206 200 L-150 210 C-150 120 -142 40 -132 -16 C-128 90 -146 220 -132 420 L132 420 C146 220 128 90 132 -16 C142 40 150 120 150 210 L206 200 C214 90 206 -40 186 -120 C160 -186 60 -190 52 -236 Z";
  g += shape(B, "#f4cdb6", true, 3.2);
  g += '<g opacity=".8">' + shape("M-34 -150 C-90 -150 -122 -70 -118 60 C-100 84 -50 70 -34 40 Z", "#f0b3a8", true, 2.2) + shape("M34 -150 C90 -150 122 -70 118 60 C100 84 60 70 34 30 Z", "#f0b3a8", true, 2.2) + '</g>';
  for (var i = 0; i < 5; i++) g += '<path d="M-116 ' + (-96 + i * 36) + ' Q0 ' + (-140 + i * 36) + ' 116 ' + (-96 + i * 36) + '" stroke="#fff8ea" stroke-width="9" fill="none" opacity=".6" stroke-linecap="round"/>';
  var bp = o.bat != null ? busEso(o.bat) : null, bu = bp && o.bat < .85 ? bp[1] : null, W = function (yy) { var w = 21; if (bu != null) w += 15 * Math.exp(-Math.pow((yy - bu) / 34, 2)); return w; }, L_ = [], R_ = [];
  for (var yy = -240; yy <= 142; yy += 12) { L_.push([-W(yy), yy]); R_.unshift([W(yy), yy]); }
  g += '<path d="' + smooth(L_) + ' L' + smooth(R_).slice(1) + ' Z" fill="' + ESX + '" stroke="' + INK + '" stroke-width="3"/><path d="M-9 -230 V126" stroke="#f6c4bc" stroke-width="7" stroke-linecap="round"/>';
  g += shape("M-22 118 C-22 160 10 150 30 130 C70 96 128 130 124 196 C118 262 40 286 -20 262 C-44 252 -42 232 -22 236 C20 240 12 190 -4 176 C-20 160 -22 140 -22 118 Z", "#e9a39a", true, 3);
  if (o.food != null) { var q = busEso(o.food); g += circle(q[0], q[1], 17, "#c98a3a", true, 2.6) + circle(q[0] - 5, q[1] - 5, 4, "#f0c878", false, 0); }
  if (bp) g += glowC(bp[0], bp[1], 110 + 8 * Math.sin(t * 6), "gR", o.red || 0) + coin(bp[0], bp[1], .82);
  return G(x, y, s, g + babyBig(-4, -336, 1.05, t, Object.assign({ look: [2, 6] }, o)));
}
// ══ قطاع مكبّر في المريء والبطارية واقفة. o: by، cur (كهربا)، cau (كاوية)، burn (حرق)، honey، nobat ══
function tubeSec(t, o) {
  o = o || {}; var g = "", by = o.by == null ? 540 : o.by, bu = o.burn || 0, L_ = [], R_ = [], w;
  for (var y = -140; y <= 1240; y += 28) { w = 88 + 34 * Math.exp(-Math.pow((y - by) / 118, 2)) + 5 * Math.sin(y / 34 + t * 1.4); L_.push([320 - w, y]); R_.push([320 + w, y]); }
  g += '<rect x="-600" y="-600" width="1840" height="2300" fill="#7a2f33"/>';
  [[L_, -1], [R_, 1]].forEach(function (q) {
    var e = q[0], z = q[1], X = 320 + z * 900, d = smooth(e);
    g += '<path d="' + d + ' L' + X + ' 1240 L' + X + ' -140 Z" fill="#eda79c" stroke="' + INK + '" stroke-width="4"/>';
    g += '<path d="' + smooth(e.map(function (p) { return [p[0] + z * 62, p[1]]; })) + ' L' + X + ' 1240 L' + X + ' -140 Z" fill="#d67f76" stroke="#a9524c" stroke-width="3"/><path d="' + smooth(e.map(function (p) { return [p[0] + z * 142, p[1]]; })) + ' L' + X + ' 1240 L' + X + ' -140 Z" fill="#b95d58" stroke="#8c3f3c" stroke-width="3"/><path d="' + d + ' L' + X + ' 1240 L' + X + ' -140 Z" fill="url(#hatch)" opacity=".35"/>';
    g += '<path d="' + smooth(e.map(function (p) { return [p[0] + z * 9, p[1]]; })) + '" stroke="#fbd9d0" stroke-width="7" fill="none" opacity=".9"/>';
    for (var i = 0; i < 9; i++) g += E(320 + z * (180 + (i % 3) * 8), 20 + i * 126, 12, 7, "#f6c4bc", 1.4);
    if (bu > 0) { var r = bu; g += glowC(320 + z * 170, by, 210 * r + 20, "gR", .8 * r) + '<path d="M' + (320 + z * 116) + ' ' + f(by - 120 * r) + ' C' + f(320 + z * (130 + 90 * r)) + ' ' + f(by - 90 * r) + ' ' + f(320 + z * (124 + 130 * r)) + ' ' + f(by + 10) + ' ' + f(320 + z * (140 + 70 * r)) + ' ' + f(by + 84 * r) + ' L' + (320 + z * 116) + ' ' + f(by + 124 * r) + ' Z" fill="#4a1a17" stroke="#f08a2a" stroke-width="5"/>'; for (i = 0; i < 3; i++) { var p = wrap(t * .6 + i / 3, 0, 1); g += op(r * .8 * Math.sin(p * 3.14), P_("M" + f(320 + z * (150 + i * 22)) + " " + f(by - 100 - p * 120) + " q14 -18 0 -36 q-14 -18 0 -36", "#f4efe0", 6)); } }
  });
  // لعاب
  for (var j = 0; j < 7; j++) { var pp = wrap(t * .12 + j / 7, 0, 1), sd = j % 2 ? 1 : -1; g += op(.75, dropS(320 + sd * 62, -40 + pp * 420 + (j % 3) * 20, .42, "#cfe8f2")); }
  if (o.honey > 0) g += '<path d="' + "M" + (320 - 118) + " " + f(by) + " C" + 188 + " " + f(by - 170 * o.honey) + " 270 " + f(by - 176) + " 320 " + f(by - 182 * o.honey) + " C370 " + f(by - 176) + " 452 " + f(by - 170 * o.honey) + " 438 " + f(by) + " C450 " + f(by + 150 * o.honey) + " 380 " + f(by + 160 + 12 * Math.sin(t * 2)) + " 320 " + f(by + 168 * o.honey) + " C260 " + f(by + 160) + " 190 " + f(by + 150 * o.honey) + ' 202 ' + f(by) + ' Z" fill="#eda521" stroke="' + INK + '" stroke-width="3.4" opacity="' + f(o.honey) + '"/>';
  if (!o.nobat) g += coin(320, by, 2.85);
  if (o.honey > 0) g += '<circle cx="320" cy="' + f(by) + '" r="116" fill="#f2b431" opacity="' + f(.5 * o.honey) + '"/>' + op(o.honey, P_("M236 " + f(by - 86) + " q34 -46 84 -46", "#fff3c4", 11));
  if (o.cur > 0) [-1, 1].forEach(function (z) { for (var i = 0; i < 4; i++) { var a = 30 + i * 30, ph = Math.sin(t * 22 + i * 2) * 9, x0 = 320 + z * 112, d = "M" + x0 + " " + f(by - a * .7) + " l" + f(z * (26 + i * 13)) + " " + f(-14 + ph) + " l" + f(z * 8) + " " + f(a * .5) + " l" + f(z * (18 + i * 4)) + " " + f(a * .25 - ph) + " l" + f(-z * 20) + " " + f(a * .5 + ph) + " L" + x0 + " " + f(by + a * .7); g += op(o.cur, P_(d, INK, 10) + P_(d, i % 2 ? "#ffe35a" : "#fff7b0", 5.6)); } });
  if (o.cau > 0) for (j = 0; j < 18; j++) { var a = j * 2.399, z = j % 2 ? 1 : -1, rr = 6 + (j % 4) * 3; g += op(clamp(o.cau * 18 - j), circle(320 + z * (124 + (j * 37 % 46) + 5 * Math.sin(t * 4 + j)), by - 110 + (j * 53 % 220) + 6 * Math.cos(t * 3 + j), rr * 1.3, "#9ccf3a", false, 2.6) + circle(320 + z * (124 + (j * 37 % 46)) - 3, by - 113 + (j * 53 % 220), 3, "#f2ffd0", false, 0)); }
  return glowDefs() + g;
}
// ريموت: من قدام أو من ورا. o.back، open 0..1 (الغطا اتشال)، empty، screw (لفة المسمار)، tape 0..1
function remote(x, y, s, rot, o) {
  o = o || {}; var g = R(-92, -266, 192, 540, INK, 0, 34) + R(-96, -272, 192, 540, "#3a3f47", 3.6, 34);
  if (!o.back) { g += circle(0, -212, 22, RED, false, 2.6); for (var i = 0; i < 12; i++) g += circle(-50 + (i % 3) * 50, -140 + Math.floor(i / 3) * 50, 16, "#8b929a", false, 2.2); g += circle(0, 130, 52, "#23262b", false, 2.6) + circle(0, 130, 20, "#8b929a", false, 2.2); }
  else {
    for (i = 0; i < 4; i++) g += line(-50, -220 + i * 16, 50, -220 + i * 16, "#23262b", 5);
    g += R(-66, -60, 132, 210, "#1d2024", 3, 14) + circle(0, 40, 50, "#4a5058", false, 2.6) + P_("M-30 40 h60 M0 12 v56", "#c9a23a", 5); if (!o.empty) g += coin(0, 40, 1.1);
    var k = o.open == null ? 1 : o.open; g += op(1 - k * .0, G(k * 170, k * 90, 1, R(-70, -64, 140, 218, "#59616b", 3.2, 14) + P_("M-22 -24 h44 M-14 -10 h28", "#23262b", 5) + (o.screw != null ? G(0, 116, 1, circle(0, 0, 18, "#cfd3d6", false, 2.8) + line(-10, 0, 10, 0, INK, 4.4) + line(0, -10, 0, 10, INK, 4.4), o.screw) : ""), k * 34));
    if (o.tape > 0) g += '<g opacity=".93">' + R(-112, 8, 224 * clamp(o.tape), 62, "#f2dfa0", 3, 3) + '</g>';
  }
  return G(x, y, s, g, rot);
}
function spoon(x, y, s, rot, hon, t) { return G(x, y, s, R(30, -9, 190, 18, "#c9d0d4", 2.8, 9) + E(0, 0, 46, 28, "#dbe2e6", 3) + (hon ? E(0, -5, 36, 19, "#eda521", 2.2) + P_("M-18 -10 q12 -8 26 -5", "#fff3c4", 5) + '<path d="M-30 12 q-4 ' + f(24 + 8 * Math.sin(t * 3)) + ' 5 ' + f(24 + 8 * Math.sin(t * 3)) + ' q9 0 5 -20 Z" fill="#eda521" stroke="' + INK + '" stroke-width="2"/>' : ""), rot); }
function honeyJar(x, y, s, t) { return G(x, y, s, shape("M-96 -110 C-124 -80 -124 90 -92 120 H92 C124 90 124 -80 96 -110 Z", "#eda521", true, 3.6) + R(-104, -150, 208, 46, "#b9743a", 3.4, 10) + R(-78, -52, 156, 100, "#f8f2e4", 2.8, 8) + T("عسل", 0, 18, 60, "#b06a12", 900) + P_("M-92 -76 q-10 60 2 120", "#ffe9a8", 9)); }
function warnDrop(col) { return shape("M0 -64 C26 -22 42 2 42 24 A42 42 0 0 1 -42 24 C-42 2 -26 -22 0 -64 Z", col, false, 3.4) + P_("M-20 20 a20 20 0 0 0 14 22", "#fff", 5); }
function disc(r, fill, inner) { return circle(6, 8, r, INK, false, 0) + circle(0, 0, r, fill || "#f8f2e4", false, 3.8) + inner; }
// أشعة صدر: قرص فاتح، dbl = حلقة تانية جوه الحرف
function xray(x, y, w, h, t, dbl, k) {
  var g = R(-w / 2, -h / 2, w, h, "#10181f", 3.6, 10) + '<ellipse cx="' + f(-w * .22) + '" cy="10" rx="' + f(w * .17) + '" ry="' + f(h * .34) + '" fill="#050a0e" opacity=".8"/><ellipse cx="' + f(w * .22) + '" cy="10" rx="' + f(w * .17) + '" ry="' + f(h * .34) + '" fill="#050a0e" opacity=".8"/>';
  for (var i = 0; i < 6; i++) { var y0 = -h * .34 + i * h * .125; g += P_("M" + f(-w * .42) + " " + f(y0 + 26) + " Q" + f(-w * .3) + " " + f(y0 - 14) + " -12 " + f(y0) + " M" + f(w * .42) + " " + f(y0 + 26) + " Q" + f(w * .3) + " " + f(y0 - 14) + " 12 " + f(y0), "#7d95a3", 6, ' opacity=".55"') + '<rect x="-13" y="' + f(y0 - 4) + '" width="26" height="' + f(h * .1) + '" rx="5" fill="#8ea6b3" opacity=".55"/>'; }
  g += '<circle cy="-6" r="42" fill="#f4fbff"/>' + (dbl ? '<circle cy="-6" r="33" fill="none" stroke="#3f5663" stroke-width="4.5"/>' + op(k, '<circle cy="-6" r="' + f(58 + 4 * Math.sin(t * 6)) + '" fill="none" stroke="#ff6a3a" stroke-width="7"/>') : "");
  return G(x, y, 1, g);
}
// ابنك بلع بطارية: مشهد لكل سطر. العالم 640×1045، ونص الكاميرا (320, 522)
function f2(n) { return n.toFixed(2); }
// 0: الطفل قاعد جنب الكنبة، الدنيا بتضلم، والبطارية بتلمع قدامه وهو بيمد إيده
shot(0, camMove([330, 560, 1.0], [345, 600, 1.16]), function (u, d, t) {
  var k = ease(u / 1.3), r = nk(u, 0, "معدن", .9), re = ease(r), BX = 480, BY = 870, s = paper();
  // الحيطة والشباك
  s += R(-300, -300, 1240, 900, "#dcc9a2", 0) + '<rect x="-300" y="-300" width="1240" height="900" fill="url(#hatch)" opacity=".25"/>';
  s += R(34, 60, 190, 270, "#f7e3a6", 4) + line(129, 60, 129, 330, INK, 4) + line(34, 190, 224, 190, INK, 4) + shape("M14 44 H66 C70 160 56 250 22 350 H6 Z", "#c9785a", true, 3) + shape("M244 44 H192 C188 160 202 250 236 350 H252 Z", "#c9785a", true, 3) + line(-4, 44, 262, 44, INK, 7);
  s += R(-300, 575, 1240, 22, "#c2a878", 2.6);
  // الأرضية والسجادة
  s += R(-300, 597, 1240, 700, "#b98a5a", 3); [660, 745, 850, 980].forEach(function (y, i) { s += line(-300, y, 940, y, "#8d6540", 2.4) + line(60 + i * 170, y, 40 + i * 180, y + 90, "#8d6540", 2.4); });
  s += shape("M-60 720 L640 700 L800 1010 L-200 1040 Z", "#b9c4b0", true, 3) + '<path d="M-38 742 L624 722 L752 988 L-160 1016 Z" fill="none" stroke="#c4532c" stroke-width="6" stroke-dasharray="26 16"/>';
  // الكنبة
  s += shape("M330 640 L760 700 L760 790 L330 690 Z", "#2c2521", false, 2) + R(362, 640, 26, 74, "#7b5232", 3) + R(586, 690, 30, 88, "#7b5232", 3);
  s += shape("M318 330 C318 296 350 286 384 286 L760 236 V520 L320 520 Z", SOFC, true, 3.4) + shape("M300 452 C300 420 330 412 360 414 L760 420 V560 L300 536 Z", "#86a8a2", true, 3.4) + shape("M300 532 L760 556 V716 L300 654 Z", SOFD, true, 3.4) + line(520, 422, 520, 546, INK, 3) + shape("M560 420 L604 300 L716 330 L690 424 Z", "#e2b23c", true, 3);
  // نور الشباك على الأرض
  s += op(.55 * (1 - k), '<path d="M40 760 L330 740 L450 940 L90 980 Z" fill="#ffe9a0"/>');
  // الطفل قاعد على السجادة، وإيده بتتمد للبطارية
  var br = Math.sin(t * 2.2) * 2, ln = 14 * re, SF = [232 + ln, 650 + br], SN = [104 + ln, 656 + br], fl = Math.sin(t * 9) * 3 * re;
  s += '<ellipse cx="190" cy="900" rx="230" ry="36" fill="' + INK + '" opacity=".22"/>';
  s += babyLeg([210, 836], [292, 812], [352, 838], ROMPD, 16, t);
  s += batt(BX, BY, 1.05, t, k);
  s += shape("M" + f(84 + ln) + " 612 C40 680 24 800 46 868 C90 904 230 906 276 862 C300 800 290 680 " + f(252 + ln) + " 612 C210 590 130 590 " + f(84 + ln) + " 612 Z", ROMP, true, 3.2);
  [680, 740, 800].forEach(function (y, i) { s += circle(196 + ln * (1 - i * .4), y, 7, BONE, false, 2.4); });
  s += babyLeg([112, 862], [196, 874], [270, 912], ROMP, 24, t);
  // الإيد الساندة، والإيد اللي بتتمد
  s += babyPalm(58, 868, .95, 84) + sleeve(SN, [58, 832], 74, 52, ROMP);
  var HW = [lerp(326, 388, re), lerp(706, 806 + fl, re)];
  s += babyPalm(HW[0] + 14, HW[1] + 12, 1, lerp(4, 34, re)) + sleeve(SF, HW, 74, 50, ROMP);
  // الضلمة، ومركزها نور البطارية
  s += '<defs><radialGradient id="nt" gradientUnits="userSpaceOnUse" cx="' + BX + '" cy="' + (BY - 40) + '" r="760"><stop offset="0" stop-color="#ffffff"/><stop offset=".2" stop-color="#d3ecff"/><stop offset=".5" stop-color="#7d9cc6"/><stop offset="1" stop-color="#30446c"/></radialGradient></defs><rect x="-600" y="-600" width="1840" height="2400" fill="url(#nt)" opacity="' + f(k * .96) + '" style="mix-blend-mode:multiply"/>';
  s += '<g style="filter:brightness(' + f2(1 - .2 * k) + ') saturate(' + f2(1 - .15 * k) + ')">' + babyBig(196 + ln * 1.6, 490 + br + 8 * re, 1.12, t, { look: [5, 7], blink: (u > .75 && u < .9) ? 1 : 0, open: ease(r * 1.4), lift: 8 * re, rot: 3 + 4 * re + Math.sin(t * 1.7) * 1.2 }) + "</g>";
  s += op(k * .5, glowC(BX, BY - 30, 210, "gB", 1));
  return s + qMark(520, 190, nk(u, 0, "تعملي"), t, 1.2);
});

// 1: البطارية شبه الزرار، وفين بنلاقيها
shot(1, camPush(320, 522, 1.0, 1.05), function (u, d, t) {
  var b = nk(u, 1, "الزرار،"), s = xpaper("#cfe0e8"), it = [["الريموت", 120, 760], ["والميزان", 320, 800], ["ولعب", 520, 760]], w = Math.cos(t * 1.6);
  s += glowC(320, 330, 300, "gG", .0) + '<circle cx="320" cy="330" r="230" fill="url(#glowW)"/>' + G(lerp(320, 210, ease(b)), 330 + 8 * Math.sin(t * 3), 1, '<g transform="scale(' + f2(lerp(1, .74 + .26 * Math.abs(w), .7)) + ' 1)">' + coin(0, 0, lerp(3.3, 2.5, ease(b))) + '</g>');
  s += pbub(460, 330, b, G(0, 0, 1, circle(5, 7, 96, INK, false, 0) + circle(0, 0, 96, "#d8605a", true, 3.6) + circle(0, 0, 74, "#e88078", false, 2.6) + [[-20, -20], [20, -20], [-20, 20], [20, 20]].map(function (q) { return circle(q[0], q[1], 10, "#5a201c", false, 2.4); }).join("") + P_("M-20 -20 L20 20 M20 -20 L-20 20", "#f8f2e4", 5), 10 * Math.sin(t * 2))) + (b > 0 ? T("=", 338, 354, 70, INK, 900) : "");
  s += pbub(120, 750, nk(u, 1, "الريموت"), card(-88, -160, 176, 320) + remote(0, -4, .5, 6)) ;
  s += pbub(320, 750, nk(u, 1, "والميزان"), card(-92, -160, 184, 320) + R(-72, -40, 144, 130, "#dfe9ee", 3, 14) + shape("M-80 -56 H80 L66 -34 H-66 Z", "#9fb6c0", true, 3) + digital(0, 30, .84, "2.4") + circle(-18, -78, 22, "#d8605a", true, 2.6) + circle(20, -76, 20, "#d8605a", true, 2.6));
  s += pbub(520, 750, nk(u, 1, "ولعب"), card(-88, -160, 176, 320) + G(0, 14 - 6 * Math.abs(Math.sin(t * 6)), 1, R(-46, -34, 92, 92, "#6aa35a", 3, 12) + R(-38, -100, 76, 60, "#e2b23c", 3, 12) + circle(-15, -72, 9, Math.sin(t * 9) > 0 ? "#ff5a3a" : "#fff", false, 2.4) + circle(15, -72, 9, Math.sin(t * 9) > 0 ? "#fff" : "#ff5a3a", false, 2.4) + line(0, -100, 0, -122, INK, 4) + circle(0, -126, 7, RED, false, 2) + R(-40, 58, 26, 26, "#4a4f57", 2.6, 4) + R(14, 58, 26, 26, "#4a4f57", 2.6, 4) + R(-66, -22, 20, 54, "#e2b23c", 2.6, 8) + R(46, -22, 20, 54, "#e2b23c", 2.6, 8)));
  return s;
});
// 2: بريئة، وبعدين بتحرق في ساعتين
shot(2, camMove([320, 522, 1.0], [320, 510, 1.06]), function (u, d, t) {
  var b = cue(2, "تحرق"), k = ease((u - b + .1) / .4), h = nk(u, 2, "ساعتين"), s = xpaper(k > .5 ? "#f0907c" : "#cfe0b8");
  s += op(1 - k, G(320, 520 + 10 * Math.sin(t * 4), 1, coin(0, 0, 4).replace(/<text[\s\S]*?<\/text>/, "") + P_("M-70 -20 q20 -26 40 0 M30 -20 q20 -26 40 0", INK, 9) + P_("M-50 30 Q0 84 50 30", INK, 9) + '<circle cx="-86" cy="18" r="20" fill="#ee8f7a" opacity=".6"/><circle cx="86" cy="18" r="20" fill="#ee8f7a" opacity=".6"/>') + sparkle(320, 520, t, 1, 7, 230));
  if (k > 0) { var fl = busEso(.42), X = 238, Y = 660; s += op(k, babyBust(X, Y, 1.12, t, { bat: .42, red: 1, sad: 1 }) + flame(X - 34, Y + fl[1] * 1.12 - 30, .8, t) + flame(X, Y + fl[1] * 1.12 - 40, 1.05, t + 1) + flame(X + 34, Y + fl[1] * 1.12 - 30, .8, t + 2) + coin(X, Y + fl[1] * 1.12, .92)); }
  return s + pbub(510, 190, h, disc(92, "#f8f2e4", wallClock(0, 0, 80, t, 9))) + tag("ساعتين بس!", 480, 540, h - .3, RED, 38);
});
// 3: ازاي؟
shot(3, camMove([320, 540, 1.0], [330, 500, 1.1]), function (u, d, t) {
  var s = lounge(t, { nosofa: 1 }) + mama4(210, FYT + 20, 1.36, t, { stand: 1, worry: 1, hand: [112, -430] }), k = nk(u, 3, "حتة");
  s += coin(210 + 118 * 1.36, FYT + 20 - 448 * 1.36, .5) + trailDots(385, 290, 425, 270, (u - .1) / .3) + pbub(500, 250, k, disc(112, "#f8f2e4", coin(0, 0, 2) ));
  s += pbub(500, 470, nk(u, 3, "سخنة"), G(0, 0, 1, card(-108, -96, 216, 192) + thermo(-50, 34, .5, .18, t, BLUE) + T("مش", 38, -10, 40, BLUE, 900) + T("سخنة", 38, 38, 40, BLUE, 900)));
  return s + qMark(96, 130, nk(u, 3, "إزاي"), t, 1) + qMark(520, 690, nk(u, 3, "كل"), t + 1, .9);
});
// 4–5: نفس الطفل الشفاف
shot(4, camMove([320, 500, 1.0], [320, 600, 1.16]), function (u, d, t) {
  var w = nk(u, 4, "ضيق."), p = wrap(u / 1.7, 0, 1), s = xpaper("#f3dcc0") + babyBust(320, 620, 1.14, t, { food: p, open: p < .15 ? 1 : .0 });
  s += lb(330, 540, 520, 420, "المريء", RED, ease(nk(u, 4, "المريء", .7)), 38) + lb(400, 830, 520, 930, "المعدة", OLIVE, ease(nk(u, 4, "للمعدة،", .7)), 36);
  if (w > 0) s += arrow(210, 660, 288, 660, ORANGE, 9, ease(w)) + arrow(430, 660, 352, 660, ORANGE, 9, ease(w)) + tag("ضيق", 150, 730, w, ORANGE, 42);
  return s;
});
shot(5, camMove([320, 560, 1.1], [320, 570, 1.24]), function (u, d, t) {
  var a = cue(5, "تقف"), l = nk(u, 5, "وتلزق"), p = lerp(0, .42, ease(u / (a + .2))), s = xpaper("#f3c8b0") + babyBust(320, 620, 1.14, t, { bat: p, red: ease((u - a) / .4), lift: 6, open: u < .4 ? 1 : 0, sad: u > a });
  if (l > 0) { var y = 620 + busEso(.42)[1] * 1.14; s += [-1, 1].map(function (z) { return arrow(320 + z * 150, y, 320 + z * 52, y, RED, 10, ease(l)); }).join("") + tag("لزقت!", 320, y + 130, l, RED, 36); }
  return s;
});
// 6–8: نفس القطاع المكبّر
shot(6, camMove([320, 540, 1.2], [320, 540, 1.0]), function (u, d, t) {
  var c = nk(u, 6, "الكهربا"), s = tubeSec(t, { cur: ease(c), burn: .12 * ease(c) });
  return s + lb(212, 420, 150, 220, "جدار مبلول", BLUE, c > 0 ? 0 : ease(nk(u, 6, "المبلول،")), 36) + (c > 0 ? tag("كهربا!", 320, 230, c, ORANGE, 48) : "");
});
shot(7, camMove([320, 540, 1.0], [320, 540, 1.1]), function (u, d, t) {
  var c = clamp((u - cue(7, "بتكوّن")) / 1), z = nk(u, 7, "مسلّك"), s = tubeSec(t, { cur: 1 - .5 * c, cau: c, burn: .15 + .15 * c });
  s += lb(452, 480, 470, 250, "مادة كاوية", "#4f7d12", ease(nk(u, 7, "مادة")), 38);
  return s + pbub(186, 836, z, disc(128, "#f8f2e4", R(-52, -62, 104, 156, "#d8605a", 3.4, 14) + R(-26, -106, 52, 46, "#3a4148", 3.2, 6) + R(-42, -30, 84, 84, "#f8f2e4", 2.4, 6) + T("مسلّك", 0, 2, 28, INK, 900) + G(0, 32, .36, warnSign(0, 0, 1, t))));
});
shot(8, camMove([320, 540, 1.1], [320, 540, 1.0]), function (u, d, t) {
  var b = ease(u / 2.2), s = tubeSec(t, { cur: .5, cau: 1, burn: .3 + .7 * b }), y = 540;
  s += tag("بيتحرق!", 320, 150, nk(u, 8, "بيتحرق،"), RED, 50);
  s += pbub(140, 880, nk(u, 8, "سليمة،"), disc(108, "#f8f2e4", coin(0, -22, 1.3) + T("سليمة", 0, 74, 38, GRN, 900)));
  return s + pbub(500, 880, nk(u, 8, "قديمة"), disc(108, "#f8f2e4", coin(0, -22, 1.3).replace(/#e6e9ea|#cfd3d6/g, "#b09a78") + P_("M-30 -46 l14 16 l-10 12 M22 6 l-12 -12", INK, 3.4) + T("قديمة", 0, 74, 38, "#8a6a3a", 900)));
});
// 9: بيلعب عادي والبطارية جواه
function nursery(t) { return lounge(t, { nosofa: 1 }) + shape("M-60 880 L700 870 L800 1100 L-160 1110 Z", "#b9c4b0", true, 3); }
shot(9, camMove([320, 560, 1.0], [310, 600, 1.12]), function (u, d, t) {
  var k = ease(nk(u, 9, "ما")), h = 26 * Math.abs(Math.sin(t * 5)), s = nursery(t);
  s += babySit(230, 920, 1.05, t, { bat: 1, handF: [190, -90 - h], open: .4 + .6 * Math.abs(Math.sin(t * 2)), blink: Math.sin(t * 1.3) > .96 ? 1 : 0, look: [5, 6] });
  s += R(420, 900, 92, 86, "#6aa35a", 3.2, 8) + T("ب", 466, 962, 56, "#fff", 900) + R(520, 904, 86, 82, "#d8605a", 3.2, 8) + T("ا", 563, 964, 56, "#fff", 900) + G(470, 856 - h, 1, R(-42, -42, 84, 84, "#46698a", 3.2, 8) + T("ت", 0, 20, 54, "#fff", 900), 6 * Math.sin(t * 5));
  return s + tag("مش بيشتكي!", 440, 270, k, ORANGE, 42) + lb(198, 762, 480, 620, "لسه جواه", RED, ease(nk(u, 9, "يشتكيش", .8)), 36);
});
// 10: ريالة، كحة، رفض أكل، وفاكراه برد
shot(10, camMove([320, 560, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var r = nk(u, 10, "يريّل"), c = nk(u, 10, "ويكح"), e = nk(u, 10, "ويرفض"), z = nk(u, 10, "فتفتكريه"), co = c > 0 && e <= 0, pu = ease(e), s = nursery(t);
  s += R(420, 838, 260, 24, WOOD, 3.2, 5) + R(560, 862, 24, 180, WOOD, 3) + G(500 + 46 * pu, 836, 1, E(0, -6, 76, 20, "#f8f2e4", 3) + shape("M-50 -12 C-40 -54 40 -54 50 -12 Z", "#e2b23c", true, 3) + circle(-12, -36, 9, "#6aa35a", false, 2) + circle(16, -32, 8, "#d8605a", false, 2), 8 * pu);
  s += babySit(230, 920, 1.05, t, { sad: !co, open: co ? .6 + .4 * Math.sin(t * 20) : 0, shake: co ? 1 : e > 0 && z <= 0 ? .8 : 0, drool: r > 0, bat: 1, handF: [lerp(130, 206, pu), lerp(-90, -120, pu)], rf: lerp(20, -10, pu) });
  if (co) for (var i = 0; i < 4; i++) { var p = wrap(t * 1.8 + i / 4, 0, 1); s += op(1 - p, P_("M" + f(350 + p * 90) + " " + f(600 + (i - 1.5) * 26 * (1 + p)) + " l34 " + f((i - 1.5) * 8), BLUE, 7)); }
  s += tag("ريالة", 510, 130, r, BLUE, 38) + tag("كحة", 520, 215, c, BLUE, 38) + tag("رافض الأكل", 480, 302, e, ORANGE, 36);
  if (z > 0) s += pbub(180, 190, z, G(0, 0, 1, cloud(0, 0, 1.4, thermo(-38, 30, .34, .7, t, RED) + T("دور", 22, -8, 34, INK, 900) + T("برد؟", 22, 28, 34, INK, 900), 1))) + noX(180, 190, 92, (u - cue(10, "برد.") - .05) / .3);
  return s;
});
// 11: لقت الريموت فاضي
shot(11, camMove([320, 540, 1.0], [320, 540, 1.06]), function (u, d, t) {
  var g = nk(u, 11, "اتحركي"), k = ease(g), s = lounge(t, { nosofa: 1 }), sh = nk(u, 11, "شك");
  if (k < 1) s += op(1 - k, mama4(170, FYT + 20, 1.22, t, { stand: 1, worry: 1, hand: [90, -330] }) + pbub(424, 540, (u - .05) / .3, disc(176, "#f3e2b8", remote(-40, 14, .55, -8, { back: 1, open: 1, empty: 1 }))) + (sh > 0 ? G(440, 250, 1, cloud(0, 0, 1.2, coin(-24, 4, .8) + T("؟", 40, 24, 66, ORANGE, 900), sh)) : ""));
  if (k > 0) { var w = lerp(60, 250, ease((u - cue(11, "اتحركي")) / 2)); s += op(k, momHold(w, FYT + 20, 1.2, t, { worry: 1, walk: t * 10, bsad: 0 }) + [0, 1, 2, 3].map(function (i) { return line(w - 190 - 16 * i, 470 + i * 100, w - 110 - 16 * i, 470 + i * 100, BLUE, 7); }).join("")); }
  return s + pbub(480, 160, nk(u, 11, "فورًا"), G(0, 0, 1 + .04 * Math.sin(t * 12), disc(108, RED, T("فورًا!", 0, 20, 58, "#fff", 900)))) + (nk(u, 11, "تستنيش") > 0 ? tag("ما تستنيش!", 450, 322, nk(u, 11, "تستنيش"), ORANGE, 38) : "");
});
// 12: الطوارئ، أو الإسعاف
shot(12, camPush(320, 540, 1.0, 1.04), function (u, d, t) {
  var a = cue(12, "أو") - .1, k = ease((u - a) / .35), w = lerp(-60, 170, clamp(u / a)), s = floorBg(t, "#d9cdb2") + glowDefs() + R(340, 300, 420, FY - 300, "#f8f2e4", 3.4, 6) + R(320, 266, 460, 44, "#c9d6d2", 3) + R(364, 350, 256, 92, RED, 3, 10) + T("طوارئ", 492, 414, 66, "#fff", 900) + R(410, 510, 180, FY - 510, "#9fc0cc", 3) + line(500, 510, 500, FY, INK, 3) + G(560, 214, 1, R(-44, -44, 88, 88, "#fff", 3, 8) + R(-9, -30, 18, 60, RED, 0) + R(-30, -9, 60, 18, RED, 0));
  s += momHold(w, FY + 16, 1.12, t, { worry: 1, walk: t * 11 });
  if (k > 0) s += op(k, xpaper("#d6c2c2") + R(-600, 906, 1840, 400, "#8d8778", 3) + [0, 1, 2, 3, 4].map(function (i) { return R(wrap(i * 180 - t * 300, -200, 700), 990, 90, 12, "#f8f2e4", 0); }).join("") + ambulance(lerp(-260, 250, ease((u - a) / .9)), 850, 1.35, t)) + pbub(430, 350, (u - a - .15) / .35, phoneN(0, 0, 1.25, t, 1));
  return s;
});
// 13: أوعي ترجعيه
shot(13, camMove([320, 540, 1.0], [320, 520, 1.1]), function (u, d, t) {
  var k = ease(u / .5), s = xpaper("#f0b8a8") + babyBust(250, 700, 1.3, t, { sad: 1, bat: .42, red: .6, look: [8, 4] });
  s += fing(lerp(560, 330, k) + 6 * Math.sin(t * 6), 372, .95, 6);
  return s + noX(436, 380, 94, nk(u, 13, "ترجّعيه."));
});
// 14: تلات ممنوعات
shot(14, camPush(320, 522, 1.0, 1.04), function (u, d, t) {
  var s = xpaper("#f0b8a8"), w = 5 * Math.sin(t * 3), it = [["أكل", "أكل", E(0, 34, 104, 28, "#f8f2e4", 3) + shape("M-70 26 C-60 -44 60 -44 70 26 Z", "#e2b23c", true, 3) + circle(-20, -8, 14, "#6aa35a", false, 2.4) + circle(22, -4, 13, "#d8605a", false, 2.4)], ["مية", "مية", shape("M-48 -70 H48 L38 62 H-38 Z", "#f4fbff", false, 3.2) + '<path d="M-44 ' + f(-30 + w) + ' Q0 ' + f(-30 - w) + ' 44 ' + f(-30 + w) + ' L36 58 H-36 Z" fill="#8cc4e6"/>'], ["لبن.", "لبن", R(-40, -46, 80, 112, "#fffdf6", 3.2, 16) + R(-34, -72, 68, 28, "#46698a", 3, 6) + shape("M-20 -72 C-20 -98 -8 -96 -7 -112 H7 C8 -96 20 -98 20 -72 Z", "#e8b88f", false, 3) + [0, 1, 2].map(function (i) { return line(12, -20 + i * 24, 34, -20 + i * 24, INK, 3); }).join("")]];
  it.forEach(function (q, i) { var k = nk(u, 14, q[0]), y = 200 + i * 310; s += pbub(320, y, (u - .05 - i * .1) / .3, card(-260, -132, 520, 264) + G(-110, 6, 1.25, q[2]) + T(q[1], 120, 98, 48, RED, 900) + noX(120, -38, 54, k)); });
  return s;
});
// 15: العسل وشروطه
shot(15, camMove([320, 522, 1.06], [320, 522, 1.0]), function (u, d, t) {
  var k = ease((u - cue(15, "لو") + .2) / .5), s = xpaper("#f6e3a8") + '<circle cx="320" cy="' + f(lerp(500, 250, k)) + '" r="300" fill="url(#glowW)"/>' + honeyJar(320, lerp(500, 250, k), lerp(1.9, 1.1, k) + .02 * Math.sin(t * 4), t) + sparkle(320, lerp(500, 250, k), t, 1, 7, lerp(280, 190, k));
  [["كمّل", "كمّل سنة"], ["وبيبلع", "بيبلع عادي"], ["اتناشر", "أقل من ١٢ ساعة"]].forEach(function (q, i) { var c = nk(u, 15, q[0]), y = 520 + i * 170; s += pbub(320, y, c, card(-270, -66, 540, 132) + T(q[1], 60, 18, 50, INK, 900)) + check(120, y, c - .5); });
  return s + (k < .2 ? tag("الاستثناء الوحيد", 320, 170, nk(u, 15, "الوحيد"), "#b06a12", 44) : "");
});
// 16: معلقتين كل عشر دقايق في العربية
shot(16, camPush(320, 522, 1.0, 1.05), function (u, d, t) {
  var a = cue(16, "معلقتين"), q = Math.sin(clamp((u - .2) / 2.4) * Math.PI * 2 - 1.57) * .5 + .5, s = xpaper("#cfe0e8"), v = "";
  for (var i = 0; i < 4; i++) { var x = wrap(i * 260 - t * 340, -200, 840); v += R(x, 150 + (i % 2) * 50, 130, 300, ["#c9b18a", "#b9c4b0", "#d9a08a", "#a9bcc9"][i], 3) + R(x + 24, 190 + (i % 2) * 50, 32, 40, "#f8f2e4", 2) + R(x + 74, 190 + (i % 2) * 50, 32, 40, "#f8f2e4", 2); }
  s += R(-200, -100, 1100, 1300, "#6f7f8a", 0) + clipD("M40 90 H600 Q620 90 620 120 V420 H20 V120 Q20 90 40 90 Z", R(0, 60, 660, 380, "#cfe6f2", 0) + v + R(0, 390, 660, 60, "#8d8778", 0)) + '<path d="M40 90 H600 Q620 90 620 120 V420 H20 V120 Q20 90 40 90 Z" fill="none" stroke="' + INK + '" stroke-width="9"/>' + R(-200, 420, 1100, 20, "#56646e", 3);
  s += R(0, 470, 430, 640, "#46698a", 3.6, 60) + babySit(230, 920 + 4 * Math.sin(t * 13), 1.02, t, { noSh: 1, open: q > .55 ? 1 : .2, look: [7, 3], handF: [110, -80], rf: 30 }) + P_("M80 620 L300 900", "#2f3a44", 26);
  var hx = lerp(560, 322, q), hy = lerp(690, 616, q); s += G(hx + 150, hy + 40, 1, limb3([[20, 6], [130, 80], [260, 190]], SWT, 56) + circle(8, 0, 30, SKINB, false, 3)) + spoon(hx, hy, .86, 12, 1, t);
  s += tag("معلقتين صغيرين", 440, 930, u > cue(16, "وبالكتير") - .1 ? 0 : nk(u, 16, "معلقتين"), "#b06a12", 34);
  s += pbub(520, 240, nk(u, 16, "عشر"), disc(108, "#f8f2e4", clockC(0, 0, 96, clamp((u - cue(16, "عشر")) / 1.2) / 6 + .001, t, "#eda521") + T("١٠ دقايق", 0, 52, 32, RED, 900)));
  var m = nk(u, 16, "وبالكتير"); if (m > 0) s += pbub(320, 850, m, card(-270, -64, 540, 128) + [0, 1, 2, 3, 4, 5].map(function (i) { var on = u > cue(16, "وبالكتير") + i * .13; return G(215 - i * 86, 8, .62, on ? spoon(0, 0, 1, -60, 1, t) : ""); }).join("")) + tag("٦ مرات بالكتير", 320, 965, nk(u, 16, "ست"), RED, 38);
  return s;
});
// 17: بيغلف، بس مش علاج
shot(17, camMove([320, 540, 1.12], [320, 540, 1.0]), function (u, d, t) {
  var h = ease((u - .1) / 1.4), m = nk(u, 17, "مش"), l = nk(u, 17, "فما"), s = tubeSec(t, { honey: h, burn: .55 - .25 * h, cur: .5 * (1 - h) });
  if (h < 1) s += dropS(320, lerp(-40, 380, ease(u / .8)), 2, "#eda521");
  s += tag("بيغلّف البطارية", 320, 220, m > 0 ? 0 : nk(u, 17, "البطارية"), "#b06a12", 40);
  s += m > 0 ? G(320, 220, 1, tag("مش علاج!", 0, 0, m, RED, 56), -5) : "";
  return s + pbub(480, 850, l, disc(120, "#f8f2e4", wallClock(0, 0, 106, t, 9))) + tag("ما تتأخريش", 230, 930, nk(u, 17, "تتأخريش"), RED, 38);
});
// 18: العلبة في الشنطة
shot(18, camPush(320, 540, 1.0, 1.06), function (u, d, t) {
  var a = cue(18, "خديها"), k = ease((u - a + .1) / .7), z = nk(u, 18, "واحدة"), s = xpaper("#d6e2ea"), pk = R(-96, -140, 192, 270, "#f2c14e", 3.4, 12) + circle(0, -112, 13, "#d6e2ea", false, 2.8) + T("CR2032", 0, -56, 38, INK, 900) + circle(0, 38, 64, "#f8f2e4", false, 2.8) + coin(0, 38, 1.25);
  s += R(-300, 930, 1240, 300, WOOD, 3.4) + P_("M206 640 C206 470 434 470 434 640", "#6f3349", 22) + shape("M130 640 H510 L540 940 H100 Z", "#6f3349", true, 3.6);
  s += G(lerp(210, 320, k), lerp(340, 660, k) + 8 * Math.sin(t * 3) * (1 - k), lerp(1.15, .8, k), pk, -6 + 6 * k);
  if (z > 0) s += pbub(lerp(480, 360, k), lerp(360, 640, k), z, coin(0, 0, lerp(1.7, .9, k))) + op(1 - k, T("أو زيها", 480, 480, 42, INK, 900));
  s += shape("M112 720 H528 L540 940 H100 Z", "#8e4a63", true, 3.8) + R(280, 760, 80, 56, "#e2b23c", 3.2, 8);
  return s + tag("خديها معاكي", 320, 170, nk(u, 18, "خديها"), GRN, 44);
});
// 19: قولي من أول كلمة
shot(19, camMove([320, 540, 1.0], [320, 520, 1.05]), function (u, d, t) {
  var a = nk(u, 19, "ابني"), x = nk(u, 19, "أشعة"), P = lerpPose(POSE.STAND, POSE.REACH, .7 + .2 * Math.sin(t * 3)), s = clinic(t, 1);
  s += doc(520, FYT + 12 - 96 * 2.75, 2.75, t, P, { flip: 1 }) + momHold(130, FYT + 20, 1.12, t, { worry: 1, bsad: 1 });
  s += pbub(220, 190, a, shape("M-190 -92 H190 V72 H-60 L-100 126 L-104 72 H-190 Z", "#fff", false, 3.6) + T("ابني بلع", 62, -16, 46, INK, 900) + T("بطارية!", 62, 42, 50, RED, 900) + coin(-118, -8, 1.25));
  return s + pbub(352, 745, x, G(0, 0, .85, xray(0, 0, 230, 270, t, 1, 1))) + tag("أشعة حالًا!", 352, 900, x - .6, BLUE, 34);
});
// 20: عملة ولا بطارية
shot(20, camPush(320, 522, 1.0, 1.05), function (u, d, t) {
  var b = nk(u, 20, "بس"), r = nk(u, 20, "الحلقة"), s = dark("#24313a") + glowDefs();
  s += pbub(170, 330, u / .3, G(0, 0, 1.04, xray(0, 0, 260, 330, t, 0, 0))) + pbub(470, 330, u / .3, G(0, 0, 1.04, xray(0, 0, 260, 330, t, 1, ease(r))));
  s += tag("عملة", 166, 560, nk(u, 20, "العملة،"), INK, 42) + tag("بطارية", 474, 560, b, RED, 42);
  s += pbub(166, 780, nk(u, 20, "العملة،"), circle(0, 0, 118, "#f4fbff", false, 4)) + pbub(474, 780, b, circle(0, 0, 118, "#f4fbff", false, 4) + '<circle r="94" fill="none" stroke="#3f5663" stroke-width="11"/>' + op(ease(r), '<circle r="94" fill="none" stroke="#ff6a3a" stroke-width="' + f(13 + 4 * Math.sin(t * 7)) + '"/>'));
  return s + (r > 0 ? tag("حلقة جوه الحرف", 400, 955, r, ORANGE, 38) : "");
});
// 21: المنظار
shot(21, camMove([320, 540, 1.04], [320, 520, 1.0]), function (u, d, t) {
  var g = cue(21, "تطلع"), dn = ease(u / g), up = ease((u - g - .15) / (d - g - .15)), by = lerp(560, -160, up), ty = lerp(-160, 330, dn) - 720 * up, s = tubeSec(t, { by: by, nobat: 1, burn: 0 });
  s += [-1, 1].map(function (z) { return glowC(320 + z * 130, 560, 130, "gR", .7) + E(320 + z * 122, 560, 15, 74, "#6a2420", 3); }).join("") + glowC(320, ty + 120, 210, "gB", 0) + coin(320, by, 2.85);
  s += '<path d="M320 ' + f(ty + 30) + ' L170 ' + f(ty + 330) + ' H470 Z" fill="#fff6c9" opacity=".16"/>' + R(276, ty - 900, 88, 930, "#23262b", 3.6, 24) + P_("M296 " + f(ty - 860) + " V" + f(ty), "#5a626b", 7) + E(320, ty + 28, 44, 14, "#6d7780", 3) + circle(304, ty + 28, 7, "#fff6c9", false, 2);
  s += P_("M320 " + f(ty + 30) + " V" + f(ty + 78) + " M320 " + f(ty + 78) + " L" + f(320 - 40 + 14 * dn) + " " + f(ty + 134) + " L306 " + f(ty + 158) + " M320 " + f(ty + 78) + " L" + f(320 + 40 - 14 * dn) + " " + f(ty + 134) + " L334 " + f(ty + 158), INK, 13) + P_("M320 " + f(ty + 30) + " V" + f(ty + 78) + " M320 " + f(ty + 78) + " L" + f(320 - 40 + 14 * dn) + " " + f(ty + 134) + " L306 " + f(ty + 158) + " M320 " + f(ty + 78) + " L" + f(320 + 40 - 14 * dn) + " " + f(ty + 134) + " L334 " + f(ty + 158), "#cfd3d6", 7);
  return s + tag("منظار", 130, 200, (u - .5) / .3, BLUE, 42) + tag("فورًا!", 500, 900, nk(u, 21, "فورًا."), RED, 50);
});
// 22: علامات الخطر بعد ما تطلع
shot(22, camPush(320, 540, 1.0, 1.05), function (u, d, t) {
  var b = nk(u, 22, "دم"), c = nk(u, 22, "أسود،"), g = nk(u, 22, "ارجعي"), s = nursery(t) + babySit(230, 930, 1.05, t, { sad: b > 0, blink: b <= 0 && Math.sin(t * 2) > .9 ? 1 : 0, handF: [40, -90], rf: 70 });
  s += pbub(500, 300, b, disc(98, "#f8f2e4", G(0, -14, .9, warnDrop("#c8232c")) + T("دم", 0, 78, 38, RED, 900))) + pbub(506, 550, c, disc(98, "#f8f2e4", shape("M-52 26 C-60 0 -36 -6 -34 -18 C-34 -36 -14 -38 -10 -54 C10 -44 26 -34 24 -16 C46 -14 58 8 48 26 Z", "#1f1a18", false, 3.4) + P_("M-26 8 q10 6 22 4", "#6a5f58", 5) + T("أسود", 0, 72, 38, INK, 900)));
  return s + (g > 0 ? G(190, 200, 1 + .04 * Math.sin(t * 12), G(0, 0, 1, pbub(0, 0, g, card(-150, -84, 300, 168, RED) + T("ارجعي", 0, -8, 50, "#fff", 900) + T("الطوارئ!", 0, 52, 52, "#fff", 900)))) : "");
});
// 23: اقفلي الغطا بمسمار أو لزق
shot(23, camPush(320, 540, 1.0, 1.05), function (u, d, t) {
  var a = cue(23, "واتأكدي"), k = ease((u - a) / .5), m = cue(23, "بمسمار"), z = cue(23, "لزق."), sc = u > a + .5 ? (u - a) * 420 : 0, s = xpaper("#cfe0b8");
  if (k < 1) { s += op(1 - k, lounge(t, { nosofa: 1 }) + mama4(150, FYT + 20, 1.2, t, { stand: 1, hand: [96, -340] }) + [[330, 330, "الريموت"], [510, 480, "الميزان"], [380, 690, "اللعب"]].map(function (q, i) { return pbub(q[0], q[1], (u - .5 - i * .45) / .3, disc(92, "#f8f2e4", i === 0 ? remote(0, 0, .28, 14) : i === 1 ? R(-58, -8, 116, 60, "#dfe9ee", 3, 10) + shape("M-62 -24 H62 L52 -6 H-52 Z", "#9fb6c0", true, 3) + digital(0, 24, .56, "2.4") : G(0, 12, .8, R(-46, -34, 92, 80, "#6aa35a", 3, 12) + R(-38, -92, 76, 54, "#e2b23c", 3, 12) + circle(-15, -66, 8, "#ff5a3a", false, 2) + circle(15, -66, 8, "#fff", false, 2)))) + pbub(q[0] + 66, q[1] - 66, (u - .9 - i * .45) / .3, G(0, 0, .8, circle(0, 0, 34, "#d6ecf6", false, 7) + line(24, 24, 58, 58, INK, 13))); }).join("")); }
  if (k > 0) {
    var tp = clamp((u - z + .15) / .35), v = xpaper("#cfe0b8") + remote(250, 560, 1.35, 0, { back: 1, open: 1 - ease((u - a) / .7), screw: sc });
    var sy = 560 + 116 * 1.35 + (u > z - .2 ? 500 * ease((u - z + .2) / .3) : 0);
    v += G(250, sy, 1.1, '<g transform="translate(0 ' + f(2 * Math.sin(t * 30)) + ')">' + R(-8, 6, 16, 150, "#cfd3d6", 3, 3) + shape("M-10 14 L0 -4 L10 14 Z", "#cfd3d6", false, 2.6) + R(-30, 150, 60, 190, ORANGE, 3.4, 18) + line(-10, 170, -10, 320, "#8c3a1c", 5) + line(10, 170, 10, 320, "#8c3a1c", 5) + '</g>', -24);
    if (tp > 0) v += remote(250, 560, 1.35, 0, { back: 1, open: 0, screw: sc, tape: tp });
    s += op(k, v) + tag("مسمار", 500, 330, nk(u, 23, "بمسمار"), ORANGE, 44) + tag("أو لزق", 500, 450, nk(u, 23, "لزق."), "#b06a12", 44) + check(500, 200, (u - z - .1) / .3);
  }
  return s;
});
// 24: المتابعة
shot(24, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var tap = cue(24, "وتابعنا") + .25, lk = cue(24, "لايك"), pr = u > tap, s = paper() + pageCard(t, pr, pop((u + .1) / .4)), hp = ease((u - (tap - .7)) / .6) - ease((u - (tap + .3)) / .6), hx = lerp(600, 470, hp), hy = lerp(900, 728, hp) + (Math.abs(u - tap) < .1 ? 8 : 0);
  if (hp > .01) s += hand(hx, hy, 1.1, -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap) / .4), 6, 170);
  s += likeIcon(130, 890, (u - lk) / .3, t);
  for (var i = 0; i < 3; i++) { var q = wrap(t * .7 + i / 3, 0, 1); s += op(ease((u - lk) / .3) * (1 - q), heart(130 + (i - 1) * 40, 830 - q * 120, .5, "#e0424b")); }
  return s;
});
