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
  g += T("المتابعون ٢٫٩ مليون", 320, 570, 24, INK, 800);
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
  if (o.belly) FR = FR.map(function (q, i) { return [q[0], q[1] + o.belly * [0, 0, 2, 11, 13, 6, 1][i]]; });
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
// ══ وش من الجنب بيبص يمين. طرف المناخير (200,0)، الفتحة عند (122,26) ══
var PROF = "M-700 -700 L40 -700 C84 -600 92 -480 92 -400 C100 -350 104 -320 98 -292 C90 -262 84 -246 86 -226 C104 -180 156 -96 192 -34 C210 -6 208 22 186 38 C166 52 136 58 108 64 C98 78 98 100 104 118 C112 134 130 142 128 158 C126 168 116 172 110 176 C122 182 126 198 116 212 C104 226 88 232 86 250 C86 274 108 292 106 326 C104 368 66 398 20 402 C-20 406 -50 416 -60 450 C-70 540 -66 700 -60 1100 L-700 1100 Z";
var NHX = 122, NHY = 25;
// o: hair (0..1 طول)، gap (شعرة ناقصة وجرح)، shut، red، wide
function prof(x, y, s, t, o) {
  o = o || {}; var g = shape(PROF, SKINB, false, 3.4), i, L = o.hair == null ? 1 : o.hair;
  g += clipD(PROF, '<path d="M-60 460 C-40 400 60 420 120 330 L130 420 L-20 460 L-40 1100 L-120 1100 Z" fill="#dd9f7c" opacity=".65"/><path d="M34 26 C52 -26 110 -34 172 0 C196 12 190 36 160 46 L98 64 C62 62 30 52 34 26 Z" fill="#dd9f7c" opacity=".75"/><path d="M130 206 C90 240 60 226 86 262 L40 262 Z" fill="#dd9f7c" opacity=".7"/><path d="M-700 -700 H20 V1100 H-700 Z" fill="url(#hatch)" opacity=".5"/>');
  // شعر الراس، الودن، العين
  g += shape("M-700 -760 L60 -760 C70 -690 92 -600 80 -520 C40 -560 -30 -560 -70 -500 C-96 -440 -110 -330 -150 -260 L-176 -110 L-220 -120 C-240 -200 -300 -240 -320 -100 L-700 0 Z", HK, false, 3.4) + P_("M-40 -640 C-100 -600 -140 -480 -170 -360 M-120 -690 C-190 -620 -220 -500 -236 -380", HKL, 6);
  g += shape("M-300 -170 C-290 -250 -200 -250 -196 -170 C-194 -110 -230 -90 -236 -40 C-240 0 -290 0 -296 -50 Z", SKINB, false, 3.4) + P_("M-276 -160 C-262 -206 -222 -196 -224 -160 C-226 -130 -250 -120 -254 -84", INK, 3);
  g += shape("M-62 -334 C-10 -376 60 -372 90 -340 C92 -326 86 -322 78 -322 C40 -340 -10 -340 -58 -318 Z", HK, false, 2.4);
  if (o.shut) g += P_("M-26 -238 Q20 -214 60 -240", INK, 6) + P_("M-10 -226 l-8 14 M12 -220 l-2 15 M36 -224 l6 14", INK, 3.4) + P_("M-34 -262 q14 6 30 6 M-40 -216 q16 2 26 -6", INK, 3);
  else g += '<path d="M-30 -236 C0 -278 44 -276 62 -262 C66 -244 62 -226 56 -216 C24 -206 -6 -212 -30 -236 Z" fill="#fff" stroke="' + INK + '" stroke-width="3.4"/>' + E(44, -240, 13, 21, "#5a3a22", 2.4) + E(49, -240, 6, 11, "#1a1210", 0) + circle(51, -248, 3.6, "#fff", false, 0) + P_("M-30 -236 C0 -278 44 -278 66 -262", INK, 6) + P_("M50 -270 l14 -12 M34 -274 l10 -15", INK, 3.4);
  if (o.tear) for (i = 0; i < 2; i++) { var p = wrap(t * 0.8 + i / 2, 0, 1); g += op(Math.sin(p * 3.14) * 2, dropS(30 - p * 6, -190 + p * 170, 0.55, "#bfe0ef")); }
  g += P_("M112 176 C70 172 30 " + f(o.shut ? 190 : 162) + " -14 " + f(o.shut ? 206 : 160), INK, 4.4) + P_("M104 120 q-34 16 -70 30", "#c98a6a", 3) + '<path d="M128 158 C90 146 50 148 0 162 C50 168 90 174 112 176 Z" fill="#d98a7a" opacity=".8"/><path d="M110 176 C80 178 50 172 20 168 C50 196 90 214 116 208 Z" fill="#d98a7a" opacity=".8"/>';
  // الفتحة
  g += P_("M50 44 C34 20 44 -16 74 -30", INK, 3.4) + P_("M86 2 q36 -14 72 4", "#b9775a", 3);
  g += '<g transform="rotate(-3 ' + NHX + ' ' + NHY + ')">' + E(NHX, NHY, 50, 17, "#4a171b", 3.2) + '<path d="M76 20 q46 -16 92 2 q-46 -6 -92 -2 Z" fill="#7a2f33"/></g>';
  if (o.glow) g += glowC(NHX, NHY, 90 + 8 * Math.sin(t * 7), "gR", o.glow);
  g += nhairs(t, L, o.gap);
  if (o.gap) g += circle(134, 26, 7 + Math.sin(t * 7), "#d8392e", false, 2) + circle(132, 24, 2, "#fff", false, 0);
  return G(x, y, s, g);
}
function nhairs(t, L, gap) {
  var g = "", g2 = "", i; for (i = 0; i < 15; i++) { if (gap && i === 9) continue; var x0 = 80 + i * 6.1, y0 = 22 + 7 * Math.sin(i * 2.1) + 5 * hash(i), ln = (52 + 26 * hash(i + 5)) * lerp(0.2, 1, L), w = Math.sin(t * 2 + i) * 2.4, dx = (NHX + 8 - x0) * -0.15 + (hash(i + 3) - 0.5) * 26 * L + w, d = "M" + f(x0) + " " + f(y0) + " Q" + f(x0 + dx * 0.2 + (hash(i + 8) - 0.5) * 34 * L) + " " + f(y0 + ln * 0.55) + " " + f(x0 + dx + 6) + " " + f(y0 + ln); g += P_(d, INK, 5.4); g2 += P_(d, NOSEH, 2.8); }
  return g + g2;
}
function NH(x, y, s, dx, dy) { return [x + (NHX + (dx || 0)) * s, y + (NHY + (dy || 0)) * s]; }
// ══ النفق: بنبص من الفتحة لجوه. hk 0..1 كمية الشعر، fall الشعر بيقع، n عدد ══
var TX = 320, TY = 560, THS = [];
(function () { for (var i = 0; i < 74; i++) { var a = i * 2.39996, r = 150 + 520 * Math.pow(hash(i + 11), 0.8); THS.push([a, r, r * (0.42 + 0.26 * hash(i + 31)), (hash(i + 51) - 0.5) * 0.7, hash(i + 71)]); } THS.sort(function (p, q) { return p[1] - q[1]; }); })();
function tunnelBg(t) {
  var s = glowDefs() + bgCol("#d98b84"), i; [[640, "#d98b84"], [520, "#d2807a"], [420, "#c9746f"], [330, "#bd6663"], [250, "#ad5656"], [180, "#984748"], [120, "#7d3538"]].forEach(function (q, j) { var d = "", n = 26, k; for (k = 0; k <= n; k++) { var a = k / n * 6.283, r = q[0] * (1 + 0.05 * Math.sin(a * 5 + j * 1.3) + 0.012 * Math.sin(t * 1.4 + j)); d += (k ? " L" : "M") + f(TX + Math.cos(a) * r) + " " + f(TY + Math.sin(a) * r * 1.08); } s += '<path d="' + d + ' Z" fill="' + q[1] + '" stroke="#8a3f42" stroke-width="1.6" stroke-opacity=".35"/>'; });
  for (i = 0; i < 26; i++) { var a = i * 2.4, r = 190 + 380 * hash(i + 4); s += line(TX + Math.cos(a) * r, TY + Math.sin(a) * r, TX + Math.cos(a) * r * 1.16, TY + Math.sin(a) * r * 1.16, "#f0b3aa", 4, ' opacity=".6"'); }
  return s + '<ellipse cx="' + TX + '" cy="' + TY + '" rx="' + f(78 + 3 * Math.sin(t * 1.4)) + '" ry="' + f(86 + 3 * Math.sin(t * 1.4)) + '" fill="url(#hole)" stroke="' + INK + '" stroke-width="3"/>' + '<rect x="-900" y="-900" width="2440" height="2900" fill="url(#hatch)" opacity=".5"/>';
}
function tHairs(t, hk, fall) {
  var s = "", i, n = THS.length; hk = hk == null ? 1 : hk; fall = fall || 0;
  for (i = 0; i < n; i++) {
    var h = THS[i]; if (hash(i + 90) > hk) continue; var fl = clamp(fall * 1.8 - h[4] * 0.8); if (fl >= 1) continue;
    var a = h[0], w = Math.sin(t * 1.6 + i) * 0.03, r = h[1], r2 = r - h[2], x0 = TX + Math.cos(a) * r, y0 = TY + Math.sin(a) * r * 1.05, a2 = a + h[3] + w, x1 = TX + Math.cos(a2) * r2, y1 = TY + Math.sin(a2) * r2 * 1.05, am = a + h[3] * 0.1, rm = r - h[2] * 0.6, xm = TX + Math.cos(am) * rm * 1.02, ym = TY + Math.sin(am) * rm * 1.05, sw = 3 + r / 46, d = "M" + f(x0) + " " + f(y0) + " Q" + f(xm) + " " + f(ym) + " " + f(x1) + " " + f(y1), g = E(x0, y0, sw * 1.1, sw * 0.9, "#8a3f42", 0) + P_(d, INK, sw + 4) + P_(d, NOSEH, sw) + P_(d, "#8a6248", sw * 0.28);
    s += fl > 0 ? op(1 - fl, '<g transform="translate(' + f(Math.sin(i) * 60 * fl) + ' ' + f(520 * fl * fl) + ') rotate(' + f((hash(i) - 0.5) * 80 * fl) + ' ' + f(x0) + ' ' + f(y0) + ')">' + g + '</g>') : g;
  }
  return s;
}
function TP(a, r) { return [TX + Math.cos(a) * r, TY + Math.sin(a) * r * 1.05]; }
// ══ قطاع الراس من الجنب (نفس خطوط الوش) ══
var NPT = [[142, 70], [138, 26], [112, -14], [50, -34], [-30, -34], [-90, -10], [-112, 50], [-112, 150]];   // الأنف → الزور
var TRC = [[-112, 150], [-104, 260], [-74, 350], [-70, 480], [-70, 900]], ESP2 = [[-112, 150], [-118, 260], [-128, 360], [-132, 480], [-132, 900]];
var CAV = "M106 64 L172 46 C190 30 186 -2 170 -28 L98 -152 C66 -194 0 -200 -56 -178 C-116 -154 -142 -104 -144 -40 L-146 190 L-82 200 C-82 160 -84 130 -78 112 C-70 84 -50 66 -20 64 Z";
function sec(x, y, s, t, o) {
  o = o || {}; var g = shape(PROF, "#f3cdb0", false, 3.4), i; g += '<path d="' + PROF + '" fill="url(#hatch)" opacity=".4"/>';
  g += shape("M-700 -760 L60 -760 C70 -690 92 -600 80 -520 C40 -580 -60 -640 -160 -640 L-700 -640 Z", HK, false, 3.4);
  // جمجمة ومخ
  var B = "M56 -340 C70 -470 -20 -590 -200 -600 C-420 -600 -520 -440 -500 -280 C-480 -160 -380 -140 -300 -150 C-240 -160 -230 -210 -180 -226 C-100 -240 10 -250 56 -340 Z";
  g += '<path d="' + B + '" fill="none" stroke="' + INK + '" stroke-width="44"/><path d="' + B + '" fill="' + BONEC + '" stroke="' + BONEC + '" stroke-width="37"/>' + shape(B, "#efc2b8", true, 2.6);
  g += P_("M-10 -400 q-40 -40 -80 -6 q-30 26 -60 -8 M-40 -500 q-40 -30 -76 6 q-30 24 -60 -10 M-140 -330 q-30 -36 -66 -6 q-30 24 -60 -6 M-240 -520 q-40 -20 -66 14 q-24 26 -60 0 M-260 -420 q-36 -30 -70 4 q-26 22 -56 0 M-320 -300 q-30 -26 -60 0 M-30 -310 q-30 -20 -56 4", "#c5877b", 5);
  // العضم بتاع الوش والأنف
  g += shape("M94 -330 C104 -300 92 -250 90 -222 L106 -186 L84 -170 C40 -214 -60 -220 -120 -196 L-170 -150 L-190 -210 C-120 -240 0 -250 40 -300 Z", BONEC, true, 2.6);
  // جيوب: جبهي ووتدي
  var sk = o.sin || 0, pl = 0.5 + 0.5 * Math.sin(t * 5);
  g += shape("M70 -330 C88 -330 88 -290 78 -262 C70 -244 54 -254 54 -276 C52 -300 56 -326 70 -330 Z", mix("#e8b8a8", "#9fd4f0", sk), false, 2.6) + shape("M-118 -204 C-150 -214 -178 -200 -178 -178 C-176 -156 -140 -152 -122 -164 C-108 -174 -104 -196 -118 -204 Z", mix("#e8b8a8", "#9fd4f0", sk), false, 2.6);
  if (sk) g += glowC(70, -292, 50 + 10 * pl, "gB", sk) + glowC(-144, -182, 60 + 10 * pl, "gB", sk);
  // فقرات
  for (i = 0; i < 12; i++) g += R(-262 + Math.min(i, 5) * 5, -100 + i * 72, 66, 58, BONEC, 2.6, 12) + E(-280 + Math.min(i, 5) * 5, -70 + i * 72, 12, 20, BONEC, 2);
  // قصبة ومريء
  g += tube(ESP2.slice(1), 26, "#e2a497") + tube(TRC, 44, AIRL); for (i = 0; i < 9; i++) g += P_("M" + (-92 + (i ? 0 : -4)) + " " + (400 + i * 54) + " q22 9 44 0", "#c9b08a", 6);
  // لسان وفك وحنك
  g += shape("M100 172 C60 118 0 104 -50 126 C-84 146 -88 200 -74 262 L20 300 C70 280 100 230 100 172 Z", "#d97f7c", true, 2.8) + shape("M100 190 C112 250 92 300 50 330 L10 318 C50 296 72 250 78 192 Z", BONEC, true, 2.6) + R(84, 150, 17, 34, "#fff", 2.4, 5);
  // تجويف الأنف
  g += shape(CAV, MUCO, true, 3) + '<g transform="translate(6 -6) scale(.93 .95)">' + '<path d="' + CAV + '" fill="' + AIRL + '"/></g>';
  if (o.warm) { var id = "wg" + (++CLIPN); g += '<linearGradient id="' + id + '" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#7fb6e6"/><stop offset=".5" stop-color="#f0c9a0"/><stop offset="1" stop-color="#ee8a4a"/></linearGradient><g transform="translate(6 -6) scale(.93 .95)" opacity="' + f(0.75 * o.warm) + '"><path d="' + CAV + '" fill="url(#' + id + ')"/></g>'; }
  [["M96 -112 C40 -140 -30 -134 -76 -112 C-60 -92 40 -92 88 -100 Z"], ["M126 -72 C60 -100 -40 -96 -92 -66 C-70 -46 60 -44 116 -56 Z"], ["M116 20 C60 -12 -40 -12 -92 22 C-70 46 60 48 106 38 Z"]].forEach(function (q, j) { g += shape(q[0], "#dd8b80", true, 2.6) + P_(["M70 -114 C20 -126 -20 -122 -50 -112", "M96 -72 C40 -86 -20 -82 -60 -68", "M84 14 C40 0 -20 0 -60 18"][j], "#f3b9ae", 5); });
  g += shape("M106 62 L-20 62 C-56 64 -74 84 -82 112 C-90 140 -92 160 -84 166 C-70 150 -56 104 -20 92 L96 90 Z", BONEC, true, 2.8) + shape("M-20 62 C-56 64 -74 84 -82 112 C-90 140 -92 160 -84 166 C-70 150 -56 104 -20 92 Z", "#dd8b80", true, 2.6) + R(84, 90, 17, 34, "#fff", 2.4, 5);
  if (o.muc) g += P_("M112 58 L-20 58 C-60 60 -78 82 -88 116 M88 -150 C40 -186 -30 -186 -80 -160 C-124 -130 -134 -80 -136 -20 L-138 150", INK, 13) + P_("M112 58 L-20 58 C-60 60 -78 82 -88 116 M88 -150 C40 -186 -30 -186 -80 -160 C-124 -130 -134 -80 -136 -20 L-138 150", MUC, 9);
  // الشعر عند الباب
  for (i = 0; i < 11; i++) { var u = i / 10, w = Math.sin(t * 2 + i) * 2, l = i % 2; var ax = l ? 174 - u * 4 : 108 + u * 10, ay = l ? 44 - u * 60 : 58 - u * 66, bx = ax + (l ? -30 : 30); if (o.hair !== 0) g += P_("M" + f(ax) + " " + f(ay) + " Q" + f((ax + bx) / 2) + " " + f(ay + 2) + " " + f(bx) + " " + f(ay + 16 + w), INK, 4) + P_("M" + f(ax) + " " + f(ay) + " Q" + f((ax + bx) / 2) + " " + f(ay + 2) + " " + f(bx) + " " + f(ay + 16 + w), NOSEH, 2); }
  g += o.over || "";
  return G(x, y, s, g);
}
function chev(P, t, n, sp, col, k, wd) { var r = "", i; for (i = 0; i < n; i++) { var p = wrap(t * sp + i / n, 0, 1), A = along(P, p), B = along(P, Math.min(1, p + 0.012)), A0 = p > 0.985 ? along(P, p - 0.012) : A, B0 = p > 0.985 ? A : B, h = Math.atan2(B0[1] - A0[1], B0[0] - A0[0]) * 57.3; r += op((k == null ? 1 : k) * Math.min(1, Math.sin(p * 3.14) * 2.6), G(A[0], A[1], 1, P_("M-16 0 H4 M-4 -9 L8 0 L-4 9", typeof col === "function" ? col(p) : col, wd || 6), h)); } return r; }
// ══ بطانة الأنف من قريب: خلايا، أهداب، مخاط ══
function epi(t, o) {
  o = o || {}; var s = glowDefs() + bgCol("#f7e6d6") + '<rect x="-900" y="-900" width="2440" height="2900" fill="url(#hatch)" opacity=".25"/>', i, sp = o.sp || 0, my = 610, j;
  for (i = 0; i < 6; i++) s += P_("M" + f(wrap(60 + i * 150 - t * 60, -100, 740)) + " " + (300 + (i * 67) % 230) + " q-26 -14 -52 0 t-52 0", "#a9c3d6", 5);
  // الخلايا
  for (i = -4; i < 12; i++) { var cx = i * 76 + 10; s += shape("M" + cx + " 760 Q" + (cx + 38) + " 748 " + (cx + 76) + " 760 L" + (cx + 74) + " 1000 Q" + (cx + 38) + " 1016 " + (cx + 2) + " 1000 Z", i % 4 === 2 ? "#e9c98a" : "#eba79c", true, 2.8) + (i % 4 === 2 ? [[24, 800], [50, 812], [32, 838], [54, 856]].map(function (q) { return circle(cx + q[0], q[1], 13, MUC, false, 2); }).join("") : "") + E(cx + 38, 930, 17, 23, "#b85f5a", 2.4); }
  s += R(-900, 1004, 2440, 900, "#d98b84", 3) + P_("M-300 1040 q80 -20 160 0 t160 0 t160 0 t160 0 t160 0 t160 0 t160 0", "#d8483c", 12);
  // المخاط
  var top = "M-300 1000", d = "M-300 " + my, x; for (x = -300; x <= 940; x += 20) d += " L" + x + " " + f(my + 9 * Math.sin(x / 60 + t * 2.4) + 5 * Math.sin(x / 23 + t * 3.3));
  s += '<path d="' + d + ' L940 716 L-300 716 Z" fill="' + MUC + '" stroke="' + INK + '" stroke-width="3" opacity=".96"/><path d="' + d + '" stroke="#f3f3c4" stroke-width="7" fill="none" transform="translate(0 13)"/>';
  for (i = 0; i < 14; i++) s += E(wrap(i * 74 - t * 60 * sp, -100, 740), 650 + (i * 37) % 52, 11 + 7 * hash(i), 5, "#eeefb4", 0);
  // الأهداب
  for (i = -4; i < 12; i++) if (((i % 4) + 4) % 4 !== 2) for (j = 0; j < 7; j++) { x = i * 76 + 18 + j * 10; var a = Math.sin(t * 7 * (sp ? 1 : 0.35) + x / 46) * 20 - 6 * sp; s += P_("M" + x + " 757 Q" + f(x + a * 0.2) + " 730 " + f(x + a) + " 704", INK, 6) + P_("M" + x + " 757 Q" + f(x + a * 0.2) + " 730 " + f(x + a) + " 704", "#f6c7bb", 3.2); }
  return s;
}
// ══ قطاع الجلد جوه المناخير: pull 0..1 شعرة رقم 3 بتطلع ══
var SKY = 520;
function skinS(t, o) {
  o = o || {}; var s = glowDefs() + bgCol("#dbe7ee"), i, sw = o.swell || 0, PX = 318, top = "M-300 " + SKY + " C100 " + (SKY - 6) + " 180 " + SKY + " 220 " + f(SKY - 6 * sw) + " C260 " + f(SKY - 30 * sw) + " 280 " + f(SKY - 120 * sw) + " " + (PX + 10) + " " + f(SKY - 122 * sw) + " C380 " + f(SKY - 120 * sw) + " 400 " + f(SKY - 30 * sw) + " 440 " + f(SKY - 6 * sw) + " C500 " + SKY + " 700 " + (SKY + 4) + " 940 " + SKY;
  s += '<rect x="-900" y="-900" width="2440" height="1500" fill="url(#hatch)" opacity=".25"/>';
  s += shape(top + " V1300 H-300 Z", "#e9a79c", true, 3) + P_(top, INK, 30) + P_(top, "#f3c9a8", 25);
  s += R(-300, 860, 1240, 700, "#efd28c", 3); for (i = 0; i < 46; i++) s += circle(-60 + (i * 97) % 780, 892 + Math.floor(i / 8) * 40 + 14 * hash(i), 18 + 10 * hash(i + 3), "#f7e2a8", false, 2);
  s += P_("M-300 690 C-100 640 60 740 220 690 S520 640 940 700", INK, 17) + P_("M-300 690 C-100 640 60 740 220 690 S520 640 940 700", "#c9453c", 12) + P_("M-300 830 C-60 800 120 850 320 822 S640 800 940 834", INK, 17) + P_("M-300 830 C-60 800 120 850 320 822 S640 800 940 834", "#5f7fae", 12);
  if (sw) s += glowC(PX - 10, 600, 230 + 12 * Math.sin(t * 6), "gR", sw * 0.75);
  for (i = 0; i < 9; i++) {
    var x0 = -122 + i * 110, me = i === 4, bx = x0 - 46, by = 770, hy = SKY - 150 - 30 * hash(i + 2), tx = x0 + 44 + 10 * Math.sin(t * 1.6 + i), pk = me ? (o.pull || 0) : 0, col = me && pk > 0.05 ? mix("#f6d9bd", "#b3241c", clamp(pk * 2)) : "#f6d9bd", yo = me ? -122 * sw : 0;
    s += shape("M" + (x0 - 17) + " " + f(SKY - 8 + yo) + " L" + (bx - 20) + " " + (by - 14) + " C" + (bx - 28) + " " + (by + 30) + " " + (bx + 24) + " " + (by + 32) + " " + (bx + 18) + " " + (by - 10) + " L" + (x0 + 17) + " " + f(SKY - 8 + yo) + " Z", col, false, 2.8);
    if (pk >= 1) { s += circle(bx, by + 4, 12, "#7a1410", false, 2); continue; }
    var dx = 330 * pk * 0.42, dy = -620 * pk; s += G(dx, dy, 1, P_("M" + bx + " " + by + " L" + x0 + " " + (SKY - 8) + " Q" + (x0 + 18) + " " + (SKY - 80) + " " + f(tx) + " " + f(hy), INK, 13) + P_("M" + bx + " " + by + " L" + x0 + " " + (SKY - 8) + " Q" + (x0 + 18) + " " + (SKY - 80) + " " + f(tx) + " " + f(hy), NOSEH, 8) + E(bx - 1, by + 4, 14, 20, "#fbf3e4", 2.8) + E(bx - 3, by + 18, 8, 7, "#d8392e", 2)); if (me && o.tw) s += tweezB(tx + dx, hy + dy + 10, 1.15, -62, 0);
  }
  if (sw) s += E(PX + 10, SKY - 112 * sw, 34 * sw, 24 * sw, "#f6e9a8", 2.6);
  return s;
}
// ══ الوش من قدام ══
// o: mood (calm|wince|smile|worry)، hair (شعر باين من الفتحة 0..1)، look
function manF(x, y, s, t, o) {
  o = o || {}; var md = o.mood || "calm", g = "", bl = wrap(t, 0, 3.1) < 0.12;
  g += shape("M-62 176 C-130 236 -300 246 -340 420 L-360 900 L360 900 L340 420 C300 246 130 236 62 176 Z", TEE, true, 3.4) + shape("M-66 150 L-70 228 C-50 290 50 290 70 228 L66 150 Z", SKINB, false, 3.2) + '<path d="M-66 178 C-30 226 40 226 66 178 L68 214 C30 250 -40 246 -68 214 Z" fill="#dd9f7c" opacity=".75"/>' + P_("M-86 222 C-54 306 54 306 86 222", INK, 13) + P_("M-86 222 C-54 306 54 306 86 222", TEED, 9);
  [-1, 1].forEach(function (z) { g += shape("M" + z * 144 + " -40 C" + z * 182 + " -66 " + z * 188 + " -10 " + z * 170 + " 30 C" + z * 162 + " 52 " + z * 146 + " 46 " + z * 142 + " 30 Z", SKINB, false, 3.2) + P_("M" + z * 154 + " -28 q" + z * 18 + " 10 " + z * 6 + " 40", INK, 2.6); });
  g += shape("M0 -210 C100 -210 156 -140 152 -30 C150 50 132 116 92 164 C64 196 30 206 0 206 C-30 206 -64 196 -92 164 C-132 116 -150 50 -152 -30 C-156 -140 -100 -210 0 -210 Z", SKINB, false, 3.4);
  g += '<path d="M152 -40 C150 50 132 116 92 164 C64 196 30 206 0 206 C70 180 116 100 118 -20 Z" fill="#dd9f7c" opacity=".55"/><path d="M-96 120 C-60 176 60 176 96 120 C84 176 50 204 0 204 C-50 204 -84 176 -96 120 Z" fill="' + HK + '" opacity=".13"/>';
  // شعر الراس
  g += shape("M-156 -30 C-176 -120 -164 -220 -90 -256 C-20 -296 110 -290 146 -220 C172 -170 166 -90 156 -30 C146 -60 144 -110 126 -140 C70 -128 0 -150 -40 -172 C-70 -150 -120 -140 -134 -108 C-144 -84 -148 -50 -156 -30 Z", HK, false, 3.4) + P_("M-110 -210 C-60 -254 20 -262 80 -240 M-60 -206 C0 -236 60 -230 110 -196 M-130 -160 C-120 -180 -110 -190 -96 -198", HKL, 6);
  [-1, 1].forEach(function (z) {
    var L_ = o.look || [Math.sin(t * 1.1) * 3, 0];
    if (md === "wince" && z > 0 || bl) g += P_("M" + (z * 64 - 26) + " -14 q26 " + (md === "wince" ? -14 : 14) + " 52 0", INK, 6) + (md === "wince" ? P_("M" + z * 96 + " -30 l14 -8 M" + z * 98 + " -14 l16 0 M" + z * 96 + " 0 l14 8", INK, 3) : "");
    else if (md === "wince") g += P_("M" + (z * 64 - 26) + " -14 q26 -14 52 0", INK, 6) + P_("M" + z * 96 + " -30 l-14 -8 M" + z * 98 + " -14 l-16 0", INK, 3);
    else g += '<path d="M' + (z * 64 - 31) + ' -12 Q' + z * 64 + ' -46 ' + (z * 64 + 31) + ' -12 Q' + z * 64 + ' 12 ' + (z * 64 - 31) + ' -12 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + circle(z * 64 + L_[0], -15 + L_[1], 13, "#5a3a22", false, 2) + circle(z * 64 + L_[0], -15 + L_[1], 6, "#1a1210", false, 0) + circle(z * 64 + L_[0] + 4, -20 + L_[1], 3.4, "#fff", false, 0) + P_("M" + (z * 64 - 31) + " -12 Q" + z * 64 + " -48 " + (z * 64 + 31) + " -12", INK, 5);
    var up = md === "worry" ? 10 : 0, dn = md === "wince" ? 12 : 0;
    g += shape("M" + z * 30 + " " + (-54 - up + dn) + " Q" + z * 70 + " " + (-82 + dn * 0.5) + " " + z * 106 + " " + (-50 + up * 0.6) + " Q" + z * 70 + " " + (-66 + dn * 0.5) + " " + z * 32 + " " + (-40 - up + dn) + " Z", HK, false, 2);
  });
  // الأنف
  g += P_("M-16 -24 C-20 10 -26 34 -36 48 C-44 66 -28 78 -16 72 Q0 84 16 72 C28 78 44 66 36 48", INK, 3.4) + '<path d="M14 -20 C18 14 30 34 36 50 C40 66 26 74 14 70 C22 50 14 10 14 -20 Z" fill="#dd9f7c" opacity=".6"/>' + E(-18, 66, 11, 7, "#4a171b", 2.4) + E(18, 66, 11, 7, "#4a171b", 2.4);
  if (o.hair) [-1, 1].forEach(function (z) { for (var i = 0; i < 5; i++) { if (o.gone && z > 0 && i === 2) continue; g += P_("M" + (z * 18 - 8 + i * 4) + " 66 q" + (i - 2) * 1.6 + " 9 " + f((i - 2) * 2.6 + Math.sin(t * 3 + i)) + " " + f((13 + 6 * hash(i + z)) * o.hair), NOSEH, 2.6); } });
  if (md === "wince") g += shape("M-44 118 Q0 104 44 118 Q46 142 0 140 Q-46 142 -44 118 Z", "#fff", false, 3) + P_("M-22 114 V138 M0 110 V140 M22 114 V138 M-44 128 H44", INK, 2.4);
  else if (md === "smile") g += shape("M-48 112 Q0 128 48 112 Q34 152 0 152 Q-34 152 -48 112 Z", "#8a3b3b", false, 3) + shape("M-40 115 Q0 129 40 115 L36 126 Q0 138 -36 126 Z", "#fff", false, 0);
  else g += P_(md === "worry" ? "M-34 132 Q0 118 34 132" : "M-36 124 Q0 134 36 124", INK, 5) + P_("M-16 146 q16 6 32 0", "#c98a6a", 3);
  return G(x, y, s, g + (o.over || ""));
}
// ══ رئتين ══
function lungs(x, y, s, t, o) {
  o = o || {}; var b = 1 + 0.03 * Math.sin(t * 2.4), g = "", c = o.sick ? "#e08a84" : "#f1b3ab", i;
  var L = "M-24 -60 C-60 -120 -120 -70 -140 10 C-160 90 -160 160 -130 170 C-90 180 -40 150 -30 110 C-24 70 -20 0 -24 -60 Z";
  [1, -1].forEach(function (z) { g += '<g transform="scale(' + f(z * b) + ' ' + f(b) + ')">' + shape(L, c, true, 3) + P_("M-6 -60 C-30 -40 -50 -20 -70 20 M-46 -16 C-60 0 -90 0 -106 20 M-66 16 C-66 60 -80 90 -100 116 M-68 50 C-60 80 -54 90 -50 112", INK, o.sick ? 10 : 13) + P_("M-6 -60 C-30 -40 -50 -20 -70 20 M-46 -16 C-60 0 -90 0 -106 20 M-66 16 C-66 60 -80 90 -100 116 M-68 50 C-60 80 -54 90 -50 112", o.sick ? "#d8392e" : "#f8e6d8", o.sick ? 5 : 8) + '</g>'; });
  g += tube([[0, -170], [0, -62]], 24, AIRL); for (i = 0; i < 4; i++) g += P_("M-12 " + (-156 + i * 24) + " q12 6 24 0", "#c9b08a", 5);
  for (i = 0; i < (o.n || 0); i++) { var p = wrap(t * 0.24 + i / o.n, 0, 1), z = i % 2 ? 1 : -1, q = along([[0, -180], [0, -70], [z * 60, 10], [z * (70 + 40 * hash(i)), 60 + 70 * hash(i + 4)]], p); g += part(i, q[0], q[1], 0.5, t * 60 + i * 40); }
  return G(x, y, s, g);
}
// بانيو أيزومتري مليان هوا
function tub(x, y, s, t, i) { return G(x, y, s, shape("M-92 -8 L10 -54 L96 -14 L-6 34 Z", "#f8f6ee", false, 3) + shape("M-92 -8 L-6 34 L-6 82 L-84 42 Z", "#cfd6da", true, 3) + shape("M96 -14 L-6 34 L-6 82 L90 32 Z", "#e6ebec", false, 3) + shape("M-72 -8 L10 -44 L78 -13 L-6 24 Z", "#a9d3ea", false, 2.4) + P_("M-34 -8 q14 -12 28 -4 t28 -4 M-14 8 q14 -10 26 -3", "#fff", 4.4) + G(0, -34 - 8 * Math.abs(Math.sin(t * 2 + i)), 1, op(0.8, P_("M-20 0 q10 -10 20 0 t20 0", "#6fa9c9", 4)))); }
// ══ رسومات فيديو «لو شلت المرارة»: بطن زيزو من جوه zB()، المرارة zG()، خريطة الأمعاء والقولون zMap()، نفق الأمعاء zTun()، الحصان horse() ══
var kk = function (u, a, b) { return ease((u - a) / (b - a)); };
function mixC(a, b, k) { k = clamp(k); var o = "#"; for (var i = 1; i < 7; i += 2) o += ("0" + Math.round(lerp(parseInt(a.substr(i, 2), 16), parseInt(b.substr(i, 2), 16), k)).toString(16)).slice(-2); return o; }
function halo(txt, x, y, sz, col, anc) { return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="' + (anc || "middle") + '" style="font:900 ' + sz + 'px Noto Sans Arabic;fill:' + col + ';stroke:#fbf4e4;stroke-width:10px;paint-order:stroke;stroke-linejoin:round">' + txt + '</text>'; }
function haloP(txt, x, y, sz, col, k) { k = pop(k); return k <= 0 ? "" : G(x, y, k, halo(txt, 0, 0, sz, col)); }
var BL = "#9dbb35", BD = "#4a6a18", FATC = "#f3c64a", LIVC = "#a8503c", WATC = "#74b0dc", GRN = "#4f7020", GUTC = "#e6a795", REDC = "#cf3d2e";
function zDefs() {
  return '<defs><radialGradient id="zL" cx=".35" cy=".22" r=".95"><stop offset="0" stop-color="#cf7a60"/><stop offset=".5" stop-color="#ab523e"/><stop offset="1" stop-color="#7d3527"/></radialGradient>'
    + '<linearGradient id="zS" x1="0" y1="0" x2="1" y2=".4"><stop offset="0" stop-color="#d98f7b"/><stop offset=".55" stop-color="#efb7a3"/><stop offset="1" stop-color="#cf8370"/></linearGradient>'
    + '<radialGradient id="zC" cx=".5" cy=".42" r=".75"><stop offset="0" stop-color="#fbe3cf"/><stop offset=".7" stop-color="#eebfa4"/><stop offset="1" stop-color="#cf917a"/></radialGradient>'
    + '<linearGradient id="zP" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#c3cf62"/><stop offset=".45" stop-color="#e6ec9c"/><stop offset="1" stop-color="#97a83c"/></linearGradient>'
    + '<radialGradient id="zR"><stop offset="0" stop-color="#e8402c" stop-opacity=".85"/><stop offset="1" stop-color="#e8402c" stop-opacity="0"/></radialGradient>'
    + '<radialGradient id="zG"><stop offset="0" stop-color="#e2f36a" stop-opacity=".95"/><stop offset=".55" stop-color="#d6ea4e" stop-opacity=".55"/><stop offset="1" stop-color="#d6ea4e" stop-opacity="0"/></radialGradient>'
    + '<radialGradient id="zO"><stop offset="0" stop-color="#ffb24d" stop-opacity=".85"/><stop offset="1" stop-color="#ffb24d" stop-opacity="0"/></radialGradient></defs>';
}
function glw(x, y, rx, ry, id, k) { return k <= 0 ? "" : '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="url(#' + id + ')" opacity="' + clamp(k).toFixed(2) + '"/>'; }
function dropZ(x, y, s, col, rot) { return G(x, y, 1, '<path d="M0 ' + f(-34 * s) + ' C' + f(14 * s) + ' ' + f(-12 * s) + ' ' + f(22 * s) + ' 0 ' + f(22 * s) + ' ' + f(12 * s) + ' A' + f(22 * s) + ' ' + f(22 * s) + ' 0 0 1 ' + f(-22 * s) + ' ' + f(12 * s) + ' C' + f(-22 * s) + ' 0 ' + f(-14 * s) + ' ' + f(-12 * s) + ' 0 ' + f(-34 * s) + ' Z" fill="' + col + '" stroke="' + INK + '" stroke-width="2.2"/><path d="M' + f(-11 * s) + ' ' + f(9 * s) + ' a' + f(11 * s) + ' ' + f(11 * s) + ' 0 0 0 ' + f(8 * s) + ' ' + f(11 * s) + '" stroke="#fff" stroke-width="' + f(4 * s) + '" fill="none" stroke-linecap="round" opacity=".8"/>', rot); }
function fatZ(x, y, r) { return circle(x, y, r, FATC, false, Math.max(1.8, Math.min(3.4, r * 0.09))) + '<path d="M' + f(x - r * 0.6) + ' ' + f(y - r * 0.1) + ' a' + f(r * 0.6) + ' ' + f(r * 0.6) + ' 0 0 1 ' + f(r * 0.5) + ' ' + f(-r * 0.5) + '" stroke="#fff6cf" stroke-width="' + f(r * 0.14) + '" fill="none" stroke-linecap="round"/>'; }
function shine(d, w, o) { return '<path d="' + d + '" stroke="#fff" stroke-width="' + w + '" fill="none" stroke-linecap="round" opacity="' + (o || 0.4) + '"/>'; }

// ── المرارة: الرقبة عند (0,0)، نازلة لتحت. fill امتلاء، conc تركيز، sq عصر ──
function zGp(w, h) { var P = [[-7, -6], [-10, 14], [-20, 34], [-46, 74], [-56, 122], [-38, 168], [0, 184], [38, 168], [56, 122], [46, 74], [20, 34], [10, 14], [7, -6]]; return smooth(P.map(function (q) { return [q[0] * w, q[1] * h]; })) + " Z"; }
function zG(o, t) {
  var fl = o.fill == null ? 1 : o.fill, sq = o.sq || 0, w = lerp(0.78, 1, fl) * (1 - 0.42 * sq), h = lerp(0.9, 1, fl) * (1 - 0.08 * sq), d = zGp(w, h), id = "zw" + (++CLIPN);
  var col = mixC(BL, BD, o.conc || 0), lv = lerp(176, 6, Math.pow(fl, 0.8)) * h, g = '<path d="' + d + '" fill="url(#zP)" stroke="' + INK + '" stroke-width="3.4" stroke-linejoin="round"/>';
  g += '<g transform="translate(0 ' + f(100 * h) + ') scale(.79 .85) translate(0 ' + f(-100 * h) + ')">' + '<path d="' + d + '" fill="#f3efcf" stroke="#6f7f2c" stroke-width="2"/>' + clipD(d, '<g transform="translate(0 ' + f(lv) + ') rotate(-16)"><path d="M-160 ' + f(3 * Math.sin(t * 3)) + ' q40 -10 80 0 t80 0 t80 0 t80 0 V280 H-160 Z" fill="' + col + '"/></g>'
    + [0, 1, 2, 3, 4, 5, 6].map(function (i) { var p = wrap(t * 0.22 + hash(i), 0, 1); return op(0.6 * Math.sin(p * Math.PI), circle((hash(i + 4) - 0.5) * 66 * w, lerp(168, Math.max(30, lv + 16), p), 3 + 3 * hash(i + 9), "#dbe99a", false, 0)); }).join("")) + '</g>';
  g += shine("M" + f(-34 * w) + " " + f(88 * h) + " C" + f(-44 * w) + " " + f(120 * h) + " " + f(-34 * w) + " " + f(146 * h) + " " + f(-20 * w) + " " + f(158 * h), 7, 0.65);
  if (sq > 0.05) g += op(sq, clipD(d, [56, 88, 120, 150].map(function (y) { return P_("M" + f(-56 * w) + " " + f(y * h) + " q" + f(18 * w) + " 9 " + f(30 * w) + " 2 M" + f(56 * w) + " " + f(y * h) + " q" + f(-18 * w) + " 9 " + f(-30 * w) + " 2", INK, 2.6); }).join("")));
  return g;
}
// ── بطن زيزو من جوه (شباك في القميص الأزرق). يمين الجسم على شمال الشاشة ──
var ZN = [262, 424], ZJ = [350, 468], ZR = 20, ZS = 1.12;
var ZCY = [ZN, [284, 428], [314, 460], ZJ], ZHA = [[270, 336], [312, 378], [342, 420], ZJ], ZHB = [[440, 300], [396, 350], [362, 408], ZJ], ZCB = [ZJ, [366, 540], [368, 620], [352, 688], [300, 724]];
var ZDU = [[430, 612], [360, 596], [300, 618], [264, 690], [268, 780], [320, 838], [410, 842], [500, 812]];
var ZLIV = "M58 398 C44 292 108 208 236 190 C370 172 500 186 588 240 C574 300 490 326 412 342 C346 356 316 398 262 428 C196 464 104 478 78 446 C64 430 62 414 58 398 Z";
var ZSTO = "M424 220 C426 268 440 292 462 272 C500 232 580 244 598 322 C620 424 588 548 512 614 C476 646 440 648 424 636 L424 584 C452 574 474 530 470 466 C466 400 420 340 398 268 L394 220 Z";
function gutT(P, w, col, hi) { return tube(P, w, col) + '<path d="' + smooth(P) + '" stroke="' + (hi || "#f4c9ba") + '" stroke-width="' + f(w * 0.42) + '" fill="none" stroke-linecap="round" opacity=".75"/>'; }
function shirtBg(t) {
  var s = '<rect x="-700" y="-700" width="2040" height="2500" fill="' + SHIRT + '"/><rect x="-700" y="-700" width="2040" height="2500" fill="url(#hatch)" opacity=".5"/>';
  s += P_("M-120 -200 C-60 200 -80 700 -40 1500 M760 -200 C700 200 720 700 680 1500", "#3d6285", 10);
  return s;
}
var ZW = "M92 142 H548 Q618 142 618 206 V900 Q618 972 552 972 H88 Q22 972 22 900 V206 Q22 142 92 142 Z";
// ── زيزو من قدام بجسمه كله: الأعضاء (inner) باينة من شباك في القميص. الراس فوق (-411) والجزمة تحت (2060) ──
// o.mood: ok | happy | pain | wow | sleep | whistle
function zHead(t, o) {
  var m = o.mood || "ok", sk = SKINB, bl = Math.sin(t * 1.8) > 0.97 || m === "sleep", s = "", pn = m === "pain", hp = m === "happy";
  s += shape("M-27 -30 C-26 -8 -32 4 -44 14 L-30 26 H30 L44 14 C32 4 26 -8 27 -30 Z", "#d9a07c", false, 1.4);
  [-1, 1].forEach(function (q) { s += '<g transform="scale(' + q + ' 1)">' + shape("M49 -88 C62 -96 66 -70 58 -58 C54 -52 48 -54 47 -60 Z", sk, false, 1.3) + P_("M53 -82 C59 -82 59 -70 53 -64", INK, 0.9) + '</g>'; });
  s += shape("M-51 -100 C-53 -62 -48 -30 -27 -9 C-12 4 12 4 27 -9 C48 -30 53 -62 51 -100 C48 -146 -48 -146 -51 -100 Z", sk, false, 1.5);
  s += shape("M-53 -84 C-62 -128 -42 -158 0 -157 C42 -158 62 -128 53 -84 C50 -92 49 -104 45 -113 C30 -122 14 -114 -4 -118 C-20 -122 -34 -120 -44 -112 C-49 -104 -50 -92 -53 -84 Z", HAIRC, false, 1.4) + P_("M-34 -138 C-20 -150 8 -152 26 -144 M-22 -130 C-6 -138 14 -138 30 -132", "#5a5048", 1.6);
  [-1, 1].forEach(function (q) {
    var X = q * 21;
    s += bl || pn ? P_("M" + (X - 9) + " -76 q9 " + (pn ? -6 : 5) + " 18 0", INK, 2) : hp ? P_("M" + (X - 9) + " -74 q9 -10 18 0", INK, 2.2) : '<ellipse cx="' + X + '" cy="-76" rx="9" ry="' + (m === "wow" ? 8.4 : 6.4) + '" fill="#fff" stroke="' + INK + '" stroke-width="1.2"/>' + circle(X + (o.lx || 0), -75.5 + (o.ly || 0), 4.4, "#3a2a20", false, 0) + circle(X + 1.6 + (o.lx || 0), -77.5 + (o.ly || 0), 1.3, "#fff", false, 0);
    s += P_("M" + (X - 11) + " " + (pn ? (q < 0 ? -92 : -86) : m === "wow" ? -96 : -91) + " Q" + X + " " + (m === "wow" ? -103 : -97) + " " + (X + 11) + " " + (pn ? (q < 0 ? -86 : -92) : m === "wow" ? -96 : -91), HAIRC, 3.2);
    if (hp) s += E(q * 33, -56, 8, 5, "#e08a6c", 0, ' opacity=".4"');
  });
  s += P_("M-1 -72 C-3 -62 -8 -56 -5 -52 C-2 -49 4 -50 6 -52", INK, 1.3);
  s += m === "wow" ? E(0, -29, 8, 9 + Math.sin(t * 6), "#6d2a26", 1.4) : hp ? shape("M-17 -36 Q0 -16 17 -36 Z", "#fff", false, 1.5) : pn ? P_("M-15 -27 q5 -7 10 -2 t10 0 t10 -1", INK, 2) : m === "whistle" ? circle(2, -31, 4.4, "#6d2a26", false, 1.4) : P_("M-13 -32 q13 6 26 0", INK, 1.9);
  if (pn) s += dropZ(44, -112 + 6 * Math.sin(t * 5), 0.26, WATC);
  return s;
}
function onZ(inner, t, o) {
  o = o || {}; var g = "", br = 2.5 * Math.sin(t * 2), wd = "#44698c", T0 = "M250 34 C200 58 90 56 20 84 C-20 104 -22 170 -12 260 C0 420 -6 700 -8 1010 L648 1010 C646 700 640 420 652 260 C662 170 660 104 620 84 C550 56 440 58 390 34 C360 74 280 74 250 34 Z";
  // رجلين وجزمة
  [-1, 1].forEach(function (q) { g += '<g transform="translate(320 0) scale(' + q + ' 1)">' + shape("M30 1980 C40 1944 150 1940 172 1984 C232 2000 262 2024 254 2056 H28 Z", "#2b2a2a", false, 3.6) + P_("M28 2038 H254", "#777", 5) + shape("M-4 1000 C-2 1180 22 1560 34 1992 H176 C206 1600 338 1240 328 1000 Z", PANTS, true, 4) + P_("M60 1120 C70 1160 110 1180 160 1170", "#2c3846", 4) + '</g>'; });
  // دراعات
  [-1, 1].forEach(function (q) { g += '<g transform="translate(320 0) scale(' + q + ' 1)">' + shape("M372 780 C362 830 356 880 372 926 C384 956 404 960 412 940 C430 956 448 944 446 916 C452 880 450 830 440 780 Z", SKINB, false, 3.4) + shape("M366 826 C346 850 338 884 350 904 C364 908 372 880 380 862 Z", SKINB, false, 3) + P_("M396 900 V944 M418 896 V934", INK, 2.4)
    + shape("M262 78 C350 80 408 120 420 220 C432 330 462 440 460 560 C458 650 454 730 446 800 H364 C356 720 350 640 340 560 C330 460 312 340 300 240 Z", SHIRT, true, 4) + shape("M360 782 H450 L446 822 H364 Z", wd, false, 3) + P_("M352 560 C380 550 420 548 456 556", wd, 4) + '</g>'; });
  g += G(320, 14 + br * 0.4, 2.7, zHead(t, o));
  g += shape(T0, SHIRT, true, 4) + shape("M250 26 L206 74 L282 136 L320 84 L358 136 L434 74 L390 26 C364 72 276 72 250 26 Z", wd, false, 3.6) + P_("M320 84 V142 M320 972 V1010", "#365673", 4) + circle(320, 116, 6, "#f4efe0", false, 2) + circle(320, 992, 6, "#f4efe0", false, 2);
  g += R(-10, 1004, 660, 46, "#3a2a20", 3.6, 6) + R(286, 1000, 68, 54, "#c9b27a", 3.4, 6);
  g += op(o.xr == null ? 1 : o.xr, clipD(ZW, inner) + '<path d="' + ZW + '" fill="none" stroke="#fbf4e4" stroke-width="15"/><path d="' + ZW + '" fill="none" stroke="' + INK + '" stroke-width="3.6"/>');
  return g;
}
function zRoom(t, col, ex) { return '<g transform="translate(-576 -540) scale(2.8)">' + roomZ(t, col) + (ex || "") + '</g>'; }
// كاميرات: HB زيزو من راسه لوسطه، FB زيزو كله. SC يثبّت الرسم على الشاشة مهما الكاميرا اتحركت، وPT مكان نقطة من الجسم على الشاشة
var HB = [320, 118, 0.68], FB = [320, 640, 0.36], MB = [320, 158, 0.64];
function mixK(A, B, k) { return A.map(function (v, i) { return i === 2 ? v * Math.pow(B[2] / v, k) : lerp(v, B[i], k); }); }
function SC(K, inner) { var z = 1 / K[2]; return '<g transform="translate(' + (K[0] - 320 * z).toFixed(2) + ' ' + (K[1] - 522.5 * z).toFixed(2) + ') scale(' + z.toFixed(5) + ')">' + inner + '</g>'; }
function PT(K, x, y) { return [320 + (x - K[0]) * K[2], 522.5 + (y - K[1]) * K[2]]; }
function zB(o, t) {
  o = o || {}; var s = zDefs(), dm = o.dim || 0, g = "", br = Math.sin(t * 2) * 1.6, W = ZW;
  if (!o.bare) s += zRoom(t, o.room, o.rex);
  g += '<rect x="-100" y="0" width="840" height="1200" fill="url(#zC)"/>';
  for (var i = 0; i < 4; i++) g += '<path d="M' + (300 - i * 6) + ' ' + (120 + i * 78) + ' C200 ' + (96 + i * 78) + ' 90 ' + (130 + i * 84) + ' -10 ' + (240 + i * 90) + ' M' + (340 + i * 6) + ' ' + (120 + i * 78) + ' C440 ' + (96 + i * 78) + ' 550 ' + (130 + i * 84) + ' 650 ' + (240 + i * 90) + '" stroke="#f7e6d3" stroke-width="20" fill="none" stroke-linecap="round" opacity=".6"/>';
  var b = gutT([[500, 812], [580, 850], [560, 920], [440, 912], [320, 926], [190, 900], [90, 930], [100, 1000], [240, 1002], [400, 990], [540, 1004], [620, 1060]], 54, GUTC);
  b += shape("M296 754 C300 716 350 700 400 704 C470 708 520 660 588 646 C612 650 608 682 584 696 C520 730 470 760 400 762 C350 764 318 784 296 754 Z", "#eccd90", true, 2.6);
  b += gutT(ZDU, 66, GUTC, "#f8dccf") + shape(ZSTO, "url(#zS)", false, 3.4) + P_("M494 306 C516 380 520 470 484 556 M540 280 C574 372 566 470 514 574", "#b56b58", 2.6, ' opacity=".7"') + shine("M574 330 C586 400 574 470 548 520", 12, 0.35);
  g += op(1 - dm, b) + (o.behind || "");
  g += glw(300, 320, 380, 230, "zO", (o.liv || 0) * (0.8 + 0.2 * Math.sin(t * 5)));
  g += G(0, br, 1, '<path d="' + ZLIV + '" fill="url(#zL)" stroke="' + INK + '" stroke-width="3.6" stroke-linejoin="round"/><path d="' + ZLIV + '" fill="url(#hatch)" opacity=".5"/>' + shine("M100 320 C118 256 180 220 262 212", 15, 0.32) + P_("M412 184 C426 240 424 292 412 338", "#74301f", 3.4));
  var dc = "#b9c65c";
  g += tube(ZHA, 17, dc) + tube(ZHB, 17, dc) + (o.noG ? tube([[322, 464], ZJ], 12, dc) : tube(ZCY, 12, dc)) + tube(ZCB, 20, dc);
  [ZHA, ZHB].forEach(function (P) { g += '<path d="' + smooth(P) + '" stroke="#eef3c4" stroke-width="8" fill="none"/>'; }); g += '<path d="' + smooth(ZCB) + '" stroke="#eef3c4" stroke-width="11" fill="none"/>' + (o.noG ? "" : '<path d="' + smooth(ZCY) + '" stroke="#eef3c4" stroke-width="5.5" fill="none"/>');
  if (o.noG || o.clip > 0) { var ck = o.clip == null ? 1 : o.clip; g += [0, 1].map(function (i) { var x = 306 + i * 13, y = 453 + i * 7, z = lerp(26, 13, ck); return op(ck * 3, P_("M" + f(x + 5) + " " + f(y - z) + " L" + f(x - 7) + " " + f(y + z), INK, 9) + P_("M" + f(x + 5) + " " + f(y - z) + " L" + f(x - 7) + " " + f(y + z), "#dfe4e8", 5)); }).join(""); }
  g += circle(296, 726, 15, "#d98f6d", false, 2.6) + circle(296, 726, 3 + 7 * (o.open || 0), (o.open || 0) > 0.3 ? BL : INK, false, 0);
  if (o.dash > 0) g += op(o.dash, '<g transform="translate(' + ZN[0] + ' ' + ZN[1] + ') rotate(' + ZR + ') scale(' + ZS + ')"><path d="' + zGp(1, 1) + '" fill="#fbf4e4" fill-opacity=".5" stroke="' + ORANGE + '" stroke-width="5" stroke-dasharray="13 10" stroke-dashoffset="' + f(-t * 14) + '"/></g>');
  var gk = o.gOp == null ? 1 : o.gOp;
  if (gk > 0) g += op(gk, '<g transform="translate(' + f(ZN[0] + (o.gx || 0)) + ' ' + f(ZN[1] + (o.gy || 0)) + ') rotate(' + f(ZR + (o.gr || 0)) + ') scale(' + (ZS * (o.gs || 1)).toFixed(3) + ')">' + glw(0, 100, 150, 170, "zG", (o.hl || 0) * (0.8 + 0.2 * Math.sin(t * 5))) + zG(o, t) + '</g>');
  g += o.over || "";
  s += o.bare ? g : onZ(g, t, o);
  return s + (o.top || "");
}
function bf(P, t, n, sp, r, m) { return flow(P, t, n, BL, sp, r, m, BD); }
function dripP(P, t, n, sp, m, s) { var g = ""; for (var i = 0; i < n; i++) { var p = wrap(t * sp + i / n, 0, 1); if (p <= (m == null ? 1 : m)) { var q = along(P, p); g += dropZ(q[0], q[1], s || 0.42, BL); } } return g; }
function fatD(t, k, r, a) { var P = ZDU.slice(1), g = ""; for (var i = 0; i < 8; i++) { var q = along(P, clamp((a || 0.1) + i * 0.105)); g += fatZ(q[0] + 7 * Math.sin(t * 2 + i * 2), q[1] + 6 * Math.cos(t * 1.7 + i), r * (0.8 + 0.4 * hash(i))); } return op(k, g); }
// كمتراية
function pear(x, y, s, t) { return G(x, y, s, shape(smooth([[-4, -96], [-26, -70], [-34, -30], [-66, 18], [-62, 74], [-24, 100], [0, 96], [24, 100], [62, 74], [66, 18], [34, -30], [26, -70], [-4, -96]]) + " Z", "#c5cf4e", true, 3.6) + shine("M-40 30 C-46 52 -40 70 -26 80", 9, 0.6) + P_("M0 -92 C0 -112 6 -124 14 -132", "#6b4526", 8) + shape("M8 -116 C30 -146 60 -140 74 -122 C52 -104 26 -104 8 -116 Z", "#6f9a3a", true, 3) + [[20, 20], [34, 50], [8, 60], [-8, 20]].map(function (q) { return circle(q[0], q[1], 2.6, "#7c8a2a", false, 0); }).join(""), 4 * Math.sin(t * 2)); }
// ── خريطة الأمعاء: كبد فوق، أمعاء دقيقة في النص، قولون حواليها. red تهيّج، bile وصول العصارة ──
var CO = [[128, 850], [122, 740], [118, 620], [128, 516], [190, 486], [320, 520], [450, 486], [512, 516], [522, 620], [520, 740], [506, 850], [440, 910], [366, 900], [330, 950], [330, 1050]];
var SI = [[352, 470], [350, 560], [250, 580], [210, 630], [300, 650], [420, 620], [440, 680], [320, 712], [214, 704], [216, 770], [330, 776], [434, 760], [430, 828], [320, 836], [214, 842], [150, 850]];
function zMap(o, t) {
  var sh = (o.red || 0) * 4 * Math.sin(t * 24), g = zDefs() + zRoom(t, o.room), c = '<rect x="-100" y="0" width="840" height="1200" fill="url(#zC)"/>', d = smooth(CO), cc = mixC("#dc9a84", "#e0503c", o.red || 0);
  c += G(66, 66, 0.8, '<path d="' + ZLIV + '" fill="url(#zL)" stroke="' + INK + '" stroke-width="4"/>' + shine("M100 320 C118 256 180 220 262 212", 15, 0.32) + P_("M412 184 C426 240 424 292 412 338", "#74301f", 3.4));
  c += tube([[300, 330], [340, 372], [352, 420], [352, 470]], 15, "#b9c65c");
  c += gutT(SI, 46, GUTC, "#f6d3c6");
  if (o.bile > 0) c += '<path d="' + smooth(SI) + '" stroke="' + BL + '" stroke-width="15" fill="none" stroke-linecap="round" opacity=".8" stroke-dasharray="' + f(1750 * clamp(o.bile)) + ' 3000"/>' + bf(SI, t, 22, 0.14, 7, clamp(o.bile));
  var hs = ""; for (var i = 0; i < 34; i++) { var q = along(CO, i / 33), r = along(CO, Math.min(1, i / 33 + 0.01)), a = Math.atan2(r[1] - q[1], r[0] - q[0]) + 1.571; hs += '<circle cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" r="' + f(37 + (o.red || 0) * 3 * Math.sin(t * 9 + i)) + '" fill="' + INK + '"/>'; }
  var hf = ""; for (i = 0; i < 34; i++) { q = along(CO, i / 33); hf += '<circle cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" r="' + f(33.6 + (o.red || 0) * 3 * Math.sin(t * 9 + i)) + '" fill="' + cc + '"/>'; }
  c += G(sh, 0, 1, hs + hf + '<path d="' + d + '" stroke="#fff" stroke-width="13" fill="none" stroke-linecap="round" opacity=".28"/>' + P_(d, mixC("#a85e4c", "#8a1f14", o.red || 0), 3, ' stroke-dasharray="26 22" opacity=".7"')
    + (o.cb > 0 ? '<path d="' + d + '" stroke="' + BL + '" stroke-width="16" fill="none" stroke-linecap="round" opacity=".85" stroke-dasharray="' + f(1500 * o.cb) + ' 3000"/>' : "") + (o.wat > 0 ? op(o.wat, [0, 1, 2, 3, 4, 5, 6, 7, 8].map(function (j) { var p = wrap(t * 0.3 + j / 9, 0, 1), z = along(CO, p); return dropZ(z[0], z[1], 0.5, WATC); }).join("")) : ""));
  return g + onZ(c + (o.over || ""), t, o) + (o.top || "");
}
// ── نفق الأمعاء بالعرض ──
function zTun(t) {
  var s = zDefs() + '<rect x="-700" y="-700" width="2040" height="2500" fill="#f9e4d6"/>', i, a = "M-200 -300 L-200 330", b = "M-200 1300 L-200 790";
  for (i = 0; i < 14; i++) { var x = -170 + i * 72, y = 330 + 8 * Math.sin(t * 2 + i), z = 790 + 8 * Math.sin(t * 2 + i + 1); a += " C" + f(x) + " " + f(y + 46) + " " + f(x + 40) + " " + f(y + 46) + " " + f(x + 42) + " " + f(y); b += " C" + f(x) + " " + f(z - 46) + " " + f(x + 40) + " " + f(z - 46) + " " + f(x + 42) + " " + f(z); }
  a += " L900 -300 Z"; b += " L900 1300 Z";
  return s + shape(a, GUTC, true, 3.6) + shape(b, GUTC, true, 3.6) + '<path d="M-200 262 Q320 280 860 262 M-200 860 Q320 842 860 860" stroke="#c2705c" stroke-width="7" fill="none" opacity=".7"/>';
}
function enzZ(x, y, s, m, fl) { var r = (10 + 32 * m) * Math.PI / 180, p = f(Math.cos(r) * 46) + " ", q = f(Math.sin(r) * 46); return G(x, y, s, '<g transform="scale(' + (fl ? -1 : 1) + ' 1)">' + shape("M" + p + "-" + q + " A46 46 0 1 0 " + p + q + " L4 0 Z", "#5d86b0", true, 3.4) + shine("M-26 -22 A34 34 0 0 1 -6 -34", 6, 0.6) + '</g>'); }
// ── أكل ──
function chick(x, y, s, r) { return G(x, y, s, shape("M52 8 L96 26 C104 22 116 28 112 38 C118 46 106 56 98 48 L46 34 Z", "#f6efdc", false, 3) + shape("M-70 -8 C-72 -50 -22 -64 14 -48 C48 -34 72 -6 60 24 C50 48 6 52 -26 44 C-54 38 -70 18 -70 -8 Z", "#c8762f", true, 3.4) + P_("M-46 -20 q10 -14 24 -8 M-20 10 q14 -10 28 2 M14 -20 q14 -4 20 8 M-44 14 q8 8 18 4", "#8a4a18", 3) + shine("M-50 -24 C-38 -44 -14 -48 4 -42", 7, 0.45), r); }
function fries(x, y, s) { var g = ""; [[-40, -8], [-26, 5], [-12, -4], [2, 7], [16, -6], [30, 6], [42, -3]].forEach(function (q, i) { g += '<g transform="rotate(' + q[1] * 1.6 + ' ' + q[0] + ' 0)">' + R(q[0] - 7, -92 - (i % 3) * 14, 14, 100, "#f2c14e", 2.4, 2) + '</g>'; }); return G(x, y, s, g + shape("M-56 -20 Q0 4 56 -20 L44 74 H-44 Z", "#c8432e", true, 3.2) + shape("M-20 14 h40 v26 h-40 Z", "#fbf4e4", false, 2)); }
function plateS(x, y, w, inner) { return (inner || "") + G(x, y, 1, shape("M" + f(-w) + " -8 H" + f(w) + " C" + f(w * 0.86) + " 14 " + f(w * 0.6) + " 20 " + f(w * 0.42) + " 20 H" + f(-w * 0.42) + " C" + f(-w * 0.6) + " 20 " + f(-w * 0.86) + " 14 " + f(-w) + " -8 Z", "#fbf7ea", false, 3)); }
function steam(x, y, t, k) { var s = ""; for (var i = 0; i < 3; i++) { var p = wrap(t * 0.5 + i / 3, 0, 1); s += op(k * Math.sin(p * 3.14) * 0.7, P_("M" + f(x - 30 + i * 30) + " " + f(y - p * 60) + " q-12 -14 0 -28 t0 -28", "#fff", 6)); } return s; }
function broc(x, y, s) { return G(x, y, s, shape("M-12 10 L-16 60 H16 L12 10 Z", "#a9c56a", true, 3) + [[-32, 0, 26], [32, 0, 26], [0, -26, 32], [-16, 6, 22], [16, 6, 22]].map(function (q) { return circle(q[0], q[1], q[2], "#5f8f3a", true, 3); }).join("")); }
function carrot(x, y, s, r) { return G(x, y, s, P_("M-52 -4 q-26 -20 -34 -8 M-54 0 q-32 0 -36 10 M-52 4 q-18 18 -30 20", "#5f8f3a", 7) + shape("M-56 -20 C-40 -30 70 -10 92 0 C70 10 -40 30 -56 20 C-64 8 -64 -8 -56 -20 Z", "#e58436", true, 3.2) + P_("M-30 -20 v14 M0 18 v-12 M28 -12 v10", "#a8531a", 3), r); }
function cuc(x, y, s, r) { return G(x, y, s, circle(0, 0, 40, "#6f9a3a", false, 3.2) + circle(0, 0, 32, "#dbe9a8", false, 0) + [0, 1, 2, 3, 4, 5].map(function (i) { return '<ellipse cx="0" cy="-16" rx="4" ry="8" fill="#a9c46a" transform="rotate(' + i * 60 + ')"/>'; }).join(""), r); }
function oat(x, y, s, t) { var g = E(0, -4, 104, 26, "#f0dcb0", 3.2), i; for (i = 0; i < 22; i++) g += '<ellipse cx="' + f((hash(i) - 0.5) * 168) + '" cy="' + f(-5 + (hash(i + 30) - 0.5) * 26) + '" rx="10" ry="5" fill="' + (i % 2 ? "#dcbc7e" : "#f8ebc8") + '" stroke="#a8854a" stroke-width="1.6" transform="rotate(' + i * 40 + ' ' + f((hash(i) - 0.5) * 168) + ' ' + f(-5 + (hash(i + 30) - 0.5) * 26) + ')"/>'; return G(x, y, s, g + shape("M-106 -2 C-100 60 -60 90 0 90 C60 90 100 60 106 -2 C80 26 -80 26 -106 -2 Z", "#5d86a8", true, 3.4) + steam(0, -30, t, 1)); }
function plateTop(x, y, r, i, t) { var g = circle(4, 6, r, INK, false, 0) + circle(0, 0, r, "#fbf7ea", false, 3.4) + circle(0, 0, r * 0.72, "#f1ead6", false, 2), z = r / 100; return G(x, y, 1, '<g opacity="1">' + g + '</g>' + [chick(-6, 0, 0.62 * z, 20), broc(0, -4, 0.85 * z), E(0, 0, 50 * z, 38 * z, "#fdfaf0", 3) + circle(0, 0, 19 * z, "#f2b83c", false, 2.4), carrot(0, 0, 0.6 * z, -30), cuc(-18 * z, -8 * z, 0.62 * z, 0) + cuc(20 * z, 10 * z, 0.62 * z, 30)][i % 5]); }
// ── أوض ──
function roomZ(t, col) {
  var s = zDefs() + '<rect x="-700" y="-700" width="2040" height="1660" fill="' + (col || "#e9dcc0") + '"/>'; for (var i = -8; i < 17; i++) s += '<rect x="' + (i * 80) + '" y="-700" width="34" height="1660" fill="#fff" opacity=".16"/>';
  return s + '<rect x="-700" y="940" width="2040" height="900" fill="#b88a5e"/><rect x="-700" y="940" width="2040" height="900" fill="url(#hatch)" opacity=".6"/>' + line(-700, 940, 1340, 940, INK, 3.4) + R(-700, 916, 2040, 24, "#f4ecd8", 2.6);
}
function winZ(x, y, t) { return R(x, y, 170, 200, "#cfe4ec", 4, 6) + clipD("M" + (x + 3) + " " + (y + 3) + " h164 v194 h-164 Z", G(x + wrap(t * 14, -60, 230), y + 70, 1, '<path d="M0 20 c-20 0 -20 -26 0 -26 c4 -22 40 -22 44 0 c22 0 22 26 0 26 Z" fill="#fff"/>')) + line(x + 85, y, x + 85, y + 200, INK, 4) + line(x, y + 100, x + 170, y + 100, INK, 4); }
function plantZ(x, y, t) { return [-34, -16, 2, 18, 36].map(function (a, i) { return '<g transform="rotate(' + f(a + 2 * Math.sin(t * 1.5 + i)) + ' ' + x + ' ' + y + ')">' + shape("M" + x + " " + y + " c-22 -50 -16 -110 0 -140 c16 30 22 90 0 140 Z", i % 2 ? "#6f9a4a" : "#58823a", true, 2.6) + '</g>'; }).join("") + shape("M" + (x - 40) + " " + (y - 4) + " h80 l-12 76 h-56 Z", "#c8623f", true, 3); }
function tableZ(x0, x1, y) { return R(x0, y, x1 - x0, 24, "#9a6a3e", 3.4, 5) + R(x0 + 24, y + 24, 22, 960 - y, "#7d5430", 3) + R(x1 - 46, y + 24, 22, 960 - y, "#7d5430", 3); }
function stool(x, y) { return R(x - 52, y, 104, 20, "#c8623f", 3.2, 8) + R(x - 42, y + 20, 14, 955 - y - 20, "#7d5430", 2.8) + R(x + 28, y + 20, 14, 955 - y - 20, "#7d5430", 2.8); }
function lensP(x, y, r, k, inner, bg, px, py) { k = pop(k); if (k <= 0) return ""; return (px == null ? "" : [0.25, 0.5, 0.75].map(function (p, i) { return circle(lerp(px, x, p * 0.55), lerp(py, y, p * 0.55), 6 + i * 3, "#f3d9b4", false, 2.6); }).join("")) + G(x, y, k, lens(0, 0, r, inner, bg)); }
function mini(z, cx, cy, o, t) { return '<g transform="scale(' + z + ') translate(' + -cx + ' ' + -cy + ')">' + zB(Object.assign({ bare: 1 }, o), t) + '</g>'; }
// ── الحصان من الجنب، وشه لليمين. (x, y) نص الجسم ──
function hleg(P, c, back) { var g = "", W = back ? [40, 25, 17, 15] : [30, 22, 16, 15], i, L = [], R_ = []; for (i = 0; i < P.length; i++) { L.push([P[i][0] - W[i] / 2, P[i][1]]); R_.unshift([P[i][0] + W[i] / 2, P[i][1]]); } var e = P[P.length - 1]; return shape(smooth(L) + " L" + f(R_[0][0]) + " " + f(R_[0][1]) + smooth(R_).replace(/^M[^C]*/, " ") + " Z", c, false, 2.8) + shape("M" + f(e[0] - 9) + " " + f(e[1] - 2) + " h18 l8 20 h-32 Z", "#3a332c", false, 2.4); }
function horse(x, y, s, t, o) {
  o = o || {}; var g = "", c = "#a8683a", cd = "#8a5230", tl = 10 * Math.sin(t * 2.4), hd = 3 * Math.sin(t * 1.6);
  g += hleg([[-120, 0], [-104, 66], [-124, 118], [-120, 176]], cd, 1) + hleg([[78, 10], [84, 74], [82, 124], [84, 176]], cd);
  g += '<path d="M-176 -66 C-214 -50 ' + f(-216 + tl) + ' 20 ' + f(-206 + tl * 1.6) + ' 84 C' + f(-190 + tl) + ' 60 -176 20 -172 -30 Z" fill="#3a2a20" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>';
  var B = closed([[-20, -88], [-80, -80], [-138, -94], [-178, -64], [-182, -14], [-140, 24], [-60, 40], [20, 38], [84, 24], [122, -18], [128, -66], [70, -112], [30, -98]]);
  var N = "M44 -96 C84 -132 116 -176 148 -204 L186 -168 C172 -140 156 -96 130 -28 C104 -30 60 -50 44 -96 Z";
  g += shape(B, c, true, 3) + shape(N, c, true, 3) + '<path d="M58 -98 C92 -128 122 -170 150 -198 L176 -160 C160 -120 148 -80 124 -36 C96 -40 70 -60 58 -98 Z" fill="' + c + '"/>';
  g += shine("M-130 -76 C-100 -66 -60 -64 -20 -72", 10, 0.18) + P_("M-150 -40 C-130 -20 -124 4 -132 20 M92 -30 C84 -10 84 8 92 20", "#6e3f20", 2.6);
  g += hleg([[-146, 0], [-134, 66], [-158, 118], [-152, 178]], c, 1) + hleg([[100, 6], [104, 74], [102, 124], [104, 178]], c);
  // الراس
  var J = o.chew ? 4 * Math.abs(Math.sin(t * 6)) : 0;
  g += '<g transform="translate(166 -192) rotate(' + f(hd) + ')">' + shape("M-22 -14 C-24 -34 -14 -46 -6 -48 C2 -36 4 -24 0 -12 Z", cd, false, 2.4) + shape("M14 " + f(48 + J) + " C30 " + f(58 + J) + " 58 " + f(74 + J) + " 76 " + f(78 + J) + " C84 " + f(74 + J) + " 84 68 78 62 L20 34 Z", cd, false, 2.6)
    + shape("M-20 -10 C-4 -26 18 -20 30 -2 C44 20 72 40 92 52 C100 60 98 76 84 78 C66 78 40 66 20 58 C-4 52 -26 30 -20 -10 Z", c, true, 3) + shape("M6 -14 C2 -34 10 -48 18 -52 C26 -40 26 -24 20 -12 Z", c, false, 2.6)
    + shape("M12 -14 C22 -10 34 12 36 26 C26 20 14 4 12 -14 Z", "#f6efe0", false, 1.6) + circle(20, 14, 5.6, "#1d1712", false, 1.6) + circle(22, 12, 1.8, "#fff", false, 0) + E(86, 60, 4, 3, "#3a2016", 0) + P_("M62 70 Q74 70 86 74", INK, 2.4)
    + (o.chew ? P_("M78 78 q18 14 " + f(24 + J) + " 34 M72 80 q8 18 6 36 M80 76 q26 4 38 16", "#6f9a3a", 5) : "") + '</g>';
  g += shape("M172 -214 C150 -226 124 -196 96 -158 C72 -128 48 -112 30 -104 C50 -96 70 -96 84 -108 C88 -96 100 -100 104 -120 C112 -112 120 -120 120 -140 C132 -134 138 -146 138 -162 C150 -160 158 -174 158 -190 C168 -190 176 -202 172 -214 Z", "#3a2a20", false, 2.6);
  return G(x, y, s, g);
}
function meadow(t) {
  var s = zDefs() + '<rect x="-700" y="-700" width="2040" height="1500" fill="#cfe3e6"/>' + G(500, 250, 1, circle(0, 0, 50, "#f3cf63", false, 3)) + [[0, 230], [320, 330]].map(function (q, i) { return G(wrap(q[0] + t * 10, -160, 760), q[1], 1.5, '<path d="M0 20 c-20 0 -20 -26 0 -26 c4 -22 40 -22 44 0 c22 0 22 26 0 26 Z" fill="#fff" stroke="' + INK + '" stroke-width="1.6"/>'); }).join("");
  s += shape("M-700 640 C-300 540 0 620 240 580 C480 540 800 620 1340 560 V1700 H-700 Z", "#a9c27a", true, 3) + shape("M-700 800 C-200 760 300 820 1340 780 V1700 H-700 Z", "#8fb05c", true, 3);
  for (var i = 0; i < 34; i++) { var x = -80 + hash(i) * 800, y = 830 + hash(i + 50) * 220, w = 4 * Math.sin(t * 2 + i); s += P_("M" + f(x) + " " + f(y) + " q" + f(-6 + w) + " -14 " + f(-9 + w) + " -26 M" + f(x) + " " + f(y) + " q" + f(w) + " -18 " + f(2 + w) + " -32 M" + f(x) + " " + f(y) + " q" + f(6 + w) + " -12 " + f(12 + w) + " -22", "#55782f", 3.4); }
  return s;
}
// زيزو: وقفات
var ZP = {
  HOLD: { tr: -90, th1: 93, sh1: 90, th2: 85, sh2: 90, ua1: 124, fa1: 8, ua2: 92, fa2: 40, hd: 6 },
  SITF: { tr: -86, th1: 2, sh1: 90, th2: 6, sh2: 92, ua1: 62, fa1: -22, ua2: 70, fa2: -10, hd: 0 },
  THINK: { tr: -90, th1: 92, sh1: 90, th2: 86, sh2: 90, ua1: 62, fa1: -78, ua2: 100, fa2: 60, hd: -8 },
  HURT: { tr: -76, th1: 86, sh1: 98, th2: 74, sh2: 102, ua1: 116, fa1: 14, ua2: 96, fa2: 22, hd: 18 },
  RUN: { tr: -76, th1: 40, sh1: 110, th2: 122, sh2: 170, ua1: 150, fa1: 60, ua2: 30, fa2: -50, hd: 0 },
  RUN2: { tr: -76, th1: 122, sh1: 170, th2: 40, sh2: 110, ua1: 30, fa1: -50, ua2: 150, fa2: 60, hd: 0 },
  POINT: { tr: -90, th1: 92, sh1: 90, th2: 86, sh2: 90, ua1: 20, fa1: -20, ua2: 96, fa2: 100, hd: 0 }
};
function ZZo(o) { return Object.assign({ who: "zizo" }, o || {}); }
// من فيديو night-body: الشباك والمنبه
function skyWin(x, y, w, h, t, k) {
  var g = R(x, y, w, h, mix("#1d2540", "#a9d3e6", k), 0) + '<rect x="' + x + '" y="' + f(y + h * 0.5) + '" width="' + w + '" height="' + f(h * 0.5) + '" fill="' + mix("#2a3358", "#f8dfa6", k) + '" opacity=".8"/>', my = y + 74 + k * h, sy = y + h + 60 - k * h * 0.72;
  for (var i = 0; i < 14; i++) g += op((1 - k) * (0.4 + 0.6 * Math.abs(Math.sin(t * 1.3 + i * 1.7))), circle(x + 12 + hash(i) * (w - 24), y + 12 + hash(i + 9) * (h * 0.65), 2.6, "#fff8d8", false, 0));
  g += '<circle cx="' + (x + w * 0.7) + '" cy="' + f(my) + '" r="70" fill="url(#glowW)" opacity="' + f(0.4 * (1 - k)) + '"/>' + '<path d="M' + (x + w * 0.7 + 6) + ' ' + f(my - 30) + ' A32 32 0 1 0 ' + (x + w * 0.7 + 32) + ' ' + f(my + 10) + ' A26 26 0 0 1 ' + (x + w * 0.7 + 6) + ' ' + f(my - 30) + ' Z" fill="#f6e7a8" stroke="' + INK + '" stroke-width="2"/>';
  g += '<circle cx="' + (x + w * 0.36) + '" cy="' + f(sy) + '" r="110" fill="url(#glowW)"/>' + circle(x + w * 0.36, sy, 36, "#f7c64a", true, 2.4);
  var H = [[0, 60, 80], [54, 46, 120], [96, 60, 66], [150, 44, 104], [190, 70, 58]]; H.forEach(function (b) { g += R(x + b[0] * w / 250, y + h - b[2] * h / 300, b[1] * w / 250 + 2, b[2], mix("#141a30", "#b98d74", k), 1.6); });
  return R(x - 16, y - 16, w + 32, h + 32, "#e8dcc2", 3, 6) + clipD("M" + x + " " + y + " h" + w + " v" + h + " h" + (-w) + " Z", g) + R(x, y, w, h, "none", 2.6) + line(x + w / 2, y, x + w / 2, y + h, "#e8dcc2", 9) + line(x, y + h * 0.46, x + w, y + h * 0.46, "#e8dcc2", 9) + R(x - 34, y + h + 14, w + 68, 18, "#e8dcc2", 2.8, 4);
}
function alarm(x, y, s, t, ringing, hh) {   // hh الساعة بالأرقام
  var a = ringing ? Math.sin(t * 60) * 7 : 0, h = hh == null ? 7 : hh, g = "", ha = h / 12 * 6.283 - 1.571, ma = (h % 1) * 6.283 - 1.571;
  g += P_("M-24 40 L-34 58 M24 40 L34 58", INK, 8) + E(-28, -40, 19, 15, ORANGE, 2.4, ' transform="rotate(-35 -28 -40)"') + E(28, -40, 19, 15, ORANGE, 2.4, ' transform="rotate(35 28 -40)"') + circle(0, 0, 48, ORANGE, true, 2.8) + circle(0, 0, 37, "#f8f2e4", false, 2.2);
  for (var i = 0; i < 12; i++) { var b = i / 12 * 6.283; g += line(Math.cos(b) * 29, Math.sin(b) * 29, Math.cos(b) * 33, Math.sin(b) * 33, INK, 2.2); }
  g += line(0, 0, Math.cos(ha) * 17, Math.sin(ha) * 17, INK, 5) + line(0, 0, Math.cos(ma) * 26, Math.sin(ma) * 26, INK, 3.4) + circle(0, 0, 3.4, INK, false, 0);
  var o_ = G(x, y, s, g, a);
  if (ringing) for (i = 0; i < 3; i++) o_ += op(0.4 + 0.6 * Math.abs(Math.sin(t * 12 + i)), P_("M" + f(x - (62 + i * 13) * s) + " " + f(y - 34 * s) + " q" + f(-12 * s) + " " + f(26 * s) + " 0 " + f(52 * s) + " M" + f(x + (62 + i * 13) * s) + " " + f(y - 34 * s) + " q" + f(12 * s) + " " + f(26 * s) + " 0 " + f(52 * s), ORANGE, 3.6));
  return o_;
}
// ══ فيديو الأكل والنوم: راجل جديد (شعر كستنائي وشنب)، قطاع جنبي لجسمه BODY()، وجسم من قدام FRONT() ══
var CHN = "#7b4a2b", CHND = "#5a3419", GSH = "#6d9a63", GSHD = "#527a4b", NPA = "#5a6079", NPAD = "#454a60", ACID = "#c3cf3a", ACIDD = "#8f9c1e", MASH = "#d8a45c", WALLS = "#e6a795", WALLSD = "#c9786a", SALV = "#7fc0e6";
var _headR = headR, _person = person;
headR = function (o, rot) {   // الراس الجديدة: نفس الوش، شعر كستنائي مرجّع لورا وشنب
  if (o.who !== "sam") return _headR(o, rot);
  var g = _headR(Object.assign({}, o, { who: "nw", beard: 0 }), rot).replace(/<circle[^>]*r="4\.4"[^>]*\/>/g, "").split(HAIRC).join(CHND);
  var h = '<path d="M-10.6 3 C-13.8 -3 -13.6 -12 -8 -16.6 C-2 -21.4 8 -21 13.4 -14.6 C14.4 -13 14 -11.6 12.6 -11.4 C7 -13.6 2.4 -11.6 0.6 -7.6 C-0.6 -5 -3.4 -5.4 -4 -2.6 C-4.6 0 -6 3.6 -8.4 4.4 Z" fill="' + CHN + '" stroke="' + INK + '" stroke-width="1.3" stroke-linejoin="round"/><path d="M11 -15 C5 -18.6 -4 -17 -8.6 -10 M7 -14.6 C2 -15.6 -4 -12.6 -6.6 -6" stroke="' + CHND + '" stroke-width="1.1" fill="none" stroke-linecap="round"/>';
  h += '<path d="M8.6 5.6 C10 4 12.4 3.8 14.2 5.4 C13.6 6.8 10.6 7 8.6 5.6 Z" fill="' + CHN + '" stroke="' + INK + '" stroke-width=".7"/>';
  return g.slice(0, -4) + h + "</g>";
};
person = function (x, y, s, P, o) {
  if (!o || o.who !== "sam") return _person(x, y, s, P, o);
  return _person(x, y, s, P, Object.assign({ belly: 0.55, belt: 0 }, o)).split(SHIRT).join(GSH).split("#44698c").join(GSHD).split(PANTS).join(NPA).split("#333e4e").join(NPAD);
};
function SAM(o) { return Object.assign({ who: "sam" }, o || {}); }
function thin(s, k) { return s.replace(/stroke-width="([\d.]+)"/g, function (a, v) { return 'stroke-width="' + (v * k).toFixed(2) + '"'; }); }   // خطوط أرفع لما الرسمة تكبر
function dense(P, n) { var o = [], i, j; n = n || 8; for (i = 0; i < P.length - 1; i++) { var a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(P.length - 1, i + 2)]; for (j = 0; j < n; j++) { var t = j / n, t2 = t * t, t3 = t2 * t; o.push([0, 1].map(function (q) { return 0.5 * (2 * b[q] + (c[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * t2 + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * t3); })); } } o.push(P[P.length - 1]); return o; }
function part_(P, a, b) { var o = [], i; for (i = 0; i <= 24; i++) o.push(along(P, lerp(a, b, i / 24))); return o; }
// قطعة أكل صغيرة
function bit(i, x, y, s, r) { return G(x, y, s, [circle(0, 0, 11, "#b5763a", false, 2), R(-10, -7, 20, 14, "#f0d9a0", 2, 4), shape("M-11 6 L0 -11 L11 6 Z", "#7fa04a", false, 2), circle(0, 0, 9, "#d8583c", false, 2), E(0, 0, 13, 7, "#f3e7c4", 2)][i % 5], r); }

// ── المعدة: مسار + سائل سطحه دايمًا أفقي مهما الجسم لف. o: lv (بُعد السطح عن النص، سالب = أملى)، rot، food، acid، sq (عصر)، t
function STOMA(path, cx, cy, t, o) {
  var rot = o.rot || 0, lv = o.lv == null ? -30 : o.lv, col = mix(MASH, ACID, o.acid == null ? 0.45 : o.acid), g = "", i, w = "M-260 " + f(lv);
  for (i = 0; i < 13; i++) w += " q10 " + f((i % 2 ? 1 : -1) * (4 + 2 * Math.sin(t * 3))) + " 20 0 t20 0"; w += " V320 H-260 Z";
  var liq = '<path d="' + w + '" fill="' + col + '" stroke="' + ACIDD + '" stroke-width="2.4" transform="translate(' + f(8 * Math.sin(t * 2)) + ' 0)"/>', n = Math.round(22 * (o.food == null ? 1 : o.food));
  for (i = 0; i < n; i++) { var x = (hash(i) - 0.5) * 210 + 9 * Math.sin(t * 1.7 + i * 2), y = lv + 16 + hash(i + 40) * (104 - lv) + 7 * Math.cos(t * 2.1 + i); liq += bit(i, x, y, 0.95 - 0.25 * hash(i + 9), i * 50 + t * 24 * (i % 2 ? 1 : -1)); }
  for (i = 0; i < 9; i++) { var p = wrap(t * 0.5 + hash(i + 5), 0, 1); liq += op((1 - p) * 0.9, circle((hash(i + 60) - 0.5) * 190, lerp(100, lv, p), 3 + 4 * hash(i), "#eef2a0", false, 1.3)); }
  g += '<path d="' + path + '" fill="' + WALLS + '" stroke="' + INK + '" stroke-width="30" stroke-linejoin="round"/><path d="' + path + '" fill="none" stroke="' + WALLS + '" stroke-width="24" stroke-linejoin="round"/><path d="' + path + '" fill="none" stroke="' + WALLSD + '" stroke-width="5" stroke-linejoin="round"/>';
  g += clipD(path, '<rect x="-400" y="-400" width="800" height="800" fill="#f7dccf"/>' + '<g transform="translate(' + cx + ' ' + cy + ') rotate(' + f(-rot) + ')">' + liq + '</g>') + '<path d="' + path + '" fill="none" stroke="' + INK + '" stroke-width="2.4"/>';
  if (o.sq) { var k = o.sq * (1 + 0.035 * Math.sin(t * 6)); g = '<g transform="translate(' + cx + ' ' + cy + ') scale(' + f3(1 - 0.05 * k + 0.05 * k * Math.sin(t * 6)) + ' ' + f3(1 - 0.05 * k * Math.sin(t * 6)) + ') translate(' + -cx + ' ' + -cy + ')">' + g + '</g>'; }
  return g;
}
function f3(v) { return v.toFixed(4); }
// العضلة البوابة عند (0,0) والمريء رأسي: op 0 مقفولة .. 1 مفتوحة
function GATE(x, y, op_, t, hot) {
  var d = 14 + 12 * op_, g = hot ? '<circle r="' + f(62 + 6 * Math.sin(t * 7)) + '" fill="url(#glowO)" opacity="' + f(hot) + '"/>' : "";
  [-1, 1].forEach(function (s) { g += E(s * d, 0, 14, 25, "#c4503f", 2.6) + P_("M" + f(s * (d - 6)) + " -14 q" + 3 * s + " 14 0 28 M" + f(s * d) + " -18 q" + 4 * s + " 18 0 36 M" + f(s * (d + 6)) + " -14 q" + 4 * s + " 14 0 28", "#e99a8a", 1.9); });
  return G(x, y, 1, g);
}

// ══ القطاع الجنبي للجسم: واقف وشه لليمين، والأصل (0,0) عند البوابة. rot = -90 نايم على ضهره والراس شمال ══
var TOR = "M-58 -352 C-104 -334 -132 -280 -138 -196 C-142 -110 -126 -50 -122 30 C-118 110 -132 170 -128 262 L132 262 C142 210 158 160 158 100 C158 30 136 -30 128 -90 C126 -170 124 -250 96 -304 C82 -332 62 -348 40 -352 Z";
var CUTW = "M-46 -330 C-86 -312 -110 -264 -115 -190 C-119 -110 -103 -50 -99 30 C-96 100 -106 160 -104 226 L110 226 C120 190 134 150 134 100 C134 34 113 -26 105 -86 C103 -166 101 -240 76 -290 C66 -310 50 -326 30 -330 Z";
var ESOB = dense([[84, -430], [44, -432], [8, -420], [-12, -386], [-22, -330], [-34, -230], [-32, -120], [-28, -8]]);
var STB = "M-45 4 C-48 26 -62 40 -58 80 C-52 142 -14 186 34 190 C96 194 128 142 124 76 C120 10 82 -30 30 -24 C6 -20 -8 -10 -12 4 Z", STC_ = [35, 82];
function bigHead(o) { return G(8, -468, 6.3, thin(headR(Object.assign({ who: "sam" }, o), o.hr || 0), 0.4)); }
// o: rot, lv, food, acid, sq, gate, reflux (0..1 الحمض طالع في المريء), bolus (0..1 لقمة نازلة), spit (عدد نقط الريق), eyes, mouth, burn, hotG, noFluid
function HRT() { return P_("M-14 -26 V-62", INK, 15) + P_("M-14 -26 V-62", "#6f8fbf", 10.5) + P_("M4 -24 C0 -62 32 -66 36 -38", INK, 17) + P_("M4 -24 C0 -62 32 -66 36 -38", "#d8604f", 12) + shape("M-32 -10 C-36 -34 -10 -40 4 -30 C22 -40 44 -26 42 -2 C40 22 26 42 14 50 C-8 40 -28 18 -32 -10 Z", "#c4473d", true, 2.6) + P_("M2 -26 C10 -4 8 18 16 44 M8 0 q12 4 22 -4", "#8f2f29", 2.6); }
function BODY(x, y, s, t, o) {
  o = o || {}; var rot = o.rot || 0, br = Math.sin(t * 1.6) * 2, g = "", i, P, inn = "";
  g += shape("M-126 250 C-134 380 -120 560 -100 1500 L64 1500 C96 600 134 420 134 250 Z", NPA, true, 3.4) + P_("M10 330 C6 500 -4 700 -10 900", NPAD, 3);
  g += '<path d="M-58 -424 C-52 -390 -56 -360 -70 -336 L52 -336 C44 -356 40 -374 44 -400 Z" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="3"/>';
  if (o.arm) g += limb2([62, -268], [170, -120], [186, 24], 62, 50, 38, GSHD) + G(186, 30, 3.7, thin(handR([0, 0], 88, SKINB), 0.55));
  g += bigHead({ eyes: o.eyes, mouth: o.mouth, hr: o.hr });
  g += shape(TOR, GSH, true, 3.6) + P_("M-60 -350 C-30 -334 14 -334 42 -350", GSHD, 9);
  // جوه الجسم
  inn += '<rect x="-300" y="-500" width="700" height="1000" fill="#f8dcc8"/><rect x="-300" y="-500" width="700" height="1000" fill="url(#hatch)" opacity=".35"/>';
  for (i = 0; i < 13; i++) inn += R(-100 + 5 * Math.sin(i * 0.5), -326 + i * 44, 30, 33, "#f6eed8", 2.2, 6) + R(-97 + 5 * Math.sin(i * 0.5), -292 + i * 44, 24, 9, "#a9c4c8", 1.4, 3);
  inn += shape("M22 -322 C74 -300 100 -220 98 -110 C98 -76 70 -60 26 -54 C2 -52 -6 -70 -4 -100 C-2 -180 -8 -300 22 -322 Z", "#eeb3ab", true, 2.6) + P_("M20 -270 C34 -220 36 -150 62 -110 M34 -200 q20 4 32 -14 M42 -150 q-16 10 -20 34", "#d28f88", 3);
  inn += G(48, -128, 1 + 0.04 * Math.sin(t * 7), HRT());
  inn += '<path d="M-110 24 C-90 -30 -60 -42 -28 -44 C30 -60 96 -44 118 0" stroke="' + INK + '" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M-110 24 C-90 -30 -60 -42 -28 -44 C30 -60 96 -44 118 0" stroke="#c65a4e" stroke-width="8" fill="none" stroke-linecap="round"/>';
  for (i = 0; i < 3; i++) inn += gutT([[-70, 196 + i * 26], [-20, 208 + i * 26], [50, 204 + i * 26], [118, 196 + i * 26]], 20, GUTC);
  inn += gutT([[24, 186], [-30, 196], [-64, 176], [-74, 204], [-40, 226]], 22, GUTC);
  g += clipD(CUTW, inn) + '<path d="' + CUTW + '" fill="none" stroke="' + INK + '" stroke-width="8"/><path d="' + CUTW + '" fill="none" stroke="#fbf4e4" stroke-width="4"/>';
  // المريء
  if (o.burn) g += '<ellipse cx="-20" cy="-190" rx="' + f(120 + 8 * Math.sin(t * 8)) + '" ry="190" fill="url(#zR)" opacity="' + f(clamp(o.burn) * 0.9) + '"/>';
  g += tube(ESOB, 34, WALLS) + P_(smooth(ESOB), WALLSD, 21) + P_(smooth(ESOB), "#f7dccf", 16);
  g += STOMA(STB, STC_[0], STC_[1], t, { rot: rot, lv: o.lv, food: o.food, acid: o.acid, sq: o.sq });
  var go = o.gate || 0;
  g += '<path d="M-28 -26 V20" stroke="#f7dccf" stroke-width="22" stroke-linecap="round"/>';
  if (o.reflux > 0) {
    P = part_(ESOB, 1, lerp(1, 0.16, clamp(o.reflux))); g += P_(poly(P), ACIDD, 15.5) + P_(poly(P), ACID, 12);
    for (i = 0; i < 12; i++) { var p = wrap((o.still ? 0.12 : 0.6) * t + i / 12, 0, 1), q = along(P, p); g += circle(q[0] + 3 * Math.sin(i * 4 + t * 4), q[1], 2.6 + (i % 3), "#f0f3a0", false, 1); }
    q = P[P.length - 1]; g += '<circle cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" r="' + f(26 + 4 * Math.sin(t * 9)) + '" fill="url(#zG)"/>' + circle(q[0], q[1], 8.5, ACID, false, 2);
  }
  if (o.spit) for (i = 0; i < o.spit; i++) { p = wrap(t * (o.sps || 0.42) + i / o.spit, 0, 1); q = along(ESOB, p); g += op(Math.min(1, p * 8, (1 - p) * 8), dropZ(q[0], q[1], 0.46, SALV)); }
  if (o.bolus != null && o.bolus >= 0 && o.bolus <= 1) { q = along(ESOB, o.bolus); g += circle(q[0], q[1], 15, "#c98a45", true, 2.6) + circle(q[0] - 4, q[1] - 4, 4, "#f0d9a0", false, 0); }
  g += GATE(-28, -20, go, t, o.hotG);
  if (o.over) g += o.over;
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(rot) + ') scale(' + f3(s) + ')">' + g + '</g>';
}
function BP2(x, y, s, rot, p) { var a = rot * Math.PI / 180; return [x + s * (p[0] * Math.cos(a) - p[1] * Math.sin(a)), y + s * (p[0] * Math.sin(a) + p[1] * Math.cos(a))]; }

// ══ نفس الراجل من قدام، والأصل عند البوابة. rot = 90 نايم على جنبه الشمال والراس يمين ══
var STF = "M-9 4 C-6 34 16 52 6 92 C-4 122 -44 126 -78 120 L-78 156 C-34 178 62 190 114 134 C160 84 166 -20 122 -62 C86 -94 34 -70 24 -14 L23 4 Z";
var ESOF = dense([[0, -372], [0, -300], [3, -200], [7, -100], [7, -6]]);
var TOF = "M-46 -330 C-110 -318 -168 -304 -178 -250 C-170 -160 -150 -80 -146 0 C-142 90 -152 170 -150 262 L150 262 C152 170 142 90 146 0 C150 -80 170 -160 178 -250 C168 -304 110 -318 46 -330 Z";
var CUTF = "M-38 -304 C-90 -294 -132 -276 -138 -236 C-134 -150 -122 -80 -118 0 C-114 90 -120 160 -118 226 L124 226 C128 160 134 90 136 0 C138 -80 146 -150 146 -236 C132 -276 90 -294 38 -304 Z";
function FRONT(x, y, s, t, o) {
  o = o || {}; var rot = o.rot || 0, g = "", inn = "", i, sm = o.smile == null ? 1 : o.smile;
  g += shape("M-148 250 C-150 420 -120 700 -110 1500 L110 1500 C120 700 150 420 148 250 Z", NPA, true, 3.4) + P_("M0 330 V1200", NPAD, 4);
  g += '<path d="M-40 -390 C-38 -350 -44 -336 -62 -322 C-20 -300 20 -300 62 -322 C44 -336 38 -350 40 -390 Z" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="3"/>';
  g += shape(TOF, GSH, true, 3.6);
  inn += '<rect x="-300" y="-500" width="700" height="1000" fill="#f8dcc8"/><rect x="-300" y="-500" width="700" height="1000" fill="url(#hatch)" opacity=".35"/>';
  [-1, 1].forEach(function (d) { inn += shape("M" + 22 * d + " -270 C" + 70 * d + " -300 " + 124 * d + " -220 " + 128 * d + " -110 C" + 126 * d + " -72 " + 80 * d + " -66 " + 34 * d + " -76 C" + 18 * d + " -120 " + 20 * d + " -220 " + 22 * d + " -270 Z", "#eeb3ab", true, 2.6); });
  inn += G(36, -136, 1 + 0.04 * Math.sin(t * 7), HRT());
  inn += '<path d="M-124 -26 C-90 -76 -30 -66 6 -48 C50 -80 110 -86 142 -40" stroke="' + INK + '" stroke-width="13" fill="none"/><path d="M-124 -26 C-90 -76 -30 -66 6 -48 C50 -80 110 -86 142 -40" stroke="#c65a4e" stroke-width="8" fill="none"/>';
  inn += shape("M-118 -14 C-90 -62 -30 -52 -8 -34 C-6 0 -40 40 -116 76 Z", LIVC, true, 2.8);
  for (i = 0; i < 2; i++) inn += gutT([[-90, 190 + i * 26], [-20, 204 + i * 26], [40, 196 + i * 26], [110, 204 + i * 26]], 21, GUTC);
  inn += gutT([[-78, 138], [-100, 160], [-90, 190]], 24, GUTC);
  g += clipD(CUTF, inn) + '<path d="' + CUTF + '" fill="none" stroke="' + INK + '" stroke-width="8"/><path d="' + CUTF + '" fill="none" stroke="#fbf4e4" stroke-width="4"/>';
  g += tube(ESOF, 32, WALLS) + P_(smooth(ESOF), WALLSD, 20) + P_(smooth(ESOF), "#f7dccf", 15);
  g += STOMA(STF, 60, 40, t, { rot: rot, lv: o.lv == null ? 6 : o.lv, food: o.food, acid: o.acid }) + '<path d="M7 -24 V18" stroke="#f7dccf" stroke-width="21" stroke-linecap="round"/>' + GATE(7, -18, 0, t, 0);
  // الراس من قدام
  var H = shape("M-72 -474 C-76 -424 -52 -376 0 -372 C52 -376 76 -424 72 -474 C72 -530 -72 -530 -72 -474 Z", SKINB, false, 3.4);
  H = E(-74, -462, 13, 21, SKINB, 3) + E(74, -462, 13, 21, SKINB, 3) + H + shape("M-78 -470 C-92 -540 -50 -584 6 -582 C64 -582 92 -536 78 -470 C70 -490 66 -508 52 -522 C20 -510 -20 -512 -44 -526 C-60 -512 -70 -492 -78 -470 Z", CHN, false, 3.2) + P_("M-40 -530 C-20 -556 20 -562 48 -528 M-60 -520 C-50 -556 -10 -574 26 -570", CHND, 3.4);
  var bl = o.eyes ? 1 : 0;
  [-1, 1].forEach(function (d) { H += P_("M" + (18 * d) + " -486 q" + (14 * d) + " -10 " + (30 * d) + " -2", CHND, 5.4); H += bl ? E(33 * d, -466, 12, 8, "#fff", 2.2) + circle(33 * d, -466, 5, "#3a2a20", false, 0) : P_("M" + (20 * d) + " -466 q" + (13 * d) + " 10 " + (27 * d) + " 0", INK, 3.4); H += E(44 * d, -434, 12, 7, "#f0a08e", 0, ' opacity=".6"'); });
  H += P_("M-2 -462 C-6 -446 -12 -440 -6 -434 q6 4 12 0", INK, 2.8) + shape("M0 -424 C-10 -430 -28 -426 -34 -414 C-20 -412 -8 -412 0 -416 C8 -412 20 -412 34 -414 C28 -426 10 -430 0 -424 Z", CHN, false, 2.2) + P_("M-15 -404 q15 " + f(14 * sm) + " 30 0", "#9a4a3a", 3.6);
  g += H;
  // الدراع اللي تحت: متني والإيد تحت الخد
  if (o.arm !== 0) g += limb2([-152, -258], [-182, -92], [-150, 66], 56, 47, 38, GSH) + G(-150, 72, 3.6, thin(handR([0, 0], 80, SKINB), 0.55)) + limb2([148, -270], [152, -392], [98, -452], 52, 44, 36, GSH) + G(92, -458, 2.9, thin(handR([0, 0], 222, SKINB), 0.55));
  if (o.over) g += o.over;
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(rot) + ') scale(' + f3(s) + (o.sy != null ? ' ' + f3(s) : '') + ')">' + g + '</g>';
}
// خلفية ليل وسرير كبير: Y سطح المرتبة، px مكان المخدة
function nightBed(t, Y, px, o) {
  o = o || {}; var s = zDefs() + '<rect x="-700" y="-700" width="2040" height="2600" fill="' + (o.wall || NW) + '"/>', i;
  for (i = 0; i < 16; i++) s += line(-700 + i * 130, -700, -700 + i * 130, 1200, "#fff", 2, ' opacity=".05"');
  if (o.win !== 0) s += skyWin(o.wx == null ? 390 : o.wx, 176, 170, 170, t, 0);
  s += R(-700, Y, 2040, 120, "#e9e4d6", 3.2, 10) + P_("M-700 " + (Y + 40) + " H1340", "#cfc8b4", 3) + R(-700, Y + 120, 2040, 90, "#8c6a4a", 3.2) + '<rect x="-700" y="' + (Y + 120) + '" width="2040" height="90" fill="url(#hatch)"/>' + R(-700, Y + 210, 2040, 900, NF, 0) + '<rect x="-700" y="' + (Y + 210) + '" width="2040" height="900" fill="url(#hatch)"/>';
  if (px != null) s += PILL(px, Y, o.pw || 200, o.ph || 66);
  return s;
}
function PILL(x, Y, w, h) { return shape("M" + f(x - w / 2) + " " + (Y + 3) + " C" + f(x - w * 0.6) + " " + f(Y - h * 0.8) + " " + f(x - w * 0.42) + " " + f(Y - h * 1.1) + " " + f(x) + " " + f(Y - h) + " C" + f(x + w * 0.42) + " " + f(Y - h * 1.1) + " " + f(x + w * 0.6) + " " + f(Y - h * 0.8) + " " + f(x + w / 2) + " " + (Y + 3) + " Z", "#f4efe0", true, 3) + P_("M" + f(x - w * 0.36) + " " + f(Y - h * 0.4) + " q14 10 34 8", "#c9c2ae", 3); }
function dayBg(col) { return roomZ(0, col); }
// ساعة بعقربين حقيقيين. h بالساعات
function clk(x, y, r, h, col) { var s = circle(x + 4, y + 5, r, INK, false, 0) + circle(x, y, r, "#fbf6e8", false, r * 0.07) + circle(x, y, r * 0.88, "none", false, 1.6), i, a; for (i = 0; i < 12; i++) { a = i / 12 * 6.283; s += line(x + Math.cos(a) * r * 0.74, y + Math.sin(a) * r * 0.74, x + Math.cos(a) * r * 0.84, y + Math.sin(a) * r * 0.84, INK, i % 3 ? 2 : 4.4); } a = h / 12 * 6.283 - 1.5708; s += line(x, y, x + Math.cos(a) * r * 0.45, y + Math.sin(a) * r * 0.45, col || ORANGE, r * 0.11); a = h * 6.283 - 1.5708; return s + line(x, y, x + Math.cos(a) * r * 0.68, y + Math.sin(a) * r * 0.68, INK, r * 0.07) + circle(x, y, r * 0.09, INK, false, 0); }
function okB(x, y, k) { return check(x, y, k); }
function xB(x, y, s, k) { k = pop(k); return k <= 0 ? "" : G(x, y, k * s, circle(0, 0, 46, ORANGE, false, 3) + P_("M-17 -17 L17 17 M17 -17 L-17 17", "#fff", 10)); }
function feast(x, y, t, eat) { return plateS(x, y, 150, chick(x - 60, y - 34, 0.78, 0) + (eat ? "" : chick(x + 58, y - 34, 0.78, 170)) + fries(x, y - 64, 0.7)) + steam(x, y - 130, t, 1); }
// ── المشاهد (0 لـ22) ── العالم 640×1045 ونص الكاميرا (320, 522)
var c = cue, C1 = [320, 522, 1];
function hold(u) { return C1; }
var UP = [300, 640, 1.04, 0], LY = [455, 567, 0.76, -90];   // واقف ونايم: x, y, s, rot
function bmix(k) { return [0, 1, 2, 3].map(function (i) { return lerp(UP[i], LY[i], k); }); }
function BDY(A, t, o) { return BODY(A[0], A[1], A[2], t, Object.assign({ rot: A[3], arm: A[3] > -4 ? 1 : 0 }, o)); }
function BPT(A, p) { return BP2(A[0], A[1], A[2], A[3], p); }
var BEDT = 672;   // سطح المرتبة تحت ضهره
function lieScene(t, o, bo) { return nightBed(t, BEDT, 100, { pw: 190, ph: 62 }) + BDY(LY, t, o); }
function eatScene(t, u, big) {
  var P = lerpPose(ZP.SITF, Object.assign({}, ZP.SITF, { ua1: 30, fa1: -86 }), 0.5 + 0.5 * Math.sin(t * 7)), W = jw(150, 684, 3.6, P, "W1");
  return roomZ(t) + winZ(420, 210, t).split("#cfe4ec").join("#27315a") + stool(150, 700) + person(150, 684, 3.6, P, SAM({ mouth: Math.sin(t * 7) > 0 })) + chick(W[0] + 34, W[1] - 26, 0.5, -60) + tableZ(262, 630, 640) + feast(448, 622, t, 1);
}
// 0: لو كلت ونمت على طول
shot(0, function (u) { var a = c(0, "ونمت") - 0.1; return u < a ? [lerp(320, 335, u / a), 540, lerp(1.02, 1.1, u / a)] : [330, 560, lerp(1.02, 1.12, kk(u, a, a + 1.2))]; }, function (u, d, t) {
  var a = c(0, "ونمت") - 0.1; if (u < a) return eatScene(t, u);
  var v = u - a, fall = Math.min(1, v / 0.28), P = lerpPose(POSE.SITB, POSE.LIE, ease(fall)), hop = fall < 1 ? -90 * (1 - fall) * (1 - fall) : -8 * Math.abs(Math.sin((v - 0.28) * 14)) * Math.exp(-(v - 0.28) * 7);
  var s = nroom(t) + '<g transform="translate(0 ' + f(hop) + ')">' + person(MX, BY - 12 * MS, MS, P, SAM({ flip: 1, eyes: fall < 1 ? 1 : 0 })) + '</g>';
  if (v > 0.28) s += op(1 - (v - 0.28) / 0.5, [-1, 1].map(function (q) { return P_("M" + (268 + q * 190) + " 622 q" + q * 26 + " -16 " + q * 50 + " -8 M" + (268 + q * 170) + " 600 q" + q * 16 + " -26 " + q * 36 + " -30", "#cfe0ff", 5); }).join(""));
  return s + zzz(470, 540, t, kk(v, 0.5, 0.9), "#cfe0ff") + qMark(330, 300, v - 0.55, t, 1.15);
});
// 1: عشوة تقيلة، وبعدها بخمس دقايق في السرير
shot(1, function (u, d) { var b = c(1, "وبعدها"); return u < b ? [330, 560, lerp(1.12, 1.2, u / b)] : [330, 540, lerp(1, 1.08, kk(u, b, d))]; }, function (u, d, t) {
  var b = c(1, "وبعدها"), e = c(1, "كنت");
  if (u < b) { var bl = 1.6; return roomZ(t) + winZ(250, 200, t).split("#cfe4ec").join("#27315a") + _person(150, 684, 3.6, ZP.SITF, { who: "none" }).slice(0, 0) + stool(150, 700) + person(150, 684, 3.6, Object.assign({}, ZP.SITF, { ua1: 78, fa1: 28 + 6 * Math.sin(t * 5), hd: 4 }), SAM({ belly: bl })) + tableZ(262, 630, 640) + plateS(400, 622, 84, "") + plateS(400, 606, 84, "") + plateS(400, 590, 84, chick(400, 566, 0.4, 20)) + plateS(550, 622, 70, "") + haloP("عشوة تقيلة", 380, 850, 66, "#a8740a", nk(u, 1, "عشوة")); }
  var k = kk(u, b + 0.2, e), P = lerpPose(POSE.SITB, POSE.LIE, kk(u, e - 0.1, e + 0.35));
  return nroom(t, { win: 0 }) + person(MX, BY - 12 * MS, MS, P, SAM({ flip: 1, eyes: u > e + 0.35 ? 0 : 1, belly: 1.3 })) + (u > e + 0.2 ? duvet(t, 4, 250) : "") + clk(170, 260, 108, 10 + k * 5 / 60) + '<path d="M170 260 L170 184 A76 76 0 0 1 ' + f(170 + 76 * Math.sin(k * 0.5236)) + ' ' + f(260 - 76 * Math.cos(k * 0.5236)) + ' Z" fill="' + ORANGE + '" opacity=".45"/>' + haloP("٥ دقايق بس!", 450, 276, 48, ORANGE, nk(u, 1, "بخمس")) + zzz(480, 560, t, kk(u, e + 0.5, e + 0.9), "#cfe0ff");
});
// 2: إنت نمت بس معدتك لسه شغالة
shot(2, function (u, d) { return [lerp(320, 325, u / d), lerp(530, 520, u / d), lerp(1, 1.07, u / d)]; }, function (u, d, t) {
  var a = c(2, "معدتك"), b = c(2, "جواك"), s = nroom(t) + person(MX, BY - 12 * MS, MS, POSE.LIE, SAM({ flip: 1, eyes: 0, belly: 1.1 })) + zzz(480, 560, t, 1, "#cfe0ff"), k = pop((u - a + 0.1) / 0.35);
  s += '<ellipse cx="330" cy="618" rx="60" ry="34" fill="url(#glowO)" opacity="' + f(k * (0.7 + 0.3 * Math.sin(t * 6))) + '"/>';
  if (k > 0) s += [0.2, 0.5, 0.8].map(function (p) { return circle(lerp(330, 330, p), lerp(600, 520, p), 6 + p * 9, "#fbf4e4", false, 2.6); }).join("") + G(330, 330, k, circle(6, 8, 172, INK, false, 0) + circle(0, 0, 172, "#f8dcc8", false, 5) + clipD("M-168 0 A168 168 0 1 1 168 0 A168 168 0 1 1 -168 0 Z", G(-32, -78, 1.02, tube([[-26, -300], [-28, 0]], 34, WALLS) + STOMA(STB, 35, 82, t, { lv: -46, sq: 1.6, acid: 0.35 }) + GATE(-28, -20, 0, t))) + gearS(-120, 112, 34, t, 2.2, "#b9bcc0") + gearS(-72, 146, 24, t, -3, "#d6a24a"));
  return s + haloP("لسه بادئة!", 330, 850, 62, ORANGE, nk(u, 2, "لسه")) + qMark(545, 210, u - b + 0.15, t, 1);
});
// 3: الأكل بينزل، المعدة بتعصر وتفرز حمض
shot(3, function (u, d) { var a = c(3, "فتبدأ"); return mixK([300, 420, 0.92], [330, 690, 1.75], kk(u, a - 0.5, a + 0.3)); }, function (u, d, t) {
  var a = c(3, "تعصره"), b = c(3, "حمض"), h = c(3, "عليه"), k = u / (a - 0.1), bo = wrap(u / 0.75, 0, 1), s = dayBg("#dfe4d2");
  var fill = lerp(60, -46, clamp(u / (a + 0.2))), over = "", i;
  if (u > h - 0.25) for (i = 0; i < 12; i++) { var p = wrap(t * 0.9 + hash(i), 0, 1), A = [[-40, 40], [-46, 90], [-24, 140], [20, 170], [70, 162], [104, 120], [108, 70], [96, 26], [60, -6], [30, -10], [0, 8], [88, 146]][i]; over += op(Math.sin(p * 3.14) * kk(u, h - 0.25, h + 0.1), dropZ(lerp(A[0], 35, p * 0.5), lerp(A[1], 82, p * 0.5), 0.36, ACID)); }
  s += BDY(UP, t, { lv: fill, food: clamp(u / a), acid: lerp(0.08, 0.6, kk(u, h, b + 0.6)), sq: kk(u, a - 0.1, a + 0.2) * 1.7, bolus: u < a - 0.35 ? bo : null, gate: u < a - 0.35 ? clamp(1 - Math.abs(bo - 0.94) * 7) : 0, eyes: 1, mouth: u < a - 0.4 && Math.sin(t * 9) > 0, over: over });
  if (u > a - 0.05) { var z = pop((u - a) / 0.3), q = 6 * Math.sin(t * 6); [[208, 742, 1], [462, 742, -1]].forEach(function (g) { s += arrow(g[0] - 34 * g[2] + q * g[2], g[1], g[0] + 10 * g[2] + q * g[2], g[1], ORANGE, 8, z); }); }
  return s + haloP("حمض قوي", 336, 912, 40, "#6f7a12", u - b + 0.1);
});
// 4: الوجبة التقيلة ممكن تاخد 4 ساعات
shot(4, camMove([325, 610, 1.3], [325, 600, 1.4]), function (u, d, t) {
  var a = c(4, "أربع"), k = kk(u, 0.7, d - 0.25), s = dayBg("#dfe4d2") + BDY(UP, t, { lv: lerp(-46, 82, k), food: 1 - 0.85 * k, acid: 0.5, sq: 1, eyes: 1 });
  var Q = dense([[24, 186], [-30, 196], [-64, 176], [-74, 204], [-40, 226]]); s += '<g transform="translate(300 640) scale(1.04)">'; for (var i = 0; i < 5; i++) { var q = along(Q, wrap(t * 0.35 + i / 5, 0, 1)); s += circle(q[0], q[1], 5.5, MASH, false, 1.6); } s += '</g>';
  return s + pbub(476, 420, u / 0.3, clk(0, 0, 64, 9 + 4 * k)) + haloP("≈ ٤ ساعات", 326, 895, 58, BLUE, u - a + 0.1);
});
// 5: البوابة بتفتح للأكل وتقفل وراه
shot(5, function (u, d) { return mixK([300, 560, 1.25], [272, 612, 2.75], kk(u, 0.15, 1.1)); }, function (u, d, t) {
  var a = c(5, "بتفتح"), b = c(5, "وتقفل"), bo = kk(u, a - 0.4, b + 0.1), s = dayBg("#dfe4d2"), g = kk(u, a - 0.05, a + 0.3) * (1 - kk(u, b, b + 0.3));
  s += BDY(UP, t, { lv: -20, food: 0.8, acid: 0.5, sq: 0.5, eyes: 1, gate: g, bolus: u > a - 0.4 && u < b + 0.12 ? lerp(0.62, 1, bo) : null, hotG: kk(u, c(5, "عضلة") - 0.1, c(5, "عضلة") + 0.3) * (1 - g) });
  s += haloP("البوابة", 326, 552, 26, "#a5352d", nk(u, 5, "البوابة،")) + (u > c(5, "البوابة،") ? P_("M316 562 L296 598", INK, 2.4) : "");
  s += haloP("فتحت", 206, 690, 26, GRN, u > b ? 0 : u - a) + haloP("قفلت ✓", 206, 690, 26, "#a5352d", u - b);
  return s;
});
// 6: الجاذبية بتساعد البوابة
shot(6, function (u, d) { return mixK([285, 600, 1.8], [325, 522, 1], kk(u, -0.1, 0.9)); }, function (u, d, t) {
  var a = c(6, "الجاذبية"), b = c(6, "تحت."), s = dayBg("#dfe4d2") + BDY(UP, t, { lv: -6, food: 0.9, acid: 0.55, sq: 0.6, eyes: 1 }), k = kk(u, a - 0.1, a + 0.35);
  for (var i = 0; i < 3; i++) s += arrow(588, 300 + i * 150 + 14 * Math.sin(t * 4), 588, 410 + i * 150 + 14 * Math.sin(t * 4), BLUE, 13, clamp(k * 2 - i * 0.4));
  s += haloP("الجاذبية", 526, 256, 46, BLUE, u - a + 0.1);
  return s + okB(100, 640, u - c(6, "البوابة،")) + haloP("الأكل والحمض تحت", 330, 990, 50, GRN, u - b + 0.55);
});
// 7: أول ما تنام على ضهرك المعدة بتبقى في مستوى المريء
shot(7, function (u, d) { var a = c(7, "معدتك"); return mixK([320, 522, 1], [330, 530, 1.14], kk(u, a - 0.2, a + 0.6)); }, function (u, d, t) {
  var a = c(7, "تنام") - 0.15, e = c(7, "معدتك"), k = kk(u, a, a + 0.75), A = bmix(k), s = "";
  s += op(1 - k, dayBg("#dfe4d2")); if (k > 0) s = dayBg("#dfe4d2") + op(k * 1.5, '<g transform="translate(0 ' + f(420 * (1 - k)) + ')">' + nightBed(t, BEDT, 100, { pw: 190, ph: 62 }) + '</g>');
  s += BDY(A, t, { lv: lerp(-6, -10, k), food: 0.9, acid: 0.55, sq: 0.4, eyes: k > 0.7 ? 0 : 1 });
  var m = kk(u, e, c(7, "مستوى") + 0.2); if (m > 0) { var y = 589; s += line(lerp(570, 130, m), y, 570, y, BLUE, 5, ' stroke-dasharray="14 9"') + haloP("نفس المستوى", 260, 430, 42, BLUE, u - c(7, "مستوى") + 0.1); }
  return s;
});
// 8: المعدة المليانة بتضغط والبوابة تفتح شوية
shot(8, camMove([440, 560, 1.9], [440, 565, 2.25]), function (u, d, t) {
  var a = c(8, "بتضغط"), b = c(8, "تفتح"), k = kk(u, a - 0.1, a + 0.3), o = kk(u, b - 0.05, b + 0.4), s = lieScene(t, { lv: -44, food: 1, acid: 0.55, sq: 1 + k * 1.2, eyes: 0, gate: 0.6 * o + 0.05 * Math.sin(t * 9) * o, hotG: 0.4 + 0.6 * k, reflux: 0.12 * o });
  for (var i = 0; i < 3; i++) { var q = 7 * Math.sin(t * 7 + i); s += arrow(554 + q, 520 + i * 30, 506 + q, 536 + i * 22, ORANGE, 6, k); }
  return s + haloP("ضغط", 548, 492, 30, ORANGE, u - a + 0.1) + haloP("فتحت شوية", 402, 672, 28, "#a5352d", u - b + 0.05);
});
// 9: الحمض يتسرب لفوق وحرقان
shot(9, function (u, d) { return mixK([440, 565, 2.1], [330, 530, 1.18], kk(u, 0.1, 1.2)); }, function (u, d, t) {
  var a = c(9, "يتسرب"), b = c(9, "بحرقان"), s = lieScene(t, { lv: -40, food: 0.9, acid: 0.6, sq: 1.4, eyes: 0, gate: 0.6, reflux: lerp(0.12, 0.72, kk(u, a - 0.2, b + 0.2)), burn: kk(u, b - 0.2, b + 0.3) }), F = pop((u - b + 0.1) / 0.3);
  if (F > 0) for (var i = 0; i < 4; i++) { var h = 1 + 0.16 * Math.sin(t * 11 + i * 2); s += '<g transform="translate(' + (232 + i * 48) + ' 470) scale(' + f3(F * 0.62) + ' ' + f3(F * 0.62 * h) + ')">' + shape("M0 0 C-36 -6 -40 -44 -16 -70 C-12 -54 -4 -52 0 -60 C4 -80 -6 -96 4 -114 C14 -88 42 -66 36 -30 C34 -10 18 0 0 0 Z", ORANGE, false, 3) + shape("M0 -2 C-16 -6 -16 -28 -2 -44 C4 -34 18 -28 14 -12 C12 -4 6 -2 0 -2 Z", "#f2c14e", false, 0.1) + '</g>'; }
  return s + haloP("حرقان", 300, 372, 58, ORANGE, u - b + 0.1);
});
// 10: يوصل للزور فتصحى تكح
shot(10, function (u, d) { var a = c(10, "فتصحى") - 0.1; return u < a ? mixK([330, 530, 1.18], [190, 560, 2.0], kk(u, 0, a)) : [330, 520, lerp(1.05, 1.12, (u - a) / 2)]; }, function (u, d, t) {
  var a = c(10, "فتصحى") - 0.1, b = c(10, "بكحة."), z = c(10, "زورك،");
  if (u < a) return lieScene(t, { lv: -40, food: 0.9, acid: 0.6, sq: 1, eyes: 0, gate: 0.6, reflux: lerp(0.72, 0.98, kk(u, 0.1, z + 0.2)), burn: 0.5 }) + haloP("الزور", 196, 455, 32, ORANGE, u - z + 0.1);
  var v = u - a, cg = u > b - 0.1 ? Math.max(0, Math.sin((u - b) * 13)) : 0, P = lerpPose(POSE.LIE, Object.assign({}, POSE.SITB, { tr: -100 - 7 * cg, ua1: 40, fa1: -104, hd: 14 * cg }), kk(v, 0, 0.3)), s = nroom(t) + person(MX, BY - 12 * MS, MS, P, SAM({ flip: 1, eyes: 1, mouth: cg > 0.2 || v < 0.4, belly: 0.9 })) + duvet(t, 3, 262), H = jw(MX, BY - 12 * MS, MS, P, "C", 1), i;
  s += [[-1, -1], [-1.2, 0.1], [-0.6, -1.5]].map(function (q) { return op(1 - (v - 0.2) / 0.7, line(H[0] + q[0] * 48, H[1] + q[1] * 48, H[0] + q[0] * 74, H[1] + q[1] * 74, "#f2c14e", 7)); }).join("");
  s += pbub(120, 610 - 96, 0, "") + haloP("طعم مر", 470, 450, 50, "#8a961a", nk(u, 10, "مر"));
  if (u > b - 0.1) { for (i = 0; i < 8; i++) { var p = wrap((u - b) * 2.1 + hash(i) * 0.3, 0, 1); s += op(1 - p, circle(H[0] - 40 - p * 110, H[1] + 16 + (hash(i + 4) - 0.5) * 90 * p, 4 + 4 * hash(i + 8), "#dfe7ef", false, 1.6)); } s += haloP("كح! كح!", 150, 440, 50, ORANGE, u - b + 0.05); }
  return s;
});
// 11: وإنت صاحي الريق بيغسل الحمض
shot(11, function (u, d) { return mixK([300, 420, 1.02], [290, 420, 1.35], kk(u, 0.6, 1.9)); }, function (u, d, t) {
  var a = c(11, "ريقك"), b = c(11, "يغسل"), s = dayBg("#dfe4d2") + BDY(UP, t, { lv: 0, food: 0.7, acid: 0.55, sq: 0.5, eyes: 1, reflux: 0.55 * (1 - kk(u, b - 0.1, d - 0.2)), still: 1, spit: u > a - 0.1 ? 9 : 0, sps: 0.55, gate: 0.4 * kk(u, b, b + 0.4) });
  return s + haloP("ريقك", 470, 214, 46, "#3f86b4", u - a + 0.1) + (u > a ? P_("M420 204 L396 200", INK, 3) : "") + haloP("بيغسل الحمض", 300, 702, 40, BLUE, u - b + 0.1) + okB(470, 420, u - c(11, "الحمض"));
});
// 12: وإنت نايم الريق بيقل والحمض بيفضل
shot(12, camMove([330, 520, 1.02], [325, 530, 1.14]), function (u, d, t) {
  var a = c(12, "ريقك"), b = c(12, "فالحمض"), e = c(12, "وقت"), s = lieScene(t, { lv: -30, food: 0.7, acid: 0.55, sq: 0.5, eyes: 0, reflux: 0.6, still: 1, burn: 0.35 * kk(u, b, b + 0.4), spit: 1, sps: 0.1, gate: 0.2 });
  s += pbub(176, 300, (u - a + 0.1) / 0.35, card(-92, -78, 184, 156) + T("الريق", 0, -38, 32, INK, 900) + [0, 1, 2, 3].map(function (i) { return op(i < 1 ? 1 : 1 - 0.82 * kk(u, a + 0.3 + (3 - i) * 0.22, a + 0.5 + (3 - i) * 0.22), dropZ(60 - i * 40, 22, 0.86, SALV)); }).join(""));
  s += pbub(470, 318, 0, "") + haloP("الحمض لسه مكانه", 320, 800, 50, "#dfe85a", u - b + 0.1).split("#fbf4e4").join("#2a2f3f");
  return s + pbub(320, 396, (u - e + 0.1) / 0.3, clk(0, 0, 58, 1 + (u - e) * 1.5));
});
// 13: دراسة يابانية: 7 مرات
shot(13, camPush(320, 522, 1.0, 1.05), function (u, d, t) {
  var a = c(13, "دراسة"), b = c(13, "تلات"), e = c(13, "الارتجاع"), m = c(13, "سبع"), s = paper(), i;
  s += card(60, 170, 520, 120, "#fbf6e8") + G(134, 230, pop((u - 0.1) / 0.3), R(-46, -31, 92, 62, "#fff", 2.6, 3) + circle(0, 0, 18, "#c8283c", false, 0)) + T("دراسة يابانية", 372, 248, 50, INK, 900);
  var B = 830, col = function (x, n, cl, lab, k0) {
    var g = R(x - 88, B, 176, 12, INK, 0, 4); for (var j = 0; j < n; j++) g += pbub(x, B - 38 - j * 60, (u - k0 - j * 0.09) / 0.25, R(-60, -27, 120, 54, cl, 2.8, 12) + G(0, 2, 0.6, shape("M-14 -32 C-16 0 -36 -2 -34 22 C-32 44 22 46 32 18 C38 -6 18 -20 8 -14 C2 -10 -2 -20 -2 -32 Z", WALLS, false, 3) + shape("M-30 14 q14 -8 28 0 t32 0 C28 42 -30 42 -30 14 Z", ACID, false, 2)));
    return g + pbub(x, B + 66, (u - (n > 1 ? b : b + 0.5)) / 0.3, T(lab[0], 0, 0, 34, INK, 900) + T(lab[1], 0, 42, 31, INK, 800)); };
  s += col(180, 1, "#cfdcae", ["بعد ٤ ساعات", "أو أكتر"], e) + col(462, 7, "#eda77f", ["قبل", "٣ ساعات"], m - 0.5);
  s += haloP("×٧", 190, 610, 130, ORANGE, u - m) + haloP("ارتجاع أكتر", 190, 690, 40, INK, u - m - 0.3);
  return s + pbub(180, 480, u < m - 0.15 ? (u - a) / 0.3 : 0, G(0, 0, 1, clk(0, 0, 90, 8 + 3 * kk(u, 1.2, b + 0.5))));
});
// 14: السكر في الدم
shot(14, function (u, d) { var a = c(14, "ده") - 0.15; return u < a ? mixK([320, 560, 1.05], [340, 700, 2.4], kk(u, a - 0.7, a)) : [320, 522, lerp(1, 1.08, (u - a) / 2)]; }, function (u, d, t) {
  var a = c(14, "ده") - 0.15, b = c(14, "السكر"), i, s;
  if (u < a) return dayBg("#dfe4d2") + BDY(UP, t, { lv: -20, food: 0.8, acid: 0.5, sq: 0.7, eyes: 1 });
  s = '<rect x="-700" y="-700" width="2040" height="2600" fill="#c9574c"/><rect x="-700" y="-700" width="2040" height="2600" fill="url(#hatch)"/>' + shape("M-100 230 C120 190 320 270 760 220 V850 C500 900 240 800 -100 850 Z", "#f6cfc2", false, 4) + P_("M-100 200 C120 160 320 240 760 190 M-100 884 C240 834 500 934 760 884", "#8f2f29", 8);
  for (i = 0; i < 15; i++) { var x = wrap(-80 + hash(i) * 800 + t * (120 + 60 * hash(i + 2)), -80, 720), y = 300 + hash(i + 20) * 480 + 10 * Math.sin(t * 2 + i); s += G(x, y, 1.5 + 0.5 * hash(i + 5), E(0, 0, 30, 21, "#d8453a", 2.2) + E(0, 0, 14, 9, "#a92f2b", 0) + P_("M-20 -9 q8 -8 20 -8", "#f08a7c", 3), i * 40 + t * 20); }
  for (i = 0; i < 16; i++) { var k = pop((u - b + 0.25 - i * 0.05) / 0.25); if (k > 0) s += G(wrap(hash(i + 50) * 800 + t * (150 + 50 * hash(i)), -60, 700), 290 + hash(i + 70) * 490, k, shape("M-26 -16 L0 -28 L26 -16 L0 -4 Z", "#ffffff", false, 2.8) + shape("M-26 -16 L0 -4 V28 L-26 14 Z", "#e9eef0", false, 2.8) + shape("M26 -16 L0 -4 V28 L26 14 Z", "#cfd8dc", false, 2.8), 10 * Math.sin(t * 2 + i)); }
  return s + haloP("السكر في دمك", 320, 950, 62, ORANGE, u - b + 0.1);
});
// 15: نفس العشا 6 و10، والنوم 11
shot(15, camPush(320, 522, 1.0, 1.04), function (u, d, t) {
  var a = c(15, "نفس"), b = c(15, "ستة"), e = c(15, "عشرة،"), z = c(15, "وناموا"), s = "", col = function (x, bg, h, k, sun) {
    var g = '<rect x="' + (x - 160) + '" y="-60" width="320" height="1200" fill="' + bg + '"/><rect x="' + (x - 160) + '" y="-60" width="320" height="1200" fill="url(#hatch)" opacity=".5"/>';
    g += sun ? sunS(x, 210, 34, t) : G(x, 206, 1.25, '<path d="M4 -34 A34 34 0 1 0 34 12 A28 28 0 0 1 4 -34 Z" fill="#f6e7a8" stroke="' + INK + '" stroke-width="2.6"/>');
    g += pbub(x, 382, (u - k + 0.2) / 0.3, clk(0, 0, 92, h, ORANGE)) + G(x, 690, 0.8 * pop((u - a + 0.1) / 0.3), feast(0, 0, t)) + R(x - 140, 714, 280, 20, "#9a6a3e", 3, 5);
    return g; };
  s = zDefs() + col(160, "#f0d9a8", 6, b, 1) + col(480, "#4c5a80", 10, e, 0) + R(316, -60, 8, 1200, INK, 0);
  s += haloP("٦ المغرب", 160, 532, 40, INK, u - b + 0.1) + haloP("١٠ بالليل", 480, 532, 40, "#36435c", u - e + 0.1) + pbub(320, 670, (u - a) / 0.3, circle(0, 0, 40, "#fbf6e8", false, 4) + T("=", 0, 21, 62, ORANGE, 900));
  var k = pop((u - z + 0.15) / 0.35); if (k > 0) s += G(320, 880, k, card(-270, -100, 540, 200, "#36435c") + G(-180, 0, 0.9, clk(0, 0, 72, 11, "#f2a07a")) + R(-80, 34, 310, 30, "#e9e4d6", 2.6, 8) + R(-80, 64, 310, 18, "#8c6a4a", 2.6, 3) + G(70, 10, 1, person(0, 0, 1.55, POSE.LIE, SAM({ flip: 1, eyes: 0 }))) + zzz(176, -30, t, 1, "#cfe0ff"));
  return s;
});
// 16: السكر +18% والدهون −10%
shot(16, camPush(320, 522, 1.0, 1.04), function (u, d, t) {
  var a = c(16, "السكر"), b = c(16, "تمنتاشر"), e = c(16, "وحرق"), g = c(16, "عشرة"), s = paper(), k = kk(u, a - 0.1, b + 0.3), i;
  s += card(40, 160, 560, 400, "#fbf6e8") + T("السكر في الدم", 430, 212, 36, INK, 900) + line(80, 500, 560, 500, INK, 4) + line(80, 220, 80, 500, INK, 4);
  var cv = function (h) { var P = [[80, 480], [150, 440], [220, 500 - h * 0.86], [270, 500 - h], [330, 500 - h * 0.86], [420, 500 - h * 0.42], [550, 470]]; return P; };
  s += P_(smooth(cv(168)), BLUE, 7, ' stroke-dasharray="14 11"') + clipD("M80 150 H" + f(80 + 490 * k) + " V520 H80 Z", '<path d="' + smooth(cv(206)) + '" stroke="' + INK + '" stroke-width="13" fill="none"/><path d="' + smooth(cv(206)) + '" stroke="' + ORANGE + '" stroke-width="9" fill="none"/>');
  var q = along(dense(cv(206)), wrap(t * 0.35, 0, 1)); if (k > 0.98) s += circle(q[0], q[1], 12, "#f2c14e", false, 3);
  s += T("العشا بدري", 474, 384, 27, BLUE, 900) + op(kk(u, 0, 0.4), T("العشا متأخر", 474, 336, 27, ORANGE, 900)) + haloP("+١٨٪", 190, 278, 62, ORANGE, u - b + 0.1);
  s += pbub(320, 790, (u - e + 0.2) / 0.35, card(-280, -190, 560, 380, "#fbf6e8") + T("حرق الدهون", 0, -134, 38, INK, 900));
  if (u > e - 0.1) { var w = kk(u, e + 0.4, g + 0.3), fl = function (x, sc, lab, cl) { var h = 1 + 0.1 * Math.sin(t * 10 + x); return '<g transform="translate(' + x + ' 915) scale(' + f3(sc) + ' ' + f3(sc * h) + ')">' + shape("M0 0 C-58 -8 -66 -72 -26 -116 C-20 -90 -8 -86 0 -100 C6 -130 -10 -154 6 -184 C22 -142 68 -108 58 -48 C54 -16 30 0 0 0 Z", ORANGE, true, 3.4) + shape("M0 -4 C-26 -10 -26 -46 -4 -70 C6 -54 30 -46 24 -20 C20 -8 10 -4 0 -4 Z", "#f2c14e", false, 2) + '</g>' + T(lab, x, 956, 28, cl, 900); }; s += op(kk(u, e, e + 0.3), fl(470, 1.04, "بدري", BLUE) + fl(180, lerp(1.04, 0.86, w), "متأخر", ORANGE)); }
  return s + haloP("−١٠٪", 324, 850, 58, BLUE, u - g + 0.1);
});
// 17: بتصحى أكتر بالليل
shot(17, camMove([320, 530, 1.0], [325, 520, 1.1]), function (u, d, t) {
  var a = c(17, "تصحى"), w = u > a - 0.1, r = Math.sin(t * 2.6), P = lerpPose(POSE.LIE, POSE.TOSS, 0.5 + 0.5 * r), s = nroom(t) + person(MX, BY - 12 * MS, MS, P, SAM({ flip: 1, eyes: w ? 1 : (Math.sin(t * 2.6 + 1) > 0.5 ? 1 : 0), belly: 1 })) + duvet(t, 8, 262);
  s += pbub(450, 300, u / 0.35, clk(0, 0, 84, 1 + u * 0.9, ORANGE)) + (w ? "" : zzz(480, 540, t, 1, "#cfe0ff"));
  if (w) s += haloP("!", 505, 560, 110, "#f2b03a", u - a + 0.1);
  s += haloP("أقل من ساعة", 320, 470, 44, BLUE, u < a - 0.15 ? nk(u, 17, "بأقل") : 0);
  s += pbub(320, 920, (u - a) / 0.35, card(-250, -52, 500, 104) + T("صحيت", 176, 13, 38, INK, 900) + [0, 1, 2, 3].map(function (i) { return pbub(70 - i * 82, 0, (u - a - i * 0.2) / 0.25, eyeI(t, i)); }).join(""));
  return s;
});
function eyeI(t, i) { return shape("M-32 0 Q0 -30 32 0 Q0 26 -32 0 Z", "#fff", false, 3) + circle(4 * Math.sin(t * 3 + i), 0, 11, "#5b7fa3", false, 2) + circle(4 * Math.sin(t * 3 + i), 0, 4.5, INK, false, 0); }
// 18: مرة عادي، كل يوم مشكلة
shot(18, camPush(320, 522, 1.0, 1.06), function (u, d, t) {
  var a = c(18, "مرة"), b = c(18, "المشكلة"), e = c(18, "كل", 1), s = dayBg("#dfe4d2"), i; e = LN[18].w[11] - LN[18].start;
  s += card(50, 230, 540, 620, "#fbf6e8") + R(50, 230, 540, 96, u > b ? ORANGE : OLIVE, 3, 14) + T(u > b ? "كل يوم" : "مرة كل فين وفين", 320, 296, 48, "#fff", 900) + circle(150, 230, 13, INK, false, 0) + circle(490, 230, 13, INK, false, 0);
  for (i = 0; i < 28; i++) { var x = 533 - (i % 7) * 71, y = 392 + Math.floor(i / 7) * 118, k = i === 9 ? 1 : clamp((u - b - 0.3 - i * 0.045) / 0.18); s += R(x - 31, y - 44, 62, 96, "#fffdf4", 2.2, 8) + T(ar(i + 1), x, y - 16, 23, GREY, 800); if (k > 0 && (i !== 9 || u > a)) s += G(x, y + 18, 0.24 * pop(k), chick(0, 0, 1, 0)) + (i === 9 && u < b ? circle(x, y + 6, 46 + 2 * Math.sin(t * 5), "none", false, 4).split('stroke="' + INK).join('stroke="' + OLIVE) : ""); }
  return s + (u < b ? okB(320, 930, u - c(18, "مش")) : xB(320, 930, 1, (u - e + 0.1) / 0.3));
});
// 19: من ساعتين لتلات ساعات بين العشا والسرير
shot(19, camPush(320, 522, 1.0, 1.05), function (u, d, t) {
  var a = c(19, "ساعتين"), e = c(19, "العشا"), z = c(19, "والسرير."), k = kk(u, 0.4, z + 0.1), s = dayBg("#e9dcc0"), a2 = Math.sin(t * 8), x = lerp(500, 180, k);
  s += clk(320, 300, 112, 8 + 3 * k) + '<path d="M320 300 L' + f(320 + 84 * Math.sin(4.18879)) + ' ' + f(300 - 84 * Math.cos(4.18879)) + ' A84 84 0 0 1 ' + f(320 + 84 * Math.sin(4.18879 + 1.5708 * k)) + ' ' + f(300 - 84 * Math.cos(4.18879 + 1.5708 * k)) + ' Z" fill="' + OLIVE + '" opacity=".55"/>';
  s += haloP("٢–٣ ساعات", 320, 500, 64, GRN, u - a + 0.1);
  s += R(478, 790, 160, 18, "#9a6a3e", 3, 5) + R(500, 808, 18, 132, "#7d5430", 3) + R(604, 808, 18, 132, "#7d5430", 3) + G(558, 776, 0.5, feast(0, 0, t));
  s += R(-20, 830, 190, 40, "#e9e4d6", 3, 10) + R(-20, 870, 190, 40, "#8c6a4a", 3, 4) + R(140, 910, 18, 30, "#6d5038", 2.6) + R(-24, 740, 22, 200, "#8c6a4a", 3, 6) + PILL(36, 830, 90, 40);
  s += person(x, 940 - 95 * 2.1, 2.1, lerpPose(ZP.RUN, ZP.RUN2, 0) && { tr: -88, th1: 90 - 24 * a2, sh1: 96 - 14 * a2 + 8, th2: 90 + 24 * a2, sh2: 96 + 14 * a2 + 8, ua1: 95 + 24 * a2, fa1: 80 + 20 * a2, ua2: 95 - 24 * a2, fa2: 80 - 20 * a2, hd: 0 }, SAM({ flip: 1 }));
  for (var i = 0; i < 9; i++) s += circle(480 - i * 38, 985, 5.5, i / 9 < k ? OLIVE : "#cdc9bb", false, 1.8);
  return s + okB(560, 300, u - z);
});
// 20: حاجة خفيفة، وبلاش الدسم والحراق
shot(20, camPush(320, 522, 1.0, 1.05), function (u, d, t) {
  var a = c(20, "خفيفة"), b = c(20, "الدسم"), h = c(20, "والحراق."), s = zDefs() + '<rect x="-60" y="-60" width="800" height="600" fill="#dfe8cb"/><rect x="-60" y="540" width="800" height="640" fill="#f0cdb8"/><rect x="-60" y="-60" width="800" height="1240" fill="url(#hatch)" opacity=".5"/>' + R(-60, 536, 800, 9, INK, 0);
  var g0 = pop((u - c(20, "كل") + 0.15) / 0.3);
  s += G(320, 330, g0, banana(-140, 0, 1.15, Math.sin(t * 2) * 4) + yog(70, 10, 1.1, t)) + okB(552, 250, u - a) + haloP("خفيفة", 330, 508, 52, GRN, u - a + 0.1);
  var g1 = pop((u - c(20, "وبلاش") + 0.05) / 0.3);
  s += G(210, 780, g1, plateS(0, 40, 150, chick(-50, 0, 0.8, 0) + fries(56, -22, 0.8)) + steam(0, -100, t, 1)) + G(480, 760, pop((u - h + 0.2) / 0.3), chili(0, 0, 1.25, 6 * Math.sin(t * 5), t)) + xB(552, 625, 1, (u - h) / 0.3) + haloP("دسم", 210, 940, 52, ORANGE, u - b + 0.1) + haloP("حراق", 480, 940, 52, ORANGE, u - h + 0.1);
  if (u < c(20, "كل")) { var o = pop(u / 0.3); s = nroom(t) + person(MX, BY - 12 * MS, MS, POSE.SITB, SAM({ flip: 1 })) + duvet(t, 3, 262) + bubble("جعان!", 250, 372, u - c(20, "جعت") + 0.1, 50, 0); }
  return s;
});
function banana(x, y, s, r) { return G(x, y, s, shape("M-86 -50 C-70 40 20 84 100 38 C108 32 104 20 94 20 C30 40 -30 6 -58 -62 C-62 -74 -88 -68 -86 -50 Z", "#f2cb45", true, 3.4) + P_("M-72 -52 C-50 24 20 62 92 32", "#c99a24", 3) + shape("M-86 -52 L-94 -84 L-74 -88 L-58 -62 Z", "#8a6a2a", false, 3), r); }
function yog(x, y, s, t) { return G(x, y, s, shape("M-62 -44 H62 L46 74 H-46 Z", "#fbfaf2", true, 3.4) + shape("M-53 -6 H53 L48 40 H-48 Z", "#7fa3c4", false, 2.4) + T("زبادي", 0, 28, 30, "#fff", 900) + E(0, -44, 64, 17, "#fff", 3.2) + P_("M-34 -46 q16 -10 34 0 t34 0", "#d5d2c4", 3) + G(30, -56, 1, P_("M0 0 L44 -76", INK, 12) + P_("M0 0 L44 -76", "#b9bcc0", 7), 3 * Math.sin(t * 2))); }
function chili(x, y, s, r, t) { return G(x, y, s, shape("M-26 -56 C24 -70 48 -20 26 30 C12 64 -22 80 -50 76 C-20 56 -14 20 -26 -10 C-34 -30 -40 -48 -26 -56 Z", "#d8352a", true, 3.4) + shape("M-34 -56 C-20 -76 20 -74 24 -54 C8 -46 -18 -44 -34 -56 Z", "#5f8f3a", false, 3) + P_("M-4 -70 q-2 -20 14 -28", "#5f8f3a", 8) + P_("M8 -40 C22 -16 20 10 6 34", "#f59a8c", 5), r); }
// 21: نام على جنبك الشمال (بيتقلب من ضهره لجنبه)
var SD = [232, 561, 0.68];
function sideScene(t, o) { return nightBed(t, BEDT + 10, 555, { pw: 220, ph: 40, wx: 60 }) + FRONT(SD[0], SD[1], SD[2], t, Object.assign({ rot: 90 }, o)); }
function squash(k, y, inner) { return '<g transform="translate(0 ' + y + ') scale(1 ' + f3(k) + ') translate(0 ' + -y + ')">' + inner + '</g>'; }
shot(21, camMove([320, 522, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var a = c(21, "نام") - 0.05, b = c(21, "جنبك"), k = clamp((u - a) / 0.55), s = nightBed(t, BEDT + 10, k < 0.5 ? 540 : 555, { pw: 220, ph: k < 0.5 ? 60 : 40, wx: 60 });
  if (k < 0.5) s += squash(1 - 1.5 * k, BEDT + 8, flip(320, BODY(LY[0], LY[1] + 10, LY[2], t, { rot: -90, lv: -38, food: 0.9, acid: 0.55, sq: 0.6, eyes: 0, gate: 0.3, reflux: 0.3 })));
  else s += squash(lerp(0.25, 1, ease((k - 0.5) * 2)), BEDT + 8, FRONT(SD[0], SD[1], SD[2], t, { rot: 90, lv: 8, food: 0.8, acid: 0.5 }));
  if (k > 0.05 && k < 1) s += op(Math.sin(k * 3.14), P_("M180 330 C300 230 460 250 520 350", "#cfe0ff", 9) + P_("M520 350 l-34 -14 M520 350 l6 -38", "#cfe0ff", 9));
  return s + haloP("الجنب الشمال ✓", 320, 850, 62, GRN, u - b + 0.05) + (k < 0.5 ? haloP("على ضهرك", 440, 420, 50, ORANGE, u - 0.1) : "");
});
// 22: المعدة تحت المريء، والحمض صعب يطلع
shot(22, function (u, d) { var e = c(22, "يطلعلك!"); return mixK(mixK([320, 530, 1.06], [255, 580, 1.8], kk(u, 0.2, 1.2)), [330, 540, 1.04], kk(u, e - 0.3, e + 0.4)); }, function (u, d, t) {
  var a = c(22, "تحت"), b = c(22, "فالحمض"), e = c(22, "يطلعلك!"), s = sideScene(t, { lv: 8, food: 0.8, acid: 0.55, smile: 1.4 }), k = kk(u, a - 0.1, a + 0.5);
  s += line(130, 566, lerp(130, 440, k), 566, "#7fc0f0", k > 0 ? 5 : 0, ' stroke-dasharray="14 9"');
  s += haloP("المريء", 350, 545, 28, BLUE, u < e - 0.3 ? nk(u, 22, "المريء،") : 0) + haloP("الحمض تحت", 225, 712, 28, "#6f7a12", u < e - 0.3 ? u - a + 0.1 : 0);
  if (u > b - 0.1 && u < e + 0.2) { var j = Math.abs(Math.sin(t * 5)); s += arrow(205, 612, 226, 584 - 6 * j, ACIDD, 6, kk(u, b - 0.1, b + 0.2)); }
  return s + okB(430, 290, u - e + 0.15) + zzz(560, 430, t, 1, "#cfe0ff") + haloP("نوم هادي", 320, 870, 62, GRN, u - e);
});
