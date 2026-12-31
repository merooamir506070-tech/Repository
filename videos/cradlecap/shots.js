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
// ══ رسومات فيديو «تعليم المشي»: طفل بيمشي من الجنب tod()/stT()، ومن قدام وضهر fv()، وعمود فقري منوّر، وقطاع الكوع، وكنبة ══
var ROMP = "#7fb0c9", ROMPD = "#5f91ab", CURLH = "#3b2a22", TL = {}, L1 = 60, L2 = 56, A1 = 56, A2 = 50, SPR = "#e8412f", SPG = "#4aa84a";
var KID = { c: ROMP, cd: ROMPD, hair: CURLH }, KID2 = { c: "#e9a06a", cd: "#c87f4b", hair: "#b98243" };
// راس الطفل: شكل headB وفوقها شعر كيرلي
function headT(t, mood, hair) {
  var g = headB(t, { mood: mood }), C = [[-66, -62, 17], [-74, -84, 19], [-66, -108, 21], [-46, -126, 22], [-20, -140, 22], [8, -146, 21], [34, -140, 19], [54, -124, 16], [-42, -96, 24], [-14, -114, 24], [16, -122, 20], [-52, -74, 18], [-34, -72, 13]];
  C.forEach(function (c) { g += circle(c[0], c[1], c[2], hair, false, 2.6); }); C.forEach(function (c) { g += '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + (c[2] - 1) + '" fill="' + hair + '"/>'; });
  C.forEach(function (c, i) { if (i < 11) g += '<path d="M' + (c[0] - 9) + ' ' + (c[1] + 3) + ' a9 9 0 1 1 13 6" stroke="' + mix(hair, "#ffffff", 0.28) + '" stroke-width="2.2" fill="none" stroke-linecap="round"/>'; });
  return g;
}
function spineG(P, col, k, t) {   // فقرات على خط P، وتوهج بلون col
  var d = smooth(P), g = "", pu = 0.85 + 0.15 * Math.sin(t * 5), c = mix(BONEX, col, k * 0.85); if (k > 0) g += op(k * pu, P_(d, col, 50, ' opacity=".22"') + P_(d, col, 34, ' opacity=".35"'));
  for (var i = 0; i < 13; i++) { var p = i / 12, q = along(P, p), a = along(P, Math.max(0, p - 0.04)), b = along(P, Math.min(1, p + 0.04)), an = Math.atan2(b[1] - a[1], b[0] - a[0]) * 57.3 + 90, w = lerp(20, 13, p); g += G(q[0], q[1], 1, R(-w / 2, -4, w, 8, c, 1.4, 2.6) + '<path d="M' + f(-w / 2) + ' 0 l-6 3" stroke="' + INK + '" stroke-width="2"/>', an); }
  return g;
}
// الطفل من الجنب. الصفر عند الحوض، وشه يمين. o: lean, na, ha, f1/f2 كعب محلي [x,y,زاوية] أو l1/l2 زوايا، h1/h2 إيدين في العالم أو a1/a2 زوايا، x=شفاف، sp=[لون,قوة]، mus={belly,back,leg}
function tod(x, y, s, t, o) {
  o = o || {}; var K = o.kid || KID, X = o.x, fl = o.flip ? -1 : 1, lean = o.lean || 0, na = o.na == null ? lean * 0.6 : o.na, ha = o.ha == null ? lean * 0.4 : o.ha, up = o.up || 0, m = o.mus || {}, sk = SKINB, skf = "#e3b08f", g = "";
  var S = rotP([2, -92 - 16 * up], lean), J = add(rotP([0, -112], lean), -90 + na, 18), loc = function (p) { return [(p[0] - x) / s * fl, (p[1] - y) / s]; }, wld = function (p) { return [x + p[0] * s * fl, y + p[1] * s]; };
  var arm = function (n) {
    var far = n === 2, A = o["a" + n], e, w, a; if (o["h" + n]) { var q = ik(S, loc(o["h" + n]), A1, A2, o.be || 1); e = q[0]; w = q[1]; a = q[2]; } else { A = A || [80, 60]; e = add(S, A[0], A1); w = add(e, A[1], A2); a = A[1]; }
    TL["h" + n] = wld(add(w, a, 8)); var r = limb2(S, e, w, 25, 21, 16, X ? (far ? "#e6ae96" : XS) : (far ? skf : sk)); if (X) r += bpath([S, e], BONEX, 5) + bpath([e, w], BONEX, 4.4); else r += '<path d="' + taperPath(S, lp(S, e, 0.45), 30, 28) + '" fill="' + (far ? K.cd : K.c) + '" stroke="' + INK + '" stroke-width="2.2"/><circle cx="' + f(S[0]) + '" cy="' + f(S[1]) + '" r="13" fill="' + (far ? K.cd : K.c) + '"/>';
    return r + G(w[0], w[1], 1, E(8, 0, 13, 10, far ? skf : sk, 2) + '<path d="M12 -4 h8 M12 1 h9" stroke="' + INK + '" stroke-width="1.4"/>', a);
  };
  var leg = function (n) {
    var far = n === 2, H = [far ? 5 : -2, 2], F = o["f" + n], kn, an, fa; if (F) { var q = ik(H, F, L1, L2, -1); kn = q[0]; an = q[1]; fa = F[2] || 0; } else { var A = o["l" + n] || [88, 92]; kn = add(H, A[0], L1); an = add(kn, A[1], L2); fa = A[2] == null ? A[1] - 90 : A[2]; }
    var r = limb2(H, kn, an, 42, 31, 21, X ? (far ? "#e6ae96" : XS) : (far ? skf : sk)); if (X) r += bpath([H, kn], BONEX, 7.5) + bpath([kn, an], BONEX, 6) + circle(kn[0], kn[1], 7, BONEX, false, 1.6);
    if (m.leg && !far) r += op(m.leg, '<path d="' + taperPath(lp(H, kn, 0.2), lp(H, kn, 0.9), 30, 18) + '" fill="' + SPG + '" opacity=".6"/><path d="' + taperPath(lp(kn, an, 0.12), lp(kn, an, 0.7), 22, 10) + '" fill="' + SPG + '" opacity=".6"/>');
    r += '<path d="' + taperPath(H, lp(H, kn, 0.55), 47, 42) + '" fill="' + (far ? K.cd : K.c) + '" stroke="' + INK + '" stroke-width="2.4"' + (X ? ' opacity=".55"' : "") + '/>' + (X ? "" : '<circle cx="' + f(H[0]) + '" cy="' + f(H[1]) + '" r="22.5" fill="' + (far ? K.cd : K.c) + '"/>');
    return r + G(an[0], an[1], 1, '<path d="M-10 -9 C4 -12 20 -8 29 0 C32 8 20 12 -4 11 C-13 8 -13 -2 -10 -9 Z" fill="' + (far ? skf : sk) + '" stroke="' + INK + '" stroke-width="2.2"/><path d="M22 1 v5 M17 -1 v5" stroke="' + INK + '" stroke-width="1.3"/>', fa);
  };
  g += arm(2) + leg(2);
  var hb = add(J, na - 90, -2); g += limb2(rotP([-1, -104], lean), lp(rotP([0, -112], lean), J, 0.5), hb, 34, 31, 29, sk);
  var TB = "M-19 -114 C-36 -108 -40 -84 -36 -52 C-34 -30 -42 -6 -32 20 C-20 30 18 30 30 18 C46 0 48 -26 42 -52 C38 -86 32 -108 17 -116 Z", b = "";
  b += '<path d="' + TB + '" fill="' + (X ? XS : K.c) + '" stroke="' + INK + '" stroke-width="2.6"/>';
  if (!X) b += clipD(TB, [0, 1, 2, 3, 4, 5].map(function (i) { return '<path d="M-60 ' + (-98 + i * 22) + ' q60 14 120 0" stroke="#f8f2e4" stroke-width="6" fill="none"/>'; }).join("")) + '<path d="' + TB + '" fill="url(#hatch)" opacity=".3"/>';
  else {
    b += clipD(TB, '<path d="M-60 -20 C-20 -6 20 -6 60 -22 V40 H-60 Z" fill="' + K.c + '" opacity=".6"/>');
    for (var i = 0; i < 6; i++) { var yy = -98 + i * 11, rd = "M-20 " + yy + " C-8 " + (yy + 11) + " 16 " + (yy + 15) + " " + f(29 - Math.abs(i - 3) * 2) + " " + (yy + 8); b += P_(rd, XSE, 6) + P_(rd, BONEX, 3.8); }
    if (m.belly) b += op(m.belly, '<path d="M30 -46 C42 -26 40 -4 26 14 C16 6 20 -30 30 -46 Z" fill="' + SPG + '" stroke="#2f7a34" stroke-width="2"/><path d="M27 -30 h11 M25 -14 h14 M25 0 h9" stroke="#e6f5dc" stroke-width="2.4"/>');
    b += '<path d="M-28 -4 C-8 8 14 8 28 -6 C32 10 20 24 2 22 C-16 26 -30 12 -28 -4 Z" fill="' + BONEX + '" stroke="' + XSE + '" stroke-width="2"/>';
    if (m.back) b += op(m.back, '<path d="M-34 -96 C-40 -60 -38 -30 -36 6 L-26 4 C-28 -30 -28 -60 -24 -96 Z" fill="' + SPG + '" stroke="#2f7a34" stroke-width="2"/>');
  }
  g += '<g transform="rotate(' + f(lean) + ')">' + b + '</g>' + leg(1);
  if (X) g += spineG([[-12, 8], [-20, -20], [-17, -50], [-20, -80], [-12, -106]].map(function (p) { return rotP(p, lean); }).concat([J]), o.sp ? o.sp[0] : BONEX, o.sp ? o.sp[1] : 0, t);
  g += G(J[0], J[1], 0.64, headT(t, o.mood || "calm", K.hair), ha) + arm(1);
  TL.head = wld(add(J, -90 + ha, 46)); TL.S = wld(S); TL.hip = [x, y];
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f((o.rot || 0)) + ') scale(' + f3(s * fl) + ' ' + f3(s) + ')">' + g + '</g>';
}
function wFoot(p, A, h) { p = wrap(p, 0, 1); return p < 0.5 ? [lerp(A, -A, p * 2), 0] : [lerp(-A, A, ease(p * 2 - 1)), h * Math.sin((p * 2 - 1) * Math.PI)]; }
// طفل واقف على رجليه عند X. o.lean ميل الجسم كله من القدم، tip على طراطيف صوابعه، w = سعة الخطوة، ph = طور المشي
function stT(X, FL, s, t, o) {
  o = Object.assign({}, o); var fl = o.flip ? -1 : 1, L = 111, le = o.lean || 0, tip = o.tip || 0, a = rotP([0, L], le), ah = lerp(11, 25, tip), w = o.w || 0, p = o.ph == null ? t / 0.9 : o.ph, F1 = w ? wFoot(p, w, 13) : [-3, 0], F2 = w ? wFoot(p + 0.5, w, 13) : [7, 0], bob = w ? 2 * Math.abs(Math.sin(p * Math.PI * 2)) : 0, fa = 46 * tip;
  o.f1 = [a[0] + F1[0], a[1] - F1[1] + bob, fa + F1[1]]; o.f2 = [a[0] + F2[0], a[1] - F2[1] + bob, fa + F2[1]];
  var y = FL - (a[1] + ah + bob) * s, x = X - a[0] * s * fl; return E(X + 6, FL + 3, 46 * s, 7 * s, "#a98d62", 0, ' opacity=".5"') + tod(x, y, s, t, o);
}
// الطفل من قدام أو من ضهره. الصفر على الأرض
function fv(x, y, s, t, o) {
  o = o || {}; var K = o.kid || KID, X = o.x, g = "", p = (o.ph == null ? t / 0.9 : o.ph) * Math.PI * 2, w = o.w || 0, sx = o.side || 0, sq = o.sq || 0, back = o.back, sw = w ? 4 * Math.sin(p) : 0, hy = -120 + 62 * sq;
  var lg = function (d) { var l = w * Math.max(0, Math.sin(p) * d), H = [d * 20 + sw, hy], an = [d * (24 + sx) , -12 - l], kn = [d * (30 + sx * 0.6 + 26 * sq) + sw * 0.5, lerp(hy, -12, 0.5) - l * 0.7], r = limb2(H, kn, an, 42, 31, 22, X ? XS : SKINB); if (X) r += bpath([H, kn], BONEX, 7.5) + bpath([kn, an], BONEX, 6) + circle(kn[0], kn[1], 7, BONEX, false, 1.6); r += '<path d="' + taperPath(H, lp(H, kn, 0.6), 48, 44) + '" fill="' + K.c + '" stroke="' + INK + '" stroke-width="2.4"' + (X ? ' opacity=".55"' : "") + '/>'; return r + (back ? E(an[0] + d * 2, an[1] + 5, 14, 9, SKINB, 2.2) : E(an[0] + d * 4, an[1] + 5, 17, 10, SKINB, 2.2) + [-8, -2, 4, 10].map(function (q) { return circle(an[0] + d * 4 + q, an[1] + 11, 3.4, SKINB, false, 1.2); }).join("")); };
  var S = function (d) { return [d * 36 + sw * 0.6, hy - 92]; }, ar_ = function (d) { var h = d < 0 ? o.hl : o.hr, q = ik(S(d), h ? [(h[0] - x) / s, (h[1] - y) / s] : [d * (126 + 4 * Math.sin(t * 5)), hy - 128 - 12 * Math.sin(t * 5 + d)], A1, A2, d), r = limb2(S(d), q[0], q[1], 26, 21, 16, X ? XS : SKINB); if (X) r += bpath([S(d), q[0]], BONEX, 5) + bpath([q[0], q[1]], BONEX, 4.4); else r += '<path d="' + taperPath(S(d), lp(S(d), q[0], 0.45), 32, 28) + '" fill="' + K.c + '" stroke="' + INK + '" stroke-width="2.2"/>'; return r + G(q[1][0], q[1][1], 1, E(8, 0, 13, 11, SKINB, 2) + '<path d="M13 -5 h7 M14 0 h8 M13 5 h7" stroke="' + INK + '" stroke-width="1.4"/>', q[2]); };
  g += lg(-1) + lg(1); if (back) g += ar_(-1) + ar_(1);
  var TB = "M-18 -112 C-44 -112 -52 -96 -46 -58 C-44 -34 -50 -6 -42 18 C-26 32 26 32 42 18 C50 -6 44 -34 46 -58 C52 -96 44 -112 18 -112 Z", b = '<path d="' + TB + '" fill="' + (X ? XS : K.c) + '" stroke="' + INK + '" stroke-width="2.6"/>';
  if (!X) b += clipD(TB, [0, 1, 2, 3, 4, 5].map(function (i) { return '<path d="M-60 ' + (-94 + i * 22) + ' q60 12 120 0" stroke="#f8f2e4" stroke-width="6" fill="none"/>'; }).join("")) + '<path d="' + TB + '" fill="url(#hatch)" opacity=".3"/>';
  else { b += clipD(TB, '<rect x="-60" y="-16" width="120" height="60" fill="' + K.c + '" opacity=".6"/>'); for (var i = 0; i < 6; i++) [-1, 1].forEach(function (d) { var yy = -100 + i * 12, rd = "M" + d * 5 + " " + yy + " C" + d * 24 + " " + (yy - 6) + " " + d * 42 + " " + (yy + 2) + " " + d * (36 - Math.abs(i - 3)) + " " + (yy + 15) + (i < 4 ? " Q" + d * 24 + " " + (yy + 20) + " " + d * 14 + " " + (yy + 16) : ""); b += P_(rd, XSE, 5.6) + P_(rd, BONEX, 3.4); }); b += '<path d="M0 2 C-14 -8 -36 -10 -36 2 C-34 18 -16 26 0 18 C16 26 34 18 36 2 C36 -10 14 -8 0 2 Z" fill="' + BONEX + '" stroke="' + XSE + '" stroke-width="2"/>' + spineG([[0, 6], [0, -50], [0, -112]], o.sp ? o.sp[0] : BONEX, o.sp ? o.sp[1] : 0, t); }
  g += R(-13 + sw, hy - 126, 26, 26, SKINB, 2.2) + G(sw * 0.8, hy, 1, b);
  var hd = "", m = o.mood || "smile", C = [];
  if (back) hd = E(-50, 2, 9, 13, SKINB, 2.2) + E(50, 2, 9, 13, SKINB, 2.2);
  else {
    hd = E(-50, 4, 9, 13, SKINB, 2.2) + E(50, 4, 9, 13, SKINB, 2.2) + '<path d="M0 -58 C36 -58 52 -32 50 2 C50 36 26 54 0 54 C-26 54 -50 36 -50 2 C-52 -32 -36 -58 0 -58 Z" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2.6"/>';
    var bl = wrap(t, 0, 2.9) < 0.12; hd += [-20, 20].map(function (e) { return (bl ? line(e - 7, 4, e + 7, 4, INK, 3) : E(e, 4, 8.5, 9.5, "#fff", 1.8) + circle(e, 5, 5.6, "#4a3020", false, 0) + circle(e + 2, 3, 1.9, "#fff", false, 0)) + P_("M" + (e - 9) + " -14 q9 -6 18 0", K.hair, 3.2); }).join("") + P_("M-4 16 q4 4 8 0", INK, 2.2) + '<ellipse cx="-33" cy="22" rx="9" ry="6" fill="#ee8f7a" opacity=".5"/><ellipse cx="33" cy="22" rx="9" ry="6" fill="#ee8f7a" opacity=".5"/>' + (m === "smile" ? '<path d="M-15 25 C-6 30 6 30 15 25 C14 40 6 44 0 44 C-6 44 -14 40 -15 25 Z" fill="#8a3a34" stroke="' + INK + '" stroke-width="1.8"/><path d="M-7 39 q7 -5 14 0" stroke="#e98a86" stroke-width="4" fill="none"/>' : P_("M-9 32 q9 " + (m === "worry" ? -7 : 5) + " 18 0", INK, 2.6));
  }
  var cc = back ? [[-34, 22, 17], [-12, 32, 17], [12, 32, 17], [34, 22, 17], [-44, -2, 18], [44, -2, 18], [0, 8, 26], [-22, 0, 24], [22, 0, 24], [-40, -28, 20], [40, -28, 20], [-22, -48, 20], [22, -48, 20], [0, -56, 20], [0, -28, 28], [-22, -26, 22], [22, -26, 22]] : [[-46, -26, 15], [46, -26, 15], [-38, -44, 18], [38, -44, 18], [-18, -56, 19], [18, -56, 19], [0, -62, 19], [-16, -40, 14], [8, -42, 15], [28, -36, 12]];
  cc.forEach(function (c) { hd += circle(c[0], c[1], c[2], K.hair, false, 2.6); }); cc.forEach(function (c) { hd += '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + (c[2] - 1) + '" fill="' + K.hair + '"/>'; }); cc.forEach(function (c) { hd += P_("M" + (c[0] - 7) + " " + (c[1] + 2) + " a8 8 0 1 1 11 5", mix(K.hair, "#ffffff", 0.28), 2.2); });
  g += G(sw * 1.2 + (o.hx || 0), hy - 164, 0.98, hd, (o.hr_ || 0) + sw * 0.7); if (!back) g += ar_(-1) + ar_(1);
  return E(x, y + 2, 62 * s, 9 * s, "#a98d62", 0, ' opacity=".5"') + G(x, y, s, g);
}
// إيد كبير جاية من (x0,y0) وماسكة عند p
function grab(x0, y0, p, s, a, sleeve) { var d = Math.atan2(p[1] - y0, p[0] - x0) * 57.3, w = add(p, d, -30 * s); return '<path d="' + taperPath([x0, y0], w, 44 * s, 27 * s) + '" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="3"/>' + (sleeve === 0 ? "" : '<path d="' + taperPath([x0, y0], lp([x0, y0], w, sleeve || 0.55), 60 * s, 48 * s) + '" fill="' + TEE + '" stroke="' + INK + '" stroke-width="3"/><path d="' + taperPath([x0, y0], lp([x0, y0], w, sleeve || 0.55), 60 * s, 48 * s) + '" fill="url(#hatch)" opacity=".4"/>') + handD(w, a == null ? d : a, SKINB, s); }
var KNEEL = [[[104, -22], [96, 44], 0], [[84, 10], [-6, 40], 0]];
function dLegs(y, a, b) { var q = function (p) { var k = ik([2, 4], [p[0], FYT - 14 - p[1] - y], 117, 117, -1); return [k[0], k[1], 0]; }; return [q(a), q(b)]; }
function lerpL(A, B, k) { return A.map(function (l, i) { return [lp(l[0], B[i][0], k), lp(l[1], B[i][1], k), 0]; }); }
// الأب ماشي ورا الطفل بالطريقة الغلط. x مكان قدم الطفل
function wrongWalk(x, t, o) {
  o = o || {}; var s = 0.7, dy = 716, kid = stT(x, FYT, s, t, Object.assign({ lean: 13, tip: 0.8, up: 1, w: 17, h1: [x + 26, 640], h2: [x + 40, 640], mood: "worry", be: -1 }, o.k || {})), a = wFoot(t / 1.4, 17, 14), b = wFoot(t / 1.4 + 0.5, 17, 14), dx = x - 62;
  var D = dad(dx, dy, 1, t, { mood: o.mood || "smile", tilt: 14, h1: TL.h1, h2: TL.h2, a1: 80, a2: 80, legs: dLegs(dy, a, b) }); return E(dx, FYT + 4, 90, 12, "#a98d62", 0, ' opacity=".4"') + D.back + kid + D.front;
}
// الأب نازل لمستوى الطفل والطفل ماشي ناحيته. rel: كل إيد سابت قد إيه
function rightWalk(x, t, o) {
  o = o || {}; var s = 0.7, y = 890, sh = FYT - 0.7 * (11 + 111 + 92), kid = stT(x, FYT, s, t, Object.assign({ flip: 1, lean: 3, w: 12, h1: [x - 74, sh + 10], h2: [x - 78, sh + 2], mood: "smile" }, o.k || {})), r1 = o.r1 || 0, r2 = o.r2 || 0, h1 = lp(TL.h1, [TL.h1[0] - 80, TL.h1[1] + 90], r1), h2 = lp(TL.h2, [TL.h2[0] - 90, TL.h2[1] + 60], r2);
  var D = dad(o.dx || 170, y, 1, t, { mood: "smile", tilt: 6, h1: add(h1, 0, -20), h2: add(h2, 0, -20), a1: 4 + 20 * r1, a2: 4 + 20 * r2, legs: KNEEL }); return D.back + kid + D.front;
}
// قطاع الكوع: out = راس الكعبرة سابت مكانها
function elbowB(t, out, glow) {
  var g = '<path d="M-74 340 C-84 200 -92 110 -80 20 C-72 -90 -56 -210 -44 -330 L44 -330 C62 -210 82 -100 84 20 C92 110 84 200 76 340 Z" fill="' + XS + '" stroke="' + INK + '" stroke-width="4"/><path d="M-74 340 C-84 200 -92 110 -80 20 C-72 -90 -56 -210 -44 -330 L44 -330 C62 -210 82 -100 84 20 C92 110 84 200 76 340 Z" fill="url(#hatch)" opacity=".3"/>';
  g += shape("M-20 340 L-18 110 C-22 80 -56 66 -58 40 C-60 16 -36 6 -14 20 C-4 26 4 24 12 14 C28 0 58 8 58 36 C58 62 24 80 20 110 L22 340 Z", BONEX, false, 3.4);
  g += shape("M-50 34 C-64 10 -56 -24 -38 -34 L-34 -330 H-12 L-8 -34 C-2 -14 -8 -2 -16 6 C-28 2 -40 14 -50 34 Z", BONEX, false, 3.4);
  g += G(0, -46 * out, 1, shape("M14 -6 C14 -14 56 -14 56 -4 V-20 C56 -28 46 -28 44 -40 L38 -330 H18 L22 -40 C20 -28 12 -28 12 -20 Z", BONEX, false, 3.4));
  g += '<ellipse cx="33" cy="' + f(-26 + 20 * out) + '" rx="' + f(32 - 4 * out) + '" ry="12" fill="none" stroke="' + INK + '" stroke-width="15" transform="rotate(' + f(-16 * out) + ' 33 -20)"/><ellipse cx="33" cy="' + f(-26 + 20 * out) + '" rx="' + f(32 - 4 * out) + '" ry="12" fill="none" stroke="#8fb0cf" stroke-width="10" transform="rotate(' + f(-16 * out) + ' 33 -20)"/>';
  return g + glowC(34, -14, 130 + 8 * Math.sin(t * 8), "gR", glow * 0.5);
}
// كنبة من قدام
function sofaF(t) {
  var s = glowDefs() + '<rect x="-700" y="-700" width="2040" height="2500" fill="#efe3c8"/>'; for (var i = -7; i < 14; i++) s += '<rect x="' + i * 100 + '" y="-300" width="46" height="1210" fill="#e7d8b6" opacity=".7"/>';
  s += R(-700, 911, 2040, 24, "#f8f2e4", 2) + R(-700, FYT, 2040, 900, "#cfa97a", 2.6); for (i = 0; i < 6; i++) s += line(-700, FYT + 26 + i * 34, 1340, FYT + 26 + i * 34, "#b08856", 2);
  s += R(70, 250, 110, 140, "#a8794a", 2.6) + R(82, 262, 86, 116, "#f8f2e4", 1.6) + heart(126, 324, 1, "#d98f76") + R(470, 230, 120, 120, "#a8794a", 2.6) + R(482, 242, 96, 96, "#bcd6e2", 1.6) + circle(550, 270, 14, "#f2cf5a", false, 2) + P_("M484 336 l28 -40 l22 24 l18 -20 l24 36", OLIVE, 5);
  s += R(-60, 500, 760, 390, "#87a094", 3, 34); [-40, 206, 452].forEach(function (x) { s += R(x, 516, 238, 210, "#9bb0a4", 3, 26) + R(x, 704, 238, 84, "#a9bdb1", 3, 20); }); s += R(-60, 780, 760, 116, "#87a094", 3, 10) + '<rect x="-60" y="500" width="760" height="396" fill="url(#hatch)" opacity=".4"/>' + R(0, 896, 22, 38, WOOD3, 2.4) + R(610, 896, 22, 38, WOOD3, 2.4) + pillow(560, 640, 110, 90, 12, "#e2b23c");
  return s + E(320, FYT + 58, 380, 40, "#c9705a", 2.4) + E(320, FYT + 58, 330, 30, "#e3b98c", 1.6);
}
function ball(x, y, r, a) { return G(x, y, r / 40, circle(0, 0, 40, "#e2705e", true, 3) + '<path d="M-38 -10 Q0 -34 38 -10 M-38 12 Q0 36 38 12" stroke="#f8f2e4" stroke-width="8" fill="none"/>', a); }
function footPr(x, y, a, s, L, col) { return G(x, y, s, '<g transform="scale(' + (L ? -1 : 1) + ' 1)"><path d="M-7 14 C-13 4 -11 -12 -3 -16 C8 -20 13 -8 9 2 C6 8 8 14 5 20 C1 26 -5 22 -7 14 Z" fill="' + col + '"/><circle cx="-6" cy="-23" r="4.4" fill="' + col + '"/><circle cx="2" cy="-25" r="3.4" fill="' + col + '"/><circle cx="8" cy="-22" r="3" fill="' + col + '"/><circle cx="12.5" cy="-17" r="2.6" fill="' + col + '"/></g>', a); }
// دكتور أطفال: نفس جسم الأب بألوان تانية
function doctor(x, y, t, o) {
  var sv = [TEE, TEED, CHINO, CHINOD, HAIRP]; TEE = "#fbf8ee"; TEED = "#d9d6ca"; CHINO = "#5c7f8c"; CHINOD = "#48666f"; HAIRP = "#9a958c"; DOCF = 1; var D = dad(x, y, 1, t, o); DOCF = 0; TEE = sv[0]; TEED = sv[1]; CHINO = sv[2]; CHINOD = sv[3]; HAIRP = sv[4];
  D.back += G(x, y, 1, P_("M-16 -178 C-14 -120 10 -110 24 -120 C34 -130 30 -160 24 -176", "#36424a", 6) + G(30, -262, 1, circle(4, 0, 15, "none", false, 3) + line(-11, 0, -34, 2, INK, 3)));
  return D;
}

// ══ الأب الجديد: شعر أسود كيرلي، دقن خفيفة، قميص نبيتي بكم مرفوع، جينز وكوتشي أبيض ══
var DOCF = 0, HAIRM = "#241d1b"; TEE = "#a3473f"; TEED = "#7f352f"; CHINO = "#4d6a8c"; CHINOD = "#3b5470";
function shirtD() { return P_("M31 -168 C40 -120 36 -50 30 16", TEED, 4) + [-140, -106, -72, -38].map(function (y) { return circle(37, y, 2.8, "#f3e6d0", false, 1.2); }).join("") + shape("M-20 -186 C-8 -176 8 -172 20 -178 L34 -160 C22 -154 4 -158 -8 -164 Z", "#b9574e", false, 2.4) + P_("M-26 -4 q6 -14 2 -30", TEED, 3); }
function headM(t, m) {
  var FC = "M-24 14 C-28 -10 -50 -26 -48 -62 C-46 -100 -14 -114 14 -110 C40 -106 51 -88 49 -66 L51 -58 C57 -50 66 -42 62 -37 C59 -33 53 -35 52 -34 C55 -28 54 -25 51 -22 C54 -18 52 -13 49 -11 C52 2 42 12 27 11 C15 10 8 4 4 4 L6 16 Z", g = '<path d="' + FC + '" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>';
  g += clipD(FC, '<path d="M-14 -46 C-8 -30 6 -26 20 -29 C34 -34 44 -36 60 -34 L60 20 H0 C-8 0 -14 -20 -14 -46 Z" fill="' + HAIRM + '" opacity=".24"/>' + [[2, -14], [10, -4], [18, 4], [28, 6], [38, 4], [12, -18], [22, -8], [32, -2], [43, -3], [0, -26], [-6, -34]].map(function (p) { return line(p[0], p[1], p[0] + 1.5, p[1] + 3.5, HAIRM, 1.6); }).join(""));
  var C = [[-34, -26, 11], [-44, -42, 14], [-50, -62, 16], [-48, -84, 18], [-34, -104, 19], [-12, -118, 20], [12, -122, 20], [34, -114, 18], [50, -98, 14], [-28, -52, 14], [-30, -76, 19], [-8, -94, 21], [16, -100, 18], [36, -94, 12], [-16, -66, 11]];
  C.forEach(function (c) { g += circle(c[0], c[1], c[2], HAIRM, false, 2.6); }); C.forEach(function (c) { g += '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + (c[2] - 1) + '" fill="' + HAIRM + '"/>'; });
  C.forEach(function (c, i) { if (i !== 14) g += P_("M" + (c[0] - 8) + " " + (c[1] + 2) + " a8 8 0 1 1 11 5", "#5c4c46", 2.2); });
  g += '<path d="M-20 -46 C-26 -66 2 -68 2 -50 C2 -38 -6 -28 -12 -32 C-16 -34 -16 -40 -20 -46 Z" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2"/>' + P_("M-12 -50 q8 -4 8 6", INK, 1.5);
  if (m === "smile" || m === "laugh") g += P_("M27 -61 q8 -8 16 0", INK, 3); else g += E(36, -61, 7.5, 6.5, "#fff", 1.6) + circle(39, -61, 3.8, "#3a2a20", false, 0);
  g += P_("M23 -76 q12 -8 26 0", HAIRM, 5.4);
  return g + (m === "calm" ? P_("M36 -20 q7 2 14 -2", "#8a4a40", 3) : '<path d="M29 -25 C37 -20 46 -21 52 -25 C52 -13 46 -7 40 -9 C34 -11 30 -17 29 -25 Z" fill="#fff" stroke="' + INK + '" stroke-width="2"/>');
}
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
  o = o || {}; var g = "", b = Math.sin(t * 2.2) * 1.5, pat = o.pat ? -Math.abs(Math.sin(t * 6)) * 12 : 0, sit = o.lap || o.prone || o.kneel, dy = o.kneel ? 178 : sit ? 90 : 0, kn = function (P, c, q) { return shape("M" + (q - 26) + " -20 C" + (q - 34) + " -2 " + (q - 6) + " 2 " + (q + 24) + " -4 L" + (q + 22) + " -26 Z", SNK, false, 2) + limb3(P, c, 42); };
  if (o.kneel) {   // قاعدة على ركبها على الأرض
    g += kn([[-10, -72], [94, -32], [-24, -20]], TRD, -52) + kn([[-2, -66], [104, -28], [-14, -18]], TR, -40) + line(30, -52, 92, -32, "#2e3850", 1.4, ' opacity=".5"');
  } else if (sit) {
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
    bb = o.babyG || '<g transform="translate(58 -398) scale(0.92) rotate(6)">' + babyF({ burp: o.bburp, cry: o.bcry, sleep: o.bsleep, stain: o.bstain }, t) + '</g>';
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
    back = o.kneel ? "" : limb3([[-8, -392], [-22, -310], [-14, -236]], SWTD, 22) + circle(-14, -230, 10, SKINB, false, 1.8);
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
  h += E(30, -484, 3.6, 4.4 * bl, INK, 0) + (o.smile ? P_("M22 -499 q9 -7 18 -1", HR4D, 2.6) : line(22, -498, 40, -500, HR4D, 2.6) + line(32, -489, 38, -492, INK, 1.6));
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
// ══ رسومات «ليه راس ابنك مسطّحة»: بيبي جديد (أفرول أخضر منقّط)، راس من فوق وعضم الجمجمة، راس من الجنب بتتفرد، وسرير من فوق ══
var RM = "#8db89a", RMD = "#6b9679", RML = "#a9ccb2", HRF = "#5b3b28", HRFL = "#80583d", MEMB = "#e79f8c", BONEB = "#fbf3df", LINEN = "#f3f1ea", SKD = "#e3a98a";
TEE = "#3f8f8a"; TEED = "#2f6f6b"; HAIRP = "#5b3b28";
function GG(x, y, s, inner, rot, sx) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + (rot || 0).toFixed(2) + ') scale(' + (s * (sx == null ? 1 : sx)).toFixed(4) + ' ' + s.toFixed(4) + ')">' + inner + '</g>'; }
function mp(A, B, k) { k = clamp(k); var b = B.match(/-?[\d.]+/g), i = 0; return A.replace(/-?[\d.]+/g, function (n) { return (+n + (+b[i++] - n) * k).toFixed(1); }); }
function PF(d, c, sw, ex) { return '<path d="' + d + '" fill="' + c + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 3 : sw) + '" stroke-linejoin="round"' + (ex || "") + '/>'; }
function hat(d, k) { return '<path d="' + d + '" fill="url(#hatch)" opacity="' + (k || .28) + '"/>'; }
function noStroke(d, c, k) { return '<path d="' + d + '" fill="' + c + '" opacity="' + (k == null ? 1 : k) + '"/>'; }

// ── راس من فوق (المناخير لفوق). o: k تسطيح، skull، gap تباعد العضم، mold تراكب، brain، br مقاس المخ، red ضغط، long راس طويلة، ridge، fuse، glow فواصل، ideal دايرة منقطة
var TR0 = "M0 -186 C92 -186 152 -112 154 -14 C156 98 98 186 0 186 C-98 186 -156 98 -154 -14 C-152 -112 -92 -186 0 -186 Z";
var TF = "M0 -196 C100 -198 164 -124 158 -34 C156 32 84 126 8 174 C-104 198 -160 104 -156 -10 C-152 -112 -92 -194 0 -196 Z";
var TL_ = "M0 -232 C70 -232 112 -140 114 -14 C116 112 72 236 0 236 C-72 236 -116 112 -114 -14 C-112 -140 -70 -232 0 -232 Z";
function headTop(x, y, s, t, o) {
  o = o || {}; var D = o.long ? mp(TR0, TL_, o.long) : mp(TR0, TF, o.k || 0), g = "", lg = o.long || 0, ex = 154 - 40 * lg, ny = -186 - 46 * lg - 10 * (o.k || 0), sh = 12 * (o.k || 0);
  // ودان ومناخير
  g += E(-ex - 6, -26, 20, 36, SKINB, 3) + E(ex + 6, -26 - sh * 1.6, 20, 36, SKINB, 3) + P_("M" + (-ex - 12) + " -44 q-8 18 2 36 M" + (ex + 12) + " " + (-44 - sh * 1.6) + " q8 18 -2 36", "#b5765a", 3) + PF("M-24 " + (ny + 14) + " C-20 " + (ny - 30) + " 20 " + (ny - 30) + " 24 " + (ny + 14) + " Z", SKINB, 3);
  if (o.skull) {
    g += PF(D, MEMB, 3.2); var m = o.mold || 0, gp = o.gap || 0, inn = "";
    if (o.brain) inn += topBrain(t, (o.br || .9), o.k || 0, lg, o.bcol);
    if (o.glow > 0) inn += noStroke(D, "#ffd35a", o.glow * (.55 + .3 * Math.sin(t * 6)));
    if (o.solid) inn = PF(D, BONEB, 3) + hat(D, .25) + P_("M-150 -30 q12 -12 24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 M0 -26 q-8 10 0 20 t0 20 t0 20 t0 20 t0 20 t0 20 M-110 158 q30 -46 110 -52 q80 6 110 52", "#cbb98f", 3);
    else var B = [["M-8 -260 V-86 C-22 -70 -36 -58 -52 -48 C-90 -38 -130 -44 -190 -40 V-260 Z", -.5, -.9], ["M8 -260 V-86 C22 -70 36 -58 52 -48 C90 -38 130 -44 190 -40 V-260 Z", .5, -.9], ["M-190 -26 C-130 -30 -90 -24 -50 -32 C-34 -22 -18 -8 -8 4 V104 C-50 120 -90 134 -112 190 H-190 Z", -1, .15], ["M190 -26 C130 -30 90 -24 50 -32 C34 -22 18 -8 8 4 V104 C50 120 90 134 112 190 H190 Z", 1, .15], ["M0 118 C44 132 84 150 100 196 V280 H-100 V196 C-84 150 -44 132 0 118 Z", 0, 1]];
    if (!o.solid) B.forEach(function (b, i) { var e = gp * 26 - m * 15, zz = "translate(" + f(b[1] * e) + " " + f(b[2] * e) + ")"; inn += op(o.bone == null ? 1 : o.bone, '<g transform="' + zz + '">' + PF(b[0], BONEB, 3) + hat(b[0], .22) + "</g>"); });
    if (o.fuse > 0) inn += '<path d="M0 -90 V' + f(lerp(-90, 122, o.fuse)) + '" stroke="' + BONEB + '" stroke-width="40"/><path d="M0 -90 q9 20 0 40 q-9 20 0 40 q9 20 0 40 q-9 20 0 40 q9 20 0 52" pathLength="1" stroke-dasharray="' + o.fuse.toFixed(3) + ' 1" stroke="#e8412f" stroke-width="11" fill="none" stroke-linecap="round" opacity="' + f(.75 + .25 * Math.sin(t * 7)) + '"/>';
    g += clipD(D, inn) + '<path d="' + D + '" fill="none" stroke="' + INK + '" stroke-width="3.6"/>';
  } else {
    g += PF(D, SKINB, 3.2); var H = "", i, a;
    H += PF("M-190 -60 C-150 -138 -90 -150 -46 -142 C-24 -152 24 -152 46 -142 C90 -150 150 -138 190 -60 V280 H-190 Z", HRF, 3);
    for (i = 0; i < 44; i++) { a = i / 44 * 6.283; var r0 = 26 + (i % 3) * 14, r1 = 96 + (i % 4) * 26, tw = .55; H += P_("M" + f(Math.cos(a) * r0) + " " + f(46 + Math.sin(a) * r0) + " Q" + f(Math.cos(a + tw * .4) * (r0 + r1) / 2) + " " + f(46 + Math.sin(a + tw * .4) * (r0 + r1) / 2) + " " + f(Math.cos(a + tw) * r1) + " " + f(46 + Math.sin(a + tw) * r1), i % 2 ? HRFL : "#472c1d", 3); }
    H += P_("M-10 46 a11 11 0 1 1 14 11 a22 22 0 0 1 -30 -16", HRFL, 4);
    g += clipD(D, H) + '<path d="' + D + '" fill="none" stroke="' + INK + '" stroke-width="3.6"/>';
    if (o.brain) g += op(o.brain, clipD(D, noStroke(D, "#fbe3d4") + topBrain(t, o.br || .86, o.k || 0, lg, o.bcol)) + '<path d="' + D + '" fill="none" stroke="' + INK + '" stroke-width="3.6"/>');
  }
  if (o.ideal > 0) g += '<path d="' + TR0 + '" pathLength="100" stroke-dasharray="2.2 1.6" fill="none" stroke="' + BLUE + '" stroke-width="7" opacity="' + f(o.ideal) + '"/>';
  if (o.flatLine > 0) g += P_("M" + f(lerp(158, -4, o.flatLine)) + " " + f(lerp(26, 188, o.flatLine)) + " L172 14", RED, 11);
  if (o.red > 0) g += glowC(96, 112, 92 + 7 * Math.sin(t * 6), "gR", o.red);
  return GG(x, y, s, g, o.rot);
}
function topBrain(t, s, k, lg, col) {
  var D = lg ? mp(TR0, TL_, lg) : mp(TR0, TF, k), g = PF(D, col || BRAIN, 3), Z = ["M-20 -150 C-60 -140 -50 -110 -90 -112", "M-24 -100 C-60 -84 -84 -100 -116 -70", "M-26 -50 C-60 -60 -70 -30 -124 -34", "M-24 0 C-60 -14 -80 20 -128 10", "M-26 50 C-60 36 -80 70 -120 56", "M-24 100 C-50 84 -70 116 -100 104", "M-20 146 C-40 134 -50 150 -66 146"];
  Z.forEach(function (z) { g += P_(z, "#b9726a", 6) + '<g transform="scale(-1 1)">' + P_(z, "#b9726a", 6) + '</g>'; });
  g += P_("M0 -184 q7 46 0 92 q-7 46 0 92 q7 46 0 92 q-5 40 0 90", INK, 5);
  return GG(0, 0, s, clipD(D, g) + '<path d="' + D + '" fill="none" stroke="' + INK + '" stroke-width="3.4"/>');
}

// ── راس من الجنب، وشها يمين، والصفر عند الرقبة. k: ضهر الراس مفرود
var HSF = "M-20 6 C-44 4 -60 -10 -60 -42 C-60 -78 -62 -120 -52 -150 C-36 -176 22 -164 40 -150 C66 -132 86 -104 80 -72 C80 -66 78 -62 80 -57 C87 -53 92 -46 88 -41 C86 -37 80 -37 78 -36 C84 -33 84 -27 79 -25 C84 -21 82 -15 76 -13 C80 -3 72 7 56 7 C40 9 26 6 14 8 Z";
var HSR = "M-20 6 C-44 2 -72 -18 -80 -62 C-84 -108 -58 -138 -28 -146 C4 -156 32 -148 50 -138 C74 -122 84 -100 80 -74 C80 -66 78 -62 80 -57 C87 -53 92 -46 88 -41 C86 -37 80 -37 78 -36 C84 -33 84 -27 79 -25 C84 -21 82 -15 76 -13 C80 -3 72 7 56 7 C40 9 26 6 14 8 Z";
function headS(t, k, m, o) {
  o = o || {}; var D = mp(HSR, HSF, k), g = PF(D, SKINB, 2.4) + hat(D, .2);
  g += clipD(D, PF("M-120 -200 H70 C78 -170 78 -140 72 -120 C54 -128 34 -122 20 -108 C-4 -112 -22 -98 -26 -72 C-30 -52 -40 -34 -58 -24 L-120 -20 Z", HRF, 2) + [0, 1, 2, 3, 4, 5, 6].map(function (i) { return P_("M" + (-24 + i * 14) + " " + (-104 - i * 2) + " C" + (-40 + i * 10) + " " + (-118 - i * 4) + " " + (-52 + i * 8) + " " + (-136) + " " + (-50 + i * 14) + " -160", HRFL, 2); }).join("") + [0, 1, 2, 3].map(function (i) { return P_("M-34 " + (-86 + i * 15) + " C-50 " + (-86 + i * 13) + " -64 " + (-80 + i * 13) + " -80 " + (-70 + i * 12), HRFL, 2); }).join("")) + '<path d="' + D + '" fill="none" stroke="' + INK + '" stroke-width="2.6"/>';
  g += PF("M-14 -44 C-22 -62 4 -70 8 -50 C10 -38 0 -26 -8 -28 C-12 -30 -10 -38 -14 -44 Z", SKINB, 2) + P_("M-6 -50 q8 -2 6 10", "#b5765a", 1.8);
  if (m === "sleep") g += P_("M46 -52 q9 8 19 0 M49 -47 l-3 4 M56 -45 v5 M63 -48 l3 4", INK, 2.6); else if (m === "happy") g += P_("M46 -48 q9 -11 19 0", INK, 3);
  else g += E(55, -51, 9.5, 10.5, "#fff", 1.8) + circle(58, -50, 6.2, "#4a3020", false, 0) + circle(60.5, -53, 2.2, "#fff", false, 0) + P_("M45 -58 Q54 -66 66 -57", INK, 2.4);
  g += P_("M43 -72 q12 -8 24 -2", HRFL, 3.2) + '<ellipse cx="43" cy="-28" rx="13" ry="9" fill="#ef7f6c" opacity=".45"/>';
  g += m === "happy" ? PF("M54 -27 C62 -22 72 -24 79 -27 C80 -14 72 -7 64 -9 C58 -11 54 -18 54 -27 Z", "#8a3a34", 1.8) : P_(m === "worry" ? "M62 -16 q8 -8 16 -4" : "M62 -22 q8 5 16 0", INK, 2.4);
  return g;
}
// طرف مدوّر للبيبي (كم أو رجل)
function lmb(P, w, col) { var d = smooth(P); return '<path d="' + d + '" stroke="' + INK + '" stroke-width="' + f(w + 5.6) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="' + d + '" stroke="' + col + '" stroke-width="' + f(w) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'; }
function fist(x, y, r, col) { return circle(x, y, r, col || SKINB, false, 2.6) + P_("M" + f(x - r * .1) + " " + f(y - r * .5) + " q" + f(r * .6) + " " + f(r * .2) + " " + f(r * .4) + " " + f(r * .9), "#b5765a", 2); }
function footB(x, y, s, rot) { return GG(x, y, s, PF("M-16 -14 C2 -20 30 -14 38 2 C42 14 28 18 -6 17 C-20 14 -22 -6 -16 -14 Z", SKINB, 2.6) + P_("M31 -3 v7 M25 -6 v7", INK, 1.6), rot); }
function dotsR(D) { var s = ""; for (var i = 0; i < 60; i++) s += '<circle cx="' + (-150 + (i % 10) * 34 + (Math.floor(i / 10) % 2) * 17) + '" cy="' + (-170 + Math.floor(i / 10) * 40) + '" r="5" fill="#f4f8ee"/>'; return clipD(D, s); }

// ── بيبي قاعد من الجنب (وشه يمين). الصفر على الأرض تحت الحوض. راسه ~ ربع الطول
function sitS(x, y, s, t, o) {
  o = o || {}; var b = Math.sin(t * 2.2) * 2, D = "M-54 -190 C-84 -150 -92 -50 -74 -4 C-40 18 40 16 62 -8 C72 -60 58 -150 34 -190 C10 -206 -34 -206 -54 -190 Z", w = o.wave ? Math.sin(t * 7) * 10 : 0, h = o.hand || [104, -92 + w], g = "";
  g += '<ellipse cx="50" cy="16" rx="190" ry="20" fill="' + INK + '" opacity=".2"/>';
  g += lmb([[24, -26], [96, -46], [150, -16]], 46, RMD) + footB(166, -22, 1, -62) + lmb([[16, -168 + b], [60, -120 + b], [h[0] - 14, h[1] - 14]], 32, RMD) + fist(h[0] - 6, h[1] - 14, 16, "#e3b08f");
  g += R(-24, -222 + b, 44, 44, SKINB, 2.6) + PF(D, RM, 3) + dotsR(D) + hat(D, .3) + P_("M-46 -190 Q-8 -170 30 -190", "#f8f5ea", 9);
  g += lmb([[-20, -24], [70, -34], [128, 0]], 50, RM) + footB(146, -4, 1.05, -66);
  g += lmb([[-14, -164 + b], [22, -108 + b], [h[0], h[1]]], 34, RM) + fist(h[0] + 12, h[1], 17);
  return GG(x, y, s, g + GG(-4, -204 + b, 1.12, headS(t, o.k || 0, o.m, o), (o.tilt || 0) + Math.sin(t * 1.7) * 1.4), 0, o.flip ? -1 : 1);
}
// ── بيبي نايم على ضهره من الجنب: الراس شمال ووشه لفوق. الصفر عند مرتبة تحت نص الجسم
function lieS(x, y, s, t, o) {
  o = o || {}; var b = 5 * Math.sin(t * 2), hb = lerp(80, 60, o.k || 0), D = "M-6 -88 C40 -" + f(112 + b) + " 150 -" + f(110 + b) + " 206 -76 C226 -50 222 -12 200 -4 H-2 C-24 -20 -26 -70 -6 -88 Z", g = "";
  g += lmb([[186, -46], [262, -96], [312, -30]], 48, RMD) + footB(322, -24, 1, -88) + R(-40, -76, 50, 60, SKINB, 0) + PF(D, RM, 3) + GG(150, 20, 1, "", 0) + clipD(D, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map(function (i) { return '<circle cx="' + (10 + (i % 7) * 34) + '" cy="' + (-78 + Math.floor(i / 7) * 40 + (i % 2) * 16) + '" r="5" fill="#f4f8ee"/>'; }).join("")) + hat(D, .3);
  g += lmb([[176, -36], [250, -66], [300, -14]], 50, RM) + footB(312, -12, 1.05, -88) + lmb([[26, -76], [58, -34], [6 + 3 * Math.sin(t * 2), -26]], 32, RM) + fist(-8, -30, 16);
  return GG(x, y, s, GG(-20, -hb * 1.12, 1.12, headS(t, o.k || 0, o.m || "sleep"), -90) + g);
}
// ── وقت البطن من الجنب (وشه يمين). lift 0..1
function tumS(x, y, s, t, o) {
  o = o || {}; var l = o.lift == null ? 1 : o.lift, n = [lerp(96, 88, l), lerp(-44, -96, l)], D = "M-150 -66 C-120 -100 -40 -" + f(80 + 14 * l) + " 40 -" + f(84 + 34 * l) + " C80 -" + f(96 + 40 * l) + " 118 -" + f(70 + 40 * l) + " 112 -" + f(36 + 30 * l) + " C104 -14 40 -6 -10 -4 H-130 C-166 -10 -170 -46 -150 -66 Z", kk = Math.sin(t * 5) * 14, g = "";
  g += '<ellipse cx="-10" cy="4" rx="250" ry="16" fill="' + INK + '" opacity=".2"/>' + lmb([[-130, -40], [-200, -34], [-252, -36 - 20 - kk]], 44, RMD) + footB(-258, -66 - kk, .95, 190);
  g += lmb([[84, -70 - 16 * l], [120, -22], [170, -14]], 32, RMD) + fist(182, -14, 16, "#e3b08f") + PF(D, RM, 3) + GG(-20, 20, 1, "") + clipD(D, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17].map(function (i) { return '<circle cx="' + (-140 + (i % 9) * 32) + '" cy="' + (-76 + Math.floor(i / 9) * 42 + (i % 2) * 14) + '" r="5" fill="#f4f8ee"/>'; }).join("")) + hat(D, .3);
  g += lmb([[-120, -34], [-190, -18], [-246, -22]], 48, RM) + footB(-262, -20, 1, 176);
  g += GG(n[0], n[1], 1.12, headS(t, o.k || 0, o.m || "happy"), lerp(18, -6, l) + 3 * Math.sin(t * 2.2)) + lmb([[62, -62 - 18 * l], [88, -20], [144, -10]], 34, RM) + fist(158, -10, 17);
  return GG(x, y, s, g, 0, o.flip ? -1 : 1);
}

// ── وش من قدام. turn -1..1، m: sleep/happy/worry/calm. الصفر عند نص الوش
var FC = "M0 -132 C74 -132 118 -84 116 -20 C120 2 124 22 116 46 C104 92 58 118 0 118 C-58 118 -104 92 -116 46 C-124 22 -120 2 -116 -20 C-118 -84 -74 -132 0 -132 Z";
function faceF(t, o) {
  o = o || {}; var q = o.turn || 0, dx = q * 52, g = "", m = o.m, bl = o.blink == null ? wrap(t, 0, 3.4) < .13 : o.blink, e = [-1, 1];
  var ear = function (z) { var X = z * 120 + (z * q < 0 ? q * 62 : 0), w = 20 + (z * q < 0 ? 5 * Math.abs(q) : 0); return E(X, 18, w, 28, SKINB, 3) + P_("M" + f(X + z * 4) + " 6 q" + z * 10 + " 12 " + -z * 2 + " 24", "#b5765a", 3); };
  e.forEach(function (z) { if (z * q > -.12 && z * q < .4) g += ear(z); });
  g += PF(FC, SKINB, 3.2) + clipD(FC, '<ellipse cx="' + f(dx) + '" cy="150" rx="150" ry="60" fill="#e3a282" opacity=".4"/>');
  g += clipD(FC, PF("M-160 -180 H160 V" + f(-20 - q * 0) + " C" + f(110 + dx) + " -50 " + f(80 + dx) + " -84 " + f(30 + dx) + " -88 C" + f(10 + dx) + " -78 " + f(-10 + dx) + " -78 " + f(-28 + dx) + " -90 C" + f(-80 + dx) + " -84 " + f(-108 + dx * .8) + " -50 -160 -16 Z", HRF, 3) + [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map(function (i) { return P_("M" + f(i * 17 + dx * .8) + " " + (-92 + Math.abs(i) * 5) + " Q" + f(i * 15 + dx * .5) + " -116 " + f(i * 9) + " -134", HRFL, 3); }).join(""));
  g += '<path d="' + FC + '" fill="none" stroke="' + INK + '" stroke-width="3.4"/>';
  e.forEach(function (z) { if (z * q <= -.12) g += ear(z); });
  var g0 = g; g = "";
  e.forEach(function (z) {
    var X = z * 48 * (1 - .18 * Math.abs(q)) + dx, w = 1 - .22 * Math.max(0, z * q);
    g += '<ellipse cx="' + f(X + z * 22) + '" cy="58" rx="' + f(23 * w) + '" ry="16" fill="#ef7f6c" opacity=".42"/>' + P_("M" + f(X - 15 * w) + " " + (m === "worry" ? (z < 0 ? -28 : -40) : -36) + (m === "worry" ? " q" + f(15 * w) + " -8 " + f(30 * w) + " " + (z < 0 ? -12 : 12) : " q" + f(15 * w) + " -9 " + f(30 * w) + " 0"), HRFL, 5);
    if (m === "sleep" || bl) g += P_("M" + f(X - 20 * w) + " 14 q" + f(20 * w) + " 13 " + f(40 * w) + " 0", INK, 4.6) + P_("M" + f(X - 14 * w) + " 22 l-3 6 M" + f(X) + " 24 v7 M" + f(X + 14 * w) + " 22 l3 6", INK, 2.6);
    else if (m === "happy") g += P_("M" + f(X - 19 * w) + " 18 q" + f(19 * w) + " -24 " + f(38 * w) + " 0", INK, 5);
    else g += E(X, 12, 21 * w, 25, "#fff", 2.8) + circle(X + (o.lx || 0) + q * 4, 14 + (o.ly || 0), 15.5, "#4a2c1a", false, 0) + circle(X + 6 + (o.lx || 0) + q * 4, 7 + (o.ly || 0), 5.4, "#fff", false, 0) + P_("M" + f(X - 23 * w) + " -4 Q" + f(X) + " -24 " + f(X + 23 * w) + " -4", INK, 4.4);
  });
  g += P_("M" + f(-8 + dx * 1.15) + " 46 q9 8 17 0", "#a9614a", 3.8);
  g += m === "happy" ? PF("M" + f(-22 + dx) + " 66 Q" + f(dx) + " 74 " + f(22 + dx) + " 66 C" + f(22 + dx) + " 96 " + f(-22 + dx) + " 96 " + f(-22 + dx) + " 66 Z", "#8a3a34", 2.8) + P_("M" + f(-10 + dx) + " 84 q10 -7 20 0", "#ea8f88", 6) : P_(m === "worry" ? "M" + f(-19 + dx) + " 82 q19 -17 38 0" : "M" + f(-15 + dx) + " 74 q15 " + (m === "sleep" ? 5 : 11) + " 30 0", INK, 4);
  return g0 + clipD(FC, g);
}
// ── بيبي من فوق على ضهره أو بطنه (الراس لفوق). الصفر عند الرقبة
function topB(x, y, s, t, o) {
  o = o || {}; var b = 1 + .018 * Math.sin(t * 2), w = Math.sin(t * 2) * 3, g = "", D = "M-62 8 C-92 60 -96 150 -78 206 C-40 238 40 238 78 206 C96 150 92 60 62 8 C30 -8 -30 -8 -62 8 Z", back = o.back;
  g += [-1, 1].map(function (z) { return lmb([[z * 46, 196], [z * 112, 236], [z * 78, 306 + z * w]], 56, z < 0 ? RM : RMD) + GG(z * 70, 330 + z * w, 1, PF("M-19 -16 C-22 8 -16 30 0 32 C16 30 22 8 19 -16 Z", SKINB, 2.6) + P_("M-9 22 v7 M0 24 v7 M9 22 v7", INK, 1.8), z * -14); }).join("");
  g += [-1, 1].map(function (z) { return lmb([[z * 54, 30], [z * 122, 34], [z * 134, -34 + z * w]], 42, RM) + fist(z * 136, -62 + z * w, 21); }).join("");
  g += R(-26, -20, 52, 40, SKINB, 2.6) + GG(0, 0, 1, PF(D, RM, 3.2) + clipD(D, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29].map(function (i) { return '<circle cx="' + (-88 + (i % 6) * 36 + (Math.floor(i / 6) % 2) * 16) + '" cy="' + (24 + Math.floor(i / 6) * 42) + '" r="5.4" fill="#f4f8ee"/>'; }).join("")) + hat(D, .3) + (back ? "" : P_("M0 14 V200", RMD, 3) + [40, 84, 128, 172].map(function (y) { return circle(0, y, 6.5, "#f8f5ea", false, 2); }).join("")), 0, b);
  if (back) g += GG(o.side > 0 ? -34 : 34, -14, 1.36, headS(t, 0, o.m || "sleep"), o.side > 0 ? 6 : -6, o.side > 0 ? 1 : -1); else g += P_("M-40 4 Q0 26 40 4", "#f8f5ea", 10) + GG(0, -104, .96, faceF(t, o), o.tilt || 0);
  return GG(x, y, s, g, o.rot || 0);
}
// ── السرير من فوق: مستطيل بأعمدة، والمرتبة فاضية
function cribTop(t, o) {
  o = o || {}; var s = '<rect x="-600" y="-600" width="1840" height="2300" fill="#d9c4a0"/>'; for (var i = 0; i < 12; i++) s += line(-600, -20 + i * 100, 1240, -20 + i * 100, "#b99c70", 2.4);
  s += R(72, 60, 520, 960, INK, 0, 22, ' opacity=".25"') + R(60, 40, 520, 960, WOOD, 4, 22) + R(92, 72, 456, 896, "#dfe8ea", 3, 10) + R(104, 84, 432, 872, LINEN, 2.4, 26);
  for (i = 0; i < 40; i++) s += circle(136 + (i % 5) * 84 + (Math.floor(i / 5) % 2) * 34, 128 + Math.floor(i / 5) * 112, 7, "#c5dbe2", false, 0);
  s += P_("M118 " + 930 + " q200 24 404 0 M118 110 q200 -14 404 0", "#cfd6d4", 3);
  for (i = 0; i < 9; i++) s += circle(76, 90 + i * 106, 11, "#e7c795", false, 2.6) + circle(564, 90 + i * 106, 11, "#e7c795", false, 2.6);
  return glowDefs() + s;
}
// لعبة دوارة / شخشيخة
function rattle(x, y, s, t) { return GG(x, y, s, R(-7, 10, 14, 86, "#e2b23c", 2.8, 7) + circle(0, 104, 17, "#d8605a", false, 2.8) + circle(0, -20, 42, "#5b9fc4", true, 3) + P_("M-40 -20 Q0 0 40 -20", "#f8f2e4", 7) + star(0, -36, 13, "#ffe27a", 0), 14 * Math.sin(t * 9)); }
function doorS(x, y, s, k) { return GG(x, y, s, R(-60, -110, 120, 220, "#a8794a", 3.4, 4) + R(-44, -92, 88, 80, "#c49460", 2.4, 3) + R(-44, 6, 88, 84, "#c49460", 2.4, 3) + circle(40, 0, 7, "#e2b23c", false, 2.2)); }
// كروت صح وغلط صغيرة
function okC(x, y, r, k) { return pbub(x, y, k, circle(0, 0, r, "#4a9a55", false, 3.6) + P_("M" + -r * .45 + " " + r * .04 + " L" + -r * .12 + " " + r * .38 + " L" + r * .48 + " " + -r * .34, "#fff", r * .22)); }
// البيبي مشيول على الكتف: من الجنب ووشه للأم (شمال). الصفر عند الرقبة
function upS(x, y, s, t) {
  var D = "M-40 2 C-66 40 -70 130 -52 186 C-24 206 40 206 62 180 C76 120 64 40 36 2 C10 -12 -18 -12 -40 2 Z", w = 5 * Math.sin(t * 3);
  return GG(x, y, s, GG(0, 0, 1, lmb([[-14, 170], [-62, 208], [-30, 274 + w]], 44, RMD) + footB(-26, 292 + w, 1, 96) + R(-22, -26, 44, 44, SKINB, 2.4) + PF(D, RM, 3) + clipD(D, dotRow()) + hat(D, .3) + lmb([[14, 168], [-40, 214], [-2, 280 - w]], 48, RM) + footB(2, 298 - w, 1.05, 96), 0) + GG(4, -6, 1.12, headS(t, 0, "calm"), 4, -1) + lmb([[-6, 34], [-62, 54], [-104, 22]], 34, RM) + fist(-114, 14, 16), 4);
}
function dotRow() { var g = ""; for (var i = 0; i < 25; i++) g += '<circle cx="' + (-70 + (i % 5) * 34 + (Math.floor(i / 5) % 2) * 16) + '" cy="' + (22 + Math.floor(i / 5) * 40) + '" r="5" fill="#f4f8ee"/>'; return g; }
// ══ رسومات فيديو حزن الأم والجنين: قطاع الأم الحامل، المشيمة والحارس، الجنين، السونار، الكنبة ══
var FETS = "#f0bfa0", FETSD = "#dba07e", WOMB = "#cfe6ee", WOMBW = "#c9727a", PLACC = "#a8434f", CORT = "#ee8a2c", DEAD = "#a9a59b", GUARD = "#7f9a4e", GUARDD = "#5f7838";
function cort(x, y, r, col) { return circle(x, y, r, col || CORT, false, 2.2) + dotC(x - r * 0.3, y - r * 0.3, r * 0.28, "#fff6e0"); }
function tear(x, y, s) { return G(x, y, s, shape("M0 -12 C5 -3 8 1 8 5 A8 8 0 0 1 -8 5 C-8 1 -5 -3 0 -12 Z", "#8fc4e4", false, 1.8)); }
// ── الجنين: الراس عند (0,0) ووشه يمين، ملفوف. o: arm (0..1 مدى حركة الدراع)، sp سرعتها، mood sad|smile|calm، us (رمادي سونار)
function fetN(t, o) {
  o = o || {}; var g = "", b = Math.sin(t * 1.6) * 2, a = o.arm == null ? 0.25 : o.arm, sp = o.sp || 4, w1 = Math.sin(t * sp) * a, w2 = Math.sin(t * sp * 0.9 + 1.4) * a;
  var limbF = function (P, w, c) { return P_(poly(P), INK, w + 5) + P_(poly(P), c, w); };
  var arm = function (sx, sy, w, c) { var a1 = lerp(60, 0, clamp(a)) + w * 42, a2 = a1 - lerp(95, 14, clamp(a)) + w * 12, e = [sx + Math.cos(a1 / 57.3) * 48, sy + Math.sin(a1 / 57.3) * 48], h = [e[0] + Math.cos(a2 / 57.3) * 42, e[1] + Math.sin(a2 / 57.3) * 42]; return limbF([[sx, sy], e, h], 21, c) + circle(h[0], h[1], 13, c, false, 2.4); };
  g += limbF([[0, 200], [84, 142], [66, 222]], 32, FETSD) + E(76, 232, 22, 12, FETSD, 2.4);
  g += arm(16, 84, w2, FETSD);
  g += shape("M-40 40 C-104 78 -110 206 -34 234 C24 250 66 214 54 158 C48 126 44 90 34 54 Z", FETS, true, 2.8) + P_("M-60 84 C-88 130 -84 184 -46 216", FETSD, 3, ' stroke-dasharray="6 7"');
  g += limbF([[-8, 206], [92, 160], [62, 238]], 34, FETS) + E(74, 250, 24, 13, FETS, 2.4);
  g += G(0, b * 0.5, 1, circle(0, 0, 66, FETS, false, 2.8) + shape("M62 10 q14 8 1 16", FETS, false, 2.2) + E(-12, 8, 10, 14, FETSD, 2) + P_("M-6 -62 q12 -14 22 -2 M4 -64 q14 -6 20 6", "#7a5236", 3.4)
    + P_("M30 2 q9 8 19 0", INK, 3) + '<ellipse cx="34" cy="24" rx="11" ry="7" fill="#ec8f7c" opacity=".55"/>' + (o.mood === "smile" ? P_("M38 34 q9 9 18 -2", "#a8434f", 3.2) : o.mood === "sad" ? P_("M40 40 q8 -7 15 -1", "#a8434f", 3) : P_("M42 37 q7 3 13 -1", "#a8434f", 3)));
  g += arm(6, 96, w1, FETS);
  if (o.us) [[FETS, "#c3c7c6"], [FETSD, "#8f9695"], ["#ec8f7c", "#b0b5b4"], ["#7a5236", "#8f9695"], ["#a8434f", "#4a5050"]].forEach(function (q) { g = g.split(q[0]).join(q[1]); });
  return g;
}
var NAVEL = [44, 150];
// ── الجنين جوه الكيس (لقطة كبيرة) ──
function wombBig(t, o) {
  var s = R(-600, -600, 1840, 2300, "#e9a9a0", 0) + '<rect x="-600" y="-600" width="1840" height="2300" fill="url(#hatch)" opacity=".5"/>', w = Math.sin(t * 1.2) * 6;
  s += E(320, 560, 296 + w, 392 - w, WOMBW, 3.4) + E(320, 560, 268 + w, 362 - w, WOMB, 3);
  for (var i = 0; i < 12; i++) { var p = wrap(t * 0.08 + hash(i), 0, 1); s += op(Math.sin(p * Math.PI) * 0.8, circle(130 + hash(i + 9) * 380, 850 - p * 560, 5 + 7 * hash(i + 4), "#eef8fb", false, 1.6)); }
  var X = 290, Y = 430 + Math.sin(t * 1.1) * 8, S = 1.3; s += tube([[X + NAVEL[0] * S, Y + NAVEL[1] * S], [450, 640], [500, 720], [430, 800], [470, 890], [520, 930]], 20, "#c9a7c4");
  return s + G(X, Y, S, fetN(t, o), 4 * Math.sin(t * 0.9));
}
// ── قطاع جانبي للأم الحامل (وشها يمين) ── o: sig 0..1 إشارة المخ للغدة، gl توهج الغدة، cor (نقط الكورتيزول في الدم 0..1)، reach (لحد فين 0..1)، beat سرعة القلب، gb توهج المخ، gp توهج المشيمة، food، calm
var SG = { brain: [262, 128], adr: [232, 506], heart: [292, 398], plac: [300, 604] };
var SIGP = [[250, 176], [232, 260], [204, 350], [200, 430], [230, 500]];
var ART = [[292, 398], [252, 420], [238, 470], [242, 560], [262, 610], [296, 606]];
function momS(t, o) {
  o = o || {}; var s = "", br = Math.sin(t * (o.breath || 1.8)) * 3, i;
  var BODY = "M296 282 C302 312 352 336 378 396 C394 440 376 462 368 484 C480 500 556 586 546 690 C536 790 456 836 410 856 L404 990 L172 990 C164 900 124 836 142 748 C172 640 184 606 166 530 C140 440 148 356 184 318 C208 298 238 296 238 270 Z";
  // شعر ورا
  s += shape("M258 74 C186 62 156 120 160 190 C164 260 140 330 156 408 C176 416 200 410 214 398 C222 330 226 280 246 220 Z", HAIRS, false, 3) + P_("M182 150 C176 230 164 310 172 390 M200 150 C196 240 186 310 192 392", HAIRS2, 2.4);
  s += '<path d="' + BODY + '" fill="#f3cdb4" stroke="' + INK + '" stroke-width="3.4" stroke-linejoin="round"/><path d="' + BODY + '" fill="url(#hatch)" opacity=".5"/>' + line(160, 990, 420, 990, "#f3cdb4", 6) + line(160, 990, 420, 990, INK, 2.4, ' stroke-dasharray="11 9"');
  // العمود الفقري
  var SP = [[206, 306], [186, 400], [196, 520], [196, 640], [178, 740], [184, 850]]; for (i = 0; i < 12; i++) { var q = along(SP, i / 11.5); s += G(q[0], q[1], 1, R(-14, -16, 28, 28, BONE, 2, 6) + R(-30, -7, 17, 12, BONE, 1.6, 4)); }
  // رئة وحجاب حاجز ومعدة خفيفة
  s += shape("M250 " + f(330 - br) + " C300 318 346 352 350 " + f(428 + br) + " C318 446 270 446 238 " + f(436 + br) + " C228 400 232 350 250 " + f(330 - br) + " Z", "#efb9ac", true, 2.4) + P_("M222 " + f(450 + br) + " Q300 " + f(434 + br) + " 368 " + f(462 + br), "#b8605a", 5);
  // الكلى والغدتين
  s += shape("M258 520 C280 516 286 560 266 584 C250 580 252 560 256 550 C250 540 250 524 258 520 Z", "#8d3f38", false, 2.2) + shape("M224 522 C250 516 262 558 242 592 C216 596 216 566 224 556 C216 546 212 528 224 522 Z", "#b8564a", true, 2.6);
  if (o.gl) s += '<circle cx="240" cy="506" r="' + f(56 + 6 * Math.sin(t * 8)) + '" fill="url(#glowO)" opacity="' + f(o.gl) + '"/>';
  s += shape("M250 520 C254 500 268 498 276 516 Z", "#d9a43a", false, 2) + shape("M214 526 C218 498 242 494 250 520 C238 514 226 516 214 526 Z", "#e8b93c", false, 2.6);
  // الرحم والجنين
  s += G(398, 672, 1, E(0, 0, 138, 160, WOMBW, 3) + E(0, 0, 122, 144, WOMB, 2.6), -12);
  if (o.gp) s += '<circle cx="306" cy="606" r="' + f(80 + 6 * Math.sin(t * 6)) + '" fill="url(#glowO)" opacity="' + f(o.gp) + '"/>';
  s += shape("M284 690 C264 640 282 568 336 538 C344 552 334 566 326 582 C312 610 306 650 304 684 C300 696 290 698 284 690 Z", PLACC, true, 2.8);
  s += tube([[314, 612], [350, 590], [372, 620], [388, 660]], 11, "#c9a7c4");
  s += G(414, 756, 0.76, fetN(t, { arm: o.arm == null ? 0.2 : o.arm, mood: o.fmood }), 194);
  if (o.food) for (i = 0; i < 6; i++) { var fp = along([[304, 612], [350, 590], [372, 620], [388, 660]], wrap(t * 0.5 + i / 6, 0, 1)); s += op(o.food, circle(fp[0], fp[1], 6, "#a9c25a", false, 1.8)); }
  // القلب والعروق
  s += P_(smooth(ART), "#7a2a26", 14) + P_(smooth(ART), "#cf4a40", 10) + P_("M294 380 C284 340 270 310 266 250", "#7a2a26", 10) + P_("M294 380 C284 340 270 310 266 250", "#cf4a40", 6.5);
  var hb = 1 + 0.14 * Math.pow(Math.abs(Math.sin(t * (o.beat || 2.6))), 4); s += heart(298, 392, 1.35 * hb, "#d8362e");
  for (i = 0; i < 7; i++) { var bp = along(ART, wrap(t * 0.3 + i / 7, 0, 1)); s += dotC(bp[0], bp[1], 3.4, "#ffb39e"); }
  if (o.cor) for (i = 0; i < 9; i++) { var p = wrap(t * 0.24 + i / 9, 0, 1), A2 = [[238, 508], [240, 560], [262, 610], [296, 606]], z = along(o.cor2 ? ART : A2, p * (o.reach == null ? 1 : o.reach)); s += op(o.cor, cort(z[0] + Math.sin(i * 3) * 4, z[1], 7.5)); }
  // الراس
  s += '<g transform="translate(258 168) scale(.38)">';
  s += '<path d="M-40 330 L-36 205 C-150 190 -228 110 -230 -10 C-232 -150 -128 -238 6 -238 C132 -238 216 -164 222 -60 C224 -36 222 -22 226 -6 C234 14 244 34 258 58 C250 68 240 70 232 72 C236 86 234 100 228 108 C232 124 226 140 214 150 C210 174 194 196 164 202 C134 206 110 204 92 200 L98 330" fill="#f3cdb4" stroke="' + INK + '" stroke-width="8.5" stroke-linejoin="round"/>';
  s += shape("M-238 60 C-260 -120 -170 -244 -10 -246 C120 -250 200 -190 220 -110 C160 -168 90 -196 20 -192 C-90 -186 -160 -120 -170 60 C-180 120 -230 110 -238 60 Z", HAIRS, false, 7);
  if (o.gb) s += '<circle cx="20" cy="-50" r="' + f(230 + 14 * Math.sin(t * 7)) + '" fill="url(#glowO)" opacity="' + f(o.gb) + '"/>';
  s += shape("M-128 80 C-186 40 -176 -110 -104 -152 C-32 -196 90 -186 142 -120 C172 -84 172 -34 160 -8 C146 14 120 20 100 26 C60 60 0 62 -30 70 C-70 88 -106 96 -128 80 Z", BRAIN, false, 7) + P_("M-130 -50 C-100 -70 -110 -100 -80 -112 M-90 0 C-60 -30 -80 -60 -40 -76 M-40 -130 C-10 -146 20 -130 40 -150 M20 -60 C40 -90 80 -70 100 -100 M-20 30 C0 0 40 20 60 -10 M100 -40 C120 -20 140 -40 150 -60", BRAIND, 9);
  s += P_(o.calm ? "M168 8 q18 16 38 0" : "M168 4 q18 16 38 2", INK, 8) + P_(o.calm ? "M160 -30 q22 -14 46 -4" : "M158 -22 q20 -22 46 -26", HAIRS, 9) + P_(o.calm ? "M190 150 q16 2 26 -14" : "M196 162 q8 -16 24 -14", "#a8434f", 9) + '</g>';
  if (!o.calm) { var tp = wrap(t * 0.7, 0, 1); s += op(1 - tp * tp, tear(332, 186 + tp * 34, 1.1)); }
  // الإشارة
  if (o.sig > 0) { var n = 30, P = []; for (i = 0; i <= n * clamp(o.sig); i++) P.push(along(SIGP, i / n)); if (P.length > 1) s += P_(smooth(P), "#fff2b8", 15, ' opacity=".9"') + P_(smooth(P), "#e2a020", 7, ' stroke-dasharray="14 9" stroke-dashoffset="' + f(-t * 60) + '"'); var e = along(SIGP, clamp(o.sig) * 0.999); s += star(e[0], e[1], 15 + 3 * Math.sin(t * 12), "#ffd84a", t * 60); }
  return s;
}
// ── المشيمة لقطة كبيرة: فوق دم الأم، النص الجدار والباب، تحت ناحية الجنين ──
function placBig(t, o) {
  o = o || {}; var s = R(-600, -600, 1840, 1130, "#d9756a", 0) + '<rect x="-600" y="-600" width="1840" height="1130" fill="url(#hatch)" opacity=".5"/>' + R(-600, 520, 1840, 1300, "#d6e8ee", 0), i, op1 = o.open || 0;
  for (i = 0; i < 9; i++) s += G(wrap(hash(i) * 760 + t * 34, -40, 700), 130 + hash(i + 5) * 260, 1, E(0, 0, 32, 23, "#c03f38", 2.4) + E(0, 0, 15, 9, "#9c2f2a", 0.1), 24 * Math.sin(t + i));
  // الجدار بتاع المشيمة
  var W1 = "M-60 470", W2 = ""; for (i = 0; i < 6; i++) W1 += " q" + 27 + " -46 " + 54 + " 0"; W1 += " L264 640"; W1 += " Q100 662 -60 640 Z"; for (i = 0, W2 = "M376 470"; i < 6; i++) W2 += " q27 -46 54 0"; W2 += " L700 640 Q540 662 376 640 Z";
  s += shape(W1, PLACC, true, 3.4) + shape(W2, PLACC, true, 3.4); for (i = 0; i < 4; i++) s += circle(20 + i * 62, 560 + (i % 2) * 24, 15, "#c9727a", false, 2) + circle(420 + i * 60, 582 - (i % 2) * 24, 15, "#c9727a", false, 2);
  // الباب
  s += R(248, 440, 24, 212, WOOD3, 3, 4) + R(368, 440, 24, 212, WOOD3, 3, 4) + R(238, 422, 164, 26, WOOD3, 3, 6);
  s += R(272, 448, 48 * (1 - op1), 192, DOORC, 2.6, 2) + R(320 + 48 * op1, 448, 48 * (1 - op1), 192, DOORC, 2.6, 2);
  return s;
}
// الحارس (الإنزيم)
function guard(x, y, s, t, o) {
  o = o || {}; var h = o.h || [[-78, -20], [78, -20]], b = Math.sin(t * 3) * 3, g = E(-22, 72, 20, 10, GUARDD, 2.4) + E(22, 72, 20, 10, GUARDD, 2.4);
  h.forEach(function (q, i) { var d = i ? 1 : -1; g += P_("M" + d * 48 + " 4 Q" + f((d * 48 + q[0]) / 2) + " " + f((4 + q[1]) / 2 + 20) + " " + f(q[0]) + " " + f(q[1]), INK, 19) + P_("M" + d * 48 + " 4 Q" + f((d * 48 + q[0]) / 2) + " " + f((4 + q[1]) / 2 + 20) + " " + f(q[0]) + " " + f(q[1]), GUARD, 14) + circle(q[0], q[1], 13, "#b8cc84", false, 2.4); });
  g += G(0, b, 1, shape("M-58 0 C-62 -58 -30 -74 0 -74 C30 -74 62 -58 58 0 C62 48 34 72 0 72 C-34 72 -62 48 -58 0 Z", GUARD, true, 3) + shape("M-44 -58 C-40 -100 40 -100 44 -58 Z", "#3d4a5c", false, 2.8) + shape("M-54 -58 Q0 -44 54 -58 L50 -50 Q0 -36 -50 -50 Z", "#1e1e22", false, 2) + star(0, -76, 11, "#e8b93c", 0)
    + circle(-19, -18, 11, "#fff", false, 2.2) + circle(19, -18, 11, "#fff", false, 2.2) + dotC(-19 + (o.gx || 0) * 4, -18 + (o.gy == null ? -3 : o.gy), 5, INK) + dotC(19 + (o.gx || 0) * 4, -18 + (o.gy == null ? -3 : o.gy), 5, INK) + P_("M-32 -36 L-10 -30 M32 -36 L10 -30", INK, 5) + shape("M0 6 C-10 -4 -30 2 -36 14 C-22 16 -8 18 0 10 C8 18 22 16 36 14 C30 2 10 -4 0 6 Z", "#3a2a20", false, 1.6) + P_("M-9 30 q9 6 18 0", INK, 3) + R(-30, 44, 60, 9, "#e8b93c", 1.6, 3));
  return G(x, y, s, g);
}
// ── الأم الحامل قاعدة من قدام ── o: sad، tears، hands: belly|wipe|phone|hold|none، face، cols [شعر، بلوزة، بنطلون]
function armS(sh, el, ha, col) { var P = [sh, el, ha]; return P_(poly(P), INK, 28) + P_(poly(P), col, 23) + circle(ha[0], ha[1], 13, SKINB, false, 2.4); }
function sitP(x, y, s, t, o) {
  o = o || {}; var g = "", c = o.cols || [HAIRS, BLOUSE, TROUS], face = Object.assign({ mood: o.sad ? "tired" : "smile", lid: o.sad ? 0.45 : null }, o.face || {}), HP_ = { belly: [[[-76, 96], [-34, 150]], [[76, 96], [36, 118]]], wipe: [[[-76, 96], [-34, 150]], [[82, 50], [27, -40]]], phone: [[[-76, 96], [-34, 150]], [[90, 70], [52, -30]]], hold: [[[-76, 96], [-34, 150]], [[84, 96], [104, 146]]], face2: [[[-80, 56], [-26, -34]], [[80, 56], [26, -34]]], hold2: [[[-88, 96], [-128, 152]], [[76, 100], [40, 190]]], paper: [[[-80, 92], [-30, 96]], [[80, 92], [34, 96]]] }, H = HP_[o.hands || "belly"];
  g += fig(0, 0, 1, "W", t, { legs0: 1, arms: [[[10, 60], [10, 120]], [[10, 60], [10, 120]]], face: face });
  g += '<g transform="translate(0 206) scale(1.1 .74) translate(0 -206)">';
  [-1, 1].forEach(function (d) { g += shape("M" + d * 24 + " 500 C" + d * 18 + " 522 " + d * 30 + " 530 " + d * 46 + " 528 C" + d * 66 + " 528 " + d * 64 + " 512 " + d * 52 + " 496 Z", SKINB, false, 2.4) + shape("M" + d * 2 + " 206 C" + d * 30 + " 190 " + d * 76 + " 200 " + d * 80 + " 250 C" + d * 82 + " 300 " + d * 74 + " 420 " + d * 70 + " 504 L" + d * 20 + " 504 C" + d * 20 + " 420 " + d * 14 + " 320 " + d * 6 + " 268 Z", TROUS, true, 2.8) + P_("M" + d * 22 + " 256 Q" + d * 50 + " 238 " + d * 74 + " 262", TROUSD, 3); }); g += '</g>';
  var bb = Math.sin(t * 2) * 1.5; if (!o.noBelly) g += E(0, 146, 60 + bb, 66 + bb, BLOUSE, 2.8) + '<ellipse cx="0" cy="146" rx="60" ry="66" fill="url(#hatch)"/>'  + P_("M0 160 q5 6 0 11", BLOUSED, 3);
  if (o.under) g += o.under;
  g += armS([-46, 30], H[0][0], H[0][1], BLOUSE) + armS([46, 30], H[1][0], H[1][1], BLOUSE);
  if (o.tears) for (var i = 0; i < 4; i++) { var p = wrap(t * 0.6 + i * 0.27, 0, 1), d = i % 2 ? 1 : -1; g += op(o.tears * (1 - p * p), tear(d * 21, -48 + p * 42, 0.85)); }
  if (o.cols) { g = g.split(HAIRS).join(c[0]).split(HAIRS2).join(c[3] || INK).split(BLOUSED).join(INK).split(BLOUSE).join(c[1]).split(TROUSD).join(INK).split(TROUS).join(c[2]); }
  return G(x, y, s, g);
}
function sofa(x, y, w, col, col2) { return shape("M" + (x - w / 2) + " " + (y - 160) + " C" + (x - w / 2) + " " + (y - 210) + " " + (x + w / 2) + " " + (y - 210) + " " + (x + w / 2) + " " + (y - 160) + " V" + (y + 120) + " H" + (x - w / 2) + " Z", col, true, 3.4) + line(x, y - 196, x, y + 30, col2, 3) + R(x - w / 2 + 10, y + 20, w - 20, 110, col2, 3.2, 16) + R(x - w / 2 - 34, y - 50, 62, 200, col, 3.2, 26) + R(x + w / 2 - 28, y - 50, 62, 200, col, 3.2, 26) + R(x - w / 2 - 10, y + 150, 22, 34, WOOD3, 2.4) + R(x + w / 2 - 12, y + 150, 22, 34, WOOD3, 2.4); }
function rainWin(x, y, w, h, t, sun) { var r = "", d = "M" + x + " " + y + " H" + (x + w) + " V" + (y + h) + " H" + x + " Z"; if (sun) r = circle(x + w * 0.7, y + h * 0.35, 30, "#f4c542", false, 2.4) + '<circle cx="' + (x + w * 0.7) + '" cy="' + (y + h * 0.35) + '" r="60" fill="url(#glowO)" opacity=".6"/>'; else for (var i = 0; i < 26; i++) { var rx = x + hash(i) * (w + 30), ry = wrap(y + hash(i + 40) * h + t * 300, y - 20, y + h); r += line(rx, ry, rx - 6, ry + 22, "#e4eef4", 2.6); } return R(x - 12, y - 12, w + 24, h + 24, WOOD3, 3, 4) + '<path d="' + d + '" fill="' + (sun ? "#bfe0ee" : "#7f95a6") + '"/>' + clipD(d, r) + P_(d + " M" + (x + w / 2) + " " + y + " V" + (y + h) + " M" + x + " " + (y + h / 2) + " H" + (x + w), WOOD3, 8) + R(x - 26, y + h + 10, w + 52, 18, WOOD3, 2.8, 4); }
var LRY = 850;
function lroomS(t, sun) { return R(-600, -600, 1840, 2300, sun ? "#eadfc4" : "#cdd3d2", 0) + '<rect x="-600" y="-600" width="1840" height="2300" fill="url(#grid)"/>' + R(-600, LRY, 1840, 800, "#c9b48c", 0) + '<rect x="-600" y="' + LRY + '" width="1840" height="800" fill="url(#hatch)" opacity=".6"/>' + line(-600, LRY, 1240, LRY, INK, 3) + E(320, 985, 330, 44, "#b98b86", 2.6) + rainWin(60, 150, 170, 190, t, sun); }
function gcloud(x, y, s, t, col) { var g = "", C = [[-70, 6, 44], [-24, -22, 54], [38, -16, 50], [80, 10, 38], [10, 22, 48], [-44, 24, 38]]; C.forEach(function (c) { g += circle(c[0], c[1], c[2] + Math.sin(t * 1.5 + c[0]) * 2, col || "#6f7a86", false, 3.4); }); C.forEach(function (c) { g += dotC(c[0], c[1], c[2] - 2 + Math.sin(t * 1.5 + c[0]) * 2, col || "#6f7a86"); }); return G(x, y, s, g); }
// ── شاشة السونار ── o: arm، sp، mood
function usScreen(x, y, s, t, o) {
  var d = "M-60 -210 Q0 -190 60 -210 L252 190 Q0 290 -252 190 Z", g = R(-286, -246, 572, 540, "#d9d6cc", 3.6, 22) + R(-266, -228, 532, 488, "#14191c", 3, 10), n = "", i;
  for (i = 0; i < 46; i++) n += '<circle cx="' + f(-240 + hash(i) * 480) + '" cy="' + f(-190 + hash(i + 60) * 430) + '" r="' + f(4 + 9 * hash(i + 20)) + '" fill="#8d9896" opacity="' + f(0.12 + 0.12 * Math.sin(t * 5 + i * 2)) + '"/>';
  var a = Math.sin(t * 1.7) * 24; g += '<path d="' + d + '" fill="#39444a"/>' + clipD(d, n + '<ellipse cx="4" cy="60" rx="190" ry="180" fill="#1b2226"/>' + G(-30, -40, 1.0, fetN(t, Object.assign({ us: 1 }, o)), 3 * Math.sin(t)) + G(0, -300, 1, '<path d="M-16 0 L-30 620 H30 L16 0 Z" fill="#e6f2f0" opacity=".13"/>', a)) + '<path d="' + d + '" fill="none" stroke="#7f8f92" stroke-width="2.4"/>';
  return G(x, y, s, g + circle(-250, 277, 6, "#7dc06a", false, 1.6) + circle(250, 277, 6, ORANGE, false, 1.6));
}
function calP(x, y, w, k, title, inner, col) { return card(x - w / 2, y, w, w * 1.05) + R(x - w / 2, y, w, 52, col || ORANGE, 2.6, 12) + T(title, x, y + 37, 28, "#fff", 900) + [-0.28, 0.28].map(function (q) { return R(x + w * q - 5, y - 16, 10, 34, STEEL, 2, 5); }).join("") + inner; }
function flower(x, y, s, t, col) { var g = P_("M0 0 V60", "#6b8a3c", 5); for (var i = 0; i < 6; i++) { var a = i * 1.047 + Math.sin(t) * 0.1; g += circle(Math.cos(a) * 15, Math.sin(a) * 15, 10, col, false, 1.8); } return G(x, y, s, g + circle(0, 0, 9, "#f4c542", false, 1.8)); }
// الشاشة اللي عليها الفيلم: k = 0 حزين، 1 مبهج
function film(x, y, t, k) {
  var d = "M-250 -150 H250 V150 H-250 Z", a = '<rect x="-250" y="-150" width="500" height="300" fill="#5d6e80"/>', b = '<rect x="-250" y="-150" width="500" height="300" fill="#bfe3f0"/>', i;
  for (i = 0; i < 26; i++) { var ry = wrap(hash(i + 7) * 300 + t * 260, 0, 320) - 160; a += line(-250 + hash(i) * 520, ry, -256 + hash(i) * 520, ry + 20, "#c6d3dc", 2.4); }
  a += R(-250, 96, 500, 60, "#44525f", 0) + R(-50, 60, 170, 12, WOOD3, 2.4, 3) + R(-40, 72, 10, 36, WOOD3, 2) + R(100, 72, 10, 36, WOOD3, 2) + G(20, 62, 0.62, shape("M-34 0 C-38 -70 -10 -84 14 -70 C34 -54 34 -20 32 0 Z", "#7d6a99", true, 3.4) + circle(28, -84, 26, SKINB, false, 3.2) + shape("M2 -84 C0 -118 50 -120 54 -90 C40 -98 24 -98 16 -80 Z", HAIRC, false, 2.6) + P_("M30 0 L64 0 L62 60", INK, 24) + P_("M30 0 L64 0 L62 60", PANTS, 18) + P_("M10 -52 L48 -34 L42 -66", INK, 19) + P_("M10 -52 L48 -34 L42 -66", "#7d6a99", 14)) + G(-130, 104, 0.8, P_("M0 0 V-120 q0 -26 30 -26", INK, 7) + E(36, -138, 16, 10, "#f2d98a", 2.4)) + tear(52, 2 + wrap(t * 30, 0, 26), 0.7);
  b += circle(170, -90, 34, "#f4c542", false, 2.6) + '<path d="M-250 70 Q-120 10 0 60 T250 50 V150 H-250 Z" fill="#93b65a" stroke="' + INK + '" stroke-width="2.6"/>'; for (i = 0; i < 6; i++) b += flower(-220 + i * 86, 88 + (i % 2) * 14, 0.6, t + i, ["#e88aa0", "#f0a04b", "#fff"][i % 3]);
  [-70, 60].forEach(function (q, j) { var jy = -Math.abs(Math.sin(t * 5 + j)) * 24; b += G(q, 70 + jy, 0.66, P_("M-10 -30 L-18 22 M10 -30 L20 22", INK, 13) + shape("M-26 -26 L-18 -84 H18 L26 -26 Z", j ? "#e88aa0" : "#4f9ab0", true, 3) + P_("M-16 -76 L-48 -110 M16 -76 L48 -110", INK, 15) + P_("M-16 -76 L-48 -110 M16 -76 L48 -110", SKINB, 10) + circle(0, -108, 27, SKINB, false, 3) + shape("M-28 -108 C-30 -146 30 -146 28 -108 C14 -122 -14 -122 -28 -108 Z", j ? "#7a3f1e" : HAIRC, false, 2.4) + P_("M-13 -106 q5 -6 9 0 M5 -106 q5 -6 9 0 M-9 -94 q9 10 18 0", INK, 3)); });
  return G(x, y, 1, R(-272, -172, 544, 344, "#24262b", 4, 14) + clipD(d, op(1 - k, a) + op(k, b)) + P_(d, INK, 3));
}
// اسم جزء: كارت بخط إشارة
function lab_(px, py, cx, cy, text, col, k, sz) { k = clamp(k); if (k <= 0) return ""; return line(px, py, lerp(px, cx, ease(k * 1.6)), lerp(py, cy, ease(k * 1.6)), INK, 3) + circle(px, py, 6, col, false, 2) + tag(text, cx, cy, (k - 0.4) / 0.6, col, sz || 30); }
// ══ الست رقم ٢ من الأمام (من فيديو الكعب والفيلر) ══
// وش الست رقم ٢ من الأمام، مرسوم من جديد بتظليل ناعم (المشهدين 0 و4)
function lwk(s, k) { return s.replace(/stroke-width="([\d.]+)"/g, function (_, w) { return 'stroke-width="' + (w * k).toFixed(3) + '"'; }); }
var BDEFS = '<defs><radialGradient id="bSkin" cx=".45" cy=".42" r=".68"><stop offset="0" stop-color="#fbdcc3"/><stop offset=".62" stop-color="#f4c8a8"/><stop offset="1" stop-color="#dfa27f"/></radialGradient>'
  + '<linearGradient id="bNeck" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cf9170"/><stop offset=".45" stop-color="#eebb99"/><stop offset="1" stop-color="#f4c8a8"/></linearGradient>'
  + '<linearGradient id="bHair" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1f1410"/><stop offset=".3" stop-color="#4a3022"/><stop offset=".55" stop-color="#2b1d16"/><stop offset=".8" stop-color="#4a3022"/><stop offset="1" stop-color="#1f1410"/></linearGradient>'
  + '<linearGradient id="bBl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b9676f"/><stop offset=".5" stop-color="#d98b91"/><stop offset="1" stop-color="#b9676f"/></linearGradient>'
  + '<linearGradient id="bTr" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b59e75"/><stop offset=".5" stop-color="#d8c39c"/><stop offset="1" stop-color="#b59e75"/></linearGradient>'
  + '<radialGradient id="bCheek"><stop offset="0" stop-color="#ee7f6c" stop-opacity=".5"/><stop offset="1" stop-color="#ee7f6c" stop-opacity="0"/></radialGradient>'
  + '<radialGradient id="bShade"><stop offset="0" stop-color="#b86f50" stop-opacity=".5"/><stop offset="1" stop-color="#b86f50" stop-opacity="0"/></radialGradient>'
  + '<radialGradient id="bLight"><stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>'
  + '<radialGradient id="bIris"><stop offset="0" stop-color="#2a170c"/><stop offset=".5" stop-color="#8a5630"/><stop offset=".85" stop-color="#a86f3e"/><stop offset="1" stop-color="#4a2a15"/></radialGradient>'
  + '<linearGradient id="bLipU" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d8737a"/><stop offset="1" stop-color="#a9444f"/></linearGradient>'
  + '<linearGradient id="bLipL" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c75c66"/><stop offset=".55" stop-color="#e4868b"/><stop offset="1" stop-color="#bf5661"/></linearGradient>'
  + '<radialGradient id="bIn"><stop offset="0" stop-color="#ffd9cf"/><stop offset="1" stop-color="#f0a09b"/></radialGradient>'
  + '<radialGradient id="bGel" cx=".38" cy=".3" r=".8"><stop offset="0" stop-color="#f2fdff"/><stop offset=".45" stop-color="#a4e0ec"/><stop offset="1" stop-color="#4fa9c2"/></radialGradient></defs>';
function el(x, y, a, b, id, o) { return '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f(a) + '" ry="' + f(b) + '" fill="url(#' + id + ')"' + (o != null ? ' opacity="' + f(o) + '"' : "") + '/>'; }
function fp(d, c, o) { return '<path d="' + d + '" fill="' + c + '"' + (o != null ? ' opacity="' + o + '"' : "") + '/>'; }
function fs(d, c, w, col) { return '<path d="' + d + '" fill="' + c + '" stroke="' + (col || INK) + '" stroke-width="' + w + '" stroke-linejoin="round"/>'; }
// الشفايف: p امتلاء، see شفافية، gel كمية الفيلر جوه (الأبعاد حوالين مركز الشفايف)
function lipsB(p, see, gel, t) {
  var W = 60 + 5 * p, U = 19 + 13 * p, L = 24 + 17 * p, s = "", i;
  var mid = "C" + f(-W * 0.6) + " 1 " + f(-W * 0.3) + " -4 -14 -1 C-6 1 -4 4 0 4 C4 4 6 1 14 -1 C" + f(W * 0.3) + " -4 " + f(W * 0.6) + " 1 " + f(W) + " 0";
  var dim = "C" + f(W * 0.6) + " 1 " + f(W * 0.3) + " -4 14 -1 C6 1 4 4 0 4 C-4 4 -6 1 -14 -1 C" + f(-W * 0.3) + " -4 " + f(-W * 0.6) + " 1 " + f(-W) + " 0";
  var top = "C" + f(-W * 0.72) + " " + f(-U * 0.5) + " " + f(-W * 0.42) + " " + f(-U) + " -15 " + f(-U) + " C-8 " + f(-U) + " -5 " + f(-U * 0.78) + " 0 " + f(-U * 0.76) + " C5 " + f(-U * 0.78) + " 8 " + f(-U) + " 15 " + f(-U) + " C" + f(W * 0.42) + " " + f(-U) + " " + f(W * 0.72) + " " + f(-U * 0.5) + " " + f(W) + " 0";
  var dU = "M" + f(-W) + " 0 " + top + " " + dim + " Z", dL = "M" + f(-W) + " 0 " + mid + " C" + f(W * 0.74) + " " + f(L * 0.7) + " " + f(W * 0.4) + " " + f(L * 1.06) + " 0 " + f(L * 1.06) + " C" + f(-W * 0.4) + " " + f(L * 1.06) + " " + f(-W * 0.74) + " " + f(L * 0.7) + " " + f(-W) + " 0 Z";
  s += el(0, L * 1.06 + 9, 40, 11, "bShade", 0.75) + fs(dU, "url(#bLipU)", 1.5, "#7d2f38") + fs(dL, "url(#bLipL)", 1.5, "#7d2f38");
  var cr = ""; for (i = -3; i <= 3; i++) if (i) cr += P_("M" + i * 10 + " 6 q" + f(i * 0.9) + " " + f(L * 0.3) + " " + f(i * 0.4) + " " + f(L * 0.62) + " M" + i * 10 + " -5 q" + f(i * 0.6) + " " + f(-U * 0.25) + " " + f(-i * 0.4) + " " + f(-U * 0.5), "#9a3a45", 0.8);
  s += op(0.35 * (1 - see), cr);
  if (see > 0) {
    var g = '<rect x="-80" y="-50" width="160" height="110" fill="url(#bIn)" opacity=".8"/>', v = "";
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (q) { var Y = q[1] < 0 ? -U * 0.4 : L * 0.45; v += P_("M" + q[0] * W * 0.95 + " " + q[1] * 1.5 + " C" + q[0] * 44 + " " + f(Y * 0.5) + " " + q[0] * 26 + " " + f(Y * 1.1) + " 0 " + f(Y * 0.8) + " M" + q[0] * 38 + " " + f(Y * 0.72) + " q" + -q[0] * 6 + " " + f(Y * 0.7) + " " + -q[0] * 14 + " " + f(Y * 0.8) + " M" + q[0] * 22 + " " + f(Y * 0.96) + " q" + -q[0] * 5 + " " + f(Y * 0.5) + " " + -q[0] * 13 + " " + f(Y * 0.5), "#d5483f", 1.5); });
    g += op(0.75, v);
    if (gel > 0) {
      var bl = function (d, k, hx, hy) { return '<path d="' + d + '" fill="url(#bGel)" fill-opacity=".92" stroke="#3f93a8" stroke-width="1.1" transform="translate(' + f(hx) + ' ' + f(hy) + ') scale(' + f(k) + ') translate(' + f(-hx) + ' ' + f(-hy) + ')"/>'; };
      var w = 1.2 * Math.sin(t * 3), kU = ease(clamp(gel * 1.9)), kV = ease(clamp(gel * 1.9 - 0.35)), kL = ease(clamp(gel * 1.7 - 0.45));
      [[1, kU], [-1, kV]].forEach(function (q) { if (q[1] <= 0) return; var m = q[0], X = function (x) { return f(m * x); }; g += bl("M" + X(7) + " " + f(-U * 0.44) + " C" + X(8) + " " + f(-U * 0.86 + w * 0.4) + " " + X(24) + " " + f(-U * 0.92) + " " + X(34) + " " + f(-U * 0.7) + " C" + X(44) + " " + f(-U * 0.5) + " " + X(51 + w) + " " + f(-U * 0.3) + " " + X(46) + " " + f(-U * 0.22) + " C" + X(34) + " " + f(-U * 0.16) + " " + X(8) + " " + f(-U * 0.2) + " " + X(7) + " " + f(-U * 0.44) + " Z", q[1], m * 27, -U * 0.5) + op(q[1], el(m * 24, -U * 0.68, 9, U * 0.09, "bLight")); });
      if (kL > 0) g += bl("M-46 " + f(L * 0.26) + " C-30 " + f(L * 0.16) + " 30 " + f(L * 0.16) + " 46 " + f(L * 0.26) + " C" + f(50 + w) + " " + f(L * 0.4) + " 30 " + f(L * 0.84) + " 0 " + f(L * 0.86 + w * 0.5) + " C-30 " + f(L * 0.84) + " " + f(-50 - w) + " " + f(L * 0.4) + " -46 " + f(L * 0.26) + " Z", kL, 0, L * 0.5) + op(kL, el(-12, L * 0.38, 20, L * 0.08, "bLight"));
    }
    s += op(see, clipD(dU, g) + clipD(dL, g)) + op(see, '<path d="' + dU + '" fill="none" stroke="#b34d58" stroke-width="2.6"/><path d="' + dL + '" fill="none" stroke="#b34d58" stroke-width="2.6"/>');
  }
  s += P_("M" + f(-W) + " 0 " + mid, "#6b242d", 2);
  return s + el(-4, L * 0.6, 24, L * 0.17, "bLight", 1 - 0.55 * see) + el(-15, -U * 0.72, 9, 2.6, "bLight", 0.8) + el(15, -U * 0.72, 9, 2.6, "bLight", 0.8);
}
function eyeB(d, gx, gy, bl) {   // d = ‎-1 شمال، 1 يمين
  var E_ = "M-40 7 C-28 -17 10 -25 42 -7 C28 15 -16 20 -40 7 Z", s = "", x = gx * 9 * d, y = gy * 5 - 3;
  s += el(0, -18, 50, 20, "bShade", 0.45);
  if (bl > 0.5) return '<g transform="scale(' + d + ' 1)">' + s + fp("M-40 7 C-28 -17 10 -25 42 -7 C28 15 -16 20 -40 7 Z", "#efbf9f") + P_("M-40 7 C-20 20 24 16 44 -6", "#1c1210", 4.4) + '</g>';
  s += clipD(E_, '<rect x="-50" y="-34" width="100" height="64" fill="#fffaf4"/><circle cx="' + f(x) + '" cy="' + f(y) + '" r="18.5" fill="url(#bIris)" stroke="#3a2010" stroke-width="1.4"/><circle cx="' + f(x) + '" cy="' + f(y) + '" r="7.6" fill="#120b08"/><circle cx="' + f(x + 6 * d) + '" cy="' + f(y - 6) + '" r="4.4" fill="#fff"/><circle cx="' + f(x - 6 * d) + '" cy="' + f(y + 6) + '" r="2" fill="#fff" opacity=".8"/>' + fp("M-50 -34 H50 V-6 C20 -20 -20 -16 -42 8 Z", "#6b3b28", 0.28)) + circle(-37, 6, 2.6, "#e79a8c", false, 0);
  s += fp("M-42 9 C-30 -20 10 -30 42 -10 C48 -9 54 -14 58 -20 C56 -8 50 -1 42 -3 C12 -19 -22 -12 -42 9 Z", "#1c1210") + P_("M30 -15 q8 -6 11 -14 M18 -20 q5 -7 6 -14 M5 -22 q2 -7 1 -13 M-9 -20 q-1 -6 -4 -11", "#1c1210", 1.8) + P_("M-30 12 C-10 20 20 17 40 -3", "#a56a50", 1.3) + P_("M-34 -9 C-18 -31 16 -37 44 -21", "#b87b5d", 1.7);
  s += fp("M-38 -45 C-16 -56 18 -60 54 -36 C22 -51 -8 -47 -36 -38 C-41 -38 -42 -43 -38 -45 Z", "#3b261b");
  return '<g transform="scale(' + d + ' 1)">' + s + '</g>';
}
function headW2(t, o) {
  o = o || {}; var s = "", bl = o.shut || Math.sin(t * 1.3 + 0.6) > 0.992 ? 1 : 0, sw = 3 * Math.sin(t * 1.4);
  [-1, 1].forEach(function (d) { s += el(d * 152, 116, 6, 6, "bLight") + circle(d * 151, 62, 8.5, "#fdf8ee", false, 1.4) + circle(d * 151 - 2.5, 59, 2.6, "#fff", false, 0); });
  s += fs("M0 -205 C-108 -205 -152 -120 -148 -30 C-146 40 -138 96 -108 150 C-80 198 -36 236 0 236 C36 236 80 198 108 150 C138 96 146 40 148 -30 C152 -120 108 -205 0 -205 Z", "url(#bSkin)", 2, "#8a5136");
  s += el(-86, 82, 46, 34, "bCheek") + el(86, 82, 46, 34, "bCheek") + el(0, 222, 46, 20, "bShade", 0.35) + el(0, -90, 70, 50, "bLight", 0.35);
  s += el(-24, 18, 11, 48, "bShade", 0.4) + el(24, 18, 11, 48, "bShade", 0.4) + el(0, 34, 9, 44, "bLight", 0.7) + el(0, 82, 26, 10, "bShade", 0.6) + el(1, 66, 11, 8, "bLight", 0.9);
  s += P_("M-23 74 C-29 66 -26 56 -19 55 M23 74 C29 66 26 56 19 55", "#a7654a", 1.8) + P_("M-9 82 C-4 86 4 86 9 82", "#a7654a", 1.7) + fp("M-20 77 C-16 71 -8 74 -8 80 C-12 83 -18 82 -20 77 Z M20 77 C16 71 8 74 8 80 C12 83 18 82 20 77 Z", "#7d4330");
  s += el(-5, 104, 3.5, 13, "bShade", 0.7) + el(5, 104, 3.5, 13, "bShade", 0.7);
  s += G(-70, 0, 1, eyeB(-1, o.gx || 0, o.gy || 0, bl)) + G(70, 0, 1, eyeB(1, o.gx || 0, o.gy || 0, bl)) + G(0, 146, 1, lipsB(o.p || 0, o.see || 0, o.gel || 0, t));
  if (o.sm) s += P_("M-60 146 q-7 -2 -10 -9 M60 146 q7 -2 10 -9", "#7d2f38", 2.4) + P_("M-78 128 q-7 12 -2 24 M78 128 q7 12 2 24", "#c98d6b", 1.8);
  // مقدمة الشعر: فرق في الجنب ونازل ناعم على الجنبين
  s += fs("M34 -218 C-70 -244 -172 -190 -172 -50 C-174 60 " + f(-186 + sw) + " 190 " + f(-190 + sw) + " 330 C-170 350 -146 340 -136 312 C-150 220 -138 130 -146 50 C-146 -20 -128 -70 -92 -104 C-50 -140 10 -160 34 -218 Z", "url(#bHair)", 2, "#140d0a");
  s += fs("M34 -218 C120 -230 176 -170 172 -50 C174 60 " + f(186 + sw) + " 190 " + f(190 + sw) + " 330 C170 350 146 340 136 312 C150 220 138 130 146 50 C146 -30 128 -96 92 -136 C72 -158 44 -180 34 -218 Z", "url(#bHair)", 2, "#140d0a");
  s += op(0.6, P_("M20 -210 C-60 -200 -140 -140 -152 -30 C-158 80 " + f(-168 + sw) + " 200 " + f(-168 + sw) + " 310 M4 -196 C-50 -178 -112 -130 -134 -60 M48 -208 C110 -200 154 -130 158 -30 C162 80 " + f(168 + sw) + " 200 " + f(168 + sw) + " 310", "#8a5f42", 2.2));
  return s;
}
// الجزء العلوي: شعر ورا + رقبة + بلوزة
function bustB(t, o) {
  var sw = 3 * Math.sin(t * 1.4), s = BDEFS;
  s += fs("M0 -232 C-130 -238 -186 -160 -182 -30 C-184 120 " + f(-200 + sw) + " 280 " + f(-196 + sw) + " 520 L" + f(196 + sw) + " 520 C" + f(200 + sw) + " 280 184 120 182 -30 C186 -160 130 -238 0 -232 Z", "url(#bHair)", 2, "#140d0a");
  s += fs("M-56 170 L-60 300 C-90 340 -150 350 -190 370 L0 500 L190 370 C150 350 90 340 60 300 L56 170 Z", "url(#bNeck)", 2, "#8a5136");
  s += fs("M-64 312 C-120 344 -210 352 -248 400 C-262 450 -214 640 -206 740 C-206 800 -226 850 -236 900 L236 900 C226 850 206 800 206 740 C214 640 262 450 248 400 C210 352 120 344 64 312 C50 370 22 410 0 432 C-22 410 -50 370 -64 312 Z", "url(#bBl)", 2.2, "#5e2f34");
  s += fs("M-64 312 L-100 334 L-42 430 L0 474 L0 432 C-24 408 -52 368 -64 312 Z M64 312 L100 334 L42 430 L0 474 L0 432 C24 408 52 368 64 312 Z", "#a85c64", 1.8, "#5e2f34") + P_("M-24 318 C-40 312 -60 316 -78 330 M24 318 C40 312 60 316 78 330", "#b87b5d", 1.8) + P_("M0 474 V880", "#a85c64", 2) + [540, 640, 740, 840].map(function (y) { return circle(0, y, 6, "#f3dcd6", false, 1.4); }).join("");
  return s + (o && o.mid || "") + headW2(t, o);
}
// الست رقم ٢ من الأمام كاملة: الوش الناعم بتاع فيديو الفيلر، ودراعات بتتحرك، وكعب أو حافية
// o: l/r = [كوع, إيد] بإحداثيات الجسم · heel 0..1 · worry · sm · gx/gy
function armF(d, el_, ha) {
  var A0 = Math.atan2(ha[1] - el_[1], ha[0] - el_[0]), e = [ha[0] - 14 * Math.cos(A0), ha[1] - 14 * Math.sin(A0)], B = function (w, c, x) { return '<path d="' + p + '" fill="none" stroke="' + c + '" stroke-width=\'' + w + '\'' + (x || "") + "/>"; };
  var p = "M" + d * 226 + " 452 Q" + f(el_[0]) + " " + f(el_[1]) + " " + f(e[0]) + " " + f(e[1]), a = Math.atan2(ha[1] - el_[1], ha[0] - el_[0]) * 180 / Math.PI;
  var hand = '<g transform="translate(' + f(ha[0]) + ' ' + f(ha[1]) + ') rotate(' + f(a) + ') scale(1 ' + (d * (ha[1] < 700 ? -1 : 1)) + ')">'
    + fs("M-20 -27 C10 -34 40 -34 62 -36 C92 -38 118 -34 118 -24 C124 -22 126 -10 120 -6 C124 0 122 11 114 13 C116 22 108 30 96 29 C70 34 20 32 -20 27 Z", "url(#bSkin)", 2, "#8a5136") + fs("M8 -24 C22 -52 46 -66 60 -60 C68 -52 52 -40 44 -26 Z", "url(#bSkin)", 2, "#8a5136") + P_("M74 -20 H116 M74 -5 H118 M74 11 H112", "#b87b5d", 1.7) + '</g>';
  var nx = -Math.sin(A0) * 52, ny = Math.cos(A0) * 52, cap = '<circle cx="' + d * 226 + '" cy="452" r="';
  return G(ha[0], ha[1], 1.18, G(-ha[0], -ha[1], 1, hand)) + cap + '55" fill="#5e2f34"/>' + B(110, "#5e2f34") + cap + '50" fill="#cc7c83"/>' + B(100, "#cc7c83") + B(34, "#dc979c", ' opacity=".45"')
    + P_("M" + f(e[0] + nx) + " " + f(e[1] + ny) + " L" + f(e[0] - nx) + " " + f(e[1] - ny), "#5e2f34", 4) + P_("M" + f(e[0] + nx - 26 * Math.cos(A0)) + " " + f(e[1] + ny - 26 * Math.sin(A0)) + " L" + f(e[0] - nx - 26 * Math.cos(A0)) + " " + f(e[1] - ny - 26 * Math.sin(A0)), "#a85c64", 3);
}
function shoeF(d, h) {   // مقدمة القدم من قدام: كعب مدبب أو حافية
  var x = d * 118, s = "";
  if (h > 0.5) return fs("M" + (x - 52) + " 2560 L" + (x + 52) + " 2560 C" + (x + 60) + " 2620 " + (x + 34) + " 2690 " + (x + 12 * d) + " 2728 C" + (x + 4 * d) + " 2738 " + (x - 6) + " 2736 " + (x - 8) + " 2726 C" + (x - 34) + " 2690 " + (x - 60) + " 2620 " + (x - 52) + " 2560 Z", "#1c1819", 2.4) + fs("M" + (x - 42) + " 2556 H" + (x + 42) + " Q" + (x + 30) + " 2606 " + x + " 2622 Q" + (x - 30) + " 2606 " + (x - 42) + " 2556 Z", "url(#bSkin)", 2, "#8a5136") + P_("M" + (x + 22) + " 2636 Q" + (x + 18) + " 2670 " + (x + 8) + " 2696", "#fff", 5, ' opacity=".55"');
  s += fs("M" + (x - 48) + " 2550 C" + (x - 62) + " 2600 " + (x - 66) + " 2640 " + (x - 60) + " 2664 L" + (x + 60) + " 2664 C" + (x + 66) + " 2640 " + (x + 62) + " 2600 " + (x + 48) + " 2550 Z", "url(#bSkin)", 2, "#8a5136");
  for (var i = 4; i >= 0; i--) { var w = i ? 12.5 : 19, q = x - d * (44 - (i ? 31 + (i - 1) * 23 : 0)), y = 2670 - i * 5; s += '<ellipse cx="' + q + '" cy="' + y + '" rx="' + w + '" ry="' + (w * 1.25) + '" fill="url(#bSkin)" stroke="#8a5136" stroke-width="2"/><ellipse cx="' + q + '" cy="' + (y + w * 0.45) + '" rx="' + w * 0.6 + '" ry="' + w * 0.6 + '" fill="#c8303c"/>'; }
  return s;
}
function bodyF(t, o) {
  var s = "", b = 6 * Math.sin(t * 1.6), L = o.l || [[-318, 760], [-296, 1090 + b]], Rr = o.r || [[318, 760], [296, 1090 + b]];
  s += shoeF(-1, o.heel || 0) + shoeF(1, o.heel || 0);
  s += fs("M-226 860 C-256 1040 -262 1240 -250 1420 L-226 2570 H-26 L-8 1300 H8 L26 2570 H226 L250 1420 C262 1240 256 1040 226 860 Z", "url(#bTr)", 2.4, "#6b5836") + P_("M0 900 V1290 M-140 1300 L-128 2540 M140 1300 L128 2540 M-216 960 q40 60 10 130 M216 960 q-40 60 -10 130", "#a18a60", 2.2);
  var up = function (a) { return o.hold || a[1][1] < 700; };
  var low = (up(L) ? "" : armF(-1, L[0], L[1])) + (up(Rr) ? "" : armF(1, Rr[0], Rr[1])), hi = (up(L) ? armF(-1, L[0], L[1]) : "") + (up(Rr) ? armF(1, Rr[0], Rr[1]) : "");
  var h = bustB(t, o);
  if (o.worry) h = h.replace(/<path d="M-38 -45 /g, '<path transform="rotate(' + f(15 * o.worry) + ' 10 -46)" d="M-38 -45 ');
  return s + low + h + (o.hold ? "%%B%%" : "") + hi;
}
function GB(x, y, s, inner) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + s.toFixed(4) + ')">' + inner + '</g>'; }   // G بيقرّب المقاس لرقم عشري واحد

// الست رقم ٢ واقفة من الأمام. (x,y) بين العينين. o.hold = رسمة البيبي بإحداثيات جسمها
function momF(x, y, s, t, o) { var pt = 8 * Math.sin(t * 5); if (o.hold) { o.l = [[-335, 860], [-110, 1235]]; o.r = [[335, 830], [150, 1010 + pt]]; } return GB(x, y, s, lwk(bodyF(t, o), Math.pow(1 / s, .72) * 1.15).replace("%%B%%", function () { return o.hold; })); }
function babyIn(t, m) { return topB(40, 850, 1.75, t, { m: m || "calm", tilt: 3 * Math.sin(t * 2) }); }
// ══ رسومات «قشرة المهد»: بيبي بشعر خفيف وقشرة صفرا، قطاع فروة الراس scalp()، قشور، زيت، فرشة، شامبو، رغوة، ورق شجر ══
RM = "#7fb0d0"; RMD = "#5b8cb0"; RML = "#b4d3e6";   // أفرول أزرق
var CRK = 1, CROIL = 0, CRHAIR = 1, FL = ["#f3d97c", "#e9c45c", "#f8e8a8", "#deb14a"], FLO = ["#e3ad3a", "#d69a2a", "#eec25a", "#c98a20"], HORM = "#9a62b8", OILC = "#f2b93a", BHAIR = "#a9794f";
function head0(k, oil, hair) { CRK = k == null ? 1 : k; CROIL = oil || 0; CRHAIR = hair == null ? 1 : hair; }
function poly7(r, sd) { var s = "", i; for (i = 0; i < 7; i++) { var a = i / 7 * 6.283 + sd, q = r * (.72 + .42 * hash(sd * 7 + i * 3.1)); s += (i ? " L" : "M") + f(Math.cos(a) * q) + " " + f(Math.sin(a) * q * .82); } return s + " Z"; }
function flk(x, y, r, i, o) { o = o || {}; var c = o.oil > .02 ? mix(FL[i % 4], FLO[i % 4], o.oil) : FL[i % 4], d = poly7(r, i * 1.37); return GG(x, y, 1, '<path d="' + d + '" transform="translate(2 3)" fill="#8a6420" opacity=".45"/><path d="' + d + '" fill="' + c + '" stroke="#8a6420" stroke-width="' + f(Math.max(1.3, r * .07)) + '" stroke-linejoin="round"/>' + P_("M" + f(-r * .45) + " " + f(-r * .2) + " Q" + f(-r * .1) + " " + f(-r * .5) + " " + f(r * .35) + " " + f(-r * .3), "#fff8da", Math.max(1.4, r * .1), ' opacity="' + f(.75 + .25 * (o.oil || 0)) + '"'), o.rot || 0); }
// بقعة قشور بيضاوية. k نسبة اللي موجود، gone(x,y,i) => 0..1 بتطير، fly اتجاه الطيران
function crust(cx, cy, rx, ry, r, n, k, o) {
  o = o || {}; var s = "", i; for (i = n - 1; i >= 0; i--) {
    if (o.seq ? i > k * n : hash(i * 3.7 + 1) > k) continue; var a = i * 2.39996, q = Math.sqrt((i + .5) / n), x = cx + Math.cos(a) * q * rx, y = cy + Math.sin(a) * q * ry, z = o.gone ? clamp(o.gone(x, y, i)) : 0;
    if (z >= 1) continue; s += z > 0 ? op(1 - z * z, GG(x + (o.fx || 60) * z * (.5 + hash(i)), y - 90 * z * hash(i + 4) + 130 * z * z, 1, flk(0, 0, r * (.8 + .4 * hash(i + 2)), i, o), 200 * z * (hash(i) - .5))) : flk(x, y, r * (.8 + .4 * hash(i + 2)), i, o);
  } return s;
}
function wisps(cx, cy, rx, ry, n, L, w) { var s = "", i; for (i = 0; i < n; i++) { var a = i * 2.39996 + .4, q = Math.sqrt((i + .5) / n), x = cx + Math.cos(a) * q * rx, y = cy + Math.sin(a) * q * ry; s += "M" + f(x) + " " + f(y) + " q" + f((x - cx) * .08 + 3) + " " + f(-L * .5) + " " + f((x - cx) / rx * L * .7 + 3) + " " + f(-L * .8 + Math.abs(y - cy) * .05) + " "; } return P_(s, BHAIR, w, ' opacity=".8"'); }

// ── نفس الرؤوس القديمة بس بشعر خفيف وقشرة ──
var headS0 = headS;
headS = function (t, k, m, o) {
  var D = mp(HSR, HSF, k), s = headS0(t, k, m, o), a = s.indexOf("<clipPath"), g = PF(D, SKINB, 2.4) + hat(D, .2) + '<path d="' + D + '" fill="none" stroke="' + INK + '" stroke-width="2.6"/>', e = s.indexOf('<path d="M-14 -44');
  return g + clipD(D, wisps(-22, -96, 62, 44, 34 + 40 * (CRHAIR - 1), 15, 2.2)) + crust(-6, -132, 50, 17, 11, 34, CRK, { oil: CROIL }) + s.slice(e).split(HRFL).join(BHAIR);
};
var FC2 = "M0 -172 C86 -172 130 -104 121 -26 C124 2 126 22 118 46 C104 92 58 118 0 118 C-58 118 -104 92 -118 46 C-126 22 -124 2 -121 -26 C-130 -104 -86 -172 0 -172 Z", faceF0 = faceF;
faceF = function (t, o) {
  o = o || {}; var fc = FC; FC = FC2; var s = faceF0(t, o); FC = fc;
  var a = s.indexOf('<path d="M-160 -180'), b = s.indexOf("</g>", a); s = s.slice(0, a) + wisps((o.turn || 0) * 20, -92, 104, 74, 46 + Math.round(60 * (CRHAIR - 1)), 24, 2.8) + s.slice(b); s = s.split(HRFL).join(BHAIR);
  return s + (o.nocr ? "" : crust((o.turn || 0) * 24, -122, 86, 48, 17, 60, CRK, { oil: CROIL, gone: o.gone, fx: o.fx }) + (o.spread ? crust(-52, -34, 26, 9, 8, 9, 1) + crust(52, -34, 26, 9, 8, 9, 1) + crust(74, 44, 24, 18, 9, 14, 1) + crust(-76, 40, 24, 18, 9, 14, 1) : ""));
};
// راس من فوق: جلد وشعر خفيف وقشرة. o: k، gone، fx، red، oil، hairL
function topH(x, y, s, t, o) {
  o = o || {}; var D = TR0, g = E(-160, -26, 20, 36, SKINB, 3) + E(160, -26, 20, 36, SKINB, 3) + P_("M-166 -44 q-8 18 2 36 M166 -44 q8 18 -2 36", "#b5765a", 3) + PF("M-24 -172 C-20 -216 20 -216 24 -172 Z", SKINB, 3) + PF(D, SKINB, 3.6) + hat(D, .2), h = "", i, HL = o.hairL || 1;
  g += clipD(D, '<ellipse cx="60" cy="120" rx="130" ry="90" fill="#dd9f7c" opacity=".28"/>');
  for (i = 0; i < 130; i++) { var a = i * 2.39996, q = Math.sqrt((i + 1) / 130), hx = Math.cos(a) * q * 146, hy = 24 + Math.sin(a) * q * 158, L = 24 * HL; if (hy < -128) continue; h += "M" + f(hx) + " " + f(hy) + " q" + f(-Math.sin(a) * L * .5 + Math.cos(a) * L * .4) + " " + f(Math.cos(a) * L * .5 + Math.sin(a) * L * .4) + " " + f(-Math.sin(a) * L * .6 + Math.cos(a) * L) + " " + f(Math.cos(a) * L * .6 + Math.sin(a) * L) + " "; }
  g += clipD(D, P_(h, BHAIR, 3 + (HL - 1) * 1.4, ' opacity=".85"'));
  if (o.red) g += clipD(D, glowC(0, 26, 168 + 8 * Math.sin(t * 6), "gR", o.red));
  g += crust(0, 28, 106 * (o.rk || 1), 112 * (o.rk || 1), 24, 74, o.k == null ? 1 : o.k, { oil: o.oil || 0, gone: o.gone, fx: o.fx, seq: o.seq });
  return GG(x, y, s, g + (o.over || ""), o.rot || 0);
}

// ── قطاع فروة الراس: 3 بصيلات كبار بغدد دهنية ──
var SY = 560, SX = [88, 320, 552];
function plate(x, y, w, h, rot, i, oil) { var c = mix(FL[i % 4], FLO[i % 4], oil || 0), D = "M" + -w + " 0 C" + f(-w * .5) + " " + -h + " " + f(w * .4) + " " + f(-h * 1.1) + " " + w + " -2 L" + f(w * .92) + " 8 C" + f(w * .4) + " " + f(-h * 1.1 + 13) + " " + f(-w * .4) + " " + f(-h + 13) + " " + f(-w * .94) + " 9 Z"; return GG(x, y, 1, '<path d="' + D + '" fill="' + c + '" stroke="#7a5818" stroke-width="2.4" stroke-linejoin="round"/>' + P_("M" + f(-w * .6) + " " + f(-h * .48) + " Q" + f(-w * .1) + " " + f(-h * 1.0) + " " + f(w * .4) + " " + f(-h * .7), "#fff8da", 2.4), rot); }
function hormD(x, y, r) { return circle(x, y, r, HORM, false, 2.2) + circle(x - r * .3, y - r * .3, r * .28, "#ecd6f7", false, 0).replace("/>", ' style="stroke:none"/>'); }
function gland(x, y, d, k, glow, t, i) { var g = "", P = [[0, 0, 27], [32, -16, 24], [34, 22, 25], [62, 2, 24], [10, 38, 22], [58, 38, 20], [12, -34, 19]]; if (glow > 0) g += '<circle cx="34" cy="4" r="' + f(92 + 7 * Math.sin(t * 6)) + '" fill="url(#glowO)" opacity="' + f(glow) + '"/>'; g += P_("M-6 -6 Q-30 -34 -46 -58", INK, 21) + P_("M-6 -6 Q-30 -34 -46 -58", "#f2c94e", 14); P.forEach(function (p, j) { g += circle(p[0], p[1], p[2] * (1 + .03 * Math.sin(t * 5 + j + i)), "#f5cf57", false, 2.8) + P_("M" + f(p[0] - p[2] * .5) + " " + f(p[1] - p[2] * .25) + " q" + f(p[2] * .3) + " " + f(-p[2] * .4) + " " + f(p[2] * .7) + " " + f(-p[2] * .35), "#fff3bf", 3.4); }); return GG(x, y, k, g, 0, d); }
// o: gl حجم الغدة، glow، horm نقط الهرمون 0..1، oil زيت طالع 0..1، pool طبقة دهون على السطح 0..1، lay عدد الطبقات، fly خلايا بتطير، stuck شد ولزق، soak زيت أطفال نازل، soft القشور لانت، noh
function scalp(t, o) {
  o = o || {}; var s = xpaper(o.bg || "#cfe0e8"), i, j, gl = o.gl || .85, W = "M-300 " + SY + " H940";
  s += R(-300, SY + 60, 1240, 1200, "#f4bda6", 0) + '<rect x="-300" y="' + (SY + 60) + '" width="1240" height="800" fill="url(#hatch)" opacity=".3"/>';
  for (i = 0; i < 26; i++) s += P_("M" + f(-60 + hash(i) * 760) + " " + f(SY + 90 + hash(i + 30) * 280) + " q18 -8 36 0 t36 0", "#dd957d", 3, ' opacity=".7"');
  s += PF("M-300 960 C-100 935 120 975 320 950 S760 940 940 965 V1700 H-300 Z", "#f6dc94", 2.8); for (i = 0; i < 30; i++) s += circle(-20 + (i * 71) % 700, 1000 + Math.floor(i / 10) * 46, 21 + 7 * hash(i), "#fae9b5", false, 2);
  var V = [[-60, 920], [90, 905], [230, 925], [380, 900], [540, 922], [700, 905]]; s += P_(smooth(V), INK, 31) + P_(smooth(V), "#d8574a", 25) + P_(smooth(V), "#ee8b7c", 8);
  for (i = 0; i < 9; i++) { var vp = along(V, wrap(i / 9 + t * .09, 0, 1)); s += E(vp[0], vp[1], 9, 6, "#b5382f", 1.4); }
  // بشرة
  s += R(-300, SY, 1240, 62, "#f7cdb6", 0) + P_("M-300 " + (SY + 62) + " q20 -14 40 0" + " t40 0".repeat(30), "#c9826c", 3.4); for (i = 0; i < 60; i++) s += E(-30 + (i % 20) * 36 + (Math.floor(i / 20) % 2) * 18, SY + 15 + Math.floor(i / 20) * 15, 8, 4, "#e9a88f", 0);
  s += P_(W, INK, 13) + P_(W, "#fbe3d0", 8);
  if (o.pool > 0) { var py = 15 * o.pool, wv = "M-300 " + (SY + 2); for (i = -300; i <= 940; i += 40) wv += " L" + i + " " + f(SY - py - 4 * Math.sin(i * .03 + t * 2) * o.pool); s += '<path d="' + wv + " L940 " + (SY + 2) + ' Z" fill="' + OILC + '" stroke="#a8741a" stroke-width="3"/>' + P_("M20 " + f(SY - py + 6) + " h60 M210 " + f(SY - py + 6) + " h70 M430 " + f(SY - py + 6) + " h60", "#fff1c0", 4); }
  // البصيلات
  SX.forEach(function (x, i) {
    s += gland(x + 66, 740, 1, gl, o.glow || 0, t, i) + gland(x - 66, 740, -1, gl, o.glow || 0, t, i + 2);
    s += PF("M" + (x - 21) + " " + (SY - 2) + " L" + (x - 19) + " 850 C" + (x - 46) + " 862 " + (x - 42) + " 912 " + x + " 914 C" + (x + 42) + " 912 " + (x + 46) + " 862 " + (x + 19) + " 850 L" + (x + 21) + " " + (SY - 2) + " Z", "#fbdcc6", 3) + E(x, 890, 17, 14, "#e0776a", 2.2);
    if (o.oil > 0) { var top = lerp(690, SY - 4, clamp(o.oil * 1.4)); s += P_("M" + (x - 14) + " 690 V" + f(top) + " M" + (x + 14) + " 690 V" + f(top), "#a8741a", 12) + P_("M" + (x - 14) + " 690 V" + f(top) + " M" + (x + 14) + " 690 V" + f(top), OILC, 8); for (j = 0; j < 4; j++) { var q = wrap(t * .5 + j / 4 + i * .13, 0, 1); s += op(clamp(o.oil * 2), circle(x + (j % 2 ? 14 : -14), lerp(690, SY, q), 5.5, "#ffe08a", false, 1.4)); } }
  });
  var hair = SX.map(function (x, i) { var w = 7 * Math.sin(t * 1.4 + i), d = "M" + x + " 884 L" + x + " " + SY + " C" + x + " 440 " + f(x + 12 + w * .4) + " 330 " + f(x + 46 + w) + " 190"; return P_(d, INK, 15) + P_(d, BHAIR, 10) + P_(d, "#d3a87e", 3, ' transform="translate(-2 0)"'); }).join(""), fl = "", n = o.lay || 0, r, c;
  for (r = 0; r < Math.ceil(n); r++) for (c = 0; c < 6; c++) { var a = clamp((n - r) * 1.6 - c * .1); if (a <= 0) continue; var id = r * 6 + c, sf = o.soft || 0, px = -20 + c * 132 + (r % 2) * 62 + 8 * hash(id), py2 = SY - 18 - r * 25 - (o.pool || 0) * 5 - 5 * hash(id + 9) - sf * (r + 1) * 9 * (.6 + .4 * Math.sin(t * 1.6 + id)), tug = o.stuck ? 13 * Math.pow(Math.max(0, Math.sin(t * 3.4 + id * 1.3)), 2) : 0;
    if (o.stuck && tug > 2) fl += [-34, 0, 32].map(function (z) { return P_("M" + f(px + z - 5) + " " + (SY - 8) + " Q" + f(px + z) + " " + f(py2 - tug * .4 + 8) + " " + f(px + z - 7) + " " + f(py2 - tug + 7) + " M" + f(px + z + 5) + " " + (SY - 8) + " Q" + f(px + z) + " " + f(py2 - tug * .4 + 8) + " " + f(px + z + 7) + " " + f(py2 - tug + 7), OILC, 7); }).join("");
    fl += plate(px, lerp(py2 - 130, py2 - tug, ease(a)), 82, 14 + 8 * hash(id + 4) - sf * 5, (hash(id + 2) - .5) * 9 + (tug ? 4 * Math.sin(t * 9 + id) : 0) + sf * 5 * Math.sin(t * 2 + id), id, sf); }
  if (o.fly) for (i = 0; i < 9; i++) { var z = wrap(t * .33 + i / 9, 0, 1), up = ease(clamp((z - .25) / .75)); fl += op(z > .8 ? (1 - z) * 5 : 1, plate(20 + (i * 137) % 600 + up * 120, SY - 12 - up * 330, 58, 17, up * 48 * (i % 2 ? 1 : -1), i, 0)); }
  s += fl + hair;
  if (o.horm > 0) for (i = 0; i < 18; i++) { var g = i % 6, gx = SX[g >> 1] + (g % 2 ? 1 : -1) * 98, v0 = wrap(t * .32 + i / 18, 0, 1), PP = [[gx - 150, 915], [gx - 40, 912], [gx, 880], [gx + 4, 800], [gx, 748]], e = along(PP, v0); s += op(o.horm * Math.min(1, (1 - v0) * 5, v0 * 6), hormD(e[0], e[1], 12)); }
  if (o.soak > 0) for (i = 0; i < 16; i++) { var k2 = wrap(t * .4 + i / 16, 0, 1), dx = 10 + (i * 83) % 620; s += op(o.soak * Math.min(1, (1 - k2) * 4), GG(dx, lerp(230, SY - 14, k2), .42, warnDrop("#ffd66b"))); }
  return s + (o.ex || "");
}
// ── أدوات ──
function oilB(x, y, s, rot, txt) { return GG(x, y, s, PF("M-20 -150 H20 V-122 C54 -112 62 -90 62 -60 V84 Q62 100 46 100 H-46 Q-62 100 -62 84 V-60 C-62 -90 -54 -112 -20 -122 Z", "#fff6df", 3.6) + clipD("M-58 -60 H58 V84 Q58 96 46 96 H-46 Q-58 96 -58 84 Z", R(-70, -30, 140, 140, "#f7cf62", 0)) + R(-26, -178, 52, 34, "#e07f5f", 3.2, 6) + R(-50, -14, 100, 76, "#fffdf5", 2.6, 8) + T(txt || "زيت", 0, 17, 30, INK, 900) + T("أطفال", 0, 46, 25, ORANGE, 900) + P_("M-46 -66 q4 -22 20 -28", "#fff", 7), rot || 0); }
function vasJ(x, y, s) { return GG(x, y, s, R(-66, -40, 132, 100, "#fbf0c4", 3.6, 14) + R(-72, -74, 144, 40, "#5b9fc4", 3.6, 8) + R(-54, -16, 108, 54, "#fffdf5", 2.6, 6) + T("فازلين", 0, 22, 29, INK, 900) + P_("M-56 -64 h40", "#cfe6f2", 6)); }
function shamB(x, y, s, rot, big) { var c = big ? "#4b5563" : "#9fd3c4"; return GG(x, y, s, R(-14, -168, 28, 34, big ? "#2d3440" : "#f0a48e", 3, 4) + PF("M-46 -176 H22 V-160 H-46 Z", big ? "#2d3440" : "#f0a48e", 3) + PF("M-40 -134 H40 Q62 -128 62 -100 V84 Q62 100 46 100 H-46 Q-62 100 -62 84 V-100 Q-62 -128 -40 -134 Z", c, 3.6) + R(-50, -76, 100, 124, big ? "#d9dde2" : "#fffdf5", 2.6, 10) + T("شامبو", 0, -34, 30, INK, 900) + T(big ? "كبار" : "أطفال", 0, 4, 30, big ? RED : "#3c8247", 900) + (big ? P_("M-26 28 h52", INK, 5) : heart(0, 26, .5, "#e88a80")) + P_("M-52 -96 v70", "#fff", 5, ' opacity=".7"'), rot || 0); }
function soapB(x, y, s) { return GG(x, y, s, R(-86, -44, 172, 88, "#f2b7c6", 3.6, 30) + R(-62, -26, 124, 52, "#f8d2dc", 2.6, 20) + T("صابون", 0, 11, 32, INK, 900) + circle(-84, -56, 15, "#fff", false, 2.4) + circle(-58, -70, 22, "#fff", false, 2.4) + circle(-28, -60, 14, "#fff", false, 2.4)); }
// فرشة أطفال من الجنب: طرف الشعر عند y=0
function brushB(x, y, s, rot, o) { o = o || {}; var g = "", i; for (i = 0; i < 27; i++) g += "M" + (-88 + i * 6.8) + " -46 L" + f(-88 + i * 6.8 + (o.bend || 0) + 2 * hash(i)) + " " + f(-3 * hash(i + 3)); g = P_(g, INK, 6.4, ' opacity=".55"') + P_(g, "#fdfbf2", 4); if (o.hairs) g += op(o.hairs, P_("M-70 -10 q30 26 70 6 q30 -14 60 10 M-40 -24 q40 34 100 6 M-60 4 q20 -30 60 -14 q30 10 40 -10", BHAIR, 3.6)); return GG(x, y, s, g + PF("M-104 -50 C-108 -84 -60 -92 10 -90 C70 -88 110 -82 150 -84 C230 -90 330 -100 352 -84 C364 -68 340 -58 280 -58 C200 -56 150 -52 100 -46 H-96 Z", "#d9a766", 3.8) + P_("M-80 -74 C-30 -84 60 -82 120 -76 M180 -76 q70 -8 140 -4", "#f0cd98", 5), rot || 0); }
function foam(cx, cy, rx, ry, n, k, t) { var s = "", i; for (i = 0; i < n; i++) { if (i > k * n) break; var a = i * 2.39996, q = Math.sqrt((i + .5) / n); s += circle(cx + Math.cos(a) * q * rx + 2 * Math.sin(t * 3 + i), cy + Math.sin(a) * q * ry + 2 * Math.cos(t * 2.6 + i), 15 + 17 * hash(i), i % 5 ? "#ffffff" : "#e6f4fa", false, 2.2) + (i % 3 ? "" : P_("M" + f(cx + Math.cos(a) * q * rx - 8) + " " + f(cy + Math.sin(a) * q * ry - 4) + " q4 -8 11 -8", "#b9dcea", 2.6)); } return s; }
function germ(x, y, s, t, i) { var g = "", j; for (j = 0; j < 9; j++) { var a = j / 9 * 6.283 + t; g += "M0 0 L" + f(Math.cos(a) * 42) + " " + f(Math.sin(a) * 42); } return GG(x, y, s, P_(g, "#4f7a36", 7) + circle(0, 0, 29, "#8fbf5a", false, 3) + circle(-9, -5, 6, "#fff", false, 1.6) + circle(10, -5, 6, "#fff", false, 1.6) + circle(-8, -4, 2.6, INK, false, 0) + circle(11, -4, 2.6, INK, false, 0) + P_("M-9 11 q9 -7 18 0", INK, 3), 8 * Math.sin(t * 5 + i)); }
function leaf(x, y, s, rot, c) { return GG(x, y, s, PF("M0 -70 C40 -46 48 10 0 62 C-48 10 -40 -46 0 -70 Z", c, 3.2) + P_("M0 -56 V92 M0 -24 L20 -40 M0 -24 L-20 -40 M0 4 L27 -14 M0 4 L-27 -14 M0 32 L20 16 M0 32 L-20 16", "#7a3f1c", 3.4), rot); }
// إيد الأم ماسكة بصباعين: المسك عند (0,0) والكم على +x (من فيديو الشعرة البيضا)
function pinchH(x, y, s, rot, slv, sx) {
  var g = "", i; for (i = 0; i < 3; i++) g += tube([[196, -62 + i * 30], [132 + i * 8, -50 + i * 27], [116 + i * 10, -22 + i * 22]], 30, "#e4aa86");
  g += tube([[8, -8], [44, -62], [108, -96], [196, -84]], 34, SKINB) + tube([[8, 8], [62, 34], [128, 40], [210, 30]], 34, SKINB) + shape("M168 -104 C230 -118 290 -96 370 -92 L370 66 C300 74 240 78 186 50 C164 30 150 -80 168 -104 Z", SKINB, false, 3.2) + P_("M150 -88 L190 -84", SKINB, 30) + P_("M168 34 L200 30", SKINB, 30) + P_("M196 -50 q22 40 0 74 M236 -78 q-16 8 -24 20", "#c98a6a", 3.4);
  g += E(20, -24, 8, 15, "#e58ba0", 2.2, ' transform="rotate(32 20 -24)"') + E(24, 13, 8, 13, "#e58ba0", 2.2, ' transform="rotate(-62 24 13)"') + shape("M352 -104 L1000 -130 V120 L352 78 Z", slv || "#cc7c83", true, 3.2) + R(344, -108, 40, 190, "#a85c64", 3, 8);
  return GG(x, y, s, g, rot || 0, sx);
}
// صباع الأم من فوق (بيدهن أو بيلمس): الطرف عند (0,0) والإيد على +x
function fingM(x, y, s, rot, sx) { var g = tube([[300, 60], [190, 74], [140, 60]], 40, "#e4aa86") + tube([[300, 30], [180, 44], [116, 34]], 40, "#e4aa86"); g += PF("M230 -60 C290 -76 360 -70 420 -66 L420 92 C350 100 280 96 236 74 Z", SKINB, 3.2) + tube([[14, 4], [90, -26], [180, -36], [270, -20]], 38, SKINB) + P_("M226 -34 L300 -20", SKINB, 34) + E(10, -5, 14, 9, "#e58ba0", 2.2, ' transform="rotate(-20 10 -5)"') + P_("M104 -44 q8 14 4 28 M180 -52 q8 14 2 30", "#c98a6a", 3) + shape("M410 -74 L1100 -110 V140 L410 100 Z", "#cc7c83", true, 3.2) + R(402, -78, 40, 184, "#a85c64", 3, 8); return GG(x, y, s, g, rot || 0, sx); }
function lensC(x, y, r, inner, rot) { return G(x, y, 1, G(0, 0, 1, line(r * .72, r * .72, r * 1.6, r * 1.6, INK, 38) + line(r * .78, r * .78, r * 1.58, r * 1.58, "#b98a4e", 29), rot || 0) + circle(0, 0, r + 11, "#4a5360", false, 4) + circle(0, 0, r, "#f8f2e4", false, 2) + clipD("M" + -r + " 0 A" + r + " " + r + " 0 1 0 " + r + " 0 A" + r + " " + r + " 0 1 0 " + -r + " 0 Z", inner) + P_("M" + f(-r * .75) + " " + f(-r * .3) + " a" + f(r * .8) + " " + f(r * .8) + " 0 0 1 " + f(r * .4) + " " + f(-r * .42), "#fff", 9, ' opacity=".85"')); }
// الأم الحامل: قطاع momS بشعر الست رقم ٢ الغامق
function momC(t, o) { return momS(t, o); }
// قشرة المهد: مشهد لكل سطر. العالم 640×1045، ونص الكاميرا (320, 522)
function rom(t) { return lounge(t, { nosofa: 1 }); }
function matC(y) { return shape("M-80 " + (y - 46) + " H720 L800 " + (y + 60) + " H-160 Z", "#e6b8a2", true, 3.4) + P_("M-90 " + (y - 26) + " H730 M-130 " + (y + 36) + " H770", "#f8f2e4", 7); }
function bg(c) { return xpaper(c) + '<circle cx="320" cy="540" r="400" fill="url(#glowW)"/>'; }
function shoulders(x, y, s) { var D = "M-150 220 C-146 90 -90 46 -40 34 H40 C90 46 146 90 150 220 Z"; return GG(x, y, s, R(-34, -10, 68, 60, SKINB, 3) + PF(D, RM, 3.6) + clipD(D, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map(function (i) { return circle(-126 + (i % 7) * 42 + (i > 6 ? 20 : 0), 104 + Math.floor(i / 7) * 52, 6, "#f4f8ee", false, 0); }).join("")) + hat(D, .25) + P_("M-46 36 Q0 74 46 36", "#f8f5ea", 12)); }
function facB(x, y, s, t, o) { return shoulders(x, y + 108 * s, s) + GG(x, y, s, faceF(t, o), (o && o.tilt) || 0); }
function winBg(c) { return R(-300, -300, 1240, 1700, c || "#dfe9e4", 0) + '<rect x="-300" y="-300" width="1240" height="1700" fill="url(#hatch)" opacity=".18"/>'; }
// 0: وش البيبي والقشرة، وصباع الأم بيرفع قشرة
shot(0, camMove([320, 470, 1.12], [320, 522, 1.0]), function (u, d, t) {
  head0(1); var b = nk(u, 0, "وإزاي"), k = ease((u - .5) / .8), l = ease((u - 1.1) / .8), s = xpaper("#cfe0e8") + '<circle cx="320" cy="500" r="430" fill="url(#glowW)"/>' + facB(320, 640, 1.85, t, { m: b > 0 ? "worry" : "calm", ly: -7 });
  var fx = lerp(640, 372, k), fy = lerp(150, 372, k) - 40 * l; s += (l > 0 ? flk(fx - 6, fy + 10, 34, 2, { rot: -20 * l }) : "") + pinchH(fx, fy, .8, -28);
  return s + qMark(120, 260, b, t, 1.25);
});
// 1: القشرة عن قرب من فوق
shot(1, camMove([320, 540, .98], [320, 560, 1.14]), function (u, d, t) {
  var a = nk(u, 1, "سميكة"), b = nk(u, 1, "صفرا"), c = nk(u, 1, "ولازقة"), pull = c > 0 ? Math.pow(Math.max(0, Math.sin((u - cue(1, "ولازقة")) * 5)), 2) : 0, s = bg("#f3dcc0");
  s += topH(320, 560, 1.5, t, { k: ease(u / .9) * 1, seq: 1 });
  if (c > 0) s += [-1, 0, 1].map(function (z) { return P_("M" + (330 + z * 15) + " 610 Q" + (330 + z * 9) + " " + f(600 - pull * 14) + " " + f(330 + z * 15) + " " + f(592 - pull * 34), OILC, 8 * pull + 1); }).join("") + flk(330, 590 - pull * 34, 42, 0) + pinchH(338, 578 - pull * 34, .72, -30);
  return s + tag("سميكة", 135, 235, c > 0 ? 0 : a, ORANGE, 46) + tag("صفرا ومتقشرة", 440, 235, c > 0 ? 0 : b, "#a8741a", 38) + tag("لازقة!", 180, 235, c, RED, 46);
});
// 2: الأم قلقانة: وساخة؟
shot(2, camMove([320, 540, 1.04], [320, 540, 1.0]), function (u, d, t) {
  head0(1); var a = nk(u, 2, "وساخة"), b = nk(u, 2, "مقصرة"), sw = 5 * Math.sin(t * 1.6), s = rom(t);
  s += momF(205 + sw, 300, .46, t, { worry: 1, gx: .3, gy: .7, hold: babyIn(t) });
  s += trailDots(300, 200, 390, 200, u / .5) + cloud(505, 205, .95, a > 0 ? GG(-22, 6, 1, PF("M-60 18 C-70 -10 -40 -34 -16 -26 C4 -48 44 -34 44 -8 C70 4 58 34 30 34 C10 46 -44 44 -60 18 Z", "#9b7347", 3) + circle(-22, 0, 7, "#7a5733", false, 0) + circle(12, 12, 9, "#7a5733", false, 0) + circle(16, -14, 5, "#7a5733", false, 0)) + G(52, 6, 1, T("؟", 0, 16, 60, RED, 900)) : T("؟", 0, 22, 76, INK, 900), u / .4);
  return s + tag("وساخة؟", 500, 345, a, "#7a5733", 40) + tag("أنا مقصرة؟", 500, 440, b, RED, 38);
});
// 3: مش وساخة، مش عدوى، مش غلطتك
shot(3, camMove([320, 540, 1.0], [320, 540, 1.04]), function (u, d, t) {
  head0(1); var a = nk(u, 3, "وساخة"), b = nk(u, 3, "عدوى"), c = nk(u, 3, "وإنتي"), s = rom(t);
  s += momF(200, 300, .46, t, { sm: 1, hold: babyIn(t, "happy") });
  s += pbub(505, 262, a, disc(98, "#f8f2e4", GG(0, 0, 1.05, PF("M-60 18 C-70 -10 -40 -34 -16 -26 C4 -48 44 -34 44 -8 C70 4 58 34 30 34 C10 46 -44 44 -60 18 Z", "#9b7347", 3)))) + noX(505, 262, 98, a - .6);
  s += pbub(505, 520, b, disc(98, "#f8f2e4", germ(-22, -10, 1.0, t, 0) + germ(36, 30, .62, t, 2))) + noX(505, 520, 98, b - .6);
  return s + pbub(505, 770, c, heart(0, 0, 3.4 + .2 * Math.sin(t * 5), "#e0605a")) + tag("مش غلطتك", 485, 890, c - .3, "#3c8247", 36);
});
// 4: قشرة المهد: السرير من فوق
shot(4, camMove([320, 522, 1.0], [320, 500, 1.08]), function (u, d, t) {
  head0(1); var a = nk(u, 4, "قشرة"), m = nk(u, 4, "أول"), n = 1 + Math.floor(clamp((u - cue(4, "أول")) / 1.1) * 2.99), s = cribTop(t) + topB(320, 545, 1.16, t, { m: "calm" });
  s += lb(330, 290, 330, 178, "قشرة المهد", ORANGE, a, 46);
  return s + pbub(485, 860, m, G(0, 0, 1.0, calPage(0, 0, ar(n), 1) + T("شهر", 0, -48, 28, "#fff", 900)));
});
// 5: مبسوط وبيلعب
shot(5, camMove([320, 540, 1.06], [320, 540, 1.0]), function (u, d, t) {
  head0(1); var g = cue(5, "بس"), sc = 1 - ease((u - g) / .5), a = nk(u, 5, "بتوجعوش"), b = nk(u, 5, "بتهرشه"), h = 8 * Math.abs(Math.sin(t * 5)), s = rom(t) + matC(930);
  s += sitS(250, 930 - h * (1 - sc), 1.62, t, { m: sc > .5 ? "calm" : "happy", wave: 1 }) + G(470, 700 - h, 1, rattle(0, 0, .85, t));
  if (sc > 0) s += op(sc, glowC(245, 335, 190 + 12 * Math.sin(t * 8), "gR", .75)) + op(sc, pbub(500, 260, nk(u, 5, "يخوّفك"), warnDrop("#e0a43a") + T("!", 0, 40, 64, INK, 900)));
  return s + tag("مش بتوجعه", 465, 225, a, "#3c8247", 40) + tag("مش بتهرشه", 465, 325, b, "#3c8247", 40);
});
// 6: العدسة
shot(6, camMove([320, 540, 1.0], [320, 520, 1.12]), function (u, d, t) {
  head0(1); var x = 320 + 46 * Math.sin(t * 1.8), y = 430 + 18 * Math.cos(t * 1.8), s = xpaper("#cfe0e8") + facB(320, 690, 1.6, t, { m: "calm", ly: -9 });
  s += lensC(x, y, 158, '<g transform="translate(' + f((320 - x) * 2) + " " + f((430 - y) * 2) + ')">' + R(-400, -400, 800, 800, SKINB, 0) + wisps(0, 0, 230, 230, 40, 60, 6) + crust(0, 0, 220, 190, 46, 60, 1) + "</g>");
  return s + qMark(520, 210, nk(u, 6, "منين"), t, 1.35);
});
// 7: من البيبي للأم
shot(7, camMove([310, 545, 1.04], [325, 540, 1.0]), function (u, d, t) {
  head0(1); var a = nk(u, 7, "مش"), p = ease((u - cue(7, "التفسير")) / 1.0), e = nk(u, 7, "عندك"), s = rom(t) + matC(960);
  s += op(ease(e), '<circle cx="470" cy="620" r="' + f(330 + 10 * Math.sin(t * 5)) + '" fill="url(#glowO)" opacity=".6"/>') + momF(465, 245, .285, t, { sm: 1, gx: -.6, gy: .5, l: [[-350, 730], [-150, 560]] }) + sitS(150, 965, 1.02, t, { m: "calm" });
  if (p > 0) { var P = [], i; for (i = 0; i <= 24 * p; i++) P.push(along([[165, 560], [190, 400], [290, 290], [378, 250]], i / 24)); if (P.length > 1) s += '<path d="' + smooth(P) + '" stroke="' + HORM + '" stroke-width="10" fill="none" stroke-dasharray="4 20" stroke-linecap="round"/>'; if (p > .95) s += arrow(362, 256, 394, 246, HORM, 11, 1); }
  return s + tag("السبب لسه مش مؤكد", 205, 160, p > .2 ? 0 : a, INK, 31) + tag("بيبدأ من عندك", 208, 160, e, HORM, 35);
});
// 8: قطاع الأم الحامل
shot(8, camMove([320, 500, 1.0], [370, 640, 1.42]), function (u, d, t) {
  var h = ease(nk(u, 8, "هرموناتك")), c = ease(nk(u, 8, "بيعدّي", .8)), s = xpaper("#f3d6cc") + '<circle cx="320" cy="540" r="420" fill="url(#glowW)"/>' + momC(t, { calm: 1, fmood: "smile", gp: ease(nk(u, 8, "المشيمة")) });
  var CO = [[304, 612], [350, 590], [372, 620], [394, 662], [426, 660]], i;
  if (h > 0) for (i = 0; i < 12; i++) { var q = along(ART, wrap(t * .28 + i / 12, 0, 1)); s += op(h, hormD(q[0] + 5 * Math.sin(i * 4), q[1], 8.5)); }
  if (c > 0) for (i = 0; i < 9; i++) { var p = wrap(t * .3 + i / 9, 0, 1), z = along(CO, p); s += op(c * Math.min(1, (1 - p) * 5), hormD(z[0] + 4 * Math.sin(i * 3), z[1], 8)); }
  return s + lb(262, 470, 470, 400, "هرمونات", HORM, h, 32) + lb(300, 660, 330, 905, "المشيمة", RED, nk(u, 8, "المشيمة"), 30);
});
// 9: بعد الولادة: النقط لسه في جسمه
shot(9, camMove([320, 522, 1.0], [320, 520, 1.08]), function (u, d, t) {
  head0(0); var a = nk(u, 9, "يتولد"), h = ease(nk(u, 9, "الهرمونات", .6)), i, s = cribTop(t) + topB(320, 430, 1.22, t, { m: "sleep" }) + zzz(455, 160, t, 1, BLUE);
  if (h > 0) { s += op(h * .55, '<ellipse cx="320" cy="560" rx="150" ry="190" fill="#f4e6fa"/>'); for (i = 0; i < 26; i++) { var p = wrap(t * .16 + i / 26, 0, 1), z = along([[320 + 80 * Math.sin(i * 2.3), 670], [320 + 60 * Math.sin(i * 1.7), 540], [320 + 16 * Math.sin(i), 440], [320 + 70 * Math.sin(i * 3.1), 330], [320 + 90 * Math.sin(i * 2.1), 215]], p); s += op(h * Math.min(1, p * 6, (1 - p) * 6), hormD(z[0], z[1], 10)); } }
  return s + tag("بعد الولادة", 320, 900, h > 0 ? 0 : a, BLUE, 42) + tag("هرمونات لسه فاضلة", 320, 900, h > .5 ? (h - .5) * 2 : 0, HORM, 36);
});
// 10–13: قطاع فروة الراس
shot(10, camMove([320, 640, .98], [345, 690, 1.25]), function (u, d, t) {
  var g = ease(nk(u, 10, "الغدد", .8)), r = nk(u, 10, "جذور"), s = scalp(t, { horm: 1, gl: lerp(.66, 1.02, g), glow: g * .9, oil: 0 });
  return s + lb(420, 735, 450, 470, "الغدد الدهنية", ORANGE, nk(u, 10, "الدهنية", .5), 32) + lb(320, 890, 330, 975, "جذر الشعرة", "#a14a3e", r, 30);
});
shot(11, camMove([345, 690, 1.25], [320, 560, 1.02]), function (u, d, t) {
  var o = clamp((u - .15) / 1.0), p = ease((u - .8) / 1.0), s = scalp(t, { gl: 1.05 + .04 * Math.sin(t * 8), glow: .7, oil: o, pool: p, horm: .7 * (1 - p) });
  if (p > .1) s += SX.map(function (x, i) { return arrow(x + (i === 2 ? -52 : 52), SY + 90, x + (i === 2 ? -52 : 52), SY - 40, OILC, 11, p); }).join("");
  return s + tag("دهون زيادة!", 320, 300, nk(u, 11, "دهون"), "#a8741a", 46);
});
shot(12, camMove([320, 560, 1.02], [320, 520, 1.0]), function (u, d, t) {
  return scalp(t, { gl: .62, lay: ease(1 - u / 1.6) * .9, fly: 1, bg: "#cfe0b8" }) + tag("الجلد العادي", 200, 175, nk(u, 12, "العادي"), "#3c8247", 40) + tag("بتقع لوحدها", 420, 960, nk(u, 12, "بتقع"), BLUE, 38);
});
shot(13, camMove([320, 540, 1.04], [330, 545, 1.3]), function (u, d, t) {
  return scalp(t, { gl: 1.05, glow: .4, oil: 1, pool: 1, lay: lerp(1, 1.9, ease(u / d)), stuck: 1, bg: "#f3dcc0" }) + tag("ماسكة فيها", 330, 330, nk(u, 13, "بتمسك"), RED, 42);
});
// 14: ورق الشجر على إزاز العربية
shot(14, camMove([320, 540, 1.0], [320, 520, 1.1]), function (u, d, t) {
  var s = R(-300, -300, 1240, 1700, "#6f8796", 0), G_ = "M-60 830 C-20 420 60 250 120 210 C240 180 400 180 520 210 C580 250 660 420 700 830 C520 790 120 790 -60 830 Z", i, w = 42 * Math.sin(t * 3.2);
  s += PF("M-120 900 C-60 330 20 170 90 130 C230 96 410 96 550 130 C620 170 700 330 760 900 Z", "#c9584a", 4) + PF(G_, "#b9d6e0", 5) + clipD(G_, P_("M60 700 L330 200 M130 740 L420 210", "#d9ecf2", 26, ' opacity=".7"') + PF("M80 830 C90 690 230 690 240 830 Z", "#5c6f7a", 0) + PF("M400 830 C410 690 550 690 560 830 Z", "#5c6f7a", 0) + Array.from({ length: 46 }, function (_, j) { return '<ellipse cx="' + f(-20 + hash(j) * 680) + '" cy="' + f(200 + wrap(hash(j + 9) * 600 + t * 26 * (j % 3), 0, 620)) + '" rx="7" ry="10" fill="#e9f6fb" stroke="#5f8ea3" stroke-width="2"/>'; }).join(""));
  s += PF("M-200 1200 V880 C40 790 600 790 840 880 V1200 Z", "#d86a58", 4.4) + P_("M60 880 C220 838 420 838 580 880", "#f0a090", 7);
  var LF = [[180, 420, .95, -24, "#e0912e"], [330, 330, 1.05, 18, "#d9622f"], [455, 450, .9, 40, "#e8b73a"], [275, 560, 1.1, -50, "#c9742a"], [420, 640, 1.0, 74, "#e0912e"], [150, 640, .85, 110, "#d9a03a"], [530, 590, .8, -10, "#d9622f"], [340, 470, .9, 150, "#eec45a"]];
  LF.forEach(function (L_, j) { var k = ease((u - j * .13 + .25) / .45); s += op(clamp(k * 3), leaf(L_[0] + (1 - k) * 130, L_[1] - (1 - k) * 300, L_[2] * .92, L_[3] + (1 - k) * 160 + 3 * Math.sin(t * 9 + j), L_[4])); });
  [[190, 836], [450, 836]].forEach(function (p) { s += GG(p[0], p[1], 1, P_("M0 0 L0 -330", INK, 13) + P_("M-6 -90 V-350", INK, 20) + P_("M-6 -92 V-348", "#4a5360", 11) + circle(0, 0, 17, "#4a5360", false, 3.4), w - 6); });
  for (i = 0; i < 34; i++) { var ry = wrap(hash(i) * 1200 + t * 900, -100, 1100); s += line(hash(i + 50) * 720 - 40, ry, hash(i + 50) * 720 - 52, ry + 44, "#e2f1f7", 3.6, ' opacity=".7"'); }
  return s + tag("لازق!", 500, 270, nk(u, 14, "يلزق"), ORANGE, 46);
});
// 15: طبقة فوق طبقة
shot(15, camMove([320, 560, 1.18], [320, 520, 1.0]), function (u, d, t) {
  var n = lerp(1.4, 6.8, clamp((u - .1) / (d - .9))), dn = u * 1.6, dy = Math.floor(dn) % 2, q = dn % 1, s = scalp(t, { gl: 1.02, glow: .35, oil: 1, pool: 1, lay: n, bg: dy ? "#8fa0c8" : "#f3dcc0" }), z = nk(u, 15, "سميكة");
  s += GG(lerp(60, 580, q), 215 - 70 * Math.sin(q * Math.PI), 1, dy ? circle(0, 0, 44, "#3c4668", false, 3.4) + '<path d="M9 -26 A27 27 0 1 0 24 14 A23 23 0 0 1 9 -26 Z" fill="#ffe08a"/>' : sunS(0, 0, 44, t));
  if (z > 0) s += op(ease(z), P_("M600 " + (SY - 6) + " V380 M582 " + (SY - 6) + " H616 M582 380 H616", RED, 9)) + tag("قشرة سميكة", 330, 330, z, RED, 44);
  return s;
});
// 16: الأدوات
shot(16, camMove([320, 560, 1.06], [320, 540, 1.0]), function (u, d, t) {
  head0(1); var s = xpaper("#cfe0e8") + facB(320, 500, 1.4, t, { m: "happy", tilt: 3 * Math.sin(t * 3) }) + R(-200, 740, 1040, 600, "#d9b98a", 4) + P_("M-200 800 H840 M-200 930 H840", "#b99258", 3);
  s += [-1, 1].map(function (z) { return E(320 + z * 170, 742, 34, 24, SKINB, 3); }).join("");
  return s + pbub(120, 800, (u - .1) / .3, oilB(0, 0, 1.05)) + pbub(318, 850, (u - .3) / .3, brushB(-60, 30, .62, -6)) + pbub(520, 800, (u - .5) / .3, shamB(0, 0, 1.05)) + qMark(530, 215, nk(u, 16, "إزاي"), t, 1.1);
});
// 17: الزيت
shot(17, camMove([320, 540, 1.0], [320, 560, 1.1]), function (u, d, t) {
  var a = nk(u, 17, "زيت"), v = nk(u, 17, "فازلين"), o = ease((u - .5) / 1.6), px = 330 + 70 * Math.cos(t * 4), py = 600 + 46 * Math.sin(t * 4), s = bg("#f3dcc0") + topH(320, 590, 1.36, t, { k: 1, oil: o });
  s += op(o, P_("M230 560 q30 -40 80 -40 M350 700 q40 -10 60 -46 M250 660 q14 24 40 30", "#fff6cf", 9));
  s += oilB(170, 250, .95, 128) + [0, 1, 2].map(function (i) { var q = wrap(t * 1.1 + i / 3, 0, 1); return op(q < .9 ? 1 : 0, GG(292, lerp(345, 540, q * q), .4, warnDrop("#f7cf62"))); }).join("") + fingM(px, py, .8, -14);
  return s + pbub(510, 260, v, vasJ(0, 0, 1.15)) + tag("شوية زيت أطفال", 320, 940, a, "#a8741a", 36);
});
// 18: الزيت بيطرّي القشور
shot(18, camMove([320, 540, 1.0], [320, 530, 1.2]), function (u, d, t) {
  var k = ease((u - .5) / 2.0), s = scalp(t, { gl: .85, oil: .8, pool: 1, lay: 5, soft: k, soak: 1 - ease((u - 2.2) / .8) * .6, bg: "#cfe0b8" });
  return s + pbub(165, 285, nk(u, 18, "شوية"), disc(84, "#f8f2e4", wallClock(0, 0, 74, t, 5))) + tag("بتطرى", 420, 285, nk(u, 18, "تطرى"), "#3c8247", 46) + tag("من غير استعجال", 320, 885, nk(u, 18, "تستعجليش"), BLUE, 36);
});
// 19: الفرشة
shot(19, camMove([320, 540, 1.0], [320, 560, 1.12]), function (u, d, t) {
  var st = cue(19, "سرّحيها"), v = clamp((u - st) / (d - st - .3)), fr = lerp(-1.2, .55, v), bx = 320 + 60 * Math.sin(t * 5), by = 590 + fr * 150, s = bg("#cfe0e8");
  s += topH(320, 590, 1.36, t, { k: 1, oil: .9, fx: 150, gone: function (x, y, i) { return (fr * 110 - (y - 28)) / 60 + (hash(i) - .5) * .8; } });
  s += brushB(bx, by + 22, 1.0, -8, { bend: 9 * Math.cos(t * 5) }) + G(bx + 330, by - 60, 1, "") + fingM(bx + 235, by - 62, .8, 6);
  return s + tag("بالراحة", 180, 215, nk(u, 19, "بالراحة"), "#3c8247", 46) + tag("فرشة ناعمة", 450, 215, nk(u, 19, "بفرشة"), BLUE, 38);
});
// 20: الشامبو والشطف
shot(20, camMove([320, 560, 1.06], [320, 540, 1.0]), function (u, d, t) {
  var r = cue(20, "واشطفيه"), w = clamp((u - r) / .5), k = clamp(u / .8) * (1 - ease((u - r - .2) / 1.0)), i, s = xpaper("#bfe0ea") + R(-200, 850, 1040, 500, "#f4f8f8", 4) + '<rect x="-200" y="872" width="1040" height="500" fill="#a9d6e6" stroke="' + INK + '" stroke-width="3"/>'; head0(.18);
  s += facB(320, 640, 1.7, t, { m: w > .3 ? "sleep" : "happy" }) + P_("M-60 " + f(890 + 4 * Math.sin(t * 3)) + " q40 -18 80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0", "#e4f5fa", 9);
  s += foam(320, 420, 180, 74, 52, k, t);
  if (w > 0) { s += "<g>"; for (i = 0; i < 5; i++) s += P_("M" + (384 + i * 5) + " " + (232 - i * 6) + " C" + (350 + i * 4) + " 280 " + (330 + i * 22) + " 300 " + f(200 + i * 60 + 6 * Math.sin(t * 8 + i)) + " 410 C" + (110 + i * 104) + " 470 " + (112 + i * 104) + " 600 " + (110 + i * 104) + " 880", i % 2 ? "#e4f5fa" : "#8fcbe0", 15, ' opacity="' + f(w * .85) + '" stroke-dasharray="60 14" stroke-dashoffset="' + f(-t * 420) + '"'); s += "</g>" + GG(470, 190, 1, PF("M-70 -80 H78 L58 86 H-50 Z", "#f0a48e", 3.8) + P_("M60 -40 C130 -50 130 50 52 44", INK, 20) + P_("M60 -40 C130 -50 130 50 52 44", "#f0a48e", 12) + E(4, -80, 74, 13, "#a9d6e6", 3.4) + P_("M-46 -40 L-34 60", "#fbd3c6", 8), -72 + 3 * Math.sin(t * 4)); }
  else s += GG(500, 225, 1, shamB(0, 0, .95, -112)) + [0, 1].map(function (j) { var q = wrap(t * 1.2 + j / 2, 0, 1); return GG(342, lerp(268, 340, q), .32, warnDrop("#9fd3c4")); }).join("");
  return s + tag("شامبو أطفال", 195, 200, w > 0 ? 0 : nk(u, 20, "بشامبو"), "#3c8247", 38) + tag("اشطفيه كويس", 430, 960, w > 0 ? nk(u, 20, "كويس") : 0, BLUE, 40);
});
// 21: بلاش
shot(21, camMove([320, 540, 1.0], [320, 540, 1.05]), function (u, d, t) {
  head0(.2); var a = nk(u, 21, "الصابون"), b = nk(u, 21, "وشامبو"), sh = 5 * Math.sin(t * 24), s = bg("#f3c8b8") + facB(320, 790, 1.35, t, { m: "worry", ly: -6 });
  s += pbub(170 + (a > 1.4 && a < 2.6 ? sh : 0), 330, a, soapB(0, 0, 1.25)) + noX(170, 325, 122, a - .9) + pbub(470 + (b > 1.4 && b < 2.6 ? sh : 0), 330, b, shamB(0, 0, 1.12, 0, 1)) + noX(470, 320, 140, b - .9);
  return s;
});
// 22: شعر على الفرشة، وبيطلع تاني
shot(22, camMove([320, 540, 1.04], [320, 540, 1.0]), function (u, d, t) {
  var g = cue(22, "هيطلعوا") - .2, k = ease((u - g) / .4), hl = lerp(.7, 2.1, ease((u - g - .2) / 1.1)), s = bg(k > .5 ? "#cfe0b8" : "#f3dcc0"); 
  s += op(1 - k, brushB(250, 540, 1.6, -10, { hairs: ease(nk(u, 22, "شعر")) }) + crust(290, 730, 190, 50, 27, 16, 1) + P_("M140 720 q60 -46 130 6 q50 40 130 -10 M200 780 q80 36 180 -14", BHAIR, 5) + tag("شوية شعر", 330, 260, nk(u, 22, "شعر"), "#8a5a34", 44));
  if (k > 0) s += op(k, topH(320, 580, 1.42, t, { k: 0, hairL: hl }) + sparkle(320, 560, t, k, 7, 190) + tag("هيطلعوا تاني", 320, 215, (k - .4) * 2, "#3c8247", 46));
  return s;
});
// 23: أوعي بضوافرك
shot(23, camMove([320, 540, 1.0], [320, 570, 1.16]), function (u, d, t) {
  var a = nk(u, 23, "تقشريها"), w = nk(u, 23, "تجرحي"), g = nk(u, 23, "ويتلوث"), sc = a > 0 && w < 1 ? 16 * Math.sin(t * 13) : 0, s = bg("#f3c8b8") + topH(320, 590, 1.4, t, { k: w > 0 ? .62 : .95, red: ease(w) * .8 });
  if (w > 0) s += op(ease(w), P_("M250 560 q50 26 90 70 M285 540 q50 26 84 66 M322 530 q44 20 70 56", "#a3201a", 15) + P_("M250 560 q50 26 90 70 M285 540 q50 26 84 66 M322 530 q44 20 70 56", "#e8412f", 9));
  if (g > 0) s += [[230, 500], [410, 520], [300, 690], [420, 680]].map(function (p, i) { return pbub(p[0], p[1], g - i * .3, germ(0, 0, .8, t, i)); }).join("");
  s += pinchH(338 + sc, 556 + sc * .6 - 60 * ease(w - .5), .98, -30) + (w <= 0 ? noX(320, 590, 190, a - .8) : "");
  return s + tag("أوعي!", 160, 220, nk(u, 23, "أوعي"), RED, 52);
});
// 24: كرري الخطوات
shot(24, camMove([320, 560, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var r = cue(24, "كرري"), k = lerp(.55, .06, ease((u - r) / (d - r - .4))), i, s = bg("#cfe0e8") + topH(320, 580, lerp(1.35, .92, ease((u - r + .5) / .5)), t, { k: u < r ? .55 : k, oil: .4 }), an = u > r ? (u - r) * 70 : 0, IC = [oilB(0, 12, .52), brushB(-26, 34, .4, -10), shamB(0, 12, .52)], AN = [-90, 30, 150];
  if (u > r - .2) { for (i = 0; i < 3; i++) { var A = (AN[i] + 34) * Math.PI / 180, B = (AN[i] + 86) * Math.PI / 180, R_ = 238, M_ = (A + B) / 2, p = clamp((u - r) / .5 - i * .2); s += op(p, P_("M" + f(320 + R_ * Math.cos(A)) + " " + f(580 + R_ * Math.sin(A)) + " Q" + f(320 + R_ * 1.1 * Math.cos(M_)) + " " + f(580 + R_ * 1.1 * Math.sin(M_)) + " " + f(320 + R_ * Math.cos(B)) + " " + f(580 + R_ * Math.sin(B)), ORANGE, 13)) + (p > .9 ? GG(320 + R_ * Math.cos(B), 580 + R_ * Math.sin(B), 1, PF("M-20 -20 L18 0 L-20 20 Z", ORANGE, 2.6), (B * 57.3) + 90) : ""); }
    IC.forEach(function (c, i) { var a = AN[i] * Math.PI / 180, z = 1 + .1 * Math.max(0, Math.sin(t * 3 - i * 2.1)); s += pbub(320 + 212 * Math.cos(a), 580 + 250 * Math.sin(a), (u - r + .2 - i * .18) / .3, G(0, 0, z, disc(84, "#f8f2e4", c))); }); }
  return s + tag("طبيعي", 320, 200, u > r - .3 ? 0 : nk(u, 24, "طبيعي"), "#3c8247", 50) + tag("بالراحة", 320, 930, nk(u, 24, "بالراحة"), BLUE, 42);
});
// 25: الهرمونات بتقل والقشرة بتروح
shot(25, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var h = 1 - ease((u - .5) / 2.0), c = cue(25, "والقشرة"), k = 1 - ease((u - c) / 2.2), n = Math.floor(clamp((u - c) / (d - c - .4)) * 3.99) + 1, i; head0(k, 0, lerp(1, 2, 1 - k));
  var s = xpaper("#cfe0b8") + '<circle cx="320" cy="560" r="420" fill="url(#glowW)"/>' + facB(320, 610, 1.75, t, { m: k < .4 ? "happy" : "calm", tilt: 2.5 * Math.sin(t * 2) });
  for (i = 0; i < 16; i++) { var p = i / 16 < h; if (p) s += hormD(320 + 268 * Math.cos(i * .3927 + t * .3), 560 + 300 * Math.sin(i * .3927 + t * .3), 15); }
  return s + tag("الهرمونات بتقل", 320, 175, u > c ? 0 : nk(u, 25, "الهرمونات"), HORM, 40) + pbub(130, 240, (u - c) / .3, G(0, 0, 1, calPage(0, 0, ar(n), 1) + T("شهر", 0, -48, 28, "#fff", 900))) + tag("بتروح لوحدها", 430, 215, nk(u, 25, "بتروح"), "#3c8247", 38);
});
// 26: علامات الدكتور
shot(26, camMove([320, 540, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var a = nk(u, 26, "ورم"), b = nk(u, 26, "نزف"), c = nk(u, 26, "وصلت"), e = ease((u - cue(26, "وريه") + .1) / .4), s = bg("#f3c8b8"); head0(1);
  s += pbub(172, 320, a, disc(132, "#f8f2e4", topH(0, 6, .58, t, { k: .5, red: .95, rk: .8 }) + E(0, 6, 40, 34, "#e8604c", 3))) + tag("ورم", 172, 480, a - .4, RED, 38);
  s += pbub(470, 320, b, disc(132, "#f8f2e4", topH(0, 6, .58, t, { k: .6, red: .4 }) + [0, 1, 2].map(function (i) { return GG(-30 + i * 32, 0 + (i % 2) * 34 + 6 * wrap(t + i / 3, 0, 1), .36, warnDrop("#c9241c")); }).join(""))) + tag("نزيف", 470, 480, b - .4, RED, 38);
  s += pbub(320, 725, c, disc(170, "#f8f2e4", GG(0, 26, 1.0, faceF(t, { m: "worry", spread: 1 })))) + tag("وصلت لوشه", 320, 925, c - .4, RED, 38);
  if (e > 0) { var S2 = floorBg(t, "#c3d8d6") + R(-300, -300, 1240, 1200, "#d5e6e4", 0) + line(-300, 900, 940, 900, INK, 3) + R(420, 200, 150, 180, "#f8f2e4", 3, 6) + R(483, 230, 24, 120, RED, 0) + R(435, 278, 120, 24, RED, 0) + R(275, 800, 360, 40, "#f8f2e4", 3.4, 8) + R(295, 840, 320, 190, "#8fb3b0", 3.4, 6), D = doctor(128, 700, t, { h1: [350, 575], h2: [362, 516], mood: "calm", tilt: 6 }); s += op(e, S2 + D.back + topB(455, 622, .94, t, { m: "calm" }) + D.front + tag("وريه للدكتور", 330, 165, e, BLUE, 42)); }
  return s;
});
// 27: ذكرى
shot(27, camMove([320, 540, 1.0], [320, 530, 1.05]), function (u, d, t) {
  var m = nk(u, 27, "ذكرى"), k = 1 - ease((u - cue(27, "بكرة")) / .6), i, s = rom(t); head0(k, 0, 1.8);
  s += momF(210 + 4 * Math.sin(t * 1.4), 300, .47, t, { sm: 1, gx: .1, gy: .6, hold: babyIn(t, "happy") });
  for (i = 0; i < 4; i++) { var q = wrap(t * .4 + i / 4, 0, 1); s += op((1 - q) * (1 - k), heart(420 + 26 * Math.sin(i * 2 + t), 300 - q * 150, .7, "#e0605a")); }
  head0(1); return s + pbub(500, 610, m, GG(0, 0, 1, R(-118, -142, 236, 284, INK, 0, 6, ' opacity=".3" transform="translate(8 9)"') + R(-118, -142, 236, 284, WOOD, 4, 6) + R(-98, -122, 196, 200, "#cfe0e8", 3) + clipD("M-98 -122 H98 V78 H-98 Z", facB(0, 0, .66, t, { m: "happy" })) + T("أول شهوري", 0, 118, 31, INK, 900), 4 + 2 * Math.sin(t * 2)));
});
// 28: المتابعة
shot(28, camMove([320, 540, 1.0], [320, 530, 1.05]), function (u, d, t) {
  var lk = cue(28, "لايك") - .15, tap = cue(28, "وتابعنا") + .15, pr = u > tap, s = paper() + pageCard(t, pr, pop((u - .05) / .35)), hp = ease((u - tap + .6) / .5) - ease((u - tap - .3) / .6), hx = lerp(620, 470, hp), hy = lerp(900, 670, hp) + (Math.abs(u - tap) < .1 ? 8 : 0);
  if (hp > .01) s += hand(hx, hy, 1.1, -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap) / .3), 6, 170);
  s += likeIcon(130, 890, (u - lk) / .3, t);
  for (var i = 0; i < 3; i++) { var q = wrap(t * .7 + i / 3, 0, 1); s += op(ease((u - lk) / .3) * (1 - q), heart(130 + (i - 1) * 40, 830 - q * 120, .5, "#e0424b")); }
  return s;
});
