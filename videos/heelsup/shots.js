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
// ══ رسومات الهالات: وش بهالات fz()، قطاع الجلد تحت العين skinU()، قطاع العين والخد من الجنب prof()، المراية، العيلة ══
var VIO = "#5d5a96", VIOD = "#474378", PIG = "#7a4a28", SHD = "#3b2f3a", VB = "#6672b4";
var CRES = "M-62 16 C-36 42 34 40 64 10 C66 52 34 82 -2 82 C-38 82 -62 54 -62 16 Z", CRE2 = "M-50 26 C-28 44 28 42 52 22 C50 48 26 66 0 66 C-28 66 -48 50 -50 26 Z";
// هالة تحت عين واحدة: k القوة، col اللون
function halo1(d, k, col) { return k <= 0 ? "" : '<g transform="translate(' + (86 * d) + ' 0) scale(' + d + ' 1)"><path d="' + CRES + '" fill="' + col + '" opacity="' + f(0.42 * k) + '"/><path d="' + CRE2 + '" fill="' + col + '" opacity="' + f(0.5 * k) + '"/>' + P_("M-46 46 C-24 72 26 72 50 40 M-56 34 C-30 84 34 84 60 30", col, 2.2, ' opacity="' + f(0.6 * k) + '"') + '</g>'; }
function crv(P, m, k) { var o = [], n = P.length - 1; for (var i = 0; i <= m; i++) { var q = i / m * (k == null ? 1 : k) * n, j = Math.min(n - 1, Math.floor(q)), u = q - j, a = P[Math.max(0, j - 1)], b = P[j], c = P[j + 1], e = P[Math.min(n, j + 2)], h = function (x) { return 0.5 * (2 * b[x] + (c[x] - a[x]) * u + (2 * a[x] - 5 * b[x] + 4 * c[x] - e[x]) * u * u + (3 * b[x] - a[x] - 3 * c[x] + e[x]) * u * u * u); }; o.push([h(0), h(1)]); } return o; }
// بطاقة اسم بخط إشارة
function lab(px, py, lx, ly, text, col, k, sz) { return k <= 0 ? "" : op(k * 2, line(px, py, lerp(px, lx, clamp(k)), lerp(py, ly, clamp(k)), INK, 3) + circle(px, py, 7, col, false, 2)) + tag(text, lx, ly, k, col, sz || 34); }
// عروق من تحت العين لجنب المناخير (في إحداثيات الوش)
var VP = [[[158, 40], [128, 62], [92, 66], [58, 58], [40, 78], [32, 108]], [[136, 56], [116, 48], [102, 34]], [[92, 66], [82, 54], [66, 44], [58, 32]], [[118, 64], [124, 82], [112, 96], [116, 112]], [[74, 62], [80, 80], [70, 94]], [[146, 50], [158, 66], [154, 82]], [[116, 48], [128, 38], [132, 28]]];
function veins(k, w, col, t, sp, n) { var s = ""; [-1, 1].forEach(function (d) { var g = ""; VP.forEach(function (P, i) { var kk = clamp(k * 1.6 - i * 0.1); if (kk <= 0) return; g += P_(smooth(crv(P, 16, kk)), col, (i ? 3 : 7.5) * w); }); g = op(0.85, g); if (n && k >= 1) g += flow(crv(VP[0], 24), t, n, "#c9453a", sp, 2.8 * w, 1, '#7c241b'); s += '<g transform="scale(' + d + ' 1)">' + g + '</g>'; }); return s; }
// الوش + هالات. o: زي faceE، ومعاه halo, hcol, one (عين واحدة), nose (احمرار), pale, vk/vw/vcol (عروق)
function fz(x, y, s, t, o) {
  o = o || {}; var g = "", h = o.halo == null ? 1 : o.halo, c = o.hcol || VIO;
  if (o.pale) g += op(o.pale * 0.42, '<path d="M-184 -40 C-196 40 -184 140 -132 204 C-90 254 -46 278 0 278 C46 278 90 254 132 204 C184 140 196 40 184 -40 C172 -100 160 -100 150 -118 C90 -92 -20 -90 -96 -140 C-130 -110 -170 -90 -184 -40 Z" fill="#dfe3dc"/>');
  if (o.pale) g += eyeF(-86, 0, o.gx || 0, o.gy || 0, o.lid || 0, o) + eyeF(86, 0, o.gx || 0, o.gy || 0, o.lid || 0, o);
  g += (o.one ? "" : halo1(-1, h, c)) + halo1(1, h, c);
  if (o.vk) g += veins(o.vk, o.vw || 1, o.vcol || VB, t, o.vsp || 0.3, o.vn || 0);
  if (o.nose) g += op(o.nose, '<ellipse cx="0" cy="96" rx="' + f(44 + 3 * Math.sin(t * 6)) + '" ry="36" fill="#e0523c" opacity=".5"/>' + P_("M-14 110 q6 -6 10 2 M14 110 q-6 -6 -10 2", INK, 2.6));
  return faceE(x, y, s, t, o) + G(x, y, s, g);
}
function withV(col, sh, fn) { var a = HAIRC, b = SHIRT; HAIRC = col; SHIRT = sh; var r = fn(); HAIRC = a; SHIRT = b; return r; }
function dadF(x, y, s, t, o) { return withV("#8d8a86", "#7a6a54", function () { return fz(x, y, s, t, o); }) + G(x, y, s, shape("M-56 150 C-40 126 -12 128 0 138 C12 128 40 126 56 150 C36 160 14 154 0 150 C-14 154 -36 160 -56 150 Z", "#8d8a86", true, 2.6) + P_("M-150 -14 l-18 -10 M-150 2 l-20 0 M150 -14 l18 -10 M150 2 l20 0 M-60 -112 q60 -14 120 0", "#b97a58", 2.6)); }
function momF(x, y, s, t, o) {
  var H = "#5b3420", back = shape("M-200 -60 C-230 -300 230 -300 200 -60 C230 80 250 260 210 350 C120 390 -120 390 -210 350 C-250 260 -230 80 -200 -60 Z", H, true, 3.4);
  var face = withV(H, "#8e4a63", function () { return fz(x, y, s, t, o); });
  var side = [-1, 1].map(function (d) { return '<g transform="scale(' + d + ' 1)">' + shape("M150 -150 C214 -120 236 60 240 200 C238 290 220 340 196 352 C176 300 196 160 176 40 C172 -20 160 -90 120 -140 Z", H, true, 3) + circle(182, 98, 13, "#e2b23c", false, 2.4) + P_("M130 -20 l20 -14 M136 -10 l22 -8", INK, 4) + '</g>'; }).join("");
  return G(x, y, s, back) + face + G(x, y, s, side + shape("M-40 172 C-18 160 -8 166 0 170 C8 166 18 160 40 172 C22 194 -22 194 -40 172 Z", "#c4535a", false, 2.4));
}

// ══ حمام ومراية: الوش باين جوه المراية ══
function bathBg(t) { var s = paper() + R(-600, -600, 1840, 2300, "#c8dcdb", 0); for (var i = 0; i < 15; i++) s += line(-560 + i * 120, -600, -560 + i * 120, 1700, "#fff", 4) + line(-600, -560 + i * 120, 1240, -560 + i * 120, "#fff", 4); return s; }
function mirror(t, inner, col) {
  var M = "M90 480 C90 210 550 210 550 480 V770 Q550 800 520 800 H120 Q90 800 90 770 Z", s = '<path d="' + M + '" fill="none" stroke="' + INK + '" stroke-width="46"/><path d="' + M + '" fill="none" stroke="#a8794a" stroke-width="38"/>';
  s += clipD(M, '<rect x="60" y="180" width="520" height="640" fill="' + (col || "#e6eeee") + '"/>' + inner + P_("M130 420 L250 250 M130 480 L300 240", "#fff", 12, ' opacity=".35"')) + '<path d="' + M + '" fill="none" stroke="' + INK + '" stroke-width="3"/>';
  s += R(-60, 890, 760, 40, "#f4efe0", 3, 10) + shape("M130 930 H510 C500 1040 430 1080 320 1080 C210 1080 140 1040 130 930 Z", "#fbf8f0", true, 3) + P_("M320 890 V846 Q320 826 344 828 H366", INK, 20) + P_("M320 890 V846 Q320 826 344 828 H366", "#b9bcc0", 14);
  return s + G(520, 840, 1, R(-30, -44, 60, 94, "#e9b84e", 2.6, 8) + P_("M-10 -44 L-22 -104 M12 -44 L24 -96", INK, 11) + P_("M-10 -44 L-22 -104", "#4f7aa0", 7) + P_("M12 -44 L24 -96", ORANGE, 7) + R(-34, -124, 18, 28, "#fff", 2, 4) + R(16, -116, 18, 28, "#fff", 2, 4));
}
function moon(x, y, r) { return shape("M" + f(x + r * 0.2) + " " + (y - r) + " A" + r + " " + r + " 0 1 0 " + (x + r) + " " + f(y + r * 0.35) + " A" + f(r * 0.86) + " " + f(r * 0.86) + " 0 0 1 " + f(x + r * 0.2) + " " + (y - r) + " Z", "#f6e7a8", false, 2.8); }
function clock8(x, y, s, k, t) { var a = 360 * clamp(k) * 0.6667, r = 70, p = dir(a - 90); return G(x, y, s, circle(0, 0, 88, "#f8f2e4", false, 4) + (a > 1 ? '<path d="M0 0 L0 -' + r + ' A' + r + ' ' + r + ' 0 ' + (a > 180 ? 1 : 0) + ' 1 ' + f(p[0] * r) + ' ' + f(p[1] * r) + ' Z" fill="' + BLUE + '" opacity=".55"/>' : "") + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(function (i) { var q = dir(i * 30); return line(q[0] * 72, q[1] * 72, q[0] * 80, q[1] * 80, INK, 4); }).join("") + line(0, 0, p[0] * 48, p[1] * 48, INK, 8) + line(0, 0, 0, -66, ORANGE, 5) + circle(0, 0, 8, INK, false, 0)); }

// ══ قطاع الجلد تحت العين (السطح فوق). o: th سمك الجلد، ves ظهور العروق، vw عرضها، vc لونها، sp سرعة الدم، mel حبيبات 0..1، cells، tint/tk لون السطح ══
var SY = 440;
function surf(x) { return SY + 10 * Math.sin(x / 95); }
function band(y0, y1, col, h) { var a = [], b = []; for (var x = -300; x <= 940; x += 40) { a.push([x, surf(x) + y0]); b.unshift([x, surf(x) + y1]); } return shape(smooth(a) + " L" + smooth(b).slice(1) + " Z", col, h, 2.6); }
var VT = [[[-120, 640], [40, 610], [170, 650], [320, 600], [470, 640], [600, 605], [780, 640]], [[170, 650], [150, 570], [190, 520], [240, 540], [250, 625]], [[470, 640], [430, 560], [470, 512], [530, 530], [540, 622]], [[320, 600], [300, 545], [340, 506], [380, 530], [390, 622]], [[40, 610], [20, 550], [60, 510], [104, 536], [100, 630]], [[600, 605], [590, 545], [630, 510], [670, 536], [680, 622]]];
function skinU(t, o) {
  o = o || {}; var th = o.th || 34, s = "", dy = th - 34, vc = o.vc || "#b8402f", vw = o.vw || 1;
  s += band(th, 330 + dy, "#f3c9a8") + band(330 + dy, 440 + dy, "#c9685a", true) + band(440 + dy, 1200, "#f1d58f");
  for (var i = 0; i < 9; i++) { var L_ = []; for (var x = -300; x <= 940; x += 40) L_.push([x, surf(x) + 342 + dy + i * 11]); s += P_(smooth(L_), "#9c463b", 1.6, ' opacity=".6"'); }
  for (i = 0; i < 40; i++) s += '<circle cx="' + f(-120 + hash(i) * 880) + '" cy="' + f(SY + 490 + dy + hash(i + 7) * 160) + '" r="' + f(16 + hash(i + 3) * 14) + '" fill="#f6e2ab" stroke="#dcb867" stroke-width="2"/>';
  for (i = 0; i < 26; i++) s += P_("M" + f(-120 + i * 34) + " " + f(SY + 90 + dy + hash(i) * 190) + " q18 " + f(-14 + 28 * hash(i + 5)) + " 40 0", "#e0a27e", 2.6, ' opacity=".7"');
  if (o.ves > 0) { var g = ""; VT.forEach(function (P, j) { var kk = clamp(o.ves * 1.7 - j * 0.14); if (kk <= 0) return; g += tube(crv(P, 24, kk), (j ? 15 : 30) * vw, vc); }); if (o.ves >= 1) VT.forEach(function (P, j) { g += flow(crv(P, 24), t + j * 0.3, j ? 5 : 13, "#e8705c", (o.sp || 0.2) * (j ? 1.3 : 0.6), (j ? 4.6 : 8) * Math.sqrt(vw), 1, "#7c241b"); }); s += G(0, dy, 1, g); }
  s += '<g opacity="' + f(o.sk == null ? 0.93 : o.sk) + '">' + band(0, th, "#f8dcc3") + '</g>';
  if (o.tk > 0) { var a = [], b = []; for (x = 40; x <= 600; x += 40) { var e = Math.sin((x - 40) / 560 * Math.PI); a.push([x, surf(x) - 1]); b.unshift([x, surf(x) + Math.max(4, th * e)]); } s += op(o.tk, '<path d="' + smooth(a) + " L" + smooth(b).slice(1) + ' Z" fill="' + o.tint + '" opacity=".72"/>'); }
  if (o.cells) for (i = 0; i < 6; i++) { var cx = 40 + i * 112, cy = surf(cx) + th - 24, pu = 1 + 0.06 * Math.sin(t * 5 + i); s += G(cx, cy, o.cells * pu, P_("M0 -8 L-10 -44 M-12 -4 L-44 -30 M12 -4 L44 -32 M4 -10 L18 -46 M-20 6 L-48 6 M20 6 L48 8", INK, 9) + P_("M0 -8 L-10 -44 M-12 -4 L-44 -30 M12 -4 L44 -32 M4 -10 L18 -46 M-20 6 L-48 6 M20 6 L48 8", "#a86a3c", 5) + E(0, 2, 26, 17, "#a86a3c", 2.4) + E(0, 2, 10, 8, "#5b371d", 1.6)); }
  if (o.mel > 0) for (i = 0; i < 150 * o.mel; i++) { var mx = 320 + (hash(i) + hash(i + 200) - 1) * (o.spread || 360), my = (hash(i + 60) + t * 0.05) % 1; s += circle(mx, surf(mx) + 8 + (1 - my) * (th - 18), 4.6, PIG, false, 1); }
  return s;
}
function air(t) { return paper(); }

// ══ العين والخد من الجنب (قطاع، الوش يمين). h: التجويف 0..1، fat حجم الدهن 0..1، sh قوة الضل، lx مكان اللمبة ══
function prof(t, o) {
  o = o || {}; var h = o.h || 0, ft = 1 - 0.62 * h, s = "", hx = 474 - 84 * h, chx = 520 - 16 * h;
  var SK = "M-300 -300 L380 -300 C430 -100 440 60 470 170 C506 220 502 262 462 288 C440 304 436 318 446 336 C470 366 474 400 462 430 L452 486 C464 500 " + f(hx + 4) + " 540 " + f(hx) + " 590 C" + f(hx) + " 640 " + f(chx - 10) + " 670 " + f(chx) + " 740 C" + f(chx + 14) + " 840 500 930 470 1010 L440 1500 L-300 1500 Z";
  s += '<path d="' + SK + '" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="4"/>';
  s += clipD(SK, '<path d="' + SK + '" fill="none" stroke="#f8dcc3" stroke-width="26"/>' + shape("M-300 100 C100 90 330 120 420 200 C440 250 420 280 380 270 C200 210 60 260 -40 330 L-300 330 Z", BONE, true, 3) + shape("M-300 640 C-60 640 160 660 300 672 C370 676 410 700 410 740 C406 800 340 850 300 900 L240 1300 L-300 1300 Z", BONE, true, 3) + shape("M-300 330 C-40 330 60 262 200 262 C330 262 420 380 400 480 C390 560 350 640 300 640 C160 650 -60 640 -300 640 Z", "#f1d58f", false, 2.4) + tube([[-200, 480], [-20, 470], [150, 446]], 40, "#f3dca4"));
  // الدهن تحت العين
  s += clipD(SK, G(388, 602, 1, '<g transform="scale(' + f(0.45 + 0.55 * ft) + ' ' + f(0.5 + 0.5 * ft) + ')">' + shape("M-90 -46 C-50 -70 40 -64 66 -30 C82 10 76 60 30 66 C-30 72 -100 50 -112 8 C-114 -16 -106 -36 -90 -46 Z", "#f4cf5e", true, 3) + [[-70, 0], [-34, -30], [6, -34], [40, -8], [-40, 24], [2, 6], [34, 34], [-4, 44], [-78, -24]].map(function (c) { return circle(c[0], c[1], 17, "#fbe59a", false, 2); }).join("") + '</g>'));
  // العين والجفون
  s += circle(306, 402, 138, "#fbf6ea", false, 3.6) + '<circle cx="306" cy="402" r="138" fill="url(#hatch)" opacity=".4"/>' + P_("M190 350 q36 -10 60 14 M200 460 q30 6 50 -14", "#d98a80", 2.6) + shape("M418 328 C470 350 474 452 420 478 C434 430 434 376 418 328 Z", "#cfe3ea", false, 3) + shape("M418 332 C432 372 432 436 420 474 C400 440 400 366 418 332 Z", "#7a4e2c", false, 2.6) + E(420, 403, 8, 24, "#15110e", 0);
  s += P_("M388 262 C446 280 468 316 470 366", INK, 36) + P_("M388 262 C446 280 468 316 470 366", "#f0c3a2", 30) + P_("M476 366 q34 -2 50 -26 M474 374 q30 6 50 -8", INK, 5);
  s += P_("M396 536 C436 528 462 500 470 462", INK, 32) + P_("M396 536 C436 528 462 500 470 462", "#f0c3a2", 26) + P_("M476 466 q20 8 30 20", INK, 4);
  s += P_("M446 160 C480 170 504 190 512 214 M452 144 q40 10 58 36", HAIRC, 9);
  if (o.sh > 0) s += clipD(SK, op(o.sh, P_("M468 494 C474 520 " + f(hx + 2) + " 550 " + f(hx) + " 592 C" + f(hx) + " 636 " + f(chx - 14) + " 664 " + f(chx - 4) + " 706", SHD, 30, ' opacity=".8"') + P_("M464 500 C470 524 " + f(hx) + " 552 " + f(hx) + " 592 C" + f(hx) + " 626 " + f(chx - 20) + " 650 " + f(chx - 12) + " 680", SHD, 16, ' opacity=".9"')));
  return s;
}
function bulb(x, y, s, t, on) { return G(x, y, s, (on ? '<circle cy="30" r="130" fill="url(#glowW)" opacity=".95"/><circle cy="30" r="70" fill="#ffe27a" opacity=".5"/>' : "") + P_("M0 -400 V-30", INK, 6) + R(-18, -34, 36, 34, "#8a8f94", 3, 5) + shape("M-18 0 C-20 14 -44 26 -44 54 A44 44 0 0 0 44 54 C44 26 20 14 18 0 Z", on ? "#ffe89a" : "#e6e2d6", false, 3) + P_("M-14 50 l8 -16 l8 16 l8 -16", "#d07a2a", 3), 5 * Math.sin(t * 1.6)); }
function curtain(x, y, w, h, t, k) { var s = R(x - 40, y - 26, w + 80, 18, "#8c6a4a", 3, 8), n = 8, d = "M" + x + " " + y; k = k == null ? 1 : k; var W = w * k, i; for (i = 1; i <= n; i++) d += " H" + f(x + W * i / n); d += " L" + f(x + W + 10 * Math.sin(t * 1.4)) + " " + (y + h); for (i = n; i > 0; i--) d += " q" + f(-W / n / 2) + " " + f(22 + 8 * Math.sin(t * 2 + i)) + " " + f(-W / n) + " 0"; s += '<path d="' + d + ' Z" fill="#fbe9dc" opacity=".55" stroke="' + INK + '" stroke-width="3"/>'; for (i = 1; i < n; i++) s += P_("M" + f(x + W * i / n) + " " + (y + 6) + " q" + f(10 * Math.sin(t * 1.4 + i)) + " " + h / 2 + " " + f(8 * Math.sin(t * 1.4 + i)) + " " + (h - 6), "#c79f86", 2.6, ' opacity=".8"'); return s; }
function ruler(x, y, h, k) { return op(k, line(x - 14, y, x + 14, y, INK, 5) + line(x - 14, y + h, x + 14, y + h, INK, 5) + line(x, y, x, y + h, INK, 5)); }
function fist(x, y, s, rot) { return G(x, y, s, P_("M50 70 L190 330", INK, 92) + P_("M50 70 L190 330", SHIRT, 84) + shape("M-50 -40 C-30 -62 40 -66 62 -34 C84 0 88 50 60 78 C20 100 -34 84 -52 50 C-66 20 -66 -18 -50 -40 Z", SKINB, true, 3.2) + P_("M-54 -18 C-36 -26 -16 -20 -10 -4 M-58 10 C-38 2 -18 8 -12 22 M-52 38 C-36 32 -20 36 -14 46", INK, 3), rot); }
function num(n, k) { return pbub(545, 235, k, circle(0, 0, 50, INK, false, 0) + circle(0, 0, 43, "#f8f2e4", false, 0) + T(ar(n), 0, 20, 58, ORANGE, 900)); }
function fcard(x, y, w, h, inner, col, k) { k = pop(k); if (k <= 0) return ""; var d = "M" + (-w / 2 + 14) + " " + (-h / 2) + " H" + (w / 2 - 14) + " Q" + w / 2 + " " + (-h / 2) + " " + w / 2 + " " + (-h / 2 + 14) + " V" + (h / 2 - 14) + " Q" + w / 2 + " " + h / 2 + " " + (w / 2 - 14) + " " + h / 2 + " H" + (-w / 2 + 14) + " Q" + (-w / 2) + " " + h / 2 + " " + (-w / 2) + " " + (h / 2 - 14) + " V" + (-h / 2 + 14) + " Q" + (-w / 2) + " " + (-h / 2) + " " + (-w / 2 + 14) + " " + (-h / 2) + " Z"; return G(x, y, k, card(-w / 2, -h / 2, w, h, col) + clipD(d, inner) + '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="4"/>'); }
// ══ رسومات الحباية: البنت من قدام gF()، الحباية pim()، قطاع المسام sec()، الإيد pointH()، صوابع العصر bigF() ══
var GH = "#3b241a", GHL = "#6a4630", PJ = "#b7a3d6", PJD = "#9581ba", MAUVE = "#a8559a", PUS = "#fbf1c4", PUSD = "#e8d28a", SEB = "#f0c64a", REDP = "#d8483c", FLK = "#cfc8ba", WALL = "#e8ab8c", BACT = "#7ea04a", CX = 92, CY_ = 112;
// حباية: r الاحمرار، s الحجم، w الراس البيضا
function pim(x, y, s, t, o) { o = o || {}; var r = o.r == null ? 1 : o.r, w = o.w == null ? 1 : o.w, p = 1 + 0.05 * Math.sin(t * 6); return G(x, y, s, '<circle r="' + f(40 * p) + '" fill="' + REDP + '" opacity="' + f(0.2 * r) + '"/><circle r="' + f(27 * p) + '" fill="' + REDP + '" opacity="' + f(0.38 * r) + '"/>' + circle(0, 0, 15, mix("#e9a58c", "#dd6a58", clamp(r)), false, 2.4) + (w > 0 ? circle(-1, -2, 8 * w, PUS, false, 1.8) + circle(-3.5, -5, 2.2 * w, "#fff", false, 0) : P_("M-7 -6 q4 -5 9 -4", "#f7cdbb", 2.6))); }
// البنت: o: gx gy lid brow mouth(smile|o|flat|sad) , ex (رسم زيادة على الوش), swell عين وارمة, hot
function gF(x, y, s, t, o) {
  o = o || {}; var g = "", l = o.lid || 0, br = o.brow || 0, sw = 4 * Math.sin(t * 1.7);
  g += circle(0, -286, 74, GH, true, 3.4) + P_("M-50 -300 C-20 -350 40 -340 52 -290 M-40 -270 C-10 -310 30 -300 40 -262", GHL, 4) + E(0, -232, 48, 13, MAUVE, 2.6);
  g += shape("M-250 560 C-245 420 -170 366 -74 346 L74 346 C170 366 245 420 250 560 L250 1100 L-250 1100 Z", PJ, true, 3.4);
  g += shape("M-52 215 L-56 350 C-34 402 34 402 56 350 L52 215 Z", "#e7b592", true, 3);
  g += shape("M-62 340 L-104 372 L-52 446 L0 398 L52 446 L104 372 L62 340 C36 402 -36 402 -62 340 Z", PJD, false, 3) + line(0, 400, 0, 1000, INK, 2.6) + circle(14, 480, 7, "#fff", false, 2) + circle(14, 580, 7, "#fff", false, 2);
  [-1, 1].forEach(function (d) { g += '<g transform="scale(' + d + ' 1)">' + shape("M164 -14 C190 -36 206 -14 200 20 C195 54 180 72 164 62 Z", SKINB, false, 3) + P_("M176 -2 C190 -4 190 24 178 38", INK, 2.2) + circle(184, 70, 7, "#e2b23c", false, 2) + '</g>'; });
  g += shape("M-168 -70 C-178 40 -168 120 -124 188 C-86 240 -40 268 0 268 C40 268 86 240 124 188 C168 120 178 40 168 -70 C160 -204 -160 -204 -168 -70 Z", SKINB, false, 3.4);
  g += '<path d="M168 -70 C178 40 168 120 124 188 C86 240 40 268 0 268 C64 244 126 164 136 -30 Z" fill="#dc9f7b" opacity=".28"/>';
  g += '<ellipse cx="-96" cy="100" rx="34" ry="24" fill="#ee8f7c" opacity=".3"/><ellipse cx="96" cy="100" rx="34" ry="24" fill="#ee8f7c" opacity=".3"/>';
  if (o.hot) g += op(o.hot, '<ellipse cx="0" cy="-90" rx="140" ry="60" fill="#e0523c" opacity=".28"/><ellipse cx="-90" cy="96" rx="58" ry="46" fill="#e0523c" opacity=".3"/><ellipse cx="90" cy="96" rx="58" ry="46" fill="#e0523c" opacity=".3"/>');
  g += shape("M-172 -20 C-196 -150 -150 -250 0 -254 C150 -250 196 -150 172 -20 C164 -80 140 -130 60 -176 C30 -150 -60 -110 -120 -104 C-146 -84 -162 -60 -172 -20 Z", GH, true, 3.2) + P_("M56 -178 C70 -210 60 -236 30 -250 M-110 -190 C-60 -226 0 -224 30 -204 M100 -190 C130 -160 148 -130 156 -90 M-140 -130 C-90 -140 -30 -160 20 -190", GHL, 3.4);
  g += P_("M-150 -70 C" + f(-196 + sw) + " 0 " + f(-160 + sw) + " 70 " + f(-184 + sw * 1.6) + " 150", INK, 12) + P_("M-150 -70 C" + f(-196 + sw) + " 0 " + f(-160 + sw) + " 70 " + f(-184 + sw * 1.6) + " 150", GH, 8);
  [-1, 1].forEach(function (d) { g += P_("M" + d * 120 + " " + f(-48 + 2 * br) + " C" + d * 98 + " " + f(-76 + 6 * br) + " " + d * 62 + " " + f(-74 + 4 * br) + " " + d * 40 + " " + f(-60 - 14 * br), GH, 9); });
  g += eyeF(-78, 0, o.gx || 0, o.gy || 0, l, { ghost: 0 }) + eyeF(78, 0, o.gx || 0, o.gy || 0, l, { ghost: 0 });
  if (l < 0.9) [-1, 1].forEach(function (d) { var yy = 44 * l; g += P_("M" + d * 142 + " " + f(-4 + yy * 0.3) + " l" + d * 14 + " -12 M" + d * 130 + " " + f(-18 + yy * 0.7) + " l" + d * 12 + " -14 M" + d * 114 + " " + f(-28 + yy) + " l" + d * 8 + " -14", INK, 4); });
  g += P_("M-6 40 C-10 66 -24 84 -20 96 C-10 108 10 108 20 96 C24 86 16 78 12 70", INK, 2.8) + P_("M-11 98 q5 -5 8 2 M11 98 q-5 -5 -8 2", INK, 2);
  g += o.mouth === "o" ? E(0, 166, 21, 18, "#7a3a33", 3) + P_("M-22 160 C-10 144 10 144 22 160", LIPS, 7) : o.mouth === "sad" ? shape("M-38 176 C-18 158 -8 162 0 164 C8 162 18 158 38 176 C18 172 -18 172 -38 176 Z", LIPS, false, 2.4) + P_("M-30 178 C-10 170 10 170 30 178", LIPS, 6) : o.mouth === "flat" ? shape("M-38 166 C-18 154 -8 158 0 161 C8 158 18 154 38 166 C18 182 -18 182 -38 166 Z", LIPS, false, 2.4) + P_("M-36 167 C-12 164 12 164 36 167", "#8f3a42", 2.6) : shape("M-46 156 C-20 152 -8 156 0 159 C8 156 20 152 46 156 C24 188 -24 188 -46 156 Z", LIPS, false, 2.4) + P_("M-44 157 C-16 168 16 168 44 157", "#8f3a42", 2.6);
  if (o.swell) g += op(o.swell, '<ellipse cx="78" cy="2" rx="' + f(82 + 3 * Math.sin(t * 5)) + '" ry="56" fill="#d8483c" opacity=".35"/>' + shape("M6 -4 C22 -56 134 -56 148 -2 C140 18 20 18 6 -4 Z", "#e58f7c", true, 3) + shape("M10 2 C30 50 130 50 146 2 C120 20 40 20 10 2 Z", "#ea9f8a", false, 3) + P_("M8 2 C40 16 112 16 148 0", INK, 6));
  return G(x, y, s, g + (o.ex || ""));
}
// إيد بتشاور: الطرف عند (0,0)، الصباع لفوق. m=-1 معكوسة
function pointH(x, y, s, rot, m) {
  var g = shape("M-34 236 L-46 900 H112 L100 236 Z", PJ, true, 3.2) + R(-44, 224, 154, 36, PJD, 3, 12) + shape("M-22 100 C-46 118 -46 190 -28 232 H94 C108 196 110 130 98 104 Z", SKINB, false, 3.2);
  g += shape("M-19 130 L-18 14 C-17 -8 17 -8 18 14 L20 130 Z", SKINB, false, 3.2) + '<path d="M-15 126 H17 V136 H-15 Z" fill="' + SKINB + '"/>';
  [[22, 88, 27], [48, 94, 26], [73, 104, 24]].forEach(function (q) { g += R(q[0], q[1], q[2], 74, SKINB, 2.8, 13); });
  g += P_("M-26 176 C-6 158 30 162 44 180", INK, 3) + shape("M-30 186 C-10 160 34 160 46 178 C46 196 26 200 4 200 C-8 206 -24 206 -30 186 Z", SKINB, false, 2.8) + P_("M-10 52 q10 5 20 0 M-10 58 q10 5 20 0", "#c08a68", 2.2);
  g += shape("M-10 14 C-11 -12 -6 -22 0 -22 C6 -22 11 -12 10 14 C6 20 -6 20 -10 14 Z", MAUVE, false, 2.4) + P_("M-4 8 L-3 -10", "#e4b4dc", 3);
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(rot || 0) + ') scale(' + f(s * (m || 1)) + ' ' + f(s) + ')">' + g + '</g>';
}
// صباع كبير جاي من فوق وضفره عند (0,0)
function bigF(x, y, s, rot) { return G(x, y, s, shape("M-78 -560 L-74 -76 C-72 -12 -40 6 0 6 C40 6 72 -12 74 -76 L78 -560 Z", SKINB, false, 3.6) + '<path d="M40 -560 L44 -70 C42 -30 30 -8 10 4 C50 4 72 -14 74 -76 L78 -560 Z" fill="#dc9f7b" opacity=".35"/>' + P_("M-40 -210 q40 16 80 0 M-44 -226 q44 16 88 0", "#c08a68", 3) + shape("M-46 -104 C-48 -40 -36 22 0 24 C36 22 48 -40 46 -104 C30 -130 -30 -130 -46 -104 Z", MAUVE, false, 3.2) + P_("M-26 -96 C-30 -60 -26 -30 -16 -10", "#e4b4dc", 7) + P_("M-40 -106 C-20 -124 20 -124 40 -106", "#f3d3c4", 6), rot); }
function rod(x, y, s, a, col) { return G(x, y, s, R(-13, -6, 26, 12, col || BACT, 2, 6) + P_("M-7 -2 h8", "#cfe09a", 2.2), a); }
function wcell(x, y, s, t) { return G(x, y, s, circle(0, 0, 15, "#f7fbff", false, 2.4) + '<path d="M-6 -3 C-4 -9 6 -8 7 -2 C8 4 0 7 -5 4 C-8 2 -8 -1 -6 -3 Z" fill="#8d9fd0"/>'); }
function flake(x, y, s, a) { return G(x, y, s, shape("M-12 -5 L-2 -10 L11 -4 L8 7 L-7 9 Z", FLK, false, 1.8), a); }

// ══ قطاع المسام (السطح عند y=400). o: seb دهون 0..1، flk جلد ميت، plug سدة، bact عدد، cells (0..1 وصول)، sw ورم، h قبة، pus، red، burst، leak، brk كسر الكولاجين، dent ══
function SF(x, o) { return 400 + 5 * Math.sin(x / 90) - (o.h || 0) * Math.exp(-Math.pow((x - 320) / 125, 2)) + (o.dent || 0) * Math.exp(-Math.pow((x - 320) / 62, 2)); }
function sfBand(o, y0, y1, col, h, y1flat) { var a = [], b = []; for (var x = -300; x <= 940; x += 20) { a.push([x, SF(x, o) + y0]); b.unshift([x, y1flat ? y1 : SF(x, o) + y1]); } return shape(poly(a) + " L" + poly(b).slice(1) + " Z", col, h, 2.8); }
function folW(o) { var w = o.sw || 0, op_ = o.open == null ? 17 : o.open; return [[0, op_], [46, 20 + 40 * w], [110, 30 + 66 * w], [190, 34 + 56 * w], [270, 32 + 18 * w], [340, 36], [400, 46], [444, 34], [462, 0]]; }
function folD(o, inc) { var y0 = SF(320, o), W = folW(o), l = W.map(function (p) { return [320 - p[1] - (p[1] ? inc || 0 : 0), y0 + p[0] * (862 - y0) / 462]; }), r = W.slice(0, -1).reverse().map(function (p) { return [320 + p[1] + (inc || 0), y0 + p[0] * (862 - y0) / 462]; }); return smooth(l.concat(r)); }
function folIn(o, i, sp) { var W = folW(o), q = hash(i * 3 + 1), y = 14 + q * 430, k = 1; for (var j = 0; j < W.length - 1; j++) if (y >= W[j][0] && y <= W[j + 1][0]) { k = lerp(W[j][1], W[j + 1][1], (y - W[j][0]) / (W[j + 1][0] - W[j][0])); break; } var y0 = SF(320, o); return [320 + (hash(i * 7 + 2) * 2 - 1) * Math.max(0, k - 8), y0 + y * (862 - y0) / 462]; }
var VSL = [[[-120, 930], [60, 900], [150, 820], [130, 700], [170, 600], [140, 510]], [[760, 940], [600, 905], [540, 830], [560, 720], [610, 600], [590, 510]]];
var VBL = [[[-120, 990], [100, 965], [320, 985], [540, 960], [760, 990]]];
function burstPts(o) { var a = [], n = 7; for (var i = 0; i < 40; i++) { var an = 0.35 + hash(i + 9) * 2.45, r = 60 + hash(i + 40) * 190; a.push([Math.cos(an) * r * 1.15, Math.sin(an) * r, i]); } return a; }
function sec(t, o) {
  o = o || {}; var s = paper() + '<rect x="-600" y="-600" width="1840" height="1100" fill="#e3edee" opacity=".8"/>', i, x;
  s += sfBand(o, 0, 1500, "#f4cbb0", false, 1) + shape("M-300 900 C0 880 300 915 940 890 V1500 H-300 Z", "#f3d78e", true, 2.8);
  for (i = 0; i < 26; i++) s += '<circle cx="' + f(-100 + hash(i) * 840) + '" cy="' + f(1010 + hash(i + 7) * 130) + '" r="' + f(16 + hash(i + 3) * 14) + '" fill="#f8e5ac" stroke="#dcb867" stroke-width="2"/>';
  if (o.red) s += '<radialGradient id="rdG"><stop offset="0" stop-color="#d8382c" stop-opacity=".75"/><stop offset=".6" stop-color="#d8483c" stop-opacity=".4"/><stop offset="1" stop-color="#d8483c" stop-opacity="0"/></radialGradient>' + clipD((function () { var a = []; for (x = -300; x <= 940; x += 20) a.push([x, SF(x, o)]); return poly(a) + " V1500 H-300 Z"; })(), '<ellipse cx="320" cy="' + f(560 + 110 * (o.leak || 0)) + '" rx="' + f((250 + 90 * (o.leak || 0)) * (1 + 0.03 * Math.sin(t * 6))) + '" ry="' + f(240 + 150 * (o.leak || 0)) + '" fill="url(#rdG)" opacity="' + f(o.red) + '"/>');
  // ألياف الكولاجين
  for (i = 0; i < 9; i++) [0, 1].forEach(function (d) {
    var y = 500 + i * 46, P = [], x0 = d ? 420 : -60, bk = o.brk || 0; for (var j = 0; j <= 8; j++) P.push([x0 + j * 36, y + 9 * Math.sin(j * 1.1 + i) + (d ? 0 : 4)]);
    if (bk > 0) { var near = d ? P.slice(0, 5) : P.slice(4), far = d ? P.slice(4) : P.slice(0, 5); s += P_(smooth(far), "#e0a486", 5); if (i % 2) s += '<g transform="rotate(' + f((d ? 1 : -1) * 30 * bk) + ' ' + f(far[d ? 0 : 4][0]) + ' ' + f(far[0][1]) + ')">' + P_(smooth(near.slice(d ? 2 : 0, d ? 5 : 3)), "#c4604c", 5) + '</g>'; } else s += P_(smooth(P), "#e0a486", 5);
  });
  VBL.forEach(function (P) { s += tube(crv(P, 24), 22, "#6f7fb5"); });
  VSL.forEach(function (P, j) { s += tube(crv(P, 24), 20 + 8 * (o.red || 0), "#c9483c") + flow(crv(P, 24), t + j * 0.4, 8, "#f0a08e", 0.25, 5, 1, "#7c241b"); });
  // الغدة الدهنية
  s += tube([[350, 610], [400, 625], [452, 648]], 30, WALL) + tube([[350, 610], [400, 625], [452, 648]], 14, SEB);
  [[462, 620], [498, 646], [494, 690], [456, 700], [440, 662]].forEach(function (c, k) { s += circle(c[0], c[1], 30 + 1.2 * Math.sin(t * 4 + k), "#f6dc8c", true, 2.6); }); s += circle(468, 660, 24, SEB, false, 0);
  s += o.seb !== 0 ? flow([[466, 660], [430, 636], [380, 618], [334, 608]], t, 4, SEB, 0.3, 7, 1, "#9a7420") : "";
  // المسام
  s += '<path d="' + folD(o, 9) + '" fill="' + WALL + '" stroke="' + INK + '" stroke-width="22" stroke-linejoin="round"/><path d="' + folD(o, 9) + '" fill="' + WALL + '" stroke="' + WALL + '" stroke-width="16" stroke-linejoin="round"/>';
  s += '<path d="' + folD(o) + '" fill="#a9634d" stroke="' + INK + '" stroke-width="2.4"/>';
  s += E(320, 850, 26, 20, "#4a3020", 2.4);
  var hx = o.sw ? 22 * o.sw : 0, hair = "M320 846 C" + f(318 + hx) + " 700 " + f(322 - hx) + " 560 320 " + f(SF(320, o) + 6) + (o.nohair ? "" : " C320 " + f(SF(320, o) - 60) + " 338 " + f(SF(320, o) - 130) + " 372 " + f(SF(320, o) - 190));
  var ins = "", m = Math.round(70 * (o.seb || 0)); for (i = 0; i < m; i++) { var p = folIn(o, i); ins += circle(p[0] + 2 * Math.sin(t * 2 + i), p[1], 9 + hash(i) * 7, i % 3 ? SEB : "#f7d978", false, 1.6); }
  if (o.pus) { var top = SF(320, o), lv = lerp(862, top - 10, o.pus); ins += '<rect x="100" y="' + f(lv) + '" width="440" height="700" fill="' + PUS + '" opacity=".95"/>'; for (i = 0; i < 46; i++) { p = folIn(o, i + 90); if (p[1] > lv) ins += circle(p[0] + 2 * Math.sin(t * 2 + i), p[1] + 2 * Math.cos(t * 1.7 + i), 8 + hash(i) * 6, i % 2 ? "#fffbe6" : PUSD, false, 1.6); } }
  ins += P_(hair, INK, 13) + P_(hair, "#4a3020", 9);
  m = Math.round(34 * (o.flk || 0)); for (i = 0; i < m; i++) { p = folIn(o, i + 200); ins += flake(p[0], p[1], 1, hash(i) * 180 + 10 * Math.sin(t + i)); }
  m = Math.round(o.bact || 0); for (i = 0; i < m; i++) { p = folIn(o, i + 300); ins += rod(p[0] + 4 * Math.sin(t * 3 + i), p[1] + 4 * Math.cos(t * 2.4 + i), 1, hash(i) * 360 + 14 * Math.sin(t * 4 + i)); }
  if (o.cells) for (i = 0; i < 16; i++) { p = folIn(o, i + 420); if (o.cells > 0.55 + 0.4 * hash(i)) ins += wcell(p[0] + 3 * Math.sin(t * 3 + i), p[1] + 3 * Math.cos(t * 2 + i), 0.95, t); }
  s += clipD(folD(o), ins);
  // خلايا المناعة وهي جاية من الدم
  if (o.cells) for (i = 0; i < 26; i++) { var V = VSL[i % 2], q = wrap(t * 0.32 + hash(i), 0, 1), a_ = along(crv(V, 24), 0.25 + 0.7 * hash(i + 5)), e = folIn(o, i + 420); s += op(clamp(o.cells * 2) * Math.sin(q * 3.14), wcell(lerp(a_[0], e[0] + (i % 2 ? 34 : -34), q), lerp(a_[1], e[1], q) + 8 * Math.sin(t * 5 + i), 1.05, t)); }
  // البشرة
  s += (function () { var a = [], b = [], c = [], e = [], op1 = o.dome ? 0 : (folW(o)[0][1] + 8); for (x = -300; x <= 320 - op1; x += 10) { a.push([x, SF(x, o)]); b.unshift([x, SF(x, o) + 36]); } for (x = 320 + op1; x <= 940; x += 10) { c.push([x, SF(x, o)]); e.unshift([x, SF(x, o) + 36]); } var D = function (A, B) { return poly(A) + " L" + poly(B).slice(1) + " Z"; }, col = mix("#f8dcc3", "#ef9a86", clamp((o.red || 0) * 0.6)); return o.dome ? shape(D(a.concat(c), e.concat(b)), col, false, 2.8) + op(o.dome, E(320, SF(320, o) + 16, 60, 26, PUS, 2.4) + E(306, SF(320, o) + 9, 16, 6, "#fff", 0)) : shape(D(a, b), col, false, 2.8) + shape(D(c, e), col, false, 2.8); })();
  if (!o.nohair) { var hy = SF(320, o), hd = "M320 " + f(hy + 10) + " C320 " + f(hy - 60) + " 338 " + f(hy - 130) + " 372 " + f(hy - 190); s += P_(hd, INK, 13) + P_(hd, "#4a3020", 9); }
  if (o.dome) s += P_("M326 " + f(SF(320, o) + 2) + " C332 " + f(SF(320, o) - 40) + " 346 " + f(SF(320, o) - 70) + " 372 " + f(SF(320, o) - 96), INK, 11) + P_("M326 " + f(SF(320, o) + 2) + " C332 " + f(SF(320, o) - 40) + " 346 " + f(SF(320, o) - 70) + " 372 " + f(SF(320, o) - 96), "#4a3020", 7);
  if (o.plug) s += op(o.plug, E(320, SF(320, o) + 6, 26, 17, "#d9b14a", 2.6) + flake(308, SF(320, o) + 2, 1, 20) + flake(330, SF(320, o) + 8, 0.9, 80));
  // انفجار الجدار لجوه
  if (o.burst) { var bk_ = ease(o.burst), lk = o.leak || 0, y0 = 640;
    [[-1, 238], [1, 402]].forEach(function (d) { s += G(d[1], y0, bk_, shape("M0 -52 L" + 26 * d[0] + " -30 L" + 72 * d[0] + " -58 L" + 60 * d[0] + " -14 L" + 112 * d[0] + " 4 L" + 66 * d[0] + " 26 L" + 84 * d[0] + " 72 L" + 34 * d[0] + " 42 L" + 6 * d[0] + " 62 L" + -20 * d[0] + " 6 Z", PUS, false, 3.2)); });
    burstPts().forEach(function (q) { var kk = clamp(bk_ * 0.45 + lk * 0.75 - hash(q[2]) * 0.2), px = 320 + q[0] * kk * 1.35 + 3 * Math.sin(t * 3 + q[2]), py = y0 + q[1] * kk * 1.25; if (kk > 0.12 && Math.abs(px - 320) > 40) s += q[2] % 3 === 0 ? rod(px, py, 1.05, hash(q[2]) * 360) : q[2] % 3 === 1 ? circle(px, py, 12, SEB, false, 2) : circle(px, py, 10, PUS, false, 2); });
  }
  return s;
}
// جوه المسام: نفق
function tunnel(t, n, z) { var s = '<rect x="-600" y="-600" width="1840" height="2300" fill="#d98d74"/>', i, j; for (i = 7; i >= 1; i--) { var r = i * 92 * (z || 1), c = mix("#7d3c30", "#eab79c", i / 7); s += E(320, 540, r * 1.0, r * 1.18, c, 3); for (j = 0; j < 10; j++) { var a = j / 10 * 6.283 + i * 0.4; s += P_("M" + f(320 + Math.cos(a) * r) + " " + f(540 + Math.sin(a) * r * 1.18) + " L" + f(320 + Math.cos(a) * r * 0.86) + " " + f(540 + Math.sin(a) * r * 1.0), INK, 2, ' opacity=".5"'); } }
  var g = ""; for (i = 0; i < 90; i++) { var a1 = hash(i) * 6.283, rr = Math.sqrt(hash(i + 50)) * 290; g += circle(320 + Math.cos(a1) * rr, 560 + Math.sin(a1) * rr * 1.1 + 3 * Math.sin(t * 2 + i), 26 + hash(i + 9) * 18, i % 3 ? SEB : "#f7d978", false, 2.4); if (i % 6 === 0) g += flake(320 + Math.cos(a1) * rr, 560 + Math.sin(a1) * rr, 2.2, i * 40); }
  s += g + P_("M330 560 C350 300 420 60 520 -200", INK, 66) + P_("M330 560 C350 300 420 60 520 -200", "#4a3020", 58) + P_("M316 540 C336 300 400 60 500 -200", "#7a5638", 8);
  for (i = 0; i < n; i++) { a1 = hash(i + 700) * 6.283; rr = Math.sqrt(hash(i + 750)) * 300; var age = clamp(n - i); s += rod(320 + Math.cos(a1) * rr + 8 * Math.sin(t * 3 + i), 560 + Math.sin(a1) * rr * 1.15 + 8 * Math.cos(t * 2.6 + i), 2.5 * age, hash(i) * 360 + 16 * Math.sin(t * 4 + i)); }
  return s; }
function cheek(t, o, inner) { return '<rect x="-400" y="-400" width="800" height="800" fill="' + SKINB + '"/><ellipse cx="0" cy="20" rx="230" ry="190" fill="#ee9f86" opacity=".22"/>' + P_("M-190 -150 q14 -8 26 0 M150 -120 q12 -8 24 0 M-150 120 q14 -8 26 0 M170 110 q12 -8 22 0", "#d99a7a", 3) + inner; }
function cal(x, y, s, txt, k, top) { return pbub(x, y, k, G(0, 0, s, card(-62, -62, 124, 124) + R(-62, -62, 124, 36, ORANGE, 2.6, 12) + T(top || "يوم", 0, -36, 26, "#fff", 800) + T(txt, 0, 38, 54, INK, 900))); }
function iceB(x, y, s, t) { return G(x, y, s, shape("M-92 -40 C-110 30 -70 84 0 86 C74 84 108 30 92 -40 C70 -84 40 -70 26 -96 L-26 -96 C-40 -70 -72 -84 -92 -40 Z", "#f4f7f7", true, 3.4) + E(0, -94, 30, 11, "#7fb0c8", 2.6) + [[-44, 10, 8], [4, -14, -10], [40, 22, 14], [-8, 44, 4]].map(function (q) { return G(q[0], q[1], 1, R(-20, -20, 40, 40, "#bfe3f2", 2.6, 6) + P_("M-11 -9 L4 -12", "#fff", 4), q[2]); }).join("") + P_("M-80 -30 C-50 -44 50 -44 80 -30", "#7fb0c8", 3)); }
function snow(x, y, r, a) { var g = ""; for (var i = 0; i < 6; i++) g += '<g transform="rotate(' + i * 60 + ')">' + P_("M0 0 V-" + r + " M0 -" + f(r * 0.6) + " l-" + f(r * 0.25) + " -" + f(r * 0.25) + " M0 -" + f(r * 0.6) + " l" + f(r * 0.25) + " -" + f(r * 0.25), "#4f9fc4", 4) + '</g>'; return G(x, y, 1, g, a); }
function ambul(x, y, s, t) { var on = Math.sin(t * 12) > 0; return G(x, y, s, '<circle cx="-20" cy="-190" r="60" fill="' + (on ? "#e0424b" : "#4f7fd0") + '" opacity=".3"/>' + R(-34, -186, 40, 24, on ? "#e0424b" : "#4f7fd0", 2.6, 6) + shape("M-190 -160 H70 L150 -90 L196 -78 V0 H-190 Z", "#fbf8f0", true, 3.4) + shape("M80 -146 L138 -92 H80 Z", "#bfe3f2", false, 3) + R(-190, -62, 386, 18, "#d8483c", 0) + P_("M-90 -142 V-82 M-120 -112 H-60", "#d8483c", 15) + circle(-110, 4, 32, "#33373d", false, 3) + circle(-110, 4, 13, STEEL, false, 2) + circle(116, 4, 32, "#33373d", false, 3) + circle(116, 4, 13, STEEL, false, 2)); }
function therm(x, y, s, k) { return G(x, y, s, R(-20, -190, 40, 200, "#f8f2e4", 3.2, 20) + R(-9, -20 - 150 * k, 18, 60 + 150 * k, "#d8382c", 0, 8) + circle(0, 30, 34, "#d8382c", false, 3.2) + [0, 1, 2, 3, 4].map(function (i) { return line(22, -30 - i * 34, 38, -30 - i * 34, INK, 3); }).join("")); }
function syr(x, y, s, rot, k) { return G(x, y, s, line(0, 0, 0, -70, INK, 5) + R(-11, -92, 22, 24, "#8a9aa5", 2.6, 4) + R(-22, -240, 44, 150, "#eef5f8", 3.2, 6) + R(-19, f(-94 - 130 * (1 - k)), 38, f(130 * (1 - k)), "#7fc0d8", 0) + R(-19, -104 - 130 * (1 - k), 38, 10, INK, 0) + line(0, -104 - 130 * (1 - k), 0, -290 - 80 * (1 - k), "#8a9aa5", 9) + R(-28, -300 - 80 * (1 - k), 56, 13, "#8a9aa5", 2.6, 5) + R(-34, -246, 68, 12, "#8a9aa5", 2.6, 5) + [0, 1, 2, 3].map(function (i) { return line(6, -120 - i * 28, 20, -120 - i * 28, INK, 2.4); }).join(""), rot); }
// دكتور الجلدية: فكري بالبالطو من قدام
function docF(x, y, s, t, o) { var g = withV("#3a2a20", "#f3f0e6", function () { return faceE(0, 0, 1, t, o || {}); }); g += shape("M-190 -110 C-216 -210 -170 -290 -130 -270 C-110 -320 -60 -300 -40 -310 C0 -340 40 -300 70 -308 C110 -310 130 -270 160 -262 C206 -220 200 -150 188 -100 C170 -140 150 -170 120 -176 C80 -150 -60 -140 -110 -178 C-150 -160 -170 -140 -190 -110 Z", "#3a2a20", true, 3); [-1, 1].forEach(function (d) { g += '<circle cx="' + 86 * d + '" cy="0" r="66" fill="#fff" fill-opacity=".12" stroke="' + INK + '" stroke-width="7"/>'; }); g += line(-20, -4, 20, -4, INK, 7) + P_("M-90 360 C-96 480 -40 520 -10 520 M90 360 C96 440 80 480 60 500", "#4a5360", 11) + circle(60, 516, 22, STEEL, false, 3); return G(x, y, s, g); }
// الموسيقار سكريابين: شنب طويل ودقن صغيرة
function scri(x, y, s, t, o) { var H = "#6a4c33", g = withV(H, "#2f2f38", function () { return faceE(0, 0, 1, t, { mouth: "flat", gx: 0.25 * Math.sin(t * 1.2), lid: 0.2 }); }); g += shape("M-190 -40 C-216 -170 -160 -292 0 -292 C160 -292 216 -170 190 -40 C176 -90 170 -140 130 -176 C60 -200 -60 -200 -130 -176 C-170 -140 -176 -90 -190 -40 Z", H, true, 3) + P_("M-110 -190 C-90 -240 -50 -262 -20 -270 M-40 -196 C-30 -240 0 -262 20 -272 M50 -194 C56 -230 70 -250 90 -258 M116 -180 C124 -204 134 -214 144 -220", "#93704f", 4); g += shape("M0 334 L-60 322 L-60 384 L0 356 L60 384 L60 322 Z", "#f6f1e4", false, 3) + shape("M-150 380 L-40 372 L0 560 L40 372 L150 380 L60 800 H-60 Z", "#f6f1e4", false, 3); g += shape("M0 136 C-30 126 -84 134 -140 104 C-120 160 -50 172 0 152 C50 172 120 160 140 104 C84 134 30 126 0 136 Z", H, true, 3) + shape("M-34 208 C-20 200 20 200 34 208 C36 260 16 306 0 312 C-16 306 -36 260 -34 208 Z", H, true, 3); return G(x, y, s, g + (o && o.ex || "")); }
// ══ رسومات فيلر الشفايف: قطاع الشفة lipSec()، شبكة الجل net()، الست رقم ٢ من قدام wF()، شفايف lipsF()، شريان ves() ══
var HR3 = "#2b1d16", HR3D = "#4a3226", HR3L = "#6a4a38", SW3 = "#cf7f86", SW3D = "#ad6068", GEL = "#a9dde6", GELD = "#3f93a8", WAT = "#6db4dd", LIPC = "#cf6a6c", LIPD = "#a8434c", GLOVE = "#7fa9cf", MUSM = "#c8695a", ENZ = "#7ea04a";
function bgC(c) { return '<rect x="-600" y="-600" width="1840" height="2300" fill="' + c + '"/>'; }
function lb(px, py, lx, ly, text, col, k, sz) { k = clamp(k); if (k <= 0) return ""; var z = sz || 34, up = ly < py; return line(px, py, lerp(px, lx, k), lerp(py, ly + (up ? 12 : -z * 0.9), k), INK, 2.6) + circle(px, py, 6, col, false, 1.8) + op((k - 0.5) * 2, '<g stroke="#f8f2e4" stroke-width="9" stroke-linejoin="round" paint-order="stroke">' + T(text, lx, ly, z, col, 900) + '</g>'); }
function magnL(x, y, r, inner, k, tx, ty) { var kk = clamp(k * 1.5); return (kk > 0 && tx != null ? P_("M" + f(tx) + " " + f(ty) + " L" + f(lerp(tx, x, kk)) + " " + f(lerp(ty, y, kk)), INK, 3.4, ' stroke-dasharray="9 8"') + circle(tx, ty, 9, "none", false, 3.4) : "") + inset(x, y, r, inner, k - 0.2) + (k > 0.4 ? circle(x, y, r, "none", false, 6) : ""); }

// ── شفايف من قدام (النص عند خط الشفة، العرض ±230). o: p امتلاء 0..1.2، c ركن الفم (سالب ابتسامة)، col، open، sw ──
function lipsD(p, c, o) { var hu = 48 + 48 * p, hl = 58 + 58 * p, w = 226 + 10 * p, q = o || 0;
  return { u: "M" + -w + " " + c + " C-150 " + f(-hu * 0.7) + " -76 " + f(-hu * 1.3) + " -40 " + f(-hu * 1.14) + " C-18 " + f(-hu * 1.04) + " -10 " + f(-hu * 0.88) + " 0 " + f(-hu * 0.86) + " C10 " + f(-hu * 0.88) + " 18 " + f(-hu * 1.04) + " 40 " + f(-hu * 1.14) + " C76 " + f(-hu * 1.3) + " 150 " + f(-hu * 0.7) + " " + w + " " + c + " C130 " + f(4 - q) + " 60 " + f(-4 - q) + " 0 " + f(8 - q) + " C-60 " + f(-4 - q) + " -130 " + f(4 - q) + " " + -w + " " + c + " Z",
    l: "M" + -w + " " + c + " C-130 " + f(4 + q) + " -60 " + f(-4 + q) + " 0 " + f(8 + q) + " C60 " + f(-4 + q) + " 130 " + f(4 + q) + " " + w + " " + c + " C160 " + f(hl * 0.95 + q) + " 74 " + f(hl * 1.3 + q) + " 0 " + f(hl * 1.3 + q) + " C-74 " + f(hl * 1.3 + q) + " -160 " + f(hl * 0.95 + q) + " " + -w + " " + c + " Z", hu: hu, hl: hl }; }
function lipsF(x, y, s, o) {
  o = o || {}; var p = o.p || 0, c = o.c || 0, D = lipsD(p, c, o.open), col = o.col || LIPC, w = o.sw || 4, g = "";
  if (o.open) g += shape("M-200 " + c + " C-120 " + -o.open + " 120 " + -o.open + " 200 " + c + " C120 " + f(o.open + 14) + " -120 " + f(o.open + 14) + " -200 " + c + " Z", "#6e2a2c", false, w);
  g += shape(D.u, col, false, w) + shape(D.l, col, false, w);
  g += '<path d="' + D.u + '" fill="' + LIPD + '" opacity=".28"/>';
  for (var i = -5; i <= 5; i++) { if (!i) continue; g += P_("M" + i * 30 + " " + f(16 + (o.open || 0)) + " q" + i * 1.6 + " " + f(D.hl * 0.36) + " " + i * 1.2 + " " + f(D.hl * 0.62), LIPD, w * 0.5, ' opacity=".45"') + P_("M" + i * 28 + " " + f(-6 - (o.open || 0)) + " q" + i + " " + f(-D.hu * 0.22) + " " + i * 1.4 + " " + f(-D.hu * 0.42), LIPD, w * 0.5, ' opacity=".45"'); }
  g += P_("M-70 " + f(D.hl * 0.62 + (o.open || 0)) + " C-30 " + f(D.hl * 0.78 + (o.open || 0)) + " 20 " + f(D.hl * 0.78 + (o.open || 0)) + " 56 " + f(D.hl * 0.64 + (o.open || 0)), "#fbe3dc", w * (1.6 + 1.6 * p), ' opacity=".75"');
  if (o.patch) g += clipD(D.u + " " + D.l, o.patch);
  return G(x, y, s, g + (o.ex ? o.ex(D) : ""));
}
// ── الست رقم ٢ من قدام (الأصل بين العينين). o: gx gy lid brow، p امتلاء الشفايف، red احمرار حواليها، c، open، patch، ex ──
function wF(x, y, s, t, o) {
  o = o || {}; var g = "", l = o.lid || 0, br = o.brow || 0, sw = 4 * Math.sin(t * 1.5), bl = Math.sin(t * 1.1 + 1) > 0.985 ? 0.9 : l;
  // شعر طويل مفرود نازل ورا الكتاف
  g += shape("M0 -276 C-140 -280 -214 -180 -210 -40 C-212 120 " + f(-222 + sw) + " 300 " + f(-214 + sw) + " 640 L" + f(214 - sw) + " 640 C" + f(222 - sw) + " 300 212 120 210 -40 C214 -180 140 -280 0 -276 Z", HR3, true, 3.4);

  g += shape("M-280 620 C-270 440 -180 380 -76 356 L76 356 C180 380 270 440 280 620 L280 1100 L-280 1100 Z", SW3, true, 3.4);
  g += shape("M-54 214 L-60 352 C-50 400 -20 436 0 470 C20 436 50 400 60 352 L54 214 Z", SKINS, false, 3) + shape("M-62 340 L-100 366 L-34 470 L0 500 L0 468 C-30 430 -56 392 -62 340 Z M62 340 L100 366 L34 470 L0 500 L0 468 C30 430 56 392 62 340 Z", SW3D, false, 3);
  [-1, 1].forEach(function (d) { g += '<g transform="scale(' + d + ' 1)">' + shape("M150 60 C186 120 " + f(204 + sw * d) + " 300 " + f(190 + sw * d) + " 610 C168 630 140 628 122 606 C138 430 150 300 128 190 Z", HR3, true, 3) + P_("M164 130 C182 260 178 420 166 600 M150 200 C160 330 156 460 144 600", HR3L, 3) + '</g>'; });
  [-1, 1].forEach(function (d) { g += '<g transform="scale(' + d + ' 1)">' + shape("M162 -14 C190 -36 206 -14 198 20 C193 54 180 72 162 62 Z", SKINB, false, 3) + circle(180, 74, 12, "#f8f3e6", false, 2.6) + circle(176, 70, 3.4, "#fff", false, 0) + '</g>'; });
  g += shape("M-166 -70 C-176 40 -166 120 -122 190 C-84 244 -40 272 0 272 C40 272 84 244 122 190 C166 120 176 40 166 -70 C158 -204 -158 -204 -166 -70 Z", SKINB, false, 3.4);
  g += '<path d="M166 -70 C176 40 166 120 122 190 C84 244 40 272 0 272 C64 246 126 164 136 -30 Z" fill="#dc9f7b" opacity=".28"/><ellipse cx="-100" cy="92" rx="34" ry="24" fill="#ee8f7c" opacity=".32"/><ellipse cx="100" cy="92" rx="34" ry="24" fill="#ee8f7c" opacity=".32"/>';
  g += shape("M-172 -10 C-200 -150 -140 -262 10 -262 C150 -258 200 -150 172 -10 C166 -80 146 -130 86 -178 C40 -120 -60 -92 -126 -84 C-150 -70 -164 -44 -172 -10 Z", HR3, true, 3.2) + P_("M86 -178 C50 -150 -20 -138 -90 -128 M96 -206 C40 -226 -40 -214 -110 -176 M110 -190 C136 -160 152 -120 158 -80", HR3L, 4) + P_("M60 -210 C20 -190 -50 -170 -120 -140", HR3D, 3.4);
  [-1, 1].forEach(function (d) { g += P_("M" + d * 120 + " " + f(-46 + 6 * br) + " C" + d * 98 + " " + f(-76 + 2 * br) + " " + d * 62 + " " + f(-74 - 4 * br) + " " + d * 40 + " " + f(-58 - 16 * br), HR3D, 8.5); });
  g += eyeF(-78, 0, o.gx || 0, o.gy || 0, bl, { ghost: 0 }) + eyeF(78, 0, o.gx || 0, o.gy || 0, bl, { ghost: 0 });
  if (bl < 0.9) [-1, 1].forEach(function (d) { var yy = 44 * bl; g += P_("M" + d * 142 + " " + f(-4 + yy * 0.3) + " l" + d * 14 + " -12 M" + d * 130 + " " + f(-18 + yy * 0.7) + " l" + d * 12 + " -14 M" + d * 114 + " " + f(-28 + yy) + " l" + d * 8 + " -14", INK, 4); });
  g += P_("M-6 40 C-10 62 -24 78 -20 90 C-10 101 10 101 20 90 C24 80 16 74 12 66", INK, 2.8) + P_("M-11 92 q5 -5 8 2 M11 92 q-5 -5 -8 2", INK, 2);
  if (o.red) g += op(o.red, '<ellipse cx="0" cy="162" rx="' + f(88 + 3 * Math.sin(t * 5)) + '" ry="52" fill="#d8483c" opacity=".3"/>');
  g += lipsF(0, 164, 0.27, { p: o.p || 0, c: o.c == null ? -16 : o.c, open: o.open, col: o.lcol, patch: o.patch, sw: 9 });
  return G(x, y, s, g + (o.ex || ""));
}

// ── سلسلة حمض الهيالورونيك: خيط بحبات متبادلة ──
function chain(P, n, r, k, col) { k = k == null ? 1 : clamp(k); if (k <= 0) return ""; var Q = [], s = "", i, m = 26; for (i = 0; i <= m; i++) Q.push(along(P, i / m * k)); s += P_(poly(Q), INK, r * 1.05) + P_(poly(Q), col || BLUE, r * 0.62); for (i = 0; i < n; i++) if (i / (n - 1) <= k) { var q = along(P, i / (n - 1)); s += i % 2 ? circle(q[0], q[1], r, "#f0b25a", false, r * 0.22) : hex(q[0], q[1], r * 1.12, "#7fb3d5", r * 0.22); } return s; }
function hex(x, y, r, col, w) { var P = []; for (var i = 0; i < 6; i++) P.push([x + r * Math.cos(i * Math.PI / 3), y + r * Math.sin(i * Math.PI / 3)]); return shape(poly(P) + " Z", col, false, w); }
function wavy(x0, x1, y, amp, wl, ph) { var P = []; for (var i = 0; i <= 24; i++) { var x = lerp(x0, x1, i / 24); P.push([x, y + amp * Math.sin(x / wl + ph)]); } return P; }
// مقص الإنزيم: وش مبتسم على شكل باك-مان أخضر بيقفل بقه
function enz(x, y, s, t, rot, open) { var a = (open == null ? 0.18 + 0.3 * Math.abs(Math.sin(t * 7)) : open) * 1.6, r = 34, c = Math.cos(a), n = Math.sin(a); return G(x, y, s, '<path d="M0 0 L' + f(r * c) + ' ' + f(-r * n) + ' A' + r + ' ' + r + ' 0 1 0 ' + f(r * c) + ' ' + f(r * n) + ' Z" fill="' + ENZ + '" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/>' + '<path d="M-22 10 a24 24 0 0 0 18 15" stroke="#b9d28a" stroke-width="5" fill="none" stroke-linecap="round"/>' + circle(-4, -17, 5, INK, false, 0), rot || 0); }
// ── شبكة الجل: 5 خيوط ووصلات. o: x وصلات 0..1، cut تقطيع 0..1، wat مية 0..1، sep تباعد الخيوط ──
var NY = [-128, -64, 0, 64, 128];
function net(x, y, s, t, o) {
  o = o || {}; var g = "", X = o.x == null ? 1 : o.x, cut = o.cut || 0, wat = o.wat || 0, i, j, hw = o.hw || 210;
  function yy(i, px) { return NY[i] * (1 + 0.12 * (o.puff || 0)) + 13 * Math.sin(px / 46 + i * 1.9 + t * (X > 0.9 && !cut ? 0.5 : 1.3)); }
  if (o.gel) g += op(o.gel, '<path d="M-' + (hw + 34) + ' -20 C-' + (hw + 40) + ' -170 -120 -196 0 -190 C130 -196 ' + (hw + 44) + ' -160 ' + (hw + 34) + ' 0 C' + (hw + 40) + ' 160 120 194 0 190 C-130 196 -' + (hw + 46) + ' 150 -' + (hw + 34) + ' -20 Z" fill="' + GEL + '" fill-opacity=".6" stroke="' + GELD + '" stroke-width="6"/>' + P_("M-150 -150 C-90 -172 -20 -174 40 -170", "#fff", 10));
  for (i = 0; i < 4; i++) for (j = 0; j < 6; j++) { if ((i + j) % 2) continue; var k = pop(clamp(X * 13 - (i * 3 + j / 2)) * 0.4), kc = clamp(cut * 14 - hash(i * 7 + j) * 8.5); if (k <= 0 || kc >= 1) continue; var px = -hw + 30 + j * (2 * hw - 60) / 5, a = yy(i, px), b = yy(i + 1, px); g += op(1 - kc, line(px, a, px, lerp(a, b, clamp(k)), INK, 13) + line(px, a, px, lerp(a, b, clamp(k)), ORANGE, 8)); }
  for (i = 0; i < 5; i++) for (j = 0; j < 6; j++) { var q = clamp(cut * 9 - hash(i * 5 + j + 40) * 7), x0 = -hw + j * 2 * hw / 6, x1 = x0 + 2 * hw / 6 - (cut > 0 ? 12 * clamp(cut * 6 - i) : 0), P = []; if (q >= 1) continue; for (var m = 0; m <= 4; m++) { var pxx = lerp(x0, x1, m / 4); P.push([pxx, yy(i, pxx) + q * 40]); } g += op(1 - q, chain(P, 4, 8.5)); }
  if (wat > 0) for (i = 0; i < 4; i++) for (j = 0; j < 5; j++) { var kw = clamp(wat * 20 - (i * 5 + j)); if (kw <= 0 || (cut && hash(i + j * 3) < cut * 1.2)) continue; var wx = -hw + 60 + j * (2 * hw - 90) / 4.4 + (i % 2) * 16, wy = (yy(i, wx) + yy(i + 1, wx)) / 2; g += dropS(wx, wy + 2, 0.62 * kw * (1 + 0.06 * Math.sin(t * 4 + i + j)), WAT); }
  return G(x, y, s, g);
}

// ══ قطاع الشفتين من الجنب، الوش لليمين. o: v انتفاخ 0..1.2، g حجم الجل 0..1، ves توسيع الشعيرات، fl سوايل، red، wat، hole، rad ══
function UPL(v) { return [[300, 232], [400, 236], [446, 262], [440, 322], [452, 384], [476 + 12 * v, 430 - 8 * v], [522 + 48 * v, 452 - 20 * v], [548 + 78 * v, 502 - 8 * v], [538 + 68 * v, 550 + 12 * v], [498 + 32 * v, 576 + 14 * v], [440, 580 + 8 * v], [396, 560], [372, 480], [356, 380], [336, 290]]; }
function LOL(v) { return [[398, 604], [440, 598 + 8 * v], [498 + 30 * v, 604 + 12 * v], [532 + 58 * v, 640 + 8 * v], [526 + 54 * v, 690 + 14 * v], [480 + 16 * v, 734 + 8 * v], [440, 780], [438, 824], [472, 890], [492, 970], [470, 1060], [440, 1180], [320, 1180], [334, 900], [352, 780], [374, 690]]; }
function closed(P) { var n = P.length, d = "M" + f(P[0][0]) + " " + f(P[0][1]); for (var i = 0; i < n; i++) { var a = P[(i + n - 1) % n], b = P[i], c = P[(i + 1) % n], e = P[(i + 2) % n]; d += " C" + f(b[0] + (c[0] - a[0]) / 6) + " " + f(b[1] + (c[1] - a[1]) / 6) + " " + f(c[0] - (e[0] - b[0]) / 6) + " " + f(c[1] - (e[1] - b[1]) / 6) + " " + f(c[0]) + " " + f(c[1]); } return d + " Z"; }
function GC(v) { return [496 + 46 * v, 508 - 2 * v]; }     // مركز الجل في الشفة اللي فوق
function gelB(x, y, r, t) { var P = []; for (var i = 0; i < 9; i++) { var a = i / 9 * 6.283, q = r * (1 + 0.1 * Math.sin(i * 2.3 + t * 1.4)); P.push([x + Math.cos(a) * q * 1.12, y + Math.sin(a) * q * 0.92]); } var d = closed(P), s = '<path d="' + d + '" fill="' + GEL + '" fill-opacity=".93" stroke="' + GELD + '" stroke-width="3.4"/>', n = ""; for (i = -4; i <= 4; i++) n += P_(poly(wavy(x - r * 1.3, x + r * 1.3, y + i * r * 0.27, r * 0.05, r * 0.2, i + t * 0.6)), BLUE, 2) + (i < 4 ? [-3, -1, 1, 3].map(function (j) { var xx = x + (j + (i & 1)) * r * 0.28; return line(xx, y + i * r * 0.27, xx, y + (i + 1) * r * 0.27, ORANGE, 2); }).join("") : ""); return s + clipD(d, n) + P_("M" + f(x - r * 0.62) + " " + f(y - r * 0.46) + " q" + f(r * 0.2) + " " + f(-r * 0.22) + " " + f(r * 0.46) + " " + f(-r * 0.24), "#fff", 4.4); }
var CAPS = function (v) { return [[[425, 545], [452, 556], [486 + 22 * v, 556 + 10 * v], [520 + 50 * v, 536 + 6 * v]], [[425, 545], [440, 520], [454 + 4 * v, 470], [500 + 40 * v, 464 - 16 * v], [528 + 60 * v, 488 - 10 * v]], [[428, 640], [462, 636], [498 + 30 * v, 634 + 10 * v]], [[428, 640], [452, 680], [492 + 20 * v, 700 + 8 * v]]]; };
function lipSec(t, o) {
  o = o || {}; var v = o.v || 0, U = UPL(v), L = LOL(v), du = closed(U), dl = closed(L), s = paper() + bgC("#e3edee"), i, gw = o.g || 0;
  // المناخير والوش من ورا
  s += shape("M-300 -400 H470 C470 -200 500 -60 566 60 C612 120 616 176 572 206 C530 226 488 214 446 262 C400 290 330 250 300 232 L-300 260 Z", SKINB, true, 3.4) + P_("M552 178 C536 164 508 168 500 190", INK, 3.4);
  // تجويف الفم والعضم والسنان
  s += R(-300, 236, 640, 960, "#a8545a", 0) + shape("M-300 232 H330 C346 300 352 360 340 402 L250 402 C200 380 100 392 -300 392 Z", "#e58f8b", true, 3) + shape("M-300 232 H286 L300 352 L262 372 L-300 330 Z", BONE, true, 2.4);
  s += shape("M-300 1200 V800 C60 790 200 812 244 800 L336 800 C350 880 340 1000 330 1200 Z", "#e58f8b", true, 3) + shape("M-300 1200 V880 L286 860 L304 1200 Z", BONE, true, 2.4);
  s += shape("M-300 640 C-60 560 120 566 210 610 C250 640 230 700 170 730 C60 770 -140 780 -300 780 Z", "#d9767a", true, 3);
  s += shape("M250 392 C276 372 318 376 340 398 C362 470 366 560 356 604 C346 618 330 616 322 602 C300 540 262 470 250 392 Z", "#fdfaf0", true, 3) + shape("M256 806 C276 826 318 824 334 800 C350 740 348 660 338 622 C328 612 314 614 308 628 C290 690 262 740 256 806 Z", "#fdfaf0", true, 3);
  // الشفتين
  [[du, U, 0], [dl, L, 1]].forEach(function (q) {
    s += '<path d="' + q[0] + '" fill="#f6cfa8" stroke="' + INK + '" stroke-width="4"/>';
    var inn = "", lo = q[2];
    for (i = 0; i < 26; i++) { var fy = lo ? 760 + hash(i) * 420 : 246 + hash(i) * 180; inn += '<circle cx="' + f((lo ? 400 : 400) + hash(i + 5) * 70 - 14) + '" cy="' + f(fy) + '" r="' + f(8 + 6 * hash(i + 9)) + '" fill="#f7dc96" stroke="#d9b45e" stroke-width="1.8"/>'; }
    var M = lo ? [[384, 1100], [392, 900], [402, 780], [420, 700], [452, 660]] : [[362, 240], [386, 340], [404, 430], [428, 494], [462, 520]];
    inn += P_(smooth(M), INK, 45) + P_(smooth(M), MUSM, 40); for (i = -1; i <= 1; i++) inn += '<g transform="translate(' + i * 11 + ' 0)">' + P_(smooth(M), "#9c4438", 2.4) + '</g>';
    if (o.red) inn += '<circle cx="' + f(510 + 40 * v) + '" cy="' + (lo ? 670 : 510) + '" r="' + f(130 + 6 * Math.sin(t * 5)) + '" fill="#e0402f" opacity="' + f(0.3 * o.red) + '"/>';
    if (o.fl) for (i = 0; i < 46; i++) { var a = hash(i) * 6.283, r = 18 + 90 * ((hash(i + 3) + t * 0.12) % 1); inn += op(o.fl * 0.9, circle((lo ? 500 : 505) + 40 * v + Math.cos(a) * r, (lo ? 668 : 512) + Math.sin(a) * r * 0.62, 5 + 3 * hash(i + 8), i % 4 ? "#f7e3a0" : WAT, false, 1.4)); }
    s += clipD(q[0], inn + P_(q[0], "#eaa58b", 24) + P_(poly(lo ? q[1].slice(1, 6) : q[1].slice(5, 11)), LIPC, 0.1));
    s += clipD(q[0], P_(smooth(lo ? q[1].slice(0, 6) : q[1].slice(5, 12)), LIPC, 38) + P_(smooth(lo ? q[1].slice(11).concat([q[1][0]]) : q[1].slice(11)), "#d98482", 26));
    s += '<path d="' + q[0] + '" fill="none" stroke="' + INK + '" stroke-width="4"/>';
  });
  // شعيرات وشريان
  var wv = 5 + 7 * (o.ves || 0); CAPS(v).forEach(function (P, j) { s += P_(smooth(P), INK, wv + 3.4) + P_(smooth(P), "#d8483c", wv); if (o.fl || o.ves) s += flow(P, t, 4, "#f3a49a", 0.5, 2.6 + 1.6 * (o.ves || 0)); });
  [[425, 545], [428, 640]].forEach(function (q) { s += circle(q[0], q[1], 17, "#b8362c", false, 3.4) + circle(q[0], q[1], 9 + Math.sin(t * 6) * 1.4, "#ef7a68", false, 0); });
  if (gw > 0) { var c = GC(v), c2 = [488 + 44 * v, 672 + 6 * v]; if (o.wat) for (i = 0; i < 16; i++) { var wa = i / 16 * 6.283 + 0.2, wp = (t * 0.5 + hash(i)) % 1, rr = lerp(105, 30, wp); s += op(o.wat * Math.sin(wp * Math.PI), dropS(c[0] + Math.cos(wa) * rr, c[1] + Math.sin(wa) * rr * 0.72, 0.42, WAT)); } s += gelB(c[0], c[1], 40 * gw * (1 + 0.42 * v), t); if (o.both) s += gelB(c2[0], c2[1], 33 * gw * (1 + 0.42 * v), t + 2); }
  if (o.hole) { var h = HP3(v); s += circle(h[0], h[1], 26 + 9 * Math.sin(t * 7), "none", false, 0) + '<circle cx="' + f(h[0]) + '" cy="' + f(h[1]) + '" r="' + f(24 + 9 * Math.abs(Math.sin(t * 4))) + '" fill="none" stroke="#d8382c" stroke-width="6" opacity=".85"/>' + circle(h[0], h[1], 7, "#8c1f1a", false, 2.4); }
  return s;
}
function HP3(v) { return [522 + 48 * v, 452 - 20 * v]; }   // مكان دخول الإبرة
// ── سرنجة الفيلر: الطرف (0,0) والجسم لفوق. k نسبة اللي اتحقن، glove إيد الدكتور ──
function syG(x, y, s, rot, k, o) {
  o = o || {}; var L = 130 * (1 - k), g = line(0, 0, 0, -92, INK, 6.4) + line(0, -4, 0, -92, "#c9ced3", 2.6) + shape("M-9 -92 L-15 -122 H15 L9 -92 Z", o.col || "#e39a3b", false, 2.8) + R(-24, -282, 48, 162, "#f2f8fa", 3.2, 7) + R(-20, -126 - L, 40, L, o.liq || GEL, 0) + P_("M-12 " + f(-132 - L * 0.8) + " V-136", "#fff", 5) + R(-20, -138 - L, 40, 13, INK, 0) + line(0, -138 - L, 0, -322 - L * 0.8, "#aab2b8", 11) + R(-30, -334 - L * 0.8, 60, 14, "#aab2b8", 2.8, 6) + R(-42, -290, 84, 13, "#aab2b8", 2.8, 6);
  for (var i = 0; i < 5; i++) g += line(8, -146 - i * 26, 22, -146 - i * 26, INK, 2.4);
  if (o.glove) { g += shape("M34 -170 C70 -200 120 -230 190 -250 L260 -140 C190 -120 110 -110 60 -120 Z", GLOVE, true, 3.2) + [[-196, 0], [-226, 3], [-256, 8]].map(function (q) { return R(-34 + q[1], q[0], 82, 28, GLOVE, 3, 14); }).join("") + P_("M60 -262 C50 -330 30 -350 4 " + f(-340 - L * 0.8), INK, 35) + P_("M60 -262 C50 -330 30 -350 4 " + f(-340 - L * 0.8), GLOVE, 29) + shape("M182 -262 L272 -128 L460 -230 L360 -390 Z", "#f3f0e6", true, 3.2); }
  return G(x, y, s, g, rot);
}
// ── شريان بالطول: o: plug سدة جل 0..1 (جوه)، sq ضغط من بره 0..1، stop الدم واقف 0..1، en إنزيم ──
function rbc(x, y, s, a) { return G(x, y, s, E(0, 0, 21, 14, "#d8382c", 3) + E(0, 0, 10, 5.4, "#a8261d", 0), a); }
function ves(y, t, o) {
  o = o || {}; var g = "", sq = o.sq || 0, H = 62, X = 350, i, top = [], bot = [], x;
  for (x = -80; x <= 720; x += 20) { var n = sq * 50 * Math.exp(-Math.pow((x - X) / 88, 2)); top.push([x, y - H + n]); bot.unshift([x, y + H - n * 0.15]); }
  var d = poly(top) + " " + poly(bot).replace("M", "L") + " Z";
  g += '<path d="' + d + '" fill="#f3b0a2" stroke="' + INK + '" stroke-width="30" stroke-linejoin="round"/><path d="' + d + '" fill="#f3b0a2" stroke="#c4473a" stroke-width="23" stroke-linejoin="round"/>';
  var inn = "", st = o.stop || 0; for (i = 0; i < 26; i++) { var p = (hash(i * 3) + t * 0.32) % 1, xf = lerp(-90, 730, p), lim = X - 96, xs = lerp(-90, lim, hash(i * 3)) + 3 * Math.sin(t * 5 + i), px = lerp(xf, xs, st), yy = y + (hash(i + 20) - 0.5) * 78; if (sq > 0) yy = lerp(yy, y + 22, sq * Math.exp(-Math.pow((px - X) / 100, 2))); if (st > 0.5 && i > 21) continue; inn += rbc(px, yy, 0.86, 20 * Math.sin(i + t)); }
  g += clipD(d, inn); if (o.plug > 0) g += clipD(d, G(X, y, 1, G(0, 0, 1, '<g transform="scale(' + f(1.55 * (0.4 + 0.6 * o.plug)) + ' ' + f(0.4 + 0.6 * o.plug) + ')">' + gelB(0, 0, 70, t) + '</g>')));
  if (sq > 0) g += op(sq * 2, gelB(X, lerp(y - 190, y - 104, sq), 84, t));
  return g;
}
function tissue() { var s = paper() + bgC("#f7d3b4"), i; for (i = 0; i < 40; i++) s += '<path d="M' + f(-60 + hash(i) * 740) + ' ' + f(hash(i + 60) * 1050) + ' q30 -18 64 0 q30 16 60 -2" stroke="#e3a583" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/>'; return s; }
// ── بقرة من قدام ──
function cow(x, y, s, t) {
  var e = 6 * Math.sin(t * 2.4), g = "", bl = Math.sin(t * 1.3) > 0.97 ? 0.95 : 0.12;
  [-1, 1].forEach(function (d) { g += '<g transform="scale(' + d + ' 1)">' + shape("M96 -176 C120 -230 170 -250 190 -300 C214 -240 190 -170 130 -146 Z", "#efe4c6", true, 3.4) + G(120, -110, 1, shape("M0 0 C40 -44 120 -46 160 -8 C130 40 50 46 0 30 Z", d > 0 ? "#fbf7ec" : "#4a3428", true, 3.4) + shape("M24 6 C54 -20 100 -22 128 -4 C100 20 54 24 24 14 Z", "#eba99a", false, 2), e) + '</g>'; });
  g += shape("M-130 -170 C-60 -206 60 -206 130 -170 C150 -80 128 40 112 130 C100 210 -100 210 -112 130 C-128 40 -150 -80 -130 -170 Z", "#fbf7ec", true, 3.6) + shape("M-130 -170 C-90 -192 -50 -196 -30 -194 C-14 -120 -20 -40 -60 10 C-90 30 -124 10 -134 -30 C-146 -90 -142 -140 -130 -170 Z", "#4a3428", true, 3);
  g += shape("M-26 -196 C-10 -232 30 -226 34 -194 C22 -168 -10 -166 -26 -196 Z", "#c9a06a", true, 2.8);
  g += shape("M-124 110 C-110 60 110 60 124 110 C140 190 80 226 0 226 C-80 226 -140 190 -124 110 Z", "#eeb0a2", true, 3.6) + E(-52, 126, 17, 24, "#8a4c46", 3, ' transform="rotate(16 -52 126)"') + E(52, 126, 17, 24, "#8a4c46", 3, ' transform="rotate(-16 52 126)"') + P_("M-54 186 C-20 204 20 204 54 186", INK, 4);
  return G(x, y, s, g + eyeC(-76, -52, 0.62, bl) + eyeC(76, -52, 0.62, bl));
}
function eyeC(x, y, s, l) { var d = "M-58 0 C-46 -52 46 -52 58 0 C46 44 -46 44 -58 0 Z"; return G(x, y, s, clipD(d, '<rect x="-70" y="-60" width="140" height="120" fill="#fbf8f0"/>' + E(0, 0, 40, 36, "#4a2c1a", 3) + E(0, 0, 25, 13, "#120d0a", 0) + circle(13, -14, 8, "#fff", false, 0) + '<rect x="-70" y="-60" width="140" height="' + f(20 + 90 * l) + '" fill="#c9a488" stroke="' + INK + '" stroke-width="3"/>') + '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="7"/>' + P_("M-50 -28 l-14 -14 M-28 -40 l-8 -18 M50 -28 l14 -14 M28 -40 l8 -18", INK, 5)); }
// ── ديك من الجنب، وشه لليمين ──
function rooster(x, y, s, t, glow) {
  var b = 7 * Math.sin(t * 5), g = "", C = ["#2f6f62", "#3f8f7a", "#c4532c", "#e39a3b", "#274a66"];
  C.forEach(function (c, i) { var d = "M-120 -40 C-200 " + (-150 - i * 26) + " " + (-300 + i * 24) + " " + (-190 - i * 22 + b) + " " + (-330 + i * 30) + " " + (-40 - i * 46 + b); g += P_(d, INK, 40) + P_(d, c, 33); });
  g += P_("M-20 90 V190 M-20 190 l34 14 M-20 190 l-26 14 M30 90 V190 M30 190 l34 14 M30 190 l-26 14", INK, 15) + P_("M-20 90 V190 M-20 190 l34 14 M-20 190 l-26 14 M30 90 V190 M30 190 l34 14 M30 190 l-26 14", "#e3a03a", 9);
  g += shape("M-150 -30 C-130 60 -40 124 40 104 C120 84 150 0 140 -90 L50 -120 C10 -60 -80 -30 -150 -30 Z", "#a8502e", true, 3.6) + shape("M-100 0 C-60 -40 20 -40 50 0 C30 50 -50 70 -96 40 Z", "#2f6f62", true, 3.2) + P_("M-60 14 q26 24 56 8 M-30 -4 q26 20 54 4", "#8fc3b0", 4);
  var h = shape("M46 -60 C30 -150 40 -220 90 -240 C140 -240 150 -190 146 -140 C160 -90 150 -40 130 -10 C100 20 60 0 46 -60 Z", "#e3a03a", true, 3.6) + P_("M66 -60 q10 40 30 50 M86 -90 q10 60 30 80 M110 -100 q6 50 18 70", "#a8671e", 4);
  if (glow) h += '<circle cx="104" cy="-290" r="' + f(120 + 10 * Math.sin(t * 5)) + '" fill="url(#glowO)" opacity="' + f(glow) + '"/>';
  h += shape("M48 -226 C30 -270 40 -300 54 -312 C60 -290 70 -286 76 -286 C74 -320 88 -342 100 -350 C104 -322 112 -310 118 -306 C124 -330 138 -342 150 -344 C148 -316 152 -304 156 -298 C166 -310 176 -312 184 -310 C182 -274 166 -240 150 -228 Z", "#d8382c", true, 3.6);
  h += shape("M56 -210 C60 -250 150 -260 160 -206 C164 -170 130 -152 100 -156 C70 -160 54 -180 56 -210 Z", "#e8b04a", false, 3.4) + shape("M156 -214 L206 -196 L154 -182 Z", "#f0c64a", false, 3.4) + shape("M132 -176 C156 -172 160 -130 144 -112 C126 -120 120 -160 132 -176 Z", "#d8382c", true, 3.2) + circle(122, -212, 13, "#fff", false, 3) + circle(125, -212, 6, INK, false, 0);
  return G(x, y, s, g + G(0, 0, 1, h, 3 * Math.sin(t * 5)));
}
function dayC(x, y, s, txt, k, top) { return cal(x, y, s, txt, k, top); }
var HR4 = "#9a4f2c", HR4D = "#6e3519", SWT = "#8e4a63", SWTD = "#6f3349", TR = "#7d8a55", TRD = "#626e40", SNK = "#f4efe0";
function mama4(x, y, s, t, o) {
  o = o || {}; var g = "", b = Math.sin(t * 2.2) * 1.5, pat = o.pat ? -Math.abs(Math.sin(t * 6)) * 12 : 0, sit = o.lap || o.prone, dy = sit ? 90 : 0;
  if (sit) {
    g += R(-90, -170, 130, 18, WOOD, 2.2, 3) + R(-90, -440, 18, 290, WOOD, 2.2, 3) + R(-84, -152, 12, 152, WOOD, 2) + R(22, -152, 12, 152, WOOD, 2);
    g += limb3([[-30, -186], [86, -176], [90, -14]], TRD, 38) + shape("M70 -14 C68 -2 104 0 110 -8 L100 -14 Z", SNK, false, 2);
    g += limb3([[-20, -180], [96, -170], [102, -14]], TR, 40) + shape("M82 -14 C80 -2 118 0 122 -8 L112 -14 Z", SNK, false, 2);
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
    front = limb3([[14, -392], [22, -312], [34, -236]], SWT, 22) + circle(36, -230, 11, SKINB, false, 2);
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
function headB(t, o) {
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
  return s + (o && o.mid || "") + headB(t, o);
}
// الجسم كامل من الأمام
function bodyB(t, o) {
  var s = BDEFS, a = 8 * Math.sin(t * 1.6);
  s += fs("M-150 2560 C-190 2600 -196 2650 -150 2656 H-64 C-40 2650 -44 2600 -62 2560 Z M150 2560 C190 2600 196 2650 150 2656 H64 C40 2650 44 2600 62 2560 Z", "#f4efe4", 2.2);
  s += fs("M-226 860 C-256 1040 -262 1240 -250 1420 L-226 2570 H-40 L-8 1300 H8 L40 2570 H226 L250 1420 C262 1240 256 1040 226 860 Z", "url(#bTr)", 2.4, "#6b5836") + P_("M0 900 V1290 M-140 1300 L-134 2500 M140 1300 L134 2500 M-216 960 q40 60 10 130 M216 960 q-40 60 -10 130", "#a18a60", 2.2);
  [-1, 1].forEach(function (d) { s += '<g transform="scale(' + d + ' 1)">' + fs("M264 1180 C262 1230 254 1276 262 1310 C270 1346 300 1346 312 1316 C326 1280 322 1230 316 1180 Z", "url(#bSkin)", 2, "#8a5136") + P_("M276 1330 V1284 M291 1336 V1284", "#b87b5d", 1.8) + fs("M206 372 C262 390 286 440 296 540 C312 760 " + f(326 + a) + " 980 " + f(326 + a * 0.6) + " 1192 L252 1192 C246 1000 236 820 214 640 Z", "url(#bBl)", 2.2, "#5e2f34") + P_("M253 1168 H" + f(326 + a * 0.6), "#a85c64", 3) + '</g>'; });
  return s + bustB(t, o);
}
// كاميرا بمحطات: [ثانية، س، ص، زوم]
function camK(u, K) { var i = 0; while (i < K.length - 2 && u > K[i + 1][0]) i++; var a = K[i], b = K[i + 1], k = ease(clamp((u - a[0]) / (b[0] - a[0]))), z = Math.exp(lerp(Math.log(a[3]), Math.log(b[3]), k)), w = Math.abs(a[3] - b[3]) < 0.3 ? k : 1 - (1 / z - 1 / b[3]) / (1 / a[3] - 1 / b[3]); return [lerp(a[1], b[1], w), lerp(a[2], b[2], w), z]; }
function camG(c, sx, sy, inner) { return '<g transform="translate(' + f(sx) + ' ' + f(sy) + ') scale(' + c[2].toFixed(4) + ') translate(' + (-c[0]).toFixed(3) + ' ' + (-c[1]).toFixed(3) + ')">' + inner + '</g>'; }
// العيادة: حيطة ناعمة ورف وشباك
function clinicB() { return bgC("#d5e6e4") + R(-600, 740, 1840, 900, "#c3d8d6", 0) + line(-600, 740, 1240, 740, "#93b0ad", 3) + R(20, 190, 130, 180, "#eef7fa", 3, 8) + line(85, 190, 85, 370, INK, 2) + R(500, 230, 120, 96, "#fbf6ea", 3, 8) + R(548, 246, 24, 64, "#e25a4b", 0, 3) + R(528, 266, 64, 24, "#e25a4b", 0, 3); }
// ركبة من جوه: عضمتين بغضروف، وبينهم السايل
function kneeB(t) {
  var b = 5 * Math.sin(t * 5), s = fs("M-122 -70 C-150 -20 -150 50 -118 96 C-60 124 60 124 118 96 C150 50 150 -20 122 -70 C60 -96 -60 -96 -122 -70 Z", "#e79a8c", 4) + fs("M-108 " + f(-18 + b) + " C-122 10 -118 50 -100 66 C-50 80 50 80 100 66 C118 50 122 10 108 " + f(-18 + b) + " Z", "url(#bGel)", 3.4, "#3f93a8");
  s += fs("M-46 -260 L-52 -120 C-104 -108 -120 -58 -98 -18 C-76 14 -26 12 0 -14 C26 12 76 14 98 -18 C120 -58 104 -108 52 -120 L46 -260 Z", "#fbf3e2", 4) + P_("M-98 -18 C-76 14 -26 12 0 -14 C26 12 76 14 98 -18", "#8fc3d6", 10) + el(-30, -170, 14, 70, "bLight");
  s += fs("M-104 62 C-60 46 -20 52 0 44 C20 52 60 46 104 62 C112 92 70 110 54 128 L46 260 H-46 L-54 128 C-70 110 -112 92 -104 62 Z", "#fbf3e2", 4) + P_("M-100 62 C-60 46 -20 52 0 44 C20 52 60 46 100 62", "#8fc3d6", 10);
  return s;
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
  var up = function (a) { return a[1][1] < 700; };
  var low = (up(L) ? "" : armF(-1, L[0], L[1])) + (up(Rr) ? "" : armF(1, Rr[0], Rr[1])), hi = (up(L) ? armF(-1, L[0], L[1]) : "") + (up(Rr) ? armF(1, Rr[0], Rr[1]) : "");
  var h = bustB(t, o);
  if (o.worry) h = h.replace(/<path d="M-38 -45 /g, '<path transform="rotate(' + f(15 * o.worry) + ' 10 -46)" d="M-38 -45 ');
  return s + low + h + hi;
}
function GB(x, y, s, inner) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + s.toFixed(4) + ')">' + inner + '</g>'; }   // G بيقرّب المقاس لرقم عشري واحد

// رجل بمفاصل: hp حوض، kn ركبة، an كاحل، rot لفة القدم، tw 0..1 التواء (الكاحل يبان ويحمر)
function legF(d, hp, kn, an, rot, tw) {
  var a = Math.atan2(an[1] - kn[1], an[0] - kn[0]), c = Math.cos(a), n = Math.sin(a), cut = 6 + 120 * tw, hem = [an[0] - c * cut, an[1] - n * cut];
  var m1 = [lerp(hp[0], kn[0], 0.78), lerp(hp[1], kn[1], 0.78)], m2 = [lerp(kn[0], hem[0], 0.26), lerp(kn[1], hem[1], 0.26)];
  var p = "M" + f(hp[0]) + " " + f(hp[1]) + " L" + f(m1[0]) + " " + f(m1[1]) + " Q" + f(kn[0]) + " " + f(kn[1]) + " " + f(m2[0]) + " " + f(m2[1]) + " L" + f(hem[0]) + " " + f(hem[1]);
  var B = function (w, col, x) { return '<path d="' + p + '" fill="none" stroke="' + col + '" stroke-width=\'' + w + '\'' + (x || "") + '/>'; }, s = "";
  s += '<g transform="translate(' + f(an[0] - 118 * d) + ' ' + f(an[1] - 2560) + ') rotate(' + f(rot) + ' ' + 118 * d + ' 2560)">' + shoeF(d, 1) + '</g>';
  if (tw > 0.02) { var sk = "M" + f(hem[0] - c * 20) + " " + f(hem[1] - n * 20) + " L" + f(an[0] + c * 26) + " " + f(an[1] + n * 26); s += '<path d="' + sk + '" stroke="#8a5136" stroke-width=\'98\' fill="none" stroke-linecap="round"/><path d="' + sk + '" stroke="#f1c19f" stroke-width=\'88\' fill="none" stroke-linecap="round"/>' + op(tw, hot(an[0] - c * 20, an[1] - n * 20, 88, 88, 1)); }
  s += '<circle cx="' + f(hp[0]) + '" cy="' + f(hp[1]) + '" r="106" fill="#6b5836"/>' + B(212, "#6b5836") + '<circle cx="' + f(hp[0]) + '" cy="' + f(hp[1]) + '" r="101" fill="#cdb78e"/>' + B(202, "#cdb78e") + B(70, "#dcc8a2", ' opacity=".6"') + B(5, "#a18a60");
  return s + P_("M" + f(hem[0] - n * 104) + " " + f(hem[1] + c * 104) + " L" + f(hem[0] + n * 104) + " " + f(hem[1] - c * 104), "#6b5836", 2.6);
}
// الست بمفاصل: الحوض في (x,y)، o.rot ميل الجسم، o.L/o.R = [ركبة، كاحل، لفة القدم، التواء]
function bodyJ(x, y, s, t, o, k) {
  var top = '<g transform="rotate(' + f(o.rot || 0) + ' 0 1010)">', hips = fp("M-228 858 C-240 940 -228 1040 -207 1110 L207 1110 C228 1040 240 940 228 858 Z", "#cdb78e") + P_("M-228 858 C-240 940 -228 1000 -213 1060 M228 858 C240 940 228 1000 213 1060", "#6b5836", 2.4) + P_("M0 900 V1090", "#a18a60", 2);
  var Lg = legF(-1, [-108, 1050], o.L[0], o.L[1], o.L[2], o.L[3]), Rg = legF(1, [108, 1050], o.R[0], o.R[1], o.R[2], o.R[3]);
  var up = function (a) { return a[1][1] < 700; }, aL = armF(-1, o.l[0], o.l[1]), aR = armF(1, o.r[0], o.r[1]), h = bustB(t, o);
  if (o.worry) h = h.replace(/<path d="M-38 -45 /g, '<path transform="rotate(' + f(15 * o.worry) + ' 10 -46)" d="M-38 -45 ');
  var body = top + (up(o.r) ? "" : aR) + (o.sit || up(o.l) ? "" : aL) + '</g>' + (o.sit ? "" : Lg + Rg) + top + hips + h + (up(o.r) ? aR : "") + (up(o.l) ? aL : "") + '</g>' + (o.sit ? Rg + Lg + top + (up(o.l) ? "" : aL) + '</g>' : "");
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + s.toFixed(4) + ') translate(0 -1010)">' + lwk(body, k) + '</g>';
}
// ══ مكتبة القدم والكعب: قدم من الجنب ومن فوق ومن تحت، ساق من ورا، جزم ══
var MUS = "#c9404a", MUSD = "#8f2530", TEN = "#f3ead6", NAIL = "#c8323a", OKG = "#6b8f3c", SKO = "#7d4a33", HOT = "#e0322e";
function hot(x, y, a, b, k) { return k <= 0 ? "" : '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f(a) + '" ry="' + f(b) + '" fill="url(#fHot)" opacity="' + f(clamp(k)) + '"/>'; }
function pd(P) { return P.map(function (q) { return f(q[0]) + " " + f(q[1]); }); }
function bg2(wall, flo, y) { return paper() + bgC(wall) + R(-600, y, 1840, 1200, flo, 0) + '<rect x="-600" y="' + y + '" width="1840" height="1200" fill="url(#hatch)" opacity=".35"/>' + line(-600, y, 1240, y, INK, 3); }
function mix(a, b, k) { return [lerp(a[0], b[0], k), lerp(a[1], b[1], k)]; }
// ── القدم من الجنب: مقدمتها يمين، (x, y) = تحت كورة القدم على الأرض. h = ارتفاع الكعب (0 لـ125)
// o: shoe "pump"|"block"|"low"|"flat", clear 0..1 (شفافة), musc, ten (شد الوتر), ball/heel (حرارة), thigh, hem, bone
function footGeo(h) {
  var a = Math.asin(clamp(h / 150)), c = Math.cos(a), n = Math.sin(a), r = function (x, y) { return [x * c - y * n, x * n + y * c]; }, A = r(-118, -70);
  return { r: r, A: A, a: a, L: function (x, y) { return [A[0] + x, A[1] + y]; } };
}
function footSide(x, y, s, h, t, o) {
  o = o || {}; var g = footGeo(h), r = g.r, L = g.L, H = 370, q = "", hk = clamp(h / 110), sh = o.shoe;
  var P = [L(38, -H), L(42, -290), L(40, -200), L(32, -96), L(29, -42), r(-58, -70), r(-14, -46), [22, -34], [48, -29], [66, -17], [64, -4], [34, 0], [0, 1], r(-40, -6), r(-74, -19), r(-112, -5), r(-146, 0), r(-170, -11), r(-175, -36), L(-39, -44), L(-44, -112), L(-72 - 8 * hk, -205 - 14 * hk), L(-78 - 8 * hk, -280), L(-52, -H)];
  var d = closed(P), cl = o.clear || 0, bk = "", fr = "", gy = 8;
  // الجزمة
  if (sh) {
    var fill = { pump: "url(#fBlk)", block: "url(#fRed)", low: "url(#fRed)", flat: "url(#fTan)" }[sh], tip = sh === "pump" || sh === "block" ? [116, 0] : [88, -8], tt = sh === "pump" || sh === "block" ? [70, -30] : [84, -34];
    var hb = r(-182, 2), hf = r(-128, 5), gx = r(-156, 0)[0], w = sh === "pump" ? 7 : sh === "flat" ? 26 : 25;
    if (h > 6) bk += '<path d="M' + pd([hb])[0] + ' C' + f(gx - w - 6) + ' ' + f(hb[1] + 30) + ' ' + f(gx - w) + ' ' + f(gy - 40) + ' ' + f(gx - w) + ' ' + gy + ' L' + f(gx + w) + ' ' + gy + ' C' + f(gx + w) + ' ' + f(gy - 40) + ' ' + f(gx + w + 8) + ' ' + f(hf[1] + 16) + ' ' + pd([hf])[0] + ' Z" fill="' + fill + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' + R(gx - w - 1, gy - 6, 2 * w + 2, 7, INK, 0, 2);
    var U = pd([r(-182, 4), r(-190, -30), r(-180, -66), r(-150, -34), r(-90, -24), r(-40, -30), [6, -48], [34, -46], tt, [tip[0], tip[1] - 6], tip, [60, gy], [0, gy], r(-60, -8), r(-110, 6)]);
    var ud = "M" + U[0] + " C" + U[1] + " " + U[1] + " " + U[2] + " C" + U[3] + " " + U[4] + " " + U[5] + " Q" + pd([r(-10, -44)])[0] + " " + U[6] + " C" + U[7] + " " + U[8] + " " + U[9] + " Q" + pd([[tip[0] + 6, tip[1] + 2]])[0] + " " + U[10] + " L" + U[11] + " L" + U[12] + " C" + U[13] + " " + U[14] + " " + U[0] + " Z";
    fr += op(1 - cl * 0.86, '<path d="' + ud + '" fill="' + fill + '"/>') + op(cl * 0.5, '<path d="' + ud + '" fill="#dceaf2"/>') + '<path d="' + ud + '" fill="none" stroke="' + INK + '" stroke-width="3.2" stroke-linejoin="round"/>';
    fr += op(1 - cl * 0.4, P_("M" + pd([[22, -38]])[0] + " Q" + pd([[60, -30]])[0] + " " + pd([[tip[0] - 22, tip[1] - 9]])[0], "#fff", 4, ' opacity=".55"') + P_("M" + pd([r(-178, -14)])[0] + " Q" + pd([r(-182, -36)])[0] + " " + pd([r(-174, -52)])[0], "#fff", 4, ' opacity=".45"'));
  }
  // الساق والقدم
  if (o.thigh) q += '<path d="' + closed([L(40, -H + 40), L(46, -H - 20), L(52, -H - 50), L(46, -H - 90), L(66, -H - 260), L(74, -H - 420), L(-86, -H - 420), L(-80, -H - 220), L(-54, -H - 70), L(-54, -H + 40)]) + '" fill="url(#fSk)" stroke="' + INK + '" stroke-width="3.4"/>';
  q += '<path d="' + d + '" fill="url(#fSk)" stroke="' + INK + '" stroke-width="3.4" stroke-linejoin="round"/>';
  if (o.thigh) q += '<path d="' + closed([L(37, -H + 60), L(43, -H - 20), L(49, -H - 50), L(43, -H - 80), L(-50, -H - 80), L(-51, -H + 60)]) + '" fill="url(#fSk)"/>' + P_("M" + pd([L(20, -H - 66)])[0] + " Q" + pd([L(4, -H - 42)])[0] + " " + pd([L(22, -H - 16)])[0], SKO, 2.4, ' opacity=".6"');
  var inn = "";
  inn += '<path d="' + smooth([L(24, -350), L(26, -200), L(18, -90)]) + '" stroke="#fff" stroke-width="10" fill="none" opacity=".28" stroke-linecap="round"/>';
  if (o.musc) {   // السمانة والوتر
    var mb = o.short == null ? hk : o.short, yb = lerp(-150, -196, mb), bl = lerp(0, 9, mb), hp = r(-168, -34);
    var tn = [L(-52, yb - 26), L(-46, yb + 30), L(-36, -52), hp];
    inn += op(o.musc, P_(smooth(tn), INK, 21) + P_(smooth(tn), TEN, 16) + P_(smooth(tn), "#cdbd9b", 2) + P_(smooth(tn.map(function (p) { return [p[0] + 5, p[1]]; })), "#cdbd9b", 1.6)
      + (o.ten ? P_(smooth(tn), HOT, 16, ' opacity="' + f(o.ten * (0.45 + 0.3 * Math.sin(t * 9))) + '"') : "")
      + '<path d="' + closed([L(-46, -H + 14), L(-26, -H + 34), L(-16 + bl, lerp(-H, yb, 0.36)), L(-18 + bl, lerp(-H, yb, 0.62)), L(-36, yb - 14), L(-50, yb + 6), L(-60, yb - 12), L(-80 - bl, lerp(-H, yb, 0.66)), L(-84 - bl, lerp(-H, yb, 0.4)), L(-70, -H + 36)]) + '" fill="url(#fMus)" stroke="' + INK + '" stroke-width="2.8"/>'
      + [-16, 0, 16].map(function (z) { return P_("M" + pd([L(-46 + z * 0.4, -H + 30)])[0] + " Q" + pd([L(-46 + z * 1.7, lerp(-H, yb, 0.5))])[0] + " " + pd([L(-48 + z * 0.4, yb - 12)])[0], MUSD, 2, ' opacity=".7"'); }).join(""));
  }
  if (o.ball) inn += hot(6, -8, 62, 34, o.ball) + hot(6, -6, 40, 20, o.ball);
  if (o.heel) inn += hot(r(-146, -6)[0], r(-146, -6)[1], 46, 30, o.heel);
  q += clipD(d, inn);
  // صوابع: ضفر وخط الصباع الكبير
  q += '<path d="M50 -28 Q66 -26 66 -15 Q54 -15 48 -22 Z" fill="' + NAIL + '" stroke="' + INK + '" stroke-width="1.8"/>' + P_("M28 -10 Q20 -18 26 -28", SKO, 2, ' opacity=".7"') + P_("M" + pd([r(-92, -72)])[0] + " q8 -10 16 -2", SKO, 2.2, ' opacity=".7"');
  if (o.hem !== 0 && !o.thigh) { var hx = L(-8, -H + 26), sw = 2 * Math.sin(t * 1.6); q += '<path d="M' + f(hx[0] - 74 + sw) + ' ' + f(hx[1]) + ' Q' + f(hx[0]) + ' ' + f(hx[1] + 18) + ' ' + f(hx[0] + 74 + sw) + ' ' + f(hx[1]) + ' L' + f(hx[0] + 82) + ' ' + f(hx[1] - 700) + ' H' + f(hx[0] - 82) + ' Z" fill="url(#fTr)" stroke="' + INK + '" stroke-width="3.2"/>' + P_("M" + f(hx[0] - 72 + sw) + " " + f(hx[1] - 16) + " q74 18 145 0", "#8a7650", 2.2) + P_("M" + f(hx[0] - 20) + " " + f(hx[1] - 10) + " V" + f(hx[1] - 600), "#a18a60", 2.4); }
  return G(x, y, s, bk + q + fr);
}
// ── القدم من فوق (الصوابع لفوق، الصباع الكبير شمال). o: q زنقة 0..1، bun عضمة، hot، cuff، w عرض
var TOES = [[-64, -138, 92, 56, -3], [-14, -160, 88, 37, 0], [23, -152, 74, 34, 4], [56, -134, 60, 32, 9], [84, -104, 48, 30, 16]], TOEQ = [24, 6, -5, -15, -27];
function toeList(o) { var q = o.q || 0, b = o.bun || 0; return TOES.map(function (T0, i) { return [T0[0] * (1 - 0.14 * q) - (i ? 0 : 8 * b), T0[1] - (i ? 4 : 0) * q, T0[2], T0[3] * (1 - 0.1 * q), i ? lerp(T0[4], TOEQ[i], q) + b * (i === 1 ? 5 : 0) : lerp(T0[4], TOEQ[0], Math.max(q, b))]; }); }
function bodyP(o) { if (o.leg) { var B = bodyP(Object.assign({}, o, { leg: 0 })); return [[62, 90], [57, 150], [62, 260], [86, 400], [96, 520], [88, 700], [80, 900], [-80, 900], [-92, 700], [-100, 520], [-90, 400], [-64, 260], [-58, 150], [-62, 80]].slice(0, 7).concat([[-80, 900], [-92, 700], [-100, 520], [-90, 400], [-64, 260], [-58, 150], [-62, 80]]).concat([B[11], B[10], B[9], B[8], B[7], B[6], B[5], B[4]]); } var q = o.q || 0, b = o.bun || 0, k = 1 - 0.1 * q; return [[0, 262], [50, 244], [66, 178], [62, 90], [82 * k, 0], [102 * k, -70], [94 * k, -112], [50 * k, -140], [-20 * k, -156], [-78 * k, -146], [-98 * k - 32 * b, -104], [-84 * k - 8 * b, -40], [-62, 60], [-62, 178], [-48, 244]]; }
function toeD(T0) { var w = T0[3] / 2, l = T0[2]; return "M" + f(-w * 0.9) + " 30 C" + f(-w * 0.86) + " " + f(-l * 0.3) + " " + f(-w * 1.05) + " " + f(-l * 0.55) + " " + f(-w) + " " + f(-l + w) + " C" + f(-w * 0.95) + " " + f(-l - w * 0.35) + " " + f(w * 0.95) + " " + f(-l - w * 0.35) + " " + f(w) + " " + f(-l + w) + " C" + f(w * 1.05) + " " + f(-l * 0.55) + " " + f(w * 0.86) + " " + f(-l * 0.3) + " " + f(w * 0.9) + " 30 Z"; }
function footTop(x, y, s, t, o) {
  o = o || {}; var TL = toeList(o), bd = closed(bodyP(o)), out = "", fi = "", i, g = "", sole = o.sole;
  for (i = 4; i >= 0; i--) { var T0 = TL[i], dd = toeD(T0), tr = '<g transform="translate(' + f(T0[0]) + ' ' + f(T0[1]) + ') rotate(' + f(T0[4] + (o.wig ? o.wig * 3 * Math.sin(t * 5 + i) : 0)) + ')">';
    out += tr + '<path d="' + dd + '" fill="' + INK + '" stroke="' + INK + '" stroke-width="7" stroke-linejoin="round"/></g>';
    fi += tr + '<path d="' + dd + '" fill="' + (sole ? "#f3bfa0" : "url(#fTop)") + '" stroke="' + SKO + '" stroke-width="1.6"/>';
    if (sole) fi += E(0, -T0[2] + T0[3] * 0.5, T0[3] * 0.4, T0[3] * 0.44, "#fad9c0", 0);
    else fi += '<path d="M' + f(-T0[3] * 0.31) + ' ' + f(-T0[2] + T0[3] * 0.62) + ' Q' + f(-T0[3] * 0.38) + ' ' + f(-T0[2] - T0[3] * 0.02) + ' 0 ' + f(-T0[2] - T0[3] * 0.04) + ' Q' + f(T0[3] * 0.38) + ' ' + f(-T0[2] - T0[3] * 0.02) + ' ' + f(T0[3] * 0.31) + ' ' + f(-T0[2] + T0[3] * 0.62) + ' Q0 ' + f(-T0[2] + T0[3] * 0.8) + ' ' + f(-T0[3] * 0.31) + ' ' + f(-T0[2] + T0[3] * 0.62) + ' Z" fill="' + NAIL + '" stroke="' + INK + '" stroke-width="1.8"/>' + P_("M" + f(-T0[3] * 0.1) + " " + f(-T0[2] + T0[3] * 0.4) + " v" + f(-T0[3] * 0.22), "#fff", 3, ' opacity=".6"') + P_("M" + f(-T0[3] * 0.24) + " " + f(-T0[2] * 0.42) + " q" + f(T0[3] * 0.24) + " -5 " + f(T0[3] * 0.48) + " 0", SKO, 1.8, ' opacity=".5"');
    fi += '</g>'; }
  g += out + '<path d="' + bd + '" fill="' + INK + '" stroke="' + INK + '" stroke-width="7"/>' + fi + '<path d="' + bd + '" fill="url(#' + (sole ? "fSole" : "fTop") + ')"/>';
  var inn = "";
  if (sole) inn += E(2, -76, 88, 56, "#fad6bc", 0) + E(0, 200, 46, 50, "#fad6bc", 0) + E(-46, 60, 30, 90, "#dfa183", 0, ' opacity=".5"') + P_("M-60 -20 C-20 0 30 0 70 -14 M-40 30 C-10 44 20 44 44 36", SKO, 2, ' opacity=".35"');
  else { for (i = 0; i < 5; i++) inn += P_("M" + f(TL[i][0] * 0.96) + " " + f(TL[i][1] + 34) + " Q" + f(TL[i][0] * 0.7) + " -40 " + f(TL[i][0] * 0.42) + " 40", "#d39877", 3, ' opacity=".5"'); inn += P_("M10 90 C40 40 30 0 52 -50 M20 20 C0 0 -10 -20 -14 -60", "#8fa5b8", 3.4, ' opacity=".35"'); }
  if (o.bun) inn += hot(-112, -100, 46, 50, o.bun * 0.9);
  if (o.hot) inn += hot(0, -100, 128, 70, o.hot) + hot(0, -90, 90, 46, o.hot);
  g += clipD(bd, inn);
  if (o.tip) g += hot(-8, -190, 84, 74, o.tip * 0.6);
  if (o.leg) g += P_("M54 128 q-12 14 -2 30 M-55 132 q12 12 3 28", SKO, 3, ' opacity=".5"') + P_("M-26 300 C-34 420 -34 540 -26 660", "#fff", 14, ' opacity=".25"');
  if (o.cuff !== 0 && !sole && !o.leg) g += shape("M-86 190 C-90 130 -50 96 0 96 C50 96 90 130 86 190 C98 250 104 300 108 360 H-108 C-104 300 -98 250 -86 190 Z", "url(#fTr)", false, 3.4) + P_("M-82 176 C-84 134 -48 110 0 110 C48 110 84 134 82 176 M-30 150 C-36 220 -40 290 -42 352 M34 150 C40 220 44 290 46 352", "#8a7650", 2.4);
  return G(x, y, s, g);
}
// رسمة حدود القدم على الورقة: p قد إيه اترسم
function footOutP() { var P = [[-62, 200], [-76, 60], [-96, -40], [-114, -110], [-108, -190], [-88, -244], [-58, -256], [-34, -262], [-8, -272], [16, -258], [40, -246], [64, -218], [90, -184], [116, -140], [118, -70], [96, 10], [78, 100], [78, 200], [48, 270], [0, 284], [-44, 264], [-62, 200]]; return crPts(P, 6); }
function traceL(x, y, s, p, col, w) { var P = footOutP(), n = Math.max(2, Math.round(P.length * clamp(p))); return p <= 0 ? "" : G(x, y, s, P_(poly(P.slice(0, n)), col || INK, w || 5)); }
function tracePt(x, y, s, p) { var P = footOutP(), q = P[Math.min(P.length - 1, Math.round((P.length - 1) * clamp(p)))]; return [x + q[0] * s, y + q[1] * s]; }
// الجزمة من فوق: o.kind "point"|"wide"، clear، line (خط بس)
var SHP = "M0 288 C54 286 82 250 82 178 C82 110 70 60 82 0 C96 -60 92 -130 58 -200 C36 -250 16 -310 4 -334 C-2 -344 -12 -344 -18 -334 C-30 -310 -50 -250 -70 -200 C-98 -130 -98 -60 -84 0 C-72 60 -82 110 -82 178 C-82 250 -54 286 0 288 Z";
var SHW = "M0 288 C58 286 86 250 86 178 C86 110 84 60 100 0 C124 -60 132 -130 122 -190 C106 -276 40 -304 -26 -300 C-96 -296 -128 -240 -128 -170 C-126 -110 -112 -60 -98 0 C-84 60 -86 110 -86 178 C-86 250 -58 286 0 288 Z";
function shoeTop(x, y, s, o) {
  o = o || {}; var W = o.kind === "wide", d = W ? SHW : SHP, g = "";
  if (o.line) return G(x, y, s, P_(d, "#fff", 13) + P_(d, o.line, 8));
  if (o.clear) return G(x, y, s, '<path d="' + d + '" fill="#e4f0f6" opacity=".2"/>' + P_(d, INK, 4) + P_("M-60 -40 Q-6 40 58 -40", INK, 3) + P_("M-70 -120 C-60 -190 -40 -240 -24 -290", "#fff", 8, ' opacity=".8"'));
  g += '<path d="' + d + '" fill="url(#' + (W ? "fRed" : "fBlk") + ')" stroke="' + INK + '" stroke-width="4"/>';
  g += '<path d="M0 270 C44 268 66 236 66 178 C66 110 56 60 62 6 Q50 -30 0 -8 Q-50 -30 -62 6 C-56 60 -66 110 -66 178 C-66 236 -44 268 0 270 Z" fill="#ead9c2" stroke="' + INK + '" stroke-width="3"/><path d="M-62 6 Q-50 -30 0 -8 Q50 -30 62 6 C40 14 20 26 0 30 C-20 26 -40 14 -62 6 Z" fill="#2a1f1c" opacity=".55"/>' + E(0, 200, 34, 40, "#dcc6a8", 0);
  g += P_(W ? "M-96 -120 C-94 -200 -70 -250 -30 -268" : "M-72 -110 C-66 -170 -44 -230 -28 -280", "#fff", 9, ' opacity=".5"');
  return G(x, y, s, g);
}
// ── ساق من ورا: (x, y) الأرض. o: h كعب، shoe، musc، short (قصر العضلة)، roll درجات، block، swell، lig
function legBack(x, y, s, h, t, o) {
  o = o || {}; var g = "", bh = h > 0 ? h + 6 : 0, r = o.roll || 0, B = -bh, bn = o.bend || 0, PV = B - 78, bRot = function (inner, k) { return bn ? '<g transform="rotate(' + f(bn * (k == null ? 1 : k)) + ' 0 ' + f(PV) + ')">' + inner + '</g>' : inner; }, w = o.block ? 30 : 8;
  var P = [[-52, -420], [-64, -330], [-60, -250], [-34, -140], [-27, -70], [-34, -34], [-33, -10], [0, 0], [33, -10], [34, -34], [27, -70], [34, -140], [60, -250], [64, -330], [52, -420]].map(function (p) { if (bn && p[0] > 0 && p[1] > -120 && p[1] < -30) p = [p[0] + 17 * (o.swell || 0), p[1]]; var y = p[1] + B, a = bn * clamp((p[1] + 150) / 105) * Math.PI / 180, dy = y - PV; return a > 0 && bn ? [p[0] * Math.cos(a) - dy * Math.sin(a), PV + p[0] * Math.sin(a) + dy * Math.cos(a)] : [p[0], y]; }), d = closed(P), leg = '<path d="' + d + '" fill="url(#fSk)" stroke="' + INK + '" stroke-width="3.4"/>', inn = "";
  if (o.musc) { var sh_ = o.short || 0, yb = lerp(-196, -232, sh_) + B, yt = -410 + B;
    var tn = [[0, yb - 30], [0, yb + 40], [0, -60 + B], [0, -12 + B]];
    inn += P_("M-22 " + f(yb - 20) + " L-9 " + f(-90 + B) + " L-11 " + f(-14 + B) + " L11 " + f(-14 + B) + " L9 " + f(-90 + B) + " L22 " + f(yb - 20) + " Z", INK, 5).replace('fill="none"', 'fill="' + TEN + '"') + P_("M0 " + f(yb) + " V" + f(-20 + B) + " M-6 " + f(yb + 20) + " V" + f(-60 + B) + " M6 " + f(yb + 20) + " V" + f(-60 + B), "#cdbd9b", 1.8);
    [-1, 1].forEach(function (m) { inn += '<g transform="scale(' + m + ' 1)"><path d="M2 ' + f(yt + 14) + ' C30 ' + f(yt) + ' ' + f(58 + 4 * sh_) + ' ' + f(yt + 50) + ' ' + f(56 + 4 * sh_) + ' ' + f((yt + yb) / 2) + ' C54 ' + f(yb - 30) + ' 34 ' + f(yb + 12 + (m > 0 ? 8 : 0)) + ' 2 ' + f(yb - 4) + ' Z" fill="url(#fMus)" stroke="' + INK + '" stroke-width="2.6"/>' + [14, 28, 42].map(function (z) { return P_("M" + (z * 0.6) + " " + f(yt + 26) + " Q" + z * 1.15 + " " + f((yt + yb) / 2) + " " + z * 0.7 + " " + f(yb - 8), MUSD, 1.8, ' opacity=".7"'); }).join("") + '</g>'; }); }
  else inn += P_("M-4 " + f(-390 + B) + " Q6 " + f(-300 + B) + " 0 " + f(-220 + B), SKO, 2.4, ' opacity=".4"') + P_("M-12 " + f(-110 + B) + " L-10 " + f(-46 + B) + " M12 " + f(-110 + B) + " L10 " + f(-46 + B), SKO, 2.2, ' opacity=".4"');
  if (o.swell) inn += hot(34, -52 + B - (bn ? 14 : 0), bn ? 74 : 56, bn ? 80 : 62, o.swell * (bn ? 1.4 : 1));
  if (o.fore) g += bRot(fs("M-36 " + f(B - 6) + " C-40 " + f(B * 0.6) + " -52 -50 -50 -26 Q-48 -8 0 -8 Q48 -8 50 -26 C52 -50 40 " + f(B * 0.6) + " 36 " + f(B - 6) + " Z", "url(#fBlk)", 3.2, INK) + fs("M-28 " + f(B) + " C-30 " + f(B * 0.6) + " -40 -50 -38 -28 Q-34 -17 0 -17 Q34 -17 38 -28 C40 -50 30 " + f(B * 0.6) + " 28 " + f(B) + " Z", "#c99a6e", 2.2, INK));
  g += leg + clipD(d, inn);
  if (o.swell && !bn) g += '<g>' + '<path d="M28 ' + f(-96 + B) + ' C' + f(30 + 34 * o.swell) + ' ' + f(-84 + B) + ' ' + f(30 + 34 * o.swell) + ' ' + f(-32 + B) + ' 32 ' + f(-22 + B) + '" fill="#ee8a74" stroke="' + INK + '" stroke-width="3"/></g>';
  if (o.lig) g += bRot((bn ? '<g transform="translate(-7 -8)">' : "<g>") + [0, 1, 2].map(function (i) { return P_("M22 " + f(-70 + i * 12 + B) + " q" + f(18 + 3 * Math.sin(t * 9)) + " 8 16 " + f(26 - i * 5), INK, 7) + P_("M22 " + f(-70 + i * 12 + B) + " q" + f(18 + 3 * Math.sin(t * 9)) + " 8 16 " + f(26 - i * 5), "#f2c14e", 4); }).join("") + "</g>", 0.35);
  var g0 = g; g = "";
  if (h > 0) {   // الجزمة من ورا
    g += '<path d="M' + (-18 - w * 0.6) + ' ' + f(B + 4) + ' C' + (-w - 2) + ' ' + f(B * 0.6) + ' ' + -w + ' -30 ' + -w + ' 0 H' + w + ' C' + w + ' -30 ' + (w + 2) + ' ' + f(B * 0.6) + ' ' + (18 + w * 0.6) + ' ' + f(B + 4) + ' Z" fill="url(#' + (o.block ? "fRed" : "fBlk") + ')" stroke="' + INK + '" stroke-width="3"/>' + R(-w - 1, -7, 2 * w + 2, 8, INK, 0, 2);
    g += '<path d="M-40 ' + f(B - 46) + ' Q0 ' + f(B - 62) + ' 40 ' + f(B - 46) + ' C46 ' + f(B - 14) + ' 40 ' + f(B + 12) + ' 0 ' + f(B + 14) + ' C-40 ' + f(B + 12) + ' -46 ' + f(B - 14) + ' -40 ' + f(B - 46) + ' Z" fill="url(#' + (o.block ? "fRed" : "fBlk") + ')" stroke="' + INK + '" stroke-width="3.2"/>' + P_("M-28 " + f(B - 38) + " Q-32 " + f(B - 18) + " -24 " + f(B - 2), "#fff", 5, ' opacity=".5"');
  }
  g = g0 + bRot(g);
  if (o.hem !== 0) g += '<path d="M-76 ' + f(-396 + B) + ' Q0 ' + f(-376 + B) + ' 76 ' + f(-396 + B) + ' L92 -1200 H-92 Z" fill="url(#fTr)" stroke="' + INK + '" stroke-width="3.2"/>' + P_("M-74 " + f(-412 + B) + " q74 18 148 0", "#8a7650", 2.2);
  return G(x, y, s, g, r);
}
function brack(x, y0, y1, col, k, side) { k = ease(clamp(k)); if (k <= 0) return ""; var m = lerp(y0, y1, k), e = 13; return P_("M" + f(x - e) + " " + f(y0) + " H" + f(x + e) + " M" + f(x) + " " + f(y0) + " V" + f(m) + " M" + f(x - e) + " " + f(m) + " H" + f(x + e), "#fff", 12) + P_("M" + f(x - e) + " " + f(y0) + " H" + f(x + e) + " M" + f(x) + " " + f(y0) + " V" + f(m) + " M" + f(x - e) + " " + f(m) + " H" + f(x + e), col, 6); }
function brackH(x0, x1, y, col, k) { k = ease(clamp(k)); if (k <= 0) return ""; var c = (x0 + x1) / 2, h = (x1 - x0) / 2 * k, d = "M" + f(c - h) + " " + f(y - 14) + " v28 M" + f(c - h) + " " + f(y) + " H" + f(c + h) + " M" + f(c + h) + " " + f(y - 14) + " v28"; return P_(d, "#fff", 13) + P_(d, col, 7); }
function pill(text, x, y, k, col, sz) { k = pop(k); if (k <= 0) return ""; var w = text.length * sz * (/[ضصشس]/.test(text) ? 0.64 : 0.57) + 44; return G(x, y, k, R(-w / 2 + 4, -sz * 0.78 + 6, w, sz * 1.5, INK, 0, sz * 0.75) + R(-w / 2, -sz * 0.78, w, sz * 1.5, col, 3, sz * 0.75) + T(text, 0, sz * 0.36, sz, "#fff", 900)); }
function zig(x, y, s, t, k, col) { return op(k * (0.6 + 0.4 * Math.sin(t * 14)), G(x, y, s, shape("M-8 -34 L16 -34 L4 -8 L20 -8 L-12 36 L-4 4 L-18 4 Z", col || "#f2c14e", false, 3))); }
function flame(x, y, s, t) { var w = 5 * Math.sin(t * 11 + x); return G(x, y, s, shape("M0 0 C-30 0 -34 -34 -16 -56 C-14 -42 -6 -40 -4 -50 C-4 -72 " + f(4 + w) + " -84 " + f(10 + w) + " -96 C14 -70 34 -54 30 -28 C28 -8 16 0 0 0 Z", "#f0812c", false, 3) + '<path d="M0 -4 C-14 -6 -14 -24 -4 -36 C0 -26 14 -34 ' + f(8 + w * 0.5) + ' -52 C22 -30 18 -6 0 -4 Z" fill="#ffd45c"/>'); }
function cobble(y, n) { var s = R(-600, y, 1840, 900, "#8d8478", 0), i, j; for (j = 0; j < 6; j++) for (i = 0; i < 9; i++) { var q = hash(i * 7 + j * 31), x = -120 + i * 104 + (j % 2) * 50; s += E(x, y + 26 + j * 62, 47 + q * 7, 27 + q * 5, ["#cfc6b6", "#bdb3a2", "#d9d1c2", "#aea493"][Math.floor(q * 4)], 3) + E(x - 12, y + 17 + j * 62, 18, 7, "#fff", 0, ' opacity=".35"'); } return s; }
// الست واقفة بكعب: mama والكعب تحت رجليها
function mamaH(x, y, s, t, o) { var h = 22; return G(x, y - h * s, s, G(0, 0, 1, mama(0, 0, 1, t, Object.assign({ stand: 1 }, o)))) + [[-24, 0.9], [38, 1]].map(function (q) { return G(x + q[0] * s, y, s * q[1], '<path d="M-24 -26 C-26 -34 -22 -38 -16 -36 C-4 -26 12 -14 34 -4 L36 0 H12 C2 -6 -8 -14 -16 -16 L-18 0 H-22 Z" fill="url(#fBlk)" stroke="' + INK + '" stroke-width="1.8" stroke-linejoin="round"/>'); }).join(""); }
function shoeOnly(sh, h) { var full = footSide(0, 0, 1, h, 0, { shoe: sh, hem: 0 }), legS = footSide(0, 0, 1, h, 0, { hem: 0 }); var core = legS.slice(legS.indexOf(">") + 1, legS.length - 4), n = core.replace(/cd\d+/g, "@"), F = full.replace(/cd\d+/g, "@"), i = F.indexOf(n); var inner = F.slice(F.indexOf(">") + 1, F.length - 4); inner = inner.replace(n, '<path d="' + closed([footGeo(h).r(-176, -50), footGeo(h).r(-120, -34), footGeo(h).r(-60, -32), [4, -46], footGeo(h).r(-60, -14), footGeo(h).r(-120, -6), footGeo(h).r(-172, -14)]) + '" fill="#ead9c2" stroke="' + INK + '" stroke-width="2.6"/>'); return inner; }
function pumpAlone(x, y, s, rot, o) { o = o || {}; return G(x, y, s, shoeOnly(o.shoe || "pump", o.h == null ? 105 : o.h), rot); }

// ══ القدم من قدام (الصوابع لتحت) جوه جزمة ببوز: زي بداية المرجع. in 0..1 دخول الرجل، clr 0..1 الشفافية بتمشي من البوز
var VAMP = "M-88 -4 C-98 -60 -96 -130 -68 -200 C-48 -250 -28 -310 -16 -336 C-10 -346 2 -346 8 -336 C20 -310 40 -250 60 -200 C94 -130 98 -60 88 -4 Q50 -66 2 -96 Q-50 -66 -88 -4 Z";
var BACKS = "M-88 -4 C-86 60 -82 130 -72 186 C-56 226 56 226 72 186 C82 130 86 60 88 -4 Q50 -66 2 -96 Q-50 -66 -88 -4 Z";
function footIn(x, y, s, t, o) {
  var dy = 210 * (1 - o.in), c = clamp(o.clr), Y = lerp(-350, 240, c), id = "fi" + (++CLIPN), g = "";
  function part(d, blk) { var st = blk ? "" : P_(d, "#b9a6a8", 9) + P_(d, "#fff", 6); return '<path d="' + d + '" fill="' + (blk ? "url(#fBlk)" : "#fff") + '"' + (blk ? ' stroke="' + INK + '" stroke-width="4"' : ' opacity=".24"') + '/>' + st; }
  g += '<clipPath id="' + id + 'a"><rect x="-200" y="-400" width="400" height="' + f(Math.max(0, Y + 400)) + '"/></clipPath><clipPath id="' + id + 'b"><rect x="-200" y="' + f(Y) + '" width="400" height="900"/></clipPath>';
  function two(d, inner) { return '<g clip-path="url(#' + id + 'a)">' + part(d, 0) + '</g><g clip-path="url(#' + id + 'b)">' + part(d, 1) + (inner || "") + '</g>'; }
  g += two(BACKS, '<path d="M-70 0 C-68 60 -66 120 -58 176 C-44 206 44 206 58 176 C66 120 68 60 70 0 Q40 -50 2 -76 Q-40 -50 -70 0 Z" fill="#ead9c2"/>');
  var ft = footTop(0, dy, 0.9, t, { leg: 1, q: o.in * 0.9, tip: o.red });
  g += ft + two(VAMP, P_("M-62 -120 C-54 -180 -36 -240 -20 -290", "#fff", 9, ' opacity=".55"') + P_("M-80 -20 Q-46 -76 2 -106 Q46 -76 80 -20", "#6b6265", 3));
  if (c > 0.01 && c < 0.99) g += '<rect x="-110" y="' + f(Y - 5) + '" width="220" height="10" rx="5" fill="#fff" opacity=".85"/>';
  if (c > 0.5) g += P_("M-54 -170 C-46 -220 -34 -258 -22 -292", "#fff", 7, ' opacity=".9"') + E(-3, -322, 7, 10, "#fff", 0, ' opacity=".8"');
  return G(x, y, s, g, 180);
}
// الكعب العالي بيعمل إيه في رجليكي: مشهد لكل سطر (0 لـ29). العالم 640×1045، والكاميرا [x, y, zoom] ونصها (320, 522).
var ROOMW = "#f1ddd0", ROOMF = "#d9b48c";
function C0(z) { return camMove([320, 522, 1.0], [320, 522, z || 1.05]); }
function E0(k) { return ease(clamp(k)); }
function rug(y) { return E(320, y, 330, 60, "#d98f95", 3) + E(320, y, 290, 46, "none", 2.4).replace("/>", ' stroke-dasharray="10 9"/>'); }

// 0: زي بداية المرجع: رجلها بتدخل في الجزمة، الكاميرا تقرّب، والجزمة تشف ويبان الصوابع مزنوقة
shot(0, function (u, d) { var c = camK(u, [[0, 320, 520, 1.0], [0.55, 312, 530, 1.03], [1.25, 232, 712, 1.52], [3.6, 230, 722, 1.62]]); return [c[0], c[1], c[2]]; }, function (u, d, t) {
  var in_ = E0((u - 0.08) / 0.5), clr = E0((u - cue(0, "إنتي") + 0.12) / 0.45), red = E0((u - cue(0, "بيعمل")) / 0.5), s = bgC("#e9b7ab");
  for (var i = 0; i < 9; i++) s += circle(330 + (i % 5) * 62 + 12 * (i % 2), 60 + Math.floor(i / 5) * 60 + 26 * Math.sin(i * 1.7), 17 + 6 * hash(i), "#ffe9bf", false, 0.1).replace("<circle", '<circle opacity="' + f(0.6 + 0.3 * Math.sin(t * 2 + i)) + '"');
  s += R(-600, 330, 1840, 1400, "#cf9156", 0) + [0, 1, 2, 3, 4, 5, 6].map(function (i) { return line(-600, 390 + i * 105 + i * i * 4, 1240, 390 + i * 105 + i * i * 4, "#a86f3c", 3) + line(60 + (i * 173) % 560, 390 + i * 105 + i * i * 4, 50 + (i * 173) % 560, 495 + i * 113 + i * i * 4, "#a86f3c", 3); }).join("") + line(-600, 330, 1240, 330, INK, 3);
  s += shape("M-40 -20 H26 L34 520 H-40 Z", "#96283c", true, 3.4);
  s += '<path d="M-60 440 L590 400 L660 960 L-80 1010 Z" fill="#e7a9a6" stroke="' + INK + '" stroke-width="3.4"/><path d="M-30 466 L566 428 L630 934 L-50 982 Z" fill="none" stroke="#c97f80" stroke-width="3" stroke-dasharray="12 10"/>';
  s += E(232, 700, 118, 230, "#a8605f", 0, ' opacity=".28"') + E(462, 700, 110, 170, "#a8605f", 0, ' opacity=".25"');
  s += '<g transform="translate(446 640) rotate(180) scale(-0.92 0.92)">' + footTop(0, 0, 1, t, { leg: 1, wig: 0.8 }) + '</g>';
  s += footIn(222, 625, 0.98, t, { in: in_, clr: clr, red: red * (0.85 + 0.15 * Math.sin(t * 8)) });
  var w = 7 * Math.sin(t * 2.2);
  s += '<path d="M96 -200 L70 ' + f(150 + w) + ' Q130 ' + f(196 - w) + ' 200 ' + f(166 + w) + ' T330 ' + f(172 - w) + ' T450 ' + f(168 + w) + ' T592 ' + f(146 - w) + ' L560 -200 Z" fill="url(#fTr)" stroke="' + INK + '" stroke-width="3.6"/>' + P_("M150 -100 Q140 60 150 " + f(168) + " M262 -100 Q268 60 256 " + f(164) + " M390 -100 Q384 60 398 " + f(160) + " M500 -100 Q510 50 512 " + f(150), "#9c855a", 3, ' opacity=".7"');
  [-1, 1].forEach(function (m) { s += op(red, arrow(222 + m * 152, 800, 222 + m * (96 - 5 * Math.sin(t * 9)), 812, HOT, 6, red)); });
  return s;
});
// 1: الست رقم ٢ من الأمام: قريب على وشها وهي بتفكر، وبعدين الكاميرا ترجع وتقلع الكعب
shot(1, function (u, d) { var q = cue(1, "بترجعي"), c = camK(u, [[0, 320, 372, 1.8], [q - 0.35, 320, 362, 1.9], [q + 0.25, 320, 522, 1.0], [d + 0.4, 320, 530, 1.03]]); return c; }, function (u, d, t) {
  var S = 0.318, X = 320, Y = 172, q = cue(1, "بترجعي"), h = cue(1, "البيت"), s = bg2(ROOMW, ROOMF, 880), think = 1 - E0((u - q + 0.3) / 0.4);
  s += R(20, 300, 170, 580, "#a8704a", 3.4, 6) + R(44, 330, 122, 230, "#b9825a", 2.4, 4) + R(44, 590, 122, 250, "#b9825a", 2.4, 4) + circle(168, 600, 10, "#e2b23c", false, 2.4) + rug(985);
  s += R(478, 250, 124, 146, "#dfe9ee", 3, 4) + G(540, 336, 1, shape("M-30 40 L-12 -10 L6 14 L18 -6 L36 40 Z", "#8fae7a", false, 2));
  var a = clamp((u - h + 0.2) / 0.45), b = clamp((u - h + 0.12) / 0.45), off = u > h - 0.2 ? 1 : 0, hop = off ? 12 * Math.abs(Math.sin(clamp((u - h + 0.2) / 0.5) * 3.14)) : 0;
  var z = lerp(1, 1.9, think), k = Math.pow(1 / (S * z), 0.72) * 1.2, jy = 14 * Math.sin(t * 6) * a;
  var r = [[lerp(318, 380, think), lerp(760, 830, think)], [lerp(296, 120, think), lerp(1090, 372, think) + 5 * Math.sin(t * 4)]];
  var o = { heel: 1 - off, gx: think * 0.55 * Math.sin(t * 1.5 + 0.6), gy: -0.5 * think, worry: think, sm: off, r: r };
  if (off) { o.l = [[lerp(-318, -400, a), lerp(760, 720, a)], [lerp(-296, -500, a), lerp(1090, 300, a) + jy]]; o.r = [[lerp(318, 400, a), lerp(760, 720, a)], [lerp(296, 500, a), lerp(1090, 300, a) - jy]]; }
  s += E(X, 1022, 120, 13, "#8c5a5c", 0, ' opacity=".35"') + GB(X, Y - hop, S, lwk(bodyF(t, o), k));
  if (off) s += pumpAlone(lerp(350, 545, a), 1000 - 260 * Math.sin(a * 3.14), 0.5, 380 * a - 14, {}) + pumpAlone(lerp(285, 100, b), 1000 - 300 * Math.sin(b * 3.14), 0.5, -90 * b, {});
  s += op(E0((u - cue(1, "بتقلعيه")) / 0.3), sparkle(320, 960, t, 1, 6, 210));
  return s + G(436, 250, 0.62 * think, qMark(0, 0, nk(u, 1, "ليه"), t, 1));
});
// 2: القدم عريضة، وبوز الجزمة مدبب
shot(2, C0(1.04), function (u, d, t) {
  var w = nk(u, 2, "عريضة", 0.5), z = E0((u - cue(2, "وبوز") + 0.1) / 0.6), p = E0((u - cue(2, "ضيق")) / 0.5), s = paper() + bgC("#efc9c0");
  s += footTop(lerp(320, 185, z), 600, lerp(1.45, 1.12, z), t, { wig: 1 });
  s += G(lerp(900, 465, z), 600, 1, shoeTop(0, 0, 1.12, {}));
  s += brackH(lerp(320 - 152, 185 - 118, z), lerp(320 + 160, 185 + 124, z), lerp(238, 316, z), BLUE, w) + pill("عريضة", lerp(320, 185, z), lerp(172, 250, z), w, BLUE, 42);
  if (p > 0) s += ring(461, 262, 62, t, p) + pill("ضيق ومدبب", 455, 925, nk(u, 2, "ضيق"), HOT, 38);
  return s + pill("رجلك", 185, 955, nk(u, 2, "رجلك"), OKG, 36);
});
// 3: الصوابع بتتزنق جوه جزمة شفافة
shot(3, camMove([320, 560, 1.0], [320, 470, 1.2]), function (u, d, t) {
  var a = E0((u - 0.1) / 0.7), q = E0((u - cue(3, "بتتزنق")) / 0.5) , s = paper() + bgC("#efc9c0"), y = lerp(760, 640, a);
  s += footTop(320, y, 1.55, t, { q: q, tip: q * (0.8 + 0.2 * Math.sin(t * 8)) }) + shoeTop(320, 640 - 20, 1.62, { clear: 1 });
  [-1, 1].forEach(function (m) { s += op(q, arrow(320 + m * 270, 380, 320 + m * (165 - 10 * Math.sin(t * 8)), 400, HOT, 9, q)); });
  return s;
});
// 4: حافية: الوزن على الكعب والمقدمة
function kg(x, y, s, txt) { return G(x, y, s, circle(0, -56, 22, "none", false, 9) + shape("M-46 -36 H46 L62 50 H-62 Z", "#5b6672", true, 3.4) + T(txt || "وزنك", 0, 22, 34, "#fff", 900)); }
shot(4, C0(1.06), function (u, d, t) {
  var a = nk(u, 4, "كعب", 0.4), b = nk(u, 4, "ومقدمتها", 0.4), w = E0((u - cue(4, "وزنك")) / 0.5), s = bg2("#e9e2cf", "#cdb489", 850), X = 410, Y = 850, S = 1.75;
  s += footSide(X, Y, S, 0, t, { ball: 0.75 * clamp(b), heel: 0.75 * clamp(a) });
  s += op(w * 0.85, arrow(X - 122 * S, 330 + 14 * Math.sin(t * 5), X - 122 * S, 610 + 14 * Math.sin(t * 5), BLUE, 16, w));
  s += op(clamp(a), arrow(X - 146 * S, 940, X - 146 * S, 872, BLUE, 12, a)) + op(clamp(b), arrow(X + 8 * S, 940, X + 8 * S, 872, BLUE, 12, b));
  return s + pill("الكعب", X - 146 * S + 10, 975, a, BLUE, 34) + pill("المقدمة", X + 20, 975, b, BLUE, 34) + G(480, 420, pop(w), kg(0, 0, 1.25));
});
// 5: الكعب بيعلى والوزن بيتزحلق
shot(5, C0(1.06), function (u, d, t) {
  var k = E0((u - cue(5, "تلبسي")) / 0.7), z = E0((u - cue(5, "الوزن")) / 1.3), h = 108 * k, X = 400, Y = 880, S = 1.6, g = footGeo(h), s = bg2("#e9e2cf", "#cdb489", 893);
  s += footSide(X, Y, S, h, t, { shoe: k > 0.02 ? "pump" : null, clear: 0.95, ball: 0.35 + 0.65 * z, heel: 0.6 * (1 - z) });
  var hp = g.r(-140, -46), a = [X + hp[0] * S, Y + hp[1] * S], b = [X + 0 * S, Y - 40 * S], p = mix(a, b, z);
  if (z > 0) { for (var i = 0; i < 5; i++) { var q = mix(a, b, clamp(z - i * 0.09)); s += op(0.4 - i * 0.07, circle(q[0], q[1], 26, "#5b6672", false, 0)); } s += G(p[0], p[1], 0.62, kg(0, 0, 1)); s += arrow(a[0] + 40, a[1] - 90, b[0] - 10, b[1] - 80, HOT, 11, z); }
  return s;
});
// 6: مسطرة ومقياس الضغط
shot(6, C0(1.05), function (u, d, t) {
  var k = 0.25 + 0.75 * E0((u - cue(6, "الكعب")) / 1.0), pr = lerp(0.25, 1, E0((u - cue(6, "الضغط")) / 1.6)), h = 125 * k, X = 330, Y = 880, S = 1.4, g = footGeo(h), s = bg2("#efd8cf", "#cf9f86", 891), hx = X + g.r(-156, 0)[0] * S - 62;
  s += footSide(X, Y, S, h, t, { shoe: "pump", clear: 0.95, ball: pr * (0.9 + 0.1 * Math.sin(t * 8)) });
  s += brack(hx, Y + 10, Y - h * S, BLUE, 1);
  s += R(520, 330, 70, 440, "#f8f2e4", 3.4, 35) + '<clipPath id="gq"><rect x="526" y="336" width="58" height="428" rx="29"/></clipPath><g clip-path="url(#gq)">' + R(520, 770 - 430 * pr, 70, 460, HOT, 0) + R(530, 770 - 430 * pr, 14, 460, "#fff", 0).replace("/>", ' opacity=".25"/>') + '</g>' + [0, 1, 2, 3, 4].map(function (i) { return line(590, 400 + i * 75, 606, 400 + i * 75, INK, 3); }).join("");
  s += arrow(X + 10, 720, X + 6, 805, HOT, 6 + 12 * pr, 1) ;
  return s + pill("الضغط", 545, 285, nk(u, 6, "الضغط"), HOT, 38);
});
// 7: آخر اليوم: حرقان تحت الصوابع
shot(7, camMove([320, 540, 1.0], [320, 480, 1.1]), function (u, d, t) {
  var k = E0((u - cue(7, "بحرقان")) / 0.5), n = E0((u - cue(7, "آخر")) / 0.4), s = paper() + bgC("#f0cdbd") + op(n * 0.55, bgC("#4b4a78"));
  s += G(320, 640, 1, footTop(0, 0, 1.5, t, { sole: 1, hot: k * (0.85 + 0.15 * Math.sin(t * 9)) }));
  [[-120, 0], [-55, 0], [15, 0], [80, 0], [140, 0]].forEach(function (p, i) { s += op(k, flame(320 + p[0], 560 - 18 * Math.abs(p[0]) / 100, 0.72 + 0.14 * Math.sin(t * 9 + i), t + i)); });
  return s + op(n, clockC(530, 190, 72, 9 / 12, t, "#f2c14e"));
});
// 8: عصب مضغوط بين الصباع التالت والرابع
shot(8, camMove([320, 560, 1.0], [345, 420, 1.3]), function (u, d, t) {
  var k = E0((u - cue(8, "تنميل")) / 0.5), z = nk(u, 8, "عصب", 0.5), q = 0.55 * E0((u - cue(8, "مضغوط")) / 0.4), s = paper() + bgC("#f0cdbd"), X = 320, Y = 680, S = 1.55;
  s += footTop(X, Y, S, t, { sole: 1, hot: 0.35, q: q });
  var N = [[10, 190], [16, 80], [30, -20], [40, -88], [42, -128]], A = [[42, -128], [30, -160], [26, -196]], B = [[42, -128], [56, -158], [62, -178]], n = [N, A, B].map(function (P) { return P_(smooth(P), INK, 13) + P_(smooth(P), "#f2c14e", 8); }).join("");
  // عضم مشط القدم
  var bones = [[-58, -118, -40, 20], [-12, -128, -12, 20], [18, -124, 8, 24], [60, -108, 30, 30], [84, -84, 46, 40]].map(function (b) { return P_("M" + b[0] * (1 - 0.1 * q) + " " + b[1] + " L" + b[2] + " " + b[3], INK, 25) + P_("M" + b[0] * (1 - 0.1 * q) + " " + b[1] + " L" + b[2] + " " + b[3], "#f3ead6", 20); }).join("");
  s += op(E0((u - 0.3) / 0.5) * 0.8, G(X, Y, S, bones)) + op(E0((u - cue(8, "معاه")) / 0.4), G(X, Y, S, n + E(41, -112, 13, 19 + 2 * Math.sin(t * 8), "#e88a2e", 3)));
  s += zig(X + 20, 330, 1.1, t, k) + zig(X + 118, 350, 1.0, t + 0.3, k);
  if (z > 0) s += ring(X + 41 * S, Y - 112 * S, 50, t, clamp(z)) + pill("عصب مضغوط", 330, 765, z, "#d17a1e", 40);
  return s;
});
// 9: طب والساق؟
shot(9, camMove([320, 640, 1.15], [320, 430, 1.1]), function (u, d, t) {
  return bg2("#e3e6dc", "#c0b193", 900) + legBack(210, 900, 1.65, 100, t, {}) + legBack(430, 900, 1.65, 100, t, {}) + qMark(320, 300, nk(u, 9, "والساق"), t, 1.6);
});
// 10: السمانة بتقصر لما الكعب يعلى
shot(10, camMove([300, 560, 1.0], [280, 470, 1.16]), function (u, d, t) {
  var k = E0((u - cue(10, "بيرفع")) / 0.7), h = 110 * k, m = E0((u - cue(10, "فعضلة") + 0.1) / 0.4), sh = E0((u - cue(10, "بتفضل")) / 0.6), X = 400, Y = 890, S = 1.5, g = footGeo(h), s = bg2("#e3e6dc", "#c0b193", 902);
  s += footSide(X, Y, S, h, t, { shoe: k > 0.02 ? "pump" : null, clear: 0.95, musc: m, short: sh });
  var bx = X + (g.A[0] - 118) * S, y0 = Y + (g.A[1] - 356) * S, yb = lerp(-150, -196, sh);
  s += brack(bx, y0, Y + (g.A[1] + yb) * S, HOT, m);
  if (k > 0 && k < 1) s += arrow(X - 330, Y - 20, X - 330, Y - 140, BLUE, 12, k);
  return s + pill("السمانة", 425, 400, nk(u, 10, "السمانة"), HOT, 36);
});
// 11: مقارنة: فلات وكعب من ورا
shot(11, camMove([320, 540, 1.0], [320, 500, 1.06]), function (u, d, t) {
  var k = E0((u - cue(11, "ألياف")) / 0.4), z = nk(u, 11, "أقصر", 0.5), s = bg2("#dfe5e6", "#b9b3a2", 880), S = 1.62;
  s += legBack(170, 880, S, 0, t, { musc: k, short: 0 }) + legBack(460, 880, S, 100, t, { musc: k, short: 0.85 });
  s += brack(290, 880 - 410 * S, 880 - 196 * S, BLUE, k) + brack(580, 880 - (410 + 106) * S, 880 - (106 + 232 - 14) * S + 6, HOT, (u - cue(11, "أقصر") + 0.3) / 0.5);
  s += pill("بتلبس فلات", 170, 965, 1 + k, BLUE, 32) + pill("كعب دايمًا", 460, 965, 1 + k, HOT, 32);
  return s + pill("-١١٪", 330, 760, nk(u, 11, "حداشر"), HOT, 64);
});
// 12: جزمة فلات والوتر مشدود بيوجع
shot(12, camMove([320, 600, 1.0], [290, 620, 1.14]), function (u, d, t) {
  var p = E0((u - cue(12, "بيتوجعوا")) / 0.4), s = bg2("#e7e0ea", "#b8a9b4", 902), X = 400, Y = 890, S = 1.55, dn = E0((u - 0.2) / 0.8);
  s += footSide(X, Y, S, 70 * (1 - dn), t, { shoe: dn > 0.95 ? "flat" : null, clear: 0.55, musc: 1, short: 0.9, ten: Math.max(0.1, p) });
  s += zig(110, 690, 1.3, t, p) + zig(90, 560, 1.0, t + 0.4, p) + zig(120, 800, 1.0, t + 0.8, p);
  if (dn > 0.9) s += arrow(X - 185 * S - 10, 640, X - 185 * S - 10, 850, HOT, 9, p);
  return s + pill("الوتر بيتشد", 385, 560, nk(u, 12, "بيتوجعوا"), HOT, 38) + pill("جزمة فلات", 420, 965, nk(u, 12, "جزمة"), "#9a6535", 36);
});
// 13: الحمل بيطلع للركبة
shot(13, camMove([310, 700, 1.15], [300, 420, 1.05]), function (u, d, t) {
  var k = E0((u - cue(13, "بيطلع")) / 1.0), kn = E0((u - cue(13, "الركبة")) / 0.4), h = 108, X = 400, Y = 940, S = 1.2, g = footGeo(h), s = bg2("#e0e6da", "#b7ad92", 950), P = [[4, -10], g.r(-60, -40), g.A, g.L(0, -180), g.L(2, -400)].map(function (p) { return [X + p[0] * S, Y + p[1] * S]; });
  s += footSide(X, Y, S, h, t, { shoe: "pump", clear: 0.9, thigh: 1, ball: 0.8 });
  s += flow(P, t, 7, HOT, 0.6, 11, k) + op(k * 0.35, P_(smooth(P), HOT, 14)) + hot(P[4][0], P[4][1] - 26, 110, 100, kn * (0.8 + 0.2 * Math.sin(t * 7)));
  if (kn > 0) s += ring(P[4][0], P[4][1] - 26, 88, t, kn);
  return s + pill("الركبة", 480, P[4][1] - 20, nk(u, 13, "الركبة"), HOT, 44);
});
// 14: الركبة من جوه + ٢٣٪
shot(14, C0(1.06), function (u, d, t) {
  var a = E0((u - cue(14, "الحمل")) / 0.6), z = E0((u - cue(14, "زاد")) / 1.6), s = paper() + bgC("#efc7ae") + '<rect x="-600" y="-600" width="1840" height="2300" fill="url(#hatch)" opacity=".3"/>';
  s += '<path d="M130 -200 C120 160 60 300 90 470 C120 620 110 760 130 1300 H510 C530 760 520 620 550 470 C580 300 520 160 510 -200 Z" fill="#f3b9a2" stroke="' + INK + '" stroke-width="4"/>';
  var gap = 1 - 0.55 * a;
  s += fs("M236 -200 L244 260 C170 300 150 390 196 440 C236 470 290 466 320 428 C350 466 404 470 444 440 C490 390 470 300 396 260 L404 -200 Z", "#f6eedd", 4) + fs("M186 430 C236 480 290 478 320 440 C350 478 404 480 454 430 C446 462 410 486 380 484 C350 482 338 466 320 458 C302 466 290 482 260 484 C230 486 194 462 186 430 Z", "#a9cfe0", 3);
  var y = lerp(530, 508, a); s += G(0, y - 530, 1, fs("M180 530 C230 516 280 516 316 536 C360 516 410 516 460 530 C470 590 420 640 402 700 L396 1300 H244 L238 700 C220 640 170 590 180 530 Z", "#f6eedd", 4) + fs("M178 530 C228 508 282 508 318 530 C358 508 412 508 462 530 C412 540 360 536 318 548 C280 536 228 540 178 530 Z", "#a9cfe0", 3));
  s += [-1, 1].map(function (m) { return P_("M" + (320 + m * 152) + " 400 C" + (320 + m * 176) + " 460 " + (320 + m * 176) + " 540 " + (320 + m * 150) + " 610", "#c9b48a", 13) }).join("");
  s += hot(245, 492, 130, 95, z * (0.9 + 0.1 * Math.sin(t * 8))) + arrow(245, 230, 245, 400, HOT, 10 + 10 * z, a) + arrow(245, 800, 245, 610, HOT, 10 + 10 * z, a);
  s += pill("من جوه", 150, 330, nk(u, 14, "جوه"), BLUE, 34);
  var n = counter(u, cue(14, "زاد"), cue(14, "وعشرين") + 0.3, 5, 23); s += pill("+" + ar(n) + "٪", 420, 770, nk(u, 14, "زاد"), HOT, 84);
  return s + op(E0((u - cue(14, "عن") + 0.1) / 0.4), card(390, 850, 220, 150, "#f8f2e4") + G(530, 975, 0.22, footSide(0, 0, 1, 0, t, { hem: 0 })) + T("حافية", 445, 940, 30, INK, 900));
});
// 15: العريض زي الرفيع
shot(15, camMove([320, 560, 1.0], [320, 520, 1.05]), function (u, d, t) {
  var a = nk(u, 15, "العريض", 0.4), b = nk(u, 15, "الرفيع", 0.4), r = E0((u - cue(15, "الركبة")) / 0.4), s = bg2("#e6dfd0", "#c3ad8c", 920), S = 0.98;
  [[205, "block"], [520, "pump"]].forEach(function (q) { var g = footGeo(104); s += footSide(q[0], 912, S, 104, t, { shoe: q[1], thigh: 1 }); s += hot(q[0] + g.A[0] * S, 912 + (g.A[1] - 415) * S, 100, 90, r * (0.8 + 0.2 * Math.sin(t * 7))); });
  s += ring(205 + footGeo(104).r(-156, 0)[0] * S, 870, 60, t, clamp(a)) + ring(520 + footGeo(104).r(-156, 0)[0] * S, 870, 48, t, clamp(b));
  return s + pill("عريض", 170, 968, a, "#a33346", 40) + pill("رفيع", 480, 968, b, INK, 40) + pill("=", 300, 340, nk(u, 15, "أكتر"), HOT, 80);
});
// 16: الكعب بينزل في الحفرة، والقدم تتلوي من تحت عند الكاحل والساق واقفة
shot(16, function (u, d) { var q = cue(16, "تلويه"); return camK(u, [[0, 320, 600, 1.05], [q - 0.4, 325, 634, 1.14], [q + 0.1, 415, 690, 1.2], [d + 0.4, 418, 694, 1.23]]); }, function (u, d, t) {
  var q = cue(16, "تلويه"), b = nk(u, 16, "قاعدة", 0.4), hol = E0((u - cue(16, "حفرة") + 0.2) / 0.3), v = clamp((u - q + 0.3) / 0.32), r = v < 1 ? v * v * (3 - 2 * v) : 1 + 0.07 * Math.exp(-(u - q - 0.02) * 7) * Math.sin((u - q) * 22), k = clamp(r), wob = 1.6 * Math.sin(t * 6) * (1 - k);
  var s = paper() + bgC("#cfe0e4") + R(-600, 520, 1840, 400, "#d8b9a0", 0) + [0, 1, 2, 3, 4].map(function (i) { return R(-40 + i * 190, 560, 110, 180, "#9c5f4c", 3, 4); }).join("") + cobble(850);
  s += op(hol, E(312, 905, 78, 34, "#2b2320", 3.4));
  var S = 1.75, L = 184 * S, bd = 40 * r, th = bd * Math.PI / 180, ln = -3 * k, X = 320 - 8 * k + L * Math.sin(th) - 14 * k, Y = 880 + 28 * k + L * (1 - Math.cos(th));
  s += legBack(X, Y, S, 100, t, { roll: wob + ln, bend: bd, swell: k * 0.7, fore: 1 });
  s += op(1 - k, brackH(296, 344, 925, BLUE, b)) + op(1 - k, pill("قاعدة صغيرة", 320, 985, b, BLUE, 36));
  if (k > 0) s += op(k, P_("M622 640 C664 700 660 800 598 852 M598 852 l6 -36 M598 852 l36 -8", HOT, 10)) + zig(236, 640, 1.2, t, k) + zig(276, 560, 0.9, t + 0.4, k);
  return s + pill("الكاحل", 495, 700, k > 0.2 ? 0 : nk(u, 16, "الكاحل"), HOT, 40);
});
// 17: طوارئ
shot(17, C0(1.05), function (u, d, t) {
  var n = counter(u, cue(17, "ودّت"), cue(17, "ألف") + 0.2, 20, 120), s = bg2("#d3e2ea", "#9aa3a8", 860), ax = lerp(-260, 250, E0((u - cue(17, "إصابات") + 0.2) / 1.1));
  s += R(330, 300, 280, 560, "#f6f1e6", 3.6, 4) + R(360, 250, 220, 60, "#e25a4b", 3.4, 6) + T("طوارئ", 470, 294, 40, "#fff", 900) + R(446, 340, 48, 110, "#e25a4b", 0, 4) + R(415, 371, 110, 48, "#e25a4b", 0, 4) + [0, 1, 2, 3].map(function (i) { return R(356 + (i % 2) * 150, 490 + Math.floor(i / 2) * 110, 78, 80, "#a9cfe0", 3, 3); }).join("") + R(420, 730, 100, 130, "#7aa0b2", 3.4, 3) + line(470, 730, 470, 860, INK, 3);
  s += line(-600, 940, 1240, 940, "#f8f2e4", 8, ' stroke-dasharray="60 44"') + ambul(ax, 920, 1.25, t);
  s += op(clamp(nk(u, 17, "ودّت")), card(40, 60, 400, 170)) + op(clamp(nk(u, 17, "ودّت")), T("+" + ar(n) + "٬٠٠٠", 240, 170, 88, HOT, 900));
  return s + pill("في ١١ سنة", 170, 285, nk(u, 17, "حداشر"), BLUE, 40);
});
// 18: التواء أو شد
shot(18, camMove([320, 620, 1.0], [320, 640, 1.06]), function (u, d, t) {
  var q = cue(18, "التواء"), v = clamp((u - q + 0.18) / 0.3), r = v < 1 ? v * v * (3 - 2 * v) : 1 + 0.08 * Math.exp(-(u - q - 0.12) * 6) * Math.sin((u - q) * 22), k = clamp(r), z = E0((u - cue(18, "نصها") + 0.2) / 0.6), s = bg2("#dfe8e6", "#b9c4bf", 860);
  // نفس التواء مشهد 16: القدم بتلف من تحت عند الكاحل والساق واقفة
  var S = 1.6, L = 184 * S, bd = 40 * r, th = bd * Math.PI / 180, X = lerp(220, 295, k), Y = 890 + L * (1 - Math.cos(th));
  s += E(X - L * Math.sin(th) * 0.55, 896, 80 + 60 * k, 13, "#8f9c96", 0, ' opacity=".5"');
  s += legBack(X, Y, S, 100, t, { roll: 1.4 * Math.sin(t * 6) * (1 - k) - 3 * k, bend: bd, swell: k * 0.8, fore: 1, lig: k > 0.3 ? 1 : 0 });
  if (k > 0) s += op(k, P_("M404 668 C440 724 436 800 384 846 M384 846 l6 -34 M384 846 l34 -8", HOT, 9)) + zig(110, 640, 1.2, t, k) + zig(150, 555, 0.9, t + 0.4, k);
  var a = -1.5708 + 6.283 * 0.55 * z, R0 = 84; s += circle(505, 330, R0, "#f8f2e4", false, 4) + '<path d="M505 330 L505 ' + (330 - R0) + ' A' + R0 + ' ' + R0 + ' 0 ' + (0.55 * z > 0.5 ? 1 : 0) + ' 1 ' + f(505 + R0 * Math.cos(a)) + ' ' + f(330 + R0 * Math.sin(a)) + ' Z" fill="' + HOT + '" stroke="' + INK + '" stroke-width="3"/>' + op(z, T("أكتر من النص", 505, 462, 28, INK, 900));
  return s + pill("التواء", 508, 640, nk(u, 18, "التواء"), HOT, 38) + pill("شد", 510, 735, nk(u, 18, "شد"), "#d17a1e", 44);
});
// 19: ماشية جوه البيت بالكعب، كاحلها يتلوي، وتقع على الأرض
shot(19, function (u, d) { var q = cue(19, "الإصابات"); return camK(u, [[0, 320, 522, 1.0], [q + 0.1, 320, 530, 1.03], [q + 0.8, 326, 610, 1.05], [d + 0.4, 326, 620, 1.08]]); }, function (u, d, t) {
  var q = cue(19, "الإصابات") - 0.12, h = E0((u - cue(19, "نص") + 0.2) / 0.4), tw = E0((u - q) / 0.25), g = clamp((u - q - 0.3) / 0.45), fl = g * g, land = u - q - 0.75, wk = 1 - clamp((u - q + 0.1) / 0.15), s = bg2(ROOMW, ROOMF, 850);
  s += R(40, 540, 250, 190, "#8fa9a0", 3.4, 26) + R(20, 636, 290, 156, "#a5bdb4", 3.4, 24) + R(40, 788, 26, 64, "#8a5a35", 3) + R(264, 788, 26, 64, "#8a5a35", 3) + R(500, 560, 104, 290, "#a8704a", 3.4, 6) + R(516, 580, 72, 110, "#b9825a", 2.4, 4) + R(516, 710, 72, 110, "#b9825a", 2.4, 4) + circle(522, 702, 6, "#e2b23c", false, 2) + R(516, 500, 40, 60, "#6f8f86", 3, 4) + P_("M536 500 q-26 -40 -40 -44 M536 500 q0 -50 6 -66 M536 500 q24 -34 44 -36", "#6d9a5c", 9);
  s += '<ellipse cx="320" cy="975" rx="330" ry="62" fill="#d98f95" stroke="' + INK + '" stroke-width="3.2"/><ellipse cx="320" cy="975" rx="296" ry="48" fill="none" stroke="#b9686f" stroke-width="2.6" stroke-dasharray="10 8"/>';
  // المشي ناحية الكاميرا
  var ph = Math.min(u, q) * Math.PI / 0.4, sL = Math.max(0, Math.sin(ph)) * wk, sR = Math.max(0, -Math.sin(ph)) * wk, ap = ease(clamp(u / q)), S = lerp(lerp(0.245, 0.3, ap), 0.315, fl), ft = lerp(925, 985, ap);
  var P2 = function (a, b, k) { return [lerp(a[0], b[0], k), lerp(a[1], b[1], k)]; }, w = Math.sin(t * 13) * (1 - fl);
  var stand = ft - 1716 * S - 8 * Math.abs(Math.sin(ph)) * wk + 14 * tw, shake = land > 0 ? 9 * Math.exp(-land * 7) * Math.sin(land * 34) : 0;
  var X = lerp(320 + 7 * Math.sin(ph) * wk - 16 * tw, 408, fl), Y = lerp(stand, 936, fl) + shake;
  var L = [P2(P2([-114, 1880 - 60 * sL], [-190, 1850], tw), [-560, 890], fl), P2(P2([-118, 2560 - 190 * sL], [-250, 2500], tw), [-955, 1060], fl), lerp(52 * tw, 150, fl), tw];
  var Rr = [P2([114, 1880 - 60 * sR], [400, 690], fl), P2([118, 2560 - 190 * sR], [400, 1150], fl), lerp(0, -14, fl), 0];
  var sw = Math.sin(ph) * wk, l = [P2(P2([-322, 760], [-430, 640], tw), [-420, 800], fl), P2(P2([-300 + 60 * Math.max(0, sw), 1090 - 90 * Math.max(0, sw)], [-620, 460 + 40 * w], tw), [-590, 1010], fl)], r = [P2(P2([322, 760], [430, 640], tw), [440, 720], fl), P2(P2([300 - 60 * Math.max(0, -sw), 1090 - 90 * Math.max(0, -sw)], [600, 380 - 40 * w], tw), [600, 1085], fl)];
  s += E(lerp(320, 300, fl), ft - 1, lerp(105, 250, fl), lerp(13, 18, fl), "#8c5a5c", 0, ' opacity=".35"');
  var H = "M-80 -10 L0 -84 L80 -10 V80 H-80 Z"; s += G(lerp(530, 190, fl), lerp(200, 330, fl), pop(h), G(0, 0, 0.9, shape(H, "#f8f2e4", false, 4) + clipD(H, R(-90, -90, 90, 180, HOT, 0)) + P_(H, INK, 4) + T("½", 0, 56, 74, INK, 900)));
  s += bodyJ(X, Y, S, t, { rot: lerp(-15 * tw + 1.5 * sw, 7, fl), L: L, R: Rr, l: l, r: r, sit: fl > 0.45, worry: tw, gy: 0.8 * tw, gx: -0.7 * tw, shut: land > -0.12 && land < 0.35 ? 1 : 0 }, 2.7);
  if (tw > 0 && fl < 0.3) s += zig(200, 850, 1.1, t, tw) + zig(165, 930, 0.8, t + 0.4, tw);
  if (land > 0) {
    var e = clamp(land / 0.5), ax = X + (-955) * S, ay = Y + 40 * S;
    s += op(1 - e, [-1, 1].map(function (m) { return [0, 1, 2].map(function (i) { return circle(400 + m * (90 + 90 * e + 34 * i), 985 - 16 * i * e, 20 - 4 * i + 10 * e, "#efe3cf", true, 2.4); }).join(""); }).join(""));
    s += op(e, zig(ax - 6, ay - 120, 1.0, t, 1) + zig(ax + 60, ay - 150, 0.8, t + 0.4, 1) + sparkle(X + 10, Y - 1330 * S, t, 1, 5, 70));
  }
  return s;
});
// 20: الجزمة دي مناسبة؟
shot(20, C0(1.06), function (u, d, t) {
  var s = paper() + bgC("#e9dcc3"), b = 5 * Math.sin(t * 2.4);
  s += G(195, 640, 1, shoeTop(0, 0, 1.15, {}), -7 + b * 0.3) + G(445, 640, 1, shoeTop(0, 0, 1.15, {}), 7 - b * 0.3);
  return s + qMark(320, 200, nk(u, 20, "منين"), t, 1.6) + op(clamp(nk(u, 20, "مناسبة")), ring(158, 335, 66, t, 1) + ring(484, 335, 66, t, 1));
});
// 21: الورقة والقلم
function sheetP() { return paper() + bgC("#d9b48c") + [0, 1, 2, 3, 4, 5].map(function (i) { return line(-600, -20 + i * 210, 1240, -20 + i * 210, "#b58d63", 3); }).join("") + G(320, 560, 1, R(-262, -452, 530, 890, INK, 0, 4).replace("/>", ' opacity=".25"/>') + R(-270, -460, 530, 890, "#fdfaf1", 3, 4), -2); }
function pencil(x, y, s) { return G(x, y, s, shape("M0 0 L12 -34 L34 -22 Z", "#f0d3a6", false, 2.6) + shape("M12 -34 L150 -262 L176 -248 L34 -22 Z", HOT, false, 3) + circle(4, -8, 5, INK, false, 0) + shape("M150 -262 L164 -286 L190 -272 L176 -248 Z", "#e9a7a7", false, 3)) + G(x + 92 * s, y - 118 * s, s * 1.15, shape("M-34 -28 C-44 -10 -40 16 -20 30 L30 74 L96 40 C80 -8 66 -40 36 -50 C10 -58 -20 -50 -34 -28 Z", SKINB, false, 3) + P_("M-32 -20 q26 8 48 -6 M-38 0 q28 10 54 -4 M-28 20 q26 6 46 -6", SKO, 2.4) + shape("M22 82 L104 34 L190 160 L110 220 Z", BLOUSE, true, 3)); }
shot(21, C0(1.03), function (u, d, t) {
  var a = cue(21, "وارسمي"), b = cue(21, "وحطي"), p = clamp((u - a) / (b - a - 0.25)), up = E0((u - b + 0.25) / 0.4), dn = E0((u - cue(21, "الجزمة")) / 0.5), X = 320, Y = 570, S = 1.42, s = sheetP(), st = E0(u / 0.5);
  s += traceL(X, Y, S, p, "#3a332e", 5);
  if (up < 1) s += op(1 - up, footTop(X, Y - 160 * up + 120 * (1 - st), S, t, {}));
  if (p > 0 && up < 0.5) { var q = tracePt(X, Y, S, p); s += pencil(q[0], q[1], 0.95); }
  if (dn > 0) s += op(dn, shoeTop(X, Y - 160 * (1 - dn), S, {}));
  return s;
});
// 22: الرجل بتكبر من الصبح لآخر اليوم
shot(22, C0(1.05), function (u, d, t) {
  var k = E0((u - cue(22, "بتكون")) / 0.9), n = E0((u - 0.2) / 1.0), s = paper() + bgC("#f3e2b8") + op(n * 0.6, bgC("#56558a")), X = 320, Y = 640, S = 1.3;
  s += op(1 - n, sunS(110, 170, 50, t)) + op(n, circle(110, 170, 50, "#f7ecc4", false, 3) + '<circle cx="132" cy="156" r="42" fill="#8d89a0"/>') + clockC(520, 180, 74, lerp(0.67, 0.75, 0) + 0.08 * n, t);
  s += G(X, Y, 1, G(0, 0, 1 + 0.13 * k, footTop(0, 0, S, t, { tip: 0, hot: 0.3 * k })));
  s += op(k, G(X, Y, S, P_(poly(footOutP().filter(function (p) { return p[1] < 90; }).map(function (p) { return [p[0] * 0.9, p[1] * 0.92]; })), "#fff", 5, ' stroke-dasharray="14 12"')));
  [-1, 1].forEach(function (m) { s += op(k, arrow(X + m * 170, 560, X + m * (235 + 8 * Math.sin(t * 6)), 560, HOT, 10, k)); });
  return s + pill("أكبر حجم", 320, 960, nk(u, 22, "أكبر"), HOT, 42);
});
// 23: الرسمة طالعة برا الجزمة
shot(23, camMove([320, 560, 1.0], [320, 470, 1.14]), function (u, d, t) {
  var k = E0((u - cue(23, "طالعة") + 0.15) / 0.5), q = E0((u - cue(23, "بتعصر")) / 0.35), X = 320, Y = 570, S = 1.42, s = sheetP(), dd = poly(footOutP()) + " Z";
  s += op(k * (0.8 + 0.2 * Math.sin(t * 7)), G(X, Y, S, '<path d="' + dd + '" fill="' + HOT + '"/><path d="' + dd + '" fill="url(#hatchW)"/>')) + traceL(X, Y, S, 1, "#3a332e", 5) + shoeTop(X, Y, S, {});
  [-1, 1].forEach(function (m) { s += op(q, arrow(X + m * 275, 395, X + m * (172 - 8 * Math.sin(t * 9)), 420, HOT, 12, q)); });
  return s + pill("طالعة برا", 470, 215, nk(u, 23, "طالعة"), HOT, 38) + op(k, line(470, 248, 462, 330, HOT, 4));
});
// 24: عضمة الصباع الكبير + العيلة
shot(24, function (u, d) { var a = E0((u - 0.6) / 1.2), b = E0((u - cue(24, "خصوص") + 0.1) / 0.5); return [lerp(lerp(320, 250, a), 320, b), lerp(lerp(560, 470, a), 522, b), lerp(lerp(1, 1.35, a), 1, b)]; }, function (u, d, t) {
  var k = E0((u - cue(24, "تزوّد")) / 1.0), fm = E0((u - cue(24, "خصوص") + 0.1) / 0.5), s = paper() + bgC("#efc9c0"), S = lerp(1.5, 1.05, fm), Y = lerp(680, 400, fm);
  s += footTop(330, Y, S, t, { bun: 0.12 + 0.88 * k, q: 0.35 });
  s += op(1 - fm, P_("M" + f(330 - 176) + " " + f(Y - 178) + " l-46 -40", HOT, 6) + ring(330 - 116 * S, Y - 104 * S, 62, t, k));
  s += op(1 - fm, pill("العضمة", 145, 390, nk(u, 24, "عضمة"), HOT, 36));
  if (fm > 0) { s += op(fm, R(-600, 730, 1840, 900, "#d98f95", 3.4)); [[130, "ماما"], [320, "خالتك"], [510, "إنتي"]].forEach(function (q, i) { var kk = pop((u - cue(24, "خصوص") - 0.12 * i) / 0.4); s += G(q[0], 850, kk, footTop(0, 0, 0.38, t + i, { bun: 0.9, q: 0.2 })) + op(fm, T(q[1], q[0], 1028, 32, "#fff", 900)); }); }
  return s;
});
// 25: فارس فارسي وزوم على الركاب
function horse(x, y, s, t) {
  var a = Math.sin(t * 7), g = "", B = "#8a5230", BD = "#6b3d22", M = "#2e1d15";
  function leg(P, c) { return P_(smooth(P), INK, 31) + P_(smooth(P), c, 25) + G(P[3][0], P[3][1], 1, shape("M-15 -10 H15 L20 14 H-18 Z", M, false, 3)); }
  g += leg([[118, -170], [130 + 26 * a, -110], [122 + 40 * a, -62], [128 + 34 * a, -14]], BD) + leg([[-120, -170], [-136 - 22 * a, -112], [-116 - 36 * a, -60], [-124 - 34 * a, -14]], BD);
  g += '<path d="M-168 -262 C-216 -250 ' + f(-236 + 8 * a) + ' -180 ' + f(-214 + 12 * a) + ' -96 C' + f(-194) + ' -130 -190 -190 -156 -214 Z" fill="' + M + '" stroke="' + INK + '" stroke-width="3"/>';
  g += shape("M-172 -240 C-160 -292 -90 -300 -30 -284 C20 -272 60 -290 96 -300 C124 -340 142 -390 168 -424 C172 -444 180 -454 190 -458 L194 -434 C222 -426 250 -384 266 -352 C276 -332 262 -314 242 -318 C222 -322 206 -340 192 -340 C178 -300 172 -250 160 -214 C146 -166 110 -152 60 -152 C0 -146 -70 -140 -110 -156 C-160 -166 -182 -200 -172 -240 Z", B, true, 3.8);
  g += '<path d="M92 -300 C120 -350 140 -410 178 -446 C160 -440 130 -420 112 -380 C96 -350 80 -320 76 -292 Z" fill="' + M + '" stroke="' + INK + '" stroke-width="2.6"/><path d="M186 -452 C200 -440 208 -420 206 -404 C196 -412 186 -424 180 -438 Z" fill="' + M + '"/>';
  g += circle(212, -394, 6, "#1c120d", false, 0) + circle(214, -396, 2, "#fff", false, 0) + E(256, -336, 4, 6, "#1c120d", 0) + P_("M236 -324 q14 2 24 -6", INK, 2.6) + P_("M214 -432 L226 -322 M184 -350 L252 -366 M226 -340 C190 -300 120 -290 70 -300", "#c9a23a", 5);
  g += leg([[86, -166], [84 - 30 * a, -108], [98 - 44 * a, -60], [90 - 40 * a, -14]], B) + leg([[-104, -176], [-112 + 26 * a, -112], [-92 + 40 * a, -60], [-100 + 36 * a, -14]], B);
  return G(x, y, s, g);
}
function rider(x, y, s, t) {
  var RB = "#3f6f8f", g = "";
  g += P_("M20 -96 C54 -90 88 -84 112 -78", INK, 25) + P_("M20 -96 C54 -90 88 -84 112 -78", "#35607c", 19) + circle(116, -78, 11, "#d9a37c", false, 2.6);
  g += shape("M-34 -110 C-30 -130 24 -134 34 -110 C42 -60 40 -20 46 24 C20 40 -30 40 -48 24 C-42 -20 -42 -70 -34 -110 Z", RB, true, 3.6) + R(-42, -24, 88, 16, "#c9a23a", 2.6, 4) + P_("M2 -126 C6 -90 4 -60 6 -26", "#c9a23a", 4);
  g += shape("M-40 10 C-6 -10 52 0 74 34 C82 60 70 90 62 118 L28 112 C34 84 26 66 -10 60 Z", "#a33346", true, 3.6);
  g += R(-10, -146, 22, 28, "#d9a37c", 2.4) + shape("M-26 -168 C-30 -206 32 -208 34 -174 L42 -162 L33 -158 C34 -140 20 -130 2 -132 C-18 -134 -26 -148 -26 -168 Z", "#d9a37c", false, 3) + shape("M-8 -146 C6 -152 22 -156 34 -154 C38 -130 26 -108 12 -110 C-4 -112 -10 -130 -8 -146 Z", "#2a1c15", false, 2.6) + circle(22, -174, 3.4, INK, false, 0) + P_("M14 -184 L30 -184", "#2a1c15", 4);
  g += shape("M-34 -176 C-36 -196 -20 -206 0 -206 C24 -208 42 -198 40 -182 C14 -192 -10 -188 -34 -176 Z", "#f1e6d0", false, 3) + shape("M-26 -194 C-20 -234 4 -254 12 -256 C22 -240 32 -216 34 -196 C12 -206 -8 -204 -26 -194 Z", "#a33346", false, 3) + P_("M-32 -180 C-10 -194 16 -196 40 -186", "#c9a23a", 3);
  return G(x, y, s, g);
}
function bootH(x, y, s, t, o) {   // بوت بكعب جوه الركاب
  o = o || {}; var g = P_("M0 -260 V-84", "#6b4a2a", 13) + P_("M0 -260 V-84", "#a8794a", 7);
  g += P_("M-58 14 C-70 -50 -40 -86 0 -86 C40 -86 70 -50 58 14", INK, 17) + P_("M-58 14 C-70 -50 -40 -86 0 -86 C40 -86 70 -50 58 14", "#c3c9cc", 10);
  g += shape("M-104 -250 L-14 -250 C-20 -150 -26 -90 -8 -66 C30 -50 96 -34 128 -12 C140 0 134 14 120 14 H-34 L-46 22 L-56 72 H-104 L-112 10 C-116 -70 -108 -150 -104 -250 Z", "#7a4526", true, 4) + shape("M-112 10 L-34 14 L-48 24 L-58 74 H-104 Z", "#3a2416", false, 3.6) + P_("M-100 -220 H-18 M-60 -250 V-130", "#d9a46a", 4) + P_("M10 -40 C50 -28 90 -14 116 0", "#fff", 5, ' opacity=".35"');
  g += R(-66, 14, 132, 18, "#c3c9cc", 4, 6) + P_("M-20 24 H50", "#fff", 4, ' opacity=".7"');
  return G(x, y, s, g);
}
function desert(t) { var s = paper() + bgC("#f5dcae") + sunS(110, 190, 50, t) + shape("M-600 700 C-200 560 100 640 320 600 C540 560 800 660 1240 600 V1700 H-600 Z", "#e3b878", false, 3) + shape("M-600 830 C-100 760 300 830 1240 780 V1700 H-600 Z", "#d3a263", true, 3); return s + G(120, 625, 0.9, shape("M-80 0 V-90 H-50 V-130 C-50 -170 50 -170 50 -130 V-90 H80 V0 Z", "#c98f5a", false, 3) + shape("M-26 0 V-60 C-26 -90 26 -90 26 -60 V0 Z", "#7a4d2c", false, 3) + shape("M-50 -130 C-50 -186 50 -186 50 -130 Z", "#4f9a9a", false, 3)); }
shot(25, C0(1.05), function (u, d, t) {
  var z = E0((u - cue(25, "رجلهم") + 0.2) / 0.5), bob = 8 * Math.sin(t * 7), s = desert(t);
  s += E(310, 965, 260, 22, "#8a6435", 0, ' opacity=".4"') + horse(290, 950 + bob, 1.12, t) + shape("M210 " + f(630 + bob) + " C260 " + f(650 + bob) + " 330 " + f(650 + bob) + " 368 " + f(624 + bob) + " L380 " + f(720 + bob) + " H204 Z", "#a33346", true, 3.4) + rider(290, 632 + bob, 1.2, t) + bootH(350, 818 + bob, 0.4, t);
  s += magnL(165, 860, 150, bgC("#e9c78c") + G(-6, 26, 1, bootH(0, 0, 0.84, t)) + op(clamp(nk(u, 25, "تثبت")), ring(-74, 58, 42, t, 1)), z, 325, 835 + bob);
  return s + pill("الكعب ماسك في الركاب", 205, 700, nk(u, 25, "تثبت"), HOT, 28) + pill("بلاد فارس", 470, 200, nk(u, 25, "بلاد"), "#a33346", 34);
});
// 26: نبيل أوروبي بكعب أحمر
function noble(x, y, s, t, h) {
  var g = "", a = 3 * Math.sin(t * 2), W = "#6b4630", CO = "#3f5f93";
  [-1, 1].forEach(function (m) { g += '<g transform="scale(' + m + ' 1)">' + shape("M10 -250 L58 -250 C64 -180 52 -130 48 -90 C46 -60 44 -40 44 " + f(-20 - h) + " H18 C18 -60 14 -100 12 -140 Z", "#f6f1e6", true, 3.4) + shape("M8 -290 H62 L60 -190 H12 Z", "#8a6a3a", true, 3.4) + R(10, -196, 52, 12, "#c9a23a", 2.4, 4) + shape("M12 " + f(-22 - h) + " C20 " + f(-40 - h) + " 44 " + f(-40 - h) + " 50 " + f(-20 - h) + " C64 " + f(-12 - h * 0.6) + " 76 -10 72 0 H50 C42 -4 40 -8 38 " + f(-h) + " L34 0 H12 Z", "#1d191a", false, 3.4) + shape("M10 " + f(-h - 4) + " H36 L33 0 H13 Z", "#d42a2a", false, 3) + E(34, -30 - h, 15, 9, "#d42a2a", 2.4) + '</g>'; });
  g += shape("M-74 -500 C-90 -420 -104 -300 -112 -226 C-60 -206 60 -206 112 -226 C104 -300 90 -420 74 -500 C40 -520 -40 -520 -74 -500 Z", CO, true, 4) + shape("M-22 -510 L22 -510 L26 -226 H-26 Z", "#d9b45a", false, 3) + [0, 1, 2, 3, 4].map(function (i) { return circle(0, -470 + i * 52, 6, "#fff8e0", false, 2); }).join("") + P_("M-74 -500 C-60 -400 -56 -300 -58 -216 M74 -500 C60 -400 56 -300 58 -216", "#d9b45a", 5);
  [-1, 1].forEach(function (m) { g += '<g transform="scale(' + m + ' 1)">' + shape("M66 -496 C104 -480 122 -400 " + f(128 + a) + " -330 L92 -316 C84 -370 74 -400 66 -420 Z", CO, true, 3.6) + shape("M88 -326 L132 -340 L140 -300 L96 -288 Z", "#fff", false, 3) + circle(120 + a, -280, 15, SKINB, false, 3) + '</g>'; });
  g += P_("M122 -290 L150 0", INK, 11) + P_("M122 -290 L150 0", "#8a5a35", 6) + circle(121, -298, 11, "#c9a23a", false, 3);
  g += shape("M-30 -520 C-34 -480 -20 -450 0 -440 C20 -450 34 -480 30 -520 Z", "#fff", false, 3) + P_("M-14 -500 L-8 -456 M14 -500 L8 -456 M0 -504 V-446", "#c9c2b4", 2.4);
  [-1, 1].forEach(function (m) { for (var i = 0; i < 6; i++) g += circle(m * (52 + 10 * Math.sin(i * 1.1)), -640 + i * 32, 27, W, false, 3); });
  g += shape("M-42 -600 C-46 -540 -24 -512 0 -510 C24 -512 46 -540 42 -600 C40 -640 -40 -640 -42 -600 Z", SKINB, false, 3.4) + shape("M-58 -600 C-70 -690 -20 -710 0 -690 C20 -710 70 -690 58 -600 C50 -630 30 -650 0 -660 C-30 -650 -50 -630 -58 -600 Z", W, false, 3.4);
  g += circle(-16, -584, 4, INK, false, 0) + circle(16, -584, 4, INK, false, 0) + P_("M-26 -598 q10 -7 18 -1 M26 -598 q-10 -7 -18 -1", INK, 3.4) + P_("M0 -580 l-5 20 h8", SKO, 2.6) + P_("M-18 -548 q10 -8 18 -1 q8 -7 18 1", W, 5) + P_("M-8 -536 q8 6 16 0", "#b8434f", 3.4);
  return G(x, y, s, g);
}
shot(26, camMove([320, 522, 1.0], [320, 560, 1.08]), function (u, d, t) {
  var k = E0((u - cue(26, "يبان")) / 0.6), h = 14 + 34 * k, s = paper() + bgC("#e9dcc8") + [0, 1, 2].map(function (i) { return R(40 + i * 210, 150, 140, 420, "#bfd6de", 3.4, 70) + line(110 + i * 210, 150, 110 + i * 210, 570, INK, 2.4) + shape("M" + (20 + i * 210) + " 130 C" + (60 + i * 210) + " 260 " + (30 + i * 210) + " 440 " + (24 + i * 210) + " 590 H" + (-4 + i * 210) + " V130 Z", "#a33346", true, 3); }).join("");
  s += R(-600, 890, 1840, 800, "#c9a06c", 3) + [0, 1, 2, 3, 4, 5].map(function (i) { return shape("M" + (-40 + i * 130) + " 890 l65 50 l-65 50 l-65 -50 Z", "#8a5f38", false, 2.4); }).join("");
  s += noble(330, 960 - h * 0.6, 1.15, t, h * 0.7);
  if (k > 0) s += arrow(560, 820, 560, 420, OKG, 14, k);
  return s + pill("أوروبا", 125, 120, nk(u, 26, "أوروبا"), BLUE, 40) + pill("مقامه عالي", 485, 175, nk(u, 26, "مقامهم"), OKG, 34) + op(E0((u - cue(26, "لبسوه")) / 0.4), ring(330, 930, 120, t, 1));
});
// 27: للركوب مش للمشي
shot(27, C0(1.04), function (u, d, t) {
  var b = E0((u - cue(27, "مش") + 0.1) / 0.4), s = paper() + bgC("#f5dcae") + R(-600, 530, 1840, 1200, "#cfd9dc", 0);
  s += bootH(290, 330 + 5 * Math.sin(t * 6), 1.0, t) + check(545, 200, nk(u, 27, "للركوب")) + pill("ركوب", 540, 330, nk(u, 27, "للركوب"), OKG, 42);
  s += R(-600, 930, 1840, 600, "#a9b0b0", 3) + [0, 1, 2, 3].map(function (i) { return line(-20 + i * 210 - (t * 50) % 210, 930, -70 + i * 210 - (t * 50) % 210, 1100, "#8b9494", 3); }).join("");
  var st = Math.sin(t * 5), S = 0.62; s += '<clipPath id="lw"><rect x="-600" y="536" width="1840" height="700"/></clipPath><g clip-path="url(#lw)">' + op(0.92, footSide(300 + 70 * st, 925 - 26 * Math.max(0, Math.cos(t * 5)), S, 105, t, { shoe: "pump", hem: 1 })) + footSide(300 - 70 * st, 925 - 26 * Math.max(0, -Math.cos(t * 5)), S, 105, t, { shoe: "pump", hem: 1, ball: 0 }) + '</g>' + line(-600, 532, 1240, 532, INK, 6);
  return s + op(b, crossMark(545, 670, 1.6, b)) + pill("مشي طول اليوم", 485, 820, nk(u, 27, "طول"), HOT, 32);
});
// 28: واطي وبوزه واسع، وبعدين ترييح الرجل
shot(28, camMove([320, 540, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var lo = nk(u, 28, "واطي", 0.4), wd = E0((u - cue(28, "وبوزه")) / 0.4), re = E0((u - cue(28, "وريّحي") + 0.2) / 0.2), X = 385, Y = 860, S = 1.45, g = footGeo(36), s = bg2("#e2ead9", "#b9b48a", 872);
  if (re < 1) {
    s += footSide(X, Y, S, 36, t, { shoe: "low" }) + brack(X + g.r(-200, 0)[0] * S, Y + 12, Y - 36 * S, OKG, lo) + pill("٣ لـ ٤ سم", 155, 960, lo, OKG, 40);
    s += magnL(480, 330, 150, bgC("#efd9cf") + G(0, 100, 1, footTop(0, 0, 0.72, t, { wig: 1 }) + shoeTop(0, -14, 0.8, { kind: "wide", clear: 0 }).replace(/^/, "").replace(/.*/s, G(0, -14, 0.8, P_(SHW, "#fff", 12) + P_(SHW, OKG, 7)))), wd, 480, 830) + pill("بوز واسع", 480, 520, nk(u, 28, "واسع"), OKG, 36);
  }
  if (re > 0) {   // رجليها على مخدة من فوق
    s += op(re, bgC("#dfe7ee") + R(40, 420, 560, 420, INK, 0, 70).replace("/>", ' opacity=".2"/>') + R(30, 405, 560, 420, "#e6b7bb", 4, 80) + R(56, 430, 508, 370, "#efc9cc", 0, 64) + P_("M90 470 q220 40 440 0 M90 760 q220 -40 440 0", "#d79aa0", 4) + G(210, 600, 1, footTop(0, 0, 0.98, t, { wig: 1.6 }), -4) + '<g transform="translate(420 600) rotate(4) scale(-1 1)">' + footTop(0, 0, 0.98, t + 1, { wig: 1.6 }) + '</g>' + sparkle(315, 330, t, 1, 7, 230) + heart(320, 240 - 8 * Math.sin(t * 4), 2, "#e0424b"));
  }
  return s;
});
shot(29, camMove([320, 540, 1.0], [320, 530, 1.05]), function (u, d, t) {
  var lk = cue(29, "لايك") - 0.15, tap = cue(29, "وتابعنا") + 0.15, pr = u > tap, s = paper() + pageCard(t, pr, pop((u - 0.05) / 0.35)), hp = ease((u - tap + 0.6) / 0.5) - ease((u - tap - 0.3) / 0.6), hx = lerp(620, 470, hp), hy = lerp(900, 670, hp) + (Math.abs(u - tap) < 0.1 ? 8 : 0);
  if (hp > 0.01) s += hand(hx, hy, 1.1, -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap) / 0.3), 6, 170);
  s += likeIcon(130, 890, (u - lk) / 0.3, t);
  for (var i = 0; i < 3; i++) { var q = wrap(t * 0.7 + i / 3, 0, 1); s += op(ease((u - lk) / 0.3) * (1 - q), heart(130 + (i - 1) * 40, 830 - q * 120, 0.5, "#e0424b")); }
  return s;
});
