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
// لبن الأم واللبن الصناعي: مشهد لكل سطر (0 لـ23)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص (320, 522).
// الست استايل ٣ (mama3) والبيبي والببرونة والمعدة من فيديو التكريع (lib.js). كارت الصفحة من فيديو الشنط.
// السطور 9 و15 و16 على رسمة واحدة: قطاع جدار مصارين الطفل gutSec().

// ══════════════ أدوات الفيديو ده ══════════════
var TIN = "#eef1f3", TIND = "#cfd6dc", TINB = "#5b87b0", COL = "#f2c14e", COLD = "#d9a52c", FORE = "#e9f1f4", HIND = "#fbefcf", MICR = "#8a6bb0", GOOD = "#7fae5a", GOODD = "#5f8d3e";
var HMOC = ["#e07a8a", "#f2c14e", "#7aa6d6", "#9fcf7a", "#c89be0"];

// علبة لبن صناعي: o.open غطا مفتوح، o.q علامة استفهام على العلبة
function tin(x, y, s, t, o) {
  o = o || {}; var g = "";
  g += R(-80, -110, 160, 220, TIN, 2.8, 10) + '<rect x="-80" y="-110" width="160" height="220" rx="10" fill="url(#hatch)" opacity=".35"/>';
  g += R(-80, -50, 160, 110, TINB, 2.4, 0) + circle(0, 4, 34, "#f8f2e4", false, 2.2);
  g += o.q ? T("؟", 0, 22, 54, ORANGE, 900) : (circle(0, -2, 13, SKINB, false, 1.6) + shape("M-16 26 C-16 8 16 8 16 26 Z", ONES, false, 1.6));
  g += T("لبن أطفال", 0, -64, 20, INK, 800) + R(-80, 70, 160, 14, TIND, 2, 0);
  if (o.open) g += G(-60, -112, 1, R(0, -12, 150, 14, TIND, 2.4, 6), -28);
  else g += R(-86, -126, 172, 20, TIND, 2.6, 8);
  return G(x, y, s, g);
}
// بقرة من الجنب (وشها لليمين). o.grow 0..1 لعجل صغير
function cow(x, y, s, t, o) {
  o = o || {}; var g = "", tl = Math.sin(t * 3) * 10, hb = Math.sin(t * 1.6) * 3;
  g += '<path d="M-110 -110 Q' + f(-140 + tl) + ' -60 ' + f(-130 + tl) + ' -20" stroke="' + INK + '" stroke-width="4" fill="none"/>' + circle(-130 + tl, -16, 7, INK, false, 0);
  [[-80, 0], [-50, 0], [60, 0], [90, 0]].forEach(function (p, i) { g += R(p[0] - 10, -70, 22, 70, i % 2 ? "#e8e2d6" : "#f6f3ea", 2.4, 4) + R(p[0] - 11, -12, 24, 12, INK, 0, 3); });
  g += E(0, -110, 125, 62, "#f6f3ea", 2.8);
  g += shape("M-60 -150 C-30 -170 0 -150 -10 -120 C-30 -100 -70 -110 -60 -150 Z", INK, false, 0) + shape("M30 -90 C60 -100 70 -70 50 -60 C30 -54 20 -76 30 -90 Z", INK, false, 0);
  if (!o.calf) g += E(-10, -52, 30, 14, "#f2b6b0", 2.2) + line(-22, -40, -22, -32, INK, 2) + line(0, -40, 0, -32, INK, 2);
  g += G(130, -150 + hb, 1, E(0, 0, 40, 30, "#f6f3ea", 2.6) + E(30, 12, 22, 18, "#f2c4ba", 2.2) + circle(32, 10, 3, INK, false, 0) + circle(40, 14, 3, INK, false, 0) + circle(4, -8, 5, INK, false, 0) + shape("M-30 -22 L-46 -34 L-26 -12 Z", "#f6f3ea", false, 2) + (o.calf ? "" : '<path d="M-14 -26 q-6 -16 -16 -18 M10 -28 q4 -16 14 -18" stroke="' + BONE + '" stroke-width="6" fill="none" stroke-linecap="round"/>'));
  return G(x, y, s, g);
}
// مكعب بروتين (شكل مجسّم بسيط)
function cube(x, y, z, col) { return G(x, y, 1, shape("M0 0 L" + z + " 0 L" + z + " " + z + " L0 " + z + " Z", col, true, 2.4) + shape("M0 0 L" + f(z * 0.35) + " " + f(-z * 0.3) + " L" + f(z * 1.35) + " " + f(-z * 0.3) + " L" + z + " 0 Z", "#f2e6cf", false, 2.2) + shape("M" + z + " 0 L" + f(z * 1.35) + " " + f(-z * 0.3) + " L" + f(z * 1.35) + " " + f(z * 0.7) + " L" + z + " " + z + " Z", "#c9b38c", false, 2.2)); }
// كلية: o.sweat عرق، o.shake
function kidney(x, y, s, t, o) {
  o = o || {}; var sh = o.shake ? Math.sin(t * 30) * 3 : 0, g = "";
  g += shape("M-30 -70 C30 -90 70 -40 60 10 C50 60 10 90 -30 70 C-60 56 -60 20 -36 4 C-20 -6 -20 -20 -36 -30 C-56 -44 -54 -62 -30 -70 Z", "#b9584e", true, 2.8);
  g += '<path d="M-30 -4 C-50 0 -70 10 -80 30" stroke="' + INK + '" stroke-width="2.4" fill="none"/>' + E(18, -10, 6, 8, INK, 0) + E(36, -12, 6, 8, INK, 0) + '<path d="M16 30 q12 -10 24 0" stroke="' + INK + '" stroke-width="3" fill="none"/>';
  if (o.sweat) for (var i = 0; i < 3; i++) { var p = (t * 0.8 + i / 3) % 1; g += op(1 - p, dropS(70 + i * 12, -60 + p * 60, 0.35, "#9fd0e8")); }
  return G(x + sh, y, s, g);
}
// جسم مضاد شكل Y
function ab(x, y, s, rot, col) { var d = "M0 18 L0 0 L-13 -15 M0 0 L13 -15"; return G(x, y, s, '<path d="' + d + '" stroke="' + INK + '" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="' + d + '" stroke="' + (col || BLUE) + '" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>', rot || 0); }
// ميكروب بشوك
function microbe(x, y, r, t, col) { var s = ""; for (var i = 0; i < 8; i++) { var a = i / 8 * 6.283 + t * 0.6; s += line(Math.cos(a) * r, Math.sin(a) * r, Math.cos(a) * (r + 9), Math.sin(a) * (r + 9), INK, 2.2) + circle(Math.cos(a) * (r + 10), Math.sin(a) * (r + 10), 3, col || MICR, false, 1.2); } return G(x, y, 1, s + circle(0, 0, r, col || MICR, true, 2.4) + circle(-r * 0.3, -r * 0.2, r * 0.18, "#fff", false, 0) + circle(r * 0.25, r * 0.15, r * 0.12, "#fff", false, 0), Math.sin(t * 2) * 8); }
// بكتيريا نافعة (كبسولة خضرا مبتسمة)
function goodB(x, y, s, t, rot) { return G(x, y, s, R(-26, -13, 52, 26, GOOD, 2.4, 13) + '<rect x="-26" y="-13" width="52" height="26" rx="13" fill="url(#hatch)" opacity=".4"/>' + circle(-6, -2, 2.4, INK, false, 0) + circle(6, -2, 2.4, INK, false, 0) + '<path d="M-6 5 q6 5 12 0" stroke="' + INK + '" stroke-width="2" fill="none"/>', (rot || 0) + Math.sin(t * 3) * 6); }
// قطاع جدار المصارين: الزغابات من تحت، والتجويف فوق. o.coat 0..1 الأجسام المضادة مفروشة، o.mic ميكروبات بترتد، o.hmo حبوب السكر، o.eat البكتيريا بتاكل
var VIL = [];
for (var vi = 0; vi < 7; vi++) VIL.push(40 + vi * 94);
function gutSec(t, o) {
  o = o || {}; var s = R(-600, -600, 1840, 2200, "#f3e2d4", 0) + '<rect x="-600" y="-600" width="1840" height="2200" fill="url(#hatch)" opacity=".25"/>';
  var top = 760, d = "M-600 1500 L-600 " + top;
  VIL.forEach(function (x, i) { var w = Math.sin(t * 1.4 + i) * 6; d += " L" + f(x - 36) + " " + top + " C" + f(x - 40 + w) + " 560 " + f(x + 40 + w) + " 560 " + f(x + 36) + " " + top; });
  d += " L1240 " + top + " L1240 1500 Z";
  s += shape(d, "#d9867a", true, 3);
  VIL.forEach(function (x, i) { s += '<path d="M' + f(x) + ' ' + (top + 120) + ' L' + f(x + Math.sin(t * 1.4 + i) * 4) + ' 610" stroke="#b8483e" stroke-width="3" fill="none" opacity=".6"/>'; });
  s += R(-600, top + 140, 1840, 600, "#c76e62", 3) + T("جدار المصارين", 320, top + 220, 34, "#fff", 900);
  // الأجسام المضادة مفروشة على الزغابات
  var c = clamp(o.coat || 0);
  if (c > 0) VIL.forEach(function (x, i) { for (var j = 0; j < 5; j++) { var k = clamp(c * 6 - (i * 0.4 + j * 0.15)); if (k <= 0) continue; var side = j % 2 ? 1 : -1, yy = top - 20 - j * 34, xx = x + side * (30 - j * 4); s += op(k, ab(xx, yy, 0.9, side * 60, BLUE)); } });
  // ميكروبات بتيجي وترتد
  if (o.mic) for (var m = 0; m < 4; m++) { var p = (t * 0.45 + m / 4) % 1, mx = 80 + m * 150, h = 1 - Math.abs(p * 2 - 1), my = 160 + h * (c > 0.5 ? 380 : 560); s += microbe(mx + (p - 0.5) * 60, my, 22, t + m, MICR); if (c > 0.5 && h > 0.92) s += op((h - 0.92) / 0.08, star(mx, my + 40, 16, ORANGE)); }
  // حبوب السكر (HMOs) ماشية في التجويف
  if (o.hmo) for (var q = 0; q < o.hmo; q++) { var pp = (t * 0.12 + hash(q)) % 1, hx = -40 + pp * 720, hy = 200 + hash(q + 9) * 320 + Math.sin(t * 2 + q) * 10; if (o.eat && hash(q + 3) < o.eat) continue; s += circle(hx, hy, 9, HMOC[q % 5], false, 1.8); }
  if (o.bact) for (var b = 0; b < o.bact; b++) { var bx = 60 + (b * 97) % 540, by = 640 - (b % 3) * 70 + Math.sin(t * 2 + b) * 6; s += goodB(bx, by, 0.9, t + b, b * 40); }
  return s;
}
// قطرة لبن كبيرة
function bigDrop(x, y, s, col, t) { return G(x, y, s, shape("M0 -110 C40 -50 70 -10 70 30 A70 70 0 0 1 -70 30 C-70 -10 -40 -50 0 -110 Z", col, true, 3) + '<path d="M-36 20 C-40 0 -30 -20 -18 -36" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" opacity=".8"/>'); }
// ميزان بكفتين: tilt سالب = الشمال أتقل
function balance(x, y, t, tilt, inL, inR) {
  var a = tilt * 14, r = 170, dx = Math.cos(a / 57.3) * r, dy = Math.sin(a / 57.3) * r, s = "";
  s += shape("M-60 260 L60 260 L20 230 L-20 230 Z", WOOD, true, 2.6) + R(-8, 0, 16, 232, WOOD, 2.4, 4);
  s += line(-dx, -dy, dx, dy, INK, 9) + line(-dx, -dy, dx, dy, "#c9a77a", 5) + circle(0, 0, 12, COLD, false, 2.4);
  [[-dx, -dy, inL], [dx, dy, inR]].forEach(function (p) { s += line(p[0], p[1], p[0] - 50, p[1] + 110, INK, 2) + line(p[0], p[1], p[0] + 50, p[1] + 110, INK, 2) + shape("M" + f(p[0] - 80) + " " + f(p[1] + 110) + " Q" + f(p[0]) + " " + f(p[1] + 150) + " " + f(p[0] + 80) + " " + f(p[1] + 110) + " Z", "#d9c08e", false, 2.4) + G(p[0], p[1] + 106, 1, p[2]); });
  return G(x, y, 1, s);
}
// مشهد الرضاعة من الجنب (رسم بسيط) من فيديو التكريع
function nurse(t) {
  var sk = Math.sin(t * 3) * 2, lc = "";
  lc += shape("M40 340 L120 360 C128 410 150 440 186 470 C214 494 222 540 196 572 C178 592 150 598 128 596 L124 780 L40 780 Z", SKINB, false, 2.6);
  lc += '<path d="M120 360 C128 410 150 440 186 470" stroke="' + SKINS + '" stroke-width="3" fill="none" opacity=".7"/>' + '<path d="M130 560 C150 576 176 574 192 560" stroke="' + SKINS + '" stroke-width="2.4" fill="none"/>';
  lc += E(210, 528, 9, 14, "#c98b70", 1.8);
  lc += shape("M40 300 L84 300 C96 360 104 400 96 440 L90 780 L40 780 Z", CARD3, true, 2.4) + shape("M40 300 L40 250 L130 250 L120 300 Z", TOP3, false, 2);
  lc += shape("M238 560 C300 560 320 640 312 720 L230 740 C210 680 214 600 238 560 Z", ONES, true, 2.4);
  lc += '<g transform="translate(262 ' + f(506 + sk) + ') scale(-1.1 1.1)">' + babyHead({ sleep: 1 }, t) + '</g>';
  return lc;
}
// غلاية بتغلي
function kettle(x, y, s, t) { var g = shape("M-80 0 C-90 -80 -60 -120 0 -120 C60 -120 90 -80 80 0 Z", "#c9cdd2", true, 2.8) + shape("M70 -70 L130 -110 L136 -96 L84 -50 Z", "#b6bbc0", false, 2.4) + '<path d="M-50 -120 C-50 -170 50 -170 50 -120" stroke="' + INK + '" stroke-width="9" fill="none"/>' + R(-20, -132, 40, 14, INK, 0, 6); for (var i = 0; i < 4; i++) { var p = (t * 0.7 + i / 4) % 1; g += op(1 - p, '<path d="M' + f(134 + Math.sin(p * 9 + i) * 10) + ' ' + f(-110 - p * 140) + ' q12 -14 0 -28" stroke="#9aa6ad" stroke-width="5" fill="none" stroke-linecap="round"/>'); } return G(x, y, s, g); }
// معلقة لبن بودرة
function scoop(x, y, s, rot, full) { return G(x, y, s, R(0, -6, 110, 12, "#f6f3ea", 2.2, 6) + shape("M-60 -26 L0 -26 L0 20 C0 34 -60 34 -60 20 Z", "#f6f3ea", false, 2.6) + (full ? R(-60, -30, 60, 8, "#f3ead2", 1.6, 2) : ""), rot); }
// حلّة على النار
function pot(x, y, s, t) { var g = ""; for (var i = 0; i < 5; i++) { var fl = 0.8 + 0.3 * Math.sin(t * 9 + i * 2); g += G(-80 + i * 40, 60, 1, shape("M0 0 C-18 -20 -6 -40 0 -" + f(56 * fl) + " C6 -40 18 -20 0 0 Z", i % 2 ? "#f2c14e" : ORANGE, false, 2)); } g += R(-130, 60, 260, 20, "#5b5450", 2.4, 4) + shape("M-120 -80 L120 -80 L110 40 C100 60 -100 60 -110 40 Z", "#8b8f93", true, 3) + R(-140, -92, 280, 18, "#6e7276", 2.6, 6) + R(-170, -60, 50, 14, "#6e7276", 2.4, 6) + R(120, -60, 50, 14, "#6e7276", 2.4, 6); for (var j = 0; j < 3; j++) { var p = (t * 0.5 + j / 3) % 1; g += op(1 - p, '<path d="M' + f(-60 + j * 60) + ' ' + f(-100 - p * 120) + ' q14 -16 0 -32 q-14 -16 0 -32" stroke="#a9a29a" stroke-width="5" fill="none" stroke-linecap="round"/>'); } return G(x, y, s, g); }
function sack(x, y, s, col, txt) { return G(x, y, s, shape("M-50 50 C-60 0 -50 -40 -30 -60 L30 -60 C50 -40 60 0 50 50 Z", col, true, 2.6) + '<path d="M-30 -60 Q0 -74 30 -60" stroke="' + INK + '" stroke-width="2.4" fill="none"/>' + T(txt, 0, 14, 24, INK, 900)); }
function hand(x, y, s, rot) { return G(x, y, s, shape("M0 0 L-8 -60 C-10 -76 8 -78 10 -62 L14 -20 L18 -30 C22 -44 38 -40 36 -26 L40 -30 C46 -42 60 -36 58 -22 L62 -24 C68 -34 82 -28 80 -14 L74 40 C70 60 54 70 34 70 L12 70 C0 60 -6 40 0 0 Z", SKINB, false, 2.4), rot); }
var MAMA3X = 200;

// ══════════════ المشاهد ══════════════
// 0: الأم شايلة البيبي، وعلى الترابيزة علبة لبن صناعي وببرونة، وVS بينهم
shot(0, camMove([320, 560, 1.1], [320, 560, 1.0]), function (u, d, t) {
  var s = room2(t) + R(380, 720, 240, 16, WOOD, 2.4, 4) + R(400, 736, 14, 194, WOOD, 2.2) + R(586, 736, 14, 194, WOOD, 2.2);
  s += tin(450, 610, 0.62, t) + bottle(560, 650, 0.42, t, 0.7, {});
  s += mama3(MAMA3X, FL2, 1.2, t, { hold: 1, smile: 1, pat: 0 });
  s += pbub(320, 420, (u - 0.5) / 0.4, circle(0, 0, 44, ORANGE, false, 3) + T("VS", 0, 14, 36, "#fff", 900));
  s += tag("لبن الأم", 170, 170, (u - 0.2) / 0.4, OLIVE, 26) + tag("صناعي", 500, 450, (u - 0.9) / 0.4, BLUE, 26);
  return s;
});
// 1: قطرة لبن الأم وببرونة الصناعي: = بتتحول ≠، وعلامة استفهام
shot(1, camMove([320, 560, 1.22], [320, 560, 1.3]), function (u, d, t) {
  var s = paper(), k = ease((u - 1.6) / 0.5), b = Math.sin(t * 2) * 6;
  s += bigDrop(170, 560 + b, 1.1, MILK, t) + bottle(470, 580 - b, 0.95, t, 0.65, { bub: 6 });
  s += tag("لبن الأم", 170, 760, (u - 0.2) / 0.4, OLIVE, 26) + tag("صناعي", 470, 800, (u - 0.4) / 0.4, BLUE, 26);
  s += op(1 - k, T("=", 320, 590, 110, INK, 900)) + op(k, T("≠", 320, 590, 110, ORANGE, 900));
  s += qMark(320, 300, (u - 2.2) / 0.4, t, 0.9);
  return s;
});
// 2: بقرة ← ماسورة ← المصنع بتروس ← علب على السير
shot(2, camMove([300, 600, 1.05], [360, 600, 1.0]), function (u, d, t) {
  var s = paper() + R(-600, 820, 1840, 400, FLOORC, 0) + line(-600, 820, 1240, 820, INK, 3);
  s += cow(110, 820, 0.62, t);
  s += tube([[160, 700], [220, 700], [260, 640], [300, 640]], 16, "#d9dde1") + flow([[160, 700], [220, 700], [260, 640], [300, 640]], t, 5, MILK, 0.6, 6);
  s += R(300, 470, 230, 260, "#c9b49a", 2.8, 4) + '<rect x="300" y="470" width="230" height="260" fill="url(#hatch)" opacity=".5"/>' + shape("M300 470 L340 420 L380 470 L420 420 L460 470 L500 420 L530 470 Z", "#b59d80", false, 2.6) + R(470, 340, 34, 100, "#8c7a66", 2.4);
  for (var i = 0; i < 3; i++) { var p = (t * 0.5 + i / 3) % 1; s += op(1 - p, circle(487 + Math.sin(p * 6) * 8, 330 - p * 120, 14 + p * 20, "#d8d2c8", false, 2)); }
  s += gearS(370, 560, 40, t, 0.7, "#e2d6c2") + gearS(445, 610, 30, t, -0.9, "#e2d6c2");
  s += R(300, 740, 340, 26, "#6e6a64", 2.4, 12); for (var j = 0; j < 8; j++) s += circle(320 + j * 44, 753, 8, "#b9b2a4", false, 1.6);
  for (var c = 0; c < 4; c++) { var x = 330 + ((t * 50 + c * 90) % 330); s += tin(x, 690, 0.24, t); }
  s += label(110, 720, 120, 380, "لبن البقر", OLIVE, ease((u - 0.8) / 0.6)) + label(415, 520, 415, 300, "المصنع", ORANGE, ease((u - 3.0) / 0.6));
  return s;
});
// 3: عجل بيكبر بسرعة جنب بيبي صغير، ومسطرة
shot(3, camMove([320, 640, 1.15], [320, 640, 1.2]), function (u, d, t) {
  var s = paper() + R(-600, 860, 1840, 400, FLOORC, 0) + line(-600, 860, 1240, 860, INK, 3), g = lerp(0.45, 0.85, ease((u - 0.3) / 2));
  s += cow(230, 860, g, t, { calf: g < 0.65 });
  s += R(70, 380, 26, 480, "#f6f3ea", 2.2, 4); for (var i = 0; i < 12; i++) s += line(70, 860 - i * 40, i % 2 ? 84 : 92, 860 - i * 40, INK, 2);
  s += arrow(140, 860 - 260 * g, 140, 860 - 340 * g, ORANGE, 4, 1);
  s += baby(470, 860, 0.8, SIT, t, { smile: 1 });
  s += tag("عجل", 200, 400, (u - 0.2) / 0.4, OLIVE, 28) + tag("طفل", 470, 560, (u - 1.6) / 0.4, ORANGE, 28);
  return s;
});
// 4: تلات مكعبات بروتين قدام مكعب واحد، والكلية بتعرق
shot(4, camMove([320, 540, 1.0], [320, 560, 1.05]), function (u, d, t) {
  var s = paper() + card(40, 240, 270, 400) + card(330, 240, 270, 400);
  s += T("لبن البقر", 175, 300, 30, INK, 900) + T("لبن الأم", 465, 300, 30, INK, 900);
  for (var i = 0; i < 3; i++) s += pbub(135, 560 - i * 80, (u - 0.3 - i * 0.3) / 0.35, cube(-35, -35, 70, "#e8d3a8"));
  s += pbub(425, 560, (u - 0.3) / 0.35, cube(-35, -35, 70, "#e8d3a8"));
  s += numBox("×٣", 175, 690, (u - 1.4) / 0.4, 30) + T("بروتين", 465, 680, 28, BLUE, 900);
  s += kidney(320, 850, 0.9, t, { sweat: u > 2.4, shake: u > 2.4 }) + op(ease((u - 2.4) / 0.3), tag("تقيل عليها", 320, 990, 1, ORANGE, 26));
  return s;
});
// 5: العلبة مفتوحة: البروتين بيطلع، وبيدخل لاكتوز وزيوت وحديد وفيتامينات
shot(5, camMove([320, 600, 1.0], [320, 580, 1.05]), function (u, d, t) {
  var s = paper() + tin(320, 760, 1.2, t, { open: 1 });
  // البروتين طالع
  var po = ease((u - 0.3) / 0.9); s += op(1 - ease((u - 1.4) / 0.4), cube(280 - po * 180, 560 - po * 260, 60, "#e8d3a8")) + op(po * (1 - ease((u - 1.6) / 0.3)), T("−", 120, 300, 70, ORANGE, 900));
  var items = [[1.6, "لاكتوز", function () { return cube(-24, -24, 48, "#fbfaf2"); }, 120], [2.8, "زيوت نباتية", function () { return dropS(0, 0, 1.2, "#e8c44e"); }, 250], [3.9, "حديد", function () { return circle(0, 0, 26, "#8a7f78", true, 2.6) + T("Fe", 0, 10, 24, "#fff", 900); }, 390], [4.8, "فيتامينات", function () { return R(-30, -14, 60, 28, ORANGE, 2.4, 14) + line(0, -14, 0, 14, INK, 2); }, 520]];
  items.forEach(function (it) { var k = ease((u - it[0]) / 0.7), x = lerp(it[3], 320, k), y = lerp(260, 600, k * k); if (u > it[0] - 0.4) s += op(1 - ease((u - it[0] - 0.7) / 0.2), G(x, y, 1, it[2]())) + tag(it[1], it[3], 190, (u - it[0] + 0.4) / 0.4, it[1] == "لاكتوز" ? BLUE : it[1] == "حديد" ? OLIVE : INK, 22); });
  return s;
});
// 6: ميزان: قطرة لبن الأم والعلبة بيتوازنوا تقريبًا، وبعدين "مش في كل حاجة"
shot(6, camMove([320, 600, 1.22], [320, 600, 1.3]), function (u, d, t) {
  var tl = Math.sin(u * 2.4) * Math.exp(-u * 0.6) * 1.0 - 0.15 * ease((u - 2.4) / 0.6);
  var s = paper() + balance(320, 380, t, tl, bigDrop(0, -40, 0.5, MILK, t), tin(0, -50, 0.42, t));
  s += tag("في الأكل ≈", 320, 300, (u - 0.6) / 0.4, OLIVE, 26) + crossMark(320, 860, 0.7, (u - 3.2) / 0.4) + tag("مش في كل حاجة", 320, 960, (u - 3.4) / 0.4, ORANGE, 26);
  return s;
});
// 7: قطرة صفرا تقيلة بتنزل بالبطيء في معلقة، ونتيجة "٣ أيام"
shot(7, camMove([320, 520, 1.1], [320, 560, 1.2]), function (u, d, t) {
  var s = paper(), p = (u * 0.25) % 1;
  s += bigDrop(320, 380, 0.9, COL, t) + op(1 - p, dropS(320, 480 + p * 260, 0.7, COL));
  s += scoop(260, 800, 1.6, 0) + E(240, 790, 40, 10, COL, 1.6);
  s += card(400, 160, 170, 150) + R(400, 160, 170, 40, ORANGE, 2.6, 0) + T("٣ أيام", 485, 270, 40, INK, 900);
  s += label(370, 360, 520, 600, "السَّرسوب", ORANGE, ease((u - 3.4) / 0.6), 30) + tag("أصفر وتقيل", 160, 200, (u - 2.0) / 0.4, OLIVE, 24);
  return s;
});
// 8: دايرة تكبير على القطرة: أجسام مضادة جواها، ودرع "أول تطعيم"
shot(8, camMove([320, 540, 1.0], [320, 540, 1.06]), function (u, d, t) {
  var s = paper() + bigDrop(140, 820, 0.7, COL, t) + E(140, 860, 30, 8, COL, 1.6);
  var inn = R(-260, -260, 520, 520, "#fbf0c8", 0); for (var i = 0; i < 12; i++) { var a = i * 2.4 + t * 0.3, r = 50 + (i % 4) * 50; inn += ab(Math.cos(a) * r, Math.sin(a) * r, 1.6, a * 57, BLUE); }
  s += inset(360, 470, 220, inn, (u - 0.4) / 0.5) + op(ease((u - 0.6) / 0.4), line(190, 760, 260, 650, INK, 2, ' stroke-dasharray="6 6"'));
  s += tag("أجسام مضادة", 360, 750, (u - 1.4) / 0.4, BLUE, 26);
  s += pbub(500, 880, (u - 2.8) / 0.4, shape("M0 -60 L50 -40 C50 10 30 40 0 60 C-30 40 -50 10 -50 -40 Z", OLIVE, true, 3) + '<path d="M-18 0 L-4 14 L20 -14" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/>') + tag("أول تطعيم", 360, 970, (u - 3.0) / 0.4, ORANGE, 26);
  return s;
});
// 9: قطاع المصارين: الأجسام المضادة بتتفرش والميكروبات بترتد
shot(9, camMove([320, 560, 1.0], [320, 600, 1.08]), function (u, d, t) {
  return gutSec(t, { coat: ease((u - 0.3) / 1.6), mic: 1 }) + tag("الباب مقفول", 320, 110, (u - 3.0) / 0.4, ORANGE, 28);
});
// 10: الأم بيقرب منها ميكروب، جسمها بيعمل أجسام مضادة، وبتمشي للطفل في اللبن
shot(10, camMove([300, 560, 1.0], [300, 560, 1.06]), function (u, d, t) {
  var s = room2(t) + mama3(MAMA3X, FL2, 1.2, t, { hold: 1, smile: u > 2.5 });
  var mk = ease(u / 0.6); s += op(mk * (1 - ease((u - 1.8) / 0.4)), microbe(lerp(560, 400, mk), 300, 30, t, MICR));
  var P = [[220, 470], [300, 520], [330, 500], [300, 420], [290, 380]];
  if (u > 1.4) for (var i = 0; i < 5; i++) { var p = ((u - 1.4) * 0.5 + i / 5) % 1; var q = along(P, p); s += ab(q[0], q[1], 1.1, i * 40, BLUE); }
  s += op(ease((u - 1.4) / 0.4), circle(220, 470, 40 + 6 * Math.sin(t * 4), "url(#glowO)", false, 0));
  s += tag("ميكروب", 470, 210, (u - 0.3) / 0.4, ORANGE, 24) + tag("أجسام مضادة ليه", 450, 650, (u - 2.0) / 0.4, BLUE, 24);
  return s;
});
// 11: العلبة عليها علامة استفهام والميكروبات بتلف حواليها
shot(11, camMove([320, 560, 1.06], [320, 560, 1.0]), function (u, d, t) {
  var s = paper() + tin(320, 560, 1.3, t, { q: 1 });
  for (var i = 0; i < 5; i++) { var a = i / 5 * 6.283 + t * 0.5; s += microbe(320 + Math.cos(a) * 240, 560 + Math.sin(a) * 300, 24, t + i, i % 2 ? MICR : "#b7745a"); }
  s += tag("ما تعرفش", 320, 950, (u - 0.6) / 0.4, ORANGE, 28) + tag("الميكروب اللي في بيتك", 320, 160, (u - 2.4) / 0.4, INK, 24);
  return s;
});
// 12: الأم بترضع، وموجة ألوان ماشية في اللبن
shot(12, camMove([300, 560, 1.0], [300, 560, 1.06]), function (u, d, t) {
  var s = paper() + clipD("M40 200 H600 V940 H40 Z", G(-30, -60, 1.35, nurse(t)));
  for (var i = 0; i < 6; i++) { var p = (t * 0.5 + i / 6) % 1, c = [FORE, HIND, COL][i % 3]; s += circle(lerp(220, 290, p), lerp(640, 650, p) + Math.sin(p * 9) * 12, 10, c, false, 1.6); }
  s += tag("بيتغيّر", 470, 300, (u - 0.8) / 0.4, ORANGE, 30);
  return s;
});
// 13: كوباية بتتملى: أول الرضعة مايّه، وآخرها دسم
shot(13, camMove([320, 560, 1.0], [320, 560, 1.05]), function (u, d, t) {
  var s = paper(), k = clamp(u / (d - 0.3)), id = "cup" + (++CLIPN), top = lerp(840, 360, k);
  s += '<clipPath id="' + id + '"><path d="M200 300 L440 300 L410 860 L230 860 Z"/></clipPath>';
  s += '<g clip-path="url(#' + id + ')"><rect x="180" y="' + f(top + Math.sin(t * 3) * 4) + '" width="300" height="' + f(Math.max(0, 600 - top)) + '" fill="' + HIND + '"/><rect x="180" y="' + f(Math.max(top, 600)) + '" width="300" height="300" fill="' + FORE + '"/><rect x="180" y="300" width="300" height="600" fill="url(#hatch)" opacity=".3"/></g>';
  s += shape("M200 300 L440 300 L410 860 L230 860 Z", "none", false, 3);
  s += label(420, 760, 530, 700, "مايّه أكتر", BLUE, ease((u - 0.3) / 0.5), 26) + dropS(530, 860, 0.8, "#9fd0e8");
  s += label(436, 400, 530, 330, "دسم أكتر", ORANGE, ease((u - 2.5) / 0.5), 26) + op(ease((u - 2.6) / 0.4), heart(540, 230, 1.4, "#e0424b"));
  s += T("أول الرضعة", 120, 830, 24, INK, 800) + op(ease((u - 2.3) / 0.4), T("آخرها", 120, 480, 24, INK, 800));
  return s;
});
// 14: الطفل بيكبر على 3 مقاسات، واللبن بيتلوّن معاه
shot(14, camMove([320, 640, 1.25], [320, 640, 1.3]), function (u, d, t) {
  var s = paper() + R(-600, 860, 1840, 400, FLOORC, 0) + line(-600, 860, 1240, 860, INK, 3);
  [[110, 0.5, FORE, 0.2], [300, 0.7, HIND, 1.2], [510, 0.92, COL, 2.2]].forEach(function (b, i) { var k = pop((u - b[3]) / 0.4); if (k <= 0) return; s += G(b[0], 860, k, G(-b[0], -860, 1, baby(b[0], 860, b[1], SIT, t, { smile: 1 }) + dropS(b[0] + 10, 860 - 260 * b[1] - 70, 0.7, b[2]))); });
  s += arrow(150, 380, 470, 380, ORANGE, 5, ease((u - 0.4) / 2.0)) + tag("على مقاسه", 320, 280, (u - 2.8) / 0.4, ORANGE, 28);
  return s;
});
// 15: ترجع للمصارين: حبوب سكر ملوّنة ماشية من غير ما تتهضم
shot(15, camMove([320, 500, 1.0], [320, 520, 1.06]), function (u, d, t) {
  return gutSec(t, { hmo: 22 }) + nb("+" + ar(counter(u, 0.4, 2.4, 0, 150)), 320, 110, (u - 0.3) / 0.4, 30) + tag("نوع سكر", 320, 600, (u - 1.0) / 0.4, BLUE, 26) + crossMark(520, 860, 0.5, (u - 2.8) / 0.4);
});
// 16: بكتيريا نافعة بتاكل الحبوب وبتكتر
shot(16, camMove([320, 560, 1.06], [320, 560, 1.0]), function (u, d, t) {
  var n = 2 + Math.floor(ease((u - 0.8) / 2.4) * 7);
  return gutSec(t, { hmo: 22, eat: clamp((u - 0.8) / 3), bact: n }) + tag("مش أكل للطفل", 320, 110, (u - 0.2) / 0.4, ORANGE, 26) + tag("البكتيريا النافعة", 320, 230, (u - 1.6) / 0.4, OLIVE, 26);
});
// 17: معدتين وساعتين: لبن الأم بيخلص في ساعتين، والصناعي لحد أربعة
shot(17, camMove([320, 560, 1.0], [320, 560, 1.04]), function (u, d, t) {
  var s = paper() + card(30, 230, 285, 680) + card(325, 230, 285, 680), k = clamp((u - 0.5) / (d - 1.0));
  s += T("لبن الأم", 172, 290, 30, INK, 900) + T("صناعي", 467, 290, 30, INK, 900);
  s += stomach(160, 560, 0.5, t, { milk: lerp(0.6, 0, clamp(k * 2)) }) + stomach(455, 560, 0.5, t, { milk: lerp(0.6, 0.02, k) });
  s += clockC(172, 780, 56, clamp(k * 2) * 2 / 12, t, OLIVE) + clockC(467, 780, 56, k * 4 / 12, t, ORANGE);
  s += nb("ساعتين", 172, 880, (u - 1.0) / 0.4, 20) + nb("لحد ٤ ساعات", 467, 880, (u - 2.6) / 0.4, 20);
  return s;
});
// 18: الطفل اللي بيرضع طبيعي صحي بيعيّط بدري، والأم بتضحك
shot(18, camMove([320, 700, 1.22], [320, 700, 1.28]), function (u, d, t) {
  var s = room2(t) + crib(320, FL2, 1.1, t) + baby(400, FL2 - 40, 0.9, BACK, t, { cry: u > 0.5 }) + cry(260, FL2 - 140, u > 0.5 ? 1 : 0, t);
  s += clockC(140, 470, 56, (u * 0.4) % 1, t, ORANGE) + tag("بيجوع أسرع", 300, 380, (u - 0.9) / 0.4, ORANGE, 28);
  return s;
});
// 19: العلبة: كلمة "عدو" بتتشطب، وعلامة صح "حل آمن"
shot(19, camMove([320, 580, 1.12], [320, 580, 1.18]), function (u, d, t) {
  var s = paper() + tin(320, 560, 1.2, t) + tag("عدو", 320, 230, (u - 0.1) / 0.4, INK, 30) + crossMark(320, 230, 0.6, (u - 0.9) / 0.4);
  s += check(480, 760, (u - 1.8) / 0.4) + tag("حل آمن", 320, 900, (u - 2.0) / 0.4, OLIVE, 30);
  return s;
});
// 20: غلاية بتغلي، والمعلقة بتتسوّى بالسكينة، وعداد المعالق
shot(20, camMove([320, 600, 1.1], [320, 600, 1.15]), function (u, d, t) {
  var s = paper() + kettle(170, 520, 1.0, t) + tag("متغلية", 170, 220, (u - 0.3) / 0.4, BLUE, 26);
  s += tin(470, 520, 0.7, t, { open: 1 });
  var sk = ease((u - 2.2) / 0.8); s += scoop(420, 800, 1.3, 0, 1) + G(lerp(300, 460, sk), 760, 1, R(-60, -6, 160, 12, "#c9cdd2", 2.2, 3) + R(100, -10, 60, 20, WOOD, 2.2, 6));
  s += nb("معلقة " + ar(Math.min(3, 1 + Math.floor(Math.max(0, u - 2.2) / 1.0))) + " من ٣", 400, 900, (u - 2.0) / 0.4, 22) + tag("لا زيادة ولا ناقص", 320, 1000, (u - 4.2) / 0.4, ORANGE, 24);
  return s;
});
// 21: كارت تاريخ بلون سيبيا: ليبيج و١٨٦٥ ودورق بيفوّر
shot(21, camMove([320, 540, 1.0], [320, 540, 1.06]), function (u, d, t) {
  var s = paper() + card(40, 180, 560, 700, SEPIA);
  // ليبيج: راجل بشعر طويل على الجناب وسوالف وبدلة غامقة
  var g = shape("M-110 220 C-110 120 -60 90 0 90 C60 90 110 120 110 220 Z", COAT, true, 2.6) + shape("M-20 90 L0 140 L20 90 Z", "#f6f3ea", false, 2) + R(-14, 60, 28, 34, SKINB, 2, 4);
  g += E(0, 0, 54, 66, SKINB, 2.6) + shape("M-56 -10 C-70 -60 -30 -84 0 -80 C30 -84 70 -60 56 -10 C50 -30 44 -50 30 -56 C10 -40 -20 -46 -40 -50 C-48 -40 -50 -26 -56 -10 Z", "#6b5a4a", false, 2.2) + shape("M-56 -10 C-62 20 -56 46 -40 56 L-40 10 Z", "#6b5a4a", false, 2) + shape("M56 -10 C62 20 56 46 40 56 L40 10 Z", "#6b5a4a", false, 2);
  g += circle(-18, -6, 4, INK, false, 0) + circle(18, -6, 4, INK, false, 0) + line(-30, -22, -8, -20, INK, 3) + line(8, -20, 30, -22, INK, 3) + '<path d="M0 0 L-6 22 L4 24" stroke="' + INK + '" stroke-width="2" fill="none"/>' + line(-12, 38, 12, 38, INK, 2.4);
  s += G(220, 460, 1.3, g);
  s += numBox("١٨٦٥", 470, 300, (u - 0.6) / 0.4, 36);
  s += G(470, 560, 1, shape("M-20 -100 L20 -100 L20 -40 L70 60 C76 74 66 84 52 84 L-52 84 C-66 84 -76 74 -70 60 L-20 -40 Z", "#f6f3ea", false, 2.6) + shape("M-50 40 L50 40 L68 66 C72 76 64 82 52 82 L-52 82 C-64 82 -72 76 -68 66 Z", MILK, true, 1.6));
  for (var i = 0; i < 4; i++) { var p = (t * 0.6 + i / 4) % 1; s += op(1 - p, circle(470 + Math.sin(p * 7 + i) * 10, 600 - p * 200, 6 + p * 6, "#fff", false, 1.4)); }
  s += tag("يوستوس فون ليبيج", 320, 800, (u - 3.6) / 0.4, ORANGE, 26) + tag("أول لبن صناعي اتباع", 320, 120, (u - 1.4) / 0.4, INK, 24);
  return s;
});
// 22: حلّة على النار، وبيقع فيها لبن بقر ودقيق قمح ودقيق شعير
shot(22, camMove([320, 600, 1.0], [320, 620, 1.05]), function (u, d, t) {
  var s = paper() + pot(320, 760, 1.4, t);
  s += sack(110, 330, 1.2, "#e8d9b0", "قمح") + sack(530, 330, 1.2, "#d6b98a", "شعير");
  s += G(320, 240, 1, shape("M-40 -60 L40 -60 L50 60 L-50 60 Z", "#f6f3ea", true, 2.6) + T("لبن", 0, 14, 28, INK, 900), Math.sin(t) * 6 + 20);
  for (var i = 0; i < 9; i++) { var p = (t * 0.7 + i / 9) % 1, src = [[110, 400], [530, 400], [340, 310]][i % 3], k = ease((u - [1.2, 2.6, 0.2][i % 3]) / 0.4); if (k <= 0) continue; s += op(k * (1 - p), circle(lerp(src[0], 320, p), lerp(src[1], 640, p), 8, i % 3 == 2 ? MILK : i % 3 ? "#d6b98a" : "#efe3c2", false, 1.4)); }
  return s;
});
// 23: مشهد المتابعة: علامة اللايك، والإيد بتدوس متابعة
shot(23, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var tap = 2.0, pr = u > tap, s = paper() + pageCard(t, pr, pop((u - 0.1) / 0.4));
  var hp = ease((u - (tap - 0.8)) / 0.7) - ease((u - (tap + 0.3)) / 0.6), hx = lerp(600, 470, hp), hy = lerp(900, 670, hp) + (u > tap - 0.1 && u < tap + 0.1 ? 8 : 0);
  if (hp > 0.01) s += hand(hx, hy, 1.1, -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap) / 0.4), 6, 170);
  s += likeIcon(130, 890, (u - 1.2) / 0.35, t);
  for (var i = 0; i < 3; i++) { var q = wrap(t * 0.7 + i / 3, 0, 1); s += op(ease((u - 1.3) / 0.3) * (1 - q), heart(130 + (i - 1) * 40, 830 - q * 120, 0.5, "#e0424b")); }
  return s;
});
