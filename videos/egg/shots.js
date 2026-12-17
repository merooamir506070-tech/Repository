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

// إزاي البيضة بتتكون جوه الفرخة: مشهد لكل سطر (0 لـ23)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص (320, 522).
// الرسمة المشتركة: الفرخة من الجنب بالأشعة henSec()، جواها المبيض وقناة البيض بمحطاتها الخمسة، والبيضة ماشية فيها eggAt().
var YOLK = "#f2b632", YOLKD = "#d9932a", ALB = "#eef3f1", SHELLW = "#f6efe0", SHELLB = "#c98a55", COMB = "#d23b33", BEAK = "#e8b13a", LEGC = "#e0a43a";
var HENB = "#b8743a", HENBD = "#8f5528", HENW = "#f4efe4", HENWD = "#d9d2c2", STRAW = "#e2c36e", STRAWD = "#c4a24c";
var C_INF = "#e9a3a8", C_MAG = "#f3c6a0", C_IST = "#cdb3dc", C_SG = "#ef9f86", C_VAG = "#c98b8b", CAL = "#9fc3d8";
function hx2rgb(h) { return [parseInt(h.substr(1, 2), 16), parseInt(h.substr(3, 2), 16), parseInt(h.substr(5, 2), 16)]; }
function mixC(a, b, k) { k = clamp(k); var A = hx2rgb(a), B = hx2rgb(b); return "rgb(" + A.map(function (v, i) { return Math.round(lerp(v, B[i], k)); }).join(",") + ")"; }
function wallClock(x, y, r, t, sp) { var s = circle(x, y, r, "#f8f2e4", false, 3); for (var i = 0; i < 12; i++) { var b = i / 12 * 6.283; s += line(x + Math.cos(b) * r * 0.8, y + Math.sin(b) * r * 0.8, x + Math.cos(b) * r * 0.92, y + Math.sin(b) * r * 0.92, INK, 3); } var a1 = t * sp - 1.57, a2 = t * sp / 12 - 1.57; return s + line(x, y, x + Math.cos(a2) * r * 0.5, y + Math.sin(a2) * r * 0.5, INK, 6) + line(x, y, x + Math.cos(a1) * r * 0.78, y + Math.sin(a1) * r * 0.78, ORANGE, 4) + circle(x, y, 7, INK, false, 0); }
function hand(x, y, s, rot) { return G(x, y, s, shape("M0 0 L-8 -60 C-10 -76 8 -78 10 -62 L14 -20 L18 -30 C22 -44 38 -40 36 -26 L40 -30 C46 -42 60 -36 58 -22 L62 -24 C68 -34 82 -28 80 -14 L74 40 C70 60 54 70 34 70 L12 70 C0 60 -6 40 0 0 Z", SKINB, false, 2.4), rot); }

// ══ شكل البيضة: الطرف المدبب ناحية +x. sz نص الطول ══
function eggD(sz, wk) { var P = [], w = sz * (wk || 0.74); for (var i = 0; i < 48; i++) { var a = i / 48 * 6.2832; P.push([sz * Math.cos(a), w * Math.sin(a) * (1 - 0.16 * Math.cos(a))]); } return poly(P) + " Z"; }
// بيضة كاملة من برا (لون القشرة col)
function eggOut(x, y, sz, rot, col, t) { return G(x, y, 1, shape(eggD(sz), col || SHELLW, false, 2.4) + '<path d="M' + f(-sz * 0.45) + ' ' + f(-sz * 0.42) + ' q' + f(sz * 0.2) + ' ' + f(-sz * 0.18) + ' ' + f(sz * 0.45) + ' ' + f(-sz * 0.12) + '" stroke="#fff" stroke-width="' + f(Math.max(2, sz * 0.08)) + '" fill="none" stroke-linecap="round" opacity=".8"/>', rot || 0); }
// البيضة وهي بتتكون (قطاع): st = {white, chal, mem, plump, shell, color, cut}، chalT لفة الحبلين
function eggAt(x, y, sz, rot, st, t) {
  st = st || {}; var g = "", wh = clamp(st.white || 0), yr = sz * 0.42;
  var es = lerp(0.5, 1, clamp(st.plump == null ? 1 : st.plump) * 0.6 + 0.4 * (st.plump == null ? 1 : 0));
  var bs = lerp(yr / sz, 1, wh);   // حجم البياض (نسبة من البيضة الكاملة)
  if (wh > 0.01) {
    var pl = clamp(st.plump == null ? 1 : st.plump), sc = bs * lerp(0.9, 1, pl), wk = lerp(0.66, 0.74, pl);
    g += G(0, 0, sc, '<path d="' + eggD(sz, wk) + '" fill="' + ALB + '" stroke="' + INK + '" stroke-width="' + f(1.6 / sc) + '" opacity=".95"/>' + '<path d="' + eggD(sz * 0.8, wk) + '" fill="none" stroke="#cfdcd8" stroke-width="' + f(1.4 / sc) + '" stroke-dasharray="4 4"/>');
  }
  var ch = clamp(st.chal || 0);
  if (ch > 0.01) { var tw = (st.chalT || 0); for (var sd = -1; sd <= 1; sd += 2) { var d = "M" + f(sd * yr) + " 0"; for (var j = 1; j <= 8; j++) { var xx = sd * (yr + j / 8 * sz * 0.42 * ch); d += " L" + f(xx) + " " + f(Math.sin(j * 1.7 + tw * sd) * sz * 0.06); } g += '<path d="' + d + '" stroke="' + INK + '" stroke-width="' + f(sz * 0.07 + 3) + '" fill="none" stroke-linecap="round" opacity=".9"/><path d="' + d + '" stroke="#fdfdf8" stroke-width="' + f(sz * 0.07) + '" fill="none" stroke-linecap="round"/>'; } }
  g += circle(0, 0, yr, YOLK, false, 2) + '<path d="M' + f(-yr * 0.5) + ' ' + f(-yr * 0.45) + ' q' + f(yr * 0.3) + ' ' + f(-yr * 0.25) + ' ' + f(yr * 0.65) + ' ' + f(-yr * 0.2) + '" stroke="#fbe2a0" stroke-width="' + f(Math.max(1.5, yr * 0.14)) + '" fill="none" stroke-linecap="round"/>';
  g += circle(0, -yr * 0.62, yr * 0.17, "#fff8e6", false, 1.2);   // القرص الجرثومي
  var mem = clamp(st.mem || 0);
  if (mem > 0.01) { var L0 = sz * 6.0; g += '<path d="' + eggD(sz * 1.03) + '" fill="none" stroke="#a7b8b3" stroke-width="' + f(Math.max(1.6, sz * 0.05)) + '" stroke-dasharray="' + f(L0 * mem) + ' ' + f(L0) + '"/>' + '<path d="' + eggD(sz * 1.08) + '" fill="none" stroke="#8fa19c" stroke-width="' + f(Math.max(1.4, sz * 0.04)) + '" stroke-dasharray="' + f(L0 * clamp(mem * 1.4 - 0.4)) + ' ' + f(L0) + '"/>'; }
  var sh = clamp(st.shell || 0);
  if (sh > 0.01) { var sc2 = mixC("#f8f4ea", SHELLB, st.color || 0), w0 = Math.max(2, sz * 0.18 * sh);
    g += '<path d="' + eggD(sz * 1.08 + w0 / 2) + '" fill="none" stroke="' + INK + '" stroke-width="' + f(w0 + 3) + '"/><path d="' + eggD(sz * 1.08 + w0 / 2) + '" fill="none" stroke="' + sc2 + '" stroke-width="' + f(w0) + '"/>'; }
  var cu = clamp(st.cut || 0);
  if (cu > 0.01) g += op(cu * (0.6 + 0.3 * Math.sin(t * 5)), '<path d="' + eggD(sz * 1.08 + Math.max(2, sz * 0.18) + 3) + '" fill="none" stroke="#9fd3ea" stroke-width="' + f(Math.max(2, sz * 0.06)) + '"/>');
  return G(x, y, 1, g, rot || 0);
}
// حالة البيضة حسب مكانها في القناة p (0..1)
var S_INF = 0.08, S_MAG = 0.45, S_IST = 0.58, S_SG = 0.86;
function eggState(p) { return { white: ease((p - S_INF) / (S_MAG - S_INF)), chal: ease((p - 0.16) / 0.26), mem: ease((p - S_MAG) / (S_IST - S_MAG)), plump: ease((p - S_IST) / 0.07), shell: ease((p - 0.64) / 0.16), color: ease((p - 0.78) / 0.05), cut: ease((p - 0.83) / 0.03), chalT: p * 30 }; }
function eggSz(p) { return lerp(7, 16, ease((p - S_INF) / (S_MAG - S_INF))); }

// ══ الفرخة من الجنب: (x, y) عند رجليها على الأرض، وشها لليمين ══
// o: col/colD لون الريش، xr (0..1 أشعة)، inner (رسم جوه الجسم بنفس الإحداثيات)، peck، rooster، sit، jungle، bones، wingUp
function hen(x, y, s, t, o) {
  o = o || {}; var col = o.col || HENB, colD = o.colD || HENBD, xr = clamp(o.xr || 0), g = "", b = Math.sin(t * 2.4) * 1.5, pk = o.peck ? Math.max(0, Math.sin(t * 5)) : 0;
  if (o.jungle) { col = "#a8492c"; colD = "#7a3420"; }
  var dy = o.sit ? 48 : 0;
  // الرجلين
  if (!o.sit) { [[-8, 0], [22, 0]].forEach(function (q, i) { var sw = Math.sin(t * 2 + i * 3) * 2; g += line(q[0], -64, q[0] + sw, -4, INK, 9) + line(q[0], -64, q[0] + sw, -4, LEGC, 5.5) + line(q[0] + sw, -3, q[0] + sw + 18, -1, INK, 4) + line(q[0] + sw, -3, q[0] + sw - 12, 0, INK, 4) + line(q[0] + sw, -3, q[0] + sw + 8, 3, INK, 4); }); }
  var body = "";
  // الديل
  var tl = o.rooster || o.jungle ? "#2e4a3c" : colD;
  if (o.rooster || o.jungle) { body += shape("M-118 -170 C-170 -200 -205 -260 -190 -320 C-170 -270 -150 -240 -110 -205 Z", tl, false, 2.2) + shape("M-120 -160 C-190 -170 -225 -220 -228 -270 C-200 -230 -165 -205 -115 -190 Z", "#3d5f4c", false, 2.2) + shape("M-125 -150 C-190 -140 -220 -170 -235 -200 C-200 -185 -160 -175 -120 -172 Z", tl, false, 2.2); }
  else body += shape("M-120 -170 C-160 -200 -170 -250 -150 -282 C-130 -245 -105 -222 -92 -206 Z", colD, true, 2.2) + shape("M-128 -160 C-172 -170 -186 -210 -180 -244 C-150 -210 -125 -195 -104 -190 Z", col, false, 2.2);
  // الجسم
  var BD = "M-140 -168 C-150 -232 -60 -252 40 -226 C72 -218 92 -200 102 -170 C116 -120 82 -70 10 -62 C-62 -55 -132 -90 -140 -168 Z";
  body += '<path d="' + BD + '" fill="' + col + '" stroke="' + INK + '" stroke-width="2.4" opacity="' + f(1 - 0.62 * xr) + '"/>';
  if (xr < 0.5) body += op(1 - xr * 2, '<path d="' + BD + '" fill="url(#hatch)" opacity=".35"/>');
  else body += '<path d="' + BD + '" fill="none" stroke="' + INK + '" stroke-width="2.4"/>';
  if (o.inner) body += o.inner;
  // الجناح
  if (xr < 0.98) body += op(1 - xr, shape("M-86 -178 C-40 -214 52 -204 64 -166 C46 -120 -36 -118 -88 -148 Z", colD, true, 2.2) + '<path d="M-60 -150 q30 8 60 -4 M-50 -134 q30 6 56 -6" stroke="' + INK + '" stroke-width="1.6" fill="none" opacity=".5"/>');
  // الرقبة والراس
  var hy = -pk * 26, hx = pk * 16;
  var neck = shape("M46 -222 C56 -262 " + f(78 + hx) + " " + f(-300 + hy) + " " + f(108 + hx) + " " + f(-306 + hy) + " C" + f(140 + hx) + " " + f(-308 + hy) + " " + f(152 + hx) + " " + f(-282 + hy) + " " + f(140 + hx) + " " + f(-262 + hy) + " C128 -240 112 -210 100 -178 Z", o.jungle ? "#d9892e" : col, false, 2.4);
  body += op(1 - 0.5 * xr, neck);
  var hd = "";
  hd += circle(0, 0, 27, o.jungle ? "#d9892e" : col, false, 2.4);
  var cb = o.rooster || o.jungle ? 1.6 : 1;
  hd += G(-8, -22, cb, shape("M-14 2 q2 -22 12 -10 q4 -20 14 -6 q8 -16 14 2 q6 -6 6 6 Z", COMB, false, 2));
  hd += shape("M24 -6 L48 3 L24 12 Z", BEAK, false, 2) + line(24, 3, 44, 3, INK, 1.4);
  hd += E(18, 24, 7 * (o.rooster ? 1.5 : 1), 11 * (o.rooster ? 1.6 : 1), COMB, 2);
  hd += circle(10, -4, 5, "#fff", false, 1.4) + circle(11, -4, 3, INK, false, 0) + E(-6, 6, 6, 5, "#e88a7a", 1.2);
  body += G(122 + hx, -286 + hy + b, 1, hd);
  if (o.bones) body += o.bones;
  g += '<g transform="translate(0 ' + dy + ')">' + body + '</g>';
  if (o.sit) g += E(-20, -10, 150, 20, "none", 0);
  return G(x, y, s, g);
}

// ══ القناة جوه الفرخة (إحداثيات الفرخة) ══
var OV = [[58, -178], [70, -150], [54, -124], [22, -116], [0, -138], [12, -166], [-18, -190], [-52, -176], [-46, -144], [-18, -116], [-44, -96], [-80, -104], [-98, -132], [-116, -128], [-134, -120]];
var OVS = crPts(OV, 10);
function ovAt(p) { return along(OVS, p); }
function ovAng(p) { var a = ovAt(Math.max(0, p - 0.01)), b = ovAt(Math.min(1, p + 0.01)); return Math.atan2(b[1] - a[1], b[0] - a[0]) * 57.3; }
function sub(p0, p1) { var a = Math.floor(p0 * (OVS.length - 1)), b = Math.ceil(p1 * (OVS.length - 1)); return OVS.slice(a, b + 1); }
// k: قد إيه القناة مرسومة (0..1)، hl: المحطة المنوّرة (0..4)، o.egg: مكان البيضة p، o.ovary
function oviduct(t, k, hl, o) {
  o = o || {}; var s = "", segs = [[0, S_INF, C_INF], [S_INF, S_MAG, C_MAG], [S_MAG, S_IST, C_IST], [S_IST, S_SG, C_SG], [S_SG, 1, C_VAG]];
  k = k == null ? 1 : k;
  // المبيض: عنقود صفارات
  var ov = o.ovary == null ? 1 : o.ovary, Y = [[40, -206, 9], [52, -198, 6], [30, -196, 6], [46, -214, 5], [60, -210, 4], [34, -212, 4], [24, -206, 3.5], [56, -190, 3.5], [44, -190, 4]];
  if (ov > 0) { s += line(40, -224, 40, -212, INK, 1.4); Y.forEach(function (q, i) { var r = q[2] * (1 + 0.05 * Math.sin(t * 3 + i)); s += G(q[0], q[1], ov, circle(0, 0, r, i === 0 && o.ripe ? "#f7c64a" : YOLK, false, 1.2)); }); }
  if (k <= 0) return s;
  var kk = Math.max(0.02, k);
  segs.forEach(function (sg, i) { if (sg[0] >= kk) return; var P = sub(sg[0], Math.min(sg[1], kk)); if (P.length < 2) return; var w = i === 3 ? 22 : i === 1 ? 14 : 11; s += tube(P, w, sg[2]); if (hl === i) s += '<path d="' + smooth(P) + '" stroke="' + ORANGE + '" stroke-width="' + f(w + 10 + 2 * Math.sin(t * 5)) + '" fill="none" stroke-linecap="round" opacity=".28"/>'; });
  // القمع: بوق مفتوح ناحية المبيض
  s += op(clamp(k * 10), G(58, -180, 1, shape("M-14 -16 C-6 -6 -2 0 0 6 L10 4 C10 -4 12 -12 20 -20 Z", C_INF, true, 1.8), -10));
  // الخرج
  if (k > 0.98) s += circle(-136, -120, 4, C_VAG, false, 1.4);
  return s;
}
// الفرخة بالأشعة كاملة في مكانها
var HX = 330, HY = 930, HS = 2.05;
function W(q) { return [HX + q[0] * HS, HY + q[1] * HS]; }
function barn(t) { var s = paper() + R(-600, HY - 4, 1840, 700, "#e9d9b0", 0) + '<rect x="-600" y="' + (HY - 4) + '" width="1840" height="700" fill="url(#hatch)" opacity=".4"/>' + line(-600, HY - 4, 1240, HY - 4, INK, 3); for (var i = 0; i < 26; i++) { var x = -200 + i * 43, a = Math.sin(i * 2.3) * 0.6; s += line(x, HY + 6 + (i % 3) * 10, x + Math.cos(a) * 30, HY + 6 + (i % 3) * 10 + Math.sin(a) * 8, STRAWD, 3); } return s; }
// o: k (رسم القناة)، hl، egg (p أو null)، xr، eggRot، extra (رسم زيادة بإحداثيات الفرخة)، ovary، ripe، bones
function henSec(t, o) {
  o = o || {}; var inner = oviduct(t, o.k, o.hl, o);
  if (o.egg != null) { var q = ovAt(o.egg), st = eggState(o.egg); inner += (o.egg > S_INF ? E(q[0], q[1], eggSz(o.egg) * 1.25 + 4, eggSz(o.egg) * 0.95 + 4, "rgba(240,160,140,.55)", 1.6, ' transform="rotate(' + f(ovAng(o.egg) + (o.eggRot || 0)) + ' ' + f(q[0]) + ' ' + f(q[1]) + ')"') : "") + eggAt(q[0], q[1], eggSz(o.egg), ovAng(o.egg) + (o.eggRot || 0), st, t); }
  if (o.extra) inner += o.extra;
  return barn(t) + hen(HX, HY, HS, t, { xr: o.xr == null ? 1 : o.xr, inner: inner, bones: o.bones, peck: o.peck });
}
// مكان نقطة من القناة في العالم (للكاميرا)
function OW(p) { return W(ovAt(p)); }
function camOn(p, z0, z1, dx, dy) { var q = OW(p); return camMove([q[0] + (dx || 0), q[1] + (dy || 0), z0], [q[0] + (dx || 0), q[1] + (dy || 0), z1]); }
// اسم المحطة جنب الحتة بتاعتها (إحداثيات العالم)
function stTag(text, x, y, k, col) { return tag(text, x, y, k, col || INK, 12); }
function sperm(x, y, a, t, i) { var d = "M0 0"; for (var j = 1; j <= 6; j++) d += " L" + f(-j * 5) + " " + f(Math.sin(t * 12 + j + i) * 3); return G(x, y, 1, '<path d="' + d + '" stroke="' + INK + '" stroke-width="1.6" fill="none"/>' + E(2, 0, 4, 3, "#fff", 1.2), a); }
// تقويم صغير
function calendar(x, y, n, k) { return pbub(x, y, k, card(-70, -80, 140, 160, "#fff") + R(-70, -80, 140, 40, ORANGE, 2.6, 0) + T("يوم", 0, -50, 22, "#fff", 800) + T(ar(n), 0, 40, 64, INK, 900)); }
function grain(x, y, r) { return E(x, y, r * 1.4, r, "#e0b860", 1.2); }
function nest(x, y, s) { var g = E(0, 0, 150, 40, STRAW, 2.6) + '<ellipse cx="0" cy="0" rx="150" ry="40" fill="url(#hatch)" opacity=".5"/>'; for (var i = 0; i < 16; i++) { var a = i / 16 * 6.28; g += line(Math.cos(a) * 140, Math.sin(a) * 34, Math.cos(a + 0.5) * 120, Math.sin(a + 0.5) * 30 - 10, STRAWD, 3); } return G(x, y, s || 1, g); }
function tree(x, y, s, t) { var sw = Math.sin(t * 1.2 + x) * 4; return G(x, y, s, R(-14, -160, 28, 160, "#8a5a34", 2.4) + circle(sw, -200, 80, "#6f8f4c", true, 2.4) + circle(-60 + sw, -160, 55, "#7da055", false, 2.2) + circle(60 + sw, -170, 60, "#5f7f40", true, 2.2)); }
function fern(x, y, s, t) { var g = ""; for (var i = 0; i < 5; i++) { var a = -150 + i * 30 + Math.sin(t * 1.5 + i) * 4; g += G(0, 0, 1, shape("M0 0 C20 -30 60 -40 90 -30 C60 -20 30 -10 0 0 Z", i % 2 ? "#6f9a52" : "#5a8442", false, 1.8), a); } return G(x, y, s, g); }
function bigClock(x, y, r, t, sp, k) { return pbub(x, y, k, wallClock(0, 0, r, t, sp)); }

// ══════════════ المشاهد ══════════════
// 0: طبق بيض مقلي على الترابيزة، والفرخة بتظهر جنبه
function kitchen(t) { var s = paper() + R(-600, -600, 1840, 1300, "#efe3c8", 0) + '<rect x="-600" y="-600" width="1840" height="1300" fill="url(#hatch)" opacity=".15"/>'; s += R(-600, 700, 1840, 40, "#9a6a3e", 2.6) + R(-600, 740, 1840, 600, "#c79a6a", 0) + '<rect x="-600" y="740" width="1840" height="600" fill="url(#hatch)" opacity=".4"/>'; s += R(420, 220, 160, 180, "#cfe3ee", 3, 6) + line(500, 220, 500, 400, INK, 3) + line(420, 310, 580, 310, INK, 3); return s; }
function friedEgg(x, y, s, t) { return G(x, y, s, shape("M-80 0 C-90 -40 -40 -60 0 -50 C40 -70 95 -40 85 0 C95 40 40 55 0 45 C-50 60 -95 30 -80 0 Z", "#fdfcf6", false, 2.4) + circle(6, -2, 30, YOLK, false, 2.2) + '<path d="M-6 -16 q10 -8 22 -4" stroke="#fbe2a0" stroke-width="5" fill="none" stroke-linecap="round"/>'); }
function plate(x, y, s) { return G(x, y, s, E(0, 0, 170, 52, "#f8f6f0", 2.6) + E(0, -4, 120, 34, "none", 1.6)); }
function steam(x, y, t, k) { var s = ""; for (var i = 0; i < 3; i++) { var p = (t * 0.5 + i / 3) % 1; s += op(k * Math.sin(p * Math.PI) * 0.8, '<path d="M' + f(x + (i - 1) * 40) + ' ' + f(y - p * 90) + ' q12 -16 0 -32 q-12 -16 0 -32" stroke="' + GREY + '" stroke-width="3" fill="none" stroke-linecap="round"/>'); } return s; }
shot(0, camMove([320, 560, 1.0], [320, 560, 1.06]), function (u, d, t) {
  var s = kitchen(t) + plate(220, 690, 1) + friedEgg(220, 676, 1, t) + steam(220, 620, t, 1);
  s += eggOut(380, 668, 40, -15, SHELLB, t);
  var k = pop((u - 0.6) / 0.5);
  if (k > 0) s += G(520, 700, k, hen(0, 0, 0.75, t, {}));
  s += op(ease((u - 1.2) / 0.5), arrow(470, 560, 260, 600, ORANGE, 4, ease((u - 1.2) / 0.6)));
  s += tag("جوه الفرخة؟", 300, 470, (u - 1.6) / 0.4, ORANGE, 30);
  return s;
});
// 1: بيضة في قطاع: صفار وبياض سايحين، والقشرة متقطعة بعلامة استفهام
shot(1, camMove([320, 560, 1.0], [320, 540, 1.12]), function (u, d, t) {
  var s = paper(), wob = Math.sin(t * 4) * 4;
  s += G(320, 600, 1, eggAt(0, wob * 0.3, 150, -90, { white: 1, chal: 0, plump: 1 }, t));
  var L0 = 1000, k = ease((u - 1.2) / 1.2);
  s += G(320, 600, 1, '<path d="' + eggD(166) + '" fill="none" stroke="' + INK + '" stroke-width="16" stroke-dasharray="14 14" opacity=".5" transform="rotate(-90)"/>' + '<path d="' + eggD(166) + '" fill="none" stroke="' + SHELLW + '" stroke-width="10" stroke-dasharray="' + f(L0 * k) + ' ' + L0 + '" transform="rotate(-90)"/>');
  s += label(320, 600, 520, 330, "سايل", BLUE, ease((u - 0.5) / 0.6), 26) + label(440, 470, 120, 300, "قشرة ناشفة", OLIVE, ease((u - 1.4) / 0.6), 26);
  s += qMark(320, 880, (u - 2.2) / 0.4, t, 0.8);
  return s;
});
// 2: الفرخة من برا، وبعدين أشعة: مبيضين، واحد شغال وواحد ضامر
shot(2, camMove([330, 560, 1.0], [360, 540, 1.15]), function (u, d, t) {
  var xr = ease((u - 0.4) / 0.8), s = henSec(t, { k: 0, xr: xr, ovary: ease((u - 0.9) / 0.5) });
  // المبيض التاني الضامر
  var q2 = W([10, -212]); s += op(ease((u - 1.2) / 0.5), circle(q2[0], q2[1], 10, "#e9d6a8", false, 1.6) + circle(q2[0] + 10, q2[1] + 6, 5, "#e9d6a8", false, 1.2));
  var q1 = W([42, -204]);
  s += label(q1[0], q1[1] - 10, 520, 250, "الشمال ✓", OLIVE, ease((u - 1.6) / 0.6), 28);
  s += label(q2[0], q2[1], 230, 260, "اليمين", GREY, ease((u - 2.6) / 0.6), 26) + crossMark(230, 320, 0.6, (u - 3.0) / 0.4);
  var ck = pop((u - 3.6) / 0.4); if (ck > 0) s += G(160, 820, ck, E(0, 0, 34, 28, "#f6dd76", 2.2) + circle(22, -26, 18, "#f6dd76", false, 2.2) + shape("M38 -28 L50 -24 L38 -20 Z", BEAK, false, 1.4) + circle(26, -30, 2.5, INK, false, 0)) + tag("وهي كتكوتة", 300, 840, (u - 3.8) / 0.4, BLUE, 24);
  return s;
});
// 3: تقريب على المبيض: عنقود صفارات، وجنبه عنقود عنب
var OVW = W([42, -204]);
shot(3, camMove([OVW[0], OVW[1] + 40, 2.2], [OVW[0], OVW[1] + 30, 2.5]), function (u, d, t) {
  var s = henSec(t, { k: 0.06, ovary: 1 });
  var g = ""; for (var i = 0; i < 9; i++) { var a = i * 0.9, r = 13 - (i % 3) * 2; g += circle(Math.cos(a) * 18 * (1 + i * 0.08), 10 + i * 6 + Math.sin(a) * 6, r, "#8a5fa8", false, 1.6); } g = line(0, -30, 0, 0, "#5a8442", 4) + shape("M0 -20 C16 -34 30 -30 34 -20 C22 -18 10 -16 0 -20 Z", "#6f9a52", false, 1.4) + g;
  s += pbub(OVW[0] - 80, OVW[1] + 70, (u - 1.2) / 0.4, G(0, 0, 0.7, g)) + op(ease((u - 1.5) / 0.4), T("=", OVW[0] - 40, OVW[1] + 80, 24, INK, 900));
  s += label(OVW[0], OVW[1] - 10, OVW[0] + 20, OVW[1] - 80, "المبيض", OLIVE, ease((u - 0.3) / 0.6), 13);
  for (var j = 0; j < 4; j++) s += op(0.4 + 0.4 * Math.sin(t * 4 + j), circle(OVW[0] - 20 + j * 14, OVW[1] - 30 - (t * 10 + j * 7) % 20, 1.6, ORANGE, false, 0));
  return s;
});
// 4: صفارة واحدة كبيرة بعدسة مكبرة: خلية واحدة
shot(4, camMove([320, 560, 1.0], [320, 560, 1.1]), function (u, d, t) {
  var s = paper(), r = 150 + 4 * Math.sin(t * 2);
  s += circle(320, 600, r, YOLK, false, 3) + '<circle cx="320" cy="600" r="' + f(r) + '" fill="url(#hatch)" opacity=".18"/>';
  for (var i = 0; i < 4; i++) s += circle(320, 600, r * (0.3 + i * 0.17), "none", false, 1.2);
  s += circle(320, 600 - r * 0.72, 22, "#fff8e6", false, 2) + circle(320, 600 - r * 0.72, 8, "#e9d6a8", false, 1);
  s += label(320, 600 - r * 0.72, 500, 330, "النواة", BLUE, ease((u - 1.6) / 0.6), 24);
  s += tag("خلية واحدة", 320, 900, (u - 0.8) / 0.4, ORANGE, 32);
  var mx = lerp(150, 470, (Math.sin(t * 0.8) + 1) / 2), my = 640;
  s += op(ease((u - 0.2) / 0.4), circle(mx, my, 60, "rgba(220,235,240,.35)", false, 5) + line(mx + 42, my + 42, mx + 100, my + 100, INK, 12));
  return s;
});
// 5: الصفارة بتكبر عشر أيام: تقويم وحلقات بتتزوّد
shot(5, camMove([320, 560, 1.0], [320, 560, 1.05]), function (u, d, t) {
  var s = paper(), n = counter(u, 0.2, d - 0.4, 1, 10), r = lerp(30, 140, (n - 1) / 9);
  s += circle(260, 620, r, YOLK, false, 3);
  for (var i = 1; i < n; i++) s += circle(260, 620, lerp(30, 140, i / 9) * 0.98, "none", false, 1, "");
  s += calendar(510, 380, n, 1);
  s += tag("بتستوي", 260, 870, (u - 1.6) / 0.4, OLIVE, 28);
  return s;
});
// 6: القناة كلها بتترسم، ومسطرة ستين سنتي
shot(6, camMove([300, 600, 1.15], [300, 600, 1.0]), function (u, d, t) {
  var k = ease((u - 0.2) / 2.0), s = henSec(t, { k: k, ovary: 1, egg: lerp(-0.02, 0.02, ease((u - 0.2) / 1.5)) < 0 ? null : 0.0 });
  s += label(OW(0.3)[0], OW(0.3)[1], 470, 260, "قناة البيض", OLIVE, ease((u - 1.0) / 0.6), 28);
  var rk = ease((u - 2.4) / 0.8); s += op(rk, R(80, 990, 480 * rk, 30, "#f6e7a8", 2.4, 4)); for (var i = 0; i <= 6; i++) if (i / 6 <= rk) s += line(80 + i * 80, 990, 80 + i * 80, 1006, INK, 2);
  s += numBox("٦٠ سم", 320, 960, (u - 3.0) / 0.4, 24);
  return s;
});
// 7: القمع: الصفارة بتقع فيه، وساعة ربع ساعة، وحيوانات منوية
shot(7, camOn(0.02, 2.4, 2.7, -10, 10), function (u, d, t) {
  var p = lerp(0, S_INF * 0.9, ease((u - 0.3) / 2.0)), s = henSec(t, { hl: 0, egg: p, ovary: 1 });
  var q = OW(S_INF * 0.4);
  s += stTag("القمع", q[0] + 30, q[1] - 70, (u - 0.4) / 0.4, OLIVE);
  s += bigClock(q[0] - 80, q[1] + 20, 22, t, 1.5, (u - 1.2) / 0.4) + op(ease((u - 1.4) / 0.3), T("١٥ د", q[0] - 80, q[1] + 54, 12, INK, 900));
  var sk = ease((u - 2.4) / 0.5); if (sk > 0) { var e = OW(p); for (var i = 0; i < 5; i++) { var a = (i - 2) * 0.5 + 3.4, rr = lerp(60, 14, ease((u - 2.4 - i * 0.08) / 1.2)); s += op(sk, sperm(e[0] + Math.cos(a) * rr, e[1] + Math.sin(a) * rr, a * 57.3 + 180, t, i)); } s += op(ease((u - 3.4) / 0.3) * (0.6 + 0.4 * Math.sin(t * 8)), circle(e[0], e[1], 22, "none", false, 2.4).replace(INK, ORANGE)); }
  s += stTag("التلقيح هنا", q[0] + 10, q[1] + 90, (u - 3.0) / 0.4, ORANGE);
  return s;
});
// 8: الماجنوم: البياض بيتلف، تلات ساعات
shot(8, camMove([OW(0.2)[0], OW(0.2)[1] + 10, 2.0], [OW(0.3)[0], OW(0.3)[1] + 10, 2.1]), function (u, d, t) {
  var p = lerp(S_INF, S_MAG - 0.04, ease((u - 0.2) / (d - 0.6))), s = henSec(t, { hl: 1, egg: p, ovary: 1 });
  var q = OW(0.25);
  s += stTag("الماجنوم", q[0] + 20, q[1] - 90, (u - 0.3) / 0.4, OLIVE);
  s += bigClock(q[0] + 110, q[1] - 30, 24, t, 3, (u - 1.6) / 0.4) + op(ease((u - 1.8) / 0.3), T("٣ ساعات", q[0] + 110, q[1] + 10, 12, INK, 900));
  var e = OW(p); s += label(e[0], e[1] + 8, q[0] + 20, q[1] + 100, "البياض", BLUE, ease((u - 1.0) / 0.6), 14);
  return s;
});
// 9: دايرة تكبير: البيضة بتلف والحبلين بيتبرموا
shot(9, camMove([320, 560, 1.0], [320, 560, 1.06]), function (u, d, t) {
  var s = henSec(t, { hl: 1, egg: 0.38, ovary: 1 }) + '<rect x="-600" y="-600" width="1840" height="2000" fill="' + PAPER + '" opacity=".55"/>';
  var rot = u * 160, inner = paper() + eggAt(0, 0, 150, rot * 0.25, { white: 1, chal: ease((u - 0.6) / 1.4), plump: 0.6, chalT: u * 4 }, t);
  for (var i = 0; i < 3; i++) { var a = (t * 1.6 + i * 2.1); inner += '<path d="M' + f(Math.cos(a) * 190) + ' ' + f(Math.sin(a) * 190) + ' A190 190 0 0 1 ' + f(Math.cos(a + 0.6) * 190) + ' ' + f(Math.sin(a + 0.6) * 190) + '" stroke="' + ORANGE + '" stroke-width="5" fill="none" stroke-linecap="round"/>'; }
  s += inset(320, 600, 230, inner, (u - 0.1) / 0.4);
  s += label(320 + 110, 600, 200, 330, "حبلين", OLIVE, ease((u - 2.4) / 0.6), 28) + tag("الصفار في النص", 320, 920, (u - 3.2) / 0.4, BLUE, 26);
  return s;
});
// 10: البرزخ: غشاءين بيتلفوا
shot(10, camMove([OW(0.5)[0], OW(0.5)[1], 2.4], [OW(0.52)[0], OW(0.52)[1], 2.6]), function (u, d, t) {
  var p = lerp(S_MAG, S_IST - 0.01, ease((u - 0.2) / (d - 0.5))), s = henSec(t, { hl: 2, egg: p, ovary: 1 });
  var q = OW(0.51);
  s += stTag("البرزخ", q[0], q[1] - 70, (u - 0.3) / 0.4, OLIVE);
  var e = OW(p); s += label(e[0] + 10, e[1] - 20, q[0] + 40, q[1] + 70, "غشاءين", BLUE, ease((u - 1.8) / 0.6), 13);
  s += bigClock(q[0] - 80, q[1] + 50, 18, t, 2, (u - 3.0) / 0.4) + op(ease((u - 3.2) / 0.3), T("ساعة", q[0] - 80, q[1] + 82, 11, INK, 900));
  return s;
});
// 11: غدة القشرة: أطول محطة، ساعة بتجري عشرين ساعة
var SGQ = OW(0.7);
shot(11, camMove([SGQ[0], SGQ[1], 1.7], [SGQ[0], SGQ[1], 2.1]), function (u, d, t) {
  var p = lerp(S_IST, 0.63, ease((u - 0.1) / 1.5)), s = henSec(t, { hl: 3, egg: p, ovary: 1 });
  s += stTag("غدة القشرة", SGQ[0] + 10, SGQ[1] - 80, (u - 0.4) / 0.4, OLIVE);
  s += bigClock(SGQ[0] + 100, SGQ[1] + 30, 32, t, 6, (u - 1.4) / 0.4) + numBox("٢٠ ساعة", SGQ[0] + 100, SGQ[1] + 90, (u - 1.8) / 0.4, 9);
  return s;
});
// 12: الماية بتدخل والبيضة بتتنفخ
shot(12, camMove([SGQ[0], SGQ[1], 2.6], [SGQ[0], SGQ[1], 2.9]), function (u, d, t) {
  var pl = ease((u - 0.4) / 2.2), p = 0.63, q = OW(p), s = henSec(t, { hl: 3, egg: null, ovary: 1 });
  var st = eggState(p); st.plump = pl; st.shell = 0; st.color = 0; st.cut = 0;
  s += E(q[0], q[1], 46, 36, "rgba(240,160,140,.55)", 1.6, ' transform="rotate(' + f(ovAng(p)) + ' ' + f(q[0]) + ' ' + f(q[1]) + ')"') + eggAt(q[0], q[1], 32 * lerp(0.92, 1.0, pl), ovAng(p), st, t);
  for (var i = 0; i < 8; i++) { var a = i / 8 * 6.28 + 0.3, ph = (t * 0.8 + i / 8) % 1, rr = lerp(70, 34, ph); s += op(Math.sin(ph * Math.PI), dropS(q[0] + Math.cos(a) * rr, q[1] + Math.sin(a) * rr, 0.22, "#bfe0f0")); }
  s += stTag("ماية", q[0] - 50, q[1] - 60, (u - 0.3) / 0.4, BLUE);
  return s;
});
// 13: الكالسيوم بيترسب طبقة ورا طبقة (دايرة تكبير على القشرة)
shot(13, camMove([SGQ[0], SGQ[1], 2.6], [SGQ[0], SGQ[1], 2.4]), function (u, d, t) {
  var p = lerp(0.64, 0.79, ease((u - 0.2) / (d - 0.4))), s = henSec(t, { hl: 3, egg: p, ovary: 1 });
  var q = OW(p);
  for (var i = 0; i < 10; i++) { var a = i / 10 * 6.28, ph = (t * 0.9 + i / 10) % 1, rr = lerp(60, 36, ph); s += op(Math.sin(ph * Math.PI), R(q[0] + Math.cos(a) * rr - 2.5, q[1] + Math.sin(a) * rr - 2.5, 5, 5, "#fff", 1)); }
  var k = ease((u - 0.2) / (d - 0.6)), inner = paper() + R(-140, 40, 280, 120, ALB, 0) + line(-140, 40, 140, 40, "#8fa19c", 3);
  for (var j = 0; j < 6; j++) { var h = clamp(k * 6 - j); if (h > 0) inner += R(-140, 30 - j * 22 - 22 * h, 280, 22 * h, j % 2 ? "#f4efe2" : "#e8e1d0", 1.4); }
  for (var c = 0; c < 6; c++) { var ph2 = (t * 0.7 + c / 6) % 1; inner += op(1 - ph2, R(-110 + c * 44, -140 + ph2 * 100, 10, 10, "#fff", 1.2)); }
  s += inset(q[0] + 10, q[1] - 100, 62, G(0, 0, 0.4, inner), (u - 0.6) / 0.4) + stTag("كربونات الكالسيوم", q[0] + 10, q[1] - 178, (u - 0.8) / 0.4, BLUE);
  return s;
});
// 14: الكالسيوم من الأكل ومن العضم
shot(14, camMove([340, 600, 1.0], [340, 600, 1.04]), function (u, d, t) {
  var bones = "";
  var bk = ease((u - 2.2) / 0.5);
  [[-8, 0], [22, 0]].forEach(function (q) { bones += op(bk, line(q[0], -62, q[0] + 6, -10, "#fff", 8) + line(q[0], -62, q[0], -110, "#fff", 10)); });
  bones += op(bk * (0.5 + 0.5 * Math.sin(t * 6)), circle(4, -90, 26, "none", false, 0) + '<circle cx="4" cy="-90" r="30" fill="none" stroke="' + ORANGE + '" stroke-width="3" stroke-dasharray="5 5"/>');
  var path1 = [[150, -280], [110, -240], [80, -200], [40, -170], [-30, -120], [-60, -104]], path2 = [[4, -100], [-20, -100], [-50, -100]];
  var fl = op(ease((u - 0.6) / 0.5), flow(path1, t, 6, CAL, 0.5, 3.4)) + op(bk, flow(path2, t, 4, "#fff", 0.6, 3.4, 1, ORANGE));
  var s = henSec(t, { hl: 3, egg: 0.75, ovary: 1, extra: fl, bones: "", peck: true });
  // العضم فوق الفرخة (بنفس إحداثياتها)
  s += G(HX, HY, HS, bones);
  // طبق الأكل
  s += E(640, HY - 10, 80, 18, "#9a6a3e", 2.4); for (var i = 0; i < 9; i++) s += grain(590 + i * 12, HY - 22 + Math.sin(i) * 3, 5);
  s += label(620, HY - 30, 540, 300, "أكلها", OLIVE, ease((u - 0.8) / 0.6), 28) + label(HX + 4 * HS, HY - 90 * HS, 270, 300, "عضمها", ORANGE, ease((u - 2.4) / 0.6), 28);
  return s;
});
// 15: المسام: دايرة تكبير على القشرة وفقاعات هوا بتعدي
shot(15, camMove([320, 560, 1.0], [320, 560, 1.08]), function (u, d, t) {
  var s = paper() + eggOut(320, 760, 130, -90, SHELLW, t);
  var inner = paper() + R(-200, -200, 400, 400, "#f4efe2", 0);
  for (var i = 0; i < 7; i++) { var x = -150 + i * 50; inner += R(x - 5, -200, 10, 400, "#cdbf9f", 1.2); }
  inner += R(-200, 60, 400, 200, "#e4f0ee", 1.6);
  for (var j = 0; j < 7; j++) { var ph = (t * 0.6 + j / 7) % 1, x2 = -150 + j * 50; inner += op(Math.sin(ph * Math.PI), circle(x2, lerp(-180, 160, ph), 7, "#cfe7f2", false, 1.4)); }
  s += inset(320, 420, 170, inner, (u - 0.2) / 0.4) + line(320, 590, 320, 650, INK, 2.4);
  s += numBox("آلاف المسام", 320, 200, (u - 1.0) / 0.4, 22);
  s += op(ease((u - 2.4) / 0.5), G(320, 770, 0.9, E(0, 10, 50, 40, "#f6dd76", 2) + circle(30, -24, 26, "#f6dd76", false, 2) + shape("M54 -26 L68 -22 L54 -18 Z", BEAK, false, 1.4) + circle(36, -30, 3, INK, false, 0)));
  return s;
});
// 16: اللون: بيضة بتتلوّن بني، وجنبها فرخة بيضا وبيضتها
shot(16, camMove([320, 560, 1.0], [320, 560, 1.06]), function (u, d, t) {
  var s = barn(t), ck = ease((u - 0.3) / 1.4);
  s += hen(170, HY, 1.0, t, { col: HENW, colD: HENWD }) + hen(470, HY, 1.0, t, {});
  s += eggOut(170, 520, 70, -90, SHELLW, t) + eggOut(470, 520, 70, -90, mixC(SHELLW, SHELLB, ck), t);
  if (ck < 1) { var bx = 470 + Math.sin(t * 6) * 40, by = lerp(600, 450, ck); s += G(bx, by, 1, R(-6, 0, 12, 70, "#9a6a3e", 2) + shape("M-10 0 L10 0 L6 -22 L-6 -22 Z", SHELLB, false, 1.8), 20); }
  s += tag("أبيض", 170, 360, (u - 1.8) / 0.4, GREY, 26) + tag("بني", 470, 360, (u - 1.4) / 0.4, ORANGE, 26);
  return s;
});
// 17: طبقة الورنيش، والميكروبات بتخبط وترجع
shot(17, camMove([320, 560, 1.0], [320, 560, 1.08]), function (u, d, t) {
  var s = paper(), k = ease((u - 0.3) / 1.0), sz = 170;
  s += eggOut(320, 600, sz, -90, SHELLB, t);
  s += G(320, 600, 1, '<path d="' + eggD(sz + 8) + '" fill="none" stroke="#9fd3ea" stroke-width="10" stroke-dasharray="' + f(1200 * k) + ' 1200" opacity=".8"/>', -90);
  s += op(k * (0.5 + 0.5 * Math.sin(t * 3)), G(320, 600, 1, '<path d="M-110 -40 q20 -40 70 -50" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round"/>', -90));
  var gk = ease((u - 1.4) / 0.4);
  for (var i = 0; i < 5; i++) { var a = i / 5 * 6.28 + 0.4, ph = Math.abs(Math.sin(t * 1.6 + i)), rr = lerp(310, 240, ph); s += op(gk, germ(320 + Math.cos(a) * rr * 0.8, 600 + Math.sin(a) * rr, 16, t, ["#6b7d3c", "#46698a", "#8a5fa8"][i % 3], i % 2 ? "b" : "v")); }
  s += label(320 + 150, 600 - 60, 540, 250, "الورنيش", BLUE, ease((u - 0.8) / 0.6), 26);
  return s;
});
// 18: البيضة نازلة بالطرف المدبب، وبعدين بتلف وتطلع بالعريض
var VQ = OW(0.93);
shot(18, camMove([VQ[0] + 30, VQ[1], 2.0], [VQ[0] + 10, VQ[1] + 10, 2.1]), function (u, d, t) {
  var p = lerp(0.84, 0.95, ease((u - 0.2) / 1.6)), rot = 180 * ease((u - 2.4) / 1.0), s = henSec(t, { hl: 4, egg: p, eggRot: rot, ovary: 1 });
  var e = OW(p);
  if (u < 2.3) s += op(ease((u - 0.3) / 0.4), circle(e[0] + Math.cos(ovAng(p) / 57.3) * 36, e[1] + Math.sin(ovAng(p) / 57.3) * 36, 12, "none", false, 0) + '<circle cx="' + f(e[0] + Math.cos(ovAng(p) / 57.3) * 34) + '" cy="' + f(e[1] + Math.sin(ovAng(p) / 57.3) * 34) + '" r="12" fill="none" stroke="' + ORANGE + '" stroke-width="3"/>') + stTag("المدبب", e[0] + 10, e[1] - 60, (u - 0.4) / 0.4, ORANGE);
  else s += op(ease((u - 2.4) / 0.4), '<path d="M' + f(e[0] - 50) + ' ' + f(e[1]) + ' A50 50 0 1 1 ' + f(e[0]) + ' ' + f(e[1] + 50) + '" stroke="' + ORANGE + '" stroke-width="4" fill="none" stroke-dasharray="8 6"/>') + stTag("العريض", e[0] - 10, e[1] - 64, (u - 3.4) / 0.4, OLIVE);
  return s;
});
// 19: الرحلة كلها ٢٥ ساعة، والبيضة نزلت في العش وصفارة جديدة بتنزل
shot(19, camMove([290, 600, 0.95], [290, 600, 0.98]), function (u, d, t) {
  var p2 = lerp(0, S_INF * 0.8, ease((u - 2.6) / 2.0)), s = henSec(t, { egg: u > 2.4 ? p2 : null, ovary: 1, xr: 1 });
  var ek = ease((u - 0.2) / 0.8), eq = W([-140, -120]);
  s += eggOut(lerp(eq[0], eq[0] - 40, ek), lerp(eq[1], HY - 30, ek), 34, lerp(180, 160, ek), SHELLB, t);
  s += numBox("٢٥ ساعة", 320, 230, (u - 0.8) / 0.4, 26) + bigClock(130, 230, 40, t, 8, (u - 0.6) / 0.4);
  s += tag("صفارة جديدة", 480, 330, (u - 3.0) / 0.4, OLIVE, 24);
  return s;
});
// 20: فرخة قاعدة على البيض لوحدها، والديك عليه ✗
shot(20, camMove([320, 560, 1.0], [320, 560, 1.06]), function (u, d, t) {
  var s = barn(t) + nest(200, HY - 20, 1);
  for (var i = 0; i < 3; i++) s += eggOut(150 + i * 50, HY - 40, 22, -80 + i * 20, SHELLB, t);
  s += hen(220, HY - 40, 1.0, t, { sit: 1 });
  var rk = pop((u - 0.8) / 0.4); if (rk > 0) s += G(500, HY, rk, hen(0, 0, 0.95, t, { rooster: 1, col: "#c56a2c", colD: "#8f4a1e" }));
  s += crossMark(500, HY - 200, 1.4, (u - 1.6) / 0.4);
  s += tag("مش ملقّح", 320, 300, (u - 3.0) / 0.4, ORANGE, 30);
  return s;
});
// 21: الفرخة البرية في غابة في آسيا، وعدد قليل من البيض
shot(21, camMove([320, 560, 1.0], [320, 580, 1.08]), function (u, d, t) {
  var s = paper() + R(-600, -600, 1840, 1530, "#dfe8cf", 0) + R(-600, 930, 1840, 600, "#9fae7a", 0) + '<rect x="-600" y="930" width="1840" height="600" fill="url(#hatch)" opacity=".4"/>' + line(-600, 930, 1240, 930, INK, 3);
  s += tree(80, 930, 1.3, t) + tree(560, 930, 1.5, t) + tree(330, 930, 1.0, t) + fern(40, 940, 1.2, t) + fern(600, 945, 1.1, t);
  s += hen(300, 930, 1.05, t, { jungle: 1, peck: u > 2 });
  var n = counter(u, 1.2, 3.0, 0, 15), ek = ease((u - 1.0) / 1.0);
  for (var i = 0; i < 4; i++) s += op(ek, eggOut(470 + i * 34, 920, 16, -80, "#f1e2c8", t));
  s += numBox("١٠ - ١٥ بيضة في السنة", 320, 250, (u - 2.0) / 0.4, 22) + tag("آسيا", 120, 360, (u - 0.5) / 0.4, OLIVE, 26);
  return s;
});
// 22: فرخة البيض النهاردة: البيض بيتكوّم والعداد بيوصل تلتمية
shot(22, camMove([320, 560, 1.0], [320, 560, 1.05]), function (u, d, t) {
  var s = barn(t) + hen(140, HY, 1.0, t, { col: HENW, colD: HENWD }), n = counter(u, 0.3, d - 0.6, 0, 300), m = Math.ceil(n / 300 * 60);
  for (var i = 0; i < m; i++) { var row = Math.floor(i / 10), col = i % 10; s += eggOut(300 + col * 30 + (row % 2) * 15, HY - 20 - row * 34, 15, -90, i % 3 ? SHELLB : SHELLW, t); }
  s += numBox(ar(n) + " بيضة في السنة", 320, 250, 1, 26);
  return s;
});
// 23: مشهد المتابعة: كارت الصفحة، لايك وبعدين متابعة
shot(23, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var tap = 2.0, pr = u > tap, s = paper() + pageCard(t, pr, pop((u - 0.1) / 0.4));
  var hp = ease((u - (tap - 0.8)) / 0.7) - ease((u - (tap + 0.3)) / 0.6), hx = lerp(600, 470, hp), hy = lerp(900, 670, hp) + (u > tap - 0.1 && u < tap + 0.1 ? 8 : 0);
  if (hp > 0.01) s += hand(hx, hy, 1.1, -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap) / 0.4), 6, 170);
  s += likeIcon(130, 890, (u - 1.0) / 0.35, t);
  for (var i = 0; i < 3; i++) { var q = wrap(t * 0.7 + i / 3, 0, 1); s += op(ease((u - 1.1) / 0.3) * (1 - q), heart(130 + (i - 1) * 40, 830 - q * 120, 0.5, "#e0424b")); }
  return s;
});
function germ(x, y, r, t, col, kind, k) {
  k = k == null ? 1 : pop(k); if (k <= 0) return ""; var g = "", a = t * 40;
  if (kind === "b") { g = '<rect x="' + f(-r * 1.6) + '" y="' + f(-r * 0.7) + '" width="' + f(r * 3.2) + '" height="' + f(r * 1.4) + '" rx="' + f(r * 0.7) + '" fill="' + col + '" stroke="' + INK + '" stroke-width="2"/>'; for (var i = 0; i < 3; i++) g += '<path d="M' + f(-r * 1.6) + ' ' + f(-r * 0.3 + i * r * 0.3) + ' q' + f(-r * 0.5) + ' ' + f(r * 0.2 * Math.sin(t * 6 + i)) + ' ' + f(-r) + ' 0" stroke="' + INK + '" stroke-width="1.4" fill="none"/>'; return G(x, y, k, g, Math.sin(t * 2 + x) * 15); }
  if (kind === "c") { for (var j = 0; j < 4; j++) g += circle((j - 1.5) * r * 1.5, Math.sin(j * 1.3 + t * 3) * r * 0.25, r * 0.8, col, false, 1.6); return G(x, y, k, g, Math.sin(t + y) * 20); }
  for (var q = 0; q < 10; q++) { var b = q * 36 * Math.PI / 180; g += line(Math.cos(b) * r, Math.sin(b) * r, Math.cos(b) * r * 1.4, Math.sin(b) * r * 1.4, INK, 2) + circle(Math.cos(b) * r * 1.45, Math.sin(b) * r * 1.45, r * 0.16, col, false, 1.2); }
  g += circle(0, 0, r, col, false, 2.2) + circle(0, 0, r * 0.55, "none", false, 1.2) + '<path d="M' + f(-r * 0.5) + ' ' + f(-r * 0.2) + ' q' + f(r * 0.5) + ' ' + f(-r * 0.4) + ' ' + f(r) + ' 0" stroke="#fff" stroke-width="2" fill="none" opacity=".6"/>';
  return G(x, y, k, g, a);
}
