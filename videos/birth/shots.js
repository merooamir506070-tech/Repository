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
var DRESSM = "#d6a12f", DRESSD = "#b5832a", SLEEVE = "#4f7aa0", SLEEVED = "#3e6385", HAIRM = "#3a2418", LIPS = "#c4535a";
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
  body += shape("M-30 -300 Q0 -322 32 -300 L42 -140 Q2 -126 -42 -136 Z", BLOUSE, true, 2.4) + (o.preg ? shape("M30 -272 C" + f(110 + 14 * o.preg) + " -262 " + f(126 + 16 * o.preg) + " -160 40 -142 Z", BLOUSE, true, 2.4) + '<path d="M36 -258 C96 -248 108 -190 64 -160" stroke="' + BLOUSED + '" stroke-width="2" fill="none" opacity=".7"/>' : "") + '<path d="M-40 -164 Q0 -154 41 -166" stroke="' + INK + '" stroke-width="2" fill="none"/>';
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

// الولادة الطبيعية: مشهد لكل سطر (0 لـ25)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص (320, 522).
// الرسمة المشتركة: قطاع جانبي في حوض ست حامل labSec() (وشها ناحية اليمين: البطن يمين والضهر شمال)،
// وفيه الرحم ورقبته وقناة الولادة والبيبي، وكل خطوة في الولادة اختيار فيها. الست في البيت هي استايل ٢ mama().

// ══════════════ ألوان ══════════════
var MUS = "#d98a86", MUSD = "#b9625e", AMN = "#d9eef3", AMND = "#a9cfdb", PLAC = "#a8484a", FET = "#f3c9ae", FETD = "#dba489",
    SECT = "#f6dccb", SECTD = "#eec5ae", BLAD = "#f3dc8c", RECT = "#c99a7a", CANAL = "#e9a3a0", CORD = "#c9d6e6", CORDD = "#8fa7c4",
    HORM = "#d9a43a", BRAINC = "#f0b9b4", SEPIA = "#e2cfa6", GLOVE = "#bfe0e6", ROOM = "#e8dcc4", WALL2 = "#efe4cd";

// ══════════════ القطاع المشترك ══════════════
// مكان القطاع في العالم: الأصل المحلي (0,0) عند (SX, SY) بمقاس SS
var SX = 320, SY = 500, SS = 0.88;
function wp(x, y) { return [SX + x * SS, SY + y * SS]; }
// قناة الولادة: من فتحة رقبة الرحم لبرة، وبعدين بتكمّل برة الجسم (عشان البيبي يطلع)
var CANP = [[-25, 250], [-24, 300], [-2, 362], [38, 428], [86, 520], [140, 640], [190, 760]];
// مسار نص راس البيبي وهو نازل: desc = 0 جوه الرحم، 0.8 الراس عند الفتحة، 1 الراس برة، 1.6 البيبي كله برة
var HEADP = [[0, 118], [-18, 210], [-22, 285], [2, 360], [40, 432], [88, 520], [150, 640], [210, 760]];
function headAt(desc) { return along(HEADP, clamp(desc / 1.8)); }

// الرحم: نقط الحافة الخارجية. sh = تصغير بعد الولادة (0..1)، con = انقباض (0..1)، dn = قد إيه القاع نازل
function uterusPts(o) {
  var P = [[30, -395], [150, -350], [220, -200], [230, -40], [190, 100], [110, 180], [20, 206], [-70, 192], [-125, 122], [-140, -20], [-130, -180], [-80, -332]];
  var sh = o.sh || 0, con = o.con || 0, dn = o.dn || 0, cx = 0, cy = 205;   // التصغير حوالين رقبة الرحم
  return P.map(function (q) {
    var k = lerp(1, 0.45, sh) * (1 - 0.035 * con), x = cx + (q[0] - cx) * k, y = cy + (q[1] - cy) * lerp(1, 0.4, sh) * (1 - 0.03 * con);
    if (q[1] < 100) y += dn * (100 - q[1]) / 500 * 220;   // القاع بينزل ورا البيبي
    return [x, y];
  });
}
function closedSmooth(P) { var Q = P.concat([P[0], P[1], P[2]]), d = smooth(Q.slice(0, P.length + 1)); return d + " Z"; }
function scaleAbout(P, cx, cy, k) { return P.map(function (q) { return [cx + (q[0] - cx) * k, cy + (q[1] - cy) * k]; }); }

// الجنين: راسه عند (0,0) نص قطرها 66، وشه ناحية الشمال (ضهر أمه)، وجسمه ملفوف لفوق. o.cry، o.awake، o.mold (تركيب عضم الجمجمة)
function fetusD(t, o) {
  o = o || {}; var g = "", br = Math.sin(t * 1.6) * 2;
  // الرجلين متنيين فوق
  g += tube([[70, -300], [10, -330], [-30, -290]], 40, FET) + E(-36, -282, 22, 14, FET, 2);
  g += tube([[100, -270], [40, -260], [10, -220]], 40, FETD) + E(4, -214, 22, 14, FETD, 2);
  // الجسم
  g += G(52, -160 + br, 1, E(0, 0, 78, 132, FET, 2.4) + '<ellipse rx="78" ry="132" fill="url(#hatch)"/>', -12);
  // الضهر: خط العمود
  g += '<path d="M96 -60 C120 -150 112 -230 80 -280" stroke="' + FETD + '" stroke-width="3" fill="none" stroke-dasharray="6 6"/>';
  // الدراع قدام الصدر
  g += tube([[10, -110], [-30, -80], [-34, -40]], 26, FETD) + circle(-36, -36, 13, FET, false, 2);
  // الراس
  g += circle(0, 0, 66, FET, false, 2.6);
  if (o.mold) { var m = o.mold; g += '<path d="M' + f(-8 + m * 6) + ' -66 C' + f(-4 + m * 6) + ' -30 ' + f(4) + ' 10 ' + f(10) + ' 64" stroke="' + INK + '" stroke-width="2" fill="none"/>'; }
  g += '<path d="M-40 -46 q-10 -14 6 -18 q-2 -10 14 -10" stroke="#7a5236" stroke-width="4" fill="none" stroke-linecap="round"/>';   // شعر خفيف
  g += circle(14, -6, 11, FETD, false, 1.8);   // الودن
  if (o.awake) g += E(-38, 6, 4, 6, INK, 0); else g += '<path d="M-46 4 q8 7 16 0" stroke="' + INK + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
  g += '<path d="M-64 18 q-9 6 0 14" fill="' + FET + '" stroke="' + INK + '" stroke-width="2"/>';   // المناخير
  if (o.cry) g += E(-50, 42, 9, 7 + 3 * Math.abs(Math.sin(t * 9)), "#7a3a30", 1.6);
  else g += '<path d="M-54 44 q6 3 12 -1" stroke="' + INK + '" stroke-width="2.2" fill="none" stroke-linecap="round"/>';
  return g;
}

// o: t، con (انقباض 0..1)، eff (رقة الرقبة 0..1)، dil (الفتحة 0..1)، desc (نزول البيبي)، sac (1 الكيس سليم، 0 فرقع)، leak (المية بتنزل 0..1)
//    flip (البيبي راسه لفوق 1 ← لتحت 0)، noBaby، sh (الرحم بيصغر)، plac (المشيمة: 0 مكانها، 1 نزلت برة)، glowU، glowC، arrowsC، cord
function labSec(o) {
  o = o || {}; var t = o.t || 0, g = "", con = o.con || 0, eff = o.eff || 0, dil = o.dil || 0, desc = o.desc || 0, sac = o.sac == null ? 1 : o.sac;
  // ── الجسم (قطاع جلد) ──
  var BODY = "M-232 -440 C-244 -300 -250 -150 -238 0 C-230 120 -246 240 -262 330 C-272 400 -230 440 -170 444 L-40 444 C10 444 60 444 120 444 L210 444 C200 380 186 330 190 300 C200 230 230 160 262 60 C292 -40 280 -180 250 -300 C232 -370 200 -420 180 -440 Z";
  g += '<path d="' + BODY + '" fill="' + SECT + '" stroke="' + INK + '" stroke-width="2.6"/><path d="' + BODY + '" fill="url(#hatch)" opacity=".5"/>';
  g += line(-240, -440, 190, -440, INK, 2, ' stroke-dasharray="10 8"') + line(-180, 444, 210, 444, INK, 2, ' stroke-dasharray="10 8"');
  // ── العمود الفقري والعجز والعصعص ──
  var SP = [[-200, -430], [-185, -300], [-172, -160], [-168, -40]];
  for (var i = 0; i < 6; i++) { var q = along(SP, i / 5.4); g += G(q[0] - 14, q[1], 1, R(-26, -26, 52, 46, BONE, 2, 8) + R(-58, -12, 30, 20, BONE, 1.8, 6)); }
  g += shape("M-190 -10 C-160 20 -150 60 -170 120 C-190 190 -196 250 -150 318 L-136 308 C-170 250 -166 190 -150 130 C-134 70 -140 30 -162 0 Z", BONE, true, 2.2);
  // ── المستقيم ──
  g += tube([[-130, 90], [-120, 200], [-110, 330], [-92, 438]], 26, RECT);
  // ── عضمة العانة والمثانة ──
  var bl = o.bladSq || 0;
  g += E(118, 258, lerp(44, 34, bl), lerp(26, 16, bl), BLAD, 2.2);
  g += G(168, 300, 1, E(0, 0, 22, 52, BONE, 2.4) + '<ellipse rx="22" ry="52" fill="url(#hatch)"/>', -18);
  // ── قناة الولادة (مقفولة، وبتوسع حوالين الراس) ──
  var hp = headAt(desc), CP = crPts(CANP.slice(0, 4), 10), cl = [], cr = [];
  var ext = [lerp(-25, -12, eff), lerp(250, 205, eff)];
  CP[0] = ext;
  for (i = 0; i < CP.length; i++) {
    var a = CP[Math.max(0, i - 1)], b = CP[Math.min(CP.length - 1, i + 1)], tx = b[0] - a[0], ty = b[1] - a[1], L0 = Math.hypot(tx, ty) || 1, nx = -ty / L0, ny = tx / L0;
    var dh = Math.hypot(CP[i][0] - hp[0], CP[i][1] - hp[1]), w = 9 + (o.noBaby ? 0 : 58 * clamp(1.25 - dh / 80)) * (desc > 0.2 ? 1 : 0);
    if (o.plac) { var pp = along(HEADP, clamp(0.12 + o.plac * 0.3)), dpp = Math.hypot(CP[i][0] - pp[0], CP[i][1] - pp[1]); w = Math.max(w, 9 + 40 * clamp(1.2 - dpp / 70)); }
    cl.push([CP[i][0] + nx * w, CP[i][1] + ny * w]); cr.push([CP[i][0] - nx * w, CP[i][1] - ny * w]);
  }
  g += '<path d="' + smooth(cl) + '" stroke="' + INK + '" stroke-width="20" fill="none" stroke-linecap="round"/><path d="' + smooth(cl) + '" stroke="' + CANAL + '" stroke-width="15" fill="none" stroke-linecap="round"/>';
  g += '<path d="' + smooth(cr) + '" stroke="' + INK + '" stroke-width="20" fill="none" stroke-linecap="round"/><path d="' + smooth(cr) + '" stroke="' + CANAL + '" stroke-width="15" fill="none" stroke-linecap="round"/>';
  // ── الرحم ──
  var UP = uterusPts({ sh: o.sh, con: con, dn: o.noBaby ? 0 : clamp(desc / 0.9) * 0.9 });
  var UD = closedSmooth(UP), IN = closedSmooth(scaleAbout(UP, 30, -60, lerp(0.92, 0.87, con)).map(function (q) { return [q[0], q[1] + 4]; }));
  if (o.glowU) g += op(o.glowU, '<path d="' + UD + '" fill="none" stroke="' + ORANGE + '" stroke-width="' + f(26 + 6 * Math.sin(t * 5)) + '" opacity=".35"/>');
  g += '<path d="' + UD + '" fill="' + (con > 0.3 ? MUSD : MUS) + '" stroke="' + INK + '" stroke-width="2.6"/>';
  if (con > 0) g += op(con, '<path d="' + UD + '" fill="' + MUSD + '"/>');
  g += '<path d="' + UD + '" fill="url(#hatch)"/>';
  g += '<path d="' + IN + '" fill="' + (sac > 0 ? AMN : "#e7eef0") + '" stroke="' + INK + '" stroke-width="1.6"/>';
  // ── رقبة الرحم: شفتين حوالين الفتحة ──
  var ax0 = [-8, 196], ax1 = ext, cw = lerp(26, 9, eff), gap = lerp(2, 70, dil);
  var dxA = ax1[0] - ax0[0], dyA = ax1[1] - ax0[1], LA = Math.hypot(dxA, dyA) || 1, nxA = -dyA / LA, nyA = dxA / LA;
  [1, -1].forEach(function (sd) {
    var o1 = gap / 2 + cw / 2, P1 = [ax0[0] + nxA * o1 * sd, ax0[1] + nyA * o1 * sd], P2 = [ax1[0] + nxA * o1 * sd, ax1[1] + nyA * o1 * sd];
    g += '<path d="M' + f(P1[0]) + ' ' + f(P1[1]) + ' L' + f(P2[0]) + ' ' + f(P2[1]) + '" stroke="' + INK + '" stroke-width="' + f(cw + 4) + '" stroke-linecap="round"/><path d="M' + f(P1[0]) + ' ' + f(P1[1]) + ' L' + f(P2[0]) + ' ' + f(P2[1]) + '" stroke="' + (o.glowC ? "#e98f6e" : MUS) + '" stroke-width="' + f(cw) + '" stroke-linecap="round"/>';
  });
  if (dil < 0.05 && sac > 0) g += line(ax0[0], ax0[1], ax1[0], ax1[1], INK, 1.6);
  if (o.glowC) g += op(o.glowC, '<circle cx="' + f((ax0[0] + ax1[0]) / 2) + '" cy="' + f((ax0[1] + ax1[1]) / 2) + '" r="' + f(70 + 6 * Math.sin(t * 5)) + '" fill="url(#glowO)" opacity=".5"/>');
  // ── المشيمة والحبل ──
  var plc = o.plac || 0, plcPos = plc > 0 ? along(HEADP, clamp(plc * 1.0)) : null;
  if (!o.noBaby || plc > 0 || o.placIn) {
    var PL = plc > 0 ? plcPos : [-92, -250], prot = plc > 0 ? 0 : 30;
    if (!(plc > 0)) PL = [lerp(-92, -60, o.sh || 0), lerp(-250, 40, o.sh || 0)];
    g += G(PL[0], PL[1], plc > 0 ? 0.62 : lerp(1, 0.62, o.sh || 0), shape("M-22 -90 C30 -70 40 40 -10 96 C-40 70 -50 -60 -22 -90 Z", PLAC, true, 2.4) + '<path d="M-14 -60 C6 -20 4 30 -12 70" stroke="#7d2f32" stroke-width="3" fill="none"/>', prot);
  }
  // ── البيبي ──
  if (!o.noBaby) {
    var fl = o.flip || 0, hd = hp, ang = 0;
    if (desc > 0.85) { var h2 = headAt(desc + 0.02); ang = (Math.atan2(h2[1] - hd[1], h2[0] - hd[0]) * 57.3 - 100) * clamp((desc - 0.85) / 0.4); }
    var baby = G(0, 0, 1, fetusD(t, { cry: o.cry, awake: o.awake, mold: o.mold }), ang);
    if (fl > 0) { baby = G(0, -100, 1, G(0, 100, 1, baby), fl * 180); }
    if (o.cord !== false && plc <= 0) { var cb = [hd[0] + 10, hd[1] - 90]; g += '<path d="M-80 -250 C-20 -260 -40 -170 ' + f(cb[0] - 20) + ' ' + f(cb[1] - 30) + ' S ' + f(cb[0]) + ' ' + f(cb[1] + 10) + ' ' + f(cb[0]) + ' ' + f(cb[1]) + '" stroke="' + CORDD + '" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M-80 -250 C-20 -260 -40 -170 ' + f(cb[0] - 20) + ' ' + f(cb[1] - 30) + ' S ' + f(cb[0]) + ' ' + f(cb[1] + 10) + ' ' + f(cb[0]) + ' ' + f(cb[1]) + '" stroke="' + CORD + '" stroke-width="7" fill="none" stroke-dasharray="5 4"/>'; }
    g += G(hd[0], hd[1], 1, baby);
  }
  // ── الكيس قدام الراس (بيبوز من الفتحة) والمية ──
  if (sac > 0 && dil > 0.15 && !o.noBaby) { var bm = [(ax0[0] + ax1[0]) / 2, (ax0[1] + ax1[1]) / 2 + 10]; g += op(sac, E(bm[0] - 3, bm[1] + 4, lerp(10, 40, dil) * (1 + 0.05 * Math.sin(t * 6)), lerp(10, 28, dil), AMN, 2)); }
  if (o.leak > 0) {
    var LP = [[ext[0], ext[1] + 10]].concat(CANP.slice(1, 6));
    for (i = 0; i < 10; i++) { var pq = ((t * 0.6 + i / 10) % 1), qq = along(LP, pq * o.leak); g += op((1 - pq) * o.leak, dropS(qq[0], qq[1], 0.45, AMND)); }
  }
  // ── أسهم الانقباض ──
  if (o.arrowsC) {
    var A = o.arrowsC, pul = 0.5 + 0.5 * Math.sin(t * 4);
    [[300, -180, 240, -160], [300, 20, 245, 10], [-50, -470, -10, -400], [140, -450, 120, -380]].forEach(function (r) { g += op(A, arrow(r[0], r[1], lerp(r[0], r[2], 0.4 + 0.6 * pul), lerp(r[1], r[3], 0.4 + 0.6 * pul), ORANGE, 5, 1)); });
  }
  return g;
}
function sec(o) { return G(SX, SY, SS, labSec(o)); }

// ══════════════ رسومات تانية ══════════════
// برتقانة
function orange(x, y, s, t) { return G(x, y, s, circle(0, 0, 70, "#f0a23a", true, 2.6) + circle(-22, -24, 10, "#f8c97a", false, 0) + '<path d="M0 -70 q6 -16 2 -26" stroke="' + INK + '" stroke-width="4" fill="none"/>' + shape("M4 -86 C24 -108 52 -100 56 -88 C40 -80 20 -78 4 -86 Z", OLIVE, false, 2), Math.sin(t * 2) * 4); }
// باب مقفول بقفل
function lockedDoor(x, y, s, t, open) { var g = R(-90, -190, 180, 300, "#b98a54", 3, 6) + R(-70, -170, 140, 110, "none", 2, 4, ' stroke="#8a6a3e"') + R(-70, -40, 140, 120, "none", 2, 4, ' stroke="#8a6a3e"'); if (!open) g += G(0, 20, 1, '<path d="M-22 -10 V-30 A22 22 0 0 1 22 -30 V-10" stroke="' + STEELC + '" stroke-width="9" fill="none"/>' + R(-34, -12, 68, 56, "#d9a43a", 2.6, 8) + circle(0, 12, 7, INK, false, 0) + R(-3, 14, 6, 16, INK, 0)); return G(x, y, s, g); }
var STEELC = "#9aa0a6";
// ساعة حيطة عقاربها بتلف (sp سرعة)
function clockS(x, y, r, t, sp) { var a = t * (sp || 1) * 360, g = circle(0, 0, r, "#fbf6ea", false, 3.4) + circle(0, 0, r - 10, "none", false, 1.4); for (var i = 0; i < 12; i++) { var an = i / 12 * 6.283; g += line(Math.cos(an) * (r - 22), Math.sin(an) * (r - 22), Math.cos(an) * (r - 12), Math.sin(an) * (r - 12), INK, i % 3 ? 2 : 4); } g += G(0, 0, 1, line(0, 0, 0, -r * 0.5, INK, 7), a / 12) + G(0, 0, 1, line(0, 0, 0, -r * 0.75, ORANGE, 4), a) + circle(0, 0, 8, INK, false, 0); return G(x, y, 1, g); }
// رسم الطلقات: موجة على شريط. gapS المسافة بين الطلقات، widS عرض الطلقة، scroll التحريك
function ctgStrip(x, y, w, h, t, gapS, widS, k) {
  var g = card(x, y, w, h, "#fbf6ea"), d = "", base = y + h - 30, top = y + 40, off = t * 40;
  for (var i = 0; i <= 10; i++) g += line(x + 20, lerp(base, top, i / 10), x + w - 20, lerp(base, top, i / 10), "#e6d9bd", 1);
  for (var px = 0; px <= (w - 40) * clamp(k); px += 3) { var xx = px + off, ph = ((xx % gapS) + gapS) % gapS, v = ph < widS ? Math.sin(ph / widS * Math.PI) : 0; d += (px ? " L" : "M") + f(x + 20 + px) + " " + f(base - v * (base - top) * 0.85 - Math.sin(xx * 0.3) * 2); }
  return g + '<path d="' + d + '" stroke="' + ORANGE + '" stroke-width="4" fill="none" stroke-linejoin="round"/>';
}
// مخ صغير من الجنب، والغدة النخامية منورة
function brainS(x, y, s, t, glow) { return G(x, y, s, shape("M-60 10 C-70 -40 -30 -70 10 -64 C50 -60 72 -30 64 6 C56 30 30 36 10 30 C-10 40 -50 40 -60 10 Z", BRAINC, true, 2.2) + '<path d="M-40 -20 q14 -16 30 -4 q14 -16 30 0 M-30 10 q16 -10 30 2 q14 -10 26 0" stroke="#c98f8a" stroke-width="2" fill="none"/>' + (glow ? '<circle cx="4" cy="44" r="' + f(16 + 4 * Math.sin(t * 6)) + '" fill="url(#glowO)"/>' : "") + circle(4, 42, 8, HORM, false, 2)); }
// الحوض من قدام: عضمتين وعجز وعانة، والأربطة. wid: قد إيه بيوسع، glow: الأربطة منورة
function pelvisF(x, y, s, t, wid, glow) {
  var g = "", dx = 14 * (wid || 0);
  [-1, 1].forEach(function (sd) {
    var hip = "M" + (sd * 30) + " -150 C" + (sd * 150) + " -190 " + (sd * 230) + " -150 " + (sd * 220) + " -60 C" + (sd * 210) + " 0 " + (sd * 170) + " 30 " + (sd * 150) + " 80 C" + (sd * 130) + " 130 " + (sd * 80) + " 160 " + (sd * 30) + " 150 C" + (sd * 60) + " 110 " + (sd * 100) + " 60 " + (sd * 70) + " 20 C" + (sd * 50) + " -20 " + (sd * 40) + " -80 " + (sd * 30) + " -150 Z";
    g += G(sd * dx, 0, 1, shape(hip, BONE, true, 2.6) + E(sd * 120, 70, 30, 34, "#e8dfca", 2));
  });
  g += shape("M-36 -160 L36 -160 C40 -100 26 -40 0 0 C-26 -40 -40 -100 -36 -160 Z", BONE, true, 2.4);   // العجز
  // الأربطة: بين العجز والحوض، وعند العانة
  var lc = glow ? ORANGE : "#c9a77a", lw = 7 + (glow ? 2 * Math.sin(t * 6) : 0);
  g += line(-30 - dx * 0.2, -120, -56 - dx, -110, lc, lw) + line(30 + dx * 0.2, -120, 56 + dx, -110, lc, lw) + line(-28, -60, -60 - dx, -40, lc, lw) + line(28, -60, 60 + dx, -40, lc, lw);
  g += R(-30 - dx, 138, 60 + 2 * dx, 24, glow ? "#f2b48f" : "#e8c9a0", 2, 8);
  if (glow) g += op(0.6, '<circle cx="0" cy="40" r="' + f(160 + 8 * Math.sin(t * 4)) + '" fill="url(#glowO)" opacity=".25"/>');
  return G(x, y, s, g);
}
// جمجمة البيبي من الجنب: عضمتين بيركبوا فوق بعض (m من 0 لـ1)
function skullSide(x, y, s, t, m) {
  m = clamp(m); var g = "", sq = 1 - 0.1 * m;
  g += E(0, 0, 130 * sq, 120, FET, 2.6);
  g += G(0, 0, 1, clipD("M-140 -130 L140 -130 L140 130 L-140 130 Z", shape("M" + f(-120 * sq) + " 30 C" + f(-130 * sq) + " -80 -40 -120 " + f(18 - 24 * m) + " -118 C" + f(10 - 24 * m) + " -40 " + f(14 - 24 * m) + " 20 " + f(30 - 24 * m) + " 60 C-40 90 -100 80 " + f(-120 * sq) + " 30 Z", "#f6e6d0", true, 2.2) + shape("M" + f(120 * sq) + " 30 C" + f(130 * sq) + " -80 40 -120 " + f(-18 + 24 * m) + " -118 C" + f(-10 + 24 * m) + " -40 " + f(-14 + 24 * m) + " 20 " + f(-30 + 24 * m) + " 60 C40 90 100 80 " + f(120 * sq) + " 30 Z", "#f1dcc0", true, 2.2)));
  g += op(1 - m, E(0, -112, 26, 12, "#f9d2c3", 1.6));   // اليافوخ
  // الوش من قدام شمال
  g += '<path d="M' + f(-125 * sq) + ' 20 q-16 26 -2 50" stroke="' + INK + '" stroke-width="2.4" fill="none"/>' + '<path d="M' + f(-90 * sq) + ' 10 q10 8 22 0" stroke="' + INK + '" stroke-width="2.6" fill="none"/>';
  return G(x, y, s, g);
}
// منظر من فوق لمدخل الحوض (بيضاوي عرضي) وراس البيبي جواه بتلف: rot بالدرجات، والوش علامة
function inletTop(x, y, s, t, rot) {
  var g = E(0, 0, 220, 170, "#f4efe0", 3) + '<ellipse rx="220" ry="170" fill="url(#hatch)"/>' + E(0, 0, 170, 125, SECT, 2.4);
  g += T("ضهر الأم", 0, -190, 28, GREY, 800) + T("بطن الأم", 0, 216, 28, GREY, 800);
  // الراس: بيضاوي (الطول قدام-ورا للراس) + الوش
  g += G(0, 0, 1, E(0, 0, 118, 92, FET, 2.6) + '<path d="M-30 -60 Q0 -20 30 -60 M0 -20 V70" stroke="' + FETD + '" stroke-width="2.4" fill="none"/>' + G(-104, 0, 1, circle(0, 0, 22, ORANGE, false, 2.4) + T("وش", 0, 9, 22, "#fff", 900)), rot);
  return G(x, y, s, g);
}
// مولود من قدام: o.xr أشعة الصدر (رئة)، fill (0 مية، 1 هوا)، cry
function newborn(x, y, s, t, o) {
  o = o || {}; var g = "", kick = Math.sin(t * 5) * 6;
  g += tube([[-30, 120], [-60, 180 + kick], [-50, 240]], 40, FET) + tube([[30, 120], [60, 180 - kick], [50, 240]], 40, FET);
  g += tube([[-58, -40], [-110, 10 - kick], [-120, -40]], 32, FET) + tube([[58, -40], [110, 10 + kick], [120, -40]], 32, FET);
  g += E(0, 40, 80, 110, FET, 2.6) + '<ellipse cx="0" cy="40" rx="80" ry="110" fill="url(#hatch)"/>';
  if (o.cordStub) g += tube([[0, 70], [12, 110], [30, 140]], 12, CORD);
  if (o.xr) {
    var fi = clamp(o.fill || 0), br = 1 + 0.06 * Math.sin(t * 6) * fi;
    g += op(o.xr, E(0, 30, 74, 96, "#24323a", 2) + G(-30, 10, br, shape("M10 -50 C-30 -50 -40 0 -36 40 C-30 60 0 60 10 40 Z", fi > 0.5 ? "#f2a6a6" : "#9cc3d6", true, 2)) + G(30, 10, br, shape("M-10 -50 C30 -50 40 0 36 40 C30 60 0 60 -10 40 Z", fi > 0.5 ? "#f2a6a6" : "#9cc3d6", true, 2)) + line(0, -60, 0, -20, "#cfe3ea", 6));
  }
  g += circle(0, -120, 78, FET, false, 2.6) + circle(-76, -120, 14, FET, false, 2) + circle(76, -120, 14, FET, false, 2);
  g += '<path d="M-30 -186 q10 -16 26 -6 q10 -16 26 -2" stroke="#7a5236" stroke-width="4" fill="none" stroke-linecap="round"/>';
  if (o.cry) g += '<path d="M-38 -134 q12 -10 24 0 M14 -134 q12 -10 24 0" stroke="' + INK + '" stroke-width="3" fill="none" stroke-linecap="round"/>' + E(0, -86, 20, 14 + 5 * Math.abs(Math.sin(t * 8)), "#8a3a30", 2);
  else g += '<path d="M-38 -128 q12 8 24 0 M14 -128 q12 8 24 0" stroke="' + INK + '" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M-10 -92 q10 6 20 0" stroke="' + INK + '" stroke-width="2.4" fill="none"/>';
  g += circle(-44, -102, 10, "#f0a08e", false, 0).replace("<circle", '<circle opacity=".6"') + circle(44, -102, 10, "#f0a08e", false, 0).replace("<circle", '<circle opacity=".6"');
  return G(x, y, s, g);
}
// مشبك
function clamp_(x, y, s, k, rot) { return pbub(x, y, k, G(0, 0, s, R(-36, -10, 72, 20, "#5aa9c9", 2.4, 6) + R(-36, -10, 30, 20, "#4b8fac", 0, 4), rot)); }
// مقص
function scissors(x, y, s, open, rot) { var a = 14 * open; return G(x, y, s, G(0, 0, 1, R(-4, -100, 10, 110, STEELC, 2, 4) + circle(-10, 30, 18, "#c4532c", false, 3), a) + G(0, 0, 1, R(-6, -100, 10, 110, "#c7cbcf", 2, 4) + circle(12, 30, 18, "#c4532c", false, 3), -a) + circle(0, 0, 5, INK, false, 0), rot); }
// إيد بجوانتي (من فوق)
function gloveHand(x, y, s, rot) { return G(x, y, s, shape("M-40 40 L-44 -20 C-46 -40 -30 -42 -28 -24 L-26 -50 C-26 -70 -6 -70 -6 -50 L-4 -56 C-4 -76 16 -76 16 -56 L18 -48 C20 -66 38 -64 36 -44 L34 10 C50 -6 66 4 56 18 L30 50 C20 62 0 66 -20 62 Z", GLOVE, false, 2.4), rot); }
// جدار الرحم من جوه: ألياف عضلية متقاطعة حوالين أوعية دم. sq = انقباض (الأوعية بتتقفل)
function wallMesh(t, sq) {
  var g = R(-260, -200, 520, 400, MUS, 0) + '<rect x="-260" y="-200" width="520" height="400" fill="url(#hatch)"/>';
  for (var i = -6; i <= 6; i++) { var w = 10 + 4 * sq; g += line(i * 50 - 200, -220, i * 50 + 200, 220, MUSD, w, ' opacity=".7"') + line(i * 50 + 200, -220, i * 50 - 200, 220, MUSD, w, ' opacity=".7"'); }
  for (var j = 0; j < 3; j++) { var vx = -150 + j * 150, r = lerp(22, 3, sq); g += '<path d="M' + vx + ' -210 V210" stroke="' + INK + '" stroke-width="' + f(r * 2 + 4) + '"/><path d="M' + vx + ' -210 V210" stroke="' + BLOOD + '" stroke-width="' + f(r * 2) + '"/>'; if (sq < 0.6) for (var k = 0; k < 3; k++) { var p = ((t * 0.8 + k / 3) % 1); g += circle(vx, -200 + p * 400, 6, "#e06a5e", false, 1.2); } }
  return g;
}
// وش قرد صغير
function monkeyFace(x, y, s) { return G(x, y, s, circle(-58, -6, 22, "#7a5236", false, 2) + circle(58, -6, 22, "#7a5236", false, 2) + circle(0, 0, 62, "#8a6040", false, 2.6) + shape("M-40 -6 C-40 -40 -6 -40 0 -20 C6 -40 40 -40 40 -6 C44 30 20 48 0 48 C-20 48 -44 30 -40 -6 Z", "#e0b89a", false, 2) + circle(-16, -10, 5, INK, false, 0) + circle(16, -10, 5, INK, false, 0) + '<path d="M-12 26 q12 8 24 0" stroke="' + INK + '" stroke-width="2.4" fill="none"/>'); }
// راس بيبي صغيرة بوش في اتجاه dir (درجات)
function babyHeadDir(x, y, s, dir, t) { return G(x, y, s, circle(0, 0, 50, FET, false, 2.4) + G(0, 0, 1, circle(36, -8, 5, INK, false, 0) + '<path d="M46 10 q8 4 0 10" fill="' + FET + '" stroke="' + INK + '" stroke-width="2"/>' + '<path d="M30 26 q6 4 10 -2" stroke="' + INK + '" stroke-width="2" fill="none"/>', dir)); }
// غرفة بسيطة: حيطة وأرضية وشباك
function room(t, night) { return R(-600, -600, 1840, 1500, night ? "#d8cdb6" : WALL2, 0) + '<rect x="-600" y="-600" width="1840" height="1500" fill="url(#grid)" opacity=".5"/>' + R(-600, 860, 1840, 800, "#d9c29a", 2.4) + line(-600, 900, 1240, 900, "#b9a27a", 2) + R(380, 180, 200, 230, "#cfe3ea", 3, 6) + line(480, 180, 480, 410, INK, 2.4) + line(380, 295, 580, 295, INK, 2.4) + R(360, 160, 240, 24, "#b98a54", 2.4, 4); }
var BLOOD = "#b8483e";

// ══════════════ المشاهد ══════════════
var FL = 900;   // الأرض في مشاهد البيت

// 0: الست الحامل في البيت، إيدها على بطنها، وشباك أشعة يبيّن البيبي جوه
shot(0, camMove([340, 560, 1.0], [360, 560, 1.06]), function (u, d, t) {
  var s = room(t) + mama(250, FL, 1.08, t, { stand: 1, preg: 1, smile: 1, hand: [96, -330] });
  var xr = ease((u - 0.8) / 0.6);
  s += op(xr, line(380, 530, 440, 560, INK, 2.4, ' stroke-dasharray="8 6"'));
  s += pbub(480, 600, xr, circle(0, 0, 130, "#24323a", false, 3) + G(0, 10, 0.3, labSec({ t: t, cord: false })));
  s += qMark(500, 330, (u - 1.4) / 0.4, t, 0.8);
  return s;
});
// 1: راس قد البرتقانة، وباب مقفول ٩ شهور
shot(1, camMove([320, 520, 1.0], [320, 520, 1.06]), function (u, d, t) {
  var s = paper() + orange(180, 420, 1.3, t) + tag("الراس", 180, 270, (u - 0.6) / 0.4, ORANGE, 30);
  s += lockedDoor(470, 500, 1.0, t) + tag("٩ شهور", 470, 700, (u - 2.0) / 0.4, BLUE, 30);
  s += op(ease((u - 1.2) / 0.5), arrow(270, 420, 360, 440, ORANGE, 6, ease((u - 1.2) / 0.6)));
  s += qMark(320, 820, (u - 2.8) / 0.4, t, 0.9);
  return s;
});
// 2: القطاع: الرحم عضلة كبيرة، حوالي كيلو
shot(2, camMove([320, 520, 1.0], [330, 470, 1.08]), function (u, d, t) {
  var s = paper() + sec({ t: t, glowU: ease((u - 0.4) / 0.5) * (0.7 + 0.3 * Math.sin(t * 4)), con: 0.15 + 0.15 * Math.sin(t * 2) });
  var a = wp(210, -250); s += label(a[0], a[1], 600, 150, "الرحم", OLIVE, ease((u - 0.5) / 0.8));
  s += numBox("≈ ١ كجم", 170, 160, (u - 2.2) / 0.4, 26);
  return s;
});
// 3: رقبة الرحم: ٤ سم وقافلة
shot(3, camMove([330, 520, 1.1], [320, 740, 2.0]), function (u, d, t) {
  var s = paper() + sec({ t: t, glowC: ease((u - 0.8) / 0.5) });
  var a = wp(-16, 222); s += label(a[0], a[1], 230, 770, "رقبة الرحم", OLIVE, ease((u - 0.8) / 0.8), 13);
  var p0 = wp(-60, 196), p1 = wp(-70, 252), k = ease((u - 2.0) / 0.5);
  s += op(k, line(p0[0], p0[1], p1[0], p1[1], BLUE, 3) + line(p0[0] - 8, p0[1], p0[0] + 8, p0[1], BLUE, 3) + line(p1[0] - 8, p1[1], p1[0] + 8, p1[1], BLUE, 3) + T("٤ سم", p0[0] - 18, (p0[1] + p1[1]) / 2 + 6, 20, BLUE, 900, "end"));
  s += G(wp(60, 250)[0], wp(60, 250)[1], 0.22 * pop((u - 3.0) / 0.4), lockedDoor(0, 0, 1, t));
  return s;
});
// 4: البيبي بيقلب وراسه بتنزل لتحت: ٩٦٪
shot(4, camMove([320, 520, 1.0], [320, 500, 1.06]), function (u, d, t) {
  var fl = 1 - ease((u - 0.6) / 1.8);
  var s = paper() + sec({ t: t, flip: fl });
  s += op(ease((u - 0.4) / 0.4) * (fl > 0.05 ? 1 : 0), '<path d="M520 300 A120 120 0 0 1 520 520" stroke="' + ORANGE + '" stroke-width="6" fill="none"/>' + arrow(520, 480, 510, 530, ORANGE, 6, 1));
  s += numBox("٩٦٪", 160, 150, (u - 3.0) / 0.4, 30);
  var h = wp(0, 118); s += label(h[0] - 50, h[1], 120, 700, "الراس لتحت", ORANGE, ease((u - 2.6) / 0.6), 15);
  return s;
});
// 5: الأوكسيتوسين: من المخ للرحم
shot(5, camMove([300, 500, 1.0], [300, 520, 1.06]), function (u, d, t) {
  var s = room(t) + mama(250, FL, 1.08, t, { stand: 1, preg: 1, hand: [96, -330] });
  var hx = 250 + 6 * 1.08, hy = FL + (-518) * 1.08;
  s += pbub(hx, hy, ease((u - 0.3) / 0.4), brainS(0, 0, 0.62, t, 1));
  var P = [[hx + 4, hy + 30], [hx + 10, hy + 90], [hx + 40, hy + 160], [hx + 80, hy + 220], [hx + 110, hy + 270]];
  if (u > 0.8) s += flow(P, t, 7, HORM, 0.5, 7, ease((u - 0.8) / 1.2));
  s += pbub(390, 560, ease((u - 1.4) / 0.5), circle(0, 0, 90, "#24323a", false, 3) + G(0, 0, 0.26, labSec({ t: t, cord: false, glowU: 1, con: 0.5 + 0.5 * Math.sin(t * 4) })));
  s += tag("الأوكسيتوسين", 320, 150, (u - 1.6) / 0.4, BLUE, 32);
  return s;
});
// 6: الرحم بينقبض ويرتاح: الطلقات
shot(6, camMove([320, 500, 1.0], [320, 500, 1.04]), function (u, d, t) {
  var c = 0.5 + 0.5 * Math.sin(t * 2.6), s = paper() + sec({ t: t, con: c, glowU: c, arrowsC: c });
  s += tag("انقباض", 160, 140, (u - 0.8) / 0.4 * (c > 0.5 ? 1 : 0.999), ORANGE, 30) + tag("الطلقة", 470, 140, (u - 2.2) / 0.4, ORANGE, 30);
  return s;
});
// 7: في الأول: كل ربع ساعة ونص دقيقة
shot(7, camMove([320, 520, 1.0], [320, 520, 1.04]), function (u, d, t) {
  var s = paper() + ctgStrip(40, 300, 560, 340, t, 260, 40, ease(u / 1.2));
  s += clockS(170, 790, 90, t, 0.6) + nb("كل ١٥ دقيقة", 420, 760, (u - 1.0) / 0.4, 22) + nb("٣٠ ثانية", 420, 850, (u - 2.0) / 0.4, 22);
  s += T("الطلقات", 320, 260, 34, INK, 900);
  return s;
});
// 8: بعدين: كل ٢ لـ٣ دقايق ودقيقة كاملة
shot(8, camMove([320, 520, 1.0], [320, 520, 1.04]), function (u, d, t) {
  var g = lerp(260, 120, ease(u / 2.5)), w = lerp(40, 80, ease(u / 2.5));
  var s = paper() + ctgStrip(40, 300, 560, 340, t * 1.6, g, w, 1);
  s += clockS(170, 790, 90, t, 1.6) + nb("كل ٢-٣ دقايق", 420, 760, (u - 0.8) / 0.4, 22) + nb("دقيقة كاملة", 420, 850, (u - 2.2) / 0.4, 22);
  s += T("الطلقات", 320, 260, 34, INK, 900);
  return s;
});
// 9: كل طلقة بتشد الرقبة لفوق وتزق البيبي لتحت
shot(9, camMove([320, 500, 1.0], [320, 600, 1.25]), function (u, d, t) {
  var c = 0.5 + 0.5 * Math.sin(t * 2.6), s = paper() + sec({ t: t, con: c, eff: 0.25 * ease(u / d), desc: 0.04 * c });
  var a = wp(-110, 170), b = wp(150, 170), k = ease((u - 0.6) / 0.5);
  s += op(k, arrow(a[0] - 30, a[1] + 40, a[0] - 30, a[1] - 60, OLIVE, 6, 0.4 + 0.6 * c) + arrow(b[0] + 20, b[1] + 40, b[0] + 20, b[1] - 60, OLIVE, 6, 0.4 + 0.6 * c));
  var h = wp(0, -60); s += op(ease((u - 1.6) / 0.5), arrow(h[0], h[1], h[0], h[1] + 120, ORANGE, 8, 0.4 + 0.6 * c));
  s += tag("لفوق", 120, 820, (u - 0.8) / 0.4, OLIVE, 28) + tag("لتحت", 500, 820, (u - 1.8) / 0.4, ORANGE, 28);
  return s;
});
// 10: الرقبة بتقصر وترق لحد ما تختفي
shot(10, camMove([320, 700, 1.8], [320, 700, 2.1]), function (u, d, t) {
  var e = ease((u - 0.2) / (d - 0.6)), s = paper() + sec({ t: t, eff: lerp(0.25, 1, e), con: 0.3 + 0.3 * Math.sin(t * 2.6), glowC: 0.6 });
  s += G(0, 0, 1, '') + nb(lerp(4, 0, e).toFixed(1).replace(".", "٫").replace(/\d/g, function (q) { return "٠١٢٣٤٥٦٧٨٩"[q]; }) + " سم", 230, 880, 1, 16);
  return s;
});
// 11: بتفتح من ٠ لـ١٠ سم، قد راس البيبي
shot(11, camMove([320, 680, 1.6], [320, 660, 1.5]), function (u, d, t) {
  var dl = ease((u - 0.4) / (d - 1.2)), s = paper() + sec({ t: t, eff: 1, dil: dl, con: 0.3 + 0.3 * Math.sin(t * 2.6) });
  var n = Math.round(dl * 10);
  s += inset(440, 520, 80, circle(0, 0, 90, MUS, true, 2) + circle(0, 0, lerp(3, 70, dl), "#24323a", false, 2) + op(dl, circle(0, 0, lerp(3, 66, dl), FET, false, 1.6)), ease((u - 0.3) / 0.4));
  s += numBox(ar(n) + " سم", 440, 640, (u - 0.5) / 0.4, 18);
  return s;
});
// 12: أطول مرحلة: ١٢ ساعة أو أكتر
shot(12, camMove([320, 520, 1.0], [320, 520, 1.06]), function (u, d, t) {
  var s = paper() + clockS(320, 460, 190, t, 8);
  s += numBox(ar(counter(u, 0.3, 2.4, 0, 12)) + "+ ساعة", 320, 760, (u - 0.2) / 0.4, 30);
  s += tag("أول ولادة", 320, 200, (u - 1.0) / 0.4, BLUE, 30);
  return s;
});
// 13: الكيس بيفرقع والمية بتنزل
shot(13, camMove([320, 660, 1.45], [320, 700, 1.55]), function (u, d, t) {
  var pp = 1.4, br = u > pp, s = paper() + sec({ t: t, eff: 1, dil: 0.6, sac: br ? 0 : 1, leak: br ? ease((u - pp) / 0.5) : 0, desc: 0.05 });
  var c = wp(-10, 236); if (br) s += sparkle(c[0], c[1], t, 1 - ease((u - pp) / 0.8), 6, 60);
  s += tag("الكيس", 150, 560, (u - 0.3) / 0.4, BLUE, 26) + (br ? tag("المية بتنزل", 470, 900, (u - pp - 0.3) / 0.4, BLUE, 26) : "");
  return s;
});
// 14: الفتحة ١٠: الدفع مع كل طلقة
shot(14, camMove([320, 560, 1.1], [320, 640, 1.25]), function (u, d, t) {
  var c = 0.5 + 0.5 * Math.sin(t * 3), dsc = lerp(0.05, 0.45, ease(u / d)) + 0.03 * c;
  var s = paper() + sec({ t: t, eff: 1, dil: 1, sac: 0, desc: dsc, con: c, arrowsC: c, glowU: c });
  s += numBox("١٠ سم", 160, 160, (u - 0.2) / 0.4, 24) + tag("ادفعي!", 470, 160, (u - 1.8) / 0.4 * (c > 0.3 ? 1 : 0.999), ORANGE, 32);
  return s;
});
// 15: الحوض بيوسع شوية: الريلاكسين بيليّن الأربطة
shot(15, camMove([320, 500, 1.0], [320, 500, 1.06]), function (u, d, t) {
  var w = ease((u - 1.6) / 1.4), s = paper() + pelvisF(320, 520, 1.3, t, w, u > 1.2);
  s += tag("الحوض", 320, 230, (u - 0.3) / 0.4, OLIVE, 30) + tag("الريلاكسين", 320, 830, (u - 1.4) / 0.4, BLUE, 30);
  if (w > 0) s += op(w, arrow(150, 520, 60, 520, ORANGE, 6, w) + arrow(490, 520, 580, 520, ORANGE, 6, w));
  return s;
});
// 16: عضم الجمجمة بيركب فوق بعض والراس تصغر
shot(16, camMove([320, 500, 1.0], [320, 500, 1.06]), function (u, d, t) {
  var m = ease((u - 0.8) / 1.4), s = paper() + skullSide(320, 480, 1.6, t, m);
  s += tag("عضم الجمجمة", 320, 190, (u - 0.2) / 0.4, OLIVE, 28);
  if (m > 0) s += op(m, arrow(140, 470, 210, 470, ORANGE, 6, 1) + arrow(500, 470, 430, 470, ORANGE, 6, 1));
  s += op(ease((u - 2.0) / 0.4), '<circle cx="320" cy="470" r="' + f(lerp(200, 175, m)) + '" fill="none" stroke="' + BLUE + '" stroke-width="5" stroke-dasharray="14 10"/>') + tag("الراس تصغر", 320, 790, (u - 2.2) / 0.4, ORANGE, 28);
  return s;
});
// 17: البيبي بيلف: يدخل بجنبه، ووشه يلف ناحية ضهر أمه
shot(17, camMove([320, 500, 1.0], [320, 500, 1.04]), function (u, d, t) {
  var r = lerp(90, 0, ease((u - 2.0) / 1.8));   // ٩٠ = الوش للجنب، ٠ = الوش لضهر الأم (فوق)
  var s = paper() + inletTop(320, 500, 1.15, t, r - 90);
  s += tag("بجنبه", 140, 830, (u - 0.8) / 0.4, BLUE, 28) + tag("وشه لضهر أمه", 430, 830, (u - 3.2) / 0.4, ORANGE, 28);
  s += op(ease((u - 2.0) / 0.4) * (r > 2 ? 1 : 0), '<path d="M470 330 A220 170 0 0 0 330 270" stroke="' + ORANGE + '" stroke-width="6" fill="none"/>' + arrow(350, 272, 320, 268, ORANGE, 6, 1));
  return s;
});
// 18: الراس الأول، وبعدها كتف ورا كتف، والجسم كله
shot(18, camMove([340, 700, 1.1], [380, 800, 0.95]), function (u, d, t) {
  var dsc = lerp(0.6, 1.55, ease((u - 0.2) / (d - 0.6)));
  var s = paper() + sec({ t: t, eff: 1, dil: 1, sac: 0, desc: dsc, con: 0.4, cord: true });
  s += tag("الراس", 470, 560, (u - 0.5) / 0.4, ORANGE, 28) + tag("كتف", 470, 640, (u - 2.0) / 0.4, BLUE, 26) + tag("كتف", 470, 720, (u - 2.6) / 0.4, BLUE, 26);
  return s;
});
// 19: صدره بيتعصر، المية تطلع من الرئة، وأول نفس مع أول صرخة
shot(19, camMove([320, 500, 1.0], [320, 480, 1.08]), function (u, d, t) {
  var fi = ease((u - 2.6) / 0.8), sq = 1 - ease((u - 1.8) / 0.6), s = paper();
  s += newborn(320, 560, 1.4 * (1 - 0.04 * sq * Math.abs(Math.sin(t * 4))), t, { xr: ease((u - 0.3) / 0.4) * (1 - ease((u - 3.4) / 0.5)), fill: fi, cry: u > 3.4 });
  if (u > 0.8 && u < 2.6) for (var i = 0; i < 5; i++) { var p = (t * 0.8 + i / 5) % 1; s += op(1 - p, dropS(320 + (i - 2) * 16, 420 - p * 160, 0.45, AMND)); }
  s += tag("المية بتطلع", 150, 180, (u - 0.9) / 0.4, BLUE, 26) + (u > 3.4 ? bubble("واااء!", 480, 240, (u - 3.4) / 0.4, 36) : "") + tag("أول نفس", 320, 930, (u - 2.8) / 0.4, ORANGE, 30);
  return s;
});
// 20: الحبل السري بيتقفل ويتقص، ومفيهوش أعصاب
shot(20, camMove([320, 520, 1.0], [320, 520, 1.05]), function (u, d, t) {
  var s = paper() + newborn(170, 500, 1.15, t, {}) + tube([[210, 590], [300, 640], [420, 600], [560, 660], [700, 640]], 22, CORD) + '<path d="' + smooth([[210, 590], [300, 640], [420, 600], [560, 660], [700, 640]]) + '" stroke="' + CORDD + '" stroke-width="4" fill="none" stroke-dasharray="8 6"/>';
  s += clamp_(330, 630, 1, (u - 0.5) / 0.3, -70) + clamp_(470, 612, 1, (u - 0.9) / 0.3, -100);
  var cut = u > 2.0, op_ = cut ? 0 : 1 - Math.abs(Math.sin(t * 6)) * 0.5;
  s += G(400, 560, 1.5, scissors(0, 0, 1, cut ? 0 : op_, 0)) + (cut ? sparkle(400, 616, t, 1 - ease((u - 2.0) / 0.6), 5, 50) : "");
  s += tag("الحبل السري", 320, 200, (u - 0.2) / 0.4, OLIVE, 28);
  if (u > 3.0) s += pbub(480, 360, ease((u - 3.0) / 0.4), card(-120, -50, 240, 100) + '<path d="M-90 0 q20 -24 40 0 t40 0 t40 0 t40 0" stroke="#d9a43a" stroke-width="5" fill="none"/>' + crossMark(0, 0, 0.9, 1)) + tag("مفيش أعصاب", 480, 470, (u - 3.3) / 0.4, ORANGE, 26);
  return s;
});
// 21: خلال نص ساعة المشيمة بتنزل
shot(21, camMove([320, 520, 1.0], [330, 640, 1.15]), function (u, d, t) {
  var pl = ease((u - 1.4) / (d - 1.6)), s = paper() + sec({ t: t, eff: 1, dil: 0.6, sac: 0, noBaby: true, sh: 0.4, plac: pl * 0.95 + (pl > 0 ? 0.05 : 0), con: 0.3 + 0.3 * Math.sin(t * 3) });
  s += clockS(130, 180, 70, t, 2) + nb("نص ساعة", 290, 180, (u - 0.6) / 0.4, 20);
  var pp = pl > 0 ? along(HEADP, clamp(pl)) : [-60, 40], q = wp(pp[0], pp[1]); s += label(q[0], q[1], 560, 330, "المشيمة", OLIVE, ease((u - 0.8) / 0.8));
  return s;
});
// 22: الرحم بينقبض جامد ويقفل الأوعية
shot(22, camMove([320, 520, 1.0], [320, 520, 1.05]), function (u, d, t) {
  var sq = ease((u - 1.0) / 1.4), s = paper() + sec({ t: t, eff: 1, dil: 0.2, sac: 0, noBaby: true, sh: lerp(0.4, 0.6, sq), con: sq, glowU: sq, arrowsC: sq });
  s += inset(470, 300, 140, G(0, 0, 0.55, wallMesh(t, sq)), ease((u - 0.4) / 0.4));
  s += tag("الأوعية بتتقفل", 470, 480, (u - 2.0) / 0.4, OLIVE, 24);
  if (sq > 0.7) s += check(150, 160, (u - 3.0) / 0.4);
  return s;
});
// 23: الإنسان تقريبًا الوحيد اللي بيتولد ووشه بعيد عن أمه
shot(23, camMove([320, 520, 1.0], [320, 520, 1.05]), function (u, d, t) {
  var s = paper(), k1 = ease((u - 0.3) / 0.5), k2 = ease((u - 1.6) / 0.5);
  s += pbub(170, 470, k1, card(-140, -220, 280, 440) + monkeyFace(0, -110, 0.9) + babyHeadDir(0, 90, 1, -90, t) + arrow(0, 40, 0, -10, OLIVE, 6, 1) + T("وشه لأمه", 0, 190, 26, OLIVE, 900));
  s += pbub(470, 470, k2, card(-140, -220, 280, 440) + mama(-10, -40, 0.38, t, { smile: 1 }) + babyHeadDir(0, 90, 1, 90, t) + arrow(0, 150, 0, 195, ORANGE, 6, 1) + T("وشه بعيد", 0, 190, 26, ORANGE, 900));
  s += tag("القرد", 170, 200, (u - 0.6) / 0.4, GREY, 26) + tag("الإنسان", 470, 200, (u - 1.9) / 0.4, ORANGE, 26);
  return s;
});
// 24: من آلاف السنين الست مش بتولد لوحدها: الداية
shot(24, camMove([320, 520, 1.0], [320, 540, 1.06]), function (u, d, t) {
  var sep = 1 - ease((u - 3.6) / 0.8), s = R(-600, -600, 1840, 2000, SEPIA, 0) + '<rect x="-600" y="-600" width="1840" height="2000" fill="url(#hatch)"/>' + R(-600, FL, 1840, 600, "#c9b48a", 2);
  s += op(sep, mama(220, FL, 1.05, t, { preg: 1, hand: [96, -150] }) + flip(420, mom(420, FL, 1.0, t, { kneel: 1, hand: [60, -280], smile: 1 })));
  s += op(1 - sep, room(t) + mama(300, FL, 1.08, t, { stand: 1, smile: 1, hand: [100, -330] }) + G(400, 540, 0.45, newborn(0, 0, 1, t, {})) + sparkle(380, 520, t, 1, 6, 140));
  s += tag("الداية", 440, 330, (u - 1.6) / 0.4 * (sep > 0.3 ? 1 : 0.999), OLIVE, 30) + tag("أقدم المهن", 320, 180, (u - 2.8) / 0.4, ORANGE, 30);
  return s;
});
// 25: «ولو وصلت لحد هنا متنساش تدوس لايك وتابعنا»: كارت الصفحة، واللايك بينط، والإيد بتدوس «متابعة»
shot(25, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var tap = 2.3, pr = u > tap, s = paper() + pageCard(t, pr, pop((u - 0.1) / 0.4));
  var hp = ease((u - (tap - 0.8)) / 0.7) - ease((u - (tap + 0.3)) / 0.6), hx = lerp(600, 470, hp), hy = lerp(900, 670, hp) + (u > tap - 0.1 && u < tap + 0.1 ? 8 : 0);
  if (hp > 0.01) s += G(hx, hy, 1.1, shape("M0 0 L-8 -60 C-10 -76 8 -78 10 -62 L14 -20 L18 -30 C22 -44 38 -40 36 -26 L40 -30 C46 -42 60 -36 58 -22 L62 -24 C68 -34 82 -28 80 -14 L74 40 C70 60 54 70 34 70 L12 70 C0 60 -6 40 0 0 Z", SKINB, false, 2.4), -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap) / 0.4), 6, 170);
  s += likeIcon(130, 890, (u - 1.4) / 0.35, t);
  for (var i = 0; i < 3; i++) { var q = wrap(t * 0.7 + i / 3, 0, 1); s += op(ease((u - 1.5) / 0.3) * (1 - q), heart(130 + (i - 1) * 40, 830 - q * 120, 0.5, "#e0424b")); }
  return s;
});
