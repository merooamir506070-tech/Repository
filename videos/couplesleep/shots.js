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
    up = 150;   // رجلين أقصر: نفس تناسق أول رسمة ليها وهي قاعدة
    g += E(-26, -8, 25, 9, SKINB, 2) + shape("M-34 -240 C-46 -160 -54 -80 -58 -14 Q-32 -6 -2 -14 C0 -90 4 -160 10 -226 Z", TROUSD, true, 2.4);
    g += E(36, -8, 27, 10, SKINB, 2) + shape("M-26 -244 L38 -244 C47 -170 52 -90 56 -14 Q24 -5 -10 -14 C-10 -90 -18 -170 -26 -244 Z", TROUS, true, 2.4) + '<path d="M14 -226 C18 -150 24 -80 26 -22 M-8 -200 C-2 -140 2 -80 4 -26" stroke="' + INK + '" stroke-width="1.4" fill="none" opacity=".35"/>';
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
  if (o.smile) body += '<path d="M22 -360 q8 7 15 -1" stroke="#b8434f" stroke-width="3" fill="none" stroke-linecap="round"/>' + E(18, -366, 7, 7, "#f0a58e", 0, ' opacity=".7"');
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
// ══ رسومات فيديو نوم الزوجين (كلها جديدة) ══
// الزوجين نايمين على جنبهم ومتصورين من فوق: بروفايل راسه لفوق. (0,0) = الحوض، والوش ناحية اليمين
var DK = "#33272b", RED_ = "#c8392f", GOLDD = "#a8730f", CREAMC = "#f8f2e4", TEAL = "#2f8f86", NAVY = "#2b3a67", ROSE = "#d9657a";
var WHO = {
  m: { skin: "#eab48d", skd: "#c98a63", top: "#3f9188", topD: "#2c6c66", topL: "#63b0a6", pant: "#5b6788", pantD: "#414b68", pantL: "#7b88ab", hair: "#2c201b", hairL: "#5a4438", ln: 1 },
  w: { skin: "#f6cfb2", skd: "#d99b78", top: "#e48a8f", topD: "#b9616a", topL: "#f3b1b0", pant: "#efc9bf", pantD: "#cf9a92", pantL: "#fae3da", hair: "#8a4a2b", hairL: "#c07a4c", ln: 0 } };
function f2(n) { return (+n).toFixed(3); }
function P_(d, col, w, ex) { return '<path d="' + d + '" stroke="' + (col || INK) + '" stroke-width="' + (w || 2.4) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"' + (ex || "") + '/>'; }
function GG(x, y, s, inner, rot, sx) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ')' + (rot ? ' rotate(' + f(rot) + ')' : "") + ' scale(' + f2(s * (sx == null ? 1 : sx)) + ' ' + f2(s) + ')">' + inner + '</g>'; }
function fs(d, fill, w, col) { return '<path d="' + d + '" fill="' + fill + '" stroke="' + (col || DK) + '" stroke-width="' + (w == null ? 3 : w) + '" stroke-linejoin="round"/>'; }
function cue(i, word, nth) { var l = LN[i], w = l.text.split(" "), c = 0; for (var k = 0; k < w.length; k++) if (w[k].indexOf(word) === 0 && c++ === (nth || 0)) return l.w[k] - l.start; throw new Error("cue " + i + " " + word); }
function nk(u, i, w, d, n) { return (u - cue(i, w, n) + 0.1) / (d || 0.35); }
function lab(text, x, y, k, col, sz, bg) { k = pop(k); if (k <= 0) return ""; sz = sz || 38; var w = text.length * sz * 0.72 + 44, h = sz * 1.6; return GG(x, y, k, R(-w / 2 + 5, -h / 2 + 6, w, h, INK, 0, 12) + R(-w / 2, -h / 2, w, h, bg || CREAMC, 3, 12) + T(text, 0, sz * 0.36, sz, col || INK, 900)); }
function glo(x, y, rx, ry, id, k) { return k <= 0 ? "" : '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="url(#' + id + ')" opacity="' + f2(clamp(k)) + '"/>'; }
function ht(x, y, s, col, k) { k = pop(k == null ? 1 : k); return k <= 0 ? "" : GG(x, y, s * k, fs("M0 40 C-62 -4 -50 -50 -24 -50 C-8 -50 0 -36 0 -28 C0 -36 8 -50 24 -50 C50 -50 62 -4 0 40 Z", col || RED_, 5 / Math.max(1, s * .7), INK) + P_("M-30 -28 q4 -10 14 -10", "#ffd9d2", 6)); }
function defsC() {
  return '<defs><radialGradient id="cD"><stop offset="0" stop-color="#2a3260" stop-opacity=".38"/><stop offset=".6" stop-color="#2a3260" stop-opacity=".2"/><stop offset="1" stop-color="#2a3260" stop-opacity="0"/></radialGradient><radialGradient id="cY"><stop offset="0" stop-color="#ffd86a" stop-opacity=".95"/><stop offset="1" stop-color="#ffd86a" stop-opacity="0"/></radialGradient><radialGradient id="cR"><stop offset="0" stop-color="#ff4a30" stop-opacity=".9"/><stop offset="1" stop-color="#ff4a30" stop-opacity="0"/></radialGradient><radialGradient id="cB"><stop offset="0" stop-color="#1b2250" stop-opacity="0"/><stop offset=".55" stop-color="#1b2250" stop-opacity=".08"/><stop offset="1" stop-color="#141a40" stop-opacity=".55"/></radialGradient>'
    + '<linearGradient id="cN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#151d40"/><stop offset="1" stop-color="#3d4f86"/></linearGradient><linearGradient id="cS" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#eef1fa"/><stop offset="1" stop-color="#c6cfe6"/></linearGradient><linearGradient id="cQ" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fa3d1"/><stop offset="1" stop-color="#5b6fa3"/></linearGradient>'
    + ["m", "w"].map(function (k) { var c = WHO[k]; return '<linearGradient id="t' + k + '" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="' + c.topD + '"/><stop offset=".45" stop-color="' + c.top + '"/><stop offset="1" stop-color="' + c.topL + '"/></linearGradient><linearGradient id="h' + k + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + c.hairL + '"/><stop offset=".5" stop-color="' + c.hair + '"/><stop offset="1" stop-color="' + c.hair + '"/></linearGradient><radialGradient id="k' + k + '" cx=".6" cy=".4" r=".75"><stop offset="0" stop-color="' + c.skin + '"/><stop offset=".7" stop-color="' + c.skin + '"/><stop offset="1" stop-color="' + c.skd + '"/></radialGradient>'; }).join("") + '</defs>';
}
// ── طرف ناعم: مفاصل + أنصاف أقطار، خط واحد حواليه ──
function dv(a) { a = a / 57.2958; return [Math.cos(a), Math.sin(a)]; }
function pt(p, a, l) { var d = dv(a); return [p[0] + d[0] * l, p[1] + d[1] * l]; }
function limb(P, r, fill, hi, w) {
  var a = "", i; w = w || 3;
  for (i = 0; i < P.length; i++) { a += '<circle cx="' + f(P[i][0]) + '" cy="' + f(P[i][1]) + '" r="' + f(r[i]) + '"/>'; if (i) { var p = P[i - 1], q = P[i], l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, n = [-(q[1] - p[1]) / l, (q[0] - p[0]) / l], A = r[i - 1], B = r[i]; a += '<path d="M' + f(p[0] + n[0] * A) + ' ' + f(p[1] + n[1] * A) + ' L' + f(q[0] + n[0] * B) + ' ' + f(q[1] + n[1] * B) + ' L' + f(q[0] - n[0] * B) + ' ' + f(q[1] - n[1] * B) + ' L' + f(p[0] - n[0] * A) + ' ' + f(p[1] - n[1] * A) + ' Z"/>'; } }
  return '<g fill="' + DK + '" stroke="' + DK + '" stroke-width="' + 2 * w + '" stroke-linejoin="round">' + a + '</g><g fill="' + fill + '">' + a + '</g>' + (hi ? P_("M" + P.map(function (q, i) { return f(q[0] + r[i] * .25) + " " + f(q[1] - r[i] * .25); }).join(" L"), hi, r[1] * 0.5, ' opacity=".4"') : "");
}
function ik(S, T_, a, b, sg) { var dx = T_[0] - S[0], dy = T_[1] - S[1], d = Math.min(a + b - .5, Math.max(Math.abs(a - b) + 1, Math.hypot(dx, dy))), g = Math.atan2(dy, dx), c = Math.acos((a * a + d * d - b * b) / (2 * a * d)), e = [S[0] + a * Math.cos(g + sg * c), S[1] + a * Math.sin(g + sg * c)]; return [e, [S[0] + d * Math.cos(g), S[1] + d * Math.sin(g)]]; }
// إيد صغيرة (آخر الدراع)، صوابعها ناحية +x
function handS(p, a, c, s) { return GG(p[0], p[1], s || 1, fs("M-12 -13 C4 -18 16 -18 28 -17 C42 -16 50 -13 50 -9 C54 -7 54 -2 51 0 C53 4 50 8 46 8 C46 13 40 15 34 14 C20 18 0 17 -12 13 Z", c.skin, 2.6) + P_("M30 -8 L48 -8 M30 0 L49 0 M28 8 L45 8", c.skd, 2) + fs("M2 -13 C8 -28 22 -34 28 -30 C31 -25 22 -20 18 -11 Z", c.skin, 2.6), a); }
function footS(p, a, c, sx) { return GG(p[0], p[1], 1, fs("M-17 -20 C-20 0 -26 14 -18 24 C-8 32 14 30 34 30 C52 31 66 29 66 20 C66 12 50 10 38 4 C26 -2 18 -10 17 -22 Z", c.skin, 2.8) + P_("M52 14 q-2 6 2 8 M43 10 q-2 5 1 8", c.skd, 2), a, sx); }
// ── راس بروفايل ──  mood: calm smile sad mad snore ، open: العين مفتوحة
function headS(who, t, o) {
  var c = WHO[who], m = o.mood || "calm", s = "", w = who === "w", br = Math.sin(t * 1.5 + (w ? 1 : 0));
  if (w) s += fs("M-20 -60 C-80 -40 -108 10 -104 70 C-102 110 " + f(-122 + 2 * br) + " 150 -106 196 C-92 226 -62 218 -58 190 C-46 214 -20 206 -22 176 C-20 130 0 90 2 40 Z", "url(#hw)", 3) + P_("M-84 20 C-92 80 -88 130 -84 190 M-60 30 C-66 90 -52 130 -44 180 M-34 50 C-40 90 -36 120 -30 150", c.hairL, 4, ' opacity=".7"');
  s += fs("M-36 104 L-32 60 C-66 50 -78 14 -76 -14 C-74 -62 -38 -86 4 -86 C44 -86 66 -62 68 -30 C68 -20 65 -13 68 -5 C72 5 " + (w ? "79 12 82 19 C83 25 78 28 72 28" : "82 13 86 21 C88 28 81 31 73 30") + " C72 34 77 37 78 42 C78 46 74 47 " + (m === "snore" ? "66 50 C70 56 74 60 70 66" : "72 49 C76 52 76 57 72 61") + " C68 63 69 67 68 72 C66 82 54 88 42 87 C28 86 20 82 14 78 L20 110 Z", "url(#k" + who + ")", 3);
  s += '<path d="M14 78 C4 74 -8 66 -14 56 L-32 62 L-35 100 C-20 92 0 84 14 78 Z" fill="' + c.skd + '" opacity=".45"/>';
  s += '<ellipse cx="42" cy="30" rx="17" ry="12" fill="#ee6f5c" opacity="' + (w ? .36 : .22) + '"/>';
  if (!w) s += '<path d="M-6 14 L6 16 C10 38 24 50 44 46 C54 39 66 37 76 40 L73 47 L60 51 L73 57 C71 62 69 66 69 72 C66 84 54 90 42 89 C22 88 0 78 -6 48 Z" fill="' + c.hair + '" opacity=".82"/>';
  if (w) s += '<path d="M78 40 C72 38 64 42 60 49 C64 58 70 60 75 57 C77 53 75 50 72 49 C76 47 79 45 78 40 Z" fill="#cf5660"/>';
  if (m === "snore") s += E(68, 53, 9, 9, "#7a2b2b", 2.4); else s += P_(m === "smile" ? "M73 49 C64 51 56 47 51 39" : m === "sad" || m === "mad" ? "M72 49 C64 49 58 52 54 58" : "M73 49 C66 50 62 50 58 48", "#6e2a2a", 4);
  // عين
  if (o.open) s += fs("M36 -4 C44 -18 58 -18 63 -8 C60 2 48 6 36 -4 Z", "#fffaf2", 2.4) + circle(f(54 + (o.look || 0)), -6, 6.4, w ? "#5f7a45" : "#5a3a22", false, 1.4) + circle(55, -7, 2.4, "#140d0a", false, 0) + P_("M34 -5 C44 -20 58 -20 65 -10", DK, 4.4);
  else s += P_("M35 -7 C42 3 56 4 63 -5", DK, 4.4) + (w ? P_("M40 0 l-5 7 M49 3 l-2 8 M58 1 l3 7", DK, 3) : "");
  s += P_(m === "mad" ? "M34 -30 L64 -18" : m === "sad" ? "M34 -24 Q48 -34 64 -32" : "M34 -27 Q50 -38 66 -28", c.hair, w ? 5 : 8);
  // شعر
  if (w) s += fs("M70 -32 C60 -52 40 -54 26 -42 C8 -26 10 8 0 36 C-10 64 -24 70 -38 66 C-76 60 -98 30 -98 -14 C-96 -72 -50 -104 8 -102 C56 -100 82 -70 70 -32 Z", "url(#hw)", 3) + P_("M52 -64 C20 -78 -30 -66 -52 -20 M30 -62 C0 -56 -24 -28 -26 20 M-70 -50 C-86 -20 -82 20 -66 44", c.hairL, 4, ' opacity=".8"');
  else s += fs("M-12 12 C-10 -4 -2 -14 6 -12 C10 -30 18 -42 32 -44 C48 -46 62 -46 70 -36 C76 -52 74 -66 66 -74 C66 -88 48 -102 28 -98 C10 -110 -24 -106 -38 -94 C-62 -88 -82 -64 -82 -38 C-94 -14 -84 22 -66 40 C-58 50 -46 56 -36 58 C-32 42 -28 30 -26 16 Z", "url(#hm)", 3) + P_("M58 -70 C40 -82 18 -78 0 -66 M30 -84 C0 -92 -36 -76 -54 -44 M-64 -24 C-66 0 -58 20 -46 34", c.hairL, 4, ' opacity=".7"');
  s += fs("M-22 2 C-26 -12 -8 -18 -2 -6 C2 4 -6 12 -8 22 C-14 30 -22 24 -20 14 Z", c.skin, 2.6) + P_("M-16 0 q8 -6 8 4 q-4 4 -4 10", c.skd, 2.4) + (w ? circle(-12, 28, 4.4, "#fff3c8", false, 1.6) : "");
  return s;
}
// ── الجسم ── بوز: tr ميل الجذع، hd ميل الراس، th/sh زوايا الرجلين (1 القريبة)، h1/h2 مكان الإيد، e1/e2 اتجاه الكوع، a1/a2 زاوية الكف
var PS = {
  side: { tr: -92, hd: 4, th1: 50, sh1: 128, th2: 66, sh2: 112, h1: [92, -262], h2: [86, -318], e1: 1, e2: 1, a1: -70, a2: -80 },
  hugs: { tr: -94, hd: 8, th1: 30, sh1: 140, th2: 44, sh2: 128, h1: [66, -130], h2: [60, -160], e1: 1, e2: 1, a1: -160, a2: -150 },   // متكوّر ومكشر
  strt: { tr: -90, hd: 2, th1: 76, sh1: 104, th2: 84, sh2: 98, h1: [88, -250], h2: [84, -316], e1: 1, e2: 1, a1: -60, a2: -80 },
  spoon: { tr: -92, hd: 4, th1: 52, sh1: 124, th2: 64, sh2: 112, h1: [150, -120], h2: [110, -330], e1: 1, e2: 1, a1: 10, a2: -60 },
  reach: { tr: -90, hd: 2, th1: 62, sh1: 116, th2: 76, sh2: 104, h1: [170, -150], h2: [84, -316], e1: 1, e2: 1, a1: 0, a2: -80 }
};
function mixP(A, B, k) { k = clamp(k); var P = {}, j; for (j in A) P[j] = A[j].length ? [lerp(A[j][0], B[j][0], k), lerp(A[j][1], B[j][1], k)] : lerp(A[j], B[j], k); return P; }
function wP(P, o) { var q = {}, j; for (j in P) q[j] = P[j]; for (j in o) q[j] = o[j]; return q; }
// بيرجع {b: كل الجسم، a: الدراع القريب} عشان الدراع يتحط فوق الشريك
function slp(who, P, t, o) {
  o = o || {}; var c = WHO[who], w = who === "w", tl = w ? 192 : 208, TH = w ? 168 : 180, SH_ = w ? 152 : 164, br = Math.sin(t * 1.5 + (w ? 1 : 0)), g = "", H = [0, 0], r = P.tr + 90;
  var S = pt(H, P.tr, tl), sh = pt(S, P.tr + 180, 14), C = pt(pt(S, P.tr + 4, 34), P.tr + P.hd + 6, w ? 48 : 52);
  function leg(a, b, bk) { var K = pt(H, a, TH), A = pt(K, b, SH_), sd = pt(A, b, 6); return footS(sd, b - 90 + (P.ft || 24), c) + limb([H, K, A], w ? [47, 33, 23] : [46, 35, 24], bk ? c.pantD : c.pant, c.pantL) + (c.ln ? P_("M" + f(pt(H, a + 8, 50)[0]) + " " + f(pt(H, a + 8, 50)[1]) + " L" + f(pt(K, a, -10)[0]) + " " + f(pt(K, a, -10)[1]) + " L" + f(pt(A, b, -6)[0]) + " " + f(pt(A, b, -6)[1]), c.pantD, 3, ' opacity=".7"') : dotsL(H, K, A, c)); }
  function arm(h, e, a, bk) { var q = ik(sh, h, w ? 98 : 106, w ? 92 : 100, e), E_ = q[0], W = q[1], col = bk ? c.topD : c.top; return handS(W, a, c, w ? .86 : 1) + (w ? limb([sh, E_, W], [25, 21, 17], col, bk ? null : c.topL) + "" : limb([E_, W], [20, 14], c.skin) + limb([sh, lp(sh, E_, .86)], [30, 26], col, null)); }
  g += arm(P.h2, P.e2, P.a2, 1);
  g += leg(P.th2, P.sh2, 1);
  g += limb([pt(S, P.tr, -10), pt(S, P.tr + 6, 34)], [24, 22], c.skd, null);
  // الجذع
  var k = tl / 200, B = [[-34, -208], [-52, -160 * 1], [-45, -92], [-54, -20], [-50, 30], [-10, 52], [38, 34], [44, -18], [w ? 34 : 42, -74], [(w ? 54 : 47) + 2 * br, -130], [32, -192], [2, -214]].map(function (q) { var a = r / 57.3, x = q[0] * (w ? .94 : 1.04), y = q[1] * k; return [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)]; });
  var d = closedC(B), L1 = leg(P.th1, P.sh1);
  g += L1 + fs(d, "url(#t" + who + ")", 3) + '<path d="' + d + '" fill="url(#hatch)" opacity=".5"/>';
  g += GG(0, 0, 1, P_("M-50 20 C-20 34 20 32 42 16", c.topD, 3) + P_("M-34 -60 q20 14 44 6 M-38 -110 q14 10 30 8", c.topD, 3, ' opacity=".6"') + (w ? P_("M30 " + f(-188 * k) + " q-16 -14 -26 -24", "#fff4ea", 5) : ""), r);
  g += GG(C[0], C[1], w ? .76 : .8, headS(who, t, o), P.tr + 90 + P.hd);
  return { b: g, a: arm(P.h1, P.e1, P.a1) };
}
function dotsL(H, K, A, c) { var s = "", i; for (i = 1; i < 6; i++) { var p = lp(H, K, i / 6), q = lp(K, A, i / 6); s += circle(p[0] + (i % 2 ? 9 : -9), p[1], 3.4, "#fff", false, 0) + circle(q[0] + (i % 2 ? 6 : -6), q[1], 3, "#fff", false, 0); } return s.replace(/stroke-width="2"/g, 'stroke-width="0"'); }
function closedC(P) { var n = P.length, d = "M" + f(P[0][0]) + " " + f(P[0][1]), i; for (i = 0; i < n; i++) { var a = P[(i + n - 1) % n], b = P[i], c = P[(i + 1) % n], e = P[(i + 2) % n]; d += " C" + f(b[0] + (c[0] - a[0]) / 6) + " " + f(b[1] + (c[1] - a[1]) / 6) + " " + f(c[0] - (e[0] - b[0]) / 6) + " " + f(c[1] - (e[1] - b[1]) / 6) + " " + f(c[0]) + " " + f(c[1]); } return d + " Z"; }
// وضعية = {m:{x,y,sx,r,P}, w:{...}, top:"m"|"w" (مين فوق)}  sx = اتجاه الوش (1 يمين، -1 شمال)
var LAY = {
  back: { m: { x: 258, y: 560, sx: -1, r: 0, P: PS.side }, w: { x: 388, y: 566, sx: 1, r: 0, P: PS.side }, top: "w" },
  backT: { m: { x: 268, y: 560, sx: -1, r: 0, P: PS.side }, w: { x: 366, y: 566, sx: 1, r: 0, P: PS.side }, top: "w" },
  apart: { m: { x: 150, y: 560, sx: -1, r: 0, P: PS.strt }, w: { x: 490, y: 566, sx: 1, r: 0, P: PS.strt }, top: "w" },
  spoon: { m: { x: 210, y: 556, sx: 1, r: 0, P: PS.spoon }, w: { x: 312, y: 580, sx: 1, r: 0, P: PS.side }, top: "w", over: "m" },
  face: { m: { x: 212, y: 560, sx: 1, r: 0, P: PS.strt }, w: { x: 428, y: 566, sx: -1, r: 0, P: PS.strt }, top: "w" },
  tang: { m: { x: 244, y: 556, sx: 1, r: 0, P: wP(PS.strt, { h1: [150, -110], a1: 30, h2: [150, -290], th1: 84, sh1: 96, th2: 72, sh2: 110 }) }, w: { x: 372, y: 592, sx: -1, r: 0, P: wP(PS.strt, { h1: [140, -150], a1: -10, th1: 48, sh1: 120, h2: [70, -250] }) }, top: "w", over: "m" }
};
function mixL(A, B, k) { k = ease(k); function q(a, b) { return { x: lerp(a.x, b.x, k), y: lerp(a.y, b.y, k), sx: lerp(a.sx, b.sx, k), r: lerp(a.r, b.r, k), P: mixP(a.P, b.P, k) }; } return { m: q(A.m, B.m), w: q(A.w, B.w), top: k < .5 ? A.top : B.top, over: k < .5 ? A.over : B.over }; }
function couple(Y, t, o) {
  o = o || {}; var g = "", R_ = {}, ord = Y.top === "w" ? ["m", "w"] : ["w", "m"];
  ["m", "w"].forEach(function (k) { var q = Y[k], sx = Math.abs(q.sx) < .5 ? (q.sx < 0 ? -.5 : .5) : q.sx, r = slp(k, q.P, t, o[k] || {}); R_[k] = { b: GG(q.x, q.y, 1, r.b, q.r, sx), a: GG(q.x, q.y, 1, r.a, q.r, sx), s: '<ellipse cx="' + f(q.x) + '" cy="' + f(q.y - 30) + '" rx="150" ry="400" fill="url(#cD)"/>' }; });
  g += R_.m.s + R_.w.s;
  ord.forEach(function (k) { g += R_[k].b + (Y.over === k ? "" : R_[k].a) + (o.mid && k === ord[0] ? o.mid : ""); });
  return g + (Y.over ? R_[Y.over].a : "");
}
// ── السرير من فوق ──
function pil(x, y, w, h, col, rot) { var a = w / 2, b = h / 2; return GG(x, y, 1, fs("M" + -a + " " + -b + " C" + -a * .4 + " " + -b * 1.25 + " " + a * .4 + " " + -b * 1.25 + " " + a + " " + -b + " C" + a * .92 + " " + -b * .3 + " " + a * .92 + " " + b * .3 + " " + a + " " + b + " C" + a * .4 + " " + b * 1.25 + " " + -a * .4 + " " + b * 1.25 + " " + -a + " " + b + " C" + -a * .92 + " " + b * .3 + " " + -a * .92 + " " + -b * .3 + " " + -a + " " + -b + " Z", col || "#fbf8f0", 3.4) + P_("M" + -a * .8 + " " + -b * .6 + " q" + a * .2 + " " + b * .4 + " " + a * .1 + " " + b * .9 + " M" + a * .8 + " " + b * .6 + " q" + -a * .2 + " " + -b * .4 + " " + -a * .1 + " " + -b * .9, "#c9c2b4", 4), rot); }
function bedT(t, o) {
  o = o || {}; var s = defsC() + '<rect x="-900" y="-900" width="2440" height="2900" fill="' + (o.floor || "#a87b58") + '"/>', i;
  for (i = 0; i < 12; i++) s += P_("M" + (-500 + i * 140) + " -900 V2000", "#8c6244", 4); s += '<rect x="-900" y="-900" width="2440" height="2900" fill="url(#hatch)" opacity=".5"/>';
  s += R(-190, 620, 1020, 760, o.rug || "#c96f5a", 4, 40) + R(-166, 644, 972, 712, "none", 4, 30, ' stroke-dasharray="16 12"');
  [-112, 752].forEach(function (x, k) { s += R(x - 74, 70, 148, 150, "#7a5238", 4, 12) + R(x - 62, 82, 124, 126, "#94664a", 2, 8) + (k ? R(x - 40, 110, 62, 84, "#3f6f9a", 3, 5) + R(x - 32, 118, 46, 68, "#f8f2e4", 0, 2) + circle(x + 42, 110, 14, "#cfe6ee", false, 3) : glo(x, 140, 240, 240, "cY", .75 + .08 * Math.sin(t * 3)) + circle(x, 142, 50, "#f4d27a", false, 4) + circle(x, 142, 22, "#fff3cf", false, 2.4)); });
  s += R(-900, -900, 2440, 930, o.wall || "#dcc9a6", 0) + '<rect x="-900" y="-900" width="2440" height="930" fill="url(#hatch)" opacity=".5"/>' + R(-900, 6, 2440, 26, "#f4ecd8", 3.4);
  s += R(0, 46, 640, 64, "#6b4630", 4, 18) + R(14, 90, 612, 1000, "#35406b", 0, 30) + R(8, 84, 612, 1000, o.sheet || "url(#cS)", 4, 30);
  s += P_("M60 700 q40 60 10 150 M590 640 q-40 70 -10 170 M300 820 q40 30 90 0 M230 440 q-20 40 0 90", "#a9b4d2", 5);
  if (!o.nopil) s += pil(166, 246, 268, 170) + pil(474, 246, 268, 170);
  return s;
}
function quilt(y, t) { return fs("M-4 " + y + " C120 " + (y + 26) + " 220 " + (y - 20) + " 330 " + (y + 8) + " C450 " + (y + 30) + " 540 " + (y - 14) + " 636 " + y + " V1300 H-4 Z", "url(#cQ)", 4) + P_("M0 " + (y + 34) + " C120 " + (y + 60) + " 220 " + (y + 14) + " 330 " + (y + 42) + " C450 " + (y + 64) + " 540 " + (y + 20) + " 632 " + (y + 34), "#dfe6f7", 9) + P_("M110 " + (y + 70) + " q20 80 -10 200 M330 " + (y + 80) + " q-20 80 10 200 M530 " + (y + 70) + " q24 90 0 200", "#48598a", 4); }
function night(k) { return '<rect x="-900" y="-900" width="2440" height="2900" fill="#26306b" opacity="' + f2(.09 * (k == null ? 1 : k)) + '"/><ellipse cx="320" cy="520" rx="720" ry="900" fill="url(#cB)" opacity="' + f2(.75 * (k == null ? 1 : k)) + '"/>'; }
function topV(Y, t, o) { o = o || {}; return bedT(t, o) + (o.under || "") + couple(Y, t, o) + (o.noq ? "" : quilt(o.qy || 900, t)) + (o.over || "") + night(o.nt); }
// كارت صغير فيه سرير: ركن وعرض
function miniB(x, y, w, h, Y, t, o, k) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; var z = w / (o && o.vw || 640), d = "M14 0 H" + (w - 14) + " Q" + w + " 0 " + w + " 14 V" + (h - 14) + " Q" + w + " " + h + " " + (w - 14) + " " + h + " H14 Q0 " + h + " 0 " + (h - 14) + " V14 Q0 0 14 0 Z"; return GG(x + w / 2, y + h / 2, k, '<g transform="translate(' + f(-w / 2) + ' ' + f(-h / 2) + ')">' + '<path d="' + d + '" transform="translate(6 7)" fill="' + INK + '"/>' + clipD(d, GG(w / 2, 0, z, '<g transform="translate(-320 ' + f(-(o && o.vy != null ? o.vy : 90)) + ')">' + topV(Y, t, o) + '</g>')) + '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="5"/></g>'); }
// ── راس من الأمام (منظر من آخر السرير) ──
function headF(who, t, o) {
  o = o || {}; var c = WHO[who], w = who === "w", s = "", m = o.mood || "calm", sn = m === "snore" ? .5 + .5 * Math.sin(t * 2.6) : 0;
  if (w) s += fs("M-20 -96 C-96 -92 -112 -20 -106 40 C-104 84 -132 112 -112 150 C-84 166 -58 140 -60 104 L60 104 C58 140 84 166 112 150 C132 112 104 84 106 40 C112 -20 96 -92 20 -96 Z", "url(#hw)", 3.4) + P_("M-88 10 C-96 60 -104 100 -96 140 M88 10 C96 60 104 100 96 140", c.hairL, 5);
  s += limb([[0, 60], [0, 120]], [32, 36], c.skd, null);
  if (!w) s += E(-77, 6, 15, 22, c.skin, 3) + E(77, 6, 15, 22, c.skin, 3);
  s += fs(w ? "M-70 -20 C-72 -70 -40 -88 0 -88 C40 -88 72 -70 70 -20 C70 30 44 84 0 86 C-44 84 -70 30 -70 -20 Z" : "M-76 -20 C-78 -72 -44 -90 0 -90 C44 -90 78 -72 76 -20 C78 28 64 62 40 80 C20 92 -20 92 -40 80 C-64 62 -78 28 -76 -20 Z", "url(#k" + who + ")", 3.4);
  s += '<ellipse cx="-42" cy="26" rx="17" ry="11" fill="#ee6f5c" opacity=".3"/><ellipse cx="42" cy="26" rx="17" ry="11" fill="#ee6f5c" opacity=".3"/>';
  if (!w) s += '<path d="M-75 6 C-66 30 -50 32 -34 34 C-20 28 20 28 34 34 C50 32 66 30 75 6 C76 40 62 66 40 80 C20 92 -20 92 -40 80 C-62 66 -76 40 -75 6 Z" fill="' + c.hair + '" opacity=".82"/>';
  s += P_("M4 -4 C10 10 12 18 6 20 C0 23 -6 22 -9 19", c.skd, 4);
  [-1, 1].forEach(function (q) { s += o.open ? fs("M" + q * 18 + " -6 C" + q * 24 + " -20 " + q * 46 + " -20 " + q * 52 + " -4 C" + q * 44 + " 6 " + q * 26 + " 6 " + q * 18 + " -6 Z", "#fffaf2", 2.6) + circle(q * 35 + (o.look || 0), -6, 8, w ? "#5f7a45" : "#5a3a22", false, 1.6) + circle(q * 35 + (o.look || 0), -6, 3.4, "#140d0a", false, 0) : P_("M" + q * 18 + " -6 Q" + q * 34 + " 8 " + q * 52 + " -6", DK, 5) + (w ? P_("M" + q * 28 + " 1 l" + q * 2 + " 8 M" + q * 38 + " 1 l" + q * 4 + " 8 M" + q * 47 + " -3 l" + q * 6 + " 6", DK, 3) : ""); s += P_(m === "mad" ? "M" + q * 14 + " -24 L" + q * 52 + " -38" : m === "sad" ? "M" + q * 16 + " -40 L" + q * 52 + " -28" : "M" + q * 16 + " -30 Q" + q * 34 + " -44 " + q * 54 + " -30", c.hair, w ? 6 : 9); });
  if (m === "snore") s += E(0, 54, 15 + 4 * sn, 8 + 11 * sn, "#7a2b2b", 3) + P_("M-9 " + f(58 + 9 * sn) + " q9 -7 18 0", "#d97a7a", 6);
  else if (w) s += fs("M-20 49 C-10 42 -4 44 0 47 C4 44 10 42 20 49 C12 60 -12 60 -20 49 Z", "#cf5660", 2) + P_(m === "sad" || m === "mad" ? "M-20 54 Q0 42 20 54" : "M-22 47 Q0 56 22 47", "#7a2b33", 3); else s += P_(m === "smile" ? "M-24 48 Q0 66 24 48" : m === "sad" || m === "mad" ? "M-20 60 Q0 46 20 60" : "M-18 52 Q0 58 18 52", "#f0b79a", 6);
  if (w) s += fs("M-4 -92 C-50 -100 -84 -66 -80 0 C-66 -12 -50 -44 -4 -66 C50 -44 66 -12 80 0 C84 -66 50 -100 -4 -92 Z", "url(#hw)", 3.2) + P_("M-60 -50 C-46 -70 -26 -80 -8 -82 M60 -50 C46 -70 26 -80 8 -82", c.hairL, 4); else s += fs("M-79 -8 C-90 -60 -66 -104 -20 -106 C0 -118 50 -108 62 -92 C84 -78 88 -40 79 -8 C74 -24 68 -40 60 -50 C30 -40 -20 -44 -46 -58 C-62 -48 -72 -30 -79 -8 Z", "url(#hm)", 3.2) + P_("M-50 -74 C-20 -92 20 -90 48 -74 M-62 -50 C-56 -70 -40 -84 -20 -92", c.hairL, 4);
  return s;
}
function moonW(x, y, w, h, t) { var i, g = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="url(#cN)"/>'; for (i = 0; i < 12; i++) g += '<circle cx="' + f(x + hash(i) * w) + '" cy="' + f(y + hash(i + 20) * h) + '" r="' + f(1.6 + 2 * hash(i + 5)) + '" fill="#fff6d8" opacity="' + f2(.4 + .6 * Math.abs(Math.sin(t * 1.4 + i))) + '"/>'; g += fs("M" + (x + w * .7) + " " + (y + 24) + " a34 34 0 1 0 22 58 a28 28 0 1 1 -22 -58 Z", "#ffe9a8", 2.6); return R(x - 14, y - 14, w + 28, h + 28, "#8c5c3c", 4, 6) + g + P_("M" + (x + w / 2) + " " + y + " V" + (y + h) + " M" + x + " " + (y + h / 2) + " H" + (x + w), "#8c5c3c", 9) + R(x - 30, y + h + 12, w + 60, 18, "#8c5c3c", 3.4, 4); }
// السرير من آخره: راسين على المخدات ولحاف. o.m/o.w: خيارات الراس، dx تقارب
function bedFr(t, o) {
  o = o || {}; var bm = 5 * Math.sin(t * 1.5), bw = 5 * Math.sin(t * 1.5 + (o.sync ? 0 : 1.6)), dx = o.dx == null ? 118 : o.dx, s = defsC() + '<rect x="-900" y="-900" width="2440" height="2900" fill="' + (o.wall || "#56618f") + '"/>', i;
  for (i = 0; i < 16; i++) s += P_("M" + (-500 + i * 110) + " -900 V720", "#4b5582", 5);
  s += '<rect x="-900" y="-900" width="2440" height="2900" fill="url(#hatch)" opacity=".5"/>' + (o.back || (moonW(400, 110, 180, 200, t) + R(70, 130, 170, 130, "#6b4630", 4, 4) + R(84, 144, 142, 102, "#f4e7cf", 2.4) + ht(155, 198, .7, ROSE)));
  s += R(-900, 980, 2440, 900, "#8a6247", 0) + line(-900, 980, 1540, 980, INK, 4);
  s += R(-20, 420, 680, 420, "#7a4f36", 4.4, 46) + R(8, 448, 624, 380, "#946247", 3, 30) + P_("M164 450 V700 M320 450 V700 M476 450 V700", "#6b4430", 5);
  s += R(-14, 660, 668, 250, "#eef1fa", 4, 20) + pil(168, 600, 300, 180) + pil(472, 600, 300, 180);
  var mm = o.m || {}, ww = o.w || {};
  s += GG(320 - dx, 592 + bm * .3, 1.02, headF("m", t, mm), mm.rot || 0) + GG(320 + dx, 600 + bw * .3, .96, headF("w", t, ww), ww.rot || 0);
  s += o.mid || "";
  s += fs("M-26 760 C40 " + f(706 + bm) + " 110 " + f(686 + bm) + " " + f(320 - dx) + " " + f(688 + bm) + " C" + f(320 - dx * .35) + " " + f(690 + bm) + " 300 728 320 730 C340 728 " + f(320 + dx * .35) + " " + f(694 + bw) + " " + f(320 + dx) + " " + f(692 + bw) + " C540 " + f(690 + bw) + " 610 710 666 760 V1030 H-26 Z", "url(#cQ)", 4.4) + P_("M-20 800 C40 " + f(746 + bm) + " 110 " + f(726 + bm) + " " + f(320 - dx) + " " + f(728 + bm) + " C" + f(320 - dx * .35) + " 730 300 768 320 770 C340 768 " + f(320 + dx * .35) + " " + f(734 + bw) + " " + f(320 + dx) + " " + f(732 + bw) + " C540 730 610 750 660 800", "#dfe6f7", 11) + P_("M100 780 q20 100 -10 240 M250 790 q-10 110 10 230 M390 790 q20 100 0 230 M550 780 q-20 110 10 240", "#48598a", 4.4);
  s += R(-30, 1024, 700, 30, "#6b4630", 4, 8);
  return s + (o.over || "") + night(o.nt == null ? .8 : o.nt);
}
// ── كف كبير من فوق (ضهر الإيد)، صوابعه ناحية +x ──  sp: فتحة الصوابع
function bigH(who, sp, o) {
  var c = WHO[who], s = "", i, sl = who === "w" ? c.top : null, k = who === "w" ? .88 : 1; sp = sp == null ? 1 : sp;
  s += limb([[-420, 0], [-70, 0]], who === "w" ? [78, 66] : [62, 48], sl || c.skin, null, 3.6) + (sl ? R(-92, -72, 34, 144, c.topL, 3.6, 12) + limb([[-62, 0], [-40, 0]], [42, 44], c.skin, null, 3.6) : "");
  s += limb([[10, -58], [78, -108 - 8 * sp], [128, -118 - 20 * sp]], [30, 22, 17], c.skin, null, 3.6) ;
  var F_ = [[-44, -9, 128], [-15, -2, 146], [15, 4, 136], [43, 12, 108]];
  F_.forEach(function (q) { var b = [112, q[0]], m = pt(b, q[1] * sp, q[2] * .5), e = pt(b, q[1] * sp + 2, q[2]); s += limb([b, m, e], [19, 17, 14], c.skin, null, 3.6) + GG(e[0], e[1], 1, fs("M-8 -8 C4 -11 13 -8 13 0 C13 8 4 11 -8 8 Z", who === "w" ? "#d9485c" : "#f8dcc6", 2), q[1] * sp) + P_("M" + f(m[0] - 4) + " " + f(m[1] - 7) + " q5 7 0 14", c.skd, 3); });
  s += fs("M-60 -44 C-20 -62 50 -70 112 -62 C130 -40 132 40 112 60 C50 68 -20 60 -60 44 Z", c.skin, 0) + P_("M-50 -46 C-20 -60 0 -62 14 -64 M-50 46 C-10 60 50 68 112 62", DK, 3.6) + P_("M84 -40 q12 2 20 -2 M86 -12 q12 2 20 -2 M86 18 q12 2 20 -2 M84 42 q10 2 18 -2", c.skd, 4) + P_("M-10 -30 C20 -30 50 -38 76 -40 M-10 0 C20 2 50 -8 78 -12 M-10 24 C20 28 50 20 78 18", c.skd, 3, ' opacity=".5"');
  if (who === "w" && !(o && o.noring)) s += R(128, 4, 12, 30, "#f0c04a", 2.4, 4) + circle(134, 2, 7, "#dff4fa", false, 2);
  return GG(0, 0, k, s);
}
// مقياس سعادة: قلب بيتملّي
var HM = 0;
function heartM(x, y, s, p, t, col, k, txt) { k = pop(k); if (k <= 0) return ""; var d = "M0 96 C-150 -6 -128 -118 -60 -118 C-20 -118 0 -86 0 -68 C0 -86 20 -118 60 -118 C128 -118 150 -6 0 96 Z", yy = lerp(96, -118, p), w = "M-160 " + f(yy) + " q40 " + f(-12 * Math.sin(t * 3)) + " 80 0 t80 0 t80 0 t80 0 V120 H-160 Z"; return GG(x, y, s * k, '<path d="' + d + '" transform="translate(7 8)" fill="' + INK + '"/>' + fs(d, "#fff6ee", 0) + clipD(d, '<path d="' + w + '" fill="' + col + '"/>' + P_("M-82 -74 q8 -20 28 -20", "#fff", 11, ' opacity=".7"')) + P_(d, INK, 6) + '<text x="0" y="18" text-anchor="middle" style="font:900 74px Noto Sans Arabic;fill:#fff;stroke:#2a2622;stroke-width:11px;paint-order:stroke">' + (txt || Math.round(p * 100) + "%") + '</text>'); }
// مسطرة/متر أفقي
function tapeM(x1, x2, y, k, t) { var x = lerp(x1, x2, k), s = R(x1, y - 26, Math.max(1, x - x1), 52, "#ffd24a", 4, 4), i, n = Math.floor((x - x1) / 14); for (i = 1; i < n; i++) s += line(x1 + i * 14, y - 26, x1 + i * 14, y - 26 + (i % 5 ? 14 : 26), INK, 3); return s + R(x - 6, y - 32, 12, 64, "#9aa4ab", 3, 3) + R(x1 - 56, y - 44, 70, 88, "#d8452f", 4, 16) + circle(x1 - 22, y, 20, "#f8f2e4", false, 4); }
function stormC(x, y, s, t, k) { k = pop(k); if (k <= 0) return ""; var fl = Math.sin(t * 9) > .2, g = (fl ? fs("M-6 50 L-46 128 L-14 122 L-34 190 L40 96 L6 102 L26 50 Z", "#ffd24a", 4) : "") + fs("M-120 50 C-170 44 -168 -20 -116 -22 C-112 -76 -40 -92 -10 -54 C24 -96 104 -74 104 -20 C156 -18 158 48 112 52 Z", "#4c4f68", 4.4) + P_("M-90 20 q30 18 60 0 M10 4 q34 20 66 -2", "#7c8099", 6), i; return GG(x, y + 5 * Math.sin(t * 2), s * k, g); }
function zz(x, y, t, n, col, s) { var g = "", i; n = n || 3; for (i = 0; i < n; i++) { var p = wrap(t * .4 + i / n, 0, 1); g += '<g opacity="' + f2(Math.sin(p * 3.14)) + '">' + GG(x + p * 60 + 8 * Math.sin(p * 9), y - p * 130, (.5 + p * .8) * (s || 1), '<text text-anchor="middle" style="font:900 64px Noto Sans Arabic;fill:' + (col || "#fff") + ';stroke:#2a2622;stroke-width:8px;paint-order:stroke">Z</text>', -12) + '</g>'; } return g; }
function catT(x, y, s, t) { var b = 1 + .025 * Math.sin(t * 2); return GG(x, y, s, P_("M52 52 C96 76 70 112 20 104 C-4 100 -30 96 -52 84", DK, 30) + P_("M52 52 C96 76 70 112 20 104 C-4 100 -30 96 -52 84", "#e08a3c", 23) + '<g transform="scale(' + f2(b) + ')">' + fs("M-70 30 C-80 -40 -20 -80 36 -62 C92 -42 92 50 40 76 C-4 92 -60 80 -70 30 Z", "#ee9a48", 4) + P_("M20 -62 q-4 20 8 34 M50 -52 q-10 18 2 34 M76 -20 q-22 6 -24 20", "#b9611f", 8) + '</g>' + fs("M-78 20 L-92 -26 L-56 -14 C-44 -18 -32 -18 -22 -14 L8 -30 L2 18 C2 48 -20 60 -40 60 C-62 60 -80 46 -78 20 Z", "#f3a957", 4) + P_("M-62 22 q8 8 16 0 M-28 22 q8 8 16 0 M-42 36 q4 5 8 0", DK, 4) + P_("M-82 34 h-26 M-80 44 l-24 8 M4 34 h24 M2 44 l22 8", DK, 2.4) + P_("M-50 -6 v12 M-38 -8 v14 M-26 -6 v12", "#b9611f", 5)); }
function spB(x, y, w, h, k, inner, tail) { k = pop(k); if (k <= 0) return ""; var q = tail || -1, d = "M" + -w / 2 + " " + (-h / 2 + 30) + " q0 -30 30 -30 H" + (w / 2 - 30) + " q30 0 30 30 V" + (h / 2 - 30) + " q0 30 -30 30 H" + (q * w * .2 + 22) + " L" + q * w * .36 + " " + (h / 2 + 44) + " L" + (q * w * .2 - 22) + " " + h / 2 + " H" + (-w / 2 + 30) + " q-30 0 -30 -30 Z"; return GG(x, y, k, '<path d="' + d + '" transform="translate(5 6)" fill="' + INK + '"/>' + fs(d, "#fffdf6", 4) + inner); }
function plain(c, c2) { return defsC() + '<rect x="-900" y="-900" width="2440" height="2900" fill="' + c + '"/><rect x="-900" y="-900" width="2440" height="2900" fill="url(#hatch)" opacity=".4"/>' + (c2 ? '<circle cx="320" cy="500" r="400" fill="' + c2 + '"/>' : ""); }
// ══ المشاهد (نفس ترتيب script.txt، من 0) ══
// 0: من فوق، بيتقلبوا بين الوضعيات
shot(0, function (u, d) { return [320, lerp(500, 540, ease(u / d)), lerp(0.86, 1.02, ease(u / 1.6))]; }, function (u, d, t) {
  var S = [LAY.face, LAY.apart, LAY.back, LAY.back], T_ = [cue(0, "sleep") - .5, cue(0, "because") - .1], Y = u < T_[1] ? mixL(S[0], S[1], (u - T_[0]) / .9) : mixL(S[1], S[2], (u - T_[1]) / .9), k = nk(u, 0, "saying");
  return topV(Y, t, { over: spB(150, 76, 150, 110, k, T("?", 0, 34, 92, TEAL, 900), 1) + spB(480, 76, 150, 110, k - .5, T("!", 0, 34, 92, ROSE, 900), -1) });
});
// 1: التلات أشكال على كروت
shot(1, camMove([320, 515, 1.03], [320, 515, 1]), function (u, d, t) {
  var S = plain("#2f3b6b"), i; for (i = 0; i < 26; i++) S += '<circle cx="' + f(hash(i) * 640) + '" cy="' + f(hash(i + 40) * 1180 - 120) + '" r="' + f(1.5 + 2.5 * hash(i + 7)) + '" fill="#fff6d8" opacity="' + f2(.3 + .6 * Math.abs(Math.sin(t * 1.3 + i))) + '"/>';
  S += miniB(22, 24, 288, 440, LAY.back, t, {}, (u + .1) / .35) + miniB(330, 24, 288, 440, LAY.apart, t, {}, nk(u, 1, "far")) + miniB(150, 510, 340, 470, LAY.tang, t, {}, nk(u, 1, "wrapped"));
  return S + lab("BACK TO BACK", 166, 466, (u - .15) / .35, INK, 28) + lab("FAR APART", 474, 466, nk(u, 1, "apart"), INK, 28) + lab("WRAPPED", 320, 972, nk(u, 1, "around"), ROSE, 30) + GG(560, 760, 1 + .06 * Math.sin(t * 5), lab("?", 0, 0, nk(u, 1, "does"), RED_, 90)) + GG(80, 760, 1 + .06 * Math.cos(t * 5), lab("?", 0, 0, nk(u, 1, "matter"), RED_, 90));
});
// 2: ظهر لظهر
shot(2, function (u, d) { var k = ease(u / d); return [320, lerp(540, 450, k), lerp(0.95, 1.16, k)]; }, function (u, d, t) {
  var k = ease((u - cue(2, "back") + .5) / 1.1), sc = nk(u, 2, "scares");
  return topV(mixL(LAY.face, LAY.back, k), t, { over: lab("BACK TO BACK", 320, 740, nk(u, 2, "back"), RED_, 50) + (k < .3 ? spB(150, 80, 110, 90, sc, T("!", 0, 28, 74, RED_, 900), 1) + spB(480, 80, 110, 90, sc - .4, T("!", 0, 28, 74, RED_, 900), -1) : "") });
});
// 3: كأنهم متخانقين
shot(3, camMove([320, 440, 1.12], [320, 410, 1.2]), function (u, d, t) {
  var sh = 3 * Math.sin(t * 24) * clamp(nk(u, 3, "fight")), Y = { m: wP(LAY.back.m, { P: PS.hugs, x: 238 + sh }), w: wP(LAY.back.w, { P: PS.hugs, x: 408 - sh }), top: "w" };
  return topV(Y, t, { m: { mood: "mad", open: 1, look: 2 }, w: { mood: "mad", open: 1, look: 2 }, nt: 1.3, over: stormC(320, 90, 1.05, t, (u + .1) / .35) + [[120, 130], [90, 170], [540, 130], [570, 170]].map(function (q, i) { return GG(q[0], q[1], 1 + .15 * Math.sin(t * 9 + i), P_("M-14 -14 q10 4 8 14 M14 14 q-10 -4 -8 -14 M14 -14 q-4 10 -14 8 M-14 14 q4 -10 14 -8", RED_, 6)); }).join("") });
});
// 4: استطلاع على ألف شخص
function crowd(n, N, x, y, W, cols, c1, c2) { var a = "", b = "", i, st = W / cols; for (i = 0; i < N; i++) { var px = f(x + (i % cols + .5) * st), py = f(y + (Math.floor(i / cols) + .5) * st * 1.5), d = "M" + px + " " + py + "m-5 14v-9a5 5 0 0 1 10 0v9zM" + px + " " + py + "m-4 -5a4 4 0 1 0 8 0a4 4 0 1 0 -8 0z"; if (i < n) a += d; else b += d; } return '<path d="' + b + '" fill="' + c2 + '"/><path d="' + a + '" fill="' + c1 + '"/>'; }
shot(4, camMove([320, 500, 1], [320, 515, 1.04]), function (u, d, t) {
  var n = counter(u, .2, cue(4, "people") + .2, 0, 1000), c = cue(4, "most") - .15, k = (u - c) / .35, S = plain("#dfe7dc", "#eef2e8");
  S += R(38, 36, 576, 1000, INK, 0, 26) + R(30, 28, 576, 1000, "#a8744c", 4.4, 26) + R(52, 74, 532, 934, "#fdfaf1", 3, 8) + R(220, 4, 196, 64, "#9aa4ab", 4, 16) + circle(318, 24, 12, "#dfe7dc", false, 3);
  S += T("SURVEY", 318, 142, 50, INK, 900) + line(80, 166, 556, 166, INK, 4) + crowd(n, 1000, 72, 190, 492, 40, TEAL, "#d5cfc0");
  S += lab(n.toLocaleString("en-US") + " PEOPLE", 318, 700, (u - .3) / .35, TEAL, 46);
  if (k > 0) S += op(clamp(k) * .55, R(52, 74, 532, 934, "#fdfaf1", 0, 8)) + miniB(138, 240, 360, 560, LAY.back, t, {}, k) + lab("MOST COMMON", 318, 830, nk(u, 4, "common"), RED_, 50) + pbub(498, 250, nk(u, 4, "position"), star(0, 0, 84 + 4 * Math.sin(t * 5), "#ffc93c", 10 * Math.sin(t * 2)) + T("#1", 0, 20, 56, INK, 900));
  return S;
});
// 5: ٤٢٪
shot(5, camMove([320, 515, 1], [300, 505, 1.05]), function (u, d, t) {
  var S = plain("#f0dfc3", "#f9ecd2"), D = [[42, "BACK TO BACK", LAY.back, RED_, 0], [31, "SAME WAY", LAY.spoon, TEAL, .35], [4, "FACE TO FACE", LAY.face, "#4f6bb0", .6]];
  S += line(30, 900, 612, 900, INK, 6);
  D.forEach(function (q, i) { var x = 40 + i * 196, h = Math.max(1, 560 * q[0] / 42 * ease((u - q[4]) / .7)); S += R(x + 7, 907 - h, 170, h - 8, INK, 0) + R(x, 900 - h, 170, h, q[3], 4.4) + '<rect x="' + x + '" y="' + f(900 - h) + '" width="170" height="' + f(h) + '" fill="url(#hatch)"/>' + miniB(x + 5, 900 - h - 214, 160, 200, q[2], t, { vy: 120 }, (u - q[4]) / .3) + T(q[1], x + 85, 944, 22, INK, 900) + (i ? T(Math.round(q[0] * ease((u - q[4]) / .7)) + "%", x + 85, 900 - h + (i == 2 ? -224 : 70), 50, i == 2 ? INK : "#fff", 900) : ""); });
  return S + GG(125, 640, 1 + .03 * Math.sin(t * 5), '<text text-anchor="middle" style="font:900 ' + 68 + 'px Noto Sans Arabic;fill:#fff;stroke:#2a2622;stroke-width:10px;paint-order:stroke">' + Math.round(42 * ease(u / .7)) + '%</text>');
});
// 6: ضهرهم لامس: قرب ومساحة
shot(6, function (u, d) { var k = ease((u - .6) / 1.1), b = ease((u - cue(6, "own") + .5) / .8); return [320, lerp(lerp(500, 440, k), 510, b), lerp(lerp(1, 1.4, k), .98, b)]; }, function (u, d, t) {
  var k = ease((u - .1) / .9), g = clamp(nk(u, 6, "touching")), p = .8 + .2 * Math.sin(t * 4), ow = nk(u, 6, "own"), a = ease(ow / 1.4);
  return topV(mixL(LAY.back, LAY.backT, k), t, { m: { mood: "smile" }, w: { mood: "smile" }, over: glo(318, 450, 110 * p, 230 * p, "cY", g) + [0, 1, 2].map(function (i) { var q = wrap(t * .45 + i / 3, 0, 1); return g > .5 ? op(Math.sin(q * 3.14), ht(318 + 24 * Math.sin(q * 6 + i * 2), 420 - q * 260, .42 + .2 * q, ROSE)) : ""; }).join("") + lab("CLOSENESS", 320, 640, nk(u, 6, "closeness"), ROSE, 38) + (ow > 0 ? arrow(150, 800, 34, 800, TEAL, 12, a) + arrow(490, 800, 606, 800, TEAL, 12, a) + lab("+ OWN SPACE", 320, 800, ow, TEAL, 38) : "") });
});
// 7: فراغ كبير في نص السرير
shot(7, camMove([320, 530, 1.06], [320, 510, .96]), function (u, d, t) {
  var k = (u + .1) / 1.1, g = nk(u, 7, "gap"), a = ease(g / 1.6);
  return topV(mixL(LAY.backT, LAY.apart, k), t, { under: g > 0 ? op(clamp(g) * (.5 + .2 * Math.sin(t * 5)), R(222, 360, 200, 500, "#ffd86a", 0, 30)) : "", over: (g > 0 ? arrow(310, 420, 226, 420, RED_, 11, a) + arrow(334, 420, 418, 420, RED_, 11, a) : "") + lab("GAP?", 322, 330, g, RED_, 46) + GG(0, 0, 1, pbub(322, 640, nk(u, 7, "middle"), catT(0, 0, 1.05, t))) });
});
// 8: أقل من بوصة: ٨٦٪
shot(8, camMove([320, 520, 1], [320, 500, 1.06]), function (u, d, t) {
  var k = nk(u, 8, "less"), h = nk(u, 8, "happy"), p = .86 * ease((u - cue(8, "happy")) / 1);
  return topV(LAY.face, t, { m: { mood: "smile" }, w: { mood: "smile" }, over: glo(320, 280, 160, 170, "cY", clamp(k) * .7) + (k > 0 ? line(304, 392, 304, 470, RED_, 7) + line(336, 392, 336, 470, RED_, 7) : "") + lab("LESS THAN 1 INCH", 320, 512, nk(u, 8, "inch"), RED_, 38) + heartM(320, 775, 1.2, p, t, ROSE, h) + lab("HAPPY", 320, 932, h - .3, ROSE, 40) });
});
// 9: أكتر من ٣٠ بوصة: ٦٦٪
shot(9, camMove([320, 500, 1.04], [320, 520, .98]), function (u, d, t) {
  var k = ease((u - .2) / 1.3), dr = ease((u - cue(9, "dropped")) / .9), n = Math.round(lerp(1, 30, k)), L_ = mixL(LAY.face, LAY.apart, (u + .1) / 1.2);
  return topV(L_, t, { m: { mood: dr > .4 ? "sad" : "calm" }, w: { mood: dr > .4 ? "sad" : "calm" }, over: tapeM(210, 430, 520, k, t) + lab(n + (n >= 30 ? "+" : "") + " INCHES", 320, 430, (u - .25) / .35, INK, 40) + heartM(320, 775, 1.2, lerp(.86, .66, dr), t, dr > .5 ? "#7d8fc0" : ROSE, (u + .2) / .3) + (dr > 0 ? arrow(560, 700, 560, 840, RED_, 16, dr) : "") + lab("HAPPY", 320, 932, 1, INK, 40) });
});
// 10: مش المسافة، اللمس
shot(10, function (u, d) { var c = cue(10, "it") - .1, k = ease((u - c) / 1.2); return [320, lerp(515, 500, k), u < c ? lerp(1, 1.06, u / c) : lerp(1, 1.12, k)]; }, function (u, d, t) {
  var c = cue(10, "it") - .1;
  if (u < c) return plain("#f0dfc3", "#f9ecd2") + miniB(120, 120, 400, 420, LAY.apart, t, {}, 1) + GG(0, 0, 1, tapeM(110, 560, 680, ease((u + .2) / .8), t)) + lab("DISTANCE", 320, 850, nk(u, 10, "biggest"), INK, 52) + crossMark(320, 680, 3.4, nk(u, 10, "wasn't"));
  var v = ease((u - c) / .55), g = clamp((u - c - .4) / .2), p = .85 + .15 * Math.sin(t * 5);
  return plain("#35406b") + glo(320, 500, 420 * p, 380 * p, "cY", g) + GG(lerp(60, 176, v), lerp(620, 545, v), 1.15, bigH("m", .55), -14) + '<g transform="translate(' + f(lerp(600, 482, v)) + ' ' + f(lerp(380, 445, v)) + ') rotate(-14) scale(-1.15 1.15)">' + bigH("w", .5) + '</g>' + lab("TOUCH", 320, 780, nk(u, 10, "touch"), ROSE, 76) + [0, 1, 2, 3].map(function (i) { var q = wrap(t * .4 + i / 4, 0, 1); return op(g * Math.sin(q * 3.14), ht(200 + i * 80, 340 - q * 240, .4 + .3 * hash(i), ROSE)); }).join("");
});
// 11: ٩٤ قصاد ٦٨
shot(11, function (u, d) { return [320, 515, lerp(1.02, .99, ease(u / d))]; }, function (u, d, t) {
  var b = nk(u, 11, "compared"), S = R(-900, -900, 1220, 2900, "#f6d9cf", 0) + R(320, -900, 1220, 2900, "#cfd8ea", 0) + '<rect x="-900" y="-900" width="2440" height="2900" fill="url(#hatch)" opacity=".4"/>' + line(320, -200, 320, 1200, INK, 5);
  S = defsC() + S + miniB(18, 40, 284, 430, LAY.tang, t, { vw: 560, m: { mood: "smile" }, w: { mood: "smile" } }, (u + .1) / .3) + heartM(160, 690, 1.02, .94 * ease(u / .8), t, ROSE, (u + .1) / .3) + lab("TOUCHED", 160, 490, nk(u, 11, "touched"), ROSE, 34);
  S += miniB(338, 40, 284, 430, LAY.apart, t, {}, b) + heartM(480, 690, 1.02, .68 * ease((u - cue(11, "sixty")) / .8), t, "#7d8fc0", b) + lab("DIDN'T", 480, 490, nk(u, 11, "didn't"), "#46598f", 34);
  return S + lab("HAPPY COUPLES", 320, 890, nk(u, 11, "happy"), INK, 46);
});
// 12: إيد أو رجل كفاية
function footB(who, x, y, s, rot, fl) { var c = WHO[who]; return GG(x, y, s, limb([[-10, -330], [0, -60]], [70, 46], c.pant, c.pantL, 3.6) + R(-52, -84, 104, 30, c.pantL, 3.6, 10) + fs("M-40 -58 C-44 -20 -56 10 -52 40 C-48 70 -10 74 40 72 C110 74 190 78 206 58 C214 44 196 34 176 30 C130 20 70 -8 44 -58 Z", c.skin, 3.8) + P_("M182 34 q-8 8 -4 18 M164 30 q-8 10 -4 20 M146 24 q-8 10 -4 20 M-20 -10 q-14 8 -10 24", c.skd, 4) + (who === "w" ? E(196, 50, 9, 6, "#d9485c", 2) : ""), rot, fl ? -1 : 1); }
shot(12, function (u, d) { var a = cue(12, "hand") - .15, b = cue(12, "foot") - .15; if (u < a) return [320, 510, lerp(1, 1.05, u / a)]; return [320, 515, 1 + .02 * clamp((u - a) / 2)]; }, function (u, d, t) {
  var a = cue(12, "hand") - .15, b = cue(12, "foot"), p = .85 + .15 * Math.sin(t * 4);
  if (u < a) return topV(LAY.tang, t, { over: lab("ALL NIGHT", 270, 770, nk(u, 12, "hugging"), INK, 50) + crossMark(540, 770, 1.7, nk(u, 12, "all")) });
  var k = ease((u - a) / .5), kf = ease((u - b + .15) / .5), S = plain("#aebbdc") + P_("M0 200 q160 50 300 10 M360 420 q140 40 300 -10", "#8fa0ca", 7);
  S += glo(330, 250, 330 * p, 260 * p, "cY", clamp(k * 1.2)) + GG(lerp(90, 210, k), 270, 1.02, bigH("m", .5), 4) + '<g transform="translate(' + f(lerp(640, 450, k)) + ' 225) rotate(-6) scale(-1.02 1.02)">' + bigH("w", .45) + '</g>' + lab("A HAND", 320, 440, nk(u, 12, "hand"), ROSE, 46);
  S += R(-900, 512, 2440, 1400, "#8fa3d1", 0) + '<rect x="-900" y="512" width="2440" height="1400" fill="url(#hatch)" opacity=".5"/>' + line(-900, 512, 1540, 512, INK, 6) + clipD("M-300 515 H940 V1300 H-300 Z", P_("M0 900 q160 40 320 0 t320 0", "#6f84b8", 7) + op(clamp((u - b + .3) / .2), glo(320, 800, 320 * p, 220 * p, "cY", kf) + footB("m", lerp(40, 128, kf), 800, 1.05, 0) + footB("w", lerp(640, 500, kf), 806, .92, 0, 1)));
  return S + lab("A FOOT", 320, 965, nk(u, 12, "foot"), ROSE, 46) + (u > cue(12, "still") ? check(566, 440, nk(u, 12, "still")) + check(566, 965, nk(u, 12, "touch.")) : "");
});
// 13: حضن من ورا، وش لوش، متشابكين
shot(13, function (u, d) { var z = [cue(13, "face") - .45, cue(13, "or") - .05], i = u < z[0] ? 0 : u < z[1] ? 1 : 2, a = i ? z[i - 1] : 0; return [320, 520, 1 + .07 * clamp((u - a) / 1.2)]; }, function (u, d, t) {
  var a = cue(13, "face") - .45, b = cue(13, "or") - .05, Y = u < a ? mixL(LAY.apart, LAY.spoon, (u + .1) / .8) : u < b ? mixL(LAY.spoon, LAY.face, (u - a) / .6) : mixL(LAY.face, LAY.tang, (u - b) / .6);
  return topV(Y, t, { m: { mood: "smile" }, w: { mood: "smile" }, over: (u < a ? lab("SPOONING", 320, 800, nk(u, 13, "spooning"), ROSE, 58) : u < b ? lab("FACE TO FACE", 320, 800, nk(u, 13, "face"), TEAL, 54) : lab("TANGLED UP", 320, 800, nk(u, 13, "all"), "#4f5fa8", 56)) + ht(560, 150 + 8 * Math.sin(t * 3), .8 + .06 * Math.sin(t * 5), ROSE, (u - .5) / .3) });
});
// 14: ١٤٣ زوج، القريبين توترهم أقل
function gaugeS(x, y, s, v, k) { k = pop(k); if (k <= 0) return ""; var i, g = "", C = ["#6b9b4a", "#a9b948", "#f0c04a", "#ea8a3c", "#d23c2c"]; g += '<path d="M-172 12 A172 172 0 0 1 172 12 Z" fill="' + INK + '" transform="translate(6 8)"/>' + fs("M-172 10 A172 172 0 0 1 172 10 Z", CREAMC, 5); for (i = 0; i < 5; i++) { var a = Math.PI + i * Math.PI / 5 + .03, b = Math.PI + (i + 1) * Math.PI / 5 - .03; g += '<path d="M' + f(135 * Math.cos(a)) + ' ' + f(135 * Math.sin(a)) + ' A135 135 0 0 1 ' + f(135 * Math.cos(b)) + ' ' + f(135 * Math.sin(b)) + '" stroke="' + C[i] + '" stroke-width="40" fill="none"/>'; } var q = Math.PI * (1 + v); return GG(x, y, s * k, g + line(0, -8, 118 * Math.cos(q), -8 + 118 * Math.sin(q), INK, 11) + circle(0, -8, 17, INK, false, 0)); }
shot(14, function (u, d) { var c = cue(14, "those") - .15; return u < c ? [320, 515, lerp(1, 1.04, u / c)] : [320, 515, lerp(1, 1.05, (u - c) / (d - c))]; }, function (u, d, t) {
  var c = cue(14, "those") - .15, i;
  if (u < c) { var n = counter(u, .3, cue(14, "couples"), 0, 143), S = plain("#e4dccb", "#f4ecd8"); for (i = 0; i < 143; i++) { var x = 54 + (i % 13) * 44.5, y = 90 + Math.floor(i / 13) * 56, on = i < n; S += GG(x, y, 1, '<path d="M-17 20v-16a8 8 0 0 1 16 0v16zM-16 -12a7 7 0 1 0 14 0a7 7 0 1 0 -14 0z" fill="' + (on ? WHO.m.top : "#cfc7b4") + '"/><path d="M1 20v-16a8 8 0 0 1 16 0v16zM2 -12a7 7 0 1 0 14 0a7 7 0 1 0 -14 0z" fill="' + (on ? WHO.w.top : "#cfc7b4") + '"/>'); } return S + lab(n + " COUPLES", 320, 830, (u - .2) / .3, INK, 62); }
  var k = ease((u - cue(14, "closer") + .3) / 1.1), v = lerp(.88, .16, ease((u - cue(14, "feel") + .2) / 1.1)) + .015 * Math.sin(t * 7);
  return topV(mixL(LAY.apart, LAY.spoon, k), t, { m: { mood: k > .6 ? "smile" : "calm" }, w: { mood: k > .6 ? "smile" : "calm" }, qy: 760, over: zz(470, 150, t, 3, "#fff", .8) + gaugeS(320, 920, 1.05, v, (u - c) / .35) + lab("STRESS", 320, 962, (u - c - .1) / .35, v < .4 ? "#4f7a35" : RED_, 40) + (v < .5 ? arrow(560, 800, 560, 900, "#4f7a35", 15, clamp((.5 - v) * 4)) : "") });
});
// 15: النوم جنب حد
shot(15, camMove([320, 500, .98], [320, 540, 1.1]), function (u, d, t) {
  var k = ease((u + .2) / 1.3);
  return bedFr(t, { dx: lerp(150, 104, k), m: { mood: "smile", rot: lerp(0, 5, k) }, w: { mood: "smile", rot: lerp(0, -6, k) }, over: zz(150, 440, t, 3, "#cfe6ff", .8) + zz(430, 440, t + .6, 3, "#ffd6d9", .8) });
});
// 16: معمل النوم
function wire(x, y, x2, y2, c) { return P_("M" + x + " " + y + " C" + x + " " + (y - 90) + " " + x2 + " " + (y2 + 90) + " " + x2 + " " + y2, INK, 7) + P_("M" + x + " " + y + " C" + x + " " + (y - 90) + " " + x2 + " " + (y2 + 90) + " " + x2 + " " + y2, c, 4) + circle(x, y, 9, "#fff", false, 3); }
shot(16, function (u, d) { var b = ease((u - cue(16, "their") + .3) / .9); return [320, lerp(515, 400, b), lerp(1, 1.14, b)]; }, function (u, d, t) {
  var al = ease((u - cue(16, "stages") + .1) / .9), re = nk(u, 16, "ten"), W = ease((u - .2) / 1), i, off;
  function hyp(ph, y, col) { var LV = [0, 1, 2, 3, 2, 3, 1, 0, 2, 3, 2, 0, 1, 2, 3, 2], p = "", n = 11, st = 49, sc = wrap(t * 30, 0, 16 * st), j, x0; for (j = -1; j < 30; j++) { x0 = 50 + j * st - sc + ph * st; p += (j < 0 ? "M" : "L") + f(x0) + " " + f(y + LV[wrap(j, 0, 16) | 0] * 23) + " H" + f(x0 + st) + " "; } return P_(p, INK, 11) + P_(p, col, 6.5); }
  var mon = R(38, 18, 576, 340, INK, 0, 24) + R(30, 10, 576, 340, "#d9dee2", 4.4, 24) + R(48, 28, 540, 304, "#16233a", 4, 12); for (i = 1; i < 11; i++) mon += line(48 + i * 49, 30, 48 + i * 49, 330, "#2c4263", 2); for (i = 1; i < 6; i++) mon += line(50, 28 + i * 50, 586, 28 + i * 50, "#2c4263", 2);
  mon += clipD("M50 30 H586 V330 H50 Z", clipD("M50 30 H" + f(50 + 536 * W) + " V330 H50 Z", hyp(lerp(2.4, 0, al), 62, "#5fd0c0") + hyp(0, 212, "#ff9aa2")) + (al > .5 ? [0, 1, 2, 3].map(function (q) { var x = wrap(100 + q * 150 - t * 30, 50, 586); return op(al, line(x, 50, x, 300, "#ffd24a", 4, ' stroke-dasharray="10 9"')); }).join("") : ""));
  return bedFr(t, { sync: al > .5, wall: "#7fa3a6", back: R(280, 350, 80, 80, "#9aa4ab", 4) + mon, nt: .35, over: [-36, 0, 36].map(function (q) { return wire(200 + q, 530 + Math.abs(q) * .3, 150 + q * 1.4, 350, "#5fd0c0") + wire(438 + q, 536 + Math.abs(q) * .3, 480 + q * 1.4, 350, "#ff9aa2"); }).join("") + op(1 - (u - cue(16, "their") + .3) / .4, lab("+10% REM SLEEP", 320, 850, re, "#4f5fa8", 50)) + lab("IN SYNC", 320, 392, nk(u, 16, "lined"), TEAL, 40) });
});
// 17: الوضعية مش دليل
shot(17, camMove([320, 515, 1], [320, 515, 1.05]), function (u, d, t) {
  var a = nk(u, 17, "love"), b = nk(u, 17, "trouble"), w = nk(u, 17, "careful", .4), S = plain("#f0dfc3", "#f9ecd2");
  function stamp(x, y, k, txt, inner, col) { return GG(x, y, 1, R(-136, -150, 280, 320, INK, 0, 20) + R(-142, -158, 280, 320, CREAMC, 4.4, 20) + inner + T(txt, 0, 128, 36, col, 900)) + (k > 0 ? crossMark(x, y - 36, 2.5, k) : ""); }
  S += miniB(140, 20, 360, 500, mixL(LAY.spoon, LAY.back, (u - cue(17, "or") + .2) / .7), t, {}, 1);
  if (w > 0 && u < cue(17, "position") + .5) S += pbub(520, 90, w, fs("M0 -84 L88 70 H-88 Z", "#ffc93c", 6, INK) + T("!", 0, 52, 104, INK, 900));
  S += pbub(0, 0, 1, GG(0, 0, 1, (u > cue(17, "prove") ? "" : "")));
  var ka = pop((u - .5) / .3), kb = pop((u - .75) / .3);
  if (ka > 0) S += GG(172, 735, ka, stamp(0, 0, a, "IN LOVE", ht(0, -40, 1.5 + .08 * Math.sin(t * 5), ROSE), ROSE));
  if (kb > 0) S += GG(474, 735, kb, stamp(0, 0, b, "IN TROUBLE", GG(-6, -40, 1.5, clipD("M-80 -80 H6 L-10 -30 L12 -8 L-8 16 L2 60 H-80 Z", ht(0, 0, 1, "#7d8fc0")), -6) + GG(10, -40, 1.5, clipD("M80 -80 H6 L-10 -30 L12 -8 L-8 16 L2 60 H80 Z", ht(0, 0, 1, "#7d8fc0")), 8), "#46598f"));
  return S + lab("NOT PROOF", 320, 950, b - 1.2, RED_, 46);
});
// 18: حر، شخير، ضهر بيوجع
function fanF(x, y, s, t) { var i, g = line(0, 90, 0, 190, INK, 20) + line(0, 90, 0, 190, "#9aa4ab", 13) + E(0, 196, 70, 18, "#9aa4ab", 4); g += circle(0, 0, 104, "#eaf3f6", false, 5); for (i = 0; i < 4; i++) g += GG(0, 0, 1, fs("M0 0 C16 -40 62 -76 44 -86 C14 -94 -14 -50 0 0 Z", "#5f9fb8", 3), t * 620 + i * 90); return GG(x, y, s, g + circle(0, 0, 17, "#d8452f", false, 4) + '<circle r="62" fill="none" stroke="#2a2622" stroke-width="2"/><circle r="86" fill="none" stroke="#2a2622" stroke-width="2"/>'); }
shot(18, function (u, d) { var z = [cue(18, "someone") - .1, cue(18, "or") - .05], i = u < z[0] ? 0 : u < z[1] ? 1 : 2, a = i ? z[i - 1] : 0, v = clamp((u - a) / 1.4); return i == 2 ? [lerp(300, 290, v), lerp(520, 480, v), lerp(1.05, 1.22, v)] : i ? [320, 560, lerp(1.04, 1.12, v)] : [320, 515, lerp(1, 1.05, v)]; }, function (u, d, t) {
  var a = cue(18, "someone") - .1, b = cue(18, "or") - .05, i;
  if (u < a) { var h = nk(u, 18, "means", .4), hh = clamp((u - .8) / .5), dr = [[106, 200], [96, 270], [150, 160], [530, 196], [560, 262], [500, 160]].map(function (q, i) { var p = wrap(t * .8 + i / 6, 0, 1); return op(hh * Math.sin(p * 3.14), dropS(q[0], q[1] + 50 * p, .62, "#8fd0ee")); }).join("");
    return topV(LAY.apart, t, { m: { mood: "sad" }, w: { mood: "sad" }, sheet: "#f3ddd0", over: glo(320, 500, 520, 560, "cR", hh * .32) + dr + fanF(320, 560, 1, t) + [0, 1, 2].map(function (i) { var p = wrap(t * 1.2 + i / 3, 0, 1); return op(Math.sin(p * 3.14), P_("M" + f(200 - p * 70) + " " + (520 + i * 40) + " q-24 -14 -48 0 M" + f(440 + p * 70) + " " + (520 + i * 40) + " q24 -14 48 0", "#5f9fb8", 7)); }).join("") + lab("TOO HOT", 320, 350, h, RED_, 50) }); }
  if (u < b) return bedFr(t, { dx: 140, m: { mood: "snore", rot: -4 }, w: { mood: "mad", open: 1, look: -7, rot: 4 + 2 * Math.sin(t * 20) * .4 }, over: [0, 1, 2].map(function (i) { var p = wrap(t * 1.1 + i / 3, 0, 1); return op(1 - p, P_("M" + f(240 + 60 * p) + " " + f(600 - 50 * p) + " q" + f(20 + 20 * p) + " " + f(50 + 30 * p) + " 0 " + f(90 + 100 * p), "#ffd24a", 9)); }).join("") + zz(200, 490, t * 1.6, 4, "#fff", 1.25) + lab("SNORING", 320, 850, nk(u, 18, "snores"), "#4f5fa8", 54) });
  var k = clamp(nk(u, 18, "back")), p = .75 + .25 * Math.sin(t * 7), Y = { m: wP(LAY.apart.m, { x: 260, sx: 1, P: PS.side }), w: wP(LAY.apart.w, { x: 530 }), top: "m" }, sp = ""; for (i = 0; i < 7; i++) sp += R(212 + 5 * Math.sin(i * .6) - 4, 380 + i * 24, 26, 18, "#fff4dc", 3, 5);
  return topV(Y, t, { m: { mood: "sad" }, over: glo(224, 500, 150 * p, 170 * p, "cR", k) + op(k, sp) + [0, 1, 2, 3].map(function (i) { var an = [2.5, 2.9, 3.4, 3.8][i], r = 100 + 14 * Math.sin(t * 9); return op(k, line(224 + r * Math.cos(an), 490 + r * Math.sin(an), 224 + (r + 34) * Math.cos(an), 490 + (r + 34) * Math.sin(an), RED_, 9)); }).join("") + lab("BACK PAIN", 300, 800, nk(u, 18, "back"), RED_, 50) });
});
// 19: لاحظ اللي اتغيّر واتكلموا
PS.sit = { tr: -88, hd: 4, th1: 12, sh1: 150, th2: 4, sh2: 160, h1: [110, -60], h2: [100, -100], e1: 1, e2: 1, a1: 0, a2: -20 };
shot(19, function (u, d) { var c = cue(19, "and") - .1, a = cue(19, "notice") - .1, v = u < a ? u / a : u < c ? (u - a) / (c - a) : (u - c) / (d - c); return [320, 515, lerp(1, 1.05, clamp(v))]; }, function (u, d, t) {
  var a = cue(19, "notice") - .1, c = cue(19, "and") - .1;
  if (u < a) return topV(LAY.apart, t, { over: tapeM(210, 430, 520, 1, t) + lab("INCHES", 320, 700, nk(u, 19, "count"), INK, 50) + crossMark(330, 520, 2.9, nk(u, 19, "inches")) });
  if (u < c) return plain("#dfe7dc", "#eef2e8") + miniB(24, 170, 282, 480, LAY.tang, t, { vw: 560 }, 1) + miniB(336, 170, 282, 480, LAY.apart, t, {}, (u - a) / .3) + lab("BEFORE", 165, 130, 1, TEAL, 40) + lab("NOW", 477, 130, (u - a) / .3, RED_, 40) + arrow(262, 760, 390, 760, ORANGE, 18, ease((u - a) / .6)) + lab("WHAT CHANGED?", 320, 870, nk(u, 19, "changed"), ORANGE, 52);
  var tk = Math.sin(t * 3), m = slp("m", wP(PS.sit, { h1: [118 + 8 * tk, -96 - 14 * tk] }), t, { open: 1, mood: "smile" }), w = slp("w", wP(PS.sit, { h1: [104 - 6 * tk, -86 + 12 * tk] }), t, { open: 1, mood: "smile" }), v = u - c;
  var S = defsC() + '<rect x="-900" y="-900" width="2440" height="2900" fill="#e9cdb0"/><rect x="-900" y="-900" width="2440" height="2900" fill="url(#hatch)" opacity=".4"/>' + glo(560, 330, 330, 330, "cY", .7) + R(-900, 960, 2440, 900, "#a87b58", 0) + line(-900, 960, 1540, 960, INK, 4) + R(-40, 800, 720, 130, "#eef1fa", 4.4, 26) + R(-40, 860, 720, 90, "#7a4f36", 4.4, 10) + P_("M0 838 q160 18 320 0 t320 0", "#a9b4d2", 5);
  S += GG(150, 778, .98, m.b + m.a) + GG(494, 780, .98, w.b + w.a, 0, -1);
  S += fs("M-60 800 C0 720 90 690 190 704 C270 712 300 740 324 742 C350 740 380 712 460 704 C560 690 640 724 720 800 V1000 H-60 Z", "url(#cQ)", 4.4) + P_("M-50 836 C10 756 90 728 190 742 C270 750 300 778 324 780 C350 778 380 750 460 742 C560 728 640 760 710 836", "#dfe6f7", 10) + P_("M130 790 q16 60 -6 140 M330 800 q-10 60 6 130 M520 790 q-16 60 6 140", "#48598a", 4.4);
  return S + spB(178, 190, 220, 150, (v - .05) / .3, [0, 1, 2].map(function (i) { return circle(-46 + i * 46, -6 * Math.max(0, Math.sin(t * 7 - i)), 13, TEAL, false, 3); }).join(""), 1) + spB(462, 236, 200, 150, (v - .5) / .3, ht(0, 4, .95 + .08 * Math.sin(t * 5), ROSE), -1);
});
// 20: مد إيدك وامسك إيده
shot(20, function (u, d) { var k = ease((u - cue(20, "reach") + .2) / 1.5); return [320, lerp(520, 470, k), lerp(.98, 1.4, k)]; }, function (u, d, t) {
  var r = ease((u - cue(20, "reach") + .15) / .9), g = clamp(nk(u, 20, "hold", .5)), p = .85 + .15 * Math.sin(t * 4), A = LAY.apart, tu = ease((u - cue(20, "before") + .1) / .7), bk = ease((u - cue(20, "just") + .15) / .6);
  var F = { m: wP(LAY.face.m, { x: 158, P: wP(PS.strt, { h1: [lerp(88, 168, r), lerp(-250, -100, r)], a1: lerp(-60, 2, r) }) }), w: wP(LAY.face.w, { x: 482, P: wP(PS.strt, { h1: [lerp(88, 166, r), lerp(-250, -106, r)], a1: lerp(-60, 0, r) }) }), top: "m" };
  var H = { m: wP(F.m, { sx: .78 }), w: wP(F.w, { sx: -.78 }), top: "m" }, Y = u < cue(20, "just") - .15 ? mixL(F, H, tu) : mixL(H, F, bk);
  if (r > 0) Y = F;
  return topV(Y, t, { m: { mood: r > .6 ? "smile" : "calm", open: r < .5 }, w: { mood: r > .6 ? "smile" : "calm", open: r < .5 }, under: glo(320, 460, 230 * p, 200 * p, "cY", g), over: [0, 1, 2, 3].map(function (i) { var q = wrap(t * .4 + i / 4, 0, 1); return op(g * Math.sin(q * 3.14), ht(320 + 40 * Math.sin(i * 2 + q * 4), 420 - q * 230, .3 + .25 * q, ROSE)); }).join("") });
});
