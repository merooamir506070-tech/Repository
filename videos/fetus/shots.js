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
// الرحم أثناء الحمل: مشهد لكل سطر (0 لـ23)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص (320, 522).
// الرسمة المشتركة: قطاع جانبي لست حامل momSec()، الوش ناحية اليمين، والرحم بيكبر جواها بـ g (0 قبل الحمل ← 1 الأسبوع ٣٦).

// ══════════════ ألوان ══════════════
var MUS = "#d98a86", MUSD = "#b9625e", LINE = "#f2b8b0", AMN = "#d9eef3", PLAC = "#a8484a", FET = "#f3c9ae", FETD = "#dba489", SECT = "#f6dccb", SECTD = "#eec5ae";
var BLAD = "#f3dc8c", STOMC = "#e7a98f", GUT = "#eab79a", GUTD = "#c98f72", LUNG = "#f0b8b8", HEARTC = "#c94a48", RECT = "#c99a7a", PLUG = "#e9d77a", BUG = "#6f9f5a";
var HIJ_ = "#9b86b8", HIJD_ = "#7d6a99", CARDG = "#ad6068", CARDGD = "#8f4a52", TOPC = "#cf7f86", JEANS = "#cbb38c", JEANSD = "#ab9370";

// مكان الست في العالم: العانة عند (BX, BY)
var BX = 300, BY = 760, BS = 1.0;
function wp(x, y) { return [BX + x * BS, BY + y * BS]; }

// ── هندسة الرحم: g من 0 لـ1 ──
function UG(g) { var ry = lerp(40, 200, g), rx = lerp(30, 150, g); return { rx: rx, ry: ry, a: lerp(28, 6, g), ox: -22, oy: 12 }; }
// شكل الكمترى: الأصل عند العنق، والقاع لفوق
function pearD(rx, ry, wc) { return "M" + f(-wc) + " 0 C" + f(-wc) + " " + f(-ry * 0.3) + " " + f(-rx) + " " + f(-ry * 0.5) + " " + f(-rx) + " " + f(-ry * 1.05) + " C" + f(-rx) + " " + f(-ry * 1.75) + " " + f(-rx * 0.55) + " " + f(-ry * 2) + " 0 " + f(-ry * 2) + " C" + f(rx * 0.55) + " " + f(-ry * 2) + " " + f(rx) + " " + f(-ry * 1.75) + " " + f(rx) + " " + f(-ry * 1.05) + " C" + f(rx) + " " + f(-ry * 0.5) + " " + f(wc) + " " + f(-ry * 0.3) + " " + f(wc) + " 0 Z"; }
// نقطة من إحداثيات الرحم للجسم
function uPt(U, x, y) { var a = U.a * Math.PI / 180; return [U.ox + x * Math.cos(a) - y * Math.sin(a), U.oy + x * Math.sin(a) + y * Math.cos(a)]; }
function inUterus(U, px, py, m) { var a = -U.a * Math.PI / 180, dx = px - U.ox, dy = py - U.oy, x = dx * Math.cos(a) - dy * Math.sin(a), y = dx * Math.sin(a) + dy * Math.cos(a), ex = x / (U.rx + m), ey = (y + U.ry * 1.05) / (U.ry * 1.0 + m); return ex * ex + ey * ey < 1; }
// أبعد نقطة قدام في الرحم (عشان البطن تتكوّر عليها)
function uFront(U) { var best = [-999, 0]; for (var i = 0; i < 24; i++) { var th = i / 24 * 6.283, p = uPt(U, Math.cos(th) * U.rx, -U.ry * 1.05 + Math.sin(th) * U.ry); if (p[0] > best[0]) best = p; } return best; }

// ── الجنين ملفوف، الراس لتحت: مرسوم في مربع من -1 لـ1 ──
function fetus(t, o) {
  o = o || {}; var k = 0.03 * Math.sin(t * 2), g = "";
  g += '<path d="M0.35 0.15 C0.7 0.1 0.95 -0.35 0.85 -0.62" stroke="' + INK + '" stroke-width="0.09" fill="none"/><path d="M0.35 0.15 C0.7 0.1 0.95 -0.35 0.85 -0.62" stroke="#e9c27a" stroke-width="0.05" fill="none"/>';
  g += '<path d="M-0.42 0.3 C-0.6 -0.1 -0.5 -0.62 -0.1 -0.78 C0.3 -0.92 0.6 -0.6 0.5 -0.25 C0.42 0.05 0.3 0.25 0.1 0.38 Z" fill="' + FET + '" stroke="' + INK + '" stroke-width="0.04"/>';
  g += '<path d="M0.1 -0.62 C0.45 -0.72 0.58 -0.5 0.5 -0.35 C0.38 -0.2 0.1 -0.3 0.02 -0.42" fill="' + FET + '" stroke="' + INK + '" stroke-width="0.035"/>';   // رجل مطوية
  g += '<path d="M0.2 -0.05 C0.35 0.1 0.3 0.3 0.15 0.42" stroke="' + INK + '" stroke-width="0.11" fill="none" stroke-linecap="round"/><path d="M0.2 -0.05 C0.35 0.1 0.3 0.3 0.15 0.42" stroke="' + FET + '" stroke-width="0.065" fill="none" stroke-linecap="round"/>';   // دراع
  g += '<circle cx="0" cy="' + f(0.6 + k) + '" r="0.4" fill="' + FET + '" stroke="' + INK + '" stroke-width="0.04"/>';
  g += '<circle cx="0.2" cy="' + f(0.62 + k) + '" r="0.035" fill="' + INK + '"/><path d="M0.3 ' + f(0.78 + k) + ' q0.06 0.02 0.1 -0.03" stroke="' + INK + '" stroke-width="0.025" fill="none"/>';
  g += '<path d="M-0.2 ' + f(0.45 + k) + ' q0.08 -0.08 0.16 0" stroke="' + FETD + '" stroke-width="0.03" fill="none"/>';
  return g;
}

// ── الرحم نفسه بإحداثياته (العنق عند 0,0) ──
// o: g، t، sq (انقباض)، plug (سدادة)، fet (الجنين)، lining (تخن البطانة 0..1)، hot (توهج)
function uterus(o) {
  var g = o.g, t = o.t || 0, U = UG(g), sq = o.sq || 0, pul = 1 + 0.012 * Math.sin(t * 2.4) - 0.05 * sq, rx = U.rx * pul, ry = U.ry * pul, wc = lerp(14, 28, g), s = "";
  var D = pearD(rx, ry, wc);
  s += '<path d="' + D + '" fill="' + (sq > 0.3 ? MUSD : MUS) + '" stroke="' + INK + '" stroke-width="2.6"/>';
  s += '<path d="' + D + '" fill="url(#hatch)" opacity=".25"/>';
  for (var i = 0; i < 5; i++) { var kk = 0.55 + i * 0.09; s += '<path d="M' + f(-rx * kk) + ' ' + f(-ry * 1.05) + ' Q0 ' + f(-ry * (1.05 + kk * 0.95)) + ' ' + f(rx * kk) + ' ' + f(-ry * 1.05) + '" stroke="' + MUSD + '" stroke-width="1.4" fill="none" opacity=".45"/>'; }
  var li = o.lining == null ? clamp(g * 4) : o.lining, kin = lerp(0.62, 0.9, clamp(g * 1.6)), kc = lerp(0.2, 0.86, clamp(g * 1.6));
  var LD = '<g transform="translate(0 ' + f(-ry * 1.05 * (1 - kin) - 6) + ') scale(' + f(kin) + ')"><path d="' + pearD(rx, ry, wc * 0.5) + '" fill="' + LINE + '" stroke="' + MUSD + '" stroke-width="2"/></g>';
  if (li > 0.02 || g > 0.02) s += LD;
  if (g > 0.06) {
    var CD = pearD(rx * kc, ry * kc, 3), ty = -ry * 1.05 * (1 - kc) - 10;
    var inner = '<path d="' + CD + '" fill="' + AMN + '" stroke="' + INK + '" stroke-width="1.6"/>';
    // المشيمة على الجدار اللي ورا فوق
    inner += op(clamp((g - 0.15) / 0.2), '<path d="M' + f(-rx * kc * 0.95) + ' ' + f(-ry * kc * 1.2) + ' C' + f(-rx * kc * 1.02) + ' ' + f(-ry * kc * 1.8) + ' ' + f(-rx * kc * 0.4) + ' ' + f(-ry * kc * 2.02) + ' ' + f(-rx * kc * 0.05) + ' ' + f(-ry * kc * 1.98) + ' L' + f(-rx * kc * 0.15) + ' ' + f(-ry * kc * 1.78) + ' C' + f(-rx * kc * 0.5) + ' ' + f(-ry * kc * 1.75) + ' ' + f(-rx * kc * 0.78) + ' ' + f(-ry * kc * 1.55) + ' ' + f(-rx * kc * 0.78) + ' ' + f(-ry * kc * 1.25) + ' Z" fill="' + PLAC + '" stroke="' + INK + '" stroke-width="1.8"/>');
    if (o.fet !== false && g > 0.12) { var fs = ry * kc * 0.62 * clamp((g - 0.05) / 0.35 + 0.35); inner += op(clamp((g - 0.12) / 0.15), G(rx * kc * 0.05, -ry * kc * 1.08, fs, fetus(t))); }
    s += '<g transform="translate(0 ' + f(ty) + ')">' + inner + '</g>';
  } else s += '<path d="M0 ' + f(-6) + ' L0 ' + f(-ry * 1.6) + '" stroke="' + MUSD + '" stroke-width="2.4"/>';   // تجويف مقفول زي شق
  // العنق والسدادة
  s += R(-wc, -4, wc * 2, 14, MUS, 2.2, 4);
  if (o.plug) s += op(o.plug, E(0, -6, wc * 0.55, 10 + 4 * o.plug, PLUG, 2) + '<path d="M' + f(-wc * 0.3) + ' -8 q' + f(wc * 0.3) + ' -6 ' + f(wc * 0.6) + ' 0" stroke="#c4b25a" stroke-width="2" fill="none"/>');
  if (o.hot) s += op(o.hot * (0.5 + 0.3 * Math.sin(t * 6)), '<path d="' + D + '" fill="none" stroke="' + ORANGE + '" stroke-width="8"/>');
  return s;
}

// ── الست من الجنب (قطاع) ──
// o: g، t، xr (0 لابسة ← 1 قطاع)، hand (إيدها على البطن)، push (يفرض الزق)، bladSq، stomUp، lig (الرباط مشدود)، blood (سرعة الدم)، sq، plug، breath، oxy، dim (تبهيت الأعضاء غير المهمة)
function momBody(o) {
  var g = o.g || 0, t = o.t || 0, U = UG(g), fr = uFront(U), Bx = Math.max(56, fr[0] + 20), Bcy = Math.min(-60, fr[1]), push = o.push == null ? clamp((g - 0.4) / 0.6) : o.push;
  // البطن: من العانة لحد تحت الضلوع
  var body = "M-62 -632 C-64 -592 -90 -566 -115 -556 C-138 -540 -142 -460 -138 -400 C-134 -320 -110 -262 -106 -200 C-104 -140 -150 -82 -160 -10 C-166 50 -146 110 -130 180 L-118 460 L62 460 L64 120 C68 60 58 22 52 2"
    + " C" + f(52 + (Bx - 52) * 0.35) + " -14 " + f(Bx) + " " + f(Bcy + 90) + " " + f(Bx) + " " + f(Bcy)
    + " C" + f(Bx) + " " + f(Math.min(Bcy - 70, -300)) + " 76 " + f(Math.min(-330, Bcy - 40)) + " 62 -356"
    + " C70 -384 94 -414 90 -452 C86 -512 42 -546 20 -562 C6 -574 0 -588 -4 -632 Z";
  return { d: body, Bx: Bx, Bcy: Bcy, U: U, push: push };
}
function navelPt(o, B) { var k = clamp(1 - Math.abs(-230 - B.Bcy) / 240); return [lerp(57, B.Bx - 4, k * k * (3 - 2 * k)), -230]; }
function momSec(x, y, s, o) {
  o = o || {}; var g = o.g || 0, t = o.t || 0, B = momBody(o), U = B.U, push = B.push, xr = o.xr == null ? 1 : o.xr, dim = o.dim || 0, out = "";
  // الرجلين (بنطلون جينز واسع)
  out += shape("M-130 170 L-140 470 L-10 470 L0 200 Z", JEANSD, false, 2.6) + shape("M-118 150 L-100 470 L70 470 L64 120 Z", JEANS, false, 2.6);
  // الدراع اللي ورا (باهت)
  out += op(0.5, limb3([[-96, -540], [-118, -380], [-104, -240]], CARDGD, 34));
  // الجسم: جلد + قطاع
  out += '<path d="' + B.d + '" fill="' + SECT + '" stroke="' + INK + '" stroke-width="3"/>';
  var org = "";
  // العمود الفقري
  var SP = [[-104, -600], [-112, -480], [-106, -360], [-90, -250], [-92, -150], [-112, -70], [-136, 0], [-142, 50]];
  for (var i = 0; i < 26; i++) { var p = along(SP, i / 26), q = along(SP, (i + 0.5) / 26), a = Math.atan2(q[1] - p[1], q[0] - p[0]) * 180 / Math.PI; org += G(p[0], p[1], 1, R(-9, -15, 18, 30, i > 20 ? "#e6dcc4" : BONE, 1.6, 5), a - 90); }
  // الضلوع
  for (var r = 0; r < 5; r++) { var sy = -570 + r * 42; org += '<path d="M-100 ' + sy + ' C-40 ' + f(sy + 10) + ' 30 ' + f(sy + 40) + ' 64 ' + f(sy + 74) + '" stroke="' + INK + '" stroke-width="7.5" fill="none" opacity=".75"/><path d="M-100 ' + sy + ' C-40 ' + f(sy + 10) + ' 30 ' + f(sy + 40) + ' 64 ' + f(sy + 74) + '" stroke="' + BONE + '" stroke-width="4.5" fill="none"/>'; }
  // الحجاب الحاجز والرئة والقلب
  var dy = lerp(-430, -470, push) - (o.breath ? 0 : 0), lb = '<path d="M-118 -585 C-60 -600 20 -590 50 -560 C70 -520 64 -440 56 -380 C30 ' + f(dy - 10) + ' -40 ' + f(dy - 14) + ' -112 -372 Z" fill="' + LUNG + '" stroke="' + INK + '" stroke-width="2"/>';
  org += lb + '<path d="M-118 -585 C-60 -600 20 -590 50 -560 C70 -520 64 -440 56 -380 C30 ' + f(dy - 10) + ' -40 ' + f(dy - 14) + ' -112 -372 Z" fill="url(#hatch)" opacity=".2"/>';
  if (o.breath) for (var b = 0; b < 4; b++) org += op(0.5, '<path d="M-90 ' + f(-560 + b * 40) + ' q40 ' + f(8 * Math.sin(t * 6 + b)) + ' 90 0" stroke="#d99090" stroke-width="3" fill="none"/>');
  var hb = 1 + 0.06 * Math.max(0, Math.sin(t * 7));
  org += G(10, dy - 50, hb, shape("M0 34 C-40 10 -42 -26 -18 -30 C-6 -32 0 -24 0 -18 C0 -24 8 -34 22 -30 C44 -22 38 12 0 34 Z", HEARTC, false, 2.2));
  org += '<path d="M-116 -372 C-40 ' + f(dy - 14) + ' 30 ' + f(dy - 10) + ' 62 -362" stroke="' + (o.diaHot ? ORANGE : "#b5655a") + '" stroke-width="' + (o.diaHot ? 9 : 6) + '" fill="none"/>';
  // المعدة والمريء
  var sx = lerp(4, -6, push), syy = lerp(-312, -350, push) + (o.stomUp || 0) * -20, ss = lerp(1, 0.78, push);
  org += tube([[-20, -600], [-26, -480], [sx - 18, syy - 40 * ss]], 12, "#e2a08a");
  org += G(sx, syy, ss, shape("M-30 -40 C-70 -40 -78 0 -60 26 C-40 52 30 56 62 30 C78 16 70 -6 52 -6 C30 -6 16 6 0 -6 C-10 -14 -6 -40 -30 -40 Z", STOMC, true, 2.4));
  if (o.burn) { for (var fl = 0; fl < 3; fl++) { var fp = (t * 1.6 + fl / 3) % 1; org += op(o.burn * (1 - fp), G(-24 + fl * 6, syy - 60 - fp * 120, 0.6 + 0.4 * (1 - fp), shape("M0 -30 C12 -14 16 0 10 12 C6 20 -6 20 -10 12 C-16 0 -10 -14 0 -30 Z", "#f08a3a", false, 1.6))); } }
  // المصارين: لفات، اللي جوه الرحم بتتزق لورا ولفوق
  for (var gi = 0; gi < 34; gi++) {
    var gx = -95 + (gi % 6) * 28 + (Math.floor(gi / 6) % 2) * 14, gy = -270 + Math.floor(gi / 6) * 40, rr = 15;
    if (gy < syy + 40 && gx > -60) continue;
    if (inUterus(U, gx, gy, 14) || (gy > -60 && gx > -20)) { var pk = gi * 0.37 % 1; gx = -90 + hash(gi) * 26 - push * 8; gy = lerp(-330, -120, pk) - push * 30; rr = 11; if (inUterus(U, gx, gy, 8)) continue; }
    org += '<circle cx="' + f(gx + 2 * Math.sin(t + gi)) + '" cy="' + f(gy) + '" r="' + (rr - 2) + '" fill="' + GUT + '" stroke="' + GUTD + '" stroke-width="1.8" opacity=".8"/><path d="M' + f(gx - rr * 0.5) + ' ' + f(gy) + ' q' + f(rr * 0.5) + ' ' + f(-rr * 0.6) + ' ' + f(rr) + ' 0" stroke="' + GUTD + '" stroke-width="1.6" fill="none"/>';
  }
  // المستقيم والمهبل
  org += tube([[-118, -70], [-122, -10], [-100, 40], [-86, 80]], 16, RECT);
  var cv = uPt(U, 0, 10); org += tube([cv, [-14, 46], [-4, 80]], 11, "#e9a6a0");
  // عضمة العانة
  org += G(42, -6, 1, E(0, 0, 13, 30, BONE, 2.4), -18);
  // المثانة
  var bs = clamp((g - 0.03) / 0.5) * 0.7 + (o.bladSq || 0) * 0.3, bry = lerp(28, 11, bs);
  org += E(lerp(12, 20, bs), lerp(-34, -14, bs), lerp(28, 40, bs), bry, BLAD, 2.4) + (o.bladHot ? op(0.5 + 0.3 * Math.sin(t * 6), '<ellipse cx="' + f(lerp(12, 20, bs)) + '" cy="' + f(lerp(-34, -14, bs)) + '" rx="' + f(lerp(28, 40, bs) + 8) + '" ry="' + f(bry + 8) + '" fill="none" stroke="' + ORANGE + '" stroke-width="5"/>') : "");
  // الأوعية: شريان رايح للرحم
  var ua = uPt(U, -U.rx * 0.9, -U.ry * 0.7), VP = [[-104, -200], [-80, -120], [-60, -70], ua];
  org += tube(VP, 7 + (o.blood || 0) * 3, "#c44a44");
  if (o.blood) org += flow(VP, t, 6, "#f4d0c8", 0.3 + o.blood * 1.2, 3.5);
  // الأربطة المستديرة: من جنب الرحم لتحت قدام
  var lg = uPt(U, U.rx * 0.75, -U.ry * 1.4), lgEnd = [58, -40], tense = o.lig || 0;
  org += '<path d="M' + f(lg[0]) + ' ' + f(lg[1]) + ' Q' + f((lg[0] + 58) / 2 + 20 - tense * 18) + ' ' + f((lg[1] - 40) / 2) + ' ' + lgEnd[0] + ' ' + lgEnd[1] + '" stroke="' + INK + '" stroke-width="' + f(9 - tense * 3) + '" fill="none" opacity="' + (g > 0.1 ? 0.9 : 0.4) + '"/><path d="M' + f(lg[0]) + ' ' + f(lg[1]) + ' Q' + f((lg[0] + 58) / 2 + 20 - tense * 18) + ' ' + f((lg[1] - 40) / 2) + ' ' + lgEnd[0] + ' ' + lgEnd[1] + '" stroke="' + (tense > 0.3 ? "#e0605a" : "#e9b0a0") + '" stroke-width="' + f(5.5 - tense * 2) + '" fill="none" opacity="' + (g > 0.1 ? 1 : 0.4) + '"/>';
  // الرحم
  org += '<g transform="translate(' + f(U.ox) + ' ' + f(U.oy) + ') rotate(' + f(U.a) + ')">' + uterus({ g: g, t: t, sq: o.sq, plug: o.plug, fet: o.fet, lining: o.lining, hot: o.hot }) + '</g>';
  if (o.lig) org += op(tense * (0.5 + 0.5 * Math.sin(t * 9)), G(60, -60, 1, '<path d="M-10 -26 L4 -6 L-6 -2 L10 22" stroke="' + ORANGE + '" stroke-width="5" fill="none" stroke-linejoin="round"/>'));
  out += clipD(B.d, op(1 - dim * 0.5, org) + '<path d="M-200 70 C-120 90 -40 96 70 72 L80 480 L-200 480 Z" fill="' + JEANS + '" stroke="' + INK + '" stroke-width="2.6"/><path d="M-60 110 L-40 470" stroke="' + JEANSD + '" stroke-width="3"/>');
  // الهدوم فوق (لما xr أقل من 1)
  if (xr < 1) {
    var cl = '<path d="' + B.d + '" fill="' + TOPC + '"/>' + '<path d="M-140 -560 L-150 120 L-90 120 L-60 -560 Z" fill="' + CARDG + '" stroke="' + INK + '" stroke-width="2"/>' + '<path d="' + B.d + '" fill="url(#hatch)" opacity=".15"/>' + '<path d="M-200 70 C-120 90 -40 96 70 72 L80 480 L-200 480 Z" fill="' + JEANS + '" stroke="' + INK + '" stroke-width="2.6"/>';
    out += op(1 - xr, clipD(B.d, cl) + '<path d="' + B.d + '" fill="none" stroke="' + INK + '" stroke-width="3"/>');
  }
  // السُرّة
  var nv = navelPt(o, B); out += '<path d="M' + f(nv[0] + 2) + ' ' + f(nv[1] - 7) + ' q-8 7 0 14" stroke="' + INK + '" stroke-width="2.4" fill="none"/>';
  // الراس بالحجاب
  out += headHair(o);
  // الدراع اللي قدام
  if (o.hand) { var hx = B.Bx - 6, hy = B.Bcy - 30; out += op(o.hand, limb3([[-70, -548], [-58, -390], [hx - 40, hy + 10]], CARDG, 32) + E(hx - 30, hy + 8, 22, 16, SKINB, 2.4)); }
  if (o.oxy) { var OP = [[-10, -700], [-30, -620], [-60, -500], [-70, -360], [-40, -220], uPt(U, 0, -U.ry)]; out += op(o.oxy, flow(OP, t, 7, "#9fc7e6", 0.5, 7, 1, BLUE)) + op(o.oxy * (0.4 + 0.3 * Math.sin(t * 5)), circle(-14, -705, 14, "#9fc7e6", false, 2)); }
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')">' + out + '</g>';
}
function headH(o) {
  var t = o.t || 0, s = "";
  s += '<path d="M-118 -560 C-128 -620 -120 -700 -80 -746 C-40 -786 30 -780 52 -730 C60 -700 54 -660 40 -630 C30 -600 30 -585 30 -570 C0 -560 -60 -552 -118 -560 Z" fill="' + HIJ_ + '" stroke="' + INK + '" stroke-width="2.8"/>';
  s += '<path d="M-118 -560 C-128 -620 -120 -700 -80 -746" stroke="' + HIJD_ + '" stroke-width="6" fill="none"/>';
  // الوش
  s += '<path d="M8 -746 C40 -744 52 -716 50 -700 L62 -680 C64 -674 58 -672 52 -672 C54 -660 50 -652 44 -650 C40 -640 32 -630 14 -630 C0 -640 -6 -680 8 -746 Z" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2.4"/>';
  var bl = (t % 3.2) < 0.12 ? 0.2 : 1;
  s += '<ellipse cx="34" cy="-704" rx="3.5" ry="' + f(4.5 * bl) + '" fill="' + INK + '"/><path d="M26 -716 q8 -4 16 0" stroke="' + INK + '" stroke-width="2.4" fill="none"/>';
  s += '<path d="M40 -652 q5 2 8 -1" stroke="#b5524f" stroke-width="2.6" fill="none" stroke-linecap="round"/>' + circle(24, -682, 8, "#f0a08e", false, 0);
  s += '<path d="M8 -746 C-10 -730 -12 -660 14 -630" stroke="' + HIJD_ + '" stroke-width="3" fill="none"/>' + circle(-6, -640, 4, "#e8c25a", false, 1.4);
  if (o.breath) for (var i = 0; i < 3; i++) { var p = (t * 1.5 + i / 3) % 1; s += op(o.breath * (1 - p), '<path d="M' + f(66 + p * 50) + ' ' + f(-660 - 10 + i * 8) + ' q12 -8 24 0" stroke="' + BLUE + '" stroke-width="3.4" fill="none" stroke-linecap="round"/>'); }
  return s;
}

// ══════════════ رسومات تانية ══════════════
function pear(x, y, s, t) { return G(x, y, s, shape("M0 -70 C18 -70 22 -40 30 -20 C50 10 56 50 30 70 C10 84 -10 84 -30 70 C-56 50 -50 10 -30 -20 C-22 -40 -18 -70 0 -70 Z", "#c9cf6a", true, 2.6) + '<path d="M0 -70 q4 -16 12 -24" stroke="' + WOODC + '" stroke-width="5" fill="none" stroke-linecap="round"/>' + shape("M8 -84 C24 -96 40 -90 44 -82 C30 -76 18 -76 8 -84 Z", "#7ea24a", false, 1.8), Math.sin(t * 2) * 4); }
var WOODC = "#8a5a32";
function spoon(x, y, s, rot, fill) { return G(x, y, s, R(-5, 0, 10, 90, "#c9ccd0", 2, 4) + E(0, -14, 18, 24, "#dfe2e6", 2.4) + (fill ? E(0, -14, 12, 16, "#cfe6f0", 0) : ""), rot); }
function microbe(x, y, s, t, i) { return G(x, y, s, circle(0, 0, 12, BUG, false, 2) + '<path d="M-12 0 l-8 -4 M12 0 l8 4 M0 -12 l3 -8 M0 12 l-3 8" stroke="' + INK + '" stroke-width="2"/>' + circle(-3, -3, 2.5, "#e6f2d8", false, 0), (t * 60 + i * 50) % 360); }
function bottleCork(x, y, s, k) { return G(x, y, s, shape("M-30 -10 C-30 -40 -14 -46 -12 -70 L-12 -96 L12 -96 L12 -70 C14 -46 30 -40 30 -10 L30 90 Q30 100 20 100 L-20 100 Q-30 100 -30 90 Z", "#cfe3e2", false, 2.6) + R(-12, lerp(-130, -108, k), 24, 30, "#c99a62", 2.4, 4)); }
// خلية عضلية مغزلية
function cell(x, y, len, k) { var w = 40; return '<path d="M' + f(x - len / 2) + ' ' + f(y) + ' C' + f(x - len / 4) + ' ' + f(y - w) + ' ' + f(x + len / 4) + ' ' + f(y - w) + ' ' + f(x + len / 2) + ' ' + f(y) + ' C' + f(x + len / 4) + ' ' + f(y + w) + ' ' + f(x - len / 4) + ' ' + f(y + w) + ' ' + f(x - len / 2) + ' ' + f(y) + ' Z" fill="' + MUS + '" stroke="' + INK + '" stroke-width="2.6"/>' + E(x, y, 12, 7, MUSD, 1.6); }
function scaleW(x, y, s, val, t) { return G(x, y, s, R(-120, 0, 240, 60, "#e8e2d4", 3, 14) + R(-150, -14, 300, 20, "#cfc6b4", 2.6, 6) + circle(0, 30, 22, "#fff", false, 2) + '<path d="M0 30 L' + f(Math.cos(-1.57 + val * 2.6) * 16) + ' ' + f(30 + Math.sin(-1.57 + val * 2.6) * 16) + '" stroke="' + RED_ + '" stroke-width="3"/>'); }
var RED_ = "#d0453c";
function jug(x, y, s, lvl, t) { var top = lerp(150, -110, clamp(lvl)); return G(x, y, s, clipD("M-90 -120 L90 -120 L100 150 Q100 170 80 170 L-80 170 Q-100 170 -100 150 Z", R(-120, top, 240, 330, "#bfe0ea", 0) + '<path d="M-120 ' + f(top) + ' q30 ' + f(6 * Math.sin(t * 4)) + ' 60 0 t60 0 t60 0 t60 0" stroke="#7fb7d9" stroke-width="3" fill="none"/>') + '<path d="M-90 -120 L90 -120 L100 150 Q100 170 80 170 L-80 170 Q-100 170 -100 150 Z" fill="none" stroke="' + INK + '" stroke-width="3.2"/>' + R(-40, -150, 80, 30, "#5b8ab0", 2.6, 6) + '<path d="M90 -60 C150 -60 150 60 96 60" stroke="' + INK + '" stroke-width="14" fill="none"/><path d="M90 -60 C150 -60 150 60 96 60" stroke="#e6f2f6" stroke-width="8" fill="none"/>'); }
// البيبي الصغير ملفوف في بطانية (للرضاعة)
function bundle(x, y, s, t) { return G(x, y, s, shape("M-70 -20 C-70 -50 40 -56 60 -30 C76 -10 70 30 40 40 C0 54 -70 30 -70 -20 Z", "#f3dc8c", true, 2.6) + circle(56, -30, 26, FET, false, 2.4) + '<path d="M66 -34 q4 3 8 0" stroke="' + INK + '" stroke-width="2" fill="none"/>', Math.sin(t * 1.5) * 2); }
// بورتريه ست (للمتبرعة والأم)
function portrait(x, y, s, o) {
  o = o || {}; var t = o.t || 0, hc = o.hij || HIJ_, g = "";
  g += shape("M-110 150 C-110 60 -60 40 0 40 C60 40 110 60 110 150 Z", o.dress || CARDG, true, 2.8);
  g += '<path d="M-78 40 C-100 -40 -90 -130 0 -136 C90 -130 100 -40 78 40 C40 58 -40 58 -78 40 Z" fill="' + hc + '" stroke="' + INK + '" stroke-width="2.8"/>';
  g += E(0, -40, 52, 64, SKINB, 2.4);
  var bl = (t % 3.4) < 0.12 ? 0.2 : 1;
  g += '<ellipse cx="-20" cy="-48" rx="4" ry="' + f(5 * bl) + '" fill="' + INK + '"/><ellipse cx="20" cy="-48" rx="4" ry="' + f(5 * bl) + '" fill="' + INK + '"/>';
  g += '<path d="M-18 -4 Q0 10 18 -4" stroke="#b5524f" stroke-width="3" fill="none" stroke-linecap="round"/>' + circle(-32, -20, 8, "#f0a08e", false, 0) + circle(32, -20, 8, "#f0a08e", false, 0);
  if (o.old) g += '<path d="M-40 -62 q20 -10 40 0 q20 -10 40 0" stroke="' + INK + '" stroke-width="2" fill="none"/>' + circle(-20, -48, 14, "none", false, 2.2) + circle(20, -48, 14, "none", false, 2.2) + line(-6, -48, 6, -48, INK, 2.2) + '<path d="M-30 -84 q30 -14 60 0" stroke="#d8d4cc" stroke-width="8" fill="none"/>' + '<path d="M-40 6 q-6 6 -4 14 M40 6 q6 6 4 14" stroke="' + INK + '" stroke-width="1.6" fill="none" opacity=".5"/>';
  return G(x, y, s, g);
}
function sweden(x, y, s) { return G(x, y, s, shape("M-10 -150 L20 -170 L40 -130 L30 -90 L50 -40 L30 10 L40 60 L10 120 L-20 150 L-40 110 L-30 60 L-50 20 L-40 -40 L-20 -90 Z", "#e6dcc4", true, 2.6)); }
function flagSE(x, y, s, t) { var w = 4 * Math.sin(t * 4); return G(x, y, s, R(-4, -10, 8, 200, WOODC, 2, 2) + '<path d="M4 -10 Q50 ' + f(-18 + w) + ' 104 -10 L104 60 Q50 ' + f(52 + w) + ' 4 60 Z" fill="#3b6fb0" stroke="' + INK + '" stroke-width="2.4"/>' + R(34, -14, 16, 78, "#f2c94c", 0) + R(4, 17, 100, 16, "#f2c94c", 0)); }
function weekNb(n, x, y, k) { return nb("الأسبوع " + ar(n), x, y, k, 24); }


// الست رقم ٢: شعر طويل مفرود بني غامق نازل على ضهرها، وغُرة على جنب، وخصلة قدام الودن، وحلق لولي
var HR2 = "#2b1d16", HR2L = "#4a3226";
function headHair(o) {
  var t = o.t || 0, s = "", sw = Math.sin(t * 1.4) * 3, bl = (t % 3.2) < 0.12 ? 0.15 : 1;
  // الشعر اللي ورا (نازل لنص الضهر، ورا الرقبة)
  s += '<path d="M-4 -780 C-64 -792 -108 -748 -106 -690 C-104 -620 ' + f(-112 + sw) + ' -540 ' + f(-114 + sw) + ' -468 C' + f(-98 + sw) + ' -458 -72 -458 -58 -468 C-62 -540 -58 -610 -40 -650 Z" fill="' + HR2 + '" stroke="' + INK + '" stroke-width="2.6"/>';
  for (var i = 0; i < 4; i++) s += '<path d="M' + (-92 + i * 9) + ' -700 C' + (-96 + i * 9) + ' -630 ' + f(-100 + i * 10 + sw) + ' -550 ' + f(-100 + i * 10 + sw) + ' -480" stroke="' + HR2L + '" stroke-width="2" fill="none"/>';
  // الرقبة
  s += shape("M-40 -668 C-42 -650 -46 -632 -48 -620 L-4 -620 C-2 -634 0 -646 4 -654 Z", SKINB, false, 2.2) + '<path d="M-30 -640 q10 6 24 0" stroke="' + SKINS + '" stroke-width="2" fill="none"/>';
  // الراس والوش في شكل واحد (بروفايل لليمين)
  s += '<path d="M-2 -772 C24 -768 40 -748 42 -724 C43 -714 44 -708 50 -698 L58 -684 C60 -680 56 -676 50 -676 C52 -671 51 -667 48 -665 C52 -661 51 -657 47 -655 C47 -647 41 -640 32 -638 C14 -636 -2 -646 -14 -660 C-40 -652 -72 -668 -80 -700 C-90 -742 -50 -776 -2 -772 Z" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2.6"/>';
  // العين والحاجب والخد والبق
  if (o.sleep) s += '<path d="M24 -706 Q31 -700 38 -706" stroke="' + INK + '" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M26 -702 l-3 4 M31 -700 l0 5 M36 -702 l3 4" stroke="' + INK + '" stroke-width="1.4"/>';
  else s += '<path d="M24 -708 Q31 -713 37 -707" stroke="' + INK + '" stroke-width="2.2" fill="none"/>' + '<ellipse cx="31" cy="-705" rx="3.4" ry="' + f(4.2 * bl) + '" fill="' + INK + '"/>';
  s += '<path d="M20 -721 q10 -6 20 -1" stroke="' + HR2 + '" stroke-width="3.2" fill="none" stroke-linecap="round"/>';
  s += circle(18, -680, 8, "#f0a08e", false, 0) + '<path d="M43 -660 q4 2 6 -1" stroke="#b5524f" stroke-width="2.6" fill="none" stroke-linecap="round"/>' + '<path d="M50 -686 q-4 3 -8 2" stroke="' + SKINS + '" stroke-width="2" fill="none"/>';
  // الودن والحلق
  s += E(-22, -700, 8, 12, SKINB, 2) + '<path d="M-24 -706 q4 4 0 10" stroke="' + SKINS + '" stroke-width="1.6" fill="none"/>' + circle(-22, -685, 3.6, "#f6f1e6", false, 1.4);
  // فوق الراس (الشعر) + غرة على جنب + خصلة قدام الودن
  s += '<path d="M28 -752 C10 -792 -72 -792 -94 -722 C-100 -694 -88 -672 -74 -664 C-66 -690 -48 -706 -34 -712 C-24 -732 -8 -744 8 -746 C18 -747 24 -749 28 -752 Z" fill="' + HR2 + '" stroke="' + INK + '" stroke-width="2.4"/>';
  s += '<path d="M-14 -772 C18 -776 44 -760 44 -734 C34 -748 14 -752 -4 -748 Z" fill="' + HR2 + '" stroke="' + INK + '" stroke-width="2"/>';
  s += '<path d="M-10 -742 C-14 -712 -12 -690 -8 -668" stroke="' + HR2 + '" stroke-width="4" fill="none" stroke-linecap="round"/>';
  return s;
}
// الجنين أثناء الجماع: مشهد لكل سطر (0 لـ23)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص (320, 522).
// الرسمة المشتركة: قطاع جانبي لست حامل momSec() (من draw_src.js) عند الأسبوع ~٣٠ (g = GG)، والكاميرا بتتحرك بين الكيس والجدار والعنق.

var GG = 0.82;
// نقطة من إحداثيات الرحم (العنق عند 0,0 والقاع لفوق) للعالم
function uW(g, x, y) { var U = UG(g); return wp.apply(null, uPt(U, x, y)); }
function sacInfo(g) { var U = UG(g), kc = lerp(0.2, 0.86, clamp(g * 1.6)), ty = -U.ry * 1.05 * (1 - kc) - 10; return { U: U, kc: kc, ty: ty, c: uW(g, U.rx * kc * 0.05, ty - U.ry * kc * 1.08), rx: U.rx * kc, ry: U.ry * kc }; }
var SI = null; function S() { return SI || (SI = sacInfo(GG)); }
function cvW(g) { return uW(g == null ? GG : g, 0, 4); }
// موجات بتتوزع جوه الكيس
function ripples(cx, cy, t, k, r0, r1, col) { if (k <= 0) return ""; var s = ""; for (var i = 0; i < 4; i++) { var p = (t * 0.9 + i / 4) % 1; s += op(k * (1 - p), '<circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(lerp(r0, r1, p)) + '" fill="none" stroke="' + (col || "#5d9fc4") + '" stroke-width="' + f(5 * (1 - p) + 1) + '"/>'); } return s; }
// أسهم للداخل حوالين الرحم (انقباض)
function squeezeArrows(cx, cy, rx, ry, k, t) { if (k <= 0) return ""; var s = ""; for (var i = 0; i < 8; i++) { var a = i / 8 * 6.283 + 0.2, pp = 0.5 + 0.5 * Math.sin(t * 3), x1 = cx + Math.cos(a) * (rx + 70), y1 = cy + Math.sin(a) * (ry + 70), x2 = cx + Math.cos(a) * (rx + 30 - pp * 10), y2 = cy + Math.sin(a) * (ry + 30 - pp * 10); s += arrow(x1, y1, x2, y2, ORANGE, 5, 1); } return op(k, s); }
function note(x, y, s, col) { return T("♪", x, y, 40 * (s || 1), col || BLUE, 900); }
function notes(P, t, k, n, col) { if (k <= 0) return ""; var s = ""; for (var i = 0; i < (n || 4); i++) { var p = (t * 0.4 + i / (n || 4)) % 1, q = along(P, p); s += op(k * Math.sin(p * Math.PI), note(q[0], q[1] + Math.sin(t * 5 + i) * 6, 0.8 + 0.3 * (i % 2), col)); } return s; }
// قفل صغير
function lock(x, y, s, k) { return pbub(x, y, k, R(-30, -6, 60, 48, "#e8c25a", 3, 8) + '<path d="M-18 -6 V-24 A18 18 0 0 1 18 -24 V-6" stroke="' + INK + '" stroke-width="7" fill="none"/>' + circle(0, 16, 6, INK, false, 0)) ; }
// ── رحم صغير لوحده (كروت الحالات): o.prev مشيمة نازلة، o.open عنق مفتوح، o.leak مية نازلة
function miniUterus(t, o) {
  o = o || {}; var g = "", D = pearD(90, 100, 22);
  g += '<path d="' + D + '" fill="' + MUS + '" stroke="' + INK + '" stroke-width="3"/><path d="' + D + '" fill="url(#hatch)" opacity=".2"/>';
  g += '<g transform="translate(0 -24) scale(.78)"><path d="' + pearD(90, 100, 6) + '" fill="' + AMN + '" stroke="' + INK + '" stroke-width="2"/></g>';
  g += G(4, -118, 52, fetus(t));
  if (o.prev) g += shape("M-50 -30 C-40 -6 40 -6 50 -30 C40 -10 30 -2 0 -2 C-30 -2 -40 -10 -50 -30 Z", PLAC, false, 2.4) + E(0, -20, 46, 16, PLAC, 2.4);
  else g += shape("M-60 -200 C-40 -224 20 -226 50 -200 C30 -190 -30 -190 -60 -200 Z", PLAC, false, 2.4);
  var w = o.open ? 14 : 0; g += R(-22, -4, 44, 30, MUS, 2.4, 4) + (o.open ? R(-w / 2, -4, w, 30, AMN, 1.6, 2) : line(0, -2, 0, 24, MUSD, 3));
  if (o.leak) for (var i = 0; i < 3; i++) { var p = (t * 0.8 + i / 3) % 1; g += op(1 - p, dropS(0, 40 + p * 80, 0.45, "#9fd0e8")); }
  return g;
}
// دكتور (فكري): بورتريه بالبالطو والسماعة
function doctor(x, y, s, t) {
  var g = "", bl = (t % 3.3) < 0.12 ? 0.2 : 1;
  g += shape("M-120 170 C-120 70 -70 40 0 40 C70 40 120 70 120 170 Z", "#f4f1ea", true, 2.8) + shape("M-26 40 L0 96 L26 40 Z", "#6f9f94", false, 2) + line(0, 96, 0, 170, INK, 2);
  g += '<path d="M-40 50 C-50 110 -10 130 10 120" stroke="' + INK + '" stroke-width="4" fill="none"/>' + circle(12, 120, 9, "#c9ccd0", false, 2);
  g += R(-16, 10, 32, 34, SKINB, 2.2) + E(0, -40, 50, 60, SKINB, 2.4);
  g += '<path d="M-52 -50 C-62 -110 50 -120 52 -54 C46 -86 20 -70 0 -92 C-20 -70 -40 -84 -52 -50 Z" fill="#2f2a26" stroke="' + INK + '" stroke-width="2"/>';
  g += circle(-20, -44, 14, "none", false, 2.4) + circle(20, -44, 14, "none", false, 2.4) + line(-6, -44, 6, -44, INK, 2.4);
  g += '<ellipse cx="-20" cy="-44" rx="3.5" ry="' + f(4.5 * bl) + '" fill="' + INK + '"/><ellipse cx="20" cy="-44" rx="3.5" ry="' + f(4.5 * bl) + '" fill="' + INK + '"/>';
  g += '<path d="M-14 -6 Q0 2 14 -6" stroke="#b5524f" stroke-width="3" fill="none" stroke-linecap="round"/>' + R(44, -70, 8, 40, "#f2c14e", 1.6, 2);
  return G(x, y, s, g);
}
// ست نايمة على جنبها (منظر من جنب السرير): الوش لليمين، ركبها متنية، ومخدة بين الركب
function sideSleeper(x, y, s, t, o) {
  o = o || {}; var g = "", br = 1 + 0.015 * Math.sin(t * 1.6);
  g += R(-300, 20, 600, 60, "#d9c4a0", 3, 10) + R(-300, 80, 600, 30, WOODC, 2.6, 4) + pillow(220, 0, 150, 60, 0, PILLA);
  g += shape("M-170 10 C-210 -10 -240 -40 -210 -64 C-180 -86 -120 -60 -80 -50 C-60 -44 -30 -44 -10 -50 L20 -50 C40 -90 120 -110 160 -60 C176 -40 170 0 150 10 Z", JEANS, false, 2.6);   // الرجلين متنية
  g += pillow(-120, -40, 80, 50, -20, PILLB);
  g += G(60, -40, br, shape("M-90 50 C-100 -30 -40 -90 30 -96 C110 -100 170 -60 170 -10 C170 30 140 50 100 50 Z", CARDG, true, 2.6));   // الجسم
  g += G(10, 10, br, E(0, 0, 90, 66, TOPC, 2.6) + '<path d="M-60 10 q60 30 120 0" stroke="' + INK + '" stroke-width="1.6" fill="none" opacity=".4"/>');   // البطن
  g += '<path d="M200 -100 C160 -110 120 -60 60 -40 C100 -30 160 -20 210 -30 Z" fill="#2b1d16" stroke="' + INK + '" stroke-width="2.4"/>' + E(240, -64, 46, 42, SKINB, 2.6) + '<path d="M196 -64 C190 -110 250 -120 280 -98 C262 -96 240 -92 230 -80 C222 -90 206 -84 196 -64 Z" fill="#2b1d16" stroke="' + INK + '" stroke-width="2.2"/>' + circle(226, -52, 4, "#f6f1e6", false, 1.4) + shape("M262 -96 C292 -90 300 -62 292 -40 C284 -26 266 -26 258 -40 Z", SKINB, false, 2.2) + '<path d="M272 -68 q8 -2 12 2" stroke="' + INK + '" stroke-width="2.4" fill="none"/>';   // الراس بالحجاب عيونها مقفولة
  g += R(-310, -6, 140, 30, "#efe4cc", 2.4, 8);
  g += zzz(300, -110, t, o.z == null ? 1 : o.z, BLUE);
  return G(x, y, s, g);
}
// بيبي مولود بسماعات وبيمص بزازة الاختبار
function newbornPhones(x, y, s, t, rate) {
  var g = bundle(0, 0, 1, t), sk = Math.sin(t * rate * 6.283);
  g += '<path d="M28 -66 C40 -96 80 -96 88 -60" stroke="' + INK + '" stroke-width="7" fill="none"/>' + E(28, -40, 10, 14, "#5b8ab0", 2) + E(86, -36, 10, 14, "#5b8ab0", 2);
  g += G(84, -22 + sk * 1.5, 1, E(0, 0, 10, 6, "#f2c14e", 2) + R(6, -3, 18, 6, "#e9d7a0", 1.6, 3));
  return G(x, y, s, g);
}
function book(x, y, s, t) { return G(x, y, s, shape("M0 0 L-60 -14 L-60 50 L0 64 Z", "#f8f2e4", false, 2.4) + shape("M0 0 L60 -14 L60 50 L0 64 Z", "#f8f2e4", false, 2.4) + line(-50, 4, -10, 12, GREY, 2) + line(-50, 18, -10, 26, GREY, 2) + line(10, 12, 50, 4, GREY, 2) + line(10, 26, 50, 18, GREY, 2) + shape("M-64 -16 L-64 54 L0 70 L64 54 L64 -16 L60 -14 L60 50 L0 64 L-60 50 L-60 -14 Z", "#c4532c", false, 2), Math.sin(t * 1.5) * 2); }
function swingIcon(x, y, s, t) { var a = Math.sin(t * 2.2) * 18; return G(x, y, s, line(-70, -110, 70, -110, WOODC, 8) + G(0, -110, 1, line(-40, 0, -40, 120, INK, 3) + line(40, 0, 40, 120, INK, 3) + R(-54, 116, 108, 14, WOODC, 2.4, 4) + G(0, 92, 30, fetus(t)), a)); }
function bpm(x, y, val, k) { return pbub(x, y, k, card(-90, -46, 180, 92, "#f8f2e4") + heart(-50, 4, 0.9, "#e0424b") + T(ar(val), 20, 16, 40, INK, 900) + T("نبضة", 60, 40, 16, GREY, 700)); }
// الوريد الكبير جنب العمود الفقري (إحداثيات الجسم)
var VC = [[-80, -460], [-74, -330], [-66, -200], [-74, -90], [-96, -10]];
function veinBody(k, t) { var w = lerp(14, 4, k), col = k > 0.5 ? "#7a4a8a" : "#4a78c4"; return tube(VC, w, col) + (k < 0.5 ? flow(VC.slice().reverse(), t, 6, "#cfe0f6", 0.4 * (1 - k * 1.6), 4) : ""); }

// ══════════════ المشاهد ══════════════
var MO = function (t, o) { o = o || {}; o.g = o.g == null ? GG : o.g; o.t = t; return o; };
// 0: ست حامل إيدها على بطنها، وقلبين وعلامة استفهام، والبطن بتبقى شفافة
shot(0, camMove([320, 520, 1.0], [320, 520, 1.06]), function (u, d, t) {
  var xr = ease((u - 1.6) / 0.9), s = paper() + momSec(BX, BY, BS, MO(t, { xr: xr, hand: 1 - xr }));
  s += op(1 - xr, heart(470, 230, 1.1 + 0.08 * Math.sin(t * 5), "#e0424b") + heart(520, 200, 0.7, "#e0424b"));
  s += qMark(500, 330, (u - 0.6) / 0.4, t, 0.8);
  return s;
});
// 1: البيبي جوه… عارف اللي بره؟
shot(1, camMove([320, 560, 1.1], [S().c[0], S().c[1], 1.45]), function (u, d, t) {
  var c = S().c, s = paper() + momSec(BX, BY, BS, MO(t, { dim: 0.3 }));
  for (var i = 0; i < 5; i++) { var a = i / 5 * 6.283 + t * 0.3, k = ease((u - 0.6) / 0.6); s += op(k * 0.8, arrow(c[0] + Math.cos(a) * 80, c[1] + Math.sin(a) * 80, c[0] + Math.cos(a) * 190, c[1] + Math.sin(a) * 190, BLUE, 4, k)); }
  s += tag("بره؟", c[0] + 150, c[1] - 170, (u - 1.4) / 0.4, ORANGE, 24) + qMark(c[0] - 150, c[1] - 160, (u - 1.9) / 0.4, t, 0.55);
  return s;
});
// 2: الكيس الأمنيوسي
shot(2, camMove([S().c[0], S().c[1], 1.45], [S().c[0], S().c[1] + 10, 1.6]), function (u, d, t) {
  var I = S(), s = paper() + momSec(BX, BY, BS, MO(t, { dim: 0.45 }));
  s += op(ease((u - 0.3) / 0.5) * (0.5 + 0.3 * Math.sin(t * 5)), '<ellipse cx="' + f(I.c[0]) + '" cy="' + f(I.c[1]) + '" rx="' + f(I.rx + 6) + '" ry="' + f(I.ry * 1.02) + '" fill="none" stroke="' + BLUE + '" stroke-width="6" transform="rotate(' + f(I.U.a) + ' ' + f(I.c[0]) + ' ' + f(I.c[1]) + ')"/>');
  s += label(I.c[0] + I.rx * 0.7, I.c[1] - I.ry * 0.5, I.c[0] + 120, I.c[1] - I.ry - 60, "الكيس الأمنيوسي", BLUE, ease((u - 1.4) / 0.7), 18);
  return s;
});
// 3: مليان مية: لحد حوالي لتر
shot(3, camMove([S().c[0], S().c[1] - 40, 1.45], [S().c[0], S().c[1] - 60, 1.4]), function (u, d, t) {
  var I = S(), s = paper() + momSec(BX, BY, BS, MO(t, { dim: 0.45 }));
  s += ripples(I.c[0], I.c[1], t, ease((u - 0.2) / 0.5) * 0.6, 30, I.rx * 0.9);
  var lv = ease((u - 1.0) / 2.0); s += pbub(I.c[0] - 100, I.c[1] - 250, (u - 0.6) / 0.4, card(-70, -95, 140, 190) + jug(0, 0, 0.45, lv, t));
  s += nb(lv > 0.95 ? "١ لتر" : ar(Math.round(lv * 10) * 100) + " مل", I.c[0] + 70, I.c[1] - 250, (u - 1.0) / 0.4, 18);
  return s;
});
// 4: المية زي مخدة: الضغط بيتوزع
shot(4, camMove([S().c[0] + 20, S().c[1] - 40, 1.35], [S().c[0] + 30, S().c[1] - 40, 1.4]), function (u, d, t) {
  var I = S(), s = paper() + momSec(BX, BY, BS, MO(t, { dim: 0.4 })), B = momBody(MO(t)), fx = BX + B.Bx, fy = BY + B.Bcy;
  var hit = 0.5 + 0.5 * Math.sin(t * 3), ka = ease((u - 0.4) / 0.4);
  s += op(ka, arrow(fx + 130 - hit * 20, fy, fx + 26 - hit * 10, fy, ORANGE, 8, 1));
  s += ripples(fx - 20, fy, t, ka, 20, I.rx * 1.6, "#5d9fc4");
  s += pbub(I.c[0] - 90, I.c[1] - 250, (u - 1.6) / 0.4, card(-80, -55, 160, 110) + pillow(0, 0, 120, 64, 0, PILLA)) + tag("مخدة", I.c[0] + 60, I.c[1] - 250, (u - 1.9) / 0.4, BLUE, 20);
  s += check(I.c[0] - 120, I.c[1] + 150, (u - 3.4) / 0.4);
  return s;
});
// 5: جدار الرحم: عضلة سميكة وقوية
shot(5, camMove([S().c[0], S().c[1], 1.45], [S().c[0], S().c[1] - 10, 1.25]), function (u, d, t) {
  var I = S(), U = I.U, s = paper() + momSec(BX, BY, BS, MO(t, { dim: 0.4, hot: ease((u - 0.5) / 0.5) })), w = uW(GG, U.rx * 0.95, -U.ry * 1.2);
  s += label(w[0], w[1], w[0] + 70, w[1] - 170, "جدار الرحم", OLIVE, ease((u - 0.6) / 0.6), 18);
  s += tag("عضلة سميكة", I.c[0] - 60, I.c[1] + 250, (u - 1.8) / 0.4, ORANGE, 20);
  return s;
});
// 6: عنق الرحم: الباب بين المهبل والرحم
shot(6, camMove([S().c[0], S().c[1], 1.25], [cvW()[0] + 10, cvW()[1] + 10, 1.7]), function (u, d, t) {
  var c = cvW(), s = paper() + momSec(BX, BY, BS, MO(t, { dim: 0.4 }));
  s += label(c[0] - 4, c[1] + 50, c[0] - 40, c[1] + 25, "المهبل", BLUE, ease((u - 0.5) / 0.6), 13);
  s += ring(c[0], c[1] + 2, 24, t, ease((u - 1.6) / 0.6)) + label(c[0] + 6, c[1] - 6, c[0] + 30, c[1] - 140, "عنق الرحم", OLIVE, ease((u - 2.0) / 0.6), 14);
  return s;
});
// 7: مقفول طول الحمل، وعليه سدادة بتمنع الميكروبات
shot(7, camMove([cvW()[0] + 10, cvW()[1] + 10, 1.7], [cvW()[0] + 10, cvW()[1] + 20, 1.8]), function (u, d, t) {
  var c = cvW(), pk = ease((u - 1.2) / 0.6), s = paper() + momSec(BX, BY, BS, MO(t, { dim: 0.4, plug: pk }));
  s += label(c[0] + 6, c[1] - 4, c[0] - 20, c[1] - 130, "سدادة مخاطية", OLIVE, ease((u - 1.6) / 0.6), 13);
  for (var i = 0; i < 4; i++) { var p = ((t * 0.5 + i / 4) % 1), yy = lerp(c[1] + 150, c[1] + 18, p < 0.6 ? p / 0.6 : 1 - (p - 0.6) / 0.4 * 0.6); s += op(ease((u - 3.0) / 0.4), microbe(c[0] + 14 + (i - 1.5) * 10, yy, 0.32, t, i)); }
  s += lock(c[0] + 120, c[1] - 90, 0.6, (u - 0.4) / 0.4);
  return s;
});
// 8: اللي بيحصل كله بره الرحم
shot(8, camMove([cvW()[0] + 10, cvW()[1] + 20, 1.8], [S().c[0], S().c[1] + 80, 1.15]), function (u, d, t) {
  var c = cvW(), I = S(), s = paper() + momSec(BX, BY, BS, MO(t, { dim: 0.4, plug: 1 }));
  var k = ease((u - 0.3) / 0.6); s += op(k, line(c[0] - 120, c[1] + 6, c[0] + 120, c[1] + 6, ORANGE, 4, ' stroke-dasharray="12 8" stroke-dashoffset="' + f(-t * 30) + '"'));
  s += tag("بره", c[0] - 90, c[1] + 70, (u - 0.8) / 0.4, ORANGE, 18) + tag("جوه", c[0] - 90, c[1] - 60, (u - 1.1) / 0.4, BLUE, 18);
  s += check(I.c[0] + 150, I.c[1] - 150, (u - 2.4) / 0.4);
  return s;
});
// 9: طب البيبي بيحس بإيه؟
shot(9, camMove([S().c[0], S().c[1] + 80, 1.15], [S().c[0], S().c[1] + 30, 1.6]), function (u, d, t) {
  var I = S(), s = paper() + momSec(BX, BY, BS, MO(t, { dim: 0.45 }));
  s += ring(I.c[0], I.c[1] + 30, 80, t, ease((u - 0.2) / 0.5)) + qMark(I.c[0] + 150, I.c[1] - 120, (u - 0.6) / 0.4, t, 0.6);
  return s;
});
// 10: هزة خفيفة زي المرجيحة
shot(10, camMove([S().c[0], S().c[1] - 60, 1.3], [S().c[0], S().c[1] - 60, 1.35]), function (u, d, t) {
  var I = S(), a = Math.sin(t * 2.2) * 3 * ease((u - 0.3) / 0.5), s = paper() + '<g transform="rotate(' + f(a) + ' ' + f(I.c[0]) + ' ' + f(I.c[1]) + ')">' + momSec(BX, BY, BS, MO(t, { dim: 0.4 })) + '</g>';
  s += pbub(I.c[0] - 80, I.c[1] - 260, (u - 1.4) / 0.4, card(-90, -110, 180, 190) + swingIcon(0, 40, 0.7, t)) + tag("مرجيحة", I.c[0] + 90, I.c[1] - 230, (u - 1.9) / 0.4, OLIVE, 20);
  return s;
});
// 11: بيسمع دقات قلب أمه بتسرع
shot(11, camMove([S().c[0], S().c[1] - 40, 1.1], [S().c[0] - 10, S().c[1] - 120, 1.15]), function (u, d, t) {
  var I = S(), s = paper() + momSec(BX, BY, BS, MO(t, { dim: 0.35 })), hp = wp(10, -516), rate = lerp(7, 13, ease((u - 0.4) / 1.4)), hb = 1 + 0.18 * Math.max(0, Math.sin(t * rate));
  s += G(hp[0], hp[1], hb * 1.25, shape("M0 34 C-40 10 -42 -26 -18 -30 C-6 -32 0 -24 0 -18 C0 -24 8 -34 22 -30 C44 -22 38 12 0 34 Z", HEARTC, false, 2.4));
  for (var i = 0; i < 3; i++) { var p = (t * rate / 6.283 + i / 3) % 1; s += op(0.8 * (1 - p), '<path d="M' + f(lerp(hp[0], I.c[0], p) - 40) + ' ' + f(lerp(hp[1] + 40, I.c[1] - 40, p)) + ' q40 24 80 0" stroke="#e0424b" stroke-width="4" fill="none"/>'); }
  s += bpm(I.c[0] + 170, hp[1] + 30, counter(u, 0.4, 1.8, 80, 120), (u - 0.3) / 0.4);
  return s;
});
// 12: انقباضات خفيفة، المكان بيضيق
shot(12, camMove([S().c[0], S().c[1], 1.2], [S().c[0], S().c[1], 1.4]), function (u, d, t) {
  var I = S(), k = ease((u - 1.0) / 0.6), sq = k * (0.5 + 0.5 * Math.sin(t * 2.6)), s = paper() + momSec(BX, BY, BS, MO(t, { dim: 0.35, sq: sq }));
  s += squeezeArrows(I.c[0], I.c[1], I.rx * 1.1, I.ry * 1.15, k, t) + tag("انقباضات خفيفة", I.c[0], I.c[1] - I.ry - 130, (u - 1.4) / 0.4, ORANGE, 20);
  return s;
});
// 13: طبيعية وبتهدى، ومش ولادة
shot(13, camMove([S().c[0], S().c[1], 1.4], [S().c[0], S().c[1] + 20, 1.25]), function (u, d, t) {
  var I = S(), k = 1 - ease((u - 0.3) / 1.6), sq = k * (0.5 + 0.5 * Math.sin(t * 2.6)), s = paper() + momSec(BX, BY, BS, MO(t, { dim: 0.35, sq: sq }));
  s += squeezeArrows(I.c[0], I.c[1], I.rx * 1.1, I.ry * 1.15, k, t) + check(I.c[0] + 160, I.c[1] - 200, (u - 1.0) / 0.4);
  s += pbub(I.c[0] - 150, I.c[1] + 220, (u - 2.4) / 0.4, card(-100, -40, 200, 80) + T("ولادة", 0, 14, 30, INK, 900)) + crossMark(I.c[0] - 150, I.c[1] + 220, 1, (u - 2.9) / 0.4);
  return s;
});
// 14: البيبي ممكن يتحرك أكتر أو يهدى
shot(14, camMove([S().c[0], S().c[1] + 20, 1.5], [S().c[0], S().c[1] + 20, 1.6]), function (u, d, t) {
  var I = S(), s = paper() + momSec(BX, BY, BS, MO(t, { dim: 0.4 })), fp = uW(GG, I.rx * 0.3, I.ty - I.ry * 1.6), kick = u < 2.6 ? ease((u - 0.4) / 0.3) : 1 - ease((u - 2.6) / 0.3);
  for (var i = 0; i < 3; i++) { var p = Math.abs(Math.sin(t * 5 + i)); s += op(kick * p, '<path d="M' + f(fp[0] + 30 + i * 14) + ' ' + f(fp[1] - 20 + i * 18) + ' l20 -6" stroke="' + ORANGE + '" stroke-width="5" stroke-linecap="round"/>'); }
  s += tag("بيتحرك", I.c[0] + 110, I.c[1] - 170, (u - 0.6) / 0.4, ORANGE, 18);
  s += zzz(I.c[0] + 40, I.c[1] - 40, t, ease((u - 3.0) / 0.4)) + tag("هِدي", I.c[0] - 100, I.c[1] - 170, (u - 3.2) / 0.4, BLUE, 18);
  return s;
});
// 15: حالات الدكتور بيمنع فيها
shot(15, camMove([320, 520, 1.25], [320, 520, 1.3]), function (u, d, t) {
  var s = paper() + pbub(320, 470, (u - 0.1) / 0.5, card(-170, -220, 340, 440) + doctor(0, -10, 1.0, t));
  s += warnSign(500, 300, 1.0 * pop((u - 0.9) / 0.4), t) + tag("الدكتور بيمنع", 320, 780, (u - 1.2) / 0.4, ORANGE, 24);
  return s;
});
// 16: نزيف، أو مشيمة نازلة على العنق
shot(16, camMove([320, 500, 1.12], [320, 500, 1.16]), function (u, d, t) {
  var s = paper() + pbub(170, 470, (u - 0.2) / 0.4, card(-130, -170, 260, 340) + dropS(0, -10, 2.4, BLOOD)) + tag("نزيف", 170, 690, (u - 0.5) / 0.4, ORANGE, 22);
  s += pbub(470, 470, (u - 1.3) / 0.4, card(-130, -170, 260, 340) + G(0, 110, 0.95, miniUterus(t, { prev: 1 })));
  s += tag("مشيمة نازلة", 470, 690, (u - 1.8) / 0.4, OLIVE, 20) + op(ease((u - 2.2) / 0.4), ring(470, 560, 46, t, 1));
  return s;
});
// 17: المية نزلت، ولادة مبكرة قبل كده، أو عنق ضعيف
shot(17, camMove([320, 600, 1.08], [320, 600, 1.12]), function (u, d, t) {
  var s = paper();
  s += pbub(160, 360, (u - 0.1) / 0.4, card(-110, -130, 220, 260) + G(0, 80, 0.7, miniUterus(t, { leak: 1 }))) + tag("المية نزلت", 160, 530, (u - 0.4) / 0.4, BLUE, 18);
  s += pbub(480, 360, (u - 1.0) / 0.4, card(-110, -130, 220, 260) + clockC(0, 0, 80, ((t * 0.2) % 1), t, ORANGE)) + tag("ولادة مبكرة", 480, 530, (u - 1.3) / 0.4, ORANGE, 18);
  s += pbub(320, 730, (u - 2.2) / 0.4, card(-110, -130, 220, 260) + G(0, 80, 0.7, miniUterus(t, { open: 1 }))) + tag("عنق ضعيف", 320, 900, (u - 2.6) / 0.4, OLIVE, 18);
  return s;
});
// 18: النص التاني من الحمل: النوم على الضهر بيضغط الوريد الكبير
var LX = 390, LY = 600, LS = 0.5;
function lyingBack(t, vc, o) {
  var inner = momSec(0, 0, 1, MO(t, o)) + clipD(momBody(MO(t)).d, veinBody(vc, t));
  return paper() + R(-200, LY + 108, 1040, 40, "#d9c4a0", 3, 10) + R(-200, LY + 148, 1040, 30, WOODC, 2.6, 4) + R(-30, LY + 30, 120, 50, PILLA, 2.4, 20) + '<g transform="translate(' + LX + ' ' + LY + ') rotate(-90) scale(' + LS + ')">' + inner + '</g>';
}
shot(18, camMove([320, 560, 1.0], [300, 560, 1.15]), function (u, d, t) {
  var vc = ease((u - 2.4) / 1.4), s = lyingBack(t, vc, { dim: 0.45, xr: ease((u - 0.8) / 0.8) });
  s += nb("بعد الأسبوع ٢٠", 320, 250, (u - 0.2) / 0.4, 20);
  var vw = [LX - 260 * LS, LY + 72 * LS]; s += label(vw[0], vw[1], 200, 840, "الوريد الكبير", BLUE, ease((u - 2.2) / 0.6), 18);
  s += op(ease((u - 3.0) / 0.4), arrow(LX - 160, LY - 200, LX - 160, LY - 60, ORANGE, 7, 1) + arrow(LX - 60, LY - 200, LX - 60, LY - 60, ORANGE, 7, 1));
  return s;
});
// ست نايمة على جنبها الشمال، متشافة من فوق: نفس momSec لابسة، بس متقلوبة بمصفوفة (x,y)←(y,x)، فالراس شمال والبطن لتحت، والرجلين متنية ومخدة بين الركب
function sideLying(X, Y, sc, t) {
  var o = MO(t, { xr: 0, hand: 1, sleep: 1 }), br = 1 + 0.01 * Math.sin(t * 1.6);
  var legs = function (dx, dy, col, dark) { return limb3([[-40 + dx, 190 + dy], [170 + dx, 320 + dy]], col, 92) + limb3([[170 + dx, 320 + dy], [70 + dx, 500 + dy]], col, 62) + G(64 + dx, 540 + dy, 1, E(0, 0, 26, 40, SKINB, 2.4), -20); };
  var body = legs(-26, -16, TROUSD) + G(170, 330, 1, pillow(0, 0, 150, 70, 40, PILLB)) + clipD("M-400 -900 L400 -900 L400 230 L-400 230 Z", momSec(0, 0, 1, o)) + E(-50, 200, 92, 70, TROUS, 0) + legs(0, 0, TROUS);
  return '<g transform="matrix(0 ' + f(sc * br) + ' ' + f(sc) + ' 0 ' + f(X) + ' ' + f(Y) + ')">' + body + '</g>';
}
function bedTop(t) { return paper() + R(20, 400, 600, 330, "#e9dcc2", 3, 18) + '<rect x="20" y="400" width="600" height="330" fill="url(#hatch)" opacity=".2"/>' + R(30, 410, 130, 310, "#f8f2e4", 2.6, 26) + R(380, 400, 240, 330, "#9fb7c9", 2.6, 0) + line(380, 400, 380, 730, INK, 3); }
// 19: النوم على الجنب أريح وأأمن
shot(19, camMove([320, 560, 1.0], [320, 560, 1.06]), function (u, d, t) {
  var s = bedTop(t) + sideLying(345, 575, 0.38, t) + zzz(110, 420, t, 1, BLUE) + check(520, 280, (u - 0.8) / 0.4) + tag("على الجنب", 240, 280, (u - 0.4) / 0.4, OLIVE, 24);
  s += pbub(320, 860, (u - 1.2) / 0.4, card(-150, -50, 300, 100) + tube([[-110, 0], [-40, -6], [40, 6], [110, 0]], 12, "#4a78c4") + flow([[-110, 0], [-40, -6], [40, 6], [110, 0]], t, 5, "#cfe0f6", 0.5, 4));
  return s;
});
// 20: مش فاهم… بس بيحفظ صوت أمه
shot(20, camMove([320, 420, 1.0], [S().c[0], S().c[1] - 120, 1.1]), function (u, d, t) {
  var I = S(), s = paper() + momSec(BX, BY, BS, MO(t, { dim: 0.3 })), mo = wp(50, -652);
  s += notes([[mo[0] + 20, mo[1]], [mo[0] + 80, mo[1] + 160], [I.c[0] + 60, I.c[1] - 100], [I.c[0] + 10, I.c[1]]], t, ease((u - 1.6) / 0.5), 5, BLUE);
  s += op(1 - ease((u - 1.6) / 0.3), qMark(I.c[0] - 160, I.c[1] - 60, (u - 0.3) / 0.4, t, 0.5));
  s += tag("صوت أمه", I.c[0] + 150, I.c[1] - 250, (u - 2.4) / 0.4, ORANGE, 20) + op(ease((u - 2.4) / 0.4), heart(I.c[0] + 150, I.c[1] - 320, 0.7, "#e0424b"));
  return s;
});
// 21: تجربة ١٩٨٦: الأمهات قروا قصة بصوت عالي
shot(21, camMove([320, 520, 1.0], [330, 450, 1.1]), function (u, d, t) {
  var s = paper() + momSec(BX, BY, BS, MO(t, { xr: 0 })), mo = wp(56, -652);
  s += book(BX + 150, BY - 560, 0.9, t) + notes([[mo[0] + 10, mo[1] - 10], [mo[0] + 120, mo[1] - 120], [mo[0] + 230, mo[1] - 140]], t, ease((u - 1.6) / 0.4), 4, OLIVE);
  s += nb("١٩٨٦", 160, 200, (u - 0.2) / 0.4, 30) + tag("قصة", 500, 260, (u - 1.8) / 0.4, ORANGE, 22);
  return s;
});
// 22: بعد الولادة: المواليد غيروا طريقة رضاعتهم عشان يسمعوا نفس القصة
shot(22, camMove([320, 540, 1.0], [320, 540, 1.06]), function (u, d, t) {
  var k = ease((u - 1.6) / 0.6), rate = lerp(0.6, 1.6, k), s = paper() + card(70, 300, 500, 440) + newbornPhones(300, 560, 2.2, t, rate);
  s += pbub(470, 230, (u - 1.0) / 0.4, card(-80, -60, 160, 120) + book(0, -10, 0.8, t)) + notes([[460, 290], [420, 380], [400, 450]], t, ease((u - 1.2) / 0.4), 3, OLIVE);
  s += gauge(170, 800, lerp(0.2, 0.9, k), "مص") + tag("نفس القصة", 450, 860, (u - 2.6) / 0.4, ORANGE, 22) + sparkle(300, 520, t, ease((u - 3.0) / 0.4), 6, 220);
  return s;
});
// 23: المتابعة: لايك + تابعنا
shot(23, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var tap = 1.9, pr = u > tap, s = paper() + pageCard(t, pr, pop((u - 0.05) / 0.4));
  var hp = ease((u - (tap - 0.7)) / 0.6) - ease((u - (tap + 0.3)) / 0.5), hx = lerp(600, 470, hp), hy = lerp(900, 670, hp) + (u > tap - 0.1 && u < tap + 0.1 ? 8 : 0);
  if (hp > 0.01) s += G(hx, hy, 1.1, shape("M0 0 L-8 -60 C-10 -76 8 -78 10 -62 L14 -20 L18 -30 C22 -44 38 -40 36 -26 L40 -30 C46 -42 60 -36 58 -22 L62 -24 C68 -34 82 -28 80 -14 L74 40 C70 60 54 70 34 70 L12 70 C0 60 -6 40 0 0 Z", SKINB, false, 2.4), -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap) / 0.4), 6, 170);
  s += likeIcon(130, 890, (u - 1.0) / 0.35, t);
  for (var i = 0; i < 3; i++) { var q = wrap(t * 0.7 + i / 3, 0, 1); s += op(ease((u - 1.1) / 0.3) * (1 - q), heart(130 + (i - 1) * 40, 830 - q * 120, 0.5, "#e0424b")); }
  return s;
});
