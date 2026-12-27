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
    if (o.beard) g += '<path d="M-1.5 8.5 C2 12.5 8 13.6 12.6 9.6 L13.4 6.2 C11 9.6 6 10.6 2.2 8.4 C1 9 -0.4 8.8 -1.5 8.5 Z" fill="' + HAIRC + '" opacity=".9"/>' + '<path d="M10.6 5.3 q1.8 -1.1 3 0.2" stroke="' + HAIRC + '" stroke-width="1.6" fill="none" stroke-linecap="round"/>';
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
  else if (!nw) g += '<path d="M' + f(at(9, 4)[0]) + ' ' + f(at(9, 4)[1]) + ' l' + f(fw[0] * 10 + ax[0] * 6) + ' ' + f(fw[1] * 10 + ax[1] * 6) + '" stroke="#3a2a20" stroke-width="3" stroke-linecap="round"/>';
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
var NIGHTW = "#3b4660", NIGHTF = "#5a5048", BEDC = "#8c6a4a", SHEETC = "#e9e4d6", BLANK = "#7e9cc4", BLANKD = "#5f7ea6", PILLOW = "#f4efe0";
var MUSR = "#c4524a", NERVE = "#f2c14e", FUR = "#7a5230", FURD = "#5c3c22", FACE = "#c9a07a", LEAF = "#6f8f4a", LEAFD = "#55733a", BARK = "#7a5a3a";
var BEDY = 640, SX = 340, SS = 2.8;   // سطح المرتبة، ومكان ومقاس النايم (الحوض)

POSE.SITUP = { tr: -130, th1: 0, sh1: 0, th2: -3, sh2: 2, ua1: 70, fa1: 40, ua2: 100, fa2: 60, hd: -20 };
POSE.FLAIL = { tr: -110, th1: 40, sh1: 120, th2: 70, sh2: 30, ua1: -60, fa1: -120, ua2: -150, fa2: -100, hd: 10 };
POSE.SLIP = { tr: -110, th1: 50, sh1: 80, th2: 140, sh2: 120, ua1: -40, fa1: -90, ua2: -140, fa2: -170, hd: 20 };

// ══ أوضة نوم بالليل: شباك بقمر، وسرير، وساعة ══
function bedroom(t, o) {
  o = o || {}; var s = paper() + R(-600, -600, 1840, 1300 + BEDY, NIGHTW, 0) + '<rect x="-600" y="-600" width="1840" height="' + (1300 + BEDY) + '" fill="url(#hatchW)" opacity=".12"/>';
  s += R(-600, FY, 1840, 700, NIGHTF, 0) + '<rect x="-600" y="' + FY + '" width="1840" height="700" fill="url(#hatch)" opacity=".5"/>' + line(-600, FY, 1240, FY, INK, 3);
  // شباك وقمر ونجوم
  s += R(380, 170, 200, 240, "#1f2740", 3, 6);
  for (var i = 0; i < 9; i++) { var tw = 0.4 + 0.6 * Math.abs(Math.sin(t * 1.3 + i * 1.7)); s += op(tw, circle(395 + hash(i) * 170, 185 + hash(i + 9) * 200, 2.4, "#fff8d8", false, 0)); }
  s += circle(520, 230, 30, "#f6e7a8", false, 2) + circle(532, 222, 26, "#1f2740", false, 0);
  s += line(480, 170, 480, 410, INK, 4) + line(380, 290, 580, 290, INK, 4);
  s += shape("M370 160 C380 260 360 360 372 430 L340 430 C330 330 346 240 340 160 Z", "#b5838a", true, 2.4) + shape("M590 160 C580 260 600 360 588 430 L620 430 C630 330 614 240 620 160 Z", "#b5838a", true, 2.4);
  // ساعة صغيرة على الحيطة
  if (o.clock !== 0) s += wallClock(200, 260, 44, t, 0.6);
  // السرير
  s += R(40, BEDY - 150, 34, 330, BEDC, 2.6, 6) + '<rect x="40" y="' + (BEDY - 150) + '" width="34" height="330" fill="url(#hatch)" opacity=".5"/>';
  s += R(60, BEDY, 560, 50, SHEETC, 2.6, 10) + R(60, BEDY + 50, 560, 70, BEDC, 2.6, 4) + '<rect x="60" y="' + (BEDY + 50) + '" width="560" height="70" fill="url(#hatch)" opacity=".5"/>';
  s += R(70, BEDY + 120, 22, 60, BEDC, 2.2, 3) + R(588, BEDY + 120, 22, 60, BEDC, 2.2, 3);
  s += E(120, BEDY - 8, 62, 22, PILLOW, 2.4);
  return s;
}
function blanket(t, k) {
  var b = Math.sin(t * 1.2) * 3, x0 = SX - 40;
  return shape("M" + x0 + " " + f(BEDY - 46 + b) + " C" + (x0 + 80) + " " + f(BEDY - 60 + b) + " " + (x0 + 200) + " " + f(BEDY - 44) + " 612 " + f(BEDY - 40) + " L630 " + (BEDY + 60) + " L" + (x0 - 20) + " " + (BEDY + 60) + " Z", BLANK, true, 2.6)
    + '<path d="M' + (x0 + 30) + ' ' + (BEDY - 40) + ' q40 30 20 90 M' + (x0 + 160) + ' ' + (BEDY - 44) + ' q30 30 10 90" stroke="' + BLANKD + '" stroke-width="2.4" fill="none"/>';
}
// النايم على السرير: o.up (0..1 بيقوم مخضوض)، o.eyes، o.jx (نطة لفوق)، o.blank
function sleeper(t, o) {
  o = o || {}; var up = o.up || 0, br = Math.sin(t * 1.6) * 1.2;
  var P = lerpPose(POSE.LIE, POSE.SITUP, up), y = BEDY - 13 * SS - (o.jx || 0) + br * (1 - up);
  var s = person(SX, y, SS, P, { eyes: o.eyes || 0, mouth: o.mouth || 0 });
  if (o.blank !== 0) s += blanket(t);
  if (!o.eyes && up < 0.2) s += zzz(150, BEDY - 110, t, 1, "#cfe0ff");
  return s;
}
// نقطة من جسم النايم (local → world)
function SP(p) { return [SX + p[0] * SS, BEDY - 13 * SS + p[1] * SS]; }

// ══ الجسم بالأشعة نايم على السرير (راسه على المخدة، وشه لفوق) — إحداثيات بالنسبة لسطح المرتبة BEDY ══
// o: xr (0..1)، relax (0..1 العضلات بتهدى واحدة واحدة)، hr (سرعة القلب)، br (سرعة النفس)، bs (جذع المخ منوّر)، zap (0..1)، flash، jx (نطة)
var XB = "#1c2833", XL = "#9fd0e6";
var XP = { brain: [104, -50], bs: [128, -30], heart: [222, -58], lung1: [200, -62], lung2: [236, -60] };
function bodyX(t, o) {
  o = o || {}; var xr = clamp(o.xr == null ? 1 : o.xr), rl = o.relax || 0, g = "";
  if (xr <= 0) return "";
  var sil = function (fill, st) {
    var q = "";
    q += tube([[392, -28], [500, -30]], 46, fill) + tube([[500, -28], [598, -22]], 32, fill);                       // رجل
    q += shape("M592 -10 C590 -40 598 -66 612 -70 C622 -70 624 -50 620 -10 Z", fill, false, 2.4);                 // رجل (القدم لفوق)
    q += shape("M158 -6 C148 -40 154 -82 186 -88 C240 -98 290 -84 322 -78 C352 -74 376 -66 398 -58 L404 -6 Z", fill, false, 2.6);   // الجسم
    q += tube([[138, -40], [166, -40]], 28, fill);                                                                // رقبة
    q += circle(108, -46, 36, fill, false, 2.6) + shape("M96 -80 C100 -96 112 -100 116 -84 Z", fill, false, 2);   // راس ومناخير
    q += tube([[182, -46], [268, -34], [346, -32]], 20, fill) + circle(352, -32, 11, fill, false, 2);            // دراع على جنبه
    return q;
  };
  g += '<g opacity="' + f(xr) + '">' + sil(XB).split('stroke="' + INK + '"').join('stroke="' + XL + '"') + '<g opacity=".25">' + sil("url(#hatchW)") + '</g>';
  // عضلات: فخد، سمانة، ضهر، بطن، دراع، كتف، رقبة
  var MS = [[[446, -30], 46, 17], [[548, -26], 40, 12], [[270, -16], 70, 9], [[300, -64], 36, 10], [[226, -40], 34, 8], [[306, -33], 30, 7], [[150, -40], 12, 9]];
  MS.forEach(function (q, i) { var rr = clamp(rl * 8 - i), col = rr > 0.5 ? "#ead2cc" : MUSR; g += op(1 - rr * 0.5, E(q[0][0], q[0][1], q[1], q[2], col, 1.6) + (rr < 0.5 ? '<path d="M' + (q[0][0] - q[1] * 0.7) + ' ' + q[0][1] + ' h' + f(q[1] * 1.4) + '" stroke="#f2a59b" stroke-width="2"/>' : "")); });
  // رئتين بتتنفس، وقلب بينبض
  var bp = 1 + 0.12 * Math.sin(t * (o.br || 2.4)), hp = 1 + 0.28 * Math.max(0, Math.sin(t * (o.hr || 7)));
  g += E(XP.lung1[0], XP.lung1[1], 26 * bp, 15 * bp, "#9fc6d6", 1.8) + E(XP.lung2[0], XP.lung2[1], 22 * bp, 14 * bp, "#9fc6d6", 1.8);
  g += heart(XP.heart[0], XP.heart[1] + 4, 0.62 * hp, "#d8504a");
  // المخ وجذع المخ والحبل الشوكي والأعصاب
  g += E(XP.brain[0], XP.brain[1], 26, 22, BRAIN, 1.8) + '<path d="M92 -58 q10 -6 20 0 M96 -44 q10 -6 18 2" stroke="' + BRAIND + '" stroke-width="2" fill="none"/>';
  if (o.bs) g += '<circle cx="' + XP.bs[0] + '" cy="' + XP.bs[1] + '" r="' + f(20 + 2 * Math.sin(t * 8)) + '" fill="url(#glowO)"/>';
  g += '<path d="M120 -36 L134 -24" stroke="' + (o.bs ? "#ffb347" : BRAIND) + '" stroke-width="7" stroke-linecap="round"/>';
  var CORD = [[134, -24], [200, -14], [300, -12], [390, -16]], LEG = [[390, -16], [500, -24], [596, -20]], ARM = [[160, -20], [230, -36], [340, -32]];
  [CORD, LEG, ARM].forEach(function (P) { g += '<path d="' + smooth(P) + '" stroke="' + NERVE + '" stroke-width="2.4" fill="none" opacity=".9"/>'; });
  if (o.zap) [CORD.concat(LEG.slice(1)), [[134, -24], [160, -20]].concat(ARM.slice(1))].forEach(function (P, w) { for (var i = 0; i < 5; i++) { var p = ((t * 1.3 + i / 5 + w * 0.1) % 1) * clamp(o.zap * 1.5), q = along(P, p); g += '<circle cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" r="14" fill="url(#glowO)"/>' + circle(q[0], q[1], 4, "#fff3b0", false, 1); } });
  if (o.flash) g += op(o.flash * 0.7, sil("#ffe27a"));
  g += '</g>';
  return G(0, BEDY - (o.jx || 0), 1, g);
}
function XW(p) { return [p[0], BEDY + p[1]]; }
// أوضة متغمّقة شوية عشان الأشعة تبان
function dim(k) { return '<rect x="-600" y="-600" width="1840" height="2300" fill="#10141c" opacity="' + f(0.45 * k) + '"/>'; }

// ══ رسومات «شعر المناخير»: وش من الجنب prof()، نفق المناخير tunnel()، قطاع الراس sec()، المخاط والأهداب epi()، قطاع الجلد skinS()، الوش من قدام manF() ══
var HK = "#2a211d", HKL = "#51423a", TEE = "#6b8a5a", TEED = "#4f6a42", MUC = "#d8d98a", MUCD = "#b3b45a", TILEB = "#cfe0dc", MUCO = "#e39a90", MUCOD = "#c9746a", AIRL = "#fdf3e2", BONEC = "#f3e7c8", NOSEH = "#5a3a28";
function glowDefs() { return '<defs><radialGradient id="gR"><stop offset="0" stop-color="#ff2a1a" stop-opacity=".95"/><stop offset=".5" stop-color="#ff3b28" stop-opacity=".5"/><stop offset="1" stop-color="#ff3b28" stop-opacity="0"/></radialGradient><radialGradient id="gB"><stop offset="0" stop-color="#4aa3e8" stop-opacity=".9"/><stop offset=".5" stop-color="#5fb0ee" stop-opacity=".45"/><stop offset="1" stop-color="#5fb0ee" stop-opacity="0"/></radialGradient><radialGradient id="hole"><stop offset="0" stop-color="#2a0d10"/><stop offset=".62" stop-color="#4a171b"/><stop offset="1" stop-color="#8a3f42"/></radialGradient></defs>'; }
function glowC(x, y, r, id, k) { return k <= 0 ? "" : '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="url(#' + id + ')" opacity="' + f(clamp(k)) + '"/>'; }
function bgCol(c) { return '<rect x="-900" y="-900" width="2440" height="2900" fill="' + c + '"/>'; }
function tiles(t, c) { var s = glowDefs() + bgCol(c || TILEB), i; for (i = -8; i < 18; i++) s += line(i * 92, -900, i * 92, 2000, "#a9c6c0", 3) + line(-900, i * 92 + 30, 1540, i * 92 + 30, "#a9c6c0", 3); for (i = 0; i < 7; i++) s += P_("M" + (30 + i * 184) + " " + (60 + (i * 276) % 900) + " l26 -26 M" + (44 + i * 184) + " " + (66 + (i * 276) % 900) + " l16 -16", "#f4fbf9", 5); return s + '<rect x="-900" y="-900" width="2440" height="2900" fill="url(#hatch)" opacity=".25"/>'; }
function noX(x, y, r, k) { return pbub(x, y, k, '<circle r="' + r + '" fill="none" stroke="' + INK + '" stroke-width="22"/>' + line(-r * 0.7, -r * 0.7, r * 0.7, r * 0.7, INK, 22) + '<circle r="' + r + '" fill="none" stroke="' + RED_ + '" stroke-width="15"/>' + line(-r * 0.7, -r * 0.7, r * 0.7, r * 0.7, RED_, 15)); }
var RED_ = "#d8392e";
// ── الجسيمات ──
function dustP(x, y, s, r, i) { var a = [], n = 7, j; for (j = 0; j < n; j++) { var A = j / n * 6.283, q = 20 + 9 * hash((i || 0) * 7 + j); a.push(f(Math.cos(A) * q) + " " + f(Math.sin(A) * q)); } return G(x, y, s, shape("M" + a.join(" L") + " Z", "#a8957c", true, 2.6) + E(-6, -6, 5, 4, "#c9b9a2", 0) + E(7, 5, 3.4, 3, "#7f6f5a", 0), r); }
function pollen(x, y, s, r) { var d = "", j; for (j = 0; j < 24; j++) { var A = j / 24 * 6.283, q = j % 2 ? 19 : 27; d += (j ? " L" : "M") + f(Math.cos(A) * q) + " " + f(Math.sin(A) * q); } return G(x, y, s, shape(d + " Z", "#f0b429", false, 2.6) + circle(0, 0, 13, "#f7d06a", false, 1.6) + circle(-4, -4, 3.4, "#fff4cf", false, 0), r); }
function germ(x, y, s, r, dead) { var c = dead ? "#a9b19c" : "#6aa84a"; return G(x, y, s, P_("M-26 0 q-10 -7 -18 0 q-8 7 -16 0", INK, 2.6) + R(-26, -13, 52, 26, c, 2.8, 13) + E(-8, -5, 11, 3, "#fff", 0, ' opacity=".5"') + (dead ? P_("M-12 -4 l8 8 M-4 -4 l-8 8 M6 -4 l8 8 M14 -4 l-8 8", INK, 2.4) : circle(-8, 2, 2.6, "#33591f", false, 0) + circle(4, -4, 2.6, "#33591f", false, 0) + circle(13, 3, 2.6, "#33591f", false, 0)), r); }
function smokeP(x, y, s, r) { return G(x, y, s, circle(-11, 4, 13, "#8b8a88", false, 2.2) + circle(11, 5, 12, "#8b8a88", false, 2.2) + circle(0, -8, 15, "#9d9c99", false, 2.2) + circle(0, 4, 13, "#9d9c99", false, 0), r); }
function part(i, x, y, s, r) { return [dustP, pollen, germ, smokeP][i % 4](x, y, s, r, i % 4 === 0 ? i : 0); }
// ── أدوات ──
function tweezB(x, y, s, rot, open) {   // الطرف عند (0,0) والجسم على +x
  var a = open || 0, arm = function (z, c, c2) { return shape("M0 " + f(z * a) + " L46 " + f(z * (a + 13)) + " C150 " + f(z * 46) + " 210 " + f(z * 44) + " 560 " + f(z * 10) + " L560 " + f(-z * 4) + " C230 " + f(z * 22) + " 150 " + f(z * 24) + " 0 " + f(z * (a - 3) + z) + " Z", c, false, 3.4) + P_("M70 " + f(z * (a + 15)) + " C150 " + f(z * 38) + " 220 " + f(z * 36) + " 400 " + f(z * 20), c2, 5); };
  return G(x, y, s, arm(-1, "#8f99a6", "#c9d2da") + arm(1, "#aab4c0", "#eef3f6"), rot);
}
function hairB(x, y, L, bend, rot, s) {   // شعرة منتوفة: ممسوكة من فوق (0,0) وبصيلتها تحت
  return G(x, y, s || 1, P_("M0 0 C" + f(bend) + " " + f(L * 0.3) + " " + f(bend * 1.2) + " " + f(L * 0.65) + " " + f(bend * 0.6) + " " + L, INK, 11) + P_("M0 0 C" + f(bend) + " " + f(L * 0.3) + " " + f(bend * 1.2) + " " + f(L * 0.65) + " " + f(bend * 0.6) + " " + L, NOSEH, 6) + E(bend * 0.55, L + 16, 13, 22, "#fbf3e4", 3) + E(bend * 0.52, L + 32, 8, 7, "#d8392e", 2.4), rot);
}
function scis(x, y, s, rot, op_) {   // مقص طرفه مدوّر، الطرف على اليسار
  var b = function (z) { return '<g transform="rotate(' + f(z * op_ * 15) + ')">' + shape("M6 " + f(-z * 10) + " L-178 " + f(-z * 9) + " A11 11 0 0 " + (z > 0 ? 0 : 1) + " -178 " + f(z * 9) + " L20 " + f(z * 8) + " Z", z > 0 ? "#dfe6ea" : "#b7c1c9", false, 3) + shape("M0 " + f(-z * 9) + " L120 " + f(z * 24) + " L112 " + f(z * 42) + " L-6 " + f(z * 10) + " Z", z > 0 ? "#dfe6ea" : "#b7c1c9", false, 3) + '<ellipse cx="164" cy="' + f(z * 48) + '" rx="54" ry="34" fill="none" stroke="' + INK + '" stroke-width="22"/><ellipse cx="164" cy="' + f(z * 48) + '" rx="54" ry="34" fill="none" stroke="' + ORANGE + '" stroke-width="15"/></g>'; };
  return G(x, y, s, b(-1) + b(1) + circle(0, 0, 9, "#8f99a6", false, 2.6), rot);
}
function trimmer(x, y, s, rot, t) { var v = Math.sin(t * 70) * 1.6; return G(x + v, y, s, R(-6, -17, 60, 34, "#c3ccd3", 3, 8) + [0, 1, 2, 3].map(function (i) { return line(4 + i * 10, -13, 4 + i * 10, 13, INK, 3); }).join("") + shape("M54 -26 C90 -44 300 -44 330 -30 Q346 0 330 30 C300 44 90 44 54 26 Z", "#3f5570", true, 3.2) + R(130, -13, 60, 26, "#7ea04a", 2.6, 13) + circle(176, 0, 10, "#f8f2e4", false, 2), rot); }
// ══ رسومات «حشرة جوه الودن»: صرصار من فوق/الجنب، الودن من بره earOut()، قطاع الودن earSec()، الطبلة من قدام drumF()، الوش faceF() ══
var BUG = "#b8743a", BUGD = "#7c4620", BUGL = "#dca469", WAX = "#dfa437", WAXL = "#f6d480", WAXD = "#a8701c", CAN = "#e59a8c", CAND = "#c26a5e", CART = "#a9cbe0", OIL = "#f0c13c", SKD = "#dd9f7c";
function hatchAll(o) { return '<rect x="-900" y="-900" width="2440" height="2900" fill="url(#hatch)" opacity="' + (o || .25) + '"/>'; }
function leg2(a, b, c, w) { var d = "M" + a.map(f).join(" ") + " L" + b.map(f).join(" ") + " L" + c.map(f).join(" "); return P_(d, INK, w + 3.4) + P_(d, BUGD, w); }
// ── صرصار من الجنب: رجليه عند y=0، راسه ناحية +x، طوله ~150 ──
function bugS(x, y, s, t, o) {
  o = o || {}; var v = o.v == null ? 7 : o.v, g = "", i, st = o.stuck || 0;
  [[-26, -12], [6, -11], [40, -12]].forEach(function (q, k) { var p = Math.sin(t * v + k * 2.1 + 3) * 9; g += leg2([q[0] + 6, q[1]], [q[0] + 10 + p * 0.5 + (k - 1) * 14, -25], [q[0] + 14 + p + (k - 1) * 24, 0], 3.4); });
  if (o.fl) for (i = 0; i < 2; i++) { var a = -34 - 26 * i + 24 * Math.sin(t * 55 + i); g += '<g transform="translate(26 -34) rotate(' + f(-a) + ')" opacity="' + f(o.fl * 0.85) + '">' + shape("M0 0 C-30 -34 -100 -38 -124 -10 C-110 12 -40 14 0 0 Z", "#ecd3a6", false, 2.4) + P_("M-4 -2 C-40 -14 -80 -18 -112 -10 M-10 0 C-44 -2 -80 0 -108 0", "#a8794a", 2) + '</g>'; }
  g += P_("M-72 -16 l-18 -9 M-72 -13 l-19 2", INK, 3.4);
  g += shape("M-78 -14 C-62 -36 8 -44 42 -36 C54 -30 54 -14 44 -9 C8 -2 -52 -3 -78 -14 Z", "#8f5427", false, 3) + P_("M-60 -11 q3 5 2 7 M-40 -8 q3 4 2 6 M-20 -6 q3 3 2 5 M0 -5 q3 3 2 5", INK, 2);
  g += shape("M-88 -18 C-64 -40 6 -48 42 -37 C40 -26 20 -18 -10 -15 C-40 -12 -70 -12 -88 -18 Z", BUG, true, 3) + P_("M-74 -20 C-40 -32 0 -36 34 -32 M-60 -18 C-30 -24 0 -26 26 -25", BUGL, 2.4);
  g += shape("M26 -38 C40 -47 62 -40 66 -24 C66 -13 50 -8 36 -11 C28 -18 25 -28 26 -38 Z", BUGL, false, 3) + P_("M36 -38 C42 -30 42 -22 40 -14 M52 -38 C57 -30 58 -22 54 -13", "#3b2210", 4.6);
  g += E(68, -17, 11, 13, BUG, 3) + circle(72, -21, 4.2, "#1a1210", false, 1) + circle(73.4, -22.6, 1.4, "#fff", false, 0) + P_("M70 -5 q4 6 9 5", INK, 2.6);
  var w = Math.sin(t * 5) * 10, w2 = Math.sin(t * 4.2 + 1) * 10; g += P_("M74 -28 C92 " + f(-50 + w * 0.4) + " 116 " + f(-54 + w) + " 134 " + f(-42 + w), INK, 3) + P_("M77 -24 C98 " + f(-34 + w2 * 0.4) + " 122 " + f(-30 + w2) + " 138 " + f(-16 + w2), INK, 3);
  [[-34, -9], [-2, -8], [34, -10]].forEach(function (q, k) { var p = Math.sin(t * v + k * 2.1) * (st ? 4 : 10), n = k - 1, kn = [q[0] + n * 18 + p * 0.5 - 4, -24 - (k === 0 ? 2 : 0)], ft = [q[0] + n * 30 + p - 2, 0]; g += leg2(q, kn, ft, 5); g += P_("M" + f((kn[0] + ft[0]) / 2) + " " + f((kn[1] + ft[1]) / 2) + " l-6 1 M" + f(kn[0] * 0.3 + ft[0] * 0.7) + " " + f(kn[1] * 0.3 + ft[1] * 0.7) + " l-6 1", INK, 2); if (st) g += '<path d="M' + f(ft[0] - 13) + ' 5 Q' + f(ft[0] - 3) + ' ' + f(-22 * st) + ' ' + f(ft[0]) + ' ' + f(-20 * st) + ' Q' + f(ft[0] + 3) + ' ' + f(-22 * st) + ' ' + f(ft[0] + 13) + ' 5 Z" fill="' + WAX + '" stroke="' + WAXD + '" stroke-width="2"/>'; });
  return G(x, y, s, g, o.rot);
}
// ── صرصار من فوق: الراس ناحية +x ──
function bugT(x, y, s, rot, t, o) {
  o = o || {}; var g = "", v = o.v == null ? 16 : o.v, k;
  [-1, 1].forEach(function (z) { for (k = 0; k < 3; k++) { var p = Math.sin(t * v + k * 2.1 + (z > 0 ? 3.1 : 0)) * 9, n = k - 1, bx = 8 + n * 20; g += leg2([bx, z * 14], [bx + n * 16 + p * 0.5 + 4, z * 38], [bx + n * 34 + p - 4, z * (62 - Math.abs(n) * 6)], 4.4); } var w = Math.sin(t * 6 + z) * 9; g += P_("M66 " + z * 7 + " C88 " + f(z * 14 + w * 0.3) + " 112 " + f(z * 34 + w) + " 138 " + f(z * 30 + w), INK, 3); g += P_("M-74 " + z * 8 + " l-16 " + z * 9, INK, 4); });
  g += shape("M-82 0 C-80 -24 -20 -34 28 -26 C36 -14 36 14 28 26 C-20 34 -80 24 -82 0 Z", BUG, true, 3) + P_("M28 0 C-10 -4 -50 6 -80 2", INK, 2.6) + P_("M20 -16 C-14 -22 -44 -18 -66 -9 M20 14 C-14 20 -44 18 -64 10", BUGL, 2.4);
  g += E(62, 0, 14, 13, BUG, 3) + circle(66, -9, 4, "#1a1210", false, 0) + circle(66, 9, 4, "#1a1210", false, 0);
  g += shape("M22 -24 C44 -32 62 -16 60 0 C62 16 44 32 22 24 C16 10 16 -10 22 -24 Z", BUGL, false, 3) + P_("M28 -9 C36 -12 44 -11 52 -8 M28 9 C36 12 44 11 52 8", "#3b2210", 6);
  return G(x, y, s, g, rot);
}
function flyT(x, y, s, rot) { return G(x, y, s, P_("M-10 -12 l-14 -20 M4 -14 l2 -22 M14 -10 l16 -16 M-10 12 l-14 20 M4 14 l2 22 M14 10 l16 16", INK, 3.4) + E(-14, 0, 24, 15, "#4a5560", 2.8) + E(12, 0, 15, 14, "#6b7782", 2.8) + E(30, 0, 10, 13, "#b5402f", 2.6) + '<path d="M10 -6 C-10 -30 -50 -30 -54 -14 C-40 -4 -10 -2 10 -6 Z M10 6 C-10 30 -50 30 -54 14 C-40 4 -10 2 10 6 Z" fill="#dfeaf0" fill-opacity=".8" stroke="' + INK + '" stroke-width="2.2"/>', rot); }
function beetT(x, y, s, rot) { return G(x, y, s, P_("M-14 -20 l-10 -18 M4 -22 l0 -20 M18 -16 l12 -14 M-14 20 l-10 18 M4 22 l0 20 M18 16 l12 14 M40 -4 l14 -10 M40 4 l14 10", INK, 3.4) + E(34, 0, 12, 14, "#2f3b30", 2.8) + E(-4, 0, 34, 25, "#4e6b46", 3) + line(-38, 0, 28, 0, INK, 2.8) + E(-6, -13, 16, 4, "#8fae80", 0), rot); }

// ══ الودن من بره (الراس من الجنب، الوش ناحية الشمال). مركز الودن (0,0) والفتحة عند HX,HY ══
var HX = -34, HY = 34, EARP = "M-70 -44 C-104 -150 -66 -246 34 -250 C136 -250 172 -150 148 -48 C132 24 88 66 70 128 C54 186 14 222 -30 208 C-70 194 -76 142 -74 96 Z";
// o: over (اللي جوه التجويف ورا الزنمة)، hole توهج، blood، pus، red
function earOut(x, y, s, t, o) {
  o = o || {}; var g = "";
  g += shape("M-1200 -1100 H380 C420 -700 380 -420 300 -300 C286 -100 270 60 220 190 C200 300 220 420 250 520 C300 640 420 720 700 800 L700 1700 L-1200 1700 Z", SKINB, false, 3.6);
  g += '<path d="M250 520 C300 640 420 720 700 800 L700 1500 L300 1500 C250 1100 190 800 150 560 C130 440 150 330 206 226 C200 300 220 420 250 520 Z" fill="' + SKD + '" opacity=".5"/>' + P_("M-1000 760 C-500 700 -200 560 -90 330", "#b9775a", 5) + '<path d="M-1000 760 C-500 700 -200 560 -90 330 C-60 560 -40 900 -60 1500 L-1000 1500 Z" fill="' + SKD + '" opacity=".45"/>';
  // الشعر
  var H = "M-1200 -1200 H700 C560 -700 470 -420 400 -200 C360 -40 330 90 268 210 C240 250 214 250 206 226 C200 150 214 40 190 -60 C214 -200 160 -300 40 -306 C-60 -306 -116 -230 -112 -110 C-108 -60 -104 0 -112 60 L-138 54 C-150 -30 -160 -120 -190 -190 C-260 -260 -400 -300 -520 -300 L-1200 -420 Z";
  g += shape(H, "#5a3b26", true, 3.6) + clipD(H, P_("M-420 -420 C-250 -420 -150 -380 -100 -330 M-380 -560 C-200 -560 -40 -470 40 -360 M-260 -700 C-60 -680 130 -560 200 -400 M-60 -800 C120 -740 260 -560 280 -340 M160 -800 C300 -660 360 -460 330 -220 M300 -300 C310 -140 280 20 240 160 M250 -260 C260 -120 240 40 220 150", "#80583a", 7) + P_("M-300 -470 C-140 -460 0 -400 70 -340 M60 -700 C220 -600 310 -440 306 -250 M270 -100 C264 0 246 90 226 190", "#3d2616", 6));
  // الصوان
  g += '<path d="' + EARP + '" fill="#8a5a42" opacity=".35" transform="translate(12 12)"/>' + shape(EARP, SKINB, false, 4);
  g += clipD(EARP, '<path d="M-60 -60 C-84 -150 -50 -214 32 -216 C112 -216 138 -140 116 -52 C100 10 62 48 44 104 C30 60 60 0 72 -50 C86 -120 60 -166 16 -160 C-30 -154 -40 -100 -30 -60 Z" fill="' + SKD + '"/><path d="M-70 60 C-60 100 -40 130 0 130 C40 120 52 90 60 70 L80 110 L30 230 L-90 220 Z" fill="#f6cfb2" opacity=".7"/>');
  g += P_("M-58 -46 C-86 -146 -50 -216 32 -218 C116 -218 140 -138 116 -50 C102 2 72 36 56 80", "#9c5f45", 5) + P_("M-20 -124 C10 -150 52 -134 50 -84 C48 -40 34 -10 30 20 M46 -112 C64 -124 78 -112 80 -92", "#b9775a", 5);
  // التجويف
  var CO = "M-52 -30 C-10 -66 40 -40 36 6 C34 50 20 84 -14 92 C-50 98 -66 70 -64 34 Z"; g += shape(CO, "#cf8a6a", true, 3) + clipD(CO, E(HX, HY, 40, 46, "#a85c4a", 0, ' opacity=".7"') + E(HX, HY, 27, 34, "#4a171b", 3) + E(HX - 4, HY + 2, 15, 22, "#1f080a", 0));
  if (o.pus) { var q = o.pus; g += P_("M-30 62 C-26 90 -10 100 -4 " + f(110 + 90 * q), INK, 19) + P_("M-30 62 C-26 90 -10 100 -4 " + f(110 + 90 * q), "#e6dc8e", 14); }
  if (o.blood) { var b = o.blood; g += P_("M-40 62 C-44 100 -34 130 -36 " + f(130 + 130 * b), INK, 18) + P_("M-40 62 C-44 100 -34 130 -36 " + f(130 + 130 * b), "#c9281f", 13) + dropS(-36, 160 + 130 * b, 0.6, "#c9281f"); }
  g += o.over || "";
  g += shape("M-78 -20 C-62 -16 -44 8 -46 30 C-48 54 -58 62 -80 66 Z", SKINB, false, 3.2) + '<rect x="-94" y="-18" width="18" height="84" fill="' + SKINB + '"/>' + P_("M-60 4 q8 14 6 30", SKD, 5);
  if (o.red) g += glowC(HX, HY, 130 + 8 * Math.sin(t * 6), "gR", o.red);
  return G(x, y, s, g, o.rot);
}
// صرصار داخل الفتحة: كل اللي عدّى الفتحة بيختفي
function bugIn(px, py, rot, s, t) { return clipD("M" + (HX - 2) + " -400 H600 V500 H" + (HX - 2) + " V72 C" + (HX - 26) + " 62 " + (HX - 26) + " 6 " + (HX - 2) + " -2 Z", bugT(px, py, s, rot, t)); }

// ══ قطاع الودن: القناة من x=150 (الفتحة) لـ x=500 (الطبلة) ══
function cc(p) { return [lerp(150, 498, p), 575 + 20 * Math.sin(p * 5.2 + 0.4)]; }
function hh(p) { return 80 - 26 * Math.exp(-Math.pow((p - 0.58) / 0.2, 2)) - 6 * p + 26 * Math.pow(clamp(1 - p * 5), 2); }
function flr(p) { return cc(p)[1] + hh(p); }
function rf(p) { return cc(p)[1] - hh(p); }
function edge(fn, a, b, dy) { var r = [], i, n = 24; for (i = 0; i <= n; i++) { var p = lerp(a, b, i / n); r.push([cc(p)[0], fn(p) + (dy || 0)]); } return r; }
var DTL = -14;  // ميل الطبلة
function canD(a, b) { return poly(edge(rf, a, b)) + " " + poly(edge(flr, b, a)).replace("M", "L") + " Z"; }
function onFloor(p, s, t, o) { o = o || {}; var a = Math.atan2(flr(p + 0.12) - flr(p - 0.12), 0.24 * 348) * 57.3, y = (flr(p + 0.12) + flr(p - 0.12)) / 2; return bugS(cc(p)[0], y - 1 + (o.dy || 0), s, t, Object.assign({}, o, { rot: a + (o.rot || 0) })); }
function lump(x, y, r, i) { var d = "", j, n = 9; for (j = 0; j < n; j++) { var A = j / n * 6.283, q = r * (0.86 + 0.26 * hash(i * 9 + j)); d += (j ? " L" : "M") + f(x + Math.cos(A) * q) + " " + f(y + Math.sin(A) * q * 0.8); } return '<path d="' + d + ' Z" fill="' + WAX + '" stroke="' + WAXD + '" stroke-width="3" stroke-linejoin="round"/>' + E(x - r * 0.25, y - r * 0.3, r * 0.34, r * 0.16, WAXL, 0); }
function drumS(t, o) {   // الطبلة من الجنب
  o = o || {}; var v = (o.vib || 0) * Math.sin(t * 60) * 7, x = 498, y0 = rf(1) - 6, y1 = flr(1) + 6, sk = 22, m = (y0 + y1) / 2;
  var d = "M" + (x + sk) + " " + f(y0) + " Q" + f(x + 24 + v) + " " + f(m) + " " + (x - sk) + " " + f(y1), S = P_(d, INK, 15) + P_(d, o.red ? mix("#dfd9ec", "#e4574a", o.red) : "#d9d3ea", 9.5) + P_("M" + (x + sk - 3) + " " + f(y0 + 12) + " Q" + f(x + 18 + v) + " " + f(m - 14) + " " + f(x + 6 + v * .7) + " " + f(m + 10), "#fff", 2.6);
  if (o.hole) S += P_("M" + f(x + 4 + v) + " " + f(m + 16) + " L" + f(x - 6 + v) + " " + f(m + 16 + 24 * o.hole), CAND, 13) + P_("M" + f(x + 4) + " " + f(m + 14) + " l-14 -8 M" + f(x - 6) + " " + f(m + 18 + 24 * o.hole) + " l-15 4", RED_, 5);
  return S;
}
// o: bug (HTML جوه القناة)، wax 0..1، push (كومة الشمع عند p)، red، drum{}, oil 0..1، dark، over، noear
function earSec(t, o) {
  o = o || {}; var S = "", i, L_ = 0;
  // أنسجة الراس
  var TIS = "M168 -900 L168 300 C160 360 176 420 160 " + f(rf(0) - 4) + " L160 " + f(flr(0) + 4) + " C176 760 190 820 230 900 C270 1000 280 1200 280 1900 L1540 1900 L1540 -900 Z";
  S += shape(TIS, "#f3cdb0", true, 4);
  S += shape("M196 -900 L196 330 C190 400 196 440 206 " + f(rf(0.16) - 26) + " L330 " + f(rf(0.5) - 26) + " C330 400 300 300 300 -900 Z", "#f3d27c", false, 3);
  for (i = 0; i < 70; i++) { var fx = 214 + (i % 4) * 26 + (i % 8 > 3 ? 12 : 0), fy = 40 + Math.floor(i / 4) * 27; if (fy < 440) S += circle(fx, fy, 13 + 4 * hash(i), "#fae7ad", false, 1.8); }
  S += shape("M300 -900 L300 300 C300 380 316 420 340 440 C362 420 366 340 366 -900 Z", "#cf5a50", true, 3) + P_("M322 -400 V390 M344 -400 V380", "#eb8f84", 5);
  // العضم
  var B1 = "M372 -900 C372 200 380 330 350 450 L344 " + f(rf(0.52) - 20) + " L" + f(530) + " " + f(rf(1) - 22) + " C560 470 600 450 640 440 L1540 380 L1540 -900 L470 -900 C470 100 480 250 560 300 C500 300 430 260 420 -900 Z";
  var B2 = "M330 " + f(flr(0.52) + 22) + " L490 " + f(flr(1) + 22) + " C520 720 560 760 640 780 L700 960 C600 940 480 900 400 860 C350 830 320 760 330 " + f(flr(0.52) + 22) + " Z", B0 = "M350 440 C400 400 480 380 560 370 L1540 330 L1540 460 L640 470 C600 470 560 480 530 " + f(rf(1) - 20) + " L340 " + f(rf(0.52) - 20) + " Z";
  S += shape("M376 -900 C376 200 384 330 350 440 C400 400 480 380 560 370 L1540 330 L1540 -900 Z", "#efc2b8", true, 3) + P_("M430 340 q30 -50 80 -20 q40 24 70 -14 M420 250 q40 -50 90 -14 q40 26 80 -20 M430 150 q40 -40 84 -8 q40 24 84 -14", "#c5877b", 5);
  S += shape(B0, "#f3e7c8", false, 3.4) + shape(B2, "#f3e7c8", false, 3.4);
  for (i = 0; i < 46; i++) { var bx = 366 + 340 * hash(i * 7 + 2), by = 400 + (bx - 372) * -0.06 + 66 * hash(i * 3 + 1); if (by < rf(clamp((bx - 150) / 348)) - 32 && bx < 720) S += E(bx, by, 7 + 5 * hash(i), 5 + 3 * hash(i + 4), "#d9bd8b", 1.6); var cx_ = 350 + 250 * hash(i * 5 + 3), cy_ = 680 + 190 * hash(i * 11 + 6); if (cy_ > flr(1) + 40 + Math.max(0, (cx_ - 500) * .8) && cy_ < 740 + (cx_ - 350) * 0.7) S += E(cx_, cy_, 7 + 5 * hash(i + 9), 5 + 3 * hash(i), "#d9bd8b", 1.6); }
  // دهن تحت وغضروف
  S += shape("M190 " + f(flr(0.12) + 26) + " L318 " + f(flr(0.5) + 26) + " C310 780 330 830 370 860 C330 910 270 890 236 850 C206 800 186 740 190 " + f(flr(0.12) + 26) + " Z", "#f3d27c", false, 3); for (i = 0; i < 24; i++) { var gx = 216 + (i % 4) * 28 + (i % 8 > 3 ? 12 : 0), gy = flr(0.12) + 48 + Math.floor(i / 4) * 27; if (gy < 850) S += circle(gx, gy, 12 + 4 * hash(i + 3), "#fae7ad", false, 1.8); }
  [[rf, -1], [flr, 1]].forEach(function (q) { [[0.06, 0.2], [0.25, 0.42]].forEach(function (z) { var P = edge(q[0], z[0], z[1], q[1] * 25); S += P_(smooth(P), INK, 21) + P_(smooth(P), CART, 15) + P_(smooth(P.map(function (r) { return [r[0], r[1] - 3]; })), "#d9ebf4", 4); }); });
  // الأذن الوسطى والداخلية
  S += shape("M514 " + f(rf(1) - 14) + " C560 470 610 480 616 530 C622 580 600 620 590 660 C600 740 660 800 760 880 L740 920 C640 850 560 760 540 700 C520 690 490 680 480 " + f(flr(1) + 12) + " Z", "#b9544c", true, 3.2);
  S += P_("M650 500 C610 440 640 390 690 410 C730 430 720 490 672 510 M660 500 C690 430 760 420 770 470 C776 520 720 540 680 520 M650 510 C600 470 590 430 620 414", INK, 21) + P_("M650 500 C610 440 640 390 690 410 C730 430 720 490 672 510 M660 500 C690 430 760 420 770 470 C776 520 720 540 680 520 M650 510 C600 470 590 430 620 414", "#c3b1e0", 15);
  S += circle(680, 580, 62, "#d9cbee", true, 3.2) + P_("M626 570 C640 530 720 530 728 580 C730 626 660 636 654 594 C654 566 700 560 702 586 C700 604 680 606 678 592", "#7d68a8", 6) + P_("M740 570 C790 560 840 570 900 590", INK, 27) + P_("M740 570 C790 560 840 570 900 590", "#f0cf62", 21);
  var vb = (o.drum && o.drum.vib || 0) * Math.sin(t * 60) * 4; S += G(vb, 0, 1, P_("M516 588 L544 514 L566 510 M556 512 L580 560 L600 566", INK, 17) + P_("M516 588 L544 514 L566 510 M556 512 L580 560 L600 566", "#f8f2e0", 11) + circle(550, 510, 13, "#f8f2e0", false, 3) + E(608, 568, 7, 17, "#f8f2e0", 3));
  // الصوان
  if (!o.noear) { var PN = "M166 330 C160 236 60 200 6 270 C-46 340 -40 470 0 580 C24 650 24 740 56 800 C84 850 146 842 166 790 L168 " + f(flr(0) - 2) + " L152 " + f(rf(0)) + " Z"; S += shape(PN, SKINB, false, 4) + clipD(PN, '<path d="M150 330 C130 270 70 250 36 296 C0 350 10 460 40 560 C56 620 60 690 96 740 C116 770 140 790 176 792 L176 330 Z" fill="' + SKD + '"/><path d="M160 430 C110 420 74 470 74 560 C74 640 100 690 170 690 Z" fill="#c97f66"/><ellipse cx="164" cy="' + f(cc(0)[1]) + '" rx="58" ry="' + f(hh(0) + 4) + '" fill="' + CAND + '" opacity=".75"/><ellipse cx="164" cy="' + f(cc(0)[1] + 4) + '" rx="40" ry="' + f(hh(0) - 8) + '" fill="' + CAN + '"/>') + P_("M150 340 C130 272 72 250 36 296 C0 350 12 460 42 560 M150 420 C110 380 70 400 62 450 C56 500 60 540 74 580 M96 700 C80 660 72 620 74 580", "#9c5f45", 5) + P_("M60 770 q20 26 56 18", "#b9775a", 4); }
  // القناة
  var CD = canD(0.0, 1.06); S += '<path d="' + CD + '" fill="' + CAN + '"/>' + clipD(CD, '<path d="' + poly(edge(rf, -0.1, 1.1)) + " " + poly(edge(rf, 1.1, -0.1, 44)).replace("M", "L") + ' Z" fill="' + CAND + '" opacity=".75"/><path d="' + poly(edge(flr, -0.1, 1.1, -26)) + " " + poly(edge(flr, 1.1, -0.1, 4)).replace("M", "L") + ' Z" fill="#f4b9a9" opacity=".8"/>');
  var rd = o.red || 0; [rf, flr].forEach(function (fn) { var P = smooth(edge(fn, 0.0, 1.04)); S += P_(P, INK, 17) + P_(P, mix("#f6cdb0", "#e2463a", rd), 12); });
  if (rd) { var rp = o.redP == null ? 0.65 : o.redP; S += clipD(canD(-0.1, 1.1), glowC(cc(rp)[0], flr(rp), 120 + 10 * Math.sin(t * 7), "gR", rd)) + glowC(cc(rp)[0], flr(rp) + 10, 90, "gR", rd * 0.6); }
  // شعيرات عند الباب وشمع
  for (i = 0; i < 9; i++) { var hp = 0.03 + i * 0.036, w = Math.sin(t * 2 + i) * 2; S += P_("M" + f(cc(hp)[0]) + " " + f(rf(hp) + 6) + " q-6 10 " + f(-4 + w) + " 22", "#5a3a28", 3) + (i % 2 ? P_("M" + f(cc(hp)[0]) + " " + f(flr(hp) - 6) + " q-6 -9 " + f(-4 + w) + " -18", "#5a3a28", 3) : ""); }
  var wx = o.wax == null ? 0.35 : o.wax; for (i = 0; i < 15; i++) { var wp = 0.12 + i * 0.023, up = i % 2; if (o.push != null && !up && wp > 0.2) continue; S += lump(cc(wp)[0], up ? rf(wp) + 5 : flr(wp) - 5, (9 + 11 * hash(i + 2)) * (0.5 + wx), i); }
  S += drumS(t, o.drum);
  if (o.oil) S += clipD(canD(-0.05, 1.02), '<path d="' + canD(1.05 - 1.12 * o.oil, 1.06) + '" fill="' + OIL + '" opacity=".62"/>' + (function () { var q = 1.05 - 1.12 * o.oil, X = cc(q)[0]; return P_("M" + f(X + 3 * Math.sin(t * 4)) + " " + f(rf(q)) + " Q" + f(X + 8 * Math.sin(t * 5)) + " " + f(cc(q)[1]) + " " + f(X - 3 * Math.sin(t * 4)) + " " + f(flr(q)), "#fff0b0", 7); })() + [0, 1, 2, 3, 4, 5].map(function (j) { var q = wrap(t * 0.4 + j / 6, 0, 1), P = lerp(0.98, 1.05 - 1.12 * o.oil, q); return P > 0.99 ? "" : circle(cc(P)[0], cc(P)[1] + (hash(j) - 0.5) * hh(P) * 1.3, 5 + 5 * hash(j + 5), "#fff3c0", false, 1.6); }).join(""));
  S += o.bug || "";
  if (o.push != null) { var pp = o.push; for (i = 0; i < 22; i++) { var A = i * 2.4, Q = Math.sqrt(i / 22); S += lump(cc(pp)[0] + Math.cos(A) * Q * 40, cc(pp)[1] + Math.sin(A) * Q * hh(pp) * 0.86, 20 + 7 * hash(i + 3), i + 30); } }
  return S + (o.over || "");
}
function secBg() { return glowDefs() + bgCol("#dbe8e6") + hatchAll(.2); }
// عود قطن: الطرف عند (0,0) والعود ناحية -x
function swab(x, y, s, rot) { return G(x, y, s, R(-620, -8, 580, 16, "#6fa7d6", 3, 7) + R(-600, -4, 540, 4, "#b8d8ef", 0, 2) + shape("M-86 -12 C-70 -30 -20 -32 -4 -16 C8 -4 8 6 -4 16 C-20 32 -70 30 -86 12 Z", "#fdfcf6", true, 3.4) + P_("M-66 -12 q22 -8 44 0 M-60 6 q22 8 44 0 M-40 -2 q14 -4 28 0", "#cfcabb", 3), rot); }
// ══ الطبلة من قدام: نظرة المنظار ══  o: scratch, hole, leg, red
function drumF(x, y, r, t, o) {
  o = o || {}; var g = '<circle r="' + r + '" fill="#c9746a" stroke="' + INK + '" stroke-width="5"/>', i, q = r * 0.8;
  for (i = 0; i < 3; i++) g += '<circle r="' + f(r * (0.96 - i * 0.05)) + '" fill="none" stroke="#a95349" stroke-width="3" opacity=".6"/>';
  g += E(0, 0, q, q * 0.95, mix("#e6dfef", "#eb8a7c", o.red || 0), 4) + E(-q * 0.2, -q * 0.2, q * 0.6, q * 0.5, "#f7f3fb", 0, ' opacity=".6"') + '<ellipse rx="' + f(q * 0.94) + '" ry="' + f(q * 0.89) + '" fill="url(#hatch)" opacity=".6"/>';
  g += P_("M" + f(-q * 0.24) + " " + f(-q * 0.72) + " L" + f(q * 0.0) + " " + f(q * 0.06), INK, r * 0.12) + P_("M" + f(-q * 0.24) + " " + f(-q * 0.72) + " L" + f(q * 0.0) + " " + f(q * 0.06), "#efe2c4", r * 0.08);
  g += '<path d="M' + f(q * 0.05) + ' ' + f(q * 0.14) + ' L' + f(q * 0.56) + ' ' + f(q * 0.5) + ' L' + f(q * 0.36) + ' ' + f(q * 0.7) + ' Z" fill="#fff" opacity="' + f(0.7 + 0.2 * Math.sin(t * 3)) + '"/>';
  if (o.scratch) { var k = clamp(o.scratch); g += [0, 1, 2].map(function (j) { var X = -q * 0.62 + j * 26, Y = -q * 0.1 + j * 6; return P_("M" + f(X) + " " + f(Y) + " L" + f(X + 50 * k) + " " + f(Y + 100 * k), RED_, 8); }).join(""); }
  if (o.hole) g += glowC(q * 0.42, -q * 0.28, 70, "gR", o.hole) + G(q * 0.42, -q * 0.28, clamp(o.hole), shape("M-32 -8 L-12 -30 L14 -24 L34 -4 L22 24 L-6 32 L-28 16 Z", "#3a0f12", false, 5) + P_("M-32 -8 l-18 -6 M14 -24 l10 -18 M22 24 l14 14", RED_, 5));
  return G(x, y, 1, g + (o.over || ""));
}
// ══ الوش من قدام ══  who: man | doc.  o: eyes shut|open|wide|squint, mouth, tilt, sweat
var FC = { man: { hair: "#5a3b26", hl: "#80583a", top: "#d98a4a", topd: "#a9622b" }, doc: { hair: "#2b2523", hl: "#54483f", top: "#f7f5ee", topd: "#cfcabb" } };
function faceF(x, y, s, t, o) {
  o = o || {}; var w = o.who || "man", C = FC[w], g = "", h = "", md = o.mouth || "calm", ey = o.eyes || "open", bl = ey === "open" && wrap(t, 0, 3.3) < 0.12, z;
  if (!o.headOnly) {
    g += shape("M-60 180 C-120 236 -290 250 -330 410 L-350 1000 L350 1000 L330 410 C290 250 120 236 60 180 Z", C.top, true, 3.6);
    if (w === "doc") g += shape("M-70 200 L0 420 L70 200 C40 260 -40 260 -70 200 Z", "#6fa3b8", true, 3) + shape("M-78 192 L-150 250 L-60 440 L0 560 L0 420 Z", "#fff", false, 3.2) + shape("M78 192 L150 250 L60 440 L0 560 L0 420 Z", "#fff", false, 3.2) + line(0, 560, 0, 1000, INK, 3.4) + P_("M-110 236 C-130 420 -60 470 -70 560 M110 236 C130 400 90 430 96 500", INK, 13) + P_("M-110 236 C-130 420 -60 470 -70 560 M110 236 C130 400 90 430 96 500", "#4b6a86", 8) + circle(-70, 580, 24, "#c3ccd2", true, 3.4);
    else g += P_("M-90 220 C-50 300 50 300 90 220", INK, 15) + P_("M-90 220 C-50 300 50 300 90 220", C.topd, 10) + P_("M-210 420 C-200 560 -210 700 -200 900 M210 420 C200 560 210 700 200 900", C.topd, 5);
    g += shape("M-62 140 L-68 226 C-46 280 46 280 68 226 L62 140 Z", SKINB, false, 3.2) + '<path d="M-62 160 C-30 220 40 220 62 170 L66 214 C30 246 -40 246 -66 214 Z" fill="' + SKD + '" opacity=".8"/>';
  }
  for (z = -1; z < 2; z += 2) h += shape("M" + z * 138 + " -44 C" + z * 178 + " -76 " + z * 196 + " -20 " + z * 176 + " 26 C" + z * 166 + " 56 " + z * 144 + " 52 " + z * 138 + " 32 Z", SKINB, false, 3.4) + P_("M" + z * 150 + " -34 C" + z * 172 + " -46 " + z * 176 + " -10 " + z * 160 + " 20", "#b9775a", 4) + E(z * 150, 6, 7, 10, "#7a3a32", 0);
  h += shape("M0 -206 C100 -206 148 -130 146 -30 C144 60 122 124 76 168 C50 194 24 204 0 204 C-24 204 -50 194 -76 168 C-122 124 -144 60 -146 -30 C-148 -130 -100 -206 0 -206 Z", SKINB, false, 3.6) + '<path d="M146 -30 C144 60 122 124 76 168 C50 194 24 204 0 204 C70 170 108 90 112 -30 Z" fill="' + SKD + '" opacity=".5"/>';
  if (w === "man") { h += shape("M-150 -20 C-176 -150 -120 -262 10 -262 C130 -262 178 -150 150 -20 C140 -60 136 -96 118 -122 C70 -100 -20 -110 -70 -150 C-90 -120 -130 -100 -134 -66 C-140 -50 -146 -36 -150 -20 Z", C.hair, true, 3.6) + P_("M-70 -150 C-50 -210 10 -236 70 -226 M-60 -146 C0 -190 80 -190 122 -150 M-120 -110 C-120 -170 -100 -206 -60 -230", C.hl, 6) + '<path d="M-110 120 C-60 60 60 60 110 120 C90 170 50 200 0 202 C-50 200 -90 170 -110 120 Z" fill="#5a3b26" opacity=".13"/>'; }
  else { h += shape("M-150 -16 C-180 -170 -100 -258 0 -258 C100 -258 180 -170 150 -16 C138 -60 130 -110 90 -150 C30 -176 -30 -176 -90 -150 C-130 -110 -138 -60 -150 -16 Z", C.hair, true, 3.6) + P_("M-120 -130 C-90 -210 -30 -236 30 -232 M-60 -166 C-10 -200 60 -200 110 -140", C.hl, 6) + P_("M-146 -196 C-60 -240 60 -240 146 -196", INK, 17) + P_("M-146 -196 C-60 -240 60 -240 146 -196", "#c3ccd2", 11) + circle(0, -222, 36, "#dfe9ee", true, 3.6) + circle(0, -222, 9, INK, false, 0); }
  for (z = -1; z < 2; z += 2) {
    var X = z * 56, by = ey === "wide" ? -92 : ey === "squint" ? -56 : -78; h += P_("M" + (X - 32) + " " + f(by + (ey === "squint" ? (z < 0 ? -6 : 14) : 4)) + " Q" + X + " " + f(by - 14) + " " + (X + 32) + " " + f(by + (ey === "squint" ? (z < 0 ? 14 : -6) : 4)), C.hair, 13);
    if (ey === "shut" || bl) h += P_("M" + (X - 28) + " -26 Q" + X + " -8 " + (X + 28) + " -26", INK, 6) + P_("M" + (X - 14) + " -15 l-3 9 M" + X + " -12 v9 M" + (X + 14) + " -15 l3 9", INK, 3);
    else if (ey === "squint") h += P_("M" + (X - z * -26) + " -40 L" + (X - z * 22) + " -26 L" + (X - z * -26) + " -12", INK, 7);
    else { var R_ = ey === "wide" ? 27 : 19, lx = o.look || 0; h += E(X, -26, 29, R_, "#fff", 4) + circle(X + lx, -26, ey === "wide" ? 10 : 14, "#5d3b22", false, 2.4) + circle(X + lx, -26, ey === "wide" ? 5 : 7, "#140d0a", false, 0) + circle(X + lx + 4, -31, 3.4, "#fff", false, 0) + P_("M" + (X - 29) + " -28 Q" + X + " " + (-30 - R_ * 1.2) + " " + (X + 29) + " -28", INK, 5); }
  }
  if (w === "doc") h += R(-94, -58, 74, 62, "#dcebf2", 5, 20, ' fill-opacity=".25"') + R(20, -58, 74, 62, "#dcebf2", 5, 20, ' fill-opacity=".25"') + P_("M-20 -34 Q0 -44 20 -34", INK, 5);
  h += P_("M-6 -14 C-14 20 -26 40 -18 50 C-8 58 10 58 20 48", "#9c5f45", 5);
  h += md === "smile" ? P_("M-46 100 Q0 142 46 100", INK, 6) + P_("M-16 134 q16 6 32 0", "#c98a6a", 4) : md === "o" ? E(0, 118, 26, 32 + 3 * Math.sin(t * 9), "#6a1f22", 4.4) + E(0, 136, 15, 9, "#d9736c", 0) : md === "pain" ? shape("M-46 104 Q0 84 46 104 Q44 138 0 136 Q-44 138 -46 104 Z", "#fff", false, 4.6) + P_("M-44 118 H44 M-22 98 V134 M0 94 V136 M22 98 V134", INK, 3) : md === "sleep" ? E(0, 112, 14, 9 + 4 * Math.sin(t * 2), "#6a1f22", 4) : P_("M-34 110 Q0 122 34 110", INK, 6);
  if (o.sweat) h += dropS(-120, -80 + 14 * Math.sin(t * 3), 0.6, "#bfe0ef") + dropS(112, -118 + 14 * Math.sin(t * 3 + 1), 0.5, "#bfe0ef");
  h += o.over || "";
  return G(x, y, s, g + '<g transform="rotate(' + f(o.tilt || 0) + ' 0 170)">' + h + '</g>', o.rot);
}
// كف إيد على الودن (صوابع لفوق)
function palmE(x, y, s, rot, sl) { return G(x, y, s, shape("M-46 60 L-60 420 L70 420 L52 60 Z", sl || "#d98a4a", true, 3.6) + shape("M-46 70 C-58 20 -56 -20 -52 -80 C-50 -100 -26 -100 -26 -80 L-24 -20 L-20 -112 C-18 -134 8 -134 8 -110 L8 -20 L14 -104 C16 -124 40 -122 38 -100 L36 -10 L44 -66 C48 -84 68 -80 66 -60 C64 0 64 40 52 76 Z", SKINB, false, 3.6) + P_("M-24 -20 V10 M8 -20 V10 M36 -10 V16", "#b9775a", 4), rot); }
function bolt(x, y, s, rot) { return G(x, y, s, shape("M-8 -46 L22 -46 L6 -10 L28 -10 L-18 52 L-4 6 L-26 6 Z", "#f2c14e", false, 4), rot); }
function oilB(x, y, s, rot) { return G(x, y, s, shape("M-12 0 L-22 -64 L22 -64 L12 0 Z", "#f8f2e4", true, 3.4) + R(-46, -104, 92, 44, "#e98a9a", 3.4, 8) + shape("M-46 -104 C-92 -124 -98 -160 -98 -190 L-98 -330 Q-98 -356 -70 -356 H70 Q98 -356 98 -330 L98 -190 C98 -160 92 -124 46 -104 Z", "#fbeec0", false, 3.6) + '<path d="M-90 -250 H90 V-190 C90 -160 80 -130 44 -112 H-44 C-80 -130 -90 -160 -90 -190 Z" fill="' + OIL + '" opacity=".8"/>' + R(-66, -300, 132, 104, "#fff", 2.6, 10) + '' + T("زيت", 0, -258, 32, INK, 900) + T("أطفال", 0, -218, 32, INK, 900), rot); }
function waves(x, y, t, n, col, r0, a0, a1, k) { var s = "", i; for (i = 0; i < n; i++) { var p = wrap(t * 0.9 + i / n, 0, 1), r = r0 + p * r0 * 1.9; s += op((k == null ? 1 : k) * (1 - p), '<path d="M' + f(x + Math.cos(a0) * r) + ' ' + f(y + Math.sin(a0) * r) + ' A' + f(r) + ' ' + f(r) + ' 0 0 1 ' + f(x + Math.cos(a1) * r) + ' ' + f(y + Math.sin(a1) * r) + '" fill="none" stroke="' + col + '" stroke-width="8" stroke-linecap="round"/>'); } return s; }
// ══ المشاهد ══
// 0: زي أول مشهد في المرجع (برسمنا): الصرصار يمشي على الودن، يدخل الفتحة، والصورة تدوب للقطاع
shot(0, function (u, d) { var k = ease((u - 1.5) / 0.6); return u < 1.75 ? [lerp(330, 312, u / 1.75), 550, lerp(0.98, 1.3, ease(u / 1.75))] : [lerp(300, 360, clamp((u - 1.75) / (d - 1.75))), 560, 1.05]; }, function (u, d, t) {
  var a = "", b = "", f1 = ease((u - 1.55) / 0.4);
  if (f1 < 1) { var k = clamp(u / 1.45), P = along([[130, 50], [70, 34], [10, 30], [-60, 36], [-130, 38]], k); a = glowDefs() + bgCol("#d9d3c6") + R(420, 700, 700, 900, "#b9c4c2", 0, 60) + hatchAll(.2) + earOut(330, 540, 1.08, t, { over: bugIn(P[0], P[1], 184 + 5 * Math.sin(t * 9), 0.62, t) }); }
  if (f1 > 0) { var p = lerp(0.12, 0.62, clamp((u - 1.55) / (d - 1.55))); b = secBg() + earSec(t, { bug: onFloor(p, 0.95, t, { v: 20 }) }); }
  return a + (f1 > 0 ? op(f1, b) : "");
});
// 1: نايم ويصحى مفزوع
function bedTop(t, o) { o = o || {}; var S = glowDefs() + bgCol(o.sheet || "#8fa6bd") + hatchAll(.3), i; for (i = 0; i < 7; i++) S += P_("M" + (-200 + i * 170) + " 1300 q30 -300 -20 -700", "#7b93ab", 5); return S + shape("M20 270 C120 230 520 230 620 270 C690 330 690 720 620 780 C520 820 120 820 20 780 C-50 720 -50 330 20 270 Z", "#f3efe4", true, 4) + P_("M60 330 q50 20 80 60 M580 330 q-50 20 -80 60 M60 730 q50 -20 70 -60 M580 730 q-40 -10 -70 -60", "#cfc8b6", 5); }
function blk(y) { return shape("M-300 " + y + " C-100 " + (y - 34) + " 100 " + (y + 26) + " 320 " + (y - 6) + " C540 " + (y - 34) + " 740 " + (y + 20) + " 940 " + y + " V1900 H-300 Z", "#4f7a78", true, 4) + P_("M-300 " + (y + 40) + " C-100 " + (y + 6) + " 100 " + (y + 66) + " 320 " + (y + 34) + " C540 " + (y + 6) + " 740 " + (y + 60) + " 940 " + (y + 40), "#8db5b0", 9) + P_("M120 " + (y + 90) + " q40 120 -10 300 M480 " + (y + 90) + " q-30 140 20 300", "#3a5f5d", 5); }
function moon(k) { return '<rect x="-900" y="-900" width="2440" height="2900" fill="#16243f" opacity="' + f(0.5 * k) + '"/>'; }
shot(1, function (u, d) { var w = cue(1, "وفجأة"); var k = ease((u - w) / 0.35); return [320 + (u > w && u < w + 0.6 ? 10 * Math.sin(u * 60) : 0), 550, lerp(0.94, 1.12, k)]; }, function (u, d, t) {
  var w = cue(1, "وفجأة") + 0.1, a = u > w, k = ease((u - w) / 0.3), S = bedTop(t), n = nk(u, 1, "خربشة");
  S += faceF(320, 530, 1.2, t, { eyes: a ? "wide" : "shut", mouth: a ? "o" : "sleep", tilt: a ? 6 * Math.sin(t * 13) * clamp(1.6 - u + w) - 4 : -8, sweat: a }) + blk(830) + moon(1 - 0.75 * k);
  if (!a) S += zzz(470, 380, t, 1, "#f8f2e4"); else { S += waves(520, 540, t, 3, ORANGE, 46, -1.1, 1.1, k) + palmE(lerp(700, 536, k), lerp(900, 590, k), 1.0, -14); }
  return S + (n > 0 ? tag("زززز!", 510, 350, n, ORANGE, 46) + tag("خرررش", 130, 360, nk(u, 1, "وزنّة"), ORANGE, 38) : "");
});
// 2: علامات الاستفهام
shot(2, camMove([330, 570, 0.86], [330, 575, 1.06]), function (u, d, t) {
  var S = glowDefs() + bgCol("#d9d3c6") + hatchAll(.2) + earOut(330, 580, 1.35, t, {});
  S += glowC(330 + HX * 1.35, 580 + HY * 1.35, 0, "gB", 0) + bugT(330 + 250, 700 + 10 * Math.sin(t * 2), 0.8, 196 + 8 * Math.sin(t * 2.6), t, { v: 5 });
  return S + qMark(170, 440, nk(u, 2, "إزاي؟"), t, 1.2) + qMark(500, 400, nk(u, 2, "وليه"), t + 1, 1.0) + arrow(500, 640, 340, 632, ORANGE, 12, nk(u, 2, "إزاي؟", 0.6));
});
// 3: القطاع والمسطرة
shot(3, camMove([210, 560, 1.35], [352, 560, 0.98]), function (u, d, t) {
  var k = ease(nk(u, 3, "طوله", 0.9)), S = secBg() + earSec(t, {}), i, x1 = lerp(150, 498, k), m = nk(u, 3, "ضيق", 1.0);
  if (m > 0) S += P_(smooth(edge(function (p) { return cc(p)[1]; }, -0.05, -0.05 + 1.0 * clamp(m))), "#f8f2e4", 7, ' stroke-dasharray="16 14"');
  if (k > 0.02) { S += R(150, 800, x1 - 150, 62, "#f7dc8c", 3.6, 6); for (i = 0; i <= 25; i++) { var x = 150 + i * 13.92; if (x <= x1) S += line(x, 800, x, 800 + (i % 10 === 0 ? 34 : i % 5 === 0 ? 25 : 15), INK, 3); } S += line(150, 660, 150, 800, INK, 3, ' stroke-dasharray="8 8"') + (k > 0.95 ? line(498, 660, 498, 800, INK, 3, ' stroke-dasharray="8 8"') : ""); }
  return S + tag("٢٫٥ سم", 324, 915, nk(u, 3, "اتنين"), ORANGE, 48) + tag("قناة الودن", 330, 405, (u - 0.25) / 0.3, BLUE, 34);
});
// 4: ضلمة ودافي
shot(4, camMove([230, 570, 1.08], [300, 570, 1.38]), function (u, d, t) {
  var dk = ease(nk(u, 4, "ضلمة", 0.6)), hot = ease(nk(u, 4, "ودافي", 0.6)), i, id = "dkg" + (++CLIPN), p = lerp(-0.42, -0.02, ease((u - 1.6) / 2.2)), ov = "";
  ov += '<linearGradient id="' + id + '" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#1d0a12" stop-opacity="0"/><stop offset=".45" stop-color="#1d0a12" stop-opacity=".62"/><stop offset="1" stop-color="#1d0a12" stop-opacity=".86"/></linearGradient>' + op(dk, '<path d="' + canD(0, 1.05) + '" fill="url(#' + id + ')"/>' + drumS(t, {}));
  if (hot > 0) for (i = 0; i < 5; i++) { var x = 230 + i * 56, q = wrap(t * 0.5 + i / 5, 0, 1); ov += op(hot * Math.sin(q * 3.14), P_("M" + x + " " + f(630 - q * 50) + " q-12 -14 0 -28 t0 -28", "#ff9a4a", 7)); }
  return secBg() + earSec(t, { over: ov }) + bugS(cc(p)[0] - 14, 648, 0.92, t, { v: p > -0.04 ? 3 : 14 }) + tag("ضلمة", 260, 410, nk(u, 4, "ضلمة"), BLUE, 36) + tag("دافي", 420, 410, nk(u, 4, "ودافي"), ORANGE, 36) + tag("مخبأ مثالي!", 330, 780, nk(u, 4, "مخبأ"), OLIVE, 38);
});
// 5: بالليل، صراصير ناحية المخدة
shot(5, function (u, d) { var k = ease(u / d); return [320, lerp(660, 560, k), lerp(0.92, 1.1, k)]; }, function (u, d, t) {
  var S = bedTop(t), c = cue(5, "صراصير"), i; S += faceF(320, 500, 1.12, t, { eyes: "shut", mouth: "sleep", tilt: -12 }) + blk(800) + moon(1);
  var A = [[[-60, 960], [90, 860], [60, 720], [60, 640], [84, 580]], [[700, 980], [560, 880], [600, 760], [560, 680]], [[320, 1120], [380, 980], [300, 900], [330, 850]]];
  A.forEach(function (P, j) { var q = clamp((u - (j ? c - 0.9 + j * 0.2 : 0.4)) / (j ? 2.0 : d - 0.8)); if (q <= 0) return; var a = along(P, q), b = along(P, Math.min(1, q + 0.02)), a0 = q > 0.97 ? along(P, q - 0.03) : a, b0 = q > 0.97 ? a : b; S += E(a[0] + 6, a[1] + 14, 44, 16, "#0e1828", 0, ' opacity=".4"') + bugT(a[0], a[1], j ? 0.5 : 0.62, Math.atan2(b0[1] - a0[1], b0[0] - a0[0]) * 57.3, t, { v: q < 1 ? 20 : 3 }); });
  return S + zzz(440, 340, t, 1, "#f8f2e4") + circle(560, 290, 38, "#f7e7a8", false, 0) + circle(576, 280, 34, "#4c5f7a", false, 0);
});
// 6: ٢٤ حشرة
shot(6, camMove([320, 520, 1.12], [320, 570, 0.98]), function (u, d, t) {
  var S = tiles(t, "#d3e2df"), c0 = cue(6, "طلّعوا"), c1 = cue(6, "حشرة"), n = Math.floor(counter(u, c0, c1 + 0.2, 0, 24)), i;
  S += faceF(320, 480, 0.74, t, { who: "doc", eyes: "open", mouth: n >= 24 ? "o" : "calm", look: 7 * Math.sin(t * 1.5) });
  S += R(-200, 640, 1040, 700, "#a87a4c", 4) + R(-200, 640, 1040, 20, "#c99a68", 3);
  for (i = 0; i < 24; i++) { var x = 60 + (i % 8) * 74, y = 710 + Math.floor(i / 8) * 88, k = i < n ? 1 : 0; S += circle(x, y, 33, "#eef4f3", false, 3.4) + circle(x, y, 27, "#fff", false, 1.6); if (k) S += G(x, y, 1, i < 10 ? bugT(-2, 0, 0.27, -30 + i * 23, t + i, { v: 2 }) : i < 18 ? flyT(4, 0, 0.42, i * 40) : beetT(0, 0, 0.42, i * 50)); }
  return S + tag("جنوب أفريقيا", 320, 226, nk(u, 6, "جنوب"), BLUE, 34) + (n > 0 ? tag(ar(n) + " حشرة", 320, 975, 1, ORANGE, 48) : "");
});
// 7: المركز الأول
shot(7, camMove([320, 570, 0.98], [320, 560, 1.1]), function (u, d, t) {
  var S = glowDefs() + bgCol("#ecdcb8") + hatchAll(.25), i, k = pop((u - 0.2) / 0.35), h = [[320, 260, "#e0ae3c", "١"], [132, 170, "#b9c2c8", "٢"], [508, 120, "#c98d5a", "٣"]];
  for (i = 0; i < 12; i++) { var a = i / 12 * 6.283 + t * 0.15; S += '<path d="M320 480 L' + f(320 + Math.cos(a) * 1100) + ' ' + f(480 + Math.sin(a) * 1100) + ' L' + f(320 + Math.cos(a + 0.24) * 1100) + ' ' + f(480 + Math.sin(a + 0.24) * 1100) + ' Z" fill="#f7ecce" opacity=".8"/>'; }
  h.forEach(function (q) { S += R(q[0] - 94, 860 - q[1], 188, 700, q[2], 4, 6) + T(q[3], q[0], 860 - q[1] + 92, 82, "#fff", 900); });
  S += flyT(132, 640 + 6 * Math.sin(t * 5), 1.35, -60) + beetT(508, 692, 1.2, -90) + G(320, 596, k, bugS(0, 0, 1.75, t, { v: 5 })) + sparkle(320, 500, t, k, 7, 210);
  S += G(320 + 118, 482 + 4 * Math.sin(t * 5), 0.9 * k, shape("M-34 20 L-42 -26 L-16 -4 L0 -36 L16 -4 L42 -26 L34 20 Z", "#f2c14e", true, 4), 10);
  return S + tag("١٠ من ٢٤", 320, 330, nk(u, 7, "عشر"), ORANGE, 56);
});
// 8: بيدخل بسهولة، الرجوع ✗
shot(8, camMove([220, 570, 1.02], [330, 570, 1.22]), function (u, d, t) {
  var c = cue(8, "بس"), p = lerp(-0.1, 0.36, ease(u / c)), S = secBg() + earSec(t, { bug: onFloor(Math.max(p, -0.02), 0.95, t, { v: u < c ? 20 : 4 }) }), k = nk(u, 8, "الرجوع.");
  S += arrow(140, 445, 330, 445, OLIVE, 15, ease((u - 0.3) / 0.7)) + (u > c ? arrow(345, 770, 150, 770, ORANGE, 15, ease(nk(u, 8, "المشكلة", 0.6))) + crossMark(250, 770, 1.6, k) : "");
  return S + tag("دخول سهل", 240, 380, (u - 0.6) / 0.3, OLIVE, 34) + tag("رجوع؟", 250, 860, nk(u, 8, "المشكلة"), ORANGE, 38);
});
// 9: مش عارف يلف
shot(9, camPush(330, 575, 1.45, 1.6), function (u, d, t) {
  var c = cue(9, "وصعب"), S, r, q = Math.abs(Math.sin(u * 3.2)), dx = 0; if (u < c) { r = -38 * q; } else { r = 0; dx = -0.05 * Math.max(0, Math.sin((u - c) * 5)); }
  S = secBg() + earSec(t, { bug: onFloor(0.42 + dx, 0.98, t, { v: 22, rot: r, dy: r * 0.35 }) });
  if (u < c && q > 0.75) S += G(cc(0.6)[0] - 4, rf(0.56) + 6, (q - 0.75) * 4, star(0, 0, 32, "#f2c14e", t * 40) + star(0, 0, 15, "#fff", 0));
  if (u < c) S += P_("M270 480 C300 430 380 430 410 480", ORANGE, 9, ' stroke-dasharray="18 12"');
  return S + (u < c ? tag("مش عارف يلف", 330, 385, nk(u, 9, "تلف"), ORANGE, 30) : arrow(390, 735, 270, 735, ORANGE, 12, ease((u - c) / 0.5)) + crossMark(330, 735, 1.1, nk(u, 9, "لورا.")));
});
// 10: أعمق
shot(10, camMove([260, 570, 1.25], [430, 570, 1.55]), function (u, d, t) {
  var p = lerp(0.4, 0.62, ease(u / d)), k = ease(nk(u, 10, "لقدام", 0.6)), S = secBg() + earSec(t, { bug: onFloor(p, 0.95, t, { v: 22 }), over: "" });
  for (var i = 0; i < 3; i++) { var q = wrap(t * 0.9 + i / 3, 0, 1); S += op(k * Math.sin(q * 3.14), P_("M" + f(330 + i * 44 + q * 24) + " 425 l24 22 l-24 22", ORANGE, 12)); }
  return S + tag("أعمق!", 440, 370, nk(u, 10, "أعمق."), ORANGE, 44);
});
// 11: الشمع
shot(11, camMove([300, 570, 1.3], [270, 590, 1.85]), function (u, d, t) {
  var k = ease(nk(u, 11, "شمع", 0.6)), S = secBg(), i, ov = "";
  for (i = 0; i < 12; i++) { var q = clamp((u - cue(11, "بتمسك") + 0.4 - i * 0.12) / 0.9), wp = 0.14 + i * 0.024, y1 = i % 2 ? rf(wp) + 18 : flr(wp) - 18; if (q > 0) ov += (i % 3 ? dustP : pollen)(lerp(90 - i * 8, cc(wp)[0], ease(q)), lerp(560 + 40 * Math.sin(i), y1, q * q), 0.36, i * 40 + (q < 1 ? t * 160 : 0), i); }
  S += earSec(t, { wax: 0.35 + 0.7 * k, over: ov + glowC(cc(0.28)[0], flr(0.28) - 10, 100, "glowO", 0.4 * k) + sparkle(cc(0.28)[0], cc(0.28)[1], t, k, 5, 80), bug: onFloor(0.66, 0.95, t, { v: 3 }) });
  return S + tag("شمع الودن", 270, 430, nk(u, 11, "شمع"), OLIVE, 32) + tag("لزج", 200, 745, nk(u, 11, "لزجة"), OLIVE, 28);
});
// 12: رجليه لزقت
shot(12, camPush(262, 600, 1.7, 2.1), function (u, d, t) {
  var k = ease(nk(u, 12, "يلزق", 0.5)), m = cue(12, "وممكن"), dd = ease((u - m) / 0.6), S = secBg() + earSec(t, { wax: 1.0, bug: onFloor(0.34, 0.98, dd > 0.5 ? t * 0.12 : t, { v: lerp(20, 5, k), stuck: 0.2 + 0.8 * k, rot: 3 * Math.sin(t * 14) * k * (1 - dd), dy: 3 }), over: "" });
  for (var i = 0; i < 9; i++) S += lump(170 + i * 26, flr(0.06 + i * 0.075) + 2, 13 + 6 * hash(i), i + 60);
  return S + tag("لزقت!", 270, 475, nk(u, 12, "يلزق"), OLIVE, 30) + (dd > 0 ? op(0.3 * dd, '<rect x="-900" y="-900" width="2440" height="2900" fill="#1a2430"/>') : "");
});
// 13: سد القناة
shot(13, camMove([330, 570, 1.45], [300, 560, 0.98]), function (u, d, t) {
  var a = cue(13, "تزق"), pp = lerp(0.52, 0.76, ease((u - a) / 1.2)), bl = nk(u, 13, "وتسد"), S = secBg() + earSec(t, { push: pp, wax: 0.8, bug: onFloor(pp - 0.31, 0.95, t, { v: 20 }) }), i;
  for (i = 0; i < 4; i++) { var q = wrap(t * 0.55 + i / 4, 0, 1), x = lerp(-60, cc(pp)[0] - 62, q); if (bl > 0) S += op(Math.min(1, q * 4) * (1 - q * 0.7), P_("M" + f(x) + " 510 q26 64 0 128", BLUE, 9)); }
  S += bl > 0 ? pbub(150, 330, bl, card(-104, -52, 208, 104) + '<g transform="translate(-52 0)">' + shape("M-26 -12 H-8 L14 -32 V32 L-8 12 H-26 Z", BLUE, true, 3.4) + line(-30, -34, 26, 34, ORANGE, 9) + '</g>' + T("مكتوم", 42, 12, 32, INK, 900)) : "";
  return S + tag("مسدودة", 420, 760, nk(u, 13, "القناة،"), ORANGE, 38);
});
// 14: الطبلة
shot(14, camMove([400, 570, 1.2], [455, 590, 1.75]), function (u, d, t) {
  var S = secBg() + earSec(t, { drum: { vib: 0.25 } }), k = nk(u, 14, "سُمكه");
  S += '<ellipse cx="498" cy="' + f(cc(1)[1]) + '" rx="' + f(46 + 3 * Math.sin(t * 5)) + '" ry="106" fill="none" stroke="' + ORANGE + '" stroke-width="6" stroke-dasharray="16 11" opacity="' + f(clamp(nk(u, 14, "طبلة"))) + '"/>';
  S += tag("طبلة الودن", 420, 420, nk(u, 14, "طبلة"), BLUE, 28);
  return S + pbub(395, 768, k, card(-116, -54, 232, 128) + R(-96, 12, 192, 5, "#fff", 2.4) + P_("M-74 -12 V8 M-74 42 V22", ORANGE, 6) + T("٠٫١ مم", 18, -6, 36, ORANGE, 900) + T("زي سُمك ورقة", 18, 52, 23, INK, 800));
});
// 15: الرفرفة طيارة
shot(15, function (u, d) { return [400 + 4 * Math.sin(u * 47), 565 + 4 * Math.cos(u * 53), lerp(1.3, 1.12, ease(u / d))]; }, function (u, d, t) {
  var S = secBg() + earSec(t, { drum: { vib: 1.3 }, bug: onFloor(0.68, 0.92, t, { v: 16, fl: 1 }) }), k = nk(u, 15, "طيارة");
  S += waves(490, 575, t, 4, ORANGE, 44, -0.9, 0.9, 1) + waves(cc(0.66)[0], 560, t, 3, ORANGE, 40, -2.6, -0.5, 0.8);
  if (k > 0) { var q = ease((u - cue(15, "طيارة")) / 0.9), X = lerp(900, 420, q), Y = 350 + 8 * Math.sin(t * 7); S += G(X, Y, 1.05 * pop(k), G(0, 0, 1, shape("M-140 6 C-130 -26 -90 -32 -40 -32 H90 L130 -84 H156 L146 -10 C140 14 110 22 60 24 H-90 C-120 24 -140 20 -140 6 Z", "#f8f2e4", true, 4) + shape("M-20 6 L60 84 H96 L50 4 Z", "#9fb9cb", true, 4) + shape("M-124 -8 C-116 -22 -104 -24 -92 -24 V-8 Z", BLUE, false, 3) + [0, 1, 2, 3, 4].map(function (i) { return circle(-60 + i * 30, -10, 8, BLUE, false, 2.6); }).join("")), 2 * Math.sin(t * 6)) + op(0.8, P_("M" + f(X + 180) + " " + f(Y - 20) + " h90 M" + f(X + 170) + " " + f(Y + 10) + " h120", INK, 6)); }
  return S;
});
// 16: وجع والتهاب
shot(16, camMove([380, 580, 1.55], [370, 570, 1.12]), function (u, d, t) {
  var a = cue(16, "هتحس"), r = ease(nk(u, 16, "قرصتك،", 0.8)), h = ease(nk(u, 16, "تلتهب.", 0.5)), S = secBg() + earSec(t, { red: clamp(0.15 + 0.7 * r + 0.25 * h), redP: 0.7, drum: { red: 0.5 * r, vib: 0.4 }, bug: onFloor(0.64, 0.92, t, { v: 26, rot: 5 * Math.sin(t * 17), dy: 3 }) }), i;
  for (i = 0; i < 4; i++) S += P_("M" + (330 + i * 17) + " " + f(flr(0.55 + i * 0.05) - 7) + " l12 11", RED_, 5);
  if (u > a) [[300, 455, -20], [400, 440, 10], [470, 465, 30]].forEach(function (q, i) { S += bolt(q[0], q[1], 0.75 * pop((u - a - i * 0.12) / 0.3) * (1 + 0.1 * Math.sin(t * 12 + i)), q[2]); });
  return S + pbub(222, 330, (u - a) / 0.3, '<circle r="104" fill="#f8f2e4" stroke="' + INK + '" stroke-width="5"/>' + clipD("M-101 0 A101 101 0 0 1 101 0 A101 101 0 0 1 -101 0 Z", faceF(0, 14, 0.44, t, { eyes: "squint", mouth: "pain", sweat: 1 }))) + tag("التهاب", 400, 790, nk(u, 16, "تلتهب."), ORANGE, 40);
});
// 17: الطبلة من قدام: خدش وخرم
shot(17, camMove([320, 560, 1.0], [320, 560, 1.14]), function (u, d, t) {
  var S = glowDefs() + bgCol("#c9746a") + hatchAll(.4), i; for (i = 0; i < 5; i++) S += '<circle cx="320" cy="560" r="' + (290 + i * 80 + 5 * Math.sin(t * 2 + i)) + '" fill="none" stroke="#a95349" stroke-width="7" opacity=".5"/>';
  var c = nk(u, 17, "تتجرح", 0.5), h = nk(u, 17, "تتخرم.", 0.4);
  S += drumF(320, 560, 280, t, { scratch: c, hole: h > 0 ? pop(h) : 0, red: 0.3 * clamp(c) });
  if (c < 1.6) { var q = ease((u - 0.2) / 0.9); S += bugT(lerp(-120, 150, q) + 5 * Math.sin(t * 20), 620, 0.95, -8, t, { v: 22 }); } else S += op(1 - (c - 1.6), "");
  return S + tag("خدش", 170, 880, c, ORANGE, 38) + tag("خرم", 480, 880, h, ORANGE, 38);
});
// 18: عود القطن
shot(18, camMove([250, 570, 0.98], [280, 570, 1.12]), function (u, d, t) {
  var a = cue(18, "تدخّل"), q = ease((u - a + 0.2) / 1.3), k = nk(u, 18, "قطن."), x = lerp(-190, 178, q);
  var S = secBg() + earSec(t, { bug: onFloor(0.52, 0.92, t, { v: 9 }) }) + swab(x, 590 + 4 * Math.sin(t * 5), 1.05, 2);
  return S + tag("إيدك إنت!", 330, 360, nk(u, 18, "منك"), ORANGE, 38) + noX(300, 800, 74, k);
});
// 19: بيزق الحشرة
shot(19, camMove([300, 570, 1.15], [420, 575, 1.45]), function (u, d, t) {
  var q = ease((u - 0.2) / (cue(19, "الطبلة") + 0.2)), j = nk(u, 19, "تجرح", 0.5), p = lerp(0.52, 0.77, q), S = secBg() + earSec(t, { red: 0.7 * clamp(j), redP: 0.85, drum: { hole: clamp(j), red: 0.6 * clamp(j), vib: 0.5 }, bug: onFloor(p, 0.9, t, { v: 26, rot: 4 * Math.sin(t * 20) }) });
  S += swab(cc(p)[0] - 86, 600 + 3 * Math.sin(t * 11), 1.0, 1) + arrow(260, 425, 430, 425, ORANGE, 14, q);
  if (j > 0) S += bolt(550, 460, 0.8 * pop(j), 20) + bolt(480, 440, 0.65 * pop(j - 0.3), -10);
  return S + tag("ناحية الطبلة", 370, 365, nk(u, 19, "ناحية"), ORANGE, 30);
});
// 20: ميّل راسك
shot(20, camMove([320, 560, 1.04], [320, 560, 0.98]), function (u, d, t) {
  var k = ease(nk(u, 20, "وتميّل", 1.0)), S = tiles(t, "#d6e4dc"), tl = -44 * k;
  S += faceF(lerp(320, 400, k), lerp(600, 650, k), 1.04, t, { eyes: k > 0.5 ? "open" : "shut", mouth: "calm", tilt: tl, over: op(k, glowC(168, 0, 80 + 8 * Math.sin(t * 5), "gR", 0.55)) });
  if (k > 0.4) S += arrow(560, 520, 560, 350, OLIVE, 17, (k - 0.4) * 1.7) + tag("لفوق", 530, 290, nk(u, 20, "لفوق."), OLIVE, 42);
  if (k > 0) S += P_("M330 330 A330 330 0 0 0 " + f(330 - 220 * k) + " " + f(330 + 90 * k), ORANGE, 8, ' stroke-dasharray="18 13"');
  return S + tag("اهدى", 130, 900, nk(u, 20, "تهدى"), BLUE, 38);
});
// 21: الزيت: القطاع واقف والفتحة لفوق
shot(21, function (u, d) { var k = ease(u / d); return [320, lerp(540, 560, k), lerp(0.98, 1.05, k)]; }, function (u, d, t) {
  var a = cue(21, "نقّط"), lv = ease((u - a - 0.2) / 2.6) * 0.98, z = cue(21, "وممكن"), up = ease((u - a - 0.8) / (d - a - 1.2)), p = lerp(0.62, 0.0, up), i;
  var S = glowDefs() + bgCol("#dbe8e6") + '<g transform="translate(320 650) rotate(90) translate(-345 -575)">' + earSec(t, { oil: lv > 0.02 ? lv : 0, bug: G(cc(p)[0], cc(p)[1] + 14, 1, bugS(0, 8, 0.86, t, { v: lerp(16, 1.5, clamp((u - a) / 2)), rot: 180 + 6 * Math.sin(t * 2) })) }) + '</g>';
  var bk = ease((u - a + 0.5) / 0.5); if (bk > 0) { S += oilB(300, lerp(0, 330, bk), 0.62, 180 - 180); if (u > a) for (i = 0; i < 2; i++) { var q = wrap(t * 1.3 + i / 2, 0, 1); if (lv < 0.97) S += dropS(300 + 10 * q, 345 + q * 120, 0.42, OIL); } }
  S += pbub(136, 900, nk(u, 21, "سليمة"), card(-106, -40, 212, 80) + T("طبلة سليمة ✓", 0, 11, 25, OLIVE, 900)) + tag("دافي مش سخن", 490, 900, nk(u, 21, "دافي"), ORANGE, 25);
  return S;
});
// 22: علامات الخطر
shot(22, camMove([350, 560, 1.12], [330, 560, 0.98]), function (u, d, t) {
  var b = ease(nk(u, 22, "دم", 0.7)), p = ease(nk(u, 22, "إفرازات", 0.7)), w = nk(u, 22, "وجع"), n = nk(u, 22, "متحطش"), S = glowDefs() + bgCol("#d9d3c6") + hatchAll(.2);
  S += earOut(330, 530, 1.2, t, { blood: b, pus: p, red: 0.7 * clamp(w) });
  if (w > 0) [[180, 420, -30], [150, 560, -70], [480, 330, 40]].forEach(function (q, i) { S += bolt(q[0], q[1], 0.85 * pop(w - i * 0.2) * (1 + 0.1 * Math.sin(t * 11 + i)), q[2]); });
  if (n > 0) S += pbub(500, 800, n, card(-104, -120, 208, 240) + G(0, 92, 0.5, oilB(0, 0, 1, 0)) ) + noX(500, 800, 82, n - 0.6);
  return S + tag("روح للدكتور", 210, 880, nk(u, 22, "للدكتور"), ORANGE, 42);
});
// 23: المنظار ورجل صغيرة جوه
function otos(x, y, s, rot) { return G(x, y, s, shape("M0 -9 L70 -34 V34 L0 9 Z", "#3b3f45", false, 3.6) + shape("M70 -44 H150 Q168 -44 168 -20 V44 H70 Z", "#c3ccd2", true, 3.6) + shape("M104 44 H160 L176 330 Q148 346 118 330 Z", "#4b6a86", true, 3.6) + R(168, -28, 16, 56, "#8f99a6", 3) + R(116, 120, 40, 14, "#f2c14e", 2.6, 6), rot); }
shot(23, camMove([340, 560, 1.0], [320, 560, 1.06]), function (u, d, t) {
  var c = cue(23, "عشان") - 0.1, k = pop((u - c) / 0.4), S = tiles(t, "#d3e2df"), q = ease((u - 0.5) / 0.7);
  S += faceF(452, 440, 0.86, t, { who: "doc", eyes: "open", mouth: "calm", look: -9 }) + faceF(170, 640, 0.92, t, { eyes: "open", mouth: "calm", look: 8 });
  var ox = lerp(480, 326, q); S += otos(ox, 642, 0.8, 0) + G(ox + 112, 800, 1, shape("M-30 -30 C-46 -80 40 -92 60 -50 C70 -10 60 40 40 60 L-20 60 C-40 30 -40 0 -30 -30 Z", SKINB, false, 3.6) + P_("M-34 -30 q40 -14 70 0 M-34 -2 q40 -14 70 0 M-30 26 q36 -14 62 0", "#b9775a", 4) + shape("M-26 56 L-50 420 L130 420 L48 50 Z", "#f7f5ee", true, 3.6));
  if (k > 0) S += moon(0.7 * clamp((u - c) / 0.4)) + G(320, 540, k, drumF(0, 0, 232, t, { red: 0.35 * clamp(nk(u, 23, "وتلهب", 0.6)), over: glowC(-66, 96, 90 + 8 * Math.sin(t * 5), "gR", 0.7) + G(-66, 96, 1.7, leg2([-34, 14], [-6, -20], [34, 8], 7) + P_("M8 -10 l4 -11 M20 -2 l5 -10 M-20 -4 l-8 -8 M34 8 l12 6", INK, 3.4), 6 * Math.sin(t * 2)) })) + '<circle cx="' + 320 + '" cy="540" r="' + f(240 * k) + '" fill="none" stroke="#3b3f45" stroke-width="20"/>';
  return S + tag("رجل حشرة!", 320, 880, nk(u, 23, "رجل"), ORANGE, 44);
});
