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
  else g += '<path d="M-11 0 C-13 -9 -7 -17 2 -17 C8 -17 12 -14 13 -9 C9 -11 4 -11 1 -8 C-2 -6 -4 -6 -5 -3 C-6 -1 -8 1 -11 0 Z" fill="' + HAIRC + '" stroke="' + INK + '" stroke-width="1.2"/>' + '<path d="M13.4 2 C13 6 11 9 7.5 10" stroke="' + INK + '" stroke-width=".6" fill="none" opacity=".35"/>';
  return '<g transform="rotate(' + f(rot) + ')">' + g + '</g>';
}
function person(x, y, s, P, o) {
  o = o || {}; var J = joints(P), fik = o.who === "fikri", sh = o.coat ? COAT : (fik ? FSHIRT : SHIRT), pa = fik ? FPANTS : PANTS, skin = o.pale ? "#ead6c6" : SKINB, g = "";
  var shD = o.coat ? "#dcd8cc" : (fik ? "#357a75" : "#44698c"), paD = fik ? "#5a4b3a" : "#333e4e";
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
  if (!o.coat) for (var b = 0; b < 4; b++) g += circle(at(20 + b * 10, 11.5)[0], at(20 + b * 10, 11.5)[1], 1, INK, false, 0);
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
// تشقق الكعبين: مشهد لكل سطر (0 لـ22)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص (320, 522).
// قطاع الكعب المشترك heelSec() بيحكي الطبقات والطوب الميت والدهون والشرخ والعلاج، والرجل من الجنب footS().
var RED = "#c8383a", WATER = "#8fc3df", WATERD = "#5d9ec4", FATC = "#f3d47c", FATD = "#d9b553", DERM = "#efb6a4", LIVE = "#e99a88", BRICK = "#e3c69c", BRICKDRY = "#efe4c8", WOOD = "#9a6a3e", SEPIA = "#e2cfa6", STEEL = "#b9bcc0", VAS = "#f4efd9", WAX = "#c9a85a", FLOORT = "#e6d6b6";
function hand(x, y, s, rot) { return G(x, y, s, shape("M0 0 L-8 -60 C-10 -76 8 -78 10 -62 L14 -20 L18 -30 C22 -44 38 -40 36 -26 L40 -30 C46 -42 60 -36 58 -22 L62 -24 C68 -34 82 -28 80 -14 L74 40 C70 60 54 70 34 70 L12 70 C0 60 -6 40 0 0 Z", SKINB, false, 2.4), rot); }

// ══ كف إيد مفتوح من قدام (الصوابع لفوق): الرسم بخط بره بس من غير خطوط جوه عند الوصلات ══
function palmHand(x, y, s) {
  var F = [[-33, -26, -8, 66], [-11, -30, -2, 78], [11, -29, 3, 74], [31, -24, 9, 58]], parts = [];
  F.forEach(function (q) { parts.push('<g transform="translate(' + q[0] + ' ' + q[1] + ') rotate(' + q[2] + ')"><rect x="-10.5" y="' + (-q[3]) + '" width="21" height="' + (q[3] + 14) + '" rx="10.5"/></g>'); });
  parts.push('<g transform="translate(-40 34) rotate(-52)"><rect x="-11" y="-58" width="22" height="66" rx="11"/></g>');
  parts.push('<path d="M-44 -30 Q-46 60 -20 78 L22 78 Q46 60 44 -28 Q0 -40 -44 -30 Z"/>');
  parts.push('<rect x="-26" y="70" width="52" height="40" rx="6"/>');
  var all = parts.join("");
  var g = '<g fill="' + INK + '" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round">' + all + '</g><g fill="' + SKINB + '">' + all + '</g>';
  g += '<path d="M-30 20 Q0 34 34 10 M-36 44 Q-10 30 10 54" stroke="' + SKINS + '" stroke-width="2.4" fill="none" stroke-linecap="round"/>';   // خطوط الكف
  [[-33, -26, -8, 66], [-11, -30, -2, 78], [11, -29, 3, 74], [31, -24, 9, 58]].forEach(function (q) { g += '<g transform="translate(' + q[0] + ' ' + q[1] + ') rotate(' + q[2] + ')"><path d="M-6 ' + f(-q[3] * 0.5) + ' h12" stroke="' + SKINS + '" stroke-width="2" stroke-linecap="round"/></g>'; });
  return G(x, y, s, g);
}
// ══ رجل مثنية من الجنب عند الركبة (شورت، ركبة، ساق، قدم) ══
function bentLeg(x, y, s) {
  var leg = '<path d="M-110 -50 L34 -50 L40 78" stroke="CC" stroke-width="WW" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
  var g = leg.replace("CC", INK).replace("WW", "52") + leg.replace("CC", SKINB).replace("WW", "46");
  g += '<path d="M40 82 C40 100 46 106 92 104 C102 104 104 92 94 89 C78 86 64 80 62 70 Z" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>';   // القدم
  g += '<path d="M-120 -80 L-6 -80 L-6 -20 L-120 -20 Z" fill="#4f7aa0" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/><path d="M-120 -80 L-6 -80 L-6 -20 L-120 -20 Z" fill="url(#hatch)"/>';   // الشورت
  g += '<path d="M52 -70 C66 -62 68 -40 56 -30" stroke="' + INK + '" stroke-width="2" fill="none"/>' + E(50, -50, 10, 14, "none", 1.4, ' opacity=".45"');   // صابونة الركبة
  g += '<path d="M26 -20 C30 0 32 30 30 60" stroke="' + SKINS + '" stroke-width="4" fill="none" opacity=".5"/>';
  return G(x, y, s, g);
}
// ══ شبكة شقوق (أرض عطشانة) جوه مستطيل، k بيرسمها ══
function crackNet(x, y, w, h, k, col, sw) {
  if (k <= 0) return ""; var s = "", n = 5, m = 4, P = [];
  for (var i = 0; i <= n; i++) { P[i] = []; for (var j = 0; j <= m; j++) P[i][j] = [x + w * i / n + (i % n ? (hash(i * 7 + j) - 0.5) * w / n * 0.6 : 0), y + h * j / m + (j % m ? (hash(i + j * 11) - 0.5) * h / m * 0.6 : 0)]; }
  var segs = [];
  for (var a = 0; a <= n; a++) for (var b = 0; b <= m; b++) { if (a < n) segs.push([P[a][b], P[a + 1][b]]); if (b < m) segs.push([P[a][b], P[a][b + 1]]); }
  segs.forEach(function (q, i) { var kk = clamp(k * 1.6 - hash(i + 40) * 0.6); if (kk <= 0) return; var mx = (q[0][0] + q[1][0]) / 2 + (hash(i) - 0.5) * 10, my = (q[0][1] + q[1][1]) / 2 + (hash(i + 3) - 0.5) * 10, ex = lerp(q[0][0], q[1][0], kk), ey = lerp(q[0][1], q[1][1], kk); s += '<path d="M' + f(q[0][0]) + ' ' + f(q[0][1]) + ' Q' + f(mx) + ' ' + f(my) + ' ' + f(ex) + ' ' + f(ey) + '" stroke="' + (col || INK) + '" stroke-width="' + (sw || 4) + '" fill="none" stroke-linecap="round"/>'; });
  return s;
}

// ══ الرجل من الجنب: الكعب على الشمال والصوابع لليمين. (x, y) = تحت الكعب من ورا ══
// o: cracks (0..1)، red (الشقوق بتنزف)، dry (قشر أبيض)، shine (فازلين بيلمع)، sock (0..1 الشراب داخل)، wet (نقط ميه)
var FOOT = "M30 -300 C32 -236 46 -186 42 -152 C38 -120 12 -100 2 -72 C-6 -46 -4 -14 12 -4 C26 4 70 4 96 2 C130 -6 190 -12 232 -4 C256 0 272 3 300 3 L352 3 C368 3 380 -4 378 -14 C376 -24 366 -31 348 -31 C324 -33 300 -37 270 -47 C236 -59 196 -77 160 -105 C138 -123 120 -152 116 -192 L112 -300 Z";
// خط حافة الكعب (ورا وتحت) اللي الشقوق بتطلع منه
var HEELRIM = [[34, -150], [18, -118], [4, -86], [-2, -56], [0, -28], [12, -6], [34, 2], [62, 3], [92, 2]];
function footS(x, y, s, o) {
  o = o || {}; var t = o.t || 0, g = "", id = "ft" + (++CLIPN);
  g += '<path d="' + FOOT + '" fill="' + SKINB + '"/>';
  g += '<clipPath id="' + id + '"><path d="' + FOOT + '"/></clipPath><g clip-path="url(#' + id + ')">';
  g += '<path d="M-20 -14 C40 -2 110 -6 160 -18 C200 -24 240 -14 300 -8 L400 -10 L400 20 L-20 20 Z" fill="' + SKINS + '" opacity=".55"/>';   // ضل بطن الرجل
  g += '<path d="M-10 -60 C10 -30 30 -10 70 -6 L40 20 L-20 20 Z" fill="' + SKINS + '" opacity=".35"/>';   // تدوير الكعب
  g += '<path d="M44 -300 C52 -230 62 -180 56 -150" stroke="' + SKINS + '" stroke-width="10" fill="none" opacity=".6"/>';   // وتر أكيليس
  var dry = o.dry || 0, cr = o.cracks || 0;
  if (dry > 0 || cr > 0) g += op(Math.max(dry, cr * 0.8), '<path d="' + smooth(HEELRIM) + '" stroke="#f1e2bf" stroke-width="34" fill="none" stroke-linecap="round"/><path d="' + smooth(HEELRIM) + '" stroke="#e8d3a6" stroke-width="14" fill="none" stroke-linecap="round" opacity=".7"/>');   // جلد ميت أصفر ناشف على الحافة
  if (dry > 0) for (var q = 0; q < 8; q++) { var pt = along(HEELRIM, 0.08 + q * 0.11); g += op(dry, '<path d="M' + f(pt[0] + 4) + ' ' + f(pt[1] - 6) + ' q6 -5 11 1" stroke="#b9a37a" stroke-width="1.6" fill="none"/>'); }
  if (cr > 0) for (var i = 0; i < 9; i++) {   // شقوق رفيعة طالعة من الحافة لجوه
    var kk = clamp(cr * 1.6 - hash(i + 31) * 0.6); if (kk <= 0) continue;
    var a = along(HEELRIM, 0.3 + i * 0.075), b = along(HEELRIM, 0.3 + i * 0.075 + 0.02), nx = b[1] - a[1], ny = -(b[0] - a[0]), nl = Math.hypot(nx, ny) || 1; nx /= nl; ny /= nl;
    var L_ = (14 + hash(i) * 14) * kk, P = [[a[0] - nx * 3, a[1] - ny * 3]];
    for (var j = 1; j <= 3; j++) P.push([a[0] + nx * L_ * j / 3 + (hash(i * 3 + j) - 0.5) * 7, a[1] + ny * L_ * j / 3 + (hash(i * 5 + j) - 0.5) * 7]);
    var d = poly(P); g += '<path d="' + d + '" stroke="#5a3626" stroke-width="' + f(2.4 + 2.2 * kk) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
    if (kk > 0.6) { var m = P[2]; g += '<path d="M' + f(m[0]) + ' ' + f(m[1]) + ' l' + f(nx * 8 + ny * 8) + ' ' + f(ny * 8 - nx * 8) + '" stroke="#6b4632" stroke-width="1.4" fill="none" stroke-linecap="round"/>'; }
    if (o.red) g += '<path d="' + d + '" stroke="' + RED + '" stroke-width="1.2" fill="none" opacity="' + f(o.red) + '"/>';
  }
  if (o.shine) g += op(o.shine, E(60, -40, 90, 50, "#fffbe8", 0, ' opacity=".55"') + '<path d="M20 -70 q30 -20 70 -10" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" opacity="' + f(0.6 + 0.3 * Math.sin(t * 4)) + '"/>');
  if (o.wet) for (var w = 0; w < 6; w++) { var p = (t * 0.5 + hash(w)) % 1; g += op(o.wet * (1 - p), circle(30 + hash(w + 2) * 260, -90 + hash(w + 5) * 70 + p * 30, 5, WATER, false, 1.2)); }
  g += '</g>';
  g += '<path d="' + FOOT + '" fill="none" stroke="' + INK + '" stroke-width="2.8" stroke-linejoin="round"/>';
  g += E(76, -138, 15, 12, "none", 1.6, ' opacity=".45"');   // عضمة الكاحل
  g += '<path d="M120 -186 C130 -150 150 -122 176 -100" stroke="' + INK + '" stroke-width="1.3" fill="none" opacity=".3"/>';   // وش الرجل
  // الصوابع: صباع كبير بضفر، وتلات خطوط للصوابع الصغيرة
  g += '<path d="M318 -33 C320 -20 318 -8 312 2" stroke="' + INK + '" stroke-width="1.6" fill="none" opacity=".55"/><path d="M296 -38 C300 -26 298 -12 292 2" stroke="' + INK + '" stroke-width="1.3" fill="none" opacity=".35"/>';
  g += '<path d="M352 -30 C364 -31 372 -26 374 -18 C366 -16 356 -18 350 -22 Z" fill="#f6dcd0" stroke="' + INK + '" stroke-width="1.5"/>';
  g += '<path d="M342 -2 q10 3 22 0" stroke="' + INK + '" stroke-width="1.2" fill="none" opacity=".4"/>';
  if (o.sock) { var sk = clamp(o.sock), id2 = "sk" + (++CLIPN); g += '<clipPath id="' + id2 + '"><path d="' + FOOT + '" transform="translate(-4 -2) scale(1.03)"/></clipPath><g clip-path="url(#' + id2 + ')"><g transform="translate(' + f(lerp(420, 0, sk)) + ' 0)"><rect x="-20" y="-200" width="420" height="220" fill="#f2f0ea"/><rect x="-20" y="-200" width="420" height="220" fill="url(#hatch)" opacity=".4"/><rect x="-20" y="-200" width="160" height="26" fill="#cfd8de"/>' + line(-20, -174, 140, -174, INK, 2) + '</g></g>' + op(sk > 0.9 ? 1 : 0, '<path d="' + FOOT + '" transform="translate(-4 -2) scale(1.03)" fill="none" stroke="' + INK + '" stroke-width="2.4"/>'); }
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')">' + g + '</g>';
}

// ══ قطاع الكعب: عضمة فوق، وسادة دهون، أدمة فيها غدد عرق، بشرة حية، وطبقة الطوب الميت تحت (السطح بيلمس الأرض عند y=790) ══
var HX0 = 80, HX1 = 560, YB = 790, YC = 712, YL = 690, YD = 590, YF = 370, YT = 250;
// o: t، dry، press (وسادة بتتفرش)، crack (عمق الشرخ 0..1)، blood، water (ميه داخلة)، urea (الطوب بيدوب)، seal (طبقة فازلين)، sweat، ground، glowC (الطبقة الميتة منورة)، thick (مسطرة)
function heelSec(o) {
  o = o || {}; var t = o.t || 0, g = "", id = "hs" + (++CLIPN), pr = clamp(o.press || 0), sx = 1 + 0.16 * pr, sy = 1 - 0.07 * pr;
  var clip = "M" + HX0 + " 262 Q140 242 200 258 T320 256 T440 254 T560 260 L560 " + YB + " L" + HX0 + " " + YB + " Z";
  var inner = "";
  // العضمة
  inner += '<rect x="0" y="200" width="640" height="' + (YF - 200) + '" fill="' + BONE + '"/>';
  for (var i = 0; i < 40; i++) inner += circle(HX0 + hash(i) * 480, 270 + hash(i + 9) * 90, 3 + hash(i + 4) * 5, "#e2d8bf", false, 1);
  inner += line(0, YF, 640, YF, INK, 2.2);
  // وسادة الدهون: فصوص صفرا بينها حواجز
  inner += '<rect x="0" y="' + YF + '" width="640" height="' + (YD - YF) + '" fill="#f7e7b6"/>';
  for (var r = 0; r < 5; r++) for (var c = 0; c < 12; c++) { var cx = HX0 - 10 + c * 44 + (r % 2) * 22, cy = YF + 24 + r * 42; inner += E(cx, cy, 20, 18, FATC, 1.4) + circle(cx - 6, cy - 6, 4, "#fbecb8", false, 0); }
  inner += line(0, YD, 640, YD, INK, 2.2);
  // الأدمة
  inner += '<rect x="0" y="' + YD + '" width="640" height="' + (YL - YD) + '" fill="' + DERM + '"/><rect x="0" y="' + YD + '" width="640" height="' + (YL - YD) + '" fill="url(#hatch)" opacity=".35"/>';
  for (var q = 0; q < 10; q++) { var qx = HX0 + 20 + q * 50; inner += '<path d="M' + qx + ' ' + (YL + 2) + ' q8 -24 16 0" stroke="' + RED + '" stroke-width="2.4" fill="none"/>'; }   // شعيرات دموية
  [170, 330, 480].forEach(function (gx, k) {   // غدد العرق: كلكيعة وماسورة لحد السطح
    inner += '<path d="M' + gx + ' 630 c-14 -10 -14 14 0 4 c14 -10 14 14 0 4 c-14 -10 -14 14 0 4 c14 -10 14 14 0 4" stroke="' + WATERD + '" stroke-width="3" fill="none"/>';
    inner += '<path d="M' + gx + ' 646 C' + (gx + 8) + ' 680 ' + (gx - 8) + ' 720 ' + gx + ' ' + YB + '" stroke="' + WATERD + '" stroke-width="2" fill="none" stroke-dasharray="4 3"/>';
    if (o.sweat) { var p = (t * 0.5 + k / 3) % 1; inner += op(o.sweat, circle(gx + Math.sin(p * 6) * 4, lerp(646, YB, p), 4.5, WATER, false, 1)); }
  });
  // بشرة حية
  inner += '<rect x="0" y="' + YL + '" width="640" height="' + (YC - YL) + '" fill="' + LIVE + '"/>' + line(0, YL, 640, YL, INK, 1.6) + line(0, YC, 640, YC, INK, 1.8);
  // الطبقة الميتة: طوب
  var dry = clamp(o.dry || 0), wt = clamp(o.water || 0), ur = clamp(o.urea || 0), rows = 5, rh = (YB - YC) / rows;
  for (var rr = 0; rr < rows; rr++) {
    var yy = YC + rr * rh, off = (rr % 2) * 22, outer = rr >= 3, fade = outer ? 1 - ur * (rr === 4 ? 1 : 0.6) : 1;
    var col = wt > 0 ? "#dfd3b8" : (dry > 0.5 ? BRICKDRY : BRICK);
    for (var bx = -40; bx < 640; bx += 44) { var bb = R(bx + off, yy, 44, rh, col, 1.3, 2); inner += fade < 1 ? op(fade, bb) : bb; }
  }
  if (o.glowC) inner += op(o.glowC * (0.35 + 0.15 * Math.sin(t * 5)), '<rect x="0" y="' + YC + '" width="640" height="' + (YB - YC) + '" fill="' + ORANGE + '"/>');
  if (dry > 0) for (var fl = 0; fl < 9; fl++) { var fx = HX0 + 20 + fl * 52; inner += op(dry, '<path d="M' + fx + ' ' + (YB - 4) + ' l10 -10 l12 6" stroke="#b9a882" stroke-width="2" fill="none"/>'); }
  // ميه داخلة من تحت لجوه الطوب
  if (wt > 0) for (var wd = 0; wd < 16; wd++) { var pw = (t * 0.45 + hash(wd)) % 1, wy = lerp(YB + 50, YC + 8, pw * (o.seal ? 1 : 1)); inner += op(wt * Math.sin(pw * Math.PI), dropS(HX0 + 15 + hash(wd + 3) * 450, wy, 0.32, WATER)); }
  if (ur > 0) for (var ud = 0; ud < 12; ud++) { var pu = (t * 0.6 + hash(ud + 20)) % 1; inner += op(ur * (1 - pu), circle(HX0 + hash(ud + 7) * 470, YB - 10 + pu * 40, 3, "#d8c9a6", false, 0.8)); }
  // الشرخ
  var cr = clamp(o.crack || 0);
  if (cr > 0) {
    var D = 190 * cr, W = 56 * cr, cxx = 320, d = "M" + f(cxx - W / 2) + " " + YB + " L" + f(cxx - 8 * cr) + " " + f(YB - D * 0.45) + " L" + f(cxx - 2) + " " + f(YB - D * 0.8) + " L" + cxx + " " + f(YB - D) + " L" + f(cxx + 4) + " " + f(YB - D * 0.72) + " L" + f(cxx + 9 * cr) + " " + f(YB - D * 0.4) + " L" + f(cxx + W / 2) + " " + YB + " Z";
    inner += '<path d="' + d + '" fill="' + (o.ground ? FLOORT : PAPER) + '" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>';
    if (o.blood) { inner += op(o.blood, '<path d="M' + f(cxx - 4) + ' ' + f(YB - D * 0.85) + ' L' + cxx + ' ' + f(YB - D) + ' L' + f(cxx + 4) + ' ' + f(YB - D * 0.75) + ' L' + f(cxx + 8) + ' ' + f(YB - D * 0.45) + ' L' + f(cxx - 8) + ' ' + f(YB - D * 0.45) + ' Z" fill="' + RED + '"/>'); var pb = (t * 0.7) % 1; inner += op(o.blood * (1 - pb), dropS(cxx, YB - D * 0.4 + pb * 90, 0.4, RED)); }
    [[-60, 0.6], [70, 0.5], [-150, 0.4], [150, 0.45]].forEach(function (q, k) { var dd = (YB - YC) * q[1] * clamp(cr * 1.4 - 0.2 * k); if (dd > 0) inner += '<path d="M' + (cxx + q[0]) + ' ' + YB + ' l-4 ' + f(-dd * 0.5) + ' l3 ' + f(-dd * 0.5) + '" stroke="' + INK + '" stroke-width="2.2" fill="none"/>'; });
  }
  g += '<clipPath id="' + id + '"><path d="' + clip + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g><path d="' + clip + '" fill="none" stroke="' + INK + '" stroke-width="3"/>';
  // فازلين: طبقة بتلمع على السطح
  if (o.seal) g += op(o.seal, R(HX0 - 6, YB, HX1 - HX0 + 12, 18, VAS, 2.4, 8) + '<path d="M120 ' + (YB + 6) + ' H' + f(220 + 200 * (0.5 + 0.5 * Math.sin(t * 2))) + '" stroke="#fff" stroke-width="4" stroke-linecap="round"/>');
  var out = '<g transform="translate(320 ' + YB + ') scale(' + f(sx) + ' ' + f(sy) + ') translate(-320 -' + YB + ')">' + g + '</g>';
  if (o.ground) out = R(-600, YB + (o.seal ? 18 : 0), 1840, 600, FLOORT, 0) + '<rect x="-600" y="' + (YB + (o.seal ? 18 : 0)) + '" width="1840" height="600" fill="url(#hatch)" opacity=".5"/>' + line(-600, YB + (o.seal ? 18 : 0), 1240, YB + (o.seal ? 18 : 0), INK, 3) + out;
  return out;
}
function secLabels(u, a) {   // أسماء الطبقات على اليمين
  a = a || 0; return label(500, 310, 600, 210, "عضم", GREY, ease((u - a) / 0.5), 24) + label(520, 480, 610, 470, "دهون", OLIVE, ease((u - a - 0.3) / 0.5), 24) + label(520, 640, 610, 640, "أدمة", ORANGE, ease((u - a - 0.6) / 0.5), 24);
}
function ruler(x, y0, y1, k, text) { k = clamp(k); if (k <= 0) return ""; var ym = lerp(y1, y0, k); return line(x, y1, x, ym, INK, 3) + line(x - 10, y1, x + 10, y1, INK, 3) + (k > 0.95 ? line(x - 10, y0, x + 10, y0, INK, 3) : "") + (text ? T(text, x - 16, (y0 + y1) / 2 + 8, 22, ORANGE, 900, "end") : ""); }

// ══ جلد الدراع: بشرة رفيعة وشعرة وغدة دهنية بتطلع زيت ══
function armSkin(x, y, s, t, k) {
  var g = R(-150, -90, 300, 200, DERM, 2.6, 6) + R(-150, -90, 300, 16, LIVE, 2, 0) + R(-150, -90, 300, 6, BRICK, 1.4, 0);
  g += '<path d="M10 120 L10 -40 Q10 -70 24 -130" stroke="' + INK + '" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M10 120 L10 -40 Q10 -70 24 -130" stroke="#5a4030" stroke-width="2.6" fill="none"/>';
  g += E(10, 30, 16, 60, "none", 2) + E(48, -10, 30, 22, FATC, 2.4) + T("غدة دهنية", 100, -46, 18, INK, 800);
  for (var i = 0; i < 5; i++) { var p = (t * 0.5 + i / 5) % 1; g += op(k * (1 - p * 0.5), circle(lerp(30, 14, p), lerp(-14, -100, p), 5, "#f2c14e", false, 1.2)); }
  g += op(k * (0.5 + 0.3 * Math.sin(t * 4)), E(0, -92, 110, 8, "#f2c14e", 0, ' opacity=".7"'));
  return G(x, y, s, g);
}
// ══ أدوات ══
function slipper(x, y, s) { return G(x, y, s, shape("M-10 -6 C-14 -18 0 -22 40 -20 L330 -16 C360 -14 370 0 350 8 L0 10 C-10 10 -12 2 -10 -6 Z", "#5d9a8a", true, 2.4) + '<path d="M230 -18 C240 -70 290 -72 310 -16" stroke="' + INK + '" stroke-width="16" fill="none"/><path d="M230 -18 C240 -70 290 -72 310 -16" stroke="#e08a3c" stroke-width="11" fill="none"/>'); }
function scaleW(x, y, s, k, t) { var a = lerp(-60, 40, clamp(k)) + Math.sin(t * 6) * 3 * clamp(k); return G(x, y, s, R(-90, -30, 180, 60, "#e9e6de", 2.6, 16) + circle(0, -4, 22, "#fff", false, 2) + line(0, -4, Math.cos((a - 90) * Math.PI / 180) * 18, -4 + Math.sin((a - 90) * Math.PI / 180) * 18, RED, 3)); }
function showerH(x, y, s, t, k) {
  var g = '<path d="M-200 -120 L-40 -120 Q0 -120 0 -80 L0 -60" stroke="' + INK + '" stroke-width="12" fill="none"/><path d="M-200 -120 L-40 -120 Q0 -120 0 -80 L0 -60" stroke="' + STEEL + '" stroke-width="7" fill="none"/>' + shape("M-50 -60 L50 -60 L36 -36 L-36 -36 Z", STEEL, false, 2.4);
  for (var i = 0; i < 9; i++) { var xx = -32 + i * 8, p = (t * 1.6 + hash(i)) % 1; g += line(xx, -34 + p * 180, xx * 1.4, -34 + p * 180 + 26, WATERD, 3); }
  for (var j = 0; j < 4; j++) { var q = (t * 0.35 + j / 4) % 1; g += op(k * (1 - q), '<path d="M' + f(-80 + j * 50) + ' ' + f(-60 - q * 120) + ' q-14 -20 0 -40 q14 -20 0 -40" stroke="#bbb" stroke-width="5" fill="none" stroke-linecap="round"/>'); }
  return G(x, y, s, g);
}
function gluco(x, y, s, t, k) { var b = 0.6 + 0.4 * Math.sin(t * 5); return G(x, y, s, R(-60, -100, 120, 200, "#5b6b78", 2.8, 22) + R(-44, -82, 88, 70, "#cfe6d0", 2, 6) + op(b, T("٢٠٠", 0, -32, 34, INK, 900)) + T("mg/dL", 0, -16, 12, INK, 700) + circle(0, 40, 18, "#8a99a5", false, 2) + R(-8, 100, 16, 50, "#f4efe0", 2, 2)); }
function thyroid(x, y, s, t, k) { var g = R(-40, -140, 80, 280, SKINB, 0, 30) + '<path d="M-4 -140 L-4 140 M4 -140 L4 140" stroke="#e8b9a3" stroke-width="10"/>'; g += shape("M0 10 C-20 -6 -30 -60 -58 -64 C-90 -66 -96 0 -70 40 C-50 66 -20 50 0 30 C20 50 50 66 70 40 C96 0 90 -66 58 -64 C30 -60 20 -6 0 10 Z", "#d77a73", true, 2.6); return G(x, y, s, g) + zzz(x + 70 * s, y - 70 * s, t, k, BLUE); }
function basin(x, y, s, t, inner) {
  var g = inner || "";
  g += '<path d="M-260 -150 L260 -150 L230 40 Q226 60 206 60 L-206 60 Q-226 60 -230 40 Z" fill="' + WATER + '" opacity=".25" stroke="' + INK + '" stroke-width="3"/>';
  var wv = "M-255 -120"; for (var xx = -255; xx <= 255; xx += 15) wv += " L" + xx + " " + f(-120 + Math.sin(xx / 25 + t * 3) * 4); g += '<path d="' + wv + '" stroke="' + WATERD + '" stroke-width="3" fill="none"/>';
  g += R(-270, -162, 540, 16, "#c96f4a", 2.6, 8);
  for (var j = 0; j < 4; j++) { var q = (t * 0.35 + j / 4) % 1; g += op(1 - q, '<path d="M' + f(-150 + j * 100) + ' ' + f(-170 - q * 110) + ' q-14 -20 0 -40 q14 -20 0 -40" stroke="#c4b9a6" stroke-width="5" fill="none" stroke-linecap="round"/>'); }
  return G(x, y, s, g);
}
function pumice(x, y, s) { var g = shape("M-60 -20 C-56 -44 40 -48 60 -22 C70 0 50 26 0 26 C-50 26 -66 4 -60 -20 Z", "#a9a49a", false, 2.6); for (var i = 0; i < 14; i++) g += circle(-46 + hash(i) * 92, -26 + hash(i + 5) * 44, 2.5 + hash(i + 9) * 3, "#7d786f", false, 0); return G(x, y, s, g); }
function razor(x, y, s, rot) { var g = R(-80, -36, 160, 72, "#d4d7da", 2.6, 6) + '<rect x="-80" y="-36" width="160" height="72" rx="6" fill="url(#hatch)" opacity=".5"/>' + line(-74, -30, 74, -30, "#fff", 3) + line(-74, 30, 74, 30, "#fff", 3) + R(-46, -7, 92, 14, PAPER, 2, 7) + circle(-58, 0, 9, PAPER, false, 2) + circle(58, 0, 9, PAPER, false, 2); return G(x, y, s, g, rot); }
function scissors(x, y, s, rot) { return G(x, y, s, '<path d="M-6 0 L-30 -150 M6 0 L30 -150" stroke="' + INK + '" stroke-width="13" stroke-linecap="round"/><path d="M-6 0 L-30 -150 M6 0 L30 -150" stroke="' + STEEL + '" stroke-width="8" stroke-linecap="round"/>' + circle(-26, 40, 26, "none", false, 0) + '<circle cx="-26" cy="40" r="24" fill="none" stroke="' + INK + '" stroke-width="12"/><circle cx="-26" cy="40" r="24" fill="none" stroke="' + ORANGE + '" stroke-width="7"/><circle cx="26" cy="40" r="24" fill="none" stroke="' + INK + '" stroke-width="12"/><circle cx="26" cy="40" r="24" fill="none" stroke="' + ORANGE + '" stroke-width="7"/>' + circle(0, 2, 6, INK, false, 0), rot); }
function creamTube(x, y, s, t, k, text) { var sq = clamp(k); return G(x, y, s, shape("M-50 -120 L50 -120 L60 160 L-60 160 Z", "#f6f3ea", true, 2.8) + R(-62, 154, 124, 18, "#4f7aa0", 2.4, 3) + R(-22, -160, 44, 40, "#4f7aa0", 2.4, 6) + T(text || "UREA", 0, 40, 28, BLUE, 900) + T("٢٠٪", 0, 84, 30, ORANGE, 900) + (sq > 0 ? E(0, -172 - sq * 24, 16, 10 + sq * 16, "#fffdf6", 2) : "")); }
function towel(x, y, s, t) { var w = Math.sin(t * 3) * 6; return G(x, y, s, shape("M-120 -60 L120 -60 L" + f(126 + w) + " 60 L" + f(-114 + w) + " 60 Z", "#f6f3ea", false, 2.6) + R(-120, -40, 246, 14, "#6f9f94", 0) + R(-120, 34, 246, 14, "#6f9f94", 0)); }
function jar(x, y, s, t, text) { return G(x, y, s, R(-70, -60, 140, 120, "#f4efd9", 2.8, 18) + R(-76, -84, 152, 34, "#4f7aa0", 2.6, 6) + R(-70, -20, 140, 46, "#fff", 2, 0) + T(text || "فازلين", 0, 12, 26, BLUE, 900) + '<path d="M-50 -40 v70" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".7"/>'); }
function moonWin(x, y, t) { return R(x - 90, y - 110, 180, 220, "#26324a", 3, 6) + circle(x + 30, y - 40, 30, "#f4e7b0", false, 2) + circle(x + 44, y - 50, 26, "#26324a", false, 0) + star(x - 40, y + 10, 6 + Math.sin(t * 4), "#f4e7b0") + star(x + 20, y + 60, 5, "#f4e7b0") + line(x, y - 110, x, y + 110, INK, 3) + line(x - 90, y, x + 90, y, INK, 3); }
function derrick(x, y, s, t) {
  var g = '<path d="M-90 0 L-20 -420 L20 -420 L90 0" stroke="' + INK + '" stroke-width="12" fill="none"/><path d="M-90 0 L-20 -420 L20 -420 L90 0" stroke="' + WOOD + '" stroke-width="7" fill="none"/>';
  for (var i = 1; i < 6; i++) { var yy = -i * 70, w = lerp(90, 20, i / 6); g += line(-w, yy, w, yy, INK, 6) + line(-w, yy, w, yy, WOOD, 3) + line(-w, yy, lerp(90, 20, (i - 1) / 6), yy + 70, INK, 3); }
  g += R(-30, -460, 60, 40, "#b98a5a", 2.4) + R(-140, -60, 80, 60, "#b98a5a", 2.4, 4) + line(0, -420, 0, -60 + 30 * Math.sin(t * 3), INK, 3);
  return G(x, y, s, g);
}
function pipeW(x, y, s, t, k) { var g = R(-260, -26, 520, 52, "#7c7468", 3, 10) + '<rect x="-260" y="-26" width="520" height="52" fill="url(#hatch)"/>'; for (var i = 0; i < 6; i++) { var bx = -200 + i * 80; g += shape("M" + (bx - 26) + " -24 C" + (bx - 24) + " -46 " + (bx + 24) + " -46 " + (bx + 26) + " -24 L" + (bx + 18) + " " + f(20 + 10 * Math.sin(t * 2 + i)) + " C" + (bx + 10) + " " + f(40 + 10 * Math.sin(t * 2 + i)) + " " + (bx - 10) + " " + f(40 + 10 * Math.sin(t * 2 + i)) + " " + (bx - 18) + " 20 Z", WAX, false, 2.2); } return G(x, y, s, g); }
function spoon(x, y, s, rot) { return G(x, y, s, line(0, 0, 0, 160, INK, 12) + line(0, 0, 0, 160, STEEL, 7) + E(0, -20, 30, 42, STEEL, 2.6) + E(0, -24, 20, 26, VAS, 1.6), rot); }
function doctorF(x, y, s, t) { return person(x, y, s, lerpPose(POSE.STAND, POSE.STAND, 0), { who: "fikri", coat: 1, flip: 1 }); }
function oldMan(x, y, s, P, o) { var h = HAIRC; HAIRC = "#c9c5bc"; var r = person(x, y, s, P, o); HAIRC = h; return r; }


// ══ الرجل مفتوحة من الكعب: طبقات الجلد ماشية مع بطن الرجل، وجوه الكعب دهون وعضمة ══
// o: t، glow (الطبقة الميتة منورة)، dry، sweat، noOil (دايرة مكان الغدة الدهنية)، press (الوسادة بتتفرش)، cracks، ground
var SOLE = [[40, -160], [26, -128], [10, -96], [0, -64], [-2, -34], [8, -10], [30, 1], [62, 3], [96, 2], [130, -5], [190, -11], [232, -4], [270, 2], [300, 3], [350, 3]];
var CUTW = "M-30 -172 L172 -172 L218 30 L-30 30 Z";
function solePt(fr, off) { var a = along(SOLE, fr), b = along(SOLE, Math.min(1, fr + 0.01)), nx = b[1] - a[1], ny = -(b[0] - a[0]), nl = Math.hypot(nx, ny) || 1; return [a[0] + nx / nl * off, a[1] + ny / nl * off]; }
var CALC = "M30 -150 C64 -162 116 -132 150 -102 C162 -90 152 -74 130 -74 C104 -74 86 -64 68 -54 C48 -44 26 -48 18 -68 C10 -92 14 -136 30 -150 Z";
var FATP = "M10 -76 C18 -48 44 -42 68 -54 C86 -64 110 -74 140 -72 L190 -60 L190 20 L-20 20 Z";
function heelFoot(x, y, s, o) {
  o = o || {}; var t = o.t || 0, pr = clamp(o.press || 0), dry = clamp(o.dry || 0), id = "hf" + (++CLIPN), id2 = "hw" + (++CLIPN), id3 = "fp" + (++CLIPN);
  var C = 8, Lv = 2, Dm = 8, sd = smooth(SOLE), inner = "";
  inner += '<rect x="-60" y="-320" width="340" height="360" fill="#f0bfa8"/><rect x="-60" y="-320" width="340" height="360" fill="url(#hatch)" opacity=".3"/>';
  // وسادة الدهون: فصوص صفرا، بتتفرش للجناب مع الضغط
  var fat = '<path d="' + FATP + '" fill="#f7e3a6"/>';
  for (var r = 0; r < 4; r++) for (var c = 0; c < 9; c++) fat += E(-4 + c * 20 + (r % 2) * 10, -66 + r * 17, 9.5, 8, FATC, 1);
  inner += '<clipPath id="' + id3 + '"><path d="' + FATP + '"/></clipPath><g transform="translate(60 0) scale(' + f(1 + 0.22 * pr) + ' ' + f(1 - 0.12 * pr) + ') translate(-60 0)"><g clip-path="url(#' + id3 + ')">' + fat + '</g></g>';
  inner += G(0, 7 * pr, 1, shape(CALC, BONE, false, 2.4) + '<path d="M40 -120 C70 -126 104 -110 126 -96 M34 -96 C60 -100 88 -90 104 -80" stroke="#d9cfb3" stroke-width="3" fill="none"/>');
  // طبقات الجلد على بطن الرجل
  var cc = dry > 0.5 ? BRICKDRY : BRICK;
  inner += '<path d="' + sd + '" stroke="' + INK + '" stroke-width="' + (2 * (C + Lv + Dm) + 2) + '" fill="none"/><path d="' + sd + '" stroke="' + DERM + '" stroke-width="' + (2 * (C + Lv + Dm)) + '" fill="none"/>';
  inner += '<path d="' + sd + '" stroke="' + LIVE + '" stroke-width="' + (2 * (C + Lv)) + '" fill="none"/>';
  inner += '<pattern id="brk' + id + '" width="8" height="4" patternUnits="userSpaceOnUse"><rect width="8" height="4" fill="' + cc + '"/><path d="M0 0 H8 M0 2 H8 M0 0 V2 M4 2 V4" stroke="' + INK + '" stroke-width=".5" opacity=".55"/></pattern>';
  inner += '<path d="' + sd + '" stroke="' + INK + '" stroke-width="' + (2 * C + 1.2) + '" fill="none"/><path d="' + sd + '" stroke="url(#brk' + id + ')" stroke-width="' + (2 * C) + '" fill="none"/>';
  if (o.glow) inner += op(o.glow * (0.4 + 0.2 * Math.sin(t * 5)), '<path d="' + sd + '" stroke="' + ORANGE + '" stroke-width="' + (2 * C) + '" fill="none"/>');
  if (o.urea) inner += op(o.urea * 0.85, '<path d="' + sd + '" stroke="#efd2b8" stroke-width="' + (2 * C) + '" fill="none"/>');   // الطبقة الميتة بقت طرية
  if (o.water) for (var wd = 0; wd < 10; wd++) { var pw = (t * 0.5 + hash(wd + 50)) % 1, fr = 0.22 + hash(wd + 60) * 0.5, q = solePt(fr, lerp(-14, C * 0.8, pw)); inner += op(o.water * Math.sin(pw * Math.PI), circle(q[0], q[1], 2.6, WATER, false, 0.8)); }
  [0.3, 0.42, 0.54].forEach(function (fr, k) { var g0 = solePt(fr, C + Lv + Dm * 0.6); inner += '<path d="M' + f(g0[0] - 4) + ' ' + f(g0[1]) + ' c2 -5 6 5 8 0" stroke="' + WATERD + '" stroke-width="1.8" fill="none"/>'; if (o.sweat) { var pp = (t * 0.6 + k / 3) % 1, g1 = solePt(fr, (C + Lv + Dm * 0.6) * (1 - pp)); inner += op(o.sweat, circle(g1[0], g1[1], 2.4, WATER, false, 0.8)); } });
  if (o.noOil) { var gp = solePt(0.36, C + Lv + Dm * 0.5); inner += op(o.noOil, '<circle cx="' + f(gp[0]) + '" cy="' + f(gp[1]) + '" r="9" fill="none" stroke="' + INK + '" stroke-width="1.4" stroke-dasharray="3 3"/>'); }
  // الشرخ: شق على شكل V من بطن الكعب لجوه
  var cr = clamp(o.crack || 0);
  if (cr > 0) { var fr0 = 0.4, w = 0.018 * cr, A = solePt(fr0 - w, -2), B = solePt(fr0 + w, -2), M1 = solePt(fr0 - w * 0.3, 10 * cr), M2 = solePt(fr0 + w * 0.2, 12 * cr), TIP = solePt(fr0, (C + Lv + Dm * 0.8) * cr);
    inner += '<path d="M' + f(A[0]) + ' ' + f(A[1]) + ' L' + f(M1[0]) + ' ' + f(M1[1]) + ' L' + f(TIP[0]) + ' ' + f(TIP[1]) + ' L' + f(M2[0]) + ' ' + f(M2[1]) + ' L' + f(B[0]) + ' ' + f(B[1]) + ' Z" fill="' + (o.ground ? FLOORT : PAPER) + '" stroke="' + INK + '" stroke-width="1.8" stroke-linejoin="round"/>';
    if (o.blood) inner += op(o.blood, '<path d="M' + f(M1[0]) + ' ' + f(M1[1]) + ' L' + f(TIP[0]) + ' ' + f(TIP[1]) + ' L' + f(M2[0]) + ' ' + f(M2[1]) + ' Z" fill="' + RED + '"/>'); }
  var g = footS(0, 0, 1, { t: t, dry: dry, cracks: o.cracks || 0 });
  g += '<clipPath id="' + id + '"><path d="' + FOOT + '"/></clipPath><clipPath id="' + id2 + '"><path d="' + CUTW + '"/></clipPath>';
  g += '<g clip-path="url(#' + id + ')"><g clip-path="url(#' + id2 + ')">' + inner + '</g><path d="M-30 -172 L172 -172 L218 30" stroke="' + INK + '" stroke-width="1.8" stroke-dasharray="6 4" fill="none"/></g>';
  g += '<path d="' + FOOT + '" fill="none" stroke="' + INK + '" stroke-width="2.8"/>';
  if (o.water) for (var wo = 0; wo < 8; wo++) { var pq = (t * 0.5 + hash(wo + 70)) % 1, fo = 0.24 + hash(wo + 80) * 0.45, qo = solePt(fo, lerp(-30, -4, pq)); g += op(o.water * (1 - pq) * 0.9, dropS(qo[0], qo[1], 0.12, WATER)); }
  if (o.urea) for (var uf = 0; uf < 8; uf++) { var pu = (t * 0.6 + hash(uf + 90)) % 1, fu = 0.25 + hash(uf + 95) * 0.45, qu = solePt(fu, -2 - pu * 26); g += op(o.urea * (1 - pu), R(qu[0] - 2.5, qu[1] - 1.5, 5, 3, BRICK, 0.6, 1)); }
  var out = '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')">' + g + '</g>';
  if (o.ground) out = R(-600, y + 3 * s, 1840, 600, FLOORT, 0) + '<rect x="-600" y="' + f(y + 3 * s) + '" width="1840" height="600" fill="url(#hatch)" opacity=".5"/>' + line(-600, y + 3 * s, 1240, y + 3 * s, INK, 3) + out;
  return out;
}
function hp(x, y, s, lx, ly) { return [x + lx * s, y + ly * s]; }   // نقطة جوه الرجل الكبيرة

// ══ رجل حافية في شبشب مفتوح من ورا (بدل الجزمة في person) ══
function slipperR(p, a) {
  var g = R(-10, 5, 40, 3.4, "#5d9a8a", 1.2, 1.5) + '<path d="M-6 -5 C2 -8 10 -6 16 -3 C24 -2 29 1 28 5 L-7 5 C-9 1 -8 -3 -6 -5 Z" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="1.4" stroke-linejoin="round"/>';
  g += '<path d="M10 5 C11 -6 22 -6 24 5" stroke="' + INK + '" stroke-width="4.6" fill="none"/><path d="M10 5 C11 -6 22 -6 24 5" stroke="#e08a3c" stroke-width="3" fill="none"/>';
  return G(p[0], p[1], 1, g, a);
}
function inSlippers(fn) { var old = shoeR; shoeR = slipperR; var r = fn(); shoeR = old; return r; }
// ══ راجل وزنه زيادة من الجنب (وشه لليمين)، رجليه تخان زي جسمه. (x, y) = تحت رجليه ══
var PANTF = "#4a4f5a", PANTFD = "#3a3e48", SHIRTF = "#c0703f", SHIRTFD = "#a35c31";
function fatMan(x, y, s, t, o) {
  o = o || {}; var b = Math.sin(t * 2) * 1.5, g = "";
  var leg = function (x0, col) { return '<path d="M' + x0 + ' -170 L' + (x0 + 2) + ' -14" stroke="' + INK + '" stroke-width="54" stroke-linecap="round"/><path d="M' + x0 + ' -170 L' + (x0 + 2) + ' -14" stroke="' + col + '" stroke-width="48" stroke-linecap="round"/>'; };
  g += leg(-6, PANTFD) + E(14, -6, 34, 12, "#2a2622", 2) + leg(12, PANTF) + E(34, -4, 36, 13, "#2a2622", 2);
  var body = "";
  body += shape("M-44 -150 C-60 -210 -52 -280 -14 -300 L32 -300 C62 -286 72 -258 78 -222 C100 -184 98 -140 64 -122 C30 -106 -24 -110 -42 -130 Z", SHIRTF, true, 2.6);   // جسم وكرش
  body += '<path d="M60 -128 C40 -116 0 -116 -30 -126" stroke="' + SHIRTFD + '" stroke-width="3" fill="none"/>' + R(-42, -150, 104, 14, "#2a2622", 1.6, 4);
  body += '<path d="M6 -288 C2 -240 8 -200 22 -170" stroke="' + INK + '" stroke-width="34" fill="none" stroke-linecap="round"/><path d="M6 -288 C2 -240 8 -200 22 -170" stroke="' + SHIRTFD + '" stroke-width="28" fill="none" stroke-linecap="round"/>' + circle(24, -164, 14, SKINB, false, 2);   // الدراع
  body += R(-12, -320, 34, 26, SKINB, 2, 8);   // رقبة قصيرة
  body += circle(6, -352, 40, SKINB, false, 2.6) + '<path d="M18 -318 C30 -312 44 -318 44 -330" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2"/>';   // راس ودقن مزدوجة
  body += '<path d="M-32 -362 C-36 -400 20 -408 44 -376 C30 -384 10 -386 0 -378 C-10 -372 -20 -360 -32 -362 Z" fill="' + HAIRC + '" stroke="' + INK + '" stroke-width="1.8"/>';
  body += circle(-12, -350, 9, SKINB, false, 1.6) + circle(26, -358, 4, INK, false, 0) + line(18, -372, 34, -370, INK, 3) + '<path d="M44 -352 q8 6 0 12" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2"/>' + line(28, -332, 40, -334, INK, 2.4);
  body += op(0.8, dropS(36, -380 + ((t * 0.6) % 1) * 30, 0.22, WATER));   // عرق
  g += '<g transform="translate(0 ' + f(b) + ')">' + body + '</g>';
  return G(x, y, s, g);
}
// ══════════════ المشاهد ══════════════
var FX = 150, FY = 880, FS = 1.25;   // مكان الرجل الكبيرة
// 0: كعب متشقق زي الأرض العطشانة
shot(0, camMove([320, 600, 1.0], [320, 580, 1.08]), function (u, d, t) {
  var s = paper() + card(70, 170, 500, 300, "#e5c896") + '<rect x="70" y="170" width="500" height="300" fill="url(#hatch)" opacity=".4"/>' + crackNet(70, 170, 500, 300, ease((u - 0.2) / 1.6), "#6b4a2a", 5) + sunS(520, 200, 30, t);
  s += footS(110, 900, 1.15, { t: t, cracks: ease((u - 0.8) / 1.4), dry: 0.8 }) + ring(150, 860, 85, t, ease((u - 1.6) / 0.6));
  return s;
});
// 1: ليه الكعب بالذات مش الإيد ولا الركبة
shot(1, camMove([320, 580, 1.0], [320, 570, 1.04]), function (u, d, t) {
  var s = paper();
  s += pbub(160, 330, (u - 0.1) / 0.4, card(-100, -120, 200, 240, "#f8f2e4") + palmHand(0, 0, 1.05)) + pbub(160, 480, (u - 0.4) / 0.4, tag("الإيد", 0, 0, 1, OLIVE, 24));
  s += pbub(480, 330, (u - 0.7) / 0.4, card(-100, -120, 200, 240, "#f8f2e4") + bentLeg(22, 0, 0.78)) + pbub(480, 480, (u - 1.0) / 0.4, tag("الركبة", 0, 0, 1, OLIVE, 24));
  s += footS(120, 930, 1.0, { t: t, cracks: 0.9, dry: 0.7 }) + ring(160, 895, 75, t, ease((u - 1.4) / 0.6)) + qMark(520, 720, (u - 1.8) / 0.4, t, 0.8);
  return s;
});
// 2: أتخن طبقة خارجية في الجسم: الرجل مفتوحة من الكعب
var BX = 40, BY = 900, BS = 1.6;
shot(2, camMove([320, 640, 1.0], [300, 680, 1.08]), function (u, d, t) {
  var s = paper() + heelFoot(BX, BY, BS, { t: t, glow: ease((u - 1.4) / 0.5) }), b = hp(BX, BY, BS, 80, -110), fa = hp(BX, BY, BS, 70, -40), sk = hp(BX, BY, BS, 96, -4);
  s += label(b[0], b[1], 340, 470, "عضمة الكعب", GREY, ease((u - 0.5) / 0.5), 26) + label(fa[0], fa[1], 340, 560, "دهون", OLIVE, ease((u - 0.8) / 0.5), 26) + label(sk[0], sk[1], 300, 1000, "أتخن طبقة جلد", ORANGE, ease((u - 1.4) / 0.6), 30);
  return s;
});
// 3: خلايا ميتة متراصة زي الطوب (الكاميرا بتقرب على بطن الكعب)
shot(3, camMove([300, 700, 1.0], [160, 840, 2.2]), function (u, d, t) {
  var s = paper() + heelFoot(BX, BY, BS, { t: t, glow: 0.4 + 0.4 * Math.sin(t * 2) }), p = hp(BX, BY, BS, 62, -6);
  s += label(p[0], p[1], 50, 990, "خلايا ميتة", OLIVE, ease((u - 1.4) / 0.5), 16) + pbub(240, 1040, (u - 2.0) / 0.4, G(0, 0, 0.5, card(-80, -40, 160, 80, "#f8f2e4") + R(-60, -24, 40, 18, BRICK, 1.6, 2) + R(-16, -24, 40, 18, BRICK, 1.6, 2) + R(-38, -2, 40, 18, BRICK, 1.6, 2) + R(6, -2, 40, 18, BRICK, 1.6, 2)) + T("زي الطوب", 0, 46, 14, ORANGE, 900));
  return s;
});
// 4: الدراع فيه غدة دهنية، بطن الرجل مفيهاش
shot(4, camMove([320, 600, 1.0], [320, 600, 1.05]), function (u, d, t) {
  var s = paper() + pbub(320, 330, (u - 0.1) / 0.4, armSkin(0, 0, 1.2, t, 1)) + tag("جلد الدراع", 320, 170, (u - 0.3) / 0.4, BLUE, 26);
  var X4 = 60, Y4 = 980, S4 = 1.3, g = hp(X4, Y4, S4, solePt(0.4, 21)[0], solePt(0.4, 21)[1]);
  s += heelFoot(X4, Y4, S4, { t: t, noOil: ease((u - 1.8) / 0.4) }) + tag("بطن الرجل", 450, 640, (u - 1.2) / 0.4, ORANGE, 26);
  s += crossMark(g[0], g[1], 0.8, (u - 2.2) / 0.4) + nb("صفر غدد دهنية", 430, 760, (u - 2.6) / 0.4, 22);
  return s;
});
// 5: مفيش زيت طبيعي يرطّبه (العرق بس)
shot(5, camMove([300, 700, 1.0], [260, 760, 1.15]), function (u, d, t) {
  var s = paper() + heelFoot(BX, BY, BS, { t: t, sweat: 1 }), p = (u * 0.6) % 1, h = hp(BX, BY, BS, 30, 8);
  s += op(1 - p, dropS(h[0] + 30, lerp(420, h[1] - 30, p), 0.8, "#f2c14e")) + crossMark(h[0] + 30, 450, 0.8, (u - 1.2) / 0.4) + tag("مفيش زيت", 420, 470, (u - 1.0) / 0.4, ORANGE, 28);
  var gl = hp(BX, BY, BS, solePt(0.45, 23)[0], solePt(0.45, 23)[1]); s += label(gl[0], gl[1], 300, 1010, "غدد عرق بس", BLUE, ease((u - 1.6) / 0.5), 24);
  return s;
});
// 6: الجلد ينشف: تخين وناشف ومش بيتمط
shot(6, camMove([300, 700, 1.0], [220, 800, 1.3]), function (u, d, t) {
  var dk = ease((u - 0.2) / 1.0), tug = Math.abs(Math.sin(u * 2.4)), s = paper() + heelFoot(BX, BY, BS, { t: t, dry: dk, cracks: dk * tug * 0.5 });
  var a = hp(BX, BY, BS, 40, 14), b = hp(BX, BY, BS, 140, 6);
  s += arrow(a[0] + 20, a[1] + 26, a[0] - 70 - 14 * tug, a[1] + 26, ORANGE, 6, ease((u - 1.2) / 0.4)) + arrow(b[0] - 20, a[1] + 26, b[0] + 70 + 14 * tug, a[1] + 26, ORANGE, 6, ease((u - 1.2) / 0.4));
  s += tag("ناشف", 360, 620, (u - 0.6) / 0.4, ORANGE, 24) + tag("مش بيتمط", 360, 700, (u - 1.8) / 0.4, ORANGE, 24);
  return s;
});
// 7: شخص ماشي، ومع كل خطوة وزن جسمه بيضغط على وسادة الدهون في كعبه
function swapLegs(P) { var o = {}; for (var k in P) o[k] = P[k]; o.th1 = P.th2; o.th2 = P.th1; o.sh1 = P.sh2; o.sh2 = P.sh1; o.ua1 = P.ua2; o.ua2 = P.ua1; o.fa1 = P.fa2; o.fa2 = P.fa1; return o; }
shot(7, camMove([320, 560, 1.0], [320, 580, 1.04]), function (u, d, t) {
  var ph = (u * 0.9) % 1, k = 0.5 - 0.5 * Math.cos(ph * 6.283), P = lerpPose(POSE.WALK, swapLegs(POSE.WALK), k), S1 = 1.9, wy = 400;
  var step = Math.max(0, Math.cos(ph * 6.283));   // اللحظة اللي الكعب نازل فيها على الأرض
  var s = paper() + line(-600, wy + 92 * S1, 1240, wy + 92 * S1, INK, 3) + person(150, wy, S1, P, { who: "zizo" });
  s += G(370, 230 + 14 * step, 0.8, shape("M-50 -70 L50 -70 L50 0 L90 0 L0 80 L-90 0 L-50 0 Z", ORANGE, true, 3)) + nb("وزن جسمك", 370, 150, (u - 0.4) / 0.4, 22);
  var X7 = 70, Y7 = 960, S7 = 1.3;
  var hz = jw(150, wy, S1, P, "A2"); s += op(ease((u - 0.6) / 0.4), '<circle cx="' + f(hz[0]) + '" cy="' + f(hz[1]) + '" r="22" fill="none" stroke="' + ORANGE + '" stroke-width="3" stroke-dasharray="6 4"/>' + line(hz[0], hz[1] + 22, X7 + 50 * S7, Y7 - 175 * S7, ORANGE, 2.4, ' stroke-dasharray="6 6"'));
  s += heelFoot(X7, Y7, S7, { t: t, press: step * 0.9, ground: 1 }) + G(X7 + 60 * S7, Y7 - 210 * S7 - 24 * step, 0.7, shape("M-30 -60 L30 -60 L30 0 L56 0 L0 56 L-56 0 L-30 0 Z", ORANGE, false, 2.6));
  var fp = hp(X7, Y7, S7, 70, -40); s += label(fp[0], fp[1], 360, 720, "وسادة دهون", OLIVE, ease((u - 1.4) / 0.6), 26);
  return s;
});
// 8: الوسادة بتتفرش للجناب، والجلد اللي حواليها بيتشد
shot(8, camMove([300, 700, 1.0], [240, 780, 1.2]), function (u, d, t) {
  var pr = ease((u - 0.2) / 1.0), s = paper() + heelFoot(BX, BY, BS, { t: t, dry: 1, ground: 1, press: pr });
  s += G(BX + 70 * BS, BY - 200 * BS + 14 * pr, 0.6, shape("M-50 -70 L50 -70 L50 0 L90 0 L0 80 L-90 0 L-50 0 Z", ORANGE, true, 3));
  var f0 = hp(BX, BY, BS, 60, -30); s += arrow(f0[0] - 20, f0[1], f0[0] - 110, f0[1], OLIVE, 6, ease((u - 0.8) / 0.4)) + arrow(f0[0] + 40, f0[1], f0[0] + 150, f0[1], OLIVE, 6, ease((u - 0.8) / 0.4));
  var s0 = hp(BX, BY, BS, 60, 3); s += arrows(t, s0[0], s0[1] + 24, s0[0] - 120, s0[1] + 24, 3, ORANGE, 14) + arrows(t, s0[0] + 30, s0[1] + 24, s0[0] + 200, s0[1] + 24, 3, ORANGE, 14);
  s += tag("بتتفرش", 420, 560, (u - 0.9) / 0.4, OLIVE, 26) + tag("الجلد بيتشد", 330, 1010, (u - 1.6) / 0.4, ORANGE, 24);
  return s;
});
// 9: الجلد الناشف ما بيستحملش الشد… فبيتشرخ
shot(9, camMove([240, 780, 1.2], [150, 860, 2.0]), function (u, d, t) {
  var pr = 0.8 + 0.2 * Math.sin(t * 3), cr = ease((u - 1.0) / 0.8), s = paper() + heelFoot(BX, BY, BS, { t: t, dry: 1, ground: 1, press: pr, crack: cr });
  var s0 = hp(BX, BY, BS, 60, 3); s += arrows(t, s0[0] - 10, s0[1] + 18, s0[0] - 90, s0[1] + 18, 2, ORANGE, 10) + arrows(t, s0[0] + 30, s0[1] + 18, s0[0] + 120, s0[1] + 18, 2, ORANGE, 10);
  var c0 = hp(BX, BY, BS, solePt(0.4, 10)[0], solePt(0.4, 10)[1]); s += takWord(c0[0] + 80, c0[1] + 70, (u - 1.6) / 0.4, 0.45);
  return s;
});
function takWord(x, y, k, s) { k = pop(k); if (k <= 0) return ""; return G(x, y, k * (s || 1), shape("M-80 -50 L-40 -40 L-20 -70 L10 -42 L50 -62 L52 -26 L90 -10 L56 12 L70 50 L28 36 L6 66 L-14 36 L-56 50 L-46 14 L-88 0 L-52 -18 Z", "#ffd23f", false, 3) + T("شَرخ!", 0, 14, 34, INK, 900), -8); }
// 10: الشبشب المفتوح، الوقوف طويل، المشي حافي
shot(10, camMove([320, 580, 1.0], [320, 560, 1.05]), function (u, d, t) {
  var s = paper();
  s += pbub(320, 300, (u - 0.2) / 0.4, card(-260, -130, 520, 240, "#f8f2e4") + slipper(-150, 60, 0.85) + footS(-140, 44, 0.8, { t: t, cracks: 0.5 }) + T("الشبشب المفتوح", 120, -80, 26, ORANGE, 900));
  var S1 = 2.2, P = lerpPose(POSE.STAND, POSE.STAND, 0);
  s += op(ease((u - 1.8) / 0.4), inSlippers(function () { return person(150, 900 - 96 * S1, S1, P, { who: "zizo" }); }) + card(240, 560, 150, 150, "#f8f2e4") + clockC(315, 635, 58, (u * 0.25) % 1, t, BLUE) + tag("وقوف طويل", 160, 960, 1, BLUE, 22));
  s += op(ease((u - 3.4) / 0.4), card(420, 760, 190, 200, "#f8f2e4") + footS(440, 930, 0.45, { t: t, cracks: 0.6 }) + T("حافي", 515, 800, 26, ORANGE, 900));
  s += line(-600, 900, 410, 900, INK, 3);
  return s;
});
// 11: الوزن الزيادة والميه السخنة اللي بتشيل الزيوت
shot(11, camMove([320, 560, 1.0], [320, 570, 1.05]), function (u, d, t) {
  var s = paper() + line(-600, 682, 320, 682, INK, 3);
  s += pbub(170, 642, (u - 0.1) / 0.4, scaleW(0, 0, 1.35, ease((u - 0.4) / 1.0), t)) + op(ease((u - 0.1) / 0.4), fatMan(150, 600, 1.1, t));
  s += nb("١٢٠ كجم", 170, 760, (u - 0.8) / 0.4, 24) + tag("الوزن الزيادة", 420, 220, (u - 0.3) / 0.4, OLIVE, 26);
  s += pbub(460, 680, (u - 1.4) / 0.4, G(0, 0, 0.8, card(-160, -260, 320, 460, "#f8f2e4") + showerH(10, -110, 1, t, 1) + footS(-100, 170, 0.5, { t: t, wet: 1 })));
  for (var i = 0; i < 5; i++) { var p = (t * 0.5 + i / 5) % 1; s += op(ease((u - 2.4) / 0.4) * (1 - p), dropS(420 + i * 22, 860 + p * 100, 0.35, "#f2c14e")); }
  s += tag("ميه سخنة", 460, 430, (u - 1.8) / 0.4, RED, 26) + tag("الزيوت بتمشي", 440, 1010, (u - 2.6) / 0.4, ORANGE, 24);
  return s;
});
// 12: السكر أو الغدة الدرقية الكسلانة
shot(12, camMove([320, 560, 1.0], [320, 560, 1.05]), function (u, d, t) {
  var s = paper() + pbub(170, 520, (u - 0.8) / 0.4, gluco(0, 0, 1.3, t)) + tag("السكر", 170, 820, (u - 1.2) / 0.4, ORANGE, 30);
  s += pbub(470, 500, (u - 2.0) / 0.4, thyroid(0, 0, 1.2, t, 1)) + tag("الغدة الدرقية", 470, 820, (u - 2.4) / 0.4, BLUE, 26);
  s += qMark(320, 230, (u - 0.1) / 0.4, t, 0.7);
  return s;
});
// 13: نقع الرجل في ميه دافية ربع ساعة
function bareR(p, a) { return G(p[0], p[1], 1, '<path d="M-7 -6 C1 -9 10 -7 16 -3 C24 -2 29 1 28 5 L-8 5 C-10 1 -9 -3 -7 -6 Z" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="1.4" stroke-linejoin="round"/>', a); }
function sofa(x, y, s) {   // كنبة من الجنب: (x, y) = قدام المقعدة فوق
  var C1 = "#9b6b8e", C2 = "#7f5574", g = "";
  g += R(-250, -230, 60, 290, C2, 2.6, 16) + '<rect x="-250" y="-230" width="60" height="290" fill="url(#hatch)"/>';   // الضهر
  g += R(-240, 10, 250, 60, C2, 2.6, 10) + R(-232, -22, 236, 44, C1, 2.6, 14) + '<rect x="-232" y="-22" width="236" height="44" fill="url(#hatch)" opacity=".6"/>';   // المقعدة
  g += R(-220, 70, 16, 24, WOOD, 2, 3) + R(-20, 70, 16, 24, WOOD, 2, 3);
  return G(x, y, s, g);
}
// 13: راجل قاعد على كنبة وحاطط رجليه في طشت ميه دافية ربع ساعة
shot(13, camMove([320, 600, 1.05], [330, 620, 1.12]), function (u, d, t) {
  var S1 = 2.4, PX = 250, PY = 640, P = lerpPose(POSE.SIT, POSE.SIT, 0); P.hd = 6;
  var dip = ease((u - 0.2) / 0.9); P.sh1 = lerp(40, 72, dip); P.sh2 = lerp(46, 78, dip); P.th1 = lerp(-24, -12, dip); P.th2 = lerp(-18, -6, dip); P.ua1 = 66; P.fa1 = 6; P.ua2 = 74; P.fa2 = 12;
  var FLY = 760, s = paper() + R(-600, FLY, 1840, 600, FLOORT, 0) + '<rect x="-600" y="' + FLY + '" width="1840" height="600" fill="url(#hatch)" opacity=".5"/>' + line(-600, FLY, 1240, FLY, INK, 3);
  s += sofa(PX + 40, PY + 24, 1.0);
  var old = shoeR; shoeR = bareR; s += person(PX, PY, S1, P, { who: "zizo" }); shoeR = old;
  [["K2", "A2"], ["K1", "A1"]].forEach(function (q) { var k = jw(PX, PY, S1, P, q[0]), a_ = jw(PX, PY, S1, P, q[1]), m = [lerp(k[0], a_[0], 0.25), lerp(k[1], a_[1], 0.25)]; s += '<path d="' + taperPath(m, a_, 11 * S1, 8.5 * S1) + '" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2.4"/>' + R(m[0] - 7 * S1, m[1] - 4 * S1, 14 * S1, 7 * S1, PANTS, 2, 6); });
  [["A2", P.sh2], ["A1", P.sh1]].forEach(function (q) { var a_ = jw(PX, PY, S1, P, q[0]); s += G(a_[0], a_[1], S1, bareR([0, 0], q[1] - 90)); });
  s += basin(430, FLY - 32, 0.52, t, "");
  s += card(430, 200, 170, 170, "#f8f2e4") + clockC(515, 285, 66, ease((u - 1.0) / 2.0) * 0.25, t, BLUE) + nb("١٥ دقيقة", 260, 285, (u - 1.2) / 0.4, 26) + tag("ميه دافية", 430, 870, (u - 0.8) / 0.4, BLUE, 26);
  return s;
});
// 14: حجر الخفاف بالراحة، من غير ما توصل للجلد الأحمر
shot(14, camMove([300, 640, 1.1], [280, 680, 1.25]), function (u, d, t) {
  var rub = Math.sin(t * 5) * 30, s = paper() + footS(FX, FY, FS, { t: t, dry: 1 - ease((u - 0.5) / 3.0), cracks: 0.3 });
  s += pumice(FX + 50 + rub, FY - 60, 0.95);
  for (var i = 0; i < 10; i++) { var p = (t * 0.8 + hash(i)) % 1; s += op(1 - p, circle(FX + 20 + hash(i + 3) * 90, FY + 10 + p * 70, 3, "#e4d7b9", false, 1)); }
  s += label(FX + 80, FY - 60, 430, 470, "حجر الخفاف", OLIVE, ease((u - 0.6) / 0.6), 28) + tag("بالراحة", 460, 600, (u - 2.0) / 0.4, BLUE, 28);
  return s;
});
// 15: اوعى تقطع بموس أو مقص
shot(15, camMove([320, 560, 1.0], [320, 560, 1.06]), function (u, d, t) {
  var s = paper() + footS(FX - 10, 960, 0.9, { t: t, cracks: 0.4, dry: 0.5 });
  s += pbub(200, 450, (u - 0.1) / 0.4, razor(0, 0, 1.2, -20)) + pbub(450, 450, (u - 0.5) / 0.4, scissors(0, 0, 1.1, 20));
  s += crossMark(200, 450, 1.8, (u - 1.0) / 0.4) + crossMark(450, 450, 1.8, (u - 1.2) / 0.4) + warnSign(320, 230, 1.1, t) + tag("ممكن يلتهب", 450, 760, (u - 1.8) / 0.4, RED, 26);
  return s;
});
// 16: نشّف وحط كريم فيه يوريا
shot(16, camMove([320, 580, 1.0], [320, 580, 1.05]), function (u, d, t) {
  var tw = ease(u / 0.5) * (1 - ease((u - 1.2) / 0.4)), s = paper() + footS(FX, FY, FS, { t: t, wet: 1 - ease((u - 0.8) / 0.6), shine: ease((u - 2.0) / 0.6) * 0.6 });
  s += op(tw, towel(FX + 140 + Math.sin(t * 6) * 30, FY - 120, 0.9, t));
  s += pbub(450, 440, (u - 1.4) / 0.4, creamTube(0, 0, 1.0, t, (u - 1.8) / 0.6)) + label(450, 480, 150, 300, "يوريا", BLUE, ease((u - 2.0) / 0.5), 32);
  return s;
});
// 17: اليوريا بتشد الميه جوه وبتدوّب الطبقة الميتة
shot(17, camMove([300, 700, 1.0], [190, 830, 1.8]), function (u, d, t) {
  var s = paper() + heelFoot(BX, BY, BS, { t: t, water: ease((u - 0.2) / 0.5), urea: ease((u - 1.6) / 1.4) });
  s += tag("بتشد الميه", 150, 640, (u - 0.4) / 0.4, BLUE, 18) + tag("بتدوّب الميت", 220, 1000, (u - 1.6) / 0.4, ORANGE, 18);
  return s;
});
// 18: فازلين فوق الكريم، وشراب قطن وإنت نايم
shot(18, camMove([320, 580, 1.0], [320, 590, 1.05]), function (u, d, t) {
  var s = paper() + moonWin(480, 270, t) + pbub(160, 300, (u - 0.1) / 0.4, jar(0, 0, 1.0, t));
  s += footS(FX, FY, FS, { t: t, shine: ease((u - 0.3) / 0.5), sock: ease((u - 1.6) / 1.0) }) + tag("شراب قطن", 470, 560, (u - 1.8) / 0.4, BLUE, 26) + zzz(500, 440, t, ease((u - 2.4) / 0.4));
  return s;
});
// 19: شقوق عميقة بتنزف، أو سكر = دكتور
shot(19, camMove([320, 560, 1.0], [320, 560, 1.04]), function (u, d, t) {
  var X9 = 40, Y9 = 760, S9 = 1.05, bl = ease((u - 0.4) / 0.5), s = paper() + heelFoot(X9, Y9, S9, { t: t, crack: 1, blood: bl, dry: 1 });
  var c9 = hp(X9, Y9, S9, solePt(0.4, 0)[0], solePt(0.4, 0)[1]), pb = (t * 0.7) % 1; s += op(bl * (1 - pb), dropS(c9[0], c9[1] + 10 + pb * 60, 0.35, RED)) + op(bl, E(c9[0] + 6, Y9 + 60, 18, 5, RED, 1.4));
  s += tag("عميقة وبتنزف", 230, 300, (u - 0.6) / 0.4, RED, 24) + pbub(150, 920, (u - 1.6) / 0.4, gluco(0, 0, 0.7, t)) + tag("سكر", 150, 1020, (u - 1.9) / 0.4, ORANGE, 22);
  var S1 = 2.3; s += op(ease((u - 2.4) / 0.4), doctorF(540, 1000 - 96 * S1, S1, t)) + tag("دكتور", 530, 500, (u - 2.8) / 0.4, OLIVE, 30);
  return s;
});
// 20: الفازلين اتكتشف سنة ١٨٥٩ في آبار البترول
shot(20, camMove([320, 600, 1.0], [320, 580, 1.08]), function (u, d, t) {
  var s = paper() + '<rect x="-600" y="-600" width="1840" height="2000" fill="' + SEPIA + '" opacity=".55"/>' + R(-600, 880, 1840, 600, "#cdb48a", 0) + line(-600, 880, 1240, 880, INK, 3);
  s += derrick(220, 880, 1.15, t) + nb("١٨٥٩", 470, 260, (u - 0.6) / 0.4, 34) + pbub(470, 720, (u - 1.6) / 0.5, jar(0, 0, 1.1, t)) + sparkle(470, 720, t, ease((u - 2.0) / 0.4), 5, 120);
  return s;
});
// 21: العمال بيمسحوا شمع لزج من على المواسير ويحطوه على جروحهم
shot(21, camMove([320, 560, 1.0], [320, 560, 1.06]), function (u, d, t) {
  var s = paper() + '<rect x="-600" y="-600" width="1840" height="2000" fill="' + SEPIA + '" opacity=".55"/>' + pipeW(320, 330, 1.0, t, 1);
  var wipe = ease((u - 0.4) / 1.0); s += hand(lerp(480, 160, wipe), 380, 0.9, 200) + label(240, 310, 140, 200, "شمع لزج", OLIVE, ease((u - 0.6) / 0.5), 26);
  s += pbub(320, 760, (u - 1.8) / 0.4, card(-200, -150, 400, 300, "#f8f2e4") + hand(-40, 70, 1.6, -90) + line(-40, -40, 40, -10, RED, 5) + op(ease((u - 2.6) / 0.5), E(0, -26, 54, 18, WAX, 2, ' opacity=".85"')) + T("جرح", 120, -100, 26, RED, 900));
  return s;
});
// 22: الكيميائي كان بياكل منه معلقة كل يوم… وعاش ٩٦ سنة
shot(22, camMove([320, 600, 1.0], [300, 560, 1.12]), function (u, d, t) {
  var S1 = 2.6, PX = 200, PY = 920 - 96 * S1, P0 = lerpPose(POSE.STAND, POSE.STAND, 0);
  var C = jw(PX, PY, S1, P0, "C"), M = [C[0] + 13 * S1, C[1] + 7 * S1];   // مكان البق
  var cyc = (u * 0.55) % 1, k = 0.5 - 0.5 * Math.cos(cyc * 6.283);   // 1 = المعلقة عند البق
  var JR = [330, 720], tip = [lerp(JR[0] - 6, M[0] + 2, k), lerp(JR[1] - 40, M[1], k)], rot = lerp(180, -38, k);
  var r = rot * Math.PI / 180, hx = tip[0] - Math.sin(r) * 50, hy = tip[1] + Math.cos(r) * 50;   // الإيد ماسكة نص اليد
  var P = reach(PX, PY, S1, lerpPose(POSE.STAND, POSE.STAND, 0), false, hx, hy, 1); P.hd = lerp(4, -4, k);
  var s = paper() + R(-600, 920, 1840, 600, FLOORT, 0) + line(-600, 920, 1240, 920, INK, 3);
  s += R(270, 760, 130, 16, WOOD, 2.4, 3) + R(282, 776, 12, 144, WOOD, 2, 2) + R(376, 776, 12, 144, WOOD, 2, 2) + jar(JR[0], JR[1] - 4, 0.7, t);   // ترابيزة صغيرة والبرطمان
  s += oldMan(PX, PY, S1, P, { who: "zizo", coat: 1, mouth: k > 0.8 ? 1 : 0 });
  s += spoon(tip[0], tip[1], 0.32, rot);
  s += tag("معلقة كل يوم", 470, 250, (u - 0.8) / 0.4, ORANGE, 26) + nb(ar(counter(u, 2.6, 4.6, 0, 96)) + " سنة", 470, 400, (u - 2.6) / 0.4, 34);
  return s;
});
function reach(x, y, s, P, flip, tx, ty, arm) {
  var J = joints(P), lx = (tx - x) / s * (flip ? -1 : 1), ly = (ty - y) / s, dx = lx - J.S[0], dy = ly - J.S[1], d = Math.min(Math.hypot(dx, dy), 57.5), a = Math.atan2(dy, dx);
  var al = Math.acos(clamp((30 * 30 + d * d - 28 * 28) / (2 * 30 * d))), ua = a + al, E_ = [J.S[0] + Math.cos(ua) * 30, J.S[1] + Math.sin(ua) * 30];
  P["ua" + (arm || 1)] = ua * 180 / Math.PI; P["fa" + (arm || 1)] = Math.atan2(ly - E_[1], lx - E_[0]) * 180 / Math.PI; return P;
}
